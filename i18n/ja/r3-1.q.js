/* r3-1.q — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-1.q', {
  questions: {

    // ── r3-1-q001 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q001": {
      // EN: <p>Which statement defines a Brønsted–Lowry acid?</p>
      stem: "",
      options: [
        // EN: A species that accepts a pair of electrons.
        "",
        // EN: A species that produces hydroxide ions in water.
        "",
        // EN: A species that donates a proton.
        "",
        // EN: Any species that contains hydrogen.
        "",
      ],
      hints: [
        // EN: In the Brønsted–Lowry model, the particle that moves from the acid to the base is H<sup>+</sup>.
        "",
      ],
      // EN: <p>A Brønsted–Lowry acid is a <strong>proton (H<sup>+</sup>) donor</strong>. A Brønsted–Lowry base is a proton acceptor.</p>
      solution: "",
      misconception: {
        // EN (option A): An electron-pair acceptor is a <em>Lewis</em> acid (Additional HL). The Brønsted–Lowry model is about protons.
        "0": "",
        // EN (option B): Producing hydroxide ions describes an alkali, which is a base, not an acid.
        "1": "",
        // EN (option D): Methane contains hydrogen but does not donate protons. What matters is whether the species gives away H<sup>+</sup> in the reaction.
        "3": "",
      },
    },

    // ── r3-1-q002 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q002": {
      // EN: <p>Which species acts as a Brønsted–Lowry acid in the forward reaction?</p><p><span class="chem">NH3 + H2O <=> NH4+ + OH-</span></p>
      stem: "",
      options: [
        // EN: <span class="chem">H2O</span>
        "",
        // EN: <span class="chem">NH3</span>
        "",
        // EN: <span class="chem">NH4+</span>
        "",
        // EN: <span class="chem">OH-</span>
        "",
      ],
      hints: [
        // EN: Follow the proton. Which reactant has one H fewer when it appears on the right?
        "",
      ],
      // EN: <p><span class="chem">H2O</span> loses a proton and becomes <span class="chem">OH-</span>, so water is the Brønsted–Lowry <strong>acid</strong>. <span class="chem">NH3</span> accepts the proton, so it is the base.</p>
      solution: "",
      misconception: {
        // EN (option B): <span class="chem">NH3</span> gains a proton and becomes <span class="chem">NH4+</span>. Gaining a proton makes it the base.
        "1": "",
        // EN (option C): <span class="chem">NH4+</span> is a product. It is the conjugate acid, and acts as an acid only in the <em>reverse</em> reaction.
        "2": "",
        // EN (option D): <span class="chem">OH-</span> is a product, and it is a base (the conjugate base of water).
        "3": "",
      },
    },

    // ── r3-1-q003 · multi · exam · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q003": {
      // EN: <p>In which of these reactions does water act as a Brønsted–Lowry <strong>base</strong>? Select all that apply.</p>
      stem: "",
      options: [
        // EN: <span class="chem">HNO3 + H2O -> NO3- + H3O+</span>
        "",
        // EN: <span class="chem">NH3 + H2O <=> NH4+ + OH-</span>
        "",
        // EN: <span class="chem">CH3COOH + H2O <=> CH3COO- + H3O+</span>
        "",
        // EN: <span class="chem">CO3^2- + H2O <=> HCO3- + OH-</span>
        "",
        // EN: <span class="chem">HCO3- + H2O <=> CO3^2- + H3O+</span>
        "",
      ],
      hints: [
        // EN: Water acting as a base accepts a proton. What does water become when it accepts one?
        "",
      ],
      // EN: <p>When water accepts a proton it becomes <span class="chem">H3O+</span>. That happens in the reactions with <span class="chem">HNO3</span>, <span class="chem">CH3COOH</span> and <span class="chem">HCO3-</span>. When water becomes <span class="chem">OH-</span> it has donated a proton and is acting as an acid.</p>
      solution: "",
      misconception: {
        // EN (option B): Here water gives its proton to ammonia and becomes <span class="chem">OH-</span>: water is the acid.
        "1": "",
        // EN (option D): Water becomes <span class="chem">OH-</span>, so it has lost a proton. It is the acid here; the carbonate ion is the base.
        "3": "",
      },
    },

    // ── r3-1-q004 · short · exam · SL · Reactivity 3.1.1 · 2 marks
    "r3-1-q004": {
      // EN: <p>Hydrogen chloride gas and ammonia gas react to form a white solid.</p><p><span class="chem">HCl(g) + NH3(g) -> NH4Cl(s)</span></p><p>Explain why this is a Brønsted–Lowry acid–base reaction, even though no water is present.</p>
      stem: "",
      hints: [
        // EN: Compare <span class="chem">NH3</span> with the <span class="chem">NH4+</span> ion in the product. Where did the extra H<sup>+</sup> come from?
        "",
      ],
      // EN: <p><span class="chem">HCl</span> donates a proton (H<sup>+</sup>), so it is the Brønsted–Lowry acid. <span class="chem">NH3</span> accepts the proton, using the lone pair on its nitrogen atom, so it is the base. The Brønsted–Lowry model needs only proton transfer, not water.</p>
      answer: "",
      markscheme: [
        // EN: HCl donates a proton / H<sup>+</sup>, so it is the acid.
        "",
        // EN: NH<sub>3</sub> accepts the proton (on the lone pair of N), so it is the base.
        "",
      ],
    },

    // ── r3-1-q005 · mcq · foundation · SL · Reactivity 3.1.1 · 1 mark
    "r3-1-q005": {
      // EN: <p>Which species <strong>cannot</strong> act as a Brønsted–Lowry base?</p>
      stem: "",
      options: [
        // EN: <span class="chem">NH3</span>
        "",
        // EN: <span class="chem">CO3^2-</span>
        "",
        // EN: <span class="chem">CH4</span>
        "",
        // EN: <span class="chem">O^2-</span>
        "",
      ],
      hints: [
        // EN: To accept a proton, a species needs a lone pair of electrons to bond to it.
        "",
      ],
      // EN: <p>Methane has no lone pairs: all four electron pairs on carbon are bonding pairs. So it cannot accept a proton. <span class="chem">NH3</span>, <span class="chem">CO3^2-</span> and <span class="chem">O^2-</span> all have lone pairs and are bases.</p>
      solution: "",
      misconception: {
        // EN (option A): Ammonia has a lone pair on nitrogen and readily accepts a proton to form <span class="chem">NH4+</span>.
        "0": "",
        // EN (option B): The carbonate ion accepts protons, for example forming <span class="chem">HCO3-</span>. A base does not need to contain OH.
        "1": "",
        // EN (option D): The oxide ion has lone pairs and accepts a proton to form <span class="chem">OH-</span>. This is why metal oxides neutralize acids.
        "3": "",
      },
    },

    // ── r3-1-q006 · mcq · foundation · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q006": {
      // EN: <p>What is the conjugate base of the hydrogensulfate ion, <span class="chem">HSO4-</span>?</p>
      stem: "",
      options: [
        // EN: <span class="chem">H2SO4</span>
        "",
        // EN: <span class="chem">SO4-</span>
        "",
        // EN: <span class="chem">SO4^2-</span>
        "",
        // EN: <span class="chem">HSO3-</span>
        "",
      ],
      hints: [
        // EN: A conjugate base is what is left after the acid loses one H<sup>+</sup>. Change the hydrogen count <em>and</em> the charge.
        "",
      ],
      // EN: <p>Remove one H<sup>+</sup> from <span class="chem">HSO4-</span>: one H fewer, and the charge goes from 1− to 2−. The conjugate base is <strong><span class="chem">SO4^2-</span></strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): <span class="chem">H2SO4</span> has one H<sup>+</sup> <em>more</em>. It is the conjugate acid of <span class="chem">HSO4-</span>.
        "0": "",
        // EN (option B): You removed a hydrogen atom but kept the charge. Removing H<sup>+</sup> takes away a positive charge, so the ion becomes one more negative: 2−.
        "1": "",
        // EN (option D): A conjugate pair differs by one H<sup>+</sup>, not by an oxygen atom.
        "3": "",
      },
    },

    // ── r3-1-q007 · mcq · foundation · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q007": {
      // EN: <p>What is the conjugate acid of ammonia, <span class="chem">NH3</span>?</p>
      stem: "",
      options: [
        // EN: <span class="chem">NH2-</span>
        "",
        // EN: <span class="chem">NH4</span>
        "",
        // EN: <span class="chem">NH4+</span>
        "",
        // EN: <span class="chem">H3O+</span>
        "",
      ],
      hints: [
        // EN: A conjugate acid has one H<sup>+</sup> more than the base.
        "",
      ],
      // EN: <p><span class="chem">NH3 + H+ -> NH4+</span>. The conjugate acid of ammonia is the ammonium ion, <strong><span class="chem">NH4+</span></strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): <span class="chem">NH2-</span> is formed when ammonia <em>loses</em> a proton. That is its conjugate base.
        "0": "",
        // EN (option B): Adding H<sup>+</sup> adds a positive charge as well as a hydrogen. <span class="chem">NH4</span> has no charge.
        "1": "",
        // EN (option D): <span class="chem">H3O+</span> is the conjugate acid of water, not of ammonia. A conjugate pair contains the same atoms apart from one H.
        "3": "",
      },
    },

    // ── r3-1-q008 · mcq · exam · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q008": {
      // EN: <p>Which is a conjugate acid–base pair in this reaction?</p><p><span class="chem">HCO3- + OH- <=> CO3^2- + H2O</span></p>
      stem: "",
      options: [
        // EN: <span class="chem">HCO3-</span> and <span class="chem">CO3^2-</span>
        "",
        // EN: <span class="chem">HCO3-</span> and <span class="chem">OH-</span>
        "",
        // EN: <span class="chem">HCO3-</span> and <span class="chem">H2O</span>
        "",
        // EN: <span class="chem">OH-</span> and <span class="chem">CO3^2-</span>
        "",
      ],
      hints: [
        // EN: Look for two species, one on each side, that differ by exactly one H<sup>+</sup>.
        "",
      ],
      // EN: <p><span class="chem">HCO3-</span> loses H<sup>+</sup> to become <span class="chem">CO3^2-</span>: that is one pair (acid / conjugate base). The other pair is <span class="chem">H2O</span> / <span class="chem">OH-</span>.</p>
      solution: "",
      misconception: {
        // EN (option B): These are the two reactants: the acid and the base. A conjugate pair has one member on each side of the equation.
        "1": "",
        // EN (option C): These are both acids: <span class="chem">HCO3-</span> in the forward reaction and <span class="chem">H2O</span> in the reverse. A pair is one acid and one base.
        "2": "",
        // EN (option D): These are both bases. Also, they do not differ by a single proton: they contain different atoms.
        "3": "",
      },
    },

    // ── r3-1-q009 · multi · exam · SL · Reactivity 3.1.2 · 1 mark
    "r3-1-q009": {
      // EN: <p>Which of these are conjugate acid–base pairs? Select all that apply.</p>
      stem: "",
      options: [
        // EN: <span class="chem">H3O+</span> / <span class="chem">H2O</span>
        "",
        // EN: <span class="chem">H3O+</span> / <span class="chem">OH-</span>
        "",
        // EN: <span class="chem">CH3COOH</span> / <span class="chem">CH3COO-</span>
        "",
        // EN: <span class="chem">H2CO3</span> / <span class="chem">CO3^2-</span>
        "",
        // EN: <span class="chem">NH4+</span> / <span class="chem">NH3</span>
        "",
      ],
      hints: [
        // EN: Count the hydrogens and check the charges. A pair differs by exactly <em>one</em> H<sup>+</sup>.
        "",
      ],
      // EN: <p>Each correct pair differs by one H<sup>+</sup>: <span class="chem">H3O+</span>/<span class="chem">H2O</span>, <span class="chem">CH3COOH</span>/<span class="chem">CH3COO-</span> and <span class="chem">NH4+</span>/<span class="chem">NH3</span>. The other two differ by two protons.</p>
      solution: "",
      misconception: {
        // EN (option B): <span class="chem">H3O+</span> and <span class="chem">OH-</span> differ by <em>two</em> protons. Each is paired with water.
        "1": "",
        // EN (option D): <span class="chem">H2CO3</span> and <span class="chem">CO3^2-</span> differ by two protons. The conjugate base of <span class="chem">H2CO3</span> is <span class="chem">HCO3-</span>.
        "3": "",
      },
    },

    // ── r3-1-q010 · short · challenge · SL · Reactivity 3.1.2 · 2 marks
    "r3-1-q010": {
      // EN: <p>When concentrated nitric acid and concentrated sulfuric acid are mixed, this equilibrium is set up:</p><p><span class="chem">HNO3 + H2SO4 <=> H2NO3+ + HSO4-</span></p><p>Deduce the role of <span class="chem">HNO3</span> in this reaction, and identify both conjugate acid–base pairs.</p>
      stem: "",
      hints: [
        // EN: Do not decide from the name “nitric acid”. Compare <span class="chem">HNO3</span> with <span class="chem">H2NO3+</span>: has it gained or lost H<sup>+</sup>?
        "",
        // EN: Sulfuric acid is the stronger acid of the two, so it is the proton donor.
        "",
      ],
      // EN: <p>A species is an acid or a base only within a given reaction. <span class="chem">H2SO4</span> donates H<sup>+</sup> and <span class="chem">HNO3</span> accepts it.</p>
      solution: "",
      // EN: <p><span class="chem">HNO3</span> accepts a proton (it becomes <span class="chem">H2NO3+</span>), so here it acts as a Brønsted–Lowry <strong>base</strong>.</p><p>Pairs: <span class="chem">H2SO4</span> (acid) / <span class="chem">HSO4-</span> (conjugate base); <span class="chem">H2NO3+</span> (conjugate acid) / <span class="chem">HNO3</span> (base).</p>
      answer: "",
      markscheme: [
        // EN: HNO<sub>3</sub> is a (Brønsted–Lowry) base: it accepts a proton from H<sub>2</sub>SO<sub>4</sub>.
        "",
        // EN: Both pairs correct: H<sub>2</sub>SO<sub>4</sub> / HSO<sub>4</sub><sup>−</sup> and H<sub>2</sub>NO<sub>3</sub><sup>+</sup> / HNO<sub>3</sub>.
        "",
      ],
    },

    // ── r3-1-q011 · mcq · foundation · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q011": {
      // EN: <p>Which species is amphiprotic?</p>
      stem: "",
      options: [
        // EN: <span class="chem">CO3^2-</span>
        "",
        // EN: <span class="chem">NH4+</span>
        "",
        // EN: <span class="chem">Cl-</span>
        "",
        // EN: <span class="chem">HCO3-</span>
        "",
      ],
      hints: [
        // EN: An amphiprotic species must be able both to donate H<sup>+</sup> (it needs an H) and to accept H<sup>+</sup> (it needs a lone pair).
        "",
      ],
      // EN: <p><span class="chem">HCO3-</span> can donate a proton (to form <span class="chem">CO3^2-</span>) and accept a proton (to form <span class="chem">H2CO3</span>). It is <strong>amphiprotic</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): The carbonate ion can accept a proton, but it has no hydrogen to donate. It can only act as a base.
        "0": "",
        // EN (option B): <span class="chem">NH4+</span> can donate a proton, but nitrogen has no lone pair left to accept another one. It can only act as an acid.
        "1": "",
        // EN (option C): The chloride ion has no hydrogen to donate, so it cannot act as an acid.
        "2": "",
      },
    },

    // ── r3-1-q012 · short · exam · SL · Reactivity 3.1.3 · 2 marks
    "r3-1-q012": {
      // EN: <p>The dihydrogenphosphate ion, <span class="chem">H2PO4-</span>, is amphiprotic. Formulate two equations to show it acting as a Brønsted–Lowry acid with hydroxide ions and as a Brønsted–Lowry base with hydronium ions.</p>
      stem: "",
      hints: [
        // EN: As an acid it loses one H<sup>+</sup>: one H fewer and one more negative charge.
        "",
        // EN: As a base it gains one H<sup>+</sup>: one H more and one less negative charge.
        "",
      ],
      // EN: <p>As an acid: <span class="chem">H2PO4- + OH- -> HPO4^2- + H2O</span></p><p>As a base: <span class="chem">H2PO4- + H3O+ -> H3PO4 + H2O</span></p>
      answer: "",
      markscheme: [
        // EN: Acid: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + OH<sup>−</sup> → HPO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O (correct product charge).
        "",
        // EN: Base: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → H<sub>3</sub>PO<sub>4</sub> + H<sub>2</sub>O. Accept equilibrium arrows, and H<sup>+</sup> for H<sub>3</sub>O<sup>+</sup>.
        "",
      ],
    },

    // ── r3-1-q013 · multi · exam · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q013": {
      // EN: <p>Which of these species are amphiprotic? Select all that apply.</p>
      stem: "",
      options: [
        // EN: <span class="chem">H2O</span>
        "",
        // EN: <span class="chem">H2PO4-</span>
        "",
        // EN: <span class="chem">NH4+</span>
        "",
        // EN: <span class="chem">SO4^2-</span>
        "",
        // EN: glycine, <span class="chem">H2NCH2COOH</span>
        "",
      ],
      hints: [
        // EN: Check each species for a hydrogen that can be lost as H<sup>+</sup> <em>and</em> a lone pair that can accept one.
        "",
      ],
      // EN: <p>Water (<span class="chem">OH-</span> / <span class="chem">H3O+</span>), dihydrogenphosphate (<span class="chem">HPO4^2-</span> / <span class="chem">H3PO4</span>) and glycine (–COOH donates, –NH<sub>2</sub> accepts) can all donate and accept a proton.</p>
      solution: "",
      misconception: {
        // EN (option C): <span class="chem">NH4+</span> has no lone pair to accept a second proton, so it can only donate.
        "2": "",
        // EN (option D): <span class="chem">SO4^2-</span> has no hydrogen to donate, so it can only accept a proton.
        "3": "",
      },
    },

    // ── r3-1-q014 · mcq · challenge · SL · Reactivity 3.1.3 · 1 mark
    "r3-1-q014": {
      // EN: <p>The hydrogenphosphate ion, <span class="chem">HPO4^2-</span>, is amphiprotic. Which row shows the species formed when it acts as an acid and when it acts as a base?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">Acting as an acid</th><th scope="col">Acting as a base</th></tr></thead><tbody><tr><th scope="row">A</th><td><span class="chem">PO4^3-</span></td><td><span class="chem">H2PO4-</span></td></tr><tr><th scope="row">B</th><td><span class="chem">H2PO4-</span></td><td><span class="chem">PO4^3-</span></td></tr><tr><th scope="row">C</th><td><span class="chem">PO4^2-</span></td><td><span class="chem">H2PO4^2-</span></td></tr><tr><th scope="row">D</th><td><span class="chem">PO4^3-</span></td><td><span class="chem">H3PO4</span></td></tr></tbody></table></div>
      stem: "",
      options: [
        // EN: B
        "",
        // EN: C
        "",
        // EN: A
        "",
        // EN: D
        "",
      ],
      hints: [
        // EN: Change the hydrogen count by one and the charge by one, in the matching direction.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">HPO4^2- -> PO4^3- + H+</span> (acid)</div><div class="worked__math"><span class="chem">HPO4^2- + H+ -> H2PO4-</span> (base)</div><p>So row <strong>A</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): The columns are swapped. An acid <em>loses</em> H<sup>+</sup>, so it ends up with fewer hydrogens; a base gains H<sup>+</sup>.
        "0": "",
        // EN (option B): The hydrogen counts are right but the charges are not. Losing H<sup>+</sup> makes the charge one more negative; gaining H<sup>+</sup> makes it one less negative.
        "1": "",
        // EN (option D): <span class="chem">H3PO4</span> is two protons away from <span class="chem">HPO4^2-</span>. Acting as a base, it gains only one.
        "3": "",
      },
    },

    // ── r3-1-q015 · numeric · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q015": {
      // EN: <p>A solution has [H<sup>+</sup>] = 4.7 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>. Calculate its pH. Give your answer to 2 decimal places.</p>
      stem: "",
      hints: [
        // EN: pH = −log<sub>10</sub>[H<sup>+</sup>].
        "",
        // EN: The answer is between 2 and 3.
        "",
      ],
      // EN: <div class="worked__math">pH = −log<sub>10</sub>(4.7 × 10<sup>−3</sup>) = 2.3279…</div><p>pH = <strong>2.33</strong></p>
      solution: "",
    },

    // ── r3-1-q016 · numeric · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q016": {
      // EN: <p>A sample of tomato juice has a pH of 5.62. Calculate [H<sup>+</sup>] in <span class="unit">mol dm-3</span>.</p>
      stem: "",
      hints: [
        // EN: [H<sup>+</sup>] = 10<sup>−pH</sup>. Do not forget the minus sign.
        "",
        // EN: The answer is between 10<sup>−5</sup> and 10<sup>−6</sup>.
        "",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−5.62</sup> = 2.40 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><p>Accept 2.4 × 10<sup>−6</sup> <span class="unit">mol dm-3</span>.</p>
      solution: "",
    },

    // ── r3-1-q017 · mcq · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q017": {
      // EN: <p>Solution X has a pH of 3. Solution Y has a pH of 5. How does [H<sup>+</sup>] in X compare with [H<sup>+</sup>] in Y?</p>
      stem: "",
      options: [
        // EN: [H<sup>+</sup>] in X is 2 times greater.
        "",
        // EN: [H<sup>+</sup>] in X is 100 times smaller.
        "",
        // EN: [H<sup>+</sup>] in X is 100 times greater.
        "",
        // EN: [H<sup>+</sup>] in X is 5/3 times greater.
        "",
      ],
      hints: [
        // EN: Each pH unit is a tenfold change in [H<sup>+</sup>].
        "",
      ],
      // EN: <p>The pH values differ by 2, so the concentrations differ by 10<sup>2</sup> = 100. X has the lower pH, so its [H<sup>+</sup>] is <strong>100 times greater</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): pH is a logarithmic scale. A difference of 2 pH units is not a factor of 2.
        "0": "",
        // EN (option B): A <em>lower</em> pH means a <em>higher</em> [H<sup>+</sup>]. X has the lower pH.
        "1": "",
        // EN (option D): You cannot divide pH values to compare concentrations. Each pH unit is a factor of 10.
        "3": "",
      },
    },

    // ── r3-1-q018 · mcq · foundation · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q018": {
      // EN: <p>A student wants to measure the pH of a colourless solution to 2 decimal places. What should the student use?</p>
      stem: "",
      options: [
        // EN: Universal indicator paper and a colour chart.
        "",
        // EN: Red and blue litmus paper.
        "",
        // EN: A thermometer, because neutralization is exothermic.
        "",
        // EN: A calibrated pH meter.
        "",
      ],
      hints: [
        // EN: Which instrument gives a numerical reading?
        "",
      ],
      // EN: <p>A <strong>pH meter</strong>, calibrated with buffer solutions of known pH, reads pH to 1 or 2 decimal places. Universal indicator is quicker but only gives an approximate value.</p>
      solution: "",
      misconception: {
        // EN (option A): Universal indicator gives the pH only to about the nearest whole number, by comparing colours.
        "0": "",
        // EN (option B): Litmus shows only whether a solution is acidic or alkaline. It gives no pH value.
        "1": "",
        // EN (option C): A thermometer measures temperature, not pH. A temperature change does not tell you the pH of a solution.
        "2": "",
      },
    },

    // ── r3-1-q019 · mcq · exam · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q019": {
      // EN: <p>10.0 <span class="unit">cm3</span> of hydrochloric acid with pH 1.00 is diluted with water to a total volume of 1.00 <span class="unit">dm3</span>. What is the pH of the diluted solution?</p>
      stem: "",
      options: [
        // EN: 1.00
        "",
        // EN: 2.00
        "",
        // EN: 3.00
        "",
        // EN: −3.00
        "",
      ],
      hints: [
        // EN: By what factor has the volume increased?
        "",
        // EN: Each tenfold dilution of a strong acid raises the pH by 1.
        "",
      ],
      // EN: <p>The volume increases from 10.0 <span class="unit">cm3</span> to 1000 <span class="unit">cm3</span>: a factor of 100. [H<sup>+</sup>] falls from 0.100 to 1.00 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>, so the pH rises by 2, to <strong>3.00</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): Dilution lowers [H<sup>+</sup>], so the pH must change. Strength (full ionization) does not change, but concentration does.
        "0": "",
        // EN (option B): That is a tenfold dilution. 10.0 <span class="unit">cm3</span> to 1000 <span class="unit">cm3</span> is a hundredfold dilution.
        "1": "",
        // EN (option D): A pH below zero would need [H<sup>+</sup>] greater than 1 <span class="unit">mol dm-3</span>. Diluting makes [H<sup>+</sup>] smaller, so the pH goes up.
        "3": "",
      },
    },

    // ── r3-1-q020 · numeric · exam · SL · Reactivity 3.1.4 · 1 mark
    "r3-1-q020": {
      // EN: <p>A solution of hydrochloric acid has a pH of 1.35. Calculate the concentration of the hydrochloric acid, in <span class="unit">mol dm-3</span>.</p>
      stem: "",
      hints: [
        // EN: HCl is a strong acid, so its concentration equals [H<sup>+</sup>].
        "",
        // EN: [H<sup>+</sup>] = 10<sup>−1.35</sup>.
        "",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−1.35</sup> = 0.0447 <span class="unit">mol dm-3</span></div><p>HCl is fully ionized, so <i>c</i>(HCl) = <strong>0.045 <span class="unit">mol dm-3</span></strong> (0.0447).</p>
      solution: "",
    },

    // ── r3-1-q021 · numeric · challenge · SL · Reactivity 3.1.4 · 2 marks
    "r3-1-q021": {
      // EN: <p>Equal volumes of two solutions of nitric acid are mixed. One has a pH of 2.00 and the other a pH of 4.00. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "",
      hints: [
        // EN: You cannot average pH values. Convert each pH to [H<sup>+</sup>] first.
        "",
        // EN: Mixing equal volumes halves each concentration. Add the two halved concentrations, then take −log<sub>10</sub>.
        "",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 1.0 × 10<sup>−2</sup> and 1.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">after mixing: [H<sup>+</sup>] = (0.0100 + 0.000100) / 2 = 0.00505 <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(0.00505) = 2.2967… = <strong>2.30</strong></div><p>The average of the two pH values, 3.00, is wrong: the more acidic solution dominates because pH is a log scale.</p>
      solution: "",
    },

    // ── r3-1-q022 · mcq · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q022": {
      // EN: <p>A solution at 298 K has [H<sup>+</sup>] = 1.0 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>. What is [OH<sup>−</sup>]?</p>
      stem: "",
      options: [
        // EN: 1.0 × 10<sup>−3</sup> <span class="unit">mol dm-3</span>
        "",
        // EN: 1.0 × 10<sup>−17</sup> <span class="unit">mol dm-3</span>
        "",
        // EN: 1.0 × 10<sup>11</sup> <span class="unit">mol dm-3</span>
        "",
        // EN: 1.0 × 10<sup>−11</sup> <span class="unit">mol dm-3</span>
        "",
      ],
      hints: [
        // EN: <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> at 298 K.
        "",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 1.0 × 10<sup>−3</sup> = <strong>1.0 × 10<sup>−11</sup> <span class="unit">mol dm-3</span></strong></div>
      solution: "",
      misconception: {
        // EN (option A): [H<sup>+</sup>] and [OH<sup>−</sup>] are equal only in a neutral solution. This solution is acidic.
        "0": "",
        // EN (option B): You multiplied <i>K</i><sub>w</sub> by [H<sup>+</sup>]. Rearrange <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] and divide.
        "1": "",
        // EN (option C): You divided the wrong way round. A concentration of 10<sup>11</sup> <span class="unit">mol dm-3</span> is impossible.
        "2": "",
      },
    },

    // ── r3-1-q023 · numeric · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q023": {
      // EN: <p>Calculate the pH of 0.020 <span class="unit">mol dm-3</span> sodium hydroxide solution at 298 K. Give your answer to 2 decimal places.</p>
      stem: "",
      hints: [
        // EN: NaOH is a strong base: [OH<sup>−</sup>] = 0.020 <span class="unit">mol dm-3</span>.
        "",
        // EN: [H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020. Then pH = −log<sub>10</sub>[H<sup>+</sup>].
        "",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.020 = 5.0 × 10<sup>−13</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(5.0 × 10<sup>−13</sup>) = 12.30</div><p>pH = <strong>12.30</strong></p>
      solution: "",
    },

    // ── r3-1-q024 · order · foundation · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q024": {
      // EN: <p>Put these steps in order to calculate the pH of a solution of a strong base, such as potassium hydroxide, of known concentration.</p>
      stem: "",
      options: [
        // EN: Write [OH<sup>−</sup>] equal to the concentration of the base.
        "",
        // EN: Divide <i>K</i><sub>w</sub> (1.00 × 10<sup>−14</sup>) by [OH<sup>−</sup>] to find [H<sup>+</sup>].
        "",
        // EN: Calculate pH = −log<sub>10</sub>[H<sup>+</sup>].
        "",
        // EN: Round to 2 decimal places and check that the pH is above 7.
        "",
      ],
      hints: [
        // EN: You need [H<sup>+</sup>] before you can use the pH equation.
        "",
      ],
      // EN: <p>A strong base gives [OH<sup>−</sup>] directly. <i>K</i><sub>w</sub> converts it to [H<sup>+</sup>], and then pH = −log<sub>10</sub>[H<sup>+</sup>]. An alkaline solution must have pH above 7 at 298 K.</p>
      solution: "",
    },

    // ── r3-1-q025 · numeric · exam · SL · Reactivity 3.1.5 · 2 marks
    "r3-1-q025": {
      // EN: <p>Calculate the pH of 0.0035 <span class="unit">mol dm-3</span> lithium hydroxide solution at 298 K. Give your answer to 2 decimal places.</p>
      stem: "",
      hints: [
        // EN: LiOH is a group 1 hydroxide, so it is a strong base.
        "",
        // EN: Find [H<sup>+</sup>] from <i>K</i><sub>w</sub>, then the pH.
        "",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = 0.0035 <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0035 = 2.86 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(2.86 × 10<sup>−12</sup>) = 11.544… = <strong>11.54</strong></div>
      solution: "",
    },

    // ── r3-1-q026 · mcq · exam · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q026": {
      // EN: <p>A few drops of concentrated sodium hydroxide solution are added to pure water at 298 K. What happens to [H<sup>+</sup>] and to <i>K</i><sub>w</sub>?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">[H<sup>+</sup>]</th><th scope="col"><i>K</i><sub>w</sub></th></tr></thead><tbody><tr><th scope="row">A</th><td>decreases</td><td>stays the same</td></tr><tr><th scope="row">B</th><td>stays the same</td><td>increases</td></tr><tr><th scope="row">C</th><td>decreases</td><td>decreases</td></tr><tr><th scope="row">D</th><td>falls to zero</td><td>stays the same</td></tr></tbody></table></div>
      stem: "",
      options: [
        // EN: B
        "",
        // EN: C
        "",
        // EN: A
        "",
        // EN: D
        "",
      ],
      hints: [
        // EN: <i>K</i><sub>w</sub> is a constant at a given temperature. If [OH<sup>−</sup>] goes up, what must happen to [H<sup>+</sup>]?
        "",
      ],
      // EN: <p>[OH<sup>−</sup>] increases. Because <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] is constant at 298 K, [H<sup>+</sup>] must decrease. <i>K</i><sub>w</sub> itself does not change: row <strong>A</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): Adding OH<sup>−</sup> cannot leave [H<sup>+</sup>] unchanged, because the product [H<sup>+</sup>][OH<sup>−</sup>] must stay equal to <i>K</i><sub>w</sub>.
        "0": "",
        // EN (option B): <i>K</i><sub>w</sub> depends only on temperature. At 298 K it stays 1.00 × 10<sup>−14</sup>.
        "1": "",
        // EN (option D): Every aqueous solution contains some H<sup>+</sup>. [H<sup>+</sup>] becomes very small, but never zero.
        "3": "",
      },
    },

    // ── r3-1-q027 · multi · exam · SL · Reactivity 3.1.5 · 1 mark
    "r3-1-q027": {
      // EN: <p>Which statements about pure water at 298 K are correct? Select all that apply.</p>
      stem: "",
      options: [
        // EN: [H<sup>+</sup>] = [OH<sup>−</sup>]
        "",
        // EN: [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class="unit">mol dm-3</span>
        "",
        // EN: It contains no ions.
        "",
        // EN: <i>K</i><sub>w</sub> = [H<sup>+</sup>] + [OH<sup>−</sup>]
        "",
        // EN: Its pH is 7.00.
        "",
      ],
      hints: [
        // EN: Water ionizes to give equal amounts of H<sup>+</sup> and OH<sup>−</sup>. Use <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup>.
        "",
      ],
      // EN: <p>In pure water [H<sup>+</sup>] = [OH<sup>−</sup>], so [H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup> and [H<sup>+</sup>] = 1.00 × 10<sup>−7</sup> <span class="unit">mol dm-3</span>. pH = 7.00. <i>K</i><sub>w</sub> is a product, and water does contain a few ions.</p>
      solution: "",
      misconception: {
        // EN (option C): Water ionizes slightly (<span class="chem">H2O <=> H+ + OH-</span>), so pure water contains a small concentration of ions.
        "2": "",
        // EN (option D): <i>K</i><sub>w</sub> is the <em>product</em> of the two concentrations, not their sum.
        "3": "",
      },
    },

    // ── r3-1-q028 · numeric · challenge · SL · Reactivity 3.1.5 · 2 marks
    "r3-1-q028": {
      // EN: <p>In a solution at 298 K, [OH<sup>−</sup>] is exactly 1000 times greater than [H<sup>+</sup>]. Calculate the pH of the solution.</p>
      stem: "",
      hints: [
        // EN: Write [OH<sup>−</sup>] = 1000[H<sup>+</sup>] and substitute into <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>].
        "",
        // EN: You get 1000[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−14</sup>. Solve for [H<sup>+</sup>].
        "",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] × 1000[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup></div><div class="worked__math">[H<sup>+</sup>]<sup>2</sup> = 1.00 × 10<sup>−17</sup>, so [H<sup>+</sup>] = 3.16 × 10<sup>−9</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(3.16 × 10<sup>−9</sup>) = <strong>8.50</strong></div><p>Check: pH is above 7, as it must be when [OH<sup>−</sup>] &gt; [H<sup>+</sup>].</p>
      solution: "",
    },

    // ── r3-1-q029 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q029": {
      // EN: <p>Which of these is a weak acid?</p>
      stem: "",
      options: [
        // EN: <span class="chem">HNO3</span>
        "",
        // EN: <span class="chem">HBr</span>
        "",
        // EN: <span class="chem">H2SO4</span>
        "",
        // EN: <span class="chem">CH3COOH</span>
        "",
      ],
      hints: [
        // EN: The strong acids to know are HCl, HBr, HI, <span class="chem">HNO3</span> and <span class="chem">H2SO4</span>.
        "",
      ],
      // EN: <p>Ethanoic acid, <span class="chem">CH3COOH</span>, is a weak acid: only a small fraction of its molecules ionize in water. The others are strong acids.</p>
      solution: "",
      misconception: {
        // EN (option A): Nitric acid is one of the strong acids: it is completely ionized in water.
        "0": "",
        // EN (option B): Hydrobromic acid is a strong acid, like HCl and HI.
        "1": "",
        // EN (option C): Sulfuric acid is a strong acid: its first proton is completely ionized.
        "2": "",
      },
    },

    // ── r3-1-q030 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q030": {
      // EN: <p>What does it mean to say that hydrochloric acid is a <strong>strong</strong> acid?</p>
      stem: "",
      options: [
        // EN: It is completely ionized in aqueous solution.
        "",
        // EN: It has a high concentration.
        "",
        // EN: It always has a pH below 1.
        "",
        // EN: It reacts with metals.
        "",
      ],
      hints: [
        // EN: Strength describes the extent of ionization.
        "",
      ],
      // EN: <p>A strong acid is <strong>completely ionized</strong> in aqueous solution: <span class="chem">HCl + H2O -> H3O+ + Cl-</span> goes to completion.</p>
      solution: "",
      misconception: {
        // EN (option B): Concentration is how much acid is dissolved per dm<sup>3</sup>. Strength is about the extent of ionization. A strong acid can be very dilute.
        "1": "",
        // EN (option C): The pH depends on concentration too: 0.0010 <span class="unit">mol dm-3</span> HCl is a strong acid with pH 3.00.
        "2": "",
        // EN (option D): Weak acids react with reactive metals too, only more slowly at the same concentration.
        "3": "",
      },
    },

    // ── r3-1-q031 · mcq · foundation · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q031": {
      // EN: <p>Which base is a strong base?</p>
      stem: "",
      options: [
        // EN: <span class="chem">NH3</span>
        "",
        // EN: <span class="chem">KOH</span>
        "",
        // EN: <span class="chem">CH3NH2</span>
        "",
        // EN: <span class="chem">H2O</span>
        "",
      ],
      hints: [
        // EN: The strong bases you need to know are the group 1 hydroxides.
        "",
      ],
      // EN: <p>Potassium hydroxide is a group 1 hydroxide. It is completely dissociated into <span class="chem">K+</span> and <span class="chem">OH-</span> in water, so it is a <strong>strong base</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): Ammonia reacts with water only partly (<span class="chem">NH3 + H2O <=> NH4+ + OH-</span>). It is a weak base.
        "0": "",
        // EN (option C): Methylamine, like ammonia, accepts protons from water only partly. It is a weak base.
        "2": "",
        // EN (option D): Water can act as a base, but only very weakly.
        "3": "",
      },
    },

    // ── r3-1-q032 · mcq · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q032": {
      // EN: <p>Separate 50.0 <span class="unit">cm3</span> samples of 0.10 <span class="unit">mol dm-3</span> hydrochloric acid and 0.10 <span class="unit">mol dm-3</span> ethanoic acid each react with an excess of magnesium ribbon. Which is the <strong>same</strong> for both acids?</p>
      stem: "",
      options: [
        // EN: The total volume of hydrogen produced.
        "",
        // EN: The initial rate of reaction.
        "",
        // EN: The pH before the magnesium is added.
        "",
        // EN: The electrical conductivity of the acid.
        "",
      ],
      hints: [
        // EN: The two samples contain the same amount (in mol) of acid. What happens to the weak acid equilibrium as H<sup>+</sup> is used up?
        "",
      ],
      // EN: <p>Both samples contain 0.0050 mol of acid. As magnesium removes H<sup>+</sup>, the ethanoic acid equilibrium shifts to the right and more molecules ionize, until all the acid has reacted. So the <strong>total volume of hydrogen is the same</strong>; it is just produced more slowly by the weak acid.</p>
      solution: "",
      misconception: {
        // EN (option B): The rate depends on [H<sup>+</sup>], which is much higher in the strong acid. HCl reacts faster.
        "1": "",
        // EN (option C): At the same concentration the strong acid has the higher [H<sup>+</sup>], so the lower pH.
        "2": "",
        // EN (option D): The strong acid has many more ions in solution, so it conducts better.
        "3": "",
      },
    },

    // ── r3-1-q033 · short · exam · SL · Reactivity 3.1.6 · 3 marks
    "r3-1-q033": {
      // EN: <p>You are given two unlabelled bottles. One contains 0.10 <span class="unit">mol dm-3</span> hydrochloric acid and the other 0.10 <span class="unit">mol dm-3</span> ethanoic acid. Describe <strong>two</strong> tests that would tell them apart. For each, state the result for hydrochloric acid and give the reason.</p>
      stem: "",
      hints: [
        // EN: Which properties depend on [H<sup>+</sup>] or on the number of ions in solution?
        "",
        // EN: Do not use total volume of gas or the volume of alkali needed: those are the same for both.
        "",
      ],
      // EN: <p>Test 1: measure the pH with a pH meter (or universal indicator). Hydrochloric acid has the lower pH.</p><p>Test 2: measure the electrical conductivity, or add a piece of magnesium (or calcium carbonate) and compare the rate of bubbling. Hydrochloric acid has the higher conductivity and reacts faster.</p><p>Reason: HCl is a strong acid and is completely ionized, so at the same concentration it has a higher [H<sup>+</sup>] (and more ions) than ethanoic acid, which is only partly ionized.</p>
      answer: "",
      markscheme: [
        // EN: One valid test with the correct result for HCl: lower pH (pH meter or universal indicator).
        "",
        // EN: A second valid test with the correct result for HCl: higher conductivity, or faster rate of gas production with Mg / CaCO<sub>3</sub>.
        "",
        // EN: Reason: HCl is completely ionized / a strong acid, so it has a higher [H<sup>+</sup>] (or more ions) at the same concentration.
        "",
      ],
    },

    // ── r3-1-q034 · order · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q034": {
      // EN: <p>Put these solutions in order of <strong>increasing</strong> pH (lowest pH first). All are at 298 K, and all except water have concentration 0.10 <span class="unit">mol dm-3</span>.</p>
      stem: "",
      options: [
        // EN: hydrochloric acid, <span class="chem">HCl</span>
        "",
        // EN: ethanoic acid, <span class="chem">CH3COOH</span>
        "",
        // EN: pure water
        "",
        // EN: ammonia, <span class="chem">NH3</span>
        "",
        // EN: sodium hydroxide, <span class="chem">NaOH</span>
        "",
      ],
      hints: [
        // EN: Strong acid lowest, strong base highest.
        "",
        // EN: A weak acid has a higher pH than a strong acid of the same concentration, but it is still below 7. A weak base is above 7 but below a strong base.
        "",
      ],
      // EN: <p>HCl (fully ionized, pH 1.00) &lt; <span class="chem">CH3COOH</span> (partly ionized, pH about 3) &lt; water (7.00) &lt; <span class="chem">NH3</span> (weak base, pH about 11) &lt; NaOH (strong base, pH 13.00).</p>
      solution: "",
    },

    // ── r3-1-q035 · mcq · exam · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q035": {
      // EN: <p>Which statement about acid strength and concentration is correct?</p>
      stem: "",
      options: [
        // EN: A strong acid always has a lower pH than a weak acid.
        "",
        // EN: Diluting a weak acid turns it into a strong acid.
        "",
        // EN: A concentrated acid is always a strong acid.
        "",
        // EN: A dilute solution of a strong acid can have a higher pH than a concentrated solution of a weak acid.
        "",
      ],
      hints: [
        // EN: Strength and concentration are separate ideas. pH depends on [H<sup>+</sup>], which depends on both.
        "",
      ],
      // EN: <p>For example, 0.0010 <span class="unit">mol dm-3</span> HCl has pH 3.00, while 1.0 <span class="unit">mol dm-3</span> ethanoic acid has a pH of about 2.4. A dilute strong acid can have the <strong>higher pH</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): The pH depends on both strength and concentration. A very dilute strong acid has only a small [H<sup>+</sup>].
        "0": "",
        // EN (option B): Strength is a property of the acid (its extent of ionization). Dilution changes the concentration, not whether the acid is strong or weak.
        "1": "",
        // EN (option C): Glacial ethanoic acid is very concentrated, but ethanoic acid is still a weak acid.
        "2": "",
      },
    },

    // ── r3-1-q036 · mcq · challenge · SL · Reactivity 3.1.6 · 1 mark
    "r3-1-q036": {
      // EN: <p>In aqueous ethanoic acid the equilibrium below lies well to the left.</p><p><span class="chem">CH3COOH + H2O <=> CH3COO- + H3O+</span></p><p>Which statement explains this?</p>
      stem: "",
      options: [
        // EN: <span class="chem">H2O</span> is a stronger base than <span class="chem">CH3COO-</span>.
        "",
        // EN: <span class="chem">CH3COOH</span> is a stronger acid than <span class="chem">H3O+</span>.
        "",
        // EN: <span class="chem">H3O+</span> is a stronger acid than <span class="chem">CH3COOH</span>.
        "",
        // EN: There is more water than ethanoic acid in the solution.
        "",
      ],
      hints: [
        // EN: Two acids compete to donate a proton: <span class="chem">CH3COOH</span> on the left and <span class="chem">H3O+</span> on the right. The equilibrium lies on the side of the <em>weaker</em> acid.
        "",
      ],
      // EN: <p>An acid–base equilibrium lies on the side of the weaker acid and weaker base. It lies to the left, so <span class="chem">CH3COOH</span> is the weaker acid: <strong><span class="chem">H3O+</span> is the stronger acid</strong> (and <span class="chem">CH3COO-</span> is a stronger base than <span class="chem">H2O</span>).</p>
      solution: "",
      misconception: {
        // EN (option A): If water were the stronger base, it would win the proton and the equilibrium would lie to the right. In fact <span class="chem">CH3COO-</span> is the stronger base.
        "0": "",
        // EN (option B): If ethanoic acid were the stronger acid, it would give its proton away and the equilibrium would lie to the right.
        "1": "",
        // EN (option D): A large amount of water would push the equilibrium to the right, not the left. The position is set by the relative strengths of the acids and bases.
        "3": "",
      },
    },

    // ── r3-1-q037 · mcq · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q037": {
      // EN: <p>What are the products when hydrochloric acid reacts with calcium carbonate?</p>
      stem: "",
      options: [
        // EN: <span class="chem">CaCl2</span> and <span class="chem">H2</span>
        "",
        // EN: <span class="chem">CaCl2</span>, <span class="chem">H2O</span> and <span class="chem">CO2</span>
        "",
        // EN: <span class="chem">CaCl</span>, <span class="chem">H2O</span> and <span class="chem">CO2</span>
        "",
        // EN: <span class="chem">Ca(OH)2</span> and <span class="chem">CO2</span>
        "",
      ],
      hints: [
        // EN: acid + carbonate → salt + water + carbon dioxide.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">CaCO3 + 2HCl -> CaCl2 + H2O + CO2</span></div><p>The products are calcium chloride, water and carbon dioxide.</p>
      solution: "",
      misconception: {
        // EN (option A): Hydrogen comes from an acid and a reactive <em>metal</em>. A carbonate gives carbon dioxide and water.
        "0": "",
        // EN (option C): The calcium ion is <span class="chem">Ca^2+</span>, so it needs two chloride ions: <span class="chem">CaCl2</span>.
        "2": "",
        // EN (option D): An acid with a carbonate makes a salt of the acid. Hydrochloric acid makes chlorides, not hydroxides.
        "3": "",
      },
    },

    // ── r3-1-q038 · mcq · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q038": {
      // EN: <p>What is the ionic equation for the neutralization of any strong acid by any strong base in aqueous solution?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Na+(aq) + Cl-(aq) -> NaCl(s)</span>
        "",
        // EN: <span class="chem">H2(g) + O2(g) -> H2O(l)</span>
        "",
        // EN: <span class="chem">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span>
        "",
        // EN: <span class="chem">H+(aq) + OH-(aq) -> H2O(l)</span>
        "",
      ],
      hints: [
        // EN: Remove the spectator ions: the metal ion and the anion of the acid.
        "",
      ],
      // EN: <p>With the spectator ions removed, every strong acid–strong base neutralization is <span class="chem">H+(aq) + OH-(aq) -> H2O(l)</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): <span class="chem">Na+</span> and <span class="chem">Cl-</span> are spectator ions. They stay in solution and are left out of the ionic equation.
        "0": "",
        // EN (option B): Water is not formed from the elements in neutralization. It comes from H<sup>+</sup> and OH<sup>−</sup> ions.
        "1": "",
        // EN (option C): This is a full equation for one particular acid and base, not the ionic equation that applies to all of them.
        "2": "",
      },
    },

    // ── r3-1-q039 · multi · foundation · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q039": {
      // EN: <p>Which of these react with dilute hydrochloric acid to give a salt and water <strong>only</strong>? Select all that apply.</p>
      stem: "",
      options: [
        // EN: copper(II) oxide, <span class="chem">CuO</span>
        "",
        // EN: potassium hydroxide, <span class="chem">KOH</span>
        "",
        // EN: sodium carbonate, <span class="chem">Na2CO3</span>
        "",
        // EN: magnesium, <span class="chem">Mg</span>
        "",
        // EN: sodium hydrogencarbonate, <span class="chem">NaHCO3</span>
        "",
      ],
      hints: [
        // EN: Metal oxides and hydroxides give salt + water. What else forms with carbonates and hydrogencarbonates?
        "",
      ],
      // EN: <p>Metal oxides and metal hydroxides give a salt and water only: <span class="chem">CuO + 2HCl -> CuCl2 + H2O</span>, <span class="chem">KOH + HCl -> KCl + H2O</span>. Carbonates and hydrogencarbonates also give <span class="chem">CO2</span>; magnesium gives <span class="chem">H2</span>.</p>
      solution: "",
      misconception: {
        // EN (option C): A carbonate also gives carbon dioxide.
        "2": "",
        // EN (option D): A metal gives a salt and hydrogen, not water. That is a redox reaction.
        "3": "",
        // EN (option E): A hydrogencarbonate also gives carbon dioxide.
        "4": "",
      },
    },

    // ── r3-1-q040 · mcq · exam · SL · Reactivity 3.1.7 · 1 mark
    "r3-1-q040": {
      // EN: <p>Which is the correctly balanced equation for the reaction of sulfuric acid with potassium hydroxide?</p>
      stem: "",
      options: [
        // EN: <span class="chem">H2SO4 + KOH -> KSO4 + H2O</span>
        "",
        // EN: <span class="chem">H2SO4 + 2KOH -> K2SO4 + H2O</span>
        "",
        // EN: <span class="chem">H2SO4 + 2KOH -> K2SO4 + H2 + O2</span>
        "",
        // EN: <span class="chem">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>
        "",
      ],
      hints: [
        // EN: Write the salt formula from the charges first: <span class="chem">K+</span> and <span class="chem">SO4^2-</span>.
        "",
      ],
      // EN: <p><span class="chem">K2SO4</span> needs two <span class="chem">KOH</span>. Two H<sup>+</sup> from the acid and two OH<sup>−</sup> from the base form two <span class="chem">H2O</span>: <span class="chem">H2SO4 + 2KOH -> K2SO4 + 2H2O</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): The sulfate ion is <span class="chem">SO4^2-</span> and the potassium ion is <span class="chem">K+</span>, so potassium sulfate is <span class="chem">K2SO4</span>.
        "0": "",
        // EN (option B): Count the hydrogens: 4 H on the left (2 from the acid, 2 from the hydroxide) need 2 <span class="chem">H2O</span> on the right.
        "1": "",
        // EN (option C): Neutralization forms water, not hydrogen and oxygen gases.
        "2": "",
      },
    },

    // ── r3-1-q041 · short · exam · SL · Reactivity 3.1.7 · 2 marks
    "r3-1-q041": {
      // EN: <p>Formulate balanced equations for the reactions of:</p><ol type="a"><li>nitric acid with magnesium oxide</li><li>sulfuric acid with sodium hydrogencarbonate.</li></ol>
      stem: "",
      hints: [
        // EN: Magnesium forms <span class="chem">Mg^2+</span>, so its nitrate needs two <span class="chem">NO3-</span>.
        "",
        // EN: Sodium sulfate is <span class="chem">Na2SO4</span>, so you need two <span class="chem">NaHCO3</span>. Each one gives one <span class="chem">H2O</span> and one <span class="chem">CO2</span>.
        "",
      ],
      // EN: <p>a) <span class="chem">MgO + 2HNO3 -> Mg(NO3)2 + H2O</span></p><p>b) <span class="chem">2NaHCO3 + H2SO4 -> Na2SO4 + 2H2O + 2CO2</span></p>
      answer: "",
      markscheme: [
        // EN: MgO + 2HNO<sub>3</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O (correct salt formula and balanced).
        "",
        // EN: 2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub> (correct products and balanced).
        "",
      ],
    },

    // ── r3-1-q042 · numeric · exam · SL · Reactivity 3.1.7 · 2 marks
    "r3-1-q042": {
      // EN: <p>25.00 <span class="unit">cm3</span> of hydrochloric acid is exactly neutralized by 18.40 <span class="unit">cm3</span> of 0.120 <span class="unit">mol dm-3</span> sodium hydroxide solution. Calculate the concentration of the hydrochloric acid, in <span class="unit">mol dm-3</span>.</p>
      stem: "",
      hints: [
        // EN: Amount of NaOH = <i>c</i> × <i>V</i>, with <i>V</i> in <span class="unit">dm3</span>.
        "",
        // EN: HCl and NaOH react 1 : 1. Divide the amount of HCl by 0.02500 <span class="unit">dm3</span>.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.120 × 0.01840 = 2.208 × 10<sup>−3</sup> <span class="unit">mol</span></div><div class="worked__math"><i>n</i>(HCl) = 2.208 × 10<sup>−3</sup> <span class="unit">mol</span> (1 : 1)</div><div class="worked__math"><i>c</i>(HCl) = 2.208 × 10<sup>−3</sup> / 0.02500 = <strong>0.0883 <span class="unit">mol dm-3</span></strong></div>
      solution: "",
    },

    // ── r3-1-q043 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q043": {
      // EN: <p>Sodium hydroxide solution is added to hydrochloric acid. What is the pH at the equivalence point at 298 K?</p>
      stem: "",
      options: [
        // EN: 1.00
        "",
        // EN: 7.00
        "",
        // EN: 9.00
        "",
        // EN: 13.00
        "",
      ],
      hints: [
        // EN: At the equivalence point only the salt (NaCl) and water are present.
        "",
      ],
      // EN: <p>At the equivalence point, the solution contains only NaCl, a salt of a strong acid and a strong base, in water. It is neutral: <strong>pH 7.00</strong> at 298 K.</p>
      solution: "",
      misconception: {
        // EN (option A): pH 1.00 is the pH at the start for 0.10 <span class="unit">mol dm-3</span> HCl, before any base is added.
        "0": "",
        // EN (option C): A pH above 7 at the equivalence point happens with a weak acid and a strong base (Additional HL). Here both are strong.
        "2": "",
        // EN (option D): pH 13 is roughly where the curve levels off, with a large excess of 0.10 <span class="unit">mol dm-3</span> NaOH.
        "3": "",
      },
    },

    // ── r3-1-q044 · numeric · exam · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q044": {
      // EN: <p>A pH curve is recorded as potassium hydroxide solution is added to 20.00 <span class="unit">cm3</span> of 0.0750 <span class="unit">mol dm-3</span> nitric acid. At what pH does the curve start? Give your answer to 2 decimal places.</p>
      stem: "",
      hints: [
        // EN: Before any base is added, the flask contains only the acid.
        "",
        // EN: Nitric acid is strong, so [H<sup>+</sup>] = 0.0750 <span class="unit">mol dm-3</span>.
        "",
      ],
      // EN: <div class="worked__math">pH = −log<sub>10</sub>(0.0750) = 1.1249… = <strong>1.12</strong></div><p>The volume of acid does not affect the starting pH, only its concentration.</p>
      solution: "",
    },

    // ── r3-1-q045 · short · exam · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q045": {
      // EN: <p>0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added from a burette to 20.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid, until 40.00 <span class="unit">cm3</span> has been added. Describe the shape of the pH curve, giving the pH at the start, the volume and pH of the equivalence point, and the approximate pH at the end.</p>
      stem: "",
      hints: [
        // EN: Starting pH: −log<sub>10</sub>(0.100).
        "",
        // EN: At 40.00 <span class="unit">cm3</span>, 20.00 <span class="unit">cm3</span> of NaOH is in excess in a total volume of 60.00 <span class="unit">cm3</span>.
        "",
      ],
      // EN: <div class="worked__math">end: excess OH<sup>−</sup> = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol in 0.06000 <span class="unit">dm3</span></div><div class="worked__math">[OH<sup>−</sup>] = 0.0333 <span class="unit">mol dm-3</span>; [H<sup>+</sup>] = 3.0 × 10<sup>−13</sup>; pH = 12.52</div>
      solution: "",
      // EN: <p>The curve starts at pH 1.00 and rises slowly. Around 20.00 <span class="unit">cm3</span> it rises almost vertically, from about pH 3 to about pH 11. The equivalence point is at 20.00 <span class="unit">cm3</span> and pH 7.00. After it the curve levels off, reaching about pH 12.5 at 40.00 <span class="unit">cm3</span>.</p>
      answer: "",
      markscheme: [
        // EN: Starts at pH 1.00 (and rises slowly at first).
        "",
        // EN: Steep / almost vertical section with the equivalence point at 20.00 cm<sup>3</sup> and pH 7.
        "",
        // EN: Levels off at a high pH, about 12.5 (accept 12–13).
        "",
      ],
    },

    // ── r3-1-q046 · multi · exam · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q046": {
      // EN: <p>Which features belong to the pH curve for a strong acid titrated with a strong base? Select all that apply.</p>
      stem: "",
      options: [
        // EN: The equivalence point is at pH 7 (at 298 K).
        "",
        // EN: There is a steep, almost vertical section around the equivalence point.
        "",
        // EN: The starting pH depends on the concentration of the acid.
        "",
        // EN: There is a buffer region where the pH changes very little at the start.
        "",
        // EN: The pH at half the equivalence volume equals the p<i>K</i><sub>a</sub> of the acid.
        "",
      ],
      hints: [
        // EN: Two of the options describe weak-acid curves.
        "",
      ],
      // EN: <p>A strong acid–strong base curve starts at a pH set by the acid concentration, rises slowly, then rises steeply through pH 7 at the equivalence point and levels off. Buffer regions and p<i>K</i><sub>a</sub> readings belong to weak acid curves.</p>
      solution: "",
      misconception: {
        // EN (option D): A buffer region appears when a <em>weak</em> acid is titrated (Additional HL). A strong acid curve just rises slowly at first.
        "3": "",
        // EN (option E): Reading p<i>K</i><sub>a</sub> at half-equivalence applies to weak acids (Additional HL). A strong acid is fully ionized.
        "4": "",
      },
    },

    // ── r3-1-q047 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q047": {
      // EN: <p>20.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "",
      hints: [
        // EN: Find the amounts of H<sup>+</sup> and OH<sup>−</sup>. Which is in excess, and by how much?
        "",
        // EN: The excess is now in the <em>total</em> volume, 45.00 <span class="unit">cm3</span>.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sup>+</sup>) = 0.100 × 0.02500 = 2.50 × 10<sup>−3</sup> mol; <i>n</i>(OH<sup>−</sup>) = 0.100 × 0.02000 = 2.00 × 10<sup>−3</sup> mol</div><div class="worked__math">excess H<sup>+</sup> = 5.0 × 10<sup>−4</sup> mol in 0.04500 <span class="unit">dm3</span></div><div class="worked__math">[H<sup>+</sup>] = 5.0 × 10<sup>−4</sup> / 0.04500 = 0.0111 <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(0.0111) = 1.954… = <strong>1.95</strong></div><p>Most of the acid has been neutralized, yet the pH has risen by less than 1: this is the slow rise before the steep section.</p>
      solution: "",
    },

    // ── r3-1-q048 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "r3-1-q048": {
      // EN: <p>30.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> hydrochloric acid at 298 K. Calculate the pH of the mixture. Give your answer to 2 decimal places.</p>
      stem: "",
      hints: [
        // EN: This time the base is in excess.
        "",
        // EN: Find [OH<sup>−</sup>] in the total volume (55.00 <span class="unit">cm3</span>), then use <i>K</i><sub>w</sub> to find [H<sup>+</sup>].
        "",
      ],
      // EN: <div class="worked__math">excess OH<sup>−</sup> = 3.00 × 10<sup>−3</sup> − 2.50 × 10<sup>−3</sup> = 5.0 × 10<sup>−4</sup> mol in 0.05500 <span class="unit">dm3</span></div><div class="worked__math">[OH<sup>−</sup>] = 9.09 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 9.09 × 10<sup>−3</sup> = 1.10 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log<sub>10</sub>(1.10 × 10<sup>−12</sup>) = <strong>11.96</strong></div>
      solution: "",
    },

    // ── r3-1-q049 · mcq · challenge · SL · Reactivity 3.1.8 · 1 mark
    "r3-1-q049": {
      // EN: <p>Titration 1: 25.00 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> HCl with 0.100 <span class="unit">mol dm-3</span> NaOH. Titration 2: 25.00 <span class="unit">cm3</span> of 0.0100 <span class="unit">mol dm-3</span> HCl with 0.0100 <span class="unit">mol dm-3</span> NaOH. How does the pH curve for titration 2 compare with the curve for titration 1?</p>
      stem: "",
      options: [
        // EN: It starts 1 pH unit higher, and its equivalence volume is 10 times smaller.
        "",
        // EN: It starts at the same pH, and has its equivalence point at a lower pH.
        "",
        // EN: It starts 1 pH unit lower, has the same equivalence volume, and a longer steep section.
        "",
        // EN: It starts 1 pH unit higher, has the same equivalence volume, and a shorter steep section.
        "",
      ],
      hints: [
        // EN: Starting pH: −log<sub>10</sub>(0.0100) compared with −log<sub>10</sub>(0.100).
        "",
        // EN: The final pH is also closer to 7, because the base is more dilute. What does that do to the vertical section?
        "",
      ],
      // EN: <p>Titration 2 starts at pH 2.00 instead of 1.00. The equivalence volume is still 25.00 <span class="unit">cm3</span> (the ratio of concentrations is the same), and the equivalence point is still pH 7.00. After the equivalence point it levels off about 1 pH unit lower too, because the base is more dilute. So the steep section is <strong>shorter</strong> at both ends.</p>
      solution: "",
      misconception: {
        // EN (option A): Both acid and base were diluted tenfold, so the mole ratio is unchanged: the same 25.00 <span class="unit">cm3</span> of base is needed.
        "0": "",
        // EN (option B): A tenfold lower [H<sup>+</sup>] means the starting pH is 1 unit higher. The equivalence point of a strong–strong titration is pH 7 at any concentration.
        "1": "",
        // EN (option C): Lower concentration of H<sup>+</sup> gives a <em>higher</em> pH, not lower.
        "2": "",
      },
    },

  }
});
