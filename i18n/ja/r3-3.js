/* r3-3 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-3', {
  strings: {

    // page title (browser tab)
    "3.3 Electron sharing reactions | IB Chem Lab": "3.3 電子を共有する反応 | IB Chem Lab",

    // Electron sharing reactions > page header > p
    "Reactivity 3.3": "Reactivity 3.3",

    // Electron sharing reactions > page header > h1
    "Electron sharing reactions": "電子を共有する反応",

    // Electron sharing reactions > page header > span
    "What happens when a species possesses an unpaired electron?": "不対電子をもつ化学種では、何が起こるでしょうか。",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "できるようにすること",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "Most reactions you have met so far involve ions or pairs of electrons. This short topic is about species with a single, unpaired electron. They are called radicals, and they react fast and in chains.": "これまで学んだ反応の多くは、イオンや電子対が関わるものでした。このトピックでは、電子が 1 個だけ対にならずに残っている化学種を扱います。これをラジカルといい、速く、連鎖的に反応します。",

    // What you need to be able to do > p
    "Everything on this page is for SL and HL students. Tick each item when you can do it without your notes.": "このページの内容は、SL と HL のどちらの生徒にも必要です。ノートを見ずにできるようになったら、項目にチェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "State what a radical is, and explain why radicals are very reactive.": "ラジカルとは何かを述べ、ラジカルの反応性が非常に高い理由を説明する。",

    // What you need to be able to do > checklist > span
    "Identify radicals and write them with a dot for the unpaired electron, for example <span class=\"chem\">Cl•</span> and <span class=\"chem\">•CH3</span>.": "ラジカルを見分け、不対電子を点で表して書く。例：<span class=\"chem\">Cl•</span>、<span class=\"chem\">•CH3</span>。",

    // What you need to be able to do > checklist > span
    "Explain homolytic fission of a halogen, with an equation, and state that it needs UV light or heat.": "ハロゲンの均等開裂を化学反応式で説明し、紫外線または熱が必要であることを述べる。",

    // What you need to be able to do > checklist > span
    "Use fishhook (single-barbed) arrows to show single electrons moving.": "フィッシュフック矢印（片羽矢印）を使って、電子 1 個の移動を示す。",

    // What you need to be able to do > checklist > span
    "Write the initiation step of the reaction between an alkane and a halogen.": "アルカンとハロゲンの反応の開始段階を書く。",

    // What you need to be able to do > checklist > span
    "Write the two propagation steps for an alkane and a halogen.": "アルカンとハロゲンの 2 つの成長段階を書く。",

    // What you need to be able to do > checklist > span
    "Write termination steps, and explain why the reaction gives a mixture of products.": "停止段階を書き、この反応で生成物が混ざり合う理由を説明する。",

    // What you need to be able to do > not needed for IB > data-title attribute
    "All of 3.3 is core": "3.3 はすべてコア内容",

    // What you need to be able to do > not needed for IB > p
    "Reactivity 3.3 has no Additional HL content. SL and HL students learn exactly the same things here.": "Reactivity 3.3 には Additional HL の内容はありません。ここでは SL の生徒も HL の生徒もまったく同じことを学びます。",

    // Radicals: one unpaired electron > data-toc attribute
    "Radicals": "ラジカル",

    // Radicals: one unpaired electron > h2
    "Radicals: one unpaired electron": "ラジカル：不対電子を 1 個もつ化学種",

    // Radicals: one unpaired electron > p
    "In most molecules and ions, every electron is in a pair: a bonding pair or a lone pair. A <dfn data-def=\"A molecular entity that has an unpaired electron.\">radical</dfn> is different. It is a molecular entity that has an <strong>unpaired electron</strong>.": "ほとんどの分子やイオンでは、すべての電子が対になっています。共有電子対か、非共有電子対のどちらかです。<dfn data-def=\"不対電子をもつ分子の実体（化学種）。\">ラジカル <span class=\"en-term\">(radical)</span></dfn>は違います。ラジカルは、<strong>不対電子</strong>をもつ化学種です。",

    // Radicals: one unpaired electron > data-def attribute
    "A molecular entity that has an unpaired electron.": "不対電子をもつ分子の実体（化学種）。",

    // Radicals: one unpaired electron > p
    "An unpaired electron is unstable on its own. A radical reacts quickly with almost any molecule it meets, to pair that electron up again. That is why radicals are <strong>highly reactive</strong>.": "不対電子は、単独では不安定です。ラジカルは、出会ったほとんどどんな分子とも素早く反応して、その電子を再び対にします。これが、ラジカルの<strong>反応性が非常に高い</strong>理由です。",

    // Radicals: one unpaired electron > h3
    "Writing a radical": "ラジカルの書き方",

    // Radicals: one unpaired electron > p
    "Show the unpaired electron with a single dot. Put the dot on the atom that has the unpaired electron.": "不対電子は、点 1 つで表します。点は、不対電子をもつ原子のそばに書きます。",

    // Radicals: one unpaired electron > p
    "The quickest test: count the valence electrons in the species. If the total is <strong>odd</strong>, one electron must be unpaired, so it is a radical. A chlorine atom has 7 valence electrons, so <span class=\"chem\">Cl•</span> is a radical. The methyl radical has 4 + 3 = 7.": "いちばん手軽な見分け方は、化学種の価電子の数を数えることです。合計が<strong>奇数</strong>なら、電子が 1 個は不対になるので、ラジカルです。塩素原子の価電子は 7 個なので、<span class=\"chem\">Cl•</span> はラジカルです。メチルラジカルは 4 + 3 = 7 です。",

    // Radicals: one unpaired electron > aria-label attribute
    "Three species made from chlorine, drawn with their valence electrons. A chlorine radical has three lone pairs and one single unpaired electron: seven valence electrons, an odd number, so it is a radical. A chloride ion has four lone pairs: eight valence electrons, all paired, so it is not a radical. A chlorine molecule has one shared pair and three lone pairs on each atom: all electrons paired, not a radical.": "塩素からできる 3 つの化学種を、価電子とともに描いた図。塩素ラジカルには、非共有電子対が 3 つと、不対電子が 1 個あります。価電子は 7 個で奇数なので、ラジカルです。塩化物イオンには、非共有電子対が 4 つあります。価電子は 8 個で、すべて対になっているので、ラジカルではありません。塩素分子では、共有電子対が 1 つあり、各原子に非共有電子対が 3 つずつあります。電子はすべて対になっているので、ラジカルではありません。",

    // Radicals: one unpaired electron > figure label
    "odd: one unpaired": "奇数：不対電子 1 個",

    // Radicals: one unpaired electron > figure label
    "all paired": "すべて対",

    // Radicals: one unpaired electron > figure label
    // widget string (assets/js/widgets-r3-3.js)
    "radical": "ラジカル",

    // Radicals: one unpaired electron > figure label
    "not a radical": "ラジカルではない",

    // Radicals: one unpaired electron > figcaption
    "Count the electrons. An odd total means an unpaired electron, which makes a radical. Chloride has a charge but no unpaired electron; chlorine radical has an unpaired electron but no charge.": "電子を数えます。合計が奇数なら不対電子があり、ラジカルです。塩化物イオンには電荷はありますが、不対電子はありません。塩素ラジカルには不対電子はありますが、電荷はありません。",

    // Radicals: one unpaired electron > table > caption
    "A radical is not the same as an ion": "ラジカルとイオンは別のもの",

    // Radicals: one unpaired electron > table > th
    "Species": "化学種",

    // Radicals: one unpaired electron > table > th
    // Radicals: one unpaired electron > try it > data-label attribute
    // widget string (assets/js/widgets-r3-3.js)
    "Valence electrons": "価電子",

    // Radicals: one unpaired electron > table > th
    "Charge": "電荷",

    // Radicals: one unpaired electron > table > th
    "Radical?": "ラジカル？",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">Cl•</span>": "<span class=\"chem\">Cl•</span>",

    // Radicals: one unpaired electron > table > td
    "none": "なし",

    // Radicals: one unpaired electron > table > td
    "yes: one unpaired electron": "はい：不対電子が 1 個",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">Cl-</span>": "<span class=\"chem\">Cl-</span>",

    // Radicals: one unpaired electron > table > td
    "no: four pairs": "いいえ：電子対が 4 つ",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">•CH3</span>": "<span class=\"chem\">•CH3</span>",

    // Radicals: one unpaired electron > table > td
    "yes": "はい",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">CH3+</span>": "<span class=\"chem\">CH3+</span>",

    // Radicals: one unpaired electron > table > td
    "no: three bonding pairs": "いいえ：共有電子対が 3 つ",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">NO</span>": "<span class=\"chem\">NO</span>",

    // Radicals: one unpaired electron > table > td
    "yes: an odd total, even with no dot written": "はい：点が書かれていなくても、合計は奇数",

    // Radicals: one unpaired electron > common mistake > p
    "A radical is not an ion. <span class=\"chem\">Cl-</span> has a charge but all its electrons are paired, so it is not a radical. <span class=\"chem\">Cl•</span> has no charge but has an unpaired electron. The dot, not a charge, is what matters.": "ラジカルはイオンではありません。<span class=\"chem\">Cl-</span> は電荷をもちますが、電子はすべて対になっているので、ラジカルではありません。<span class=\"chem\">Cl•</span> は電荷をもちませんが、不対電子があります。大切なのは電荷ではなく、点（不対電子）です。",

    // Radicals: one unpaired electron > exam tip (shown in English + translation) > p
    "Always draw the dot. An answer of \"Cl\" for a chlorine radical does not score. Writing <span class=\"chem\">•CH3</span> puts the dot next to the carbon, where the unpaired electron is; <span class=\"chem\">CH3•</span> is also widely used.": "点は必ず書きましょう。塩素ラジカルを「Cl」と答えても点は取れません。<span class=\"chem\">•CH3</span> と書くと、点が不対電子のある炭素のそばに置かれます。<span class=\"chem\">CH3•</span> という書き方もよく使われます。",

    // Radicals: one unpaired electron > widget > data-title attribute
    "Radical or not?": "ラジカルか、そうでないか",

    // Radicals: one unpaired electron > widget > data-kicker attribute
    "Practice": "練習",

    // Radicals: one unpaired electron > widget > figcaption
    "The formula is shown without a dot. Count the valence electrons, allow for any charge, then decide. Watch out for ions: a charge alone does not make a radical.": "式は点なしで示されています。価電子を数え、電荷の分も考えてから判断しましょう。イオンに注意してください。電荷があるだけでは、ラジカルにはなりません。",

    // Radicals: one unpaired electron > try it > p
    "How many valence electrons are there in the ethyl radical, <span class=\"chem\">•C2H5</span>? Is the number odd or even?": "エチルラジカル <span class=\"chem\">•C2H5</span> の価電子は何個ですか。その数は奇数ですか、偶数ですか。",

    // Radicals: one unpaired electron > try it > li
    "Carbon has 4 valence electrons and hydrogen has 1.": "炭素の価電子は 4 個、水素は 1 個です。",

    // Radicals: one unpaired electron > try it > p
    "13 is odd, so one electron is unpaired: the ethyl group is a radical.": "13 は奇数なので、電子が 1 個は不対です。エチル基はラジカルです。",

    // Radicals: one unpaired electron > data-title attribute
    "Radicals: quick check": "ラジカル：確認問題",

    // Homolytic fission makes radicals > data-toc attribute
    // Homolytic fission makes radicals > figure label
    "Homolytic fission": "均等開裂",

    // Homolytic fission makes radicals > h2
    "Homolytic fission makes radicals": "均等開裂でラジカルができる",

    // Homolytic fission makes radicals > p
    "A covalent bond is a shared pair of electrons. When the bond breaks, the pair can be split in two ways.": "共有結合は、共有された電子対です。結合が切れるとき、この電子対は 2 通りの分かれ方をします。",

    // Homolytic fission makes radicals > p
    "In <dfn data-def=\"Breaking of a covalent bond in which each fragment takes one of the two bonding electrons, forming two radicals.\">homolytic fission</dfn>, the bond breaks evenly. Each atom takes back <strong>one</strong> of the two bonding electrons. Two radicals form.": "<dfn data-def=\"共有結合が切れるとき、2 つの断片がそれぞれ結合電子 2 個のうち 1 個ずつを受け取り、2 つのラジカルができること。\">均等開裂 <span class=\"en-term\">(homolytic fission)</span></dfn>では、結合が均等に切れます。各原子は、2 個の結合電子のうち<strong>1 個</strong>ずつを取り戻します。2 つのラジカルができます。",

    // Homolytic fission makes radicals > data-def attribute
    "Breaking of a covalent bond in which each fragment takes one of the two bonding electrons, forming two radicals.": "共有結合が切れるとき、2 つの断片がそれぞれ結合電子 2 個のうち 1 個ずつを受け取り、2 つのラジカルができること。",

    // Homolytic fission makes radicals > p
    "Halogen molecules split like this when they absorb energy from <strong>ultraviolet (UV) light</strong> or are heated:": "ハロゲン分子は、<strong>紫外線 (UV)</strong> のエネルギーを吸収するか、加熱されると、次のように分かれます。",

    // Homolytic fission makes radicals > p
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span> &nbsp; (UV light or heat)": "<span class=\"chem\">Cl2 -&gt; 2Cl•</span> &nbsp; (紫外線または加熱)",

    // Homolytic fission makes radicals > aria-label attribute
    "Homolytic fission of chlorine. The shared pair of electrons sits between two Cl atoms. Two fishhook arrows start at the bond: one curves to the left Cl, one to the right Cl. The products are two chlorine radicals.": "塩素の均等開裂を表した図。共有電子対は 2 つの Cl 原子の間にあります。結合から 2 本のフィッシュフック矢印が出ていて、1 本は左の Cl に、もう 1 本は右の Cl に向かって曲がっています。生成物は 2 つの塩素ラジカルです。",

    // Homolytic fission makes radicals > figure label
    "UV": "UV",

    // Homolytic fission makes radicals > figcaption
    "Each fishhook arrow has a single barb. It shows <strong>one</strong> electron moving. The arrow starts at the bond and ends at the atom that keeps that electron.": "フィッシュフック矢印には、矢じりが片側にだけあります。これは<strong>電子 1 個</strong>の移動を表します。矢印は結合から出て、その電子を受け取る原子で終わります。",

    // Homolytic fission makes radicals > key idea > p
    "Half an arrowhead means one electron. A full arrowhead means a pair. Homolytic fission always needs two fishhook arrows, one for each electron of the pair.": "半分の矢じりは電子 1 個、全部の矢じりは電子対を表します。均等開裂では、電子対の電子 1 個ずつに対応して、フィッシュフック矢印が必ず 2 本必要です。",

    // Homolytic fission makes radicals > h3
    "Why the halogen bond breaks, not a C–H bond": "C–H 結合ではなく、ハロゲンの結合が切れる理由",

    // Homolytic fission makes radicals > p
    "In a mixture of methane and chlorine, UV light breaks the Cl–Cl bonds. The Cl–Cl bond (242 <span class=\"unit\">kJ mol-1</span>) is much weaker than a C–H bond (414 <span class=\"unit\">kJ mol-1</span>), so it needs less energy to break. Bromine is similar: the Br–Br bond (193 <span class=\"unit\">kJ mol-1</span>) is weaker still.": "メタンと塩素の混合物では、紫外線が Cl–Cl 結合を切ります。Cl–Cl 結合 (242 <span class=\"unit\">kJ mol-1</span>) は C–H 結合 (414 <span class=\"unit\">kJ mol-1</span>) よりずっと弱いので、切るのに必要なエネルギーが小さくなります。臭素も同様で、Br–Br 結合 (193 <span class=\"unit\">kJ mol-1</span>) はさらに弱い結合です。",

    // Homolytic fission makes radicals > data booklet note > p
    "Average bond enthalpies, including C–H, Cl–Cl and Br–Br, are in the data booklet. You will use them in Reactivity 1.2, and below to find the enthalpy change of each step.": "C–H、Cl–Cl、Br–Br を含む平均結合エンタルピーは、データブックレットに載っています。Reactivity 1.2 で使いますし、このページの後半でも各段階のエンタルピー変化を求めるのに使います。",

    // Homolytic fission makes radicals > aria-label attribute
    "A bar chart of average bond enthalpies in kilojoules per mole: bromine–bromine 193, chlorine–chlorine 242, carbon–hydrogen 414. The two halogen bars are highlighted because they are the bonds broken by ultraviolet light in initiation. The weaker the bond, the less energy is needed to break it.": "平均結合エンタルピーを kJ/mol で表した棒グラフ。臭素–臭素 193、塩素–塩素 242、炭素–水素 414。2 つのハロゲンの棒は、開始段階で紫外線によって切れる結合なので、強調されています。結合が弱いほど、切るのに必要なエネルギーは小さくなります。",

    // Homolytic fission makes radicals > figure label
    "broken in initiation": "開始段階で切れる",

    // Homolytic fission makes radicals > figcaption
    "Why UV light breaks the halogen bond first: Br–Br and Cl–Cl are much weaker than C–H, so photons of lower energy are enough. Average bond enthalpies from the data booklet.": "紫外線がまずハロゲンの結合を切る理由：Br–Br と Cl–Cl は C–H よりずっと弱いので、エネルギーの小さい光子で足ります。平均結合エンタルピーはデータブックレットの値です。",

    // Homolytic fission makes radicals > h3
    "The other way to break a bond": "結合が切れるもう 1 つの仕方",

    // Homolytic fission makes radicals > p
    "A bond can also break <em>unevenly</em>, with one atom taking both electrons. That is <strong>heterolytic fission</strong>. It makes ions, not radicals, and it is drawn with one full curly arrow. You meet it in Reactivity 3.4. Use the next diagram to compare the two.": "結合は<em>不均等</em>に切れることもあり、このとき一方の原子が電子を 2 個とも受け取ります。これが<strong>不均等開裂</strong>です。ラジカルではなくイオンができ、完全な曲がった矢印 1 本で表します。Reactivity 3.4 で学びます。次の図で、2 つを比べましょう。",

    // Homolytic fission makes radicals > aria-label attribute
    "Two ways to break a bond, side by side. Homolytic fission of Cl–Cl: two single-barbed fishhook arrows start at the shared pair and curve one to each chlorine atom, so each atom keeps one electron and two chlorine radicals form. Heterolytic fission of H–Br: one full-headed curly arrow starts at the shared pair and ends on the bromine atom, which keeps both electrons, so a hydrogen ion and a bromide ion form.": "結合の切れ方 2 通りを並べた図。Cl–Cl の均等開裂：共有電子対から片羽のフィッシュフック矢印が 2 本出て、1 本ずつ塩素原子に向かって曲がります。各原子が電子を 1 個ずつ受け取り、2 つの塩素ラジカルができます。H–Br の不均等開裂：共有電子対から全部の矢じりをもつ曲がった矢印が 1 本出て、臭素原子で終わります。臭素原子が電子を 2 個とも受け取り、水素イオンと臭化物イオンができます。",

    // Homolytic fission makes radicals > figure label
    "Heterolytic fission": "不均等開裂",

    // Homolytic fission makes radicals > figure label
    "one electron to each atom: two radicals": "各原子に電子 1 個：ラジカル 2 つ",

    // Homolytic fission makes radicals > figure label
    "half-headed (fishhook) arrows": "片羽矢印",

    // Homolytic fission makes radicals > figure label
    "both electrons to Br: two ions": "電子 2 個とも Br へ：イオン 2 つ",

    // Homolytic fission makes radicals > figure label
    "full-headed curly arrow": "全部の矢じりの曲がった矢印",

    // Homolytic fission makes radicals > figcaption
    "Homolytic fission splits the shared pair one electron each (half-headed arrows, radicals). Heterolytic fission gives both electrons to one atom (a full-headed arrow, ions). Heterolytic fission is the start of the electron-pair reactions in Reactivity 3.4.": "均等開裂では、共有電子対が 1 個ずつに分かれます（半分の矢じりの矢印、ラジカル）。不均等開裂では、電子 2 個とも一方の原子に渡ります（全部の矢じりの矢印、イオン）。不均等開裂は、Reactivity 3.4 の電子対の反応の出発点です。",

    // Homolytic fission makes radicals > widget > data-title attribute
    "Breaking a bond, step by step": "結合が切れるようすを、順に見る",

    // Homolytic fission makes radicals > widget > figcaption
    "Choose a bond and a type of fission, then press Next step. Compare the arrows (one barb or two), how many electrons each fragment takes, and whether radicals or ions form.": "結合と開裂の種類を選んで、「次の段階」を押しましょう。矢印（矢じりが片側か両側か）、各断片が受け取る電子の数、ラジカルとイオンのどちらができるかを比べてください。",

    // Homolytic fission makes radicals > aria-label attribute
    "Three ways two radicals can meet. Each radical has one unpaired electron, shown as a dot. The two dots pair up to form a new single bond and no radical is left. Chlorine plus chlorine gives Cl2. Methyl plus chlorine gives chloromethane. Methyl plus methyl gives ethane, which was not in the starting mixture.": "2 つのラジカルが出会う 3 通りの図。各ラジカルには、点で示された不対電子が 1 個あります。2 つの点が対になって新しい単結合ができ、ラジカルは残りません。塩素と塩素で Cl2 ができます。メチルと塩素でクロロメタンができます。メチルとメチルでエタンができますが、これは最初の混合物にはなかったものです。",

    // Homolytic fission makes radicals > figure label
    "chain ends": "連鎖が終わる",

    // Homolytic fission makes radicals > figure label
    "ethane: a by-product": "エタン：副生成物",

    // Homolytic fission makes radicals > figcaption
    "Termination: the two unpaired electrons pair up. Count the radicals: two are used and none is made, so that chain ends. Ethane is a tell-tale by-product that shows termination happened.": "停止：2 つの不対電子が対になります。ラジカルを数えると、2 個が使われ、できるものはないので、その連鎖は終わります。エタンは、停止が起こった証拠となる副生成物です。",

    // Homolytic fission makes radicals > table > caption
    "Homolytic and heterolytic fission": "均等開裂と不均等開裂",

    // Homolytic fission makes radicals > table > th
    "Homolytic": "均等開裂",

    // Homolytic fission makes radicals > table > th
    "Heterolytic": "不均等開裂",

    // Homolytic fission makes radicals > table > th
    "Bonding electrons": "結合電子",

    // Homolytic fission makes radicals > table > td
    "one to each fragment": "各断片に 1 個ずつ",

    // Homolytic fission makes radicals > table > td
    "both to one fragment": "片方の断片に 2 個とも",

    // Homolytic fission makes radicals > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "Products": "生成物",

    // Homolytic fission makes radicals > table > td
    "two radicals": "ラジカル 2 つ",

    // Homolytic fission makes radicals > table > td
    "a positive ion and a negative ion": "陽イオンと陰イオン",

    // Homolytic fission makes radicals > table > th
    "Arrows": "矢印",

    // Homolytic fission makes radicals > table > td
    "two fishhook arrows": "フィッシュフック矢印 2 本",

    // Homolytic fission makes radicals > table > td
    "one full curly arrow": "完全な曲がった矢印 1 本",

    // Homolytic fission makes radicals > table > th
    "Example": "例",

    // Homolytic fission makes radicals > table > td
    "<span class=\"chem\">Br2 -&gt; 2Br•</span>": "<span class=\"chem\">Br2 -&gt; 2Br•</span>",

    // Homolytic fission makes radicals > table > td
    "<span class=\"chem\">HBr -&gt; H+ + Br-</span>": "<span class=\"chem\">HBr -&gt; H+ + Br-</span>",

    // Homolytic fission makes radicals > exam tip (shown in English + translation) > p
    "For \"explain the initiation step\", give three things: the equation <span class=\"chem\">Cl2 -&gt; 2Cl•</span>, the condition (UV light), and the type of bond breaking (homolytic fission: each atom takes one electron).": "「開始段階を説明せよ」では、3 つのことを書きます。反応式 <span class=\"chem\">Cl2 -&gt; 2Cl•</span>、条件（紫外線）、結合の切れ方の種類（均等開裂：各原子が電子を 1 個ずつ受け取る）です。",

    // Homolytic fission makes radicals > data-title attribute
    "Homolytic fission: quick check": "均等開裂：確認問題",

    // Radical substitution of alkanes > data-toc attribute
    "Radical substitution": "ラジカル置換",

    // Radical substitution of alkanes > h2
    "Radical substitution of alkanes": "アルカンのラジカル置換反応",

    // Radical substitution of alkanes > p
    "Alkanes are unreactive. Their C–C and C–H bonds are strong and almost non-polar, so ions and polar reagents leave them alone. Radicals are reactive enough to attack them.": "アルカンは反応しにくい物質です。C–C 結合と C–H 結合は強く、ほとんど極性がないので、イオンや極性のある試薬は反応しません。ラジカルは、アルカンを攻撃できるほど反応性が高い化学種です。",

    // Radical substitution of alkanes > p
    "In UV light, methane and chlorine react. A hydrogen atom is <strong>substituted</strong> (replaced) by a chlorine atom:": "紫外線のもとで、メタンと塩素が反応します。水素原子が塩素原子に<strong>置換</strong>（置き換え）されます。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span> &nbsp; (UV light)": "<span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span> &nbsp; (紫外線)",

    // Radical substitution of alkanes > p
    "The reaction is called <dfn>radical substitution</dfn>. It does not happen in one step. It happens as a <strong>chain reaction</strong> in three stages.": "この反応は、<dfn>ラジカル置換 <span class=\"en-term\">(radical substitution)</span></dfn>とよばれます。1 段階では進みません。3 つの段階からなる<strong>連鎖反応</strong>として進みます。",

    // Radical substitution of alkanes > h3
    "1. Initiation: radicals are made": "1. 開始：ラジカルができる",

    // Radical substitution of alkanes > p
    "UV light breaks some Cl–Cl bonds by homolytic fission.": "紫外線が、一部の Cl–Cl 結合を均等開裂で切ります。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>": "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>",

    // Radical substitution of alkanes > h3
    "2. Propagation: radicals react, and new radicals form": "2. 成長：ラジカルが反応し、新しいラジカルができる",

    // Radical substitution of alkanes > p
    "A chlorine radical takes a hydrogen atom from methane. The products are hydrogen chloride and a methyl radical.": "塩素ラジカルが、メタンから水素原子を奪います。生成物は塩化水素とメチルラジカルです。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">CH4 + Cl• -&gt; •CH3 + HCl</span>": "<span class=\"chem\">CH4 + Cl• -&gt; •CH3 + HCl</span>",

    // Radical substitution of alkanes > p
    "The methyl radical takes a chlorine atom from a chlorine molecule. This makes the product, chloromethane, and a <strong>new</strong> chlorine radical.": "メチルラジカルが、塩素分子から塩素原子を奪います。これで生成物のクロロメタンと、<strong>新しい</strong>塩素ラジカルができます。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + Cl2 -&gt; CH3Cl + Cl•</span>": "<span class=\"chem\">•CH3 + Cl2 -&gt; CH3Cl + Cl•</span>",

    // Radical substitution of alkanes > p
    "That new <span class=\"chem\">Cl•</span> can start the first propagation step again. So the two steps repeat in a cycle, and one radical from initiation can make thousands of product molecules. That is why it is a chain reaction. Add the two propagation steps and cancel the radicals: you get the overall equation.": "この新しい <span class=\"chem\">Cl•</span> は、最初の成長段階をもう一度始められます。つまり、2 つの段階が循環して繰り返され、開始段階でできたラジカル 1 個から、何千個もの生成物分子ができることがあります。これが連鎖反応といわれる理由です。2 つの成長段階を足してラジカルを消すと、全体の反応式になります。",

    // Radical substitution of alkanes > aria-label attribute
    "The radical chain reaction of methane with chlorine as a cycle. At the top, initiation: UV light splits Cl2 into two Cl radicals, which enter the loop. In propagation step one, methane and a Cl radical give a methyl radical and HCl. The methyl radical passes down to propagation step two, where it reacts with Cl2 to give chloromethane and a new Cl radical. The new Cl radical returns up the left side to step one, so the loop repeats. Termination, at the bottom, happens when two radicals meet: Cl and Cl give Cl2, methyl and Cl give chloromethane, two methyls give ethane.": "メタンと塩素のラジカル連鎖反応を循環で表した図。上の開始段階では、紫外線が Cl2 を 2 つの Cl ラジカルに分け、これが輪に入ります。成長段階 1 では、メタンと Cl ラジカルから、メチルラジカルと HCl ができます。メチルラジカルは下の成長段階 2 に進み、Cl2 と反応してクロロメタンと新しい Cl ラジカルができます。新しい Cl ラジカルは左側を上って段階 1 に戻るので、輪が繰り返されます。下の停止は、2 つのラジカルが出会うと起こります。Cl と Cl で Cl2、メチルと Cl でクロロメタン、メチル 2 つでエタンができます。",

    // Radical substitution of alkanes > figure label
    "Initiation (UV light)": "開始（紫外線）",

    // Radical substitution of alkanes > figure label
    "Propagation 1": "成長 1",

    // Radical substitution of alkanes > figure label
    "Propagation 2": "成長 2",

    // Radical substitution of alkanes > figure label
    "two radicals meet": "ラジカル 2 つが出会う",

    // Radical substitution of alkanes > figure label
    "Termination: no radical left": "停止：ラジカルが残らない",

    // Radical substitution of alkanes > figcaption
    "The chain as a cycle. Each trip round the loop makes one molecule of product and one new chlorine radical, so one initiation can drive thousands of trips. The chain only stops when termination removes radicals.": "循環として見た連鎖。輪を 1 周するごとに、生成物 1 分子と新しい塩素ラジカル 1 個ができるので、1 回の開始で何千周も進むことがあります。連鎖が止まるのは、停止段階でラジカルが取り除かれたときだけです。",

    // Radical substitution of alkanes > h3
    "3. Termination: radicals are removed": "3. 停止：ラジカルが取り除かれる",

    // Radical substitution of alkanes > p
    "When two radicals meet, their unpaired electrons pair up and form a bond. No radical is left, so that chain stops.": "2 つのラジカルが出会うと、不対電子どうしが対になって結合ができます。ラジカルが残らないので、その連鎖は止まります。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">Cl• + Cl• -&gt; Cl2</span>": "<span class=\"chem\">Cl• + Cl• -&gt; Cl2</span>",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + Cl• -&gt; CH3Cl</span>": "<span class=\"chem\">•CH3 + Cl• -&gt; CH3Cl</span>",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + •CH3 -&gt; C2H6</span>": "<span class=\"chem\">•CH3 + •CH3 -&gt; C2H6</span>",

    // Radical substitution of alkanes > table > caption
    "Counting radicals tells you the type of step": "ラジカルの数で、段階の種類がわかる",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "Step": "段階",

    // Radical substitution of alkanes > table > th
    "Radicals used": "使われるラジカル",

    // Radical substitution of alkanes > table > th
    "Radicals made": "できるラジカル",

    // Radical substitution of alkanes > table > th
    "Effect": "はたらき",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "initiation": "開始",

    // Radical substitution of alkanes > table > td
    "starts chains": "連鎖を始める",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "propagation": "成長",

    // Radical substitution of alkanes > table > td
    "keeps the chain going and makes the product": "連鎖を続けさせ、生成物をつくる",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "termination": "停止",

    // Radical substitution of alkanes > table > td
    "ends a chain": "連鎖を終わらせる",

    // Radical substitution of alkanes > common mistake > p
    "A common wrong propagation step is <span class=\"chem\">CH4 + Cl• -&gt; CH3Cl + H•</span>. Hydrogen radicals are not formed. The chlorine radical takes a <em>hydrogen atom</em> and makes <span class=\"chem\">HCl</span>, leaving <span class=\"chem\">•CH3</span>.": "成長段階としてよくある間違いが、<span class=\"chem\">CH4 + Cl• -&gt; CH3Cl + H•</span> です。水素ラジカルはできません。塩素ラジカルは<em>水素原子</em>を奪って <span class=\"chem\">HCl</span> をつくり、<span class=\"chem\">•CH3</span> が残ります。",

    // Radical substitution of alkanes > h3
    "Why you get a mixture of products": "生成物が混ざる理由",

    // Radical substitution of alkanes > li
    "<strong>Further substitution.</strong> Chloromethane still has C–H bonds. A chlorine radical can attack it too, giving <span class=\"chem\">CH2Cl2</span>, then <span class=\"chem\">CHCl3</span> and <span class=\"chem\">CCl4</span>.": "<strong>さらなる置換。</strong>クロロメタンにも C–H 結合が残っています。塩素ラジカルはこれも攻撃でき、<span class=\"chem\">CH2Cl2</span>、さらに <span class=\"chem\">CHCl3</span> と <span class=\"chem\">CCl4</span> ができます。",

    // Radical substitution of alkanes > li
    "<strong>Termination products.</strong> Two methyl radicals give ethane, <span class=\"chem\">C2H6</span>, which was not in the starting mixture.": "<strong>停止段階の生成物。</strong>メチルラジカル 2 つからエタン <span class=\"chem\">C2H6</span> ができます。これは最初の混合物にはなかった物質です。",

    // Radical substitution of alkanes > li
    "<strong>Different hydrogen atoms.</strong> In a larger alkane, the halogen can replace different H atoms. Propane gives both 1-chloropropane and 2-chloropropane.": "<strong>異なる水素原子。</strong>大きなアルカンでは、ハロゲンはいろいろな H 原子を置き換えることができます。プロパンからは、1-クロロプロパンと 2-クロロプロパンの両方ができます。",

    // Radical substitution of alkanes > p
    "So radical substitution is not a clean way to make one product. Using a large excess of the alkane makes the monosubstituted product the main one, because a chlorine radical then usually meets an alkane molecule, not a product molecule.": "つまり、ラジカル置換は、1 種類の生成物をきれいにつくる方法ではありません。アルカンを大過剰にすると、一置換体が主生成物になります。塩素ラジカルが、生成物の分子ではなくアルカンの分子に出会うことがほとんどになるからです。",

    // Radical substitution of alkanes > widget > data-title attribute
    "Radical chain workbench": "ラジカル連鎖ワークベンチ",

    // Radical substitution of alkanes > widget > figcaption
    "Work through the three tasks for each reaction. In task 1, two of the steps are not part of the mechanism at all: counting radicals alone will not catch them.": "反応ごとに、3 つの課題に取り組みましょう。課題 1 には、反応の機構にまったく含まれない段階が 2 つあります。ラジカルの数を数えるだけでは見つかりません。",

    // Radical substitution of alkanes > worked example > h3
    "The mechanism for ethane and bromine": "エタンと臭素の反応機構",

    // Radical substitution of alkanes > worked example > p
    "Ethane reacts with bromine in UV light to form bromoethane. Write equations for the initiation step, the two propagation steps and one termination step that forms an unexpected hydrocarbon.": "エタンは、紫外線のもとで臭素と反応してブロモエタンになります。開始段階、2 つの成長段階、および予想外の炭化水素ができる停止段階 1 つの反応式を書きなさい。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Initiation": "開始",

    // Radical substitution of alkanes > worked example > p
    "UV light breaks the weakest bond, Br–Br, homolytically.": "紫外線が、いちばん弱い結合 Br–Br を均等開裂で切ります。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "First propagation step": "最初の成長段階",

    // Radical substitution of alkanes > worked example > p
    "The halogen radical takes an H atom from the alkane: HBr and an alkyl radical form.": "ハロゲンラジカルがアルカンから H 原子を奪います。HBr とアルキルラジカルができます。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Second propagation step": "2 番目の成長段階",

    // Radical substitution of alkanes > worked example > p
    "The alkyl radical takes a Br atom from Br<sub>2</sub>, making the product and a new Br•.": "アルキルラジカルが Br<sub>2</sub> から Br 原子を奪い、生成物と新しい Br• ができます。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Termination giving a hydrocarbon": "炭化水素ができる停止",

    // Radical substitution of alkanes > worked example > p
    "Two ethyl radicals pair their electrons. The C4 chain is the unexpected product.": "2 つのエチルラジカルが電子を対にします。C4 の炭素鎖が、予想外の生成物です。",

    // Radical substitution of alkanes > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-3.js)
    "Check": "確認",

    // Radical substitution of alkanes > worked example > p
    "Each propagation step has one radical on each side; the termination step has none on the right.": "成長段階では、どちらも両辺にラジカルが 1 個ずつあります。停止段階では、右辺にラジカルがありません。",

    // Radical substitution of alkanes > worked example > maths line
    "propagation: 1 radical → 1 radical; termination: 2 radicals → 0": "成長：ラジカル 1 個 → 1 個; 停止：ラジカル 2 個 → 0",

    // Radical substitution of alkanes > worked example > p
    "<span class=\"chem\">Br2 -&gt; 2Br•</span>; <span class=\"chem\">C2H6 + Br• -&gt; •C2H5 + HBr</span>; <span class=\"chem\">•C2H5 + Br2 -&gt; C2H5Br + Br•</span>; <span class=\"chem\">•C2H5 + •C2H5 -&gt; C4H10</span> (butane).": "<span class=\"chem\">Br2 -&gt; 2Br•</span>; <span class=\"chem\">C2H6 + Br• -&gt; •C2H5 + HBr</span>; <span class=\"chem\">•C2H5 + Br2 -&gt; C2H5Br + Br•</span>; <span class=\"chem\">•C2H5 + •C2H5 -&gt; C4H10</span> （ブタン）.",

    // Radical substitution of alkanes > aria-label attribute
    "A ladder of products from repeated chlorination of methane. Methane, CH4, goes to chloromethane CH3Cl, then dichloromethane CH2Cl2, then trichloromethane CHCl3, then tetrachloromethane CCl4. Each step down needs another chlorine molecule and gives HCl. Ethane, C2H6, can also appear from termination.": "メタンを繰り返し塩素化してできる生成物の階段を表した図。メタン CH4 から、クロロメタン CH3Cl、ジクロロメタン CH2Cl2、トリクロロメタン CHCl3、テトラクロロメタン CCl4 の順に進みます。1 段進むごとに、塩素分子がもう 1 個必要で、HCl ができます。エタン C2H6 も、停止段階でできることがあります。",

    // Radical substitution of alkanes > figure label
    "methane": "メタン",

    // Radical substitution of alkanes > figure label
    "chloromethane": "クロロメタン",

    // Radical substitution of alkanes > figure label
    "dichloromethane": "ジクロロメタン",

    // Radical substitution of alkanes > figure label
    "trichloromethane": "トリクロロメタン",

    // Radical substitution of alkanes > figure label
    "tetrachloromethane": "テトラクロロメタン",

    // Radical substitution of alkanes > figcaption
    "Why radical substitution gives a mixture. A chlorine radical cannot tell chloromethane from methane, so substitution continues down the ladder. A large excess of alkane keeps the first product the main one.": "ラジカル置換で混合物ができる理由。塩素ラジカルは、クロロメタンとメタンを区別できないので、置換は階段を下って続きます。アルカンを大過剰にすると、最初の生成物が主生成物のままになります。",

    // Radical substitution of alkanes > h3
    "Energy changes in the propagation steps": "成長段階のエネルギー変化",

    // Radical substitution of alkanes > p
    "You can find the enthalpy change of each step from bond enthalpies (Reactivity 1.2): bonds broken minus bonds formed. A radical has no bond to break where its dot is, so only the bonds that change count.": "各段階のエンタルピー変化は、結合エンタルピーから求められます (Reactivity 1.2)。切れる結合の合計から、できる結合の合計を引きます。ラジカルは、点の位置に切るべき結合がないので、変化する結合だけを数えます。",

    // Radical substitution of alkanes > aria-label attribute
    "An energy-level staircase for the two propagation steps of chlorination of methane. The start, CH4 plus Cl radical plus Cl2, is at zero. After step one, methyl radical plus HCl plus Cl2, the level is 17 kilojoules per mole lower. After step two, CH3Cl plus HCl plus a Cl radical, the level is a further 82 lower. The overall change is minus 99 kilojoules per mole.": "メタンの塩素化の 2 つの成長段階を表したエネルギー準位の階段。出発点の CH4 + Cl ラジカル + Cl2 を 0 とします。段階 1 のあと、メチルラジカル + HCl + Cl2 の準位は 17 kJ/mol 低くなります。段階 2 のあと、CH3Cl + HCl + Cl ラジカルの準位は、さらに 82 低くなります。全体の変化は −99 kJ/mol です。",

    // Radical substitution of alkanes > figure label
    "enthalpy ↑": "H ↑",

    // Radical substitution of alkanes > figure label
    "overall": "全体",

    // Radical substitution of alkanes > figcaption
    "Both propagation steps are exothermic, so the chain keeps running once started. Bond enthalpies give ΔH = (bonds broken) − (bonds formed). Activation energies are not shown.": "2 つの成長段階はどちらも発熱なので、いったん始まれば連鎖は進み続けます。結合エンタルピーから、ΔH = (切れる結合) − (できる結合) となります。活性化エネルギーは示していません。",

    // Radical substitution of alkanes > worked example > h3
    "Enthalpy change of the propagation steps for chlorine": "塩素の成長段階のエンタルピー変化",

    // Radical substitution of alkanes > worked example > p
    "Use these bond enthalpies, in <span class=\"unit\">kJ mol-1</span>: C–H 414, Cl–Cl 242, H–Cl 431, C–Cl 324. Calculate ΔH for each propagation step in the chlorination of methane, and show that they add up to ΔH for <span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span>.": "次の結合エンタルピー (<span class=\"unit\">kJ mol-1</span>) を使います。C–H 414、Cl–Cl 242、H–Cl 431、C–Cl 324。メタンの塩素化の各成長段階の ΔH を求め、それらの和が <span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span> の ΔH になることを示しなさい。",

    // Radical substitution of alkanes > worked example > p
    "One C–H bond breaks; one H–Cl bond forms.": "C–H 結合が 1 本切れ、H–Cl 結合が 1 本できます。",

    // Radical substitution of alkanes > worked example > p
    "One Cl–Cl bond breaks; one C–Cl bond forms.": "Cl–Cl 結合が 1 本切れ、C–Cl 結合が 1 本できます。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Add the two steps": "2 つの段階を足す",

    // Radical substitution of alkanes > worked example > p
    "The radicals cancel when you add the steps, so the ΔH values add too (Hess's law).": "段階を足すとラジカルが消えるので、ΔH の値も足し合わせられます（ヘスの法則）。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Check against the overall equation": "全体の反応式と照らし合わせる",

    // Radical substitution of alkanes > worked example > p
    "Overall, one C–H and one Cl–Cl break; one C–Cl and one H–Cl form.": "全体では、C–H と Cl–Cl が 1 本ずつ切れ、C–Cl と H–Cl が 1 本ずつできます。",

    // Radical substitution of alkanes > worked example > p
    "−17 <span class=\"unit\">kJ mol-1</span> and −82 <span class=\"unit\">kJ mol-1</span>; total −99 <span class=\"unit\">kJ mol-1</span>. Both propagation steps are exothermic.": "−17 <span class=\"unit\">kJ mol-1</span> と −82 <span class=\"unit\">kJ mol-1</span>。合計は −99 <span class=\"unit\">kJ mol-1</span>。2 つの成長段階はどちらも発熱です。",

    // Radical substitution of alkanes > try it > p
    "For bromine, use C–H 414, Br–Br 193, H–Br 366 and C–Br 285 <span class=\"unit\">kJ mol-1</span>. Calculate ΔH for the first propagation step, <span class=\"chem\">CH4 + Br• -&gt; •CH3 + HBr</span>. Include the sign.": "臭素では、C–H 414、Br–Br 193、H–Br 366、C–Br 285 <span class=\"unit\">kJ mol-1</span> を使います。最初の成長段階 <span class=\"chem\">CH4 + Br• -&gt; •CH3 + HBr</span> の ΔH を求めなさい。符号も書きましょう。",

    // Radical substitution of alkanes > try it > li
    "Which bond breaks, and which bond forms, in this step?": "この段階では、どの結合が切れ、どの結合ができますか。",

    // Radical substitution of alkanes > try it > li
    "ΔH = E(C–H) − E(H–Br).": "ΔH = E(C–H) − E(H–Br)。",

    // Radical substitution of alkanes > try it > p
    "This step is endothermic for bromine. It is one reason why bromine reacts with methane more slowly than chlorine does.": "臭素では、この段階は吸熱です。臭素がメタンと反応するのが、塩素より遅い理由の 1 つです。",

    // Radical substitution of alkanes > not needed for IB > p
    "Equations with dots are what you need for propagation and termination. Fishhook arrows for propagation steps, the order of stability of radicals, radical addition polymerization and the radical chemistry of CFCs and ozone are not required here.": "成長段階と停止段階では、点をつけた反応式が必要です。成長段階のフィッシュフック矢印、ラジカルの安定性の順序、ラジカル付加重合、CFC とオゾンのラジカル化学は、ここでは求められません。",

    // Radical substitution of alkanes > data-title attribute
    "Radical substitution: quick check": "ラジカル置換：確認問題",

    // Linking it up > h2
    "Linking it up": "つなげて考える",

    // Linking it up > h3
    "Why does a reaction with radicals need light or heat to start, but then keep going?": "ラジカルが関わる反応は、始めるには光や熱が必要なのに、そのあとは進み続けるのはなぜですか。",

    // Linking it up > p
    "Making the first radicals means breaking a covalent bond, and that needs energy: UV light or heat (Reactivity 1.2, bond enthalpy). Once radicals exist, each propagation step uses one radical and makes another. Each step is fast because radicals are so reactive, so the chain continues until two radicals happen to meet.": "最初のラジカルをつくるには、共有結合を切る必要があり、それにはエネルギーが要ります。紫外線か熱です (Reactivity 1.2、結合エンタルピー)。いったんラジカルができると、各成長段階はラジカルを 1 個使って別のラジカルを 1 個つくります。ラジカルは反応性が非常に高いので、各段階は速く進み、2 つのラジカルがたまたま出会うまで連鎖は続きます。",

    // Linking it up > h3
    "How is radical substitution different from the reactions in Reactivity 3.4?": "ラジカル置換は、Reactivity 3.4 の反応とどう違いますか。",

    // Linking it up > p
    "Radical reactions move single electrons and involve species with no charge. In Reactivity 3.4, bonds break and form by moving <em>pairs</em> of electrons: a nucleophile donates a pair, an electrophile accepts one, and ions are often involved. The arrows show the difference: fishhook arrows here, full curly arrows there.": "ラジカル反応では、電子が 1 個ずつ動き、電荷をもたない化学種が関わります。Reactivity 3.4 では、<em>電子対</em>が動いて結合が切れたりできたりします。求核試薬が電子対を与え、求電子試薬が電子対を受け取り、イオンが関わることも多くあります。違いは矢印に表れます。ここではフィッシュフック矢印、あちらでは完全な曲がった矢印です。",

    // Linking it up > h3
    "Why are alkanes so unreactive, yet useful as fuels?": "アルカンは反応しにくいのに、燃料として役に立つのはなぜですか。",

    // Linking it up > p
    "C–C and C–H bonds are strong and almost non-polar (Structure 2.2), so there is no partial charge for an ion or polar molecule to attack. Only very reactive species, such as radicals or oxygen at high temperature, react with them. Combustion (Reactivity 1.3) also goes by radical chain reactions, which is why a flame or spark is needed to start it.": "C–C 結合と C–H 結合は強く、ほとんど極性がない (Structure 2.2) ので、イオンや極性分子が攻撃できる部分電荷がありません。ラジカルや高温の酸素のような、反応性のとても高い化学種だけが反応します。燃焼 (Reactivity 1.3) もラジカル連鎖反応で進むので、始めるには炎や火花が必要です。",

    // Linking it up > h3
    "Why do radicals matter in the upper atmosphere?": "ラジカルが上層大気で重要なのはなぜですか。",

    // Linking it up > p
    "UV light in the stratosphere can break C–Cl bonds in CFCs homolytically. The chlorine radicals then destroy ozone in a chain reaction, so one radical removes many ozone molecules. You do not need the equations, but the idea is the same chain of initiation, propagation and termination.": "成層圏の紫外線は、CFC の C–Cl 結合を均等開裂で切ることがあります。そうしてできた塩素ラジカルが連鎖反応でオゾンを壊すので、ラジカル 1 個が多くのオゾン分子を除きます。反応式は覚えなくてかまいませんが、考え方は、開始、成長、停止の同じ連鎖です。",

    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習問題",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. You get feedback after each question, and questions you have not yet answered correctly come up first.": "基礎から発展まで、3 つのセットがあります。1 問ごとにフィードバックが出て、まだ正解していない問題が先に出ます。",

    // Exam-style practice > data-title attribute
    "3.3 Foundation: one idea at a time": "3.3 基礎：1 つずつ理解する",

    // Exam-style practice > data-title attribute
    "3.3 Exam standard": "3.3 試験レベル",

    // Exam-style practice > data-title attribute
    "3.3 Challenge": "3.3 チャレンジ",

    // widget string (assets/js/widgets-r3-3.js)
    "One chlorine atom: 7 valence electrons.": "塩素原子 1 個：価電子 7 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Chlorine has 7 valence electrons. The negative charge adds one more: 8.": "塩素の価電子は 7 個です。負の電荷で 1 個増えて 8 個になります。",

    // widget string (assets/js/widgets-r3-3.js)
    "Two chlorine atoms: 7 + 7 = 14 valence electrons.": "塩素原子 2 個：7 + 7 = 14 個の価電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + three hydrogen 3 = 7 valence electrons. The unpaired electron is on the carbon atom.": "炭素 4 + 水素 3 個分の 3 = 価電子 7 個。不対電子は炭素原子にあります。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 3 = 7, and the positive charge removes one: 6.": "炭素 4 + 水素 3 = 7 で、正の電荷で 1 個減るので 6 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 4 = 8 valence electrons.": "炭素 4 + 水素 4 = 価電子 8 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Oxygen 6 + hydrogen 1 = 7 valence electrons. This is the hydroxyl radical.": "酸素 6 + 水素 1 = 価電子 7 個。これはヒドロキシルラジカルです。",

    // widget string (assets/js/widgets-r3-3.js)
    "Oxygen 6 + hydrogen 1 = 7, and the negative charge adds one: 8. This is the hydroxide ion.": "酸素 6 + 水素 1 = 7 で、負の電荷で 1 個増えて 8 個。これは水酸化物イオンです。",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + oxygen 6 = 11 valence electrons. An odd number cannot all be paired.": "窒素 5 + 酸素 6 = 価電子 11 個。奇数なので、すべてを対にすることはできません。",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + two oxygen 12 = 17 valence electrons.": "窒素 5 + 酸素 2 個分の 12 = 価電子 17 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + two oxygen 12 = 16 valence electrons.": "炭素 4 + 酸素 2 個分の 12 = 価電子 16 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "One bromine atom: 7 valence electrons.": "臭素原子 1 個：価電子 7 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Two carbon 8 + five hydrogen 5 = 13 valence electrons.": "炭素 2 個分の 8 + 水素 5 個分の 5 = 価電子 13 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "A hydrogen atom has 1 electron.": "水素原子の電子は 1 個です。",

    // widget string (assets/js/widgets-r3-3.js)
    "A hydrogen ion has no electrons at all.": "水素イオンには、電子がまったくありません。",

    // widget string (assets/js/widgets-r3-3.js)
    "Hydrogen 1 + chlorine 7 = 8 valence electrons.": "水素 1 + 塩素 7 = 価電子 8 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 2 + chlorine 7 = 13 valence electrons.": "炭素 4 + 水素 2 + 塩素 7 = 価電子 13 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + hydrogen 3 = 8 valence electrons.": "窒素 5 + 水素 3 = 価電子 8 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Score": "得点",

    // widget string (assets/js/widgets-r3-3.js)
    "Next species": "次の化学種",

    // widget string (assets/js/widgets-r3-3.js)
    "Is this species a radical? Count its valence electrons first.": "この化学種はラジカルでしょうか。まず価電子を数えましょう。",

    // widget string (assets/js/widgets-r3-3.js)
    "Radical": "ラジカル",

    // widget string (assets/js/widgets-r3-3.js)
    "Not a radical": "ラジカルではない",

    // widget string (assets/js/widgets-r3-3.js)
    "{r} of {n}": "{r} / {n}",

    // widget string (assets/js/widgets-r3-3.js)
    "odd": "奇数",

    // widget string (assets/js/widgets-r3-3.js)
    "even": "偶数",

    // widget string (assets/js/widgets-r3-3.js)
    "An odd number of electrons means one is unpaired, so this is a radical.": "電子の数が奇数なので、1 個は不対です。したがって、ラジカルです。",

    // widget string (assets/js/widgets-r3-3.js)
    "An even number of electrons: here they are all in pairs, so this is not a radical.": "電子の数が偶数です。ここではすべて対になっているので、ラジカルではありません。",

    // widget string (assets/js/widgets-r3-3.js)
    "A charge does not make a species a radical. Only an unpaired electron does.": "電荷があるだけでは、ラジカルになりません。ラジカルにするのは、不対電子だけです。",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct.": "正解です。",

    // widget string (assets/js/widgets-r3-3.js)
    "Not quite.": "おしい。",

    // widget string (assets/js/widgets-r3-3.js)
    "chlorine, Cl–Cl": "塩素 Cl–Cl",

    // widget string (assets/js/widgets-r3-3.js)
    "bromine, Br–Br": "臭素 Br–Br",

    // widget string (assets/js/widgets-r3-3.js)
    "hydrogen bromide, H–Br": "臭化水素 H–Br",

    // widget string (assets/js/widgets-r3-3.js)
    "chloromethane, H₃C–Cl": "クロロメタン H₃C–Cl",

    // widget string (assets/js/widgets-r3-3.js)
    "Bond to break": "切る結合",

    // widget string (assets/js/widgets-r3-3.js)
    "C–Cl bond in chloromethane": "クロロメタンの C–Cl 結合",

    // widget string (assets/js/widgets-r3-3.js)
    "Type of fission": "開裂の種類",

    // widget string (assets/js/widgets-r3-3.js)
    "homolytic": "均等",

    // widget string (assets/js/widgets-r3-3.js)
    "heterolytic": "不均等",

    // widget string (assets/js/widgets-r3-3.js)
    "Back": "戻る",

    // widget string (assets/js/widgets-r3-3.js)
    "Next step": "次の段階",

    // widget string (assets/js/widgets-r3-3.js)
    "Start again": "最初からやり直す",

    // widget string (assets/js/widgets-r3-3.js)
    "Two atoms joined by a shared pair of electrons, and the arrows that show how the bond breaks": "共有電子対で結ばれた 2 つの原子と、結合の切れ方を示す矢印",

    // widget string (assets/js/widgets-r3-3.js)
    "Arrow": "矢印",

    // widget string (assets/js/widgets-r3-3.js)
    "Electrons to each fragment": "各断片が受け取る電子",

    // widget string (assets/js/widgets-r3-3.js)
    "shared pair": "共有電子対",

    // widget string (assets/js/widgets-r3-3.js)
    "two fishhook arrows: one electron each": "フィッシュフック矢印 2 本：1 個ずつ",

    // widget string (assets/js/widgets-r3-3.js)
    "one full curly arrow: the whole pair": "完全な曲がった矢印 1 本：電子対ごと",

    // widget string (assets/js/widgets-r3-3.js)
    "negative ion": "陰イオン",

    // widget string (assets/js/widgets-r3-3.js)
    "positive ion": "陽イオン",

    // widget string (assets/js/widgets-r3-3.js)
    "{n} of {m}": "{n} / {m}",

    // widget string (assets/js/widgets-r3-3.js)
    "fishhook (single-barbed): one electron": "フィッシュフック（片羽）：電子 1 個",

    // widget string (assets/js/widgets-r3-3.js)
    "full curly arrow (double-barbed): a pair": "完全な曲がった矢印（両羽）：電子対",

    // widget string (assets/js/widgets-r3-3.js)
    "one and one": "1 個ずつ",

    // widget string (assets/js/widgets-r3-3.js)
    "two and none": "2 個と 0 個",

    // widget string (assets/js/widgets-r3-3.js)
    "A covalent bond is a shared pair of electrons. Here it is the bond in {name}.": "共有結合は、共有された電子対です。ここでは {name} の結合です。",

    // widget string (assets/js/widgets-r3-3.js)
    "Homolytic fission: the bond breaks evenly. Each atom takes back one electron of the pair. Each fishhook arrow shows one electron moving.": "均等開裂：結合が均等に切れます。各原子が、電子対の電子を 1 個ずつ取り戻します。フィッシュフック矢印 1 本が、電子 1 個の移動を表します。",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission: one atom takes both electrons. The two atoms have the same electronegativity, so this only happens when something nearby makes the bond polar.": "不均等開裂：一方の原子が電子を 2 個とも受け取ります。2 つの原子の電気陰性度が同じなので、近くに結合を極性にするものがあるときにしか起こりません。",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission: one atom takes both electrons. {x} is more electronegative ({e1}) than {y} ({e2}), so {x} takes the pair. The arrow starts at the bond and ends at that atom.": "不均等開裂：一方の原子が電子を 2 個とも受け取ります。{x} は {y} ({e2}) より電気陰性度が大きい ({e1}) ので、{x} が電子対を受け取ります。矢印は結合から出て、その原子で終わります。",

    // widget string (assets/js/widgets-r3-3.js)
    "Each fragment now has one unpaired electron. Two radicals form. They have no charge.": "各断片に、不対電子が 1 個ずつできます。2 つのラジカルができ、電荷はありません。",

    // widget string (assets/js/widgets-r3-3.js)
    "One fragment has both electrons and becomes a negative ion. The other has lost its share and becomes a positive ion.": "一方の断片が電子を 2 個とも受け取り、陰イオンになります。もう一方は自分の分を失い、陽イオンになります。",

    // widget string (assets/js/widgets-r3-3.js)
    "Homolytic fission needs energy: ultraviolet (UV) light or heat. For a halogen molecule such as Cl₂ or Br₂, this is the initiation step of radical substitution (Reactivity 3.3).": "均等開裂にはエネルギーが必要です。紫外線 (UV) か熱です。Cl₂ や Br₂ のようなハロゲン分子では、これがラジカル置換の開始段階です (Reactivity 3.3)。",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission forms ions. It is the kind of bond breaking you meet in Reactivity 3.4, with nucleophiles and electrophiles.": "不均等開裂ではイオンができます。Reactivity 3.4 で、求核試薬や求電子試薬とともに学ぶ結合の切れ方です。",

    // widget string (assets/js/widgets-r3-3.js)
    "(UV light or heat)": "(紫外線または加熱)",

    // widget string (assets/js/widgets-r3-3.js)
    "Step {n}.": "段階 {n}。",

    // widget string (assets/js/widgets-r3-3.js)
    "No radicals on the left, two on the right. UV light breaks the {x}–{x} bond homolytically.": "左辺にラジカルはなく、右辺に 2 つあります。紫外線が {x}–{x} 結合を均等開裂で切ります。",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The halogen radical takes an H atom and leaves an alkyl radical.": "ラジカルが 1 個入り、1 個出ます。ハロゲンラジカルが H 原子を奪い、アルキルラジカルが残ります。",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The alkyl radical takes a halogen atom and makes a new halogen radical.": "ラジカルが 1 個入り、1 個出ます。アルキルラジカルがハロゲン原子を奪い、新しいハロゲンラジカルができます。",

    // widget string (assets/js/widgets-r3-3.js)
    "Two radicals combine. No radicals are left, so this chain stops.": "2 つのラジカルが結合します。ラジカルが残らないので、この連鎖は止まります。",

    // widget string (assets/js/widgets-r3-3.js)
    "Two alkyl radicals combine and make a larger alkane. No radicals are left.": "2 つのアルキルラジカルが結合して、より大きなアルカンができます。ラジカルは残りません。",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The product molecule is attacked again: this leads to further substitution.": "ラジカルが 1 個入り、1 個出ます。生成物の分子がもう一度攻撃されます。これがさらなる置換につながります。",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. A disubstituted product forms.": "ラジカルが 1 個入り、1 個出ます。二置換体ができます。",

    // widget string (assets/js/widgets-r3-3.js)
    "Counting radicals makes this look like propagation, but it does not happen. The halogen radical takes an H atom (forming {hx}); H• radicals are not formed in this mechanism.": "ラジカルの数を数えると成長段階のように見えますが、実際には起こりません。ハロゲンラジカルは H 原子を奪います ({hx} ができます)。この機構では、H• ラジカルはできません。",

    // widget string (assets/js/widgets-r3-3.js)
    "This is heterolytic fission: it makes ions, not radicals. UV light breaks the halogen bond homolytically.": "これは不均等開裂です。ラジカルではなくイオンができます。紫外線は、ハロゲンの結合を均等開裂で切ります。",

    // widget string (assets/js/widgets-r3-3.js)
    "the main monosubstituted product": "主な一置換体",

    // widget string (assets/js/widgets-r3-3.js)
    "formed in the first propagation step": "最初の成長段階でできる",

    // widget string (assets/js/widgets-r3-3.js)
    "further substitution of the product": "生成物のさらなる置換",

    // widget string (assets/js/widgets-r3-3.js)
    "two ethyl radicals combine in a termination step": "停止段階で 2 つのエチルラジカルが結合する",

    // widget string (assets/js/widgets-r3-3.js)
    "would need H• radicals, which are not formed": "H• ラジカルが必要だが、これはできない",

    // widget string (assets/js/widgets-r3-3.js)
    "no ions form: every step makes or uses radicals": "イオンはできない：どの段階もラジカルをつくるか使う",

    // widget string (assets/js/widgets-r3-3.js)
    "more further substitution": "さらに多くの置換",

    // widget string (assets/js/widgets-r3-3.js)
    "every H substituted": "すべての H が置換された",

    // widget string (assets/js/widgets-r3-3.js)
    "two methyl radicals combine in a termination step": "停止段階で 2 つのメチルラジカルが結合する",

    // widget string (assets/js/widgets-r3-3.js)
    "not a step in this mechanism": "この機構の段階ではない",

    // widget string (assets/js/widgets-r3-3.js)
    "Reaction": "反応",

    // widget string (assets/js/widgets-r3-3.js)
    "methane + chlorine": "メタン + 塩素",

    // widget string (assets/js/widgets-r3-3.js)
    "methane + bromine": "メタン + 臭素",

    // widget string (assets/js/widgets-r3-3.js)
    "ethane + chlorine": "エタン + 塩素",

    // widget string (assets/js/widgets-r3-3.js)
    "Task": "課題",

    // widget string (assets/js/widgets-r3-3.js)
    "1. Classify the steps": "1. 段階を分類する",

    // widget string (assets/js/widgets-r3-3.js)
    "2. Find the chain carriers": "2. 連鎖の担い手を見つける",

    // widget string (assets/js/widgets-r3-3.js)
    "3. Which products can form?": "3. できる生成物はどれか",

    // widget string (assets/js/widgets-r3-3.js)
    "Radicals in → out": "ラジカル 入る → 出る",

    // widget string (assets/js/widgets-r3-3.js)
    "Overall reaction:": "全体の反応：",

    // widget string (assets/js/widgets-r3-3.js)
    "(UV light)": "(紫外線)",

    // widget string (assets/js/widgets-r3-3.js)
    "Step {n} of {m}. What kind of step is this?": "段階 {n} / {m}。これはどの種類の段階ですか。",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct: {k}.": "正解：{k}。",

    // widget string (assets/js/widgets-r3-3.js)
    "This step does happen. Count the radicals on each side.": "この段階は実際に起こります。両辺のラジカルを数えましょう。",

    // widget string (assets/js/widgets-r3-3.js)
    "Look closely at the products. Is every species one that this mechanism really makes?": "生成物をよく見ましょう。どの化学種も、この機構で本当にできるものですか。",

    // widget string (assets/js/widgets-r3-3.js)
    "Count the radicals: initiation makes radicals from none, propagation uses one and makes one, termination uses two and leaves none.": "ラジカルを数えましょう。開始ではラジカルがない状態からできます。成長ではラジカルを 1 個使って 1 個つくります。停止では 2 個を使って何も残りません。",

    // widget string (assets/js/widgets-r3-3.js)
    "These are the two propagation steps. A chain carrier is a radical that is used up in one step and made again in the other. Select every chain carrier, then press Check.": "これらが 2 つの成長段階です。連鎖の担い手とは、一方の段階で使われ、もう一方の段階で再びつくられるラジカルのことです。連鎖の担い手をすべて選び、「確認」を押しましょう。",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct. {a} is used in the first step and made again in the second. {b} is made in the first step and used in the second. Each turn of the cycle makes one {p} and one {hx}, and gives back the {a} that started it, so one radical can go round thousands of times.": "正解です。{a} は最初の段階で使われ、2 番目の段階で再びつくられます。{b} は最初の段階でつくられ、2 番目の段階で使われます。循環を 1 周するごとに、{p} と {hx} が 1 つずつでき、はじめの {a} が戻ってくるので、ラジカル 1 個が何千回も循環できます。",

    // widget string (assets/js/widgets-r3-3.js)
    "{s} is not a radical, so it cannot carry the chain. Chain carriers have an unpaired electron (a dot).": "{s} はラジカルではないので、連鎖を担えません。連鎖の担い手は不対電子（点）をもっています。",

    // widget string (assets/js/widgets-r3-3.js)
    "You have found one. There are two radicals in these steps, and each one is used up in one step and made in the other.": "1 つ見つかりました。これらの段階には 2 つのラジカルがあり、それぞれ一方の段階で使われ、もう一方の段階でつくられます。",

    // widget string (assets/js/widgets-r3-3.js)
    "The propagation cycle: the halogen radical reacts with the alkane to give the alkyl radical and the hydrogen halide; the alkyl radical reacts with the halogen to give the product and a new halogen radical, which starts the cycle again.": "成長の循環：ハロゲンラジカルがアルカンと反応して、アルキルラジカルとハロゲン化水素ができます。アルキルラジカルがハロゲンと反応して、生成物と新しいハロゲンラジカルができ、これが循環をもう一度始めます。",

    // widget string (assets/js/widgets-r3-3.js)
    "A mixture of {rh} and {x2} is exposed to UV light. Select every substance that can be found in the mixture afterwards (apart from unreacted {rh} and {x2}), then press Check.": "{rh} と {x2} の混合物に紫外線を当てます。あとで混合物の中に見つかる物質（未反応の {rh} と {x2} を除く）をすべて選び、「確認」を押しましょう。",

    // widget string (assets/js/widgets-r3-3.js)
    "can form": "できる",

    // widget string (assets/js/widgets-r3-3.js)
    "cannot form": "できない",

    // widget string (assets/js/widgets-r3-3.js)
    "{n} of your choices need another look. Here is the full list:": "選んだもののうち {n} 個を見直しましょう。全体の一覧は次のとおりです。",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct. Radical substitution gives a mixture:": "正解です。ラジカル置換では混合物ができます。",

    // widget string (assets/js/widgets-r3-3.js)
    "The mixture forms because the products can be attacked again (further substitution) and because any two radicals can combine in termination.": "生成物がもう一度攻撃される（さらなる置換）こと、そして任意の 2 つのラジカルが停止段階で結合できることから、混合物ができます。",

  }
});
