/* r3-3 — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-3', {
  strings: {

    // page title (browser tab)
    "3.3 Electron sharing reactions | IB Chem Lab": "3.3 電子共用反應 | IB Chem Lab",

    // Electron sharing reactions > page header > p
    "Reactivity 3.3": "Reactivity 3.3",

    // Electron sharing reactions > page header > h1
    "Electron sharing reactions": "電子共用反應",

    // Electron sharing reactions > page header > span
    "What happens when a species possesses an unpaired electron?": "物種有一個不成對電子時，會發生甚麼事？",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "你要做得到的事",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "Most reactions you have met so far involve ions or pairs of electrons. This short topic is about species with a single, unpaired electron. They are called radicals, and they react fast and in chains.": "你到目前為止學過的大部分反應，都涉及離子或電子對。這個短課題談的是只有一個不成對電子的物種，稱為自由基，它們反應迅速，並以連鎖方式進行反應。",

    // What you need to be able to do > p
    "Everything on this page is for SL and HL students. Tick each item when you can do it without your notes.": "本頁所有內容都適用於 SL 和 HL 學生。能夠不看筆記做到每一項時，就在方格內打剔。",

    // What you need to be able to do > checklist > span
    "State what a radical is, and explain why radicals are very reactive.": "寫出甚麼是自由基，並解釋自由基為何非常活潑。",

    // What you need to be able to do > checklist > span
    "Identify radicals and write them with a dot for the unpaired electron, for example <span class=\"chem\">Cl•</span> and <span class=\"chem\">•CH3</span>.": "辨認自由基，並寫出它們，用一個點表示不成對電子，例如 <span class=\"chem\">Cl•</span> 和 <span class=\"chem\">•CH3</span>。",

    // What you need to be able to do > checklist > span
    "Explain homolytic fission of a halogen, with an equation, and state that it needs UV light or heat.": "解釋鹵素的均裂，並寫出方程式，同時指出均裂需要紫外線或加熱。",

    // What you need to be able to do > checklist > span
    "Use fishhook (single-barbed) arrows to show single electrons moving.": "用魚鈎箭嘴（單倒鈎箭嘴）表示單個電子的移動。",

    // What you need to be able to do > checklist > span
    "Write the initiation step of the reaction between an alkane and a halogen.": "寫出烷烴與鹵素反應的起始步驟。",

    // What you need to be able to do > checklist > span
    "Write the two propagation steps for an alkane and a halogen.": "寫出烷烴與鹵素反應的兩個傳播步驟。",

    // What you need to be able to do > checklist > span
    "Write termination steps, and explain why the reaction gives a mixture of products.": "寫出終止步驟，並解釋為何反應會得到混合物。",

    // What you need to be able to do > not needed for IB > data-title attribute
    "All of 3.3 is core": "3.3 全部屬於核心內容",

    // What you need to be able to do > not needed for IB > p
    "Reactivity 3.3 has no Additional HL content. SL and HL students learn exactly the same things here.": "Reactivity 3.3 沒有 HL 附加內容。SL 和 HL 學生在這裏學的內容完全相同。",

    // Radicals: one unpaired electron > data-toc attribute
    "Radicals": "自由基",

    // Radicals: one unpaired electron > h2
    "Radicals: one unpaired electron": "自由基：一個不成對電子",

    // Radicals: one unpaired electron > p
    "In most molecules and ions, every electron is in a pair: a bonding pair or a lone pair. A <dfn data-def=\"A molecular entity that has an unpaired electron.\">radical</dfn> is different. It is a molecular entity that has an <strong>unpaired electron</strong>.": "在大多數分子和離子中，每個電子都成對：不是鍵合電子對，就是孤電子對。<dfn data-def=\"具有不成對電子的分子實體。\">自由基 <span class=\"en-term\">(radical)</span></dfn>則不同，它是具有<strong>不成對電子</strong>的分子實體。",

    // Radicals: one unpaired electron > data-def attribute
    "A molecular entity that has an unpaired electron.": "具有不成對電子的分子實體。",

    // Radicals: one unpaired electron > p
    "An unpaired electron is unstable on its own. A radical reacts quickly with almost any molecule it meets, to pair that electron up again. That is why radicals are <strong>highly reactive</strong>.": "不成對電子單獨存在時並不穩定。自由基遇到幾乎任何分子都會迅速反應，使這個電子再配成對。因此自由基<strong>非常活潑</strong>。",

    // Radicals: one unpaired electron > h3
    "Writing a radical": "書寫自由基",

    // Radicals: one unpaired electron > p
    "Show the unpaired electron with a single dot. Put the dot on the atom that has the unpaired electron.": "用一個點表示不成對電子，並把點寫在有該不成對電子的原子旁。",

    // Radicals: one unpaired electron > p
    "The quickest test: count the valence electrons in the species. If the total is <strong>odd</strong>, one electron must be unpaired, so it is a radical. A chlorine atom has 7 valence electrons, so <span class=\"chem\">Cl•</span> is a radical. The methyl radical has 4 + 3 = 7.": "最快的判斷方法：數出物種的價電子數。若總數是<strong>奇數</strong>，就必有一個電子不成對，所以它是自由基。氯原子有 7 個價電子，所以 <span class=\"chem\">Cl•</span> 是自由基。甲基自由基有 4 + 3 = 7 個價電子。",

    // Radicals: one unpaired electron > aria-label attribute
    "Three species made from chlorine, drawn with their valence electrons. A chlorine radical has three lone pairs and one single unpaired electron: seven valence electrons, an odd number, so it is a radical. A chloride ion has four lone pairs: eight valence electrons, all paired, so it is not a radical. A chlorine molecule has one shared pair and three lone pairs on each atom: all electrons paired, not a radical.": "三個由氯組成的物種，連同它們的價電子一併繪出。氯自由基有三個孤電子對和一個單獨的不成對電子：共有 7 個價電子，是奇數，所以是自由基。氯離子有四個孤電子對：共有 8 個價電子，全部成對，所以不是自由基。氯分子有一個共用電子對，每個原子另有三個孤電子對：所有電子都成對，不是自由基。",

    // Radicals: one unpaired electron > figure label
    "odd: one unpaired": "奇數：有一個不成對",

    // Radicals: one unpaired electron > figure label
    "all paired": "全部成對",

    // Radicals: one unpaired electron > figure label
    // widget string (assets/js/widgets-r3-3.js)
    "radical": "自由基",

    // Radicals: one unpaired electron > figure label
    "not a radical": "不是自由基",

    // Radicals: one unpaired electron > figcaption
    "Count the electrons. An odd total means an unpaired electron, which makes a radical. Chloride has a charge but no unpaired electron; chlorine radical has an unpaired electron but no charge.": "數一數電子。總數是奇數，就表示有不成對電子，這就成為自由基。氯離子帶電荷，但沒有不成對電子；氯自由基有不成對電子，但不帶電荷。",

    // Radicals: one unpaired electron > table > caption
    "A radical is not the same as an ion": "自由基不等於離子",

    // Radicals: one unpaired electron > table > th
    "Species": "物種",

    // Radicals: one unpaired electron > table > th
    // Radicals: one unpaired electron > try it > data-label attribute
    // widget string (assets/js/widgets-r3-3.js)
    "Valence electrons": "價電子",

    // Radicals: one unpaired electron > table > th
    "Charge": "電荷",

    // Radicals: one unpaired electron > table > th
    "Radical?": "是自由基嗎？",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">Cl•</span>": "<span class=\"chem\">Cl•</span>",

    // Radicals: one unpaired electron > table > td
    "none": "無",

    // Radicals: one unpaired electron > table > td
    "yes: one unpaired electron": "是：一個不成對電子",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">Cl-</span>": "<span class=\"chem\">Cl-</span>",

    // Radicals: one unpaired electron > table > td
    "no: four pairs": "否：四對電子",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">•CH3</span>": "<span class=\"chem\">•CH3</span>",

    // Radicals: one unpaired electron > table > td
    "yes": "是",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">CH3+</span>": "<span class=\"chem\">CH3+</span>",

    // Radicals: one unpaired electron > table > td
    "no: three bonding pairs": "否：三個鍵合電子對",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">NO</span>": "<span class=\"chem\">NO</span>",

    // Radicals: one unpaired electron > table > td
    "yes: an odd total, even with no dot written": "是：總數是奇數，即使沒有寫出點",

    // Radicals: one unpaired electron > common mistake > p
    "A radical is not an ion. <span class=\"chem\">Cl-</span> has a charge but all its electrons are paired, so it is not a radical. <span class=\"chem\">Cl•</span> has no charge but has an unpaired electron. The dot, not a charge, is what matters.": "自由基不是離子。<span class=\"chem\">Cl-</span> 帶電荷，但所有電子都成對，所以不是自由基。<span class=\"chem\">Cl•</span> 不帶電荷，但有不成對電子。重點是那個點，而不是電荷。",

    // Radicals: one unpaired electron > exam tip (shown in English + translation) > p
    "Always draw the dot. An answer of \"Cl\" for a chlorine radical does not score. Writing <span class=\"chem\">•CH3</span> puts the dot next to the carbon, where the unpaired electron is; <span class=\"chem\">CH3•</span> is also widely used.": "一定要畫出點。把氯自由基只寫成「Cl」是不得分的。寫成 <span class=\"chem\">•CH3</span> 是把點放在碳旁，即不成對電子所在之處；<span class=\"chem\">CH3•</span> 也很常用。",

    // Radicals: one unpaired electron > widget > data-title attribute
    "Radical or not?": "是自由基嗎？",

    // Radicals: one unpaired electron > widget > data-kicker attribute
    "Practice": "練習",

    // Radicals: one unpaired electron > widget > figcaption
    "The formula is shown without a dot. Count the valence electrons, allow for any charge, then decide. Watch out for ions: a charge alone does not make a radical.": "公式沒有顯示點。先數價電子，並計算電荷的影響，然後作出判斷。留意離子：單是帶電荷並不會令物種成為自由基。",

    // Radicals: one unpaired electron > try it > p
    "How many valence electrons are there in the ethyl radical, <span class=\"chem\">•C2H5</span>? Is the number odd or even?": "乙基自由基 <span class=\"chem\">•C2H5</span> 有多少個價電子？這個數目是奇數還是偶數？",

    // Radicals: one unpaired electron > try it > li
    "Carbon has 4 valence electrons and hydrogen has 1.": "碳有 4 個價電子，氫有 1 個。",

    // Radicals: one unpaired electron > try it > p
    "13 is odd, so one electron is unpaired: the ethyl group is a radical.": "13 是奇數，所以有一個電子不成對：乙基是自由基。",

    // Radicals: one unpaired electron > data-title attribute
    "Radicals: quick check": "自由基：快速小測",

    // Homolytic fission makes radicals > data-toc attribute
    // Homolytic fission makes radicals > figure label
    "Homolytic fission": "均裂",

    // Homolytic fission makes radicals > h2
    "Homolytic fission makes radicals": "均裂產生自由基",

    // Homolytic fission makes radicals > p
    "A covalent bond is a shared pair of electrons. When the bond breaks, the pair can be split in two ways.": "共價鍵是一個共用電子對。鍵斷裂時，這個電子對可以用兩種方式分開。",

    // Homolytic fission makes radicals > p
    "In <dfn data-def=\"Breaking of a covalent bond in which each fragment takes one of the two bonding electrons, forming two radicals.\">homolytic fission</dfn>, the bond breaks evenly. Each atom takes back <strong>one</strong> of the two bonding electrons. Two radicals form.": "在<dfn data-def=\"共價鍵斷裂，每個碎片各取得兩個鍵合電子中的一個，形成兩個自由基。\">均裂 <span class=\"en-term\">(homolytic fission)</span></dfn>中，鍵是均等地斷開的。每個原子取回兩個鍵合電子中的<strong>一個</strong>，形成兩個自由基。",

    // Homolytic fission makes radicals > data-def attribute
    "Breaking of a covalent bond in which each fragment takes one of the two bonding electrons, forming two radicals.": "共價鍵斷裂，每個碎片各取得兩個鍵合電子中的一個，形成兩個自由基。",

    // Homolytic fission makes radicals > p
    "Halogen molecules split like this when they absorb energy from <strong>ultraviolet (UV) light</strong> or are heated:": "鹵素分子吸收<strong>紫外線 (UV)</strong>的能量或受熱時，會這樣分裂：",

    // Homolytic fission makes radicals > p
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span> &nbsp; (UV light or heat)": "<span class=\"chem\">Cl2 -&gt; 2Cl•</span> &nbsp; （紫外線或加熱）",

    // Homolytic fission makes radicals > aria-label attribute
    "Homolytic fission of chlorine. The shared pair of electrons sits between two Cl atoms. Two fishhook arrows start at the bond: one curves to the left Cl, one to the right Cl. The products are two chlorine radicals.": "氯的均裂。共用電子對位於兩個 Cl 原子之間。兩支魚鈎箭嘴從鍵出發：一支彎向左邊的 Cl，一支彎向右邊的 Cl。生成物是兩個氯自由基。",

    // Homolytic fission makes radicals > figure label
    "UV": "UV",

    // Homolytic fission makes radicals > figcaption
    "Each fishhook arrow has a single barb. It shows <strong>one</strong> electron moving. The arrow starts at the bond and ends at the atom that keeps that electron.": "每支魚鈎箭嘴只有一個倒鈎，表示<strong>一個</strong>電子在移動。箭嘴從鍵出發，指向保留該電子的原子。",

    // Homolytic fission makes radicals > key idea > p
    "Half an arrowhead means one electron. A full arrowhead means a pair. Homolytic fission always needs two fishhook arrows, one for each electron of the pair.": "半個箭嘴表示一個電子，完整的箭嘴表示一對電子。均裂一定要兩支魚鈎箭嘴，分別代表電子對中的每一個電子。",

    // Homolytic fission makes radicals > h3
    "Why the halogen bond breaks, not a C–H bond": "為何斷裂的是鹵素的鍵，而不是 C–H 鍵",

    // Homolytic fission makes radicals > p
    "In a mixture of methane and chlorine, UV light breaks the Cl–Cl bonds. The Cl–Cl bond (242 <span class=\"unit\">kJ mol-1</span>) is much weaker than a C–H bond (414 <span class=\"unit\">kJ mol-1</span>), so it needs less energy to break. Bromine is similar: the Br–Br bond (193 <span class=\"unit\">kJ mol-1</span>) is weaker still.": "在甲烷和氯的混合物中，紫外線使 Cl–Cl 鍵斷裂。Cl–Cl 鍵 (242 <span class=\"unit\">kJ mol-1</span>) 比 C–H 鍵 (414 <span class=\"unit\">kJ mol-1</span>) 弱得多，所以斷裂所需的能量較少。溴也是這樣：Br–Br 鍵 (193 <span class=\"unit\">kJ mol-1</span>) 更弱。",

    // Homolytic fission makes radicals > data booklet note > p
    "Average bond enthalpies, including C–H, Cl–Cl and Br–Br, are in the data booklet. You will use them in Reactivity 1.2, and below to find the enthalpy change of each step.": "平均鍵焓（包括 C–H、Cl–Cl 和 Br–Br）都列在數據手冊內。你會在 Reactivity 1.2 用到它們，並在下面用來求每個步驟的焓變。",

    // Homolytic fission makes radicals > aria-label attribute
    "A bar chart of average bond enthalpies in kilojoules per mole: bromine–bromine 193, chlorine–chlorine 242, carbon–hydrogen 414. The two halogen bars are highlighted because they are the bonds broken by ultraviolet light in initiation. The weaker the bond, the less energy is needed to break it.": "平均鍵焓的棒形圖，單位為千焦每摩爾：溴–溴 193，氯–氯 242，碳–氫 414。兩條鹵素的棒以強調色標示，因為它們是在起始步驟中被紫外線斷開的鍵。鍵越弱，斷開它所需的能量越少。",

    // Homolytic fission makes radicals > figure label
    "broken in initiation": "起始步驟中斷開",

    // Homolytic fission makes radicals > figcaption
    "Why UV light breaks the halogen bond first: Br–Br and Cl–Cl are much weaker than C–H, so photons of lower energy are enough. Average bond enthalpies from the data booklet.": "為何紫外線先使鹵素的鍵斷裂：Br–Br 和 Cl–Cl 比 C–H 弱得多，所以能量較低的光子已經足夠。平均鍵焓取自數據手冊。",

    // Homolytic fission makes radicals > h3
    "The other way to break a bond": "鍵斷裂的另一種方式",

    // Homolytic fission makes radicals > p
    "A bond can also break <em>unevenly</em>, with one atom taking both electrons. That is <strong>heterolytic fission</strong>. It makes ions, not radicals, and it is drawn with one full curly arrow. You meet it in Reactivity 3.4. Use the next diagram to compare the two.": "鍵也可以<em>不均等</em>地斷開，由一個原子取走兩個電子。這稱為<strong>異裂 <span class=\"en-term\">(heterolytic fission)</span></strong>。它產生離子而不是自由基，並以一支完整的彎箭嘴表示。你會在 Reactivity 3.4 學到它。用下一幅圖比較兩者。",

    // Homolytic fission makes radicals > aria-label attribute
    "Two ways to break a bond, side by side. Homolytic fission of Cl–Cl: two single-barbed fishhook arrows start at the shared pair and curve one to each chlorine atom, so each atom keeps one electron and two chlorine radicals form. Heterolytic fission of H–Br: one full-headed curly arrow starts at the shared pair and ends on the bromine atom, which keeps both electrons, so a hydrogen ion and a bromide ion form.": "並排比較兩種斷鍵方式。Cl–Cl 的均裂：兩支單倒鈎的魚鈎箭嘴從共用電子對出發，分別彎向兩個氯原子，所以每個原子保留一個電子，形成兩個氯自由基。H–Br 的異裂：一支完整箭嘴的彎箭嘴從共用電子對出發，指向溴原子，溴原子取得兩個電子，所以形成氫離子和溴離子。",

    // Homolytic fission makes radicals > figure label
    "Heterolytic fission": "異裂",

    // Homolytic fission makes radicals > figure label
    "one electron to each atom: two radicals": "每個原子得一個電子：兩個自由基",

    // Homolytic fission makes radicals > figure label
    "half-headed (fishhook) arrows": "半箭嘴（魚鈎）",

    // Homolytic fission makes radicals > figure label
    "both electrons to Br: two ions": "兩個電子都歸 Br：兩個離子",

    // Homolytic fission makes radicals > figure label
    "full-headed curly arrow": "完整箭嘴的彎箭嘴",

    // Homolytic fission makes radicals > figcaption
    "Homolytic fission splits the shared pair one electron each (half-headed arrows, radicals). Heterolytic fission gives both electrons to one atom (a full-headed arrow, ions). Heterolytic fission is the start of the electron-pair reactions in Reactivity 3.4.": "均裂把共用電子對均分，每個原子一個電子（半箭嘴，生成自由基）。異裂把兩個電子都給一個原子（完整箭嘴，生成離子）。異裂是 Reactivity 3.4 中電子對反應的起點。",

    // Homolytic fission makes radicals > widget > data-title attribute
    "Breaking a bond, step by step": "逐步看鍵如何斷裂",

    // Homolytic fission makes radicals > widget > figcaption
    "Choose a bond and a type of fission, then press Next step. Compare the arrows (one barb or two), how many electrons each fragment takes, and whether radicals or ions form.": "選擇一個鍵和一種斷裂類型，然後按「下一步」。比較箭嘴（一個倒鈎還是兩個）、每個碎片取得多少個電子，以及形成的是自由基還是離子。",

    // Homolytic fission makes radicals > aria-label attribute
    "Three ways two radicals can meet. Each radical has one unpaired electron, shown as a dot. The two dots pair up to form a new single bond and no radical is left. Chlorine plus chlorine gives Cl2. Methyl plus chlorine gives chloromethane. Methyl plus methyl gives ethane, which was not in the starting mixture.": "兩個自由基相遇的三種方式。每個自由基有一個以點表示的不成對電子。兩個點配成對，形成新的單鍵，沒有自由基剩下。氯加氯得到 Cl2。甲基加氯得到氯甲烷。甲基加甲基得到乙烷，而乙烷並不在起始混合物中。",

    // Homolytic fission makes radicals > figure label
    "chain ends": "鏈終結",

    // Homolytic fission makes radicals > figure label
    "ethane: a by-product": "乙烷：副產物",

    // Homolytic fission makes radicals > figcaption
    "Termination: the two unpaired electrons pair up. Count the radicals: two are used and none is made, so that chain ends. Ethane is a tell-tale by-product that shows termination happened.": "終止：兩個不成對電子配成對。數一數自由基：用掉兩個，沒有產生任何自由基，所以這條鏈結束。乙烷是明顯的副產物，顯示曾發生終止。",

    // Homolytic fission makes radicals > table > caption
    "Homolytic and heterolytic fission": "均裂和異裂",

    // Homolytic fission makes radicals > table > th
    "Homolytic": "均裂",

    // Homolytic fission makes radicals > table > th
    "Heterolytic": "異裂",

    // Homolytic fission makes radicals > table > th
    "Bonding electrons": "鍵合電子",

    // Homolytic fission makes radicals > table > td
    "one to each fragment": "每個碎片各得一個",

    // Homolytic fission makes radicals > table > td
    "both to one fragment": "兩個都歸一個碎片",

    // Homolytic fission makes radicals > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "Products": "生成物",

    // Homolytic fission makes radicals > table > td
    "two radicals": "兩個自由基",

    // Homolytic fission makes radicals > table > td
    "a positive ion and a negative ion": "一個正離子和一個負離子",

    // Homolytic fission makes radicals > table > th
    "Arrows": "箭嘴",

    // Homolytic fission makes radicals > table > td
    "two fishhook arrows": "兩支魚鈎箭嘴",

    // Homolytic fission makes radicals > table > td
    "one full curly arrow": "一支完整的彎箭嘴",

    // Homolytic fission makes radicals > table > th
    "Example": "例子",

    // Homolytic fission makes radicals > table > td
    "<span class=\"chem\">Br2 -&gt; 2Br•</span>": "<span class=\"chem\">Br2 -&gt; 2Br•</span>",

    // Homolytic fission makes radicals > table > td
    "<span class=\"chem\">HBr -&gt; H+ + Br-</span>": "<span class=\"chem\">HBr -&gt; H+ + Br-</span>",

    // Homolytic fission makes radicals > exam tip (shown in English + translation) > p
    "For \"explain the initiation step\", give three things: the equation <span class=\"chem\">Cl2 -&gt; 2Cl•</span>, the condition (UV light), and the type of bond breaking (homolytic fission: each atom takes one electron).": "對於「解釋起始步驟」一類題目，要給出三項：方程式 <span class=\"chem\">Cl2 -&gt; 2Cl•</span>、條件（紫外線），以及斷鍵的類型（均裂：每個原子取得一個電子）。",

    // Homolytic fission makes radicals > data-title attribute
    "Homolytic fission: quick check": "均裂：快速小測",

    // Radical substitution of alkanes > data-toc attribute
    "Radical substitution": "自由基取代",

    // Radical substitution of alkanes > h2
    "Radical substitution of alkanes": "烷烴的自由基取代",

    // Radical substitution of alkanes > p
    "Alkanes are unreactive. Their C–C and C–H bonds are strong and almost non-polar, so ions and polar reagents leave them alone. Radicals are reactive enough to attack them.": "烷烴不活潑。它們的 C–C 和 C–H 鍵很強，而且幾乎是非極性的，所以離子和極性試劑不會與它們反應。自由基夠活潑，可以攻擊它們。",

    // Radical substitution of alkanes > p
    "In UV light, methane and chlorine react. A hydrogen atom is <strong>substituted</strong> (replaced) by a chlorine atom:": "在紫外線下，甲烷和氯會反應。一個氫原子被一個氯原子<strong>取代</strong>（替換）：",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span> &nbsp; (UV light)": "<span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span> &nbsp; （紫外線）",

    // Radical substitution of alkanes > p
    "The reaction is called <dfn>radical substitution</dfn>. It does not happen in one step. It happens as a <strong>chain reaction</strong> in three stages.": "這個反應稱為<dfn>自由基取代 <span class=\"en-term\">(radical substitution)</span></dfn>。它不是一步完成，而是以<strong>鏈式反應</strong>分三個階段進行。",

    // Radical substitution of alkanes > h3
    "1. Initiation: radicals are made": "1. 起始：產生自由基",

    // Radical substitution of alkanes > p
    "UV light breaks some Cl–Cl bonds by homolytic fission.": "紫外線以均裂使部分 Cl–Cl 鍵斷裂。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>": "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>",

    // Radical substitution of alkanes > h3
    "2. Propagation: radicals react, and new radicals form": "2. 傳播：自由基反應，並產生新的自由基",

    // Radical substitution of alkanes > p
    "A chlorine radical takes a hydrogen atom from methane. The products are hydrogen chloride and a methyl radical.": "氯自由基從甲烷取走一個氫原子，生成物是氯化氫和甲基自由基。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">CH4 + Cl• -&gt; •CH3 + HCl</span>": "<span class=\"chem\">CH4 + Cl• -&gt; •CH3 + HCl</span>",

    // Radical substitution of alkanes > p
    "The methyl radical takes a chlorine atom from a chlorine molecule. This makes the product, chloromethane, and a <strong>new</strong> chlorine radical.": "甲基自由基從氯分子取走一個氯原子，這生成生成物氯甲烷，以及一個<strong>新的</strong>氯自由基。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + Cl2 -&gt; CH3Cl + Cl•</span>": "<span class=\"chem\">•CH3 + Cl2 -&gt; CH3Cl + Cl•</span>",

    // Radical substitution of alkanes > p
    "That new <span class=\"chem\">Cl•</span> can start the first propagation step again. So the two steps repeat in a cycle, and one radical from initiation can make thousands of product molecules. That is why it is a chain reaction. Add the two propagation steps and cancel the radicals: you get the overall equation.": "這個新的 <span class=\"chem\">Cl•</span> 可以再次進行第一個傳播步驟。所以這兩個步驟循環重複，起始步驟產生的一個自由基可以生成數以千計的生成物分子。這就是它屬於鏈式反應的原因。把兩個傳播步驟相加並約去自由基，就得到總方程式。",

    // Radical substitution of alkanes > aria-label attribute
    "The radical chain reaction of methane with chlorine as a cycle. At the top, initiation: UV light splits Cl2 into two Cl radicals, which enter the loop. In propagation step one, methane and a Cl radical give a methyl radical and HCl. The methyl radical passes down to propagation step two, where it reacts with Cl2 to give chloromethane and a new Cl radical. The new Cl radical returns up the left side to step one, so the loop repeats. Termination, at the bottom, happens when two radicals meet: Cl and Cl give Cl2, methyl and Cl give chloromethane, two methyls give ethane.": "甲烷與氯的自由基鏈式反應，以循環圖表示。圖頂是起始步驟：紫外線把 Cl2 分裂成兩個 Cl 自由基，進入循環。在傳播步驟一中，甲烷和一個 Cl 自由基生成甲基自由基和 HCl。甲基自由基向下進入傳播步驟二，與 Cl2 反應，生成氯甲烷和一個新的 Cl 自由基。新的 Cl 自由基沿左側回到步驟一，循環因而重複。圖底是終止步驟，在兩個自由基相遇時發生：Cl 和 Cl 生成 Cl2，甲基和 Cl 生成氯甲烷，兩個甲基生成乙烷。",

    // Radical substitution of alkanes > figure label
    "Initiation (UV light)": "起始（紫外線）",

    // Radical substitution of alkanes > figure label
    "Propagation 1": "傳播 1",

    // Radical substitution of alkanes > figure label
    "Propagation 2": "傳播 2",

    // Radical substitution of alkanes > figure label
    "two radicals meet": "兩個自由基相遇",

    // Radical substitution of alkanes > figure label
    "Termination: no radical left": "終止：沒有自由基剩下",

    // Radical substitution of alkanes > figcaption
    "The chain as a cycle. Each trip round the loop makes one molecule of product and one new chlorine radical, so one initiation can drive thousands of trips. The chain only stops when termination removes radicals.": "把鏈以循環表示。每繞一圈，生成一個生成物分子和一個新的氯自由基，所以一次起始可以推動數以千計圈循環。只有當終止步驟移走自由基，鏈才會停止。",

    // Radical substitution of alkanes > h3
    "3. Termination: radicals are removed": "3. 終止：自由基被移走",

    // Radical substitution of alkanes > p
    "When two radicals meet, their unpaired electrons pair up and form a bond. No radical is left, so that chain stops.": "兩個自由基相遇時，它們的不成對電子配成對並形成一個鍵。沒有自由基剩下，所以這條鏈停止。",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">Cl• + Cl• -&gt; Cl2</span>": "<span class=\"chem\">Cl• + Cl• -&gt; Cl2</span>",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + Cl• -&gt; CH3Cl</span>": "<span class=\"chem\">•CH3 + Cl• -&gt; CH3Cl</span>",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + •CH3 -&gt; C2H6</span>": "<span class=\"chem\">•CH3 + •CH3 -&gt; C2H6</span>",

    // Radical substitution of alkanes > table > caption
    "Counting radicals tells you the type of step": "數一數自由基，就知道步驟的類型",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "Step": "步驟",

    // Radical substitution of alkanes > table > th
    "Radicals used": "用掉的自由基",

    // Radical substitution of alkanes > table > th
    "Radicals made": "生成的自由基",

    // Radical substitution of alkanes > table > th
    "Effect": "作用",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "initiation": "起始",

    // Radical substitution of alkanes > table > td
    "starts chains": "開始鏈",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "propagation": "傳播",

    // Radical substitution of alkanes > table > td
    "keeps the chain going and makes the product": "使鏈持續進行，並生成生成物",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "termination": "終止",

    // Radical substitution of alkanes > table > td
    "ends a chain": "結束一條鏈",

    // Radical substitution of alkanes > common mistake > p
    "A common wrong propagation step is <span class=\"chem\">CH4 + Cl• -&gt; CH3Cl + H•</span>. Hydrogen radicals are not formed. The chlorine radical takes a <em>hydrogen atom</em> and makes <span class=\"chem\">HCl</span>, leaving <span class=\"chem\">•CH3</span>.": "一個常見的錯誤傳播步驟是 <span class=\"chem\">CH4 + Cl• -&gt; CH3Cl + H•</span>。氫自由基是不會形成的。氯自由基取走的是<em>氫原子</em>，生成 <span class=\"chem\">HCl</span>，並留下 <span class=\"chem\">•CH3</span>。",

    // Radical substitution of alkanes > h3
    "Why you get a mixture of products": "為何會得到混合物",

    // Radical substitution of alkanes > li
    "<strong>Further substitution.</strong> Chloromethane still has C–H bonds. A chlorine radical can attack it too, giving <span class=\"chem\">CH2Cl2</span>, then <span class=\"chem\">CHCl3</span> and <span class=\"chem\">CCl4</span>.": "<strong>進一步取代。</strong>氯甲烷仍有 C–H 鍵，氯自由基也可以攻擊它，生成 <span class=\"chem\">CH2Cl2</span>，然後是 <span class=\"chem\">CHCl3</span> 和 <span class=\"chem\">CCl4</span>。",

    // Radical substitution of alkanes > li
    "<strong>Termination products.</strong> Two methyl radicals give ethane, <span class=\"chem\">C2H6</span>, which was not in the starting mixture.": "<strong>終止生成物。</strong>兩個甲基自由基生成乙烷 <span class=\"chem\">C2H6</span>，而乙烷並不在起始混合物中。",

    // Radical substitution of alkanes > li
    "<strong>Different hydrogen atoms.</strong> In a larger alkane, the halogen can replace different H atoms. Propane gives both 1-chloropropane and 2-chloropropane.": "<strong>不同的氫原子。</strong>在較大的烷烴中，鹵素可以取代不同的 H 原子。丙烷會生成 1-氯丙烷和 2-氯丙烷。",

    // Radical substitution of alkanes > p
    "So radical substitution is not a clean way to make one product. Using a large excess of the alkane makes the monosubstituted product the main one, because a chlorine radical then usually meets an alkane molecule, not a product molecule.": "所以自由基取代並不是製備單一生成物的乾淨方法。使用大過量的烷烴可令單取代生成物成為主要生成物，因為這時氯自由基通常遇到的是烷烴分子，而不是生成物分子。",

    // Radical substitution of alkanes > widget > data-title attribute
    "Radical chain workbench": "自由基鏈式反應工作台",

    // Radical substitution of alkanes > widget > figcaption
    "Work through the three tasks for each reaction. In task 1, two of the steps are not part of the mechanism at all: counting radicals alone will not catch them.": "為每個反應完成三項任務。在任務 1 中，有兩個步驟根本不屬於反應機理：單靠數自由基是找不出它們的。",

    // Radical substitution of alkanes > worked example > h3
    "The mechanism for ethane and bromine": "乙烷與溴的反應機理",

    // Radical substitution of alkanes > worked example > p
    "Ethane reacts with bromine in UV light to form bromoethane. Write equations for the initiation step, the two propagation steps and one termination step that forms an unexpected hydrocarbon.": "乙烷與溴在紫外線下反應，生成溴乙烷。寫出起始步驟、兩個傳播步驟，以及一個生成意外烴類的終止步驟的方程式。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Initiation": "起始",

    // Radical substitution of alkanes > worked example > p
    "UV light breaks the weakest bond, Br–Br, homolytically.": "紫外線使最弱的鍵 Br–Br 均裂。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "First propagation step": "第一個傳播步驟",

    // Radical substitution of alkanes > worked example > p
    "The halogen radical takes an H atom from the alkane: HBr and an alkyl radical form.": "鹵素自由基從烷烴取走一個 H 原子：生成 HBr 和烷基自由基。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Second propagation step": "第二個傳播步驟",

    // Radical substitution of alkanes > worked example > p
    "The alkyl radical takes a Br atom from Br<sub>2</sub>, making the product and a new Br•.": "烷基自由基從 Br<sub>2</sub> 取走一個 Br 原子，生成生成物和新的 Br•。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Termination giving a hydrocarbon": "生成烴的終止步驟",

    // Radical substitution of alkanes > worked example > p
    "Two ethyl radicals pair their electrons. The C4 chain is the unexpected product.": "兩個乙基自由基的電子配成對。C4 碳鏈是意外的生成物。",

    // Radical substitution of alkanes > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-3.js)
    "Check": "檢查",

    // Radical substitution of alkanes > worked example > p
    "Each propagation step has one radical on each side; the termination step has none on the right.": "每個傳播步驟的兩邊各有一個自由基；終止步驟的右邊沒有自由基。",

    // Radical substitution of alkanes > worked example > maths line
    "propagation: 1 radical → 1 radical; termination: 2 radicals → 0": "傳播：1 個自由基 → 1 個自由基；終止：2 個自由基 → 0",

    // Radical substitution of alkanes > worked example > p
    "<span class=\"chem\">Br2 -&gt; 2Br•</span>; <span class=\"chem\">C2H6 + Br• -&gt; •C2H5 + HBr</span>; <span class=\"chem\">•C2H5 + Br2 -&gt; C2H5Br + Br•</span>; <span class=\"chem\">•C2H5 + •C2H5 -&gt; C4H10</span> (butane).": "<span class=\"chem\">Br2 -&gt; 2Br•</span>；<span class=\"chem\">C2H6 + Br• -&gt; •C2H5 + HBr</span>；<span class=\"chem\">•C2H5 + Br2 -&gt; C2H5Br + Br•</span>；<span class=\"chem\">•C2H5 + •C2H5 -&gt; C4H10</span>（丁烷）。",

    // Radical substitution of alkanes > aria-label attribute
    "A ladder of products from repeated chlorination of methane. Methane, CH4, goes to chloromethane CH3Cl, then dichloromethane CH2Cl2, then trichloromethane CHCl3, then tetrachloromethane CCl4. Each step down needs another chlorine molecule and gives HCl. Ethane, C2H6, can also appear from termination.": "甲烷經重複氯化而得的生成物階梯。甲烷 CH4 變成氯甲烷 CH3Cl，然後是二氯甲烷 CH2Cl2，三氯甲烷 CHCl3，再到四氯甲烷 CCl4。每向下一步，都需要多一個氯分子，並生成 HCl。乙烷 C2H6 也可能由終止步驟產生。",

    // Radical substitution of alkanes > figure label
    "methane": "甲烷",

    // Radical substitution of alkanes > figure label
    "chloromethane": "氯甲烷",

    // Radical substitution of alkanes > figure label
    "dichloromethane": "二氯甲烷",

    // Radical substitution of alkanes > figure label
    "trichloromethane": "三氯甲烷",

    // Radical substitution of alkanes > figure label
    "tetrachloromethane": "四氯甲烷",

    // Radical substitution of alkanes > figcaption
    "Why radical substitution gives a mixture. A chlorine radical cannot tell chloromethane from methane, so substitution continues down the ladder. A large excess of alkane keeps the first product the main one.": "為何自由基取代會得到混合物。氯自由基分辨不出氯甲烷和甲烷，所以取代會沿着階梯繼續向下。大過量的烷烴令第一個生成物維持為主要生成物。",

    // Radical substitution of alkanes > h3
    "Energy changes in the propagation steps": "傳播步驟的能量變化",

    // Radical substitution of alkanes > p
    "You can find the enthalpy change of each step from bond enthalpies (Reactivity 1.2): bonds broken minus bonds formed. A radical has no bond to break where its dot is, so only the bonds that change count.": "你可以用鍵焓（Reactivity 1.2）求出每個步驟的焓變：斷開的鍵減去形成的鍵。自由基在點的位置沒有鍵可斷，所以只有發生變化的鍵才計算在內。",

    // Radical substitution of alkanes > aria-label attribute
    "An energy-level staircase for the two propagation steps of chlorination of methane. The start, CH4 plus Cl radical plus Cl2, is at zero. After step one, methyl radical plus HCl plus Cl2, the level is 17 kilojoules per mole lower. After step two, CH3Cl plus HCl plus a Cl radical, the level is a further 82 lower. The overall change is minus 99 kilojoules per mole.": "氯化甲烷的兩個傳播步驟的能級階梯圖。起點是 CH4、Cl 自由基和 Cl2，位於零。步驟一之後，甲基自由基、HCl 和 Cl2 的能級低 17 千焦每摩爾。步驟二之後，CH3Cl、HCl 和一個 Cl 自由基的能級再低 82。總變化是負 99 千焦每摩爾。",

    // Radical substitution of alkanes > figure label
    "enthalpy ↑": "焓 ↑",

    // Radical substitution of alkanes > figure label
    "overall": "總計",

    // Radical substitution of alkanes > figcaption
    "Both propagation steps are exothermic, so the chain keeps running once started. Bond enthalpies give ΔH = (bonds broken) − (bonds formed). Activation energies are not shown.": "兩個傳播步驟都是放熱的，所以鏈一旦開始就會持續進行。由鍵焓得出 ΔH = (斷開的鍵) − (形成的鍵)。圖中沒有顯示活化能。",

    // Radical substitution of alkanes > worked example > h3
    "Enthalpy change of the propagation steps for chlorine": "氯的傳播步驟的焓變",

    // Radical substitution of alkanes > worked example > p
    "Use these bond enthalpies, in <span class=\"unit\">kJ mol-1</span>: C–H 414, Cl–Cl 242, H–Cl 431, C–Cl 324. Calculate ΔH for each propagation step in the chlorination of methane, and show that they add up to ΔH for <span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span>.": "使用以下鍵焓，單位為 <span class=\"unit\">kJ mol-1</span>：C–H 414、Cl–Cl 242、H–Cl 431、C–Cl 324。計算甲烷氯化反應中每個傳播步驟的 ΔH，並證明它們的總和等於 <span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span> 的 ΔH。",

    // Radical substitution of alkanes > worked example > p
    "One C–H bond breaks; one H–Cl bond forms.": "斷開一個 C–H 鍵；形成一個 H–Cl 鍵。",

    // Radical substitution of alkanes > worked example > p
    "One Cl–Cl bond breaks; one C–Cl bond forms.": "斷開一個 Cl–Cl 鍵；形成一個 C–Cl 鍵。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Add the two steps": "把兩個步驟相加",

    // Radical substitution of alkanes > worked example > p
    "The radicals cancel when you add the steps, so the ΔH values add too (Hess's law).": "把兩個步驟相加時，自由基互相約去，所以 ΔH 的數值也相加（赫斯定律）。",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Check against the overall equation": "對照總方程式",

    // Radical substitution of alkanes > worked example > p
    "Overall, one C–H and one Cl–Cl break; one C–Cl and one H–Cl form.": "整體而言，斷開一個 C–H 和一個 Cl–Cl；形成一個 C–Cl 和一個 H–Cl。",

    // Radical substitution of alkanes > worked example > p
    "−17 <span class=\"unit\">kJ mol-1</span> and −82 <span class=\"unit\">kJ mol-1</span>; total −99 <span class=\"unit\">kJ mol-1</span>. Both propagation steps are exothermic.": "−17 <span class=\"unit\">kJ mol-1</span> 和 −82 <span class=\"unit\">kJ mol-1</span>；總和 −99 <span class=\"unit\">kJ mol-1</span>。兩個傳播步驟都是放熱的。",

    // Radical substitution of alkanes > try it > p
    "For bromine, use C–H 414, Br–Br 193, H–Br 366 and C–Br 285 <span class=\"unit\">kJ mol-1</span>. Calculate ΔH for the first propagation step, <span class=\"chem\">CH4 + Br• -&gt; •CH3 + HBr</span>. Include the sign.": "對於溴，使用 C–H 414、Br–Br 193、H–Br 366 和 C–Br 285 <span class=\"unit\">kJ mol-1</span>。計算第一個傳播步驟 <span class=\"chem\">CH4 + Br• -&gt; •CH3 + HBr</span> 的 ΔH，並包括正負號。",

    // Radical substitution of alkanes > try it > li
    "Which bond breaks, and which bond forms, in this step?": "這個步驟中，哪個鍵斷開，哪個鍵形成？",

    // Radical substitution of alkanes > try it > li
    "ΔH = E(C–H) − E(H–Br).": "ΔH = E(C–H) − E(H–Br)。",

    // Radical substitution of alkanes > try it > p
    "This step is endothermic for bromine. It is one reason why bromine reacts with methane more slowly than chlorine does.": "對溴來說，這個步驟是吸熱的。這是溴與甲烷的反應比氯慢的原因之一。",

    // Radical substitution of alkanes > not needed for IB > p
    "Equations with dots are what you need for propagation and termination. Fishhook arrows for propagation steps, the order of stability of radicals, radical addition polymerization and the radical chemistry of CFCs and ozone are not required here.": "傳播和終止步驟只需要寫出帶點的方程式。傳播步驟中的魚鈎箭嘴、自由基的穩定性次序、自由基加成聚合，以及 CFC 和臭氧的自由基化學，在這裏都不要求。",

    // Radical substitution of alkanes > data-title attribute
    "Radical substitution: quick check": "自由基取代：快速小測",

    // Linking it up > h2
    "Linking it up": "把知識連繫起來",

    // Linking it up > h3
    "Why does a reaction with radicals need light or heat to start, but then keep going?": "為何涉及自由基的反應需要光或熱來開始，之後卻能持續進行？",

    // Linking it up > p
    "Making the first radicals means breaking a covalent bond, and that needs energy: UV light or heat (Reactivity 1.2, bond enthalpy). Once radicals exist, each propagation step uses one radical and makes another. Each step is fast because radicals are so reactive, so the chain continues until two radicals happen to meet.": "產生第一批自由基需要斷開共價鍵，而這需要能量：紫外線或熱（Reactivity 1.2，鍵焓）。自由基一旦出現，每個傳播步驟都用掉一個自由基，同時生成另一個。由於自由基極為活潑，每一步都很快，所以鏈會持續進行，直至兩個自由基碰巧相遇為止。",

    // Linking it up > h3
    "How is radical substitution different from the reactions in Reactivity 3.4?": "自由基取代與 Reactivity 3.4 的反應有何不同？",

    // Linking it up > p
    "Radical reactions move single electrons and involve species with no charge. In Reactivity 3.4, bonds break and form by moving <em>pairs</em> of electrons: a nucleophile donates a pair, an electrophile accepts one, and ions are often involved. The arrows show the difference: fishhook arrows here, full curly arrows there.": "自由基反應移動的是單個電子，涉及的物種不帶電荷。在 Reactivity 3.4 中，鍵的斷裂和形成是靠移動電子<em>對</em>：親核試劑提供一個電子對，親電試劑接受一個電子對，而且常有離子參與。箭嘴顯示了分別：這裏用魚鈎箭嘴，那裏用完整的彎箭嘴。",

    // Linking it up > h3
    "Why are alkanes so unreactive, yet useful as fuels?": "為何烷烴很不活潑，卻可用作燃料？",

    // Linking it up > p
    "C–C and C–H bonds are strong and almost non-polar (Structure 2.2), so there is no partial charge for an ion or polar molecule to attack. Only very reactive species, such as radicals or oxygen at high temperature, react with them. Combustion (Reactivity 1.3) also goes by radical chain reactions, which is why a flame or spark is needed to start it.": "C–C 和 C–H 鍵很強，而且幾乎是非極性的（Structure 2.2），所以沒有部分電荷可供離子或極性分子攻擊。只有非常活潑的物種，例如自由基或高溫下的氧，才會與它們反應。燃燒（Reactivity 1.3）也是以自由基鏈式反應進行，所以需要火焰或火花來啟動。",

    // Linking it up > h3
    "Why do radicals matter in the upper atmosphere?": "為何自由基在高層大氣中很重要？",

    // Linking it up > p
    "UV light in the stratosphere can break C–Cl bonds in CFCs homolytically. The chlorine radicals then destroy ozone in a chain reaction, so one radical removes many ozone molecules. You do not need the equations, but the idea is the same chain of initiation, propagation and termination.": "平流層中的紫外線可以使 CFC 中的 C–Cl 鍵均裂。氯自由基隨後以鏈式反應破壞臭氧，所以一個自由基可以移除許多臭氧分子。你不需要記住有關方程式，但概念相同，都是起始、傳播和終止的鏈。",

    // Exam-style practice > h2
    "Exam-style practice": "考試題型練習",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. You get feedback after each question, and questions you have not yet answered correctly come up first.": "共三組題目，由入門到進階。每答完一題都有回饋，而你仍未答對的題目會先出現。",

    // Exam-style practice > data-title attribute
    "3.3 Foundation: one idea at a time": "3.3 基礎：一次一個概念",

    // Exam-style practice > data-title attribute
    "3.3 Exam standard": "3.3 考試程度",

    // Exam-style practice > data-title attribute
    "3.3 Challenge": "3.3 挑戰",

    // widget string (assets/js/widgets-r3-3.js)
    "One chlorine atom: 7 valence electrons.": "一個氯原子：7 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Chlorine has 7 valence electrons. The negative charge adds one more: 8.": "氯有 7 個價電子。負電荷多加一個：8 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Two chlorine atoms: 7 + 7 = 14 valence electrons.": "兩個氯原子：7 + 7 = 14 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + three hydrogen 3 = 7 valence electrons. The unpaired electron is on the carbon atom.": "碳 4 + 三個氫 3 = 7 個價電子。不成對電子在碳原子上。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 3 = 7, and the positive charge removes one: 6.": "碳 4 + 氫 3 = 7，而正電荷減去一個：6 個。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 4 = 8 valence electrons.": "碳 4 + 氫 4 = 8 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Oxygen 6 + hydrogen 1 = 7 valence electrons. This is the hydroxyl radical.": "氧 6 + 氫 1 = 7 個價電子。這是羥基自由基。",

    // widget string (assets/js/widgets-r3-3.js)
    "Oxygen 6 + hydrogen 1 = 7, and the negative charge adds one: 8. This is the hydroxide ion.": "氧 6 + 氫 1 = 7，而負電荷加一個：8 個。這是氫氧離子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + oxygen 6 = 11 valence electrons. An odd number cannot all be paired.": "氮 5 + 氧 6 = 11 個價電子。奇數不可能全部成對。",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + two oxygen 12 = 17 valence electrons.": "氮 5 + 兩個氧 12 = 17 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + two oxygen 12 = 16 valence electrons.": "碳 4 + 兩個氧 12 = 16 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "One bromine atom: 7 valence electrons.": "一個溴原子：7 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Two carbon 8 + five hydrogen 5 = 13 valence electrons.": "兩個碳 8 + 五個氫 5 = 13 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "A hydrogen atom has 1 electron.": "氫原子有 1 個電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "A hydrogen ion has no electrons at all.": "氫離子完全沒有電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Hydrogen 1 + chlorine 7 = 8 valence electrons.": "氫 1 + 氯 7 = 8 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 2 + chlorine 7 = 13 valence electrons.": "碳 4 + 氫 2 + 氯 7 = 13 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + hydrogen 3 = 8 valence electrons.": "氮 5 + 氫 3 = 8 個價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Score": "得分",

    // widget string (assets/js/widgets-r3-3.js)
    "Next species": "下一個物種",

    // widget string (assets/js/widgets-r3-3.js)
    "Is this species a radical? Count its valence electrons first.": "這個物種是自由基嗎？先數它的價電子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Radical": "自由基",

    // widget string (assets/js/widgets-r3-3.js)
    "Not a radical": "不是自由基",

    // widget string (assets/js/widgets-r3-3.js)
    "{r} of {n}": "{r} / {n}",

    // widget string (assets/js/widgets-r3-3.js)
    "odd": "奇數",

    // widget string (assets/js/widgets-r3-3.js)
    "even": "偶數",

    // widget string (assets/js/widgets-r3-3.js)
    "An odd number of electrons means one is unpaired, so this is a radical.": "電子數目是奇數，表示有一個電子不成對，所以這是自由基。",

    // widget string (assets/js/widgets-r3-3.js)
    "An even number of electrons: here they are all in pairs, so this is not a radical.": "電子數目是偶數：這裏它們全部成對，所以這不是自由基。",

    // widget string (assets/js/widgets-r3-3.js)
    "A charge does not make a species a radical. Only an unpaired electron does.": "電荷不會令物種成為自由基，只有不成對電子才會。",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct.": "正確。",

    // widget string (assets/js/widgets-r3-3.js)
    "Not quite.": "仍未正確。",

    // widget string (assets/js/widgets-r3-3.js)
    "chlorine, Cl–Cl": "氯，Cl–Cl",

    // widget string (assets/js/widgets-r3-3.js)
    "bromine, Br–Br": "溴，Br–Br",

    // widget string (assets/js/widgets-r3-3.js)
    "hydrogen bromide, H–Br": "溴化氫，H–Br",

    // widget string (assets/js/widgets-r3-3.js)
    "chloromethane, H₃C–Cl": "氯甲烷，H₃C–Cl",

    // widget string (assets/js/widgets-r3-3.js)
    "Bond to break": "要斷開的鍵",

    // widget string (assets/js/widgets-r3-3.js)
    "C–Cl bond in chloromethane": "氯甲烷中的 C–Cl 鍵",

    // widget string (assets/js/widgets-r3-3.js)
    "Type of fission": "斷裂的類型",

    // widget string (assets/js/widgets-r3-3.js)
    "homolytic": "均裂",

    // widget string (assets/js/widgets-r3-3.js)
    "heterolytic": "異裂",

    // widget string (assets/js/widgets-r3-3.js)
    "Back": "上一步",

    // widget string (assets/js/widgets-r3-3.js)
    "Next step": "下一步",

    // widget string (assets/js/widgets-r3-3.js)
    "Start again": "重新開始",

    // widget string (assets/js/widgets-r3-3.js)
    "Two atoms joined by a shared pair of electrons, and the arrows that show how the bond breaks": "兩個以共用電子對連接的原子，以及顯示鍵如何斷裂的箭嘴",

    // widget string (assets/js/widgets-r3-3.js)
    "Arrow": "箭嘴",

    // widget string (assets/js/widgets-r3-3.js)
    "Electrons to each fragment": "每個碎片得到的電子",

    // widget string (assets/js/widgets-r3-3.js)
    "shared pair": "共用電子對",

    // widget string (assets/js/widgets-r3-3.js)
    "two fishhook arrows: one electron each": "兩支魚鈎箭嘴：各一個電子",

    // widget string (assets/js/widgets-r3-3.js)
    "one full curly arrow: the whole pair": "一支完整的彎箭嘴：整個電子對",

    // widget string (assets/js/widgets-r3-3.js)
    "negative ion": "負離子",

    // widget string (assets/js/widgets-r3-3.js)
    "positive ion": "正離子",

    // widget string (assets/js/widgets-r3-3.js)
    "{n} of {m}": "{n} / {m}",

    // widget string (assets/js/widgets-r3-3.js)
    "fishhook (single-barbed): one electron": "魚鈎箭嘴（單倒鈎）：一個電子",

    // widget string (assets/js/widgets-r3-3.js)
    "full curly arrow (double-barbed): a pair": "完整的彎箭嘴（雙倒鈎）：一對電子",

    // widget string (assets/js/widgets-r3-3.js)
    "one and one": "一個和一個",

    // widget string (assets/js/widgets-r3-3.js)
    "two and none": "兩個和零個",

    // widget string (assets/js/widgets-r3-3.js)
    "A covalent bond is a shared pair of electrons. Here it is the bond in {name}.": "共價鍵是一個共用電子對。這裏是 {name} 中的鍵。",

    // widget string (assets/js/widgets-r3-3.js)
    "Homolytic fission: the bond breaks evenly. Each atom takes back one electron of the pair. Each fishhook arrow shows one electron moving.": "均裂：鍵均等地斷開。每個原子取回電子對中的一個電子。每支魚鈎箭嘴表示一個電子在移動。",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission: one atom takes both electrons. The two atoms have the same electronegativity, so this only happens when something nearby makes the bond polar.": "異裂：一個原子取得兩個電子。這兩個原子的電負性相同，所以只有在附近有東西令鍵變得有極性時，才會發生這種情況。",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission: one atom takes both electrons. {x} is more electronegative ({e1}) than {y} ({e2}), so {x} takes the pair. The arrow starts at the bond and ends at that atom.": "異裂：一個原子取得兩個電子。{x} 的電負性 ({e1}) 比 {y} ({e2}) 大，所以 {x} 取得電子對。箭嘴從鍵出發，指向那個原子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Each fragment now has one unpaired electron. Two radicals form. They have no charge.": "每個碎片現在各有一個不成對電子，形成兩個自由基。它們不帶電荷。",

    // widget string (assets/js/widgets-r3-3.js)
    "One fragment has both electrons and becomes a negative ion. The other has lost its share and becomes a positive ion.": "其中一個碎片取得兩個電子，成為負離子；另一個失去了它所共用的份額，成為正離子。",

    // widget string (assets/js/widgets-r3-3.js)
    "Homolytic fission needs energy: ultraviolet (UV) light or heat. For a halogen molecule such as Cl₂ or Br₂, this is the initiation step of radical substitution (Reactivity 3.3).": "均裂需要能量：紫外線 (UV) 或熱。對於 Cl₂ 或 Br₂ 這類鹵素分子，這是自由基取代的起始步驟（Reactivity 3.3）。",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission forms ions. It is the kind of bond breaking you meet in Reactivity 3.4, with nucleophiles and electrophiles.": "異裂形成離子。這是你在 Reactivity 3.4 會遇到的斷鍵方式，涉及親核試劑和親電試劑。",

    // widget string (assets/js/widgets-r3-3.js)
    "(UV light or heat)": "（紫外線或加熱）",

    // widget string (assets/js/widgets-r3-3.js)
    "Step {n}.": "第 {n} 步。",

    // widget string (assets/js/widgets-r3-3.js)
    "No radicals on the left, two on the right. UV light breaks the {x}–{x} bond homolytically.": "左邊沒有自由基，右邊有兩個。紫外線使 {x}–{x} 鍵均裂。",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The halogen radical takes an H atom and leaves an alkyl radical.": "一個自由基進，一個自由基出。鹵素自由基取走一個 H 原子，留下烷基自由基。",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The alkyl radical takes a halogen atom and makes a new halogen radical.": "一個自由基進，一個自由基出。烷基自由基取走一個鹵素原子，生成新的鹵素自由基。",

    // widget string (assets/js/widgets-r3-3.js)
    "Two radicals combine. No radicals are left, so this chain stops.": "兩個自由基結合，沒有自由基剩下，所以這條鏈停止。",

    // widget string (assets/js/widgets-r3-3.js)
    "Two alkyl radicals combine and make a larger alkane. No radicals are left.": "兩個烷基自由基結合，生成較大的烷烴，沒有自由基剩下。",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The product molecule is attacked again: this leads to further substitution.": "一個自由基進，一個自由基出。生成物分子再被攻擊：這導致進一步取代。",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. A disubstituted product forms.": "一個自由基進，一個自由基出。生成二取代生成物。",

    // widget string (assets/js/widgets-r3-3.js)
    "Counting radicals makes this look like propagation, but it does not happen. The halogen radical takes an H atom (forming {hx}); H• radicals are not formed in this mechanism.": "數自由基會令這個步驟看似傳播，但它並不會發生。鹵素自由基取走一個 H 原子（生成 {hx}）；這個機理不會形成 H• 自由基。",

    // widget string (assets/js/widgets-r3-3.js)
    "This is heterolytic fission: it makes ions, not radicals. UV light breaks the halogen bond homolytically.": "這是異裂：它產生離子，而不是自由基。紫外線令鹵素的鍵均裂。",

    // widget string (assets/js/widgets-r3-3.js)
    "the main monosubstituted product": "主要的單取代生成物",

    // widget string (assets/js/widgets-r3-3.js)
    "formed in the first propagation step": "在第一個傳播步驟中生成",

    // widget string (assets/js/widgets-r3-3.js)
    "further substitution of the product": "生成物的進一步取代",

    // widget string (assets/js/widgets-r3-3.js)
    "two ethyl radicals combine in a termination step": "兩個乙基自由基在終止步驟中結合",

    // widget string (assets/js/widgets-r3-3.js)
    "would need H• radicals, which are not formed": "需要 H• 自由基，但它們不會形成",

    // widget string (assets/js/widgets-r3-3.js)
    "no ions form: every step makes or uses radicals": "不形成離子：每個步驟都產生或用掉自由基",

    // widget string (assets/js/widgets-r3-3.js)
    "more further substitution": "更多的進一步取代",

    // widget string (assets/js/widgets-r3-3.js)
    "every H substituted": "每個 H 都被取代",

    // widget string (assets/js/widgets-r3-3.js)
    "two methyl radicals combine in a termination step": "兩個甲基自由基在終止步驟中結合",

    // widget string (assets/js/widgets-r3-3.js)
    "not a step in this mechanism": "不是這個機理中的步驟",

    // widget string (assets/js/widgets-r3-3.js)
    "Reaction": "反應",

    // widget string (assets/js/widgets-r3-3.js)
    "methane + chlorine": "甲烷 + 氯",

    // widget string (assets/js/widgets-r3-3.js)
    "methane + bromine": "甲烷 + 溴",

    // widget string (assets/js/widgets-r3-3.js)
    "ethane + chlorine": "乙烷 + 氯",

    // widget string (assets/js/widgets-r3-3.js)
    "Task": "任務",

    // widget string (assets/js/widgets-r3-3.js)
    "1. Classify the steps": "1. 為步驟分類",

    // widget string (assets/js/widgets-r3-3.js)
    "2. Find the chain carriers": "2. 找出鏈載體",

    // widget string (assets/js/widgets-r3-3.js)
    "3. Which products can form?": "3. 可以形成哪些生成物？",

    // widget string (assets/js/widgets-r3-3.js)
    "Radicals in → out": "自由基：進 → 出",

    // widget string (assets/js/widgets-r3-3.js)
    "Overall reaction:": "總反應：",

    // widget string (assets/js/widgets-r3-3.js)
    "(UV light)": "（紫外線）",

    // widget string (assets/js/widgets-r3-3.js)
    "Step {n} of {m}. What kind of step is this?": "第 {n} 步，共 {m} 步。這是哪一類步驟？",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct: {k}.": "正確：{k}。",

    // widget string (assets/js/widgets-r3-3.js)
    "This step does happen. Count the radicals on each side.": "這個步驟確實會發生。數一數兩邊的自由基。",

    // widget string (assets/js/widgets-r3-3.js)
    "Look closely at the products. Is every species one that this mechanism really makes?": "仔細看生成物。每個物種都是這個機理真正會生成的嗎？",

    // widget string (assets/js/widgets-r3-3.js)
    "Count the radicals: initiation makes radicals from none, propagation uses one and makes one, termination uses two and leaves none.": "數一數自由基：起始步驟由零個自由基生成自由基，傳播步驟用掉一個並生成一個，終止步驟用掉兩個，並且不留下任何自由基。",

    // widget string (assets/js/widgets-r3-3.js)
    "These are the two propagation steps. A chain carrier is a radical that is used up in one step and made again in the other. Select every chain carrier, then press Check.": "這是兩個傳播步驟。鏈載體是在一個步驟中用掉、又在另一個步驟中再生成的自由基。選出每一個鏈載體，然後按「檢查」。",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct. {a} is used in the first step and made again in the second. {b} is made in the first step and used in the second. Each turn of the cycle makes one {p} and one {hx}, and gives back the {a} that started it, so one radical can go round thousands of times.": "正確。{a} 在第一步用掉，並在第二步再生成。{b} 在第一步生成，並在第二步用掉。循環每轉一圈，生成一個 {p} 和一個 {hx}，並交還開始時的 {a}，所以一個自由基可以循環數以千計次。",

    // widget string (assets/js/widgets-r3-3.js)
    "{s} is not a radical, so it cannot carry the chain. Chain carriers have an unpaired electron (a dot).": "{s} 不是自由基，所以不能傳遞鏈。鏈載體有不成對電子（一個點）。",

    // widget string (assets/js/widgets-r3-3.js)
    "You have found one. There are two radicals in these steps, and each one is used up in one step and made in the other.": "你找到了一個。這些步驟中有兩個自由基，每一個都在一個步驟中用掉，在另一個步驟中生成。",

    // widget string (assets/js/widgets-r3-3.js)
    "The propagation cycle: the halogen radical reacts with the alkane to give the alkyl radical and the hydrogen halide; the alkyl radical reacts with the halogen to give the product and a new halogen radical, which starts the cycle again.": "傳播循環：鹵素自由基與烷烴反應，生成烷基自由基和鹵化氫；烷基自由基與鹵素反應，生成生成物和新的鹵素自由基，新的鹵素自由基再開始循環。",

    // widget string (assets/js/widgets-r3-3.js)
    "A mixture of {rh} and {x2} is exposed to UV light. Select every substance that can be found in the mixture afterwards (apart from unreacted {rh} and {x2}), then press Check.": "把 {rh} 和 {x2} 的混合物置於紫外線下。選出之後可以在混合物中找到的每一種物質（未反應的 {rh} 和 {x2} 除外），然後按「檢查」。",

    // widget string (assets/js/widgets-r3-3.js)
    "can form": "可以形成",

    // widget string (assets/js/widgets-r3-3.js)
    "cannot form": "不能形成",

    // widget string (assets/js/widgets-r3-3.js)
    "{n} of your choices need another look. Here is the full list:": "你的選擇中有 {n} 個需要再看看。以下是完整的列表：",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct. Radical substitution gives a mixture:": "正確。自由基取代會得到混合物：",

    // widget string (assets/js/widgets-r3-3.js)
    "The mixture forms because the products can be attacked again (further substitution) and because any two radicals can combine in termination.": "混合物的形成，是因為生成物可以再被攻擊（進一步取代），也因為任何兩個自由基都可以在終止步驟中結合。",

  }
});
