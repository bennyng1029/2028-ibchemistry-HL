/* r3-4h — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r3-4h', {
  questions: {

    // ── r3-4h-q001 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q001": {
      // EN: <p>Which statement defines a Lewis acid?</p>
      stem: "<p>루이스 산을 정의한 것은 어느 것인가요?</p>",
      options: [
        // EN: A proton donor
        "양성자 주개",
        // EN: An electron-pair donor
        "전자쌍 주개",
        // EN: A species that loses electrons
        "전자를 잃는 화학종",
        // EN: An electron-pair acceptor
        "전자쌍 받개",
      ],
      hints: [
        // EN: The Lewis theory is about electron pairs.
        "루이스 이론은 전자쌍에 관한 이론이에요.",
        // EN: The acid is the partner that receives the pair.
        "산은 전자쌍을 받는 쪽이에요.",
      ],
      // EN: <p>A Lewis acid is an <strong>electron-pair acceptor</strong>. A Lewis base is an electron-pair donor.</p>
      solution: "<p>루이스 산은 <strong>전자쌍 받개</strong>예요. 루이스 염기는 전자쌍 주개예요.</p>",
      misconception: {
        // EN (option A): That is the Brønsted–Lowry definition of an acid. The Lewis theory is about electron pairs, not protons.
        "0": "그것은 산에 대한 브뢴스테드-로리의 정의예요. 루이스 이론은 양성자가 아니라 전자쌍에 관한 이론이에요.",
        // EN (option B): An electron-pair donor is a Lewis <em>base</em>. The acid is the species that takes the pair.
        "1": "전자쌍 주개는 루이스 <em>염기</em>예요. 산은 전자쌍을 받는 화학종이에요.",
        // EN (option C): Losing electrons is oxidation (Reactivity 3.2). In a Lewis reaction no electrons are transferred completely; a pair becomes shared.
        "2": "전자를 잃는 것은 산화예요(Reactivity 3.2). 루이스 반응에서는 전자가 완전히 이동하지 않고, 전자쌍이 공유돼요.",
      },
    },

    // ── r3-4h-q002 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q002": {
      // EN: <p>Which species can act as a Lewis base?</p>
      stem: "<p>루이스 염기로 작용할 수 있는 화학종은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">BF<sub>3</sub><span></span></span>
        "<span class=\"chem\">BF<sub>3</sub><span></span></span>",
        // EN: <span class="chem">CH<sub>4</sub><span></span></span>
        "<span class=\"chem\">CH<sub>4</sub><span></span></span>",
        // EN: <span class="chem">Fe<sup>3+</sup><span></span></span>
        "<span class=\"chem\">Fe<sup>3+</sup><span></span></span>",
        // EN: <span class="chem">NH<sub>3</sub><span></span></span>
        "<span class=\"chem\">NH<sub>3</sub><span></span></span>",
      ],
      hints: [
        // EN: A Lewis base must have a pair of electrons it can give away.
        "루이스 염기에는 내어 줄 수 있는 전자쌍이 있어야 해요.",
        // EN: Look for a lone pair.
        "비공유 전자쌍을 찾아보세요.",
      ],
      // EN: <p><span class="chem">NH<sub>3</sub><span></span></span> has a lone pair on N, which it can donate. It is a Lewis base. <span class="chem">BF<sub>3</sub><span></span></span> and <span class="chem">Fe<sup>3+</sup><span></span></span> are Lewis acids; <span class="chem">CH<sub>4</sub><span></span></span> is neither.</p>
      solution: "<p><span class=\"chem\">NH<sub>3</sub><span></span></span>에는 N에 비공유 전자쌍이 있어서 줄 수 있어요. 루이스 염기예요. <span class=\"chem\">BF<sub>3</sub><span></span></span>와 <span class=\"chem\">Fe<sup>3+</sup><span></span></span>은 루이스 산이고, <span class=\"chem\">CH<sub>4</sub><span></span></span>는 둘 다 아니에요.</p>",
      misconception: {
        // EN (option A): B in <span class="chem">BF<sub>3</sub><span></span></span> has only six outer electrons and no lone pair. It accepts a pair, so it is a Lewis acid.
        "0": "<span class=\"chem\">BF<sub>3</sub><span></span></span>의 B는 바깥 전자가 6개뿐이고 비공유 전자쌍이 없어요. 전자쌍을 받으므로 루이스 산이에요.",
        // EN (option B): Every outer electron of C in <span class="chem">CH<sub>4</sub><span></span></span> is in a C–H bond. With no lone pair, methane cannot donate a pair.
        "1": "<span class=\"chem\">CH<sub>4</sub><span></span></span>에서 C의 바깥 전자는 모두 C–H 결합에 들어 있어요. 비공유 전자쌍이 없으므로 메테인은 전자쌍을 줄 수 없어요.",
        // EN (option C): A positive metal ion accepts electron pairs from ligands. It is a Lewis acid.
        "2": "양전하를 띤 금속 이온은 리간드의 전자쌍을 받아요. 루이스 산이에요.",
      },
    },

    // ── r3-4h-q003 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q003": {
      // EN: <p>Boron trifluoride reacts with fluoride ions: <span class="chem">BF3 + F- -> BF4-</span>. Which species is the Lewis acid?</p>
      stem: "<p>삼플루오린화 붕소가 플루오린화 이온과 반응해요: <span class=\"chem\">BF3 + F- -> BF4-</span>. 루이스 산은 어느 화학종인가요?</p>",
      options: [
        // EN: <span class="chem">BF<sub>3</sub><span></span></span>
        "<span class=\"chem\">BF<sub>3</sub><span></span></span>",
        // EN: <span class="chem">F<sup>−</sup><span></span></span>
        "<span class=\"chem\">F<sup>−</sup><span></span></span>",
        // EN: <span class="chem">BF<sub>4</sub><sup>−</sup><span></span></span>
        "<span class=\"chem\">BF<sub>4</sub><sup>−</sup><span></span></span>",
        // EN: Neither reactant, because no proton is transferred
        "양성자가 이동하지 않으므로 어느 반응물도 아니에요",
      ],
      hints: [
        // EN: Which reactant has an incomplete octet?
        "어느 반응물의 옥텟이 불완전한가요?",
        // EN: The acid accepts the pair of electrons.
        "산은 전자쌍을 받아요.",
      ],
      // EN: <p>B in <span class="chem">BF<sub>3</sub><span></span></span> has only six outer electrons. It accepts a lone pair from <span class="chem">F<sup>−</sup><span></span></span>, forming a coordination bond. So <span class="chem">BF<sub>3</sub><span></span></span> is the Lewis acid and <span class="chem">F<sup>−</sup><span></span></span> is the Lewis base.</p>
      solution: "<p><span class=\"chem\">BF<sub>3</sub><span></span></span>의 B는 바깥 전자가 6개뿐이에요. <span class=\"chem\">F<sup>−</sup><span></span></span>의 비공유 전자쌍을 받아 배위 결합을 만들어요. 그래서 <span class=\"chem\">BF<sub>3</sub><span></span></span>는 루이스 산이고 <span class=\"chem\">F<sup>−</sup><span></span></span>는 루이스 염기예요.</p>",
      misconception: {
        // EN (option B): <span class="chem">F<sup>−</sup><span></span></span> has four lone pairs and donates one of them. It is the Lewis base.
        "1": "<span class=\"chem\">F<sup>−</sup><span></span></span>에는 비공유 전자쌍이 4개 있고 그중 하나를 줘요. 루이스 염기예요.",
        // EN (option C): <span class="chem">BF<sub>4</sub><sup>−</sup><span></span></span> is the product. Acid and base are the reactants that accept and donate the pair.
        "2": "<span class=\"chem\">BF<sub>4</sub><sup>−</sup><span></span></span>는 생성물이에요. 산과 염기는 전자쌍을 받고 주는 반응물이에요.",
        // EN (option D): The Lewis theory does not need a proton. Any electron-pair acceptor is a Lewis acid.
        "3": "루이스 이론에는 양성자가 필요하지 않아요. 전자쌍을 받는 화학종은 모두 루이스 산이에요.",
      },
    },

    // ── r3-4h-q004 · multi · exam · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q004": {
      // EN: <p>Which of these are Lewis acid–base reactions? Select <strong>all</strong> that apply.</p>
      stem: "<p>다음 중 루이스 산-염기 반응은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: <span class="chem">NH3 + H+ -> NH4+</span>
        "<span class=\"chem\">NH3 + H+ -> NH4+</span>",
        // EN: <span class="chem">Cu^2+ + 4Cl- -> [CuCl4]^2-</span>
        "<span class=\"chem\">Cu^2+ + 4Cl- -> [CuCl4]^2-</span>",
        // EN: <span class="chem">2Na + Cl2 -> 2NaCl</span>
        "<span class=\"chem\">2Na + Cl2 -> 2NaCl</span>",
        // EN: <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>
        "<span class=\"chem\">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>",
        // EN: <span class="chem">CH4 + Cl2 -> CH3Cl + HCl</span> (in UV light)
        "<span class=\"chem\">CH4 + Cl2 -> CH3Cl + HCl</span> (자외선 아래)",
      ],
      hints: [
        // EN: In a Lewis acid–base reaction a lone pair is donated to form a new bond.
        "루이스 산-염기 반응에서는 비공유 전자쌍이 제공되어 새 결합이 만들어져요.",
        // EN: A nucleophile is a Lewis base and the carbon it attacks is a Lewis acid.
        "친핵체는 루이스 염기이고, 친핵체가 공격하는 탄소는 루이스 산이에요.",
      ],
      // EN: <ul><li><span class="chem">NH<sub>3</sub><span></span></span> donates its lone pair to <span class="chem">H<sup>+</sup><span></span></span>: yes.</li><li>Each <span class="chem">Cl<sup>−</sup><span></span></span> ligand donates a pair to <span class="chem">Cu<sup>2+</sup><span></span></span>: yes.</li><li>Sodium and chlorine: electron transfer (redox): no.</li><li><span class="chem">OH<sup>−</sup><span></span></span> (nucleophile, Lewis base) donates a pair to the δ+ carbon (electrophile, Lewis acid): yes.</li><li>Methane and chlorine: radicals: no.</li></ul>
      solution: "<ul><li><span class=\"chem\">NH<sub>3</sub><span></span></span>이 비공유 전자쌍을 <span class=\"chem\">H<sup>+</sup><span></span></span>에 줘요: 맞아요.</li><li><span class=\"chem\">Cl<sup>−</sup><span></span></span> 리간드마다 전자쌍을 <span class=\"chem\">Cu<sup>2+</sup><span></span></span>에 줘요: 맞아요.</li><li>나트륨과 염소: 전자 이동(산화 환원): 아니에요.</li><li><span class=\"chem\">OH<sup>−</sup><span></span></span>(친핵체, 루이스 염기)가 δ+ 탄소(친전자체, 루이스 산)에 전자쌍을 줘요: 맞아요.</li><li>메테인과 염소: 라디칼: 아니에요.</li></ul>",
      misconception: {
        // EN (option C): Sodium transfers electrons completely to chlorine. This is a redox reaction, not the sharing of a donated pair.
        "2": "나트륨은 염소에 전자를 완전히 넘겨 줘요. 이것은 산화 환원 반응이지, 제공된 전자쌍을 공유하는 반응이 아니에요.",
        // EN (option E): This is radical substitution. Bonds break homolytically and single electrons move, not pairs.
        "4": "이것은 라디칼 치환 반응이에요. 결합이 균등 분해되고, 전자쌍이 아니라 전자 하나씩 이동해요.",
      },
    },

    // ── r3-4h-q005 · short · exam · AHL · Reactivity 3.4.6 · 2 marks
    "r3-4h-q005": {
      // EN: <p>Explain why every Brønsted–Lowry base is also a Lewis base, but not every Lewis acid is a Brønsted–Lowry acid. Give one example of a Lewis acid that is not a Brønsted–Lowry acid.</p>
      stem: "<p>브뢴스테드-로리 염기는 모두 루이스 염기이지만 루이스 산이 모두 브뢴스테드-로리 산은 아닌 까닭을 설명하시오 (explain). 브뢴스테드-로리 산이 아닌 루이스 산의 예를 하나 쓰시오.</p>",
      hints: [
        // EN: How does a base form a bond to H<sup>+</sup>? Where do the bonding electrons come from?
        "염기는 H<sup>+</sup>와 어떻게 결합을 만들까요? 결합 전자는 어디에서 올까요?",
        // EN: Think of an electron-pair acceptor with no hydrogen atoms.
        "수소 원자가 없는 전자쌍 받개를 떠올려 보세요.",
      ],
      // EN: <p>The Lewis theory is wider. Every proton transfer is also an electron-pair donation to H<sup>+</sup>. But many electron-pair acceptors contain no hydrogen at all.</p>
      solution: "<p>루이스 이론이 더 넓어요. 양성자 이동은 모두 H<sup>+</sup>에 전자쌍을 주는 것이기도 해요. 하지만 수소가 전혀 없는 전자쌍 받개도 많아요.</p>",
      // EN: <p>A Brønsted–Lowry base accepts a proton by donating a lone pair to it, so it is an electron-pair donor, a Lewis base. A Lewis acid only has to accept an electron pair; it does not need a proton to donate. For example, <span class="chem">BF<sub>3</sub><span></span></span> (or <span class="chem">AlCl<sub>3</sub><span></span></span>, or a transition element ion such as <span class="chem">Cu<sup>2+</sup><span></span></span>) accepts a pair but has no H<sup>+</sup> to donate.</p>
      answer: "<p>브뢴스테드-로리 염기는 양성자에 비공유 전자쌍을 주어 양성자를 받으므로 전자쌍 주개, 즉 루이스 염기예요. 루이스 산은 전자쌍을 받기만 하면 되고, 내놓을 양성자는 필요 없어요. 예를 들어 <span class=\"chem\">BF<sub>3</sub><span></span></span>(또는 <span class=\"chem\">AlCl<sub>3</sub><span></span></span>, 또는 <span class=\"chem\">Cu<sup>2+</sup><span></span></span> 같은 전이 원소 이온)는 전자쌍을 받지만 내놓을 H<sup>+</sup>가 없어요.</p>",
      markscheme: [
        // EN: To accept a proton, a Brønsted–Lowry base must donate a lone pair (to form the bond to H⁺), so it is an electron-pair donor / Lewis base.
        "양성자를 받으려면 브뢴스테드-로리 염기는 (H⁺와 결합을 만들기 위해) 비공유 전자쌍을 주어야 하므로 전자쌍 주개 / 루이스 염기이다.",
        // EN: A Lewis acid need not contain H / donate a proton; example such as BF₃, AlCl₃ or a transition metal ion.
        "루이스 산은 H를 포함하거나 / 양성자를 내놓을 필요가 없다. 예: BF₃, AlCl₃ 또는 전이 금속 이온.",
      ],
    },

    // ── r3-4h-q006 · mcq · exam · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q006": {
      // EN: <p>In the second step of the addition of HBr to ethene, a bromide ion bonds to a carbocation:</p><p><span class="chem">CH3CH2+ + Br- -> CH3CH2Br</span></p><p>Which row describes the two reactants?</p>
      stem: "<p>에텐에 HBr이 첨가되는 둘째 단계에서 브로민화 이온이 탄소 양이온과 결합해요.</p><p><span class=\"chem\">CH3CH2+ + Br- -> CH3CH2Br</span></p><p>두 반응물을 알맞게 나타낸 것은 어느 줄인가요?</p>",
      options: [
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis acid and electrophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis base and nucleophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: 루이스 산이며 친전자체, <span class=\"chem\">Br<sup>−</sup><span></span></span>: 루이스 염기이며 친핵체",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis base and nucleophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis acid and electrophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: 루이스 염기이며 친핵체, <span class=\"chem\">Br<sup>−</sup><span></span></span>: 루이스 산이며 친전자체",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis acid and nucleophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis base and electrophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: 루이스 산이며 친핵체, <span class=\"chem\">Br<sup>−</sup><span></span></span>: 루이스 염기이며 친전자체",
        // EN: Neither is a Lewis acid or base, because this is an organic reaction
        "유기 반응이므로 둘 다 루이스 산도 염기도 아니에요",
      ],
      hints: [
        // EN: Which reactant has a lone pair to give?
        "어느 반응물에 줄 수 있는 비공유 전자쌍이 있나요?",
        // EN: Nucleophile = electron-pair donor = Lewis base.
        "친핵체 = 전자쌍 주개 = 루이스 염기.",
      ],
      // EN: <p><span class="chem">Br<sup>−</sup><span></span></span> donates a lone pair: it is the nucleophile and the Lewis base. The carbocation accepts the pair: it is the electrophile and the Lewis acid.</p>
      solution: "<p><span class=\"chem\">Br<sup>−</sup><span></span></span>는 비공유 전자쌍을 줘요. 친핵체이자 루이스 염기예요. 탄소 양이온은 그 전자쌍을 받아요. 친전자체이자 루이스 산이에요.</p>",
      misconception: {
        // EN (option B): The carbocation has only three bonds and a positive charge. It cannot give a pair; it accepts one.
        "1": "탄소 양이온에는 결합이 세 개뿐이고 양전하를 띠어요. 전자쌍을 줄 수 없고 받아요.",
        // EN (option C): A nucleophile is an electron-pair donor, so it must be a Lewis base, not a Lewis acid. The labels in this row contradict each other.
        "2": "친핵체는 전자쌍 주개이므로 루이스 산이 아니라 루이스 염기여야 해요. 이 줄의 이름표는 서로 모순돼요.",
        // EN (option D): Lewis theory applies to organic reactions too: nucleophiles are Lewis bases and electrophiles are Lewis acids.
        "3": "루이스 이론은 유기 반응에도 적용돼요. 친핵체는 루이스 염기이고 친전자체는 루이스 산이에요.",
      },
    },

    // ── r3-4h-q007 · mcq · foundation · AHL · Reactivity 3.4.7 · 1 mark
    "r3-4h-q007": {
      // EN: <p>Ammonia reacts with boron trifluoride to form <span class="chem">H3NBF3</span>. Which statement about the new N–B bond is correct?</p>
      stem: "<p>암모니아가 삼플루오린화 붕소와 반응해 <span class=\"chem\">H3NBF3</span>를 만들어요. 새 N–B 결합에 대한 설명으로 옳은 것은 어느 것인가요?</p>",
      options: [
        // EN: Both shared electrons came from the B atom.
        "공유한 두 전자가 모두 B 원자에서 왔어요.",
        // EN: One shared electron came from N and one from B.
        "공유한 전자 하나는 N에서, 하나는 B에서 왔어요.",
        // EN: Electrons were transferred from N to B, so the bond is ionic.
        "전자가 N에서 B로 이동했으므로 이 결합은 이온 결합이에요.",
        // EN: Both shared electrons came from the N atom.
        "공유한 두 전자가 모두 N 원자에서 왔어요.",
      ],
      hints: [
        // EN: Which atom has a lone pair before the reaction?
        "반응하기 전에 어느 원자에 비공유 전자쌍이 있나요?",
      ],
      // EN: <p>N donates its lone pair to B. Both electrons in the N–B bond come from N, so it is a <strong>coordination bond</strong>. NH<sub>3</sub> is the Lewis base and BF<sub>3</sub> the Lewis acid.</p>
      solution: "<p>N이 B에 비공유 전자쌍을 줘요. N–B 결합의 두 전자는 모두 N에서 왔으므로 <strong>배위 결합</strong>이에요. NH<sub>3</sub>는 루이스 염기이고 BF<sub>3</sub>는 루이스 산이에요.</p>",
      misconception: {
        // EN (option A): B in <span class="chem">BF<sub>3</sub><span></span></span> has no lone pair to give. It is the acceptor.
        "0": "<span class=\"chem\">BF<sub>3</sub><span></span></span>의 B에는 줄 비공유 전자쌍이 없어요. B는 받개예요.",
        // EN (option B): That describes an ordinary covalent bond. Here N gives its lone pair, so both electrons come from N.
        "1": "그것은 보통의 공유 결합에 대한 설명이에요. 여기서는 N이 비공유 전자쌍을 주므로 두 전자가 모두 N에서 와요.",
        // EN (option C): The pair is shared between N and B, not transferred. The bond is covalent.
        "2": "전자쌍은 N과 B 사이에서 공유되는 것이지 이동하는 것이 아니에요. 이 결합은 공유 결합이에요.",
      },
    },

    // ── r3-4h-q008 · multi · exam · AHL · Reactivity 3.4.7 · 1 mark
    "r3-4h-q008": {
      // EN: <p>Water reacts with a proton: <span class="chem">H2O + H+ -> H3O+</span>. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>물이 양성자와 반응해요: <span class=\"chem\">H2O + H+ -> H3O+</span>. 옳은 설명은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: A coordination bond forms from a lone pair on O.
        "O의 비공유 전자쌍으로 배위 결합이 만들어져요.",
        // EN: <span class="chem">H<sup>+</sup><span></span></span> acts as a Lewis acid.
        "<span class=\"chem\">H<sup>+</sup><span></span></span>는 루이스 산으로 작용해요.",
        // EN: Water acts as a Lewis acid because it gains a proton.
        "물은 양성자를 얻으므로 루이스 산으로 작용해요.",
        // EN: In <span class="chem">H<sub>3</sub>O<sup>+</sup><span></span></span>, the three O–H bonds are identical once formed.
        "<span class=\"chem\">H<sub>3</sub>O<sup>+</sup><span></span></span>에서 O–H 결합 세 개는 만들어지고 나면 모두 똑같아요.",
        // EN: The reaction is a Lewis acid–base reaction but not a Brønsted–Lowry one.
        "이 반응은 루이스 산-염기 반응이지만 브뢴스테드-로리 반응은 아니에요.",
      ],
      hints: [
        // EN: Who gives the electron pair, and who receives it?
        "전자쌍을 주는 쪽은 누구이고 받는 쪽은 누구인가요?",
        // EN: Can one reaction fit both theories?
        "한 반응이 두 이론에 모두 들어맞을 수 있을까요?",
      ],
      // EN: <p>A lone pair on O is donated to <span class="chem">H<sup>+</sup><span></span></span> (a Lewis acid with an empty orbital), forming a coordination bond. Once formed, it is the same as the other two O–H bonds. The reaction is acid–base in both the Lewis and the Brønsted–Lowry sense.</p>
      solution: "<p>O의 비공유 전자쌍이 <span class=\"chem\">H<sup>+</sup><span></span></span>(빈 오비탈이 있는 루이스 산)에 주어져 배위 결합이 만들어져요. 만들어지고 나면 나머지 두 O–H 결합과 똑같아요. 이 반응은 루이스와 브뢴스테드-로리 두 관점에서 모두 산-염기 반응이에요.</p>",
      misconception: {
        // EN (option C): Water gives the electron pair, so it is the Lewis base. Gaining a proton makes it a Brønsted–Lowry base, which fits.
        "2": "물은 전자쌍을 주므로 루이스 염기예요. 양성자를 얻으면 브뢴스테드-로리 염기가 되고, 이것도 맞아요.",
        // EN (option E): It is both: a proton is transferred to water (Brønsted–Lowry), and that happens by water donating a lone pair (Lewis).
        "4": "둘 다예요. 양성자가 물에 이동하고(브뢴스테드-로리), 그것은 물이 비공유 전자쌍을 주어 일어나요(루이스).",
      },
    },

    // ── r3-4h-q009 · short · challenge · AHL · Reactivity 3.4.7 · 3 marks
    "r3-4h-q009": {
      // EN: <p>Aluminium chloride, <span class="chem">AlCl3</span>, reacts with chloride ions to form <span class="chem">AlCl4-</span>.</p><p>Explain this reaction using Lewis acid–base theory, and deduce the shape of <span class="chem">AlCl4-</span>.</p>
      stem: "<p>염화 알루미늄 <span class=\"chem\">AlCl3</span>이 염화 이온과 반응해 <span class=\"chem\">AlCl4-</span>를 만들어요.</p><p>이 반응을 루이스 산-염기 이론으로 설명하시오 (explain). 그리고 <span class=\"chem\">AlCl4-</span>의 모양을 추론하시오 (deduce).</p>",
      hints: [
        // EN: Count the outer electrons on Al in <span class="chem">AlCl<sub>3</sub><span></span></span>.
        "<span class=\"chem\">AlCl<sub>3</sub><span></span></span>에서 Al의 바깥 전자 수를 세어 보세요.",
        // EN: For the shape, count the electron domains around Al in the product (Structure 2.2).
        "모양은 생성물에서 Al 둘레의 전자 영역을 세어 보세요(Structure 2.2).",
      ],
      // EN: <p>The same pattern as <span class="chem">BF<sub>3</sub><span></span></span> + <span class="chem">NH<sub>3</sub><span></span></span>: an atom with an incomplete octet accepts a donated pair. After the reaction all four Al–Cl bonds are identical.</p>
      solution: "<p><span class=\"chem\">BF<sub>3</sub><span></span></span> + <span class=\"chem\">NH<sub>3</sub><span></span></span>와 같은 유형이에요. 옥텟이 불완전한 원자가 제공된 전자쌍을 받아요. 반응 후에 Al–Cl 결합 네 개는 모두 똑같아요.</p>",
      // EN: <p>In <span class="chem">AlCl<sub>3</sub><span></span></span> the Al atom has only six outer electrons (an incomplete octet), so it can accept an electron pair: it is the Lewis acid. <span class="chem">Cl<sup>−</sup><span></span></span> donates one of its lone pairs: it is the Lewis base. A coordination bond forms from Cl to Al. In <span class="chem">AlCl<sub>4</sub><sup>−</sup><span></span></span> Al has four bonding domains and no lone pairs, so the ion is tetrahedral (109.5°).</p>
      answer: "<p><span class=\"chem\">AlCl<sub>3</sub><span></span></span>에서 Al 원자는 바깥 전자가 6개뿐이어서(옥텟이 불완전) 전자쌍을 받을 수 있어요. 루이스 산이에요. <span class=\"chem\">Cl<sup>−</sup><span></span></span>는 비공유 전자쌍 하나를 줘요. 루이스 염기예요. Cl에서 Al로 배위 결합이 만들어져요. <span class=\"chem\">AlCl<sub>4</sub><sup>−</sup><span></span></span>에서 Al에는 결합 영역이 4개 있고 비공유 전자쌍은 없으므로 이 이온은 정사면체형(109.5°)이에요.</p>",
      markscheme: [
        // EN: Al in AlCl₃ has an incomplete octet / six outer electrons / can accept a pair, so AlCl₃ is the Lewis acid.
        "AlCl₃의 Al은 옥텟이 불완전하다 / 바깥 전자가 6개이다 / 전자쌍을 받을 수 있다. 따라서 AlCl₃는 루이스 산이다.",
        // EN: Cl⁻ donates a lone pair / is the Lewis base, forming a coordination bond.
        "Cl⁻가 비공유 전자쌍을 준다 / 루이스 염기이다. 배위 결합이 만들어진다.",
        // EN: AlCl₄⁻: four electron domains, no lone pairs on Al, so tetrahedral (109.5°).
        "AlCl₄⁻: 전자 영역 4개, Al에 비공유 전자쌍 없음, 따라서 정사면체형(109.5°).",
      ],
    },

    // ── r3-4h-q010 · numeric · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q010": {
      // EN: <p>Six water molecules act as ligands to one <span class="chem">Fe^3+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>물 분자 여섯 개가 <span class=\"chem\">Fe^3+</span> 이온 하나에 리간드로 결합해요. 이 착이온의 전하를 추론하시오 (deduce). 부호를 붙인 수로 쓰세요.</p>",
      hints: [
        // EN: What is the charge of a water molecule?
        "물 분자의 전하는 얼마인가요?",
        // EN: charge = charge on metal ion + sum of ligand charges.
        "전하 = 금속 이온의 전하 + 리간드 전하의 합.",
      ],
      // EN: <div class="worked__math">+3 + 6(0) = <b>+3</b></div><p>The complex ion is [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>. Neutral ligands do not change the charge.</p>
      solution: "<div class=\"worked__math\">+3 + 6(0) = <b>+3</b></div><p>이 착이온은 [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>예요. 중성 리간드는 전하를 바꾸지 않아요.</p>",
    },

    // ── r3-4h-q011 · numeric · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q011": {
      // EN: <p>Four chloride ions act as ligands to one <span class="chem">Cu^2+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>염화 이온 네 개가 <span class=\"chem\">Cu^2+</span> 이온 하나에 리간드로 결합해요. 이 착이온의 전하를 추론하시오 (deduce). 부호를 붙인 수로 쓰세요.</p>",
      hints: [
        // EN: Each chloride ligand has a charge of −1.
        "염화 이온 리간드는 각각 전하가 −1이에요.",
        // EN: +2 + 4(−1) = ?
        "+2 + 4(−1) = ?",
      ],
      // EN: <div class="worked__math">+2 + 4(−1) = <b>−2</b></div><p>The complex ion is [CuCl<sub>4</sub>]<sup>2−</sup>.</p>
      solution: "<div class=\"worked__math\">+2 + 4(−1) = <b>−2</b></div><p>이 착이온은 [CuCl<sub>4</sub>]<sup>2−</sup>예요.</p>",
    },

    // ── r3-4h-q012 · mcq · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q012": {
      // EN: <p>Which statement about the ligands in a complex ion is correct?</p>
      stem: "<p>착이온 속 리간드에 대한 설명으로 옳은 것은 어느 것인가요?</p>",
      options: [
        // EN: Each ligand accepts an electron pair from the metal ion.
        "리간드는 각각 금속 이온에서 전자쌍을 받아요.",
        // EN: Each ligand must be a negative ion.
        "리간드는 반드시 음이온이어야 해요.",
        // EN: Each ligand transfers one electron to the metal ion.
        "리간드는 각각 금속 이온에 전자 하나를 넘겨 줘요.",
        // EN: Each ligand donates an electron pair to the metal ion.
        "리간드는 각각 금속 이온에 전자쌍을 줘요.",
      ],
      hints: [
        // EN: A ligand is a Lewis base.
        "리간드는 루이스 염기예요.",
      ],
      // EN: <p>A ligand donates a lone pair to the transition element ion, forming a coordination bond. Ligands can be neutral or negative.</p>
      solution: "<p>리간드는 전이 원소 이온에 비공유 전자쌍을 주어 배위 결합을 만들어요. 리간드는 중성일 수도, 음이온일 수도 있어요.</p>",
      misconception: {
        // EN (option A): The direction is reversed. The metal ion is the Lewis acid (acceptor); the ligand is the Lewis base (donor).
        "0": "방향이 반대예요. 금속 이온이 루이스 산(받개)이고, 리간드가 루이스 염기(주개)예요.",
        // EN (option B): Neutral molecules with a lone pair, such as <span class="chem">H<sub>2</sub>O<span></span></span> and <span class="chem">NH<sub>3</sub><span></span></span>, are common ligands.
        "1": "<span class=\"chem\">H<sub>2</sub>O<span></span></span>나 <span class=\"chem\">NH<sub>3</sub><span></span></span>처럼 비공유 전자쌍을 가진 중성 분자도 흔한 리간드예요.",
        // EN (option C): No electron is transferred. A whole pair is donated and then shared, forming a coordination bond.
        "2": "전자가 이동하지 않아요. 전자쌍이 통째로 주어진 다음 공유되어 배위 결합이 돼요.",
      },
    },

    // ── r3-4h-q013 · numeric · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q013": {
      // EN: <p>A complex ion contains one iron(II) ion and six cyanide ligands, <span class="chem">CN-</span>. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>한 착이온에 철(II) 이온 하나와 사이안화 이온 리간드 <span class=\"chem\">CN-</span> 여섯 개가 들어 있어요. 이 착이온의 전하를 추론하시오 (deduce). 부호를 붙인 수로 쓰세요.</p>",
      hints: [
        // EN: Iron(II) means the ion is Fe<sup>2+</sup>.
        "철(II)는 이 이온이 Fe<sup>2+</sup>라는 뜻이에요.",
        // EN: +2 + 6(−1) = ?
        "+2 + 6(−1) = ?",
      ],
      // EN: <div class="worked__math">+2 + 6(−1) = <b>−4</b></div><p>The complex ion is [Fe(CN)<sub>6</sub>]<sup>4−</sup>.</p>
      solution: "<div class=\"worked__math\">+2 + 6(−1) = <b>−4</b></div><p>이 착이온은 [Fe(CN)<sub>6</sub>]<sup>4−</sup>예요.</p>",
    },

    // ── r3-4h-q014 · numeric · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q014": {
      // EN: <p>Deduce the oxidation state of chromium in the complex ion <span class="chem">[Cr(NH3)4Cl2]+</span>. Give the number with its sign.</p>
      stem: "<p>착이온 <span class=\"chem\">[Cr(NH3)4Cl2]+</span>에서 크로뮴의 산화수를 추론하시오 (deduce). 부호를 붙인 수로 쓰세요.</p>",
      hints: [
        // EN: Let the oxidation state be x. NH<sub>3</sub> is neutral; each Cl<sup>−</sup> is −1.
        "산화수를 x라고 해요. NH<sub>3</sub>는 중성이고, Cl<sup>−</sup>는 각각 −1이에요.",
        // EN: x + 4(0) + 2(−1) = +1.
        "x + 4(0) + 2(−1) = +1.",
      ],
      // EN: <div class="worked__math">x + 0 + 2(−1) = +1</div><div class="worked__math">x = <b>+3</b></div><p>The complex contains Cr<sup>3+</sup>.</p>
      solution: "<div class=\"worked__math\">x + 0 + 2(−1) = +1</div><div class=\"worked__math\">x = <b>+3</b></div><p>이 착이온에는 Cr<sup>3+</sup>가 들어 있어요.</p>",
    },

    // ── r3-4h-q015 · mcq · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q015": {
      // EN: <p>A complex ion contains one <span class="chem">Co^3+</span> ion, five <span class="chem">NH3</span> ligands and one <span class="chem">Cl-</span> ligand. What is its formula?</p>
      stem: "<p>한 착이온에 <span class=\"chem\">Co^3+</span> 이온 하나, <span class=\"chem\">NH3</span> 리간드 다섯 개, <span class=\"chem\">Cl-</span> 리간드 하나가 들어 있어요. 이 착이온의 화학식은 무엇인가요?</p>",
      options: [
        // EN: <span class="chem">[Co(NH3)5Cl]^3+</span>
        "<span class=\"chem\">[Co(NH3)5Cl]^3+</span>",
        // EN: <span class="chem">[Co(NH3)5Cl]^6+</span>
        "<span class=\"chem\">[Co(NH3)5Cl]^6+</span>",
        // EN: <span class="chem">[Co(NH3)5Cl]^4+</span>
        "<span class=\"chem\">[Co(NH3)5Cl]^4+</span>",
        // EN: <span class="chem">[Co(NH3)5Cl]^2+</span>
        "<span class=\"chem\">[Co(NH3)5Cl]^2+</span>",
      ],
      hints: [
        // EN: Add the charges of all the parts.
        "모든 부분의 전하를 더하세요.",
        // EN: +3 + 5(0) + (−1) = ?
        "+3 + 5(0) + (−1) = ?",
      ],
      // EN: <div class="worked__math">+3 + 5(0) + (−1) = +2</div><p>The formula is [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup>.</p>
      solution: "<div class=\"worked__math\">+3 + 5(0) + (−1) = +2</div><p>화학식은 [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup>예요.</p>",
      misconception: {
        // EN (option A): That is the charge of the metal ion alone. The chloride ligand brings a charge of −1.
        "0": "그것은 금속 이온만의 전하예요. 염화 이온 리간드는 −1의 전하를 가져와요.",
        // EN (option B): The charge is not the number of ligands. Add the charges: +3 + 0 + (−1).
        "1": "전하는 리간드의 개수가 아니에요. 전하를 더하세요: +3 + 0 + (−1).",
        // EN (option C): The chloride charge has been added as +1 instead of −1.
        "2": "염화 이온의 전하를 −1이 아니라 +1로 더했어요.",
      },
    },

    // ── r3-4h-q016 · order · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q016": {
      // EN: <p>Put these complex ions in order of their charge, <strong>most negative first</strong>. The oxidation state of each metal is given.</p>
      stem: "<p>다음 착이온을 전하가 <strong>가장 음수인 것부터</strong> 순서대로 놓으세요. 각 금속의 산화수가 주어져 있어요.</p>",
      options: [
        // EN: iron(II) with six <span class="chem">CN<sup>−</sup><span></span></span> ligands
        "철(II)와 <span class=\"chem\">CN<sup>−</sup><span></span></span> 리간드 여섯 개",
        // EN: copper(II) with four <span class="chem">Cl<sup>−</sup><span></span></span> ligands
        "구리(II)와 <span class=\"chem\">Cl<sup>−</sup><span></span></span> 리간드 네 개",
        // EN: chromium(III) with four <span class="chem">H<sub>2</sub>O<span></span></span> and two <span class="chem">Cl<sup>−</sup><span></span></span> ligands
        "크로뮴(III)과 <span class=\"chem\">H<sub>2</sub>O<span></span></span> 리간드 네 개, <span class=\"chem\">Cl<sup>−</sup><span></span></span> 리간드 두 개",
        // EN: nickel(II) with six <span class="chem">NH<sub>3</sub><span></span></span> ligands
        "니켈(II)과 <span class=\"chem\">NH<sub>3</sub><span></span></span> 리간드 여섯 개",
        // EN: iron(III) with six <span class="chem">H<sub>2</sub>O<span></span></span> ligands
        "철(III)과 <span class=\"chem\">H<sub>2</sub>O<span></span></span> 리간드 여섯 개",
      ],
      hints: [
        // EN: Work out each charge: metal charge + ligand charges.
        "전하를 하나씩 구하세요: 금속의 전하 + 리간드의 전하.",
        // EN: You should get −4, −2, +1, +2 and +3.
        "−4, −2, +1, +2, +3이 나와야 해요.",
      ],
      // EN: <ul><li>[Fe(CN)<sub>6</sub>]<sup>4−</sup>: +2 + 6(−1) = −4</li><li>[CuCl<sub>4</sub>]<sup>2−</sup>: +2 + 4(−1) = −2</li><li>[Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]<sup>+</sup>: +3 + 0 + 2(−1) = +1</li><li>[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup>: +2 + 0 = +2</li><li>[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>: +3 + 0 = +3</li></ul>
      solution: "<ul><li>[Fe(CN)<sub>6</sub>]<sup>4−</sup>: +2 + 6(−1) = −4</li><li>[CuCl<sub>4</sub>]<sup>2−</sup>: +2 + 4(−1) = −2</li><li>[Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]<sup>+</sup>: +3 + 0 + 2(−1) = +1</li><li>[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup>: +2 + 0 = +2</li><li>[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>: +3 + 0 = +3</li></ul>",
    },

    // ── r3-4h-q017 · numeric · challenge · AHL · Reactivity 3.4.8 · 2 marks
    "r3-4h-q017": {
      // EN: <p>The solid <span class="chem">[Co(NH3)6]Cl3</span> dissolves in water. The complex ion stays intact and the chloride ions outside the square brackets are released.</p><p>How many moles of ions are released into solution when 1 mol of the solid dissolves?</p>
      stem: "<p>고체 <span class=\"chem\">[Co(NH3)6]Cl3</span>가 물에 녹아요. 착이온은 그대로 유지되고, 대괄호 밖의 염화 이온은 떨어져 나와요.</p><p>이 고체 1 mol이 녹을 때 용액에 방출되는 이온은 몇 mol인가요?</p>",
      hints: [
        // EN: Three Cl<sup>−</sup> ions balance the charge of one complex ion. What is that charge?
        "Cl<sup>−</sup> 이온 세 개가 착이온 하나의 전하를 상쇄해요. 그 전하는 얼마인가요?",
        // EN: The complex ion counts as one ion.
        "착이온 하나는 이온 하나로 세요.",
      ],
      // EN: <div class="worked__math">charge on complex = +3 (three Cl<sup>−</sup> outside the brackets balance it)</div><div class="worked__math">[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> → [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> + 3Cl<sup>−</sup></div><div class="worked__math">1 + 3 = <b>4 mol</b> of ions</div><p>Since NH<sub>3</sub> is neutral, cobalt is in the +3 oxidation state. Only the chloride ions outside the brackets are free; none is bonded to the cobalt.</p>
      solution: "<div class=\"worked__math\">착이온의 전하 = +3 (대괄호 밖의 Cl<sup>−</sup> 세 개가 이를 상쇄해요)</div><div class=\"worked__math\">[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> → [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> + 3Cl<sup>−</sup></div><div class=\"worked__math\">1 + 3 = <b>4 mol</b>의 이온</div><p>NH<sub>3</sub>는 중성이므로 코발트의 산화수는 +3이에요. 대괄호 밖의 염화 이온만 자유로우며, 코발트와 결합한 염화 이온은 없어요.</p>",
    },

    // ── r3-4h-q018 · mcq · challenge · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q018": {
      // EN: <p>A neutral complex has the formula <span class="chem">[M(NH3)2Cl2]</span>, where M is a transition element. What is the oxidation state of M?</p>
      stem: "<p>중성인 착물의 화학식이 <span class=\"chem\">[M(NH3)2Cl2]</span>이고, M은 전이 원소예요. M의 산화수는 얼마인가요?</p>",
      options: [
        // EN: +2
        "+2",
        // EN: +4
        "+4",
        // EN: 0
        "0",
        // EN: −2
        "−2",
      ],
      hints: [
        // EN: The total charge is 0.
        "전체 전하는 0이에요.",
        // EN: x + 2(0) + 2(−1) = 0.
        "x + 2(0) + 2(−1) = 0.",
      ],
      // EN: <div class="worked__math">x + 2(0) + 2(−1) = 0</div><div class="worked__math">x = <b>+2</b></div>
      solution: "<div class=\"worked__math\">x + 2(0) + 2(−1) = 0</div><div class=\"worked__math\">x = <b>+2</b></div>",
      misconception: {
        // EN (option B): You have counted every ligand as −1. Ammonia is neutral; only the two chloride ligands are charged.
        "1": "리간드를 모두 −1로 셌어요. 암모니아는 중성이고, 염화 이온 리간드 두 개만 전하를 가져요.",
        // EN (option C): A neutral complex does not mean a neutral metal. The two chloride ligands carry −2 in total, which the metal must balance.
        "2": "착물이 중성이라고 금속이 중성인 것은 아니에요. 염화 이온 리간드 두 개가 합쳐서 −2를 가지므로, 금속이 이를 상쇄해야 해요.",
        // EN (option D): The sign is reversed. The metal must cancel the −2 of the chloride ligands, so it is positive.
        "3": "부호가 거꾸로예요. 금속은 염화 이온 리간드의 −2를 상쇄해야 하므로 양수예요.",
      },
    },

    // ── r3-4h-q019 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q019": {
      // EN: <p>Which halogenoalkane reacts with aqueous hydroxide ions mainly by an SN2 mechanism?</p>
      stem: "<p>수산화 이온 수용액과 주로 SN2 메커니즘으로 반응하는 할로젠화 알케인은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>3</sub>CBr<span></span></span>
        "<span class=\"chem\">(CH<sub>3</sub>)<sub>3</sub>CBr<span></span></span>",
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>2</sub>C(Cl)CH<sub>2</sub>CH<sub>3</sub><span></span></span>
        "<span class=\"chem\">(CH<sub>3</sub>)<sub>2</sub>C(Cl)CH<sub>2</sub>CH<sub>3</sub><span></span></span>",
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>3</sub>CI<span></span></span>
        "<span class=\"chem\">(CH<sub>3</sub>)<sub>3</sub>CI<span></span></span>",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Br<span></span></span>
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Br<span></span></span>",
      ],
      hints: [
        // EN: Count the alkyl groups on the carbon bonded to the halogen.
        "할로젠과 결합한 탄소에 붙은 알킬기의 수를 세어 보세요.",
        // EN: SN2 is the route for primary halogenoalkanes.
        "SN2는 1차 할로젠화 알케인이 가는 경로예요.",
      ],
      // EN: <p>1-bromobutane is <strong>primary</strong>: the carbon bonded to Br has one alkyl group. Primary halogenoalkanes react by SN2. The other three are tertiary and react by SN1.</p>
      solution: "<p>1-bromobutane은 <strong>1차</strong>예요. Br과 결합한 탄소에 알킬기가 하나 있어요. 1차 할로젠화 알케인은 SN2로 반응해요. 나머지 셋은 3차이므로 SN1로 반응해요.</p>",
      misconception: {
        // EN (option A): This is a tertiary halogenoalkane. It forms a stable tertiary carbocation and its crowded carbon blocks back attack, so it reacts by SN1.
        "0": "이것은 3차 할로젠화 알케인이에요. 안정한 3차 탄소 양이온을 만들고, 붐비는 탄소가 뒤쪽 공격을 막으므로 SN1로 반응해요.",
        // EN (option B): The carbon bonded to Cl carries three alkyl groups, so this is tertiary and reacts by SN1.
        "1": "Cl과 결합한 탄소에 알킬기가 세 개 붙어 있으므로 3차이고 SN1로 반응해요.",
        // EN (option C): Changing the halogen does not change the class. This is still tertiary, so SN1.
        "2": "할로젠을 바꿔도 종류는 바뀌지 않아요. 여전히 3차이므로 SN1이에요.",
      },
    },

    // ── r3-4h-q020 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q020": {
      // EN: <p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with <span class="chem">OH-</span>(aq). What is the rate equation?</p>
      stem: "<p>2-bromo-2-methylpropane, <span class=\"chem\">(CH3)3CBr</span>이 <span class=\"chem\">OH-</span>(aq)와 반응해요. 속도식은 무엇인가요?</p>",
      options: [
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr][OH<sup>−</sup>]
        "속도 = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr][OH<sup>−</sup>]",
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]
        "속도 = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]",
        // EN: rate = <i>k</i>[OH<sup>−</sup>]
        "속도 = <i>k</i>[OH<sup>−</sup>]",
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sup>2</sup>
        "속도 = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sup>2</sup>",
      ],
      hints: [
        // EN: Is the halogenoalkane primary or tertiary?
        "이 할로젠화 알케인은 1차일까요, 3차일까요?",
        // EN: Only species in the rate-determining step appear in the rate equation.
        "속도 결정 단계에 들어 있는 화학종만 속도식에 나타나요.",
      ],
      // EN: <p>Tertiary → SN1. The slow step is the heterolytic fission of the C–Br bond, which involves only the halogenoalkane. So rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr].</p>
      solution: "<p>3차 → SN1. 느린 단계는 C–Br 결합의 불균등 분해이고, 여기에는 할로젠화 알케인만 관여해요. 따라서 속도 = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr].</p>",
      misconception: {
        // EN (option A): That is the SN2 rate equation. A tertiary halogenoalkane reacts by SN1, and OH<sup>−</sup> is not in the slow step.
        "0": "그것은 SN2의 속도식이에요. 3차 할로젠화 알케인은 SN1로 반응하고, OH<sup>−</sup>는 느린 단계에 들어 있지 않아요.",
        // EN (option C): The slow step is the breaking of the C–Br bond. OH<sup>−</sup> only takes part in the fast second step.
        "2": "느린 단계는 C–Br 결합이 끊어지는 단계예요. OH<sup>−</sup>는 빠른 둘째 단계에서만 참여해요.",
        // EN (option D): Only one molecule of halogenoalkane is in the slow step: SN1 is unimolecular, so the order is 1.
        "3": "느린 단계에는 할로젠화 알케인 분자 하나만 들어 있어요. SN1은 일분자 반응이므로 차수는 1이에요.",
      },
    },

    // ── r3-4h-q021 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q021": {
      // EN: <p>What happens in the rate-determining step of an SN1 reaction?</p>
      stem: "<p>SN1 반응의 속도 결정 단계에서는 무슨 일이 일어나나요?</p>",
      options: [
        // EN: The nucleophile bonds to the carbocation.
        "친핵체가 탄소 양이온과 결합해요.",
        // EN: The C–X bond breaks homolytically, forming two radicals.
        "C–X 결합이 균등 분해되어 라디칼 두 개가 생겨요.",
        // EN: The nucleophile and the halogenoalkane collide and react in one step.
        "친핵체와 할로젠화 알케인이 충돌해 한 단계로 반응해요.",
        // EN: The C–X bond breaks heterolytically, forming a carbocation and a halide ion.
        "C–X 결합이 불균등 분해되어 탄소 양이온과 할로젠화 이온이 생겨요.",
      ],
      hints: [
        // EN: SN1 has two steps. Which one is slow?
        "SN1은 두 단계예요. 어느 단계가 느릴까요?",
      ],
      // EN: <p>Step 1 (slow): heterolytic fission of C–X: both bonding electrons go to X, giving X<sup>−</sup> and a carbocation. Step 2 (fast): the nucleophile bonds to the carbocation.</p>
      solution: "<p>1단계(느림): C–X의 불균등 분해. 두 결합 전자가 모두 X로 가서 X<sup>−</sup>와 탄소 양이온이 생겨요. 2단계(빠름): 친핵체가 탄소 양이온과 결합해요.</p>",
      misconception: {
        // EN (option A): That is the second step, which is fast.
        "0": "그것은 빠른 둘째 단계예요.",
        // EN (option B): Homolytic fission gives radicals (Reactivity 3.3). In SN1 both electrons go to the halogen.
        "1": "균등 분해는 라디칼을 만들어요(Reactivity 3.3). SN1에서는 두 전자가 모두 할로젠으로 가요.",
        // EN (option C): That describes SN2, where everything happens in one step.
        "2": "그것은 모든 일이 한 단계에서 일어나는 SN2에 대한 설명이에요.",
      },
    },

    // ── r3-4h-q022 · multi · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q022": {
      // EN: <p>Which statements describe the SN2 reaction of a primary halogenoalkane with <span class="chem">OH-</span>? Select <strong>all</strong> that apply.</p>
      stem: "<p>1차 할로젠화 알케인과 <span class=\"chem\">OH-</span>의 SN2 반응을 설명한 것은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: It happens in one step.
        "한 단계로 일어나요.",
        // EN: It is bimolecular.
        "이분자 반응이에요.",
        // EN: It goes through a carbocation intermediate.
        "탄소 양이온 중간체를 거쳐요.",
        // EN: It gives inversion of configuration at the carbon atom.
        "탄소 원자에서 배치가 반전돼요.",
        // EN: Its rate does not depend on [OH<sup>−</sup>].
        "속도가 [OH<sup>−</sup>]에 의존하지 않아요.",
      ],
      hints: [
        // EN: How many species are in the single step?
        "단 하나의 단계에 몇 개의 화학종이 있나요?",
        // EN: From which side does the nucleophile attack?
        "친핵체는 어느 쪽에서 공격하나요?",
      ],
      // EN: <p>SN2: one step, two species (bimolecular), a transition state, attack from the side opposite the leaving group, so the configuration is inverted. rate = <i>k</i>[RX][OH<sup>−</sup>].</p>
      solution: "<p>SN2: 한 단계, 화학종 두 개(이분자), 전이 상태가 있고, 이탈기의 반대쪽에서 공격하므로 배치가 반전돼요. 속도 = <i>k</i>[RX][OH<sup>−</sup>].</p>",
      misconception: {
        // EN (option C): SN2 goes through a transition state, not an intermediate. A primary carbocation is too unstable to form.
        "2": "SN2는 중간체가 아니라 전이 상태를 거쳐요. 1차 탄소 양이온은 너무 불안정해서 만들어지지 않아요.",
        // EN (option E): OH<sup>−</sup> is in the only step, so the rate is proportional to [OH<sup>−</sup>]: rate = <i>k</i>[RX][OH<sup>−</sup>].
        "4": "OH<sup>−</sup>가 유일한 단계에 들어 있으므로 속도는 [OH<sup>−</sup>]에 비례해요: 속도 = <i>k</i>[RX][OH<sup>−</sup>].",
      },
    },

    // ── r3-4h-q023 · order · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q023": {
      // EN: <p>Put these statements about the SN1 reaction of 2-chloro-2-methylpropane with <span class="chem">OH-</span> in order.</p>
      stem: "<p>2-chloro-2-methylpropane과 <span class=\"chem\">OH-</span>의 SN1 반응에 대한 다음 설명을 순서대로 놓으세요.</p>",
      options: [
        // EN: The C–Cl bond is polar, with the carbon atom δ+.
        "C–Cl 결합은 극성이고, 탄소 원자는 δ+예요.",
        // EN: The C–Cl bond breaks heterolytically and both electrons go to Cl, forming Cl<sup>−</sup> (slow).
        "C–Cl 결합이 불균등 분해되어 두 전자가 모두 Cl로 가고 Cl<sup>−</sup>가 생겨요(느림).",
        // EN: A tertiary carbocation is left: trigonal planar, with the positive charge on the central carbon.
        "3차 탄소 양이온이 남아요. 평면 삼각형이고, 양전하는 가운데 탄소에 있어요.",
        // EN: A lone pair on the O of OH<sup>−</sup> forms a bond to the carbocation (fast).
        "OH<sup>−</sup>의 O에 있는 비공유 전자쌍이 탄소 양이온과 결합을 만들어요(빠름).",
        // EN: 2-methylpropan-2-ol is formed.
        "2-methylpropan-2-ol이 만들어져요.",
      ],
      hints: [
        // EN: The carbocation must exist before the nucleophile can attack it.
        "친핵체가 공격하기 전에 탄소 양이온이 먼저 있어야 해요.",
      ],
      // EN: <p>Polar bond → heterolytic fission (slow, rate-determining) → planar tertiary carbocation → nucleophile attacks (fast) → alcohol.</p>
      solution: "<p>극성 결합 → 불균등 분해(느림, 속도 결정) → 평면 3차 탄소 양이온 → 친핵체의 공격(빠름) → 알코올.</p>",
    },

    // ── r3-4h-q024 · short · exam · AHL · Reactivity 3.4.9 · 4 marks
    "r3-4h-q024": {
      // EN: <p>1-bromopropane, <span class="chem">CH3CH2CH2Br</span>, reacts with aqueous sodium hydroxide.</p><p>Describe the mechanism of this reaction. State what your curly arrows, any transition state and the products would show.</p>
      stem: "<p>1-bromopropane, <span class=\"chem\">CH3CH2CH2Br</span>이 수산화 나트륨 수용액과 반응해요.</p><p>이 반응의 메커니즘을 서술하시오 (describe). 곡선 화살표, 전이 상태가 있다면 그것, 그리고 생성물이 무엇을 나타내는지 쓰시오.</p>",
      hints: [
        // EN: Is 1-bromopropane primary or tertiary? So how many steps?
        "1-bromopropane은 1차일까요, 3차일까요? 그렇다면 몇 단계일까요?",
        // EN: Two curly arrows, then a bracketed transition state.
        "곡선 화살표 두 개, 그리고 대괄호 안의 전이 상태.",
      ],
      // EN: <p>1-bromopropane is primary, so the mechanism is SN2. Both arrows belong to the same single step. A drawing with the arrow pointing from carbon to the oxygen would reverse the electron flow and lose the mark.</p>
      solution: "<p>1-bromopropane은 1차이므로 메커니즘은 SN2예요. 두 화살표는 같은 한 단계에 속해요. 화살표를 탄소에서 산소로 향하게 그리면 전자의 흐름이 거꾸로가 되어 점수를 잃어요.</p>",
      // EN: <p>SN2 (one step). A curly arrow goes from a lone pair on the O of OH<sup>−</sup> to the δ+ carbon bonded to Br, attacking from the side opposite Br. A second curly arrow goes from the C–Br bond to the Br atom. The transition state is drawn in square brackets: HO····C····Br with dashed partial bonds, the other three groups (CH<sub>2</sub>CH<sub>3</sub>, H, H) in one plane, and an overall charge of −1. The products are propan-1-ol, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH, and Br<sup>−</sup>.</p>
      answer: "<p>SN2(한 단계). 곡선 화살표 하나는 OH<sup>−</sup>의 O에 있는 비공유 전자쌍에서 Br과 결합한 δ+ 탄소로 향하고, Br의 반대쪽에서 공격해요. 둘째 곡선 화살표는 C–Br 결합에서 Br 원자로 향해요. 전이 상태는 대괄호 안에 그려요. HO····C····Br에 점선 부분 결합이 있고, 나머지 세 원자단(CH<sub>2</sub>CH<sub>3</sub>, H, H)은 한 평면에 있으며, 전체 전하는 −1이에요. 생성물은 propan-1-ol, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH와 Br<sup>−</sup>예요.</p>",
      markscheme: [
        // EN: Curly arrow from a lone pair (or the negative charge) on the O of OH⁻ to the C bonded to Br.
        "OH⁻의 O에 있는 비공유 전자쌍(또는 음전하)에서 Br과 결합한 C로 향하는 곡선 화살표.",
        // EN: Curly arrow from the C–Br bond to Br.
        "C–Br 결합에서 Br로 향하는 곡선 화살표.",
        // EN: Transition state in square brackets with partial bonds to both O and Br, and a negative charge.
        "O와 Br 모두에 부분 결합이 있고 음전하를 표시한, 대괄호 안의 전이 상태.",
        // EN: Products: CH₃CH₂CH₂OH and Br⁻.
        "생성물: CH₃CH₂CH₂OH와 Br⁻.",
      ],
    },

    // ── r3-4h-q025 · numeric · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q025": {
      // EN: <p>1-iodobutane reacts with <span class="chem">OH-</span>(aq) by an SN2 mechanism. The concentration of 1-iodobutane is doubled and the concentration of <span class="chem">OH-</span> is tripled. By what factor does the rate increase?</p>
      stem: "<p>1-iodobutane이 <span class=\"chem\">OH-</span>(aq)와 SN2 메커니즘으로 반응해요. 1-iodobutane의 농도를 두 배로, <span class=\"chem\">OH-</span>의 농도를 세 배로 해요. 속도는 몇 배로 늘어나나요?</p>",
      hints: [
        // EN: Write the rate equation for SN2.
        "SN2의 속도식을 쓰세요.",
        // EN: rate = <i>k</i>[RI][OH<sup>−</sup>], so multiply the two factors.
        "속도 = <i>k</i>[RI][OH<sup>−</sup>]이므로 두 배율을 곱해요.",
      ],
      // EN: <div class="worked__math">rate = <i>k</i>[RI][OH<sup>−</sup>]</div><div class="worked__math">factor = 2 × 3 = <b>6</b></div>
      solution: "<div class=\"worked__math\">속도 = <i>k</i>[RI][OH<sup>−</sup>]</div><div class=\"worked__math\">배율 = 2 × 3 = <b>6</b></div>",
    },

    // ── r3-4h-q026 · numeric · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q026": {
      // EN: <p>2-bromo-2-methylbutane, <span class="chem">(CH3)2CBrCH2CH3</span>, reacts with <span class="chem">OH-</span>(aq). The concentration of the halogenoalkane is halved and the concentration of <span class="chem">OH-</span> is doubled. By what factor does the rate change?</p>
      stem: "<p>2-bromo-2-methylbutane, <span class=\"chem\">(CH3)2CBrCH2CH3</span>이 <span class=\"chem\">OH-</span>(aq)와 반응해요. 할로젠화 알케인의 농도를 절반으로, <span class=\"chem\">OH-</span>의 농도를 두 배로 해요. 속도는 몇 배로 바뀌나요?</p>",
      hints: [
        // EN: The carbon bonded to Br carries three alkyl groups. Which mechanism?
        "Br과 결합한 탄소에 알킬기가 세 개 붙어 있어요. 어느 메커니즘일까요?",
        // EN: SN1: rate = <i>k</i>[RBr]. [OH<sup>−</sup>] does not appear.
        "SN1: 속도 = <i>k</i>[RBr]. [OH<sup>−</sup>]는 나타나지 않아요.",
      ],
      // EN: <div class="worked__math">tertiary → SN1 → rate = <i>k</i>[RBr]</div><div class="worked__math">factor = ½ = <b>0.5</b></div><p>Doubling [OH<sup>−</sup>] has no effect. A common slip is to multiply ½ × 2 = 1, which treats the reaction as SN2.</p>
      solution: "<div class=\"worked__math\">삼차 → SN1 → 속도 = <i>k</i>[RBr]</div><div class=\"worked__math\">배율 = ½ = <b>0.5</b></div><p>[OH<sup>−</sup>]를 두 배로 해도 영향이 없어요. 흔한 실수는 ½ × 2 = 1로 곱하는 것인데, 이것은 반응을 SN2로 취급한 거예요.</p>",
    },

    // ── r3-4h-q027 · short · exam · AHL · Reactivity 3.4.9 · 3 marks
    "r3-4h-q027": {
      // EN: <p>Explain why 2-bromo-2-methylpropane reacts with hydroxide ions by an SN1 mechanism, while 1-bromobutane reacts by an SN2 mechanism.</p>
      stem: "<p>2-bromo-2-methylpropane은 수산화 이온과 SN1 메커니즘으로 반응하고, 1-bromobutane은 SN2 메커니즘으로 반응하는 까닭을 설명하시오 (explain).</p>",
      hints: [
        // EN: Think about the stability of the carbocation each would form.
        "각각이 만들 탄소 양이온의 안정성을 생각해 보세요.",
        // EN: Think about how easily OH<sup>−</sup> can reach the back of each carbon.
        "OH<sup>−</sup>가 각 탄소의 뒤쪽에 얼마나 쉽게 닿을 수 있는지 생각해 보세요.",
      ],
      // EN: <p>Two factors point the same way: carbocation stability (electronic) and crowding around the carbon (steric). Use both to score full marks.</p>
      solution: "<p>두 요인이 같은 방향을 가리켜요. 탄소 양이온의 안정성(전자적 요인)과 탄소 둘레의 붐빔(입체적 요인)이에요. 만점을 받으려면 둘 다 쓰세요.</p>",
      // EN: <p>2-bromo-2-methylpropane is tertiary. Heterolytic fission gives a tertiary carbocation, which is stabilized by the positive inductive effect of three alkyl groups, so it can form in a separate first step (SN1). The three bulky methyl groups also crowd the back of the carbon, so the nucleophile cannot attack from the side opposite Br (steric hindrance), which blocks SN2. 1-bromobutane is primary: a primary carbocation would be too unstable, and the carbon has only small H atoms around it, so OH<sup>−</sup> can attack from the back in one step (SN2).</p>
      answer: "<p>2-bromo-2-methylpropane은 3차예요. 불균등 분해로 3차 탄소 양이온이 생기는데, 알킬기 세 개의 양의 유도 효과로 안정화되므로 따로 일어나는 첫 단계로 만들어질 수 있어요(SN1). 부피가 큰 메틸기 세 개가 탄소의 뒤쪽을 가로막아 친핵체가 Br의 반대쪽에서 공격할 수 없으므로(입체 장애) SN2는 막혀요. 1-bromobutane은 1차예요. 1차 탄소 양이온은 너무 불안정하고, 탄소 둘레에는 작은 H 원자만 있어서 OH<sup>−</sup>가 뒤쪽에서 한 단계로 공격할 수 있어요(SN2).</p>",
      markscheme: [
        // EN: Tertiary carbocation is (relatively) stable because three alkyl groups release electron density / positive inductive effect.
        "알킬기 세 개가 전자 밀도를 내어 주므로 / 양의 유도 효과로 3차 탄소 양이온은 (비교적) 안정하다.",
        // EN: Alkyl groups around the tertiary carbon block back-side attack / steric hindrance, so SN2 is not possible.
        "3차 탄소 둘레의 알킬기가 뒤쪽 공격을 막으므로 / 입체 장애 때문에 SN2는 불가능하다.",
        // EN: Primary carbocation too unstable to form, and primary carbon is accessible to back-side attack, so SN2.
        "1차 탄소 양이온은 너무 불안정해 만들어지지 않고, 1차 탄소는 뒤쪽 공격이 가능하므로 SN2이다.",
      ],
    },

    // ── r3-4h-q028 · mcq · challenge · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q028": {
      // EN: <p>In an SN2 reaction, the nucleophile approaches the carbon atom from the side opposite the leaving group. Which statement describes the product?</p>
      stem: "<p>SN2 반응에서 친핵체는 이탈기의 반대쪽에서 탄소 원자에 접근해요. 생성물을 옳게 설명한 것은 어느 것인가요?</p>",
      options: [
        // EN: The nucleophile takes the exact place of the leaving group, so the configuration is unchanged.
        "친핵체가 이탈기가 있던 자리를 그대로 차지하므로 배치는 바뀌지 않아요.",
        // EN: A racemic mixture forms, because the nucleophile attacks from either side.
        "친핵체가 양쪽 어느 면에서든 공격하므로 라세미 혼합물이 생겨요.",
        // EN: The nucleophile ends up on the opposite side from where the leaving group was, and the other three groups have flipped over: the configuration is inverted.
        "친핵체는 이탈기가 있던 곳의 반대쪽에 자리 잡고, 나머지 세 원자단은 뒤집혀요. 배치가 반전돼요.",
        // EN: The three other groups end up in one plane with the carbon atom.
        "나머지 세 원자단이 탄소 원자와 함께 한 평면에 놓여요.",
      ],
      hints: [
        // EN: Picture an umbrella in a strong wind.
        "센 바람에 뒤집히는 우산을 떠올려 보세요.",
      ],
      // EN: <p>As the new bond forms at the back and the old bond breaks at the front, the three other groups pass through a flat arrangement (in the transition state) and end up pointing the other way. This inversion makes SN2 stereospecific.</p>
      solution: "<p>뒤쪽에서 새 결합이 만들어지고 앞쪽에서 옛 결합이 끊어지는 동안, 나머지 세 원자단은 (전이 상태에서) 평면 배열을 지나 반대쪽을 향하게 돼요. 이 반전 때문에 SN2는 입체 특이적이에요.</p>",
      misconception: {
        // EN (option A): Attack is from the back, not from the front where the leaving group sits. So the arrangement cannot be retained.
        "0": "공격은 이탈기가 있는 앞쪽이 아니라 뒤쪽에서 일어나요. 그래서 배열이 그대로 유지될 수 없어요.",
        // EN (option B): Attack from either side happens when there is a planar carbocation, in SN1. SN2 has no carbocation.
        "1": "어느 면에서든 공격하는 것은 평면 탄소 양이온이 있는 SN1에서 일어나요. SN2에는 탄소 양이온이 없어요.",
        // EN (option D): The three groups are planar only in the transition state. In the product they point the other way, like an umbrella turned inside out.
        "3": "세 원자단은 전이 상태에서만 평면에 있어요. 생성물에서는 반대쪽을 향해요. 뒤집힌 우산 같아요.",
      },
    },

    // ── r3-4h-q029 · short · challenge · AHL · Reactivity 3.4.9 · 3 marks
    "r3-4h-q029": {
      // EN: <p>3-bromo-3-methylhexane, <span class="chem">CH3CH2C(CH3)(Br)CH2CH2CH3</span>, has a chiral carbon atom. A sample containing only one enantiomer reacts with <span class="chem">OH-</span>(aq) by an SN1 mechanism.</p><p>Predict whether the alcohol product rotates plane-polarized light. Explain your answer.</p>
      stem: "<p>3-bromo-3-methylhexane, <span class=\"chem\">CH3CH2C(CH3)(Br)CH2CH2CH3</span>에는 카이랄 탄소 원자가 있어요. 거울상 이성질체 하나만 들어 있는 시료가 <span class=\"chem\">OH-</span>(aq)와 SN1 메커니즘으로 반응해요.</p><p>알코올 생성물이 평면 편광을 회전시키는지 예측하시오 (predict). 그 까닭을 설명하시오 (explain).</p>",
      hints: [
        // EN: What is the shape of the carbocation?
        "탄소 양이온은 어떤 모양일까요?",
        // EN: Racemic mixtures were met in Structure 3.2.
        "라세미 혼합물은 Structure 3.2에서 배웠어요.",
      ],
      // EN: <p>Compare SN2: back-side attack in one step gives only one, inverted, enantiomer. In SN1 the planar intermediate loses the memory of the original arrangement.</p>
      solution: "<p>SN2와 비교해 보세요. 한 단계로 일어나는 뒤쪽 공격은 반전된 거울상 이성질체 하나만 만들어요. SN1에서는 평면 중간체가 원래 배열의 기억을 잃어버려요.</p>",
      // EN: <p>The product does not rotate plane-polarized light. In SN1 the C–Br bond breaks first, giving a carbocation that is trigonal planar. OH<sup>−</sup> can attack either face of the planar carbocation with equal probability, so the two enantiomers of the alcohol form in equal amounts: a racemic mixture, which is optically inactive.</p>
      answer: "<p>생성물은 평면 편광을 회전시키지 않아요. SN1에서는 C–Br 결합이 먼저 끊어져 평면 삼각형인 탄소 양이온이 생겨요. OH<sup>−</sup>는 이 평면 탄소 양이온의 어느 면이든 같은 확률로 공격할 수 있으므로 알코올의 두 거울상 이성질체가 같은 양으로 생겨요. 라세미 혼합물이고 광학 활성이 없어요.</p>",
      markscheme: [
        // EN: Carbocation intermediate is (trigonal) planar.
        "탄소 양이온 중간체는 (평면 삼각형의) 평면이다.",
        // EN: Nucleophile attacks from either side / both faces with equal probability.
        "친핵체가 어느 쪽에서든 / 양쪽 면을 같은 확률로 공격한다.",
        // EN: Racemic mixture forms, so no (net) rotation of plane-polarized light / optically inactive.
        "라세미 혼합물이 생기므로 평면 편광이 (순) 회전하지 않는다 / 광학 활성이 없다.",
      ],
    },

    // ── r3-4h-q030 · mcq · challenge · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q030": {
      // EN: <p>Two energy profiles are sketched for substitution reactions. Profile P has one maximum. Profile Q has two maxima with a dip between them, and the first maximum is higher. Which row is correct?</p>
      stem: "<p>치환 반응의 에너지 그래프 두 개를 그렸어요. 그래프 P에는 극댓값이 하나 있어요. 그래프 Q에는 극댓값이 두 개 있고 그 사이가 움푹 패여 있으며, 첫 극댓값이 더 높아요. 옳은 줄은 어느 것인가요?</p>",
      options: [
        // EN: P: SN1, tertiary; Q: SN2, primary, with the transition state in the dip
        "P: SN1, 3차. Q: SN2, 1차이며 전이 상태가 움푹한 곳에 있어요",
        // EN: P: SN2, tertiary; Q: SN1, primary, with the carbocation in the dip
        "P: SN2, 3차. Q: SN1, 1차이며 탄소 양이온이 움푹한 곳에 있어요",
        // EN: P: SN1, primary; Q: SN2, tertiary, with the carbocation at the higher maximum
        "P: SN1, 1차. Q: SN2, 3차이며 탄소 양이온이 더 높은 극댓값에 있어요",
        // EN: P: SN2, primary; Q: SN1, tertiary, with the carbocation in the dip
        "P: SN2, 1차. Q: SN1, 3차이며 탄소 양이온이 움푹한 곳에 있어요",
      ],
      hints: [
        // EN: Each step has its own maximum.
        "각 단계에는 저마다 극댓값이 있어요.",
        // EN: Intermediates sit in dips; transition states sit at maxima.
        "중간체는 움푹한 곳에, 전이 상태는 극댓값에 있어요.",
      ],
      // EN: <p>SN2 is one step: one maximum (the transition state). SN1 is two steps: two maxima with the carbocation intermediate in the dip. The first maximum is higher because step 1 is the slow, rate-determining step.</p>
      solution: "<p>SN2는 한 단계이므로 극댓값(전이 상태)이 하나예요. SN1은 두 단계이므로 극댓값이 두 개이고, 탄소 양이온 중간체가 움푹한 곳에 있어요. 1단계가 느린 속도 결정 단계이므로 첫 극댓값이 더 높아요.</p>",
      misconception: {
        // EN (option A): SN1 has two steps, so two maxima. A transition state is always at a maximum, never in a dip.
        "0": "SN1은 두 단계이므로 극댓값이 두 개예요. 전이 상태는 언제나 극댓값에 있고 움푹한 곳에는 없어요.",
        // EN (option B): The mechanisms match the profiles, but the halogenoalkane classes are swapped: SN2 is for primary, SN1 for tertiary.
        "1": "메커니즘은 그래프와 맞지만 할로젠화 알케인의 종류가 바뀌었어요. SN2는 1차, SN1은 3차예요.",
        // EN (option C): An intermediate sits in a dip; transition states sit at maxima. And SN2 is the one-step route.
        "2": "중간체는 움푹한 곳에 있고 전이 상태는 극댓값에 있어요. 또 한 단계 경로는 SN2예요.",
      },
    },

    // ── r3-4h-q031 · mcq · foundation · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q031": {
      // EN: <p>Which halogenoalkane reacts fastest with aqueous hydroxide ions under the same conditions?</p>
      stem: "<p>같은 조건에서 수산화 이온 수용액과 가장 빠르게 반응하는 할로젠화 알케인은 어느 것인가요?</p>",
      options: [
        // EN: 1-chlorobutane
        "1-chlorobutane",
        // EN: 1-fluorobutane
        "1-fluorobutane",
        // EN: 1-bromobutane
        "1-bromobutane",
        // EN: 1-iodobutane
        "1-iodobutane",
      ],
      hints: [
        // EN: The C–X bond breaks in the mechanism.
        "메커니즘에서 C–X 결합이 끊어져요.",
        // EN: Which C–X bond is the weakest?
        "어느 C–X 결합이 가장 약한가요?",
      ],
      // EN: <p>The C–I bond is the weakest of the four, so it breaks most easily and 1-iodobutane reacts fastest.</p>
      solution: "<p>네 결합 중 C–I 결합이 가장 약해서 가장 쉽게 끊어지므로 1-iodobutane이 가장 빠르게 반응해요.</p>",
      misconception: {
        // EN (option A): The C–Cl bond is stronger than C–Br and C–I, so it breaks more slowly.
        "0": "C–Cl 결합은 C–Br이나 C–I보다 세서 더 느리게 끊어져요.",
        // EN (option B): C–F is the most polar bond, but it is also by far the strongest. Fluoroalkanes hardly react.
        "1": "C–F는 가장 극성이 큰 결합이지만 단연 가장 센 결합이기도 해요. 플루오린화 알케인은 거의 반응하지 않아요.",
        // EN (option C): C–Br is weaker than C–Cl, but C–I is weaker still.
        "2": "C–Br은 C–Cl보다 약하지만 C–I는 그보다 더 약해요.",
      },
    },

    // ── r3-4h-q032 · order · exam · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q032": {
      // EN: <p>Put these compounds in order of their rate of hydrolysis by water, <strong>fastest first</strong>.</p>
      stem: "<p>다음 화합물을 물에 의한 가수 분해 속도가 <strong>가장 빠른 것부터</strong> 순서대로 놓으세요.</p>",
      options: [
        // EN: 1-iodopropane
        "1-iodopropane",
        // EN: 1-bromopropane
        "1-bromopropane",
        // EN: 1-chloropropane
        "1-chloropropane",
        // EN: 1-fluoropropane
        "1-fluoropropane",
      ],
      hints: [
        // EN: The rate depends on how easily the C–X bond breaks.
        "속도는 C–X 결합이 얼마나 쉽게 끊어지느냐에 달려 있어요.",
        // EN: Bond strength increases up group 17.
        "결합 세기는 17족에서 위로 갈수록 커져요.",
      ],
      // EN: <p>C–I &lt; C–Br &lt; C–Cl &lt; C–F in bond enthalpy, so the rate order is the reverse: iodo &gt; bromo &gt; chloro &gt; fluoro.</p>
      solution: "<p>결합 엔탈피는 C–I &lt; C–Br &lt; C–Cl &lt; C–F이므로 속도 순서는 그 반대예요: iodo &gt; bromo &gt; chloro &gt; fluoro.</p>",
    },

    // ── r3-4h-q033 · short · exam · AHL · Reactivity 3.4.10 · 2 marks
    "r3-4h-q033": {
      // EN: <p>1-iodobutane reacts faster than 1-chlorobutane with aqueous sodium hydroxide. Explain this, using the data.</p><div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>
      stem: "<p>1-iodobutane은 수산화 나트륨 수용액과 1-chlorobutane보다 빠르게 반응해요. 자료를 이용해 이를 설명하시오 (explain).</p><div class=\"table-scroll\" tabindex=\"0\"><table class=\"data\"><caption>평균 결합 엔탈피(주어진 값)</caption><thead><tr><th scope=\"col\">결합</th><th scope=\"col\">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\">C–F</th><td>492</td></tr><tr><th scope=\"row\">C–Cl</th><td>324</td></tr><tr><th scope=\"row\">C–Br</th><td>285</td></tr><tr><th scope=\"row\">C–I</th><td>228</td></tr></tbody></table></div>",
      hints: [
        // EN: Compare the two bond enthalpies.
        "두 결합 엔탈피를 비교해 보세요.",
        // EN: Link bond strength to activation energy.
        "결합 세기를 활성화 에너지와 연결하세요.",
      ],
      // EN: <p>Quote the data and finish the chain: weaker bond → lower activation energy → faster reaction.</p>
      solution: "<p>자료를 인용하고 이어서 끝까지 연결하세요: 더 약한 결합 → 더 낮은 활성화 에너지 → 더 빠른 반응.</p>",
      // EN: <p>The C–I bond (228 kJ mol<sup>−1</sup>) is weaker than the C–Cl bond (324 kJ mol<sup>−1</sup>). The C–X bond breaks in the (rate-determining) step, so less energy is needed to break C–I: the activation energy is lower and the reaction is faster.</p>
      answer: "<p>C–I 결합(228 kJ mol<sup>−1</sup>)은 C–Cl 결합(324 kJ mol<sup>−1</sup>)보다 약해요. C–X 결합은 (속도 결정) 단계에서 끊어지므로 C–I를 끊는 데 에너지가 덜 들어요. 활성화 에너지가 더 낮고 반응이 더 빨라요.</p>",
      markscheme: [
        // EN: C–I bond weaker / lower bond enthalpy than C–Cl (228 vs 324 kJ mol⁻¹).
        "C–I 결합이 C–Cl보다 약하다 / 결합 엔탈피가 더 낮다 (228 대 324 kJ mol⁻¹).",
        // EN: Less energy needed to break the bond / lower activation energy, so faster rate.
        "결합을 끊는 데 필요한 에너지가 더 적다 / 활성화 에너지가 더 낮다. 따라서 속도가 더 빠르다.",
      ],
    },

    // ── r3-4h-q034 · mcq · challenge · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q034": {
      // EN: <p>A student says: “Fluorine is the most electronegative halogen, so the carbon in a C–F bond is the most δ+. Fluoroalkanes must therefore be attacked fastest by nucleophiles.” Which statement best evaluates this claim?</p><div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>
      stem: "<p>한 학생이 이렇게 말해요. “플루오린은 전기 음성도가 가장 큰 할로젠이므로 C–F 결합의 탄소가 가장 δ+예요. 그러므로 플루오린화 알케인이 친핵체의 공격을 가장 빨리 받을 거예요.” 이 주장을 가장 잘 평가한 것은 어느 것인가요?</p><div class=\"table-scroll\" tabindex=\"0\"><table class=\"data\"><caption>평균 결합 엔탈피(주어진 값)</caption><thead><tr><th scope=\"col\">결합</th><th scope=\"col\">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\">C–F</th><td>492</td></tr><tr><th scope=\"row\">C–Cl</th><td>324</td></tr><tr><th scope=\"row\">C–Br</th><td>285</td></tr><tr><th scope=\"row\">C–I</th><td>228</td></tr></tbody></table></div>",
      options: [
        // EN: The claim is correct: polarity decides the rate, so fluoroalkanes react fastest.
        "주장이 옳아요. 극성이 속도를 결정하므로 플루오린화 알케인이 가장 빠르게 반응해요.",
        // EN: The claim is wrong because C–F is the least polar C–X bond.
        "C–F는 극성이 가장 작은 C–X 결합이므로 주장이 틀렸어요.",
        // EN: The polarity argument is reasonable, but bond strength matters more: C–F is much the strongest bond, so fluoroalkanes react slowest.
        "극성에 의한 논거는 그럴듯하지만 결합 세기가 더 중요해요. C–F는 단연 가장 센 결합이므로 플루오린화 알케인이 가장 느리게 반응해요.",
        // EN: The claim is wrong because fluoride ions cannot exist in water.
        "플루오린화 이온은 물속에 존재할 수 없으므로 주장이 틀렸어요.",
      ],
      hints: [
        // EN: Which order do the experiments give?
        "실험은 어떤 순서를 보여 주나요?",
        // EN: Which factor matches the bond enthalpy data?
        "결합 엔탈피 자료와 맞는 요인은 무엇인가요?",
      ],
      // EN: <p>Polarity favours fluoroalkanes, but the C–X bond must break in the mechanism. The C–F bond (492 kJ mol<sup>−1</sup>) is far stronger than C–I (228 kJ mol<sup>−1</sup>). Bond strength wins, so the rate order is R–I &gt; R–Br &gt; R–Cl &gt; R–F.</p>
      solution: "<p>극성은 플루오린화 알케인에 유리하지만, 메커니즘에서 C–X 결합이 끊어져야 해요. C–F 결합(492 kJ mol<sup>−1</sup>)은 C–I(228 kJ mol<sup>−1</sup>)보다 훨씬 세요. 결합 세기가 이기므로 속도 순서는 R–I &gt; R–Br &gt; R–Cl &gt; R–F예요.</p>",
      misconception: {
        // EN (option A): Experiments show the opposite order (iodo fastest). Polarity alone does not explain the data.
        "0": "실험은 반대 순서(아이오딘화 알케인이 가장 빠름)를 보여 줘요. 극성만으로는 자료를 설명할 수 없어요.",
        // EN (option B): C–F is the <em>most</em> polar C–X bond. The student is right about polarity.
        "1": "C–F는 C–X 결합 중 극성이 <em>가장 큰</em> 결합이에요. 극성에 대해서는 학생이 옳아요.",
        // EN (option D): Fluoride ions are stable in water. The problem is that the C–F bond is hard to break.
        "3": "플루오린화 이온은 물속에서 안정해요. 문제는 C–F 결합이 끊어지기 어렵다는 점이에요.",
      },
    },

    // ── r3-4h-q035 · mcq · exam · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q035": {
      // EN: <p>Equal amounts of 1-chlorobutane, 1-bromobutane and 1-iodobutane are warmed in separate tubes with aqueous silver nitrate in ethanol. Which observation is expected?</p>
      stem: "<p>1-chlorobutane, 1-bromobutane, 1-iodobutane을 같은 양씩 각각 다른 시험관에서 에탄올에 녹인 질산 은 수용액과 함께 따뜻하게 가열해요. 예상되는 관찰은 어느 것인가요?</p>",
      options: [
        // EN: A yellow precipitate appears first, in the tube with 1-iodobutane.
        "1-iodobutane이 든 시험관에서 노란색 앙금이 가장 먼저 나타나요.",
        // EN: A white precipitate appears first, in the tube with 1-chlorobutane.
        "1-chlorobutane이 든 시험관에서 흰색 앙금이 가장 먼저 나타나요.",
        // EN: All three precipitates appear at the same time, since all three are primary.
        "셋 다 1차이므로 세 앙금이 동시에 나타나요.",
        // EN: A cream precipitate appears first, in the tube with 1-bromobutane.
        "1-bromobutane이 든 시험관에서 연한 황백색 앙금이 가장 먼저 나타나요.",
      ],
      hints: [
        // EN: The precipitate appears when the halide ion is released.
        "할로젠화 이온이 떨어져 나올 때 앙금이 나타나요.",
        // EN: Which C–X bond breaks fastest?
        "어느 C–X 결합이 가장 빨리 끊어지나요?",
      ],
      // EN: <p>The halide ion released forms a silver halide precipitate. C–I breaks fastest, so yellow AgI appears first, then cream AgBr, then white AgCl.</p>
      solution: "<p>떨어져 나온 할로젠화 이온은 할로젠화 은 앙금을 만들어요. C–I가 가장 빨리 끊어지므로 노란색 AgI가 먼저, 이어서 연한 황백색 AgBr, 그다음 흰색 AgCl이 나타나요.</p>",
      misconception: {
        // EN (option B): AgCl is white, but 1-chlorobutane has the strongest C–X bond of the three, so it releases its halide ion last.
        "1": "AgCl은 흰색이지만, 1-chlorobutane은 세 화합물 중 C–X 결합이 가장 세므로 할로젠화 이온을 가장 늦게 내놓아요.",
        // EN (option C): The mechanism is the same, but the leaving group is different. The C–X bond strength changes the rate.
        "2": "메커니즘은 같지만 이탈기가 달라요. C–X 결합의 세기가 속도를 바꿔요.",
        // EN (option D): C–Br is weaker than C–Cl but stronger than C–I, so the bromo compound is in the middle.
        "3": "C–Br은 C–Cl보다 약하고 C–I보다 세므로 브로민 화합물은 가운데에 있어요.",
      },
    },

    // ── r3-4h-q036 · mcq · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q036": {
      // EN: <p>In the first step of the reaction between ethene and hydrogen bromide, where does the first curly arrow start and end?</p>
      stem: "<p>에텐과 브로민화 수소가 반응하는 첫 단계에서 첫 번째 곡선 화살표는 어디에서 시작하여 어디에서 끝나나요?</p>",
      options: [
        // EN: From the H atom of HBr to the C=C double bond
        "HBr의 H 원자에서 C=C 이중 결합으로",
        // EN: From the Br atom of HBr to a carbon atom
        "HBr의 Br 원자에서 탄소 원자로",
        // EN: From the C=C double bond to the H atom of HBr
        "C=C 이중 결합에서 HBr의 H 원자로",
        // EN: From the C=C double bond to the Br atom of HBr
        "C=C 이중 결합에서 HBr의 Br 원자로",
      ],
      hints: [
        // EN: Arrows start where electrons are.
        "화살표는 전자가 있는 곳에서 출발해요.",
        // EN: Which end of HBr is δ+?
        "HBr의 어느 쪽 끝이 δ+인가요?",
      ],
      // EN: <p>The π electrons of C=C attack the δ+ H atom. At the same time a second arrow moves the H–Br bond pair onto Br.</p>
      solution: "<p>C=C의 π 전자가 δ+ H 원자를 공격해요. 동시에 둘째 화살표가 H–Br 결합 전자쌍을 Br로 옮겨요.</p>",
      misconception: {
        // EN (option A): This reverses the electron flow. The electrons are in the C=C π bond, and they move towards the electrophile.
        "0": "전자의 흐름이 거꾸로예요. 전자는 C=C의 π 결합에 있고, 친전자체를 향해 이동해요.",
        // EN (option B): Br<sup>−</sup> only attacks in the second step, after the carbocation has formed.
        "1": "Br<sup>−</sup>는 탄소 양이온이 만들어진 뒤인 둘째 단계에서만 공격해요.",
        // EN (option D): The π electrons attack the δ+ end of H–Br, which is H, not Br.
        "3": "π 전자는 H–Br의 δ+ 쪽 끝인 H를 공격해요. Br이 아니에요.",
      },
    },

    // ── r3-4h-q037 · mcq · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q037": {
      // EN: <p>The Br–Br bond is non-polar. Why can bromine act as an electrophile towards ethene?</p>
      stem: "<p>Br–Br 결합은 무극성이에요. 그런데 왜 브로민은 에텐에 대해 친전자체로 작용할 수 있나요?</p>",
      options: [
        // EN: Bromine molecules are permanently polar.
        "브로민 분자는 영구적으로 극성이에요.",
        // EN: The π electrons of the C=C bond repel the electrons in Br–Br, inducing a dipole; the nearer Br becomes δ+.
        "C=C 결합의 π 전자가 Br–Br의 전자를 밀어내 쌍극자가 유발되고, 가까운 쪽 Br이 δ+가 돼요.",
        // EN: Bromine molecules split into Br<sup>+</sup> and Br<sup>−</sup> ions in the bottle before they reach the alkene.
        "브로민 분자는 알켄에 닿기 전에 병 속에서 Br<sup>+</sup>와 Br<sup>−</sup> 이온으로 갈라져요.",
        // EN: Ethene is electron-poor, so it attracts the electrons of bromine.
        "에텐은 전자가 부족하므로 브로민의 전자를 끌어당겨요.",
      ],
      hints: [
        // EN: What does a region of high electron density do to nearby electrons?
        "전자 밀도가 높은 영역은 가까이 있는 전자에 어떤 영향을 줄까요?",
      ],
      // EN: <p>As Br<sub>2</sub> approaches the electron-rich C=C bond, its electrons are pushed away. This induces a temporary dipole: Br<sup>δ+</sup>–Br<sup>δ−</sup>. The δ+ end acts as the electrophile.</p>
      solution: "<p>Br<sub>2</sub>가 전자가 풍부한 C=C 결합에 다가가면 그 전자가 밀려나요. 그러면 일시적인 쌍극자 Br<sup>δ+</sup>–Br<sup>δ−</sup>가 유발돼요. δ+ 쪽 끝이 친전자체로 작용해요.</p>",
      misconception: {
        // EN (option A): Two identical atoms share the electrons equally, so Br<sub>2</sub> has no permanent dipole.
        "0": "똑같은 두 원자는 전자를 똑같이 공유하므로 Br<sub>2</sub>에는 영구 쌍극자가 없어요.",
        // EN (option C): The bond only breaks during the reaction, as the π electrons attack. Br<sub>2</sub> is not ionized on its own.
        "2": "π 전자가 공격하는 반응 중에만 결합이 끊어져요. Br<sub>2</sub>는 저절로 이온화되지 않아요.",
        // EN (option D): The C=C bond is a region of high electron density. That is why the alkene is attacked by electrophiles.
        "3": "C=C 결합은 전자 밀도가 높은 영역이에요. 그래서 알켄이 친전자체의 공격을 받아요.",
      },
    },

    // ── r3-4h-q038 · multi · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q038": {
      // EN: <p>Which species act as <strong>electrophiles</strong> in electrophilic addition mechanisms? Select <strong>all</strong> that apply.</p>
      stem: "<p>친전자성 첨가 메커니즘에서 <strong>친전자체</strong>로 작용하는 화학종은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: <span class="chem">H<sup>+</sup><span></span></span> from an acid catalyst
        "산 촉매에서 나온 <span class=\"chem\">H<sup>+</sup><span></span></span>",
        // EN: the δ+ H of <span class="chem">HBr<span></span></span>
        "<span class=\"chem\">HBr<span></span></span>의 δ+ H",
        // EN: <span class="chem">Br<sup>−</sup><span></span></span> formed in the first step
        "첫 단계에서 만들어진 <span class=\"chem\">Br<sup>−</sup><span></span></span>",
        // EN: <span class="chem">H<sub>2</sub>O<span></span></span> in the second step of hydration
        "수화의 둘째 단계에서 <span class=\"chem\">H<sub>2</sub>O<span></span></span>",
        // EN: the δ+ Br of a polarized <span class="chem">Br<sub>2</sub><span></span></span> molecule
        "분극된 <span class=\"chem\">Br<sub>2</sub><span></span></span> 분자의 δ+ Br",
      ],
      hints: [
        // EN: An electrophile accepts a pair of electrons from the C=C bond.
        "친전자체는 C=C 결합의 전자쌍을 받아요.",
      ],
      // EN: <p>Electrophiles accept the π electrons: H<sup>+</sup>, the δ+ H of HBr and the δ+ Br of Br<sub>2</sub>. Br<sup>−</sup> and H<sub>2</sub>O are the nucleophiles of step 2.</p>
      solution: "<p>친전자체는 π 전자를 받아요: H<sup>+</sup>, HBr의 δ+ H, Br<sub>2</sub>의 δ+ Br. Br<sup>−</sup>와 H<sub>2</sub>O는 2단계의 친핵체예요.</p>",
      misconception: {
        // EN (option C): <span class="chem">Br<sup>−</sup><span></span></span> donates a lone pair to the carbocation. It is a nucleophile.
        "2": "<span class=\"chem\">Br<sup>−</sup><span></span></span>는 탄소 양이온에 비공유 전자쌍을 줘요. 친핵체예요.",
        // EN (option D): In the second step water uses a lone pair on O to bond to C<sup>+</sup>. It is a nucleophile there.
        "3": "둘째 단계에서 물은 O의 비공유 전자쌍으로 C<sup>+</sup>와 결합해요. 여기서는 친핵체예요.",
      },
    },

    // ── r3-4h-q039 · order · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q039": {
      // EN: <p>Put the steps of the acid-catalysed addition of water to ethene in order.</p>
      stem: "<p>에텐에 산 촉매로 물이 첨가되는 반응의 단계를 순서대로 놓으세요.</p>",
      options: [
        // EN: The π electrons of C=C attack H<sup>+</sup>, forming a carbocation.
        "C=C의 π 전자가 H<sup>+</sup>를 공격해 탄소 양이온이 만들어져요.",
        // EN: A lone pair on the O of a water molecule forms a bond to C<sup>+</sup>.
        "물 분자 O의 비공유 전자쌍이 C<sup>+</sup>와 결합을 만들어요.",
        // EN: The oxygen now has three bonds and a positive charge.
        "이제 산소에는 결합이 세 개 있고 양전하를 띠어요.",
        // EN: An O–H bond pair moves onto O and H<sup>+</sup> is released.
        "O–H 결합 전자쌍이 O로 이동하고 H<sup>+</sup>가 방출돼요.",
        // EN: Ethanol has formed and the catalyst is regenerated.
        "ethanol이 만들어지고 촉매가 다시 생겨요.",
      ],
      hints: [
        // EN: The electrophile comes first, then the nucleophile.
        "친전자체가 먼저이고, 그다음이 친핵체예요.",
        // EN: The catalyst is given back at the end.
        "촉매는 마지막에 되돌려져요.",
      ],
      // EN: <p>H<sup>+</sup> adds first (carbocation), water adds next (protonated alcohol, CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>), and losing H<sup>+</sup> gives ethanol and regenerates the catalyst.</p>
      solution: "<p>H<sup>+</sup>가 먼저 첨가되고(탄소 양이온), 이어서 물이 첨가되며(양성자가 붙은 알코올, CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>), H<sup>+</sup>를 잃어 ethanol이 되고 촉매가 다시 생겨요.</p>",
    },

    // ── r3-4h-q040 · short · exam · AHL · Reactivity 3.4.11 · 4 marks
    "r3-4h-q040": {
      // EN: <p>Describe the mechanism of the reaction between ethene and bromine. Include what the curly arrows, the intermediate and the product would show.</p>
      stem: "<p>에텐과 브로민의 반응 메커니즘을 서술하시오 (describe). 곡선 화살표, 중간체, 생성물이 무엇을 나타내는지 포함하시오.</p>",
      hints: [
        // EN: Bromine has no permanent dipole. What does the alkene do to it?
        "브로민에는 영구 쌍극자가 없어요. 알켄은 브로민에 어떤 영향을 줄까요?",
        // EN: Two steps; the carbocation is in between.
        "두 단계이고, 그 사이에 탄소 양이온이 있어요.",
      ],
      // EN: <p>The carbocation intermediate is the expected mechanism at this level. A cyclic bromonium ion is not required.</p>
      solution: "<p>이 수준에서는 탄소 양이온 중간체를 메커니즘으로 기대해요. 고리 모양의 브로모늄 이온은 필요하지 않아요.</p>",
      // EN: <p>As Br<sub>2</sub> approaches the C=C bond, a dipole is induced (Br<sup>δ+</sup>–Br<sup>δ−</sup>). A curly arrow goes from the C=C bond to the δ+ Br, and a second arrow goes from the Br–Br bond to the δ− Br. This gives a carbocation, CH<sub>2</sub>BrCH<sub>2</sub><sup>+</sup>, and a bromide ion. A curly arrow from a lone pair on Br<sup>−</sup> to C<sup>+</sup> forms the product, 1,2-dibromoethane, CH<sub>2</sub>BrCH<sub>2</sub>Br.</p>
      answer: "<p>Br<sub>2</sub>가 C=C 결합에 다가가면 쌍극자가 유발돼요(Br<sup>δ+</sup>–Br<sup>δ−</sup>). 곡선 화살표 하나는 C=C 결합에서 δ+ Br로 향하고, 둘째 화살표는 Br–Br 결합에서 δ− Br로 향해요. 그러면 탄소 양이온 CH<sub>2</sub>BrCH<sub>2</sub><sup>+</sup>와 브로민화 이온이 생겨요. Br<sup>−</sup>의 비공유 전자쌍에서 C<sup>+</sup>로 향하는 곡선 화살표로 생성물인 1,2-dibromoethane, CH<sub>2</sub>BrCH<sub>2</sub>Br이 만들어져요.</p>",
      markscheme: [
        // EN: Induced dipole in Br₂ / δ+ and δ− shown; curly arrow from C=C bond to the δ+ Br.
        "Br₂에 유발 쌍극자 / δ+와 δ−를 표시한다. C=C 결합에서 δ+ Br로 향하는 곡선 화살표.",
        // EN: Curly arrow from the Br–Br bond to the other Br.
        "Br–Br 결합에서 다른 Br로 향하는 곡선 화살표.",
        // EN: Carbocation intermediate CH₂BrCH₂⁺ (+ on the correct carbon) and Br⁻.
        "탄소 양이온 중간체 CH₂BrCH₂⁺(+가 알맞은 탄소에 있음)와 Br⁻.",
        // EN: Curly arrow from a lone pair on Br⁻ to C⁺, giving CH₂BrCH₂Br.
        "Br⁻의 비공유 전자쌍에서 C⁺로 향하는 곡선 화살표, 그 결과 CH₂BrCH₂Br.",
      ],
    },

    // ── r3-4h-q041 · mcq · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q041": {
      // EN: <p>Ethene reacts with steam in the presence of an acid catalyst. What is the role of <span class="chem">H+</span> in the mechanism?</p>
      stem: "<p>에텐이 산 촉매 존재 하에서 수증기와 반응해요. 이 메커니즘에서 <span class=\"chem\">H+</span>의 역할은 무엇인가요?</p>",
      options: [
        // EN: It is the electrophile in the first step and is regenerated in the last step, so it acts as a catalyst.
        "첫 단계에서 친전자체이고 마지막 단계에서 다시 만들어지므로 촉매로 작용해요.",
        // EN: It is the nucleophile that attacks the carbocation.
        "탄소 양이온을 공격하는 친핵체예요.",
        // EN: It is used up, so it is a reactant, not a catalyst.
        "소모되므로 촉매가 아니라 반응물이에요.",
        // EN: It removes a hydride ion from ethene to start the reaction.
        "반응을 시작하려고 에텐에서 하이드라이드 이온을 떼어 내요.",
      ],
      hints: [
        // EN: Follow H<sup>+</sup> through every step.
        "H<sup>+</sup>를 모든 단계에 걸쳐 따라가 보세요.",
      ],
      // EN: <p>Step 1: C=C attacks H<sup>+</sup> (electrophile). Step 2: water attacks C<sup>+</sup>. Step 3: the protonated alcohol loses H<sup>+</sup>. One H<sup>+</sup> in, one H<sup>+</sup> out: a catalyst.</p>
      solution: "<p>1단계: C=C가 H<sup>+</sup>(친전자체)를 공격해요. 2단계: 물이 C<sup>+</sup>를 공격해요. 3단계: 양성자가 붙은 알코올이 H<sup>+</sup>를 잃어요. H<sup>+</sup> 하나가 들어가고 H<sup>+</sup> 하나가 나오므로 촉매예요.</p>",
      misconception: {
        // EN (option B): <span class="chem">H<sup>+</sup><span></span></span> has no electron pair to give. Water is the nucleophile.
        "1": "<span class=\"chem\">H<sup>+</sup><span></span></span>에는 줄 전자쌍이 없어요. 친핵체는 물이에요.",
        // EN (option C): H<sup>+</sup> is released again when the protonated alcohol loses a proton.
        "2": "양성자가 붙은 알코올이 양성자를 잃을 때 H<sup>+</sup>는 다시 방출돼요.",
        // EN (option D): Nothing is removed from ethene. The π electrons attack H<sup>+</sup>.
        "3": "에텐에서 떼어 내는 것은 없어요. π 전자가 H<sup>+</sup>를 공격해요.",
      },
    },

    // ── r3-4h-q042 · numeric · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q042": {
      // EN: <p>How many curly arrows are needed to show the complete mechanism of the reaction between ethene and hydrogen bromide?</p>
      stem: "<p>에텐과 브로민화 수소의 반응 메커니즘 전체를 나타내려면 곡선 화살표가 몇 개 필요한가요?</p>",
      hints: [
        // EN: Step 1 has two arrows: one makes a bond, one breaks a bond.
        "1단계에는 화살표가 두 개 있어요. 하나는 결합을 만들고, 하나는 결합을 끊어요.",
        // EN: Step 2 has one arrow.
        "2단계에는 화살표가 한 개 있어요.",
      ],
      // EN: <ul><li>Arrow 1: C=C bond → H.</li><li>Arrow 2: H–Br bond → Br.</li><li>Arrow 3: lone pair on Br<sup>−</sup> → C<sup>+</sup>.</li></ul><p>Total: <strong>3</strong>.</p>
      solution: "<ul><li>화살표 1: C=C 결합 → H.</li><li>화살표 2: H–Br 결합 → Br.</li><li>화살표 3: Br<sup>−</sup>의 비공유 전자쌍 → C<sup>+</sup>.</li></ul><p>합계: <strong>3</strong>.</p>",
      // EN: arrows
      unit: "개",
    },

    // ── r3-4h-q043 · order · foundation · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q043": {
      // EN: <p>Put these carbocations in order of stability, <strong>least stable first</strong>.</p>
      stem: "<p>다음 탄소 양이온을 안정성이 <strong>가장 낮은 것부터</strong> 순서대로 놓으세요.</p>",
      options: [
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup><span></span></span> (positive charge on the end carbon)
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup><span></span></span> (양전하가 끝 탄소에 있음)",
        // EN: <span class="chem">CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub><span></span></span> (positive charge on the middle carbon)
        "<span class=\"chem\">CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub><span></span></span> (양전하가 가운데 탄소에 있음)",
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup><span></span></span>
        "<span class=\"chem\">(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup><span></span></span>",
      ],
      hints: [
        // EN: Count the alkyl groups on the positive carbon.
        "양전하를 띤 탄소에 붙은 알킬기의 수를 세어 보세요.",
        // EN: More alkyl groups, more stable.
        "알킬기가 많을수록 더 안정해요.",
      ],
      // EN: <p>Primary (1 alkyl group) &lt; secondary (2) &lt; tertiary (3). Alkyl groups push electron density towards C<sup>+</sup> and spread the charge.</p>
      solution: "<p>1차(알킬기 1개) &lt; 2차(2개) &lt; 3차(3개). 알킬기는 C<sup>+</sup> 쪽으로 전자 밀도를 밀어 주고 전하를 퍼뜨려요.</p>",
    },

    // ── r3-4h-q044 · mcq · foundation · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q044": {
      // EN: <p>What is the major product when propene reacts with hydrogen bromide?</p>
      stem: "<p>propene이 브로민화 수소와 반응할 때의 주 생성물은 무엇인가요?</p>",
      options: [
        // EN: 1-bromopropane
        "1-bromopropane",
        // EN: 2-bromopropane
        "2-bromopropane",
        // EN: 1,2-dibromopropane
        "1,2-dibromopropane",
        // EN: propan-2-ol
        "propan-2-ol",
      ],
      hints: [
        // EN: Which carbocation forms when H adds to the CH<sub>2</sub> end?
        "H가 CH<sub>2</sub> 끝에 붙으면 어떤 탄소 양이온이 만들어질까요?",
      ],
      // EN: <p>H adds to the CH<sub>2</sub> carbon, giving the secondary carbocation CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>. Br<sup>−</sup> bonds to it, giving 2-bromopropane, CH<sub>3</sub>CHBrCH<sub>3</sub>.</p>
      solution: "<p>H가 CH<sub>2</sub> 탄소에 붙어 2차 탄소 양이온 CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>가 만들어져요. Br<sup>−</sup>가 여기에 결합해 2-bromopropane, CH<sub>3</sub>CHBrCH<sub>3</sub>가 생겨요.</p>",
      misconception: {
        // EN (option A): 1-bromopropane forms through the primary carbocation, which is less stable. It is only the minor product.
        "0": "1-bromopropane은 덜 안정한 1차 탄소 양이온을 거쳐 만들어져요. 부 생성물일 뿐이에요.",
        // EN (option C): Two Br atoms add when the reagent is Br<sub>2</sub>. HBr adds one H and one Br.
        "2": "시약이 Br<sub>2</sub>일 때 Br 원자 두 개가 첨가돼요. HBr은 H 하나와 Br 하나를 첨가해요.",
        // EN (option D): An alcohol forms with water and an acid catalyst, not with HBr.
        "3": "알코올은 HBr이 아니라 물과 산 촉매로 만들어져요.",
      },
    },

    // ── r3-4h-q045 · mcq · exam · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q045": {
      // EN: <p>Why is a tertiary carbocation more stable than a primary carbocation?</p>
      stem: "<p>3차 탄소 양이온이 1차 탄소 양이온보다 더 안정한 까닭은 무엇인가요?</p>",
      options: [
        // EN: Its three alkyl groups withdraw electron density from the positive carbon.
        "알킬기 세 개가 양전하를 띤 탄소에서 전자 밀도를 끌어당겨요.",
        // EN: Its three alkyl groups release electron density towards the positive carbon, spreading the charge.
        "알킬기 세 개가 양전하를 띤 탄소 쪽으로 전자 밀도를 밀어 주어 전하를 퍼뜨려요.",
        // EN: It has more hydrogen atoms on the positive carbon to share the charge.
        "양전하를 띤 탄소에 수소 원자가 더 많아서 전하를 나눠 가져요.",
        // EN: It has a larger positive charge, so it attracts nucleophiles more strongly.
        "양전하가 더 커서 친핵체를 더 세게 끌어당겨요.",
      ],
      hints: [
        // EN: Think about the inductive effect of alkyl groups.
        "알킬기의 유도 효과를 생각해 보세요.",
      ],
      // EN: <p>Alkyl groups push electron density along their σ bonds towards C<sup>+</sup> (positive inductive effect). Three alkyl groups spread the positive charge more than one, so the tertiary carbocation is more stable.</p>
      solution: "<p>알킬기는 σ 결합을 따라 C<sup>+</sup> 쪽으로 전자 밀도를 밀어 줘요(양의 유도 효과). 알킬기 세 개는 하나보다 양전하를 더 많이 퍼뜨리므로 3차 탄소 양이온이 더 안정해요.</p>",
      misconception: {
        // EN (option A): The direction is reversed. Alkyl groups are electron-releasing (positive inductive effect).
        "0": "방향이 반대예요. 알킬기는 전자를 내어 주는 성질이 있어요(양의 유도 효과).",
        // EN (option C): A tertiary carbocation has no H atoms on the positive carbon. It is the alkyl groups that stabilize it.
        "2": "3차 탄소 양이온은 양전하를 띤 탄소에 H 원자가 없어요. 안정화하는 것은 알킬기예요.",
        // EN (option D): Every carbocation here carries a charge of +1. Stability comes from how well the charge is spread.
        "3": "여기 있는 탄소 양이온은 모두 전하가 +1이에요. 안정성은 전하가 얼마나 잘 퍼지느냐에서 나와요.",
      },
    },

    // ── r3-4h-q046 · short · exam · AHL · Reactivity 3.4.12 · 3 marks
    "r3-4h-q046": {
      // EN: <p>2-methylpropene, <span class="chem">CH2=C(CH3)2</span>, reacts with hydrogen chloride. Predict the major product and explain why it is formed.</p>
      stem: "<p>2-methylpropene, <span class=\"chem\">CH2=C(CH3)2</span>이 염화 수소와 반응해요. 주 생성물을 예측하고 (predict) 그것이 만들어지는 까닭을 설명하시오 (explain).</p>",
      hints: [
        // EN: Draw both carbocations.
        "두 탄소 양이온을 모두 그려 보세요.",
        // EN: Which one has more alkyl groups on C<sup>+</sup>?
        "어느 쪽 C<sup>+</sup>에 알킬기가 더 많이 붙어 있나요?",
      ],
      // EN: <p>Naming a rule earns nothing here; the marks are for the carbocation reasoning.</p>
      solution: "<p>여기서는 규칙의 이름을 쓴다고 점수를 받지 못해요. 점수는 탄소 양이온에 기반한 설명에 주어져요.</p>",
      // EN: <p>Major product: 2-chloro-2-methylpropane, (CH<sub>3</sub>)<sub>3</sub>CCl. When H adds to the CH<sub>2</sub> carbon, the tertiary carbocation (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> forms. The other carbocation would be primary, <sup>+</sup>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>. The tertiary carbocation is more stable because its three alkyl groups push electron density towards C<sup>+</sup> (positive inductive effect), so it forms preferentially and Cl<sup>−</sup> bonds to it.</p>
      answer: "<p>주 생성물: 2-chloro-2-methylpropane, (CH<sub>3</sub>)<sub>3</sub>CCl. H가 CH<sub>2</sub> 탄소에 붙으면 3차 탄소 양이온 (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>가 만들어져요. 다른 탄소 양이온은 1차인 <sup>+</sup>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>가 돼요. 3차 탄소 양이온은 알킬기 세 개가 C<sup>+</sup> 쪽으로 전자 밀도를 밀어 주므로(양의 유도 효과) 더 안정해서 우선적으로 만들어지고, Cl<sup>−</sup>가 여기에 결합해요.</p>",
      markscheme: [
        // EN: 2-chloro-2-methylpropane / (CH₃)₃CCl.
        "2-chloro-2-methylpropane / (CH₃)₃CCl.",
        // EN: Formed through the tertiary carbocation (CH₃)₃C⁺ (rather than the primary one).
        "(1차 탄소 양이온이 아니라) 3차 탄소 양이온 (CH₃)₃C⁺를 거쳐 만들어진다.",
        // EN: Tertiary carbocation more stable: three alkyl groups release electron density / positive inductive effect.
        "3차 탄소 양이온이 더 안정하다. 알킬기 세 개가 전자 밀도를 내어 준다 / 양의 유도 효과.",
      ],
    },

    // ── r3-4h-q047 · mcq · exam · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q047": {
      // EN: <p>2-methylbut-2-ene, <span class="chem">(CH3)2C=CHCH3</span>, reacts with steam in the presence of an acid catalyst. What is the major product?</p>
      stem: "<p>2-methylbut-2-ene, <span class=\"chem\">(CH3)2C=CHCH3</span>이 산 촉매 존재 하에서 수증기와 반응해요. 주 생성물은 무엇인가요?</p>",
      options: [
        // EN: 3-methylbutan-2-ol
        "3-methylbutan-2-ol",
        // EN: 2-methylbutan-1-ol
        "2-methylbutan-1-ol",
        // EN: 2-methylbutan-2-ol
        "2-methylbutan-2-ol",
        // EN: 2-methylbutane
        "2-methylbutane",
      ],
      hints: [
        // EN: Which carbon of the C=C carries two methyl groups?
        "C=C의 어느 탄소에 메틸기가 두 개 붙어 있나요?",
        // EN: Put the + on that carbon. What type of carbocation is it?
        "그 탄소에 +를 두세요. 어떤 종류의 탄소 양이온인가요?",
      ],
      // EN: <p>H<sup>+</sup> adds to the CH carbon, leaving the + on the carbon bonded to two CH<sub>3</sub> groups and one CH<sub>2</sub>CH<sub>3</sub> group, a tertiary carbocation. Water bonds there: (CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub>, 2-methylbutan-2-ol.</p>
      solution: "<p>H<sup>+</sup>가 CH 탄소에 붙어, +는 CH<sub>3</sub>기 두 개와 CH<sub>2</sub>CH<sub>3</sub>기 하나가 결합한 탄소에 남아요. 3차 탄소 양이온이에요. 물이 여기에 결합해 (CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub>, 2-methylbutan-2-ol이 생겨요.</p>",
      misconception: {
        // EN (option A): This forms through the secondary carbocation (H added to the C(CH<sub>3</sub>)<sub>2</sub> carbon). The tertiary carbocation is more stable.
        "0": "이것은 2차 탄소 양이온(H가 C(CH<sub>3</sub>)<sub>2</sub> 탄소에 붙음)을 거쳐 만들어져요. 3차 탄소 양이온이 더 안정해요.",
        // EN (option B): Neither carbon of the C=C is C1, so no primary alcohol can form here.
        "1": "C=C의 두 탄소 중 어느 것도 C1이 아니므로 여기서는 1차 알코올이 만들어질 수 없어요.",
        // EN (option D): Adding H<sub>2</sub> (hydrogenation) would give the alkane. Water adds H and OH.
        "3": "H<sub>2</sub>를 첨가하면(수소화) 알케인이 생겨요. 물은 H와 OH를 첨가해요.",
      },
    },

    // ── r3-4h-q048 · multi · challenge · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q048": {
      // EN: <p>But-1-ene reacts with hydrogen bromide. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>but-1-ene이 브로민화 수소와 반응해요. 옳은 설명은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: The major product is 2-bromobutane.
        "주 생성물은 2-bromobutane이에요.",
        // EN: The major product contains a chiral carbon atom.
        "주 생성물에는 카이랄 탄소 원자가 있어요.",
        // EN: The major product forms as a racemic mixture, because Br<sup>−</sup> can attack the planar carbocation from either face.
        "Br<sup>−</sup>가 평면 탄소 양이온의 어느 면에서든 공격할 수 있으므로 주 생성물은 라세미 혼합물로 만들어져요.",
        // EN: The major product forms through a primary carbocation.
        "주 생성물은 1차 탄소 양이온을 거쳐 만들어져요.",
        // EN: The minor product, 1-bromobutane, is chiral.
        "부 생성물인 1-bromobutane은 카이랄이에요.",
      ],
      hints: [
        // EN: Find the major product first.
        "먼저 주 생성물을 찾으세요.",
        // EN: Does C2 of 2-bromobutane have four different groups? What shape is the carbocation?
        "2-bromobutane의 C2에는 서로 다른 원자단이 네 개 있나요? 탄소 양이온은 어떤 모양일까요?",
      ],
      // EN: <p>H adds to C1, giving the secondary carbocation; Br<sup>−</sup> gives 2-bromobutane. C2 carries H, Br, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>, so it is chiral. The carbocation is planar, so both faces are attacked equally: a racemic mixture.</p>
      solution: "<p>H가 C1에 붙어 2차 탄소 양이온이 만들어지고, Br<sup>−</sup>가 결합해 2-bromobutane이 생겨요. C2에는 H, Br, CH<sub>3</sub>, CH<sub>2</sub>CH<sub>3</sub>가 붙어 있으므로 카이랄이에요. 탄소 양이온은 평면이므로 양쪽 면이 똑같이 공격을 받아 라세미 혼합물이 생겨요.</p>",
      misconception: {
        // EN (option D): The major product comes from the secondary carbocation, CH<sub>3</sub>C<sup>+</sup>HCH<sub>2</sub>CH<sub>3</sub>.
        "3": "주 생성물은 2차 탄소 양이온 CH<sub>3</sub>C<sup>+</sup>HCH<sub>2</sub>CH<sub>3</sub>에서 만들어져요.",
        // EN (option E): In 1-bromobutane every carbon has at least two identical groups (two H atoms), so it has no chiral carbon.
        "4": "1-bromobutane에서는 모든 탄소에 같은 원자단(H 원자 두 개)이 적어도 둘 있으므로 카이랄 탄소가 없어요.",
      },
    },

    // ── r3-4h-q049 · short · challenge · AHL · Reactivity 3.4.12 · 4 marks
    "r3-4h-q049": {
      // EN: <p>A chemist wants to make 2-methylpropan-2-ol from 2-methylpropene in two steps, with a halogenoalkane in between.</p><p>(a) State the reagents for each step and the halogenoalkane formed. (b) Identify the substitution mechanism in step 2 and explain your choice.</p>
      stem: "<p>한 화학자가 2-methylpropene으로부터 2-methylpropan-2-ol을, 중간에 할로젠화 알케인을 거쳐 두 단계로 만들려고 해요.</p><p>(a) 각 단계의 시약과 만들어지는 할로젠화 알케인을 쓰시오 (state). (b) 2단계의 치환 메커니즘을 찾고 (identify) 그렇게 고른 까닭을 설명하시오 (explain).</p>",
      hints: [
        // EN: Step 1 is an electrophilic addition to an unsymmetrical alkene.
        "1단계는 비대칭 알켄에 대한 친전자성 첨가예요.",
        // EN: Classify the halogenoalkane before choosing SN1 or SN2.
        "SN1과 SN2 중에서 고르기 전에 할로젠화 알케인의 종류를 분류하세요.",
      ],
      // EN: <p>Both steps go through the same tertiary carbocation, (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>. The direct route, steam with an acid catalyst, gives the same alcohol in one step.</p>
      solution: "<p>두 단계 모두 같은 3차 탄소 양이온 (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>를 거쳐요. 수증기와 산 촉매를 쓰는 직접 경로는 같은 알코올을 한 단계로 만들어요.</p>",
      // EN: <p>(a) Step 1: HBr (or HCl) adds to 2-methylpropene, giving 2-bromo-2-methylpropane (major product, via the tertiary carbocation). Step 2: warm with aqueous NaOH (OH<sup>−</sup>), giving 2-methylpropan-2-ol. (b) SN1: the halogenoalkane is tertiary, so it forms a stable tertiary carbocation (inductive effect of three alkyl groups), and the crowded carbon blocks back-side attack.</p>
      answer: "<p>(a) 1단계: HBr(또는 HCl)이 2-methylpropene에 첨가되어 2-bromo-2-methylpropane이 생겨요(3차 탄소 양이온을 거치는 주 생성물). 2단계: NaOH 수용액(OH<sup>−</sup>)과 함께 가열하면 2-methylpropan-2-ol이 생겨요. (b) SN1: 이 할로젠화 알케인은 3차이므로 안정한 3차 탄소 양이온(알킬기 세 개의 유도 효과)을 만들고, 붐비는 탄소가 뒤쪽 공격을 막아요.</p>",
      markscheme: [
        // EN: Step 1: HBr/HCl, giving 2-bromo- (or 2-chloro-) 2-methylpropane.
        "1단계: HBr/HCl, 2-bromo- (또는 2-chloro-) 2-methylpropane이 생긴다.",
        // EN: Step 2: aqueous NaOH / OH⁻(aq) (warm).
        "2단계: NaOH 수용액 / OH⁻(aq) (가열).",
        // EN: SN1.
        "SN1.",
        // EN: Tertiary halogenoalkane: stable tertiary carbocation / steric hindrance prevents SN2.
        "3차 할로젠화 알케인: 안정한 3차 탄소 양이온 / 입체 장애가 SN2를 막는다.",
      ],
    },

    // ── r3-4h-q050 · mcq · foundation · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q050": {
      // EN: <p>What type of reaction occurs between benzene and a positively charged electrophile, E<sup>+</sup>?</p>
      stem: "<p>벤젠이 양전하를 띤 친전자체 E<sup>+</sup>와 일으키는 반응은 어떤 종류인가요?</p>",
      options: [
        // EN: Electrophilic substitution
        "친전자성 치환",
        // EN: Electrophilic addition
        "친전자성 첨가",
        // EN: Nucleophilic substitution
        "친핵성 치환",
        // EN: Radical substitution
        "라디칼 치환",
      ],
      hints: [
        // EN: Benzene is electron-rich.
        "벤젠은 전자가 풍부해요.",
        // EN: What happens to the delocalized ring?
        "비편재화된 고리는 어떻게 될까요?",
      ],
      // EN: <p>The electron-rich ring attacks the electrophile and then loses H<sup>+</sup>, restoring the ring: electrophilic substitution.</p>
      solution: "<p>전자가 풍부한 고리가 친전자체를 공격한 다음 H<sup>+</sup>를 잃어 고리가 되살아나요: 친전자성 치환.</p>",
      misconception: {
        // EN (option B): Addition would destroy the delocalized ring. Benzene keeps it by swapping an H for E.
        "1": "첨가가 일어나면 비편재화된 고리가 깨져요. 벤젠은 H를 E로 바꾸어 고리를 지켜요.",
        // EN (option C): Benzene is attacked by an electrophile (it donates the electrons), not by a nucleophile.
        "2": "벤젠은 (전자를 주는 쪽이므로) 친핵체가 아니라 친전자체의 공격을 받아요.",
        // EN (option D): E<sup>+</sup> is a charged species and the electrons move in pairs; no radicals are involved.
        "3": "E<sup>+</sup>는 전하를 띤 화학종이고 전자는 쌍으로 이동해요. 라디칼은 관여하지 않아요.",
      },
    },

    // ── r3-4h-q051 · mcq · foundation · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q051": {
      // EN: <p>Why does benzene undergo substitution rather than addition?</p>
      stem: "<p>벤젠은 왜 첨가가 아니라 치환 반응을 하나요?</p>",
      options: [
        // EN: Benzene has no π electrons, so it cannot add.
        "벤젠에는 π 전자가 없어서 첨가할 수 없어요.",
        // EN: Substitution keeps the delocalized π system, which makes benzene especially stable.
        "치환은 벤젠을 특히 안정하게 만드는 비편재화된 π 계를 유지해요.",
        // EN: Addition would need a nucleophile, which benzene cannot provide.
        "첨가에는 친핵체가 필요한데 벤젠은 친핵체를 제공할 수 없어요.",
        // EN: Benzene contains three separate C=C bonds that are too strong to break.
        "벤젠에는 독립된 C=C 결합 세 개가 있는데 너무 강해서 끊을 수 없어요.",
      ],
      hints: [
        // EN: Think about the stability that delocalization gives (Structure 2.2).
        "비편재화가 주는 안정성을 생각해 보세요(Structure 2.2).",
      ],
      // EN: <p>Delocalization makes benzene more stable than a ring with three separate C=C bonds. Addition would lose this stability; substitution restores the delocalized ring in the final step.</p>
      solution: "<p>비편재화는 벤젠을 독립된 C=C 결합 세 개를 가진 고리보다 더 안정하게 만들어요. 첨가하면 이 안정성을 잃지만, 치환은 마지막 단계에서 비편재화된 고리를 되살려요.</p>",
      misconception: {
        // EN (option A): Benzene has six delocalized π electrons. They are what the electrophile is attracted to.
        "0": "벤젠에는 비편재화된 π 전자가 여섯 개 있어요. 친전자체는 그 전자에 끌려요.",
        // EN (option C): The ring itself provides the electron pair. The problem with addition is losing delocalization.
        "2": "고리 자체가 전자쌍을 제공해요. 첨가의 문제는 비편재화를 잃는다는 점이에요.",
        // EN (option D): Benzene does not contain separate C=C bonds; its π electrons are delocalized over the whole ring.
        "3": "벤젠에는 독립된 C=C 결합이 없어요. π 전자는 고리 전체에 비편재화되어 있어요.",
      },
    },

    // ── r3-4h-q052 · mcq · exam · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q052": {
      // EN: <p>Which statement describes the intermediate in the reaction of benzene with E<sup>+</sup>?</p>
      stem: "<p>벤젠이 E<sup>+</sup>와 반응할 때의 중간체를 옳게 설명한 것은 어느 것인가요?</p>",
      options: [
        // EN: The ring of six delocalized π electrons is intact and E carries the positive charge.
        "비편재화된 π 전자 여섯 개의 고리가 그대로 있고, E가 양전하를 띠어요.",
        // EN: It is a negative ion, because benzene has gained a pair of electrons.
        "벤젠이 전자쌍 하나를 얻었으므로 음이온이에요.",
        // EN: One carbon is bonded to both H and E; the positive charge is delocalized over the other five carbons.
        "한 탄소가 H와 E에 모두 결합해 있고, 양전하는 나머지 탄소 다섯 개에 비편재화되어 있어요.",
        // EN: It is a radical, because one electron from the ring moved to E.
        "고리의 전자 하나가 E로 이동했으므로 라디칼이에요.",
      ],
      hints: [
        // EN: Two of the six π electrons are now in the C–E bond.
        "π 전자 여섯 개 중 두 개는 이제 C–E 결합에 있어요.",
      ],
      // EN: <p>The intermediate has an sp<sup>3</sup> carbon bonded to H and E. Four π electrons and the + charge are spread over the other five carbons (the horseshoe).</p>
      solution: "<p>중간체에는 H와 E가 결합한 sp<sup>3</sup> 탄소가 있어요. π 전자 네 개와 + 전하는 나머지 탄소 다섯 개에 퍼져 있어요(말굽 모양).</p>",
      misconception: {
        // EN (option A): Two π electrons formed the C–E bond, so the full delocalized ring cannot be intact. Draw a horseshoe, not a full circle.
        "0": "π 전자 두 개가 C–E 결합을 만들었으므로 완전한 비편재화 고리가 그대로일 수 없어요. 완전한 원이 아니라 말굽 모양으로 그리세요.",
        // EN (option B): Benzene gave a pair of electrons to E<sup>+</sup>, so the intermediate carries the + charge.
        "1": "벤젠이 E<sup>+</sup>에 전자쌍을 주었으므로 중간체가 + 전하를 띠어요.",
        // EN (option D): A pair of electrons moved (a full curly arrow), so no unpaired electron is formed.
        "3": "전자쌍이 이동했으므로(온전한 곡선 화살표) 홀전자는 생기지 않아요.",
      },
    },

    // ── r3-4h-q053 · short · exam · AHL · Reactivity 3.4.13 · 4 marks
    "r3-4h-q053": {
      // EN: <p>Describe the mechanism of the reaction between benzene and an electrophile E<sup>+</sup>. State what the curly arrows, the intermediate and the products would show.</p>
      stem: "<p>벤젠과 친전자체 E<sup>+</sup>의 반응 메커니즘을 서술하시오 (describe). 곡선 화살표, 중간체, 생성물이 무엇을 나타내는지 쓰시오.</p>",
      hints: [
        // EN: Three stages: attack, intermediate, restore the ring.
        "세 단계예요: 공격, 중간체, 고리 되살리기.",
        // EN: Where does the H go?
        "H는 어디로 갈까요?",
      ],
      // EN: <p>A common lost mark: drawing a full circle in the intermediate. The carbon bonded to H and E is no longer part of the delocalized system.</p>
      solution: "<p>흔히 점수를 잃는 부분: 중간체에 완전한 원을 그리는 것. H와 E가 결합한 탄소는 더 이상 비편재화 계에 속하지 않아요.</p>",
      // EN: <p>A curly arrow goes from the delocalized π ring (inside the circle) to E<sup>+</sup>. The intermediate has E and H on the same carbon, with a horseshoe-shaped partial ring (open towards that carbon) and a + charge inside it. A curly arrow goes from the C–H bond back into the ring. The products are C<sub>6</sub>H<sub>5</sub>E and H<sup>+</sup>.</p>
      answer: "<p>곡선 화살표 하나는 비편재화된 π 고리(원 안)에서 E<sup>+</sup>로 향해요. 중간체에서는 E와 H가 같은 탄소에 있고, 그 탄소 쪽이 열린 말굽 모양의 부분 고리 안에 + 전하가 있어요. 곡선 화살표 하나는 C–H 결합에서 고리 안으로 되돌아가요. 생성물은 C<sub>6</sub>H<sub>5</sub>E와 H<sup>+</sup>예요.</p>",
      markscheme: [
        // EN: Curly arrow from the delocalized ring / π electrons to E⁺.
        "비편재화된 고리 / π 전자에서 E⁺로 향하는 곡선 화살표.",
        // EN: Intermediate: horseshoe (partial delocalization) with + charge, H and E on the same carbon.
        "중간체: + 전하가 있는 말굽 모양(부분 비편재화), H와 E가 같은 탄소에 있다.",
        // EN: Curly arrow from the C–H bond into the ring.
        "C–H 결합에서 고리 안으로 향하는 곡선 화살표.",
        // EN: Products C₆H₅E and H⁺.
        "생성물 C₆H₅E와 H⁺.",
      ],
    },

    // ── r3-4h-q054 · mcq · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q054": {
      // EN: <p>In the nitration of benzene, a mixture of concentrated nitric acid and concentrated sulfuric acid is used. Which species is the electrophile that attacks the ring?</p>
      stem: "<p>벤젠의 나이트로화에는 진한 질산과 진한 황산의 혼합물을 써요. 고리를 공격하는 친전자체는 어느 화학종인가요?</p>",
      options: [
        // EN: <span class="chem">NO<sub>2</sub><sup>+</sup><span></span></span>
        "<span class=\"chem\">NO<sub>2</sub><sup>+</sup><span></span></span>",
        // EN: <span class="chem">NO<sub>3</sub><sup>−</sup><span></span></span>
        "<span class=\"chem\">NO<sub>3</sub><sup>−</sup><span></span></span>",
        // EN: <span class="chem">HNO<sub>3</sub><span></span></span>
        "<span class=\"chem\">HNO<sub>3</sub><span></span></span>",
        // EN: <span class="chem">HSO<sub>4</sub><sup>−</sup><span></span></span>
        "<span class=\"chem\">HSO<sub>4</sub><sup>−</sup><span></span></span>",
      ],
      hints: [
        // EN: An electrophile is attracted to electrons. Which species is positive?
        "친전자체는 전자에 끌려요. 어느 화학종이 양전하를 띠나요?",
      ],
      // EN: <p>The nitronium ion, NO<sub>2</sub><sup>+</sup>, forms in the acid mixture: <span class="chem">HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-</span>. It attacks the ring as E<sup>+</sup>. The product is nitrobenzene, C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub>.</p>
      solution: "<p>나이트로늄 이온 NO<sub>2</sub><sup>+</sup>가 산 혼합물에서 만들어져요: <span class=\"chem\">HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-</span>. 이것이 E<sup>+</sup>로서 고리를 공격해요. 생성물은 nitrobenzene, C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub>예요.</p>",
      misconception: {
        // EN (option B): The nitrate ion is negative. It would be repelled by the electron-rich ring, not attracted to it.
        "1": "질산 이온은 음전하를 띠어요. 전자가 풍부한 고리에 끌리지 않고 밀려날 거예요.",
        // EN (option C): Nitric acid is a neutral molecule. In the mixture it is converted into a positive ion that is a much stronger electrophile.
        "2": "질산은 중성 분자예요. 혼합물 속에서 훨씬 센 친전자체인 양이온으로 바뀌어요.",
        // EN (option D): The hydrogensulfate ion is negative. In the last step it can take the H<sup>+</sup> released by the intermediate.
        "3": "황산 수소 이온은 음전하를 띠어요. 마지막 단계에서 중간체가 내놓은 H<sup>+</sup>를 받을 수 있어요.",
      },
    },

    // ── r3-4h-q055 · order · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q055": {
      // EN: <p>Put these events in the nitration of benzene in order.</p>
      stem: "<p>벤젠의 나이트로화에서 일어나는 일을 순서대로 놓으세요.</p>",
      options: [
        // EN: Concentrated sulfuric acid reacts with nitric acid to produce NO<sub>2</sub><sup>+</sup>.
        "진한 황산이 질산과 반응해 NO<sub>2</sub><sup>+</sup>를 만들어요.",
        // EN: The delocalized π electrons of the ring attack NO<sub>2</sub><sup>+</sup>.
        "고리의 비편재화된 π 전자가 NO<sub>2</sub><sup>+</sup>를 공격해요.",
        // EN: A positively charged intermediate forms, with H and NO<sub>2</sub> on the same carbon.
        "H와 NO<sub>2</sub>가 같은 탄소에 있는, 양전하를 띤 중간체가 만들어져요.",
        // EN: The C–H bond pair moves into the ring and H<sup>+</sup> is lost.
        "C–H 결합 전자쌍이 고리 안으로 이동하고 H<sup>+</sup>가 떨어져 나가요.",
        // EN: Nitrobenzene forms and the delocalized ring is restored.
        "nitrobenzene이 만들어지고 비편재화된 고리가 되살아나요.",
      ],
      hints: [
        // EN: The electrophile must exist before it can be attacked.
        "친전자체는 공격받기 전에 먼저 만들어져 있어야 해요.",
      ],
      // EN: <p>Form the electrophile → attack by the ring → intermediate → loss of H<sup>+</sup> → product with the ring restored.</p>
      solution: "<p>친전자체 생성 → 고리의 공격 → 중간체 → H<sup>+</sup>의 이탈 → 고리가 되살아난 생성물.</p>",
    },

    // ── r3-4h-q056 · multi · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q056": {
      // EN: <p>Compare the reaction of benzene with E<sup>+</sup> and the reaction of ethene with HBr. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>벤젠과 E<sup>+</sup>의 반응을 에텐과 HBr의 반응과 비교해요. 옳은 설명은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: In both, the first curly arrow starts at π electrons.
        "둘 다 첫 번째 곡선 화살표가 π 전자에서 출발해요.",
        // EN: In both, the intermediate carries a positive charge.
        "둘 다 중간체가 양전하를 띠어요.",
        // EN: In both, the final step is attack by a nucleophile on the intermediate.
        "둘 다 마지막 단계가 중간체에 대한 친핵체의 공격이에요.",
        // EN: Both are addition reactions.
        "둘 다 첨가 반응이에요.",
        // EN: In both, the organic reactant acts as a Lewis base in the first step.
        "둘 다 첫 단계에서 유기 반응물이 루이스 염기로 작용해요.",
      ],
      hints: [
        // EN: What does each intermediate do next?
        "각 중간체는 다음에 어떻게 될까요?",
      ],
      // EN: <p>Both start with π electrons attacking an electrophile (the organic molecule is the Lewis base) and give a positive intermediate. Then ethene's carbocation adds Br<sup>−</sup> (addition), while benzene's intermediate loses H<sup>+</sup> (substitution).</p>
      solution: "<p>둘 다 π 전자가 친전자체를 공격하며 시작하고(유기 분자가 루이스 염기), 양전하를 띤 중간체를 만들어요. 그다음 에텐의 탄소 양이온은 Br<sup>−</sup>를 첨가하고(첨가), 벤젠의 중간체는 H<sup>+</sup>를 잃어요(치환).</p>",
      misconception: {
        // EN (option C): For benzene the final step is the loss of H<sup>+</sup> from the intermediate, which restores the ring. No nucleophile adds.
        "2": "벤젠에서 마지막 단계는 중간체에서 H<sup>+</sup>가 떨어져 나가 고리가 되살아나는 것이에요. 친핵체는 첨가되지 않아요.",
        // EN (option D): Benzene undergoes substitution: E replaces H.
        "3": "벤젠은 치환 반응을 해요. E가 H를 대신해요.",
      },
    },

  }
});
