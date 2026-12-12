/* r3-4 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-4', {
  questions: {

    // ── r3-4-q001 · mcq · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q001": {
      // EN: <p>Which species can act as a nucleophile?</p>
      stem: "<p>哪一個物種可以作為親核試劑？</p>",
      options: [
        // EN: <span class="chem">H+</span>
        "<span class=\"chem\">H+</span>",
        // EN: <span class="chem">CH4</span>
        "<span class=\"chem\">CH4</span>",
        // EN: <span class="chem">NH3</span>
        "<span class=\"chem\">NH3</span>",
        // EN: <span class="chem">NO2+</span>
        "<span class=\"chem\">NO2+</span>",
      ],
      // EN: <p>A nucleophile donates a pair of electrons. Ammonia has a lone pair on nitrogen, so it is a nucleophile even though it is neutral.</p>
      solution: "<p>親核試劑給出一對電子。氨的氮原子上有孤電子對，所以即使它是中性的，也是親核試劑。</p>",
      misconception: {
        // EN (option A): H<sup>+</sup> has no electrons to donate. It can only accept a pair, so it is an electrophile.
        "0": "H<sup>+</sup> 沒有電子可以給出。它只能接受電子對，所以是親電試劑。",
        // EN (option B): Methane has no lone pair. All its electrons are in C–H bonds, so it cannot donate a pair.
        "1": "甲烷沒有孤電子對。它所有電子都在 C–H 鍵中，所以不能給出電子對。",
        // EN (option D): A positive ion attracts electrons. NO<sub>2</sub><sup>+</sup> is an electrophile.
        "3": "正離子會吸引電子。NO<sub>2</sub><sup>+</sup> 是親電試劑。",
      },
    },

    // ── r3-4-q002 · mcq · foundation · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q002": {
      // EN: <p>Which species is an electrophile?</p>
      stem: "<p>哪一個物種是親電試劑？</p>",
      options: [
        // EN: <span class="chem">H+</span>
        "<span class=\"chem\">H+</span>",
        // EN: <span class="chem">OH-</span>
        "<span class=\"chem\">OH-</span>",
        // EN: <span class="chem">H2O</span>
        "<span class=\"chem\">H2O</span>",
        // EN: <span class="chem">Cl-</span>
        "<span class=\"chem\">Cl-</span>",
      ],
      // EN: <p>An electrophile accepts a pair of electrons. H<sup>+</sup> has no electrons at all, so it can accept a pair to form a bond.</p>
      solution: "<p>親電試劑接受一對電子。H<sup>+</sup> 完全沒有電子，所以它可以接受一對電子來形成鍵。</p>",
      misconception: {
        // EN (option B): Hydroxide has lone pairs and a negative charge: it donates a pair. That makes it a nucleophile.
        "1": "氫氧離子有孤電子對和負電荷：它給出電子對，所以是親核試劑。",
        // EN (option C): Water has two lone pairs on oxygen. It acts as a nucleophile.
        "2": "水的氧原子上有兩對孤電子對。它的作用是親核試劑。",
        // EN (option D): Chloride has four lone pairs and a negative charge. It donates, so it is a nucleophile.
        "3": "氯離子有四對孤電子對和負電荷。它給出電子對，所以是親核試劑。",
      },
    },

    // ── r3-4-q003 · mcq · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q003": {
      // EN: <p>Which statement describes a nucleophile?</p>
      stem: "<p>哪一項陳述描述親核試劑？</p>",
      options: [
        // EN: It forms a new bond by donating a pair of electrons.
        "它藉着給出一對電子來形成新的鍵。",
        // EN: It forms a new bond by accepting a pair of electrons.
        "它藉着接受一對電子來形成新的鍵。",
        // EN: It donates a proton.
        "它給出質子。",
        // EN: It has an unpaired electron.
        "它有一個未成對電子。",
      ],
      // EN: <p>A nucleophile is an electron-pair donor: it forms a bond to its partner (the electrophile) by donating both bonding electrons.</p>
      solution: "<p>親核試劑是電子對給予體：它藉着給出兩個成鍵電子，與反應對象（親電試劑）形成鍵。</p>",
      misconception: {
        // EN (option B): Accepting a pair describes an electrophile.
        "1": "接受電子對描述的是親電試劑。",
        // EN (option C): A proton donor is a Brønsted–Lowry acid (Reactivity 3.1).
        "2": "質子給予體是布忍斯特－羅里酸 (Reactivity 3.1)。",
        // EN (option D): A species with an unpaired electron is a radical (Reactivity 3.3).
        "3": "有未成對電子的物種是自由基 (Reactivity 3.3)。",
      },
    },

    // ── r3-4-q004 · mcq · foundation · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q004": {
      // EN: <p>What happens in heterolytic fission of a covalent bond?</p>
      stem: "<p>共價鍵發生異裂時會怎樣？</p>",
      options: [
        // EN: Both bonding electrons go to one fragment, and ions form.
        "兩個成鍵電子都歸其中一個碎片，形成離子。",
        // EN: Each fragment takes one bonding electron, and radicals form.
        "每個碎片各取一個成鍵電子，形成自由基。",
        // EN: Two ions join to form a covalent bond.
        "兩個離子結合，形成共價鍵。",
        // EN: A pair of electrons is shared more equally.
        "一對電子被更均等地共用。",
      ],
      // EN: <p>"Hetero" means different: the two fragments end up different, one with both electrons (a negative ion) and one with none of them (a positive ion).</p>
      solution: "<p>「異」的意思是不同：兩個碎片最後並不相同，一個得到兩個電子（成為負離子），另一個一個電子也沒有（成為正離子）。</p>",
      misconception: {
        // EN (option B): That is homolytic fission (Reactivity 3.3).
        "1": "那是均裂 (Reactivity 3.3)。",
        // EN (option C): That describes bond formation, not fission (breaking).
        "2": "那描述的是鍵的形成，不是裂解（斷開）。",
        // EN (option D): Fission means the bond breaks. The pair is not shared any more.
        "3": "裂解的意思是鍵斷開。電子對不再被共用。",
      },
    },

    // ── r3-4-q005 · mcq · foundation · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q005": {
      // EN: <p>In a reaction mechanism, what does a full curly arrow (with a complete arrowhead) show?</p>
      stem: "<p>在反應機制中，完整的彎箭頭（有完整箭頭的）表示甚麼？</p>",
      options: [
        // EN: the movement of one electron
        "一個電子的移動",
        // EN: the movement of a pair of electrons
        "一對電子的移動",
        // EN: the movement of an atom
        "一個原子的移動",
        // EN: the direction of the reaction
        "反應的方向",
      ],
      // EN: <p>A full curly arrow shows a pair of electrons moving: from a lone pair, bond or negative charge to an atom or bond.</p>
      solution: "<p>完整的彎箭頭表示一對電子的移動：由孤電子對、鍵或負電荷，移向某個原子或鍵。</p>",
      misconception: {
        // EN (option A): One electron is shown by a fishhook arrow with half a head.
        "0": "一個電子用只有半個箭頭的魚鈎形箭頭表示。",
        // EN (option C): Curly arrows show electrons, not atoms. Atoms follow the electrons.
        "2": "彎箭頭表示的是電子，不是原子。原子跟隨電子移動。",
        // EN (option D): The reaction arrow (→) between reactants and products shows direction. Curly arrows show electron pairs.
        "3": "反應物和生成物之間的反應箭頭 (→) 表示方向。彎箭頭表示電子對。",
      },
    },

    // ── r3-4-q006 · mcq · foundation · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q006": {
      // EN: <p>What is the organic product when bromoethane is warmed with aqueous sodium hydroxide?</p>
      stem: "<p>溴乙烷與溫熱的氫氧化鈉水溶液反應，有機生成物是甚麼？</p>",
      options: [
        // EN: ethane
        "乙烷",
        // EN: ethanoic acid
        "乙酸",
        // EN: bromoethanol
        "溴乙醇",
        // EN: ethanol
        "乙醇",
      ],
      // EN: <p><span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>. The hydroxide ion substitutes the bromine, giving ethanol.</p>
      solution: "<p><span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>。氫氧離子取代了溴，生成乙醇。</p>",
      misconception: {
        // EN (option A): The bromine is replaced by the OH group of the nucleophile, not by a hydrogen atom.
        "0": "溴被親核試劑的 OH 基取代，而不是被氫原子取代。",
        // EN (option B): Ethanoic acid would need oxidation (Reactivity 3.2). Substitution only swaps Br for OH.
        "1": "乙酸需要氧化 (Reactivity 3.2)。取代反應只是把 Br 換成 OH。",
        // EN (option C): In substitution the Br leaves; it is not kept alongside the new OH group.
        "2": "在取代反應中，Br 會離去；它不會與新的 OH 基一同保留。",
      },
    },

    // ── r3-4-q007 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q007": {
      // EN: <p>What is the product when ethene reacts with bromine?</p>
      stem: "<p>乙烯與溴反應，生成物是甚麼？</p>",
      options: [
        // EN: bromoethane
        "溴乙烷",
        // EN: 1,1-dibromoethane
        "1,1-二溴乙烷",
        // EN: 1,2-dibromoethane
        "1,2-二溴乙烷",
        // EN: bromoethene
        "溴乙烯",
      ],
      // EN: <p><span class="chem">CH2=CH2 + Br2 -> CH2BrCH2Br</span>. One Br adds to each carbon: 1,2-dibromoethane.</p>
      solution: "<p><span class=\"chem\">CH2=CH2 + Br2 -> CH2BrCH2Br</span>。每個碳加上一個 Br：1,2-二溴乙烷。</p>",
      misconception: {
        // EN (option A): Bromoethane has only one Br. Br<sub>2</sub> adds two Br atoms, one to each carbon.
        "0": "溴乙烷只有一個 Br。Br<sub>2</sub> 加上兩個 Br 原子，每個碳一個。",
        // EN (option B): In addition, one atom adds to each carbon of the double bond, so the two Br atoms end up on different carbons.
        "1": "在加成反應中，一個原子加到雙鍵的每個碳上，所以兩個 Br 原子最後位於不同的碳上。",
        // EN (option D): Bromoethene still has a C=C. Addition removes the double bond.
        "3": "溴乙烯仍然有 C=C。加成反應會令雙鍵消失。",
      },
    },

    // ── r3-4-q008 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q008": {
      // EN: <p>Bromine water is shaken with cyclohexene. What colour change is seen?</p>
      stem: "<p>把溴水與環己烯一起搖動，會看到甚麼顏色變化？</p>",
      options: [
        // EN: orange to colourless
        "由橙色變成無色",
        // EN: colourless to orange
        "由無色變成橙色",
        // EN: orange to green
        "由橙色變成綠色",
        // EN: no change
        "沒有變化",
      ],
      // EN: <p>The bromine adds across the C=C bond and is used up, so the orange colour goes: orange to colourless.</p>
      solution: "<p>溴加到 C=C 鍵上而被用掉，所以橙色消失：由橙色變成無色。</p>",
      misconception: {
        // EN (option B): Bromine water starts orange. The colour disappears as the bromine is used up.
        "1": "溴水一開始是橙色。溴被用掉時，顏色就消失。",
        // EN (option C): Orange to green is the colour change of acidified dichromate when it oxidizes an alcohol.
        "2": "由橙色變成綠色，是酸化重鉻酸鹽氧化醇時的顏色變化。",
        // EN (option D): No change is what an alkane gives. Cyclohexene has a C=C bond, so it reacts.
        "3": "沒有變化是烷烴的結果。環己烯有 C=C 鍵，所以會反應。",
      },
    },

    // ── r3-4-q009 · multi · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q009": {
      // EN: <p>Select <strong>all</strong> the species that can act as nucleophiles.</p>
      stem: "<p>選出<strong>所有</strong>可以作為親核試劑的物種。</p>",
      options: [
        // EN: <span class="chem">OH-</span>
        "<span class=\"chem\">OH-</span>",
        // EN: <span class="chem">H2O</span>
        "<span class=\"chem\">H2O</span>",
        // EN: <span class="chem">CH4</span>
        "<span class=\"chem\">CH4</span>",
        // EN: <span class="chem">Cl-</span>
        "<span class=\"chem\">Cl-</span>",
        // EN: <span class="chem">H+</span>
        "<span class=\"chem\">H+</span>",
        // EN: <span class="chem">NH3</span>
        "<span class=\"chem\">NH3</span>",
      ],
      // EN: <p>OH<sup>−</sup>, H<sub>2</sub>O, Cl<sup>−</sup> and NH<sub>3</sub> each have at least one lone pair. Two are negative and two are neutral: both kinds can be nucleophiles.</p>
      solution: "<p>OH<sup>−</sup>、H<sub>2</sub>O、Cl<sup>−</sup> 和 NH<sub>3</sub> 都至少有一對孤電子對。兩個帶負電，兩個是中性：兩種都可以是親核試劑。</p>",
      misconception: {
        // EN (option C): Methane has no lone pair to donate.
        "2": "甲烷沒有可給出的孤電子對。",
        // EN (option E): H<sup>+</sup> has no electrons. It accepts a pair: an electrophile.
        "4": "H<sup>+</sup> 沒有電子。它接受電子對：是親電試劑。",
      },
    },

    // ── r3-4-q010 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q010": {
      // EN: <p>Which reagent and conditions convert ethene into ethanol?</p>
      stem: "<p>哪一種試劑和條件可以把乙烯轉變成乙醇？</p>",
      options: [
        // EN: steam with an acid catalyst, at high temperature and pressure
        "水蒸氣與酸催化劑，在高溫和高壓下",
        // EN: warm aqueous sodium hydroxide
        "溫熱的氫氧化鈉水溶液",
        // EN: hydrogen with a nickel catalyst
        "氫與鎳催化劑",
        // EN: chlorine in UV light
        "紫外光下的氯",
      ],
      // EN: <p><span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, with steam and an acid catalyst (such as phosphoric acid) at high temperature and pressure.</p>
      solution: "<p><span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>，用水蒸氣和酸催化劑（例如磷酸），在高溫和高壓下進行。</p>",
      misconception: {
        // EN (option B): Aqueous hydroxide turns a halogenoalkane into an alcohol. It does not add to an alkene.
        "1": "氫氧離子水溶液把鹵烷變成醇。它不會與烯烴加成。",
        // EN (option C): Hydrogen adds H to each carbon, giving ethane, not ethanol.
        "2": "氫會把 H 加到每個碳上，生成乙烷，而不是乙醇。",
        // EN (option D): Chlorine adds to ethene to give 1,2-dichloroethane; there is no O in the reagent.
        "3": "氯與乙烯加成，生成 1,2-二氯乙烷；試劑中沒有 O。",
      },
    },

    // ── r3-4-q011 · mcq · foundation · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q011": {
      // EN: <p>Iodomethane reacts with hydroxide ions: <span class="chem">CH3I + OH- -> CH3OH + I-</span>. What is the leaving group?</p>
      stem: "<p>碘甲烷與氫氧離子反應：<span class=\"chem\">CH3I + OH- -> CH3OH + I-</span>。離去基團是甚麼？</p>",
      options: [
        // EN: <span class="chem">OH-</span>
        "<span class=\"chem\">OH-</span>",
        // EN: <span class="chem">CH3+</span>
        "<span class=\"chem\">CH3+</span>",
        // EN: <span class="chem">I-</span>
        "<span class=\"chem\">I-</span>",
        // EN: <span class="chem">H+</span>
        "<span class=\"chem\">H+</span>",
      ],
      // EN: <p>The C–I bond breaks heterolytically and both electrons go with the iodine, which leaves as I<sup>−</sup>: the leaving group.</p>
      solution: "<p>C–I 鍵異裂，兩個電子都隨碘離去，碘成為 I<sup>−</sup> 離開：這就是離去基團。</p>",
      misconception: {
        // EN (option A): OH<sup>−</sup> is the nucleophile: it arrives and forms the new bond.
        "0": "OH<sup>−</sup> 是親核試劑：它前來並形成新的鍵。",
        // EN (option B): The carbon stays in the organic product. The leaving group is what is pushed off the carbon.
        "1": "碳留在有機生成物中。離去基團是從碳上被推開的部分。",
        // EN (option D): No H<sup>+</sup> is lost in this reaction.
        "3": "這個反應中沒有失去 H<sup>+</sup>。",
      },
    },

    // ── r3-4-q012 · short · foundation · SL · Reactivity 3.4.4 · 2 marks
    "r3-4-q012": {
      // EN: <p>State what is meant by an <strong>electrophile</strong>, and give one example.</p>
      stem: "<p>寫出（state）<strong>親電試劑</strong>的意思，並給出一個例子。</p>",
      hints: [
        // EN: It is the partner of a nucleophile.
        "它是親核試劑的反應對象。",
      ],
      // EN: <p>A reactant that forms a bond to its partner (the nucleophile) by accepting a pair of electrons: an electron-pair acceptor. Examples: H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, the δ+ H of HBr, Br<sub>2</sub> (polarized by an alkene).</p>
      answer: "<p>一種反應物，藉着接受一對電子，與它的反應對象（親核試劑）形成鍵：即電子對接受體。例子：H<sup>+</sup>、NO<sub>2</sub><sup>+</sup>、HBr 中 δ+ 的 H、Br<sub>2</sub>（被烯烴極化）。</p>",
      markscheme: [
        // EN: Electron-pair acceptor / accepts a pair of electrons to form a (covalent) bond.
        "電子對接受體 / 接受一對電子以形成（共價）鍵。",
        // EN: Correct example, e.g. H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, HBr, Br<sub>2</sub>, a halogenoalkane.
        "正確的例子，例如 H<sup>+</sup>、NO<sub>2</sub><sup>+</sup>、HBr、Br<sub>2</sub>、鹵烷。",
      ],
    },

    // ── r3-4-q013 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q013": {
      // EN: <p>Why are alkenes attacked by electrophiles?</p>
      stem: "<p>為甚麼烯烴會受到親電試劑進攻？</p>",
      options: [
        // EN: The carbon atoms of a C=C bond are δ+.
        "C=C 鍵的碳原子是 δ+。",
        // EN: The C=C double bond is a region of high electron density.
        "C=C 雙鍵是電子密度高的區域。",
        // EN: Alkenes have lone pairs on their carbon atoms.
        "烯烴的碳原子上有孤電子對。",
        // EN: The C=C bond is weaker than a C–C single bond.
        "C=C 鍵比 C–C 單鍵弱。",
      ],
      // EN: <p>A double bond puts two pairs of electrons between the same two carbon atoms. This electron-rich region attracts electrophiles, which accept a pair from it.</p>
      solution: "<p>雙鍵在同一對碳原子之間放了兩對電子。這個富電子區域吸引親電試劑，親電試劑從中接受一對電子。</p>",
      misconception: {
        // EN (option A): The two carbons of C=C have the same electronegativity, so the bond is not polar. It is electron-rich, not electron-poor.
        "0": "C=C 的兩個碳電負性相同，所以鍵沒有極性。它是富電子，而不是缺電子。",
        // EN (option C): Carbon in an alkene has no lone pairs. The electrons that attract electrophiles are the bonding pairs of the double bond.
        "2": "烯烴中的碳沒有孤電子對。吸引親電試劑的電子是雙鍵的成鍵電子對。",
        // EN (option D): A C=C bond is stronger than a C–C single bond (though less than twice as strong). Electron density, not weakness, attracts electrophiles.
        "3": "C=C 鍵比 C–C 單鍵強（但強度不到兩倍）。吸引親電試劑的是電子密度，不是鍵弱。",
      },
    },

    // ── r3-4-q014 · short · exam · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q014": {
      // EN: <p>1-chloropropane is warmed with aqueous sodium hydroxide. Write an ionic equation for the reaction and name the organic product.</p>
      stem: "<p>1-氯丙烷與溫熱的氫氧化鈉水溶液一起加熱。寫出（write）這個反應的離子方程式，並寫出有機生成物的名稱。</p>",
      hints: [
        // EN: The OH group takes the place of the Cl atom on the same carbon.
        "OH 基在同一個碳上取代 Cl 原子。",
      ],
      // EN: <p><span class="chem">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span></p><p>Propan-1-ol.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span></p><p>丙-1-醇。</p>",
      markscheme: [
        // EN: Correct equation: <span class="chem">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span> (accept with NaOH and NaCl).
        "正確的方程式：<span class=\"chem\">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span>（寫成含 NaOH 和 NaCl 的形式也接受）。",
        // EN: Propan-1-ol (accept 1-propanol).
        "丙-1-醇（接受 1-丙醇）。",
      ],
    },

    // ── r3-4-q015 · short · exam · SL · Reactivity 3.4.3 · 2 marks
    "r3-4-q015": {
      // EN: <p>Hydrogen chloride can undergo heterolytic fission. Write an equation for this and explain which atom keeps the bonding pair.</p>
      stem: "<p>氯化氫可以發生異裂。寫出這個過程的方程式，並解釋（explain）哪一個原子保留成鍵電子對。</p>",
      hints: [
        // EN: Use electronegativity values from the data booklet.
        "使用數據手冊中的電負性數值。",
      ],
      // EN: <p><span class="chem">HCl -> H+ + Cl-</span>. Chlorine (3.2) is more electronegative than hydrogen (2.2), so it attracts the bonding pair more strongly and keeps both electrons, becoming Cl<sup>−</sup>.</p>
      answer: "<p><span class=\"chem\">HCl -> H+ + Cl-</span>。氯 (3.2) 的電負性比氫 (2.2) 大，所以它對成鍵電子對的吸引力較強，保留兩個電子，成為 Cl<sup>−</sup>。</p>",
      markscheme: [
        // EN: Equation <span class="chem">HCl -> H+ + Cl-</span> with both charges.
        "方程式 <span class=\"chem\">HCl -> H+ + Cl-</span>，兩種電荷都要寫出。",
        // EN: Cl is more electronegative (attracts the bonding pair more), so it takes both electrons.
        "Cl 的電負性較大（對成鍵電子對的吸引力較強），所以它取得兩個電子。",
      ],
    },

    // ── r3-4-q016 · mcq · exam · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q016": {
      // EN: <p>The C–Cl bond in chloromethane breaks heterolytically. Which pair of species forms?</p>
      stem: "<p>氯甲烷的 C–Cl 鍵發生異裂。會形成哪一對物種？</p>",
      options: [
        // EN: <span class="chem">CH3+</span> and <span class="chem">Cl-</span>
        "<span class=\"chem\">CH3+</span> 和 <span class=\"chem\">Cl-</span>",
        // EN: <span class="chem">CH3-</span> and <span class="chem">Cl+</span>
        "<span class=\"chem\">CH3-</span> 和 <span class=\"chem\">Cl+</span>",
        // EN: <span class="chem">•CH3</span> and <span class="chem">Cl•</span>
        "<span class=\"chem\">•CH3</span> 和 <span class=\"chem\">Cl•</span>",
        // EN: <span class="chem">CH3Cl+</span> and <span class="chem">e-</span>
        "<span class=\"chem\">CH3Cl+</span> 和 <span class=\"chem\">e-</span>",
      ],
      // EN: <p>Cl is more electronegative, so it takes both electrons: <span class="chem">CH3Cl -> CH3+ + Cl-</span>.</p>
      solution: "<p>Cl 的電負性較大，所以取得兩個電子：<span class=\"chem\">CH3Cl -> CH3+ + Cl-</span>。</p>",
      misconception: {
        // EN (option B): The more electronegative atom takes the pair. Cl (3.2) is more electronegative than C (2.6), so Cl becomes negative.
        "1": "電負性較大的原子取得電子對。Cl (3.2) 的電負性比 C (2.6) 大，所以 Cl 變成負離子。",
        // EN (option C): Radicals form in homolytic fission, where each fragment takes one electron.
        "2": "自由基在均裂中形成，每個碎片各取一個電子。",
        // EN (option D): Losing an electron is ionization. Fission breaks a bond into two fragments.
        "3": "失去一個電子是電離。裂解是把一條鍵斷成兩個碎片。",
      },
    },

    // ── r3-4-q017 · mcq · exam · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q017": {
      // EN: <p>A student draws curly arrows for the reaction of OH<sup>−</sup> with bromomethane. Where should the arrow that forms the new C–O bond start?</p>
      stem: "<p>一名學生為 OH<sup>−</sup> 與溴甲烷的反應畫彎箭頭。形成新的 C–O 鍵的那支箭頭，應該從哪裏出發？</p>",
      options: [
        // EN: at a lone pair on the oxygen atom of OH<sup>−</sup>
        "OH<sup>−</sup> 氧原子上的孤電子對",
        // EN: at the carbon atom, pointing to the oxygen
        "碳原子，指向氧",
        // EN: at the hydrogen atom of OH<sup>−</sup>
        "OH<sup>−</sup> 的氫原子",
        // EN: at the bromine atom
        "溴原子",
      ],
      // EN: <p>Arrow 1 starts at a lone pair (or the negative charge) on O and ends at the δ+ carbon. Arrow 2 starts at the C–Br bond and ends at Br.</p>
      solution: "<p>箭頭 1 由 O 上的孤電子對（或負電荷）出發，指向 δ+ 的碳。箭頭 2 由 C–Br 鍵出發，指向 Br。</p>",
      misconception: {
        // EN (option B): Arrows go from the electron-pair donor to the acceptor. The nucleophile (OH<sup>−</sup>) gives the pair, so the arrow points towards the carbon.
        "1": "箭頭由電子對給予體指向接受體。親核試劑 (OH<sup>−</sup>) 給出電子對，所以箭頭指向碳。",
        // EN (option C): The hydrogen of OH<sup>−</sup> has no lone pair. Arrows start where the electrons are.
        "2": "OH<sup>−</sup> 的氫沒有孤電子對。箭頭要從電子所在的地方出發。",
        // EN (option D): The arrow involving bromine starts at the C–Br bond and points to Br. It does not form the C–O bond.
        "3": "與溴有關的箭頭由 C–Br 鍵出發，指向 Br。它不是形成 C–O 鍵的箭頭。",
      },
    },

    // ── r3-4-q018 · order · exam · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q018": {
      // EN: <p>Put these statements in a logical order to describe how hydroxide ions react with chloroethane.</p>
      stem: "<p>把以下陳述排成合乎邏輯的次序，描述氫氧離子如何與氯乙烷反應。</p>",
      options: [
        // EN: Cl is more electronegative than C, so the C–Cl bond is polar and the carbon is δ+.
        "Cl 的電負性比 C 大，所以 C–Cl 鍵有極性，碳是 δ+。",
        // EN: A lone pair on the O of OH<sup>−</sup> is attracted to the δ+ carbon.
        "OH<sup>−</sup> 的 O 上的孤電子對被 δ+ 的碳吸引。",
        // EN: The lone pair forms a new C–O bond, and the C–Cl bond breaks with both electrons going to Cl.
        "孤電子對形成新的 C–O 鍵，而 C–Cl 鍵斷開，兩個電子都歸 Cl。",
        // EN: Cl<sup>−</sup> leaves and ethanol is formed.
        "Cl<sup>−</sup> 離去，生成乙醇。",
      ],
      hints: [
        // EN: Start with why the carbon is attacked at all.
        "先想想為甚麼碳會受到進攻。",
        // EN: The leaving group departs at the end.
        "離去基團在最後離去。",
      ],
      // EN: <p>Polar bond → attraction of the nucleophile → new bond forms as the C–Cl bond breaks heterolytically → chloride leaves and the alcohol is the product.</p>
      solution: "<p>極性鍵 → 吸引親核試劑 → C–Cl 鍵異裂的同時形成新的鍵 → 氯離子離去，醇是生成物。</p>",
    },

    // ── r3-4-q019 · multi · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q019": {
      // EN: <p>Propene, <span class="chem">CH2=CHCH3</span>, reacts with hydrogen bromide. Select <strong>all</strong> the products that can form.</p>
      stem: "<p>丙烯 <span class=\"chem\">CH2=CHCH3</span> 與溴化氫反應。選出<strong>所有</strong>可能形成的生成物。</p>",
      options: [
        // EN: 1-bromopropane
        "1-溴丙烷",
        // EN: 2-bromopropane
        "2-溴丙烷",
        // EN: 1,2-dibromopropane
        "1,2-二溴丙烷",
        // EN: propane
        "丙烷",
      ],
      // EN: <p>Propene is unsymmetrical, so the H and the Br can add either way round. H on carbon 1 and Br on carbon 2 gives 2-bromopropane; the other way gives 1-bromopropane. (Which one is the major product is Additional HL.)</p>
      solution: "<p>丙烯是不對稱的，所以 H 和 Br 可以按兩種方式加成。H 加到 1 號碳、Br 加到 2 號碳，生成 2-溴丙烷；反過來則生成 1-溴丙烷。（哪一種是主要生成物，屬於 HL 附加內容。）</p>",
      misconception: {
        // EN (option C): A dibromo product needs Br<sub>2</sub>. HBr adds one H and one Br.
        "2": "二溴生成物需要 Br<sub>2</sub>。HBr 只加上一個 H 和一個 Br。",
        // EN (option D): Propane would need H<sub>2</sub> and a nickel catalyst.
        "3": "生成丙烷需要 H<sub>2</sub> 和鎳催化劑。",
      },
    },

    // ── r3-4-q020 · numeric · exam · SL · Reactivity 3.4.5 · 2 marks
    "r3-4-q020": {
      // EN: <p>Calculate the mass, in g, of 1,2-dibromoethane formed when 1.40 g of ethene reacts completely with bromine. (<i>M</i>: <span class="chem">C2H4</span> 28.06 <span class="unit">g mol-1</span>, <span class="chem">C2H4Br2</span> 187.86 <span class="unit">g mol-1</span>)</p>
      stem: "<p>計算（calculate）1.40 g 乙烯與溴完全反應時，生成的 1,2-二溴乙烷的質量，單位為 g。(<i>M</i>：<span class=\"chem\">C2H4</span> 28.06 <span class=\"unit\">g mol-1</span>，<span class=\"chem\">C2H4Br2</span> 187.86 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: Find the amount of ethene in mol.
        "先求乙烯的物質的量，單位為 mol。",
        // EN: The equation <span class="chem">C2H4 + Br2 -> C2H4Br2</span> is 1 : 1.
        "方程式 <span class=\"chem\">C2H4 + Br2 -> C2H4Br2</span> 的比例是 1 : 1。",
      ],
      // EN: <div class="worked__math"><i>n</i>(ethene) = 1.40 / 28.06 = 0.049893 mol</div><div class="worked__math"><i>m</i> = 0.049893 × 187.86 = <b>9.37 g</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(乙烯) = 1.40 / 28.06 = 0.049893 mol</div><div class=\"worked__math\"><i>m</i> = 0.049893 × 187.86 = <b>9.37 g</b></div>",
    },

    // ── r3-4-q021 · numeric · exam · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q021": {
      // EN: <p>Calculate the maximum mass, in g, of ethanol that can be made from 5.45 g of bromoethane with excess aqueous hydroxide ions. (<i>M</i>: <span class="chem">C2H5Br</span> 108.97 <span class="unit">g mol-1</span>, <span class="chem">C2H6O</span> 46.08 <span class="unit">g mol-1</span>)</p>
      stem: "<p>氫氧離子水溶液過量時，由 5.45 g 溴乙烷最多可製得多少質量的乙醇？計算其質量，單位為 g。(<i>M</i>：<span class=\"chem\">C2H5Br</span> 108.97 <span class=\"unit\">g mol-1</span>，<span class=\"chem\">C2H6O</span> 46.08 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: Find the amount of bromoethane.
        "先求溴乙烷的物質的量。",
        // EN: One mole of bromoethane gives one mole of ethanol.
        "1 摩爾溴乙烷生成 1 摩爾乙醇。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 5.45 / 108.97 = 0.050014 mol</div><div class="worked__math"><i>m</i> = 0.050014 × 46.08 = <b>2.30 g</b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 5.45 / 108.97 = 0.050014 mol</div><div class=\"worked__math\"><i>m</i> = 0.050014 × 46.08 = <b>2.30 g</b></div>",
    },

    // ── r3-4-q022 · mcq · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q022": {
      // EN: <p>What is formed when but-2-ene reacts with hydrogen chloride?</p>
      stem: "<p>丁-2-烯與氯化氫反應，生成甚麼？</p>",
      options: [
        // EN: 1-chlorobutane only
        "只有 1-氯丁烷",
        // EN: a mixture of 1-chlorobutane and 2-chlorobutane
        "1-氯丁烷和 2-氯丁烷的混合物",
        // EN: 2-chlorobutane only
        "只有 2-氯丁烷",
        // EN: 2,3-dichlorobutane
        "2,3-二氯丁烷",
      ],
      // EN: <p><span class="chem">CH3CH=CHCH3 + HCl -> CH3CHClCH2CH3</span>. Because the molecule is symmetrical, there is only one product, 2-chlorobutane.</p>
      solution: "<p><span class=\"chem\">CH3CH=CHCH3 + HCl -> CH3CHClCH2CH3</span>。因為分子是對稱的，所以只有一種生成物，即 2-氯丁烷。</p>",
      misconception: {
        // EN (option A): The new atoms add to the two carbons of the double bond, carbons 2 and 3. Carbon 1 is not involved.
        "0": "新的原子加到雙鍵的兩個碳上，即 2 號和 3 號碳。1 號碳不參與。",
        // EN (option B): But-2-ene is symmetrical, so adding H and Cl either way round gives the same compound.
        "1": "丁-2-烯是對稱的，所以 H 和 Cl 無論哪一種加法，都得到同一種化合物。",
        // EN (option D): A dichloro product needs Cl<sub>2</sub>. HCl adds one H and one Cl.
        "3": "二氯生成物需要 Cl<sub>2</sub>。HCl 只加上一個 H 和一個 Cl。",
      },
    },

    // ── r3-4-q023 · mcq · exam · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q023": {
      // EN: <p>Bromine is non-polar, yet Br<sub>2</sub> acts as an electrophile towards ethene. Which statement explains this?</p>
      stem: "<p>溴沒有極性，但 Br<sub>2</sub> 對乙烯卻起親電試劑的作用。哪一項陳述解釋了這一點？</p>",
      options: [
        // EN: Br<sub>2</sub> splits into Br• radicals, which accept electrons.
        "Br<sub>2</sub> 分裂成 Br• 自由基，自由基接受電子。",
        // EN: The electron-rich C=C bond repels the electrons of Br–Br, so the nearer Br atom becomes δ+ and can accept a pair.
        "富電子的 C=C 鍵排斥 Br–Br 的電子，所以較近的 Br 原子變成 δ+，可以接受一對電子。",
        // EN: Bromine has lone pairs, which it donates to the carbon atoms.
        "溴有孤電子對，它把孤電子對給予碳原子。",
        // EN: Ethene donates a proton to bromine.
        "乙烯把質子給予溴。",
      ],
      // EN: <p>As Br<sub>2</sub> approaches the double bond, the high electron density repels the Br–Br bonding pair. The molecule becomes polarized, Br<sup>δ+</sup>–Br<sup>δ−</sup>, and the δ+ end accepts a pair from the C=C bond.</p>
      solution: "<p>Br<sub>2</sub> 接近雙鍵時，高電子密度排斥 Br–Br 的成鍵電子對。分子被極化，成為 Br<sup>δ+</sup>–Br<sup>δ−</sup>，而 δ+ 的一端從 C=C 鍵接受一對電子。</p>",
      misconception: {
        // EN (option A): Radicals need UV light and they do not accept pairs. Addition of bromine happens in the dark.
        "0": "自由基需要紫外光，而且它們不接受電子對。溴的加成反應在黑暗中也會發生。",
        // EN (option C): Donating lone pairs is what a nucleophile does. The electrophile accepts a pair.
        "2": "給出孤電子對是親核試劑的作用。親電試劑接受電子對。",
        // EN (option D): Ethene is not acting as an acid here. The C=C electrons are what react.
        "3": "這裏乙烯並不是作為酸。起反應的是 C=C 的電子。",
      },
    },

    // ── r3-4-q024 · short · exam · SL · Reactivity 3.4.5 · 3 marks
    "r3-4-q024": {
      // EN: <p>Write equations for the reactions of ethene with (a) hydrogen, (b) hydrogen bromide and (c) steam. State a condition for (a) and for (c).</p>
      stem: "<p>寫出乙烯與 (a) 氫、(b) 溴化氫和 (c) 水蒸氣反應的方程式。寫出 (a) 和 (c) 各一項條件。</p>",
      hints: [
        // EN: Each reagent adds one atom or group to each carbon of the double bond.
        "每種試劑都在雙鍵的每個碳上加上一個原子或基團。",
      ],
      // EN: <p>(a) <span class="chem">CH2=CH2 + H2 -> CH3CH3</span>, nickel catalyst (about 150 °C).</p><p>(b) <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span></p><p>(c) <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, steam with an acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>), high temperature and pressure.</p>
      answer: "<p>(a) <span class=\"chem\">CH2=CH2 + H2 -> CH3CH3</span>，鎳催化劑（約 150 °C）。</p><p>(b) <span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span></p><p>(c) <span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>，水蒸氣與酸催化劑（H<sub>3</sub>PO<sub>4</sub> 或 H<sub>2</sub>SO<sub>4</sub>），高溫和高壓。</p>",
      markscheme: [
        // EN: (a) correct equation and nickel (Ni) catalyst / heat.
        "(a) 正確的方程式，以及鎳 (Ni) 催化劑 / 加熱。",
        // EN: (b) correct equation giving bromoethane.
        "(b) 正確的方程式，生成溴乙烷。",
        // EN: (c) correct equation giving ethanol, and steam / acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>).
        "(c) 正確的方程式，生成乙醇，以及水蒸氣 / 酸催化劑（H<sub>3</sub>PO<sub>4</sub> 或 H<sub>2</sub>SO<sub>4</sub>）。",
      ],
    },

    // ── r3-4-q025 · mcq · exam · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q025": {
      // EN: <p>Consider the reaction <span class="chem">CH3Br + NH3 -> CH3NH2 + HBr</span>. Which row identifies the nucleophile and the electrophile?</p>
      stem: "<p>考慮反應 <span class=\"chem\">CH3Br + NH3 -> CH3NH2 + HBr</span>。哪一行正確指出親核試劑和親電試劑？</p>",
      options: [
        // EN: nucleophile: CH<sub>3</sub>Br; electrophile: NH<sub>3</sub>
        "親核試劑：CH<sub>3</sub>Br；親電試劑：NH<sub>3</sub>",
        // EN: nucleophile: NH<sub>3</sub>; electrophile: CH<sub>3</sub>Br
        "親核試劑：NH<sub>3</sub>；親電試劑：CH<sub>3</sub>Br",
        // EN: nucleophile: HBr; electrophile: CH<sub>3</sub>NH<sub>2</sub>
        "親核試劑：HBr；親電試劑：CH<sub>3</sub>NH<sub>2</sub>",
        // EN: nucleophile: NH<sub>3</sub>; electrophile: HBr
        "親核試劑：NH<sub>3</sub>；親電試劑：HBr",
      ],
      // EN: <p>The N lone pair of ammonia forms a new bond to the δ+ carbon of bromomethane. NH<sub>3</sub> donates (nucleophile); CH<sub>3</sub>Br accepts (electrophile); Br leaves.</p>
      solution: "<p>氨的 N 孤電子對與溴甲烷 δ+ 的碳形成新的鍵。NH<sub>3</sub> 給出電子對（親核試劑）；CH<sub>3</sub>Br 接受電子對（親電試劑）；Br 離去。</p>",
      misconception: {
        // EN (option A): The species with the lone pair is the donor. NH<sub>3</sub> has the lone pair; the δ+ carbon of CH<sub>3</sub>Br accepts it.
        "0": "有孤電子對的物種是給予體。孤電子對在 NH<sub>3</sub> 上；CH<sub>3</sub>Br 的 δ+ 碳是接受體。",
        // EN (option C): Nucleophile and electrophile are reactants. HBr and CH<sub>3</sub>NH<sub>2</sub> are products.
        "2": "親核試劑和親電試劑都是反應物。HBr 和 CH<sub>3</sub>NH<sub>2</sub> 是生成物。",
        // EN (option D): HBr is a product here. The electrophile is the reactant that accepts the pair: the δ+ C of CH<sub>3</sub>Br.
        "3": "HBr 在這裏是生成物。親電試劑是接受電子對的反應物：CH<sub>3</sub>Br 中 δ+ 的 C。",
      },
    },

    // ── r3-4-q026 · mcq · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q026": {
      // EN: <p>Which test distinguishes hex-1-ene from hexane?</p>
      stem: "<p>哪一項測試可以區分己-1-烯和己烷？</p>",
      options: [
        // EN: Add water: only hexane dissolves.
        "加水：只有己烷會溶解。",
        // EN: Add bromine water in the dark: only hex-1-ene decolourizes it.
        "在黑暗中加溴水：只有己-1-烯會使它褪色。",
        // EN: Add aqueous sodium hydroxide: only hex-1-ene reacts.
        "加氫氧化鈉水溶液：只有己-1-烯會反應。",
        // EN: Burn them: only hexane gives carbon dioxide.
        "燃燒它們：只有己烷會生成二氧化碳。",
      ],
      // EN: <p>Hex-1-ene has a C=C bond, so bromine adds to it and the orange colour disappears. Hexane does not react in the dark, so the colour stays.</p>
      solution: "<p>己-1-烯有 C=C 鍵，所以溴會加到它上面，橙色消失。己烷在黑暗中不反應，所以顏色不變。</p>",
      misconception: {
        // EN (option A): Both are non-polar hydrocarbons and neither dissolves in water.
        "0": "兩者都是非極性的烴，都不溶於水。",
        // EN (option C): Hydroxide ions are nucleophiles. They attack δ+ carbons, which neither compound has.
        "2": "氫氧離子是親核試劑。它們進攻 δ+ 的碳，而兩種化合物都沒有。",
        // EN (option D): Both are hydrocarbons, and both burn to give carbon dioxide and water.
        "3": "兩者都是烴，燃燒時都生成二氧化碳和水。",
      },
    },

    // ── r3-4-q027 · multi · exam · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q027": {
      // EN: <p>Select <strong>all</strong> the species that can act as electrophiles.</p>
      stem: "<p>選出<strong>所有</strong>可以作為親電試劑的物種。</p>",
      options: [
        // EN: <span class="chem">H+</span>
        "<span class=\"chem\">H+</span>",
        // EN: <span class="chem">NO2+</span>
        "<span class=\"chem\">NO2+</span>",
        // EN: <span class="chem">CH3CH2Br</span>
        "<span class=\"chem\">CH3CH2Br</span>",
        // EN: <span class="chem">Cl-</span>
        "<span class=\"chem\">Cl-</span>",
        // EN: <span class="chem">NH3</span>
        "<span class=\"chem\">NH3</span>",
        // EN: <span class="chem">HBr</span>
        "<span class=\"chem\">HBr</span>",
      ],
      // EN: <p>H<sup>+</sup> and NO<sub>2</sub><sup>+</sup> are positive. Bromoethane has a δ+ carbon that accepts a pair from a nucleophile. HBr has a δ+ hydrogen that accepts a pair from a C=C bond.</p>
      solution: "<p>H<sup>+</sup> 和 NO<sub>2</sub><sup>+</sup> 帶正電。溴乙烷有 δ+ 的碳，可以從親核試劑接受電子對。HBr 有 δ+ 的氫，可以從 C=C 鍵接受電子對。</p>",
      misconception: {
        // EN (option D): Chloride ions have lone pairs and a negative charge: they donate pairs. Nucleophile.
        "3": "氯離子有孤電子對和負電荷：它們給出電子對。是親核試劑。",
        // EN (option E): Ammonia has a lone pair to donate. Nucleophile.
        "4": "氨有可給出的孤電子對。是親核試劑。",
      },
    },

    // ── r3-4-q028 · numeric · challenge · SL · Reactivity 3.4.5 · 2 marks
    "r3-4-q028": {
      // EN: <p>0.700 g of an alkene reacts with exactly 2.00 g of bromine, <span class="chem">Br2</span>. Each alkene molecule has one C=C bond. Calculate the molar mass of the alkene, in <span class="unit">g mol-1</span>. (<i>M</i>(<span class="chem">Br2</span>) = 159.80 <span class="unit">g mol-1</span>)</p>
      stem: "<p>0.700 g 某烯烴與剛好 2.00 g 溴 <span class=\"chem\">Br2</span> 反應。每個烯烴分子有一個 C=C 鍵。計算這種烯烴的摩爾質量，單位為 <span class=\"unit\">g mol-1</span>。(<i>M</i>(<span class=\"chem\">Br2</span>) = 159.80 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: One C=C bond reacts with one Br<sub>2</sub>, so the amounts of alkene and bromine are equal.
        "一個 C=C 鍵與一個 Br<sub>2</sub> 反應，所以烯烴和溴的物質的量相等。",
        // EN: M = m / n for the alkene.
        "烯烴的 M = m / n。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Br<sub>2</sub>) = 2.00 / 159.80 = 0.012516 mol = <i>n</i>(alkene)</div><div class="worked__math"><i>M</i> = 0.700 / 0.012516 = <b>55.9 <span class="unit">g mol-1</span></b></div><p>This fits C<sub>4</sub>H<sub>8</sub> (56.12 <span class="unit">g mol-1</span>), a butene.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Br<sub>2</sub>) = 2.00 / 159.80 = 0.012516 mol = <i>n</i>(烯烴)</div><div class=\"worked__math\"><i>M</i> = 0.700 / 0.012516 = <b>55.9 <span class=\"unit\">g mol-1</span></b></div><p>這與 C<sub>4</sub>H<sub>8</sub> (56.12 <span class=\"unit\">g mol-1</span>) 吻合，即一種丁烯。</p>",
    },

    // ── r3-4-q029 · numeric · challenge · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q029": {
      // EN: <p>3.00 g of 1-bromobutane is heated with excess aqueous sodium hydroxide, and 1.12 g of butan-1-ol is collected. Calculate the percentage yield. (<i>M</i>: <span class="chem">C4H9Br</span> 137.03 <span class="unit">g mol-1</span>, <span class="chem">C4H10O</span> 74.14 <span class="unit">g mol-1</span>)</p>
      stem: "<p>把 3.00 g 1-溴丁烷與過量的氫氧化鈉水溶液一起加熱，收集到 1.12 g 丁-1-醇。計算百分產率。(<i>M</i>：<span class=\"chem\">C4H9Br</span> 137.03 <span class=\"unit\">g mol-1</span>，<span class=\"chem\">C4H10O</span> 74.14 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: First find the theoretical mass of butan-1-ol from 3.00 g of 1-bromobutane (1 : 1).
        "先由 3.00 g 1-溴丁烷求丁-1-醇的理論質量 (1 : 1)。",
        // EN: Percentage yield = actual mass / theoretical mass × 100.
        "百分產率 = 實際質量 / 理論質量 × 100。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 3.00 / 137.03 = 0.021893 mol</div><div class="worked__math">theoretical mass = 0.021893 × 74.14 = 1.6231 g</div><div class="worked__math">yield = 1.12 / 1.6231 × 100 = <b>69.0 %</b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 3.00 / 137.03 = 0.021893 mol</div><div class=\"worked__math\">理論質量 = 0.021893 × 74.14 = 1.6231 g</div><div class=\"worked__math\">產率 = 1.12 / 1.6231 × 100 = <b>69.0 %</b></div>",
    },

    // ── r3-4-q030 · mcq · challenge · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q030": {
      // EN: <p>An alkene X has four carbon atoms in a straight chain. X reacts with HBr to give only one product, and with Br<sub>2</sub> to give 2,3-dibromobutane. What is X?</p>
      stem: "<p>烯烴 X 有四個碳原子，排成直鏈。X 與 HBr 反應只生成一種生成物，與 Br<sub>2</sub> 反應生成 2,3-二溴丁烷。X 是甚麼？</p>",
      options: [
        // EN: but-1-ene
        "丁-1-烯",
        // EN: but-2-ene
        "丁-2-烯",
        // EN: butane
        "丁烷",
        // EN: buta-1,3-diene
        "丁-1,3-二烯",
      ],
      // EN: <p>2,3-dibromobutane has Br on carbons 2 and 3, so the double bond was between C2 and C3: but-2-ene. It is symmetrical, which is why HBr gives just one product (2-bromobutane).</p>
      solution: "<p>2,3-二溴丁烷的 Br 在 2 號和 3 號碳上，所以雙鍵原本在 C2 和 C3 之間：丁-2-烯。它是對稱的，這就是 HBr 只生成一種生成物（2-溴丁烷）的原因。</p>",
      misconception: {
        // EN (option A): But-1-ene would give 1,2-dibromobutane, and two possible products with HBr.
        "0": "丁-1-烯會生成 1,2-二溴丁烷，而且與 HBr 反應會有兩種可能的生成物。",
        // EN (option C): Butane is an alkane. It has no C=C bond for bromine or HBr to add across.
        "2": "丁烷是烷烴。它沒有 C=C 鍵讓溴或 HBr 加成。",
        // EN (option D): With two C=C bonds, enough bromine would add four Br atoms, not two.
        "3": "有兩個 C=C 鍵時，足量的溴會加上四個 Br 原子，而不是兩個。",
      },
    },

    // ── r3-4-q031 · multi · challenge · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q031": {
      // EN: <p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with aqueous hydroxide ions. Select <strong>all</strong> the correct statements.</p>
      stem: "<p>2-溴-2-甲基丙烷 <span class=\"chem\">(CH3)3CBr</span> 與氫氧離子水溶液反應。選出<strong>所有</strong>正確的陳述。</p>",
      options: [
        // EN: The organic product is 2-methylpropan-2-ol.
        "有機生成物是 2-甲基丙-2-醇。",
        // EN: Bromide ion is the leaving group.
        "溴離子是離去基團。",
        // EN: The C–Br bond breaks heterolytically.
        "C–Br 鍵發生異裂。",
        // EN: OH<sup>−</sup> acts as an electrophile.
        "OH<sup>−</sup> 的作用是親電試劑。",
        // EN: The product is a primary alcohol.
        "生成物是一級醇。",
      ],
      // EN: <p><span class="chem">(CH3)3CBr + OH- -> (CH3)3COH + Br-</span>. Br takes both electrons of the C–Br bond and leaves as Br<sup>−</sup>. The product, 2-methylpropan-2-ol, is a tertiary alcohol. (How the steps happen for a tertiary halogenoalkane is Additional HL.)</p>
      solution: "<p><span class=\"chem\">(CH3)3CBr + OH- -> (CH3)3COH + Br-</span>。Br 取得 C–Br 鍵的兩個電子，成為 Br<sup>−</sup> 離去。生成物 2-甲基丙-2-醇是三級醇。（三級鹵烷的各步驟如何發生，屬於 HL 附加內容。）</p>",
      misconception: {
        // EN (option D): OH<sup>−</sup> donates a lone pair: it is the nucleophile.
        "3": "OH<sup>−</sup> 給出孤電子對：它是親核試劑。",
        // EN (option E): The carbon bearing the OH is bonded to three other carbon atoms, so the alcohol is tertiary.
        "4": "連着 OH 的碳與另外三個碳原子鍵合，所以這個醇是三級醇。",
      },
    },

    // ── r3-4-q032 · short · challenge · SL · Reactivity 3.4.5 · 3 marks
    "r3-4-q032": {
      // EN: <p>Ethanol can be made from ethene in one step or in two steps. Write an equation for each step of both routes, and state the type of reaction in each step.</p>
      stem: "<p>乙醇可以由乙烯一步或兩步製得。寫出兩條路線每一步的方程式，並寫出每一步的反應類型。</p>",
      hints: [
        // EN: One route adds water directly.
        "一條路線是直接加水。",
        // EN: The other route makes a halogenoalkane first.
        "另一條路線先製成鹵烷。",
      ],
      // EN: <p>One step: <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span> (steam, acid catalyst): electrophilic addition.</p><p>Two steps: <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span>: electrophilic addition; then <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span> (warm aqueous NaOH): nucleophilic substitution.</p>
      answer: "<p>一步：<span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>（水蒸氣，酸催化劑）：親電加成反應。</p><p>兩步：<span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span>：親電加成反應；然後 <span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>（溫熱的 NaOH 水溶液）：親核取代反應。</p>",
      markscheme: [
        // EN: <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, electrophilic addition (hydration).
        "<span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>，親電加成反應（水合）。",
        // EN: <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span> (or HCl / HI), electrophilic addition.
        "<span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span>（或 HCl / HI），親電加成反應。",
        // EN: <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>, nucleophilic substitution.
        "<span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>，親核取代反應。",
      ],
    },

    // ── r3-4-q033 · mcq · challenge · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q033": {
      // EN: <p>Bromoethane reacts much faster with hydroxide ions than with water, although both are nucleophiles. Which explanation is best?</p>
      stem: "<p>雖然氫氧離子和水都是親核試劑，溴乙烷與氫氧離子的反應卻比與水的反應快得多。哪一項解釋最好？</p>",
      options: [
        // EN: Water has no lone pairs on its oxygen atom.
        "水的氧原子上沒有孤電子對。",
        // EN: OH<sup>−</sup> is an electrophile and water is a nucleophile.
        "OH<sup>−</sup> 是親電試劑，水是親核試劑。",
        // EN: Water reacts by radical substitution, which is slower.
        "水經自由基取代反應反應，而這比較慢。",
        // EN: OH<sup>−</sup> is negatively charged, so it is more strongly attracted to the δ+ carbon.
        "OH<sup>−</sup> 帶負電荷，所以更強烈地被 δ+ 的碳吸引。",
      ],
      // EN: <p>Both donate an O lone pair to the δ+ carbon. The full negative charge of OH<sup>−</sup> makes it more strongly attracted to that carbon than a neutral water molecule, so it reacts faster.</p>
      solution: "<p>兩者都把 O 的孤電子對給予 δ+ 的碳。OH<sup>−</sup> 的完整負電荷，令它比中性的水分子更強烈地被該碳吸引，所以反應較快。</p>",
      misconception: {
        // EN (option A): The oxygen in water has two lone pairs. That is why water can be a nucleophile at all.
        "0": "水的氧有兩對孤電子對。這正是水能成為親核試劑的原因。",
        // EN (option B): Both donate a lone pair to carbon, so both act as nucleophiles here.
        "1": "兩者都把孤電子對給予碳，所以在這裏都是親核試劑。",
        // EN (option C): Radical substitution needs radicals, made by UV light. Water reacts by nucleophilic substitution.
        "2": "自由基取代反應需要自由基，而自由基由紫外光產生。水是經親核取代反應反應的。",
      },
    },

    // ── r3-4-q034 · order · challenge · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q034": {
      // EN: <p>Put these steps in order to make propan-2-ol from propane in the laboratory. (Assume the right isomer can be separated at each stage.)</p>
      stem: "<p>把以下步驟排成次序，說明如何在實驗室由丙烷製備丙-2-醇。（假設每個階段都能分離出正確的異構體。）</p>",
      options: [
        // EN: React propane with bromine in UV light (radical substitution).
        "在紫外光下使丙烷與溴反應（自由基取代反應）。",
        // EN: Separate 2-bromopropane from the mixture of products.
        "從生成物的混合物中分離出 2-溴丙烷。",
        // EN: Warm 2-bromopropane with aqueous sodium hydroxide (nucleophilic substitution).
        "把 2-溴丙烷與氫氧化鈉水溶液一起加熱（親核取代反應）。",
        // EN: Distil off propan-2-ol from the reaction mixture.
        "從反應混合物中蒸餾出丙-2-醇。",
      ],
      hints: [
        // EN: An alkane only reacts by radical substitution.
        "烷烴只會發生自由基取代反應。",
        // EN: Radical substitution gives a mixture, so a separation is needed before the next step.
        "自由基取代反應生成混合物，所以下一步之前需要分離。",
      ],
      // EN: <p>Propane is an alkane, so the first step must be radical substitution (Reactivity 3.3). That gives a mixture, so 2-bromopropane is separated. Hydroxide then substitutes the Br, and the alcohol is distilled off.</p>
      solution: "<p>丙烷是烷烴，所以第一步必須是自由基取代反應 (Reactivity 3.3)。這會生成混合物，所以要分離出 2-溴丙烷。然後氫氧離子取代 Br，再把醇蒸餾出來。</p>",
    },

  }
});
