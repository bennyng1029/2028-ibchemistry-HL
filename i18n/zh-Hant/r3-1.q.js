/* r3-1 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-1', {
  questions: {

    // ── r3-1-q001 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q001": {
      // EN: <p>Which statement defines a Brønsted–Lowry acid?</p>
      stem: "<p>下列哪項敘述定義了布忍斯特–勞里酸？</p>",
      options: [
        // EN: A species that accepts a pair of electrons.
        "接受一對電子的物種。",
        // EN: A species that produces hydroxide ions in water.
        "在水中產生氫氧離子的物種。",
        // EN: A species that donates a proton.
        "給出質子的物種。",
        // EN: Any species that contains hydrogen.
        "任何含有氫的物種。",
      ],
      hints: [
        // EN: In the Brønsted–Lowry model, the particle that moves from the acid to the base is H<sup>+</sup>.
        "在布忍斯特–勞里模型中，由酸移向鹼的粒子是 H<sup>+</sup>。",
      ],
      // EN: <p>A Brønsted–Lowry acid is a <strong>proton (H<sup>+</sup>) donor</strong>. A Brønsted–Lowry base is a proton acceptor.</p>
      solution: "<p>布忍斯特–勞里酸是<strong>質子 (H<sup>+</sup>) 給予體</strong>。布忍斯特–勞里鹼是質子接受體。</p>",
      misconception: {
        // EN (option A): An electron-pair acceptor is a <em>Lewis</em> acid (Additional HL). The Brønsted–Lowry model is about protons.
        "0": "電子對接受體是<em>路易斯</em>酸（HL 附加內容）。布忍斯特–勞里模型討論的是質子。",
        // EN (option B): Producing hydroxide ions describes an alkali, which is a base, not an acid.
        "1": "產生氫氧離子描述的是鹼性溶液（可溶於水的鹼），它是鹼，不是酸。",
        // EN (option D): Methane contains hydrogen but does not donate protons. What matters is whether the species gives away H<sup>+</sup> in the reaction.
        "3": "甲烷含有氫，但不會給出質子。重點在於該物種在反應中是否給出 H<sup>+</sup>。",
      },
    },

    // ── r3-1-q002 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q002": {
      // EN: <p>Which species acts as a Brønsted–Lowry acid in the forward reaction?</p><p><span class="chem">NH3 + H2O <=> NH4+ + OH-</span></p>
      stem: "<p>在正向反應中，哪個物種作為布忍斯特–勞里酸？</p><p><span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span></p>",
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
        "跟着質子走。哪個反應物出現在右邊時少了一個 H？",
      ],
      // EN: <p><span class="chem">H2O</span> loses a proton and becomes <span class="chem">OH-</span>, so water is the Brønsted–Lowry <strong>acid</strong>. <span class="chem">NH3</span> accepts the proton, so it is the base.</p>
      solution: "<p><span class=\"chem\">H2O</span> 失去一個質子，變成 <span class=\"chem\">OH-</span>，所以水是布忍斯特–勞里<strong>酸</strong>。<span class=\"chem\">NH3</span> 接受質子，所以它是鹼。</p>",
      misconception: {
        // EN (option B): <span class="chem">NH3</span> gains a proton and becomes <span class="chem">NH4+</span>. Gaining a proton makes it the base.
        "1": "<span class=\"chem\">NH3</span> 得到一個質子，變成 <span class=\"chem\">NH4+</span>。得到質子，所以它是鹼。",
        // EN (option C): <span class="chem">NH4+</span> is a product. It is the conjugate acid, and acts as an acid only in the <em>reverse</em> reaction.
        "2": "<span class=\"chem\">NH4+</span> 是產物。它是共軛酸，只在<em>逆</em>反應中才作為酸。",
        // EN (option D): <span class="chem">OH-</span> is a product, and it is a base (the conjugate base of water).
        "3": "<span class=\"chem\">OH-</span> 是產物，而且它是鹼（水的共軛鹼）。",
      },
    },

    // ── r3-1-q003 · multi · exam · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q003": {
      // EN: <p>In which of these reactions does water act as a Brønsted–Lowry <strong>base</strong>? Select all that apply.</p>
      stem: "<p>在下列哪些反應中，水作為布忍斯特–勞里<strong>鹼</strong>？選出所有正確選項。</p>",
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
        "水作為鹼，是接受質子。水接受質子後變成甚麼？",
      ],
      // EN: <p>When water accepts a proton it becomes <span class="chem">H3O+</span>. That happens in the reactions with <span class="chem">HNO3</span>, <span class="chem">CH3COOH</span> and <span class="chem">HCO3-</span>. When water becomes <span class="chem">OH-</span> it has donated a proton and is acting as an acid.</p>
      solution: "<p>水接受質子時變成 <span class=\"chem\">H3O+</span>。這發生在與 <span class=\"chem\">HNO3</span>、<span class=\"chem\">CH3COOH</span> 和 <span class=\"chem\">HCO3-</span> 的反應中。水變成 <span class=\"chem\">OH-</span> 時，是給出了質子，作為酸。</p>",
      misconception: {
        // EN (option B): Here water gives its proton to ammonia and becomes <span class="chem">OH-</span>: water is the acid.
        "1": "這裏水把質子給予氨，變成 <span class=\"chem\">OH-</span>：水是酸。",
        // EN (option D): Water becomes <span class="chem">OH-</span>, so it has lost a proton. It is the acid here; the carbonate ion is the base.
        "3": "水變成 <span class=\"chem\">OH-</span>，即是失去了一個質子。這裏它是酸；碳酸根離子是鹼。",
      },
    },

    // ── r3-1-q004 · short · exam · SL · Reactivity 3.1.1 · 2 marks
    "r3-1-q004": {
      // EN: <p>Hydrogen chloride gas and ammonia gas react to form a white solid.</p><p><span class="chem">HCl(g) + NH3(g) -> NH4Cl(s)</span></p><p>Explain why this is a Brønsted–Lowry acid–base reaction, even though no water is present.</p>
      stem: "<p>氯化氫氣體和氨氣反應，生成白色固體。</p><p><span class=\"chem\">HCl(g) + NH3(g) -> NH4Cl(s)</span></p><p>解釋 (explain) 為甚麼即使沒有水，這也是布忍斯特–勞里酸鹼反應。</p>",
      hints: [
        // EN: Compare <span class="chem">NH3</span> with the <span class="chem">NH4+</span> ion in the product. Where did the extra H<sup>+</sup> come from?
        "把 <span class=\"chem\">NH3</span> 與產物中的 <span class=\"chem\">NH4+</span> 離子比較。多出來的 H<sup>+</sup> 從哪裏來？",
      ],
      // EN: <p><span class="chem">HCl</span> donates a proton (H<sup>+</sup>), so it is the Brønsted–Lowry acid. <span class="chem">NH3</span> accepts the proton, using the lone pair on its nitrogen atom, so it is the base. The Brønsted–Lowry model needs only proton transfer, not water.</p>
      answer: "<p><span class=\"chem\">HCl</span> 給出質子 (H<sup>+</sup>)，所以它是布忍斯特–勞里酸。<span class=\"chem\">NH3</span> 利用氮原子上的孤電子對接受質子，所以它是鹼。布忍斯特–勞里模型只需要質子轉移，不需要水。</p>",
      markscheme: [
        // EN: HCl donates a proton / H<sup>+</sup>, so it is the acid.
        "HCl 給出質子 / H<sup>+</sup>，所以它是酸。",
        // EN: NH<sub>3</sub> accepts the proton (on the lone pair of N), so it is the base.
        "NH<sub>3</sub> 接受質子（在 N 的孤電子對上），所以它是鹼。",
      ],
    },

    // ── r3-1-q005 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q005": {
      // EN: <p>Which species <strong>cannot</strong> act as a Brønsted–Lowry base?</p>
      stem: "<p>哪個物種<strong>不能</strong>作為布忍斯特–勞里鹼？</p>",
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
        "要接受質子，物種需要有孤電子對與質子成鍵。",
      ],
      // EN: <p>Methane has no lone pairs: all four electron pairs on carbon are bonding pairs. So it cannot accept a proton. <span class="chem">NH3</span>, <span class="chem">CO3^2-</span> and <span class="chem">O^2-</span> all have lone pairs and are bases.</p>
      solution: "<p>甲烷沒有孤電子對：碳上的四對電子全是成鍵電子對。所以它不能接受質子。<span class=\"chem\">NH3</span>、<span class=\"chem\">CO3^2-</span> 和 <span class=\"chem\">O^2-</span> 都有孤電子對，都是鹼。</p>",
      misconception: {
        // EN (option A): Ammonia has a lone pair on nitrogen and readily accepts a proton to form <span class="chem">NH4+</span>.
        "0": "氨的氮原子上有孤電子對，很容易接受質子，生成 <span class=\"chem\">NH4+</span>。",
        // EN (option B): The carbonate ion accepts protons, for example forming <span class="chem">HCO3-</span>. A base does not need to contain OH.
        "1": "碳酸根離子會接受質子，例如生成 <span class=\"chem\">HCO3-</span>。鹼不一定含有 OH。",
        // EN (option D): The oxide ion has lone pairs and accepts a proton to form <span class="chem">OH-</span>. This is why metal oxides neutralize acids.
        "3": "氧離子有孤電子對，會接受質子生成 <span class=\"chem\">OH-</span>。這就是金屬氧化物能中和酸的原因。",
      },
    },

    // ── r3-1-q006 · mcq · foundation · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q006": {
      // EN: <p>What is the conjugate base of the hydrogensulfate ion, <span class="chem">HSO4-</span>?</p>
      stem: "<p>硫酸氫根離子 <span class=\"chem\">HSO4-</span> 的共軛鹼是甚麼？</p>",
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
        "共軛鹼是酸失去一個 H<sup>+</sup> 後剩下的部分。氫的數目<em>和</em>電荷都要改變。",
      ],
      // EN: <p>Remove one H<sup>+</sup> from <span class="chem">HSO4-</span>: one H fewer, and the charge goes from 1− to 2−. The conjugate base is <strong><span class="chem">SO4^2-</span></strong>.</p>
      solution: "<p>由 <span class=\"chem\">HSO4-</span> 移走一個 H<sup>+</sup>：少了一個 H，電荷由 1− 變成 2−。共軛鹼是 <strong><span class=\"chem\">SO4^2-</span></strong>。</p>",
      misconception: {
        // EN (option A): <span class="chem">H2SO4</span> has one H<sup>+</sup> <em>more</em>. It is the conjugate acid of <span class="chem">HSO4-</span>.
        "0": "<span class=\"chem\">H2SO4</span> <em>多</em>了一個 H<sup>+</sup>。它是 <span class=\"chem\">HSO4-</span> 的共軛酸。",
        // EN (option B): You removed a hydrogen atom but kept the charge. Removing H<sup>+</sup> takes away a positive charge, so the ion becomes one more negative: 2−.
        "1": "你移走了一個氫原子，但保留了電荷。移走 H<sup>+</sup> 會帶走一個正電荷，所以離子的負電荷會多一個：2−。",
        // EN (option D): A conjugate pair differs by one H<sup>+</sup>, not by an oxygen atom.
        "3": "共軛對相差一個 H<sup>+</sup>，而不是一個氧原子。",
      },
    },

    // ── r3-1-q007 · mcq · foundation · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q007": {
      // EN: <p>What is the conjugate acid of ammonia, <span class="chem">NH3</span>?</p>
      stem: "<p>氨 <span class=\"chem\">NH3</span> 的共軛酸是甚麼？</p>",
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
        "共軛酸比鹼多一個 H<sup>+</sup>。",
      ],
      // EN: <p><span class="chem">NH3 + H+ -> NH4+</span>. The conjugate acid of ammonia is the ammonium ion, <strong><span class="chem">NH4+</span></strong>.</p>
      solution: "<p><span class=\"chem\">NH3 + H+ -> NH4+</span>。氨的共軛酸是銨離子 <strong><span class=\"chem\">NH4+</span></strong>。</p>",
      misconception: {
        // EN (option A): <span class="chem">NH2-</span> is formed when ammonia <em>loses</em> a proton. That is its conjugate base.
        "0": "氨<em>失去</em>質子時，才生成 <span class=\"chem\">NH2-</span>。那是它的共軛鹼。",
        // EN (option B): Adding H<sup>+</sup> adds a positive charge as well as a hydrogen. <span class="chem">NH4</span> has no charge.
        "1": "加上 H<sup>+</sup> 時，除了加上一個氫，也加上一個正電荷。<span class=\"chem\">NH4</span> 沒有電荷。",
        // EN (option D): <span class="chem">H3O+</span> is the conjugate acid of water, not of ammonia. A conjugate pair contains the same atoms apart from one H.
        "3": "<span class=\"chem\">H3O+</span> 是水的共軛酸，不是氨的共軛酸。共軛對除了一個 H 之外，所含的原子是相同的。",
      },
    },

    // ── r3-1-q008 · mcq · exam · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q008": {
      // EN: <p>Which is a conjugate acid–base pair in this reaction?</p><p><span class="chem">HCO3- + OH- <=> CO3^2- + H2O</span></p>
      stem: "<p>在這個反應中，哪一個是共軛酸鹼對？</p><p><span class=\"chem\">HCO3- + OH- <=> CO3^2- + H2O</span></p>",
      options: [
        // EN: <span class="chem">HCO3-</span> and <span class="chem">CO3^2-</span>
        "<span class=\"chem\">HCO3-</span> 和 <span class=\"chem\">CO3^2-</span>",
        // EN: <span class="chem">HCO3-</span> and <span class="chem">OH-</span>
        "<span class=\"chem\">HCO3-</span> 和 <span class=\"chem\">OH-</span>",
        // EN: <span class="chem">HCO3-</span> and <span class="chem">H2O</span>
        "<span class=\"chem\">HCO3-</span> 和 <span class=\"chem\">H2O</span>",
        // EN: <span class="chem">OH-</span> and <span class="chem">CO3^2-</span>
        "<span class=\"chem\">OH-</span> 和 <span class=\"chem\">CO3^2-</span>",
      ],
      hints: [
        // EN: Look for two species, one on each side, that differ by exactly one H<sup>+</sup>.
        "找出兩個物種，各在一邊，相差剛好一個 H<sup>+</sup>。",
      ],
      // EN: <p><span class="chem">HCO3-</span> loses H<sup>+</sup> to become <span class="chem">CO3^2-</span>: that is one pair (acid / conjugate base). The other pair is <span class="chem">H2O</span> / <span class="chem">OH-</span>.</p>
      solution: "<p><span class=\"chem\">HCO3-</span> 失去 H<sup>+</sup> 變成 <span class=\"chem\">CO3^2-</span>：這是一對（酸 / 共軛鹼）。另一對是 <span class=\"chem\">H2O</span> / <span class=\"chem\">OH-</span>。</p>",
      misconception: {
        // EN (option B): These are the two reactants: the acid and the base. A conjugate pair has one member on each side of the equation.
        "1": "這是兩個反應物：酸和鹼。共軛對在方程式的每一邊各有一個成員。",
        // EN (option C): These are both acids: <span class="chem">HCO3-</span> in the forward reaction and <span class="chem">H2O</span> in the reverse. A pair is one acid and one base.
        "2": "這兩個都是酸：正向反應中是 <span class=\"chem\">HCO3-</span>，逆反應中是 <span class=\"chem\">H2O</span>。一對是一個酸和一個鹼。",
        // EN (option D): These are both bases. Also, they do not differ by a single proton: they contain different atoms.
        "3": "這兩個都是鹼。而且它們不是只相差一個質子：它們含有不同的原子。",
      },
    },

    // ── r3-1-q009 · multi · exam · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q009": {
      // EN: <p>Which of these are conjugate acid–base pairs? Select all that apply.</p>
      stem: "<p>下列哪些是共軛酸鹼對？選出所有正確選項。</p>",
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
        "數一數氫原子，並檢查電荷。一對剛好相差<em>一個</em> H<sup>+</sup>。",
      ],
      // EN: <p>Each correct pair differs by one H<sup>+</sup>: <span class="chem">H3O+</span>/<span class="chem">H2O</span>, <span class="chem">CH3COOH</span>/<span class="chem">CH3COO-</span> and <span class="chem">NH4+</span>/<span class="chem">NH3</span>. The other two differ by two protons.</p>
      solution: "<p>每個正確的對都相差一個 H<sup>+</sup>：<span class=\"chem\">H3O+</span>/<span class=\"chem\">H2O</span>、<span class=\"chem\">CH3COOH</span>/<span class=\"chem\">CH3COO-</span> 和 <span class=\"chem\">NH4+</span>/<span class=\"chem\">NH3</span>。另外兩個相差兩個質子。</p>",
      misconception: {
        // EN (option B): <span class="chem">H3O+</span> and <span class="chem">OH-</span> differ by <em>two</em> protons. Each is paired with water.
        "1": "<span class=\"chem\">H3O+</span> 和 <span class=\"chem\">OH-</span> 相差<em>兩個</em>質子。它們各自與水成對。",
        // EN (option D): <span class="chem">H2CO3</span> and <span class="chem">CO3^2-</span> differ by two protons. The conjugate base of <span class="chem">H2CO3</span> is <span class="chem">HCO3-</span>.
        "3": "<span class=\"chem\">H2CO3</span> 和 <span class=\"chem\">CO3^2-</span> 相差兩個質子。<span class=\"chem\">H2CO3</span> 的共軛鹼是 <span class=\"chem\">HCO3-</span>。",
      },
    },

    // ── r3-1-q010 · short · challenge · SL · Reactivity 3.1.2 · 2 marks
    "r3-1-q010": {
      // EN: <p>When concentrated nitric acid and concentrated sulfuric acid are mixed, this equilibrium is set up:</p><p><span class="chem">HNO3 + H2SO4 <=> H2NO3+ + HSO4-</span></p><p>Deduce the role of <span class="chem">HNO3</span> in this reaction, and identify both conjugate acid–base pairs.</p>
      stem: "<p>把濃硝酸和濃硫酸混合時，會建立以下平衡：</p><p><span class=\"chem\">HNO3 + H2SO4 <=> H2NO3+ + HSO4-</span></p><p>推斷 (deduce) <span class=\"chem\">HNO3</span> 在這個反應中的角色，並指出兩個共軛酸鹼對。</p>",
      hints: [
        // EN: Do not decide from the name “nitric acid”. Compare <span class="chem">HNO3</span> with <span class="chem">H2NO3+</span>: has it gained or lost H<sup>+</sup>?
        "不要憑「硝酸」這個名稱來決定。把 <span class=\"chem\">HNO3</span> 與 <span class=\"chem\">H2NO3+</span> 比較：它是得到還是失去 H<sup>+</sup>？",
        // EN: Sulfuric acid is the stronger acid of the two, so it is the proton donor.
        "兩種酸中，硫酸是較強的酸，所以它是質子給予體。",
      ],
      // EN: <p>A species is an acid or a base only within a given reaction. <span class="chem">H2SO4</span> donates H<sup>+</sup> and <span class="chem">HNO3</span> accepts it.</p>
      solution: "<p>物種只在某個特定反應中才是酸或鹼。<span class=\"chem\">H2SO4</span> 給出 H<sup>+</sup>，<span class=\"chem\">HNO3</span> 則接受它。</p>",
      // EN: <p><span class="chem">HNO3</span> accepts a proton (it becomes <span class="chem">H2NO3+</span>), so here it acts as a Brønsted–Lowry <strong>base</strong>.</p><p>Pairs: <span class="chem">H2SO4</span> (acid) / <span class="chem">HSO4-</span> (conjugate base); <span class="chem">H2NO3+</span> (conjugate acid) / <span class="chem">HNO3</span> (base).</p>
      answer: "<p><span class=\"chem\">HNO3</span> 接受一個質子（變成 <span class=\"chem\">H2NO3+</span>），所以在這裏它作為布忍斯特–勞里<strong>鹼</strong>。</p><p>共軛對：<span class=\"chem\">H2SO4</span>（酸）/ <span class=\"chem\">HSO4-</span>（共軛鹼）；<span class=\"chem\">H2NO3+</span>（共軛酸）/ <span class=\"chem\">HNO3</span>（鹼）。</p>",
      markscheme: [
        // EN: HNO<sub>3</sub> is a (Brønsted–Lowry) base: it accepts a proton from H<sub>2</sub>SO<sub>4</sub>.
        "HNO<sub>3</sub> 是（布忍斯特–勞里）鹼：它從 H<sub>2</sub>SO<sub>4</sub> 接受一個質子。",
        // EN: Both pairs correct: H<sub>2</sub>SO<sub>4</sub> / HSO<sub>4</sub><sup>−</sup> and H<sub>2</sub>NO<sub>3</sub><sup>+</sup> / HNO<sub>3</sub>.
        "兩個共軛對都正確：H<sub>2</sub>SO<sub>4</sub> / HSO<sub>4</sub><sup>−</sup> 和 H<sub>2</sub>NO<sub>3</sub><sup>+</sup> / HNO<sub>3</sub>。",
      ],
    },

    // ── r3-1-q011 · mcq · foundation · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q011": {
      // EN: <p>Which species is amphiprotic?</p>
      stem: "<p>哪個物種是兩性質子物種？</p>",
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
        "兩性質子物種必須既能給出 H<sup>+</sup>（需要有 H），又能接受 H<sup>+</sup>（需要有孤電子對）。",
      ],
      // EN: <p><span class="chem">HCO3-</span> can donate a proton (to form <span class="chem">CO3^2-</span>) and accept a proton (to form <span class="chem">H2CO3</span>). It is <strong>amphiprotic</strong>.</p>
      solution: "<p><span class=\"chem\">HCO3-</span> 能給出質子（生成 <span class=\"chem\">CO3^2-</span>），也能接受質子（生成 <span class=\"chem\">H2CO3</span>）。它是<strong>兩性質子物種</strong>。</p>",
      misconception: {
        // EN (option A): The carbonate ion can accept a proton, but it has no hydrogen to donate. It can only act as a base.
        "0": "碳酸根離子能接受質子，但它沒有氫可以給出。它只能作為鹼。",
        // EN (option B): <span class="chem">NH4+</span> can donate a proton, but nitrogen has no lone pair left to accept another one. It can only act as an acid.
        "1": "<span class=\"chem\">NH4+</span> 能給出質子，但氮原子已沒有孤電子對去接受另一個質子。它只能作為酸。",
        // EN (option C): The chloride ion has no hydrogen to donate, so it cannot act as an acid.
        "2": "氯離子沒有氫可以給出，所以不能作為酸。",
      },
    },

    // ── r3-1-q012 · short · exam · SL · Reactivity 3.1.3 · 2 marks
    "r3-1-q012": {
      // EN: <p>The dihydrogenphosphate ion, <span class="chem">H2PO4-</span>, is amphiprotic. Formulate two equations to show it acting as a Brønsted–Lowry acid with hydroxide ions and as a Brønsted–Lowry base with hydronium ions.</p>
      stem: "<p>磷酸二氫根離子 <span class=\"chem\">H2PO4-</span> 是兩性質子物種。擬定兩條方程式，顯示它與氫氧離子反應時作為布忍斯特–勞里酸，與水合氫離子反應時作為布忍斯特–勞里鹼。</p>",
      hints: [
        // EN: As an acid it loses one H<sup>+</sup>: one H fewer and one more negative charge.
        "作為酸時，它失去一個 H<sup>+</sup>：少一個 H，負電荷多一個。",
        // EN: As a base it gains one H<sup>+</sup>: one H more and one less negative charge.
        "作為鹼時，它得到一個 H<sup>+</sup>：多一個 H，負電荷少一個。",
      ],
      // EN: <p>As an acid: <span class="chem">H2PO4- + OH- -> HPO4^2- + H2O</span></p><p>As a base: <span class="chem">H2PO4- + H3O+ -> H3PO4 + H2O</span></p>
      answer: "<p>作為酸：<span class=\"chem\">H2PO4- + OH- -> HPO4^2- + H2O</span></p><p>作為鹼：<span class=\"chem\">H2PO4- + H3O+ -> H3PO4 + H2O</span></p>",
      markscheme: [
        // EN: Acid: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + OH<sup>−</sup> → HPO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O (correct product charge).
        "作為酸：H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + OH<sup>−</sup> → HPO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O（產物的電荷正確）。",
        // EN: Base: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → H<sub>3</sub>PO<sub>4</sub> + H<sub>2</sub>O. Accept equilibrium arrows, and H<sup>+</sup> for H<sub>3</sub>O<sup>+</sup>.
        "作為鹼：H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → H<sub>3</sub>PO<sub>4</sub> + H<sub>2</sub>O。接受平衡箭頭，以及以 H<sup>+</sup> 代替 H<sub>3</sub>O<sup>+</sup>。",
      ],
    },

    // ── r3-1-q013 · multi · exam · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q013": {
      // EN: <p>Which of these species are amphiprotic? Select all that apply.</p>
      stem: "<p>下列哪些物種是兩性質子物種？選出所有正確選項。</p>",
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
        "甘氨酸，<span class=\"chem\">H2NCH2COOH</span>",
      ],
      hints: [
        // EN: Check each species for a hydrogen that can be lost as H<sup>+</sup> <em>and</em> a lone pair that can accept one.
        "檢查每個物種有沒有可以作為 H<sup>+</sup> 失去的氫，<em>而且</em>有沒有能接受質子的孤對電子。",
      ],
      // EN: <p>Water (<span class="chem">OH-</span> / <span class="chem">H3O+</span>), dihydrogenphosphate (<span class="chem">HPO4^2-</span> / <span class="chem">H3PO4</span>) and glycine (–COOH donates, –NH<sub>2</sub> accepts) can all donate and accept a proton.</p>
      solution: "<p>水（<span class=\"chem\">OH-</span> / <span class=\"chem\">H3O+</span>）、磷酸二氫根離子（<span class=\"chem\">HPO4^2-</span> / <span class=\"chem\">H3PO4</span>）和甘氨酸（–COOH 給出，–NH<sub>2</sub> 接受）都能給出和接受質子。</p>",
      misconception: {
        // EN (option C): <span class="chem">NH4+</span> has no lone pair to accept a second proton, so it can only donate.
        "2": "<span class=\"chem\">NH4+</span> 沒有孤電子對去接受第二個質子，所以它只能給出。",
        // EN (option D): <span class="chem">SO4^2-</span> has no hydrogen to donate, so it can only accept a proton.
        "3": "<span class=\"chem\">SO4^2-</span> 沒有氫可以給出，所以它只能接受質子。",
      },
    },

    // ── r3-1-q014 · mcq · challenge · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q014": {
      // EN: <p>The hydrogenphosphate ion, <span class="chem">HPO4^2-</span>, is amphiprotic. Which row shows the species formed when it acts as an acid and when it acts as a base?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">Acting as an acid</th><th scope="col">Acting as a base</th></tr></thead><tbody><tr><th scope="row">A</th><td><span class="chem">PO4^3-</span></td><td><span class="chem">H2PO4-</span></td></tr><tr><th scope="row">B</th><td><span class="chem">H2PO4-</span></td><td><span class="chem">PO4^3-</span></td></tr><tr><th scope="row">C</th><td><span class="chem">PO4^2-</span></td><td><span class="chem">H2PO4^2-</span></td></tr><tr><th scope="row">D</th><td><span class="chem">PO4^3-</span></td><td><span class="chem">H3PO4</span></td></tr></tbody></table></div>
      stem: "<p>磷酸氫根離子 <span class=\"chem\">HPO4^2-</span> 是兩性質子物種。哪一行顯示它作為酸和作為鹼時所生成的物種？</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\">作為酸</th><th scope=\"col\">作為鹼</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td><span class=\"chem\">PO4^3-</span></td><td><span class=\"chem\">H2PO4-</span></td></tr><tr><th scope=\"row\">B</th><td><span class=\"chem\">H2PO4-</span></td><td><span class=\"chem\">PO4^3-</span></td></tr><tr><th scope=\"row\">C</th><td><span class=\"chem\">PO4^2-</span></td><td><span class=\"chem\">H2PO4^2-</span></td></tr><tr><th scope=\"row\">D</th><td><span class=\"chem\">PO4^3-</span></td><td><span class=\"chem\">H3PO4</span></td></tr></tbody></table></div>",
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
        "氫的數目改變一個，電荷也朝相配的方向改變一個。",
      ],
      // EN: <div class="worked__math"><span class="chem">HPO4^2- -> PO4^3- + H+</span> (acid)</div><div class="worked__math"><span class="chem">HPO4^2- + H+ -> H2PO4-</span> (base)</div><p>So row <strong>A</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">HPO4^2- -> PO4^3- + H+</span>（酸）</div><div class=\"worked__math\"><span class=\"chem\">HPO4^2- + H+ -> H2PO4-</span>（鹼）</div><p>所以是 <strong>A</strong> 行。</p>",
      misconception: {
        // EN (option A): The columns are swapped. An acid <em>loses</em> H<sup>+</sup>, so it ends up with fewer hydrogens; a base gains H<sup>+</sup>.
        "0": "兩欄調轉了。酸會<em>失去</em> H<sup>+</sup>，所以氫的數目較少；鹼會得到 H<sup>+</sup>。",
        // EN (option B): The hydrogen counts are right but the charges are not. Losing H<sup>+</sup> makes the charge one more negative; gaining H<sup>+</sup> makes it one less negative.
        "1": "氫的數目正確，但電荷不正確。失去 H<sup>+</sup> 會使負電荷多一個；得到 H<sup>+</sup> 會使負電荷少一個。",
        // EN (option D): <span class="chem">H3PO4</span> is two protons away from <span class="chem">HPO4^2-</span>. Acting as a base, it gains only one.
        "3": "<span class=\"chem\">H3PO4</span> 與 <span class=\"chem\">HPO4^2-</span> 相差兩個質子。作為鹼時，它只得到一個。",
      },
    },

    // ── r3-1-q015 · numeric · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q015": {
      // EN: <p>A solution has [H<sup>+</sup>] = 4.7 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>. Calculate its pH. Give your answer to 2 decimal places.</p>
      stem: "<p>某溶液的 [H<sup>+</sup>] = 4.7 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span>。計算 (calculate) 它的 pH。答案取至小數點後 2 位。</p>",
      hints: [
        // EN: pH = −log<sub>10</sub>[H<sup>+</sup>].
        "pH = −log<sub>10</sub>[H<sup>+</sup>].",
        // EN: The answer is between 2 and 3.
        "答案介乎 2 和 3 之間。",
      ],
      // EN: <div class="worked__math">pH = −log<sub>10</sub>(4.7 × 10<sup>−3</sup>) = 2.3279…</div><p>pH = <strong>2.33</strong></p>
      solution: "<div class=\"worked__math\">pH = −log<sub>10</sub>(4.7 × 10<sup>−3</sup>) = 2.3279…</div><p>pH = <strong>2.33</strong></p>",
    },

    // ── r3-1-q016 · numeric · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q016": {
      // EN: <p>A sample of tomato juice has a pH of 5.62. Calculate [H<sup>+</sup>] in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>一份番茄汁樣本的 pH 為 5.62。計算 [H<sup>+</sup>]，以 <span class=\"unit\">mol dm-3</span> 為單位。</p>",
      hints: [
        // EN: [H<sup>+</sup>] = 10<sup>−pH</sup>. Do not forget the minus sign.
        "[H<sup>+</sup>] = 10<sup>−pH</sup>。不要忘記負號。",
        // EN: The answer is between 10<sup>−5</sup> and 10<sup>−6</sup>.
        "答案介乎 10<sup>−5</sup> 和 10<sup>−6</sup> 之間。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−5.62</sup> = 2.40 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><p>Accept 2.4 × 10<sup>−6</sup> <span class="unit">mol dm-3</span>.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−5.62</sup> = 2.40 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><p>接受 2.4 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span>。</p>",
    },

    // ── r3-1-q017 · mcq · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q017": {
      // EN: <p>Solution X has a pH of 3. Solution Y has a pH of 5. How does [H<sup>+</sup>] in X compare with [H<sup>+</sup>] in Y?</p>
      stem: "<p>溶液 X 的 pH 為 3，溶液 Y 的 pH 為 5。X 的 [H<sup>+</sup>] 與 Y 的 [H<sup>+</sup>] 相比如何？</p>",
      options: [
        // EN: [H<sup>+</sup>] in X is 2 times greater.
        "X 的 [H<sup>+</sup>] 大 2 倍。",
        // EN: [H<sup>+</sup>] in X is 100 times smaller.
        "X 的 [H<sup>+</sup>] 小 100 倍。",
        // EN: [H<sup>+</sup>] in X is 100 times greater.
        "X 的 [H<sup>+</sup>] 大 100 倍。",
        // EN: [H<sup>+</sup>] in X is 5/3 times greater.
        "X 的 [H<sup>+</sup>] 大 5/3 倍。",
      ],
      hints: [
        // EN: Each pH unit is a tenfold change in [H<sup>+</sup>].
        "pH 每個單位代表 [H<sup>+</sup>] 的十倍變化。",
      ],
      // EN: <p>The pH values differ by 2, so the concentrations differ by 10<sup>2</sup> = 100. X has the lower pH, so its [H<sup>+</sup>] is <strong>100 times greater</strong>.</p>
      solution: "<p>pH 值相差 2，所以濃度相差 10<sup>2</sup> = 100。X 的 pH 較低，所以它的 [H<sup>+</sup>] <strong>大 100 倍</strong>。</p>",
      misconception: {
        // EN (option A): pH is a logarithmic scale. A difference of 2 pH units is not a factor of 2.
        "0": "pH 是對數標度。pH 相差 2 個單位，並不是相差 2 倍。",
        // EN (option B): A <em>lower</em> pH means a <em>higher</em> [H<sup>+</sup>]. X has the lower pH.
        "1": "pH <em>越低</em>，[H<sup>+</sup>] <em>越高</em>。X 的 pH 較低。",
        // EN (option D): You cannot divide pH values to compare concentrations. Each pH unit is a factor of 10.
        "3": "你不能用 pH 值相除來比較濃度。每個 pH 單位是 10 倍。",
      },
    },

    // ── r3-1-q018 · mcq · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q018": {
      // EN: <p>A student wants to measure the pH of a colourless solution to 2 decimal places. What should the student use?</p>
      stem: "<p>一位同學想把一種無色溶液的 pH 量度至小數點後 2 位。他應該使用甚麼？</p>",
      options: [
        // EN: Universal indicator paper and a colour chart.
        "通用指示劑試紙和比色表。",
        // EN: Red and blue litmus paper.
        "紅色和藍色石蕊試紙。",
        // EN: A thermometer, because neutralization is exothermic.
        "溫度計，因為中和作用是放熱的。",
        // EN: A calibrated pH meter.
        "已校正的 pH 計。",
      ],
      hints: [
        // EN: Which instrument gives a numerical reading?
        "哪種儀器能給出數值讀數？",
      ],
      // EN: <p>A <strong>pH meter</strong>, calibrated with buffer solutions of known pH, reads pH to 1 or 2 decimal places. Universal indicator is quicker but only gives an approximate value.</p>
      solution: "<p>以已知 pH 的緩衝溶液校正過的 <strong>pH 計</strong>，可以讀出 pH 至小數點後 1 或 2 位。通用指示劑較快，但只能給出近似值。</p>",
      misconception: {
        // EN (option A): Universal indicator gives the pH only to about the nearest whole number, by comparing colours.
        "0": "通用指示劑靠比較顏色，只能把 pH 準確至最接近的整數。",
        // EN (option B): Litmus shows only whether a solution is acidic or alkaline. It gives no pH value.
        "1": "石蕊只能顯示溶液是酸性還是鹼性，並不能給出 pH 值。",
        // EN (option C): A thermometer measures temperature, not pH. A temperature change does not tell you the pH of a solution.
        "2": "溫度計量度溫度，不是 pH。溫度的變化不能告訴你溶液的 pH。",
      },
    },

    // ── r3-1-q019 · mcq · exam · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q019": {
      // EN: <p>10.0 <span class="unit">cm3</span> of hydrochloric acid with pH 1.00 is diluted with water to a total volume of 1.00 <span class="unit">dm3</span>. What is the pH of the diluted solution?</p>
      stem: "<p>把 10.0 <span class=\"unit\">cm3</span> pH 為 1.00 的鹽酸用水稀釋至總體積 1.00 <span class=\"unit\">dm3</span>。稀釋後溶液的 pH 是多少？</p>",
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
        "體積增加了多少倍？",
        // EN: Each tenfold dilution of a strong acid raises the pH by 1.
        "強酸每稀釋十倍，pH 就上升 1。",
      ],
      // EN: <p>The volume increases from 10.0 <span class="unit">cm3</span> to 1000 <span class="unit">cm3</span>: a factor of 100. [H<sup>+</sup>] falls from 0.100 to 1.00 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>, so the pH rises by 2, to <strong>3.00</strong>.</p>
      solution: "<p>體積由 10.0 <span class=\"unit\">cm3</span> 增加到 1000 <span class=\"unit\">cm3</span>：增加 100 倍。[H<sup>+</sup>] 由 0.100 降至 1.00 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span>，所以 pH 上升 2，至 <strong>3.00</strong>。</p>",
      misconception: {
        // EN (option A): Dilution lowers [H<sup>+</sup>], so the pH must change. Strength (full ionization) does not change, but concentration does.
        "0": "稀釋會降低 [H<sup>+</sup>]，所以 pH 必然改變。強度（完全電離）不會改變，但濃度會改變。",
        // EN (option B): That is a tenfold dilution. 10.0 <span class="unit">cm3</span> to 1000 <span class="unit">cm3</span> is a hundredfold dilution.
        "1": "那是稀釋十倍。10.0 <span class=\"unit\">cm3</span> 變成 1000 <span class=\"unit\">cm3</span> 是稀釋一百倍。",
        // EN (option D): A pH below zero would need [H<sup>+</sup>] greater than 1 <span class="unit">mol dm-3</span>. Diluting makes [H<sup>+</sup>] smaller, so the pH goes up.
        "3": "pH 低於零，需要 [H<sup>+</sup>] 大於 1 <span class=\"unit\">mol dm-3</span>。稀釋使 [H<sup>+</sup>] 變小，所以 pH 會上升。",
      },
    },

    // ── r3-1-q020 · numeric · exam · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q020": {
      // EN: <p>A solution of hydrochloric acid has a pH of 1.35. Calculate the concentration of the hydrochloric acid, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>某鹽酸溶液的 pH 為 1.35。計算鹽酸的濃度，以 <span class=\"unit\">mol dm-3</span> 為單位。</p>",
      hints: [
        // EN: HCl is a strong acid, so its concentration equals [H<sup>+</sup>].
        "HCl 是強酸，所以它的濃度等於 [H<sup>+</sup>]。",
        // EN: [H<sup>+</sup>] = 10<sup>−1.35</sup>.
        "[H<sup>+</sup>] = 10<sup>−1.35</sup>.",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−1.35</sup> = 0.0447 <span class="unit">mol dm-3</span></div><p>HCl is fully ionized, so <i>c</i>(HCl) = <strong>0.045 <span class="unit">mol dm-3</span></strong> (0.0447).</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−1.35</sup> = 0.0447 <span class=\"unit\">mol dm-3</span></div><p>HCl 完全電離，所以 <i>c</i>(HCl) = <strong>0.045 <span class=\"unit\">mol dm-3</span></strong> (0.0447)。</p>",
    },

    // ── r3-1-q021 · numeric · challenge · SL · Reactivity 3.1.4 · 2 marks
    "r3-1-q021": {
      // EN: <p>Equal volumes of two solutions of nitric acid are mixed. One has a pH of 2.00 and the other a pH of 4.00. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>把相同體積的兩種硝酸溶液混合。其中一種的 pH 為 2.00，另一種的 pH 為 4.00。計算混合物的 pH。答案取至小數點後 2 位。</p>",
      hints: [
        // EN: You cannot average pH values. Convert each pH to [H<sup>+</sup>] first.
        "你不能把 pH 值取平均數。先把每個 pH 轉換成 [H<sup>+</sup>]。",
        // EN: Mixing equal volumes halves each concentration. Add the two halved concentrations, then take −log<sub>10</sub>.
        "混合相同體積會使每個濃度減半。把兩個減半後的濃度相加，然後取 −log<sub>10</sub>。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> and 1.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">after mixing: [H<sup>+</sup>] = (0.0100 + 0.000100) / 2 = 0.00505 <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(0.00505) = 2.2967… = <strong>2.30</strong></div><p>The average of the two pH values, 3.00, is wrong: the more acidic solution dominates because pH is a log scale.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> 和 1.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">混合後：[H<sup>+</sup>] = (0.0100 + 0.000100) / 2 = 0.00505 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(0.00505) = 2.2967… = <strong>2.30</strong></div><p>把兩個 pH 值取平均數 3.00 是錯的：因為 pH 是對數標度，酸性較強的溶液佔主導。</p>",
    },

    // ── r3-1-q022 · mcq · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q022": {
      // EN: <p>A solution at 298 K has [H<sup>+</sup>] = 1.0 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>. What is [OH<sup>−</sup>]?</p>
      stem: "<p>298 K 時某溶液的 [H<sup>+</sup>] = 1.0 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span>。[OH<sup>−</sup>] 是多少？</p>",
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
        "298 K 時 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup>。",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 1.0 × 10<sup>−3</sup> = <strong>1.0 × 10<sup>−11</sup> <span class="unit">mol dm-3</span></strong></div>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 1.0 × 10<sup>−3</sup> = <strong>1.0 × 10<sup>−11</sup> <span class=\"unit\">mol dm-3</span></strong></div>",
      misconception: {
        // EN (option A): [H<sup>+</sup>] and [OH<sup>−</sup>] are equal only in a neutral solution. This solution is acidic.
        "0": "只有在中性溶液中，[H<sup>+</sup>] 和 [OH<sup>−</sup>] 才相等。這個溶液是酸性的。",
        // EN (option B): You multiplied <i>K</i><sub>w</sub> by [H<sup>+</sup>]. Rearrange <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] and divide.
        "1": "你把 <i>K</i><sub>w</sub> 乘以 [H<sup>+</sup>]。應該改寫 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>]，然後相除。",
        // EN (option C): You divided the wrong way round. A concentration of 10<sup>11</sup> <span class="unit">mol dm-3</span> is impossible.
        "2": "你除反了。10<sup>11</sup> <span class=\"unit\">mol dm-3</span> 的濃度是不可能的。",
      },
    },

    // ── r3-1-q023 · numeric · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q023": {
      // EN: <p>Calculate the pH of 0.020 <span class="unit">mol dm-3</span> sodium hydroxide solution at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>計算 298 K 時 0.020 <span class=\"unit\">mol dm-3</span> 氫氧化鈉溶液的 pH。答案取至小數點後 2 位。</p>",
      hints: [
        // EN: NaOH is a strong base: [OH<sup>−</sup>] = 0.020 <span class="unit">mol dm-3</span>.
        "NaOH 是強鹼：[OH<sup>−</sup>] = 0.020 <span class=\"unit\">mol dm-3</span>。",
        // EN: [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020. Then pH = −log<sub>10</sub>[H<sup>+</sup>].
        "[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020。然後 pH = −log<sub>10</sub>[H<sup>+</sup>]。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020 = 5.0 × 10<sup>−13</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(5.0 × 10<sup>−13</sup>) = 12.30</div><p>pH = <strong>12.30</strong></p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020 = 5.0 × 10<sup>−13</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(5.0 × 10<sup>−13</sup>) = 12.30</div><p>pH = <strong>12.30</strong></p>",
    },

    // ── r3-1-q024 · order · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q024": {
      // EN: <p>Put these steps in order to calculate the pH of a solution of a strong base, such as potassium hydroxide, of known concentration.</p>
      stem: "<p>把以下步驟按次序排列，以計算已知濃度的強鹼溶液（例如氫氧化鉀）的 pH。</p>",
      options: [
        // EN: Write [OH<sup>−</sup>] equal to the concentration of the base.
        "寫出 [OH<sup>−</sup>] 等於鹼的濃度。",
        // EN: Divide <i>K</i><sub>w</sub> (1.00 × 10<sup>−14</sup>) by [OH<sup>−</sup>] to find [H<sup>+</sup>].
        "把 <i>K</i><sub>w</sub>（1.00 × 10<sup>−14</sup>）除以 [OH<sup>−</sup>]，求出 [H<sup>+</sup>]。",
        // EN: Calculate pH = −log<sub>10</sub>[H<sup>+</sup>].
        "計算 pH = −log<sub>10</sub>[H<sup>+</sup>]。",
        // EN: Round to 2 decimal places and check that the pH is above 7.
        "約整至小數點後 2 位，並檢查 pH 是否高於 7。",
      ],
      hints: [
        // EN: You need [H<sup>+</sup>] before you can use the pH equation.
        "要先有 [H<sup>+</sup>]，才能使用 pH 方程式。",
      ],
      // EN: <p>A strong base gives [OH<sup>−</sup>] directly. <i>K</i><sub>w</sub> converts it to [H<sup>+</sup>], and then pH = −log<sub>10</sub>[H<sup>+</sup>]. An alkaline solution must have pH above 7 at 298 K.</p>
      solution: "<p>強鹼直接給出 [OH<sup>−</sup>]。<i>K</i><sub>w</sub> 把它換算成 [H<sup>+</sup>]，然後 pH = −log<sub>10</sub>[H<sup>+</sup>]。鹼性溶液在 298 K 時的 pH 必定高於 7。</p>",
    },

    // ── r3-1-q025 · numeric · exam · SL · Reactivity 3.1.5 · 2 marks
    "r3-1-q025": {
      // EN: <p>Calculate the pH of 0.0035 <span class="unit">mol dm-3</span> lithium hydroxide solution at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>計算 298 K 時 0.0035 <span class=\"unit\">mol dm-3</span> 氫氧化鋰溶液的 pH。答案取至小數點後 2 位。</p>",
      hints: [
        // EN: LiOH is a group 1 hydroxide, so it is a strong base.
        "LiOH 是第 1 族氫氧化物，所以是強鹼。",
        // EN: Find [H<sup>+</sup>] from <i>K</i><sub>w</sub>, then the pH.
        "由 <i>K</i><sub>w</sub> 求 [H<sup>+</sup>]，然後求 pH。",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = 0.0035 <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0035 = 2.86 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(2.86 × 10<sup>−12</sup>) = 11.544… = <strong>11.54</strong></div>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = 0.0035 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0035 = 2.86 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(2.86 × 10<sup>−12</sup>) = 11.544… = <strong>11.54</strong></div>",
    },

    // ── r3-1-q026 · mcq · exam · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q026": {
      // EN: <p>A few drops of concentrated sodium hydroxide solution are added to pure water at 298 K. What happens to [H<sup>+</sup>] and to <i>K</i><sub>w</sub>?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">[H<sup>+</sup>]</th><th scope="col"><i>K</i><sub>w</sub></th></tr></thead><tbody><tr><th scope="row">A</th><td>decreases</td><td>stays the same</td></tr><tr><th scope="row">B</th><td>stays the same</td><td>increases</td></tr><tr><th scope="row">C</th><td>decreases</td><td>decreases</td></tr><tr><th scope="row">D</th><td>falls to zero</td><td>stays the same</td></tr></tbody></table></div>
      stem: "<p>把幾滴濃氫氧化鈉溶液加入 298 K 的純水中。[H<sup>+</sup>] 和 <i>K</i><sub>w</sub> 會有甚麼變化？</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\">[H<sup>+</sup>]</th><th scope=\"col\"><i>K</i><sub>w</sub></th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>減少</td><td>不變</td></tr><tr><th scope=\"row\">B</th><td>不變</td><td>增加</td></tr><tr><th scope=\"row\">C</th><td>減少</td><td>減少</td></tr><tr><th scope=\"row\">D</th><td>降至零</td><td>不變</td></tr></tbody></table></div>",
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
        "在某一溫度下，<i>K</i><sub>w</sub> 是常數。如果 [OH<sup>−</sup>] 上升，[H<sup>+</sup>] 必定會怎樣？",
      ],
      // EN: <p>[OH<sup>−</sup>] increases. Because <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] is constant at 298 K, [H<sup>+</sup>] must decrease. <i>K</i><sub>w</sub> itself does not change: row <strong>A</strong>.</p>
      solution: "<p>[OH<sup>−</sup>] 增加。因為 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] 在 298 K 時是常數，所以 [H<sup>+</sup>] 必定減少。<i>K</i><sub>w</sub> 本身不變：答案是 <strong>A</strong> 行。</p>",
      misconception: {
        // EN (option A): Adding OH<sup>−</sup> cannot leave [H<sup>+</sup>] unchanged, because the product [H<sup>+</sup>][OH<sup>−</sup>] must stay equal to <i>K</i><sub>w</sub>.
        "0": "加入 OH<sup>−</sup> 不可能令 [H<sup>+</sup>] 不變，因為乘積 [H<sup>+</sup>][OH<sup>−</sup>] 必須保持等於 <i>K</i><sub>w</sub>。",
        // EN (option B): <i>K</i><sub>w</sub> depends only on temperature. At 298 K it stays 1.00 × 10<sup>−14</sup>.
        "1": "<i>K</i><sub>w</sub> 只取決於溫度。在 298 K 時它保持 1.00 × 10<sup>−14</sup>。",
        // EN (option D): Every aqueous solution contains some H<sup>+</sup>. [H<sup>+</sup>] becomes very small, but never zero.
        "3": "每個水溶液都含有一些 H<sup>+</sup>。[H<sup>+</sup>] 會變得很小，但永不會是零。",
      },
    },

    // ── r3-1-q027 · multi · exam · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q027": {
      // EN: <p>Which statements about pure water at 298 K are correct? Select all that apply.</p>
      stem: "<p>關於 298 K 時的純水，哪些敘述是正確的？選出所有正確選項。</p>",
      options: [
        // EN: [H<sup>+</sup>] = [OH<sup>−</sup>]
        "[H<sup>+</sup>] = [OH<sup>−</sup>]",
        // EN: [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class="unit">mol dm-3</span>
        "[H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class=\"unit\">mol dm-3</span>",
        // EN: It contains no ions.
        "它不含離子。",
        // EN: <i>K</i><sub>w</sub> = [H<sup>+</sup>] + [OH<sup>−</sup>]
        "<i>K</i><sub>w</sub> = [H<sup>+</sup>] + [OH<sup>−</sup>]",
        // EN: Its pH is 7.00.
        "它的 pH 是 7.00。",
      ],
      hints: [
        // EN: Water ionizes to give equal amounts of H<sup>+</sup> and OH<sup>−</sup>. Use <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup>.
        "水電離時，生成相等量的 H<sup>+</sup> 和 OH<sup>−</sup>。使用 <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup>。",
      ],
      // EN: <p>In pure water [H<sup>+</sup>] = [OH<sup>−</sup>], so [H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup> and [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class="unit">mol dm-3</span>. pH = 7.00. <i>K</i><sub>w</sub> is a product, and water does contain a few ions.</p>
      solution: "<p>在純水中 [H<sup>+</sup>] = [OH<sup>−</sup>]，所以 [H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup>，[H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class=\"unit\">mol dm-3</span>。pH = 7.00。<i>K</i><sub>w</sub> 是乘積，而水確實含有少量離子。</p>",
      misconception: {
        // EN (option C): Water ionizes slightly (<span class="chem">H2O <=> H+ + OH-</span>), so pure water contains a small concentration of ions.
        "2": "水會輕微電離 (<span class=\"chem\">H2O <=> H+ + OH-</span>)，所以純水含有低濃度的離子。",
        // EN (option D): <i>K</i><sub>w</sub> is the <em>product</em> of the two concentrations, not their sum.
        "3": "<i>K</i><sub>w</sub> 是兩個濃度的<em>乘積</em>，不是它們的和。",
      },
    },

    // ── r3-1-q028 · numeric · challenge · SL · Reactivity 3.1.5 · 2 marks
    "r3-1-q028": {
      // EN: <p>In a solution at 298 K, [OH<sup>−</sup>] is exactly 1000 times greater than [H<sup>+</sup>]. Calculate the pH of the solution.</p>
      stem: "<p>在 298 K 的某溶液中，[OH<sup>−</sup>] 剛好比 [H<sup>+</sup>] 大 1000 倍。計算該溶液的 pH。</p>",
      hints: [
        // EN: Write [OH<sup>−</sup>] = 1000[H<sup>+</sup>] and substitute into <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>].
        "寫出 [OH<sup>−</sup>] = 1000[H<sup>+</sup>]，然後代入 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>]。",
        // EN: You get 1000[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup>. Solve for [H<sup>+</sup>].
        "你會得到 1000[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup>。解出 [H<sup>+</sup>]。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] × 1000[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup></div><div class="worked__math">[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−17</sup>, so [H<sup>+</sup>] = 3.16 × 10<sup>−9</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(3.16 × 10<sup>−9</sup>) = <strong>8.50</strong></div><p>Check: pH is above 7, as it must be when [OH<sup>−</sup>] &gt; [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] × 1000[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup></div><div class=\"worked__math\">[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−17</sup>，所以 [H<sup>+</sup>] = 3.16 × 10<sup>−9</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(3.16 × 10<sup>−9</sup>) = <strong>8.50</strong></div><p>檢查：pH 高於 7，當 [OH<sup>−</sup>] &gt; [H<sup>+</sup>] 時必然如此。</p>",
    },

    // ── r3-1-q029 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q029": {
      // EN: <p>Which of these is a weak acid?</p>
      stem: "<p>下列哪一個是弱酸？</p>",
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
        "需要認識的強酸是 HCl、HBr、HI、<span class=\"chem\">HNO3</span> 和 <span class=\"chem\">H2SO4</span>。",
      ],
      // EN: <p>Ethanoic acid, <span class="chem">CH3COOH</span>, is a weak acid: only a small fraction of its molecules ionize in water. The others are strong acids.</p>
      solution: "<p>乙酸 <span class=\"chem\">CH3COOH</span> 是弱酸：它只有一小部分分子在水中電離。其餘都是強酸。</p>",
      misconception: {
        // EN (option A): Nitric acid is one of the strong acids: it is completely ionized in water.
        "0": "硝酸是強酸之一：它在水中完全電離。",
        // EN (option B): Hydrobromic acid is a strong acid, like HCl and HI.
        "1": "氫溴酸是強酸，與 HCl 和 HI 一樣。",
        // EN (option C): Sulfuric acid is a strong acid: its first proton is completely ionized.
        "2": "硫酸是強酸：它的第一個質子完全電離。",
      },
    },

    // ── r3-1-q030 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q030": {
      // EN: <p>What does it mean to say that hydrochloric acid is a <strong>strong</strong> acid?</p>
      stem: "<p>說鹽酸（氫氯酸）是<strong>強</strong>酸，是甚麼意思？</p>",
      options: [
        // EN: It is completely ionized in aqueous solution.
        "它在水溶液中完全電離。",
        // EN: It has a high concentration.
        "它的濃度很高。",
        // EN: It always has a pH below 1.
        "它的 pH 永遠低於 1。",
        // EN: It reacts with metals.
        "它會與金屬反應。",
      ],
      hints: [
        // EN: Strength describes the extent of ionization.
        "強度描述的是電離程度。",
      ],
      // EN: <p>A strong acid is <strong>completely ionized</strong> in aqueous solution: <span class="chem">HCl + H2O -> H3O+ + Cl-</span> goes to completion.</p>
      solution: "<p>強酸在水溶液中<strong>完全電離</strong>：<span class=\"chem\">HCl + H2O -> H3O+ + Cl-</span> 進行至完全。</p>",
      misconception: {
        // EN (option B): Concentration is how much acid is dissolved per dm<sup>3</sup>. Strength is about the extent of ionization. A strong acid can be very dilute.
        "1": "濃度是每 dm<sup>3</sup> 溶解了多少酸。強度關乎電離程度。強酸可以非常稀。",
        // EN (option C): The pH depends on concentration too: 0.0010 <span class="unit">mol dm-3</span> HCl is a strong acid with pH 3.00.
        "2": "pH 也取決於濃度：0.0010 <span class=\"unit\">mol dm-3</span> HCl 是強酸，pH 為 3.00。",
        // EN (option D): Weak acids react with reactive metals too, only more slowly at the same concentration.
        "3": "弱酸也會與活潑金屬反應，只是在相同濃度下較慢。",
      },
    },

    // ── r3-1-q031 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q031": {
      // EN: <p>Which base is a strong base?</p>
      stem: "<p>哪一種鹼是強鹼？</p>",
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
        "你需要認識的強鹼是第 1 族氫氧化物。",
      ],
      // EN: <p>Potassium hydroxide is a group 1 hydroxide. It is completely dissociated into <span class="chem">K+</span> and <span class="chem">OH-</span> in water, so it is a <strong>strong base</strong>.</p>
      solution: "<p>氫氧化鉀是第 1 族氫氧化物。它在水中完全離解成 <span class=\"chem\">K+</span> 和 <span class=\"chem\">OH-</span>，所以是<strong>強鹼</strong>。</p>",
      misconception: {
        // EN (option A): Ammonia reacts with water only partly (<span class="chem">NH3 + H2O <=> NH4+ + OH-</span>). It is a weak base.
        "0": "氨只與水部分反應 (<span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span>)。它是弱鹼。",
        // EN (option C): Methylamine, like ammonia, accepts protons from water only partly. It is a weak base.
        "2": "甲胺與氨一樣，只從水部分接受質子。它是弱鹼。",
        // EN (option D): Water can act as a base, but only very weakly.
        "3": "水可以作為鹼，但鹼性極弱。",
      },
    },

    // ── r3-1-q032 · mcq · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q032": {
      // EN: <p>Separate 50.0 <span class="unit">cm3</span> samples of 0.10 <span class="unit">mol dm-3</span> hydrochloric acid and 0.10 <span class="unit">mol dm-3</span> ethanoic acid each react with an excess of magnesium ribbon. Which is the <strong>same</strong> for both acids?</p>
      stem: "<p>分別把 50.0 <span class=\"unit\">cm3</span> 的 0.10 <span class=\"unit\">mol dm-3</span> 鹽酸和 0.10 <span class=\"unit\">mol dm-3</span> 乙酸，與過量的鎂帶反應。兩種酸有哪一項是<strong>相同</strong>的？</p>",
      options: [
        // EN: The total volume of hydrogen produced.
        "所產生氫氣的總體積。",
        // EN: The initial rate of reaction.
        "反應的初始速率。",
        // EN: The pH before the magnesium is added.
        "加入鎂之前的 pH。",
        // EN: The electrical conductivity of the acid.
        "酸的導電性。",
      ],
      hints: [
        // EN: The two samples contain the same amount (in mol) of acid. What happens to the weak acid equilibrium as H<sup>+</sup> is used up?
        "兩個樣本含有相同的酸的量（以 mol 計）。弱酸的平衡在 H<sup>+</sup> 被消耗時會怎樣？",
      ],
      // EN: <p>Both samples contain 0.0050 mol of acid. As magnesium removes H<sup>+</sup>, the ethanoic acid equilibrium shifts to the right and more molecules ionize, until all the acid has reacted. So the <strong>total volume of hydrogen is the same</strong>; it is just produced more slowly by the weak acid.</p>
      solution: "<p>兩個樣本都含有 0.0050 mol 的酸。鎂移走 H<sup>+</sup> 時，乙酸的平衡向右移動，更多分子電離，直至所有酸都反應完畢。所以<strong>氫氣的總體積相同</strong>；只是弱酸產生氫氣的速度較慢。</p>",
      misconception: {
        // EN (option B): The rate depends on [H<sup>+</sup>], which is much higher in the strong acid. HCl reacts faster.
        "1": "速率取決於 [H<sup>+</sup>]，強酸的這個濃度高得多。HCl 反應較快。",
        // EN (option C): At the same concentration the strong acid has the higher [H<sup>+</sup>], so the lower pH.
        "2": "在相同濃度下，強酸的 [H<sup>+</sup>] 較高，所以 pH 較低。",
        // EN (option D): The strong acid has many more ions in solution, so it conducts better.
        "3": "強酸在溶液中的離子多得多，所以導電性較好。",
      },
    },

    // ── r3-1-q033 · short · exam · SL · Reactivity 3.1.6 · 3 marks
    "r3-1-q033": {
      // EN: <p>You are given two unlabelled bottles. One contains 0.10 <span class="unit">mol dm-3</span> hydrochloric acid and the other 0.10 <span class="unit">mol dm-3</span> ethanoic acid. Describe <strong>two</strong> tests that would tell them apart. For each, state the result for hydrochloric acid and give the reason.</p>
      stem: "<p>你得到兩個沒有標籤的瓶子。一個盛有 0.10 <span class=\"unit\">mol dm-3</span> 鹽酸，另一個盛有 0.10 <span class=\"unit\">mol dm-3</span> 乙酸。描述 (describe) <strong>兩個</strong>可以區分它們的測試。每個測試都要說明鹽酸的結果，並給出原因。</p>",
      hints: [
        // EN: Which properties depend on [H<sup>+</sup>] or on the number of ions in solution?
        "哪些性質取決於 [H<sup>+</sup>] 或溶液中離子的數目？",
        // EN: Do not use total volume of gas or the volume of alkali needed: those are the same for both.
        "不要用氣體的總體積或所需鹼的體積：這兩項對兩者都相同。",
      ],
      // EN: <p>Test 1: measure the pH with a pH meter (or universal indicator). Hydrochloric acid has the lower pH.</p><p>Test 2: measure the electrical conductivity, or add a piece of magnesium (or calcium carbonate) and compare the rate of bubbling. Hydrochloric acid has the higher conductivity and reacts faster.</p><p>Reason: HCl is a strong acid and is completely ionized, so at the same concentration it has a higher [H<sup>+</sup>] (and more ions) than ethanoic acid, which is only partly ionized.</p>
      answer: "<p>測試 1：用 pH 計（或通用指示劑）量度 pH。鹽酸的 pH 較低。</p><p>測試 2：量度導電性，或加入一塊鎂（或碳酸鈣），比較冒出氣泡的速率。鹽酸的導電性較高，反應較快。</p><p>原因：HCl 是強酸，完全電離，所以在相同濃度下，它的 [H<sup>+</sup>]（和離子）比只部分電離的乙酸多。</p>",
      markscheme: [
        // EN: One valid test with the correct result for HCl: lower pH (pH meter or universal indicator).
        "一個有效的測試，並給出 HCl 的正確結果：pH 較低（pH 計或通用指示劑）。",
        // EN: A second valid test with the correct result for HCl: higher conductivity, or faster rate of gas production with Mg / CaCO<sub>3</sub>.
        "第二個有效的測試，並給出 HCl 的正確結果：導電性較高，或與 Mg / CaCO<sub>3</sub> 反應產生氣體的速率較快。",
        // EN: Reason: HCl is completely ionized / a strong acid, so it has a higher [H<sup>+</sup>] (or more ions) at the same concentration.
        "原因：HCl 完全電離 / 是強酸，所以在相同濃度下，它的 [H<sup>+</sup>]（或離子）較多。",
      ],
    },

    // ── r3-1-q034 · order · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q034": {
      // EN: <p>Put these solutions in order of <strong>increasing</strong> pH (lowest pH first). All are at 298 K, and all except water have concentration 0.10 <span class="unit">mol dm-3</span>.</p>
      stem: "<p>把這些溶液按 pH <strong>遞增</strong>的次序排列（pH 最低的排最先）。全部溶液都在 298 K，而且除水外，濃度都是 0.10 <span class=\"unit\">mol dm-3</span>。</p>",
      options: [
        // EN: hydrochloric acid, <span class="chem">HCl</span>
        "鹽酸（氫氯酸），<span class=\"chem\">HCl</span>",
        // EN: ethanoic acid, <span class="chem">CH3COOH</span>
        "乙酸，<span class=\"chem\">CH3COOH</span>",
        // EN: pure water
        "純水",
        // EN: ammonia, <span class="chem">NH3</span>
        "氨，<span class=\"chem\">NH3</span>",
        // EN: sodium hydroxide, <span class="chem">NaOH</span>
        "氫氧化鈉，<span class=\"chem\">NaOH</span>",
      ],
      hints: [
        // EN: Strong acid lowest, strong base highest.
        "強酸最低，強鹼最高。",
        // EN: A weak acid has a higher pH than a strong acid of the same concentration, but it is still below 7. A weak base is above 7 but below a strong base.
        "弱酸的 pH 比相同濃度的強酸高，但仍然低於 7。弱鹼高於 7，但比強鹼低。",
      ],
      // EN: <p>HCl (fully ionized, pH 1.00) &lt; <span class="chem">CH3COOH</span> (partly ionized, pH about 3) &lt; water (7.00) &lt; <span class="chem">NH3</span> (weak base, pH about 11) &lt; NaOH (strong base, pH 13.00).</p>
      solution: "<p>HCl（完全電離，pH 1.00）&lt; <span class=\"chem\">CH3COOH</span>（部分電離，pH 約 3）&lt; 水 (7.00) &lt; <span class=\"chem\">NH3</span>（弱鹼，pH 約 11）&lt; NaOH（強鹼，pH 13.00）。</p>",
    },

    // ── r3-1-q035 · mcq · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q035": {
      // EN: <p>Which statement about acid strength and concentration is correct?</p>
      stem: "<p>關於酸的強度和濃度，哪項敘述是正確的？</p>",
      options: [
        // EN: A strong acid always has a lower pH than a weak acid.
        "強酸的 pH 永遠比弱酸低。",
        // EN: Diluting a weak acid turns it into a strong acid.
        "稀釋弱酸會使它變成強酸。",
        // EN: A concentrated acid is always a strong acid.
        "濃酸永遠是強酸。",
        // EN: A dilute solution of a strong acid can have a higher pH than a concentrated solution of a weak acid.
        "強酸的稀溶液，pH 可以比弱酸的濃溶液高。",
      ],
      hints: [
        // EN: Strength and concentration are separate ideas. pH depends on [H<sup>+</sup>], which depends on both.
        "強度和濃度是兩個不同的概念。pH 取決於 [H<sup>+</sup>]，而它與兩者都有關。",
      ],
      // EN: <p>For example, 0.0010 <span class="unit">mol dm-3</span> HCl has pH 3.00, while 1.0 <span class="unit">mol dm-3</span> ethanoic acid has a pH of about 2.4. A dilute strong acid can have the <strong>higher pH</strong>.</p>
      solution: "<p>例如，0.0010 <span class=\"unit\">mol dm-3</span> HCl 的 pH 為 3.00，而 1.0 <span class=\"unit\">mol dm-3</span> 乙酸的 pH 約為 2.4。稀的強酸，pH 可以<strong>較高</strong>。</p>",
      misconception: {
        // EN (option A): The pH depends on both strength and concentration. A very dilute strong acid has only a small [H<sup>+</sup>].
        "0": "pH 同時取決於強度和濃度。非常稀的強酸，[H<sup>+</sup>] 只是很小。",
        // EN (option B): Strength is a property of the acid (its extent of ionization). Dilution changes the concentration, not whether the acid is strong or weak.
        "1": "強度是酸本身的性質（它的電離程度）。稀釋改變的是濃度，不會改變酸是強還是弱。",
        // EN (option C): Glacial ethanoic acid is very concentrated, but ethanoic acid is still a weak acid.
        "2": "冰乙酸非常濃，但乙酸仍然是弱酸。",
      },
    },

    // ── r3-1-q036 · mcq · challenge · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q036": {
      // EN: <p>In aqueous ethanoic acid the equilibrium below lies well to the left.</p><p><span class="chem">CH3COOH + H2O <=> CH3COO- + H3O+</span></p><p>Which statement explains this?</p>
      stem: "<p>在乙酸水溶液中，以下平衡遠偏向左方。</p><p><span class=\"chem\">CH3COOH + H2O <=> CH3COO- + H3O+</span></p><p>哪項敘述解釋了這一點？</p>",
      options: [
        // EN: <span class="chem">H2O</span> is a stronger base than <span class="chem">CH3COO-</span>.
        "<span class=\"chem\">H2O</span> 是比 <span class=\"chem\">CH3COO-</span> 更強的鹼。",
        // EN: <span class="chem">CH3COOH</span> is a stronger acid than <span class="chem">H3O+</span>.
        "<span class=\"chem\">CH3COOH</span> 是比 <span class=\"chem\">H3O+</span> 更強的酸。",
        // EN: <span class="chem">H3O+</span> is a stronger acid than <span class="chem">CH3COOH</span>.
        "<span class=\"chem\">H3O+</span> 是比 <span class=\"chem\">CH3COOH</span> 更強的酸。",
        // EN: There is more water than ethanoic acid in the solution.
        "溶液中水比乙酸多。",
      ],
      hints: [
        // EN: Two acids compete to donate a proton: <span class="chem">CH3COOH</span> on the left and <span class="chem">H3O+</span> on the right. The equilibrium lies on the side of the <em>weaker</em> acid.
        "兩種酸競爭給出質子：左邊的 <span class=\"chem\">CH3COOH</span> 和右邊的 <span class=\"chem\">H3O+</span>。平衡偏向<em>較弱</em>的酸那一邊。",
      ],
      // EN: <p>An acid–base equilibrium lies on the side of the weaker acid and weaker base. It lies to the left, so <span class="chem">CH3COOH</span> is the weaker acid: <strong><span class="chem">H3O+</span> is the stronger acid</strong> (and <span class="chem">CH3COO-</span> is a stronger base than <span class="chem">H2O</span>).</p>
      solution: "<p>酸鹼平衡偏向較弱的酸和較弱的鹼那一邊。它偏向左方，所以 <span class=\"chem\">CH3COOH</span> 是較弱的酸：<strong><span class=\"chem\">H3O+</span> 是較強的酸</strong>（而且 <span class=\"chem\">CH3COO-</span> 是比 <span class=\"chem\">H2O</span> 更強的鹼）。</p>",
      misconception: {
        // EN (option A): If water were the stronger base, it would win the proton and the equilibrium would lie to the right. In fact <span class="chem">CH3COO-</span> is the stronger base.
        "0": "如果水是較強的鹼，它就會得到質子，平衡就會偏向右方。事實上 <span class=\"chem\">CH3COO-</span> 才是較強的鹼。",
        // EN (option B): If ethanoic acid were the stronger acid, it would give its proton away and the equilibrium would lie to the right.
        "1": "如果乙酸是較強的酸，它就會把質子給出，平衡就會偏向右方。",
        // EN (option D): A large amount of water would push the equilibrium to the right, not the left. The position is set by the relative strengths of the acids and bases.
        "3": "大量的水會把平衡推向右方，而不是左方。平衡位置是由酸和鹼的相對強度決定的。",
      },
    },

    // ── r3-1-q037 · mcq · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q037": {
      // EN: <p>What are the products when hydrochloric acid reacts with calcium carbonate?</p>
      stem: "<p>鹽酸（氫氯酸）與碳酸鈣反應，產物是甚麼？</p>",
      options: [
        // EN: <span class="chem">CaCl2</span> and <span class="chem">H2</span>
        "<span class=\"chem\">CaCl2</span> 和 <span class=\"chem\">H2</span>",
        // EN: <span class="chem">CaCl2</span>, <span class="chem">H2O</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">CaCl2</span>、<span class=\"chem\">H2O</span> 和 <span class=\"chem\">CO2</span>",
        // EN: <span class="chem">CaCl</span>, <span class="chem">H2O</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">CaCl</span>、<span class=\"chem\">H2O</span> 和 <span class=\"chem\">CO2</span>",
        // EN: <span class="chem">Ca(OH)2</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">Ca(OH)2</span> 和 <span class=\"chem\">CO2</span>",
      ],
      hints: [
        // EN: acid + carbonate → salt + water + carbon dioxide.
        "酸 + 碳酸鹽 → 鹽 + 水 + 二氧化碳。",
      ],
      // EN: <div class="worked__math"><span class="chem">CaCO3 + 2HCl -> CaCl2 + H2O + CO2</span></div><p>The products are calcium chloride, water and carbon dioxide.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">CaCO3 + 2HCl -> CaCl2 + H2O + CO2</span></div><p>產物是氯化鈣、水和二氧化碳。</p>",
      misconception: {
        // EN (option A): Hydrogen comes from an acid and a reactive <em>metal</em>. A carbonate gives carbon dioxide and water.
        "0": "氫氣來自酸和活潑<em>金屬</em>。碳酸鹽生成二氧化碳和水。",
        // EN (option C): The calcium ion is <span class="chem">Ca^2+</span>, so it needs two chloride ions: <span class="chem">CaCl2</span>.
        "2": "鈣離子是 <span class=\"chem\">Ca^2+</span>，所以需要兩個氯離子：<span class=\"chem\">CaCl2</span>。",
        // EN (option D): An acid with a carbonate makes a salt of the acid. Hydrochloric acid makes chlorides, not hydroxides.
        "3": "酸與碳酸鹽反應，生成該酸的鹽。鹽酸（氫氯酸）生成氯化物，不是氫氧化物。",
      },
    },

    // ── r3-1-q038 · mcq · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q038": {
      // EN: <p>What is the ionic equation for the neutralization of any strong acid by any strong base in aqueous solution?</p>
      stem: "<p>在水溶液中，任何強酸被任何強鹼中和的離子方程式是甚麼？</p>",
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
        "把旁觀離子（金屬離子和酸的陰離子）省略。",
      ],
      // EN: <p>With the spectator ions removed, every strong acid–strong base neutralization is <span class="chem">H+(aq) + OH-(aq) -> H2O(l)</span>.</p>
      solution: "<p>省略旁觀離子後，每個強酸–強鹼的中和反應都是 <span class=\"chem\">H+(aq) + OH-(aq) -> H2O(l)</span>。</p>",
      misconception: {
        // EN (option A): <span class="chem">Na+</span> and <span class="chem">Cl-</span> are spectator ions. They stay in solution and are left out of the ionic equation.
        "0": "<span class=\"chem\">Na+</span> 和 <span class=\"chem\">Cl-</span> 是旁觀離子。它們留在溶液中，在離子方程式中省略。",
        // EN (option B): Water is not formed from the elements in neutralization. It comes from H<sup>+</sup> and OH<sup>−</sup> ions.
        "1": "中和作用中，水不是由單質生成的。它由 H<sup>+</sup> 和 OH<sup>−</sup> 離子生成。",
        // EN (option C): This is a full equation for one particular acid and base, not the ionic equation that applies to all of them.
        "2": "這是針對某一個酸和鹼的完整方程式，不是適用於所有酸和鹼的離子方程式。",
      },
    },

    // ── r3-1-q039 · multi · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q039": {
      // EN: <p>Which of these react with dilute hydrochloric acid to give a salt and water <strong>only</strong>? Select all that apply.</p>
      stem: "<p>下列哪些與稀鹽酸（稀氫氯酸）反應<strong>只</strong>生成鹽和水？選出所有正確選項。</p>",
      options: [
        // EN: copper(II) oxide, <span class="chem">CuO</span>
        "氧化銅(II)，<span class=\"chem\">CuO</span>",
        // EN: potassium hydroxide, <span class="chem">KOH</span>
        "氫氧化鉀，<span class=\"chem\">KOH</span>",
        // EN: sodium carbonate, <span class="chem">Na2CO3</span>
        "碳酸鈉，<span class=\"chem\">Na2CO3</span>",
        // EN: magnesium, <span class="chem">Mg</span>
        "鎂，<span class=\"chem\">Mg</span>",
        // EN: sodium hydrogencarbonate, <span class="chem">NaHCO3</span>
        "碳酸氫鈉，<span class=\"chem\">NaHCO3</span>",
      ],
      hints: [
        // EN: Metal oxides and hydroxides give salt + water. What else forms with carbonates and hydrogencarbonates?
        "金屬氧化物和氫氧化物生成鹽 + 水。碳酸鹽和碳酸氫鹽還會生成甚麼？",
      ],
      // EN: <p>Metal oxides and metal hydroxides give a salt and water only: <span class="chem">CuO + 2HCl -> CuCl2 + H2O</span>, <span class="chem">KOH + HCl -> KCl + H2O</span>. Carbonates and hydrogencarbonates also give <span class="chem">CO2</span>; magnesium gives <span class="chem">H2</span>.</p>
      solution: "<p>金屬氧化物和金屬氫氧化物只生成鹽和水：<span class=\"chem\">CuO + 2HCl -> CuCl2 + H2O</span>、<span class=\"chem\">KOH + HCl -> KCl + H2O</span>。碳酸鹽和碳酸氫鹽還會生成 <span class=\"chem\">CO2</span>；鎂生成 <span class=\"chem\">H2</span>。</p>",
      misconception: {
        // EN (option C): A carbonate also gives carbon dioxide.
        "2": "碳酸鹽還會生成二氧化碳。",
        // EN (option D): A metal gives a salt and hydrogen, not water. That is a redox reaction.
        "3": "金屬生成鹽和氫氣，不是水。那是氧化還原反應。",
        // EN (option E): A hydrogencarbonate also gives carbon dioxide.
        "4": "碳酸氫鹽還會生成二氧化碳。",
      },
    },

    // ── r3-1-q040 · mcq · exam · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q040": {
      // EN: <p>Which is the correctly balanced equation for the reaction of sulfuric acid with potassium hydroxide?</p>
      stem: "<p>哪一條是硫酸與氫氧化鉀反應的正確配平方程式？</p>",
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
        "先由電荷寫出鹽的化學式：<span class=\"chem\">K+</span> 和 <span class=\"chem\">SO4^2-</span>。",
      ],
      // EN: <p><span class="chem">K2SO4</span> needs two <span class="chem">KOH</span>. Two H<sup>+</sup> from the acid and two OH<sup>−</sup> from the base form two <span class="chem">H2O</span>: <span class="chem">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>.</p>
      solution: "<p><span class=\"chem\">K2SO4</span> 需要兩個 <span class=\"chem\">KOH</span>。酸提供的兩個 H<sup>+</sup> 和鹼提供的兩個 OH<sup>−</sup>，形成兩個 <span class=\"chem\">H2O</span>：<span class=\"chem\">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>。</p>",
      misconception: {
        // EN (option A): The sulfate ion is <span class="chem">SO4^2-</span> and the potassium ion is <span class="chem">K+</span>, so potassium sulfate is <span class="chem">K2SO4</span>.
        "0": "硫酸根離子是 <span class=\"chem\">SO4^2-</span>，鉀離子是 <span class=\"chem\">K+</span>，所以硫酸鉀是 <span class=\"chem\">K2SO4</span>。",
        // EN (option B): Count the hydrogens: 4 H on the left (2 from the acid, 2 from the hydroxide) need 2 <span class="chem">H2O</span> on the right.
        "1": "數一數氫原子：左邊有 4 個 H（酸 2 個，氫氧化物 2 個），所以右邊需要 2 個 <span class=\"chem\">H2O</span>。",
        // EN (option C): Neutralization forms water, not hydrogen and oxygen gases.
        "2": "中和作用生成水，不是氫氣和氧氣。",
      },
    },

    // ── r3-1-q041 · short · exam · SL · Reactivity 3.1.7 · 2 marks
    "r3-1-q041": {
      // EN: <p>Formulate balanced equations for the reactions of:</p><ol type="a"><li>nitric acid with magnesium oxide</li><li>sulfuric acid with sodium hydrogencarbonate.</li></ol>
      stem: "<p>擬定 (formulate) 以下反應的配平方程式：</p><ol type=\"a\"><li>硝酸與氧化鎂</li><li>硫酸與碳酸氫鈉。</li></ol>",
      hints: [
        // EN: Magnesium forms <span class="chem">Mg^2+</span>, so its nitrate needs two <span class="chem">NO3-</span>.
        "鎂形成 <span class=\"chem\">Mg^2+</span>，所以它的硝酸鹽需要兩個 <span class=\"chem\">NO3-</span>。",
        // EN: Sodium sulfate is <span class="chem">Na2SO4</span>, so you need two <span class="chem">NaHCO3</span>. Each one gives one <span class="chem">H2O</span> and one <span class="chem">CO2</span>.
        "硫酸鈉是 <span class=\"chem\">Na2SO4</span>，所以需要兩個 <span class=\"chem\">NaHCO3</span>。每個生成一個 <span class=\"chem\">H2O</span> 和一個 <span class=\"chem\">CO2</span>。",
      ],
      // EN: <p>a) <span class="chem">MgO + 2HNO3 -> Mg(NO3)2 + H2O</span></p><p>b) <span class="chem">2NaHCO3 + H2SO4 -> Na2SO4 + 2H2O + 2CO2</span></p>
      answer: "<p>a) <span class=\"chem\">MgO + 2HNO3 -> Mg(NO3)2 + H2O</span></p><p>b) <span class=\"chem\">2NaHCO3 + H2SO4 -> Na2SO4 + 2H2O + 2CO2</span></p>",
      markscheme: [
        // EN: MgO + 2HNO<sub>3</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O (correct salt formula and balanced).
        "MgO + 2HNO<sub>3</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O（鹽的化學式正確，並已配平）。",
        // EN: 2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub> (correct products and balanced).
        "2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub>（產物正確，並已配平）。",
      ],
    },

    // ── r3-1-q042 · numeric · exam · SL · Reactivity 3.1.7 · 2 marks
    "r3-1-q042": {
      // EN: <p>25.00 <span class="unit">cm3</span> of hydrochloric acid is exactly neutralized by 18.40 <span class="unit">cm3</span> of 0.120 <span class="unit">mol dm-3</span> sodium hydroxide solution. Calculate the concentration of the hydrochloric acid, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>25.00 <span class=\"unit\">cm3</span> 鹽酸剛好被 18.40 <span class=\"unit\">cm3</span> 0.120 <span class=\"unit\">mol dm-3</span> 氫氧化鈉溶液中和。計算鹽酸的濃度，以 <span class=\"unit\">mol dm-3</span> 為單位。</p>",
      hints: [
        // EN: Amount of NaOH = <i>c</i> × <i>V</i>, with <i>V</i> in <span class="unit">dm3</span>.
        "NaOH 的量 = <i>c</i> × <i>V</i>，<i>V</i> 以 <span class=\"unit\">dm3</span> 為單位。",
        // EN: HCl and NaOH react 1 : 1. Divide the amount of HCl by 0.02500 <span class="unit">dm3</span>.
        "HCl 和 NaOH 按 1 : 1 反應。把 HCl 的量除以 0.02500 <span class=\"unit\">dm3</span>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.120 × 0.01840 = 2.208 × 10<sup>−3</sup> <span class="unit">mol</span></div><div class="worked__math"><i>n</i>(HCl) = 2.208 × 10<sup>−3</sup> <span class="unit">mol</span> (1 : 1)</div><div class="worked__math"><i>c</i>(HCl) = 2.208 × 10<sup>−3</sup> / 0.02500 = <strong>0.0883 <span class="unit">mol dm-3</span></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.120 × 0.01840 = 2.208 × 10<sup>−3</sup> <span class=\"unit\">mol</span></div><div class=\"worked__math\"><i>n</i>(HCl) = 2.208 × 10<sup>−3</sup> <span class=\"unit\">mol</span> (1 : 1)</div><div class=\"worked__math\"><i>c</i>(HCl) = 2.208 × 10<sup>−3</sup> / 0.02500 = <strong>0.0883 <span class=\"unit\">mol dm-3</span></strong></div>",
    },

    // ── r3-1-q043 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q043": {
      // EN: <p>Sodium hydroxide solution is added to hydrochloric acid. What is the pH at the equivalence point at 298 K?</p>
      stem: "<p>把氫氧化鈉溶液加入鹽酸（氫氯酸）。在 298 K 時，等當點的 pH 是多少？</p>",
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
        "在等當點，只有鹽 (NaCl) 和水存在。",
      ],
      // EN: <p>At the equivalence point, the solution contains only NaCl, a salt of a strong acid and a strong base, in water. It is neutral: <strong>pH 7.00</strong> at 298 K.</p>
      solution: "<p>在等當點，溶液只含有 NaCl（強酸和強鹼所生成的鹽）在水中的溶液。它是中性的：298 K 時 <strong>pH 7.00</strong>。</p>",
      misconception: {
        // EN (option A): pH 1.00 is the pH at the start for 0.10 <span class="unit">mol dm-3</span> HCl, before any base is added.
        "0": "pH 1.00 是 0.10 <span class=\"unit\">mol dm-3</span> HCl 在加入任何鹼之前的起始 pH。",
        // EN (option C): A pH above 7 at the equivalence point happens with a weak acid and a strong base (Additional HL). Here both are strong.
        "2": "等當點的 pH 高於 7，出現在弱酸和強鹼的情況（HL 附加內容）。這裏兩者都是強的。",
        // EN (option D): pH 13 is roughly where the curve levels off, with a large excess of 0.10 <span class="unit">mol dm-3</span> NaOH.
        "3": "pH 13 大約是曲線趨於平穩的位置，這時有大量過量的 0.10 <span class=\"unit\">mol dm-3</span> NaOH。",
      },
    },

    // ── r3-1-q044 · numeric · exam · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q044": {
      // EN: <p>A pH curve is recorded as potassium hydroxide solution is added to 20.00 <span class="unit">cm3</span> of 0.0750 <span class="unit">mol dm-3</span> nitric acid. At what pH does the curve start? Give your answer to 2 decimal places.</p>
      stem: "<p>把氫氧化鉀溶液加入 20.00 <span class=\"unit\">cm3</span> 0.0750 <span class=\"unit\">mol dm-3</span> 硝酸，並記錄 pH 曲線。曲線由哪個 pH 開始？答案取至小數點後 2 位。</p>",
      hints: [
        // EN: Before any base is added, the flask contains only the acid.
        "在加入任何鹼之前，錐形瓶中只有酸。",
        // EN: Nitric acid is strong, so [H<sup>+</sup>] = 0.0750 <span class="unit">mol dm-3</span>.
        "硝酸是強酸，所以 [H<sup>+</sup>] = 0.0750 <span class=\"unit\">mol dm-3</span>。",
      ],
      // EN: <div class="worked__math">pH = −log<sub>10</sub>(0.0750) = 1.1249… = <strong>1.12</strong></div><p>The volume of acid does not affect the starting pH, only its concentration.</p>
      solution: "<div class=\"worked__math\">pH = −log<sub>10</sub>(0.0750) = 1.1249… = <strong>1.12</strong></div><p>起始 pH 與酸的體積無關，只與它的濃度有關。</p>",
    },

    // ── r3-1-q045 · short · exam · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q045": {
      // EN: <p>0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added from a burette to 20.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid, until 40.00 <span class="unit">cm3</span> has been added. Describe the shape of the pH curve, giving the pH at the start, the volume and pH of the equivalence point, and the approximate pH at the end.</p>
      stem: "<p>把 0.100 <span class=\"unit\">mol dm-3</span> 氫氧化鈉由滴定管加入 20.00 <span class=\"unit\">cm3</span> 0.100 <span class=\"unit\">mol dm-3</span> 鹽酸，直至共加入 40.00 <span class=\"unit\">cm3</span>。描述 (describe) pH 曲線的形狀，並給出起始 pH、等當點的體積和 pH，以及終點的大約 pH。</p>",
      hints: [
        // EN: Starting pH: −log<sub>10</sub>(0.100).
        "起始 pH：−log<sub>10</sub>(0.100)。",
        // EN: At 40.00 <span class="unit">cm3</span>, 20.00 <span class="unit">cm3</span> of NaOH is in excess in a total volume of 60.00 <span class="unit">cm3</span>.
        "加至 40.00 <span class=\"unit\">cm3</span> 時，有 20.00 <span class=\"unit\">cm3</span> 的 NaOH 過量，總體積為 60.00 <span class=\"unit\">cm3</span>。",
      ],
      // EN: <div class="worked__math">end: excess OH<sup>−</sup> = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol in 0.06000 <span class="unit">dm3</span></div><div class="worked__math">[OH<sup>−</sup>] = 0.0333 <span class="unit">mol dm-3</span>; [H<sup>+</sup>] = 3.0 × 10<sup>−13</sup>; pH = 12.52</div>
      solution: "<div class=\"worked__math\">終點：過量的 OH<sup>−</sup> = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol，在 0.06000 <span class=\"unit\">dm3</span> 中</div><div class=\"worked__math\">[OH<sup>−</sup>] = 0.0333 <span class=\"unit\">mol dm-3</span>；[H<sup>+</sup>] = 3.0 × 10<sup>−13</sup>；pH = 12.52</div>",
      // EN: <p>The curve starts at pH 1.00 and rises slowly. Around 20.00 <span class="unit">cm3</span> it rises almost vertically, from about pH 3 to about pH 11. The equivalence point is at 20.00 <span class="unit">cm3</span> and pH 7.00. After it the curve levels off, reaching about pH 12.5 at 40.00 <span class="unit">cm3</span>.</p>
      answer: "<p>曲線由 pH 1.00 開始，緩慢上升。在 20.00 <span class=\"unit\">cm3</span> 附近，它近乎垂直地上升，由約 pH 3 到約 pH 11。等當點在 20.00 <span class=\"unit\">cm3</span>、pH 7.00。之後曲線趨於平穩，在 40.00 <span class=\"unit\">cm3</span> 時約為 pH 12.5。</p>",
      markscheme: [
        // EN: Starts at pH 1.00 (and rises slowly at first).
        "由 pH 1.00 開始（起初緩慢上升）。",
        // EN: Steep / almost vertical section with the equivalence point at 20.00 cm<sup>3</sup> and pH 7.
        "陡峭 / 近乎垂直的部分，等當點在 20.00 cm<sup>3</sup>、pH 7。",
        // EN: Levels off at a high pH, about 12.5 (accept 12–13).
        "在高 pH 趨於平穩，約 12.5（接受 12–13）。",
      ],
    },

    // ── r3-1-q046 · multi · exam · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q046": {
      // EN: <p>Which features belong to the pH curve for a strong acid titrated with a strong base? Select all that apply.</p>
      stem: "<p>哪些特徵屬於強酸被強鹼滴定的 pH 曲線？選出所有正確選項。</p>",
      options: [
        // EN: The equivalence point is at pH 7 (at 298 K).
        "等當點在 pH 7（298 K 時）。",
        // EN: There is a steep, almost vertical section around the equivalence point.
        "在等當點附近有一段陡峭、近乎垂直的部分。",
        // EN: The starting pH depends on the concentration of the acid.
        "起始 pH 取決於酸的濃度。",
        // EN: There is a buffer region where the pH changes very little at the start.
        "起初有一個緩衝區，pH 變化極小。",
        // EN: The pH at half the equivalence volume equals the p<i>K</i><sub>a</sub> of the acid.
        "加至等當點體積一半時的 pH，等於酸的 p<i>K</i><sub>a</sub>。",
      ],
      hints: [
        // EN: Two of the options describe weak-acid curves.
        "其中兩個選項描述的是弱酸的曲線。",
      ],
      // EN: <p>A strong acid–strong base curve starts at a pH set by the acid concentration, rises slowly, then rises steeply through pH 7 at the equivalence point and levels off. Buffer regions and p<i>K</i><sub>a</sub> readings belong to weak acid curves.</p>
      solution: "<p>強酸–強鹼的曲線，起始 pH 由酸的濃度決定，緩慢上升，然後在等當點陡峭地上升並經過 pH 7，最後趨於平穩。緩衝區和 p<i>K</i><sub>a</sub> 的讀取屬於弱酸的曲線。</p>",
      misconception: {
        // EN (option D): A buffer region appears when a <em>weak</em> acid is titrated (Additional HL). A strong acid curve just rises slowly at first.
        "3": "滴定<em>弱</em>酸時才會出現緩衝區（HL 附加內容）。強酸的曲線起初只是緩慢上升。",
        // EN (option E): Reading p<i>K</i><sub>a</sub> at half-equivalence applies to weak acids (Additional HL). A strong acid is fully ionized.
        "4": "在半等當點讀取 p<i>K</i><sub>a</sub> 適用於弱酸（HL 附加內容）。強酸是完全電離的。",
      },
    },

    // ── r3-1-q047 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q047": {
      // EN: <p>20.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>把 20.00 <span class=\"unit\">cm3</span> 0.100 <span class=\"unit\">mol dm-3</span> 氫氧化鈉加入 25.00 <span class=\"unit\">cm3</span> 0.100 <span class=\"unit\">mol dm-3</span> 鹽酸。計算混合物的 pH。答案取至小數點後 2 位。</p>",
      hints: [
        // EN: Find the amounts of H<sup>+</sup> and OH<sup>−</sup>. Which is in excess, and by how much?
        "求出 H<sup>+</sup> 和 OH<sup>−</sup> 的量。哪一個過量？過量多少？",
        // EN: The excess is now in the <em>total</em> volume, 45.00 <span class="unit">cm3</span>.
        "過量的部分現在在<em>總</em>體積 45.00 <span class=\"unit\">cm3</span> 中。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sup>+</sup>) = 0.100 × 0.02500 = 2.50 × 10<sup>−3</sup> mol; <i>n</i>(OH<sup>−</sup>) = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol</div><div class="worked__math">excess H<sup>+</sup> = 5.0 × 10<sup>−4</sup> mol in 0.04500 <span class="unit">dm3</span></div><div class="worked__math">[H<sup>+</sup>] = 5.0 × 10<sup>−4</sup> / 0.04500 = 0.0111 <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(0.0111) = 1.954… = <strong>1.95</strong></div><p>Most of the acid has been neutralized, yet the pH has risen by less than 1: this is the slow rise before the steep section.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sup>+</sup>) = 0.100 × 0.02500 = 2.50 × 10<sup>−3</sup> mol；<i>n</i>(OH<sup>−</sup>) = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">過量的 H<sup>+</sup> = 5.0 × 10<sup>−4</sup> mol，在 0.04500 <span class=\"unit\">dm3</span> 中</div><div class=\"worked__math\">[H<sup>+</sup>] = 5.0 × 10<sup>−4</sup> / 0.04500 = 0.0111 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(0.0111) = 1.954… = <strong>1.95</strong></div><p>大部分酸已被中和，但 pH 上升了不足 1：這就是陡峭部分之前的緩慢上升。</p>",
    },

    // ── r3-1-q048 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q048": {
      // EN: <p>30.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid at 298 K. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>在 298 K 時，把 30.00 <span class=\"unit\">cm3</span> 0.100 <span class=\"unit\">mol dm-3</span> 氫氧化鈉加入 25.00 <span class=\"unit\">cm3</span> 0.100 <span class=\"unit\">mol dm-3</span> 鹽酸。計算混合物的 pH。答案取至小數點後 2 位。</p>",
      hints: [
        // EN: This time the base is in excess.
        "這次是鹼過量。",
        // EN: Find [OH<sup>−</sup>] in the total volume (55.00 <span class="unit">cm3</span>), then use <i>K</i><sub>w</sub> to find [H<sup>+</sup>].
        "求總體積 (55.00 <span class=\"unit\">cm3</span>) 中的 [OH<sup>−</sup>]，然後用 <i>K</i><sub>w</sub> 求 [H<sup>+</sup>]。",
      ],
      // EN: <div class="worked__math">excess OH<sup>−</sup> = 3.00 × 10<sup>−3</sup> − 2.50 × 10<sup>−3</sup> = 5.0 × 10<sup>−4</sup> mol in 0.05500 <span class="unit">dm3</span></div><div class="worked__math">[OH<sup>−</sup>] = 9.09 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 9.09 × 10<sup>−3</sup> = 1.10 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(1.10 × 10<sup>−12</sup>) = <strong>11.96</strong></div>
      solution: "<div class=\"worked__math\">過量的 OH<sup>−</sup> = 3.00 × 10<sup>−3</sup> − 2.50 × 10<sup>−3</sup> = 5.0 × 10<sup>−4</sup> mol，在 0.05500 <span class=\"unit\">dm3</span> 中</div><div class=\"worked__math\">[OH<sup>−</sup>] = 9.09 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 9.09 × 10<sup>−3</sup> = 1.10 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(1.10 × 10<sup>−12</sup>) = <strong>11.96</strong></div>",
    },

    // ── r3-1-q049 · mcq · challenge · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q049": {
      // EN: <p>Titration 1: 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> HCl with 0.100 <span class="unit">mol dm-3</span> NaOH. Titration 2: 25.00 <span class="unit">cm3</span> of 0.0100 <span class="unit">mol dm-3</span> HCl with 0.0100 <span class="unit">mol dm-3</span> NaOH. How does the pH curve for titration 2 compare with the curve for titration 1?</p>
      stem: "<p>滴定 1：25.00 <span class=\"unit\">cm3</span> 0.100 <span class=\"unit\">mol dm-3</span> HCl 與 0.100 <span class=\"unit\">mol dm-3</span> NaOH。滴定 2：25.00 <span class=\"unit\">cm3</span> 0.0100 <span class=\"unit\">mol dm-3</span> HCl 與 0.0100 <span class=\"unit\">mol dm-3</span> NaOH。滴定 2 的 pH 曲線與滴定 1 的曲線相比有何不同？</p>",
      options: [
        // EN: It starts 1 pH unit higher, and its equivalence volume is 10 times smaller.
        "它的起點高 1 個 pH 單位，等當點的體積小 10 倍。",
        // EN: It starts at the same pH, and has its equivalence point at a lower pH.
        "它的起始 pH 相同，等當點的 pH 較低。",
        // EN: It starts 1 pH unit lower, has the same equivalence volume, and a longer steep section.
        "它的起點低 1 個 pH 單位，等當點的體積相同，陡峭部分較長。",
        // EN: It starts 1 pH unit higher, has the same equivalence volume, and a shorter steep section.
        "它的起點高 1 個 pH 單位，等當點的體積相同，陡峭部分較短。",
      ],
      hints: [
        // EN: Starting pH: −log<sub>10</sub>(0.0100) compared with −log<sub>10</sub>(0.100).
        "起始 pH：把 −log<sub>10</sub>(0.0100) 與 −log<sub>10</sub>(0.100) 比較。",
        // EN: The final pH is also closer to 7, because the base is more dilute. What does that do to the vertical section?
        "最終 pH 也較接近 7，因為鹼較稀。這對垂直部分有何影響？",
      ],
      // EN: <p>Titration 2 starts at pH 2.00 instead of 1.00. The equivalence volume is still 25.00 <span class="unit">cm3</span> (the ratio of concentrations is the same), and the equivalence point is still pH 7.00. After the equivalence point it levels off about 1 pH unit lower too, because the base is more dilute. So the steep section is <strong>shorter</strong> at both ends.</p>
      solution: "<p>滴定 2 由 pH 2.00 開始，而不是 1.00。等當點的體積仍是 25.00 <span class=\"unit\">cm3</span>（濃度的比例相同），等當點仍是 pH 7.00。等當點之後，曲線趨於平穩的位置也低約 1 個 pH 單位，因為鹼較稀。所以陡峭部分在兩端都<strong>較短</strong>。</p>",
      misconception: {
        // EN (option A): Both acid and base were diluted tenfold, so the mole ratio is unchanged: the same 25.00 <span class="unit">cm3</span> of base is needed.
        "0": "酸和鹼都稀釋了十倍，所以摩爾比不變：同樣需要 25.00 <span class=\"unit\">cm3</span> 鹼。",
        // EN (option B): A tenfold lower [H<sup>+</sup>] means the starting pH is 1 unit higher. The equivalence point of a strong–strong titration is pH 7 at any concentration.
        "1": "[H<sup>+</sup>] 低十倍，意味着起始 pH 高 1 個單位。強–強滴定的等當點在任何濃度下都是 pH 7。",
        // EN (option C): Lower concentration of H<sup>+</sup> gives a <em>higher</em> pH, not lower.
        "2": "H<sup>+</sup> 濃度較低，pH 會<em>較高</em>，不是較低。",
      },
    },

  }
});
