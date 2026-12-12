/* r3-1 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-1', {
  questions: {

    // ── r3-1-q001 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q001": {
      // EN: <p>Which statement defines a Brønsted–Lowry acid?</p>
      stem: "<p>ブレンステッド・ローリーの酸を定義している文はどれですか。</p>",
      options: [
        // EN: A species that accepts a pair of electrons.
        "電子対を受け取る化学種。",
        // EN: A species that produces hydroxide ions in water.
        "水中で水酸化物イオンを出す化学種。",
        // EN: A species that donates a proton.
        "プロトンを与える化学種。",
        // EN: Any species that contains hydrogen.
        "水素を含むすべての化学種。",
      ],
      hints: [
        // EN: In the Brønsted–Lowry model, the particle that moves from the acid to the base is H<sup>+</sup>.
        "ブレンステッド・ローリーのモデルで、酸から塩基へ移る粒子は H<sup>+</sup> です。",
      ],
      // EN: <p>A Brønsted–Lowry acid is a <strong>proton (H<sup>+</sup>) donor</strong>. A Brønsted–Lowry base is a proton acceptor.</p>
      solution: "<p>ブレンステッド・ローリーの酸は、<strong>プロトン (H<sup>+</sup>) 供与体</strong>です。ブレンステッド・ローリーの塩基は、プロトン受容体です。</p>",
      misconception: {
        // EN (option A): An electron-pair acceptor is a <em>Lewis</em> acid (Additional HL). The Brønsted–Lowry model is about protons.
        "0": "電子対受容体は<em>ルイス</em>酸です（HL 追加内容）。ブレンステッド・ローリーのモデルはプロトンに注目します。",
        // EN (option B): Producing hydroxide ions describes an alkali, which is a base, not an acid.
        "1": "水酸化物イオンを出すというのは、アルカリの説明です。アルカリは塩基であり、酸ではありません。",
        // EN (option D): Methane contains hydrogen but does not donate protons. What matters is whether the species gives away H<sup>+</sup> in the reaction.
        "3": "メタンは水素を含みますが、プロトンを与えません。大切なのは、その反応で化学種が H<sup>+</sup> を手放すかどうかです。",
      },
    },

    // ── r3-1-q002 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q002": {
      // EN: <p>Which species acts as a Brønsted–Lowry acid in the forward reaction?</p><p><span class="chem">NH3 + H2O <=> NH4+ + OH-</span></p>
      stem: "<p>次の正反応で、ブレンステッド・ローリーの酸としてはたらく化学種はどれですか。</p><p><span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span></p>",
      options: [
        // EN: <span class="chem">H2O</span>
        "<span class=\"chem\">H2O</span>",
        // EN: <span class="chem">NH3</span>
        "<span class=\"chem\">NH3</span>",
        // EN: <span class="chem">NH4+</span>
        "<span class=\"chem\">NH4+</span>",
        // EN: <span class="chem">OH-</span>
        "<span class=\"chem\">OH-</span>",
      ],
      hints: [
        // EN: Follow the proton. Which reactant has one H fewer when it appears on the right?
        "プロトンの動きを追いましょう。右辺に出てきたとき、H が 1 つ少なくなっている反応物はどれですか。",
      ],
      // EN: <p><span class="chem">H2O</span> loses a proton and becomes <span class="chem">OH-</span>, so water is the Brønsted–Lowry <strong>acid</strong>. <span class="chem">NH3</span> accepts the proton, so it is the base.</p>
      solution: "<p><span class=\"chem\">H2O</span> はプロトンを失って <span class=\"chem\">OH-</span> になるので、水がブレンステッド・ローリーの<strong>酸</strong>です。<span class=\"chem\">NH3</span> はプロトンを受け取るので、塩基です。</p>",
      misconception: {
        // EN (option B): <span class="chem">NH3</span> gains a proton and becomes <span class="chem">NH4+</span>. Gaining a proton makes it the base.
        "1": "<span class=\"chem\">NH3</span> はプロトンを得て <span class=\"chem\">NH4+</span> になります。プロトンを得るので、塩基です。",
        // EN (option C): <span class="chem">NH4+</span> is a product. It is the conjugate acid, and acts as an acid only in the <em>reverse</em> reaction.
        "2": "<span class=\"chem\">NH4+</span> は生成物です。共役酸で、酸としてはたらくのは<em>逆</em>反応のときだけです。",
        // EN (option D): <span class="chem">OH-</span> is a product, and it is a base (the conjugate base of water).
        "3": "<span class=\"chem\">OH-</span> は生成物で、塩基です（水の共役塩基）。",
      },
    },

    // ── r3-1-q003 · multi · exam · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q003": {
      // EN: <p>In which of these reactions does water act as a Brønsted–Lowry <strong>base</strong>? Select all that apply.</p>
      stem: "<p>次の反応のうち、水がブレンステッド・ローリーの<strong>塩基</strong>としてはたらくものはどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: <span class="chem">HNO3 + H2O -> NO3- + H3O+</span>
        "<span class=\"chem\">HNO3 + H2O -> NO3- + H3O+</span>",
        // EN: <span class="chem">NH3 + H2O <=> NH4+ + OH-</span>
        "<span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span>",
        // EN: <span class="chem">CH3COOH + H2O <=> CH3COO- + H3O+</span>
        "<span class=\"chem\">CH3COOH + H2O <=> CH3COO- + H3O+</span>",
        // EN: <span class="chem">CO3^2- + H2O <=> HCO3- + OH-</span>
        "<span class=\"chem\">CO3^2- + H2O <=> HCO3- + OH-</span>",
        // EN: <span class="chem">HCO3- + H2O <=> CO3^2- + H3O+</span>
        "<span class=\"chem\">HCO3- + H2O <=> CO3^2- + H3O+</span>",
      ],
      hints: [
        // EN: Water acting as a base accepts a proton. What does water become when it accepts one?
        "塩基としてはたらく水は、プロトンを受け取ります。水はプロトンを受け取ると何になりますか。",
      ],
      // EN: <p>When water accepts a proton it becomes <span class="chem">H3O+</span>. That happens in the reactions with <span class="chem">HNO3</span>, <span class="chem">CH3COOH</span> and <span class="chem">HCO3-</span>. When water becomes <span class="chem">OH-</span> it has donated a proton and is acting as an acid.</p>
      solution: "<p>水はプロトンを受け取ると <span class=\"chem\">H3O+</span> になります。それが起こるのは、<span class=\"chem\">HNO3</span>、<span class=\"chem\">CH3COOH</span>、<span class=\"chem\">HCO3-</span> との反応です。水が <span class=\"chem\">OH-</span> になるときは、プロトンを与えたので、酸としてはたらいています。</p>",
      misconception: {
        // EN (option B): Here water gives its proton to ammonia and becomes <span class="chem">OH-</span>: water is the acid.
        "1": "ここでは水がアンモニアにプロトンを与えて <span class=\"chem\">OH-</span> になります。水は酸です。",
        // EN (option D): Water becomes <span class="chem">OH-</span>, so it has lost a proton. It is the acid here; the carbonate ion is the base.
        "3": "水は <span class=\"chem\">OH-</span> になるので、プロトンを失っています。ここでは水が酸で、炭酸イオンが塩基です。",
      },
    },

    // ── r3-1-q004 · short · exam · SL · Reactivity 3.1.1 · 2 marks
    "r3-1-q004": {
      // EN: <p>Hydrogen chloride gas and ammonia gas react to form a white solid.</p><p><span class="chem">HCl(g) + NH3(g) -> NH4Cl(s)</span></p><p>Explain why this is a Brønsted–Lowry acid–base reaction, even though no water is present.</p>
      stem: "<p>塩化水素の気体とアンモニアの気体が反応して、白い固体ができます。</p><p><span class=\"chem\">HCl(g) + NH3(g) -> NH4Cl(s)</span></p><p>水が存在しないのに、これがブレンステッド・ローリーの酸・塩基反応であるのはなぜか、説明しなさい (explain)。</p>",
      hints: [
        // EN: Compare <span class="chem">NH3</span> with the <span class="chem">NH4+</span> ion in the product. Where did the extra H<sup>+</sup> come from?
        "<span class=\"chem\">NH3</span> と、生成物の <span class=\"chem\">NH4+</span> イオンを比べましょう。増えた H<sup>+</sup> はどこから来ましたか。",
      ],
      // EN: <p><span class="chem">HCl</span> donates a proton (H<sup>+</sup>), so it is the Brønsted–Lowry acid. <span class="chem">NH3</span> accepts the proton, using the lone pair on its nitrogen atom, so it is the base. The Brønsted–Lowry model needs only proton transfer, not water.</p>
      answer: "<p><span class=\"chem\">HCl</span> はプロトン (H<sup>+</sup>) を与えるので、ブレンステッド・ローリーの酸です。<span class=\"chem\">NH3</span> は窒素原子の非共有電子対を使ってプロトンを受け取るので、塩基です。ブレンステッド・ローリーのモデルに必要なのはプロトンの移動だけで、水は必要ありません。</p>",
      markscheme: [
        // EN: HCl donates a proton / H<sup>+</sup>, so it is the acid.
        "HCl はプロトン / H<sup>+</sup> を与えるので、酸である。",
        // EN: NH<sub>3</sub> accepts the proton (on the lone pair of N), so it is the base.
        "NH<sub>3</sub> は（N の非共有電子対で）プロトンを受け取るので、塩基である。",
      ],
    },

    // ── r3-1-q005 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q005": {
      // EN: <p>Which species <strong>cannot</strong> act as a Brønsted–Lowry base?</p>
      stem: "<p>ブレンステッド・ローリーの塩基として<strong>はたらけない</strong>化学種はどれですか。</p>",
      options: [
        // EN: <span class="chem">NH3</span>
        "<span class=\"chem\">NH3</span>",
        // EN: <span class="chem">CO3^2-</span>
        "<span class=\"chem\">CO3^2-</span>",
        // EN: <span class="chem">CH4</span>
        "<span class=\"chem\">CH4</span>",
        // EN: <span class="chem">O^2-</span>
        "<span class=\"chem\">O^2-</span>",
      ],
      hints: [
        // EN: To accept a proton, a species needs a lone pair of electrons to bond to it.
        "プロトンを受け取るには、プロトンと結合するための非共有電子対が必要です。",
      ],
      // EN: <p>Methane has no lone pairs: all four electron pairs on carbon are bonding pairs. So it cannot accept a proton. <span class="chem">NH3</span>, <span class="chem">CO3^2-</span> and <span class="chem">O^2-</span> all have lone pairs and are bases.</p>
      solution: "<p>メタンには非共有電子対がありません。炭素のまわりの 4 組の電子対はすべて結合電子対です。そのため、プロトンを受け取れません。<span class=\"chem\">NH3</span>、<span class=\"chem\">CO3^2-</span>、<span class=\"chem\">O^2-</span> にはどれも非共有電子対があり、塩基です。</p>",
      misconception: {
        // EN (option A): Ammonia has a lone pair on nitrogen and readily accepts a proton to form <span class="chem">NH4+</span>.
        "0": "アンモニアは窒素に非共有電子対があり、プロトンを簡単に受け取って <span class=\"chem\">NH4+</span> になります。",
        // EN (option B): The carbonate ion accepts protons, for example forming <span class="chem">HCO3-</span>. A base does not need to contain OH.
        "1": "炭酸イオンはプロトンを受け取って、たとえば <span class=\"chem\">HCO3-</span> になります。塩基は OH を含んでいなくてもかまいません。",
        // EN (option D): The oxide ion has lone pairs and accepts a proton to form <span class="chem">OH-</span>. This is why metal oxides neutralize acids.
        "3": "酸化物イオンには非共有電子対があり、プロトンを受け取って <span class=\"chem\">OH-</span> になります。金属酸化物が酸を中和するのはそのためです。",
      },
    },

    // ── r3-1-q006 · mcq · foundation · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q006": {
      // EN: <p>What is the conjugate base of the hydrogensulfate ion, <span class="chem">HSO4-</span>?</p>
      stem: "<p>硫酸水素イオン <span class=\"chem\">HSO4-</span> の共役塩基はどれですか。</p>",
      options: [
        // EN: <span class="chem">H2SO4</span>
        "<span class=\"chem\">H2SO4</span>",
        // EN: <span class="chem">SO4-</span>
        "<span class=\"chem\">SO4-</span>",
        // EN: <span class="chem">SO4^2-</span>
        "<span class=\"chem\">SO4^2-</span>",
        // EN: <span class="chem">HSO3-</span>
        "<span class=\"chem\">HSO3-</span>",
      ],
      hints: [
        // EN: A conjugate base is what is left after the acid loses one H<sup>+</sup>. Change the hydrogen count <em>and</em> the charge.
        "共役塩基は、酸が H<sup>+</sup> を 1 つ失ったあとに残る化学種です。水素の数と電荷の<em>両方</em>を変えます。",
      ],
      // EN: <p>Remove one H<sup>+</sup> from <span class="chem">HSO4-</span>: one H fewer, and the charge goes from 1− to 2−. The conjugate base is <strong><span class="chem">SO4^2-</span></strong>.</p>
      solution: "<p><span class=\"chem\">HSO4-</span> から H<sup>+</sup> を 1 つ取り去ります。H が 1 つ減り、電荷は 1− から 2− になります。共役塩基は <strong><span class=\"chem\">SO4^2-</span></strong> です。</p>",
      misconception: {
        // EN (option A): <span class="chem">H2SO4</span> has one H<sup>+</sup> <em>more</em>. It is the conjugate acid of <span class="chem">HSO4-</span>.
        "0": "<span class=\"chem\">H2SO4</span> は H<sup>+</sup> が 1 つ<em>多い</em>化学種です。<span class=\"chem\">HSO4-</span> の共役酸です。",
        // EN (option B): You removed a hydrogen atom but kept the charge. Removing H<sup>+</sup> takes away a positive charge, so the ion becomes one more negative: 2−.
        "1": "水素原子は取り去りましたが、電荷が変わっていません。H<sup>+</sup> を取り去ると正の電荷が 1 つ減るので、イオンは負の方向に 1 つ大きくなり、2− になります。",
        // EN (option D): A conjugate pair differs by one H<sup>+</sup>, not by an oxygen atom.
        "3": "共役対は H<sup>+</sup> 1 つだけがちがいます。酸素原子の数ではありません。",
      },
    },

    // ── r3-1-q007 · mcq · foundation · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q007": {
      // EN: <p>What is the conjugate acid of ammonia, <span class="chem">NH3</span>?</p>
      stem: "<p>アンモニア <span class=\"chem\">NH3</span> の共役酸はどれですか。</p>",
      options: [
        // EN: <span class="chem">NH2-</span>
        "<span class=\"chem\">NH2-</span>",
        // EN: <span class="chem">NH4</span>
        "<span class=\"chem\">NH4</span>",
        // EN: <span class="chem">NH4+</span>
        "<span class=\"chem\">NH4+</span>",
        // EN: <span class="chem">H3O+</span>
        "<span class=\"chem\">H3O+</span>",
      ],
      hints: [
        // EN: A conjugate acid has one H<sup>+</sup> more than the base.
        "共役酸は、塩基より H<sup>+</sup> が 1 つ多い化学種です。",
      ],
      // EN: <p><span class="chem">NH3 + H+ -> NH4+</span>. The conjugate acid of ammonia is the ammonium ion, <strong><span class="chem">NH4+</span></strong>.</p>
      solution: "<p><span class=\"chem\">NH3 + H+ -> NH4+</span>。アンモニアの共役酸は、アンモニウムイオン <strong><span class=\"chem\">NH4+</span></strong> です。</p>",
      misconception: {
        // EN (option A): <span class="chem">NH2-</span> is formed when ammonia <em>loses</em> a proton. That is its conjugate base.
        "0": "<span class=\"chem\">NH2-</span> は、アンモニアがプロトンを<em>失った</em>ときにできます。これは共役塩基です。",
        // EN (option B): Adding H<sup>+</sup> adds a positive charge as well as a hydrogen. <span class="chem">NH4</span> has no charge.
        "1": "H<sup>+</sup> を加えると、水素だけでなく正の電荷も加わります。<span class=\"chem\">NH4</span> には電荷がありません。",
        // EN (option D): <span class="chem">H3O+</span> is the conjugate acid of water, not of ammonia. A conjugate pair contains the same atoms apart from one H.
        "3": "<span class=\"chem\">H3O+</span> は水の共役酸で、アンモニアの共役酸ではありません。共役対は、H 1 つを除いて同じ原子からできています。",
      },
    },

    // ── r3-1-q008 · mcq · exam · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q008": {
      // EN: <p>Which is a conjugate acid–base pair in this reaction?</p><p><span class="chem">HCO3- + OH- <=> CO3^2- + H2O</span></p>
      stem: "<p>この反応で、共役酸・塩基対はどれですか。</p><p><span class=\"chem\">HCO3- + OH- <=> CO3^2- + H2O</span></p>",
      options: [
        // EN: <span class="chem">HCO3-</span> and <span class="chem">CO3^2-</span>
        "<span class=\"chem\">HCO3-</span> と <span class=\"chem\">CO3^2-</span>",
        // EN: <span class="chem">HCO3-</span> and <span class="chem">OH-</span>
        "<span class=\"chem\">HCO3-</span> と <span class=\"chem\">OH-</span>",
        // EN: <span class="chem">HCO3-</span> and <span class="chem">H2O</span>
        "<span class=\"chem\">HCO3-</span> と <span class=\"chem\">H2O</span>",
        // EN: <span class="chem">OH-</span> and <span class="chem">CO3^2-</span>
        "<span class=\"chem\">OH-</span> と <span class=\"chem\">CO3^2-</span>",
      ],
      hints: [
        // EN: Look for two species, one on each side, that differ by exactly one H<sup>+</sup>.
        "両辺に 1 つずつあって、H<sup>+</sup> がちょうど 1 つだけちがう 2 つの化学種を探しましょう。",
      ],
      // EN: <p><span class="chem">HCO3-</span> loses H<sup>+</sup> to become <span class="chem">CO3^2-</span>: that is one pair (acid / conjugate base). The other pair is <span class="chem">H2O</span> / <span class="chem">OH-</span>.</p>
      solution: "<p><span class=\"chem\">HCO3-</span> は H<sup>+</sup> を失って <span class=\"chem\">CO3^2-</span> になります。これが 1 組です（酸 / 共役塩基）。もう 1 組は <span class=\"chem\">H2O</span> / <span class=\"chem\">OH-</span> です。</p>",
      misconception: {
        // EN (option B): These are the two reactants: the acid and the base. A conjugate pair has one member on each side of the equation.
        "1": "これらは 2 つの反応物、つまり酸と塩基です。共役対は、反応式の両辺に 1 つずつあります。",
        // EN (option C): These are both acids: <span class="chem">HCO3-</span> in the forward reaction and <span class="chem">H2O</span> in the reverse. A pair is one acid and one base.
        "2": "これらはどちらも酸です。<span class=\"chem\">HCO3-</span> は正反応で、<span class=\"chem\">H2O</span> は逆反応で酸になります。対は、酸 1 つと塩基 1 つです。",
        // EN (option D): These are both bases. Also, they do not differ by a single proton: they contain different atoms.
        "3": "これらはどちらも塩基です。また、プロトン 1 つのちがいではなく、含まれる原子がちがいます。",
      },
    },

    // ── r3-1-q009 · multi · exam · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q009": {
      // EN: <p>Which of these are conjugate acid–base pairs? Select all that apply.</p>
      stem: "<p>次のうち、共役酸・塩基対はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: <span class="chem">H3O+</span> / <span class="chem">H2O</span>
        "<span class=\"chem\">H3O+</span> / <span class=\"chem\">H2O</span>",
        // EN: <span class="chem">H3O+</span> / <span class="chem">OH-</span>
        "<span class=\"chem\">H3O+</span> / <span class=\"chem\">OH-</span>",
        // EN: <span class="chem">CH3COOH</span> / <span class="chem">CH3COO-</span>
        "<span class=\"chem\">CH3COOH</span> / <span class=\"chem\">CH3COO-</span>",
        // EN: <span class="chem">H2CO3</span> / <span class="chem">CO3^2-</span>
        "<span class=\"chem\">H2CO3</span> / <span class=\"chem\">CO3^2-</span>",
        // EN: <span class="chem">NH4+</span> / <span class="chem">NH3</span>
        "<span class=\"chem\">NH4+</span> / <span class=\"chem\">NH3</span>",
      ],
      hints: [
        // EN: Count the hydrogens and check the charges. A pair differs by exactly <em>one</em> H<sup>+</sup>.
        "水素の数を数え、電荷を確かめましょう。対は、H<sup>+</sup> がちょうど<em> 1 つ</em>だけちがいます。",
      ],
      // EN: <p>Each correct pair differs by one H<sup>+</sup>: <span class="chem">H3O+</span>/<span class="chem">H2O</span>, <span class="chem">CH3COOH</span>/<span class="chem">CH3COO-</span> and <span class="chem">NH4+</span>/<span class="chem">NH3</span>. The other two differ by two protons.</p>
      solution: "<p>正しい対は、どれも H<sup>+</sup> 1 つだけがちがいます：<span class=\"chem\">H3O+</span>/<span class=\"chem\">H2O</span>、<span class=\"chem\">CH3COOH</span>/<span class=\"chem\">CH3COO-</span>、<span class=\"chem\">NH4+</span>/<span class=\"chem\">NH3</span>。残りの 2 つは、プロトン 2 つのちがいです。</p>",
      misconception: {
        // EN (option B): <span class="chem">H3O+</span> and <span class="chem">OH-</span> differ by <em>two</em> protons. Each is paired with water.
        "1": "<span class=\"chem\">H3O+</span> と <span class=\"chem\">OH-</span> は、プロトン<em> 2 つ</em>のちがいです。それぞれ水と対になります。",
        // EN (option D): <span class="chem">H2CO3</span> and <span class="chem">CO3^2-</span> differ by two protons. The conjugate base of <span class="chem">H2CO3</span> is <span class="chem">HCO3-</span>.
        "3": "<span class=\"chem\">H2CO3</span> と <span class=\"chem\">CO3^2-</span> は、プロトン 2 つのちがいです。<span class=\"chem\">H2CO3</span> の共役塩基は <span class=\"chem\">HCO3-</span> です。",
      },
    },

    // ── r3-1-q010 · short · challenge · SL · Reactivity 3.1.2 · 2 marks
    "r3-1-q010": {
      // EN: <p>When concentrated nitric acid and concentrated sulfuric acid are mixed, this equilibrium is set up:</p><p><span class="chem">HNO3 + H2SO4 <=> H2NO3+ + HSO4-</span></p><p>Deduce the role of <span class="chem">HNO3</span> in this reaction, and identify both conjugate acid–base pairs.</p>
      stem: "<p>濃硝酸と濃硫酸を混ぜると、次の平衡が成り立ちます。</p><p><span class=\"chem\">HNO3 + H2SO4 <=> H2NO3+ + HSO4-</span></p><p>この反応での <span class=\"chem\">HNO3</span> の役割を導き (deduce)、2 組の共役酸・塩基対を特定しなさい (identify)。</p>",
      hints: [
        // EN: Do not decide from the name “nitric acid”. Compare <span class="chem">HNO3</span> with <span class="chem">H2NO3+</span>: has it gained or lost H<sup>+</sup>?
        "「硝酸」という名前から決めてはいけません。<span class=\"chem\">HNO3</span> と <span class=\"chem\">H2NO3+</span> を比べましょう。H<sup>+</sup> を得ましたか、失いましたか。",
        // EN: Sulfuric acid is the stronger acid of the two, so it is the proton donor.
        "硫酸は 2 つのうち強いほうの酸なので、プロトン供与体です。",
      ],
      // EN: <p>A species is an acid or a base only within a given reaction. <span class="chem">H2SO4</span> donates H<sup>+</sup> and <span class="chem">HNO3</span> accepts it.</p>
      solution: "<p>化学種が酸か塩基かは、その反応の中でだけ決まります。<span class=\"chem\">H2SO4</span> が H<sup>+</sup> を与え、<span class=\"chem\">HNO3</span> がそれを受け取ります。</p>",
      // EN: <p><span class="chem">HNO3</span> accepts a proton (it becomes <span class="chem">H2NO3+</span>), so here it acts as a Brønsted–Lowry <strong>base</strong>.</p><p>Pairs: <span class="chem">H2SO4</span> (acid) / <span class="chem">HSO4-</span> (conjugate base); <span class="chem">H2NO3+</span> (conjugate acid) / <span class="chem">HNO3</span> (base).</p>
      answer: "<p><span class=\"chem\">HNO3</span> はプロトンを受け取る（<span class=\"chem\">H2NO3+</span> になる）ので、ここではブレンステッド・ローリーの<strong>塩基</strong>としてはたらきます。</p><p>対：<span class=\"chem\">H2SO4</span>（酸）/ <span class=\"chem\">HSO4-</span>（共役塩基）、<span class=\"chem\">H2NO3+</span>（共役酸）/ <span class=\"chem\">HNO3</span>（塩基）。</p>",
      markscheme: [
        // EN: HNO<sub>3</sub> is a (Brønsted–Lowry) base: it accepts a proton from H<sub>2</sub>SO<sub>4</sub>.
        "HNO<sub>3</sub> は（ブレンステッド・ローリーの）塩基である。H<sub>2</sub>SO<sub>4</sub> からプロトンを受け取る。",
        // EN: Both pairs correct: H<sub>2</sub>SO<sub>4</sub> / HSO<sub>4</sub><sup>−</sup> and H<sub>2</sub>NO<sub>3</sub><sup>+</sup> / HNO<sub>3</sub>.
        "2 組とも正しい：H<sub>2</sub>SO<sub>4</sub> / HSO<sub>4</sub><sup>−</sup> と H<sub>2</sub>NO<sub>3</sub><sup>+</sup> / HNO<sub>3</sub>。",
      ],
    },

    // ── r3-1-q011 · mcq · foundation · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q011": {
      // EN: <p>Which species is amphiprotic?</p>
      stem: "<p>プロトン両性の化学種はどれですか。</p>",
      options: [
        // EN: <span class="chem">CO3^2-</span>
        "<span class=\"chem\">CO3^2-</span>",
        // EN: <span class="chem">NH4+</span>
        "<span class=\"chem\">NH4+</span>",
        // EN: <span class="chem">Cl-</span>
        "<span class=\"chem\">Cl-</span>",
        // EN: <span class="chem">HCO3-</span>
        "<span class=\"chem\">HCO3-</span>",
      ],
      hints: [
        // EN: An amphiprotic species must be able both to donate H<sup>+</sup> (it needs an H) and to accept H<sup>+</sup> (it needs a lone pair).
        "プロトン両性の化学種は、H<sup>+</sup> を与えることができ（H が必要）、H<sup>+</sup> を受け取ることもできる（非共有電子対が必要）化学種です。",
      ],
      // EN: <p><span class="chem">HCO3-</span> can donate a proton (to form <span class="chem">CO3^2-</span>) and accept a proton (to form <span class="chem">H2CO3</span>). It is <strong>amphiprotic</strong>.</p>
      solution: "<p><span class=\"chem\">HCO3-</span> は、プロトンを与えて（<span class=\"chem\">CO3^2-</span> になる）、プロトンを受け取る（<span class=\"chem\">H2CO3</span> になる）こともできます。<strong>プロトン両性</strong>です。</p>",
      misconception: {
        // EN (option A): The carbonate ion can accept a proton, but it has no hydrogen to donate. It can only act as a base.
        "0": "炭酸イオンはプロトンを受け取れますが、与えられる水素がありません。塩基としてしかはたらけません。",
        // EN (option B): <span class="chem">NH4+</span> can donate a proton, but nitrogen has no lone pair left to accept another one. It can only act as an acid.
        "1": "<span class=\"chem\">NH4+</span> はプロトンを与えられますが、窒素にはもう 1 つプロトンを受け取る非共有電子対が残っていません。酸としてしかはたらけません。",
        // EN (option C): The chloride ion has no hydrogen to donate, so it cannot act as an acid.
        "2": "塩化物イオンには与えられる水素がないので、酸としてはたらけません。",
      },
    },

    // ── r3-1-q012 · short · exam · SL · Reactivity 3.1.3 · 2 marks
    "r3-1-q012": {
      // EN: <p>The dihydrogenphosphate ion, <span class="chem">H2PO4-</span>, is amphiprotic. Formulate two equations to show it acting as a Brønsted–Lowry acid with hydroxide ions and as a Brønsted–Lowry base with hydronium ions.</p>
      stem: "<p>リン酸二水素イオン <span class=\"chem\">H2PO4-</span> はプロトン両性です。水酸化物イオンに対してブレンステッド・ローリーの酸としてはたらく反応と、オキソニウムイオンに対してブレンステッド・ローリーの塩基としてはたらく反応を、2 つの反応式で表しなさい (formulate)。</p>",
      hints: [
        // EN: As an acid it loses one H<sup>+</sup>: one H fewer and one more negative charge.
        "酸としては H<sup>+</sup> を 1 つ失います。H が 1 つ減り、負の電荷が 1 つ増えます。",
        // EN: As a base it gains one H<sup>+</sup>: one H more and one less negative charge.
        "塩基としては H<sup>+</sup> を 1 つ得ます。H が 1 つ増え、負の電荷が 1 つ減ります。",
      ],
      // EN: <p>As an acid: <span class="chem">H2PO4- + OH- -> HPO4^2- + H2O</span></p><p>As a base: <span class="chem">H2PO4- + H3O+ -> H3PO4 + H2O</span></p>
      answer: "<p>酸として：<span class=\"chem\">H2PO4- + OH- -> HPO4^2- + H2O</span></p><p>塩基として：<span class=\"chem\">H2PO4- + H3O+ -> H3PO4 + H2O</span></p>",
      markscheme: [
        // EN: Acid: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + OH<sup>−</sup> → HPO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O (correct product charge).
        "酸：H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + OH<sup>−</sup> → HPO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O（生成物の電荷が正しい）。",
        // EN: Base: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → H<sub>3</sub>PO<sub>4</sub> + H<sub>2</sub>O. Accept equilibrium arrows, and H<sup>+</sup> for H<sub>3</sub>O<sup>+</sup>.
        "塩基：H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → H<sub>3</sub>PO<sub>4</sub> + H<sub>2</sub>O。平衡の矢印、および H<sub>3</sub>O<sup>+</sup> の代わりの H<sup>+</sup> も可。",
      ],
    },

    // ── r3-1-q013 · multi · exam · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q013": {
      // EN: <p>Which of these species are amphiprotic? Select all that apply.</p>
      stem: "<p>次の化学種のうち、プロトン両性のものはどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: <span class="chem">H2O</span>
        "<span class=\"chem\">H2O</span>",
        // EN: <span class="chem">H2PO4-</span>
        "<span class=\"chem\">H2PO4-</span>",
        // EN: <span class="chem">NH4+</span>
        "<span class=\"chem\">NH4+</span>",
        // EN: <span class="chem">SO4^2-</span>
        "<span class=\"chem\">SO4^2-</span>",
        // EN: glycine, <span class="chem">H2NCH2COOH</span>
        "グリシン <span class=\"chem\">H2NCH2COOH</span>",
      ],
      hints: [
        // EN: Check each species for a hydrogen that can be lost as H<sup>+</sup> <em>and</em> a lone pair that can accept one.
        "それぞれの化学種に、H<sup>+</sup> として失える水素<em>と</em>、H<sup>+</sup> を受け取れる非共有電子対があるかを確かめましょう。",
      ],
      // EN: <p>Water (<span class="chem">OH-</span> / <span class="chem">H3O+</span>), dihydrogenphosphate (<span class="chem">HPO4^2-</span> / <span class="chem">H3PO4</span>) and glycine (–COOH donates, –NH<sub>2</sub> accepts) can all donate and accept a proton.</p>
      solution: "<p>水（<span class=\"chem\">OH-</span> / <span class=\"chem\">H3O+</span>）、リン酸二水素イオン（<span class=\"chem\">HPO4^2-</span> / <span class=\"chem\">H3PO4</span>）、グリシン（–COOH が与え、–NH<sub>2</sub> が受け取る）は、どれもプロトンを与えることも受け取ることもできます。</p>",
      misconception: {
        // EN (option C): <span class="chem">NH4+</span> has no lone pair to accept a second proton, so it can only donate.
        "2": "<span class=\"chem\">NH4+</span> には 2 つめのプロトンを受け取る非共有電子対がないので、与えることしかできません。",
        // EN (option D): <span class="chem">SO4^2-</span> has no hydrogen to donate, so it can only accept a proton.
        "3": "<span class=\"chem\">SO4^2-</span> には与えられる水素がないので、プロトンを受け取ることしかできません。",
      },
    },

    // ── r3-1-q014 · mcq · challenge · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q014": {
      // EN: <p>The hydrogenphosphate ion, <span class="chem">HPO4^2-</span>, is amphiprotic. Which row shows the species formed when it acts as an acid and when it acts as a base?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">Acting as an acid</th><th scope="col">Acting as a base</th></tr></thead><tbody><tr><th scope="row">A</th><td><span class="chem">PO4^3-</span></td><td><span class="chem">H2PO4-</span></td></tr><tr><th scope="row">B</th><td><span class="chem">H2PO4-</span></td><td><span class="chem">PO4^3-</span></td></tr><tr><th scope="row">C</th><td><span class="chem">PO4^2-</span></td><td><span class="chem">H2PO4^2-</span></td></tr><tr><th scope="row">D</th><td><span class="chem">PO4^3-</span></td><td><span class="chem">H3PO4</span></td></tr></tbody></table></div>
      stem: "<p>リン酸水素イオン <span class=\"chem\">HPO4^2-</span> はプロトン両性です。酸としてはたらくときと塩基としてはたらくときにできる化学種を正しく示している行はどれですか。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\">酸としてはたらくとき</th><th scope=\"col\">塩基としてはたらくとき</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td><span class=\"chem\">PO4^3-</span></td><td><span class=\"chem\">H2PO4-</span></td></tr><tr><th scope=\"row\">B</th><td><span class=\"chem\">H2PO4-</span></td><td><span class=\"chem\">PO4^3-</span></td></tr><tr><th scope=\"row\">C</th><td><span class=\"chem\">PO4^2-</span></td><td><span class=\"chem\">H2PO4^2-</span></td></tr><tr><th scope=\"row\">D</th><td><span class=\"chem\">PO4^3-</span></td><td><span class=\"chem\">H3PO4</span></td></tr></tbody></table></div>",
      options: [
        // EN: B
        "B",
        // EN: C
        "C",
        // EN: A
        "A",
        // EN: D
        "D",
      ],
      hints: [
        // EN: Change the hydrogen count by one and the charge by one, in the matching direction.
        "水素の数を 1 つ、電荷を 1 つ、対応する向きに変えましょう。",
      ],
      // EN: <div class="worked__math"><span class="chem">HPO4^2- -> PO4^3- + H+</span> (acid)</div><div class="worked__math"><span class="chem">HPO4^2- + H+ -> H2PO4-</span> (base)</div><p>So row <strong>A</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">HPO4^2- -> PO4^3- + H+</span>（酸）</div><div class=\"worked__math\"><span class=\"chem\">HPO4^2- + H+ -> H2PO4-</span>（塩基）</div><p>したがって、<strong>A</strong> の行です。</p>",
      misconception: {
        // EN (option A): The columns are swapped. An acid <em>loses</em> H<sup>+</sup>, so it ends up with fewer hydrogens; a base gains H<sup>+</sup>.
        "0": "列が入れかわっています。酸は H<sup>+</sup> を<em>失う</em>ので水素が減り、塩基は H<sup>+</sup> を得ます。",
        // EN (option B): The hydrogen counts are right but the charges are not. Losing H<sup>+</sup> makes the charge one more negative; gaining H<sup>+</sup> makes it one less negative.
        "1": "水素の数は合っていますが、電荷が合っていません。H<sup>+</sup> を失うと電荷は負の方向に 1 つ大きくなり、H<sup>+</sup> を得ると 1 つ小さくなります。",
        // EN (option D): <span class="chem">H3PO4</span> is two protons away from <span class="chem">HPO4^2-</span>. Acting as a base, it gains only one.
        "3": "<span class=\"chem\">H3PO4</span> は <span class=\"chem\">HPO4^2-</span> からプロトン 2 つ分はなれています。塩基としてはたらくときは、1 つしか得ません。",
      },
    },

    // ── r3-1-q015 · numeric · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q015": {
      // EN: <p>A solution has [H<sup>+</sup>] = 4.7 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>. Calculate its pH. Give your answer to 2 decimal places.</p>
      stem: "<p>ある溶液の [H<sup>+</sup>] = 4.7 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span> です。その pH を計算しなさい (calculate)。答えは小数第 2 位まで求めなさい。</p>",
      hints: [
        // EN: pH = −log<sub>10</sub>[H<sup>+</sup>].
        "pH = −log<sub>10</sub>[H<sup>+</sup>]。",
        // EN: The answer is between 2 and 3.
        "答えは 2 と 3 の間になります。",
      ],
      // EN: <div class="worked__math">pH = −log<sub>10</sub>(4.7 × 10<sup>−3</sup>) = 2.3279…</div><p>pH = <strong>2.33</strong></p>
      solution: "<div class=\"worked__math\">pH = −log<sub>10</sub>(4.7 × 10<sup>−3</sup>) = 2.3279…</div><p>pH = <strong>2.33</strong></p>",
    },

    // ── r3-1-q016 · numeric · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q016": {
      // EN: <p>A sample of tomato juice has a pH of 5.62. Calculate [H<sup>+</sup>] in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>あるトマトジュースの試料の pH は 5.62 です。[H<sup>+</sup>] を <span class=\"unit\">mol dm-3</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: [H<sup>+</sup>] = 10<sup>−pH</sup>. Do not forget the minus sign.
        "[H<sup>+</sup>] = 10<sup>−pH</sup>。マイナス符号を忘れないでください。",
        // EN: The answer is between 10<sup>−5</sup> and 10<sup>−6</sup>.
        "答えは 10<sup>−5</sup> と 10<sup>−6</sup> の間になります。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−5.62</sup> = 2.40 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><p>Accept 2.4 × 10<sup>−6</sup> <span class="unit">mol dm-3</span>.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−5.62</sup> = 2.40 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><p>2.4 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span> も可。</p>",
    },

    // ── r3-1-q017 · mcq · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q017": {
      // EN: <p>Solution X has a pH of 3. Solution Y has a pH of 5. How does [H<sup>+</sup>] in X compare with [H<sup>+</sup>] in Y?</p>
      stem: "<p>溶液 X の pH は 3、溶液 Y の pH は 5 です。X の [H<sup>+</sup>] は、Y の [H<sup>+</sup>] と比べてどうなりますか。</p>",
      options: [
        // EN: [H<sup>+</sup>] in X is 2 times greater.
        "X の [H<sup>+</sup>] は 2 倍大きい。",
        // EN: [H<sup>+</sup>] in X is 100 times smaller.
        "X の [H<sup>+</sup>] は 100 分の 1 である。",
        // EN: [H<sup>+</sup>] in X is 100 times greater.
        "X の [H<sup>+</sup>] は 100 倍大きい。",
        // EN: [H<sup>+</sup>] in X is 5/3 times greater.
        "X の [H<sup>+</sup>] は 5/3 倍大きい。",
      ],
      hints: [
        // EN: Each pH unit is a tenfold change in [H<sup>+</sup>].
        "pH が 1 ちがうと、[H<sup>+</sup>] は 10 倍ちがいます。",
      ],
      // EN: <p>The pH values differ by 2, so the concentrations differ by 10<sup>2</sup> = 100. X has the lower pH, so its [H<sup>+</sup>] is <strong>100 times greater</strong>.</p>
      solution: "<p>pH の差は 2 なので、濃度は 10<sup>2</sup> = 100 倍ちがいます。X のほうが pH が低いので、[H<sup>+</sup>] は<strong> 100 倍大きい</strong>です。</p>",
      misconception: {
        // EN (option A): pH is a logarithmic scale. A difference of 2 pH units is not a factor of 2.
        "0": "pH は対数目盛りです。pH が 2 ちがっても、2 倍ではありません。",
        // EN (option B): A <em>lower</em> pH means a <em>higher</em> [H<sup>+</sup>]. X has the lower pH.
        "1": "pH が<em>低い</em>ほど [H<sup>+</sup>] は<em>高く</em>なります。X のほうが pH が低いのです。",
        // EN (option D): You cannot divide pH values to compare concentrations. Each pH unit is a factor of 10.
        "3": "pH の値を割り算しても、濃度は比べられません。pH が 1 ちがうと 10 倍ちがいます。",
      },
    },

    // ── r3-1-q018 · mcq · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q018": {
      // EN: <p>A student wants to measure the pH of a colourless solution to 2 decimal places. What should the student use?</p>
      stem: "<p>生徒が、無色の溶液の pH を小数第 2 位まで測りたいと考えています。何を使うべきですか。</p>",
      options: [
        // EN: Universal indicator paper and a colour chart.
        "万能指示薬の試験紙と色見本。",
        // EN: Red and blue litmus paper.
        "赤と青のリトマス紙。",
        // EN: A thermometer, because neutralization is exothermic.
        "中和は発熱反応なので、温度計。",
        // EN: A calibrated pH meter.
        "校正した pH メーター。",
      ],
      hints: [
        // EN: Which instrument gives a numerical reading?
        "数値で読み取れる器具はどれですか。",
      ],
      // EN: <p>A <strong>pH meter</strong>, calibrated with buffer solutions of known pH, reads pH to 1 or 2 decimal places. Universal indicator is quicker but only gives an approximate value.</p>
      solution: "<p>pH のわかっている緩衝液で校正した <strong>pH メーター</strong>なら、pH を小数第 1 位か第 2 位まで読み取れます。万能指示薬は手早いですが、おおよその値しかわかりません。</p>",
      misconception: {
        // EN (option A): Universal indicator gives the pH only to about the nearest whole number, by comparing colours.
        "0": "万能指示薬は、色を比べて、およそ最も近い整数までの pH しか示しません。",
        // EN (option B): Litmus shows only whether a solution is acidic or alkaline. It gives no pH value.
        "1": "リトマス紙でわかるのは、溶液が酸性かアルカリ性かだけです。pH の値はわかりません。",
        // EN (option C): A thermometer measures temperature, not pH. A temperature change does not tell you the pH of a solution.
        "2": "温度計は温度を測るもので、pH は測れません。温度変化から溶液の pH はわかりません。",
      },
    },

    // ── r3-1-q019 · mcq · exam · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q019": {
      // EN: <p>10.0 <span class="unit">cm3</span> of hydrochloric acid with pH 1.00 is diluted with water to a total volume of 1.00 <span class="unit">dm3</span>. What is the pH of the diluted solution?</p>
      stem: "<p>pH 1.00 の塩酸 10.0 <span class=\"unit\">cm3</span> を、水で全体積 1.00 <span class=\"unit\">dm3</span> にうすめます。うすめた溶液の pH はいくつですか。</p>",
      options: [
        // EN: 1.00
        "1.00",
        // EN: 2.00
        "2.00",
        // EN: 3.00
        "3.00",
        // EN: −3.00
        "−3.00",
      ],
      hints: [
        // EN: By what factor has the volume increased?
        "体積は何倍になりましたか。",
        // EN: Each tenfold dilution of a strong acid raises the pH by 1.
        "強酸を 10 倍にうすめるごとに、pH は 1 上がります。",
      ],
      // EN: <p>The volume increases from 10.0 <span class="unit">cm3</span> to 1000 <span class="unit">cm3</span>: a factor of 100. [H<sup>+</sup>] falls from 0.100 to 1.00 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>, so the pH rises by 2, to <strong>3.00</strong>.</p>
      solution: "<p>体積は 10.0 <span class=\"unit\">cm3</span> から 1000 <span class=\"unit\">cm3</span> に、100 倍になります。[H<sup>+</sup>] は 0.100 から 1.00 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span> に下がるので、pH は 2 上がって <strong>3.00</strong> になります。</p>",
      misconception: {
        // EN (option A): Dilution lowers [H<sup>+</sup>], so the pH must change. Strength (full ionization) does not change, but concentration does.
        "0": "うすめると [H<sup>+</sup>] が下がるので、pH は変わるはずです。強さ（完全電離）は変わりませんが、濃度は変わります。",
        // EN (option B): That is a tenfold dilution. 10.0 <span class="unit">cm3</span> to 1000 <span class="unit">cm3</span> is a hundredfold dilution.
        "1": "それは 10 倍の希釈です。10.0 <span class=\"unit\">cm3</span> から 1000 <span class=\"unit\">cm3</span> は 100 倍の希釈です。",
        // EN (option D): A pH below zero would need [H<sup>+</sup>] greater than 1 <span class="unit">mol dm-3</span>. Diluting makes [H<sup>+</sup>] smaller, so the pH goes up.
        "3": "pH が 0 より小さくなるには、[H<sup>+</sup>] が 1 <span class=\"unit\">mol dm-3</span> より大きくなければなりません。うすめると [H<sup>+</sup>] は小さくなるので、pH は上がります。",
      },
    },

    // ── r3-1-q020 · numeric · exam · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q020": {
      // EN: <p>A solution of hydrochloric acid has a pH of 1.35. Calculate the concentration of the hydrochloric acid, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>ある塩酸の pH は 1.35 です。この塩酸の濃度を <span class=\"unit\">mol dm-3</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: HCl is a strong acid, so its concentration equals [H<sup>+</sup>].
        "HCl は強酸なので、その濃度は [H<sup>+</sup>] に等しくなります。",
        // EN: [H<sup>+</sup>] = 10<sup>−1.35</sup>.
        "[H<sup>+</sup>] = 10<sup>−1.35</sup>。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−1.35</sup> = 0.0447 <span class="unit">mol dm-3</span></div><p>HCl is fully ionized, so <i>c</i>(HCl) = <strong>0.045 <span class="unit">mol dm-3</span></strong> (0.0447).</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−1.35</sup> = 0.0447 <span class=\"unit\">mol dm-3</span></div><p>HCl は完全に電離しているので、<i>c</i>(HCl) = <strong>0.045 <span class=\"unit\">mol dm-3</span></strong>（0.0447）です。</p>",
    },

    // ── r3-1-q021 · numeric · challenge · SL · Reactivity 3.1.4 · 2 marks
    "r3-1-q021": {
      // EN: <p>Equal volumes of two solutions of nitric acid are mixed. One has a pH of 2.00 and the other a pH of 4.00. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>硝酸の溶液 2 つを、同じ体積ずつ混ぜます。一方の pH は 2.00、もう一方の pH は 4.00 です。混合した溶液の pH を計算しなさい (calculate)。答えは小数第 2 位まで求めなさい。</p>",
      hints: [
        // EN: You cannot average pH values. Convert each pH to [H<sup>+</sup>] first.
        "pH の値は平均できません。先に、それぞれの pH を [H<sup>+</sup>] に直します。",
        // EN: Mixing equal volumes halves each concentration. Add the two halved concentrations, then take −log<sub>10</sub>.
        "同じ体積を混ぜると、それぞれの濃度は半分になります。半分になった 2 つの濃度を足してから、−log<sub>10</sub> をとります。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> and 1.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">after mixing: [H<sup>+</sup>] = (0.0100 + 0.000100) / 2 = 0.00505 <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(0.00505) = 2.2967… = <strong>2.30</strong></div><p>The average of the two pH values, 3.00, is wrong: the more acidic solution dominates because pH is a log scale.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> と 1.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">混合後：[H<sup>+</sup>] = (0.0100 + 0.000100) / 2 = 0.00505 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(0.00505) = 2.2967… = <strong>2.30</strong></div><p>2 つの pH の平均 3.00 は誤りです。pH は対数目盛りなので、より酸性の強い溶液の影響が大きくなります。</p>",
    },

    // ── r3-1-q022 · mcq · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q022": {
      // EN: <p>A solution at 298 K has [H<sup>+</sup>] = 1.0 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>. What is [OH<sup>−</sup>]?</p>
      stem: "<p>298 K で、ある溶液の [H<sup>+</sup>] = 1.0 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span> です。[OH<sup>−</sup>] はいくつですか。</p>",
      options: [
        // EN: 1.0 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>
        "1.0 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span>",
        // EN: 1.0 × 10<sup>−17</sup> <span class="unit">mol dm-3</span>
        "1.0 × 10<sup>−17</sup> <span class=\"unit\">mol dm-3</span>",
        // EN: 1.0 × 10<sup>11</sup> <span class="unit">mol dm-3</span>
        "1.0 × 10<sup>11</sup> <span class=\"unit\">mol dm-3</span>",
        // EN: 1.0 × 10<sup>−11</sup> <span class="unit">mol dm-3</span>
        "1.0 × 10<sup>−11</sup> <span class=\"unit\">mol dm-3</span>",
      ],
      hints: [
        // EN: <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> at 298 K.
        "298 K で <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> です。",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 1.0 × 10<sup>−3</sup> = <strong>1.0 × 10<sup>−11</sup> <span class="unit">mol dm-3</span></strong></div>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 1.0 × 10<sup>−3</sup> = <strong>1.0 × 10<sup>−11</sup> <span class=\"unit\">mol dm-3</span></strong></div>",
      misconception: {
        // EN (option A): [H<sup>+</sup>] and [OH<sup>−</sup>] are equal only in a neutral solution. This solution is acidic.
        "0": "[H<sup>+</sup>] と [OH<sup>−</sup>] が等しいのは、中性の溶液のときだけです。この溶液は酸性です。",
        // EN (option B): You multiplied <i>K</i><sub>w</sub> by [H<sup>+</sup>]. Rearrange <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] and divide.
        "1": "<i>K</i><sub>w</sub> に [H<sup>+</sup>] を掛けています。<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] を変形して、割り算をします。",
        // EN (option C): You divided the wrong way round. A concentration of 10<sup>11</sup> <span class="unit">mol dm-3</span> is impossible.
        "2": "割り算の向きが逆です。10<sup>11</sup> <span class=\"unit\">mol dm-3</span> という濃度はありえません。",
      },
    },

    // ── r3-1-q023 · numeric · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q023": {
      // EN: <p>Calculate the pH of 0.020 <span class="unit">mol dm-3</span> sodium hydroxide solution at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>0.020 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウム水溶液の 298 K での pH を計算しなさい (calculate)。答えは小数第 2 位まで求めなさい。</p>",
      hints: [
        // EN: NaOH is a strong base: [OH<sup>−</sup>] = 0.020 <span class="unit">mol dm-3</span>.
        "NaOH は強塩基なので、[OH<sup>−</sup>] = 0.020 <span class=\"unit\">mol dm-3</span> です。",
        // EN: [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020. Then pH = −log<sub>10</sub>[H<sup>+</sup>].
        "[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020。そのあと pH = −log<sub>10</sub>[H<sup>+</sup>]。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020 = 5.0 × 10<sup>−13</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(5.0 × 10<sup>−13</sup>) = 12.30</div><p>pH = <strong>12.30</strong></p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020 = 5.0 × 10<sup>−13</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(5.0 × 10<sup>−13</sup>) = 12.30</div><p>pH = <strong>12.30</strong></p>",
    },

    // ── r3-1-q024 · order · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q024": {
      // EN: <p>Put these steps in order to calculate the pH of a solution of a strong base, such as potassium hydroxide, of known concentration.</p>
      stem: "<p>水酸化カリウムのような強塩基の水溶液（濃度はわかっている）の pH を計算する手順を、順に並べなさい。</p>",
      options: [
        // EN: Write [OH<sup>−</sup>] equal to the concentration of the base.
        "[OH<sup>−</sup>] を塩基の濃度に等しいとおく。",
        // EN: Divide <i>K</i><sub>w</sub> (1.00 × 10<sup>−14</sup>) by [OH<sup>−</sup>] to find [H<sup>+</sup>].
        "<i>K</i><sub>w</sub>（1.00 × 10<sup>−14</sup>）を [OH<sup>−</sup>] で割って、[H<sup>+</sup>] を求める。",
        // EN: Calculate pH = −log<sub>10</sub>[H<sup>+</sup>].
        "pH = −log<sub>10</sub>[H<sup>+</sup>] を計算する。",
        // EN: Round to 2 decimal places and check that the pH is above 7.
        "小数第 2 位まで丸め、pH が 7 より大きいことを確かめる。",
      ],
      hints: [
        // EN: You need [H<sup>+</sup>] before you can use the pH equation.
        "pH の式を使う前に、[H<sup>+</sup>] が必要です。",
      ],
      // EN: <p>A strong base gives [OH<sup>−</sup>] directly. <i>K</i><sub>w</sub> converts it to [H<sup>+</sup>], and then pH = −log<sub>10</sub>[H<sup>+</sup>]. An alkaline solution must have pH above 7 at 298 K.</p>
      solution: "<p>強塩基からは [OH<sup>−</sup>] がそのままわかります。<i>K</i><sub>w</sub> を使って [H<sup>+</sup>] に直し、pH = −log<sub>10</sub>[H<sup>+</sup>] を計算します。アルカリ性の溶液の pH は、298 K で 7 より大きくなるはずです。</p>",
    },

    // ── r3-1-q025 · numeric · exam · SL · Reactivity 3.1.5 · 2 marks
    "r3-1-q025": {
      // EN: <p>Calculate the pH of 0.0035 <span class="unit">mol dm-3</span> lithium hydroxide solution at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>0.0035 <span class=\"unit\">mol dm-3</span> の水酸化リチウム水溶液の 298 K での pH を計算しなさい (calculate)。答えは小数第 2 位まで求めなさい。</p>",
      hints: [
        // EN: LiOH is a group 1 hydroxide, so it is a strong base.
        "LiOH は 1 族の水酸化物なので、強塩基です。",
        // EN: Find [H<sup>+</sup>] from <i>K</i><sub>w</sub>, then the pH.
        "<i>K</i><sub>w</sub> から [H<sup>+</sup>] を求め、そのあと pH を求めます。",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = 0.0035 <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0035 = 2.86 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(2.86 × 10<sup>−12</sup>) = 11.544… = <strong>11.54</strong></div>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = 0.0035 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0035 = 2.86 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(2.86 × 10<sup>−12</sup>) = 11.544… = <strong>11.54</strong></div>",
    },

    // ── r3-1-q026 · mcq · exam · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q026": {
      // EN: <p>A few drops of concentrated sodium hydroxide solution are added to pure water at 298 K. What happens to [H<sup>+</sup>] and to <i>K</i><sub>w</sub>?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">[H<sup>+</sup>]</th><th scope="col"><i>K</i><sub>w</sub></th></tr></thead><tbody><tr><th scope="row">A</th><td>decreases</td><td>stays the same</td></tr><tr><th scope="row">B</th><td>stays the same</td><td>increases</td></tr><tr><th scope="row">C</th><td>decreases</td><td>decreases</td></tr><tr><th scope="row">D</th><td>falls to zero</td><td>stays the same</td></tr></tbody></table></div>
      stem: "<p>298 K の純粋な水に、濃い水酸化ナトリウム水溶液を数滴加えます。[H<sup>+</sup>] と <i>K</i><sub>w</sub> はどうなりますか。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\">[H<sup>+</sup>]</th><th scope=\"col\"><i>K</i><sub>w</sub></th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>減る</td><td>変わらない</td></tr><tr><th scope=\"row\">B</th><td>変わらない</td><td>増える</td></tr><tr><th scope=\"row\">C</th><td>減る</td><td>減る</td></tr><tr><th scope=\"row\">D</th><td>ゼロになる</td><td>変わらない</td></tr></tbody></table></div>",
      options: [
        // EN: B
        "B",
        // EN: C
        "C",
        // EN: A
        "A",
        // EN: D
        "D",
      ],
      hints: [
        // EN: <i>K</i><sub>w</sub> is a constant at a given temperature. If [OH<sup>−</sup>] goes up, what must happen to [H<sup>+</sup>]?
        "<i>K</i><sub>w</sub> は、一定の温度では定数です。[OH<sup>−</sup>] が増えたら、[H<sup>+</sup>] はどうなるはずですか。",
      ],
      // EN: <p>[OH<sup>−</sup>] increases. Because <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] is constant at 298 K, [H<sup>+</sup>] must decrease. <i>K</i><sub>w</sub> itself does not change: row <strong>A</strong>.</p>
      solution: "<p>[OH<sup>−</sup>] は増えます。<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] は 298 K で一定なので、[H<sup>+</sup>] は減るはずです。<i>K</i><sub>w</sub> 自体は変わりません。<strong>A</strong> の行です。</p>",
      misconception: {
        // EN (option A): Adding OH<sup>−</sup> cannot leave [H<sup>+</sup>] unchanged, because the product [H<sup>+</sup>][OH<sup>−</sup>] must stay equal to <i>K</i><sub>w</sub>.
        "0": "OH<sup>−</sup> を加えたとき、[H<sup>+</sup>] が変わらないことはありません。積 [H<sup>+</sup>][OH<sup>−</sup>] は <i>K</i><sub>w</sub> に等しいままだからです。",
        // EN (option B): <i>K</i><sub>w</sub> depends only on temperature. At 298 K it stays 1.00 × 10<sup>−14</sup>.
        "1": "<i>K</i><sub>w</sub> は温度だけで決まります。298 K では 1.00 × 10<sup>−14</sup> のままです。",
        // EN (option D): Every aqueous solution contains some H<sup>+</sup>. [H<sup>+</sup>] becomes very small, but never zero.
        "3": "水溶液にはどれも H<sup>+</sup> が少し含まれています。[H<sup>+</sup>] はとても小さくなりますが、ゼロにはなりません。",
      },
    },

    // ── r3-1-q027 · multi · exam · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q027": {
      // EN: <p>Which statements about pure water at 298 K are correct? Select all that apply.</p>
      stem: "<p>298 K の純粋な水について、正しい記述はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: [H<sup>+</sup>] = [OH<sup>−</sup>]
        "[H<sup>+</sup>] = [OH<sup>−</sup>]",
        // EN: [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class="unit">mol dm-3</span>
        "[H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class=\"unit\">mol dm-3</span>",
        // EN: It contains no ions.
        "イオンを含まない。",
        // EN: <i>K</i><sub>w</sub> = [H<sup>+</sup>] + [OH<sup>−</sup>]
        "<i>K</i><sub>w</sub> = [H<sup>+</sup>] + [OH<sup>−</sup>]",
        // EN: Its pH is 7.00.
        "pH は 7.00 である。",
      ],
      hints: [
        // EN: Water ionizes to give equal amounts of H<sup>+</sup> and OH<sup>−</sup>. Use <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup>.
        "水が電離すると、H<sup>+</sup> と OH<sup>−</sup> が同じ量だけできます。<i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup> を使います。",
      ],
      // EN: <p>In pure water [H<sup>+</sup>] = [OH<sup>−</sup>], so [H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup> and [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class="unit">mol dm-3</span>. pH = 7.00. <i>K</i><sub>w</sub> is a product, and water does contain a few ions.</p>
      solution: "<p>純粋な水では [H<sup>+</sup>] = [OH<sup>−</sup>] なので、[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup> となり、[H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class=\"unit\">mol dm-3</span> です。pH = 7.00 です。<i>K</i><sub>w</sub> は積であり、水にはわずかなイオンが含まれています。</p>",
      misconception: {
        // EN (option C): Water ionizes slightly (<span class="chem">H2O <=> H+ + OH-</span>), so pure water contains a small concentration of ions.
        "2": "水はごくわずかに電離する（<span class=\"chem\">H2O <=> H+ + OH-</span>）ので、純粋な水にも少しのイオンが含まれています。",
        // EN (option D): <i>K</i><sub>w</sub> is the <em>product</em> of the two concentrations, not their sum.
        "3": "<i>K</i><sub>w</sub> は 2 つの濃度の<em>積</em>であり、和ではありません。",
      },
    },

    // ── r3-1-q028 · numeric · challenge · SL · Reactivity 3.1.5 · 2 marks
    "r3-1-q028": {
      // EN: <p>In a solution at 298 K, [OH<sup>−</sup>] is exactly 1000 times greater than [H<sup>+</sup>]. Calculate the pH of the solution.</p>
      stem: "<p>298 K のある溶液では、[OH<sup>−</sup>] が [H<sup>+</sup>] のちょうど 1000 倍です。この溶液の pH を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Write [OH<sup>−</sup>] = 1000[H<sup>+</sup>] and substitute into <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>].
        "[OH<sup>−</sup>] = 1000[H<sup>+</sup>] と書いて、<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] に代入します。",
        // EN: You get 1000[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup>. Solve for [H<sup>+</sup>].
        "1000[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup> になります。これを [H<sup>+</sup>] について解きます。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] × 1000[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup></div><div class="worked__math">[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−17</sup>, so [H<sup>+</sup>] = 3.16 × 10<sup>−9</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(3.16 × 10<sup>−9</sup>) = <strong>8.50</strong></div><p>Check: pH is above 7, as it must be when [OH<sup>−</sup>] &gt; [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] × 1000[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup></div><div class=\"worked__math\">[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−17</sup> なので、[H<sup>+</sup>] = 3.16 × 10<sup>−9</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(3.16 × 10<sup>−9</sup>) = <strong>8.50</strong></div><p>確かめ：pH は 7 より大きくなっています。[OH<sup>−</sup>] &gt; [H<sup>+</sup>] のときは、そうなるはずです。</p>",
    },

    // ── r3-1-q029 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q029": {
      // EN: <p>Which of these is a weak acid?</p>
      stem: "<p>次のうち、弱酸はどれですか。</p>",
      options: [
        // EN: <span class="chem">HNO3</span>
        "<span class=\"chem\">HNO3</span>",
        // EN: <span class="chem">HBr</span>
        "<span class=\"chem\">HBr</span>",
        // EN: <span class="chem">H2SO4</span>
        "<span class=\"chem\">H2SO4</span>",
        // EN: <span class="chem">CH3COOH</span>
        "<span class=\"chem\">CH3COOH</span>",
      ],
      hints: [
        // EN: The strong acids to know are HCl, HBr, HI, <span class="chem">HNO3</span> and <span class="chem">H2SO4</span>.
        "知っておくべき強酸は、HCl、HBr、HI、<span class=\"chem\">HNO3</span>、<span class=\"chem\">H2SO4</span> です。",
      ],
      // EN: <p>Ethanoic acid, <span class="chem">CH3COOH</span>, is a weak acid: only a small fraction of its molecules ionize in water. The others are strong acids.</p>
      solution: "<p>エタン酸 <span class=\"chem\">CH3COOH</span> は弱酸です。水中で電離する分子はごく一部だけです。ほかは強酸です。</p>",
      misconception: {
        // EN (option A): Nitric acid is one of the strong acids: it is completely ionized in water.
        "0": "硝酸は強酸の 1 つで、水中で完全に電離します。",
        // EN (option B): Hydrobromic acid is a strong acid, like HCl and HI.
        "1": "臭化水素酸は、HCl や HI と同じ強酸です。",
        // EN (option C): Sulfuric acid is a strong acid: its first proton is completely ionized.
        "2": "硫酸は強酸です。1 つめのプロトンは完全に電離します。",
      },
    },

    // ── r3-1-q030 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q030": {
      // EN: <p>What does it mean to say that hydrochloric acid is a <strong>strong</strong> acid?</p>
      stem: "<p>塩酸が<strong>強</strong>酸であるとは、どういう意味ですか。</p>",
      options: [
        // EN: It is completely ionized in aqueous solution.
        "水溶液中で完全に電離している。",
        // EN: It has a high concentration.
        "濃度が高い。",
        // EN: It always has a pH below 1.
        "pH がいつも 1 より小さい。",
        // EN: It reacts with metals.
        "金属と反応する。",
      ],
      hints: [
        // EN: Strength describes the extent of ionization.
        "強さは、電離の程度を表します。",
      ],
      // EN: <p>A strong acid is <strong>completely ionized</strong> in aqueous solution: <span class="chem">HCl + H2O -> H3O+ + Cl-</span> goes to completion.</p>
      solution: "<p>強酸は、水溶液中で<strong>完全に電離</strong>しています。<span class=\"chem\">HCl + H2O -> H3O+ + Cl-</span> は最後まで進みます。</p>",
      misconception: {
        // EN (option B): Concentration is how much acid is dissolved per dm<sup>3</sup>. Strength is about the extent of ionization. A strong acid can be very dilute.
        "1": "濃度は、1 dm<sup>3</sup> あたりにどれだけの酸が溶けているかです。強さは電離の程度のことです。強酸でも、とてもうすいことがあります。",
        // EN (option C): The pH depends on concentration too: 0.0010 <span class="unit">mol dm-3</span> HCl is a strong acid with pH 3.00.
        "2": "pH は濃度にも左右されます。0.0010 <span class=\"unit\">mol dm-3</span> の HCl は強酸ですが、pH は 3.00 です。",
        // EN (option D): Weak acids react with reactive metals too, only more slowly at the same concentration.
        "3": "弱酸も反応性の高い金属と反応します。同じ濃度では、反応が遅いだけです。",
      },
    },

    // ── r3-1-q031 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q031": {
      // EN: <p>Which base is a strong base?</p>
      stem: "<p>強塩基はどれですか。</p>",
      options: [
        // EN: <span class="chem">NH3</span>
        "<span class=\"chem\">NH3</span>",
        // EN: <span class="chem">KOH</span>
        "<span class=\"chem\">KOH</span>",
        // EN: <span class="chem">CH3NH2</span>
        "<span class=\"chem\">CH3NH2</span>",
        // EN: <span class="chem">H2O</span>
        "<span class=\"chem\">H2O</span>",
      ],
      hints: [
        // EN: The strong bases you need to know are the group 1 hydroxides.
        "知っておくべき強塩基は、1 族の水酸化物です。",
      ],
      // EN: <p>Potassium hydroxide is a group 1 hydroxide. It is completely dissociated into <span class="chem">K+</span> and <span class="chem">OH-</span> in water, so it is a <strong>strong base</strong>.</p>
      solution: "<p>水酸化カリウムは 1 族の水酸化物です。水中で <span class=\"chem\">K+</span> と <span class=\"chem\">OH-</span> に完全に解離するので、<strong>強塩基</strong>です。</p>",
      misconception: {
        // EN (option A): Ammonia reacts with water only partly (<span class="chem">NH3 + H2O <=> NH4+ + OH-</span>). It is a weak base.
        "0": "アンモニアは水とごく一部しか反応しません（<span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span>）。弱塩基です。",
        // EN (option C): Methylamine, like ammonia, accepts protons from water only partly. It is a weak base.
        "2": "メチルアミンも、アンモニアと同じように、水からプロトンをごく一部しか受け取りません。弱塩基です。",
        // EN (option D): Water can act as a base, but only very weakly.
        "3": "水は塩基としてもはたらけますが、とても弱い塩基です。",
      },
    },

    // ── r3-1-q032 · mcq · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q032": {
      // EN: <p>Separate 50.0 <span class="unit">cm3</span> samples of 0.10 <span class="unit">mol dm-3</span> hydrochloric acid and 0.10 <span class="unit">mol dm-3</span> ethanoic acid each react with an excess of magnesium ribbon. Which is the <strong>same</strong> for both acids?</p>
      stem: "<p>0.10 <span class=\"unit\">mol dm-3</span> の塩酸と 0.10 <span class=\"unit\">mol dm-3</span> のエタン酸を 50.0 <span class=\"unit\">cm3</span> ずつ別々にとり、それぞれ過剰のマグネシウムリボンと反応させます。2 つの酸で<strong>同じ</strong>になるものはどれですか。</p>",
      options: [
        // EN: The total volume of hydrogen produced.
        "発生する水素の全体積。",
        // EN: The initial rate of reaction.
        "反応の初速度。",
        // EN: The pH before the magnesium is added.
        "マグネシウムを加える前の pH。",
        // EN: The electrical conductivity of the acid.
        "酸の電気伝導率。",
      ],
      hints: [
        // EN: The two samples contain the same amount (in mol) of acid. What happens to the weak acid equilibrium as H<sup>+</sup> is used up?
        "2 つの試料に含まれる酸の物質量 (mol) は同じです。H<sup>+</sup> が消費されると、弱酸の平衡はどうなりますか。",
      ],
      // EN: <p>Both samples contain 0.0050 mol of acid. As magnesium removes H<sup>+</sup>, the ethanoic acid equilibrium shifts to the right and more molecules ionize, until all the acid has reacted. So the <strong>total volume of hydrogen is the same</strong>; it is just produced more slowly by the weak acid.</p>
      solution: "<p>どちらの試料にも 0.0050 mol の酸が含まれています。マグネシウムが H<sup>+</sup> を取り除くにつれて、エタン酸の平衡は右に移動し、さらに多くの分子が電離して、酸がすべて反応するまで続きます。そのため、<strong>発生する水素の全体積は同じ</strong>です。弱酸では、ただゆっくり発生するだけです。</p>",
      misconception: {
        // EN (option B): The rate depends on [H<sup>+</sup>], which is much higher in the strong acid. HCl reacts faster.
        "1": "反応の速さは [H<sup>+</sup>] に左右され、強酸のほうがずっと高くなります。HCl のほうが速く反応します。",
        // EN (option C): At the same concentration the strong acid has the higher [H<sup>+</sup>], so the lower pH.
        "2": "同じ濃度では、強酸のほうが [H<sup>+</sup>] が高いので、pH は低くなります。",
        // EN (option D): The strong acid has many more ions in solution, so it conducts better.
        "3": "強酸のほうが溶液中のイオンがずっと多いので、電気をよく通します。",
      },
    },

    // ── r3-1-q033 · short · exam · SL · Reactivity 3.1.6 · 3 marks
    "r3-1-q033": {
      // EN: <p>You are given two unlabelled bottles. One contains 0.10 <span class="unit">mol dm-3</span> hydrochloric acid and the other 0.10 <span class="unit">mol dm-3</span> ethanoic acid. Describe <strong>two</strong> tests that would tell them apart. For each, state the result for hydrochloric acid and give the reason.</p>
      stem: "<p>ラベルのない 2 本のびんがあります。一方には 0.10 <span class=\"unit\">mol dm-3</span> の塩酸、もう一方には 0.10 <span class=\"unit\">mol dm-3</span> のエタン酸が入っています。この 2 つを見分けられる試験を<strong> 2 つ</strong>記述しなさい (describe)。それぞれについて、塩酸での結果を述べ (state)、その理由を答えなさい。</p>",
      hints: [
        // EN: Which properties depend on [H<sup>+</sup>] or on the number of ions in solution?
        "[H<sup>+</sup>] や溶液中のイオンの数に左右される性質はどれですか。",
        // EN: Do not use total volume of gas or the volume of alkali needed: those are the same for both.
        "気体の全体積や、必要なアルカリの体積は使わないでください。2 つで同じになるからです。",
      ],
      // EN: <p>Test 1: measure the pH with a pH meter (or universal indicator). Hydrochloric acid has the lower pH.</p><p>Test 2: measure the electrical conductivity, or add a piece of magnesium (or calcium carbonate) and compare the rate of bubbling. Hydrochloric acid has the higher conductivity and reacts faster.</p><p>Reason: HCl is a strong acid and is completely ionized, so at the same concentration it has a higher [H<sup>+</sup>] (and more ions) than ethanoic acid, which is only partly ionized.</p>
      answer: "<p>試験 1：pH メーター（または万能指示薬）で pH を測る。塩酸のほうが pH が低い。</p><p>試験 2：電気伝導率を測る、またはマグネシウム（または炭酸カルシウム）を入れて泡の出方の速さを比べる。塩酸のほうが電気伝導率が高く、反応が速い。</p><p>理由：HCl は強酸で完全に電離しているので、同じ濃度なら、一部しか電離していないエタン酸より [H<sup>+</sup>] が高く（イオンも多く）なる。</p>",
      markscheme: [
        // EN: One valid test with the correct result for HCl: lower pH (pH meter or universal indicator).
        "HCl について正しい結果が出る有効な試験が 1 つ：pH がより低い（pH メーターまたは万能指示薬）。",
        // EN: A second valid test with the correct result for HCl: higher conductivity, or faster rate of gas production with Mg / CaCO<sub>3</sub>.
        "HCl について正しい結果が出る有効な試験がもう 1 つ：電気伝導率がより高い、または Mg / CaCO<sub>3</sub> との反応で気体の発生がより速い。",
        // EN: Reason: HCl is completely ionized / a strong acid, so it has a higher [H<sup>+</sup>] (or more ions) at the same concentration.
        "理由：HCl は完全に電離している / 強酸なので、同じ濃度で [H<sup>+</sup>] がより高い（またはイオンがより多い）。",
      ],
    },

    // ── r3-1-q034 · order · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q034": {
      // EN: <p>Put these solutions in order of <strong>increasing</strong> pH (lowest pH first). All are at 298 K, and all except water have concentration 0.10 <span class="unit">mol dm-3</span>.</p>
      stem: "<p>次の溶液を、pH が<strong>小さい</strong>順（pH が最も低いものが先）に並べなさい。すべて 298 K で、水以外はすべて濃度が 0.10 <span class=\"unit\">mol dm-3</span> です。</p>",
      options: [
        // EN: hydrochloric acid, <span class="chem">HCl</span>
        "塩酸 <span class=\"chem\">HCl</span>",
        // EN: ethanoic acid, <span class="chem">CH3COOH</span>
        "エタン酸 <span class=\"chem\">CH3COOH</span>",
        // EN: pure water
        "純粋な水",
        // EN: ammonia, <span class="chem">NH3</span>
        "アンモニア <span class=\"chem\">NH3</span>",
        // EN: sodium hydroxide, <span class="chem">NaOH</span>
        "水酸化ナトリウム <span class=\"chem\">NaOH</span>",
      ],
      hints: [
        // EN: Strong acid lowest, strong base highest.
        "強酸がいちばん低く、強塩基がいちばん高くなります。",
        // EN: A weak acid has a higher pH than a strong acid of the same concentration, but it is still below 7. A weak base is above 7 but below a strong base.
        "弱酸は、同じ濃度の強酸より pH が高いですが、それでも 7 より小さくなります。弱塩基は 7 より大きく、強塩基より小さくなります。",
      ],
      // EN: <p>HCl (fully ionized, pH 1.00) &lt; <span class="chem">CH3COOH</span> (partly ionized, pH about 3) &lt; water (7.00) &lt; <span class="chem">NH3</span> (weak base, pH about 11) &lt; NaOH (strong base, pH 13.00).</p>
      solution: "<p>HCl（完全に電離、pH 1.00）&lt; <span class=\"chem\">CH3COOH</span>（一部が電離、pH 約 3）&lt; 水（7.00）&lt; <span class=\"chem\">NH3</span>（弱塩基、pH 約 11）&lt; NaOH（強塩基、pH 13.00）。</p>",
    },

    // ── r3-1-q035 · mcq · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q035": {
      // EN: <p>Which statement about acid strength and concentration is correct?</p>
      stem: "<p>酸の強さと濃度について、正しい記述はどれですか。</p>",
      options: [
        // EN: A strong acid always has a lower pH than a weak acid.
        "強酸は、いつも弱酸より pH が低い。",
        // EN: Diluting a weak acid turns it into a strong acid.
        "弱酸をうすめると、強酸になる。",
        // EN: A concentrated acid is always a strong acid.
        "濃い酸は、いつも強酸である。",
        // EN: A dilute solution of a strong acid can have a higher pH than a concentrated solution of a weak acid.
        "強酸のうすい溶液は、弱酸の濃い溶液より pH が高いことがある。",
      ],
      hints: [
        // EN: Strength and concentration are separate ideas. pH depends on [H<sup>+</sup>], which depends on both.
        "強さと濃度は別の考え方です。pH は [H<sup>+</sup>] で決まり、[H<sup>+</sup>] は両方に左右されます。",
      ],
      // EN: <p>For example, 0.0010 <span class="unit">mol dm-3</span> HCl has pH 3.00, while 1.0 <span class="unit">mol dm-3</span> ethanoic acid has a pH of about 2.4. A dilute strong acid can have the <strong>higher pH</strong>.</p>
      solution: "<p>たとえば、0.0010 <span class=\"unit\">mol dm-3</span> の HCl の pH は 3.00 ですが、1.0 <span class=\"unit\">mol dm-3</span> のエタン酸の pH は約 2.4 です。うすい強酸のほうが、<strong>pH が高く</strong>なることがあります。</p>",
      misconception: {
        // EN (option A): The pH depends on both strength and concentration. A very dilute strong acid has only a small [H<sup>+</sup>].
        "0": "pH は、強さと濃度の両方で決まります。とてもうすい強酸は、[H<sup>+</sup>] がわずかしかありません。",
        // EN (option B): Strength is a property of the acid (its extent of ionization). Dilution changes the concentration, not whether the acid is strong or weak.
        "1": "強さは酸の性質（電離の程度）です。うすめると濃度が変わるだけで、強酸か弱酸かは変わりません。",
        // EN (option C): Glacial ethanoic acid is very concentrated, but ethanoic acid is still a weak acid.
        "2": "氷酢酸はとても濃いですが、エタン酸は弱酸のままです。",
      },
    },

    // ── r3-1-q036 · mcq · challenge · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q036": {
      // EN: <p>In aqueous ethanoic acid the equilibrium below lies well to the left.</p><p><span class="chem">CH3COOH + H2O <=> CH3COO- + H3O+</span></p><p>Which statement explains this?</p>
      stem: "<p>エタン酸の水溶液では、次の平衡は大きく左に偏っています。</p><p><span class=\"chem\">CH3COOH + H2O <=> CH3COO- + H3O+</span></p><p>これを説明している記述はどれですか。</p>",
      options: [
        // EN: <span class="chem">H2O</span> is a stronger base than <span class="chem">CH3COO-</span>.
        "<span class=\"chem\">H2O</span> は <span class=\"chem\">CH3COO-</span> より強い塩基である。",
        // EN: <span class="chem">CH3COOH</span> is a stronger acid than <span class="chem">H3O+</span>.
        "<span class=\"chem\">CH3COOH</span> は <span class=\"chem\">H3O+</span> より強い酸である。",
        // EN: <span class="chem">H3O+</span> is a stronger acid than <span class="chem">CH3COOH</span>.
        "<span class=\"chem\">H3O+</span> は <span class=\"chem\">CH3COOH</span> より強い酸である。",
        // EN: There is more water than ethanoic acid in the solution.
        "溶液中には、エタン酸より水のほうが多い。",
      ],
      hints: [
        // EN: Two acids compete to donate a proton: <span class="chem">CH3COOH</span> on the left and <span class="chem">H3O+</span> on the right. The equilibrium lies on the side of the <em>weaker</em> acid.
        "2 つの酸がプロトンを与えようとはり合っています。左辺の <span class=\"chem\">CH3COOH</span> と、右辺の <span class=\"chem\">H3O+</span> です。平衡は<em>より弱い</em>酸の側に偏ります。",
      ],
      // EN: <p>An acid–base equilibrium lies on the side of the weaker acid and weaker base. It lies to the left, so <span class="chem">CH3COOH</span> is the weaker acid: <strong><span class="chem">H3O+</span> is the stronger acid</strong> (and <span class="chem">CH3COO-</span> is a stronger base than <span class="chem">H2O</span>).</p>
      solution: "<p>酸・塩基の平衡は、より弱い酸とより弱い塩基の側に偏ります。平衡は左に偏っているので、<span class=\"chem\">CH3COOH</span> のほうが弱い酸です。つまり、<strong><span class=\"chem\">H3O+</span> のほうが強い酸</strong>です（そして <span class=\"chem\">CH3COO-</span> は <span class=\"chem\">H2O</span> より強い塩基です）。</p>",
      misconception: {
        // EN (option A): If water were the stronger base, it would win the proton and the equilibrium would lie to the right. In fact <span class="chem">CH3COO-</span> is the stronger base.
        "0": "水のほうが強い塩基なら、プロトンを奪って、平衡は右に偏るはずです。実際には <span class=\"chem\">CH3COO-</span> のほうが強い塩基です。",
        // EN (option B): If ethanoic acid were the stronger acid, it would give its proton away and the equilibrium would lie to the right.
        "1": "エタン酸のほうが強い酸なら、プロトンを手放して、平衡は右に偏るはずです。",
        // EN (option D): A large amount of water would push the equilibrium to the right, not the left. The position is set by the relative strengths of the acids and bases.
        "3": "水が大量にあれば、平衡は左ではなく右に押されます。平衡の位置は、酸と塩基の強さのちがいで決まります。",
      },
    },

    // ── r3-1-q037 · mcq · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q037": {
      // EN: <p>What are the products when hydrochloric acid reacts with calcium carbonate?</p>
      stem: "<p>塩酸が炭酸カルシウムと反応すると、何ができますか。</p>",
      options: [
        // EN: <span class="chem">CaCl2</span> and <span class="chem">H2</span>
        "<span class=\"chem\">CaCl2</span> と <span class=\"chem\">H2</span>",
        // EN: <span class="chem">CaCl2</span>, <span class="chem">H2O</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">CaCl2</span>、<span class=\"chem\">H2O</span>、<span class=\"chem\">CO2</span>",
        // EN: <span class="chem">CaCl</span>, <span class="chem">H2O</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">CaCl</span>、<span class=\"chem\">H2O</span>、<span class=\"chem\">CO2</span>",
        // EN: <span class="chem">Ca(OH)2</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">Ca(OH)2</span> と <span class=\"chem\">CO2</span>",
      ],
      hints: [
        // EN: acid + carbonate → salt + water + carbon dioxide.
        "酸 + 炭酸塩 → 塩 + 水 + 二酸化炭素。",
      ],
      // EN: <div class="worked__math"><span class="chem">CaCO3 + 2HCl -> CaCl2 + H2O + CO2</span></div><p>The products are calcium chloride, water and carbon dioxide.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">CaCO3 + 2HCl -> CaCl2 + H2O + CO2</span></div><p>生成物は、塩化カルシウム、水、二酸化炭素です。</p>",
      misconception: {
        // EN (option A): Hydrogen comes from an acid and a reactive <em>metal</em>. A carbonate gives carbon dioxide and water.
        "0": "水素は、酸と反応性の高い<em>金属</em>からできます。炭酸塩からは二酸化炭素と水ができます。",
        // EN (option C): The calcium ion is <span class="chem">Ca^2+</span>, so it needs two chloride ions: <span class="chem">CaCl2</span>.
        "2": "カルシウムイオンは <span class=\"chem\">Ca^2+</span> なので、塩化物イオンが 2 個必要です：<span class=\"chem\">CaCl2</span>。",
        // EN (option D): An acid with a carbonate makes a salt of the acid. Hydrochloric acid makes chlorides, not hydroxides.
        "3": "酸と炭酸塩からは、その酸の塩ができます。塩酸からは塩化物ができ、水酸化物はできません。",
      },
    },

    // ── r3-1-q038 · mcq · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q038": {
      // EN: <p>What is the ionic equation for the neutralization of any strong acid by any strong base in aqueous solution?</p>
      stem: "<p>水溶液中での、どの強酸とどの強塩基の中和にも当てはまるイオン反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">Na+(aq) + Cl-(aq) -> NaCl(s)</span>
        "<span class=\"chem\">Na+(aq) + Cl-(aq) -> NaCl(s)</span>",
        // EN: <span class="chem">H2(g) + O2(g) -> H2O(l)</span>
        "<span class=\"chem\">H2(g) + O2(g) -> H2O(l)</span>",
        // EN: <span class="chem">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span>
        "<span class=\"chem\">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span>",
        // EN: <span class="chem">H+(aq) + OH-(aq) -> H2O(l)</span>
        "<span class=\"chem\">H+(aq) + OH-(aq) -> H2O(l)</span>",
      ],
      hints: [
        // EN: Remove the spectator ions: the metal ion and the anion of the acid.
        "傍観イオン、つまり金属イオンと酸の陰イオンを取り除きます。",
      ],
      // EN: <p>With the spectator ions removed, every strong acid–strong base neutralization is <span class="chem">H+(aq) + OH-(aq) -> H2O(l)</span>.</p>
      solution: "<p>傍観イオンを取り除くと、強酸と強塩基の中和はどれも <span class=\"chem\">H+(aq) + OH-(aq) -> H2O(l)</span> になります。</p>",
      misconception: {
        // EN (option A): <span class="chem">Na+</span> and <span class="chem">Cl-</span> are spectator ions. They stay in solution and are left out of the ionic equation.
        "0": "<span class=\"chem\">Na+</span> と <span class=\"chem\">Cl-</span> は傍観イオンです。溶液中にそのまま残るので、イオン反応式には書きません。",
        // EN (option B): Water is not formed from the elements in neutralization. It comes from H<sup>+</sup> and OH<sup>−</sup> ions.
        "1": "中和で、水は元素からできるのではありません。H<sup>+</sup> イオンと OH<sup>−</sup> イオンからできます。",
        // EN (option C): This is a full equation for one particular acid and base, not the ionic equation that applies to all of them.
        "2": "これは特定の酸と塩基についての完全な反応式で、すべてに当てはまるイオン反応式ではありません。",
      },
    },

    // ── r3-1-q039 · multi · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q039": {
      // EN: <p>Which of these react with dilute hydrochloric acid to give a salt and water <strong>only</strong>? Select all that apply.</p>
      stem: "<p>次のうち、うすい塩酸と反応して塩と水<strong>だけ</strong>ができるものはどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: copper(II) oxide, <span class="chem">CuO</span>
        "酸化銅(II) <span class=\"chem\">CuO</span>",
        // EN: potassium hydroxide, <span class="chem">KOH</span>
        "水酸化カリウム <span class=\"chem\">KOH</span>",
        // EN: sodium carbonate, <span class="chem">Na2CO3</span>
        "炭酸ナトリウム <span class=\"chem\">Na2CO3</span>",
        // EN: magnesium, <span class="chem">Mg</span>
        "マグネシウム <span class=\"chem\">Mg</span>",
        // EN: sodium hydrogencarbonate, <span class="chem">NaHCO3</span>
        "炭酸水素ナトリウム <span class=\"chem\">NaHCO3</span>",
      ],
      hints: [
        // EN: Metal oxides and hydroxides give salt + water. What else forms with carbonates and hydrogencarbonates?
        "金属酸化物と水酸化物からは、塩 + 水ができます。炭酸塩と炭酸水素塩からは、ほかに何ができますか。",
      ],
      // EN: <p>Metal oxides and metal hydroxides give a salt and water only: <span class="chem">CuO + 2HCl -> CuCl2 + H2O</span>, <span class="chem">KOH + HCl -> KCl + H2O</span>. Carbonates and hydrogencarbonates also give <span class="chem">CO2</span>; magnesium gives <span class="chem">H2</span>.</p>
      solution: "<p>金属酸化物と金属水酸化物からは、塩と水だけができます：<span class=\"chem\">CuO + 2HCl -> CuCl2 + H2O</span>、<span class=\"chem\">KOH + HCl -> KCl + H2O</span>。炭酸塩と炭酸水素塩からは <span class=\"chem\">CO2</span> もできます。マグネシウムからは <span class=\"chem\">H2</span> ができます。</p>",
      misconception: {
        // EN (option C): A carbonate also gives carbon dioxide.
        "2": "炭酸塩からは二酸化炭素もできます。",
        // EN (option D): A metal gives a salt and hydrogen, not water. That is a redox reaction.
        "3": "金属からは塩と水素ができ、水はできません。これは酸化還元反応です。",
        // EN (option E): A hydrogencarbonate also gives carbon dioxide.
        "4": "炭酸水素塩からも二酸化炭素ができます。",
      },
    },

    // ── r3-1-q040 · mcq · exam · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q040": {
      // EN: <p>Which is the correctly balanced equation for the reaction of sulfuric acid with potassium hydroxide?</p>
      stem: "<p>硫酸と水酸化カリウムの反応の、正しく釣り合った反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">H2SO4 + KOH -> KSO4 + H2O</span>
        "<span class=\"chem\">H2SO4 + KOH -> KSO4 + H2O</span>",
        // EN: <span class="chem">H2SO4 + 2KOH -> K2SO4 + H2O</span>
        "<span class=\"chem\">H2SO4 + 2KOH -> K2SO4 + H2O</span>",
        // EN: <span class="chem">H2SO4 + 2KOH -> K2SO4 + H2 + O2</span>
        "<span class=\"chem\">H2SO4 + 2KOH -> K2SO4 + H2 + O2</span>",
        // EN: <span class="chem">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>
        "<span class=\"chem\">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>",
      ],
      hints: [
        // EN: Write the salt formula from the charges first: <span class="chem">K+</span> and <span class="chem">SO4^2-</span>.
        "まず電荷から塩の化学式を書きます：<span class=\"chem\">K+</span> と <span class=\"chem\">SO4^2-</span>。",
      ],
      // EN: <p><span class="chem">K2SO4</span> needs two <span class="chem">KOH</span>. Two H<sup>+</sup> from the acid and two OH<sup>−</sup> from the base form two <span class="chem">H2O</span>: <span class="chem">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>.</p>
      solution: "<p><span class=\"chem\">K2SO4</span> には <span class=\"chem\">KOH</span> が 2 個必要です。酸からの H<sup>+</sup> 2 個と塩基からの OH<sup>−</sup> 2 個で、<span class=\"chem\">H2O</span> が 2 個できます：<span class=\"chem\">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>。</p>",
      misconception: {
        // EN (option A): The sulfate ion is <span class="chem">SO4^2-</span> and the potassium ion is <span class="chem">K+</span>, so potassium sulfate is <span class="chem">K2SO4</span>.
        "0": "硫酸イオンは <span class=\"chem\">SO4^2-</span>、カリウムイオンは <span class=\"chem\">K+</span> なので、硫酸カリウムは <span class=\"chem\">K2SO4</span> です。",
        // EN (option B): Count the hydrogens: 4 H on the left (2 from the acid, 2 from the hydroxide) need 2 <span class="chem">H2O</span> on the right.
        "1": "水素を数えましょう。左辺の H は 4 個（酸から 2 個、水酸化物から 2 個）なので、右辺には <span class=\"chem\">H2O</span> が 2 個必要です。",
        // EN (option C): Neutralization forms water, not hydrogen and oxygen gases.
        "2": "中和でできるのは水で、水素と酸素の気体ではありません。",
      },
    },

    // ── r3-1-q041 · short · exam · SL · Reactivity 3.1.7 · 2 marks
    "r3-1-q041": {
      // EN: <p>Formulate balanced equations for the reactions of:</p><ol type="a"><li>nitric acid with magnesium oxide</li><li>sulfuric acid with sodium hydrogencarbonate.</li></ol>
      stem: "<p>次の反応について、釣り合った反応式を式で表しなさい (formulate)。</p><ol type=\"a\"><li>硝酸と酸化マグネシウム</li><li>硫酸と炭酸水素ナトリウム</li></ol>",
      hints: [
        // EN: Magnesium forms <span class="chem">Mg^2+</span>, so its nitrate needs two <span class="chem">NO3-</span>.
        "マグネシウムは <span class=\"chem\">Mg^2+</span> になるので、その硝酸塩には <span class=\"chem\">NO3-</span> が 2 個必要です。",
        // EN: Sodium sulfate is <span class="chem">Na2SO4</span>, so you need two <span class="chem">NaHCO3</span>. Each one gives one <span class="chem">H2O</span> and one <span class="chem">CO2</span>.
        "硫酸ナトリウムは <span class=\"chem\">Na2SO4</span> なので、<span class=\"chem\">NaHCO3</span> が 2 個必要です。1 個ごとに <span class=\"chem\">H2O</span> が 1 個と <span class=\"chem\">CO2</span> が 1 個できます。",
      ],
      // EN: <p>a) <span class="chem">MgO + 2HNO3 -> Mg(NO3)2 + H2O</span></p><p>b) <span class="chem">2NaHCO3 + H2SO4 -> Na2SO4 + 2H2O + 2CO2</span></p>
      answer: "<p>a) <span class=\"chem\">MgO + 2HNO3 -> Mg(NO3)2 + H2O</span></p><p>b) <span class=\"chem\">2NaHCO3 + H2SO4 -> Na2SO4 + 2H2O + 2CO2</span></p>",
      markscheme: [
        // EN: MgO + 2HNO<sub>3</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O (correct salt formula and balanced).
        "MgO + 2HNO<sub>3</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O（塩の化学式が正しく、釣り合っている）。",
        // EN: 2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub> (correct products and balanced).
        "2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub>（生成物が正しく、釣り合っている）。",
      ],
    },

    // ── r3-1-q042 · numeric · exam · SL · Reactivity 3.1.7 · 2 marks
    "r3-1-q042": {
      // EN: <p>25.00 <span class="unit">cm3</span> of hydrochloric acid is exactly neutralized by 18.40 <span class="unit">cm3</span> of 0.120 <span class="unit">mol dm-3</span> sodium hydroxide solution. Calculate the concentration of the hydrochloric acid, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>25.00 <span class=\"unit\">cm3</span> の塩酸が、0.120 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウム水溶液 18.40 <span class=\"unit\">cm3</span> でちょうど中和されます。塩酸の濃度を <span class=\"unit\">mol dm-3</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Amount of NaOH = <i>c</i> × <i>V</i>, with <i>V</i> in <span class="unit">dm3</span>.
        "NaOH の物質量 = <i>c</i> × <i>V</i>。<i>V</i> は <span class=\"unit\">dm3</span> で計算します。",
        // EN: HCl and NaOH react 1 : 1. Divide the amount of HCl by 0.02500 <span class="unit">dm3</span>.
        "HCl と NaOH は 1 : 1 で反応します。HCl の物質量を 0.02500 <span class=\"unit\">dm3</span> で割ります。",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.120 × 0.01840 = 2.208 × 10<sup>−3</sup> <span class="unit">mol</span></div><div class="worked__math"><i>n</i>(HCl) = 2.208 × 10<sup>−3</sup> <span class="unit">mol</span> (1 : 1)</div><div class="worked__math"><i>c</i>(HCl) = 2.208 × 10<sup>−3</sup> / 0.02500 = <strong>0.0883 <span class="unit">mol dm-3</span></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.120 × 0.01840 = 2.208 × 10<sup>−3</sup> <span class=\"unit\">mol</span></div><div class=\"worked__math\"><i>n</i>(HCl) = 2.208 × 10<sup>−3</sup> <span class=\"unit\">mol</span>（1 : 1）</div><div class=\"worked__math\"><i>c</i>(HCl) = 2.208 × 10<sup>−3</sup> / 0.02500 = <strong>0.0883 <span class=\"unit\">mol dm-3</span></strong></div>",
    },

    // ── r3-1-q043 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q043": {
      // EN: <p>Sodium hydroxide solution is added to hydrochloric acid. What is the pH at the equivalence point at 298 K?</p>
      stem: "<p>塩酸に水酸化ナトリウム水溶液を加えます。298 K での当量点の pH はいくつですか。</p>",
      options: [
        // EN: 1.00
        "1.00",
        // EN: 7.00
        "7.00",
        // EN: 9.00
        "9.00",
        // EN: 13.00
        "13.00",
      ],
      hints: [
        // EN: At the equivalence point only the salt (NaCl) and water are present.
        "当量点では、塩 (NaCl) と水だけが存在します。",
      ],
      // EN: <p>At the equivalence point, the solution contains only NaCl, a salt of a strong acid and a strong base, in water. It is neutral: <strong>pH 7.00</strong> at 298 K.</p>
      solution: "<p>当量点では、溶液には強酸と強塩基からできた塩 NaCl だけが水に溶けています。溶液は中性で、298 K で <strong>pH 7.00</strong> です。</p>",
      misconception: {
        // EN (option A): pH 1.00 is the pH at the start for 0.10 <span class="unit">mol dm-3</span> HCl, before any base is added.
        "0": "pH 1.00 は、0.10 <span class=\"unit\">mol dm-3</span> の HCl に塩基をまだ加えていない最初の pH です。",
        // EN (option C): A pH above 7 at the equivalence point happens with a weak acid and a strong base (Additional HL). Here both are strong.
        "2": "当量点で pH が 7 より大きくなるのは、弱酸と強塩基の場合です（HL 追加内容）。ここでは両方とも強いものです。",
        // EN (option D): pH 13 is roughly where the curve levels off, with a large excess of 0.10 <span class="unit">mol dm-3</span> NaOH.
        "3": "pH 13 は、0.10 <span class=\"unit\">mol dm-3</span> の NaOH が大過剰になって、曲線が横ばいになるあたりの値です。",
      },
    },

    // ── r3-1-q044 · numeric · exam · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q044": {
      // EN: <p>A pH curve is recorded as potassium hydroxide solution is added to 20.00 <span class="unit">cm3</span> of 0.0750 <span class="unit">mol dm-3</span> nitric acid. At what pH does the curve start? Give your answer to 2 decimal places.</p>
      stem: "<p>20.00 <span class=\"unit\">cm3</span> の 0.0750 <span class=\"unit\">mol dm-3</span> 硝酸に水酸化カリウム水溶液を加えながら、pH 曲線を記録します。曲線は何 pH から始まりますか。答えは小数第 2 位まで求めなさい。</p>",
      hints: [
        // EN: Before any base is added, the flask contains only the acid.
        "塩基を加える前は、フラスコには酸だけが入っています。",
        // EN: Nitric acid is strong, so [H<sup>+</sup>] = 0.0750 <span class="unit">mol dm-3</span>.
        "硝酸は強酸なので、[H<sup>+</sup>] = 0.0750 <span class=\"unit\">mol dm-3</span> です。",
      ],
      // EN: <div class="worked__math">pH = −log<sub>10</sub>(0.0750) = 1.1249… = <strong>1.12</strong></div><p>The volume of acid does not affect the starting pH, only its concentration.</p>
      solution: "<div class=\"worked__math\">pH = −log<sub>10</sub>(0.0750) = 1.1249… = <strong>1.12</strong></div><p>最初の pH に影響するのは酸の濃度だけで、酸の体積は関係しません。</p>",
    },

    // ── r3-1-q045 · short · exam · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q045": {
      // EN: <p>0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added from a burette to 20.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid, until 40.00 <span class="unit">cm3</span> has been added. Describe the shape of the pH curve, giving the pH at the start, the volume and pH of the equivalence point, and the approximate pH at the end.</p>
      stem: "<p>0.100 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウムを、ビュレットから 20.00 <span class=\"unit\">cm3</span> の 0.100 <span class=\"unit\">mol dm-3</span> 塩酸に、合計 40.00 <span class=\"unit\">cm3</span> になるまで加えます。pH 曲線の形を記述しなさい (describe)。最初の pH、当量点の体積と pH、終わりのおよその pH を含めなさい。</p>",
      hints: [
        // EN: Starting pH: −log<sub>10</sub>(0.100).
        "最初の pH：−log<sub>10</sub>(0.100)。",
        // EN: At 40.00 <span class="unit">cm3</span>, 20.00 <span class="unit">cm3</span> of NaOH is in excess in a total volume of 60.00 <span class="unit">cm3</span>.
        "40.00 <span class=\"unit\">cm3</span> 加えた時点では、合計 60.00 <span class=\"unit\">cm3</span> の中に NaOH が 20.00 <span class=\"unit\">cm3</span> 分だけ過剰にあります。",
      ],
      // EN: <div class="worked__math">end: excess OH<sup>−</sup> = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol in 0.06000 <span class="unit">dm3</span></div><div class="worked__math">[OH<sup>−</sup>] = 0.0333 <span class="unit">mol dm-3</span>; [H<sup>+</sup>] = 3.0 × 10<sup>−13</sup>; pH = 12.52</div>
      solution: "<div class=\"worked__math\">終わり：過剰の OH<sup>−</sup> = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol（0.06000 <span class=\"unit\">dm3</span> 中）</div><div class=\"worked__math\">[OH<sup>−</sup>] = 0.0333 <span class=\"unit\">mol dm-3</span>、[H<sup>+</sup>] = 3.0 × 10<sup>−13</sup>、pH = 12.52</div>",
      // EN: <p>The curve starts at pH 1.00 and rises slowly. Around 20.00 <span class="unit">cm3</span> it rises almost vertically, from about pH 3 to about pH 11. The equivalence point is at 20.00 <span class="unit">cm3</span> and pH 7.00. After it the curve levels off, reaching about pH 12.5 at 40.00 <span class="unit">cm3</span>.</p>
      answer: "<p>曲線は pH 1.00 から始まり、ゆるやかに上がります。20.00 <span class=\"unit\">cm3</span> のあたりで、およそ pH 3 からおよそ pH 11 までほぼ垂直に上がります。当量点は 20.00 <span class=\"unit\">cm3</span>、pH 7.00 です。そのあとは横ばいになり、40.00 <span class=\"unit\">cm3</span> で約 pH 12.5 に達します。</p>",
      markscheme: [
        // EN: Starts at pH 1.00 (and rises slowly at first).
        "pH 1.00 から始まる（最初はゆるやかに上がる）。",
        // EN: Steep / almost vertical section with the equivalence point at 20.00 cm<sup>3</sup> and pH 7.
        "急な / ほぼ垂直な部分があり、当量点が 20.00 cm<sup>3</sup>、pH 7 にある。",
        // EN: Levels off at a high pH, about 12.5 (accept 12–13).
        "高い pH、約 12.5 で横ばいになる（12〜13 も可）。",
      ],
    },

    // ── r3-1-q046 · multi · exam · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q046": {
      // EN: <p>Which features belong to the pH curve for a strong acid titrated with a strong base? Select all that apply.</p>
      stem: "<p>強酸を強塩基で滴定したときの pH 曲線の特徴はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: The equivalence point is at pH 7 (at 298 K).
        "当量点は pH 7（298 K で）にある。",
        // EN: There is a steep, almost vertical section around the equivalence point.
        "当量点のまわりに、急でほぼ垂直な部分がある。",
        // EN: The starting pH depends on the concentration of the acid.
        "最初の pH は、酸の濃度で決まる。",
        // EN: There is a buffer region where the pH changes very little at the start.
        "最初に、pH がほとんど変わらない緩衝領域がある。",
        // EN: The pH at half the equivalence volume equals the p<i>K</i><sub>a</sub> of the acid.
        "当量点の体積の半分での pH が、酸の p<i>K</i><sub>a</sub> に等しい。",
      ],
      hints: [
        // EN: Two of the options describe weak-acid curves.
        "選択肢のうち 2 つは、弱酸の曲線の説明です。",
      ],
      // EN: <p>A strong acid–strong base curve starts at a pH set by the acid concentration, rises slowly, then rises steeply through pH 7 at the equivalence point and levels off. Buffer regions and p<i>K</i><sub>a</sub> readings belong to weak acid curves.</p>
      solution: "<p>強酸と強塩基の曲線は、酸の濃度で決まる pH から始まり、ゆるやかに上がったあと、当量点で pH 7 を通って急に上がり、横ばいになります。緩衝領域や p<i>K</i><sub>a</sub> の読み取りは、弱酸の曲線のものです。</p>",
      misconception: {
        // EN (option D): A buffer region appears when a <em>weak</em> acid is titrated (Additional HL). A strong acid curve just rises slowly at first.
        "3": "緩衝領域が現れるのは、<em>弱</em>酸を滴定するときです（HL 追加内容）。強酸の曲線は、最初はゆるやかに上がるだけです。",
        // EN (option E): Reading p<i>K</i><sub>a</sub> at half-equivalence applies to weak acids (Additional HL). A strong acid is fully ionized.
        "4": "半当量点で p<i>K</i><sub>a</sub> を読み取るのは、弱酸の場合です（HL 追加内容）。強酸は完全に電離しています。",
      },
    },

    // ── r3-1-q047 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q047": {
      // EN: <p>20.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>25.00 <span class=\"unit\">cm3</span> の 0.100 <span class=\"unit\">mol dm-3</span> 塩酸に、0.100 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウム 20.00 <span class=\"unit\">cm3</span> を加えます。混合した溶液の pH を計算しなさい (calculate)。答えは小数第 2 位まで求めなさい。</p>",
      hints: [
        // EN: Find the amounts of H<sup>+</sup> and OH<sup>−</sup>. Which is in excess, and by how much?
        "H<sup>+</sup> と OH<sup>−</sup> の物質量を求めます。どちらが、どれだけ過剰ですか。",
        // EN: The excess is now in the <em>total</em> volume, 45.00 <span class="unit">cm3</span>.
        "過剰分は、いまは<em>全体の</em>体積 45.00 <span class=\"unit\">cm3</span> の中にあります。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sup>+</sup>) = 0.100 × 0.02500 = 2.50 × 10<sup>−3</sup> mol; <i>n</i>(OH<sup>−</sup>) = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol</div><div class="worked__math">excess H<sup>+</sup> = 5.0 × 10<sup>−4</sup> mol in 0.04500 <span class="unit">dm3</span></div><div class="worked__math">[H<sup>+</sup>] = 5.0 × 10<sup>−4</sup> / 0.04500 = 0.0111 <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(0.0111) = 1.954… = <strong>1.95</strong></div><p>Most of the acid has been neutralized, yet the pH has risen by less than 1: this is the slow rise before the steep section.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sup>+</sup>) = 0.100 × 0.02500 = 2.50 × 10<sup>−3</sup> mol、<i>n</i>(OH<sup>−</sup>) = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">過剰の H<sup>+</sup> = 5.0 × 10<sup>−4</sup> mol（0.04500 <span class=\"unit\">dm3</span> 中）</div><div class=\"worked__math\">[H<sup>+</sup>] = 5.0 × 10<sup>−4</sup> / 0.04500 = 0.0111 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(0.0111) = 1.954… = <strong>1.95</strong></div><p>酸の大部分が中和されたのに、pH は 1 も上がっていません。これが、急な部分の前のゆるやかな上昇です。</p>",
    },

    // ── r3-1-q048 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q048": {
      // EN: <p>30.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid at 298 K. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>25.00 <span class=\"unit\">cm3</span> の 0.100 <span class=\"unit\">mol dm-3</span> 塩酸に、0.100 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウム 30.00 <span class=\"unit\">cm3</span> を 298 K で加えます。混合した溶液の pH を計算しなさい (calculate)。答えは小数第 2 位まで求めなさい。</p>",
      hints: [
        // EN: This time the base is in excess.
        "今度は塩基が過剰です。",
        // EN: Find [OH<sup>−</sup>] in the total volume (55.00 <span class="unit">cm3</span>), then use <i>K</i><sub>w</sub> to find [H<sup>+</sup>].
        "全体の体積（55.00 <span class=\"unit\">cm3</span>）の中での [OH<sup>−</sup>] を求め、<i>K</i><sub>w</sub> を使って [H<sup>+</sup>] を求めます。",
      ],
      // EN: <div class="worked__math">excess OH<sup>−</sup> = 3.00 × 10<sup>−3</sup> − 2.50 × 10<sup>−3</sup> = 5.0 × 10<sup>−4</sup> mol in 0.05500 <span class="unit">dm3</span></div><div class="worked__math">[OH<sup>−</sup>] = 9.09 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 9.09 × 10<sup>−3</sup> = 1.10 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(1.10 × 10<sup>−12</sup>) = <strong>11.96</strong></div>
      solution: "<div class=\"worked__math\">過剰の OH<sup>−</sup> = 3.00 × 10<sup>−3</sup> − 2.50 × 10<sup>−3</sup> = 5.0 × 10<sup>−4</sup> mol（0.05500 <span class=\"unit\">dm3</span> 中）</div><div class=\"worked__math\">[OH<sup>−</sup>] = 9.09 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 9.09 × 10<sup>−3</sup> = 1.10 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(1.10 × 10<sup>−12</sup>) = <strong>11.96</strong></div>",
    },

    // ── r3-1-q049 · mcq · challenge · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q049": {
      // EN: <p>Titration 1: 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> HCl with 0.100 <span class="unit">mol dm-3</span> NaOH. Titration 2: 25.00 <span class="unit">cm3</span> of 0.0100 <span class="unit">mol dm-3</span> HCl with 0.0100 <span class="unit">mol dm-3</span> NaOH. How does the pH curve for titration 2 compare with the curve for titration 1?</p>
      stem: "<p>滴定 1：25.00 <span class=\"unit\">cm3</span> の 0.100 <span class=\"unit\">mol dm-3</span> HCl を 0.100 <span class=\"unit\">mol dm-3</span> NaOH で滴定。滴定 2：25.00 <span class=\"unit\">cm3</span> の 0.0100 <span class=\"unit\">mol dm-3</span> HCl を 0.0100 <span class=\"unit\">mol dm-3</span> NaOH で滴定。滴定 2 の pH 曲線は、滴定 1 の曲線とどう比べられますか。</p>",
      options: [
        // EN: It starts 1 pH unit higher, and its equivalence volume is 10 times smaller.
        "pH が 1 高いところから始まり、当量点の体積は 10 分の 1 である。",
        // EN: It starts at the same pH, and has its equivalence point at a lower pH.
        "同じ pH から始まり、当量点はより低い pH にある。",
        // EN: It starts 1 pH unit lower, has the same equivalence volume, and a longer steep section.
        "pH が 1 低いところから始まり、当量点の体積は同じで、急な部分は長くなる。",
        // EN: It starts 1 pH unit higher, has the same equivalence volume, and a shorter steep section.
        "pH が 1 高いところから始まり、当量点の体積は同じで、急な部分は短くなる。",
      ],
      hints: [
        // EN: Starting pH: −log<sub>10</sub>(0.0100) compared with −log<sub>10</sub>(0.100).
        "最初の pH：−log<sub>10</sub>(0.0100) と −log<sub>10</sub>(0.100) を比べましょう。",
        // EN: The final pH is also closer to 7, because the base is more dilute. What does that do to the vertical section?
        "塩基もうすいので、最終的な pH も 7 に近くなります。それは垂直な部分にどう影響しますか。",
      ],
      // EN: <p>Titration 2 starts at pH 2.00 instead of 1.00. The equivalence volume is still 25.00 <span class="unit">cm3</span> (the ratio of concentrations is the same), and the equivalence point is still pH 7.00. After the equivalence point it levels off about 1 pH unit lower too, because the base is more dilute. So the steep section is <strong>shorter</strong> at both ends.</p>
      solution: "<p>滴定 2 は、pH 1.00 ではなく pH 2.00 から始まります。当量点の体積は、濃度の比が同じなので、やはり 25.00 <span class=\"unit\">cm3</span> で、当量点の pH もやはり 7.00 です。当量点のあとは、塩基がよりうすいので、横ばいになる値も約 1 低くなります。そのため、急な部分は両端で<strong>短く</strong>なります。</p>",
      misconception: {
        // EN (option A): Both acid and base were diluted tenfold, so the mole ratio is unchanged: the same 25.00 <span class="unit">cm3</span> of base is needed.
        "0": "酸も塩基も 10 分の 1 にうすめたので、物質量の比は変わりません。同じ 25.00 <span class=\"unit\">cm3</span> の塩基が必要です。",
        // EN (option B): A tenfold lower [H<sup>+</sup>] means the starting pH is 1 unit higher. The equivalence point of a strong–strong titration is pH 7 at any concentration.
        "1": "[H<sup>+</sup>] が 10 分の 1 なら、最初の pH は 1 高くなります。強酸と強塩基の滴定の当量点は、どの濃度でも pH 7 です。",
        // EN (option C): Lower concentration of H<sup>+</sup> gives a <em>higher</em> pH, not lower.
        "2": "H<sup>+</sup> の濃度が低いと、pH は低くではなく<em>高く</em>なります。",
      },
    },

  }
});
