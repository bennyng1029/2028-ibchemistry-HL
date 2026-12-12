/* r3-4 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r3-4', {
  questions: {

    // ── r3-4-q001 · mcq · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q001": {
      // EN: <p>Which species can act as a nucleophile?</p>
      stem: "<p>친핵체로 작용할 수 있는 화학종은 무엇일까요?</p>",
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
      solution: "<p>친핵체는 전자쌍을 내놓아요. 암모니아는 질소에 비공유 전자쌍이 있어서 중성이어도 친핵체예요.</p>",
      misconception: {
        // EN (option A): H<sup>+</sup> has no electrons to donate. It can only accept a pair, so it is an electrophile.
        "0": "H<sup>+</sup>에는 내줄 전자가 없어요. 전자쌍을 받을 수만 있으므로 친전자체예요.",
        // EN (option B): Methane has no lone pair. All its electrons are in C–H bonds, so it cannot donate a pair.
        "1": "메테인에는 비공유 전자쌍이 없어요. 전자가 모두 C–H 결합에 있어서 전자쌍을 내줄 수 없어요.",
        // EN (option D): A positive ion attracts electrons. NO<sub>2</sub><sup>+</sup> is an electrophile.
        "3": "양이온은 전자를 끌어당겨요. NO<sub>2</sub><sup>+</sup>는 친전자체예요.",
      },
    },

    // ── r3-4-q002 · mcq · foundation · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q002": {
      // EN: <p>Which species is an electrophile?</p>
      stem: "<p>친전자체인 화학종은 무엇일까요?</p>",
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
      solution: "<p>친전자체는 전자쌍을 받아요. H<sup>+</sup>에는 전자가 전혀 없으므로 전자쌍을 받아 결합을 만들 수 있어요.</p>",
      misconception: {
        // EN (option B): Hydroxide has lone pairs and a negative charge: it donates a pair. That makes it a nucleophile.
        "1": "수산화 이온은 비공유 전자쌍과 음전하가 있어서 전자쌍을 내놓아요. 그래서 친핵체예요.",
        // EN (option C): Water has two lone pairs on oxygen. It acts as a nucleophile.
        "2": "물에는 산소에 비공유 전자쌍이 두 개 있어요. 친핵체로 작용해요.",
        // EN (option D): Chloride has four lone pairs and a negative charge. It donates, so it is a nucleophile.
        "3": "염화 이온에는 비공유 전자쌍이 네 개 있고 음전하를 띠어요. 전자쌍을 내놓으므로 친핵체예요.",
      },
    },

    // ── r3-4-q003 · mcq · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q003": {
      // EN: <p>Which statement describes a nucleophile?</p>
      stem: "<p>친핵체를 설명하는 것은 어느 것일까요?</p>",
      options: [
        // EN: It forms a new bond by donating a pair of electrons.
        "전자쌍을 내놓아 새 결합을 만든다.",
        // EN: It forms a new bond by accepting a pair of electrons.
        "전자쌍을 받아 새 결합을 만든다.",
        // EN: It donates a proton.
        "양성자를 내놓는다.",
        // EN: It has an unpaired electron.
        "홀전자가 있다.",
      ],
      // EN: <p>A nucleophile is an electron-pair donor: it forms a bond to its partner (the electrophile) by donating both bonding electrons.</p>
      solution: "<p>친핵체는 전자쌍 주개예요. 결합 전자 두 개를 모두 내놓아 반응 상대(친전자체)와 결합을 만들어요.</p>",
      misconception: {
        // EN (option B): Accepting a pair describes an electrophile.
        "1": "전자쌍을 받는 것은 친전자체를 설명한 거예요.",
        // EN (option C): A proton donor is a Brønsted–Lowry acid (Reactivity 3.1).
        "2": "양성자 주개는 브뢴스테드-로리 산이에요(Reactivity 3.1).",
        // EN (option D): A species with an unpaired electron is a radical (Reactivity 3.3).
        "3": "홀전자가 있는 화학종은 라디칼이에요(Reactivity 3.3).",
      },
    },

    // ── r3-4-q004 · mcq · foundation · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q004": {
      // EN: <p>What happens in heterolytic fission of a covalent bond?</p>
      stem: "<p>공유 결합이 불균일 끊김(heterolytic fission)을 하면 어떤 일이 일어날까요?</p>",
      options: [
        // EN: Both bonding electrons go to one fragment, and ions form.
        "결합 전자 두 개가 모두 한 조각으로 가고, 이온이 생긴다.",
        // EN: Each fragment takes one bonding electron, and radicals form.
        "각 조각이 결합 전자를 하나씩 가져가고, 라디칼이 생긴다.",
        // EN: Two ions join to form a covalent bond.
        "이온 두 개가 결합해 공유 결합을 만든다.",
        // EN: A pair of electrons is shared more equally.
        "전자쌍이 더 고르게 공유된다.",
      ],
      // EN: <p>"Hetero" means different: the two fragments end up different, one with both electrons (a negative ion) and one with none of them (a positive ion).</p>
      solution: "<p>“hetero”는 “서로 다른”이라는 뜻이에요. 두 조각이 서로 다르게 되어, 한 조각은 전자 두 개를 모두 가져가고(음이온) 다른 조각은 하나도 갖지 못해요(양이온).</p>",
      misconception: {
        // EN (option B): That is homolytic fission (Reactivity 3.3).
        "1": "그건 균일 결합 끊김이에요(Reactivity 3.3).",
        // EN (option C): That describes bond formation, not fission (breaking).
        "2": "그건 결합이 끊어지는 것이 아니라 결합이 만들어지는 것을 설명한 거예요.",
        // EN (option D): Fission means the bond breaks. The pair is not shared any more.
        "3": "끊김(fission)은 결합이 끊어진다는 뜻이에요. 전자쌍은 더 이상 공유되지 않아요.",
      },
    },

    // ── r3-4-q005 · mcq · foundation · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q005": {
      // EN: <p>In a reaction mechanism, what does a full curly arrow (with a complete arrowhead) show?</p>
      stem: "<p>반응 메커니즘에서 온머리 굽은 화살표(완전한 화살촉이 있는 화살표)는 무엇을 나타낼까요?</p>",
      options: [
        // EN: the movement of one electron
        "전자 하나의 이동",
        // EN: the movement of a pair of electrons
        "전자쌍의 이동",
        // EN: the movement of an atom
        "원자의 이동",
        // EN: the direction of the reaction
        "반응의 방향",
      ],
      // EN: <p>A full curly arrow shows a pair of electrons moving: from a lone pair, bond or negative charge to an atom or bond.</p>
      solution: "<p>온머리 굽은 화살표는 전자쌍의 이동을 나타내요. 비공유 전자쌍, 결합, 음전하에서 원자나 결합으로 향해요.</p>",
      misconception: {
        // EN (option A): One electron is shown by a fishhook arrow with half a head.
        "0": "전자 하나는 화살촉이 반쪽인 갈고리 화살표로 나타내요.",
        // EN (option C): Curly arrows show electrons, not atoms. Atoms follow the electrons.
        "2": "굽은 화살표는 원자가 아니라 전자를 나타내요. 원자는 전자를 따라가요.",
        // EN (option D): The reaction arrow (→) between reactants and products shows direction. Curly arrows show electron pairs.
        "3": "반응물과 생성물 사이의 반응 화살표(→)가 방향을 나타내요. 굽은 화살표는 전자쌍을 나타내요.",
      },
    },

    // ── r3-4-q006 · mcq · foundation · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q006": {
      // EN: <p>What is the organic product when bromoethane is warmed with aqueous sodium hydroxide?</p>
      stem: "<p>bromoethane을 수산화 나트륨 수용액과 함께 가열하면 생기는 유기 생성물은 무엇일까요?</p>",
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
      solution: "<p><span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>. 수산화 이온이 브로민을 치환해서 ethanol이 생겨요.</p>",
      misconception: {
        // EN (option A): The bromine is replaced by the OH group of the nucleophile, not by a hydrogen atom.
        "0": "브로민은 수소 원자가 아니라 친핵체의 OH기로 대신돼요.",
        // EN (option B): Ethanoic acid would need oxidation (Reactivity 3.2). Substitution only swaps Br for OH.
        "1": "ethanoic acid가 되려면 산화가 필요해요(Reactivity 3.2). 치환은 Br을 OH로 바꾸기만 해요.",
        // EN (option C): In substitution the Br leaves; it is not kept alongside the new OH group.
        "2": "치환에서는 Br이 떠나요. 새 OH기와 함께 남지 않아요.",
      },
    },

    // ── r3-4-q007 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q007": {
      // EN: <p>What is the product when ethene reacts with bromine?</p>
      stem: "<p>ethene이 브로민과 반응하면 생성물은 무엇일까요?</p>",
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
      solution: "<p><span class=\"chem\">CH2=CH2 + Br2 -> CH2BrCH2Br</span>. 각 탄소에 Br이 하나씩 붙어서 1,2-dibromoethane이 돼요.</p>",
      misconception: {
        // EN (option A): Bromoethane has only one Br. Br<sub>2</sub> adds two Br atoms, one to each carbon.
        "0": "bromoethane에는 Br이 하나뿐이에요. Br<sub>2</sub>는 Br 원자 두 개를 각 탄소에 하나씩 첨가해요.",
        // EN (option B): In addition, one atom adds to each carbon of the double bond, so the two Br atoms end up on different carbons.
        "1": "첨가 반응에서는 이중 결합의 각 탄소에 원자가 하나씩 붙으므로, 두 Br 원자는 서로 다른 탄소에 붙어요.",
        // EN (option D): Bromoethene still has a C=C. Addition removes the double bond.
        "3": "bromoethene에는 여전히 C=C가 있어요. 첨가 반응은 이중 결합을 없애요.",
      },
    },

    // ── r3-4-q008 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q008": {
      // EN: <p>Bromine water is shaken with cyclohexene. What colour change is seen?</p>
      stem: "<p>브로민수를 cyclohexene과 함께 흔들었어요. 어떤 색 변화가 보일까요?</p>",
      options: [
        // EN: orange to colourless
        "주황색에서 무색으로",
        // EN: colourless to orange
        "무색에서 주황색으로",
        // EN: orange to green
        "주황색에서 초록색으로",
        // EN: no change
        "변화 없음",
      ],
      // EN: <p>The bromine adds across the C=C bond and is used up, so the orange colour goes: orange to colourless.</p>
      solution: "<p>브로민이 C=C 결합에 첨가되면서 소모되므로 주황색이 사라져요. 주황색에서 무색으로 변해요.</p>",
      misconception: {
        // EN (option B): Bromine water starts orange. The colour disappears as the bromine is used up.
        "1": "브로민수는 주황색에서 시작해요. 브로민이 소모되면서 색이 사라져요.",
        // EN (option C): Orange to green is the colour change of acidified dichromate when it oxidizes an alcohol.
        "2": "주황색에서 초록색은 산성 다이크로뮴산 칼륨이 알코올을 산화할 때의 색 변화예요.",
        // EN (option D): No change is what an alkane gives. Cyclohexene has a C=C bond, so it reacts.
        "3": "변화가 없는 것은 알케인이 보이는 결과예요. cyclohexene에는 C=C 결합이 있어서 반응해요.",
      },
    },

    // ── r3-4-q009 · multi · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q009": {
      // EN: <p>Select <strong>all</strong> the species that can act as nucleophiles.</p>
      stem: "<p>친핵체로 작용할 수 있는 화학종을 <strong>모두</strong> 고르시오.</p>",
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
      solution: "<p>OH<sup>−</sup>, H<sub>2</sub>O, Cl<sup>−</sup>, NH<sub>3</sub>에는 각각 비공유 전자쌍이 하나 이상 있어요. 둘은 음이온이고 둘은 중성이에요. 두 종류 모두 친핵체가 될 수 있어요.</p>",
      misconception: {
        // EN (option C): Methane has no lone pair to donate.
        "2": "메테인에는 내줄 비공유 전자쌍이 없어요.",
        // EN (option E): H<sup>+</sup> has no electrons. It accepts a pair: an electrophile.
        "4": "H<sup>+</sup>에는 전자가 없어요. 전자쌍을 받으므로 친전자체예요.",
      },
    },

    // ── r3-4-q010 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q010": {
      // EN: <p>Which reagent and conditions convert ethene into ethanol?</p>
      stem: "<p>ethene을 ethanol로 바꾸는 시약과 조건은 무엇일까요?</p>",
      options: [
        // EN: steam with an acid catalyst, at high temperature and pressure
        "산 촉매를 쓴 수증기, 높은 온도와 압력",
        // EN: warm aqueous sodium hydroxide
        "따뜻한 수산화 나트륨 수용액",
        // EN: hydrogen with a nickel catalyst
        "니켈 촉매를 쓴 수소",
        // EN: chlorine in UV light
        "자외선 아래의 염소",
      ],
      // EN: <p><span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, with steam and an acid catalyst (such as phosphoric acid) at high temperature and pressure.</p>
      solution: "<p><span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>. 산 촉매(인산 등)를 쓴 수증기, 높은 온도와 압력에서 일어나요.</p>",
      misconception: {
        // EN (option B): Aqueous hydroxide turns a halogenoalkane into an alcohol. It does not add to an alkene.
        "1": "수산화 이온 수용액은 할로젠화 알케인을 알코올로 바꿔요. 알켄에는 첨가되지 않아요.",
        // EN (option C): Hydrogen adds H to each carbon, giving ethane, not ethanol.
        "2": "수소는 각 탄소에 H를 첨가해 ethanol이 아니라 ethane을 만들어요.",
        // EN (option D): Chlorine adds to ethene to give 1,2-dichloroethane; there is no O in the reagent.
        "3": "염소는 ethene에 첨가되어 1,2-dichloroethane을 만들어요. 이 시약에는 O가 없어요.",
      },
    },

    // ── r3-4-q011 · mcq · foundation · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q011": {
      // EN: <p>Iodomethane reacts with hydroxide ions: <span class="chem">CH3I + OH- -> CH3OH + I-</span>. What is the leaving group?</p>
      stem: "<p>iodomethane이 수산화 이온과 반응해요: <span class=\"chem\">CH3I + OH- -> CH3OH + I-</span>. 이탈기는 무엇일까요?</p>",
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
      solution: "<p>C–I 결합이 불균일하게 끊어지고 전자 두 개가 모두 아이오딘과 함께 가서 I<sup>−</sup>로 떠나요. 이것이 이탈기예요.</p>",
      misconception: {
        // EN (option A): OH<sup>−</sup> is the nucleophile: it arrives and forms the new bond.
        "0": "OH<sup>−</sup>는 친핵체예요. 다가와서 새 결합을 만들어요.",
        // EN (option B): The carbon stays in the organic product. The leaving group is what is pushed off the carbon.
        "1": "탄소는 유기 생성물에 남아요. 이탈기는 탄소에서 떨어져 나가는 쪽이에요.",
        // EN (option D): No H<sup>+</sup> is lost in this reaction.
        "3": "이 반응에서는 H<sup>+</sup>가 떨어져 나가지 않아요.",
      },
    },

    // ── r3-4-q012 · short · foundation · SL · Reactivity 3.4.4 · 2 marks
    "r3-4-q012": {
      // EN: <p>State what is meant by an <strong>electrophile</strong>, and give one example.</p>
      stem: "<p><strong>친전자체</strong>(electrophile)가 무엇인지 쓰고(state), 예를 한 가지 쓰시오.</p>",
      hints: [
        // EN: It is the partner of a nucleophile.
        "친핵체의 짝이에요.",
      ],
      // EN: <p>A reactant that forms a bond to its partner (the nucleophile) by accepting a pair of electrons: an electron-pair acceptor. Examples: H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, the δ+ H of HBr, Br<sub>2</sub> (polarized by an alkene).</p>
      answer: "<p>전자쌍을 받아 반응 상대(친핵체)와 결합을 만드는 반응물, 즉 전자쌍 받개. 예: H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, HBr의 δ+ H, Br<sub>2</sub>(알켄에 의해 분극됨).</p>",
      markscheme: [
        // EN: Electron-pair acceptor / accepts a pair of electrons to form a (covalent) bond.
        "전자쌍 받개 / 전자쌍을 받아 (공유) 결합을 만든다.",
        // EN: Correct example, e.g. H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, HBr, Br<sub>2</sub>, a halogenoalkane.
        "알맞은 예, 예: H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, HBr, Br<sub>2</sub>, 할로젠화 알케인.",
      ],
    },

    // ── r3-4-q013 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q013": {
      // EN: <p>Why are alkenes attacked by electrophiles?</p>
      stem: "<p>알켄이 친전자체의 공격을 받는 이유는 무엇일까요?</p>",
      options: [
        // EN: The carbon atoms of a C=C bond are δ+.
        "C=C 결합의 탄소 원자가 δ+이다.",
        // EN: The C=C double bond is a region of high electron density.
        "C=C 이중 결합은 전자 밀도가 높은 영역이다.",
        // EN: Alkenes have lone pairs on their carbon atoms.
        "알켄은 탄소 원자에 비공유 전자쌍이 있다.",
        // EN: The C=C bond is weaker than a C–C single bond.
        "C=C 결합이 C–C 단일 결합보다 약하다.",
      ],
      // EN: <p>A double bond puts two pairs of electrons between the same two carbon atoms. This electron-rich region attracts electrophiles, which accept a pair from it.</p>
      solution: "<p>이중 결합에는 같은 두 탄소 원자 사이에 전자쌍이 두 개 있어요. 이 전자가 풍부한 영역이 친전자체를 끌어당기고, 친전자체는 여기서 전자쌍을 받아요.</p>",
      misconception: {
        // EN (option A): The two carbons of C=C have the same electronegativity, so the bond is not polar. It is electron-rich, not electron-poor.
        "0": "C=C의 두 탄소는 전기 음성도가 같아서 결합이 극성이 아니에요. 전자가 부족한 것이 아니라 풍부한 거예요.",
        // EN (option C): Carbon in an alkene has no lone pairs. The electrons that attract electrophiles are the bonding pairs of the double bond.
        "2": "알켄의 탄소에는 비공유 전자쌍이 없어요. 친전자체를 끌어당기는 전자는 이중 결합의 결합 전자쌍이에요.",
        // EN (option D): A C=C bond is stronger than a C–C single bond (though less than twice as strong). Electron density, not weakness, attracts electrophiles.
        "3": "C=C 결합은 C–C 단일 결합보다 강해요(두 배만큼 강하지는 않지만). 친전자체를 끌어당기는 것은 결합이 약해서가 아니라 전자 밀도 때문이에요.",
      },
    },

    // ── r3-4-q014 · short · exam · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q014": {
      // EN: <p>1-chloropropane is warmed with aqueous sodium hydroxide. Write an ionic equation for the reaction and name the organic product.</p>
      stem: "<p>1-chloropropane을 수산화 나트륨 수용액과 함께 가열해요. 이 반응의 이온 반응식을 쓰고(write) 유기 생성물의 이름을 쓰시오.</p>",
      hints: [
        // EN: The OH group takes the place of the Cl atom on the same carbon.
        "OH기가 같은 탄소에서 Cl 원자 자리를 차지해요.",
      ],
      // EN: <p><span class="chem">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span></p><p>Propan-1-ol.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span></p><p>Propan-1-ol.</p>",
      markscheme: [
        // EN: Correct equation: <span class="chem">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span> (accept with NaOH and NaCl).
        "알맞은 반응식: <span class=\"chem\">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span> (NaOH와 NaCl로 써도 인정).",
        // EN: Propan-1-ol (accept 1-propanol).
        "Propan-1-ol (1-propanol도 인정).",
      ],
    },

    // ── r3-4-q015 · short · exam · SL · Reactivity 3.4.3 · 2 marks
    "r3-4-q015": {
      // EN: <p>Hydrogen chloride can undergo heterolytic fission. Write an equation for this and explain which atom keeps the bonding pair.</p>
      stem: "<p>염화 수소는 불균일 결합 끊김을 할 수 있어요. 이를 반응식으로 쓰고(write), 어느 원자가 결합 전자쌍을 가져가는지 설명하시오(explain).</p>",
      hints: [
        // EN: Use electronegativity values from the data booklet.
        "데이터 부클릿의 전기 음성도 값을 이용하세요.",
      ],
      // EN: <p><span class="chem">HCl -> H+ + Cl-</span>. Chlorine (3.2) is more electronegative than hydrogen (2.2), so it attracts the bonding pair more strongly and keeps both electrons, becoming Cl<sup>−</sup>.</p>
      answer: "<p><span class=\"chem\">HCl -> H+ + Cl-</span>. 염소(3.2)는 수소(2.2)보다 전기 음성도가 커서 결합 전자쌍을 더 세게 끌어당기고 전자 두 개를 모두 가져가 Cl<sup>−</sup>이 돼요.</p>",
      markscheme: [
        // EN: Equation <span class="chem">HCl -> H+ + Cl-</span> with both charges.
        "두 전하를 모두 쓴 반응식 <span class=\"chem\">HCl -> H+ + Cl-</span>.",
        // EN: Cl is more electronegative (attracts the bonding pair more), so it takes both electrons.
        "Cl이 전기 음성도가 더 크므로(결합 전자쌍을 더 세게 끌어당김) 전자 두 개를 모두 가져간다.",
      ],
    },

    // ── r3-4-q016 · mcq · exam · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q016": {
      // EN: <p>The C–Cl bond in chloromethane breaks heterolytically. Which pair of species forms?</p>
      stem: "<p>chloromethane의 C–Cl 결합이 불균일하게 끊어져요. 어떤 화학종 쌍이 생길까요?</p>",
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
      solution: "<p>Cl의 전기 음성도가 더 크므로 전자 두 개를 모두 가져가요: <span class=\"chem\">CH3Cl -> CH3+ + Cl-</span>.</p>",
      misconception: {
        // EN (option B): The more electronegative atom takes the pair. Cl (3.2) is more electronegative than C (2.6), so Cl becomes negative.
        "1": "전기 음성도가 더 큰 원자가 전자쌍을 가져가요. Cl(3.2)이 C(2.6)보다 전기 음성도가 커서 Cl이 음전하를 띠어요.",
        // EN (option C): Radicals form in homolytic fission, where each fragment takes one electron.
        "2": "라디칼은 각 조각이 전자를 하나씩 가져가는 균일 결합 끊김에서 생겨요.",
        // EN (option D): Losing an electron is ionization. Fission breaks a bond into two fragments.
        "3": "전자를 잃는 것은 이온화예요. 결합 끊김은 결합을 두 조각으로 나누는 거예요.",
      },
    },

    // ── r3-4-q017 · mcq · exam · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q017": {
      // EN: <p>A student draws curly arrows for the reaction of OH<sup>−</sup> with bromomethane. Where should the arrow that forms the new C–O bond start?</p>
      stem: "<p>한 학생이 OH<sup>−</sup>와 bromomethane의 반응에 굽은 화살표를 그려요. 새 C–O 결합을 만드는 화살표는 어디에서 출발해야 할까요?</p>",
      options: [
        // EN: at a lone pair on the oxygen atom of OH<sup>−</sup>
        "OH<sup>−</sup>의 산소 원자에 있는 비공유 전자쌍",
        // EN: at the carbon atom, pointing to the oxygen
        "탄소 원자, 산소를 향해",
        // EN: at the hydrogen atom of OH<sup>−</sup>
        "OH<sup>−</sup>의 수소 원자",
        // EN: at the bromine atom
        "브로민 원자",
      ],
      // EN: <p>Arrow 1 starts at a lone pair (or the negative charge) on O and ends at the δ+ carbon. Arrow 2 starts at the C–Br bond and ends at Br.</p>
      solution: "<p>화살표 1은 O의 비공유 전자쌍(또는 음전하)에서 출발해 δ+ 탄소에서 끝나요. 화살표 2는 C–Br 결합에서 출발해 Br에서 끝나요.</p>",
      misconception: {
        // EN (option B): Arrows go from the electron-pair donor to the acceptor. The nucleophile (OH<sup>−</sup>) gives the pair, so the arrow points towards the carbon.
        "1": "화살표는 전자쌍 주개에서 받개로 향해요. 친핵체(OH<sup>−</sup>)가 전자쌍을 주므로 화살표는 탄소를 향해요.",
        // EN (option C): The hydrogen of OH<sup>−</sup> has no lone pair. Arrows start where the electrons are.
        "2": "OH<sup>−</sup>의 수소에는 비공유 전자쌍이 없어요. 화살표는 전자가 있는 곳에서 출발해요.",
        // EN (option D): The arrow involving bromine starts at the C–Br bond and points to Br. It does not form the C–O bond.
        "3": "브로민과 관련된 화살표는 C–Br 결합에서 출발해 Br을 가리켜요. 이 화살표는 C–O 결합을 만들지 않아요.",
      },
    },

    // ── r3-4-q018 · order · exam · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q018": {
      // EN: <p>Put these statements in a logical order to describe how hydroxide ions react with chloroethane.</p>
      stem: "<p>수산화 이온이 chloroethane과 반응하는 과정을 설명하도록, 다음 서술을 논리적인 순서로 놓으시오.</p>",
      options: [
        // EN: Cl is more electronegative than C, so the C–Cl bond is polar and the carbon is δ+.
        "Cl의 전기 음성도가 C보다 커서 C–Cl 결합이 극성이고 탄소는 δ+이다.",
        // EN: A lone pair on the O of OH<sup>−</sup> is attracted to the δ+ carbon.
        "OH<sup>−</sup>의 O에 있는 비공유 전자쌍이 δ+ 탄소에 끌린다.",
        // EN: The lone pair forms a new C–O bond, and the C–Cl bond breaks with both electrons going to Cl.
        "비공유 전자쌍이 새 C–O 결합을 만들고, C–Cl 결합이 끊어지며 전자 두 개가 모두 Cl로 간다.",
        // EN: Cl<sup>−</sup> leaves and ethanol is formed.
        "Cl<sup>−</sup>이 떠나고 ethanol이 생긴다.",
      ],
      hints: [
        // EN: Start with why the carbon is attacked at all.
        "탄소가 애초에 왜 공격받는지부터 시작하세요.",
        // EN: The leaving group departs at the end.
        "이탈기는 마지막에 떠나요.",
      ],
      // EN: <p>Polar bond → attraction of the nucleophile → new bond forms as the C–Cl bond breaks heterolytically → chloride leaves and the alcohol is the product.</p>
      solution: "<p>극성 결합 → 친핵체가 끌림 → C–Cl 결합이 불균일하게 끊어지면서 새 결합 형성 → 염화 이온이 떠나고 알코올이 생성물이에요.</p>",
    },

    // ── r3-4-q019 · multi · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q019": {
      // EN: <p>Propene, <span class="chem">CH2=CHCH3</span>, reacts with hydrogen bromide. Select <strong>all</strong> the products that can form.</p>
      stem: "<p>propene, <span class=\"chem\">CH2=CHCH3</span>이 브로민화 수소와 반응해요. 생길 수 있는 생성물을 <strong>모두</strong> 고르시오.</p>",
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
      solution: "<p>propene은 비대칭이라서 H와 Br이 어느 쪽으로든 붙을 수 있어요. 탄소 1번에 H, 탄소 2번에 Br이 붙으면 2-bromopropane이 되고, 반대로 붙으면 1-bromopropane이 돼요. (어느 쪽이 주생성물인지는 HL 추가 내용이에요.)</p>",
      misconception: {
        // EN (option C): A dibromo product needs Br<sub>2</sub>. HBr adds one H and one Br.
        "2": "dibromo 생성물이 되려면 Br<sub>2</sub>가 필요해요. HBr은 H 하나와 Br 하나를 첨가해요.",
        // EN (option D): Propane would need H<sub>2</sub> and a nickel catalyst.
        "3": "propane이 되려면 H<sub>2</sub>와 니켈 촉매가 필요해요.",
      },
    },

    // ── r3-4-q020 · numeric · exam · SL · Reactivity 3.4.5 · 2 marks
    "r3-4-q020": {
      // EN: <p>Calculate the mass, in g, of 1,2-dibromoethane formed when 1.40 g of ethene reacts completely with bromine. (<i>M</i>: <span class="chem">C2H4</span> 28.06 <span class="unit">g mol-1</span>, <span class="chem">C2H4Br2</span> 187.86 <span class="unit">g mol-1</span>)</p>
      stem: "<p>ethene 1.40 g이 브로민과 완전히 반응할 때 생성되는 1,2-dibromoethane의 질량(g)을 계산하시오(calculate). (<i>M</i>: <span class=\"chem\">C2H4</span> 28.06 <span class=\"unit\">g mol-1</span>, <span class=\"chem\">C2H4Br2</span> 187.86 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: Find the amount of ethene in mol.
        "ethene의 양(mol)을 구하세요.",
        // EN: The equation <span class="chem">C2H4 + Br2 -> C2H4Br2</span> is 1 : 1.
        "반응식 <span class=\"chem\">C2H4 + Br2 -> C2H4Br2</span>의 계수비는 1 : 1이에요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(ethene) = 1.40 / 28.06 = 0.049893 mol</div><div class="worked__math"><i>m</i> = 0.049893 × 187.86 = <b>9.37 g</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(ethene) = 1.40 / 28.06 = 0.049893 mol</div><div class=\"worked__math\"><i>m</i> = 0.049893 × 187.86 = <b>9.37 g</b></div>",
    },

    // ── r3-4-q021 · numeric · exam · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q021": {
      // EN: <p>Calculate the maximum mass, in g, of ethanol that can be made from 5.45 g of bromoethane with excess aqueous hydroxide ions. (<i>M</i>: <span class="chem">C2H5Br</span> 108.97 <span class="unit">g mol-1</span>, <span class="chem">C2H6O</span> 46.08 <span class="unit">g mol-1</span>)</p>
      stem: "<p>과량의 수산화 이온 수용액이 있을 때, bromoethane 5.45 g으로 만들 수 있는 ethanol의 최대 질량(g)을 계산하시오(calculate). (<i>M</i>: <span class=\"chem\">C2H5Br</span> 108.97 <span class=\"unit\">g mol-1</span>, <span class=\"chem\">C2H6O</span> 46.08 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: Find the amount of bromoethane.
        "bromoethane의 양(mol)을 구하세요.",
        // EN: One mole of bromoethane gives one mole of ethanol.
        "bromoethane 1 mol에서 ethanol 1 mol이 생겨요.",
      ],
      // EN: <div class="worked__math"><i>n</i> = 5.45 / 108.97 = 0.050014 mol</div><div class="worked__math"><i>m</i> = 0.050014 × 46.08 = <b>2.30 g</b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 5.45 / 108.97 = 0.050014 mol</div><div class=\"worked__math\"><i>m</i> = 0.050014 × 46.08 = <b>2.30 g</b></div>",
    },

    // ── r3-4-q022 · mcq · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q022": {
      // EN: <p>What is formed when but-2-ene reacts with hydrogen chloride?</p>
      stem: "<p>but-2-ene이 염화 수소와 반응하면 무엇이 생길까요?</p>",
      options: [
        // EN: 1-chlorobutane only
        "1-chlorobutane만",
        // EN: a mixture of 1-chlorobutane and 2-chlorobutane
        "1-chlorobutane과 2-chlorobutane의 혼합물",
        // EN: 2-chlorobutane only
        "2-chlorobutane만",
        // EN: 2,3-dichlorobutane
        "2,3-dichlorobutane",
      ],
      // EN: <p><span class="chem">CH3CH=CHCH3 + HCl -> CH3CHClCH2CH3</span>. Because the molecule is symmetrical, there is only one product, 2-chlorobutane.</p>
      solution: "<p><span class=\"chem\">CH3CH=CHCH3 + HCl -> CH3CHClCH2CH3</span>. 분자가 대칭이라서 생성물은 2-chlorobutane 하나뿐이에요.</p>",
      misconception: {
        // EN (option A): The new atoms add to the two carbons of the double bond, carbons 2 and 3. Carbon 1 is not involved.
        "0": "새 원자는 이중 결합의 두 탄소인 탄소 2번과 3번에 붙어요. 탄소 1번은 관여하지 않아요.",
        // EN (option B): But-2-ene is symmetrical, so adding H and Cl either way round gives the same compound.
        "1": "but-2-ene은 대칭이라서 H와 Cl이 어느 쪽으로 붙어도 같은 화합물이 돼요.",
        // EN (option D): A dichloro product needs Cl<sub>2</sub>. HCl adds one H and one Cl.
        "3": "dichloro 생성물이 되려면 Cl<sub>2</sub>가 필요해요. HCl은 H 하나와 Cl 하나를 첨가해요.",
      },
    },

    // ── r3-4-q023 · mcq · exam · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q023": {
      // EN: <p>Bromine is non-polar, yet Br<sub>2</sub> acts as an electrophile towards ethene. Which statement explains this?</p>
      stem: "<p>브로민은 무극성인데도 Br<sub>2</sub>가 ethene에 대해 친전자체로 작용해요. 이를 설명하는 것은 어느 것일까요?</p>",
      options: [
        // EN: Br<sub>2</sub> splits into Br• radicals, which accept electrons.
        "Br<sub>2</sub>가 Br• 라디칼로 나뉘고, 이 라디칼이 전자를 받는다.",
        // EN: The electron-rich C=C bond repels the electrons of Br–Br, so the nearer Br atom becomes δ+ and can accept a pair.
        "전자가 풍부한 C=C 결합이 Br–Br의 전자를 밀어내어 가까운 Br 원자가 δ+가 되고, 전자쌍을 받을 수 있다.",
        // EN: Bromine has lone pairs, which it donates to the carbon atoms.
        "브로민에는 비공유 전자쌍이 있고, 이를 탄소 원자에 내준다.",
        // EN: Ethene donates a proton to bromine.
        "ethene이 브로민에 양성자를 내준다.",
      ],
      // EN: <p>As Br<sub>2</sub> approaches the double bond, the high electron density repels the Br–Br bonding pair. The molecule becomes polarized, Br<sup>δ+</sup>–Br<sup>δ−</sup>, and the δ+ end accepts a pair from the C=C bond.</p>
      solution: "<p>Br<sub>2</sub>가 이중 결합에 다가오면 높은 전자 밀도가 Br–Br 결합 전자쌍을 밀어내요. 분자가 분극되어 Br<sup>δ+</sup>–Br<sup>δ−</sup>가 되고, δ+ 쪽이 C=C 결합에서 전자쌍을 받아요.</p>",
      misconception: {
        // EN (option A): Radicals need UV light and they do not accept pairs. Addition of bromine happens in the dark.
        "0": "라디칼에는 자외선이 필요하고, 라디칼은 전자쌍을 받지 않아요. 브로민 첨가는 어두운 곳에서도 일어나요.",
        // EN (option C): Donating lone pairs is what a nucleophile does. The electrophile accepts a pair.
        "2": "비공유 전자쌍을 내주는 것은 친핵체가 하는 일이에요. 친전자체는 전자쌍을 받아요.",
        // EN (option D): Ethene is not acting as an acid here. The C=C electrons are what react.
        "3": "여기서 ethene은 산으로 작용하지 않아요. 반응하는 것은 C=C의 전자예요.",
      },
    },

    // ── r3-4-q024 · short · exam · SL · Reactivity 3.4.5 · 3 marks
    "r3-4-q024": {
      // EN: <p>Write equations for the reactions of ethene with (a) hydrogen, (b) hydrogen bromide and (c) steam. State a condition for (a) and for (c).</p>
      stem: "<p>ethene이 (a) 수소, (b) 브로민화 수소, (c) 수증기와 반응하는 반응식을 쓰시오(write). (a)와 (c)의 조건을 한 가지씩 쓰시오(state).</p>",
      hints: [
        // EN: Each reagent adds one atom or group to each carbon of the double bond.
        "각 시약은 이중 결합의 각 탄소에 원자나 원자단을 하나씩 첨가해요.",
      ],
      // EN: <p>(a) <span class="chem">CH2=CH2 + H2 -> CH3CH3</span>, nickel catalyst (about 150 °C).</p><p>(b) <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span></p><p>(c) <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, steam with an acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>), high temperature and pressure.</p>
      answer: "<p>(a) <span class=\"chem\">CH2=CH2 + H2 -> CH3CH3</span>, 니켈 촉매(약 150 °C).</p><p>(b) <span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span></p><p>(c) <span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>, 산 촉매(H<sub>3</sub>PO<sub>4</sub> 또는 H<sub>2</sub>SO<sub>4</sub>)를 쓴 수증기, 높은 온도와 압력.</p>",
      markscheme: [
        // EN: (a) correct equation and nickel (Ni) catalyst / heat.
        "(a) 알맞은 반응식과 니켈(Ni) 촉매 / 가열.",
        // EN: (b) correct equation giving bromoethane.
        "(b) bromoethane이 되는 알맞은 반응식.",
        // EN: (c) correct equation giving ethanol, and steam / acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>).
        "(c) ethanol이 되는 알맞은 반응식, 그리고 수증기 / 산 촉매(H<sub>3</sub>PO<sub>4</sub> 또는 H<sub>2</sub>SO<sub>4</sub>).",
      ],
    },

    // ── r3-4-q025 · mcq · exam · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q025": {
      // EN: <p>Consider the reaction <span class="chem">CH3Br + NH3 -> CH3NH2 + HBr</span>. Which row identifies the nucleophile and the electrophile?</p>
      stem: "<p>반응 <span class=\"chem\">CH3Br + NH3 -> CH3NH2 + HBr</span>을 생각해 보세요. 친핵체와 친전자체를 바르게 짝지은 행은 어느 것일까요?</p>",
      options: [
        // EN: nucleophile: CH<sub>3</sub>Br; electrophile: NH<sub>3</sub>
        "친핵체: CH<sub>3</sub>Br, 친전자체: NH<sub>3</sub>",
        // EN: nucleophile: NH<sub>3</sub>; electrophile: CH<sub>3</sub>Br
        "친핵체: NH<sub>3</sub>, 친전자체: CH<sub>3</sub>Br",
        // EN: nucleophile: HBr; electrophile: CH<sub>3</sub>NH<sub>2</sub>
        "친핵체: HBr, 친전자체: CH<sub>3</sub>NH<sub>2</sub>",
        // EN: nucleophile: NH<sub>3</sub>; electrophile: HBr
        "친핵체: NH<sub>3</sub>, 친전자체: HBr",
      ],
      // EN: <p>The N lone pair of ammonia forms a new bond to the δ+ carbon of bromomethane. NH<sub>3</sub> donates (nucleophile); CH<sub>3</sub>Br accepts (electrophile); Br leaves.</p>
      solution: "<p>암모니아의 N 비공유 전자쌍이 bromomethane의 δ+ 탄소와 새 결합을 만들어요. NH<sub>3</sub>는 주고(친핵체), CH<sub>3</sub>Br는 받고(친전자체), Br은 떠나요.</p>",
      misconception: {
        // EN (option A): The species with the lone pair is the donor. NH<sub>3</sub> has the lone pair; the δ+ carbon of CH<sub>3</sub>Br accepts it.
        "0": "비공유 전자쌍이 있는 쪽이 주개예요. NH<sub>3</sub>에 비공유 전자쌍이 있고, CH<sub>3</sub>Br의 δ+ 탄소가 그것을 받아요.",
        // EN (option C): Nucleophile and electrophile are reactants. HBr and CH<sub>3</sub>NH<sub>2</sub> are products.
        "2": "친핵체와 친전자체는 반응물이에요. HBr과 CH<sub>3</sub>NH<sub>2</sub>는 생성물이에요.",
        // EN (option D): HBr is a product here. The electrophile is the reactant that accepts the pair: the δ+ C of CH<sub>3</sub>Br.
        "3": "여기서 HBr은 생성물이에요. 친전자체는 전자쌍을 받는 반응물, 즉 CH<sub>3</sub>Br의 δ+ C예요.",
      },
    },

    // ── r3-4-q026 · mcq · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q026": {
      // EN: <p>Which test distinguishes hex-1-ene from hexane?</p>
      stem: "<p>hex-1-ene과 hexane을 구별하는 검사는 어느 것일까요?</p>",
      options: [
        // EN: Add water: only hexane dissolves.
        "물을 넣는다: hexane만 녹는다.",
        // EN: Add bromine water in the dark: only hex-1-ene decolourizes it.
        "어두운 곳에서 브로민수를 넣는다: hex-1-ene만 색을 없앤다.",
        // EN: Add aqueous sodium hydroxide: only hex-1-ene reacts.
        "수산화 나트륨 수용액을 넣는다: hex-1-ene만 반응한다.",
        // EN: Burn them: only hexane gives carbon dioxide.
        "태운다: hexane만 이산화 탄소를 만든다.",
      ],
      // EN: <p>Hex-1-ene has a C=C bond, so bromine adds to it and the orange colour disappears. Hexane does not react in the dark, so the colour stays.</p>
      solution: "<p>hex-1-ene에는 C=C 결합이 있어서 브로민이 첨가되고 주황색이 사라져요. hexane은 어두운 곳에서 반응하지 않으므로 색이 그대로예요.</p>",
      misconception: {
        // EN (option A): Both are non-polar hydrocarbons and neither dissolves in water.
        "0": "둘 다 무극성 탄화수소여서 물에 녹지 않아요.",
        // EN (option C): Hydroxide ions are nucleophiles. They attack δ+ carbons, which neither compound has.
        "2": "수산화 이온은 친핵체예요. δ+ 탄소를 공격하는데, 두 화합물 모두 δ+ 탄소가 없어요.",
        // EN (option D): Both are hydrocarbons, and both burn to give carbon dioxide and water.
        "3": "둘 다 탄화수소이고, 둘 다 타서 이산화 탄소와 물을 만들어요.",
      },
    },

    // ── r3-4-q027 · multi · exam · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q027": {
      // EN: <p>Select <strong>all</strong> the species that can act as electrophiles.</p>
      stem: "<p>친전자체로 작용할 수 있는 화학종을 <strong>모두</strong> 고르시오.</p>",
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
      solution: "<p>H<sup>+</sup>와 NO<sub>2</sub><sup>+</sup>는 양이온이에요. bromoethane에는 친핵체에게서 전자쌍을 받는 δ+ 탄소가 있어요. HBr에는 C=C 결합에서 전자쌍을 받는 δ+ 수소가 있어요.</p>",
      misconception: {
        // EN (option D): Chloride ions have lone pairs and a negative charge: they donate pairs. Nucleophile.
        "3": "염화 이온에는 비공유 전자쌍이 있고 음전하를 띠어서 전자쌍을 내놓아요. 친핵체예요.",
        // EN (option E): Ammonia has a lone pair to donate. Nucleophile.
        "4": "암모니아에는 내줄 비공유 전자쌍이 있어요. 친핵체예요.",
      },
    },

    // ── r3-4-q028 · numeric · challenge · SL · Reactivity 3.4.5 · 2 marks
    "r3-4-q028": {
      // EN: <p>0.700 g of an alkene reacts with exactly 2.00 g of bromine, <span class="chem">Br2</span>. Each alkene molecule has one C=C bond. Calculate the molar mass of the alkene, in <span class="unit">g mol-1</span>. (<i>M</i>(<span class="chem">Br2</span>) = 159.80 <span class="unit">g mol-1</span>)</p>
      stem: "<p>알켄 0.700 g이 브로민, <span class=\"chem\">Br2</span> 2.00 g과 정확히 반응해요. 알켄 분자는 각각 C=C 결합이 하나예요. 이 알켄의 몰 질량(<span class=\"unit\">g mol-1</span>)을 계산하시오(calculate). (<i>M</i>(<span class=\"chem\">Br2</span>) = 159.80 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: One C=C bond reacts with one Br<sub>2</sub>, so the amounts of alkene and bromine are equal.
        "C=C 결합 하나가 Br<sub>2</sub> 하나와 반응하므로 알켄과 브로민의 양(mol)이 같아요.",
        // EN: M = m / n for the alkene.
        "알켄의 M = m / n이에요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Br<sub>2</sub>) = 2.00 / 159.80 = 0.012516 mol = <i>n</i>(alkene)</div><div class="worked__math"><i>M</i> = 0.700 / 0.012516 = <b>55.9 <span class="unit">g mol-1</span></b></div><p>This fits C<sub>4</sub>H<sub>8</sub> (56.12 <span class="unit">g mol-1</span>), a butene.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Br<sub>2</sub>) = 2.00 / 159.80 = 0.012516 mol = <i>n</i>(alkene)</div><div class=\"worked__math\"><i>M</i> = 0.700 / 0.012516 = <b>55.9 <span class=\"unit\">g mol-1</span></b></div><p>이 값은 butene인 C<sub>4</sub>H<sub>8</sub>(56.12 <span class=\"unit\">g mol-1</span>)과 맞아요.</p>",
    },

    // ── r3-4-q029 · numeric · challenge · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q029": {
      // EN: <p>3.00 g of 1-bromobutane is heated with excess aqueous sodium hydroxide, and 1.12 g of butan-1-ol is collected. Calculate the percentage yield. (<i>M</i>: <span class="chem">C4H9Br</span> 137.03 <span class="unit">g mol-1</span>, <span class="chem">C4H10O</span> 74.14 <span class="unit">g mol-1</span>)</p>
      stem: "<p>1-bromobutane 3.00 g을 과량의 수산화 나트륨 수용액과 함께 가열했더니 butan-1-ol 1.12 g이 얻어졌어요. 수득률(%)을 계산하시오(calculate). (<i>M</i>: <span class=\"chem\">C4H9Br</span> 137.03 <span class=\"unit\">g mol-1</span>, <span class=\"chem\">C4H10O</span> 74.14 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: First find the theoretical mass of butan-1-ol from 3.00 g of 1-bromobutane (1 : 1).
        "먼저 1-bromobutane 3.00 g에서 얻을 수 있는 butan-1-ol의 이론적 질량을 구하세요(1 : 1).",
        // EN: Percentage yield = actual mass / theoretical mass × 100.
        "수득률(%) = 실제 질량 / 이론적 질량 × 100.",
      ],
      // EN: <div class="worked__math"><i>n</i> = 3.00 / 137.03 = 0.021893 mol</div><div class="worked__math">theoretical mass = 0.021893 × 74.14 = 1.6231 g</div><div class="worked__math">yield = 1.12 / 1.6231 × 100 = <b>69.0 %</b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 3.00 / 137.03 = 0.021893 mol</div><div class=\"worked__math\">이론적 질량 = 0.021893 × 74.14 = 1.6231 g</div><div class=\"worked__math\">수득률 = 1.12 / 1.6231 × 100 = <b>69.0 %</b></div>",
    },

    // ── r3-4-q030 · mcq · challenge · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q030": {
      // EN: <p>An alkene X has four carbon atoms in a straight chain. X reacts with HBr to give only one product, and with Br<sub>2</sub> to give 2,3-dibromobutane. What is X?</p>
      stem: "<p>알켄 X는 탄소 원자 네 개가 곧은 사슬로 이어져 있어요. X는 HBr과 반응해 생성물이 하나만 생기고, Br<sub>2</sub>와 반응하면 2,3-dibromobutane이 생겨요. X는 무엇일까요?</p>",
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
      solution: "<p>2,3-dibromobutane은 탄소 2번과 3번에 Br이 있으므로 이중 결합은 C2와 C3 사이에 있었어요. 따라서 but-2-ene이에요. 대칭이라서 HBr과 반응해도 생성물이 하나뿐(2-bromobutane)이에요.</p>",
      misconception: {
        // EN (option A): But-1-ene would give 1,2-dibromobutane, and two possible products with HBr.
        "0": "but-1-ene은 1,2-dibromobutane이 되고, HBr과는 생성물이 두 가지 가능해요.",
        // EN (option C): Butane is an alkane. It has no C=C bond for bromine or HBr to add across.
        "2": "butane은 알케인이에요. 브로민이나 HBr이 첨가될 C=C 결합이 없어요.",
        // EN (option D): With two C=C bonds, enough bromine would add four Br atoms, not two.
        "3": "C=C 결합이 두 개이면 브로민이 충분할 때 Br 원자가 두 개가 아니라 네 개 첨가돼요.",
      },
    },

    // ── r3-4-q031 · multi · challenge · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q031": {
      // EN: <p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with aqueous hydroxide ions. Select <strong>all</strong> the correct statements.</p>
      stem: "<p>2-bromo-2-methylpropane, <span class=\"chem\">(CH3)3CBr</span>이 수산화 이온 수용액과 반응해요. 옳은 설명을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: The organic product is 2-methylpropan-2-ol.
        "유기 생성물은 2-methylpropan-2-ol이다.",
        // EN: Bromide ion is the leaving group.
        "브로민화 이온이 이탈기이다.",
        // EN: The C–Br bond breaks heterolytically.
        "C–Br 결합이 불균일하게 끊어진다.",
        // EN: OH<sup>−</sup> acts as an electrophile.
        "OH<sup>−</sup>가 친전자체로 작용한다.",
        // EN: The product is a primary alcohol.
        "생성물은 1차 알코올이다.",
      ],
      // EN: <p><span class="chem">(CH3)3CBr + OH- -> (CH3)3COH + Br-</span>. Br takes both electrons of the C–Br bond and leaves as Br<sup>−</sup>. The product, 2-methylpropan-2-ol, is a tertiary alcohol. (How the steps happen for a tertiary halogenoalkane is Additional HL.)</p>
      solution: "<p><span class=\"chem\">(CH3)3CBr + OH- -> (CH3)3COH + Br-</span>. Br이 C–Br 결합의 전자 두 개를 모두 가져가 Br<sup>−</sup>로 떠나요. 생성물 2-methylpropan-2-ol은 3차 알코올이에요. (3차 할로젠화 알케인에서 단계가 어떻게 일어나는지는 HL 추가 내용이에요.)</p>",
      misconception: {
        // EN (option D): OH<sup>−</sup> donates a lone pair: it is the nucleophile.
        "3": "OH<sup>−</sup>는 비공유 전자쌍을 내놓아요. 친핵체예요.",
        // EN (option E): The carbon bearing the OH is bonded to three other carbon atoms, so the alcohol is tertiary.
        "4": "OH가 붙은 탄소는 다른 탄소 원자 세 개와 결합해 있으므로 이 알코올은 3차예요.",
      },
    },

    // ── r3-4-q032 · short · challenge · SL · Reactivity 3.4.5 · 3 marks
    "r3-4-q032": {
      // EN: <p>Ethanol can be made from ethene in one step or in two steps. Write an equation for each step of both routes, and state the type of reaction in each step.</p>
      stem: "<p>ethene으로 ethanol을 한 단계 또는 두 단계로 만들 수 있어요. 두 경로의 각 단계에 대한 반응식을 쓰고(write), 각 단계의 반응 유형을 쓰시오(state).</p>",
      hints: [
        // EN: One route adds water directly.
        "한 경로는 물을 곧바로 첨가해요.",
        // EN: The other route makes a halogenoalkane first.
        "다른 경로는 먼저 할로젠화 알케인을 만들어요.",
      ],
      // EN: <p>One step: <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span> (steam, acid catalyst): electrophilic addition.</p><p>Two steps: <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span>: electrophilic addition; then <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span> (warm aqueous NaOH): nucleophilic substitution.</p>
      answer: "<p>한 단계: <span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span> (수증기, 산 촉매): 친전자 첨가 반응.</p><p>두 단계: <span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span>: 친전자 첨가 반응. 이어서 <span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span> (따뜻한 NaOH 수용액): 친핵 치환 반응.</p>",
      markscheme: [
        // EN: <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, electrophilic addition (hydration).
        "<span class=\"chem\">CH2=CH2 + H2O -> CH3CH2OH</span>, 친전자 첨가 반응(수화).",
        // EN: <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span> (or HCl / HI), electrophilic addition.
        "<span class=\"chem\">CH2=CH2 + HBr -> CH3CH2Br</span> (또는 HCl / HI), 친전자 첨가 반응.",
        // EN: <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>, nucleophilic substitution.
        "<span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>, 친핵 치환 반응.",
      ],
    },

    // ── r3-4-q033 · mcq · challenge · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q033": {
      // EN: <p>Bromoethane reacts much faster with hydroxide ions than with water, although both are nucleophiles. Which explanation is best?</p>
      stem: "<p>bromoethane은 물보다 수산화 이온과 훨씬 빨리 반응해요. 둘 다 친핵체인데도 그래요. 가장 알맞은 설명은 어느 것일까요?</p>",
      options: [
        // EN: Water has no lone pairs on its oxygen atom.
        "물은 산소 원자에 비공유 전자쌍이 없다.",
        // EN: OH<sup>−</sup> is an electrophile and water is a nucleophile.
        "OH<sup>−</sup>는 친전자체이고 물은 친핵체이다.",
        // EN: Water reacts by radical substitution, which is slower.
        "물은 더 느린 라디칼 치환 반응으로 반응한다.",
        // EN: OH<sup>−</sup> is negatively charged, so it is more strongly attracted to the δ+ carbon.
        "OH<sup>−</sup>는 음전하를 띠므로 δ+ 탄소에 더 강하게 끌린다.",
      ],
      // EN: <p>Both donate an O lone pair to the δ+ carbon. The full negative charge of OH<sup>−</sup> makes it more strongly attracted to that carbon than a neutral water molecule, so it reacts faster.</p>
      solution: "<p>둘 다 O의 비공유 전자쌍을 δ+ 탄소에 내줘요. OH<sup>−</sup>는 완전한 음전하가 있어서 중성인 물 분자보다 그 탄소에 더 강하게 끌리므로 더 빨리 반응해요.</p>",
      misconception: {
        // EN (option A): The oxygen in water has two lone pairs. That is why water can be a nucleophile at all.
        "0": "물의 산소에는 비공유 전자쌍이 두 개 있어요. 그래서 물이 친핵체가 될 수 있는 거예요.",
        // EN (option B): Both donate a lone pair to carbon, so both act as nucleophiles here.
        "1": "둘 다 탄소에 비공유 전자쌍을 내주므로 여기서 둘 다 친핵체로 작용해요.",
        // EN (option C): Radical substitution needs radicals, made by UV light. Water reacts by nucleophilic substitution.
        "2": "라디칼 치환에는 자외선으로 만든 라디칼이 필요해요. 물은 친핵 치환 반응으로 반응해요.",
      },
    },

    // ── r3-4-q034 · order · challenge · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q034": {
      // EN: <p>Put these steps in order to make propan-2-ol from propane in the laboratory. (Assume the right isomer can be separated at each stage.)</p>
      stem: "<p>실험실에서 propane으로 propan-2-ol을 만드는 단계를 순서대로 놓으시오. (각 단계에서 알맞은 이성질체를 분리할 수 있다고 가정하세요.)</p>",
      options: [
        // EN: React propane with bromine in UV light (radical substitution).
        "propane을 자외선 아래에서 브로민과 반응시킨다(라디칼 치환).",
        // EN: Separate 2-bromopropane from the mixture of products.
        "생성물 혼합물에서 2-bromopropane을 분리한다.",
        // EN: Warm 2-bromopropane with aqueous sodium hydroxide (nucleophilic substitution).
        "2-bromopropane을 수산화 나트륨 수용액과 함께 가열한다(친핵 치환).",
        // EN: Distil off propan-2-ol from the reaction mixture.
        "반응 혼합물에서 propan-2-ol을 증류해 낸다.",
      ],
      hints: [
        // EN: An alkane only reacts by radical substitution.
        "알케인은 라디칼 치환으로만 반응해요.",
        // EN: Radical substitution gives a mixture, so a separation is needed before the next step.
        "라디칼 치환은 혼합물을 만들므로 다음 단계 전에 분리가 필요해요.",
      ],
      // EN: <p>Propane is an alkane, so the first step must be radical substitution (Reactivity 3.3). That gives a mixture, so 2-bromopropane is separated. Hydroxide then substitutes the Br, and the alcohol is distilled off.</p>
      solution: "<p>propane은 알케인이므로 첫 단계는 라디칼 치환이어야 해요(Reactivity 3.3). 혼합물이 생기므로 2-bromopropane을 분리해요. 그다음 수산화 이온이 Br을 치환하고, 알코올을 증류해 내요.</p>",
    },

  }
});
