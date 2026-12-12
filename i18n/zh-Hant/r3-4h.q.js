/* r3-4h — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-4h', {
  questions: {

    // ── r3-4h-q001 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q001": {
      // EN: <p>Which statement defines a Lewis acid?</p>
      stem: "<p>以下哪項陳述定義了路易斯酸？</p>",
      options: [
        // EN: A proton donor
        "質子給予體",
        // EN: An electron-pair donor
        "電子對給予體",
        // EN: A species that loses electrons
        "失去電子的物種",
        // EN: An electron-pair acceptor
        "電子對接受體",
      ],
      hints: [
        // EN: The Lewis theory is about electron pairs.
        "路易斯理論討論的是電子對。",
        // EN: The acid is the partner that receives the pair.
        "酸是接受電子對的一方。",
      ],
      // EN: <p>A Lewis acid is an <strong>electron-pair acceptor</strong>. A Lewis base is an electron-pair donor.</p>
      solution: "<p>路易斯酸是<strong>電子對接受體</strong>。路易斯鹼是電子對給予體。</p>",
      misconception: {
        // EN (option A): That is the Brønsted–Lowry definition of an acid. The Lewis theory is about electron pairs, not protons.
        "0": "這是布忍斯特–勞里對酸的定義。路易斯理論討論的是電子對，而不是質子。",
        // EN (option B): An electron-pair donor is a Lewis <em>base</em>. The acid is the species that takes the pair.
        "1": "電子對給予體是路易斯<em>鹼</em>。酸是接受電子對的物種。",
        // EN (option C): Losing electrons is oxidation (Reactivity 3.2). In a Lewis reaction no electrons are transferred completely; a pair becomes shared.
        "2": "失去電子是氧化（Reactivity 3.2）。在路易斯反應中，電子並沒有完全轉移；而是形成一對共用電子。",
      },
    },

    // ── r3-4h-q002 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q002": {
      // EN: <p>Which species can act as a Lewis base?</p>
      stem: "<p>以下哪個物種可以充當路易斯鹼？</p>",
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
        "路易斯鹼必須有一對可以給出的電子。",
        // EN: Look for a lone pair.
        "找出孤電子對。",
      ],
      // EN: <p><span class="chem">NH<sub>3</sub><span></span></span> has a lone pair on N, which it can donate. It is a Lewis base. <span class="chem">BF<sub>3</sub><span></span></span> and <span class="chem">Fe<sup>3+</sup><span></span></span> are Lewis acids; <span class="chem">CH<sub>4</sub><span></span></span> is neither.</p>
      solution: "<p><span class=\"chem\">NH<sub>3</sub><span></span></span> 的 N 上有一個孤電子對，可以給出，所以它是路易斯鹼。<span class=\"chem\">BF<sub>3</sub><span></span></span> 和 <span class=\"chem\">Fe<sup>3+</sup><span></span></span> 是路易斯酸；<span class=\"chem\">CH<sub>4</sub><span></span></span> 兩者都不是。</p>",
      misconception: {
        // EN (option A): B in <span class="chem">BF<sub>3</sub><span></span></span> has only six outer electrons and no lone pair. It accepts a pair, so it is a Lewis acid.
        "0": "<span class=\"chem\">BF<sub>3</sub><span></span></span> 中的 B 只有六個外層電子，沒有孤電子對。它接受電子對，所以是路易斯酸。",
        // EN (option B): Every outer electron of C in <span class="chem">CH<sub>4</sub><span></span></span> is in a C–H bond. With no lone pair, methane cannot donate a pair.
        "1": "<span class=\"chem\">CH<sub>4</sub><span></span></span> 中 C 的每個外層電子都在 C–H 鍵內。沒有孤電子對，甲烷不能給出電子對。",
        // EN (option C): A positive metal ion accepts electron pairs from ligands. It is a Lewis acid.
        "2": "帶正電的金屬離子會從配位體接受電子對。它是路易斯酸。",
      },
    },

    // ── r3-4h-q003 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q003": {
      // EN: <p>Boron trifluoride reacts with fluoride ions: <span class="chem">BF3 + F- -> BF4-</span>. Which species is the Lewis acid?</p>
      stem: "<p>三氟化硼與氟離子反應：<span class=\"chem\">BF3 + F- -> BF4-</span>。哪一個物種是路易斯酸？</p>",
      options: [
        // EN: <span class="chem">BF<sub>3</sub><span></span></span>
        "<span class=\"chem\">BF<sub>3</sub><span></span></span>",
        // EN: <span class="chem">F<sup>−</sup><span></span></span>
        "<span class=\"chem\">F<sup>−</sup><span></span></span>",
        // EN: <span class="chem">BF<sub>4</sub><sup>−</sup><span></span></span>
        "<span class=\"chem\">BF<sub>4</sub><sup>−</sup><span></span></span>",
        // EN: Neither reactant, because no proton is transferred
        "兩種反應物都不是，因為沒有質子轉移",
      ],
      hints: [
        // EN: Which reactant has an incomplete octet?
        "哪一種反應物的八隅體不完整？",
        // EN: The acid accepts the pair of electrons.
        "酸接受電子對。",
      ],
      // EN: <p>B in <span class="chem">BF<sub>3</sub><span></span></span> has only six outer electrons. It accepts a lone pair from <span class="chem">F<sup>−</sup><span></span></span>, forming a coordination bond. So <span class="chem">BF<sub>3</sub><span></span></span> is the Lewis acid and <span class="chem">F<sup>−</sup><span></span></span> is the Lewis base.</p>
      solution: "<p><span class=\"chem\">BF<sub>3</sub><span></span></span> 中的 B 只有六個外層電子。它從 <span class=\"chem\">F<sup>−</sup><span></span></span> 接受一個孤電子對，形成配位鍵。所以 <span class=\"chem\">BF<sub>3</sub><span></span></span> 是路易斯酸，<span class=\"chem\">F<sup>−</sup><span></span></span> 是路易斯鹼。</p>",
      misconception: {
        // EN (option B): <span class="chem">F<sup>−</sup><span></span></span> has four lone pairs and donates one of them. It is the Lewis base.
        "1": "<span class=\"chem\">F<sup>−</sup><span></span></span> 有四個孤電子對，並給出其中一個。它是路易斯鹼。",
        // EN (option C): <span class="chem">BF<sub>4</sub><sup>−</sup><span></span></span> is the product. Acid and base are the reactants that accept and donate the pair.
        "2": "<span class=\"chem\">BF<sub>4</sub><sup>−</sup><span></span></span> 是生成物。酸和鹼是接受和給出電子對的反應物。",
        // EN (option D): The Lewis theory does not need a proton. Any electron-pair acceptor is a Lewis acid.
        "3": "路易斯理論不需要質子。任何電子對接受體都是路易斯酸。",
      },
    },

    // ── r3-4h-q004 · multi · exam · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q004": {
      // EN: <p>Which of these are Lewis acid–base reactions? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些是路易斯酸鹼反應？選出<strong>所有</strong>正確的選項。</p>",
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
        "<span class=\"chem\">CH4 + Cl2 -> CH3Cl + HCl</span>（在紫外光下）",
      ],
      hints: [
        // EN: In a Lewis acid–base reaction a lone pair is donated to form a new bond.
        "在路易斯酸鹼反應中，孤電子對被給出以形成新鍵。",
        // EN: A nucleophile is a Lewis base and the carbon it attacks is a Lewis acid.
        "親核試劑是路易斯鹼，被它攻擊的碳是路易斯酸。",
      ],
      // EN: <ul><li><span class="chem">NH<sub>3</sub><span></span></span> donates its lone pair to <span class="chem">H<sup>+</sup><span></span></span>: yes.</li><li>Each <span class="chem">Cl<sup>−</sup><span></span></span> ligand donates a pair to <span class="chem">Cu<sup>2+</sup><span></span></span>: yes.</li><li>Sodium and chlorine: electron transfer (redox): no.</li><li><span class="chem">OH<sup>−</sup><span></span></span> (nucleophile, Lewis base) donates a pair to the δ+ carbon (electrophile, Lewis acid): yes.</li><li>Methane and chlorine: radicals: no.</li></ul>
      solution: "<ul><li><span class=\"chem\">NH<sub>3</sub><span></span></span> 把孤電子對給予 <span class=\"chem\">H<sup>+</sup><span></span></span>：是。</li><li>每個 <span class=\"chem\">Cl<sup>−</sup><span></span></span> 配位體把一對電子給予 <span class=\"chem\">Cu<sup>2+</sup><span></span></span>：是。</li><li>鈉和氯：電子轉移（氧化還原）：不是。</li><li><span class=\"chem\">OH<sup>−</sup><span></span></span>（親核試劑，路易斯鹼）把一對電子給予 δ+ 碳（親電試劑，路易斯酸）：是。</li><li>甲烷和氯：自由基：不是。</li></ul>",
      misconception: {
        // EN (option C): Sodium transfers electrons completely to chlorine. This is a redox reaction, not the sharing of a donated pair.
        "2": "鈉把電子完全轉移給氯。這是氧化還原反應，不是共用被給出的電子對。",
        // EN (option E): This is radical substitution. Bonds break homolytically and single electrons move, not pairs.
        "4": "這是自由基取代反應。鍵均裂，移動的是單個電子，不是電子對。",
      },
    },

    // ── r3-4h-q005 · short · exam · AHL · Reactivity 3.4.6 · 2 marks
    "r3-4h-q005": {
      // EN: <p>Explain why every Brønsted–Lowry base is also a Lewis base, but not every Lewis acid is a Brønsted–Lowry acid. Give one example of a Lewis acid that is not a Brønsted–Lowry acid.</p>
      stem: "<p>解釋為何每個布忍斯特–勞里鹼也是路易斯鹼，但並非每個路易斯酸都是布忍斯特–勞里酸。舉出一個不是布忍斯特–勞里酸的路易斯酸為例。</p>",
      hints: [
        // EN: How does a base form a bond to H<sup>+</sup>? Where do the bonding electrons come from?
        "鹼怎樣與 H<sup>+</sup> 形成鍵？鍵合電子從哪裏來？",
        // EN: Think of an electron-pair acceptor with no hydrogen atoms.
        "想一想沒有氫原子的電子對接受體。",
      ],
      // EN: <p>The Lewis theory is wider. Every proton transfer is also an electron-pair donation to H<sup>+</sup>. But many electron-pair acceptors contain no hydrogen at all.</p>
      solution: "<p>路易斯理論的涵蓋範圍較闊。每個質子轉移，同時也是向 H<sup>+</sup> 給出電子對。但許多電子對接受體根本不含氫。</p>",
      // EN: <p>A Brønsted–Lowry base accepts a proton by donating a lone pair to it, so it is an electron-pair donor, a Lewis base. A Lewis acid only has to accept an electron pair; it does not need a proton to donate. For example, <span class="chem">BF<sub>3</sub><span></span></span> (or <span class="chem">AlCl<sub>3</sub><span></span></span>, or a transition element ion such as <span class="chem">Cu<sup>2+</sup><span></span></span>) accepts a pair but has no H<sup>+</sup> to donate.</p>
      answer: "<p>布忍斯特–勞里鹼把孤電子對給予質子來接受質子，所以它是電子對給予體，即路易斯鹼。路易斯酸只需要接受電子對；它不需要有質子可以給出。例如 <span class=\"chem\">BF<sub>3</sub><span></span></span>（或 <span class=\"chem\">AlCl<sub>3</sub><span></span></span>，或過渡元素離子如 <span class=\"chem\">Cu<sup>2+</sup><span></span></span>）接受電子對，但沒有 H<sup>+</sup> 可以給出。</p>",
      markscheme: [
        // EN: To accept a proton, a Brønsted–Lowry base must donate a lone pair (to form the bond to H⁺), so it is an electron-pair donor / Lewis base.
        "布忍斯特–勞里鹼要接受質子，必須給出孤電子對（以形成與 H⁺ 的鍵），所以它是電子對給予體／路易斯鹼。",
        // EN: A Lewis acid need not contain H / donate a proton; example such as BF₃, AlCl₃ or a transition metal ion.
        "路易斯酸不一定含有 H／給出質子；例子如 BF₃、AlCl₃ 或過渡金屬離子。",
      ],
    },

    // ── r3-4h-q006 · mcq · exam · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q006": {
      // EN: <p>In the second step of the addition of HBr to ethene, a bromide ion bonds to a carbocation:</p><p><span class="chem">CH3CH2+ + Br- -> CH3CH2Br</span></p><p>Which row describes the two reactants?</p>
      stem: "<p>在 HBr 與乙烯加成的第二步中，溴離子與碳正離子成鍵：</p><p><span class=\"chem\">CH3CH2+ + Br- -> CH3CH2Br</span></p><p>哪一行描述了這兩種反應物？</p>",
      options: [
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis acid and electrophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis base and nucleophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>：路易斯酸和親電試劑；<span class=\"chem\">Br<sup>−</sup><span></span></span>：路易斯鹼和親核試劑",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis base and nucleophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis acid and electrophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>：路易斯鹼和親核試劑；<span class=\"chem\">Br<sup>−</sup><span></span></span>：路易斯酸和親電試劑",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis acid and nucleophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis base and electrophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>：路易斯酸和親核試劑；<span class=\"chem\">Br<sup>−</sup><span></span></span>：路易斯鹼和親電試劑",
        // EN: Neither is a Lewis acid or base, because this is an organic reaction
        "兩者都不是路易斯酸或路易斯鹼，因為這是有機反應",
      ],
      hints: [
        // EN: Which reactant has a lone pair to give?
        "哪一種反應物有孤電子對可以給出？",
        // EN: Nucleophile = electron-pair donor = Lewis base.
        "親核試劑 = 電子對給予體 = 路易斯鹼。",
      ],
      // EN: <p><span class="chem">Br<sup>−</sup><span></span></span> donates a lone pair: it is the nucleophile and the Lewis base. The carbocation accepts the pair: it is the electrophile and the Lewis acid.</p>
      solution: "<p><span class=\"chem\">Br<sup>−</sup><span></span></span> 給出孤電子對：它是親核試劑，也是路易斯鹼。碳正離子接受電子對：它是親電試劑，也是路易斯酸。</p>",
      misconception: {
        // EN (option B): The carbocation has only three bonds and a positive charge. It cannot give a pair; it accepts one.
        "1": "碳正離子只有三個鍵和一個正電荷。它不能給出電子對，只能接受。",
        // EN (option C): A nucleophile is an electron-pair donor, so it must be a Lewis base, not a Lewis acid. The labels in this row contradict each other.
        "2": "親核試劑是電子對給予體，所以必定是路易斯鹼，不是路易斯酸。這一行的稱呼互相矛盾。",
        // EN (option D): Lewis theory applies to organic reactions too: nucleophiles are Lewis bases and electrophiles are Lewis acids.
        "3": "路易斯理論同樣適用於有機反應：親核試劑是路易斯鹼，親電試劑是路易斯酸。",
      },
    },

    // ── r3-4h-q007 · mcq · foundation · AHL · Reactivity 3.4.7 · 1 mark
    "r3-4h-q007": {
      // EN: <p>Ammonia reacts with boron trifluoride to form <span class="chem">H3NBF3</span>. Which statement about the new N–B bond is correct?</p>
      stem: "<p>氨與三氟化硼反應，形成 <span class=\"chem\">H3NBF3</span>。關於新形成的 N–B 鍵，以下哪項陳述正確？</p>",
      options: [
        // EN: Both shared electrons came from the B atom.
        "兩個共用電子都來自 B 原子。",
        // EN: One shared electron came from N and one from B.
        "一個共用電子來自 N，一個來自 B。",
        // EN: Electrons were transferred from N to B, so the bond is ionic.
        "電子由 N 轉移到 B，所以這個鍵是離子鍵。",
        // EN: Both shared electrons came from the N atom.
        "兩個共用電子都來自 N 原子。",
      ],
      hints: [
        // EN: Which atom has a lone pair before the reaction?
        "反應前，哪一個原子有孤電子對？",
      ],
      // EN: <p>N donates its lone pair to B. Both electrons in the N–B bond come from N, so it is a <strong>coordination bond</strong>. NH<sub>3</sub> is the Lewis base and BF<sub>3</sub> the Lewis acid.</p>
      solution: "<p>N 把孤電子對給予 B。N–B 鍵中的兩個電子都來自 N，所以它是<strong>配位鍵</strong>。NH<sub>3</sub> 是路易斯鹼，BF<sub>3</sub> 是路易斯酸。</p>",
      misconception: {
        // EN (option A): B in <span class="chem">BF<sub>3</sub><span></span></span> has no lone pair to give. It is the acceptor.
        "0": "<span class=\"chem\">BF<sub>3</sub><span></span></span> 中的 B 沒有孤電子對可以給出。它是接受體。",
        // EN (option B): That describes an ordinary covalent bond. Here N gives its lone pair, so both electrons come from N.
        "1": "那是普通共價鍵的情況。這裏 N 給出孤電子對，所以兩個電子都來自 N。",
        // EN (option C): The pair is shared between N and B, not transferred. The bond is covalent.
        "2": "電子對是由 N 和 B 共用的，不是轉移。這個鍵是共價鍵。",
      },
    },

    // ── r3-4h-q008 · multi · exam · AHL · Reactivity 3.4.7 · 1 mark
    "r3-4h-q008": {
      // EN: <p>Water reacts with a proton: <span class="chem">H2O + H+ -> H3O+</span>. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>水與質子反應：<span class=\"chem\">H2O + H+ -> H3O+</span>。以下哪些陳述正確？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: A coordination bond forms from a lone pair on O.
        "O 上的孤電子對形成配位鍵。",
        // EN: <span class="chem">H<sup>+</sup><span></span></span> acts as a Lewis acid.
        "<span class=\"chem\">H<sup>+</sup><span></span></span> 充當路易斯酸。",
        // EN: Water acts as a Lewis acid because it gains a proton.
        "水充當路易斯酸，因為它得到質子。",
        // EN: In <span class="chem">H<sub>3</sub>O<sup>+</sup><span></span></span>, the three O–H bonds are identical once formed.
        "在 <span class=\"chem\">H<sub>3</sub>O<sup>+</sup><span></span></span> 中，三個 O–H 鍵一旦形成便完全相同。",
        // EN: The reaction is a Lewis acid–base reaction but not a Brønsted–Lowry one.
        "這個反應是路易斯酸鹼反應，但不是布忍斯特–勞里反應。",
      ],
      hints: [
        // EN: Who gives the electron pair, and who receives it?
        "誰給出電子對，誰接受電子對？",
        // EN: Can one reaction fit both theories?
        "一個反應可以同時符合兩種理論嗎？",
      ],
      // EN: <p>A lone pair on O is donated to <span class="chem">H<sup>+</sup><span></span></span> (a Lewis acid with an empty orbital), forming a coordination bond. Once formed, it is the same as the other two O–H bonds. The reaction is acid–base in both the Lewis and the Brønsted–Lowry sense.</p>
      solution: "<p>O 上的孤電子對被給予 <span class=\"chem\">H<sup>+</sup><span></span></span>（有空軌態的路易斯酸），形成配位鍵。它一旦形成，就與另外兩個 O–H 鍵相同。這個反應按路易斯理論和布忍斯特–勞里理論來看，都是酸鹼反應。</p>",
      misconception: {
        // EN (option C): Water gives the electron pair, so it is the Lewis base. Gaining a proton makes it a Brønsted–Lowry base, which fits.
        "2": "水給出電子對，所以它是路易斯鹼。得到質子使它成為布忍斯特–勞里鹼，兩者並不矛盾。",
        // EN (option E): It is both: a proton is transferred to water (Brønsted–Lowry), and that happens by water donating a lone pair (Lewis).
        "4": "兩者都是：質子轉移到水（布忍斯特–勞里），而這是通過水給出孤電子對（路易斯）而發生的。",
      },
    },

    // ── r3-4h-q009 · short · challenge · AHL · Reactivity 3.4.7 · 3 marks
    "r3-4h-q009": {
      // EN: <p>Aluminium chloride, <span class="chem">AlCl3</span>, reacts with chloride ions to form <span class="chem">AlCl4-</span>.</p><p>Explain this reaction using Lewis acid–base theory, and deduce the shape of <span class="chem">AlCl4-</span>.</p>
      stem: "<p>氯化鋁 <span class=\"chem\">AlCl3</span> 與氯離子反應，形成 <span class=\"chem\">AlCl4-</span>。</p><p>用路易斯酸鹼理論解釋這個反應，並推斷 <span class=\"chem\">AlCl4-</span> 的形狀。</p>",
      hints: [
        // EN: Count the outer electrons on Al in <span class="chem">AlCl<sub>3</sub><span></span></span>.
        "數一數 <span class=\"chem\">AlCl<sub>3</sub><span></span></span> 中 Al 的外層電子。",
        // EN: For the shape, count the electron domains around Al in the product (Structure 2.2).
        "至於形狀，數一數生成物中 Al 周圍的電子域（Structure 2.2）。",
      ],
      // EN: <p>The same pattern as <span class="chem">BF<sub>3</sub><span></span></span> + <span class="chem">NH<sub>3</sub><span></span></span>: an atom with an incomplete octet accepts a donated pair. After the reaction all four Al–Cl bonds are identical.</p>
      solution: "<p>模式與 <span class=\"chem\">BF<sub>3</sub><span></span></span> + <span class=\"chem\">NH<sub>3</sub><span></span></span> 相同：八隅體不完整的原子接受被給出的電子對。反應後，四個 Al–Cl 鍵完全相同。</p>",
      // EN: <p>In <span class="chem">AlCl<sub>3</sub><span></span></span> the Al atom has only six outer electrons (an incomplete octet), so it can accept an electron pair: it is the Lewis acid. <span class="chem">Cl<sup>−</sup><span></span></span> donates one of its lone pairs: it is the Lewis base. A coordination bond forms from Cl to Al. In <span class="chem">AlCl<sub>4</sub><sup>−</sup><span></span></span> Al has four bonding domains and no lone pairs, so the ion is tetrahedral (109.5°).</p>
      answer: "<p>在 <span class=\"chem\">AlCl<sub>3</sub><span></span></span> 中，Al 原子只有六個外層電子（八隅體不完整），所以它可以接受電子對：它是路易斯酸。<span class=\"chem\">Cl<sup>−</sup><span></span></span> 給出它的一個孤電子對：它是路易斯鹼。由 Cl 到 Al 形成配位鍵。在 <span class=\"chem\">AlCl<sub>4</sub><sup>−</sup><span></span></span> 中，Al 有四個鍵合電子域，沒有孤電子對，所以這個離子是四面體形 (109.5°)。</p>",
      markscheme: [
        // EN: Al in AlCl₃ has an incomplete octet / six outer electrons / can accept a pair, so AlCl₃ is the Lewis acid.
        "AlCl₃ 中的 Al 八隅體不完整／有六個外層電子／可以接受電子對，所以 AlCl₃ 是路易斯酸。",
        // EN: Cl⁻ donates a lone pair / is the Lewis base, forming a coordination bond.
        "Cl⁻ 給出孤電子對／是路易斯鹼，形成配位鍵。",
        // EN: AlCl₄⁻: four electron domains, no lone pairs on Al, so tetrahedral (109.5°).
        "AlCl₄⁻：四個電子域，Al 上沒有孤電子對，所以是四面體形 (109.5°)。",
      ],
    },

    // ── r3-4h-q010 · numeric · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q010": {
      // EN: <p>Six water molecules act as ligands to one <span class="chem">Fe^3+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>六個水分子作為配位體與一個 <span class=\"chem\">Fe^3+</span> 離子結合。推斷這個絡離子的電荷。答案要連正負號寫出。</p>",
      hints: [
        // EN: What is the charge of a water molecule?
        "水分子的電荷是多少？",
        // EN: charge = charge on metal ion + sum of ligand charges.
        "電荷 = 金屬離子的電荷 + 配位體電荷之和。",
      ],
      // EN: <div class="worked__math">+3 + 6(0) = <b>+3</b></div><p>The complex ion is [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>. Neutral ligands do not change the charge.</p>
      solution: "<div class=\"worked__math\">+3 + 6(0) = <b>+3</b></div><p>這個絡離子是 [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>。中性配位體不會改變電荷。</p>",
    },

    // ── r3-4h-q011 · numeric · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q011": {
      // EN: <p>Four chloride ions act as ligands to one <span class="chem">Cu^2+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>四個氯離子作為配位體與一個 <span class=\"chem\">Cu^2+</span> 離子結合。推斷這個絡離子的電荷。答案要連正負號寫出。</p>",
      hints: [
        // EN: Each chloride ligand has a charge of −1.
        "每個氯離子配位體的電荷是 −1。",
        // EN: +2 + 4(−1) = ?
        "+2 + 4(−1) = ?",
      ],
      // EN: <div class="worked__math">+2 + 4(−1) = <b>−2</b></div><p>The complex ion is [CuCl<sub>4</sub>]<sup>2−</sup>.</p>
      solution: "<div class=\"worked__math\">+2 + 4(−1) = <b>−2</b></div><p>這個絡離子是 [CuCl<sub>4</sub>]<sup>2−</sup>。</p>",
    },

    // ── r3-4h-q012 · mcq · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q012": {
      // EN: <p>Which statement about the ligands in a complex ion is correct?</p>
      stem: "<p>關於絡離子中的配位體，以下哪項陳述正確？</p>",
      options: [
        // EN: Each ligand accepts an electron pair from the metal ion.
        "每個配位體從金屬離子接受一對電子。",
        // EN: Each ligand must be a negative ion.
        "每個配位體必須是負離子。",
        // EN: Each ligand transfers one electron to the metal ion.
        "每個配位體把一個電子轉移給金屬離子。",
        // EN: Each ligand donates an electron pair to the metal ion.
        "每個配位體把一對電子給予金屬離子。",
      ],
      hints: [
        // EN: A ligand is a Lewis base.
        "配位體是路易斯鹼。",
      ],
      // EN: <p>A ligand donates a lone pair to the transition element ion, forming a coordination bond. Ligands can be neutral or negative.</p>
      solution: "<p>配位體把孤電子對給予過渡元素離子，形成配位鍵。配位體可以是中性的或帶負電的。</p>",
      misconception: {
        // EN (option A): The direction is reversed. The metal ion is the Lewis acid (acceptor); the ligand is the Lewis base (donor).
        "0": "方向反了。金屬離子是路易斯酸（接受體）；配位體是路易斯鹼（給予體）。",
        // EN (option B): Neutral molecules with a lone pair, such as <span class="chem">H<sub>2</sub>O<span></span></span> and <span class="chem">NH<sub>3</sub><span></span></span>, are common ligands.
        "1": "帶孤電子對的中性分子，例如 <span class=\"chem\">H<sub>2</sub>O<span></span></span> 和 <span class=\"chem\">NH<sub>3</sub><span></span></span>，是常見的配位體。",
        // EN (option C): No electron is transferred. A whole pair is donated and then shared, forming a coordination bond.
        "2": "沒有電子被轉移。整對電子被給出，然後共用，形成配位鍵。",
      },
    },

    // ── r3-4h-q013 · numeric · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q013": {
      // EN: <p>A complex ion contains one iron(II) ion and six cyanide ligands, <span class="chem">CN-</span>. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>某絡離子含有一個鐵(II)離子和六個氰離子配位體 <span class=\"chem\">CN-</span>。推斷這個絡離子的電荷。答案要連正負號寫出。</p>",
      hints: [
        // EN: Iron(II) means the ion is Fe<sup>2+</sup>.
        "鐵(II)即離子是 Fe<sup>2+</sup>。",
        // EN: +2 + 6(−1) = ?
        "+2 + 6(−1) = ?",
      ],
      // EN: <div class="worked__math">+2 + 6(−1) = <b>−4</b></div><p>The complex ion is [Fe(CN)<sub>6</sub>]<sup>4−</sup>.</p>
      solution: "<div class=\"worked__math\">+2 + 6(−1) = <b>−4</b></div><p>這個絡離子是 [Fe(CN)<sub>6</sub>]<sup>4−</sup>。</p>",
    },

    // ── r3-4h-q014 · numeric · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q014": {
      // EN: <p>Deduce the oxidation state of chromium in the complex ion <span class="chem">[Cr(NH3)4Cl2]+</span>. Give the number with its sign.</p>
      stem: "<p>推斷絡離子 <span class=\"chem\">[Cr(NH3)4Cl2]+</span> 中鉻的氧化態。答案要連正負號寫出。</p>",
      hints: [
        // EN: Let the oxidation state be x. NH<sub>3</sub> is neutral; each Cl<sup>−</sup> is −1.
        "設氧化態為 x。NH<sub>3</sub> 是中性的；每個 Cl<sup>−</sup> 是 −1。",
        // EN: x + 4(0) + 2(−1) = +1.
        "x + 4(0) + 2(−1) = +1。",
      ],
      // EN: <div class="worked__math">x + 0 + 2(−1) = +1</div><div class="worked__math">x = <b>+3</b></div><p>The complex contains Cr<sup>3+</sup>.</p>
      solution: "<div class=\"worked__math\">x + 0 + 2(−1) = +1</div><div class=\"worked__math\">x = <b>+3</b></div><p>這個絡離子含有 Cr<sup>3+</sup>。</p>",
    },

    // ── r3-4h-q015 · mcq · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q015": {
      // EN: <p>A complex ion contains one <span class="chem">Co^3+</span> ion, five <span class="chem">NH3</span> ligands and one <span class="chem">Cl-</span> ligand. What is its formula?</p>
      stem: "<p>某絡離子含有一個 <span class=\"chem\">Co^3+</span> 離子、五個 <span class=\"chem\">NH3</span> 配位體和一個 <span class=\"chem\">Cl-</span> 配位體。它的化學式是甚麼？</p>",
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
        "把所有部分的電荷加起來。",
        // EN: +3 + 5(0) + (−1) = ?
        "+3 + 5(0) + (−1) = ?",
      ],
      // EN: <div class="worked__math">+3 + 5(0) + (−1) = +2</div><p>The formula is [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup>.</p>
      solution: "<div class=\"worked__math\">+3 + 5(0) + (−1) = +2</div><p>化學式是 [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup>。</p>",
      misconception: {
        // EN (option A): That is the charge of the metal ion alone. The chloride ligand brings a charge of −1.
        "0": "那只是金屬離子本身的電荷。氯離子配位體帶有 −1 的電荷。",
        // EN (option B): The charge is not the number of ligands. Add the charges: +3 + 0 + (−1).
        "1": "電荷不等於配位體的數目。要把各電荷相加：+3 + 0 + (−1)。",
        // EN (option C): The chloride charge has been added as +1 instead of −1.
        "2": "氯離子的電荷被當作 +1 而不是 −1 來相加。",
      },
    },

    // ── r3-4h-q016 · order · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q016": {
      // EN: <p>Put these complex ions in order of their charge, <strong>most negative first</strong>. The oxidation state of each metal is given.</p>
      stem: "<p>把這些絡離子按電荷排列，<strong>最負的排在最前</strong>。已給出每個金屬的氧化態。</p>",
      options: [
        // EN: iron(II) with six <span class="chem">CN<sup>−</sup><span></span></span> ligands
        "鐵(II)與六個 <span class=\"chem\">CN<sup>−</sup><span></span></span> 配位體",
        // EN: copper(II) with four <span class="chem">Cl<sup>−</sup><span></span></span> ligands
        "銅(II)與四個 <span class=\"chem\">Cl<sup>−</sup><span></span></span> 配位體",
        // EN: chromium(III) with four <span class="chem">H<sub>2</sub>O<span></span></span> and two <span class="chem">Cl<sup>−</sup><span></span></span> ligands
        "鉻(III)與四個 <span class=\"chem\">H<sub>2</sub>O<span></span></span> 和兩個 <span class=\"chem\">Cl<sup>−</sup><span></span></span> 配位體",
        // EN: nickel(II) with six <span class="chem">NH<sub>3</sub><span></span></span> ligands
        "鎳(II)與六個 <span class=\"chem\">NH<sub>3</sub><span></span></span> 配位體",
        // EN: iron(III) with six <span class="chem">H<sub>2</sub>O<span></span></span> ligands
        "鐵(III)與六個 <span class=\"chem\">H<sub>2</sub>O<span></span></span> 配位體",
      ],
      hints: [
        // EN: Work out each charge: metal charge + ligand charges.
        "算出每個電荷：金屬的電荷 + 配位體的電荷。",
        // EN: You should get −4, −2, +1, +2 and +3.
        "你應該得到 −4、−2、+1、+2 和 +3。",
      ],
      // EN: <ul><li>[Fe(CN)<sub>6</sub>]<sup>4−</sup>: +2 + 6(−1) = −4</li><li>[CuCl<sub>4</sub>]<sup>2−</sup>: +2 + 4(−1) = −2</li><li>[Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]<sup>+</sup>: +3 + 0 + 2(−1) = +1</li><li>[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup>: +2 + 0 = +2</li><li>[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>: +3 + 0 = +3</li></ul>
      solution: "<ul><li>[Fe(CN)<sub>6</sub>]<sup>4−</sup>：+2 + 6(−1) = −4</li><li>[CuCl<sub>4</sub>]<sup>2−</sup>：+2 + 4(−1) = −2</li><li>[Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]<sup>+</sup>：+3 + 0 + 2(−1) = +1</li><li>[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup>：+2 + 0 = +2</li><li>[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>：+3 + 0 = +3</li></ul>",
    },

    // ── r3-4h-q017 · numeric · challenge · AHL · Reactivity 3.4.8 · 2 marks
    "r3-4h-q017": {
      // EN: <p>The solid <span class="chem">[Co(NH3)6]Cl3</span> dissolves in water. The complex ion stays intact and the chloride ions outside the square brackets are released.</p><p>How many moles of ions are released into solution when 1 mol of the solid dissolves?</p>
      stem: "<p>固體 <span class=\"chem\">[Co(NH3)6]Cl3</span> 溶於水。絡離子保持完整，方括號外的氯離子被釋出。</p><p>1 mol 該固體溶解時，有多少摩爾的離子釋出到溶液中？</p>",
      hints: [
        // EN: Three Cl<sup>−</sup> ions balance the charge of one complex ion. What is that charge?
        "三個 Cl<sup>−</sup> 離子平衡一個絡離子的電荷。那個電荷是多少？",
        // EN: The complex ion counts as one ion.
        "絡離子算作一個離子。",
      ],
      // EN: <div class="worked__math">charge on complex = +3 (three Cl<sup>−</sup> outside the brackets balance it)</div><div class="worked__math">[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> → [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> + 3Cl<sup>−</sup></div><div class="worked__math">1 + 3 = <b>4 mol</b> of ions</div><p>Since NH<sub>3</sub> is neutral, cobalt is in the +3 oxidation state. Only the chloride ions outside the brackets are free; none is bonded to the cobalt.</p>
      solution: "<div class=\"worked__math\">絡離子的電荷 = +3（方括號外的三個 Cl<sup>−</sup> 與它平衡）</div><div class=\"worked__math\">[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> → [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> + 3Cl<sup>−</sup></div><div class=\"worked__math\">1 + 3 = <b>4 mol</b> 離子</div><p>由於 NH<sub>3</sub> 是中性的，鈷的氧化態是 +3。只有方括號外的氯離子是自由的；沒有一個與鈷成鍵。</p>",
    },

    // ── r3-4h-q018 · mcq · challenge · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q018": {
      // EN: <p>A neutral complex has the formula <span class="chem">[M(NH3)2Cl2]</span>, where M is a transition element. What is the oxidation state of M?</p>
      stem: "<p>某中性絡合物的化學式為 <span class=\"chem\">[M(NH3)2Cl2]</span>，其中 M 是過渡元素。M 的氧化態是多少？</p>",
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
        "總電荷是 0。",
        // EN: x + 2(0) + 2(−1) = 0.
        "x + 2(0) + 2(−1) = 0。",
      ],
      // EN: <div class="worked__math">x + 2(0) + 2(−1) = 0</div><div class="worked__math">x = <b>+2</b></div>
      solution: "<div class=\"worked__math\">x + 2(0) + 2(−1) = 0</div><div class=\"worked__math\">x = <b>+2</b></div>",
      misconception: {
        // EN (option B): You have counted every ligand as −1. Ammonia is neutral; only the two chloride ligands are charged.
        "1": "你把每個配位體都當作 −1。氨是中性的；只有兩個氯離子配位體帶電荷。",
        // EN (option C): A neutral complex does not mean a neutral metal. The two chloride ligands carry −2 in total, which the metal must balance.
        "2": "絡合物是中性，並不表示金屬是中性。兩個氯離子配位體合共帶 −2，金屬必須與它平衡。",
        // EN (option D): The sign is reversed. The metal must cancel the −2 of the chloride ligands, so it is positive.
        "3": "正負號弄反了。金屬必須抵消氯離子配位體的 −2，所以是正數。",
      },
    },

    // ── r3-4h-q019 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q019": {
      // EN: <p>Which halogenoalkane reacts with aqueous hydroxide ions mainly by an SN2 mechanism?</p>
      stem: "<p>哪一種鹵烷與氫氧離子水溶液反應時，主要經 SN2 機理？</p>",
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
        "數一數與鹵素相連的碳上有多少個烷基。",
        // EN: SN2 is the route for primary halogenoalkanes.
        "SN2 是一級鹵烷的反應途徑。",
      ],
      // EN: <p>1-bromobutane is <strong>primary</strong>: the carbon bonded to Br has one alkyl group. Primary halogenoalkanes react by SN2. The other three are tertiary and react by SN1.</p>
      solution: "<p>1-溴丁烷是<strong>一級</strong>：與 Br 相連的碳有一個烷基。一級鹵烷以 SN2 反應。其餘三個是三級，以 SN1 反應。</p>",
      misconception: {
        // EN (option A): This is a tertiary halogenoalkane. It forms a stable tertiary carbocation and its crowded carbon blocks back attack, so it reacts by SN1.
        "0": "這是三級鹵烷。它形成穩定的三級碳正離子，而且擁擠的碳阻礙背面進攻，所以以 SN1 反應。",
        // EN (option B): The carbon bonded to Cl carries three alkyl groups, so this is tertiary and reacts by SN1.
        "1": "與 Cl 相連的碳有三個烷基，所以這是三級，以 SN1 反應。",
        // EN (option C): Changing the halogen does not change the class. This is still tertiary, so SN1.
        "2": "改變鹵素並不會改變類別。這仍然是三級，所以是 SN1。",
      },
    },

    // ── r3-4h-q020 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q020": {
      // EN: <p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with <span class="chem">OH-</span>(aq). What is the rate equation?</p>
      stem: "<p>2-溴-2-甲基丙烷 <span class=\"chem\">(CH3)3CBr</span> 與 <span class=\"chem\">OH-</span>(aq) 反應。速率方程式是甚麼？</p>",
      options: [
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr][OH<sup>−</sup>]
        "rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr][OH<sup>−</sup>]",
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]
        "rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]",
        // EN: rate = <i>k</i>[OH<sup>−</sup>]
        "rate = <i>k</i>[OH<sup>−</sup>]",
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sup>2</sup>
        "rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sup>2</sup>",
      ],
      hints: [
        // EN: Is the halogenoalkane primary or tertiary?
        "這是一級還是三級鹵烷？",
        // EN: Only species in the rate-determining step appear in the rate equation.
        "只有速率決定步驟中的物種才會出現在速率方程式內。",
      ],
      // EN: <p>Tertiary → SN1. The slow step is the heterolytic fission of the C–Br bond, which involves only the halogenoalkane. So rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr].</p>
      solution: "<p>三級 → SN1。慢步驟是 C–Br 鍵的異裂，只涉及鹵烷。所以 rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]。</p>",
      misconception: {
        // EN (option A): That is the SN2 rate equation. A tertiary halogenoalkane reacts by SN1, and OH<sup>−</sup> is not in the slow step.
        "0": "那是 SN2 的速率方程式。三級鹵烷以 SN1 反應，OH<sup>−</sup> 不在慢步驟中。",
        // EN (option C): The slow step is the breaking of the C–Br bond. OH<sup>−</sup> only takes part in the fast second step.
        "2": "慢步驟是 C–Br 鍵的斷開。OH<sup>−</sup> 只參與快的第二步。",
        // EN (option D): Only one molecule of halogenoalkane is in the slow step: SN1 is unimolecular, so the order is 1.
        "3": "慢步驟中只有一個鹵烷分子：SN1 是單分子反應，所以級數是 1。",
      },
    },

    // ── r3-4h-q021 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q021": {
      // EN: <p>What happens in the rate-determining step of an SN1 reaction?</p>
      stem: "<p>SN1 反應的速率決定步驟中發生甚麼事？</p>",
      options: [
        // EN: The nucleophile bonds to the carbocation.
        "親核試劑與碳正離子成鍵。",
        // EN: The C–X bond breaks homolytically, forming two radicals.
        "C–X 鍵均裂，形成兩個自由基。",
        // EN: The nucleophile and the halogenoalkane collide and react in one step.
        "親核試劑和鹵烷碰撞，並在一個步驟內反應。",
        // EN: The C–X bond breaks heterolytically, forming a carbocation and a halide ion.
        "C–X 鍵異裂，形成碳正離子和鹵離子。",
      ],
      hints: [
        // EN: SN1 has two steps. Which one is slow?
        "SN1 有兩個步驟。哪一個是慢的？",
      ],
      // EN: <p>Step 1 (slow): heterolytic fission of C–X: both bonding electrons go to X, giving X<sup>−</sup> and a carbocation. Step 2 (fast): the nucleophile bonds to the carbocation.</p>
      solution: "<p>第 1 步（慢）：C–X 異裂：兩個鍵合電子都歸 X，形成 X<sup>−</sup> 和碳正離子。第 2 步（快）：親核試劑與碳正離子成鍵。</p>",
      misconception: {
        // EN (option A): That is the second step, which is fast.
        "0": "那是第二步，它很快。",
        // EN (option B): Homolytic fission gives radicals (Reactivity 3.3). In SN1 both electrons go to the halogen.
        "1": "均裂產生自由基（Reactivity 3.3）。在 SN1 中，兩個電子都歸鹵素。",
        // EN (option C): That describes SN2, where everything happens in one step.
        "2": "那描述的是 SN2，所有變化都在一個步驟內發生。",
      },
    },

    // ── r3-4h-q022 · multi · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q022": {
      // EN: <p>Which statements describe the SN2 reaction of a primary halogenoalkane with <span class="chem">OH-</span>? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些陳述描述一級鹵烷與 <span class=\"chem\">OH-</span> 的 SN2 反應？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: It happens in one step.
        "它在一個步驟內發生。",
        // EN: It is bimolecular.
        "它是雙分子反應。",
        // EN: It goes through a carbocation intermediate.
        "它經過碳正離子中間體。",
        // EN: It gives inversion of configuration at the carbon atom.
        "它使碳原子的構型翻轉。",
        // EN: Its rate does not depend on [OH<sup>−</sup>].
        "它的速率與 [OH<sup>−</sup>] 無關。",
      ],
      hints: [
        // EN: How many species are in the single step?
        "單一步驟中有多少個物種？",
        // EN: From which side does the nucleophile attack?
        "親核試劑從哪一邊進攻？",
      ],
      // EN: <p>SN2: one step, two species (bimolecular), a transition state, attack from the side opposite the leaving group, so the configuration is inverted. rate = <i>k</i>[RX][OH<sup>−</sup>].</p>
      solution: "<p>SN2：一個步驟，兩個物種（雙分子），有過渡態，從離去基團的相反一邊進攻，所以構型翻轉。rate = <i>k</i>[RX][OH<sup>−</sup>]。</p>",
      misconception: {
        // EN (option C): SN2 goes through a transition state, not an intermediate. A primary carbocation is too unstable to form.
        "2": "SN2 經過的是過渡態，不是中間體。一級碳正離子太不穩定，不能形成。",
        // EN (option E): OH<sup>−</sup> is in the only step, so the rate is proportional to [OH<sup>−</sup>]: rate = <i>k</i>[RX][OH<sup>−</sup>].
        "4": "OH<sup>−</sup> 在唯一的步驟中，所以速率與 [OH<sup>−</sup>] 成正比：rate = <i>k</i>[RX][OH<sup>−</sup>]。",
      },
    },

    // ── r3-4h-q023 · order · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q023": {
      // EN: <p>Put these statements about the SN1 reaction of 2-chloro-2-methylpropane with <span class="chem">OH-</span> in order.</p>
      stem: "<p>把有關 2-氯-2-甲基丙烷與 <span class=\"chem\">OH-</span> 的 SN1 反應的陳述按次序排列。</p>",
      options: [
        // EN: The C–Cl bond is polar, with the carbon atom δ+.
        "C–Cl 鍵有極性，碳原子是 δ+。",
        // EN: The C–Cl bond breaks heterolytically and both electrons go to Cl, forming Cl<sup>−</sup> (slow).
        "C–Cl 鍵異裂，兩個電子都歸 Cl，形成 Cl<sup>−</sup>（慢）。",
        // EN: A tertiary carbocation is left: trigonal planar, with the positive charge on the central carbon.
        "剩下三級碳正離子：平面三角形，正電荷在中央的碳上。",
        // EN: A lone pair on the O of OH<sup>−</sup> forms a bond to the carbocation (fast).
        "OH<sup>−</sup> 的 O 上的孤電子對與碳正離子形成鍵（快）。",
        // EN: 2-methylpropan-2-ol is formed.
        "形成 2-甲基丙-2-醇。",
      ],
      hints: [
        // EN: The carbocation must exist before the nucleophile can attack it.
        "碳正離子必須先存在，親核試劑才能攻擊它。",
      ],
      // EN: <p>Polar bond → heterolytic fission (slow, rate-determining) → planar tertiary carbocation → nucleophile attacks (fast) → alcohol.</p>
      solution: "<p>有極性的鍵 → 異裂（慢，速率決定步驟）→ 平面的三級碳正離子 → 親核試劑進攻（快）→ 醇。</p>",
    },

    // ── r3-4h-q024 · short · exam · AHL · Reactivity 3.4.9 · 4 marks
    "r3-4h-q024": {
      // EN: <p>1-bromopropane, <span class="chem">CH3CH2CH2Br</span>, reacts with aqueous sodium hydroxide.</p><p>Describe the mechanism of this reaction. State what your curly arrows, any transition state and the products would show.</p>
      stem: "<p>1-溴丙烷 <span class=\"chem\">CH3CH2CH2Br</span> 與氫氧化鈉水溶液反應。</p><p>描述這個反應的機理。說明你的彎箭嘴、任何過渡態和生成物會顯示甚麼。</p>",
      hints: [
        // EN: Is 1-bromopropane primary or tertiary? So how many steps?
        "1-溴丙烷是一級還是三級？那麼有多少個步驟？",
        // EN: Two curly arrows, then a bracketed transition state.
        "兩個彎箭嘴，然後是放在方括號內的過渡態。",
      ],
      // EN: <p>1-bromopropane is primary, so the mechanism is SN2. Both arrows belong to the same single step. A drawing with the arrow pointing from carbon to the oxygen would reverse the electron flow and lose the mark.</p>
      solution: "<p>1-溴丙烷是一級，所以機理是 SN2。兩個箭嘴屬於同一個步驟。如果把箭嘴畫成由碳指向氧，電子的流向就相反，會失去分數。</p>",
      // EN: <p>SN2 (one step). A curly arrow goes from a lone pair on the O of OH<sup>−</sup> to the δ+ carbon bonded to Br, attacking from the side opposite Br. A second curly arrow goes from the C–Br bond to the Br atom. The transition state is drawn in square brackets: HO····C····Br with dashed partial bonds, the other three groups (CH<sub>2</sub>CH<sub>3</sub>, H, H) in one plane, and an overall charge of −1. The products are propan-1-ol, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH, and Br<sup>−</sup>.</p>
      answer: "<p>SN2（一個步驟）。一個彎箭嘴由 OH<sup>−</sup> 的 O 上的孤電子對指向與 Br 相連的 δ+ 碳，從與 Br 相反的一邊進攻。第二個彎箭嘴由 C–Br 鍵指向 Br 原子。過渡態畫在方括號內：HO····C····Br，部分鍵用虛線表示，其餘三個基團（CH<sub>2</sub>CH<sub>3</sub>、H、H）在同一平面上，整體電荷是 −1。生成物是丙-1-醇 CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH 和 Br<sup>−</sup>。</p>",
      markscheme: [
        // EN: Curly arrow from a lone pair (or the negative charge) on the O of OH⁻ to the C bonded to Br.
        "彎箭嘴由 OH⁻ 的 O 上的孤電子對（或負電荷）指向與 Br 相連的 C。",
        // EN: Curly arrow from the C–Br bond to Br.
        "彎箭嘴由 C–Br 鍵指向 Br。",
        // EN: Transition state in square brackets with partial bonds to both O and Br, and a negative charge.
        "過渡態放在方括號內，與 O 和 Br 都有部分鍵，並有負電荷。",
        // EN: Products: CH₃CH₂CH₂OH and Br⁻.
        "生成物：CH₃CH₂CH₂OH 和 Br⁻。",
      ],
    },

    // ── r3-4h-q025 · numeric · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q025": {
      // EN: <p>1-iodobutane reacts with <span class="chem">OH-</span>(aq) by an SN2 mechanism. The concentration of 1-iodobutane is doubled and the concentration of <span class="chem">OH-</span> is tripled. By what factor does the rate increase?</p>
      stem: "<p>1-碘丁烷以 SN2 機理與 <span class=\"chem\">OH-</span>(aq) 反應。1-碘丁烷的濃度加倍，<span class=\"chem\">OH-</span> 的濃度增至三倍。速率增加多少倍？</p>",
      hints: [
        // EN: Write the rate equation for SN2.
        "寫出 SN2 的速率方程式。",
        // EN: rate = <i>k</i>[RI][OH<sup>−</sup>], so multiply the two factors.
        "rate = <i>k</i>[RI][OH<sup>−</sup>]，所以把兩個倍數相乘。",
      ],
      // EN: <div class="worked__math">rate = <i>k</i>[RI][OH<sup>−</sup>]</div><div class="worked__math">factor = 2 × 3 = <b>6</b></div>
      solution: "<div class=\"worked__math\">rate = <i>k</i>[RI][OH<sup>−</sup>]</div><div class=\"worked__math\">倍數 = 2 × 3 = <b>6</b></div>",
    },

    // ── r3-4h-q026 · numeric · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q026": {
      // EN: <p>2-bromo-2-methylbutane, <span class="chem">(CH3)2CBrCH2CH3</span>, reacts with <span class="chem">OH-</span>(aq). The concentration of the halogenoalkane is halved and the concentration of <span class="chem">OH-</span> is doubled. By what factor does the rate change?</p>
      stem: "<p>2-溴-2-甲基丁烷 <span class=\"chem\">(CH3)2CBrCH2CH3</span> 與 <span class=\"chem\">OH-</span>(aq) 反應。鹵烷的濃度減半，<span class=\"chem\">OH-</span> 的濃度加倍。速率改變多少倍？</p>",
      hints: [
        // EN: The carbon bonded to Br carries three alkyl groups. Which mechanism?
        "與 Br 相連的碳有三個烷基。是哪一種機理？",
        // EN: SN1: rate = <i>k</i>[RBr]. [OH<sup>−</sup>] does not appear.
        "SN1：rate = <i>k</i>[RBr]。[OH<sup>−</sup>] 不會出現。",
      ],
      // EN: <div class="worked__math">tertiary → SN1 → rate = <i>k</i>[RBr]</div><div class="worked__math">factor = ½ = <b>0.5</b></div><p>Doubling [OH<sup>−</sup>] has no effect. A common slip is to multiply ½ × 2 = 1, which treats the reaction as SN2.</p>
      solution: "<div class=\"worked__math\">三級 → SN1 → rate = <i>k</i>[RBr]</div><div class=\"worked__math\">倍數 = ½ = <b>0.5</b></div><p>把 [OH<sup>−</sup>] 加倍沒有影響。常見的失誤是計算 ½ × 2 = 1，這是把反應當作 SN2。</p>",
    },

    // ── r3-4h-q027 · short · exam · AHL · Reactivity 3.4.9 · 3 marks
    "r3-4h-q027": {
      // EN: <p>Explain why 2-bromo-2-methylpropane reacts with hydroxide ions by an SN1 mechanism, while 1-bromobutane reacts by an SN2 mechanism.</p>
      stem: "<p>解釋為何 2-溴-2-甲基丙烷與氫氧離子以 SN1 機理反應，而 1-溴丁烷以 SN2 機理反應。</p>",
      hints: [
        // EN: Think about the stability of the carbocation each would form.
        "想一想它們各自會形成的碳正離子的穩定性。",
        // EN: Think about how easily OH<sup>−</sup> can reach the back of each carbon.
        "想一想 OH<sup>−</sup> 有多容易到達每個碳的背面。",
      ],
      // EN: <p>Two factors point the same way: carbocation stability (electronic) and crowding around the carbon (steric). Use both to score full marks.</p>
      solution: "<p>兩個因素指向同一個結論：碳正離子的穩定性（電子效應）和碳周圍的擁擠程度（空間效應）。兩者都要用，才能取得滿分。</p>",
      // EN: <p>2-bromo-2-methylpropane is tertiary. Heterolytic fission gives a tertiary carbocation, which is stabilized by the positive inductive effect of three alkyl groups, so it can form in a separate first step (SN1). The three bulky methyl groups also crowd the back of the carbon, so the nucleophile cannot attack from the side opposite Br (steric hindrance), which blocks SN2. 1-bromobutane is primary: a primary carbocation would be too unstable, and the carbon has only small H atoms around it, so OH<sup>−</sup> can attack from the back in one step (SN2).</p>
      answer: "<p>2-溴-2-甲基丙烷是三級。異裂形成三級碳正離子，它受三個烷基的正誘導效應穩定，所以可以在獨立的第一步形成（SN1）。三個龐大的甲基也擠在碳的背面，令親核試劑不能從與 Br 相反的一邊進攻（空間位阻），阻擋了 SN2。1-溴丁烷是一級：一級碳正離子太不穩定，而且該碳周圍只有細小的 H 原子，所以 OH<sup>−</sup> 可以從背面在一個步驟內進攻（SN2）。</p>",
      markscheme: [
        // EN: Tertiary carbocation is (relatively) stable because three alkyl groups release electron density / positive inductive effect.
        "三級碳正離子（相對）穩定，因為三個烷基釋出電子密度／正誘導效應。",
        // EN: Alkyl groups around the tertiary carbon block back-side attack / steric hindrance, so SN2 is not possible.
        "三級碳周圍的烷基阻擋背面進攻／空間位阻，所以不可能發生 SN2。",
        // EN: Primary carbocation too unstable to form, and primary carbon is accessible to back-side attack, so SN2.
        "一級碳正離子太不穩定而不能形成，而一級碳容易受背面進攻，所以是 SN2。",
      ],
    },

    // ── r3-4h-q028 · mcq · challenge · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q028": {
      // EN: <p>In an SN2 reaction, the nucleophile approaches the carbon atom from the side opposite the leaving group. Which statement describes the product?</p>
      stem: "<p>在 SN2 反應中，親核試劑從與離去基團相反的一邊接近碳原子。以下哪項陳述描述生成物？</p>",
      options: [
        // EN: The nucleophile takes the exact place of the leaving group, so the configuration is unchanged.
        "親核試劑取代離去基團原來的位置，所以構型不變。",
        // EN: A racemic mixture forms, because the nucleophile attacks from either side.
        "形成外消旋混合物，因為親核試劑從兩邊進攻。",
        // EN: The nucleophile ends up on the opposite side from where the leaving group was, and the other three groups have flipped over: the configuration is inverted.
        "親核試劑最後在離去基團原來位置的相反一邊，其餘三個基團已翻轉：構型翻轉。",
        // EN: The three other groups end up in one plane with the carbon atom.
        "其餘三個基團與碳原子最後處於同一平面。",
      ],
      hints: [
        // EN: Picture an umbrella in a strong wind.
        "想像一把在強風中的雨傘。",
      ],
      // EN: <p>As the new bond forms at the back and the old bond breaks at the front, the three other groups pass through a flat arrangement (in the transition state) and end up pointing the other way. This inversion makes SN2 stereospecific.</p>
      solution: "<p>隨着新鍵在背面形成、舊鍵在前面斷開，其餘三個基團經過平面排列（在過渡態中），最後指向另一個方向。這個翻轉令 SN2 具有立體專一性。</p>",
      misconception: {
        // EN (option A): Attack is from the back, not from the front where the leaving group sits. So the arrangement cannot be retained.
        "0": "進攻來自背面，不是來自離去基團所在的前面。所以原來的排列不可能保留。",
        // EN (option B): Attack from either side happens when there is a planar carbocation, in SN1. SN2 has no carbocation.
        "1": "從兩邊進攻發生在有平面碳正離子的時候，即 SN1。SN2 沒有碳正離子。",
        // EN (option D): The three groups are planar only in the transition state. In the product they point the other way, like an umbrella turned inside out.
        "3": "三個基團只在過渡態中是平面的。在生成物中，它們指向另一個方向，就像被吹翻的雨傘。",
      },
    },

    // ── r3-4h-q029 · short · challenge · AHL · Reactivity 3.4.9 · 3 marks
    "r3-4h-q029": {
      // EN: <p>3-bromo-3-methylhexane, <span class="chem">CH3CH2C(CH3)(Br)CH2CH2CH3</span>, has a chiral carbon atom. A sample containing only one enantiomer reacts with <span class="chem">OH-</span>(aq) by an SN1 mechanism.</p><p>Predict whether the alcohol product rotates plane-polarized light. Explain your answer.</p>
      stem: "<p>3-溴-3-甲基己烷 <span class=\"chem\">CH3CH2C(CH3)(Br)CH2CH2CH3</span> 有一個手性碳原子。只含一種對映異構體的樣本以 SN1 機理與 <span class=\"chem\">OH-</span>(aq) 反應。</p><p>預測醇生成物是否會旋轉平面偏振光，並解釋你的答案。</p>",
      hints: [
        // EN: What is the shape of the carbocation?
        "碳正離子的形狀是怎樣的？",
        // EN: Racemic mixtures were met in Structure 3.2.
        "外消旋混合物在 Structure 3.2 已經認識。",
      ],
      // EN: <p>Compare SN2: back-side attack in one step gives only one, inverted, enantiomer. In SN1 the planar intermediate loses the memory of the original arrangement.</p>
      solution: "<p>與 SN2 比較：在一個步驟內從背面進攻，只得到一種構型翻轉了的對映異構體。在 SN1 中，平面的中間體不再保留原來的排列。</p>",
      // EN: <p>The product does not rotate plane-polarized light. In SN1 the C–Br bond breaks first, giving a carbocation that is trigonal planar. OH<sup>−</sup> can attack either face of the planar carbocation with equal probability, so the two enantiomers of the alcohol form in equal amounts: a racemic mixture, which is optically inactive.</p>
      answer: "<p>生成物不會旋轉平面偏振光。在 SN1 中，C–Br 鍵先斷開，形成平面三角形的碳正離子。OH<sup>−</sup> 可以以相等的機會攻擊平面碳正離子的任何一面，所以醇的兩種對映異構體以相等的量形成：即外消旋混合物，它沒有旋光性。</p>",
      markscheme: [
        // EN: Carbocation intermediate is (trigonal) planar.
        "碳正離子中間體是（平面三角形的）平面。",
        // EN: Nucleophile attacks from either side / both faces with equal probability.
        "親核試劑從任何一邊／兩面以相等的機會進攻。",
        // EN: Racemic mixture forms, so no (net) rotation of plane-polarized light / optically inactive.
        "形成外消旋混合物，所以平面偏振光沒有（淨）旋轉／沒有旋光性。",
      ],
    },

    // ── r3-4h-q030 · mcq · challenge · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q030": {
      // EN: <p>Two energy profiles are sketched for substitution reactions. Profile P has one maximum. Profile Q has two maxima with a dip between them, and the first maximum is higher. Which row is correct?</p>
      stem: "<p>繪畫兩個取代反應的能量曲線。曲線 P 有一個極大值。曲線 Q 有兩個極大值，中間有一個低谷，而且第一個極大值較高。哪一行是正確的？</p>",
      options: [
        // EN: P: SN1, tertiary; Q: SN2, primary, with the transition state in the dip
        "P：SN1，三級；Q：SN2，一級，過渡態在低谷中",
        // EN: P: SN2, tertiary; Q: SN1, primary, with the carbocation in the dip
        "P：SN2，三級；Q：SN1，一級，碳正離子在低谷中",
        // EN: P: SN1, primary; Q: SN2, tertiary, with the carbocation at the higher maximum
        "P：SN1，一級；Q：SN2，三級，碳正離子在較高的極大值處",
        // EN: P: SN2, primary; Q: SN1, tertiary, with the carbocation in the dip
        "P：SN2，一級；Q：SN1，三級，碳正離子在低谷中",
      ],
      hints: [
        // EN: Each step has its own maximum.
        "每一步都有自己的極大值。",
        // EN: Intermediates sit in dips; transition states sit at maxima.
        "中間體位於低谷；過渡態位於極大值。",
      ],
      // EN: <p>SN2 is one step: one maximum (the transition state). SN1 is two steps: two maxima with the carbocation intermediate in the dip. The first maximum is higher because step 1 is the slow, rate-determining step.</p>
      solution: "<p>SN2 是一個步驟：一個極大值（過渡態）。SN1 是兩個步驟：兩個極大值，碳正離子中間體在低谷中。第一個極大值較高，因為第 1 步是慢的速率決定步驟。</p>",
      misconception: {
        // EN (option A): SN1 has two steps, so two maxima. A transition state is always at a maximum, never in a dip.
        "0": "SN1 有兩個步驟，所以有兩個極大值。過渡態一定在極大值處，絕不在低谷中。",
        // EN (option B): The mechanisms match the profiles, but the halogenoalkane classes are swapped: SN2 is for primary, SN1 for tertiary.
        "1": "機理與曲線相符，但鹵烷的類別調換了：SN2 用於一級，SN1 用於三級。",
        // EN (option C): An intermediate sits in a dip; transition states sit at maxima. And SN2 is the one-step route.
        "2": "中間體位於低谷；過渡態位於極大值。而且 SN2 才是一個步驟的途徑。",
      },
    },

    // ── r3-4h-q031 · mcq · foundation · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q031": {
      // EN: <p>Which halogenoalkane reacts fastest with aqueous hydroxide ions under the same conditions?</p>
      stem: "<p>在相同條件下，哪一種鹵烷與氫氧離子水溶液反應最快？</p>",
      options: [
        // EN: 1-chlorobutane
        "1-氯丁烷",
        // EN: 1-fluorobutane
        "1-氟丁烷",
        // EN: 1-bromobutane
        "1-溴丁烷",
        // EN: 1-iodobutane
        "1-碘丁烷",
      ],
      hints: [
        // EN: The C–X bond breaks in the mechanism.
        "機理中 C–X 鍵會斷開。",
        // EN: Which C–X bond is the weakest?
        "哪一個 C–X 鍵最弱？",
      ],
      // EN: <p>The C–I bond is the weakest of the four, so it breaks most easily and 1-iodobutane reacts fastest.</p>
      solution: "<p>C–I 鍵是四者中最弱的，所以最容易斷開，1-碘丁烷反應最快。</p>",
      misconception: {
        // EN (option A): The C–Cl bond is stronger than C–Br and C–I, so it breaks more slowly.
        "0": "C–Cl 鍵比 C–Br 和 C–I 強，所以斷開得較慢。",
        // EN (option B): C–F is the most polar bond, but it is also by far the strongest. Fluoroalkanes hardly react.
        "1": "C–F 是極性最大的鍵，但它也是迄今最強的鍵。氟烷幾乎不反應。",
        // EN (option C): C–Br is weaker than C–Cl, but C–I is weaker still.
        "2": "C–Br 比 C–Cl 弱，但 C–I 更弱。",
      },
    },

    // ── r3-4h-q032 · order · exam · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q032": {
      // EN: <p>Put these compounds in order of their rate of hydrolysis by water, <strong>fastest first</strong>.</p>
      stem: "<p>把這些化合物按被水水解的速率排列，<strong>最快的排在最前</strong>。</p>",
      options: [
        // EN: 1-iodopropane
        "1-碘丙烷",
        // EN: 1-bromopropane
        "1-溴丙烷",
        // EN: 1-chloropropane
        "1-氯丙烷",
        // EN: 1-fluoropropane
        "1-氟丙烷",
      ],
      hints: [
        // EN: The rate depends on how easily the C–X bond breaks.
        "速率取決於 C–X 鍵有多容易斷開。",
        // EN: Bond strength increases up group 17.
        "在第 17 族中向上，鍵強度增加。",
      ],
      // EN: <p>C–I &lt; C–Br &lt; C–Cl &lt; C–F in bond enthalpy, so the rate order is the reverse: iodo &gt; bromo &gt; chloro &gt; fluoro.</p>
      solution: "<p>鍵焓的次序是 C–I &lt; C–Br &lt; C–Cl &lt; C–F，所以速率次序剛好相反：碘烷 &gt; 溴烷 &gt; 氯烷 &gt; 氟烷。</p>",
    },

    // ── r3-4h-q033 · short · exam · AHL · Reactivity 3.4.10 · 2 marks
    "r3-4h-q033": {
      // EN: <p>1-iodobutane reacts faster than 1-chlorobutane with aqueous sodium hydroxide. Explain this, using the data.</p><div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>
      stem: "<p>1-碘丁烷與氫氧化鈉水溶液反應，比 1-氯丁烷快。利用數據解釋這一點。</p><div class=\"table-scroll\" tabindex=\"0\"><table class=\"data\"><caption>平均鍵焓（已給出）</caption><thead><tr><th scope=\"col\">鍵</th><th scope=\"col\">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\">C–F</th><td>492</td></tr><tr><th scope=\"row\">C–Cl</th><td>324</td></tr><tr><th scope=\"row\">C–Br</th><td>285</td></tr><tr><th scope=\"row\">C–I</th><td>228</td></tr></tbody></table></div>",
      hints: [
        // EN: Compare the two bond enthalpies.
        "比較兩個鍵焓。",
        // EN: Link bond strength to activation energy.
        "把鍵強度與活化能連繫起來。",
      ],
      // EN: <p>Quote the data and finish the chain: weaker bond → lower activation energy → faster reaction.</p>
      solution: "<p>引用數據，並完成整條推理鏈：鍵較弱 → 活化能較低 → 反應較快。</p>",
      // EN: <p>The C–I bond (228 kJ mol<sup>−1</sup>) is weaker than the C–Cl bond (324 kJ mol<sup>−1</sup>). The C–X bond breaks in the (rate-determining) step, so less energy is needed to break C–I: the activation energy is lower and the reaction is faster.</p>
      answer: "<p>C–I 鍵 (228 kJ mol<sup>−1</sup>) 比 C–Cl 鍵 (324 kJ mol<sup>−1</sup>) 弱。C–X 鍵在（速率決定）步驟中斷開，所以斷開 C–I 所需的能量較少：活化能較低，反應較快。</p>",
      markscheme: [
        // EN: C–I bond weaker / lower bond enthalpy than C–Cl (228 vs 324 kJ mol⁻¹).
        "C–I 鍵比 C–Cl 弱／鍵焓較低（228 對 324 kJ mol⁻¹）。",
        // EN: Less energy needed to break the bond / lower activation energy, so faster rate.
        "斷開鍵所需的能量較少／活化能較低，所以速率較快。",
      ],
    },

    // ── r3-4h-q034 · mcq · challenge · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q034": {
      // EN: <p>A student says: “Fluorine is the most electronegative halogen, so the carbon in a C–F bond is the most δ+. Fluoroalkanes must therefore be attacked fastest by nucleophiles.” Which statement best evaluates this claim?</p><div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>
      stem: "<p>一位學生說：「氟是電負性最大的鹵素，所以 C–F 鍵中的碳 δ+ 程度最高。因此氟烷必定最快被親核試劑進攻。」哪一項陳述最能評價這個說法？</p><div class=\"table-scroll\" tabindex=\"0\"><table class=\"data\"><caption>平均鍵焓（已給出）</caption><thead><tr><th scope=\"col\">鍵</th><th scope=\"col\">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\">C–F</th><td>492</td></tr><tr><th scope=\"row\">C–Cl</th><td>324</td></tr><tr><th scope=\"row\">C–Br</th><td>285</td></tr><tr><th scope=\"row\">C–I</th><td>228</td></tr></tbody></table></div>",
      options: [
        // EN: The claim is correct: polarity decides the rate, so fluoroalkanes react fastest.
        "這個說法正確：極性決定速率，所以氟烷反應最快。",
        // EN: The claim is wrong because C–F is the least polar C–X bond.
        "這個說法錯誤，因為 C–F 是極性最小的 C–X 鍵。",
        // EN: The polarity argument is reasonable, but bond strength matters more: C–F is much the strongest bond, so fluoroalkanes react slowest.
        "極性的論點合理，但鍵強度更重要：C–F 是迄今最強的鍵，所以氟烷反應最慢。",
        // EN: The claim is wrong because fluoride ions cannot exist in water.
        "這個說法錯誤，因為氟離子不能存在於水中。",
      ],
      hints: [
        // EN: Which order do the experiments give?
        "實驗得出哪一個次序？",
        // EN: Which factor matches the bond enthalpy data?
        "哪一個因素與鍵焓數據相符？",
      ],
      // EN: <p>Polarity favours fluoroalkanes, but the C–X bond must break in the mechanism. The C–F bond (492 kJ mol<sup>−1</sup>) is far stronger than C–I (228 kJ mol<sup>−1</sup>). Bond strength wins, so the rate order is R–I &gt; R–Br &gt; R–Cl &gt; R–F.</p>
      solution: "<p>極性有利於氟烷，但機理中 C–X 鍵必須斷開。C–F 鍵 (492 kJ mol<sup>−1</sup>) 遠比 C–I (228 kJ mol<sup>−1</sup>) 強。鍵強度佔上風，所以速率次序是 R–I &gt; R–Br &gt; R–Cl &gt; R–F。</p>",
      misconception: {
        // EN (option A): Experiments show the opposite order (iodo fastest). Polarity alone does not explain the data.
        "0": "實驗顯示相反的次序（碘烷最快）。單憑極性不能解釋這些數據。",
        // EN (option B): C–F is the <em>most</em> polar C–X bond. The student is right about polarity.
        "1": "C–F 是極性<em>最大</em>的 C–X 鍵。這位學生對極性的看法是對的。",
        // EN (option D): Fluoride ions are stable in water. The problem is that the C–F bond is hard to break.
        "3": "氟離子在水中是穩定的。問題在於 C–F 鍵很難斷開。",
      },
    },

    // ── r3-4h-q035 · mcq · exam · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q035": {
      // EN: <p>Equal amounts of 1-chlorobutane, 1-bromobutane and 1-iodobutane are warmed in separate tubes with aqueous silver nitrate in ethanol. Which observation is expected?</p>
      stem: "<p>把等量的 1-氯丁烷、1-溴丁烷和 1-碘丁烷分別放在試管中，與硝酸銀的乙醇水溶液一起加熱。預期會觀察到甚麼？</p>",
      options: [
        // EN: A yellow precipitate appears first, in the tube with 1-iodobutane.
        "黃色沉澱最先出現，在盛有 1-碘丁烷的試管中。",
        // EN: A white precipitate appears first, in the tube with 1-chlorobutane.
        "白色沉澱最先出現，在盛有 1-氯丁烷的試管中。",
        // EN: All three precipitates appear at the same time, since all three are primary.
        "三種沉澱同時出現，因為三者都是一級。",
        // EN: A cream precipitate appears first, in the tube with 1-bromobutane.
        "乳白色沉澱最先出現，在盛有 1-溴丁烷的試管中。",
      ],
      hints: [
        // EN: The precipitate appears when the halide ion is released.
        "鹵離子釋出時，沉澱便出現。",
        // EN: Which C–X bond breaks fastest?
        "哪一個 C–X 鍵斷開得最快？",
      ],
      // EN: <p>The halide ion released forms a silver halide precipitate. C–I breaks fastest, so yellow AgI appears first, then cream AgBr, then white AgCl.</p>
      solution: "<p>釋出的鹵離子形成鹵化銀沉澱。C–I 斷開得最快，所以黃色的 AgI 最先出現，然後是乳白色的 AgBr，最後是白色的 AgCl。</p>",
      misconception: {
        // EN (option B): AgCl is white, but 1-chlorobutane has the strongest C–X bond of the three, so it releases its halide ion last.
        "1": "AgCl 是白色，但 1-氯丁烷在三者中 C–X 鍵最強，所以最遲釋出鹵離子。",
        // EN (option C): The mechanism is the same, but the leaving group is different. The C–X bond strength changes the rate.
        "2": "機理相同，但離去基團不同。C–X 鍵強度改變了速率。",
        // EN (option D): C–Br is weaker than C–Cl but stronger than C–I, so the bromo compound is in the middle.
        "3": "C–Br 比 C–Cl 弱，但比 C–I 強，所以溴化合物在中間。",
      },
    },

    // ── r3-4h-q036 · mcq · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q036": {
      // EN: <p>In the first step of the reaction between ethene and hydrogen bromide, where does the first curly arrow start and end?</p>
      stem: "<p>在乙烯與溴化氫反應的第一步中，第一個彎箭嘴從哪裏開始、在哪裏終止？</p>",
      options: [
        // EN: From the H atom of HBr to the C=C double bond
        "由 HBr 的 H 原子指向 C=C 雙鍵",
        // EN: From the Br atom of HBr to a carbon atom
        "由 HBr 的 Br 原子指向一個碳原子",
        // EN: From the C=C double bond to the H atom of HBr
        "由 C=C 雙鍵指向 HBr 的 H 原子",
        // EN: From the C=C double bond to the Br atom of HBr
        "由 C=C 雙鍵指向 HBr 的 Br 原子",
      ],
      hints: [
        // EN: Arrows start where electrons are.
        "箭嘴從有電子的地方出發。",
        // EN: Which end of HBr is δ+?
        "HBr 的哪一端是 δ+？",
      ],
      // EN: <p>The π electrons of C=C attack the δ+ H atom. At the same time a second arrow moves the H–Br bond pair onto Br.</p>
      solution: "<p>C=C 的 π 電子攻擊 δ+ 的 H 原子。同時，第二個箭嘴把 H–Br 鍵的電子對移到 Br 上。</p>",
      misconception: {
        // EN (option A): This reverses the electron flow. The electrons are in the C=C π bond, and they move towards the electrophile.
        "0": "這令電子的流向相反。電子在 C=C 的 π 鍵內，並移向親電試劑。",
        // EN (option B): Br<sup>−</sup> only attacks in the second step, after the carbocation has formed.
        "1": "Br<sup>−</sup> 要到第二步、碳正離子形成之後才會進攻。",
        // EN (option D): The π electrons attack the δ+ end of H–Br, which is H, not Br.
        "3": "π 電子攻擊 H–Br 的 δ+ 一端，那是 H，不是 Br。",
      },
    },

    // ── r3-4h-q037 · mcq · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q037": {
      // EN: <p>The Br–Br bond is non-polar. Why can bromine act as an electrophile towards ethene?</p>
      stem: "<p>Br–Br 鍵沒有極性。為何溴能對乙烯充當親電試劑？</p>",
      options: [
        // EN: Bromine molecules are permanently polar.
        "溴分子有永久極性。",
        // EN: The π electrons of the C=C bond repel the electrons in Br–Br, inducing a dipole; the nearer Br becomes δ+.
        "C=C 鍵的 π 電子排斥 Br–Br 中的電子，誘發偶極；較近的 Br 變成 δ+。",
        // EN: Bromine molecules split into Br<sup>+</sup> and Br<sup>−</sup> ions in the bottle before they reach the alkene.
        "溴分子在瓶中、未接觸烯烴之前，就已分裂成 Br<sup>+</sup> 和 Br<sup>−</sup> 離子。",
        // EN: Ethene is electron-poor, so it attracts the electrons of bromine.
        "乙烯缺電子，所以吸引溴的電子。",
      ],
      hints: [
        // EN: What does a region of high electron density do to nearby electrons?
        "電子密度高的區域對附近的電子有甚麼作用？",
      ],
      // EN: <p>As Br<sub>2</sub> approaches the electron-rich C=C bond, its electrons are pushed away. This induces a temporary dipole: Br<sup>δ+</sup>–Br<sup>δ−</sup>. The δ+ end acts as the electrophile.</p>
      solution: "<p>Br<sub>2</sub> 接近富含電子的 C=C 鍵時，它的電子被推開。這誘導出暫時偶極：Br<sup>δ+</sup>–Br<sup>δ−</sup>。δ+ 的一端充當親電試劑。</p>",
      misconception: {
        // EN (option A): Two identical atoms share the electrons equally, so Br<sub>2</sub> has no permanent dipole.
        "0": "兩個相同的原子均等地共用電子，所以 Br<sub>2</sub> 沒有永久偶極。",
        // EN (option C): The bond only breaks during the reaction, as the π electrons attack. Br<sub>2</sub> is not ionized on its own.
        "2": "鍵只在反應期間、π 電子進攻時才斷開。Br<sub>2</sub> 本身不會電離。",
        // EN (option D): The C=C bond is a region of high electron density. That is why the alkene is attacked by electrophiles.
        "3": "C=C 鍵是電子密度高的區域。這就是烯烴會被親電試劑進攻的原因。",
      },
    },

    // ── r3-4h-q038 · multi · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q038": {
      // EN: <p>Which species act as <strong>electrophiles</strong> in electrophilic addition mechanisms? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些物種在親電加成機理中充當<strong>親電試劑</strong>？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: <span class="chem">H<sup>+</sup><span></span></span> from an acid catalyst
        "來自酸催化劑的 <span class=\"chem\">H<sup>+</sup><span></span></span>",
        // EN: the δ+ H of <span class="chem">HBr<span></span></span>
        "<span class=\"chem\">HBr<span></span></span> 的 δ+ H",
        // EN: <span class="chem">Br<sup>−</sup><span></span></span> formed in the first step
        "第一步形成的 <span class=\"chem\">Br<sup>−</sup><span></span></span>",
        // EN: <span class="chem">H<sub>2</sub>O<span></span></span> in the second step of hydration
        "水合反應第二步中的 <span class=\"chem\">H<sub>2</sub>O<span></span></span>",
        // EN: the δ+ Br of a polarized <span class="chem">Br<sub>2</sub><span></span></span> molecule
        "被極化的 <span class=\"chem\">Br<sub>2</sub><span></span></span> 分子的 δ+ Br",
      ],
      hints: [
        // EN: An electrophile accepts a pair of electrons from the C=C bond.
        "親電試劑從 C=C 鍵接受一對電子。",
      ],
      // EN: <p>Electrophiles accept the π electrons: H<sup>+</sup>, the δ+ H of HBr and the δ+ Br of Br<sub>2</sub>. Br<sup>−</sup> and H<sub>2</sub>O are the nucleophiles of step 2.</p>
      solution: "<p>親電試劑接受 π 電子：H<sup>+</sup>、HBr 的 δ+ H，以及 Br<sub>2</sub> 的 δ+ Br。Br<sup>−</sup> 和 H<sub>2</sub>O 是第 2 步的親核試劑。</p>",
      misconception: {
        // EN (option C): <span class="chem">Br<sup>−</sup><span></span></span> donates a lone pair to the carbocation. It is a nucleophile.
        "2": "<span class=\"chem\">Br<sup>−</sup><span></span></span> 把孤電子對給予碳正離子。它是親核試劑。",
        // EN (option D): In the second step water uses a lone pair on O to bond to C<sup>+</sup>. It is a nucleophile there.
        "3": "在第二步中，水利用 O 上的孤電子對與 C<sup>+</sup> 成鍵。在那裏它是親核試劑。",
      },
    },

    // ── r3-4h-q039 · order · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q039": {
      // EN: <p>Put the steps of the acid-catalysed addition of water to ethene in order.</p>
      stem: "<p>把乙烯在酸催化下加水的各個步驟按次序排列。</p>",
      options: [
        // EN: The π electrons of C=C attack H<sup>+</sup>, forming a carbocation.
        "C=C 的 π 電子攻擊 H<sup>+</sup>，形成碳正離子。",
        // EN: A lone pair on the O of a water molecule forms a bond to C<sup>+</sup>.
        "水分子的 O 上的孤電子對與 C<sup>+</sup> 形成鍵。",
        // EN: The oxygen now has three bonds and a positive charge.
        "氧現在有三個鍵和正電荷。",
        // EN: An O–H bond pair moves onto O and H<sup>+</sup> is released.
        "O–H 鍵的電子對移到 O 上，釋出 H<sup>+</sup>。",
        // EN: Ethanol has formed and the catalyst is regenerated.
        "乙醇已經形成，催化劑得以再生。",
      ],
      hints: [
        // EN: The electrophile comes first, then the nucleophile.
        "先是親電試劑，然後是親核試劑。",
        // EN: The catalyst is given back at the end.
        "催化劑在最後被交還。",
      ],
      // EN: <p>H<sup>+</sup> adds first (carbocation), water adds next (protonated alcohol, CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>), and losing H<sup>+</sup> gives ethanol and regenerates the catalyst.</p>
      solution: "<p>H<sup>+</sup> 先加成（形成碳正離子），水其次加成（形成質子化的醇 CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>），失去 H<sup>+</sup> 後便得到乙醇，催化劑也再生。</p>",
    },

    // ── r3-4h-q040 · short · exam · AHL · Reactivity 3.4.11 · 4 marks
    "r3-4h-q040": {
      // EN: <p>Describe the mechanism of the reaction between ethene and bromine. Include what the curly arrows, the intermediate and the product would show.</p>
      stem: "<p>描述乙烯與溴反應的機理。包括彎箭嘴、中間體和生成物所顯示的內容。</p>",
      hints: [
        // EN: Bromine has no permanent dipole. What does the alkene do to it?
        "溴沒有永久偶極。烯烴對它有甚麼作用？",
        // EN: Two steps; the carbocation is in between.
        "兩個步驟；碳正離子在中間。",
      ],
      // EN: <p>The carbocation intermediate is the expected mechanism at this level. A cyclic bromonium ion is not required.</p>
      solution: "<p>在這個程度，預期的機理是碳正離子中間體。環狀的溴鎓離子不需要掌握。</p>",
      // EN: <p>As Br<sub>2</sub> approaches the C=C bond, a dipole is induced (Br<sup>δ+</sup>–Br<sup>δ−</sup>). A curly arrow goes from the C=C bond to the δ+ Br, and a second arrow goes from the Br–Br bond to the δ− Br. This gives a carbocation, CH<sub>2</sub>BrCH<sub>2</sub><sup>+</sup>, and a bromide ion. A curly arrow from a lone pair on Br<sup>−</sup> to C<sup>+</sup> forms the product, 1,2-dibromoethane, CH<sub>2</sub>BrCH<sub>2</sub>Br.</p>
      answer: "<p>Br<sub>2</sub> 接近 C=C 鍵時，誘發偶極 (Br<sup>δ+</sup>–Br<sup>δ−</sup>)。一個彎箭嘴由 C=C 鍵指向 δ+ Br，第二個箭嘴由 Br–Br 鍵指向 δ− Br。這形成碳正離子 CH<sub>2</sub>BrCH<sub>2</sub><sup>+</sup> 和溴離子。一個由 Br<sup>−</sup> 上的孤電子對指向 C<sup>+</sup> 的彎箭嘴，形成生成物 1,2-二溴乙烷 CH<sub>2</sub>BrCH<sub>2</sub>Br。</p>",
      markscheme: [
        // EN: Induced dipole in Br₂ / δ+ and δ− shown; curly arrow from C=C bond to the δ+ Br.
        "Br₂ 中的誘發偶極／標出 δ+ 和 δ−；彎箭嘴由 C=C 鍵指向 δ+ Br。",
        // EN: Curly arrow from the Br–Br bond to the other Br.
        "彎箭嘴由 Br–Br 鍵指向另一個 Br。",
        // EN: Carbocation intermediate CH₂BrCH₂⁺ (+ on the correct carbon) and Br⁻.
        "碳正離子中間體 CH₂BrCH₂⁺（+ 在正確的碳上）和 Br⁻。",
        // EN: Curly arrow from a lone pair on Br⁻ to C⁺, giving CH₂BrCH₂Br.
        "彎箭嘴由 Br⁻ 上的孤電子對指向 C⁺，得出 CH₂BrCH₂Br。",
      ],
    },

    // ── r3-4h-q041 · mcq · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q041": {
      // EN: <p>Ethene reacts with steam in the presence of an acid catalyst. What is the role of <span class="chem">H+</span> in the mechanism?</p>
      stem: "<p>乙烯在酸催化劑存在下與水蒸氣反應。<span class=\"chem\">H+</span> 在機理中的角色是甚麼？</p>",
      options: [
        // EN: It is the electrophile in the first step and is regenerated in the last step, so it acts as a catalyst.
        "它是第一步的親電試劑，並在最後一步再生，所以充當催化劑。",
        // EN: It is the nucleophile that attacks the carbocation.
        "它是攻擊碳正離子的親核試劑。",
        // EN: It is used up, so it is a reactant, not a catalyst.
        "它被用掉，所以是反應物，不是催化劑。",
        // EN: It removes a hydride ion from ethene to start the reaction.
        "它從乙烯中移走氫負離子，從而啟動反應。",
      ],
      hints: [
        // EN: Follow H<sup>+</sup> through every step.
        "追蹤 H<sup>+</sup> 在每個步驟中的去向。",
      ],
      // EN: <p>Step 1: C=C attacks H<sup>+</sup> (electrophile). Step 2: water attacks C<sup>+</sup>. Step 3: the protonated alcohol loses H<sup>+</sup>. One H<sup>+</sup> in, one H<sup>+</sup> out: a catalyst.</p>
      solution: "<p>第 1 步：C=C 攻擊 H<sup>+</sup>（親電試劑）。第 2 步：水攻擊 C<sup>+</sup>。第 3 步：質子化的醇失去 H<sup>+</sup>。一個 H<sup>+</sup> 進入，一個 H<sup>+</sup> 離開：這是催化劑。</p>",
      misconception: {
        // EN (option B): <span class="chem">H<sup>+</sup><span></span></span> has no electron pair to give. Water is the nucleophile.
        "1": "<span class=\"chem\">H<sup>+</sup><span></span></span> 沒有電子對可以給出。水才是親核試劑。",
        // EN (option C): H<sup>+</sup> is released again when the protonated alcohol loses a proton.
        "2": "質子化的醇失去質子時，H<sup>+</sup> 會再次釋出。",
        // EN (option D): Nothing is removed from ethene. The π electrons attack H<sup>+</sup>.
        "3": "沒有任何東西從乙烯中移走。π 電子攻擊 H<sup>+</sup>。",
      },
    },

    // ── r3-4h-q042 · numeric · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q042": {
      // EN: <p>How many curly arrows are needed to show the complete mechanism of the reaction between ethene and hydrogen bromide?</p>
      stem: "<p>要顯示乙烯與溴化氫反應的完整機理，需要多少個彎箭嘴？</p>",
      hints: [
        // EN: Step 1 has two arrows: one makes a bond, one breaks a bond.
        "第 1 步有兩個箭嘴：一個形成鍵，一個斷開鍵。",
        // EN: Step 2 has one arrow.
        "第 2 步有一個箭嘴。",
      ],
      // EN: <ul><li>Arrow 1: C=C bond → H.</li><li>Arrow 2: H–Br bond → Br.</li><li>Arrow 3: lone pair on Br<sup>−</sup> → C<sup>+</sup>.</li></ul><p>Total: <strong>3</strong>.</p>
      solution: "<ul><li>箭嘴 1：C=C 鍵 → H。</li><li>箭嘴 2：H–Br 鍵 → Br。</li><li>箭嘴 3：Br<sup>−</sup> 上的孤電子對 → C<sup>+</sup>。</li></ul><p>總數：<strong>3</strong>。</p>",
      // EN: arrows
      unit: "個箭嘴",
    },

    // ── r3-4h-q043 · order · foundation · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q043": {
      // EN: <p>Put these carbocations in order of stability, <strong>least stable first</strong>.</p>
      stem: "<p>把這些碳正離子按穩定性排列，<strong>最不穩定的排在最前</strong>。</p>",
      options: [
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup><span></span></span> (positive charge on the end carbon)
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup><span></span></span>（正電荷在末端碳上）",
        // EN: <span class="chem">CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub><span></span></span> (positive charge on the middle carbon)
        "<span class=\"chem\">CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub><span></span></span>（正電荷在中間的碳上）",
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup><span></span></span>
        "<span class=\"chem\">(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup><span></span></span>",
      ],
      hints: [
        // EN: Count the alkyl groups on the positive carbon.
        "數一數帶正電的碳上有多少個烷基。",
        // EN: More alkyl groups, more stable.
        "烷基越多，越穩定。",
      ],
      // EN: <p>Primary (1 alkyl group) &lt; secondary (2) &lt; tertiary (3). Alkyl groups push electron density towards C<sup>+</sup> and spread the charge.</p>
      solution: "<p>一級（1 個烷基）&lt; 二級（2 個）&lt; 三級（3 個）。烷基把電子密度推向 C<sup>+</sup>，使電荷分散。</p>",
    },

    // ── r3-4h-q044 · mcq · foundation · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q044": {
      // EN: <p>What is the major product when propene reacts with hydrogen bromide?</p>
      stem: "<p>丙烯與溴化氫反應時，主要生成物是甚麼？</p>",
      options: [
        // EN: 1-bromopropane
        "1-溴丙烷",
        // EN: 2-bromopropane
        "2-溴丙烷",
        // EN: 1,2-dibromopropane
        "1,2-二溴丙烷",
        // EN: propan-2-ol
        "丙-2-醇",
      ],
      hints: [
        // EN: Which carbocation forms when H adds to the CH<sub>2</sub> end?
        "H 加到 CH<sub>2</sub> 一端時，會形成哪一個碳正離子？",
      ],
      // EN: <p>H adds to the CH<sub>2</sub> carbon, giving the secondary carbocation CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>. Br<sup>−</sup> bonds to it, giving 2-bromopropane, CH<sub>3</sub>CHBrCH<sub>3</sub>.</p>
      solution: "<p>H 加到 CH<sub>2</sub> 碳上，形成二級碳正離子 CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>。Br<sup>−</sup> 與它成鍵，得到 2-溴丙烷 CH<sub>3</sub>CHBrCH<sub>3</sub>。</p>",
      misconception: {
        // EN (option A): 1-bromopropane forms through the primary carbocation, which is less stable. It is only the minor product.
        "0": "1-溴丙烷經由一級碳正離子形成，它較不穩定。它只是次要生成物。",
        // EN (option C): Two Br atoms add when the reagent is Br<sub>2</sub>. HBr adds one H and one Br.
        "2": "試劑是 Br<sub>2</sub> 時才會加上兩個 Br 原子。HBr 加上一個 H 和一個 Br。",
        // EN (option D): An alcohol forms with water and an acid catalyst, not with HBr.
        "3": "醇是由水和酸催化劑形成的，不是由 HBr 形成。",
      },
    },

    // ── r3-4h-q045 · mcq · exam · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q045": {
      // EN: <p>Why is a tertiary carbocation more stable than a primary carbocation?</p>
      stem: "<p>為何三級碳正離子比一級碳正離子穩定？</p>",
      options: [
        // EN: Its three alkyl groups withdraw electron density from the positive carbon.
        "它的三個烷基從帶正電的碳吸走電子密度。",
        // EN: Its three alkyl groups release electron density towards the positive carbon, spreading the charge.
        "它的三個烷基向帶正電的碳釋出電子密度，使電荷分散。",
        // EN: It has more hydrogen atoms on the positive carbon to share the charge.
        "它在帶正電的碳上有更多氫原子來分擔電荷。",
        // EN: It has a larger positive charge, so it attracts nucleophiles more strongly.
        "它的正電荷較大，所以更強烈地吸引親核試劑。",
      ],
      hints: [
        // EN: Think about the inductive effect of alkyl groups.
        "想一想烷基的誘導效應。",
      ],
      // EN: <p>Alkyl groups push electron density along their σ bonds towards C<sup>+</sup> (positive inductive effect). Three alkyl groups spread the positive charge more than one, so the tertiary carbocation is more stable.</p>
      solution: "<p>烷基沿着 σ 鍵把電子密度推向 C<sup>+</sup>（正誘導效應）。三個烷基比一個烷基更能分散正電荷，所以三級碳正離子較穩定。</p>",
      misconception: {
        // EN (option A): The direction is reversed. Alkyl groups are electron-releasing (positive inductive effect).
        "0": "方向反了。烷基是釋出電子的（正誘導效應）。",
        // EN (option C): A tertiary carbocation has no H atoms on the positive carbon. It is the alkyl groups that stabilize it.
        "2": "三級碳正離子在帶正電的碳上沒有 H 原子。是烷基使它穩定。",
        // EN (option D): Every carbocation here carries a charge of +1. Stability comes from how well the charge is spread.
        "3": "這裏每個碳正離子的電荷都是 +1。穩定性來自電荷分散得有多好。",
      },
    },

    // ── r3-4h-q046 · short · exam · AHL · Reactivity 3.4.12 · 3 marks
    "r3-4h-q046": {
      // EN: <p>2-methylpropene, <span class="chem">CH2=C(CH3)2</span>, reacts with hydrogen chloride. Predict the major product and explain why it is formed.</p>
      stem: "<p>2-甲基丙烯 <span class=\"chem\">CH2=C(CH3)2</span> 與氯化氫反應。預測主要生成物，並解釋它為何形成。</p>",
      hints: [
        // EN: Draw both carbocations.
        "繪畫兩個碳正離子。",
        // EN: Which one has more alkyl groups on C<sup>+</sup>?
        "哪一個的 C<sup>+</sup> 上有較多烷基？",
      ],
      // EN: <p>Naming a rule earns nothing here; the marks are for the carbocation reasoning.</p>
      solution: "<p>在這裏只寫出規則的名稱得不到分；分數是給予碳正離子的推理。</p>",
      // EN: <p>Major product: 2-chloro-2-methylpropane, (CH<sub>3</sub>)<sub>3</sub>CCl. When H adds to the CH<sub>2</sub> carbon, the tertiary carbocation (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> forms. The other carbocation would be primary, <sup>+</sup>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>. The tertiary carbocation is more stable because its three alkyl groups push electron density towards C<sup>+</sup> (positive inductive effect), so it forms preferentially and Cl<sup>−</sup> bonds to it.</p>
      answer: "<p>主要生成物：2-氯-2-甲基丙烷 (CH<sub>3</sub>)<sub>3</sub>CCl。H 加到 CH<sub>2</sub> 碳上時，形成三級碳正離子 (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>。另一個碳正離子會是一級的 <sup>+</sup>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>。三級碳正離子較穩定，因為它的三個烷基把電子密度推向 C<sup>+</sup>（正誘導效應），所以優先形成，然後 Cl<sup>−</sup> 與它成鍵。</p>",
      markscheme: [
        // EN: 2-chloro-2-methylpropane / (CH₃)₃CCl.
        "2-氯-2-甲基丙烷／(CH₃)₃CCl。",
        // EN: Formed through the tertiary carbocation (CH₃)₃C⁺ (rather than the primary one).
        "經由三級碳正離子 (CH₃)₃C⁺ 形成（而非一級碳正離子）。",
        // EN: Tertiary carbocation more stable: three alkyl groups release electron density / positive inductive effect.
        "三級碳正離子較穩定：三個烷基釋出電子密度／正誘導效應。",
      ],
    },

    // ── r3-4h-q047 · mcq · exam · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q047": {
      // EN: <p>2-methylbut-2-ene, <span class="chem">(CH3)2C=CHCH3</span>, reacts with steam in the presence of an acid catalyst. What is the major product?</p>
      stem: "<p>2-甲基丁-2-烯 <span class=\"chem\">(CH3)2C=CHCH3</span> 在酸催化劑存在下與水蒸氣反應。主要生成物是甚麼？</p>",
      options: [
        // EN: 3-methylbutan-2-ol
        "3-甲基丁-2-醇",
        // EN: 2-methylbutan-1-ol
        "2-甲基丁-1-醇",
        // EN: 2-methylbutan-2-ol
        "2-甲基丁-2-醇",
        // EN: 2-methylbutane
        "2-甲基丁烷",
      ],
      hints: [
        // EN: Which carbon of the C=C carries two methyl groups?
        "C=C 的哪一個碳連着兩個甲基？",
        // EN: Put the + on that carbon. What type of carbocation is it?
        "把 + 標在那個碳上。它是哪一類碳正離子？",
      ],
      // EN: <p>H<sup>+</sup> adds to the CH carbon, leaving the + on the carbon bonded to two CH<sub>3</sub> groups and one CH<sub>2</sub>CH<sub>3</sub> group, a tertiary carbocation. Water bonds there: (CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub>, 2-methylbutan-2-ol.</p>
      solution: "<p>H<sup>+</sup> 加到 CH 碳上，+ 留在連着兩個 CH<sub>3</sub> 和一個 CH<sub>2</sub>CH<sub>3</sub> 的碳上，那是三級碳正離子。水在那裏成鍵：(CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub>，即 2-甲基丁-2-醇。</p>",
      misconception: {
        // EN (option A): This forms through the secondary carbocation (H added to the C(CH<sub>3</sub>)<sub>2</sub> carbon). The tertiary carbocation is more stable.
        "0": "這是經由二級碳正離子形成的（H 加到 C(CH<sub>3</sub>)<sub>2</sub> 碳上）。三級碳正離子較穩定。",
        // EN (option B): Neither carbon of the C=C is C1, so no primary alcohol can form here.
        "1": "C=C 的兩個碳都不是 C1，所以這裏不會形成一級醇。",
        // EN (option D): Adding H<sub>2</sub> (hydrogenation) would give the alkane. Water adds H and OH.
        "3": "加上 H<sub>2</sub>（氫化）會得到烷烴。水加上的是 H 和 OH。",
      },
    },

    // ── r3-4h-q048 · multi · challenge · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q048": {
      // EN: <p>But-1-ene reacts with hydrogen bromide. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>丁-1-烯與溴化氫反應。以下哪些陳述正確？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: The major product is 2-bromobutane.
        "主要生成物是 2-溴丁烷。",
        // EN: The major product contains a chiral carbon atom.
        "主要生成物含有手性碳原子。",
        // EN: The major product forms as a racemic mixture, because Br<sup>−</sup> can attack the planar carbocation from either face.
        "主要生成物以外消旋混合物形成，因為 Br<sup>−</sup> 可以從任何一面攻擊平面碳正離子。",
        // EN: The major product forms through a primary carbocation.
        "主要生成物經由一級碳正離子形成。",
        // EN: The minor product, 1-bromobutane, is chiral.
        "次要生成物 1-溴丁烷是手性的。",
      ],
      hints: [
        // EN: Find the major product first.
        "先找出主要生成物。",
        // EN: Does C2 of 2-bromobutane have four different groups? What shape is the carbocation?
        "2-溴丁烷的 C2 有四個不同的基團嗎？碳正離子是甚麼形狀？",
      ],
      // EN: <p>H adds to C1, giving the secondary carbocation; Br<sup>−</sup> gives 2-bromobutane. C2 carries H, Br, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>, so it is chiral. The carbocation is planar, so both faces are attacked equally: a racemic mixture.</p>
      solution: "<p>H 加到 C1，形成二級碳正離子；Br<sup>−</sup> 得出 2-溴丁烷。C2 連着 H、Br、CH<sub>3</sub> 和 CH<sub>2</sub>CH<sub>3</sub>，所以是手性的。碳正離子是平面的，所以兩面受到相同機會的進攻：形成外消旋混合物。</p>",
      misconception: {
        // EN (option D): The major product comes from the secondary carbocation, CH<sub>3</sub>C<sup>+</sup>HCH<sub>2</sub>CH<sub>3</sub>.
        "3": "主要生成物來自二級碳正離子 CH<sub>3</sub>C<sup>+</sup>HCH<sub>2</sub>CH<sub>3</sub>。",
        // EN (option E): In 1-bromobutane every carbon has at least two identical groups (two H atoms), so it has no chiral carbon.
        "4": "在 1-溴丁烷中，每個碳至少有兩個相同的基團（兩個 H 原子），所以沒有手性碳。",
      },
    },

    // ── r3-4h-q049 · short · challenge · AHL · Reactivity 3.4.12 · 4 marks
    "r3-4h-q049": {
      // EN: <p>A chemist wants to make 2-methylpropan-2-ol from 2-methylpropene in two steps, with a halogenoalkane in between.</p><p>(a) State the reagents for each step and the halogenoalkane formed. (b) Identify the substitution mechanism in step 2 and explain your choice.</p>
      stem: "<p>一位化學家想分兩個步驟，由 2-甲基丙烯製備 2-甲基丙-2-醇，中間經過一種鹵烷。</p><p>(a) 指出每個步驟的試劑和所形成的鹵烷。(b) 指出第 2 步的取代機理，並解釋你的選擇。</p>",
      hints: [
        // EN: Step 1 is an electrophilic addition to an unsymmetrical alkene.
        "第 1 步是不對稱烯烴的親電加成。",
        // EN: Classify the halogenoalkane before choosing SN1 or SN2.
        "先為鹵烷分類，才選擇 SN1 或 SN2。",
      ],
      // EN: <p>Both steps go through the same tertiary carbocation, (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>. The direct route, steam with an acid catalyst, gives the same alcohol in one step.</p>
      solution: "<p>兩個步驟都經過同一個三級碳正離子 (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>。直接的途徑（水蒸氣加酸催化劑）一步就得到相同的醇。</p>",
      // EN: <p>(a) Step 1: HBr (or HCl) adds to 2-methylpropene, giving 2-bromo-2-methylpropane (major product, via the tertiary carbocation). Step 2: warm with aqueous NaOH (OH<sup>−</sup>), giving 2-methylpropan-2-ol. (b) SN1: the halogenoalkane is tertiary, so it forms a stable tertiary carbocation (inductive effect of three alkyl groups), and the crowded carbon blocks back-side attack.</p>
      answer: "<p>(a) 第 1 步：HBr（或 HCl）加到 2-甲基丙烯上，得到 2-溴-2-甲基丙烷（主要生成物，經由三級碳正離子）。第 2 步：與氫氧化鈉水溶液 (OH<sup>−</sup>) 一起加熱，得到 2-甲基丙-2-醇。(b) SN1：這個鹵烷是三級，所以它形成穩定的三級碳正離子（三個烷基的誘導效應），而且擁擠的碳阻擋背面進攻。</p>",
      markscheme: [
        // EN: Step 1: HBr/HCl, giving 2-bromo- (or 2-chloro-) 2-methylpropane.
        "第 1 步：HBr/HCl，得到 2-溴-（或 2-氯-）2-甲基丙烷。",
        // EN: Step 2: aqueous NaOH / OH⁻(aq) (warm).
        "第 2 步：氫氧化鈉水溶液／OH⁻(aq)（加熱）。",
        // EN: SN1.
        "SN1。",
        // EN: Tertiary halogenoalkane: stable tertiary carbocation / steric hindrance prevents SN2.
        "三級鹵烷：穩定的三級碳正離子／空間位阻使 SN2 不可能發生。",
      ],
    },

    // ── r3-4h-q050 · mcq · foundation · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q050": {
      // EN: <p>What type of reaction occurs between benzene and a positively charged electrophile, E<sup>+</sup>?</p>
      stem: "<p>苯與帶正電的親電試劑 E<sup>+</sup> 之間發生哪一類反應？</p>",
      options: [
        // EN: Electrophilic substitution
        "親電取代",
        // EN: Electrophilic addition
        "親電加成",
        // EN: Nucleophilic substitution
        "親核取代",
        // EN: Radical substitution
        "自由基取代",
      ],
      hints: [
        // EN: Benzene is electron-rich.
        "苯是富含電子的。",
        // EN: What happens to the delocalized ring?
        "離域的環會怎樣？",
      ],
      // EN: <p>The electron-rich ring attacks the electrophile and then loses H<sup>+</sup>, restoring the ring: electrophilic substitution.</p>
      solution: "<p>富含電子的環攻擊親電試劑，然後失去 H<sup>+</sup>，使環復原：這是親電取代。</p>",
      misconception: {
        // EN (option B): Addition would destroy the delocalized ring. Benzene keeps it by swapping an H for E.
        "1": "加成會破壞離域的環。苯把一個 H 換成 E，以保留離域的環。",
        // EN (option C): Benzene is attacked by an electrophile (it donates the electrons), not by a nucleophile.
        "2": "苯是被親電試劑進攻的（它給出電子），不是被親核試劑進攻。",
        // EN (option D): E<sup>+</sup> is a charged species and the electrons move in pairs; no radicals are involved.
        "3": "E<sup>+</sup> 是帶電物種，電子是成對移動的；不涉及自由基。",
      },
    },

    // ── r3-4h-q051 · mcq · foundation · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q051": {
      // EN: <p>Why does benzene undergo substitution rather than addition?</p>
      stem: "<p>為何苯進行取代反應而不是加成反應？</p>",
      options: [
        // EN: Benzene has no π electrons, so it cannot add.
        "苯沒有 π 電子，所以不能加成。",
        // EN: Substitution keeps the delocalized π system, which makes benzene especially stable.
        "取代反應保留離域的 π 系統，而這使苯特別穩定。",
        // EN: Addition would need a nucleophile, which benzene cannot provide.
        "加成需要親核試劑，而苯不能提供。",
        // EN: Benzene contains three separate C=C bonds that are too strong to break.
        "苯含有三個獨立的 C=C 鍵，太強而不能斷開。",
      ],
      hints: [
        // EN: Think about the stability that delocalization gives (Structure 2.2).
        "想一想離域作用帶來的穩定性（Structure 2.2）。",
      ],
      // EN: <p>Delocalization makes benzene more stable than a ring with three separate C=C bonds. Addition would lose this stability; substitution restores the delocalized ring in the final step.</p>
      solution: "<p>離域作用使苯比含有三個獨立 C=C 鍵的環更穩定。加成會失去這種穩定性；取代反應在最後一步使離域的環復原。</p>",
      misconception: {
        // EN (option A): Benzene has six delocalized π electrons. They are what the electrophile is attracted to.
        "0": "苯有六個離域 π 電子。親電試劑正是受它們吸引。",
        // EN (option C): The ring itself provides the electron pair. The problem with addition is losing delocalization.
        "2": "環本身提供電子對。加成的問題在於失去離域作用。",
        // EN (option D): Benzene does not contain separate C=C bonds; its π electrons are delocalized over the whole ring.
        "3": "苯不含獨立的 C=C 鍵；它的 π 電子在整個環上離域。",
      },
    },

    // ── r3-4h-q052 · mcq · exam · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q052": {
      // EN: <p>Which statement describes the intermediate in the reaction of benzene with E<sup>+</sup>?</p>
      stem: "<p>以下哪項陳述描述苯與 E<sup>+</sup> 反應中的中間體？</p>",
      options: [
        // EN: The ring of six delocalized π electrons is intact and E carries the positive charge.
        "六個離域 π 電子的環保持完整，E 帶正電荷。",
        // EN: It is a negative ion, because benzene has gained a pair of electrons.
        "它是負離子，因為苯得到了一對電子。",
        // EN: One carbon is bonded to both H and E; the positive charge is delocalized over the other five carbons.
        "一個碳同時與 H 和 E 相連；正電荷在其餘五個碳上離域。",
        // EN: It is a radical, because one electron from the ring moved to E.
        "它是自由基，因為環上的一個電子移到了 E。",
      ],
      hints: [
        // EN: Two of the six π electrons are now in the C–E bond.
        "六個 π 電子中，有兩個現在在 C–E 鍵內。",
      ],
      // EN: <p>The intermediate has an sp<sup>3</sup> carbon bonded to H and E. Four π electrons and the + charge are spread over the other five carbons (the horseshoe).</p>
      solution: "<p>中間體有一個與 H 和 E 相連的 sp<sup>3</sup> 碳。四個 π 電子和 + 電荷分佈在其餘五個碳上（馬蹄形）。</p>",
      misconception: {
        // EN (option A): Two π electrons formed the C–E bond, so the full delocalized ring cannot be intact. Draw a horseshoe, not a full circle.
        "0": "兩個 π 電子形成了 C–E 鍵，所以完整的離域環不可能保持完整。要畫馬蹄形，不要畫完整的圓圈。",
        // EN (option B): Benzene gave a pair of electrons to E<sup>+</sup>, so the intermediate carries the + charge.
        "1": "苯把一對電子給予 E<sup>+</sup>，所以中間體帶 + 電荷。",
        // EN (option D): A pair of electrons moved (a full curly arrow), so no unpaired electron is formed.
        "3": "移動的是一對電子（完整的彎箭嘴），所以不會形成未配對電子。",
      },
    },

    // ── r3-4h-q053 · short · exam · AHL · Reactivity 3.4.13 · 4 marks
    "r3-4h-q053": {
      // EN: <p>Describe the mechanism of the reaction between benzene and an electrophile E<sup>+</sup>. State what the curly arrows, the intermediate and the products would show.</p>
      stem: "<p>描述苯與親電試劑 E<sup>+</sup> 反應的機理。說明彎箭嘴、中間體和生成物所顯示的內容。</p>",
      hints: [
        // EN: Three stages: attack, intermediate, restore the ring.
        "三個階段：進攻、中間體、環復原。",
        // EN: Where does the H go?
        "H 去了哪裏？",
      ],
      // EN: <p>A common lost mark: drawing a full circle in the intermediate. The carbon bonded to H and E is no longer part of the delocalized system.</p>
      solution: "<p>常見的失分位：在中間體中畫完整的圓圈。與 H 和 E 相連的碳已不屬於離域系統。</p>",
      // EN: <p>A curly arrow goes from the delocalized π ring (inside the circle) to E<sup>+</sup>. The intermediate has E and H on the same carbon, with a horseshoe-shaped partial ring (open towards that carbon) and a + charge inside it. A curly arrow goes from the C–H bond back into the ring. The products are C<sub>6</sub>H<sub>5</sub>E and H<sup>+</sup>.</p>
      answer: "<p>一個彎箭嘴由離域的 π 環（圓圈內）指向 E<sup>+</sup>。中間體的 E 和 H 在同一個碳上，帶有馬蹄形的部分環（開口朝向那個碳），環內有 + 電荷。一個彎箭嘴由 C–H 鍵指回環內。生成物是 C<sub>6</sub>H<sub>5</sub>E 和 H<sup>+</sup>。</p>",
      markscheme: [
        // EN: Curly arrow from the delocalized ring / π electrons to E⁺.
        "彎箭嘴由離域的環／π 電子指向 E⁺。",
        // EN: Intermediate: horseshoe (partial delocalization) with + charge, H and E on the same carbon.
        "中間體：馬蹄形（部分離域），帶 + 電荷，H 和 E 在同一個碳上。",
        // EN: Curly arrow from the C–H bond into the ring.
        "彎箭嘴由 C–H 鍵指向環內。",
        // EN: Products C₆H₅E and H⁺.
        "生成物 C₆H₅E 和 H⁺。",
      ],
    },

    // ── r3-4h-q054 · mcq · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q054": {
      // EN: <p>In the nitration of benzene, a mixture of concentrated nitric acid and concentrated sulfuric acid is used. Which species is the electrophile that attacks the ring?</p>
      stem: "<p>在苯的硝化反應中，使用濃硝酸和濃硫酸的混合物。哪一個物種是攻擊環的親電試劑？</p>",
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
        "親電試劑受電子吸引。哪一個物種帶正電？",
      ],
      // EN: <p>The nitronium ion, NO<sub>2</sub><sup>+</sup>, forms in the acid mixture: <span class="chem">HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-</span>. It attacks the ring as E<sup>+</sup>. The product is nitrobenzene, C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub>.</p>
      solution: "<p>硝鎓離子 NO<sub>2</sub><sup>+</sup> 在混合酸中形成：<span class=\"chem\">HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-</span>。它以 E<sup>+</sup> 的身分攻擊環。生成物是硝基苯 C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub>。</p>",
      misconception: {
        // EN (option B): The nitrate ion is negative. It would be repelled by the electron-rich ring, not attracted to it.
        "1": "硝酸根離子帶負電。它會被富含電子的環排斥，而不是被吸引。",
        // EN (option C): Nitric acid is a neutral molecule. In the mixture it is converted into a positive ion that is a much stronger electrophile.
        "2": "硝酸是中性分子。在混合物中，它轉變成帶正電的離子，是強得多的親電試劑。",
        // EN (option D): The hydrogensulfate ion is negative. In the last step it can take the H<sup>+</sup> released by the intermediate.
        "3": "硫酸氫根離子帶負電。在最後一步，它可以接受中間體釋出的 H<sup>+</sup>。",
      },
    },

    // ── r3-4h-q055 · order · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q055": {
      // EN: <p>Put these events in the nitration of benzene in order.</p>
      stem: "<p>把苯的硝化反應中的這些事件按次序排列。</p>",
      options: [
        // EN: Concentrated sulfuric acid reacts with nitric acid to produce NO<sub>2</sub><sup>+</sup>.
        "濃硫酸與硝酸反應，產生 NO<sub>2</sub><sup>+</sup>。",
        // EN: The delocalized π electrons of the ring attack NO<sub>2</sub><sup>+</sup>.
        "環的離域 π 電子攻擊 NO<sub>2</sub><sup>+</sup>。",
        // EN: A positively charged intermediate forms, with H and NO<sub>2</sub> on the same carbon.
        "形成帶正電荷的中間體，H 和 NO<sub>2</sub> 在同一個碳上。",
        // EN: The C–H bond pair moves into the ring and H<sup>+</sup> is lost.
        "C–H 鍵的電子對移入環內，H<sup>+</sup> 離去。",
        // EN: Nitrobenzene forms and the delocalized ring is restored.
        "形成硝基苯，離域的環得以復原。",
      ],
      hints: [
        // EN: The electrophile must exist before it can be attacked.
        "親電試劑必須先存在，才可以被進攻。",
      ],
      // EN: <p>Form the electrophile → attack by the ring → intermediate → loss of H<sup>+</sup> → product with the ring restored.</p>
      solution: "<p>形成親電試劑 → 環進攻 → 中間體 → 失去 H<sup>+</sup> → 環復原的生成物。</p>",
    },

    // ── r3-4h-q056 · multi · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q056": {
      // EN: <p>Compare the reaction of benzene with E<sup>+</sup> and the reaction of ethene with HBr. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>比較苯與 E<sup>+</sup> 的反應，以及乙烯與 HBr 的反應。以下哪些陳述正確？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: In both, the first curly arrow starts at π electrons.
        "兩者的第一個彎箭嘴都從 π 電子出發。",
        // EN: In both, the intermediate carries a positive charge.
        "兩者的中間體都帶正電荷。",
        // EN: In both, the final step is attack by a nucleophile on the intermediate.
        "兩者的最後一步都是親核試劑攻擊中間體。",
        // EN: Both are addition reactions.
        "兩者都是加成反應。",
        // EN: In both, the organic reactant acts as a Lewis base in the first step.
        "兩者的有機反應物在第一步中都充當路易斯鹼。",
      ],
      hints: [
        // EN: What does each intermediate do next?
        "每個中間體接着會怎樣？",
      ],
      // EN: <p>Both start with π electrons attacking an electrophile (the organic molecule is the Lewis base) and give a positive intermediate. Then ethene's carbocation adds Br<sup>−</sup> (addition), while benzene's intermediate loses H<sup>+</sup> (substitution).</p>
      solution: "<p>兩者都由 π 電子攻擊親電試劑開始（有機分子是路易斯鹼），並產生帶正電的中間體。然後，乙烯的碳正離子加上 Br<sup>−</sup>（加成），而苯的中間體失去 H<sup>+</sup>（取代）。</p>",
      misconception: {
        // EN (option C): For benzene the final step is the loss of H<sup>+</sup> from the intermediate, which restores the ring. No nucleophile adds.
        "2": "對苯來說，最後一步是中間體失去 H<sup>+</sup>，令環復原。沒有親核試劑加上去。",
        // EN (option D): Benzene undergoes substitution: E replaces H.
        "3": "苯進行取代反應：E 取代 H。",
      },
    },

  }
});
