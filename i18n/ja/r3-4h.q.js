/* r3-4h.q — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-4h.q', {
  questions: {

    // ── r3-4h-q001 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q001": {
      // EN: <p>Which statement defines a Lewis acid?</p>
      stem: "",
      options: [
        // EN: A proton donor
        "",
        // EN: An electron-pair donor
        "",
        // EN: A species that loses electrons
        "",
        // EN: An electron-pair acceptor
        "",
      ],
      hints: [
        // EN: The Lewis theory is about electron pairs.
        "",
        // EN: The acid is the partner that receives the pair.
        "",
      ],
      // EN: <p>A Lewis acid is an <strong>electron-pair acceptor</strong>. A Lewis base is an electron-pair donor.</p>
      solution: "",
      misconception: {
        // EN (option A): That is the Brønsted–Lowry definition of an acid. The Lewis theory is about electron pairs, not protons.
        "0": "",
        // EN (option B): An electron-pair donor is a Lewis <em>base</em>. The acid is the species that takes the pair.
        "1": "",
        // EN (option C): Losing electrons is oxidation (Reactivity 3.2). In a Lewis reaction no electrons are transferred completely; a pair becomes shared.
        "2": "",
      },
    },

    // ── r3-4h-q002 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q002": {
      // EN: <p>Which species can act as a Lewis base?</p>
      stem: "",
      options: [
        // EN: <span class="chem">BF<sub>3</sub><span></span></span>
        "",
        // EN: <span class="chem">CH<sub>4</sub><span></span></span>
        "",
        // EN: <span class="chem">Fe<sup>3+</sup><span></span></span>
        "",
        // EN: <span class="chem">NH<sub>3</sub><span></span></span>
        "",
      ],
      hints: [
        // EN: A Lewis base must have a pair of electrons it can give away.
        "",
        // EN: Look for a lone pair.
        "",
      ],
      // EN: <p><span class="chem">NH<sub>3</sub><span></span></span> has a lone pair on N, which it can donate. It is a Lewis base. <span class="chem">BF<sub>3</sub><span></span></span> and <span class="chem">Fe<sup>3+</sup><span></span></span> are Lewis acids; <span class="chem">CH<sub>4</sub><span></span></span> is neither.</p>
      solution: "",
      misconception: {
        // EN (option A): B in <span class="chem">BF<sub>3</sub><span></span></span> has only six outer electrons and no lone pair. It accepts a pair, so it is a Lewis acid.
        "0": "",
        // EN (option B): Every outer electron of C in <span class="chem">CH<sub>4</sub><span></span></span> is in a C–H bond. With no lone pair, methane cannot donate a pair.
        "1": "",
        // EN (option C): A positive metal ion accepts electron pairs from ligands. It is a Lewis acid.
        "2": "",
      },
    },

    // ── r3-4h-q003 · mcq · foundation · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q003": {
      // EN: <p>Boron trifluoride reacts with fluoride ions: <span class="chem">BF3 + F- -> BF4-</span>. Which species is the Lewis acid?</p>
      stem: "",
      options: [
        // EN: <span class="chem">BF<sub>3</sub><span></span></span>
        "",
        // EN: <span class="chem">F<sup>−</sup><span></span></span>
        "",
        // EN: <span class="chem">BF<sub>4</sub><sup>−</sup><span></span></span>
        "",
        // EN: Neither reactant, because no proton is transferred
        "",
      ],
      hints: [
        // EN: Which reactant has an incomplete octet?
        "",
        // EN: The acid accepts the pair of electrons.
        "",
      ],
      // EN: <p>B in <span class="chem">BF<sub>3</sub><span></span></span> has only six outer electrons. It accepts a lone pair from <span class="chem">F<sup>−</sup><span></span></span>, forming a coordination bond. So <span class="chem">BF<sub>3</sub><span></span></span> is the Lewis acid and <span class="chem">F<sup>−</sup><span></span></span> is the Lewis base.</p>
      solution: "",
      misconception: {
        // EN (option B): <span class="chem">F<sup>−</sup><span></span></span> has four lone pairs and donates one of them. It is the Lewis base.
        "1": "",
        // EN (option C): <span class="chem">BF<sub>4</sub><sup>−</sup><span></span></span> is the product. Acid and base are the reactants that accept and donate the pair.
        "2": "",
        // EN (option D): The Lewis theory does not need a proton. Any electron-pair acceptor is a Lewis acid.
        "3": "",
      },
    },

    // ── r3-4h-q004 · multi · exam · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q004": {
      // EN: <p>Which of these are Lewis acid–base reactions? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: <span class="chem">NH3 + H+ -> NH4+</span>
        "",
        // EN: <span class="chem">Cu^2+ + 4Cl- -> [CuCl4]^2-</span>
        "",
        // EN: <span class="chem">2Na + Cl2 -> 2NaCl</span>
        "",
        // EN: <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>
        "",
        // EN: <span class="chem">CH4 + Cl2 -> CH3Cl + HCl</span> (in UV light)
        "",
      ],
      hints: [
        // EN: In a Lewis acid–base reaction a lone pair is donated to form a new bond.
        "",
        // EN: A nucleophile is a Lewis base and the carbon it attacks is a Lewis acid.
        "",
      ],
      // EN: <ul><li><span class="chem">NH<sub>3</sub><span></span></span> donates its lone pair to <span class="chem">H<sup>+</sup><span></span></span>: yes.</li><li>Each <span class="chem">Cl<sup>−</sup><span></span></span> ligand donates a pair to <span class="chem">Cu<sup>2+</sup><span></span></span>: yes.</li><li>Sodium and chlorine: electron transfer (redox): no.</li><li><span class="chem">OH<sup>−</sup><span></span></span> (nucleophile, Lewis base) donates a pair to the δ+ carbon (electrophile, Lewis acid): yes.</li><li>Methane and chlorine: radicals: no.</li></ul>
      solution: "",
      misconception: {
        // EN (option C): Sodium transfers electrons completely to chlorine. This is a redox reaction, not the sharing of a donated pair.
        "2": "",
        // EN (option E): This is radical substitution. Bonds break homolytically and single electrons move, not pairs.
        "4": "",
      },
    },

    // ── r3-4h-q005 · short · exam · AHL · Reactivity 3.4.6 · 2 marks
    "r3-4h-q005": {
      // EN: <p>Explain why every Brønsted–Lowry base is also a Lewis base, but not every Lewis acid is a Brønsted–Lowry acid. Give one example of a Lewis acid that is not a Brønsted–Lowry acid.</p>
      stem: "",
      hints: [
        // EN: How does a base form a bond to H<sup>+</sup>? Where do the bonding electrons come from?
        "",
        // EN: Think of an electron-pair acceptor with no hydrogen atoms.
        "",
      ],
      // EN: <p>The Lewis theory is wider. Every proton transfer is also an electron-pair donation to H<sup>+</sup>. But many electron-pair acceptors contain no hydrogen at all.</p>
      solution: "",
      // EN: <p>A Brønsted–Lowry base accepts a proton by donating a lone pair to it, so it is an electron-pair donor, a Lewis base. A Lewis acid only has to accept an electron pair; it does not need a proton to donate. For example, <span class="chem">BF<sub>3</sub><span></span></span> (or <span class="chem">AlCl<sub>3</sub><span></span></span>, or a transition element ion such as <span class="chem">Cu<sup>2+</sup><span></span></span>) accepts a pair but has no H<sup>+</sup> to donate.</p>
      answer: "",
      markscheme: [
        // EN: To accept a proton, a Brønsted–Lowry base must donate a lone pair (to form the bond to H⁺), so it is an electron-pair donor / Lewis base.
        "",
        // EN: A Lewis acid need not contain H / donate a proton; example such as BF₃, AlCl₃ or a transition metal ion.
        "",
      ],
    },

    // ── r3-4h-q006 · mcq · exam · AHL · Reactivity 3.4.6 · 1 mark
    "r3-4h-q006": {
      // EN: <p>In the second step of the addition of HBr to ethene, a bromide ion bonds to a carbocation:</p><p><span class="chem">CH3CH2+ + Br- -> CH3CH2Br</span></p><p>Which row describes the two reactants?</p>
      stem: "",
      options: [
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis acid and electrophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis base and nucleophile
        "",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis base and nucleophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis acid and electrophile
        "",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub><sup>+</sup><span></span></span>: Lewis acid and nucleophile; <span class="chem">Br<sup>−</sup><span></span></span>: Lewis base and electrophile
        "",
        // EN: Neither is a Lewis acid or base, because this is an organic reaction
        "",
      ],
      hints: [
        // EN: Which reactant has a lone pair to give?
        "",
        // EN: Nucleophile = electron-pair donor = Lewis base.
        "",
      ],
      // EN: <p><span class="chem">Br<sup>−</sup><span></span></span> donates a lone pair: it is the nucleophile and the Lewis base. The carbocation accepts the pair: it is the electrophile and the Lewis acid.</p>
      solution: "",
      misconception: {
        // EN (option B): The carbocation has only three bonds and a positive charge. It cannot give a pair; it accepts one.
        "1": "",
        // EN (option C): A nucleophile is an electron-pair donor, so it must be a Lewis base, not a Lewis acid. The labels in this row contradict each other.
        "2": "",
        // EN (option D): Lewis theory applies to organic reactions too: nucleophiles are Lewis bases and electrophiles are Lewis acids.
        "3": "",
      },
    },

    // ── r3-4h-q007 · mcq · foundation · AHL · Reactivity 3.4.7 · 1 mark
    "r3-4h-q007": {
      // EN: <p>Ammonia reacts with boron trifluoride to form <span class="chem">H3NBF3</span>. Which statement about the new N–B bond is correct?</p>
      stem: "",
      options: [
        // EN: Both shared electrons came from the B atom.
        "",
        // EN: One shared electron came from N and one from B.
        "",
        // EN: Electrons were transferred from N to B, so the bond is ionic.
        "",
        // EN: Both shared electrons came from the N atom.
        "",
      ],
      hints: [
        // EN: Which atom has a lone pair before the reaction?
        "",
      ],
      // EN: <p>N donates its lone pair to B. Both electrons in the N–B bond come from N, so it is a <strong>coordination bond</strong>. NH<sub>3</sub> is the Lewis base and BF<sub>3</sub> the Lewis acid.</p>
      solution: "",
      misconception: {
        // EN (option A): B in <span class="chem">BF<sub>3</sub><span></span></span> has no lone pair to give. It is the acceptor.
        "0": "",
        // EN (option B): That describes an ordinary covalent bond. Here N gives its lone pair, so both electrons come from N.
        "1": "",
        // EN (option C): The pair is shared between N and B, not transferred. The bond is covalent.
        "2": "",
      },
    },

    // ── r3-4h-q008 · multi · exam · AHL · Reactivity 3.4.7 · 1 mark
    "r3-4h-q008": {
      // EN: <p>Water reacts with a proton: <span class="chem">H2O + H+ -> H3O+</span>. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: A coordination bond forms from a lone pair on O.
        "",
        // EN: <span class="chem">H<sup>+</sup><span></span></span> acts as a Lewis acid.
        "",
        // EN: Water acts as a Lewis acid because it gains a proton.
        "",
        // EN: In <span class="chem">H<sub>3</sub>O<sup>+</sup><span></span></span>, the three O–H bonds are identical once formed.
        "",
        // EN: The reaction is a Lewis acid–base reaction but not a Brønsted–Lowry one.
        "",
      ],
      hints: [
        // EN: Who gives the electron pair, and who receives it?
        "",
        // EN: Can one reaction fit both theories?
        "",
      ],
      // EN: <p>A lone pair on O is donated to <span class="chem">H<sup>+</sup><span></span></span> (a Lewis acid with an empty orbital), forming a coordination bond. Once formed, it is the same as the other two O–H bonds. The reaction is acid–base in both the Lewis and the Brønsted–Lowry sense.</p>
      solution: "",
      misconception: {
        // EN (option C): Water gives the electron pair, so it is the Lewis base. Gaining a proton makes it a Brønsted–Lowry base, which fits.
        "2": "",
        // EN (option E): It is both: a proton is transferred to water (Brønsted–Lowry), and that happens by water donating a lone pair (Lewis).
        "4": "",
      },
    },

    // ── r3-4h-q009 · short · challenge · AHL · Reactivity 3.4.7 · 3 marks
    "r3-4h-q009": {
      // EN: <p>Aluminium chloride, <span class="chem">AlCl3</span>, reacts with chloride ions to form <span class="chem">AlCl4-</span>.</p><p>Explain this reaction using Lewis acid–base theory, and deduce the shape of <span class="chem">AlCl4-</span>.</p>
      stem: "",
      hints: [
        // EN: Count the outer electrons on Al in <span class="chem">AlCl<sub>3</sub><span></span></span>.
        "",
        // EN: For the shape, count the electron domains around Al in the product (Structure 2.2).
        "",
      ],
      // EN: <p>The same pattern as <span class="chem">BF<sub>3</sub><span></span></span> + <span class="chem">NH<sub>3</sub><span></span></span>: an atom with an incomplete octet accepts a donated pair. After the reaction all four Al–Cl bonds are identical.</p>
      solution: "",
      // EN: <p>In <span class="chem">AlCl<sub>3</sub><span></span></span> the Al atom has only six outer electrons (an incomplete octet), so it can accept an electron pair: it is the Lewis acid. <span class="chem">Cl<sup>−</sup><span></span></span> donates one of its lone pairs: it is the Lewis base. A coordination bond forms from Cl to Al. In <span class="chem">AlCl<sub>4</sub><sup>−</sup><span></span></span> Al has four bonding domains and no lone pairs, so the ion is tetrahedral (109.5°).</p>
      answer: "",
      markscheme: [
        // EN: Al in AlCl₃ has an incomplete octet / six outer electrons / can accept a pair, so AlCl₃ is the Lewis acid.
        "",
        // EN: Cl⁻ donates a lone pair / is the Lewis base, forming a coordination bond.
        "",
        // EN: AlCl₄⁻: four electron domains, no lone pairs on Al, so tetrahedral (109.5°).
        "",
      ],
    },

    // ── r3-4h-q010 · numeric · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q010": {
      // EN: <p>Six water molecules act as ligands to one <span class="chem">Fe^3+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "",
      hints: [
        // EN: What is the charge of a water molecule?
        "",
        // EN: charge = charge on metal ion + sum of ligand charges.
        "",
      ],
      // EN: <div class="worked__math">+3 + 6(0) = <b>+3</b></div><p>The complex ion is [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>. Neutral ligands do not change the charge.</p>
      solution: "",
    },

    // ── r3-4h-q011 · numeric · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q011": {
      // EN: <p>Four chloride ions act as ligands to one <span class="chem">Cu^2+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "",
      hints: [
        // EN: Each chloride ligand has a charge of −1.
        "",
        // EN: +2 + 4(−1) = ?
        "",
      ],
      // EN: <div class="worked__math">+2 + 4(−1) = <b>−2</b></div><p>The complex ion is [CuCl<sub>4</sub>]<sup>2−</sup>.</p>
      solution: "",
    },

    // ── r3-4h-q012 · mcq · foundation · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q012": {
      // EN: <p>Which statement about the ligands in a complex ion is correct?</p>
      stem: "",
      options: [
        // EN: Each ligand accepts an electron pair from the metal ion.
        "",
        // EN: Each ligand must be a negative ion.
        "",
        // EN: Each ligand transfers one electron to the metal ion.
        "",
        // EN: Each ligand donates an electron pair to the metal ion.
        "",
      ],
      hints: [
        // EN: A ligand is a Lewis base.
        "",
      ],
      // EN: <p>A ligand donates a lone pair to the transition element ion, forming a coordination bond. Ligands can be neutral or negative.</p>
      solution: "",
      misconception: {
        // EN (option A): The direction is reversed. The metal ion is the Lewis acid (acceptor); the ligand is the Lewis base (donor).
        "0": "",
        // EN (option B): Neutral molecules with a lone pair, such as <span class="chem">H<sub>2</sub>O<span></span></span> and <span class="chem">NH<sub>3</sub><span></span></span>, are common ligands.
        "1": "",
        // EN (option C): No electron is transferred. A whole pair is donated and then shared, forming a coordination bond.
        "2": "",
      },
    },

    // ── r3-4h-q013 · numeric · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q013": {
      // EN: <p>A complex ion contains one iron(II) ion and six cyanide ligands, <span class="chem">CN-</span>. Deduce the charge on the complex ion. Give the number with its sign.</p>
      stem: "",
      hints: [
        // EN: Iron(II) means the ion is Fe<sup>2+</sup>.
        "",
        // EN: +2 + 6(−1) = ?
        "",
      ],
      // EN: <div class="worked__math">+2 + 6(−1) = <b>−4</b></div><p>The complex ion is [Fe(CN)<sub>6</sub>]<sup>4−</sup>.</p>
      solution: "",
    },

    // ── r3-4h-q014 · numeric · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q014": {
      // EN: <p>Deduce the oxidation state of chromium in the complex ion <span class="chem">[Cr(NH3)4Cl2]+</span>. Give the number with its sign.</p>
      stem: "",
      hints: [
        // EN: Let the oxidation state be x. NH<sub>3</sub> is neutral; each Cl<sup>−</sup> is −1.
        "",
        // EN: x + 4(0) + 2(−1) = +1.
        "",
      ],
      // EN: <div class="worked__math">x + 0 + 2(−1) = +1</div><div class="worked__math">x = <b>+3</b></div><p>The complex contains Cr<sup>3+</sup>.</p>
      solution: "",
    },

    // ── r3-4h-q015 · mcq · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q015": {
      // EN: <p>A complex ion contains one <span class="chem">Co^3+</span> ion, five <span class="chem">NH3</span> ligands and one <span class="chem">Cl-</span> ligand. What is its formula?</p>
      stem: "",
      options: [
        // EN: <span class="chem">[Co(NH3)5Cl]^3+</span>
        "",
        // EN: <span class="chem">[Co(NH3)5Cl]^6+</span>
        "",
        // EN: <span class="chem">[Co(NH3)5Cl]^4+</span>
        "",
        // EN: <span class="chem">[Co(NH3)5Cl]^2+</span>
        "",
      ],
      hints: [
        // EN: Add the charges of all the parts.
        "",
        // EN: +3 + 5(0) + (−1) = ?
        "",
      ],
      // EN: <div class="worked__math">+3 + 5(0) + (−1) = +2</div><p>The formula is [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup>.</p>
      solution: "",
      misconception: {
        // EN (option A): That is the charge of the metal ion alone. The chloride ligand brings a charge of −1.
        "0": "",
        // EN (option B): The charge is not the number of ligands. Add the charges: +3 + 0 + (−1).
        "1": "",
        // EN (option C): The chloride charge has been added as +1 instead of −1.
        "2": "",
      },
    },

    // ── r3-4h-q016 · order · exam · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q016": {
      // EN: <p>Put these complex ions in order of their charge, <strong>most negative first</strong>. The oxidation state of each metal is given.</p>
      stem: "",
      options: [
        // EN: iron(II) with six <span class="chem">CN<sup>−</sup><span></span></span> ligands
        "",
        // EN: copper(II) with four <span class="chem">Cl<sup>−</sup><span></span></span> ligands
        "",
        // EN: chromium(III) with four <span class="chem">H<sub>2</sub>O<span></span></span> and two <span class="chem">Cl<sup>−</sup><span></span></span> ligands
        "",
        // EN: nickel(II) with six <span class="chem">NH<sub>3</sub><span></span></span> ligands
        "",
        // EN: iron(III) with six <span class="chem">H<sub>2</sub>O<span></span></span> ligands
        "",
      ],
      hints: [
        // EN: Work out each charge: metal charge + ligand charges.
        "",
        // EN: You should get −4, −2, +1, +2 and +3.
        "",
      ],
      // EN: <ul><li>[Fe(CN)<sub>6</sub>]<sup>4−</sup>: +2 + 6(−1) = −4</li><li>[CuCl<sub>4</sub>]<sup>2−</sup>: +2 + 4(−1) = −2</li><li>[Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]<sup>+</sup>: +3 + 0 + 2(−1) = +1</li><li>[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup>: +2 + 0 = +2</li><li>[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>: +3 + 0 = +3</li></ul>
      solution: "",
    },

    // ── r3-4h-q017 · numeric · challenge · AHL · Reactivity 3.4.8 · 2 marks
    "r3-4h-q017": {
      // EN: <p>The solid <span class="chem">[Co(NH3)6]Cl3</span> dissolves in water. The complex ion stays intact and the chloride ions outside the square brackets are released.</p><p>How many moles of ions are released into solution when 1 mol of the solid dissolves?</p>
      stem: "",
      hints: [
        // EN: Three Cl<sup>−</sup> ions balance the charge of one complex ion. What is that charge?
        "",
        // EN: The complex ion counts as one ion.
        "",
      ],
      // EN: <div class="worked__math">charge on complex = +3 (three Cl<sup>−</sup> outside the brackets balance it)</div><div class="worked__math">[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> → [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> + 3Cl<sup>−</sup></div><div class="worked__math">1 + 3 = <b>4 mol</b> of ions</div><p>Since NH<sub>3</sub> is neutral, cobalt is in the +3 oxidation state. Only the chloride ions outside the brackets are free; none is bonded to the cobalt.</p>
      solution: "",
    },

    // ── r3-4h-q018 · mcq · challenge · AHL · Reactivity 3.4.8 · 1 mark
    "r3-4h-q018": {
      // EN: <p>A neutral complex has the formula <span class="chem">[M(NH3)2Cl2]</span>, where M is a transition element. What is the oxidation state of M?</p>
      stem: "",
      options: [
        // EN: +2
        "",
        // EN: +4
        "",
        // EN: 0
        "",
        // EN: −2
        "",
      ],
      hints: [
        // EN: The total charge is 0.
        "",
        // EN: x + 2(0) + 2(−1) = 0.
        "",
      ],
      // EN: <div class="worked__math">x + 2(0) + 2(−1) = 0</div><div class="worked__math">x = <b>+2</b></div>
      solution: "",
      misconception: {
        // EN (option B): You have counted every ligand as −1. Ammonia is neutral; only the two chloride ligands are charged.
        "1": "",
        // EN (option C): A neutral complex does not mean a neutral metal. The two chloride ligands carry −2 in total, which the metal must balance.
        "2": "",
        // EN (option D): The sign is reversed. The metal must cancel the −2 of the chloride ligands, so it is positive.
        "3": "",
      },
    },

    // ── r3-4h-q019 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q019": {
      // EN: <p>Which halogenoalkane reacts with aqueous hydroxide ions mainly by an SN2 mechanism?</p>
      stem: "",
      options: [
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>3</sub>CBr<span></span></span>
        "",
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>2</sub>C(Cl)CH<sub>2</sub>CH<sub>3</sub><span></span></span>
        "",
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>3</sub>CI<span></span></span>
        "",
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Br<span></span></span>
        "",
      ],
      hints: [
        // EN: Count the alkyl groups on the carbon bonded to the halogen.
        "",
        // EN: SN2 is the route for primary halogenoalkanes.
        "",
      ],
      // EN: <p>1-bromobutane is <strong>primary</strong>: the carbon bonded to Br has one alkyl group. Primary halogenoalkanes react by SN2. The other three are tertiary and react by SN1.</p>
      solution: "",
      misconception: {
        // EN (option A): This is a tertiary halogenoalkane. It forms a stable tertiary carbocation and its crowded carbon blocks back attack, so it reacts by SN1.
        "0": "",
        // EN (option B): The carbon bonded to Cl carries three alkyl groups, so this is tertiary and reacts by SN1.
        "1": "",
        // EN (option C): Changing the halogen does not change the class. This is still tertiary, so SN1.
        "2": "",
      },
    },

    // ── r3-4h-q020 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q020": {
      // EN: <p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with <span class="chem">OH-</span>(aq). What is the rate equation?</p>
      stem: "",
      options: [
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr][OH<sup>−</sup>]
        "",
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]
        "",
        // EN: rate = <i>k</i>[OH<sup>−</sup>]
        "",
        // EN: rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sup>2</sup>
        "",
      ],
      hints: [
        // EN: Is the halogenoalkane primary or tertiary?
        "",
        // EN: Only species in the rate-determining step appear in the rate equation.
        "",
      ],
      // EN: <p>Tertiary → SN1. The slow step is the heterolytic fission of the C–Br bond, which involves only the halogenoalkane. So rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr].</p>
      solution: "",
      misconception: {
        // EN (option A): That is the SN2 rate equation. A tertiary halogenoalkane reacts by SN1, and OH<sup>−</sup> is not in the slow step.
        "0": "",
        // EN (option C): The slow step is the breaking of the C–Br bond. OH<sup>−</sup> only takes part in the fast second step.
        "2": "",
        // EN (option D): Only one molecule of halogenoalkane is in the slow step: SN1 is unimolecular, so the order is 1.
        "3": "",
      },
    },

    // ── r3-4h-q021 · mcq · foundation · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q021": {
      // EN: <p>What happens in the rate-determining step of an SN1 reaction?</p>
      stem: "",
      options: [
        // EN: The nucleophile bonds to the carbocation.
        "",
        // EN: The C–X bond breaks homolytically, forming two radicals.
        "",
        // EN: The nucleophile and the halogenoalkane collide and react in one step.
        "",
        // EN: The C–X bond breaks heterolytically, forming a carbocation and a halide ion.
        "",
      ],
      hints: [
        // EN: SN1 has two steps. Which one is slow?
        "",
      ],
      // EN: <p>Step 1 (slow): heterolytic fission of C–X: both bonding electrons go to X, giving X<sup>−</sup> and a carbocation. Step 2 (fast): the nucleophile bonds to the carbocation.</p>
      solution: "",
      misconception: {
        // EN (option A): That is the second step, which is fast.
        "0": "",
        // EN (option B): Homolytic fission gives radicals (Reactivity 3.3). In SN1 both electrons go to the halogen.
        "1": "",
        // EN (option C): That describes SN2, where everything happens in one step.
        "2": "",
      },
    },

    // ── r3-4h-q022 · multi · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q022": {
      // EN: <p>Which statements describe the SN2 reaction of a primary halogenoalkane with <span class="chem">OH-</span>? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: It happens in one step.
        "",
        // EN: It is bimolecular.
        "",
        // EN: It goes through a carbocation intermediate.
        "",
        // EN: It gives inversion of configuration at the carbon atom.
        "",
        // EN: Its rate does not depend on [OH<sup>−</sup>].
        "",
      ],
      hints: [
        // EN: How many species are in the single step?
        "",
        // EN: From which side does the nucleophile attack?
        "",
      ],
      // EN: <p>SN2: one step, two species (bimolecular), a transition state, attack from the side opposite the leaving group, so the configuration is inverted. rate = <i>k</i>[RX][OH<sup>−</sup>].</p>
      solution: "",
      misconception: {
        // EN (option C): SN2 goes through a transition state, not an intermediate. A primary carbocation is too unstable to form.
        "2": "",
        // EN (option E): OH<sup>−</sup> is in the only step, so the rate is proportional to [OH<sup>−</sup>]: rate = <i>k</i>[RX][OH<sup>−</sup>].
        "4": "",
      },
    },

    // ── r3-4h-q023 · order · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q023": {
      // EN: <p>Put these statements about the SN1 reaction of 2-chloro-2-methylpropane with <span class="chem">OH-</span> in order.</p>
      stem: "",
      options: [
        // EN: The C–Cl bond is polar, with the carbon atom δ+.
        "",
        // EN: The C–Cl bond breaks heterolytically and both electrons go to Cl, forming Cl<sup>−</sup> (slow).
        "",
        // EN: A tertiary carbocation is left: trigonal planar, with the positive charge on the central carbon.
        "",
        // EN: A lone pair on the O of OH<sup>−</sup> forms a bond to the carbocation (fast).
        "",
        // EN: 2-methylpropan-2-ol is formed.
        "",
      ],
      hints: [
        // EN: The carbocation must exist before the nucleophile can attack it.
        "",
      ],
      // EN: <p>Polar bond → heterolytic fission (slow, rate-determining) → planar tertiary carbocation → nucleophile attacks (fast) → alcohol.</p>
      solution: "",
    },

    // ── r3-4h-q024 · short · exam · AHL · Reactivity 3.4.9 · 4 marks
    "r3-4h-q024": {
      // EN: <p>1-bromopropane, <span class="chem">CH3CH2CH2Br</span>, reacts with aqueous sodium hydroxide.</p><p>Describe the mechanism of this reaction. State what your curly arrows, any transition state and the products would show.</p>
      stem: "",
      hints: [
        // EN: Is 1-bromopropane primary or tertiary? So how many steps?
        "",
        // EN: Two curly arrows, then a bracketed transition state.
        "",
      ],
      // EN: <p>1-bromopropane is primary, so the mechanism is SN2. Both arrows belong to the same single step. A drawing with the arrow pointing from carbon to the oxygen would reverse the electron flow and lose the mark.</p>
      solution: "",
      // EN: <p>SN2 (one step). A curly arrow goes from a lone pair on the O of OH<sup>−</sup> to the δ+ carbon bonded to Br, attacking from the side opposite Br. A second curly arrow goes from the C–Br bond to the Br atom. The transition state is drawn in square brackets: HO····C····Br with dashed partial bonds, the other three groups (CH<sub>2</sub>CH<sub>3</sub>, H, H) in one plane, and an overall charge of −1. The products are propan-1-ol, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH, and Br<sup>−</sup>.</p>
      answer: "",
      markscheme: [
        // EN: Curly arrow from a lone pair (or the negative charge) on the O of OH⁻ to the C bonded to Br.
        "",
        // EN: Curly arrow from the C–Br bond to Br.
        "",
        // EN: Transition state in square brackets with partial bonds to both O and Br, and a negative charge.
        "",
        // EN: Products: CH₃CH₂CH₂OH and Br⁻.
        "",
      ],
    },

    // ── r3-4h-q025 · numeric · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q025": {
      // EN: <p>1-iodobutane reacts with <span class="chem">OH-</span>(aq) by an SN2 mechanism. The concentration of 1-iodobutane is doubled and the concentration of <span class="chem">OH-</span> is tripled. By what factor does the rate increase?</p>
      stem: "",
      hints: [
        // EN: Write the rate equation for SN2.
        "",
        // EN: rate = <i>k</i>[RI][OH<sup>−</sup>], so multiply the two factors.
        "",
      ],
      // EN: <div class="worked__math">rate = <i>k</i>[RI][OH<sup>−</sup>]</div><div class="worked__math">factor = 2 × 3 = <b>6</b></div>
      solution: "",
    },

    // ── r3-4h-q026 · numeric · exam · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q026": {
      // EN: <p>2-bromo-2-methylbutane, <span class="chem">(CH3)2CBrCH2CH3</span>, reacts with <span class="chem">OH-</span>(aq). The concentration of the halogenoalkane is halved and the concentration of <span class="chem">OH-</span> is doubled. By what factor does the rate change?</p>
      stem: "",
      hints: [
        // EN: The carbon bonded to Br carries three alkyl groups. Which mechanism?
        "",
        // EN: SN1: rate = <i>k</i>[RBr]. [OH<sup>−</sup>] does not appear.
        "",
      ],
      // EN: <div class="worked__math">tertiary → SN1 → rate = <i>k</i>[RBr]</div><div class="worked__math">factor = ½ = <b>0.5</b></div><p>Doubling [OH<sup>−</sup>] has no effect. A common slip is to multiply ½ × 2 = 1, which treats the reaction as SN2.</p>
      solution: "",
    },

    // ── r3-4h-q027 · short · exam · AHL · Reactivity 3.4.9 · 3 marks
    "r3-4h-q027": {
      // EN: <p>Explain why 2-bromo-2-methylpropane reacts with hydroxide ions by an SN1 mechanism, while 1-bromobutane reacts by an SN2 mechanism.</p>
      stem: "",
      hints: [
        // EN: Think about the stability of the carbocation each would form.
        "",
        // EN: Think about how easily OH<sup>−</sup> can reach the back of each carbon.
        "",
      ],
      // EN: <p>Two factors point the same way: carbocation stability (electronic) and crowding around the carbon (steric). Use both to score full marks.</p>
      solution: "",
      // EN: <p>2-bromo-2-methylpropane is tertiary. Heterolytic fission gives a tertiary carbocation, which is stabilized by the positive inductive effect of three alkyl groups, so it can form in a separate first step (SN1). The three bulky methyl groups also crowd the back of the carbon, so the nucleophile cannot attack from the side opposite Br (steric hindrance), which blocks SN2. 1-bromobutane is primary: a primary carbocation would be too unstable, and the carbon has only small H atoms around it, so OH<sup>−</sup> can attack from the back in one step (SN2).</p>
      answer: "",
      markscheme: [
        // EN: Tertiary carbocation is (relatively) stable because three alkyl groups release electron density / positive inductive effect.
        "",
        // EN: Alkyl groups around the tertiary carbon block back-side attack / steric hindrance, so SN2 is not possible.
        "",
        // EN: Primary carbocation too unstable to form, and primary carbon is accessible to back-side attack, so SN2.
        "",
      ],
    },

    // ── r3-4h-q028 · mcq · challenge · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q028": {
      // EN: <p>In an SN2 reaction, the nucleophile approaches the carbon atom from the side opposite the leaving group. Which statement describes the product?</p>
      stem: "",
      options: [
        // EN: The nucleophile takes the exact place of the leaving group, so the configuration is unchanged.
        "",
        // EN: A racemic mixture forms, because the nucleophile attacks from either side.
        "",
        // EN: The nucleophile ends up on the opposite side from where the leaving group was, and the other three groups have flipped over: the configuration is inverted.
        "",
        // EN: The three other groups end up in one plane with the carbon atom.
        "",
      ],
      hints: [
        // EN: Picture an umbrella in a strong wind.
        "",
      ],
      // EN: <p>As the new bond forms at the back and the old bond breaks at the front, the three other groups pass through a flat arrangement (in the transition state) and end up pointing the other way. This inversion makes SN2 stereospecific.</p>
      solution: "",
      misconception: {
        // EN (option A): Attack is from the back, not from the front where the leaving group sits. So the arrangement cannot be retained.
        "0": "",
        // EN (option B): Attack from either side happens when there is a planar carbocation, in SN1. SN2 has no carbocation.
        "1": "",
        // EN (option D): The three groups are planar only in the transition state. In the product they point the other way, like an umbrella turned inside out.
        "3": "",
      },
    },

    // ── r3-4h-q029 · short · challenge · AHL · Reactivity 3.4.9 · 3 marks
    "r3-4h-q029": {
      // EN: <p>3-bromo-3-methylhexane, <span class="chem">CH3CH2C(CH3)(Br)CH2CH2CH3</span>, has a chiral carbon atom. A sample containing only one enantiomer reacts with <span class="chem">OH-</span>(aq) by an SN1 mechanism.</p><p>Predict whether the alcohol product rotates plane-polarized light. Explain your answer.</p>
      stem: "",
      hints: [
        // EN: What is the shape of the carbocation?
        "",
        // EN: Racemic mixtures were met in Structure 3.2.
        "",
      ],
      // EN: <p>Compare SN2: back-side attack in one step gives only one, inverted, enantiomer. In SN1 the planar intermediate loses the memory of the original arrangement.</p>
      solution: "",
      // EN: <p>The product does not rotate plane-polarized light. In SN1 the C–Br bond breaks first, giving a carbocation that is trigonal planar. OH<sup>−</sup> can attack either face of the planar carbocation with equal probability, so the two enantiomers of the alcohol form in equal amounts: a racemic mixture, which is optically inactive.</p>
      answer: "",
      markscheme: [
        // EN: Carbocation intermediate is (trigonal) planar.
        "",
        // EN: Nucleophile attacks from either side / both faces with equal probability.
        "",
        // EN: Racemic mixture forms, so no (net) rotation of plane-polarized light / optically inactive.
        "",
      ],
    },

    // ── r3-4h-q030 · mcq · challenge · AHL · Reactivity 3.4.9 · 1 mark
    "r3-4h-q030": {
      // EN: <p>Two energy profiles are sketched for substitution reactions. Profile P has one maximum. Profile Q has two maxima with a dip between them, and the first maximum is higher. Which row is correct?</p>
      stem: "",
      options: [
        // EN: P: SN1, tertiary; Q: SN2, primary, with the transition state in the dip
        "",
        // EN: P: SN2, tertiary; Q: SN1, primary, with the carbocation in the dip
        "",
        // EN: P: SN1, primary; Q: SN2, tertiary, with the carbocation at the higher maximum
        "",
        // EN: P: SN2, primary; Q: SN1, tertiary, with the carbocation in the dip
        "",
      ],
      hints: [
        // EN: Each step has its own maximum.
        "",
        // EN: Intermediates sit in dips; transition states sit at maxima.
        "",
      ],
      // EN: <p>SN2 is one step: one maximum (the transition state). SN1 is two steps: two maxima with the carbocation intermediate in the dip. The first maximum is higher because step 1 is the slow, rate-determining step.</p>
      solution: "",
      misconception: {
        // EN (option A): SN1 has two steps, so two maxima. A transition state is always at a maximum, never in a dip.
        "0": "",
        // EN (option B): The mechanisms match the profiles, but the halogenoalkane classes are swapped: SN2 is for primary, SN1 for tertiary.
        "1": "",
        // EN (option C): An intermediate sits in a dip; transition states sit at maxima. And SN2 is the one-step route.
        "2": "",
      },
    },

    // ── r3-4h-q031 · mcq · foundation · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q031": {
      // EN: <p>Which halogenoalkane reacts fastest with aqueous hydroxide ions under the same conditions?</p>
      stem: "",
      options: [
        // EN: 1-chlorobutane
        "",
        // EN: 1-fluorobutane
        "",
        // EN: 1-bromobutane
        "",
        // EN: 1-iodobutane
        "",
      ],
      hints: [
        // EN: The C–X bond breaks in the mechanism.
        "",
        // EN: Which C–X bond is the weakest?
        "",
      ],
      // EN: <p>The C–I bond is the weakest of the four, so it breaks most easily and 1-iodobutane reacts fastest.</p>
      solution: "",
      misconception: {
        // EN (option A): The C–Cl bond is stronger than C–Br and C–I, so it breaks more slowly.
        "0": "",
        // EN (option B): C–F is the most polar bond, but it is also by far the strongest. Fluoroalkanes hardly react.
        "1": "",
        // EN (option C): C–Br is weaker than C–Cl, but C–I is weaker still.
        "2": "",
      },
    },

    // ── r3-4h-q032 · order · exam · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q032": {
      // EN: <p>Put these compounds in order of their rate of hydrolysis by water, <strong>fastest first</strong>.</p>
      stem: "",
      options: [
        // EN: 1-iodopropane
        "",
        // EN: 1-bromopropane
        "",
        // EN: 1-chloropropane
        "",
        // EN: 1-fluoropropane
        "",
      ],
      hints: [
        // EN: The rate depends on how easily the C–X bond breaks.
        "",
        // EN: Bond strength increases up group 17.
        "",
      ],
      // EN: <p>C–I &lt; C–Br &lt; C–Cl &lt; C–F in bond enthalpy, so the rate order is the reverse: iodo &gt; bromo &gt; chloro &gt; fluoro.</p>
      solution: "",
    },

    // ── r3-4h-q033 · short · exam · AHL · Reactivity 3.4.10 · 2 marks
    "r3-4h-q033": {
      // EN: <p>1-iodobutane reacts faster than 1-chlorobutane with aqueous sodium hydroxide. Explain this, using the data.</p><div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: Compare the two bond enthalpies.
        "",
        // EN: Link bond strength to activation energy.
        "",
      ],
      // EN: <p>Quote the data and finish the chain: weaker bond → lower activation energy → faster reaction.</p>
      solution: "",
      // EN: <p>The C–I bond (228 kJ mol<sup>−1</sup>) is weaker than the C–Cl bond (324 kJ mol<sup>−1</sup>). The C–X bond breaks in the (rate-determining) step, so less energy is needed to break C–I: the activation energy is lower and the reaction is faster.</p>
      answer: "",
      markscheme: [
        // EN: C–I bond weaker / lower bond enthalpy than C–Cl (228 vs 324 kJ mol⁻¹).
        "",
        // EN: Less energy needed to break the bond / lower activation energy, so faster rate.
        "",
      ],
    },

    // ── r3-4h-q034 · mcq · challenge · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q034": {
      // EN: <p>A student says: “Fluorine is the most electronegative halogen, so the carbon in a C–F bond is the most δ+. Fluoroalkanes must therefore be attacked fastest by nucleophiles.” Which statement best evaluates this claim?</p><div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>
      stem: "",
      options: [
        // EN: The claim is correct: polarity decides the rate, so fluoroalkanes react fastest.
        "",
        // EN: The claim is wrong because C–F is the least polar C–X bond.
        "",
        // EN: The polarity argument is reasonable, but bond strength matters more: C–F is much the strongest bond, so fluoroalkanes react slowest.
        "",
        // EN: The claim is wrong because fluoride ions cannot exist in water.
        "",
      ],
      hints: [
        // EN: Which order do the experiments give?
        "",
        // EN: Which factor matches the bond enthalpy data?
        "",
      ],
      // EN: <p>Polarity favours fluoroalkanes, but the C–X bond must break in the mechanism. The C–F bond (492 kJ mol<sup>−1</sup>) is far stronger than C–I (228 kJ mol<sup>−1</sup>). Bond strength wins, so the rate order is R–I &gt; R–Br &gt; R–Cl &gt; R–F.</p>
      solution: "",
      misconception: {
        // EN (option A): Experiments show the opposite order (iodo fastest). Polarity alone does not explain the data.
        "0": "",
        // EN (option B): C–F is the <em>most</em> polar C–X bond. The student is right about polarity.
        "1": "",
        // EN (option D): Fluoride ions are stable in water. The problem is that the C–F bond is hard to break.
        "3": "",
      },
    },

    // ── r3-4h-q035 · mcq · exam · AHL · Reactivity 3.4.10 · 1 mark
    "r3-4h-q035": {
      // EN: <p>Equal amounts of 1-chlorobutane, 1-bromobutane and 1-iodobutane are warmed in separate tubes with aqueous silver nitrate in ethanol. Which observation is expected?</p>
      stem: "",
      options: [
        // EN: A yellow precipitate appears first, in the tube with 1-iodobutane.
        "",
        // EN: A white precipitate appears first, in the tube with 1-chlorobutane.
        "",
        // EN: All three precipitates appear at the same time, since all three are primary.
        "",
        // EN: A cream precipitate appears first, in the tube with 1-bromobutane.
        "",
      ],
      hints: [
        // EN: The precipitate appears when the halide ion is released.
        "",
        // EN: Which C–X bond breaks fastest?
        "",
      ],
      // EN: <p>The halide ion released forms a silver halide precipitate. C–I breaks fastest, so yellow AgI appears first, then cream AgBr, then white AgCl.</p>
      solution: "",
      misconception: {
        // EN (option B): AgCl is white, but 1-chlorobutane has the strongest C–X bond of the three, so it releases its halide ion last.
        "1": "",
        // EN (option C): The mechanism is the same, but the leaving group is different. The C–X bond strength changes the rate.
        "2": "",
        // EN (option D): C–Br is weaker than C–Cl but stronger than C–I, so the bromo compound is in the middle.
        "3": "",
      },
    },

    // ── r3-4h-q036 · mcq · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q036": {
      // EN: <p>In the first step of the reaction between ethene and hydrogen bromide, where does the first curly arrow start and end?</p>
      stem: "",
      options: [
        // EN: From the H atom of HBr to the C=C double bond
        "",
        // EN: From the Br atom of HBr to a carbon atom
        "",
        // EN: From the C=C double bond to the H atom of HBr
        "",
        // EN: From the C=C double bond to the Br atom of HBr
        "",
      ],
      hints: [
        // EN: Arrows start where electrons are.
        "",
        // EN: Which end of HBr is δ+?
        "",
      ],
      // EN: <p>The π electrons of C=C attack the δ+ H atom. At the same time a second arrow moves the H–Br bond pair onto Br.</p>
      solution: "",
      misconception: {
        // EN (option A): This reverses the electron flow. The electrons are in the C=C π bond, and they move towards the electrophile.
        "0": "",
        // EN (option B): Br<sup>−</sup> only attacks in the second step, after the carbocation has formed.
        "1": "",
        // EN (option D): The π electrons attack the δ+ end of H–Br, which is H, not Br.
        "3": "",
      },
    },

    // ── r3-4h-q037 · mcq · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q037": {
      // EN: <p>The Br–Br bond is non-polar. Why can bromine act as an electrophile towards ethene?</p>
      stem: "",
      options: [
        // EN: Bromine molecules are permanently polar.
        "",
        // EN: The π electrons of the C=C bond repel the electrons in Br–Br, inducing a dipole; the nearer Br becomes δ+.
        "",
        // EN: Bromine molecules split into Br<sup>+</sup> and Br<sup>−</sup> ions in the bottle before they reach the alkene.
        "",
        // EN: Ethene is electron-poor, so it attracts the electrons of bromine.
        "",
      ],
      hints: [
        // EN: What does a region of high electron density do to nearby electrons?
        "",
      ],
      // EN: <p>As Br<sub>2</sub> approaches the electron-rich C=C bond, its electrons are pushed away. This induces a temporary dipole: Br<sup>δ+</sup>–Br<sup>δ−</sup>. The δ+ end acts as the electrophile.</p>
      solution: "",
      misconception: {
        // EN (option A): Two identical atoms share the electrons equally, so Br<sub>2</sub> has no permanent dipole.
        "0": "",
        // EN (option C): The bond only breaks during the reaction, as the π electrons attack. Br<sub>2</sub> is not ionized on its own.
        "2": "",
        // EN (option D): The C=C bond is a region of high electron density. That is why the alkene is attacked by electrophiles.
        "3": "",
      },
    },

    // ── r3-4h-q038 · multi · foundation · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q038": {
      // EN: <p>Which species act as <strong>electrophiles</strong> in electrophilic addition mechanisms? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: <span class="chem">H<sup>+</sup><span></span></span> from an acid catalyst
        "",
        // EN: the δ+ H of <span class="chem">HBr<span></span></span>
        "",
        // EN: <span class="chem">Br<sup>−</sup><span></span></span> formed in the first step
        "",
        // EN: <span class="chem">H<sub>2</sub>O<span></span></span> in the second step of hydration
        "",
        // EN: the δ+ Br of a polarized <span class="chem">Br<sub>2</sub><span></span></span> molecule
        "",
      ],
      hints: [
        // EN: An electrophile accepts a pair of electrons from the C=C bond.
        "",
      ],
      // EN: <p>Electrophiles accept the π electrons: H<sup>+</sup>, the δ+ H of HBr and the δ+ Br of Br<sub>2</sub>. Br<sup>−</sup> and H<sub>2</sub>O are the nucleophiles of step 2.</p>
      solution: "",
      misconception: {
        // EN (option C): <span class="chem">Br<sup>−</sup><span></span></span> donates a lone pair to the carbocation. It is a nucleophile.
        "2": "",
        // EN (option D): In the second step water uses a lone pair on O to bond to C<sup>+</sup>. It is a nucleophile there.
        "3": "",
      },
    },

    // ── r3-4h-q039 · order · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q039": {
      // EN: <p>Put the steps of the acid-catalysed addition of water to ethene in order.</p>
      stem: "",
      options: [
        // EN: The π electrons of C=C attack H<sup>+</sup>, forming a carbocation.
        "",
        // EN: A lone pair on the O of a water molecule forms a bond to C<sup>+</sup>.
        "",
        // EN: The oxygen now has three bonds and a positive charge.
        "",
        // EN: An O–H bond pair moves onto O and H<sup>+</sup> is released.
        "",
        // EN: Ethanol has formed and the catalyst is regenerated.
        "",
      ],
      hints: [
        // EN: The electrophile comes first, then the nucleophile.
        "",
        // EN: The catalyst is given back at the end.
        "",
      ],
      // EN: <p>H<sup>+</sup> adds first (carbocation), water adds next (protonated alcohol, CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>), and losing H<sup>+</sup> gives ethanol and regenerates the catalyst.</p>
      solution: "",
    },

    // ── r3-4h-q040 · short · exam · AHL · Reactivity 3.4.11 · 4 marks
    "r3-4h-q040": {
      // EN: <p>Describe the mechanism of the reaction between ethene and bromine. Include what the curly arrows, the intermediate and the product would show.</p>
      stem: "",
      hints: [
        // EN: Bromine has no permanent dipole. What does the alkene do to it?
        "",
        // EN: Two steps; the carbocation is in between.
        "",
      ],
      // EN: <p>The carbocation intermediate is the expected mechanism at this level. A cyclic bromonium ion is not required.</p>
      solution: "",
      // EN: <p>As Br<sub>2</sub> approaches the C=C bond, a dipole is induced (Br<sup>δ+</sup>–Br<sup>δ−</sup>). A curly arrow goes from the C=C bond to the δ+ Br, and a second arrow goes from the Br–Br bond to the δ− Br. This gives a carbocation, CH<sub>2</sub>BrCH<sub>2</sub><sup>+</sup>, and a bromide ion. A curly arrow from a lone pair on Br<sup>−</sup> to C<sup>+</sup> forms the product, 1,2-dibromoethane, CH<sub>2</sub>BrCH<sub>2</sub>Br.</p>
      answer: "",
      markscheme: [
        // EN: Induced dipole in Br₂ / δ+ and δ− shown; curly arrow from C=C bond to the δ+ Br.
        "",
        // EN: Curly arrow from the Br–Br bond to the other Br.
        "",
        // EN: Carbocation intermediate CH₂BrCH₂⁺ (+ on the correct carbon) and Br⁻.
        "",
        // EN: Curly arrow from a lone pair on Br⁻ to C⁺, giving CH₂BrCH₂Br.
        "",
      ],
    },

    // ── r3-4h-q041 · mcq · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q041": {
      // EN: <p>Ethene reacts with steam in the presence of an acid catalyst. What is the role of <span class="chem">H+</span> in the mechanism?</p>
      stem: "",
      options: [
        // EN: It is the electrophile in the first step and is regenerated in the last step, so it acts as a catalyst.
        "",
        // EN: It is the nucleophile that attacks the carbocation.
        "",
        // EN: It is used up, so it is a reactant, not a catalyst.
        "",
        // EN: It removes a hydride ion from ethene to start the reaction.
        "",
      ],
      hints: [
        // EN: Follow H<sup>+</sup> through every step.
        "",
      ],
      // EN: <p>Step 1: C=C attacks H<sup>+</sup> (electrophile). Step 2: water attacks C<sup>+</sup>. Step 3: the protonated alcohol loses H<sup>+</sup>. One H<sup>+</sup> in, one H<sup>+</sup> out: a catalyst.</p>
      solution: "",
      misconception: {
        // EN (option B): <span class="chem">H<sup>+</sup><span></span></span> has no electron pair to give. Water is the nucleophile.
        "1": "",
        // EN (option C): H<sup>+</sup> is released again when the protonated alcohol loses a proton.
        "2": "",
        // EN (option D): Nothing is removed from ethene. The π electrons attack H<sup>+</sup>.
        "3": "",
      },
    },

    // ── r3-4h-q042 · numeric · exam · AHL · Reactivity 3.4.11 · 1 mark
    "r3-4h-q042": {
      // EN: <p>How many curly arrows are needed to show the complete mechanism of the reaction between ethene and hydrogen bromide?</p>
      stem: "",
      hints: [
        // EN: Step 1 has two arrows: one makes a bond, one breaks a bond.
        "",
        // EN: Step 2 has one arrow.
        "",
      ],
      // EN: <ul><li>Arrow 1: C=C bond → H.</li><li>Arrow 2: H–Br bond → Br.</li><li>Arrow 3: lone pair on Br<sup>−</sup> → C<sup>+</sup>.</li></ul><p>Total: <strong>3</strong>.</p>
      solution: "",
      // EN: arrows
      unit: "",
    },

    // ── r3-4h-q043 · order · foundation · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q043": {
      // EN: <p>Put these carbocations in order of stability, <strong>least stable first</strong>.</p>
      stem: "",
      options: [
        // EN: <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup><span></span></span> (positive charge on the end carbon)
        "",
        // EN: <span class="chem">CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub><span></span></span> (positive charge on the middle carbon)
        "",
        // EN: <span class="chem">(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup><span></span></span>
        "",
      ],
      hints: [
        // EN: Count the alkyl groups on the positive carbon.
        "",
        // EN: More alkyl groups, more stable.
        "",
      ],
      // EN: <p>Primary (1 alkyl group) &lt; secondary (2) &lt; tertiary (3). Alkyl groups push electron density towards C<sup>+</sup> and spread the charge.</p>
      solution: "",
    },

    // ── r3-4h-q044 · mcq · foundation · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q044": {
      // EN: <p>What is the major product when propene reacts with hydrogen bromide?</p>
      stem: "",
      options: [
        // EN: 1-bromopropane
        "",
        // EN: 2-bromopropane
        "",
        // EN: 1,2-dibromopropane
        "",
        // EN: propan-2-ol
        "",
      ],
      hints: [
        // EN: Which carbocation forms when H adds to the CH<sub>2</sub> end?
        "",
      ],
      // EN: <p>H adds to the CH<sub>2</sub> carbon, giving the secondary carbocation CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>. Br<sup>−</sup> bonds to it, giving 2-bromopropane, CH<sub>3</sub>CHBrCH<sub>3</sub>.</p>
      solution: "",
      misconception: {
        // EN (option A): 1-bromopropane forms through the primary carbocation, which is less stable. It is only the minor product.
        "0": "",
        // EN (option C): Two Br atoms add when the reagent is Br<sub>2</sub>. HBr adds one H and one Br.
        "2": "",
        // EN (option D): An alcohol forms with water and an acid catalyst, not with HBr.
        "3": "",
      },
    },

    // ── r3-4h-q045 · mcq · exam · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q045": {
      // EN: <p>Why is a tertiary carbocation more stable than a primary carbocation?</p>
      stem: "",
      options: [
        // EN: Its three alkyl groups withdraw electron density from the positive carbon.
        "",
        // EN: Its three alkyl groups release electron density towards the positive carbon, spreading the charge.
        "",
        // EN: It has more hydrogen atoms on the positive carbon to share the charge.
        "",
        // EN: It has a larger positive charge, so it attracts nucleophiles more strongly.
        "",
      ],
      hints: [
        // EN: Think about the inductive effect of alkyl groups.
        "",
      ],
      // EN: <p>Alkyl groups push electron density along their σ bonds towards C<sup>+</sup> (positive inductive effect). Three alkyl groups spread the positive charge more than one, so the tertiary carbocation is more stable.</p>
      solution: "",
      misconception: {
        // EN (option A): The direction is reversed. Alkyl groups are electron-releasing (positive inductive effect).
        "0": "",
        // EN (option C): A tertiary carbocation has no H atoms on the positive carbon. It is the alkyl groups that stabilize it.
        "2": "",
        // EN (option D): Every carbocation here carries a charge of +1. Stability comes from how well the charge is spread.
        "3": "",
      },
    },

    // ── r3-4h-q046 · short · exam · AHL · Reactivity 3.4.12 · 3 marks
    "r3-4h-q046": {
      // EN: <p>2-methylpropene, <span class="chem">CH2=C(CH3)2</span>, reacts with hydrogen chloride. Predict the major product and explain why it is formed.</p>
      stem: "",
      hints: [
        // EN: Draw both carbocations.
        "",
        // EN: Which one has more alkyl groups on C<sup>+</sup>?
        "",
      ],
      // EN: <p>Naming a rule earns nothing here; the marks are for the carbocation reasoning.</p>
      solution: "",
      // EN: <p>Major product: 2-chloro-2-methylpropane, (CH<sub>3</sub>)<sub>3</sub>CCl. When H adds to the CH<sub>2</sub> carbon, the tertiary carbocation (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> forms. The other carbocation would be primary, <sup>+</sup>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>. The tertiary carbocation is more stable because its three alkyl groups push electron density towards C<sup>+</sup> (positive inductive effect), so it forms preferentially and Cl<sup>−</sup> bonds to it.</p>
      answer: "",
      markscheme: [
        // EN: 2-chloro-2-methylpropane / (CH₃)₃CCl.
        "",
        // EN: Formed through the tertiary carbocation (CH₃)₃C⁺ (rather than the primary one).
        "",
        // EN: Tertiary carbocation more stable: three alkyl groups release electron density / positive inductive effect.
        "",
      ],
    },

    // ── r3-4h-q047 · mcq · exam · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q047": {
      // EN: <p>2-methylbut-2-ene, <span class="chem">(CH3)2C=CHCH3</span>, reacts with steam in the presence of an acid catalyst. What is the major product?</p>
      stem: "",
      options: [
        // EN: 3-methylbutan-2-ol
        "",
        // EN: 2-methylbutan-1-ol
        "",
        // EN: 2-methylbutan-2-ol
        "",
        // EN: 2-methylbutane
        "",
      ],
      hints: [
        // EN: Which carbon of the C=C carries two methyl groups?
        "",
        // EN: Put the + on that carbon. What type of carbocation is it?
        "",
      ],
      // EN: <p>H<sup>+</sup> adds to the CH carbon, leaving the + on the carbon bonded to two CH<sub>3</sub> groups and one CH<sub>2</sub>CH<sub>3</sub> group, a tertiary carbocation. Water bonds there: (CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub>, 2-methylbutan-2-ol.</p>
      solution: "",
      misconception: {
        // EN (option A): This forms through the secondary carbocation (H added to the C(CH<sub>3</sub>)<sub>2</sub> carbon). The tertiary carbocation is more stable.
        "0": "",
        // EN (option B): Neither carbon of the C=C is C1, so no primary alcohol can form here.
        "1": "",
        // EN (option D): Adding H<sub>2</sub> (hydrogenation) would give the alkane. Water adds H and OH.
        "3": "",
      },
    },

    // ── r3-4h-q048 · multi · challenge · AHL · Reactivity 3.4.12 · 1 mark
    "r3-4h-q048": {
      // EN: <p>But-1-ene reacts with hydrogen bromide. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: The major product is 2-bromobutane.
        "",
        // EN: The major product contains a chiral carbon atom.
        "",
        // EN: The major product forms as a racemic mixture, because Br<sup>−</sup> can attack the planar carbocation from either face.
        "",
        // EN: The major product forms through a primary carbocation.
        "",
        // EN: The minor product, 1-bromobutane, is chiral.
        "",
      ],
      hints: [
        // EN: Find the major product first.
        "",
        // EN: Does C2 of 2-bromobutane have four different groups? What shape is the carbocation?
        "",
      ],
      // EN: <p>H adds to C1, giving the secondary carbocation; Br<sup>−</sup> gives 2-bromobutane. C2 carries H, Br, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>, so it is chiral. The carbocation is planar, so both faces are attacked equally: a racemic mixture.</p>
      solution: "",
      misconception: {
        // EN (option D): The major product comes from the secondary carbocation, CH<sub>3</sub>C<sup>+</sup>HCH<sub>2</sub>CH<sub>3</sub>.
        "3": "",
        // EN (option E): In 1-bromobutane every carbon has at least two identical groups (two H atoms), so it has no chiral carbon.
        "4": "",
      },
    },

    // ── r3-4h-q049 · short · challenge · AHL · Reactivity 3.4.12 · 4 marks
    "r3-4h-q049": {
      // EN: <p>A chemist wants to make 2-methylpropan-2-ol from 2-methylpropene in two steps, with a halogenoalkane in between.</p><p>(a) State the reagents for each step and the halogenoalkane formed. (b) Identify the substitution mechanism in step 2 and explain your choice.</p>
      stem: "",
      hints: [
        // EN: Step 1 is an electrophilic addition to an unsymmetrical alkene.
        "",
        // EN: Classify the halogenoalkane before choosing SN1 or SN2.
        "",
      ],
      // EN: <p>Both steps go through the same tertiary carbocation, (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>. The direct route, steam with an acid catalyst, gives the same alcohol in one step.</p>
      solution: "",
      // EN: <p>(a) Step 1: HBr (or HCl) adds to 2-methylpropene, giving 2-bromo-2-methylpropane (major product, via the tertiary carbocation). Step 2: warm with aqueous NaOH (OH<sup>−</sup>), giving 2-methylpropan-2-ol. (b) SN1: the halogenoalkane is tertiary, so it forms a stable tertiary carbocation (inductive effect of three alkyl groups), and the crowded carbon blocks back-side attack.</p>
      answer: "",
      markscheme: [
        // EN: Step 1: HBr/HCl, giving 2-bromo- (or 2-chloro-) 2-methylpropane.
        "",
        // EN: Step 2: aqueous NaOH / OH⁻(aq) (warm).
        "",
        // EN: SN1.
        "",
        // EN: Tertiary halogenoalkane: stable tertiary carbocation / steric hindrance prevents SN2.
        "",
      ],
    },

    // ── r3-4h-q050 · mcq · foundation · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q050": {
      // EN: <p>What type of reaction occurs between benzene and a positively charged electrophile, E<sup>+</sup>?</p>
      stem: "",
      options: [
        // EN: Electrophilic substitution
        "",
        // EN: Electrophilic addition
        "",
        // EN: Nucleophilic substitution
        "",
        // EN: Radical substitution
        "",
      ],
      hints: [
        // EN: Benzene is electron-rich.
        "",
        // EN: What happens to the delocalized ring?
        "",
      ],
      // EN: <p>The electron-rich ring attacks the electrophile and then loses H<sup>+</sup>, restoring the ring: electrophilic substitution.</p>
      solution: "",
      misconception: {
        // EN (option B): Addition would destroy the delocalized ring. Benzene keeps it by swapping an H for E.
        "1": "",
        // EN (option C): Benzene is attacked by an electrophile (it donates the electrons), not by a nucleophile.
        "2": "",
        // EN (option D): E<sup>+</sup> is a charged species and the electrons move in pairs; no radicals are involved.
        "3": "",
      },
    },

    // ── r3-4h-q051 · mcq · foundation · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q051": {
      // EN: <p>Why does benzene undergo substitution rather than addition?</p>
      stem: "",
      options: [
        // EN: Benzene has no π electrons, so it cannot add.
        "",
        // EN: Substitution keeps the delocalized π system, which makes benzene especially stable.
        "",
        // EN: Addition would need a nucleophile, which benzene cannot provide.
        "",
        // EN: Benzene contains three separate C=C bonds that are too strong to break.
        "",
      ],
      hints: [
        // EN: Think about the stability that delocalization gives (Structure 2.2).
        "",
      ],
      // EN: <p>Delocalization makes benzene more stable than a ring with three separate C=C bonds. Addition would lose this stability; substitution restores the delocalized ring in the final step.</p>
      solution: "",
      misconception: {
        // EN (option A): Benzene has six delocalized π electrons. They are what the electrophile is attracted to.
        "0": "",
        // EN (option C): The ring itself provides the electron pair. The problem with addition is losing delocalization.
        "2": "",
        // EN (option D): Benzene does not contain separate C=C bonds; its π electrons are delocalized over the whole ring.
        "3": "",
      },
    },

    // ── r3-4h-q052 · mcq · exam · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q052": {
      // EN: <p>Which statement describes the intermediate in the reaction of benzene with E<sup>+</sup>?</p>
      stem: "",
      options: [
        // EN: The ring of six delocalized π electrons is intact and E carries the positive charge.
        "",
        // EN: It is a negative ion, because benzene has gained a pair of electrons.
        "",
        // EN: One carbon is bonded to both H and E; the positive charge is delocalized over the other five carbons.
        "",
        // EN: It is a radical, because one electron from the ring moved to E.
        "",
      ],
      hints: [
        // EN: Two of the six π electrons are now in the C–E bond.
        "",
      ],
      // EN: <p>The intermediate has an sp<sup>3</sup> carbon bonded to H and E. Four π electrons and the + charge are spread over the other five carbons (the horseshoe).</p>
      solution: "",
      misconception: {
        // EN (option A): Two π electrons formed the C–E bond, so the full delocalized ring cannot be intact. Draw a horseshoe, not a full circle.
        "0": "",
        // EN (option B): Benzene gave a pair of electrons to E<sup>+</sup>, so the intermediate carries the + charge.
        "1": "",
        // EN (option D): A pair of electrons moved (a full curly arrow), so no unpaired electron is formed.
        "3": "",
      },
    },

    // ── r3-4h-q053 · short · exam · AHL · Reactivity 3.4.13 · 4 marks
    "r3-4h-q053": {
      // EN: <p>Describe the mechanism of the reaction between benzene and an electrophile E<sup>+</sup>. State what the curly arrows, the intermediate and the products would show.</p>
      stem: "",
      hints: [
        // EN: Three stages: attack, intermediate, restore the ring.
        "",
        // EN: Where does the H go?
        "",
      ],
      // EN: <p>A common lost mark: drawing a full circle in the intermediate. The carbon bonded to H and E is no longer part of the delocalized system.</p>
      solution: "",
      // EN: <p>A curly arrow goes from the delocalized π ring (inside the circle) to E<sup>+</sup>. The intermediate has E and H on the same carbon, with a horseshoe-shaped partial ring (open towards that carbon) and a + charge inside it. A curly arrow goes from the C–H bond back into the ring. The products are C<sub>6</sub>H<sub>5</sub>E and H<sup>+</sup>.</p>
      answer: "",
      markscheme: [
        // EN: Curly arrow from the delocalized ring / π electrons to E⁺.
        "",
        // EN: Intermediate: horseshoe (partial delocalization) with + charge, H and E on the same carbon.
        "",
        // EN: Curly arrow from the C–H bond into the ring.
        "",
        // EN: Products C₆H₅E and H⁺.
        "",
      ],
    },

    // ── r3-4h-q054 · mcq · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q054": {
      // EN: <p>In the nitration of benzene, a mixture of concentrated nitric acid and concentrated sulfuric acid is used. Which species is the electrophile that attacks the ring?</p>
      stem: "",
      options: [
        // EN: <span class="chem">NO<sub>2</sub><sup>+</sup><span></span></span>
        "",
        // EN: <span class="chem">NO<sub>3</sub><sup>−</sup><span></span></span>
        "",
        // EN: <span class="chem">HNO<sub>3</sub><span></span></span>
        "",
        // EN: <span class="chem">HSO<sub>4</sub><sup>−</sup><span></span></span>
        "",
      ],
      hints: [
        // EN: An electrophile is attracted to electrons. Which species is positive?
        "",
      ],
      // EN: <p>The nitronium ion, NO<sub>2</sub><sup>+</sup>, forms in the acid mixture: <span class="chem">HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-</span>. It attacks the ring as E<sup>+</sup>. The product is nitrobenzene, C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub>.</p>
      solution: "",
      misconception: {
        // EN (option B): The nitrate ion is negative. It would be repelled by the electron-rich ring, not attracted to it.
        "1": "",
        // EN (option C): Nitric acid is a neutral molecule. In the mixture it is converted into a positive ion that is a much stronger electrophile.
        "2": "",
        // EN (option D): The hydrogensulfate ion is negative. In the last step it can take the H<sup>+</sup> released by the intermediate.
        "3": "",
      },
    },

    // ── r3-4h-q055 · order · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q055": {
      // EN: <p>Put these events in the nitration of benzene in order.</p>
      stem: "",
      options: [
        // EN: Concentrated sulfuric acid reacts with nitric acid to produce NO<sub>2</sub><sup>+</sup>.
        "",
        // EN: The delocalized π electrons of the ring attack NO<sub>2</sub><sup>+</sup>.
        "",
        // EN: A positively charged intermediate forms, with H and NO<sub>2</sub> on the same carbon.
        "",
        // EN: The C–H bond pair moves into the ring and H<sup>+</sup> is lost.
        "",
        // EN: Nitrobenzene forms and the delocalized ring is restored.
        "",
      ],
      hints: [
        // EN: The electrophile must exist before it can be attacked.
        "",
      ],
      // EN: <p>Form the electrophile → attack by the ring → intermediate → loss of H<sup>+</sup> → product with the ring restored.</p>
      solution: "",
    },

    // ── r3-4h-q056 · multi · challenge · AHL · Reactivity 3.4.13 · 1 mark
    "r3-4h-q056": {
      // EN: <p>Compare the reaction of benzene with E<sup>+</sup> and the reaction of ethene with HBr. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: In both, the first curly arrow starts at π electrons.
        "",
        // EN: In both, the intermediate carries a positive charge.
        "",
        // EN: In both, the final step is attack by a nucleophile on the intermediate.
        "",
        // EN: Both are addition reactions.
        "",
        // EN: In both, the organic reactant acts as a Lewis base in the first step.
        "",
      ],
      hints: [
        // EN: What does each intermediate do next?
        "",
      ],
      // EN: <p>Both start with π electrons attacking an electrophile (the organic molecule is the Lewis base) and give a positive intermediate. Then ethene's carbocation adds Br<sup>−</sup> (addition), while benzene's intermediate loses H<sup>+</sup> (substitution).</p>
      solution: "",
      misconception: {
        // EN (option C): For benzene the final step is the loss of H<sup>+</sup> from the intermediate, which restores the ring. No nucleophile adds.
        "2": "",
        // EN (option D): Benzene undergoes substitution: E replaces H.
        "3": "",
      },
    },

  }
});
