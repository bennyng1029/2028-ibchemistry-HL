/* r3-3 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-3', {
  questions: {

    // ── r3-3-q001 · mcq · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q001": {
      // EN: <p>Which species is a radical?</p>
      stem: "<p>哪一個物種是自由基？</p>",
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
      solution: "<p>自由基有不成對電子。氯原子有 7 個價電子，是奇數，所以有一個電子不成對：<span class=\"chem\">Cl•</span>。</p>",
      misconception: {
        // EN (option A): The chloride ion has a charge, but it has 8 valence electrons in four pairs. A charge does not make a radical.
        "0": "氯離子帶電荷，但它有 8 個價電子，組成四對。電荷不會令物種成為自由基。",
        // EN (option B): In Cl<sub>2</sub> all 14 valence electrons are paired: one bonding pair and six lone pairs.
        "1": "在 Cl<sub>2</sub> 中，全部 14 個價電子都成對：一個鍵合電子對和六個孤電子對。",
        // EN (option D): HCl has 8 valence electrons, all in pairs. It is a stable molecule, not a radical.
        "3": "HCl 有 8 個價電子，全部成對。它是穩定的分子，不是自由基。",
      },
    },

    // ── r3-3-q002 · mcq · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q002": {
      // EN: <p>Which statement describes every radical?</p>
      stem: "<p>哪項陳述描述每一個自由基？</p>",
      options: [
        // EN: It has an unpaired electron.
        "它有一個不成對電子。",
        // EN: It has a positive or a negative charge.
        "它帶正電荷或負電荷。",
        // EN: It contains a halogen atom.
        "它含有鹵素原子。",
        // EN: It has at least one lone pair of electrons.
        "它至少有一個孤電子對。",
      ],
      // EN: <p>A radical is a molecular entity with an unpaired electron. That is the whole definition. It is why radicals are so reactive.</p>
      solution: "<p>自由基是有不成對電子的分子實體。這就是完整的定義，也是自由基如此活潑的原因。</p>",
      misconception: {
        // EN (option B): Charge is what defines an ion. Most radicals, such as Cl• and •CH<sub>3</sub>, have no charge.
        "1": "電荷是離子的定義特徵。大多數自由基，例如 Cl• 和 •CH<sub>3</sub>，都不帶電荷。",
        // EN (option C): Halogen radicals are common examples, but •CH<sub>3</sub> and •OH are radicals with no halogen.
        "2": "鹵素自由基是常見的例子，但 •CH<sub>3</sub> 和 •OH 是不含鹵素的自由基。",
        // EN (option D): A lone pair is a pair of electrons. The methyl radical has no lone pair at all; what it has is one unpaired electron.
        "3": "孤電子對是一對電子。甲基自由基完全沒有孤電子對，它有的是一個不成對電子。",
      },
    },

    // ── r3-3-q003 · numeric · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q003": {
      // EN: <p>How many valence electrons are there in the methyl radical, <span class="chem">•CH3</span>?</p>
      stem: "<p>甲基自由基 <span class=\"chem\">•CH3</span> 有多少個價電子？</p>",
      hints: [
        // EN: Carbon is in group 14 and hydrogen has one electron.
        "碳在第 14 族，氫有一個電子。",
        // EN: Add 4 for carbon and 1 for each hydrogen atom.
        "碳加 4，每個氫原子加 1。",
      ],
      // EN: <div class="worked__math">4 + 3 × 1 = 7</div><p>Seven is odd, so one electron is unpaired. It is on the carbon atom, which is why the dot is written next to C.</p>
      solution: "<div class=\"worked__math\">4 + 3 × 1 = 7</div><p>7 是奇數，所以有一個電子不成對。它在碳原子上，所以點寫在 C 旁。</p>",
    },

    // ── r3-3-q004 · multi · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q004": {
      // EN: <p>Select <strong>all</strong> the radicals.</p>
      stem: "<p>選出<strong>所有</strong>自由基。</p>",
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
      solution: "<p>數價電子：•CH<sub>3</sub> 7 個，Br• 7 個，•OH 7 個，NO 5 + 6 = 11 個。全部都是奇數，所以每個都有不成對電子。NO 是自由基，即使它的化學式通常不寫點。CH<sub>4</sub> (8) 和 OH<sup>−</sup> (8) 不是自由基。</p>",
      misconception: {
        // EN (option B): Methane has 8 valence electrons in four bonding pairs. Nothing is unpaired.
        "1": "甲烷有 8 個價電子，組成四個鍵合電子對。沒有不成對電子。",
        // EN (option D): The hydroxide ion has 6 + 1 + 1 = 8 valence electrons, all paired. It is an ion, not a radical.
        "3": "氫氧離子有 6 + 1 + 1 = 8 個價電子，全部成對。它是離子，不是自由基。",
      },
    },

    // ── r3-3-q005 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q005": {
      // EN: <p>What forms when a bromine molecule undergoes homolytic fission?</p>
      stem: "<p>溴分子進行均裂時，會形成甚麼？</p>",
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
      solution: "<p>在均裂中，每個原子取得兩個鍵合電子中的一個：<span class=\"chem\">Br2 -> 2Br•</span>。形成兩個自由基。</p>",
      misconception: {
        // EN (option A): That is heterolytic fission: one atom takes both bonding electrons, so ions form.
        "0": "這是異裂：一個原子取得兩個鍵合電子，所以形成離子。",
        // EN (option B): Two negative ions would need two extra electrons from somewhere. Breaking a bond does not create electrons.
        "1": "兩個負離子需要從別處多取得兩個電子。斷鍵不會產生電子。",
        // EN (option C): Removing an electron is ionization, not breaking the Br–Br bond.
        "2": "移走一個電子是電離，不是斷開 Br–Br 鍵。",
      },
    },

    // ── r3-3-q006 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q006": {
      // EN: <p>Which condition is needed to start the reaction between methane and chlorine?</p>
      stem: "<p>要引發甲烷與氯的反應，需要哪個條件？</p>",
      options: [
        // EN: darkness at room temperature
        "室溫下的黑暗環境",
        // EN: ultraviolet light
        "紫外線",
        // EN: a nickel catalyst
        "鎳催化劑",
        // EN: aqueous sodium hydroxide
        "氫氧化鈉水溶液",
      ],
      // EN: <p>UV light (or a high temperature) breaks Cl–Cl bonds homolytically and makes the chlorine radicals that start the chain.</p>
      solution: "<p>紫外線（或高溫）使 Cl–Cl 鍵均裂，產生引發鏈的氯自由基。</p>",
      misconception: {
        // EN (option A): In the dark at room temperature there is not enough energy to break Cl–Cl bonds, so no radicals form and nothing happens.
        "0": "在室溫的黑暗環境中，能量不足以斷開 Cl–Cl 鍵，所以不會形成自由基，也不會發生任何反應。",
        // EN (option C): A nickel catalyst is used to add hydrogen to alkenes (Reactivity 3.2). It does not make radicals here.
        "2": "鎳催化劑用於把氫加到烯烴上（Reactivity 3.2），在這裏不會產生自由基。",
        // EN (option D): Aqueous hydroxide ions react with halogenoalkanes, not with alkanes. Alkanes have no polar bond for OH<sup>−</sup> to attack.
        "3": "氫氧離子水溶液會與鹵烷反應，而不是與烷烴反應。烷烴沒有極性鍵供 OH<sup>−</sup> 攻擊。",
      },
    },

    // ── r3-3-q007 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q007": {
      // EN: <p>What does a fishhook (single-barbed) arrow show in a reaction diagram?</p>
      stem: "<p>在反應圖中，魚鈎箭嘴（單倒鈎箭嘴）表示甚麼？</p>",
      options: [
        // EN: the movement of a pair of electrons
        "一對電子的移動",
        // EN: the movement of one electron
        "一個電子的移動",
        // EN: the movement of a proton
        "一個質子的移動",
        // EN: the direction in which a molecule moves
        "分子移動的方向",
      ],
      // EN: <p>Half an arrowhead means one electron. Homolytic fission needs two fishhook arrows, one for each electron of the bonding pair.</p>
      solution: "<p>半個箭嘴表示一個電子。均裂需要兩支魚鈎箭嘴，分別代表鍵合電子對中的每一個電子。</p>",
      misconception: {
        // EN (option A): A pair of electrons is shown by a full curly arrow with a complete arrowhead. A fishhook has only half a head.
        "0": "一對電子用箭嘴完整的彎箭嘴表示。魚鈎箭嘴只有半個箭嘴。",
        // EN (option C): Curly arrows show electrons, never protons or atoms.
        "2": "彎箭嘴表示電子，而不是質子或原子。",
        // EN (option D): Curly arrows show electrons, not the motion of whole molecules.
        "3": "彎箭嘴表示電子，而不是整個分子的運動。",
      },
    },

    // ── r3-3-q008 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q008": {
      // EN: <p>Which type of step is <span class="chem">Cl• + Cl• -> Cl2</span>?</p>
      stem: "<p><span class=\"chem\">Cl• + Cl• -> Cl2</span> 屬於哪一類步驟？</p>",
      options: [
        // EN: initiation
        "起始",
        // EN: termination
        "終止",
        // EN: propagation
        "傳播",
        // EN: heterolytic fission
        "異裂",
      ],
      // EN: <p>Two radicals combine and no radical is left, so the chain stops: termination.</p>
      solution: "<p>兩個自由基結合，沒有自由基剩下，鏈因而停止：這是終止。</p>",
      misconception: {
        // EN (option A): Initiation makes radicals from a molecule. This step uses up two radicals.
        "0": "起始是由分子產生自由基。這個步驟是用掉兩個自由基。",
        // EN (option C): Propagation uses one radical and makes one. Here two radicals go in and none come out.
        "2": "傳播是用掉一個自由基，並生成一個。這裏有兩個自由基進入，沒有自由基出來。",
        // EN (option D): No bond breaks here. A bond forms when two radicals pair their electrons.
        "3": "這裏沒有鍵斷開。兩個自由基的電子配成對時，會形成一個鍵。",
      },
    },

    // ── r3-3-q009 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q009": {
      // EN: <p>Which equation is a propagation step in the reaction of methane with chlorine?</p>
      stem: "<p>哪一條方程式是甲烷與氯反應中的傳播步驟？</p>",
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
      solution: "<p>傳播步驟用掉一個自由基，並生成一個自由基。<span class=\"chem\">CH4 + Cl• -> •CH3 + HCl</span> 兩邊各有一個。</p>",
      misconception: {
        // EN (option A): No radicals go in and two come out: this is initiation.
        "0": "沒有自由基進入，卻有兩個自由基出來：這是起始。",
        // EN (option B): Two radicals go in and none come out: this is a termination step, even though it makes the product.
        "1": "有兩個自由基進入，沒有自由基出來：這是終止步驟，即使它生成了生成物。",
        // EN (option D): Two radicals combine and none are left: termination.
        "3": "兩個自由基結合，沒有自由基剩下：終止。",
      },
    },

    // ── r3-3-q010 · order · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q010": {
      // EN: <p>Put these events in the order they first happen when a mixture of methane and chlorine is put in sunlight.</p>
      stem: "<p>把甲烷和氯的混合物放在陽光下時，把下列事件按首次發生的次序排列。</p>",
      options: [
        // EN: Chlorine molecules absorb UV light.
        "氯分子吸收紫外線。",
        // EN: Cl–Cl bonds break homolytically, forming Cl• radicals.
        "Cl–Cl 鍵均裂，形成 Cl• 自由基。",
        // EN: A Cl• radical takes an H atom from CH<sub>4</sub>, forming HCl and •CH<sub>3</sub>.
        "Cl• 自由基從 CH<sub>4</sub> 取走一個 H 原子，形成 HCl 和 •CH<sub>3</sub>。",
        // EN: A •CH<sub>3</sub> radical takes a Cl atom from Cl<sub>2</sub>, forming CH<sub>3</sub>Cl and a new Cl•.
        "•CH<sub>3</sub> 自由基從 Cl<sub>2</sub> 取走一個 Cl 原子，形成 CH<sub>3</sub>Cl 和新的 Cl•。",
        // EN: Two radicals meet and combine, so the chain stops.
        "兩個自由基相遇並結合，所以鏈停止。",
      ],
      hints: [
        // EN: Energy must be absorbed before any bond breaks.
        "任何鍵斷開之前，必須先吸收能量。",
        // EN: Initiation, then the two propagation steps in turn, then termination.
        "先是起始，然後依次是兩個傳播步驟，最後是終止。",
      ],
      // EN: <p>Absorbing UV light gives the energy to break Cl–Cl (initiation). The two propagation steps then repeat many times. Termination comes last for each chain, when two radicals meet.</p>
      solution: "<p>吸收紫外線提供能量使 Cl–Cl 斷開（起始）。兩個傳播步驟然後重複許多次。每條鏈最後以終止步驟結束，即兩個自由基相遇時。</p>",
    },

    // ── r3-3-q011 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q011": {
      // EN: <p>What type of reaction happens between ethane and bromine in UV light?</p>
      stem: "<p>乙烷與溴在紫外線下發生哪一類反應？</p>",
      options: [
        // EN: electrophilic addition
        "親電加成",
        // EN: nucleophilic substitution
        "親核取代",
        // EN: radical substitution
        "自由基取代",
        // EN: radical addition
        "自由基加成",
      ],
      // EN: <p>A hydrogen atom of ethane is replaced (substituted) by a bromine atom, and the reaction goes by radicals: radical substitution. <span class="chem">C2H6 + Br2 -> C2H5Br + HBr</span>.</p>
      solution: "<p>乙烷的一個氫原子被一個溴原子取代（替換），而且反應是經由自由基進行：自由基取代。<span class=\"chem\">C2H6 + Br2 -> C2H5Br + HBr</span>。</p>",
      misconception: {
        // EN (option A): Addition needs a double bond to add across. Ethane is saturated.
        "0": "加成需要雙鍵讓分子加到上面。乙烷是飽和的。",
        // EN (option B): Nucleophilic substitution happens to halogenoalkanes, which have a polar C–X bond. Ethane has no such bond.
        "1": "親核取代發生在有極性 C–X 鍵的鹵烷上。乙烷沒有這種鍵。",
        // EN (option D): Nothing adds: an H atom is replaced by a Br atom, so it is substitution.
        "3": "沒有任何東西加上去：是一個 H 原子被一個 Br 原子取代，所以是取代。",
      },
    },

    // ── r3-3-q012 · short · foundation · SL · Reactivity 3.3.1 · 2 marks
    "r3-3-q012": {
      // EN: <p>State what is meant by a <strong>radical</strong>, and give the formula of one radical, with its dot.</p>
      stem: "<p>寫出<strong>自由基</strong>的意思，並寫出一個自由基的化學式，須附上點。</p>",
      hints: [
        // EN: What is special about the electrons of a radical?
        "自由基的電子有甚麼特別之處？",
      ],
      // EN: <p>A radical is a species (molecular entity) with an unpaired electron. Example: <span class="chem">Cl•</span> (or <span class="chem">•CH3</span>, <span class="chem">Br•</span>, <span class="chem">•OH</span>).</p>
      answer: "<p>自由基是有不成對電子的物種（分子實體）。例子：<span class=\"chem\">Cl•</span>（或 <span class=\"chem\">•CH3</span>、<span class=\"chem\">Br•</span>、<span class=\"chem\">•OH</span>）。</p>",
      markscheme: [
        // EN: Species / atom / molecule with an unpaired (single) electron. Do not accept "a charged species".
        "有不成對（單個）電子的物種／原子／分子。不接受「帶電荷的物種」。",
        // EN: Correct example with the dot shown, e.g. Cl• or •CH<sub>3</sub>.
        "正確的例子，並顯示點，例如 Cl• 或 •CH<sub>3</sub>。",
      ],
    },

    // ── r3-3-q013 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q013": {
      // EN: <p>In the first propagation step of the reaction between ethane and chlorine, a chlorine radical reacts with ethane. What is the inorganic product of this step?</p>
      stem: "<p>在乙烷與氯反應的第一個傳播步驟中，氯自由基與乙烷反應。這個步驟的無機生成物是甚麼？</p>",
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
      solution: "<p><span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span>。Cl• 取走一個 H 原子，生成 HCl，並留下乙基自由基。</p>",
      misconception: {
        // EN (option B): H<sub>2</sub> would need two H atoms to come off and pair up. The chlorine radical takes just one H atom.
        "1": "H<sub>2</sub> 需要兩個 H 原子脫落並配成對。氯自由基只取走一個 H 原子。",
        // EN (option C): No ions form in radical substitution: every step makes or uses radicals.
        "2": "自由基取代中不會形成離子：每個步驟都產生或用掉自由基。",
        // EN (option D): Hydrogen radicals are not formed. The chlorine radical bonds to the H atom it takes.
        "3": "氫自由基是不會形成的。氯自由基與它取走的 H 原子成鍵。",
      },
    },

    // ── r3-3-q014 · short · exam · SL · Reactivity 3.3.2 · 2 marks
    "r3-3-q014": {
      // EN: <p>Methane reacts with bromine to form bromomethane. Write an equation for the initiation step and state the condition needed.</p>
      stem: "<p>甲烷與溴反應，生成溴甲烷。寫出起始步驟的方程式，並指出所需的條件。</p>",
      hints: [
        // EN: Which bond is the weakest in the mixture?
        "混合物中哪個鍵最弱？",
        // EN: Each bromine atom keeps one electron.
        "每個溴原子保留一個電子。",
      ],
      // EN: <p><span class="chem">Br2 -> 2Br•</span>, in UV light (or at high temperature). The Br–Br bond breaks by homolytic fission.</p>
      answer: "<p><span class=\"chem\">Br2 -> 2Br•</span>，在紫外線下（或高溫下）。Br–Br 鍵以均裂方式斷開。</p>",
      markscheme: [
        // EN: Equation <span class="chem">Br2 -> 2Br•</span> with the dots shown.
        "方程式 <span class=\"chem\">Br2 -> 2Br•</span>，並顯示點。",
        // EN: UV light / ultraviolet light / sunlight (accept heat or high temperature).
        "紫外線／紫外光／陽光（接受加熱或高溫）。",
      ],
    },

    // ── r3-3-q015 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q015": {
      // EN: <p>Write equations for the <strong>two</strong> propagation steps in the formation of chloroethane from ethane and chlorine.</p>
      stem: "<p>寫出由乙烷和氯生成氯乙烷的<strong>兩個</strong>傳播步驟的方程式。</p>",
      hints: [
        // EN: In the first step the chlorine radical takes an H atom.
        "第一步，氯自由基取走一個 H 原子。",
        // EN: In the second step the ethyl radical takes a Cl atom from Cl<sub>2</sub>.
        "第二步，乙基自由基從 Cl<sub>2</sub> 取走一個 Cl 原子。",
      ],
      // EN: <p><span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span></p><p><span class="chem">•C2H5 + Cl2 -> C2H5Cl + Cl•</span></p>
      answer: "<p><span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span></p><p><span class=\"chem\">•C2H5 + Cl2 -> C2H5Cl + Cl•</span></p>",
      markscheme: [
        // EN: <span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span> (accept CH<sub>3</sub>CH<sub>2</sub>• or C<sub>2</sub>H<sub>5</sub>•).
        "<span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span>（接受 CH<sub>3</sub>CH<sub>2</sub>• 或 C<sub>2</sub>H<sub>5</sub>•）。",
        // EN: <span class="chem">•C2H5 + Cl2 -> C2H5Cl + Cl•</span>. Do not award a step that forms H•.
        "<span class=\"chem\">•C2H5 + Cl2 -> C2H5Cl + Cl•</span>。不要給予生成 H• 的步驟分數。",
      ],
    },

    // ── r3-3-q016 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q016": {
      // EN: <p>Write equations for <strong>two different</strong> termination steps in the reaction between methane and bromine.</p>
      stem: "<p>寫出甲烷與溴反應中<strong>兩個不同</strong>的終止步驟的方程式。</p>",
      hints: [
        // EN: Which radicals are present in the mixture?
        "混合物中有哪些自由基？",
        // EN: In termination, any two radicals combine.
        "在終止步驟中，任何兩個自由基結合。",
      ],
      // EN: <p>Any two of: <span class="chem">Br• + Br• -> Br2</span>; <span class="chem">•CH3 + Br• -> CH3Br</span>; <span class="chem">•CH3 + •CH3 -> C2H6</span>.</p>
      answer: "<p>以下任何兩個：<span class=\"chem\">Br• + Br• -> Br2</span>；<span class=\"chem\">•CH3 + Br• -> CH3Br</span>；<span class=\"chem\">•CH3 + •CH3 -> C2H6</span>。</p>",
      markscheme: [
        // EN: First correct termination step: two radicals on the left, no radical on the right.
        "第一個正確的終止步驟：左邊有兩個自由基，右邊沒有自由基。",
        // EN: Second, different, correct termination step.
        "第二個不同而正確的終止步驟。",
      ],
    },

    // ── r3-3-q017 · multi · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q017": {
      // EN: <p>A mixture of methane and chlorine is exposed to UV light. Select <strong>all</strong> the substances that can be present afterwards, other than unreacted methane and chlorine.</p>
      stem: "<p>甲烷和氯的混合物暴露於紫外線下。選出之後可能存在的<strong>所有</strong>物質（未反應的甲烷和氯除外）。</p>",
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
      solution: "<p>HCl 在每個第一傳播步驟中形成。CH<sub>2</sub>Cl<sub>2</sub> 和 CCl<sub>4</sub> 來自生成物的進一步取代。C<sub>2</sub>H<sub>6</sub> 來自終止步驟 <span class=\"chem\">•CH3 + •CH3 -> C2H6</span>。</p>",
      misconception: {
        // EN (option C): Hydrogen would need H• radicals, which are not formed: the chlorine radical always takes an H atom to make HCl.
        "2": "氫需要 H• 自由基，而它們是不會形成的：氯自由基總是取走一個 H 原子，生成 HCl。",
        // EN (option F): No ions form in radical substitution. CH<sub>3</sub>• is a radical; CH<sub>3</sub><sup>+</sup> is an ion with only 6 valence electrons.
        "5": "自由基取代中不會形成離子。CH<sub>3</sub>• 是自由基；CH<sub>3</sub><sup>+</sup> 是離子，只有 6 個價電子。",
      },
    },

    // ── r3-3-q018 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q018": {
      // EN: <p>A small amount of ethane is found after methane reacts with chlorine in UV light. How does it form?</p>
      stem: "<p>甲烷在紫外線下與氯反應後，發現有少量乙烷。它是怎樣形成的？</p>",
      options: [
        // EN: Two methane molecules join in a propagation step.
        "兩個甲烷分子在傳播步驟中結合。",
        // EN: A chlorine radical removes a carbon atom from methane.
        "氯自由基從甲烷取走一個碳原子。",
        // EN: C–H bonds break heterolytically and the ions then combine.
        "C–H 鍵異裂，然後離子結合。",
        // EN: Two methyl radicals combine in a termination step.
        "兩個甲基自由基在終止步驟中結合。",
      ],
      // EN: <p><span class="chem">•CH3 + •CH3 -> C2H6</span>. The two unpaired electrons pair up to form a C–C bond. This termination step is one reason the reaction gives a mixture of products.</p>
      solution: "<p><span class=\"chem\">•CH3 + •CH3 -> C2H6</span>。兩個不成對電子配成對，形成 C–C 鍵。這個終止步驟是反應得到混合物的原因之一。</p>",
      misconception: {
        // EN (option A): Propagation steps use one radical and make one; two stable methane molecules do not react with each other.
        "0": "傳播步驟用掉一個自由基，並生成一個；兩個穩定的甲烷分子不會互相反應。",
        // EN (option B): Chlorine radicals remove H atoms, not C atoms. No C–C bond is made in propagation.
        "1": "氯自由基取走的是 H 原子，不是 C 原子。傳播中不會形成 C–C 鍵。",
        // EN (option C): UV light breaks Cl–Cl homolytically. No ions form in this mechanism.
        "2": "紫外線使 Cl–Cl 均裂。這個機理中不形成離子。",
      },
    },

    // ── r3-3-q019 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q019": {
      // EN: <p>Calculate ΔH, in <span class="unit">kJ mol-1</span>, for the propagation step <span class="chem">CH4 + Cl• -> •CH3 + HCl</span>. Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): C–H 414, H–Cl 431.</p>
      stem: "<p>計算傳播步驟 <span class=\"chem\">CH4 + Cl• -> •CH3 + HCl</span> 的 ΔH，單位為 <span class=\"unit\">kJ mol-1</span>。使用以下鍵焓（單位為 <span class=\"unit\">kJ mol-1</span>）：C–H 414、H–Cl 431。</p>",
      hints: [
        // EN: Only one bond breaks and only one bond forms in this step.
        "這個步驟只有一個鍵斷開，也只有一個鍵形成。",
        // EN: ΔH = bonds broken − bonds formed.
        "ΔH = 斷開的鍵 − 形成的鍵。",
      ],
      // EN: <div class="worked__math">bond broken: C–H, 414</div><div class="worked__math">bond formed: H–Cl, 431</div><div class="worked__math">ΔH = 414 − 431 = −17 <span class="unit">kJ mol-1</span></div>
      solution: "<div class=\"worked__math\">斷開的鍵：C–H，414</div><div class=\"worked__math\">形成的鍵：H–Cl，431</div><div class=\"worked__math\">ΔH = 414 − 431 = −17 <span class=\"unit\">kJ mol-1</span></div>",
    },

    // ── r3-3-q020 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q020": {
      // EN: <p>Calculate ΔH, in <span class="unit">kJ mol-1</span>, for the propagation step <span class="chem">•CH3 + Br2 -> CH3Br + Br•</span>. Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): Br–Br 193, C–Br 285.</p>
      stem: "<p>計算傳播步驟 <span class=\"chem\">•CH3 + Br2 -> CH3Br + Br•</span> 的 ΔH，單位為 <span class=\"unit\">kJ mol-1</span>。使用以下鍵焓（單位為 <span class=\"unit\">kJ mol-1</span>）：Br–Br 193、C–Br 285。</p>",
      hints: [
        // EN: Which bond breaks? Which bond forms?
        "哪個鍵斷開？哪個鍵形成？",
        // EN: ΔH = 193 − 285.
        "ΔH = 193 − 285。",
      ],
      // EN: <div class="worked__math">bond broken: Br–Br, 193</div><div class="worked__math">bond formed: C–Br, 285</div><div class="worked__math">ΔH = 193 − 285 = −92 <span class="unit">kJ mol-1</span></div>
      solution: "<div class=\"worked__math\">斷開的鍵：Br–Br，193</div><div class=\"worked__math\">形成的鍵：C–Br，285</div><div class=\"worked__math\">ΔH = 193 − 285 = −92 <span class=\"unit\">kJ mol-1</span></div>",
    },

    // ── r3-3-q021 · mcq · exam · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q021": {
      // EN: <p>Which statement describes homolytic fission?</p>
      stem: "<p>哪項陳述描述均裂？</p>",
      options: [
        // EN: A covalent bond breaks and one atom takes both bonding electrons, forming ions.
        "共價鍵斷裂，一個原子取得兩個鍵合電子，形成離子。",
        // EN: Two radicals combine to form a covalent bond.
        "兩個自由基結合，形成共價鍵。",
        // EN: A covalent bond breaks and each atom takes one of the bonding electrons, forming radicals.
        "共價鍵斷裂，每個原子各取得一個鍵合電子，形成自由基。",
        // EN: An ionic bond breaks when a solid dissolves in water.
        "固體溶於水時，離子鍵斷裂。",
      ],
      // EN: <p>"Homo" means the same: the two fragments get the same share, one electron each, so both become radicals.</p>
      solution: "<p>「均」解作相同：兩個碎片分得相同的份額，各得一個電子，所以兩者都成為自由基。</p>",
      misconception: {
        // EN (option A): That is heterolytic fission, the other way a bond can break (Reactivity 3.4).
        "0": "這是異裂，即鍵斷裂的另一種方式（Reactivity 3.4）。",
        // EN (option B): That is bond formation (a termination step), the reverse of homolytic fission.
        "1": "這是成鍵（終止步驟），是均裂的逆過程。",
        // EN (option D): Fission here means breaking a covalent bond, not separating ions in a lattice.
        "3": "這裏的裂是指共價鍵斷開，而不是使晶格中的離子分開。",
      },
    },

    // ── r3-3-q022 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q022": {
      // EN: <p>Which equation does <strong>not</strong> describe a step in the reaction of methane with chlorine in UV light?</p>
      stem: "<p>哪一條方程式<strong>沒有</strong>描述甲烷在紫外線下與氯反應中的一個步驟？</p>",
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
      solution: "<p><span class=\"chem\">CH4 + Cl• -> CH3Cl + H•</span> 兩邊各有一個自由基，所以看似傳播，但氫自由基是不會形成的。Cl• 取走一個 H 原子，並生成 HCl。</p>",
      misconception: {
        // EN (option A): This is the initiation step: UV light breaks Cl–Cl homolytically.
        "0": "這是起始步驟：紫外線使 Cl–Cl 均裂。",
        // EN (option C): This is the second propagation step, which makes the product and regenerates Cl•.
        "2": "這是第二個傳播步驟，生成生成物並再生成 Cl•。",
        // EN (option D): This is a real propagation step. It leads to further substitution, giving CH<sub>2</sub>Cl<sub>2</sub>.
        "3": "這是真正的傳播步驟，導致進一步取代，生成 CH<sub>2</sub>Cl<sub>2</sub>。",
      },
    },

    // ── r3-3-q023 · order · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q023": {
      // EN: <p>Dichloromethane, <span class="chem">CH2Cl2</span>, can form when methane reacts with chlorine in UV light. Put these steps in the order in which they happen to make one molecule of <span class="chem">CH2Cl2</span>.</p>
      stem: "<p>甲烷在紫外線下與氯反應時，可以形成二氯甲烷 <span class=\"chem\">CH2Cl2</span>。把以下步驟按生成一個 <span class=\"chem\">CH2Cl2</span> 分子時發生的次序排列。</p>",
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
        "必須先生成氯甲烷，然後它再被攻擊。",
        // EN: Each time, a Cl• first takes an H atom, then the carbon radical takes a Cl atom.
        "每一次都是 Cl• 先取走一個 H 原子，然後碳自由基取走一個 Cl 原子。",
      ],
      // EN: <p>Initiation; the two propagation steps that make CH<sub>3</sub>Cl; then the same pair of propagation steps acting on CH<sub>3</sub>Cl. This is further substitution.</p>
      solution: "<p>起始；生成 CH<sub>3</sub>Cl 的兩個傳播步驟；然後同一對傳播步驟作用於 CH<sub>3</sub>Cl。這就是進一步取代。</p>",
    },

    // ── r3-3-q024 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q024": {
      // EN: <p>Propane, <span class="chem">CH3CH2CH3</span>, reacts with chlorine in UV light. How many different <strong>monochloro</strong> products, <span class="chem">C3H7Cl</span>, can form? (Count structural isomers.)</p>
      stem: "<p>丙烷 <span class=\"chem\">CH3CH2CH3</span> 在紫外線下與氯反應。可以形成多少種不同的<strong>一氯</strong>生成物 <span class=\"chem\">C3H7Cl</span>？（計算結構異構體。）</p>",
      hints: [
        // EN: A chlorine atom can replace an H atom on an end carbon or on the middle carbon.
        "氯原子可以取代末端碳或中間碳上的 H 原子。",
        // EN: The two end carbons are equivalent.
        "兩個末端碳是等價的。",
      ],
      // EN: <p>Replacing an H on either end carbon gives 1-chloropropane, <span class="chem">CH3CH2CH2Cl</span>. Replacing an H on the middle carbon gives 2-chloropropane, <span class="chem">CH3CHClCH3</span>. So there are 2.</p>
      solution: "<p>取代任一末端碳上的 H，得到 1-氯丙烷 <span class=\"chem\">CH3CH2CH2Cl</span>。取代中間碳上的 H，得到 2-氯丙烷 <span class=\"chem\">CH3CHClCH3</span>。所以共有 2 種。</p>",
    },

    // ── r3-3-q025 · mcq · exam · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q025": {
      // EN: <p>Which species has an unpaired electron?</p>
      stem: "<p>哪一個物種有不成對電子？</p>",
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
      solution: "<p><span class=\"chem\">NO2</span> 有 5 + 2 × 6 = 17 個價電子。總數是奇數，必有一個電子不成對，所以二氧化氮是自由基。</p>",
      misconception: {
        // EN (option A): CO<sub>2</sub> has 4 + 2 × 6 = 16 valence electrons, an even number, all paired.
        "0": "CO<sub>2</sub> 有 4 + 2 × 6 = 16 個價電子，是偶數，全部成對。",
        // EN (option B): The extra electron of the nitrite ion makes 18, an even number. Gaining an electron here pairs up the odd one.
        "1": "亞硝酸根離子多出的一個電子令總數成為 18，是偶數。在這裏，多得一個電子使原本那個奇數電子配成對。",
        // EN (option C): N<sub>2</sub> has 10 valence electrons: a triple bond and two lone pairs.
        "2": "N<sub>2</sub> 有 10 個價電子：一個三鍵和兩個孤電子對。",
      },
    },

    // ── r3-3-q026 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q026": {
      // EN: <p>Outline <strong>two</strong> reasons why the reaction of methane with chlorine in UV light produces a mixture of products.</p>
      stem: "<p>概述甲烷在紫外線下與氯反應會產生混合物的<strong>兩個</strong>原因。</p>",
      hints: [
        // EN: Can chloromethane react with chlorine radicals too?
        "氯甲烷也可以與氯自由基反應嗎？",
        // EN: What happens when two methyl radicals meet?
        "兩個甲基自由基相遇時會怎樣？",
      ],
      // EN: <p>The chloromethane formed still has C–H bonds, so chlorine radicals attack it too: further substitution gives CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>. Termination steps also make other products: two methyl radicals combine to form ethane.</p>
      answer: "<p>生成的氯甲烷仍有 C–H 鍵，所以氯自由基也會攻擊它：進一步取代生成 CH<sub>2</sub>Cl<sub>2</sub>、CHCl<sub>3</sub> 和 CCl<sub>4</sub>。終止步驟也會生成其他生成物：兩個甲基自由基結合，形成乙烷。</p>",
      markscheme: [
        // EN: Further (multiple) substitution: the product reacts with more Cl• / Cl<sub>2</sub>, giving CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> or CCl<sub>4</sub>.
        "進一步（多次）取代：生成物與更多 Cl•／Cl<sub>2</sub> 反應，生成 CH<sub>2</sub>Cl<sub>2</sub>、CHCl<sub>3</sub> 或 CCl<sub>4</sub>。",
        // EN: Termination steps between radicals give other products, e.g. <span class="chem">•CH3 + •CH3 -> C2H6</span>.
        "自由基之間的終止步驟生成其他生成物，例如 <span class=\"chem\">•CH3 + •CH3 -> C2H6</span>。",
      ],
    },

    // ── r3-3-q027 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q027": {
      // EN: <p>Why is the reaction between methane and chlorine described as a chain reaction?</p>
      stem: "<p>為何甲烷與氯的反應稱為鏈式反應？</p>",
      options: [
        // EN: The carbon atoms join into long chains.
        "碳原子連成長鏈。",
        // EN: Every step needs UV light.
        "每個步驟都需要紫外線。",
        // EN: The termination steps make new radicals.
        "終止步驟生成新的自由基。",
        // EN: Each propagation step makes a radical that can take part in the next propagation step.
        "每個傳播步驟生成的自由基，可以參與下一個傳播步驟。",
      ],
      // EN: <p>Cl• is used in the first propagation step and made again in the second, so one radical from initiation can go round the cycle thousands of times.</p>
      solution: "<p>Cl• 在第一個傳播步驟中用掉，並在第二個步驟中再生成，所以起始步驟產生的一個自由基可以循環數以千計次。</p>",
      misconception: {
        // EN (option A): The "chain" is a chain of steps, not a chain of carbon atoms. The main product, CH<sub>3</sub>Cl, has one carbon.
        "0": "這裏的「鏈」是步驟的鏈，不是碳原子的鏈。主要生成物 CH<sub>3</sub>Cl 只有一個碳。",
        // EN (option B): Only initiation needs UV light. After that, the propagation steps keep going without it.
        "1": "只有起始步驟需要紫外線。之後傳播步驟無需紫外線也會持續進行。",
        // EN (option C): Termination steps remove radicals; they make none.
        "2": "終止步驟是移走自由基，不會生成任何自由基。",
      },
    },

    // ── r3-3-q028 · numeric · challenge · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q028": {
      // EN: <p>2-methylbutane, <span class="chem">CH3CH(CH3)CH2CH3</span>, reacts with chlorine in UV light. How many different monochloro structural isomers, <span class="chem">C5H11Cl</span>, can form?</p>
      stem: "<p>2-甲基丁烷 <span class=\"chem\">CH3CH(CH3)CH2CH3</span> 在紫外線下與氯反應。可以形成多少種不同的一氯結構異構體 <span class=\"chem\">C5H11Cl</span>？</p>",
      hints: [
        // EN: Group the hydrogen atoms by the carbon they are on. Two of the CH<sub>3</sub> groups are equivalent.
        "按氫原子所連的碳把它們分組。其中兩個 CH<sub>3</sub> 是等價的。",
        // EN: Look at: the two CH<sub>3</sub> on C2, the H on C2, the CH<sub>2</sub>, and the CH<sub>3</sub> at the other end.
        "看看：C2 上的兩個 CH<sub>3</sub>、C2 上的 H、CH<sub>2</sub>，以及另一端的 CH<sub>3</sub>。",
      ],
      // EN: <p>Four kinds of H atom give four products:</p><ul><li>a CH<sub>3</sub> on C2 (both are the same): 1-chloro-2-methylbutane</li><li>the H on C2: 2-chloro-2-methylbutane</li><li>the CH<sub>2</sub>: 2-chloro-3-methylbutane</li><li>the CH<sub>3</sub> at the far end: 1-chloro-3-methylbutane</li></ul>
      solution: "<p>四種 H 原子給出四種生成物：</p><ul><li>C2 上的一個 CH<sub>3</sub>（兩個相同）：1-氯-2-甲基丁烷</li><li>C2 上的 H：2-氯-2-甲基丁烷</li><li>CH<sub>2</sub>：2-氯-3-甲基丁烷</li><li>遠端的 CH<sub>3</sub>：1-氯-3-甲基丁烷</li></ul>",
    },

    // ── r3-3-q029 · numeric · challenge · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q029": {
      // EN: <p>Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): C–H 414, Br–Br 193, H–Br 366, C–Br 285. Calculate ΔH for each propagation step in the bromination of methane, and hence ΔH, in <span class="unit">kJ mol-1</span>, for <span class="chem">CH4 + Br2 -> CH3Br + HBr</span>.</p>
      stem: "<p>使用以下鍵焓（單位為 <span class=\"unit\">kJ mol-1</span>）：C–H 414、Br–Br 193、H–Br 366、C–Br 285。計算甲烷溴化反應中每個傳播步驟的 ΔH，從而求出 <span class=\"chem\">CH4 + Br2 -> CH3Br + HBr</span> 的 ΔH，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Step 1: <span class="chem">CH4 + Br• -> •CH3 + HBr</span>. Step 2: <span class="chem">•CH3 + Br2 -> CH3Br + Br•</span>.
        "步驟 1：<span class=\"chem\">CH4 + Br• -> •CH3 + HBr</span>。步驟 2：<span class=\"chem\">•CH3 + Br2 -> CH3Br + Br•</span>。",
        // EN: Add the two ΔH values: the radicals cancel.
        "把兩個 ΔH 值相加：自由基互相約去。",
      ],
      // EN: <div class="worked__math">step 1: ΔH = 414 − 366 = +48 <span class="unit">kJ mol-1</span></div><div class="worked__math">step 2: ΔH = 193 − 285 = −92 <span class="unit">kJ mol-1</span></div><div class="worked__math">overall: ΔH = (+48) + (−92) = −44 <span class="unit">kJ mol-1</span></div><p>The first step is endothermic for bromine but exothermic for chlorine (−17 <span class="unit">kJ mol-1</span>), which helps explain why bromine reacts more slowly.</p>
      solution: "<div class=\"worked__math\">步驟 1：ΔH = 414 − 366 = +48 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">步驟 2：ΔH = 193 − 285 = −92 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">總計：ΔH = (+48) + (−92) = −44 <span class=\"unit\">kJ mol-1</span></div><p>對溴來說，第一個步驟是吸熱的，但對氯來說卻是放熱的 (−17 <span class=\"unit\">kJ mol-1</span>)，這有助解釋為何溴反應較慢。</p>",
    },

    // ── r3-3-q030 · numeric · challenge · SL · Reactivity 3.3.2 · 2 marks
    "r3-3-q030": {
      // EN: <p>The Cl–Cl bond enthalpy is 242 <span class="unit">kJ mol-1</span>. Calculate the <strong>longest</strong> wavelength of light, in nm, that has enough energy to break one Cl–Cl bond. Use <i>E</i> = <i>hc</i>/<i>λ</i>, <i>h</i> = 6.63 × 10<sup>−34</sup> J s, <i>c</i> = 3.00 × 10<sup>8</sup> m s<sup>−1</sup> and <i>N</i><sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>−1</sup>.</p>
      stem: "<p>Cl–Cl 鍵焓是 242 <span class=\"unit\">kJ mol-1</span>。計算有足夠能量斷開一個 Cl–Cl 鍵的光的<strong>最長</strong>波長，單位為 nm。使用 <i>E</i> = <i>hc</i>/<i>λ</i>、<i>h</i> = 6.63 × 10<sup>−34</sup> J s、<i>c</i> = 3.00 × 10<sup>8</sup> m s<sup>−1</sup> 和 <i>N</i><sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>−1</sup>。</p>",
      hints: [
        // EN: First find the energy needed for one bond: divide 242 000 J mol<sup>−1</sup> by N<sub>A</sub>.
        "先求斷開一個鍵所需的能量：把 242 000 J mol<sup>−1</sup> 除以 N<sub>A</sub>。",
        // EN: Then λ = hc / E, in metres. 1 nm = 10<sup>−9</sup> m.
        "然後 λ = hc / E，以米計。1 nm = 10<sup>−9</sup> m。",
      ],
      // EN: <div class="worked__math">E = 242 000 / 6.02 × 10<sup>23</sup> = 4.020 × 10<sup>−19</sup> J</div><div class="worked__math">λ = (6.63 × 10<sup>−34</sup> × 3.00 × 10<sup>8</sup>) / 4.020 × 10<sup>−19</sup> = 4.95 × 10<sup>−7</sup> m</div><div class="worked__math">λ = <b>495 nm</b></div><p>Light of shorter wavelength has more energy per photon. UV light (below about 400 nm) has more than enough, which is why it starts the reaction.</p>
      solution: "<div class=\"worked__math\">E = 242 000 / 6.02 × 10<sup>23</sup> = 4.020 × 10<sup>−19</sup> J</div><div class=\"worked__math\">λ = (6.63 × 10<sup>−34</sup> × 3.00 × 10<sup>8</sup>) / 4.020 × 10<sup>−19</sup> = 4.95 × 10<sup>−7</sup> m</div><div class=\"worked__math\">λ = <b>495 nm</b></div><p>波長較短的光，每個光子的能量較大。紫外線（低於約 400 nm）的能量綽綽有餘，所以它能引發這個反應。</p>",
    },

    // ── r3-3-q031 · short · challenge · SL · Reactivity 3.3.3 · 3 marks
    "r3-3-q031": {
      // EN: <p>2,2-dimethylpropane, <span class="chem">C(CH3)4</span>, gives only <strong>one</strong> monochloro product when it reacts with chlorine in UV light. Explain why, and write the two propagation steps for its formation.</p>
      stem: "<p>2,2-二甲基丙烷 <span class=\"chem\">C(CH3)4</span> 在紫外線下與氯反應，只會生成<strong>一種</strong>一氯生成物。解釋原因，並寫出生成該生成物的兩個傳播步驟。</p>",
      hints: [
        // EN: Draw the molecule. How many different kinds of H atom are there?
        "畫出分子。有多少種不同的 H 原子？",
        // EN: The propagation steps follow the same pattern as for methane.
        "傳播步驟的模式與甲烷相同。",
      ],
      // EN: <p>All twelve H atoms are equivalent: each is on one of four identical CH<sub>3</sub> groups joined to the same central carbon. So replacing any one of them gives the same product, <span class="chem">(CH3)3CCH2Cl</span>.</p><p><span class="chem">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span></p><p><span class="chem">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span></p>
      answer: "<p>全部十二個 H 原子都是等價的：每一個都在四個相同的 CH<sub>3</sub> 基之一上，而這四個基都連到同一個中心碳。所以取代其中任何一個，都得到同一個生成物 <span class=\"chem\">(CH3)3CCH2Cl</span>。</p><p><span class=\"chem\">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span></p><p><span class=\"chem\">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span></p>",
      markscheme: [
        // EN: All the hydrogen atoms are equivalent (all in identical CH<sub>3</sub> groups on the same carbon), so only one monosubstituted product is possible.
        "所有氫原子都是等價的（全部在連到同一個碳的相同 CH<sub>3</sub> 上），所以只可能有一種單取代生成物。",
        // EN: <span class="chem">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span> (or with C<sub>5</sub>H<sub>12</sub> and C<sub>5</sub>H<sub>11</sub>•).
        "<span class=\"chem\">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span>（或使用 C<sub>5</sub>H<sub>12</sub> 和 C<sub>5</sub>H<sub>11</sub>•）。",
        // EN: <span class="chem">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span> (or with C<sub>5</sub>H<sub>11</sub>• and C<sub>5</sub>H<sub>11</sub>Cl).
        "<span class=\"chem\">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span>（或使用 C<sub>5</sub>H<sub>11</sub>• 和 C<sub>5</sub>H<sub>11</sub>Cl）。",
      ],
    },

    // ── r3-3-q032 · mcq · challenge · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q032": {
      // EN: <p>A chemist wants to make mostly chloromethane, with little dichloromethane. Which change helps most?</p>
      stem: "<p>一位化學家想主要製得氯甲烷，並盡量減少二氯甲烷。哪項改變最有幫助？</p>",
      options: [
        // EN: Use a large excess of chlorine.
        "使用大過量的氯。",
        // EN: Carry out the reaction in the dark.
        "在黑暗中進行反應。",
        // EN: Use a large excess of methane.
        "使用大過量的甲烷。",
        // EN: Use bromine instead of chlorine.
        "用溴代替氯。",
      ],
      // EN: <p>With much more CH<sub>4</sub> than CH<sub>3</sub>Cl in the mixture, a Cl• radical is far more likely to collide with a methane molecule than with a chloromethane molecule, so little further substitution happens.</p>
      solution: "<p>混合物中的 CH<sub>4</sub> 遠多於 CH<sub>3</sub>Cl 時，Cl• 自由基碰到甲烷分子的機會遠高於碰到氯甲烷分子，所以進一步取代很少發生。</p>",
      misconception: {
        // EN (option A): Excess chlorine makes further substitution more likely, giving more CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>.
        "0": "過量的氯使進一步取代更有可能發生，生成更多 CH<sub>2</sub>Cl<sub>2</sub>、CHCl<sub>3</sub> 和 CCl<sub>4</sub>。",
        // EN (option B): In the dark no Cl• radicals form, so no reaction happens at all.
        "1": "在黑暗中不會形成 Cl• 自由基，所以完全不會發生反應。",
        // EN (option D): Bromine would give bromomethane, not chloromethane.
        "3": "溴會生成溴甲烷，而不是氯甲烷。",
      },
    },

    // ── r3-3-q033 · mcq · challenge · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q033": {
      // EN: <p>In a mixture of methane and chlorine, UV light breaks Cl–Cl bonds rather than C–H bonds. Bond enthalpies: Cl–Cl 242 <span class="unit">kJ mol-1</span>, C–H 414 <span class="unit">kJ mol-1</span>. Which explanation is correct?</p>
      stem: "<p>在甲烷和氯的混合物中，紫外線使 Cl–Cl 鍵斷裂，而不是 C–H 鍵。鍵焓：Cl–Cl 242 <span class=\"unit\">kJ mol-1</span>，C–H 414 <span class=\"unit\">kJ mol-1</span>。哪項解釋是正確的？</p>",
      options: [
        // EN: The Cl–Cl bond is polar, so it breaks more easily.
        "Cl–Cl 鍵是極性的，所以較容易斷開。",
        // EN: C–H bonds can only break heterolytically.
        "C–H 鍵只能異裂。",
        // EN: Chlorine molecules have unpaired electrons that absorb the light.
        "氯分子有不成對電子，能吸收光。",
        // EN: The Cl–Cl bond is weaker, so less energy is needed to break it.
        "Cl–Cl 鍵較弱，所以斷開它需要的能量較少。",
      ],
      // EN: <p>Breaking Cl–Cl needs 242 <span class="unit">kJ mol-1</span>, much less than the 414 <span class="unit">kJ mol-1</span> for C–H. So the energy from UV light breaks the weaker Cl–Cl bond and makes Cl• radicals.</p>
      solution: "<p>斷開 Cl–Cl 需要 242 <span class=\"unit\">kJ mol-1</span>，遠低於 C–H 的 414 <span class=\"unit\">kJ mol-1</span>。所以紫外線的能量使較弱的 Cl–Cl 鍵斷裂，生成 Cl• 自由基。</p>",
      misconception: {
        // EN (option A): Cl–Cl is a bond between identical atoms, so it is non-polar.
        "0": "Cl–Cl 是相同原子之間的鍵，所以是非極性的。",
        // EN (option B): C–H bonds can break homolytically. A chlorine radical breaks one in the first propagation step.
        "1": "C–H 鍵也可以均裂。氯自由基在第一個傳播步驟中就會斷開一個。",
        // EN (option C): All the electrons in Cl<sub>2</sub> are paired. The radicals only form after the bond breaks.
        "2": "Cl<sub>2</sub> 中所有電子都成對。自由基只在鍵斷開之後才形成。",
      },
    },

  }
});
