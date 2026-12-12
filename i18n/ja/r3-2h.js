/* r3-2h — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-2h', {
  strings: {

    // page title (browser tab)
    "3.2 Electron transfer reactions: Additional HL | IB Chem Lab": "3.2 電子移動反応：Additional HL | IB Chem Lab",

    // Electron transfer reactions: Additional HL > page header > p
    "Reactivity 3.2 · Additional HL": "Reactivity 3.2 · Additional HL",

    // Electron transfer reactions: Additional HL > page header > h1
    "Electron transfer reactions: Additional HL": "電子移動反応：Additional HL",

    // Electron transfer reactions: Additional HL > page header > span
    "What happens when electrons are transferred?": "電子が移動すると何が起こるのでしょうか。",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "できるようになること",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "このページの内容はすべて Additional HL です。ノートを見ずにできるようになったら、1 つずつチェックしましょう。",

    // What you need to be able to do > checklist > Additional HL > span
    "State that standard electrode potentials are measured against the standard hydrogen electrode (0.00 V) under standard conditions.": "標準電極電位は、標準状態で標準水素電極 (0.00 V) を基準にして測定することを述べる。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use E<sup>⦵</sup> values to rank oxidizing agents and reducing agents.": "E<sup>⦵</sup> の値を使って、酸化剤と還元剤の強さを順位づける。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate E<sup>⦵</sup><sub>cell</sub> from two standard electrode potentials.": "2 つの標準電極電位から E<sup>⦵</sup><sub>cell</sub> を計算する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Identify the positive and negative electrodes and the direction of electron flow in a voltaic cell from E<sup>⦵</sup> values.": "E<sup>⦵</sup> の値から、ガルバニ電池の正極と負極、電子の流れる向きを特定する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Predict whether a redox reaction is spontaneous from the sign of E<sup>⦵</sup><sub>cell</sub>.": "E<sup>⦵</sup><sub>cell</sub> の符号から、酸化還元反応が自発的に起こるかどうかを予測する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate ΔG<sup>⦵</sup> from E<sup>⦵</sup><sub>cell</sub> using ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup>, with the right n and the answer in kJ mol<sup>−1</sup>.": "ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> を使って E<sup>⦵</sup><sub>cell</sub> から ΔG<sup>⦵</sup> を計算する。n を正しく求め、答えは kJ mol<sup>−1</sup> で表す。",

    // What you need to be able to do > checklist > Additional HL > span
    "Link the signs of E<sup>⦵</sup><sub>cell</sub> and ΔG<sup>⦵</sup> to spontaneity.": "E<sup>⦵</sup><sub>cell</sub> と ΔG<sup>⦵</sup> の符号を、自発性と結びつける。",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the product at the cathode in the electrolysis of an aqueous solution: a metal or hydrogen.": "水溶液の電気分解で陰極にできる生成物が、金属か水素かを導く。",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the product at the anode: a halogen, oxygen, or a dissolving metal anode, including the effect of concentration.": "陽極の生成物が、ハロゲン、酸素、溶けていく金属の陽極のどれになるかを、濃度の影響も含めて導く。",

    // What you need to be able to do > checklist > Additional HL > span
    "Write half-equations for the oxidation and reduction of water.": "水の酸化と還元の半反応式を書く。",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe the set-up for electroplating an object.": "物体に電気めっきをするための装置を記述する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the equations for the electrode reactions in electroplating.": "電気めっきの電極での反応式を導く。",

    // Before you start > data-toc attribute
    "What you need first": "最初に必要なこと",

    // Before you start > h2
    "Before you start": "はじめる前に",

    // Before you start > p
    "This page builds on the SL and HL core content of Reactivity 3.2. Check that you can do these things first. If one is not secure, go back to <a href=\"r3-2.html\">3.2 Electron transfer reactions</a>.": "このページは、Reactivity 3.2 の SL と HL の中心内容の上に成り立っています。まず、次のことができるか確認しましょう。あやしいところがあれば、<a href=\"r3-2.html\">3.2 電子移動反応</a>にもどります。",

    // Before you start > li
    "Say that <strong>oxidation</strong> is loss of electrons and <strong>reduction</strong> is gain of electrons. An oxidizing agent is itself reduced.": "<strong>酸化</strong>は電子を失うこと、<strong>還元</strong>は電子を受け取ることだと言える。酸化剤は、自分自身が還元される。",

    // Before you start > li
    "Write and combine <strong>half-equations</strong> in acidic or neutral solution, so that the electrons cancel.": "酸性または中性の溶液で<strong>半反応式</strong>を書いて組み合わせ、電子を消去できる。",

    // Before you start > li
    "Recall that oxidation happens at the <strong>anode</strong> and reduction at the <strong>cathode</strong>, in every kind of cell.": "どんな種類の電池でも、酸化は<strong>アノード</strong>で、還元は<strong>カソード</strong>で起こることを思い出せる。",

    // Before you start > li
    "Describe a <strong>primary (voltaic) cell</strong>: two half-cells, an external wire for electrons and a salt bridge for ions. The anode is negative.": "<strong>一次電池 (ガルバニ電池)</strong> を記述できる：2 つの半電池、電子が通る外部の導線、イオンが通る塩橋でできている。アノードは負極である。",

    // Before you start > li
    "Predict the products of the <strong>electrolysis of a molten salt</strong>. In an electrolytic cell the anode is positive.": "<strong>融解塩の電気分解</strong>の生成物を予測できる。電解槽では、アノードは正極である。",

    // Before you start > p
    "The core page uses the activity series to say which metal is more reactive. This page puts a number on it. The number, the standard electrode potential, lets you calculate a cell's voltage, its Gibbs energy change, and the products of electrolysis when water is present.": "中心のページでは、金属のイオン化傾向を使って、どちらの金属が反応しやすいかを述べました。このページでは、それを数値で表します。標準電極電位という数値を使うと、電池の電圧、ギブズエネルギー変化、水があるときの電気分解の生成物を計算できます。",

    // Standard electrode potentials > data-toc attribute
    // Standard electrode potentials > h2
    "Standard electrode potentials": "標準電極電位",

    // Standard electrode potentials > p
    "Every half-cell has its own tendency to gain electrons. You cannot measure this tendency for one half-cell on its own. A voltmeter needs a complete circuit, so it can only measure the <em>difference</em> between two half-cells.": "どの半電池にも、電子を受け取りやすさがあります。ただし、1 つの半電池だけの電子の受け取りやすさは測定できません。電圧計には閉じた回路が必要なので、測れるのは 2 つの半電池の<em>差</em>だけです。",

    // Standard electrode potentials > p
    "So chemists choose one half-cell as a fixed reference. This is the <dfn data-def=\"The reference half-cell, H+(aq) / H2(g) on platinum under standard conditions. Its electrode potential is 0.00 V by convention.\">standard hydrogen electrode</dfn> (SHE). By convention its electrode potential is exactly <strong>0.00 V</strong>. Every other half-cell is measured against it.": "そこで化学者は、1 つの半電池を固定した基準に決めました。これが<dfn data-def=\"基準となる半電池。標準状態の白金上の H+(aq) / H2(g)。電極電位は取り決めにより 0.00 V。\">標準水素電極 <span class=\"en-term\">(standard hydrogen electrode)</span></dfn> (SHE) です。取り決めにより、その電極電位はちょうど <strong>0.00 V</strong> です。ほかのすべての半電池は、これを基準にして測定します。",

    // Standard electrode potentials > data-def attribute
    "The reference half-cell, H+(aq) / H2(g) on platinum under standard conditions. Its electrode potential is 0.00 V by convention.": "基準となる半電池。標準状態の白金上の H+(aq) / H2(g)。電極電位は取り決めにより 0.00 V。",

    // Standard electrode potentials > p
    "The <dfn data-def=\"The potential of a half-cell measured against the standard hydrogen electrode, under standard conditions (298 K, 100 kPa, 1.00 mol dm−3).\">standard electrode potential</dfn>, <i>E</i><sup>⦵</sup>, is the potential of a half-cell measured against the standard hydrogen electrode under standard conditions: 298 K, 100 kPa for any gas, and 1.00 <span class=\"unit\">mol dm-3</span> for the ions in solution.": "<dfn data-def=\"標準水素電極を基準にして、標準状態 (298 K、100 kPa、1.00 mol dm−3) で測定した半電池の電位。\">標準電極電位 <span class=\"en-term\">(standard electrode potential)</span></dfn> <i>E</i><sup>⦵</sup> は、標準水素電極を基準にして、標準状態で測定した半電池の電位です。標準状態とは、298 K、気体は 100 kPa、溶液中のイオンは 1.00 <span class=\"unit\">mol dm-3</span> のことです。",

    // Standard electrode potentials > data-def attribute
    "The potential of a half-cell measured against the standard hydrogen electrode, under standard conditions (298 K, 100 kPa, 1.00 mol dm−3).": "標準水素電極を基準にして、標準状態 (298 K、100 kPa、1.00 mol dm−3) で測定した半電池の電位。",

    // Standard electrode potentials > aria-label attribute
    "The standard hydrogen electrode. A beaker holds hydrogen ions at 1.00 mol per cubic decimetre. A platinum electrode dips into the solution. Hydrogen gas at 100 kilopascals is bubbled over the electrode through a glass tube. The temperature is 298 kelvin. The half-equation is two hydrogen ions plus two electrons in equilibrium with hydrogen gas, with an electrode potential of exactly 0.00 volts. A wire runs from the electrode to the voltmeter and a salt bridge runs to the other half-cell.": "標準水素電極の図。ビーカーに、1.00 mol/dm³ の水素イオンが入っています。白金電極が溶液に浸かっています。ガラス管から、100 キロパスカルの水素ガスが電極の上に吹きつけられています。温度は 298 ケルビンです。半反応式は、水素イオン 2 個と電子 2 個が水素ガスと平衡にあるというもので、電極電位はちょうど 0.00 ボルトです。電極から電圧計へ導線が、もう一方の半電池へ塩橋がのびています。",

    // Standard electrode potentials > figure label
    "to voltmeter": "電圧計へ",

    // Standard electrode potentials > figure label
    "salt bridge to": "塩橋",

    // Standard electrode potentials > figure label
    "other half-cell": "相手の半電池",

    // Standard electrode potentials > figure label
    "electrode": "電極",

    // Standard electrode potentials > figcaption
    "The hydrogen electrode, the reference half-cell. The part to know is that it is the reference, set at 0.00 V. A platinum electrode is surrounded by 1.00 mol dm<sup>−3</sup> H<sup>+</sup>(aq), with H<sub>2</sub> gas at 100 kPa bubbling over it at 298 K.": "水素電極、つまり基準の半電池。覚えておくのは、これが基準で 0.00 V と決められていることです。白金電極が 1.00 mol dm<sup>−3</sup> の H<sup>+</sup>(aq) にかこまれ、その上を 100 kPa の H<sub>2</sub> ガスが 298 K で泡立っています。",

    // Standard electrode potentials > widget > data-title attribute
    "Measuring against the hydrogen electrode": "水素電極を基準にした測定",

    // Standard electrode potentials > widget > figcaption
    "Choose a half-cell to measure. The reading gives the size of E<sup>⦵</sup>. The sign is the sign of the measured electrode: negative if electrons leave it, positive if they arrive.": "測定する半電池を選びましょう。読みの大きさが E<sup>⦵</sup> の大きさです。符号は、測定した電極の符号です。電子が出ていくなら負、電子が入ってくるなら正です。",

    // Standard electrode potentials > aria-label attribute
    "A vertical axis of standard electrode potential from about minus 2.4 volts at the bottom to plus 1.5 volts at the top. Marked on it, from top to bottom: chlorine and chloride at plus 1.36, silver ion and silver at plus 0.80, copper(II) ion and copper at plus 0.34, the hydrogen electrode at 0.00, zinc ion and zinc at minus 0.76, and magnesium ion and magnesium at minus 2.37. Higher up means the oxidised form is a stronger oxidising agent; lower down means the reduced form is a stronger reducing agent.": "標準電極電位の縦軸。下は約マイナス 2.4 ボルト、上はプラス 1.5 ボルトです。上から順に、塩素と塩化物イオンがプラス 1.36、銀イオンと銀がプラス 0.80、銅(II)イオンと銅がプラス 0.34、水素電極が 0.00、亜鉛イオンと亜鉛がマイナス 0.76、マグネシウムイオンとマグネシウムがマイナス 2.37 です。上にあるほど、酸化型は強い酸化剤です。下にあるほど、還元型は強い還元剤です。",

    // Standard electrode potentials > figure label
    "reference: 0.00 V by definition": "基準：定義により 0.00 V",

    // Standard electrode potentials > figure label
    "stronger oxidizing agents above": "上ほど強い酸化剤",

    // Standard electrode potentials > figure label
    "stronger reducing agents below": "下ほど強い還元剤",

    // Standard electrode potentials > figcaption
    "The E<sup>⦵</sup> number line. Every half-cell sits at its potential relative to the hydrogen electrode. Going up, the oxidized form (left of the arrow) is a stronger oxidizing agent. Going down, the reduced form (right of the arrow) is a stronger reducing agent.": "E<sup>⦵</sup> の数直線。どの半電池も、水素電極を基準にした電位の位置にあります。上へ行くほど、酸化型 (矢印の左) は強い酸化剤です。下へ行くほど、還元型 (矢印の右) は強い還元剤です。",

    // Standard electrode potentials > h3
    "Reading the table of E<sup>⦵</sup> values": "E<sup>⦵</sup> の表の読み方",

    // Standard electrode potentials > p
    "Every value is written for a <strong>reduction</strong>: oxidized form + electrons ⇌ reduced form. The data booklet lists them in order of <i>E</i><sup>⦵</sup>.": "どの値も<strong>還元</strong>の形で書かれています。酸化型 + 電子 ⇌ 還元型です。データブックレットでは <i>E</i><sup>⦵</sup> の順に並んでいます。",

    // Standard electrode potentials > li
    "A <strong>more positive</strong> <i>E</i><sup>⦵</sup> means the left-hand species gains electrons more readily. It is a <strong>stronger oxidizing agent</strong>. Example: <span class=\"chem\">F2</span>, +2.87 V.": "<i>E</i><sup>⦵</sup> が<strong>より正</strong>であるほど、左側の化学種は電子を受け取りやすくなります。<strong>強い酸化剤</strong>です。例：<span class=\"chem\">F2</span>、+2.87 V。",

    // Standard electrode potentials > li
    "A <strong>more negative</strong> <i>E</i><sup>⦵</sup> means the right-hand species loses electrons more readily. It is a <strong>stronger reducing agent</strong>. Example: <span class=\"chem\">Li</span>, −3.04 V.": "<i>E</i><sup>⦵</sup> が<strong>より負</strong>であるほど、右側の化学種は電子を失いやすくなります。<strong>強い還元剤</strong>です。例：<span class=\"chem\">Li</span>、−3.04 V。",

    // Standard electrode potentials > p
    "So the strongest oxidizing agents are at the top left of the table, and the strongest reducing agents are at the bottom right. A strong oxidizing agent always has a weak reducing agent as its partner: <span class=\"chem\">F-</span> hardly gives up electrons at all.": "したがって、最も強い酸化剤は表の左上に、最も強い還元剤は右下にあります。強い酸化剤の相手は、いつも弱い還元剤です。<span class=\"chem\">F-</span> は電子をほとんど手放しません。",

    // Standard electrode potentials > worked example > data-kicker attribute
    "Worked example 1": "例題 1",

    // Standard electrode potentials > worked example > h3
    "E<sup>⦵</sup> from a measurement": "測定値から求める E<sup>⦵</sup>",

    // Standard electrode potentials > worked example > p
    "A zinc half-cell is connected to a standard hydrogen electrode under standard conditions. The voltmeter reads 0.76 V, and electrons flow from the zinc electrode to the hydrogen electrode. Deduce <i>E</i><sup>⦵</sup> for <span class=\"chem\">Zn^2+ + 2e- &lt;=&gt; Zn</span>.": "亜鉛の半電池を、標準状態で標準水素電極につなぎます。電圧計は 0.76 V を示し、電子は亜鉛電極から水素電極へ流れます。<span class=\"chem\">Zn^2+ + 2e- &lt;=&gt; Zn</span> の <i>E</i><sup>⦵</sup> を導きなさい (deduce)。",

    // Standard electrode potentials > worked example > data-title attribute
    // Cell potentials and spontaneity > worked example > data-title attribute
    "Find the anode": "アノードを見つける",

    // Standard electrode potentials > worked example > p
    "Electrons leave the electrode where oxidation happens.": "酸化が起こる電極から、電子が出ていきます。",

    // Standard electrode potentials > worked example > maths line
    "zinc: <span class=\"chem\">Zn -&gt; Zn^2+ + 2e-</span>, the anode (negative electrode)": "亜鉛：<span class=\"chem\">Zn -&gt; Zn^2+ + 2e-</span>、アノード (負極)",

    // Standard electrode potentials > worked example > data-title attribute
    "Compare with the reference": "基準とくらべる",

    // Standard electrode potentials > worked example > p
    "Zinc gives up electrons more readily than hydrogen, so its reduction potential is lower than 0.00 V.": "亜鉛は水素より電子を手放しやすいので、還元電位は 0.00 V より低くなります。",

    // Standard electrode potentials > worked example > data-title attribute
    "Solve": "解く",

    // Standard electrode potentials > worked example > p
    "The hydrogen electrode is 0.00 V by convention.": "水素電極は、取り決めにより 0.00 V です。",

    // Standard electrode potentials > worked example > maths line
    "0.76 = 0.00 − <i>E</i><sup>⦵</sup>(Zn<sup>2+</sup>/Zn) so <i>E</i><sup>⦵</sup> = <b>−0.76 V</b>": "0.76 = 0.00 − <i>E</i><sup>⦵</sup>(Zn<sup>2+</sup>/Zn) なので <i>E</i><sup>⦵</sup> = <b>−0.76 V</b>",

    // Standard electrode potentials > worked example > p
    "E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V. A half-cell that is negative against the hydrogen electrode has a negative E<sup>⦵</sup>.": "E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V です。水素電極に対して負になる半電池は、負の E<sup>⦵</sup> をもちます。",

    // Standard electrode potentials > try it > data-label attribute
    "E⦵ in V": "E⦵ (V)",

    // Standard electrode potentials > try it > p
    "A lead half-cell is connected to a standard hydrogen electrode. The voltmeter reads 0.13 V, and the lead electrode is negative. Deduce <i>E</i><sup>⦵</sup> for <span class=\"chem\">Pb^2+ + 2e- &lt;=&gt; Pb</span>, in V.": "鉛の半電池を標準水素電極につなぎます。電圧計は 0.13 V を示し、鉛電極は負極です。<span class=\"chem\">Pb^2+ + 2e- &lt;=&gt; Pb</span> の <i>E</i><sup>⦵</sup> を V で導きなさい (deduce)。",

    // Standard electrode potentials > try it > li
    "The reading gives the size of <i>E</i><sup>⦵</sup>. The hydrogen electrode is 0.00 V.": "読みの大きさが <i>E</i><sup>⦵</sup> の大きさです。水素電極は 0.00 V です。",

    // Standard electrode potentials > try it > li
    "The lead electrode is negative. Is lead oxidized or reduced? What sign does that give?": "鉛電極は負極です。鉛は酸化されるのでしょうか、還元されるのでしょうか。それで符号はどうなるでしょうか。",

    // Standard electrode potentials > try it > maths line
    "Lead is the anode, so its E<sup>⦵</sup> is below 0.00 V: E<sup>⦵</sup> = 0.00 − 0.13 = −0.13 V": "鉛はアノードなので、E<sup>⦵</sup> は 0.00 V より低くなります。E<sup>⦵</sup> = 0.00 − 0.13 = −0.13 V",

    // Standard electrode potentials > key idea > p
    "The more positive E<sup>⦵</sup>, the stronger the oxidizing agent on the left. The more negative E<sup>⦵</sup>, the stronger the reducing agent on the right.": "E<sup>⦵</sup> が正に大きいほど、左側の酸化剤は強くなります。E<sup>⦵</sup> が負に大きいほど、右側の還元剤は強くなります。",

    // Standard electrode potentials > common mistake > p
    "Wrong idea: “<span class=\"chem\">Mg^2+</span> has a very negative E<sup>⦵</sup>, so it is a strong reducing agent.” The ion is on the left, so it can only gain electrons, and it does so very reluctantly. The strong reducing agent is the metal, <span class=\"chem\">Mg</span>.": "間違った考え：「<span class=\"chem\">Mg^2+</span> は E<sup>⦵</sup> がとても負なので、強い還元剤だ。」イオンは左側にあるので、電子を受け取ることしかできず、それもとてもしぶしぶです。強い還元剤は金属の <span class=\"chem\">Mg</span> です。",

    // Standard electrode potentials > data booklet note > p
    "The data booklet (section 19, standard reduction potentials) lists the half-equations and E<sup>⦵</sup> values. You do not need to learn any values. Learn how to read the table.": "データブックレット (セクション 19、標準還元電位) に、半反応式と E<sup>⦵</sup> の値が載っています。値を覚える必要はありません。表の読み方を身につけましょう。",

    // Standard electrode potentials > not needed for IB > p
    "Know that the standard hydrogen electrode is the reference half-cell, set at 0.00 V. Exam-style questions can also ask you to describe it, so learn the set-up: a platinum electrode in 1.00 mol dm<sup>−3</sup> H<sup>+</sup>(aq), with hydrogen gas at 100 kPa bubbling over it, at 298 K.": "標準水素電極が、0.00 V と定めた基準の半電池であることを知っておきましょう。試験では、その記述を求められることもあるので、装置を覚えましょう。1.00 mol dm<sup>−3</sup> の H<sup>+</sup>(aq) に白金電極を入れ、その上を 100 kPa の水素ガスが 298 K で泡立っています。",

    // Standard electrode potentials > data-title attribute
    "Electrode potentials: quick check": "電極電位：確認問題",

    // Cell potentials and spontaneity > data-toc attribute
    "Cell potential and spontaneity": "電池電位と自発性",

    // Cell potentials and spontaneity > h2
    "Cell potentials and spontaneity": "電池電位と自発性",

    // Cell potentials and spontaneity > p
    "Join two half-cells and the one with the <strong>more positive</strong> E<sup>⦵</sup> takes electrons from the other. Reduction happens there, so it is the cathode, the positive electrode. The half-cell with the less positive E<sup>⦵</sup> is oxidized. It is the anode, the negative electrode.": "2 つの半電池をつなぐと、E<sup>⦵</sup> が<strong>より正</strong>のほうが、もう一方から電子を奪います。そこで還元が起こるので、そちらがカソード、つまり正極です。E<sup>⦵</sup> がより小さいほうの半電池は酸化されます。これがアノード、つまり負極です。",

    // Cell potentials and spontaneity > p
    "The <dfn data-def=\"The potential difference between the two half-cells of a voltaic cell under standard conditions: E⦵(cathode) − E⦵(anode).\">standard cell potential</dfn> is the difference between the two values:": "<dfn data-def=\"標準状態でのガルバニ電池の 2 つの半電池の間の電位差。E⦵(カソード) − E⦵(アノード)。\">標準電池電位 <span class=\"en-term\">(standard cell potential)</span></dfn>は、この 2 つの値の差です。",

    // Cell potentials and spontaneity > data-def attribute
    "The potential difference between the two half-cells of a voltaic cell under standard conditions: E⦵(cathode) − E⦵(anode).": "標準状態でのガルバニ電池の 2 つの半電池の間の電位差。E⦵(カソード) − E⦵(アノード)。",

    // Cell potentials and spontaneity > equation > maths line
    "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode)": "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode)",

    // Cell potentials and spontaneity > equation > dt
    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵cell": "E⦵cell",

    // Cell potentials and spontaneity > equation > dd
    "standard cell potential <span class=\"unit\">V</span>": "標準電池電位 <span class=\"unit\">V</span>",

    // Cell potentials and spontaneity > equation > dt
    "E⦵(cathode)": "E⦵(cathode)",

    // Cell potentials and spontaneity > equation > dd
    "standard electrode potential of the half-cell where reduction happens <span class=\"unit\">V</span>": "還元が起こる半電池の標準電極電位 <span class=\"unit\">V</span>",

    // Cell potentials and spontaneity > equation > dt
    "E⦵(anode)": "E⦵(anode)",

    // Cell potentials and spontaneity > equation > dd
    "standard electrode potential of the half-cell where oxidation happens, as listed (a reduction potential) <span class=\"unit\">V</span>": "酸化が起こる半電池の標準電極電位。表に載っている値 (還元電位) のまま <span class=\"unit\">V</span>",

    // Cell potentials and spontaneity > p
    "Both values are used exactly as printed in the table, with their signs. You do not change the sign of the anode value yourself: the subtraction does that for you.": "2 つの値は、どちらも表に印刷されたとおり、符号つきで使います。アノードの値の符号を自分で変える必要はありません。引き算がそれをしてくれます。",

    // Cell potentials and spontaneity > aria-label attribute
    "A zinc–copper voltaic cell. On the left a zinc electrode in zinc sulfate is the negative anode where zinc is oxidised. On the right a copper electrode in copper sulfate is the positive cathode where copper ions are reduced. Electrons flow through the wire and voltmeter from zinc to copper. A salt bridge joins the two beakers. The voltmeter reads 1.10 volts. Below, the calculation: E cell equals E of the cathode minus E of the anode, which is plus 0.34 minus minus 0.76, which is plus 1.10 volts.": "亜鉛と銅のガルバニ電池。左は、硫酸亜鉛水溶液に入った亜鉛電極で、亜鉛が酸化される負極のアノードです。右は、硫酸銅水溶液に入った銅電極で、銅イオンが還元される正極のカソードです。電子は、導線と電圧計を通って亜鉛から銅へ流れます。2 つのビーカーは塩橋でつながっています。電圧計は 1.10 ボルトを示します。下に計算があります。電池電位は、カソードの E から アノードの E を引いたものに等しく、プラス 0.34 マイナス マイナス 0.76 で、プラス 1.10 ボルトです。",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "salt bridge": "塩橋",

    // Cell potentials and spontaneity > figure label
    "anions": "陰イオン",

    // Cell potentials and spontaneity > figure label
    "cations": "陽イオン",

    // Cell potentials and spontaneity > figure label
    "Anode (−)": "アノード (−)",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "oxidation": "酸化",

    // Cell potentials and spontaneity > figure label
    "Cathode (+)": "カソード (+)",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "reduction": "還元",

    // Cell potentials and spontaneity > figcaption
    "A labelled zinc–copper cell with the calculation beside it. Electrons leave the anode (oxidation, negative) and arrive at the cathode (reduction, positive). E<sup>⦵</sup>(anode) is used with its own printed sign: the subtraction does the sign change.": "亜鉛と銅の電池に名前を付けた図と、その横の計算です。電子はアノード (酸化、負) から出て、カソード (還元、正) に着きます。E<sup>⦵</sup>(アノード) は印刷された符号のまま使います。符号の入れかえは、引き算がしてくれます。",

    // Cell potentials and spontaneity > widget > data-title attribute
    "Cell builder": "電池づくり",

    // Cell potentials and spontaneity > widget > figcaption
    "Choose two half-cells. The cell builder shows which electrode is positive, the direction of electron flow in the wire, the movement of anions in the salt bridge, the overall equation, E<sup>⦵</sup><sub>cell</sub> and ΔG<sup>⦵</sup>.": "2 つの半電池を選びましょう。電池づくりでは、どちらの電極が正か、導線を流れる電子の向き、塩橋での陰イオンの動き、全体の反応式、E<sup>⦵</sup><sub>cell</sub>、ΔG<sup>⦵</sup> が示されます。",

    // Cell potentials and spontaneity > worked example > data-kicker attribute
    "Worked example 2": "例題 2",

    // Cell potentials and spontaneity > worked example > h3
    "A magnesium–silver cell": "マグネシウムと銀の電池",

    // Cell potentials and spontaneity > worked example > p
    "A voltaic cell is made from a magnesium half-cell (E<sup>⦵</sup> = −2.37 V) and a silver half-cell (E<sup>⦵</sup> = +0.80 V). Identify the anode and cathode, write the overall equation and calculate E<sup>⦵</sup><sub>cell</sub>.": "マグネシウムの半電池 (E<sup>⦵</sup> = −2.37 V) と銀の半電池 (E<sup>⦵</sup> = +0.80 V) でガルバニ電池をつくります。アノードとカソードを特定し (identify)、全体の反応式を書き (write)、E<sup>⦵</sup><sub>cell</sub> を計算しなさい (calculate)。",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "Find the cathode": "カソードを見つける",

    // Cell potentials and spontaneity > worked example > p
    "The more positive E<sup>⦵</sup> is reduced.": "E<sup>⦵</sup> がより正のほうが還元されます。",

    // Cell potentials and spontaneity > worked example > maths line
    "cathode (+): <span class=\"chem\">Ag^+ + e- -&gt; Ag</span>": "カソード (+)：<span class=\"chem\">Ag^+ + e- -&gt; Ag</span>",

    // Cell potentials and spontaneity > worked example > p
    "The other half-equation runs backwards, as an oxidation.": "もう一方の半反応式は逆向きに進み、酸化になります。",

    // Cell potentials and spontaneity > worked example > maths line
    "anode (−): <span class=\"chem\">Mg -&gt; Mg^2+ + 2e-</span>": "アノード (−)：<span class=\"chem\">Mg -&gt; Mg^2+ + 2e-</span>",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "Balance the electrons": "電子をそろえる",

    // Cell potentials and spontaneity > worked example > p
    "Magnesium gives two electrons, so two silver ions are needed.": "マグネシウムは電子を 2 個出すので、銀イオンは 2 個必要です。",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "Calculate the cell potential": "電池電位を計算する",

    // Cell potentials and spontaneity > worked example > p
    "Use the values as printed. Do not multiply the silver value by 2.": "値は表のままに使います。銀の値を 2 倍してはいけません。",

    // Cell potentials and spontaneity > worked example > p
    "Anode: magnesium. Cathode: silver. Mg + 2Ag<sup>+</sup> → Mg<sup>2+</sup> + 2Ag; E<sup>⦵</sup><sub>cell</sub> = +3.17 V.": "アノード：マグネシウム。カソード：銀。Mg + 2Ag<sup>+</sup> → Mg<sup>2+</sup> + 2Ag；E<sup>⦵</sup><sub>cell</sub> = +3.17 V。",

    // Cell potentials and spontaneity > try it > data-label attribute
    "E⦵cell in V": "E⦵cell (V)",

    // Cell potentials and spontaneity > try it > p
    "A voltaic cell is made from an aluminium half-cell (E<sup>⦵</sup> = −1.66 V) and a copper half-cell (E<sup>⦵</sup> = +0.34 V). The overall equation is <span class=\"chem\">2Al + 3Cu^2+ -&gt; 2Al^3+ + 3Cu</span>. Calculate E<sup>⦵</sup><sub>cell</sub>, in V.": "アルミニウムの半電池 (E<sup>⦵</sup> = −1.66 V) と銅の半電池 (E<sup>⦵</sup> = +0.34 V) でガルバニ電池をつくります。全体の反応式は <span class=\"chem\">2Al + 3Cu^2+ -&gt; 2Al^3+ + 3Cu</span> です。E<sup>⦵</sup><sub>cell</sub> を V で計算しなさい (calculate)。",

    // Cell potentials and spontaneity > try it > li
    "Which half-cell has the more positive E<sup>⦵</sup>? That is the cathode.": "E<sup>⦵</sup> がより正の半電池はどちらでしょうか。それがカソードです。",

    // Cell potentials and spontaneity > try it > li
    "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). Ignore the 2 and the 3 in the equation.": "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(カソード) − E<sup>⦵</sup>(アノード) です。反応式の 2 と 3 は無視します。",

    // Cell potentials and spontaneity > common mistake > p
    "Wrong idea: “there are three copper ions, so use 3 × 0.34 V.” An electrode potential does not depend on how much substance reacts. Never multiply E<sup>⦵</sup> by the coefficients in the equation.": "間違った考え：「銅イオンが 3 個あるから、3 × 0.34 V を使う。」電極電位は、反応する物質の量に関係しません。E<sup>⦵</sup> に反応式の係数をかけてはいけません。",

    // Cell potentials and spontaneity > aria-label attribute
    "A horizontal voltage axis. Zinc at minus 0.76 volts is marked at the left and copper at plus 0.34 volts at the right. A bracket between them spans 1.10 volts, which is the standard cell potential. The half-cell on the right is the more positive one, so it is the cathode. The half-cell on the left is the anode.": "横向きの電圧の軸。左に亜鉛がマイナス 0.76 ボルト、右に銅がプラス 0.34 ボルトで示されています。2 つの間のかっこは 1.10 ボルトにわたり、これが標準電池電位です。右の半電池のほうが正なので、カソードです。左の半電池はアノードです。",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "anode (−)": "アノード (−)",

    // Cell potentials and spontaneity > figure label
    // widget string (assets/js/widgets-r3-2h.js)
    "cathode (+)": "カソード (+)",

    // Cell potentials and spontaneity > figcaption
    "E<sup>⦵</sup><sub>cell</sub> is the gap between the two half-cells on the number line. The more positive half-cell is the cathode, so the subtraction (cathode minus anode) is always positive for a spontaneous cell.": "E<sup>⦵</sup><sub>cell</sub> は、数直線上での 2 つの半電池の差です。より正の半電池がカソードなので、自発的に進む電池では、引き算 (カソード − アノード) の結果はいつも正になります。",

    // Cell potentials and spontaneity > h3
    "Will a reaction happen? Predicting from E<sup>⦵</sup><sub>cell</sub>": "反応は起こるか。E<sup>⦵</sup><sub>cell</sub> から予測する",

    // Cell potentials and spontaneity > p
    "The same idea works for any redox reaction, in a cell or in a test tube. Decide which species would be reduced and which would be oxidized, then calculate E<sup>⦵</sup><sub>cell</sub>:": "同じ考え方は、電池の中でも試験管の中でも、どんな酸化還元反応にも使えます。どの化学種が還元され、どれが酸化されるかを決め、E<sup>⦵</sup><sub>cell</sub> を計算します。",

    // Cell potentials and spontaneity > li
    "E<sup>⦵</sup><sub>cell</sub> <strong>positive</strong>: the reaction is <strong>spontaneous</strong> under standard conditions.": "E<sup>⦵</sup><sub>cell</sub> が<strong>正</strong>：標準状態で、反応は<strong>自発的</strong>に起こります。",

    // Cell potentials and spontaneity > li
    "E<sup>⦵</sup><sub>cell</sub> <strong>negative</strong>: the reaction is not spontaneous. The reverse reaction is.": "E<sup>⦵</sup><sub>cell</sub> が<strong>負</strong>：反応は自発的には起こりません。逆向きの反応が起こります。",

    // Cell potentials and spontaneity > p
    "On the ladder below, this means an oxidizing agent reacts with any reducing agent that lies <strong>below</strong> it.": "下のはしご図では、酸化剤は、自分より<strong>下</strong>にある還元剤と反応する、ということになります。",

    // Cell potentials and spontaneity > worked example > data-kicker attribute
    "Worked example 3": "例題 3",

    // Cell potentials and spontaneity > worked example > h3
    "Can iron(III) ions oxidize halide ions?": "鉄(III)イオンはハロゲン化物イオンを酸化できるか",

    // Cell potentials and spontaneity > worked example > p
    "Use E<sup>⦵</sup> values to predict whether <span class=\"chem\">Fe^3+</span> ions oxidize (a) iodide ions and (b) bromide ions under standard conditions. Data: <span class=\"chem\">Fe^3+/Fe^2+</span> +0.77 V; <span class=\"chem\">I2/I^-</span> +0.54 V; <span class=\"chem\">Br2/Br^-</span> +1.07 V.": "E<sup>⦵</sup> の値を使って、標準状態で <span class=\"chem\">Fe^3+</span> イオンが (a) ヨウ化物イオン、(b) 臭化物イオンを酸化するかどうかを予測しなさい (predict)。データ：<span class=\"chem\">Fe^3+/Fe^2+</span> +0.77 V；<span class=\"chem\">I2/I^-</span> +0.54 V；<span class=\"chem\">Br2/Br^-</span> +1.07 V。",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "Decide what is reduced": "還元されるものを決める",

    // Cell potentials and spontaneity > worked example > p
    "If iron(III) is the oxidizing agent, it is reduced, so its half-cell is the \"cathode\".": "鉄(III)が酸化剤なら還元されるので、その半電池が「カソード」です。",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "(a) Iodide": "(a) ヨウ化物イオン",

    // Cell potentials and spontaneity > worked example > p
    "Iodide would be oxidized, so its half-cell is the \"anode\".": "ヨウ化物イオンは酸化されるので、その半電池が「アノード」です。",

    // Cell potentials and spontaneity > worked example > maths line
    "E<sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = <b>+0.23 V</b>, positive: reacts": "E<sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = <b>+0.23 V</b>、正：反応する",

    // Cell potentials and spontaneity > worked example > data-title attribute
    "(b) Bromide": "(b) 臭化物イオン",

    // Cell potentials and spontaneity > worked example > p
    "Same method with bromide as the species oxidized.": "臭化物イオンを、酸化される化学種として、同じ方法で考えます。",

    // Cell potentials and spontaneity > worked example > maths line
    "E<sup>⦵</sup><sub>cell</sub> = +0.77 − (+1.07) = <b>−0.30 V</b>, negative: no reaction": "E<sup>⦵</sup><sub>cell</sub> = +0.77 − (+1.07) = <b>−0.30 V</b>、負：反応しない",

    // Cell potentials and spontaneity > worked example > p
    "Iron(III) oxidizes iodide (+0.23 V) but not bromide (−0.30 V). Bromine lies above iron(III) on the ladder, so it is a stronger oxidizing agent.": "鉄(III)はヨウ化物イオンを酸化しますが (+0.23 V)、臭化物イオンは酸化しません (−0.30 V)。はしご図で、臭素は鉄(III)より上にあるので、より強い酸化剤です。",

    // Cell potentials and spontaneity > widget > data-title attribute
    "The E⦵ ladder": "E⦵ のはしご図",

    // Cell potentials and spontaneity > widget > figcaption
    "Pick an oxidizing agent and a reducing agent. The ladder marks them and works out E<sup>⦵</sup><sub>cell</sub> and the overall equation. Press Test me to predict first. The two grey rows are half-equations for alkaline solution, shown for completeness. Values are the data booklet values.": "酸化剤と還元剤を選びましょう。はしご図に 2 つが示され、E<sup>⦵</sup><sub>cell</sub> と全体の反応式が計算されます。まず「予測する」を押して、自分で予測しましょう。灰色の 2 行は、完全を期して示したアルカリ性溶液の半反応式です。値はデータブックレットの値です。",

    // Cell potentials and spontaneity > exam tip (shown in English + translation) > p
    "Give E<sup>⦵</sup><sub>cell</sub> with its sign and unit (+0.23 V). When you claim a reaction is spontaneous, the value you quote must be positive. Name the oxidizing agent as the species (<span class=\"chem\">Fe^3+</span>), not just the element.": "E<sup>⦵</sup><sub>cell</sub> は、符号と単位をつけて答えます (+0.23 V)。反応が自発的だと主張するときは、示す値が正でなければなりません。酸化剤は、元素だけでなく化学種として (<span class=\"chem\">Fe^3+</span>) 名前を書きます。",

    // Cell potentials and spontaneity > key idea > p
    "A positive E<sup>⦵</sup><sub>cell</sub> says that a reaction is thermodynamically favourable. It says nothing about how fast it is. A reaction with a high activation energy can be too slow to see.": "E<sup>⦵</sup><sub>cell</sub> が正なら、反応が熱力学的に有利だということです。反応の速さについては何も言えません。活性化エネルギーが高い反応は、遅すぎて目に見えないこともあります。",

    // Cell potentials and spontaneity > not needed for IB > p
    "Only standard cell potentials are needed. The Nernst equation, cell potentials at other concentrations, and concentration cells are not in the IB course. You may be asked, qualitatively, why a measured voltage differs from E<sup>⦵</sup><sub>cell</sub>: for example, the conditions are not standard.": "必要なのは標準電池電位だけです。ネルンストの式、ほかの濃度での電池電位、濃淡電池は、IB の課程には入っていません。測定した電圧が E<sup>⦵</sup><sub>cell</sub> と違う理由を、定性的に問われることはあります。たとえば、条件が標準状態ではないから、という理由です。",

    // Cell potentials and spontaneity > data-title attribute
    "Cell potential and spontaneity: quick check": "電池電位と自発性：確認問題",

    // Gibbs energy and cell potential > data-toc attribute
    "ΔG⦵ from E⦵cell": "E⦵cell から求める ΔG⦵",

    // Gibbs energy and cell potential > h2
    "Gibbs energy and cell potential": "ギブズエネルギーと電池電位",

    // Gibbs energy and cell potential > p
    "In Reactivity 1.4 you met the Gibbs energy change, ΔG<sup>⦵</sup>. A reaction is spontaneous when ΔG<sup>⦵</sup> is negative. A positive E<sup>⦵</sup><sub>cell</sub> also means spontaneous. The two are linked by one equation:": "Reactivity 1.4 で、ギブズエネルギー変化 ΔG<sup>⦵</sup> を学びました。ΔG<sup>⦵</sup> が負のとき、反応は自発的に起こります。E<sup>⦵</sup><sub>cell</sub> が正のときも、自発的に起こります。この 2 つは 1 本の式で結ばれています。",

    // Gibbs energy and cell potential > equation > dd
    "standard change in Gibbs energy, per mole of the equation as written <span class=\"unit\">J mol-1</span>": "書かれたとおりの反応式 1 mol あたりの標準ギブズエネルギー変化 <span class=\"unit\">J mol-1</span>",

    // Gibbs energy and cell potential > equation > dd
    "amount of electrons transferred in the equation as written <span class=\"unit\">mol</span>": "書かれたとおりの反応式で移動する電子の物質量 <span class=\"unit\">mol</span>",

    // Gibbs energy and cell potential > equation > dd
    "Faraday constant, 9.65 × 10<sup>4</sup> <span class=\"unit\">C mol-1</span>": "ファラデー定数、9.65 × 10<sup>4</sup> <span class=\"unit\">C mol-1</span>",

    // Gibbs energy and cell potential > equation > dd
    "standard cell potential, E⦵cell <span class=\"unit\">V</span>": "標準電池電位、E⦵cell <span class=\"unit\">V</span>",

    // Gibbs energy and cell potential > p
    "Because of the minus sign, a positive E<sup>⦵</sup><sub>cell</sub> always gives a negative ΔG<sup>⦵</sup>. Coulombs × volts = joules, so the answer comes out in J mol<sup>−1</sup>. Divide by 1000 to give kJ mol<sup>−1</sup>.": "マイナス符号があるので、E<sup>⦵</sup><sub>cell</sub> が正なら、ΔG<sup>⦵</sup> はいつも負になります。クーロン × ボルト = ジュールなので、答えは J mol<sup>−1</sup> で出ます。kJ mol<sup>−1</sup> にするには 1000 で割ります。",

    // Gibbs energy and cell potential > p
    "Find <i>n</i> from the balanced equation. It is the number of electrons that cancel when you add the two half-equations.": "<i>n</i> は、つり合った反応式から求めます。2 つの半反応式を足したときに消える電子の数です。",

    // Gibbs energy and cell potential > aria-label attribute
    "Three rows linking the sign of the standard cell potential to the sign of delta G and the spontaneity. A positive cell potential gives a negative delta G, so the reaction is spontaneous under standard conditions and K is greater than 1. A negative cell potential gives a positive delta G, so it is not spontaneous and K is less than 1. A cell potential of zero gives delta G of zero and K equal to 1.": "標準電池電位の符号を、ΔG の符号と自発性に結びつけた 3 つの行。電池電位が正なら ΔG は負で、標準状態で反応は自発的に起こり、K は 1 より大きくなります。電池電位が負なら ΔG は正で、自発的に起こらず、K は 1 より小さくなります。電池電位が 0 なら ΔG は 0 で、K は 1 に等しくなります。",

    // Gibbs energy and cell potential > figure label
    "spontaneous": "自発的",

    // Gibbs energy and cell potential > figure label
    "not spontaneous": "自発的でない",

    // Gibbs energy and cell potential > figure label
    "at equilibrium": "平衡",

    // Gibbs energy and cell potential > figcaption
    "One sign decides all three. Because ΔG<sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>, the signs of <i>E</i><sup>⦵</sup><sub>cell</sub> and ΔG<sup>⦵</sup> are always opposite. The zinc–copper cell gives ΔG<sup>⦵</sup> = −212 kJ mol<sup>−1</sup>.": "1 つの符号で 3 つとも決まります。ΔG<sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> なので、E<sup>⦵</sup><sub>cell</sub> と ΔG<sup>⦵</sup> の符号は、いつも反対です。亜鉛と銅の電池では ΔG<sup>⦵</sup> = −212 kJ mol<sup>−1</sup> になります。",

    // Gibbs energy and cell potential > aria-label attribute
    "A unit trace for delta G equals minus n F E using the zinc–copper cell. Two moles of electrons times 96500 coulombs per mole times 1.10 volts. One volt is one joule per coulomb, so the coulombs cancel and the answer is in joules per mole: minus 212300 joules per mole, which is minus 212 kilojoules per mole after dividing by 1000.": "亜鉛と銅の電池を使った、ΔG = −nFE の単位の確認。電子二 mol × 1 mol あたり 96500 クーロン × 1.10 ボルト。1 ボルトは 1 クーロンあたり 1 ジュールなので、クーロンが消えて、答えは 1 mol あたりのジュールで出ます。マイナス 212300 ジュール毎モルで、1000 で割ると、マイナス 212 キロジュール毎モルです。",

    // Gibbs energy and cell potential > figcaption
    "Following the units through ΔG<sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. Volts are joules per coulomb, so the coulombs cancel and the result is in J mol<sup>−1</sup>. Divide by 1000 for kJ mol<sup>−1</sup>.": "ΔG<sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> の単位をたどります。ボルトは 1 クーロンあたりのジュールなので、クーロンが消え、結果は J mol<sup>−1</sup> になります。kJ mol<sup>−1</sup> にするには 1000 で割ります。",

    // Gibbs energy and cell potential > worked example > data-kicker attribute
    "Worked example 4": "例題 4",

    // Gibbs energy and cell potential > worked example > h3
    "ΔG<sup>⦵</sup> for an aluminium–copper cell": "アルミニウムと銅の電池の ΔG<sup>⦵</sup>",

    // Gibbs energy and cell potential > worked example > p
    "Calculate ΔG<sup>⦵</sup>, in kJ mol<sup>−1</sup>, for <span class=\"chem\">2Al + 3Cu^2+ -&gt; 2Al^3+ + 3Cu</span>. E<sup>⦵</sup><sub>cell</sub> = +2.00 V.": "<span class=\"chem\">2Al + 3Cu^2+ -&gt; 2Al^3+ + 3Cu</span> の ΔG<sup>⦵</sup> を kJ mol<sup>−1</sup> で計算しなさい (calculate)。E<sup>⦵</sup><sub>cell</sub> = +2.00 V です。",

    // Gibbs energy and cell potential > worked example > data-title attribute
    "Find n": "n を求める",

    // Gibbs energy and cell potential > worked example > p
    "Two aluminium atoms each lose 3 electrons; three copper ions each gain 2.": "アルミニウム原子はそれぞれ電子を 3 個失い、銅イオンはそれぞれ電子を 2 個受け取ります。",

    // Gibbs energy and cell potential > worked example > maths line
    "2 × 3 = 3 × 2 = 6, so <i>n</i> = 6": "2 × 3 = 3 × 2 = 6 なので <i>n</i> = 6",

    // Gibbs energy and cell potential > worked example > data-title attribute
    "Substitute": "代入する",

    // Gibbs energy and cell potential > worked example > p
    "F and E<sup>⦵</sup> in SI units give J mol<sup>−1</sup>.": "F と E<sup>⦵</sup> を SI 単位で使うと、J mol<sup>−1</sup> で答えが出ます。",

    // Gibbs energy and cell potential > worked example > data-title attribute
    "Convert and round": "単位を直して丸める",

    // Gibbs energy and cell potential > worked example > p
    "The question asks for kJ mol<sup>−1</sup>. E<sup>⦵</sup> has 3 significant figures.": "問題は kJ mol<sup>−1</sup> を求めています。E<sup>⦵</sup> は有効数字 3 桁です。",

    // Gibbs energy and cell potential > worked example > p
    "ΔG<sup>⦵</sup> = −1.16 × 10<sup>3</sup> kJ mol<sup>−1</sup>. Negative, so spontaneous, as the positive E<sup>⦵</sup><sub>cell</sub> already said.": "ΔG<sup>⦵</sup> = −1.16 × 10<sup>3</sup> kJ mol<sup>−1</sup>。負なので自発的です。E<sup>⦵</sup><sub>cell</sub> が正だったことと合っています。",

    // Gibbs energy and cell potential > try it > p
    "For <span class=\"chem\">Zn + 2Ag^+ -&gt; Zn^2+ + 2Ag</span>, E<sup>⦵</sup><sub>cell</sub> = +1.56 V. Calculate ΔG<sup>⦵</sup>, in kJ mol<sup>−1</sup>.": "<span class=\"chem\">Zn + 2Ag^+ -&gt; Zn^2+ + 2Ag</span> では、E<sup>⦵</sup><sub>cell</sub> = +1.56 V です。ΔG<sup>⦵</sup> を kJ mol<sup>−1</sup> で計算しなさい (calculate)。",

    // Gibbs energy and cell potential > try it > li
    "How many electrons does one zinc atom give away? That is <i>n</i>.": "亜鉛原子 1 個は、電子をいくつ手放すでしょうか。それが <i>n</i> です。",

    // Gibbs energy and cell potential > try it > li
    "ΔG<sup>⦵</sup> = −2 × 96 500 × 1.56, in J mol<sup>−1</sup>. Then divide by 1000.": "ΔG<sup>⦵</sup> = −2 × 96 500 × 1.56、単位は J mol<sup>−1</sup> です。そのあと 1000 で割ります。",

    // Gibbs energy and cell potential > common mistake > p
    "Two slips cost the most marks here. Using the wrong <i>n</i> (it is the electrons transferred in the whole equation, not the charge on one ion). And leaving the answer in J when kJ mol<sup>−1</sup> is asked.": "ここで最も点を失いやすいのは、次の 2 つのミスです。1 つは間違った <i>n</i> を使うこと (<i>n</i> は反応式全体で移動する電子の数で、イオン 1 個の電荷ではありません)。もう 1 つは、kJ mol<sup>−1</sup> を求められているのに、J のまま答えることです。",

    // Gibbs energy and cell potential > exam tip (shown in English + translation) > p
    "Show <i>n</i> clearly, then the substitution. Give ΔG<sup>⦵</sup> with its sign and units, to 3 significant figures: −301 kJ mol<sup>−1</sup>.": "<i>n</i> をはっきり示し、そのあと代入を示します。ΔG<sup>⦵</sup> は符号と単位をつけて、有効数字 3 桁で答えます：−301 kJ mol<sup>−1</sup>。",

    // Gibbs energy and cell potential > data booklet note > p
    "The data booklet gives ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> in its equations section and F = 9.65 × 10<sup>4</sup> C mol<sup>−1</sup> in its constants section.": "データブックレットでは、ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> は式のセクションに、F = 9.65 × 10<sup>4</sup> C mol<sup>−1</sup> は定数のセクションに載っています。",

    // Gibbs energy and cell potential > data-title attribute
    "ΔG⦵ and E⦵: quick check": "ΔG⦵ と E⦵：確認問題",

    // Electrolysis of aqueous solutions > data-toc attribute
    // Electrolysis of aqueous solutions > h2
    "Electrolysis of aqueous solutions": "水溶液の電気分解",

    // Electrolysis of aqueous solutions > p
    "In a molten salt there is one cation and one anion, so the products are easy to predict. In an aqueous solution there is a competitor: water. Water can be reduced at the cathode and oxidized at the anode.": "融解塩には陽イオンと陰イオンが 1 種類ずつしかないので、生成物は簡単に予測できます。水溶液には競争相手の水がいます。水は、カソードで還元されることも、アノードで酸化されることもあります。",

    // Electrolysis of aqueous solutions > table > caption
    "The two water half-equations": "水の 2 つの半反応式",

    // Electrolysis of aqueous solutions > table > th
    "Electrode": "電極",

    // Electrolysis of aqueous solutions > table > th
    "Half-equation": "半反応式",

    // Electrolysis of aqueous solutions > table > th
    "cathode (−), reduction": "カソード (−)、還元",

    // Electrolysis of aqueous solutions > table > td
    "<span class=\"chem\">2H2O + 2e- -&gt; H2 + 2OH^-</span>": "<span class=\"chem\">2H2O + 2e- -&gt; H2 + 2OH^-</span>",

    // Electrolysis of aqueous solutions > table > th
    "anode (+), oxidation": "アノード (+)、酸化",

    // Electrolysis of aqueous solutions > p
    "The anode value is the one printed for <span class=\"chem\">O2 + 4H^+ + 4e- &lt;=&gt; 2H2O</span>. At the anode this half-equation runs backwards.": "アノードの値は、<span class=\"chem\">O2 + 4H^+ + 4e- &lt;=&gt; 2H2O</span> について印刷されている値です。アノードでは、この半反応式は逆向きに進みます。",

    // Electrolysis of aqueous solutions > aria-label attribute
    "A decision tree for electrolysing an aqueous solution. Cathode: if the metal ion has an electrode potential more positive than minus 0.83 volts, the metal is deposited, for example copper or silver; otherwise hydrogen forms from water, for example with sodium or potassium ions. Anode: if the anode is copper, it dissolves. If not, and the anion is iodide, bromide or concentrated chloride, the halogen forms. Otherwise oxygen forms from water, for example from sulfate, nitrate or dilute chloride.": "水溶液の電気分解の判断図。カソード：金属イオンの電極電位がマイナス 0.83 ボルトより正なら、金属が析出します。たとえば銅や銀です。そうでなければ、水から水素ができます。たとえばナトリウムイオンやカリウムイオンの場合です。アノード：アノードが銅なら、銅が溶けます。そうでなく、陰イオンがヨウ化物イオン、臭化物イオン、または濃い塩化物イオンなら、ハロゲンができます。それ以外は、水から酸素ができます。たとえば硫酸イオン、硝酸イオン、うすい塩化物イオンの場合です。",

    // Electrolysis of aqueous solutions > figure label
    // Electroplating > figure label
    "Cathode (−): reduction": "カソード (−)：還元",

    // Electrolysis of aqueous solutions > figure label
    "Metal is deposited": "金属が析出",

    // Electrolysis of aqueous solutions > figure label
    "Hydrogen forms": "水素が発生",

    // Electrolysis of aqueous solutions > figure label
    // Electroplating > figure label
    "Anode (+): oxidation": "アノード (+)：酸化",

    // Electrolysis of aqueous solutions > figure label
    "Anode dissolves": "アノードが溶ける",

    // Electrolysis of aqueous solutions > figure label
    "Halogen forms": "ハロゲンが発生",

    // Electrolysis of aqueous solutions > figure label
    "Oxygen forms": "酸素が発生",

    // Electrolysis of aqueous solutions > figcaption
    "Decision tree for the products of electrolysis in aqueous solution. Work down each side separately: the cathode and the anode do not affect each other.": "水溶液の電気分解の生成物を決める判断図。左右を別々にたどります。カソードとアノードは、互いに影響しません。",

    // Electrolysis of aqueous solutions > h3
    "The rules": "規則",

    // Electrolysis of aqueous solutions > li
    "<strong>Cathode:</strong> the species with the <strong>more positive</strong> E<sup>⦵</sup> is reduced. <span class=\"chem\">Cu^2+</span> (+0.34 V) and <span class=\"chem\">Ag^+</span> (+0.80 V) beat water, so the metal is deposited. <span class=\"chem\">Na^+</span> (−2.71 V) and <span class=\"chem\">K^+</span> (−2.93 V) lose to water, so hydrogen forms.": "<strong>カソード：</strong>E<sup>⦵</sup> が<strong>より正</strong>の化学種が還元されます。<span class=\"chem\">Cu^2+</span> (+0.34 V) と <span class=\"chem\">Ag^+</span> (+0.80 V) は水に勝つので、金属が析出します。<span class=\"chem\">Na^+</span> (−2.71 V) と <span class=\"chem\">K^+</span> (−2.93 V) は水に負けるので、水素が発生します。",

    // Electrolysis of aqueous solutions > li
    "<strong>Anode:</strong> the species with the <strong>less positive</strong> E<sup>⦵</sup> is oxidized. <span class=\"chem\">I^-</span> (+0.54 V) and <span class=\"chem\">Br^-</span> (+1.07 V) beat water, so the halogen forms. Sulfate and nitrate ions are very hard to oxidize, so water is oxidized and oxygen forms.": "<strong>アノード：</strong>E<sup>⦵</sup> が<strong>より正でない</strong>化学種が酸化されます。<span class=\"chem\">I^-</span> (+0.54 V) と <span class=\"chem\">Br^-</span> (+1.07 V) は水に勝つので、ハロゲンができます。硫酸イオンと硝酸イオンはとても酸化されにくいので、水が酸化されて酸素が発生します。",

    // Electrolysis of aqueous solutions > li
    "<strong>Chloride is the close case.</strong> <span class=\"chem\">Cl^-</span> (+1.36 V) and water (+1.23 V) are close. In a <strong>concentrated</strong> chloride solution chlorine is the main product. In a <strong>dilute</strong> solution, mainly oxygen forms.": "<strong>塩化物イオンは微妙なケースです。</strong><span class=\"chem\">Cl^-</span> (+1.36 V) と水 (+1.23 V) の値は近いです。<strong>濃い</strong>塩化物水溶液では、主な生成物は塩素です。<strong>うすい</strong>溶液では、主に酸素ができます。",

    // Electrolysis of aqueous solutions > li
    "<strong>The electrode can take part.</strong> A copper anode (+0.34 V) is oxidized more readily than water or any anion here. It dissolves: <span class=\"chem\">Cu -&gt; Cu^2+ + 2e-</span>. Inert electrodes (graphite or platinum) do not react.": "<strong>電極が反応に加わることもあります。</strong>銅のアノード (+0.34 V) は、水やここにあるどの陰イオンよりも酸化されやすいです。銅は溶けます：<span class=\"chem\">Cu -&gt; Cu^2+ + 2e-</span>。不活性電極 (黒鉛や白金) は反応しません。",

    // Electrolysis of aqueous solutions > widget > data-title attribute
    "Aqueous electrolysis explorer": "水溶液の電気分解の探究",

    // Electrolysis of aqueous solutions > widget > figcaption
    "Choose a solution, its concentration (for chlorides) and the electrode material. The tables show which species compete at each electrode and which one wins.": "溶液と、(塩化物では) 濃度、電極の材料を選びましょう。表に、それぞれの電極でどの化学種が競い合い、どれが勝つかが示されます。",

    // Electrolysis of aqueous solutions > worked example > data-kicker attribute
    "Worked example 5": "例題 5",

    // Electrolysis of aqueous solutions > worked example > h3
    "Concentrated and dilute sodium chloride": "濃い塩化ナトリウムとうすい塩化ナトリウム",

    // Electrolysis of aqueous solutions > worked example > p
    "Deduce the products at each electrode when aqueous sodium chloride is electrolysed with inert electrodes, (a) as a concentrated solution and (b) as a dilute solution. Write the half-equations.": "塩化ナトリウム水溶液を不活性電極で電気分解したときの、それぞれの電極での生成物を、(a) 濃い溶液、(b) うすい溶液の場合に導きなさい (deduce)。半反応式を書きなさい (write)。",

    // Electrolysis of aqueous solutions > worked example > data-title attribute
    "List the species": "化学種を並べる",

    // Electrolysis of aqueous solutions > worked example > p
    "Every species in the beaker could react.": "ビーカーの中のどの化学種も、反応する可能性があります。",

    // Electrolysis of aqueous solutions > worked example > data-title attribute
    "Cathode": "カソード",

    // Electrolysis of aqueous solutions > worked example > p
    "Compare <span class=\"chem\">Na^+</span> (−2.71 V) with water (−0.83 V). The more positive value is reduced.": "<span class=\"chem\">Na^+</span> (−2.71 V) と水 (−0.83 V) をくらべます。より正の値のほうが還元されます。",

    // Electrolysis of aqueous solutions > worked example > maths line
    "<span class=\"chem\">2H2O + 2e- -&gt; H2 + 2OH^-</span>: hydrogen, in both solutions": "<span class=\"chem\">2H2O + 2e- -&gt; H2 + 2OH^-</span>：どちらの溶液でも水素",

    // Electrolysis of aqueous solutions > worked example > data-title attribute
    "Anode, concentrated": "アノード、濃い場合",

    // Electrolysis of aqueous solutions > worked example > p
    "Water (+1.23 V) and chloride (+1.36 V) are close, and there is a lot of chloride.": "水 (+1.23 V) と塩化物イオン (+1.36 V) は近い値で、しかも塩化物イオンがたくさんあります。",

    // Electrolysis of aqueous solutions > worked example > maths line
    "<span class=\"chem\">2Cl^- -&gt; Cl2 + 2e-</span>: chlorine": "<span class=\"chem\">2Cl^- -&gt; Cl2 + 2e-</span>：塩素",

    // Electrolysis of aqueous solutions > worked example > data-title attribute
    "Anode, dilute": "アノード、うすい場合",

    // Electrolysis of aqueous solutions > worked example > p
    "Few chloride ions, and E<sup>⦵</sup> slightly favours water.": "塩化物イオンは少なく、E<sup>⦵</sup> もわずかに水のほうが有利です。",

    // Electrolysis of aqueous solutions > worked example > maths line
    "<span class=\"chem\">2H2O -&gt; O2 + 4H^+ + 4e-</span>: mainly oxygen": "<span class=\"chem\">2H2O -&gt; O2 + 4H^+ + 4e-</span>：主に酸素",

    // Electrolysis of aqueous solutions > worked example > p
    "Concentrated: hydrogen and chlorine (Na<sup>+</sup> and OH<sup>−</sup> remain, so the solution becomes alkaline). Dilute: hydrogen and mainly oxygen; in effect, water is electrolysed.": "濃い場合：水素と塩素です (Na<sup>+</sup> と OH<sup>−</sup> が残るので、溶液はアルカリ性になります)。うすい場合：水素と、主に酸素です。結局のところ、水が電気分解されています。",

    // Electrolysis of aqueous solutions > try it > p
    "Water acidified with dilute sulfuric acid is electrolysed with inert electrodes. 15.0 cm<sup>3</sup> of oxygen is collected at the anode. What volume of hydrogen is collected at the cathode, at the same temperature and pressure, in cm<sup>3</sup>?": "うすい硫酸で酸性にした水を、不活性電極で電気分解します。アノードで酸素が 15.0 cm<sup>3</sup> 集まりました。同じ温度・圧力で、カソードに集まる水素の体積は何 cm<sup>3</sup> でしょうか。",

    // Electrolysis of aqueous solutions > try it > li
    "Make the electrons equal: <span class=\"chem\">2H2O -&gt; O2 + 4H^+ + 4e-</span> and <span class=\"chem\">4H^+ + 4e- -&gt; 2H2</span>.": "電子の数をそろえます：<span class=\"chem\">2H2O -&gt; O2 + 4H^+ + 4e-</span> と <span class=\"chem\">4H^+ + 4e- -&gt; 2H2</span>。",

    // Electrolysis of aqueous solutions > try it > li
    "For every 1 mol of oxygen, 2 mol of hydrogen form. Equal amounts of gas have equal volumes.": "酸素 1 mol あたり、水素は 2 mol できます。同じ物質量の気体は、同じ体積になります。",

    // Electrolysis of aqueous solutions > common mistake > p
    "Wrong idea: “sodium is deposited at the cathode from sodium chloride solution.” That only happens in molten sodium chloride. In water, water is reduced instead, because its E<sup>⦵</sup> is far more positive.": "間違った考え：「塩化ナトリウム水溶液では、カソードにナトリウムが析出する。」それが起こるのは、融解した塩化ナトリウムの場合だけです。水の中では、E<sup>⦵</sup> がずっと正である水のほうが還元されます。",

    // Electrolysis of aqueous solutions > common mistake > p
    "With copper electrodes in copper(II) sulfate, there is no oxygen. The copper anode itself is oxidized and dissolves. Copper moves from the anode to the cathode, so the solution does not change.": "硫酸銅(II)水溶液で銅電極を使うと、酸素は発生しません。銅のアノード自身が酸化されて溶けます。銅はアノードからカソードへ移るので、溶液は変わりません。",

    // Electrolysis of aqueous solutions > exam tip (shown in English + translation) > p
    "To explain a product, name the competing species at that electrode and compare their E<sup>⦵</sup> values. For sodium chloride, say how the concentration affects the anode product.": "生成物を説明するときは、その電極で競い合う化学種を挙げて、E<sup>⦵</sup> の値をくらべます。塩化ナトリウムの場合は、濃度がアノードの生成物にどう影響するかを述べます。",

    // Electrolysis of aqueous solutions > not needed for IB > data-title attribute
    "How far to go": "どこまで必要か",

    // Electrolysis of aqueous solutions > not needed for IB > p
    "The outcome is to deduce products from E<sup>⦵</sup> values. The examples here (water, concentrated and dilute sodium chloride, copper(II) sulfate with inert and copper electrodes) were named in the previous IB guide and have not been confirmed in the current one, but they are the standard illustrations. The term \"overpotential\" and any explanation of it are not required.": "目標は、E<sup>⦵</sup> の値から生成物を導くことです。ここで取り上げた例 (水、濃い塩化ナトリウムとうすい塩化ナトリウム、不活性電極と銅電極での硫酸銅(II)) は、前の IB ガイドに書かれていたもので、現行のガイドでは確認されていませんが、標準的な例です。「過電圧」という用語と、その説明は求められません。",

    // Electrolysis of aqueous solutions > data-title attribute
    "Aqueous electrolysis: quick check": "水溶液の電気分解：確認問題",

    // Electroplating > data-toc attribute
    // Electroplating > h2
    "Electroplating": "電気めっき",

    // Electroplating > p
    "<dfn data-def=\"Using electrolysis to coat an object with a thin layer of metal. The object is the cathode.\">Electroplating</dfn> uses electrolysis to coat an object with a thin layer of metal. It protects steel from corrosion, or makes a cheap object look like silver or gold.": "<dfn data-def=\"電気分解を使って、物体を金属の薄い層でおおうこと。物体はカソードになる。\">電気めっき <span class=\"en-term\">(electroplating)</span></dfn>は、電気分解を使って、物体を金属の薄い層でおおいます。鋼を腐食から守ったり、安い物を銀や金のように見せたりします。",

    // Electroplating > data-def attribute
    "Using electrolysis to coat an object with a thin layer of metal. The object is the cathode.": "電気分解を使って、物体を金属の薄い層でおおうこと。物体はカソードになる。",

    // Electroplating > p
    "It is the copper-electrode cell from the last section, with the object as the cathode:": "前の節の銅電極の電池と同じ形で、物体をカソードにします。",

    // Electroplating > li
    "The <strong>object</strong> is the <strong>cathode</strong>, connected to the negative terminal. Metal ions are reduced onto it.": "<strong>物体</strong>は<strong>カソード</strong>で、負極につなぎます。金属イオンがその上に還元されます。",

    // Electroplating > li
    "The <strong>anode</strong> is a bar of the <strong>plating metal</strong>. It is oxidized and dissolves.": "<strong>アノード</strong>は<strong>めっきする金属</strong>の棒です。酸化されて溶けます。",

    // Electroplating > li
    "The <strong>electrolyte</strong> is an aqueous solution of a salt of the <strong>plating metal</strong>.": "<strong>電解液</strong>は、<strong>めっきする金属</strong>の塩の水溶液です。",

    // Electroplating > p
    "The anode puts metal ions into the solution as fast as the cathode removes them, so the concentration of the electrolyte stays the same.": "アノードは、カソードが取り去るのと同じ速さで金属イオンを溶液に送り出すので、電解液の濃度は変わりません。",

    // Electroplating > widget > data-title attribute
    "Electroplating set-up": "電気めっきの装置",

    // Electroplating > widget > figcaption
    "The set-up starts with two mistakes. Change the connections, the other electrode and the electrolyte until the key is plated with the metal you chose. The time slider shows the coating grow.": "装置は、最初は 2 つの間違いがある状態です。接続、もう一方の電極、電解液を変えて、選んだ金属で鍵がめっきされるようにしましょう。時間のスライダーで、被膜が厚くなるようすが見えます。",

    // Electroplating > aria-label attribute
    "An electroplating cell. A direct-current supply is connected by wires. The negative terminal goes to the object being plated, which is the cathode on the left. The positive terminal goes to a copper bar, the anode on the right. Both dip into copper(II) sulfate solution. Electrons travel round the wire from the anode to the cathode. At the cathode copper ions are reduced and copper deposits on the object. At the anode copper dissolves as copper ions. Copper ions move through the solution towards the cathode.": "電気めっきの電池。直流電源が導線でつながっています。負極は、めっきされる物体につながっています。これが左のカソードです。正極は、銅の棒につながっています。これが右のアノードです。どちらも硫酸銅(II)水溶液に浸かっています。電子は導線の中をアノードからカソードへ流れます。カソードでは銅イオンが還元され、銅が物体の上に析出します。アノードでは銅が銅イオンとなって溶けます。銅イオンは溶液中をカソードのほうへ動きます。",

    // Electroplating > figure label
    "DC supply": "直流電源",

    // Electroplating > figure label
    "object": "物体",

    // Electroplating > figure label
    "Cu bar": "Cu の棒",

    // Electroplating > figure label
    "Cu²⁺ move to the cathode": "Cu²⁺ はカソードへ",

    // Electroplating > figure label
    "copper plates the object": "銅が物体をめっき",

    // Electroplating > figure label
    "the bar dissolves": "棒が溶ける",

    // Electroplating > figcaption
    "An electroplating cell. The object is the cathode, the plating metal is the anode, and the electrolyte contains ions of the plating metal. The anode replaces the ions the cathode uses, so the concentration stays constant.": "電気めっきの電池。物体がカソード、めっきする金属がアノードで、電解液にはめっきする金属のイオンが入っています。カソードで使われたイオンを、アノードが補うので、濃度は一定です。",

    // Electroplating > worked example > data-kicker attribute
    "Worked example 6": "例題 6",

    // Electroplating > worked example > h3
    "Copper-plating an iron key": "鉄の鍵に銅めっきをする",

    // Electroplating > worked example > p
    "An iron key is to be plated with copper. State the electrode the key should be, choose the anode and the electrolyte, and deduce the equations at both electrodes.": "鉄の鍵に銅めっきをします。鍵がなるべき電極を述べ (state)、アノードと電解液を選び、両方の電極での反応式を導きなさい (deduce)。",

    // Electroplating > worked example > data-title attribute
    "Place the object": "物体を置く",

    // Electroplating > worked example > p
    "Copper must be deposited by reduction, which happens at the cathode.": "銅は還元によって析出させなければならず、還元はカソードで起こります。",

    // Electroplating > worked example > p
    "The key is the cathode, connected to the negative terminal.": "鍵はカソードで、負極につなぎます。",

    // Electroplating > worked example > data-title attribute
    "Choose the electrolyte": "電解液を選ぶ",

    // Electroplating > worked example > p
    "The ions to be reduced must be copper ions.": "還元されるイオンは、銅イオンでなければなりません。",

    // Electroplating > worked example > p
    "Aqueous copper(II) sulfate. Cu<sup>2+</sup> (+0.34 V) is reduced in preference to water (−0.83 V).": "硫酸銅(II)水溶液。Cu<sup>2+</sup> (+0.34 V) は、水 (−0.83 V) より先に還元されます。",

    // Electroplating > worked example > data-title attribute
    "Choose the anode": "アノードを選ぶ",

    // Electroplating > worked example > p
    "A copper anode replaces the ions that are used up.": "銅のアノードは、使われたイオンを補います。",

    // Electroplating > worked example > p
    "A bar of copper, connected to the positive terminal.": "銅の棒を、正極につなぎます。",

    // Electroplating > worked example > data-title attribute
    "Write the equations": "反応式を書く",

    // Electroplating > worked example > p
    "Reduction at the cathode, oxidation at the anode.": "カソードで還元、アノードで酸化です。",

    // Electroplating > worked example > maths line
    "cathode (key): <span class=\"chem\">Cu^2+ + 2e- -&gt; Cu</span>": "カソード (鍵)：<span class=\"chem\">Cu^2+ + 2e- -&gt; Cu</span>",

    // Electroplating > worked example > maths line
    "anode: <span class=\"chem\">Cu -&gt; Cu^2+ + 2e-</span>": "アノード：<span class=\"chem\">Cu -&gt; Cu^2+ + 2e-</span>",

    // Electroplating > worked example > p
    "Key = cathode (−); copper anode (+); CuSO<sub>4</sub>(aq). The copper anode gets thinner, the key gains a copper coating, and the solution stays the same colour.": "鍵 = カソード (−)；銅のアノード (+)；CuSO<sub>4</sub>(aq)。銅のアノードは細くなり、鍵には銅の被膜がつき、溶液の色は変わりません。",

    // Electroplating > common mistake > p
    "Wrong idea: “the object to be plated is the anode.” At the anode the object would be oxidized and would corrode. Plating needs reduction, so the object is always the cathode.": "間違った考え：「めっきする物体はアノードだ。」アノードでは、物体が酸化されて腐食してしまいます。めっきには還元が必要なので、物体はいつもカソードです。",

    // Electroplating > exam tip (shown in English + translation) > p
    "A full answer names three things: the object as the cathode (negative), the anode as the plating metal, and an electrolyte containing ions of the plating metal. Then give one half-equation for each electrode.": "十分な答えには、3 つのことを書きます。物体がカソード (負) であること、アノードがめっきする金属であること、電解液にめっきする金属のイオンが含まれていることです。そのうえで、それぞれの電極の半反応式を 1 つずつ書きます。",

    // Electroplating > not needed for IB > p
    "Calculations with Faraday’s laws (charge Q = It, mass of metal deposited, volume of gas evolved from the charge passed) are not in the current IB course. They were in the previous guide, so you may see them in older books and past papers.": "ファラデーの法則を使った計算 (電気量 Q = It、析出した金属の質量、流した電気量から発生した気体の体積) は、現行の IB の課程にはありません。前のガイドにはあったので、古い教科書や過去問で見かけることがあります。",

    // Electroplating > data-title attribute
    "Electroplating: quick check": "電気めっき：確認問題",

    // Linking it up > h2
    "Linking it up": "つなげてみよう",

    // Linking it up > p
    "Questions that connect this topic to others, with short answers.": "このトピックをほかのトピックとつなぐ問いと、短い答えです。",

    // Linking it up > h3
    "How do E<sup>⦵</sup> values relate to the activity series?": "E<sup>⦵</sup> の値は、金属のイオン化傾向とどう関係するでしょうか。",

    // Linking it up > p
    "The activity series (Reactivity 3.2.3) ranks metals by how readily they are oxidized. E<sup>⦵</sup> values put numbers on the same order: the more negative E<sup>⦵</sup>(M<sup>n+</sup>/M), the more reactive the metal. A metal displaces another metal from solution when its E<sup>⦵</sup> is more negative, which is the same as saying E<sup>⦵</sup><sub>cell</sub> is positive.": "金属のイオン化傾向 (Reactivity 3.2.3) は、金属がどれだけ酸化されやすいかの順序です。E<sup>⦵</sup> の値は、同じ順序を数値にしたものです。E<sup>⦵</sup>(M<sup>n+</sup>/M) が負に大きいほど、その金属は反応しやすくなります。ある金属がほかの金属を溶液から追い出せるのは、その E<sup>⦵</sup> がより負のときで、これは E<sup>⦵</sup><sub>cell</sub> が正だということと同じです。",

    // Linking it up > h3
    "How does ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> fit with the other Gibbs energy equations?": "ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> は、ほかのギブズエネルギーの式とどうつながるでしょうか。",

    // Linking it up > p
    "All three describe the same quantity (Reactivity 1.4). ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup> gets it from enthalpy and entropy. ΔG<sup>⦵</sup> = −RT ln K links it to the equilibrium constant. ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> gets it from a voltage. So a positive E<sup>⦵</sup><sub>cell</sub> means negative ΔG<sup>⦵</sup> and K greater than 1: at equilibrium, products are favoured.": "3 つの式は、どれも同じ量 (Reactivity 1.4) を表します。ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup> は、エンタルピーとエントロピーから ΔG<sup>⦵</sup> を求めます。ΔG<sup>⦵</sup> = −RT ln K は、平衡定数と結びつけます。ΔG<sup>⦵</sup> = −nFE<sup>⦵</sup> は、電圧から求めます。ですから、E<sup>⦵</sup><sub>cell</sub> が正なら ΔG<sup>⦵</sup> は負で、K は 1 より大きくなります。平衡では、生成物のほうが有利です。",

    // Linking it up > h3
    "Why can a reaction with a positive E<sup>⦵</sup><sub>cell</sub> still be very slow?": "E<sup>⦵</sup><sub>cell</sub> が正でも、反応がとても遅いことがあるのはなぜでしょうか。",

    // Linking it up > p
    "E<sup>⦵</sup><sub>cell</sub> and ΔG<sup>⦵</sup> are about energy, not rate. The rate depends on the activation energy (Reactivity 2.2). Magnesium and cold water have a large positive E<sup>⦵</sup><sub>cell</sub>, but the reaction is very slow, partly because an oxide layer protects the metal.": "E<sup>⦵</sup><sub>cell</sub> と ΔG<sup>⦵</sup> はエネルギーについての量で、速さについてではありません。速さは活性化エネルギー (Reactivity 2.2) で決まります。マグネシウムと冷たい水では、E<sup>⦵</sup><sub>cell</sub> は大きな正の値ですが、反応はとても遅いです。1 つの理由は、酸化物の層が金属を守っているからです。",

    // Linking it up > h3
    "Why are reactive metals such as sodium and aluminium extracted from molten compounds, not from solutions?": "ナトリウムやアルミニウムのような反応しやすい金属は、なぜ溶液からではなく、融解した化合物から取り出すのでしょうか。",

    // Linking it up > p
    "Their ions have very negative E<sup>⦵</sup> values. In aqueous solution, water (−0.83 V) would always be reduced first, giving hydrogen instead of the metal. Without water, the metal ion is the only species that can be reduced (Reactivity 3.2.8).": "これらのイオンは、E<sup>⦵</sup> の値がとても負です。水溶液では、水 (−0.83 V) がいつも先に還元され、金属ではなく水素ができてしまいます。水がなければ、金属イオンが還元される唯一の化学種になります (Reactivity 3.2.8)。",

    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. Questions give the E<sup>⦵</sup> values you need, as the data booklet would. You get feedback after each question, and questions you have not yet answered correctly come up first.": "やさしいものから発展までの 3 セットです。ここの問題はすべて Additional HL です。必要な E<sup>⦵</sup> の値は、データブックレットのように問題に書かれています。1 問ごとにフィードバックがあり、まだ正解していない問題が先に出ます。",

    // Exam-style practice > data-title attribute
    "3.2 HL Foundation: one idea at a time": "3.2 HL 基礎：1 つずつ理解する",

    // Exam-style practice > data-title attribute
    "3.2 HL Exam standard": "3.2 HL 試験レベル",

    // Exam-style practice > data-title attribute
    "3.2 HL Challenge": "3.2 HL 発展",

    // Exam-style practice > p
    "For oxidation states, half-equations, the activity series, voltaic cells and molten electrolysis, go back to <a href=\"r3-2.html\">3.2 Electron transfer reactions</a>.": "酸化数、半反応式、金属のイオン化傾向、ガルバニ電池、融解塩の電気分解は、<a href=\"r3-2.html\">3.2 電子移動反応</a>にもどって確認しましょう。",

    // widget string (assets/js/widgets-r3-2h.js)
    "e⁻ →": "e⁻ →",

    // widget string (assets/js/widgets-r3-2h.js)
    "← e⁻": "← e⁻",

    // widget string (assets/js/widgets-r3-2h.js)
    "← anions": "← 陰イオン",

    // widget string (assets/js/widgets-r3-2h.js)
    "anions →": "陰イオン →",

    // widget string (assets/js/widgets-r3-2h.js)
    "identical": "同じ",

    // widget string (assets/js/widgets-r3-2h.js)
    "no reaction": "反応なし",

    // widget string (assets/js/widgets-r3-2h.js)
    "equal E⦵": "E⦵ が等しい",

    // widget string (assets/js/widgets-r3-2h.js)
    "SHE": "SHE",

    // widget string (assets/js/widgets-r3-2h.js)
    "Half-cell to measure": "測定する半電池",

    // widget string (assets/js/widgets-r3-2h.js)
    "A standard hydrogen electrode joined by a salt bridge and a voltmeter to a second half-cell": "標準水素電極が、塩橋と電圧計で 2 つめの半電池につながっている",

    // widget string (assets/js/widgets-r3-2h.js)
    "Voltmeter reading": "電圧計の読み",

    // widget string (assets/js/widgets-r3-2h.js)
    "Sign of the measured electrode": "測定した電極の符号",

    // widget string (assets/js/widgets-r3-2h.js)
    "Standard electrode potential, E⦵": "標準電極電位 E⦵",

    // widget string (assets/js/widgets-r3-2h.js)
    "{el} electrode is positive": "{el} 電極は正極",

    // widget string (assets/js/widgets-r3-2h.js)
    "{el} electrode is negative": "{el} 電極は負極",

    // widget string (assets/js/widgets-r3-2h.js)
    "The {el} electrode is positive, so reduction happens there. Its half-cell takes electrons from the hydrogen electrode more readily than H⁺ does.": "{el} 電極は正極なので、そこで還元が起こります。この半電池は、H⁺ よりも水素電極から電子を奪いやすいのです。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The {el} electrode is negative, so oxidation happens there. It gives electrons to the hydrogen electrode more readily than H₂ does.": "{el} 電極は負極なので、そこで酸化が起こります。この半電池は、H₂ よりも水素電極へ電子を渡しやすいのです。",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵ is the reading, with the sign of the measured electrode. The hydrogen electrode is 0.00 V by convention.": "E⦵ は読みの値で、符号は測定した電極の符号です。水素電極は、取り決めにより 0.00 V です。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Standard hydrogen electrode: platinum electrode, H⁺(aq) at 1.00 mol dm⁻³, H₂(g) at 100 kPa, 298 K.": "標準水素電極：白金電極、1.00 mol dm⁻³ の H⁺(aq)、100 kPa の H₂(g)、298 K。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Left half-cell": "左の半電池",

    // widget string (assets/js/widgets-r3-2h.js)
    "Right half-cell": "右の半電池",

    // widget string (assets/js/widgets-r3-2h.js)
    "Swap sides": "左右を入れかえる",

    // widget string (assets/js/widgets-r3-2h.js)
    "Voltaic cell: two half-cells, a salt bridge, a voltmeter and the direction of electron flow": "ガルバニ電池：2 つの半電池、塩橋、電圧計、電子の流れる向き",

    // widget string (assets/js/widgets-r3-2h.js)
    "Positive electrode (cathode)": "正極 (カソード)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Negative electrode (anode)": "負極 (アノード)",

    // widget string (assets/js/widgets-r3-2h.js)
    "ΔG⦵": "ΔG⦵",

    // widget string (assets/js/widgets-r3-2h.js)
    "Both half-cells are the same, so there is no potential difference and no reaction. Choose two different half-cells.": "2 つの半電池が同じなので、電位差はなく、反応も起こりません。異なる 2 つの半電池を選んでください。",

    // widget string (assets/js/widgets-r3-2h.js)
    "These two half-cells have the same E⦵, so E⦵cell = 0.00 V. Neither direction is favoured under standard conditions.": "この 2 つの半電池は E⦵ が同じなので、E⦵cell = 0.00 V です。標準状態では、どちらの向きも有利ではありません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cathode (+), reduction: the half-cell with the more positive E⦵.": "カソード (+)、還元：E⦵ がより正の半電池。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Anode (−), oxidation: the half-cell with the less positive E⦵. Its half-equation is reversed.": "アノード (−)、酸化：E⦵ がより正でない半電池。その半反応式を逆向きにします。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Overall equation: multiply to make the electrons equal, then add. Here {n} electrons are transferred.": "全体の反応式：電子の数がそろうようにかけ算してから、足します。ここでは {n} 個の電子が移動します。",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵ values are never multiplied by the coefficients in the equation.": "E⦵ の値に、反応式の係数をかけてはいけません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Oxidizing agent (left side)": "酸化剤 (左側)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Reducing agent (right side)": "還元剤 (右側)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Test me": "予測する",

    // widget string (assets/js/widgets-r3-2h.js)
    "Standard electrode potentials on a vertical scale from −3 V to +3 V, most positive at the top": "−3 V から +3 V までの標準電極電位の縦軸。いちばん正の値が上",

    // widget string (assets/js/widgets-r3-2h.js)
    "Oxidizing agent": "酸化剤",

    // widget string (assets/js/widgets-r3-2h.js)
    "Reducing agent": "還元剤",

    // widget string (assets/js/widgets-r3-2h.js)
    "Prediction": "予測",

    // widget string (assets/js/widgets-r3-2h.js)
    "↑ stronger oxidizing agents (left side)": "↑ 強い酸化剤 (左側)",

    // widget string (assets/js/widgets-r3-2h.js)
    "↓ stronger reducing agents (right side)": "↓ 強い還元剤 (右側)",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵ / V": "E⦵ / V",

    // widget string (assets/js/widgets-r3-2h.js)
    "both": "両方",

    // widget string (assets/js/widgets-r3-2h.js)
    "oxidizing agent": "酸化剤",

    // widget string (assets/js/widgets-r3-2h.js)
    "reducing agent": "還元剤",

    // widget string (assets/js/widgets-r3-2h.js)
    "These are the two sides of the same half-equation. Choose species from two different half-equations.": "これは同じ半反応式の両側です。異なる 2 つの半反応式から化学種を選んでください。",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵cell is positive, so the reaction is spontaneous under standard conditions: {ox} oxidizes {red}.": "E⦵cell が正なので、標準状態で反応は自発的に起こります：{ox} が {red} を酸化します。",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵cell is negative, so there is no reaction under standard conditions. (The reverse reaction is the spontaneous one.)": "E⦵cell が負なので、標準状態では反応は起こりません。(逆向きの反応が自発的に起こります。)",

    // widget string (assets/js/widgets-r3-2h.js)
    "E⦵cell = 0.00 V, so neither direction is favoured under standard conditions.": "E⦵cell = 0.00 V なので、標準状態では、どちらの向きも有利ではありません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Make your prediction first.": "まず予測を立てましょう。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Reduction (oxidizing agent):": "還元 (酸化剤)：",

    // widget string (assets/js/widgets-r3-2h.js)
    "Oxidation (reducing agent):": "酸化 (還元剤)：",

    // widget string (assets/js/widgets-r3-2h.js)
    "Overall equation ({n} electrons transferred):": "全体の反応式 ({n} 個の電子が移動)：",

    // widget string (assets/js/widgets-r3-2h.js)
    "Will {ox} react with {red} under standard conditions? Use the ladder, then choose.": "標準状態で、{ox} は {red} と反応するでしょうか。はしご図を使ってから、選びましょう。",

    // widget string (assets/js/widgets-r3-2h.js)
    "It reacts": "反応する",

    // widget string (assets/js/widgets-r3-2h.js)
    "No reaction": "反応しない",

    // widget string (assets/js/widgets-r3-2h.js)
    "Correct.": "正解です。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Not this time.": "今回は違います。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The oxidizing agent is higher on the ladder than the reducing agent, so E⦵cell is positive.": "酸化剤が還元剤よりはしご図の上にあるので、E⦵cell は正です。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The oxidizing agent is lower on the ladder than the reducing agent, so E⦵cell is negative.": "酸化剤が還元剤よりはしご図の下にあるので、E⦵cell は負です。",

    // widget string (assets/js/widgets-r3-2h.js)
    "water (acidified with dilute H₂SO₄)": "水 (うすい H₂SO₄ で酸性にしたもの)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Solution": "溶液",

    // widget string (assets/js/widgets-r3-2h.js)
    "Concentration": "濃度",

    // widget string (assets/js/widgets-r3-2h.js)
    "concentrated": "濃い",

    // widget string (assets/js/widgets-r3-2h.js)
    "dilute": "うすい",

    // widget string (assets/js/widgets-r3-2h.js)
    "Electrodes": "電極",

    // widget string (assets/js/widgets-r3-2h.js)
    "inert (graphite or platinum)": "不活性 (黒鉛または白金)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Electrolytic cell: a power supply, an anode on the left and a cathode on the right, dipping into the solution": "電解槽：電源、左のアノード、右のカソードが、溶液に浸かっている",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cathode (−) product": "カソード (−) の生成物",

    // widget string (assets/js/widgets-r3-2h.js)
    "Anode (+) product": "アノード (+) の生成物",

    // widget string (assets/js/widgets-r3-2h.js)
    "What happens to the solution": "溶液のようす",

    // widget string (assets/js/widgets-r3-2h.js)
    "copper": "銅",

    // widget string (assets/js/widgets-r3-2h.js)
    "Dilute: E⦵ predicts oxygen (+1.23 V is less positive than +1.36 V), and mainly oxygen forms. Some chlorine may also form.": "うすい場合：E⦵ からは酸素が予測され (+1.23 V は +1.36 V より正でない)、主に酸素ができます。塩素も少しできることがあります。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Concentrated: the two E⦵ values are close, and the high concentration of Cl⁻ makes chlorine the main product, even though E⦵ alone predicts oxygen.": "濃い場合：2 つの E⦵ は近く、E⦵ だけなら酸素が予測されますが、Cl⁻ の濃度が高いので、塩素が主な生成物になります。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The copper anode dissolves and copper is deposited on the cathode at the same rate. The Cu²⁺ concentration and the blue colour stay the same.": "銅のアノードが溶け、同じ速さで銅がカソードに析出します。Cu²⁺ の濃度と青い色は変わりません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Only water is decomposed: 2H₂O → 2H₂ + O₂. The volume of hydrogen is twice the volume of oxygen, and the solution slowly becomes more concentrated.": "分解されるのは水だけです：2H₂O → 2H₂ + O₂。水素の体積は酸素の体積の 2 倍で、溶液はゆっくり濃くなります。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Only water is decomposed: 2H₂O → 2H₂ + O₂. The volume of hydrogen is twice the volume of oxygen, and the acid slowly becomes more concentrated.": "分解されるのは水だけです：2H₂O → 2H₂ + O₂。水素の体積は酸素の体積の 2 倍で、酸はゆっくり濃くなります。",

    // widget string (assets/js/widgets-r3-2h.js)
    "OH⁻ ions form at the cathode and the halide ions are used up, so the solution becomes alkaline ({base} forms).": "カソードで OH⁻ イオンができ、ハロゲン化物イオンが使われていくので、溶液はアルカリ性になります ({base} ができます)。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cu²⁺ ions are used up, so the blue colour fades. H⁺ ions form at the anode, so the solution becomes acidic.": "Cu²⁺ イオンが使われるので、青い色がうすくなります。アノードで H⁺ イオンができるので、溶液は酸性になります。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Ag⁺ ions are used up and H⁺ ions form at the anode, so the solution becomes acidic.": "Ag⁺ イオンが使われ、アノードで H⁺ イオンができるので、溶液は酸性になります。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Copper(II) chloride is used up, so the blue-green colour fades.": "塩化銅(II)が使われるので、青緑色がうすくなります。",

    // widget string (assets/js/widgets-r3-2h.js)
    "copper dissolves (Cu²⁺)": "銅が溶ける (Cu²⁺)",

    // widget string (assets/js/widgets-r3-2h.js)
    "water + dilute H₂SO₄": "水 + うすい H₂SO₄",

    // widget string (assets/js/widgets-r3-2h.js)
    "anode (+)": "アノード (+)",

    // widget string (assets/js/widgets-r3-2h.js)
    "cathode (−)": "カソード (−)",

    // widget string (assets/js/widgets-r3-2h.js)
    "(hydrogen gas)": "(水素ガス)",

    // widget string (assets/js/widgets-r3-2h.js)
    "(metal deposited)": "(析出した金属)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cu dissolves as Cu²⁺": "Cu は Cu²⁺ として溶ける",

    // widget string (assets/js/widgets-r3-2h.js)
    "✓ happens:": "✓ 起こる：",

    // widget string (assets/js/widgets-r3-2h.js)
    "(the anode itself)": "(アノード自身)",

    // widget string (assets/js/widgets-r3-2h.js)
    "Possible reaction": "起こりうる反応",

    // widget string (assets/js/widgets-r3-2h.js)
    "At the cathode (−): the most positive E⦵ is reduced.": "カソード (−) では、最も正の E⦵ をもつものが還元されます。",

    // widget string (assets/js/widgets-r3-2h.js)
    "At the anode (+): the least positive E⦵ is oxidized.": "アノード (+) では、最も正でない E⦵ をもつものが酸化されます。",

    // widget string (assets/js/widgets-r3-2h.js)
    "{ion} is very hard to oxidize, so it is not discharged at the anode.": "{ion} はとても酸化されにくいので、アノードで放電しません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Water is reduced instead of {ion}: its E⦵ (−0.83 V) is much more positive.": "{ion} の代わりに水が還元されます：水の E⦵ (−0.83 V) のほうがずっと正です。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Half-equations:": "半反応式：",

    // widget string (assets/js/widgets-r3-2h.js)
    "cathode:": "カソード：",

    // widget string (assets/js/widgets-r3-2h.js)
    "anode:": "アノード：",

    // widget string (assets/js/widgets-r3-2h.js)
    "silver": "銀",

    // widget string (assets/js/widgets-r3-2h.js)
    "nickel": "ニッケル",

    // widget string (assets/js/widgets-r3-2h.js)
    "Plate the key with": "鍵にめっきする金属",

    // widget string (assets/js/widgets-r3-2h.js)
    "Connect the key to the": "鍵をつなぐ先",

    // widget string (assets/js/widgets-r3-2h.js)
    "negative terminal": "負極",

    // widget string (assets/js/widgets-r3-2h.js)
    "positive terminal": "正極",

    // widget string (assets/js/widgets-r3-2h.js)
    "Other electrode": "もう一方の電極",

    // widget string (assets/js/widgets-r3-2h.js)
    "a bar of the plating metal": "めっきする金属の棒",

    // widget string (assets/js/widgets-r3-2h.js)
    "a graphite rod": "黒鉛の棒",

    // widget string (assets/js/widgets-r3-2h.js)
    "Electrolyte": "電解液",

    // widget string (assets/js/widgets-r3-2h.js)
    "Time switched on": "電流を流した時間",

    // widget string (assets/js/widgets-r3-2h.js)
    "Electroplating cell: a key and a second electrode in an electrolyte, joined to a power supply": "電気めっきの電池：鍵ともう 1 つの電極が電解液に浸かり、電源につながっている",

    // widget string (assets/js/widgets-r3-2h.js)
    "Cathode (−) equation": "カソード (−) の反応式",

    // widget string (assets/js/widgets-r3-2h.js)
    "Anode (+) equation": "アノード (+) の反応式",

    // widget string (assets/js/widgets-r3-2h.js)
    "Result": "結果",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is the cathode (negative), so metal ions are reduced onto it.": "鍵はカソード (負) なので、金属イオンがその上に還元されます。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is the anode (positive), so it is oxidized: the iron in the steel key dissolves. The object must be the cathode.": "鍵はアノード (正) なので酸化されます：鋼の鍵の鉄が溶けます。物体はカソードでなければなりません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The anode is a bar of {m}. It dissolves and replaces the ions that are deposited.": "アノードは {m} の棒です。溶けて、析出するイオンを補います。",

    // widget string (assets/js/widgets-r3-2h.js)
    "A graphite anode works for a while, but water is oxidized to oxygen there, so the metal ions in the solution are used up.": "黒鉛のアノードでもしばらくは使えますが、そこでは水が酸化されて酸素になるので、溶液中の金属イオンが使われていきます。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The electrolyte contains {ion} ions, the ions of the plating metal.": "電解液には、めっきする金属のイオンである {ion} イオンが含まれています。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The electrolyte contains {ion} ions, so {dep} is deposited, not {m}. Use a solution of a {m} salt.": "電解液には {ion} イオンが含まれているので、析出するのは {m} ではなく {dep} です。{m} の塩の溶液を使いましょう。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Na⁺ is not reduced in water: water is reduced to hydrogen instead (−0.83 V is more positive than −2.71 V). No metal is deposited.": "Na⁺ は水の中では還元されません。代わりに水が水素に還元されます (−0.83 V は −2.71 V より正です)。金属は析出しません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Good": "よい",

    // widget string (assets/js/widgets-r3-2h.js)
    "Works, but": "使えるが",

    // widget string (assets/js/widgets-r3-2h.js)
    "Problem": "問題",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is coated evenly with {m}. The {m} bar gets thinner and the concentration of {ion} stays the same.": "鍵は {m} でむらなくおおわれます。{m} の棒は細くなり、{ion} の濃度は変わりません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is coated with {m}, but the concentration of {ion} falls as the ions are used up.": "鍵は {m} でおおわれますが、イオンが使われるので、{ion} の濃度は下がります。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key corrodes instead of being plated.": "鍵はめっきされずに腐食します。",

    // widget string (assets/js/widgets-r3-2h.js)
    "The key is coated, but with the wrong metal.": "鍵はおおわれますが、違う金属でおおわれます。",

    // widget string (assets/js/widgets-r3-2h.js)
    "Hydrogen bubbles form on the key. No plating.": "鍵の上に水素の泡ができます。めっきされません。",

    // widget string (assets/js/widgets-r3-2h.js)
    "key": "鍵",

    // widget string (assets/js/widgets-r3-2h.js)
    "{m} bar": "{m} の棒",

    // widget string (assets/js/widgets-r3-2h.js)
    "graphite": "黒鉛",

  }
});
