/* r2-3 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r2-3', {
  questions: {

    // ── r2-3-q001 · mcq · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q001": {
      // EN: <p>Which statement is correct for a reversible reaction at dynamic equilibrium in a closed system?</p>
      stem: "",
      options: [
        // EN: The concentrations of the reactants and the products are equal.
        "",
        // EN: The forward and backward reactions have both stopped.
        "",
        // EN: The rate of the forward reaction is greater than the rate of the backward reaction.
        "",
        // EN: The rate of the forward reaction equals the rate of the backward reaction.
        "",
      ],
      hints: [
        // EN: “Dynamic” tells you that something is still happening.
        "",
        // EN: Ask what has to be true for the concentrations to stop changing while both reactions continue.
        "",
      ],
      // EN: <p>At dynamic equilibrium both reactions continue at the same rate. Every product particle that forms is balanced by one that turns back, so the concentrations stay constant. They are usually not equal.</p>
      solution: "",
      misconception: {
        // EN (option A): At equilibrium the concentrations are <em>constant</em>, not equal. A mixture can be 95 % products and still be at equilibrium.
        "0": "",
        // EN (option B): Both reactions continue. That is what “dynamic” means. They go at the same rate, so there is no overall change.
        "1": "",
        // EN (option C): If the forward rate were greater, products would keep building up and the concentrations would still be changing.
        "2": "",
      },
    },

    // ── r2-3-q002 · multi · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q002": {
      // EN: <p>Which are characteristics of a system at dynamic equilibrium? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: It is a closed system: no matter enters or leaves.
        "",
        // EN: Macroscopic properties such as colour and pressure are constant.
        "",
        // EN: The amount of product is equal to the amount of reactant.
        "",
        // EN: Reactant particles are still turning into product particles.
        "",
        // EN: No more collisions take place between reactant particles.
        "",
      ],
      hints: [
        // EN: There are three correct statements.
        "",
        // EN: Think about what you can measure (colour, pressure) and what is happening to the particles.
        "",
      ],
      // EN: <p>Correct: closed system; constant macroscopic properties (colour, pressure, concentration); both reactions continue at equal rates. The amounts of reactants and products are constant but not equal, and collisions never stop.</p>
      solution: "",
      misconception: {
        // EN (option C): The amounts are constant, but almost never equal. Their ratio depends on the value of K.
        "2": "",
        // EN (option E): Particles keep colliding and reacting in both directions. The two rates are simply equal.
        "4": "",
      },
    },

    // ── r2-3-q003 · mcq · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q003": {
      // EN: <p>Some water is sealed in a flask and kept at 30 °C. After a while the pressure of water vapour in the flask stops changing. Which statement explains this?</p>
      stem: "",
      options: [
        // EN: Evaporation has stopped because the air in the flask is saturated.
        "",
        // EN: All the liquid water has evaporated.
        "",
        // EN: The rate of evaporation equals the rate of condensation.
        "",
        // EN: The rate of condensation is greater than the rate of evaporation.
        "",
      ],
      hints: [
        // EN: This is a physical equilibrium: <span class="chem">H2O(l) <=> H2O(g)</span>.
        "",
        // EN: What two processes are happening at the surface of the liquid?
        "",
      ],
      // EN: <p>In the sealed flask, <span class="chem">H2O(l) <=> H2O(g)</span> reaches dynamic equilibrium. Molecules still evaporate and condense, but at equal rates, so the amount of vapour, and so its pressure, stays constant.</p>
      solution: "",
      misconception: {
        // EN (option A): Molecules at the surface keep escaping. Evaporation never stops while there is liquid present.
        "0": "",
        // EN (option B): Liquid is still present: the vapour pressure is constant because a balance has been reached, not because the liquid has gone.
        "1": "",
        // EN (option D): If condensation were faster, the amount of vapour would fall and the pressure would keep dropping.
        "3": "",
      },
    },

    // ── r2-3-q004 · short · exam · SL · Reactivity 2.3.1 · 2 marks
    "r2-3-q004": {
      // EN: <p>A little liquid bromine is placed in a stoppered gas jar at constant temperature. The orange-brown colour of the vapour above the liquid becomes darker and then stops changing.</p><p>Describe <strong>two</strong> characteristics of the system once the colour stops changing. [2]</p>
      stem: "",
      hints: [
        // EN: “Describe” means say what is true of the system, not why the colour got darker.
        "",
        // EN: One point about rates, one about what stays the same.
        "",
      ],
      // EN: <p>M1: evaporation and condensation happen at equal rates.</p><p>M2: the amount of bromine vapour, and so the colour, stays constant even though both processes continue.</p><p data-i18n="both">Exam tip: write “rates are equal”, never “concentrations are equal”.</p>
      solution: "",
      // EN: <p>The system has reached dynamic equilibrium, <span class="chem">Br2(l) <=> Br2(g)</span>. The rate of evaporation equals the rate of condensation. The concentration of bromine vapour (the colour, the pressure) stays constant, although molecules are still moving between liquid and vapour.</p>
      answer: "",
      markscheme: [
        // EN: Rate of evaporation = rate of condensation (rates of the forward and backward processes are equal).
        "",
        // EN: Concentration / amount of vapour (or colour, or vapour pressure) remains constant; both processes continue (it is dynamic). Accept “closed system” as an alternative second point.
        "",
      ],
    },

    // ── r2-3-q005 · mcq · exam · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q005": {
      // EN: <p>Hydrogen and iodine are sealed in a flask at 700 K and react: <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>. No HI is present at the start. Which describes the rates as the system approaches equilibrium?</p>
      stem: "",
      options: [
        // EN: The forward rate increases and the backward rate decreases until they are equal.
        "",
        // EN: The forward rate decreases and the backward rate increases until they are equal.
        "",
        // EN: Both rates decrease until they reach zero.
        "",
        // EN: The forward rate stays constant while the backward rate rises to meet it.
        "",
      ],
      hints: [
        // EN: At the start, which reaction is fastest, and which has a rate of zero?
        "",
        // EN: How do the concentrations of the reactants and of HI change with time?
        "",
      ],
      // EN: <p>At the start there is no HI, so the backward rate is zero and the forward rate is at its highest. As H<sub>2</sub> and I<sub>2</sub> are used up, the forward rate falls. As HI builds up, the backward rate rises. When the two rates meet, equilibrium is reached.</p>
      solution: "",
      misconception: {
        // EN (option A): The forward rate depends on the concentrations of H<sub>2</sub> and I<sub>2</sub>, which fall as they are used up. So the forward rate falls, it does not rise.
        "0": "",
        // EN (option C): The rates become equal, not zero. At equilibrium both reactions still go on.
        "2": "",
        // EN (option D): As H<sub>2</sub> and I<sub>2</sub> are used up their concentrations fall, so the forward rate cannot stay constant.
        "3": "",
      },
    },

    // ── r2-3-q006 · order · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q006": {
      // EN: <p>Colourless <span class="chem">N2O4</span> is sealed in a flask. It slowly forms brown <span class="chem">NO2</span>: <span class="chem">N2O4(g) <=> 2NO2(g)</span>. Put the stages in order, starting when the flask is sealed.</p>
      stem: "",
      options: [
        // EN: Only N<sub>2</sub>O<sub>4</sub> is present: the forward rate is highest and the backward rate is zero.
        "",
        // EN: NO<sub>2</sub> forms and the colour darkens: the forward rate falls and the backward rate rises.
        "",
        // EN: The forward and backward rates become equal.
        "",
        // EN: The colour stays constant although both reactions continue.
        "",
      ],
      hints: [
        // EN: Start where there is no product at all.
        "",
        // EN: The last stage is what you would observe once equilibrium has been reached.
        "",
      ],
      // EN: <p>Only reactant at first, so only the forward reaction happens. As product forms, the forward rate falls and the backward rate rises. When the rates are equal the system is at equilibrium, and the colour stays constant even though both reactions are still going.</p>
      solution: "",
    },

    // ── r2-3-q007 · short · challenge · SL · Reactivity 2.3.1 · 2 marks
    "r2-3-q007": {
      // EN: <p>A mixture of <span class="chem">H2</span>, <span class="chem">I2</span> and <span class="chem">HI</span> is at equilibrium in a sealed flask. A small amount of iodine made of a radioactive isotope is added, and the flask is kept at the same temperature. After some time the radioactivity is found in the <span class="chem">HI</span> molecules as well as in the <span class="chem">I2</span>.</p><p>Explain how this shows that the equilibrium is dynamic. [2]</p>
      stem: "",
      hints: [
        // EN: If the reactions had stopped, where would the radioactive atoms stay?
        "",
        // EN: The concentrations did not change. What does that tell you about the two rates?
        "",
      ],
      // EN: <p>If the reactions had stopped, the radioactive atoms would stay in the I<sub>2</sub> molecules they were added as. Finding them in HI shows that I<sub>2</sub> is still turning into HI (and HI back into I<sub>2</sub>). Because the total concentrations stay constant, the two opposite reactions must have equal rates: the equilibrium is dynamic.</p>
      solution: "",
      // EN: <p>The radioactive iodine atoms can only end up in HI if the forward reaction is still happening, turning I<sub>2</sub> into HI. Over time the labelled atoms spread among I<sub>2</sub> and HI because both the forward and the backward reactions continue. Yet the overall concentrations stay the same, so the two reactions must be going at equal rates.</p>
      answer: "",
      markscheme: [
        // EN: Labelled iodine appearing in HI shows that the forward reaction (I<sub>2</sub> → HI) is still happening at equilibrium / the reactions have not stopped.
        "",
        // EN: Labelled atoms are exchanged in both directions while the overall concentrations stay constant, so the forward and backward rates are equal.
        "",
      ],
    },

    // ── r2-3-q008 · mcq · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q008": {
      // EN: <p>What is the equilibrium constant expression for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>?</p>
      stem: "",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span><span>[NH<sub>3</sub>]<sup>2</sup></span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>2[NH<sub>3</sub>]</span><span>[N<sub>2</sub>] × 3[H<sub>2</sub>]</span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>] + [H<sub>2</sub>]<sup>3</sup></span></span>
        "",
      ],
      hints: [
        // EN: Products over reactants.
        "",
        // EN: Each coefficient in the equation becomes a power.
        "",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span></div><p>Products on top, reactants underneath, terms multiplied, and each coefficient becomes the power of its concentration.</p>
      solution: "",
      misconception: {
        // EN (option A): This is upside down. Products go on top and reactants underneath.
        "0": "",
        // EN (option B): The coefficients become <em>powers</em>, not multipliers.
        "1": "",
        // EN (option D): The concentration terms are multiplied together, not added.
        "3": "",
      },
    },

    // ── r2-3-q009 · mcq · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q009": {
      // EN: <p>What is the equilibrium constant expression for <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>?</p>
      stem: "",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]</span><span>[SO<sub>2</sub>][O<sub>2</sub>]</span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span><span>[SO<sub>3</sub>]<sup>2</sup></span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>[2SO<sub>3</sub>]</span><span>[2SO<sub>2</sub>][O<sub>2</sub>]</span></span>
        "",
      ],
      hints: [
        // EN: Which species is the product?
        "",
        // EN: Where do the 2s go?
        "",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span></div>
      solution: "",
      misconception: {
        // EN (option A): The coefficients are missing. The 2s in the equation must appear as powers.
        "0": "",
        // EN (option C): This is the expression for the reverse reaction. For the equation as written, SO<sub>3</sub> is the product and goes on top.
        "2": "",
        // EN (option D): A coefficient is not written inside the bracket. It becomes a power outside it.
        "3": "",
      },
    },

    // ── r2-3-q010 · mcq · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q010": {
      // EN: <p>Ammonia reacts with oxygen at high temperature: <span class="chem">4NH3(g) + 5O2(g) <=> 4NO(g) + 6H2O(g)</span>. What is the equilibrium constant expression?</p>
      stem: "",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[NO]<sup>4</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>[NO][H<sub>2</sub>O]</span><span>[NH<sub>3</sub>][O<sub>2</sub>]</span></span>
        "",
        // EN: <i>K</i> = <span class="frac"><span>4[NO] + 6[H<sub>2</sub>O]</span><span>4[NH<sub>3</sub>] + 5[O<sub>2</sub>]</span></span>
        "",
      ],
      hints: [
        // EN: Check the state symbol of water.
        "",
        // EN: Every gaseous species in a gas-phase equilibrium appears in K.
        "",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span></div><p>All four species are gases, so this is a homogeneous equilibrium and every one of them appears, each raised to the power of its coefficient.</p>
      solution: "",
      misconception: {
        // EN (option A): Water is a gas here, at the same temperature as everything else, so it is part of this homogeneous mixture and must appear in K.
        "0": "",
        // EN (option C): The coefficients have been left out. They must become powers.
        "2": "",
        // EN (option D): Concentrations are multiplied and coefficients are powers. Nothing is added in a K expression.
        "3": "",
      },
    },

    // ── r2-3-q011 · mcq · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q011": {
      // EN: <p>The equilibrium constant expression for a gas-phase reaction is</p><div class="worked__math"><i>K</i> = <span class="frac"><span>[NO<sub>2</sub>]<sup>2</sup></span><span>[NO]<sup>2</sup>[O<sub>2</sub>]</span></span></div><p>Which equation does it describe?</p>
      stem: "",
      options: [
        // EN: <span class="chem">2NO2(g) <=> 2NO(g) + O2(g)</span>
        "",
        // EN: <span class="chem">NO(g) + O2(g) <=> NO2(g)</span>
        "",
        // EN: <span class="chem">2NO(g) + O2(g) <=> 2NO2(g)</span>
        "",
        // EN: <span class="chem">2NO(g) + O2(g) <=> NO2(g)</span>
        "",
      ],
      hints: [
        // EN: Species on top are products, species underneath are reactants.
        "",
        // EN: Each power is a coefficient.
        "",
      ],
      // EN: <p>NO<sub>2</sub> is on top, so it is the product, with coefficient 2. NO (power 2) and O<sub>2</sub> (power 1) are underneath, so they are the reactants: <span class="chem">2NO(g) + O2(g) <=> 2NO2(g)</span>. The equation is balanced, as it must be.</p>
      solution: "",
      misconception: {
        // EN (option A): This is the reverse reaction. Its K would have NO<sub>2</sub> on the bottom.
        "0": "",
        // EN (option B): The powers tell you the coefficients: NO and NO<sub>2</sub> both have a power of 2. This equation is not balanced either.
        "1": "",
        // EN (option D): NO<sub>2</sub> has a power of 2 in the expression, so its coefficient is 2. This equation is not balanced.
        "3": "",
      },
    },

    // ── r2-3-q012 · short · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q012": {
      // EN: <p>Ethanoic acid and ethanol are mixed and react to form ethyl ethanoate and water. All four substances are in the same liquid phase.</p><div class="worked__math"><span class="chem">CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)</span></div><p>Deduce the equilibrium constant expression. [1]</p>
      stem: "",
      hints: [
        // EN: All coefficients are 1, so there are no powers to write.
        "",
        // EN: Water is a product here, made in the reaction. It is not the solvent.
        "",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div><p>This is a homogeneous equilibrium: everything is in one liquid phase. Water is formed in the reaction, so it appears in K like any other product.</p>
      solution: "",
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div>
      answer: "",
      markscheme: [
        // EN: Correct expression with both products on top and both reactants underneath, including [H<sub>2</sub>O].
        "",
      ],
    },

    // ── r2-3-q013 · multi · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q013": {
      // EN: <p>Which statements about the equilibrium constant, <i>K</i>, for a homogeneous reaction are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: It is calculated from the concentrations at equilibrium.
        "",
        // EN: Its value changes if the initial concentrations of the reactants are changed.
        "",
        // EN: The coefficients in the balanced equation appear as powers.
        "",
        // EN: Its value depends on the temperature.
        "",
        // EN: Its value increases when a catalyst is added.
        "",
      ],
      hints: [
        // EN: Only one thing changes the value of K.
        "",
        // EN: K is built from the equation and from equilibrium concentrations.
        "",
      ],
      // EN: <p>K uses equilibrium concentrations, with coefficients as powers, and depends only on temperature. Starting concentrations and catalysts do not change it.</p>
      solution: "",
      misconception: {
        // EN (option B): Different starting mixtures reach different equilibrium concentrations, but they always give the same value of K at that temperature.
        "1": "",
        // EN (option E): A catalyst speeds up the forward and backward reactions equally. It does not change K or the equilibrium mixture.
        "4": "",
      },
    },

    // ── r2-3-q014 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q014": {
      // EN: <p>At 298 K, an equilibrium has <i>K</i> = 2 × 10<sup>−9</sup>. What does this tell you about the equilibrium mixture?</p>
      stem: "",
      options: [
        // EN: It contains mostly reactants.
        "",
        // EN: It contains mostly products.
        "",
        // EN: It contains equal amounts of reactants and products.
        "",
        // EN: The reaction reaches equilibrium very slowly.
        "",
      ],
      hints: [
        // EN: K = [products] ÷ [reactants], roughly. Is the top bigger or smaller than the bottom?
        "",
      ],
      // EN: <p>K ≪ 1, so the products term is far smaller than the reactants term. The equilibrium lies well to the left: the mixture is mostly reactants and the reaction hardly happens.</p>
      solution: "",
      misconception: {
        // EN (option B): Products are on top of the K expression. A very small K means the top is tiny compared with the bottom: very little product.
        "1": "",
        // EN (option C): Similar amounts of both would give K close to 1, not 2 × 10<sup>−9</sup>.
        "2": "",
        // EN (option D): K tells you how far a reaction goes, not how fast. A tiny K says nothing about the rate.
        "3": "",
      },
    },

    // ── r2-3-q015 · numeric · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q015": {
      // EN: <p>For <span class="chem">A(g) + B(g) <=> C(g)</span>, <i>K</i> = 25 at a certain temperature. Calculate <i>K</i> for <span class="chem">C(g) <=> A(g) + B(g)</span> at the same temperature.</p>
      stem: "",
      hints: [
        // EN: Write both expressions. How is one related to the other?
        "",
        // EN: Reversing the equation turns the expression upside down: <i>K</i>′ = 1 / <i>K</i>.
        "",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span><i>K</i></span></span> = <span class="frac"><span>1</span><span>25</span></span> = <strong>0.040</strong></div><p>The products of one reaction are the reactants of the other, so the expression is inverted.</p>
      solution: "",
    },

    // ── r2-3-q016 · numeric · exam · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q016": {
      // EN: <p>At 500 K the equilibrium constant for <span class="chem">2NOBr(g) <=> 2NO(g) + Br2(g)</span> is 4.0 × 10<sup>−3</sup>. Calculate the equilibrium constant for <span class="chem">2NO(g) + Br2(g) <=> 2NOBr(g)</span> at 500 K.</p>
      stem: "",
      hints: [
        // EN: Is the second equation the reverse of the first, with the same coefficients?
        "",
        // EN: <i>K</i>′ = 1 / <i>K</i>.
        "",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>4.0 × 10<sup>−3</sup></span></span> = <strong>250</strong></div><p>The coefficients are the same, so only the inversion applies. A small K for one direction means a large K for the other.</p>
      solution: "",
    },

    // ── r2-3-q017 · mcq · exam · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q017": {
      // EN: <p>At a certain temperature, <i>K</i> = 0.020 for <span class="chem">2HI(g) <=> H2(g) + I2(g)</span>. What is <i>K</i> for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> at the same temperature?</p>
      stem: "",
      options: [
        // EN: −0.020
        "",
        // EN: 0.020
        "",
        // EN: 50
        "",
        // EN: 0.010
        "",
      ],
      hints: [
        // EN: Write the K expression for each reaction.
        "",
        // EN: One expression is the other turned upside down.
        "",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>0.020</span></span> = <strong>50</strong></div>
      solution: "",
      misconception: {
        // EN (option A): K is a ratio of concentrations, so it is always positive. Reversing a reaction inverts K; it does not change its sign.
        "0": "",
        // EN (option B): The two equations are different. Reversing the reaction swaps top and bottom of the expression, so K changes.
        "1": "",
        // EN (option D): You halved K. Reversing an equation gives the reciprocal, 1 ÷ K.
        "3": "",
      },
    },

    // ── r2-3-q018 · numeric · challenge · SL · Reactivity 2.3.3 · 2 marks
    "r2-3-q018": {
      // EN: <p>At a certain temperature <i>K</i> = 0.50 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>K</i> for <span class="chem">NH3(g) <=> ½N2(g) + 3/2H2(g)</span> at the same temperature.</p>
      stem: "",
      hints: [
        // EN: Two changes have been made to the equation: it has been reversed and halved.
        "",
        // EN: Reversing gives 1/<i>K</i>. Halving the coefficients halves every power, which is a square root.
        "",
      ],
      // EN: <p>Write the new expression and compare it with the original:</p><div class="worked__math"><i>K</i>′ = <span class="frac"><span>[N<sub>2</sub>]<sup>1/2</sup>[H<sub>2</sub>]<sup>3/2</sup></span><span>[NH<sub>3</sub>]</span></span> = <span class="frac"><span>1</span><span><i>K</i><sup>1/2</sup></span></span></div><div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>√0.50</span></span> = <strong>1.4</strong></div><p>The guide asks you to handle reversed equations. Scaling an equation is the same idea applied to the powers, and is a good check that you understand where the powers come from.</p>
      solution: "",
    },

    // ── r2-3-q019 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q019": {
      // EN: <p>For which value of <i>K</i> would the equilibrium mixture contain significant amounts of both reactants and products?</p>
      stem: "",
      options: [
        // EN: 5 × 10<sup>−12</sup>
        "",
        // EN: 3 × 10<sup>15</sup>
        "",
        // EN: 1 × 10<sup>−6</sup>
        "",
        // EN: 0.8
        "",
      ],
      hints: [
        // EN: Products ÷ reactants ≈ 1 when there is a similar amount of each.
        "",
      ],
      // EN: <p>A value of K near 1 means the top and the bottom of the expression are of similar size, so there are significant amounts of both. Very small K: mostly reactants. Very large K: mostly products.</p>
      solution: "",
      misconception: {
        // EN (option A): This K is extremely small. The mixture is almost all reactants.
        "0": "",
        // EN (option B): This K is extremely large. The reaction goes almost to completion and very little reactant is left.
        "1": "",
        // EN (option C): K ≪ 1 here. The mixture is mostly reactants.
        "2": "",
      },
    },

    // ── r2-3-q033 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q033": {
      // EN: <p>A gaseous equilibrium mixture is in a sealed container. Which change alters the value of <i>K</i>?</p>
      stem: "",
      options: [
        // EN: Adding more of one of the reactants
        "",
        // EN: Increasing the pressure by reducing the volume
        "",
        // EN: Changing the temperature
        "",
        // EN: Adding a catalyst
        "",
      ],
      hints: [
        // EN: K is a constant only at a fixed …?
        "",
      ],
      // EN: <p>K depends only on temperature. Changes in concentration or pressure move the position of equilibrium until the mixture fits the same K again. A catalyst changes neither.</p>
      solution: "",
      misconception: {
        // EN (option A): Adding a reactant shifts the position of equilibrium, but the new mixture has the same value of K.
        "0": "",
        // EN (option B): Pressure can change the equilibrium composition, but not K.
        "1": "",
        // EN (option D): A catalyst changes neither the position of equilibrium nor K. It only makes equilibrium arrive sooner.
        "3": "",
      },
    },

    // ── r2-3-q020 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q020": {
      // EN: <p>The equilibrium constant for a reaction is 1.6 × 10<sup>3</sup> at 300 K and 2.5 at 500 K. What can be deduced?</p>
      stem: "",
      options: [
        // EN: The forward reaction is endothermic.
        "",
        // EN: The forward reaction is faster at 300 K than at 500 K.
        "",
        // EN: Nothing can be deduced about ΔH, because K depends only on concentrations.
        "",
        // EN: The forward reaction is exothermic.
        "",
      ],
      hints: [
        // EN: Heating favours the endothermic direction.
        "",
        // EN: K falls as T rises. Which direction is being favoured by heating?
        "",
      ],
      // EN: <p>K falls when the temperature rises, so heating favours the backward reaction. Heating favours the endothermic direction, so the backward reaction is endothermic and the forward reaction is <strong>exothermic</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): If the forward reaction were endothermic, heating would favour it and K would get bigger. Here K gets smaller as T rises.
        "0": "",
        // EN (option B): K says how far a reaction goes, not how fast. Rates almost always increase with temperature.
        "1": "",
        // EN (option C): K does change with temperature, and the direction of that change tells you the sign of ΔH.
        "2": "",
      },
    },

    // ── r2-3-q021 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q021": {
      // EN: <p><span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span></p><p>What happens to the position of equilibrium when the pressure is increased at constant temperature?</p>
      stem: "",
      options: [
        // EN: It shifts to the left, because the forward reaction is exothermic.
        "",
        // EN: It does not change, because only temperature affects an equilibrium.
        "",
        // EN: It shifts to the left, because there are more gas molecules on the left.
        "",
        // EN: It shifts to the right, because there are fewer gas molecules on the right.
        "",
      ],
      hints: [
        // EN: Count the moles of gas on each side.
        "",
        // EN: The system responds by reducing the pressure. Which direction makes fewer gas molecules?
        "",
      ],
      // EN: <p>4 mol of gas on the left, 2 mol on the right. Increasing the pressure favours the side with fewer gas molecules, so the position shifts to the right and more ammonia forms. K does not change.</p>
      solution: "",
      misconception: {
        // EN (option A): The sign of ΔH tells you about a temperature change, not a pressure change.
        "0": "",
        // EN (option B): Only temperature changes <em>K</em>. Pressure can still change the position of equilibrium when the numbers of gas molecules differ.
        "1": "",
        // EN (option C): Higher pressure favours the side with <em>fewer</em> gas molecules, because moving that way reduces the pressure.
        "2": "",
      },
    },

    // ── r2-3-q022 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q022": {
      // EN: <p>What is the effect of adding a catalyst to a reversible reaction?</p>
      stem: "",
      options: [
        // EN: The position of equilibrium shifts to the right and the yield increases.
        "",
        // EN: Equilibrium is reached more quickly, with the same composition.
        "",
        // EN: The value of K increases.
        "",
        // EN: Only the rate of the forward reaction increases.
        "",
      ],
      hints: [
        // EN: A catalyst lowers the activation energy for both directions by the same amount.
        "",
      ],
      // EN: <p>A catalyst speeds up the forward and backward reactions equally. Equilibrium is reached sooner, but the equilibrium composition and K are unchanged.</p>
      solution: "",
      misconception: {
        // EN (option A): A catalyst does not change how much product there is at equilibrium. It only gets you there sooner.
        "0": "",
        // EN (option C): Only temperature changes K.
        "2": "",
        // EN (option D): The catalyst provides an alternative pathway for both directions, so both rates increase by the same factor.
        "3": "",
      },
    },

    // ── r2-3-q023 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q023": {
      // EN: <p><span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> &nbsp; Δ<i>H</i> &lt; 0</p><p>The volume of the container is halved at constant temperature. What happens?</p>
      stem: "",
      options: [
        // EN: The position shifts to the right; K is unchanged.
        "",
        // EN: The position does not change; K increases.
        "",
        // EN: The position does not change; K is unchanged.
        "",
        // EN: The position shifts to the left; K decreases.
        "",
      ],
      hints: [
        // EN: Count the gas moles on each side.
        "",
        // EN: Does a change of volume alter K?
        "",
      ],
      // EN: <p>2 mol of gas on the left, 2 mol on the right. Changing the pressure cannot be opposed by shifting either way, so the position does not change. Every concentration doubles, but their ratio, K, stays the same.</p>
      solution: "",
      misconception: {
        // EN (option A): There are 2 mol of gas on each side, so neither direction lowers the pressure. There is nothing for the system to oppose.
        "0": "",
        // EN (option B): Only a change of temperature changes K. Halving the volume does not.
        "1": "",
        // EN (option D): The negative ΔH matters only for a temperature change. Here the temperature is constant.
        "3": "",
      },
    },

    // ── r2-3-q024 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q024": {
      // EN: <p><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class="unit">kJ mol-1</span></p><p>What is the effect of raising the temperature?</p>
      stem: "",
      options: [
        // EN: Position shifts to the right; K increases.
        "",
        // EN: Position shifts to the left; K increases.
        "",
        // EN: Position shifts to the left; K decreases.
        "",
        // EN: Position does not change; K decreases.
        "",
      ],
      hints: [
        // EN: Which direction is endothermic?
        "",
        // EN: If the position moves towards reactants, what happens to K?
        "",
      ],
      // EN: <p>The forward reaction is exothermic, so the backward reaction is endothermic. Raising the temperature favours the endothermic direction, absorbing some of the added heat. The position shifts left, there is less SO<sub>3</sub>, and K decreases.</p>
      solution: "",
      misconception: {
        // EN (option A): Heating favours the endothermic direction. With ΔH negative, that is the backward reaction.
        "0": "",
        // EN (option B): Heating an exothermic reaction shifts the position to the left, so there is less product and K gets smaller, not larger.
        "1": "",
        // EN (option D): A temperature change always moves the position of equilibrium; that is why K changes.
        "3": "",
      },
    },

    // ── r2-3-q025 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q025": {
      // EN: <p><span class="chem">N2O4(g) <=> 2NO2(g)</span> &nbsp; Δ<i>H</i> = +57 <span class="unit">kJ mol-1</span></p><p>N<sub>2</sub>O<sub>4</sub> is colourless and NO<sub>2</sub> is brown. A sealed syringe of the equilibrium mixture is put into ice-cold water. What is observed, and what happens to K?</p>
      stem: "",
      options: [
        // EN: The mixture becomes paler; K decreases.
        "",
        // EN: The mixture becomes darker brown; K increases.
        "",
        // EN: The mixture becomes paler; K is unchanged.
        "",
        // EN: The colour does not change; K decreases.
        "",
      ],
      hints: [
        // EN: Cooling favours the exothermic direction.
        "",
        // EN: The forward reaction is endothermic, so which way is exothermic?
        "",
      ],
      // EN: <p>Cooling favours the exothermic direction, the backward reaction, which releases heat. The position shifts left: less brown NO<sub>2</sub>, so the gas becomes paler. Less product means K decreases.</p>
      solution: "",
      misconception: {
        // EN (option B): Cooling favours the exothermic direction, which here is the backward reaction. Less NO<sub>2</sub> means a paler colour.
        "1": "",
        // EN (option C): This is a temperature change, so K does change. With less NO<sub>2</sub> on top of the expression, K is smaller.
        "2": "",
        // EN (option D): A temperature change shifts the position, so the amount of brown NO<sub>2</sub>, and the colour, must change.
        "3": "",
      },
    },

    // ── r2-3-q026 · short · exam · SL · Reactivity 2.3.4 · 2 marks
    "r2-3-q026": {
      // EN: <p>Methanol is made from carbon monoxide and hydrogen:</p><div class="worked__math"><span class="chem">CO(g) + 2H2(g) <=> CH3OH(g)</span></div><p>Predict and explain the effect of increasing the pressure on the equilibrium yield of methanol. [2]</p>
      stem: "",
      hints: [
        // EN: Count the moles of gas on each side.
        "",
        // EN: One mark for the direction, one for the reason. “To oppose the change” alone is not a reason.
        "",
      ],
      // EN: <p>M1: the position shifts right, so the yield of methanol increases.</p><p>M2: the right-hand side has fewer gas molecules (1 mol against 3 mol), so shifting right lowers the pressure, partly opposing the increase.</p><p data-i18n="both">Exam tip: give the gas-mole count. “The equilibrium shifts to oppose the change” does not earn the reason mark on its own.</p>
      solution: "",
      // EN: <p>The yield of methanol increases (the position shifts to the right). There are 3 mol of gas on the left and only 1 mol on the right, so the forward reaction reduces the number of gas molecules and so opposes the increase in pressure.</p>
      answer: "",
      markscheme: [
        // EN: Yield increases / position of equilibrium shifts to the right (towards methanol).
        "",
        // EN: Fewer moles (molecules) of gas on the right (1 compared with 3), so the shift reduces the pressure / opposes the change.
        "",
      ],
    },

    // ── r2-3-q027 · multi · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q027": {
      // EN: <p><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class="unit">kJ mol-1</span></p><p>Which changes would increase the amount of SO<sub>3</sub> in the equilibrium mixture? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Lowering the temperature
        "",
        // EN: Increasing the pressure
        "",
        // EN: Adding a catalyst
        "",
        // EN: Adding more oxygen
        "",
        // EN: Raising the temperature
        "",
      ],
      hints: [
        // EN: Check each change separately: temperature (ΔH), pressure (gas moles), concentration, catalyst.
        "",
      ],
      // EN: <p>Lower temperature favours the exothermic forward reaction. Higher pressure favours the side with fewer gas molecules (2 mol against 3 mol). Adding O<sub>2</sub> shifts the position right to use some of it up. A catalyst does not change the equilibrium amount, and heating shifts it left.</p>
      solution: "",
      misconception: {
        // EN (option C): A catalyst helps the system reach equilibrium sooner, but the amount of SO<sub>3</sub> at equilibrium is the same.
        "2": "",
        // EN (option E): Raising the temperature favours the endothermic, backward reaction. It lowers the equilibrium amount of SO<sub>3</sub> (it does increase the rate).
        "4": "",
      },
    },

    // ── r2-3-q028 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q028": {
      // EN: <p>In aqueous solution:</p><div class="worked__math"><span class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)</span></div><p>[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> is pink and [CoCl<sub>4</sub>]<sup>2−</sup> is blue. Concentrated hydrochloric acid, a source of Cl<sup>−</sup> ions, is added to a violet equilibrium mixture. What is seen?</p>
      stem: "",
      options: [
        // EN: The solution becomes more pink.
        "",
        // EN: There is no change, because K is unchanged.
        "",
        // EN: The solution becomes colourless.
        "",
        // EN: The solution becomes more blue.
        "",
      ],
      hints: [
        // EN: Cl<sup>−</sup> is a reactant. Which way will the system shift to remove some of it?
        "",
      ],
      // EN: <p>Adding Cl<sup>−</sup> increases the concentration of a reactant. The position shifts right to use some of it up, making more blue [CoCl<sub>4</sub>]<sup>2−</sup>, so the solution becomes more blue.</p>
      solution: "",
      misconception: {
        // EN (option A): Adding a reactant moves the position towards the products, to use up some of the added Cl<sup>−</sup>. The product is blue.
        "0": "",
        // EN (option B): K is unchanged, but the position still moves. The new mixture has a different composition that fits the same K.
        "1": "",
        // EN (option C): Both cobalt complexes are coloured, so the solution cannot become colourless.
        "2": "",
      },
    },

    // ── r2-3-q029 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q029": {
      // EN: <p>A concentration–time graph is recorded for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> at equilibrium. At one moment the concentrations of <strong>all three</strong> gases suddenly double. After that, [NH<sub>3</sub>] slowly rises while [N<sub>2</sub>] and [H<sub>2</sub>] slowly fall, until they level off again. What change was made?</p>
      stem: "",
      options: [
        // EN: More nitrogen was added.
        "",
        // EN: The temperature was lowered.
        "",
        // EN: A catalyst was added.
        "",
        // EN: The volume of the container was halved.
        "",
      ],
      hints: [
        // EN: Which single change makes every gas concentration jump by the same factor at the same moment?
        "",
      ],
      // EN: <p>Halving the volume doubles every concentration instantly (the pressure doubles). The system then shifts right, towards fewer gas molecules: [NH<sub>3</sub>] rises while [N<sub>2</sub>] and [H<sub>2</sub>] fall, until the mixture fits K again.</p>
      solution: "",
      misconception: {
        // EN (option A): Adding nitrogen makes only [N<sub>2</sub>] jump. The other two concentrations would not change at that moment.
        "0": "",
        // EN (option B): A temperature change causes no sudden jump: the concentrations start changing gradually from the moment the temperature changes.
        "1": "",
        // EN (option C): A catalyst changes no concentration at all once the system is at equilibrium.
        "2": "",
      },
    },

    // ── r2-3-q030 · short · challenge · SL · Reactivity 2.3.4 · 3 marks
    "r2-3-q030": {
      // EN: <p>In one ammonia plant the reaction <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> (Δ<i>H</i> = −92 <span class="unit">kJ mol-1</span>) is run at about 700 K with an iron catalyst. A lower temperature would give a higher equilibrium yield.</p><p>Discuss why this temperature is chosen. [3]</p>
      stem: "",
      hints: [
        // EN: Think about yield (equilibrium) and rate (kinetics) separately.
        "",
        // EN: What does the catalyst change, and what does it not change?
        "",
      ],
      // EN: <p>M1: the forward reaction is exothermic, so a lower temperature would shift the equilibrium right and increase the yield.</p><p>M2: but the rate would be too slow, because a smaller proportion of collisions would have energy ≥ <i>E</i><sub>a</sub>.</p><p>M3: 700 K is a compromise between an acceptable rate and an acceptable yield. The catalyst raises the rate but does not alter the equilibrium yield.</p>
      solution: "",
      // EN: <p>Because the forward reaction is exothermic, a lower temperature would shift the position of equilibrium to the right and give a higher equilibrium yield (K is larger at lower temperature). But at a low temperature the rate is very slow, so equilibrium would take far too long to reach. About 700 K is a compromise: the yield is lower, but ammonia forms fast enough to be economic. The catalyst increases the rate further but does not change the yield.</p>
      answer: "",
      markscheme: [
        // EN: Lower temperature favours the exothermic forward reaction / gives a larger K and a higher equilibrium yield.
        "",
        // EN: But at lower temperature the rate is too slow (fewer particles have E ≥ Ea), so equilibrium is reached too slowly.
        "",
        // EN: The temperature is a compromise between rate and yield; the catalyst increases the rate but does not change the yield.
        "",
      ],
    },

    // ── r2-3-q031 · multi · challenge · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q031": {
      // EN: <p>Extra nitrogen is added to an equilibrium mixture of <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> at constant temperature and volume. A new equilibrium is reached. Compared with the original equilibrium, which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: K has the same value.
        "",
        // EN: [NH<sub>3</sub>] is higher.
        "",
        // EN: [H<sub>2</sub>] is lower.
        "",
        // EN: [N<sub>2</sub>] is back to its original value.
        "",
        // EN: [N<sub>2</sub>] is lower than it was before the extra nitrogen was added.
        "",
      ],
      hints: [
        // EN: Le Châtelier: the shift <em>partially</em> counteracts the change.
        "",
        // EN: Some H<sub>2</sub> reacts with the extra N<sub>2</sub>. What happens to [H<sub>2</sub>] and [NH<sub>3</sub>]?
        "",
      ],
      // EN: <p>The temperature is constant, so K is unchanged. The position shifts right: N<sub>2</sub> and H<sub>2</sub> react to make more NH<sub>3</sub>, so [NH<sub>3</sub>] rises and [H<sub>2</sub>] falls. Only part of the added N<sub>2</sub> is used, so [N<sub>2</sub>] ends higher than at the start, though lower than just after the addition.</p>
      solution: "",
      misconception: {
        // EN (option D): The shift only partly opposes the change. Some of the added N<sub>2</sub> is used up, but [N<sub>2</sub>] stays higher than it was originally.
        "3": "",
        // EN (option E): The system cannot use up more nitrogen than was added: the shift partly, not fully, opposes the change.
        "4": "",
      },
    },

    // ── r2-3-q032 · mcq · challenge · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q032": {
      // EN: <p><span class="chem">CO2(g) + H2(g) <=> CO(g) + H2O(g)</span> &nbsp; Δ<i>H</i> = +41 <span class="unit">kJ mol-1</span></p><p>Which change increases the amount of CO in the equilibrium mixture?</p>
      stem: "",
      options: [
        // EN: Increasing the pressure
        "",
        // EN: Raising the temperature
        "",
        // EN: Adding a catalyst
        "",
        // EN: Removing some of the hydrogen
        "",
      ],
      hints: [
        // EN: Check the gas moles first, then the sign of ΔH.
        "",
      ],
      // EN: <p>The forward reaction is endothermic, so raising the temperature shifts the position right and makes more CO (K increases). Pressure has no effect here because the gas moles are equal (2 = 2).</p>
      solution: "",
      misconception: {
        // EN (option A): There are 2 mol of gas on each side, so pressure does not move this equilibrium.
        "0": "",
        // EN (option C): A catalyst does not change the equilibrium amounts.
        "2": "",
        // EN (option D): Removing a reactant shifts the position to the left, which <em>reduces</em> the amount of CO.
        "3": "",
      },
    },

    // ── r2-3-q034 · mcq · foundation · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q034": {
      // EN: <p>For a reaction mixture at constant temperature, the reaction quotient <i>Q</i> is smaller than <i>K</i>. What happens next?</p>
      stem: "",
      options: [
        // EN: There is a net forward reaction until Q = K.
        "",
        // EN: There is a net backward reaction until Q = K.
        "",
        // EN: Nothing: the mixture is at equilibrium.
        "",
        // EN: K decreases until it equals Q.
        "",
      ],
      hints: [
        // EN: Q has products on top. To make Q bigger, what must happen?
        "",
      ],
      // EN: <p>Q &lt; K means the products term is too small. A net forward reaction makes products and uses reactants, so Q rises until it equals K.</p>
      solution: "",
      misconception: {
        // EN (option B): This is the comparison reversed. With Q &lt; K there are too few products, so more must form.
        "1": "",
        // EN (option C): The mixture is at equilibrium only when Q = K.
        "2": "",
        // EN (option D): K is fixed at a given temperature. It is Q that changes as the mixture reacts.
        "3": "",
      },
    },

    // ── r2-3-q035 · numeric · exam · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q035": {
      // EN: <p>For <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>, <i>K</i> = 50.0 at a certain temperature. A mixture at this temperature contains [H<sub>2</sub>] = 0.200 <span class="unit">mol dm-3</span>, [I<sub>2</sub>] = 0.100 <span class="unit">mol dm-3</span> and [HI] = 0.500 <span class="unit">mol dm-3</span>.</p><p>Calculate the reaction quotient, <i>Q</i>.</p>
      stem: "",
      hints: [
        // EN: Q has the same form as K, but uses the concentrations you are given.
        "",
        // EN: <i>Q</i> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>]).
        "",
      ],
      // EN: <div class="worked__math"><i>Q</i> = <span class="frac"><span>[HI]<sup>2</sup></span><span>[H<sub>2</sub>][I<sub>2</sub>]</span></span> = <span class="frac"><span>(0.500)<sup>2</sup></span><span>0.200 × 0.100</span></span> = <strong>12.5</strong></div><p>Q = 12.5 &lt; K = 50.0, so there will be a net forward reaction: more HI forms.</p>
      solution: "",
    },

    // ── r2-3-q036 · mcq · exam · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q036": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>, <i>K</i> = 85 at a certain temperature. A mixture has [SO<sub>2</sub>] = 0.40 <span class="unit">mol dm-3</span>, [O<sub>2</sub>] = 0.10 <span class="unit">mol dm-3</span> and [SO<sub>3</sub>] = 1.20 <span class="unit">mol dm-3</span>. Which statement is correct?</p>
      stem: "",
      options: [
        // EN: Q = 90; there is a net forward reaction.
        "",
        // EN: Q = 30; there is a net forward reaction.
        "",
        // EN: Q = 0.011; there is a net forward reaction.
        "",
        // EN: Q = 90; there is a net backward reaction.
        "",
      ],
      hints: [
        // EN: <i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> ÷ ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).
        "",
        // EN: Compare Q with K. Which is bigger?
        "",
      ],
      // EN: <div class="worked__math"><i>Q</i> = <span class="frac"><span>(1.20)<sup>2</sup></span><span>(0.40)<sup>2</sup> × 0.10</span></span> = <span class="frac"><span>1.44</span><span>0.016</span></span> = 90</div><p>Q = 90 &gt; K = 85, so the mixture has slightly too much product. There is a net backward reaction until Q falls to 85.</p>
      solution: "",
      misconception: {
        // EN (option A): Q is right, but the comparison is reversed. Q &gt; K means there is too much product, so the backward reaction is favoured.
        "0": "",
        // EN (option B): You did not square the concentrations. Both [SO<sub>3</sub>] and [SO<sub>2</sub>] have a power of 2.
        "1": "",
        // EN (option C): This is 1/Q: the expression has been written upside down.
        "2": "",
      },
    },

    // ── r2-3-q037 · numeric · challenge · AHL · Reactivity 2.3.5 · 2 marks
    "r2-3-q037": {
      // EN: <p>A 2.00 <span class="unit">dm3</span> sealed vessel contains 0.500 mol N<sub>2</sub>, 1.50 mol H<sub>2</sub> and 0.200 mol NH<sub>3</sub> at a temperature where <i>K</i> = 0.105 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>Q</i> for this mixture.</p>
      stem: "",
      hints: [
        // EN: Q needs concentrations, not amounts. Divide each amount by 2.00 dm<sup>3</sup> first.
        "",
        // EN: [N<sub>2</sub>] = 0.250, [H<sub>2</sub>] = 0.750, [NH<sub>3</sub>] = 0.100 mol dm<sup>−3</sup>.
        "",
      ],
      // EN: <div class="worked__math">[N<sub>2</sub>] = 0.500 ÷ 2.00 = 0.250; [H<sub>2</sub>] = 0.750; [NH<sub>3</sub>] = 0.100 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>Q</i> = <span class="frac"><span>(0.100)<sup>2</sup></span><span>0.250 × (0.750)<sup>3</sup></span></span> = <span class="frac"><span>0.0100</span><span>0.10547</span></span> = <strong>0.0948</strong></div><p>Using the amounts in mol directly gives 0.0237, which is wrong: the volume does not cancel here because the two sides have different numbers of moles. Q (0.0948) &lt; K (0.105), so a little more ammonia will form.</p>
      solution: "",
    },

    // ── r2-3-q038 · mcq · foundation · AHL · Reactivity 2.3.6 · 1 mark
    "r2-3-q038": {
      // EN: <p>In an ICE table for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>, <i>x</i> mol of H<sub>2</sub> reacts on the way to equilibrium. What is the change in the amount of HI?</p>
      stem: "",
      options: [
        // EN: +2<i>x</i>
        "",
        // EN: +<i>x</i>
        "",
        // EN: −2<i>x</i>
        "",
        // EN: +<i>x</i><sup>2</sup>
        "",
      ],
      hints: [
        // EN: Use the coefficients in the equation as the mole ratio.
        "",
      ],
      // EN: <p>1 mol of H<sub>2</sub> makes 2 mol of HI. So if <i>x</i> mol of H<sub>2</sub> reacts, the amount of HI increases by 2<i>x</i> mol.</p>
      solution: "",
      misconception: {
        // EN (option B): The mole ratio H<sub>2</sub> : HI is 1 : 2, so twice as much HI forms as H<sub>2</sub> reacts.
        "1": "",
        // EN (option C): HI is a product, so its amount increases.
        "2": "",
        // EN (option D): The change follows the coefficient, as a multiplier. Powers belong only in the K expression.
        "3": "",
      },
    },

    // ── r2-3-q039 · numeric · exam · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q039": {
      // EN: <p>1.00 mol of H<sub>2</sub> and 1.00 mol of I<sub>2</sub> are sealed in a 2.00 <span class="unit">dm3</span> flask and heated. At equilibrium the flask contains 1.56 mol of HI.</p><div class="worked__math"><span class="chem">H2(g) + I2(g) <=> 2HI(g)</span></div><p>Calculate <i>K</i> at this temperature.</p>
      stem: "",
      hints: [
        // EN: 1.56 mol of HI formed, so how much H<sub>2</sub> and I<sub>2</sub> reacted? Use the 1 : 2 ratio.
        "",
        // EN: 0.78 mol of each reacted, leaving 0.22 mol of each. Convert all amounts to concentrations.
        "",
      ],
      // EN: <div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col" class="num">H<sub>2</sub></th><th scope="col" class="num">I<sub>2</sub></th><th scope="col" class="num">HI</th></tr></thead><tbody><tr><th scope="row">Initial / mol</th><td class="num">1.00</td><td class="num">1.00</td><td class="num">0</td></tr><tr><th scope="row">Change / mol</th><td class="num">−0.78</td><td class="num">−0.78</td><td class="num">+1.56</td></tr><tr><th scope="row">Equilibrium / mol</th><td class="num">0.22</td><td class="num">0.22</td><td class="num">1.56</td></tr><tr><th scope="row">Equilibrium / mol dm<sup>−3</sup></th><td class="num">0.110</td><td class="num">0.110</td><td class="num">0.780</td></tr></tbody></table></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.780)<sup>2</sup></span><span>0.110 × 0.110</span></span> = <strong>50.3</strong></div><p>Here the gas moles are equal on both sides, so the volume cancels and the amounts would give the same answer. Always convert anyway: it is a marking point when the moles differ.</p>
      solution: "",
    },

    // ── r2-3-q040 · numeric · exam · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q040": {
      // EN: <p>0.400 mol of N<sub>2</sub>O<sub>4</sub> is placed in an empty 2.00 <span class="unit">dm3</span> vessel at a fixed temperature. At equilibrium the vessel contains 0.120 mol of NO<sub>2</sub>.</p><div class="worked__math"><span class="chem">N2O4(g) <=> 2NO2(g)</span></div><p>Calculate <i>K</i>.</p>
      stem: "",
      hints: [
        // EN: 0.120 mol NO<sub>2</sub> formed. By the 1 : 2 ratio, 0.060 mol N<sub>2</sub>O<sub>4</sub> reacted.
        "",
        // EN: Equilibrium amounts: 0.340 mol N<sub>2</sub>O<sub>4</sub> and 0.120 mol NO<sub>2</sub>. Divide by 2.00 dm<sup>3</sup> before you substitute.
        "",
      ],
      // EN: <div class="worked__math">N<sub>2</sub>O<sub>4</sub> reacted = 0.120 ÷ 2 = 0.060 mol; left = 0.400 − 0.060 = 0.340 mol</div><div class="worked__math">[N<sub>2</sub>O<sub>4</sub>] = 0.340 ÷ 2.00 = 0.170 <span class="unit">mol dm-3</span>; [NO<sub>2</sub>] = 0.120 ÷ 2.00 = 0.0600 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.0600)<sup>2</sup></span><span>0.170</span></span> = <strong>0.0212</strong></div><p>If you used amounts instead of concentrations you would get 0.0424, twice too big: there are 2 mol of gas on the right and 1 on the left, so the volume does not cancel.</p>
      solution: "",
    },

    // ── r2-3-q041 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q041": {
      // EN: <p>0.400 mol of SO<sub>2</sub> and 0.300 mol of O<sub>2</sub> are put in a 4.00 <span class="unit">dm3</span> vessel with a catalyst. At equilibrium 0.320 mol of SO<sub>3</sub> is present.</p><div class="worked__math"><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span></div><p>Calculate <i>K</i> at this temperature.</p>
      stem: "",
      hints: [
        // EN: SO<sub>2</sub> : O<sub>2</sub> : SO<sub>3</sub> = 2 : 1 : 2. So 0.320 mol SO<sub>2</sub> and 0.160 mol O<sub>2</sub> reacted.
        "",
        // EN: Equilibrium: 0.080 mol SO<sub>2</sub>, 0.140 mol O<sub>2</sub>, 0.320 mol SO<sub>3</sub>. Now divide by 4.00 dm<sup>3</sup>.
        "",
      ],
      // EN: <div class="worked__math">Equilibrium amounts: SO<sub>2</sub> 0.400 − 0.320 = 0.080 mol; O<sub>2</sub> 0.300 − 0.160 = 0.140 mol; SO<sub>3</sub> 0.320 mol</div><div class="worked__math">Concentrations: [SO<sub>2</sub>] = 0.0200, [O<sub>2</sub>] = 0.0350, [SO<sub>3</sub>] = 0.0800 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.0800)<sup>2</sup></span><span>(0.0200)<sup>2</sup> × 0.0350</span></span> = <span class="frac"><span>0.00640</span><span>1.40 × 10<sup>−5</sup></span></span> = <strong>457</strong></div><p>The catalyst does not affect the answer: it changes only how quickly equilibrium is reached.</p>
      solution: "",
    },

    // ── r2-3-q042 · numeric · exam · AHL · Reactivity 2.3.6 · 2 marks
    "r2-3-q042": {
      // EN: <p>At a high temperature, <i>K</i> = 4.0 × 10<sup>−6</sup> for <span class="chem">N2(g) + O2(g) <=> 2NO(g)</span>. A mixture starts with [N<sub>2</sub>] = 0.80 <span class="unit">mol dm-3</span> and [O<sub>2</sub>] = 0.20 <span class="unit">mol dm-3</span> and no NO.</p><p>Calculate [NO] at equilibrium, stating the approximation you make. Give your answer in <span class="unit">mol dm-3</span>.</p>
      stem: "",
      hints: [
        // EN: K is very small, so very little N<sub>2</sub> and O<sub>2</sub> react. Take their equilibrium concentrations as 0.80 and 0.20.
        "",
        // EN: [NO]<sup>2</sup> = <i>K</i> × 0.80 × 0.20.
        "",
      ],
      // EN: <p>Approximation: K is very small, so [N<sub>2</sub>] and [O<sub>2</sub>] at equilibrium ≈ their initial values.</p><div class="worked__math">4.0 × 10<sup>−6</sup> = <span class="frac"><span>[NO]<sup>2</sup></span><span>0.80 × 0.20</span></span></div><div class="worked__math">[NO]<sup>2</sup> = 6.4 × 10<sup>−7</sup>; [NO] = <strong>8.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></strong></div><p>Check: only 4.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span> of each reactant is used, 0.2 % of the O<sub>2</sub>. The approximation is justified.</p>
      solution: "",
    },

    // ── r2-3-q043 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q043": {
      // EN: <p>Carbonyl chloride decomposes: <span class="chem">COCl2(g) <=> CO(g) + Cl2(g)</span>. At 373 K, <i>K</i> = 2.2 × 10<sup>−10</sup>. A sample of COCl<sub>2</sub> with an initial concentration of 0.500 <span class="unit">mol dm-3</span> is allowed to reach equilibrium at 373 K.</p><p>Calculate the equilibrium concentration of CO, in <span class="unit">mol dm-3</span>.</p>
      stem: "",
      hints: [
        // EN: Let [CO] = [Cl<sub>2</sub>] = <i>x</i>. Then [COCl<sub>2</sub>] = 0.500 − <i>x</i>.
        "",
        // EN: K is tiny, so take 0.500 − <i>x</i> ≈ 0.500. Then <i>x</i><sup>2</sup> = <i>K</i> × 0.500.
        "",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span><i>x</i> × <i>x</i></span><span>0.500 − <i>x</i></span></span> ≈ <span class="frac"><span><i>x</i><sup>2</sup></span><span>0.500</span></span></div><div class="worked__math"><i>x</i><sup>2</sup> = 2.2 × 10<sup>−10</sup> × 0.500 = 1.1 × 10<sup>−10</sup></div><div class="worked__math"><i>x</i> = [CO] = <strong>1.0 × 10<sup>−5</sup> <span class="unit">mol dm-3</span></strong> (1.05 × 10<sup>−5</sup>)</div><p>The change is about 0.002 % of 0.500, so treating [COCl<sub>2</sub>] as constant is fully justified. You never need the quadratic formula in this topic.</p>
      solution: "",
    },

    // ── r2-3-q044 · short · exam · AHL · Reactivity 2.3.6 · 2 marks
    "r2-3-q044": {
      // EN: <p>When K is very small, equilibrium concentrations are often found with an approximation. State the approximation and explain why it is justified. [2]</p>
      stem: "",
      hints: [
        // EN: What do you replace (c − x) with?
        "",
        // EN: Link it to what a very small K says about the extent of reaction.
        "",
      ],
      // EN: <p>M1: assume [reactant]<sub>eqm</sub> ≈ [reactant]<sub>initial</sub>, that is, c − <i>x</i> ≈ c.</p><p>M2: with K very small, very little reacts, so <i>x</i> is tiny compared with c. This also avoids a quadratic equation, which you are not expected to solve.</p>
      solution: "",
      // EN: <p>The equilibrium concentration of each reactant is taken to be equal to its initial concentration. This is justified because, when K is very small, the position of equilibrium lies far to the left: so little reactant is used up that the change, <i>x</i>, is negligible compared with the initial concentration.</p>
      answer: "",
      markscheme: [
        // EN: [reactant] at equilibrium ≈ [reactant] initially / the change <i>x</i> is ignored in (initial − <i>x</i>).
        "",
        // EN: Because K is very small the reaction hardly proceeds, so <i>x</i> is negligible compared with the initial value (for example less than 5 %).
        "",
      ],
    },

    // ── r2-3-q045 · order · exam · AHL · Reactivity 2.3.6 · 1 mark
    "r2-3-q045": {
      // EN: <p>You are given the initial amounts of all species, the volume of the vessel and the equilibrium amount of one product. Put the steps for calculating K in order.</p>
      stem: "",
      options: [
        // EN: Write the balanced equation and the K expression.
        "",
        // EN: Enter the initial amount of every species.
        "",
        // EN: Use the known equilibrium amount and the mole ratio to find the change for every species.
        "",
        // EN: Find each equilibrium amount: initial amount + change.
        "",
        // EN: Divide each equilibrium amount by the volume to get concentrations.
        "",
        // EN: Substitute the equilibrium concentrations into the K expression.
        "",
      ],
      hints: [
        // EN: You cannot fill in the “Change” row until you know the initial row and one equilibrium value.
        "",
        // EN: Concentrations come last, just before you substitute.
        "",
      ],
      // EN: <p>Equation and expression → Initial row → Change row (from the known value and the ratio) → Equilibrium row → divide by volume → substitute into K.</p>
      solution: "",
    },

    // ── r2-3-q046 · mcq · foundation · AHL · Reactivity 2.3.7 · 1 mark
    "r2-3-q046": {
      // EN: <p>For a reaction at 298 K, Δ<i>G</i>° is negative. What can be deduced about <i>K</i> at 298 K?</p>
      stem: "",
      options: [
        // EN: K &gt; 1
        "",
        // EN: K &lt; 0
        "",
        // EN: K = 0
        "",
        // EN: 0 &lt; K &lt; 1
        "",
      ],
      hints: [
        // EN: Rearrange: ln K = −ΔG° ÷ RT. If ΔG° is negative, what is the sign of ln K?
        "",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span></div><p>With ΔG° negative, ln K is positive, so K &gt; 1: products are favoured at equilibrium.</p>
      solution: "",
      misconception: {
        // EN (option B): K is a ratio of concentrations, so it can never be negative. The sign of ΔG° decides whether K is bigger or smaller than 1.
        "1": "",
        // EN (option C): K = 0 would mean no product at all. In ΔG° = −RT ln K, K = 1 corresponds to ΔG° = 0.
        "2": "",
        // EN (option D): This is the case for a positive ΔG°: then ln K is negative.
        "3": "",
      },
    },

    // ── r2-3-q047 · numeric · exam · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q047": {
      // EN: <p>For a reaction, Δ<i>G</i>° = −20.0 <span class="unit">kJ mol-1</span> at 298 K. Calculate the equilibrium constant, <i>K</i>, at 298 K. (Use the data booklet.)</p>
      stem: "",
      hints: [
        // EN: ΔG° = −RT ln K, with R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. So ΔG° must be in J mol<sup>−1</sup>.
        "",
        // EN: ln K = 20 000 ÷ (8.31 × 298) = 8.08. Then K = e<sup>8.08</sup>.
        "",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span> = <span class="frac"><span>−(−20 000)</span><span>8.31 × 298</span></span> = 8.076</div><div class="worked__math"><i>K</i> = e<sup>8.076</sup> = <strong>3.22 × 10<sup>3</sup></strong></div><p data-i18n="both">Exam tip: convert kJ to J before you substitute. Using −20.0 with R = 8.31 gives K ≈ 1.01, which is wrong.</p>
      solution: "",
    },

    // ── r2-3-q048 · numeric · exam · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q048": {
      // EN: <p>An equilibrium has <i>K</i> = 1.8 × 10<sup>−5</sup> at 298 K. Calculate Δ<i>G</i>° for the reaction at 298 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: ΔG° = −RT ln K. ln(1.8 × 10<sup>−5</sup>) is negative.
        "",
        // EN: −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) gives an answer in J mol<sup>−1</sup>. Divide by 1000.
        "",
      ],
      // EN: <div class="worked__math">ln(1.8 × 10<sup>−5</sup>) = −10.925</div><div class="worked__math">Δ<i>G</i>° = −8.31 × 298 × (−10.925) = +27 055 J mol<sup>−1</sup></div><div class="worked__math">Δ<i>G</i>° = <strong>+27.1 <span class="unit">kJ mol-1</span></strong></div><p>K &lt; 1, so ΔG° must be positive: a useful check on the sign.</p>
      solution: "",
    },

    // ── r2-3-q049 · numeric · challenge · AHL · Reactivity 2.3.7 · 3 marks
    "r2-3-q049": {
      // EN: <p>For a gas-phase reaction, Δ<i>H</i>° = −45.0 <span class="unit">kJ mol-1</span> and Δ<i>S</i>° = −120 <span class="unit">J K-1 mol-1</span>. Assume these do not change with temperature. Calculate <i>K</i> at 400 K.</p>
      stem: "",
      hints: [
        // EN: First find ΔG° at 400 K with ΔG° = ΔH° − TΔS° (Reactivity 1.4). Watch the units of ΔS°.
        "",
        // EN: ΔG° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>. Then ln K = −3000 ÷ (8.31 × 400).
        "",
      ],
      // EN: <div class="worked__math">Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup></div><div class="worked__math">ln <i>K</i> = <span class="frac"><span>−3000</span><span>8.31 × 400</span></span> = −0.9025</div><div class="worked__math"><i>K</i> = e<sup>−0.9025</sup> = <strong>0.41</strong></div><p>Although the reaction is exothermic, the entropy decrease makes ΔG° positive at 400 K, so K &lt; 1.</p>
      solution: "",
    },

    // ── r2-3-q050 · mcq · exam · AHL · Reactivity 2.3.7 · 1 mark
    "r2-3-q050": {
      // EN: <p>For a reaction at 298 K, Δ<i>G</i>° = +10.0 <span class="unit">kJ mol-1</span>. What is the value of <i>K</i>?</p>
      stem: "",
      options: [
        // EN: 0.996
        "",
        // EN: 9.16 × 10<sup>−5</sup>
        "",
        // EN: 56.7
        "",
        // EN: 0.0176
        "",
      ],
      hints: [
        // EN: ln K = −ΔG° ÷ RT, with ΔG° in J mol<sup>−1</sup>.
        "",
        // EN: ln K = −10 000 ÷ (8.31 × 298) = −4.04.
        "",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−10 000</span><span>8.31 × 298</span></span> = −4.038</div><div class="worked__math"><i>K</i> = e<sup>−4.038</sup> = <strong>0.0176</strong></div>
      solution: "",
      misconception: {
        // EN (option A): You used ΔG° in kJ with R in J. Convert +10.0 kJ mol<sup>−1</sup> to +10 000 J mol<sup>−1</sup> first.
        "0": "",
        // EN (option B): You used 10<sup><i>x</i></sup> instead of e<sup><i>x</i></sup>. The equation uses the natural logarithm, ln.
        "1": "",
        // EN (option C): This is the value for ΔG° = −10.0 kJ mol<sup>−1</sup>. A positive ΔG° must give K &lt; 1.
        "2": "",
      },
    },

    // ── r2-3-q051 · short · challenge · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q051": {
      // EN: <p>For the reaction of hydrogen with oxygen to form water vapour at 298 K, Δ<i>G</i>° is very negative and <i>K</i> is enormous. Yet a mixture of the two gases can be kept at room temperature for years without any noticeable change.</p><p>Explain this observation. [2]</p>
      stem: "",
      hints: [
        // EN: Is K about “how far” or “how fast”?
        "",
        // EN: Link to Reactivity 2.2: what controls the rate?
        "",
      ],
      // EN: <p>M1: a very negative ΔG° (very large K) tells you the products are strongly favoured at equilibrium, not how fast equilibrium is reached.</p><p>M2: the activation energy is large, so hardly any collisions at 298 K have enough energy. The rate is effectively zero until a spark or a catalyst is used.</p>
      solution: "",
      // EN: <p>ΔG° and K describe the position of equilibrium: they show that the products are hugely favoured. They say nothing about the rate. The activation energy is high, so at room temperature almost no collisions have enough energy to react, and the reaction is extremely slow. A spark or a catalyst provides the energy or an alternative pathway.</p>
      answer: "",
      markscheme: [
        // EN: ΔG° / K tell you the position (extent) of equilibrium, not the rate / how fast it is reached.
        "",
        // EN: The activation energy is high, so very few collisions at room temperature have E ≥ Ea: the rate is negligible.
        "",
      ],
    },

  }
});
