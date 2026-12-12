/* r3-2h — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r3-2h', {
  strings: {

    // page title (browser tab)
    "3.2 Electron transfer reactions: Additional HL | IB Chem Lab": "3.2 전자 이동 반응: HL 추가 | IB Chem Lab",

    // Electron transfer reactions: Additional HL > page header > p
    "Reactivity 3.2 · Additional HL": "Reactivity 3.2 · AHL(HL 추가 내용)",

    // Electron transfer reactions: Additional HL > page header > h1
    "Electron transfer reactions: Additional HL": "전자 이동 반응: HL 추가",

    // Electron transfer reactions: Additional HL > page header > span
    "What happens when electrons are transferred?": "전자가 이동하면 어떤 일이 일어날까요?",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "알아야 할 것",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "이 페이지의 내용은 모두 AHL(HL 추가 내용)이에요. 노트를 보지 않고 할 수 있게 되면 하나씩 체크하세요.",

    // What you need to be able to do > checklist > Additional HL > span
    "State that standard electrode potentials are measured against the standard hydrogen electrode (0.00 V) under standard conditions.": "표준 전극 전위는 표준 조건에서 표준 수소 전극(0.00 V)을 기준으로 측정한다고 쓸 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Use E<sup>⦵</sup> values to rank oxidizing agents and reducing agents.": "E<sup>⦵</sup> 값으로 산화제와 환원제의 세기 순서를 매길 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate E<sup>⦵</sup><sub>cell</sub> from two standard electrode potentials.": "두 표준 전극 전위로 E<sup>⦵</sup><sub>cell</sub>을 계산할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Identify the positive and negative electrodes and the direction of electron flow in a voltaic cell from E<sup>⦵</sup> values.": "E<sup>⦵</sup> 값으로 볼타 전지의 (+)극과 (−)극, 전자의 흐름 방향을 찾을 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Predict whether a redox reaction is spontaneous from the sign of E<sup>⦵</sup><sub>cell</sub>.": "E<sup>⦵</sup><sub>cell</sub>의 부호로 산화·환원 반응이 자발적인지 예측할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate ΔG<sup>⦵</sup> from E<sup>⦵</sup><sub>cell</sub> using ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup>, with the right n and the answer in kJ mol<sup>−1</sup>.": "ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup>를 이용해 E<sup>⦵</sup><sub>cell</sub>로부터 ΔG<sup>⦵</sup>을 계산할 수 있다. 알맞은 n을 쓰고, 답은 kJ mol<sup>−1</sup>로 나타낸다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Link the signs of E<sup>⦵</sup><sub>cell</sub> and ΔG<sup>⦵</sup> to spontaneity.": "E<sup>⦵</sup><sub>cell</sub>과 ΔG<sup>⦵</sup>의 부호를 자발성과 연결할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the product at the cathode in the electrolysis of an aqueous solution: a metal or hydrogen.": "수용액 전기 분해에서 환원 전극(cathode)의 생성물이 금속인지 수소인지 추론할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the product at the anode: a halogen, oxygen, or a dissolving metal anode, including the effect of concentration.": "산화 전극(anode)의 생성물이 할로젠인지, 산소인지, 녹아 나오는 금속 전극인지 농도의 영향까지 포함해 추론할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Write half-equations for the oxidation and reduction of water.": "물의 산화와 환원 반쪽 반응식을 쓸 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe the set-up for electroplating an object.": "물체를 전기 도금하는 장치를 서술할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the equations for the electrode reactions in electroplating.": "전기 도금에서 일어나는 전극 반응식을 추론할 수 있다.",

    // Before you start > data-toc attribute
    "What you need first": "먼저 알아야 할 것",

    // Before you start > h2
    "Before you start": "시작하기 전에",

    // Before you start > p
    "This page builds on the SL and HL core content of Reactivity 3.2. Check that you can do these things first. If one is not secure, go back to <a href=\"r3-2.html\">3.2 Electron transfer reactions</a>.": "이 페이지는 Reactivity 3.2의 SL과 HL 핵심 내용을 바탕으로 해요. 먼저 아래 내용을 할 수 있는지 확인하세요. 확실하지 않은 것이 있으면 <a href=\"r3-2.html\">3.2 전자 이동 반응</a>으로 돌아가세요.",

    // Before you start > li
    "Say that <strong>oxidation</strong> is loss of electrons and <strong>reduction</strong> is gain of electrons. An oxidizing agent is itself reduced.": "<strong>산화</strong>는 전자를 잃는 것, <strong>환원</strong>은 전자를 얻는 것이라고 말할 수 있다. 산화제는 자신이 환원된다.",

    // Before you start > li
    "Write and combine <strong>half-equations</strong> in acidic or neutral solution, so that the electrons cancel.": "산성 또는 중성 용액에서 <strong>반쪽 반응식</strong>을 쓰고, 전자가 사라지도록 합칠 수 있다.",

    // Before you start > li
    "Recall that oxidation happens at the <strong>anode</strong> and reduction at the <strong>cathode</strong>, in every kind of cell.": "어떤 전지에서든 산화는 <strong>산화 전극(anode)</strong>에서, 환원은 <strong>환원 전극(cathode)</strong>에서 일어난다는 것을 떠올릴 수 있다.",

    // Before you start > li
    "Describe a <strong>primary (voltaic) cell</strong>: two half-cells, an external wire for electrons and a salt bridge for ions. The anode is negative.": "<strong>1차 전지(볼타 전지)</strong>를 서술할 수 있다. 반쪽 전지 두 개, 전자가 지나가는 외부 도선, 이온이 지나가는 염다리로 이루어져 있고, 산화 전극이 (−)극이다.",

    // Before you start > li
    "Predict the products of the <strong>electrolysis of a molten salt</strong>. In an electrolytic cell the anode is positive.": "<strong>용융 염의 전기 분해</strong> 생성물을 예측할 수 있다. 전기 분해 전지에서는 산화 전극이 (+)극이다.",

    // Before you start > p
    "The core page uses the activity series to say which metal is more reactive. This page puts a number on it. The number, the standard electrode potential, lets you calculate a cell's voltage, its Gibbs energy change, and the products of electrolysis when water is present.": "핵심 내용 페이지에서는 금속의 반응성 계열로 어느 금속이 더 반응성이 큰지 말했어요. 이 페이지에서는 그것을 수치로 나타내요. 그 수치인 표준 전극 전위로 전지의 전압, 깁스 에너지 변화, 물이 있을 때 전기 분해의 생성물을 계산할 수 있어요.",

    // Standard electrode potentials > data-toc attribute
    // Standard electrode potentials > h2
    "Standard electrode potentials": "표준 전극 전위",

    // Standard electrode potentials > p
    "Every half-cell has its own tendency to gain electrons. You cannot measure this tendency for one half-cell on its own. A voltmeter needs a complete circuit, so it can only measure the <em>difference</em> between two half-cells.": "모든 반쪽 전지는 전자를 얻으려는 경향이 저마다 달라요. 반쪽 전지 하나만으로는 이 경향을 측정할 수 없어요. 전압계는 완전한 회로가 있어야 하므로 반쪽 전지 두 개의 <em>차이</em>만 잴 수 있어요.",

    // Standard electrode potentials > p
    "So chemists choose one half-cell as a fixed reference. This is the <dfn data-def=\"The reference half-cell, H+(aq) / H2(g) on platinum under standard conditions. Its electrode potential is 0.00 V by convention.\">standard hydrogen electrode</dfn> (SHE). By convention its electrode potential is exactly <strong>0.00 V</strong>. Every other half-cell is measured against it.": "그래서 화학자들은 반쪽 전지 하나를 고정된 기준으로 정했어요. 바로 <dfn data-def=\"표준 조건에서 백금 위의 H+(aq) / H2(g)로 이루어진 기준 반쪽 전지. 약속에 따라 전극 전위는 0.00 V이다.\">표준 수소 전극 <span class=\"en-term\">(standard hydrogen electrode)</span></dfn>(SHE)이에요. 약속에 따라 이 전극의 전극 전위는 정확히 <strong>0.00 V</strong>예요. 다른 모든 반쪽 전지는 이것을 기준으로 측정해요.",

    // Standard electrode potentials > data-def attribute
    "The reference half-cell, H+(aq) / H2(g) on platinum under standard conditions. Its electrode potential is 0.00 V by convention.": "표준 조건에서 백금 위의 H+(aq) / H2(g)로 이루어진 기준 반쪽 전지. 약속에 따라 전극 전위는 0.00 V이다.",

    // Standard electrode potentials > p
    "The <dfn data-def=\"The potential of a half-cell measured against the standard hydrogen electrode, under standard conditions (298 K, 100 kPa, 1.00 mol dm−3).\">standard electrode potential</dfn>, <i>E</i><sup>⦵</sup>, is the potential of a half-cell measured against the standard hydrogen electrode under standard conditions: 298 K, 100 kPa for any gas, and 1.00 <span class=\"unit\">mol dm-3</span> for the ions in solution.": "<dfn data-def=\"표준 수소 전극을 기준으로 표준 조건(298 K, 100 kPa, 1.00 mol dm−3)에서 측정한 반쪽 전지의 전위.\">표준 전극 전위 <span class=\"en-term\">(standard electrode potential)</span></dfn> <i>E</i><sup>⦵</sup>은 표준 수소 전극을 기준으로 표준 조건에서 측정한 반쪽 전지의 전위예요. 표준 조건은 298 K, 기체는 100 kPa, 용액 속 이온은 1.00 <span class=\"unit\">mol dm-3</span>이에요.",

    // Standard electrode potentials > data-def attribute
    "The potential of a half-cell measured against the standard hydrogen electrode, under standard conditions (298 K, 100 kPa, 1.00 mol dm−3).": "표준 수소 전극을 기준으로 표준 조건(298 K, 100 kPa, 1.00 mol dm−3)에서 측정한 반쪽 전지의 전위.",

    // Standard electrode potentials > aria-label attribute
    "The standard hydrogen electrode. A beaker holds hydrogen ions at 1.00 mol per cubic decimetre. A platinum electrode dips into the solution. Hydrogen gas at 100 kilopascals is bubbled over the electrode through a glass tube. The temperature is 298 kelvin. The half-equation is two hydrogen ions plus two electrons in equilibrium with hydrogen gas, with an electrode potential of exactly 0.00 volts. A wire runs from the electrode to the voltmeter and a salt bridge runs to the other half-cell.": "표준 수소 전극. 비커에 수소 이온이 1.00 mol/dm³ 들어 있다. 백금 전극이 용액에 잠겨 있다. 100 킬로파스칼의 수소 기체가 유리관을 통해 전극 위로 기포로 나온다. 온도는 298 켈빈이다. 반쪽 반응식은 수소 이온 2개와 전자 2개가 수소 기체와 평형을 이루는 것이며, 전극 전위는 정확히 0.00 볼트이다. 전극에서 나온 도선은 전압계로, 염다리는 다른 반쪽 전지로 이어진다.",

    // Standard electrode potentials > figure label
    "to voltmeter": "전압계로",

    // Standard electrode potentials > figure label
    "salt bridge to": "염다리, 다른 반쪽 전지로",

    // Standard electrode potentials > figure label
    "other half-cell": "다른 반쪽 전지",

    // Standard electrode potentials > figure label
    "electrode": "전극",

    // Standard electrode potentials > figcaption
    "The hydrogen electrode, the reference half-cell. The part to know is that it is the reference, set at 0.00 V. A platinum electrode is surrounded by 1.00 mol dm<sup>−3</sup> H<sup>+</sup>(aq), with H<sub>2</sub> gas at 100 kPa bubbling over it at 298 K.": "수소 전극은 기준 반쪽 전지예요. 꼭 알아야 할 점은 이것이 기준이며 0.00 V로 정해져 있다는 거예요. 백금 전극을 1.00 mol dm<sup>−3</sup> H<sup>+</sup>(aq)이 둘러싸고, 298 K에서 100 kPa의 H<sub>2</sub> 기체가 그 위로 기포를 내며 지나가요.",

    // Standard electrode potentials > widget > data-title attribute
    "Measuring against the hydrogen electrode": "수소 전극을 기준으로 측정하기",

    // Standard electrode potentials > widget > figcaption
    "Choose a half-cell to measure. The reading gives the size of E<sup>⦵</sup>. The sign is the sign of the measured electrode: negative if electrons leave it, positive if they arrive.": "측정할 반쪽 전지를 고르세요. 눈금은 E<sup>⦵</sup>의 크기를 알려 줘요. 부호는 측정한 전극의 부호예요. 전자가 전극에서 나가면 (−), 전극으로 들어가면 (+)예요.",

    // Standard electrode potentials > aria-label attribute
    "A vertical axis of standard electrode potential from about minus 2.4 volts at the bottom to plus 1.5 volts at the top. Marked on it, from top to bottom: chlorine and chloride at plus 1.36, silver ion and silver at plus 0.80, copper(II) ion and copper at plus 0.34, the hydrogen electrode at 0.00, zinc ion and zinc at minus 0.76, and magnesium ion and magnesium at minus 2.37. Higher up means the oxidised form is a stronger oxidising agent; lower down means the reduced form is a stronger reducing agent.": "표준 전극 전위를 나타내는 세로 축. 아래쪽 약 −2.4 볼트에서 위쪽 +1.5 볼트까지이다. 위에서 아래로 표시된 것은 +1.36의 염소와 염화 이온, +0.80의 은 이온과 은, +0.34의 구리(II) 이온과 구리, 0.00의 수소 전극, −0.76의 아연 이온과 아연, −2.37의 마그네슘 이온과 마그네슘이다. 위쪽일수록 산화된 형태가 더 강한 산화제이고, 아래쪽일수록 환원된 형태가 더 강한 환원제이다.",

    // Standard electrode potentials > figure label
    "reference: 0.00 V by definition": "기준: 정의에 따라 0.00 V",

    // Standard electrode potentials > figure label
    "stronger oxidizing agents above": "위쪽일수록 더 강한 산화제",

    // Standard electrode potentials > figure label
    "stronger reducing agents below": "아래쪽일수록 더 강한 환원제",

    // Standard electrode potentials > figcaption
    "The E<sup>⦵</sup> number line. Every half-cell sits at its potential relative to the hydrogen electrode. Going up, the oxidized form (left of the arrow) is a stronger oxidizing agent. Going down, the reduced form (right of the arrow) is a stronger reducing agent.": "E<sup>⦵</sup> 수직선. 모든 반쪽 전지는 수소 전극에 대한 자기 전위의 위치에 놓여요. 위로 갈수록 (화살표 왼쪽의) 산화된 형태가 더 강한 산화제예요. 아래로 갈수록 (화살표 오른쪽의) 환원된 형태가 더 강한 환원제예요.",

    // Standard electrode potentials > h3
    "Reading the table of E<sup>⦵</sup> values": "E<sup>⦵</sup> 값 표 읽는 법",

    // Standard electrode potentials > p
    "Every value is written for a <strong>reduction</strong>: oxidized form + electrons ⇌ reduced form. The data booklet lists them in order of <i>E</i><sup>⦵</sup>.": "모든 값은 <strong>환원</strong> 반응으로 적혀 있어요. 산화된 형태 + 전자 ⇌ 환원된 형태예요. 데이터 부클릿에는 <i>E</i><sup>⦵</sup> 순서로 나열되어 있어요.",

    // Standard electrode potentials > li
    "A <strong>more positive</strong> <i>E</i><sup>⦵</sup> means the left-hand species gains electrons more readily. It is a <strong>stronger oxidizing agent</strong>. Example: <span class=\"chem\">F2</span>, +2.87 V.": "<i>E</i><sup>⦵</sup>가 <strong>더 양수</strong>(더 높은 값)이면 왼쪽 화학종이 전자를 더 쉽게 얻어요. 더 <strong>강한 산화제</strong>예요. 예: <span class=\"chem\">F2</span>, +2.87 V.",

    // Standard electrode potentials > li
    "A <strong>more negative</strong> <i>E</i><sup>⦵</sup> means the right-hand species loses electrons more readily. It is a <strong>stronger reducing agent</strong>. Example: <span class=\"chem\">Li</span>, −3.04 V.": "<i>E</i><sup>⦵</sup>가 <strong>더 음수</strong>(더 낮은 값)이면 오른쪽 화학종이 전자를 더 쉽게 잃어요. 더 <strong>강한 환원제</strong>예요. 예: <span class=\"chem\">Li</span>, −3.04 V.",

    // Standard electrode potentials > p
    "So the strongest oxidizing agents are at the top left of the table, and the strongest reducing agents are at the bottom right. A strong oxidizing agent always has a weak reducing agent as its partner: <span class=\"chem\">F-</span> hardly gives up electrons at all.": "그래서 가장 강한 산화제는 표의 왼쪽 위에, 가장 강한 환원제는 오른쪽 아래에 있어요. 강한 산화제의 짝은 늘 약한 환원제예요. <span class=\"chem\">F-</span>는 전자를 거의 내놓지 않아요.",

    // Standard electrode potentials > worked example > data-kicker attribute
    "Worked example 1": "예제 1",

    // Standard electrode potentials > worked example > h3
    "E<sup>⦵</sup> from a measurement": "측정값으로 구하는 E<sup>⦵</sup>",

    // Standard electrode potentials > worked example > p
    "A zinc half-cell is connected to a standard hydrogen electrode under standard conditions. The voltmeter reads 0.76 V, and electrons flow from the zinc electrode to the hydrogen electrode. Deduce <i>E</i><sup>⦵</sup> for <span class=\"chem\">Zn^2+ + 2e- &lt;=&gt; Zn</span>.": "아연 반쪽 전지를 표준 조건에서 표준 수소 전극에 연결했어요. 전압계는 0.76 V를 가리키고, 전자는 아연 전극에서 수소 전극으로 흘러요. <span class=\"chem\">Zn^2+ + 2e- &lt;=&gt; Zn</span>의 <i>E</i><sup>⦵</sup>을 추론하시오 (deduce).",

    // Standard electrode potentials > worked example > data-title attribute
    // Cell potentials and spontaneity > worked example > data-title attribute
    "Find the anode": "산화 전극 찾기",

    // Standard electrode potentials > worked example > p
    "Electrons leave the electrode where oxidation happens.": "산화가 일어나는 전극에서 전자가 나가요.",

    // Standard electrode potentials > worked example > maths line
    "zinc: <span class=\"chem\">Zn -&gt; Zn^2+ + 2e-</span>, the anode (negative electrode)": "아연: <span class=\"chem\">Zn -&gt; Zn^2+ + 2e-</span>, 산화 전극 ((−)극)",

    // Standard electrode potentials > worked example > data-title attribute
    "Compare with the reference": "기준과 비교하기",

    // Standard electrode potentials > worked example > p
    "Zinc gives up electrons more readily than hydrogen, so its reduction potential is lower than 0.00 V.": "아연은 수소보다 전자를 더 쉽게 내놓으므로, 아연의 환원 전위는 0.00 V보다 낮아요.",

    // Standard electrode potentials > worked example > data-title attribute
    "Solve": "풀기",

    // Standard electrode potentials > worked example > p
    "The hydrogen electrode is 0.00 V by convention.": "수소 전극은 약속에 따라 0.00 V예요.",

    // Standard electrode potentials > worked example > maths line
    "0.76 = 0.00 − <i>E</i><sup>⦵</sup>(Zn<sup>2+</sup>/Zn) so <i>E</i><sup>⦵</sup> = <b>−0.76 V</b>": "0.76 = 0.00 − <i>E</i><sup>⦵</sup>(Zn<sup>2+</sup>/Zn) 이므로 <i>E</i><sup>⦵</sup> = <b>−0.76 V</b>",

    // Standard electrode potentials > worked example > p
    "E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V. A half-cell that is negative against the hydrogen electrode has a negative E<sup>⦵</sup>.": "E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V. 수소 전극에 대해 (−)인 반쪽 전지의 E<sup>⦵</sup>는 음수예요.",

    // Standard electrode potentials > try it > data-label attribute
    "E⦵ in V": "E⦵ (V)",

    // Standard electrode potentials > try it > p
    "A lead half-cell is connected to a standard hydrogen electrode. The voltmeter reads 0.13 V, and the lead electrode is negative. Deduce <i>E</i><sup>⦵</sup> for <span class=\"chem\">Pb^2+ + 2e- &lt;=&gt; Pb</span>, in V.": "납 반쪽 전지를 표준 수소 전극에 연결했어요. 전압계는 0.13 V를 가리키고, 납 전극이 (−)극이에요. <span class=\"chem\">Pb^2+ + 2e- &lt;=&gt; Pb</span>의 <i>E</i><sup>⦵</sup>을 V 단위로 추론하시오.",

    // Standard electrode potentials > try it > li
    "The reading gives the size of <i>E</i><sup>⦵</sup>. The hydrogen electrode is 0.00 V.": "눈금은 <i>E</i><sup>⦵</sup>의 크기를 알려 줘요. 수소 전극은 0.00 V예요.",

    // Standard electrode potentials > try it > li
    "The lead electrode is negative. Is lead oxidized or reduced? What sign does that give?": "납 전극이 (−)극이에요. 납은 산화될까요, 환원될까요? 그러면 부호는 무엇일까요?",

    // Standard electrode potentials > try it > maths line
    "Lead is the anode, so its E<sup>⦵</sup> is below 0.00 V: E<sup>⦵</sup> = 0.00 − 0.13 = −0.13 V": "납은 산화 전극이므로 E<sup>⦵</sup>는 0.00 V보다 낮아요: E<sup>⦵</sup> = 0.00 − 0.13 = −0.13 V",

    // Standard electrode potentials > key idea > p
    "The more positive E<sup>⦵</sup>, the stronger the oxidizing agent on the left. The more negative E<sup>⦵</sup>, the stronger the reducing agent on the right.": "E<sup>⦵</sup>가 더 양수일수록 왼쪽의 산화제가 더 강해요. E<sup>⦵</sup>가 더 음수일수록 오른쪽의 환원제가 더 강해요.",

    // Standard electrode potentials > common mistake > p
    "Wrong idea: “<span class=\"chem\">Mg^2+</span> has a very negative E<sup>⦵</sup>, so it is a strong reducing agent.” The ion is on the left, so it can only gain electrons, and it does so very reluctantly. The strong reducing agent is the metal, <span class=\"chem\">Mg</span>.": "틀린 생각: “<span class=\"chem\">Mg^2+</span>은 E<sup>⦵</sup>가 매우 낮은 음수이므로 강한 환원제이다.” 이 이온은 왼쪽에 있으므로 전자를 얻을 수만 있고, 그마저도 매우 내키지 않아 해요. 강한 환원제는 금속 <span class=\"chem\">Mg</span>예요.",

    // Standard electrode potentials > data booklet note > p
    "The data booklet (section 19, standard reduction potentials) lists the half-equations and E<sup>⦵</sup> values. You do not need to learn any values. Learn how to read the table.": "데이터 부클릿(섹션 19, 표준 환원 전위)에 반쪽 반응식과 E<sup>⦵</sup> 값이 나와 있어요. 값을 외울 필요는 없어요. 표 읽는 법을 익히세요.",

    // Standard electrode potentials > not needed for IB > p
    "Know that the standard hydrogen electrode is the reference half-cell, set at 0.00 V. Exam-style questions can also ask you to describe it, so learn the set-up: a platinum electrode in 1.00 mol dm<sup>−3</sup> H<sup>+</sup>(aq), with hydrogen gas at 100 kPa bubbling over it, at 298 K.": "표준 수소 전극이 0.00 V로 정해진 기준 반쪽 전지라는 것을 알아 두세요. 시험 문제에서 이 전극을 서술하라고 할 수도 있으니 장치도 익혀 두세요. 1.00 mol dm<sup>−3</sup> H<sup>+</sup>(aq)에 담근 백금 전극 위로 100 kPa의 수소 기체가 기포를 내며 지나가고, 온도는 298 K예요.",

    // Standard electrode potentials > data-title attribute
    "Electrode potentials: quick check": "전극 전위: 빠른 확인",

    // Cell potentials and spontaneity > data-toc attribute
    "Cell potential and spontaneity": "전지 전위와 자발성",

    // Cell potentials and spontaneity > h2
    "Cell potentials and spontaneity": "전지 전위와 자발성",

    // Cell potentials and spontaneity > p
    "Join two half-cells and the one with the <strong>more positive</strong> E<sup>⦵</sup> takes electrons from the other. Reduction happens there, so it is the cathode, the positive electrode. The half-cell with the less positive E<sup>⦵</sup> is oxidized. It is the anode, the negative electrode.": "반쪽 전지 두 개를 연결하면 E<sup>⦵</sup>가 <strong>더 양수</strong>인 쪽이 다른 쪽에서 전자를 가져가요. 그곳에서 환원이 일어나므로 환원 전극(cathode), 곧 (+)극이에요. E<sup>⦵</sup>가 덜 양수인 반쪽 전지는 산화되어요. 이쪽이 산화 전극(anode), 곧 (−)극이에요.",

    // Cell potentials and spontaneity > p
    "The <dfn data-def=\"The potential difference between the two half-cells of a voltaic cell under standard conditions: E⦵(cathode) − E⦵(anode).\">standard cell potential</dfn> is the difference between the two values:": "<dfn data-def=\"표준 조건에서 볼타 전지의 두 반쪽 전지 사이의 전위차: E⦵(환원 전극) − E⦵(산화 전극).\">표준 전지 전위 <span class=\"en-term\">(standard cell potential)</span></dfn>는 두 값의 차이예요.",

    // Cell potentials and spontaneity > data-def attribute
    "The potential difference between the two half-cells of a voltaic cell under standard conditions: E⦵(cathode) − E⦵(anode).": "표준 조건에서 볼타 전지의 두 반쪽 전지 사이의 전위차: E⦵(환원 전극) − E⦵(산화 전극).",

    // Cell potentials and spontaneity > equation > maths line
    "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode)": "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(환원 전극) − <i>E</i><sup>⦵</sup>(산화 전극)",

    // Cell potentials and spontaneity > equation > dt
    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵cell": "E⦵cell",

    // Cell potentials and spontaneity > equation > dd
    "standard cell potential <span class=\"unit\">V</span>": "표준 전지 전위 <span class=\"unit\">V</span>",

    // Cell potentials and spontaneity > equation > dt
    "E⦵(cathode)": "E⦵(환원 전극)",

    // Cell potentials and spontaneity > equation > dd
    "standard electrode potential of the half-cell where reduction happens <span class=\"unit\">V</span>": "환원이 일어나는 반쪽 전지의 표준 전극 전위 <span class=\"unit\">V</span>",

    // Cell potentials and spontaneity > equation > dt
    "E⦵(anode)": "E⦵(산화 전극)",

    // Cell potentials and spontaneity > equation > dd
    "standard electrode potential of the half-cell where oxidation happens, as listed (a reduction potential) <span class=\"unit\">V</span>": "산화가 일어나는 반쪽 전지의 표준 전극 전위. 표에 적힌 대로(환원 전위) 쓴다 <span class=\"unit\">V</span>",

    // Cell potentials and spontaneity > p
    "Both values are used exactly as printed in the table, with their signs. You do not change the sign of the anode value yourself: the subtraction does that for you.": "두 값 모두 표에 인쇄된 그대로, 부호도 그대로 써요. 산화 전극 값의 부호를 직접 바꾸지 마세요. 뺄셈이 알아서 바꿔 줘요.",

    // Cell potentials and spontaneity > aria-label attribute
    "A zinc–copper voltaic cell. On the left a zinc electrode in zinc sulfate is the negative anode where zinc is oxidised. On the right a copper electrode in copper sulfate is the positive cathode where copper ions are reduced. Electrons flow through the wire and voltmeter from zinc to copper. A salt bridge joins the two beakers. The voltmeter reads 1.10 volts. Below, the calculation: E cell equals E of the cathode minus E of the anode, which is plus 0.34 minus minus 0.76, which is plus 1.10 volts.": "아연–구리 볼타 전지. 왼쪽의 황산 아연 용액에 잠긴 아연 전극은 아연이 산화되는 (−)극인 산화 전극이다. 오른쪽의 황산 구리 용액에 잠긴 구리 전극은 구리 이온이 환원되는 (+)극인 환원 전극이다. 전자는 도선과 전압계를 통해 아연에서 구리로 흐른다. 염다리가 두 비커를 잇는다. 전압계는 1.10 볼트를 가리킨다. 아래에는 계산이 있다. E cell은 환원 전극의 E 빼기 산화 전극의 E와 같고, 이는 +0.34 빼기 −0.76, 즉 +1.10 볼트이다.",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "salt bridge": "염다리",

    // Cell potentials and spontaneity > figure label
    "anions": "음이온",

    // Cell potentials and spontaneity > figure label
    "cations": "양이온",

    // Cell potentials and spontaneity > figure label
    "Anode (−)": "산화 전극 (−)",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "oxidation": "산화",

    // Cell potentials and spontaneity > figure label
    "Cathode (+)": "환원 전극 (+)",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "reduction": "환원",

    // Cell potentials and spontaneity > figcaption
    "A labelled zinc–copper cell with the calculation beside it. Electrons leave the anode (oxidation, negative) and arrive at the cathode (reduction, positive). E<sup>⦵</sup>(anode) is used with its own printed sign: the subtraction does the sign change.": "계산이 옆에 놓인, 이름을 붙인 아연–구리 전지예요. 전자는 산화 전극((−)극, 산화)에서 나와 환원 전극((+)극, 환원)으로 가요. E<sup>⦵</sup>(산화 전극)은 인쇄된 부호 그대로 쓰고, 부호 변화는 뺄셈이 해 줘요.",

    // Cell potentials and spontaneity > widget > data-title attribute
    "Cell builder": "전지 만들기",

    // Cell potentials and spontaneity > widget > figcaption
    "Choose two half-cells. The cell builder shows which electrode is positive, the direction of electron flow in the wire, the movement of anions in the salt bridge, the overall equation, E<sup>⦵</sup><sub>cell</sub> and ΔG<sup>⦵</sup>.": "반쪽 전지 두 개를 고르세요. 전지 만들기 도구가 어느 전극이 (+)극인지, 도선에서 전자가 흐르는 방향, 염다리에서 음이온이 움직이는 방향, 전체 반응식, E<sup>⦵</sup><sub>cell</sub>과 ΔG<sup>⦵</sup>을 보여 줘요.",

    // Cell potentials and spontaneity > worked example > data-kicker attribute
    "Worked example 2": "예제 2",

    // Cell potentials and spontaneity > worked example > h3
    "A magnesium–silver cell": "마그네슘–은 전지",

    // Cell potentials and spontaneity > worked example > p
    "A voltaic cell is made from a magnesium half-cell (E<sup>⦵</sup> = −2.37 V) and a silver half-cell (E<sup>⦵</sup> = +0.80 V). Identify the anode and cathode, write the overall equation and calculate E<sup>⦵</sup><sub>cell</sub>.": "마그네슘 반쪽 전지(E<sup>⦵</sup> = −2.37 V)와 은 반쪽 전지(E<sup>⦵</sup> = +0.80 V)로 볼타 전지를 만들었어요. 산화 전극과 환원 전극을 찾고(identify), 전체 반응식을 쓰고, E<sup>⦵</sup><sub>cell</sub>을 계산하시오 (calculate).",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "Find the cathode": "환원 전극 찾기",

    // Cell potentials and spontaneity > worked example > p
    "The more positive E<sup>⦵</sup> is reduced.": "E<sup>⦵</sup>가 더 양수인 쪽이 환원돼요.",

    // Cell potentials and spontaneity > worked example > maths line
    "cathode (+): <span class=\"chem\">Ag^+ + e- -&gt; Ag</span>": "환원 전극 (+): <span class=\"chem\">Ag^+ + e- -&gt; Ag</span>",

    // Cell potentials and spontaneity > worked example > p
    "The other half-equation runs backwards, as an oxidation.": "다른 반쪽 반응식은 거꾸로 써서 산화로 나타내요.",

    // Cell potentials and spontaneity > worked example > maths line
    "anode (−): <span class=\"chem\">Mg -&gt; Mg^2+ + 2e-</span>": "산화 전극 (−): <span class=\"chem\">Mg -&gt; Mg^2+ + 2e-</span>",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "Balance the electrons": "전자 수 맞추기",

    // Cell potentials and spontaneity > worked example > p
    "Magnesium gives two electrons, so two silver ions are needed.": "마그네슘이 전자 2개를 내놓으므로 은 이온이 2개 필요해요.",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "Calculate the cell potential": "전지 전위 계산하기",

    // Cell potentials and spontaneity > worked example > p
    "Use the values as printed. Do not multiply the silver value by 2.": "값을 인쇄된 그대로 써요. 은의 값에 2를 곱하지 마세요.",

    // Cell potentials and spontaneity > worked example > p
    "Anode: magnesium. Cathode: silver. Mg + 2Ag<sup>+</sup> → Mg<sup>2+</sup> + 2Ag; E<sup>⦵</sup><sub>cell</sub> = +3.17 V.": "산화 전극: 마그네슘. 환원 전극: 은. Mg + 2Ag<sup>+</sup> → Mg<sup>2+</sup> + 2Ag; E<sup>⦵</sup><sub>cell</sub> = +3.17 V.",

    // Cell potentials and spontaneity > try it > data-label attribute
    "E⦵cell in V": "E⦵cell (V)",

    // Cell potentials and spontaneity > try it > p
    "A voltaic cell is made from an aluminium half-cell (E<sup>⦵</sup> = −1.66 V) and a copper half-cell (E<sup>⦵</sup> = +0.34 V). The overall equation is <span class=\"chem\">2Al + 3Cu^2+ -&gt; 2Al^3+ + 3Cu</span>. Calculate E<sup>⦵</sup><sub>cell</sub>, in V.": "알루미늄 반쪽 전지(E<sup>⦵</sup> = −1.66 V)와 구리 반쪽 전지(E<sup>⦵</sup> = +0.34 V)로 볼타 전지를 만들었어요. 전체 반응식은 <span class=\"chem\">2Al + 3Cu^2+ -&gt; 2Al^3+ + 3Cu</span>예요. E<sup>⦵</sup><sub>cell</sub>을 V 단위로 계산하시오.",

    // Cell potentials and spontaneity > try it > li
    "Which half-cell has the more positive E<sup>⦵</sup>? That is the cathode.": "어느 반쪽 전지의 E<sup>⦵</sup>가 더 양수일까요? 그쪽이 환원 전극이에요.",

    // Cell potentials and spontaneity > try it > li
    "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). Ignore the 2 and the 3 in the equation.": "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(환원 전극) − E<sup>⦵</sup>(산화 전극). 반응식의 2와 3은 무시하세요.",

    // Cell potentials and spontaneity > common mistake > p
    "Wrong idea: “there are three copper ions, so use 3 × 0.34 V.” An electrode potential does not depend on how much substance reacts. Never multiply E<sup>⦵</sup> by the coefficients in the equation.": "틀린 생각: “구리 이온이 3개이니 3 × 0.34 V를 쓴다.” 전극 전위는 반응하는 물질의 양에 따라 달라지지 않아요. E<sup>⦵</sup>에 반응식의 계수를 곱하면 안 돼요.",

    // Cell potentials and spontaneity > aria-label attribute
    "A horizontal voltage axis. Zinc at minus 0.76 volts is marked at the left and copper at plus 0.34 volts at the right. A bracket between them spans 1.10 volts, which is the standard cell potential. The half-cell on the right is the more positive one, so it is the cathode. The half-cell on the left is the anode.": "가로 전압 축. 왼쪽에 −0.76 볼트의 아연, 오른쪽에 +0.34 볼트의 구리가 표시되어 있다. 둘 사이의 괄호는 표준 전지 전위인 1.10 볼트에 걸쳐 있다. 오른쪽 반쪽 전지가 더 양수이므로 환원 전극이다. 왼쪽 반쪽 전지는 산화 전극이다.",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "anode (−)": "산화 전극 (−)",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "cathode (+)": "환원 전극 (+)",

    // Cell potentials and spontaneity > figcaption
    "E<sup>⦵</sup><sub>cell</sub> is the gap between the two half-cells on the number line. The more positive half-cell is the cathode, so the subtraction (cathode minus anode) is always positive for a spontaneous cell.": "E<sup>⦵</sup><sub>cell</sub>은 수직선에서 두 반쪽 전지 사이의 간격이에요. 더 양수인 반쪽 전지가 환원 전극이므로, 환원 전극 빼기 산화 전극은 자발적인 전지에서 항상 양수예요.",

    // Cell potentials and spontaneity > h3
    "Will a reaction happen? Predicting from E<sup>⦵</sup><sub>cell</sub>": "반응이 일어날까? E<sup>⦵</sup><sub>cell</sub>로 예측하기",

    // Cell potentials and spontaneity > p
    "The same idea works for any redox reaction, in a cell or in a test tube. Decide which species would be reduced and which would be oxidized, then calculate E<sup>⦵</sup><sub>cell</sub>:": "같은 생각이 전지 속이든 시험관 속이든 모든 산화·환원 반응에 적용돼요. 어떤 화학종이 환원되고 어떤 화학종이 산화될지 정한 다음 E<sup>⦵</sup><sub>cell</sub>을 계산하세요.",

    // Cell potentials and spontaneity > li
    "E<sup>⦵</sup><sub>cell</sub> <strong>positive</strong>: the reaction is <strong>spontaneous</strong> under standard conditions.": "E<sup>⦵</sup><sub>cell</sub>이 <strong>양수</strong>: 표준 조건에서 반응은 <strong>자발적</strong>이에요.",

    // Cell potentials and spontaneity > li
    "E<sup>⦵</sup><sub>cell</sub> <strong>negative</strong>: the reaction is not spontaneous. The reverse reaction is.": "E<sup>⦵</sup><sub>cell</sub>이 <strong>음수</strong>: 반응은 자발적이지 않아요. 역반응이 자발적이에요.",

    // Cell potentials and spontaneity > p
    "On the ladder below, this means an oxidizing agent reacts with any reducing agent that lies <strong>below</strong> it.": "아래 사다리에서 이것은 산화제가 자기보다 <strong>아래</strong>에 있는 모든 환원제와 반응한다는 뜻이에요.",

    // Cell potentials and spontaneity > worked example > data-kicker attribute
    "Worked example 3": "예제 3",

    // Cell potentials and spontaneity > worked example > h3
    "Can iron(III) ions oxidize halide ions?": "철(III) 이온은 할라이드 이온을 산화할 수 있을까?",

    // Cell potentials and spontaneity > worked example > p
    "Use E<sup>⦵</sup> values to predict whether <span class=\"chem\">Fe^3+</span> ions oxidize (a) iodide ions and (b) bromide ions under standard conditions. Data: <span class=\"chem\">Fe^3+/Fe^2+</span> +0.77 V; <span class=\"chem\">I2/I^-</span> +0.54 V; <span class=\"chem\">Br2/Br^-</span> +1.07 V.": "E<sup>⦵</sup> 값으로 표준 조건에서 <span class=\"chem\">Fe^3+</span> 이온이 (a) 아이오딘화 이온과 (b) 브로민화 이온을 산화하는지 예측하시오 (predict). 자료: <span class=\"chem\">Fe^3+/Fe^2+</span> +0.77 V; <span class=\"chem\">I2/I^-</span> +0.54 V; <span class=\"chem\">Br2/Br^-</span> +1.07 V.",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "Decide what is reduced": "무엇이 환원되는지 정하기",

    // Cell potentials and spontaneity > worked example > p
    "If iron(III) is the oxidizing agent, it is reduced, so its half-cell is the \"cathode\".": "철(III)이 산화제라면 환원되므로, 그 반쪽 전지가 “환원 전극”이에요.",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "(a) Iodide": "(a) 아이오딘화 이온",

    // Cell potentials and spontaneity > worked example > p
    "Iodide would be oxidized, so its half-cell is the \"anode\".": "아이오딘화 이온은 산화될 것이므로, 그 반쪽 전지가 “산화 전극”이에요.",

    // Cell potentials and spontaneity > worked example > maths line
    "E<sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = <b>+0.23 V</b>, positive: reacts": "E<sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = <b>+0.23 V</b>, 양수: 반응함",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "(b) Bromide": "(b) 브로민화 이온",

    // Cell potentials and spontaneity > worked example > p
    "Same method with bromide as the species oxidized.": "브로민화 이온이 산화되는 화학종일 때도 같은 방법을 써요.",

    // Cell potentials and spontaneity > worked example > maths line
    "E<sup>⦵</sup><sub>cell</sub> = +0.77 − (+1.07) = <b>−0.30 V</b>, negative: no reaction": "E<sup>⦵</sup><sub>cell</sub> = +0.77 − (+1.07) = <b>−0.30 V</b>, 음수: 반응 없음",

    // Cell potentials and spontaneity > worked example > p
    "Iron(III) oxidizes iodide (+0.23 V) but not bromide (−0.30 V). Bromine lies above iron(III) on the ladder, so it is a stronger oxidizing agent.": "철(III)은 아이오딘화 이온(+0.23 V)은 산화하지만 브로민화 이온(−0.30 V)은 산화하지 못해요. 브로민은 사다리에서 철(III)보다 위에 있으므로 더 강한 산화제예요.",

    // Cell potentials and spontaneity > widget > data-title attribute
    "The E⦵ ladder": "E⦵ 사다리",

    // Cell potentials and spontaneity > widget > figcaption
    "Pick an oxidizing agent and a reducing agent. The ladder marks them and works out E<sup>⦵</sup><sub>cell</sub> and the overall equation. Press Test me to predict first. The two grey rows are half-equations for alkaline solution, shown for completeness. Values are the data booklet values.": "산화제와 환원제를 하나씩 고르세요. 사다리가 둘을 표시하고 E<sup>⦵</sup><sub>cell</sub>과 전체 반응식을 계산해 줘요. 먼저 “확인해 보기”를 눌러 예측해 보세요. 회색 줄 두 개는 완전성을 위해 보여 주는 염기성 용액의 반쪽 반응식이에요. 값은 데이터 부클릿의 값이에요.",

    // Cell potentials and spontaneity > exam tip (shown in English + translation) > p
    "Give E<sup>⦵</sup><sub>cell</sub> with its sign and unit (+0.23 V). When you claim a reaction is spontaneous, the value you quote must be positive. Name the oxidizing agent as the species (<span class=\"chem\">Fe^3+</span>), not just the element.": "E<sup>⦵</sup><sub>cell</sub>을 부호와 단위를 붙여(+0.23 V) 쓰세요. 반응이 자발적이라고 주장할 때 쓰는 값은 반드시 양수여야 해요. 산화제는 원소 이름만이 아니라 화학종(<span class=\"chem\">Fe^3+</span>)으로 쓰세요.",

    // Cell potentials and spontaneity > key idea > p
    "A positive E<sup>⦵</sup><sub>cell</sub> says that a reaction is thermodynamically favourable. It says nothing about how fast it is. A reaction with a high activation energy can be too slow to see.": "E<sup>⦵</sup><sub>cell</sub>이 양수이면 반응이 열역학적으로 유리하다는 뜻이에요. 반응이 얼마나 빠른지는 말해 주지 않아요. 활성화 에너지가 높은 반응은 너무 느려서 눈에 보이지 않을 수 있어요.",

    // Cell potentials and spontaneity > not needed for IB > p
    "Only standard cell potentials are needed. The Nernst equation, cell potentials at other concentrations, and concentration cells are not in the IB course. You may be asked, qualitatively, why a measured voltage differs from E<sup>⦵</sup><sub>cell</sub>: for example, the conditions are not standard.": "표준 전지 전위만 필요해요. 네른스트 식, 다른 농도에서의 전지 전위, 농도 차 전지는 IB 과정에 없어요. 측정한 전압이 E<sup>⦵</sup><sub>cell</sub>과 왜 다른지는 정성적으로 물을 수 있어요. 예를 들면 조건이 표준 조건이 아니기 때문이에요.",

    // Cell potentials and spontaneity > data-title attribute
    "Cell potential and spontaneity: quick check": "전지 전위와 자발성: 빠른 확인",

    // Gibbs energy and cell potential > data-toc attribute
    "ΔG⦵ from E⦵cell": "E⦵cell로 구하는 ΔG⦵",

    // Gibbs energy and cell potential > h2
    "Gibbs energy and cell potential": "깁스 에너지와 전지 전위",

    // Gibbs energy and cell potential > p
    "In Reactivity 1.4 you met the Gibbs energy change, ΔG<sup>⦵</sup>. A reaction is spontaneous when ΔG<sup>⦵</sup> is negative. A positive E<sup>⦵</sup><sub>cell</sub> also means spontaneous. The two are linked by one equation:": "Reactivity 1.4에서 깁스 에너지 변화 ΔG<sup>⦵</sup>을 배웠어요. ΔG<sup>⦵</sup>이 음수이면 반응은 자발적이에요. E<sup>⦵</sup><sub>cell</sub>이 양수일 때도 자발적이에요. 이 둘은 식 하나로 연결돼요.",

    // Gibbs energy and cell potential > equation > dd
    "standard change in Gibbs energy, per mole of the equation as written <span class=\"unit\">J mol-1</span>": "표준 깁스 에너지 변화, 쓰인 반응식 기준 1 mol당 <span class=\"unit\">J mol-1</span>",

    // Gibbs energy and cell potential > equation > dd
    "amount of electrons transferred in the equation as written <span class=\"unit\">mol</span>": "쓰인 반응식에서 이동한 전자의 물질량 <span class=\"unit\">mol</span>",

    // Gibbs energy and cell potential > equation > dd
    "Faraday constant, 9.65 × 10<sup>4</sup> <span class=\"unit\">C mol-1</span>": "패러데이 상수, 9.65 × 10<sup>4</sup> <span class=\"unit\">C mol-1</span>",

    // Gibbs energy and cell potential > equation > dd
    "standard cell potential, E⦵cell <span class=\"unit\">V</span>": "표준 전지 전위, E⦵cell <span class=\"unit\">V</span>",

    // Gibbs energy and cell potential > p
    "Because of the minus sign, a positive E<sup>⦵</sup><sub>cell</sub> always gives a negative ΔG<sup>⦵</sup>. Coulombs × volts = joules, so the answer comes out in J mol<sup>−1</sup>. Divide by 1000 to give kJ mol<sup>−1</sup>.": "마이너스 부호 때문에 E<sup>⦵</sup><sub>cell</sub>이 양수이면 ΔG<sup>⦵</sup>은 항상 음수예요. 쿨롬 × 볼트 = 줄이므로 답은 J mol<sup>−1</sup> 단위로 나와요. 1000으로 나누면 kJ mol<sup>−1</sup>이 돼요.",

    // Gibbs energy and cell potential > p
    "Find <i>n</i> from the balanced equation. It is the number of electrons that cancel when you add the two half-equations.": "균형 잡힌 반응식에서 <i>n</i>을 구하세요. 두 반쪽 반응식을 더할 때 사라지는 전자의 수예요.",

    // Gibbs energy and cell potential > aria-label attribute
    "Three rows linking the sign of the standard cell potential to the sign of delta G and the spontaneity. A positive cell potential gives a negative delta G, so the reaction is spontaneous under standard conditions and K is greater than 1. A negative cell potential gives a positive delta G, so it is not spontaneous and K is less than 1. A cell potential of zero gives delta G of zero and K equal to 1.": "표준 전지 전위의 부호를 ΔG의 부호와 자발성에 연결한 세 줄. 전지 전위가 양수이면 ΔG는 음수이므로 반응은 표준 조건에서 자발적이고 K는 1보다 크다. 전지 전위가 음수이면 ΔG는 양수이므로 자발적이지 않고 K는 1보다 작다. 전지 전위가 0이면 ΔG는 0이고 K는 1과 같다.",

    // Gibbs energy and cell potential > figure label
    "spontaneous": "자발적",

    // Gibbs energy and cell potential > figure label
    "not spontaneous": "자발적이지 않음",

    // Gibbs energy and cell potential > figure label
    "at equilibrium": "평형 상태",

    // Gibbs energy and cell potential > figcaption
    "One sign decides all three. Because ΔG<sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>, the signs of <i>E</i><sup>⦵</sup><sub>cell</sub> and ΔG<sup>⦵</sup> are always opposite. The zinc–copper cell gives ΔG<sup>⦵</sup> = −212 kJ mol<sup>−1</sup>.": "부호 하나가 세 가지를 모두 정해요. ΔG<sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>이므로 <i>E</i><sup>⦵</sup><sub>cell</sub>과 ΔG<sup>⦵</sup>의 부호는 항상 반대예요. 아연–구리 전지는 ΔG<sup>⦵</sup> = −212 kJ mol<sup>−1</sup>이에요.",

    // Gibbs energy and cell potential > aria-label attribute
    "A unit trace for delta G equals minus n F E using the zinc–copper cell. Two moles of electrons times 96500 coulombs per mole times 1.10 volts. One volt is one joule per coulomb, so the coulombs cancel and the answer is in joules per mole: minus 212300 joules per mole, which is minus 212 kilojoules per mole after dividing by 1000.": "아연–구리 전지로 보는 델타 G = −nFE의 단위 추적. 전자 2 mol 곱하기 mol당 96500 쿨롬 곱하기 1.10 볼트. 1 볼트는 쿨롬당 1 줄이므로 쿨롬이 약분되어 답은 mol당 줄 단위이다. −212300 줄/mol이고, 1000으로 나누면 −212 킬로줄/mol이다.",

    // Gibbs energy and cell potential > figcaption
    "Following the units through ΔG<sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. Volts are joules per coulomb, so the coulombs cancel and the result is in J mol<sup>−1</sup>. Divide by 1000 for kJ mol<sup>−1</sup>.": "ΔG<sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>에서 단위를 따라가 봐요. 볼트는 쿨롬당 줄이므로 쿨롬이 약분되고 결과는 J mol<sup>−1</sup>이에요. kJ mol<sup>−1</sup>로 나타내려면 1000으로 나눠요.",

    // Gibbs energy and cell potential > worked example > data-kicker attribute
    "Worked example 4": "예제 4",

    // Gibbs energy and cell potential > worked example > h3
    "ΔG<sup>⦵</sup> for an aluminium–copper cell": "알루미늄–구리 전지의 ΔG<sup>⦵</sup>",

    // Gibbs energy and cell potential > worked example > p
    "Calculate ΔG<sup>⦵</sup>, in kJ mol<sup>−1</sup>, for <span class=\"chem\">2Al + 3Cu^2+ -&gt; 2Al^3+ + 3Cu</span>. E<sup>⦵</sup><sub>cell</sub> = +2.00 V.": "<span class=\"chem\">2Al + 3Cu^2+ -&gt; 2Al^3+ + 3Cu</span>의 ΔG<sup>⦵</sup>을 kJ mol<sup>−1</sup> 단위로 계산하시오. E<sup>⦵</sup><sub>cell</sub> = +2.00 V.",

    // Gibbs energy and cell potential > worked example > data-title attribute
    "Find n": "n 구하기",

    // Gibbs energy and cell potential > worked example > p
    "Two aluminium atoms each lose 3 electrons; three copper ions each gain 2.": "알루미늄 원자 2개는 각각 전자 3개를 잃고, 구리 이온 3개는 각각 전자 2개를 얻어요.",

    // Gibbs energy and cell potential > worked example > maths line
    "2 × 3 = 3 × 2 = 6, so <i>n</i> = 6": "2 × 3 = 3 × 2 = 6 이므로 <i>n</i> = 6",

    // Gibbs energy and cell potential > worked example > data-title attribute
    "Substitute": "대입하기",

    // Gibbs energy and cell potential > worked example > p
    "F and E<sup>⦵</sup> in SI units give J mol<sup>−1</sup>.": "F와 E<sup>⦵</sup>를 SI 단위로 쓰면 J mol<sup>−1</sup>이 나와요.",

    // Gibbs energy and cell potential > worked example > data-title attribute
    "Convert and round": "단위 바꾸고 반올림하기",

    // Gibbs energy and cell potential > worked example > p
    "The question asks for kJ mol<sup>−1</sup>. E<sup>⦵</sup> has 3 significant figures.": "문제는 kJ mol<sup>−1</sup>를 요구해요. E<sup>⦵</sup>는 유효 숫자가 3자리예요.",

    // Gibbs energy and cell potential > worked example > p
    "ΔG<sup>⦵</sup> = −1.16 × 10<sup>3</sup> kJ mol<sup>−1</sup>. Negative, so spontaneous, as the positive E<sup>⦵</sup><sub>cell</sub> already said.": "ΔG<sup>⦵</sup> = −1.16 × 10<sup>3</sup> kJ mol<sup>−1</sup>. 음수이므로 자발적이고, 양수인 E<sup>⦵</sup><sub>cell</sub>이 이미 말해 준 것과 같아요.",

    // Gibbs energy and cell potential > try it > p
    "For <span class=\"chem\">Zn + 2Ag^+ -&gt; Zn^2+ + 2Ag</span>, E<sup>⦵</sup><sub>cell</sub> = +1.56 V. Calculate ΔG<sup>⦵</sup>, in kJ mol<sup>−1</sup>.": "<span class=\"chem\">Zn + 2Ag^+ -&gt; Zn^2+ + 2Ag</span>에서 E<sup>⦵</sup><sub>cell</sub> = +1.56 V예요. ΔG<sup>⦵</sup>을 kJ mol<sup>−1</sup> 단위로 계산하시오.",

    // Gibbs energy and cell potential > try it > li
    "How many electrons does one zinc atom give away? That is <i>n</i>.": "아연 원자 하나는 전자를 몇 개 내놓을까요? 그것이 <i>n</i>이에요.",

    // Gibbs energy and cell potential > try it > li
    "ΔG<sup>⦵</sup> = −2 × 96 500 × 1.56, in J mol<sup>−1</sup>. Then divide by 1000.": "ΔG<sup>⦵</sup> = −2 × 96 500 × 1.56, 단위는 J mol<sup>−1</sup>이에요. 그다음 1000으로 나누세요.",

    // Gibbs energy and cell potential > common mistake > p
    "Two slips cost the most marks here. Using the wrong <i>n</i> (it is the electrons transferred in the whole equation, not the charge on one ion). And leaving the answer in J when kJ mol<sup>−1</sup> is asked.": "여기서 점수를 가장 많이 잃는 실수는 두 가지예요. 하나는 틀린 <i>n</i>을 쓰는 것(<i>n</i>은 이온 하나의 전하가 아니라 반응식 전체에서 이동한 전자 수예요). 다른 하나는 kJ mol<sup>−1</sup>를 요구했는데 J로 답을 남겨 두는 것이에요.",

    // Gibbs energy and cell potential > exam tip (shown in English + translation) > p
    "Show <i>n</i> clearly, then the substitution. Give ΔG<sup>⦵</sup> with its sign and units, to 3 significant figures: −301 kJ mol<sup>−1</sup>.": "<i>n</i>을 분명히 보이고 그다음 대입식을 쓰세요. ΔG<sup>⦵</sup>은 부호와 단위를 붙여 유효 숫자 3자리로 쓰세요: −301 kJ mol<sup>−1</sup>.",

    // Gibbs energy and cell potential > data booklet note > p
    "The data booklet gives ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> in its equations section and F = 9.65 × 10<sup>4</sup> C mol<sup>−1</sup> in its constants section.": "데이터 부클릿의 식 섹션에 ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup>가, 상수 섹션에 F = 9.65 × 10<sup>4</sup> C mol<sup>−1</sup>이 나와 있어요.",

    // Gibbs energy and cell potential > data-title attribute
    "ΔG⦵ and E⦵: quick check": "ΔG⦵와 E⦵: 빠른 확인",

    // Electrolysis of aqueous solutions > data-toc attribute
    // Electrolysis of aqueous solutions > h2
    "Electrolysis of aqueous solutions": "수용액의 전기 분해",

    // Electrolysis of aqueous solutions > p
    "In a molten salt there is one cation and one anion, so the products are easy to predict. In an aqueous solution there is a competitor: water. Water can be reduced at the cathode and oxidized at the anode.": "용융 염에는 양이온 하나와 음이온 하나뿐이어서 생성물을 쉽게 예측할 수 있어요. 수용액에는 경쟁자가 있어요. 바로 물이에요. 물은 환원 전극에서 환원될 수 있고 산화 전극에서 산화될 수 있어요.",

    // Electrolysis of aqueous solutions > table > caption
    "The two water half-equations": "물의 두 가지 반쪽 반응식",

    // Electrolysis of aqueous solutions > table > th
    "Electrode": "전극",

    // Electrolysis of aqueous solutions > table > th
    "Half-equation": "반쪽 반응식",

    // Electrolysis of aqueous solutions > table > th
    "cathode (−), reduction": "환원 전극 (−), 환원",

    // Electrolysis of aqueous solutions > table > td
    "<span class=\"chem\">2H2O + 2e- -&gt; H2 + 2OH^-</span>": "<span class=\"chem\">2H2O + 2e- -&gt; H2 + 2OH^-</span>",

    // Electrolysis of aqueous solutions > table > th
    "anode (+), oxidation": "산화 전극 (+), 산화",

    // Electrolysis of aqueous solutions > p
    "The anode value is the one printed for <span class=\"chem\">O2 + 4H^+ + 4e- &lt;=&gt; 2H2O</span>. At the anode this half-equation runs backwards.": "산화 전극의 값은 <span class=\"chem\">O2 + 4H^+ + 4e- &lt;=&gt; 2H2O</span>에 인쇄된 값이에요. 산화 전극에서는 이 반쪽 반응식이 거꾸로 일어나요.",

    // Electrolysis of aqueous solutions > aria-label attribute
    "A decision tree for electrolysing an aqueous solution. Cathode: if the metal ion has an electrode potential more positive than minus 0.83 volts, the metal is deposited, for example copper or silver; otherwise hydrogen forms from water, for example with sodium or potassium ions. Anode: if the anode is copper, it dissolves. If not, and the anion is iodide, bromide or concentrated chloride, the halogen forms. Otherwise oxygen forms from water, for example from sulfate, nitrate or dilute chloride.": "수용액을 전기 분해할 때의 판단 나무. 환원 전극: 금속 이온의 전극 전위가 −0.83 볼트보다 더 양수이면 금속이 석출된다(예: 구리, 은). 그렇지 않으면 물에서 수소가 생긴다(예: 나트륨 이온, 칼륨 이온). 산화 전극: 산화 전극이 구리이면 녹는다. 그렇지 않고 음이온이 아이오딘화, 브로민화, 진한 염화 이온이면 할로젠이 생긴다. 그 밖에는 물에서 산소가 생긴다(예: 황산 이온, 질산 이온, 묽은 염화 이온).",

    // Electrolysis of aqueous solutions > figure label
    // Electroplating > figure label
    "Cathode (−): reduction": "환원 전극 (−): 환원",

    // Electrolysis of aqueous solutions > figure label
    "Metal is deposited": "금속이 석출됨",

    // Electrolysis of aqueous solutions > figure label
    "Hydrogen forms": "수소가 생김",

    // Electrolysis of aqueous solutions > figure label
    // Electroplating > figure label
    "Anode (+): oxidation": "산화 전극 (+): 산화",

    // Electrolysis of aqueous solutions > figure label
    "Anode dissolves": "산화 전극이 녹음",

    // Electrolysis of aqueous solutions > figure label
    "Halogen forms": "할로젠이 생김",

    // Electrolysis of aqueous solutions > figure label
    "Oxygen forms": "산소가 생김",

    // Electrolysis of aqueous solutions > figcaption
    "Decision tree for the products of electrolysis in aqueous solution. Work down each side separately: the cathode and the anode do not affect each other.": "수용액에서 전기 분해 생성물을 정하는 판단 나무. 양쪽을 따로따로 따라 내려가세요. 환원 전극과 산화 전극은 서로 영향을 주지 않아요.",

    // Electrolysis of aqueous solutions > h3
    "The rules": "규칙",

    // Electrolysis of aqueous solutions > li
    "<strong>Cathode:</strong> the species with the <strong>more positive</strong> E<sup>⦵</sup> is reduced. <span class=\"chem\">Cu^2+</span> (+0.34 V) and <span class=\"chem\">Ag^+</span> (+0.80 V) beat water, so the metal is deposited. <span class=\"chem\">Na^+</span> (−2.71 V) and <span class=\"chem\">K^+</span> (−2.93 V) lose to water, so hydrogen forms.": "<strong>환원 전극:</strong> E<sup>⦵</sup>가 <strong>더 양수인</strong> 화학종이 환원돼요. <span class=\"chem\">Cu^2+</span>(+0.34 V)와 <span class=\"chem\">Ag^+</span>(+0.80 V)는 물을 이기므로 금속이 석출돼요. <span class=\"chem\">Na^+</span>(−2.71 V)와 <span class=\"chem\">K^+</span>(−2.93 V)는 물에 져서 수소가 생겨요.",

    // Electrolysis of aqueous solutions > li
    "<strong>Anode:</strong> the species with the <strong>less positive</strong> E<sup>⦵</sup> is oxidized. <span class=\"chem\">I^-</span> (+0.54 V) and <span class=\"chem\">Br^-</span> (+1.07 V) beat water, so the halogen forms. Sulfate and nitrate ions are very hard to oxidize, so water is oxidized and oxygen forms.": "<strong>산화 전극:</strong> E<sup>⦵</sup>가 <strong>덜 양수인</strong> 화학종이 산화돼요. <span class=\"chem\">I^-</span>(+0.54 V)와 <span class=\"chem\">Br^-</span>(+1.07 V)는 물을 이기므로 할로젠이 생겨요. 황산 이온과 질산 이온은 산화되기 매우 어려우므로 물이 산화되어 산소가 생겨요.",

    // Electrolysis of aqueous solutions > li
    "<strong>Chloride is the close case.</strong> <span class=\"chem\">Cl^-</span> (+1.36 V) and water (+1.23 V) are close. In a <strong>concentrated</strong> chloride solution chlorine is the main product. In a <strong>dilute</strong> solution, mainly oxygen forms.": "<strong>염화 이온은 아슬아슬한 경우예요.</strong> <span class=\"chem\">Cl^-</span>(+1.36 V)와 물(+1.23 V)은 값이 비슷해요. <strong>진한</strong> 염화 이온 용액에서는 염소가 주된 생성물이에요. <strong>묽은</strong> 용액에서는 주로 산소가 생겨요.",

    // Electrolysis of aqueous solutions > li
    "<strong>The electrode can take part.</strong> A copper anode (+0.34 V) is oxidized more readily than water or any anion here. It dissolves: <span class=\"chem\">Cu -&gt; Cu^2+ + 2e-</span>. Inert electrodes (graphite or platinum) do not react.": "<strong>전극이 반응에 참여할 수도 있어요.</strong> 구리 산화 전극(+0.34 V)은 여기 있는 물이나 어떤 음이온보다 더 쉽게 산화돼요. 그래서 녹아요: <span class=\"chem\">Cu -&gt; Cu^2+ + 2e-</span>. 불활성 전극(흑연이나 백금)은 반응하지 않아요.",

    // Electrolysis of aqueous solutions > widget > data-title attribute
    "Aqueous electrolysis explorer": "수용액 전기 분해 탐구",

    // Electrolysis of aqueous solutions > widget > figcaption
    "Choose a solution, its concentration (for chlorides) and the electrode material. The tables show which species compete at each electrode and which one wins.": "용액, (염화물의 경우) 농도, 전극 재료를 고르세요. 표는 각 전극에서 어떤 화학종이 경쟁하고 어느 쪽이 이기는지 보여 줘요.",

    // Electrolysis of aqueous solutions > worked example > data-kicker attribute
    "Worked example 5": "예제 5",

    // Electrolysis of aqueous solutions > worked example > h3
    "Concentrated and dilute sodium chloride": "진한 염화 나트륨 용액과 묽은 염화 나트륨 용액",

    // Electrolysis of aqueous solutions > worked example > p
    "Deduce the products at each electrode when aqueous sodium chloride is electrolysed with inert electrodes, (a) as a concentrated solution and (b) as a dilute solution. Write the half-equations.": "염화 나트륨 수용액을 불활성 전극으로 전기 분해할 때 각 전극의 생성물을 추론하시오 (deduce). (a) 진한 용액일 때와 (b) 묽은 용액일 때를 각각 쓰고, 반쪽 반응식을 쓰시오.",

    // Electrolysis of aqueous solutions > worked example > data-title attribute
    "List the species": "화학종 나열하기",

    // Electrolysis of aqueous solutions > worked example > p
    "Every species in the beaker could react.": "비커 안의 모든 화학종이 반응할 수 있어요.",

    // Electrolysis of aqueous solutions > worked example > data-title attribute
    "Cathode": "환원 전극",

    // Electrolysis of aqueous solutions > worked example > p
    "Compare <span class=\"chem\">Na^+</span> (−2.71 V) with water (−0.83 V). The more positive value is reduced.": "<span class=\"chem\">Na^+</span>(−2.71 V)과 물(−0.83 V)을 비교해요. 더 양수인 값이 환원돼요.",

    // Electrolysis of aqueous solutions > worked example > maths line
    "<span class=\"chem\">2H2O + 2e- -&gt; H2 + 2OH^-</span>: hydrogen, in both solutions": "<span class=\"chem\">2H2O + 2e- -&gt; H2 + 2OH^-</span>: 두 용액 모두 수소",

    // Electrolysis of aqueous solutions > worked example > data-title attribute
    "Anode, concentrated": "산화 전극, 진한 용액",

    // Electrolysis of aqueous solutions > worked example > p
    "Water (+1.23 V) and chloride (+1.36 V) are close, and there is a lot of chloride.": "물(+1.23 V)과 염화 이온(+1.36 V)은 값이 비슷하고, 염화 이온이 많아요.",

    // Electrolysis of aqueous solutions > worked example > maths line
    "<span class=\"chem\">2Cl^- -&gt; Cl2 + 2e-</span>: chlorine": "<span class=\"chem\">2Cl^- -&gt; Cl2 + 2e-</span>: 염소",

    // Electrolysis of aqueous solutions > worked example > data-title attribute
    "Anode, dilute": "산화 전극, 묽은 용액",

    // Electrolysis of aqueous solutions > worked example > p
    "Few chloride ions, and E<sup>⦵</sup> slightly favours water.": "염화 이온이 적고, E<sup>⦵</sup>는 물 쪽이 약간 유리해요.",

    // Electrolysis of aqueous solutions > worked example > maths line
    "<span class=\"chem\">2H2O -&gt; O2 + 4H^+ + 4e-</span>: mainly oxygen": "<span class=\"chem\">2H2O -&gt; O2 + 4H^+ + 4e-</span>: 주로 산소",

    // Electrolysis of aqueous solutions > worked example > p
    "Concentrated: hydrogen and chlorine (Na<sup>+</sup> and OH<sup>−</sup> remain, so the solution becomes alkaline). Dilute: hydrogen and mainly oxygen; in effect, water is electrolysed.": "진한 용액: 수소와 염소(Na<sup>+</sup>과 OH<sup>−</sup>가 남으므로 용액은 염기성이 돼요). 묽은 용액: 수소와 주로 산소. 사실상 물이 전기 분해되는 거예요.",

    // Electrolysis of aqueous solutions > try it > p
    "Water acidified with dilute sulfuric acid is electrolysed with inert electrodes. 15.0 cm<sup>3</sup> of oxygen is collected at the anode. What volume of hydrogen is collected at the cathode, at the same temperature and pressure, in cm<sup>3</sup>?": "묽은 황산으로 산성화한 물을 불활성 전극으로 전기 분해해요. 산화 전극에서 산소 15.0 cm<sup>3</sup>가 모여요. 같은 온도와 압력에서 환원 전극에 모이는 수소의 부피는 몇 cm<sup>3</sup>일까요?",

    // Electrolysis of aqueous solutions > try it > li
    "Make the electrons equal: <span class=\"chem\">2H2O -&gt; O2 + 4H^+ + 4e-</span> and <span class=\"chem\">4H^+ + 4e- -&gt; 2H2</span>.": "전자 수를 같게 맞춰요: <span class=\"chem\">2H2O -&gt; O2 + 4H^+ + 4e-</span>과 <span class=\"chem\">4H^+ + 4e- -&gt; 2H2</span>.",

    // Electrolysis of aqueous solutions > try it > li
    "For every 1 mol of oxygen, 2 mol of hydrogen form. Equal amounts of gas have equal volumes.": "산소 1 mol마다 수소 2 mol이 생겨요. 기체의 양이 같으면 부피도 같아요.",

    // Electrolysis of aqueous solutions > common mistake > p
    "Wrong idea: “sodium is deposited at the cathode from sodium chloride solution.” That only happens in molten sodium chloride. In water, water is reduced instead, because its E<sup>⦵</sup> is far more positive.": "틀린 생각: “염화 나트륨 수용액의 환원 전극에서 나트륨이 석출된다.” 이런 일은 용융 염화 나트륨에서만 일어나요. 물에서는 E<sup>⦵</sup>가 훨씬 더 양수인 물이 대신 환원돼요.",

    // Electrolysis of aqueous solutions > common mistake > p
    "With copper electrodes in copper(II) sulfate, there is no oxygen. The copper anode itself is oxidized and dissolves. Copper moves from the anode to the cathode, so the solution does not change.": "황산 구리(II) 수용액에서 구리 전극을 쓰면 산소가 생기지 않아요. 구리 산화 전극 자체가 산화되어 녹아요. 구리가 산화 전극에서 환원 전극으로 옮겨 가므로 용액은 변하지 않아요.",

    // Electrolysis of aqueous solutions > exam tip (shown in English + translation) > p
    "To explain a product, name the competing species at that electrode and compare their E<sup>⦵</sup> values. For sodium chloride, say how the concentration affects the anode product.": "생성물을 설명하려면 그 전극에서 경쟁하는 화학종을 말하고 E<sup>⦵</sup> 값을 비교하세요. 염화 나트륨의 경우에는 농도가 산화 전극 생성물에 어떻게 영향을 주는지도 말하세요.",

    // Electrolysis of aqueous solutions > not needed for IB > data-title attribute
    "How far to go": "어디까지 알아야 할까",

    // Electrolysis of aqueous solutions > not needed for IB > p
    "The outcome is to deduce products from E<sup>⦵</sup> values. The examples here (water, concentrated and dilute sodium chloride, copper(II) sulfate with inert and copper electrodes) were named in the previous IB guide and have not been confirmed in the current one, but they are the standard illustrations. The term \"overpotential\" and any explanation of it are not required.": "학습 성과는 E<sup>⦵</sup> 값으로 생성물을 추론하는 것이에요. 여기에 나온 예(물, 진한 염화 나트륨과 묽은 염화 나트륨, 불활성 전극과 구리 전극을 쓴 황산 구리(II))는 이전 IB 안내서에 명시되어 있었고 현재 안내서에서는 확인되지 않았지만, 대표적인 예시예요. “과전압”이라는 용어와 그 설명은 필요하지 않아요.",

    // Electrolysis of aqueous solutions > data-title attribute
    "Aqueous electrolysis: quick check": "수용액 전기 분해: 빠른 확인",

    // Electroplating > data-toc attribute
    // Electroplating > h2
    "Electroplating": "전기 도금",

    // Electroplating > p
    "<dfn data-def=\"Using electrolysis to coat an object with a thin layer of metal. The object is the cathode.\">Electroplating</dfn> uses electrolysis to coat an object with a thin layer of metal. It protects steel from corrosion, or makes a cheap object look like silver or gold.": "<dfn data-def=\"전기 분해를 이용해 물체를 얇은 금속층으로 덮는 것. 물체가 환원 전극이다.\">전기 도금 <span class=\"en-term\">(electroplating)</span></dfn>은 전기 분해를 이용해 물체를 얇은 금속층으로 덮는 거예요. 강철을 부식에서 보호하거나, 값싼 물건을 은이나 금처럼 보이게 만들어요.",

    // Electroplating > data-def attribute
    "Using electrolysis to coat an object with a thin layer of metal. The object is the cathode.": "전기 분해를 이용해 물체를 얇은 금속층으로 덮는 것. 물체가 환원 전극이다.",

    // Electroplating > p
    "It is the copper-electrode cell from the last section, with the object as the cathode:": "앞 절의 구리 전극 전지에서 물체를 환원 전극으로 한 것과 같아요.",

    // Electroplating > li
    "The <strong>object</strong> is the <strong>cathode</strong>, connected to the negative terminal. Metal ions are reduced onto it.": "<strong>물체</strong>는 <strong>환원 전극</strong>이고 (−)단자에 연결해요. 금속 이온이 그 위에 환원돼요.",

    // Electroplating > li
    "The <strong>anode</strong> is a bar of the <strong>plating metal</strong>. It is oxidized and dissolves.": "<strong>산화 전극</strong>은 <strong>도금할 금속</strong>으로 된 막대예요. 산화되어 녹아요.",

    // Electroplating > li
    "The <strong>electrolyte</strong> is an aqueous solution of a salt of the <strong>plating metal</strong>.": "<strong>전해질</strong>은 <strong>도금할 금속</strong>의 염 수용액이에요.",

    // Electroplating > p
    "The anode puts metal ions into the solution as fast as the cathode removes them, so the concentration of the electrolyte stays the same.": "환원 전극이 금속 이온을 없애는 만큼 산화 전극이 용액에 금속 이온을 내놓으므로 전해질의 농도는 그대로예요.",

    // Electroplating > widget > data-title attribute
    "Electroplating set-up": "전기 도금 장치",

    // Electroplating > widget > figcaption
    "The set-up starts with two mistakes. Change the connections, the other electrode and the electrolyte until the key is plated with the metal you chose. The time slider shows the coating grow.": "장치에는 처음에 잘못 연결된 것이 두 군데 있어요. 열쇠에 고른 금속이 도금될 때까지 연결, 다른 전극, 전해질을 바꿔 보세요. 시간 슬라이더로 도금층이 두꺼워지는 것을 볼 수 있어요.",

    // Electroplating > aria-label attribute
    "An electroplating cell. A direct-current supply is connected by wires. The negative terminal goes to the object being plated, which is the cathode on the left. The positive terminal goes to a copper bar, the anode on the right. Both dip into copper(II) sulfate solution. Electrons travel round the wire from the anode to the cathode. At the cathode copper ions are reduced and copper deposits on the object. At the anode copper dissolves as copper ions. Copper ions move through the solution towards the cathode.": "전기 도금 전지. 직류 전원이 도선으로 연결되어 있다. (−)단자는 도금할 물체, 곧 왼쪽의 환원 전극에 연결된다. (+)단자는 구리 막대, 곧 오른쪽의 산화 전극에 연결된다. 둘 다 황산 구리(II) 용액에 잠겨 있다. 전자는 도선을 따라 산화 전극에서 환원 전극으로 간다. 환원 전극에서는 구리 이온이 환원되어 물체 위에 구리가 석출된다. 산화 전극에서는 구리가 구리 이온으로 녹아 나온다. 구리 이온은 용액 속에서 환원 전극 쪽으로 움직인다.",

    // Electroplating > figure label
    "DC supply": "직류 전원",

    // Electroplating > figure label
    "object": "물체",

    // Electroplating > figure label
    "Cu bar": "Cu 막대",

    // Electroplating > figure label
    "Cu²⁺ move to the cathode": "Cu²⁺는 환원 전극으로 이동",

    // Electroplating > figure label
    "copper plates the object": "구리가 물체에 도금됨",

    // Electroplating > figure label
    "the bar dissolves": "막대가 녹음",

    // Electroplating > figcaption
    "An electroplating cell. The object is the cathode, the plating metal is the anode, and the electrolyte contains ions of the plating metal. The anode replaces the ions the cathode uses, so the concentration stays constant.": "전기 도금 전지. 물체는 환원 전극이고, 도금할 금속은 산화 전극이며, 전해질에는 도금할 금속의 이온이 들어 있어요. 산화 전극이 환원 전극에서 쓰인 이온을 채워 주므로 농도는 일정해요.",

    // Electroplating > worked example > data-kicker attribute
    "Worked example 6": "예제 6",

    // Electroplating > worked example > h3
    "Copper-plating an iron key": "철 열쇠에 구리 도금하기",

    // Electroplating > worked example > p
    "An iron key is to be plated with copper. State the electrode the key should be, choose the anode and the electrolyte, and deduce the equations at both electrodes.": "철 열쇠에 구리를 도금하려고 해요. 열쇠가 어느 전극이어야 하는지 쓰고(state), 산화 전극과 전해질을 고르고, 두 전극의 반응식을 추론하시오 (deduce).",

    // Electroplating > worked example > data-title attribute
    "Place the object": "물체 놓기",

    // Electroplating > worked example > p
    "Copper must be deposited by reduction, which happens at the cathode.": "구리는 환원으로 석출되어야 하고, 환원은 환원 전극에서 일어나요.",

    // Electroplating > worked example > p
    "The key is the cathode, connected to the negative terminal.": "열쇠는 환원 전극이고, (−)단자에 연결해요.",

    // Electroplating > worked example > data-title attribute
    "Choose the electrolyte": "전해질 고르기",

    // Electroplating > worked example > p
    "The ions to be reduced must be copper ions.": "환원될 이온은 구리 이온이어야 해요.",

    // Electroplating > worked example > p
    "Aqueous copper(II) sulfate. Cu<sup>2+</sup> (+0.34 V) is reduced in preference to water (−0.83 V).": "황산 구리(II) 수용액. Cu<sup>2+</sup>(+0.34 V)가 물(−0.83 V)보다 먼저 환원돼요.",

    // Electroplating > worked example > data-title attribute
    "Choose the anode": "산화 전극 고르기",

    // Electroplating > worked example > p
    "A copper anode replaces the ions that are used up.": "구리 산화 전극이 쓰인 이온을 채워 줘요.",

    // Electroplating > worked example > p
    "A bar of copper, connected to the positive terminal.": "구리 막대, (+)단자에 연결해요.",

    // Electroplating > worked example > data-title attribute
    "Write the equations": "반응식 쓰기",

    // Electroplating > worked example > p
    "Reduction at the cathode, oxidation at the anode.": "환원 전극에서는 환원, 산화 전극에서는 산화가 일어나요.",

    // Electroplating > worked example > maths line
    "cathode (key): <span class=\"chem\">Cu^2+ + 2e- -&gt; Cu</span>": "환원 전극(열쇠): <span class=\"chem\">Cu^2+ + 2e- -&gt; Cu</span>",

    // Electroplating > worked example > maths line
    "anode: <span class=\"chem\">Cu -&gt; Cu^2+ + 2e-</span>": "산화 전극: <span class=\"chem\">Cu -&gt; Cu^2+ + 2e-</span>",

    // Electroplating > worked example > p
    "Key = cathode (−); copper anode (+); CuSO<sub>4</sub>(aq). The copper anode gets thinner, the key gains a copper coating, and the solution stays the same colour.": "열쇠 = 환원 전극 (−); 구리 산화 전극 (+); CuSO<sub>4</sub>(aq). 구리 산화 전극은 얇아지고, 열쇠에는 구리 도금층이 생기며, 용액의 색은 그대로예요.",

    // Electroplating > common mistake > p
    "Wrong idea: “the object to be plated is the anode.” At the anode the object would be oxidized and would corrode. Plating needs reduction, so the object is always the cathode.": "틀린 생각: “도금할 물체가 산화 전극이다.” 산화 전극에서는 물체가 산화되어 부식돼요. 도금에는 환원이 필요하므로 물체는 항상 환원 전극이에요.",

    // Electroplating > exam tip (shown in English + translation) > p
    "A full answer names three things: the object as the cathode (negative), the anode as the plating metal, and an electrolyte containing ions of the plating metal. Then give one half-equation for each electrode.": "완전한 답은 세 가지를 말해요. 환원 전극((−)극)인 물체, 도금할 금속인 산화 전극, 도금할 금속의 이온이 든 전해질이에요. 그다음 각 전극의 반쪽 반응식을 하나씩 쓰세요.",

    // Electroplating > not needed for IB > p
    "Calculations with Faraday’s laws (charge Q = It, mass of metal deposited, volume of gas evolved from the charge passed) are not in the current IB course. They were in the previous guide, so you may see them in older books and past papers.": "패러데이 법칙을 이용한 계산(전하량 Q = It, 석출된 금속의 질량, 흐른 전하량으로 발생한 기체의 부피)은 현재 IB 과정에 없어요. 이전 안내서에는 있었으므로 오래된 책이나 기출 문제에서 볼 수 있어요.",

    // Electroplating > data-title attribute
    "Electroplating: quick check": "전기 도금: 빠른 확인",

    // Linking it up > h2
    "Linking it up": "연결해서 보기",

    // Linking it up > p
    "Questions that connect this topic to others, with short answers.": "이 주제를 다른 주제와 연결하는 질문과 짧은 답.",

    // Linking it up > h3
    "How do E<sup>⦵</sup> values relate to the activity series?": "E<sup>⦵</sup> 값은 금속의 반응성 계열과 어떤 관계가 있을까요?",

    // Linking it up > p
    "The activity series (Reactivity 3.2.3) ranks metals by how readily they are oxidized. E<sup>⦵</sup> values put numbers on the same order: the more negative E<sup>⦵</sup>(M<sup>n+</sup>/M), the more reactive the metal. A metal displaces another metal from solution when its E<sup>⦵</sup> is more negative, which is the same as saying E<sup>⦵</sup><sub>cell</sub> is positive.": "금속의 반응성 계열(Reactivity 3.2.3)은 금속이 얼마나 쉽게 산화되는지로 순위를 매겨요. E<sup>⦵</sup> 값은 같은 순서를 수치로 나타내요. E<sup>⦵</sup>(M<sup>n+</sup>/M)가 더 음수일수록 더 반응성이 큰 금속이에요. 어떤 금속의 E<sup>⦵</sup>가 더 음수이면 그 금속이 용액에서 다른 금속을 치환해요. 이것은 E<sup>⦵</sup><sub>cell</sub>이 양수라는 말과 같아요.",

    // Linking it up > h3
    "How does ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> fit with the other Gibbs energy equations?": "ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup>는 다른 깁스 에너지 식들과 어떻게 어울릴까요?",

    // Linking it up > p
    "All three describe the same quantity (Reactivity 1.4). ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup> gets it from enthalpy and entropy. ΔG<sup>⦵</sup> = −RT ln K links it to the equilibrium constant. ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> gets it from a voltage. So a positive E<sup>⦵</sup><sub>cell</sub> means negative ΔG<sup>⦵</sup> and K greater than 1: at equilibrium, products are favoured.": "세 식은 모두 같은 양(Reactivity 1.4)을 나타내요. ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup>은 엔탈피와 엔트로피로 그 값을 구해요. ΔG<sup>⦵</sup> = −RT ln K는 평형 상수와 연결해요. ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup>는 전압으로 구해요. 그래서 E<sup>⦵</sup><sub>cell</sub>이 양수이면 ΔG<sup>⦵</sup>은 음수이고 K는 1보다 커요. 평형에서 생성물이 유리해요.",

    // Linking it up > h3
    "Why can a reaction with a positive E<sup>⦵</sup><sub>cell</sub> still be very slow?": "E<sup>⦵</sup><sub>cell</sub>이 양수인데도 반응이 매우 느릴 수 있는 이유는 무엇일까요?",

    // Linking it up > p
    "E<sup>⦵</sup><sub>cell</sub> and ΔG<sup>⦵</sup> are about energy, not rate. The rate depends on the activation energy (Reactivity 2.2). Magnesium and cold water have a large positive E<sup>⦵</sup><sub>cell</sub>, but the reaction is very slow, partly because an oxide layer protects the metal.": "E<sup>⦵</sup><sub>cell</sub>과 ΔG<sup>⦵</sup>은 에너지에 관한 것이지 속도에 관한 것이 아니에요. 속도는 활성화 에너지(Reactivity 2.2)에 달려 있어요. 마그네슘과 찬물은 E<sup>⦵</sup><sub>cell</sub>이 큰 양수이지만 반응이 매우 느려요. 산화물 층이 금속을 보호하는 것이 한 이유예요.",

    // Linking it up > h3
    "Why are reactive metals such as sodium and aluminium extracted from molten compounds, not from solutions?": "나트륨이나 알루미늄 같은 반응성이 큰 금속은 왜 용액이 아니라 용융 화합물에서 얻을까요?",

    // Linking it up > p
    "Their ions have very negative E<sup>⦵</sup> values. In aqueous solution, water (−0.83 V) would always be reduced first, giving hydrogen instead of the metal. Without water, the metal ion is the only species that can be reduced (Reactivity 3.2.8).": "이 금속의 이온은 E<sup>⦵</sup> 값이 매우 낮은 음수예요. 수용액에서는 물(−0.83 V)이 항상 먼저 환원되어 금속 대신 수소가 생겨요. 물이 없으면 금속 이온이 환원될 수 있는 유일한 화학종이 돼요(Reactivity 3.2.8).",

    // Exam-style practice > h2
    "Exam-style practice": "기출 유형 연습",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. Questions give the E<sup>⦵</sup> values you need, as the data booklet would. You get feedback after each question, and questions you have not yet answered correctly come up first.": "기초부터 심화까지 세 세트예요. 여기 있는 모든 문제는 AHL(HL 추가 내용)이에요. 필요한 E<sup>⦵</sup> 값은 데이터 부클릿처럼 문제에 주어져요. 문제마다 피드백을 받고, 아직 맞히지 못한 문제가 먼저 나와요.",

    // Exam-style practice > data-title attribute
    "3.2 HL Foundation: one idea at a time": "3.2 HL 기초: 한 번에 한 가지씩",

    // Exam-style practice > data-title attribute
    "3.2 HL Exam standard": "3.2 HL 시험 수준",

    // Exam-style practice > data-title attribute
    "3.2 HL Challenge": "3.2 HL 도전",

    // Exam-style practice > p
    "For oxidation states, half-equations, the activity series, voltaic cells and molten electrolysis, go back to <a href=\"r3-2.html\">3.2 Electron transfer reactions</a>.": "산화수, 반쪽 반응식, 금속의 반응성 계열, 볼타 전지, 용융 염 전기 분해는 <a href=\"r3-2.html\">3.2 전자 이동 반응</a>으로 돌아가서 보세요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "e⁻ →": "e⁻ →",

    // widget string (assets/js/widgets-r3-2h.js)
    "← e⁻": "← e⁻",

    // widget string (assets/js/widgets-r3-2h.js)
    "← anions": "← 음이온",

    // widget string (assets/js/widgets-r3-2h.js)
    "anions →": "음이온 →",

    // widget string (assets/js/widgets-r3-2h.js)
    "identical": "같음",

    // widget string (assets/js/widgets-r3-2h.js)
    "no reaction": "반응 없음",

    // widget string (assets/js/widgets-r3-2h.js)
    "equal E⦵": "E⦵ 같음",

    // widget string (assets/js/widgets-r3-2h.js)
    "SHE": "SHE",

    // widget string (assets/js/widgets-r3-2h.js)
    "Half-cell to measure": "측정할 반쪽 전지",

    // widget string (assets/js/widgets-r3-2h.js)
    "A standard hydrogen electrode joined by a salt bridge and a voltmeter to a second half-cell": "염다리와 전압계로 두 번째 반쪽 전지에 연결된 표준 수소 전극",

    // widget string (assets/js/widgets-r3-2h.js)
    "Voltmeter reading": "전압계 눈금",

    // widget string (assets/js/widgets-r3-2h.js)
    "Sign of the measured electrode": "측정한 전극의 부호",

    // widget string (assets/js/widgets-r3-2h.js)
    "Standard electrode potential, E⦵": "표준 전극 전위, E⦵",

    // widget string (assets/js/widgets-r3-2h.js)
    "{el} electrode is positive": "{el} 전극은 (+)극이에요",

    // widget string (assets/js/widgets-r3-2h.js)
    "{el} electrode is negative": "{el} 전극은 (−)극이에요",

    // widget string (assets/js/widgets-r3-2h.js)
    "The {el} electrode is positive, so reduction happens there. Its half-cell takes electrons from the hydrogen electrode more readily than H⁺ does.": "{el} 전극이 (+)극이므로 그곳에서 환원이 일어나요. 이 반쪽 전지는 H⁺보다 수소 전극에서 전자를 더 쉽게 가져가요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The {el} electrode is negative, so oxidation happens there. It gives electrons to the hydrogen electrode more readily than H₂ does.": "{el} 전극이 (−)극이므로 그곳에서 산화가 일어나요. 이 반쪽 전지는 H₂보다 수소 전극에 전자를 더 쉽게 내줘요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵ is the reading, with the sign of the measured electrode. The hydrogen electrode is 0.00 V by convention.": "E⦵는 눈금값에 측정한 전극의 부호를 붙인 값이에요. 수소 전극은 약속에 따라 0.00 V예요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Standard hydrogen electrode: platinum electrode, H⁺(aq) at 1.00 mol dm⁻³, H₂(g) at 100 kPa, 298 K.": "표준 수소 전극: 백금 전극, 1.00 mol dm⁻³의 H⁺(aq), 100 kPa의 H₂(g), 298 K.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Left half-cell": "왼쪽 반쪽 전지",

    // widget string (assets/js/widgets-r3-2h.js)
    "Right half-cell": "오른쪽 반쪽 전지",

    // widget string (assets/js/widgets-r3-2h.js)
    "Swap sides": "좌우 바꾸기",

    // widget string (assets/js/widgets-r3-2h.js)
    "Voltaic cell: two half-cells, a salt bridge, a voltmeter and the direction of electron flow": "볼타 전지: 반쪽 전지 두 개, 염다리, 전압계, 전자 흐름의 방향",

    // widget string (assets/js/widgets-r3-2h.js)
    "Positive electrode (cathode)": "(+)극 (환원 전극)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Negative electrode (anode)": "(−)극 (산화 전극)",

    // widget string (assets/js/widgets-r3-2h.js)
    "ΔG⦵": "ΔG⦵",

    // widget string (assets/js/widgets-r3-2h.js)
    "Both half-cells are the same, so there is no potential difference and no reaction. Choose two different half-cells.": "두 반쪽 전지가 같으므로 전위차가 없고 반응도 없어요. 서로 다른 반쪽 전지를 고르세요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "These two half-cells have the same E⦵, so E⦵cell = 0.00 V. Neither direction is favoured under standard conditions.": "이 두 반쪽 전지는 E⦵가 같으므로 E⦵cell = 0.00 V예요. 표준 조건에서는 어느 방향도 유리하지 않아요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cathode (+), reduction: the half-cell with the more positive E⦵.": "환원 전극 (+), 환원: E⦵가 더 양수인 반쪽 전지.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Anode (−), oxidation: the half-cell with the less positive E⦵. Its half-equation is reversed.": "산화 전극 (−), 산화: E⦵가 덜 양수인 반쪽 전지. 이 반쪽 반응식은 거꾸로 써요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Overall equation: multiply to make the electrons equal, then add. Here {n} electrons are transferred.": "전체 반응식: 전자 수가 같도록 곱한 다음 더해요. 여기서는 전자 {n}개가 이동해요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵ values are never multiplied by the coefficients in the equation.": "E⦵ 값에는 반응식의 계수를 절대 곱하지 않아요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Oxidizing agent (left side)": "산화제 (왼쪽)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Reducing agent (right side)": "환원제 (오른쪽)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Test me": "확인해 보기",

    // widget string (assets/js/widgets-r3-2h.js)
    "Standard electrode potentials on a vertical scale from −3 V to +3 V, most positive at the top": "−3 V에서 +3 V까지의 세로 눈금 위에 나타낸 표준 전극 전위. 가장 양수인 것이 맨 위",

    // widget string (assets/js/widgets-r3-2h.js)
    "Oxidizing agent": "산화제",

    // widget string (assets/js/widgets-r3-2h.js)
    "Reducing agent": "환원제",

    // widget string (assets/js/widgets-r3-2h.js)
    "Prediction": "예측",

    // widget string (assets/js/widgets-r3-2h.js)
    "↑ stronger oxidizing agents (left side)": "↑ 더 강한 산화제 (왼쪽)",

    // widget string (assets/js/widgets-r3-2h.js)
    "↓ stronger reducing agents (right side)": "↓ 더 강한 환원제 (오른쪽)",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵ / V": "E⦵ / V",

    // widget string (assets/js/widgets-r3-2h.js)
    "both": "둘 다",

    // widget string (assets/js/widgets-r3-2h.js)
    "oxidizing agent": "산화제",

    // widget string (assets/js/widgets-r3-2h.js)
    "reducing agent": "환원제",

    // widget string (assets/js/widgets-r3-2h.js)
    "These are the two sides of the same half-equation. Choose species from two different half-equations.": "이 둘은 같은 반쪽 반응식의 양쪽이에요. 서로 다른 반쪽 반응식에서 화학종을 고르세요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵cell is positive, so the reaction is spontaneous under standard conditions: {ox} oxidizes {red}.": "E⦵cell이 양수이므로 표준 조건에서 반응은 자발적이에요: {ox}이(가) {red}을(를) 산화해요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵cell is negative, so there is no reaction under standard conditions. (The reverse reaction is the spontaneous one.)": "E⦵cell이 음수이므로 표준 조건에서 반응이 일어나지 않아요. (역반응이 자발적이에요.)",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵cell = 0.00 V, so neither direction is favoured under standard conditions.": "E⦵cell = 0.00 V이므로 표준 조건에서 어느 방향도 유리하지 않아요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Make your prediction first.": "먼저 예측해 보세요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Reduction (oxidizing agent):": "환원 (산화제):",

    // widget string (assets/js/widgets-r3-2h.js)
    "Oxidation (reducing agent):": "산화 (환원제):",

    // widget string (assets/js/widgets-r3-2h.js)
    "Overall equation ({n} electrons transferred):": "전체 반응식 (전자 {n}개 이동):",

    // widget string (assets/js/widgets-r3-2h.js)
    "Will {ox} react with {red} under standard conditions? Use the ladder, then choose.": "표준 조건에서 {ox}이(가) {red}과(와) 반응할까요? 사다리를 보고 고르세요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "It reacts": "반응해요",

    // widget string (assets/js/widgets-r3-2h.js)
    "No reaction": "반응 없음",

    // widget string (assets/js/widgets-r3-2h.js)
    "Correct.": "정답이에요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Not this time.": "이번에는 아니에요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The oxidizing agent is higher on the ladder than the reducing agent, so E⦵cell is positive.": "산화제가 환원제보다 사다리에서 위에 있으므로 E⦵cell은 양수예요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The oxidizing agent is lower on the ladder than the reducing agent, so E⦵cell is negative.": "산화제가 환원제보다 사다리에서 아래에 있으므로 E⦵cell은 음수예요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "water (acidified with dilute H₂SO₄)": "물 (묽은 H₂SO₄로 산성화)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Solution": "용액",

    // widget string (assets/js/widgets-r3-2h.js)
    "Concentration": "농도",

    // widget string (assets/js/widgets-r3-2h.js)
    "concentrated": "진함",

    // widget string (assets/js/widgets-r3-2h.js)
    "dilute": "묽음",

    // widget string (assets/js/widgets-r3-2h.js)
    "Electrodes": "전극",

    // widget string (assets/js/widgets-r3-2h.js)
    "inert (graphite or platinum)": "불활성 (흑연 또는 백금)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Electrolytic cell: a power supply, an anode on the left and a cathode on the right, dipping into the solution": "전기 분해 전지: 전원, 왼쪽의 산화 전극, 오른쪽의 환원 전극이 용액에 잠겨 있음",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cathode (−) product": "환원 전극 (−) 생성물",

    // widget string (assets/js/widgets-r3-2h.js)
    "Anode (+) product": "산화 전극 (+) 생성물",

    // widget string (assets/js/widgets-r3-2h.js)
    "What happens to the solution": "용액에 일어나는 일",

    // widget string (assets/js/widgets-r3-2h.js)
    "copper": "구리",

    // widget string (assets/js/widgets-r3-2h.js)
    "Dilute: E⦵ predicts oxygen (+1.23 V is less positive than +1.36 V), and mainly oxygen forms. Some chlorine may also form.": "묽은 용액: E⦵로는 산소가 예측되고(+1.23 V가 +1.36 V보다 덜 양수), 주로 산소가 생겨요. 염소도 조금 생길 수 있어요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Concentrated: the two E⦵ values are close, and the high concentration of Cl⁻ makes chlorine the main product, even though E⦵ alone predicts oxygen.": "진한 용액: 두 E⦵ 값이 비슷하고 Cl⁻ 농도가 높아서, E⦵만으로는 산소가 예측되는데도 염소가 주된 생성물이에요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The copper anode dissolves and copper is deposited on the cathode at the same rate. The Cu²⁺ concentration and the blue colour stay the same.": "구리 산화 전극이 녹고 같은 속도로 환원 전극에 구리가 석출돼요. Cu²⁺ 농도와 파란색은 그대로예요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Only water is decomposed: 2H₂O → 2H₂ + O₂. The volume of hydrogen is twice the volume of oxygen, and the solution slowly becomes more concentrated.": "물만 분해돼요: 2H₂O → 2H₂ + O₂. 수소의 부피는 산소 부피의 두 배이고, 용액은 서서히 더 진해져요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Only water is decomposed: 2H₂O → 2H₂ + O₂. The volume of hydrogen is twice the volume of oxygen, and the acid slowly becomes more concentrated.": "물만 분해돼요: 2H₂O → 2H₂ + O₂. 수소의 부피는 산소 부피의 두 배이고, 산은 서서히 더 진해져요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "OH⁻ ions form at the cathode and the halide ions are used up, so the solution becomes alkaline ({base} forms).": "환원 전극에서 OH⁻ 이온이 생기고 할라이드 이온은 소모되므로 용액이 염기성이 돼요({base}이(가) 생겨요).",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cu²⁺ ions are used up, so the blue colour fades. H⁺ ions form at the anode, so the solution becomes acidic.": "Cu²⁺ 이온이 소모되므로 파란색이 옅어져요. 산화 전극에서 H⁺ 이온이 생기므로 용액이 산성이 돼요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Ag⁺ ions are used up and H⁺ ions form at the anode, so the solution becomes acidic.": "Ag⁺ 이온이 소모되고 산화 전극에서 H⁺ 이온이 생기므로 용액이 산성이 돼요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Copper(II) chloride is used up, so the blue-green colour fades.": "염화 구리(II)가 소모되므로 청록색이 옅어져요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "copper dissolves (Cu²⁺)": "구리가 녹음 (Cu²⁺)",

    // widget string (assets/js/widgets-r3-2h.js)
    "water + dilute H₂SO₄": "물 + 묽은 H₂SO₄",

    // widget string (assets/js/widgets-r3-2h.js)
    "anode (+)": "산화 전극 (+)",

    // widget string (assets/js/widgets-r3-2h.js)
    "cathode (−)": "환원 전극 (−)",

    // widget string (assets/js/widgets-r3-2h.js)
    "(hydrogen gas)": "(수소 기체)",

    // widget string (assets/js/widgets-r3-2h.js)
    "(metal deposited)": "(금속 석출)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cu dissolves as Cu²⁺": "Cu가 Cu²⁺로 녹음",

    // widget string (assets/js/widgets-r3-2h.js)
    "✓ happens:": "✓ 일어남:",

    // widget string (assets/js/widgets-r3-2h.js)
    "(the anode itself)": "(산화 전극 자체)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Possible reaction": "가능한 반응",

    // widget string (assets/js/widgets-r3-2h.js)
    "At the cathode (−): the most positive E⦵ is reduced.": "환원 전극 (−): E⦵가 가장 양수인 것이 환원돼요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "At the anode (+): the least positive E⦵ is oxidized.": "산화 전극 (+): E⦵가 가장 덜 양수인 것이 산화돼요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "{ion} is very hard to oxidize, so it is not discharged at the anode.": "{ion}은(는) 산화되기 매우 어려우므로 산화 전극에서 방전되지 않아요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Water is reduced instead of {ion}: its E⦵ (−0.83 V) is much more positive.": "{ion} 대신 물이 환원돼요. 물의 E⦵(−0.83 V)가 훨씬 더 양수이기 때문이에요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Half-equations:": "반쪽 반응식:",

    // widget string (assets/js/widgets-r3-2h.js)
    "cathode:": "환원 전극:",

    // widget string (assets/js/widgets-r3-2h.js)
    "anode:": "산화 전극:",

    // widget string (assets/js/widgets-r3-2h.js)
    "silver": "은",

    // widget string (assets/js/widgets-r3-2h.js)
    "nickel": "니켈",

    // widget string (assets/js/widgets-r3-2h.js)
    "Plate the key with": "열쇠에 도금할 금속",

    // widget string (assets/js/widgets-r3-2h.js)
    "Connect the key to the": "열쇠를 다음에 연결하기:",

    // widget string (assets/js/widgets-r3-2h.js)
    "negative terminal": "(−)단자",

    // widget string (assets/js/widgets-r3-2h.js)
    "positive terminal": "(+)단자",

    // widget string (assets/js/widgets-r3-2h.js)
    "Other electrode": "다른 전극",

    // widget string (assets/js/widgets-r3-2h.js)
    "a bar of the plating metal": "도금할 금속 막대",

    // widget string (assets/js/widgets-r3-2h.js)
    "a graphite rod": "흑연 막대",

    // widget string (assets/js/widgets-r3-2h.js)
    "Electrolyte": "전해질",

    // widget string (assets/js/widgets-r3-2h.js)
    "Time switched on": "전원을 켠 시간",

    // widget string (assets/js/widgets-r3-2h.js)
    "Electroplating cell: a key and a second electrode in an electrolyte, joined to a power supply": "전기 도금 전지: 열쇠와 두 번째 전극이 전해질 속에 있고 전원에 연결되어 있음",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cathode (−) equation": "환원 전극 (−) 반응식",

    // widget string (assets/js/widgets-r3-2h.js)
    "Anode (+) equation": "산화 전극 (+) 반응식",

    // widget string (assets/js/widgets-r3-2h.js)
    "Result": "결과",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is the cathode (negative), so metal ions are reduced onto it.": "열쇠가 환원 전극((−)극)이므로 금속 이온이 그 위에 환원돼요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is the anode (positive), so it is oxidized: the iron in the steel key dissolves. The object must be the cathode.": "열쇠가 산화 전극((+)극)이므로 산화돼요. 강철 열쇠의 철이 녹아 버려요. 물체는 환원 전극이어야 해요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The anode is a bar of {m}. It dissolves and replaces the ions that are deposited.": "산화 전극은 {m} 막대예요. 막대가 녹아 석출되는 이온을 채워 줘요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "A graphite anode works for a while, but water is oxidized to oxygen there, so the metal ions in the solution are used up.": "흑연 산화 전극은 한동안은 쓸 수 있지만, 그곳에서 물이 산화되어 산소가 생기므로 용액 속 금속 이온이 소모돼요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The electrolyte contains {ion} ions, the ions of the plating metal.": "전해질에 도금할 금속의 이온인 {ion} 이온이 들어 있어요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The electrolyte contains {ion} ions, so {dep} is deposited, not {m}. Use a solution of a {m} salt.": "전해질에 {ion} 이온이 들어 있으므로 {m}이(가) 아니라 {dep}이(가) 석출돼요. {m} 염 용액을 쓰세요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Na⁺ is not reduced in water: water is reduced to hydrogen instead (−0.83 V is more positive than −2.71 V). No metal is deposited.": "Na⁺는 물속에서 환원되지 않아요. 대신 물이 환원되어 수소가 생겨요(−0.83 V가 −2.71 V보다 더 양수예요). 금속은 석출되지 않아요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Good": "좋음",

    // widget string (assets/js/widgets-r3-2h.js)
    "Works, but": "작동은 하지만",

    // widget string (assets/js/widgets-r3-2h.js)
    "Problem": "문제 있음",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is coated evenly with {m}. The {m} bar gets thinner and the concentration of {ion} stays the same.": "열쇠에 {m}이(가) 고르게 입혀져요. {m} 막대는 얇아지고 {ion}의 농도는 그대로예요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is coated with {m}, but the concentration of {ion} falls as the ions are used up.": "열쇠에 {m}이(가) 입혀지지만, 이온이 소모되면서 {ion}의 농도가 줄어요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key corrodes instead of being plated.": "열쇠가 도금되지 않고 부식돼요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is coated, but with the wrong metal.": "열쇠가 도금되지만 엉뚱한 금속으로 도금돼요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "Hydrogen bubbles form on the key. No plating.": "열쇠에 수소 기포가 생겨요. 도금되지 않아요.",

    // widget string (assets/js/widgets-r3-2h.js)
    "key": "열쇠",

    // widget string (assets/js/widgets-r3-2h.js)
    "{m} bar": "{m} 막대",

    // widget string (assets/js/widgets-r3-2h.js)
    "graphite": "흑연",

  }
});
