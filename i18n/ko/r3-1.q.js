/* r3-1 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r3-1', {
  questions: {

    // ── r3-1-q001 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q001": {
      // EN: <p>Which statement defines a Brønsted–Lowry acid?</p>
      stem: "<p>브뢴스테드–로리 산 (Brønsted–Lowry acid)을 정의한 것은 어느 것인가요?</p>",
      options: [
        // EN: A species that accepts a pair of electrons.
        "전자쌍을 받는 화학종.",
        // EN: A species that produces hydroxide ions in water.
        "물에서 수산화 이온을 만드는 화학종.",
        // EN: A species that donates a proton.
        "양성자를 주는 화학종.",
        // EN: Any species that contains hydrogen.
        "수소를 포함하는 모든 화학종.",
      ],
      hints: [
        // EN: In the Brønsted–Lowry model, the particle that moves from the acid to the base is H<sup>+</sup>.
        "브뢴스테드–로리 모형에서 산에서 염기로 이동하는 입자는 H<sup>+</sup>예요.",
      ],
      // EN: <p>A Brønsted–Lowry acid is a <strong>proton (H<sup>+</sup>) donor</strong>. A Brønsted–Lowry base is a proton acceptor.</p>
      solution: "<p>브뢴스테드–로리 산은 <strong>양성자(H<sup>+</sup>) 주개</strong>예요. 브뢴스테드–로리 염기는 양성자 받개예요.</p>",
      misconception: {
        // EN (option A): An electron-pair acceptor is a <em>Lewis</em> acid (Additional HL). The Brønsted–Lowry model is about protons.
        "0": "전자쌍 받개는 <em>루이스</em> 산이에요(HL 추가). 브뢴스테드–로리 모형은 양성자에 관한 모형이에요.",
        // EN (option B): Producing hydroxide ions describes an alkali, which is a base, not an acid.
        "1": "수산화 이온을 만드는 것은 알칼리의 특징이고, 알칼리는 산이 아니라 염기예요.",
        // EN (option D): Methane contains hydrogen but does not donate protons. What matters is whether the species gives away H<sup>+</sup> in the reaction.
        "3": "메테인은 수소를 포함하지만 양성자를 내놓지 않아요. 중요한 것은 그 화학종이 반응에서 H<sup>+</sup>를 내놓는지예요.",
      },
    },

    // ── r3-1-q002 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q002": {
      // EN: <p>Which species acts as a Brønsted–Lowry acid in the forward reaction?</p><p><span class="chem">NH3 + H2O <=> NH4+ + OH-</span></p>
      stem: "<p>정반응에서 브뢴스테드–로리 산으로 작용하는 화학종은 무엇인가요?</p><p><span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span></p>",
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
        "양성자를 따라가 보세요. 오른쪽에 나타날 때 H가 1개 줄어든 반응물은 어느 것인가요?",
      ],
      // EN: <p><span class="chem">H2O</span> loses a proton and becomes <span class="chem">OH-</span>, so water is the Brønsted–Lowry <strong>acid</strong>. <span class="chem">NH3</span> accepts the proton, so it is the base.</p>
      solution: "<p><span class=\"chem\">H2O</span>는 양성자를 잃고 <span class=\"chem\">OH-</span>가 되므로 물이 브뢴스테드–로리 <strong>산</strong>이에요. <span class=\"chem\">NH3</span>는 양성자를 받으므로 염기예요.</p>",
      misconception: {
        // EN (option B): <span class="chem">NH3</span> gains a proton and becomes <span class="chem">NH4+</span>. Gaining a proton makes it the base.
        "1": "<span class=\"chem\">NH3</span>는 양성자를 얻어 <span class=\"chem\">NH4+</span>가 돼요. 양성자를 얻으면 염기예요.",
        // EN (option C): <span class="chem">NH4+</span> is a product. It is the conjugate acid, and acts as an acid only in the <em>reverse</em> reaction.
        "2": "<span class=\"chem\">NH4+</span>는 생성물이에요. 짝산이고, <em>역</em>반응에서만 산으로 작용해요.",
        // EN (option D): <span class="chem">OH-</span> is a product, and it is a base (the conjugate base of water).
        "3": "<span class=\"chem\">OH-</span>는 생성물이고 염기예요(물의 짝염기).",
      },
    },

    // ── r3-1-q003 · multi · exam · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q003": {
      // EN: <p>In which of these reactions does water act as a Brønsted–Lowry <strong>base</strong>? Select all that apply.</p>
      stem: "<p>다음 반응 중 물이 브뢴스테드–로리 <strong>염기</strong>로 작용하는 것은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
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
        "염기로 작용하는 물은 양성자를 받아요. 물이 양성자를 받으면 무엇이 될까요?",
      ],
      // EN: <p>When water accepts a proton it becomes <span class="chem">H3O+</span>. That happens in the reactions with <span class="chem">HNO3</span>, <span class="chem">CH3COOH</span> and <span class="chem">HCO3-</span>. When water becomes <span class="chem">OH-</span> it has donated a proton and is acting as an acid.</p>
      solution: "<p>물이 양성자를 받으면 <span class=\"chem\">H3O+</span>가 돼요. <span class=\"chem\">HNO3</span>, <span class=\"chem\">CH3COOH</span>, <span class=\"chem\">HCO3-</span>와의 반응이 그래요. 물이 <span class=\"chem\">OH-</span>가 될 때는 양성자를 내놓은 것이고 산으로 작용해요.</p>",
      misconception: {
        // EN (option B): Here water gives its proton to ammonia and becomes <span class="chem">OH-</span>: water is the acid.
        "1": "여기서 물은 암모니아에 양성자를 주고 <span class=\"chem\">OH-</span>가 돼요. 물이 산이에요.",
        // EN (option D): Water becomes <span class="chem">OH-</span>, so it has lost a proton. It is the acid here; the carbonate ion is the base.
        "3": "물이 <span class=\"chem\">OH-</span>가 되었으니 양성자를 잃은 거예요. 여기서 물은 산이고, 탄산 이온이 염기예요.",
      },
    },

    // ── r3-1-q004 · short · exam · SL · Reactivity 3.1.1 · 2 marks
    "r3-1-q004": {
      // EN: <p>Hydrogen chloride gas and ammonia gas react to form a white solid.</p><p><span class="chem">HCl(g) + NH3(g) -> NH4Cl(s)</span></p><p>Explain why this is a Brønsted–Lowry acid–base reaction, even though no water is present.</p>
      stem: "<p>염화 수소 기체와 암모니아 기체가 반응해서 흰색 고체가 생겨요.</p><p><span class=\"chem\">HCl(g) + NH3(g) -> NH4Cl(s)</span></p><p>물이 없는데도 이것이 브뢴스테드–로리 산–염기 반응인 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: Compare <span class="chem">NH3</span> with the <span class="chem">NH4+</span> ion in the product. Where did the extra H<sup>+</sup> come from?
        "<span class=\"chem\">NH3</span>와 생성물의 <span class=\"chem\">NH4+</span> 이온을 비교해 보세요. 늘어난 H<sup>+</sup>는 어디에서 왔을까요?",
      ],
      // EN: <p><span class="chem">HCl</span> donates a proton (H<sup>+</sup>), so it is the Brønsted–Lowry acid. <span class="chem">NH3</span> accepts the proton, using the lone pair on its nitrogen atom, so it is the base. The Brønsted–Lowry model needs only proton transfer, not water.</p>
      answer: "<p><span class=\"chem\">HCl</span>이 양성자(H<sup>+</sup>)를 주므로 브뢴스테드–로리 산이에요. <span class=\"chem\">NH3</span>는 질소 원자의 비공유 전자쌍으로 양성자를 받으므로 염기예요. 브뢴스테드–로리 모형에는 물이 아니라 양성자 이동만 있으면 돼요.</p>",
      markscheme: [
        // EN: HCl donates a proton / H<sup>+</sup>, so it is the acid.
        "HCl이 양성자 / H<sup>+</sup>를 주므로 산이다.",
        // EN: NH<sub>3</sub> accepts the proton (on the lone pair of N), so it is the base.
        "NH<sub>3</sub>가 (N의 비공유 전자쌍으로) 양성자를 받으므로 염기이다.",
      ],
    },

    // ── r3-1-q005 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q005": {
      // EN: <p>Which species <strong>cannot</strong> act as a Brønsted–Lowry base?</p>
      stem: "<p>브뢴스테드–로리 염기로 작용할 수 <strong>없는</strong> 화학종은 어느 것인가요?</p>",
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
        "양성자를 받으려면 그 양성자와 결합할 비공유 전자쌍이 있어야 해요.",
      ],
      // EN: <p>Methane has no lone pairs: all four electron pairs on carbon are bonding pairs. So it cannot accept a proton. <span class="chem">NH3</span>, <span class="chem">CO3^2-</span> and <span class="chem">O^2-</span> all have lone pairs and are bases.</p>
      solution: "<p>메테인에는 비공유 전자쌍이 없어요. 탄소의 전자쌍 네 개가 모두 공유 전자쌍이에요. 그래서 양성자를 받을 수 없어요. <span class=\"chem\">NH3</span>, <span class=\"chem\">CO3^2-</span>, <span class=\"chem\">O^2-</span>에는 모두 비공유 전자쌍이 있어서 염기예요.</p>",
      misconception: {
        // EN (option A): Ammonia has a lone pair on nitrogen and readily accepts a proton to form <span class="chem">NH4+</span>.
        "0": "암모니아는 질소에 비공유 전자쌍이 있어서 양성자를 쉽게 받아 <span class=\"chem\">NH4+</span>가 돼요.",
        // EN (option B): The carbonate ion accepts protons, for example forming <span class="chem">HCO3-</span>. A base does not need to contain OH.
        "1": "탄산 이온은 양성자를 받아 예를 들어 <span class=\"chem\">HCO3-</span>가 돼요. 염기에 OH가 꼭 들어 있어야 하는 것은 아니에요.",
        // EN (option D): The oxide ion has lone pairs and accepts a proton to form <span class="chem">OH-</span>. This is why metal oxides neutralize acids.
        "3": "산화 이온에는 비공유 전자쌍이 있어서 양성자를 받아 <span class=\"chem\">OH-</span>가 돼요. 그래서 금속 산화물이 산을 중화해요.",
      },
    },

    // ── r3-1-q006 · mcq · foundation · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q006": {
      // EN: <p>What is the conjugate base of the hydrogensulfate ion, <span class="chem">HSO4-</span>?</p>
      stem: "<p>황산수소 이온 <span class=\"chem\">HSO4-</span>의 짝염기는 무엇인가요?</p>",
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
        "짝염기는 산이 H<sup>+</sup> 1개를 잃고 남은 것이에요. 수소의 수<em>와</em> 전하를 모두 바꾸세요.",
      ],
      // EN: <p>Remove one H<sup>+</sup> from <span class="chem">HSO4-</span>: one H fewer, and the charge goes from 1− to 2−. The conjugate base is <strong><span class="chem">SO4^2-</span></strong>.</p>
      solution: "<p><span class=\"chem\">HSO4-</span>에서 H<sup>+</sup> 1개를 빼요. H가 1개 줄고, 전하는 1−에서 2−가 돼요. 짝염기는 <strong><span class=\"chem\">SO4^2-</span></strong>예요.</p>",
      misconception: {
        // EN (option A): <span class="chem">H2SO4</span> has one H<sup>+</sup> <em>more</em>. It is the conjugate acid of <span class="chem">HSO4-</span>.
        "0": "<span class=\"chem\">H2SO4</span>는 H<sup>+</sup>가 1개 <em>더 많아요</em>. <span class=\"chem\">HSO4-</span>의 짝산이에요.",
        // EN (option B): You removed a hydrogen atom but kept the charge. Removing H<sup>+</sup> takes away a positive charge, so the ion becomes one more negative: 2−.
        "1": "수소 원자는 뺐지만 전하는 그대로 뒀어요. H<sup>+</sup>를 빼면 양전하가 사라지므로 이온은 음전하가 1만큼 더 커져서 2−가 돼요.",
        // EN (option D): A conjugate pair differs by one H<sup>+</sup>, not by an oxygen atom.
        "3": "짝은 H<sup>+</sup> 1개만큼 다른 것이지, 산소 원자 1개만큼 다른 것이 아니에요.",
      },
    },

    // ── r3-1-q007 · mcq · foundation · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q007": {
      // EN: <p>What is the conjugate acid of ammonia, <span class="chem">NH3</span>?</p>
      stem: "<p>암모니아 <span class=\"chem\">NH3</span>의 짝산은 무엇인가요?</p>",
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
        "짝산은 염기보다 H<sup>+</sup>가 1개 더 많아요.",
      ],
      // EN: <p><span class="chem">NH3 + H+ -> NH4+</span>. The conjugate acid of ammonia is the ammonium ion, <strong><span class="chem">NH4+</span></strong>.</p>
      solution: "<p><span class=\"chem\">NH3 + H+ -> NH4+</span>. 암모니아의 짝산은 암모늄 이온 <strong><span class=\"chem\">NH4+</span></strong>예요.</p>",
      misconception: {
        // EN (option A): <span class="chem">NH2-</span> is formed when ammonia <em>loses</em> a proton. That is its conjugate base.
        "0": "<span class=\"chem\">NH2-</span>는 암모니아가 양성자를 <em>잃을</em> 때 생겨요. 그것은 암모니아의 짝염기예요.",
        // EN (option B): Adding H<sup>+</sup> adds a positive charge as well as a hydrogen. <span class="chem">NH4</span> has no charge.
        "1": "H<sup>+</sup>를 더하면 수소뿐 아니라 양전하도 더해져요. <span class=\"chem\">NH4</span>는 전하가 없어요.",
        // EN (option D): <span class="chem">H3O+</span> is the conjugate acid of water, not of ammonia. A conjugate pair contains the same atoms apart from one H.
        "3": "<span class=\"chem\">H3O+</span>는 암모니아가 아니라 물의 짝산이에요. 짝을 이루는 두 화학종은 H 하나를 빼고는 같은 원자로 이루어져요.",
      },
    },

    // ── r3-1-q008 · mcq · exam · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q008": {
      // EN: <p>Which is a conjugate acid–base pair in this reaction?</p><p><span class="chem">HCO3- + OH- <=> CO3^2- + H2O</span></p>
      stem: "<p>이 반응에서 짝산–짝염기 쌍은 어느 것인가요?</p><p><span class=\"chem\">HCO3- + OH- <=> CO3^2- + H2O</span></p>",
      options: [
        // EN: <span class="chem">HCO3-</span> and <span class="chem">CO3^2-</span>
        "<span class=\"chem\">HCO3-</span>와 <span class=\"chem\">CO3^2-</span>",
        // EN: <span class="chem">HCO3-</span> and <span class="chem">OH-</span>
        "<span class=\"chem\">HCO3-</span>와 <span class=\"chem\">OH-</span>",
        // EN: <span class="chem">HCO3-</span> and <span class="chem">H2O</span>
        "<span class=\"chem\">HCO3-</span>와 <span class=\"chem\">H2O</span>",
        // EN: <span class="chem">OH-</span> and <span class="chem">CO3^2-</span>
        "<span class=\"chem\">OH-</span>와 <span class=\"chem\">CO3^2-</span>",
      ],
      hints: [
        // EN: Look for two species, one on each side, that differ by exactly one H<sup>+</sup>.
        "양쪽에 하나씩, 정확히 H<sup>+</sup> 1개만큼 다른 두 화학종을 찾으세요.",
      ],
      // EN: <p><span class="chem">HCO3-</span> loses H<sup>+</sup> to become <span class="chem">CO3^2-</span>: that is one pair (acid / conjugate base). The other pair is <span class="chem">H2O</span> / <span class="chem">OH-</span>.</p>
      solution: "<p><span class=\"chem\">HCO3-</span>가 H<sup>+</sup>를 잃고 <span class=\"chem\">CO3^2-</span>가 돼요. 이것이 한 쌍(산 / 짝염기)이에요. 다른 한 쌍은 <span class=\"chem\">H2O</span> / <span class=\"chem\">OH-</span>예요.</p>",
      misconception: {
        // EN (option B): These are the two reactants: the acid and the base. A conjugate pair has one member on each side of the equation.
        "1": "이 둘은 반응물인 산과 염기예요. 짝은 반응식의 양쪽에 하나씩 있어요.",
        // EN (option C): These are both acids: <span class="chem">HCO3-</span> in the forward reaction and <span class="chem">H2O</span> in the reverse. A pair is one acid and one base.
        "2": "이 둘은 모두 산이에요. 정반응에서는 <span class=\"chem\">HCO3-</span>가, 역반응에서는 <span class=\"chem\">H2O</span>가 산이에요. 짝은 산 하나와 염기 하나예요.",
        // EN (option D): These are both bases. Also, they do not differ by a single proton: they contain different atoms.
        "3": "이 둘은 모두 염기예요. 또 양성자 1개만큼 다른 것도 아니고, 서로 다른 원자를 가지고 있어요.",
      },
    },

    // ── r3-1-q009 · multi · exam · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q009": {
      // EN: <p>Which of these are conjugate acid–base pairs? Select all that apply.</p>
      stem: "<p>다음 중 짝산–짝염기 쌍은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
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
        "수소의 수를 세고 전하를 확인하세요. 짝은 정확히 H<sup>+</sup> <em>1개</em>만큼 달라요.",
      ],
      // EN: <p>Each correct pair differs by one H<sup>+</sup>: <span class="chem">H3O+</span>/<span class="chem">H2O</span>, <span class="chem">CH3COOH</span>/<span class="chem">CH3COO-</span> and <span class="chem">NH4+</span>/<span class="chem">NH3</span>. The other two differ by two protons.</p>
      solution: "<p>올바른 쌍은 모두 H<sup>+</sup> 1개만큼 달라요: <span class=\"chem\">H3O+</span>/<span class=\"chem\">H2O</span>, <span class=\"chem\">CH3COOH</span>/<span class=\"chem\">CH3COO-</span>, <span class=\"chem\">NH4+</span>/<span class=\"chem\">NH3</span>. 나머지 두 쌍은 양성자 2개만큼 달라요.</p>",
      misconception: {
        // EN (option B): <span class="chem">H3O+</span> and <span class="chem">OH-</span> differ by <em>two</em> protons. Each is paired with water.
        "1": "<span class=\"chem\">H3O+</span>와 <span class=\"chem\">OH-</span>는 양성자 <em>2개</em>만큼 달라요. 각각 물과 짝을 이뤄요.",
        // EN (option D): <span class="chem">H2CO3</span> and <span class="chem">CO3^2-</span> differ by two protons. The conjugate base of <span class="chem">H2CO3</span> is <span class="chem">HCO3-</span>.
        "3": "<span class=\"chem\">H2CO3</span>와 <span class=\"chem\">CO3^2-</span>는 양성자 2개만큼 달라요. <span class=\"chem\">H2CO3</span>의 짝염기는 <span class=\"chem\">HCO3-</span>예요.",
      },
    },

    // ── r3-1-q010 · short · challenge · SL · Reactivity 3.1.2 · 2 marks
    "r3-1-q010": {
      // EN: <p>When concentrated nitric acid and concentrated sulfuric acid are mixed, this equilibrium is set up:</p><p><span class="chem">HNO3 + H2SO4 <=> H2NO3+ + HSO4-</span></p><p>Deduce the role of <span class="chem">HNO3</span> in this reaction, and identify both conjugate acid–base pairs.</p>
      stem: "<p>진한 질산과 진한 황산을 섞으면 다음 평형이 이루어져요:</p><p><span class=\"chem\">HNO3 + H2SO4 <=> H2NO3+ + HSO4-</span></p><p>이 반응에서 <span class=\"chem\">HNO3</span>의 역할을 추론하고 (deduce), 두 짝산–짝염기 쌍을 모두 찾으시오 (identify).</p>",
      hints: [
        // EN: Do not decide from the name “nitric acid”. Compare <span class="chem">HNO3</span> with <span class="chem">H2NO3+</span>: has it gained or lost H<sup>+</sup>?
        "“질산”이라는 이름만 보고 정하지 마세요. <span class=\"chem\">HNO3</span>와 <span class=\"chem\">H2NO3+</span>를 비교해 보세요. H<sup>+</sup>를 얻었나요, 잃었나요?",
        // EN: Sulfuric acid is the stronger acid of the two, so it is the proton donor.
        "황산이 둘 중 더 강한 산이므로 양성자 주개예요.",
      ],
      // EN: <p>A species is an acid or a base only within a given reaction. <span class="chem">H2SO4</span> donates H<sup>+</sup> and <span class="chem">HNO3</span> accepts it.</p>
      solution: "<p>화학종은 주어진 반응 안에서만 산이거나 염기예요. <span class=\"chem\">H2SO4</span>는 H<sup>+</sup>를 주고 <span class=\"chem\">HNO3</span>는 받아요.</p>",
      // EN: <p><span class="chem">HNO3</span> accepts a proton (it becomes <span class="chem">H2NO3+</span>), so here it acts as a Brønsted–Lowry <strong>base</strong>.</p><p>Pairs: <span class="chem">H2SO4</span> (acid) / <span class="chem">HSO4-</span> (conjugate base); <span class="chem">H2NO3+</span> (conjugate acid) / <span class="chem">HNO3</span> (base).</p>
      answer: "<p><span class=\"chem\">HNO3</span>는 양성자를 받으므로(<span class=\"chem\">H2NO3+</span>가 돼요) 여기서는 브뢴스테드–로리 <strong>염기</strong>로 작용해요.</p><p>쌍: <span class=\"chem\">H2SO4</span>(산) / <span class=\"chem\">HSO4-</span>(짝염기), <span class=\"chem\">H2NO3+</span>(짝산) / <span class=\"chem\">HNO3</span>(염기).</p>",
      markscheme: [
        // EN: HNO<sub>3</sub> is a (Brønsted–Lowry) base: it accepts a proton from H<sub>2</sub>SO<sub>4</sub>.
        "HNO<sub>3</sub>는 (브뢴스테드–로리) 염기이다. H<sub>2</sub>SO<sub>4</sub>에서 양성자를 받는다.",
        // EN: Both pairs correct: H<sub>2</sub>SO<sub>4</sub> / HSO<sub>4</sub><sup>−</sup> and H<sub>2</sub>NO<sub>3</sub><sup>+</sup> / HNO<sub>3</sub>.
        "두 쌍이 모두 맞다: H<sub>2</sub>SO<sub>4</sub> / HSO<sub>4</sub><sup>−</sup>와 H<sub>2</sub>NO<sub>3</sub><sup>+</sup> / HNO<sub>3</sub>.",
      ],
    },

    // ── r3-1-q011 · mcq · foundation · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q011": {
      // EN: <p>Which species is amphiprotic?</p>
      stem: "<p>양성자 양쪽성 (amphiprotic)인 화학종은 어느 것인가요?</p>",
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
        "양성자 양쪽성 화학종은 H<sup>+</sup>를 줄 수 있어야 하고(H가 필요해요) H<sup>+</sup>를 받을 수도 있어야 해요(비공유 전자쌍이 필요해요).",
      ],
      // EN: <p><span class="chem">HCO3-</span> can donate a proton (to form <span class="chem">CO3^2-</span>) and accept a proton (to form <span class="chem">H2CO3</span>). It is <strong>amphiprotic</strong>.</p>
      solution: "<p><span class=\"chem\">HCO3-</span>는 양성자를 줄 수 있고(<span class=\"chem\">CO3^2-</span>가 돼요) 받을 수도 있어요(<span class=\"chem\">H2CO3</span>가 돼요). <strong>양성자 양쪽성</strong>이에요.</p>",
      misconception: {
        // EN (option A): The carbonate ion can accept a proton, but it has no hydrogen to donate. It can only act as a base.
        "0": "탄산 이온은 양성자를 받을 수는 있지만 줄 수소가 없어요. 염기로만 작용해요.",
        // EN (option B): <span class="chem">NH4+</span> can donate a proton, but nitrogen has no lone pair left to accept another one. It can only act as an acid.
        "1": "<span class=\"chem\">NH4+</span>는 양성자를 줄 수 있지만, 질소에 다른 양성자를 받을 비공유 전자쌍이 남아 있지 않아요. 산으로만 작용해요.",
        // EN (option C): The chloride ion has no hydrogen to donate, so it cannot act as an acid.
        "2": "염화 이온에는 줄 수소가 없으므로 산으로 작용할 수 없어요.",
      },
    },

    // ── r3-1-q012 · short · exam · SL · Reactivity 3.1.3 · 2 marks
    "r3-1-q012": {
      // EN: <p>The dihydrogenphosphate ion, <span class="chem">H2PO4-</span>, is amphiprotic. Formulate two equations to show it acting as a Brønsted–Lowry acid with hydroxide ions and as a Brønsted–Lowry base with hydronium ions.</p>
      stem: "<p>인산이수소 이온 <span class=\"chem\">H2PO4-</span>는 양성자 양쪽성이에요. 수산화 이온과 반응할 때는 브뢴스테드–로리 산으로, 하이드로늄 이온과 반응할 때는 브뢴스테드–로리 염기로 작용함을 보이는 반응식 두 개를 쓰시오 (formulate).</p>",
      hints: [
        // EN: As an acid it loses one H<sup>+</sup>: one H fewer and one more negative charge.
        "산으로서는 H<sup>+</sup> 1개를 잃어요. H가 1개 줄고 음전하가 1만큼 더 커져요.",
        // EN: As a base it gains one H<sup>+</sup>: one H more and one less negative charge.
        "염기로서는 H<sup>+</sup> 1개를 얻어요. H가 1개 늘고 음전하가 1만큼 줄어요.",
      ],
      // EN: <p>As an acid: <span class="chem">H2PO4- + OH- -> HPO4^2- + H2O</span></p><p>As a base: <span class="chem">H2PO4- + H3O+ -> H3PO4 + H2O</span></p>
      answer: "<p>산으로서: <span class=\"chem\">H2PO4- + OH- -> HPO4^2- + H2O</span></p><p>염기로서: <span class=\"chem\">H2PO4- + H3O+ -> H3PO4 + H2O</span></p>",
      markscheme: [
        // EN: Acid: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + OH<sup>−</sup> → HPO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O (correct product charge).
        "산: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + OH<sup>−</sup> → HPO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O (생성물의 전하가 맞음).",
        // EN: Base: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → H<sub>3</sub>PO<sub>4</sub> + H<sub>2</sub>O. Accept equilibrium arrows, and H<sup>+</sup> for H<sub>3</sub>O<sup>+</sup>.
        "염기: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → H<sub>3</sub>PO<sub>4</sub> + H<sub>2</sub>O. 평형 화살표와 H<sub>3</sub>O<sup>+</sup> 대신 H<sup>+</sup>도 인정.",
      ],
    },

    // ── r3-1-q013 · multi · exam · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q013": {
      // EN: <p>Which of these species are amphiprotic? Select all that apply.</p>
      stem: "<p>다음 화학종 중 양성자 양쪽성인 것은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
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
        "글리신 (glycine), <span class=\"chem\">H2NCH2COOH</span>",
      ],
      hints: [
        // EN: Check each species for a hydrogen that can be lost as H<sup>+</sup> <em>and</em> a lone pair that can accept one.
        "각 화학종에 H<sup>+</sup>로 잃을 수 있는 수소가 있는지, <em>그리고</em> 그것을 받을 수 있는 비공유 전자쌍이 있는지 확인하세요.",
      ],
      // EN: <p>Water (<span class="chem">OH-</span> / <span class="chem">H3O+</span>), dihydrogenphosphate (<span class="chem">HPO4^2-</span> / <span class="chem">H3PO4</span>) and glycine (–COOH donates, –NH<sub>2</sub> accepts) can all donate and accept a proton.</p>
      solution: "<p>물(<span class=\"chem\">OH-</span> / <span class=\"chem\">H3O+</span>), 인산이수소 이온(<span class=\"chem\">HPO4^2-</span> / <span class=\"chem\">H3PO4</span>), 글리신(–COOH는 주고 –NH<sub>2</sub>는 받아요)은 모두 양성자를 줄 수도 받을 수도 있어요.</p>",
      misconception: {
        // EN (option C): <span class="chem">NH4+</span> has no lone pair to accept a second proton, so it can only donate.
        "2": "<span class=\"chem\">NH4+</span>에는 두 번째 양성자를 받을 비공유 전자쌍이 없어서 주기만 할 수 있어요.",
        // EN (option D): <span class="chem">SO4^2-</span> has no hydrogen to donate, so it can only accept a proton.
        "3": "<span class=\"chem\">SO4^2-</span>에는 줄 수소가 없어서 양성자를 받기만 할 수 있어요.",
      },
    },

    // ── r3-1-q014 · mcq · challenge · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q014": {
      // EN: <p>The hydrogenphosphate ion, <span class="chem">HPO4^2-</span>, is amphiprotic. Which row shows the species formed when it acts as an acid and when it acts as a base?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">Acting as an acid</th><th scope="col">Acting as a base</th></tr></thead><tbody><tr><th scope="row">A</th><td><span class="chem">PO4^3-</span></td><td><span class="chem">H2PO4-</span></td></tr><tr><th scope="row">B</th><td><span class="chem">H2PO4-</span></td><td><span class="chem">PO4^3-</span></td></tr><tr><th scope="row">C</th><td><span class="chem">PO4^2-</span></td><td><span class="chem">H2PO4^2-</span></td></tr><tr><th scope="row">D</th><td><span class="chem">PO4^3-</span></td><td><span class="chem">H3PO4</span></td></tr></tbody></table></div>
      stem: "<p>인산수소 이온 <span class=\"chem\">HPO4^2-</span>는 양성자 양쪽성이에요. 산으로 작용할 때와 염기로 작용할 때 생기는 화학종을 올바르게 나타낸 행은 어느 것인가요?</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\">산으로 작용할 때</th><th scope=\"col\">염기로 작용할 때</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td><span class=\"chem\">PO4^3-</span></td><td><span class=\"chem\">H2PO4-</span></td></tr><tr><th scope=\"row\">B</th><td><span class=\"chem\">H2PO4-</span></td><td><span class=\"chem\">PO4^3-</span></td></tr><tr><th scope=\"row\">C</th><td><span class=\"chem\">PO4^2-</span></td><td><span class=\"chem\">H2PO4^2-</span></td></tr><tr><th scope=\"row\">D</th><td><span class=\"chem\">PO4^3-</span></td><td><span class=\"chem\">H3PO4</span></td></tr></tbody></table></div>",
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
        "수소의 수를 1만큼, 전하를 1만큼, 알맞은 방향으로 바꾸세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">HPO4^2- -> PO4^3- + H+</span> (acid)</div><div class="worked__math"><span class="chem">HPO4^2- + H+ -> H2PO4-</span> (base)</div><p>So row <strong>A</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">HPO4^2- -> PO4^3- + H+</span> (산)</div><div class=\"worked__math\"><span class=\"chem\">HPO4^2- + H+ -> H2PO4-</span> (염기)</div><p>그러므로 행 <strong>A</strong>예요.</p>",
      misconception: {
        // EN (option A): The columns are swapped. An acid <em>loses</em> H<sup>+</sup>, so it ends up with fewer hydrogens; a base gains H<sup>+</sup>.
        "0": "열이 바뀌었어요. 산은 H<sup>+</sup>를 <em>잃으므로</em> 수소가 줄어들고, 염기는 H<sup>+</sup>를 얻어요.",
        // EN (option B): The hydrogen counts are right but the charges are not. Losing H<sup>+</sup> makes the charge one more negative; gaining H<sup>+</sup> makes it one less negative.
        "1": "수소의 수는 맞지만 전하가 틀렸어요. H<sup>+</sup>를 잃으면 음전하가 1만큼 더 커지고, H<sup>+</sup>를 얻으면 음전하가 1만큼 줄어요.",
        // EN (option D): <span class="chem">H3PO4</span> is two protons away from <span class="chem">HPO4^2-</span>. Acting as a base, it gains only one.
        "3": "<span class=\"chem\">H3PO4</span>는 <span class=\"chem\">HPO4^2-</span>에서 양성자 2개만큼 떨어져 있어요. 염기로 작용할 때는 1개만 얻어요.",
      },
    },

    // ── r3-1-q015 · numeric · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q015": {
      // EN: <p>A solution has [H<sup>+</sup>] = 4.7 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>. Calculate its pH. Give your answer to 2 decimal places.</p>
      stem: "<p>어떤 용액의 [H<sup>+</sup>] = 4.7 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span>이에요. 이 용액의 pH를 계산하시오 (calculate). 답은 소수점 아래 2자리까지 쓰세요.</p>",
      hints: [
        // EN: pH = −log<sub>10</sub>[H<sup>+</sup>].
        "pH = −log<sub>10</sub>[H<sup>+</sup>].",
        // EN: The answer is between 2 and 3.
        "답은 2와 3 사이예요.",
      ],
      // EN: <div class="worked__math">pH = −log<sub>10</sub>(4.7 × 10<sup>−3</sup>) = 2.3279…</div><p>pH = <strong>2.33</strong></p>
      solution: "<div class=\"worked__math\">pH = −log<sub>10</sub>(4.7 × 10<sup>−3</sup>) = 2.3279…</div><p>pH = <strong>2.33</strong></p>",
    },

    // ── r3-1-q016 · numeric · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q016": {
      // EN: <p>A sample of tomato juice has a pH of 5.62. Calculate [H<sup>+</sup>] in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>토마토 주스 시료의 pH가 5.62예요. [H<sup>+</sup>]를 <span class=\"unit\">mol dm-3</span> 단위로 계산하시오.</p>",
      hints: [
        // EN: [H<sup>+</sup>] = 10<sup>−pH</sup>. Do not forget the minus sign.
        "[H<sup>+</sup>] = 10<sup>−pH</sup>. 마이너스 부호를 잊지 마세요.",
        // EN: The answer is between 10<sup>−5</sup> and 10<sup>−6</sup>.
        "답은 10<sup>−5</sup>과 10<sup>−6</sup> 사이예요.",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−5.62</sup> = 2.40 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><p>Accept 2.4 × 10<sup>−6</sup> <span class="unit">mol dm-3</span>.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−5.62</sup> = 2.40 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><p>2.4 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span>도 인정.</p>",
    },

    // ── r3-1-q017 · mcq · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q017": {
      // EN: <p>Solution X has a pH of 3. Solution Y has a pH of 5. How does [H<sup>+</sup>] in X compare with [H<sup>+</sup>] in Y?</p>
      stem: "<p>용액 X의 pH는 3이고 용액 Y의 pH는 5예요. X의 [H<sup>+</sup>]는 Y의 [H<sup>+</sup>]와 비교하면 어떤가요?</p>",
      options: [
        // EN: [H<sup>+</sup>] in X is 2 times greater.
        "X의 [H<sup>+</sup>]가 2배 커요.",
        // EN: [H<sup>+</sup>] in X is 100 times smaller.
        "X의 [H<sup>+</sup>]가 100배 작아요.",
        // EN: [H<sup>+</sup>] in X is 100 times greater.
        "X의 [H<sup>+</sup>]가 100배 커요.",
        // EN: [H<sup>+</sup>] in X is 5/3 times greater.
        "X의 [H<sup>+</sup>]가 5/3배 커요.",
      ],
      hints: [
        // EN: Each pH unit is a tenfold change in [H<sup>+</sup>].
        "pH 1 단위는 [H<sup>+</sup>]의 10배 변화예요.",
      ],
      // EN: <p>The pH values differ by 2, so the concentrations differ by 10<sup>2</sup> = 100. X has the lower pH, so its [H<sup>+</sup>] is <strong>100 times greater</strong>.</p>
      solution: "<p>pH가 2만큼 다르므로 농도는 10<sup>2</sup> = 100배 달라요. X의 pH가 더 낮으므로 X의 [H<sup>+</sup>]는 <strong>100배 커요</strong>.</p>",
      misconception: {
        // EN (option A): pH is a logarithmic scale. A difference of 2 pH units is not a factor of 2.
        "0": "pH는 로그 눈금이에요. pH 2 단위 차이는 2배가 아니에요.",
        // EN (option B): A <em>lower</em> pH means a <em>higher</em> [H<sup>+</sup>]. X has the lower pH.
        "1": "pH가 <em>낮을수록</em> [H<sup>+</sup>]는 <em>높아요</em>. X의 pH가 더 낮아요.",
        // EN (option D): You cannot divide pH values to compare concentrations. Each pH unit is a factor of 10.
        "3": "pH 값을 나눠서 농도를 비교할 수는 없어요. pH 1 단위마다 10배예요.",
      },
    },

    // ── r3-1-q018 · mcq · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q018": {
      // EN: <p>A student wants to measure the pH of a colourless solution to 2 decimal places. What should the student use?</p>
      stem: "<p>한 학생이 무색 용액의 pH를 소수점 아래 2자리까지 측정하려고 해요. 무엇을 써야 할까요?</p>",
      options: [
        // EN: Universal indicator paper and a colour chart.
        "만능 지시약 종이와 색 표.",
        // EN: Red and blue litmus paper.
        "붉은 리트머스 종이와 푸른 리트머스 종이.",
        // EN: A thermometer, because neutralization is exothermic.
        "중화 반응은 발열 반응이므로 온도계.",
        // EN: A calibrated pH meter.
        "보정한 pH 측정기.",
      ],
      hints: [
        // EN: Which instrument gives a numerical reading?
        "어떤 기구가 수치로 값을 읽어 줄까요?",
      ],
      // EN: <p>A <strong>pH meter</strong>, calibrated with buffer solutions of known pH, reads pH to 1 or 2 decimal places. Universal indicator is quicker but only gives an approximate value.</p>
      solution: "<p>pH를 아는 완충 용액으로 보정한 <strong>pH 측정기</strong>는 pH를 소수점 아래 1자리나 2자리까지 읽어요. 만능 지시약은 더 빠르지만 대략적인 값만 알려 줘요.</p>",
      misconception: {
        // EN (option A): Universal indicator gives the pH only to about the nearest whole number, by comparing colours.
        "0": "만능 지시약은 색을 비교해서 가장 가까운 정수 정도까지만 pH를 알려 줘요.",
        // EN (option B): Litmus shows only whether a solution is acidic or alkaline. It gives no pH value.
        "1": "리트머스는 용액이 산성인지 염기성인지만 보여 줘요. pH 값은 알려 주지 않아요.",
        // EN (option C): A thermometer measures temperature, not pH. A temperature change does not tell you the pH of a solution.
        "2": "온도계는 pH가 아니라 온도를 재요. 온도 변화로는 용액의 pH를 알 수 없어요.",
      },
    },

    // ── r3-1-q019 · mcq · exam · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q019": {
      // EN: <p>10.0 <span class="unit">cm3</span> of hydrochloric acid with pH 1.00 is diluted with water to a total volume of 1.00 <span class="unit">dm3</span>. What is the pH of the diluted solution?</p>
      stem: "<p>pH 1.00인 염산 10.0 <span class=\"unit\">cm3</span>를 물로 희석해서 전체 부피가 1.00 <span class=\"unit\">dm3</span>가 되었어요. 희석한 용액의 pH는 얼마인가요?</p>",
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
        "부피는 몇 배가 되었나요?",
        // EN: Each tenfold dilution of a strong acid raises the pH by 1.
        "강산을 10배 희석할 때마다 pH는 1 올라가요.",
      ],
      // EN: <p>The volume increases from 10.0 <span class="unit">cm3</span> to 1000 <span class="unit">cm3</span>: a factor of 100. [H<sup>+</sup>] falls from 0.100 to 1.00 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>, so the pH rises by 2, to <strong>3.00</strong>.</p>
      solution: "<p>부피는 10.0 <span class=\"unit\">cm3</span>에서 1000 <span class=\"unit\">cm3</span>로 100배가 돼요. [H<sup>+</sup>]는 0.100에서 1.00 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span>로 줄어들므로 pH는 2 올라서 <strong>3.00</strong>이 돼요.</p>",
      misconception: {
        // EN (option A): Dilution lowers [H<sup>+</sup>], so the pH must change. Strength (full ionization) does not change, but concentration does.
        "0": "희석하면 [H<sup>+</sup>]가 낮아지므로 pH가 변해야 해요. 세기(완전 이온화)는 변하지 않지만 농도는 변해요.",
        // EN (option B): That is a tenfold dilution. 10.0 <span class="unit">cm3</span> to 1000 <span class="unit">cm3</span> is a hundredfold dilution.
        "1": "그것은 10배 희석이에요. 10.0 <span class=\"unit\">cm3</span>에서 1000 <span class=\"unit\">cm3</span>는 100배 희석이에요.",
        // EN (option D): A pH below zero would need [H<sup>+</sup>] greater than 1 <span class="unit">mol dm-3</span>. Diluting makes [H<sup>+</sup>] smaller, so the pH goes up.
        "3": "pH가 0보다 작으려면 [H<sup>+</sup>]가 1 <span class=\"unit\">mol dm-3</span>보다 커야 해요. 희석하면 [H<sup>+</sup>]가 작아지므로 pH는 올라가요.",
      },
    },

    // ── r3-1-q020 · numeric · exam · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q020": {
      // EN: <p>A solution of hydrochloric acid has a pH of 1.35. Calculate the concentration of the hydrochloric acid, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>염산의 pH가 1.35예요. 염산의 농도를 <span class=\"unit\">mol dm-3</span> 단위로 계산하시오.</p>",
      hints: [
        // EN: HCl is a strong acid, so its concentration equals [H<sup>+</sup>].
        "HCl은 강산이므로 농도는 [H<sup>+</sup>]와 같아요.",
        // EN: [H<sup>+</sup>] = 10<sup>−1.35</sup>.
        "[H<sup>+</sup>] = 10<sup>−1.35</sup>.",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−1.35</sup> = 0.0447 <span class="unit">mol dm-3</span></div><p>HCl is fully ionized, so <i>c</i>(HCl) = <strong>0.045 <span class="unit">mol dm-3</span></strong> (0.0447).</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−1.35</sup> = 0.0447 <span class=\"unit\">mol dm-3</span></div><p>HCl은 완전히 이온화하므로 <i>c</i>(HCl) = <strong>0.045 <span class=\"unit\">mol dm-3</span></strong> (0.0447).</p>",
    },

    // ── r3-1-q021 · numeric · challenge · SL · Reactivity 3.1.4 · 2 marks
    "r3-1-q021": {
      // EN: <p>Equal volumes of two solutions of nitric acid are mixed. One has a pH of 2.00 and the other a pH of 4.00. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>질산 용액 두 가지를 같은 부피씩 섞어요. 하나는 pH가 2.00이고 다른 하나는 pH가 4.00이에요. 혼합 용액의 pH를 계산하시오. 답은 소수점 아래 2자리까지 쓰세요.</p>",
      hints: [
        // EN: You cannot average pH values. Convert each pH to [H<sup>+</sup>] first.
        "pH 값을 평균낼 수는 없어요. 먼저 각 pH를 [H<sup>+</sup>]로 바꾸세요.",
        // EN: Mixing equal volumes halves each concentration. Add the two halved concentrations, then take −log<sub>10</sub>.
        "같은 부피를 섞으면 각 농도가 절반이 돼요. 절반이 된 두 농도를 더한 다음 −log<sub>10</sub>을 취하세요.",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> and 1.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">after mixing: [H<sup>+</sup>] = (0.0100 + 0.000100) / 2 = 0.00505 <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(0.00505) = 2.2967… = <strong>2.30</strong></div><p>The average of the two pH values, 3.00, is wrong: the more acidic solution dominates because pH is a log scale.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> 과 1.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">섞은 뒤: [H<sup>+</sup>] = (0.0100 + 0.000100) / 2 = 0.00505 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(0.00505) = 2.2967… = <strong>2.30</strong></div><p>두 pH 값의 평균인 3.00은 틀린 답이에요. pH는 로그 눈금이므로 더 산성인 용액이 결과를 좌우해요.</p>",
    },

    // ── r3-1-q022 · mcq · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q022": {
      // EN: <p>A solution at 298 K has [H<sup>+</sup>] = 1.0 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>. What is [OH<sup>−</sup>]?</p>
      stem: "<p>298 K에서 어떤 용액의 [H<sup>+</sup>] = 1.0 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span>이에요. [OH<sup>−</sup>]는 얼마인가요?</p>",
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
        "298 K에서 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup>이에요.",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 1.0 × 10<sup>−3</sup> = <strong>1.0 × 10<sup>−11</sup> <span class="unit">mol dm-3</span></strong></div>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 1.0 × 10<sup>−3</sup> = <strong>1.0 × 10<sup>−11</sup> <span class=\"unit\">mol dm-3</span></strong></div>",
      misconception: {
        // EN (option A): [H<sup>+</sup>] and [OH<sup>−</sup>] are equal only in a neutral solution. This solution is acidic.
        "0": "[H<sup>+</sup>]와 [OH<sup>−</sup>]가 같은 것은 중성 용액뿐이에요. 이 용액은 산성이에요.",
        // EN (option B): You multiplied <i>K</i><sub>w</sub> by [H<sup>+</sup>]. Rearrange <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] and divide.
        "1": "<i>K</i><sub>w</sub>에 [H<sup>+</sup>]를 곱했어요. <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>]를 정리해서 나누세요.",
        // EN (option C): You divided the wrong way round. A concentration of 10<sup>11</sup> <span class="unit">mol dm-3</span> is impossible.
        "2": "나누는 방향이 거꾸로예요. 농도 10<sup>11</sup> <span class=\"unit\">mol dm-3</span>는 불가능해요.",
      },
    },

    // ── r3-1-q023 · numeric · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q023": {
      // EN: <p>Calculate the pH of 0.020 <span class="unit">mol dm-3</span> sodium hydroxide solution at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>298 K에서 0.020 <span class=\"unit\">mol dm-3</span> 수산화 나트륨 용액의 pH를 계산하시오. 답은 소수점 아래 2자리까지 쓰세요.</p>",
      hints: [
        // EN: NaOH is a strong base: [OH<sup>−</sup>] = 0.020 <span class="unit">mol dm-3</span>.
        "NaOH는 강염기예요: [OH<sup>−</sup>] = 0.020 <span class=\"unit\">mol dm-3</span>.",
        // EN: [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020. Then pH = −log<sub>10</sub>[H<sup>+</sup>].
        "[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020. 그다음 pH = −log<sub>10</sub>[H<sup>+</sup>].",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020 = 5.0 × 10<sup>−13</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(5.0 × 10<sup>−13</sup>) = 12.30</div><p>pH = <strong>12.30</strong></p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020 = 5.0 × 10<sup>−13</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(5.0 × 10<sup>−13</sup>) = 12.30</div><p>pH = <strong>12.30</strong></p>",
    },

    // ── r3-1-q024 · order · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q024": {
      // EN: <p>Put these steps in order to calculate the pH of a solution of a strong base, such as potassium hydroxide, of known concentration.</p>
      stem: "<p>수산화 칼륨 같은 강염기 용액의 농도를 알 때 pH를 계산하는 단계들이에요. 순서대로 놓으세요.</p>",
      options: [
        // EN: Write [OH<sup>−</sup>] equal to the concentration of the base.
        "[OH<sup>−</sup>]를 염기의 농도와 같다고 써요.",
        // EN: Divide <i>K</i><sub>w</sub> (1.00 × 10<sup>−14</sup>) by [OH<sup>−</sup>] to find [H<sup>+</sup>].
        "<i>K</i><sub>w</sub>(1.00 × 10<sup>−14</sup>)를 [OH<sup>−</sup>]로 나눠서 [H<sup>+</sup>]를 구해요.",
        // EN: Calculate pH = −log<sub>10</sub>[H<sup>+</sup>].
        "pH = −log<sub>10</sub>[H<sup>+</sup>]를 계산해요.",
        // EN: Round to 2 decimal places and check that the pH is above 7.
        "소수점 아래 2자리로 반올림하고 pH가 7보다 큰지 확인해요.",
      ],
      hints: [
        // EN: You need [H<sup>+</sup>] before you can use the pH equation.
        "pH 식을 쓰려면 먼저 [H<sup>+</sup>]가 필요해요.",
      ],
      // EN: <p>A strong base gives [OH<sup>−</sup>] directly. <i>K</i><sub>w</sub> converts it to [H<sup>+</sup>], and then pH = −log<sub>10</sub>[H<sup>+</sup>]. An alkaline solution must have pH above 7 at 298 K.</p>
      solution: "<p>강염기에서는 [OH<sup>−</sup>]를 바로 알 수 있어요. <i>K</i><sub>w</sub>로 이를 [H<sup>+</sup>]로 바꾼 다음 pH = −log<sub>10</sub>[H<sup>+</sup>]를 구해요. 298 K에서 염기성 용액의 pH는 7보다 커야 해요.</p>",
    },

    // ── r3-1-q025 · numeric · exam · SL · Reactivity 3.1.5 · 2 marks
    "r3-1-q025": {
      // EN: <p>Calculate the pH of 0.0035 <span class="unit">mol dm-3</span> lithium hydroxide solution at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>298 K에서 0.0035 <span class=\"unit\">mol dm-3</span> 수산화 리튬 용액의 pH를 계산하시오. 답은 소수점 아래 2자리까지 쓰세요.</p>",
      hints: [
        // EN: LiOH is a group 1 hydroxide, so it is a strong base.
        "LiOH는 1족 수산화물이므로 강염기예요.",
        // EN: Find [H<sup>+</sup>] from <i>K</i><sub>w</sub>, then the pH.
        "<i>K</i><sub>w</sub>로 [H<sup>+</sup>]를 구한 다음 pH를 구하세요.",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = 0.0035 <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0035 = 2.86 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(2.86 × 10<sup>−12</sup>) = 11.544… = <strong>11.54</strong></div>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = 0.0035 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0035 = 2.86 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(2.86 × 10<sup>−12</sup>) = 11.544… = <strong>11.54</strong></div>",
    },

    // ── r3-1-q026 · mcq · exam · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q026": {
      // EN: <p>A few drops of concentrated sodium hydroxide solution are added to pure water at 298 K. What happens to [H<sup>+</sup>] and to <i>K</i><sub>w</sub>?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">[H<sup>+</sup>]</th><th scope="col"><i>K</i><sub>w</sub></th></tr></thead><tbody><tr><th scope="row">A</th><td>decreases</td><td>stays the same</td></tr><tr><th scope="row">B</th><td>stays the same</td><td>increases</td></tr><tr><th scope="row">C</th><td>decreases</td><td>decreases</td></tr><tr><th scope="row">D</th><td>falls to zero</td><td>stays the same</td></tr></tbody></table></div>
      stem: "<p>298 K의 순수한 물에 진한 수산화 나트륨 용액을 몇 방울 넣어요. [H<sup>+</sup>]와 <i>K</i><sub>w</sub>는 어떻게 될까요?</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\">[H<sup>+</sup>]</th><th scope=\"col\"><i>K</i><sub>w</sub></th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>감소</td><td>변하지 않음</td></tr><tr><th scope=\"row\">B</th><td>변하지 않음</td><td>증가</td></tr><tr><th scope=\"row\">C</th><td>감소</td><td>감소</td></tr><tr><th scope=\"row\">D</th><td>0이 됨</td><td>변하지 않음</td></tr></tbody></table></div>",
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
        "<i>K</i><sub>w</sub>는 같은 온도에서 일정해요. [OH<sup>−</sup>]가 커지면 [H<sup>+</sup>]는 어떻게 되어야 할까요?",
      ],
      // EN: <p>[OH<sup>−</sup>] increases. Because <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] is constant at 298 K, [H<sup>+</sup>] must decrease. <i>K</i><sub>w</sub> itself does not change: row <strong>A</strong>.</p>
      solution: "<p>[OH<sup>−</sup>]가 커져요. 298 K에서 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>]가 일정하므로 [H<sup>+</sup>]는 감소해야 해요. <i>K</i><sub>w</sub> 자체는 변하지 않아요: 행 <strong>A</strong>.</p>",
      misconception: {
        // EN (option A): Adding OH<sup>−</sup> cannot leave [H<sup>+</sup>] unchanged, because the product [H<sup>+</sup>][OH<sup>−</sup>] must stay equal to <i>K</i><sub>w</sub>.
        "0": "OH<sup>−</sup>를 넣었는데 [H<sup>+</sup>]가 그대로일 수는 없어요. 곱 [H<sup>+</sup>][OH<sup>−</sup>]는 <i>K</i><sub>w</sub>와 같아야 하기 때문이에요.",
        // EN (option B): <i>K</i><sub>w</sub> depends only on temperature. At 298 K it stays 1.00 × 10<sup>−14</sup>.
        "1": "<i>K</i><sub>w</sub>는 온도에만 의존해요. 298 K에서는 1.00 × 10<sup>−14</sup>로 그대로예요.",
        // EN (option D): Every aqueous solution contains some H<sup>+</sup>. [H<sup>+</sup>] becomes very small, but never zero.
        "3": "수용액에는 항상 H<sup>+</sup>가 조금 들어 있어요. [H<sup>+</sup>]는 아주 작아지지만 0이 되지는 않아요.",
      },
    },

    // ── r3-1-q027 · multi · exam · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q027": {
      // EN: <p>Which statements about pure water at 298 K are correct? Select all that apply.</p>
      stem: "<p>298 K의 순수한 물에 대한 설명 중 옳은 것은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: [H<sup>+</sup>] = [OH<sup>−</sup>]
        "[H<sup>+</sup>] = [OH<sup>−</sup>]",
        // EN: [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class="unit">mol dm-3</span>
        "[H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class=\"unit\">mol dm-3</span>",
        // EN: It contains no ions.
        "이온이 없다.",
        // EN: <i>K</i><sub>w</sub> = [H<sup>+</sup>] + [OH<sup>−</sup>]
        "<i>K</i><sub>w</sub> = [H<sup>+</sup>] + [OH<sup>−</sup>]",
        // EN: Its pH is 7.00.
        "pH는 7.00이다.",
      ],
      hints: [
        // EN: Water ionizes to give equal amounts of H<sup>+</sup> and OH<sup>−</sup>. Use <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup>.
        "물은 이온화해서 H<sup>+</sup>와 OH<sup>−</sup>를 같은 양만큼 내놓아요. <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup>를 쓰세요.",
      ],
      // EN: <p>In pure water [H<sup>+</sup>] = [OH<sup>−</sup>], so [H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup> and [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class="unit">mol dm-3</span>. pH = 7.00. <i>K</i><sub>w</sub> is a product, and water does contain a few ions.</p>
      solution: "<p>순수한 물에서는 [H<sup>+</sup>] = [OH<sup>−</sup>]이므로 [H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup>이고 [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class=\"unit\">mol dm-3</span>이에요. pH = 7.00이에요. <i>K</i><sub>w</sub>는 곱이고, 물에는 이온이 조금 들어 있어요.</p>",
      misconception: {
        // EN (option C): Water ionizes slightly (<span class="chem">H2O <=> H+ + OH-</span>), so pure water contains a small concentration of ions.
        "2": "물은 조금 이온화하므로(<span class=\"chem\">H2O <=> H+ + OH-</span>) 순수한 물에도 이온이 낮은 농도로 들어 있어요.",
        // EN (option D): <i>K</i><sub>w</sub> is the <em>product</em> of the two concentrations, not their sum.
        "3": "<i>K</i><sub>w</sub>는 두 농도의 합이 아니라 <em>곱</em>이에요.",
      },
    },

    // ── r3-1-q028 · numeric · challenge · SL · Reactivity 3.1.5 · 2 marks
    "r3-1-q028": {
      // EN: <p>In a solution at 298 K, [OH<sup>−</sup>] is exactly 1000 times greater than [H<sup>+</sup>]. Calculate the pH of the solution.</p>
      stem: "<p>298 K의 어떤 용액에서 [OH<sup>−</sup>]가 [H<sup>+</sup>]의 정확히 1000배예요. 이 용액의 pH를 계산하시오.</p>",
      hints: [
        // EN: Write [OH<sup>−</sup>] = 1000[H<sup>+</sup>] and substitute into <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>].
        "[OH<sup>−</sup>] = 1000[H<sup>+</sup>]로 쓰고 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>]에 대입하세요.",
        // EN: You get 1000[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup>. Solve for [H<sup>+</sup>].
        "1000[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup>이 돼요. [H<sup>+</sup>]를 구하세요.",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] × 1000[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup></div><div class="worked__math">[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−17</sup>, so [H<sup>+</sup>] = 3.16 × 10<sup>−9</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(3.16 × 10<sup>−9</sup>) = <strong>8.50</strong></div><p>Check: pH is above 7, as it must be when [OH<sup>−</sup>] &gt; [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] × 1000[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup></div><div class=\"worked__math\">[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−17</sup>이므로 [H<sup>+</sup>] = 3.16 × 10<sup>−9</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(3.16 × 10<sup>−9</sup>) = <strong>8.50</strong></div><p>확인: [OH<sup>−</sup>] &gt; [H<sup>+</sup>]이면 그래야 하듯이 pH는 7보다 커요.</p>",
    },

    // ── r3-1-q029 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q029": {
      // EN: <p>Which of these is a weak acid?</p>
      stem: "<p>다음 중 약산은 어느 것인가요?</p>",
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
        "알아 둘 강산은 HCl, HBr, HI, <span class=\"chem\">HNO3</span>, <span class=\"chem\">H2SO4</span>예요.",
      ],
      // EN: <p>Ethanoic acid, <span class="chem">CH3COOH</span>, is a weak acid: only a small fraction of its molecules ionize in water. The others are strong acids.</p>
      solution: "<p>ethanoic acid <span class=\"chem\">CH3COOH</span>는 약산이에요. 분자의 일부만 물에서 이온화해요. 나머지는 강산이에요.</p>",
      misconception: {
        // EN (option A): Nitric acid is one of the strong acids: it is completely ionized in water.
        "0": "질산은 강산 중 하나예요. 물에서 완전히 이온화해요.",
        // EN (option B): Hydrobromic acid is a strong acid, like HCl and HI.
        "1": "브로민화 수소산은 HCl, HI와 같은 강산이에요.",
        // EN (option C): Sulfuric acid is a strong acid: its first proton is completely ionized.
        "2": "황산은 강산이에요. 첫 번째 양성자는 완전히 이온화해요.",
      },
    },

    // ── r3-1-q030 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q030": {
      // EN: <p>What does it mean to say that hydrochloric acid is a <strong>strong</strong> acid?</p>
      stem: "<p>염산이 <strong>강</strong>산이라는 것은 무슨 뜻인가요?</p>",
      options: [
        // EN: It is completely ionized in aqueous solution.
        "수용액에서 완전히 이온화한다.",
        // EN: It has a high concentration.
        "농도가 높다.",
        // EN: It always has a pH below 1.
        "pH가 항상 1보다 낮다.",
        // EN: It reacts with metals.
        "금속과 반응한다.",
      ],
      hints: [
        // EN: Strength describes the extent of ionization.
        "세기는 이온화 정도를 나타내요.",
      ],
      // EN: <p>A strong acid is <strong>completely ionized</strong> in aqueous solution: <span class="chem">HCl + H2O -> H3O+ + Cl-</span> goes to completion.</p>
      solution: "<p>강산은 수용액에서 <strong>완전히 이온화</strong>해요. <span class=\"chem\">HCl + H2O -> H3O+ + Cl-</span> 반응은 끝까지 진행돼요.</p>",
      misconception: {
        // EN (option B): Concentration is how much acid is dissolved per dm<sup>3</sup>. Strength is about the extent of ionization. A strong acid can be very dilute.
        "1": "농도는 1 dm<sup>3</sup>에 산이 얼마나 녹아 있는지예요. 세기는 이온화 정도에 관한 것이에요. 강산도 아주 묽을 수 있어요.",
        // EN (option C): The pH depends on concentration too: 0.0010 <span class="unit">mol dm-3</span> HCl is a strong acid with pH 3.00.
        "2": "pH는 농도에도 의존해요. 0.0010 <span class=\"unit\">mol dm-3</span> HCl은 강산이지만 pH가 3.00이에요.",
        // EN (option D): Weak acids react with reactive metals too, only more slowly at the same concentration.
        "3": "약산도 반응성 있는 금속과 반응해요. 같은 농도에서는 더 느릴 뿐이에요.",
      },
    },

    // ── r3-1-q031 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q031": {
      // EN: <p>Which base is a strong base?</p>
      stem: "<p>다음 중 강염기는 어느 것인가요?</p>",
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
        "알아 둘 강염기는 1족 수산화물이에요.",
      ],
      // EN: <p>Potassium hydroxide is a group 1 hydroxide. It is completely dissociated into <span class="chem">K+</span> and <span class="chem">OH-</span> in water, so it is a <strong>strong base</strong>.</p>
      solution: "<p>수산화 칼륨은 1족 수산화물이에요. 물에서 <span class=\"chem\">K+</span>와 <span class=\"chem\">OH-</span>로 완전히 해리하므로 <strong>강염기</strong>예요.</p>",
      misconception: {
        // EN (option A): Ammonia reacts with water only partly (<span class="chem">NH3 + H2O <=> NH4+ + OH-</span>). It is a weak base.
        "0": "암모니아는 물과 일부만 반응해요(<span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span>). 약염기예요.",
        // EN (option C): Methylamine, like ammonia, accepts protons from water only partly. It is a weak base.
        "2": "methylamine도 암모니아처럼 물에서 양성자를 일부만 받아요. 약염기예요.",
        // EN (option D): Water can act as a base, but only very weakly.
        "3": "물은 염기로 작용할 수 있지만 아주 약해요.",
      },
    },

    // ── r3-1-q032 · mcq · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q032": {
      // EN: <p>Separate 50.0 <span class="unit">cm3</span> samples of 0.10 <span class="unit">mol dm-3</span> hydrochloric acid and 0.10 <span class="unit">mol dm-3</span> ethanoic acid each react with an excess of magnesium ribbon. Which is the <strong>same</strong> for both acids?</p>
      stem: "<p>0.10 <span class=\"unit\">mol dm-3</span> 염산과 0.10 <span class=\"unit\">mol dm-3</span> ethanoic acid를 각각 50.0 <span class=\"unit\">cm3</span>씩 따로 덜어 과량의 마그네슘 리본과 반응시켜요. 두 산에서 <strong>같은</strong> 것은 어느 것인가요?</p>",
      options: [
        // EN: The total volume of hydrogen produced.
        "발생하는 수소의 전체 부피.",
        // EN: The initial rate of reaction.
        "반응의 처음 속도.",
        // EN: The pH before the magnesium is added.
        "마그네슘을 넣기 전의 pH.",
        // EN: The electrical conductivity of the acid.
        "산의 전기 전도성.",
      ],
      hints: [
        // EN: The two samples contain the same amount (in mol) of acid. What happens to the weak acid equilibrium as H<sup>+</sup> is used up?
        "두 시료에는 같은 양(mol)의 산이 들어 있어요. H<sup>+</sup>가 소모되면 약산의 평형은 어떻게 될까요?",
      ],
      // EN: <p>Both samples contain 0.0050 mol of acid. As magnesium removes H<sup>+</sup>, the ethanoic acid equilibrium shifts to the right and more molecules ionize, until all the acid has reacted. So the <strong>total volume of hydrogen is the same</strong>; it is just produced more slowly by the weak acid.</p>
      solution: "<p>두 시료에는 모두 산이 0.0050 mol 들어 있어요. 마그네슘이 H<sup>+</sup>를 없애면 ethanoic acid의 평형이 오른쪽으로 이동해서 산이 모두 반응할 때까지 더 많은 분자가 이온화해요. 그래서 <strong>수소의 전체 부피는 같아요</strong>. 약산이 더 천천히 만들 뿐이에요.</p>",
      misconception: {
        // EN (option B): The rate depends on [H<sup>+</sup>], which is much higher in the strong acid. HCl reacts faster.
        "1": "속도는 [H<sup>+</sup>]에 의존하는데, 그 값은 강산이 훨씬 높아요. HCl이 더 빨리 반응해요.",
        // EN (option C): At the same concentration the strong acid has the higher [H<sup>+</sup>], so the lower pH.
        "2": "같은 농도에서 강산의 [H<sup>+</sup>]가 더 높으므로 pH가 더 낮아요.",
        // EN (option D): The strong acid has many more ions in solution, so it conducts better.
        "3": "강산에는 용액 속 이온이 훨씬 많으므로 전기가 더 잘 통해요.",
      },
    },

    // ── r3-1-q033 · short · exam · SL · Reactivity 3.1.6 · 3 marks
    "r3-1-q033": {
      // EN: <p>You are given two unlabelled bottles. One contains 0.10 <span class="unit">mol dm-3</span> hydrochloric acid and the other 0.10 <span class="unit">mol dm-3</span> ethanoic acid. Describe <strong>two</strong> tests that would tell them apart. For each, state the result for hydrochloric acid and give the reason.</p>
      stem: "<p>라벨이 없는 병 두 개가 있어요. 하나에는 0.10 <span class=\"unit\">mol dm-3</span> 염산이, 다른 하나에는 0.10 <span class=\"unit\">mol dm-3</span> ethanoic acid가 들어 있어요. 둘을 구별할 수 있는 시험 <strong>두 가지</strong>를 서술하시오 (describe). 각 시험에서 염산의 결과를 쓰고 (state) 이유를 대시오.</p>",
      hints: [
        // EN: Which properties depend on [H<sup>+</sup>] or on the number of ions in solution?
        "어떤 성질이 [H<sup>+</sup>]나 용액 속 이온의 수에 의존할까요?",
        // EN: Do not use total volume of gas or the volume of alkali needed: those are the same for both.
        "기체의 전체 부피나 필요한 알칼리의 부피는 쓰지 마세요. 그것들은 둘 다 같아요.",
      ],
      // EN: <p>Test 1: measure the pH with a pH meter (or universal indicator). Hydrochloric acid has the lower pH.</p><p>Test 2: measure the electrical conductivity, or add a piece of magnesium (or calcium carbonate) and compare the rate of bubbling. Hydrochloric acid has the higher conductivity and reacts faster.</p><p>Reason: HCl is a strong acid and is completely ionized, so at the same concentration it has a higher [H<sup>+</sup>] (and more ions) than ethanoic acid, which is only partly ionized.</p>
      answer: "<p>시험 1: pH 측정기(또는 만능 지시약)로 pH를 측정해요. 염산의 pH가 더 낮아요.</p><p>시험 2: 전기 전도성를 측정하거나, 마그네슘(또는 탄산 칼슘) 조각을 넣고 거품이 나는 속도를 비교해요. 염산의 전기 전도성가 더 높고 반응이 더 빨라요.</p><p>이유: HCl은 강산이고 완전히 이온화하므로, 같은 농도에서 일부만 이온화하는 ethanoic acid보다 [H<sup>+</sup>]가 더 높아요(이온도 더 많아요).</p>",
      markscheme: [
        // EN: One valid test with the correct result for HCl: lower pH (pH meter or universal indicator).
        "HCl에 대해 올바른 결과를 내는 타당한 시험 하나: pH가 더 낮다(pH 측정기 또는 만능 지시약).",
        // EN: A second valid test with the correct result for HCl: higher conductivity, or faster rate of gas production with Mg / CaCO<sub>3</sub>.
        "HCl에 대해 올바른 결과를 내는 두 번째 타당한 시험: 전기 전도성가 더 높다, 또는 Mg / CaCO<sub>3</sub>와 반응할 때 기체 발생 속도가 더 빠르다.",
        // EN: Reason: HCl is completely ionized / a strong acid, so it has a higher [H<sup>+</sup>] (or more ions) at the same concentration.
        "이유: HCl은 완전히 이온화한다 / 강산이므로 같은 농도에서 [H<sup>+</sup>]가 더 높다(또는 이온이 더 많다).",
      ],
    },

    // ── r3-1-q034 · order · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q034": {
      // EN: <p>Put these solutions in order of <strong>increasing</strong> pH (lowest pH first). All are at 298 K, and all except water have concentration 0.10 <span class="unit">mol dm-3</span>.</p>
      stem: "<p>다음 용액을 pH가 <strong>커지는</strong> 순서(pH가 가장 낮은 것부터)로 놓으세요. 모두 298 K이고, 물을 제외한 모든 용액의 농도는 0.10 <span class=\"unit\">mol dm-3</span>이에요.</p>",
      options: [
        // EN: hydrochloric acid, <span class="chem">HCl</span>
        "염산 <span class=\"chem\">HCl</span>",
        // EN: ethanoic acid, <span class="chem">CH3COOH</span>
        "ethanoic acid <span class=\"chem\">CH3COOH</span>",
        // EN: pure water
        "순수한 물",
        // EN: ammonia, <span class="chem">NH3</span>
        "암모니아 <span class=\"chem\">NH3</span>",
        // EN: sodium hydroxide, <span class="chem">NaOH</span>
        "수산화 나트륨 <span class=\"chem\">NaOH</span>",
      ],
      hints: [
        // EN: Strong acid lowest, strong base highest.
        "강산이 가장 낮고 강염기가 가장 높아요.",
        // EN: A weak acid has a higher pH than a strong acid of the same concentration, but it is still below 7. A weak base is above 7 but below a strong base.
        "약산은 같은 농도의 강산보다 pH가 높지만 여전히 7보다 낮아요. 약염기는 7보다 높지만 강염기보다 낮아요.",
      ],
      // EN: <p>HCl (fully ionized, pH 1.00) &lt; <span class="chem">CH3COOH</span> (partly ionized, pH about 3) &lt; water (7.00) &lt; <span class="chem">NH3</span> (weak base, pH about 11) &lt; NaOH (strong base, pH 13.00).</p>
      solution: "<p>HCl(완전 이온화, pH 1.00) &lt; <span class=\"chem\">CH3COOH</span>(일부 이온화, pH 약 3) &lt; 물(7.00) &lt; <span class=\"chem\">NH3</span>(약염기, pH 약 11) &lt; NaOH(강염기, pH 13.00).</p>",
    },

    // ── r3-1-q035 · mcq · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q035": {
      // EN: <p>Which statement about acid strength and concentration is correct?</p>
      stem: "<p>산의 세기와 농도에 대한 설명 중 옳은 것은 어느 것인가요?</p>",
      options: [
        // EN: A strong acid always has a lower pH than a weak acid.
        "강산은 항상 약산보다 pH가 낮다.",
        // EN: Diluting a weak acid turns it into a strong acid.
        "약산을 희석하면 강산이 된다.",
        // EN: A concentrated acid is always a strong acid.
        "진한 산은 항상 강산이다.",
        // EN: A dilute solution of a strong acid can have a higher pH than a concentrated solution of a weak acid.
        "강산의 묽은 용액이 약산의 진한 용액보다 pH가 더 높을 수 있다.",
      ],
      hints: [
        // EN: Strength and concentration are separate ideas. pH depends on [H<sup>+</sup>], which depends on both.
        "세기와 농도는 별개의 개념이에요. pH는 [H<sup>+</sup>]에 의존하는데, 그것은 둘 다에 의존해요.",
      ],
      // EN: <p>For example, 0.0010 <span class="unit">mol dm-3</span> HCl has pH 3.00, while 1.0 <span class="unit">mol dm-3</span> ethanoic acid has a pH of about 2.4. A dilute strong acid can have the <strong>higher pH</strong>.</p>
      solution: "<p>예를 들어 0.0010 <span class=\"unit\">mol dm-3</span> HCl은 pH가 3.00이지만 1.0 <span class=\"unit\">mol dm-3</span> ethanoic acid는 pH가 약 2.4예요. 묽은 강산의 pH가 <strong>더 높을</strong> 수 있어요.</p>",
      misconception: {
        // EN (option A): The pH depends on both strength and concentration. A very dilute strong acid has only a small [H<sup>+</sup>].
        "0": "pH는 세기와 농도 둘 다에 의존해요. 아주 묽은 강산은 [H<sup>+</sup>]가 작아요.",
        // EN (option B): Strength is a property of the acid (its extent of ionization). Dilution changes the concentration, not whether the acid is strong or weak.
        "1": "세기는 산의 고유한 성질(이온화 정도)이에요. 희석하면 농도가 바뀌지만, 강산인지 약산인지는 바뀌지 않아요.",
        // EN (option C): Glacial ethanoic acid is very concentrated, but ethanoic acid is still a weak acid.
        "2": "순수한 ethanoic acid (glacial)는 매우 진하지만 그래도 ethanoic acid는 약산이에요.",
      },
    },

    // ── r3-1-q036 · mcq · challenge · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q036": {
      // EN: <p>In aqueous ethanoic acid the equilibrium below lies well to the left.</p><p><span class="chem">CH3COOH + H2O <=> CH3COO- + H3O+</span></p><p>Which statement explains this?</p>
      stem: "<p>ethanoic acid 수용액에서 아래 평형은 왼쪽으로 크게 치우쳐 있어요.</p><p><span class=\"chem\">CH3COOH + H2O <=> CH3COO- + H3O+</span></p><p>이를 설명하는 것은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">H2O</span> is a stronger base than <span class="chem">CH3COO-</span>.
        "<span class=\"chem\">H2O</span>가 <span class=\"chem\">CH3COO-</span>보다 더 강한 염기이다.",
        // EN: <span class="chem">CH3COOH</span> is a stronger acid than <span class="chem">H3O+</span>.
        "<span class=\"chem\">CH3COOH</span>가 <span class=\"chem\">H3O+</span>보다 더 강한 산이다.",
        // EN: <span class="chem">H3O+</span> is a stronger acid than <span class="chem">CH3COOH</span>.
        "<span class=\"chem\">H3O+</span>가 <span class=\"chem\">CH3COOH</span>보다 더 강한 산이다.",
        // EN: There is more water than ethanoic acid in the solution.
        "용액 속에 ethanoic acid보다 물이 더 많다.",
      ],
      hints: [
        // EN: Two acids compete to donate a proton: <span class="chem">CH3COOH</span> on the left and <span class="chem">H3O+</span> on the right. The equilibrium lies on the side of the <em>weaker</em> acid.
        "산 두 개가 양성자를 주려고 경쟁해요. 왼쪽의 <span class=\"chem\">CH3COOH</span>와 오른쪽의 <span class=\"chem\">H3O+</span>예요. 평형은 <em>더 약한</em> 산 쪽으로 치우쳐요.",
      ],
      // EN: <p>An acid–base equilibrium lies on the side of the weaker acid and weaker base. It lies to the left, so <span class="chem">CH3COOH</span> is the weaker acid: <strong><span class="chem">H3O+</span> is the stronger acid</strong> (and <span class="chem">CH3COO-</span> is a stronger base than <span class="chem">H2O</span>).</p>
      solution: "<p>산–염기 평형은 더 약한 산과 더 약한 염기 쪽으로 치우쳐요. 평형이 왼쪽으로 치우쳐 있으므로 <span class=\"chem\">CH3COOH</span>가 더 약한 산이에요. 즉 <strong><span class=\"chem\">H3O+</span>가 더 강한 산</strong>이에요(그리고 <span class=\"chem\">CH3COO-</span>가 <span class=\"chem\">H2O</span>보다 더 강한 염기예요).</p>",
      misconception: {
        // EN (option A): If water were the stronger base, it would win the proton and the equilibrium would lie to the right. In fact <span class="chem">CH3COO-</span> is the stronger base.
        "0": "물이 더 강한 염기라면 양성자를 차지해서 평형이 오른쪽으로 치우칠 거예요. 실제로는 <span class=\"chem\">CH3COO-</span>가 더 강한 염기예요.",
        // EN (option B): If ethanoic acid were the stronger acid, it would give its proton away and the equilibrium would lie to the right.
        "1": "ethanoic acid가 더 강한 산이라면 양성자를 내놓아서 평형이 오른쪽으로 치우칠 거예요.",
        // EN (option D): A large amount of water would push the equilibrium to the right, not the left. The position is set by the relative strengths of the acids and bases.
        "3": "물이 많으면 평형이 왼쪽이 아니라 오른쪽으로 밀려요. 평형의 위치는 산과 염기의 상대적인 세기로 정해져요.",
      },
    },

    // ── r3-1-q037 · mcq · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q037": {
      // EN: <p>What are the products when hydrochloric acid reacts with calcium carbonate?</p>
      stem: "<p>염산이 탄산 칼슘과 반응하면 생성물은 무엇인가요?</p>",
      options: [
        // EN: <span class="chem">CaCl2</span> and <span class="chem">H2</span>
        "<span class=\"chem\">CaCl2</span>와 <span class=\"chem\">H2</span>",
        // EN: <span class="chem">CaCl2</span>, <span class="chem">H2O</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">CaCl2</span>, <span class=\"chem\">H2O</span>, <span class=\"chem\">CO2</span>",
        // EN: <span class="chem">CaCl</span>, <span class="chem">H2O</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">CaCl</span>, <span class=\"chem\">H2O</span>, <span class=\"chem\">CO2</span>",
        // EN: <span class="chem">Ca(OH)2</span> and <span class="chem">CO2</span>
        "<span class=\"chem\">Ca(OH)2</span>와 <span class=\"chem\">CO2</span>",
      ],
      hints: [
        // EN: acid + carbonate → salt + water + carbon dioxide.
        "산 + 탄산염 → 염 + 물 + 이산화 탄소.",
      ],
      // EN: <div class="worked__math"><span class="chem">CaCO3 + 2HCl -> CaCl2 + H2O + CO2</span></div><p>The products are calcium chloride, water and carbon dioxide.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">CaCO3 + 2HCl -> CaCl2 + H2O + CO2</span></div><p>생성물은 염화 칼슘, 물, 이산화 탄소예요.</p>",
      misconception: {
        // EN (option A): Hydrogen comes from an acid and a reactive <em>metal</em>. A carbonate gives carbon dioxide and water.
        "0": "수소는 산과 반응성 있는 <em>금속</em>에서 생겨요. 탄산염에서는 이산화 탄소와 물이 생겨요.",
        // EN (option C): The calcium ion is <span class="chem">Ca^2+</span>, so it needs two chloride ions: <span class="chem">CaCl2</span>.
        "2": "칼슘 이온은 <span class=\"chem\">Ca^2+</span>이므로 염화 이온 2개가 필요해요: <span class=\"chem\">CaCl2</span>.",
        // EN (option D): An acid with a carbonate makes a salt of the acid. Hydrochloric acid makes chlorides, not hydroxides.
        "3": "산과 탄산염은 그 산의 염을 만들어요. 염산에서는 수산화물이 아니라 염화물이 생겨요.",
      },
    },

    // ── r3-1-q038 · mcq · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q038": {
      // EN: <p>What is the ionic equation for the neutralization of any strong acid by any strong base in aqueous solution?</p>
      stem: "<p>수용액에서 모든 강산과 강염기의 중화 반응에 해당하는 이온 반응식은 어느 것인가요?</p>",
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
        "구경꾼 이온인 금속 이온과 산의 음이온을 빼세요.",
      ],
      // EN: <p>With the spectator ions removed, every strong acid–strong base neutralization is <span class="chem">H+(aq) + OH-(aq) -> H2O(l)</span>.</p>
      solution: "<p>구경꾼 이온을 빼면 모든 강산–강염기 중화 반응은 <span class=\"chem\">H+(aq) + OH-(aq) -> H2O(l)</span>이 돼요.</p>",
      misconception: {
        // EN (option A): <span class="chem">Na+</span> and <span class="chem">Cl-</span> are spectator ions. They stay in solution and are left out of the ionic equation.
        "0": "<span class=\"chem\">Na+</span>와 <span class=\"chem\">Cl-</span>는 구경꾼 이온이에요. 용액에 그대로 남아 있으므로 이온 반응식에서 빼요.",
        // EN (option B): Water is not formed from the elements in neutralization. It comes from H<sup>+</sup> and OH<sup>−</sup> ions.
        "1": "중화 반응에서 물은 원소로부터 만들어지지 않아요. H<sup>+</sup>와 OH<sup>−</sup> 이온에서 만들어져요.",
        // EN (option C): This is a full equation for one particular acid and base, not the ionic equation that applies to all of them.
        "2": "이것은 특정한 산과 염기에 대한 완전한 반응식이지, 모든 산과 염기에 적용되는 이온 반응식이 아니에요.",
      },
    },

    // ── r3-1-q039 · multi · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q039": {
      // EN: <p>Which of these react with dilute hydrochloric acid to give a salt and water <strong>only</strong>? Select all that apply.</p>
      stem: "<p>다음 중 묽은 염산과 반응해서 염과 물<strong>만</strong> 생기는 것은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: copper(II) oxide, <span class="chem">CuO</span>
        "산화 구리(II) <span class=\"chem\">CuO</span>",
        // EN: potassium hydroxide, <span class="chem">KOH</span>
        "수산화 칼륨 <span class=\"chem\">KOH</span>",
        // EN: sodium carbonate, <span class="chem">Na2CO3</span>
        "탄산 나트륨 <span class=\"chem\">Na2CO3</span>",
        // EN: magnesium, <span class="chem">Mg</span>
        "마그네슘 <span class=\"chem\">Mg</span>",
        // EN: sodium hydrogencarbonate, <span class="chem">NaHCO3</span>
        "탄산수소 나트륨 <span class=\"chem\">NaHCO3</span>",
      ],
      hints: [
        // EN: Metal oxides and hydroxides give salt + water. What else forms with carbonates and hydrogencarbonates?
        "금속 산화물과 수산화물은 염 + 물을 만들어요. 탄산염과 탄산수소염에서는 또 무엇이 생길까요?",
      ],
      // EN: <p>Metal oxides and metal hydroxides give a salt and water only: <span class="chem">CuO + 2HCl -> CuCl2 + H2O</span>, <span class="chem">KOH + HCl -> KCl + H2O</span>. Carbonates and hydrogencarbonates also give <span class="chem">CO2</span>; magnesium gives <span class="chem">H2</span>.</p>
      solution: "<p>금속 산화물과 금속 수산화물은 염과 물만 만들어요: <span class=\"chem\">CuO + 2HCl -> CuCl2 + H2O</span>, <span class=\"chem\">KOH + HCl -> KCl + H2O</span>. 탄산염과 탄산수소염은 <span class=\"chem\">CO2</span>도 만들고, 마그네슘은 <span class=\"chem\">H2</span>를 만들어요.</p>",
      misconception: {
        // EN (option C): A carbonate also gives carbon dioxide.
        "2": "탄산염은 이산화 탄소도 만들어요.",
        // EN (option D): A metal gives a salt and hydrogen, not water. That is a redox reaction.
        "3": "금속은 물이 아니라 염과 수소를 만들어요. 그것은 산화·환원 반응이에요.",
        // EN (option E): A hydrogencarbonate also gives carbon dioxide.
        "4": "탄산수소염도 이산화 탄소를 만들어요.",
      },
    },

    // ── r3-1-q040 · mcq · exam · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q040": {
      // EN: <p>Which is the correctly balanced equation for the reaction of sulfuric acid with potassium hydroxide?</p>
      stem: "<p>황산과 수산화 칼륨의 반응을 균형 맞게 쓴 반응식은 어느 것인가요?</p>",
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
        "먼저 전하로 염의 화학식을 쓰세요: <span class=\"chem\">K+</span>와 <span class=\"chem\">SO4^2-</span>.",
      ],
      // EN: <p><span class="chem">K2SO4</span> needs two <span class="chem">KOH</span>. Two H<sup>+</sup> from the acid and two OH<sup>−</sup> from the base form two <span class="chem">H2O</span>: <span class="chem">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>.</p>
      solution: "<p><span class=\"chem\">K2SO4</span>에는 <span class=\"chem\">KOH</span> 2개가 필요해요. 산의 H<sup>+</sup> 2개와 염기의 OH<sup>−</sup> 2개가 <span class=\"chem\">H2O</span> 2개를 만들어요: <span class=\"chem\">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>.</p>",
      misconception: {
        // EN (option A): The sulfate ion is <span class="chem">SO4^2-</span> and the potassium ion is <span class="chem">K+</span>, so potassium sulfate is <span class="chem">K2SO4</span>.
        "0": "황산 이온은 <span class=\"chem\">SO4^2-</span>이고 칼륨 이온은 <span class=\"chem\">K+</span>이므로 황산 칼륨은 <span class=\"chem\">K2SO4</span>예요.",
        // EN (option B): Count the hydrogens: 4 H on the left (2 from the acid, 2 from the hydroxide) need 2 <span class="chem">H2O</span> on the right.
        "1": "수소를 세어 보세요. 왼쪽의 H 4개(산에서 2개, 수산화물에서 2개)에는 오른쪽에 <span class=\"chem\">H2O</span> 2개가 필요해요.",
        // EN (option C): Neutralization forms water, not hydrogen and oxygen gases.
        "2": "중화 반응에서는 수소와 산소 기체가 아니라 물이 생겨요.",
      },
    },

    // ── r3-1-q041 · short · exam · SL · Reactivity 3.1.7 · 2 marks
    "r3-1-q041": {
      // EN: <p>Formulate balanced equations for the reactions of:</p><ol type="a"><li>nitric acid with magnesium oxide</li><li>sulfuric acid with sodium hydrogencarbonate.</li></ol>
      stem: "<p>다음 반응의 균형 맞춘 반응식을 쓰시오 (formulate):</p><ol type=\"a\"><li>질산과 산화 마그네슘</li><li>황산과 탄산수소 나트륨.</li></ol>",
      hints: [
        // EN: Magnesium forms <span class="chem">Mg^2+</span>, so its nitrate needs two <span class="chem">NO3-</span>.
        "마그네슘은 <span class=\"chem\">Mg^2+</span>가 되므로 질산염에는 <span class=\"chem\">NO3-</span> 2개가 필요해요.",
        // EN: Sodium sulfate is <span class="chem">Na2SO4</span>, so you need two <span class="chem">NaHCO3</span>. Each one gives one <span class="chem">H2O</span> and one <span class="chem">CO2</span>.
        "황산 나트륨은 <span class=\"chem\">Na2SO4</span>이므로 <span class=\"chem\">NaHCO3</span>가 2개 필요해요. 각각 <span class=\"chem\">H2O</span> 1개와 <span class=\"chem\">CO2</span> 1개를 만들어요.",
      ],
      // EN: <p>a) <span class="chem">MgO + 2HNO3 -> Mg(NO3)2 + H2O</span></p><p>b) <span class="chem">2NaHCO3 + H2SO4 -> Na2SO4 + 2H2O + 2CO2</span></p>
      answer: "<p>a) <span class=\"chem\">MgO + 2HNO3 -> Mg(NO3)2 + H2O</span></p><p>b) <span class=\"chem\">2NaHCO3 + H2SO4 -> Na2SO4 + 2H2O + 2CO2</span></p>",
      markscheme: [
        // EN: MgO + 2HNO<sub>3</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O (correct salt formula and balanced).
        "MgO + 2HNO<sub>3</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O (염의 화학식이 맞고 균형이 맞음).",
        // EN: 2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub> (correct products and balanced).
        "2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub> (생성물이 맞고 균형이 맞음).",
      ],
    },

    // ── r3-1-q042 · numeric · exam · SL · Reactivity 3.1.7 · 2 marks
    "r3-1-q042": {
      // EN: <p>25.00 <span class="unit">cm3</span> of hydrochloric acid is exactly neutralized by 18.40 <span class="unit">cm3</span> of 0.120 <span class="unit">mol dm-3</span> sodium hydroxide solution. Calculate the concentration of the hydrochloric acid, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>염산 25.00 <span class=\"unit\">cm3</span>가 0.120 <span class=\"unit\">mol dm-3</span> 수산화 나트륨 용액 18.40 <span class=\"unit\">cm3</span>에 의해 정확히 중화돼요. 염산의 농도를 <span class=\"unit\">mol dm-3</span> 단위로 계산하시오.</p>",
      hints: [
        // EN: Amount of NaOH = <i>c</i> × <i>V</i>, with <i>V</i> in <span class="unit">dm3</span>.
        "NaOH의 양 = <i>c</i> × <i>V</i>. <i>V</i>는 <span class=\"unit\">dm3</span> 단위로 써요.",
        // EN: HCl and NaOH react 1 : 1. Divide the amount of HCl by 0.02500 <span class="unit">dm3</span>.
        "HCl과 NaOH는 1 : 1로 반응해요. HCl의 양을 0.02500 <span class=\"unit\">dm3</span>로 나누세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.120 × 0.01840 = 2.208 × 10<sup>−3</sup> <span class="unit">mol</span></div><div class="worked__math"><i>n</i>(HCl) = 2.208 × 10<sup>−3</sup> <span class="unit">mol</span> (1 : 1)</div><div class="worked__math"><i>c</i>(HCl) = 2.208 × 10<sup>−3</sup> / 0.02500 = <strong>0.0883 <span class="unit">mol dm-3</span></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.120 × 0.01840 = 2.208 × 10<sup>−3</sup> <span class=\"unit\">mol</span></div><div class=\"worked__math\"><i>n</i>(HCl) = 2.208 × 10<sup>−3</sup> <span class=\"unit\">mol</span> (1 : 1)</div><div class=\"worked__math\"><i>c</i>(HCl) = 2.208 × 10<sup>−3</sup> / 0.02500 = <strong>0.0883 <span class=\"unit\">mol dm-3</span></strong></div>",
    },

    // ── r3-1-q043 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q043": {
      // EN: <p>Sodium hydroxide solution is added to hydrochloric acid. What is the pH at the equivalence point at 298 K?</p>
      stem: "<p>염산에 수산화 나트륨 용액을 넣어요. 298 K에서 당량점의 pH는 얼마인가요?</p>",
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
        "당량점에는 염(NaCl)과 물만 있어요.",
      ],
      // EN: <p>At the equivalence point, the solution contains only NaCl, a salt of a strong acid and a strong base, in water. It is neutral: <strong>pH 7.00</strong> at 298 K.</p>
      solution: "<p>당량점에서 용액에는 강산과 강염기의 염인 NaCl과 물만 들어 있어요. 용액은 중성이에요: 298 K에서 <strong>pH 7.00</strong>.</p>",
      misconception: {
        // EN (option A): pH 1.00 is the pH at the start for 0.10 <span class="unit">mol dm-3</span> HCl, before any base is added.
        "0": "pH 1.00은 0.10 <span class=\"unit\">mol dm-3</span> HCl에 염기를 넣기 전, 처음의 pH예요.",
        // EN (option C): A pH above 7 at the equivalence point happens with a weak acid and a strong base (Additional HL). Here both are strong.
        "2": "당량점에서 pH가 7보다 큰 것은 약산과 강염기의 경우예요(HL 추가). 여기서는 둘 다 강해요.",
        // EN (option D): pH 13 is roughly where the curve levels off, with a large excess of 0.10 <span class="unit">mol dm-3</span> NaOH.
        "3": "pH 13은 0.10 <span class=\"unit\">mol dm-3</span> NaOH를 많이 과량으로 넣어서 곡선이 평평해지는 대략의 값이에요.",
      },
    },

    // ── r3-1-q044 · numeric · exam · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q044": {
      // EN: <p>A pH curve is recorded as potassium hydroxide solution is added to 20.00 <span class="unit">cm3</span> of 0.0750 <span class="unit">mol dm-3</span> nitric acid. At what pH does the curve start? Give your answer to 2 decimal places.</p>
      stem: "<p>20.00 <span class=\"unit\">cm3</span>의 0.0750 <span class=\"unit\">mol dm-3</span> 질산에 수산화 칼륨 용액을 넣으며 pH 곡선을 기록해요. 곡선은 어느 pH에서 시작하나요? 답은 소수점 아래 2자리까지 쓰세요.</p>",
      hints: [
        // EN: Before any base is added, the flask contains only the acid.
        "염기를 넣기 전에는 플라스크에 산만 들어 있어요.",
        // EN: Nitric acid is strong, so [H<sup>+</sup>] = 0.0750 <span class="unit">mol dm-3</span>.
        "질산은 강산이므로 [H<sup>+</sup>] = 0.0750 <span class=\"unit\">mol dm-3</span>이에요.",
      ],
      // EN: <div class="worked__math">pH = −log<sub>10</sub>(0.0750) = 1.1249… = <strong>1.12</strong></div><p>The volume of acid does not affect the starting pH, only its concentration.</p>
      solution: "<div class=\"worked__math\">pH = −log<sub>10</sub>(0.0750) = 1.1249… = <strong>1.12</strong></div><p>처음 pH에는 산의 부피가 아니라 농도만 영향을 줘요.</p>",
    },

    // ── r3-1-q045 · short · exam · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q045": {
      // EN: <p>0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added from a burette to 20.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid, until 40.00 <span class="unit">cm3</span> has been added. Describe the shape of the pH curve, giving the pH at the start, the volume and pH of the equivalence point, and the approximate pH at the end.</p>
      stem: "<p>0.100 <span class=\"unit\">mol dm-3</span> 수산화 나트륨을 뷰렛에서 0.100 <span class=\"unit\">mol dm-3</span> 염산 20.00 <span class=\"unit\">cm3</span>에 40.00 <span class=\"unit\">cm3</span>를 넣을 때까지 넣어요. pH 곡선의 모양을 서술하시오 (describe). 처음 pH, 당량점의 부피와 pH, 끝의 대략적인 pH를 포함하세요.</p>",
      hints: [
        // EN: Starting pH: −log<sub>10</sub>(0.100).
        "처음 pH: −log<sub>10</sub>(0.100).",
        // EN: At 40.00 <span class="unit">cm3</span>, 20.00 <span class="unit">cm3</span> of NaOH is in excess in a total volume of 60.00 <span class="unit">cm3</span>.
        "40.00 <span class=\"unit\">cm3</span>에서는 NaOH 20.00 <span class=\"unit\">cm3</span>가 과량이고, 전체 부피는 60.00 <span class=\"unit\">cm3</span>예요.",
      ],
      // EN: <div class="worked__math">end: excess OH<sup>−</sup> = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol in 0.06000 <span class="unit">dm3</span></div><div class="worked__math">[OH<sup>−</sup>] = 0.0333 <span class="unit">mol dm-3</span>; [H<sup>+</sup>] = 3.0 × 10<sup>−13</sup>; pH = 12.52</div>
      solution: "<div class=\"worked__math\">끝: 과량의 OH<sup>−</sup> = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol, 부피 0.06000 <span class=\"unit\">dm3</span></div><div class=\"worked__math\">[OH<sup>−</sup>] = 0.0333 <span class=\"unit\">mol dm-3</span>; [H<sup>+</sup>] = 3.0 × 10<sup>−13</sup>; pH = 12.52</div>",
      // EN: <p>The curve starts at pH 1.00 and rises slowly. Around 20.00 <span class="unit">cm3</span> it rises almost vertically, from about pH 3 to about pH 11. The equivalence point is at 20.00 <span class="unit">cm3</span> and pH 7.00. After it the curve levels off, reaching about pH 12.5 at 40.00 <span class="unit">cm3</span>.</p>
      answer: "<p>곡선은 pH 1.00에서 시작해 천천히 올라가요. 20.00 <span class=\"unit\">cm3</span> 근처에서 약 pH 3에서 약 pH 11까지 거의 수직으로 올라가요. 당량점은 20.00 <span class=\"unit\">cm3</span>, pH 7.00이에요. 그 뒤로 곡선은 평평해져서 40.00 <span class=\"unit\">cm3</span>에서 약 pH 12.5에 이르러요.</p>",
      markscheme: [
        // EN: Starts at pH 1.00 (and rises slowly at first).
        "pH 1.00에서 시작한다(처음에는 천천히 올라간다).",
        // EN: Steep / almost vertical section with the equivalence point at 20.00 cm<sup>3</sup> and pH 7.
        "가파른 / 거의 수직인 구간이 있고 당량점은 20.00 cm<sup>3</sup>, pH 7이다.",
        // EN: Levels off at a high pH, about 12.5 (accept 12–13).
        "높은 pH인 약 12.5에서 평평해진다(12–13 인정).",
      ],
    },

    // ── r3-1-q046 · multi · exam · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q046": {
      // EN: <p>Which features belong to the pH curve for a strong acid titrated with a strong base? Select all that apply.</p>
      stem: "<p>강산을 강염기로 적정할 때의 pH 곡선에 해당하는 특징은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: The equivalence point is at pH 7 (at 298 K).
        "당량점이 pH 7(298 K)이다.",
        // EN: There is a steep, almost vertical section around the equivalence point.
        "당량점 근처에 가파른, 거의 수직인 구간이 있다.",
        // EN: The starting pH depends on the concentration of the acid.
        "처음 pH는 산의 농도에 따라 달라진다.",
        // EN: There is a buffer region where the pH changes very little at the start.
        "처음에 pH가 거의 변하지 않는 완충 구간이 있다.",
        // EN: The pH at half the equivalence volume equals the p<i>K</i><sub>a</sub> of the acid.
        "당량 부피의 절반에서의 pH가 산의 p<i>K</i><sub>a</sub>와 같다.",
      ],
      hints: [
        // EN: Two of the options describe weak-acid curves.
        "보기 중 두 개는 약산 곡선을 설명해요.",
      ],
      // EN: <p>A strong acid–strong base curve starts at a pH set by the acid concentration, rises slowly, then rises steeply through pH 7 at the equivalence point and levels off. Buffer regions and p<i>K</i><sub>a</sub> readings belong to weak acid curves.</p>
      solution: "<p>강산–강염기 곡선은 산의 농도로 정해진 pH에서 시작해 천천히 올라가다가, 당량점에서 pH 7을 지나며 가파르게 올라간 뒤 평평해져요. 완충 구간과 p<i>K</i><sub>a</sub> 읽기는 약산 곡선에 해당해요.</p>",
      misconception: {
        // EN (option D): A buffer region appears when a <em>weak</em> acid is titrated (Additional HL). A strong acid curve just rises slowly at first.
        "3": "완충 구간은 <em>약</em>산을 적정할 때 나타나요(HL 추가). 강산 곡선은 처음에 천천히 올라갈 뿐이에요.",
        // EN (option E): Reading p<i>K</i><sub>a</sub> at half-equivalence applies to weak acids (Additional HL). A strong acid is fully ionized.
        "4": "당량 부피의 절반에서 p<i>K</i><sub>a</sub>를 읽는 것은 약산에 해당해요(HL 추가). 강산은 완전히 이온화해요.",
      },
    },

    // ── r3-1-q047 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q047": {
      // EN: <p>20.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>0.100 <span class=\"unit\">mol dm-3</span> 수산화 나트륨 20.00 <span class=\"unit\">cm3</span>를 0.100 <span class=\"unit\">mol dm-3</span> 염산 25.00 <span class=\"unit\">cm3</span>에 넣어요. 혼합 용액의 pH를 계산하시오. 답은 소수점 아래 2자리까지 쓰세요.</p>",
      hints: [
        // EN: Find the amounts of H<sup>+</sup> and OH<sup>−</sup>. Which is in excess, and by how much?
        "H<sup>+</sup>와 OH<sup>−</sup>의 양을 구하세요. 어느 쪽이 과량이고 얼마나 남을까요?",
        // EN: The excess is now in the <em>total</em> volume, 45.00 <span class="unit">cm3</span>.
        "이제 남은 양은 <em>전체</em> 부피 45.00 <span class=\"unit\">cm3</span> 속에 있어요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sup>+</sup>) = 0.100 × 0.02500 = 2.50 × 10<sup>−3</sup> mol; <i>n</i>(OH<sup>−</sup>) = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol</div><div class="worked__math">excess H<sup>+</sup> = 5.0 × 10<sup>−4</sup> mol in 0.04500 <span class="unit">dm3</span></div><div class="worked__math">[H<sup>+</sup>] = 5.0 × 10<sup>−4</sup> / 0.04500 = 0.0111 <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(0.0111) = 1.954… = <strong>1.95</strong></div><p>Most of the acid has been neutralized, yet the pH has risen by less than 1: this is the slow rise before the steep section.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sup>+</sup>) = 0.100 × 0.02500 = 2.50 × 10<sup>−3</sup> mol; <i>n</i>(OH<sup>−</sup>) = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">과량의 H<sup>+</sup> = 5.0 × 10<sup>−4</sup> mol, 부피 0.04500 <span class=\"unit\">dm3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 5.0 × 10<sup>−4</sup> / 0.04500 = 0.0111 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(0.0111) = 1.954… = <strong>1.95</strong></div><p>산 대부분이 중화되었는데도 pH는 1도 오르지 않았어요. 가파른 구간 앞의 완만한 상승이에요.</p>",
    },

    // ── r3-1-q048 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q048": {
      // EN: <p>30.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid at 298 K. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "<p>298 K에서 0.100 <span class=\"unit\">mol dm-3</span> 수산화 나트륨 30.00 <span class=\"unit\">cm3</span>를 0.100 <span class=\"unit\">mol dm-3</span> 염산 25.00 <span class=\"unit\">cm3</span>에 넣어요. 혼합 용액의 pH를 계산하시오. 답은 소수점 아래 2자리까지 쓰세요.</p>",
      hints: [
        // EN: This time the base is in excess.
        "이번에는 염기가 과량이에요.",
        // EN: Find [OH<sup>−</sup>] in the total volume (55.00 <span class="unit">cm3</span>), then use <i>K</i><sub>w</sub> to find [H<sup>+</sup>].
        "전체 부피(55.00 <span class=\"unit\">cm3</span>)에서 [OH<sup>−</sup>]를 구한 다음, <i>K</i><sub>w</sub>로 [H<sup>+</sup>]를 구하세요.",
      ],
      // EN: <div class="worked__math">excess OH<sup>−</sup> = 3.00 × 10<sup>−3</sup> − 2.50 × 10<sup>−3</sup> = 5.0 × 10<sup>−4</sup> mol in 0.05500 <span class="unit">dm3</span></div><div class="worked__math">[OH<sup>−</sup>] = 9.09 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 9.09 × 10<sup>−3</sup> = 1.10 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(1.10 × 10<sup>−12</sup>) = <strong>11.96</strong></div>
      solution: "<div class=\"worked__math\">과량의 OH<sup>−</sup> = 3.00 × 10<sup>−3</sup> − 2.50 × 10<sup>−3</sup> = 5.0 × 10<sup>−4</sup> mol, 부피 0.05500 <span class=\"unit\">dm3</span></div><div class=\"worked__math\">[OH<sup>−</sup>] = 9.09 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 9.09 × 10<sup>−3</sup> = 1.10 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log<sub>10</sub>(1.10 × 10<sup>−12</sup>) = <strong>11.96</strong></div>",
    },

    // ── r3-1-q049 · mcq · challenge · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q049": {
      // EN: <p>Titration 1: 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> HCl with 0.100 <span class="unit">mol dm-3</span> NaOH. Titration 2: 25.00 <span class="unit">cm3</span> of 0.0100 <span class="unit">mol dm-3</span> HCl with 0.0100 <span class="unit">mol dm-3</span> NaOH. How does the pH curve for titration 2 compare with the curve for titration 1?</p>
      stem: "<p>적정 1: 0.100 <span class=\"unit\">mol dm-3</span> HCl 25.00 <span class=\"unit\">cm3</span>에 0.100 <span class=\"unit\">mol dm-3</span> NaOH. 적정 2: 0.0100 <span class=\"unit\">mol dm-3</span> HCl 25.00 <span class=\"unit\">cm3</span>에 0.0100 <span class=\"unit\">mol dm-3</span> NaOH. 적정 2의 pH 곡선은 적정 1의 곡선과 비교하면 어떤가요?</p>",
      options: [
        // EN: It starts 1 pH unit higher, and its equivalence volume is 10 times smaller.
        "pH 1 단위 높은 곳에서 시작하고, 당량점의 부피가 10배 작다.",
        // EN: It starts at the same pH, and has its equivalence point at a lower pH.
        "같은 pH에서 시작하고, 당량점이 더 낮은 pH에 있다.",
        // EN: It starts 1 pH unit lower, has the same equivalence volume, and a longer steep section.
        "pH 1 단위 낮은 곳에서 시작하고, 당량점의 부피가 같고, 가파른 구간이 더 길다.",
        // EN: It starts 1 pH unit higher, has the same equivalence volume, and a shorter steep section.
        "pH 1 단위 높은 곳에서 시작하고, 당량점의 부피가 같고, 가파른 구간이 더 짧다.",
      ],
      hints: [
        // EN: Starting pH: −log<sub>10</sub>(0.0100) compared with −log<sub>10</sub>(0.100).
        "처음 pH: −log<sub>10</sub>(0.0100)을 −log<sub>10</sub>(0.100)과 비교하세요.",
        // EN: The final pH is also closer to 7, because the base is more dilute. What does that do to the vertical section?
        "염기가 더 묽으므로 마지막 pH도 7에 더 가까워요. 그것이 수직 구간에 어떤 영향을 줄까요?",
      ],
      // EN: <p>Titration 2 starts at pH 2.00 instead of 1.00. The equivalence volume is still 25.00 <span class="unit">cm3</span> (the ratio of concentrations is the same), and the equivalence point is still pH 7.00. After the equivalence point it levels off about 1 pH unit lower too, because the base is more dilute. So the steep section is <strong>shorter</strong> at both ends.</p>
      solution: "<p>적정 2는 pH 1.00이 아니라 pH 2.00에서 시작해요. 당량점의 부피는 여전히 25.00 <span class=\"unit\">cm3</span>이고(농도의 비가 같으므로) 당량점은 여전히 pH 7.00이에요. 염기가 더 묽으므로 당량점 뒤에 평평해지는 pH도 약 1 pH 단위 더 낮아요. 그래서 가파른 구간은 양쪽 끝에서 모두 <strong>더 짧아져요</strong>.</p>",
      misconception: {
        // EN (option A): Both acid and base were diluted tenfold, so the mole ratio is unchanged: the same 25.00 <span class="unit">cm3</span> of base is needed.
        "0": "산과 염기를 모두 10배 희석했으므로 몰비는 그대로예요. 같은 25.00 <span class=\"unit\">cm3</span>의 염기가 필요해요.",
        // EN (option B): A tenfold lower [H<sup>+</sup>] means the starting pH is 1 unit higher. The equivalence point of a strong–strong titration is pH 7 at any concentration.
        "1": "[H<sup>+</sup>]가 10배 낮으면 처음 pH는 1 단위 높아요. 강산–강염기 적정의 당량점은 어떤 농도에서도 pH 7이에요.",
        // EN (option C): Lower concentration of H<sup>+</sup> gives a <em>higher</em> pH, not lower.
        "2": "H<sup>+</sup>의 농도가 낮으면 pH는 낮아지는 것이 아니라 <em>높아져요</em>.",
      },
    },

  }
});
