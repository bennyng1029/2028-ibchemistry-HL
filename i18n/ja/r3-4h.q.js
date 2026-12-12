/* r3-4h — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-4h', {
  questions: {

    // ── r3-4h-q001 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q001": {
      // EN: <p>Which statement defines a Lewis acid?</p>
      stem: "<p>ルイス酸を定義しているのは、どの記述ですか。</p>",
      options: [
        // EN: A proton donor
        "プロトン供与体",
        // EN: An electron-pair donor
        "電子対供与体",
        // EN: A species that loses electrons
        "電子を失う化学種",
        // EN: An electron-pair acceptor
        "電子対受容体",
      ],
      hints: [
        // EN: The Lewis theory is about electron pairs.
        "ルイスの定義は、電子対に注目します。",
        // EN: The acid is the partner that receives the pair.
        "酸は、電子対を受け取るほうです。",
      ],
      // EN: <p>A Lewis acid is an <strong>electron-pair acceptor</strong>. A Lewis base is an electron-pair donor.</p>
      solution: "<p>ルイス酸は<strong>電子対受容体</strong>です。ルイス塩基は電子対供与体です。</p>",
      misconception: {
        // EN (option A): That is the Brønsted–Lowry definition of an acid. The Lewis theory is about electron pairs, not protons.
        "0": "これはブレンステッド・ローリーによる酸の定義です。ルイスの定義は、プロトンではなく電子対に注目します。",
        // EN (option B): An electron-pair donor is a Lewis <em>base</em>. The acid is the species that takes the pair.
        "1": "電子対供与体は、ルイス<em>塩基</em>です。酸は電子対を受け取る化学種です。",
        // EN (option C): Losing electrons is oxidation (Reactivity 3.2). In a Lewis reaction no electrons are transferred completely; a pair becomes shared.
        "2": "電子を失うのは酸化です（Reactivity 3.2）。ルイスの反応では、電子が完全に移動するのではなく、電子対が共有されます。",
      },
    },

    // ── r3-4h-q002 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q002": {
      // EN: <p>Which species can act as a Lewis base?</p>
      stem: "<p>ルイス塩基としてはたらけるのは、どの化学種ですか。</p>",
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
        "ルイス塩基には、与えられる電子対が必要です。",
        // EN: Look for a lone pair.
        "非共有電子対を探しましょう。",
      ],
      // EN: <p><span class="chem">NH<sub>3</sub><span></span></span> has a lone pair on N, which it can donate. It is a Lewis base. <span class="chem">BF<sub>3</sub><span></span></span> and <span class="chem">Fe<sup>3+</sup><span></span></span> are Lewis acids; <span class="chem">CH<sub>4</sub><span></span></span> is neither.</p>
      solution: "<p><span class=\"chem\">NH<sub>3</sub><span></span></span> は N に非共有電子対をもち、それを与えられます。ルイス塩基です。<span class=\"chem\">BF<sub>3</sub><span></span></span> と <span class=\"chem\">Fe<sup>3+</sup><span></span></span> はルイス酸で、<span class=\"chem\">CH<sub>4</sub><span></span></span> はどちらでもありません。</p>",
      misconception: {
        // EN (option A): B in <span class="chem">BF<sub>3</sub><span></span></span> has only six outer electrons and no lone pair. It accepts a pair, so it is a Lewis acid.
        "0": "<span class=\"chem\">BF<sub>3</sub><span></span></span> の B は、外側の電子が 6 個だけで、非共有電子対がありません。電子対を受け取るので、ルイス酸です。",
        // EN (option B): Every outer electron of C in <span class="chem">CH<sub>4</sub><span></span></span> is in a C–H bond. With no lone pair, methane cannot donate a pair.
        "1": "<span class=\"chem\">CH<sub>4</sub><span></span></span> の C の外側の電子は、すべて C–H 結合の中にあります。非共有電子対がないので、メタンは電子対を与えられません。",
        // EN (option C): A positive metal ion accepts electron pairs from ligands. It is a Lewis acid.
        "2": "正電荷をもつ金属イオンは、配位子から電子対を受け取ります。ルイス酸です。",
      },
    },

    // ── r3-4h-q003 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q003": {
      // EN: <p>Boron trifluoride reacts with fluoride ions: <span class="chem">BF3 + F- -> BF4-</span>. Which species is the Lewis acid?</p>
      stem: "<p>三フッ化ホウ素はフッ化物イオンと反応します：<span class=\"chem\">BF3 + F- -> BF4-</span>。ルイス酸はどの化学種ですか。</p>",
      options: [
        // EN: <span class="chem">BF<sub>3</sub><span></span></span>
        "<span class=\"chem\">BF<sub>3</sub><span></span></span>",
        // EN: <span class="chem">F<sup>−</sup><span></span></span>
        "<span class=\"chem\">F<sup>−</sup><span></span></span>",
        // EN: <span class="chem">BF<sub>4</sub><sup>−</sup><span></span></span>
        "<span class=\"chem\">BF<sub>4</sub><sup>−</sup><span></span></span>",
        // EN: Neither reactant, because no proton is transferred
        "プロトンが移動しないので、どちらの反応物でもない",
      ],
      hints: [
        // EN: Which reactant has an incomplete octet?
        "どちらの反応物が不完全なオクテットをもっていますか。",
        // EN: The acid accepts the pair of electrons.
        "酸は電子対を受け取るほうです。",
      ],
      // EN: <p>B in <span class="chem">BF<sub>3</sub><span></span></span> has only six outer electrons. It accepts a lone pair from <span class="chem">F<sup>−</sup><span></span></span>, forming a coordination bond. So <span class="chem">BF<sub>3</sub><span></span></span> is the Lewis acid and <span class="chem">F<sup>−</sup><span></span></span> is the Lewis base.</p>
      solution: "<p><span class=\"chem\">BF<sub>3</sub><span></span></span> の B は、外側の電子が 6 個だけです。<span class=\"chem\">F<sup>−</sup><span></span></span> から非共有電子対を受け取り、配位結合をつくります。したがって、<span class=\"chem\">BF<sub>3</sub><span></span></span> がルイス酸、<span class=\"chem\">F<sup>−</sup><span></span></span> がルイス塩基です。</p>",
      misconception: {
        // EN (option B): <span class="chem">F<sup>−</sup><span></span></span> has four lone pairs and donates one of them. It is the Lewis base.
        "1": "<span class=\"chem\">F<sup>−</sup><span></span></span> は非共有電子対を 4 つもち、そのうち 1 つを与えます。ルイス塩基です。",
        // EN (option C): <span class="chem">BF<sub>4</sub><sup>−</sup><span></span></span> is the product. Acid and base are the reactants that accept and donate the pair.
        "2": "<span class=\"chem\">BF<sub>4</sub><sup>−</sup><span></span></span> は生成物です。酸と塩基は、電子対を受け取る反応物と与える反応物です。",
        // EN (option D): The Lewis theory does not need a proton. Any electron-pair acceptor is a Lewis acid.
        "3": "ルイスの定義にプロトンは必要ありません。電子対を受け取るものは、すべてルイス酸です。",
      },
    },

    // ── r3-4h-q004 · multi · exam · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q004": {
      // EN: <p>Which of these are Lewis acid–base reactions? Select <strong>all</strong> that apply.</p>
      stem: "<p>次の反応のうち、ルイス酸・塩基反応はどれですか。当てはまるものを<strong>すべて</strong>選びましょう。</p>",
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
        "<span class=\"chem\">CH4 + Cl2 -> CH3Cl + HCl</span>（紫外線のもとで）",
      ],
      hints: [
        // EN: In a Lewis acid–base reaction a lone pair is donated to form a new bond.
        "ルイス酸・塩基反応では、非共有電子対が与えられて新しい結合ができます。",
        // EN: A nucleophile is a Lewis base and the carbon it attacks is a Lewis acid.
        "求核剤はルイス塩基で、それが攻撃する炭素はルイス酸です。",
      ],
      // EN: <ul><li><span class="chem">NH<sub>3</sub><span></span></span> donates its lone pair to <span class="chem">H<sup>+</sup><span></span></span>: yes.</li><li>Each <span class="chem">Cl<sup>−</sup><span></span></span> ligand donates a pair to <span class="chem">Cu<sup>2+</sup><span></span></span>: yes.</li><li>Sodium and chlorine: electron transfer (redox): no.</li><li><span class="chem">OH<sup>−</sup><span></span></span> (nucleophile, Lewis base) donates a pair to the δ+ carbon (electrophile, Lewis acid): yes.</li><li>Methane and chlorine: radicals: no.</li></ul>
      solution: "<ul><li><span class=\"chem\">NH<sub>3</sub><span></span></span> が非共有電子対を <span class=\"chem\">H<sup>+</sup><span></span></span> に与えます：はい。</li><li><span class=\"chem\">Cl<sup>−</sup><span></span></span> 配位子はそれぞれ、<span class=\"chem\">Cu<sup>2+</sup><span></span></span> に電子対を与えます：はい。</li><li>ナトリウムと塩素：電子の移動（酸化還元）：いいえ。</li><li><span class=\"chem\">OH<sup>−</sup><span></span></span>（求核剤、ルイス塩基）が δ+ の炭素（求電子剤、ルイス酸）に電子対を与えます：はい。</li><li>メタンと塩素：ラジカル：いいえ。</li></ul>",
      misconception: {
        // EN (option C): Sodium transfers electrons completely to chlorine. This is a redox reaction, not the sharing of a donated pair.
        "2": "ナトリウムは塩素に電子を完全に移します。これは酸化還元反応で、与えられた電子対を共有する反応ではありません。",
        // EN (option E): This is radical substitution. Bonds break homolytically and single electrons move, not pairs.
        "4": "これはラジカル置換反応です。結合は均等に切れ、動くのは電子対ではなく、1 個ずつの電子です。",
      },
    },

    // ── r3-4h-q005 · short · exam · AHL · Reactivity 3.4.6 · 2 marks
    "r3-4h-q005": {
      // EN: <p>Explain why every Brønsted–Lowry base is also a Lewis base, but not every Lewis acid is a Brønsted–Lowry acid. Give one example of a Lewis acid that is not a Brønsted–Lowry acid.</p>
      stem: "<p>ブレンステッド・ローリー塩基がすべてルイス塩基でもあるのに、ルイス酸がすべてブレンステッド・ローリー酸であるわけではない理由を説明しなさい (explain)。ブレンステッド・ローリー酸ではないルイス酸の例を 1 つ挙げなさい。</p>",
      hints: [
        // EN: How does a base form a bond to H<sup>+</sup>? Where do the bonding electrons come from?
        "塩基は、H<sup>+</sup> とどのように結合をつくりますか。結合の電子はどこから来ますか。",
        // EN: Think of an electron-pair acceptor with no hydrogen atoms.
        "水素原子をもたない電子対受容体を考えましょう。",
      ],
      // EN: <p>The Lewis theory is wider. Every proton transfer is also an electron-pair donation to H<sup>+</sup>. But many electron-pair acceptors contain no hydrogen at all.</p>
      solution: "<p>ルイスの定義のほうが広い考え方です。プロトンの移動はすべて、H<sup>+</sup> への電子対の供与でもあります。しかし、水素をまったく含まない電子対受容体は、たくさんあります。</p>",
      // EN: <p>A Brønsted–Lowry base accepts a proton by donating a lone pair to it, so it is an electron-pair donor, a Lewis base. A Lewis acid only has to accept an electron pair; it does not need a proton to donate. For example, <span class="chem">BF<sub>3</sub><span></span></span> (or <span class="chem">AlCl<sub>3</sub><span></span></span>, or a transition element ion such as <span class="chem">Cu<sup>2+</sup><span></span></span>) accepts a pair but has no H<sup>+</sup> to donate.</p>
      answer: "<p>ブレンステッド・ローリー塩基は、プロトンに非共有電子対を与えてプロトンを受け取るので、電子対供与体、つまりルイス塩基です。ルイス酸は電子対を受け取りさえすればよく、与えるプロトンは必要ありません。たとえば、<span class=\"chem\">BF<sub>3</sub><span></span></span>（または <span class=\"chem\">AlCl<sub>3</sub><span></span></span>、<span class=\"chem\">Cu<sup>2+</sup><span></span></span> のような遷移元素のイオン）は電子対を受け取りますが、与える H<sup>+</sup> をもちません。</p>",
      markscheme: [
        // EN: To accept a proton, a Brønsted–Lowry base must donate a lone pair (to form the bond to H⁺), so it is an electron-pair donor / Lewis base.
        "プロトンを受け取るために、ブレンステッド・ローリー塩基は（H⁺ との結合をつくる）非共有電子対を与えなければならない。したがって、電子対供与体 / ルイス塩基である。",
        // EN: A Lewis acid need not contain H / donate a proton; example such as BF₃, AlCl₃ or a transition metal ion.
        "ルイス酸は H を含む必要はない / プロトンを供与する必要はない。例：BF₃、AlCl₃、遷移金属イオン。",
      ],
    },

    // ── r3-4h-q006 · mcq · exam · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q006": {
      // EN: <p>In the second step of the addition of HBr to ethene, a bromide ion bonds to a carbocation:</p><p><span class="chem">CH3CH2+ + Br- -> CH3CH2Br</span></p><p>Which row describes the two reactants?</p>
      stem: "<p>ethene への HBr の付加の第 2 段階で、臭化物イオンがカルボカチオンと結合します：</p><p><span class=\"chem\">CH3CH2+ + Br- -> CH3CH2Br</span></p><p>2 つの反応物を正しく表しているのは、どの行ですか。</p>",
      options: [
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis acid and electrophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis base and nucleophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>：ルイス酸、求電子剤。<span class=\"chem\">Br<sup>−</sup><span></span></span>：ルイス塩基、求核剤",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis base and nucleophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis acid and electrophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>：ルイス塩基、求核剤。<span class=\"chem\">Br<sup>−</sup><span></span></span>：ルイス酸、求電子剤",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis acid and nucleophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis base and electrophile
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>：ルイス酸、求核剤。<span class=\"chem\">Br<sup>−</sup><span></span></span>：ルイス塩基、求電子剤",
        // EN: Neither is a Lewis acid or base, because this is an organic reaction
        "有機反応なので、どちらもルイス酸でもルイス塩基でもない",
      ],
      hints: [
        // EN: Which reactant has a lone pair to give?
        "どちらの反応物が、与えられる非共有電子対をもっていますか。",
        // EN: Nucleophile = electron-pair donor = Lewis base.
        "求核剤 = 電子対供与体 = ルイス塩基。",
      ],
      // EN: <p><span class="chem">Br<sup>−</sup><span></span></span> donates a lone pair: it is the nucleophile and the Lewis base. The carbocation accepts the pair: it is the electrophile and the Lewis acid.</p>
      solution: "<p><span class=\"chem\">Br<sup>−</sup><span></span></span> は非共有電子対を与えます：求核剤であり、ルイス塩基です。カルボカチオンは電子対を受け取ります：求電子剤であり、ルイス酸です。</p>",
      misconception: {
        // EN (option B): The carbocation has only three bonds and a positive charge. It cannot give a pair; it accepts one.
        "1": "カルボカチオンは結合が 3 本で、正電荷をもっています。電子対を与えることはできず、受け取ります。",
        // EN (option C): A nucleophile is an electron-pair donor, so it must be a Lewis base, not a Lewis acid. The labels in this row contradict each other.
        "2": "求核剤は電子対供与体なので、ルイス酸ではなくルイス塩基のはずです。この行のラベルは、互いに矛盾しています。",
        // EN (option D): Lewis theory applies to organic reactions too: nucleophiles are Lewis bases and electrophiles are Lewis acids.
        "3": "ルイスの定義は有機反応にも当てはまります：求核剤はルイス塩基、求電子剤はルイス酸です。",
      },
    },

    // ── r3-4h-q007 · mcq · foundation · AHL · Reactivity 3.4.7 · 1 mark
    "r3-4h-q007": {
      // EN: <p>Ammonia reacts with boron trifluoride to form <span class="chem">H3NBF3</span>. Which statement about the new N–B bond is correct?</p>
      stem: "<p>アンモニアが三フッ化ホウ素と反応して <span class=\"chem\">H3NBF3</span> ができます。新しい N–B 結合について正しいのは、どの記述ですか。</p>",
      options: [
        // EN: Both shared electrons came from the B atom.
        "共有された 2 つの電子は、どちらも B 原子から来た。",
        // EN: One shared electron came from N and one from B.
        "共有された電子の 1 つは N から、もう 1 つは B から来た。",
        // EN: Electrons were transferred from N to B, so the bond is ionic.
        "N から B へ電子が移ったので、この結合はイオン結合である。",
        // EN: Both shared electrons came from the N atom.
        "共有された 2 つの電子は、どちらも N 原子から来た。",
      ],
      hints: [
        // EN: Which atom has a lone pair before the reaction?
        "反応の前に、どちらの原子が非共有電子対をもっていますか。",
      ],
      // EN: <p>N donates its lone pair to B. Both electrons in the N–B bond come from N, so it is a <strong>coordination bond</strong>. NH<sub>3</sub> is the Lewis base and BF<sub>3</sub> the Lewis acid.</p>
      solution: "<p>N が非共有電子対を B に与えます。N–B 結合の 2 つの電子は、どちらも N から来ているので、これは<strong>配位結合</strong>です。NH<sub>3</sub> はルイス塩基、BF<sub>3</sub> はルイス酸です。</p>",
      misconception: {
        // EN (option A): B in <span class="chem">BF<sub>3</sub><span></span></span> has no lone pair to give. It is the acceptor.
        "0": "<span class=\"chem\">BF<sub>3</sub><span></span></span> の B には、与えられる非共有電子対がありません。B は受容体です。",
        // EN (option B): That describes an ordinary covalent bond. Here N gives its lone pair, so both electrons come from N.
        "1": "これは普通の共有結合の説明です。ここでは N が非共有電子対を与えるので、2 つの電子はどちらも N から来ています。",
        // EN (option C): The pair is shared between N and B, not transferred. The bond is covalent.
        "2": "電子対は N と B の間で共有されていて、移されてはいません。この結合は共有結合です。",
      },
    },

    // ── r3-4h-q008 · multi · exam · AHL · Reactivity 3.4.7 · 1 mark
    "r3-4h-q008": {
      // EN: <p>Water reacts with a proton: <span class="chem">H2O + H+ -> H3O+</span>. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>水がプロトンと反応します：<span class=\"chem\">H2O + H+ -> H3O+</span>。正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びましょう。</p>",
      options: [
        // EN: A coordination bond forms from a lone pair on O.
        "O の非共有電子対から、配位結合ができる。",
        // EN: <span class="chem">H<sup>+</sup><span></span></span> acts as a Lewis acid.
        "<span class=\"chem\">H<sup>+</sup><span></span></span> はルイス酸としてはたらく。",
        // EN: Water acts as a Lewis acid because it gains a proton.
        "水はプロトンを受け取るので、ルイス酸としてはたらく。",
        // EN: In <span class="chem">H<sub>3</sub>O<sup>+</sup><span></span></span>, the three O–H bonds are identical once formed.
        "<span class=\"chem\">H<sub>3</sub>O<sup>+</sup><span></span></span> では、3 本の O–H 結合は、できてしまえばすべて同じである。",
        // EN: The reaction is a Lewis acid–base reaction but not a Brønsted–Lowry one.
        "この反応はルイス酸・塩基反応だが、ブレンステッド・ローリーの反応ではない。",
      ],
      hints: [
        // EN: Who gives the electron pair, and who receives it?
        "電子対を与えるのは誰で、受け取るのは誰ですか。",
        // EN: Can one reaction fit both theories?
        "1 つの反応が、両方の定義に当てはまることはありますか。",
      ],
      // EN: <p>A lone pair on O is donated to <span class="chem">H<sup>+</sup><span></span></span> (a Lewis acid with an empty orbital), forming a coordination bond. Once formed, it is the same as the other two O–H bonds. The reaction is acid–base in both the Lewis and the Brønsted–Lowry sense.</p>
      solution: "<p>O の非共有電子対が <span class=\"chem\">H<sup>+</sup><span></span></span>（空の軌道をもつルイス酸）に与えられ、配位結合ができます。できてしまえば、残りの 2 本の O–H 結合と同じです。この反応は、ルイスの意味でも、ブレンステッド・ローリーの意味でも酸・塩基反応です。</p>",
      misconception: {
        // EN (option C): Water gives the electron pair, so it is the Lewis base. Gaining a proton makes it a Brønsted–Lowry base, which fits.
        "2": "電子対を与えるのは水なので、水はルイス塩基です。プロトンを受け取ることは、水がブレンステッド・ローリー塩基であることを意味していて、これは正しいです。",
        // EN (option E): It is both: a proton is transferred to water (Brønsted–Lowry), and that happens by water donating a lone pair (Lewis).
        "4": "両方の定義に当てはまります：水にプロトンが移動し（ブレンステッド・ローリー）、それは水が非共有電子対を与えることで起こります（ルイス）。",
      },
    },

    // ── r3-4h-q009 · short · challenge · AHL · Reactivity 3.4.7 · 3 marks
    "r3-4h-q009": {
      // EN: <p>Aluminium chloride, <span class="chem">AlCl3</span>, reacts with chloride ions to form <span class="chem">AlCl4-</span>.</p><p>Explain this reaction using Lewis acid–base theory, and deduce the shape of <span class="chem">AlCl4-</span>.</p>
      stem: "<p>塩化アルミニウム <span class=\"chem\">AlCl3</span> が塩化物イオンと反応して、<span class=\"chem\">AlCl4-</span> ができます。</p><p>この反応をルイスの酸・塩基の考え方で説明し (explain)、<span class=\"chem\">AlCl4-</span> の形を導きなさい (deduce)。</p>",
      hints: [
        // EN: Count the outer electrons on Al in <span class="chem">AlCl<sub>3</sub><span></span></span>.
        "<span class=\"chem\">AlCl<sub>3</sub><span></span></span> の Al の外側の電子を数えましょう。",
        // EN: For the shape, count the electron domains around Al in the product (Structure 2.2).
        "形については、生成物の Al のまわりの電子領域を数えましょう（Structure 2.2）。",
      ],
      // EN: <p>The same pattern as <span class="chem">BF<sub>3</sub><span></span></span> + <span class="chem">NH<sub>3</sub><span></span></span>: an atom with an incomplete octet accepts a donated pair. After the reaction all four Al–Cl bonds are identical.</p>
      solution: "<p><span class=\"chem\">BF<sub>3</sub><span></span></span> + <span class=\"chem\">NH<sub>3</sub><span></span></span> と同じパターンです：不完全なオクテットをもつ原子が、与えられた電子対を受け取ります。反応後は、4 本の Al–Cl 結合はすべて同じになります。</p>",
      // EN: <p>In <span class="chem">AlCl<sub>3</sub><span></span></span> the Al atom has only six outer electrons (an incomplete octet), so it can accept an electron pair: it is the Lewis acid. <span class="chem">Cl<sup>−</sup><span></span></span> donates one of its lone pairs: it is the Lewis base. A coordination bond forms from Cl to Al. In <span class="chem">AlCl<sub>4</sub><sup>−</sup><span></span></span> Al has four bonding domains and no lone pairs, so the ion is tetrahedral (109.5°).</p>
      answer: "<p><span class=\"chem\">AlCl<sub>3</sub><span></span></span> の Al 原子は、外側の電子が 6 個だけ（不完全なオクテット）なので、電子対を受け取れます：ルイス酸です。<span class=\"chem\">Cl<sup>−</sup><span></span></span> は非共有電子対の 1 つを与えます：ルイス塩基です。Cl から Al へ配位結合ができます。<span class=\"chem\">AlCl<sub>4</sub><sup>−</sup><span></span></span> では、Al に結合性の領域が 4 つあり、非共有電子対がないので、このイオンは正四面体形（109.5°）です。</p>",
      markscheme: [
        // EN: Al in AlCl₃ has an incomplete octet / six outer electrons / can accept a pair, so AlCl₃ is the Lewis acid.
        "AlCl₃ の Al は不完全なオクテット / 外側の電子が 6 個 / 電子対を受け取れる。したがって、AlCl₃ はルイス酸である。",
        // EN: Cl⁻ donates a lone pair / is the Lewis base, forming a coordination bond.
        "Cl⁻ が非共有電子対を与える / ルイス塩基であり、配位結合ができる。",
        // EN: AlCl₄⁻: four electron domains, no lone pairs on Al, so tetrahedral (109.5°).
        "AlCl₄⁻：電子領域が 4 つで、Al に非共有電子対がない。したがって、正四面体形（109.5°）。",
      ],
    },

    // ── r3-4h-q010 · numeric · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q010": {
      // EN: <p>Six water molecules act as ligands to one <span class="chem">Fe^3+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>6 個の水分子が、1 個の <span class=\"chem\">Fe^3+</span> イオンに配位子として結合しています。錯イオンの電荷を導きなさい (deduce)。符号をつけた数で答えましょう。</p>",
      hints: [
        // EN: What is the charge of a water molecule?
        "水分子の電荷はいくつですか。",
        // EN: charge = charge on metal ion + sum of ligand charges.
        "電荷 = 金属イオンの電荷 + 配位子の電荷の合計。",
      ],
      // EN: <div class="worked__math">+3 + 6(0) = <b>+3</b></div><p>The complex ion is [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>. Neutral ligands do not change the charge.</p>
      solution: "<div class=\"worked__math\">+3 + 6(0) = <b>+3</b></div><p>この錯イオンは [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> です。中性の配位子は、電荷を変えません。</p>",
    },

    // ── r3-4h-q011 · numeric · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q011": {
      // EN: <p>Four chloride ions act as ligands to one <span class="chem">Cu^2+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>4 個の塩化物イオンが、1 個の <span class=\"chem\">Cu^2+</span> イオンに配位子として結合しています。錯イオンの電荷を導きなさい (deduce)。符号をつけた数で答えましょう。</p>",
      hints: [
        // EN: Each chloride ligand has a charge of −1.
        "塩化物イオン配位子の電荷は、それぞれ −1 です。",
        // EN: +2 + 4(−1) = ?
        "+2 + 4(−1) = ？",
      ],
      // EN: <div class="worked__math">+2 + 4(−1) = <b>−2</b></div><p>The complex ion is [CuCl<sub>4</sub>]<sup>2−</sup>.</p>
      solution: "<div class=\"worked__math\">+2 + 4(−1) = <b>−2</b></div><p>この錯イオンは [CuCl<sub>4</sub>]<sup>2−</sup> です。</p>",
    },

    // ── r3-4h-q012 · mcq · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q012": {
      // EN: <p>Which statement about the ligands in a complex ion is correct?</p>
      stem: "<p>錯イオンの配位子について、正しいのはどの記述ですか。</p>",
      options: [
        // EN: Each ligand accepts an electron pair from the metal ion.
        "配位子はそれぞれ、金属イオンから電子対を受け取る。",
        // EN: Each ligand must be a negative ion.
        "配位子はそれぞれ、陰イオンでなければならない。",
        // EN: Each ligand transfers one electron to the metal ion.
        "配位子はそれぞれ、金属イオンに電子を 1 個移す。",
        // EN: Each ligand donates an electron pair to the metal ion.
        "配位子はそれぞれ、金属イオンに電子対を与える。",
      ],
      hints: [
        // EN: A ligand is a Lewis base.
        "配位子はルイス塩基です。",
      ],
      // EN: <p>A ligand donates a lone pair to the transition element ion, forming a coordination bond. Ligands can be neutral or negative.</p>
      solution: "<p>配位子は、遷移元素のイオンに非共有電子対を与え、配位結合をつくります。配位子は、中性でも陰イオンでもかまいません。</p>",
      misconception: {
        // EN (option A): The direction is reversed. The metal ion is the Lewis acid (acceptor); the ligand is the Lewis base (donor).
        "0": "向きが逆です。金属イオンがルイス酸（受容体）で、配位子がルイス塩基（供与体）です。",
        // EN (option B): Neutral molecules with a lone pair, such as <span class="chem">H<sub>2</sub>O<span></span></span> and <span class="chem">NH<sub>3</sub><span></span></span>, are common ligands.
        "1": "<span class=\"chem\">H<sub>2</sub>O<span></span></span> や <span class=\"chem\">NH<sub>3</sub><span></span></span> のように、非共有電子対をもつ中性分子も、よくある配位子です。",
        // EN (option C): No electron is transferred. A whole pair is donated and then shared, forming a coordination bond.
        "2": "電子は 1 個も移りません。電子対がまるごと与えられ、共有されて、配位結合になります。",
      },
    },

    // ── r3-4h-q013 · numeric · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q013": {
      // EN: <p>A complex ion contains one iron(II) ion and six cyanide ligands, <span class="chem">CN-</span>. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "<p>ある錯イオンは、鉄(II) イオン 1 個とシアン化物イオン配位子 <span class=\"chem\">CN-</span> 6 個を含みます。この錯イオンの電荷を導きなさい (deduce)。符号をつけた数で答えましょう。</p>",
      hints: [
        // EN: Iron(II) means the ion is Fe<sup>2+</sup>.
        "鉄(II) は、イオンが Fe<sup>2+</sup> であることを意味します。",
        // EN: +2 + 6(−1) = ?
        "+2 + 6(−1) = ？",
      ],
      // EN: <div class="worked__math">+2 + 6(−1) = <b>−4</b></div><p>The complex ion is [Fe(CN)<sub>6</sub>]<sup>4−</sup>.</p>
      solution: "<div class=\"worked__math\">+2 + 6(−1) = <b>−4</b></div><p>この錯イオンは [Fe(CN)<sub>6</sub>]<sup>4−</sup> です。</p>",
    },

    // ── r3-4h-q014 · numeric · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q014": {
      // EN: <p>Deduce the oxidation state of chromium in the complex ion <span class="chem">[Cr(NH3)4Cl2]+</span>. Give the number with its sign.</p>
      stem: "<p>錯イオン <span class=\"chem\">[Cr(NH3)4Cl2]+</span> のクロムの酸化数を導きなさい (deduce)。符号をつけた数で答えましょう。</p>",
      hints: [
        // EN: Let the oxidation state be x. NH<sub>3</sub> is neutral; each Cl<sup>−</sup> is −1.
        "酸化数を x とします。NH<sub>3</sub> は中性で、Cl<sup>−</sup> は 1 個につき −1 です。",
        // EN: x + 4(0) + 2(−1) = +1.
        "x + 4(0) + 2(−1) = +1。",
      ],
      // EN: <div class="worked__math">x + 0 + 2(−1) = +1</div><div class="worked__math">x = <b>+3</b></div><p>The complex contains Cr<sup>3+</sup>.</p>
      solution: "<div class=\"worked__math\">x + 0 + 2(−1) = +1</div><div class=\"worked__math\">x = <b>+3</b></div><p>この錯体には Cr<sup>3+</sup> が含まれています。</p>",
    },

    // ── r3-4h-q015 · mcq · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q015": {
      // EN: <p>A complex ion contains one <span class="chem">Co^3+</span> ion, five <span class="chem">NH3</span> ligands and one <span class="chem">Cl-</span> ligand. What is its formula?</p>
      stem: "<p>ある錯イオンは、<span class=\"chem\">Co^3+</span> イオン 1 個、<span class=\"chem\">NH3</span> 配位子 5 個、<span class=\"chem\">Cl-</span> 配位子 1 個を含みます。この化学式はどれですか。</p>",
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
        "すべての部分の電荷を足しましょう。",
        // EN: +3 + 5(0) + (−1) = ?
        "+3 + 5(0) + (−1) = ？",
      ],
      // EN: <div class="worked__math">+3 + 5(0) + (−1) = +2</div><p>The formula is [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup>.</p>
      solution: "<div class=\"worked__math\">+3 + 5(0) + (−1) = +2</div><p>化学式は [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup> です。</p>",
      misconception: {
        // EN (option A): That is the charge of the metal ion alone. The chloride ligand brings a charge of −1.
        "0": "それは金属イオンだけの電荷です。塩化物イオン配位子は電荷 −1 をもたらします。",
        // EN (option B): The charge is not the number of ligands. Add the charges: +3 + 0 + (−1).
        "1": "電荷は配位子の数ではありません。電荷を足しましょう：+3 + 0 + (−1)。",
        // EN (option C): The chloride charge has been added as +1 instead of −1.
        "2": "塩化物イオンの電荷を、−1 ではなく +1 として足しています。",
      },
    },

    // ── r3-4h-q016 · order · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q016": {
      // EN: <p>Put these complex ions in order of their charge, <strong>most negative first</strong>. The oxidation state of each metal is given.</p>
      stem: "<p>次の錯イオンを、電荷が<strong>最も負のものから</strong>順に並べなさい。各金属の酸化数は与えられています。</p>",
      options: [
        // EN: iron(II) with six <span class="chem">CN<sup>−</sup><span></span></span> ligands
        "鉄(II) と <span class=\"chem\">CN<sup>−</sup><span></span></span> 配位子 6 個",
        // EN: copper(II) with four <span class="chem">Cl<sup>−</sup><span></span></span> ligands
        "銅(II) と <span class=\"chem\">Cl<sup>−</sup><span></span></span> 配位子 4 個",
        // EN: chromium(III) with four <span class="chem">H<sub>2</sub>O<span></span></span> and two <span class="chem">Cl<sup>−</sup><span></span></span> ligands
        "クロム(III) と <span class=\"chem\">H<sub>2</sub>O<span></span></span> 配位子 4 個、<span class=\"chem\">Cl<sup>−</sup><span></span></span> 配位子 2 個",
        // EN: nickel(II) with six <span class="chem">NH<sub>3</sub><span></span></span> ligands
        "ニッケル(II) と <span class=\"chem\">NH<sub>3</sub><span></span></span> 配位子 6 個",
        // EN: iron(III) with six <span class="chem">H<sub>2</sub>O<span></span></span> ligands
        "鉄(III) と <span class=\"chem\">H<sub>2</sub>O<span></span></span> 配位子 6 個",
      ],
      hints: [
        // EN: Work out each charge: metal charge + ligand charges.
        "それぞれの電荷を求めましょう：金属の電荷 + 配位子の電荷。",
        // EN: You should get −4, −2, +1, +2 and +3.
        "−4、−2、+1、+2、+3 になるはずです。",
      ],
      // EN: <ul><li>[Fe(CN)<sub>6</sub>]<sup>4−</sup>: +2 + 6(−1) = −4</li><li>[CuCl<sub>4</sub>]<sup>2−</sup>: +2 + 4(−1) = −2</li><li>[Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]<sup>+</sup>: +3 + 0 + 2(−1) = +1</li><li>[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup>: +2 + 0 = +2</li><li>[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>: +3 + 0 = +3</li></ul>
      solution: "<ul><li>[Fe(CN)<sub>6</sub>]<sup>4−</sup>: +2 + 6(−1) = −4</li><li>[CuCl<sub>4</sub>]<sup>2−</sup>: +2 + 4(−1) = −2</li><li>[Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]<sup>+</sup>: +3 + 0 + 2(−1) = +1</li><li>[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup>: +2 + 0 = +2</li><li>[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>: +3 + 0 = +3</li></ul>",
    },

    // ── r3-4h-q017 · numeric · challenge · AHL · Reactivity 3.4.8 · 2 marks
    "r3-4h-q017": {
      // EN: <p>The solid <span class="chem">[Co(NH3)6]Cl3</span> dissolves in water. The complex ion stays intact and the chloride ions outside the square brackets are released.</p><p>How many moles of ions are released into solution when 1 mol of the solid dissolves?</p>
      stem: "<p>固体の <span class=\"chem\">[Co(NH3)6]Cl3</span> が水に溶けます。錯イオンはそのまま保たれ、角かっこの外にある塩化物イオンが放出されます。</p><p>この固体 1 mol が溶けると、溶液中に放出されるイオンは何 mol ですか。</p>",
      hints: [
        // EN: Three Cl<sup>−</sup> ions balance the charge of one complex ion. What is that charge?
        "3 個の Cl<sup>−</sup> が、錯イオン 1 個の電荷を打ち消しています。その電荷はいくつですか。",
        // EN: The complex ion counts as one ion.
        "錯イオンは 1 つのイオンとして数えます。",
      ],
      // EN: <div class="worked__math">charge on complex = +3 (three Cl<sup>−</sup> outside the brackets balance it)</div><div class="worked__math">[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> → [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> + 3Cl<sup>−</sup></div><div class="worked__math">1 + 3 = <b>4 mol</b> of ions</div><p>Since NH<sub>3</sub> is neutral, cobalt is in the +3 oxidation state. Only the chloride ions outside the brackets are free; none is bonded to the cobalt.</p>
      solution: "<div class=\"worked__math\">錯イオンの電荷 = +3（角かっこの外の Cl<sup>−</sup> 3 個が打ち消している）</div><div class=\"worked__math\">[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> → [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> + 3Cl<sup>−</sup></div><div class=\"worked__math\">1 + 3 = <b>4 mol</b> のイオン</div><p>NH<sub>3</sub> は中性なので、コバルトの酸化数は +3 です。自由なのは、角かっこの外の塩化物イオンだけです。コバルトに結合しているものはありません。</p>",
    },

    // ── r3-4h-q018 · mcq · challenge · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q018": {
      // EN: <p>A neutral complex has the formula <span class="chem">[M(NH3)2Cl2]</span>, where M is a transition element. What is the oxidation state of M?</p>
      stem: "<p>中性の錯体の化学式が <span class=\"chem\">[M(NH3)2Cl2]</span> です（M は遷移元素）。M の酸化数はいくつですか。</p>",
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
        "全体の電荷は 0 です。",
        // EN: x + 2(0) + 2(−1) = 0.
        "x + 2(0) + 2(−1) = 0。",
      ],
      // EN: <div class="worked__math">x + 2(0) + 2(−1) = 0</div><div class="worked__math">x = <b>+2</b></div>
      solution: "<div class=\"worked__math\">x + 2(0) + 2(−1) = 0</div><div class=\"worked__math\">x = <b>+2</b></div>",
      misconception: {
        // EN (option B): You have counted every ligand as −1. Ammonia is neutral; only the two chloride ligands are charged.
        "1": "配位子をすべて −1 として数えています。アンモニアは中性で、電荷をもつのは 2 つの塩化物イオン配位子だけです。",
        // EN (option C): A neutral complex does not mean a neutral metal. The two chloride ligands carry −2 in total, which the metal must balance.
        "2": "錯体が中性であることは、金属が中性であることを意味しません。2 つの塩化物イオン配位子は合計で −2 をもち、金属がそれを打ち消さなければなりません。",
        // EN (option D): The sign is reversed. The metal must cancel the −2 of the chloride ligands, so it is positive.
        "3": "符号が逆です。金属は塩化物イオン配位子の −2 を打ち消さなければならないので、正になります。",
      },
    },

    // ── r3-4h-q019 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q019": {
      // EN: <p>Which halogenoalkane reacts with aqueous hydroxide ions mainly by an SN2 mechanism?</p>
      stem: "<p>水酸化物イオンの水溶液と、おもに SN2 機構で反応するハロゲノアルカンはどれですか。</p>",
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
        "ハロゲンと結合した炭素にあるアルキル基を数えましょう。",
        // EN: SN2 is the route for primary halogenoalkanes.
        "SN2 は第一級ハロゲノアルカンの経路です。",
      ],
      // EN: <p>1-bromobutane is <strong>primary</strong>: the carbon bonded to Br has one alkyl group. Primary halogenoalkanes react by SN2. The other three are tertiary and react by SN1.</p>
      solution: "<p>1-bromobutane は<strong>第一級</strong>です：Br と結合した炭素に、アルキル基が 1 つあります。第一級ハロゲノアルカンは SN2 で反応します。ほかの 3 つは第三級で、SN1 で反応します。</p>",
      misconception: {
        // EN (option A): This is a tertiary halogenoalkane. It forms a stable tertiary carbocation and its crowded carbon blocks back attack, so it reacts by SN1.
        "0": "これは第三級ハロゲノアルカンです。安定な第三級カルボカチオンができ、混み合った炭素が背面からの攻撃をふさぐので、SN1 で反応します。",
        // EN (option B): The carbon bonded to Cl carries three alkyl groups, so this is tertiary and reacts by SN1.
        "1": "Cl と結合した炭素にはアルキル基が 3 つあるので、これは第三級で、SN1 で反応します。",
        // EN (option C): Changing the halogen does not change the class. This is still tertiary, so SN1.
        "2": "ハロゲンを変えても、種類は変わりません。これもやはり第三級なので、SN1 です。",
      },
    },

    // ── r3-4h-q020 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q020": {
      // EN: <p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with <span class="chem">OH-</span>(aq). What is the rate equation?</p>
      stem: "<p>2-bromo-2-methylpropane <span class=\"chem\">(CH3)3CBr</span> が <span class=\"chem\">OH-</span>(aq) と反応します。速度式はどれですか。</p>",
      options: [
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr][OH<sup>−</sup>]
        "速度 = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr][OH<sup>−</sup>]",
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]
        "速度 = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]",
        // EN: rate = <i>k</i>[OH<sup>−</sup>]
        "速度 = <i>k</i>[OH<sup>−</sup>]",
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sup>2</sup>
        "速度 = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sup>2</sup>",
      ],
      hints: [
        // EN: Is the halogenoalkane primary or tertiary?
        "このハロゲノアルカンは第一級ですか、第三級ですか。",
        // EN: Only species in the rate-determining step appear in the rate equation.
        "速度式に現れるのは、律速段階にある化学種だけです。",
      ],
      // EN: <p>Tertiary → SN1. The slow step is the heterolytic fission of the C–Br bond, which involves only the halogenoalkane. So rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr].</p>
      solution: "<p>第三級 → SN1。遅い段階は C–Br 結合の不均等開裂で、ハロゲノアルカンだけが関わります。したがって、速度 = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr] です。</p>",
      misconception: {
        // EN (option A): That is the SN2 rate equation. A tertiary halogenoalkane reacts by SN1, and OH<sup>−</sup> is not in the slow step.
        "0": "それは SN2 の速度式です。第三級ハロゲノアルカンは SN1 で反応し、OH<sup>−</sup> は遅い段階に入っていません。",
        // EN (option C): The slow step is the breaking of the C–Br bond. OH<sup>−</sup> only takes part in the fast second step.
        "2": "遅い段階は C–Br 結合が切れることです。OH<sup>−</sup> が関わるのは、速い第 2 段階だけです。",
        // EN (option D): Only one molecule of halogenoalkane is in the slow step: SN1 is unimolecular, so the order is 1.
        "3": "遅い段階にあるハロゲノアルカンの分子は 1 個だけです。SN1 は単分子的なので、次数は 1 です。",
      },
    },

    // ── r3-4h-q021 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q021": {
      // EN: <p>What happens in the rate-determining step of an SN1 reaction?</p>
      stem: "<p>SN1 反応の律速段階では、何が起こりますか。</p>",
      options: [
        // EN: The nucleophile bonds to the carbocation.
        "求核剤がカルボカチオンと結合する。",
        // EN: The C–X bond breaks homolytically, forming two radicals.
        "C–X 結合が均等に切れて、2 つのラジカルができる。",
        // EN: The nucleophile and the halogenoalkane collide and react in one step.
        "求核剤とハロゲノアルカンが衝突し、1 段階で反応する。",
        // EN: The C–X bond breaks heterolytically, forming a carbocation and a halide ion.
        "C–X 結合が不均等に切れて、カルボカチオンとハロゲン化物イオンができる。",
      ],
      hints: [
        // EN: SN1 has two steps. Which one is slow?
        "SN1 は 2 段階です。どちらが遅い段階ですか。",
      ],
      // EN: <p>Step 1 (slow): heterolytic fission of C–X: both bonding electrons go to X, giving X<sup>−</sup> and a carbocation. Step 2 (fast): the nucleophile bonds to the carbocation.</p>
      solution: "<p>第 1 段階（遅い）：C–X の不均等開裂。2 つの結合電子はどちらも X へ移り、X<sup>−</sup> とカルボカチオンができます。第 2 段階（速い）：求核剤がカルボカチオンと結合します。</p>",
      misconception: {
        // EN (option A): That is the second step, which is fast.
        "0": "それは第 2 段階で、速い段階です。",
        // EN (option B): Homolytic fission gives radicals (Reactivity 3.3). In SN1 both electrons go to the halogen.
        "1": "均等開裂ではラジカルができます（Reactivity 3.3）。SN1 では、2 つの電子はどちらもハロゲンへ移ります。",
        // EN (option C): That describes SN2, where everything happens in one step.
        "2": "それは SN2 の説明です。SN2 では、すべてが 1 段階で起こります。",
      },
    },

    // ── r3-4h-q022 · multi · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q022": {
      // EN: <p>Which statements describe the SN2 reaction of a primary halogenoalkane with <span class="chem">OH-</span>? Select <strong>all</strong> that apply.</p>
      stem: "<p>第一級ハロゲノアルカンと <span class=\"chem\">OH-</span> の SN2 反応を表している記述はどれですか。当てはまるものを<strong>すべて</strong>選びましょう。</p>",
      options: [
        // EN: It happens in one step.
        "1 段階で起こる。",
        // EN: It is bimolecular.
        "二分子的である。",
        // EN: It goes through a carbocation intermediate.
        "カルボカチオン中間体を経由する。",
        // EN: It gives inversion of configuration at the carbon atom.
        "炭素原子で立体配置の反転が起こる。",
        // EN: Its rate does not depend on [OH<sup>−</sup>].
        "速度は [OH<sup>−</sup>] に依存しない。",
      ],
      hints: [
        // EN: How many species are in the single step?
        "1 つの段階には、いくつの化学種が関わりますか。",
        // EN: From which side does the nucleophile attack?
        "求核剤は、どちら側から攻撃しますか。",
      ],
      // EN: <p>SN2: one step, two species (bimolecular), a transition state, attack from the side opposite the leaving group, so the configuration is inverted. rate = <i>k</i>[RX][OH<sup>−</sup>].</p>
      solution: "<p>SN2：1 段階、2 つの化学種（二分子的）、遷移状態があり、脱離基の反対側から攻撃するので、立体配置が反転します。速度 = <i>k</i>[RX][OH<sup>−</sup>]。</p>",
      misconception: {
        // EN (option C): SN2 goes through a transition state, not an intermediate. A primary carbocation is too unstable to form.
        "2": "SN2 は、中間体ではなく遷移状態を経由します。第一級カルボカチオンは不安定すぎて、できません。",
        // EN (option E): OH<sup>−</sup> is in the only step, so the rate is proportional to [OH<sup>−</sup>]: rate = <i>k</i>[RX][OH<sup>−</sup>].
        "4": "OH<sup>−</sup> は唯一の段階に入っているので、速度は [OH<sup>−</sup>] に比例します：速度 = <i>k</i>[RX][OH<sup>−</sup>]。",
      },
    },

    // ── r3-4h-q023 · order · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q023": {
      // EN: <p>Put these statements about the SN1 reaction of 2-chloro-2-methylpropane with <span class="chem">OH-</span> in order.</p>
      stem: "<p>2-chloro-2-methylpropane と <span class=\"chem\">OH-</span> の SN1 反応について、次の記述を順に並べなさい。</p>",
      options: [
        // EN: The C–Cl bond is polar, with the carbon atom δ+.
        "C–Cl 結合は極性をもち、炭素原子は δ+ である。",
        // EN: The C–Cl bond breaks heterolytically and both electrons go to Cl, forming Cl<sup>−</sup> (slow).
        "C–Cl 結合が不均等に切れ、2 つの電子はどちらも Cl へ移って、Cl<sup>−</sup> ができる（遅い）。",
        // EN: A tertiary carbocation is left: trigonal planar, with the positive charge on the central carbon.
        "第三級カルボカチオンが残る：平面三角形で、正電荷は中心の炭素にある。",
        // EN: A lone pair on the O of OH<sup>−</sup> forms a bond to the carbocation (fast).
        "OH<sup>−</sup> の O の非共有電子対が、カルボカチオンと結合する（速い）。",
        // EN: 2-methylpropan-2-ol is formed.
        "2-methylpropan-2-ol ができる。",
      ],
      hints: [
        // EN: The carbocation must exist before the nucleophile can attack it.
        "求核剤が攻撃する前に、カルボカチオンがなければなりません。",
      ],
      // EN: <p>Polar bond → heterolytic fission (slow, rate-determining) → planar tertiary carbocation → nucleophile attacks (fast) → alcohol.</p>
      solution: "<p>極性結合 → 不均等開裂（遅い、律速段階）→ 平面の第三級カルボカチオン → 求核剤が攻撃（速い）→ アルコール。</p>",
    },

    // ── r3-4h-q024 · short · exam · AHL · Reactivity 3.4.9 · 4 marks
    "r3-4h-q024": {
      // EN: <p>1-bromopropane, <span class="chem">CH3CH2CH2Br</span>, reacts with aqueous sodium hydroxide.</p><p>Describe the mechanism of this reaction. State what your curly arrows, any transition state and the products would show.</p>
      stem: "<p>1-bromopropane <span class=\"chem\">CH3CH2CH2Br</span> が水酸化ナトリウム水溶液と反応します。</p><p>この反応の機構を記述しなさい (describe)。曲がった矢印、遷移状態、生成物が何を示すかを述べなさい。</p>",
      hints: [
        // EN: Is 1-bromopropane primary or tertiary? So how many steps?
        "1-bromopropane は第一級ですか、第三級ですか。では、何段階ですか。",
        // EN: Two curly arrows, then a bracketed transition state.
        "曲がった矢印が 2 本、そのあと角かっこの遷移状態です。",
      ],
      // EN: <p>1-bromopropane is primary, so the mechanism is SN2. Both arrows belong to the same single step. A drawing with the arrow pointing from carbon to the oxygen would reverse the electron flow and lose the mark.</p>
      solution: "<p>1-bromopropane は第一級なので、機構は SN2 です。2 本の矢印は、同じ 1 つの段階に属します。炭素から酸素へ向かう矢印を描くと、電子の流れが逆になり、点を失います。</p>",
      // EN: <p>SN2 (one step). A curly arrow goes from a lone pair on the O of OH<sup>−</sup> to the δ+ carbon bonded to Br, attacking from the side opposite Br. A second curly arrow goes from the C–Br bond to the Br atom. The transition state is drawn in square brackets: HO····C····Br with dashed partial bonds, the other three groups (CH<sub>2</sub>CH<sub>3</sub>, H, H) in one plane, and an overall charge of −1. The products are propan-1-ol, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH, and Br<sup>−</sup>.</p>
      answer: "<p>SN2（1 段階）。曲がった矢印が、OH<sup>−</sup> の O の非共有電子対から、Br と結合した δ+ の炭素へ向かい、Br の反対側から攻撃します。2 本目の曲がった矢印は、C–Br 結合から Br 原子へ向かいます。遷移状態は角かっこで描きます：HO····C····Br で、破線の部分結合があり、ほかの 3 つの基（CH<sub>2</sub>CH<sub>3</sub>、H、H）は同じ平面にあり、全体の電荷は −1 です。生成物は propan-1-ol（CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH）と Br<sup>−</sup> です。</p>",
      markscheme: [
        // EN: Curly arrow from a lone pair (or the negative charge) on the O of OH⁻ to the C bonded to Br.
        "OH⁻ の O の非共有電子対（または負電荷）から、Br と結合した C への曲がった矢印。",
        // EN: Curly arrow from the C–Br bond to Br.
        "C–Br 結合から Br への曲がった矢印。",
        // EN: Transition state in square brackets with partial bonds to both O and Br, and a negative charge.
        "O と Br の両方への部分結合と負電荷を示した、角かっこの遷移状態。",
        // EN: Products: CH₃CH₂CH₂OH and Br⁻.
        "生成物：CH₃CH₂CH₂OH と Br⁻。",
      ],
    },

    // ── r3-4h-q025 · numeric · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q025": {
      // EN: <p>1-iodobutane reacts with <span class="chem">OH-</span>(aq) by an SN2 mechanism. The concentration of 1-iodobutane is doubled and the concentration of <span class="chem">OH-</span> is tripled. By what factor does the rate increase?</p>
      stem: "<p>1-iodobutane が <span class=\"chem\">OH-</span>(aq) と SN2 機構で反応します。1-iodobutane の濃度を 2 倍にし、<span class=\"chem\">OH-</span> の濃度を 3 倍にします。速度は何倍になりますか。</p>",
      hints: [
        // EN: Write the rate equation for SN2.
        "SN2 の速度式を書きましょう。",
        // EN: rate = <i>k</i>[RI][OH<sup>−</sup>], so multiply the two factors.
        "速度 = <i>k</i>[RI][OH<sup>−</sup>] なので、2 つの倍率を掛けます。",
      ],
      // EN: <div class="worked__math">rate = <i>k</i>[RI][OH<sup>−</sup>]</div><div class="worked__math">factor = 2 × 3 = <b>6</b></div>
      solution: "<div class=\"worked__math\">速度 = <i>k</i>[RI][OH<sup>−</sup>]</div><div class=\"worked__math\">倍率 = 2 × 3 = <b>6</b></div>",
    },

    // ── r3-4h-q026 · numeric · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q026": {
      // EN: <p>2-bromo-2-methylbutane, <span class="chem">(CH3)2CBrCH2CH3</span>, reacts with <span class="chem">OH-</span>(aq). The concentration of the halogenoalkane is halved and the concentration of <span class="chem">OH-</span> is doubled. By what factor does the rate change?</p>
      stem: "<p>2-bromo-2-methylbutane <span class=\"chem\">(CH3)2CBrCH2CH3</span> が <span class=\"chem\">OH-</span>(aq) と反応します。ハロゲノアルカンの濃度を半分にし、<span class=\"chem\">OH-</span> の濃度を 2 倍にします。速度は何倍になりますか。</p>",
      hints: [
        // EN: The carbon bonded to Br carries three alkyl groups. Which mechanism?
        "Br と結合した炭素には、アルキル基が 3 つあります。どちらの機構ですか。",
        // EN: SN1: rate = <i>k</i>[RBr]. [OH<sup>−</sup>] does not appear.
        "SN1：速度 = <i>k</i>[RBr]。[OH<sup>−</sup>] は現れません。",
      ],
      // EN: <div class="worked__math">tertiary → SN1 → rate = <i>k</i>[RBr]</div><div class="worked__math">factor = ½ = <b>0.5</b></div><p>Doubling [OH<sup>−</sup>] has no effect. A common slip is to multiply ½ × 2 = 1, which treats the reaction as SN2.</p>
      solution: "<div class=\"worked__math\">第三級 → SN1 → 速度 = <i>k</i>[RBr]</div><div class=\"worked__math\">倍率 = ½ = <b>0.5</b></div><p>[OH<sup>−</sup>] を 2 倍にしても影響はありません。よくある間違いは ½ × 2 = 1 と掛けてしまうことで、これは SN2 として扱っています。</p>",
    },

    // ── r3-4h-q027 · short · exam · AHL · Reactivity 3.4.9 · 3 marks
    "r3-4h-q027": {
      // EN: <p>Explain why 2-bromo-2-methylpropane reacts with hydroxide ions by an SN1 mechanism, while 1-bromobutane reacts by an SN2 mechanism.</p>
      stem: "<p>2-bromo-2-methylpropane が SN1 機構で水酸化物イオンと反応するのに、1-bromobutane が SN2 機構で反応するのはなぜか、説明しなさい (explain)。</p>",
      hints: [
        // EN: Think about the stability of the carbocation each would form.
        "それぞれができるカルボカチオンの安定性を考えましょう。",
        // EN: Think about how easily OH<sup>−</sup> can reach the back of each carbon.
        "OH<sup>−</sup> が、それぞれの炭素の背面にどれだけ近づきやすいかを考えましょう。",
      ],
      // EN: <p>Two factors point the same way: carbocation stability (electronic) and crowding around the carbon (steric). Use both to score full marks.</p>
      solution: "<p>2 つの要因が同じ方向を指しています：カルボカチオンの安定性（電子的な要因）と、炭素まわりの混み合い（立体的な要因）です。満点を取るには、両方を使いましょう。</p>",
      // EN: <p>2-bromo-2-methylpropane is tertiary. Heterolytic fission gives a tertiary carbocation, which is stabilized by the positive inductive effect of three alkyl groups, so it can form in a separate first step (SN1). The three bulky methyl groups also crowd the back of the carbon, so the nucleophile cannot attack from the side opposite Br (steric hindrance), which blocks SN2. 1-bromobutane is primary: a primary carbocation would be too unstable, and the carbon has only small H atoms around it, so OH<sup>−</sup> can attack from the back in one step (SN2).</p>
      answer: "<p>2-bromo-2-methylpropane は第三級です。不均等開裂で第三級カルボカチオンができ、これは 3 つのアルキル基の正の誘起効果で安定化されるので、独立した第 1 段階でできます（SN1）。また、かさ高い 3 つのメチル基が炭素の背面をふさぐので、求核剤は Br の反対側から攻撃できず（立体障害）、SN2 は妨げられます。1-bromobutane は第一級です：第一級カルボカチオンは不安定すぎますし、炭素のまわりには小さな H 原子しかないので、OH<sup>−</sup> は背面から 1 段階で攻撃できます（SN2）。</p>",
      markscheme: [
        // EN: Tertiary carbocation is (relatively) stable because three alkyl groups release electron density / positive inductive effect.
        "3 つのアルキル基が電子密度を放出する / 正の誘起効果により、第三級カルボカチオンは（比較的）安定である。",
        // EN: Alkyl groups around the tertiary carbon block back-side attack / steric hindrance, so SN2 is not possible.
        "第三級炭素のまわりのアルキル基が背面からの攻撃をふさぐ / 立体障害があるので、SN2 は不可能である。",
        // EN: Primary carbocation too unstable to form, and primary carbon is accessible to back-side attack, so SN2.
        "第一級カルボカチオンは不安定すぎてできず、第一級炭素は背面からの攻撃を受けやすいので、SN2 になる。",
      ],
    },

    // ── r3-4h-q028 · mcq · challenge · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q028": {
      // EN: <p>In an SN2 reaction, the nucleophile approaches the carbon atom from the side opposite the leaving group. Which statement describes the product?</p>
      stem: "<p>SN2 反応では、求核剤は脱離基の反対側から炭素原子に近づきます。生成物を表している記述はどれですか。</p>",
      options: [
        // EN: The nucleophile takes the exact place of the leaving group, so the configuration is unchanged.
        "求核剤が脱離基とまったく同じ位置に入るので、立体配置は変わらない。",
        // EN: A racemic mixture forms, because the nucleophile attacks from either side.
        "求核剤がどちらの側からも攻撃するので、ラセミ混合物ができる。",
        // EN: The nucleophile ends up on the opposite side from where the leaving group was, and the other three groups have flipped over: the configuration is inverted.
        "求核剤は、脱離基があったのとは反対側に結合し、ほかの 3 つの基は裏返っている：立体配置が反転する。",
        // EN: The three other groups end up in one plane with the carbon atom.
        "ほかの 3 つの基は、炭素原子とともに 1 つの平面上に並ぶ。",
      ],
      hints: [
        // EN: Picture an umbrella in a strong wind.
        "強い風にあおられた傘を思い浮かべましょう。",
      ],
      // EN: <p>As the new bond forms at the back and the old bond breaks at the front, the three other groups pass through a flat arrangement (in the transition state) and end up pointing the other way. This inversion makes SN2 stereospecific.</p>
      solution: "<p>新しい結合が背面にでき、古い結合が前面で切れるとき、ほかの 3 つの基は（遷移状態で）平面の配置を通り抜け、反対向きになります。この反転のため、SN2 は立体特異的です。</p>",
      misconception: {
        // EN (option A): Attack is from the back, not from the front where the leaving group sits. So the arrangement cannot be retained.
        "0": "攻撃は、脱離基がある前面からではなく、背面から起こります。そのため、配置は保たれません。",
        // EN (option B): Attack from either side happens when there is a planar carbocation, in SN1. SN2 has no carbocation.
        "1": "どちらの側からも攻撃が起こるのは、SN1 で平面のカルボカチオンがあるときです。SN2 にはカルボカチオンがありません。",
        // EN (option D): The three groups are planar only in the transition state. In the product they point the other way, like an umbrella turned inside out.
        "3": "3 つの基が平面上にあるのは、遷移状態のときだけです。生成物では反対向きになり、裏返った傘のようになります。",
      },
    },

    // ── r3-4h-q029 · short · challenge · AHL · Reactivity 3.4.9 · 3 marks
    "r3-4h-q029": {
      // EN: <p>3-bromo-3-methylhexane, <span class="chem">CH3CH2C(CH3)(Br)CH2CH2CH3</span>, has a chiral carbon atom. A sample containing only one enantiomer reacts with <span class="chem">OH-</span>(aq) by an SN1 mechanism.</p><p>Predict whether the alcohol product rotates plane-polarized light. Explain your answer.</p>
      stem: "<p>3-bromo-3-methylhexane <span class=\"chem\">CH3CH2C(CH3)(Br)CH2CH2CH3</span> には、キラル炭素原子があります。片方のエナンチオマーだけを含む試料が、<span class=\"chem\">OH-</span>(aq) と SN1 機構で反応します。</p><p>生成物のアルコールが平面偏光を回転させるかどうかを予測しなさい (predict)。答えを説明しなさい (explain)。</p>",
      hints: [
        // EN: What is the shape of the carbocation?
        "カルボカチオンの形は何ですか。",
        // EN: Racemic mixtures were met in Structure 3.2.
        "ラセミ混合物は Structure 3.2 で学びました。",
      ],
      // EN: <p>Compare SN2: back-side attack in one step gives only one, inverted, enantiomer. In SN1 the planar intermediate loses the memory of the original arrangement.</p>
      solution: "<p>SN2 と比べましょう：背面からの 1 段階の攻撃では、反転した 1 種類のエナンチオマーだけができます。SN1 では、平面の中間体が、もとの配置の記憶を失います。</p>",
      // EN: <p>The product does not rotate plane-polarized light. In SN1 the C–Br bond breaks first, giving a carbocation that is trigonal planar. OH<sup>−</sup> can attack either face of the planar carbocation with equal probability, so the two enantiomers of the alcohol form in equal amounts: a racemic mixture, which is optically inactive.</p>
      answer: "<p>生成物は平面偏光を回転させません。SN1 では、まず C–Br 結合が切れて、平面三角形のカルボカチオンができます。OH<sup>−</sup> は、平面のカルボカチオンのどちらの面も同じ確率で攻撃できるので、アルコールの 2 つのエナンチオマーが等量できます：ラセミ混合物で、光学的に不活性です。</p>",
      markscheme: [
        // EN: Carbocation intermediate is (trigonal) planar.
        "カルボカチオン中間体は（平面三角形の）平面である。",
        // EN: Nucleophile attacks from either side / both faces with equal probability.
        "求核剤は、どちら側からも / 両方の面から、同じ確率で攻撃する。",
        // EN: Racemic mixture forms, so no (net) rotation of plane-polarized light / optically inactive.
        "ラセミ混合物ができるので、平面偏光は（全体として）回転しない / 光学的に不活性である。",
      ],
    },

    // ── r3-4h-q030 · mcq · challenge · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q030": {
      // EN: <p>Two energy profiles are sketched for substitution reactions. Profile P has one maximum. Profile Q has two maxima with a dip between them, and the first maximum is higher. Which row is correct?</p>
      stem: "<p>置換反応のエネルギープロファイルが 2 つ描かれています。プロファイル P には極大が 1 つあります。プロファイル Q には極大が 2 つあり、その間にくぼみがあって、第 1 の極大のほうが高くなっています。正しい行はどれですか。</p>",
      options: [
        // EN: P: SN1, tertiary; Q: SN2, primary, with the transition state in the dip
        "P：SN1、第三級。Q：SN2、第一級。遷移状態がくぼみにある",
        // EN: P: SN2, tertiary; Q: SN1, primary, with the carbocation in the dip
        "P：SN2、第三級。Q：SN1、第一級。カルボカチオンがくぼみにある",
        // EN: P: SN1, primary; Q: SN2, tertiary, with the carbocation at the higher maximum
        "P：SN1、第一級。Q：SN2、第三級。カルボカチオンが高いほうの極大にある",
        // EN: P: SN2, primary; Q: SN1, tertiary, with the carbocation in the dip
        "P：SN2、第一級。Q：SN1、第三級。カルボカチオンがくぼみにある",
      ],
      hints: [
        // EN: Each step has its own maximum.
        "それぞれの段階に、その段階の極大があります。",
        // EN: Intermediates sit in dips; transition states sit at maxima.
        "中間体はくぼみにあり、遷移状態は極大にあります。",
      ],
      // EN: <p>SN2 is one step: one maximum (the transition state). SN1 is two steps: two maxima with the carbocation intermediate in the dip. The first maximum is higher because step 1 is the slow, rate-determining step.</p>
      solution: "<p>SN2 は 1 段階なので、極大は 1 つ（遷移状態）です。SN1 は 2 段階なので、極大が 2 つあり、カルボカチオン中間体がくぼみにあります。第 1 段階は遅い律速段階なので、第 1 の極大のほうが高くなります。</p>",
      misconception: {
        // EN (option A): SN1 has two steps, so two maxima. A transition state is always at a maximum, never in a dip.
        "0": "SN1 は 2 段階なので、極大が 2 つです。遷移状態はいつも極大にあり、くぼみにはありません。",
        // EN (option B): The mechanisms match the profiles, but the halogenoalkane classes are swapped: SN2 is for primary, SN1 for tertiary.
        "1": "機構とプロファイルは合っていますが、ハロゲノアルカンの種類が入れ替わっています：SN2 は第一級、SN1 は第三級です。",
        // EN (option C): An intermediate sits in a dip; transition states sit at maxima. And SN2 is the one-step route.
        "2": "中間体はくぼみにあり、遷移状態は極大にあります。また、SN2 が 1 段階の経路です。",
      },
    },

    // ── r3-4h-q031 · mcq · foundation · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q031": {
      // EN: <p>Which halogenoalkane reacts fastest with aqueous hydroxide ions under the same conditions?</p>
      stem: "<p>同じ条件で、水酸化物イオンの水溶液と最も速く反応するハロゲノアルカンはどれですか。</p>",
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
        "機構の中で、C–X 結合が切れます。",
        // EN: Which C–X bond is the weakest?
        "どの C–X 結合が最も弱いですか。",
      ],
      // EN: <p>The C–I bond is the weakest of the four, so it breaks most easily and 1-iodobutane reacts fastest.</p>
      solution: "<p>4 つのうち、C–I 結合が最も弱いので、最も切れやすく、1-iodobutane が最も速く反応します。</p>",
      misconception: {
        // EN (option A): The C–Cl bond is stronger than C–Br and C–I, so it breaks more slowly.
        "0": "C–Cl 結合は C–Br や C–I より強いので、切れるのが遅くなります。",
        // EN (option B): C–F is the most polar bond, but it is also by far the strongest. Fluoroalkanes hardly react.
        "1": "C–F は最も極性が大きい結合ですが、ほかよりはるかに強い結合でもあります。フルオロアルカンはほとんど反応しません。",
        // EN (option C): C–Br is weaker than C–Cl, but C–I is weaker still.
        "2": "C–Br は C–Cl より弱いですが、C–I はさらに弱いです。",
      },
    },

    // ── r3-4h-q032 · order · exam · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q032": {
      // EN: <p>Put these compounds in order of their rate of hydrolysis by water, <strong>fastest first</strong>.</p>
      stem: "<p>次の化合物を、水による加水分解の速さが<strong>最も速いものから</strong>順に並べなさい。</p>",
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
        "速さは、C–X 結合がどれだけ切れやすいかで決まります。",
        // EN: Bond strength increases up group 17.
        "結合の強さは、17 族を上に行くほど大きくなります。",
      ],
      // EN: <p>C–I &lt; C–Br &lt; C–Cl &lt; C–F in bond enthalpy, so the rate order is the reverse: iodo &gt; bromo &gt; chloro &gt; fluoro.</p>
      solution: "<p>結合エンタルピーは C–I &lt; C–Br &lt; C–Cl &lt; C–F の順なので、速さの順はその逆です：ヨード &gt; ブロモ &gt; クロロ &gt; フルオロ。</p>",
    },

    // ── r3-4h-q033 · short · exam · AHL · Reactivity 3.4.10 · 2 marks
    "r3-4h-q033": {
      // EN: <p>1-iodobutane reacts faster than 1-chlorobutane with aqueous sodium hydroxide. Explain this, using the data.</p><div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>
      stem: "<p>1-iodobutane は、水酸化ナトリウム水溶液と 1-chlorobutane より速く反応します。データを使って、これを説明しなさい (explain)。</p><div class=\"table-scroll\" tabindex=\"0\"><table class=\"data\"><caption>平均結合エンタルピー（与えられた値）</caption><thead><tr><th scope=\"col\">結合</th><th scope=\"col\">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\">C–F</th><td>492</td></tr><tr><th scope=\"row\">C–Cl</th><td>324</td></tr><tr><th scope=\"row\">C–Br</th><td>285</td></tr><tr><th scope=\"row\">C–I</th><td>228</td></tr></tbody></table></div>",
      hints: [
        // EN: Compare the two bond enthalpies.
        "2 つの結合エンタルピーを比べましょう。",
        // EN: Link bond strength to activation energy.
        "結合の強さを、活性化エネルギーに結びつけましょう。",
      ],
      // EN: <p>Quote the data and finish the chain: weaker bond → lower activation energy → faster reaction.</p>
      solution: "<p>データを引用し、つながりを最後まで書きましょう：結合が弱い → 活性化エネルギーが低い → 反応が速い。</p>",
      // EN: <p>The C–I bond (228 kJ mol<sup>−1</sup>) is weaker than the C–Cl bond (324 kJ mol<sup>−1</sup>). The C–X bond breaks in the (rate-determining) step, so less energy is needed to break C–I: the activation energy is lower and the reaction is faster.</p>
      answer: "<p>C–I 結合（228 kJ mol<sup>−1</sup>）は、C–Cl 結合（324 kJ mol<sup>−1</sup>）より弱いです。C–X 結合は（律速）段階で切れるので、C–I を切るのに必要なエネルギーは小さくなります：活性化エネルギーが低くなり、反応が速くなります。</p>",
      markscheme: [
        // EN: C–I bond weaker / lower bond enthalpy than C–Cl (228 vs 324 kJ mol⁻¹).
        "C–I 結合は C–Cl より弱い / 結合エンタルピーが小さい（228 対 324 kJ mol⁻¹）。",
        // EN: Less energy needed to break the bond / lower activation energy, so faster rate.
        "結合を切るのに必要なエネルギーが小さい / 活性化エネルギーが低いので、速度が大きい。",
      ],
    },

    // ── r3-4h-q034 · mcq · challenge · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q034": {
      // EN: <p>A student says: “Fluorine is the most electronegative halogen, so the carbon in a C–F bond is the most δ+. Fluoroalkanes must therefore be attacked fastest by nucleophiles.” Which statement best evaluates this claim?</p><div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>
      stem: "<p>ある生徒が言いました：「フッ素は最も電気陰性度の大きいハロゲンなので、C–F 結合の炭素は最も δ+ になる。したがって、フルオロアルカンは求核剤に最も速く攻撃されるはずだ。」この主張を最もよく評価している (evaluate) 記述はどれですか。</p><div class=\"table-scroll\" tabindex=\"0\"><table class=\"data\"><caption>平均結合エンタルピー（与えられた値）</caption><thead><tr><th scope=\"col\">結合</th><th scope=\"col\">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\">C–F</th><td>492</td></tr><tr><th scope=\"row\">C–Cl</th><td>324</td></tr><tr><th scope=\"row\">C–Br</th><td>285</td></tr><tr><th scope=\"row\">C–I</th><td>228</td></tr></tbody></table></div>",
      options: [
        // EN: The claim is correct: polarity decides the rate, so fluoroalkanes react fastest.
        "主張は正しい：極性が速さを決めるので、フルオロアルカンが最も速く反応する。",
        // EN: The claim is wrong because C–F is the least polar C–X bond.
        "C–F は C–X 結合のうち最も極性が小さいので、主張は誤りである。",
        // EN: The polarity argument is reasonable, but bond strength matters more: C–F is much the strongest bond, so fluoroalkanes react slowest.
        "極性による議論はもっともだが、結合の強さのほうが重要である：C–F は断然最も強い結合なので、フルオロアルカンは最も遅く反応する。",
        // EN: The claim is wrong because fluoride ions cannot exist in water.
        "フッ化物イオンは水中に存在できないので、主張は誤りである。",
      ],
      hints: [
        // EN: Which order do the experiments give?
        "実験では、どの順序になりますか。",
        // EN: Which factor matches the bond enthalpy data?
        "結合エンタルピーのデータと合うのは、どの要因ですか。",
      ],
      // EN: <p>Polarity favours fluoroalkanes, but the C–X bond must break in the mechanism. The C–F bond (492 kJ mol<sup>−1</sup>) is far stronger than C–I (228 kJ mol<sup>−1</sup>). Bond strength wins, so the rate order is R–I &gt; R–Br &gt; R–Cl &gt; R–F.</p>
      solution: "<p>極性はフルオロアルカンに有利ですが、機構の中で C–X 結合が切れなければなりません。C–F 結合（492 kJ mol<sup>−1</sup>）は、C–I（228 kJ mol<sup>−1</sup>）よりはるかに強いです。結合の強さのほうが勝つので、速さの順は R–I &gt; R–Br &gt; R–Cl &gt; R–F です。</p>",
      misconception: {
        // EN (option A): Experiments show the opposite order (iodo fastest). Polarity alone does not explain the data.
        "0": "実験では逆の順序になります（ヨードが最も速い）。極性だけでは、データを説明できません。",
        // EN (option B): C–F is the <em>most</em> polar C–X bond. The student is right about polarity.
        "1": "C–F は C–X 結合のうち<em>最も</em>極性が大きい結合です。極性については、この生徒の言うとおりです。",
        // EN (option D): Fluoride ions are stable in water. The problem is that the C–F bond is hard to break.
        "3": "フッ化物イオンは水中で安定です。問題は、C–F 結合が切れにくいことです。",
      },
    },

    // ── r3-4h-q035 · mcq · exam · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q035": {
      // EN: <p>Equal amounts of 1-chlorobutane, 1-bromobutane and 1-iodobutane are warmed in separate tubes with aqueous silver nitrate in ethanol. Which observation is expected?</p>
      stem: "<p>1-chlorobutane、1-bromobutane、1-iodobutane を同じ量ずつ、別々の試験管で、エタノールに溶かした硝酸銀水溶液とともに温めます。予想される観察結果はどれですか。</p>",
      options: [
        // EN: A yellow precipitate appears first, in the tube with 1-iodobutane.
        "黄色の沈殿が、1-iodobutane の試験管で最初に現れる。",
        // EN: A white precipitate appears first, in the tube with 1-chlorobutane.
        "白色の沈殿が、1-chlorobutane の試験管で最初に現れる。",
        // EN: All three precipitates appear at the same time, since all three are primary.
        "3 つとも第一級なので、3 つの沈殿が同時に現れる。",
        // EN: A cream precipitate appears first, in the tube with 1-bromobutane.
        "クリーム色の沈殿が、1-bromobutane の試験管で最初に現れる。",
      ],
      hints: [
        // EN: The precipitate appears when the halide ion is released.
        "沈殿は、ハロゲン化物イオンが放出されたときに現れます。",
        // EN: Which C–X bond breaks fastest?
        "どの C–X 結合が最も速く切れますか。",
      ],
      // EN: <p>The halide ion released forms a silver halide precipitate. C–I breaks fastest, so yellow AgI appears first, then cream AgBr, then white AgCl.</p>
      solution: "<p>放出されたハロゲン化物イオンが、ハロゲン化銀の沈殿をつくります。C–I が最も速く切れるので、黄色の AgI が最初に現れ、次にクリーム色の AgBr、最後に白色の AgCl が現れます。</p>",
      misconception: {
        // EN (option B): AgCl is white, but 1-chlorobutane has the strongest C–X bond of the three, so it releases its halide ion last.
        "1": "AgCl は白色ですが、1-chlorobutane は 3 つの中で C–X 結合が最も強いので、ハロゲン化物イオンを放出するのは最後です。",
        // EN (option C): The mechanism is the same, but the leaving group is different. The C–X bond strength changes the rate.
        "2": "機構は同じですが、脱離基が違います。C–X 結合の強さが、速さを変えます。",
        // EN (option D): C–Br is weaker than C–Cl but stronger than C–I, so the bromo compound is in the middle.
        "3": "C–Br は C–Cl より弱く、C–I より強いので、ブロモ化合物は真ん中です。",
      },
    },

    // ── r3-4h-q036 · mcq · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q036": {
      // EN: <p>In the first step of the reaction between ethene and hydrogen bromide, where does the first curly arrow start and end?</p>
      stem: "<p>ethene と臭化水素の反応の第 1 段階で、最初の曲がった矢印は、どこから始まり、どこで終わりますか。</p>",
      options: [
        // EN: From the H atom of HBr to the C=C double bond
        "HBr の H 原子から C=C 二重結合へ",
        // EN: From the Br atom of HBr to a carbon atom
        "HBr の Br 原子から炭素原子へ",
        // EN: From the C=C double bond to the H atom of HBr
        "C=C 二重結合から HBr の H 原子へ",
        // EN: From the C=C double bond to the Br atom of HBr
        "C=C 二重結合から HBr の Br 原子へ",
      ],
      hints: [
        // EN: Arrows start where electrons are.
        "矢印は、電子があるところから始まります。",
        // EN: Which end of HBr is δ+?
        "HBr のどちらの端が δ+ ですか。",
      ],
      // EN: <p>The π electrons of C=C attack the δ+ H atom. At the same time a second arrow moves the H–Br bond pair onto Br.</p>
      solution: "<p>C=C の π 電子が、δ+ の H 原子を攻撃します。同時に、2 本目の矢印が H–Br の電子対を Br へ移します。</p>",
      misconception: {
        // EN (option A): This reverses the electron flow. The electrons are in the C=C π bond, and they move towards the electrophile.
        "0": "これは電子の流れが逆です。電子は C=C の π 結合にあり、求電子剤のほうへ動きます。",
        // EN (option B): Br<sup>−</sup> only attacks in the second step, after the carbocation has formed.
        "1": "Br<sup>−</sup> が攻撃するのは、カルボカチオンができたあとの第 2 段階だけです。",
        // EN (option D): The π electrons attack the δ+ end of H–Br, which is H, not Br.
        "3": "π 電子が攻撃するのは H–Br の δ+ の端で、それは Br ではなく H です。",
      },
    },

    // ── r3-4h-q037 · mcq · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q037": {
      // EN: <p>The Br–Br bond is non-polar. Why can bromine act as an electrophile towards ethene?</p>
      stem: "<p>Br–Br 結合は無極性です。それなのに、臭素が ethene に対して求電子剤としてはたらけるのはなぜですか。</p>",
      options: [
        // EN: Bromine molecules are permanently polar.
        "臭素分子は、もともと極性をもっている。",
        // EN: The π electrons of the C=C bond repel the electrons in Br–Br, inducing a dipole; the nearer Br becomes δ+.
        "C=C 結合の π 電子が Br–Br の電子を反発し、双極子を誘起する。近いほうの Br が δ+ になる。",
        // EN: Bromine molecules split into Br<sup>+</sup> and Br<sup>−</sup> ions in the bottle before they reach the alkene.
        "臭素分子は、アルケンに届く前に、びんの中で Br<sup>+</sup> と Br<sup>−</sup> のイオンに分かれる。",
        // EN: Ethene is electron-poor, so it attracts the electrons of bromine.
        "Ethene は電子が不足しているので、臭素の電子を引きつける。",
      ],
      hints: [
        // EN: What does a region of high electron density do to nearby electrons?
        "電子密度が高い領域は、近くの電子に何をしますか。",
      ],
      // EN: <p>As Br<sub>2</sub> approaches the electron-rich C=C bond, its electrons are pushed away. This induces a temporary dipole: Br<sup>δ+</sup>–Br<sup>δ−</sup>. The δ+ end acts as the electrophile.</p>
      solution: "<p>Br<sub>2</sub> が電子の豊富な C=C 結合に近づくと、その電子が押しのけられます。これが一時的な双極子 Br<sup>δ+</sup>–Br<sup>δ−</sup> を誘起します。δ+ の端が求電子剤としてはたらきます。</p>",
      misconception: {
        // EN (option A): Two identical atoms share the electrons equally, so Br<sub>2</sub> has no permanent dipole.
        "0": "同じ原子 2 つは電子を等しく共有するので、Br<sub>2</sub> に永久双極子はありません。",
        // EN (option C): The bond only breaks during the reaction, as the π electrons attack. Br<sub>2</sub> is not ionized on its own.
        "2": "結合が切れるのは反応の間だけで、π 電子が攻撃するときです。Br<sub>2</sub> が単独でイオンになることはありません。",
        // EN (option D): The C=C bond is a region of high electron density. That is why the alkene is attacked by electrophiles.
        "3": "C=C 結合は電子密度が高い領域です。だからアルケンは求電子剤に攻撃されます。",
      },
    },

    // ── r3-4h-q038 · multi · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q038": {
      // EN: <p>Which species act as <strong>electrophiles</strong> in electrophilic addition mechanisms? Select <strong>all</strong> that apply.</p>
      stem: "<p>求電子付加反応の機構で、<strong>求電子剤</strong>としてはたらく化学種はどれですか。当てはまるものを<strong>すべて</strong>選びましょう。</p>",
      options: [
        // EN: <span class="chem">H<sup>+</sup><span></span></span> from an acid catalyst
        "酸触媒の <span class=\"chem\">H<sup>+</sup><span></span></span>",
        // EN: the δ+ H of <span class="chem">HBr<span></span></span>
        "<span class=\"chem\">HBr<span></span></span> の δ+ の H",
        // EN: <span class="chem">Br<sup>−</sup><span></span></span> formed in the first step
        "第 1 段階でできる <span class=\"chem\">Br<sup>−</sup><span></span></span>",
        // EN: <span class="chem">H<sub>2</sub>O<span></span></span> in the second step of hydration
        "水の付加の第 2 段階の <span class=\"chem\">H<sub>2</sub>O<span></span></span>",
        // EN: the δ+ Br of a polarized <span class="chem">Br<sub>2</sub><span></span></span> molecule
        "分極した <span class=\"chem\">Br<sub>2</sub><span></span></span> 分子の δ+ の Br",
      ],
      hints: [
        // EN: An electrophile accepts a pair of electrons from the C=C bond.
        "求電子剤は、C=C 結合から電子対を受け取ります。",
      ],
      // EN: <p>Electrophiles accept the π electrons: H<sup>+</sup>, the δ+ H of HBr and the δ+ Br of Br<sub>2</sub>. Br<sup>−</sup> and H<sub>2</sub>O are the nucleophiles of step 2.</p>
      solution: "<p>求電子剤は π 電子を受け取ります：H<sup>+</sup>、HBr の δ+ の H、Br<sub>2</sub> の δ+ の Br です。Br<sup>−</sup> と H<sub>2</sub>O は、第 2 段階の求核剤です。</p>",
      misconception: {
        // EN (option C): <span class="chem">Br<sup>−</sup><span></span></span> donates a lone pair to the carbocation. It is a nucleophile.
        "2": "<span class=\"chem\">Br<sup>−</sup><span></span></span> はカルボカチオンに非共有電子対を与えます。求核剤です。",
        // EN (option D): In the second step water uses a lone pair on O to bond to C<sup>+</sup>. It is a nucleophile there.
        "3": "第 2 段階では、水は O の非共有電子対を使って C<sup>+</sup> と結合します。そこでは求核剤です。",
      },
    },

    // ── r3-4h-q039 · order · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q039": {
      // EN: <p>Put the steps of the acid-catalysed addition of water to ethene in order.</p>
      stem: "<p>ethene への水の酸触媒による付加の段階を、順に並べなさい。</p>",
      options: [
        // EN: The π electrons of C=C attack H<sup>+</sup>, forming a carbocation.
        "C=C の π 電子が H<sup>+</sup> を攻撃し、カルボカチオンができる。",
        // EN: A lone pair on the O of a water molecule forms a bond to C<sup>+</sup>.
        "水分子の O の非共有電子対が、C<sup>+</sup> と結合する。",
        // EN: The oxygen now has three bonds and a positive charge.
        "酸素は、結合が 3 本になり、正電荷をもつ。",
        // EN: An O–H bond pair moves onto O and H<sup>+</sup> is released.
        "O–H 結合の電子対が O へ移り、H<sup>+</sup> が放出される。",
        // EN: Ethanol has formed and the catalyst is regenerated.
        "Ethanol ができ、触媒が再生される。",
      ],
      hints: [
        // EN: The electrophile comes first, then the nucleophile.
        "求電子剤が先で、求核剤があとです。",
        // EN: The catalyst is given back at the end.
        "触媒は最後に戻されます。",
      ],
      // EN: <p>H<sup>+</sup> adds first (carbocation), water adds next (protonated alcohol, CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>), and losing H<sup>+</sup> gives ethanol and regenerates the catalyst.</p>
      solution: "<p>最初に H<sup>+</sup> が付加し（カルボカチオン）、次に水が付加し（プロトン化されたアルコール CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>）、H<sup>+</sup> を失うと ethanol ができて、触媒が再生されます。</p>",
    },

    // ── r3-4h-q040 · short · exam · AHL · Reactivity 3.4.11 · 4 marks
    "r3-4h-q040": {
      // EN: <p>Describe the mechanism of the reaction between ethene and bromine. Include what the curly arrows, the intermediate and the product would show.</p>
      stem: "<p>ethene と臭素の反応の機構を記述しなさい (describe)。曲がった矢印、中間体、生成物が何を示すかを含めなさい。</p>",
      hints: [
        // EN: Bromine has no permanent dipole. What does the alkene do to it?
        "臭素には永久双極子がありません。アルケンは臭素に何をしますか。",
        // EN: Two steps; the carbocation is in between.
        "2 段階で、その間にカルボカチオンがあります。",
      ],
      // EN: <p>The carbocation intermediate is the expected mechanism at this level. A cyclic bromonium ion is not required.</p>
      solution: "<p>このレベルで期待される機構は、カルボカチオン中間体です。環状のブロモニウムイオンは必須ではありません。</p>",
      // EN: <p>As Br<sub>2</sub> approaches the C=C bond, a dipole is induced (Br<sup>δ+</sup>–Br<sup>δ−</sup>). A curly arrow goes from the C=C bond to the δ+ Br, and a second arrow goes from the Br–Br bond to the δ− Br. This gives a carbocation, CH<sub>2</sub>BrCH<sub>2</sub><sup>+</sup>, and a bromide ion. A curly arrow from a lone pair on Br<sup>−</sup> to C<sup>+</sup> forms the product, 1,2-dibromoethane, CH<sub>2</sub>BrCH<sub>2</sub>Br.</p>
      answer: "<p>Br<sub>2</sub> が C=C 結合に近づくと、双極子が誘起されます（Br<sup>δ+</sup>–Br<sup>δ−</sup>）。曲がった矢印が C=C 結合から δ+ の Br へ向かい、2 本目の矢印が Br–Br 結合から δ− の Br へ向かいます。これで、カルボカチオン CH<sub>2</sub>BrCH<sub>2</sub><sup>+</sup> と臭化物イオンができます。Br<sup>−</sup> の非共有電子対から C<sup>+</sup> へ向かう曲がった矢印が、生成物の 1,2-dibromoethane（CH<sub>2</sub>BrCH<sub>2</sub>Br）をつくります。</p>",
      markscheme: [
        // EN: Induced dipole in Br₂ / δ+ and δ− shown; curly arrow from C=C bond to the δ+ Br.
        "Br₂ の誘起双極子 / δ+ と δ− が示されている。C=C 結合から δ+ の Br への曲がった矢印。",
        // EN: Curly arrow from the Br–Br bond to the other Br.
        "Br–Br 結合からもう一方の Br への曲がった矢印。",
        // EN: Carbocation intermediate CH₂BrCH₂⁺ (+ on the correct carbon) and Br⁻.
        "カルボカチオン中間体 CH₂BrCH₂⁺（+ が正しい炭素にある）と Br⁻。",
        // EN: Curly arrow from a lone pair on Br⁻ to C⁺, giving CH₂BrCH₂Br.
        "Br⁻ の非共有電子対から C⁺ への曲がった矢印。CH₂BrCH₂Br ができる。",
      ],
    },

    // ── r3-4h-q041 · mcq · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q041": {
      // EN: <p>Ethene reacts with steam in the presence of an acid catalyst. What is the role of <span class="chem">H+</span> in the mechanism?</p>
      stem: "<p>Ethene が、酸触媒の存在下で水蒸気と反応します。この機構で、<span class=\"chem\">H+</span> の役割は何ですか。</p>",
      options: [
        // EN: It is the electrophile in the first step and is regenerated in the last step, so it acts as a catalyst.
        "第 1 段階で求電子剤としてはたらき、最後の段階で再生されるので、触媒としてはたらく。",
        // EN: It is the nucleophile that attacks the carbocation.
        "カルボカチオンを攻撃する求核剤である。",
        // EN: It is used up, so it is a reactant, not a catalyst.
        "消費されるので、触媒ではなく反応物である。",
        // EN: It removes a hydride ion from ethene to start the reaction.
        "ethene からヒドリドイオンを引き抜いて、反応を始める。",
      ],
      hints: [
        // EN: Follow H<sup>+</sup> through every step.
        "H<sup>+</sup> を、すべての段階で追いかけましょう。",
      ],
      // EN: <p>Step 1: C=C attacks H<sup>+</sup> (electrophile). Step 2: water attacks C<sup>+</sup>. Step 3: the protonated alcohol loses H<sup>+</sup>. One H<sup>+</sup> in, one H<sup>+</sup> out: a catalyst.</p>
      solution: "<p>第 1 段階：C=C が H<sup>+</sup>（求電子剤）を攻撃する。第 2 段階：水が C<sup>+</sup> を攻撃する。第 3 段階：プロトン化されたアルコールが H<sup>+</sup> を失う。H<sup>+</sup> が入り、H<sup>+</sup> が出る：触媒です。</p>",
      misconception: {
        // EN (option B): <span class="chem">H<sup>+</sup><span></span></span> has no electron pair to give. Water is the nucleophile.
        "1": "<span class=\"chem\">H<sup>+</sup><span></span></span> には、与える電子対がありません。求核剤は水です。",
        // EN (option C): H<sup>+</sup> is released again when the protonated alcohol loses a proton.
        "2": "プロトン化されたアルコールがプロトンを失うとき、H<sup>+</sup> はふたたび放出されます。",
        // EN (option D): Nothing is removed from ethene. The π electrons attack H<sup>+</sup>.
        "3": "Ethene から引き抜かれるものはありません。π 電子が H<sup>+</sup> を攻撃します。",
      },
    },

    // ── r3-4h-q042 · numeric · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q042": {
      // EN: <p>How many curly arrows are needed to show the complete mechanism of the reaction between ethene and hydrogen bromide?</p>
      stem: "<p>ethene と臭化水素の反応の機構を完全に示すには、曲がった矢印が何本必要ですか。</p>",
      hints: [
        // EN: Step 1 has two arrows: one makes a bond, one breaks a bond.
        "第 1 段階には矢印が 2 本あります：1 本は結合をつくり、1 本は結合を切ります。",
        // EN: Step 2 has one arrow.
        "第 2 段階には矢印が 1 本あります。",
      ],
      // EN: <ul><li>Arrow 1: C=C bond → H.</li><li>Arrow 2: H–Br bond → Br.</li><li>Arrow 3: lone pair on Br<sup>−</sup> → C<sup>+</sup>.</li></ul><p>Total: <strong>3</strong>.</p>
      solution: "<ul><li>矢印 1：C=C 結合 → H。</li><li>矢印 2：H–Br 結合 → Br。</li><li>矢印 3：Br<sup>−</sup> の非共有電子対 → C<sup>+</sup>。</li></ul><p>合計：<strong>3</strong>。</p>",
      // EN: arrows
      unit: "本",
    },

    // ── r3-4h-q043 · order · foundation · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q043": {
      // EN: <p>Put these carbocations in order of stability, <strong>least stable first</strong>.</p>
      stem: "<p>次のカルボカチオンを、安定性が<strong>最も低いものから</strong>順に並べなさい。</p>",
      options: [
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup><span></span></span> (positive charge on the end carbon)
        "<span class=\"chem\">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup><span></span></span>（正電荷が末端の炭素にある）",
        // EN: <span class="chem">CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub><span></span></span> (positive charge on the middle carbon)
        "<span class=\"chem\">CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub><span></span></span>（正電荷が中央の炭素にある）",
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup><span></span></span>
        "<span class=\"chem\">(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup><span></span></span>",
      ],
      hints: [
        // EN: Count the alkyl groups on the positive carbon.
        "正電荷をもつ炭素のアルキル基を数えましょう。",
        // EN: More alkyl groups, more stable.
        "アルキル基が多いほど安定です。",
      ],
      // EN: <p>Primary (1 alkyl group) &lt; secondary (2) &lt; tertiary (3). Alkyl groups push electron density towards C<sup>+</sup> and spread the charge.</p>
      solution: "<p>第一級（アルキル基 1 つ）&lt; 第二級（2 つ）&lt; 第三級（3 つ）。アルキル基は、C<sup>+</sup> のほうへ電子密度を押し出し、電荷を分散させます。</p>",
    },

    // ── r3-4h-q044 · mcq · foundation · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q044": {
      // EN: <p>What is the major product when propene reacts with hydrogen bromide?</p>
      stem: "<p>プロペンが臭化水素と反応するときの主生成物は何ですか。</p>",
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
        "H が CH<sub>2</sub> の端に付加すると、どのカルボカチオンができますか。",
      ],
      // EN: <p>H adds to the CH<sub>2</sub> carbon, giving the secondary carbocation CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>. Br<sup>−</sup> bonds to it, giving 2-bromopropane, CH<sub>3</sub>CHBrCH<sub>3</sub>.</p>
      solution: "<p>H が CH<sub>2</sub> の炭素に付加し、第二級カルボカチオン CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub> ができます。Br<sup>−</sup> がそれに結合して、2-bromopropane（CH<sub>3</sub>CHBrCH<sub>3</sub>）ができます。</p>",
      misconception: {
        // EN (option A): 1-bromopropane forms through the primary carbocation, which is less stable. It is only the minor product.
        "0": "1-bromopropane は、より不安定な第一級カルボカチオンを経てできます。副生成物にすぎません。",
        // EN (option C): Two Br atoms add when the reagent is Br<sub>2</sub>. HBr adds one H and one Br.
        "2": "Br 原子が 2 つ付加するのは、試薬が Br<sub>2</sub> のときです。HBr は、H を 1 つと Br を 1 つ付加します。",
        // EN (option D): An alcohol forms with water and an acid catalyst, not with HBr.
        "3": "アルコールができるのは、水と酸触媒のときで、HBr のときではありません。",
      },
    },

    // ── r3-4h-q045 · mcq · exam · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q045": {
      // EN: <p>Why is a tertiary carbocation more stable than a primary carbocation?</p>
      stem: "<p>第三級カルボカチオンが、第一級カルボカチオンより安定なのはなぜですか。</p>",
      options: [
        // EN: Its three alkyl groups withdraw electron density from the positive carbon.
        "3 つのアルキル基が、正電荷をもつ炭素から電子密度を引きつけるから。",
        // EN: Its three alkyl groups release electron density towards the positive carbon, spreading the charge.
        "3 つのアルキル基が、正電荷をもつ炭素のほうへ電子密度を放出して、電荷を分散させるから。",
        // EN: It has more hydrogen atoms on the positive carbon to share the charge.
        "正電荷をもつ炭素に、電荷を分け合う水素原子が多くあるから。",
        // EN: It has a larger positive charge, so it attracts nucleophiles more strongly.
        "正電荷がより大きく、求核剤をより強く引きつけるから。",
      ],
      hints: [
        // EN: Think about the inductive effect of alkyl groups.
        "アルキル基の誘起効果を考えましょう。",
      ],
      // EN: <p>Alkyl groups push electron density along their σ bonds towards C<sup>+</sup> (positive inductive effect). Three alkyl groups spread the positive charge more than one, so the tertiary carbocation is more stable.</p>
      solution: "<p>アルキル基は、σ 結合に沿って電子密度を C<sup>+</sup> のほうへ押し出します（正の誘起効果）。アルキル基が 3 つあるほうが 1 つの場合より正電荷をよく分散させるので、第三級カルボカチオンのほうが安定です。</p>",
      misconception: {
        // EN (option A): The direction is reversed. Alkyl groups are electron-releasing (positive inductive effect).
        "0": "向きが逆です。アルキル基は電子を放出します（正の誘起効果）。",
        // EN (option C): A tertiary carbocation has no H atoms on the positive carbon. It is the alkyl groups that stabilize it.
        "2": "第三級カルボカチオンの正電荷をもつ炭素には、H 原子がありません。安定にしているのはアルキル基です。",
        // EN (option D): Every carbocation here carries a charge of +1. Stability comes from how well the charge is spread.
        "3": "ここにあるカルボカチオンは、どれも +1 の電荷をもっています。安定性は、電荷がどれだけよく分散されるかで決まります。",
      },
    },

    // ── r3-4h-q046 · short · exam · AHL · Reactivity 3.4.12 · 3 marks
    "r3-4h-q046": {
      // EN: <p>2-methylpropene, <span class="chem">CH2=C(CH3)2</span>, reacts with hydrogen chloride. Predict the major product and explain why it is formed.</p>
      stem: "<p>2-methylpropene <span class=\"chem\">CH2=C(CH3)2</span> が塩化水素と反応します。主生成物を予測し (predict)、それがなぜできるのかを説明しなさい (explain)。</p>",
      hints: [
        // EN: Draw both carbocations.
        "2 つのカルボカチオンを描きましょう。",
        // EN: Which one has more alkyl groups on C<sup>+</sup>?
        "C<sup>+</sup> にアルキル基が多いのは、どちらですか。",
      ],
      // EN: <p>Naming a rule earns nothing here; the marks are for the carbocation reasoning.</p>
      solution: "<p>ここでは、法則の名前を書いても点にはなりません。点になるのは、カルボカチオンによる理由づけです。</p>",
      // EN: <p>Major product: 2-chloro-2-methylpropane, (CH<sub>3</sub>)<sub>3</sub>CCl. When H adds to the CH<sub>2</sub> carbon, the tertiary carbocation (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> forms. The other carbocation would be primary, <sup>+</sup>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>. The tertiary carbocation is more stable because its three alkyl groups push electron density towards C<sup>+</sup> (positive inductive effect), so it forms preferentially and Cl<sup>−</sup> bonds to it.</p>
      answer: "<p>主生成物：2-chloro-2-methylpropane、(CH<sub>3</sub>)<sub>3</sub>CCl。H が CH<sub>2</sub> の炭素に付加すると、第三級カルボカチオン (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> ができます。もう一方のカルボカチオンは第一級で、<sup>+</sup>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub> です。第三級カルボカチオンのほうが安定なのは、3 つのアルキル基が C<sup>+</sup> のほうへ電子密度を押し出す（正の誘起効果）からです。そのため、優先してできて、Cl<sup>−</sup> がそれに結合します。</p>",
      markscheme: [
        // EN: 2-chloro-2-methylpropane / (CH₃)₃CCl.
        "2-chloro-2-methylpropane / (CH₃)₃CCl。",
        // EN: Formed through the tertiary carbocation (CH₃)₃C⁺ (rather than the primary one).
        "（第一級ではなく）第三級カルボカチオン (CH₃)₃C⁺ を経てできる。",
        // EN: Tertiary carbocation more stable: three alkyl groups release electron density / positive inductive effect.
        "第三級カルボカチオンのほうが安定：3 つのアルキル基が電子密度を放出する / 正の誘起効果。",
      ],
    },

    // ── r3-4h-q047 · mcq · exam · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q047": {
      // EN: <p>2-methylbut-2-ene, <span class="chem">(CH3)2C=CHCH3</span>, reacts with steam in the presence of an acid catalyst. What is the major product?</p>
      stem: "<p>2-methylbut-2-ene <span class=\"chem\">(CH3)2C=CHCH3</span> が、酸触媒の存在下で水蒸気と反応します。主生成物は何ですか。</p>",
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
        "C=C のどちらの炭素に、メチル基が 2 つついていますか。",
        // EN: Put the + on that carbon. What type of carbocation is it?
        "その炭素に + をつけましょう。どの種類のカルボカチオンですか。",
      ],
      // EN: <p>H<sup>+</sup> adds to the CH carbon, leaving the + on the carbon bonded to two CH<sub>3</sub> groups and one CH<sub>2</sub>CH<sub>3</sub> group, a tertiary carbocation. Water bonds there: (CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub>, 2-methylbutan-2-ol.</p>
      solution: "<p>H<sup>+</sup> が CH の炭素に付加し、+ は、2 つの CH<sub>3</sub> 基と 1 つの CH<sub>2</sub>CH<sub>3</sub> 基が結合した炭素に残ります。第三級カルボカチオンです。水がそこに結合して、(CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub>、2-methylbutan-2-ol ができます。</p>",
      misconception: {
        // EN (option A): This forms through the secondary carbocation (H added to the C(CH<sub>3</sub>)<sub>2</sub> carbon). The tertiary carbocation is more stable.
        "0": "これは第二級カルボカチオン（C(CH<sub>3</sub>)<sub>2</sub> の炭素に H が付加）を経てできます。第三級カルボカチオンのほうが安定です。",
        // EN (option B): Neither carbon of the C=C is C1, so no primary alcohol can form here.
        "1": "C=C のどちらの炭素も C1 ではないので、ここで第一級アルコールはできません。",
        // EN (option D): Adding H<sub>2</sub> (hydrogenation) would give the alkane. Water adds H and OH.
        "3": "H<sub>2</sub> を付加する（水素化）と、アルカンができます。水は、H と OH を付加します。",
      },
    },

    // ── r3-4h-q048 · multi · challenge · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q048": {
      // EN: <p>But-1-ene reacts with hydrogen bromide. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>But-1-ene が臭化水素と反応します。正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びましょう。</p>",
      options: [
        // EN: The major product is 2-bromobutane.
        "主生成物は 2-bromobutane である。",
        // EN: The major product contains a chiral carbon atom.
        "主生成物は、キラル炭素原子を含む。",
        // EN: The major product forms as a racemic mixture, because Br<sup>−</sup> can attack the planar carbocation from either face.
        "Br<sup>−</sup> が平面のカルボカチオンをどちらの面からも攻撃できるので、主生成物はラセミ混合物としてできる。",
        // EN: The major product forms through a primary carbocation.
        "主生成物は、第一級カルボカチオンを経てできる。",
        // EN: The minor product, 1-bromobutane, is chiral.
        "副生成物の 1-bromobutane は、キラルである。",
      ],
      hints: [
        // EN: Find the major product first.
        "まず主生成物を見つけましょう。",
        // EN: Does C2 of 2-bromobutane have four different groups? What shape is the carbocation?
        "2-bromobutane の C2 には、4 つの異なる基がありますか。カルボカチオンの形は何ですか。",
      ],
      // EN: <p>H adds to C1, giving the secondary carbocation; Br<sup>−</sup> gives 2-bromobutane. C2 carries H, Br, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>, so it is chiral. The carbocation is planar, so both faces are attacked equally: a racemic mixture.</p>
      solution: "<p>H が C1 に付加して第二級カルボカチオンができ、Br<sup>−</sup> が結合して 2-bromobutane ができます。C2 には H、Br、CH<sub>3</sub>、CH<sub>2</sub>CH<sub>3</sub> がついているので、キラルです。カルボカチオンは平面なので、どちらの面も同じように攻撃されます：ラセミ混合物です。</p>",
      misconception: {
        // EN (option D): The major product comes from the secondary carbocation, CH<sub>3</sub>C<sup>+</sup>HCH<sub>2</sub>CH<sub>3</sub>.
        "3": "主生成物は、第二級カルボカチオン CH<sub>3</sub>C<sup>+</sup>HCH<sub>2</sub>CH<sub>3</sub> からできます。",
        // EN (option E): In 1-bromobutane every carbon has at least two identical groups (two H atoms), so it has no chiral carbon.
        "4": "1-bromobutane では、どの炭素にも、少なくとも 2 つの同じ基（2 つの H 原子）があるので、キラル炭素はありません。",
      },
    },

    // ── r3-4h-q049 · short · challenge · AHL · Reactivity 3.4.12 · 4 marks
    "r3-4h-q049": {
      // EN: <p>A chemist wants to make 2-methylpropan-2-ol from 2-methylpropene in two steps, with a halogenoalkane in between.</p><p>(a) State the reagents for each step and the halogenoalkane formed. (b) Identify the substitution mechanism in step 2 and explain your choice.</p>
      stem: "<p>ある化学者が、2-methylpropene から 2-methylpropan-2-ol を、間にハロゲノアルカンをはさんだ 2 段階でつくろうとしています。</p><p>(a) それぞれの段階の試薬と、できるハロゲノアルカンを述べなさい (state)。(b) 第 2 段階の置換反応の機構を特定し (identify)、選んだ理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: Step 1 is an electrophilic addition to an unsymmetrical alkene.
        "第 1 段階は、非対称なアルケンへの求電子付加反応です。",
        // EN: Classify the halogenoalkane before choosing SN1 or SN2.
        "SN1 か SN2 を選ぶ前に、ハロゲノアルカンの種類を決めましょう。",
      ],
      // EN: <p>Both steps go through the same tertiary carbocation, (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>. The direct route, steam with an acid catalyst, gives the same alcohol in one step.</p>
      solution: "<p>どちらの段階も、同じ第三級カルボカチオン (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> を経由します。水蒸気と酸触媒を使う直接の経路でも、同じアルコールが 1 段階でできます。</p>",
      // EN: <p>(a) Step 1: HBr (or HCl) adds to 2-methylpropene, giving 2-bromo-2-methylpropane (major product, via the tertiary carbocation). Step 2: warm with aqueous NaOH (OH<sup>−</sup>), giving 2-methylpropan-2-ol. (b) SN1: the halogenoalkane is tertiary, so it forms a stable tertiary carbocation (inductive effect of three alkyl groups), and the crowded carbon blocks back-side attack.</p>
      answer: "<p>(a) 第 1 段階：HBr（または HCl）が 2-methylpropene に付加して、2-bromo-2-methylpropane ができる（主生成物。第三級カルボカチオンを経る）。第 2 段階：水酸化ナトリウム水溶液（OH<sup>−</sup>）とともに温めて、2-methylpropan-2-ol ができる。(b) SN1：このハロゲノアルカンは第三級なので、安定な第三級カルボカチオン（3 つのアルキル基の誘起効果）ができ、混み合った炭素が背面からの攻撃をふさぐ。</p>",
      markscheme: [
        // EN: Step 1: HBr/HCl, giving 2-bromo- (or 2-chloro-) 2-methylpropane.
        "第 1 段階：HBr/HCl。2-bromo-（または 2-chloro-）2-methylpropane ができる。",
        // EN: Step 2: aqueous NaOH / OH⁻(aq) (warm).
        "第 2 段階：NaOH 水溶液 / OH⁻(aq)（温める）。",
        // EN: SN1.
        "SN1。",
        // EN: Tertiary halogenoalkane: stable tertiary carbocation / steric hindrance prevents SN2.
        "第三級ハロゲノアルカン：安定な第三級カルボカチオン / 立体障害のため SN2 は起こらない。",
      ],
    },

    // ── r3-4h-q050 · mcq · foundation · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q050": {
      // EN: <p>What type of reaction occurs between benzene and a positively charged electrophile, E<sup>+</sup>?</p>
      stem: "<p>ベンゼンと、正電荷をもつ求電子剤 E<sup>+</sup> の間では、どの種類の反応が起こりますか。</p>",
      options: [
        // EN: Electrophilic substitution
        "求電子置換反応",
        // EN: Electrophilic addition
        "求電子付加反応",
        // EN: Nucleophilic substitution
        "求核置換反応",
        // EN: Radical substitution
        "ラジカル置換反応",
      ],
      hints: [
        // EN: Benzene is electron-rich.
        "ベンゼンは電子が豊富です。",
        // EN: What happens to the delocalized ring?
        "非局在化した環はどうなりますか。",
      ],
      // EN: <p>The electron-rich ring attacks the electrophile and then loses H<sup>+</sup>, restoring the ring: electrophilic substitution.</p>
      solution: "<p>電子の豊富な環が求電子剤を攻撃し、そのあと H<sup>+</sup> を失って環が元に戻ります：求電子置換反応です。</p>",
      misconception: {
        // EN (option B): Addition would destroy the delocalized ring. Benzene keeps it by swapping an H for E.
        "1": "付加すると、非局在化した環が壊れます。ベンゼンは、H を E に入れ替えることで、環を保ちます。",
        // EN (option C): Benzene is attacked by an electrophile (it donates the electrons), not by a nucleophile.
        "2": "ベンゼンは求核剤ではなく、求電子剤に攻撃されます（ベンゼンが電子を与えます）。",
        // EN (option D): E<sup>+</sup> is a charged species and the electrons move in pairs; no radicals are involved.
        "3": "E<sup>+</sup> は電荷をもつ化学種で、電子は対で動きます。ラジカルは関わりません。",
      },
    },

    // ── r3-4h-q051 · mcq · foundation · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q051": {
      // EN: <p>Why does benzene undergo substitution rather than addition?</p>
      stem: "<p>ベンゼンが、付加反応ではなく置換反応をするのはなぜですか。</p>",
      options: [
        // EN: Benzene has no π electrons, so it cannot add.
        "ベンゼンには π 電子がないので、付加できない。",
        // EN: Substitution keeps the delocalized π system, which makes benzene especially stable.
        "置換では非局在化した π 系が保たれ、それがベンゼンを特に安定にしている。",
        // EN: Addition would need a nucleophile, which benzene cannot provide.
        "付加には求核剤が必要だが、ベンゼンはそれを供給できない。",
        // EN: Benzene contains three separate C=C bonds that are too strong to break.
        "ベンゼンには独立した C=C 結合が 3 つあり、強すぎて切れない。",
      ],
      hints: [
        // EN: Think about the stability that delocalization gives (Structure 2.2).
        "非局在化がもたらす安定性を考えましょう（Structure 2.2）。",
      ],
      // EN: <p>Delocalization makes benzene more stable than a ring with three separate C=C bonds. Addition would lose this stability; substitution restores the delocalized ring in the final step.</p>
      solution: "<p>非局在化により、ベンゼンは、独立した C=C 結合が 3 つある環より安定です。付加するとこの安定性が失われます。置換では、最後の段階で非局在化した環が元に戻ります。</p>",
      misconception: {
        // EN (option A): Benzene has six delocalized π electrons. They are what the electrophile is attracted to.
        "0": "ベンゼンには、非局在化した π 電子が 6 個あります。求電子剤が引きつけられるのは、その電子です。",
        // EN (option C): The ring itself provides the electron pair. The problem with addition is losing delocalization.
        "2": "電子対を供給するのは環そのものです。付加の問題は、非局在化を失うことです。",
        // EN (option D): Benzene does not contain separate C=C bonds; its π electrons are delocalized over the whole ring.
        "3": "ベンゼンには独立した C=C 結合はありません。π 電子は環全体に非局在化しています。",
      },
    },

    // ── r3-4h-q052 · mcq · exam · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q052": {
      // EN: <p>Which statement describes the intermediate in the reaction of benzene with E<sup>+</sup>?</p>
      stem: "<p>ベンゼンと E<sup>+</sup> の反応の中間体を表している記述はどれですか。</p>",
      options: [
        // EN: The ring of six delocalized π electrons is intact and E carries the positive charge.
        "6 個の非局在化した π 電子の環はそのままで、E が正電荷をもつ。",
        // EN: It is a negative ion, because benzene has gained a pair of electrons.
        "ベンゼンが電子対を受け取ったので、陰イオンである。",
        // EN: One carbon is bonded to both H and E; the positive charge is delocalized over the other five carbons.
        "1 つの炭素が H と E の両方と結合していて、正電荷は残りの 5 つの炭素に非局在化している。",
        // EN: It is a radical, because one electron from the ring moved to E.
        "環の電子が 1 個 E へ移ったので、ラジカルである。",
      ],
      hints: [
        // EN: Two of the six π electrons are now in the C–E bond.
        "6 個の π 電子のうち 2 個は、今は C–E 結合の中にあります。",
      ],
      // EN: <p>The intermediate has an sp<sup>3</sup> carbon bonded to H and E. Four π electrons and the + charge are spread over the other five carbons (the horseshoe).</p>
      solution: "<p>中間体には、H と E が結合した sp<sup>3</sup> 炭素があります。4 個の π 電子と + 電荷は、残りの 5 つの炭素に広がっています（馬蹄形）。</p>",
      misconception: {
        // EN (option A): Two π electrons formed the C–E bond, so the full delocalized ring cannot be intact. Draw a horseshoe, not a full circle.
        "0": "2 個の π 電子が C–E 結合をつくったので、非局在化した環の全体がそのままであるはずはありません。円ではなく、馬蹄形を描きましょう。",
        // EN (option B): Benzene gave a pair of electrons to E<sup>+</sup>, so the intermediate carries the + charge.
        "1": "ベンゼンは E<sup>+</sup> に電子対を与えたので、中間体は + 電荷をもちます。",
        // EN (option D): A pair of electrons moved (a full curly arrow), so no unpaired electron is formed.
        "3": "動いたのは電子対（完全な曲がった矢印）なので、不対電子はできません。",
      },
    },

    // ── r3-4h-q053 · short · exam · AHL · Reactivity 3.4.13 · 4 marks
    "r3-4h-q053": {
      // EN: <p>Describe the mechanism of the reaction between benzene and an electrophile E<sup>+</sup>. State what the curly arrows, the intermediate and the products would show.</p>
      stem: "<p>ベンゼンと求電子剤 E<sup>+</sup> の反応の機構を記述しなさい (describe)。曲がった矢印、中間体、生成物が何を示すかを述べなさい。</p>",
      hints: [
        // EN: Three stages: attack, intermediate, restore the ring.
        "3 つの段階：攻撃、中間体、環を元に戻す。",
        // EN: Where does the H go?
        "H はどこへ行きますか。",
      ],
      // EN: <p>A common lost mark: drawing a full circle in the intermediate. The carbon bonded to H and E is no longer part of the delocalized system.</p>
      solution: "<p>点を失いやすいのは、中間体に円を丸ごと描くことです。H と E が結合した炭素は、もう非局在化した系の一部ではありません。</p>",
      // EN: <p>A curly arrow goes from the delocalized π ring (inside the circle) to E<sup>+</sup>. The intermediate has E and H on the same carbon, with a horseshoe-shaped partial ring (open towards that carbon) and a + charge inside it. A curly arrow goes from the C–H bond back into the ring. The products are C<sub>6</sub>H<sub>5</sub>E and H<sup>+</sup>.</p>
      answer: "<p>曲がった矢印が、非局在化した π の環（円の内側）から E<sup>+</sup> へ向かいます。中間体では、E と H が同じ炭素にあり、馬蹄形の部分的な環（その炭素のほうが開いている）の内側に + 電荷があります。曲がった矢印が C–H 結合から環の中へ戻ります。生成物は C<sub>6</sub>H<sub>5</sub>E と H<sup>+</sup> です。</p>",
      markscheme: [
        // EN: Curly arrow from the delocalized ring / π electrons to E⁺.
        "非局在化した環 / π 電子から E⁺ への曲がった矢印。",
        // EN: Intermediate: horseshoe (partial delocalization) with + charge, H and E on the same carbon.
        "中間体：馬蹄形（部分的な非局在化）と + 電荷があり、H と E が同じ炭素にある。",
        // EN: Curly arrow from the C–H bond into the ring.
        "C–H 結合から環の中への曲がった矢印。",
        // EN: Products C₆H₅E and H⁺.
        "生成物は C₆H₅E と H⁺。",
      ],
    },

    // ── r3-4h-q054 · mcq · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q054": {
      // EN: <p>In the nitration of benzene, a mixture of concentrated nitric acid and concentrated sulfuric acid is used. Which species is the electrophile that attacks the ring?</p>
      stem: "<p>ベンゼンのニトロ化では、濃硝酸と濃硫酸の混合物を使います。環を攻撃する求電子剤は、どの化学種ですか。</p>",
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
        "求電子剤は、電子に引きつけられます。正電荷をもつ化学種はどれですか。",
      ],
      // EN: <p>The nitronium ion, NO<sub>2</sub><sup>+</sup>, forms in the acid mixture: <span class="chem">HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-</span>. It attacks the ring as E<sup>+</sup>. The product is nitrobenzene, C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub>.</p>
      solution: "<p>ニトロニウムイオン NO<sub>2</sub><sup>+</sup> が、混酸の中でできます：<span class=\"chem\">HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-</span>。これが E<sup>+</sup> として環を攻撃します。生成物はニトロベンゼン C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> です。</p>",
      misconception: {
        // EN (option B): The nitrate ion is negative. It would be repelled by the electron-rich ring, not attracted to it.
        "1": "硝酸イオンは負電荷をもっています。電子の豊富な環には、引きつけられず、反発されます。",
        // EN (option C): Nitric acid is a neutral molecule. In the mixture it is converted into a positive ion that is a much stronger electrophile.
        "2": "硝酸は中性の分子です。混合物の中で、はるかに強い求電子剤である陽イオンに変わります。",
        // EN (option D): The hydrogensulfate ion is negative. In the last step it can take the H<sup>+</sup> released by the intermediate.
        "3": "硫酸水素イオンは負電荷をもっています。最後の段階で、中間体から放出される H<sup>+</sup> を受け取れます。",
      },
    },

    // ── r3-4h-q055 · order · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q055": {
      // EN: <p>Put these events in the nitration of benzene in order.</p>
      stem: "<p>ベンゼンのニトロ化で起こる出来事を、順に並べなさい。</p>",
      options: [
        // EN: Concentrated sulfuric acid reacts with nitric acid to produce NO<sub>2</sub><sup>+</sup>.
        "濃硫酸が硝酸と反応して、NO<sub>2</sub><sup>+</sup> ができる。",
        // EN: The delocalized π electrons of the ring attack NO<sub>2</sub><sup>+</sup>.
        "環の非局在化した π 電子が、NO<sub>2</sub><sup>+</sup> を攻撃する。",
        // EN: A positively charged intermediate forms, with H and NO<sub>2</sub> on the same carbon.
        "同じ炭素に H と NO<sub>2</sub> がついた、正電荷をもつ中間体ができる。",
        // EN: The C–H bond pair moves into the ring and H<sup>+</sup> is lost.
        "C–H 結合の電子対が環の中へ移り、H<sup>+</sup> が失われる。",
        // EN: Nitrobenzene forms and the delocalized ring is restored.
        "ニトロベンゼンができ、非局在化した環が元に戻る。",
      ],
      hints: [
        // EN: The electrophile must exist before it can be attacked.
        "求電子剤は、攻撃される前に存在していなければなりません。",
      ],
      // EN: <p>Form the electrophile → attack by the ring → intermediate → loss of H<sup>+</sup> → product with the ring restored.</p>
      solution: "<p>求電子剤ができる → 環が攻撃する → 中間体 → H<sup>+</sup> を失う → 環が元に戻った生成物。</p>",
    },

    // ── r3-4h-q056 · multi · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q056": {
      // EN: <p>Compare the reaction of benzene with E<sup>+</sup> and the reaction of ethene with HBr. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>ベンゼンと E<sup>+</sup> の反応を、ethene と HBr の反応と比較しなさい (compare)。正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びましょう。</p>",
      options: [
        // EN: In both, the first curly arrow starts at π electrons.
        "両方とも、最初の曲がった矢印は π 電子から始まる。",
        // EN: In both, the intermediate carries a positive charge.
        "両方とも、中間体は正電荷をもつ。",
        // EN: In both, the final step is attack by a nucleophile on the intermediate.
        "両方とも、最後の段階は、中間体への求核剤の攻撃である。",
        // EN: Both are addition reactions.
        "両方とも、付加反応である。",
        // EN: In both, the organic reactant acts as a Lewis base in the first step.
        "両方とも、有機の反応物は第 1 段階でルイス塩基としてはたらく。",
      ],
      hints: [
        // EN: What does each intermediate do next?
        "それぞれの中間体は、次に何をしますか。",
      ],
      // EN: <p>Both start with π electrons attacking an electrophile (the organic molecule is the Lewis base) and give a positive intermediate. Then ethene's carbocation adds Br<sup>−</sup> (addition), while benzene's intermediate loses H<sup>+</sup> (substitution).</p>
      solution: "<p>どちらも、π 電子が求電子剤を攻撃して始まり（有機分子がルイス塩基）、正電荷をもつ中間体ができます。そのあと、ethene のカルボカチオンは Br<sup>−</sup> を付加し（付加）、ベンゼンの中間体は H<sup>+</sup> を失います（置換）。</p>",
      misconception: {
        // EN (option C): For benzene the final step is the loss of H<sup>+</sup> from the intermediate, which restores the ring. No nucleophile adds.
        "2": "ベンゼンの最後の段階は、中間体からの H<sup>+</sup> の脱離で、環が元に戻ります。求核剤は付加しません。",
        // EN (option D): Benzene undergoes substitution: E replaces H.
        "3": "ベンゼンは置換反応をします：E が H を置き換えます。",
      },
    },

  }
});
