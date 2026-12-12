/* r3-2 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-2', {
  questions: {

    // ── r3-2-q001 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q001": {
      // EN: <p>What is the oxidation state of chromium in potassium dichromate, <span class="chem">K2Cr2O7</span>?</p>
      stem: "<p>重鉻酸鉀 <span class=\"chem\">K2Cr2O7</span> 中鉻的氧化態是多少？</p>",
      options: [
        // EN: +3
        "+3",
        // EN: +6
        "+6",
        // EN: +7
        "+7",
        // EN: +12
        "+12",
      ],
      hints: [
        // EN: The oxidation states in a neutral compound add up to 0.
        "中性化合物中各氧化態的總和是 0。",
        // EN: K is +1 and O is −2. Let each Cr be x: 2(+1) + 2x + 7(−2) = 0.
        "K 是 +1，O 是 −2。設每個 Cr 為 x：2(+1) + 2x + 7(−2) = 0。",
      ],
      // EN: <div class="worked__math">2(+1) + 2<i>x</i> + 7(−2) = 0</div><div class="worked__math">2<i>x</i> = +12</div><div class="worked__math"><i>x</i> = <b>+6</b></div><p>The name potassium dichromate(VI) shows this.</p>
      solution: "<div class=\"worked__math\">2(+1) + 2<i>x</i> + 7(−2) = 0</div><div class=\"worked__math\">2<i>x</i> = +12</div><div class=\"worked__math\"><i>x</i> = <b>+6</b></div><p>名稱重鉻(VI)酸鉀正顯示了這一點。</p>",
      misconception: {
        // EN (option A): +3 is chromium in Cr<sup>3+</sup>, the product when dichromate is reduced. Work it out from the formula: K is +1 and O is −2.
        "0": "+3 是 Cr<sup>3+</sup> 中鉻的氧化態，是重鉻酸根被還原後的產物。請由化學式算出：K 是 +1，O 是 −2。",
        // EN (option C): This leaves out the two potassium atoms. K is +1, so the two K atoms contribute +2 to the total.
        "2": "這樣漏掉了兩個鉀原子。K 是 +1，所以兩個 K 原子為總和貢獻 +2。",
        // EN (option D): +12 is the total for both chromium atoms. Divide by 2 to get the oxidation state of one atom.
        "3": "+12 是兩個鉻原子的總和。要除以 2，才得出一個原子的氧化態。",
      },
    },

    // ── r3-2-q002 · numeric · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q002": {
      // EN: <p>Deduce the oxidation state of chlorine in the chlorate ion, <span class="chem">ClO3-</span>. Type the sign first, for example +2 or −2.</p>
      stem: "<p>推斷氯酸根離子 <span class=\"chem\">ClO3-</span> 中氯的氧化態。先輸入正負號，例如 +2 或 −2。</p>",
      hints: [
        // EN: The oxidation states in an ion add up to the charge on the ion.
        "離子中各氧化態的總和等於離子所帶的電荷。",
        // EN: x + 3(−2) = −1.
        "x + 3(−2) = −1.",
      ],
      // EN: <div class="worked__math"><i>x</i> + 3(−2) = −1</div><div class="worked__math"><i>x</i> = −1 + 6 = <b>+5</b></div><p>The systematic name is chlorate(V).</p>
      solution: "<div class=\"worked__math\"><i>x</i> + 3(−2) = −1</div><div class=\"worked__math\"><i>x</i> = −1 + 6 = <b>+5</b></div><p>系統名稱是氯(V)酸根。</p>",
    },

    // ── r3-2-q003 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q003": {
      // EN: <p>Which statement describes an oxidizing agent?</p>
      stem: "<p>下列哪項描述氧化劑？</p>",
      options: [
        // EN: It loses electrons and is oxidized.
        "它失去電子，並被氧化。",
        // EN: It gains electrons and is oxidized.
        "它得到電子，並被氧化。",
        // EN: It gains electrons and is reduced.
        "它得到電子，並被還原。",
        // EN: It always contains oxygen.
        "它一定含有氧。",
      ],
      hints: [
        // EN: An oxidizing agent oxidizes something else. What does it take from that species?
        "氧化劑使其他物質氧化。它從那種物質奪取了甚麼？",
      ],
      // EN: <p>An oxidizing agent oxidizes another species by taking electrons from it. So the oxidizing agent <strong>gains electrons and is itself reduced</strong>; its oxidation state decreases.</p>
      solution: "<p>氧化劑從另一種物種奪取電子，使它氧化。所以氧化劑<strong>得到電子，本身被還原</strong>；它的氧化態下降。</p>",
      misconception: {
        // EN (option A): That describes a reducing agent. An oxidizing agent takes electrons from another species.
        "0": "這描述的是還原劑。氧化劑是從另一種物種奪取電子。",
        // EN (option B): Gaining electrons is reduction, not oxidation (OIL RIG: oxidation is loss, reduction is gain).
        "1": "得到電子是還原，不是氧化（OIL RIG：氧化是失去，還原是得到）。",
        // EN (option D): Many oxidizing agents contain oxygen, but not all: chlorine and Fe<sup>3+</sup> are oxidizing agents too. The definition is about electrons.
        "3": "許多氧化劑含有氧，但並非全部：氯和 Fe<sup>3+</sup> 也是氧化劑。定義與電子有關。",
      },
    },

    // ── r3-2-q004 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q004": {
      // EN: <p>Iron is extracted in a blast furnace by this reaction:</p><p><span class="chem">Fe2O3 + 3CO -> 2Fe + 3CO2</span></p><p>Which species is the reducing agent?</p>
      stem: "<p>鐵在鼓風爐中透過以下反應提取：</p><p><span class=\"chem\">Fe2O3 + 3CO -> 2Fe + 3CO2</span></p><p>哪一種物種是還原劑？</p>",
      options: [
        // EN: <span class="chem">Fe2O3</span>
        "<span class=\"chem\">Fe2O3</span>",
        // EN: <span class="chem">Fe</span>
        "<span class=\"chem\">Fe</span>",
        // EN: <span class="chem">CO</span>
        "<span class=\"chem\">CO</span>",
        // EN: <span class="chem">CO2</span>
        "<span class=\"chem\">CO2</span>",
      ],
      hints: [
        // EN: Find the oxidation state of C in CO and in CO<sub>2</sub>.
        "求出 CO 和 CO<sub>2</sub> 中 C 的氧化態。",
        // EN: The reducing agent is the reactant that is oxidized.
        "還原劑是被氧化的反應物。",
      ],
      // EN: <p>C goes from +2 in CO to +4 in CO<sub>2</sub>: it is oxidized. Fe goes from +3 to 0: it is reduced. The species that is oxidized is the reducing agent, so the reducing agent is <strong>CO</strong>.</p>
      solution: "<p>C 由 CO 中的 +2 變為 CO<sub>2</sub> 中的 +4：它被氧化。Fe 由 +3 變為 0：它被還原。被氧化的物種就是還原劑，所以還原劑是 <strong>CO</strong>。</p>",
      misconception: {
        // EN (option A): Iron in Fe<sub>2</sub>O<sub>3</sub> goes from +3 to 0. It is reduced, so Fe<sub>2</sub>O<sub>3</sub> is the oxidizing agent.
        "0": "Fe<sub>2</sub>O<sub>3</sub> 中的鐵由 +3 變為 0。它被還原，所以 Fe<sub>2</sub>O<sub>3</sub> 是氧化劑。",
        // EN (option B): Fe is a product. The agents are the reactants that cause the change.
        "1": "Fe 是產物。劑是引致變化的反應物。",
        // EN (option D): CO<sub>2</sub> is a product. Look at what the carbon was before the reaction.
        "3": "CO<sub>2</sub> 是產物。要看碳在反應前是甚麼狀態。",
      },
    },

    // ── r3-2-q005 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q005": {
      // EN: <p>What is the name of <span class="chem">CuCl</span>?</p>
      stem: "<p><span class=\"chem\">CuCl</span> 的名稱是甚麼？</p>",
      options: [
        // EN: copper(II) chloride
        "氯化銅(II)",
        // EN: copper chloride
        "氯化銅",
        // EN: copper(I) chloride
        "氯化銅(I)",
        // EN: copper(I) chlorine
        "銅(I)氯",
      ],
      hints: [
        // EN: Chloride is −1. What must copper be for the total to be 0?
        "氯離子是 −1。要使總和為 0，銅必須是多少？",
      ],
      // EN: <p>Cl is −1, so Cu is +1. Copper has variable oxidation states, so the Roman numeral is needed: <strong>copper(I) chloride</strong>.</p>
      solution: "<p>Cl 是 −1，所以 Cu 是 +1。銅有可變氧化態，所以需要羅馬數字：<strong>氯化銅(I)</strong>。</p>",
      misconception: {
        // EN (option A): Copper(II) chloride is CuCl<sub>2</sub>. Here Cl is −1 and there is one Cl, so Cu is +1.
        "0": "氯化銅(II)是 CuCl<sub>2</sub>。這裏 Cl 是 −1，而且只有一個 Cl，所以 Cu 是 +1。",
        // EN (option B): Copper has more than one common oxidation state, so the name must show which one with a Roman numeral.
        "1": "銅有多於一種常見的氧化態，所以名稱必須用羅馬數字表明是哪一種。",
        // EN (option D): The negative ion is chloride, not chlorine. Chlorine is the element, Cl<sub>2</sub>.
        "3": "負離子是氯離子，不是氯。氯是元素，即 Cl<sub>2</sub>。",
      },
    },

    // ── r3-2-q006 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q006": {
      // EN: <p>Which half-equation is correctly balanced?</p>
      stem: "<p>哪一條半方程式的配平是正確的？</p>",
      options: [
        // EN: <span class="chem">Fe^3+ + e- -> Fe^2+</span>
        "<span class=\"chem\">Fe^3+ + e- -> Fe^2+</span>",
        // EN: <span class="chem">Cl2 -> 2Cl- + 2e-</span>
        "<span class=\"chem\">Cl2 -> 2Cl- + 2e-</span>",
        // EN: <span class="chem">Zn + 2e- -> Zn^2+</span>
        "<span class=\"chem\">Zn + 2e- -> Zn^2+</span>",
        // EN: <span class="chem">I2 + e- -> 2I-</span>
        "<span class=\"chem\">I2 + e- -> 2I-</span>",
      ],
      hints: [
        // EN: Check atoms first, then add up the charge on each side.
        "先檢查原子，再把兩邊的電荷加起來。",
      ],
      // EN: <p>For <span class="chem">Fe^3+ + e- -> Fe^2+</span>: one Fe on each side; charge +3 − 1 = +2 on the left and +2 on the right. It balances.</p>
      solution: "<p>對於 <span class=\"chem\">Fe^3+ + e- -> Fe^2+</span>：兩邊各有一個 Fe；左邊的電荷是 +3 − 1 = +2，右邊是 +2。已配平。</p>",
      misconception: {
        // EN (option B): The atoms balance, but the charge does not: 0 on the left and −4 on the right. Chlorine gains electrons, so they go on the left.
        "1": "原子已配平，但電荷沒有：左邊是 0，右邊是 −4。氯得到電子，所以電子應在左邊。",
        // EN (option C): The charge on the left is −2 and on the right +2. Zinc loses electrons, so the electrons belong on the right.
        "2": "左邊的電荷是 −2，右邊是 +2。鋅失去電子，所以電子應在右邊。",
        // EN (option D): The atoms balance, but the charge is −1 on the left and −2 on the right. Two electrons are needed.
        "3": "原子已配平，但左邊的電荷是 −1，右邊是 −2。需要兩個電子。",
      },
    },

    // ── r3-2-q007 · mcq · foundation · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q007": {
      // EN: <p>Which of these halogens is the strongest oxidizing agent?</p>
      stem: "<p>下列哪一種鹵素是最強的氧化劑？</p>",
      options: [
        // EN: bromine
        "溴",
        // EN: iodine
        "碘",
        // EN: chlorine
        "氯",
        // EN: They are all equally strong, because they are in the same group.
        "它們強度都一樣，因為它們在同一族。",
      ],
      hints: [
        // EN: An oxidizing agent gains electrons. Which atom attracts an extra electron most strongly?
        "氧化劑會得到電子。哪一種原子對額外電子的吸引力最強？",
      ],
      // EN: <p>Down group 17 the atoms get larger and the incoming electron is further from the nucleus and more shielded. The ease of reduction decreases, so <strong>chlorine</strong> is the strongest oxidizing agent of the three.</p>
      solution: "<p>第 17 族越往下，原子越大，進入的電子離原子核越遠，受到的屏蔽也越多。被還原的難易程度遞減，所以在這三種中，<strong>氯</strong>是最強的氧化劑。</p>",
      misconception: {
        // EN (option A): Bromine is below chlorine in group 17. Its atoms are larger, so they attract an extra electron less strongly.
        "0": "溴在第 17 族中位於氯之下。它的原子較大，對額外電子的吸引力較弱。",
        // EN (option B): Iodine is the weakest of the three: the largest atom, with the incoming electron furthest from the nucleus.
        "1": "碘是三者中最弱的：它的原子最大，進入的電子離原子核最遠。",
        // EN (option D): Elements in a group react in a similar way, but the strength changes steadily down the group.
        "3": "同一族的元素反應方式相似，但強度會沿族逐漸變化。",
      },
    },

    // ── r3-2-q008 · mcq · foundation · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q008": {
      // EN: <p>Which group 1 metal is oxidized most easily?</p>
      stem: "<p>哪一種第 1 族金屬最容易被氧化？</p>",
      options: [
        // EN: caesium
        "銫",
        // EN: lithium
        "鋰",
        // EN: sodium
        "鈉",
        // EN: potassium
        "鉀",
      ],
      hints: [
        // EN: Oxidation of a group 1 metal: M → M<sup>+</sup> + e<sup>−</sup>. Where in the group is the outer electron held least strongly?
        "第 1 族金屬的氧化：M → M<sup>+</sup> + e<sup>−</sup>。在族中哪個位置的外層電子被抓得最不牢？",
      ],
      // EN: <p>Down group 1 the outer electron is further from the nucleus and more shielded, so it is lost more easily. <strong>Caesium</strong> is the lowest in the group of those listed, so it is oxidized most easily.</p>
      solution: "<p>第 1 族越往下，外層電子離原子核越遠，受到的屏蔽也越多，所以更容易失去。在所列的金屬中，<strong>銫</strong>在族中位置最低，所以最容易被氧化。</p>",
      misconception: {
        // EN (option B): Lithium has the smallest atom in the group. Its outer electron is held most strongly, so it is the hardest to oxidize.
        "1": "鋰的原子是族中最小的。它的外層電子被抓得最緊，所以最難被氧化。",
        // EN (option C): Sodium is easier to oxidize than lithium, but there are larger atoms further down the group.
        "2": "鈉比鋰容易被氧化，但族中越往下還有更大的原子。",
        // EN (option D): Potassium is not at the bottom of this list. Ease of oxidation keeps increasing down the group.
        "3": "鉀不是這個列表中最下面的。越往下，被氧化的難易程度持續增加。",
      },
    },

    // ── r3-2-q009 · multi · foundation · SL · Reactivity 3.2.4 · 1 mark
    "r3-2-q009": {
      // EN: <p>Which metals release hydrogen gas when added to dilute hydrochloric acid? Select all that apply.</p>
      stem: "<p>哪些金屬加進稀氫氯酸時會釋出氫氣？選出所有正確選項。</p>",
      options: [
        // EN: magnesium
        "鎂",
        // EN: zinc
        "鋅",
        // EN: copper
        "銅",
        // EN: iron
        "鐵",
        // EN: silver
        "銀",
      ],
      hints: [
        // EN: Find hydrogen in the activity series. Only metals above it react.
        "在活潑性序列中找出氫。只有位於它上面的金屬才會反應。",
      ],
      // EN: <p>Metals above hydrogen in the activity series reduce H<sup>+</sup> ions to H<sub>2</sub>: <strong>magnesium, zinc and iron</strong>. Copper and silver are below hydrogen and do not react.</p>
      solution: "<p>位於活潑性序列中氫上面的金屬能把 H<sup>+</sup> 離子還原為 H<sub>2</sub>：<strong>鎂、鋅和鐵</strong>。銅和銀位於氫下面，不會反應。</p>",
      misconception: {
        // EN (option C): Copper is below hydrogen in the activity series. It cannot reduce H<sup>+</sup> ions, so it does not react with dilute acids.
        "2": "銅在活潑性序列中位於氫下面。它不能還原 H<sup>+</sup> 離子，所以不與稀酸反應。",
        // EN (option E): Silver is below hydrogen in the activity series, so it does not release hydrogen from dilute acids.
        "4": "銀在活潑性序列中位於氫下面，所以不會從稀酸中釋出氫。",
      },
    },

    // ── r3-2-q010 · mcq · foundation · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q010": {
      // EN: <p>In any electrochemical cell, voltaic or electrolytic, what happens at the anode?</p>
      stem: "<p>在任何電化電池（伏打電池或電解池）中，陽極上發生甚麼？</p>",
      options: [
        // EN: reduction
        "還原",
        // EN: oxidation
        "氧化",
        // EN: It is always the negative electrode.
        "它永遠是負極。",
        // EN: It is always the positive electrode.
        "它永遠是正極。",
      ],
      hints: [
        // EN: The anode and the cathode are named by the process at each one, not by the sign.
        "陽極和陰極是按各自發生的過程命名，而不是按正負極性。",
      ],
      // EN: <p><strong>Oxidation</strong> always happens at the anode, and reduction at the cathode. The signs differ between voltaic and electrolytic cells.</p>
      solution: "<p><strong>氧化</strong>永遠發生在陽極，還原發生在陰極。伏打電池和電解池的正負極性則不同。</p>",
      misconception: {
        // EN (option A): Reduction happens at the cathode.
        "0": "還原發生在陰極。",
        // EN (option C): The anode is negative in a voltaic cell but positive in an electrolytic cell. The sign changes; the process does not.
        "2": "陽極在伏打電池中是負極，在電解池中是正極。正負極性會改變，過程則不變。",
        // EN (option D): The anode is positive in an electrolytic cell, but negative in a voltaic cell.
        "3": "陽極在電解池中是正極，但在伏打電池中是負極。",
      },
    },

    // ── r3-2-q011 · mcq · foundation · SL · Reactivity 3.2.8 · 1 mark
    "r3-2-q011": {
      // EN: <p>Molten potassium bromide is electrolysed with inert electrodes. What is formed at each electrode?</p>
      stem: "<p>用惰性電極電解熔融溴化鉀。每個電極上形成甚麼？</p>",
      options: [
        // EN: cathode: bromine; anode: potassium
        "陰極：溴；陽極：鉀",
        // EN: cathode: hydrogen; anode: bromine
        "陰極：氫；陽極：溴",
        // EN: cathode: potassium; anode: oxygen
        "陰極：鉀；陽極：氧",
        // EN: cathode: potassium; anode: bromine
        "陰極：鉀；陽極：溴",
      ],
      hints: [
        // EN: A molten salt contains only its own ions. Which ion goes to the negative electrode?
        "熔融鹽只含有它自己的離子。哪種離子移向負極？",
      ],
      // EN: <p>K<sup>+</sup> ions move to the cathode (−) and are reduced: <span class="chem">K+ + e- -> K</span>. Br<sup>−</sup> ions move to the anode (+) and are oxidized: <span class="chem">2Br- -> Br2 + 2e-</span>. So <strong>potassium at the cathode and bromine at the anode</strong>.</p>
      solution: "<p>K<sup>+</sup> 離子移向陰極 (−) 並被還原：<span class=\"chem\">K+ + e- -> K</span>。Br<sup>−</sup> 離子移向陽極 (+) 並被氧化：<span class=\"chem\">2Br- -> Br2 + 2e-</span>。所以是<strong>陰極得到鉀，陽極得到溴</strong>。</p>",
      misconception: {
        // EN (option A): The cathode is negative, so it attracts the positive K<sup>+</sup> ions, which gain electrons there.
        "0": "陰極是負極，所以吸引帶正電的 K<sup>+</sup> 離子，K<sup>+</sup> 在那裏得到電子。",
        // EN (option B): There is no water in a molten salt, so there is nothing to form hydrogen. Only K<sup>+</sup> and Br<sup>−</sup> are present.
        "1": "熔融鹽中沒有水，所以沒有東西可以生成氫。只有 K<sup>+</sup> 和 Br<sup>−</sup>。",
        // EN (option C): A molten salt has no water, so oxygen cannot form. The only anions are Br<sup>−</sup>.
        "2": "熔融鹽中沒有水，所以不能生成氧。唯一的陰離子是 Br<sup>−</sup>。",
      },
    },

    // ── r3-2-q012 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q012": {
      // EN: <p>Propan-2-ol is heated with acidified potassium dichromate(VI). What is the organic product?</p>
      stem: "<p>把丙-2-醇與酸化的重鉻(VI)酸鉀一起加熱。有機產物是甚麼？</p>",
      options: [
        // EN: propanal
        "丙醛",
        // EN: propanone
        "丙酮",
        // EN: propanoic acid
        "丙酸",
        // EN: No reaction: propan-2-ol is not oxidized.
        "沒有反應：丙-2-醇不會被氧化。",
      ],
      hints: [
        // EN: Is propan-2-ol primary, secondary or tertiary?
        "丙-2-醇是一級、二級還是三級醇？",
      ],
      // EN: <p>Propan-2-ol is a secondary alcohol, so it is oxidized to a ketone: <span class="chem">CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O</span>. The product is <strong>propanone</strong>.</p>
      solution: "<p>丙-2-醇是二級醇，所以被氧化為酮：<span class=\"chem\">CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O</span>。產物是<strong>丙酮</strong>。</p>",
      misconception: {
        // EN (option A): An aldehyde comes from a primary alcohol. Propan-2-ol is secondary: its OH is on the middle carbon.
        "0": "醛由一級醇得來。丙-2-醇是二級醇：它的 OH 在中間的碳上。",
        // EN (option C): A carboxylic acid comes from a primary alcohol heated under reflux. A secondary alcohol stops at the ketone.
        "2": "羧酸由一級醇加熱回流得來。二級醇只會停留在酮的階段。",
        // EN (option D): Tertiary alcohols are not oxidized. Propan-2-ol is secondary: its C–OH carbon has one H atom, so it can be oxidized.
        "3": "三級醇不會被氧化。丙-2-醇是二級醇：它的 C–OH 碳上有一個 H 原子，所以可以被氧化。",
      },
    },

    // ── r3-2-q013 · mcq · foundation · SL · Reactivity 3.2.11 · 1 mark
    "r3-2-q013": {
      // EN: <p>Ethene and hydrogen are passed over a heated nickel catalyst. What is the product?</p>
      stem: "<p>把乙烯和氫通過加熱的鎳催化劑。產物是甚麼？</p>",
      options: [
        // EN: ethanol
        "乙醇",
        // EN: ethane
        "乙烷",
        // EN: ethyne
        "乙炔",
        // EN: poly(ethene)
        "聚乙烯",
      ],
      hints: [
        // EN: Hydrogen adds across the C=C double bond.
        "氫加在 C=C 雙鍵上。",
      ],
      // EN: <p><span class="chem">CH2=CH2 + H2 -> CH3CH3</span>. Hydrogen adds across the double bond and the product is <strong>ethane</strong>. Ethene has been reduced.</p>
      solution: "<p><span class=\"chem\">CH2=CH2 + H2 -> CH3CH3</span>。氫加在雙鍵上，產物是<strong>乙烷</strong>。乙烯被還原了。</p>",
      misconception: {
        // EN (option A): Ethanol forms when ethene reacts with water (steam), not with hydrogen.
        "0": "乙醇是乙烯與水（蒸氣）反應形成的，不是與氫反應。",
        // EN (option C): Ethyne has a triple bond: it is more unsaturated than ethene. Adding hydrogen lowers the degree of unsaturation.
        "2": "乙炔有三鍵：它比乙烯更不飽和。加氫會降低不飽和度。",
        // EN (option D): Poly(ethene) forms when ethene molecules add to each other. With hydrogen, H<sub>2</sub> adds across the double bond.
        "3": "聚乙烯是乙烯分子互相加成形成的。與氫反應時，H<sub>2</sub> 加在雙鍵上。",
      },
    },

    // ── r3-2-q014 · mcq · foundation · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q014": {
      // EN: <p>Propanone is reduced by a source of hydride ions. What is the product?</p>
      stem: "<p>丙酮被氫負離子的來源還原。產物是甚麼？</p>",
      options: [
        // EN: propan-2-ol
        "丙-2-醇",
        // EN: propan-1-ol
        "丙-1-醇",
        // EN: propanal
        "丙醛",
        // EN: propanoic acid
        "丙酸",
      ],
      hints: [
        // EN: A ketone is reduced to which type of alcohol?
        "酮被還原為哪一類醇？",
      ],
      // EN: <p>A ketone is reduced to a secondary alcohol: <span class="chem">CH3COCH3 + 2[H] -> CH3CH(OH)CH3</span>. The product is <strong>propan-2-ol</strong>.</p>
      solution: "<p>酮被還原為二級醇：<span class=\"chem\">CH3COCH3 + 2[H] -> CH3CH(OH)CH3</span>。產物是<strong>丙-2-醇</strong>。</p>",
      misconception: {
        // EN (option B): The C=O group in propanone is on the middle carbon. The OH ends up on that same carbon.
        "1": "丙酮中的 C=O 基在中間的碳上。OH 最終也在那個碳上。",
        // EN (option C): Propanal is an isomer of propanone, not a reduction product. Reduction adds hydrogen.
        "2": "丙醛是丙酮的同分異構體，不是還原產物。還原是加氫。",
        // EN (option D): Propanoic acid would be an oxidation product, and propanone cannot give it anyway.
        "3": "丙酸會是氧化產物，而且丙酮也不能生成丙酸。",
      },
    },

    // ── r3-2-q015 · mcq · foundation · SL · Reactivity 3.2.6 · 1 mark
    "r3-2-q015": {
      // EN: <p>How do electrons move in a working voltaic cell?</p>
      stem: "<p>在運作中的伏打電池裏，電子怎樣移動？</p>",
      options: [
        // EN: from the anode to the cathode through the external wire
        "經外導線由陽極流向陰極",
        // EN: from the cathode to the anode through the external wire
        "經外導線由陰極流向陽極",
        // EN: from the anode to the cathode through the salt bridge
        "經鹽橋由陽極流向陰極",
        // EN: through the solutions from one electrode to the other
        "經溶液由一個電極流向另一個電極",
      ],
      hints: [
        // EN: Where are electrons released, and what can carry electrons?
        "電子在哪裏釋出？甚麼可以傳導電子？",
      ],
      // EN: <p>Oxidation at the anode releases electrons. They flow <strong>through the external wire to the cathode</strong>, where they are used in reduction. Ions, not electrons, move in the solutions and in the salt bridge.</p>
      solution: "<p>陽極的氧化釋出電子。電子<strong>經外導線流向陰極</strong>，在那裏用於還原。在溶液和鹽橋中移動的是離子，不是電子。</p>",
      misconception: {
        // EN (option B): Electrons are released by oxidation at the anode, so they leave from the anode.
        "1": "電子由陽極的氧化釋出，所以是從陽極出發。",
        // EN (option C): Electrons never travel through the salt bridge. Ions move in the salt bridge.
        "2": "電子從不經過鹽橋。在鹽橋中移動的是離子。",
        // EN (option D): Electrons cannot travel through a solution. In the solutions the charge is carried by ions.
        "3": "電子不能通過溶液。在溶液中，電荷由離子傳導。",
      },
    },

    // ── r3-2-q016 · order · foundation · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q016": {
      // EN: <p>Put these steps for writing a half-equation in acidic solution in the correct order.</p>
      stem: "<p>把在酸性溶液中寫半方程式的步驟按正確次序排列。</p>",
      options: [
        // EN: Write the species that changes and what it becomes.
        "寫出發生變化的物種和它變成的物種。",
        // EN: Balance the atoms other than oxygen and hydrogen.
        "配平氧和氫以外的原子。",
        // EN: Balance oxygen by adding H<sub>2</sub>O.
        "加 H<sub>2</sub>O 來配平氧。",
        // EN: Balance hydrogen by adding H<sup>+</sup>.
        "加 H<sup>+</sup> 來配平氫。",
        // EN: Balance the charge by adding electrons.
        "加電子來配平電荷。",
      ],
      hints: [
        // EN: Adding H<sub>2</sub>O brings in hydrogen atoms too. So which comes first, the water or the H<sup>+</sup>?
        "加 H<sub>2</sub>O 也會帶來氫原子。所以水和 H<sup>+</sup> 哪個先加？",
      ],
      // EN: <p>Species → other atoms → O with H<sub>2</sub>O → H with H<sup>+</sup> → charge with e<sup>−</sup>. Water must be added before H<sup>+</sup>, because water adds hydrogen atoms that the H<sup>+</sup> step then balances. Electrons always come last.</p>
      solution: "<p>物種 → 其他原子 → 用 H<sub>2</sub>O 配平 O → 用 H<sup>+</sup> 配平 H → 用 e<sup>−</sup> 配平電荷。必須先加水再加 H<sup>+</sup>，因為水帶來氫原子，再由 H<sup>+</sup> 的步驟來配平。電子永遠最後才加。</p>",
    },

    // ── r3-2-q017 · mcq · exam · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q017": {
      // EN: <p>Which reaction is <strong>not</strong> a redox reaction?</p>
      stem: "<p>哪一個反應<strong>不是</strong>氧化還原反應？</p>",
      options: [
        // EN: <span class="chem">2Mg + O2 -> 2MgO</span>
        "<span class=\"chem\">2Mg + O2 -> 2MgO</span>",
        // EN: <span class="chem">Cl2 + 2KI -> 2KCl + I2</span>
        "<span class=\"chem\">Cl2 + 2KI -> 2KCl + I2</span>",
        // EN: <span class="chem">CaCO3 -> CaO + CO2</span>
        "<span class=\"chem\">CaCO3 -> CaO + CO2</span>",
        // EN: <span class="chem">Zn + CuSO4 -> ZnSO4 + Cu</span>
        "<span class=\"chem\">Zn + CuSO4 -> ZnSO4 + Cu</span>",
      ],
      hints: [
        // EN: Assign oxidation states on both sides of each equation.
        "為每條方程式兩邊的原子指定氧化態。",
        // EN: Look for the one in which no oxidation state changes.
        "找出沒有任何氧化態改變的那一個。",
      ],
      // EN: <p>In <span class="chem">CaCO3 -> CaO + CO2</span>, Ca stays +2, C stays +4 and O stays −2. No oxidation state changes, so it is <strong>not redox</strong> (it is a thermal decomposition). In each of the other reactions an element becomes part of a compound or the reverse, so oxidation states change.</p>
      solution: "<p>在 <span class=\"chem\">CaCO3 -> CaO + CO2</span> 中，Ca 保持 +2，C 保持 +4，O 保持 −2。沒有氧化態改變，所以它<strong>不是氧化還原反應</strong>（這是熱分解）。其他每個反應中，都有元素成為化合物的一部分，或者相反，所以氧化態有改變。</p>",
      misconception: {
        // EN (option A): Mg goes from 0 to +2 and O from 0 to −2: this is redox. Any reaction of an element that ends up in a compound is redox.
        "0": "Mg 由 0 變為 +2，O 由 0 變為 −2：這是氧化還原反應。凡是單質變成化合物的反應都是氧化還原反應。",
        // EN (option B): Cl goes from 0 to −1 and I from −1 to 0: this is redox.
        "1": "Cl 由 0 變為 −1，I 由 −1 變為 0：這是氧化還原反應。",
        // EN (option D): Zn goes from 0 to +2 and Cu from +2 to 0: this is redox.
        "3": "Zn 由 0 變為 +2，Cu 由 +2 變為 0：這是氧化還原反應。",
      },
    },

    // ── r3-2-q018 · numeric · exam · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q018": {
      // EN: <p>Dichromate(VI) ions are reduced to chromium(III) ions in acidic solution. Deduce the balanced half-equation. How many H<sup>+</sup> ions appear in it?</p>
      stem: "<p>在酸性溶液中，重鉻(VI)酸根離子被還原為鉻(III)離子。推導配平後的半方程式。其中出現多少個 H<sup>+</sup> 離子？</p>",
      hints: [
        // EN: Two Cr atoms on the left means 2Cr<sup>3+</sup> on the right. Then balance 7 O atoms with water.
        "左邊有兩個 Cr 原子，所以右邊是 2Cr<sup>3+</sup>。然後用水配平 7 個 O 原子。",
        // EN: 7H<sub>2</sub>O on the right contains 14 H atoms.
        "右邊的 7H<sub>2</sub>O 含有 14 個 H 原子。",
      ],
      // EN: <div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup></div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><p>There are <strong>14</strong> H<sup>+</sup> ions. Charge check: −2 + 14 − 6 = +6 on the left, and 2(+3) = +6 on the right.</p>
      solution: "<div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup></div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><p>共有 <strong>14</strong> 個 H<sup>+</sup> 離子。電荷檢查：左邊是 −2 + 14 − 6 = +6，右邊是 2(+3) = +6。</p>",
    },

    // ── r3-2-q019 · short · exam · SL · Reactivity 3.2.2 · 3 marks
    "r3-2-q019": {
      // EN: <p>Acidified manganate(VII) ions, <span class="chem">MnO4-</span>, oxidize ethanedioate ions, <span class="chem">C2O4^2-</span>, to carbon dioxide. The manganese is reduced to <span class="chem">Mn^2+</span>.</p><p>Deduce the two half-equations and the overall ionic equation.</p>
      stem: "<p>酸化的錳(VII)酸根離子 <span class=\"chem\">MnO4-</span> 把乙二酸根離子 <span class=\"chem\">C2O4^2-</span> 氧化為二氧化碳。錳被還原為 <span class=\"chem\">Mn^2+</span>。</p><p>推導兩條半方程式和總離子方程式。</p>",
      hints: [
        // EN: Balance each half-equation separately: atoms, O with H<sub>2</sub>O, H with H<sup>+</sup>, charge with e<sup>−</sup>.
        "分別配平每條半方程式：先配平原子，再用 H<sub>2</sub>O 配平 O，用 H<sup>+</sup> 配平 H，用 e<sup>−</sup> 配平電荷。",
        // EN: The reduction uses 5e<sup>−</sup> and the oxidation releases 2e<sup>−</sup>. The lowest common multiple is 10.
        "還原用 5e<sup>−</sup>，氧化釋出 2e<sup>−</sup>。最小公倍數是 10。",
      ],
      // EN: <p>Multiply the reduction by 2 and the oxidation by 5, so both involve 10 electrons. Add and cancel the electrons:</p><div class="worked__math">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10e<sup>−</sup> → 2Mn<sup>2+</sup> + 8H<sub>2</sub>O</div><div class="worked__math">5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 10CO<sub>2</sub> + 10e<sup>−</sup></div><div class="worked__math">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O</div><p>Check the charge: 2(−1) + 16 + 5(−2) = +4 on the left; 2(+2) = +4 on the right.</p>
      solution: "<p>把還原乘以 2，氧化乘以 5，使兩者都涉及 10 個電子。相加並抵銷電子：</p><div class=\"worked__math\">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10e<sup>−</sup> → 2Mn<sup>2+</sup> + 8H<sub>2</sub>O</div><div class=\"worked__math\">5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 10CO<sub>2</sub> + 10e<sup>−</sup></div><div class=\"worked__math\">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O</div><p>檢查電荷：左邊是 2(−1) + 16 + 5(−2) = +4；右邊是 2(+2) = +4。</p>",
      // EN: <p>Reduction: <span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></p><p>Oxidation: <span class="chem">C2O4^2- -> 2CO2 + 2e-</span></p><p>Overall (×2 and ×5, 10 electrons): <span class="chem">2MnO4- + 16H+ + 5C2O4^2- -> 2Mn^2+ + 10CO2 + 8H2O</span></p>
      answer: "<p>還原：<span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></p><p>氧化：<span class=\"chem\">C2O4^2- -> 2CO2 + 2e-</span></p><p>總方程式（×2 和 ×5，10 個電子）：<span class=\"chem\">2MnO4- + 16H+ + 5C2O4^2- -> 2Mn^2+ + 10CO2 + 8H2O</span></p>",
      markscheme: [
        // EN: Reduction half-equation correct, with 8H<sup>+</sup>, 5e<sup>−</sup> and 4H<sub>2</sub>O.
        "還原半方程式正確，包含 8H<sup>+</sup>、5e<sup>−</sup> 和 4H<sub>2</sub>O。",
        // EN: Oxidation half-equation correct: C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2CO<sub>2</sub> + 2e<sup>−</sup>.
        "氧化半方程式正確：C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2CO<sub>2</sub> + 2e<sup>−</sup>。",
        // EN: Overall equation with the electrons cancelled: 2 : 16 : 5 → 2 : 10 : 8.
        "電子抵銷後的總方程式：2 : 16 : 5 → 2 : 10 : 8。",
      ],
    },

    // ── r3-2-q020 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q020": {
      // EN: <p>Which half-equation shows the oxidation of sulfur dioxide to sulfate ions in acidic solution?</p>
      stem: "<p>哪一條半方程式表示在酸性溶液中二氧化硫氧化為硫酸根離子？</p>",
      options: [
        // EN: <span class="chem">SO2 + 2H2O + 2e- -> SO4^2- + 4H+</span>
        "<span class=\"chem\">SO2 + 2H2O + 2e- -> SO4^2- + 4H+</span>",
        // EN: <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>
        "<span class=\"chem\">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>",
        // EN: <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 4e-</span>
        "<span class=\"chem\">SO2 + 2H2O -> SO4^2- + 4H+ + 4e-</span>",
        // EN: <span class="chem">SO2 + 4OH- -> SO4^2- + 2H2O + 2e-</span>
        "<span class=\"chem\">SO2 + 4OH- -> SO4^2- + 2H2O + 2e-</span>",
      ],
      hints: [
        // EN: S goes from +4 to +6. How many electrons is that?
        "S 由 +4 變為 +6。這是多少個電子？",
        // EN: Check the total charge on each side.
        "檢查每邊的總電荷。",
      ],
      // EN: <p>S goes from +4 in SO<sub>2</sub> to +6 in SO<sub>4</sub><sup>2−</sup>, so 2 electrons are lost. Add 2H<sub>2</sub>O for oxygen and 4H<sup>+</sup> for hydrogen. Charge: 0 on the left; −2 + 4 − 2 = 0 on the right. The answer is <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>.</p>
      solution: "<p>S 由 SO<sub>2</sub> 中的 +4 變為 SO<sub>4</sub><sup>2−</sup> 中的 +6，所以失去 2 個電子。為氧加 2H<sub>2</sub>O，為氫加 4H<sup>+</sup>。電荷：左邊是 0；右邊是 −2 + 4 − 2 = 0。答案是 <span class=\"chem\">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>。</p>",
      misconception: {
        // EN (option A): In an oxidation, electrons are lost, so they appear on the product side. Here the charge does not balance either: −2 on the left, +2 on the right.
        "0": "氧化時電子是失去的，所以出現在產物那邊。這裏電荷也不平衡：左邊是 −2，右邊是 +2。",
        // EN (option C): Count the charge: 0 on the left, but −2 + 4 − 4 = −2 on the right. Only 2 electrons are needed.
        "2": "數一數電荷：左邊是 0，但右邊是 −2 + 4 − 4 = −2。只需要 2 個電子。",
        // EN (option D): This is balanced for alkaline solution, using OH<sup>−</sup>. The question says acidic solution, so use H<sub>2</sub>O and H<sup>+</sup>.
        "3": "這是為鹼性溶液配平的，用了 OH<sup>−</sup>。題目說的是酸性溶液，所以要用 H<sub>2</sub>O 和 H<sup>+</sup>。",
      },
    },

    // ── r3-2-q021 · mcq · exam · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q021": {
      // EN: <p>Four metals, W, X, Y and Z, were each added to solutions of the nitrates of the other three metals. The results were:</p><ul><li>Y reacted with all three solutions.</li><li>X reacted with the solutions of W and of Z.</li><li>W reacted only with the solution of Z.</li><li>Z did not react with any solution.</li></ul><p>What is the order of reactivity, most reactive first?</p>
      stem: "<p>把四種金屬 W、X、Y 和 Z 分別加進另外三種金屬的硝酸鹽溶液中。結果如下：</p><ul><li>Y 與三種溶液都有反應。</li><li>X 與 W 和 Z 的溶液有反應。</li><li>W 只與 Z 的溶液有反應。</li><li>Z 與任何溶液都沒有反應。</li></ul><p>活潑性的次序是怎樣的？最活潑的排在最前。</p>",
      options: [
        // EN: Z &gt; W &gt; X &gt; Y
        "Z &gt; W &gt; X &gt; Y",
        // EN: Y &gt; X &gt; W &gt; Z
        "Y &gt; X &gt; W &gt; Z",
        // EN: Y &gt; W &gt; X &gt; Z
        "Y &gt; W &gt; X &gt; Z",
        // EN: X &gt; Y &gt; W &gt; Z
        "X &gt; Y &gt; W &gt; Z",
      ],
      hints: [
        // EN: A metal displaces another metal from a solution of its ions only if it is more reactive.
        "一種金屬只有比另一種金屬活潑，才能從那種金屬離子的溶液中把它置換出來。",
        // EN: Count how many solutions each metal reacts with.
        "數一數每種金屬與多少種溶液有反應。",
      ],
      // EN: <p>Y reacts with 3 solutions, X with 2, W with 1 and Z with none. So the activity series is <strong>Y &gt; X &gt; W &gt; Z</strong>.</p>
      solution: "<p>Y 與 3 種溶液有反應，X 與 2 種，W 與 1 種，Z 與 0 種。所以活潑性序列是 <strong>Y &gt; X &gt; W &gt; Z</strong>。</p>",
      misconception: {
        // EN (option A): This is the right sequence backwards. A metal that displaces many others is the most reactive, not the least.
        "0": "這剛好把正確的次序顛倒了。能置換許多金屬的是最活潑的金屬，而不是最不活潑的。",
        // EN (option C): X displaces W, so X must be more reactive than W.
        "2": "X 置換 W，所以 X 一定比 W 活潑。",
        // EN (option D): Y displaces X from its solution, so Y is more reactive than X.
        "3": "Y 從 X 的溶液中置換出 X，所以 Y 比 X 活潑。",
      },
    },

    // ── r3-2-q022 · mcq · exam · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q022": {
      // EN: <p>Which mixture reacts?</p>
      stem: "<p>哪一個混合物會反應？</p>",
      options: [
        // EN: iodine solution and potassium bromide solution
        "碘溶液和溴化鉀溶液",
        // EN: bromine water and potassium iodide solution
        "溴水和碘化鉀溶液",
        // EN: bromine water and potassium chloride solution
        "溴水和氯化鉀溶液",
        // EN: copper and zinc sulfate solution
        "銅和硫酸鋅溶液",
      ],
      hints: [
        // EN: A halogen oxidizes the halide ions of halogens below it in group 17.
        "鹵素能氧化第 17 族中排在它下面的鹵素的鹵離子。",
        // EN: A metal displaces only metals below it in the activity series.
        "金屬只能置換活潑性序列中排在它下面的金屬。",
      ],
      // EN: <p>Bromine is above iodine in group 17, so it oxidizes iodide ions: <span class="chem">Br2 + 2I- -> 2Br- + I2</span>. The solution turns brown as iodine forms. None of the other mixtures reacts.</p>
      solution: "<p>溴在第 17 族中位於碘之上，所以能氧化碘離子：<span class=\"chem\">Br2 + 2I- -> 2Br- + I2</span>。隨着碘形成，溶液變成棕色。其他混合物都不會反應。</p>",
      misconception: {
        // EN (option A): Iodine is lower in group 17 than bromine. It is the weaker oxidizing agent, so it cannot oxidize Br<sup>−</sup> ions.
        "0": "碘在第 17 族中的位置比溴低。它是較弱的氧化劑，所以不能氧化 Br<sup>−</sup> 離子。",
        // EN (option C): Bromine is lower in group 17 than chlorine, so it cannot oxidize Cl<sup>−</sup> ions.
        "2": "溴在第 17 族中的位置比氯低，所以不能氧化 Cl<sup>−</sup> 離子。",
        // EN (option D): Copper is less reactive than zinc, so it cannot displace zinc from its solution.
        "3": "銅比鋅不活潑，所以不能從鋅的溶液中把鋅置換出來。",
      },
    },

    // ── r3-2-q023 · short · exam · SL · Reactivity 3.2.3 · 2 marks
    "r3-2-q023": {
      // EN: <p>Explain why chlorine is a stronger oxidizing agent than iodine.</p>
      stem: "<p>解釋為甚麼氯是比碘更強的氧化劑。</p>",
      hints: [
        // EN: An oxidizing agent gains electrons.
        "氧化劑會得到電子。",
        // EN: Compare the size of the two atoms and the distance of the incoming electron from the nucleus.
        "比較兩種原子的大小，以及進入的電子離原子核的距離。",
      ],
      // EN: <p>Being a strong oxidizing agent means gaining electrons easily. Chlorine has fewer occupied shells than iodine, so the incoming electron is closer to the nucleus and less shielded. The attraction is stronger, so chlorine is reduced more easily.</p>
      solution: "<p>是強氧化劑，就是容易得到電子。氯的已佔電子層比碘少，所以進入的電子離原子核較近，受到的屏蔽也較少。吸引力較強，所以氯較容易被還原。</p>",
      // EN: <p>A chlorine atom is smaller than an iodine atom: it has fewer occupied electron shells. An electron gained by chlorine goes into a shell closer to the nucleus, with less shielding, so it is attracted more strongly. Chlorine therefore gains electrons (is reduced) more readily.</p>
      answer: "<p>氯原子比碘原子小：它的已佔電子層較少。氯得到的電子進入離原子核較近的電子層，屏蔽也較少，所以受到較強的吸引。因此氯較容易得到電子（被還原）。</p>",
      markscheme: [
        // EN: Chlorine atoms are smaller / have fewer shells, so the electron gained is closer to the nucleus (or less shielded).
        "氯原子較小 / 電子層較少，所以得到的電子離原子核較近（或受到的屏蔽較少）。",
        // EN: So there is a stronger attraction for the electron, and chlorine is reduced (gains electrons) more easily.
        "所以對電子的吸引力較強，氯較容易被還原（得到電子）。",
      ],
    },

    // ── r3-2-q024 · numeric · exam · SL · Reactivity 3.2.4 · 2 marks
    "r3-2-q024": {
      // EN: <p>0.486 g of magnesium ribbon reacts completely with excess dilute hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Calculate the volume of hydrogen produced, in dm<sup>3</sup>, measured at STP.</p>
      stem: "<p>0.486 g 鎂帶與過量稀氫氯酸完全反應：</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>計算所產生氫氣在 STP 下的體積，以 dm<sup>3</sup> 表示。</p>",
      hints: [
        // EN: Find the amount of Mg using M = 24.31 g mol<sup>−1</sup>.
        "用 M = 24.31 g mol<sup>−1</sup> 求出 Mg 的物質的量。",
        // EN: 1 mol of Mg gives 1 mol of H<sub>2</sub>. The molar volume at STP is 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "1 mol Mg 生成 1 mol H<sub>2</sub>。在 STP 下，摩爾體積是 22.7 dm<sup>3</sup> mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.486 g / 24.31 g mol<sup>−1</sup> = 0.019992 mol</div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = <i>n</i>(Mg) = 0.019992 mol</div><div class="worked__math"><i>V</i> = 0.019992 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>0.454 dm<sup>3</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.486 g / 24.31 g mol<sup>−1</sup> = 0.019992 mol</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = <i>n</i>(Mg) = 0.019992 mol</div><div class=\"worked__math\"><i>V</i> = 0.019992 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>0.454 dm<sup>3</sup></b></div>",
    },

    // ── r3-2-q025 · mcq · exam · SL · Reactivity 3.2.4 · 1 mark
    "r3-2-q025": {
      // EN: <p>Which is the ionic equation for the reaction of aluminium with dilute hydrochloric acid?</p>
      stem: "<p>哪一條是鋁與稀氫氯酸反應的離子方程式？</p>",
      options: [
        // EN: <span class="chem">Al + 3H+ -> Al^3+ + 3H</span>
        "<span class=\"chem\">Al + 3H+ -> Al^3+ + 3H</span>",
        // EN: <span class="chem">Al + 2H+ -> Al^2+ + H2</span>
        "<span class=\"chem\">Al + 2H+ -> Al^2+ + H2</span>",
        // EN: <span class="chem">2Al + 6H+ -> 2Al^3+ + 3H2</span>
        "<span class=\"chem\">2Al + 6H+ -> 2Al^3+ + 3H2</span>",
        // EN: <span class="chem">2Al + 6HCl -> 2AlCl3 + 3H2</span>
        "<span class=\"chem\">2Al + 6HCl -> 2AlCl3 + 3H2</span>",
      ],
      hints: [
        // EN: Aluminium forms Al<sup>3+</sup>. Chloride ions do not change, so leave them out.
        "鋁形成 Al<sup>3+</sup>。氯離子沒有改變，所以不用寫出來。",
      ],
      // EN: <p>Each Al loses 3 electrons and each H<sub>2</sub> needs 2. So 2Al (6 e<sup>−</sup>) reduce 6H<sup>+</sup> to 3H<sub>2</sub>: <span class="chem">2Al + 6H+ -> 2Al^3+ + 3H2</span>. Cl<sup>−</sup> is a spectator ion.</p>
      solution: "<p>每個 Al 失去 3 個電子，而每個 H<sub>2</sub> 需要 2 個。所以 2Al（6 e<sup>−</sup>）把 6H<sup>+</sup> 還原為 3H<sub>2</sub>：<span class=\"chem\">2Al + 6H+ -> 2Al^3+ + 3H2</span>。Cl<sup>−</sup> 是旁觀離子。</p>",
      misconception: {
        // EN (option A): Hydrogen is released as H<sub>2</sub> molecules, not as separate atoms.
        "0": "氫是以 H<sub>2</sub> 分子釋出，而不是單獨的原子。",
        // EN (option B): Aluminium is in group 13 and forms Al<sup>3+</sup> ions, not Al<sup>2+</sup>.
        "1": "鋁在第 13 族，形成 Al<sup>3+</sup> 離子，而不是 Al<sup>2+</sup>。",
        // EN (option D): This is balanced, but it is the full equation. An ionic equation leaves out the spectator Cl<sup>−</sup> ions.
        "3": "這條方程式已配平，但它是完整方程式。離子方程式不包括旁觀的 Cl<sup>−</sup> 離子。",
      },
    },

    // ── r3-2-q026 · mcq · exam · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q026": {
      // EN: <p>What are the signs of the anode in a voltaic cell and in an electrolytic cell?</p>
      stem: "<p>伏打電池和電解池中，陽極的正負極性分別是甚麼？</p>",
      options: [
        // EN: voltaic: positive; electrolytic: negative
        "伏打電池：正極；電解池：負極",
        // EN: voltaic: negative; electrolytic: positive
        "伏打電池：負極；電解池：正極",
        // EN: negative in both
        "兩者都是負極",
        // EN: positive in both
        "兩者都是正極",
      ],
      hints: [
        // EN: In both cells the anode is where oxidation happens. In which cell does the anode push electrons out, and in which is electron removal forced by the power supply?
        "在兩種電池中，陽極都是發生氧化的地方。哪一種電池的陽極把電子推出去？哪一種的電子是由電源迫使移走的？",
      ],
      // EN: <p>Voltaic: oxidation at the anode releases electrons into the wire, so it is <strong>negative</strong>. Electrolytic: the power supply pulls electrons away from the anode, which is connected to the positive terminal, so it is <strong>positive</strong>.</p>
      solution: "<p>伏打電池：陽極的氧化把電子釋出到導線中，所以是<strong>負極</strong>。電解池：電源把電子從陽極拉走，陽極連接到正極，所以是<strong>正極</strong>。</p>",
      misconception: {
        // EN (option A): This is the wrong way round. In a voltaic cell the anode releases electrons into the wire, so it is negative.
        "0": "這剛好弄反了。在伏打電池中，陽極把電子釋出到導線中，所以是負極。",
        // EN (option C): In an electrolytic cell the anode is connected to the positive terminal of the supply, to pull electrons from the anions.
        "2": "在電解池中，陽極連接到電源的正極，以便從陰離子拉走電子。",
        // EN (option D): In a voltaic cell, oxidation at the anode pushes electrons out into the wire, making it the negative electrode.
        "3": "在伏打電池中，陽極的氧化把電子推出到導線中，使它成為負極。",
      },
    },

    // ── r3-2-q027 · multi · exam · SL · Reactivity 3.2.6 · 2 marks
    "r3-2-q027": {
      // EN: <p>A voltaic cell is made from a nickel electrode in <span class="chem">Ni^2+(aq)</span> and a silver electrode in <span class="chem">Ag+(aq)</span>, joined by a wire and a salt bridge of <span class="chem">KNO3(aq)</span>. Nickel is above silver in the activity series. Which statements are correct? Select all that apply.</p>
      stem: "<p>一個伏打電池由浸在 <span class=\"chem\">Ni^2+(aq)</span> 中的鎳電極和浸在 <span class=\"chem\">Ag+(aq)</span> 中的銀電極組成，以導線和 <span class=\"chem\">KNO3(aq)</span> 鹽橋連接。鎳在活潑性序列中位於銀之上。哪些陳述正確？選出所有正確選項。</p>",
      options: [
        // EN: Nickel is the anode.
        "鎳是陽極。",
        // EN: Electrons flow from the silver electrode to the nickel electrode in the wire.
        "電子在導線中由銀電極流向鎳電極。",
        // EN: The mass of the silver electrode increases.
        "銀電極的質量增加。",
        // EN: Nitrate ions in the salt bridge move towards the nickel half-cell.
        "鹽橋中的硝酸根離子移向鎳半電池。",
        // EN: Silver ions are oxidized.
        "銀離子被氧化。",
      ],
      hints: [
        // EN: The more reactive metal is oxidized and is the anode.
        "較活潑的金屬被氧化，是陽極。",
        // EN: Positive Ni<sup>2+</sup> ions build up in the anode compartment. Which ions from the salt bridge balance them?
        "帶正電的 Ni<sup>2+</sup> 離子在陽極一邊積聚。鹽橋中的哪些離子可以平衡它們？",
      ],
      // EN: <p>Ni is more reactive, so it is oxidized at the anode: <span class="chem">Ni -> Ni^2+ + 2e-</span>. Electrons flow through the wire to silver, where <span class="chem">Ag+ + e- -> Ag</span> deposits silver, so its mass increases. NO<sub>3</sub><sup>−</sup> ions move towards the nickel half-cell to balance the new Ni<sup>2+</sup> ions.</p>
      solution: "<p>Ni 較活潑，所以在陽極被氧化：<span class=\"chem\">Ni -> Ni^2+ + 2e-</span>。電子經導線流向銀，<span class=\"chem\">Ag+ + e- -> Ag</span> 使銀沉積，所以它的質量增加。NO<sub>3</sub><sup>−</sup> 離子移向鎳半電池，以平衡新生成的 Ni<sup>2+</sup> 離子。</p>",
      misconception: {
        // EN (option B): Nickel is oxidized and releases electrons, so electrons flow from nickel to silver.
        "1": "鎳被氧化並釋出電子，所以電子由鎳流向銀。",
        // EN (option E): Silver ions gain electrons: Ag<sup>+</sup> + e<sup>−</sup> → Ag. That is reduction.
        "4": "銀離子得到電子：Ag<sup>+</sup> + e<sup>−</sup> → Ag。這是還原。",
      },
    },

    // ── r3-2-q028 · short · exam · SL · Reactivity 3.2.6 · 4 marks
    "r3-2-q028": {
      // EN: <p>A voltaic cell is made from a zinc electrode in zinc sulfate solution and a copper electrode in copper(II) sulfate solution, joined by a wire and a salt bridge.</p><p>(a) Write the half-equation at each electrode. [2]</p><p>(b) State the direction of electron flow in the wire. [1]</p><p>(c) State the purpose of the salt bridge. [1]</p>
      stem: "<p>一個伏打電池由浸在硫酸鋅溶液中的鋅電極和浸在硫酸銅(II)溶液中的銅電極組成，以導線和鹽橋連接。</p><p>(a) 寫出每個電極上的半方程式。[2]</p><p>(b) 說明導線中電子流動的方向。[1]</p><p>(c) 說明鹽橋的作用。[1]</p>",
      hints: [
        // EN: Zinc is above copper in the activity series.
        "鋅在活潑性序列中位於銅之上。",
        // EN: Electrons cannot pass through solutions. So what moves in the salt bridge?
        "電子不能通過溶液。那麼在鹽橋中移動的是甚麼？",
      ],
      // EN: <p>Zinc is more reactive, so it is oxidized (anode, negative). Copper(II) ions are reduced at the copper cathode. Electrons travel in the wire from zinc to copper. The salt bridge allows ions (not electrons) to move, completing the circuit and balancing the charges in the two solutions.</p>
      solution: "<p>鋅較活潑，所以被氧化（陽極，負極）。銅(II)離子在銅陰極被還原。電子在導線中由鋅流向銅。鹽橋讓離子（不是電子）移動，使電路完整，並平衡兩種溶液中的電荷。</p>",
      // EN: <p>(a) Anode (zinc): <span class="chem">Zn -> Zn^2+ + 2e-</span>. Cathode (copper): <span class="chem">Cu^2+ + 2e- -> Cu</span>.</p><p>(b) From the zinc electrode to the copper electrode.</p><p>(c) It lets ions move between the half-cells, which completes the circuit and keeps each solution electrically neutral.</p>
      answer: "<p>(a) 陽極（鋅）：<span class=\"chem\">Zn -> Zn^2+ + 2e-</span>。陰極（銅）：<span class=\"chem\">Cu^2+ + 2e- -> Cu</span>。</p><p>(b) 由鋅電極流向銅電極。</p><p>(c) 它讓離子在兩個半電池之間移動，使電路完整，並保持每種溶液電中性。</p>",
      markscheme: [
        // EN: Zn → Zn<sup>2+</sup> + 2e<sup>−</sup> at the zinc electrode (anode).
        "鋅電極（陽極）：Zn → Zn<sup>2+</sup> + 2e<sup>−</sup>。",
        // EN: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu at the copper electrode (cathode).
        "銅電極（陰極）：Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu。",
        // EN: Electrons flow from Zn to Cu through the wire.
        "電子經導線由 Zn 流向 Cu。",
        // EN: Salt bridge: allows ions to flow / completes the circuit / maintains electrical neutrality of the solutions.
        "鹽橋：讓離子流動 / 使電路完整 / 保持溶液的電中性。",
      ],
    },

    // ── r3-2-q029 · short · exam · SL · Reactivity 3.2.7 · 2 marks
    "r3-2-q029": {
      // EN: <p>In a lead–acid battery, one electrode reaction during discharge is:</p><p><span class="chem">Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-</span></p><p>Deduce the equation for the reaction at this electrode when the battery is being charged, and state whether it is now the anode or the cathode.</p>
      stem: "<p>在鉛酸電池中，放電時其中一個電極反應是：</p><p><span class=\"chem\">Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-</span></p><p>推導電池充電時這個電極上的反應方程式，並說明它此時是陽極還是陰極。</p>",
      hints: [
        // EN: Charging reverses each electrode reaction.
        "充電使每個電極反應逆轉。",
        // EN: Electrons are now gained at this electrode. What is that process called?
        "這個電極現在得到電子。這個過程叫甚麼？",
      ],
      // EN: <p>Charging forces the discharge reactions to run backwards using electrical energy. The oxidation of Pb becomes the reduction of PbSO<sub>4</sub>: <span class="chem">PbSO4 + 2e- -> Pb + SO4^2-</span>. Reduction happens at the cathode, so this electrode, the anode during discharge, is the cathode during charging.</p>
      solution: "<p>充電是利用電能迫使放電反應逆向進行。Pb 的氧化變成 PbSO<sub>4</sub> 的還原：<span class=\"chem\">PbSO4 + 2e- -> Pb + SO4^2-</span>。還原發生在陰極，所以這個電極在放電時是陽極，充電時是陰極。</p>",
      // EN: <p><span class="chem">PbSO4(s) + 2e- -> Pb(s) + SO4^2-(aq)</span>. This is a reduction, so during charging this electrode is the <strong>cathode</strong>.</p>
      answer: "<p><span class=\"chem\">PbSO4(s) + 2e- -> Pb(s) + SO4^2-(aq)</span>。這是還原，所以充電時這個電極是<strong>陰極</strong>。</p>",
      markscheme: [
        // EN: The equation reversed: PbSO<sub>4</sub> + 2e<sup>−</sup> → Pb + SO<sub>4</sub><sup>2−</sup>.
        "方程式逆轉：PbSO<sub>4</sub> + 2e<sup>−</sup> → Pb + SO<sub>4</sub><sup>2−</sup>。",
        // EN: Cathode, because reduction now takes place there.
        "陰極，因為現在在那裏發生還原。",
      ],
    },

    // ── r3-2-q030 · mcq · exam · SL · Reactivity 3.2.7 · 1 mark
    "r3-2-q030": {
      // EN: <p>What is an advantage of a secondary (rechargeable) cell compared with a primary cell?</p>
      stem: "<p>與原電池相比，蓄電池（可充電電池）有甚麼優點？</p>",
      options: [
        // EN: It produces electricity without a chemical reaction.
        "它不需要化學反應就能產生電力。",
        // EN: It never needs to be replaced.
        "它永遠不需要更換。",
        // EN: It can be recharged and used many times, so fewer cells are thrown away.
        "它可以充電並重複使用多次，所以被丟棄的電池較少。",
        // EN: It runs for as long as fuel is supplied to it.
        "只要不斷供應燃料，它就能一直運作。",
      ],
      hints: [
        // EN: What does "rechargeable" let you do?
        "「可充電」讓你可以做甚麼？",
      ],
      // EN: <p>A secondary cell’s reactions can be reversed by applying electrical energy, so it is <strong>recharged and reused</strong>. That means less waste and lower long-term cost, although it usually costs more to buy and its capacity falls with use.</p>
      solution: "<p>蓄電池的反應可以藉施加電能而逆轉，所以可以<strong>充電和重複使用</strong>。這表示廢物較少，長遠成本較低；不過它通常購買價錢較貴，容量也會隨使用而下降。</p>",
      misconception: {
        // EN (option A): Every cell, primary or secondary, produces electricity from a redox reaction.
        "0": "每種電池，不論是原電池還是蓄電池，都是由氧化還原反應產生電力。",
        // EN (option B): A secondary cell can be recharged many times, but its performance falls over many cycles and it is eventually replaced.
        "1": "蓄電池可以充電多次，但經過許多次循環後性能會下降，最終仍需更換。",
        // EN (option D): That describes a fuel cell, which uses a continuous supply of fuel.
        "3": "這描述的是燃料電池，它使用持續供應的燃料。",
      },
    },

    // ── r3-2-q031 · mcq · exam · SL · Reactivity 3.2.8 · 1 mark
    "r3-2-q031": {
      // EN: <p>Why does molten sodium chloride conduct electricity although solid sodium chloride does not?</p>
      stem: "<p>為甚麼熔融氯化鈉能導電，而固態氯化鈉不能？</p>",
      options: [
        // EN: In the molten salt the electrons are free to move.
        "在熔融鹽中，電子可自由移動。",
        // EN: Melting breaks the molecules into ions.
        "熔化使分子分解為離子。",
        // EN: The solid contains no ions.
        "固體中沒有離子。",
        // EN: In the molten salt the ions are free to move.
        "在熔融鹽中，離子可自由移動。",
      ],
      hints: [
        // EN: What carries the charge in the melt? What stops it moving in the solid?
        "熔融物中是甚麼傳導電荷？固體中是甚麼使它不能移動？",
      ],
      // EN: <p>Both the solid and the melt are made of Na<sup>+</sup> and Cl<sup>−</sup> ions. In the solid they are fixed in the lattice. In the melt the <strong>ions are mobile</strong>, so they move to the electrodes and carry the current.</p>
      solution: "<p>固體和熔融物都是由 Na<sup>+</sup> 和 Cl<sup>−</sup> 離子組成。在固體中，離子固定在晶格裏。在熔融物中，<strong>離子可以流動</strong>，所以能移向電極並傳導電流。</p>",
      misconception: {
        // EN (option A): Electrons do not travel through the melt. The current in a molten salt is carried by moving ions.
        "0": "電子不會經過熔融物。熔融鹽中的電流由移動的離子傳導。",
        // EN (option B): Sodium chloride is ionic in the solid too. It has no molecules; melting only lets the ions move.
        "1": "氯化鈉在固態時也是離子化合物。它沒有分子；熔化只是讓離子可以移動。",
        // EN (option C): Solid sodium chloride is made of ions, but they are held in fixed positions in the lattice.
        "2": "固態氯化鈉是由離子組成的，但離子固定在晶格的位置上。",
      },
    },

    // ── r3-2-q032 · short · exam · SL · Reactivity 3.2.8 · 3 marks
    "r3-2-q032": {
      // EN: <p>Molten lead(II) bromide is electrolysed using graphite electrodes.</p><p>Write the half-equation at each electrode and state which electrode is connected to the negative terminal of the power supply.</p>
      stem: "<p>用石墨電極電解熔融溴化鉛(II)。</p><p>寫出每個電極上的半方程式，並說明哪一個電極連接到電源的負極。</p>",
      hints: [
        // EN: Positive ions go to the negative electrode.
        "正離子移向負極。",
        // EN: Bromine is diatomic.
        "溴是雙原子分子。",
      ],
      // EN: <p>Pb<sup>2+</sup> ions move to the negative electrode (cathode) and are reduced to molten lead. Br<sup>−</sup> ions move to the positive electrode (anode) and are oxidized to bromine, seen as brown vapour.</p>
      solution: "<p>Pb<sup>2+</sup> 離子移向負極（陰極），被還原為熔融的鉛。Br<sup>−</sup> 離子移向正極（陽極），被氧化為溴，可見到棕色蒸氣。</p>",
      // EN: <p>Cathode: <span class="chem">Pb^2+ + 2e- -> Pb</span>. Anode: <span class="chem">2Br- -> Br2 + 2e-</span>. The cathode is connected to the negative terminal.</p>
      answer: "<p>陰極：<span class=\"chem\">Pb^2+ + 2e- -> Pb</span>。陽極：<span class=\"chem\">2Br- -> Br2 + 2e-</span>。陰極連接到負極。</p>",
      markscheme: [
        // EN: Cathode: Pb<sup>2+</sup> + 2e<sup>−</sup> → Pb.
        "陰極：Pb<sup>2+</sup> + 2e<sup>−</sup> → Pb。",
        // EN: Anode: 2Br<sup>−</sup> → Br<sub>2</sub> + 2e<sup>−</sup> (accept Br<sup>−</sup> → ½Br<sub>2</sub> + e<sup>−</sup>).
        "陽極：2Br<sup>−</sup> → Br<sub>2</sub> + 2e<sup>−</sup>（接受 Br<sup>−</sup> → ½Br<sub>2</sub> + e<sup>−</sup>）。",
        // EN: The cathode (where lead forms) is negative.
        "陰極（形成鉛的電極）是負極。",
      ],
    },

    // ── r3-2-q033 · mcq · exam · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q033": {
      // EN: <p>Which method gives the best yield of ethanal from ethanol?</p>
      stem: "<p>哪一種方法能由乙醇得到最高產率的乙醛？</p>",
      options: [
        // EN: Warm with acidified potassium dichromate(VI) and distil off the product as it forms.
        "與酸化的重鉻(VI)酸鉀一起溫熱，並在產物形成時蒸餾出來。",
        // EN: Heat with acidified potassium dichromate(VI) under reflux.
        "與酸化的重鉻(VI)酸鉀一起加熱回流。",
        // EN: Heat with hydrogen and a nickel catalyst.
        "與氫和鎳催化劑一起加熱。",
        // EN: Heat under reflux with excess oxidizing agent, then distil.
        "與過量氧化劑一起加熱回流，然後蒸餾。",
      ],
      hints: [
        // EN: Ethanal can be oxidized further. How do you stop that from happening?
        "乙醛可以被進一步氧化。怎樣防止這種情況發生？",
      ],
      // EN: <p>Ethanal (boiling point 20 °C) is more volatile than ethanol. If it is <strong>distilled off as soon as it forms</strong>, it leaves the oxidizing mixture before it can be oxidized to ethanoic acid.</p>
      solution: "<p>乙醛（沸點 20 °C）比乙醇容易揮發。如果<strong>一形成就蒸餾出來</strong>，它在被氧化為乙酸之前就已離開氧化混合物。</p>",
      misconception: {
        // EN (option B): Under reflux the ethanal stays in the flask and is oxidized further to ethanoic acid.
        "1": "在回流下，乙醛留在燒瓶中，被進一步氧化為乙酸。",
        // EN (option C): Hydrogen and nickel bring about reduction (hydrogenation), not oxidation.
        "2": "氫和鎳引起的是還原（氫化），不是氧化。",
        // EN (option D): Reflux with excess oxidizing agent converts ethanol all the way to ethanoic acid before you distil.
        "3": "與過量氧化劑回流，會在你蒸餾之前就把乙醇一直氧化為乙酸。",
      },
    },

    // ── r3-2-q034 · short · exam · SL · Reactivity 3.2.9 · 3 marks
    "r3-2-q034": {
      // EN: <p>Butan-1-ol is heated under reflux with excess acidified potassium dichromate(VI).</p><p>Write equations, using [O] for the oxidizing agent, for the two steps of the oxidation, and name the final organic product.</p>
      stem: "<p>把丁-1-醇與過量的酸化重鉻(VI)酸鉀一起加熱回流。</p><p>用 [O] 代表氧化劑，寫出氧化的兩個步驟的方程式，並寫出最終有機產物的名稱。</p>",
      hints: [
        // EN: A primary alcohol is oxidized first to an aldehyde, then to a carboxylic acid.
        "一級醇先被氧化為醛，再被氧化為羧酸。",
        // EN: The first step removes two H atoms, which end up in water. The second adds one O atom.
        "第一步除去兩個 H 原子，它們變成水。第二步增加一個 O 原子。",
      ],
      // EN: <p>Butan-1-ol is primary. Under reflux the intermediate butanal stays in the flask and is oxidized further. The final product is <strong>butanoic acid</strong>. Overall: <span class="chem">CH3CH2CH2CH2OH + 2[O] -> CH3CH2CH2COOH + H2O</span>. The orange dichromate turns green.</p>
      solution: "<p>丁-1-醇是一級醇。在回流下，中間產物丁醛留在燒瓶中，被進一步氧化。最終產物是<strong>丁酸</strong>。總反應：<span class=\"chem\">CH3CH2CH2CH2OH + 2[O] -> CH3CH2CH2COOH + H2O</span>。橙色的重鉻酸鹽變成綠色。</p>",
      // EN: <p><span class="chem">CH3CH2CH2CH2OH + [O] -> CH3CH2CH2CHO + H2O</span></p><p><span class="chem">CH3CH2CH2CHO + [O] -> CH3CH2CH2COOH</span></p><p>Final product: butanoic acid.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2CH2OH + [O] -> CH3CH2CH2CHO + H2O</span></p><p><span class=\"chem\">CH3CH2CH2CHO + [O] -> CH3CH2CH2COOH</span></p><p>最終產物：丁酸。</p>",
      markscheme: [
        // EN: Step 1: butan-1-ol + [O] → butanal + H<sub>2</sub>O, balanced.
        "步驟 1：丁-1-醇 + [O] → 丁醛 + H<sub>2</sub>O，已配平。",
        // EN: Step 2: butanal + [O] → butanoic acid, balanced.
        "步驟 2：丁醛 + [O] → 丁酸，已配平。",
        // EN: Final product named: butanoic acid.
        "寫出最終產物的名稱：丁酸。",
      ],
    },

    // ── r3-2-q035 · numeric · exam · SL · Reactivity 3.2.11 · 2 marks
    "r3-2-q035": {
      // EN: <p>0.150 mol of propyne, <span class="chem">CH3C≡CH</span>, is completely hydrogenated to propane. Calculate the volume of hydrogen needed, in dm<sup>3</sup>, at STP.</p>
      stem: "<p>把 0.150 mol 丙炔 <span class=\"chem\">CH3C≡CH</span> 完全氫化為丙烷。計算所需氫氣在 STP 下的體積，以 dm<sup>3</sup> 表示。</p>",
      hints: [
        // EN: A triple bond contains two π bonds. How many moles of H<sub>2</sub> does one mole of an alkyne need to become an alkane?
        "三鍵含有兩個 π 鍵。1 摩爾炔烴變成烷烴需要多少摩爾 H<sub>2</sub>？",
        // EN: Use V = n × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "使用 V = n × 22.7 dm<sup>3</sup> mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math">CH<sub>3</sub>C≡CH + 2H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub></div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = 2 × 0.150 mol = 0.300 mol</div><div class="worked__math"><i>V</i> = 0.300 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>6.81 dm<sup>3</sup></b></div>
      solution: "<div class=\"worked__math\">CH<sub>3</sub>C≡CH + 2H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub></div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 2 × 0.150 mol = 0.300 mol</div><div class=\"worked__math\"><i>V</i> = 0.300 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>6.81 dm<sup>3</sup></b></div>",
    },

    // ── r3-2-q036 · order · exam · SL · Reactivity 3.2.3 · 2 marks
    "r3-2-q036": {
      // EN: <p>A student tested four metals, P, Q, R and S, with solutions of each other’s ions:</p><ul><li>R displaced P from a solution of P ions.</li><li>P displaced Q from a solution of Q ions.</li><li>Q displaced S from a solution of S ions.</li><li>S did not displace any of the others.</li></ul><p>Put the metals in order of reactivity, most reactive first.</p>
      stem: "<p>一位學生用四種金屬 P、Q、R 和 S，分別與另外幾種金屬離子的溶液進行測試：</p><ul><li>R 從 P 離子的溶液中置換出 P。</li><li>P 從 Q 離子的溶液中置換出 Q。</li><li>Q 從 S 離子的溶液中置換出 S。</li><li>S 不能置換出其他任何金屬。</li></ul><p>把這些金屬按活潑性排序，最活潑的排在最前。</p>",
      options: [
        // EN: R
        "R",
        // EN: P
        "P",
        // EN: Q
        "Q",
        // EN: S
        "S",
      ],
      hints: [
        // EN: A metal that displaces another is more reactive than it.
        "能置換另一種金屬的金屬，比被置換的金屬活潑。",
        // EN: Chain the results: R &gt; P, P &gt; Q, Q &gt; S.
        "把結果連起來：R &gt; P，P &gt; Q，Q &gt; S。",
      ],
      // EN: <p>R &gt; P (R displaces P), P &gt; Q and Q &gt; S. So the order is <strong>R, P, Q, S</strong>.</p>
      solution: "<p>R &gt; P（R 置換 P），P &gt; Q，Q &gt; S。所以次序是 <strong>R、P、Q、S</strong>。</p>",
    },

    // ── r3-2-q037 · numeric · challenge · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q037": {
      // EN: <p>Iodine oxidizes thiosulfate ions, <span class="chem">S2O3^2-</span>, to tetrathionate ions, <span class="chem">S4O6^2-</span>. Deduce the average oxidation state of sulfur in <span class="chem">S4O6^2-</span>. Give the answer as a decimal number with its sign.</p>
      stem: "<p>碘把硫代硫酸根離子 <span class=\"chem\">S2O3^2-</span> 氧化為連四硫酸根離子 <span class=\"chem\">S4O6^2-</span>。推斷 <span class=\"chem\">S4O6^2-</span> 中硫的平均氧化態。答案以帶正負號的小數表示。</p>",
      hints: [
        // EN: The oxidation states add up to the charge, −2.
        "各氧化態的總和等於電荷 −2。",
        // EN: 4x + 6(−2) = −2.
        "4x + 6(−2) = −2.",
      ],
      // EN: <div class="worked__math">4<i>x</i> + 6(−2) = −2</div><div class="worked__math">4<i>x</i> = +10</div><div class="worked__math"><i>x</i> = <b>+2.5</b></div><p>A non-integer value is an average: the four sulfur atoms are not all in the same environment. In <span class="chem">S2O3^2-</span> the average is +2, so sulfur is oxidized from +2 to +2.5.</p>
      solution: "<div class=\"worked__math\">4<i>x</i> + 6(−2) = −2</div><div class=\"worked__math\">4<i>x</i> = +10</div><div class=\"worked__math\"><i>x</i> = <b>+2.5</b></div><p>非整數的數值是平均值：四個硫原子並不都處於相同的環境。在 <span class=\"chem\">S2O3^2-</span> 中平均值是 +2，所以硫由 +2 被氧化至 +2.5。</p>",
    },

    // ── r3-2-q038 · order · challenge · SL · Reactivity 3.2.9 · 2 marks
    "r3-2-q038": {
      // EN: <p>Put these one-carbon compounds in order of the oxidation state of the carbon atom, lowest first. (Each step is an oxidation.)</p>
      stem: "<p>把這些含一個碳的化合物按碳原子的氧化態排序，最低的排在最前。（每一步都是氧化。）</p>",
      options: [
        // EN: methane, <span class="chem">CH4</span>
        "甲烷，<span class=\"chem\">CH4</span>",
        // EN: methanol, <span class="chem">CH3OH</span>
        "甲醇，<span class=\"chem\">CH3OH</span>",
        // EN: methanal, <span class="chem">HCHO</span>
        "甲醛，<span class=\"chem\">HCHO</span>",
        // EN: methanoic acid, <span class="chem">HCOOH</span>
        "甲酸，<span class=\"chem\">HCOOH</span>",
        // EN: carbon dioxide, <span class="chem">CO2</span>
        "二氧化碳，<span class=\"chem\">CO2</span>",
      ],
      hints: [
        // EN: Use H = +1 and O = −2 and solve for C in each.
        "取 H = +1，O = −2，分別求出每個化合物中 C 的氧化態。",
        // EN: Each extra O, or each two H atoms removed, raises the carbon by 2.
        "每多一個 O，或每除去兩個 H 原子，碳的氧化態就上升 2。",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: <i>x</i> + 4 = 0, <i>x</i> = −4</div><div class="worked__math">CH<sub>3</sub>OH: <i>x</i> + 4 − 2 = 0, <i>x</i> = −2</div><div class="worked__math">HCHO: <i>x</i> + 2 − 2 = 0, <i>x</i> = 0</div><div class="worked__math">HCOOH: <i>x</i> + 2 − 4 = 0, <i>x</i> = +2</div><div class="worked__math">CO<sub>2</sub>: <i>x</i> − 4 = 0, <i>x</i> = +4</div><p>Alcohol → aldehyde → carboxylic acid is a series of oxidations, which is why these reactions use an oxidizing agent such as acidified dichromate.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>：<i>x</i> + 4 = 0，<i>x</i> = −4</div><div class=\"worked__math\">CH<sub>3</sub>OH：<i>x</i> + 4 − 2 = 0，<i>x</i> = −2</div><div class=\"worked__math\">HCHO：<i>x</i> + 2 − 2 = 0，<i>x</i> = 0</div><div class=\"worked__math\">HCOOH：<i>x</i> + 2 − 4 = 0，<i>x</i> = +2</div><div class=\"worked__math\">CO<sub>2</sub>：<i>x</i> − 4 = 0，<i>x</i> = +4</div><p>醇 → 醛 → 羧酸是一連串的氧化，所以這些反應要用酸化重鉻酸鹽這類氧化劑。</p>",
    },

    // ── r3-2-q039 · short · challenge · SL · Reactivity 3.2.2 · 3 marks
    "r3-2-q039": {
      // EN: <p>In acidic solution, bromate(V) ions, <span class="chem">BrO3-</span>, oxidize iodide ions to iodine and are themselves reduced to bromide ions.</p><p>Deduce the two half-equations and the overall ionic equation.</p>
      stem: "<p>在酸性溶液中，溴(V)酸根離子 <span class=\"chem\">BrO3-</span> 把碘離子氧化為碘，本身被還原為溴離子。</p><p>推導兩條半方程式和總離子方程式。</p>",
      hints: [
        // EN: Br goes from +5 to −1: that is 6 electrons.
        "Br 由 +5 變為 −1：即 6 個電子。",
        // EN: Multiply the iodide half-equation by 3.
        "把碘離子的半方程式乘以 3。",
      ],
      // EN: <p>Bromate: one Br each side; 3 O need 3H<sub>2</sub>O on the right; 6H<sup>+</sup> on the left; charge −1 + 6 = +5 on the left and −1 on the right, so add 6e<sup>−</sup> to the left. Iodide releases 2e<sup>−</sup> per I<sub>2</sub>, so multiply by 3 and add. Charge check: −1 + 6 − 6 = −1 on the left and −1 on the right.</p>
      solution: "<p>溴酸根：兩邊各有一個 Br；3 個 O 需要在右邊加 3H<sub>2</sub>O；左邊加 6H<sup>+</sup>；左邊的電荷是 −1 + 6 = +5，右邊是 −1，所以在左邊加 6e<sup>−</sup>。每生成一個 I<sub>2</sub>，碘離子釋出 2e<sup>−</sup>，所以乘以 3 後相加。電荷檢查：左邊是 −1 + 6 − 6 = −1，右邊是 −1。</p>",
      // EN: <p>Reduction: <span class="chem">BrO3- + 6H+ + 6e- -> Br- + 3H2O</span></p><p>Oxidation: <span class="chem">2I- -> I2 + 2e-</span></p><p>Overall: <span class="chem">BrO3- + 6H+ + 6I- -> Br- + 3I2 + 3H2O</span></p>
      answer: "<p>還原：<span class=\"chem\">BrO3- + 6H+ + 6e- -> Br- + 3H2O</span></p><p>氧化：<span class=\"chem\">2I- -> I2 + 2e-</span></p><p>總方程式：<span class=\"chem\">BrO3- + 6H+ + 6I- -> Br- + 3I2 + 3H2O</span></p>",
      markscheme: [
        // EN: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → Br<sup>−</sup> + 3H<sub>2</sub>O.
        "BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → Br<sup>−</sup> + 3H<sub>2</sub>O.",
        // EN: 2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup>.
        "2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup>.",
        // EN: Overall: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6I<sup>−</sup> → Br<sup>−</sup> + 3I<sub>2</sub> + 3H<sub>2</sub>O.
        "總方程式：BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6I<sup>−</sup> → Br<sup>−</sup> + 3I<sub>2</sub> + 3H<sub>2</sub>O。",
      ],
    },

    // ── r3-2-q040 · mcq · challenge · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q040": {
      // EN: <p>Ethanol is oxidized to ethanoic acid by acidified dichromate(VI), which is reduced to <span class="chem">Cr^3+</span>. The half-equations are:</p><p><span class="chem">Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O</span></p><p><span class="chem">CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-</span></p><p>What is the mole ratio of dichromate(VI) ions to ethanol in the overall equation?</p>
      stem: "<p>乙醇被酸化的重鉻(VI)酸鹽氧化為乙酸，重鉻酸鹽被還原為 <span class=\"chem\">Cr^3+</span>。半方程式如下：</p><p><span class=\"chem\">Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O</span></p><p><span class=\"chem\">CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-</span></p><p>在總方程式中，重鉻(VI)酸根離子與乙醇的摩爾比是多少？</p>",
      options: [
        // EN: 3 : 2
        "3 : 2",
        // EN: 2 : 3
        "2 : 3",
        // EN: 1 : 1
        "1 : 1",
        // EN: 1 : 3
        "1 : 3",
      ],
      hints: [
        // EN: Find the lowest common multiple of 6 and 4.
        "求出 6 和 4 的最小公倍數。",
      ],
      // EN: <p>The lowest common multiple of 6 and 4 is 12. So 2Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> accept 12e<sup>−</sup>, and 3CH<sub>3</sub>CH<sub>2</sub>OH release 12e<sup>−</sup>. The ratio is <strong>2 : 3</strong>: <span class="chem">2Cr2O7^2- + 3CH3CH2OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O</span>.</p>
      solution: "<p>6 和 4 的最小公倍數是 12。所以 2Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> 接受 12e<sup>−</sup>，3CH<sub>3</sub>CH<sub>2</sub>OH 釋出 12e<sup>−</sup>。摩爾比是 <strong>2 : 3</strong>：<span class=\"chem\">2Cr2O7^2- + 3CH3CH2OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O</span>。</p>",
      misconception: {
        // EN (option A): This is the right pair of numbers the wrong way round. Dichromate takes 6 electrons each and ethanol gives 4, so fewer dichromate ions are needed.
        "0": "這兩個數字是對的，但次序弄反了。每個重鉻酸根接受 6 個電子，而乙醇釋出 4 個，所以需要的重鉻酸根離子較少。",
        // EN (option C): The two half-equations transfer different numbers of electrons, 6 and 4, so they cannot combine 1 : 1.
        "2": "兩條半方程式轉移的電子數不同，分別是 6 和 4，所以不能以 1 : 1 組合。",
        // EN (option D): This is the ratio for an oxidation to ethanal (2 electrons per ethanol). Here ethanol releases 4 electrons.
        "3": "這是氧化為乙醛的比例（每個乙醇 2 個電子）。這裏乙醇釋出 4 個電子。",
      },
    },

    // ── r3-2-q041 · numeric · challenge · SL · Reactivity 3.2.4 · 3 marks
    "r3-2-q041": {
      // EN: <p>A 2.00 g sample of a powder of zinc and copper is added to excess dilute hydrochloric acid. When the reaction stops, 0.512 dm<sup>3</sup> of hydrogen has been collected, measured at STP. Calculate the percentage by mass of zinc in the powder.</p>
      stem: "<p>把 2.00 g 鋅和銅的粉末樣本加進過量稀氫氯酸中。反應停止時，收集到 0.512 dm<sup>3</sup> 氫氣（在 STP 下量度）。計算粉末中鋅的質量百分比。</p>",
      hints: [
        // EN: Only one of the two metals reacts with the acid. Which one?
        "兩種金屬之中，只有一種會與酸反應。是哪一種？",
        // EN: Find n(H<sub>2</sub>) using 22.7 dm<sup>3</sup> mol<sup>−1</sup>. Each Zn gives one H<sub>2</sub>.
        "用 22.7 dm<sup>3</sup> mol<sup>−1</sup> 求出 n(H<sub>2</sub>)。每個 Zn 生成一個 H<sub>2</sub>。",
      ],
      // EN: <div class="worked__math">Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>; copper does not react</div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.512 dm<sup>3</sup> / 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 0.022555 mol = <i>n</i>(Zn)</div><div class="worked__math"><i>m</i>(Zn) = 0.022555 mol × 65.38 g mol<sup>−1</sup> = 1.4747 g</div><div class="worked__math">% Zn = 1.4747 g / 2.00 g × 100 = <b>73.7 %</b></div>
      solution: "<div class=\"worked__math\">Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>；銅不反應</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.512 dm<sup>3</sup> / 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 0.022555 mol = <i>n</i>(Zn)</div><div class=\"worked__math\"><i>m</i>(Zn) = 0.022555 mol × 65.38 g mol<sup>−1</sup> = 1.4747 g</div><div class=\"worked__math\">Zn 的百分比 = 1.4747 g / 2.00 g × 100 = <b>73.7 %</b></div>",
    },

    // ── r3-2-q042 · multi · challenge · SL · Reactivity 3.2.7 · 2 marks
    "r3-2-q042": {
      // EN: <p>Which statements about charging a secondary cell are correct? Select all that apply.</p>
      stem: "<p>關於蓄電池的充電，哪些陳述正確？選出所有正確選項。</p>",
      options: [
        // EN: The electrode that was the anode during discharge becomes the cathode.
        "放電時是陽極的電極，充電時變成陰極。",
        // EN: Charging is non-spontaneous, so it needs an external source of electrical energy.
        "充電是非自發的，所以需要外來的電能。",
        // EN: Each electrode reaction runs in the reverse direction to discharge.
        "每個電極反應都與放電時的方向相反。",
        // EN: Charging converts chemical energy into electrical energy.
        "充電把化學能轉化為電能。",
        // EN: Oxidation still happens at the same electrode as during discharge.
        "氧化仍然發生在與放電時相同的電極上。",
      ],
      hints: [
        // EN: During charging, the cell behaves as an electrolytic cell.
        "充電時，電池相當於電解池。",
      ],
      // EN: <p>Charging reverses both electrode reactions using electrical energy from outside. The electrode that was oxidized during discharge is now reduced, so it becomes the cathode. Electrical energy is stored as chemical energy.</p>
      solution: "<p>充電利用外來的電能使兩個電極反應都逆轉。放電時被氧化的電極現在被還原，所以變成陰極。電能被儲存為化學能。</p>",
      misconception: {
        // EN (option D): That describes discharge. Charging stores energy: electrical energy is converted into chemical energy.
        "3": "這描述的是放電。充電是儲存能量：把電能轉化為化學能。",
        // EN (option E): Every electrode reaction is reversed, so the electrode where oxidation happened now has reduction.
        "4": "每個電極反應都逆轉，所以原來發生氧化的電極現在發生還原。",
      },
    },

    // ── r3-2-q043 · short · challenge · SL · Reactivity 3.2.10 · 3 marks
    "r3-2-q043": {
      // EN: <p>X, Y and Z are three isomers with the formula <span class="chem">C4H10O</span>. They are all alcohols.</p><ul><li>X is oxidized by hot acidified dichromate(VI) to <span class="chem">C4H8O</span>, which is not oxidized further, even under reflux. Reducing this product gives back X.</li><li>Y, heated under reflux with the same reagent, gives a carboxylic acid with an unbranched chain.</li><li>Z does not change the colour of the reagent.</li></ul><p>Identify X, Y and Z.</p>
      stem: "<p>X、Y 和 Z 是三種化學式為 <span class=\"chem\">C4H10O</span> 的同分異構體，它們全都是醇。</p><ul><li>X 被熱的酸化重鉻(VI)酸鹽氧化為 <span class=\"chem\">C4H8O</span>，即使在回流下也不會被進一步氧化。把這個產物還原，會得回 X。</li><li>Y 與相同的試劑一起加熱回流，生成碳鏈沒有支鏈的羧酸。</li><li>Z 不會改變該試劑的顏色。</li></ul><p>指出 X、Y 和 Z 是甚麼。</p>",
      hints: [
        // EN: A product that cannot be oxidized further, and that is reduced back to a secondary alcohol, is a ketone.
        "不能被進一步氧化、又能被還原回二級醇的產物是酮。",
        // EN: Which C<sub>4</sub>H<sub>10</sub>O alcohol has no H atom on the carbon bonded to OH?
        "哪一種 C<sub>4</sub>H<sub>10</sub>O 的醇，在連着 OH 的碳上沒有 H 原子？",
      ],
      // EN: <p>X gives a ketone (C<sub>4</sub>H<sub>8</sub>O) that cannot be oxidized further, so X is secondary: butan-2-ol. Y gives an unbranched carboxylic acid, so it is the unbranched primary alcohol butan-1-ol. Z does not react, so it is tertiary: 2-methylpropan-2-ol. (The fourth isomer, 2-methylpropan-1-ol, is primary but branched.)</p>
      solution: "<p>X 生成不能被進一步氧化的酮 (C<sub>4</sub>H<sub>8</sub>O)，所以 X 是二級醇：丁-2-醇。Y 生成沒有支鏈的羧酸，所以它是沒有支鏈的一級醇丁-1-醇。Z 不反應，所以它是三級醇：2-甲基丙-2-醇。（第四種異構體 2-甲基丙-1-醇是一級醇，但有支鏈。）</p>",
      // EN: <p>X: butan-2-ol, <span class="chem">CH3CH(OH)CH2CH3</span> (a secondary alcohol, oxidized to butanone).</p><p>Y: butan-1-ol, <span class="chem">CH3CH2CH2CH2OH</span> (primary, oxidized to butanoic acid).</p><p>Z: 2-methylpropan-2-ol, <span class="chem">(CH3)3COH</span> (tertiary, not oxidized).</p>
      answer: "<p>X：丁-2-醇 <span class=\"chem\">CH3CH(OH)CH2CH3</span>（二級醇，氧化為丁酮）。</p><p>Y：丁-1-醇 <span class=\"chem\">CH3CH2CH2CH2OH</span>（一級醇，氧化為丁酸）。</p><p>Z：2-甲基丙-2-醇 <span class=\"chem\">(CH3)3COH</span>（三級醇，不被氧化）。</p>",
      markscheme: [
        // EN: X is butan-2-ol (secondary, gives the ketone butanone).
        "X 是丁-2-醇（二級醇，生成酮：丁酮）。",
        // EN: Y is butan-1-ol (primary, unbranched chain, gives butanoic acid).
        "Y 是丁-1-醇（一級醇，碳鏈沒有支鏈，生成丁酸）。",
        // EN: Z is 2-methylpropan-2-ol (tertiary: the dichromate stays orange).
        "Z 是 2-甲基丙-2-醇（三級醇：重鉻酸鹽仍然是橙色）。",
      ],
    },

    // ── r3-2-q044 · numeric · challenge · SL · Reactivity 3.2.11 · 2 marks
    "r3-2-q044": {
      // EN: <p>1.00 mol of a mixture of propene and propyne needs exactly 1.35 mol of hydrogen to convert it completely to propane. Calculate the amount, in mol, of propyne in the mixture.</p>
      stem: "<p>1.00 mol 丙烯和丙炔的混合物，需要剛好 1.35 mol 氫才能完全轉化為丙烷。計算混合物中丙炔的物質的量，以 mol 表示。</p>",
      hints: [
        // EN: Propene takes 1 mol of H<sub>2</sub> per mole; propyne takes 2.
        "每摩爾丙烯需要 1 mol H<sub>2</sub>；每摩爾丙炔需要 2 mol。",
        // EN: Let the amount of propyne be y. Then 2y + 1(1.00 − y) = 1.35.
        "設丙炔的物質的量為 y。則 2y + 1(1.00 − y) = 1.35。",
      ],
      // EN: <div class="worked__math">2<i>y</i> + (1.00 − <i>y</i>) = 1.35</div><div class="worked__math"><i>y</i> + 1.00 = 1.35</div><div class="worked__math"><i>y</i> = <b>0.350 mol</b> of propyne</div><p>The mixture contains 0.350 mol of propyne and 0.650 mol of propene.</p>
      solution: "<div class=\"worked__math\">2<i>y</i> + (1.00 − <i>y</i>) = 1.35</div><div class=\"worked__math\"><i>y</i> + 1.00 = 1.35</div><div class=\"worked__math\"><i>y</i> = <b>0.350 mol</b> 丙炔</div><p>混合物含有 0.350 mol 丙炔和 0.650 mol 丙烯。</p>",
    },

    // ── r3-2-q045 · mcq · challenge · SL · Reactivity 3.2.6 · 1 mark
    "r3-2-q045": {
      // EN: <p>A voltaic cell is made from copper in <span class="chem">Cu^2+(aq)</span> and an unknown metal M in a solution of its ions. Electrons flow through the wire from the copper electrode to M. What can be deduced?</p>
      stem: "<p>一個伏打電池由浸在 <span class=\"chem\">Cu^2+(aq)</span> 中的銅和浸在其離子溶液中的未知金屬 M 組成。電子在導線中由銅電極流向 M。可以推斷出甚麼？</p>",
      options: [
        // EN: M is more reactive than copper and is the anode.
        "M 比銅活潑，是陽極。",
        // EN: M is less reactive than copper and is the cathode.
        "M 比銅不活潑，是陰極。",
        // EN: M is the anode, because electrons flow towards it.
        "M 是陽極，因為電子流向它。",
        // EN: Cu<sup>2+</sup> ions are reduced at the copper electrode.
        "Cu<sup>2+</sup> 離子在銅電極上被還原。",
      ],
      hints: [
        // EN: Electrons leave the electrode where oxidation happens.
        "電子離開發生氧化的電極。",
      ],
      // EN: <p>Electrons leave copper, so copper is oxidized: copper is the anode and the more reactive metal of the pair. M ions are reduced at M, the cathode. So <strong>M is less reactive than copper</strong>; silver would behave like this.</p>
      solution: "<p>電子離開銅，所以銅被氧化：銅是陽極，是這一對金屬中較活潑的一個。M 離子在陰極 M 上被還原。所以 <strong>M 比銅不活潑</strong>；銀就會有這樣的表現。</p>",
      misconception: {
        // EN (option A): Electrons leave the anode. They leave copper here, so copper is the anode and is the more reactive metal.
        "0": "電子是離開陽極的。這裏電子離開銅，所以銅是陽極，也是較活潑的金屬。",
        // EN (option C): Electrons flow towards the cathode, where they are used in reduction.
        "2": "電子流向陰極，在那裏用於還原。",
        // EN (option D): Electrons leave the copper electrode, so copper is oxidized there: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>.
        "3": "電子離開銅電極，所以銅在那裏被氧化：Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>。",
      },
    },

    // ── r3-2-q046 · short · challenge · SL · Reactivity 3.2.7 · 3 marks
    "r3-2-q046": {
      // EN: <p>Discuss one advantage and one disadvantage of a hydrogen fuel cell compared with a lithium-ion secondary cell for powering a car, and give one advantage of the secondary cell.</p>
      stem: "<p>討論氫燃料電池與鋰離子蓄電池用來驅動汽車時各有一個優點和一個缺點，並指出蓄電池的一個優點。</p>",
      hints: [
        // EN: A fuel cell uses a continuous supply of fuel. A secondary cell stores its reactants inside and is recharged.
        "燃料電池使用持續供應的燃料。蓄電池把反應物儲存在內部，並可充電。",
      ],
      // EN: <p>Good answers weigh both sides: the fuel cell refuels fast and emits only water, but hydrogen is difficult to store and is mainly made from fossil fuels at present. The secondary cell is recharged from the grid, but recharging is slow and the cell slowly loses capacity.</p>
      solution: "<p>好的答案會兩面權衡：燃料電池補充燃料快，而且只排放水，但氫難以儲存，而且目前主要由化石燃料製造。蓄電池可以由電網充電，但充電慢，而且電池的容量會慢慢下降。</p>",
      // EN: <p>Fuel cell advantage: it can be refuelled quickly and runs for as long as hydrogen is supplied; its only product is water. Fuel cell disadvantage: hydrogen is hard to store and transport (a flammable gas needing high pressure), and most hydrogen is made from fossil fuels; the catalysts are expensive. Secondary cell advantage: it can be recharged from the electricity grid, with no fuel to store, and the infrastructure already exists.</p>
      answer: "<p>燃料電池的優點：補充燃料快，只要供應氫就能一直運作；唯一的產物是水。燃料電池的缺點：氫難以儲存和運輸（是需要高壓的易燃氣體），而且大部分氫由化石燃料製造；催化劑昂貴。蓄電池的優點：可以由電網充電，不用儲存燃料，而且基礎設施已經存在。</p>",
      markscheme: [
        // EN: Fuel cell advantage, e.g. continuous supply / fast refuelling / only water is produced.
        "燃料電池的優點，例如：持續供應 / 快速補充燃料 / 只產生水。",
        // EN: Fuel cell disadvantage, e.g. hydrogen storage or transport is difficult / hydrogen often made from fossil fuels / expensive catalyst.
        "燃料電池的缺點，例如：氫的儲存或運輸困難 / 氫常由化石燃料製造 / 催化劑昂貴。",
        // EN: Secondary cell advantage, e.g. recharged from mains electricity / no fuel storage / widely available charging.
        "蓄電池的優點，例如：可用市電充電 / 不用儲存燃料 / 充電設施普及。",
      ],
    },

    // ── r3-2-q047 · mcq · foundation · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q047": {
      // EN: <p>A cell is made from a zinc electrode in <span class="chem">Zn^2+(aq)</span> and a copper electrode in <span class="chem">Cu^2+(aq)</span>, joined by a wire and a salt bridge. In which direction do electrons flow?</p>
      stem: "<p>一個電池由浸在 <span class=\"chem\">Zn^2+(aq)</span> 中的鋅電極和浸在 <span class=\"chem\">Cu^2+(aq)</span> 中的銅電極組成，以導線和鹽橋連接。電子沿哪個方向流動？</p>",
      options: [
        // EN: through the wire, from the copper electrode to the zinc electrode
        "經導線，由銅電極流向鋅電極",
        // EN: through the wire, from the zinc electrode to the copper electrode
        "經導線，由鋅電極流向銅電極",
        // EN: through the salt bridge, from the zinc half-cell to the copper half-cell
        "經鹽橋，由鋅半電池流向銅半電池",
        // EN: through the solutions, from the copper half-cell to the zinc half-cell
        "經溶液，由銅半電池流向鋅半電池",
      ],
      hints: [
        // EN: Which metal is higher in the activity series, and so is oxidized?
        "哪種金屬在活潑性序列中位置較高，因而被氧化？",
        // EN: Electrons flow in the wire from the anode to the cathode.
        "電子在導線中由陽極流向陰極。",
      ],
      // EN: <p>Zinc is oxidized: <span class="chem">Zn -> Zn^2+ + 2e-</span>, so zinc is the anode. The electrons travel <strong>through the wire from zinc to copper</strong>, where <span class="chem">Cu^2+ + 2e- -> Cu</span> takes place.</p>
      solution: "<p>鋅被氧化：<span class=\"chem\">Zn -> Zn^2+ + 2e-</span>，所以鋅是陽極。電子<strong>經導線由鋅流向銅</strong>，在那裏發生 <span class=\"chem\">Cu^2+ + 2e- -> Cu</span>。</p>",
      misconception: {
        // EN (option A): Zinc is the more reactive metal, so it is oxidized: it releases electrons. They leave the zinc electrode.
        "0": "鋅是較活潑的金屬，所以被氧化：它釋出電子。電子離開鋅電極。",
        // EN (option C): Electrons do not travel through the salt bridge. Ions carry the current there, and electrons only move in the metal wire.
        "2": "電子不經過鹽橋。在鹽橋中傳導電流的是離子，電子只在金屬導線中移動。",
        // EN (option D): Electrons do not travel through solutions. They move in the wire, and the direction is from the metal that is oxidized.
        "3": "電子不經過溶液。它們在導線中移動，方向是從被氧化的金屬出發。",
      },
    },

    // ── r3-2-q048 · multi · exam · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q048": {
      // EN: <p>Which statements are true for <strong>both</strong> a voltaic cell and an electrolytic cell? Select all that apply.</p>
      stem: "<p>哪些陳述對伏打電池和電解池<strong>都</strong>成立？選出所有正確選項。</p>",
      options: [
        // EN: Oxidation takes place at the anode.
        "氧化發生在陽極。",
        // EN: Reduction takes place at the cathode.
        "還原發生在陰極。",
        // EN: In the external circuit, electrons flow from the anode towards the cathode.
        "在外電路中，電子由陽極流向陰極。",
        // EN: The anode is the negative electrode.
        "陽極是負極。",
        // EN: The overall reaction is spontaneous.
        "總反應是自發的。",
      ],
      hints: [
        // EN: The names anode and cathode depend on the process at the electrode. The signs depend on the kind of cell.
        "陽極和陰極的名稱取決於電極上的過程。正負極性則取決於電池的種類。",
      ],
      // EN: <p>The anode is always where oxidation happens and the cathode is where reduction happens. In both kinds of cell the electrons leave the anode and arrive at the cathode through the external circuit. The signs of the electrodes and whether the reaction is spontaneous are different.</p>
      solution: "<p>陽極永遠是發生氧化的地方，陰極永遠是發生還原的地方。在兩種電池中，電子都經外電路離開陽極並到達陰極。電極的正負極性以及反應是否自發，則不相同。</p>",
      misconception: {
        // EN (option D): The anode is negative in a voltaic cell but positive in an electrolytic cell, because it is joined to the positive terminal of the power supply.
        "3": "陽極在伏打電池中是負極，但在電解池中是正極，因為它連接到電源的正極。",
        // EN (option E): A voltaic cell uses a spontaneous reaction. An electrolytic cell is driven by a power supply because its reaction is not spontaneous.
        "4": "伏打電池利用自發反應。電解池的反應不是自發的，所以要由電源驅動。",
      },
    },

    // ── r3-2-q049 · short · exam · SL · Reactivity 3.2.5 · 2 marks
    "r3-2-q049": {
      // EN: <p>A voltaic cell is built from a magnesium electrode in <span class="chem">Mg^2+(aq)</span> and a silver electrode in <span class="chem">Ag+(aq)</span>. Identify the electrode at which reduction takes place, give its sign, and state the direction of electron flow in the external circuit.</p>
      stem: "<p>一個伏打電池由浸在 <span class=\"chem\">Mg^2+(aq)</span> 中的鎂電極和浸在 <span class=\"chem\">Ag+(aq)</span> 中的銀電極組成。指出發生還原的電極，寫出它的正負極性，並說明外電路中電子流動的方向。</p>",
      hints: [
        // EN: Which metal is more reactive? That one is oxidized, so it is the anode.
        "哪種金屬較活潑？那一種被氧化，所以是陽極。",
      ],
      // EN: <p>Magnesium is above silver in the activity series, so Mg is oxidized (anode, negative). Silver ions are reduced at the other electrode (cathode, positive).</p>
      solution: "<p>鎂在活潑性序列中位於銀之上，所以 Mg 被氧化（陽極，負極）。銀離子在另一個電極（陰極，正極）上被還原。</p>",
      // EN: <p>Reduction takes place at the silver electrode, <span class="chem">Ag+ + e- -> Ag</span>. It is the cathode and is positive (+). Electrons flow through the external wire from the magnesium electrode (the anode) to the silver electrode.</p>
      answer: "<p>還原發生在銀電極上：<span class=\"chem\">Ag+ + e- -> Ag</span>。它是陰極，是正極 (+)。電子經外導線由鎂電極（陽極）流向銀電極。</p>",
      markscheme: [
        // EN: Silver electrode is where reduction occurs (the cathode), and it is positive.
        "銀電極是發生還原的地方（陰極），它是正極。",
        // EN: Electrons flow from the magnesium electrode (anode) to the silver electrode (cathode) through the external circuit.
        "電子經外電路由鎂電極（陽極）流向銀電極（陰極）。",
      ],
    },

    // ── r3-2-q050 · mcq · foundation · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q050": {
      // EN: <p>Lithium aluminium hydride, <span class="chem">LiAlH4</span>, reduces carbonyl compounds. Which species attacks the partly positive carbon atom of the C=O group?</p>
      stem: "<p>氫化鋁鋰 <span class=\"chem\">LiAlH4</span> 能還原羰基化合物。哪一種物種進攻 C=O 基中帶部分正電荷的碳原子？</p>",
      options: [
        // EN: the hydrogen ion, <span class="chem">H+</span>
        "氫離子 <span class=\"chem\">H+</span>",
        // EN: the hydroxide ion, <span class="chem">OH-</span>
        "氫氧離子 <span class=\"chem\">OH-</span>",
        // EN: a hydrogen radical, <span class="chem">H•</span>
        "氫自由基 <span class=\"chem\">H•</span>",
        // EN: the hydride ion, <span class="chem">H-</span>
        "氫負離子 <span class=\"chem\">H-</span>",
      ],
      hints: [
        // EN: The carbon of C=O is δ+. What kind of species is attracted to it?
        "C=O 的碳是 δ+。哪一類物種會被它吸引？",
      ],
      // EN: <p>The hydride ion, <span class="chem">H-</span>, has a pair of electrons and is attracted to the δ+ carbon. It bonds to carbon. The oxygen then gains an H<sup>+</sup> to form the O–H bond of the alcohol.</p>
      solution: "<p>氫負離子 <span class=\"chem\">H-</span> 帶有一對電子，被 δ+ 的碳吸引。它與碳成鍵。然後氧接上一個 H<sup>+</sup>，形成醇的 O–H 鍵。</p>",
      misconception: {
        // EN (option A): A positive ion is repelled by the partly positive carbon. The attacking species has a pair of electrons to donate.
        "0": "正離子會被帶部分正電荷的碳排斥。進攻的物種要有一對可供給的電子。",
        // EN (option B): Hydroxide would add an OH group, which is not what a reducing agent does. Reduction adds hydrogen.
        "1": "氫氧離子會加上一個 OH 基，這不是還原劑的作用。還原是加氫。",
        // EN (option C): Radicals are not involved. The reducing agent donates an electron pair, as the hydride ion does.
        "2": "這裏不涉及自由基。還原劑像氫負離子那樣供給一對電子。",
      },
    },

    // ── r3-2-q051 · short · exam · SL · Reactivity 3.2.10 · 2 marks
    "r3-2-q051": {
      // EN: <p>Butanal, <span class="chem">CH3CH2CH2CHO</span>, is reduced by a hydride reducing agent. Write an equation for the reaction, using [H] for the reducing agent, and name the product. State whether the product is a primary, secondary or tertiary alcohol.</p>
      stem: "<p>丁醛 <span class=\"chem\">CH3CH2CH2CHO</span> 被氫負離子型還原劑還原。用 [H] 代表還原劑，寫出反應的方程式，並寫出產物的名稱。說明產物是一級、二級還是三級醇。</p>",
      hints: [
        // EN: An aldehyde is reduced to the primary alcohol with the same carbon chain.
        "醛被還原為碳鏈相同的一級醇。",
      ],
      // EN: <p>The C=O of the aldehyde becomes a C–OH. Two hydrogen atoms are added: one to carbon and one to oxygen. The OH carbon is bonded to one other carbon, so it is primary.</p>
      solution: "<p>醛的 C=O 變成 C–OH。加了兩個氫原子：一個加到碳上，一個加到氧上。連着 OH 的碳與另一個碳鍵合，所以是一級醇。</p>",
      // EN: <p><span class="chem">CH3CH2CH2CHO + 2[H] -> CH3CH2CH2CH2OH</span>. The product is butan-1-ol, a primary alcohol.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2CHO + 2[H] -> CH3CH2CH2CH2OH</span>。產物是丁-1-醇，是一級醇。</p>",
      markscheme: [
        // EN: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH (balanced, with 2[H]).
        "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH (balanced, with 2[H]).",
        // EN: Butan-1-ol, a primary alcohol.
        "丁-1-醇，一級醇。",
      ],
    },

    // ── r3-2-q052 · multi · exam · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q052": {
      // EN: <p>Which compounds give propan-1-ol when reduced with a suitable hydride reducing agent? Select all that apply.</p>
      stem: "<p>哪些化合物用合適的氫負離子型還原劑還原時會生成丙-1-醇？選出所有正確選項。</p>",
      options: [
        // EN: propanal, <span class="chem">CH3CH2CHO</span>
        "丙醛 <span class=\"chem\">CH3CH2CHO</span>",
        // EN: propanoic acid, <span class="chem">CH3CH2COOH</span>
        "丙酸 <span class=\"chem\">CH3CH2COOH</span>",
        // EN: propanone, <span class="chem">CH3COCH3</span>
        "丙酮 <span class=\"chem\">CH3COCH3</span>",
        // EN: propene, <span class="chem">CH3CH=CH2</span>
        "丙烯 <span class=\"chem\">CH3CH=CH2</span>",
      ],
      hints: [
        // EN: The OH carbon of propan-1-ol is at the end of the chain. Which carbonyl groups sit at the end of a chain?
        "丙-1-醇的 OH 碳在碳鏈末端。哪些羰基在碳鏈末端？",
      ],
      // EN: <p>An aldehyde is reduced to a primary alcohol, and so is a carboxylic acid (the aldehyde formed on the way reacts further). A ketone gives a secondary alcohol, and an alkene gives an alkane.</p>
      solution: "<p>醛被還原為一級醇，羧酸也是（途中形成的醛會繼續反應）。酮生成二級醇，烯烴則生成烷烴。</p>",
      misconception: {
        // EN (option C): A ketone is reduced to a <em>secondary</em> alcohol: propanone gives propan-2-ol.
        "2": "酮被還原為<em>二級</em>醇：丙酮生成丙-2-醇。",
        // EN (option D): Hydrogen adds across a C=C bond (hydrogenation) to give propane, not an alcohol.
        "3": "氫加在 C=C 鍵上（氫化），生成丙烷，不是醇。",
      },
    },

  }
});
