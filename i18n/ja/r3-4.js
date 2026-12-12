/* r3-4 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-4', {
  strings: {

    // page title (browser tab)
    "3.4 Electron-pair sharing reactions | IB Chem Lab": "3.4 電子対を共有する反応 | IB Chem Lab",

    // Electron-pair sharing reactions > page header > p
    "Reactivity 3.4": "Reactivity 3.4",

    // Electron-pair sharing reactions > page header > h1
    "Electron-pair sharing reactions": "電子対を共有する反応",

    // Electron-pair sharing reactions > page header > span
    "What happens when a species possesses an electron pair?": "化学種が電子対をもっていると、何が起こるでしょうか。",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "できるようになること",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "In Reactivity 3.3, bonds broke and formed one electron at a time. Most organic reactions move electrons in pairs instead. One species gives a pair, another takes it, and a new bond forms.": "Reactivity 3.3 では、結合は電子 1 個ずつで切れたり、できたりしました。有機反応の多くは、かわりに電子を対で動かします。一方の化学種が電子対を与え、もう一方が受け取り、新しい結合ができます。",

    // What you need to be able to do > p
    "This page is the SL and HL core of Reactivity 3.4. Tick each item when you can do it without your notes.": "このページは Reactivity 3.4 の SL と HL に共通の内容です。ノートを見ずにできるようになったら、項目にチェックを付けましょう。",

    // What you need to be able to do > checklist > span
    "Explain heterolytic fission, with an equation, and say which ions form.": "不均等開裂 (heterolytic fission) を、反応式を使って説明し、どんなイオンができるかを述べる。",

    // What you need to be able to do > checklist > span
    "Draw full curly arrows that start at a lone pair or a bond and end at an atom.": "非共有電子対または結合から始まり、原子で終わる、両羽の曲がった矢印 (full curly arrow) をかく。",

    // What you need to be able to do > checklist > span
    "Recognize nucleophiles (electron-pair donors), both neutral and negative.": "求核試薬 (nucleophile、電子対供与体) を、中性のものも負電荷をもつものも見分ける。",

    // What you need to be able to do > checklist > span
    "Recognize electrophiles (electron-pair acceptors).": "求電子試薬 (electrophile、電子対受容体) を見分ける。",

    // What you need to be able to do > checklist > span
    "Write equations for nucleophilic substitution of halogenoalkanes, for example with hydroxide ions, and describe how the electron pairs move.": "ハロゲノアルカンの求核置換反応の反応式を、たとえば水酸化物イオンとの反応で書き、電子対がどう動くかを記述する。",

    // What you need to be able to do > checklist > span
    "Explain why alkenes are attacked by electrophiles.": "アルケンが求電子試薬に攻撃される理由を説明する。",

    // What you need to be able to do > checklist > span
    "Write equations for the addition of hydrogen, halogens, hydrogen halides and water to alkenes.": "アルケンへの水素、ハロゲン、ハロゲン化水素、水の付加の反応式を書く。",

    // What you need to be able to do > checklist > span
    "Describe the bromine water test for an alkene.": "アルケンの臭素水による検出法を記述する。",

    // What you need to be able to do > not needed for IB > data-title attribute
    "Where the mechanisms are": "反応機構はどこにある？",

    // What you need to be able to do > not needed for IB > p
    "The full step-by-step mechanisms (SN1 and SN2, and electrophilic addition through a carbocation) are Additional HL. They are on the next page, Reactivity 3.4 Additional HL. Here you need the equations, the two kinds of species, and how electron pairs move.": "段階ごとの完全な反応機構 (SN1 と SN2、カルボカチオンを経る求電子付加) は HL 追加内容です。次のページ、Reactivity 3.4 Additional HL にあります。ここでは、反応式、2 種類の化学種、電子対の動き方を学びます。",

    // Heterolytic fission and curly arrows > data-toc attribute
    "Heterolytic fission": "不均等開裂",

    // Heterolytic fission and curly arrows > h2
    "Heterolytic fission and curly arrows": "不均等開裂と曲がった矢印",

    // Heterolytic fission and curly arrows > p
    "A covalent bond is a shared pair of electrons. In <dfn data-def=\"Breaking of a covalent bond in which both bonding electrons remain with one of the two fragments.\">heterolytic fission</dfn>, the bond breaks unevenly: <strong>both</strong> bonding electrons stay with one of the two fragments.": "共有結合は、共有された電子対です。<dfn data-def=\"共有結合の切れ方の 1 つで、結合している 2 つの電子が、2 つの断片のうち一方に残るもの。\">不均等開裂 <span class=\"en-term\">(heterolytic fission)</span></dfn>では、結合が不均等に切れ、結合電子の<strong>両方</strong>が 2 つの断片の一方に残ります。",

    // Heterolytic fission and curly arrows > data-def attribute
    "Breaking of a covalent bond in which both bonding electrons remain with one of the two fragments.": "共有結合の切れ方の 1 つで、結合している 2 つの電子が、2 つの断片のうち一方に残るもの。",

    // Heterolytic fission and curly arrows > p
    "The fragment that keeps the pair has one more electron than it started with, so it becomes a negative ion. The other fragment has lost its share, so it becomes a positive ion. Heterolytic fission makes <strong>ions</strong>, not radicals.": "電子対を受け取った断片は、もとより電子が 1 個多くなるので、負イオンになります。もう一方の断片は自分の分を失うので、正イオンになります。不均等開裂でできるのは、ラジカルではなく<strong>イオン</strong>です。",

    // Heterolytic fission and curly arrows > p
    "Which way does the pair go? Usually to the more electronegative atom. In hydrogen bromide, Br (3.0) is more electronegative than H (2.2), so the bond is already polar, H<sup>δ+</sup>–Br<sup>δ−</sup>, and Br takes the pair:": "電子対はどちらへ行くのでしょうか。たいていは、電気陰性度の大きいほうの原子です。臭化水素では、Br (3.0) のほうが H (2.2) より電気陰性度が大きいので、結合はもともと H<sup>δ+</sup>–Br<sup>δ−</sup> のように極性をもっていて、電子対は Br が受け取ります。",

    // Heterolytic fission and curly arrows > p
    // Heterolytic fission and curly arrows > table > td
    "<span class=\"chem\">HBr -&gt; H+ + Br-</span>": "<span class=\"chem\">HBr -&gt; H+ + Br-</span>",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Heterolytic fission of hydrogen bromide. One full curly arrow starts at the middle of the H–Br bond and ends at the Br atom. The products are a hydrogen ion and a bromide ion.": "臭化水素の不均等開裂。H–Br 結合の中ほどから Br 原子へ、両羽の曲がった矢印が 1 本のびています。生成物は水素イオンと臭化物イオンです。",

    // Heterolytic fission and curly arrows > figcaption
    "A full curly arrow has a complete arrowhead. It shows a <strong>pair</strong> of electrons moving. Here it starts at the H–Br bond (where the pair is) and ends at Br (where the pair goes).": "両羽の曲がった矢印は、矢じりが完全な形をしています。これは電子<strong>対</strong>の動きを表します。ここでは、電子対のある H–Br 結合から始まり、電子対が行く Br で終わります。",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Three polar bonds and where the shared pair goes in heterolytic fission. In H–Cl, chlorine (electronegativity 3.2) is more electronegative than hydrogen (2.2), so the pair goes to chlorine: H plus and Cl minus. In H–Br, bromine (3.0) takes the pair: H plus and Br minus. In H–OH, oxygen (3.4) takes the pair: H plus and OH minus. In each case a curly arrow starts at the bond and ends at the more electronegative atom.": "極性のある 3 つの結合と、不均等開裂で共有電子対が行く先。H–Cl では、塩素 (電気陰性度 3.2) が水素 (2.2) より電気陰性度が大きいので、電子対は塩素へ行き、H プラスと Cl マイナスになります。H–Br では、臭素 (3.0) が電子対を受け取り、H プラスと Br マイナスになります。H–OH では、酸素 (3.4) が電子対を受け取り、H プラスと OH マイナスになります。どの場合も、曲がった矢印は結合から始まり、電気陰性度の大きいほうの原子で終わります。",

    // Heterolytic fission and curly arrows > figure label
    "Cl takes the pair": "Cl が受け取る",

    // Heterolytic fission and curly arrows > figure label
    "Br takes the pair": "Br が受け取る",

    // Heterolytic fission and curly arrows > figure label
    "O takes the pair": "O が受け取る",

    // Heterolytic fission and curly arrows > figcaption
    "The pair goes to the more electronegative atom. The curly arrow starts at the bond and ends at that atom. The numbers are electronegativity values from the data booklet.": "電子対は、電気陰性度の大きいほうの原子へ行きます。曲がった矢印は結合から始まり、その原子で終わります。数値は、データブックレットにある電気陰性度の値です。",

    // Heterolytic fission and curly arrows > h3
    "Rules for curly arrows": "曲がった矢印の規則",

    // Heterolytic fission and curly arrows > li
    "A full curly arrow shows the movement of a <strong>pair</strong> of electrons. (A fishhook, with half a head, shows one electron: Reactivity 3.3.)": "両羽の曲がった矢印は、電子の<strong>対</strong>の動きを表します。(片羽の矢印 (fishhook) は矢じりが半分で、電子 1 個を表します。Reactivity 3.3 を見てください。)",

    // Heterolytic fission and curly arrows > li
    "It <strong>starts</strong> where the electrons are now: a lone pair, a bond, or a negative charge.": "矢印は、いま電子がある場所から<strong>始まります</strong>。非共有電子対、結合、負電荷のどれかです。",

    // Heterolytic fission and curly arrows > li
    "It <strong>ends</strong> where they go: at an atom (or between two atoms, where a new bond forms).": "矢印は、電子が行く先で<strong>終わります</strong>。原子で終わるか、2 つの原子の間 (新しい結合ができる場所) で終わります。",

    // Heterolytic fission and curly arrows > li
    "Electrons move. Atoms do not: never start an arrow at an atom with no lone pair, or at a positive charge.": "動くのは電子で、原子ではありません。非共有電子対のない原子や、正電荷から矢印を始めてはいけません。",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Two blobs and an arrow. On the left an electron-rich region labelled nucleophile, with examples hydroxide, water, ammonia and bromide ion. On the right an electron-poor region labelled electrophile, with examples a hydrogen ion, the partly positive carbon of a halogenoalkane, and the partly positive hydrogen of hydrogen bromide. A curly arrow runs from the nucleophile to the electrophile and represents the donated pair that becomes the new bond.": "2 つの丸い領域と 1 本の矢印。左側は電子が豊富な領域で、求核試薬と書かれ、例として水酸化物イオン、水、アンモニア、臭化物イオンがあります。右側は電子が不足した領域で、求電子試薬と書かれ、例として水素イオン、ハロゲノアルカンの部分的に正の炭素、臭化水素の部分的に正の水素があります。曲がった矢印が求核試薬から求電子試薬へのびていて、新しい結合になる、供与された電子対を表します。",

    // Heterolytic fission and curly arrows > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "Nucleophile": "求核試薬",

    // Heterolytic fission and curly arrows > figure label
    "electron-rich": "電子が豊富",

    // Heterolytic fission and curly arrows > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "Electrophile": "求電子試薬",

    // Heterolytic fission and curly arrows > figure label
    "electron-poor (δ+ or +)": "電子が不足 (δ+ または +)",

    // Heterolytic fission and curly arrows > figure label
    "pair": "電子対",

    // Heterolytic fission and curly arrows > figure label
    "donates a pair": "電子対を与える",

    // Heterolytic fission and curly arrows > figure label
    "accepts the pair": "電子対を受け取る",

    // Heterolytic fission and curly arrows > figure label
    "the donated pair becomes the new bond": "与えた電子対が新しい結合になる",

    // Heterolytic fission and curly arrows > figcaption
    "The nucleophile is the electron-pair donor and the electrophile is the acceptor. The curly arrow shows the pair moving, starting at the donor.": "求核試薬は電子対供与体、求電子試薬は電子対受容体です。曲がった矢印は電子対の動きを表し、供与するほうから始まります。",

    // Heterolytic fission and curly arrows > table > caption
    "Two ways to break a covalent bond": "共有結合の 2 通りの切れ方",

    // Heterolytic fission and curly arrows > table > th
    "Homolytic (3.3)": "均等開裂 (3.3)",

    // Heterolytic fission and curly arrows > table > th
    "Heterolytic (3.4)": "不均等開裂 (3.4)",

    // Heterolytic fission and curly arrows > table > th
    "Bonding pair": "結合電子対",

    // Heterolytic fission and curly arrows > table > td
    "one electron to each fragment": "各断片に電子 1 個ずつ",

    // Heterolytic fission and curly arrows > table > td
    "both electrons to one fragment": "一方の断片に電子 2 個とも",

    // Heterolytic fission and curly arrows > table > th
    "Products": "生成物",

    // Heterolytic fission and curly arrows > table > td
    "two radicals": "ラジカル 2 個",

    // Heterolytic fission and curly arrows > table > td
    "a positive ion and a negative ion": "正イオン 1 個と負イオン 1 個",

    // Heterolytic fission and curly arrows > table > th
    "Arrows": "矢印",

    // Heterolytic fission and curly arrows > table > td
    "two fishhook arrows": "片羽の矢印 2 本",

    // Heterolytic fission and curly arrows > table > td
    "one full curly arrow": "両羽の曲がった矢印 1 本",

    // Heterolytic fission and curly arrows > table > th
    "Example": "例",

    // Heterolytic fission and curly arrows > table > td
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>": "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>",

    // Heterolytic fission and curly arrows > common mistake > p
    "A half-headed arrow in a heterolytic step loses the mark. Two electrons move, so the arrow needs a full head. Check the direction too: the arrow points <em>to</em> the atom that gains the pair.": "不均等開裂の段階に片羽の矢印をかくと、減点されます。動くのは電子 2 個なので、矢じりは完全な形が必要です。向きも確かめましょう。矢印は、電子対を受け取る原子<em>に向かって</em>のびます。",

    // Heterolytic fission and curly arrows > data-title attribute
    "Heterolytic fission: quick check": "不均等開裂：確認クイズ",

    // Nucleophiles and electrophiles > data-toc attribute
    // Nucleophiles and electrophiles > h2
    "Nucleophiles and electrophiles": "求核試薬と求電子試薬",

    // Nucleophiles and electrophiles > p
    "When a new bond forms from a pair of electrons, one reactant supplies the pair and the other receives it. Chemists give the two partners names.": "電子対から新しい結合ができるとき、一方の反応物が電子対を出し、もう一方が受け取ります。化学者は、この 2 つの相手に名前を付けています。",

    // Nucleophiles and electrophiles > p
    "A <dfn data-def=\"A reactant that forms a bond to its reaction partner (the electrophile) by donating both bonding electrons.\">nucleophile</dfn> is a reactant that forms a bond to its reaction partner by <strong>donating both bonding electrons</strong>. It is an electron-pair donor. It needs a lone pair (or another pair it can give). The name means \"nucleus-loving\": it is attracted to positive or δ+ atoms.": "<dfn data-def=\"反応の相手 (求電子試薬) と結合をつくるときに、結合電子の両方を供与する反応物。\">求核試薬 <span class=\"en-term\">(nucleophile)</span></dfn>は、<strong>結合電子の両方を供与して</strong>反応の相手と結合をつくる反応物です。電子対供与体であり、与えることのできる非共有電子対 (または別の電子対) が必要です。名前は「核を好む」という意味で、正電荷または δ+ の原子に引かれます。",

    // Nucleophiles and electrophiles > data-def attribute
    "A reactant that forms a bond to its reaction partner (the electrophile) by donating both bonding electrons.": "反応の相手 (求電子試薬) と結合をつくるときに、結合電子の両方を供与する反応物。",

    // Nucleophiles and electrophiles > p
    "An <dfn data-def=\"A reactant that forms a bond to its reaction partner (the nucleophile) by accepting both bonding electrons from that partner.\">electrophile</dfn> is a reactant that forms a bond to its reaction partner by <strong>accepting both bonding electrons</strong>. It is an electron-pair acceptor. It is positive, δ+, or short of electrons. The name means \"electron-loving\".": "<dfn data-def=\"反応の相手 (求核試薬) と結合をつくるときに、その相手から結合電子の両方を受け取る反応物。\">求電子試薬 <span class=\"en-term\">(electrophile)</span></dfn>は、<strong>結合電子の両方を受け取って</strong>反応の相手と結合をつくる反応物です。電子対受容体であり、正電荷または δ+ をもつか、電子が不足しています。名前は「電子を好む」という意味です。",

    // Nucleophiles and electrophiles > data-def attribute
    "A reactant that forms a bond to its reaction partner (the nucleophile) by accepting both bonding electrons from that partner.": "反応の相手 (求核試薬) と結合をつくるときに、その相手から結合電子の両方を受け取る反応物。",

    // Nucleophiles and electrophiles > table > caption
    "Common nucleophiles and electrophiles": "よく出る求核試薬と求電子試薬",

    // Nucleophiles and electrophiles > table > th
    "Charged": "電荷をもつもの",

    // Nucleophiles and electrophiles > table > th
    "Neutral": "中性のもの",

    // Nucleophiles and electrophiles > table > th
    "What to look for": "見分けるポイント",

    // Nucleophiles and electrophiles > table > th
    "Nucleophiles": "求核試薬",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">OH-</span>, <span class=\"chem\">Cl-</span>, <span class=\"chem\">Br-</span>, <span class=\"chem\">CN-</span>": "<span class=\"chem\">OH-</span>, <span class=\"chem\">Cl-</span>, <span class=\"chem\">Br-</span>, <span class=\"chem\">CN-</span>",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">H2O</span>, <span class=\"chem\">NH3</span>": "<span class=\"chem\">H2O</span>, <span class=\"chem\">NH3</span>",

    // Nucleophiles and electrophiles > table > td
    "a lone pair to donate": "供与できる非共有電子対",

    // Nucleophiles and electrophiles > table > th
    "Electrophiles": "求電子試薬",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">H+</span>, <span class=\"chem\">NO2+</span>": "<span class=\"chem\">H+</span>, <span class=\"chem\">NO2+</span>",

    // Nucleophiles and electrophiles > table > td
    "the δ+ H of <span class=\"chem\">HBr</span>; the δ+ C of a halogenoalkane; <span class=\"chem\">Br2</span> near a C=C bond": "<span class=\"chem\">HBr</span> の δ+ の H、ハロゲノアルカンの δ+ の C、C=C 結合の近くにある <span class=\"chem\">Br2</span>",

    // Nucleophiles and electrophiles > table > td
    "a positive or δ+ atom that can accept a pair": "電子対を受け取ることのできる、正電荷または δ+ の原子",

    // Nucleophiles and electrophiles > key idea > p
    "Nucleophiles donate a pair; electrophiles accept a pair. A curly arrow always runs <em>from</em> the nucleophile <em>to</em> the electrophile.": "求核試薬は電子対を与え、求電子試薬は電子対を受け取ります。曲がった矢印は、いつも求核試薬<em>から</em>求電子試薬<em>へ</em>向かいます。",

    // Nucleophiles and electrophiles > common mistake > p
    "A nucleophile does not have to be negative. Water and ammonia are neutral nucleophiles: what matters is the lone pair. And a species with no lone pair, such as methane, cannot be a nucleophile, however many electrons it has.": "求核試薬は負電荷をもつとは限りません。水とアンモニアは中性の求核試薬です。大切なのは非共有電子対です。また、メタンのように非共有電子対をもたない化学種は、電子がどれだけあっても求核試薬になれません。",

    // Nucleophiles and electrophiles > widget > data-title attribute
    "Nucleophile, electrophile or neither?": "求核試薬、求電子試薬、それともどちらでもない？",

    // Nucleophiles and electrophiles > widget > data-kicker attribute
    "Practice": "練習",

    // Nucleophiles and electrophiles > widget > figcaption
    "Look for lone pairs (two dots on an atom) and for positive or δ+ atoms. Some species are neither.": "非共有電子対 (原子についた 2 つの点) と、正電荷または δ+ の原子を探しましょう。どちらでもない化学種もあります。",

    // Nucleophiles and electrophiles > not needed for IB > data-title attribute
    "Additional HL link": "HL 追加内容とのつながり",

    // Nucleophiles and electrophiles > not needed for IB > p
    "HL students later meet the same idea as Lewis acids (electron-pair acceptors) and Lewis bases (electron-pair donors), including coordination bonds and complex ions. At SL you only need to recognize nucleophiles and electrophiles.": "HL では、のちに同じ考え方を、ルイス酸 (電子対受容体) とルイス塩基 (電子対供与体) として学びます。配位結合や錯イオンも含まれます。SL では、求核試薬と求電子試薬を見分けられれば十分です。",

    // Nucleophiles and electrophiles > data-title attribute
    "Nucleophiles and electrophiles: quick check": "求核試薬と求電子試薬：確認クイズ",

    // Nucleophilic substitution of halogenoalkanes > data-toc attribute
    "Nucleophilic substitution": "求核置換反応",

    // Nucleophilic substitution of halogenoalkanes > h2
    "Nucleophilic substitution of halogenoalkanes": "ハロゲノアルカンの求核置換反応",

    // Nucleophilic substitution of halogenoalkanes > p
    "In a halogenoalkane the halogen is more electronegative than carbon. So the C–X bond is polar: C<sup>δ+</sup>–X<sup>δ−</sup>. The δ+ carbon is the electrophile, and it attracts nucleophiles.": "ハロゲノアルカンでは、ハロゲンのほうが炭素より電気陰性度が大きいので、C–X 結合は C<sup>δ+</sup>–X<sup>δ−</sup> のように極性をもちます。δ+ の炭素は求電子試薬で、求核試薬を引きつけます。",

    // Nucleophilic substitution of halogenoalkanes > p
    "In <dfn>nucleophilic substitution</dfn>, a nucleophile donates an electron pair to the δ+ carbon to form a new bond. As it does, the C–X bond breaks heterolytically: both its electrons leave with the halogen as a halide ion. The halide ion is the <dfn data-def=\"The atom or group that departs, taking the bonding pair with it.\">leaving group</dfn>. The halogen is substituted by the nucleophile.": "<dfn>求核置換反応 <span class=\"en-term\">(nucleophilic substitution)</span></dfn>では、求核試薬が δ+ の炭素に電子対を供与して、新しい結合をつくります。このとき C–X 結合は不均等に切れ、結合電子の両方がハロゲンとともにハロゲン化物イオンとして離れます。このハロゲン化物イオンが<dfn data-def=\"結合電子対をもったまま離れていく原子または原子団。\">脱離基 <span class=\"en-term\">(leaving group)</span></dfn>です。ハロゲンが求核試薬に置き換わります。",

    // Nucleophilic substitution of halogenoalkanes > data-def attribute
    "The atom or group that departs, taking the bonding pair with it.": "結合電子対をもったまま離れていく原子または原子団。",

    // Nucleophilic substitution of halogenoalkanes > p
    "With warm aqueous sodium hydroxide, a halogenoalkane gives an alcohol:": "温めた水酸化ナトリウム水溶液を使うと、ハロゲノアルカンはアルコールになります。",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + OH- -&gt; CH3CH2OH + Br-</span>": "<span class=\"chem\">CH3CH2Br + OH- -&gt; CH3CH2OH + Br-</span>",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + NaOH -&gt; CH3CH2OH + NaBr</span>": "<span class=\"chem\">CH3CH2Br + NaOH -&gt; CH3CH2OH + NaBr</span>",

    // Nucleophilic substitution of halogenoalkanes > aria-label attribute
    "Electron-pair movement when hydroxide reacts with bromoethane. Arrow 1 goes from a lone pair on the oxygen of OH minus to the delta-plus carbon. Arrow 2 goes from the C–Br bond to the Br atom.": "水酸化物イオンが bromoethane と反応するときの電子対の動き。矢印 1 は、OH マイナスの酸素の非共有電子対から δ プラスの炭素へ向かいます。矢印 2 は、C–Br 結合から Br 原子へ向かいます。",

    // Nucleophilic substitution of halogenoalkanes > figcaption
    "Two electron pairs move. Arrow 1: a lone pair on the oxygen of <span class=\"chem\">OH-</span> forms the new C–O bond. Arrow 2: the C–Br bonding pair leaves with Br, which becomes <span class=\"chem\">Br-</span>.": "2 組の電子対が動きます。矢印 1：<span class=\"chem\">OH-</span> の酸素の非共有電子対が、新しい C–O 結合をつくります。矢印 2：C–Br の結合電子対が Br とともに離れ、Br は <span class=\"chem\">Br-</span> になります。",

    // Nucleophilic substitution of halogenoalkanes > exam tip (shown in English + translation) > p
    "When you draw these arrows, show the lone pair (or the negative charge) on the oxygen where arrow 1 starts, mark C<sup>δ+</sup> and Br<sup>δ−</sup>, and make arrow 2 start on the C–Br bond, not on the carbon atom.": "この矢印をかくときは、矢印 1 の始点の酸素に非共有電子対 (または負電荷) を示し、C<sup>δ+</sup> と Br<sup>δ−</sup> を書き込み、矢印 2 は炭素原子ではなく C–Br 結合から始めましょう。",

    // Nucleophilic substitution of halogenoalkanes > h3
    "Other nucleophiles": "ほかの求核試薬",

    // Nucleophilic substitution of halogenoalkanes > p
    "Any species with a lone pair can do the same. Water is a neutral nucleophile. It reacts the same way but much more slowly, because it has no negative charge to pull it towards the δ+ carbon. The product loses <span class=\"chem\">H+</span>, so hydrogen bromide forms:": "非共有電子対をもつ化学種なら、どれでも同じ反応ができます。水は中性の求核試薬です。同じように反応しますが、δ+ の炭素へ引きつける負電荷がないので、ずっとゆっくりです。生成物は <span class=\"chem\">H+</span> を失うので、臭化水素ができます。",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + H2O -&gt; CH3CH2OH + HBr</span>": "<span class=\"chem\">CH3CH2Br + H2O -&gt; CH3CH2OH + HBr</span>",

    // Nucleophilic substitution of halogenoalkanes > p
    "Ammonia's lone pair gives an amine:": "アンモニアの非共有電子対からは、アミンができます。",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + NH3 -&gt; CH3CH2NH2 + HBr</span>": "<span class=\"chem\">CH3CH2Br + NH3 -&gt; CH3CH2NH2 + HBr</span>",

    // Nucleophilic substitution of halogenoalkanes > p
    "With ammonia in excess, a second ammonia molecule takes the <span class=\"chem\">H+</span>, so the equation is often written with ammonium bromide:": "アンモニアが過剰にあると、2 分子目のアンモニアが <span class=\"chem\">H+</span> を受け取るので、反応式はよく臭化アンモニウムを使って書かれます。",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + 2NH3 -&gt; CH3CH2NH2 + NH4Br</span>": "<span class=\"chem\">CH3CH2Br + 2NH3 -&gt; CH3CH2NH2 + NH4Br</span>",

    // Nucleophilic substitution of halogenoalkanes > aria-label attribute
    "A map of nucleophilic substitution of bromoethane. Bromoethane, CH3CH2Br, is at the top. Three arrows lead to products depending on the nucleophile. With hydroxide ions the products are ethanol and bromide ion. With ammonia they are ethylamine and hydrogen bromide. With water, slowly, they are ethanol and hydrogen bromide.": "bromoethane の求核置換反応の地図。いちばん上に bromoethane CH3CH2Br があります。求核試薬によって、3 本の矢印が生成物へつながります。水酸化物イオンなら ethanol と臭化物イオン、アンモニアなら ethylamine と臭化水素、水ならゆっくりと、 ethanol と臭化水素ができます。",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "bromoethane: δ+ C is attacked": "bromoethane：δ+ の C が攻撃される",

    // Nucleophilic substitution of halogenoalkanes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "alcohol": "アルコール",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "amine": "アミン",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "alcohol (slowly)": "アルコール (ゆっくり)",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "nucleophile on each arrow; second product shown under the organic product": "各矢印に求核試薬。第 2 の生成物は有機生成物の下に示す",

    // Nucleophilic substitution of halogenoalkanes > figcaption
    "One substrate, three nucleophiles. In every case the nucleophile replaces Br and Br leaves with the bonding pair. The product depends on which nucleophile attacks.": "基質は 1 つで、求核試薬は 3 つ。どの場合も、求核試薬が Br に置き換わり、Br は結合電子対をもって離れます。生成物は、どの求核試薬が攻撃するかで決まります。",

    // Nucleophilic substitution of halogenoalkanes > widget > data-title attribute
    "Nucleophilic substitution builder": "求核置換反応ビルダー",

    // Nucleophilic substitution of halogenoalkanes > widget > figcaption
    "Choose a halogenoalkane and a nucleophile, then answer the three steps. With hydroxide and a primary halogenoalkane, the curly arrows are drawn for you at the end.": "ハロゲノアルカンと求核試薬を選び、3 つのステップに答えましょう。水酸化物イオンと第一級ハロゲノアルカンなら、最後に曲がった矢印がかかれます。",

    // Nucleophilic substitution of halogenoalkanes > worked example > h3
    "Equation and theoretical yield": "反応式と理論収量",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "1-bromobutane, <span class=\"chem\">CH3CH2CH2CH2Br</span>, is warmed with aqueous sodium hydroxide. (a) Write the equation. (b) Calculate the maximum mass of organic product from 4.11 g of 1-bromobutane, with the hydroxide in excess.": "1-bromobutane、<span class=\"chem\">CH3CH2CH2CH2Br</span> を、水酸化ナトリウム水溶液で温めます。(a) 反応式を書きなさい。(b) 4.11 g の 1-bromobutane から得られる有機生成物の最大質量を計算しなさい。水酸化物イオンは過剰とします。",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Find the nucleophile and the leaving group": "求核試薬と脱離基を見つける",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "OH⁻ donates a pair to the δ+ carbon; bromide leaves.": "OH⁻ が δ+ の炭素に電子対を供与し、臭化物イオンが離れます。",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Name the product": "生成物の名前を答える",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "OH has replaced Br on carbon 1.": "炭素 1 で、OH が Br に置き換わりました。",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "The product is butan-1-ol, a primary alcohol.": "生成物は butan-1-ol で、第一級アルコールです。",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Amount of 1-bromobutane": "1-bromobutane の物質量",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "n = m / M, with M from the data booklet A<sub>r</sub> values.": "n = m / M。M はデータブックレットの A<sub>r</sub> の値から求めます。",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Mass of butan-1-ol": "butan-1-ol の質量",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "The mole ratio is 1 : 1.": "物質量の比は 1 : 1 です。",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "(a) <span class=\"chem\">CH3CH2CH2CH2Br + OH- -&gt; CH3CH2CH2CH2OH + Br-</span>. (b) 2.22 g of butan-1-ol (3 significant figures, as in 4.11 g).": "(a) <span class=\"chem\">CH3CH2CH2CH2Br + OH- -&gt; CH3CH2CH2CH2OH + Br-</span>。(b) butan-1-ol は 2.22 g (4.11 g に合わせて有効数字 3 桁)。",

    // Nucleophilic substitution of halogenoalkanes > try it > p
    "Calculate the maximum mass of ethanol that can be made from 5.45 g of bromoethane, <span class=\"chem\">CH3CH2Br</span>, with excess aqueous hydroxide ions.": "5.45 g の bromoethane <span class=\"chem\">CH3CH2Br</span> から、水酸化物イオン水溶液を過剰に使って作れる ethanol の最大質量を計算しなさい。",

    // Nucleophilic substitution of halogenoalkanes > try it > li
    "<i>M</i>(<span class=\"chem\">C2H5Br</span>) = 108.97 <span class=\"unit\">g mol-1</span> and <i>M</i>(<span class=\"chem\">C2H6O</span>) = 46.08 <span class=\"unit\">g mol-1</span>.": "<i>M</i>(<span class=\"chem\">C2H5Br</span>) = 108.97 <span class=\"unit\">g mol-1</span> and <i>M</i>(<span class=\"chem\">C2H6O</span>) = 46.08 <span class=\"unit\">g mol-1</span>.",

    // Nucleophilic substitution of halogenoalkanes > try it > li
    "Find the amount of bromoethane, then use the 1 : 1 ratio.": "bromoethane の物質量を求め、1 : 1 の比を使います。",

    // Nucleophilic substitution of halogenoalkanes > not needed for IB > p
    "At SL, write the equations and describe the two electron-pair movements. The names SN1 and SN2, the transition state, the carbocation route for tertiary halogenoalkanes, inversion of configuration and the effect of the leaving group on rate are Additional HL. Elimination reactions of halogenoalkanes are not in the course.": "SL では、反応式を書き、2 つの電子対の動きを記述できれば十分です。SN1 と SN2 という名前、遷移状態、第三級ハロゲノアルカンのカルボカチオン経路、立体配置の反転、脱離基が反応速度に与える影響は、HL 追加内容です。ハロゲノアルカンの脱離反応は、コースに含まれません。",

    // Nucleophilic substitution of halogenoalkanes > data-title attribute
    "Nucleophilic substitution: quick check": "求核置換反応：確認クイズ",

    // Electrophilic addition to alkenes > data-toc attribute
    "Electrophilic addition": "求電子付加反応",

    // Electrophilic addition to alkenes > h2
    "Electrophilic addition to alkenes": "アルケンへの求電子付加反応",

    // Electrophilic addition to alkenes > p
    "A C=C double bond has two pairs of electrons between the same two carbon atoms. That makes it a region of <strong>high electron density</strong>. Electrophiles are attracted to it, so alkenes are open to electrophilic attack.": "C=C 二重結合には、同じ 2 つの炭素原子の間に電子対が 2 組あります。そのため、<strong>電子密度の高い</strong>領域になります。求電子試薬はここに引きつけられるので、アルケンは求電子試薬の攻撃を受けやすいのです。",

    // Electrophilic addition to alkenes > p
    "In the reaction, the second bond of the C=C breaks and its electrons are used to form new bonds. A new atom or group adds to <strong>each</strong> carbon of the old double bond. Two molecules become one, so this is <dfn>electrophilic addition</dfn>. The product is saturated.": "この反応では、C=C の 2 本目の結合が切れ、その電子が新しい結合をつくるのに使われます。もとの二重結合の<strong>それぞれの</strong>炭素に、新しい原子または原子団が付加します。2 つの分子が 1 つになるので、これは<dfn>求電子付加反応 <span class=\"en-term\">(electrophilic addition)</span></dfn>です。生成物は飽和化合物です。",

    // Electrophilic addition to alkenes > table > caption
    "Addition reactions of ethene": "ethene の付加反応",

    // Electrophilic addition to alkenes > table > th
    // widget string (assets/js/widgets-r3-4.js)
    "Reagent": "試薬",

    // Electrophilic addition to alkenes > table > th
    "Equation": "反応式",

    // Electrophilic addition to alkenes > table > th
    // widget string (assets/js/widgets-r3-4.js)
    "Product": "生成物",

    // Electrophilic addition to alkenes > table > th
    "Typical conditions": "一般的な条件",

    // Electrophilic addition to alkenes > table > th
    "hydrogen": "水素",

    // Electrophilic addition to alkenes > table > td
    "ethane (alkane)": "ethane（アルカン）",

    // Electrophilic addition to alkenes > table > td
    "nickel catalyst, about 150 °C": "ニッケル触媒、約 150 °C",

    // Electrophilic addition to alkenes > table > th
    "halogen": "ハロゲン",

    // Electrophilic addition to alkenes > table > td
    "1,2-dibromoethane (dihalogenoalkane)": "1,2-dibromoethane（ジハロゲノアルカン）",

    // Electrophilic addition to alkenes > table > td
    // widget string (assets/js/widgets-r3-4.js)
    "room temperature": "室温",

    // Electrophilic addition to alkenes > table > th
    "hydrogen halide": "ハロゲン化水素",

    // Electrophilic addition to alkenes > table > td
    "bromoethane (halogenoalkane)": "bromoethane（ハロゲノアルカン）",

    // Electrophilic addition to alkenes > table > th
    "water (steam)": "水（水蒸気）",

    // Electrophilic addition to alkenes > table > td
    "ethanol (alcohol)": "ethanol（アルコール）",

    // Electrophilic addition to alkenes > table > td
    "steam, acid catalyst (for example phosphoric acid), high temperature and pressure": "水蒸気、酸触媒 (たとえばリン酸)、高温・高圧",

    // Electrophilic addition to alkenes > p
    "The electrophile is the δ+ H of HBr, the H<sup>+</sup> of the acid catalyst in hydration, or a halogen molecule polarized by the electron-rich double bond. Addition of hydrogen also turns an alkene into an alkane, but H<sub>2</sub> is not an electrophile; it needs a metal catalyst. You met it in Reactivity 3.2.11 as hydrogenation, a reduction.": "求電子試薬になるのは、HBr の δ+ の H、水和での酸触媒の H<sup>+</sup>、または電子が豊富な二重結合に分極させられたハロゲン分子です。水素の付加でもアルケンはアルカンになりますが、H<sub>2</sub> は求電子試薬ではなく、金属触媒が必要です。水素の付加は、Reactivity 3.2.11 で、還元である水素付加 (hydrogenation) として学びました。",

    // Electrophilic addition to alkenes > common mistake > p
    "In addition, nothing is lost: the product contains every atom of both reactants. If your equation has a second product, such as HBr, you have written a substitution, not an addition.": "付加反応では、何も失われません。生成物には、2 つの反応物のすべての原子が含まれます。反応式に HBr などの 2 つ目の生成物があるなら、書いたのは付加ではなく置換です。",

    // Electrophilic addition to alkenes > aria-label attribute
    "Side view of a bromine molecule approaching ethene. The two carbon atoms of the C=C bond lie in a horizontal plane. Above and below that plane are lobes of electron density, the pi bond. A bromine molecule approaches from above. The pi electrons repel the electrons in the bromine molecule, so the nearer Br atom becomes slightly positive and the farther Br atom slightly negative: an induced dipole. A curly arrow starts at the pi bond and ends at the nearer bromine atom.": "臭素分子が ethene に近づくところを横から見た図。C=C 結合の 2 つの炭素原子は、水平な平面にあります。その平面の上と下には、電子密度のふくらみ、つまり π 結合があります。臭素分子が上から近づきます。π 電子が臭素分子の電子と反発するので、近いほうの Br 原子はわずかに正に、遠いほうの Br 原子はわずかに負になります。これが誘起双極子です。曲がった矢印は π 結合から始まり、近いほうの臭素原子で終わります。",

    // Electrophilic addition to alkenes > figure label
    "induced dipole": "誘起双極子",

    // Electrophilic addition to alkenes > figure label
    "plane of the C=C": "C=C を含む平面",

    // Electrophilic addition to alkenes > figcaption
    "Why alkenes attract electrophiles: the π electrons sit above and below the plane of the molecule. They induce a dipole in an approaching Br₂, and the δ+ Br is attacked.": "アルケンが求電子試薬を引きつける理由：π 電子は分子の平面の上下にあります。近づいてくる Br₂ に双極子を誘起し、δ+ の Br が攻撃されます。",

    // Electrophilic addition to alkenes > h3
    "The bromine water test": "臭素水による検出",

    // Electrophilic addition to alkenes > p
    "Bromine water is orange (orange-brown). Shake it with an alkene and it turns <strong>colourless</strong>, because the bromine is used up as it adds across the C=C bond. An alkane gives no colour change (in the dark, there is no radical substitution). So bromine water tells unsaturated compounds from saturated ones.": "臭素水は橙色 (橙褐色) です。アルケンと振り混ぜると、臭素が C=C 結合に付加して消費されるので、<strong>無色</strong>になります。アルカンでは (暗所では、ラジカル置換が起こらないため) 色は変わりません。このように、臭素水を使うと不飽和化合物と飽和化合物を区別できます。",

    // Electrophilic addition to alkenes > exam tip (shown in English + translation) > p
    "State both colours: \"orange to colourless\". \"The bromine water goes clear\" does not score: clear means see-through, and orange bromine water is already clear.": "2 つの色を両方書きます。「橙色から無色」です。「臭素水が透明になる」では得点できません。透明とは透き通っているという意味で、橙色の臭素水ももともと透き通っているからです。",

    // Electrophilic addition to alkenes > not needed for IB > p
    "In bromine water some of the product also contains an OH group. You do not need to know this; the colour change is what is tested.": "臭素水の中では、生成物の一部は OH 基も含みます。これは知らなくてかまいません。試されるのは色の変化です。",

    // Electrophilic addition to alkenes > aria-label attribute
    "Four test tubes in two pairs. Left pair: bromine water, which is orange, is shaken with an alkene and becomes colourless. Right pair: bromine water is shaken with an alkane and stays orange.": "試験管 4 本が 2 組に分かれています。左の組：橙色の臭素水をアルケンと振り混ぜると、無色になります。右の組：臭素水をアルカンと振り混ぜると、橙色のままです。",

    // Electrophilic addition to alkenes > figure label
    "shake": "振る",

    // Electrophilic addition to alkenes > figure label
    "Bromine water + alkene": "臭素水 + アルケン",

    // Electrophilic addition to alkenes > figure label
    "Bromine water + alkane": "臭素水 + アルカン",

    // Electrophilic addition to alkenes > figure label
    "orange": "橙色",

    // Electrophilic addition to alkenes > figure label
    "colourless": "無色",

    // Electrophilic addition to alkenes > figure label
    "positive test": "陽性",

    // Electrophilic addition to alkenes > figure label
    "no change": "変化なし",

    // Electrophilic addition to alkenes > figcaption
    "The bromine water test. Alkene: orange to colourless as bromine adds across C=C. Alkane: stays orange, because there is no reaction in the dark.": "臭素水による検出。アルケン：臭素が C=C に付加して、橙色から無色になります。アルカン：暗所では反応しないので、橙色のままです。",

    // Electrophilic addition to alkenes > h3
    "Unsymmetrical alkenes": "非対称なアルケン",

    // Electrophilic addition to alkenes > p
    "In propene, <span class=\"chem\">CH2=CHCH3</span>, the two carbons of the double bond are different. So when HBr adds, the H can go to either carbon. Two products are possible, 1-bromopropane and 2-bromopropane. With bromine there is only one product, because the same atom adds to both carbons.": "propene、<span class=\"chem\">CH2=CHCH3</span> では、二重結合の 2 つの炭素が異なります。そのため HBr が付加するとき、H はどちらの炭素にも付くことができ、1-bromopropane と 2-bromopropane の 2 つの生成物が考えられます。臭素の場合は、同じ原子が両方の炭素に付くので、生成物は 1 つだけです。",

    // Electrophilic addition to alkenes > not needed for IB > p
    "Predicting which of the two products is the major one, and explaining why with carbocation stability, is Additional HL. The guide explains it with carbocations, not with a named rule.": "2 つの生成物のうちどちらが主生成物かを予測し、カルボカチオンの安定性で理由を説明することは、HL 追加内容です。指導の手引きでは、名前の付いた法則ではなく、カルボカチオンで説明しています。",

    // Electrophilic addition to alkenes > widget > data-title attribute
    "Alkene addition explorer": "アルケン付加反応エクスプローラー",

    // Electrophilic addition to alkenes > widget > figcaption
    "Choose an alkene and a reagent. Predict the product first, then press Show the product. Try propene with HBr or water to see two possible products.": "アルケンと試薬を選びましょう。まず生成物を予測してから、「生成物を表示」を押します。propene と HBr または水で試すと、2 つの生成物の可能性が見られます。",

    // Electrophilic addition to alkenes > aria-label attribute
    "A map of the addition reactions of ethene. Ethene reacts with hydrogen, using a nickel catalyst at about 150 degrees Celsius, to give ethane. With bromine at room temperature it gives 1,2-dibromoethane. With hydrogen bromide at room temperature it gives bromoethane. With steam and an acid catalyst at high temperature and pressure it gives ethanol.": "ethene の付加反応の地図。ethene は、ニッケル触媒を使って約 150 度で水素と反応し、ethane になります。室温で臭素と反応すると 1,2-dibromoethane になります。室温で臭化水素と反応すると bromoethane になります。高温・高圧で、酸触媒と水蒸気と反応すると ethanol になります。",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethene": "ethene",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethane": "ethane",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dibromoethane": "1,2-dibromoethane",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "bromoethane": "bromoethane",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethanol": "ethanol",

    // Electrophilic addition to alkenes > figcaption
    "Ethene and four reagents, with the product and conditions for each. In every case the product contains all the atoms of both reactants: nothing is lost.": "ethene と 4 つの試薬。それぞれの生成物と条件を示します。どの場合も、生成物には 2 つの反応物のすべての原子が含まれ、何も失われません。",

    // Electrophilic addition to alkenes > worked example > h3
    "Three reactions of but-2-ene": "but-2-ene の 3 つの反応",

    // Electrophilic addition to alkenes > worked example > p
    "Write equations, using condensed structural formulas, for the reactions of but-2-ene, <span class=\"chem\">CH3CH=CHCH3</span>, with (a) chlorine, (b) hydrogen bromide and (c) steam. Name each product.": "but-2-ene、<span class=\"chem\">CH3CH=CHCH3</span> と、(a) 塩素、(b) 臭化水素、(c) 水蒸気との反応の反応式を、簡略化した構造式で書きなさい。それぞれの生成物の名前も答えなさい。",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "Find the double bond": "二重結合を見つける",

    // Electrophilic addition to alkenes > worked example > p
    "The new atoms go onto carbons 2 and 3, the two carbons of the C=C.": "新しい原子は、C=C の 2 つの炭素である、炭素 2 と炭素 3 に付きます。",

    // Electrophilic addition to alkenes > worked example > p
    "Carbons 2 and 3 each gain one new atom or group. Carbons 1 and 4 do not change.": "炭素 2 と炭素 3 には、それぞれ新しい原子または原子団が 1 つ付きます。炭素 1 と炭素 4 は変わりません。",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(a) Chlorine": "(a) 塩素",

    // Electrophilic addition to alkenes > worked example > p
    "One Cl atom goes to each carbon of the double bond.": "二重結合の炭素のそれぞれに、Cl 原子が 1 個ずつ付きます。",

    // Electrophilic addition to alkenes > worked example > p
    "2,3-dichlorobutane.": "2,3-dichlorobutane。",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(b) Hydrogen bromide": "(b) 臭化水素",

    // Electrophilic addition to alkenes > worked example > p
    "H goes to one carbon and Br to the other. But-2-ene is symmetrical, so both ways give the same product.": "一方の炭素に H、もう一方に Br が付きます。but-2-ene は対称なので、どちら向きでも同じ生成物になります。",

    // Electrophilic addition to alkenes > worked example > p
    "2-bromobutane.": "2-bromobutane。",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(c) Steam": "(c) 水蒸気",

    // Electrophilic addition to alkenes > worked example > p
    "H goes to one carbon and OH to the other.": "一方の炭素に H、もう一方に OH が付きます。",

    // Electrophilic addition to alkenes > worked example > p
    "butan-2-ol, a secondary alcohol.": "butan-2-ol、第二級アルコール。",

    // Electrophilic addition to alkenes > worked example > p
    "(a) 2,3-dichlorobutane; (b) 2-bromobutane; (c) butan-2-ol. Each time, one product only, because but-2-ene is symmetrical.": "(a) 2,3-dichlorobutane、(b) 2-bromobutane、(c) butan-2-ol。どの場合も、but-2-ene は対称なので、生成物は 1 つだけです。",

    // Electrophilic addition to alkenes > try it > p
    "1.40 g of ethene reacts completely with bromine. Calculate the mass of 1,2-dibromoethane formed.": "1.40 g の ethene が臭素と完全に反応します。生成する 1,2-dibromoethane の質量を計算しなさい。",

    // Electrophilic addition to alkenes > try it > li
    "<i>M</i>(<span class=\"chem\">C2H4</span>) = 28.06 <span class=\"unit\">g mol-1</span>; <i>M</i>(<span class=\"chem\">C2H4Br2</span>) = 187.86 <span class=\"unit\">g mol-1</span>.": "<i>M</i>(<span class=\"chem\">C2H4</span>) = 28.06 <span class=\"unit\">g mol-1</span>; <i>M</i>(<span class=\"chem\">C2H4Br2</span>) = 187.86 <span class=\"unit\">g mol-1</span>.",

    // Electrophilic addition to alkenes > try it > li
    "One mole of ethene gives one mole of 1,2-dibromoethane.": "1 mol の ethene から、1 mol の 1,2-dibromoethane ができます。",

    // Electrophilic addition to alkenes > aria-label attribute
    "A two-route synthesis. Ethene reacts with hydrogen bromide by electrophilic addition to give bromoethane. Bromoethane reacts with hydroxide ions by nucleophilic substitution to give ethanol. A second route goes straight from ethene to ethanol by electrophilic addition of steam with an acid catalyst.": "2 通りの合成経路。ethene は、求電子付加反応で臭化水素と反応して bromoethane になります。bromoethane は、求核置換反応で水酸化物イオンと反応して ethanol になります。もう 1 つの経路は、酸触媒を使った水蒸気の求電子付加反応で、ethene から ethanol へ直接進みます。",

    // Electrophilic addition to alkenes > figure label
    "addition": "付加",

    // Electrophilic addition to alkenes > figure label
    "substitution": "置換",

    // Electrophilic addition to alkenes > figure label
    "Route 2: one step (addition)": "経路 2：1 段階 (付加)",

    // Electrophilic addition to alkenes > figure label
    "Route 1: two steps (addition, then substitution)": "経路 1：2 段階 (付加、そして置換)",

    // Electrophilic addition to alkenes > figcaption
    "Reactions chain into pathways. Ethene to ethanol takes two steps by way of bromoethane (addition, then substitution), or one step with steam. Naming the type of each step is a common exam task.": "反応はつながって、反応経路になります。ethene から ethanol へは、bromoethane を経て 2 段階 (付加、そして置換) で進むか、水蒸気を使って 1 段階で進みます。各段階の反応の種類を答えるのは、試験でよく出る課題です。",

    // Electrophilic addition to alkenes > data-title attribute
    "Electrophilic addition: quick check": "求電子付加反応：確認クイズ",

    // Linking it up > h2
    "Linking it up": "つなげて考えよう",

    // Linking it up > h3
    "How does bond polarity decide where a nucleophile or an electrophile attacks?": "結合の極性は、求核試薬や求電子試薬がどこを攻撃するかを、どのように決めるのでしょうか。",

    // Linking it up > p
    "Differences in electronegativity (Structure 2.2) make some bonds polar. A nucleophile is drawn to the δ+ end, such as the carbon of a C–Br bond. An electrophile is drawn to electron-rich places, such as the δ− end of a bond, a lone pair, or the two pairs of a C=C bond.": "電気陰性度の差 (Structure 2.2) によって、極性をもつ結合ができます。求核試薬は、C–Br 結合の炭素のような δ+ の側に引かれます。求電子試薬は、結合の δ− の側、非共有電子対、C=C 結合の 2 組の電子対のような、電子が豊富な場所に引かれます。",

    // Linking it up > h3
    "How are radical reactions and electron-pair reactions different?": "ラジカル反応と電子対の反応は、どう違うのでしょうか。",

    // Linking it up > p
    "In Reactivity 3.3, bonds break homolytically and species with single unpaired electrons react, shown by fishhook arrows. Here, bonds break heterolytically, ions often form, and each new bond is made from a pair donated by one partner, shown by full curly arrows. An alkane reacts with chlorine only by radicals; an alkene reacts with bromine by electrophilic addition, even in the dark.": "Reactivity 3.3 では、結合は均等に切れ、対をつくっていない電子を 1 個もつ化学種が反応します。これは片羽の矢印で表します。ここでは、結合は不均等に切れ、イオンができることが多く、新しい結合はどれも一方の相手が供与した電子対でつくられます。これは両羽の曲がった矢印で表します。アルカンが塩素と反応するのはラジカルによる場合だけです。アルケンは、暗所でも求電子付加反応で臭素と反応します。",

    // Linking it up > h3
    "How can these reactions be used to make one compound from another?": "これらの反応は、ある化合物から別の化合物をつくるのにどう使えるのでしょうか。",

    // Linking it up > p
    "Each reaction changes one functional group into another (Structure 3.2). For example, ethene with HBr gives bromoethane, and bromoethane with aqueous hydroxide gives ethanol. Ethanol can then be oxidized (Reactivity 3.2). Chains of reactions like this are how chemists plan a synthesis.": "どの反応も、1 つの官能基を別の官能基に変えます (Structure 3.2)。たとえば、ethene と HBr から bromoethane ができ、bromoethane と水酸化物イオン水溶液から ethanol ができます。ethanol はさらに酸化できます (Reactivity 3.2)。このような反応の連なりが、化学者が合成を計画する方法です。",

    // Linking it up > h3
    "Is the \"proton\" of an acid an electrophile?": "酸の「プロトン」は求電子試薬でしょうか。",

    // Linking it up > p
    "Yes. H<sup>+</sup> has no electrons, so it can only accept a pair. When a Brønsted–Lowry base accepts a proton (Reactivity 3.1), it donates a lone pair to the H<sup>+</sup>, so the base is acting as a nucleophile. The same electron-pair idea links both topics.": "はい。H<sup>+</sup> には電子がないので、電子対を受け取ることしかできません。ブレンステッド・ローリーの塩基がプロトンを受け取る (Reactivity 3.1) とき、塩基は H<sup>+</sup> に非共有電子対を供与するので、塩基は求核試薬としてはたらいています。同じ電子対の考え方が、2 つの単元をつないでいます。",

    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. You get feedback after each question, and questions you have not yet answered correctly come up first.": "基本から発展まで、3 つのセットがあります。1 問ごとにフィードバックがあり、まだ正解していない問題が先に出ます。",

    // Exam-style practice > data-title attribute
    "3.4 Foundation: one idea at a time": "3.4 基礎：1 つずつ理解する",

    // Exam-style practice > data-title attribute
    "3.4 Exam standard": "3.4 試験レベル",

    // Exam-style practice > data-title attribute
    "3.4 Challenge": "3.4 チャレンジ",

    // Where this topic continues > data-toc attribute
    "Next: Additional HL": "次は：Additional HL",

    // Where this topic continues > h2
    "Where this topic continues": "この単元の続き",

    // Where this topic continues > p
    "This is the end of the SL and HL core for Reactivity 3.4. SL students have now finished the topic.": "ここまでが、Reactivity 3.4 の SL と HL に共通の内容です。SL の生徒は、この単元を学び終えました。",

    // Where this topic continues > p
    "HL students continue on the Additional HL page. It covers Lewis acids and bases, coordination bonds and complex ions, the SN1 and SN2 mechanisms, how the leaving group affects the rate, the mechanisms of electrophilic addition, carbocation stability with unsymmetrical alkenes, and electrophilic substitution of benzene.": "HL の生徒は、Additional HL のページに進みます。ルイス酸とルイス塩基、配位結合と錯イオン、SN1 と SN2 の反応機構、脱離基が反応速度に与える影響、求電子付加の反応機構、非対称なアルケンでのカルボカチオンの安定性、ベンゼンの求電子置換反応を扱います。",

    // Where this topic continues > p
    "<a class=\"btn btn--primary\" href=\"r3-4h.html\">Go to 3.4 Additional HL</a>": "<a class=\"btn btn--primary\" href=\"r3-4h.html\">3.4 Additional HL へ進む</a>",

    // widget string (assets/js/widgets-r3-4.js)
    "The oxygen has three lone pairs and a negative charge. It donates a lone pair to form a new bond.": "酸素には 3 組の非共有電子対と負電荷があります。非共有電子対の 1 組を供与して、新しい結合をつくります。",

    // widget string (assets/js/widgets-r3-4.js)
    "Water is neutral, but its oxygen has two lone pairs it can donate. Nucleophiles can be neutral.": "水は中性ですが、酸素には供与できる非共有電子対が 2 組あります。求核試薬は中性でもかまいません。",

    // widget string (assets/js/widgets-r3-4.js)
    "The nitrogen has a lone pair it can donate. A neutral nucleophile.": "窒素には、供与できる非共有電子対があります。中性の求核試薬です。",

    // widget string (assets/js/widgets-r3-4.js)
    "The chloride ion has four lone pairs and a negative charge. It can donate a pair.": "塩化物イオンには 4 組の非共有電子対と負電荷があります。電子対を供与できます。",

    // widget string (assets/js/widgets-r3-4.js)
    "The cyanide ion has a lone pair on carbon and a negative charge. It donates a pair.": "シアン化物イオンの炭素には非共有電子対と負電荷があります。電子対を供与します。",

    // widget string (assets/js/widgets-r3-4.js)
    "A hydrogen ion has no electrons at all. It accepts a pair of electrons to form a bond.": "水素イオンには電子がまったくありません。電子対を受け取って結合をつくります。",

    // widget string (assets/js/widgets-r3-4.js)
    "A positive ion that can accept a pair of electrons from a nucleophile.": "求核試薬から電子対を受け取ることのできる正イオンです。",

    // widget string (assets/js/widgets-r3-4.js)
    "Br is more electronegative, so the H end of the bond is δ+. That H accepts a pair of electrons, for example from the C=C bond of an alkene.": "Br のほうが電気陰性度が大きいので、結合の H 側は δ+ になります。その H が、たとえばアルケンの C=C 結合から電子対を受け取ります。",

    // widget string (assets/js/widgets-r3-4.js)
    "The carbon bonded to Br is δ+. A nucleophile donates a pair to this carbon, so the halogenoalkane is the electrophile in nucleophilic substitution.": "Br と結合した炭素は δ+ です。求核試薬はこの炭素に電子対を供与するので、ハロゲノアルカンは求核置換反応の求電子試薬です。",

    // widget string (assets/js/widgets-r3-4.js)
    "Br–Br is non-polar on its own. Near the electron-rich C=C bond of an alkene it becomes polarized, and the δ+ Br atom accepts a pair. It acts as an electrophile.": "Br–Br は、それだけでは無極性です。アルケンの電子が豊富な C=C 結合の近くでは分極し、δ+ の Br 原子が電子対を受け取ります。求電子試薬としてはたらきます。",

    // widget string (assets/js/widgets-r3-4.js)
    "Methane has no lone pair to donate and no δ+ atom or empty space to accept a pair. It is neither.": "メタンには、供与できる非共有電子対も、電子対を受け取れる δ+ の原子や空の軌道もありません。どちらでもありません。",

    // widget string (assets/js/widgets-r3-4.js)
    "Hydrogen has no lone pair and a non-polar bond. It is neither a nucleophile nor an electrophile.": "水素には非共有電子対がなく、結合も無極性です。求核試薬でも求電子試薬でもありません。",

    // widget string (assets/js/widgets-r3-4.js)
    "nucleophile": "求核試薬",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophile": "求電子試薬",

    // widget string (assets/js/widgets-r3-4.js)
    "neither": "どちらでもない",

    // widget string (assets/js/widgets-r3-4.js)
    "Score": "得点",

    // widget string (assets/js/widgets-r3-4.js)
    "Lone pair to donate?": "供与できる非共有電子対はある？",

    // widget string (assets/js/widgets-r3-4.js)
    "Can accept a pair?": "電子対を受け取れる？",

    // widget string (assets/js/widgets-r3-4.js)
    "Next species": "次の化学種",

    // widget string (assets/js/widgets-r3-4.js)
    "Lewis formula of {f}": "{f} のルイス構造式",

    // widget string (assets/js/widgets-r3-4.js)
    "Is this species a nucleophile, an electrophile, or neither?": "この化学種は、求核試薬、求電子試薬、どちらでもない、のどれでしょうか。",

    // widget string (assets/js/widgets-r3-4.js)
    "{r} of {n}": "{n} 問中 {r} 問",

    // widget string (assets/js/widgets-r3-4.js)
    "yes": "はい",

    // widget string (assets/js/widgets-r3-4.js)
    "no": "いいえ",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct: {k}.": "正解：{k}。",

    // widget string (assets/js/widgets-r3-4.js)
    "It does have lone pairs on Br, but that is not how it reacts. Look for a δ+ atom that can accept a pair from a partner.": "Br には非共有電子対がありますが、反応のしかたはそれではありません。相手から電子対を受け取れる δ+ の原子を探しましょう。",

    // widget string (assets/js/widgets-r3-4.js)
    "A nucleophile must have a lone pair that it can donate to form a new bond. Look again at the drawing.": "求核試薬には、新しい結合をつくるために供与できる非共有電子対が必要です。図をもう一度見てみましょう。",

    // widget string (assets/js/widgets-r3-4.js)
    "An electrophile accepts a pair of electrons: it is positive, δ+, or short of electrons. Is that true here?": "求電子試薬は電子対を受け取ります。正電荷または δ+ をもつか、電子が不足しています。ここでは、そうなっているでしょうか。",

    // widget string (assets/js/widgets-r3-4.js)
    "Look for a lone pair to donate, or a positive or δ+ atom that could accept a pair.": "供与できる非共有電子対か、電子対を受け取れる正電荷または δ+ の原子を探しましょう。",

    // widget string (assets/js/widgets-r3-4.js)
    "chloromethane": "chloromethane",

    // widget string (assets/js/widgets-r3-4.js)
    "methanol": "methanol",

    // widget string (assets/js/widgets-r3-4.js)
    "1-iodopropane": "1-iodopropane",

    // widget string (assets/js/widgets-r3-4.js)
    "propan-1-ol": "propan-1-ol",

    // widget string (assets/js/widgets-r3-4.js)
    "1-bromobutane": "1-bromobutane",

    // widget string (assets/js/widgets-r3-4.js)
    "butan-1-ol": "butan-1-ol",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromo-2-methylpropane": "2-bromo-2-methylpropane",

    // widget string (assets/js/widgets-r3-4.js)
    "2-methylpropan-2-ol": "2-methylpropan-2-ol",

    // widget string (assets/js/widgets-r3-4.js)
    "hydroxide ion, OH⁻": "水酸化物イオン、OH⁻",

    // widget string (assets/js/widgets-r3-4.js)
    "warm aqueous sodium hydroxide (heat under reflux)": "温めた水酸化ナトリウム水溶液 (加熱還流)",

    // widget string (assets/js/widgets-r3-4.js)
    "water, H₂O": "水、H₂O",

    // widget string (assets/js/widgets-r3-4.js)
    "warm water: much slower than with OH⁻, because water is neutral": "温水：水は中性なので、OH⁻ よりずっと遅い",

    // widget string (assets/js/widgets-r3-4.js)
    "ammonia, NH₃": "アンモニア、NH₃",

    // widget string (assets/js/widgets-r3-4.js)
    "excess ammonia, heated in a sealed tube": "過剰のアンモニア、封管中で加熱",

    // widget string (assets/js/widgets-r3-4.js)
    "Halogenoalkane": "ハロゲノアルカン",

    // widget string (assets/js/widgets-r3-4.js)
    "Show the answer": "答えを見る",

    // widget string (assets/js/widgets-r3-4.js)
    "Leaving group": "脱離基",

    // widget string (assets/js/widgets-r3-4.js)
    "Organic product": "有機生成物",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 1 of 3.": "ステップ 1 / 3。",

    // widget string (assets/js/widgets-r3-4.js)
    "Which atom does the nucleophile donate its electron pair to?": "求核試薬は、どの原子に電子対を供与するでしょうか。",

    // widget string (assets/js/widgets-r3-4.js)
    "the carbon bonded to the halogen (δ+)": "ハロゲンと結合した炭素 (δ+)",

    // widget string (assets/js/widgets-r3-4.js)
    "the halogen atom (δ−)": "ハロゲン原子 (δ−)",

    // widget string (assets/js/widgets-r3-4.js)
    "a hydrogen atom": "水素原子",

    // widget string (assets/js/widgets-r3-4.js)
    "The halogen is δ−. It repels the electron pair of the nucleophile. Look for the δ+ atom.": "ハロゲンは δ− です。求核試薬の電子対と反発します。δ+ の原子を探しましょう。",

    // widget string (assets/js/widgets-r3-4.js)
    "The C–H bonds are almost non-polar. The nucleophile is attracted to the atom with a partial positive charge.": "C–H 結合はほとんど無極性です。求核試薬は、部分的に正の電荷をもつ原子に引かれます。",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. The halogen is more electronegative than carbon, so the C–{x} bond is polar and the carbon is δ+.": "正解です。ハロゲンは炭素より電気陰性度が大きいので、C–{x} 結合は極性をもち、炭素は δ+ になります。",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 2 of 3.": "ステップ 2 / 3。",

    // widget string (assets/js/widgets-r3-4.js)
    "As the new bond forms, the C–{x} bond breaks. What leaves?": "新しい結合ができるとき、C–{x} 結合が切れます。何が離れるでしょうか。",

    // widget string (assets/js/widgets-r3-4.js)
    "That would be homolytic fission. Here the bond breaks heterolytically: both electrons go one way.": "それは均等開裂です。ここでは結合が不均等に切れ、電子 2 個がどちらも同じ側へ行きます。",

    // widget string (assets/js/widgets-r3-4.js)
    "Both electrons of the C–{x} bond go to the more electronegative atom, so the halogen leaves with a negative charge.": "C–{x} 結合の電子 2 個は、電気陰性度の大きいほうの原子へ行くので、ハロゲンは負電荷をもって離れます。",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. Heterolytic fission: the halogen takes both electrons of the C–{x} bond and leaves as a halide ion. It is the leaving group.": "正解です。不均等開裂：ハロゲンが C–{x} 結合の電子 2 個を受け取り、ハロゲン化物イオンとして離れます。これが脱離基です。",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 3 of 3.": "ステップ 3 / 3。",

    // widget string (assets/js/widgets-r3-4.js)
    "What is the organic product?": "有機生成物は何でしょうか。",

    // widget string (assets/js/widgets-r3-4.js)
    "The halogen is replaced by the nucleophile, not by a hydrogen atom.": "ハロゲンは、水素原子ではなく求核試薬に置き換わります。",

    // widget string (assets/js/widgets-r3-4.js)
    "Look at which nucleophile was used. Its lone-pair atom ends up bonded to the carbon.": "どの求核試薬を使ったかを見ましょう。その非共有電子対をもつ原子が、炭素と結合します。",

    // widget string (assets/js/widgets-r3-4.js)
    "(with excess ammonia)": "(アンモニアが過剰のとき)",

    // widget string (assets/js/widgets-r3-4.js)
    "an amine": "アミン",

    // widget string (assets/js/widgets-r3-4.js)
    "a tertiary alcohol": "第三級アルコール",

    // widget string (assets/js/widgets-r3-4.js)
    "an alcohol (methanol)": "アルコール (methanol)",

    // widget string (assets/js/widgets-r3-4.js)
    "a primary alcohol": "第一級アルコール",

    // widget string (assets/js/widgets-r3-4.js)
    "Equations": "反応式",

    // widget string (assets/js/widgets-r3-4.js)
    "Product: {p}, {c}. Conditions: {cond}.": "生成物：{p}、{c}。条件：{cond}。",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. The nucleophile has replaced the halogen, giving {p}.": "正解です。求核試薬がハロゲンに置き換わって、{p} ができました。",

    // widget string (assets/js/widgets-r3-4.js)
    "For a tertiary halogenoalkane the C–Br bond breaks first and the nucleophile bonds afterwards, in two separate steps. The equation is the same. The details are Additional HL (Reactivity 3.4, SN1).": "第三級ハロゲノアルカンでは、まず C–Br 結合が切れ、そのあとで求核試薬が結合します。2 つの別々の段階で進みます。反応式は同じです。詳しくは HL 追加内容 (Reactivity 3.4、SN1) で学びます。",

    // widget string (assets/js/widgets-r3-4.js)
    "The same two electron-pair movements happen: a lone pair on the {a} atom forms the new bond to carbon, and the C–{x} pair leaves with {x}. The product then loses H⁺.": "同じ 2 つの電子対の動きが起こります。{a} 原子の非共有電子対が炭素との新しい結合をつくり、C–{x} の電子対は {x} とともに離れます。そのあと、生成物が H⁺ を失います。",

    // widget string (assets/js/widgets-r3-4.js)
    "Curly arrows: one arrow from a lone pair on the oxygen of the hydroxide ion to the δ+ carbon atom; a second arrow from the C–{x} bond to the {x} atom.": "曲がった矢印：1 本目は、水酸化物イオンの酸素の非共有電子対から δ+ の炭素原子へ。2 本目は、C–{x} 結合から {x} 原子へ。",

    // widget string (assets/js/widgets-r3-4.js)
    "Arrow 1 starts at a lone pair on O and ends at the δ+ carbon: the new C–O bond. Arrow 2 starts at the C–{x} bond and ends at {x}: that pair leaves with the halogen.": "矢印 1 は O の非共有電子対から始まり、δ+ の炭素で終わります。これが新しい C–O 結合です。矢印 2 は C–{x} 結合から始まり、{x} で終わります。この電子対はハロゲンとともに離れます。",

    // widget string (assets/js/widgets-r3-4.js)
    "propene": "propene",

    // widget string (assets/js/widgets-r3-4.js)
    "but-2-ene": "but-2-ene",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dichloroethane": "1,2-dichloroethane",

    // widget string (assets/js/widgets-r3-4.js)
    "chloroethane": "chloroethane",

    // widget string (assets/js/widgets-r3-4.js)
    "propane": "propane",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dichloropropane": "1,2-dichloropropane",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dibromopropane": "1,2-dibromopropane",

    // widget string (assets/js/widgets-r3-4.js)
    "2-chloropropane": "2-chloropropane",

    // widget string (assets/js/widgets-r3-4.js)
    "1-chloropropane": "1-chloropropane",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromopropane": "2-bromopropane",

    // widget string (assets/js/widgets-r3-4.js)
    "1-bromopropane": "1-bromopropane",

    // widget string (assets/js/widgets-r3-4.js)
    "propan-2-ol": "propan-2-ol",

    // widget string (assets/js/widgets-r3-4.js)
    "butane": "butane",

    // widget string (assets/js/widgets-r3-4.js)
    "2,3-dichlorobutane": "2,3-dichlorobutane",

    // widget string (assets/js/widgets-r3-4.js)
    "2,3-dibromobutane": "2,3-dibromobutane",

    // widget string (assets/js/widgets-r3-4.js)
    "2-chlorobutane": "2-chlorobutane",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromobutane": "2-bromobutane",

    // widget string (assets/js/widgets-r3-4.js)
    "butan-2-ol": "butan-2-ol",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen, H₂": "水素、H₂",

    // widget string (assets/js/widgets-r3-4.js)
    "addition (hydrogenation), a reduction": "付加 (水素付加)、還元",

    // widget string (assets/js/widgets-r3-4.js)
    "nickel catalyst, heat (about 150 °C)": "ニッケル触媒、加熱 (約 150 °C)",

    // widget string (assets/js/widgets-r3-4.js)
    "none: H₂ is not an electrophile; the metal catalyst is needed": "なし：H₂ は求電子試薬ではなく、金属触媒が必要",

    // widget string (assets/js/widgets-r3-4.js)
    "alkane": "アルカン",

    // widget string (assets/js/widgets-r3-4.js)
    "chlorine, Cl₂": "塩素、Cl₂",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophilic addition": "求電子付加反応",

    // widget string (assets/js/widgets-r3-4.js)
    "room temperature; no UV light needed": "室温。紫外線は不要",

    // widget string (assets/js/widgets-r3-4.js)
    "Cl₂, polarized by the C=C bond (δ+ Cl)": "C=C 結合で分極した Cl₂ (δ+ の Cl)",

    // widget string (assets/js/widgets-r3-4.js)
    "dihalogenoalkane": "ジハロゲノアルカン",

    // widget string (assets/js/widgets-r3-4.js)
    "bromine, Br₂": "臭素、Br₂",

    // widget string (assets/js/widgets-r3-4.js)
    "Br₂, polarized by the C=C bond (δ+ Br)": "C=C 結合で分極した Br₂ (δ+ の Br)",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen chloride, HCl": "塩化水素、HCl",

    // widget string (assets/js/widgets-r3-4.js)
    "the δ+ H of H–Cl": "H–Cl の δ+ の H",

    // widget string (assets/js/widgets-r3-4.js)
    "halogenoalkane": "ハロゲノアルカン",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen bromide, HBr": "臭化水素、HBr",

    // widget string (assets/js/widgets-r3-4.js)
    "the δ+ H of H–Br": "H–Br の δ+ の H",

    // widget string (assets/js/widgets-r3-4.js)
    "water (steam), H₂O": "水 (水蒸気)、H₂O",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophilic addition (hydration)": "求電子付加反応 (水和)",

    // widget string (assets/js/widgets-r3-4.js)
    "steam with an acid catalyst (for example phosphoric acid), high temperature and pressure": "水蒸気と酸触媒 (たとえばリン酸)、高温・高圧",

    // widget string (assets/js/widgets-r3-4.js)
    "H⁺ from the acid catalyst": "酸触媒の H⁺",

    // widget string (assets/js/widgets-r3-4.js)
    "Alkene": "アルケン",

    // widget string (assets/js/widgets-r3-4.js)
    "Show the product": "生成物を表示",

    // widget string (assets/js/widgets-r3-4.js)
    "Type of reaction": "反応の種類",

    // widget string (assets/js/widgets-r3-4.js)
    "Conditions": "条件",

    // widget string (assets/js/widgets-r3-4.js)
    "Alkene: {name}": "アルケン：{name}",

    // widget string (assets/js/widgets-r3-4.js)
    "Full structural formula of {name}": "{name} の完全な構造式",

    // widget string (assets/js/widgets-r3-4.js)
    "Possible product {k}: {name}": "考えられる生成物 {k}：{name}",

    // widget string (assets/js/widgets-r3-4.js)
    "Product: {name}": "生成物：{name}",

    // widget string (assets/js/widgets-r3-4.js)
    "Hide the product": "生成物を隠す",

    // widget string (assets/js/widgets-r3-4.js)
    "or": "または",

    // widget string (assets/js/widgets-r3-4.js)
    "Predict the product first: which atoms add to each carbon of the C=C bond? Then press Show the product.": "まず生成物を予測しましょう。C=C 結合のそれぞれの炭素に、どの原子が付くでしょうか。そのあと「生成物を表示」を押します。",

    // widget string (assets/js/widgets-r3-4.js)
    "The double bond becomes a single bond and the two new atoms or groups add one to each carbon of the old C=C. The product is saturated (type: {cls}).": "二重結合は単結合になり、2 つの新しい原子または原子団が、もとの C=C のそれぞれの炭素に 1 つずつ付きます。生成物は飽和化合物です (種類：{cls})。",

    // widget string (assets/js/widgets-r3-4.js)
    "Propene is unsymmetrical, so the H and the other group can add either way round, and two products are possible. Deciding which one is the major product is Additional HL (Reactivity 3.4).": "propene は非対称なので、H ともう一方の原子団はどちら向きにも付くことができ、2 つの生成物が考えられます。どちらが主生成物かを決めるのは、HL 追加内容 (Reactivity 3.4) です。",

    // widget string (assets/js/widgets-r3-4.js)
    "Bromine water test: orange bromine water turns colourless with an alkene, because the bromine is used up as it adds across the C=C bond. An alkane gives no change in the dark.": "臭素水による検出：橙色の臭素水は、アルケンでは無色になります。臭素が C=C 結合に付加して消費されるからです。アルカンは、暗所では変化しません。",

    // widget string (assets/js/widgets-r3-4.js)
    "Hydrogenation is covered in Reactivity 3.2.11 as a reduction.": "水素付加は、還元として Reactivity 3.2.11 で扱いました。",

  }
});
