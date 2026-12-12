/* r2-2h — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-2h', {
  strings: {

    // page title (browser tab)
    "2.2 How fast? Additional HL | IB Chem Lab": "",

    // How fast? Additional HL > page header > p
    "Reactivity 2.2 · Additional HL": "",

    // How fast? Additional HL > page header > h1
    "How fast? Additional HL": "",

    // How fast? Additional HL > page header > span
    "How can the rate of a reaction be controlled?": "",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "",

    // What you need to be able to do > h2
    "What you need to be able to do": "",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain why a rate equation can only be found by experiment.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the orders and the rate equation from a table of initial rates.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "State what the order with respect to a reactant and the overall order mean.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Sketch and identify concentration–time and rate–concentration graphs for zero, first and second order.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate k, or a missing rate or concentration, from the rate equation.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the units of k from the overall order.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain that many reactions happen in elementary steps, and that the slowest step sets the rate.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Evaluate a proposed mechanism against the overall equation and the rate equation.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Recognize the intermediates (and any catalyst) in a mechanism.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Distinguish an intermediate from a transition state, and find both on an energy profile.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Sketch and interpret the energy profile of a multistep reaction, including the Ea of the rate-determining step.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the terms unimolecular, bimolecular and termolecular for an elementary step.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe how the rate constant changes with temperature.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Use a graph of ln k against 1/T to find the activation energy.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Find the activation energy from rate constants at two temperatures.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain what the Arrhenius factor A stands for, and find it from data.": "",

    // Before you start > data-toc attribute
    // Before you start > h2
    "Before you start": "",

    // Before you start > p
    "This page builds on the SL and HL core content of Reactivity 2.2. Check that you can do these things first. If one is not secure, go back to <a href=\"r2-2.html\">2.2 How fast? The rate of chemical change</a>.": "",

    // Before you start > li
    "Define the <strong>rate of reaction</strong> as the change in concentration of a reactant or product per unit time, in <span class=\"unit\">mol dm-3 s-1</span>.": "",

    // Before you start > li
    "Find a rate from the gradient of a <strong>tangent</strong> to a concentration–time graph. The <strong>initial rate</strong> is the gradient at time zero.": "",

    // Before you start > li
    "Explain that particles react only when they collide with energy of at least the <strong>activation energy</strong>, E<sub>a</sub>, and with the right orientation.": "",

    // Before you start > li
    "Use a <strong>Maxwell–Boltzmann</strong> curve to explain why a higher temperature gives a larger proportion of collisions with E ≥ E<sub>a</sub>.": "",

    // Before you start > li
    "Explain that a <strong>catalyst</strong> provides an alternative reaction pathway with a lower activation energy, and sketch a one-step energy profile with and without one.": "",

    // Before you start > p
    "The core page explains rate in words and pictures. This page makes it quantitative. It takes the <strong>rate equation</strong> first, because you need it to test a mechanism. Then it looks at <strong>mechanisms</strong> step by step, and finishes with the <strong>Arrhenius equation</strong>, which links the rate constant to temperature and activation energy.": "",

    // Rate equations come from experiments > data-toc attribute
    "Rate equations": "",

    // Rate equations come from experiments > h2
    "Rate equations come from experiments": "",

    // Rate equations come from experiments > p
    "For a reaction between A and B, the rate usually depends on the concentrations of the reactants. The <dfn data-def=\"An equation that shows how the rate depends on the concentration of each reactant: rate = k[A]^m[B]^n.\">rate equation</dfn> (or rate law) shows exactly how:": "",

    // Rate equations come from experiments > data-def attribute
    "An equation that shows how the rate depends on the concentration of each reactant: rate = k[A]^m[B]^n.": "",

    // Rate equations come from experiments > equation > maths line
    "rate = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>": "",

    // Rate equations come from experiments > equation > dt
    // widget string (assets/js/widgets-r2-2h.js)
    "rate": "",

    // Rate equations come from experiments > equation > dd
    "rate of reaction <span class=\"unit\">mol dm-3 s-1</span>": "",

    // Rate equations come from experiments > equation > dd
    "rate constant (its units depend on <i>m</i> + <i>n</i>)": "",

    // Rate equations come from experiments > equation > dd
    "concentrations of the reactants <span class=\"unit\">mol dm-3</span>": "",

    // Rate equations come from experiments > equation > dd
    "orders with respect to A and B (0, 1 or 2; no units)": "",

    // Rate equations come from experiments > p
    "The powers <i>m</i> and <i>n</i> are <strong>not</strong> the coefficients in the balanced equation. They depend on the mechanism, the series of steps by which the reaction really happens. You cannot see the mechanism in the equation, so the rate equation can only be found by experiment.": "",

    // Rate equations come from experiments > common mistake > p
    "Wrong idea: for <span class=\"chem\">2NO + 2H2 -&gt; N2 + 2H2O</span> the rate equation is rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>]<sup>2</sup>. In fact experiments give rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>]. Never write a rate equation from the coefficients. The one exception is a single elementary step, which you will meet in the mechanisms section.": "",

    // Rate equations come from experiments > h3
    "The initial-rates method": "",

    // Rate equations come from experiments > p
    "You run the reaction several times at the same temperature. Each time you change the starting concentration of <strong>one</strong> reactant and keep the others the same. You measure the <strong>initial rate</strong>, because at time zero you know every concentration exactly, and no product has yet built up.": "",

    // Rate equations come from experiments > li
    "Concentration × 2, rate unchanged: order 0 (2<sup>0</sup> = 1).": "",

    // Rate equations come from experiments > li
    "Concentration × 2, rate × 2: order 1 (2<sup>1</sup> = 2).": "",

    // Rate equations come from experiments > li
    "Concentration × 2, rate × 4: order 2 (2<sup>2</sup> = 4).": "",

    // Rate equations come from experiments > p
    "The factor is not always 2. If a concentration is tripled, a first-order rate triples and a second-order rate goes up 3<sup>2</sup> = 9 times.": "",

    // Rate equations come from experiments > widget > data-title attribute
    "Initial-rates explorer": "",

    // Rate equations come from experiments > widget > data-kicker attribute
    "Virtual experiment": "",

    // Rate equations come from experiments > widget > figcaption
    "Each mystery reaction has a hidden rate equation. Choose [A] and [B] and run an experiment. Change one concentration at a time, deduce both orders, then calculate k from any one experiment and choose its units. The rates are simulated and given to 3 significant figures.": "",

    // Rate equations come from experiments > aria-label attribute
    "Flow chart from initial-rate data to the rate equation and the rate constant: measure initial rates, compare two experiments that differ in one concentration, find each order from the factors, write the rate equation, then calculate k and its units.": "",

    // Rate equations come from experiments > figure label
    "Initial rates measured,": "",

    // Rate equations come from experiments > figure label
    "one concentration changed at a time": "",

    // Rate equations come from experiments > figure label
    "Choose two experiments in which": "",

    // Rate equations come from experiments > figure label
    "only one concentration differs": "",

    // Rate equations come from experiments > figure label
    "concentration factor → rate factor": "",

    // Rate equations come from experiments > figure label
    "e.g. ×2 gives ×4, so order 2": "",

    // Rate equations come from experiments > figure label
    "Write rate = k[A]ᵐ[B]ⁿ": "",

    // Rate equations come from experiments > figure label
    "leave out any reactant of order 0": "",

    // Rate equations come from experiments > figure label
    "k = rate ÷ ([A]ᵐ[B]ⁿ), from one run": "",

    // Rate equations come from experiments > figure label
    "units follow from the overall order": "",

    // Rate equations come from experiments > figure label
    "repeat for each reactant": "",

    // Rate equations come from experiments > figcaption
    "The method in five steps. Steps 2 and 3 are repeated for each reactant. Always say which two experiments you compared.": "",

    // Rate equations come from experiments > worked example > data-kicker attribute
    "Worked example 1": "",

    // Rate equations come from experiments > worked example > h3
    "A rate equation with three reactants": "",

    // Rate equations come from experiments > worked example > p
    "Propanone reacts with iodine in acid solution. The acid (<span class=\"chem\">H+</span>) is a catalyst.": "",

    // Rate equations come from experiments > worked example > p
    "<span class=\"chem\">CH3COCH3 + I2 -&gt; CH3COCH2I + HI</span>": "",

    // Rate equations come from experiments > worked example > table > caption
    "Initial rates at 25 °C (given data)": "",

    // Rate equations come from experiments > worked example > table > th
    // Rate equations come from experiments > try it > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "Experiment": "",

    // Rate equations come from experiments > worked example > table > th
    "[<span class=\"chem\">CH3COCH3</span>] / <span class=\"unit\">mol dm-3</span>": "",

    // Rate equations come from experiments > worked example > table > th
    "[<span class=\"chem\">I2</span>] / <span class=\"unit\">mol dm-3</span>": "",

    // Rate equations come from experiments > worked example > table > th
    "[<span class=\"chem\">H+</span>] / <span class=\"unit\">mol dm-3</span>": "",

    // Rate equations come from experiments > worked example > table > th
    // Rate equations come from experiments > try it > table > th
    "Initial rate / <span class=\"unit\">mol dm-3 s-1</span>": "",

    // Rate equations come from experiments > worked example > p
    "Deduce the order with respect to each reactant and the rate equation.": "",

    // Rate equations come from experiments > worked example > data-title attribute
    "Propanone: experiments 1 and 2": "",

    // Rate equations come from experiments > worked example > p
    "Only [propanone] changes between these two experiments.": "",

    // Rate equations come from experiments > worked example > maths line
    "[propanone] × 2; rate × (1.68 × 10<sup>−6</sup> ÷ 8.40 × 10<sup>−7</sup>) = × 2": "",

    // Rate equations come from experiments > worked example > maths line
    "2 = 2<sup>1</sup>, so <b>first order</b> in propanone": "",

    // Rate equations come from experiments > worked example > data-title attribute
    "Iodine: experiments 2 and 3": "",

    // Rate equations come from experiments > worked example > p
    "Only [<span class=\"chem\">I2</span>] changes between these two.": "",

    // Rate equations come from experiments > worked example > maths line
    "[I<sub>2</sub>] × 2; rate × 1 (no change)": "",

    // Rate equations come from experiments > worked example > maths line
    "1 = 2<sup>0</sup>, so <b>zero order</b> in iodine": "",

    // Rate equations come from experiments > worked example > data-title attribute
    "Acid: experiments 1 and 4": "",

    // Rate equations come from experiments > worked example > p
    "Only [<span class=\"chem\">H+</span>] changes. This time the factor is 3, not 2.": "",

    // Rate equations come from experiments > worked example > maths line
    "[H<sup>+</sup>] × 3; rate × (2.52 × 10<sup>−6</sup> ÷ 8.40 × 10<sup>−7</sup>) = × 3": "",

    // Rate equations come from experiments > worked example > maths line
    "3 = 3<sup>1</sup>, so <b>first order</b> in H<sup>+</sup>": "",

    // Rate equations come from experiments > worked example > data-title attribute
    "Write the rate equation": "",

    // Rate equations come from experiments > worked example > p
    "A zero-order reactant is left out, because [I<sub>2</sub>]<sup>0</sup> = 1.": "",

    // Rate equations come from experiments > worked example > maths line
    "rate = <i>k</i>[CH<sub>3</sub>COCH<sub>3</sub>][H<sup>+</sup>]": "",

    // Rate equations come from experiments > worked example > p
    "Iodine is in the overall equation but not in the rate equation. So iodine must react only in a fast step that comes after the slow step. The catalyst, <span class=\"chem\">H+</span>, does appear in the rate equation.": "",

    // Rate equations come from experiments > worked example > p
    "First order in propanone, zero order in iodine, first order in <span class=\"chem\">H+</span>: rate = <i>k</i>[CH<sub>3</sub>COCH<sub>3</sub>][H<sup>+</sup>], second order overall.": "",

    // Rate equations come from experiments > exam tip (shown in English + translation) > p
    "Show which two experiments you compared and the factor for the concentration and for the rate, for example “experiments 1 and 2: [A] doubles, rate doubles, so first order”. A bare order with no comparison can lose the mark.": "",

    // Rate equations come from experiments > try it > p
    "For the reaction of P with Q at constant temperature:": "",

    // Rate equations come from experiments > try it > table > caption
    "Initial rates (given data)": "",

    // Rate equations come from experiments > try it > table > th
    "[P] / <span class=\"unit\">mol dm-3</span>": "",

    // Rate equations come from experiments > try it > table > th
    "[Q] / <span class=\"unit\">mol dm-3</span>": "",

    // Rate equations come from experiments > try it > p
    "Calculate the initial rate when [P] = 0.25 <span class=\"unit\">mol dm-3</span> and [Q] = 0.40 <span class=\"unit\">mol dm-3</span>.": "",

    // Rate equations come from experiments > try it > li
    "Find the order in P from experiments 1 and 2, and the order in Q from experiments 1 and 3.": "",

    // Rate equations come from experiments > try it > li
    "The rate equation is rate = <i>k</i>[P]. Find <i>k</i> from experiment 1, or scale experiment 1: [P] goes from 0.10 to 0.25.": "",

    // Rate equations come from experiments > try it > maths line
    "[P] × 3, rate × 3: first order. [Q] × 2, rate × 1: zero order.": "",

    // Rate equations come from experiments > try it > maths line
    "rate = 2.0 × 10<sup>−3</sup> × 0.25 = <b>5.0 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b>": "",

    // Rate equations come from experiments > try it > p
    "[Q] = 0.40 makes no difference, because the reaction is zero order in Q.": "",

    // Rate equations come from experiments > not needed for IB > p
    "You do not need the “isolation method” or the term pseudo-first-order. You may be told that one reactant is in large excess, but you only need to use the data you are given.": "",

    // Rate equations come from experiments > data-title attribute
    "Rate equations: quick check": "",

    // Orders of reaction and their graphs > data-toc attribute
    "Orders and their graphs": "",

    // Orders of reaction and their graphs > h2
    "Orders of reaction and their graphs": "",

    // Orders of reaction and their graphs > p
    "The <dfn data-def=\"The exponent to which the concentration of that reactant is raised in the rate equation.\">order with respect to a reactant</dfn> is the power of its concentration in the rate equation. The <dfn data-def=\"The sum of the orders with respect to each reactant.\">overall order</dfn> is the sum of the orders. For rate = <i>k</i>[A]<sup>2</sup>[B], the reaction is second order in A, first order in B and third order overall.": "",

    // Orders of reaction and their graphs > data-def attribute
    "The exponent to which the concentration of that reactant is raised in the rate equation.": "",

    // Orders of reaction and their graphs > data-def attribute
    "The sum of the orders with respect to each reactant.": "",

    // Orders of reaction and their graphs > p
    "The order of a reactant can tell you how many particles of it take part in the rate-determining step. You will use this idea in the mechanisms section.": "",

    // Orders of reaction and their graphs > table > caption
    "The three orders you need, for one reactant A": "",

    // Orders of reaction and their graphs > table > th
    "Order": "",

    // Orders of reaction and their graphs > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "Rate equation": "",

    // Orders of reaction and their graphs > table > th
    "[A] × 2 makes the rate": "",

    // Orders of reaction and their graphs > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "[A]–time graph": "",

    // Orders of reaction and their graphs > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "Rate–[A] graph": "",

    // Orders of reaction and their graphs > table > td
    // The rate constant, k, and its units > table > td
    "rate = <i>k</i>": "",

    // Orders of reaction and their graphs > table > td
    "× 1 (no change)": "",

    // Orders of reaction and their graphs > table > td
    "straight line sloping down: constant gradient": "",

    // Orders of reaction and their graphs > table > td
    "horizontal straight line": "",

    // Orders of reaction and their graphs > table > td
    // The rate constant, k, and its units > table > td
    "rate = <i>k</i>[A]": "",

    // Orders of reaction and their graphs > table > td
    "curve; the gradient gets smaller as [A] falls": "",

    // Orders of reaction and their graphs > table > td
    // Orders of reaction and their graphs > figure label
    "straight line through the origin": "",

    // Orders of reaction and their graphs > table > td
    "rate = <i>k</i>[A]<sup>2</sup>": "",

    // Orders of reaction and their graphs > table > td
    "curve, steep at first, then levelling off with a long tail": "",

    // Orders of reaction and their graphs > table > td
    "upward curve (parabola) through the origin": "",

    // Orders of reaction and their graphs > aria-label attribute
    "Zero order: concentration against time on top and rate against concentration below. straight line down: constant gradient; horizontal line.": "",

    // Orders of reaction and their graphs > figure label
    "Zero order": "",

    // Orders of reaction and their graphs > figure label
    // The rate constant, k, and its units > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "rate = k": "",

    // Orders of reaction and their graphs > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "Time": "",

    // Orders of reaction and their graphs > figure label
    "straight line down: constant gradient": "",

    // Orders of reaction and their graphs > figure label
    "Rate": "",

    // Orders of reaction and their graphs > figure label
    "horizontal line": "",

    // Orders of reaction and their graphs > aria-label attribute
    "First order: concentration against time on top and rate against concentration below. curve: gradient falls as [A] falls; straight line through the origin.": "",

    // Orders of reaction and their graphs > figure label
    "First order": "",

    // Orders of reaction and their graphs > figure label
    // The rate constant, k, and its units > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "rate = k[A]": "",

    // Orders of reaction and their graphs > figure label
    "curve: gradient falls as [A] falls": "",

    // Orders of reaction and their graphs > aria-label attribute
    "Second order: concentration against time on top and rate against concentration below. steep, then a long shallow tail; curve through the origin, steepening.": "",

    // Orders of reaction and their graphs > figure label
    "Second order": "",

    // Orders of reaction and their graphs > figure label
    // The rate constant, k, and its units > figure label
    "rate = k[A]²": "",

    // Orders of reaction and their graphs > figure label
    "steep, then a long shallow tail": "",

    // Orders of reaction and their graphs > figure label
    "curve through the origin, steepening": "",

    // Orders of reaction and their graphs > figcaption
    "The same two graphs for each order. The rate–concentration graph is the one that shows the order directly: horizontal means 0, a straight line through the origin means 1, a curve that steepens means 2. The scales are qualitative.": "",

    // Orders of reaction and their graphs > widget > data-title attribute
    "Order graph gallery": "",

    // Orders of reaction and their graphs > widget > data-kicker attribute
    // Reaction mechanisms and the rate-determining step > widget > data-kicker attribute
    "Model": "",

    // Orders of reaction and their graphs > widget > figcaption
    "Choose an order and move the time slider. The dashed tangent on the [A]–time graph has a gradient equal to minus the rate. The same moment is marked on the rate–[A] graph. In this model k = 0.0200 in the units for each order, so all three rates are equal when [A] = 1.00 mol dm<sup>−3</sup>.": "",

    // Orders of reaction and their graphs > p
    "The two kinds of graph are linked. Each point on a rate–[A] graph is the gradient of a tangent to the [A]–time graph. A zero-order reaction has the same gradient all the way down, so it is a straight line until A runs out. In a first- or second-order reaction the gradient gets smaller as [A] falls, so the line curves.": "",

    // Orders of reaction and their graphs > common mistake > p
    "Two graphs are straight lines, and students swap them. A <strong>straight, sloping [A]–time</strong> line means zero order. A <strong>straight rate–[A]</strong> line through the origin means first order. Always read the axis labels first.": "",

    // Orders of reaction and their graphs > exam tip (shown in English + translation) > p
    "When you sketch, label both axes with quantity and unit, start a rate–[A] line at the origin for first and second order, and draw the second-order curve bending upwards. A sketch needs the right shape, not exact values.": "",

    // Orders of reaction and their graphs > try it > data-label attribute
    "Rate multiplied by": "",

    // Orders of reaction and their graphs > try it > p
    "A reaction is second order with respect to X. At constant temperature, [X] is tripled and nothing else changes. By what factor does the rate increase?": "",

    // Orders of reaction and their graphs > try it > li
    "The rate is proportional to [X]<sup>2</sup>.": "",

    // Orders of reaction and their graphs > try it > li
    "Raise the concentration factor to the power of the order.": "",

    // Orders of reaction and their graphs > try it > maths line
    "rate factor = 3<sup>2</sup> = <b>9</b>": "",

    // Orders of reaction and their graphs > not needed for IB > p
    "Only orders 0, 1 and 2 (whole numbers) are assessed. Half-life, integrated rate equations such as ln[A] = ln[A]<sub>0</sub> − <i>kt</i>, and straight-line plots of ln[A] or 1/[A] against time are not in the IB course. You only need concentration–time and rate–concentration graphs.": "",

    // Orders of reaction and their graphs > data-title attribute
    "Orders and graphs: quick check": "",

    // The rate constant, k, and its units > data-toc attribute
    "The rate constant k": "",

    // The rate constant, k, and its units > h2
    "The rate constant, <i>k</i>, and its units": "",

    // The rate constant, k, and its units > p
    "The <dfn data-def=\"The proportionality constant in the rate equation. It depends on temperature, and its units depend on the overall order.\">rate constant</dfn>, <i>k</i>, is the constant of proportionality in the rate equation. At a fixed temperature it stays the same whatever the concentrations. Change the temperature and <i>k</i> changes: for almost all reactions, <i>k</i> gets larger as the temperature rises. A catalyst also gives a larger <i>k</i>, because it provides a pathway with a lower E<sub>a</sub>.": "",

    // The rate constant, k, and its units > data-def attribute
    "The proportionality constant in the rate equation. It depends on temperature, and its units depend on the overall order.": "",

    // The rate constant, k, and its units > h3
    // widget string (assets/js/widgets-r2-2h.js)
    "Units of k": "",

    // The rate constant, k, and its units > p
    "The units are not given in the data booklet. Work them out each time: rearrange the rate equation for <i>k</i>, then put in the units of rate (<span class=\"unit\">mol dm-3 s-1</span>) and of each concentration (<span class=\"unit\">mol dm-3</span>).": "",

    // The rate constant, k, and its units > table > caption
    "Units of k for each overall order (time in seconds)": "",

    // The rate constant, k, and its units > table > th
    // The rate constant, k, and its units > figure label
    "Overall order": "",

    // The rate constant, k, and its units > table > th
    "Example rate equation": "",

    // The rate constant, k, and its units > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "Units of <i>k</i>": "",

    // The rate constant, k, and its units > table > td
    "<span class=\"unit\">mol dm-3 s-1</span>": "",

    // The rate constant, k, and its units > table > td
    "rate = <i>k</i>[A][B] or <i>k</i>[A]<sup>2</sup>": "",

    // The rate constant, k, and its units > table > td
    "<span class=\"unit\">dm3 mol-1 s-1</span>": "",

    // The rate constant, k, and its units > table > td
    "rate = <i>k</i>[A]<sup>2</sup>[B]": "",

    // The rate constant, k, and its units > table > td
    "<span class=\"unit\">dm6 mol-2 s-1</span>": "",

    // The rate constant, k, and its units > aria-label attribute
    "Ladder of units of the rate constant: order 0 mol dm⁻³ s⁻¹, order 1 s⁻¹, order 2 dm³ mol⁻¹ s⁻¹, order 3 dm⁶ mol⁻² s⁻¹; each step up one order divides by mol dm⁻³.": "",

    // The rate constant, k, and its units > figure label
    "Units of k (time in s)": "",

    // The rate constant, k, and its units > figure label
    "order 0": "",

    // The rate constant, k, and its units > figure label
    "mol dm⁻³ s⁻¹": "",

    // The rate constant, k, and its units > figure label
    "÷ mol dm⁻³": "",

    // The rate constant, k, and its units > figure label
    "order 1": "",

    // The rate constant, k, and its units > figure label
    "order 2": "",

    // The rate constant, k, and its units > figure label
    "dm³ mol⁻¹ s⁻¹": "",

    // The rate constant, k, and its units > figure label
    "order 3": "",

    // The rate constant, k, and its units > figure label
    "rate = k[A]²[B]": "",

    // The rate constant, k, and its units > figure label
    "dm⁶ mol⁻² s⁻¹": "",

    // The rate constant, k, and its units > figcaption
    "Each extra order divides the units of k by another <span class=\"unit\">mol dm-3</span>. Check any answer by putting your units back into the rate equation: you must get <span class=\"unit\">mol dm-3 s-1</span>.": "",

    // The rate constant, k, and its units > p
    "Each extra order adds one more <span class=\"unit\">dm3 mol-1</span>. If the time is in minutes, write <span class=\"unit\">min-1</span> in place of <span class=\"unit\">s-1</span>.": "",

    // The rate constant, k, and its units > worked example > data-kicker attribute
    "Worked example 2": "",

    // The rate constant, k, and its units > worked example > h3
    "The value and units of k": "",

    // The rate constant, k, and its units > worked example > p
    "For <span class=\"chem\">2NO + 2H2 -&gt; N2 + 2H2O</span>, rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>]. When [NO] = 0.0100 <span class=\"unit\">mol dm-3</span> and [H<sub>2</sub>] = 0.0100 <span class=\"unit\">mol dm-3</span>, the initial rate is 3.15 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span>. Calculate <i>k</i> and give its units.": "",

    // The rate constant, k, and its units > worked example > data-title attribute
    "Rearrange for k": "",

    // The rate constant, k, and its units > worked example > p
    "Make k the subject before you put in any numbers.": "",

    // The rate constant, k, and its units > worked example > maths line
    "<i>k</i> = rate ÷ ([NO]<sup>2</sup>[H<sub>2</sub>])": "",

    // The rate constant, k, and its units > worked example > data-title attribute
    "Substitute the values": "",

    // The rate constant, k, and its units > worked example > p
    "Square [NO], because the reaction is second order in NO.": "",

    // The rate constant, k, and its units > worked example > data-title attribute
    "Work out the units": "",

    // The rate constant, k, and its units > worked example > p
    "Do the same rearrangement with the units. The reaction is third order overall.": "",

    // The rate constant, k, and its units > worked example > maths line
    "units = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>3</sup>": "",

    // The rate constant, k, and its units > worked example > data-title attribute
    // The Arrhenius equation > worked example > data-title attribute
    "Give the answer": "",

    // The rate constant, k, and its units > worked example > p
    "The data have 3 significant figures.": "",

    // The rate constant, k, and its units > worked example > p
    "<i>k</i> = 31.5 <span class=\"unit\">dm6 mol-2 s-1</span> (the same as <span class=\"unit\">mol-2 dm6 s-1</span>).": "",

    // The rate constant, k, and its units > common mistake > p
    "A common slip is to write the units upside down, for example <span class=\"unit\">mol2 dm-6 s-1</span> for a third-order k. Check by putting your units back into the rate equation: you must get <span class=\"unit\">mol dm-3 s-1</span>.": "",

    // The rate constant, k, and its units > try it > p
    "A reaction has rate = <i>k</i>[A]<sup>2</sup>. When [A] = 0.0250 <span class=\"unit\">mol dm-3</span>, the rate is 4.50 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span>. Calculate the value of <i>k</i>.": "",

    // The rate constant, k, and its units > try it > li
    "<i>k</i> = rate ÷ [A]<sup>2</sup>.": "",

    // The rate constant, k, and its units > exam tip (shown in English + translation) > p
    "Markschemes accept any equivalent order of the units, so <span class=\"unit\">dm3 mol-1 s-1</span> and <span class=\"unit\">mol-1 dm3 s-1</span> both score. When a question asks for units, they usually carry their own mark.": "",

    // The rate constant, k, and its units > data-title attribute
    "The rate constant: quick check": "",

    // Reaction mechanisms and the rate-determining step > data-toc attribute
    "Mechanisms and the slow step": "",

    // Reaction mechanisms and the rate-determining step > h2
    "Reaction mechanisms and the rate-determining step": "",

    // Reaction mechanisms and the rate-determining step > p
    "Most reactions do not happen in one collision. They happen in a series of simple steps. Each one is an <dfn data-def=\"A single step in a reaction mechanism: one collision or one particle breaking apart.\">elementary step</dfn>. The full list of steps is the <dfn data-def=\"The series of elementary steps by which a reaction happens.\">reaction mechanism</dfn>.": "",

    // Reaction mechanisms and the rate-determining step > data-def attribute
    "A single step in a reaction mechanism: one collision or one particle breaking apart.": "",

    // Reaction mechanisms and the rate-determining step > data-def attribute
    "The series of elementary steps by which a reaction happens.": "",

    // Reaction mechanisms and the rate-determining step > p
    "The steps run at different speeds. The overall reaction cannot go faster than its slowest step, in the same way that a queue moves only as fast as its slowest checkout. The slowest step is the <dfn data-def=\"The slowest step in a mechanism. It determines the rate of the overall reaction.\">rate-determining step</dfn> (RDS).": "",

    // Reaction mechanisms and the rate-determining step > data-def attribute
    "The slowest step in a mechanism. It determines the rate of the overall reaction.": "",

    // Reaction mechanisms and the rate-determining step > h3
    "An example": "",

    // Reaction mechanisms and the rate-determining step > p
    "Below about 500 K, nitrogen dioxide and carbon monoxide react: <span class=\"chem\">NO2 + CO -&gt; NO + CO2</span>. The experimental rate equation is rate = <i>k</i>[NO<sub>2</sub>]<sup>2</sup>. Carbon monoxide is not in it. A mechanism that fits is:": "",

    // Reaction mechanisms and the rate-determining step > li
    "Step 1 (slow): <span class=\"chem\">NO2 + NO2 -&gt; NO3 + NO</span>": "",

    // Reaction mechanisms and the rate-determining step > li
    "Step 2 (fast): <span class=\"chem\">NO3 + CO -&gt; NO2 + CO2</span>": "",

    // Reaction mechanisms and the rate-determining step > p
    "<span class=\"chem\">NO3</span> is made in step 1 and used up in step 2. It is an <dfn data-def=\"A species formed in one step of a mechanism and used up in a later step. It does not appear in the overall equation.\">intermediate</dfn>. Intermediates never appear in the overall equation. If you add the two steps and cancel what appears on both sides, you get the overall equation back.": "",

    // Reaction mechanisms and the rate-determining step > data-def attribute
    "A species formed in one step of a mechanism and used up in a later step. It does not appear in the overall equation.": "",

    // Reaction mechanisms and the rate-determining step > h3
    "How to evaluate a proposed mechanism": "",

    // Reaction mechanisms and the rate-determining step > p
    "A mechanism is a hypothesis. To be acceptable it must pass two tests:": "",

    // Reaction mechanisms and the rate-determining step > li
    "<strong>Stoichiometry:</strong> the steps must add up to the overall balanced equation.": "",

    // Reaction mechanisms and the rate-determining step > li
    "<strong>Kinetics:</strong> it must give the experimental rate equation. The rate equation contains the reactants of the rate-determining step. If one of those reactants is an intermediate, replace it by the species that made it in the earlier steps. Species that react only <em>after</em> the RDS do not appear. A catalyst can appear.": "",

    // Reaction mechanisms and the rate-determining step > aria-label attribute
    "Two tests for a mechanism applied to NO₂ + CO: adding the two steps and cancelling the intermediate NO₃ gives the overall equation, and the slow step contains two NO₂ and no CO so the predicted rate equation is rate = k[NO₂]².": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "Step 1 (slow)": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₂ + NO₂ → NO₃ + NO": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "Step 2 (fast)": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₃ + CO → NO₂ + CO₂": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₃ is made": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₃ is used up": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "so NO₃ is an intermediate": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "Test 1: stoichiometry": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "add the steps, cancel": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₃ and one NO₂:": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₂ + CO → NO + CO₂": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "matches the equation": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "Test 2: kinetics": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "slow step has two NO₂": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "and no CO, so the": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "predicted rate equation:": "",

    // Reaction mechanisms and the rate-determining step > figure label
    "rate = k[NO₂]²": "",

    // Reaction mechanisms and the rate-determining step > figcaption
    "A mechanism is acceptable only if it passes both tests. Passing them shows it is possible, not that it is proved.": "",

    // Reaction mechanisms and the rate-determining step > widget > data-title attribute
    "Mechanism builder": "",

    // Reaction mechanisms and the rate-determining step > widget > figcaption
    "Choose a reaction, a proposed mechanism and which step is slow. The tool checks both tests, names the intermediates and any catalyst, and gives the molecularity of each step. The energy profile is a sketch, not to scale: it shows only which barrier is biggest.": "",

    // Reaction mechanisms and the rate-determining step > p
    "Look at the iodide-catalysed decomposition of hydrogen peroxide in the mechanism builder. The iodide ion is used in step 1 and made again in step 2. A species like that is a <strong>catalyst</strong>: it is used up and then regenerated, so it is not in the overall equation, but it can appear in the rate equation. An intermediate is the other way round: made first, then used up.": "",

    // Reaction mechanisms and the rate-determining step > worked example > data-kicker attribute
    "Worked example 3": "",

    // Reaction mechanisms and the rate-determining step > worked example > h3
    "Evaluate a proposed mechanism": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Hydrogen reacts with iodine monochloride: <span class=\"chem\">H2 + 2ICl -&gt; I2 + 2HCl</span>. The experimental rate equation is rate = <i>k</i>[H<sub>2</sub>][ICl]. A student proposes:": "",

    // Reaction mechanisms and the rate-determining step > worked example > li
    "Step 1 (slow): <span class=\"chem\">H2 + ICl -&gt; HI + HCl</span>": "",

    // Reaction mechanisms and the rate-determining step > worked example > li
    "Step 2 (fast): <span class=\"chem\">HI + ICl -&gt; I2 + HCl</span>": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Evaluate this mechanism and identify the intermediate.": "",

    // Reaction mechanisms and the rate-determining step > worked example > data-title attribute
    "Add the steps": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Test 1: the steps must give the overall equation.": "",

    // Reaction mechanisms and the rate-determining step > worked example > maths line
    "cancel HI: H<sub>2</sub> + 2ICl → I<sub>2</sub> + 2HCl ✓": "",

    // Reaction mechanisms and the rate-determining step > worked example > data-title attribute
    "Predict the rate equation": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Test 2: the slow step is step 1, and nothing comes before it.": "",

    // Reaction mechanisms and the rate-determining step > worked example > maths line
    "reactants in the RDS: one H<sub>2</sub>, one ICl → rate = <i>k</i>[H<sub>2</sub>][ICl] ✓": "",

    // Reaction mechanisms and the rate-determining step > worked example > data-title attribute
    "Find the intermediate": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Look for a species made in one step and used in a later one.": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "HI is formed in step 1 and used in step 2, so HI is the intermediate.": "",

    // Reaction mechanisms and the rate-determining step > worked example > data-title attribute
    "Conclude carefully": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Agreement with the data supports a mechanism. It cannot prove it.": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "The mechanism is consistent with both the equation and the rate equation, so it is a possible mechanism.": "",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Consistent: the steps add up to the overall equation and the slow step gives rate = <i>k</i>[H<sub>2</sub>][ICl]. HI is the intermediate.": "",

    // Reaction mechanisms and the rate-determining step > h3
    "When the slow step is not the first step": "",

    // Reaction mechanisms and the rate-determining step > p
    "For <span class=\"chem\">2NO + Br2 -&gt; 2NOBr</span>, rate = <i>k</i>[NO]<sup>2</sup>[Br<sub>2</sub>]. A possible mechanism has a fast first step and a slow second step:": "",

    // Reaction mechanisms and the rate-determining step > li
    "Step 1 (fast, reversible): <span class=\"chem\">NO + Br2 &lt;=&gt; NOBr2</span>": "",

    // Reaction mechanisms and the rate-determining step > li
    "Step 2 (slow): <span class=\"chem\">NOBr2 + NO -&gt; 2NOBr</span>": "",

    // Reaction mechanisms and the rate-determining step > p
    "The RDS contains the intermediate <span class=\"chem\">NOBr2</span>. Replace it with the species that made it, NO and Br<sub>2</sub>. The RDS then involves two NO and one Br<sub>2</sub> in total, so rate = <i>k</i>[NO]<sup>2</sup>[Br<sub>2</sub>], as observed.": "",

    // Reaction mechanisms and the rate-determining step > common mistake > p
    "Wrong idea: “the mechanism agrees with the rate equation, so it is proved”. Data can only support a mechanism or rule it out. Another mechanism might fit the same data equally well.": "",

    // Reaction mechanisms and the rate-determining step > exam tip (shown in English + translation) > p
    "To evaluate a mechanism, make two points: the steps add up to the overall equation, and the slow step (with the earlier steps that make any intermediate it uses) gives the rate equation. An intermediate must never appear in your final rate equation.": "",

    // Reaction mechanisms and the rate-determining step > not needed for IB > p
    "You do not need the steady-state approximation, the algebra of pre-equilibria, or the detailed mechanisms of homogeneous and heterogeneous catalysts (such as adsorption on a surface). Use the simple rule above.": "",

    // Reaction mechanisms and the rate-determining step > data-title attribute
    "Mechanisms: quick check": "",

    // Energy profiles of multistep reactions > data-toc attribute
    "Multistep energy profiles": "",

    // Energy profiles of multistep reactions > h2
    "Energy profiles of multistep reactions": "",

    // Energy profiles of multistep reactions > p
    "Each elementary step has its own energy barrier. So the energy profile of a two-step reaction has two humps, and a three-step reaction has three. The mechanism builder above draws one for each mechanism.": "",

    // Energy profiles of multistep reactions > li
    "Every <strong>peak</strong> is a <dfn data-def=\"The highest-energy arrangement of atoms at the top of the energy barrier of a step. Bonds are partly broken and partly made, and it cannot be isolated.\">transition state</dfn> (also called an activated complex). Bonds are partly broken and partly made. It exists for an instant and cannot be isolated.": "",

    // Energy profiles of multistep reactions > data-def attribute
    "The highest-energy arrangement of atoms at the top of the energy barrier of a step. Bonds are partly broken and partly made, and it cannot be isolated.": "",

    // Energy profiles of multistep reactions > li
    "Every <strong>trough</strong> between two peaks is an <strong>intermediate</strong>. It is a real species with complete bonds. It can last long enough to be detected, though it is usually used up quickly.": "",

    // Energy profiles of multistep reactions > li
    "The <strong>rate-determining step</strong> has the largest activation energy, measured from the level where that step starts up to its own peak. In the profiles you will meet, its transition state is also the highest point.": "",

    // Energy profiles of multistep reactions > li
    "Δ<i>H</i> is still measured from the reactants to the products. The intermediates do not change it.": "",

    // Energy profiles of multistep reactions > key idea > p
    "Peaks are transition states. Troughs are intermediates. The number of peaks equals the number of steps, and there is one trough fewer than there are peaks.": "",

    // Energy profiles of multistep reactions > aria-label attribute
    "Energy profile of a two-step reaction with two peaks labelled transition state 1 and 2 and one trough labelled intermediate; arrows mark Ea of step 1 from reactants to the first peak, Ea of step 2 from the intermediate to the second peak, and ΔH from reactants to products.": "",

    // Energy profiles of multistep reactions > figure label
    "Reaction progress": "",

    // Energy profiles of multistep reactions > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "Potential energy": "",

    // Energy profiles of multistep reactions > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "reactants": "",

    // Energy profiles of multistep reactions > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "products": "",

    // Energy profiles of multistep reactions > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "intermediate": "",

    // Energy profiles of multistep reactions > figure label
    "step 2 is the RDS": "",

    // Energy profiles of multistep reactions > figure label
    "(larger Ea)": "",

    // Energy profiles of multistep reactions > figcaption
    "Levels from worked example 4 (kJ mol<sup>−1</sup>): TS 1 = +62, intermediate = +18, TS 2 = +95, products = −35. E<sub>a</sub>(1) = 62 and E<sub>a</sub>(2) = 77. Peaks are transition states (TS); the trough is the intermediate.": "",

    // Energy profiles of multistep reactions > worked example > data-kicker attribute
    "Worked example 4": "",

    // Energy profiles of multistep reactions > worked example > h3
    "Read a two-step profile": "",

    // Energy profiles of multistep reactions > worked example > p
    "The energy profile of a two-step reaction has these levels, relative to the reactants at 0 <span class=\"unit\">kJ mol-1</span>: first peak +62, trough +18, second peak +95, products −35. Identify the rate-determining step and its activation energy, and state Δ<i>H</i>.": "",

    // Energy profiles of multistep reactions > worked example > data-title attribute
    "Activation energy of step 1": "",

    // Energy profiles of multistep reactions > worked example > p
    "Step 1 starts at the reactants and rises to the first peak.": "",

    // Energy profiles of multistep reactions > worked example > data-title attribute
    "Activation energy of step 2": "",

    // Energy profiles of multistep reactions > worked example > p
    "Step 2 starts at the intermediate in the trough, not at the reactants.": "",

    // Energy profiles of multistep reactions > worked example > data-title attribute
    "Choose the slow step": "",

    // Energy profiles of multistep reactions > worked example > p
    "The larger barrier makes a step slower.": "",

    // Energy profiles of multistep reactions > worked example > p
    "Step 2 has the larger activation energy (and the higher peak), so step 2 is the rate-determining step.": "",

    // Energy profiles of multistep reactions > worked example > data-title attribute
    "Find ΔH": "",

    // Energy profiles of multistep reactions > worked example > p
    "ΔH = products − reactants.": "",

    // Energy profiles of multistep reactions > worked example > maths line
    "Δ<i>H</i> = −35 − 0 = −35 kJ mol<sup>−1</sup> (exothermic)": "",

    // Energy profiles of multistep reactions > worked example > p
    "Step 2 is rate-determining, with E<sub>a</sub> = 77 <span class=\"unit\">kJ mol-1</span>. Δ<i>H</i> = −35 <span class=\"unit\">kJ mol-1</span>.": "",

    // Energy profiles of multistep reactions > common mistake > p
    "Students often measure the activation energy of a later step from the reactants instead of from the trough it starts in. Another slip is to label a peak as an intermediate. An intermediate sits in a trough.": "",

    // Energy profiles of multistep reactions > try it > data-label attribute
    "Ea of the rate-determining step": "",

    // Energy profiles of multistep reactions > try it > p
    "A two-step reaction has these levels, relative to the reactants at 0 <span class=\"unit\">kJ mol-1</span>: first peak +35, trough +10, second peak +88, products −20. What is the activation energy of the rate-determining step?": "",

    // Energy profiles of multistep reactions > try it > li
    "Work out the barrier of each step from the level where that step starts.": "",

    // Energy profiles of multistep reactions > try it > li
    "Step 2 starts at the trough, +10 <span class=\"unit\">kJ mol-1</span>.": "",

    // Energy profiles of multistep reactions > try it > p
    "Step 2 has the larger barrier, so it is rate-determining: E<sub>a</sub> = <b>78 kJ mol<sup>−1</sup></b>.": "",

    // Energy profiles of multistep reactions > data-title attribute
    "Multistep energy profiles: quick check": "",

    // Molecularity of an elementary step > data-toc attribute
    // Molecularity of an elementary step > table > th
    "Molecularity": "",

    // Molecularity of an elementary step > h2
    "Molecularity of an elementary step": "",

    // Molecularity of an elementary step > p
    "The <dfn data-def=\"The number of reacting particles taking part in an elementary step.\">molecularity</dfn> of an elementary step is the number of reacting particles that take part in it.": "",

    // Molecularity of an elementary step > data-def attribute
    "The number of reacting particles taking part in an elementary step.": "",

    // Molecularity of an elementary step > table > caption
    "The three kinds of elementary step": "",

    // Molecularity of an elementary step > table > th
    "Particles": "",

    // Molecularity of an elementary step > table > th
    "Example step": "",

    // Molecularity of an elementary step > table > th
    "What happens": "",

    // Molecularity of an elementary step > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "unimolecular": "",

    // Molecularity of an elementary step > table > td
    "<span class=\"chem\">N2O4 -&gt; 2NO2</span>": "",

    // Molecularity of an elementary step > table > td
    "one particle breaks apart or rearranges": "",

    // Molecularity of an elementary step > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "bimolecular": "",

    // Molecularity of an elementary step > table > td
    "<span class=\"chem\">NO2 + NO2 -&gt; NO3 + NO</span>": "",

    // Molecularity of an elementary step > table > td
    // Molecularity of an elementary step > figure label
    "two particles collide": "",

    // Molecularity of an elementary step > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "termolecular": "",

    // Molecularity of an elementary step > table > td
    "<span class=\"chem\">2NO + O2 -&gt; 2NO2</span>": "",

    // Molecularity of an elementary step > table > td
    "three particles collide at the same moment": "",

    // Molecularity of an elementary step > aria-label attribute
    "Unimolecular step: one N₂O₄ particle breaks into two NO₂ particles.": "",

    // Molecularity of an elementary step > figure label
    "Unimolecular": "",

    // Molecularity of an elementary step > figure label
    "NO₂ + NO₂": "",

    // Molecularity of an elementary step > figure label
    "one particle breaks apart": "",

    // Molecularity of an elementary step > aria-label attribute
    "Bimolecular step: two particles collide.": "",

    // Molecularity of an elementary step > figure label
    "Bimolecular": "",

    // Molecularity of an elementary step > figure label
    "the usual case": "",

    // Molecularity of an elementary step > aria-label attribute
    "Termolecular step: three particles meet at the same moment, which is rare.": "",

    // Molecularity of an elementary step > figure label
    "Termolecular": "",

    // Molecularity of an elementary step > figure label
    "three at the same instant: rare": "",

    // Molecularity of an elementary step > figcaption
    "Molecularity counts the reacting particles in <em>one elementary step</em>. The more particles that must meet at once, the less likely the step.": "",

    // Molecularity of an elementary step > p
    "Termolecular steps are rare. Three particles must meet at the same instant, with enough energy and the right orientation, and that seldom happens. Steps with four or more particles are not proposed at all.": "",

    // Molecularity of an elementary step > h3
    "Molecularity is not the same as order": "",

    // Molecularity of an elementary step > p
    "For an elementary step, and only for an elementary step, you can write the rate equation from the equation of the step: a bimolecular step <span class=\"chem\">A + B -&gt; products</span> has rate = <i>k</i>[A][B]. Molecularity belongs to one step of a proposed mechanism. Order is measured for the whole reaction. When the slow step is the first step, you can read the rate equation straight from it: the coefficients in that step are the orders. When it is not, the intermediates have to be replaced first, so the orders need not equal the molecularity of any step.": "",

    // Molecularity of an elementary step > common mistake > p
    "Wrong idea: “the reaction is second order, so it is bimolecular”. Overall order comes from experiment. Molecularity is a property of a single step in a mechanism. A reaction can be second order even if its slow step is unimolecular: a fast, reversible step <span class=\"chem\">A + B &lt;=&gt; AB</span> followed by a slow step <span class=\"chem\">AB -&gt; products</span> gives rate = <i>k</i>[A][B], because [AB] is proportional to [A][B].": "",

    // Molecularity of an elementary step > data-title attribute
    "Molecularity: quick check": "",

    // The Arrhenius equation > data-toc attribute
    // The Arrhenius equation > h2
    "The Arrhenius equation": "",

    // The Arrhenius equation > p
    "As the temperature rises, the rate constant increases, and not in a straight line: it rises faster and faster. The reason is in the Maxwell–Boltzmann curve. A small rise in temperature makes a large difference to the fraction of collisions with energy of at least E<sub>a</sub>. The Arrhenius equation puts this into numbers.": "",

    // The Arrhenius equation > aria-label attribute
    "Graph of the rate constant k against temperature: a curve that rises more and more steeply.": "",

    // The Arrhenius equation > figure label
    "Temperature, T / K": "",

    // The Arrhenius equation > figure label
    "Rate constant, k": "",

    // The Arrhenius equation > figure label
    "k rises faster": "",

    // The Arrhenius equation > figure label
    "and faster": "",

    // The Arrhenius equation > p
    "<i>k</i> against <i>T</i>: a curve, rising ever faster.": "",

    // The Arrhenius equation > aria-label attribute
    "Arrhenius plot: ln k against 1/T is a straight line sloping down with gradient minus Ea over R.": "",

    // The Arrhenius equation > figure label
    // The Arrhenius factor, A > figure label
    "ln k": "",

    // The Arrhenius equation > figure label
    "high T": "",

    // The Arrhenius equation > figure label
    "low T": "",

    // The Arrhenius equation > figure label
    // The Arrhenius equation > equation > dt
    "gradient": "",

    // The Arrhenius equation > figure label
    "= −Ea/R": "",

    // The Arrhenius equation > p
    "ln <i>k</i> against 1/<i>T</i>: a straight line. Low temperature is on the right.": "",

    // The Arrhenius equation > figcaption
    "The same data in two forms. Taking logarithms turns the curve into a line, so the gradient gives E<sub>a</sub>. Schematic sketches.": "",

    // The Arrhenius equation > equation > dd
    "rate constant (units depend on the order)": "",

    // The Arrhenius equation > equation > dd
    "Arrhenius factor (same units as <i>k</i>)": "",

    // The Arrhenius equation > equation > dt
    // widget string (assets/js/widgets-r2-2h.js)
    "Ea": "",

    // The Arrhenius equation > equation > dd
    "activation energy <span class=\"unit\">J mol-1</span>": "",

    // The Arrhenius equation > equation > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "",

    // The Arrhenius equation > equation > dd
    "temperature <span class=\"unit\">K</span>": "",

    // The Arrhenius equation > p
    "The term e<sup>−Ea/RT</sup> is always less than 1. You can think of it as the fraction of collisions that have enough energy to react. A larger E<sub>a</sub> makes it smaller; a higher T makes it larger.": "",

    // The Arrhenius equation > h3
    "The straight-line form": "",

    // The Arrhenius equation > p
    "Take natural logarithms of both sides:": "",

    // The Arrhenius equation > equation > maths line
    "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>": "",

    // The Arrhenius equation > equation > dd
    "ln <i>k</i>": "",

    // The Arrhenius equation > equation > dd
    "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span>": "",

    // The Arrhenius equation > equation > dt
    "intercept": "",

    // The Arrhenius equation > equation > dd
    "ln <i>A</i> (at 1/<i>T</i> = 0)": "",

    // The Arrhenius equation > p
    "This has the form y = mx + c. So a graph of ln <i>k</i> against 1/<i>T</i> is a straight line with a negative gradient. The gradient is −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × R.": "",

    // The Arrhenius equation > data booklet note > p
    "The data booklet gives both forms of the Arrhenius equation and R = 8.31 <span class=\"unit\">J K-1 mol-1</span>. You need to know how to use them, not memorize them.": "",

    // The Arrhenius equation > widget > data-title attribute
    "Arrhenius plot": "",

    // The Arrhenius equation > widget > data-kicker attribute
    "Simulated data": "",

    // The Arrhenius equation > widget > figcaption
    "Set the activation energy, then look at the data and the best-fit line. Switch to “k against T” to see the curve. With realistic scatter, the points do not lie exactly on the line, so the Ea from the gradient is close to, but not exactly, the value used. The best-fit line is calculated by least squares.": "",

    // The Arrhenius equation > worked example > data-kicker attribute
    "Worked example 5": "",

    // The Arrhenius equation > worked example > h3
    "Activation energy from an Arrhenius plot": "",

    // The Arrhenius equation > worked example > p
    "A best-fit line on a graph of ln <i>k</i> against 1/<i>T</i> passes through the points (3.00 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20) and (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −8.40). Determine the activation energy in <span class=\"unit\">kJ mol-1</span>.": "",

    // The Arrhenius equation > worked example > data-title attribute
    "Find the gradient": "",

    // The Arrhenius equation > worked example > p
    "Use two points on the line, far apart, not two raw data points.": "",

    // The Arrhenius equation > worked example > maths line
    "gradient = (−8.40 − (−4.20)) ÷ (3.40 × 10<sup>−3</sup> − 3.00 × 10<sup>−3</sup>)": "",

    // The Arrhenius equation > worked example > data-title attribute
    "Use gradient = −Ea / R": "",

    // The Arrhenius equation > worked example > p
    "The minus signs cancel, so Ea comes out positive.": "",

    // The Arrhenius equation > worked example > data-title attribute
    "Convert to kJ mol−1": "",

    // The Arrhenius equation > worked example > p
    "R is in joules, so the answer is in J mol<sup>−1</sup> until you divide by 1000.": "",

    // The Arrhenius equation > worked example > p
    "<i>E</i><sub>a</sub> = 87.3 <span class=\"unit\">kJ mol-1</span> (3 s.f.).": "",

    // The Arrhenius equation > aria-label attribute
    "Arrhenius plot with a gradient triangle: ln k against 1/T is a line through (3.00 × 10⁻³, −4.20) and (3.40 × 10⁻³, −8.40); the triangle has base 4.0 × 10⁻⁴ and height −4.20, so the gradient is −1.05 × 10⁴ K and Ea is 87.3 kJ per mole.": "",

    // The Arrhenius equation > figure label
    "gradient = Δy/Δx": "",

    // The Arrhenius equation > figure label
    "Ea = 87.3 kJ mol⁻¹": "",

    // The Arrhenius equation > figcaption
    "Worked example 5 drawn out. Squares are data points; the line is the best fit. The triangle uses two points <em>on the line</em>, far apart, not two data points.": "",

    // The Arrhenius equation > h3
    "Two temperatures, two rate constants": "",

    // The Arrhenius equation > p
    "Write the linear form at each temperature and subtract. ln <i>A</i> cancels:": "",

    // The Arrhenius equation > equation > maths line
    "ln <span class=\"frac\"><span><i>k</i><sub>2</sub></span><span><i>k</i><sub>1</sub></span></span> = <span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> (<span class=\"frac\"><span>1</span><span><i>T</i><sub>1</sub></span></span> − <span class=\"frac\"><span>1</span><span><i>T</i><sub>2</sub></span></span>)": "",

    // The Arrhenius equation > equation > dd
    "rate constants at <i>T</i><sub>1</sub> and <i>T</i><sub>2</sub> (same units)": "",

    // The Arrhenius equation > equation > dd
    "temperatures <span class=\"unit\">K</span>": "",

    // The Arrhenius equation > equation > dt
    "Ea, R": "",

    // The Arrhenius equation > equation > dd
    "as above": "",

    // The Arrhenius equation > p
    "If your copy of the data booklet does not print this form, derive it as above: it takes two lines. Because only the ratio <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> is used, you can use the ratio of two initial rates instead, if everything except the temperature was kept the same.": "",

    // The Arrhenius equation > worked example > data-kicker attribute
    "Worked example 6": "",

    // The Arrhenius equation > worked example > h3
    "Activation energy from two temperatures": "",

    // The Arrhenius equation > worked example > p
    "A reaction has <i>k</i> = 1.20 × 10<sup>−3</sup> <span class=\"unit\">s-1</span> at 25.0 °C and <i>k</i> = 8.10 × 10<sup>−3</sup> <span class=\"unit\">s-1</span> at 45.0 °C. Calculate the activation energy.": "",

    // The Arrhenius equation > worked example > data-title attribute
    "Convert to kelvin": "",

    // The Arrhenius equation > worked example > p
    "The Arrhenius equation needs absolute temperature.": "",

    // The Arrhenius equation > worked example > data-title attribute
    "Work out both sides": "",

    // The Arrhenius equation > worked example > p
    "Keep plenty of digits: 1/T values are close together.": "",

    // The Arrhenius equation > worked example > maths line
    "ln (8.10 × 10<sup>−3</sup> ÷ 1.20 × 10<sup>−3</sup>) = ln 6.75 = 1.9095": "",

    // The Arrhenius equation > worked example > data-title attribute
    "Rearrange for Ea": "",

    // The Arrhenius equation > worked example > p
    "Ea = R × ln(k2/k1) ÷ (1/T1 − 1/T2).": "",

    // The Arrhenius equation > worked example > p
    "Convert to kJ mol<sup>−1</sup> and round to 3 s.f.": "",

    // The Arrhenius equation > worked example > p
    "<i>E</i><sub>a</sub> = 75.3 <span class=\"unit\">kJ mol-1</span>.": "",

    // The Arrhenius equation > common mistake > p
    "The three classic slips: using °C instead of K, leaving E<sub>a</sub> in J when the question asks for kJ (or putting E<sub>a</sub> in kJ with R = 8.31), and losing the minus sign so that E<sub>a</sub> comes out negative. E<sub>a</sub> is always positive. Also use ln, not log<sub>10</sub>.": "",

    // The Arrhenius equation > try it > p
    "A reaction has <i>k</i> = 4.60 × 10<sup>−4</sup> <span class=\"unit\">s-1</span> at 30.0 °C and <i>k</i> = 2.90 × 10<sup>−3</sup> <span class=\"unit\">s-1</span> at 55.0 °C. Calculate the activation energy, in <span class=\"unit\">kJ mol-1</span>.": "",

    // The Arrhenius equation > try it > li
    "Convert both temperatures to kelvin: 303.15 K and 328.15 K.": "",

    // The Arrhenius equation > try it > li
    "<i>E</i><sub>a</sub> = 8.31 × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>). Then divide by 1000.": "",

    // The Arrhenius equation > try it > maths line
    "ln (2.90 × 10<sup>−3</sup> ÷ 4.60 × 10<sup>−4</sup>) = ln 6.304 = 1.8412": "",

    // The Arrhenius equation > exam tip (shown in English + translation) > p
    "In a Paper 1B graph question: plot ln <i>k</i> (no units inside the log) against 1/<i>T</i>, draw one straight best-fit line, and take the gradient from two points on your line that are far apart. Markschemes accept a range of answers for a gradient read from a graph.": "",

    // The Arrhenius equation > data-title attribute
    "The Arrhenius equation: quick check": "",

    // The Arrhenius factor, A > data-toc attribute
    "The Arrhenius factor A": "",

    // The Arrhenius factor, A > h2
    "The Arrhenius factor, <i>A</i>": "",

    // The Arrhenius factor, A > p
    "Collision theory says a reaction needs collisions that have enough energy <strong>and</strong> the right orientation. The Arrhenius equation has one factor for each idea:": "",

    // The Arrhenius factor, A > li
    "e<sup>−Ea/RT</sup> deals with <strong>energy</strong>: the fraction of collisions with at least E<sub>a</sub>.": "",

    // The Arrhenius factor, A > li
    "The <dfn data-def=\"The pre-exponential factor in the Arrhenius equation. It takes into account the frequency of collisions with proper orientation.\">Arrhenius factor</dfn>, <i>A</i>, deals with <strong>frequency and orientation</strong>: how often particles collide with a proper orientation.": "",

    // The Arrhenius factor, A > data-def attribute
    "The pre-exponential factor in the Arrhenius equation. It takes into account the frequency of collisions with proper orientation.": "",

    // The Arrhenius factor, A > p
    "So <i>A</i> is the value <i>k</i> would have if every correctly oriented collision had enough energy. It has the same units as <i>k</i>. Over a normal range of temperatures, it is treated as a constant. Reactions between large molecules, which must line up in one particular way, tend to have smaller values of <i>A</i>.": "",

    // The Arrhenius factor, A > aria-label attribute
    "Two ideas for the Arrhenius factor: the best-fit line of ln k against 1/T extended back to 1/T equals zero meets the y-axis at ln A; and in k equals A times e to the minus Ea over RT, A covers collision frequency and orientation while the exponential term is the fraction of collisions with enough energy.": "",

    // The Arrhenius factor, A > figure label
    "1/T / 10⁻³ K⁻¹ (0 is the y-axis)": "",

    // The Arrhenius factor, A > figure label
    "intercept = ln A": "",

    // The Arrhenius factor, A > figure label
    "extend the line back": "",

    // The Arrhenius factor, A > figure label
    "(dashed) to 1/T = 0": "",

    // The Arrhenius factor, A > figure label
    "measured": "",

    // The Arrhenius factor, A > figure label
    "k = A × e^(−Ea/RT)": "",

    // The Arrhenius factor, A > figure label
    "A: collision frequency": "",

    // The Arrhenius factor, A > figure label
    "with right orientation": "",

    // The Arrhenius factor, A > figure label
    "e^(−Ea/RT): fraction": "",

    // The Arrhenius factor, A > figure label
    "of collisions with E ≥ Ea": "",

    // The Arrhenius factor, A > figcaption
    "Left: the intercept is a long way outside the measured data, which is why <em>A</em> is calculated rather than read. Below: each part of the equation answers one condition of collision theory.": "",

    // The Arrhenius factor, A > h3
    "Finding A from data": "",

    // The Arrhenius factor, A > p
    "On a graph of ln <i>k</i> against 1/<i>T</i>, the intercept at 1/<i>T</i> = 0 is ln <i>A</i>. That point is far off the left of any real graph, so calculate it: put the gradient and one point on the line into ln <i>k</i> = gradient × (1/<i>T</i>) + ln <i>A</i>.": "",

    // The Arrhenius factor, A > worked example > data-kicker attribute
    "Worked example 7": "",

    // The Arrhenius factor, A > worked example > h3
    "The Arrhenius factor from the best-fit line": "",

    // The Arrhenius factor, A > worked example > p
    "Use the line in worked example 5 (gradient −1.05 × 10<sup>4</sup> K, passing through (3.00 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20)). The reaction is first order, with <i>k</i> in <span class=\"unit\">s-1</span>. Determine <i>A</i>.": "",

    // The Arrhenius factor, A > worked example > data-title attribute
    "Write the line": "",

    // The Arrhenius factor, A > worked example > p
    "The linear Arrhenius equation is y = mx + c, with c = ln A.": "",

    // The Arrhenius factor, A > worked example > maths line
    "ln <i>k</i> = −1.05 × 10<sup>4</sup> × (1/<i>T</i>) + ln <i>A</i>": "",

    // The Arrhenius factor, A > worked example > data-title attribute
    "Substitute a point on the line": "",

    // The Arrhenius factor, A > worked example > p
    "Any point on the best-fit line will do.": "",

    // The Arrhenius factor, A > worked example > maths line
    "−4.20 = −1.05 × 10<sup>4</sup> × 3.00 × 10<sup>−3</sup> + ln <i>A</i>": "",

    // The Arrhenius factor, A > worked example > maths line
    "ln <i>A</i> = −4.20 + 31.5 = 27.3": "",

    // The Arrhenius factor, A > worked example > data-title attribute
    "Undo the logarithm": "",

    // The Arrhenius factor, A > worked example > p
    "A = e<sup>ln A</sup>. The units are the units of k.": "",

    // The Arrhenius factor, A > worked example > p
    "<i>A</i> = 7.2 × 10<sup>11</sup> <span class=\"unit\">s-1</span> (2 s.f.: a small error in ln A makes a large error in A).": "",

    // The Arrhenius factor, A > try it > p
    "A first-order reaction has E<sub>a</sub> = 85.0 <span class=\"unit\">kJ mol-1</span> and <i>k</i> = 3.60 × 10<sup>−4</sup> <span class=\"unit\">s-1</span> at 298 K. Calculate the Arrhenius factor, <i>A</i>.": "",

    // The Arrhenius factor, A > try it > li
    "Rearrange <i>k</i> = <i>A</i>e<sup>−Ea/RT</sup> to <i>A</i> = <i>k</i> × e<sup>Ea/RT</sup>.": "",

    // The Arrhenius factor, A > try it > li
    "Use E<sub>a</sub> = 85 000 <span class=\"unit\">J mol-1</span>: Ea/RT = 85 000 ÷ (8.31 × 298) = 34.32.": "",

    // The Arrhenius factor, A > key idea > p
    "Temperature changes <i>k</i> through the e<sup>−Ea/RT</sup> term. A catalyst changes <i>k</i> by lowering E<sub>a</sub>. Neither changes the orders in the rate equation.": "",

    // The Arrhenius factor, A > not needed for IB > p
    "You do not need a formula for collision frequency, a separate “steric factor”, or transition-state theory. You only need to say that <i>A</i> takes into account the frequency of collisions with the proper orientation.": "",

    // The Arrhenius factor, A > data-title attribute
    "The Arrhenius factor: quick check": "",

    // Linking it up > h2
    "Linking it up": "",

    // Linking it up > p
    "The syllabus asks questions that connect this topic to others. Here are short answers to four of them.": "",

    // Linking it up > h3
    "How are the SN1 and SN2 mechanisms supported by kinetic data?": "",

    // Linking it up > p
    "For a tertiary halogenoalkane, the rate depends only on [halogenoalkane]: rate = <i>k</i>[RX]. That fits a slow first step in which the C–X bond breaks on its own (unimolecular), followed by a fast attack of the nucleophile. For a primary halogenoalkane, rate = <i>k</i>[RX][OH<sup>−</sup>]. That fits one bimolecular step in which the nucleophile attacks as the halide leaves. You will study these mechanisms in Reactivity 3.4. The mechanism builder includes the tertiary case.": "",

    // Linking it up > h3
    "Can a reaction mechanism ever be proved?": "",

    // Linking it up > p
    "No. A mechanism is a scientific hypothesis. Kinetic data can rule a mechanism out, or show it is consistent, but more than one mechanism may fit the same data. Detecting a proposed intermediate makes a mechanism more convincing. This is how much of science works: models are supported by evidence, not proved by it.": "",

    // Linking it up > h3
    "Why is the rate usually measured as an initial rate?": "",

    // Linking it up > p
    "At the start, every concentration is known from how the mixture was made, and no products are present to react back or interfere. Later, concentrations have changed by amounts you would have to calculate, and the rate must be found from a tangent drawn by eye, which adds uncertainty (Tool 3).": "",

    // Linking it up > h3
    "How can technology help to find an activation energy?": "",

    // Linking it up > p
    "A data logger with a colorimeter or gas pressure sensor can follow a reaction at several temperatures. A spreadsheet then calculates 1/<i>T</i> and ln <i>k</i>, plots them, and fits a straight line. Minus the gradient times R gives E<sub>a</sub> (Tools 2 and 3).": "",

    // Exam-style practice > h2
    "Exam-style practice": "",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. You get feedback after each question, and questions you have not yet answered correctly come up first.": "",

    // Exam-style practice > data-title attribute
    "2.2 HL Foundation: one idea at a time": "",

    // Exam-style practice > data-title attribute
    "2.2 HL Exam standard": "",

    // Exam-style practice > data-title attribute
    "2.2 HL Challenge": "",

    // Exam-style practice > p
    "For rates from graphs, collision theory, Maxwell–Boltzmann curves and catalysts, go back to <a href=\"r2-2.html\">2.2 How fast? The rate of chemical change</a>.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "NO₂ + CO → NO + CO₂ (below about 500 K)": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "2NO + Br₂ → 2NOBr": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "2H₂O₂ → 2H₂O + O₂ (catalysed by I⁻ ions)": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Reaction": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Proposed mechanism": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Slow step": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Step {n}": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Schematic energy profile for the chosen mechanism: one hump for each step, with transition states at the peaks and intermediates in the troughs between them": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Experimental rate equation": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Predicted by this mechanism": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Intermediates": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Catalyst": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Overall equation:": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Experimental rate equation:": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "slow: rate-determining": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "fast": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Yes.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "The steps add up to the overall equation.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "No.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "The steps add up to {eq}, not to the overall equation.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "The slow step gives {eq}, which matches the experimental rate equation.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "The slow step gives {eq}, which does not match the experimental rate equation.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Consistent with the data. This supports the mechanism, but it does not prove it: another mechanism could fit the same data.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Not consistent with the data, so this mechanism (with this slow step) can be rejected.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "This single step is termolecular. Three particles colliding at the same moment, with enough energy and the right orientation, is very unlikely, so a mechanism made of bimolecular steps is more probable.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "{x} is used in one step and made again in a later step, so it is a catalyst. It appears in the rate equation but not in the overall equation.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "none": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Reaction coordinate": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "TS": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "TS{n}": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Mystery reaction {n}": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "A random reaction": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "[A] / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "[B] / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Run experiment": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "The table is full. Clear it to start again.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "You have already run this experiment. Change one concentration.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Clear table": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "The reaction is A + B → products. Its rate equation is hidden. Run experiments, then deduce the rate equation and the rate constant.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to A": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to B": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "e.g. 4.5e-2": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Rate constant <i>k</i>": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Check": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Show the answer": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Experiments run": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Rate constant": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "No experiments yet. Choose [A] and [B], then press Run experiment.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Initial rates at constant temperature": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Initial rate / mol dm<sup>−3</sup> s<sup>−1</sup>": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "not yet deduced": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Run two experiments in which only [{x}] changes.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Experiments {i} and {j}: [{x}] × {cf}, rate × {rf}. {rf} = {cf}<sup>{o}</sup>, so the order with respect to {x} is {o}.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Run at least three experiments first: you need one pair that changes only [A] and one pair that changes only [B].": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Choose an order for A and for B.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to A: correct.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to A: not right. Compare two experiments in which only [A] changes.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to B: correct.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to B: not right. Compare two experiments in which only [B] changes.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Type a value for k, using one experiment and your rate equation.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "I cannot read the value of k. Type a number such as 4.5e-2.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "k: correct value.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "k: not right. Rearrange: k = rate ÷ ([A]<sup>m</sup>[B]<sup>n</sup>), and use the units of each value.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "k: check your orders first. The value of k depends on them.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Choose the units of k.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Units of k: correct.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Units of k: not right. Put the units of rate, concentration and k into the rate equation and solve for k.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "(overall order {o})": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Any experiment gives the same k (within rounding). The units come from rate ÷ concentration<sup>{o}</sup>.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Zero": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "First": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Second": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Compare all": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Starting concentration [A]₀": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Two graphs. Left or top: concentration of A against time. Right or bottom: rate against concentration of A. A marker shows the chosen time on both graphs; the tangent on the first graph has a gradient equal to minus the rate.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "[A] at this time": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Rate at this time": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "rate = k, rate = k[A], rate = k[A]<sup>2</sup>": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "order {o}: {v}": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Zero order falls in a straight line. First and second order curve, and second order levels off most.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Zero: horizontal line. First: straight line through the origin. Second: upward curve through the origin.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "depends on the order": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "rate = k[A]<sup>2</sup>": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "(A is used up)": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Straight line with a constant negative gradient: the rate does not change as A is used up.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Curve: the gradient falls as [A] falls. Doubling [A] doubles the gradient.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Curve that falls steeply at first and then levels off more slowly than first order: rate depends on [A]².": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Horizontal line: the rate is the same at every concentration.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Straight line through the origin: rate ∝ [A].": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Upward curve through the origin: doubling [A] makes the rate four times bigger.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "time / s": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "rate / mol dm⁻³ s⁻¹": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "zero order": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "first order": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "second order": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "tangent: gradient = −rate": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "This diagram needs chart.js.": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Plot": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "ln k against 1/T": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "k against T": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Activation energy used to make the data": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Arrhenius factor A used": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Measurement scatter": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "None": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Realistic": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "New measurements": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Gradient of best-fit line": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Ea = −gradient × R": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Intercept = ln A": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "A = e<sup>intercept</sup>": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "(used: {v})": "",

    // widget string (assets/js/widgets-r2-2h.js)
    "Simulated rate constants for a first-order reaction": "",

  }
});
