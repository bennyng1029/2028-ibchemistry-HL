/* r3-3 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r3-3', {
  questions: {

    // ── r3-3-q001 · mcq · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q001": {
      // EN: <p>Which species is a radical?</p>
      stem: "<p>다음 중 라디칼은 무엇인가요?</p>",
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
      solution: "<p>라디칼에는 홀전자가 있어요. 염소 원자는 원자가 전자가 7개로 홀수이므로 전자 하나는 짝이 없어요: <span class=\"chem\">Cl•</span>.</p>",
      misconception: {
        // EN (option A): The chloride ion has a charge, but it has 8 valence electrons in four pairs. A charge does not make a radical.
        "0": "염화 이온은 전하가 있지만 원자가 전자 8개가 전자쌍 네 개를 이루고 있어요. 전하가 있다고 라디칼이 되지는 않아요.",
        // EN (option B): In Cl<sub>2</sub> all 14 valence electrons are paired: one bonding pair and six lone pairs.
        "1": "Cl<sub>2</sub>에서는 원자가 전자 14개가 모두 쌍을 이루어요. 공유 전자쌍 한 개와 비공유 전자쌍 여섯 개예요.",
        // EN (option D): HCl has 8 valence electrons, all in pairs. It is a stable molecule, not a radical.
        "3": "HCl의 원자가 전자 8개는 모두 쌍을 이루어요. 안정한 분자이고 라디칼이 아니에요.",
      },
    },

    // ── r3-3-q002 · mcq · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q002": {
      // EN: <p>Which statement describes every radical?</p>
      stem: "<p>모든 라디칼에 해당하는 설명은 무엇인가요?</p>",
      options: [
        // EN: It has an unpaired electron.
        "홀전자를 가진다.",
        // EN: It has a positive or a negative charge.
        "양전하나 음전하를 가진다.",
        // EN: It contains a halogen atom.
        "할로젠 원자를 포함한다.",
        // EN: It has at least one lone pair of electrons.
        "비공유 전자쌍이 적어도 하나 있다.",
      ],
      // EN: <p>A radical is a molecular entity with an unpaired electron. That is the whole definition. It is why radicals are so reactive.</p>
      solution: "<p>라디칼은 홀전자를 가진 분자 단위체예요. 정의는 그것뿐이에요. 그래서 라디칼은 반응성이 매우 커요.</p>",
      misconception: {
        // EN (option B): Charge is what defines an ion. Most radicals, such as Cl• and •CH<sub>3</sub>, have no charge.
        "1": "전하는 이온을 정의하는 특징이에요. Cl•와 •CH<sub>3</sub> 같은 대부분의 라디칼은 전하가 없어요.",
        // EN (option C): Halogen radicals are common examples, but •CH<sub>3</sub> and •OH are radicals with no halogen.
        "2": "할로젠 라디칼은 흔한 예지만 •CH<sub>3</sub>와 •OH는 할로젠이 없는 라디칼이에요.",
        // EN (option D): A lone pair is a pair of electrons. The methyl radical has no lone pair at all; what it has is one unpaired electron.
        "3": "비공유 전자쌍은 전자 두 개가 쌍을 이룬 거예요. 메틸 라디칼에는 비공유 전자쌍이 전혀 없고, 홀전자 하나가 있어요.",
      },
    },

    // ── r3-3-q003 · numeric · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q003": {
      // EN: <p>How many valence electrons are there in the methyl radical, <span class="chem">•CH3</span>?</p>
      stem: "<p>메틸 라디칼 <span class=\"chem\">•CH3</span>에는 원자가 전자가 몇 개 있나요?</p>",
      hints: [
        // EN: Carbon is in group 14 and hydrogen has one electron.
        "탄소는 14족이고 수소는 전자가 하나예요.",
        // EN: Add 4 for carbon and 1 for each hydrogen atom.
        "탄소는 4, 수소 원자는 하나마다 1을 더하세요.",
      ],
      // EN: <div class="worked__math">4 + 3 × 1 = 7</div><p>Seven is odd, so one electron is unpaired. It is on the carbon atom, which is why the dot is written next to C.</p>
      solution: "<div class=\"worked__math\">4 + 3 × 1 = 7</div><p>7은 홀수이므로 전자 하나는 짝이 없어요. 그 전자는 탄소 원자에 있고, 그래서 점을 C 옆에 써요.</p>",
    },

    // ── r3-3-q004 · multi · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q004": {
      // EN: <p>Select <strong>all</strong> the radicals.</p>
      stem: "<p>라디칼을 <strong>모두</strong> 고르세요.</p>",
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
      solution: "<p>원자가 전자를 세어 보세요. •CH<sub>3</sub> 7, Br• 7, •OH 7, NO 5 + 6 = 11. 모두 홀수이므로 홀전자가 있어요. NO는 보통 점 없이 쓰지만 라디칼이에요. CH<sub>4</sub>(8)와 OH<sup>−</sup>(8)는 라디칼이 아니에요.</p>",
      misconception: {
        // EN (option B): Methane has 8 valence electrons in four bonding pairs. Nothing is unpaired.
        "1": "methane은 원자가 전자 8개가 공유 전자쌍 네 개를 이루어요. 짝 없는 전자가 없어요.",
        // EN (option D): The hydroxide ion has 6 + 1 + 1 = 8 valence electrons, all paired. It is an ion, not a radical.
        "3": "수산화 이온의 원자가 전자는 6 + 1 + 1 = 8개이고 모두 쌍을 이루어요. 라디칼이 아니라 이온이에요.",
      },
    },

    // ── r3-3-q005 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q005": {
      // EN: <p>What forms when a bromine molecule undergoes homolytic fission?</p>
      stem: "<p>브로민 분자가 균일 분해되면 무엇이 만들어지나요?</p>",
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
      solution: "<p>균일 분해에서는 각 원자가 두 결합 전자 중 하나씩 가져가요: <span class=\"chem\">Br2 -> 2Br•</span>. 라디칼 두 개가 만들어져요.</p>",
      misconception: {
        // EN (option A): That is heterolytic fission: one atom takes both bonding electrons, so ions form.
        "0": "그것은 불균일 분해예요. 한 원자가 결합 전자 두 개를 모두 가져가므로 이온이 생겨요.",
        // EN (option B): Two negative ions would need two extra electrons from somewhere. Breaking a bond does not create electrons.
        "1": "음이온 두 개가 되려면 어딘가에서 전자가 두 개 더 와야 해요. 결합이 끊어진다고 전자가 생기지는 않아요.",
        // EN (option C): Removing an electron is ionization, not breaking the Br–Br bond.
        "2": "전자를 떼어 내는 것은 이온화이지, Br–Br 결합을 끊는 것이 아니에요.",
      },
    },

    // ── r3-3-q006 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q006": {
      // EN: <p>Which condition is needed to start the reaction between methane and chlorine?</p>
      stem: "<p>methane과 염소의 반응을 시작하려면 어떤 조건이 필요한가요?</p>",
      options: [
        // EN: darkness at room temperature
        "실온의 어둠",
        // EN: ultraviolet light
        "자외선",
        // EN: a nickel catalyst
        "니켈 촉매",
        // EN: aqueous sodium hydroxide
        "수산화 나트륨 수용액",
      ],
      // EN: <p>UV light (or a high temperature) breaks Cl–Cl bonds homolytically and makes the chlorine radicals that start the chain.</p>
      solution: "<p>자외선(또는 고온)이 Cl–Cl 결합을 균일 분해로 끊어 사슬을 시작하는 염소 라디칼을 만들어요.</p>",
      misconception: {
        // EN (option A): In the dark at room temperature there is not enough energy to break Cl–Cl bonds, so no radicals form and nothing happens.
        "0": "실온의 어둠에서는 Cl–Cl 결합을 끊을 에너지가 충분하지 않아 라디칼이 생기지 않고 아무 반응도 일어나지 않아요.",
        // EN (option C): A nickel catalyst is used to add hydrogen to alkenes (Reactivity 3.2). It does not make radicals here.
        "2": "니켈 촉매는 알켄에 수소를 첨가할 때 써요(Reactivity 3.2). 여기서는 라디칼을 만들지 않아요.",
        // EN (option D): Aqueous hydroxide ions react with halogenoalkanes, not with alkanes. Alkanes have no polar bond for OH<sup>−</sup> to attack.
        "3": "수산화 이온 수용액은 알케인이 아니라 할로젠화 알케인과 반응해요. 알케인에는 OH<sup>−</sup>가 공격할 극성 결합이 없어요.",
      },
    },

    // ── r3-3-q007 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q007": {
      // EN: <p>What does a fishhook (single-barbed) arrow show in a reaction diagram?</p>
      stem: "<p>반응 그림에서 갈고리(가시 하나) 화살표는 무엇을 나타내나요?</p>",
      options: [
        // EN: the movement of a pair of electrons
        "전자쌍의 이동",
        // EN: the movement of one electron
        "전자 한 개의 이동",
        // EN: the movement of a proton
        "양성자의 이동",
        // EN: the direction in which a molecule moves
        "분자가 움직이는 방향",
      ],
      // EN: <p>Half an arrowhead means one electron. Homolytic fission needs two fishhook arrows, one for each electron of the bonding pair.</p>
      solution: "<p>화살촉이 반쪽이면 전자 한 개를 뜻해요. 균일 분해에는 결합 전자쌍의 전자 하나마다 갈고리 화살표가 하나씩, 모두 두 개 필요해요.</p>",
      misconception: {
        // EN (option A): A pair of electrons is shown by a full curly arrow with a complete arrowhead. A fishhook has only half a head.
        "0": "전자쌍은 온전한 화살촉이 있는 굽은 화살표로 나타내요. 갈고리 화살표는 화살촉이 반쪽뿐이에요.",
        // EN (option C): Curly arrows show electrons, never protons or atoms.
        "2": "굽은 화살표는 전자를 나타내요. 양성자나 원자를 나타내지 않아요.",
        // EN (option D): Curly arrows show electrons, not the motion of whole molecules.
        "3": "굽은 화살표는 전자를 나타내요. 분자 전체의 움직임을 나타내지 않아요.",
      },
    },

    // ── r3-3-q008 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q008": {
      // EN: <p>Which type of step is <span class="chem">Cl• + Cl• -> Cl2</span>?</p>
      stem: "<p><span class=\"chem\">Cl• + Cl• -> Cl2</span>는 어떤 종류의 단계인가요?</p>",
      options: [
        // EN: initiation
        "개시",
        // EN: termination
        "종결",
        // EN: propagation
        "전파",
        // EN: heterolytic fission
        "불균일 분해",
      ],
      // EN: <p>Two radicals combine and no radical is left, so the chain stops: termination.</p>
      solution: "<p>라디칼 두 개가 결합하고 라디칼이 남지 않아서 사슬이 멈춰요: 종결이에요.</p>",
      misconception: {
        // EN (option A): Initiation makes radicals from a molecule. This step uses up two radicals.
        "0": "개시는 분자에서 라디칼을 만들어요. 이 단계는 라디칼 두 개를 소모해요.",
        // EN (option C): Propagation uses one radical and makes one. Here two radicals go in and none come out.
        "2": "전파는 라디칼 하나를 쓰고 하나를 만들어요. 여기서는 라디칼 두 개가 들어가고 나오는 것은 없어요.",
        // EN (option D): No bond breaks here. A bond forms when two radicals pair their electrons.
        "3": "여기서는 끊어지는 결합이 없어요. 두 라디칼이 전자를 쌍으로 만들며 결합이 생겨요.",
      },
    },

    // ── r3-3-q009 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q009": {
      // EN: <p>Which equation is a propagation step in the reaction of methane with chlorine?</p>
      stem: "<p>methane과 염소의 반응에서 전파 단계인 반응식은 무엇인가요?</p>",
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
      solution: "<p>전파 단계는 라디칼 하나를 쓰고 라디칼 하나를 만들어요. <span class=\"chem\">CH4 + Cl• -> •CH3 + HCl</span>은 양쪽에 하나씩 있어요.</p>",
      misconception: {
        // EN (option A): No radicals go in and two come out: this is initiation.
        "0": "라디칼이 들어가지 않고 두 개가 나와요. 이것은 개시예요.",
        // EN (option B): Two radicals go in and none come out: this is a termination step, even though it makes the product.
        "1": "라디칼 두 개가 들어가고 나오는 것은 없어요. 생성물을 만들더라도 이것은 종결 단계예요.",
        // EN (option D): Two radicals combine and none are left: termination.
        "3": "라디칼 두 개가 결합하고 남지 않아요: 종결이에요.",
      },
    },

    // ── r3-3-q010 · order · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q010": {
      // EN: <p>Put these events in the order they first happen when a mixture of methane and chlorine is put in sunlight.</p>
      stem: "<p>methane과 염소의 혼합물을 햇빛에 두었을 때 처음 일어나는 순서대로 다음 사건을 배열하세요.</p>",
      options: [
        // EN: Chlorine molecules absorb UV light.
        "염소 분자가 자외선을 흡수한다.",
        // EN: Cl–Cl bonds break homolytically, forming Cl• radicals.
        "Cl–Cl 결합이 균일 분해로 끊어져 Cl• 라디칼이 생긴다.",
        // EN: A Cl• radical takes an H atom from CH<sub>4</sub>, forming HCl and •CH<sub>3</sub>.
        "Cl• 라디칼이 CH<sub>4</sub>에서 H 원자를 빼앗아 HCl과 •CH<sub>3</sub>가 생긴다.",
        // EN: A •CH<sub>3</sub> radical takes a Cl atom from Cl<sub>2</sub>, forming CH<sub>3</sub>Cl and a new Cl•.
        "•CH<sub>3</sub> 라디칼이 Cl<sub>2</sub>에서 Cl 원자를 빼앗아 CH<sub>3</sub>Cl과 새 Cl•가 생긴다.",
        // EN: Two radicals meet and combine, so the chain stops.
        "두 라디칼이 만나 결합하므로 사슬이 멈춘다.",
      ],
      hints: [
        // EN: Energy must be absorbed before any bond breaks.
        "결합이 끊어지기 전에 에너지를 먼저 흡수해야 해요.",
        // EN: Initiation, then the two propagation steps in turn, then termination.
        "개시, 그다음 두 전파 단계가 차례로, 마지막이 종결이에요.",
      ],
      // EN: <p>Absorbing UV light gives the energy to break Cl–Cl (initiation). The two propagation steps then repeat many times. Termination comes last for each chain, when two radicals meet.</p>
      solution: "<p>자외선을 흡수하면 Cl–Cl을 끊을 에너지가 생겨요(개시). 그다음 두 전파 단계가 여러 번 반복돼요. 종결은 두 라디칼이 만날 때 각 사슬의 마지막에 일어나요.</p>",
    },

    // ── r3-3-q011 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q011": {
      // EN: <p>What type of reaction happens between ethane and bromine in UV light?</p>
      stem: "<p>자외선 아래에서 ethane과 브로민 사이에는 어떤 종류의 반응이 일어나나요?</p>",
      options: [
        // EN: electrophilic addition
        "친전자성 첨가",
        // EN: nucleophilic substitution
        "친핵성 치환",
        // EN: radical substitution
        "라디칼 치환",
        // EN: radical addition
        "라디칼 첨가",
      ],
      // EN: <p>A hydrogen atom of ethane is replaced (substituted) by a bromine atom, and the reaction goes by radicals: radical substitution. <span class="chem">C2H6 + Br2 -> C2H5Br + HBr</span>.</p>
      solution: "<p>ethane의 수소 원자가 브로민 원자로 대체(치환)되고, 반응은 라디칼로 진행돼요: 라디칼 치환. <span class=\"chem\">C2H6 + Br2 -> C2H5Br + HBr</span>.</p>",
      misconception: {
        // EN (option A): Addition needs a double bond to add across. Ethane is saturated.
        "0": "첨가는 이중 결합에 첨가되어야 해요. ethane은 포화 화합물이에요.",
        // EN (option B): Nucleophilic substitution happens to halogenoalkanes, which have a polar C–X bond. Ethane has no such bond.
        "1": "친핵성 치환은 극성 C–X 결합이 있는 할로젠화 알케인에서 일어나요. ethane에는 그런 결합이 없어요.",
        // EN (option D): Nothing adds: an H atom is replaced by a Br atom, so it is substitution.
        "3": "첨가되는 것은 없어요. H 원자가 Br 원자로 대체되므로 치환이에요.",
      },
    },

    // ── r3-3-q012 · short · foundation · SL · Reactivity 3.3.1 · 2 marks
    "r3-3-q012": {
      // EN: <p>State what is meant by a <strong>radical</strong>, and give the formula of one radical, with its dot.</p>
      stem: "<p><strong>라디칼</strong>이 무엇인지 말하고(state), 점을 포함한 라디칼의 화학식을 하나 쓰시오.</p>",
      hints: [
        // EN: What is special about the electrons of a radical?
        "라디칼의 전자에는 어떤 특별한 점이 있나요?",
      ],
      // EN: <p>A radical is a species (molecular entity) with an unpaired electron. Example: <span class="chem">Cl•</span> (or <span class="chem">•CH3</span>, <span class="chem">Br•</span>, <span class="chem">•OH</span>).</p>
      answer: "<p>라디칼은 홀전자를 가진 화학종(분자 단위체)이다. 예: <span class=\"chem\">Cl•</span> (또는 <span class=\"chem\">•CH3</span>, <span class=\"chem\">Br•</span>, <span class=\"chem\">•OH</span>).</p>",
      markscheme: [
        // EN: Species / atom / molecule with an unpaired (single) electron. Do not accept "a charged species".
        "홀전자(짝 없는 전자 하나)를 가진 화학종/원자/분자. “전하를 띤 화학종”은 인정하지 않는다.",
        // EN: Correct example with the dot shown, e.g. Cl• or •CH<sub>3</sub>.
        "점이 표시된 올바른 예, 예: Cl• 또는 •CH<sub>3</sub>.",
      ],
    },

    // ── r3-3-q013 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q013": {
      // EN: <p>In the first propagation step of the reaction between ethane and chlorine, a chlorine radical reacts with ethane. What is the inorganic product of this step?</p>
      stem: "<p>ethane과 염소의 반응에서 첫 번째 전파 단계는 염소 라디칼이 ethane과 반응하는 단계입니다. 이 단계의 무기 생성물은 무엇인가요?</p>",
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
      solution: "<p><span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span>. Cl•가 H 원자를 빼앗아 HCl을 만들고 에틸 라디칼을 남겨요.</p>",
      misconception: {
        // EN (option B): H<sub>2</sub> would need two H atoms to come off and pair up. The chlorine radical takes just one H atom.
        "1": "H<sub>2</sub>가 되려면 H 원자 두 개가 떨어져 나와 쌍을 이루어야 해요. 염소 라디칼은 H 원자 하나만 빼앗아요.",
        // EN (option C): No ions form in radical substitution: every step makes or uses radicals.
        "2": "라디칼 치환 반응에서는 이온이 생기지 않아요. 모든 단계에서 라디칼이 생기거나 쓰여요.",
        // EN (option D): Hydrogen radicals are not formed. The chlorine radical bonds to the H atom it takes.
        "3": "수소 라디칼은 만들어지지 않아요. 염소 라디칼은 빼앗은 H 원자와 결합해요.",
      },
    },

    // ── r3-3-q014 · short · exam · SL · Reactivity 3.3.2 · 2 marks
    "r3-3-q014": {
      // EN: <p>Methane reacts with bromine to form bromomethane. Write an equation for the initiation step and state the condition needed.</p>
      stem: "<p>methane은 브로민과 반응해 bromomethane을 만듭니다. 개시 단계의 반응식을 쓰고 필요한 조건을 말하시오(state).</p>",
      hints: [
        // EN: Which bond is the weakest in the mixture?
        "혼합물에서 가장 약한 결합은 무엇인가요?",
        // EN: Each bromine atom keeps one electron.
        "브로민 원자는 각각 전자 하나씩 가져요.",
      ],
      // EN: <p><span class="chem">Br2 -> 2Br•</span>, in UV light (or at high temperature). The Br–Br bond breaks by homolytic fission.</p>
      answer: "<p><span class=\"chem\">Br2 -> 2Br•</span>, 자외선(또는 고온) 조건. Br–Br 결합이 균일 분해로 끊어진다.</p>",
      markscheme: [
        // EN: Equation <span class="chem">Br2 -> 2Br•</span> with the dots shown.
        "점이 표시된 반응식 <span class=\"chem\">Br2 -> 2Br•</span>.",
        // EN: UV light / ultraviolet light / sunlight (accept heat or high temperature).
        "자외선 / 자외선 / 햇빛(열이나 고온도 인정).",
      ],
    },

    // ── r3-3-q015 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q015": {
      // EN: <p>Write equations for the <strong>two</strong> propagation steps in the formation of chloroethane from ethane and chlorine.</p>
      stem: "<p>ethane과 염소로 chloroethane이 생기는 과정의 <strong>두</strong> 전파 단계의 반응식을 쓰시오.</p>",
      hints: [
        // EN: In the first step the chlorine radical takes an H atom.
        "첫 단계에서는 염소 라디칼이 H 원자를 빼앗아요.",
        // EN: In the second step the ethyl radical takes a Cl atom from Cl<sub>2</sub>.
        "두 번째 단계에서는 에틸 라디칼이 Cl<sub>2</sub>에서 Cl 원자를 빼앗아요.",
      ],
      // EN: <p><span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span></p><p><span class="chem">•C2H5 + Cl2 -> C2H5Cl + Cl•</span></p>
      answer: "<p><span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span></p><p><span class=\"chem\">•C2H5 + Cl2 -> C2H5Cl + Cl•</span></p>",
      markscheme: [
        // EN: <span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span> (accept CH<sub>3</sub>CH<sub>2</sub>• or C<sub>2</sub>H<sub>5</sub>•).
        "<span class=\"chem\">C2H6 + Cl• -> •C2H5 + HCl</span> (CH<sub>3</sub>CH<sub>2</sub>• 또는 C<sub>2</sub>H<sub>5</sub>•도 인정).",
        // EN: <span class="chem">•C2H5 + Cl2 -> C2H5Cl + Cl•</span>. Do not award a step that forms H•.
        "<span class=\"chem\">•C2H5 + Cl2 -> C2H5Cl + Cl•</span>. H•가 생기는 단계에는 점수를 주지 않는다.",
      ],
    },

    // ── r3-3-q016 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q016": {
      // EN: <p>Write equations for <strong>two different</strong> termination steps in the reaction between methane and bromine.</p>
      stem: "<p>methane과 브로민의 반응에서 <strong>서로 다른 두</strong> 종결 단계의 반응식을 쓰시오.</p>",
      hints: [
        // EN: Which radicals are present in the mixture?
        "혼합물에는 어떤 라디칼이 있나요?",
        // EN: In termination, any two radicals combine.
        "종결에서는 어떤 두 라디칼이든 결합해요.",
      ],
      // EN: <p>Any two of: <span class="chem">Br• + Br• -> Br2</span>; <span class="chem">•CH3 + Br• -> CH3Br</span>; <span class="chem">•CH3 + •CH3 -> C2H6</span>.</p>
      answer: "<p>다음 중 두 가지: <span class=\"chem\">Br• + Br• -> Br2</span>; <span class=\"chem\">•CH3 + Br• -> CH3Br</span>; <span class=\"chem\">•CH3 + •CH3 -> C2H6</span>.</p>",
      markscheme: [
        // EN: First correct termination step: two radicals on the left, no radical on the right.
        "첫 번째 올바른 종결 단계: 왼쪽에 라디칼 두 개, 오른쪽에 라디칼 없음.",
        // EN: Second, different, correct termination step.
        "두 번째로, 서로 다른 올바른 종결 단계.",
      ],
    },

    // ── r3-3-q017 · multi · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q017": {
      // EN: <p>A mixture of methane and chlorine is exposed to UV light. Select <strong>all</strong> the substances that can be present afterwards, other than unreacted methane and chlorine.</p>
      stem: "<p>methane과 염소의 혼합물에 자외선을 쬡니다. 반응하지 않은 methane과 염소를 제외하고, 나중에 존재할 수 있는 물질을 <strong>모두</strong> 고르세요.</p>",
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
      solution: "<p>HCl은 첫 번째 전파 단계마다 생겨요. CH<sub>2</sub>Cl<sub>2</sub>와 CCl<sub>4</sub>는 생성물의 추가 치환으로 생겨요. C<sub>2</sub>H<sub>6</sub>는 종결 단계 <span class=\"chem\">•CH3 + •CH3 -> C2H6</span>에서 생겨요.</p>",
      misconception: {
        // EN (option C): Hydrogen would need H• radicals, which are not formed: the chlorine radical always takes an H atom to make HCl.
        "2": "수소가 생기려면 H• 라디칼이 있어야 하는데 만들어지지 않아요. 염소 라디칼은 항상 H 원자를 빼앗아 HCl을 만들어요.",
        // EN (option F): No ions form in radical substitution. CH<sub>3</sub>• is a radical; CH<sub>3</sub><sup>+</sup> is an ion with only 6 valence electrons.
        "5": "라디칼 치환 반응에서는 이온이 생기지 않아요. CH<sub>3</sub>•는 라디칼이고, CH<sub>3</sub><sup>+</sup>는 원자가 전자가 6개뿐인 이온이에요.",
      },
    },

    // ── r3-3-q018 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q018": {
      // EN: <p>A small amount of ethane is found after methane reacts with chlorine in UV light. How does it form?</p>
      stem: "<p>methane이 자외선 아래에서 염소와 반응한 뒤 소량의 ethane이 발견됩니다. ethane은 어떻게 생기나요?</p>",
      options: [
        // EN: Two methane molecules join in a propagation step.
        "methane 분자 두 개가 전파 단계에서 결합한다.",
        // EN: A chlorine radical removes a carbon atom from methane.
        "염소 라디칼이 methane에서 탄소 원자를 떼어 낸다.",
        // EN: C–H bonds break heterolytically and the ions then combine.
        "C–H 결합이 불균일 분해로 끊어지고 이온이 결합한다.",
        // EN: Two methyl radicals combine in a termination step.
        "메틸 라디칼 두 개가 종결 단계에서 결합한다.",
      ],
      // EN: <p><span class="chem">•CH3 + •CH3 -> C2H6</span>. The two unpaired electrons pair up to form a C–C bond. This termination step is one reason the reaction gives a mixture of products.</p>
      solution: "<p><span class=\"chem\">•CH3 + •CH3 -> C2H6</span>. 홀전자 두 개가 쌍을 이루어 C–C 결합이 생겨요. 이 종결 단계가 반응이 생성물의 혼합물을 만드는 한 가지 이유예요.</p>",
      misconception: {
        // EN (option A): Propagation steps use one radical and make one; two stable methane molecules do not react with each other.
        "0": "전파 단계는 라디칼 하나를 쓰고 하나를 만들어요. 안정한 methane 분자 두 개는 서로 반응하지 않아요.",
        // EN (option B): Chlorine radicals remove H atoms, not C atoms. No C–C bond is made in propagation.
        "1": "염소 라디칼은 C 원자가 아니라 H 원자를 빼앗아요. 전파에서는 C–C 결합이 만들어지지 않아요.",
        // EN (option C): UV light breaks Cl–Cl homolytically. No ions form in this mechanism.
        "2": "자외선은 Cl–Cl을 균일 분해로 끊어요. 이 메커니즘에서는 이온이 생기지 않아요.",
      },
    },

    // ── r3-3-q019 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q019": {
      // EN: <p>Calculate ΔH, in <span class="unit">kJ mol-1</span>, for the propagation step <span class="chem">CH4 + Cl• -> •CH3 + HCl</span>. Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): C–H 414, H–Cl 431.</p>
      stem: "<p>전파 단계 <span class=\"chem\">CH4 + Cl• -> •CH3 + HCl</span>의 ΔH를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. 다음 결합 엔탈피(<span class=\"unit\">kJ mol-1</span>)를 쓰시오: C–H 414, H–Cl 431.</p>",
      hints: [
        // EN: Only one bond breaks and only one bond forms in this step.
        "이 단계에서는 결합이 하나만 끊어지고 하나만 생겨요.",
        // EN: ΔH = bonds broken − bonds formed.
        "ΔH = 끊어진 결합 − 생성된 결합.",
      ],
      // EN: <div class="worked__math">bond broken: C–H, 414</div><div class="worked__math">bond formed: H–Cl, 431</div><div class="worked__math">ΔH = 414 − 431 = −17 <span class="unit">kJ mol-1</span></div>
      solution: "<div class=\"worked__math\">끊어진 결합: C–H, 414</div><div class=\"worked__math\">생성된 결합: H–Cl, 431</div><div class=\"worked__math\">ΔH = 414 − 431 = −17 <span class=\"unit\">kJ mol-1</span></div>",
    },

    // ── r3-3-q020 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q020": {
      // EN: <p>Calculate ΔH, in <span class="unit">kJ mol-1</span>, for the propagation step <span class="chem">•CH3 + Br2 -> CH3Br + Br•</span>. Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): Br–Br 193, C–Br 285.</p>
      stem: "<p>전파 단계 <span class=\"chem\">•CH3 + Br2 -> CH3Br + Br•</span>의 ΔH를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. 다음 결합 엔탈피(<span class=\"unit\">kJ mol-1</span>)를 쓰시오: Br–Br 193, C–Br 285.</p>",
      hints: [
        // EN: Which bond breaks? Which bond forms?
        "어떤 결합이 끊어지나요? 어떤 결합이 생기나요?",
        // EN: ΔH = 193 − 285.
        "ΔH = 193 − 285.",
      ],
      // EN: <div class="worked__math">bond broken: Br–Br, 193</div><div class="worked__math">bond formed: C–Br, 285</div><div class="worked__math">ΔH = 193 − 285 = −92 <span class="unit">kJ mol-1</span></div>
      solution: "<div class=\"worked__math\">끊어진 결합: Br–Br, 193</div><div class=\"worked__math\">생성된 결합: C–Br, 285</div><div class=\"worked__math\">ΔH = 193 − 285 = −92 <span class=\"unit\">kJ mol-1</span></div>",
    },

    // ── r3-3-q021 · mcq · exam · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q021": {
      // EN: <p>Which statement describes homolytic fission?</p>
      stem: "<p>균일 분해를 설명하는 것은 무엇인가요?</p>",
      options: [
        // EN: A covalent bond breaks and one atom takes both bonding electrons, forming ions.
        "공유 결합이 끊어지고 한 원자가 결합 전자를 모두 가져가 이온이 생긴다.",
        // EN: Two radicals combine to form a covalent bond.
        "두 라디칼이 결합해 공유 결합을 만든다.",
        // EN: A covalent bond breaks and each atom takes one of the bonding electrons, forming radicals.
        "공유 결합이 끊어지고 각 원자가 결합 전자 하나씩 가져가 라디칼이 생긴다.",
        // EN: An ionic bond breaks when a solid dissolves in water.
        "고체가 물에 녹을 때 이온 결합이 끊어진다.",
      ],
      // EN: <p>"Homo" means the same: the two fragments get the same share, one electron each, so both become radicals.</p>
      solution: "<p>“homo”는 ‘같은’이라는 뜻이에요. 두 조각이 똑같이 전자 하나씩 나눠 가지므로 둘 다 라디칼이 돼요.</p>",
      misconception: {
        // EN (option A): That is heterolytic fission, the other way a bond can break (Reactivity 3.4).
        "0": "그것은 불균일 분해, 즉 결합이 끊어지는 다른 방식이에요(Reactivity 3.4).",
        // EN (option B): That is bond formation (a termination step), the reverse of homolytic fission.
        "1": "그것은 결합 형성(종결 단계)으로, 균일 분해의 반대예요.",
        // EN (option D): Fission here means breaking a covalent bond, not separating ions in a lattice.
        "3": "여기서 분해는 공유 결합이 끊어지는 것이지, 결정 격자에서 이온이 분리되는 것이 아니에요.",
      },
    },

    // ── r3-3-q022 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q022": {
      // EN: <p>Which equation does <strong>not</strong> describe a step in the reaction of methane with chlorine in UV light?</p>
      stem: "<p>자외선 아래에서 methane과 염소가 반응할 때의 한 단계를 나타내지 <strong>않는</strong> 반응식은 무엇인가요?</p>",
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
      solution: "<p><span class=\"chem\">CH4 + Cl• -> CH3Cl + H•</span>는 양쪽에 라디칼이 하나씩 있어서 전파처럼 보이지만, 수소 라디칼은 만들어지지 않아요. Cl•는 H 원자를 빼앗아 HCl을 만들어요.</p>",
      misconception: {
        // EN (option A): This is the initiation step: UV light breaks Cl–Cl homolytically.
        "0": "이것은 개시 단계예요. 자외선이 Cl–Cl을 균일 분해로 끊어요.",
        // EN (option C): This is the second propagation step, which makes the product and regenerates Cl•.
        "2": "이것은 두 번째 전파 단계로, 생성물을 만들고 Cl•를 되살려요.",
        // EN (option D): This is a real propagation step. It leads to further substitution, giving CH<sub>2</sub>Cl<sub>2</sub>.
        "3": "이것은 실제 전파 단계예요. 추가 치환으로 이어져 CH<sub>2</sub>Cl<sub>2</sub>를 만들어요.",
      },
    },

    // ── r3-3-q023 · order · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q023": {
      // EN: <p>Dichloromethane, <span class="chem">CH2Cl2</span>, can form when methane reacts with chlorine in UV light. Put these steps in the order in which they happen to make one molecule of <span class="chem">CH2Cl2</span>.</p>
      stem: "<p>methane이 자외선 아래에서 염소와 반응할 때 dichloromethane, <span class=\"chem\">CH2Cl2</span>이 생길 수 있습니다. <span class=\"chem\">CH2Cl2</span> 분자 하나가 만들어지기까지 일어나는 순서대로 다음 단계를 배열하세요.</p>",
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
        "먼저 chloromethane이 만들어지고, 그다음 다시 공격받아야 해요.",
        // EN: Each time, a Cl• first takes an H atom, then the carbon radical takes a Cl atom.
        "매번 Cl•가 먼저 H 원자를 빼앗고, 그다음 탄소 라디칼이 Cl 원자를 빼앗아요.",
      ],
      // EN: <p>Initiation; the two propagation steps that make CH<sub>3</sub>Cl; then the same pair of propagation steps acting on CH<sub>3</sub>Cl. This is further substitution.</p>
      solution: "<p>개시, CH<sub>3</sub>Cl을 만드는 두 전파 단계, 그다음 CH<sub>3</sub>Cl에 작용하는 같은 한 쌍의 전파 단계예요. 이것이 추가 치환이에요.</p>",
    },

    // ── r3-3-q024 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q024": {
      // EN: <p>Propane, <span class="chem">CH3CH2CH3</span>, reacts with chlorine in UV light. How many different <strong>monochloro</strong> products, <span class="chem">C3H7Cl</span>, can form? (Count structural isomers.)</p>
      stem: "<p>propane, <span class=\"chem\">CH3CH2CH3</span>이 자외선 아래에서 염소와 반응합니다. <strong>한 곳만 염소로 치환된</strong> 서로 다른 생성물, <span class=\"chem\">C3H7Cl</span>은 몇 가지가 생길 수 있나요? (구조 이성질체를 세세요.)</p>",
      hints: [
        // EN: A chlorine atom can replace an H atom on an end carbon or on the middle carbon.
        "염소 원자는 끝 탄소의 H나 가운데 탄소의 H를 대체할 수 있어요.",
        // EN: The two end carbons are equivalent.
        "양 끝 탄소는 서로 같아요.",
      ],
      // EN: <p>Replacing an H on either end carbon gives 1-chloropropane, <span class="chem">CH3CH2CH2Cl</span>. Replacing an H on the middle carbon gives 2-chloropropane, <span class="chem">CH3CHClCH3</span>. So there are 2.</p>
      solution: "<p>어느 쪽이든 끝 탄소의 H를 대체하면 1-chloropropane, <span class=\"chem\">CH3CH2CH2Cl</span>이 돼요. 가운데 탄소의 H를 대체하면 2-chloropropane, <span class=\"chem\">CH3CHClCH3</span>이 돼요. 그러므로 2가지예요.</p>",
    },

    // ── r3-3-q025 · mcq · exam · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q025": {
      // EN: <p>Which species has an unpaired electron?</p>
      stem: "<p>홀전자를 가진 화학종은 무엇인가요?</p>",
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
      solution: "<p><span class=\"chem\">NO2</span>의 원자가 전자는 5 + 2 × 6 = 17개예요. 합이 홀수이므로 하나는 짝이 없고, 이산화 질소는 라디칼이에요.</p>",
      misconception: {
        // EN (option A): CO<sub>2</sub> has 4 + 2 × 6 = 16 valence electrons, an even number, all paired.
        "0": "CO<sub>2</sub>의 원자가 전자는 4 + 2 × 6 = 16개로 짝수이고 모두 쌍을 이루어요.",
        // EN (option B): The extra electron of the nitrite ion makes 18, an even number. Gaining an electron here pairs up the odd one.
        "1": "아질산 이온은 전자가 하나 더 있어 18개로 짝수예요. 여기서는 전자를 얻으면 홀수였던 전자가 쌍을 이루어요.",
        // EN (option C): N<sub>2</sub> has 10 valence electrons: a triple bond and two lone pairs.
        "2": "N<sub>2</sub>의 원자가 전자는 10개예요. 삼중 결합 하나와 비공유 전자쌍 두 개예요.",
      },
    },

    // ── r3-3-q026 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q026": {
      // EN: <p>Outline <strong>two</strong> reasons why the reaction of methane with chlorine in UV light produces a mixture of products.</p>
      stem: "<p>자외선 아래에서 methane과 염소가 반응할 때 생성물이 혼합물로 생기는 <strong>두</strong> 가지 이유를 간단히 서술하시오(outline).</p>",
      hints: [
        // EN: Can chloromethane react with chlorine radicals too?
        "chloromethane도 염소 라디칼과 반응할 수 있을까요?",
        // EN: What happens when two methyl radicals meet?
        "메틸 라디칼 두 개가 만나면 어떻게 될까요?",
      ],
      // EN: <p>The chloromethane formed still has C–H bonds, so chlorine radicals attack it too: further substitution gives CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>. Termination steps also make other products: two methyl radicals combine to form ethane.</p>
      answer: "<p>생성된 chloromethane에도 C–H 결합이 있어서 염소 라디칼이 이것도 공격한다. 추가 치환으로 CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub>, CCl<sub>4</sub>가 생긴다. 종결 단계에서도 다른 생성물이 생긴다. 메틸 라디칼 두 개가 결합해 ethane이 된다.</p>",
      markscheme: [
        // EN: Further (multiple) substitution: the product reacts with more Cl• / Cl<sub>2</sub>, giving CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> or CCl<sub>4</sub>.
        "추가(여러 번의) 치환: 생성물이 더 많은 Cl• / Cl<sub>2</sub>와 반응해 CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> 또는 CCl<sub>4</sub>가 생긴다.",
        // EN: Termination steps between radicals give other products, e.g. <span class="chem">•CH3 + •CH3 -> C2H6</span>.
        "라디칼 사이의 종결 단계가 다른 생성물을 만든다. 예: <span class=\"chem\">•CH3 + •CH3 -> C2H6</span>.",
      ],
    },

    // ── r3-3-q027 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q027": {
      // EN: <p>Why is the reaction between methane and chlorine described as a chain reaction?</p>
      stem: "<p>methane과 염소의 반응을 연쇄 반응이라고 하는 이유는 무엇인가요?</p>",
      options: [
        // EN: The carbon atoms join into long chains.
        "탄소 원자가 이어져 긴 사슬이 된다.",
        // EN: Every step needs UV light.
        "모든 단계에 자외선이 필요하다.",
        // EN: The termination steps make new radicals.
        "종결 단계가 새 라디칼을 만든다.",
        // EN: Each propagation step makes a radical that can take part in the next propagation step.
        "각 전파 단계가 만든 라디칼이 다음 전파 단계에 참여할 수 있다.",
      ],
      // EN: <p>Cl• is used in the first propagation step and made again in the second, so one radical from initiation can go round the cycle thousands of times.</p>
      solution: "<p>Cl•는 첫 번째 전파 단계에서 쓰이고 두 번째에서 다시 만들어져요. 그래서 개시에서 나온 라디칼 하나가 순환을 수천 번 돌 수 있어요.</p>",
      misconception: {
        // EN (option A): The "chain" is a chain of steps, not a chain of carbon atoms. The main product, CH<sub>3</sub>Cl, has one carbon.
        "0": "‘사슬’은 탄소 원자의 사슬이 아니라 단계의 사슬이에요. 주생성물 CH<sub>3</sub>Cl에는 탄소가 하나예요.",
        // EN (option B): Only initiation needs UV light. After that, the propagation steps keep going without it.
        "1": "자외선이 필요한 것은 개시뿐이에요. 그 뒤로는 전파 단계가 자외선 없이도 이어져요.",
        // EN (option C): Termination steps remove radicals; they make none.
        "2": "종결 단계는 라디칼을 없애요. 라디칼을 만들지 않아요.",
      },
    },

    // ── r3-3-q028 · numeric · challenge · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q028": {
      // EN: <p>2-methylbutane, <span class="chem">CH3CH(CH3)CH2CH3</span>, reacts with chlorine in UV light. How many different monochloro structural isomers, <span class="chem">C5H11Cl</span>, can form?</p>
      stem: "<p>2-methylbutane, <span class=\"chem\">CH3CH(CH3)CH2CH3</span>이 자외선 아래에서 염소와 반응합니다. 한 곳만 염소로 치환된 서로 다른 구조 이성질체 <span class=\"chem\">C5H11Cl</span>은 몇 가지가 생길 수 있나요?</p>",
      hints: [
        // EN: Group the hydrogen atoms by the carbon they are on. Two of the CH<sub>3</sub> groups are equivalent.
        "수소 원자를 붙어 있는 탄소별로 묶어 보세요. CH<sub>3</sub> 두 개는 서로 같아요.",
        // EN: Look at: the two CH<sub>3</sub> on C2, the H on C2, the CH<sub>2</sub>, and the CH<sub>3</sub> at the other end.
        "C2의 CH<sub>3</sub> 두 개, C2의 H, CH<sub>2</sub>, 반대쪽 끝의 CH<sub>3</sub>를 살펴보세요.",
      ],
      // EN: <p>Four kinds of H atom give four products:</p><ul><li>a CH<sub>3</sub> on C2 (both are the same): 1-chloro-2-methylbutane</li><li>the H on C2: 2-chloro-2-methylbutane</li><li>the CH<sub>2</sub>: 2-chloro-3-methylbutane</li><li>the CH<sub>3</sub> at the far end: 1-chloro-3-methylbutane</li></ul>
      solution: "<p>H 원자의 종류가 네 가지이므로 생성물이 네 가지예요.</p><ul><li>C2의 CH<sub>3</sub>(둘 다 같음): 1-chloro-2-methylbutane</li><li>C2의 H: 2-chloro-2-methylbutane</li><li>CH<sub>2</sub>: 2-chloro-3-methylbutane</li><li>먼 끝의 CH<sub>3</sub>: 1-chloro-3-methylbutane</li></ul>",
    },

    // ── r3-3-q029 · numeric · challenge · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q029": {
      // EN: <p>Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): C–H 414, Br–Br 193, H–Br 366, C–Br 285. Calculate ΔH for each propagation step in the bromination of methane, and hence ΔH, in <span class="unit">kJ mol-1</span>, for <span class="chem">CH4 + Br2 -> CH3Br + HBr</span>.</p>
      stem: "<p>다음 결합 엔탈피(<span class=\"unit\">kJ mol-1</span>)를 쓰시오: C–H 414, Br–Br 193, H–Br 366, C–Br 285. methane의 브로민화에서 각 전파 단계의 ΔH를 계산하고, 그로부터 <span class=\"chem\">CH4 + Br2 -> CH3Br + HBr</span>의 ΔH를 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오.</p>",
      hints: [
        // EN: Step 1: <span class="chem">CH4 + Br• -> •CH3 + HBr</span>. Step 2: <span class="chem">•CH3 + Br2 -> CH3Br + Br•</span>.
        "1단계: <span class=\"chem\">CH4 + Br• -> •CH3 + HBr</span>. 2단계: <span class=\"chem\">•CH3 + Br2 -> CH3Br + Br•</span>.",
        // EN: Add the two ΔH values: the radicals cancel.
        "두 ΔH 값을 더하세요. 라디칼은 없어져요.",
      ],
      // EN: <div class="worked__math">step 1: ΔH = 414 − 366 = +48 <span class="unit">kJ mol-1</span></div><div class="worked__math">step 2: ΔH = 193 − 285 = −92 <span class="unit">kJ mol-1</span></div><div class="worked__math">overall: ΔH = (+48) + (−92) = −44 <span class="unit">kJ mol-1</span></div><p>The first step is endothermic for bromine but exothermic for chlorine (−17 <span class="unit">kJ mol-1</span>), which helps explain why bromine reacts more slowly.</p>
      solution: "<div class=\"worked__math\">1단계: ΔH = 414 − 366 = +48 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">2단계: ΔH = 193 − 285 = −92 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">전체: ΔH = (+48) + (−92) = −44 <span class=\"unit\">kJ mol-1</span></div><p>첫 단계는 브로민에서는 흡열이지만 염소에서는 발열(−17 <span class=\"unit\">kJ mol-1</span>)이에요. 이것이 브로민이 더 느리게 반응하는 이유를 설명하는 데 도움이 돼요.</p>",
    },

    // ── r3-3-q030 · numeric · challenge · SL · Reactivity 3.3.2 · 2 marks
    "r3-3-q030": {
      // EN: <p>The Cl–Cl bond enthalpy is 242 <span class="unit">kJ mol-1</span>. Calculate the <strong>longest</strong> wavelength of light, in nm, that has enough energy to break one Cl–Cl bond. Use <i>E</i> = <i>hc</i>/<i>λ</i>, <i>h</i> = 6.63 × 10<sup>−34</sup> J s, <i>c</i> = 3.00 × 10<sup>8</sup> m s<sup>−1</sup> and <i>N</i><sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>−1</sup>.</p>
      stem: "<p>Cl–Cl 결합 엔탈피는 242 <span class=\"unit\">kJ mol-1</span>입니다. Cl–Cl 결합 하나를 끊을 만큼의 에너지를 가진 빛의 <strong>가장 긴</strong> 파장을 nm 단위로 계산하시오. <i>E</i> = <i>hc</i>/<i>λ</i>, <i>h</i> = 6.63 × 10<sup>−34</sup> J s, <i>c</i> = 3.00 × 10<sup>8</sup> m s<sup>−1</sup>, <i>N</i><sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>−1</sup>을 쓰시오.</p>",
      hints: [
        // EN: First find the energy needed for one bond: divide 242 000 J mol<sup>−1</sup> by N<sub>A</sub>.
        "먼저 결합 하나를 끊는 데 필요한 에너지를 구하세요. 242 000 J mol<sup>−1</sup>을 N<sub>A</sub>로 나누세요.",
        // EN: Then λ = hc / E, in metres. 1 nm = 10<sup>−9</sup> m.
        "그다음 λ = hc / E를 미터 단위로 구하세요. 1 nm = 10<sup>−9</sup> m.",
      ],
      // EN: <div class="worked__math">E = 242 000 / 6.02 × 10<sup>23</sup> = 4.020 × 10<sup>−19</sup> J</div><div class="worked__math">λ = (6.63 × 10<sup>−34</sup> × 3.00 × 10<sup>8</sup>) / 4.020 × 10<sup>−19</sup> = 4.95 × 10<sup>−7</sup> m</div><div class="worked__math">λ = <b>495 nm</b></div><p>Light of shorter wavelength has more energy per photon. UV light (below about 400 nm) has more than enough, which is why it starts the reaction.</p>
      solution: "<div class=\"worked__math\">E = 242 000 / 6.02 × 10<sup>23</sup> = 4.020 × 10<sup>−19</sup> J</div><div class=\"worked__math\">λ = (6.63 × 10<sup>−34</sup> × 3.00 × 10<sup>8</sup>) / 4.020 × 10<sup>−19</sup> = 4.95 × 10<sup>−7</sup> m</div><div class=\"worked__math\">λ = <b>495 nm</b></div><p>파장이 짧은 빛은 광자 하나의 에너지가 더 커요. 자외선(약 400 nm 이하)은 에너지가 충분하고도 남아서 반응을 시작시켜요.</p>",
    },

    // ── r3-3-q031 · short · challenge · SL · Reactivity 3.3.3 · 3 marks
    "r3-3-q031": {
      // EN: <p>2,2-dimethylpropane, <span class="chem">C(CH3)4</span>, gives only <strong>one</strong> monochloro product when it reacts with chlorine in UV light. Explain why, and write the two propagation steps for its formation.</p>
      stem: "<p>2,2-dimethylpropane, <span class=\"chem\">C(CH3)4</span>은 자외선 아래에서 염소와 반응할 때 한 곳만 염소로 치환된 생성물이 <strong>한 가지</strong>만 생깁니다. 그 이유를 설명하고(explain), 그 생성물이 생기는 두 전파 단계를 쓰시오.</p>",
      hints: [
        // EN: Draw the molecule. How many different kinds of H atom are there?
        "분자를 그려 보세요. H 원자의 종류가 몇 가지인가요?",
        // EN: The propagation steps follow the same pattern as for methane.
        "전파 단계는 methane의 경우와 같은 방식이에요.",
      ],
      // EN: <p>All twelve H atoms are equivalent: each is on one of four identical CH<sub>3</sub> groups joined to the same central carbon. So replacing any one of them gives the same product, <span class="chem">(CH3)3CCH2Cl</span>.</p><p><span class="chem">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span></p><p><span class="chem">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span></p>
      answer: "<p>H 원자 열두 개가 모두 같다. 모두 같은 중심 탄소에 붙은 똑같은 네 개의 CH<sub>3</sub>기 중 하나에 있다. 따라서 어느 것을 치환해도 같은 생성물 <span class=\"chem\">(CH3)3CCH2Cl</span>이 된다.</p><p><span class=\"chem\">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span></p><p><span class=\"chem\">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span></p>",
      markscheme: [
        // EN: All the hydrogen atoms are equivalent (all in identical CH<sub>3</sub> groups on the same carbon), so only one monosubstituted product is possible.
        "모든 수소 원자가 같으므로(같은 탄소에 붙은 똑같은 CH<sub>3</sub>기에 있음) 한 곳만 치환된 생성물은 한 가지만 가능하다.",
        // EN: <span class="chem">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span> (or with C<sub>5</sub>H<sub>12</sub> and C<sub>5</sub>H<sub>11</sub>•).
        "<span class=\"chem\">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span> (C<sub>5</sub>H<sub>12</sub>와 C<sub>5</sub>H<sub>11</sub>•로 써도 된다).",
        // EN: <span class="chem">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span> (or with C<sub>5</sub>H<sub>11</sub>• and C<sub>5</sub>H<sub>11</sub>Cl).
        "<span class=\"chem\">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span> (C<sub>5</sub>H<sub>11</sub>•와 C<sub>5</sub>H<sub>11</sub>Cl로 써도 된다).",
      ],
    },

    // ── r3-3-q032 · mcq · challenge · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q032": {
      // EN: <p>A chemist wants to make mostly chloromethane, with little dichloromethane. Which change helps most?</p>
      stem: "<p>한 화학자가 dichloromethane은 적게, chloromethane은 주로 만들고 싶어 합니다. 어떤 변화가 가장 도움이 되나요?</p>",
      options: [
        // EN: Use a large excess of chlorine.
        "염소를 크게 과량으로 쓴다.",
        // EN: Carry out the reaction in the dark.
        "어둠에서 반응시킨다.",
        // EN: Use a large excess of methane.
        "methane을 크게 과량으로 쓴다.",
        // EN: Use bromine instead of chlorine.
        "염소 대신 브로민을 쓴다.",
      ],
      // EN: <p>With much more CH<sub>4</sub> than CH<sub>3</sub>Cl in the mixture, a Cl• radical is far more likely to collide with a methane molecule than with a chloromethane molecule, so little further substitution happens.</p>
      solution: "<p>혼합물에 CH<sub>3</sub>Cl보다 CH<sub>4</sub>가 훨씬 많으면 Cl• 라디칼은 chloromethane 분자보다 methane 분자와 충돌할 가능성이 훨씬 커요. 그래서 추가 치환이 거의 일어나지 않아요.</p>",
      misconception: {
        // EN (option A): Excess chlorine makes further substitution more likely, giving more CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>.
        "0": "염소가 과량이면 추가 치환이 더 잘 일어나 CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub>, CCl<sub>4</sub>가 더 많이 생겨요.",
        // EN (option B): In the dark no Cl• radicals form, so no reaction happens at all.
        "1": "어둠에서는 Cl• 라디칼이 생기지 않으므로 반응이 전혀 일어나지 않아요.",
        // EN (option D): Bromine would give bromomethane, not chloromethane.
        "3": "브로민을 쓰면 chloromethane이 아니라 bromomethane이 생겨요.",
      },
    },

    // ── r3-3-q033 · mcq · challenge · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q033": {
      // EN: <p>In a mixture of methane and chlorine, UV light breaks Cl–Cl bonds rather than C–H bonds. Bond enthalpies: Cl–Cl 242 <span class="unit">kJ mol-1</span>, C–H 414 <span class="unit">kJ mol-1</span>. Which explanation is correct?</p>
      stem: "<p>methane과 염소의 혼합물에서 자외선은 C–H 결합이 아니라 Cl–Cl 결합을 끊어요. 결합 엔탈피: Cl–Cl 242 <span class=\"unit\">kJ mol-1</span>, C–H 414 <span class=\"unit\">kJ mol-1</span>. 옳은 설명은 무엇인가요?</p>",
      options: [
        // EN: The Cl–Cl bond is polar, so it breaks more easily.
        "Cl–Cl 결합은 극성이라서 더 쉽게 끊어진다.",
        // EN: C–H bonds can only break heterolytically.
        "C–H 결합은 불균일 분해로만 끊어질 수 있다.",
        // EN: Chlorine molecules have unpaired electrons that absorb the light.
        "염소 분자에는 빛을 흡수하는 홀전자가 있다.",
        // EN: The Cl–Cl bond is weaker, so less energy is needed to break it.
        "Cl–Cl 결합이 더 약해서 끊는 데 에너지가 덜 든다.",
      ],
      // EN: <p>Breaking Cl–Cl needs 242 <span class="unit">kJ mol-1</span>, much less than the 414 <span class="unit">kJ mol-1</span> for C–H. So the energy from UV light breaks the weaker Cl–Cl bond and makes Cl• radicals.</p>
      solution: "<p>Cl–Cl을 끊는 데는 242 <span class=\"unit\">kJ mol-1</span>가 필요해요. C–H의 414 <span class=\"unit\">kJ mol-1</span>보다 훨씬 적어요. 그래서 자외선 에너지는 더 약한 Cl–Cl 결합을 끊어 Cl• 라디칼을 만들어요.</p>",
      misconception: {
        // EN (option A): Cl–Cl is a bond between identical atoms, so it is non-polar.
        "0": "Cl–Cl은 같은 원자 사이의 결합이므로 무극성이에요.",
        // EN (option B): C–H bonds can break homolytically. A chlorine radical breaks one in the first propagation step.
        "1": "C–H 결합도 균일 분해로 끊어질 수 있어요. 첫 번째 전파 단계에서 염소 라디칼이 C–H 결합을 끊어요.",
        // EN (option C): All the electrons in Cl<sub>2</sub> are paired. The radicals only form after the bond breaks.
        "2": "Cl<sub>2</sub>의 전자는 모두 쌍을 이루어요. 라디칼은 결합이 끊어진 뒤에야 생겨요.",
      },
    },

  }
});
