/* r3-2 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-2', {
  strings: {

    // page title (browser tab)
    "3.2 Electron transfer reactions | IB Chem Lab": "3.2 電子移動反応 | IB Chem Lab",

    // Electron transfer reactions > page header > p
    "Reactivity 3.2": "Reactivity 3.2",

    // Electron transfer reactions > page header > h1
    "Electron transfer reactions": "電子移動反応",

    // Electron transfer reactions > page header > span
    "What happens when electrons are transferred?": "電子が移動すると、何が起こるでしょうか。",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "できること",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This page covers the part of Reactivity 3.2 that SL and HL students share. Tick each one when you can do it without looking at your notes.": "このページでは、Reactivity 3.2 のうち SL と HL に共通する部分を扱います。ノートを見ずにできるようになったら、1 つずつチェックしましょう。",

    // What you need to be able to do > checklist > span
    "Describe oxidation and reduction in terms of electrons, oxidation states, oxygen and hydrogen.": "酸化と還元を、電子、酸化数、酸素、水素の移動で記述できる。",

    // What you need to be able to do > checklist > span
    "Deduce the oxidation state of an atom in an ion or a compound, and use Roman numerals in names.": "イオンや化合物の中の原子の酸化数を導き、名前にローマ数字を使える。",

    // What you need to be able to do > checklist > span
    "Explain the terms oxidizing agent and reducing agent, and identify them in an equation.": "酸化剤と還元剤という用語を説明し、化学反応式の中でそれらを特定できる。",

    // What you need to be able to do > checklist > span
    "Deduce redox half-equations and overall equations in acidic or neutral solution.": "酸性または中性の水溶液での酸化還元の半反応式と、全体の反応式を導ける。",

    // What you need to be able to do > checklist > span
    "Predict the relative ease of oxidation of group 1 metals and of reduction of group 17 elements.": "1 族の金属の酸化されやすさと、17 族の元素の還元されやすさを予測できる。",

    // What you need to be able to do > checklist > span
    "Use an activity series, and deduce one from the results of displacement reactions.": "反応性系列を使い、置換反応の結果から反応性系列を導ける。",

    // What you need to be able to do > checklist > span
    "Deduce equations for the reactions of reactive metals with dilute hydrochloric and sulfuric acid.": "反応性の高い金属と、希塩酸・希硫酸との反応の反応式を導ける。",

    // What you need to be able to do > checklist > span
    "Label the anode and cathode, and give their signs, in voltaic and electrolytic cells.": "ボルタ電池と電解槽で、アノードとカソードを示し、その符号を答えられる。",

    // What you need to be able to do > checklist > span
    "Describe a primary (voltaic) cell and explain the flow of electrons in the wire and of ions in the salt bridge.": "一次電池（ボルタ電池）を記述し、導線の中の電子の流れと、塩橋の中のイオンの流れを説明できる。",

    // What you need to be able to do > checklist > span
    "Deduce the charging reactions of a secondary cell from its discharge reactions, and compare primary, secondary and fuel cells.": "二次電池の放電時の反応から充電時の反応を導き、一次電池・二次電池・燃料電池を比較できる。",

    // What you need to be able to do > checklist > span
    "Explain how current is conducted in an electrolytic cell and deduce the products of electrolysis of a molten salt.": "電解槽の中で電流がどのように流れるかを説明し、融解塩の電気分解の生成物を導ける。",

    // What you need to be able to do > checklist > span
    "Deduce equations for the oxidation of primary and secondary alcohols, and choose distillation or reflux.": "第一級アルコールと第二級アルコールの酸化の反応式を導き、蒸留と還流のどちらを使うかを選べる。",

    // What you need to be able to do > checklist > span
    "Deduce equations for the reduction of carboxylic acids, aldehydes and ketones, and state the role of the hydride ion.": "カルボン酸、アルデヒド、ケトンの還元の反応式を導き、ヒドリドイオンのはたらきを述べられる。",

    // What you need to be able to do > checklist > span
    "Deduce the products of the reactions of hydrogen with alkenes and alkynes.": "水素とアルケン、アルキンとの反応の生成物を導ける。",

    // What you need to be able to do > p
    "HL students: standard electrode potentials, cell potentials, ΔG° = −<i>nFE</i>°, electrolysis of aqueous solutions and electroplating are on the <a href=\"r3-2h.html\">Additional HL page for 3.2</a>.": "HL の人へ：標準電極電位、電池の起電力、ΔG° = −<i>nFE</i>°、水溶液の電気分解、電気めっきは、<a href=\"r3-2h.html\">3.2 の HL 追加内容のページ</a>で扱います。",

    // Oxidation and reduction > data-toc attribute
    // Oxidation and reduction > h2
    // Oxidation and reduction > table > caption
    "Oxidation and reduction": "酸化と還元",

    // Oxidation and reduction > p
    "Put a strip of magnesium into blue copper(II) sulfate solution. The magnesium gets a red-brown coating and the blue colour fades. Magnesium atoms have given electrons to copper(II) ions:": "青い硫酸銅(II)水溶液にマグネシウムの小片を入れます。マグネシウムの表面が赤褐色の物質でおおわれ、青い色がうすくなります。マグネシウム原子が銅(II)イオンに電子を渡したのです。",

    // Oxidation and reduction > p
    "<span class=\"chem\">Mg(s) + Cu^2+(aq) -&gt; Mg^2+(aq) + Cu(s)</span>": "<span class=\"chem\">Mg(s) + Cu^2+(aq) -&gt; Mg^2+(aq) + Cu(s)</span>",

    // Oxidation and reduction > p
    "One species loses electrons and another gains them, at the same time. That is a <dfn data-def=\"A reaction in which electrons are transferred: one species is oxidized while another is reduced.\">redox reaction</dfn>. Oxidation and reduction always happen together, because the electrons have to go somewhere.": "一方の化学種が電子を失い、もう一方が同時にその電子を受け取ります。これが<dfn data-def=\"電子が移動する反応。ある化学種が酸化され、別の化学種が還元される。\">酸化還元反応 <span class=\"en-term\">(redox reaction)</span></dfn>です。電子には行き先が必要なので、酸化と還元は必ず同時に起こります。",

    // Oxidation and reduction > data-def attribute
    "A reaction in which electrons are transferred: one species is oxidized while another is reduced.": "電子が移動する反応。ある化学種が酸化され、別の化学種が還元される。",

    // Oxidation and reduction > aria-label attribute
    "Magnesium, oxidation state 0, gives two electrons to a copper(II) ion, oxidation state plus 2. Magnesium becomes Mg 2 plus, state plus 2: it is oxidized, it lost electrons, and it is the reducing agent. The copper ion becomes copper metal, state 0: it is reduced, it gained electrons, and it is the oxidizing agent. OIL RIG: oxidation is loss, reduction is gain.": "酸化数 0 のマグネシウムが、酸化数 +2 の銅(II)イオンに電子を 2 個渡します。マグネシウムは Mg 2 プラス（酸化数 +2）になります。電子を失ったので酸化されたことになり、還元剤としてはたらきます。銅イオンは酸化数 0 の金属の銅になります。電子を受け取ったので還元されたことになり、酸化剤としてはたらきます。OIL RIG：酸化は電子を失うこと、還元は電子を得ることです。",

    // Oxidation and reduction > figure label
    "oxidation state 0": "酸化数 0",

    // Oxidation and reduction > figure label
    "oxidation state +2": "酸化数 +2",

    // Oxidation and reduction > figure label
    "2 electrons move": "電子 2 個が移動",

    // Oxidation and reduction > figure label
    "state goes up": "酸化数が上がる",

    // Oxidation and reduction > figure label
    "state goes down": "酸化数が下がる",

    // Oxidation and reduction > figure label
    "OXIDATION": "酸化",

    // Oxidation and reduction > figure label
    "loses electrons": "電子を失う",

    // Oxidation and reduction > figure label
    "Mg is the reducing agent": "Mg は還元剤",

    // Oxidation and reduction > figure label
    "REDUCTION": "還元",

    // Oxidation and reduction > figure label
    "gains electrons": "電子を得る",

    // Oxidation and reduction > figure label
    "Cu²⁺ is the oxidizing agent": "Cu²⁺ は酸化剤",

    // Oxidation and reduction > figure label
    "OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons)": "OIL RIG：酸化は電子を失い、還元は電子を得る",

    // Oxidation and reduction > figcaption
    "<b>Figure.</b> Electron transfer in Mg + Cu²⁺. The electrons leave the magnesium (oxidation, state rises) and arrive at the copper ion (reduction, state falls).": "<b>図：</b>Mg + Cu²⁺ での電子の移動。電子はマグネシウムから出ていき（酸化、酸化数が上がる）、銅イオンに届きます（還元、酸化数が下がる）。",

    // Oxidation and reduction > h3
    "Four ways to describe it": "酸化と還元を言いかえる 4 つの見方",

    // Oxidation and reduction > table > th
    "Description": "見方",

    // Oxidation and reduction > table > th
    "Oxidation": "酸化",

    // Oxidation and reduction > table > th
    "Reduction": "還元",

    // Oxidation and reduction > table > th
    "electrons": "電子",

    // Oxidation and reduction > table > td
    "loss of electrons": "電子を失う",

    // Oxidation and reduction > table > td
    "gain of electrons": "電子を得る",

    // Oxidation and reduction > table > th
    "oxidation state": "酸化数",

    // Oxidation and reduction > table > td
    "increase": "増加",

    // Oxidation and reduction > table > td
    "decrease": "減少",

    // Oxidation and reduction > table > th
    "oxygen": "酸素",

    // Oxidation and reduction > table > td
    "gain of oxygen": "酸素を得る",

    // Oxidation and reduction > table > td
    "loss of oxygen": "酸素を失う",

    // Oxidation and reduction > table > th
    "hydrogen": "水素",

    // Oxidation and reduction > table > td
    "loss of hydrogen": "水素を失う",

    // Oxidation and reduction > table > td
    "gain of hydrogen": "水素を得る",

    // Oxidation and reduction > p
    "The electron and oxidation state descriptions always work. The oxygen and hydrogen ones are handy for organic reactions, where no ions are involved. A memory aid: <b>OIL RIG</b>, oxidation is loss, reduction is gain (of electrons).": "電子と酸化数による説明は、いつでも使えます。酸素と水素による説明は、イオンが関わらない有機化合物の反応で便利です。覚え方：<b>OIL RIG</b>、酸化は電子を失うこと、還元は電子を得ることです。",

    // Oxidation and reduction > key idea > p
    "Oxidation states keep count of electrons. If the oxidation state of an atom goes up, that atom has been oxidized. If it goes down, it has been reduced. In <span class=\"chem\">Mg + Cu^2+ -&gt; Mg^2+ + Cu</span>, magnesium goes from 0 to +2 (oxidized) and copper from +2 to 0 (reduced).": "酸化数は、電子の出入りを数える目安です。原子の酸化数が上がったら、その原子は酸化されています。下がったら、還元されています。<span class=\"chem\">Mg + Cu^2+ -&gt; Mg^2+ + Cu</span> では、マグネシウムは 0 から +2 になり（酸化）、銅は +2 から 0 になります（還元）。",

    // Oxidation and reduction > h3
    "Oxidation states: a quick reminder": "酸化数のおさらい",

    // Oxidation and reduction > p
    "You learned the rules in <a href=\"s3-1.html#oxidation\">Structure 3.1.6</a>. An element is 0. The oxidation states in a compound add up to 0, and in an ion to its charge. Fluorine is −1, group 1 metals +1, group 2 metals +2, hydrogen +1 (−1 in metal hydrides) and oxygen −2 (−1 in peroxides). Find the unknown by subtraction.": "規則は <a href=\"s3-1.html#oxidation\">Structure 3.1.6</a> で学びました。単体は 0 です。化合物の中の酸化数の合計は 0、イオンの中では電荷に等しくなります。フッ素は −1、1 族の金属は +1、2 族の金属は +2、水素は +1（金属の水素化物では −1）、酸素は −2（過酸化物では −1）です。わからない原子の酸化数は、引き算で求めます。",

    // Oxidation and reduction > p
    "Transition elements and most non-metals have <b>variable oxidation states</b>. Manganese is +2 in <span class=\"chem\">Mn^2+</span>, +4 in <span class=\"chem\">MnO2</span> and +7 in <span class=\"chem\">MnO4-</span>. Sulfur is −2 in <span class=\"chem\">H2S</span>, +4 in <span class=\"chem\">SO2</span> and +6 in <span class=\"chem\">SO4^2-</span>. A Roman numeral in a name shows which oxidation state is meant: iron(II) chloride is <span class=\"chem\">FeCl2</span>, iron(III) chloride is <span class=\"chem\">FeCl3</span>, and potassium manganate(VII) is <span class=\"chem\">KMnO4</span>.": "遷移元素と多くの非金属元素は、<b>複数の酸化数</b>をとります。マンガンは <span class=\"chem\">Mn^2+</span> では +2、<span class=\"chem\">MnO2</span> では +4、<span class=\"chem\">MnO4-</span> では +7 です。硫黄は <span class=\"chem\">H2S</span> では −2、<span class=\"chem\">SO2</span> では +4、<span class=\"chem\">SO4^2-</span> では +6 です。名前のローマ数字は、どの酸化数かを示します。iron(II) chloride（塩化鉄(II)）は <span class=\"chem\">FeCl2</span>、iron(III) chloride（塩化鉄(III)）は <span class=\"chem\">FeCl3</span>、potassium manganate(VII)（マンガン(VII)酸カリウム）は <span class=\"chem\">KMnO4</span> です。",

    // Oxidation and reduction > h3
    "Oxidizing agents and reducing agents": "酸化剤と還元剤",

    // Oxidation and reduction > p
    "An <dfn data-def=\"A species that oxidizes another species. It gains electrons and is itself reduced.\">oxidizing agent</dfn> oxidizes another species by taking electrons from it. So the oxidizing agent is itself <b>reduced</b>. A <dfn data-def=\"A species that reduces another species. It loses electrons and is itself oxidized.\">reducing agent</dfn> gives electrons to another species, so it is itself <b>oxidized</b>.": "<dfn data-def=\"ほかの化学種を酸化する化学種。電子を受け取り、それ自身は還元される。\">酸化剤 <span class=\"en-term\">(oxidizing agent)</span></dfn>は、相手から電子を奪って、その相手を酸化します。そのため、酸化剤自身は<b>還元</b>されます。<dfn data-def=\"ほかの化学種を還元する化学種。電子を失い、それ自身は酸化される。\">還元剤 <span class=\"en-term\">(reducing agent)</span></dfn>は、相手に電子を与えます。そのため、還元剤自身は<b>酸化</b>されます。",

    // Oxidation and reduction > data-def attribute
    "A species that oxidizes another species. It gains electrons and is itself reduced.": "ほかの化学種を酸化する化学種。電子を受け取り、それ自身は還元される。",

    // Oxidation and reduction > data-def attribute
    "A species that reduces another species. It loses electrons and is itself oxidized.": "ほかの化学種を還元する化学種。電子を失い、それ自身は酸化される。",

    // Oxidation and reduction > p
    "In the magnesium reaction, <span class=\"chem\">Cu^2+</span> is the oxidizing agent and Mg is the reducing agent. Common oxidizing agents include <span class=\"chem\">O2</span>, the halogens, acidified <span class=\"chem\">MnO4-</span> and acidified <span class=\"chem\">Cr2O7^2-</span>. Common reducing agents include reactive metals, <span class=\"chem\">H2</span>, C and CO.": "マグネシウムの反応では、<span class=\"chem\">Cu^2+</span> が酸化剤、Mg が還元剤です。よく使われる酸化剤には、<span class=\"chem\">O2</span>、ハロゲン、酸性にした <span class=\"chem\">MnO4-</span>、酸性にした <span class=\"chem\">Cr2O7^2-</span> があります。よく使われる還元剤には、反応性の高い金属、<span class=\"chem\">H2</span>、C、CO があります。",

    // Oxidation and reduction > aria-label attribute
    "A staircase of oxidation states for sulfur. From the bottom step up: H2S, sulfur is minus 2; S, the element, 0; SO2, plus 4; sulfate SO4 2 minus, plus 6. Going up a step is oxidation: the state rises and electrons are lost. Going down is reduction: the state falls and electrons are gained.": "硫黄の酸化数を階段にしたもの。いちばん下の段から順に、H2S は硫黄が −2、単体の S は 0、SO2 は +4、硫酸イオン SO4 2 マイナスは +6 です。1 段上がるのが酸化で、酸化数が上がり、電子が失われます。1 段下がるのが還元で、酸化数が下がり、電子が得られます。",

    // Oxidation and reduction > figure label
    "oxidation: state rises, electrons lost": "酸化：酸化数が上がり、電子が失われる",

    // Oxidation and reduction > figure label
    "reduction: state falls, electrons gained": "還元：酸化数が下がり、電子が得られる",

    // Oxidation and reduction > figure label
    "sulfur: the lowest state is −2 and the highest is +6 (its group number)": "硫黄：最も低い酸化数は −2、最も高いのは +6（族の番号）",

    // Oxidation and reduction > figcaption
    "<b>Figure.</b> Oxidation states of sulfur as a staircase. Each step up is oxidation (electrons lost); each step down is reduction (electrons gained).": "<b>図：</b>硫黄の酸化数を階段にしたもの。1 段上がるごとに酸化（電子を失う）、1 段下がるごとに還元（電子を得る）です。",

    // Oxidation and reduction > widget > data-title attribute
    "Who is oxidized? Who is reduced?": "だれが酸化され、だれが還元される？",

    // Oxidation and reduction > widget > figcaption
    "Choose an equation, work out the oxidation states, then pick the oxidizing agent and the reducing agent. Two of the equations are not redox at all. The Calculator mode finds oxidation states for any species with one unknown.": "反応式を選び、酸化数を求めてから、酸化剤と還元剤を選びましょう。反応式のうち 2 つは、酸化還元反応ではありません。「計算」モードでは、未知の酸化数が 1 つだけの化学種の酸化数を求められます。",

    // Oxidation and reduction > worked example > data-kicker attribute
    "Worked example 1": "例題 1",

    // Oxidation and reduction > worked example > h3
    "Finding the agents": "酸化剤と還元剤を見つける",

    // Oxidation and reduction > worked example > p
    "Acidified potassium dichromate(VI) reacts with sulfite ions:": "酸性にした二クロム酸カリウム(VI)と亜硫酸イオンが反応します。",

    // Oxidation and reduction > worked example > p
    "<span class=\"chem\">Cr2O7^2- + 3SO3^2- + 8H+ -&gt; 2Cr^3+ + 3SO4^2- + 4H2O</span>": "<span class=\"chem\">Cr2O7^2- + 3SO3^2- + 8H+ -&gt; 2Cr^3+ + 3SO4^2- + 4H2O</span>",

    // Oxidation and reduction > worked example > p
    "Identify the oxidizing agent and the reducing agent.": "酸化剤と還元剤を特定しなさい。",

    // Oxidation and reduction > worked example > data-title attribute
    "Assign oxidation states to chromium": "クロムの酸化数を求める",

    // Oxidation and reduction > worked example > p
    "Start with the atoms whose oxidation state might change: not O (−2) or H (+1).": "まず、酸化数が変わるかもしれない原子から始めます。O（−2）と H（+1）は変わりません。",

    // Oxidation and reduction > worked example > maths line
    "in <span class=\"chem\">Cr2O7^2-</span>: 2<i>x</i> + 7(−2) = −2, so <i>x</i> = +6": "<span class=\"chem\">Cr2O7^2-</span> 中：2<i>x</i> + 7(−2) = −2 より、<i>x</i> = +6",

    // Oxidation and reduction > worked example > maths line
    "in <span class=\"chem\">Cr^3+</span>: +3": "<span class=\"chem\">Cr^3+</span> 中：+3",

    // Oxidation and reduction > worked example > data-title attribute
    "Assign oxidation states to sulfur": "硫黄の酸化数を求める",

    // Oxidation and reduction > worked example > maths line
    "in <span class=\"chem\">SO3^2-</span>: <i>x</i> + 3(−2) = −2, so <i>x</i> = +4": "<span class=\"chem\">SO3^2-</span> 中：<i>x</i> + 3(−2) = −2 より、<i>x</i> = +4",

    // Oxidation and reduction > worked example > maths line
    "in <span class=\"chem\">SO4^2-</span>: <i>x</i> + 4(−2) = −2, so <i>x</i> = +6": "<span class=\"chem\">SO4^2-</span> 中：<i>x</i> + 4(−2) = −2 より、<i>x</i> = +6",

    // Oxidation and reduction > worked example > data-title attribute
    "Decide what is oxidized and reduced": "酸化されたものと還元されたものを決める",

    // Oxidation and reduction > worked example > p
    "Down means reduced; up means oxidized.": "酸化数が下がれば還元、上がれば酸化です。",

    // Oxidation and reduction > worked example > maths line
    "Cr: +6 → +3, reduced": "Cr：+6 → +3、還元",

    // Oxidation and reduction > worked example > maths line
    "S: +4 → +6, oxidized": "S：+4 → +6、酸化",

    // Oxidation and reduction > worked example > data-title attribute
    "Name the agents as species": "化学種として酸化剤・還元剤を答える",

    // Oxidation and reduction > worked example > p
    "The agent is the whole reactant species that contains the atom, not the atom alone.": "酸化剤・還元剤は、その原子を含む反応物の化学種全体です。原子だけではありません。",

    // Oxidation and reduction > worked example > maths line
    "oxidizing agent: <b><span class=\"chem\">Cr2O7^2-</span></b>; reducing agent: <b><span class=\"chem\">SO3^2-</span></b>": "酸化剤：<b><span class=\"chem\">Cr2O7^2-</span></b>；還元剤：<b><span class=\"chem\">SO3^2-</span></b>",

    // Oxidation and reduction > worked example > p
    "The oxidizing agent is <span class=\"chem\">Cr2O7^2-</span> (it is reduced). The reducing agent is <span class=\"chem\">SO3^2-</span> (it is oxidized). <span class=\"chem\">H+</span> is neither: its oxidation state does not change.": "酸化剤は <span class=\"chem\">Cr2O7^2-</span> です（還元される）。還元剤は <span class=\"chem\">SO3^2-</span> です（酸化される）。<span class=\"chem\">H+</span> はどちらでもありません。酸化数が変わらないからです。",

    // Oxidation and reduction > try it > data-label attribute
    "Oxidation state (with sign)": "酸化数（符号つき）",

    // Oxidation and reduction > try it > p
    "Deduce the oxidation state of sulfur in sodium thiosulfate, <span class=\"chem\">Na2S2O3</span>. Type the sign first, for example +3.": "チオ硫酸ナトリウム <span class=\"chem\">Na2S2O3</span> の中の硫黄の酸化数を導きなさい。先に符号を入力します。例：+3。",

    // Oxidation and reduction > try it > li
    "Na is +1 and O is −2. The compound is neutral.": "Na は +1、O は −2 です。化合物は電気的に中性です。",

    // Oxidation and reduction > try it > maths line
    "2(+1) + 2<i>x</i> + 3(−2) = 0, so 2<i>x</i> = +4 and <i>x</i> = +2": "2(+1) + 2<i>x</i> + 3(−2) = 0 より、2<i>x</i> = +4 で、<i>x</i> = +2",

    // Oxidation and reduction > common mistake > p
    "Students often name the oxidizing agent as the species that is oxidized. It is the other way round: the oxidizing agent is <em>reduced</em>. Also, name the whole species: “<span class=\"chem\">MnO4-</span> is the oxidizing agent”, not “Mn is the oxidizing agent”.": "酸化されるほうの化学種を酸化剤と答えてしまう間違いがよくあります。逆で、酸化剤は<em>還元される</em>ほうです。また、化学種全体で答えましょう。「Mn は酸化剤」ではなく、「<span class=\"chem\">MnO4-</span> は酸化剤」と書きます。",

    // Oxidation and reduction > exam tip (shown in English + translation) > p
    "Write oxidation states with the sign first: +6, −1. When asked to identify an agent, give the formula of the reactant species. To show that a reaction is redox, quote the oxidation states before and after for the element oxidized and the element reduced.": "酸化数は、符号を先に書きます：+6、−1。酸化剤・還元剤を特定するときは、反応物の化学種の化学式を答えます。ある反応が酸化還元反応だと示すには、酸化された元素と還元された元素について、反応の前後の酸化数を書きます。",

    // Oxidation and reduction > not needed for IB > p
    "The rules for oxidation states, including hydrides and peroxides, belong to Structure 3.1.6. Why transition elements show variable oxidation states is an Additional HL idea in Structure 3.1. Here you only need to work out and use the values.": "水素化物や過酸化物を含む酸化数の規則は、Structure 3.1.6 の内容です。遷移元素の酸化数が複数あるわけは、Structure 3.1 の HL 追加内容です。ここでは、酸化数を求めて使えれば十分です。",

    // Oxidation and reduction > data-title attribute
    "Oxidation and reduction: quick check": "酸化と還元：確認クイズ",

    // Half-equations > data-toc attribute
    // Half-equations > h2
    "Half-equations": "半反応式",

    // Half-equations > p
    "A redox equation hides two processes. A <dfn data-def=\"An equation showing either the oxidation or the reduction part of a redox reaction, with the electrons lost or gained.\">half-equation</dfn> shows one of them on its own, with the electrons written in:": "酸化還元反応の式には、2 つの過程がかくれています。<dfn data-def=\"酸化還元反応の酸化の部分または還元の部分だけを、失われる電子や得られる電子を入れて表した式。\">半反応式 <span class=\"en-term\">(half-equation)</span></dfn>は、そのうち 1 つだけを、電子を書き入れて表します。",

    // Half-equations > data-def attribute
    "An equation showing either the oxidation or the reduction part of a redox reaction, with the electrons lost or gained.": "酸化還元反応の酸化の部分または還元の部分だけを、失われる電子や得られる電子を入れて表した式。",

    // Half-equations > li
    "oxidation: <span class=\"chem\">Mg -&gt; Mg^2+ + 2e-</span> (electrons on the right: lost)": "酸化：<span class=\"chem\">Mg -&gt; Mg^2+ + 2e-</span>（電子が右辺にある：失われる）",

    // Half-equations > li
    "reduction: <span class=\"chem\">Cu^2+ + 2e- -&gt; Cu</span> (electrons on the left: gained)": "還元：<span class=\"chem\">Cu^2+ + 2e- -&gt; Cu</span>（電子が左辺にある：得られる）",

    // Half-equations > p
    "Add the two half-equations and the electrons cancel. That gives the overall equation.": "2 つの半反応式を足すと、電子が消えます。これが全体の反応式です。",

    // Half-equations > h3
    "Balancing in acidic or neutral solution": "酸性または中性の水溶液での係数合わせ",

    // Half-equations > p
    "Many oxidizing agents contain oxygen. Their reactions happen in water, often with acid. You balance them with <span class=\"chem\">H2O</span> and <span class=\"chem\">H+</span>, always in this order:": "酸化剤の多くは酸素を含みます。その反応は水の中で、多くの場合は酸を加えて起こります。係数は <span class=\"chem\">H2O</span> と <span class=\"chem\">H+</span> を使い、次の順に合わせます。",

    // Half-equations > li
    "Write the species that changes and what it becomes.": "変化する化学種と、それが何に変わるかを書く。",

    // Half-equations > li
    "Balance the atoms that are not O or H.": "O と H 以外の原子の数を合わせる。",

    // Half-equations > li
    "Balance O by adding <span class=\"chem\">H2O</span> to the side short of oxygen.": "O が足りない側に <span class=\"chem\">H2O</span> を加えて、O の数を合わせる。",

    // Half-equations > li
    "Balance H by adding <span class=\"chem\">H+</span> to the side short of hydrogen.": "H が足りない側に <span class=\"chem\">H+</span> を加えて、H の数を合わせる。",

    // Half-equations > li
    "Balance the charge by adding electrons, <span class=\"chem\">e-</span>, to the more positive side.": "電荷がより正の側に電子 <span class=\"chem\">e-</span> を加えて、電荷を合わせる。",

    // Half-equations > p
    "Then check: the atoms balance, and the total charge is the same on both sides.": "最後に確かめます。原子の数が合っていて、電荷の合計が両辺で等しくなっていればよいのです。",

    // Half-equations > worked example > data-kicker attribute
    "Worked example 2": "例題 2",

    // Half-equations > worked example > h3
    "The manganate(VII) half-equation": "マンガン(VII)酸イオンの半反応式",

    // Half-equations > worked example > p
    "In acidic solution, manganate(VII) ions, <span class=\"chem\">MnO4-</span>, are reduced to <span class=\"chem\">Mn^2+</span>. Deduce the half-equation.": "酸性の水溶液中で、マンガン(VII)酸イオン <span class=\"chem\">MnO4-</span> が <span class=\"chem\">Mn^2+</span> に還元されます。半反応式を導きなさい。",

    // Half-equations > worked example > data-title attribute
    "Balance Mn": "Mn の数を合わせる",

    // Half-equations > worked example > p
    "There is one Mn on each side already.": "左辺にも右辺にも、Mn がすでに 1 個ずつあります。",

    // Half-equations > worked example > data-title attribute
    "Balance O with water": "水で O の数を合わせる",

    // Half-equations > worked example > p
    "Four O on the left, none on the right.": "左辺に O が 4 個、右辺には 0 個です。",

    // Half-equations > worked example > data-title attribute
    "Balance H with H+": "H+ で H の数を合わせる",

    // Half-equations > worked example > p
    "The water brought in 8 H atoms.": "水を加えたことで、H 原子が 8 個増えました。",

    // Half-equations > worked example > data-title attribute
    "Balance the charge": "電荷を合わせる",

    // Half-equations > worked example > p
    "Left: −1 + 8 = +7. Right: +2. Add 5 electrons to the left.": "左辺：−1 + 8 = +7。右辺：+2。左辺に電子を 5 個加えます。",

    // Half-equations > worked example > p
    "<span class=\"chem\">MnO4- + 8H+ + 5e- -&gt; Mn^2+ + 4H2O</span>. Electrons are gained, so this is a reduction. Mn goes from +7 to +2, which is also a change of 5.": "<span class=\"chem\">MnO4- + 8H+ + 5e- -&gt; Mn^2+ + 4H2O</span>。電子を得ているので、還元です。Mn は +7 から +2 になり、変化は同じく 5 です。",

    // Half-equations > worked example > data-kicker attribute
    "Worked example 3": "例題 3",

    // Half-equations > worked example > h3
    "Combining two half-equations": "2 つの半反応式を組み合わせる",

    // Half-equations > worked example > p
    "Acidified manganate(VII) oxidizes iron(II) ions to iron(III) ions. Deduce the overall ionic equation.": "酸性にしたマンガン(VII)酸イオンが、鉄(II)イオンを鉄(III)イオンに酸化します。全体のイオン反応式を導きなさい。",

    // Half-equations > worked example > data-title attribute
    "Write both half-equations": "2 つの半反応式を書く",

    // Half-equations > worked example > maths line
    "reduction: <span class=\"chem\">MnO4- + 8H+ + 5e- -&gt; Mn^2+ + 4H2O</span>": "還元：<span class=\"chem\">MnO4- + 8H+ + 5e- -&gt; Mn^2+ + 4H2O</span>",

    // Half-equations > worked example > maths line
    "oxidation: <span class=\"chem\">Fe^2+ -&gt; Fe^3+ + e-</span>": "酸化：<span class=\"chem\">Fe^2+ -&gt; Fe^3+ + e-</span>",

    // Half-equations > worked example > data-title attribute
    "Make the electrons equal": "電子の数をそろえる",

    // Half-equations > worked example > p
    "5 electrons are gained, so 5 must be lost: multiply the oxidation by 5.": "電子を 5 個得るので、5 個失う必要があります。酸化の式を 5 倍します。",

    // Half-equations > worked example > data-title attribute
    "Add and cancel the electrons": "2 つの式を足して、電子を消す",

    // Half-equations > worked example > data-title attribute
    "Check the charge": "電荷を確かめる",

    // Half-equations > worked example > data-label attribute
    // Oxidation of alcohols > worked example > data-title attribute
    // Oxidation of alcohols > worked example > data-label attribute
    // widget string (assets/js/widgets-r3-2.js)
    "Check": "確認",

    // Half-equations > worked example > p
    "Both sides must have the same total charge.": "両辺で、電荷の合計が同じでなければなりません。",

    // Half-equations > worked example > maths line
    "left: −1 + 8 + 10 = +17; right: +2 + 15 = +17": "左辺：−1 + 8 + 10 = +17；右辺：+2 + 15 = +17",

    // Half-equations > worked example > p
    "<span class=\"chem\">MnO4- + 8H+ + 5Fe^2+ -&gt; Mn^2+ + 5Fe^3+ + 4H2O</span>": "<span class=\"chem\">MnO4- + 8H+ + 5Fe^2+ -&gt; Mn^2+ + 5Fe^3+ + 4H2O</span>",

    // Half-equations > widget > data-title attribute
    "Half-equation balancer": "半反応式バランサー",

    // Half-equations > widget > figcaption
    "Choose a change and press Next step. Try each step yourself first, then check the table of atoms and charge. In Combine mode, pick a reduction and an oxidation and see how the electrons are made equal and cancelled.": "変化を 1 つ選び、「次のステップ」を押します。まず自分で各ステップを考えてから、原子と電荷の表で確かめましょう。「組み合わせ」モードでは、還元と酸化を 1 つずつ選ぶと、電子の数がそろえられて消える様子がわかります。",

    // Half-equations > try it > data-label attribute
    "Number of electrons": "電子の数",

    // Half-equations > try it > p
    "In acidic solution, nitrate ions are reduced to nitrogen monoxide: <span class=\"chem\">NO3- -&gt; NO</span>. Deduce the balanced half-equation. How many electrons does it contain?": "酸性の水溶液中で、硝酸イオンが一酸化窒素に還元されます：<span class=\"chem\">NO3- -&gt; NO</span>。係数の合った半反応式を導きなさい。電子はいくつ含まれますか。",

    // Half-equations > try it > li
    "Two O atoms are missing on the right: add 2H<sub>2</sub>O there. Then add H<sup>+</sup> on the left.": "右辺に O 原子が 2 個足りません。そこに 2H<sub>2</sub>O を加えます。次に、左辺に H<sup>+</sup> を加えます。",

    // Half-equations > try it > li
    "After the water and H<sup>+</sup> steps the left-hand charge is −1 + 4 = +3 and the right-hand charge is 0.": "水と H<sup>+</sup> を加えたあと、左辺の電荷は −1 + 4 = +3、右辺の電荷は 0 です。",

    // Half-equations > try it > maths line
    "<span class=\"chem\">NO3- + 4H+ + 3e- -&gt; NO + 2H2O</span>: 3 electrons (N goes from +5 to +2)": "<span class=\"chem\">NO3- + 4H+ + 3e- -&gt; NO + 2H2O</span>：電子 3 個（N は +5 から +2 になる）",

    // Half-equations > common mistake > p
    "Three slips cost marks. Balancing the atoms but not the charge. Putting the electrons on the wrong side (they are on the left for a reduction). Using <span class=\"chem\">OH-</span>: in acidic solution only <span class=\"chem\">H2O</span> and <span class=\"chem\">H+</span> are used.": "点を落としやすい間違いが 3 つあります。原子の数だけ合わせて、電荷を合わせないこと。電子を逆の側に書くこと（還元では左辺に書きます）。<span class=\"chem\">OH-</span> を使うこと：酸性の水溶液では <span class=\"chem\">H2O</span> と <span class=\"chem\">H+</span> だけを使います。",

    // Half-equations > exam tip (shown in English + translation) > p
    "A typical three-mark question gives one mark for each balanced half-equation and one for the overall equation with the electrons cancelled. State symbols are not needed unless asked. Either a single arrow or an equilibrium sign is accepted in a half-equation.": "3 点の問題では、典型的には、係数の合った半反応式 1 つにつき 1 点、電子を消した全体の反応式に 1 点が与えられます。問われない限り、状態記号は不要です。半反応式では、矢印 1 本でも平衡の記号でもかまいません。",

    // Half-equations > not needed for IB > p
    "You only need to balance equations in acidic or neutral solution. Balancing in alkaline (basic) solution, with <span class=\"chem\">OH-</span>, is not required.": "係数を合わせるのは、酸性または中性の水溶液の場合だけで十分です。<span class=\"chem\">OH-</span> を使うアルカリ性（塩基性）の水溶液での係数合わせは、求められません。",

    // Half-equations > data-title attribute
    "Half-equations: quick check": "半反応式：確認クイズ",

    // Trends in groups and the activity series > data-toc attribute
    "Trends and the activity series": "傾向と反応性系列",

    // Trends in groups and the activity series > h2
    "Trends in groups and the activity series": "族ごとの傾向と反応性系列",

    // Trends in groups and the activity series > p
    "How easily an element is oxidized or reduced depends on how strongly its atoms hold electrons. You can predict this from the periodic table.": "元素が酸化されやすいか、還元されやすいかは、その原子が電子をどれだけ強く引きつけているかで決まります。これは周期表から予測できます。",

    // Trends in groups and the activity series > h3
    "Group 1: easier to oxidize going down": "1 族：族を下がるほど酸化されやすい",

    // Trends in groups and the activity series > p
    "A group 1 metal reacts by losing its one outer electron: <span class=\"chem\">M -&gt; M+ + e-</span>. Going down the group, the atoms get larger. The outer electron is further from the nucleus and more shielded by inner electrons, so it is lost more easily. Caesium is oxidized more easily than potassium, which is oxidized more easily than lithium. Group 1 metals become stronger reducing agents going down.": "1 族の金属は、最外殻の電子を 1 個失って反応します：<span class=\"chem\">M -&gt; M+ + e-</span>。族を下がるにつれて、原子は大きくなります。最外殻の電子は原子核から遠くなり、内側の電子によるしゃへいも大きくなるので、失われやすくなります。セシウムはカリウムより酸化されやすく、カリウムはリチウムより酸化されやすいのです。1 族の金属は、族を下がるほど強い還元剤になります。",

    // Trends in groups and the activity series > h3
    "Group 17: harder to reduce going down": "17 族：族を下がるほど還元されにくい",

    // Trends in groups and the activity series > p
    "A halogen reacts by gaining electrons: <span class=\"chem\">X2 + 2e- -&gt; 2X-</span>. Going down the group, the incoming electron enters a shell further from the nucleus and more shielded, so it is attracted less strongly. The halogens become weaker oxidizing agents going down: chlorine is stronger than bromine, which is stronger than iodine.": "ハロゲンは、電子を得て反応します：<span class=\"chem\">X2 + 2e- -&gt; 2X-</span>。族を下がるにつれて、入ってくる電子は原子核から遠く、しゃへいも大きい電子殻に入るので、引きつけられる力が弱くなります。ハロゲンは族を下がるほど弱い酸化剤になります。塩素は臭素より強く、臭素はヨウ素より強い酸化剤です。",

    // Trends in groups and the activity series > p
    "So a halogen oxidizes the halide ions of any halogen below it:": "そのため、ハロゲンは、それより下にあるハロゲンのハロゲン化物イオンを酸化します。",

    // Trends in groups and the activity series > li
    "<span class=\"chem\">Cl2(aq) + 2Br-(aq) -&gt; 2Cl-(aq) + Br2(aq)</span>: the colourless bromide solution turns yellow-orange.": "<span class=\"chem\">Cl2(aq) + 2Br-(aq) -&gt; 2Cl-(aq) + Br2(aq)</span>：無色の臭化物イオンの溶液が黄橙色になります。",

    // Trends in groups and the activity series > li
    "<span class=\"chem\">Br2(aq) + 2I-(aq) -&gt; 2Br-(aq) + I2(aq)</span>: the solution turns brown.": "<span class=\"chem\">Br2(aq) + 2I-(aq) -&gt; 2Br-(aq) + I2(aq)</span>：溶液が褐色になります。",

    // Trends in groups and the activity series > li
    "<span class=\"chem\">I2</span> with <span class=\"chem\">Cl-</span> or <span class=\"chem\">Br-</span>: no reaction.": "<span class=\"chem\">I2</span> と <span class=\"chem\">Cl-</span> または <span class=\"chem\">Br-</span>：反応しません。",

    // Trends in groups and the activity series > aria-label attribute
    "Group trends. Top: lithium, sodium and potassium drawn with 2, 3 and 4 electron shells; the outer electron is further from the nucleus down the group, so it is lost more easily and the metals are stronger reducing agents. Bottom: chlorine, bromine and iodine drawn with 3, 4 and 5 shells; an incoming electron goes into a shell further from the nucleus, so it is gained less easily and the halogens are weaker oxidizing agents going down.": "族ごとの傾向。上：リチウム、ナトリウム、カリウムを、電子殻 2 個、3 個、4 個で描いたもの。族を下がるほど最外殻の電子は原子核から遠く、失われやすくなるので、金属は強い還元剤になります。下：塩素、臭素、ヨウ素を、電子殻 3 個、4 個、5 個で描いたもの。入ってくる電子は原子核から遠い電子殻に入り、得られにくくなるので、ハロゲンは族を下がるほど弱い酸化剤になります。",

    // Trends in groups and the activity series > figure label
    "Group 1: each atom loses its outer electron (oxidation)": "1 族：どの原子も最外殻の電子を失う（酸化）",

    // Trends in groups and the activity series > figure label
    "lithium": "リチウム",

    // Trends in groups and the activity series > figure label
    "sodium": "ナトリウム",

    // Trends in groups and the activity series > figure label
    "potassium": "カリウム",

    // Trends in groups and the activity series > figure label
    "down the group: outer electron further away, more shielded, lost more easily": "族を下がる：最外殻の電子が遠く、しゃへいも大きく、失われやすい",

    // Trends in groups and the activity series > figure label
    "Group 17: each atom gains an electron (reduction)": "17 族：どの原子も電子を得る（還元）",

    // Trends in groups and the activity series > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "chlorine": "塩素",

    // Trends in groups and the activity series > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "bromine": "臭素",

    // Trends in groups and the activity series > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "iodine": "ヨウ素",

    // Trends in groups and the activity series > figure label
    "down the group: incoming electron further away, less attracted, harder to gain": "族を下がる：入る電子が遠く、引力が弱く、得にくい",

    // Trends in groups and the activity series > figcaption
    "<b>Figure.</b> Why group 1 metals get better reducing agents and halogens get weaker oxidizing agents going down: the outer shell moves further from the nucleus.": "<b>図：</b>族を下がると、1 族の金属は還元剤として強くなり、ハロゲンは酸化剤として弱くなる理由：最外殻が原子核から遠ざかるためです。",

    // Trends in groups and the activity series > h3
    "The activity series of metals": "金属の反応性系列",

    // Trends in groups and the activity series > p
    "An <dfn data-def=\"A list of metals in order of how easily they are oxidized, the most reactive first.\">activity series</dfn> ranks metals by how easily they are oxidized. A metal higher in the series is a stronger reducing agent. It can reduce the ions of any metal below it, so it <b>displaces</b> that metal from a solution of its ions:": "<dfn data-def=\"金属を、酸化されやすい順に並べた一覧。いちばん反応性が高いものが先頭。\">反応性系列 <span class=\"en-term\">(activity series)</span></dfn>は、金属を酸化されやすさの順に並べたものです。系列の上にある金属ほど、強い還元剤です。その金属は、下にある金属のイオンを還元できるので、そのイオンの溶液から金属を<b>置換</b>します。",

    // Trends in groups and the activity series > data-def attribute
    "A list of metals in order of how easily they are oxidized, the most reactive first.": "金属を、酸化されやすい順に並べた一覧。いちばん反応性が高いものが先頭。",

    // Trends in groups and the activity series > p
    "<span class=\"chem\">Zn(s) + Cu^2+(aq) -&gt; Zn^2+(aq) + Cu(s)</span>": "<span class=\"chem\">Zn(s) + Cu^2+(aq) -&gt; Zn^2+(aq) + Cu(s)</span>",

    // Trends in groups and the activity series > p
    "Part of the series, most reactive first: <span class=\"mono\">Mg &gt; Al &gt; Zn &gt; Fe &gt; Ni &gt; Sn &gt; Pb &gt; (H) &gt; Cu &gt; Ag &gt; Au</span>. Hydrogen is included so that you can predict reactions with acids (section 3.2.4).": "系列の一部（反応性の高い順）：<span class=\"mono\">Mg &gt; Al &gt; Zn &gt; Fe &gt; Ni &gt; Sn &gt; Pb &gt; (H) &gt; Cu &gt; Ag &gt; Au</span>。水素を入れてあるのは、酸との反応を予測できるようにするためです（3.2.4 節）。",

    // Trends in groups and the activity series > aria-label attribute
    "The activity series from most reactive at the top: magnesium, aluminium, zinc, iron, nickel, tin, lead, then hydrogen, then copper, silver, gold. An upward arrow shows increasing ease of oxidation and strength as a reducing agent. Most metals above hydrogen react with dilute hydrochloric and sulfuric acid to give hydrogen. Metals below hydrogen do not. A metal displaces the ions of any metal below it.": "反応性が高い順に上から並べた反応性系列：マグネシウム、アルミニウム、亜鉛、鉄、ニッケル、スズ、鉛、そして水素、続いて銅、銀、金。上向きの矢印は、酸化されやすく、還元剤として強くなることを示します。水素より上のほとんどの金属は、希塩酸や希硫酸と反応して水素を発生します。水素より下の金属は反応しません。金属は、それより下にある金属のイオンを置換します。",

    // Trends in groups and the activity series > figure label
    "H (hydrogen)": "H（水素）",

    // Trends in groups and the activity series > figure label
    "more easily oxidized: stronger reducing agent": "酸化されやすい：強い還元剤",

    // Trends in groups and the activity series > figure label
    "react with dilute HCl": "希 HCl と",

    // Trends in groups and the activity series > figure label
    "and H₂SO₄, giving H₂": "H₂SO₄ に反応し、H₂ が発生",

    // Trends in groups and the activity series > figure label
    "no reaction with": "反応しない：",

    // Trends in groups and the activity series > figure label
    "dilute acids": "希酸とは",

    // Trends in groups and the activity series > figure label
    "a metal displaces the": "金属は、その下にある",

    // Trends in groups and the activity series > figure label
    "ions of those below it": "金属のイオンを置換する",

    // Trends in groups and the activity series > figcaption
    "<b>Figure.</b> The activity-series subset used on this page. A metal displaces the ions of any metal below it, and only metals above hydrogen give hydrogen with dilute acid. Check the order against your data booklet.": "<b>図：</b>このページで使う反応性系列の一部。金属は、それより下にある金属のイオンを置換します。希酸から水素を発生するのは、水素より上の金属だけです。順番は、データブックレットで確かめましょう。",

    // Trends in groups and the activity series > data booklet note > p
    "The data booklet has an activity series. Use it in exams: you do not need to learn the order. Check the order of any metal you use against your copy of the booklet.": "データブックレットには反応性系列が載っています。試験ではそれを使えばよく、順番を覚える必要はありません。使う金属の順番は、手元のデータブックレットで確かめましょう。",

    // Trends in groups and the activity series > widget > data-title attribute
    "Displacement tester": "置換テスター",

    // Trends in groups and the activity series > widget > figcaption
    "Choose a metal and a solution, or a halogen and a halide solution. Predict first, then check. Show the results grid and count the ticks in each row: that ranking is the activity series.": "金属と溶液、またはハロゲンとハロゲン化物の溶液を選びます。先に予測してから、確かめましょう。結果の一覧表を表示して、各行の✓を数えます。その順位が反応性系列です。",

    // Trends in groups and the activity series > worked example > data-kicker attribute
    "Worked example 4": "例題 4",

    // Trends in groups and the activity series > worked example > h3
    "An activity series from experimental results": "実験結果から反応性系列を導く",

    // Trends in groups and the activity series > worked example > p
    "Three metals were added to solutions of each other’s nitrates. A tick means a deposit formed.": "3 種類の金属を、たがいの硝酸塩の水溶液に入れました。✓は、金属が析出したことを表します。",

    // Trends in groups and the activity series > worked example > table > caption
    "Displacement results": "置換反応の結果",

    // Trends in groups and the activity series > worked example > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "Metal": "金属",

    // Trends in groups and the activity series > worked example > table > th
    "A nitrate": "A の硝酸塩",

    // Trends in groups and the activity series > worked example > table > th
    "B nitrate": "B の硝酸塩",

    // Trends in groups and the activity series > worked example > table > th
    "C nitrate": "C の硝酸塩",

    // Trends in groups and the activity series > worked example > table > td
    "✗ no reaction": "✗ 反応なし",

    // Trends in groups and the activity series > worked example > table > td
    "✓ deposit": "✓ 析出",

    // Trends in groups and the activity series > worked example > p
    "Deduce the order of reactivity.": "反応性の順番を導きなさい。",

    // Trends in groups and the activity series > worked example > data-title attribute
    "Read what each tick means": "✓が何を意味するかを読み取る",

    // Trends in groups and the activity series > worked example > p
    "A deposit forms only if the added metal is more reactive than the metal in the solution.": "金属が析出するのは、加えた金属が、溶液中の金属より反応性が高いときだけです。",

    // Trends in groups and the activity series > worked example > maths line
    "B displaces A and C; A displaces C; C displaces nothing": "B は A と C を置換する；A は C を置換する；C は何も置換しない",

    // Trends in groups and the activity series > worked example > data-title attribute
    "Count the displacements": "置換の数を数える",

    // Trends in groups and the activity series > worked example > data-title attribute
    "Rank": "順位をつける",

    // Trends in groups and the activity series > worked example > p
    "B is the most reactive (the strongest reducing agent) and C the least reactive.": "B が最も反応性が高く（最も強い還元剤）、C が最も反応性が低いことになります。",

    // Trends in groups and the activity series > common mistake > p
    "“Bromine displaces chlorine” is wrong. A halogen can only displace a halogen <em>below</em> it. Also check the solution: an unreactive metal does not displace a reactive one, so copper in zinc sulfate solution shows no change at all.": "「臭素が塩素を置換する」は間違いです。ハロゲンが置換できるのは、それより<em>下</em>にあるハロゲンだけです。溶液も確かめましょう。反応性の低い金属は、反応性の高い金属を置換しません。硫酸亜鉛の水溶液に銅を入れても、何も変化しません。",

    // Trends in groups and the activity series > exam tip (shown in English + translation) > p
    "To explain a trend, use the atom: size (number of shells), distance of the electron from the nucleus, shielding, and so the strength of attraction. Then link it to losing (group 1) or gaining (group 17) electrons.": "傾向を説明するときは、原子について書きます。大きさ（電子殻の数）、電子と原子核との距離、しゃへい、そして引力の強さです。そのうえで、電子を失うこと（1 族）や得ること（17 族）に結びつけます。",

    // Trends in groups and the activity series > not needed for IB > p
    "At SL you predict reactions from the activity series and group position only. Standard electrode potentials, which put numbers on this, are Additional HL.": "SL では、反応性系列と族の位置だけから反応を予測します。これを数値で示す標準電極電位は、HL 追加内容です。",

    // Trends in groups and the activity series > data-title attribute
    "Trends and activity series: quick check": "傾向と反応性系列：確認クイズ",

    // Reactive metals with acids > data-toc attribute
    "Metals and acids": "金属と酸",

    // Reactive metals with acids > h2
    "Reactive metals with acids": "反応性の高い金属と酸",

    // Reactive metals with acids > p
    "Most metals above hydrogen in the activity series (such as magnesium, zinc and iron) react with a dilute acid to give a salt and hydrogen gas. You see fizzing, and the metal slowly dissolves. A few, such as lead, react very slowly because an insoluble layer forms on the surface.": "反応性系列で水素より上にあるほとんどの金属（マグネシウム、亜鉛、鉄など）は、希酸と反応して、塩と水素の気体を生じます。泡が出て、金属がゆっくり溶けていきます。鉛などの一部の金属は、表面に不溶性の層ができるため、非常にゆっくりとしか反応しません。",

    // Reactive metals with acids > p
    "<span class=\"chem\">metal + acid -&gt; salt + hydrogen</span>": "<span class=\"chem\">metal + acid -&gt; salt + hydrogen</span>",

    // Reactive metals with acids > li
    "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>": "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>",

    // Reactive metals with acids > li
    "<span class=\"chem\">Zn(s) + H2SO4(aq) -&gt; ZnSO4(aq) + H2(g)</span>": "<span class=\"chem\">Zn(s) + H2SO4(aq) -&gt; ZnSO4(aq) + H2(g)</span>",

    // Reactive metals with acids > li
    "<span class=\"chem\">Fe(s) + 2HCl(aq) -&gt; FeCl2(aq) + H2(g)</span> (iron(II) chloride forms)": "<span class=\"chem\">Fe(s) + 2HCl(aq) -&gt; FeCl2(aq) + H2(g)</span>（塩化鉄(II)ができる）",

    // Reactive metals with acids > li
    "<span class=\"chem\">2Al(s) + 6HCl(aq) -&gt; 2AlCl3(aq) + 3H2(g)</span>": "<span class=\"chem\">2Al(s) + 6HCl(aq) -&gt; 2AlCl3(aq) + 3H2(g)</span>",

    // Reactive metals with acids > p
    "This is a redox reaction. The metal is oxidized and the hydrogen ions are reduced. The chloride or sulfate ions are spectators, so the ionic equation is shorter:": "これは酸化還元反応です。金属は酸化され、水素イオンは還元されます。塩化物イオンや硫酸イオンは傍観イオンなので、イオン反応式はもっと短くなります。",

    // Reactive metals with acids > p
    "<span class=\"chem\">Mg(s) + 2H+(aq) -&gt; Mg^2+(aq) + H2(g)</span>": "<span class=\"chem\">Mg(s) + 2H+(aq) -&gt; Mg^2+(aq) + H2(g)</span>",

    // Reactive metals with acids > p
    "Metals below hydrogen, such as copper, silver and gold, cannot reduce <span class=\"chem\">H+</span>. They do not react with dilute hydrochloric or sulfuric acid.": "銅、銀、金のように水素より下にある金属は、<span class=\"chem\">H+</span> を還元できません。希塩酸や希硫酸とは反応しません。",

    // Reactive metals with acids > worked example > data-kicker attribute
    "Worked example 5": "例題 5",

    // Reactive metals with acids > worked example > h3
    "Volume of hydrogen from a metal": "金属から発生する水素の体積",

    // Reactive metals with acids > worked example > p
    "1.31 g of zinc reacts completely with excess dilute sulfuric acid. Calculate the volume of hydrogen formed, measured at STP.": "1.31 g の亜鉛が、過剰の希硫酸と完全に反応します。STP で測ったとき、発生する水素の体積を計算しなさい。",

    // Reactive metals with acids > worked example > data-title attribute
    "Write the equation": "反応式を書く",

    // Reactive metals with acids > worked example > maths line
    "<span class=\"chem\">Zn + H2SO4 -&gt; ZnSO4 + H2</span>; 1 mol Zn gives 1 mol <span class=\"chem\">H2</span>": "<span class=\"chem\">Zn + H2SO4 -&gt; ZnSO4 + H2</span>；1 mol の Zn から 1 mol の <span class=\"chem\">H2</span> が生じる",

    // Reactive metals with acids > worked example > data-title attribute
    "Find the amount of zinc": "亜鉛の物質量を求める",

    // Reactive metals with acids > worked example > p
    "Use n = m / M with Ar(Zn) = 65.38 from the data booklet.": "n = m / M を使います。データブックレットから、Ar(Zn) = 65.38 です。",

    // Reactive metals with acids > worked example > data-title attribute
    "Convert to a gas volume": "気体の体積に直す",

    // Reactive metals with acids > worked example > p
    "At STP the molar volume of an ideal gas is 22.7 dm<sup>3</sup> mol<sup>−1</sup>.": "STP での理想気体のモル体積は、22.7 dm<sup>3</sup> mol<sup>−1</sup> です。",

    // Reactive metals with acids > worked example > data-title attribute
    "Round to the data": "与えられたデータの桁数に合わせて丸める",

    // Reactive metals with acids > worked example > p
    "1.31 g has 3 significant figures.": "1.31 g は有効数字 3 桁です。",

    // Reactive metals with acids > worked example > p
    "0.455 dm<sup>3</sup> of hydrogen": "水素 0.455 dm<sup>3</sup>",

    // Reactive metals with acids > try it > data-label attribute
    "Volume of hydrogen": "水素の体積",

    // Reactive metals with acids > try it > p
    "0.729 g of magnesium reacts with excess dilute hydrochloric acid. Calculate the volume of hydrogen produced at STP.": "0.729 g のマグネシウムが、過剰の希塩酸と反応します。STP で発生する水素の体積を計算しなさい。",

    // Reactive metals with acids > try it > li
    "1 mol of Mg gives 1 mol of <span class=\"chem\">H2</span>. Use Ar(Mg) = 24.31.": "1 mol の Mg から 1 mol の <span class=\"chem\">H2</span> が生じます。Ar(Mg) = 24.31 を使います。",

    // Reactive metals with acids > try it > li
    "<i>n</i>(Mg) = 0.729 / 24.31 mol. Multiply by 22.7 dm<sup>3</sup> mol<sup>−1</sup>.": "<i>n</i>(Mg) = 0.729 / 24.31 mol。これに 22.7 dm<sup>3</sup> mol<sup>−1</sup> をかけます。",

    // Reactive metals with acids > common mistake > p
    "Hydrogen is released as <span class=\"chem\">H2</span> molecules, not H atoms. Iron forms iron(II) salts with these acids, not iron(III). And “copper reacts slowly with dilute acid” is wrong: copper does not react with dilute hydrochloric or sulfuric acid at all.": "水素は H 原子ではなく <span class=\"chem\">H2</span> 分子として発生します。鉄はこれらの酸と、鉄(III)ではなく鉄(II)の塩をつくります。また、「銅は希酸とゆっくり反応する」は間違いです。銅は希塩酸や希硫酸とまったく反応しません。",

    // Reactive metals with acids > not needed for IB > p
    "You need equations for reactive metals with dilute hydrochloric and sulfuric acid. Reactions of metals with nitric acid, which do not give hydrogen in the usual way, are not required.": "希塩酸・希硫酸と反応性の高い金属との反応式を書けるようにします。金属と硝酸との反応は、ふつうの形では水素が発生しないので、求められません。",

    // Reactive metals with acids > data-title attribute
    "Metals and acids: quick check": "金属と酸：確認クイズ",

    // Anode, cathode and primary (voltaic) cells > data-toc attribute
    "Electrodes and voltaic cells": "電極とボルタ電池",

    // Anode, cathode and primary (voltaic) cells > h2
    "Anode, cathode and primary (voltaic) cells": "アノード、カソードと一次電池（ボルタ電池）",

    // Anode, cathode and primary (voltaic) cells > p
    "If a reducing agent and an oxidizing agent are kept apart, the electrons have to travel through a wire to get from one to the other. That flow of electrons is an electric current. This is an <dfn data-def=\"A system in which redox reactions take place at two electrodes, connected by an external circuit.\">electrochemical cell</dfn>.": "還元剤と酸化剤をはなしておくと、電子は一方から他方へ、導線の中を通って移動しなければなりません。この電子の流れが電流です。これが<dfn data-def=\"2 つの電極で酸化還元反応が起こり、外部回路でつながれている装置。\">電気化学セル <span class=\"en-term\">(electrochemical cell)</span></dfn>です。",

    // Anode, cathode and primary (voltaic) cells > data-def attribute
    "A system in which redox reactions take place at two electrodes, connected by an external circuit.": "2 つの電極で酸化還元反応が起こり、外部回路でつながれている装置。",

    // Anode, cathode and primary (voltaic) cells > h3
    "Anode and cathode": "アノードとカソード",

    // Anode, cathode and primary (voltaic) cells > p
    "The two electrodes are named by what happens at them, in every kind of cell:": "2 つの電極は、どんな種類の電池でも、そこで起こる変化によって名前がつきます。",

    // Anode, cathode and primary (voltaic) cells > li
    "The <dfn data-def=\"The electrode where oxidation takes place.\">anode</dfn> is where <b>oxidation</b> happens.": "<dfn data-def=\"酸化が起こる電極。\">アノード <span class=\"en-term\">(anode)</span></dfn>は、<b>酸化</b>が起こる電極です。",

    // Anode, cathode and primary (voltaic) cells > data-def attribute
    "The electrode where oxidation takes place.": "酸化が起こる電極。",

    // Anode, cathode and primary (voltaic) cells > li
    "The <dfn data-def=\"The electrode where reduction takes place.\">cathode</dfn> is where <b>reduction</b> happens.": "<dfn data-def=\"還元が起こる電極。\">カソード <span class=\"en-term\">(cathode)</span></dfn>は、<b>還元</b>が起こる電極です。",

    // Anode, cathode and primary (voltaic) cells > data-def attribute
    "The electrode where reduction takes place.": "還元が起こる電極。",

    // Anode, cathode and primary (voltaic) cells > table > caption
    "Electrode signs in the two kinds of cell": "2 種類の電池での電極の符号",

    // Anode, cathode and primary (voltaic) cells > table > th
    // Secondary (rechargeable) cells > table > th
    "Cell": "電池",

    // Anode, cathode and primary (voltaic) cells > table > th
    "Anode": "アノード",

    // Anode, cathode and primary (voltaic) cells > table > th
    "Cathode": "カソード",

    // Anode, cathode and primary (voltaic) cells > table > th
    "Energy change": "エネルギーの変化",

    // Anode, cathode and primary (voltaic) cells > table > th
    "voltaic (primary) cell": "ボルタ電池（一次電池）",

    // Anode, cathode and primary (voltaic) cells > table > td
    "oxidation, negative (−)": "酸化、負（−）",

    // Anode, cathode and primary (voltaic) cells > table > td
    "reduction, positive (+)": "還元、正（+）",

    // Anode, cathode and primary (voltaic) cells > table > td
    "chemical → electrical": "化学エネルギー → 電気エネルギー",

    // Anode, cathode and primary (voltaic) cells > table > th
    "electrolytic cell": "電解槽",

    // Anode, cathode and primary (voltaic) cells > table > td
    "oxidation, positive (+)": "酸化、正（+）",

    // Anode, cathode and primary (voltaic) cells > table > td
    "reduction, negative (−)": "還元、負（−）",

    // Anode, cathode and primary (voltaic) cells > table > td
    "electrical → chemical": "電気エネルギー → 化学エネルギー",

    // Anode, cathode and primary (voltaic) cells > p
    "The signs swap, but the processes do not. In a voltaic cell the anode pushes out the electrons it makes, so it is negative. In an electrolytic cell the power supply pulls electrons out of the anode, so it is connected to the positive terminal.": "符号は入れ替わりますが、起こる過程は変わりません。ボルタ電池では、アノードは自分でつくった電子を送り出すので、負になります。電解槽では、電源がアノードから電子を引き出すので、アノードは電源の正極につなぎます。",

    // Anode, cathode and primary (voltaic) cells > h3
    "A primary (voltaic) cell": "一次電池（ボルタ電池）",

    // Anode, cathode and primary (voltaic) cells > p
    "A <dfn data-def=\"An electrochemical cell that converts energy from a spontaneous redox reaction into electrical energy.\">primary (voltaic) cell</dfn> converts energy from a spontaneous redox reaction into electrical energy. A simple one has two half-cells:": "<dfn data-def=\"自発的な酸化還元反応のエネルギーを電気エネルギーに変える電気化学セル。\">一次電池（ボルタ電池） <span class=\"en-term\">(primary (voltaic) cell)</span></dfn>は、自発的な酸化還元反応のエネルギーを電気エネルギーに変えます。簡単なものは、2 つの半電池でできています。",

    // Anode, cathode and primary (voltaic) cells > data-def attribute
    "An electrochemical cell that converts energy from a spontaneous redox reaction into electrical energy.": "自発的な酸化還元反応のエネルギーを電気エネルギーに変える電気化学セル。",

    // Anode, cathode and primary (voltaic) cells > li
    "Each <b>half-cell</b> is a metal electrode dipping into a solution of its own ions, such as Zn in <span class=\"chem\">Zn^2+(aq)</span>.": "それぞれの<b>半電池</b>は、その金属自身のイオンの溶液に金属の電極を浸したものです。たとえば、<span class=\"chem\">Zn^2+(aq)</span> に浸した Zn です。",

    // Anode, cathode and primary (voltaic) cells > li
    "An <b>external circuit</b> (a wire, often with a voltmeter) joins the two electrodes.": "<b>外部回路</b>（導線で、電圧計をつなぐことが多い）が、2 つの電極をつなぎます。",

    // Anode, cathode and primary (voltaic) cells > li
    "A <dfn data-def=\"A tube or strip of paper containing an ionic solution, such as KNO3(aq), that joins the two half-cells and lets ions move between them.\">salt bridge</dfn> joins the two solutions.": "<dfn data-def=\"KNO3(aq) などのイオンの溶液を含む管または紙片で、2 つの半電池をつなぎ、その間をイオンが移動できるようにするもの。\">塩橋 <span class=\"en-term\">(salt bridge)</span></dfn>が 2 つの溶液をつなぎます。",

    // Anode, cathode and primary (voltaic) cells > data-def attribute
    "A tube or strip of paper containing an ionic solution, such as KNO3(aq), that joins the two half-cells and lets ions move between them.": "KNO3(aq) などのイオンの溶液を含む管または紙片で、2 つの半電池をつなぎ、その間をイオンが移動できるようにするもの。",

    // Anode, cathode and primary (voltaic) cells > p
    "The more reactive metal (higher in the activity series) is oxidized. It is the anode. Its electrons flow through the wire to the other electrode, the cathode, where metal ions are reduced. In the zinc–copper cell:": "反応性の高い金属（反応性系列でより上にある金属）が酸化されます。これがアノードです。その電子は導線を通ってもう一方の電極、つまりカソードへ流れ、そこで金属イオンが還元されます。亜鉛と銅の電池では、次のようになります。",

    // Anode, cathode and primary (voltaic) cells > li
    "anode (−): <span class=\"chem\">Zn(s) -&gt; Zn^2+(aq) + 2e-</span>": "アノード（−）：<span class=\"chem\">Zn(s) -&gt; Zn^2+(aq) + 2e-</span>",

    // Anode, cathode and primary (voltaic) cells > li
    "cathode (+): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>": "カソード（+）：<span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>",

    // Anode, cathode and primary (voltaic) cells > li
    "overall: <span class=\"chem\">Zn(s) + Cu^2+(aq) -&gt; Zn^2+(aq) + Cu(s)</span>": "全体：<span class=\"chem\">Zn(s) + Cu^2+(aq) -&gt; Zn^2+(aq) + Cu(s)</span>",

    // Anode, cathode and primary (voltaic) cells > p
    "As the cell works, positive <span class=\"chem\">Zn^2+</span> ions build up in one beaker and <span class=\"chem\">Cu^2+</span> ions are removed from the other. The salt bridge stops this charge from building up. Its negative ions (for example <span class=\"chem\">NO3-</span>) move towards the anode compartment and its positive ions (<span class=\"chem\">K+</span>) towards the cathode compartment. This completes the circuit and keeps both solutions neutral.": "電池がはたらくと、一方のビーカーには正の <span class=\"chem\">Zn^2+</span> イオンがたまり、もう一方のビーカーからは <span class=\"chem\">Cu^2+</span> イオンが減っていきます。塩橋は、この電荷がたまるのを防ぎます。塩橋の陰イオン（たとえば <span class=\"chem\">NO3-</span>）はアノード側の溶液へ、陽イオン（<span class=\"chem\">K+</span>）はカソード側の溶液へ移動します。こうして回路が完成し、どちらの溶液も電気的に中性に保たれます。",

    // Anode, cathode and primary (voltaic) cells > aria-label attribute
    "A zinc copper voltaic cell. Zinc in zinc ion solution on the left is the anode, negative, where zinc is oxidized and gives electrons. Copper in copper ion solution on the right is the cathode, positive, where copper ions are reduced. Electrons flow through the external wire from zinc to copper, past a voltmeter. A salt bridge joins the solutions: nitrate anions move towards the zinc half-cell and potassium cations towards the copper half-cell.": "亜鉛と銅のボルタ電池。左の亜鉛イオンの溶液に浸した亜鉛がアノードで、負極です。ここで亜鉛が酸化されて電子を出します。右の銅イオンの溶液に浸した銅がカソードで、正極です。ここで銅イオンが還元されます。電子は外部の導線を、電圧計を通って亜鉛から銅へ流れます。塩橋が 2 つの溶液をつなぎ、硝酸イオンの陰イオンは亜鉛の半電池へ、カリウムイオンの陽イオンは銅の半電池へ移動します。",

    // Anode, cathode and primary (voltaic) cells > figure label
    "electrons flow in the wire from Zn to Cu": "電子は導線の中を Zn から Cu へ流れる",

    // Anode, cathode and primary (voltaic) cells > figure label
    "salt bridge": "塩橋",

    // Anode, cathode and primary (voltaic) cells > figure label
    "← NO₃⁻ (anions)": "← NO₃⁻（陰イオン）",

    // Anode, cathode and primary (voltaic) cells > figure label
    "K⁺ (cations) →": "K⁺（陽イオン）→",

    // Anode, cathode and primary (voltaic) cells > figure label
    "zinc anode (−)": "Zn アノード（−）",

    // Anode, cathode and primary (voltaic) cells > figure label
    "copper cathode (+)": "銅のカソード（+）",

    // Anode, cathode and primary (voltaic) cells > figure label
    // Secondary (rechargeable) cells > figure label
    // Electrolytic cells: electrolysis of molten salts > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "oxidation": "酸化",

    // Anode, cathode and primary (voltaic) cells > figure label
    // Secondary (rechargeable) cells > figure label
    // Electrolytic cells: electrolysis of molten salts > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "reduction": "還元",

    // Anode, cathode and primary (voltaic) cells > figcaption
    "<b>Figure.</b> A zinc–copper voltaic cell. The anode is negative, the cathode is positive, electrons go through the wire from anode to cathode, and ions move through the salt bridge to keep each half-cell neutral.": "<b>図：</b>亜鉛と銅のボルタ電池。アノードは負、カソードは正で、電子は導線の中をアノードからカソードへ流れ、イオンは塩橋の中を移動して、どちらの半電池も中性に保ちます。",

    // Anode, cathode and primary (voltaic) cells > widget > data-title attribute
    "Build a voltaic cell": "ボルタ電池をつくる",

    // Anode, cathode and primary (voltaic) cells > widget > figcaption
    "Choose a metal for each half-cell. The more reactive metal becomes the anode. Press Animate electrons to watch them move through the wire: they never enter the salt bridge. The readout gives both half-equations.": "半電池ごとに金属を選びます。反応性の高い金属がアノードになります。「電子を動かす」を押すと、電子が導線の中を移動する様子が見られます。電子は塩橋には入りません。表示欄に、2 つの半反応式が出ます。",

    // Anode, cathode and primary (voltaic) cells > worked example > data-kicker attribute
    "Worked example 6": "例題 6",

    // Anode, cathode and primary (voltaic) cells > worked example > h3
    "Describing a voltaic cell": "ボルタ電池を記述する",

    // Anode, cathode and primary (voltaic) cells > worked example > p
    "A cell is made from an iron electrode in <span class=\"chem\">Fe^2+(aq)</span> and a silver electrode in <span class=\"chem\">Ag+(aq)</span>. Identify the anode, write the half-equations, and state the direction of electron flow.": "<span class=\"chem\">Fe^2+(aq)</span> に浸した鉄の電極と、<span class=\"chem\">Ag+(aq)</span> に浸した銀の電極で電池をつくります。アノードを特定し、半反応式を書き、電子が流れる向きを述べなさい。",

    // Anode, cathode and primary (voltaic) cells > worked example > data-title attribute
    "Find the more reactive metal": "反応性の高い金属を見つける",

    // Anode, cathode and primary (voltaic) cells > worked example > p
    "The more reactive metal is oxidized, so it is the anode.": "反応性の高い金属が酸化されるので、それがアノードです。",

    // Anode, cathode and primary (voltaic) cells > worked example > maths line
    "Fe is above Ag in the activity series: Fe is the anode (−)": "反応性系列で Fe は Ag より上：Fe がアノード（−）",

    // Anode, cathode and primary (voltaic) cells > worked example > data-title attribute
    "Write the half-equations": "半反応式を書く",

    // Anode, cathode and primary (voltaic) cells > worked example > maths line
    "anode: <span class=\"chem\">Fe -&gt; Fe^2+ + 2e-</span>": "アノード：<span class=\"chem\">Fe -&gt; Fe^2+ + 2e-</span>",

    // Anode, cathode and primary (voltaic) cells > worked example > maths line
    "cathode: <span class=\"chem\">Ag+ + e- -&gt; Ag</span>": "カソード：<span class=\"chem\">Ag+ + e- -&gt; Ag</span>",

    // Anode, cathode and primary (voltaic) cells > worked example > data-title attribute
    "Combine them": "2 つを組み合わせる",

    // Anode, cathode and primary (voltaic) cells > worked example > p
    "Two silver ions take the two electrons from one iron atom.": "鉄原子 1 個が出す 2 個の電子を、銀イオン 2 個が受け取ります。",

    // Anode, cathode and primary (voltaic) cells > worked example > data-title attribute
    "State the electron flow": "電子の流れを述べる",

    // Anode, cathode and primary (voltaic) cells > worked example > maths line
    "<b>from Fe to Ag through the external wire</b>": "<b>外部の導線を通って、Fe から Ag へ</b>",

    // Anode, cathode and primary (voltaic) cells > worked example > p
    "Iron is the anode. Electrons flow through the wire from the iron electrode to the silver electrode, where silver is deposited.": "鉄がアノードです。電子は導線を通って、鉄の電極から銀の電極へ流れ、銀の電極で銀が析出します。",

    // Anode, cathode and primary (voltaic) cells > common mistake > p
    "Electrons never flow through the salt bridge or the solutions. Electrons move in the wire; ions move in the solutions and the salt bridge. Also, the cathode is not “always negative”: in a voltaic cell it is positive.": "電子は、塩橋や溶液の中を流れることはありません。電子は導線の中を移動し、イオンは溶液と塩橋の中を移動します。また、カソードが「いつも負」というわけではありません。ボルタ電池では、カソードは正です。",

    // Anode, cathode and primary (voltaic) cells > exam tip (shown in English + translation) > p
    "On a cell diagram, draw the electron arrow along the wire from the anode to the cathode, and label the salt bridge. If asked about ion movement, say which ions move towards which half-cell: anions towards the anode, cations towards the cathode.": "電池の図では、電子の矢印を導線に沿ってアノードからカソードへ描き、塩橋にラベルを付けます。イオンの移動を問われたら、どのイオンがどちらの半電池へ移動するかを書きます。陰イオンはアノードへ、陽イオンはカソードへ移動します。",

    // Anode, cathode and primary (voltaic) cells > not needed for IB > p
    "At SL, cells are qualitative. Cell voltages, standard electrode potentials and the standard hydrogen electrode are Additional HL, on the <a href=\"r3-2h.html\">3.2 Additional HL page</a>.": "SL では、電池は定性的に扱います。電池の電圧、標準電極電位、標準水素電極は HL 追加内容で、<a href=\"r3-2h.html\">3.2 の HL 追加内容のページ</a>にあります。",

    // Anode, cathode and primary (voltaic) cells > data-title attribute
    "Electrodes and voltaic cells: quick check": "電極とボルタ電池：確認クイズ",

    // Secondary (rechargeable) cells > data-toc attribute
    "Secondary cells": "二次電池",

    // Secondary (rechargeable) cells > h2
    "Secondary (rechargeable) cells": "二次電池（充電できる電池）",

    // Secondary (rechargeable) cells > p
    "In a primary cell, the reaction stops when the reactants run out, and the cell is thrown away. In a <dfn data-def=\"A cell whose redox reactions can be reversed by applying electrical energy, so it can be recharged.\">secondary (rechargeable) cell</dfn>, the redox reactions can be reversed by applying electrical energy. The cell is recharged and used again.": "一次電池では、反応物がなくなると反応が止まり、電池は捨てられます。<dfn data-def=\"電気エネルギーを加えて酸化還元反応を逆向きにでき、充電できる電池。\">二次電池（充電できる電池） <span class=\"en-term\">(secondary (rechargeable) cell)</span></dfn>では、電気エネルギーを加えることで酸化還元反応を逆向きにできます。電池は充電され、また使えます。",

    // Secondary (rechargeable) cells > data-def attribute
    "A cell whose redox reactions can be reversed by applying electrical energy, so it can be recharged.": "電気エネルギーを加えて酸化還元反応を逆向きにでき、充電できる電池。",

    // Secondary (rechargeable) cells > li
    "<b>Discharging</b>: the cell is a voltaic cell. A spontaneous reaction converts chemical energy into electrical energy.": "<b>放電</b>：電池はボルタ電池としてはたらきます。自発的な反応が、化学エネルギーを電気エネルギーに変えます。",

    // Secondary (rechargeable) cells > li
    "<b>Charging</b>: an external power supply forces the reverse, non-spontaneous reaction. The cell works as an electrolytic cell and stores electrical energy as chemical energy.": "<b>充電</b>：外部の電源が、逆向きの、自発的でない反応を起こさせます。電池は電解槽としてはたらき、電気エネルギーを化学エネルギーとしてたくわえます。",

    // Secondary (rechargeable) cells > p
    "So to get the charging reactions, reverse each discharge reaction. The electrode that was oxidized is now reduced, so the anode and cathode swap roles.": "そのため、充電時の反応を得るには、放電時の反応をそれぞれ逆にします。酸化されていた電極が今度は還元されるので、アノードとカソードの役割が入れ替わります。",

    // Secondary (rechargeable) cells > h3
    "An example: the lead–acid battery": "例：鉛蓄電池",

    // Secondary (rechargeable) cells > p
    "Car batteries contain lead and lead(IV) oxide plates in sulfuric acid. During discharge:": "自動車のバッテリーには、硫酸の中に鉛と酸化鉛(IV)の板が入っています。放電時の反応は次のとおりです。",

    // Secondary (rechargeable) cells > li
    "at the lead plate (anode): <span class=\"chem\">Pb(s) + SO4^2-(aq) -&gt; PbSO4(s) + 2e-</span>": "鉛の板（アノード）：<span class=\"chem\">Pb(s) + SO4^2-(aq) -&gt; PbSO4(s) + 2e-</span>",

    // Secondary (rechargeable) cells > li
    "at the lead(IV) oxide plate (cathode): <span class=\"chem\">PbO2(s) + 4H+(aq) + SO4^2-(aq) + 2e- -&gt; PbSO4(s) + 2H2O(l)</span>": "酸化鉛(IV)の板（カソード）：<span class=\"chem\">PbO2(s) + 4H+(aq) + SO4^2-(aq) + 2e- -&gt; PbSO4(s) + 2H2O(l)</span>",

    // Secondary (rechargeable) cells > aria-label attribute
    "Two panels for a rechargeable lead acid cell. Discharging, left: the cell is a voltaic cell driving a lamp. The lead plate is the anode, negative, where lead is oxidized; the lead oxide plate is the cathode, positive, where it is reduced. Electrons flow through the wire from lead to the lamp to lead oxide. Charging, right: a power supply drives the reaction backwards. The lead plate becomes the cathode, still joined to the negative terminal, where reduction happens; the lead oxide plate becomes the anode, positive, where oxidation happens. Electrons now flow from the lead oxide plate through the supply to the lead plate.": "充電できる鉛蓄電池の 2 つの図。左は放電中で、電池はボルタ電池として豆電球を点灯させています。鉛の板はアノードで負極、ここで鉛が酸化されます。酸化鉛の板はカソードで正極、ここで還元されます。電子は導線の中を、鉛から豆電球、酸化鉛へと流れます。右は充電中で、電源が反応を逆向きに進めます。鉛の板は、負極につないだままカソードになり、ここで還元が起こります。酸化鉛の板は正極でアノードになり、ここで酸化が起こります。電子は、酸化鉛の板から電源を通って鉛の板へ流れます。",

    // Secondary (rechargeable) cells > figure label
    "discharging (voltaic cell)": "放電（ボルタ電池）",

    // Secondary (rechargeable) cells > figure label
    "lamp": "豆電球",

    // Secondary (rechargeable) cells > figure label
    "charging (electrolytic cell)": "充電（電解槽）",

    // Secondary (rechargeable) cells > figure label
    "supply": "電源",

    // Secondary (rechargeable) cells > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "anode (−)": "アノード（−）",

    // Secondary (rechargeable) cells > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "cathode (+)": "カソード（+）",

    // Secondary (rechargeable) cells > figure label
    // Electrolytic cells: electrolysis of molten salts > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "cathode (−)": "カソード（−）",

    // Secondary (rechargeable) cells > figure label
    // Electrolytic cells: electrolysis of molten salts > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "anode (+)": "アノード（+）",

    // Secondary (rechargeable) cells > figure label
    "charging reverses each electrode reaction, so the anode and cathode swap roles": "充電では各電極の反応が逆になり、アノードとカソードが入れ替わる",

    // Secondary (rechargeable) cells > figcaption
    "<b>Figure.</b> A lead–acid cell on discharge (voltaic, left) and on charge (electrolytic, right). The same plate keeps its terminal connection, but its role as anode or cathode swaps.": "<b>図：</b>放電中（ボルタ電池、左）と充電中（電解槽、右）の鉛蓄電池。同じ板が同じ端子につながったままですが、アノードとカソードの役割が入れ替わります。",

    // Secondary (rechargeable) cells > p
    "Other secondary cells, such as the lithium-ion cells in phones and electric cars, follow the same idea. In the exam the electrode equations are given to you.": "スマートフォンや電気自動車のリチウムイオン電池など、ほかの二次電池も、同じ考え方でできています。試験では、電極の反応式は与えられます。",

    // Secondary (rechargeable) cells > worked example > data-kicker attribute
    "Worked example 7": "例題 7",

    // Secondary (rechargeable) cells > worked example > h3
    "From discharge to charge": "放電から充電へ",

    // Secondary (rechargeable) cells > worked example > p
    "Using the lead–acid equations above, deduce the reaction at the lead(IV) oxide plate during charging, and state whether that plate is then the anode or the cathode.": "上の鉛蓄電池の反応式を使って、充電時に酸化鉛(IV)の板で起こる反応を導き、その板がアノードとカソードのどちらになるかを述べなさい。",

    // Secondary (rechargeable) cells > worked example > data-title attribute
    "Reverse the discharge equation": "放電時の反応式を逆にする",

    // Secondary (rechargeable) cells > worked example > p
    "Charging runs each electrode reaction backwards.": "充電では、各電極の反応が逆向きに進みます。",

    // Secondary (rechargeable) cells > worked example > data-title attribute
    "Name the process": "過程の名前を答える",

    // Secondary (rechargeable) cells > worked example > p
    "Electrons now appear on the right: they are lost.": "電子が右辺に出てきました。電子は失われます。",

    // Secondary (rechargeable) cells > worked example > maths line
    "oxidation: Pb goes from +2 to +4": "酸化：Pb は +2 から +4 になる",

    // Secondary (rechargeable) cells > worked example > data-title attribute
    "Name the electrode": "電極の名前を答える",

    // Secondary (rechargeable) cells > worked example > maths line
    "oxidation happens at the <b>anode</b>": "酸化が起こるのは<b>アノード</b>",

    // Secondary (rechargeable) cells > worked example > p
    "During charging, <span class=\"chem\">PbSO4 + 2H2O -&gt; PbO2 + 4H+ + SO4^2- + 2e-</span> at the lead(IV) oxide plate, which is now the anode.": "充電中、酸化鉛(IV)の板では <span class=\"chem\">PbSO4 + 2H2O -&gt; PbO2 + 4H+ + SO4^2- + 2e-</span> が起こり、この板はアノードになります。",

    // Secondary (rechargeable) cells > h3
    "Comparing cells": "電池を比べる",

    // Secondary (rechargeable) cells > p
    "A <b>fuel cell</b> is a third kind: it is supplied with a fuel (such as hydrogen) and oxygen continuously, and runs as long as they are supplied.": "<b>燃料電池</b>は 3 つ目の種類です。燃料（水素など）と酸素をつねに供給して、供給しているかぎり、はたらき続けます。",

    // Secondary (rechargeable) cells > table > caption
    "Primary, secondary and fuel cells": "一次電池、二次電池、燃料電池",

    // Secondary (rechargeable) cells > table > th
    "Advantages": "長所",

    // Secondary (rechargeable) cells > table > th
    "Disadvantages": "短所",

    // Secondary (rechargeable) cells > table > th
    "primary": "一次電池",

    // Secondary (rechargeable) cells > table > td
    "cheap to buy; light; long shelf life; ready to use": "買うときに安い。軽い。長もちする。すぐ使える",

    // Secondary (rechargeable) cells > table > td
    "used once, then thrown away; more waste; some contain toxic metals": "1 回使うと捨てる。廃棄物が多い。有毒な金属を含むものがある",

    // Secondary (rechargeable) cells > table > th
    "secondary": "二次電池",

    // Secondary (rechargeable) cells > table > td
    "recharged many times; lower cost over its life; less waste": "何度も充電できる。使い続けたときの費用が低い。廃棄物が少ない",

    // Secondary (rechargeable) cells > table > td
    "more expensive to buy; slow to recharge; capacity falls with use; some contain toxic or scarce metals (lead, cobalt)": "買うときに高い。充電に時間がかかる。使うと容量が減る。有毒または希少な金属（鉛、コバルト）を含むものがある",

    // Secondary (rechargeable) cells > table > th
    "fuel cell": "燃料電池",

    // Secondary (rechargeable) cells > table > td
    "runs as long as fuel is supplied; quick to refuel; a hydrogen cell only produces water": "燃料を供給するかぎりはたらく。燃料の補給が速い。水素の電池は水しか出さない",

    // Secondary (rechargeable) cells > table > td
    "hydrogen is hard to store and transport; most hydrogen is made from fossil fuels; expensive catalysts": "水素は貯蔵や輸送が難しい。水素の多くは化石燃料からつくられる。触媒が高価",

    // Secondary (rechargeable) cells > exam tip (shown in English + translation) > p
    "“Deduce the charging reaction” means reverse the given discharge equation exactly, including state symbols. For “discuss”, give advantages <em>and</em> disadvantages, and compare the cells directly.": "「充電時の反応を導きなさい」は、与えられた放電時の反応式を、状態記号も含めて、そのまま逆にするという意味です。「論じなさい (discuss)」では、長所<em>と</em>短所の両方を書き、電池どうしを直接比べます。",

    // Secondary (rechargeable) cells > not needed for IB > p
    "You do not need to memorize the equations of any named battery; they are given. Fuel cell electrode equations belong to Reactivity 1.3. Here fuel cells appear only in the comparison.": "名前のついた電池の反応式を暗記する必要はありません。反応式は与えられます。燃料電池の電極の反応式は Reactivity 1.3 の内容です。ここでは、燃料電池は比較のところにしか出てきません。",

    // Secondary (rechargeable) cells > data-title attribute
    "Secondary cells: quick check": "二次電池：確認クイズ",

    // Electrolytic cells: electrolysis of molten salts > data-toc attribute
    "Electrolysis of molten salts": "融解塩の電気分解",

    // Electrolytic cells: electrolysis of molten salts > h2
    "Electrolytic cells: electrolysis of molten salts": "電解槽：融解塩の電気分解",

    // Electrolytic cells: electrolysis of molten salts > p
    "An <dfn data-def=\"An electrochemical cell that uses electrical energy to bring about a non-spontaneous redox reaction.\">electrolytic cell</dfn> does the opposite of a voltaic cell. It converts electrical energy into chemical energy, to bring about a redox reaction that would not happen by itself. Breaking down a compound this way is <dfn data-def=\"The decomposition of a compound, molten or in solution, by passing an electric current through it.\">electrolysis</dfn>.": "<dfn data-def=\"電気エネルギーを使って、自発的でない酸化還元反応を起こす電気化学セル。\">電解槽 <span class=\"en-term\">(electrolytic cell)</span></dfn>は、ボルタ電池と逆のはたらきをします。電気エネルギーを化学エネルギーに変え、ひとりでには起こらない酸化還元反応を起こします。化合物をこのように分解することが<dfn data-def=\"融解した化合物または溶液に電流を流して、化合物を分解すること。\">電気分解 <span class=\"en-term\">(electrolysis)</span></dfn>です。",

    // Electrolytic cells: electrolysis of molten salts > data-def attribute
    "An electrochemical cell that uses electrical energy to bring about a non-spontaneous redox reaction.": "電気エネルギーを使って、自発的でない酸化還元反応を起こす電気化学セル。",

    // Electrolytic cells: electrolysis of molten salts > data-def attribute
    "The decomposition of a compound, molten or in solution, by passing an electric current through it.": "融解した化合物または溶液に電流を流して、化合物を分解すること。",

    // Electrolytic cells: electrolysis of molten salts > p
    "The cell needs a direct current power supply, two inert electrodes (usually graphite) and an <dfn data-def=\"A molten ionic compound or a solution that conducts electricity because it contains mobile ions.\">electrolyte</dfn>. Here the electrolyte is a molten ionic compound.": "この装置には、直流電源、2 つの不活性電極（ふつうは黒鉛）、そして<dfn data-def=\"移動できるイオンを含むため電気を通す、融解したイオン化合物または溶液。\">電解質 <span class=\"en-term\">(electrolyte)</span></dfn>が必要です。ここでの電解質は、融解したイオン化合物です。",

    // Electrolytic cells: electrolysis of molten salts > data-def attribute
    "A molten ionic compound or a solution that conducts electricity because it contains mobile ions.": "移動できるイオンを含むため電気を通す、融解したイオン化合物または溶液。",

    // Electrolytic cells: electrolysis of molten salts > aria-label attribute
    "An electrolytic cell for molten sodium chloride. The negative terminal of the d.c. supply is joined to the cathode on the left, where sodium ions move, gain electrons and form sodium: reduction. The positive terminal is joined to the anode on the right, where chloride ions move, lose electrons and form chlorine: oxidation. Electrons flow in the wires, and ions move in the melt.": "融解した塩化ナトリウムの電解槽。直流電源の負極は左のカソードにつながれ、ここでナトリウムイオンが移動して電子を得て、ナトリウムになります（還元）。正極は右のアノードにつながれ、ここで塩化物イオンが移動して電子を失い、塩素になります（酸化）。導線の中では電子が流れ、融解した塩の中ではイオンが移動します。",

    // Electrolytic cells: electrolysis of molten salts > figure label
    "d.c. supply": "直流電源",

    // Electrolytic cells: electrolysis of molten salts > figure label
    "molten NaCl": "融解した NaCl",

    // Electrolytic cells: electrolysis of molten salts > figcaption
    "<b>Figure.</b> An electrolytic cell for molten sodium chloride. The cathode is negative and the anode is positive, the opposite of a voltaic cell, but reduction is still at the cathode and oxidation at the anode.": "<b>図：</b>融解した塩化ナトリウムの電解槽。カソードが負、アノードが正で、ボルタ電池とは逆ですが、還元はカソード、酸化はアノードで起こることは同じです。",

    // Electrolytic cells: electrolysis of molten salts > h3
    // widget string (assets/js/widgets-r3-2.js)
    "How the current flows": "電流が流れるしくみ",

    // Electrolytic cells: electrolysis of molten salts > li
    "In the wires, the current is carried by <b>electrons</b>.": "導線の中では、電流を運ぶのは<b>電子</b>です。",

    // Electrolytic cells: electrolysis of molten salts > li
    "In the molten salt, the current is carried by <b>moving ions</b>. Positive ions (cations) move to the cathode (−); negative ions (anions) move to the anode (+).": "融解した塩の中では、電流を運ぶのは<b>移動するイオン</b>です。陽イオンはカソード（−）へ、陰イオンはアノード（+）へ移動します。",

    // Electrolytic cells: electrolysis of molten salts > li
    "At the electrodes, electrons are transferred: cations gain electrons at the cathode and anions lose electrons at the anode.": "電極では電子の受け渡しが起こります。陽イオンはカソードで電子を得て、陰イオンはアノードで電子を失います。",

    // Electrolytic cells: electrolysis of molten salts > p
    "A solid ionic compound does not conduct: its ions are held in fixed positions in the lattice. Once it melts, the ions can move.": "固体のイオン化合物は電気を通しません。イオンが結晶格子の決まった位置に固定されているからです。融解すると、イオンが動けるようになります。",

    // Electrolytic cells: electrolysis of molten salts > h3
    "Products of a molten binary salt": "融解した二元の塩の生成物",

    // Electrolytic cells: electrolysis of molten salts > p
    "A molten salt contains only its own two ions, so the products are always the two elements: the <b>metal at the cathode</b> and the <b>non-metal at the anode</b>. For molten sodium chloride:": "融解した塩には、その塩自身の 2 種類のイオンしかありません。そのため、生成物はつねに 2 つの元素です。<b>カソードに金属</b>、<b>アノードに非金属</b>が生じます。融解した塩化ナトリウムでは、次のようになります。",

    // Electrolytic cells: electrolysis of molten salts > li
    "cathode (−): <span class=\"chem\">Na+ + e- -&gt; Na(l)</span> (reduction)": "カソード（−）：<span class=\"chem\">Na+ + e- -&gt; Na(l)</span>（還元）",

    // Electrolytic cells: electrolysis of molten salts > li
    "anode (+): <span class=\"chem\">2Cl- -&gt; Cl2(g) + 2e-</span> (oxidation)": "アノード（+）：<span class=\"chem\">2Cl- -&gt; Cl2(g) + 2e-</span>（酸化）",

    // Electrolytic cells: electrolysis of molten salts > li
    "overall: <span class=\"chem\">2NaCl(l) -&gt; 2Na(l) + Cl2(g)</span>": "全体：<span class=\"chem\">2NaCl(l) -&gt; 2Na(l) + Cl2(g)</span>",

    // Electrolytic cells: electrolysis of molten salts > widget > data-title attribute
    "Electrolysis of a molten salt": "融解塩の電気分解",

    // Electrolytic cells: electrolysis of molten salts > widget > figcaption
    "Choose a salt. Switch between solid and molten: only the melt conducts. Press Move the ions to see cations drift to the cathode and anions to the anode. The readout gives both half-equations.": "塩を選びます。固体と融解した状態を切りかえてみましょう。電気を通すのは融解した状態だけです。「イオンを動かす」を押すと、陽イオンがカソードへ、陰イオンがアノードへ動く様子が見られます。表示欄に、2 つの半反応式が出ます。",

    // Electrolytic cells: electrolysis of molten salts > worked example > data-kicker attribute
    "Worked example 8": "例題 8",

    // Electrolytic cells: electrolysis of molten salts > worked example > h3
    "Molten magnesium chloride": "融解した塩化マグネシウム",

    // Electrolytic cells: electrolysis of molten salts > worked example > p
    "Molten magnesium chloride is electrolysed with graphite electrodes. Deduce the product at each electrode and write the half-equations.": "融解した塩化マグネシウムを、黒鉛の電極で電気分解します。各電極での生成物を導き、半反応式を書きなさい。",

    // Electrolytic cells: electrolysis of molten salts > worked example > data-title attribute
    "List the ions": "イオンを書き出す",

    // Electrolytic cells: electrolysis of molten salts > worked example > maths line
    "<span class=\"chem\">MgCl2(l)</span> contains <span class=\"chem\">Mg^2+</span> and <span class=\"chem\">Cl-</span>": "<span class=\"chem\">MgCl2(l)</span> には <span class=\"chem\">Mg^2+</span> と <span class=\"chem\">Cl-</span> が含まれる",

    // Electrolytic cells: electrolysis of molten salts > worked example > data-title attribute
    "Cathode (−): the cation is reduced": "カソード（−）：陽イオンが還元される",

    // Electrolytic cells: electrolysis of molten salts > worked example > data-title attribute
    "Anode (+): the anion is oxidized": "アノード（+）：陰イオンが酸化される",

    // Electrolytic cells: electrolysis of molten salts > worked example > p
    "Chlorine is diatomic, so two chloride ions are needed.": "塩素は二原子分子なので、塩化物イオンが 2 個必要です。",

    // Electrolytic cells: electrolysis of molten salts > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-2.js)
    "Overall": "全体",

    // Electrolytic cells: electrolysis of molten salts > worked example > p
    "Magnesium forms at the cathode and chlorine gas at the anode.": "カソードにマグネシウムが、アノードに塩素の気体が生じます。",

    // Electrolytic cells: electrolysis of molten salts > common mistake > p
    "“Electrons flow through the molten electrolyte” is wrong: ions move in the melt. And do not carry the voltaic signs across: in electrolysis the anode is <em>positive</em>.": "「電子が融解した電解質の中を流れる」は間違いです。融解した塩の中を移動するのはイオンです。また、ボルタ電池の符号をそのまま持ちこまないようにしましょう。電気分解では、アノードは<em>正</em>です。",

    // Electrolytic cells: electrolysis of molten salts > exam tip (shown in English + translation) > p
    "To explain conduction, say “the ions are free to move” in the melt (or “mobile ions”), not “free electrons”. For products, name the element and its electrode, and write the half-equation with the right number of electrons.": "伝導を説明するときは、融解した状態で「イオンが自由に動ける」（または「移動できるイオン」）と書き、「自由電子」とは書きません。生成物は、元素の名前と電極を書き、正しい数の電子を入れた半反応式を書きます。",

    // Electrolytic cells: electrolysis of molten salts > not needed for IB > p
    "At SL, electrolysis means molten salts only. Electrolysis of aqueous solutions (where water can react) and electroplating are Additional HL. Calculations with charge and current (Faraday’s laws) are not in this course.": "SL では、電気分解は融解塩だけです。水溶液の電気分解（水も反応しうる）と電気めっきは、HL 追加内容です。電気量と電流を使う計算（ファラデーの法則）は、このコースには含まれません。",

    // Electrolytic cells: electrolysis of molten salts > data-title attribute
    "Electrolysis: quick check": "電気分解：確認クイズ",

    // Oxidation of alcohols > data-toc attribute
    // Oxidation of alcohols > h2
    "Oxidation of alcohols": "アルコールの酸化",

    // Oxidation of alcohols > p
    "Organic molecules can be oxidized too. Here the oxygen and hydrogen descriptions are the easiest: oxidation adds oxygen or removes hydrogen. In equations the oxidizing agent is written as <b>[O]</b>.": "有機化合物も酸化されます。ここでは、酸素と水素による説明がいちばんわかりやすく、酸化は酸素を加えること、または水素を取り除くことです。反応式では、酸化剤を <b>[O]</b> と書きます。",

    // Oxidation of alcohols > p
    "A common oxidizing agent is acidified potassium dichromate(VI). When it oxidizes something, the orange <span class=\"chem\">Cr2O7^2-</span> ion is reduced to green <span class=\"chem\">Cr^3+</span>. Acidified potassium manganate(VII) also works.": "よく使われる酸化剤は、酸性にした二クロム酸カリウム(VI)です。これが何かを酸化すると、橙色の <span class=\"chem\">Cr2O7^2-</span> イオンが還元されて、緑色の <span class=\"chem\">Cr^3+</span> になります。酸性にしたマンガン(VII)酸カリウムも使えます。",

    // Oxidation of alcohols > h3
    "What happens depends on the class of alcohol": "どうなるかは、アルコールの級によって決まります",

    // Oxidation of alcohols > p
    "propan-1-ol, a primary alcohol: the C–OH carbon is bonded to one other carbon": "propan-1-ol、第一級アルコール：C–OH の炭素が、ほかの炭素 1 個と結合している",

    // Oxidation of alcohols > p
    "propan-2-ol, a secondary alcohol: bonded to two carbons": "propan-2-ol、第二級アルコール：炭素 2 個と結合している",

    // Oxidation of alcohols > p
    "2-methylpropan-2-ol, a tertiary alcohol: bonded to three carbons": "2-methylpropan-2-ol、第三級アルコール：炭素 3 個と結合している",

    // Oxidation of alcohols > figcaption
    "Primary, secondary and tertiary alcohols (Structure 3.2). Only primary and secondary alcohols are oxidized here, because only they have a hydrogen atom on the C–OH carbon.": "第一級・第二級・第三級アルコール（Structure 3.2）。ここで酸化されるのは第一級と第二級だけです。C–OH の炭素に水素原子があるのは、この 2 つだけだからです。",

    // Oxidation of alcohols > li
    "A <b>primary alcohol</b> is oxidized in two steps: first to an <b>aldehyde</b>, then to a <b>carboxylic acid</b>.": "<b>第一級アルコール</b>は 2 段階で酸化されます。まず<b>アルデヒド</b>に、次に<b>カルボン酸</b>になります。",

    // Oxidation of alcohols > li
    "A <b>secondary alcohol</b> is oxidized to a <b>ketone</b>. A ketone is not oxidized further.": "<b>第二級アルコール</b>は<b>ケトン</b>に酸化されます。ケトンはそれ以上酸化されません。",

    // Oxidation of alcohols > li
    "A <b>tertiary alcohol</b> is not oxidized under these conditions. The dichromate stays orange.": "<b>第三級アルコール</b>は、この条件では酸化されません。二クロム酸イオンは橙色のままです。",

    // Oxidation of alcohols > aria-label attribute
    "A map of alcohol oxidation. A primary alcohol is oxidized to an aldehyde by acidified dichromate with distillation, and the aldehyde is oxidized on to a carboxylic acid by heating under reflux. A secondary alcohol is oxidized to a ketone, which is not oxidized further. A tertiary alcohol does not react, because there is no hydrogen on the carbon bearing the OH, and the dichromate stays orange. Dashed arrows going backwards show reduction with H back to the alcohol or aldehyde.": "アルコールの酸化の流れ図。第一級アルコールは、酸性にした二クロム酸塩と蒸留によってアルデヒドに酸化され、アルデヒドは還流しながら加熱することでカルボン酸にまで酸化されます。第二級アルコールはケトンに酸化され、ケトンはそれ以上酸化されません。第三級アルコールは、OH のついた炭素に水素がないので反応せず、二クロム酸イオンは橙色のままです。逆向きの点線の矢印は、H による還元で、アルコールまたはアルデヒドにもどることを示します。",

    // Oxidation of alcohols > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "primary alcohol": "第一級アルコール",

    // Oxidation of alcohols > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "aldehyde": "アルデヒド",

    // Oxidation of alcohols > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "carboxylic acid": "カルボン酸",

    // Oxidation of alcohols > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "secondary alcohol": "第二級アルコール",

    // Oxidation of alcohols > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "ketone": "ケトン",

    // Oxidation of alcohols > figure label
    "not oxidized": "酸化されない",

    // Oxidation of alcohols > figure label
    "any further": "それ以上",

    // Oxidation of alcohols > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "tertiary alcohol": "第三級アルコール",

    // Oxidation of alcohols > figure label
    // Oxidation of alcohols > table > td
    // widget string (assets/js/widgets-r3-2.js)
    "no reaction": "反応しない",

    // Oxidation of alcohols > figure label
    "no H on the C–OH carbon,": "C–OH の炭素に H がない",

    // Oxidation of alcohols > figure label
    "so the dichromate stays orange": "ので二クロム酸イオンは橙色のまま",

    // Oxidation of alcohols > figure label
    "acidified dichromate(VI): orange Cr₂O₇²⁻ turns green (Cr³⁺) when oxidation happens": "酸性にした二クロム酸(VI)：橙色の Cr₂O₇²⁻ は、酸化が起こると緑色（Cr³⁺）になる",

    // Oxidation of alcohols > figure label
    "solid arrow: oxidation with [O]. dashed arrow: reduction with [H]": "実線の矢印：[O] による酸化。点線の矢印：[H] による還元",

    // Oxidation of alcohols > figcaption
    "<b>Figure.</b> Oxidation of alcohols with acidified dichromate(VI), and the reverse reduction with [H]. Only primary and secondary alcohols react.": "<b>図：</b>酸性にした二クロム酸(VI)によるアルコールの酸化と、[H] による逆向きの還元。反応するのは第一級と第二級のアルコールだけです。",

    // Oxidation of alcohols > h3
    "Distillation or reflux?": "蒸留か、還流か",

    // Oxidation of alcohols > p
    "An aldehyde has a lower boiling point than the alcohol it came from, because it cannot hydrogen-bond with itself. You can use that:": "アルデヒドは、自分どうしで水素結合をつくれないので、もとのアルコールより沸点が低くなります。これを利用できます。",

    // Oxidation of alcohols > li
    "<b>Distillation</b>: heat gently and distil the aldehyde off as soon as it forms. It leaves the flask before it can be oxidized further, so you collect the <b>aldehyde</b>.": "<b>蒸留</b>：おだやかに加熱し、アルデヒドができたらすぐに蒸留して取り出します。アルデヒドは、それ以上酸化される前にフラスコから出ていくので、<b>アルデヒド</b>が集まります。",

    // Oxidation of alcohols > li
    "<b>Reflux</b>: heat with a vertical condenser, so vapour condenses and runs back into the flask. Everything stays in contact with the oxidizing agent, so the aldehyde is oxidized on to the <b>carboxylic acid</b>.": "<b>還流</b>：垂直に立てた冷却器をつけて加熱します。蒸気は冷やされて液体になり、フラスコにもどります。すべてが酸化剤と接したままなので、アルデヒドはさらに酸化されて<b>カルボン酸</b>になります。",

    // Oxidation of alcohols > aria-label attribute
    "Two sets of apparatus. Left, heating under reflux: a flask with a vertical condenser above it, cold water in at the bottom and out at the top, so vapour condenses and runs back into the flask and a primary alcohol is oxidized all the way to the carboxylic acid. Right, distillation: a flask with a sloping condenser leading to a receiver, so the aldehyde boils off as it forms and is collected before it can be oxidized further.": "2 つの装置。左は還流加熱で、フラスコの上に垂直の冷却器があり、冷水は下から入って上から出ます。蒸気は冷えてフラスコにもどり、第一級アルコールはカルボン酸まで完全に酸化されます。右は蒸留で、フラスコから斜めの冷却器が受け器へつながっています。アルデヒドは、できるとすぐに沸騰して出ていき、それ以上酸化される前に集められます。",

    // Oxidation of alcohols > figure label
    "heat under reflux": "還流加熱",

    // Oxidation of alcohols > figure label
    "distillation": "蒸留",

    // Oxidation of alcohols > figure label
    "water in": "冷水が入る",

    // Oxidation of alcohols > figure label
    "water out": "冷水が出る",

    // Oxidation of alcohols > figure label
    // Oxidation of alcohols > table > td
    // widget string (assets/js/widgets-r3-2.js)
    "heat": "加熱",

    // Oxidation of alcohols > figure label
    "vapour condenses": "蒸気が冷える",

    // Oxidation of alcohols > figure label
    "and runs back": "フラスコにもどる",

    // Oxidation of alcohols > figure label
    "everything stays in the flask:": "すべてフラスコの中に残る：",

    // Oxidation of alcohols > figure label
    "a primary alcohol goes on": "第一級アルコールは先へ進み",

    // Oxidation of alcohols > figure label
    "to the carboxylic acid": "カルボン酸になる",

    // Oxidation of alcohols > figure label
    // widget string (assets/js/widgets-r3-2.js)
    "condenser": "冷却器",

    // Oxidation of alcohols > figure label
    "receiver": "受け器",

    // Oxidation of alcohols > figure label
    "collects the aldehyde": "アルデヒドが集まる",

    // Oxidation of alcohols > figure label
    "heat gently": "おだやかに加熱",

    // Oxidation of alcohols > figure label
    "the aldehyde boils off as it forms,": "アルデヒドは、できるとすぐ沸騰して出ていく。",

    // Oxidation of alcohols > figure label
    "before it can be oxidized further": "それ以上酸化される前に。",

    // Oxidation of alcohols > figcaption
    "<b>Figure.</b> Reflux keeps everything in the flask, so a primary alcohol is oxidized to the acid. Distillation removes the aldehyde as it forms.": "<b>図：</b>還流ではすべてがフラスコの中に残るので、第一級アルコールは酸にまで酸化されます。蒸留では、アルデヒドができたそばから取り除かれます。",

    // Oxidation of alcohols > table > caption
    "Oxidation of alcohols with acidified dichromate(VI)": "酸性にした二クロム酸(VI)によるアルコールの酸化",

    // Oxidation of alcohols > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "Alcohol": "アルコール",

    // Oxidation of alcohols > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "Conditions": "条件",

    // Oxidation of alcohols > table > th
    // Reduction of carboxylic acids, aldehydes and ketones > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "Equation": "反応式",

    // Oxidation of alcohols > table > th
    // Reduction of carboxylic acids, aldehydes and ketones > table > td
    "ethanol (primary)": "ethanol（第一級）",

    // Oxidation of alcohols > table > td
    "distil off the product": "生成物を蒸留で取り出す",

    // Oxidation of alcohols > table > td
    "<span class=\"chem\">CH3CH2OH + [O] -&gt; CH3CHO + H2O</span>": "<span class=\"chem\">CH3CH2OH + [O] -&gt; CH3CHO + H2O</span>",

    // Oxidation of alcohols > table > td
    "reflux": "還流",

    // Oxidation of alcohols > table > td
    "<span class=\"chem\">CH3CH2OH + 2[O] -&gt; CH3COOH + H2O</span>": "<span class=\"chem\">CH3CH2OH + 2[O] -&gt; CH3COOH + H2O</span>",

    // Oxidation of alcohols > table > th
    // Reduction of carboxylic acids, aldehydes and ketones > table > td
    "propan-2-ol (secondary)": "propan-2-ol（第二級）",

    // Oxidation of alcohols > table > td
    "heat (either)": "加熱（どちらの方法でもよい）",

    // Oxidation of alcohols > table > td
    "<span class=\"chem\">CH3CH(OH)CH3 + [O] -&gt; CH3COCH3 + H2O</span>": "<span class=\"chem\">CH3CH(OH)CH3 + [O] -&gt; CH3COCH3 + H2O</span>",

    // Oxidation of alcohols > table > th
    "2-methylpropan-2-ol (tertiary)": "2-methylpropan-2-ol（第三級）",

    // Oxidation of alcohols > widget > data-title attribute
    "Organic redox explorer": "有機化合物の酸化還元を調べよう",

    // Oxidation of alcohols > widget > figcaption
    "Oxidize: choose an alcohol and switch between distillation and reflux. Reduce: follow a carboxylic acid, aldehyde or ketone back to an alcohol. Hydrogenate: add one or two moles of hydrogen to an alkene or an alkyne.": "酸化：アルコールを選び、蒸留と還流を切りかえます。還元：カルボン酸、アルデヒド、ケトンから、もとのアルコールまでたどります。水素付加：アルケンまたはアルキンに、水素を 1 mol または 2 mol 付加します。",

    // Oxidation of alcohols > worked example > data-kicker attribute
    "Worked example 9": "例題 9",

    // Oxidation of alcohols > worked example > h3
    "Two steps for a primary alcohol": "第一級アルコールの 2 段階の反応",

    // Oxidation of alcohols > worked example > p
    "Propan-1-ol is heated under reflux with excess acidified potassium dichromate(VI). Write equations for both steps, using [O], and name the products.": "propan-1-ol を、過剰の酸性にした二クロム酸カリウム(VI)と還流しながら加熱します。[O] を使って 2 つの段階の反応式を書き、生成物の名前を答えなさい。",

    // Oxidation of alcohols > worked example > data-title attribute
    "Classify the alcohol": "アルコールの級を分類する",

    // Oxidation of alcohols > worked example > maths line
    "<span class=\"chem\">CH3CH2CH2OH</span>: the OH carbon is bonded to one carbon, so primary": "<span class=\"chem\">CH3CH2CH2OH</span>：OH のついた炭素は、ほかの炭素ひとつと結合しているので、第一級",

    // Oxidation of alcohols > worked example > data-title attribute
    "Step 1: to the aldehyde": "段階 1：アルデヒドになる",

    // Oxidation of alcohols > worked example > p
    "[O] removes two H atoms (from O and from C) as water.": "[O] が、2 個の H 原子（O から 1 個、C から 1 個）を水として取り除きます。",

    // Oxidation of alcohols > worked example > maths line
    "<span class=\"chem\">CH3CH2CH2OH + [O] -&gt; CH3CH2CHO + H2O</span> (propanal)": "<span class=\"chem\">CH3CH2CH2OH + [O] -&gt; CH3CH2CHO + H2O</span>（propanal）",

    // Oxidation of alcohols > worked example > data-title attribute
    "Step 2: to the acid": "段階 2：酸になる",

    // Oxidation of alcohols > worked example > p
    "Under reflux the propanal stays and gains an O atom.": "還流すると、propanal はその場に残り、O 原子を 1 個得ます。",

    // Oxidation of alcohols > worked example > maths line
    "<span class=\"chem\">CH3CH2CHO + [O] -&gt; CH3CH2COOH</span> (propanoic acid)": "<span class=\"chem\">CH3CH2CHO + [O] -&gt; CH3CH2COOH</span>（propanoic acid）",

    // Oxidation of alcohols > worked example > p
    "Count atoms on each side of each equation, including the [O].": "それぞれの反応式で、[O] も含めて、両辺の原子の数を数えて確かめましょう。",

    // Oxidation of alcohols > worked example > maths line
    "overall: <b><span class=\"chem\">CH3CH2CH2OH + 2[O] -&gt; CH3CH2COOH + H2O</span></b>": "全体：<b><span class=\"chem\">CH3CH2CH2OH + 2[O] -&gt; CH3CH2COOH + H2O</span></b>",

    // Oxidation of alcohols > worked example > p
    "Propanal is formed first, then propanoic acid. The solution turns from orange to green.": "最初に propanal ができ、次に propanoic acid ができます。溶液は橙色から緑色に変わります。",

    // Oxidation of alcohols > common mistake > p
    "Two common slips: swapping the methods (distillation gives the aldehyde; reflux gives the acid), and “oxidizing” a tertiary alcohol to a ketone. Also remember the water: <span class=\"chem\">RCH2OH + [O] -&gt; RCHO + H2O</span>.": "よくある間違いが 2 つあります。方法を入れかえること（蒸留ではアルデヒド、還流では酸が得られます）と、第三級アルコールをケトンに「酸化」してしまうことです。水も忘れないようにしましょう：<span class=\"chem\">RCH2OH + [O] -&gt; RCHO + H2O</span>。",

    // Oxidation of alcohols > exam tip (shown in English + translation) > p
    "Equations written with [O] are accepted. Give the conditions in full, for example “acidified potassium dichromate(VI), heat under reflux”. The observation is “orange to green”.": "[O] を使った反応式は認められます。条件は省略せずに書きましょう。たとえば「acidified potassium dichromate(VI), heat under reflux」です。観察できる変化は「orange to green」です。",

    // Oxidation of alcohols > not needed for IB > p
    "You do not need to learn a mechanism for these oxidations, or the full ionic equation with dichromate; the [O] form is enough.": "これらの酸化の反応機構や、二クロム酸イオンを使った完全なイオン反応式は覚えなくてかまいません。[O] を使う形で十分です。",

    // Oxidation of alcohols > data-title attribute
    "Oxidation of alcohols: quick check": "アルコールの酸化：確認クイズ",

    // Reduction of carboxylic acids, aldehydes and ketones > data-toc attribute
    "Reduction of carbonyls and acids": "カルボニル化合物と酸の還元",

    // Reduction of carboxylic acids, aldehydes and ketones > h2
    "Reduction of carboxylic acids, aldehydes and ketones": "カルボン酸、アルデヒド、ケトンの還元",

    // Reduction of carboxylic acids, aldehydes and ketones > p
    "The oxidations above can be run backwards with a reducing agent, written as <b>[H]</b> in equations.": "ここまでの酸化は、還元剤を使うと逆向きに進められます。反応式では、還元剤を <b>[H]</b> と書きます。",

    // Reduction of carboxylic acids, aldehydes and ketones > li
    "A carboxylic acid is reduced to an aldehyde, and then to a <b>primary alcohol</b>.": "カルボン酸は、アルデヒドに還元され、さらに<b>第一級アルコール</b>に還元されます。",

    // Reduction of carboxylic acids, aldehydes and ketones > li
    "An aldehyde is reduced to a <b>primary alcohol</b>.": "アルデヒドは、<b>第一級アルコール</b>に還元されます。",

    // Reduction of carboxylic acids, aldehydes and ketones > li
    "A ketone is reduced to a <b>secondary alcohol</b>.": "ケトンは、<b>第二級アルコール</b>に還元されます。",

    // Reduction of carboxylic acids, aldehydes and ketones > table > caption
    "Reductions written with [H]": "[H] を使って表した還元",

    // Reduction of carboxylic acids, aldehydes and ketones > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "Starting compound": "出発物質",

    // Reduction of carboxylic acids, aldehydes and ketones > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "Product": "生成物",

    // Reduction of carboxylic acids, aldehydes and ketones > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "ethanoic acid": "ethanoic acid",

    // Reduction of carboxylic acids, aldehydes and ketones > table > td
    "<span class=\"chem\">CH3COOH + 2[H] -&gt; CH3CHO + H2O</span>": "<span class=\"chem\">CH3COOH + 2[H] -&gt; CH3CHO + H2O</span>",

    // Reduction of carboxylic acids, aldehydes and ketones > table > td
    // Reduction of carboxylic acids, aldehydes and ketones > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "ethanal": "ethanal",

    // Reduction of carboxylic acids, aldehydes and ketones > table > td
    "<span class=\"chem\">CH3CHO + 2[H] -&gt; CH3CH2OH</span>": "<span class=\"chem\">CH3CHO + 2[H] -&gt; CH3CH2OH</span>",

    // Reduction of carboxylic acids, aldehydes and ketones > table > th
    "ethanoic acid, overall": "ethanoic acid、全体",

    // Reduction of carboxylic acids, aldehydes and ketones > table > td
    "<span class=\"chem\">CH3COOH + 4[H] -&gt; CH3CH2OH + H2O</span>": "<span class=\"chem\">CH3COOH + 4[H] -&gt; CH3CH2OH + H2O</span>",

    // Reduction of carboxylic acids, aldehydes and ketones > table > th
    // widget string (assets/js/widgets-r3-2.js)
    "propanone": "propanone",

    // Reduction of carboxylic acids, aldehydes and ketones > table > td
    "<span class=\"chem\">CH3COCH3 + 2[H] -&gt; CH3CH(OH)CH3</span>": "<span class=\"chem\">CH3COCH3 + 2[H] -&gt; CH3CH(OH)CH3</span>",

    // Reduction of carboxylic acids, aldehydes and ketones > h3
    "The role of the hydride ion": "ヒドリドイオンのはたらき",

    // Reduction of carboxylic acids, aldehydes and ketones > p
    "The reducing agents used are sources of the <dfn data-def=\"The ion H−: a hydrogen atom with an extra electron.\">hydride ion</dfn>, <span class=\"chem\">H-</span>. The carbon atom of a C=O group carries a partial positive charge. The hydride ion, with its pair of electrons, bonds to that carbon. The oxygen then picks up a hydrogen ion, and an alcohol forms. Lithium aluminium hydride, <span class=\"chem\">LiAlH4</span>, is a common example. It reduces a carboxylic acid all the way to the alcohol: the aldehyde formed on the way reacts further at once and is not usually isolated.": "使われる還元剤は、<dfn data-def=\"H− イオン。電子を 1 個余分にもった水素原子。\">ヒドリドイオン <span class=\"en-term\">(hydride ion)</span></dfn> <span class=\"chem\">H-</span> を供給するものです。C=O の炭素原子は、部分的に正の電荷をもっています。ヒドリドイオンは、その電子対を使って、この炭素と結合します。次に、酸素が水素イオンを受け取り、アルコールができます。水素化アルミニウムリチウム <span class=\"chem\">LiAlH4</span> がよく使われる例です。これはカルボン酸をアルコールまで一気に還元します。途中でできるアルデヒドはすぐにさらに反応するので、ふつうは取り出せません。",

    // Reduction of carboxylic acids, aldehydes and ketones > data-def attribute
    "The ion H−: a hydrogen atom with an extra electron.": "H− イオン。電子を 1 個余分にもった水素原子。",

    // Reduction of carboxylic acids, aldehydes and ketones > key idea > p
    "Reduction is the reverse of oxidation: primary alcohol ⇌ aldehyde ⇌ carboxylic acid, and secondary alcohol ⇌ ketone. Oxidation goes one way with [O]; reduction goes the other with [H].": "還元は酸化の逆です。第一級アルコール ⇌ アルデヒド ⇌ カルボン酸、そして第二級アルコール ⇌ ケトン。[O] を使うと酸化が一方向に進み、[H] を使うと還元が逆方向に進みます。",

    // Reduction of carboxylic acids, aldehydes and ketones > exam tip (shown in English + translation) > p
    "Write [H] in the equation and balance it: 2[H] for each C=O reduced to C–OH, and 4[H] (plus water) for an acid all the way to the alcohol. If asked for the reducing species, answer “the hydride ion, <span class=\"chem\">H-</span>”.": "反応式には [H] を書いて、係数を合わせます。C=O が C–OH に還元されるごとに 2[H]、酸からアルコールまで進むときは 4[H]（と水）です。還元する化学種を問われたら、「the hydride ion, <span class=\"chem\">H-</span>」と答えます。",

    // Reduction of carboxylic acids, aldehydes and ketones > not needed for IB > p
    "The guide asks for the role of the hydride ion. You do not need to learn the names or conditions of particular reducing agents, or a reduction mechanism.": "『指導の手引き』が求めているのは、ヒドリドイオンのはたらきです。特定の還元剤の名前や条件、還元の反応機構は覚えなくてかまいません。",

    // Reduction of carboxylic acids, aldehydes and ketones > data-title attribute
    "Reduction: quick check": "還元：確認クイズ",

    // Reduction of unsaturated compounds: hydrogenation > data-toc attribute
    "Hydrogenation": "水素付加",

    // Reduction of unsaturated compounds: hydrogenation > h2
    "Reduction of unsaturated compounds: hydrogenation": "不飽和化合物の還元：水素付加 (hydrogenation)",

    // Reduction of unsaturated compounds: hydrogenation > p
    "Hydrogen adds across a carbon–carbon double or triple bond. Gaining hydrogen is reduction. The reaction needs a catalyst, usually finely divided nickel (platinum or palladium also work), and heat.": "水素が、炭素と炭素の二重結合または三重結合に付加します。水素を得ることは還元です。この反応には触媒（ふつうは細かい粉末のニッケル。白金やパラジウムも使えます）と加熱が必要です。",

    // Reduction of unsaturated compounds: hydrogenation > li
    "alkene to alkane: <span class=\"chem\">CH2=CHCH3 + H2 -&gt; CH3CH2CH3</span>": "アルケンからアルカン：<span class=\"chem\">CH2=CHCH3 + H2 -&gt; CH3CH2CH3</span>",

    // Reduction of unsaturated compounds: hydrogenation > li
    "alkyne to alkene: <span class=\"chem\">HC≡CH + H2 -&gt; CH2=CH2</span>": "アルキンからアルケン：<span class=\"chem\">HC≡CH + H2 -&gt; CH2=CH2</span>",

    // Reduction of unsaturated compounds: hydrogenation > li
    "alkyne to alkane: <span class=\"chem\">HC≡CH + 2H2 -&gt; CH3CH3</span>": "アルキンからアルカン：<span class=\"chem\">HC≡CH + 2H2 -&gt; CH3CH3</span>",

    // Reduction of unsaturated compounds: hydrogenation > p
    "Each double bond has one π bond and each triple bond has two. The <dfn data-def=\"A measure of how unsaturated a molecule is: the number of π bonds plus the number of rings.\">degree of unsaturation</dfn> counts them (plus any rings). Each mole of <span class=\"chem\">H2</span> that adds removes one π bond, so hydrogenation lowers the degree of unsaturation by one per mole of <span class=\"chem\">H2</span>. Hydrogenation is used to turn liquid vegetable oils into solid spreads.": "二重結合には π 結合が 1 つ、三重結合には 2 つあります。<dfn data-def=\"分子がどれだけ不飽和かを表す値。π 結合の数と環の数の合計。\">不飽和度 <span class=\"en-term\">(degree of unsaturation)</span></dfn>は、それらを数えたものです（環があれば、それも数えます）。<span class=\"chem\">H2</span> が 1 mol 付加するごとに π 結合が 1 つ減るので、水素付加では、<span class=\"chem\">H2</span> 1 mol あたり不飽和度が 1 ずつ下がります。水素付加は、液体の植物油を固体のスプレッド（マーガリンなど）に変えるのに使われます。",

    // Reduction of unsaturated compounds: hydrogenation > data-def attribute
    "A measure of how unsaturated a molecule is: the number of π bonds plus the number of rings.": "分子がどれだけ不飽和かを表す値。π 結合の数と環の数の合計。",

    // Reduction of unsaturated compounds: hydrogenation > aria-label attribute
    "Hydrogenation: ethyne, an alkyne with two pi bonds, adds one mole of hydrogen with a nickel catalyst to give ethene, an alkene with one pi bond. Ethene adds a second mole of hydrogen to give ethane, an alkane with no pi bonds. Each mole of hydrogen removes one pi bond.": "水素付加：π 結合を 2 つもつアルキンの ethyne は、ニッケル触媒のもとで水素 1 mol を付加して、π 結合を 1 つもつアルケンの ethene になります。ethene はさらに水素 1 mol を付加して、π 結合のないアルカンの ethane になります。水素 1 mol ごとに π 結合が 1 つ減ります。",

    // Reduction of unsaturated compounds: hydrogenation > figure label
    "alkyne": "アルキン",

    // Reduction of unsaturated compounds: hydrogenation > figure label
    "alkene": "アルケン",

    // Reduction of unsaturated compounds: hydrogenation > figure label
    "alkane": "アルカン",

    // Reduction of unsaturated compounds: hydrogenation > figure label
    "2 π bonds": "π 結合 2 つ",

    // Reduction of unsaturated compounds: hydrogenation > figure label
    "1 π bond": "π 結合 1 つ",

    // Reduction of unsaturated compounds: hydrogenation > figure label
    "0 π bonds": "π 結合 0 個",

    // Reduction of unsaturated compounds: hydrogenation > figure label
    "each mole of H₂ removes one π bond: reduction (hydrogen is gained)": "H₂ 1 mol ごとに π 結合が 1 つ減る：還元（水素を得る）",

    // Reduction of unsaturated compounds: hydrogenation > figcaption
    "<b>Figure.</b> Stepwise hydrogenation with a nickel catalyst. Count the π bonds: each H₂ added removes one.": "<b>図：</b>ニッケル触媒による段階的な水素付加。π 結合を数えましょう。H₂ が 1 つ付加するごとに、1 つ減ります。",

    // Reduction of unsaturated compounds: hydrogenation > worked example > data-kicker attribute
    "Worked example 10": "例題 10",

    // Reduction of unsaturated compounds: hydrogenation > worked example > h3
    "How much hydrogen?": "水素はどれだけ必要か",

    // Reduction of unsaturated compounds: hydrogenation > worked example > p
    "Calculate the volume of hydrogen, at STP, needed to convert 0.0400 mol of but-2-yne, <span class=\"chem\">CH3C≡CCH3</span>, completely into butane.": "0.0400 mol の but-2-yne <span class=\"chem\">CH3C≡CCH3</span> を完全に butane に変えるのに必要な水素の体積を、STP で計算しなさい。",

    // Reduction of unsaturated compounds: hydrogenation > worked example > data-title attribute
    "Count the π bonds": "π 結合を数える",

    // Reduction of unsaturated compounds: hydrogenation > worked example > p
    "A triple bond contains two π bonds, so it needs two H<sub>2</sub>.": "三重結合には π 結合が 2 つあるので、H<sub>2</sub> が 2 つ必要です。",

    // Reduction of unsaturated compounds: hydrogenation > worked example > data-title attribute
    "Find the amount of hydrogen": "水素の物質量を求める",

    // Reduction of unsaturated compounds: hydrogenation > worked example > data-title attribute
    "Convert to a volume": "体積に直す",

    // Reduction of unsaturated compounds: hydrogenation > worked example > p
    "1.82 dm<sup>3</sup> of hydrogen (3 significant figures, as in 0.0400 mol)": "水素 1.82 dm<sup>3</sup>（有効数字 3 桁。0.0400 mol と同じ）",

    // Reduction of unsaturated compounds: hydrogenation > try it > data-label attribute
    "Moles of H2": "H2 の物質量",

    // Reduction of unsaturated compounds: hydrogenation > try it > p
    "A molecule has two C=C double bonds and no other multiple bonds or rings. How many moles of <span class=\"chem\">H2</span> does one mole of it need for complete hydrogenation?": "ある分子は C=C 二重結合を 2 つもち、そのほかに多重結合も環もありません。完全に水素付加するには、この分子 1 mol あたり <span class=\"chem\">H2</span> は何 mol 必要ですか。",

    // Reduction of unsaturated compounds: hydrogenation > try it > li
    "Each C=C double bond contains one π bond.": "C=C 二重結合 1 つには、π 結合が 1 つあります。",

    // Reduction of unsaturated compounds: hydrogenation > try it > li
    "Each mole of <span class=\"chem\">H2</span> removes one π bond.": "<span class=\"chem\">H2</span> 1 mol ごとに、π 結合が 1 つ減ります。",

    // Reduction of unsaturated compounds: hydrogenation > try it > maths line
    "2 π bonds, so 2 mol of <span class=\"chem\">H2</span> per mole; the degree of unsaturation falls from 2 to 0": "π 結合が 2 つなので、<span class=\"chem\">H2</span> は（分子の物質量に対して）2 mol：不飽和度は 2 から 0 に下がる",

    // Reduction of unsaturated compounds: hydrogenation > common mistake > p
    "Adding <span class=\"chem\">H2</span> to ethene gives ethane, not ethanol: ethanol comes from adding water. And an alkyne needs two moles of <span class=\"chem\">H2</span> to become an alkane, not one.": "ethene に <span class=\"chem\">H2</span> を付加させると ethane ができます。ethanol ではありません。ethanol は水を付加させてできます。また、アルキンがアルカンになるには、<span class=\"chem\">H2</span> は 1 mol ではなく 2 mol 必要です。",

    // Reduction of unsaturated compounds: hydrogenation > not needed for IB > p
    "You need the products. You do not need the industrial conditions in detail, or how special catalysts stop an alkyne at the alkene.": "生成物は答えられるようにします。工業的な条件の細かいところや、特別な触媒がアルキンをアルケンの段階で止めるしくみは、覚えなくてかまいません。",

    // Reduction of unsaturated compounds: hydrogenation > data-title attribute
    "Hydrogenation: quick check": "水素付加：確認クイズ",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "つなげて考える",

    // Linking it up > p
    "These are some of the linking questions from the guide, with short answers. They connect this topic to others.": "『指導の手引き』の「つながりの問い」から、いくつかを短い答えとともに紹介します。このトピックをほかのトピックと結びつけます。",

    // Linking it up > h3
    "Why is the formation of an ionic compound from its elements a redox reaction?": "単体からイオン化合物ができる反応は、なぜ酸化還元反応なのですか。",

    // Linking it up > p
    "The metal atoms lose electrons to become positive ions, and the non-metal atoms gain them to become negative ions. In <span class=\"chem\">2Na + Cl2 -&gt; 2NaCl</span>, sodium goes from 0 to +1 (oxidized) and chlorine from 0 to −1 (reduced). Any reaction in which an element becomes part of a compound changes an oxidation state, so it is redox. (Structure 2.1)": "金属原子は電子を失って陽イオンになり、非金属原子は電子を得て陰イオンになります。<span class=\"chem\">2Na + Cl2 -&gt; 2NaCl</span> では、ナトリウムは 0 から +1 になり（酸化）、塩素は 0 から −1 になります（還元）。元素が化合物の一部になる反応は、どれも酸化数が変わるので、酸化還元反応です。（Structure 2.1）",

    // Linking it up > h3
    "How can trends in the reactivity of metals be predicted from the periodic table?": "金属の反応性の傾向は、周期表からどのように予測できますか。",

    // Linking it up > p
    "Metals react by losing electrons. Going down a group, the outer electrons are further from the nucleus and more shielded, so they are lost more easily: reactivity increases down groups 1 and 2. Going across a period, the nuclear charge increases and the electrons are held more tightly, so metals on the left are more reactive. (Structure 2.3, Structure 3.1)": "金属は電子を失って反応します。族を下がるにつれて、最外殻の電子は原子核から遠くなり、しゃへいも大きくなるので、失われやすくなります。そのため、1 族と 2 族では、族を下がるほど反応性が高くなります。周期を左から右へ進むと、核電荷が増えて電子がより強く引きつけられるので、左側の金属ほど反応性が高くなります。（Structure 2.3、Structure 3.1）",

    // Linking it up > h3
    "How can oxidation states be used to analyse redox reactions?": "酸化数は、酸化還元反応の分析にどのように使えますか。",

    // Linking it up > p
    "Assign oxidation states to every atom before and after. An increase shows oxidation and a decrease shows reduction, even when no ions are visible, as in organic reactions or <span class=\"chem\">CuO + H2 -&gt; Cu + H2O</span>. The size of the change also gives the number of electrons in a half-equation. (Structure 3.1)": "反応の前後で、すべての原子に酸化数をつけます。増えていれば酸化、減っていれば還元です。有機化合物の反応や <span class=\"chem\">CuO + H2 -&gt; Cu + H2O</span> のように、イオンが見えない場合でも使えます。変化の大きさからは、半反応式の電子の数もわかります。（Structure 3.1）",

    // Linking it up > h3
    "How can functional group reactions be used to plan a pathway, such as ethene to ethanoic acid?": "官能基の反応は、ethene から ethanoic acid への経路のように、合成の道筋を立てるのにどう使えますか。",

    // Linking it up > p
    "Add water to ethene (with an acid catalyst) to make ethanol, which is an addition reaction from Reactivity 3.4. Then heat the ethanol under reflux with acidified potassium dichromate(VI) to oxidize it to ethanoic acid. (Structure 3.2, Reactivity 3.4)": "ethene に水を付加させ（酸を触媒にします）、ethanol をつくります。これは Reactivity 3.4 の付加反応です。次に、ethanol を酸性にした二クロム酸カリウム(VI)と還流しながら加熱して酸化し、ethanoic acid にします。（Structure 3.2、Reactivity 3.4）",

    // Linking it up > Additional HL > h3
    "What assumptions lie behind formal charge and oxidation states?": "形式電荷と酸化数は、それぞれどんな仮定にもとづいていますか。",

    // Linking it up > Additional HL > p
    "Oxidation states assume that every bond is ionic: all the bonding electrons go to the more electronegative atom. Formal charge assumes that every bond is purely covalent: the electrons are shared equally. Real bonds lie between these extremes, so both are bookkeeping tools rather than real charges. (Structure 2.2)": "酸化数は、すべての結合がイオン結合だと仮定します。結合の電子はすべて、電気陰性度の大きいほうの原子に与えます。形式電荷は、すべての結合が完全な共有結合だと仮定します。電子は等しく共有されます。実際の結合はこの両極端の間にあるので、どちらも、本当の電荷ではなく、勘定のための道具です。（Structure 2.2）",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習問題",

    // Exam-style practice > p
    "Three sets, from first steps to level 7. Questions you have not yet answered correctly come first. All questions are original and written in the style of the IB papers.": "最初の一歩から成績 7 まで、3 つのセットがあります。まだ正解していない問題が先に出ます。問題はすべてオリジナルで、IB の試験の形式で書かれています。",

    // Exam-style practice > data-title attribute
    "Foundation: one idea at a time": "基礎：一度に 1 つの考え方",

    // Exam-style practice > data-title attribute
    "Exam standard": "試験レベル",

    // Exam-style practice > data-title attribute
    "Challenge: level 7": "チャレンジ：成績 7",

    // Exam-style practice > p
    "<a class=\"btn\" href=\"../practice.html\">Open the practice arena</a>": "<a class=\"btn\" href=\"../practice.html\">練習アリーナを開く</a>",

    // Where this topic continues > data-toc attribute
    "Next: Additional HL": "次へ：HL 追加内容",

    // Where this topic continues > h2
    "Where this topic continues": "このトピックの続き",

    // Where this topic continues > p
    "This is the end of the SL and HL core for Reactivity 3.2. SL students have now finished the topic.": "ここまでが、Reactivity 3.2 の SL と HL に共通する内容です。SL の人は、これでこのトピックは終わりです。",

    // Where this topic continues > p
    "HL students continue on the Additional HL page. It puts numbers on the ideas here: standard electrode potentials and the hydrogen half-cell, standard cell potentials and spontaneity, ΔG° = −<i>nFE</i>°, the electrolysis of aqueous solutions, and electroplating.": "HL の人は、HL 追加内容のページに進みます。そこでは、ここまでの考え方を数値で表します。標準電極電位と水素の半電池、標準電池電位と自発性、ΔG° = −<i>nFE</i>°、水溶液の電気分解、電気めっきを扱います。",

    // Where this topic continues > p
    "<a class=\"btn btn--primary\" href=\"r3-2h.html\">Go to 3.2 Additional HL</a>": "<a class=\"btn btn--primary\" href=\"r3-2h.html\">3.2 の HL 追加内容へ進む</a>",

    // widget string (assets/js/widgets-r3-2.js)
    "This formula could not be read. Use element symbols with capital letters, and write a charge after a caret, for example SO4^2- or NH4+.": "この化学式は読み取れませんでした。元素記号は大文字で始め、電荷はキャレット（^）のあとに書いてください。たとえば SO4^2- や NH4+ です。",

    // widget string (assets/js/widgets-r3-2.js)
    "An element: the oxidation state is 0.": "単体：酸化数は 0 です。",

    // widget string (assets/js/widgets-r3-2.js)
    "All the atoms are the same, so the charge is shared equally between them.": "原子がすべて同じなので、電荷はそれらの間で等しく分けられます。",

    // widget string (assets/js/widgets-r3-2.js)
    "Fluorine is always −1 in its compounds.": "フッ素は、化合物の中ではつねに −1 です。",

    // widget string (assets/js/widgets-r3-2.js)
    "A group 1 metal is always +1 in its compounds.": "1 族の金属は、化合物の中ではつねに +1 です。",

    // widget string (assets/js/widgets-r3-2.js)
    "A group 2 metal is always +2 in its compounds.": "2 族の金属は、化合物の中ではつねに +2 です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Aluminium is +3 in its compounds.": "アルミニウムは、化合物の中では +3 です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Hydrogen is −1 in a metal hydride.": "金属の水素化物の中では、水素は −1 です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Hydrogen is +1 when it is bonded to a non-metal.": "非金属と結合している水素は +1 です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Oxygen is −2 in most compounds.": "酸素は、ほとんどの化合物の中で −2 です。",

    // widget string (assets/js/widgets-r3-2.js)
    "A halogen with no oxygen present is −1 (it is the more electronegative element here).": "酸素を含まないハロゲンの化合物では −1 です（ここでは電気陰性度の大きい元素だからです）。",

    // widget string (assets/js/widgets-r3-2.js)
    "The usual rules do not add up, so this is a peroxide: work oxygen out from the total.": "ふつうの規則では合計が合わないので、これは過酸化物です。酸素の酸化数は合計から求めます。",

    // widget string (assets/js/widgets-r3-2.js)
    "The usual rules give a total that does not match the charge. This species needs more information than these rules give.": "ふつうの規則で求めた合計が、電荷と合いません。この化学種には、これらの規則だけでは足りない情報が必要です。",

    // widget string (assets/js/widgets-r3-2.js)
    "This species has more than one element without a fixed rule ({list}). The calculator can only solve for one unknown.": "この化学種には、規則が決まっていない元素が 2 種類以上あります（{list}）。電卓で求められる未知数は 1 つだけです。",

    // widget string (assets/js/widgets-r3-2.js)
    "Worked out from the total.": "合計から求めました。",

    // widget string (assets/js/widgets-r3-2.js)
    "Mode": "モード",

    // widget string (assets/js/widgets-r3-2.js)
    "Equations": "反応式",

    // widget string (assets/js/widgets-r3-2.js)
    "Calculator": "計算",

    // widget string (assets/js/widgets-r3-2.js)
    "Show oxidation states": "酸化数を表示",

    // widget string (assets/js/widgets-r3-2.js)
    "Oxidation states": "酸化数",

    // widget string (assets/js/widgets-r3-2.js)
    "Result": "結果",

    // widget string (assets/js/widgets-r3-2.js)
    "and": "と",

    // widget string (assets/js/widgets-r3-2.js)
    "(increases: oxidized)": "（増加：酸化された）",

    // widget string (assets/js/widgets-r3-2.js)
    "(decreases: reduced)": "（減少：還元された）",

    // widget string (assets/js/widgets-r3-2.js)
    "(goes both up and down: the same species is both oxidized and reduced)": "（上がる場合も下がる場合もある：同じ化学種が酸化も還元もされる）",

    // widget string (assets/js/widgets-r3-2.js)
    "Hide oxidation states": "酸化数を隠す",

    // widget string (assets/js/widgets-r3-2.js)
    "Hidden. Work them out, then press “Show oxidation states”.": "隠れています。自分で求めてから、「酸化数を表示」を押しましょう。",

    // widget string (assets/js/widgets-r3-2.js)
    "Look again: at least one oxidation state changes, so this is a redox reaction.": "よく見てください。少なくとも 1 つの酸化数が変わっているので、これは酸化還元反応です。",

    // widget string (assets/js/widgets-r3-2.js)
    "No oxidation state changes in this reaction, so nothing is oxidized or reduced. Show the oxidation states to check.": "この反応では酸化数が変わらないので、酸化されるものも還元されるものもありません。酸化数を表示して確かめましょう。",

    // widget string (assets/js/widgets-r3-2.js)
    "No oxidation state in {sp} changes. It takes part, but it is neither oxidized nor reduced, so it is not an agent.": "{sp} の酸化数は変わりません。反応には加わっていますが、酸化も還元もされないので、酸化剤でも還元剤でもありません。",

    // widget string (assets/js/widgets-r3-2.js)
    "{sp} loses electrons: its oxidation state goes up. It is oxidized, so it is the reducing agent.": "{sp} は電子を失い、酸化数が上がります。酸化されるので、還元剤です。",

    // widget string (assets/js/widgets-r3-2.js)
    "{sp} gains electrons: its oxidation state goes down. It is reduced, so it is the oxidizing agent.": "{sp} は電子を得て、酸化数が下がります。還元されるので、酸化剤です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 1. Which reactant is the oxidizing agent?": "ステップ 1．酸化剤はどの反応物ですか。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 2. Which reactant is the reducing agent?": "ステップ 2．還元剤はどの反応物ですか。",

    // widget string (assets/js/widgets-r3-2.js)
    "None: not a redox reaction": "なし：酸化還元反応ではない",

    // widget string (assets/js/widgets-r3-2.js)
    "Right. No oxidation state changes, so this is not a redox reaction. There is no oxidizing agent and no reducing agent.": "正解です。酸化数が変わらないので、酸化還元反応ではありません。酸化剤も還元剤もありません。",

    // widget string (assets/js/widgets-r3-2.js)
    "Right. {sp} is the oxidizing agent: some of its atoms are reduced.": "正解です。{sp} は酸化剤です。その原子の一部が還元されます。",

    // widget string (assets/js/widgets-r3-2.js)
    "Right. {sp} is the oxidizing agent. It gains electrons and is itself reduced.": "正解です。{sp} は酸化剤です。電子を得て、それ自身が還元されます。",

    // widget string (assets/js/widgets-r3-2.js)
    "Right. {sp} is also the reducing agent: other atoms of the same species are oxidized. This is called disproportionation.": "正解です。{sp} は還元剤でもあります。同じ化学種のほかの原子が酸化されるからです。これを不均化といいます。",

    // widget string (assets/js/widgets-r3-2.js)
    "Right. {sp} is the reducing agent. It loses electrons and is itself oxidized.": "正解です。{sp} は還元剤です。電子を失い、それ自身が酸化されます。",

    // widget string (assets/js/widgets-r3-2.js)
    "No oxidation state changes: not a redox reaction.": "酸化数が変わらない：酸化還元反応ではありません。",

    // widget string (assets/js/widgets-r3-2.js)
    "Answer the questions below.": "下の問いに答えましょう。",

    // widget string (assets/js/widgets-r3-2.js)
    "Type a formula and press Find.": "化学式を入力して「求める」を押しましょう。",

    // widget string (assets/js/widgets-r3-2.js)
    "Find oxidation states": "酸化数を求める",

    // widget string (assets/js/widgets-r3-2.js)
    "Type a formula. Write a charge after a caret: {a}, {b}, {c}.": "化学式を入力します。電荷はキャレット（^）のあとに書きます：{a}、{b}、{c}。",

    // widget string (assets/js/widgets-r3-2.js)
    "Formula": "化学式",

    // widget string (assets/js/widgets-r3-2.js)
    "Examples:": "例：",

    // widget string (assets/js/widgets-r3-2.js)
    "Species: {sp}. Total of the oxidation states = {q}.": "化学種：{sp}。酸化数の合計 = {q}。",

    // widget string (assets/js/widgets-r3-2.js)
    "So the oxidation state of {el} is {x}.": "よって、{el} の酸化数は {x} です。",

    // widget string (assets/js/widgets-r3-2.js)
    "A fraction means an average: the atoms of {el} in this species are not all in the same oxidation state.": "分数は平均を表します。この化学種の中の {el} 原子は、すべてが同じ酸化数ではありません。",

    // widget string (assets/js/widgets-r3-2.js)
    "Solved for {el}": "{el} について解いた",

    // widget string (assets/js/widgets-r3-2.js)
    "All values come straight from the rules.": "すべての値は、規則からそのまま決まります。",

    // widget string (assets/js/widgets-r3-2.js)
    "Balance a half-equation": "半反応式の係数を合わせる",

    // widget string (assets/js/widgets-r3-2.js)
    "Combine two halves": "2 つの半反応式を組み合わせる",

    // widget string (assets/js/widgets-r3-2.js)
    "Change": "変化",

    // widget string (assets/js/widgets-r3-2.js)
    "Reduction half": "還元の半反応",

    // widget string (assets/js/widgets-r3-2.js)
    "Oxidation half": "酸化の半反応",

    // widget string (assets/js/widgets-r3-2.js)
    "Back": "戻る",

    // widget string (assets/js/widgets-r3-2.js)
    "Next step": "次のステップ",

    // widget string (assets/js/widgets-r3-2.js)
    "Balance check": "係数の確認",

    // widget string (assets/js/widgets-r3-2.js)
    "Start with the species that changes. Write it on the left and what it becomes on the right. The solution is acidic or neutral, so you may add {w} and {h}.": "変化する化学種から始めます。左辺にそれを書き、右辺にそれが変わったものを書きます。溶液は酸性または中性なので、{w} と {h} を加えてかまいません。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 1. There is no element other than O and H, so balance the oxygen atoms with the coefficients of the two species.": "ステップ 1．O と H 以外の元素がないので、2 つの化学種の係数で酸素原子の数を合わせます。",

    // widget string (assets/js/widgets-r3-2.js)
    "They already balance.": "すでに合っています。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 1. Balance the atoms that are not O or H. There is one {x} atom on each side already.": "ステップ 1．O と H 以外の原子の数を合わせます。{x} 原子は、すでに両辺に 1 個ずつあります。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 1. Balance the atoms that are not O or H: put {a} in front of {A} and {b} in front of {B}, so there are {n} {x} atoms on each side.": "ステップ 1．O と H 以外の原子の数を合わせます。{A} の前に {a}、{B} の前に {b} をつけて、{x} 原子を両辺で {n} 個にします。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 2. Balance oxygen by adding {w} to the side that is short of oxygen: {n} {w} on the {side}.": "ステップ 2．酸素が足りない側に {w} を加えて、酸素の数を合わせます：{side}に {n} 個の {w}。",

    // widget string (assets/js/widgets-r3-2.js)
    "left": "左辺",

    // widget string (assets/js/widgets-r3-2.js)
    "right": "右辺",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 2. The oxygen atoms already balance (or there are none), so no {w} is needed.": "ステップ 2．酸素原子はすでに合っている（または酸素がない）ので、{w} は不要です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 3. Balance hydrogen by adding {h} to the side that is short of hydrogen: {n} {h} on the {side}.": "ステップ 3．水素が足りない側に {h} を加えて、水素の数を合わせます：{side}に {n} 個の {h}。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 3. The hydrogen atoms already balance (or there are none), so no {h} is needed.": "ステップ 3．水素原子はすでに合っている（または水素がない）ので、{h} は不要です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Step 4. Balance the charge by adding electrons to the more positive side: {n} e− on the {side}. Electrons {gain}, so this is {kind}.": "ステップ 4．電荷がより正の側に電子を加えて、電荷を合わせます：{side}に e− を {n} 個。電子{gain}ので、これは{kind}です。",

    // widget string (assets/js/widgets-r3-2.js)
    "are gained": "が得られる",

    // widget string (assets/js/widgets-r3-2.js)
    "are lost": "が失われる",

    // widget string (assets/js/widgets-r3-2.js)
    "a reduction": "還元",

    // widget string (assets/js/widgets-r3-2.js)
    "an oxidation": "酸化",

    // widget string (assets/js/widgets-r3-2.js)
    "balanced": "合っている",

    // widget string (assets/js/widgets-r3-2.js)
    "not balanced": "合っていない",

    // widget string (assets/js/widgets-r3-2.js)
    "charge": "電荷",

    // widget string (assets/js/widgets-r3-2.js)
    "Count on each side": "両辺の数",

    // widget string (assets/js/widgets-r3-2.js)
    "Atom": "原子",

    // widget string (assets/js/widgets-r3-2.js)
    "Left": "左辺",

    // widget string (assets/js/widgets-r3-2.js)
    "Right": "右辺",

    // widget string (assets/js/widgets-r3-2.js)
    "Stage {i} of 4": "段階 {i} / 4",

    // widget string (assets/js/widgets-r3-2.js)
    "Atoms and charge balance.": "原子も電荷も合っています。",

    // widget string (assets/js/widgets-r3-2.js)
    "Atoms balance; charge does not yet.": "原子は合っていますが、電荷はまだ合っていません。",

    // widget string (assets/js/widgets-r3-2.js)
    "Not balanced yet.": "まだ合っていません。",

    // widget string (assets/js/widgets-r3-2.js)
    "1. Balance each half-equation": "1．それぞれの半反応式の係数を合わせる",

    // widget string (assets/js/widgets-r3-2.js)
    "2. Make the electrons equal: {n} e− in each": "2．電子の数をそろえる：どちらも e− が {n} 個",

    // widget string (assets/js/widgets-r3-2.js)
    "Multiply the reduction by {a} and the oxidation by {b}.": "還元の式を {a} 倍、酸化の式を {b} 倍します。",

    // widget string (assets/js/widgets-r3-2.js)
    "3. Add them and cancel what appears on both sides": "3．足して、両辺に出てくるものを消す",

    // widget string (assets/js/widgets-r3-2.js)
    "The electrons cancel completely. Any {w} and {h} that appear on both sides cancel too.": "電子は完全に消えます。両辺に出てくる {w} と {h} も消えます。",

    // widget string (assets/js/widgets-r3-2.js)
    "{n} electrons are transferred in the equation as written.": "書かれた反応式では、電子が {n} 個移動します。",

    // widget string (assets/js/widgets-r3-2.js)
    "magnesium": "マグネシウム",

    // widget string (assets/js/widgets-r3-2.js)
    "zinc": "亜鉛",

    // widget string (assets/js/widgets-r3-2.js)
    "iron": "鉄",

    // widget string (assets/js/widgets-r3-2.js)
    "lead": "鉛",

    // widget string (assets/js/widgets-r3-2.js)
    "copper": "銅",

    // widget string (assets/js/widgets-r3-2.js)
    "silver": "銀",

    // widget string (assets/js/widgets-r3-2.js)
    "magnesium sulfate": "硫酸マグネシウム",

    // widget string (assets/js/widgets-r3-2.js)
    "zinc sulfate": "硫酸亜鉛",

    // widget string (assets/js/widgets-r3-2.js)
    "iron(II) sulfate": "硫酸鉄(II)",

    // widget string (assets/js/widgets-r3-2.js)
    "lead(II) nitrate": "硝酸鉛(II)",

    // widget string (assets/js/widgets-r3-2.js)
    "copper(II) sulfate": "硫酸銅(II)",

    // widget string (assets/js/widgets-r3-2.js)
    "silver nitrate": "硝酸銀",

    // widget string (assets/js/widgets-r3-2.js)
    "potassium chloride": "塩化カリウム",

    // widget string (assets/js/widgets-r3-2.js)
    "potassium bromide": "臭化カリウム",

    // widget string (assets/js/widgets-r3-2.js)
    "potassium iodide": "ヨウ化カリウム",

    // widget string (assets/js/widgets-r3-2.js)
    "a grey coating of zinc forms on the metal": "金属の表面に、灰色の亜鉛が析出する",

    // widget string (assets/js/widgets-r3-2.js)
    "a dark grey coating of iron forms on the metal": "金属の表面に、濃い灰色の鉄が析出する",

    // widget string (assets/js/widgets-r3-2.js)
    "grey crystals of lead form on the metal": "金属の表面に、灰色の鉛の結晶ができる",

    // widget string (assets/js/widgets-r3-2.js)
    "a red-brown coating of copper forms on the metal": "金属の表面に、赤褐色の銅が析出する",

    // widget string (assets/js/widgets-r3-2.js)
    "shiny grey crystals of silver grow on the metal": "金属の表面に、光沢のある灰色の銀の結晶ができる",

    // widget string (assets/js/widgets-r3-2.js)
    "Test": "調べる",

    // widget string (assets/js/widgets-r3-2.js)
    "Metals": "金属",

    // widget string (assets/js/widgets-r3-2.js)
    "Halogens": "ハロゲン",

    // widget string (assets/js/widgets-r3-2.js)
    "Solution": "溶液",

    // widget string (assets/js/widgets-r3-2.js)
    "Halogen (aqueous)": "ハロゲン（水溶液）",

    // widget string (assets/js/widgets-r3-2.js)
    "Halide solution": "ハロゲン化物の溶液",

    // widget string (assets/js/widgets-r3-2.js)
    "Show results grid": "結果の一覧表を表示",

    // widget string (assets/js/widgets-r3-2.js)
    "Reaction?": "反応する？",

    // widget string (assets/js/widgets-r3-2.js)
    "Ionic equation": "イオン反応式",

    // widget string (assets/js/widgets-r3-2.js)
    "What you would see": "観察できること",

    // widget string (assets/js/widgets-r3-2.js)
    "Test tube: a strip of {m} in a solution containing {i} ions. {r}": "試験管：{i} イオンを含む溶液に {m} の小片を入れたところ。{r}",

    // widget string (assets/js/widgets-r3-2.js)
    "A deposit forms on the strip.": "小片の表面に、固体が析出する。",

    // widget string (assets/js/widgets-r3-2.js)
    "Nothing changes.": "変化なし。",

    // widget string (assets/js/widgets-r3-2.js)
    "{m} strip": "{m} の小片",

    // widget string (assets/js/widgets-r3-2.js)
    "{i}(aq)": "{i}(aq)",

    // widget string (assets/js/widgets-r3-2.js)
    "deposit of {n}": "{n} の析出",

    // widget string (assets/js/widgets-r3-2.js)
    "More reactive": "反応性が高い",

    // widget string (assets/js/widgets-r3-2.js)
    "metal": "金属",

    // widget string (assets/js/widgets-r3-2.js)
    "ion": "イオン",

    // widget string (assets/js/widgets-r3-2.js)
    "Less reactive": "反応性が低い",

    // widget string (assets/js/widgets-r3-2.js)
    "No reaction: the metal and the metal ion are the same element.": "反応なし：金属と金属イオンが同じ元素です。",

    // widget string (assets/js/widgets-r3-2.js)
    "No change.": "変化なし。",

    // widget string (assets/js/widgets-r3-2.js)
    "Yes. {m} is above {n} in the activity series, so {m} atoms lose electrons to {i} ions. {m} is oxidized and {i} is reduced.": "はい。反応性系列で {m} は {n} より上にあるので、{m} 原子は {i} イオンに電子を渡します。{m} は酸化され、{i} は還元されます。",

    // widget string (assets/js/widgets-r3-2.js)
    "the blue colour of the solution fades": "溶液の青い色がうすくなる",

    // widget string (assets/js/widgets-r3-2.js)
    "the pale green colour of the solution fades": "溶液の淡緑色がうすくなる",

    // widget string (assets/js/widgets-r3-2.js)
    "the solution slowly turns blue as copper(II) ions form": "銅(II)イオンができて、溶液がゆっくり青くなる",

    // widget string (assets/js/widgets-r3-2.js)
    "the solution may turn pale green as iron(II) ions form": "鉄(II)イオンができて、溶液が淡緑色になることがある",

    // widget string (assets/js/widgets-r3-2.js)
    "the {m} strip slowly gets thinner": "{m} の小片がゆっくり細くなる",

    // widget string (assets/js/widgets-r3-2.js)
    "No. {m} is below {n} in the activity series, so it cannot reduce {i} ions.": "いいえ。反応性系列で {m} は {n} より下にあるので、{i} イオンを還元できません。",

    // widget string (assets/js/widgets-r3-2.js)
    "No reaction": "反応なし",

    // widget string (assets/js/widgets-r3-2.js)
    "No change: the strip stays the same and so does the solution.": "変化なし：小片も溶液もそのままです。",

    // widget string (assets/js/widgets-r3-2.js)
    "Test tube: aqueous {h} added to a solution of {x} ions.": "試験管：{x} イオンの溶液に、{h} の水溶液を加えたところ。",

    // widget string (assets/js/widgets-r3-2.js)
    "{h} + {x}": "{h} + {x}",

    // widget string (assets/js/widgets-r3-2.js)
    "{x} forms": "{x} が生じる",

    // widget string (assets/js/widgets-r3-2.js)
    "Stronger oxidizing agent": "強い酸化剤",

    // widget string (assets/js/widgets-r3-2.js)
    "halogen": "ハロゲン",

    // widget string (assets/js/widgets-r3-2.js)
    "halide": "ハロゲン化物",

    // widget string (assets/js/widgets-r3-2.js)
    "down group 17": "17 族を下がる",

    // widget string (assets/js/widgets-r3-2.js)
    "No reaction: the halogen and the halide ion are the same element.": "反応なし：ハロゲンとハロゲン化物イオンが同じ元素です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Yes. {h} is higher in group 17, so it is the stronger oxidizing agent. {h} is reduced to {hi} and {x} is oxidized to {x2}.": "はい。{h} は 17 族でより上にあるので、強い酸化剤です。{h} は {hi} に還元され、{x} は {x2} に酸化されます。",

    // widget string (assets/js/widgets-r3-2.js)
    "The colourless solution turns yellow-orange as bromine forms.": "無色の溶液が、臭素ができて黄橙色になる。",

    // widget string (assets/js/widgets-r3-2.js)
    "The colourless solution turns brown as iodine forms.": "無色の溶液が、ヨウ素ができて褐色になる。",

    // widget string (assets/js/widgets-r3-2.js)
    "No. {h} is lower in group 17 than {x}, so it is a weaker oxidizing agent and cannot oxidize {xi} ions.": "いいえ。{h} は 17 族で {x} より下にあるので、弱い酸化剤であり、{xi} イオンを酸化できません。",

    // widget string (assets/js/widgets-r3-2.js)
    "No reaction: you only see the colour of the diluted halogen solution.": "反応なし：うすめたハロゲンの水溶液の色が見えるだけです。",

    // widget string (assets/js/widgets-r3-2.js)
    "yes": "はい",

    // widget string (assets/js/widgets-r3-2.js)
    "no": "いいえ",

    // widget string (assets/js/widgets-r3-2.js)
    "Does the metal (row) react with the ion (column)?": "金属（行）はイオン（列）と反応しますか。",

    // widget string (assets/js/widgets-r3-2.js)
    "Does the halogen (row) react with the halide (column)?": "ハロゲン（行）はハロゲン化物（列）と反応しますか。",

    // widget string (assets/js/widgets-r3-2.js)
    "Count the ticks in each row. The more ticks, the more reactive the element. That ranking is an activity series.": "各行の✓を数えましょう。✓が多いほど、その元素の反応性は高くなります。その順位が反応性系列です。",

    // widget string (assets/js/widgets-r3-2.js)
    "Hide results grid": "結果の一覧表を隠す",

    // widget string (assets/js/widgets-r3-2.js)
    "nickel": "ニッケル",

    // widget string (assets/js/widgets-r3-2.js)
    "Left half-cell": "左の半電池",

    // widget string (assets/js/widgets-r3-2.js)
    "Right half-cell": "右の半電池",

    // widget string (assets/js/widgets-r3-2.js)
    "Animate electrons": "電子を動かす",

    // widget string (assets/js/widgets-r3-2.js)
    "Pause": "一時停止",

    // widget string (assets/js/widgets-r3-2.js)
    "Voltaic cell made of two metal half-cells joined by a wire and a salt bridge": "2 つの金属の半電池を、導線と塩橋でつないだボルタ電池",

    // widget string (assets/js/widgets-r3-2.js)
    "Anode (−), oxidation": "アノード（−）、酸化",

    // widget string (assets/js/widgets-r3-2.js)
    "Cathode (+), reduction": "カソード（+）、還元",

    // widget string (assets/js/widgets-r3-2.js)
    "Flow": "流れ",

    // widget string (assets/js/widgets-r3-2.js)
    "Choose two different metals.": "異なる 2 つの金属を選びましょう。",

    // widget string (assets/js/widgets-r3-2.js)
    "No cell: both half-cells are the same, so there is no tendency for electrons to flow.": "電池になりません：2 つの半電池が同じなので、電子が流れる傾向がありません。",

    // widget string (assets/js/widgets-r3-2.js)
    "electrons flow in the wire": "電子は導線の中を流れる",

    // widget string (assets/js/widgets-r3-2.js)
    "salt bridge, KNO₃(aq)": "塩橋、KNO₃(aq)",

    // widget string (assets/js/widgets-r3-2.js)
    "{m} is more reactive, so it is oxidized.": "{m} は反応性が高いので、酸化されます。",

    // widget string (assets/js/widgets-r3-2.js)
    "Electrons: {an} → {ca} through the wire. Salt bridge: NO₃⁻ ions move towards the {an} half-cell and K⁺ ions towards the {ca} half-cell. No electrons pass through the salt bridge.": "電子：導線の中を {an} → {ca} へ。塩橋：NO₃⁻ イオンは {an} の半電池へ、K⁺ イオンは {ca} の半電池へ移動します。電子は塩橋を通りません。",

    // widget string (assets/js/widgets-r3-2.js)
    "sodium chloride": "塩化ナトリウム",

    // widget string (assets/js/widgets-r3-2.js)
    "pale green chlorine gas bubbles off": "淡緑色の塩素の気体が泡になって出る",

    // widget string (assets/js/widgets-r3-2.js)
    "lead(II) bromide": "臭化鉛(II)",

    // widget string (assets/js/widgets-r3-2.js)
    "brown bromine vapour forms": "褐色の臭素の蒸気ができる",

    // widget string (assets/js/widgets-r3-2.js)
    "purple iodine vapour forms": "紫色のヨウ素の蒸気ができる",

    // widget string (assets/js/widgets-r3-2.js)
    "lithium chloride": "塩化リチウム",

    // widget string (assets/js/widgets-r3-2.js)
    "magnesium chloride": "塩化マグネシウム",

    // widget string (assets/js/widgets-r3-2.js)
    "Salt": "塩",

    // widget string (assets/js/widgets-r3-2.js)
    "State": "状態",

    // widget string (assets/js/widgets-r3-2.js)
    "Solid": "固体",

    // widget string (assets/js/widgets-r3-2.js)
    "Molten": "融解",

    // widget string (assets/js/widgets-r3-2.js)
    "Move the ions": "イオンを動かす",

    // widget string (assets/js/widgets-r3-2.js)
    "Electrolytic cell: two inert electrodes dip into a salt, connected to a power supply": "電解槽：2 つの不活性電極を塩に浸し、電源につないだもの",

    // widget string (assets/js/widgets-r3-2.js)
    "Cathode (−), reduction": "カソード（−）、還元",

    // widget string (assets/js/widgets-r3-2.js)
    "Anode (+), oxidation": "アノード（+）、酸化",

    // widget string (assets/js/widgets-r3-2.js)
    "power supply (d.c.)": "電源（直流）",

    // widget string (assets/js/widgets-r3-2.js)
    "cations": "陽イオン",

    // widget string (assets/js/widgets-r3-2.js)
    "anions": "陰イオン",

    // widget string (assets/js/widgets-r3-2.js)
    "{m} forms": "{m} が生じる",

    // widget string (assets/js/widgets-r3-2.js)
    "solid: ions fixed in the lattice": "固体：イオンは結晶格子の中に固定されている",

    // widget string (assets/js/widgets-r3-2.js)
    "{m} ions gain electrons.": "{m} イオンが電子を得る。",

    // widget string (assets/js/widgets-r3-2.js)
    "No reaction.": "反応なし。",

    // widget string (assets/js/widgets-r3-2.js)
    "Electrons carry the current in the wires. In the melt the ions move: positive ions to the cathode, negative ions to the anode. Electrons do not travel through the melt.": "導線の中では、電子が電流を運びます。融解した塩の中ではイオンが移動します。陽イオンはカソードへ、陰イオンはアノードへ移動します。電子は融解した塩の中を通りません。",

    // widget string (assets/js/widgets-r3-2.js)
    "No current. The ions are held in fixed positions in the lattice and cannot move to the electrodes. Heat the salt until it melts.": "電流は流れません。イオンは結晶格子の中の決まった位置に固定されていて、電極まで移動できません。塩を融解するまで加熱しましょう。",

    // widget string (assets/js/widgets-r3-2.js)
    "ethanol": "ethanol",

    // widget string (assets/js/widgets-r3-2.js)
    "propan-1-ol": "propan-1-ol",

    // widget string (assets/js/widgets-r3-2.js)
    "butan-1-ol": "butan-1-ol",

    // widget string (assets/js/widgets-r3-2.js)
    "propan-2-ol": "propan-2-ol",

    // widget string (assets/js/widgets-r3-2.js)
    "butan-2-ol": "butan-2-ol",

    // widget string (assets/js/widgets-r3-2.js)
    "2-methylpropan-2-ol": "2-methylpropan-2-ol",

    // widget string (assets/js/widgets-r3-2.js)
    "propanal": "propanal",

    // widget string (assets/js/widgets-r3-2.js)
    "butanal": "butanal",

    // widget string (assets/js/widgets-r3-2.js)
    "propanoic acid": "propanoic acid",

    // widget string (assets/js/widgets-r3-2.js)
    "butanoic acid": "butanoic acid",

    // widget string (assets/js/widgets-r3-2.js)
    "butanone": "butanone",

    // widget string (assets/js/widgets-r3-2.js)
    "ethene": "ethene",

    // widget string (assets/js/widgets-r3-2.js)
    "propene": "propene",

    // widget string (assets/js/widgets-r3-2.js)
    "but-2-ene": "but-2-ene",

    // widget string (assets/js/widgets-r3-2.js)
    "ethyne": "ethyne",

    // widget string (assets/js/widgets-r3-2.js)
    "propyne": "propyne",

    // widget string (assets/js/widgets-r3-2.js)
    "but-2-yne": "but-2-yne",

    // widget string (assets/js/widgets-r3-2.js)
    "ethane": "ethane",

    // widget string (assets/js/widgets-r3-2.js)
    "propane": "propane",

    // widget string (assets/js/widgets-r3-2.js)
    "butane": "butane",

    // widget string (assets/js/widgets-r3-2.js)
    "Reaction": "反応",

    // widget string (assets/js/widgets-r3-2.js)
    "Oxidize an alcohol": "アルコールを酸化",

    // widget string (assets/js/widgets-r3-2.js)
    "Reduce": "還元",

    // widget string (assets/js/widgets-r3-2.js)
    "Hydrogenate": "水素付加",

    // widget string (assets/js/widgets-r3-2.js)
    "Unsaturated compound": "不飽和化合物",

    // widget string (assets/js/widgets-r3-2.js)
    "Distil the product off": "生成物を蒸留で取り出す",

    // widget string (assets/js/widgets-r3-2.js)
    "Heat under reflux": "還流加熱",

    // widget string (assets/js/widgets-r3-2.js)
    "H₂ added per mole": "付加する H₂ の物質量（1 mol あたり）",

    // widget string (assets/js/widgets-r3-2.js)
    "Type": "種類",

    // widget string (assets/js/widgets-r3-2.js)
    "Skeletal formula of {n}": "{n} の骨格構造式",

    // widget string (assets/js/widgets-r3-2.js)
    "Structural formula of {n}": "{n} の構造式",

    // widget string (assets/js/widgets-r3-2.js)
    "Reflux: a flask with a vertical condenser above it. Vapour condenses and drips back into the flask.": "還流：フラスコの上に垂直の冷却器がある。蒸気は冷えて、フラスコにしたたり落ちる。",

    // widget string (assets/js/widgets-r3-2.js)
    "Distillation: a flask with a sloping condenser. Vapour condenses and is collected in a separate tube.": "蒸留：フラスコに斜めの冷却器がある。蒸気は冷えて、別の試験管に集められる。",

    // widget string (assets/js/widgets-r3-2.js)
    "vapour returns to the flask": "蒸気がフラスコにもどる",

    // widget string (assets/js/widgets-r3-2.js)
    "collect": "集める",

    // widget string (assets/js/widgets-r3-2.js)
    "acidified {r}, heat": "酸性にした {r}、加熱",

    // widget string (assets/js/widgets-r3-2.js)
    "distils off as it forms (low boiling point), so it is not oxidized further": "できるとすぐに蒸留で出ていく（沸点が低い）ので、それ以上酸化されない",

    // widget string (assets/js/widgets-r3-2.js)
    "{p} (an aldehyde)": "{p}（アルデヒド）",

    // widget string (assets/js/widgets-r3-2.js)
    "stays in the flask and is oxidized further": "フラスコの中に残り、さらに酸化される",

    // widget string (assets/js/widgets-r3-2.js)
    "{p} (a carboxylic acid)": "{p}（カルボン酸）",

    // widget string (assets/js/widgets-r3-2.js)
    "a ketone is not oxidized further": "ケトンはそれ以上酸化されない",

    // widget string (assets/js/widgets-r3-2.js)
    "{p} (a ketone), with either set of conditions": "{p}（ケトン）、どちらの条件でも",

    // widget string (assets/js/widgets-r3-2.js)
    "The carbon bonded to OH has no hydrogen atom, so it cannot be oxidized under these conditions.": "OH と結合した炭素に水素原子がないので、この条件では酸化できません。",

    // widget string (assets/js/widgets-r3-2.js)
    "None": "なし",

    // widget string (assets/js/widgets-r3-2.js)
    "The dichromate stays orange.": "二クロム酸イオンは橙色のままです。",

    // widget string (assets/js/widgets-r3-2.js)
    "The orange dichromate(VI) solution turns green as Cr³⁺ ions form.": "橙色の二クロム酸(VI)の溶液は、Cr³⁺ イオンができて緑色に変わります。",

    // widget string (assets/js/widgets-r3-2.js)
    "Reflux: vapour condenses and runs back, so everything stays in contact with the oxidizing agent for a long time.": "還流：蒸気が冷えて流れもどるので、すべてが酸化剤と長い時間接したままになります。",

    // widget string (assets/js/widgets-r3-2.js)
    "Distillation: the volatile product leaves the reaction mixture as soon as it forms and is collected.": "蒸留：揮発しやすい生成物は、できるとすぐに反応混合物から出ていき、集められます。",

    // widget string (assets/js/widgets-r3-2.js)
    "hydride (H⁻) source": "ヒドリドイオン (H⁻) の供給源",

    // widget string (assets/js/widgets-r3-2.js)
    "intermediate: reduced further at once": "中間体：すぐにさらに還元される",

    // widget string (assets/js/widgets-r3-2.js)
    "{p} (a secondary alcohol)": "{p}（第二級アルコール）",

    // widget string (assets/js/widgets-r3-2.js)
    "{p} (a primary alcohol)": "{p}（第一級アルコール）",

    // widget string (assets/js/widgets-r3-2.js)
    "via {x}": "{x} を経て",

    // widget string (assets/js/widgets-r3-2.js)
    "Usually nothing striking: the product is colourless, like the starting compound.": "ふつうは目立った変化はありません。生成物は、出発物質と同じく無色です。",

    // widget string (assets/js/widgets-r3-2.js)
    "The reducing agent supplies hydride ions, H⁻. A hydride ion bonds to the carbon atom of the C=O group. A common example is lithium aluminium hydride, LiAlH₄, in dry ether; sodium borohydride, NaBH₄, reduces aldehydes and ketones only.": "還元剤は、ヒドリドイオン H⁻ を供給します。ヒドリドイオンは、C=O の炭素原子と結合します。よく使われる例は、乾燥したエーテル中の水素化アルミニウムリチウム LiAlH₄ です。水素化ホウ素ナトリウム NaBH₄ は、アルデヒドとケトンしか還元しません。",

    // widget string (assets/js/widgets-r3-2.js)
    "alkyne (two π bonds)": "アルキン（π 結合 2 つ）",

    // widget string (assets/js/widgets-r3-2.js)
    "alkene (one π bond)": "アルケン（π 結合 1 つ）",

    // widget string (assets/js/widgets-r3-2.js)
    "Ni catalyst, heat": "Ni 触媒、加熱",

    // widget string (assets/js/widgets-r3-2.js)
    "Degree of unsaturation: {a} → {b}. Each mole of H₂ removes one π bond.": "不飽和度：{a} → {b}。H₂ 1 mol ごとに π 結合が 1 つ減ります。",

    // widget string (assets/js/widgets-r3-2.js)
    "An alkene takes only 1 mol of H₂; the extra H₂ is left over.": "アルケンが取りこむ H₂ は 1 mol だけです。余った H₂ は残ります。",

  }
});
