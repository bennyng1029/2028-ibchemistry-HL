/* r3-3 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-3', {
  questions: {

    // ── r3-3-q001 · mcq · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q001": {
      // EN: <p>Which species is a radical?</p>
      stem: "<p>ラジカルであるのはどの化学種ですか。</p>",
      options: [
        // EN: <span class="chem">Cl-</span>
        "<span class=\"chem\">Cl-</span>",
        // EN: <span class="chem">Cl2</span>
        "<span class=\"chem\">Cl2</span>",
        // EN: <span class="chem">Cl•</span>
        "<span class=\"chem\">Cl•</span>",
        // EN: <span class="chem">HCl</span>
        "<span class=\"chem\">HCl</span>",
      ],
      // EN: <p>A radical has an unpaired electron. A chlorine atom has 7 valence electrons, an odd number, so one is unpaired: <span class="chem">Cl•</span>.</p>
      solution: "<p>ラジカルは不対電子をもちます。塩素原子の価電子は 7 個で奇数なので、1 個は不対です。したがって <span class=\"chem\">Cl•</span> です。</p>",
      misconception: {
        // EN (option A): The chloride ion has a charge, but it has 8 valence electrons in four pairs. A charge does not make a radical.
        "0": "塩化物イオンは電荷をもちますが、価電子 8 個が 4 つの電子対になっています。電荷があるだけではラジカルになりません。",
        // EN (option B): In Cl<sub>2</sub> all 14 valence electrons are paired: one bonding pair and six lone pairs.
        "1": "Cl<sub>2</sub> では、価電子 14 個がすべて対になっています。共有電子対が 1 つと、非共有電子対が 6 つです。",
        // EN (option D): HCl has 8 valence electrons, all in pairs. It is a stable molecule, not a radical.
        "3": "HCl の価電子は 8 個で、すべて対になっています。安定した分子であり、ラジカルではありません。",
      },
    },

    // ── r3-3-q002 · mcq · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q002": {
      // EN: <p>Which statement describes every radical?</p>
      stem: "<p>すべてのラジカルに当てはまる記述はどれですか。</p>",
      options: [
        // EN: It has an unpaired electron.
        "不対電子をもつ。",
        // EN: It has a positive or a negative charge.
        "正または負の電荷をもつ。",
        // EN: It contains a halogen atom.
        "ハロゲン原子を含む。",
        // EN: It has at least one lone pair of electrons.
        "非共有電子対を少なくとも 1 つもつ。",
      ],
      // EN: <p>A radical is a molecular entity with an unpaired electron. That is the whole definition. It is why radicals are so reactive.</p>
      solution: "<p>ラジカルは、不対電子をもつ化学種です。定義はこれだけです。ラジカルの反応性が非常に高いのは、このためです。</p>",
      misconception: {
        // EN (option B): Charge is what defines an ion. Most radicals, such as Cl• and •CH<sub>3</sub>, have no charge.
        "1": "電荷によって定義されるのはイオンです。Cl• や •CH<sub>3</sub> のように、ほとんどのラジカルは電荷をもちません。",
        // EN (option C): Halogen radicals are common examples, but •CH<sub>3</sub> and •OH are radicals with no halogen.
        "2": "ハロゲンのラジカルはよくある例ですが、•CH<sub>3</sub> や •OH はハロゲンを含まないラジカルです。",
        // EN (option D): A lone pair is a pair of electrons. The methyl radical has no lone pair at all; what it has is one unpaired electron.
        "3": "非共有電子対は電子の対です。メチルラジカルには非共有電子対がまったくなく、あるのは不対電子 1 個です。",
      },
    },

    // ── r3-3-q003 · numeric · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q003": {
      // EN: <p>How many valence electrons are there in the methyl radical, <span class="chem">•CH3</span>?</p>
      stem: "<p>メチルラジカル <span class=\"chem\">•CH3</span> の価電子は何個ですか。</p>",
      hints: [
        // EN: Carbon is in group 14 and hydrogen has one electron.
        "炭素は 14 族で、水素の電子は 1 個です。",
        // EN: Add 4 for carbon and 1 for each hydrogen atom.
        "炭素の 4 と、水素原子 1 個につき 1 を足します。",
      ],
      // EN: <div class="worked__math">4 + 3 × 1 = 7</div><p>Seven is odd, so one electron is unpaired. It is on the carbon atom, which is why the dot is written next to C.</p>
      solution: "<div class=\"worked__math\">4 + 3 × 1 = 7</div><p>7 は奇数なので、電子が 1 個は不対です。それは炭素原子にあり、このため点を C のそばに書きます。</p>",
    },

    // ── r3-3-q004 · multi · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q004": {
      // EN: <p>Select <strong>all</strong> the radicals.</p>
      stem: "<p>ラジカルを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: <span class="chem">•CH3</span>
        "<span class=\"chem\">•CH3</span>",
        // EN: <span class="chem">CH4</span>
        "<span class=\"chem\">CH4</span>",
        // EN: <span class="chem">Br•</span>
        "<span class=\"chem\">Br•</span>",
        // EN: <span class="chem">OH-</span>
        "<span class=\"chem\">OH-</span>",
        // EN: <span class="chem">•OH</span>
        "<span class=\"chem\">•OH</span>",
        // EN: <span class="chem">NO</span>
        "<span class=\"chem\">NO</span>",
      ],
      // EN: <p>Count the valence electrons: •CH<sub>3</sub> 7, Br• 7, •OH 7, NO 5 + 6 = 11. All are odd, so each has an unpaired electron. NO is a radical even though its formula is usually written without a dot. CH<sub>4</sub> (8) and OH<sup>−</sup> (8) are not radicals.</p>
      solution: "<p>価電子を数えます。•CH<sub>3</sub> は 7、Br• は 7、•OH は 7、NO は 5 + 6 = 11 です。どれも奇数なので、不対電子があります。NO は、ふつう点なしで書かれますが、ラジカルです。CH<sub>4</sub> (8) と OH<sup>−</sup> (8) はラジカルではありません。</p>",
      misconception: {
        // EN (option B): Methane has 8 valence electrons in four bonding pairs. Nothing is unpaired.
        "1": "メタンの価電子 8 個は、4 つの共有電子対になっています。不対電子はありません。",
        // EN (option D): The hydroxide ion has 6 + 1 + 1 = 8 valence electrons, all paired. It is an ion, not a radical.
        "3": "水酸化物イオンの価電子は 6 + 1 + 1 = 8 個で、すべて対になっています。ラジカルではなくイオンです。",
      },
    },

    // ── r3-3-q005 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q005": {
      // EN: <p>What forms when a bromine molecule undergoes homolytic fission?</p>
      stem: "<p>臭素分子が均等開裂すると、何ができますか。</p>",
      options: [
        // EN: <span class="chem">Br+ + Br-</span>
        "<span class=\"chem\">Br+ + Br-</span>",
        // EN: <span class="chem">2Br-</span>
        "<span class=\"chem\">2Br-</span>",
        // EN: <span class="chem">Br2+ + e-</span>
        "<span class=\"chem\">Br2+ + e-</span>",
        // EN: <span class="chem">2Br•</span>
        "<span class=\"chem\">2Br•</span>",
      ],
      // EN: <p>In homolytic fission each atom takes one of the two bonding electrons: <span class="chem">Br2 -> 2Br•</span>. Two radicals form.</p>
      solution: "<p>均等開裂では、各原子が 2 個の結合電子のうち 1 個ずつを受け取ります。<span class=\"chem\">Br2 -> 2Br•</span>。2 つのラジカルができます。</p>",
      misconception: {
        // EN (option A): That is heterolytic fission: one atom takes both bonding electrons, so ions form.
        "0": "これは不均等開裂です。一方の原子が結合電子を 2 個とも受け取るので、イオンができます。",
        // EN (option B): Two negative ions would need two extra electrons from somewhere. Breaking a bond does not create electrons.
        "1": "陰イオンが 2 つできるには、どこからか電子が 2 個余分に必要です。結合が切れても、電子はできません。",
        // EN (option C): Removing an electron is ionization, not breaking the Br–Br bond.
        "2": "電子を取り去るのはイオン化であり、Br–Br 結合を切ることではありません。",
      },
    },

    // ── r3-3-q006 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q006": {
      // EN: <p>Which condition is needed to start the reaction between methane and chlorine?</p>
      stem: "<p>メタンと塩素の反応を始めるのに必要な条件はどれですか。</p>",
      options: [
        // EN: darkness at room temperature
        "室温の暗所",
        // EN: ultraviolet light
        "紫外線",
        // EN: a nickel catalyst
        "ニッケル触媒",
        // EN: aqueous sodium hydroxide
        "水酸化ナトリウム水溶液",
      ],
      // EN: <p>UV light (or a high temperature) breaks Cl–Cl bonds homolytically and makes the chlorine radicals that start the chain.</p>
      solution: "<p>紫外線（または高温）が Cl–Cl 結合を均等開裂で切り、連鎖を始める塩素ラジカルをつくります。</p>",
      misconception: {
        // EN (option A): In the dark at room temperature there is not enough energy to break Cl–Cl bonds, so no radicals form and nothing happens.
        "0": "室温の暗所では、Cl–Cl 結合を切るエネルギーが足りません。ラジカルができないので、何も起こりません。",
        // EN (option C): A nickel catalyst is used to add hydrogen to alkenes (Reactivity 3.2). It does not make radicals here.
        "2": "ニッケル触媒は、アルケンに水素を付加させるのに使います (Reactivity 3.2)。ここでラジカルをつくるものではありません。",
        // EN (option D): Aqueous hydroxide ions react with halogenoalkanes, not with alkanes. Alkanes have no polar bond for OH<sup>−</sup> to attack.
        "3": "水酸化物イオンの水溶液は、ハロゲノアルカンとは反応しますが、アルカンとは反応しません。アルカンには、OH<sup>−</sup> が攻撃できる極性結合がありません。",
      },
    },

    // ── r3-3-q007 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q007": {
      // EN: <p>What does a fishhook (single-barbed) arrow show in a reaction diagram?</p>
      stem: "<p>反応の図で、フィッシュフック（片羽）矢印は何を表しますか。</p>",
      options: [
        // EN: the movement of a pair of electrons
        "電子対の移動",
        // EN: the movement of one electron
        "電子 1 個の移動",
        // EN: the movement of a proton
        "陽子の移動",
        // EN: the direction in which a molecule moves
        "分子が動く向き",
      ],
      // EN: <p>Half an arrowhead means one electron. Homolytic fission needs two fishhook arrows, one for each electron of the bonding pair.</p>
      solution: "<p>半分の矢じりは電子 1 個を表します。均等開裂では、結合電子対の電子 1 個ずつに対応して、フィッシュフック矢印が 2 本必要です。</p>",
      misconception: {
        // EN (option A): A pair of electrons is shown by a full curly arrow with a complete arrowhead. A fishhook has only half a head.
        "0": "電子対は、矢じりが完全な曲がった矢印で表します。フィッシュフックの矢じりは半分だけです。",
        // EN (option C): Curly arrows show electrons, never protons or atoms.
        "2": "曲がった矢印は電子を表します。陽子や原子を表すことはありません。",
        // EN (option D): Curly arrows show electrons, not the motion of whole molecules.
        "3": "曲がった矢印は電子を表します。分子全体の動きを表すものではありません。",
      },
    },

    // ── r3-3-q008 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q008": {
      // EN: <p>Which type of step is <span class="chem">Cl• + Cl• -> Cl2</span>?</p>
      stem: "<p><span class=\"chem\">Cl• + Cl• -> Cl2</span> は、どの種類の段階ですか。</p>",
      options: [
        // EN: initiation
        "開始",
        // EN: termination
        "停止",
        // EN: propagation
        "成長",
        // EN: heterolytic fission
        "不均等開裂",
      ],
      // EN: <p>Two radicals combine and no radical is left, so the chain stops: termination.</p>
      solution: "<p>2 つのラジカルが結合し、ラジカルが残らないので、連鎖が止まります。停止です。</p>",
      misconception: {
        // EN (option A): Initiation makes radicals from a molecule. This step uses up two radicals.
        "0": "開始は、分子からラジカルをつくる段階です。この段階では、ラジカルが 2 個使われます。",
        // EN (option C): Propagation uses one radical and makes one. Here two radicals go in and none come out.
        "2": "成長は、ラジカルを 1 個使って 1 個つくります。ここでは、ラジカルが 2 個入って、出てくるものはありません。",
        // EN (option D): No bond breaks here. A bond forms when two radicals pair their electrons.
        "3": "ここでは結合は切れません。2 つのラジカルが電子を対にして、結合ができます。",
      },
    },

    // ── r3-3-q009 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q009": {
      // EN: <p>Which equation is a propagation step in the reaction of methane with chlorine?</p>
      stem: "<p>メタンと塩素の反応で、成長段階である反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">Cl2 -> 2Cl•</span>
        "<span class=\"chem\">Cl2 -> 2Cl•</span>",
        // EN: <span class="chem">•CH3 + Cl• -> CH3Cl</span>
        "<span class=\"chem\">•CH3 + Cl• -> CH3Cl</span>",
        // EN: <span class="chem">CH4 + Cl• -> •CH3 + HCl</span>
        "<span class=\"chem\">CH4 + Cl• -> •CH3 + HCl</span>",
        // EN: <span class="chem">•CH3 + •CH3 -> C2H6</span>
        "<span class=\"chem\">•CH3 + •CH3 -> C2H6</span>",
      ],
      // EN: <p>A propagation step uses one radical and makes one radical. <span class="chem">CH4 + Cl• -> •CH3 + HCl</span> has one on each side.</p>
      solution: "<p>成長段階は、ラジカルを 1 個使って 1 個つくります。<span class=\"chem\">CH4 + Cl• -> •CH3 + HCl</span> は、両辺にラジカルが 1 個ずつあります。</p>",
      misconception: {
        // EN (option A): No radicals go in and two come out: this is initiation.
        "0": "ラジカルが入らず、2 個出てきます。これは開始です。",
        // EN (option B): Two radicals go in and none come out: this is a termination step, even though it makes the product.
        "1": "ラジカルが 2 個入り、出てくるものはありません。生成物ができますが、これは停止段階です。",
        // EN (option D): Two radicals combine and none are left: termination.
        "3": "2 つのラジカルが結合し、残りません。停止です。",
      },
    },

    // ── r3-3-q010 · order · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q010": {
      // EN: <p>Put these events in the order they first happen when a mixture of methane and chlorine is put in sunlight.</p>
      stem: "<p>メタンと塩素の混合物を日光に当てたとき、最初に起こる順に、次の出来事を並べなさい。</p>",
      options: [
        // EN: Chlorine molecules absorb UV light.
        "塩素分子が紫外線を吸収する。",
        // EN: Cl–Cl bonds break homolytically, forming Cl• radicals.
        "Cl–Cl 結合が均等開裂で切れ、Cl• ラジカルができる。",
        // EN: A Cl• radical takes an H atom from CH<sub>4</sub>, forming HCl and •CH<sub>3</sub>.
        "Cl• ラジカルが CH<sub>4</sub> から H 原子を奪い、HCl と •CH<sub>3</sub> ができる。",
        // EN: A •CH<sub>3</sub> radical takes a Cl atom from Cl<sub>2</sub>, forming CH<sub>3</sub>Cl and a new Cl•.
        "•CH<sub>3</sub> ラジカルが Cl<sub>2</sub> から Cl 原子を奪い、CH<sub>3</sub>Cl と新しい Cl• ができる。",
        // EN: Two radicals meet and combine, so the chain stops.
        "2 つのラジカルが出会って結合し、連鎖が止まる。",
      ],
      hints: [
        // EN: Energy must be absorbed before any bond breaks.
        "結合が切れる前に、エネルギーを吸収する必要があります。",
        // EN: Initiation, then the two propagation steps in turn, then termination.
        "開始、次に 2 つの成長段階が順に、最後に停止です。",
      ],
      // EN: <p>Absorbing UV light gives the energy to break Cl–Cl (initiation). The two propagation steps then repeat many times. Termination comes last for each chain, when two radicals meet.</p>
      solution: "<p>紫外線を吸収して Cl–Cl を切るエネルギーを得ます（開始）。そのあと、2 つの成長段階が何度も繰り返されます。各連鎖の最後には、2 つのラジカルが出会って停止が起こります。</p>",
    },

    // ── r3-3-q011 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q011": {
      // EN: <p>What type of reaction happens between ethane and bromine in UV light?</p>
      stem: "<p>紫外線のもとでエタンと臭素の間に起こるのは、どの種類の反応ですか。</p>",
      options: [
        // EN: electrophilic addition
        "求電子付加",
        // EN: nucleophilic substitution
        "求核置換",
        // EN: radical substitution
        "ラジカル置換",
        // EN: radical addition
        "ラジカル付加",
      ],
      // EN: <p>A hydrogen atom of ethane is replaced (substituted) by a bromine atom, and the reaction goes by radicals: radical substitution. <span class="chem">C2H6 + Br2 -> C2H5Br + HBr</span>.</p>
      solution: "<p>エタンの水素原子が臭素原子に置き換わり（置換）、反応はラジカルを経て進みます。ラジカル置換です。<span class=\"chem\">C2H6 + Br2 -> C2H5Br + HBr</span>。</p>",
      misconception: {
        // EN (option A): Addition needs a double bond to add across. Ethane is saturated.
        "0": "付加反応には、付加の相手となる二重結合が必要です。エタンは飽和化合物です。",
        // EN (option B): Nucleophilic substitution happens to halogenoalkanes, which have a polar C–X bond. Ethane has no such bond.
        "1": "求核置換は、極性のある C–X 結合をもつハロゲノアルカンで起こります。エタンにはそのような結合がありません。",
        // EN (option D): Nothing adds: an H atom is replaced by a Br atom, so it is substitution.
        "3": "付加するものはありません。H 原子が Br 原子に置き換わるので、置換です。",
      },
    },

    // ── r3-3-q012 · short · foundation · SL · Reactivity 3.3.1 · 2 marks
    "r3-3-q012": {
      // EN: <p>State what is meant by a <strong>radical</strong>, and give the formula of one radical, with its dot.</p>
      stem: "<p><strong>ラジカル</strong>とは何かを述べ、ラジカル 1 つの化学式を、点をつけて書きなさい。</p>",
      hints: [
        // EN: What is special about the electrons of a radical?
        "ラジカルの電子には、どんな特徴がありますか。",
      ],
      // EN: <p>A radical is a species (molecular entity) with an unpaired electron. Example: <span class="chem">Cl•</span> (or <span class="chem">•CH3</span>, <span class="chem">Br•</span>, <span class="chem">•OH</span>).</p>
      answer: "<p>ラジカルとは、不対電子をもつ化学種（分子の実体）です。例：<span class=\"chem\">Cl•</span>（または <span class=\"chem\">•CH3</span>、<span class=\"chem\">Br•</span>、<span class=\"chem\">•OH</span>）。</p>",
      markscheme: [
        // EN: Species / atom / molecule with an unpaired (single) electron. Do not accept "a charged species".
        "不対（1 個だけの）電子をもつ化学種／原子／分子。「電荷をもつ化学種」は認めない。",
        // EN: Correct example with the dot shown, e.g. Cl• or •CH<sub>3</sub>.
        "点をつけた正しい例。例：Cl• や •CH<sub>3</sub>。",
      ],
    },

    // ── r3-3-q013 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q013": {
      // EN: <p>In the first propagation step of the reaction between ethane and chlorine, a chlorine radical reacts with ethane. What is the inorganic product of this step?</p>
      stem: "<p>エタンと塩素の反応の最初の成長段階では、塩素ラジカルがエタンと反応します。この段階でできる無機の生成物は何ですか。</p>",
      options: [
        // EN: <span class="chem">HCl</span>
        "<span class=\"chem\">HCl</span>",
        // EN: <span class="chem">H2</span>
        "<span class=\"chem\">H2</span>",
        // EN: <span class="chem">Cl-</span>
        "<span class=\"chem\">Cl-</span>",
        // EN: <span class="chem">H•</span>
        "<span class=\"chem\">H•</span>",
      ],
      // EN: <p><span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span>. The Cl• takes an H atom, forming HCl, and leaves an ethyl radical.</p>
      solution: "<p><span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span>。Cl• が H 原子を奪って HCl ができ、エチルラジカルが残ります。</p>",
      misconception: {
        // EN (option B): H<sub>2</sub> would need two H atoms to come off and pair up. The chlorine radical takes just one H atom.
        "1": "H<sub>2</sub> ができるには、H 原子が 2 個外れて対になる必要があります。塩素ラジカルが奪う H 原子は 1 個だけです。",
        // EN (option C): No ions form in radical substitution: every step makes or uses radicals.
        "2": "ラジカル置換ではイオンはできません。どの段階もラジカルをつくるか使います。",
        // EN (option D): Hydrogen radicals are not formed. The chlorine radical bonds to the H atom it takes.
        "3": "水素ラジカルはできません。塩素ラジカルは、奪った H 原子と結合します。",
      },
    },

    // ── r3-3-q014 · short · exam · SL · Reactivity 3.3.2 · 2 marks
    "r3-3-q014": {
      // EN: <p>Methane reacts with bromine to form bromomethane. Write an equation for the initiation step and state the condition needed.</p>
      stem: "<p>メタンは臭素と反応してブロモメタンになります。開始段階の反応式を書き、必要な条件を述べなさい。</p>",
      hints: [
        // EN: Which bond is the weakest in the mixture?
        "混合物の中でいちばん弱い結合はどれですか。",
        // EN: Each bromine atom keeps one electron.
        "各臭素原子が、電子を 1 個ずつもちます。",
      ],
      // EN: <p><span class="chem">Br2 -> 2Br•</span>, in UV light (or at high temperature). The Br–Br bond breaks by homolytic fission.</p>
      answer: "<p><span class=\"chem\">Br2 -> 2Br•</span>、紫外線のもとで（または高温で）。Br–Br 結合が均等開裂で切れます。</p>",
      markscheme: [
        // EN: Equation <span class="chem">Br2 -> 2Br•</span> with the dots shown.
        "点をつけた反応式 <span class=\"chem\">Br2 -> 2Br•</span>。",
        // EN: UV light / ultraviolet light / sunlight (accept heat or high temperature).
        "紫外線／ultraviolet light／日光（加熱や高温も可）。",
      ],
    },

    // ── r3-3-q015 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q015": {
      // EN: <p>Write equations for the <strong>two</strong> propagation steps in the formation of chloroethane from ethane and chlorine.</p>
      stem: "<p>エタンと塩素からクロロエタンができる反応の、<strong>2 つの</strong>成長段階の反応式を書きなさい。</p>",
      hints: [
        // EN: In the first step the chlorine radical takes an H atom.
        "最初の段階では、塩素ラジカルが H 原子を奪います。",
        // EN: In the second step the ethyl radical takes a Cl atom from Cl<sub>2</sub>.
        "2 番目の段階では、エチルラジカルが Cl<sub>2</sub> から Cl 原子を奪います。",
      ],
      // EN: <p><span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span></p><p><span class="chem">•C2H5 + Cl2 -> C2H5Cl + Cl•</span></p>
      answer: "<p><span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span></p><p><span class=\"chem\">•C2H5 + Cl2 -> C2H5Cl + Cl•</span></p>",
      markscheme: [
        // EN: <span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span> (accept CH<sub>3</sub>CH<sub>2</sub>• or C<sub>2</sub>H<sub>5</sub>•).
        "<span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span>（CH<sub>3</sub>CH<sub>2</sub>• や C<sub>2</sub>H<sub>5</sub>• も可）。",
        // EN: <span class="chem">•C2H5 + Cl2 -> C2H5Cl + Cl•</span>. Do not award a step that forms H•.
        "<span class=\"chem\">•C2H5 + Cl2 -> C2H5Cl + Cl•</span>。H• ができる段階には得点を与えない。",
      ],
    },

    // ── r3-3-q016 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q016": {
      // EN: <p>Write equations for <strong>two different</strong> termination steps in the reaction between methane and bromine.</p>
      stem: "<p>メタンと臭素の反応で、<strong>異なる 2 つの</strong>停止段階の反応式を書きなさい。</p>",
      hints: [
        // EN: Which radicals are present in the mixture?
        "混合物中には、どのラジカルがありますか。",
        // EN: In termination, any two radicals combine.
        "停止では、任意の 2 つのラジカルが結合します。",
      ],
      // EN: <p>Any two of: <span class="chem">Br• + Br• -> Br2</span>; <span class="chem">•CH3 + Br• -> CH3Br</span>; <span class="chem">•CH3 + •CH3 -> C2H6</span>.</p>
      answer: "<p>次のうちのどれか 2 つ：<span class=\"chem\">Br• + Br• -> Br2</span>; <span class=\"chem\">•CH3 + Br• -> CH3Br</span>; <span class=\"chem\">•CH3 + •CH3 -> C2H6</span>。</p>",
      markscheme: [
        // EN: First correct termination step: two radicals on the left, no radical on the right.
        "1 つ目の正しい停止段階：左辺にラジカルが 2 個あり、右辺にラジカルがない。",
        // EN: Second, different, correct termination step.
        "2 つ目の、異なる正しい停止段階。",
      ],
    },

    // ── r3-3-q017 · multi · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q017": {
      // EN: <p>A mixture of methane and chlorine is exposed to UV light. Select <strong>all</strong> the substances that can be present afterwards, other than unreacted methane and chlorine.</p>
      stem: "<p>メタンと塩素の混合物に紫外線を当てます。そのあと、未反応のメタンと塩素を除いて、存在しうる物質を<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: <span class="chem">CH2Cl2</span>
        "<span class=\"chem\">CH2Cl2</span>",
        // EN: <span class="chem">C2H6</span>
        "<span class=\"chem\">C2H6</span>",
        // EN: <span class="chem">H2</span>
        "<span class=\"chem\">H2</span>",
        // EN: <span class="chem">HCl</span>
        "<span class=\"chem\">HCl</span>",
        // EN: <span class="chem">CCl4</span>
        "<span class=\"chem\">CCl4</span>",
        // EN: <span class="chem">CH3+</span>
        "<span class=\"chem\">CH3+</span>",
      ],
      // EN: <p>HCl forms in every first propagation step. CH<sub>2</sub>Cl<sub>2</sub> and CCl<sub>4</sub> come from further substitution of the products. C<sub>2</sub>H<sub>6</sub> comes from the termination step <span class="chem">•CH3 + •CH3 -> C2H6</span>.</p>
      solution: "<p>HCl は、最初の成長段階のたびにできます。CH<sub>2</sub>Cl<sub>2</sub> と CCl<sub>4</sub> は、生成物のさらなる置換でできます。C<sub>2</sub>H<sub>6</sub> は、停止段階 <span class=\"chem\">•CH3 + •CH3 -> C2H6</span> でできます。</p>",
      misconception: {
        // EN (option C): Hydrogen would need H• radicals, which are not formed: the chlorine radical always takes an H atom to make HCl.
        "2": "水素ができるには H• ラジカルが必要ですが、これはできません。塩素ラジカルは、必ず H 原子を奪って HCl をつくります。",
        // EN (option F): No ions form in radical substitution. CH<sub>3</sub>• is a radical; CH<sub>3</sub><sup>+</sup> is an ion with only 6 valence electrons.
        "5": "ラジカル置換ではイオンはできません。CH<sub>3</sub>• はラジカルで、CH<sub>3</sub><sup>+</sup> は価電子が 6 個しかないイオンです。",
      },
    },

    // ── r3-3-q018 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q018": {
      // EN: <p>A small amount of ethane is found after methane reacts with chlorine in UV light. How does it form?</p>
      stem: "<p>メタンが紫外線のもとで塩素と反応したあと、少量のエタンが見つかりました。エタンはどのようにしてできましたか。</p>",
      options: [
        // EN: Two methane molecules join in a propagation step.
        "成長段階で、2 つのメタン分子が結合する。",
        // EN: A chlorine radical removes a carbon atom from methane.
        "塩素ラジカルが、メタンから炭素原子を取り除く。",
        // EN: C–H bonds break heterolytically and the ions then combine.
        "C–H 結合が不均等開裂し、そのあとイオンが結合する。",
        // EN: Two methyl radicals combine in a termination step.
        "停止段階で、2 つのメチルラジカルが結合する。",
      ],
      // EN: <p><span class="chem">•CH3 + •CH3 -> C2H6</span>. The two unpaired electrons pair up to form a C–C bond. This termination step is one reason the reaction gives a mixture of products.</p>
      solution: "<p><span class=\"chem\">•CH3 + •CH3 -> C2H6</span>。2 つの不対電子が対になって C–C 結合ができます。この停止段階が、反応で生成物が混ざる理由の 1 つです。</p>",
      misconception: {
        // EN (option A): Propagation steps use one radical and make one; two stable methane molecules do not react with each other.
        "0": "成長段階は、ラジカルを 1 個使って 1 個つくります。安定した 2 つのメタン分子どうしは反応しません。",
        // EN (option B): Chlorine radicals remove H atoms, not C atoms. No C–C bond is made in propagation.
        "1": "塩素ラジカルが取り除くのは H 原子であり、C 原子ではありません。成長段階では C–C 結合はできません。",
        // EN (option C): UV light breaks Cl–Cl homolytically. No ions form in this mechanism.
        "2": "紫外線は Cl–Cl を均等開裂で切ります。この機構でイオンはできません。",
      },
    },

    // ── r3-3-q019 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q019": {
      // EN: <p>Calculate ΔH, in <span class="unit">kJ mol-1</span>, for the propagation step <span class="chem">CH4 + Cl• -> •CH3 + HCl</span>. Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): C–H 414, H–Cl 431.</p>
      stem: "<p>成長段階 <span class=\"chem\">CH4 + Cl• -> •CH3 + HCl</span> の ΔH を、<span class=\"unit\">kJ mol-1</span> で求めなさい。次の結合エンタルピー (<span class=\"unit\">kJ mol-1</span>) を使います。C–H 414、H–Cl 431。</p>",
      hints: [
        // EN: Only one bond breaks and only one bond forms in this step.
        "この段階では、切れる結合も、できる結合も 1 本だけです。",
        // EN: ΔH = bonds broken − bonds formed.
        "ΔH = 切れる結合 − できる結合。",
      ],
      // EN: <div class="worked__math">bond broken: C–H, 414</div><div class="worked__math">bond formed: H–Cl, 431</div><div class="worked__math">ΔH = 414 − 431 = −17 <span class="unit">kJ mol-1</span></div>
      solution: "<div class=\"worked__math\">切れる結合：C–H、414</div><div class=\"worked__math\">できる結合：H–Cl、431</div><div class=\"worked__math\">ΔH = 414 − 431 = −17 <span class=\"unit\">kJ mol-1</span></div>",
    },

    // ── r3-3-q020 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q020": {
      // EN: <p>Calculate ΔH, in <span class="unit">kJ mol-1</span>, for the propagation step <span class="chem">•CH3 + Br2 -> CH3Br + Br•</span>. Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): Br–Br 193, C–Br 285.</p>
      stem: "<p>成長段階 <span class=\"chem\">•CH3 + Br2 -> CH3Br + Br•</span> の ΔH を、<span class=\"unit\">kJ mol-1</span> で求めなさい。次の結合エンタルピー (<span class=\"unit\">kJ mol-1</span>) を使います。Br–Br 193、C–Br 285。</p>",
      hints: [
        // EN: Which bond breaks? Which bond forms?
        "どの結合が切れ、どの結合ができますか。",
        // EN: ΔH = 193 − 285.
        "ΔH = 193 − 285。",
      ],
      // EN: <div class="worked__math">bond broken: Br–Br, 193</div><div class="worked__math">bond formed: C–Br, 285</div><div class="worked__math">ΔH = 193 − 285 = −92 <span class="unit">kJ mol-1</span></div>
      solution: "<div class=\"worked__math\">切れる結合：Br–Br、193</div><div class=\"worked__math\">できる結合：C–Br、285</div><div class=\"worked__math\">ΔH = 193 − 285 = −92 <span class=\"unit\">kJ mol-1</span></div>",
    },

    // ── r3-3-q021 · mcq · exam · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q021": {
      // EN: <p>Which statement describes homolytic fission?</p>
      stem: "<p>均等開裂を説明しているのはどれですか。</p>",
      options: [
        // EN: A covalent bond breaks and one atom takes both bonding electrons, forming ions.
        "共有結合が切れて、一方の原子が結合電子を 2 個とも受け取り、イオンができる。",
        // EN: Two radicals combine to form a covalent bond.
        "2 つのラジカルが結合して、共有結合ができる。",
        // EN: A covalent bond breaks and each atom takes one of the bonding electrons, forming radicals.
        "共有結合が切れて、各原子が結合電子を 1 個ずつ受け取り、ラジカルができる。",
        // EN: An ionic bond breaks when a solid dissolves in water.
        "固体が水に溶けるとき、イオン結合が切れる。",
      ],
      // EN: <p>"Homo" means the same: the two fragments get the same share, one electron each, so both become radicals.</p>
      solution: "<p>「homo」は「同じ」という意味です。2 つの断片が同じ分け前、つまり電子を 1 個ずつ受け取るので、どちらもラジカルになります。</p>",
      misconception: {
        // EN (option A): That is heterolytic fission, the other way a bond can break (Reactivity 3.4).
        "0": "これは不均等開裂で、結合が切れるもう 1 つの仕方です (Reactivity 3.4)。",
        // EN (option B): That is bond formation (a termination step), the reverse of homolytic fission.
        "1": "これは結合の形成（停止段階）で、均等開裂の逆です。",
        // EN (option D): Fission here means breaking a covalent bond, not separating ions in a lattice.
        "3": "ここでの開裂は共有結合が切れることで、結晶格子からイオンが離れることではありません。",
      },
    },

    // ── r3-3-q022 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q022": {
      // EN: <p>Which equation does <strong>not</strong> describe a step in the reaction of methane with chlorine in UV light?</p>
      stem: "<p>紫外線のもとでのメタンと塩素の反応の段階として、<strong>当てはまらない</strong>反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">Cl2 -> 2Cl•</span>
        "<span class=\"chem\">Cl2 -> 2Cl•</span>",
        // EN: <span class="chem">CH4 + Cl• -> CH3Cl + H•</span>
        "<span class=\"chem\">CH4 + Cl• -> CH3Cl + H•</span>",
        // EN: <span class="chem">•CH3 + Cl2 -> CH3Cl + Cl•</span>
        "<span class=\"chem\">•CH3 + Cl2 -> CH3Cl + Cl•</span>",
        // EN: <span class="chem">CH3Cl + Cl• -> •CH2Cl + HCl</span>
        "<span class=\"chem\">CH3Cl + Cl• -> •CH2Cl + HCl</span>",
      ],
      // EN: <p><span class="chem">CH4 + Cl• -> CH3Cl + H•</span> has one radical on each side, so it looks like propagation, but hydrogen radicals are not formed. The Cl• takes an H atom and forms HCl.</p>
      solution: "<p><span class=\"chem\">CH4 + Cl• -> CH3Cl + H•</span> は、両辺にラジカルが 1 個ずつあるので成長段階のように見えますが、水素ラジカルはできません。Cl• は H 原子を奪って HCl をつくります。</p>",
      misconception: {
        // EN (option A): This is the initiation step: UV light breaks Cl–Cl homolytically.
        "0": "これは開始段階です。紫外線が Cl–Cl を均等開裂で切ります。",
        // EN (option C): This is the second propagation step, which makes the product and regenerates Cl•.
        "2": "これは 2 番目の成長段階で、生成物をつくり、Cl• を再生します。",
        // EN (option D): This is a real propagation step. It leads to further substitution, giving CH<sub>2</sub>Cl<sub>2</sub>.
        "3": "これは実際に起こる成長段階です。さらなる置換につながり、CH<sub>2</sub>Cl<sub>2</sub> ができます。",
      },
    },

    // ── r3-3-q023 · order · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q023": {
      // EN: <p>Dichloromethane, <span class="chem">CH2Cl2</span>, can form when methane reacts with chlorine in UV light. Put these steps in the order in which they happen to make one molecule of <span class="chem">CH2Cl2</span>.</p>
      stem: "<p>メタンが紫外線のもとで塩素と反応すると、ジクロロメタン <span class=\"chem\">CH2Cl2</span> ができることがあります。<span class=\"chem\">CH2Cl2</span> 1 分子ができるまでに、これらの段階が起こる順に並べなさい。</p>",
      options: [
        // EN: <span class="chem">Cl2 -> 2Cl•</span>
        "<span class=\"chem\">Cl2 -> 2Cl•</span>",
        // EN: <span class="chem">CH4 + Cl• -> •CH3 + HCl</span>
        "<span class=\"chem\">CH4 + Cl• -> •CH3 + HCl</span>",
        // EN: <span class="chem">•CH3 + Cl2 -> CH3Cl + Cl•</span>
        "<span class=\"chem\">•CH3 + Cl2 -> CH3Cl + Cl•</span>",
        // EN: <span class="chem">CH3Cl + Cl• -> •CH2Cl + HCl</span>
        "<span class=\"chem\">CH3Cl + Cl• -> •CH2Cl + HCl</span>",
        // EN: <span class="chem">•CH2Cl + Cl2 -> CH2Cl2 + Cl•</span>
        "<span class=\"chem\">•CH2Cl + Cl2 -> CH2Cl2 + Cl•</span>",
      ],
      hints: [
        // EN: Chloromethane must be made first, then attacked again.
        "まずクロロメタンができて、そのあと再び攻撃されます。",
        // EN: Each time, a Cl• first takes an H atom, then the carbon radical takes a Cl atom.
        "そのたびに、まず Cl• が H 原子を奪い、次に炭素のラジカルが Cl 原子を奪います。",
      ],
      // EN: <p>Initiation; the two propagation steps that make CH<sub>3</sub>Cl; then the same pair of propagation steps acting on CH<sub>3</sub>Cl. This is further substitution.</p>
      solution: "<p>開始、CH<sub>3</sub>Cl をつくる 2 つの成長段階、続いて CH<sub>3</sub>Cl に対して同じ組の成長段階、の順です。これがさらなる置換です。</p>",
    },

    // ── r3-3-q024 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q024": {
      // EN: <p>Propane, <span class="chem">CH3CH2CH3</span>, reacts with chlorine in UV light. How many different <strong>monochloro</strong> products, <span class="chem">C3H7Cl</span>, can form? (Count structural isomers.)</p>
      stem: "<p>プロパン <span class=\"chem\">CH3CH2CH3</span> は、紫外線のもとで塩素と反応します。<strong>モノクロロ</strong>の生成物 <span class=\"chem\">C3H7Cl</span> は、異なるものが何種類できますか。（構造異性体を数えます。）</p>",
      hints: [
        // EN: A chlorine atom can replace an H atom on an end carbon or on the middle carbon.
        "塩素原子は、末端の炭素の H 原子と、中央の炭素の H 原子のどちらも置き換えられます。",
        // EN: The two end carbons are equivalent.
        "両端の 2 つの炭素は等価です。",
      ],
      // EN: <p>Replacing an H on either end carbon gives 1-chloropropane, <span class="chem">CH3CH2CH2Cl</span>. Replacing an H on the middle carbon gives 2-chloropropane, <span class="chem">CH3CHClCH3</span>. So there are 2.</p>
      solution: "<p>どちらかの末端の炭素の H が置き換わると、1-クロロプロパン <span class=\"chem\">CH3CH2CH2Cl</span> ができます。中央の炭素の H が置き換わると、2-クロロプロパン <span class=\"chem\">CH3CHClCH3</span> ができます。したがって、2 種類です。</p>",
    },

    // ── r3-3-q025 · mcq · exam · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q025": {
      // EN: <p>Which species has an unpaired electron?</p>
      stem: "<p>不対電子をもつ化学種はどれですか。</p>",
      options: [
        // EN: <span class="chem">CO2</span>
        "<span class=\"chem\">CO2</span>",
        // EN: <span class="chem">NO2-</span>
        "<span class=\"chem\">NO2-</span>",
        // EN: <span class="chem">N2</span>
        "<span class=\"chem\">N2</span>",
        // EN: <span class="chem">NO2</span>
        "<span class=\"chem\">NO2</span>",
      ],
      // EN: <p><span class="chem">NO2</span> has 5 + 2 × 6 = 17 valence electrons. An odd total means one must be unpaired, so nitrogen dioxide is a radical.</p>
      solution: "<p><span class=\"chem\">NO2</span> の価電子は 5 + 2 × 6 = 17 個です。合計が奇数なので、1 個は不対です。二酸化窒素はラジカルです。</p>",
      misconception: {
        // EN (option A): CO<sub>2</sub> has 4 + 2 × 6 = 16 valence electrons, an even number, all paired.
        "0": "CO<sub>2</sub> の価電子は 4 + 2 × 6 = 16 個で偶数、すべて対になっています。",
        // EN (option B): The extra electron of the nitrite ion makes 18, an even number. Gaining an electron here pairs up the odd one.
        "1": "亜硝酸イオンは電子が 1 個多いので 18 個になり、偶数です。ここでは電子を受け取ることで、余っていた奇数個目が対になります。",
        // EN (option C): N<sub>2</sub> has 10 valence electrons: a triple bond and two lone pairs.
        "2": "N<sub>2</sub> の価電子は 10 個です。三重結合 1 つと非共有電子対 2 つになっています。",
      },
    },

    // ── r3-3-q026 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q026": {
      // EN: <p>Outline <strong>two</strong> reasons why the reaction of methane with chlorine in UV light produces a mixture of products.</p>
      stem: "<p>紫外線のもとでのメタンと塩素の反応で、生成物が混ざる理由を<strong>2 つ</strong>、簡潔に述べなさい (outline)。</p>",
      hints: [
        // EN: Can chloromethane react with chlorine radicals too?
        "クロロメタンも、塩素ラジカルと反応できますか。",
        // EN: What happens when two methyl radicals meet?
        "2 つのメチルラジカルが出会うと、どうなりますか。",
      ],
      // EN: <p>The chloromethane formed still has C–H bonds, so chlorine radicals attack it too: further substitution gives CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>. Termination steps also make other products: two methyl radicals combine to form ethane.</p>
      answer: "<p>できたクロロメタンにも C–H 結合が残っているので、塩素ラジカルがこれも攻撃します。さらなる置換で CH<sub>2</sub>Cl<sub>2</sub>、CHCl<sub>3</sub>、CCl<sub>4</sub> ができます。停止段階でも、ほかの生成物ができます。2 つのメチルラジカルが結合して、エタンができます。</p>",
      markscheme: [
        // EN: Further (multiple) substitution: the product reacts with more Cl• / Cl<sub>2</sub>, giving CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> or CCl<sub>4</sub>.
        "さらなる（複数回の）置換：生成物がさらに Cl• ／ Cl<sub>2</sub> と反応し、CH<sub>2</sub>Cl<sub>2</sub>、CHCl<sub>3</sub>、CCl<sub>4</sub> ができる。",
        // EN: Termination steps between radicals give other products, e.g. <span class="chem">•CH3 + •CH3 -> C2H6</span>.
        "ラジカルどうしの停止段階で、ほかの生成物ができる。例：<span class=\"chem\">•CH3 + •CH3 -> C2H6</span>。",
      ],
    },

    // ── r3-3-q027 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q027": {
      // EN: <p>Why is the reaction between methane and chlorine described as a chain reaction?</p>
      stem: "<p>メタンと塩素の反応が連鎖反応といわれるのはなぜですか。</p>",
      options: [
        // EN: The carbon atoms join into long chains.
        "炭素原子がつながって、長い鎖になる。",
        // EN: Every step needs UV light.
        "どの段階にも紫外線が必要である。",
        // EN: The termination steps make new radicals.
        "停止段階で、新しいラジカルができる。",
        // EN: Each propagation step makes a radical that can take part in the next propagation step.
        "各成長段階でできるラジカルが、次の成長段階に加われる。",
      ],
      // EN: <p>Cl• is used in the first propagation step and made again in the second, so one radical from initiation can go round the cycle thousands of times.</p>
      solution: "<p>Cl• は最初の成長段階で使われ、2 番目の段階で再びつくられるので、開始段階でできたラジカル 1 個が、何千回も循環できます。</p>",
      misconception: {
        // EN (option A): The "chain" is a chain of steps, not a chain of carbon atoms. The main product, CH<sub>3</sub>Cl, has one carbon.
        "0": "「連鎖」は段階の連鎖であり、炭素原子の鎖ではありません。主生成物の CH<sub>3</sub>Cl の炭素は 1 個です。",
        // EN (option B): Only initiation needs UV light. After that, the propagation steps keep going without it.
        "1": "紫外線が必要なのは開始段階だけです。そのあとは、成長段階は紫外線なしで進み続けます。",
        // EN (option C): Termination steps remove radicals; they make none.
        "2": "停止段階はラジカルを取り除きます。ラジカルをつくることはありません。",
      },
    },

    // ── r3-3-q028 · numeric · challenge · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q028": {
      // EN: <p>2-methylbutane, <span class="chem">CH3CH(CH3)CH2CH3</span>, reacts with chlorine in UV light. How many different monochloro structural isomers, <span class="chem">C5H11Cl</span>, can form?</p>
      stem: "<p>2-メチルブタン <span class=\"chem\">CH3CH(CH3)CH2CH3</span> は、紫外線のもとで塩素と反応します。モノクロロの構造異性体 <span class=\"chem\">C5H11Cl</span> は、異なるものが何種類できますか。</p>",
      hints: [
        // EN: Group the hydrogen atoms by the carbon they are on. Two of the CH<sub>3</sub> groups are equivalent.
        "水素原子を、結合している炭素ごとにグループ分けします。2 つの CH<sub>3</sub> 基は等価です。",
        // EN: Look at: the two CH<sub>3</sub> on C2, the H on C2, the CH<sub>2</sub>, and the CH<sub>3</sub> at the other end.
        "次のものを見ましょう。C2 の 2 つの CH<sub>3</sub>、C2 の H、CH<sub>2</sub>、反対の端の CH<sub>3</sub>。",
      ],
      // EN: <p>Four kinds of H atom give four products:</p><ul><li>a CH<sub>3</sub> on C2 (both are the same): 1-chloro-2-methylbutane</li><li>the H on C2: 2-chloro-2-methylbutane</li><li>the CH<sub>2</sub>: 2-chloro-3-methylbutane</li><li>the CH<sub>3</sub> at the far end: 1-chloro-3-methylbutane</li></ul>
      solution: "<p>4 種類の H 原子から、4 種類の生成物ができます。</p><ul><li>C2 の CH<sub>3</sub>（2 つとも同じ）：1-クロロ-2-メチルブタン</li><li>C2 の H：2-クロロ-2-メチルブタン</li><li>CH<sub>2</sub>：2-クロロ-3-メチルブタン</li><li>遠い端の CH<sub>3</sub>：1-クロロ-3-メチルブタン</li></ul>",
    },

    // ── r3-3-q029 · numeric · challenge · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q029": {
      // EN: <p>Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): C–H 414, Br–Br 193, H–Br 366, C–Br 285. Calculate ΔH for each propagation step in the bromination of methane, and hence ΔH, in <span class="unit">kJ mol-1</span>, for <span class="chem">CH4 + Br2 -> CH3Br + HBr</span>.</p>
      stem: "<p>次の結合エンタルピー (<span class=\"unit\">kJ mol-1</span>) を使います。C–H 414、Br–Br 193、H–Br 366、C–Br 285。メタンの臭素化の各成長段階の ΔH を求め、そこから <span class=\"chem\">CH4 + Br2 -> CH3Br + HBr</span> の ΔH を <span class=\"unit\">kJ mol-1</span> で求めなさい。</p>",
      hints: [
        // EN: Step 1: <span class="chem">CH4 + Br• -> •CH3 + HBr</span>. Step 2: <span class="chem">•CH3 + Br2 -> CH3Br + Br•</span>.
        "段階 1：<span class=\"chem\">CH4 + Br• -> •CH3 + HBr</span>。段階 2：<span class=\"chem\">•CH3 + Br2 -> CH3Br + Br•</span>。",
        // EN: Add the two ΔH values: the radicals cancel.
        "2 つの ΔH を足します。ラジカルは消えます。",
      ],
      // EN: <div class="worked__math">step 1: ΔH = 414 − 366 = +48 <span class="unit">kJ mol-1</span></div><div class="worked__math">step 2: ΔH = 193 − 285 = −92 <span class="unit">kJ mol-1</span></div><div class="worked__math">overall: ΔH = (+48) + (−92) = −44 <span class="unit">kJ mol-1</span></div><p>The first step is endothermic for bromine but exothermic for chlorine (−17 <span class="unit">kJ mol-1</span>), which helps explain why bromine reacts more slowly.</p>
      solution: "<div class=\"worked__math\">段階 1：ΔH = 414 − 366 = +48 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">段階 2：ΔH = 193 − 285 = −92 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">全体：ΔH = (+48) + (−92) = −44 <span class=\"unit\">kJ mol-1</span></div><p>最初の段階は、臭素では吸熱ですが、塩素では発熱 (−17 <span class=\"unit\">kJ mol-1</span>) です。これが、臭素の反応が遅い理由の説明の助けになります。</p>",
    },

    // ── r3-3-q030 · numeric · challenge · SL · Reactivity 3.3.2 · 2 marks
    "r3-3-q030": {
      // EN: <p>The Cl–Cl bond enthalpy is 242 <span class="unit">kJ mol-1</span>. Calculate the <strong>longest</strong> wavelength of light, in nm, that has enough energy to break one Cl–Cl bond. Use <i>E</i> = <i>hc</i>/<i>λ</i>, <i>h</i> = 6.63 × 10<sup>−34</sup> J s, <i>c</i> = 3.00 × 10<sup>8</sup> m s<sup>−1</sup> and <i>N</i><sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>−1</sup>.</p>
      stem: "<p>Cl–Cl の結合エンタルピーは 242 <span class=\"unit\">kJ mol-1</span> です。Cl–Cl 結合 1 本を切るのに十分なエネルギーをもつ光の、<strong>最も長い</strong>波長を nm で求めなさい。<i>E</i> = <i>hc</i>/<i>λ</i>、<i>h</i> = 6.63 × 10<sup>−34</sup> J s、<i>c</i> = 3.00 × 10<sup>8</sup> m s<sup>−1</sup>、<i>N</i><sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>−1</sup> を使います。</p>",
      hints: [
        // EN: First find the energy needed for one bond: divide 242 000 J mol<sup>−1</sup> by N<sub>A</sub>.
        "まず、結合 1 本に必要なエネルギーを求めます。242 000 J mol<sup>−1</sup> を N<sub>A</sub> で割ります。",
        // EN: Then λ = hc / E, in metres. 1 nm = 10<sup>−9</sup> m.
        "次に、λ = hc / E を m で求めます。1 nm = 10<sup>−9</sup> m です。",
      ],
      // EN: <div class="worked__math">E = 242 000 / 6.02 × 10<sup>23</sup> = 4.020 × 10<sup>−19</sup> J</div><div class="worked__math">λ = (6.63 × 10<sup>−34</sup> × 3.00 × 10<sup>8</sup>) / 4.020 × 10<sup>−19</sup> = 4.95 × 10<sup>−7</sup> m</div><div class="worked__math">λ = <b>495 nm</b></div><p>Light of shorter wavelength has more energy per photon. UV light (below about 400 nm) has more than enough, which is why it starts the reaction.</p>
      solution: "<div class=\"worked__math\">E = 242 000 / 6.02 × 10<sup>23</sup> = 4.020 × 10<sup>−19</sup> J</div><div class=\"worked__math\">λ = (6.63 × 10<sup>−34</sup> × 3.00 × 10<sup>8</sup>) / 4.020 × 10<sup>−19</sup> = 4.95 × 10<sup>−7</sup> m</div><div class=\"worked__math\">λ = <b>495 nm</b></div><p>波長が短い光ほど、光子 1 個のエネルギーが大きくなります。紫外線（約 400 nm 以下）には十分すぎるほどのエネルギーがあり、だから反応が始まります。</p>",
    },

    // ── r3-3-q031 · short · challenge · SL · Reactivity 3.3.3 · 3 marks
    "r3-3-q031": {
      // EN: <p>2,2-dimethylpropane, <span class="chem">C(CH3)4</span>, gives only <strong>one</strong> monochloro product when it reacts with chlorine in UV light. Explain why, and write the two propagation steps for its formation.</p>
      stem: "<p>2,2-ジメチルプロパン <span class=\"chem\">C(CH3)4</span> は、紫外線のもとで塩素と反応すると、モノクロロ生成物が<strong>1 種類</strong>しかできません。その理由を説明し、その生成物ができる 2 つの成長段階を書きなさい。</p>",
      hints: [
        // EN: Draw the molecule. How many different kinds of H atom are there?
        "分子を描きましょう。H 原子は何種類ありますか。",
        // EN: The propagation steps follow the same pattern as for methane.
        "成長段階は、メタンの場合と同じ型になります。",
      ],
      // EN: <p>All twelve H atoms are equivalent: each is on one of four identical CH<sub>3</sub> groups joined to the same central carbon. So replacing any one of them gives the same product, <span class="chem">(CH3)3CCH2Cl</span>.</p><p><span class="chem">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span></p><p><span class="chem">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span></p>
      answer: "<p>12 個の H 原子はすべて等価です。どれも、同じ中心の炭素に結合した 4 つの同一の CH<sub>3</sub> 基のどれかについています。したがって、どの 1 つを置き換えても、同じ生成物 <span class=\"chem\">(CH3)3CCH2Cl</span> ができます。</p><p><span class=\"chem\">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span></p><p><span class=\"chem\">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span></p>",
      markscheme: [
        // EN: All the hydrogen atoms are equivalent (all in identical CH<sub>3</sub> groups on the same carbon), so only one monosubstituted product is possible.
        "水素原子はすべて等価（同じ炭素についた同一の CH<sub>3</sub> 基にある）なので、一置換体は 1 種類しかできない。",
        // EN: <span class="chem">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span> (or with C<sub>5</sub>H<sub>12</sub> and C<sub>5</sub>H<sub>11</sub>•).
        "<span class=\"chem\">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span>（C<sub>5</sub>H<sub>12</sub> と C<sub>5</sub>H<sub>11</sub>• を使った式でも可）。",
        // EN: <span class="chem">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span> (or with C<sub>5</sub>H<sub>11</sub>• and C<sub>5</sub>H<sub>11</sub>Cl).
        "<span class=\"chem\">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span>（C<sub>5</sub>H<sub>11</sub>• と C<sub>5</sub>H<sub>11</sub>Cl を使った式でも可）。",
      ],
    },

    // ── r3-3-q032 · mcq · challenge · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q032": {
      // EN: <p>A chemist wants to make mostly chloromethane, with little dichloromethane. Which change helps most?</p>
      stem: "<p>化学者が、ジクロロメタンをあまりつくらず、クロロメタンを主につくりたいと考えています。最も効果的な変更はどれですか。</p>",
      options: [
        // EN: Use a large excess of chlorine.
        "塩素を大過剰にする。",
        // EN: Carry out the reaction in the dark.
        "暗所で反応させる。",
        // EN: Use a large excess of methane.
        "メタンを大過剰にする。",
        // EN: Use bromine instead of chlorine.
        "塩素の代わりに臭素を使う。",
      ],
      // EN: <p>With much more CH<sub>4</sub> than CH<sub>3</sub>Cl in the mixture, a Cl• radical is far more likely to collide with a methane molecule than with a chloromethane molecule, so little further substitution happens.</p>
      solution: "<p>混合物中に CH<sub>3</sub>Cl よりずっと多くの CH<sub>4</sub> があると、Cl• ラジカルは、クロロメタン分子よりメタン分子にはるかに衝突しやすくなるので、さらなる置換はほとんど起こりません。</p>",
      misconception: {
        // EN (option A): Excess chlorine makes further substitution more likely, giving more CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>.
        "0": "塩素が過剰だと、さらなる置換が起こりやすくなり、CH<sub>2</sub>Cl<sub>2</sub>、CHCl<sub>3</sub>、CCl<sub>4</sub> が増えます。",
        // EN (option B): In the dark no Cl• radicals form, so no reaction happens at all.
        "1": "暗所では Cl• ラジカルができないので、反応がまったく起こりません。",
        // EN (option D): Bromine would give bromomethane, not chloromethane.
        "3": "臭素を使うと、クロロメタンではなくブロモメタンができます。",
      },
    },

    // ── r3-3-q033 · mcq · challenge · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q033": {
      // EN: <p>In a mixture of methane and chlorine, UV light breaks Cl–Cl bonds rather than C–H bonds. Bond enthalpies: Cl–Cl 242 <span class="unit">kJ mol-1</span>, C–H 414 <span class="unit">kJ mol-1</span>. Which explanation is correct?</p>
      stem: "<p>メタンと塩素の混合物では、紫外線は C–H 結合ではなく Cl–Cl 結合を切ります。結合エンタルピーは、Cl–Cl 242 <span class=\"unit\">kJ mol-1</span>、C–H 414 <span class=\"unit\">kJ mol-1</span> です。正しい説明はどれですか。</p>",
      options: [
        // EN: The Cl–Cl bond is polar, so it breaks more easily.
        "Cl–Cl 結合は極性があるので、切れやすい。",
        // EN: C–H bonds can only break heterolytically.
        "C–H 結合は、不均等開裂でしか切れない。",
        // EN: Chlorine molecules have unpaired electrons that absorb the light.
        "塩素分子には不対電子があり、それが光を吸収する。",
        // EN: The Cl–Cl bond is weaker, so less energy is needed to break it.
        "Cl–Cl 結合のほうが弱いので、切るのに必要なエネルギーが小さい。",
      ],
      // EN: <p>Breaking Cl–Cl needs 242 <span class="unit">kJ mol-1</span>, much less than the 414 <span class="unit">kJ mol-1</span> for C–H. So the energy from UV light breaks the weaker Cl–Cl bond and makes Cl• radicals.</p>
      solution: "<p>Cl–Cl を切るのに必要なのは 242 <span class=\"unit\">kJ mol-1</span> で、C–H の 414 <span class=\"unit\">kJ mol-1</span> よりずっと小さい値です。そのため、紫外線のエネルギーが、より弱い Cl–Cl 結合を切り、Cl• ラジカルをつくります。</p>",
      misconception: {
        // EN (option A): Cl–Cl is a bond between identical atoms, so it is non-polar.
        "0": "Cl–Cl は同じ原子どうしの結合なので、無極性です。",
        // EN (option B): C–H bonds can break homolytically. A chlorine radical breaks one in the first propagation step.
        "1": "C–H 結合も均等開裂で切れます。最初の成長段階で、塩素ラジカルがその 1 本を切ります。",
        // EN (option C): All the electrons in Cl<sub>2</sub> are paired. The radicals only form after the bond breaks.
        "2": "Cl<sub>2</sub> の電子はすべて対になっています。ラジカルは、結合が切れたあとにできるだけです。",
      },
    },

  }
});
