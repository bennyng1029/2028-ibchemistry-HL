/* r3-4 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-4', {
  questions: {

    // ── r3-4-q001 · mcq · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q001": {
      // EN: <p>Which species can act as a nucleophile?</p>
      stem: "<p>求核試薬としてはたらくことができる化学種はどれですか。</p>",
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
      solution: "<p>求核試薬は電子対を供与します。アンモニアは窒素に非共有電子対をもつので、中性でも求核試薬です。</p>",
      misconception: {
        // EN (option A): H<sup>+</sup> has no electrons to donate. It can only accept a pair, so it is an electrophile.
        "0": "H<sup>+</sup> には供与できる電子がありません。電子対を受け取るだけなので、求電子試薬です。",
        // EN (option B): Methane has no lone pair. All its electrons are in C–H bonds, so it cannot donate a pair.
        "1": "メタンには非共有電子対がありません。電子はすべて C–H 結合にあるので、電子対を供与できません。",
        // EN (option D): A positive ion attracts electrons. NO<sub>2</sub><sup>+</sup> is an electrophile.
        "3": "正イオンは電子を引きつけます。NO<sub>2</sub><sup>+</sup> は求電子試薬です。",
      },
    },

    // ── r3-4-q002 · mcq · foundation · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q002": {
      // EN: <p>Which species is an electrophile?</p>
      stem: "<p>求電子試薬はどの化学種ですか。</p>",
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
      solution: "<p>求電子試薬は電子対を受け取ります。H<sup>+</sup> には電子がまったくないので、電子対を受け取って結合をつくることができます。</p>",
      misconception: {
        // EN (option B): Hydroxide has lone pairs and a negative charge: it donates a pair. That makes it a nucleophile.
        "1": "水酸化物イオンには非共有電子対と負電荷があり、電子対を供与します。したがって求核試薬です。",
        // EN (option C): Water has two lone pairs on oxygen. It acts as a nucleophile.
        "2": "水の酸素には非共有電子対が 2 組あります。求核試薬としてはたらきます。",
        // EN (option D): Chloride has four lone pairs and a negative charge. It donates, so it is a nucleophile.
        "3": "塩化物イオンには 4 組の非共有電子対と負電荷があります。電子対を供与するので、求核試薬です。",
      },
    },

    // ── r3-4-q003 · mcq · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q003": {
      // EN: <p>Which statement describes a nucleophile?</p>
      stem: "<p>求核試薬を説明している文はどれですか。</p>",
      options: [
        // EN: It forms a new bond by donating a pair of electrons.
        "電子対を供与して新しい結合をつくる。",
        // EN: It forms a new bond by accepting a pair of electrons.
        "電子対を受け取って新しい結合をつくる。",
        // EN: It donates a proton.
        "プロトンを供与する。",
        // EN: It has an unpaired electron.
        "不対電子をもつ。",
      ],
      // EN: <p>A nucleophile is an electron-pair donor: it forms a bond to its partner (the electrophile) by donating both bonding electrons.</p>
      solution: "<p>求核試薬は電子対供与体です。結合電子の両方を供与して、相手 (求電子試薬) と結合をつくります。</p>",
      misconception: {
        // EN (option B): Accepting a pair describes an electrophile.
        "1": "電子対を受け取るのは求電子試薬の説明です。",
        // EN (option C): A proton donor is a Brønsted–Lowry acid (Reactivity 3.1).
        "2": "プロトンを供与するのは、ブレンステッド・ローリーの酸です (Reactivity 3.1)。",
        // EN (option D): A species with an unpaired electron is a radical (Reactivity 3.3).
        "3": "不対電子をもつ化学種はラジカルです (Reactivity 3.3)。",
      },
    },

    // ── r3-4-q004 · mcq · foundation · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q004": {
      // EN: <p>What happens in heterolytic fission of a covalent bond?</p>
      stem: "<p>共有結合の不均等開裂では、何が起こりますか。</p>",
      options: [
        // EN: Both bonding electrons go to one fragment, and ions form.
        "結合電子の両方が一方の断片へ行き、イオンができる。",
        // EN: Each fragment takes one bonding electron, and radicals form.
        "各断片が結合電子を 1 個ずつ受け取り、ラジカルができる。",
        // EN: Two ions join to form a covalent bond.
        "2 つのイオンが結びついて共有結合ができる。",
        // EN: A pair of electrons is shared more equally.
        "電子対がより均等に共有される。",
      ],
      // EN: <p>"Hetero" means different: the two fragments end up different, one with both electrons (a negative ion) and one with none of them (a positive ion).</p>
      solution: "<p>「ヘテロ (hetero)」は「異なる」という意味です。2 つの断片は異なるものになります。一方は電子を 2 個とももち (負イオン)、もう一方は 1 個ももちません (正イオン)。</p>",
      misconception: {
        // EN (option B): That is homolytic fission (Reactivity 3.3).
        "1": "それは均等開裂です (Reactivity 3.3)。",
        // EN (option C): That describes bond formation, not fission (breaking).
        "2": "それは結合の生成の説明で、開裂 (切断) ではありません。",
        // EN (option D): Fission means the bond breaks. The pair is not shared any more.
        "3": "開裂とは結合が切れることです。電子対はもう共有されません。",
      },
    },

    // ── r3-4-q005 · mcq · foundation · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q005": {
      // EN: <p>In a reaction mechanism, what does a full curly arrow (with a complete arrowhead) show?</p>
      stem: "<p>反応機構で、両羽の曲がった矢印 (矢じりが完全なもの) は何を表しますか。</p>",
      options: [
        // EN: the movement of one electron
        "電子 1 個の動き",
        // EN: the movement of a pair of electrons
        "電子対の動き",
        // EN: the movement of an atom
        "原子の動き",
        // EN: the direction of the reaction
        "反応の向き",
      ],
      // EN: <p>A full curly arrow shows a pair of electrons moving: from a lone pair, bond or negative charge to an atom or bond.</p>
      solution: "<p>両羽の曲がった矢印は、電子対の動きを表します。非共有電子対、結合、または負電荷から、原子または結合へ向かいます。</p>",
      misconception: {
        // EN (option A): One electron is shown by a fishhook arrow with half a head.
        "0": "電子 1 個は、矢じりが半分の片羽の矢印で表します。",
        // EN (option C): Curly arrows show electrons, not atoms. Atoms follow the electrons.
        "2": "曲がった矢印が表すのは電子で、原子ではありません。原子は電子に従って動きます。",
        // EN (option D): The reaction arrow (→) between reactants and products shows direction. Curly arrows show electron pairs.
        "3": "向きを示すのは、反応物と生成物の間の反応の矢印 (→) です。曲がった矢印は電子対を表します。",
      },
    },

    // ── r3-4-q006 · mcq · foundation · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q006": {
      // EN: <p>What is the organic product when bromoethane is warmed with aqueous sodium hydroxide?</p>
      stem: "<p>bromoethane を水酸化ナトリウム水溶液で温めると、有機生成物は何ですか。</p>",
      options: [
        // EN: ethane
        "ethane",
        // EN: ethanoic acid
        "ethanoic acid",
        // EN: bromoethanol
        "bromoethanol",
        // EN: ethanol
        "ethanol",
      ],
      // EN: <p><span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>. The hydroxide ion substitutes the bromine, giving ethanol.</p>
      solution: "<p><span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>。水酸化物イオンが臭素に置き換わり、ethanol ができます。</p>",
      misconception: {
        // EN (option A): The bromine is replaced by the OH group of the nucleophile, not by a hydrogen atom.
        "0": "臭素は水素原子ではなく、求核試薬の OH 基に置き換わります。",
        // EN (option B): Ethanoic acid would need oxidation (Reactivity 3.2). Substitution only swaps Br for OH.
        "1": "ethanoic acid になるには酸化が必要です (Reactivity 3.2)。置換では Br が OH に入れ替わるだけです。",
        // EN (option C): In substitution the Br leaves; it is not kept alongside the new OH group.
        "2": "置換では Br は離れます。新しい OH 基といっしょに残るわけではありません。",
      },
    },

    // ── r3-4-q007 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q007": {
      // EN: <p>What is the product when ethene reacts with bromine?</p>
      stem: "<p>ethene が臭素と反応すると、生成物は何ですか。</p>",
      options: [
        // EN: bromoethane
        "bromoethane",
        // EN: 1,1-dibromoethane
        "1,1-dibromoethane",
        // EN: 1,2-dibromoethane
        "1,2-dibromoethane",
        // EN: bromoethene
        "bromoethene",
      ],
      // EN: <p><span class="chem">CH2=CH2 + Br2 -> CH2BrCH2Br</span>. One Br adds to each carbon: 1,2-dibromoethane.</p>
      solution: "<p><span class=\"chem\">CH2=CH2 + Br2 -> CH2BrCH2Br</span>。それぞれの炭素に Br が 1 個ずつ付いて、1,2-dibromoethane になります。</p>",
      misconception: {
        // EN (option A): Bromoethane has only one Br. Br<sub>2</sub> adds two Br atoms, one to each carbon.
        "0": "bromoethane には Br が 1 個しかありません。Br<sub>2</sub> は 2 個の Br 原子を、それぞれの炭素に 1 個ずつ付加します。",
        // EN (option B): In addition, one atom adds to each carbon of the double bond, so the two Br atoms end up on different carbons.
        "1": "付加では、二重結合のそれぞれの炭素に原子が 1 個ずつ付くので、2 個の Br 原子は別々の炭素に付きます。",
        // EN (option D): Bromoethene still has a C=C. Addition removes the double bond.
        "3": "bromoethene にはまだ C=C があります。付加すると二重結合はなくなります。",
      },
    },

    // ── r3-4-q008 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q008": {
      // EN: <p>Bromine water is shaken with cyclohexene. What colour change is seen?</p>
      stem: "<p>臭素水を cyclohexene と振り混ぜます。どんな色の変化が見られますか。</p>",
      options: [
        // EN: orange to colourless
        "橙色から無色",
        // EN: colourless to orange
        "無色から橙色",
        // EN: orange to green
        "橙色から緑色",
        // EN: no change
        "変化なし",
      ],
      // EN: <p>The bromine adds across the C=C bond and is used up, so the orange colour goes: orange to colourless.</p>
      solution: "<p>臭素が C=C 結合に付加して消費されるので、橙色が消えます。橙色から無色になります。</p>",
      misconception: {
        // EN (option B): Bromine water starts orange. The colour disappears as the bromine is used up.
        "1": "臭素水は橙色から始まります。臭素が消費されるにつれて、色が消えます。",
        // EN (option C): Orange to green is the colour change of acidified dichromate when it oxidizes an alcohol.
        "2": "橙色から緑色は、酸性の二クロム酸塩がアルコールを酸化するときの色の変化です。",
        // EN (option D): No change is what an alkane gives. Cyclohexene has a C=C bond, so it reacts.
        "3": "変化なしは、アルカンの場合です。cyclohexene には C=C 結合があるので、反応します。",
      },
    },

    // ── r3-4-q009 · multi · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q009": {
      // EN: <p>Select <strong>all</strong> the species that can act as nucleophiles.</p>
      stem: "<p>求核試薬としてはたらくことができる化学種を、<strong>すべて</strong>選びなさい。</p>",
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
      solution: "<p>OH<sup>−</sup>、H<sub>2</sub>O、Cl<sup>−</sup>、NH<sub>3</sub> は、どれも非共有電子対を少なくとも 1 組もっています。2 つは負イオン、2 つは中性です。どちらの種類も求核試薬になれます。</p>",
      misconception: {
        // EN (option C): Methane has no lone pair to donate.
        "2": "メタンには、供与できる非共有電子対がありません。",
        // EN (option E): H<sup>+</sup> has no electrons. It accepts a pair: an electrophile.
        "4": "H<sup>+</sup> には電子がありません。電子対を受け取るので、求電子試薬です。",
      },
    },

    // ── r3-4-q010 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q010": {
      // EN: <p>Which reagent and conditions convert ethene into ethanol?</p>
      stem: "<p>ethene を ethanol に変える試薬と条件はどれですか。</p>",
      options: [
        // EN: steam with an acid catalyst, at high temperature and pressure
        "水蒸気と酸触媒、高温・高圧",
        // EN: warm aqueous sodium hydroxide
        "温めた水酸化ナトリウム水溶液",
        // EN: hydrogen with a nickel catalyst
        "水素とニッケル触媒",
        // EN: chlorine in UV light
        "紫外線下の塩素",
      ],
      // EN: <p><span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, with steam and an acid catalyst (such as phosphoric acid) at high temperature and pressure.</p>
      solution: "<p><span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>。水蒸気と酸触媒 (リン酸など) を使い、高温・高圧で行います。</p>",
      misconception: {
        // EN (option B): Aqueous hydroxide turns a halogenoalkane into an alcohol. It does not add to an alkene.
        "1": "水酸化物イオン水溶液は、ハロゲノアルカンをアルコールに変えます。アルケンには付加しません。",
        // EN (option C): Hydrogen adds H to each carbon, giving ethane, not ethanol.
        "2": "水素は、それぞれの炭素に H を付加して、ethanol ではなく ethane になります。",
        // EN (option D): Chlorine adds to ethene to give 1,2-dichloroethane; there is no O in the reagent.
        "3": "塩素は ethene に付加して 1,2-dichloroethane になります。試薬に O はありません。",
      },
    },

    // ── r3-4-q011 · mcq · foundation · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q011": {
      // EN: <p>Iodomethane reacts with hydroxide ions: <span class="chem">CH3I + OH- -> CH3OH + I-</span>. What is the leaving group?</p>
      stem: "<p>iodomethane が水酸化物イオンと反応します：<span class=\"chem\">CH3I + OH- -> CH3OH + I-</span>。脱離基はどれですか。</p>",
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
      solution: "<p>C–I 結合は不均等に切れ、電子 2 個ともヨウ素とともに離れて、I<sup>−</sup> になります。これが脱離基です。</p>",
      misconception: {
        // EN (option A): OH<sup>−</sup> is the nucleophile: it arrives and forms the new bond.
        "0": "OH<sup>−</sup> は求核試薬です。近づいてきて、新しい結合をつくります。",
        // EN (option B): The carbon stays in the organic product. The leaving group is what is pushed off the carbon.
        "1": "炭素は有機生成物に残ります。脱離基は、炭素から押し出されるほうです。",
        // EN (option D): No H<sup>+</sup> is lost in this reaction.
        "3": "この反応では H<sup>+</sup> は失われません。",
      },
    },

    // ── r3-4-q012 · short · foundation · SL · Reactivity 3.4.4 · 2 marks
    "r3-4-q012": {
      // EN: <p>State what is meant by an <strong>electrophile</strong>, and give one example.</p>
      stem: "<p><strong>求電子試薬</strong>とは何かを述べ、例を 1 つ挙げなさい (state)。</p>",
      hints: [
        // EN: It is the partner of a nucleophile.
        "求核試薬の相手です。",
      ],
      // EN: <p>A reactant that forms a bond to its partner (the nucleophile) by accepting a pair of electrons: an electron-pair acceptor. Examples: H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, the δ+ H of HBr, Br<sub>2</sub> (polarized by an alkene).</p>
      answer: "<p>電子対を受け取って、相手 (求核試薬) と結合をつくる反応物。つまり、電子対受容体。例：H<sup>+</sup>、NO<sub>2</sub><sup>+</sup>、HBr の δ+ の H、Br<sub>2</sub> (アルケンによって分極したもの)。</p>",
      markscheme: [
        // EN: Electron-pair acceptor / accepts a pair of electrons to form a (covalent) bond.
        "電子対受容体 / 電子対を受け取って (共有) 結合をつくる。",
        // EN: Correct example, e.g. H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, HBr, Br<sub>2</sub>, a halogenoalkane.
        "正しい例、たとえば H<sup>+</sup>、NO<sub>2</sub><sup>+</sup>、HBr、Br<sub>2</sub>、ハロゲノアルカン。",
      ],
    },

    // ── r3-4-q013 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q013": {
      // EN: <p>Why are alkenes attacked by electrophiles?</p>
      stem: "<p>アルケンが求電子試薬に攻撃されるのはなぜですか。</p>",
      options: [
        // EN: The carbon atoms of a C=C bond are δ+.
        "C=C 結合の炭素原子が δ+ だから。",
        // EN: The C=C double bond is a region of high electron density.
        "C=C 二重結合が電子密度の高い領域だから。",
        // EN: Alkenes have lone pairs on their carbon atoms.
        "アルケンは炭素原子に非共有電子対をもつから。",
        // EN: The C=C bond is weaker than a C–C single bond.
        "C=C 結合は C–C 単結合より弱いから。",
      ],
      // EN: <p>A double bond puts two pairs of electrons between the same two carbon atoms. This electron-rich region attracts electrophiles, which accept a pair from it.</p>
      solution: "<p>二重結合では、同じ 2 つの炭素原子の間に電子対が 2 組あります。この電子が豊富な領域が求電子試薬を引きつけ、求電子試薬はそこから電子対を受け取ります。</p>",
      misconception: {
        // EN (option A): The two carbons of C=C have the same electronegativity, so the bond is not polar. It is electron-rich, not electron-poor.
        "0": "C=C の 2 つの炭素は電気陰性度が同じなので、結合に極性はありません。電子が不足しているのではなく、豊富なのです。",
        // EN (option C): Carbon in an alkene has no lone pairs. The electrons that attract electrophiles are the bonding pairs of the double bond.
        "2": "アルケンの炭素には非共有電子対がありません。求電子試薬を引きつける電子は、二重結合の結合電子対です。",
        // EN (option D): A C=C bond is stronger than a C–C single bond (though less than twice as strong). Electron density, not weakness, attracts electrophiles.
        "3": "C=C 結合は C–C 単結合より強い結合です (ただし 2 倍までは強くありません)。求電子試薬を引きつけるのは、弱さではなく電子密度です。",
      },
    },

    // ── r3-4-q014 · short · exam · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q014": {
      // EN: <p>1-chloropropane is warmed with aqueous sodium hydroxide. Write an ionic equation for the reaction and name the organic product.</p>
      stem: "<p>1-chloropropane を水酸化ナトリウム水溶液で温めます。この反応のイオン反応式を書き、有機生成物の名前を答えなさい (write)。</p>",
      hints: [
        // EN: The OH group takes the place of the Cl atom on the same carbon.
        "OH 基が、同じ炭素の Cl 原子の位置に入ります。",
      ],
      // EN: <p><span class="chem">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span></p><p>Propan-1-ol.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span></p><p>propan-1-ol。</p>",
      markscheme: [
        // EN: Correct equation: <span class="chem">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span> (accept with NaOH and NaCl).
        "正しい反応式：<span class=\"chem\">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span> (NaOH と NaCl を使った式も可)。",
        // EN: Propan-1-ol (accept 1-propanol).
        "propan-1-ol (1-propanol も可)。",
      ],
    },

    // ── r3-4-q015 · short · exam · SL · Reactivity 3.4.3 · 2 marks
    "r3-4-q015": {
      // EN: <p>Hydrogen chloride can undergo heterolytic fission. Write an equation for this and explain which atom keeps the bonding pair.</p>
      stem: "<p>塩化水素は不均等開裂することがあります。これを表す反応式を書き、どちらの原子が結合電子対を保持するかを説明しなさい (explain)。</p>",
      hints: [
        // EN: Use electronegativity values from the data booklet.
        "データブックレットの電気陰性度の値を使います。",
      ],
      // EN: <p><span class="chem">HCl -> H+ + Cl-</span>. Chlorine (3.2) is more electronegative than hydrogen (2.2), so it attracts the bonding pair more strongly and keeps both electrons, becoming Cl<sup>−</sup>.</p>
      answer: "<p><span class=\"chem\">HCl -> H+ + Cl-</span>。塩素 (3.2) は水素 (2.2) より電気陰性度が大きいので、結合電子対をより強く引きつけ、電子 2 個とも保持して Cl<sup>−</sup> になります。</p>",
      markscheme: [
        // EN: Equation <span class="chem">HCl -> H+ + Cl-</span> with both charges.
        "両方の電荷を示した反応式 <span class=\"chem\">HCl -> H+ + Cl-</span>。",
        // EN: Cl is more electronegative (attracts the bonding pair more), so it takes both electrons.
        "Cl の電気陰性度が大きい (結合電子対をより強く引きつける) ので、電子 2 個とも Cl が受け取る。",
      ],
    },

    // ── r3-4-q016 · mcq · exam · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q016": {
      // EN: <p>The C–Cl bond in chloromethane breaks heterolytically. Which pair of species forms?</p>
      stem: "<p>chloromethane の C–Cl 結合が不均等に切れます。できる化学種の組はどれですか。</p>",
      options: [
        // EN: <span class="chem">CH3+</span> and <span class="chem">Cl-</span>
        "<span class=\"chem\">CH3+</span> and <span class=\"chem\">Cl-</span>",
        // EN: <span class="chem">CH3-</span> and <span class="chem">Cl+</span>
        "<span class=\"chem\">CH3-</span> and <span class=\"chem\">Cl+</span>",
        // EN: <span class="chem">•CH3</span> and <span class="chem">Cl•</span>
        "<span class=\"chem\">•CH3</span> and <span class=\"chem\">Cl•</span>",
        // EN: <span class="chem">CH3Cl+</span> and <span class="chem">e-</span>
        "<span class=\"chem\">CH3Cl+</span> and <span class=\"chem\">e-</span>",
      ],
      // EN: <p>Cl is more electronegative, so it takes both electrons: <span class="chem">CH3Cl -> CH3+ + Cl-</span>.</p>
      solution: "<p>Cl の電気陰性度が大きいので、電子 2 個とも Cl が受け取ります：<span class=\"chem\">CH3Cl -> CH3+ + Cl-</span>。</p>",
      misconception: {
        // EN (option B): The more electronegative atom takes the pair. Cl (3.2) is more electronegative than C (2.6), so Cl becomes negative.
        "1": "電気陰性度の大きい原子が電子対を受け取ります。Cl (3.2) は C (2.6) より電気陰性度が大きいので、Cl が負になります。",
        // EN (option C): Radicals form in homolytic fission, where each fragment takes one electron.
        "2": "ラジカルができるのは均等開裂で、各断片が電子を 1 個ずつ受け取ります。",
        // EN (option D): Losing an electron is ionization. Fission breaks a bond into two fragments.
        "3": "電子を失うのはイオン化です。開裂は、結合が切れて 2 つの断片になることです。",
      },
    },

    // ── r3-4-q017 · mcq · exam · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q017": {
      // EN: <p>A student draws curly arrows for the reaction of OH<sup>−</sup> with bromomethane. Where should the arrow that forms the new C–O bond start?</p>
      stem: "<p>ある生徒が、OH<sup>−</sup> と bromomethane の反応の曲がった矢印をかいています。新しい C–O 結合をつくる矢印は、どこから始めるべきですか。</p>",
      options: [
        // EN: at a lone pair on the oxygen atom of OH<sup>−</sup>
        "OH<sup>−</sup> の酸素原子の非共有電子対",
        // EN: at the carbon atom, pointing to the oxygen
        "炭素原子。酸素に向ける",
        // EN: at the hydrogen atom of OH<sup>−</sup>
        "OH<sup>−</sup> の水素原子",
        // EN: at the bromine atom
        "臭素原子",
      ],
      // EN: <p>Arrow 1 starts at a lone pair (or the negative charge) on O and ends at the δ+ carbon. Arrow 2 starts at the C–Br bond and ends at Br.</p>
      solution: "<p>矢印 1 は O の非共有電子対 (または負電荷) から始まり、δ+ の炭素で終わります。矢印 2 は C–Br 結合から始まり、Br で終わります。</p>",
      misconception: {
        // EN (option B): Arrows go from the electron-pair donor to the acceptor. The nucleophile (OH<sup>−</sup>) gives the pair, so the arrow points towards the carbon.
        "1": "矢印は、電子対供与体から受容体へ向かいます。求核試薬 (OH<sup>−</sup>) が電子対を与えるので、矢印は炭素へ向かいます。",
        // EN (option C): The hydrogen of OH<sup>−</sup> has no lone pair. Arrows start where the electrons are.
        "2": "OH<sup>−</sup> の水素には非共有電子対がありません。矢印は電子のある場所から始めます。",
        // EN (option D): The arrow involving bromine starts at the C–Br bond and points to Br. It does not form the C–O bond.
        "3": "臭素に関わる矢印は、C–Br 結合から始まり、Br へ向かいます。C–O 結合をつくる矢印ではありません。",
      },
    },

    // ── r3-4-q018 · order · exam · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q018": {
      // EN: <p>Put these statements in a logical order to describe how hydroxide ions react with chloroethane.</p>
      stem: "<p>水酸化物イオンが chloroethane と反応するしくみを説明する文を、論理的な順に並べなさい。</p>",
      options: [
        // EN: Cl is more electronegative than C, so the C–Cl bond is polar and the carbon is δ+.
        "Cl は C より電気陰性度が大きいので、C–Cl 結合は極性をもち、炭素は δ+ になる。",
        // EN: A lone pair on the O of OH<sup>−</sup> is attracted to the δ+ carbon.
        "OH<sup>−</sup> の O の非共有電子対が、δ+ の炭素に引きつけられる。",
        // EN: The lone pair forms a new C–O bond, and the C–Cl bond breaks with both electrons going to Cl.
        "非共有電子対が新しい C–O 結合をつくり、C–Cl 結合が切れて、電子 2 個とも Cl へ行く。",
        // EN: Cl<sup>−</sup> leaves and ethanol is formed.
        "Cl<sup>−</sup> が離れ、ethanol ができる。",
      ],
      hints: [
        // EN: Start with why the carbon is attacked at all.
        "そもそもなぜ炭素が攻撃されるのか、というところから始めましょう。",
        // EN: The leaving group departs at the end.
        "脱離基が離れるのは最後です。",
      ],
      // EN: <p>Polar bond → attraction of the nucleophile → new bond forms as the C–Cl bond breaks heterolytically → chloride leaves and the alcohol is the product.</p>
      solution: "<p>極性のある結合 → 求核試薬が引きつけられる → C–Cl 結合が不均等に切れながら新しい結合ができる → 塩化物イオンが離れ、生成物はアルコール。</p>",
    },

    // ── r3-4-q019 · multi · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q019": {
      // EN: <p>Propene, <span class="chem">CH2=CHCH3</span>, reacts with hydrogen bromide. Select <strong>all</strong> the products that can form.</p>
      stem: "<p>propene、<span class=\"chem\">CH2=CHCH3</span> が臭化水素と反応します。できる可能性のある生成物を、<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: 1-bromopropane
        "1-bromopropane",
        // EN: 2-bromopropane
        "2-bromopropane",
        // EN: 1,2-dibromopropane
        "1,2-dibromopropane",
        // EN: propane
        "propane",
      ],
      // EN: <p>Propene is unsymmetrical, so the H and the Br can add either way round. H on carbon 1 and Br on carbon 2 gives 2-bromopropane; the other way gives 1-bromopropane. (Which one is the major product is Additional HL.)</p>
      solution: "<p>propene は非対称なので、H と Br はどちら向きにも付くことができます。炭素 1 に H、炭素 2 に Br が付くと 2-bromopropane、逆向きだと 1-bromopropane になります。(どちらが主生成物かは、HL 追加内容です。)</p>",
      misconception: {
        // EN (option C): A dibromo product needs Br<sub>2</sub>. HBr adds one H and one Br.
        "2": "ジブロモ生成物には Br<sub>2</sub> が必要です。HBr が付加するのは H 1 個と Br 1 個です。",
        // EN (option D): Propane would need H<sub>2</sub> and a nickel catalyst.
        "3": "propane になるには、H<sub>2</sub> とニッケル触媒が必要です。",
      },
    },

    // ── r3-4-q020 · numeric · exam · SL · Reactivity 3.4.5 · 2 marks
    "r3-4-q020": {
      // EN: <p>Calculate the mass, in g, of 1,2-dibromoethane formed when 1.40 g of ethene reacts completely with bromine. (<i>M</i>: <span class="chem">C2H4</span> 28.06 <span class="unit">g mol-1</span>, <span class="chem">C2H4Br2</span> 187.86 <span class="unit">g mol-1</span>)</p>
      stem: "<p>1.40 g の ethene が臭素と完全に反応するときに生成する 1,2-dibromoethane の質量を、g で計算しなさい (calculate)。(<i>M</i>：<span class=\"chem\">C2H4</span> 28.06 <span class=\"unit\">g mol-1</span>、<span class=\"chem\">C2H4Br2</span> 187.86 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: Find the amount of ethene in mol.
        "ethene の物質量を mol で求めます。",
        // EN: The equation <span class="chem">C2H4 + Br2 -> C2H4Br2</span> is 1 : 1.
        "反応式 <span class=\"chem\">C2H4 + Br2 -> C2H4Br2</span> は 1 : 1 です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(ethene) = 1.40 / 28.06 = 0.049893 mol</div><div class="worked__math"><i>m</i> = 0.049893 × 187.86 = <b>9.37 g</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(ethene) = 1.40 / 28.06 = 0.049893 mol</div><div class=\"worked__math\"><i>m</i> = 0.049893 × 187.86 = <b>9.37 g</b></div>",
    },

    // ── r3-4-q021 · numeric · exam · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q021": {
      // EN: <p>Calculate the maximum mass, in g, of ethanol that can be made from 5.45 g of bromoethane with excess aqueous hydroxide ions. (<i>M</i>: <span class="chem">C2H5Br</span> 108.97 <span class="unit">g mol-1</span>, <span class="chem">C2H6O</span> 46.08 <span class="unit">g mol-1</span>)</p>
      stem: "<p>5.45 g の bromoethane から、水酸化物イオン水溶液を過剰に使って作れる ethanol の最大質量を、g で計算しなさい (calculate)。(<i>M</i>：<span class=\"chem\">C2H5Br</span> 108.97 <span class=\"unit\">g mol-1</span>、<span class=\"chem\">C2H6O</span> 46.08 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: Find the amount of bromoethane.
        "bromoethane の物質量を求めます。",
        // EN: One mole of bromoethane gives one mole of ethanol.
        "1 mol の bromoethane から、1 mol の ethanol ができます。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 5.45 / 108.97 = 0.050014 mol</div><div class="worked__math"><i>m</i> = 0.050014 × 46.08 = <b>2.30 g</b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 5.45 / 108.97 = 0.050014 mol</div><div class=\"worked__math\"><i>m</i> = 0.050014 × 46.08 = <b>2.30 g</b></div>",
    },

    // ── r3-4-q022 · mcq · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q022": {
      // EN: <p>What is formed when but-2-ene reacts with hydrogen chloride?</p>
      stem: "<p>but-2-ene が塩化水素と反応すると、何ができますか。</p>",
      options: [
        // EN: 1-chlorobutane only
        "1-chlorobutane だけ",
        // EN: a mixture of 1-chlorobutane and 2-chlorobutane
        "1-chlorobutane と 2-chlorobutane の混合物",
        // EN: 2-chlorobutane only
        "2-chlorobutane だけ",
        // EN: 2,3-dichlorobutane
        "2,3-dichlorobutane",
      ],
      // EN: <p><span class="chem">CH3CH=CHCH3 + HCl -> CH3CHClCH2CH3</span>. Because the molecule is symmetrical, there is only one product, 2-chlorobutane.</p>
      solution: "<p><span class=\"chem\">CH3CH=CHCH3 + HCl -> CH3CHClCH2CH3</span>。分子が対称なので、生成物は 2-chlorobutane の 1 つだけです。</p>",
      misconception: {
        // EN (option A): The new atoms add to the two carbons of the double bond, carbons 2 and 3. Carbon 1 is not involved.
        "0": "新しい原子は、二重結合の 2 つの炭素、つまり炭素 2 と炭素 3 に付きます。炭素 1 は関係しません。",
        // EN (option B): But-2-ene is symmetrical, so adding H and Cl either way round gives the same compound.
        "1": "but-2-ene は対称なので、H と Cl がどちら向きに付いても同じ化合物になります。",
        // EN (option D): A dichloro product needs Cl<sub>2</sub>. HCl adds one H and one Cl.
        "3": "ジクロロ生成物には Cl<sub>2</sub> が必要です。HCl が付加するのは H 1 個と Cl 1 個です。",
      },
    },

    // ── r3-4-q023 · mcq · exam · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q023": {
      // EN: <p>Bromine is non-polar, yet Br<sub>2</sub> acts as an electrophile towards ethene. Which statement explains this?</p>
      stem: "<p>臭素は無極性ですが、Br<sub>2</sub> は ethene に対して求電子試薬としてはたらきます。これを説明している文はどれですか。</p>",
      options: [
        // EN: Br<sub>2</sub> splits into Br• radicals, which accept electrons.
        "Br<sub>2</sub> が Br• ラジカルに分かれ、それが電子を受け取る。",
        // EN: The electron-rich C=C bond repels the electrons of Br–Br, so the nearer Br atom becomes δ+ and can accept a pair.
        "電子が豊富な C=C 結合が Br–Br の電子と反発するので、近いほうの Br 原子が δ+ になり、電子対を受け取れる。",
        // EN: Bromine has lone pairs, which it donates to the carbon atoms.
        "臭素は非共有電子対をもち、それを炭素原子に供与する。",
        // EN: Ethene donates a proton to bromine.
        "ethene が臭素にプロトンを供与する。",
      ],
      // EN: <p>As Br<sub>2</sub> approaches the double bond, the high electron density repels the Br–Br bonding pair. The molecule becomes polarized, Br<sup>δ+</sup>–Br<sup>δ−</sup>, and the δ+ end accepts a pair from the C=C bond.</p>
      solution: "<p>Br<sub>2</sub> が二重結合に近づくと、高い電子密度が Br–Br の結合電子対と反発します。分子は Br<sup>δ+</sup>–Br<sup>δ−</sup> のように分極し、δ+ の側が C=C 結合から電子対を受け取ります。</p>",
      misconception: {
        // EN (option A): Radicals need UV light and they do not accept pairs. Addition of bromine happens in the dark.
        "0": "ラジカルには紫外線が必要で、電子対を受け取ることもありません。臭素の付加は暗所で起こります。",
        // EN (option C): Donating lone pairs is what a nucleophile does. The electrophile accepts a pair.
        "2": "非共有電子対を供与するのは求核試薬のはたらきです。求電子試薬は電子対を受け取ります。",
        // EN (option D): Ethene is not acting as an acid here. The C=C electrons are what react.
        "3": "ここで ethene は酸としてはたらいていません。反応するのは C=C の電子です。",
      },
    },

    // ── r3-4-q024 · short · exam · SL · Reactivity 3.4.5 · 3 marks
    "r3-4-q024": {
      // EN: <p>Write equations for the reactions of ethene with (a) hydrogen, (b) hydrogen bromide and (c) steam. State a condition for (a) and for (c).</p>
      stem: "<p>ethene と、(a) 水素、(b) 臭化水素、(c) 水蒸気との反応の反応式を書きなさい (write)。(a) と (c) については、条件を 1 つ述べなさい (state)。</p>",
      hints: [
        // EN: Each reagent adds one atom or group to each carbon of the double bond.
        "どの試薬も、二重結合のそれぞれの炭素に原子または原子団を 1 つずつ付加します。",
      ],
      // EN: <p>(a) <span class="chem">CH2=CH2 + H2 -> CH3CH3</span>, nickel catalyst (about 150 °C).</p><p>(b) <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span></p><p>(c) <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, steam with an acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>), high temperature and pressure.</p>
      answer: "<p>(a) <span class=\"chem\">CH2=CH2 + H2 -> CH3CH3</span>、ニッケル触媒 (約 150 °C)。</p><p>(b) <span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span></p><p>(c) <span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>、水蒸気と酸触媒 (H<sub>3</sub>PO<sub>4</sub> または H<sub>2</sub>SO<sub>4</sub>)、高温・高圧。</p>",
      markscheme: [
        // EN: (a) correct equation and nickel (Ni) catalyst / heat.
        "(a) 正しい反応式と、ニッケル (Ni) 触媒 / 加熱。",
        // EN: (b) correct equation giving bromoethane.
        "(b) bromoethane になる正しい反応式。",
        // EN: (c) correct equation giving ethanol, and steam / acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>).
        "(c) ethanol になる正しい反応式と、水蒸気 / 酸触媒 (H<sub>3</sub>PO<sub>4</sub> または H<sub>2</sub>SO<sub>4</sub>)。",
      ],
    },

    // ── r3-4-q025 · mcq · exam · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q025": {
      // EN: <p>Consider the reaction <span class="chem">CH3Br + NH3 -> CH3NH2 + HBr</span>. Which row identifies the nucleophile and the electrophile?</p>
      stem: "<p>反応 <span class=\"chem\">CH3Br + NH3 -> CH3NH2 + HBr</span> を考えます。求核試薬と求電子試薬を正しく示している行はどれですか。</p>",
      options: [
        // EN: nucleophile: CH<sub>3</sub>Br; electrophile: NH<sub>3</sub>
        "求核試薬：CH<sub>3</sub>Br、求電子試薬：NH<sub>3</sub>",
        // EN: nucleophile: NH<sub>3</sub>; electrophile: CH<sub>3</sub>Br
        "求核試薬：NH<sub>3</sub>、求電子試薬：CH<sub>3</sub>Br",
        // EN: nucleophile: HBr; electrophile: CH<sub>3</sub>NH<sub>2</sub>
        "求核試薬：HBr、求電子試薬：CH<sub>3</sub>NH<sub>2</sub>",
        // EN: nucleophile: NH<sub>3</sub>; electrophile: HBr
        "求核試薬：NH<sub>3</sub>、求電子試薬：HBr",
      ],
      // EN: <p>The N lone pair of ammonia forms a new bond to the δ+ carbon of bromomethane. NH<sub>3</sub> donates (nucleophile); CH<sub>3</sub>Br accepts (electrophile); Br leaves.</p>
      solution: "<p>アンモニアの N の非共有電子対が、bromomethane の δ+ の炭素と新しい結合をつくります。NH<sub>3</sub> が供与し (求核試薬)、CH<sub>3</sub>Br が受け取り (求電子試薬)、Br が離れます。</p>",
      misconception: {
        // EN (option A): The species with the lone pair is the donor. NH<sub>3</sub> has the lone pair; the δ+ carbon of CH<sub>3</sub>Br accepts it.
        "0": "非共有電子対をもつ化学種が供与体です。NH<sub>3</sub> が非共有電子対をもち、CH<sub>3</sub>Br の δ+ の炭素がそれを受け取ります。",
        // EN (option C): Nucleophile and electrophile are reactants. HBr and CH<sub>3</sub>NH<sub>2</sub> are products.
        "2": "求核試薬と求電子試薬は反応物です。HBr と CH<sub>3</sub>NH<sub>2</sub> は生成物です。",
        // EN (option D): HBr is a product here. The electrophile is the reactant that accepts the pair: the δ+ C of CH<sub>3</sub>Br.
        "3": "ここで HBr は生成物です。求電子試薬は電子対を受け取る反応物、つまり CH<sub>3</sub>Br の δ+ の C です。",
      },
    },

    // ── r3-4-q026 · mcq · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q026": {
      // EN: <p>Which test distinguishes hex-1-ene from hexane?</p>
      stem: "<p>hex-1-ene と hexane を区別できる検出法はどれですか。</p>",
      options: [
        // EN: Add water: only hexane dissolves.
        "水を加える：hexane だけが溶ける。",
        // EN: Add bromine water in the dark: only hex-1-ene decolourizes it.
        "暗所で臭素水を加える：hex-1-ene だけが臭素水を脱色する。",
        // EN: Add aqueous sodium hydroxide: only hex-1-ene reacts.
        "水酸化ナトリウム水溶液を加える：hex-1-ene だけが反応する。",
        // EN: Burn them: only hexane gives carbon dioxide.
        "燃やす：hexane だけが二酸化炭素を生じる。",
      ],
      // EN: <p>Hex-1-ene has a C=C bond, so bromine adds to it and the orange colour disappears. Hexane does not react in the dark, so the colour stays.</p>
      solution: "<p>hex-1-ene には C=C 結合があるので、臭素が付加して橙色が消えます。hexane は暗所では反応しないので、色が残ります。</p>",
      misconception: {
        // EN (option A): Both are non-polar hydrocarbons and neither dissolves in water.
        "0": "どちらも無極性の炭化水素で、水には溶けません。",
        // EN (option C): Hydroxide ions are nucleophiles. They attack δ+ carbons, which neither compound has.
        "2": "水酸化物イオンは求核試薬です。δ+ の炭素を攻撃しますが、どちらの化合物にもそれはありません。",
        // EN (option D): Both are hydrocarbons, and both burn to give carbon dioxide and water.
        "3": "どちらも炭化水素で、どちらも燃えて二酸化炭素と水を生じます。",
      },
    },

    // ── r3-4-q027 · multi · exam · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q027": {
      // EN: <p>Select <strong>all</strong> the species that can act as electrophiles.</p>
      stem: "<p>求電子試薬としてはたらくことができる化学種を、<strong>すべて</strong>選びなさい。</p>",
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
      solution: "<p>H<sup>+</sup> と NO<sub>2</sub><sup>+</sup> は正電荷をもちます。bromoethane には、求核試薬から電子対を受け取る δ+ の炭素があります。HBr には、C=C 結合から電子対を受け取る δ+ の水素があります。</p>",
      misconception: {
        // EN (option D): Chloride ions have lone pairs and a negative charge: they donate pairs. Nucleophile.
        "3": "塩化物イオンには非共有電子対と負電荷があり、電子対を供与します。求核試薬です。",
        // EN (option E): Ammonia has a lone pair to donate. Nucleophile.
        "4": "アンモニアには、供与できる非共有電子対があります。求核試薬です。",
      },
    },

    // ── r3-4-q028 · numeric · challenge · SL · Reactivity 3.4.5 · 2 marks
    "r3-4-q028": {
      // EN: <p>0.700 g of an alkene reacts with exactly 2.00 g of bromine, <span class="chem">Br2</span>. Each alkene molecule has one C=C bond. Calculate the molar mass of the alkene, in <span class="unit">g mol-1</span>. (<i>M</i>(<span class="chem">Br2</span>) = 159.80 <span class="unit">g mol-1</span>)</p>
      stem: "<p>0.700 g のアルケンが、ちょうど 2.00 g の臭素 <span class=\"chem\">Br2</span> と反応します。アルケンの分子は、どれも C=C 結合を 1 つもちます。このアルケンのモル質量を <span class=\"unit\">g mol-1</span> で計算しなさい (calculate)。(<i>M</i>(<span class=\"chem\">Br2</span>) = 159.80 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: One C=C bond reacts with one Br<sub>2</sub>, so the amounts of alkene and bromine are equal.
        "1 つの C=C 結合が 1 分子の Br<sub>2</sub> と反応するので、アルケンと臭素の物質量は等しくなります。",
        // EN: M = m / n for the alkene.
        "アルケンについて M = m / n です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Br<sub>2</sub>) = 2.00 / 159.80 = 0.012516 mol = <i>n</i>(alkene)</div><div class="worked__math"><i>M</i> = 0.700 / 0.012516 = <b>55.9 <span class="unit">g mol-1</span></b></div><p>This fits C<sub>4</sub>H<sub>8</sub> (56.12 <span class="unit">g mol-1</span>), a butene.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Br<sub>2</sub>) = 2.00 / 159.80 = 0.012516 mol = <i>n</i>(alkene)</div><div class=\"worked__math\"><i>M</i> = 0.700 / 0.012516 = <b>55.9 <span class=\"unit\">g mol-1</span></b></div><p>これは C<sub>4</sub>H<sub>8</sub> (56.12 <span class=\"unit\">g mol-1</span>)、つまり butene に合います。</p>",
    },

    // ── r3-4-q029 · numeric · challenge · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q029": {
      // EN: <p>3.00 g of 1-bromobutane is heated with excess aqueous sodium hydroxide, and 1.12 g of butan-1-ol is collected. Calculate the percentage yield. (<i>M</i>: <span class="chem">C4H9Br</span> 137.03 <span class="unit">g mol-1</span>, <span class="chem">C4H10O</span> 74.14 <span class="unit">g mol-1</span>)</p>
      stem: "<p>3.00 g の 1-bromobutane を水酸化ナトリウム水溶液を過剰にして加熱し、1.12 g の butan-1-ol が得られました。収率 (%) を計算しなさい (calculate)。(<i>M</i>：<span class=\"chem\">C4H9Br</span> 137.03 <span class=\"unit\">g mol-1</span>、<span class=\"chem\">C4H10O</span> 74.14 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: First find the theoretical mass of butan-1-ol from 3.00 g of 1-bromobutane (1 : 1).
        "まず、3.00 g の 1-bromobutane から得られる butan-1-ol の理論質量を求めます (1 : 1)。",
        // EN: Percentage yield = actual mass / theoretical mass × 100.
        "収率 (%) = 実際の質量 / 理論質量 × 100。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 3.00 / 137.03 = 0.021893 mol</div><div class="worked__math">theoretical mass = 0.021893 × 74.14 = 1.6231 g</div><div class="worked__math">yield = 1.12 / 1.6231 × 100 = <b>69.0 %</b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 3.00 / 137.03 = 0.021893 mol</div><div class=\"worked__math\">理論質量 = 0.021893 × 74.14 = 1.6231 g</div><div class=\"worked__math\">収率 = 1.12 / 1.6231 × 100 = <b>69.0 %</b></div>",
    },

    // ── r3-4-q030 · mcq · challenge · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q030": {
      // EN: <p>An alkene X has four carbon atoms in a straight chain. X reacts with HBr to give only one product, and with Br<sub>2</sub> to give 2,3-dibromobutane. What is X?</p>
      stem: "<p>アルケン X は、炭素原子 4 個が直鎖になっています。X は HBr と反応して生成物が 1 つだけでき、Br<sub>2</sub> と反応して 2,3-dibromobutane ができます。X は何ですか。</p>",
      options: [
        // EN: but-1-ene
        "but-1-ene",
        // EN: but-2-ene
        "but-2-ene",
        // EN: butane
        "butane",
        // EN: buta-1,3-diene
        "buta-1,3-diene",
      ],
      // EN: <p>2,3-dibromobutane has Br on carbons 2 and 3, so the double bond was between C2 and C3: but-2-ene. It is symmetrical, which is why HBr gives just one product (2-bromobutane).</p>
      solution: "<p>2,3-dibromobutane は炭素 2 と炭素 3 に Br があるので、二重結合は C2 と C3 の間にあったことになり、but-2-ene です。これは対称なので、HBr との反応でも生成物が 1 つ (2-bromobutane) だけになります。</p>",
      misconception: {
        // EN (option A): But-1-ene would give 1,2-dibromobutane, and two possible products with HBr.
        "0": "but-1-ene なら 1,2-dibromobutane になり、HBr とは 2 つの生成物が考えられます。",
        // EN (option C): Butane is an alkane. It has no C=C bond for bromine or HBr to add across.
        "2": "butane はアルカンです。臭素や HBr が付加できる C=C 結合がありません。",
        // EN (option D): With two C=C bonds, enough bromine would add four Br atoms, not two.
        "3": "C=C 結合が 2 つあると、臭素が十分にあれば Br 原子が 2 個ではなく 4 個付加します。",
      },
    },

    // ── r3-4-q031 · multi · challenge · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q031": {
      // EN: <p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with aqueous hydroxide ions. Select <strong>all</strong> the correct statements.</p>
      stem: "<p>2-bromo-2-methylpropane、<span class=\"chem\">(CH3)3CBr</span> が水酸化物イオン水溶液と反応します。正しい文を<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: The organic product is 2-methylpropan-2-ol.
        "有機生成物は 2-methylpropan-2-ol である。",
        // EN: Bromide ion is the leaving group.
        "臭化物イオンが脱離基である。",
        // EN: The C–Br bond breaks heterolytically.
        "C–Br 結合は不均等に切れる。",
        // EN: OH<sup>−</sup> acts as an electrophile.
        "OH<sup>−</sup> は求電子試薬としてはたらく。",
        // EN: The product is a primary alcohol.
        "生成物は第一級アルコールである。",
      ],
      // EN: <p><span class="chem">(CH3)3CBr + OH- -> (CH3)3COH + Br-</span>. Br takes both electrons of the C–Br bond and leaves as Br<sup>−</sup>. The product, 2-methylpropan-2-ol, is a tertiary alcohol. (How the steps happen for a tertiary halogenoalkane is Additional HL.)</p>
      solution: "<p><span class=\"chem\">(CH3)3CBr + OH- -> (CH3)3COH + Br-</span>。Br が C–Br 結合の電子 2 個を受け取り、Br<sup>−</sup> として離れます。生成物の 2-methylpropan-2-ol は第三級アルコールです。(第三級ハロゲノアルカンで段階がどう進むかは、HL 追加内容です。)</p>",
      misconception: {
        // EN (option D): OH<sup>−</sup> donates a lone pair: it is the nucleophile.
        "3": "OH<sup>−</sup> は非共有電子対を供与します。求核試薬です。",
        // EN (option E): The carbon bearing the OH is bonded to three other carbon atoms, so the alcohol is tertiary.
        "4": "OH が付いた炭素は、ほかの 3 つの炭素原子と結合しているので、このアルコールは第三級です。",
      },
    },

    // ── r3-4-q032 · short · challenge · SL · Reactivity 3.4.5 · 3 marks
    "r3-4-q032": {
      // EN: <p>Ethanol can be made from ethene in one step or in two steps. Write an equation for each step of both routes, and state the type of reaction in each step.</p>
      stem: "<p>ethanol は、ethene から 1 段階または 2 段階で作れます。2 つの経路それぞれについて、各段階の反応式を書き、各段階の反応の種類を述べなさい (write、state)。</p>",
      hints: [
        // EN: One route adds water directly.
        "一方の経路では、水を直接付加します。",
        // EN: The other route makes a halogenoalkane first.
        "もう一方の経路では、先にハロゲノアルカンをつくります。",
      ],
      // EN: <p>One step: <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span> (steam, acid catalyst): electrophilic addition.</p><p>Two steps: <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span>: electrophilic addition; then <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span> (warm aqueous NaOH): nucleophilic substitution.</p>
      answer: "<p>1 段階：<span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span> (水蒸気、酸触媒)：求電子付加反応。</p><p>2 段階：<span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span>：求電子付加反応。続いて <span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span> (温めた NaOH 水溶液)：求核置換反応。</p>",
      markscheme: [
        // EN: <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, electrophilic addition (hydration).
        "<span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>、求電子付加反応 (水和)。",
        // EN: <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span> (or HCl / HI), electrophilic addition.
        "<span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span> (HCl / HI も可)、求電子付加反応。",
        // EN: <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>, nucleophilic substitution.
        "<span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>、求核置換反応。",
      ],
    },

    // ── r3-4-q033 · mcq · challenge · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q033": {
      // EN: <p>Bromoethane reacts much faster with hydroxide ions than with water, although both are nucleophiles. Which explanation is best?</p>
      stem: "<p>bromoethane は、水よりも水酸化物イオンとのほうがずっと速く反応します。どちらも求核試薬なのにです。最も適切な説明はどれですか。</p>",
      options: [
        // EN: Water has no lone pairs on its oxygen atom.
        "水は酸素原子に非共有電子対をもたない。",
        // EN: OH<sup>−</sup> is an electrophile and water is a nucleophile.
        "OH<sup>−</sup> は求電子試薬で、水は求核試薬である。",
        // EN: Water reacts by radical substitution, which is slower.
        "水はラジカル置換で反応し、それは遅い。",
        // EN: OH<sup>−</sup> is negatively charged, so it is more strongly attracted to the δ+ carbon.
        "OH<sup>−</sup> は負電荷をもつので、δ+ の炭素により強く引きつけられる。",
      ],
      // EN: <p>Both donate an O lone pair to the δ+ carbon. The full negative charge of OH<sup>−</sup> makes it more strongly attracted to that carbon than a neutral water molecule, so it reacts faster.</p>
      solution: "<p>どちらも O の非共有電子対を δ+ の炭素に供与します。OH<sup>−</sup> は完全な負電荷をもつので、中性の水分子より強くその炭素に引きつけられ、速く反応します。</p>",
      misconception: {
        // EN (option A): The oxygen in water has two lone pairs. That is why water can be a nucleophile at all.
        "0": "水の酸素には非共有電子対が 2 組あります。だからこそ、水は求核試薬になれるのです。",
        // EN (option B): Both donate a lone pair to carbon, so both act as nucleophiles here.
        "1": "どちらも炭素に非共有電子対を供与するので、ここではどちらも求核試薬としてはたらきます。",
        // EN (option C): Radical substitution needs radicals, made by UV light. Water reacts by nucleophilic substitution.
        "2": "ラジカル置換にはラジカルが必要で、それは紫外線でつくられます。水は求核置換反応で反応します。",
      },
    },

    // ── r3-4-q034 · order · challenge · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q034": {
      // EN: <p>Put these steps in order to make propan-2-ol from propane in the laboratory. (Assume the right isomer can be separated at each stage.)</p>
      stem: "<p>実験室で propane から propan-2-ol をつくる手順を、順に並べなさい。(各段階で、目的の異性体を分離できるものとします。)</p>",
      options: [
        // EN: React propane with bromine in UV light (radical substitution).
        "propane を紫外線下で臭素と反応させる (ラジカル置換)。",
        // EN: Separate 2-bromopropane from the mixture of products.
        "生成物の混合物から 2-bromopropane を分離する。",
        // EN: Warm 2-bromopropane with aqueous sodium hydroxide (nucleophilic substitution).
        "2-bromopropane を水酸化ナトリウム水溶液で温める (求核置換反応)。",
        // EN: Distil off propan-2-ol from the reaction mixture.
        "反応混合物から propan-2-ol を蒸留して取り出す。",
      ],
      hints: [
        // EN: An alkane only reacts by radical substitution.
        "アルカンはラジカル置換でしか反応しません。",
        // EN: Radical substitution gives a mixture, so a separation is needed before the next step.
        "ラジカル置換では混合物ができるので、次の段階の前に分離が必要です。",
      ],
      // EN: <p>Propane is an alkane, so the first step must be radical substitution (Reactivity 3.3). That gives a mixture, so 2-bromopropane is separated. Hydroxide then substitutes the Br, and the alcohol is distilled off.</p>
      solution: "<p>propane はアルカンなので、最初の段階はラジカル置換でなければなりません (Reactivity 3.3)。これで混合物ができるので、2-bromopropane を分離します。次に水酸化物イオンが Br に置き換わり、アルコールを蒸留して取り出します。</p>",
    },

  }
});
