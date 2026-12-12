/* r2-3 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-3', {
  strings: {

    // page title (browser tab)
    "2.3 How far? The extent of chemical change | IB Chem Lab": "",

    // How far? The extent of chemical change > page header > p
    "Reactivity 2.3": "",

    // How far? The extent of chemical change > page header > h1
    "How far? The extent of chemical change": "",

    // How far? The extent of chemical change > page header > span
    "How can the extent of a reversible reaction be influenced?": "",

    // What you need to be able to do > h2
    "What you need to be able to do": "",

    // What you need to be able to do > p
    "Many reactions do not go to completion. They stop changing while reactants and products are both still present. This topic is about where that point lies and how you can move it. The first four ideas are SL and HL core. The last three, marked Additional HL, are calculations for HL students.": "",

    // What you need to be able to do > checklist > span
    "Describe the characteristics of a physical and a chemical system at dynamic equilibrium.": "",

    // What you need to be able to do > checklist > span
    "Deduce the equilibrium constant expression, <i>K</i>, from the equation for a homogeneous reaction.": "",

    // What you need to be able to do > checklist > span
    "Use the size of <i>K</i> to judge the extent of a reaction (<i>K</i> ≪ 1, &lt; 1, ≈ 1, &gt; 1, ≫ 1), and know that <i>K</i> depends on temperature.": "",

    // What you need to be able to do > checklist > span
    "Find <i>K</i> for the reverse of a reaction at the same temperature.": "",

    // What you need to be able to do > checklist > span
    "Apply Le Châtelier’s principle to predict and explain the effect of changing concentration, pressure or temperature, or adding a catalyst, on the position of equilibrium and on <i>K</i>.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate the reaction quotient, <i>Q</i>, and compare it with <i>K</i> to predict the direction of net reaction.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Solve equilibrium problems from initial and equilibrium data with an ICE table, converting amounts to concentrations.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the approximation that, when <i>K</i> is very small, equilibrium and initial reactant concentrations are equal.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate <i>K</i> from Δ<i>G</i>° and Δ<i>G</i>° from <i>K</i> with Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>.": "",

    // Dynamic equilibrium > data-toc attribute
    // Dynamic equilibrium > h2
    "Dynamic equilibrium": "",

    // Dynamic equilibrium > p
    "Heat hydrogen and iodine in a sealed flask and they react to form hydrogen iodide. Heat pure hydrogen iodide in a second flask at the same temperature and it breaks down into hydrogen and iodine. The reaction goes both ways. It is <dfn data-def=\"A reaction that can go in both directions: reactants form products and products re-form reactants. Shown with the ⇌ sign.\">reversible</dfn>, written with the sign ⇌:": "",

    // Dynamic equilibrium > data-def attribute
    "A reaction that can go in both directions: reactants form products and products re-form reactants. Shown with the ⇌ sign.": "",

    // Dynamic equilibrium > equation > dd
    "the forward reaction (left to right)": "",

    // Dynamic equilibrium > equation > dd
    "the backward reaction (right to left)": "",

    // Dynamic equilibrium > p
    "Both flasks end up with a mixture of all three gases whose colour stops changing. Look closely at the particles, though, and nothing has stopped. HI molecules are still forming, and other HI molecules are still breaking up. The two reactions are going at the same rate, so they cancel out.": "",

    // Dynamic equilibrium > p
    "This state is called <dfn data-def=\"The state of a reversible reaction in a closed system when the rates of the forward and backward reactions are equal, so the concentrations of reactants and products stay constant.\">dynamic equilibrium</dfn>. It can only be reached in a <dfn data-def=\"A system that no matter can enter or leave. Energy can still be exchanged with the surroundings.\">closed system</dfn>: if a product could escape, the backward reaction would have nothing to work with.": "",

    // Dynamic equilibrium > data-def attribute
    "The state of a reversible reaction in a closed system when the rates of the forward and backward reactions are equal, so the concentrations of reactants and products stay constant.": "",

    // Dynamic equilibrium > data-def attribute
    "A system that no matter can enter or leave. Energy can still be exchanged with the surroundings.": "",

    // Dynamic equilibrium > key idea > p
    "At dynamic equilibrium in a closed system, the rate of the forward reaction equals the rate of the backward reaction. Both reactions continue, so the concentrations stay constant. They are not, in general, equal.": "",

    // Dynamic equilibrium > h3
    "How equilibrium is reached": "",

    // Dynamic equilibrium > p
    "At the start there are only reactants, so only the forward reaction can happen, at its fastest. As reactants are used up, the forward rate falls. As products build up, the backward rate rises from zero. Eventually the two rates meet. From then on, every product particle that forms is matched by one that turns back, and the composition no longer changes.": "",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture at the start: twelve A particles and no B, so only the forward reaction can happen and its arrow is long.": "",

    // Dynamic equilibrium > figure label
    "Start": "",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "forward": "",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "backward": "",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "none yet": "",

    // Dynamic equilibrium > figure label
    "only reactant: forward reaction only": "",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture part-way: eight A and four B, forward rate arrow shorter and a short backward arrow.": "",

    // Dynamic equilibrium > figure label
    "Approaching equilibrium": "",

    // Dynamic equilibrium > figure label
    "forward rate falls, backward rate rises": "",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture at equilibrium: four A and eight B, with forward and backward arrows of equal length.": "",

    // Dynamic equilibrium > figure label
    "At equilibrium": "",

    // Dynamic equilibrium > figure label
    "equal rates: the numbers stop changing": "",

    // Dynamic equilibrium > figcaption
    "The reaction A ⇌ B at the particle level (circle = A, square = B). At equilibrium particles are still turning into each other, so the picture keeps changing, but the numbers of A and B do not. The counts are illustrative.": "",

    // Dynamic equilibrium > widget > data-title attribute
    "Watching equilibrium arrive": "",

    // Dynamic equilibrium > widget > figcaption
    "Press Play, or drag the time slider. Then start from B instead of A: the same equilibrium mixture is reached from either side. A catalyst gets there sooner but does not change where the lines level off. A larger K gives more B at equilibrium.": "",

    // Dynamic equilibrium > h3
    "Characteristics of a system at equilibrium": "",

    // Dynamic equilibrium > li
    "It is a closed system, at constant temperature.": "",

    // Dynamic equilibrium > li
    "The forward and backward rates are equal, and both reactions continue.": "",

    // Dynamic equilibrium > li
    "The concentrations of reactants and products are constant.": "",

    // Dynamic equilibrium > li
    "Macroscopic properties, the ones you can see or measure such as colour, pressure and density, are constant.": "",

    // Dynamic equilibrium > li
    "The same equilibrium can be reached from either direction: from reactants, from products, or from any mixture.": "",

    // Dynamic equilibrium > h3
    "Physical equilibrium": "",

    // Dynamic equilibrium > p
    "Equilibrium is not only about chemical reactions. Put some water in a sealed flask. Molecules escape from the surface (evaporation) and vapour molecules return to the liquid (condensation). At first evaporation is faster. As the vapour builds up, condensation speeds up until the two rates are equal. The vapour pressure then stays constant even though molecules are still crossing the surface: <span class=\"chem\">H2O(l) &lt;=&gt; H2O(g)</span>. The same is true for bromine in a stoppered jar, where you can see the orange-brown vapour reach a constant colour.": "",

    // Dynamic equilibrium > common mistake > p
    "“At equilibrium the reaction has stopped” and “at equilibrium the concentrations are equal” are both wrong. The reactions continue at equal rates, and the concentrations are constant but usually different. A mixture can be 99 % products and still be at equilibrium.": "",

    // Dynamic equilibrium > exam tip (shown in English + translation) > p
    "When asked to describe dynamic equilibrium, say “closed system”, “rates of the forward and backward reactions are equal” and “concentrations remain constant”. Do not write “concentrations are equal”.": "",

    // Dynamic equilibrium > not needed for IB > p
    "You may read that radioactive or heavy isotopes prove that equilibrium is dynamic: a labelled atom added to one side soon turns up on the other. That is good evidence to understand, but you do not need to describe particular experiments.": "",

    // Dynamic equilibrium > data-title attribute
    "Dynamic equilibrium: quick check": "",

    // The equilibrium law and the expression for K > data-toc attribute
    "The equilibrium constant": "",

    // The equilibrium law and the expression for K > h2
    "The equilibrium law and the expression for <i>K</i>": "",

    // The equilibrium law and the expression for K > p
    "Start many different mixtures of hydrogen, iodine and hydrogen iodide at the same temperature and let each reach equilibrium. The concentrations at the end are all different. But one combination of them always comes out the same. That combination is set by the equation, and its value is the <dfn data-def=\"The value of the equilibrium expression, products over reactants with each concentration raised to the power of its coefficient, calculated from equilibrium concentrations. It is constant at a given temperature.\">equilibrium constant</dfn>, <i>K</i>.": "",

    // The equilibrium law and the expression for K > data-def attribute
    "The value of the equilibrium expression, products over reactants with each concentration raised to the power of its coefficient, calculated from equilibrium concentrations. It is constant at a given temperature.": "",

    // The equilibrium law and the expression for K > p
    "The <dfn data-def=\"For aA + bB ⇌ cC + dD, K = [C]^c[D]^d / ([A]^a[B]^b), using equilibrium concentrations at a given temperature.\">equilibrium law</dfn> says how to build it from the balanced equation:": "",

    // The equilibrium law and the expression for K > data-def attribute
    "For aA + bB ⇌ cC + dD, K = [C]^c[D]^d / ([A]^a[B]^b), using equilibrium concentrations at a given temperature.": "",

    // The equilibrium law and the expression for K > equation > dd
    "concentration of X at equilibrium <span class=\"unit\">mol dm-3</span>": "",

    // The equilibrium law and the expression for K > equation > dd
    "coefficients in the balanced equation, used as powers": "",

    // The equilibrium law and the expression for K > equation > dd
    "equilibrium constant at that temperature (no unit needed)": "",

    // The equilibrium law and the expression for K > li
    "Products go on top, reactants underneath.": "",

    // The equilibrium law and the expression for K > li
    "Square brackets mean concentration at equilibrium.": "",

    // The equilibrium law and the expression for K > li
    "Each coefficient becomes the power of its concentration.": "",

    // The equilibrium law and the expression for K > li
    "Terms are multiplied, never added.": "",

    // The equilibrium law and the expression for K > aria-label attribute
    "Anatomy of an equilibrium constant expression: for aA + bB ⇌ cC + dD, K equals [C] to the power c times [D] to the power d, divided by [A] to the power a times [B] to the power b; products on top, reactants underneath, coefficients become powers; only for homogeneous equilibria.": "",

    // The equilibrium law and the expression for K > figure label
    "aA + bB ⇌ cC + dD": "",

    // The equilibrium law and the expression for K > figure label
    // What the size of K tells you > figure label
    // Le Châtelier’s principle > figure label
    "products": "",

    // The equilibrium law and the expression for K > figure label
    "on top": "",

    // The equilibrium law and the expression for K > figure label
    // What the size of K tells you > figure label
    // Le Châtelier’s principle > figure label
    "reactants": "",

    // The equilibrium law and the expression for K > figure label
    "underneath": "",

    // The equilibrium law and the expression for K > figure label
    "each coefficient becomes a power": "",

    // The equilibrium law and the expression for K > figure label
    "Only for a homogeneous equilibrium: everything in": "",

    // The equilibrium law and the expression for K > figure label
    "one phase (all gases, or all in one solution).": "",

    // The equilibrium law and the expression for K > figure label
    "Example: N₂ + 3H₂ ⇌ 2NH₃": "",

    // The equilibrium law and the expression for K > figure label
    "K = [NH₃]² / ([N₂][H₂]³)": "",

    // The equilibrium law and the expression for K > figcaption
    "Building <i>K</i> from the balanced equation. Square brackets mean concentration at equilibrium in <span class=\"unit\">mol dm-3</span>.": "",

    // The equilibrium law and the expression for K > worked example > h3
    "Writing an expression for K": "",

    // The equilibrium law and the expression for K > worked example > p
    "Deduce the equilibrium constant expression for <span class=\"chem\">CH4(g) + H2O(g) &lt;=&gt; CO(g) + 3H2(g)</span>.": "",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Check that it is homogeneous": "",

    // The equilibrium law and the expression for K > worked example > p
    "Every species is a gas, so they are all in one phase and all appear in K.": "",

    // The equilibrium law and the expression for K > worked example > maths line
    "all (g): homogeneous": "",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Products on top": "",

    // The equilibrium law and the expression for K > worked example > p
    "CO has coefficient 1, H<sub>2</sub> has coefficient 3.": "",

    // The equilibrium law and the expression for K > worked example > maths line
    "top: [CO][H<sub>2</sub>]<sup>3</sup>": "",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Reactants underneath": "",

    // The equilibrium law and the expression for K > worked example > p
    "Both coefficients are 1, so no powers are written.": "",

    // The equilibrium law and the expression for K > worked example > maths line
    "bottom: [CH<sub>4</sub>][H<sub>2</sub>O]": "",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Put it together": "",

    // The equilibrium law and the expression for K > worked example > p
    "Check every species appears once, with its coefficient as the power.": "",

    // The equilibrium law and the expression for K > worked example > p
    "<i>K</i> = [CO][H<sub>2</sub>]<sup>3</sup> / ([CH<sub>4</sub>][H<sub>2</sub>O])": "",

    // The equilibrium law and the expression for K > p
    "A <dfn data-def=\"An equilibrium in which all the reactants and products are in the same phase, for example all gases or all in one solution.\">homogeneous</dfn> equilibrium has everything in one phase: all gases, or all dissolved in one solution, or one liquid mixture. In an aqueous reaction, water that is only the solvent does not appear in the equation, so it is not in K. In a reaction such as esterification, where water is made as a product in a liquid mixture, [H<sub>2</sub>O] does appear.": "",

    // The equilibrium law and the expression for K > data-def attribute
    "An equilibrium in which all the reactants and products are in the same phase, for example all gases or all in one solution.": "",

    // The equilibrium law and the expression for K > widget > data-title attribute
    "K expression builder": "",

    // The equilibrium law and the expression for K > widget > figcaption
    "Choose a reaction to see its expression built step by step. Then reverse it or scale it and watch how K changes. The readout uses the size of K to describe the extent of the reaction (the boundaries are a rough guide).": "",

    // The equilibrium law and the expression for K > common mistake > p
    "Coefficients are powers, not multipliers: for <span class=\"chem\">2SO2 + O2 &lt;=&gt; 2SO3</span> the top is [SO<sub>3</sub>]<sup>2</sup>, not 2[SO<sub>3</sub>]. And the expression is always products over reactants for the equation exactly as it is written.": "",

    // The equilibrium law and the expression for K > not needed for IB > p
    "You only need K for homogeneous reactions. Expressions for heterogeneous equilibria (with solids), K<sub>p</sub> in partial pressures, and K<sub>sp</sub> for solubility are not required. Some books write K<sub>c</sub>; the IB uses <i>K</i>. Units of K are not expected.": "",

    // The equilibrium law and the expression for K > data-title attribute
    "Equilibrium constant expressions: quick check": "",

    // What the size of K tells you > data-toc attribute
    "Size of K and extent": "",

    // What the size of K tells you > h2
    "What the size of <i>K</i> tells you": "",

    // What the size of K tells you > p
    "Products are on top of the expression, so a large K means the equilibrium mixture has a lot of product compared with reactant. The <dfn data-def=\"The relative amounts of reactants and products in an equilibrium mixture. 'Lies to the right' means mostly products.\">position of equilibrium</dfn> lies to the right. A small K means it lies to the left.": "",

    // What the size of K tells you > data-def attribute
    "The relative amounts of reactants and products in an equilibrium mixture. 'Lies to the right' means mostly products.": "",

    // What the size of K tells you > aria-label attribute
    "A log scale of K from 10 to the minus 8 up to 10 to the 8 divided into five bands: K much less than 1 mostly reactants, K less than 1, K about 1 with both present, K greater than 1, and K much greater than 1 mostly products; three bars show the proportions of reactants and products.": "",

    // What the size of K tells you > figure label
    "Size of K (log scale)": "",

    // What the size of K tells you > figure label
    "mostly reactants": "",

    // What the size of K tells you > figure label
    "both present": "",

    // What the size of K tells you > figure label
    "mostly products": "",

    // What the size of K tells you > figure label
    "extent of reaction grows": "",

    // What the size of K tells you > figcaption
    "Each step to the right multiplies <i>K</i> by a large factor. The bars show the equilibrium mixture for <i>K</i> = 10<sup>−6</sup>, 1 and 10<sup>6</sup>. The band boundaries are a rough guide. <i>K</i> says how far, never how fast.": "",

    // What the size of K tells you > li
    "<b>K ≪ 1</b><span>Mostly reactants. The reaction hardly proceeds (for example K = 10<sup>−10</sup>).</span>": "",

    // What the size of K tells you > li
    "<b>K &lt; 1</b><span>Reactants are favoured, but there is some product.</span>": "",

    // What the size of K tells you > li
    "<b>K ≈ 1</b><span>Significant amounts of both reactants and products.</span>": "",

    // What the size of K tells you > li
    "<b>K &gt; 1</b><span>Products are favoured, with some reactants left.</span>": "",

    // What the size of K tells you > li
    "<b>K ≫ 1</b><span>Mostly products. The reaction goes almost to completion (for example K = 10<sup>10</sup>).</span>": "",

    // What the size of K tells you > key idea > p
    "K tells you how far a reaction goes, not how fast. A reaction with an enormous K can still be too slow to notice. The value of K depends only on temperature: change the temperature and K changes.": "",

    // What the size of K tells you > h3
    "K for the reverse reaction": "",

    // What the size of K tells you > p
    "If you write an equation backwards, the products become reactants and the expression turns upside down. So at the same temperature:": "",

    // What the size of K tells you > equation > dd
    "equilibrium constant for the equation as written": "",

    // What the size of K tells you > equation > dd
    "equilibrium constant for the reverse equation, same temperature": "",

    // What the size of K tells you > worked example > h3
    "K for a reversed equation": "",

    // What the size of K tells you > worked example > p
    "At 700 K, <i>K</i> = 54 for <span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2HI(g) &lt;=&gt; H2(g) + I2(g)</span> at 700 K.": "",

    // What the size of K tells you > worked example > data-title attribute
    "Write both expressions": "",

    // What the size of K tells you > worked example > p
    "Comparing them shows the relationship.": "",

    // What the size of K tells you > worked example > data-title attribute
    "Spot the inversion": "",

    // What the size of K tells you > worked example > p
    "One is the other turned upside down, so K′ = 1/K.": "",

    // What the size of K tells you > worked example > data-title attribute
    "Round to the data": "",

    // What the size of K tells you > worked example > p
    "K was given to 2 significant figures.": "",

    // What the size of K tells you > worked example > p
    "<i>K</i>′ = 0.019. Decomposition of HI hardly happens at 700 K, while its formation is favoured.": "",

    // What the size of K tells you > try it > p
    "At a certain temperature, <i>K</i> = 800 for <span class=\"chem\">2NO(g) + O2(g) &lt;=&gt; 2NO2(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2NO2(g) &lt;=&gt; 2NO(g) + O2(g)</span> at the same temperature.": "",

    // What the size of K tells you > try it > li
    "Is the second equation the first one reversed, with the same coefficients?": "",

    // What the size of K tells you > try it > li
    "Yes, so <i>K</i>′ = 1 / 800.": "",

    // What the size of K tells you > try it > p
    "A large K one way means a small K the other way.": "",

    // What the size of K tells you > p
    "If you multiply all the coefficients by 2, every power doubles and K is squared. If you halve them, K becomes √K. The guide names only the reverse relationship, but scaling follows from the same rule: the coefficients are the powers.": "",

    // What the size of K tells you > try it > p
    "At a certain temperature, <i>K</i> = 20 for <span class=\"chem\">SO2(g) + ½O2(g) &lt;=&gt; SO3(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span>.": "",

    // What the size of K tells you > try it > li
    "The second equation is the first with every coefficient doubled. What happens to each power?": "",

    // What the size of K tells you > try it > li
    "Each power doubles, so the whole expression is squared: 20<sup>2</sup>.": "",

    // What the size of K tells you > common mistake > p
    "The K for a reversed reaction is 1/K, not −K. K is a ratio of concentrations and is always positive.": "",

    // What the size of K tells you > not needed for IB > p
    "You need to know that K depends on temperature and which way it changes (next section). Calculating K at a new temperature (the van ’t Hoff equation) is not required.": "",

    // What the size of K tells you > Additional HL > p
    "At HL you will connect the size of K to the Gibbs energy change: a negative Δ<i>G</i>° means K &gt; 1. See <a href=\"#gibbs\">K and ΔG°</a> below.": "",

    // What the size of K tells you > data-title attribute
    "Size of K and the reverse reaction: quick check": "",

    // Le Châtelier’s principle > data-toc attribute
    // Le Châtelier’s principle > h2
    "Le Châtelier’s principle": "",

    // Le Châtelier’s principle > p
    "An equilibrium mixture is balanced. Disturb it, by adding a substance, squeezing it or heating it, and it stops being at equilibrium. It then reacts until it reaches a new equilibrium. <dfn data-def=\"If a system at equilibrium is subjected to a change, the position of equilibrium shifts so as to partially counteract (oppose) the change.\">Le Châtelier’s principle</dfn> predicts which way it goes:": "",

    // Le Châtelier’s principle > data-def attribute
    "If a system at equilibrium is subjected to a change, the position of equilibrium shifts so as to partially counteract (oppose) the change.": "",

    // Le Châtelier’s principle > key idea > p
    "If a system at equilibrium is subjected to a change, the position of equilibrium shifts in the direction that partially counteracts the change.": "",

    // Le Châtelier’s principle > p
    "“Partially” matters. The system never fully cancels the change. If you add a reactant, some of it is used up, but there is still more of it than before you added it.": "",

    // Le Châtelier’s principle > h3
    "Changing a concentration": "",

    // Le Châtelier’s principle > p
    "Add a reactant, or remove a product, and the position shifts to the right: the system uses up some of the added reactant, or makes more of the removed product. Remove a reactant, or add a product, and it shifts to the left. K does not change. The new mixture has different concentrations that fit the same K.": "",

    // Le Châtelier’s principle > p
    "Example: cobalt(II) chloride solution contains a pink and a blue complex in equilibrium.": "",

    // Le Châtelier’s principle > equation > dt
    "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>": "",

    // Le Châtelier’s principle > equation > dd
    "pink": "",

    // Le Châtelier’s principle > equation > dt
    "[CoCl<sub>4</sub>]<sup>2−</sup>": "",

    // Le Châtelier’s principle > equation > dd
    "blue": "",

    // Le Châtelier’s principle > p
    "Adding concentrated hydrochloric acid (more Cl<sup>−</sup>) turns the solution bluer. Adding silver nitrate removes Cl<sup>−</sup> as a white precipitate of silver chloride and turns it pinker.": "",

    // Le Châtelier’s principle > h3
    "Changing the pressure": "",

    // Le Châtelier’s principle > p
    "For a reaction of gases, pressure depends on the number of gas molecules. Increasing the pressure (usually by squeezing the mixture into a smaller volume) shifts the position towards the side with fewer gas molecules, because that lowers the pressure again. Decreasing the pressure shifts it towards more gas molecules.": "",

    // Le Châtelier’s principle > li
    "<span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span>: 4 mol of gas → 2 mol. Higher pressure shifts it right, giving more ammonia.": "",

    // Le Châtelier’s principle > li
    "<span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span>: 2 mol → 2 mol. Pressure has no effect on the position.": "",

    // Le Châtelier’s principle > p
    "K does not change. Squeezing the mixture raises every concentration at once; the shift then brings the ratio back to the same K.": "",

    // Le Châtelier’s principle > h3
    "Changing the temperature": "",

    // Le Châtelier’s principle > p
    "Temperature is different: it is the only change that alters K. Raising the temperature favours the <b>endothermic</b> direction, which absorbs some of the added heat. Lowering it favours the <b>exothermic</b> direction.": "",

    // Le Châtelier’s principle > table > caption
    "The effect of temperature on K": "",

    // Le Châtelier’s principle > table > th
    "Forward reaction": "",

    // Le Châtelier’s principle > table > th
    // Le Châtelier’s principle > figure label
    "Raise the temperature": "",

    // Le Châtelier’s principle > table > th
    "Lower the temperature": "",

    // Le Châtelier’s principle > table > th
    "Exothermic (Δ<i>H</i> &lt; 0)": "",

    // Le Châtelier’s principle > table > td
    "shifts left; K decreases": "",

    // Le Châtelier’s principle > table > td
    "shifts right; K increases": "",

    // Le Châtelier’s principle > table > th
    "Endothermic (Δ<i>H</i> &gt; 0)": "",

    // Le Châtelier’s principle > p
    "Example: <span class=\"chem\">2NO2(g) &lt;=&gt; N2O4(g)</span>, Δ<i>H</i> = −57 kJ mol<sup>−1</sup>. NO<sub>2</sub> is brown and N<sub>2</sub>O<sub>4</sub> is colourless. A sealed tube of the mixture turns darker brown in hot water (shift left) and paler in ice (shift right).": "",

    // Le Châtelier’s principle > h3
    "Adding a catalyst": "",

    // Le Châtelier’s principle > p
    "A catalyst provides an alternative pathway with a lower activation energy for the forward <em>and</em> the backward reaction, so both rates increase by the same factor. Equilibrium is reached sooner, but the position and K do not change.": "",

    // Le Châtelier’s principle > table > caption
    "Summary: effect on position and on K": "",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Change": "",

    // Le Châtelier’s principle > table > th
    "Position of equilibrium": "",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Value of K": "",

    // Le Châtelier’s principle > table > th
    "Add a reactant / remove a product": "",

    // Le Châtelier’s principle > table > td
    // Le Châtelier’s principle > figure label
    "shifts right": "",

    // Le Châtelier’s principle > table > td
    "no change": "",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Increase pressure": "",

    // Le Châtelier’s principle > table > td
    "shifts towards fewer gas molecules (no shift if equal)": "",

    // Le Châtelier’s principle > table > th
    "Raise temperature": "",

    // Le Châtelier’s principle > table > td
    "shifts in the endothermic direction": "",

    // Le Châtelier’s principle > table > td
    "changes (up if forward is endothermic)": "",

    // Le Châtelier’s principle > table > th
    // Le Châtelier’s principle > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Add a catalyst": "",

    // Le Châtelier’s principle > table > td
    "no change (equilibrium reached sooner)": "",

    // Le Châtelier’s principle > widget > data-title attribute
    "Le Châtelier explorer": "",

    // Le Châtelier’s principle > widget > figcaption
    "Pick a system and make changes one at a time. Each change is numbered on the graph. Watch for a sudden jump (a concentration or pressure change) or a smooth drift (a temperature change), and check the readout to see whether K changed. The numbers come from a simple model and show the direction and rough size of each change, not data to learn.": "",

    // Le Châtelier’s principle > aria-label attribute
    "Adding a reactant: bars for reactant and product at equilibrium, just after the reactant is added when the reactant bar is taller, and at the new equilibrium where the reactant is partly used and the product is higher. K is unchanged.": "",

    // Le Châtelier’s principle > figure label
    "Add a reactant": "",

    // Le Châtelier’s principle > figure label
    // Equilibrium calculations > Additional HL > figure label
    "equilibrium": "",

    // Le Châtelier’s principle > figure label
    "A added": "",

    // Le Châtelier’s principle > figure label
    "new equilibrium": "",

    // Le Châtelier’s principle > figure label
    "shifts right: uses some of the A": "",

    // Le Châtelier’s principle > figure label
    "K unchanged": "",

    // Le Châtelier’s principle > aria-label attribute
    "Raising the pressure on N₂ + 3H₂ ⇌ 2NH₃: four moles of gas on the left against two on the right, so the position shifts right; with equal numbers of moles there is no shift; K is unchanged.": "",

    // Le Châtelier’s principle > figure label
    "Raise the pressure": "",

    // Le Châtelier’s principle > figure label
    "N₂ + 3H₂ ⇌ 2NH₃": "",

    // Le Châtelier’s principle > figure label
    "4 mol gas": "",

    // Le Châtelier’s principle > figure label
    "2 mol gas": "",

    // Le Châtelier’s principle > figure label
    "higher pressure favours fewer gas molecules": "",

    // Le Châtelier’s principle > figure label
    "equal moles on both sides: no shift": "",

    // Le Châtelier’s principle > aria-label attribute
    "Raising the temperature of an exothermic reaction: the system absorbs the heat by shifting left, the endothermic direction, and K decreases; cooling shifts right and K increases.": "",

    // Le Châtelier’s principle > figure label
    "A + B ⇌ C + heat": "",

    // Le Châtelier’s principle > figure label
    "(forward exothermic)": "",

    // Le Châtelier’s principle > figure label
    "heat added: the system absorbs heat": "",

    // Le Châtelier’s principle > figure label
    "shifts left, the endothermic way": "",

    // Le Châtelier’s principle > figure label
    "K decreases": "",

    // Le Châtelier’s principle > figure label
    "cooling: shifts right, K increases": "",

    // Le Châtelier’s principle > figure label
    "only temperature changes K": "",

    // Le Châtelier’s principle > aria-label attribute
    "Adding a catalyst: an energy profile with a lower barrier for both directions, so both rates increase equally; the position of equilibrium and K do not change, but equilibrium is reached sooner.": "",

    // Le Châtelier’s principle > figure label
    "lower barrier, both ways": "",

    // Le Châtelier’s principle > figure label
    "forward and backward rates rise": "",

    // Le Châtelier’s principle > figure label
    "by the same factor": "",

    // Le Châtelier’s principle > figure label
    "no shift, K unchanged": "",

    // Le Châtelier’s principle > figure label
    "equilibrium is reached sooner": "",

    // Le Châtelier’s principle > figcaption
    "Four changes and the response to each. Only the temperature change alters <i>K</i>. The bar heights and particle numbers are illustrative.": "",

    // Le Châtelier’s principle > h3
    "Reading concentration–time graphs": "",

    // Le Châtelier’s principle > li
    "One line jumps suddenly, then the others adjust: that substance was added or removed.": "",

    // Le Châtelier’s principle > li
    "All gas concentrations jump by the same factor at once: the volume (pressure) was changed.": "",

    // Le Châtelier’s principle > li
    "No jump, but the lines drift smoothly to new levels: the temperature was changed, and K has a new value.": "",

    // Le Châtelier’s principle > li
    "Nothing changes at all: a catalyst was added to a system already at equilibrium.": "",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which the reactant line jumps up at one moment then falls while the product line rises.": "",

    // Le Châtelier’s principle > figure label
    "Reactant added": "",

    // Le Châtelier’s principle > figure label
    // Equilibrium calculations > Additional HL > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Time": "",

    // Le Châtelier’s principle > figure label
    "Concentration": "",

    // Le Châtelier’s principle > figure label
    "add R": "",

    // Le Châtelier’s principle > figure label
    "one line jumps, then the others adjust": "",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which both lines jump up together at one moment, then the reactant falls and the product rises.": "",

    // Le Châtelier’s principle > figure label
    "Volume halved": "",

    // Le Châtelier’s principle > figure label
    "squeeze": "",

    // Le Châtelier’s principle > figure label
    "all gases jump by the same factor": "",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph with no jump at the change: both lines drift smoothly to new levels.": "",

    // Le Châtelier’s principle > figure label
    "Temperature changed": "",

    // Le Châtelier’s principle > figure label
    "heat": "",

    // Le Châtelier’s principle > figure label
    "no jump: smooth drift to new levels": "",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which both lines stay flat when a catalyst is added.": "",

    // Le Châtelier’s principle > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Catalyst added": "",

    // Le Châtelier’s principle > figure label
    "catalyst": "",

    // Le Châtelier’s principle > figure label
    "nothing changes at equilibrium": "",

    // Le Châtelier’s principle > figcaption
    "How to read a concentration–time graph for a system at equilibrium (R = reactant, P = product). Look at the moment of change: a jump of one line, a jump of all lines, a smooth drift, or nothing at all.": "",

    // Le Châtelier’s principle > h3
    "Rate against yield in industry": "",

    // Le Châtelier’s principle > p
    "In the Haber process, <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> is exothermic. A low temperature would give a higher equilibrium yield, but the rate would be far too slow. Plants therefore use a compromise temperature, a high pressure (fewer gas molecules on the right; limited by the cost of equipment and energy), an iron catalyst to raise the rate, and they remove ammonia as it forms so that the position keeps shifting right. You will be given the conditions in a question; you do not need to memorize them.": "",

    // Le Châtelier’s principle > aria-label attribute
    "Schematic graph against temperature: the equilibrium yield of an exothermic reaction falls as temperature rises while the rate rises; a shaded band between marks a compromise temperature.": "",

    // Le Châtelier’s principle > figure label
    "Temperature →": "",

    // Le Châtelier’s principle > figure label
    "Relative value": "",

    // Le Châtelier’s principle > figure label
    "equilibrium yield": "",

    // Le Châtelier’s principle > figure label
    "rate": "",

    // Le Châtelier’s principle > figure label
    "compromise": "",

    // Le Châtelier’s principle > figure label
    "low T: high yield,": "",

    // Le Châtelier’s principle > figure label
    "rate too slow": "",

    // Le Châtelier’s principle > figure label
    "high T: fast,": "",

    // Le Châtelier’s principle > figure label
    "low yield": "",

    // Le Châtelier’s principle > figcaption
    "Exothermic reaction such as the Haber process: a low temperature favours yield, a high temperature favours rate. Plants use a compromise temperature and add a catalyst, which raises the rate curve without changing the yield curve. Schematic.": "",

    // Le Châtelier’s principle > common mistake > p
    "Saying “a catalyst increases the yield” or “increasing pressure increases K” loses marks. A catalyst changes only how fast equilibrium is reached. Only temperature changes K. And for temperature, check both parts: the direction of the shift and the direction of K’s change go together.": "",

    // Le Châtelier’s principle > exam tip (shown in English + translation) > p
    "Le Châtelier answers usually score one mark for the direction of shift and one for the reason. Give a specific reason: “fewer moles of gas on the right (2 compared with 4)” or “the forward reaction is exothermic”. “It shifts to oppose the change” on its own does not earn the reason mark.": "",

    // Le Châtelier’s principle > not needed for IB > p
    "Adding an unreactive gas to a container at constant volume, and explanations using partial pressures, are not in the guide. Stick to changes of concentration, pressure (by changing volume), temperature and catalysts.": "",

    // Le Châtelier’s principle > data-title attribute
    "Le Châtelier’s principle: quick check": "",

    // The reaction quotient, Q > Additional HL > data-toc attribute
    "Reaction quotient Q": "",

    // The reaction quotient, Q > Additional HL > h2
    "The reaction quotient, <i>Q</i>": "",

    // The reaction quotient, Q > Additional HL > p
    "K uses equilibrium concentrations. But you can put <em>any</em> set of concentrations into the same expression. The result is the <dfn data-def=\"The value of the equilibrium expression calculated with the concentrations at a given moment, which need not be equilibrium concentrations.\">reaction quotient</dfn>, <i>Q</i>. Comparing Q with K tells you whether a mixture is at equilibrium and, if not, which way it will react.": "",

    // The reaction quotient, Q > Additional HL > data-def attribute
    "The value of the equilibrium expression calculated with the concentrations at a given moment, which need not be equilibrium concentrations.": "",

    // The reaction quotient, Q > equation > Additional HL > maths line
    "<i>Q</i> = <span class=\"frac\"><span>[C]<sup><i>c</i></sup>[D]<sup><i>d</i></sup></span><span>[A]<sup><i>a</i></sup>[B]<sup><i>b</i></sup></span></span> &nbsp; (any moment)": "",

    // The reaction quotient, Q > equation > Additional HL > dd
    "concentration of X at the moment considered <span class=\"unit\">mol dm-3</span>": "",

    // The reaction quotient, Q > equation > Additional HL > dd
    "reaction quotient (same form as K)": "",

    // The reaction quotient, Q > Additional HL > aria-label attribute
    "Number line: K marked at the centre; to its left Q is less than K, too little product, so net forward reaction towards K; to its right Q is greater than K, too much product, so net backward reaction towards K; equal means equilibrium.": "",

    // The reaction quotient, Q > Additional HL > figure label
    "Q compared with K": "",

    // The reaction quotient, Q > Additional HL > figure label
    "Q increases →": "",

    // The reaction quotient, Q > Additional HL > figure label
    // The reaction quotient, Q > table > Additional HL > td
    "at equilibrium": "",

    // The reaction quotient, Q > Additional HL > figure label
    "too little product": "",

    // The reaction quotient, Q > Additional HL > figure label
    "net forward reaction": "",

    // The reaction quotient, Q > Additional HL > figure label
    "too much product": "",

    // The reaction quotient, Q > Additional HL > figure label
    "net backward reaction": "",

    // The reaction quotient, Q > Additional HL > figure label
    "The mixture always moves so that Q approaches K.": "",

    // The reaction quotient, Q > Additional HL > figcaption
    "Q is the equilibrium expression evaluated with the concentrations you have now. Whichever side of <i>K</i> it lies on, the net reaction moves it back to <i>K</i>. Worked example: <i>Q</i> = 8.0 × 10<sup>−3</sup> is right of <i>K</i> = 4.6 × 10<sup>−3</sup>, so the backward reaction runs.": "",

    // The reaction quotient, Q > table > Additional HL > caption
    "Comparing Q with K": "",

    // The reaction quotient, Q > table > Additional HL > th
    // widget string (assets/js/widgets-r2-3.js)
    "Comparison": "",

    // The reaction quotient, Q > table > Additional HL > th
    "Meaning": "",

    // The reaction quotient, Q > table > Additional HL > th
    "What happens": "",

    // The reaction quotient, Q > table > Additional HL > td
    "too little product for equilibrium": "",

    // The reaction quotient, Q > table > Additional HL > td
    "net forward reaction until Q = K": "",

    // The reaction quotient, Q > table > Additional HL > td
    "no net change": "",

    // The reaction quotient, Q > table > Additional HL > td
    "too much product for equilibrium": "",

    // The reaction quotient, Q > table > Additional HL > td
    "net backward reaction until Q = K": "",

    // The reaction quotient, Q > Additional HL > p
    "This is the reasoning behind Le Châtelier’s principle. Adding a reactant makes the bottom of Q bigger, so Q drops below K, and the forward reaction runs until Q is back up to K. Heating an exothermic reaction does not change Q at that moment, but it lowers K, so now Q &gt; K and the backward reaction runs.": "",

    // The reaction quotient, Q > worked example > Additional HL > h3
    "Which way will it go?": "",

    // The reaction quotient, Q > worked example > Additional HL > p
    "For <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span>, <i>K</i> = 4.6 × 10<sup>−3</sup> at 298 K. A mixture at 298 K has [N<sub>2</sub>O<sub>4</sub>] = 0.050 mol dm<sup>−3</sup> and [NO<sub>2</sub>] = 0.020 mol dm<sup>−3</sup>. Determine the direction of net reaction.": "",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Write the expression": "",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q has the same form as K.": "",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Substitute the concentrations you have": "",

    // The reaction quotient, Q > worked example > Additional HL > p
    "These are not equilibrium values, which is why the result is Q, not K.": "",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Compare with K": "",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q is bigger than K, so there is too much product.": "",

    // The reaction quotient, Q > worked example > Additional HL > maths line
    "8.0 × 10<sup>−3</sup> &gt; 4.6 × 10<sup>−3</sup>: <b>net backward reaction</b>": "",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q &gt; K, so NO<sub>2</sub> combines to form N<sub>2</sub>O<sub>4</sub> until Q falls to 4.6 × 10<sup>−3</sup>.": "",

    // The reaction quotient, Q > widget > Additional HL > data-title attribute
    "Q against K": "",

    // The reaction quotient, Q > widget > Additional HL > figcaption
    "Move the concentration sliders. Q moves along the powers-of-ten scale and the arrow shows which way it must travel to reach K. Try to find a mixture that is exactly at equilibrium.": "",

    // The reaction quotient, Q > try it > Additional HL > p
    "For <span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span>, <i>K</i> = 85. A mixture contains [SO<sub>2</sub>] = 0.80, [O<sub>2</sub>] = 0.50 and [SO<sub>3</sub>] = 0.20 mol dm<sup>−3</sup>. Calculate Q. (Then decide which way it will react.)": "",

    // The reaction quotient, Q > try it > Additional HL > li
    "<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> / ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).": "",

    // The reaction quotient, Q > try it > Additional HL > p
    "Q = 0.125, much less than K = 85, so there is a net forward reaction: more SO<sub>3</sub> forms.": "",

    // The reaction quotient, Q > common mistake > Additional HL > p
    "Do not reverse the comparison. Q &lt; K means the mixture is short of products, so it moves forward. A quick check: the reaction always moves so that Q gets closer to K.": "",

    // The reaction quotient, Q > Additional HL > data-title attribute
    "Reaction quotient: quick check": "",

    // Equilibrium calculations > Additional HL > data-toc attribute
    // Equilibrium calculations > Additional HL > h2
    "Equilibrium calculations": "",

    // Equilibrium calculations > Additional HL > p
    "The equilibrium law lets you work out the composition of an equilibrium mixture. The tool is an <dfn data-def=\"A table with rows for Initial amounts, the Change on reaching equilibrium, and the Equilibrium amounts, used to organize an equilibrium calculation.\">ICE table</dfn>: a row of Initial amounts, a row of Changes, and a row of Equilibrium amounts, with one column per species.": "",

    // Equilibrium calculations > Additional HL > data-def attribute
    "A table with rows for Initial amounts, the Change on reaching equilibrium, and the Equilibrium amounts, used to organize an equilibrium calculation.": "",

    // Equilibrium calculations > Additional HL > h3
    "Method in words": "",

    // Equilibrium calculations > Additional HL > li
    "Write the balanced equation and the K expression.": "",

    // Equilibrium calculations > Additional HL > li
    "Fill in the initial amounts (or concentrations).": "",

    // Equilibrium calculations > Additional HL > li
    "Use the coefficients as a mole ratio to write every change in terms of one value: known from the data, or <i>x</i>.": "",

    // Equilibrium calculations > Additional HL > li
    "Equilibrium = initial + change, for every species.": "",

    // Equilibrium calculations > Additional HL > li
    "If you have amounts in mol, divide by the volume to get concentrations.": "",

    // Equilibrium calculations > Additional HL > li
    "Substitute equilibrium concentrations into K.": "",

    // Equilibrium calculations > table > Additional HL > caption
    "ICE table for <span class=\"chem\">PCl5 &lt;=&gt; PCl3 + Cl2</span> (1.50 dm<sup>3</sup>)": "",

    // Equilibrium calculations > table > Additional HL > th
    "PCl<sub>5</sub>": "",

    // Equilibrium calculations > table > Additional HL > th
    "PCl<sub>3</sub>": "",

    // Equilibrium calculations > table > Additional HL > th
    "Cl<sub>2</sub>": "",

    // Equilibrium calculations > table > Additional HL > th
    "I / mol": "",

    // Equilibrium calculations > table > Additional HL > th
    "C / mol": "",

    // Equilibrium calculations > table > Additional HL > th
    "E / mol": "",

    // Equilibrium calculations > table > Additional HL > th
    "E / mol dm<sup>−3</sup>": "",

    // Equilibrium calculations > Additional HL > p
    "Divide by 1.50 dm<sup>3</sup> to get the last row. Then <i>K</i> = 0.0800 × 0.0800 ÷ 0.0533 = 0.120.": "",

    // Equilibrium calculations > Additional HL > aria-label attribute
    "Concentration–time graph for PCl₅ ⇌ PCl₃ + Cl₂ in the worked example: PCl₅ falls from 0.133 to 0.0533 mol per dm³ while PCl₃ and Cl₂ rise together from 0 to 0.0800 mol per dm³, then all three stay constant.": "",

    // Equilibrium calculations > Additional HL > figure label
    "Concentration / mol dm⁻³": "",

    // Equilibrium calculations > Additional HL > figure label
    "[PCl₅] E: 0.0533": "",

    // Equilibrium calculations > Additional HL > figure label
    "[PCl₃] = [Cl₂] E: 0.0800": "",

    // Equilibrium calculations > Additional HL > figcaption
    "The ICE table (left) and the concentration–time graph (right) show the same story. Row I is the left edge of the graph, row E is the flat part on the right, and the Change row is the distance travelled between them.": "",

    // Equilibrium calculations > worked example > Additional HL > h3
    "K from initial and equilibrium amounts": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "0.200 mol of PCl<sub>5</sub> is heated in a sealed 1.50 dm<sup>3</sup> flask. At equilibrium the flask contains 0.120 mol of Cl<sub>2</sub>. <span class=\"chem\">PCl5(g) &lt;=&gt; PCl3(g) + Cl2(g)</span>. Calculate K at this temperature.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Initial row": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "Only PCl<sub>5</sub> is present at the start.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Change row from the known value": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "0.120 mol of Cl<sub>2</sub> formed. The ratio is 1 : 1 : 1.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Equilibrium row": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "Initial + change.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Convert to concentrations": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "1 mol of gas becomes 2 mol, so the volume does not cancel.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Substitute into K": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "Round once, at the end, to 3 significant figures.": "",

    // Equilibrium calculations > common mistake > Additional HL > p
    "Two common slips: forgetting to use the mole ratio in the Change row (2<i>x</i>, not <i>x</i>, for a coefficient of 2), and putting amounts in mol straight into K. Divide by the volume unless the total moles of gas are the same on both sides, and even then it is safer to divide.": "",

    // Equilibrium calculations > Additional HL > h3
    "When K is very small": "",

    // Equilibrium calculations > Additional HL > p
    "If K is very small, the reaction hardly proceeds. The change <i>x</i> is then tiny compared with the starting concentrations of the reactants, so you can treat each reactant’s equilibrium concentration as equal to its initial concentration: <span class=\"mono\">c − <i>x</i> ≈ c</span>. This turns the problem into one you can solve with a square root. A common rule of thumb is that the approximation is safe when <i>x</i> is under about 5 % of the starting concentration. The guide only asks you to state and use the approximation, so treat the 5 % check as a sensible habit rather than a required step.": "",

    // Equilibrium calculations > worked example > Additional HL > h3
    "Using the small-K approximation": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "At a certain temperature, <i>K</i> = 1.0 × 10<sup>−13</sup> for <span class=\"chem\">2HF(g) &lt;=&gt; H2(g) + F2(g)</span>. Pure HF with an initial concentration of 2.00 mol dm<sup>−3</sup> is allowed to reach equilibrium. Calculate [H<sub>2</sub>] at equilibrium.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Set up the ICE rows with x": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "Let [H<sub>2</sub>] = [F<sub>2</sub>] = <i>x</i>. By the ratio, 2<i>x</i> of HF reacts.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Make the approximation": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "K is tiny, so 2<i>x</i> is negligible next to 2.00.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Solve": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "Substitute and take the square root.": "",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Check the approximation": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "2<i>x</i> is about 1.3 × 10<sup>−6</sup>, far less than 5 % of 2.00.": "",

    // Equilibrium calculations > worked example > Additional HL > maths line
    "approximation justified": "",

    // Equilibrium calculations > worked example > Additional HL > p
    "[H<sub>2</sub>] = 6.3 × 10<sup>−7</sup> mol dm<sup>−3</sup>": "",

    // Equilibrium calculations > widget > Additional HL > data-title attribute
    "ICE-table solver": "",

    // Equilibrium calculations > widget > Additional HL > figcaption
    "Choose a problem type and a reaction, then change the data. The table and working update as you type. In small-K mode the check compares the approximate answer with the exact one, so you can see when the approximation starts to fail.": "",

    // Equilibrium calculations > try it > Additional HL > p
    "0.400 mol of N<sub>2</sub>O<sub>4</sub> is placed in a 2.00 dm<sup>3</sup> vessel. At equilibrium there is 0.120 mol of NO<sub>2</sub>. Calculate K for <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span>.": "",

    // Equilibrium calculations > try it > Additional HL > li
    "By the 1 : 2 ratio, 0.060 mol of N<sub>2</sub>O<sub>4</sub> reacted, so 0.340 mol is left.": "",

    // Equilibrium calculations > try it > Additional HL > li
    "[N<sub>2</sub>O<sub>4</sub>] = 0.170 and [NO<sub>2</sub>] = 0.0600 mol dm<sup>−3</sup>. K = (0.0600)<sup>2</sup> / 0.170.": "",

    // Equilibrium calculations > try it > Additional HL > p
    "Using amounts instead of concentrations would give 0.0424, twice too big.": "",

    // Equilibrium calculations > try it > Additional HL > p
    "For <span class=\"chem\">N2(g) + O2(g) &lt;=&gt; 2NO(g)</span>, <i>K</i> = 4.0 × 10<sup>−6</sup>. Starting with [N<sub>2</sub>] = 0.80 and [O<sub>2</sub>] = 0.20 mol dm<sup>−3</sup>, calculate [NO] at equilibrium.": "",

    // Equilibrium calculations > try it > Additional HL > li
    "Assume [N<sub>2</sub>] and [O<sub>2</sub>] do not change noticeably.": "",

    // Equilibrium calculations > try it > Additional HL > li
    "[NO]<sup>2</sup> = 4.0 × 10<sup>−6</sup> × 0.80 × 0.20.": "",

    // Equilibrium calculations > exam tip (shown in English + translation) > Additional HL > p
    "State the approximation in words when you use it: “K is very small, so [reactant] at equilibrium ≈ [reactant] initially”. The markscheme often gives a mark for it.": "",

    // Equilibrium calculations > not needed for IB > Additional HL > p
    "Quadratic equations will not be assessed. If an equilibrium problem seems to need the quadratic formula, look for a perfect square or for the small-K approximation.": "",

    // Equilibrium calculations > Additional HL > data-title attribute
    "Equilibrium calculations: quick check": "",

    // The equilibrium constant and Gibbs energy > Additional HL > data-toc attribute
    "K and ΔG°": "",

    // The equilibrium constant and Gibbs energy > Additional HL > h2
    "The equilibrium constant and Gibbs energy": "",

    // The equilibrium constant and Gibbs energy > Additional HL > p
    "In <a href=\"r1-4.html\">Reactivity 1.4</a> you use the standard Gibbs energy change, Δ<i>G</i>°, to judge whether a reaction is spontaneous. K and Δ<i>G</i>° are two measures of the same thing: where the position of equilibrium lies. They are linked by:": "",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > maths line
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>": "",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span>": "",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "temperature <span class=\"unit\">K</span>": "",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "equilibrium constant at T": "",

    // The equilibrium constant and Gibbs energy > data booklet note > Additional HL > p
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> and <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> are in the data booklet. Rearranged: ln <i>K</i> = −Δ<i>G</i>° / <i>RT</i>, so <i>K</i> = e<sup>−Δ<i>G</i>°/<i>RT</i></sup>.": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > caption
    "Sign of ΔG° and size of K": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "ln <i>K</i>": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    // widget string (assets/js/widgets-r2-3.js)
    "Position": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "negative": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "positive": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "products favoured": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "zero": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "similar amounts of both": "",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "reactants favoured": "",

    // The equilibrium constant and Gibbs energy > Additional HL > aria-label attribute
    "Graph of log base 10 of K against ΔG° at 298 K: a straight line sloping down through K equals 1 at ΔG° zero; ΔG° of minus 33.0 gives K 6.13 times 10 to the 5, ΔG° of plus 27.1 gives K 1.8 times 10 to the minus 5.": "",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° / kJ mol⁻¹": "",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "log₁₀ K": "",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "ΔG° negative: K > 1": "",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "ΔG° positive: K < 1": "",

    // The equilibrium constant and Gibbs energy > Additional HL > figcaption
    "At 298 K, log<sub>10</sub> <i>K</i> = −Δ<i>G</i>° / 5.70 (Δ<i>G</i>° in kJ mol<sup>−1</sup>). Every 5.7 kJ mol<sup>−1</sup> changes <i>K</i> by a factor of ten, which is why a few tens of kJ mol<sup>−1</sup> span many powers of ten. The two marked points are from the worked example and the Try it.": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > h3
    // widget string (assets/js/widgets-r2-3.js)
    "K from ΔG°": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "For a reaction at 298 K, Δ<i>G</i>° = −33.0 kJ mol<sup>−1</sup>. Calculate K.": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Convert to joules": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "R is in J K<sup>−1</sup> mol<sup>−1</sup>, so ΔG° must be in J mol<sup>−1</sup>.": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Find ln K": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "Rearrange ΔG° = −RT ln K.": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > maths line
    "ln <i>K</i> = <span class=\"frac\"><span>−(−33 000)</span><span>8.31 × 298</span></span> = 13.326": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Take the exponential": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "Use e<sup>x</sup>, not 10<sup>x</sup>: the equation uses the natural logarithm.": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Round and check": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "ΔG° is negative, so K must be greater than 1. It is.": "",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "<i>K</i> = 6.13 × 10<sup>5</sup>: products strongly favoured.": "",

    // The equilibrium constant and Gibbs energy > widget > Additional HL > data-title attribute
    "From ΔG° to K and back": "",

    // The equilibrium constant and Gibbs energy > widget > Additional HL > figcaption
    "Move ΔG° and the temperature, or switch to “ΔG° from K” and type a value of K. Notice how a few tens of kJ mol<sup>−1</sup> change K by many powers of ten.": "",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > p
    "An equilibrium has <i>K</i> = 1.8 × 10<sup>−5</sup> at 298 K. Calculate Δ<i>G</i>°, in kJ mol<sup>−1</sup>.": "",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > li
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>. ln(1.8 × 10<sup>−5</sup>) is negative, so expect a positive answer.": "",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > li
    "−8.31 × 298 × (−10.93) gives J mol<sup>−1</sup>. Divide by 1000.": "",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > maths line
    "Δ<i>G</i>° = −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) = +27 055 J mol<sup>−1</sup> = +27.1 kJ mol<sup>−1</sup>": "",

    // The equilibrium constant and Gibbs energy > common mistake > Additional HL > p
    "Putting ΔG° in kJ mol<sup>−1</sup> with R = 8.31 gives a K close to 1 every time, which is a factor-of-1000 error in the exponent. Use J mol<sup>−1</sup>, T in kelvin, and ln (not log).": "",

    // The equilibrium constant and Gibbs energy > not needed for IB > Additional HL > p
    "The equation Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i>, for mixtures that are not at equilibrium, belongs to Reactivity 1.4, not here. In this topic you only need Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>.": "",

    // The equilibrium constant and Gibbs energy > Additional HL > data-title attribute
    "K and ΔG°: quick check": "",

    // Where this topic stops > data-toc attribute
    "What is not in 2.3": "",

    // Where this topic stops > h2
    "Where this topic stops": "",

    // Where this topic stops > p
    "Equilibrium is a big subject in university chemistry. This table shows what the IB asks for and what you can leave alone.": "",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "",

    // Where this topic stops > table > th
    "Idea": "",

    // Where this topic stops > table > th
    "Status": "",

    // Where this topic stops > table > th
    "Dynamic equilibrium, K expressions for homogeneous reactions, size of K, K for the reverse reaction, Le Châtelier": "",

    // Where this topic stops > table > td
    "SL and HL core (2.3.1–2.3.4)": "",

    // Where this topic stops > table > th
    "Q, ICE-table calculations, the small-K approximation, Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>": "",

    // Where this topic stops > table > td
    "Additional HL (2.3.5–2.3.7)": "",

    // Where this topic stops > table > th
    "K<sub>a</sub>, K<sub>b</sub>, K<sub>w</sub> and pH": "",

    // Where this topic stops > table > td
    "Elsewhere: Reactivity 3.1": "",

    // Where this topic stops > table > th
    "Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i>; Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>°": "",

    // Where this topic stops > table > td
    "Elsewhere: Reactivity 1.4 (HL)": "",

    // Where this topic stops > table > th
    "K for heterogeneous equilibria, K<sub>p</sub> and partial pressures, K<sub>sp</sub>": "",

    // Where this topic stops > table > td
    "Not in the IB guide": "",

    // Where this topic stops > table > th
    "Solving quadratic equations for equilibrium concentrations": "",

    // Where this topic stops > table > td
    "Not assessed": "",

    // Where this topic stops > table > th
    "Van ’t Hoff equation; adding an inert gas at constant volume": "",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "",

    // Linking it up > p
    "These questions connect equilibrium with other parts of the course. Here are short answers.": "",

    // Linking it up > h3
    "How are physical equilibria such as liquid–vapour related to the particle model?": "",

    // Linking it up > p
    "In a sealed container, the fastest particles at the surface of a liquid escape, and vapour particles that hit the surface are captured. When the two rates are equal the vapour pressure is constant. Structure 1.1 describes the particles; this topic adds the idea that both processes keep going.": "",

    // Linking it up > h3
    "Why do industrial processes often run at conditions that do not give the highest yield?": "",

    // Linking it up > p
    "Because rate matters as much as yield. Conditions that favour a high equilibrium yield, such as a low temperature for an exothermic reaction, can make the rate too slow (Reactivity 2.2). Plants choose a compromise and use a catalyst to get to equilibrium faster.": "",

    // Linking it up > h3
    "How are K<sub>a</sub>, K<sub>b</sub> and K<sub>w</sub> related to K?": "",

    // Linking it up > p
    "They are equilibrium constants for particular reactions with water: ionization of an acid, a base, or water itself. They follow the same equilibrium law and depend only on temperature. You meet them in Reactivity 3.1.": "",

    // Linking it up > Additional HL > h3
    "Where else is the small-K approximation used?": "",

    // Linking it up > Additional HL > p
    "In weak-acid pH calculations (Reactivity 3.1, HL). A weak acid ionizes so little that its equilibrium concentration is taken as equal to its starting concentration, exactly as in this topic.": "",

    // Linking it up > Additional HL > h3
    "How are ΔG°, K and E° connected?": "",

    // Linking it up > Additional HL > p
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> links Gibbs energy to the position of equilibrium. In Reactivity 3.2 (HL), Δ<i>G</i>° = −<i>nFE</i>° links it to cell potentials. So a large positive E° means a negative Δ<i>G</i>° and a large K.": "",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "",

    // Exam-style practice > p
    "Work through the three levels in order. Questions you have not yet answered correctly come up first. In “SL core only” mode the Additional HL questions are left out.": "",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "",

    // Exam-style practice > data-title attribute
    "2.3 foundation": "",

    // Exam-style practice > h3
    "Exam standard": "",

    // Exam-style practice > data-title attribute
    "2.3 exam standard": "",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "",

    // Exam-style practice > data-title attribute
    "2.3 challenge": "",

    // Exam-style practice > Additional HL > h3
    "Additional HL only": "",

    // Exam-style practice > Additional HL > data-title attribute
    "2.3 Additional HL: Q, K calculations and ΔG°": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≫ 1: the equilibrium mixture is mostly products. The reaction goes almost to completion.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K > 1: products are favoured, but a useful amount of reactants is still present.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≈ 1: significant amounts of both reactants and products are present.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K < 1: reactants are favoured. Only some of the reactants have turned into products.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≪ 1: the equilibrium mixture is mostly reactants. The reaction hardly happens.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium constant, K": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Start with": "",

    // widget string (assets/js/widgets-r2-3.js)
    "only A (reactant)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "only B (product)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Play from 0 s": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Pause": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Two graphs against time for the reaction A ⇌ B. Top: the concentrations of A and B change, then level off. Bottom: the forward rate falls and the backward rate rises until they are equal.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Forward rate": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Backward rate": "",

    // widget string (assets/js/widgets-r2-3.js)
    "State": "",

    // widget string (assets/js/widgets-r2-3.js)
    "At equilibrium: the forward and backward rates are equal, so [A] and [B] stay constant. Both reactions are still happening.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Not yet at equilibrium: the forward rate is bigger, so there is a net change from A to B.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Not yet at equilibrium: the backward rate is bigger, so there is a net change from B to A.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "concentration / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "rate / mol dm⁻³ s⁻¹": "",

    // widget string (assets/js/widgets-r2-3.js)
    "time / s": "",

    // widget string (assets/js/widgets-r2-3.js)
    "equilibrium reached": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Ammonia (Haber process)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Sulfur trioxide (Contact process)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Hydrogen iodide": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Nitrogen dioxide and dinitrogen tetroxide": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Oxidation of ammonia": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Steam reforming of methane": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Making an ester (all liquids, one phase)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Iron(III) thiocyanate (aqueous)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Reaction": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Direction": "",

    // widget string (assets/js/widgets-r2-3.js)
    "as written": "",

    // widget string (assets/js/widgets-r2-3.js)
    "reversed": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Multiply the equation by": "",

    // widget string (assets/js/widgets-r2-3.js)
    "log₁₀ of K for the equation as first written": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K as first written": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Relationship": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K for your equation": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Extent": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Products go on top: {list}.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Reactants go underneath: {list}.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Each coefficient in the equation becomes a power. A coefficient of 1 is not written.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Square brackets mean the concentration at equilibrium, in mol dm<sup>−3</sup>.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Water is a product here, not the solvent, so [H<sub>2</sub>O] is part of the expression.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Water is the solvent and does not appear in the equation, so it is not in the expression.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = K (the same equation)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / K (reversed)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = K² (doubled)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / K² (reversed and doubled)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = √K (halved)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / √K (reversed and halved)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "N₂ + 3H₂ ⇌ 2NH₃ (Haber process)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "2NO₂ ⇌ N₂O₄ (brown and colourless gases)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "H₂ + I₂ ⇌ 2HI (equal gas moles)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Cobalt(II) chloride complexes (pink and blue, in solution)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "System at equilibrium": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Changes you can make": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Concentration against time. Each change you make is marked by a numbered dashed line; the lines show how the concentrations respond.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Shift of position": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Why": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium concentrations / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "What you would see": "",

    // widget string (assets/js/widgets-r2-3.js)
    "forward reaction endothermic": "",

    // widget string (assets/js/widgets-r2-3.js)
    "The system is at equilibrium. Choose a change.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "at {T} K": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Paler: less brown NO₂ is present.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Darker brown: more NO₂ is present.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Brown: NO₂ is brown, N₂O₄ is colourless.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "More blue: more [CoCl₄]²⁻ is present.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "More pink: more [Co(H₂O)₆]²⁺ is present.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Violet: a mixture of pink [Co(H₂O)₆]²⁺ and blue [CoCl₄]²⁻.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "All three gases are colourless, so you would see no change.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Add {f}": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Remove some {f}": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Add {ag} (removes {cl})": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Decrease pressure": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Heat": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Cool": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Reset": "",

    // widget string (assets/js/widgets-r2-3.js)
    "More {f} added": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Some {f} removed": "",

    // widget string (assets/js/widgets-r2-3.js)
    "{ag} added: it removes {cl} as a white precipitate of AgCl": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Pressure doubled by halving the volume": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Pressure halved by doubling the volume": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature raised to {T} K": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature lowered to {T} K": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Catalyst present": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Adding a reactant: the system uses up some of it by making more products, so the position shifts to the right. K does not change.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Removing a product: the system makes more of it to replace some of what was removed, so the position shifts to the right. K does not change.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Removing a reactant: the system makes more of it by turning products back into reactants, so the position shifts to the left. K does not change.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "There are {n} mol of gas on each side, so neither direction changes the pressure. The position does not move and K does not change. (All concentrations still change because the volume changed.)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Higher pressure favours the side with fewer gas molecules ({a} mol on the left, {b} mol on the right), because moving that way lowers the pressure. K does not change.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Lower pressure favours the side with more gas molecules ({a} mol on the left, {b} mol on the right), because moving that way raises the pressure. K does not change.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Raising the temperature favours the endothermic direction, which absorbs heat. Here that is the backward reaction, so the position shifts left and K decreases.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Raising the temperature favours the endothermic direction, which absorbs heat. Here that is the forward reaction, so the position shifts right and K increases.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Lowering the temperature favours the exothermic direction, which releases heat. Here that is the forward reaction, so the position shifts right and K increases.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Lowering the temperature favours the exothermic direction, which releases heat. Here that is the backward reaction, so the position shifts left and K decreases.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "A catalyst speeds up the forward and backward reactions by the same factor. The system is already at equilibrium, so nothing changes. After your next change, equilibrium is reached sooner.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "To the right (towards products). Net forward reaction until Q = K again.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "To the left (towards reactants). Net backward reaction until Q = K again.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "No shift: the mixture is still at equilibrium.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "{K} (unchanged)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "{a} → {b} at {T} K": "",

    // widget string (assets/js/widgets-r2-3.js)
    "time →": "",

    // widget string (assets/js/widgets-r2-3.js)
    "H₂ + I₂ ⇌ 2HI, K = 50.0": "",

    // widget string (assets/js/widgets-r2-3.js)
    "2SO₂ + O₂ ⇌ 2SO₃, K = 85": "",

    // widget string (assets/js/widgets-r2-3.js)
    "N₂O₄ ⇌ 2NO₂, K = 4.6 × 10⁻³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "A scale of values on a powers-of-ten axis, with K marked above the line and Q marked below it. An arrow shows which way Q must move to reach K.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Net reaction": "",

    // widget string (assets/js/widgets-r2-3.js)
    "[{f}] / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Q uses the concentrations right now, which need not be equilibrium values. K is fixed at this temperature.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "The mixture is at (or very close to) equilibrium. No net change.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Net forward reaction: products form and reactants are used up, so Q rises until it equals K.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Net backward reaction: reactants re-form and products are used up, so Q falls until it equals K.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Q rises: net forward": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Q falls: net backward": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Problem type": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Find K from equilibrium data": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Small K: find equilibrium concentrations": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Result": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Check": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Volume / dm³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial {f} / mol": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium {f} / mol": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial [{f}] / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "ICE table": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Type a volume greater than zero.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Type every amount as a number of moles, zero or more.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "With these numbers some amount at equilibrium would be zero or negative. Check the data: the known amount cannot be bigger than the reactants allow.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial / mol": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Change / mol": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium / mol": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "change in {f} = {a} − {b} = {c} mol": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Use the coefficients to get every other change from this one. Then divide each equilibrium amount by the volume, {V} dm<sup>3</sup>.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Here the total number of moles is the same on both sides, so the volume cancels: you would get the same K from the amounts in mol. Do not rely on this for other reactions.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "The volume cancels for this reaction.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "The volume does not cancel: you must use concentrations, not amounts.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Type K as a positive number, for example 4.0e-6.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Type each initial concentration as a number greater than zero.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Change / mol dm⁻³": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K is very small, so very little reacts: <i>x</i> is tiny compared with the initial concentrations. Assume each reactant concentration at equilibrium equals its initial value.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Check: the reactants lose at most {p} % of their starting value, so the approximation is {v}. (Solving without the approximation gives <i>x</i> = {e}.)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "justified": "",

    // widget string (assets/js/widgets-r2-3.js)
    "NOT justified": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Less than 5 % of the reactant is used up, so the approximation holds.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "More than 5 % of the reactant is used up, so the approximation is not safe here.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Calculate": "",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° from K": "",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG°": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Graph of K on a powers-of-ten scale against ΔG° at the chosen temperature. K is 1 where ΔG° is zero; negative ΔG° gives K greater than 1.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "Type K as a positive number, for example 1.8e-5.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> is in joules, so ΔG° must be in J mol<sup>−1</sup>. T is in kelvin. “ln” is the natural logarithm, not log<sub>10</sub>.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° ≈ 0 and K ≈ 1: similar amounts of reactants and products.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° < 0 and K > 1: products are favoured at equilibrium.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° > 0 and K < 1: reactants are favoured at equilibrium.": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K (powers-of-ten scale)": "",

    // widget string (assets/js/widgets-r2-3.js)
    "K = 1": "",

  }
});
