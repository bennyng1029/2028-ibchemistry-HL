/* r3-4 — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-4', {
  strings: {

    // page title (browser tab)
    "3.4 Electron-pair sharing reactions | IB Chem Lab": "3.4 電子對共用反應 | IB Chem Lab",

    // Electron-pair sharing reactions > page header > p
    "Reactivity 3.4": "Reactivity 3.4",

    // Electron-pair sharing reactions > page header > h1
    "Electron-pair sharing reactions": "電子對共用反應",

    // Electron-pair sharing reactions > page header > span
    "What happens when a species possesses an electron pair?": "物種擁有一對電子時，會發生甚麼事？",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "你要做得到的事",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "In Reactivity 3.3, bonds broke and formed one electron at a time. Most organic reactions move electrons in pairs instead. One species gives a pair, another takes it, and a new bond forms.": "在 Reactivity 3.3 中，鍵每次斷開或形成一個電子。大多數有機反應卻是以電子對為單位轉移：一個物種給出電子對，另一個物種接受，並形成新的鍵。",

    // What you need to be able to do > p
    "This page is the SL and HL core of Reactivity 3.4. Tick each item when you can do it without your notes.": "本頁是 Reactivity 3.4 的 SL 和 HL 核心內容。每項做到時（不看筆記），就在框內打勾。",

    // What you need to be able to do > checklist > span
    "Explain heterolytic fission, with an equation, and say which ions form.": "用方程式解釋異裂，並說明形成哪些離子。",

    // What you need to be able to do > checklist > span
    "Draw full curly arrows that start at a lone pair or a bond and end at an atom.": "畫出完整的彎箭頭，由孤電子對或鍵出發，指向某個原子。",

    // What you need to be able to do > checklist > span
    "Recognize nucleophiles (electron-pair donors), both neutral and negative.": "辨認親核試劑（電子對給予體），包括中性和帶負電的。",

    // What you need to be able to do > checklist > span
    "Recognize electrophiles (electron-pair acceptors).": "辨認親電試劑（電子對接受體）。",

    // What you need to be able to do > checklist > span
    "Write equations for nucleophilic substitution of halogenoalkanes, for example with hydroxide ions, and describe how the electron pairs move.": "寫出鹵烷發生親核取代反應的方程式（例如與氫氧離子反應），並描述電子對如何移動。",

    // What you need to be able to do > checklist > span
    "Explain why alkenes are attacked by electrophiles.": "解釋為甚麼烯烴會受到親電試劑進攻。",

    // What you need to be able to do > checklist > span
    "Write equations for the addition of hydrogen, halogens, hydrogen halides and water to alkenes.": "寫出氫、鹵素、鹵化氫和水與烯烴加成的方程式。",

    // What you need to be able to do > checklist > span
    "Describe the bromine water test for an alkene.": "描述檢驗烯烴的溴水測試。",

    // What you need to be able to do > not needed for IB > data-title attribute
    "Where the mechanisms are": "機制在哪裏",

    // What you need to be able to do > not needed for IB > p
    "The full step-by-step mechanisms (SN1 and SN2, and electrophilic addition through a carbocation) are Additional HL. They are on the next page, Reactivity 3.4 Additional HL. Here you need the equations, the two kinds of species, and how electron pairs move.": "完整的逐步機制（SN1 和 SN2，以及經碳正離子的親電加成）屬於 HL 附加內容，在下一頁「Reactivity 3.4 HL 附加內容」。本頁你只需要掌握方程式、兩類物種，以及電子對如何移動。",

    // Heterolytic fission and curly arrows > data-toc attribute
    "Heterolytic fission": "異裂",

    // Heterolytic fission and curly arrows > h2
    "Heterolytic fission and curly arrows": "異裂和彎箭頭",

    // Heterolytic fission and curly arrows > p
    "A covalent bond is a shared pair of electrons. In <dfn data-def=\"Breaking of a covalent bond in which both bonding electrons remain with one of the two fragments.\">heterolytic fission</dfn>, the bond breaks unevenly: <strong>both</strong> bonding electrons stay with one of the two fragments.": "共價鍵是一對共用電子。在<dfn data-def=\"共價鍵斷開時，兩個成鍵電子都留在其中一個碎片上。\">異裂 <span class=\"en-term\">(heterolytic fission)</span></dfn>中，鍵不均等地斷開：<strong>兩個</strong>成鍵電子都留在其中一個碎片上。",

    // Heterolytic fission and curly arrows > data-def attribute
    "Breaking of a covalent bond in which both bonding electrons remain with one of the two fragments.": "共價鍵斷開時，兩個成鍵電子都留在其中一個碎片上。",

    // Heterolytic fission and curly arrows > p
    "The fragment that keeps the pair has one more electron than it started with, so it becomes a negative ion. The other fragment has lost its share, so it becomes a positive ion. Heterolytic fission makes <strong>ions</strong>, not radicals.": "保留電子對的碎片比原來多了一個電子，所以成為負離子。另一個碎片失去了自己的一份電子，所以成為正離子。異裂產生的是<strong>離子</strong>，不是自由基。",

    // Heterolytic fission and curly arrows > p
    "Which way does the pair go? Usually to the more electronegative atom. In hydrogen bromide, Br (3.0) is more electronegative than H (2.2), so the bond is already polar, H<sup>δ+</sup>–Br<sup>δ−</sup>, and Br takes the pair:": "電子對會去哪裏？通常去電負性較大的原子。在溴化氫中，Br (3.0) 的電負性比 H (2.2) 大，所以鍵本身已有極性，即 H<sup>δ+</sup>–Br<sup>δ−</sup>，電子對歸 Br 所有：",

    // Heterolytic fission and curly arrows > p
    // Heterolytic fission and curly arrows > table > td
    "<span class=\"chem\">HBr -&gt; H+ + Br-</span>": "<span class=\"chem\">HBr -&gt; H+ + Br-</span>",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Heterolytic fission of hydrogen bromide. One full curly arrow starts at the middle of the H–Br bond and ends at the Br atom. The products are a hydrogen ion and a bromide ion.": "溴化氫的異裂。一支完整的彎箭頭由 H–Br 鍵的中間出發，指向 Br 原子。生成物是氫離子和溴離子。",

    // Heterolytic fission and curly arrows > figcaption
    "A full curly arrow has a complete arrowhead. It shows a <strong>pair</strong> of electrons moving. Here it starts at the H–Br bond (where the pair is) and ends at Br (where the pair goes).": "完整的彎箭頭有完整的箭頭。它表示一<strong>對</strong>電子在移動。這裏它由 H–Br 鍵（電子對所在處）出發，指向 Br（電子對的去向）。",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Three polar bonds and where the shared pair goes in heterolytic fission. In H–Cl, chlorine (electronegativity 3.2) is more electronegative than hydrogen (2.2), so the pair goes to chlorine: H plus and Cl minus. In H–Br, bromine (3.0) takes the pair: H plus and Br minus. In H–OH, oxygen (3.4) takes the pair: H plus and OH minus. In each case a curly arrow starts at the bond and ends at the more electronegative atom.": "三個極性鍵，以及異裂時共用電子對的去向。在 H–Cl 中，氯（電負性 3.2）的電負性比氫 (2.2) 大，所以電子對歸氯：H 正離子和 Cl 負離子。在 H–Br 中，溴 (3.0) 得到電子對：H 正離子和 Br 負離子。在 H–OH 中，氧 (3.4) 得到電子對：H 正離子和 OH 負離子。每個例子中，彎箭頭都由鍵出發，指向電負性較大的原子。",

    // Heterolytic fission and curly arrows > figure label
    "Cl takes the pair": "Cl 得電子對",

    // Heterolytic fission and curly arrows > figure label
    "Br takes the pair": "Br 得電子對",

    // Heterolytic fission and curly arrows > figure label
    "O takes the pair": "O 得電子對",

    // Heterolytic fission and curly arrows > figcaption
    "The pair goes to the more electronegative atom. The curly arrow starts at the bond and ends at that atom. The numbers are electronegativity values from the data booklet.": "電子對歸電負性較大的原子。彎箭頭由鍵出發，指向該原子。數字是數據手冊中的電負性數值。",

    // Heterolytic fission and curly arrows > h3
    "Rules for curly arrows": "彎箭頭的規則",

    // Heterolytic fission and curly arrows > li
    "A full curly arrow shows the movement of a <strong>pair</strong> of electrons. (A fishhook, with half a head, shows one electron: Reactivity 3.3.)": "完整的彎箭頭表示一<strong>對</strong>電子的移動。（魚鈎形箭頭只有半個箭頭，表示一個電子：見 Reactivity 3.3。）",

    // Heterolytic fission and curly arrows > li
    "It <strong>starts</strong> where the electrons are now: a lone pair, a bond, or a negative charge.": "它由電子現在所在的地方<strong>出發</strong>：孤電子對、鍵，或負電荷。",

    // Heterolytic fission and curly arrows > li
    "It <strong>ends</strong> where they go: at an atom (or between two atoms, where a new bond forms).": "它<strong>終止</strong>於電子的去向：某個原子（或兩個原子之間，即新鍵形成之處）。",

    // Heterolytic fission and curly arrows > li
    "Electrons move. Atoms do not: never start an arrow at an atom with no lone pair, or at a positive charge.": "移動的是電子，不是原子：切勿由沒有孤電子對的原子，或由正電荷出發畫箭頭。",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Two blobs and an arrow. On the left an electron-rich region labelled nucleophile, with examples hydroxide, water, ammonia and bromide ion. On the right an electron-poor region labelled electrophile, with examples a hydrogen ion, the partly positive carbon of a halogenoalkane, and the partly positive hydrogen of hydrogen bromide. A curly arrow runs from the nucleophile to the electrophile and represents the donated pair that becomes the new bond.": "兩個團塊和一支箭頭。左邊是標示為親核試劑的富電子區域，例子有氫氧離子、水、氨和溴離子。右邊是標示為親電試劑的缺電子區域，例子有氫離子、鹵烷中帶部分正電荷的碳，以及溴化氫中帶部分正電荷的氫。一支彎箭頭由親核試劑指向親電試劑，代表給出的電子對成為新的鍵。",

    // Heterolytic fission and curly arrows > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "Nucleophile": "親核試劑",

    // Heterolytic fission and curly arrows > figure label
    "electron-rich": "富電子",

    // Heterolytic fission and curly arrows > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "Electrophile": "親電試劑",

    // Heterolytic fission and curly arrows > figure label
    "electron-poor (δ+ or +)": "缺電子（δ+ 或 +）",

    // Heterolytic fission and curly arrows > figure label
    "pair": "電子對",

    // Heterolytic fission and curly arrows > figure label
    "donates a pair": "給出電子對",

    // Heterolytic fission and curly arrows > figure label
    "accepts the pair": "接受電子對",

    // Heterolytic fission and curly arrows > figure label
    "the donated pair becomes the new bond": "給出的電子對成為新的鍵",

    // Heterolytic fission and curly arrows > figcaption
    "The nucleophile is the electron-pair donor and the electrophile is the acceptor. The curly arrow shows the pair moving, starting at the donor.": "親核試劑是電子對給予體，親電試劑是接受體。彎箭頭表示電子對的移動，由給予體出發。",

    // Heterolytic fission and curly arrows > table > caption
    "Two ways to break a covalent bond": "共價鍵斷開的兩種方式",

    // Heterolytic fission and curly arrows > table > th
    "Homolytic (3.3)": "均裂 (3.3)",

    // Heterolytic fission and curly arrows > table > th
    "Heterolytic (3.4)": "異裂 (3.4)",

    // Heterolytic fission and curly arrows > table > th
    "Bonding pair": "成鍵電子對",

    // Heterolytic fission and curly arrows > table > td
    "one electron to each fragment": "每個碎片得到一個電子",

    // Heterolytic fission and curly arrows > table > td
    "both electrons to one fragment": "其中一個碎片得到兩個電子",

    // Heterolytic fission and curly arrows > table > th
    "Products": "生成物",

    // Heterolytic fission and curly arrows > table > td
    "two radicals": "兩個自由基",

    // Heterolytic fission and curly arrows > table > td
    "a positive ion and a negative ion": "一個正離子和一個負離子",

    // Heterolytic fission and curly arrows > table > th
    "Arrows": "箭頭",

    // Heterolytic fission and curly arrows > table > td
    "two fishhook arrows": "兩支魚鈎形箭頭",

    // Heterolytic fission and curly arrows > table > td
    "one full curly arrow": "一支完整的彎箭頭",

    // Heterolytic fission and curly arrows > table > th
    "Example": "例子",

    // Heterolytic fission and curly arrows > table > td
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>": "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>",

    // Heterolytic fission and curly arrows > common mistake > p
    "A half-headed arrow in a heterolytic step loses the mark. Two electrons move, so the arrow needs a full head. Check the direction too: the arrow points <em>to</em> the atom that gains the pair.": "在異裂的步驟中畫半頭箭頭會失分。移動的是兩個電子，所以箭頭要有完整的箭頭。也要檢查方向：箭頭指向<em>得到</em>電子對的原子。",

    // Heterolytic fission and curly arrows > data-title attribute
    "Heterolytic fission: quick check": "異裂：快速小測",

    // Nucleophiles and electrophiles > data-toc attribute
    // Nucleophiles and electrophiles > h2
    "Nucleophiles and electrophiles": "親核試劑和親電試劑",

    // Nucleophiles and electrophiles > p
    "When a new bond forms from a pair of electrons, one reactant supplies the pair and the other receives it. Chemists give the two partners names.": "由一對電子形成新的鍵時，一個反應物提供電子對，另一個接受。化學家為這兩個角色起了名稱。",

    // Nucleophiles and electrophiles > p
    "A <dfn data-def=\"A reactant that forms a bond to its reaction partner (the electrophile) by donating both bonding electrons.\">nucleophile</dfn> is a reactant that forms a bond to its reaction partner by <strong>donating both bonding electrons</strong>. It is an electron-pair donor. It needs a lone pair (or another pair it can give). The name means \"nucleus-loving\": it is attracted to positive or δ+ atoms.": "<dfn data-def=\"一種反應物，藉着給出兩個成鍵電子，與它的反應對象（親電試劑）形成鍵。\">親核試劑 <span class=\"en-term\">(nucleophile)</span></dfn>是藉着<strong>給出兩個成鍵電子</strong>，與反應對象形成鍵的反應物。它是電子對給予體，必須有孤電子對（或其他可以給出的電子對）。這個名稱的意思是「愛原子核」：它會被正電荷或 δ+ 的原子吸引。",

    // Nucleophiles and electrophiles > data-def attribute
    "A reactant that forms a bond to its reaction partner (the electrophile) by donating both bonding electrons.": "一種反應物，藉着給出兩個成鍵電子，與它的反應對象（親電試劑）形成鍵。",

    // Nucleophiles and electrophiles > p
    "An <dfn data-def=\"A reactant that forms a bond to its reaction partner (the nucleophile) by accepting both bonding electrons from that partner.\">electrophile</dfn> is a reactant that forms a bond to its reaction partner by <strong>accepting both bonding electrons</strong>. It is an electron-pair acceptor. It is positive, δ+, or short of electrons. The name means \"electron-loving\".": "<dfn data-def=\"一種反應物，藉着從反應對象（親核試劑）接受兩個成鍵電子，與該對象形成鍵。\">親電試劑 <span class=\"en-term\">(electrophile)</span></dfn>是藉着<strong>接受兩個成鍵電子</strong>，與反應對象形成鍵的反應物。它是電子對接受體，帶正電、帶 δ+，或缺少電子。這個名稱的意思是「愛電子」。",

    // Nucleophiles and electrophiles > data-def attribute
    "A reactant that forms a bond to its reaction partner (the nucleophile) by accepting both bonding electrons from that partner.": "一種反應物，藉着從反應對象（親核試劑）接受兩個成鍵電子，與該對象形成鍵。",

    // Nucleophiles and electrophiles > table > caption
    "Common nucleophiles and electrophiles": "常見的親核試劑和親電試劑",

    // Nucleophiles and electrophiles > table > th
    "Charged": "帶電荷",

    // Nucleophiles and electrophiles > table > th
    "Neutral": "中性",

    // Nucleophiles and electrophiles > table > th
    "What to look for": "辨認要點",

    // Nucleophiles and electrophiles > table > th
    "Nucleophiles": "親核試劑",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">OH-</span>, <span class=\"chem\">Cl-</span>, <span class=\"chem\">Br-</span>, <span class=\"chem\">CN-</span>": "<span class=\"chem\">OH-</span>、<span class=\"chem\">Cl-</span>、<span class=\"chem\">Br-</span>、<span class=\"chem\">CN-</span>",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">H2O</span>, <span class=\"chem\">NH3</span>": "<span class=\"chem\">H2O</span>、<span class=\"chem\">NH3</span>",

    // Nucleophiles and electrophiles > table > td
    "a lone pair to donate": "有可給出的孤電子對",

    // Nucleophiles and electrophiles > table > th
    "Electrophiles": "親電試劑",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">H+</span>, <span class=\"chem\">NO2+</span>": "<span class=\"chem\">H+</span>、<span class=\"chem\">NO2+</span>",

    // Nucleophiles and electrophiles > table > td
    "the δ+ H of <span class=\"chem\">HBr</span>; the δ+ C of a halogenoalkane; <span class=\"chem\">Br2</span> near a C=C bond": "<span class=\"chem\">HBr</span> 中 δ+ 的 H；鹵烷中 δ+ 的 C；靠近 C=C 鍵的 <span class=\"chem\">Br2</span>",

    // Nucleophiles and electrophiles > table > td
    "a positive or δ+ atom that can accept a pair": "能接受電子對、帶正電或 δ+ 的原子",

    // Nucleophiles and electrophiles > key idea > p
    "Nucleophiles donate a pair; electrophiles accept a pair. A curly arrow always runs <em>from</em> the nucleophile <em>to</em> the electrophile.": "親核試劑給出電子對；親電試劑接受電子對。彎箭頭總是<em>由</em>親核試劑<em>指向</em>親電試劑。",

    // Nucleophiles and electrophiles > common mistake > p
    "A nucleophile does not have to be negative. Water and ammonia are neutral nucleophiles: what matters is the lone pair. And a species with no lone pair, such as methane, cannot be a nucleophile, however many electrons it has.": "親核試劑不一定帶負電。水和氨是中性的親核試劑：關鍵是孤電子對。而沒有孤電子對的物種（例如甲烷），無論有多少電子，都不可能是親核試劑。",

    // Nucleophiles and electrophiles > widget > data-title attribute
    "Nucleophile, electrophile or neither?": "親核試劑、親電試劑，還是兩者皆非？",

    // Nucleophiles and electrophiles > widget > data-kicker attribute
    "Practice": "練習",

    // Nucleophiles and electrophiles > widget > figcaption
    "Look for lone pairs (two dots on an atom) and for positive or δ+ atoms. Some species are neither.": "留意孤電子對（原子上的兩個點）和帶正電或 δ+ 的原子。有些物種兩者皆非。",

    // Nucleophiles and electrophiles > not needed for IB > data-title attribute
    "Additional HL link": "連繫 HL 附加內容",

    // Nucleophiles and electrophiles > not needed for IB > p
    "HL students later meet the same idea as Lewis acids (electron-pair acceptors) and Lewis bases (electron-pair donors), including coordination bonds and complex ions. At SL you only need to recognize nucleophiles and electrophiles.": "HL 學生之後會以路易斯酸（電子對接受體）和路易斯鹼（電子對給予體）的形式再遇到同一概念，包括配位鍵和絡離子。SL 只需要辨認親核試劑和親電試劑。",

    // Nucleophiles and electrophiles > data-title attribute
    "Nucleophiles and electrophiles: quick check": "親核試劑和親電試劑：快速小測",

    // Nucleophilic substitution of halogenoalkanes > data-toc attribute
    "Nucleophilic substitution": "親核取代反應",

    // Nucleophilic substitution of halogenoalkanes > h2
    "Nucleophilic substitution of halogenoalkanes": "鹵烷的親核取代反應",

    // Nucleophilic substitution of halogenoalkanes > p
    "In a halogenoalkane the halogen is more electronegative than carbon. So the C–X bond is polar: C<sup>δ+</sup>–X<sup>δ−</sup>. The δ+ carbon is the electrophile, and it attracts nucleophiles.": "在鹵烷中，鹵素的電負性比碳大，所以 C–X 鍵有極性：C<sup>δ+</sup>–X<sup>δ−</sup>。δ+ 的碳是親電試劑，會吸引親核試劑。",

    // Nucleophilic substitution of halogenoalkanes > p
    "In <dfn>nucleophilic substitution</dfn>, a nucleophile donates an electron pair to the δ+ carbon to form a new bond. As it does, the C–X bond breaks heterolytically: both its electrons leave with the halogen as a halide ion. The halide ion is the <dfn data-def=\"The atom or group that departs, taking the bonding pair with it.\">leaving group</dfn>. The halogen is substituted by the nucleophile.": "在<dfn>親核取代反應 <span class=\"en-term\">(nucleophilic substitution)</span></dfn>中，親核試劑把一對電子給予 δ+ 的碳，形成新的鍵。同時 C–X 鍵異裂：兩個電子都隨鹵素離去，成為鹵離子。這個鹵離子是<dfn data-def=\"離去的原子或基團，並帶走成鍵電子對。\">離去基團 <span class=\"en-term\">(leaving group)</span></dfn>。鹵素被親核試劑取代。",

    // Nucleophilic substitution of halogenoalkanes > data-def attribute
    "The atom or group that departs, taking the bonding pair with it.": "離去的原子或基團，並帶走成鍵電子對。",

    // Nucleophilic substitution of halogenoalkanes > p
    "With warm aqueous sodium hydroxide, a halogenoalkane gives an alcohol:": "鹵烷與溫熱的氫氧化鈉水溶液反應，生成醇：",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + OH- -&gt; CH3CH2OH + Br-</span>": "<span class=\"chem\">CH3CH2Br + OH- -&gt; CH3CH2OH + Br-</span>",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + NaOH -&gt; CH3CH2OH + NaBr</span>": "<span class=\"chem\">CH3CH2Br + NaOH -&gt; CH3CH2OH + NaBr</span>",

    // Nucleophilic substitution of halogenoalkanes > aria-label attribute
    "Electron-pair movement when hydroxide reacts with bromoethane. Arrow 1 goes from a lone pair on the oxygen of OH minus to the delta-plus carbon. Arrow 2 goes from the C–Br bond to the Br atom.": "氫氧離子與溴乙烷反應時電子對的移動。箭頭 1 由 OH 負離子氧原子上的孤電子對，指向 δ+ 的碳。箭頭 2 由 C–Br 鍵指向 Br 原子。",

    // Nucleophilic substitution of halogenoalkanes > figcaption
    "Two electron pairs move. Arrow 1: a lone pair on the oxygen of <span class=\"chem\">OH-</span> forms the new C–O bond. Arrow 2: the C–Br bonding pair leaves with Br, which becomes <span class=\"chem\">Br-</span>.": "兩對電子在移動。箭頭 1：<span class=\"chem\">OH-</span> 中氧原子上的一對孤電子對形成新的 C–O 鍵。箭頭 2：C–Br 的成鍵電子對隨 Br 離去，Br 變成 <span class=\"chem\">Br-</span>。",

    // Nucleophilic substitution of halogenoalkanes > exam tip (shown in English + translation) > p
    "When you draw these arrows, show the lone pair (or the negative charge) on the oxygen where arrow 1 starts, mark C<sup>δ+</sup> and Br<sup>δ−</sup>, and make arrow 2 start on the C–Br bond, not on the carbon atom.": "畫這些箭頭時，要在箭頭 1 的出發點，即氧原子上，標出孤電子對（或負電荷）；標出 C<sup>δ+</sup> 和 Br<sup>δ−</sup>；箭頭 2 要由 C–Br 鍵出發，而不是由碳原子出發。",

    // Nucleophilic substitution of halogenoalkanes > h3
    "Other nucleophiles": "其他親核試劑",

    // Nucleophilic substitution of halogenoalkanes > p
    "Any species with a lone pair can do the same. Water is a neutral nucleophile. It reacts the same way but much more slowly, because it has no negative charge to pull it towards the δ+ carbon. The product loses <span class=\"chem\">H+</span>, so hydrogen bromide forms:": "任何有孤電子對的物種都能這樣反應。水是中性的親核試劑。它的反應方式相同，但慢得多，因為它沒有負電荷把它拉向 δ+ 的碳。生成物會失去 <span class=\"chem\">H+</span>，所以形成溴化氫：",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + H2O -&gt; CH3CH2OH + HBr</span>": "<span class=\"chem\">CH3CH2Br + H2O -&gt; CH3CH2OH + HBr</span>",

    // Nucleophilic substitution of halogenoalkanes > p
    "Ammonia's lone pair gives an amine:": "氨的孤電子對生成胺：",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + NH3 -&gt; CH3CH2NH2 + HBr</span>": "<span class=\"chem\">CH3CH2Br + NH3 -&gt; CH3CH2NH2 + HBr</span>",

    // Nucleophilic substitution of halogenoalkanes > p
    "With ammonia in excess, a second ammonia molecule takes the <span class=\"chem\">H+</span>, so the equation is often written with ammonium bromide:": "氨過量時，第二個氨分子會接走 <span class=\"chem\">H+</span>，所以方程式常寫成含溴化銨的形式：",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + 2NH3 -&gt; CH3CH2NH2 + NH4Br</span>": "<span class=\"chem\">CH3CH2Br + 2NH3 -&gt; CH3CH2NH2 + NH4Br</span>",

    // Nucleophilic substitution of halogenoalkanes > aria-label attribute
    "A map of nucleophilic substitution of bromoethane. Bromoethane, CH3CH2Br, is at the top. Three arrows lead to products depending on the nucleophile. With hydroxide ions the products are ethanol and bromide ion. With ammonia they are ethylamine and hydrogen bromide. With water, slowly, they are ethanol and hydrogen bromide.": "溴乙烷親核取代反應的概覽。溴乙烷 CH3CH2Br 在頂部。三支箭頭按親核試劑不同，通向不同的生成物。與氫氧離子反應，生成物是乙醇和溴離子。與氨反應，生成物是乙胺和溴化氫。與水反應（速率慢），生成物是乙醇和溴化氫。",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "bromoethane: δ+ C is attacked": "溴乙烷：δ+ 的 C 受進攻",

    // Nucleophilic substitution of halogenoalkanes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "alcohol": "醇",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "amine": "胺",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "alcohol (slowly)": "醇（慢）",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "nucleophile on each arrow; second product shown under the organic product": "每支箭頭上是親核試劑；第二種生成物列於有機生成物之下",

    // Nucleophilic substitution of halogenoalkanes > figcaption
    "One substrate, three nucleophiles. In every case the nucleophile replaces Br and Br leaves with the bonding pair. The product depends on which nucleophile attacks.": "一種底物，三種親核試劑。每種情況中，親核試劑都取代 Br，而 Br 帶着成鍵電子對離去。生成物取決於哪一種親核試劑進攻。",

    // Nucleophilic substitution of halogenoalkanes > widget > data-title attribute
    "Nucleophilic substitution builder": "親核取代反應建構器",

    // Nucleophilic substitution of halogenoalkanes > widget > figcaption
    "Choose a halogenoalkane and a nucleophile, then answer the three steps. With hydroxide and a primary halogenoalkane, the curly arrows are drawn for you at the end.": "選擇一種鹵烷和一種親核試劑，然後回答三個步驟。若選氫氧離子和一級鹵烷，最後會為你畫出彎箭頭。",

    // Nucleophilic substitution of halogenoalkanes > worked example > h3
    "Equation and theoretical yield": "方程式和理論產量",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "1-bromobutane, <span class=\"chem\">CH3CH2CH2CH2Br</span>, is warmed with aqueous sodium hydroxide. (a) Write the equation. (b) Calculate the maximum mass of organic product from 4.11 g of 1-bromobutane, with the hydroxide in excess.": "1-溴丁烷 <span class=\"chem\">CH3CH2CH2CH2Br</span> 與氫氧化鈉水溶液一起加熱。(a) 寫出方程式。(b) 氫氧化物過量，由 4.11 g 1-溴丁烷計算有機生成物的最大質量。",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Find the nucleophile and the leaving group": "找出親核試劑和離去基團",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "OH⁻ donates a pair to the δ+ carbon; bromide leaves.": "OH⁻ 把一對電子給予 δ+ 的碳；溴離子離去。",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Name the product": "寫出生成物的名稱",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "OH has replaced Br on carbon 1.": "OH 在 1 號碳上取代了 Br。",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "The product is butan-1-ol, a primary alcohol.": "生成物是丁-1-醇，一種一級醇。",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Amount of 1-bromobutane": "1-溴丁烷的物質的量",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "n = m / M, with M from the data booklet A<sub>r</sub> values.": "n = m / M，M 用數據手冊中的 A<sub>r</sub> 數值計算。",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Mass of butan-1-ol": "丁-1-醇的質量",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "The mole ratio is 1 : 1.": "摩爾比是 1 : 1。",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "(a) <span class=\"chem\">CH3CH2CH2CH2Br + OH- -&gt; CH3CH2CH2CH2OH + Br-</span>. (b) 2.22 g of butan-1-ol (3 significant figures, as in 4.11 g).": "(a) <span class=\"chem\">CH3CH2CH2CH2Br + OH- -&gt; CH3CH2CH2CH2OH + Br-</span>。(b) 2.22 g 丁-1-醇（3 位有效數字，與 4.11 g 一致）。",

    // Nucleophilic substitution of halogenoalkanes > try it > p
    "Calculate the maximum mass of ethanol that can be made from 5.45 g of bromoethane, <span class=\"chem\">CH3CH2Br</span>, with excess aqueous hydroxide ions.": "氫氧離子水溶液過量時，由 5.45 g 溴乙烷 <span class=\"chem\">CH3CH2Br</span> 最多可製得多少質量的乙醇？請計算。",

    // Nucleophilic substitution of halogenoalkanes > try it > li
    "<i>M</i>(<span class=\"chem\">C2H5Br</span>) = 108.97 <span class=\"unit\">g mol-1</span> and <i>M</i>(<span class=\"chem\">C2H6O</span>) = 46.08 <span class=\"unit\">g mol-1</span>.": "<i>M</i>(<span class=\"chem\">C2H5Br</span>) = 108.97 <span class=\"unit\">g mol-1</span>，<i>M</i>(<span class=\"chem\">C2H6O</span>) = 46.08 <span class=\"unit\">g mol-1</span>。",

    // Nucleophilic substitution of halogenoalkanes > try it > li
    "Find the amount of bromoethane, then use the 1 : 1 ratio.": "先求溴乙烷的物質的量，再用 1 : 1 的比例。",

    // Nucleophilic substitution of halogenoalkanes > not needed for IB > p
    "At SL, write the equations and describe the two electron-pair movements. The names SN1 and SN2, the transition state, the carbocation route for tertiary halogenoalkanes, inversion of configuration and the effect of the leaving group on rate are Additional HL. Elimination reactions of halogenoalkanes are not in the course.": "SL 要寫出方程式，並描述兩次電子對移動。SN1 和 SN2 的名稱、過渡態、三級鹵烷經碳正離子的途徑、構型翻轉，以及離去基團對速率的影響，都屬於 HL 附加內容。鹵烷的消去反應不在課程範圍內。",

    // Nucleophilic substitution of halogenoalkanes > data-title attribute
    "Nucleophilic substitution: quick check": "親核取代反應：快速小測",

    // Electrophilic addition to alkenes > data-toc attribute
    "Electrophilic addition": "親電加成反應",

    // Electrophilic addition to alkenes > h2
    "Electrophilic addition to alkenes": "烯烴的親電加成反應",

    // Electrophilic addition to alkenes > p
    "A C=C double bond has two pairs of electrons between the same two carbon atoms. That makes it a region of <strong>high electron density</strong>. Electrophiles are attracted to it, so alkenes are open to electrophilic attack.": "C=C 雙鍵在同一對碳原子之間有兩對電子，所以那裏是<strong>電子密度高</strong>的區域。親電試劑會被它吸引，因此烯烴容易受到親電試劑進攻。",

    // Electrophilic addition to alkenes > p
    "In the reaction, the second bond of the C=C breaks and its electrons are used to form new bonds. A new atom or group adds to <strong>each</strong> carbon of the old double bond. Two molecules become one, so this is <dfn>electrophilic addition</dfn>. The product is saturated.": "反應中，C=C 的第二條鍵斷開，它的電子用來形成新的鍵。一個新的原子或基團加到原來雙鍵的<strong>每一個</strong>碳上。兩個分子變成一個，所以這是<dfn>親電加成反應 <span class=\"en-term\">(electrophilic addition)</span></dfn>。生成物是飽和的。",

    // Electrophilic addition to alkenes > table > caption
    "Addition reactions of ethene": "乙烯的加成反應",

    // Electrophilic addition to alkenes > table > th
    // widget string (assets/js/widgets-r3-4.js)
    "Reagent": "試劑",

    // Electrophilic addition to alkenes > table > th
    "Equation": "方程式",

    // Electrophilic addition to alkenes > table > th
    // widget string (assets/js/widgets-r3-4.js)
    "Product": "生成物",

    // Electrophilic addition to alkenes > table > th
    "Typical conditions": "典型條件",

    // Electrophilic addition to alkenes > table > th
    "hydrogen": "氫",

    // Electrophilic addition to alkenes > table > td
    "ethane (alkane)": "乙烷（烷烴）",

    // Electrophilic addition to alkenes > table > td
    "nickel catalyst, about 150 °C": "鎳催化劑，約 150 °C",

    // Electrophilic addition to alkenes > table > th
    "halogen": "鹵素",

    // Electrophilic addition to alkenes > table > td
    "1,2-dibromoethane (dihalogenoalkane)": "1,2-二溴乙烷（二鹵烷）",

    // Electrophilic addition to alkenes > table > td
    // widget string (assets/js/widgets-r3-4.js)
    "room temperature": "室溫",

    // Electrophilic addition to alkenes > table > th
    "hydrogen halide": "鹵化氫",

    // Electrophilic addition to alkenes > table > td
    "bromoethane (halogenoalkane)": "溴乙烷（鹵烷）",

    // Electrophilic addition to alkenes > table > th
    "water (steam)": "水（水蒸氣）",

    // Electrophilic addition to alkenes > table > td
    "ethanol (alcohol)": "乙醇（醇）",

    // Electrophilic addition to alkenes > table > td
    "steam, acid catalyst (for example phosphoric acid), high temperature and pressure": "水蒸氣，酸催化劑（例如磷酸），高溫和高壓",

    // Electrophilic addition to alkenes > p
    "The electrophile is the δ+ H of HBr, the H<sup>+</sup> of the acid catalyst in hydration, or a halogen molecule polarized by the electron-rich double bond. Addition of hydrogen also turns an alkene into an alkane, but H<sub>2</sub> is not an electrophile; it needs a metal catalyst. You met it in Reactivity 3.2.11 as hydrogenation, a reduction.": "親電試劑是 HBr 中 δ+ 的 H、水合反應中酸催化劑的 H<sup>+</sup>，或被富電子雙鍵極化的鹵素分子。氫與烯烴加成也會使烯烴變成烷烴，但 H<sub>2</sub> 不是親電試劑；它需要金屬催化劑。你在 Reactivity 3.2.11 已遇過這個反應，稱為氫化，屬於還原反應。",

    // Electrophilic addition to alkenes > common mistake > p
    "In addition, nothing is lost: the product contains every atom of both reactants. If your equation has a second product, such as HBr, you have written a substitution, not an addition.": "在加成反應中，沒有任何東西流失：生成物含有兩種反應物的所有原子。如果你的方程式有第二種生成物（例如 HBr），你寫的就是取代反應，而不是加成反應。",

    // Electrophilic addition to alkenes > aria-label attribute
    "Side view of a bromine molecule approaching ethene. The two carbon atoms of the C=C bond lie in a horizontal plane. Above and below that plane are lobes of electron density, the pi bond. A bromine molecule approaches from above. The pi electrons repel the electrons in the bromine molecule, so the nearer Br atom becomes slightly positive and the farther Br atom slightly negative: an induced dipole. A curly arrow starts at the pi bond and ends at the nearer bromine atom.": "溴分子接近乙烯的側視圖。C=C 鍵的兩個碳原子位於同一水平面上。這個平面的上方和下方是電子密度的瓣，即π 鍵。溴分子從上方接近。π 電子排斥溴分子中的電子，所以較近的 Br 原子帶輕微正電荷，較遠的 Br 原子帶輕微負電荷：這是誘發偶極。一支彎箭頭由π 鍵出發，指向較近的溴原子。",

    // Electrophilic addition to alkenes > figure label
    "induced dipole": "誘發偶極",

    // Electrophilic addition to alkenes > figure label
    "plane of the C=C": "C=C 所在的平面",

    // Electrophilic addition to alkenes > figcaption
    "Why alkenes attract electrophiles: the π electrons sit above and below the plane of the molecule. They induce a dipole in an approaching Br₂, and the δ+ Br is attacked.": "烯烴為何吸引親電試劑：π 電子位於分子平面的上方和下方。它們在接近的 Br₂ 中誘發偶極，於是 δ+ 的 Br 受到進攻。",

    // Electrophilic addition to alkenes > h3
    "The bromine water test": "溴水測試",

    // Electrophilic addition to alkenes > p
    "Bromine water is orange (orange-brown). Shake it with an alkene and it turns <strong>colourless</strong>, because the bromine is used up as it adds across the C=C bond. An alkane gives no colour change (in the dark, there is no radical substitution). So bromine water tells unsaturated compounds from saturated ones.": "溴水是橙色（橙棕色）。把它與烯烴一起搖動，會變成<strong>無色</strong>，因為溴加到 C=C 鍵上而被用掉。烷烴不會令顏色改變（在黑暗中，不會發生自由基取代反應）。所以溴水可以區分不飽和和飽和化合物。",

    // Electrophilic addition to alkenes > exam tip (shown in English + translation) > p
    "State both colours: \"orange to colourless\". \"The bromine water goes clear\" does not score: clear means see-through, and orange bromine water is already clear.": "要寫出兩種顏色：「由橙色變成無色」。「溴水變清」不得分：清澈的意思是透明，而橙色的溴水本來就是清澈的。",

    // Electrophilic addition to alkenes > not needed for IB > p
    "In bromine water some of the product also contains an OH group. You do not need to know this; the colour change is what is tested.": "在溴水中，部分生成物還含有 OH 基。你不需要知道這一點；考試只考顏色變化。",

    // Electrophilic addition to alkenes > aria-label attribute
    "Four test tubes in two pairs. Left pair: bromine water, which is orange, is shaken with an alkene and becomes colourless. Right pair: bromine water is shaken with an alkane and stays orange.": "四支試管分成兩對。左邊一對：橙色的溴水與烯烴一起搖動，變成無色。右邊一對：溴水與烷烴一起搖動，仍然是橙色。",

    // Electrophilic addition to alkenes > figure label
    "shake": "搖動",

    // Electrophilic addition to alkenes > figure label
    "Bromine water + alkene": "溴水 + 烯烴",

    // Electrophilic addition to alkenes > figure label
    "Bromine water + alkane": "溴水 + 烷烴",

    // Electrophilic addition to alkenes > figure label
    "orange": "橙色",

    // Electrophilic addition to alkenes > figure label
    "colourless": "無色",

    // Electrophilic addition to alkenes > figure label
    "positive test": "陽性結果",

    // Electrophilic addition to alkenes > figure label
    "no change": "沒有變化",

    // Electrophilic addition to alkenes > figcaption
    "The bromine water test. Alkene: orange to colourless as bromine adds across C=C. Alkane: stays orange, because there is no reaction in the dark.": "溴水測試。烯烴：溴加到 C=C 上，由橙色變成無色。烷烴：仍然是橙色，因為在黑暗中沒有反應。",

    // Electrophilic addition to alkenes > h3
    "Unsymmetrical alkenes": "不對稱的烯烴",

    // Electrophilic addition to alkenes > p
    "In propene, <span class=\"chem\">CH2=CHCH3</span>, the two carbons of the double bond are different. So when HBr adds, the H can go to either carbon. Two products are possible, 1-bromopropane and 2-bromopropane. With bromine there is only one product, because the same atom adds to both carbons.": "在丙烯 <span class=\"chem\">CH2=CHCH3</span> 中，雙鍵的兩個碳不同。所以 HBr 加成時，H 可以加到任何一個碳上，可能得到兩種生成物：1-溴丙烷和 2-溴丙烷。與溴反應只有一種生成物，因為同一種原子加到兩個碳上。",

    // Electrophilic addition to alkenes > not needed for IB > p
    "Predicting which of the two products is the major one, and explaining why with carbocation stability, is Additional HL. The guide explains it with carbocations, not with a named rule.": "預測兩種生成物中哪一種是主要生成物，並用碳正離子的穩定性解釋原因，屬於 HL 附加內容。課程指引用碳正離子來解釋，而不是用某條有名稱的規則。",

    // Electrophilic addition to alkenes > widget > data-title attribute
    "Alkene addition explorer": "烯烴加成反應探究器",

    // Electrophilic addition to alkenes > widget > figcaption
    "Choose an alkene and a reagent. Predict the product first, then press Show the product. Try propene with HBr or water to see two possible products.": "選擇一種烯烴和一種試劑。先預測生成物，再按「顯示生成物」。試試丙烯與 HBr 或水，看看兩種可能的生成物。",

    // Electrophilic addition to alkenes > aria-label attribute
    "A map of the addition reactions of ethene. Ethene reacts with hydrogen, using a nickel catalyst at about 150 degrees Celsius, to give ethane. With bromine at room temperature it gives 1,2-dibromoethane. With hydrogen bromide at room temperature it gives bromoethane. With steam and an acid catalyst at high temperature and pressure it gives ethanol.": "乙烯加成反應的概覽。乙烯與氫在鎳催化劑、約 150 攝氏度下反應，生成乙烷。與室溫下的溴反應，生成 1,2-二溴乙烷。與室溫下的溴化氫反應，生成溴乙烷。與水蒸氣和酸催化劑在高溫高壓下反應，生成乙醇。",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethene": "乙烯",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethane": "乙烷",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dibromoethane": "1,2-二溴乙烷",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "bromoethane": "溴乙烷",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethanol": "乙醇",

    // Electrophilic addition to alkenes > figcaption
    "Ethene and four reagents, with the product and conditions for each. In every case the product contains all the atoms of both reactants: nothing is lost.": "乙烯和四種試劑，以及每個反應的生成物和條件。每種情況中，生成物都含有兩種反應物的所有原子：沒有任何東西流失。",

    // Electrophilic addition to alkenes > worked example > h3
    "Three reactions of but-2-ene": "丁-2-烯的三個反應",

    // Electrophilic addition to alkenes > worked example > p
    "Write equations, using condensed structural formulas, for the reactions of but-2-ene, <span class=\"chem\">CH3CH=CHCH3</span>, with (a) chlorine, (b) hydrogen bromide and (c) steam. Name each product.": "用簡寫結構式寫出丁-2-烯 <span class=\"chem\">CH3CH=CHCH3</span> 與 (a) 氯、(b) 溴化氫和 (c) 水蒸氣反應的方程式，並寫出每種生成物的名稱。",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "Find the double bond": "找出雙鍵",

    // Electrophilic addition to alkenes > worked example > p
    "The new atoms go onto carbons 2 and 3, the two carbons of the C=C.": "新的原子加到 2 號和 3 號碳上，即 C=C 的兩個碳。",

    // Electrophilic addition to alkenes > worked example > p
    "Carbons 2 and 3 each gain one new atom or group. Carbons 1 and 4 do not change.": "2 號和 3 號碳各得到一個新的原子或基團。1 號和 4 號碳不變。",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(a) Chlorine": "(a) 氯",

    // Electrophilic addition to alkenes > worked example > p
    "One Cl atom goes to each carbon of the double bond.": "一個 Cl 原子加到雙鍵的每個碳上。",

    // Electrophilic addition to alkenes > worked example > p
    "2,3-dichlorobutane.": "2,3-二氯丁烷。",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(b) Hydrogen bromide": "(b) 溴化氫",

    // Electrophilic addition to alkenes > worked example > p
    "H goes to one carbon and Br to the other. But-2-ene is symmetrical, so both ways give the same product.": "H 加到一個碳上，Br 加到另一個碳上。丁-2-烯是對稱的，所以兩種加法得到同一種生成物。",

    // Electrophilic addition to alkenes > worked example > p
    "2-bromobutane.": "2-溴丁烷。",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(c) Steam": "(c) 水蒸氣",

    // Electrophilic addition to alkenes > worked example > p
    "H goes to one carbon and OH to the other.": "H 加到一個碳上，OH 加到另一個碳上。",

    // Electrophilic addition to alkenes > worked example > p
    "butan-2-ol, a secondary alcohol.": "丁-2-醇，一種二級醇。",

    // Electrophilic addition to alkenes > worked example > p
    "(a) 2,3-dichlorobutane; (b) 2-bromobutane; (c) butan-2-ol. Each time, one product only, because but-2-ene is symmetrical.": "(a) 2,3-二氯丁烷；(b) 2-溴丁烷；(c) 丁-2-醇。每次都只有一種生成物，因為丁-2-烯是對稱的。",

    // Electrophilic addition to alkenes > try it > p
    "1.40 g of ethene reacts completely with bromine. Calculate the mass of 1,2-dibromoethane formed.": "1.40 g 乙烯與溴完全反應。計算生成的 1,2-二溴乙烷的質量。",

    // Electrophilic addition to alkenes > try it > li
    "<i>M</i>(<span class=\"chem\">C2H4</span>) = 28.06 <span class=\"unit\">g mol-1</span>; <i>M</i>(<span class=\"chem\">C2H4Br2</span>) = 187.86 <span class=\"unit\">g mol-1</span>.": "<i>M</i>(<span class=\"chem\">C2H4</span>) = 28.06 <span class=\"unit\">g mol-1</span>；<i>M</i>(<span class=\"chem\">C2H4Br2</span>) = 187.86 <span class=\"unit\">g mol-1</span>。",

    // Electrophilic addition to alkenes > try it > li
    "One mole of ethene gives one mole of 1,2-dibromoethane.": "1 摩爾乙烯生成 1 摩爾 1,2-二溴乙烷。",

    // Electrophilic addition to alkenes > aria-label attribute
    "A two-route synthesis. Ethene reacts with hydrogen bromide by electrophilic addition to give bromoethane. Bromoethane reacts with hydroxide ions by nucleophilic substitution to give ethanol. A second route goes straight from ethene to ethanol by electrophilic addition of steam with an acid catalyst.": "兩條路線的合成。乙烯與溴化氫經親電加成反應，生成溴乙烷。溴乙烷與氫氧離子經親核取代反應，生成乙醇。第二條路線是乙烯與水蒸氣在酸催化劑下經親電加成反應，直接生成乙醇。",

    // Electrophilic addition to alkenes > figure label
    "addition": "加成",

    // Electrophilic addition to alkenes > figure label
    "substitution": "取代",

    // Electrophilic addition to alkenes > figure label
    "Route 2: one step (addition)": "路線 2：一步（加成）",

    // Electrophilic addition to alkenes > figure label
    "Route 1: two steps (addition, then substitution)": "路線 1：兩步（加成，然後取代）",

    // Electrophilic addition to alkenes > figcaption
    "Reactions chain into pathways. Ethene to ethanol takes two steps by way of bromoethane (addition, then substitution), or one step with steam. Naming the type of each step is a common exam task.": "反應可以連成途徑。由乙烯製乙醇，可以經溴乙烷分兩步（先加成，後取代），或用水蒸氣一步完成。說出每一步的反應類型，是常見的考試題目。",

    // Electrophilic addition to alkenes > data-title attribute
    "Electrophilic addition: quick check": "親電加成反應：快速小測",

    // Linking it up > h2
    "Linking it up": "把知識連繫起來",

    // Linking it up > h3
    "How does bond polarity decide where a nucleophile or an electrophile attacks?": "鍵的極性如何決定親核試劑或親電試劑進攻的位置？",

    // Linking it up > p
    "Differences in electronegativity (Structure 2.2) make some bonds polar. A nucleophile is drawn to the δ+ end, such as the carbon of a C–Br bond. An electrophile is drawn to electron-rich places, such as the δ− end of a bond, a lone pair, or the two pairs of a C=C bond.": "電負性的差異（Structure 2.2）令某些鍵有極性。親核試劑被吸引到 δ+ 的一端，例如 C–Br 鍵的碳。親電試劑被吸引到電子豐富的地方，例如鍵的 δ− 一端、孤電子對，或 C=C 鍵的兩對電子。",

    // Linking it up > h3
    "How are radical reactions and electron-pair reactions different?": "自由基反應和電子對反應有甚麼不同？",

    // Linking it up > p
    "In Reactivity 3.3, bonds break homolytically and species with single unpaired electrons react, shown by fishhook arrows. Here, bonds break heterolytically, ions often form, and each new bond is made from a pair donated by one partner, shown by full curly arrows. An alkane reacts with chlorine only by radicals; an alkene reacts with bromine by electrophilic addition, even in the dark.": "在 Reactivity 3.3 中，鍵發生均裂，帶單個未成對電子的物種參與反應，用魚鈎形箭頭表示。在這裏，鍵發生異裂，往往形成離子，而每個新的鍵都由其中一方給出的電子對形成，用完整的彎箭頭表示。烷烴只會經自由基與氯反應；烯烴即使在黑暗中，也會與溴發生親電加成反應。",

    // Linking it up > h3
    "How can these reactions be used to make one compound from another?": "這些反應如何用來由一種化合物製造另一種化合物？",

    // Linking it up > p
    "Each reaction changes one functional group into another (Structure 3.2). For example, ethene with HBr gives bromoethane, and bromoethane with aqueous hydroxide gives ethanol. Ethanol can then be oxidized (Reactivity 3.2). Chains of reactions like this are how chemists plan a synthesis.": "每個反應都把一種官能基變成另一種（Structure 3.2）。例如，乙烯與 HBr 生成溴乙烷，溴乙烷與氫氧離子水溶液生成乙醇。乙醇之後還可以被氧化（Reactivity 3.2）。像這樣的連串反應，就是化學家設計合成路線的方法。",

    // Linking it up > h3
    "Is the \"proton\" of an acid an electrophile?": "酸的「質子」是親電試劑嗎？",

    // Linking it up > p
    "Yes. H<sup>+</sup> has no electrons, so it can only accept a pair. When a Brønsted–Lowry base accepts a proton (Reactivity 3.1), it donates a lone pair to the H<sup>+</sup>, so the base is acting as a nucleophile. The same electron-pair idea links both topics.": "是。H<sup>+</sup> 沒有電子，所以只能接受電子對。當布忍斯特－羅里鹼接受質子（Reactivity 3.1）時，它把孤電子對給予 H<sup>+</sup>，所以這個鹼的作用就是親核試劑。同一個電子對的概念，把兩個課題連繫起來。",

    // Exam-style practice > h2
    "Exam-style practice": "考試題型練習",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. You get feedback after each question, and questions you have not yet answered correctly come up first.": "三組題目，由入門到進階。每題之後都有回饋，你還未答對的題目會先出現。",

    // Exam-style practice > data-title attribute
    "3.4 Foundation: one idea at a time": "3.4 基礎：一次一個概念",

    // Exam-style practice > data-title attribute
    "3.4 Exam standard": "3.4 考試水平",

    // Exam-style practice > data-title attribute
    "3.4 Challenge": "3.4 挑戰",

    // Where this topic continues > data-toc attribute
    "Next: Additional HL": "下一步：HL 附加內容",

    // Where this topic continues > h2
    "Where this topic continues": "本課題的延續",

    // Where this topic continues > p
    "This is the end of the SL and HL core for Reactivity 3.4. SL students have now finished the topic.": "這是 Reactivity 3.4 的 SL 和 HL 核心內容的終點。SL 學生到此已完成這個課題。",

    // Where this topic continues > p
    "HL students continue on the Additional HL page. It covers Lewis acids and bases, coordination bonds and complex ions, the SN1 and SN2 mechanisms, how the leaving group affects the rate, the mechanisms of electrophilic addition, carbocation stability with unsymmetrical alkenes, and electrophilic substitution of benzene.": "HL 學生請繼續學習 HL 附加內容頁。內容包括路易斯酸和路易斯鹼、配位鍵和絡離子、SN1 和 SN2 機制、離去基團如何影響速率、親電加成反應的機制、不對稱烯烴的碳正離子穩定性，以及苯的親電取代反應。",

    // Where this topic continues > p
    "<a class=\"btn btn--primary\" href=\"r3-4h.html\">Go to 3.4 Additional HL</a>": "<a class=\"btn btn--primary\" href=\"r3-4h.html\">前往 3.4 HL 附加內容</a>",

    // widget string (assets/js/widgets-r3-4.js)
    "The oxygen has three lone pairs and a negative charge. It donates a lone pair to form a new bond.": "氧原子有三對孤電子對和一個負電荷。它給出一對孤電子對，形成新的鍵。",

    // widget string (assets/js/widgets-r3-4.js)
    "Water is neutral, but its oxygen has two lone pairs it can donate. Nucleophiles can be neutral.": "水是中性的，但它的氧原子有兩對可以給出的孤電子對。親核試劑可以是中性的。",

    // widget string (assets/js/widgets-r3-4.js)
    "The nitrogen has a lone pair it can donate. A neutral nucleophile.": "氮原子有一對可以給出的孤電子對。是中性的親核試劑。",

    // widget string (assets/js/widgets-r3-4.js)
    "The chloride ion has four lone pairs and a negative charge. It can donate a pair.": "氯離子有四對孤電子對和一個負電荷。它可以給出一對電子。",

    // widget string (assets/js/widgets-r3-4.js)
    "The cyanide ion has a lone pair on carbon and a negative charge. It donates a pair.": "氰離子的碳原子上有一對孤電子對，並帶一個負電荷。它給出一對電子。",

    // widget string (assets/js/widgets-r3-4.js)
    "A hydrogen ion has no electrons at all. It accepts a pair of electrons to form a bond.": "氫離子完全沒有電子。它接受一對電子，形成鍵。",

    // widget string (assets/js/widgets-r3-4.js)
    "A positive ion that can accept a pair of electrons from a nucleophile.": "一種正離子，可以從親核試劑接受一對電子。",

    // widget string (assets/js/widgets-r3-4.js)
    "Br is more electronegative, so the H end of the bond is δ+. That H accepts a pair of electrons, for example from the C=C bond of an alkene.": "Br 的電負性較大，所以鍵的 H 一端是 δ+。那個 H 接受一對電子，例如來自烯烴的 C=C 鍵。",

    // widget string (assets/js/widgets-r3-4.js)
    "The carbon bonded to Br is δ+. A nucleophile donates a pair to this carbon, so the halogenoalkane is the electrophile in nucleophilic substitution.": "與 Br 鍵合的碳是 δ+。親核試劑把一對電子給予這個碳，所以鹵烷是親核取代反應中的親電試劑。",

    // widget string (assets/js/widgets-r3-4.js)
    "Br–Br is non-polar on its own. Near the electron-rich C=C bond of an alkene it becomes polarized, and the δ+ Br atom accepts a pair. It acts as an electrophile.": "Br–Br 本身沒有極性。靠近烯烴富電子的 C=C 鍵時，它會被極化，δ+ 的 Br 原子接受一對電子，因此它的作用是親電試劑。",

    // widget string (assets/js/widgets-r3-4.js)
    "Methane has no lone pair to donate and no δ+ atom or empty space to accept a pair. It is neither.": "甲烷沒有可給出的孤電子對，也沒有 δ+ 的原子或空位來接受電子對。它兩者皆非。",

    // widget string (assets/js/widgets-r3-4.js)
    "Hydrogen has no lone pair and a non-polar bond. It is neither a nucleophile nor an electrophile.": "氫沒有孤電子對，鍵也沒有極性。它既不是親核試劑，也不是親電試劑。",

    // widget string (assets/js/widgets-r3-4.js)
    "nucleophile": "親核試劑",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophile": "親電試劑",

    // widget string (assets/js/widgets-r3-4.js)
    "neither": "兩者皆非",

    // widget string (assets/js/widgets-r3-4.js)
    "Score": "得分",

    // widget string (assets/js/widgets-r3-4.js)
    "Lone pair to donate?": "有可給出的孤電子對？",

    // widget string (assets/js/widgets-r3-4.js)
    "Can accept a pair?": "能接受電子對？",

    // widget string (assets/js/widgets-r3-4.js)
    "Next species": "下一個物種",

    // widget string (assets/js/widgets-r3-4.js)
    "Lewis formula of {f}": "{f} 的路易斯結構式",

    // widget string (assets/js/widgets-r3-4.js)
    "Is this species a nucleophile, an electrophile, or neither?": "這個物種是親核試劑、親電試劑，還是兩者皆非？",

    // widget string (assets/js/widgets-r3-4.js)
    "{r} of {n}": "{r} / {n}",

    // widget string (assets/js/widgets-r3-4.js)
    "yes": "是",

    // widget string (assets/js/widgets-r3-4.js)
    "no": "否",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct: {k}.": "正確：{k}。",

    // widget string (assets/js/widgets-r3-4.js)
    "It does have lone pairs on Br, but that is not how it reacts. Look for a δ+ atom that can accept a pair from a partner.": "Br 上確實有孤電子對，但它不是以那種方式反應。要找 δ+ 的原子，它可以從反應對象接受電子對。",

    // widget string (assets/js/widgets-r3-4.js)
    "A nucleophile must have a lone pair that it can donate to form a new bond. Look again at the drawing.": "親核試劑必須有可以給出的孤電子對，才能形成新的鍵。再看看圖。",

    // widget string (assets/js/widgets-r3-4.js)
    "An electrophile accepts a pair of electrons: it is positive, δ+, or short of electrons. Is that true here?": "親電試劑接受一對電子：它帶正電、帶 δ+，或缺少電子。這裏是這樣嗎？",

    // widget string (assets/js/widgets-r3-4.js)
    "Look for a lone pair to donate, or a positive or δ+ atom that could accept a pair.": "找找有沒有可給出的孤電子對，或可接受電子對、帶正電或 δ+ 的原子。",

    // widget string (assets/js/widgets-r3-4.js)
    "chloromethane": "氯甲烷",

    // widget string (assets/js/widgets-r3-4.js)
    "methanol": "甲醇",

    // widget string (assets/js/widgets-r3-4.js)
    "1-iodopropane": "1-碘丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "propan-1-ol": "丙-1-醇",

    // widget string (assets/js/widgets-r3-4.js)
    "1-bromobutane": "1-溴丁烷",

    // widget string (assets/js/widgets-r3-4.js)
    "butan-1-ol": "丁-1-醇",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromo-2-methylpropane": "2-溴-2-甲基丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "2-methylpropan-2-ol": "2-甲基丙-2-醇",

    // widget string (assets/js/widgets-r3-4.js)
    "hydroxide ion, OH⁻": "氫氧離子，OH⁻",

    // widget string (assets/js/widgets-r3-4.js)
    "warm aqueous sodium hydroxide (heat under reflux)": "溫熱的氫氧化鈉水溶液（回流加熱）",

    // widget string (assets/js/widgets-r3-4.js)
    "water, H₂O": "水，H₂O",

    // widget string (assets/js/widgets-r3-4.js)
    "warm water: much slower than with OH⁻, because water is neutral": "溫水：比與 OH⁻ 反應慢得多，因為水是中性的",

    // widget string (assets/js/widgets-r3-4.js)
    "ammonia, NH₃": "氨，NH₃",

    // widget string (assets/js/widgets-r3-4.js)
    "excess ammonia, heated in a sealed tube": "過量的氨，在密封管中加熱",

    // widget string (assets/js/widgets-r3-4.js)
    "Halogenoalkane": "鹵烷",

    // widget string (assets/js/widgets-r3-4.js)
    "Show the answer": "顯示答案",

    // widget string (assets/js/widgets-r3-4.js)
    "Leaving group": "離去基團",

    // widget string (assets/js/widgets-r3-4.js)
    "Organic product": "有機生成物",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 1 of 3.": "第 1 步，共 3 步。",

    // widget string (assets/js/widgets-r3-4.js)
    "Which atom does the nucleophile donate its electron pair to?": "親核試劑把電子對給予哪一個原子？",

    // widget string (assets/js/widgets-r3-4.js)
    "the carbon bonded to the halogen (δ+)": "與鹵素鍵合的碳 (δ+)",

    // widget string (assets/js/widgets-r3-4.js)
    "the halogen atom (δ−)": "鹵素原子 (δ−)",

    // widget string (assets/js/widgets-r3-4.js)
    "a hydrogen atom": "氫原子",

    // widget string (assets/js/widgets-r3-4.js)
    "The halogen is δ−. It repels the electron pair of the nucleophile. Look for the δ+ atom.": "鹵素是 δ−，會排斥親核試劑的電子對。要找 δ+ 的原子。",

    // widget string (assets/js/widgets-r3-4.js)
    "The C–H bonds are almost non-polar. The nucleophile is attracted to the atom with a partial positive charge.": "C–H 鍵幾乎沒有極性。親核試劑會被帶部分正電荷的原子吸引。",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. The halogen is more electronegative than carbon, so the C–{x} bond is polar and the carbon is δ+.": "正確。鹵素的電負性比碳大，所以 C–{x} 鍵有極性，碳是 δ+。",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 2 of 3.": "第 2 步，共 3 步。",

    // widget string (assets/js/widgets-r3-4.js)
    "As the new bond forms, the C–{x} bond breaks. What leaves?": "新的鍵形成時，C–{x} 鍵斷開。甚麼離去？",

    // widget string (assets/js/widgets-r3-4.js)
    "That would be homolytic fission. Here the bond breaks heterolytically: both electrons go one way.": "那是均裂。這裏的鍵是異裂：兩個電子都歸同一方。",

    // widget string (assets/js/widgets-r3-4.js)
    "Both electrons of the C–{x} bond go to the more electronegative atom, so the halogen leaves with a negative charge.": "C–{x} 鍵的兩個電子都歸電負性較大的原子，所以鹵素帶着負電荷離去。",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. Heterolytic fission: the halogen takes both electrons of the C–{x} bond and leaves as a halide ion. It is the leaving group.": "正確。異裂：鹵素取得 C–{x} 鍵的兩個電子，成為鹵離子離去。它是離去基團。",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 3 of 3.": "第 3 步，共 3 步。",

    // widget string (assets/js/widgets-r3-4.js)
    "What is the organic product?": "有機生成物是甚麼？",

    // widget string (assets/js/widgets-r3-4.js)
    "The halogen is replaced by the nucleophile, not by a hydrogen atom.": "鹵素被親核試劑取代，而不是被氫原子取代。",

    // widget string (assets/js/widgets-r3-4.js)
    "Look at which nucleophile was used. Its lone-pair atom ends up bonded to the carbon.": "看看用的是哪一種親核試劑。它帶孤電子對的原子，最後會與碳鍵合。",

    // widget string (assets/js/widgets-r3-4.js)
    "(with excess ammonia)": "（氨過量）",

    // widget string (assets/js/widgets-r3-4.js)
    "an amine": "一種胺",

    // widget string (assets/js/widgets-r3-4.js)
    "a tertiary alcohol": "一種三級醇",

    // widget string (assets/js/widgets-r3-4.js)
    "an alcohol (methanol)": "一種醇（甲醇）",

    // widget string (assets/js/widgets-r3-4.js)
    "a primary alcohol": "一種一級醇",

    // widget string (assets/js/widgets-r3-4.js)
    "Equations": "方程式",

    // widget string (assets/js/widgets-r3-4.js)
    "Product: {p}, {c}. Conditions: {cond}.": "生成物：{p}，{c}。條件：{cond}。",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. The nucleophile has replaced the halogen, giving {p}.": "正確。親核試劑取代了鹵素，生成 {p}。",

    // widget string (assets/js/widgets-r3-4.js)
    "For a tertiary halogenoalkane the C–Br bond breaks first and the nucleophile bonds afterwards, in two separate steps. The equation is the same. The details are Additional HL (Reactivity 3.4, SN1).": "三級鹵烷的 C–Br 鍵會先斷開，之後親核試劑才鍵合，分兩個獨立的步驟。方程式相同。詳情屬於 HL 附加內容（Reactivity 3.4，SN1）。",

    // widget string (assets/js/widgets-r3-4.js)
    "The same two electron-pair movements happen: a lone pair on the {a} atom forms the new bond to carbon, and the C–{x} pair leaves with {x}. The product then loses H⁺.": "發生同樣的兩次電子對移動：{a} 原子上的孤電子對與碳形成新的鍵，而 C–{x} 電子對隨 {x} 離去。生成物之後會失去 H⁺。",

    // widget string (assets/js/widgets-r3-4.js)
    "Curly arrows: one arrow from a lone pair on the oxygen of the hydroxide ion to the δ+ carbon atom; a second arrow from the C–{x} bond to the {x} atom.": "彎箭頭：一支箭頭由氫氧離子氧原子上的孤電子對，指向 δ+ 的碳原子；第二支箭頭由 C–{x} 鍵指向 {x} 原子。",

    // widget string (assets/js/widgets-r3-4.js)
    "Arrow 1 starts at a lone pair on O and ends at the δ+ carbon: the new C–O bond. Arrow 2 starts at the C–{x} bond and ends at {x}: that pair leaves with the halogen.": "箭頭 1 由 O 上的孤電子對出發，指向 δ+ 的碳：形成新的 C–O 鍵。箭頭 2 由 C–{x} 鍵出發，指向 {x}：那對電子隨鹵素離去。",

    // widget string (assets/js/widgets-r3-4.js)
    "propene": "丙烯",

    // widget string (assets/js/widgets-r3-4.js)
    "but-2-ene": "丁-2-烯",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dichloroethane": "1,2-二氯乙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "chloroethane": "氯乙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "propane": "丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dichloropropane": "1,2-二氯丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dibromopropane": "1,2-二溴丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "2-chloropropane": "2-氯丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "1-chloropropane": "1-氯丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromopropane": "2-溴丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "1-bromopropane": "1-溴丙烷",

    // widget string (assets/js/widgets-r3-4.js)
    "propan-2-ol": "丙-2-醇",

    // widget string (assets/js/widgets-r3-4.js)
    "butane": "丁烷",

    // widget string (assets/js/widgets-r3-4.js)
    "2,3-dichlorobutane": "2,3-二氯丁烷",

    // widget string (assets/js/widgets-r3-4.js)
    "2,3-dibromobutane": "2,3-二溴丁烷",

    // widget string (assets/js/widgets-r3-4.js)
    "2-chlorobutane": "2-氯丁烷",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromobutane": "2-溴丁烷",

    // widget string (assets/js/widgets-r3-4.js)
    "butan-2-ol": "丁-2-醇",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen, H₂": "氫，H₂",

    // widget string (assets/js/widgets-r3-4.js)
    "addition (hydrogenation), a reduction": "加成反應（氫化），屬於還原",

    // widget string (assets/js/widgets-r3-4.js)
    "nickel catalyst, heat (about 150 °C)": "鎳催化劑，加熱（約 150 °C）",

    // widget string (assets/js/widgets-r3-4.js)
    "none: H₂ is not an electrophile; the metal catalyst is needed": "沒有：H₂ 不是親電試劑；需要金屬催化劑",

    // widget string (assets/js/widgets-r3-4.js)
    "alkane": "烷烴",

    // widget string (assets/js/widgets-r3-4.js)
    "chlorine, Cl₂": "氯，Cl₂",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophilic addition": "親電加成反應",

    // widget string (assets/js/widgets-r3-4.js)
    "room temperature; no UV light needed": "室溫；不需要紫外光",

    // widget string (assets/js/widgets-r3-4.js)
    "Cl₂, polarized by the C=C bond (δ+ Cl)": "Cl₂，被 C=C 鍵極化（δ+ 的 Cl）",

    // widget string (assets/js/widgets-r3-4.js)
    "dihalogenoalkane": "二鹵烷",

    // widget string (assets/js/widgets-r3-4.js)
    "bromine, Br₂": "溴，Br₂",

    // widget string (assets/js/widgets-r3-4.js)
    "Br₂, polarized by the C=C bond (δ+ Br)": "Br₂，被 C=C 鍵極化（δ+ 的 Br）",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen chloride, HCl": "氯化氫，HCl",

    // widget string (assets/js/widgets-r3-4.js)
    "the δ+ H of H–Cl": "H–Cl 中 δ+ 的 H",

    // widget string (assets/js/widgets-r3-4.js)
    "halogenoalkane": "鹵烷",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen bromide, HBr": "溴化氫，HBr",

    // widget string (assets/js/widgets-r3-4.js)
    "the δ+ H of H–Br": "H–Br 中 δ+ 的 H",

    // widget string (assets/js/widgets-r3-4.js)
    "water (steam), H₂O": "水（水蒸氣），H₂O",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophilic addition (hydration)": "親電加成反應（水合）",

    // widget string (assets/js/widgets-r3-4.js)
    "steam with an acid catalyst (for example phosphoric acid), high temperature and pressure": "水蒸氣與酸催化劑（例如磷酸），高溫和高壓",

    // widget string (assets/js/widgets-r3-4.js)
    "H⁺ from the acid catalyst": "來自酸催化劑的 H⁺",

    // widget string (assets/js/widgets-r3-4.js)
    "Alkene": "烯烴",

    // widget string (assets/js/widgets-r3-4.js)
    "Show the product": "顯示生成物",

    // widget string (assets/js/widgets-r3-4.js)
    "Type of reaction": "反應類型",

    // widget string (assets/js/widgets-r3-4.js)
    "Conditions": "條件",

    // widget string (assets/js/widgets-r3-4.js)
    "Alkene: {name}": "烯烴：{name}",

    // widget string (assets/js/widgets-r3-4.js)
    "Full structural formula of {name}": "{name} 的完整結構式",

    // widget string (assets/js/widgets-r3-4.js)
    "Possible product {k}: {name}": "可能的生成物 {k}：{name}",

    // widget string (assets/js/widgets-r3-4.js)
    "Product: {name}": "生成物：{name}",

    // widget string (assets/js/widgets-r3-4.js)
    "Hide the product": "隱藏生成物",

    // widget string (assets/js/widgets-r3-4.js)
    "or": "或",

    // widget string (assets/js/widgets-r3-4.js)
    "Predict the product first: which atoms add to each carbon of the C=C bond? Then press Show the product.": "先預測生成物：哪些原子加到 C=C 鍵的每個碳上？然後按「顯示生成物」。",

    // widget string (assets/js/widgets-r3-4.js)
    "The double bond becomes a single bond and the two new atoms or groups add one to each carbon of the old C=C. The product is saturated (type: {cls}).": "雙鍵變成單鍵，兩個新的原子或基團分別加到原來 C=C 的兩個碳上。生成物是飽和的（類別：{cls}）。",

    // widget string (assets/js/widgets-r3-4.js)
    "Propene is unsymmetrical, so the H and the other group can add either way round, and two products are possible. Deciding which one is the major product is Additional HL (Reactivity 3.4).": "丙烯是不對稱的，所以 H 和另一個基團可以按兩種方式加成，可能得到兩種生成物。判斷哪一種是主要生成物，屬於 HL 附加內容（Reactivity 3.4）。",

    // widget string (assets/js/widgets-r3-4.js)
    "Bromine water test: orange bromine water turns colourless with an alkene, because the bromine is used up as it adds across the C=C bond. An alkane gives no change in the dark.": "溴水測試：橙色的溴水遇烯烴會變成無色，因為溴加到 C=C 鍵上而被用掉。烷烴在黑暗中不會令顏色改變。",

    // widget string (assets/js/widgets-r3-4.js)
    "Hydrogenation is covered in Reactivity 3.2.11 as a reduction.": "氫化在 Reactivity 3.2.11 中已作為還原反應講述。",

  }
});
