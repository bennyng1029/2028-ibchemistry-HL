/* r3-2 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-2', {
  questions: {

    // ── r3-2-q001 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q001": {
      // EN: <p>What is the oxidation state of chromium in potassium dichromate, <span class="chem">K2Cr2O7</span>?</p>
      stem: "<p>二クロム酸カリウム <span class=\"chem\">K2Cr2O7</span> の中のクロムの酸化数はいくつですか。</p>",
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
        "中性の化合物では、酸化数の合計は 0 になります。",
        // EN: K is +1 and O is −2. Let each Cr be x: 2(+1) + 2x + 7(−2) = 0.
        "K は +1、O は −2 です。それぞれの Cr を x とすると、2(+1) + 2x + 7(−2) = 0 です。",
      ],
      // EN: <div class="worked__math">2(+1) + 2<i>x</i> + 7(−2) = 0</div><div class="worked__math">2<i>x</i> = +12</div><div class="worked__math"><i>x</i> = <b>+6</b></div><p>The name potassium dichromate(VI) shows this.</p>
      solution: "<div class=\"worked__math\">2(+1) + 2<i>x</i> + 7(−2) = 0</div><div class=\"worked__math\">2<i>x</i> = +12</div><div class=\"worked__math\"><i>x</i> = <b>+6</b></div><p>二クロム酸カリウム(VI)という名前からもわかります。</p>",
      misconception: {
        // EN (option A): +3 is chromium in Cr<sup>3+</sup>, the product when dichromate is reduced. Work it out from the formula: K is +1 and O is −2.
        "0": "+3 は Cr<sup>3+</sup> のクロムで、二クロム酸イオンが還元されたときの生成物です。化学式から求めましょう。K は +1、O は −2 です。",
        // EN (option C): This leaves out the two potassium atoms. K is +1, so the two K atoms contribute +2 to the total.
        "2": "2 個のカリウム原子が抜けています。K は +1 なので、2 個の K 原子は合計に +2 を加えます。",
        // EN (option D): +12 is the total for both chromium atoms. Divide by 2 to get the oxidation state of one atom.
        "3": "+12 は 2 個のクロム原子の合計です。2 で割ると、原子 1 個の酸化数が得られます。",
      },
    },

    // ── r3-2-q002 · numeric · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q002": {
      // EN: <p>Deduce the oxidation state of chlorine in the chlorate ion, <span class="chem">ClO3-</span>. Type the sign first, for example +2 or −2.</p>
      stem: "<p>塩素酸イオン <span class=\"chem\">ClO3-</span> の中の塩素の酸化数を導きなさい (deduce)。先に符号を入力します。例：+2 または −2。</p>",
      hints: [
        // EN: The oxidation states in an ion add up to the charge on the ion.
        "イオンの中の酸化数の合計は、イオンの電荷に等しくなります。",
        // EN: x + 3(−2) = −1.
        "x + 3(−2) = −1。",
      ],
      // EN: <div class="worked__math"><i>x</i> + 3(−2) = −1</div><div class="worked__math"><i>x</i> = −1 + 6 = <b>+5</b></div><p>The systematic name is chlorate(V).</p>
      solution: "<div class=\"worked__math\"><i>x</i> + 3(−2) = −1</div><div class=\"worked__math\"><i>x</i> = −1 + 6 = <b>+5</b></div><p>系統名は chlorate(V) です。</p>",
    },

    // ── r3-2-q003 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q003": {
      // EN: <p>Which statement describes an oxidizing agent?</p>
      stem: "<p>酸化剤を表している文はどれですか。</p>",
      options: [
        // EN: It loses electrons and is oxidized.
        "電子を失い、酸化される。",
        // EN: It gains electrons and is oxidized.
        "電子を得て、酸化される。",
        // EN: It gains electrons and is reduced.
        "電子を得て、還元される。",
        // EN: It always contains oxygen.
        "つねに酸素を含む。",
      ],
      hints: [
        // EN: An oxidizing agent oxidizes something else. What does it take from that species?
        "酸化剤は、ほかのものを酸化します。その化学種から何を奪うでしょうか。",
      ],
      // EN: <p>An oxidizing agent oxidizes another species by taking electrons from it. So the oxidizing agent <strong>gains electrons and is itself reduced</strong>; its oxidation state decreases.</p>
      solution: "<p>酸化剤は、ほかの化学種から電子を奪って、その化学種を酸化します。そのため、酸化剤は<strong>電子を得て、それ自身が還元されます</strong>。酸化数は下がります。</p>",
      misconception: {
        // EN (option A): That describes a reducing agent. An oxidizing agent takes electrons from another species.
        "0": "これは還元剤の説明です。酸化剤は、ほかの化学種から電子を奪います。",
        // EN (option B): Gaining electrons is reduction, not oxidation (OIL RIG: oxidation is loss, reduction is gain).
        "1": "電子を得るのは還元であり、酸化ではありません（OIL RIG：酸化は電子を失うこと、還元は電子を得ること）。",
        // EN (option D): Many oxidizing agents contain oxygen, but not all: chlorine and Fe<sup>3+</sup> are oxidizing agents too. The definition is about electrons.
        "3": "酸化剤の多くは酸素を含みますが、すべてではありません。塩素や Fe<sup>3+</sup> も酸化剤です。定義は電子で決まります。",
      },
    },

    // ── r3-2-q004 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q004": {
      // EN: <p>Iron is extracted in a blast furnace by this reaction:</p><p><span class="chem">Fe2O3 + 3CO -> 2Fe + 3CO2</span></p><p>Which species is the reducing agent?</p>
      stem: "<p>鉄は、高炉の中で次の反応によってつくられます。</p><p><span class=\"chem\">Fe2O3 + 3CO -> 2Fe + 3CO2</span></p><p>還元剤はどの化学種ですか。</p>",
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
        "CO と CO<sub>2</sub> の中の C の酸化数を求めましょう。",
        // EN: The reducing agent is the reactant that is oxidized.
        "還元剤は、酸化される反応物です。",
      ],
      // EN: <p>C goes from +2 in CO to +4 in CO<sub>2</sub>: it is oxidized. Fe goes from +3 to 0: it is reduced. The species that is oxidized is the reducing agent, so the reducing agent is <strong>CO</strong>.</p>
      solution: "<p>C は CO の +2 から CO<sub>2</sub> の +4 になります：酸化されます。Fe は +3 から 0 になります：還元されます。酸化される化学種が還元剤なので、還元剤は <strong>CO</strong> です。</p>",
      misconception: {
        // EN (option A): Iron in Fe<sub>2</sub>O<sub>3</sub> goes from +3 to 0. It is reduced, so Fe<sub>2</sub>O<sub>3</sub> is the oxidizing agent.
        "0": "Fe<sub>2</sub>O<sub>3</sub> の中の鉄は、+3 から 0 になります。還元されるので、Fe<sub>2</sub>O<sub>3</sub> は酸化剤です。",
        // EN (option B): Fe is a product. The agents are the reactants that cause the change.
        "1": "Fe は生成物です。酸化剤・還元剤は、変化を起こす反応物です。",
        // EN (option D): CO<sub>2</sub> is a product. Look at what the carbon was before the reaction.
        "3": "CO<sub>2</sub> は生成物です。反応の前に炭素がどうだったかを見ましょう。",
      },
    },

    // ── r3-2-q005 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q005": {
      // EN: <p>What is the name of <span class="chem">CuCl</span>?</p>
      stem: "<p><span class=\"chem\">CuCl</span> の名前は何ですか。</p>",
      options: [
        // EN: copper(II) chloride
        "copper(II) chloride（塩化銅(II)）",
        // EN: copper chloride
        "copper chloride（塩化銅）",
        // EN: copper(I) chloride
        "copper(I) chloride（塩化銅(I)）",
        // EN: copper(I) chlorine
        "copper(I) chlorine（塩素銅(I)）",
      ],
      hints: [
        // EN: Chloride is −1. What must copper be for the total to be 0?
        "塩化物イオンは −1 です。合計を 0 にするには、銅はいくつでなければならないでしょうか。",
      ],
      // EN: <p>Cl is −1, so Cu is +1. Copper has variable oxidation states, so the Roman numeral is needed: <strong>copper(I) chloride</strong>.</p>
      solution: "<p>Cl は −1 なので、Cu は +1 です。銅は複数の酸化数をとるので、ローマ数字が必要です：<strong>copper(I) chloride</strong>。</p>",
      misconception: {
        // EN (option A): Copper(II) chloride is CuCl<sub>2</sub>. Here Cl is −1 and there is one Cl, so Cu is +1.
        "0": "Copper(II) chloride は CuCl<sub>2</sub> です。ここでは Cl は −1 で、Cl は 1 個だけなので、Cu は +1 です。",
        // EN (option B): Copper has more than one common oxidation state, so the name must show which one with a Roman numeral.
        "1": "銅には一般的な酸化数が複数あるので、名前では、ローマ数字でどれなのかを示さなければなりません。",
        // EN (option D): The negative ion is chloride, not chlorine. Chlorine is the element, Cl<sub>2</sub>.
        "3": "陰イオンは塩化物イオン (chloride) で、塩素 (chlorine) ではありません。塩素は単体の Cl<sub>2</sub> です。",
      },
    },

    // ── r3-2-q006 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q006": {
      // EN: <p>Which half-equation is correctly balanced?</p>
      stem: "<p>半反応式として係数が正しく合っているものはどれですか。</p>",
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
        "まず原子を確かめ、次に各辺の電荷を合計しましょう。",
      ],
      // EN: <p>For <span class="chem">Fe^3+ + e- -> Fe^2+</span>: one Fe on each side; charge +3 − 1 = +2 on the left and +2 on the right. It balances.</p>
      solution: "<p><span class=\"chem\">Fe^3+ + e- -> Fe^2+</span> では、両辺に Fe が 1 個ずつあり、電荷は左辺が +3 − 1 = +2、右辺が +2 です。合っています。</p>",
      misconception: {
        // EN (option B): The atoms balance, but the charge does not: 0 on the left and −4 on the right. Chlorine gains electrons, so they go on the left.
        "1": "原子は合っていますが、電荷が合っていません。左辺は 0、右辺は −4 です。塩素は電子を得るので、電子は左辺に書きます。",
        // EN (option C): The charge on the left is −2 and on the right +2. Zinc loses electrons, so the electrons belong on the right.
        "2": "電荷は、左辺が −2、右辺が +2 です。亜鉛は電子を失うので、電子は右辺に書きます。",
        // EN (option D): The atoms balance, but the charge is −1 on the left and −2 on the right. Two electrons are needed.
        "3": "原子は合っていますが、電荷は左辺が −1、右辺が −2 です。電子が 2 個必要です。",
      },
    },

    // ── r3-2-q007 · mcq · foundation · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q007": {
      // EN: <p>Which of these halogens is the strongest oxidizing agent?</p>
      stem: "<p>次のハロゲンのうち、最も強い酸化剤はどれですか。</p>",
      options: [
        // EN: bromine
        "臭素",
        // EN: iodine
        "ヨウ素",
        // EN: chlorine
        "塩素",
        // EN: They are all equally strong, because they are in the same group.
        "どれも同じ族なので、強さは同じ。",
      ],
      hints: [
        // EN: An oxidizing agent gains electrons. Which atom attracts an extra electron most strongly?
        "酸化剤は電子を得ます。余分な電子を最も強く引きつける原子はどれでしょうか。",
      ],
      // EN: <p>Down group 17 the atoms get larger and the incoming electron is further from the nucleus and more shielded. The ease of reduction decreases, so <strong>chlorine</strong> is the strongest oxidizing agent of the three.</p>
      solution: "<p>17 族を下がるにつれて、原子は大きくなり、入ってくる電子は原子核から遠く、しゃへいも大きくなります。還元されやすさは小さくなるので、3 つのうちで最も強い酸化剤は<strong>塩素</strong>です。</p>",
      misconception: {
        // EN (option A): Bromine is below chlorine in group 17. Its atoms are larger, so they attract an extra electron less strongly.
        "0": "臭素は 17 族で塩素より下にあります。原子が大きいので、余分な電子を引きつける力が弱くなります。",
        // EN (option B): Iodine is the weakest of the three: the largest atom, with the incoming electron furthest from the nucleus.
        "1": "ヨウ素は 3 つのうちで最も弱い酸化剤です。原子が最も大きく、入ってくる電子が原子核から最も遠くなります。",
        // EN (option D): Elements in a group react in a similar way, but the strength changes steadily down the group.
        "3": "同じ族の元素は似た反応をしますが、強さは族を下がるにつれて少しずつ変わります。",
      },
    },

    // ── r3-2-q008 · mcq · foundation · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q008": {
      // EN: <p>Which group 1 metal is oxidized most easily?</p>
      stem: "<p>1 族の金属のうち、最も酸化されやすいのはどれですか。</p>",
      options: [
        // EN: caesium
        "セシウム",
        // EN: lithium
        "リチウム",
        // EN: sodium
        "ナトリウム",
        // EN: potassium
        "カリウム",
      ],
      hints: [
        // EN: Oxidation of a group 1 metal: M → M<sup>+</sup> + e<sup>−</sup>. Where in the group is the outer electron held least strongly?
        "1 族の金属の酸化：M → M<sup>+</sup> + e<sup>−</sup>。最外殻の電子が最も弱く束縛されているのは、族のどのあたりでしょうか。",
      ],
      // EN: <p>Down group 1 the outer electron is further from the nucleus and more shielded, so it is lost more easily. <strong>Caesium</strong> is the lowest in the group of those listed, so it is oxidized most easily.</p>
      solution: "<p>1 族を下がると、最外殻の電子は原子核から遠く、しゃへいも大きくなるので、失われやすくなります。<strong>セシウム</strong>は、挙げられた中で族のいちばん下にあるので、最も酸化されやすいです。</p>",
      misconception: {
        // EN (option B): Lithium has the smallest atom in the group. Its outer electron is held most strongly, so it is the hardest to oxidize.
        "1": "リチウムは族の中で原子が最も小さく、最外殻の電子が最も強く引きつけられているので、最も酸化されにくいです。",
        // EN (option C): Sodium is easier to oxidize than lithium, but there are larger atoms further down the group.
        "2": "ナトリウムはリチウムより酸化されやすいですが、族のもっと下には、より大きい原子があります。",
        // EN (option D): Potassium is not at the bottom of this list. Ease of oxidation keeps increasing down the group.
        "3": "カリウムは、この一覧のいちばん下ではありません。酸化されやすさは、族を下がるにつれて増え続けます。",
      },
    },

    // ── r3-2-q009 · multi · foundation · SL · Reactivity 3.2.4 · 1 mark
    "r3-2-q009": {
      // EN: <p>Which metals release hydrogen gas when added to dilute hydrochloric acid? Select all that apply.</p>
      stem: "<p>希塩酸に加えると水素の気体が発生する金属はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: magnesium
        "マグネシウム",
        // EN: zinc
        "亜鉛",
        // EN: copper
        "銅",
        // EN: iron
        "鉄",
        // EN: silver
        "銀",
      ],
      hints: [
        // EN: Find hydrogen in the activity series. Only metals above it react.
        "反応性系列の中で水素を探しましょう。水素より上の金属だけが反応します。",
      ],
      // EN: <p>Metals above hydrogen in the activity series reduce H<sup>+</sup> ions to H<sub>2</sub>: <strong>magnesium, zinc and iron</strong>. Copper and silver are below hydrogen and do not react.</p>
      solution: "<p>反応性系列で水素より上にある金属は、H<sup>+</sup> イオンを H<sub>2</sub> に還元します：<strong>マグネシウム、亜鉛、鉄</strong>。銅と銀は水素より下にあり、反応しません。</p>",
      misconception: {
        // EN (option C): Copper is below hydrogen in the activity series. It cannot reduce H<sup>+</sup> ions, so it does not react with dilute acids.
        "2": "銅は、反応性系列で水素より下にあります。H<sup>+</sup> イオンを還元できないので、希酸と反応しません。",
        // EN (option E): Silver is below hydrogen in the activity series, so it does not release hydrogen from dilute acids.
        "4": "銀は、反応性系列で水素より下にあるので、希酸から水素を発生させません。",
      },
    },

    // ── r3-2-q010 · mcq · foundation · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q010": {
      // EN: <p>In any electrochemical cell, voltaic or electrolytic, what happens at the anode?</p>
      stem: "<p>電気化学セルでは、ボルタ電池でも電解槽でも、アノードで何が起こりますか。</p>",
      options: [
        // EN: reduction
        "還元",
        // EN: oxidation
        "酸化",
        // EN: It is always the negative electrode.
        "つねに負極である。",
        // EN: It is always the positive electrode.
        "つねに正極である。",
      ],
      hints: [
        // EN: The anode and the cathode are named by the process at each one, not by the sign.
        "アノードとカソードは、各電極で起こる過程で名づけられ、符号では名づけられません。",
      ],
      // EN: <p><strong>Oxidation</strong> always happens at the anode, and reduction at the cathode. The signs differ between voltaic and electrolytic cells.</p>
      solution: "<p>アノードでは、つねに<strong>酸化</strong>が起こり、カソードでは還元が起こります。符号は、ボルタ電池と電解槽で異なります。</p>",
      misconception: {
        // EN (option A): Reduction happens at the cathode.
        "0": "還元が起こるのはカソードです。",
        // EN (option C): The anode is negative in a voltaic cell but positive in an electrolytic cell. The sign changes; the process does not.
        "2": "アノードは、ボルタ電池では負ですが、電解槽では正です。変わるのは符号で、過程は変わりません。",
        // EN (option D): The anode is positive in an electrolytic cell, but negative in a voltaic cell.
        "3": "アノードは電解槽では正ですが、ボルタ電池では負です。",
      },
    },

    // ── r3-2-q011 · mcq · foundation · SL · Reactivity 3.2.8 · 1 mark
    "r3-2-q011": {
      // EN: <p>Molten potassium bromide is electrolysed with inert electrodes. What is formed at each electrode?</p>
      stem: "<p>融解した臭化カリウムを、不活性電極で電気分解します。各電極で何が生じますか。</p>",
      options: [
        // EN: cathode: bromine; anode: potassium
        "カソード：臭素；アノード：カリウム",
        // EN: cathode: hydrogen; anode: bromine
        "カソード：水素；アノード：臭素",
        // EN: cathode: potassium; anode: oxygen
        "カソード：カリウム；アノード：酸素",
        // EN: cathode: potassium; anode: bromine
        "カソード：カリウム；アノード：臭素",
      ],
      hints: [
        // EN: A molten salt contains only its own ions. Which ion goes to the negative electrode?
        "融解した塩には、その塩自身のイオンしかありません。負の電極へ向かうのはどのイオンでしょうか。",
      ],
      // EN: <p>K<sup>+</sup> ions move to the cathode (−) and are reduced: <span class="chem">K+ + e- -> K</span>. Br<sup>−</sup> ions move to the anode (+) and are oxidized: <span class="chem">2Br- -> Br2 + 2e-</span>. So <strong>potassium at the cathode and bromine at the anode</strong>.</p>
      solution: "<p>K<sup>+</sup> イオンはカソード（−）へ移動し、還元されます：<span class=\"chem\">K+ + e- -> K</span>。Br<sup>−</sup> イオンはアノード（+）へ移動し、酸化されます：<span class=\"chem\">2Br- -> Br2 + 2e-</span>。よって、<strong>カソードにカリウム、アノードに臭素</strong>が生じます。</p>",
      misconception: {
        // EN (option A): The cathode is negative, so it attracts the positive K<sup>+</sup> ions, which gain electrons there.
        "0": "カソードは負なので、正の K<sup>+</sup> イオンを引きつけ、そこでイオンは電子を得ます。",
        // EN (option B): There is no water in a molten salt, so there is nothing to form hydrogen. Only K<sup>+</sup> and Br<sup>−</sup> are present.
        "1": "融解した塩には水がないので、水素ができるもとがありません。存在するのは K<sup>+</sup> と Br<sup>−</sup> だけです。",
        // EN (option C): A molten salt has no water, so oxygen cannot form. The only anions are Br<sup>−</sup>.
        "2": "融解した塩には水がないので、酸素はできません。陰イオンは Br<sup>−</sup> だけです。",
      },
    },

    // ── r3-2-q012 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q012": {
      // EN: <p>Propan-2-ol is heated with acidified potassium dichromate(VI). What is the organic product?</p>
      stem: "<p>propan-2-ol を、酸性にした二クロム酸カリウム(VI)と加熱します。生成する有機化合物は何ですか。</p>",
      options: [
        // EN: propanal
        "propanal",
        // EN: propanone
        "propanone",
        // EN: propanoic acid
        "propanoic acid",
        // EN: No reaction: propan-2-ol is not oxidized.
        "反応しない：propan-2-ol は酸化されない。",
      ],
      hints: [
        // EN: Is propan-2-ol primary, secondary or tertiary?
        "propan-2-ol は、第一級、第二級、第三級のどれでしょうか。",
      ],
      // EN: <p>Propan-2-ol is a secondary alcohol, so it is oxidized to a ketone: <span class="chem">CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O</span>. The product is <strong>propanone</strong>.</p>
      solution: "<p>propan-2-ol は第二級アルコールなので、ケトンに酸化されます：<span class=\"chem\">CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O</span>。生成物は <strong>propanone</strong> です。</p>",
      misconception: {
        // EN (option A): An aldehyde comes from a primary alcohol. Propan-2-ol is secondary: its OH is on the middle carbon.
        "0": "アルデヒドは第一級アルコールからできます。propan-2-ol は第二級で、OH は真ん中の炭素についています。",
        // EN (option C): A carboxylic acid comes from a primary alcohol heated under reflux. A secondary alcohol stops at the ketone.
        "2": "カルボン酸は、第一級アルコールを還流しながら加熱するとできます。第二級アルコールは、ケトンで止まります。",
        // EN (option D): Tertiary alcohols are not oxidized. Propan-2-ol is secondary: its C–OH carbon has one H atom, so it can be oxidized.
        "3": "第三級アルコールは酸化されません。propan-2-ol は第二級で、C–OH の炭素に H 原子が 1 個あるので、酸化できます。",
      },
    },

    // ── r3-2-q013 · mcq · foundation · SL · Reactivity 3.2.11 · 1 mark
    "r3-2-q013": {
      // EN: <p>Ethene and hydrogen are passed over a heated nickel catalyst. What is the product?</p>
      stem: "<p>ethene と水素を、加熱したニッケル触媒の上に通します。生成物は何ですか。</p>",
      options: [
        // EN: ethanol
        "ethanol",
        // EN: ethane
        "ethane",
        // EN: ethyne
        "ethyne",
        // EN: poly(ethene)
        "poly(ethene)",
      ],
      hints: [
        // EN: Hydrogen adds across the C=C double bond.
        "水素が C=C 二重結合に付加します。",
      ],
      // EN: <p><span class="chem">CH2=CH2 + H2 -> CH3CH3</span>. Hydrogen adds across the double bond and the product is <strong>ethane</strong>. Ethene has been reduced.</p>
      solution: "<p><span class=\"chem\">CH2=CH2 + H2 -> CH3CH3</span>。水素が二重結合に付加し、生成物は <strong>ethane</strong> です。ethene は還元されました。</p>",
      misconception: {
        // EN (option A): Ethanol forms when ethene reacts with water (steam), not with hydrogen.
        "0": "ethanol は、ethene が水（水蒸気）と反応するとできます。水素とではありません。",
        // EN (option C): Ethyne has a triple bond: it is more unsaturated than ethene. Adding hydrogen lowers the degree of unsaturation.
        "2": "ethyne には三重結合があり、ethene より不飽和です。水素を付加すると、不飽和度が下がります。",
        // EN (option D): Poly(ethene) forms when ethene molecules add to each other. With hydrogen, H<sub>2</sub> adds across the double bond.
        "3": "poly(ethene) は、ethene 分子どうしが付加するとできます。水素の場合は、H<sub>2</sub> が二重結合に付加します。",
      },
    },

    // ── r3-2-q014 · mcq · foundation · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q014": {
      // EN: <p>Propanone is reduced by a source of hydride ions. What is the product?</p>
      stem: "<p>propanone を、ヒドリドイオンの供給源で還元します。生成物は何ですか。</p>",
      options: [
        // EN: propan-2-ol
        "propan-2-ol",
        // EN: propan-1-ol
        "propan-1-ol",
        // EN: propanal
        "propanal",
        // EN: propanoic acid
        "propanoic acid",
      ],
      hints: [
        // EN: A ketone is reduced to which type of alcohol?
        "ケトンは、どの級のアルコールに還元されるでしょうか。",
      ],
      // EN: <p>A ketone is reduced to a secondary alcohol: <span class="chem">CH3COCH3 + 2[H] -> CH3CH(OH)CH3</span>. The product is <strong>propan-2-ol</strong>.</p>
      solution: "<p>ケトンは第二級アルコールに還元されます：<span class=\"chem\">CH3COCH3 + 2[H] -> CH3CH(OH)CH3</span>。生成物は <strong>propan-2-ol</strong> です。</p>",
      misconception: {
        // EN (option B): The C=O group in propanone is on the middle carbon. The OH ends up on that same carbon.
        "1": "propanone の C=O 基は真ん中の炭素にあります。OH も同じ炭素につきます。",
        // EN (option C): Propanal is an isomer of propanone, not a reduction product. Reduction adds hydrogen.
        "2": "propanal は propanone の異性体で、還元の生成物ではありません。還元では水素が加わります。",
        // EN (option D): Propanoic acid would be an oxidation product, and propanone cannot give it anyway.
        "3": "propanoic acid は酸化の生成物で、そもそも propanone からはできません。",
      },
    },

    // ── r3-2-q015 · mcq · foundation · SL · Reactivity 3.2.6 · 1 mark
    "r3-2-q015": {
      // EN: <p>How do electrons move in a working voltaic cell?</p>
      stem: "<p>はたらいているボルタ電池の中で、電子はどのように動きますか。</p>",
      options: [
        // EN: from the anode to the cathode through the external wire
        "外部の導線を通って、アノードからカソードへ",
        // EN: from the cathode to the anode through the external wire
        "外部の導線を通って、カソードからアノードへ",
        // EN: from the anode to the cathode through the salt bridge
        "塩橋を通って、アノードからカソードへ",
        // EN: through the solutions from one electrode to the other
        "溶液の中を通って、一方の電極からもう一方の電極へ",
      ],
      hints: [
        // EN: Where are electrons released, and what can carry electrons?
        "電子はどこで放出され、何が電子を運べるでしょうか。",
      ],
      // EN: <p>Oxidation at the anode releases electrons. They flow <strong>through the external wire to the cathode</strong>, where they are used in reduction. Ions, not electrons, move in the solutions and in the salt bridge.</p>
      solution: "<p>アノードでの酸化で電子が放出されます。電子は<strong>外部の導線を通ってカソードへ</strong>流れ、そこで還元に使われます。溶液や塩橋の中を動くのは、電子ではなくイオンです。</p>",
      misconception: {
        // EN (option B): Electrons are released by oxidation at the anode, so they leave from the anode.
        "1": "電子はアノードでの酸化で放出されるので、アノードから出ていきます。",
        // EN (option C): Electrons never travel through the salt bridge. Ions move in the salt bridge.
        "2": "電子が塩橋を通ることはありません。塩橋の中を動くのはイオンです。",
        // EN (option D): Electrons cannot travel through a solution. In the solutions the charge is carried by ions.
        "3": "電子は溶液の中を通れません。溶液の中では、電荷はイオンが運びます。",
      },
    },

    // ── r3-2-q016 · order · foundation · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q016": {
      // EN: <p>Put these steps for writing a half-equation in acidic solution in the correct order.</p>
      stem: "<p>酸性の水溶液で半反応式を書く手順を、正しい順に並べなさい。</p>",
      options: [
        // EN: Write the species that changes and what it becomes.
        "変化する化学種と、それが何に変わるかを書く。",
        // EN: Balance the atoms other than oxygen and hydrogen.
        "酸素と水素以外の原子の数を合わせる。",
        // EN: Balance oxygen by adding H<sub>2</sub>O.
        "H<sub>2</sub>O を加えて、酸素の数を合わせる。",
        // EN: Balance hydrogen by adding H<sup>+</sup>.
        "H<sup>+</sup> を加えて、水素の数を合わせる。",
        // EN: Balance the charge by adding electrons.
        "電子を加えて、電荷を合わせる。",
      ],
      hints: [
        // EN: Adding H<sub>2</sub>O brings in hydrogen atoms too. So which comes first, the water or the H<sup>+</sup>?
        "H<sub>2</sub>O を加えると、水素原子も入ってきます。では、水と H<sup>+</sup> のどちらが先でしょうか。",
      ],
      // EN: <p>Species → other atoms → O with H<sub>2</sub>O → H with H<sup>+</sup> → charge with e<sup>−</sup>. Water must be added before H<sup>+</sup>, because water adds hydrogen atoms that the H<sup>+</sup> step then balances. Electrons always come last.</p>
      solution: "<p>化学種 → 他の原子 → H<sub>2</sub>O で O → H<sup>+</sup> で H → e<sup>−</sup> で電荷。水は H<sup>+</sup> より先に加えます。水が水素原子を持ちこみ、そのあとの H<sup>+</sup> の段階でそれを合わせるからです。電子は、いつも最後です。</p>",
    },

    // ── r3-2-q017 · mcq · exam · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q017": {
      // EN: <p>Which reaction is <strong>not</strong> a redox reaction?</p>
      stem: "<p>酸化還元反応<strong>ではない</strong>反応はどれですか。</p>",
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
        "各反応式の両辺で、酸化数をつけましょう。",
        // EN: Look for the one in which no oxidation state changes.
        "酸化数が 1 つも変わらないものを探しましょう。",
      ],
      // EN: <p>In <span class="chem">CaCO3 -> CaO + CO2</span>, Ca stays +2, C stays +4 and O stays −2. No oxidation state changes, so it is <strong>not redox</strong> (it is a thermal decomposition). In each of the other reactions an element becomes part of a compound or the reverse, so oxidation states change.</p>
      solution: "<p><span class=\"chem\">CaCO3 -> CaO + CO2</span> では、Ca は +2、C は +4、O は −2 のままです。酸化数が変わらないので、<strong>酸化還元反応ではありません</strong>（熱分解です）。ほかの反応では、元素が化合物の一部になる、またはその逆が起こるので、酸化数が変わります。</p>",
      misconception: {
        // EN (option A): Mg goes from 0 to +2 and O from 0 to −2: this is redox. Any reaction of an element that ends up in a compound is redox.
        "0": "Mg は 0 から +2、O は 0 から −2 になります：酸化還元反応です。単体が化合物になる反応は、どれも酸化還元反応です。",
        // EN (option B): Cl goes from 0 to −1 and I from −1 to 0: this is redox.
        "1": "Cl は 0 から −1、I は −1 から 0 になります：酸化還元反応です。",
        // EN (option D): Zn goes from 0 to +2 and Cu from +2 to 0: this is redox.
        "3": "Zn は 0 から +2、Cu は +2 から 0 になります：酸化還元反応です。",
      },
    },

    // ── r3-2-q018 · numeric · exam · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q018": {
      // EN: <p>Dichromate(VI) ions are reduced to chromium(III) ions in acidic solution. Deduce the balanced half-equation. How many H<sup>+</sup> ions appear in it?</p>
      stem: "<p>酸性の水溶液中で、二クロム酸(VI)イオンがクロム(III)イオンに還元されます。係数の合った半反応式を導きなさい (deduce)。その中に H<sup>+</sup> イオンはいくつ現れますか。</p>",
      hints: [
        // EN: Two Cr atoms on the left means 2Cr<sup>3+</sup> on the right. Then balance 7 O atoms with water.
        "左辺に Cr 原子が 2 個あるので、右辺は 2Cr<sup>3+</sup> です。次に、7 個の O 原子を水で合わせます。",
        // EN: 7H<sub>2</sub>O on the right contains 14 H atoms.
        "右辺の 7H<sub>2</sub>O には、14 個の H 原子が含まれます。",
      ],
      // EN: <div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup></div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><p>There are <strong>14</strong> H<sup>+</sup> ions. Charge check: −2 + 14 − 6 = +6 on the left, and 2(+3) = +6 on the right.</p>
      solution: "<div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup></div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><p>H<sup>+</sup> イオンは <strong>14</strong> 個です。電荷の確認：左辺は −2 + 14 − 6 = +6、右辺は 2(+3) = +6 です。</p>",
    },

    // ── r3-2-q019 · short · exam · SL · Reactivity 3.2.2 · 3 marks
    "r3-2-q019": {
      // EN: <p>Acidified manganate(VII) ions, <span class="chem">MnO4-</span>, oxidize ethanedioate ions, <span class="chem">C2O4^2-</span>, to carbon dioxide. The manganese is reduced to <span class="chem">Mn^2+</span>.</p><p>Deduce the two half-equations and the overall ionic equation.</p>
      stem: "<p>酸性にしたマンガン(VII)酸イオン <span class=\"chem\">MnO4-</span> が、シュウ酸イオン (ethanedioate ion) <span class=\"chem\">C2O4^2-</span> を二酸化炭素に酸化します。マンガンは <span class=\"chem\">Mn^2+</span> に還元されます。</p><p>2 つの半反応式と、全体のイオン反応式を導きなさい (deduce)。</p>",
      hints: [
        // EN: Balance each half-equation separately: atoms, O with H<sub>2</sub>O, H with H<sup>+</sup>, charge with e<sup>−</sup>.
        "それぞれの半反応式を別々に合わせましょう：原子、O は H<sub>2</sub>O で、H は H<sup>+</sup> で、電荷は e<sup>−</sup> で。",
        // EN: The reduction uses 5e<sup>−</sup> and the oxidation releases 2e<sup>−</sup>. The lowest common multiple is 10.
        "還元では 5e<sup>−</sup> を使い、酸化では 2e<sup>−</sup> を出します。最小公倍数は 10 です。",
      ],
      // EN: <p>Multiply the reduction by 2 and the oxidation by 5, so both involve 10 electrons. Add and cancel the electrons:</p><div class="worked__math">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10e<sup>−</sup> → 2Mn<sup>2+</sup> + 8H<sub>2</sub>O</div><div class="worked__math">5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 10CO<sub>2</sub> + 10e<sup>−</sup></div><div class="worked__math">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O</div><p>Check the charge: 2(−1) + 16 + 5(−2) = +4 on the left; 2(+2) = +4 on the right.</p>
      solution: "<p>還元の式を 2 倍、酸化の式を 5 倍して、どちらも電子が 10 個になるようにします。足して、電子を消します。</p><div class=\"worked__math\">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10e<sup>−</sup> → 2Mn<sup>2+</sup> + 8H<sub>2</sub>O</div><div class=\"worked__math\">5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 10CO<sub>2</sub> + 10e<sup>−</sup></div><div class=\"worked__math\">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O</div><p>電荷の確認：左辺は 2(−1) + 16 + 5(−2) = +4、右辺は 2(+2) = +4 です。</p>",
      // EN: <p>Reduction: <span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></p><p>Oxidation: <span class="chem">C2O4^2- -> 2CO2 + 2e-</span></p><p>Overall (×2 and ×5, 10 electrons): <span class="chem">2MnO4- + 16H+ + 5C2O4^2- -> 2Mn^2+ + 10CO2 + 8H2O</span></p>
      answer: "<p>還元：<span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></p><p>酸化：<span class=\"chem\">C2O4^2- -> 2CO2 + 2e-</span></p><p>全体（×2 と ×5、電子 10 個）：<span class=\"chem\">2MnO4- + 16H+ + 5C2O4^2- -> 2Mn^2+ + 10CO2 + 8H2O</span></p>",
      markscheme: [
        // EN: Reduction half-equation correct, with 8H<sup>+</sup>, 5e<sup>−</sup> and 4H<sub>2</sub>O.
        "還元の半反応式が正しい。8H<sup>+</sup>、5e<sup>−</sup>、4H<sub>2</sub>O を含む。",
        // EN: Oxidation half-equation correct: C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2CO<sub>2</sub> + 2e<sup>−</sup>.
        "酸化の半反応式が正しい：C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2CO<sub>2</sub> + 2e<sup>−</sup>。",
        // EN: Overall equation with the electrons cancelled: 2 : 16 : 5 → 2 : 10 : 8.
        "電子を消した全体の反応式：2 : 16 : 5 → 2 : 10 : 8。",
      ],
    },

    // ── r3-2-q020 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q020": {
      // EN: <p>Which half-equation shows the oxidation of sulfur dioxide to sulfate ions in acidic solution?</p>
      stem: "<p>酸性の水溶液中で、二酸化硫黄が硫酸イオンに酸化される半反応式はどれですか。</p>",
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
        "S は +4 から +6 になります。これは電子何個分でしょうか。",
        // EN: Check the total charge on each side.
        "各辺の電荷の合計を確かめましょう。",
      ],
      // EN: <p>S goes from +4 in SO<sub>2</sub> to +6 in SO<sub>4</sub><sup>2−</sup>, so 2 electrons are lost. Add 2H<sub>2</sub>O for oxygen and 4H<sup>+</sup> for hydrogen. Charge: 0 on the left; −2 + 4 − 2 = 0 on the right. The answer is <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>.</p>
      solution: "<p>S は SO<sub>2</sub> の +4 から SO<sub>4</sub><sup>2−</sup> の +6 になるので、電子が 2 個失われます。酸素のために 2H<sub>2</sub>O を、水素のために 4H<sup>+</sup> を加えます。電荷：左辺は 0。右辺は −2 + 4 − 2 = 0。答えは <span class=\"chem\">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span> です。</p>",
      misconception: {
        // EN (option A): In an oxidation, electrons are lost, so they appear on the product side. Here the charge does not balance either: −2 on the left, +2 on the right.
        "0": "酸化では電子が失われるので、電子は生成物の側に現れます。この式は電荷も合っていません：左辺は −2、右辺は +2 です。",
        // EN (option C): Count the charge: 0 on the left, but −2 + 4 − 4 = −2 on the right. Only 2 electrons are needed.
        "2": "電荷を数えましょう。左辺は 0 ですが、右辺は −2 + 4 − 4 = −2 です。必要な電子は 2 個だけです。",
        // EN (option D): This is balanced for alkaline solution, using OH<sup>−</sup>. The question says acidic solution, so use H<sub>2</sub>O and H<sup>+</sup>.
        "3": "これは OH<sup>−</sup> を使った、アルカリ性の水溶液のための式です。問題は酸性の水溶液なので、H<sub>2</sub>O と H<sup>+</sup> を使います。",
      },
    },

    // ── r3-2-q021 · mcq · exam · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q021": {
      // EN: <p>Four metals, W, X, Y and Z, were each added to solutions of the nitrates of the other three metals. The results were:</p><ul><li>Y reacted with all three solutions.</li><li>X reacted with the solutions of W and of Z.</li><li>W reacted only with the solution of Z.</li><li>Z did not react with any solution.</li></ul><p>What is the order of reactivity, most reactive first?</p>
      stem: "<p>4 つの金属 W、X、Y、Z を、それぞれ、ほかの 3 つの金属の硝酸塩の水溶液に加えました。結果は次のとおりでした。</p><ul><li>Y は 3 つの溶液すべてと反応した。</li><li>X は W の溶液と Z の溶液と反応した。</li><li>W は Z の溶液だけと反応した。</li><li>Z はどの溶液とも反応しなかった。</li></ul><p>反応性の高い順に並べると、どうなりますか。</p>",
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
        "金属は、反応性が高いときだけ、ほかの金属をそのイオンの溶液から置換します。",
        // EN: Count how many solutions each metal reacts with.
        "各金属が、いくつの溶液と反応するかを数えましょう。",
      ],
      // EN: <p>Y reacts with 3 solutions, X with 2, W with 1 and Z with none. So the activity series is <strong>Y &gt; X &gt; W &gt; Z</strong>.</p>
      solution: "<p>Y は 3 つの溶液と、X は 2 つと、W は 1 つと反応し、Z はどれとも反応しません。よって、反応性系列は <strong>Y &gt; X &gt; W &gt; Z</strong> です。</p>",
      misconception: {
        // EN (option A): This is the right sequence backwards. A metal that displaces many others is the most reactive, not the least.
        "0": "これは正しい順番を逆にしたものです。多くの金属を置換する金属が、最も反応性が高い金属です。最も低いのではありません。",
        // EN (option C): X displaces W, so X must be more reactive than W.
        "2": "X が W を置換するので、X は W より反応性が高いはずです。",
        // EN (option D): Y displaces X from its solution, so Y is more reactive than X.
        "3": "Y が X をその溶液から置換するので、Y は X より反応性が高くなります。",
      },
    },

    // ── r3-2-q022 · mcq · exam · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q022": {
      // EN: <p>Which mixture reacts?</p>
      stem: "<p>反応が起こる混合物はどれですか。</p>",
      options: [
        // EN: iodine solution and potassium bromide solution
        "ヨウ素の水溶液と臭化カリウムの水溶液",
        // EN: bromine water and potassium iodide solution
        "臭素水とヨウ化カリウムの水溶液",
        // EN: bromine water and potassium chloride solution
        "臭素水と塩化カリウムの水溶液",
        // EN: copper and zinc sulfate solution
        "銅と硫酸亜鉛の水溶液",
      ],
      hints: [
        // EN: A halogen oxidizes the halide ions of halogens below it in group 17.
        "ハロゲンは、17 族でそれより下にあるハロゲンのハロゲン化物イオンを酸化します。",
        // EN: A metal displaces only metals below it in the activity series.
        "金属は、反応性系列でそれより下にある金属しか置換しません。",
      ],
      // EN: <p>Bromine is above iodine in group 17, so it oxidizes iodide ions: <span class="chem">Br2 + 2I- -> 2Br- + I2</span>. The solution turns brown as iodine forms. None of the other mixtures reacts.</p>
      solution: "<p>臭素は 17 族でヨウ素より上にあるので、ヨウ化物イオンを酸化します：<span class=\"chem\">Br2 + 2I- -> 2Br- + I2</span>。ヨウ素ができて、溶液は褐色になります。ほかの混合物は、どれも反応しません。</p>",
      misconception: {
        // EN (option A): Iodine is lower in group 17 than bromine. It is the weaker oxidizing agent, so it cannot oxidize Br<sup>−</sup> ions.
        "0": "ヨウ素は 17 族で臭素より下にあります。弱い酸化剤なので、Br<sup>−</sup> イオンを酸化できません。",
        // EN (option C): Bromine is lower in group 17 than chlorine, so it cannot oxidize Cl<sup>−</sup> ions.
        "2": "臭素は 17 族で塩素より下にあるので、Cl<sup>−</sup> イオンを酸化できません。",
        // EN (option D): Copper is less reactive than zinc, so it cannot displace zinc from its solution.
        "3": "銅は亜鉛より反応性が低いので、亜鉛をその溶液から置換できません。",
      },
    },

    // ── r3-2-q023 · short · exam · SL · Reactivity 3.2.3 · 2 marks
    "r3-2-q023": {
      // EN: <p>Explain why chlorine is a stronger oxidizing agent than iodine.</p>
      stem: "<p>塩素がヨウ素より強い酸化剤である理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: An oxidizing agent gains electrons.
        "酸化剤は電子を得ます。",
        // EN: Compare the size of the two atoms and the distance of the incoming electron from the nucleus.
        "2 つの原子の大きさと、入ってくる電子と原子核との距離をくらべましょう。",
      ],
      // EN: <p>Being a strong oxidizing agent means gaining electrons easily. Chlorine has fewer occupied shells than iodine, so the incoming electron is closer to the nucleus and less shielded. The attraction is stronger, so chlorine is reduced more easily.</p>
      solution: "<p>強い酸化剤であるとは、電子を得やすいということです。塩素はヨウ素より電子が入っている電子殻が少ないので、入ってくる電子は原子核に近く、しゃへいも小さくなります。引力が強くなるので、塩素のほうが還元されやすいのです。</p>",
      // EN: <p>A chlorine atom is smaller than an iodine atom: it has fewer occupied electron shells. An electron gained by chlorine goes into a shell closer to the nucleus, with less shielding, so it is attracted more strongly. Chlorine therefore gains electrons (is reduced) more readily.</p>
      answer: "<p>塩素原子はヨウ素原子より小さく、電子の入っている電子殻の数が少ないです。塩素が得る電子は、原子核により近く、しゃへいがより小さい電子殻に入るので、より強く引きつけられます。そのため、塩素のほうが電子を得やすい（還元されやすい）のです。</p>",
      markscheme: [
        // EN: Chlorine atoms are smaller / have fewer shells, so the electron gained is closer to the nucleus (or less shielded).
        "塩素原子は小さい／電子殻が少ないので、得た電子は原子核に近い（またはしゃへいが小さい）。",
        // EN: So there is a stronger attraction for the electron, and chlorine is reduced (gains electrons) more easily.
        "そのため、電子への引力が強く、塩素のほうが還元されやすい（電子を得やすい）。",
      ],
    },

    // ── r3-2-q024 · numeric · exam · SL · Reactivity 3.2.4 · 2 marks
    "r3-2-q024": {
      // EN: <p>0.486 g of magnesium ribbon reacts completely with excess dilute hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Calculate the volume of hydrogen produced, in dm<sup>3</sup>, measured at STP.</p>
      stem: "<p>0.486 g のマグネシウムのリボンが、過剰の希塩酸と完全に反応します。</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>STP で測ったとき、発生する水素の体積を dm<sup>3</sup> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Find the amount of Mg using M = 24.31 g mol<sup>−1</sup>.
        "M = 24.31 g mol<sup>−1</sup> を使って、Mg の物質量を求めましょう。",
        // EN: 1 mol of Mg gives 1 mol of H<sub>2</sub>. The molar volume at STP is 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "1 mol の Mg から 1 mol の H<sub>2</sub> が生じます。STP でのモル体積は 22.7 dm<sup>3</sup> mol<sup>−1</sup> です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.486 g / 24.31 g mol<sup>−1</sup> = 0.019992 mol</div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = <i>n</i>(Mg) = 0.019992 mol</div><div class="worked__math"><i>V</i> = 0.019992 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>0.454 dm<sup>3</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.486 g / 24.31 g mol<sup>−1</sup> = 0.019992 mol</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = <i>n</i>(Mg) = 0.019992 mol</div><div class=\"worked__math\"><i>V</i> = 0.019992 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>0.454 dm<sup>3</sup></b></div>",
    },

    // ── r3-2-q025 · mcq · exam · SL · Reactivity 3.2.4 · 1 mark
    "r3-2-q025": {
      // EN: <p>Which is the ionic equation for the reaction of aluminium with dilute hydrochloric acid?</p>
      stem: "<p>アルミニウムと希塩酸の反応のイオン反応式はどれですか。</p>",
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
        "アルミニウムは Al<sup>3+</sup> になります。塩化物イオンは変化しないので、式には書きません。",
      ],
      // EN: <p>Each Al loses 3 electrons and each H<sub>2</sub> needs 2. So 2Al (6 e<sup>−</sup>) reduce 6H<sup>+</sup> to 3H<sub>2</sub>: <span class="chem">2Al + 6H+ -> 2Al^3+ + 3H2</span>. Cl<sup>−</sup> is a spectator ion.</p>
      solution: "<p>Al 1 個は電子を 3 個失い、H<sub>2</sub> 1 個には電子が 2 個必要です。そのため、2Al（6 e<sup>−</sup>）が 6H<sup>+</sup> を 3H<sub>2</sub> に還元します：<span class=\"chem\">2Al + 6H+ -> 2Al^3+ + 3H2</span>。Cl<sup>−</sup> は傍観イオンです。</p>",
      misconception: {
        // EN (option A): Hydrogen is released as H<sub>2</sub> molecules, not as separate atoms.
        "0": "水素は、ばらばらの原子ではなく、H<sub>2</sub> 分子として発生します。",
        // EN (option B): Aluminium is in group 13 and forms Al<sup>3+</sup> ions, not Al<sup>2+</sup>.
        "1": "アルミニウムは 13 族で、Al<sup>2+</sup> ではなく Al<sup>3+</sup> イオンになります。",
        // EN (option D): This is balanced, but it is the full equation. An ionic equation leaves out the spectator Cl<sup>−</sup> ions.
        "3": "これは係数は合っていますが、完全な反応式です。イオン反応式では、傍観イオンの Cl<sup>−</sup> を書きません。",
      },
    },

    // ── r3-2-q026 · mcq · exam · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q026": {
      // EN: <p>What are the signs of the anode in a voltaic cell and in an electrolytic cell?</p>
      stem: "<p>ボルタ電池と電解槽で、アノードの符号はそれぞれ何ですか。</p>",
      options: [
        // EN: voltaic: positive; electrolytic: negative
        "ボルタ電池：正；電解槽：負",
        // EN: voltaic: negative; electrolytic: positive
        "ボルタ電池：負；電解槽：正",
        // EN: negative in both
        "どちらも負",
        // EN: positive in both
        "どちらも正",
      ],
      hints: [
        // EN: In both cells the anode is where oxidation happens. In which cell does the anode push electrons out, and in which is electron removal forced by the power supply?
        "どちらの電池でも、アノードは酸化が起こる電極です。アノードが電子を送り出すのはどちらの電池で、電源によって電子が無理やり取り除かれるのはどちらの電池でしょうか。",
      ],
      // EN: <p>Voltaic: oxidation at the anode releases electrons into the wire, so it is <strong>negative</strong>. Electrolytic: the power supply pulls electrons away from the anode, which is connected to the positive terminal, so it is <strong>positive</strong>.</p>
      solution: "<p>ボルタ電池：アノードでの酸化で電子が導線に放出されるので、<strong>負</strong>です。電解槽：電源がアノードから電子を引き離します。アノードは電源の正極につながれているので、<strong>正</strong>です。</p>",
      misconception: {
        // EN (option A): This is the wrong way round. In a voltaic cell the anode releases electrons into the wire, so it is negative.
        "0": "これは逆です。ボルタ電池では、アノードが電子を導線に放出するので、負です。",
        // EN (option C): In an electrolytic cell the anode is connected to the positive terminal of the supply, to pull electrons from the anions.
        "2": "電解槽では、アノードは電源の正極につながれていて、陰イオンから電子を引き離します。",
        // EN (option D): In a voltaic cell, oxidation at the anode pushes electrons out into the wire, making it the negative electrode.
        "3": "ボルタ電池では、アノードでの酸化によって電子が導線へ送り出されるので、アノードは負極になります。",
      },
    },

    // ── r3-2-q027 · multi · exam · SL · Reactivity 3.2.6 · 2 marks
    "r3-2-q027": {
      // EN: <p>A voltaic cell is made from a nickel electrode in <span class="chem">Ni^2+(aq)</span> and a silver electrode in <span class="chem">Ag+(aq)</span>, joined by a wire and a salt bridge of <span class="chem">KNO3(aq)</span>. Nickel is above silver in the activity series. Which statements are correct? Select all that apply.</p>
      stem: "<p>ボルタ電池を、<span class=\"chem\">Ni^2+(aq)</span> に浸したニッケルの電極と、<span class=\"chem\">Ag+(aq)</span> に浸した銀の電極でつくり、導線と、<span class=\"chem\">KNO3(aq)</span> の塩橋でつなぎます。反応性系列で、ニッケルは銀より上にあります。正しい文はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: Nickel is the anode.
        "ニッケルがアノードである。",
        // EN: Electrons flow from the silver electrode to the nickel electrode in the wire.
        "導線の中を、電子は銀の電極からニッケルの電極へ流れる。",
        // EN: The mass of the silver electrode increases.
        "銀の電極の質量が増える。",
        // EN: Nitrate ions in the salt bridge move towards the nickel half-cell.
        "塩橋の中の硝酸イオンは、ニッケルの半電池へ移動する。",
        // EN: Silver ions are oxidized.
        "銀イオンが酸化される。",
      ],
      hints: [
        // EN: The more reactive metal is oxidized and is the anode.
        "反応性の高い金属が酸化され、アノードになります。",
        // EN: Positive Ni<sup>2+</sup> ions build up in the anode compartment. Which ions from the salt bridge balance them?
        "アノード側の溶液には、正の Ni<sup>2+</sup> イオンがたまります。塩橋のどのイオンが、それを打ち消すでしょうか。",
      ],
      // EN: <p>Ni is more reactive, so it is oxidized at the anode: <span class="chem">Ni -> Ni^2+ + 2e-</span>. Electrons flow through the wire to silver, where <span class="chem">Ag+ + e- -> Ag</span> deposits silver, so its mass increases. NO<sub>3</sub><sup>−</sup> ions move towards the nickel half-cell to balance the new Ni<sup>2+</sup> ions.</p>
      solution: "<p>Ni のほうが反応性が高いので、アノードで酸化されます：<span class=\"chem\">Ni -> Ni^2+ + 2e-</span>。電子は導線を通って銀へ流れ、そこで <span class=\"chem\">Ag+ + e- -> Ag</span> により銀が析出するので、質量が増えます。NO<sub>3</sub><sup>−</sup> イオンは、新しくできた Ni<sup>2+</sup> イオンの電荷を打ち消すために、ニッケルの半電池へ移動します。</p>",
      misconception: {
        // EN (option B): Nickel is oxidized and releases electrons, so electrons flow from nickel to silver.
        "1": "ニッケルが酸化されて電子を放出するので、電子はニッケルから銀へ流れます。",
        // EN (option E): Silver ions gain electrons: Ag<sup>+</sup> + e<sup>−</sup> → Ag. That is reduction.
        "4": "銀イオンは電子を得ます：Ag<sup>+</sup> + e<sup>−</sup> → Ag。これは還元です。",
      },
    },

    // ── r3-2-q028 · short · exam · SL · Reactivity 3.2.6 · 4 marks
    "r3-2-q028": {
      // EN: <p>A voltaic cell is made from a zinc electrode in zinc sulfate solution and a copper electrode in copper(II) sulfate solution, joined by a wire and a salt bridge.</p><p>(a) Write the half-equation at each electrode. [2]</p><p>(b) State the direction of electron flow in the wire. [1]</p><p>(c) State the purpose of the salt bridge. [1]</p>
      stem: "<p>ボルタ電池を、硫酸亜鉛の水溶液に浸した亜鉛の電極と、硫酸銅(II)の水溶液に浸した銅の電極でつくり、導線と塩橋でつなぎます。</p><p>(a) 各電極での半反応式を書きなさい (write)。[2]</p><p>(b) 導線の中の電子が流れる向きを述べなさい (state)。[1]</p><p>(c) 塩橋の目的を述べなさい (state)。[1]</p>",
      hints: [
        // EN: Zinc is above copper in the activity series.
        "反応性系列で、亜鉛は銅より上にあります。",
        // EN: Electrons cannot pass through solutions. So what moves in the salt bridge?
        "電子は溶液の中を通れません。では、塩橋の中を動くのは何でしょうか。",
      ],
      // EN: <p>Zinc is more reactive, so it is oxidized (anode, negative). Copper(II) ions are reduced at the copper cathode. Electrons travel in the wire from zinc to copper. The salt bridge allows ions (not electrons) to move, completing the circuit and balancing the charges in the two solutions.</p>
      solution: "<p>亜鉛のほうが反応性が高いので、酸化されます（アノード、負極）。銅(II)イオンは、銅のカソードで還元されます。電子は導線の中を、亜鉛から銅へ流れます。塩橋は、イオン（電子ではありません）が移動できるようにして、回路を完成させ、2 つの溶液の電荷のつり合いを保ちます。</p>",
      // EN: <p>(a) Anode (zinc): <span class="chem">Zn -> Zn^2+ + 2e-</span>. Cathode (copper): <span class="chem">Cu^2+ + 2e- -> Cu</span>.</p><p>(b) From the zinc electrode to the copper electrode.</p><p>(c) It lets ions move between the half-cells, which completes the circuit and keeps each solution electrically neutral.</p>
      answer: "<p>(a) アノード（亜鉛）：<span class=\"chem\">Zn -> Zn^2+ + 2e-</span>。カソード（銅）：<span class=\"chem\">Cu^2+ + 2e- -> Cu</span>。</p><p>(b) 亜鉛の電極から銅の電極へ。</p><p>(c) 半電池どうしの間でイオンが移動できるようにして、回路を完成させ、それぞれの溶液を電気的に中性に保つ。</p>",
      markscheme: [
        // EN: Zn → Zn<sup>2+</sup> + 2e<sup>−</sup> at the zinc electrode (anode).
        "亜鉛の電極（アノード）での Zn → Zn<sup>2+</sup> + 2e<sup>−</sup>。",
        // EN: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu at the copper electrode (cathode).
        "銅の電極（カソード）での Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu。",
        // EN: Electrons flow from Zn to Cu through the wire.
        "電子は導線を通って Zn から Cu へ流れる。",
        // EN: Salt bridge: allows ions to flow / completes the circuit / maintains electrical neutrality of the solutions.
        "塩橋：イオンが流れるようにする／回路を完成させる／溶液の電気的な中性を保つ。",
      ],
    },

    // ── r3-2-q029 · short · exam · SL · Reactivity 3.2.7 · 2 marks
    "r3-2-q029": {
      // EN: <p>In a lead–acid battery, one electrode reaction during discharge is:</p><p><span class="chem">Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-</span></p><p>Deduce the equation for the reaction at this electrode when the battery is being charged, and state whether it is now the anode or the cathode.</p>
      stem: "<p>鉛蓄電池で、放電時の電極の反応の 1 つは次のとおりです。</p><p><span class=\"chem\">Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-</span></p><p>電池を充電しているときのこの電極での反応式を導き (deduce)、この電極がアノードとカソードのどちらになるかを述べなさい (state)。</p>",
      hints: [
        // EN: Charging reverses each electrode reaction.
        "充電では、各電極の反応が逆になります。",
        // EN: Electrons are now gained at this electrode. What is that process called?
        "この電極では、今度は電子が得られます。その過程を何というでしょうか。",
      ],
      // EN: <p>Charging forces the discharge reactions to run backwards using electrical energy. The oxidation of Pb becomes the reduction of PbSO<sub>4</sub>: <span class="chem">PbSO4 + 2e- -> Pb + SO4^2-</span>. Reduction happens at the cathode, so this electrode, the anode during discharge, is the cathode during charging.</p>
      solution: "<p>充電では、電気エネルギーを使って、放電時の反応を逆向きに進ませます。Pb の酸化は、PbSO<sub>4</sub> の還元になります：<span class=\"chem\">PbSO4 + 2e- -> Pb + SO4^2-</span>。還元が起こるのはカソードなので、放電時にアノードだったこの電極は、充電時にはカソードです。</p>",
      // EN: <p><span class="chem">PbSO4(s) + 2e- -> Pb(s) + SO4^2-(aq)</span>. This is a reduction, so during charging this electrode is the <strong>cathode</strong>.</p>
      answer: "<p><span class=\"chem\">PbSO4(s) + 2e- -> Pb(s) + SO4^2-(aq)</span>。これは還元なので、充電時にはこの電極は<strong>カソード</strong>です。</p>",
      markscheme: [
        // EN: The equation reversed: PbSO<sub>4</sub> + 2e<sup>−</sup> → Pb + SO<sub>4</sub><sup>2−</sup>.
        "反応式を逆にする：PbSO<sub>4</sub> + 2e<sup>−</sup> → Pb + SO<sub>4</sub><sup>2−</sup>。",
        // EN: Cathode, because reduction now takes place there.
        "カソード。そこで今度は還元が起こるため。",
      ],
    },

    // ── r3-2-q030 · mcq · exam · SL · Reactivity 3.2.7 · 1 mark
    "r3-2-q030": {
      // EN: <p>What is an advantage of a secondary (rechargeable) cell compared with a primary cell?</p>
      stem: "<p>二次電池（充電できる電池）には、一次電池とくらべて、どのような長所がありますか。</p>",
      options: [
        // EN: It produces electricity without a chemical reaction.
        "化学反応なしで電気を生み出す。",
        // EN: It never needs to be replaced.
        "取り替える必要がまったくない。",
        // EN: It can be recharged and used many times, so fewer cells are thrown away.
        "充電して何度も使えるので、捨てられる電池が少なくなる。",
        // EN: It runs for as long as fuel is supplied to it.
        "燃料を供給しているかぎり、はたらき続ける。",
      ],
      hints: [
        // EN: What does "rechargeable" let you do?
        "「充電できる」と、何ができるのでしょうか。",
      ],
      // EN: <p>A secondary cell’s reactions can be reversed by applying electrical energy, so it is <strong>recharged and reused</strong>. That means less waste and lower long-term cost, although it usually costs more to buy and its capacity falls with use.</p>
      solution: "<p>二次電池の反応は、電気エネルギーを加えることで逆向きにできるので、<strong>充電して再び使えます</strong>。そのため、廃棄物が少なく、長い目で見た費用も低くなります。ただし、買うときの値段はふつう高く、使うと容量が減ります。</p>",
      misconception: {
        // EN (option A): Every cell, primary or secondary, produces electricity from a redox reaction.
        "0": "一次電池でも二次電池でも、すべての電池は、酸化還元反応から電気を生み出します。",
        // EN (option B): A secondary cell can be recharged many times, but its performance falls over many cycles and it is eventually replaced.
        "1": "二次電池は何度も充電できますが、何度もくり返すうちに性能が落ち、いずれは取り替えます。",
        // EN (option D): That describes a fuel cell, which uses a continuous supply of fuel.
        "3": "これは燃料電池の説明です。燃料電池は、燃料を連続して供給します。",
      },
    },

    // ── r3-2-q031 · mcq · exam · SL · Reactivity 3.2.8 · 1 mark
    "r3-2-q031": {
      // EN: <p>Why does molten sodium chloride conduct electricity although solid sodium chloride does not?</p>
      stem: "<p>固体の塩化ナトリウムは電気を通さないのに、融解した塩化ナトリウムが電気を通すのはなぜですか。</p>",
      options: [
        // EN: In the molten salt the electrons are free to move.
        "融解した塩の中では、電子が自由に動ける。",
        // EN: Melting breaks the molecules into ions.
        "融解すると、分子がイオンに分かれる。",
        // EN: The solid contains no ions.
        "固体にはイオンが含まれていない。",
        // EN: In the molten salt the ions are free to move.
        "融解した塩の中では、イオンが自由に動ける。",
      ],
      hints: [
        // EN: What carries the charge in the melt? What stops it moving in the solid?
        "融解した状態で、電荷を運ぶのは何でしょうか。固体では、何がそれを動けなくしているでしょうか。",
      ],
      // EN: <p>Both the solid and the melt are made of Na<sup>+</sup> and Cl<sup>−</sup> ions. In the solid they are fixed in the lattice. In the melt the <strong>ions are mobile</strong>, so they move to the electrodes and carry the current.</p>
      solution: "<p>固体も融解した状態も、Na<sup>+</sup> イオンと Cl<sup>−</sup> イオンでできています。固体では、イオンは結晶格子に固定されています。融解した状態では、<strong>イオンが動ける</strong>ので、電極へ移動して電流を運びます。</p>",
      misconception: {
        // EN (option A): Electrons do not travel through the melt. The current in a molten salt is carried by moving ions.
        "0": "電子は、融解した塩の中を通りません。融解した塩の中で電流を運ぶのは、移動するイオンです。",
        // EN (option B): Sodium chloride is ionic in the solid too. It has no molecules; melting only lets the ions move.
        "1": "塩化ナトリウムは、固体でもイオンからできています。分子はありません。融解すると、イオンが動けるようになるだけです。",
        // EN (option C): Solid sodium chloride is made of ions, but they are held in fixed positions in the lattice.
        "2": "固体の塩化ナトリウムはイオンでできていますが、イオンは結晶格子の決まった位置に固定されています。",
      },
    },

    // ── r3-2-q032 · short · exam · SL · Reactivity 3.2.8 · 3 marks
    "r3-2-q032": {
      // EN: <p>Molten lead(II) bromide is electrolysed using graphite electrodes.</p><p>Write the half-equation at each electrode and state which electrode is connected to the negative terminal of the power supply.</p>
      stem: "<p>融解した臭化鉛(II)を、黒鉛の電極で電気分解します。</p><p>各電極での半反応式を書き (write)、電源の負極につながれているのはどちらの電極かを述べなさい (state)。</p>",
      hints: [
        // EN: Positive ions go to the negative electrode.
        "正のイオンは、負の電極へ向かいます。",
        // EN: Bromine is diatomic.
        "臭素は二原子分子です。",
      ],
      // EN: <p>Pb<sup>2+</sup> ions move to the negative electrode (cathode) and are reduced to molten lead. Br<sup>−</sup> ions move to the positive electrode (anode) and are oxidized to bromine, seen as brown vapour.</p>
      solution: "<p>Pb<sup>2+</sup> イオンは負の電極（カソード）へ移動し、還元されて融解した鉛になります。Br<sup>−</sup> イオンは正の電極（アノード）へ移動し、酸化されて臭素になり、褐色の蒸気として見えます。</p>",
      // EN: <p>Cathode: <span class="chem">Pb^2+ + 2e- -> Pb</span>. Anode: <span class="chem">2Br- -> Br2 + 2e-</span>. The cathode is connected to the negative terminal.</p>
      answer: "<p>カソード：<span class=\"chem\">Pb^2+ + 2e- -> Pb</span>。アノード：<span class=\"chem\">2Br- -> Br2 + 2e-</span>。カソードが電源の負極につながれている。</p>",
      markscheme: [
        // EN: Cathode: Pb<sup>2+</sup> + 2e<sup>−</sup> → Pb.
        "カソード：Pb<sup>2+</sup> + 2e<sup>−</sup> → Pb。",
        // EN: Anode: 2Br<sup>−</sup> → Br<sub>2</sub> + 2e<sup>−</sup> (accept Br<sup>−</sup> → ½Br<sub>2</sub> + e<sup>−</sup>).
        "アノード：2Br<sup>−</sup> → Br<sub>2</sub> + 2e<sup>−</sup>（Br<sup>−</sup> → ½Br<sub>2</sub> + e<sup>−</sup> も可）。",
        // EN: The cathode (where lead forms) is negative.
        "カソード（鉛ができる電極）が負である。",
      ],
    },

    // ── r3-2-q033 · mcq · exam · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q033": {
      // EN: <p>Which method gives the best yield of ethanal from ethanol?</p>
      stem: "<p>ethanol から ethanal を最も多く得られる方法はどれですか。</p>",
      options: [
        // EN: Warm with acidified potassium dichromate(VI) and distil off the product as it forms.
        "酸性にした二クロム酸カリウム(VI)と温め、生成物ができるそばから蒸留で取り出す。",
        // EN: Heat with acidified potassium dichromate(VI) under reflux.
        "酸性にした二クロム酸カリウム(VI)と、還流しながら加熱する。",
        // EN: Heat with hydrogen and a nickel catalyst.
        "水素とニッケル触媒とともに加熱する。",
        // EN: Heat under reflux with excess oxidizing agent, then distil.
        "過剰の酸化剤と還流しながら加熱し、そのあと蒸留する。",
      ],
      hints: [
        // EN: Ethanal can be oxidized further. How do you stop that from happening?
        "ethanal は、さらに酸化されることがあります。それを防ぐにはどうすればよいでしょうか。",
      ],
      // EN: <p>Ethanal (boiling point 20 °C) is more volatile than ethanol. If it is <strong>distilled off as soon as it forms</strong>, it leaves the oxidizing mixture before it can be oxidized to ethanoic acid.</p>
      solution: "<p>ethanal（沸点 20 °C）は、ethanol より揮発しやすい物質です。<strong>できるそばから蒸留で取り出す</strong>と、ethanoic acid に酸化される前に、酸化剤の混合物から出ていきます。</p>",
      misconception: {
        // EN (option B): Under reflux the ethanal stays in the flask and is oxidized further to ethanoic acid.
        "1": "還流すると、ethanal はフラスコの中に残り、さらに酸化されて ethanoic acid になります。",
        // EN (option C): Hydrogen and nickel bring about reduction (hydrogenation), not oxidation.
        "2": "水素とニッケルは、酸化ではなく還元（水素付加）を起こします。",
        // EN (option D): Reflux with excess oxidizing agent converts ethanol all the way to ethanoic acid before you distil.
        "3": "過剰の酸化剤と還流すると、蒸留する前に、ethanol が ethanoic acid まで完全に酸化されます。",
      },
    },

    // ── r3-2-q034 · short · exam · SL · Reactivity 3.2.9 · 3 marks
    "r3-2-q034": {
      // EN: <p>Butan-1-ol is heated under reflux with excess acidified potassium dichromate(VI).</p><p>Write equations, using [O] for the oxidizing agent, for the two steps of the oxidation, and name the final organic product.</p>
      stem: "<p>butan-1-ol を、過剰の酸性にした二クロム酸カリウム(VI)と還流しながら加熱します。</p><p>酸化剤を [O] として、酸化の 2 つの段階の反応式を書き (write)、最終的な有機化合物の名前を答えなさい。</p>",
      hints: [
        // EN: A primary alcohol is oxidized first to an aldehyde, then to a carboxylic acid.
        "第一級アルコールは、まずアルデヒドに、次にカルボン酸に酸化されます。",
        // EN: The first step removes two H atoms, which end up in water. The second adds one O atom.
        "段階 1 では、2 個の H 原子が取り除かれて水になります。段階 2 では、O 原子が 1 個加わります。",
      ],
      // EN: <p>Butan-1-ol is primary. Under reflux the intermediate butanal stays in the flask and is oxidized further. The final product is <strong>butanoic acid</strong>. Overall: <span class="chem">CH3CH2CH2CH2OH + 2[O] -> CH3CH2CH2COOH + H2O</span>. The orange dichromate turns green.</p>
      solution: "<p>butan-1-ol は第一級です。還流すると、中間体の butanal はフラスコの中に残り、さらに酸化されます。最終的な生成物は <strong>butanoic acid</strong> です。全体：<span class=\"chem\">CH3CH2CH2CH2OH + 2[O] -> CH3CH2CH2COOH + H2O</span>。橙色の二クロム酸イオンは緑色に変わります。</p>",
      // EN: <p><span class="chem">CH3CH2CH2CH2OH + [O] -> CH3CH2CH2CHO + H2O</span></p><p><span class="chem">CH3CH2CH2CHO + [O] -> CH3CH2CH2COOH</span></p><p>Final product: butanoic acid.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2CH2OH + [O] -> CH3CH2CH2CHO + H2O</span></p><p><span class=\"chem\">CH3CH2CH2CHO + [O] -> CH3CH2CH2COOH</span></p><p>最終的な生成物：butanoic acid。</p>",
      markscheme: [
        // EN: Step 1: butan-1-ol + [O] → butanal + H<sub>2</sub>O, balanced.
        "段階 1：butan-1-ol + [O] → butanal + H<sub>2</sub>O、係数が合っている。",
        // EN: Step 2: butanal + [O] → butanoic acid, balanced.
        "段階 2：butanal + [O] → butanoic acid、係数が合っている。",
        // EN: Final product named: butanoic acid.
        "最終的な生成物の名前を答えている：butanoic acid。",
      ],
    },

    // ── r3-2-q035 · numeric · exam · SL · Reactivity 3.2.11 · 2 marks
    "r3-2-q035": {
      // EN: <p>0.150 mol of propyne, <span class="chem">CH3C≡CH</span>, is completely hydrogenated to propane. Calculate the volume of hydrogen needed, in dm<sup>3</sup>, at STP.</p>
      stem: "<p>0.150 mol の propyne <span class=\"chem\">CH3C≡CH</span> を完全に水素付加して propane にします。必要な水素の体積を、STP で dm<sup>3</sup> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: A triple bond contains two π bonds. How many moles of H<sub>2</sub> does one mole of an alkyne need to become an alkane?
        "三重結合には π 結合が 2 つあります。アルキン 1 mol がアルカンになるには、H<sub>2</sub> は何 mol 必要でしょうか。",
        // EN: Use V = n × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "V = n × 22.7 dm<sup>3</sup> mol<sup>−1</sup> を使います。",
      ],
      // EN: <div class="worked__math">CH<sub>3</sub>C≡CH + 2H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub></div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = 2 × 0.150 mol = 0.300 mol</div><div class="worked__math"><i>V</i> = 0.300 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>6.81 dm<sup>3</sup></b></div>
      solution: "<div class=\"worked__math\">CH<sub>3</sub>C≡CH + 2H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub></div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 2 × 0.150 mol = 0.300 mol</div><div class=\"worked__math\"><i>V</i> = 0.300 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>6.81 dm<sup>3</sup></b></div>",
    },

    // ── r3-2-q036 · order · exam · SL · Reactivity 3.2.3 · 2 marks
    "r3-2-q036": {
      // EN: <p>A student tested four metals, P, Q, R and S, with solutions of each other’s ions:</p><ul><li>R displaced P from a solution of P ions.</li><li>P displaced Q from a solution of Q ions.</li><li>Q displaced S from a solution of S ions.</li><li>S did not displace any of the others.</li></ul><p>Put the metals in order of reactivity, most reactive first.</p>
      stem: "<p>ある生徒が、4 つの金属 P、Q、R、S を、たがいのイオンの溶液で調べました。</p><ul><li>R は、P のイオンの溶液から P を置換した。</li><li>P は、Q のイオンの溶液から Q を置換した。</li><li>Q は、S のイオンの溶液から S を置換した。</li><li>S は、ほかのどの金属も置換しなかった。</li></ul><p>金属を、反応性の高い順に並べなさい。</p>",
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
        "ほかの金属を置換する金属は、その金属より反応性が高いです。",
        // EN: Chain the results: R &gt; P, P &gt; Q, Q &gt; S.
        "結果をつなげましょう：R &gt; P、P &gt; Q、Q &gt; S。",
      ],
      // EN: <p>R &gt; P (R displaces P), P &gt; Q and Q &gt; S. So the order is <strong>R, P, Q, S</strong>.</p>
      solution: "<p>R &gt; P（R が P を置換）、P &gt; Q、Q &gt; S です。よって、順番は <strong>R、P、Q、S</strong> です。</p>",
    },

    // ── r3-2-q037 · numeric · challenge · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q037": {
      // EN: <p>Iodine oxidizes thiosulfate ions, <span class="chem">S2O3^2-</span>, to tetrathionate ions, <span class="chem">S4O6^2-</span>. Deduce the average oxidation state of sulfur in <span class="chem">S4O6^2-</span>. Give the answer as a decimal number with its sign.</p>
      stem: "<p>ヨウ素が、チオ硫酸イオン <span class=\"chem\">S2O3^2-</span> を、テトラチオン酸イオン <span class=\"chem\">S4O6^2-</span> に酸化します。<span class=\"chem\">S4O6^2-</span> の中の硫黄の平均の酸化数を導きなさい (deduce)。答えは、符号をつけた小数で書きます。</p>",
      hints: [
        // EN: The oxidation states add up to the charge, −2.
        "酸化数の合計は、電荷の −2 に等しくなります。",
        // EN: 4x + 6(−2) = −2.
        "4x + 6(−2) = −2。",
      ],
      // EN: <div class="worked__math">4<i>x</i> + 6(−2) = −2</div><div class="worked__math">4<i>x</i> = +10</div><div class="worked__math"><i>x</i> = <b>+2.5</b></div><p>A non-integer value is an average: the four sulfur atoms are not all in the same environment. In <span class="chem">S2O3^2-</span> the average is +2, so sulfur is oxidized from +2 to +2.5.</p>
      solution: "<div class=\"worked__math\">4<i>x</i> + 6(−2) = −2</div><div class=\"worked__math\">4<i>x</i> = +10</div><div class=\"worked__math\"><i>x</i> = <b>+2.5</b></div><p>整数でない値は平均です。4 つの硫黄原子は、すべてが同じ環境にあるわけではありません。<span class=\"chem\">S2O3^2-</span> では平均が +2 なので、硫黄は +2 から +2.5 へ酸化されます。</p>",
    },

    // ── r3-2-q038 · order · challenge · SL · Reactivity 3.2.9 · 2 marks
    "r3-2-q038": {
      // EN: <p>Put these one-carbon compounds in order of the oxidation state of the carbon atom, lowest first. (Each step is an oxidation.)</p>
      stem: "<p>炭素原子の酸化数が低い順に、次の炭素 1 個の化合物を並べなさい。（各段階は酸化です。）</p>",
      options: [
        // EN: methane, <span class="chem">CH4</span>
        "methane、<span class=\"chem\">CH4</span>",
        // EN: methanol, <span class="chem">CH3OH</span>
        "methanol、<span class=\"chem\">CH3OH</span>",
        // EN: methanal, <span class="chem">HCHO</span>
        "methanal、<span class=\"chem\">HCHO</span>",
        // EN: methanoic acid, <span class="chem">HCOOH</span>
        "methanoic acid、<span class=\"chem\">HCOOH</span>",
        // EN: carbon dioxide, <span class="chem">CO2</span>
        "二酸化炭素、<span class=\"chem\">CO2</span>",
      ],
      hints: [
        // EN: Use H = +1 and O = −2 and solve for C in each.
        "H = +1、O = −2 として、それぞれの C を求めましょう。",
        // EN: Each extra O, or each two H atoms removed, raises the carbon by 2.
        "O が 1 個増えるごとに、または H 原子が 2 個取り除かれるごとに、炭素の酸化数は 2 上がります。",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: <i>x</i> + 4 = 0, <i>x</i> = −4</div><div class="worked__math">CH<sub>3</sub>OH: <i>x</i> + 4 − 2 = 0, <i>x</i> = −2</div><div class="worked__math">HCHO: <i>x</i> + 2 − 2 = 0, <i>x</i> = 0</div><div class="worked__math">HCOOH: <i>x</i> + 2 − 4 = 0, <i>x</i> = +2</div><div class="worked__math">CO<sub>2</sub>: <i>x</i> − 4 = 0, <i>x</i> = +4</div><p>Alcohol → aldehyde → carboxylic acid is a series of oxidations, which is why these reactions use an oxidizing agent such as acidified dichromate.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>: <i>x</i> + 4 = 0, <i>x</i> = −4</div><div class=\"worked__math\">CH<sub>3</sub>OH: <i>x</i> + 4 − 2 = 0, <i>x</i> = −2</div><div class=\"worked__math\">HCHO: <i>x</i> + 2 − 2 = 0, <i>x</i> = 0</div><div class=\"worked__math\">HCOOH: <i>x</i> + 2 − 4 = 0, <i>x</i> = +2</div><div class=\"worked__math\">CO<sub>2</sub>: <i>x</i> − 4 = 0, <i>x</i> = +4</div><p>アルコール → アルデヒド → カルボン酸は、酸化が続く一連の変化です。そのため、これらの反応では、酸性にした二クロム酸塩のような酸化剤を使います。</p>",
    },

    // ── r3-2-q039 · short · challenge · SL · Reactivity 3.2.2 · 3 marks
    "r3-2-q039": {
      // EN: <p>In acidic solution, bromate(V) ions, <span class="chem">BrO3-</span>, oxidize iodide ions to iodine and are themselves reduced to bromide ions.</p><p>Deduce the two half-equations and the overall ionic equation.</p>
      stem: "<p>酸性の水溶液中で、臭素酸(V)イオン <span class=\"chem\">BrO3-</span> が、ヨウ化物イオンをヨウ素に酸化し、それ自身は臭化物イオンに還元されます。</p><p>2 つの半反応式と、全体のイオン反応式を導きなさい (deduce)。</p>",
      hints: [
        // EN: Br goes from +5 to −1: that is 6 electrons.
        "Br は +5 から −1 になります：電子 6 個分です。",
        // EN: Multiply the iodide half-equation by 3.
        "ヨウ化物イオンの半反応式を 3 倍します。",
      ],
      // EN: <p>Bromate: one Br each side; 3 O need 3H<sub>2</sub>O on the right; 6H<sup>+</sup> on the left; charge −1 + 6 = +5 on the left and −1 on the right, so add 6e<sup>−</sup> to the left. Iodide releases 2e<sup>−</sup> per I<sub>2</sub>, so multiply by 3 and add. Charge check: −1 + 6 − 6 = −1 on the left and −1 on the right.</p>
      solution: "<p>臭素酸イオン：Br は両辺に 1 個ずつ。3 個の O には、右辺に 3H<sub>2</sub>O が必要。左辺に 6H<sup>+</sup>。電荷は、左辺が −1 + 6 = +5、右辺が −1 なので、左辺に 6e<sup>−</sup> を加えます。ヨウ化物イオンは I<sub>2</sub> 1 個につき 2e<sup>−</sup> を放出するので、3 倍して足します。電荷の確認：左辺は −1 + 6 − 6 = −1、右辺は −1 です。</p>",
      // EN: <p>Reduction: <span class="chem">BrO3- + 6H+ + 6e- -> Br- + 3H2O</span></p><p>Oxidation: <span class="chem">2I- -> I2 + 2e-</span></p><p>Overall: <span class="chem">BrO3- + 6H+ + 6I- -> Br- + 3I2 + 3H2O</span></p>
      answer: "<p>還元：<span class=\"chem\">BrO3- + 6H+ + 6e- -> Br- + 3H2O</span></p><p>酸化：<span class=\"chem\">2I- -> I2 + 2e-</span></p><p>全体：<span class=\"chem\">BrO3- + 6H+ + 6I- -> Br- + 3I2 + 3H2O</span></p>",
      markscheme: [
        // EN: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → Br<sup>−</sup> + 3H<sub>2</sub>O.
        "BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → Br<sup>−</sup> + 3H<sub>2</sub>O。",
        // EN: 2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup>.
        "2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup>。",
        // EN: Overall: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6I<sup>−</sup> → Br<sup>−</sup> + 3I<sub>2</sub> + 3H<sub>2</sub>O.
        "全体：BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6I<sup>−</sup> → Br<sup>−</sup> + 3I<sub>2</sub> + 3H<sub>2</sub>O。",
      ],
    },

    // ── r3-2-q040 · mcq · challenge · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q040": {
      // EN: <p>Ethanol is oxidized to ethanoic acid by acidified dichromate(VI), which is reduced to <span class="chem">Cr^3+</span>. The half-equations are:</p><p><span class="chem">Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O</span></p><p><span class="chem">CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-</span></p><p>What is the mole ratio of dichromate(VI) ions to ethanol in the overall equation?</p>
      stem: "<p>ethanol は、酸性にした二クロム酸(VI)によって ethanoic acid に酸化され、二クロム酸(VI)は <span class=\"chem\">Cr^3+</span> に還元されます。半反応式は次のとおりです。</p><p><span class=\"chem\">Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O</span></p><p><span class=\"chem\">CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-</span></p><p>全体の反応式での、二クロム酸(VI)イオンと ethanol の物質量の比はどれですか。</p>",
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
        "6 と 4 の最小公倍数を求めましょう。",
      ],
      // EN: <p>The lowest common multiple of 6 and 4 is 12. So 2Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> accept 12e<sup>−</sup>, and 3CH<sub>3</sub>CH<sub>2</sub>OH release 12e<sup>−</sup>. The ratio is <strong>2 : 3</strong>: <span class="chem">2Cr2O7^2- + 3CH3CH2OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O</span>.</p>
      solution: "<p>6 と 4 の最小公倍数は 12 です。そのため、2Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> が 12e<sup>−</sup> を受け取り、3CH<sub>3</sub>CH<sub>2</sub>OH が 12e<sup>−</sup> を放出します。比は <strong>2 : 3</strong> です：<span class=\"chem\">2Cr2O7^2- + 3CH3CH2OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O</span>。</p>",
      misconception: {
        // EN (option A): This is the right pair of numbers the wrong way round. Dichromate takes 6 electrons each and ethanol gives 4, so fewer dichromate ions are needed.
        "0": "これは正しい数の組を逆にしたものです。二クロム酸イオンは 1 個につき電子を 6 個受け取り、ethanol は 4 個放出するので、必要な二クロム酸イオンはそれより少なくなります。",
        // EN (option C): The two half-equations transfer different numbers of electrons, 6 and 4, so they cannot combine 1 : 1.
        "2": "2 つの半反応式で移動する電子の数は、6 個と 4 個で異なるので、1 : 1 では組み合わせられません。",
        // EN (option D): This is the ratio for an oxidation to ethanal (2 electrons per ethanol). Here ethanol releases 4 electrons.
        "3": "これは、ethanal への酸化（ethanol 1 個につき電子 2 個）の比です。ここでは、ethanol は電子を 4 個放出します。",
      },
    },

    // ── r3-2-q041 · numeric · challenge · SL · Reactivity 3.2.4 · 3 marks
    "r3-2-q041": {
      // EN: <p>A 2.00 g sample of a powder of zinc and copper is added to excess dilute hydrochloric acid. When the reaction stops, 0.512 dm<sup>3</sup> of hydrogen has been collected, measured at STP. Calculate the percentage by mass of zinc in the powder.</p>
      stem: "<p>亜鉛と銅の粉末の試料 2.00 g を、過剰の希塩酸に加えます。反応が止まったとき、STP で測って 0.512 dm<sup>3</sup> の水素が集まっていました。粉末の中の亜鉛の質量パーセントを計算しなさい (calculate)。</p>",
      hints: [
        // EN: Only one of the two metals reacts with the acid. Which one?
        "2 つの金属のうち、酸と反応するのは一方だけです。どちらでしょうか。",
        // EN: Find n(H<sub>2</sub>) using 22.7 dm<sup>3</sup> mol<sup>−1</sup>. Each Zn gives one H<sub>2</sub>.
        "22.7 dm<sup>3</sup> mol<sup>−1</sup> を使って n(H<sub>2</sub>) を求めましょう。Zn 1 個から H<sub>2</sub> が 1 個できます。",
      ],
      // EN: <div class="worked__math">Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>; copper does not react</div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.512 dm<sup>3</sup> / 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 0.022555 mol = <i>n</i>(Zn)</div><div class="worked__math"><i>m</i>(Zn) = 0.022555 mol × 65.38 g mol<sup>−1</sup> = 1.4747 g</div><div class="worked__math">% Zn = 1.4747 g / 2.00 g × 100 = <b>73.7 %</b></div>
      solution: "<div class=\"worked__math\">Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>；銅は反応しない</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.512 dm<sup>3</sup> / 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 0.022555 mol = <i>n</i>(Zn)</div><div class=\"worked__math\"><i>m</i>(Zn) = 0.022555 mol × 65.38 g mol<sup>−1</sup> = 1.4747 g</div><div class=\"worked__math\">% Zn = 1.4747 g / 2.00 g × 100 = <b>73.7 %</b></div>",
    },

    // ── r3-2-q042 · multi · challenge · SL · Reactivity 3.2.7 · 2 marks
    "r3-2-q042": {
      // EN: <p>Which statements about charging a secondary cell are correct? Select all that apply.</p>
      stem: "<p>二次電池の充電について、正しい文はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: The electrode that was the anode during discharge becomes the cathode.
        "放電のときにアノードだった電極が、カソードになる。",
        // EN: Charging is non-spontaneous, so it needs an external source of electrical energy.
        "充電は自発的でないので、外部の電気エネルギーの供給源が必要である。",
        // EN: Each electrode reaction runs in the reverse direction to discharge.
        "各電極の反応は、放電とは逆向きに進む。",
        // EN: Charging converts chemical energy into electrical energy.
        "充電は、化学エネルギーを電気エネルギーに変える。",
        // EN: Oxidation still happens at the same electrode as during discharge.
        "酸化は、放電のときと同じ電極で起こり続ける。",
      ],
      hints: [
        // EN: During charging, the cell behaves as an electrolytic cell.
        "充電中、電池は電解槽としてはたらきます。",
      ],
      // EN: <p>Charging reverses both electrode reactions using electrical energy from outside. The electrode that was oxidized during discharge is now reduced, so it becomes the cathode. Electrical energy is stored as chemical energy.</p>
      solution: "<p>充電では、外部からの電気エネルギーを使って、2 つの電極の反応を両方とも逆にします。放電のときに酸化されていた電極が、今度は還元されるので、カソードになります。電気エネルギーは、化学エネルギーとしてたくわえられます。</p>",
      misconception: {
        // EN (option D): That describes discharge. Charging stores energy: electrical energy is converted into chemical energy.
        "3": "これは放電の説明です。充電はエネルギーをたくわえます。電気エネルギーが化学エネルギーに変わります。",
        // EN (option E): Every electrode reaction is reversed, so the electrode where oxidation happened now has reduction.
        "4": "すべての電極の反応が逆になるので、酸化が起こっていた電極では、今度は還元が起こります。",
      },
    },

    // ── r3-2-q043 · short · challenge · SL · Reactivity 3.2.10 · 3 marks
    "r3-2-q043": {
      // EN: <p>X, Y and Z are three isomers with the formula <span class="chem">C4H10O</span>. They are all alcohols.</p><ul><li>X is oxidized by hot acidified dichromate(VI) to <span class="chem">C4H8O</span>, which is not oxidized further, even under reflux. Reducing this product gives back X.</li><li>Y, heated under reflux with the same reagent, gives a carboxylic acid with an unbranched chain.</li><li>Z does not change the colour of the reagent.</li></ul><p>Identify X, Y and Z.</p>
      stem: "<p>X、Y、Z は、分子式 <span class=\"chem\">C4H10O</span> の 3 つの異性体です。どれもアルコールです。</p><ul><li>X は、熱した酸性の二クロム酸(VI)によって <span class=\"chem\">C4H8O</span> に酸化されます。これは還流してもそれ以上酸化されません。この生成物を還元すると X にもどります。</li><li>Y は、同じ試薬と還流しながら加熱すると、枝分かれのない鎖のカルボン酸になります。</li><li>Z は、試薬の色を変えません。</li></ul><p>X、Y、Z を特定しなさい (identify)。</p>",
      hints: [
        // EN: A product that cannot be oxidized further, and that is reduced back to a secondary alcohol, is a ketone.
        "それ以上酸化されず、還元すると第二級アルコールにもどる生成物は、ケトンです。",
        // EN: Which C<sub>4</sub>H<sub>10</sub>O alcohol has no H atom on the carbon bonded to OH?
        "C<sub>4</sub>H<sub>10</sub>O のアルコールのうち、OH と結合した炭素に H 原子がないものはどれでしょうか。",
      ],
      // EN: <p>X gives a ketone (C<sub>4</sub>H<sub>8</sub>O) that cannot be oxidized further, so X is secondary: butan-2-ol. Y gives an unbranched carboxylic acid, so it is the unbranched primary alcohol butan-1-ol. Z does not react, so it is tertiary: 2-methylpropan-2-ol. (The fourth isomer, 2-methylpropan-1-ol, is primary but branched.)</p>
      solution: "<p>X は、それ以上酸化されないケトン（C<sub>4</sub>H<sub>8</sub>O）になるので、X は第二級の butan-2-ol です。Y は枝分かれのないカルボン酸になるので、枝分かれのない第一級アルコールの butan-1-ol です。Z は反応しないので、第三級の 2-methylpropan-2-ol です。（4 つ目の異性体の 2-methylpropan-1-ol は第一級ですが、枝分かれがあります。）</p>",
      // EN: <p>X: butan-2-ol, <span class="chem">CH3CH(OH)CH2CH3</span> (a secondary alcohol, oxidized to butanone).</p><p>Y: butan-1-ol, <span class="chem">CH3CH2CH2CH2OH</span> (primary, oxidized to butanoic acid).</p><p>Z: 2-methylpropan-2-ol, <span class="chem">(CH3)3COH</span> (tertiary, not oxidized).</p>
      answer: "<p>X：butan-2-ol、<span class=\"chem\">CH3CH(OH)CH2CH3</span>（第二級アルコール。butanone に酸化される）。</p><p>Y：butan-1-ol、<span class=\"chem\">CH3CH2CH2CH2OH</span>（第一級。butanoic acid に酸化される）。</p><p>Z：2-methylpropan-2-ol、<span class=\"chem\">(CH3)3COH</span>（第三級。酸化されない）。</p>",
      markscheme: [
        // EN: X is butan-2-ol (secondary, gives the ketone butanone).
        "X は butan-2-ol（第二級で、ケトンの butanone になる）。",
        // EN: Y is butan-1-ol (primary, unbranched chain, gives butanoic acid).
        "Y は butan-1-ol（第一級で、枝分かれのない鎖。butanoic acid になる）。",
        // EN: Z is 2-methylpropan-2-ol (tertiary: the dichromate stays orange).
        "Z は 2-methylpropan-2-ol（第三級：二クロム酸イオンは橙色のまま）。",
      ],
    },

    // ── r3-2-q044 · numeric · challenge · SL · Reactivity 3.2.11 · 2 marks
    "r3-2-q044": {
      // EN: <p>1.00 mol of a mixture of propene and propyne needs exactly 1.35 mol of hydrogen to convert it completely to propane. Calculate the amount, in mol, of propyne in the mixture.</p>
      stem: "<p>propene と propyne の混合物 1.00 mol を、完全に propane にするのに、ちょうど 1.35 mol の水素が必要です。混合物の中の propyne の物質量を mol で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Propene takes 1 mol of H<sub>2</sub> per mole; propyne takes 2.
        "propene は 1 mol あたり H<sub>2</sub> 1 mol、propyne は 2 mol を取りこみます。",
        // EN: Let the amount of propyne be y. Then 2y + 1(1.00 − y) = 1.35.
        "propyne の物質量を y とします。すると、2y + 1(1.00 − y) = 1.35 です。",
      ],
      // EN: <div class="worked__math">2<i>y</i> + (1.00 − <i>y</i>) = 1.35</div><div class="worked__math"><i>y</i> + 1.00 = 1.35</div><div class="worked__math"><i>y</i> = <b>0.350 mol</b> of propyne</div><p>The mixture contains 0.350 mol of propyne and 0.650 mol of propene.</p>
      solution: "<div class=\"worked__math\">2<i>y</i> + (1.00 − <i>y</i>) = 1.35</div><div class=\"worked__math\"><i>y</i> + 1.00 = 1.35</div><div class=\"worked__math\"><i>y</i> = <b>0.350 mol</b> の propyne</div><p>混合物には、propyne が 0.350 mol、propene が 0.650 mol 含まれています。</p>",
    },

    // ── r3-2-q045 · mcq · challenge · SL · Reactivity 3.2.6 · 1 mark
    "r3-2-q045": {
      // EN: <p>A voltaic cell is made from copper in <span class="chem">Cu^2+(aq)</span> and an unknown metal M in a solution of its ions. Electrons flow through the wire from the copper electrode to M. What can be deduced?</p>
      stem: "<p>ボルタ電池を、<span class=\"chem\">Cu^2+(aq)</span> に浸した銅と、そのイオンの溶液に浸した未知の金属 M でつくります。導線の中を、電子は銅の電極から M へ流れます。何がわかりますか。</p>",
      options: [
        // EN: M is more reactive than copper and is the anode.
        "M は銅より反応性が高く、アノードである。",
        // EN: M is less reactive than copper and is the cathode.
        "M は銅より反応性が低く、カソードである。",
        // EN: M is the anode, because electrons flow towards it.
        "電子が M に向かって流れるので、M はアノードである。",
        // EN: Cu<sup>2+</sup> ions are reduced at the copper electrode.
        "銅の電極で、Cu<sup>2+</sup> イオンが還元される。",
      ],
      hints: [
        // EN: Electrons leave the electrode where oxidation happens.
        "電子は、酸化が起こる電極から出ていきます。",
      ],
      // EN: <p>Electrons leave copper, so copper is oxidized: copper is the anode and the more reactive metal of the pair. M ions are reduced at M, the cathode. So <strong>M is less reactive than copper</strong>; silver would behave like this.</p>
      solution: "<p>電子は銅から出ていくので、銅は酸化されます。銅はアノードで、この 2 つのうち反応性が高い金属です。M のイオンは、カソードの M で還元されます。したがって、<strong>M は銅より反応性が低い</strong>ことになります。銀がこのようにふるまいます。</p>",
      misconception: {
        // EN (option A): Electrons leave the anode. They leave copper here, so copper is the anode and is the more reactive metal.
        "0": "電子はアノードから出ていきます。ここでは銅から出ていくので、銅がアノードで、反応性が高い金属です。",
        // EN (option C): Electrons flow towards the cathode, where they are used in reduction.
        "2": "電子は、還元に使われるカソードに向かって流れます。",
        // EN (option D): Electrons leave the copper electrode, so copper is oxidized there: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>.
        "3": "電子は銅の電極から出ていくので、そこで銅は酸化されます：Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>。",
      },
    },

    // ── r3-2-q046 · short · challenge · SL · Reactivity 3.2.7 · 3 marks
    "r3-2-q046": {
      // EN: <p>Discuss one advantage and one disadvantage of a hydrogen fuel cell compared with a lithium-ion secondary cell for powering a car, and give one advantage of the secondary cell.</p>
      stem: "<p>自動車の動力源として、水素燃料電池がリチウムイオン二次電池と比べてもつ長所を 1 つと短所を 1 つ論じ (discuss)、さらに二次電池の長所を 1 つ挙げなさい。</p>",
      hints: [
        // EN: A fuel cell uses a continuous supply of fuel. A secondary cell stores its reactants inside and is recharged.
        "燃料電池は、燃料を連続して供給します。二次電池は、反応物を内部にためておき、充電されます。",
      ],
      // EN: <p>Good answers weigh both sides: the fuel cell refuels fast and emits only water, but hydrogen is difficult to store and is mainly made from fossil fuels at present. The secondary cell is recharged from the grid, but recharging is slow and the cell slowly loses capacity.</p>
      solution: "<p>よい答えは、両方の面をはかります。燃料電池は燃料の補給が速く、水しか出しませんが、水素は貯蔵が難しく、現在は主に化石燃料からつくられています。二次電池は送電網から充電できますが、充電に時間がかかり、少しずつ容量が減っていきます。</p>",
      // EN: <p>Fuel cell advantage: it can be refuelled quickly and runs for as long as hydrogen is supplied; its only product is water. Fuel cell disadvantage: hydrogen is hard to store and transport (a flammable gas needing high pressure), and most hydrogen is made from fossil fuels; the catalysts are expensive. Secondary cell advantage: it can be recharged from the electricity grid, with no fuel to store, and the infrastructure already exists.</p>
      answer: "<p>燃料電池の長所：燃料を速く補給でき、水素を供給しているかぎりはたらく。生成物は水だけである。燃料電池の短所：水素は貯蔵や輸送が難しく（可燃性の気体で、高い圧力が必要）、水素の多くは化石燃料からつくられる。触媒が高価である。二次電池の長所：送電網の電気で充電でき、貯蔵する燃料がなく、設備がすでにある。</p>",
      markscheme: [
        // EN: Fuel cell advantage, e.g. continuous supply / fast refuelling / only water is produced.
        "燃料電池の長所。例：連続して供給できる／燃料の補給が速い／水しか生じない。",
        // EN: Fuel cell disadvantage, e.g. hydrogen storage or transport is difficult / hydrogen often made from fossil fuels / expensive catalyst.
        "燃料電池の短所。例：水素の貯蔵や輸送が難しい／水素が化石燃料からつくられることが多い／触媒が高価。",
        // EN: Secondary cell advantage, e.g. recharged from mains electricity / no fuel storage / widely available charging.
        "二次電池の長所。例：家庭用の電気で充電できる／燃料を貯蔵しなくてよい／充電できる場所が広く使える。",
      ],
    },

    // ── r3-2-q047 · mcq · foundation · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q047": {
      // EN: <p>A cell is made from a zinc electrode in <span class="chem">Zn^2+(aq)</span> and a copper electrode in <span class="chem">Cu^2+(aq)</span>, joined by a wire and a salt bridge. In which direction do electrons flow?</p>
      stem: "<p>亜鉛の電極を <span class=\"chem\">Zn^2+(aq)</span> に、銅の電極を <span class=\"chem\">Cu^2+(aq)</span> に浸して電池をつくり、導線と塩橋でつなぎます。電子はどちら向きに流れますか。</p>",
      options: [
        // EN: through the wire, from the copper electrode to the zinc electrode
        "導線を通って、銅の電極から亜鉛の電極へ",
        // EN: through the wire, from the zinc electrode to the copper electrode
        "導線を通って、亜鉛の電極から銅の電極へ",
        // EN: through the salt bridge, from the zinc half-cell to the copper half-cell
        "塩橋を通って、亜鉛の半電池から銅の半電池へ",
        // EN: through the solutions, from the copper half-cell to the zinc half-cell
        "溶液の中を通って、銅の半電池から亜鉛の半電池へ",
      ],
      hints: [
        // EN: Which metal is higher in the activity series, and so is oxidized?
        "反応性系列で、どちらの金属が上にあり、酸化されるでしょうか。",
        // EN: Electrons flow in the wire from the anode to the cathode.
        "導線の中では、電子はアノードからカソードへ流れます。",
      ],
      // EN: <p>Zinc is oxidized: <span class="chem">Zn -> Zn^2+ + 2e-</span>, so zinc is the anode. The electrons travel <strong>through the wire from zinc to copper</strong>, where <span class="chem">Cu^2+ + 2e- -> Cu</span> takes place.</p>
      solution: "<p>亜鉛が酸化されます：<span class=\"chem\">Zn -> Zn^2+ + 2e-</span>。したがって、亜鉛がアノードです。電子は<strong>導線を通って亜鉛から銅へ</strong>流れ、銅では <span class=\"chem\">Cu^2+ + 2e- -> Cu</span> が起こります。</p>",
      misconception: {
        // EN (option A): Zinc is the more reactive metal, so it is oxidized: it releases electrons. They leave the zinc electrode.
        "0": "亜鉛のほうが反応性の高い金属なので、酸化されて電子を放出します。電子は亜鉛の電極から出ていきます。",
        // EN (option C): Electrons do not travel through the salt bridge. Ions carry the current there, and electrons only move in the metal wire.
        "2": "電子は塩橋を通りません。塩橋では電流をイオンが運び、電子が動くのは金属の導線の中だけです。",
        // EN (option D): Electrons do not travel through solutions. They move in the wire, and the direction is from the metal that is oxidized.
        "3": "電子は溶液の中を通りません。導線の中を動き、その向きは、酸化される金属から出ていく向きです。",
      },
    },

    // ── r3-2-q048 · multi · exam · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q048": {
      // EN: <p>Which statements are true for <strong>both</strong> a voltaic cell and an electrolytic cell? Select all that apply.</p>
      stem: "<p>ボルタ電池と電解槽の<strong>どちらでも</strong>正しい文はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: Oxidation takes place at the anode.
        "酸化はアノードで起こる。",
        // EN: Reduction takes place at the cathode.
        "還元はカソードで起こる。",
        // EN: In the external circuit, electrons flow from the anode towards the cathode.
        "外部回路では、電子はアノードからカソードへ向かって流れる。",
        // EN: The anode is the negative electrode.
        "アノードは負極である。",
        // EN: The overall reaction is spontaneous.
        "全体の反応は自発的である。",
      ],
      hints: [
        // EN: The names anode and cathode depend on the process at the electrode. The signs depend on the kind of cell.
        "アノードとカソードという名前は、電極で起こる過程で決まります。符号は、電池の種類によって決まります。",
      ],
      // EN: <p>The anode is always where oxidation happens and the cathode is where reduction happens. In both kinds of cell the electrons leave the anode and arrive at the cathode through the external circuit. The signs of the electrodes and whether the reaction is spontaneous are different.</p>
      solution: "<p>アノードは、つねに酸化が起こる電極で、カソードは還元が起こる電極です。どちらの電池でも、電子はアノードから出て、外部回路を通ってカソードに届きます。電極の符号と、反応が自発的かどうかは異なります。</p>",
      misconception: {
        // EN (option D): The anode is negative in a voltaic cell but positive in an electrolytic cell, because it is joined to the positive terminal of the power supply.
        "3": "アノードは、ボルタ電池では負ですが、電解槽では、電源の正極につながれているため正です。",
        // EN (option E): A voltaic cell uses a spontaneous reaction. An electrolytic cell is driven by a power supply because its reaction is not spontaneous.
        "4": "ボルタ電池は自発的な反応を利用します。電解槽は、その反応が自発的でないので、電源によって進められます。",
      },
    },

    // ── r3-2-q049 · short · exam · SL · Reactivity 3.2.5 · 2 marks
    "r3-2-q049": {
      // EN: <p>A voltaic cell is built from a magnesium electrode in <span class="chem">Mg^2+(aq)</span> and a silver electrode in <span class="chem">Ag+(aq)</span>. Identify the electrode at which reduction takes place, give its sign, and state the direction of electron flow in the external circuit.</p>
      stem: "<p>ボルタ電池を、<span class=\"chem\">Mg^2+(aq)</span> に浸したマグネシウムの電極と、<span class=\"chem\">Ag+(aq)</span> に浸した銀の電極でつくります。還元が起こる電極を特定し (identify)、その符号を答え、外部回路の電子が流れる向きを述べなさい (state)。</p>",
      hints: [
        // EN: Which metal is more reactive? That one is oxidized, so it is the anode.
        "どちらの金属の反応性が高いでしょうか。それが酸化されるので、アノードです。",
      ],
      // EN: <p>Magnesium is above silver in the activity series, so Mg is oxidized (anode, negative). Silver ions are reduced at the other electrode (cathode, positive).</p>
      solution: "<p>反応性系列でマグネシウムは銀より上にあるので、Mg が酸化されます（アノード、負極）。銀イオンは、もう一方の電極（カソード、正極）で還元されます。</p>",
      // EN: <p>Reduction takes place at the silver electrode, <span class="chem">Ag+ + e- -> Ag</span>. It is the cathode and is positive (+). Electrons flow through the external wire from the magnesium electrode (the anode) to the silver electrode.</p>
      answer: "<p>還元が起こるのは、銀の電極です：<span class=\"chem\">Ag+ + e- -> Ag</span>。それはカソードで、正（+）である。電子は、外部の導線を通って、マグネシウムの電極（アノード）から銀の電極へ流れる。</p>",
      markscheme: [
        // EN: Silver electrode is where reduction occurs (the cathode), and it is positive.
        "銀の電極で還元が起こる（カソード）。その符号は正である。",
        // EN: Electrons flow from the magnesium electrode (anode) to the silver electrode (cathode) through the external circuit.
        "電子は、外部回路を通って、マグネシウムの電極（アノード）から銀の電極（カソード）へ流れる。",
      ],
    },

    // ── r3-2-q050 · mcq · foundation · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q050": {
      // EN: <p>Lithium aluminium hydride, <span class="chem">LiAlH4</span>, reduces carbonyl compounds. Which species attacks the partly positive carbon atom of the C=O group?</p>
      stem: "<p>水素化アルミニウムリチウム <span class=\"chem\">LiAlH4</span> は、カルボニル化合物を還元します。C=O 基の、部分的に正の炭素原子を攻撃するのは、どの化学種ですか。</p>",
      options: [
        // EN: the hydrogen ion, <span class="chem">H+</span>
        "水素イオン <span class=\"chem\">H+</span>",
        // EN: the hydroxide ion, <span class="chem">OH-</span>
        "水酸化物イオン <span class=\"chem\">OH-</span>",
        // EN: a hydrogen radical, <span class="chem">H•</span>
        "水素ラジカル <span class=\"chem\">H•</span>",
        // EN: the hydride ion, <span class="chem">H-</span>
        "ヒドリドイオン <span class=\"chem\">H-</span>",
      ],
      hints: [
        // EN: The carbon of C=O is δ+. What kind of species is attracted to it?
        "C=O の炭素は δ+ です。どんな種類の化学種が引きつけられるでしょうか。",
      ],
      // EN: <p>The hydride ion, <span class="chem">H-</span>, has a pair of electrons and is attracted to the δ+ carbon. It bonds to carbon. The oxygen then gains an H<sup>+</sup> to form the O–H bond of the alcohol.</p>
      solution: "<p>ヒドリドイオン <span class=\"chem\">H-</span> は電子対をもち、δ+ の炭素に引きつけられます。炭素と結合します。次に、酸素が H<sup>+</sup> を得て、アルコールの O–H 結合ができます。</p>",
      misconception: {
        // EN (option A): A positive ion is repelled by the partly positive carbon. The attacking species has a pair of electrons to donate.
        "0": "正のイオンは、部分的に正の炭素と反発します。攻撃する化学種は、与える電子対をもっています。",
        // EN (option B): Hydroxide would add an OH group, which is not what a reducing agent does. Reduction adds hydrogen.
        "1": "水酸化物イオンは OH 基を付加しますが、還元剤はそうはたらきません。還元は水素を付加します。",
        // EN (option C): Radicals are not involved. The reducing agent donates an electron pair, as the hydride ion does.
        "2": "ラジカルは関係しません。還元剤は、ヒドリドイオンのように、電子対を与えます。",
      },
    },

    // ── r3-2-q051 · short · exam · SL · Reactivity 3.2.10 · 2 marks
    "r3-2-q051": {
      // EN: <p>Butanal, <span class="chem">CH3CH2CH2CHO</span>, is reduced by a hydride reducing agent. Write an equation for the reaction, using [H] for the reducing agent, and name the product. State whether the product is a primary, secondary or tertiary alcohol.</p>
      stem: "<p>butanal <span class=\"chem\">CH3CH2CH2CHO</span> を、ヒドリドを供給する還元剤で還元します。還元剤を [H] として、この反応の反応式を書き (write)、生成物の名前を答えなさい。生成物が第一級、第二級、第三級のどのアルコールかを述べなさい (state)。</p>",
      hints: [
        // EN: An aldehyde is reduced to the primary alcohol with the same carbon chain.
        "アルデヒドは、同じ炭素鎖をもつ第一級アルコールに還元されます。",
      ],
      // EN: <p>The C=O of the aldehyde becomes a C–OH. Two hydrogen atoms are added: one to carbon and one to oxygen. The OH carbon is bonded to one other carbon, so it is primary.</p>
      solution: "<p>アルデヒドの C=O は C–OH になります。水素原子が 2 個付加します。炭素に 1 個、酸素に 1 個です。OH のついた炭素は、ほかの炭素ひとつと結合しているので、第一級です。</p>",
      // EN: <p><span class="chem">CH3CH2CH2CHO + 2[H] -> CH3CH2CH2CH2OH</span>. The product is butan-1-ol, a primary alcohol.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2CHO + 2[H] -> CH3CH2CH2CH2OH</span>。生成物は butan-1-ol で、第一級アルコールである。</p>",
      markscheme: [
        // EN: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH (balanced, with 2[H]).
        "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH（係数が合っていて、2[H] を使っている）。",
        // EN: Butan-1-ol, a primary alcohol.
        "Butan-1-ol、第一級アルコール。",
      ],
    },

    // ── r3-2-q052 · multi · exam · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q052": {
      // EN: <p>Which compounds give propan-1-ol when reduced with a suitable hydride reducing agent? Select all that apply.</p>
      stem: "<p>適切なヒドリドの還元剤で還元すると、propan-1-ol になる化合物はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: propanal, <span class="chem">CH3CH2CHO</span>
        "propanal、<span class=\"chem\">CH3CH2CHO</span>",
        // EN: propanoic acid, <span class="chem">CH3CH2COOH</span>
        "propanoic acid、<span class=\"chem\">CH3CH2COOH</span>",
        // EN: propanone, <span class="chem">CH3COCH3</span>
        "propanone、<span class=\"chem\">CH3COCH3</span>",
        // EN: propene, <span class="chem">CH3CH=CH2</span>
        "propene、<span class=\"chem\">CH3CH=CH2</span>",
      ],
      hints: [
        // EN: The OH carbon of propan-1-ol is at the end of the chain. Which carbonyl groups sit at the end of a chain?
        "propan-1-ol の OH のついた炭素は、鎖の端にあります。鎖の端にあるカルボニル基はどれでしょうか。",
      ],
      // EN: <p>An aldehyde is reduced to a primary alcohol, and so is a carboxylic acid (the aldehyde formed on the way reacts further). A ketone gives a secondary alcohol, and an alkene gives an alkane.</p>
      solution: "<p>アルデヒドは第一級アルコールに還元され、カルボン酸も同じです（途中でできるアルデヒドが、さらに反応します）。ケトンからは第二級アルコールが、アルケンからはアルカンができます。</p>",
      misconception: {
        // EN (option C): A ketone is reduced to a <em>secondary</em> alcohol: propanone gives propan-2-ol.
        "2": "ケトンは<em>第二級</em>アルコールに還元されます：propanone からは propan-2-ol ができます。",
        // EN (option D): Hydrogen adds across a C=C bond (hydrogenation) to give propane, not an alcohol.
        "3": "水素は C=C 結合に付加して（水素付加）、アルコールではなく propane ができます。",
      },
    },

  }
});
