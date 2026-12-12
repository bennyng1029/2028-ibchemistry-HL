/* r3-1 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-1', {
  strings: {

    // page title (browser tab)
    "3.1 Proton transfer reactions | IB Chem Lab": "",

    // Proton transfer reactions > page header > p
    "Reactivity 3.1": "",

    // Proton transfer reactions > page header > h1
    "Proton transfer reactions": "",

    // Proton transfer reactions > page header > span
    "What happens when protons are transferred?": "",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "",

    // What you need to be able to do > h2
    "What you need to be able to do": "",

    // What you need to be able to do > p
    "This page covers the part of Reactivity 3.1 that SL and HL students share. Tick each one when you can do it without looking at your notes.": "",

    // What you need to be able to do > checklist > span
    "Deduce the Brønsted–Lowry acid and the Brønsted–Lowry base in a reaction.": "",

    // What you need to be able to do > checklist > span
    "Deduce the conjugate acid or the conjugate base of a species, and pick out both conjugate pairs in an equation.": "",

    // What you need to be able to do > checklist > span
    "Write equations that show an amphiprotic species, such as water or the hydrogencarbonate ion, acting as an acid and as a base.": "",

    // What you need to be able to do > checklist > span
    "Calculate pH from [H<sup>+</sup>] and [H<sup>+</sup>] from pH, and explain that one pH unit is a tenfold change in [H<sup>+</sup>].": "",

    // What you need to be able to do > checklist > span
    "Describe how to measure pH with a pH meter and with universal indicator.": "",

    // What you need to be able to do > checklist > span
    "Recognize that <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> at 298 K, and use it to find the pH of a strong base solution.": "",

    // What you need to be able to do > checklist > span
    "Explain the difference between strong and weak acids and bases in terms of the extent of ionization, and name the common strong acids and bases.": "",

    // What you need to be able to do > checklist > span
    "Describe how pH, conductivity and rate of reaction distinguish a strong acid from a weak acid of the same concentration.": "",

    // What you need to be able to do > checklist > span
    "Write equations for the reactions of acids with metal oxides, metal hydroxides, carbonates and hydrogencarbonates.": "",

    // What you need to be able to do > checklist > span
    "Sketch and interpret the pH curve for a strong acid–strong base titration, including the starting pH and the equivalence point.": "",

    // What you need to be able to do > p
    "HL students: pOH, <i>K</i><sub>a</sub> and <i>K</i><sub>b</sub>, salt solutions, pH curves with weak acids and bases, indicators and buffers are on the <a href=\"r3-1h.html\">Additional HL page for 3.1</a>.": "",

    // Brønsted–Lowry acids and bases > data-toc attribute
    // Brønsted–Lowry acids and bases > h2
    "Brønsted–Lowry acids and bases": "",

    // Brønsted–Lowry acids and bases > p
    "A hydrogen atom is one proton and one electron. Take the electron away and a bare proton is left: H<sup>+</sup>. So when chemists talk about a “proton” in acid–base chemistry, they mean an H<sup>+</sup> ion.": "",

    // Brønsted–Lowry acids and bases > p
    "In the Brønsted–Lowry model, an acid–base reaction is the <em>transfer</em> of a proton from one species to another.": "",

    // Brønsted–Lowry acids and bases > li
    "A <dfn data-def=\"A proton (H+) donor.\">Brønsted–Lowry acid</dfn> is a proton donor.": "",

    // Brønsted–Lowry acids and bases > data-def attribute
    "A proton (H+) donor.": "",

    // Brønsted–Lowry acids and bases > li
    "A <dfn data-def=\"A proton (H+) acceptor.\">Brønsted–Lowry base</dfn> is a proton acceptor.": "",

    // Brønsted–Lowry acids and bases > data-def attribute
    "A proton (H+) acceptor.": "",

    // Brønsted–Lowry acids and bases > p
    "To accept a proton, a base needs a lone pair of electrons. The proton bonds to that lone pair.": "",

    // Brønsted–Lowry acids and bases > aria-label attribute
    "Hydrogen chloride gives a proton to water. A curved arrow labelled H plus runs from H C l to H 2 O. The products are a chloride ion and a hydronium ion. H C l is labelled acid, proton donor. Water is labelled base, proton acceptor.": "",

    // Brønsted–Lowry acids and bases > figure label
    // Conjugate acid–base pairs > figure label
    // Strong and weak acids and bases > figure label
    // pH curves for strong acid–strong base titrations > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "acid": "",

    // Brønsted–Lowry acids and bases > figure label
    "proton donor": "",

    // Brønsted–Lowry acids and bases > figure label
    // Conjugate acid–base pairs > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "base": "",

    // Brønsted–Lowry acids and bases > figure label
    "proton acceptor": "",

    // Brønsted–Lowry acids and bases > figure label
    "lost H⁺": "",

    // Brønsted–Lowry acids and bases > figure label
    "gained H⁺": "",

    // Brønsted–Lowry acids and bases > figcaption
    "Hydrogen chloride dissolving in water. The proton moves from HCl to a lone pair on the oxygen atom of water.": "",

    // Brønsted–Lowry acids and bases > p
    "The product <span class=\"chem\">H3O+</span> is the <dfn data-def=\"H3O+, a water molecule that has accepted a proton. It is how a proton exists in aqueous solution.\">hydronium ion</dfn> (also called the oxonium ion). A bare proton never floats free in water: it is always attached to a water molecule. So <span class=\"chem\">H+(aq)</span> and <span class=\"chem\">H3O+(aq)</span> mean the same thing, and you may use either.": "",

    // Brønsted–Lowry acids and bases > data-def attribute
    "H3O+, a water molecule that has accepted a proton. It is how a proton exists in aqueous solution.": "",

    // Brønsted–Lowry acids and bases > h3
    "Finding the acid and the base": "",

    // Brønsted–Lowry acids and bases > p
    "Follow the proton. Compare each species on the left with the species on the right that has one H<sup>+</sup> more or one H<sup>+</sup> fewer.": "",

    // Brønsted–Lowry acids and bases > p
    "<span class=\"chem\">NH3</span> becomes <span class=\"chem\">NH4+</span>: it gained a proton, so it is the base. <span class=\"chem\">H2O</span> becomes <span class=\"chem\">OH-</span>: it lost a proton, so here water is the acid.": "",

    // Brønsted–Lowry acids and bases > p
    "Proton transfer does not need water. Hydrogen chloride gas and ammonia gas react to form a white smoke of ammonium chloride. HCl donates a proton (acid) and <span class=\"chem\">NH3</span> accepts it (base).": "",

    // Brønsted–Lowry acids and bases > common mistake > p
    "A base does not have to contain OH. Ammonia, the carbonate ion and the oxide ion are all Brønsted–Lowry bases. What every base needs is a lone pair that can accept a proton.": "",

    // Brønsted–Lowry acids and bases > exam tip (shown in English + translation) > p
    "Definitions earn a mark only with the word <b>proton</b> (or H<sup>+</sup>): “acid: proton donor”, “base: proton acceptor”. To identify the acid in an equation, name the species, for example “<span class=\"chem\">H2O</span> is the acid because it donates a proton to <span class=\"chem\">NH3</span>”.": "",

    // Brønsted–Lowry acids and bases > not needed for IB > p
    "Lewis acids and bases (electron-pair acceptors and donors) are Additional HL, in Reactivity 3.4. The older Arrhenius definitions are not assessed.": "",

    // Brønsted–Lowry acids and bases > data-title attribute
    "Brønsted–Lowry acids and bases: quick check": "",

    // Conjugate acid–base pairs > data-toc attribute
    // Conjugate acid–base pairs > h2
    "Conjugate acid–base pairs": "",

    // Conjugate acid–base pairs > p
    "When an acid gives away its proton, what is left can take a proton back. So it is a base. Chemists call it the <dfn data-def=\"The species formed when an acid loses one proton.\">conjugate base</dfn> of the acid. In the same way, a base that has gained a proton becomes its <dfn data-def=\"The species formed when a base gains one proton.\">conjugate acid</dfn>.": "",

    // Conjugate acid–base pairs > data-def attribute
    "The species formed when an acid loses one proton.": "",

    // Conjugate acid–base pairs > data-def attribute
    "The species formed when a base gains one proton.": "",

    // Conjugate acid–base pairs > p
    "A <dfn data-def=\"Two species that differ by a single proton (H+).\">conjugate acid–base pair</dfn> is two species that differ by a single proton.": "",

    // Conjugate acid–base pairs > data-def attribute
    "Two species that differ by a single proton (H+).": "",

    // Conjugate acid–base pairs > table > caption
    "Some conjugate acid–base pairs": "",

    // Conjugate acid–base pairs > table > th
    "Acid": "",

    // Conjugate acid–base pairs > table > th
    "Conjugate base": "",

    // Conjugate acid–base pairs > table > th
    "What changed": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">HCl</span>": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">Cl-</span>": "",

    // Conjugate acid–base pairs > table > td
    "lost one H<sup>+</sup>: one H fewer and the charge falls by 1": "",

    // Conjugate acid–base pairs > table > td
    "lost one H<sup>+</sup>": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">OH-</span>": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">NH4+</span>": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">NH3</span>": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">CH3COOH</span>": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">CH3COO-</span>": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">HCO3-</span>": "",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">CO3^2-</span>": "",

    // Conjugate acid–base pairs > p
    "Every Brønsted–Lowry reaction has <b>two</b> conjugate pairs, one on each side of the reaction. The acid on the left pairs with a base on the right. The base on the left pairs with an acid on the right.": "",

    // Conjugate acid–base pairs > li
    "<span class=\"chem\">CH3COOH</span> (acid) and <span class=\"chem\">CH3COO-</span> (its conjugate base)": "",

    // Conjugate acid–base pairs > li
    "<span class=\"chem\">H2O</span> (base) and <span class=\"chem\">H3O+</span> (its conjugate acid)": "",

    // Conjugate acid–base pairs > p
    "In the reverse reaction the roles swap round: <span class=\"chem\">H3O+</span> donates a proton to <span class=\"chem\">CH3COO-</span>. That is why the species on the right are called an acid and a base too.": "",

    // Conjugate acid–base pairs > aria-label attribute
    "The equation CH3COOH plus H2O in equilibrium with CH3COO minus plus H3O plus. A curved arrow shows H plus moving from CH3COOH to H2O. CH3COOH is the acid and CH3COO minus is its conjugate base: conjugate pair 1, joined by a solid bracket. H2O is the base and H3O plus is its conjugate acid: conjugate pair 2, joined by a dashed bracket.": "",

    // Conjugate acid–base pairs > figure label
    // Strong and weak acids and bases > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "conjugate base": "",

    // Conjugate acid–base pairs > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "conjugate acid": "",

    // Conjugate acid–base pairs > figure label
    "conjugate pair 1": "",

    // Conjugate acid–base pairs > figure label
    "conjugate pair 2": "",

    // Conjugate acid–base pairs > figcaption
    "Two conjugate pairs in one equation. Pair 1 (solid bracket): the acid and the base it becomes. Pair 2 (dashed bracket): the base and the acid it becomes. Each pair differs by one H<sup>+</sup>.": "",

    // Conjugate acid–base pairs > widget > data-title attribute
    "Conjugate pair finder": "",

    // Conjugate acid–base pairs > widget > figcaption
    "Choose a reaction. Pick a label, then tap the species it belongs to. Check your four labels; the widget then shows the two conjugate pairs.": "",

    // Conjugate acid–base pairs > common mistake > p
    "A conjugate pair is never two acids or two bases, and never the two reactants. If your “pair” has the same number of hydrogen atoms, or both species are on the same side of the arrow, it is not a pair. Remember the charge too: the conjugate base of <span class=\"chem\">HSO4-</span> is <span class=\"chem\">SO4^2-</span>, not <span class=\"chem\">SO4-</span>.": "",

    // Conjugate acid–base pairs > exam tip (shown in English + translation) > p
    "When asked to identify the conjugate pairs, give both, written as acid / base: “<span class=\"chem\">CH3COOH</span> / <span class=\"chem\">CH3COO-</span> and <span class=\"chem\">H3O+</span> / <span class=\"chem\">H2O</span>”. Both pairs must be correct for the mark.": "",

    // Conjugate acid–base pairs > data-title attribute
    "Conjugate pairs: quick check": "",

    // Amphiprotic species > data-toc attribute
    // Amphiprotic species > h2
    "Amphiprotic species": "",

    // Amphiprotic species > p
    "Look again at water. With HCl it accepted a proton. With <span class=\"chem\">NH3</span> it donated one. A species that can act both as a Brønsted–Lowry acid and as a Brønsted–Lowry base is <dfn data-def=\"Able to act both as a Brønsted–Lowry acid (proton donor) and as a Brønsted–Lowry base (proton acceptor).\">amphiprotic</dfn>.": "",

    // Amphiprotic species > data-def attribute
    "Able to act both as a Brønsted–Lowry acid (proton donor) and as a Brønsted–Lowry base (proton acceptor).": "",

    // Amphiprotic species > p
    "To be amphiprotic, a species needs two things: a hydrogen atom it can lose as H<sup>+</sup>, and a lone pair that can accept an H<sup>+</sup>.": "",

    // Amphiprotic species > h3
    "Common examples": "",

    // Amphiprotic species > li
    "<span class=\"small\">Water as an acid, then as a base</span> <span class=\"chem\">H2O + NH3 &lt;=&gt; OH- + NH4+</span><br> <span class=\"chem\">H2O + HNO3 -&gt; H3O+ + NO3-</span>": "",

    // Amphiprotic species > li
    "<span class=\"small\">Hydrogencarbonate as an acid, then as a base</span> <span class=\"chem\">HCO3- + OH- -&gt; CO3^2- + H2O</span><br> <span class=\"chem\">HCO3- + H3O+ -&gt; H2CO3 + H2O</span>": "",

    // Amphiprotic species > li
    "<span class=\"small\">Dihydrogenphosphate as an acid, then as a base</span> <span class=\"chem\">H2PO4- + OH- -&gt; HPO4^2- + H2O</span><br> <span class=\"chem\">H2PO4- + H3O+ -&gt; H3PO4 + H2O</span>": "",

    // Amphiprotic species > li
    "<span class=\"small\">An amino acid (glycine): the –COOH group donates, the –NH<sub>2</sub> group accepts</span> <span class=\"chem\">H2NCH2COOH + OH- -&gt; H2NCH2COO- + H2O</span><br> <span class=\"chem\">H2NCH2COOH + H3O+ -&gt;</span> <span class=\"chem\">H<sub>3</sub>N<sup>+</sup>CH<sub>2</sub>COOH</span> + <span class=\"chem\">H2O</span>": "",

    // Amphiprotic species > aria-label attribute
    "Two proton ladders. Top row: H2CO3, HCO3 minus and CO3 2 minus, joined by arrows that remove or add one H plus. H2CO3 can only donate, so it is an acid only. CO3 2 minus can only accept, so it is a base only. HCO3 minus is in the middle and can do both: it is amphiprotic. Bottom row: H3O plus, H2O and OH minus, with water in the middle as the amphiprotic species.": "",

    // Amphiprotic species > figure label
    "acid only": "",

    // Amphiprotic species > figure label
    "acid or base": "",

    // Amphiprotic species > figure label
    "base only": "",

    // Amphiprotic species > figcaption
    "Proton ladders. A solid arrow takes a proton away (the species acts as an acid); a dashed arrow adds one (it acts as a base). Only the species in the middle can go both ways, so only those are amphiprotic.": "",

    // Amphiprotic species > p
    "Water even reacts with itself. One molecule donates a proton and another accepts it. This happens to a tiny extent, and it is the reason pure water contains some ions (see <a href=\"#kw\"><i>K</i><sub>w</sub></a> below).": "",

    // Amphiprotic species > key idea > p
    "To show that a species is amphiprotic you need <b>two</b> equations: one where it donates a proton (to a base such as <span class=\"chem\">OH-</span>) and one where it accepts a proton (from an acid such as <span class=\"chem\">H3O+</span>).": "",

    // Amphiprotic species > common mistake > p
    "The carbonate ion, <span class=\"chem\">CO3^2-</span>, is not amphiprotic: it has no hydrogen to donate. The ammonium ion, <span class=\"chem\">NH4+</span>, is not amphiprotic either: it has no lone pair left to accept another proton.": "",

    // Amphiprotic species > not needed for IB > p
    "The broader word “amphoteric” (able to react as an acid and as a base, used for oxides such as aluminium oxide) is in Structure 3.1. You are not expected to argue about the difference between amphoteric and amphiprotic.": "",

    // Amphiprotic species > data-title attribute
    "Amphiprotic species: quick check": "",

    // The pH scale > data-toc attribute
    // The pH scale > h2
    "The pH scale": "",

    // The pH scale > p
    "The concentration of hydrogen ions in a solution can be anywhere from about 1 <span class=\"unit\">mol dm-3</span> down to 0.000 000 000 000 01 <span class=\"unit\">mol dm-3</span>. Numbers that small are awkward to compare. The pH scale turns them into simple numbers between about 0 and 14.": "",

    // The pH scale > equation > maths line
    "pH = −log<sub>10</sub>[H<sup>+</sup>] &nbsp;&nbsp;&nbsp; [H<sup>+</sup>] = 10<sup>−pH</sup>": "",

    // The pH scale > equation > dt
    // The pH scale > figure label
    // The pH scale > try it > data-label attribute
    // The ion product constant of water, Kw > table > th
    // The ion product constant of water, Kw > figure label
    // The ion product constant of water, Kw > try it > data-label attribute
    // pH curves for strong acid–strong base titrations > figure label
    // pH curves for strong acid–strong base titrations > try it > data-label attribute
    // widget string (assets/js/widgets-r3-1.js)
    "pH": "",

    // The pH scale > equation > dd
    "a number with no unit": "",

    // The pH scale > equation > dd
    "concentration of hydrogen ions (or <span class=\"chem\">H3O+</span>) <span class=\"unit\">mol dm-3</span>": "",

    // The pH scale > p
    "Three things follow from the minus sign and the logarithm.": "",

    // The pH scale > li
    "The <b>higher</b> the [H<sup>+</sup>], the <b>lower</b> the pH.": "",

    // The pH scale > li
    "A change of <b>one</b> pH unit is a <b>tenfold</b> change in [H<sup>+</sup>]. A solution of pH 3 has ten times the [H<sup>+</sup>] of one with pH 4, and 1000 times the [H<sup>+</sup>] of one with pH 6.": "",

    // The pH scale > li
    "At 298 K, acidic solutions have pH below 7, neutral solutions pH 7 and alkaline solutions pH above 7.": "",

    // The pH scale > data booklet note > p
    "pH = −log<sub>10</sub>[H<sup>+</sup>] and [H<sup>+</sup>] = 10<sup>−pH</sup> are in section 1 of the data booklet. You still need to be fluent with the log and 10<sup><i>x</i></sup> keys on your calculator.": "",

    // The pH scale > aria-label attribute
    "A vertical pH scale from 0 at the top to 14 at the bottom. Beside each even pH value is the hydrogen ion concentration, from 1 mol per dm cubed at pH 0 down to 10 to the minus 14 at pH 14. Everyday examples are placed at their typical pH: stomach acid about 1.5, lemon juice about 2.4, vinegar about 2.9, black coffee about 5.0, pure water 7.00, blood about 7.4, seawater about 8.1, household ammonia about 11.6 and bleach about 12.5. pH below 7 is acidic and pH above 7 is alkaline.": "",

    // The pH scale > figure label
    "[H⁺] / mol dm⁻³": "",

    // The pH scale > figure label
    "stomach acid": "",

    // The pH scale > figure label
    "lemon juice": "",

    // The pH scale > figure label
    "vinegar": "",

    // The pH scale > figure label
    "black coffee": "",

    // The pH scale > figure label
    "pure water, 7.00": "",

    // The pH scale > figure label
    "blood": "",

    // The pH scale > figure label
    "seawater": "",

    // The pH scale > figure label
    "household ammonia": "",

    // The pH scale > figure label
    "bleach": "",

    // The pH scale > figure label
    "acidic: pH below 7": "",

    // The pH scale > figure label
    "alkaline: pH above 7": "",

    // The pH scale > figcaption
    "The pH scale at 298 K, with typical (rounded) values for everyday solutions. Each step down the scale divides [H<sup>+</sup>] by 10 (the left column). Typical values vary from sample to sample.": "",

    // The pH scale > widget > data-title attribute
    "pH, [H+] and [OH−]": "",

    // The pH scale > widget > figcaption
    "Move the pH slider, or use the −1 and +1 buttons. Compare two solutions: the bars are drawn to an ordinary (linear) scale, so one pH unit makes one bar ten times longer than the other.": "",

    // The pH scale > worked example > h3
    "pH from [H<sup>+</sup>]": "",

    // The pH scale > worked example > p
    "Hydrochloric acid is a strong acid: every HCl molecule gives one H<sup>+</sup> ion. Calculate the pH of 0.0250 <span class=\"unit\">mol dm-3</span> hydrochloric acid.": "",

    // The pH scale > worked example > data-title attribute
    "Find [H+]": "",

    // The pH scale > worked example > p
    "A strong monoprotic acid is fully ionized, so [H<sup>+</sup>] equals the acid concentration.": "",

    // The pH scale > worked example > data-title attribute
    "Use the pH equation": "",

    // The pH scale > worked example > p
    "pH is minus the logarithm (base 10) of [H<sup>+</sup>].": "",

    // The pH scale > worked example > maths line
    "pH = −log<sub>10</sub>(0.0250) = 1.6020…": "",

    // The pH scale > worked example > data-title attribute
    "Round": "",

    // The pH scale > worked example > p
    "pH values are normally given to 2 decimal places.": "",

    // The pH scale > worked example > p
    "pH = 1.60": "",

    // The pH scale > try it > p
    "A sample of rainwater has [H<sup>+</sup>] = 3.7 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span>. Calculate its pH to 2 decimal places.": "",

    // The pH scale > try it > li
    "Use pH = −log<sub>10</sub>[H<sup>+</sup>]. Type the concentration into your calculator with the power of ten.": "",

    // The pH scale > try it > li
    "The answer lies between 3 and 4, because 3.7 × 10<sup>−4</sup> lies between 10<sup>−3</sup> and 10<sup>−4</sup>.": "",

    // The pH scale > try it > maths line
    "pH = −log<sub>10</sub>(3.7 × 10<sup>−4</sup>) = 3.4318… = 3.43": "",

    // The pH scale > worked example > data-kicker attribute
    "Worked example 2": "",

    // The pH scale > worked example > h3
    "[H<sup>+</sup>] from pH": "",

    // The pH scale > worked example > p
    "A soft drink has a pH of 4.35. Calculate [H<sup>+</sup>] in the drink.": "",

    // The pH scale > worked example > data-title attribute
    "Rearrange": "",

    // The pH scale > worked example > p
    "The inverse of “−log<sub>10</sub>” is “10 to the power of minus”.": "",

    // The pH scale > worked example > data-title attribute
    "Substitute": "",

    // The pH scale > worked example > p
    "Remember the minus sign in the power.": "",

    // The pH scale > worked example > p
    "A pH with 2 decimal places fixes [H<sup>+</sup>] to about 2 significant figures.": "",

    // The pH scale > worked example > p
    "[H<sup>+</sup>] = 4.5 × 10<sup>−5</sup> mol dm<sup>−3</sup>": "",

    // The pH scale > try it > p
    "A solution of baking soda in a cleaning product has a pH of 9.20. Calculate [H<sup>+</sup>].": "",

    // The pH scale > try it > li
    "Use [H<sup>+</sup>] = 10<sup>−pH</sup>.": "",

    // The pH scale > try it > li
    "The answer is between 10<sup>−9</sup> and 10<sup>−10</sup> <span class=\"unit\">mol dm-3</span>.": "",

    // The pH scale > h3
    "Dilution and the tenfold rule": "",

    // The pH scale > p
    "Dilute 10 cm<sup>3</sup> of a strong acid to 100 cm<sup>3</sup> with water. [H<sup>+</sup>] becomes ten times smaller, so the pH goes up by exactly 1. Dilute it by 100 times and the pH goes up by 2. Diluting an acid makes its pH move towards 7, but water alone can never take it past 7.": "",

    // The pH scale > h3
    "Measuring pH": "",

    // The pH scale > p
    "A <b>pH meter</b> has a glass electrode that you dip into the solution. It gives a reading to 1 or 2 decimal places. Calibrate it first with buffer solutions of known pH, and rinse the electrode with distilled water between samples.": "",

    // The pH scale > p
    "<b>Universal indicator</b> is a mixture of indicators that turns a range of colours across the pH scale: red in strong acid, through orange and yellow, green near neutral, to blue and purple in strong alkali. You compare the colour with a chart. It gives the pH only to about the nearest whole number, and it is hard to read in a coloured solution.": "",

    // The pH scale > common mistake > p
    "pH is not proportional to [H<sup>+</sup>]. A solution of pH 2 is not “twice as acidic” as one of pH 4: its [H<sup>+</sup>] is 10<sup>2</sup> = 100 times greater. And a lower pH means <em>more</em> H<sup>+</sup>, not less.": "",

    // The pH scale > exam tip (shown in English + translation) > p
    "Give pH values to 2 decimal places unless the question asks otherwise. Keep the unrounded [H<sup>+</sup>] in your calculator until the last step: rounding [H<sup>+</sup>] first can shift the second decimal place.": "",

    // The pH scale > data-title attribute
    "pH calculations: quick check": "",

    // The ion product constant of water, Kw > data-toc attribute
    "The ion product of water, Kw": "",

    // The ion product constant of water, Kw > h2
    "The ion product constant of water, <i>K</i><sub>w</sub>": "",

    // The ion product constant of water, Kw > p
    "Pure water ionizes very slightly, because water is amphiprotic.": "",

    // The ion product constant of water, Kw > p
    "The product of the two ion concentrations is a constant at a given temperature. It is called the <dfn data-def=\"Kw = [H+][OH−]. At 298 K its value is 1.00 × 10^−14.\">ion product constant of water</dfn>, <i>K</i><sub>w</sub>.": "",

    // The ion product constant of water, Kw > data-def attribute
    "Kw = [H+][OH−]. At 298 K its value is 1.00 × 10^−14.": "",

    // The ion product constant of water, Kw > equation > maths line
    "<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> at 298 K": "",

    // The ion product constant of water, Kw > equation > dt
    "<i>K</i><sub>w</sub>": "",

    // The ion product constant of water, Kw > equation > dd
    "ion product constant of water <span class=\"unit\">mol2 dm-6</span>": "",

    // The ion product constant of water, Kw > equation > dd
    "hydrogen ion concentration <span class=\"unit\">mol dm-3</span>": "",

    // The ion product constant of water, Kw > equation > dt
    "[OH<sup>−</sup>]": "",

    // The ion product constant of water, Kw > equation > dd
    "hydroxide ion concentration <span class=\"unit\">mol dm-3</span>": "",

    // The ion product constant of water, Kw > data booklet note > p
    "<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] is in section 1 of the data booklet, and its value, 1.00 × 10<sup>−14</sup> <span class=\"unit\">mol2 dm-6</span> at 298 K, is in section 2.": "",

    // The ion product constant of water, Kw > p
    "Because the product is fixed, [H<sup>+</sup>] and [OH<sup>−</sup>] are <b>inversely</b> related. Every aqueous solution contains both ions. If one goes up, the other must go down.": "",

    // The ion product constant of water, Kw > table > caption
    "[H<sup>+</sup>] and [OH<sup>−</sup>] at 298 K": "",

    // The ion product constant of water, Kw > table > th
    "Solution": "",

    // The ion product constant of water, Kw > table > th
    "[H<sup>+</sup>] / mol dm<sup>−3</sup>": "",

    // The ion product constant of water, Kw > table > th
    "[OH<sup>−</sup>] / mol dm<sup>−3</sup>": "",

    // The ion product constant of water, Kw > table > th
    // widget string (assets/js/widgets-r3-1.js)
    "acidic": "",

    // The ion product constant of water, Kw > table > th
    "neutral (pure water)": "",

    // The ion product constant of water, Kw > table > th
    // widget string (assets/js/widgets-r3-1.js)
    "alkaline": "",

    // The ion product constant of water, Kw > p
    "A solution is <b>neutral</b> when [H<sup>+</sup>] = [OH<sup>−</sup>]. At 298 K that happens at pH 7.00.": "",

    // The ion product constant of water, Kw > aria-label attribute
    "A graph of log of concentration against pH. The line for H plus falls from 10 to the 0 at pH 0 to 10 to the minus 14 at pH 14. The line for OH minus rises the other way. The lines cross at pH 7, where both concentrations are 10 to the minus 7. At pH 3, H plus is 10 to the minus 3 and OH minus is 10 to the minus 11: the two exponents add up to minus 14.": "",

    // The ion product constant of water, Kw > figure label
    "equal at pH 7": "",

    // The ion product constant of water, Kw > figure label
    "exponents add up to −14": "",

    // The ion product constant of water, Kw > figure label
    "acidic (pH below 7)": "",

    // The ion product constant of water, Kw > figure label
    "alkaline (pH above 7)": "",

    // The ion product constant of water, Kw > figure label
    "concentration / mol dm⁻³ (log scale)": "",

    // The ion product constant of water, Kw > figcaption
    "[H<sup>+</sup>] (solid line) and [OH<sup>−</sup>] (dashed line) on a logarithmic axis. They cross at pH 7, where the solution is neutral. At any pH the two exponents add up to −14, because [H<sup>+</sup>][OH<sup>−</sup>] = 10<sup>−14</sup>.": "",

    // The ion product constant of water, Kw > h3
    "pH of a strong base": "",

    // The ion product constant of water, Kw > p
    "A strong base gives you [OH<sup>−</sup>] directly. Use <i>K</i><sub>w</sub> to turn it into [H<sup>+</sup>], then find the pH.": "",

    // The ion product constant of water, Kw > worked example > h3
    "pH of a sodium hydroxide solution": "",

    // The ion product constant of water, Kw > worked example > p
    "Calculate the pH of 0.050 <span class=\"unit\">mol dm-3</span> sodium hydroxide solution at 298 K.": "",

    // The ion product constant of water, Kw > worked example > data-title attribute
    "Find [OH−]": "",

    // The ion product constant of water, Kw > worked example > p
    "NaOH is a strong base: each formula unit gives one OH<sup>−</sup> ion.": "",

    // The ion product constant of water, Kw > worked example > data-title attribute
    "Use Kw to find [H+]": "",

    // The ion product constant of water, Kw > worked example > p
    "[H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup>, so divide <i>K</i><sub>w</sub> by [OH<sup>−</sup>].": "",

    // The ion product constant of water, Kw > worked example > data-title attribute
    "Find the pH": "",

    // The ion product constant of water, Kw > worked example > p
    "Now it is an ordinary pH calculation.": "",

    // The ion product constant of water, Kw > worked example > maths line
    "pH = −log<sub>10</sub>(2.0 × 10<sup>−13</sup>) = 12.698…": "",

    // The ion product constant of water, Kw > worked example > data-title attribute
    "Round and check": "",

    // The ion product constant of water, Kw > worked example > data-label attribute
    "Check": "",

    // The ion product constant of water, Kw > worked example > p
    "An alkali must have pH above 7. To 2 decimal places:": "",

    // The ion product constant of water, Kw > worked example > p
    "pH = 12.70": "",

    // The ion product constant of water, Kw > try it > p
    "Calculate the pH of 0.0080 <span class=\"unit\">mol dm-3</span> potassium hydroxide solution at 298 K.": "",

    // The ion product constant of water, Kw > try it > li
    "KOH is a strong base, so [OH<sup>−</sup>] = 0.0080 <span class=\"unit\">mol dm-3</span>.": "",

    // The ion product constant of water, Kw > try it > li
    "[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0080. Then take −log<sub>10</sub>.": "",

    // The ion product constant of water, Kw > try it > maths line
    "pH = −log<sub>10</sub>(1.25 × 10<sup>−12</sup>) = 11.90": "",

    // The ion product constant of water, Kw > try it > p
    "A sample of vinegar has a pH of 3.20 at 298 K. Calculate the concentration of hydroxide ions in it.": "",

    // The ion product constant of water, Kw > try it > li
    "First find [H<sup>+</sup>] = 10<sup>−3.20</sup>.": "",

    // The ion product constant of water, Kw > try it > li
    "Then [OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>]. The answer is very small, because the solution is acidic.": "",

    // The ion product constant of water, Kw > common mistake > p
    "An acidic solution still contains OH<sup>−</sup> ions, and an alkaline one still contains H<sup>+</sup> ions. “Acidic” means [H<sup>+</sup>] &gt; [OH<sup>−</sup>], not that there is no OH<sup>−</sup>.": "",

    // The ion product constant of water, Kw > not needed for IB > p
    "pOH and the shortcut pH + pOH = 14 are Additional HL (Reactivity 3.1.9). At SL, go through [H<sup>+</sup>] = <i>K</i><sub>w</sub> / [OH<sup>−</sup>] as above. <i>K</i><sub>w</sub> changes with temperature (an equilibrium idea from Reactivity 2.3), so 1.00 × 10<sup>−14</sup> and “neutral = pH 7” hold only at 298 K.": "",

    // The ion product constant of water, Kw > data-title attribute
    "Kw: quick check": "",

    // Strong and weak acids and bases > data-toc attribute
    // Strong and weak acids and bases > h2
    "Strong and weak acids and bases": "",

    // Strong and weak acids and bases > p
    "Acids differ in how much of the acid ionizes when it dissolves in water. This is called the <b>extent of ionization</b>.": "",

    // Strong and weak acids and bases > li
    "A <dfn data-def=\"An acid that is completely ionized in aqueous solution.\">strong acid</dfn> ionizes completely in water. The reaction goes to completion, so the equation has a single arrow.": "",

    // Strong and weak acids and bases > data-def attribute
    "An acid that is completely ionized in aqueous solution.": "",

    // Strong and weak acids and bases > li
    "A <dfn data-def=\"An acid that is only partially ionized in aqueous solution; an equilibrium is set up.\">weak acid</dfn> ionizes only partly. An equilibrium is set up, and most of the acid stays as un-ionized molecules.": "",

    // Strong and weak acids and bases > data-def attribute
    "An acid that is only partially ionized in aqueous solution; an equilibrium is set up.": "",

    // Strong and weak acids and bases > p
    "Bases are the same. A <dfn data-def=\"A base that is completely ionized (dissociated) in aqueous solution.\">strong base</dfn> such as sodium hydroxide is fully ionized. A <dfn data-def=\"A base that is only partially ionized in aqueous solution; an equilibrium is set up.\">weak base</dfn> such as ammonia reacts with water only partly.": "",

    // Strong and weak acids and bases > data-def attribute
    "A base that is completely ionized (dissociated) in aqueous solution.": "",

    // Strong and weak acids and bases > data-def attribute
    "A base that is only partially ionized in aqueous solution; an equilibrium is set up.": "",

    // Strong and weak acids and bases > p
    "The words “ionization” and “dissociation” are used for the same thing here.": "",

    // Strong and weak acids and bases > table > caption
    "Acids and bases to know": "",

    // Strong and weak acids and bases > table > th
    "Strong": "",

    // Strong and weak acids and bases > table > th
    "Weak (examples)": "",

    // Strong and weak acids and bases > table > th
    "Acids": "",

    // Strong and weak acids and bases > table > td
    "hydrochloric <span class=\"chem\">HCl</span>, hydrobromic <span class=\"chem\">HBr</span>, hydroiodic <span class=\"chem\">HI</span>, nitric <span class=\"chem\">HNO3</span>, sulfuric <span class=\"chem\">H2SO4</span> (its first proton)": "",

    // Strong and weak acids and bases > table > td
    "ethanoic acid <span class=\"chem\">CH3COOH</span> and other carboxylic acids, carbonic acid <span class=\"chem\">H2CO3</span>": "",

    // Strong and weak acids and bases > table > th
    "Bases": "",

    // Strong and weak acids and bases > table > td
    "group 1 hydroxides: <span class=\"chem\">LiOH</span>, <span class=\"chem\">NaOH</span>, <span class=\"chem\">KOH</span>": "",

    // Strong and weak acids and bases > table > td
    "ammonia <span class=\"chem\">NH3</span>, amines such as <span class=\"chem\">CH3NH2</span>": "",

    // Strong and weak acids and bases > h3
    "Strong is not the same as concentrated": "",

    // Strong and weak acids and bases > p
    "<b>Strength</b> tells you the extent of ionization: what fraction of the acid has given away its proton. <b>Concentration</b> tells you how much acid is dissolved per dm<sup>3</sup>. You can have a dilute solution of a strong acid (0.001 <span class=\"unit\">mol dm-3</span> HCl) or a concentrated solution of a weak acid (glacial ethanoic acid). The dilute strong acid can even have the higher pH.": "",

    // Strong and weak acids and bases > widget > data-title attribute
    "Strong and weak at the same concentration": "",

    // Strong and weak acids and bases > widget > figcaption
    "Both beakers hold the same concentration. The particle picture shows the proportion that is ionized (water molecules are left out). Change the concentration: the pH values change, but the strong one always has the far higher ion concentration.": "",

    // Strong and weak acids and bases > aria-label attribute
    "A ladder of five conjugate acid–base pairs. Acids from strongest at the top to weakest at the bottom: HCl, H3O plus, CH3COOH, NH4 plus, H2O. Their conjugate bases, from weakest at the top to strongest at the bottom: Cl minus, H2O, CH3COO minus, NH3, OH minus. The stronger the acid, the weaker its conjugate base.": "",

    // Strong and weak acids and bases > figure label
    "stronger acid": "",

    // Strong and weak acids and bases > figure label
    "stronger base": "",

    // Strong and weak acids and bases > figcaption
    "The stronger an acid, the weaker its conjugate base. Reading across a row: an acid gives up H<sup>+</sup> to become its conjugate base.": "",

    // Strong and weak acids and bases > h3
    "Telling them apart in the lab": "",

    // Strong and weak acids and bases > p
    "Compare solutions of the <b>same concentration</b>, for example 0.10 <span class=\"unit\">mol dm-3</span> HCl and 0.10 <span class=\"unit\">mol dm-3</span> <span class=\"chem\">CH3COOH</span>. The strong acid has a much higher [H<sup>+</sup>], and more ions in total.": "",

    // Strong and weak acids and bases > table > caption
    "Strong acid and weak acid of the same concentration": "",

    // Strong and weak acids and bases > table > th
    "Test": "",

    // Strong and weak acids and bases > table > th
    "Strong acid": "",

    // Strong and weak acids and bases > table > th
    "Weak acid": "",

    // Strong and weak acids and bases > table > th
    "Why": "",

    // Strong and weak acids and bases > table > th
    "pH (meter or universal indicator)": "",

    // Strong and weak acids and bases > table > td
    "lower": "",

    // Strong and weak acids and bases > table > td
    "higher": "",

    // Strong and weak acids and bases > table > td
    "higher [H<sup>+</sup>] in the strong acid": "",

    // Strong and weak acids and bases > table > th
    "electrical conductivity": "",

    // Strong and weak acids and bases > table > td
    "more ions carry the current": "",

    // Strong and weak acids and bases > table > th
    "rate with magnesium or calcium carbonate": "",

    // Strong and weak acids and bases > table > td
    "faster (more bubbles)": "",

    // Strong and weak acids and bases > table > td
    "slower": "",

    // Strong and weak acids and bases > table > td
    "higher [H<sup>+</sup>], so more frequent successful collisions": "",

    // Strong and weak acids and bases > table > th
    "total volume of gas with excess metal or carbonate": "",

    // Strong and weak acids and bases > table > td
    "same": "",

    // Strong and weak acids and bases > table > td
    "same amount of acid; the weak acid’s equilibrium shifts to release more H<sup>+</sup> as it is used up": "",

    // Strong and weak acids and bases > table > th
    "amount of alkali needed to neutralize it": "",

    // Strong and weak acids and bases > table > td
    "same amount of acid molecules to neutralize": "",

    // Strong and weak acids and bases > h3
    "Which way does an acid–base equilibrium lie?": "",

    // Strong and weak acids and bases > p
    "Every acid–base reaction has an acid on each side, competing to donate a proton. The equilibrium lies on the side of the <b>weaker</b> acid and the weaker base. For ethanoic acid in water, <span class=\"chem\">H3O+</span> is a stronger acid than <span class=\"chem\">CH3COOH</span>, so the equilibrium lies to the left: most of the acid stays as molecules. For HCl, <span class=\"chem\">H3O+</span> is the weaker acid, so the reaction goes all the way to the right. In general, the stronger an acid, the weaker its conjugate base: <span class=\"chem\">Cl-</span> has almost no tendency to take a proton back.": "",

    // Strong and weak acids and bases > common mistake > p
    "“A weak acid makes less hydrogen gas with magnesium” is wrong if the acid amounts are equal. It makes the same volume, just more slowly. Also, “strong” does not mean “concentrated”, and “weak” does not mean “dilute”.": "",

    // Strong and weak acids and bases > exam tip (shown in English + translation) > p
    "When you compare a strong and a weak acid, say “of the <b>same concentration</b>”, and link the observation to [H<sup>+</sup>] or to the number of ions: “HCl is completely ionized, so it has a higher [H<sup>+</sup>] than ethanoic acid of the same concentration. So it has a lower pH, a higher conductivity and reacts faster with magnesium.”": "",

    // Strong and weak acids and bases > not needed for IB > p
    "At SL, strength is qualitative. Calculating the pH of a weak acid or base with <i>K</i><sub>a</sub>, <i>K</i><sub>b</sub>, p<i>K</i><sub>a</sub> or p<i>K</i><sub>b</sub> is Additional HL (Reactivity 3.1.10–3.1.11). Do not treat <span class=\"chem\">H2SO4</span> as giving two H<sup>+</sup> ions in a pH calculation unless the question tells you to.": "",

    // Strong and weak acids and bases > data-title attribute
    "Strong and weak: quick check": "",

    // Neutralization > data-toc attribute
    // Neutralization > h2
    "Neutralization": "",

    // Neutralization > p
    "An acid reacts with a base to form a <dfn data-def=\"An ionic compound formed when the hydrogen of an acid is replaced by a metal ion or an ammonium ion.\">salt</dfn> and, usually, water. This is <dfn data-def=\"The reaction of an acid with a base to form a salt and (usually) water. In aqueous solution: H+(aq) + OH−(aq) → H2O(l).\">neutralization</dfn>. The reaction is exothermic.": "",

    // Neutralization > data-def attribute
    "An ionic compound formed when the hydrogen of an acid is replaced by a metal ion or an ammonium ion.": "",

    // Neutralization > data-def attribute
    "The reaction of an acid with a base to form a salt and (usually) water. In aqueous solution: H+(aq) + OH−(aq) → H2O(l).": "",

    // Neutralization > p
    "The salt is named from the metal (or ammonium) and the acid: hydrochloric acid gives <b>chlorides</b>, sulfuric acid gives <b>sulfates</b>, nitric acid gives <b>nitrates</b> and ethanoic acid gives <b>ethanoates</b>.": "",

    // Neutralization > aria-label attribute
    "A map of acid reactions. An acid reacts with a metal oxide to give a salt and water; with a metal hydroxide to give a salt and water; with a metal carbonate to give a salt, water and carbon dioxide; and with a metal hydrogencarbonate to give a salt, water and carbon dioxide. These four are neutralizations. A fifth, dashed arrow, acid with a reactive metal giving a salt and hydrogen, is a redox reaction and not a neutralization.": "",

    // Neutralization > figure label
    "an acid": "",

    // Neutralization > figure label
    "+ metal oxide": "",

    // Neutralization > figure label
    "gives salt + water": "",

    // Neutralization > figure label
    "+ metal hydroxide": "",

    // Neutralization > figure label
    "+ metal carbonate": "",

    // Neutralization > figure label
    "gives salt + water + CO₂": "",

    // Neutralization > figure label
    "+ metal hydrogencarbonate": "",

    // Neutralization > figure label
    "+ reactive metal": "",

    // Neutralization > figure label
    "gives salt + H₂: redox, not neutralization": "",

    // Neutralization > figcaption
    "What an acid does with each kind of base. The first four are neutralizations. Acid with a metal is a different kind of reaction (Reactivity 3.2).": "",

    // Neutralization > table > caption
    "The four reactions you must be able to write": "",

    // Neutralization > table > th
    "Acid +": "",

    // Neutralization > table > th
    "Products": "",

    // Neutralization > table > th
    "Example": "",

    // Neutralization > table > th
    "metal oxide": "",

    // Neutralization > table > td
    "salt + water": "",

    // Neutralization > table > td
    "<span class=\"chem\">CuO(s) + H2SO4(aq) -&gt; CuSO4(aq) + H2O(l)</span>": "",

    // Neutralization > table > th
    "metal hydroxide": "",

    // Neutralization > table > td
    "<span class=\"chem\">NaOH(aq) + HCl(aq) -&gt; NaCl(aq) + H2O(l)</span>": "",

    // Neutralization > table > th
    "metal carbonate": "",

    // Neutralization > table > td
    "salt + water + carbon dioxide": "",

    // Neutralization > table > td
    "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>": "",

    // Neutralization > table > th
    "metal hydrogencarbonate": "",

    // Neutralization > table > td
    "<span class=\"chem\">NaHCO3(s) + HCl(aq) -&gt; NaCl(aq) + H2O(l) + CO2(g)</span>": "",

    // Neutralization > p
    "Ammonia is a base too. It accepts the proton directly, so it forms an ammonium salt with no water: <span class=\"chem\">NH3(aq) + HNO3(aq) -&gt; NH4NO3(aq)</span>.": "",

    // Neutralization > h3
    "The ionic equation": "",

    // Neutralization > p
    "In a reaction between a strong acid and a strong base in solution, the metal ion and the acid’s anion do not change. They are <b>spectator ions</b>. Leave them out and every such reaction has the same ionic equation:": "",

    // Neutralization > p
    "For a carbonate the ionic equation is <span class=\"chem\">CO3^2-(aq) + 2H+(aq) -&gt; H2O(l) + CO2(g)</span>. Each one is a proton transfer: the base (<span class=\"chem\">OH-</span>, <span class=\"chem\">O^2-</span>, <span class=\"chem\">CO3^2-</span> or <span class=\"chem\">HCO3-</span>) accepts protons from the acid.": "",

    // Neutralization > worked example > h3
    "Writing a neutralization equation": "",

    // Neutralization > worked example > p
    "Formulate a balanced equation, with state symbols, for the reaction of nitric acid with solid calcium carbonate.": "",

    // Neutralization > worked example > data-title attribute
    "Name the products": "",

    // Neutralization > worked example > p
    "Acid + carbonate gives a salt, water and carbon dioxide. Nitric acid makes nitrates.": "",

    // Neutralization > worked example > maths line
    "calcium nitrate + water + carbon dioxide": "",

    // Neutralization > worked example > data-title attribute
    "Write the salt formula from the ion charges": "",

    // Neutralization > worked example > p
    "The charges must cancel: one <span class=\"chem\">Ca^2+</span> needs two <span class=\"chem\">NO3-</span>.": "",

    // Neutralization > worked example > maths line
    "<span class=\"chem\">Ca^2+</span> and <span class=\"chem\">NO3-</span> → <span class=\"chem\">Ca(NO3)2</span>": "",

    // Neutralization > worked example > data-title attribute
    "Write and balance": "",

    // Neutralization > worked example > p
    "The salt has two nitrate ions, so two <span class=\"chem\">HNO3</span> are needed. Then check H, C and O.": "",

    // Neutralization > worked example > data-title attribute
    "Add state symbols": "",

    // Neutralization > worked example > p
    "The salt is soluble, water is a liquid and carbon dioxide is a gas.": "",

    // Neutralization > worked example > p
    "<span class=\"chem\">CaCO3(s) + 2HNO3(aq) -&gt; Ca(NO3)2(aq) + H2O(l) + CO2(g)</span>": "",

    // Neutralization > common mistake > p
    "Acid + carbonate gives carbon dioxide, not hydrogen. Hydrogen comes from acid + a reactive metal, and that is a redox reaction (Reactivity 3.2), not a neutralization.": "",

    // Neutralization > exam tip (shown in English + translation) > p
    "Get the salt formula right first, from the ion charges, then balance. State symbols are needed only when the question asks for them. An ionic equation must balance in charge as well as in atoms.": "",

    // Neutralization > data-title attribute
    "Neutralization: quick check": "",

    // pH curves for strong acid–strong base titrations > data-toc attribute
    "pH curves": "",

    // pH curves for strong acid–strong base titrations > h2
    "pH curves for strong acid–strong base titrations": "",

    // pH curves for strong acid–strong base titrations > p
    "In a titration, a solution from a burette is added a little at a time to a measured volume of another solution in a conical flask. If you measure the pH after each addition, with a pH meter or a pH probe and data logger, and plot it against the volume added, you get a <dfn data-def=\"A graph of pH against the volume of titrant added during a titration.\">pH curve</dfn>.": "",

    // pH curves for strong acid–strong base titrations > data-def attribute
    "A graph of pH against the volume of titrant added during a titration.": "",

    // pH curves for strong acid–strong base titrations > p
    "The <dfn data-def=\"The point at which stoichiometrically equivalent amounts of acid and base have reacted.\">equivalence point</dfn> is the point at which the amounts of acid and base added are exactly enough to react with each other, as the equation says.": "",

    // pH curves for strong acid–strong base titrations > data-def attribute
    "The point at which stoichiometrically equivalent amounts of acid and base have reacted.": "",

    // pH curves for strong acid–strong base titrations > widget > data-title attribute
    "Titration curve: strong acid and strong base": "",

    // pH curves for strong acid–strong base titrations > widget > figcaption
    "Move the burette slider to add the solution. The readout gives the amount in excess and the pH. Try “acid added to base” to see the same curve upside down, and change a concentration to move the equivalence point.": "",

    // pH curves for strong acid–strong base titrations > aria-label attribute
    "Titration apparatus. A burette holding the base is clamped above a conical flask holding the acid. A tap controls the flow, one drop at a time. A pH probe dips into the flask and is wired to a pH meter that shows the pH.": "",

    // pH curves for strong acid–strong base titrations > figure label
    "pH meter": "",

    // pH curves for strong acid–strong base titrations > figure label
    "burette": "",

    // pH curves for strong acid–strong base titrations > figure label
    "(holds the base)": "",

    // pH curves for strong acid–strong base titrations > figure label
    "tap": "",

    // pH curves for strong acid–strong base titrations > figure label
    "one drop": "",

    // pH curves for strong acid–strong base titrations > figure label
    "at a time": "",

    // pH curves for strong acid–strong base titrations > figure label
    "conical flask": "",

    // pH curves for strong acid–strong base titrations > figure label
    "pH probe": "",

    // pH curves for strong acid–strong base titrations > figure label
    "swirl, or stir,": "",

    // pH curves for strong acid–strong base titrations > figure label
    "after each addition": "",

    // pH curves for strong acid–strong base titrations > figcaption
    "The apparatus for a titration with a pH meter. The reading on the meter, plotted against the volume from the burette, gives the pH curve.": "",

    // pH curves for strong acid–strong base titrations > h3
    "The features to know": "",

    // pH curves for strong acid–strong base titrations > p
    "For a strong acid in the flask with a strong base added (for example 25.00 cm<sup>3</sup> of 0.100 <span class=\"unit\">mol dm-3</span> HCl with 0.100 <span class=\"unit\">mol dm-3</span> NaOH):": "",

    // pH curves for strong acid–strong base titrations > li
    "<b>Intercept with the pH axis.</b> The curve starts at the pH of the acid alone: −log<sub>10</sub>(0.100) = 1.00.": "",

    // pH curves for strong acid–strong base titrations > li
    "<b>A slow rise.</b> Most of the H<sup>+</sup> is still there, so the pH climbs only slowly. Even when 90% of the acid has been neutralized (22.50 cm<sup>3</sup> of base), the pH has risen by only about 1.3 units, to 2.28.": "",

    // pH curves for strong acid–strong base titrations > li
    "<b>A steep, almost vertical section</b> around the equivalence point, from about pH 3 to about pH 11. One drop of base changes the pH by several units.": "",

    // pH curves for strong acid–strong base titrations > li
    "<b>The equivalence point</b> is in the middle of the vertical section, at pH 7.00 (at 298 K) and at the volume where amount of base = amount of acid: here 25.00 cm<sup>3</sup>.": "",

    // pH curves for strong acid–strong base titrations > li
    "<b>A flattening off</b> after the equivalence point, rising slowly towards the pH of the base itself (pH 13.00 for 0.100 <span class=\"unit\">mol dm-3</span> NaOH).": "",

    // pH curves for strong acid–strong base titrations > aria-label attribute
    "A sketch of the pH curve for 25.00 cubic centimetres of 0.100 mol per dm cubed hydrochloric acid titrated with 0.100 mol per dm cubed sodium hydroxide. The curve starts at pH 1.00 and rises slowly. It then rises almost vertically, from about pH 3 to about pH 11, around the equivalence point at 25.00 cubic centimetres and pH 7.00. After that it flattens and levels off near pH 13.": "",

    // pH curves for strong acid–strong base titrations > figure label
    "start: pH 1.00": "",

    // pH curves for strong acid–strong base titrations > figure label
    "slow rise": "",

    // pH curves for strong acid–strong base titrations > figure label
    "steep section,": "",

    // pH curves for strong acid–strong base titrations > figure label
    "pH 3 to 11": "",

    // pH curves for strong acid–strong base titrations > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "equivalence point": "",

    // pH curves for strong acid–strong base titrations > figure label
    "levels off near pH 13": "",

    // pH curves for strong acid–strong base titrations > figure label
    "volume of NaOH added / cm³": "",

    // pH curves for strong acid–strong base titrations > figcaption
    "The five features on one curve (25.00 cm<sup>3</sup> of 0.100 mol dm<sup>−3</sup> HCl with 0.100 mol dm<sup>−3</sup> NaOH). The equivalence point is the middle of the steep section.": "",

    // pH curves for strong acid–strong base titrations > p
    "The pH at the equivalence point is 7 because the solution then holds only a salt of a strong acid and a strong base, such as NaCl, in water.": "",

    // pH curves for strong acid–strong base titrations > p
    "If acid is added from the burette to a base in the flask, the curve has the same features upside down: it starts high, falls slowly, drops steeply through pH 7 at the equivalence point, and levels off at a low pH.": "",

    // pH curves for strong acid–strong base titrations > worked example > h3
    "Using a pH curve": "",

    // pH curves for strong acid–strong base titrations > worked example > p
    "25.00 cm<sup>3</sup> of hydrochloric acid is titrated with 0.100 <span class=\"unit\">mol dm-3</span> sodium hydroxide. The pH curve has its vertical section, and pH 7, at 21.60 cm<sup>3</sup>. Determine the concentration of the acid, and the pH at which the curve starts.": "",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Read the equivalence volume": "",

    // pH curves for strong acid–strong base titrations > worked example > p
    "The equivalence point is the middle of the steep section.": "",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Amount of base added": "",

    // pH curves for strong acid–strong base titrations > worked example > p
    "<i>n</i> = <i>cV</i>, with the volume in dm<sup>3</sup>.": "",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Use the 1 : 1 ratio": "",

    // pH curves for strong acid–strong base titrations > worked example > p
    "<span class=\"chem\">HCl + NaOH -&gt; NaCl + H2O</span>, so the amount of acid equals the amount of base.": "",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Concentration of the acid": "",

    // pH curves for strong acid–strong base titrations > worked example > p
    "Divide by the volume of acid in dm<sup>3</sup>.": "",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Starting pH": "",

    // pH curves for strong acid–strong base titrations > worked example > p
    "Before any base is added, [H<sup>+</sup>] equals the acid concentration (strong acid).": "",

    // pH curves for strong acid–strong base titrations > worked example > maths line
    "pH = −log<sub>10</sub>(0.0864) = 1.063… = <b>1.06</b>": "",

    // pH curves for strong acid–strong base titrations > worked example > p
    "c(HCl) = 0.0864 mol dm<sup>−3</sup>; the curve starts at pH 1.06": "",

    // pH curves for strong acid–strong base titrations > try it > p
    "20.00 cm<sup>3</sup> of nitric acid is titrated with 0.150 <span class=\"unit\">mol dm-3</span> potassium hydroxide. The equivalence point is at 16.80 cm<sup>3</sup>. Calculate the concentration of the nitric acid.": "",

    // pH curves for strong acid–strong base titrations > try it > li
    "Find the amount of KOH: <i>n</i> = <i>cV</i>, with <i>V</i> in dm<sup>3</sup>.": "",

    // pH curves for strong acid–strong base titrations > try it > li
    "<span class=\"chem\">HNO3 + KOH -&gt; KNO3 + H2O</span> is 1 : 1. Divide the amount of acid by 0.02000 dm<sup>3</sup>.": "",

    // pH curves for strong acid–strong base titrations > try it > p
    "Use your answer above. At what pH does the pH curve for this titration start?": "",

    // pH curves for strong acid–strong base titrations > try it > li
    "Nitric acid is a strong acid, so [H<sup>+</sup>] equals its concentration.": "",

    // pH curves for strong acid–strong base titrations > try it > li
    "pH = −log<sub>10</sub>(0.126). A concentration above 0.1 <span class=\"unit\">mol dm-3</span> gives a pH below 1.": "",

    // pH curves for strong acid–strong base titrations > try it > maths line
    "pH = −log<sub>10</sub>(0.126) = 0.8996… = 0.90": "",

    // pH curves for strong acid–strong base titrations > h3
    "Doing the titration well": "",

    // pH curves for strong acid–strong base titrations > li
    "Rinse the burette with the solution it will hold, and the pipette with the solution it will deliver. Rinse the conical flask with distilled water only.": "",

    // pH curves for strong acid–strong base titrations > li
    "Read the burette at the bottom of the meniscus, at eye level. A burette reading has an uncertainty of ±0.05 cm<sup>3</sup>, and a titre (the difference of two readings) ±0.10 cm<sup>3</sup>.": "",

    // pH curves for strong acid–strong base titrations > li
    "Add the solution drop by drop near the equivalence point, and swirl. Repeat until you have concordant titres (within 0.10 cm<sup>3</sup> of each other).": "",

    // pH curves for strong acid–strong base titrations > common mistake > p
    "The equivalence point is not where the curve starts to level off. It is the midpoint of the steep section. And the starting pH depends on the concentration of the acid: 0.0100 <span class=\"unit\">mol dm-3</span> HCl starts at pH 2.00, not 1.": "",

    // pH curves for strong acid–strong base titrations > exam tip (shown in English + translation) > p
    "A “sketch” of a pH curve earns marks for: the correct starting pH; a gradual rise; a vertical section at the equivalence volume; pH 7 at the equivalence point; and levelling off at a high pH. Label both axes: “pH” and “volume of base added / cm<sup>3</sup>”.": "",

    // pH curves for strong acid–strong base titrations > not needed for IB > p
    "Only monoprotic acids are assessed here, so no curves with two steps (such as <span class=\"chem\">H2SO4</span> or <span class=\"chem\">H3PO4</span>). Curves involving weak acids or weak bases, buffer regions, reading p<i>K</i><sub>a</sub> from a curve, and choosing an indicator are Additional HL (Reactivity 3.1.13–3.1.15).": "",

    // pH curves for strong acid–strong base titrations > data-title attribute
    "pH curves: quick check": "",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "",

    // Linking it up > p
    "These questions connect this topic to others, with short answers.": "",

    // Linking it up > h3
    "How does a titration find a concentration?": "",

    // Linking it up > p
    "A neutralization goes to completion in a known ratio. At the equivalence point, the amount of the base you added (<i>n</i> = <i>cV</i>) tells you the amount of acid in the flask, through the mole ratio in the equation. A pH curve or an indicator shows you when you have reached that point. (Reactivity 2.1)": "",

    // Linking it up > h3
    "Why does a weak acid form an equilibrium?": "",

    // Linking it up > p
    "The ionization of a weak acid is reversible: the conjugate base takes protons back. A dynamic equilibrium forms, with the forward and backward rates equal. When H<sup>+</sup> is removed by a metal or a base, the equilibrium shifts to the right and more acid ionizes, which is why the total amount of gas is the same as for a strong acid. (Reactivity 2.3)": "",

    // Linking it up > h3
    "How are oxides linked to acids and bases?": "",

    // Linking it up > p
    "Metal oxides are basic: their oxide ions accept protons, so they neutralize acids. Many non-metal oxides react with water to form acids, for example <span class=\"chem\">CO2</span> gives carbonic acid. This is behind acid rain and ocean acidification. (Structure 3.1)": "",

    // Linking it up > Additional HL > h3
    "Why are logarithmic scales useful for [H<sup>+</sup>]?": "",

    // Linking it up > Additional HL > p
    "[H<sup>+</sup>] spans about 14 powers of ten. A log scale squeezes this range into numbers from about 0 to 14, and makes a tenfold change look like a step of 1. Successive ionization energies (Structure 1.3) are plotted on a log scale for the same reason.": "",

    // Linking it up > Additional HL > h3
    "How are polyatomic anions related to common acids?": "",

    // Linking it up > Additional HL > p
    "Many polyatomic anions are conjugate bases of common acids: <span class=\"chem\">NO3-</span> of nitric acid, <span class=\"chem\">HSO4-</span> of sulfuric acid, <span class=\"chem\">CH3COO-</span> of ethanoic acid. The stronger the acid, the more stable (and the weaker as a base) its conjugate anion. (Structure 2.1)": "",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "",

    // Exam-style practice > p
    "Three sets, from first steps to level 7. Questions you have not yet answered correctly come first. All questions are original and written in the style of the IB papers.": "",

    // Exam-style practice > data-title attribute
    "Foundation: one idea at a time": "",

    // Exam-style practice > data-title attribute
    "Exam standard": "",

    // Exam-style practice > data-title attribute
    "Challenge: level 7": "",

    // Exam-style practice > p
    "<a class=\"btn\" href=\"../practice.html\">Open the practice arena</a>": "",

    // Where this topic continues > data-toc attribute
    "Next: Additional HL": "",

    // Where this topic continues > h2
    "Where this topic continues": "",

    // Where this topic continues > p
    "This is the end of the SL and HL core for Reactivity 3.1. SL students have now finished the topic.": "",

    // Where this topic continues > p
    "HL students continue on the Additional HL page. It covers pOH, <i>K</i><sub>a</sub>, <i>K</i><sub>b</sub>, p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub>, the pH of salt solutions, pH curves for all four combinations of strong and weak acids and bases, indicators, and buffer solutions.": "",

    // Where this topic continues > p
    "<a class=\"btn btn--primary\" href=\"r3-1h.html\">Go to 3.1 Additional HL</a>": "",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrogen chloride + water": "",

    // widget string (assets/js/widgets-r3-1.js)
    "HCl is a strong acid, so the arrow is one way. Water accepts the proton on a lone pair of its oxygen atom.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "ammonia + water": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Here water is the acid. The base comes first in this equation, so do not label by position.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "ethanoic acid + water": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Only the H of the –COOH group is donated. The three H atoms on the carbon stay put.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrogencarbonate + hydroxide": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Hydrogencarbonate acts as an acid here. Compare the next reaction, where it acts as a base: it is amphiprotic.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrogencarbonate + hydronium": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Hydrogencarbonate acts as a base here: it accepts a proton and becomes carbonic acid.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "dihydrogenphosphate + ammonia": "",

    // widget string (assets/js/widgets-r3-1.js)
    "No water is involved: a proton passes straight from one species to the other. When an ion loses H+, its charge becomes one more negative.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "methylamine + water": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Like ammonia, the amine accepts a proton on the lone pair of its nitrogen atom.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrogensulfate + carbonate": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Check the charges: {a} loses H<sup>+</sup> and becomes {b}; {c} gains H<sup>+</sup> and becomes {d}.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "nitric acid + sulfuric acid": "",

    // widget string (assets/js/widgets-r3-1.js)
    "A surprise: nitric acid is the base here. Sulfuric acid is the stronger acid and pushes a proton onto {f}. A species is an acid or a base only in a given reaction.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Reaction": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Choose a label": "",

    // widget string (assets/js/widgets-r3-1.js)
    "1. Choose a label. 2. Tap the species it belongs to. Tap again to remove it.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Labels placed": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Result": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Check my labels": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Show the answer": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Clear": "",

    // widget string (assets/js/widgets-r3-1.js)
    "{f}, labelled {role}": "",

    // widget string (assets/js/widgets-r3-1.js)
    "{f}, no label yet": "",

    // widget string (assets/js/widgets-r3-1.js)
    "(right)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "(not right)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Label all four species, then check.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Pair 1: {a} (acid) and {b} (its conjugate base). They differ by one H<sup>+</sup>.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Pair 2: {a} (conjugate acid) and {b} (the base it came from). They differ by one H<sup>+</sup>.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Place all four labels first.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Answer": "",

    // widget string (assets/js/widgets-r3-1.js)
    "All four are right.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Answer shown.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "4 out of 4 right.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "{n} out of 4 right.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Follow the proton. The species that loses H<sup>+</sup> on the left is the acid; what it becomes on the right is its conjugate base. The species that gains H<sup>+</sup> is the base; what it becomes is its conjugate acid.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "{n} out of 4 right. Change the labels marked “not right” and check again.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Choose…": "",

    // widget string (assets/js/widgets-r3-1.js)
    "stomach acid (about 1.5)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "lemon juice (about 2.4)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "vinegar (about 2.9)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "black coffee (about 5.0)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "pure water at 298 K (7.00)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "blood (about 7.4)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "seawater (about 8.1)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "household ammonia (about 11.6)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "bleach (about 12.5)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "pH of solution A": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Compare with solution B, pH": "",

    // widget string (assets/js/widgets-r3-1.js)
    "A: −1 pH": "",

    // widget string (assets/js/widgets-r3-1.js)
    "A: +1 pH": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Typical solution for A": "",

    // widget string (assets/js/widgets-r3-1.js)
    "A pH scale from 0 to 14 with markers for solutions A and B, and two bars drawn to a linear scale comparing their hydrogen ion concentrations": "",

    // widget string (assets/js/widgets-r3-1.js)
    "pH of A": "",

    // widget string (assets/js/widgets-r3-1.js)
    "[H+] in A": "",

    // widget string (assets/js/widgets-r3-1.js)
    "[OH−] in A": "",

    // widget string (assets/js/widgets-r3-1.js)
    "[H+] × [OH−]": "",

    // widget string (assets/js/widgets-r3-1.js)
    "A is": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Compared with B": "",

    // widget string (assets/js/widgets-r3-1.js)
    "neutral": "",

    // widget string (assets/js/widgets-r3-1.js)
    "[H⁺] drawn to a linear scale (longest bar = full width)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "too small to see": "",

    // widget string (assets/js/widgets-r3-1.js)
    "neutral: [H<sup>+</sup>] = [OH<sup>−</sup>]": "",

    // widget string (assets/js/widgets-r3-1.js)
    "acidic: [H<sup>+</sup>] &gt; [OH<sup>−</sup>]": "",

    // widget string (assets/js/widgets-r3-1.js)
    "alkaline: [OH<sup>−</sup>] &gt; [H<sup>+</sup>]": "",

    // widget string (assets/js/widgets-r3-1.js)
    "A and B have the same [H<sup>+</sup>].": "",

    // widget string (assets/js/widgets-r3-1.js)
    "A is {d} pH units lower, so its [H<sup>+</sup>] is 10<sup>{d}</sup> = {f} times that of B.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "A is {d} pH units higher, so its [H<sup>+</sup>] is 10<sup>{d}</sup> = {f} times smaller than that of B.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrochloric acid": "",

    // widget string (assets/js/widgets-r3-1.js)
    "ethanoic acid": "",

    // widget string (assets/js/widgets-r3-1.js)
    "sodium hydroxide": "",

    // widget string (assets/js/widgets-r3-1.js)
    "ammonia": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Compare": "",

    // widget string (assets/js/widgets-r3-1.js)
    "two acids": "",

    // widget string (assets/js/widgets-r3-1.js)
    "two bases": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Concentration of each": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Two beakers of the same concentration. The strong one is shown fully ionized; the weak one is shown mostly as un-ionized molecules with only a few ions.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "pH, strong": "",

    // widget string (assets/js/widgets-r3-1.js)
    "pH, weak": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Ionized, weak": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Conductivity, weak vs strong": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Also": "",

    // widget string (assets/js/widgets-r3-1.js)
    "strong: {name}": "",

    // widget string (assets/js/widgets-r3-1.js)
    "weak: {name}": "",

    // widget string (assets/js/widgets-r3-1.js)
    "all ionized": "",

    // widget string (assets/js/widgets-r3-1.js)
    "about 1 in {n} ionized": "",

    // widget string (assets/js/widgets-r3-1.js)
    "(at least one pair is drawn)": "",

    // widget string (assets/js/widgets-r3-1.js)
    "about {p}": "",

    // widget string (assets/js/widgets-r3-1.js)
    "about {n} times lower": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Rate with magnesium: faster for HCl (higher [H<sup>+</sup>]). Total volume of hydrogen with excess magnesium: the same, because the amounts of acid are equal.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Volume of acid needed to neutralize equal volumes: the same, because the amounts of base are equal.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "filled circle with + : H<sub>3</sub>O<sup>+</sup> ion": "",

    // widget string (assets/js/widgets-r3-1.js)
    "open circle with − : anion ({a} or {b})": "",

    // widget string (assets/js/widgets-r3-1.js)
    "double circle: un-ionized {f} molecule": "",

    // widget string (assets/js/widgets-r3-1.js)
    "filled circle with − : OH<sup>−</sup> ion": "",

    // widget string (assets/js/widgets-r3-1.js)
    "open circle with + : cation ({a} or {b})": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Set-up": "",

    // widget string (assets/js/widgets-r3-1.js)
    "base added to acid": "",

    // widget string (assets/js/widgets-r3-1.js)
    "acid added to base": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Flask: 25.00 cm³ of concentration": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Burette concentration": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Volume added from the burette": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Show the whole curve": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Go to the equivalence point": "",

    // widget string (assets/js/widgets-r3-1.js)
    "pH curve: pH from 0 to 14 against volume added from 0 to 50 cubic centimetres, with the current point and the equivalence point marked": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Volume added": "",

    // widget string (assets/js/widgets-r3-1.js)
    "In excess": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Stage": "",

    // widget string (assets/js/widgets-r3-1.js)
    "volume of {x} added / cm³": "",

    // widget string (assets/js/widgets-r3-1.js)
    "{v} cm³, pH 7.00": "",

    // widget string (assets/js/widgets-r3-1.js)
    "start: pH {p}": "",

    // widget string (assets/js/widgets-r3-1.js)
    "amount of {x} in the flask = {c} × 0.02500 = {n} mol": "",

    // widget string (assets/js/widgets-r3-1.js)
    "amount of {x} added = {c} × {v} = {n} mol": "",

    // widget string (assets/js/widgets-r3-1.js)
    "nothing": "",

    // widget string (assets/js/widgets-r3-1.js)
    "At the equivalence point. Only a salt and water are present, so pH = 7.00 at 298 K.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "neither in excess: the solution is neutral, pH = 7.00": "",

    // widget string (assets/js/widgets-r3-1.js)
    "excess {s} = {n} mol in {V} cm³": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Just before the equivalence point: on the steep section. One more drop changes the pH a lot.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Nothing added yet: the pH is that of the {x} alone.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Before the equivalence point: the {x} in the flask is in excess, so the pH changes slowly.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "Just past the equivalence point: still on the steep section.": "",

    // widget string (assets/js/widgets-r3-1.js)
    "After the equivalence point: the {x} from the burette is in excess, and the curve levels off.": "",

  }
});
