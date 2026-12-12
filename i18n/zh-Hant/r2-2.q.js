/* r2-2 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r2-2', {
  questions: {

    // ── r2-2-q001 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q001": {
      // EN: <p>Which statement defines the <strong>rate of a reaction</strong>?</p>
      stem: "",
      options: [
        // EN: The change in concentration of a particular reactant or product per unit time.
        "",
        // EN: The time taken for the reaction to finish.
        "",
        // EN: The change in the amount of product formed during the reaction.
        "",
        // EN: The minimum energy that colliding particles need to react.
        "",
      ],
      hints: [
        // EN: A rate in everyday life is “how much per second”. What changes in a reaction?
        "",
        // EN: The guide uses concentration of a reactant or product.
        "",
      ],
      // EN: <p>Rate of reaction = change in concentration of a reactant or product ÷ time taken. Its usual unit is <span class="unit">mol dm-3 s-1</span>.</p>
      solution: "",
      misconception: {
        // EN (option B): A time is not a rate. A longer time means a slower reaction, so time is related to 1 / rate, but the rate itself is a change per unit time.
        "1": "",
        // EN (option C): This misses “per unit time”. The same change could happen in one second or in one week. Rate always divides by time.
        "2": "",
        // EN (option D): That is the activation energy, Ea. It helps to explain the rate but it is not the rate.
        "3": "",
      },
    },

    // ── r2-2-q002 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q002": {
      // EN: <p>Concentration is measured in <span class="unit">mol dm-3</span> and time in <span class="unit">s</span>. What is the unit of rate of reaction?</p>
      stem: "",
      options: [
        // EN: <span class="unit">mol dm-3 s-1</span>
        "",
        // EN: <span class="unit">mol dm-3</span>
        "",
        // EN: <span class="unit">mol-1 dm3 s</span>
        "",
        // EN: <span class="unit">mol dm-3 s</span>
        "",
      ],
      hints: [
        // EN: Rate = Δ(concentration) ÷ Δ(time).
        "",
        // EN: Divide the units in the same way.
        "",
      ],
      // EN: <p>Rate = Δ[ ] / Δ<i>t</i>, so the unit is <span class="unit">mol dm-3</span> ÷ <span class="unit">s</span> = <span class="unit">mol dm-3 s-1</span>.</p>
      solution: "",
      misconception: {
        // EN (option B): This is the unit of concentration. A rate is a concentration divided by a time, so it needs s<sup>−1</sup>.
        "1": "",
        // EN (option C): This is the unit of time ÷ concentration: the ratio is upside down.
        "2": "",
        // EN (option D): This is concentration × time. Rate divides by time, so the power of s is −1.
        "3": "",
      },
    },

    // ── r2-2-q003 · numeric · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q003": {
      // EN: <p>In a reaction in solution, the concentration of a reactant falls from 0.160 <span class="unit">mol dm-3</span> to 0.112 <span class="unit">mol dm-3</span> in the first 50.0 <span class="unit">s</span>.</p><p>Calculate the average rate of reaction over this time, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "",
      hints: [
        // EN: Find the change in concentration first. Ignore the minus sign: a rate is given as a positive value.
        "",
        // EN: Divide the change by 50.0 s.
        "",
      ],
      // EN: <div class="worked__math">Δ[reactant] = 0.160 − 0.112 = 0.048 <span class="unit">mol dm-3</span></div><div class="worked__math">average rate = 0.048 <span class="unit">mol dm-3</span> / 50.0 <span class="unit">s</span> = <b>9.6 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span></b></div>
      solution: "",
    },

    // ── r2-2-q004 · multi · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q004": {
      // EN: <p>Marble chips react with dilute hydrochloric acid in an open conical flask:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Which measurements could be used to follow the rate of this reaction? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: The mass of the flask and its contents, read on a balance at regular times.
        "",
        // EN: The volume of gas collected in a gas syringe at regular times.
        "",
        // EN: The pH of the solution at regular times.
        "",
        // EN: The absorbance of the solution in a colorimeter at regular times.
        "",
      ],
      hints: [
        // EN: A property can be used only if it changes as the reaction goes on.
        "",
        // EN: Which substances leave the flask, and which are used up? Is anything coloured?
        "",
      ],
      // EN: <p>Carbon dioxide escapes, so the mass falls (balance) and the gas can be collected (syringe). Acid is used up, so the pH rises. No species is coloured, so colorimetry does not work for this reaction.</p>
      solution: "",
      misconception: {
        // EN (option D): A colorimeter needs a coloured reactant or product. Every substance here is colourless, so the absorbance does not change.
        "3": "",
      },
    },

    // ── r2-2-q005 · numeric · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q005": {
      // EN: <p>A student plots the volume of oxygen collected against time for the decomposition of hydrogen peroxide. A tangent drawn to the curve at <i>t</i> = 40 <span class="unit">s</span> passes through the points (0 <span class="unit">s</span>, 14 <span class="unit">cm3</span>) and (100 <span class="unit">s</span>, 79 <span class="unit">cm3</span>).</p><p>Calculate the rate of reaction at 40 <span class="unit">s</span>, in <span class="unit">cm3 s-1</span>.</p>
      stem: "",
      hints: [
        // EN: The rate at an instant is the gradient of the tangent at that time.
        "",
        // EN: Gradient = change in volume ÷ change in time, using the two points on the tangent (not points on the curve).
        "",
      ],
      // EN: <div class="worked__math">gradient = (79 − 14) <span class="unit">cm3</span> / (100 − 0) <span class="unit">s</span></div><div class="worked__math">rate at 40 s = 65 / 100 = <b>0.65 <span class="unit">cm3 s-1</span></b></div><p>Markschemes accept a range for a gradient read from a sketch, but the unit is required when it is asked for.</p>
      solution: "",
    },

    // ── r2-2-q006 · mcq · exam · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q006": {
      // EN: <p>A graph shows the mass lost from a flask against time during a reaction. How is the <strong>initial rate</strong> found from the graph?</p>
      stem: "",
      options: [
        // EN: The gradient of a tangent drawn to the curve at <i>t</i> = 0.
        "",
        // EN: Total mass lost ÷ total time for the reaction.
        "",
        // EN: The mass lost when the curve becomes horizontal.
        "",
        // EN: The mass lost at the first reading ÷ the time of the first reading.
        "",
      ],
      hints: [
        // EN: The rate at one instant is a gradient at one point.
        "",
        // EN: Which line touches the curve at exactly t = 0?
        "",
      ],
      // EN: <p>Draw a tangent to the curve at <i>t</i> = 0 and calculate its gradient. That is the initial rate, here in <span class="unit">g s-1</span>.</p>
      solution: "",
      misconception: {
        // EN (option B): This is the average rate over the whole reaction. The reaction slows down, so the average is much lower than the starting rate.
        "1": "",
        // EN (option C): This is the final reading. It tells you how much product formed (set by the limiting reactant), not how fast.
        "2": "",
        // EN (option D): This is an average over the first interval. The rate is already falling during that time, so it underestimates the initial rate; the tangent at t = 0 does not.
        "3": "",
      },
    },

    // ── r2-2-q007 · numeric · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q007": {
      // EN: <p>Bromate(V) ions react with bromide ions in acid:</p><p><span class="chem">BrO3^- (aq) + 5Br^- (aq) + 6H^+ (aq) -> 3Br2(aq) + 3H2O(l)</span></p><p>At one moment the concentration of <span class="chem">BrO3^-</span> is falling at 2.4 × 10<sup>−5</sup> <span class="unit">mol dm-3 s-1</span>. Calculate the rate at which the concentration of bromine is increasing, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "",
      hints: [
        // EN: Use the mole ratio in the equation: 1 <span class="chem">BrO3^-</span> gives 3 <span class="chem">Br2</span>.
        "",
        // EN: Br<sub>2</sub> forms three times as fast as <span class="chem">BrO3^-</span> is used up.
        "",
      ],
      // EN: <div class="worked__math">rate of formation of Br<sub>2</sub> = 3 × 2.4 × 10<sup>−5</sup></div><div class="worked__math">= <b>7.2 × 10<sup>−5</sup> <span class="unit">mol dm-3 s-1</span></b></div><p>This is why a rate is always stated for a <em>particular</em> reactant or product.</p>
      solution: "",
    },

    // ── r2-2-q008 · order · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q008": {
      // EN: <p>Put these steps in order to find the rate of reaction at a chosen time from a table of volume–time data.</p>
      stem: "",
      options: [
        // EN: Plot volume against time and draw a smooth curve of best fit.
        "",
        // EN: Mark the point on the curve at the chosen time.
        "",
        // EN: Draw a straight line that touches the curve at that point and follows its direction.
        "",
        // EN: Read the coordinates of two points far apart on the straight line.
        "",
        // EN: Divide the change in volume by the change in time and give the unit.
        "",
      ],
      hints: [
        // EN: You cannot draw a tangent until there is a curve.
        "",
        // EN: Points far apart on the line make the gradient more precise.
        "",
      ],
      // EN: <p>Curve of best fit → point at the chosen time → tangent → two well-separated points on the tangent → gradient = Δ<i>V</i> / Δ<i>t</i> in <span class="unit">cm3 s-1</span>.</p>
      solution: "",
    },

    // ── r2-2-q009 · short · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q009": {
      // EN: <p>A student adds marble chips to acid in a conical flask, then puts in the bung that leads to a gas syringe and starts the timer.</p><p>Identify one source of systematic error in this method and state its effect on the measured initial rate.</p>
      stem: "",
      hints: [
        // EN: Systematic errors push every reading the same way.
        "",
        // EN: Think about the gas made in the first few seconds.
        "",
      ],
      // EN: <p>Gas made before the bung goes in is never collected, so every volume reading is too small and the initial gradient is too shallow. Improvement: put the chips in a small tube inside the flask, seal it, then tip the flask to start the reaction.</p>
      solution: "",
      // EN: <p>Some carbon dioxide escapes before the bung is in place (or some carbon dioxide dissolves in the water), so less gas is recorded at each time and the measured initial rate is too low.</p>
      answer: "",
      markscheme: [
        // EN: A valid systematic error: gas lost before the bung is inserted / CO₂ dissolves in the solution / delay in starting the timer.
        "",
        // EN: Correct direction of the effect: the volumes recorded are too small, so the measured initial rate is lower than the true value.
        "",
      ],
    },

    // ── r2-2-q010 · mcq · foundation · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q010": {
      // EN: <p>According to collision theory, which collisions between reactant particles lead to a reaction?</p>
      stem: "",
      options: [
        // EN: Collisions with energy equal to or greater than the activation energy and the correct orientation.
        "",
        // EN: Every collision.
        "",
        // EN: Collisions with energy equal to or greater than the activation energy.
        "",
        // EN: Collisions with the correct orientation.
        "",
      ],
      hints: [
        // EN: There are two conditions.
        "",
      ],
      // EN: <p>A successful collision has <b>both</b> energy ≥ Ea <b>and</b> the proper orientation (collision geometry).</p>
      solution: "",
      misconception: {
        // EN (option B): In a gas at room temperature there are billions of collisions per second for each particle. If all of them worked, every reaction would be over almost at once.
        "1": "",
        // EN (option C): Energy is needed, but a fast collision at the wrong end of a molecule still does not break and make the right bonds.
        "2": "",
        // EN (option D): Orientation is needed, but a gentle collision with the right geometry does not have enough energy to break bonds.
        "3": "",
      },
    },

    // ── r2-2-q011 · mcq · foundation · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q011": {
      // EN: <p>Which change doubles the average kinetic energy of the particles in a sample of gas?</p>
      stem: "",
      options: [
        // EN: Heating it from 20 °C to 40 °C.
        "",
        // EN: Doubling the pressure at constant temperature.
        "",
        // EN: Heating it from 200 K to 400 K.
        "",
        // EN: Heating it from 100 °C to 200 °C.
        "",
      ],
      hints: [
        // EN: Kinetic energy is proportional to absolute temperature.
        "",
        // EN: Convert each option to kelvin.
        "",
      ],
      // EN: <p>Average kinetic energy ∝ <i>T</i> in kelvin. Only 200 K → 400 K doubles <i>T</i>.</p>
      solution: "",
      misconception: {
        // EN (option A): Average kinetic energy is proportional to the temperature in kelvin. 20 °C to 40 °C is 293 K to 313 K, an increase of only about 7 %.
        "0": "",
        // EN (option B): At constant temperature the average kinetic energy is unchanged. More pressure means the particles are closer together, not faster.
        "1": "",
        // EN (option D): In kelvin this is 373 K to 473 K, about 27 % more, not double. Always convert to kelvin.
        "3": "",
      },
    },

    // ── r2-2-q012 · numeric · exam · SL · Reactivity 2.2.2 · 2 marks
    "r2-2-q012": {
      // EN: <p>A gas is at 25.0 °C. To what temperature, in °C, must it be heated to double the average kinetic energy of its particles?</p>
      stem: "",
      hints: [
        // EN: Convert 25.0 °C to kelvin by adding 273.15.
        "",
        // EN: Double the kelvin temperature, then convert back to °C.
        "",
      ],
      // EN: <div class="worked__math"><i>T</i> = 25.0 + 273.15 = 298.15 K</div><div class="worked__math">2 × 298.15 = 596.3 K</div><div class="worked__math">596.3 − 273.15 = <b>323 °C</b></div><p>Not 50.0 °C: doubling the Celsius number does not double the kinetic energy.</p>
      solution: "",
    },

    // ── r2-2-q013 · mcq · exam · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q013": {
      // EN: <p>In the reaction <span class="chem">NO(g) + O3(g) -> NO2(g) + O2(g)</span>, a new bond forms between the N atom of NO and an <em>end</em> O atom of O<sub>3</sub>.</p><p>All four collisions below have energy greater than Ea. Which one is most likely to lead to reaction?</p>
      stem: "",
      options: [
        // EN: The O atom of NO strikes the central O atom of O<sub>3</sub>.
        "",
        // EN: The N atom of NO strikes an end O atom of O<sub>3</sub>.
        "",
        // EN: The O atom of NO strikes an end O atom of O<sub>3</sub>.
        "",
        // EN: The N atom of NO strikes the central O atom of O<sub>3</sub>.
        "",
      ],
      hints: [
        // EN: Read which two atoms form the new bond.
        "",
        // EN: Those two atoms must meet.
        "",
      ],
      // EN: <p>The collision must bring together the atoms that form the new bond: the N atom of NO and an end O atom of O<sub>3</sub>. This is collision geometry (orientation).</p>
      solution: "",
      misconception: {
        // EN (option A): Neither of the atoms that must bond is involved. Enough energy is not enough if the geometry is wrong.
        "0": "",
        // EN (option C): The O end of NO is facing O<sub>3</sub>, so the N atom cannot form the new bond.
        "2": "",
        // EN (option D): The central O atom of O<sub>3</sub> is not the atom that is transferred. The N atom must meet an end O atom.
        "3": "",
      },
    },

    // ── r2-2-q014 · short · exam · SL · Reactivity 2.2.2 · 2 marks
    "r2-2-q014": {
      // EN: <p>Explain why only a small fraction of collisions between reactant molecules in a gas lead to a reaction.</p>
      stem: "",
      hints: [
        // EN: There are two reasons. One is about energy and one is about geometry.
        "",
      ],
      // EN: <p>A successful collision needs energy ≥ Ea and the right orientation. Most collisions fail at least one of these.</p>
      solution: "",
      // EN: <p>Most collisions have less energy than the activation energy, so bonds are not broken. Many collisions also have the wrong orientation (collision geometry), so the atoms that must bond do not meet.</p>
      answer: "",
      markscheme: [
        // EN: Most collisions have energy less than the activation energy, Ea.
        "",
        // EN: Many collisions do not have the correct orientation / collision geometry.
        "",
      ],
    },

    // ── r2-2-q015 · mcq · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q015": {
      // EN: <p>Why does powdered calcium carbonate react faster with dilute acid than the same mass of large lumps?</p>
      stem: "",
      options: [
        // EN: The powder has a larger surface area, so collisions with acid particles are more frequent.
        "",
        // EN: The particles in the powder have more kinetic energy.
        "",
        // EN: The powder has a lower activation energy.
        "",
        // EN: The powder contains more moles of calcium carbonate.
        "",
      ],
      hints: [
        // EN: Only particles at the surface of a solid can be hit by acid particles.
        "",
      ],
      // EN: <p>Grinding exposes more surface. More particles of calcium carbonate can be hit at once, so the frequency of collisions with acid particles increases.</p>
      solution: "",
      misconception: {
        // EN (option B): The temperature is the same, so the average kinetic energy is the same.
        "1": "",
        // EN (option C): Ea depends on the reaction pathway. Grinding does not change the pathway; only a catalyst does.
        "2": "",
        // EN (option D): Same mass of the same substance means the same amount in moles.
        "3": "",
      },
    },

    // ── r2-2-q016 · mcq · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q016": {
      // EN: <p>The pressure of a mixture of reacting gases is increased by reducing its volume at constant temperature. Why does the rate increase?</p>
      stem: "",
      options: [
        // EN: The particles move faster.
        "",
        // EN: There are more particles per unit volume, so collisions are more frequent.
        "",
        // EN: The activation energy decreases.
        "",
        // EN: A greater proportion of collisions have the correct orientation.
        "",
      ],
      hints: [
        // EN: Higher pressure of a gas is like higher concentration of a solution.
        "",
      ],
      // EN: <p>The same particles are in a smaller volume, so the concentration is higher and collisions happen more often.</p>
      solution: "",
      misconception: {
        // EN (option A): The temperature is constant, so the particles have the same average speed.
        "0": "",
        // EN (option C): Pressure does not change the reaction pathway, so Ea is unchanged.
        "2": "",
        // EN (option D): The fraction of collisions with the correct orientation does not depend on how close together the particles are.
        "3": "",
      },
    },

    // ── r2-2-q017 · multi · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q017": {
      // EN: <p>Magnesium ribbon reacts with excess dilute hydrochloric acid. Which changes increase the initial rate? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Using acid of higher concentration.
        "",
        // EN: Warming the acid.
        "",
        // EN: Using magnesium powder instead of ribbon.
        "",
        // EN: Using a larger volume of the same acid.
        "",
        // EN: Using a larger beaker.
        "",
      ],
      hints: [
        // EN: Ask for each change: is there a higher concentration, a larger surface, or higher temperature?
        "",
      ],
      // EN: <p>Higher concentration, higher temperature and larger surface area all increase the rate. Volume of acid and beaker size do not change the concentration.</p>
      solution: "",
      misconception: {
        // EN (option D): More acid of the same concentration has the same number of acid particles per unit volume, so the collision frequency at the metal surface is unchanged.
        "3": "",
        // EN (option E): The size of the container does not change the concentration of a solution or the surface area of the metal.
        "4": "",
      },
    },

    // ── r2-2-q018 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q018": {
      // EN: <p>Excess marble chips react with dilute hydrochloric acid and the gas is collected. The experiment is repeated with the same mass of marble as a powder and the same acid. How does the second volume–time curve compare with the first?</p>
      stem: "",
      options: [
        // EN: Steeper at the start; larger final volume.
        "",
        // EN: Same gradient at the start; larger final volume.
        "",
        // EN: Steeper at the start; same final volume.
        "",
        // EN: Less steep at the start; same final volume.
        "",
      ],
      hints: [
        // EN: What sets the initial gradient? What sets the final volume?
        "",
        // EN: Which reactant is limiting?
        "",
      ],
      // EN: <p>Larger surface area → faster → steeper initial gradient. The acid is still limiting and its amount is unchanged → same final volume.</p>
      solution: "",
      misconception: {
        // EN (option A): The final volume is fixed by the limiting reactant. The acid is limiting and its amount is unchanged, so the same amount of gas forms.
        "0": "",
        // EN (option B): A larger surface area makes the reaction faster, so the initial gradient must change.
        "1": "",
        // EN (option D): Powder has a larger surface area, so the rate increases, not decreases.
        "3": "",
      },
    },

    // ── r2-2-q019 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q019": {
      // EN: <p>Excess zinc reacts with 50.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> sulfuric acid and the hydrogen is collected. The experiment is repeated with 50.0 <span class="unit">cm3</span> of 0.500 <span class="unit">mol dm-3</span> sulfuric acid. How does the second curve compare with the first?</p>
      stem: "",
      options: [
        // EN: Less steep at the start; same final volume.
        "",
        // EN: Same gradient at the start; half the final volume.
        "",
        // EN: Steeper at the start; half the final volume.
        "",
        // EN: Less steep at the start; half the final volume.
        "",
      ],
      hints: [
        // EN: Work out the amount of acid in each run with n = CV.
        "",
        // EN: Concentration also controls the collision frequency.
        "",
      ],
      // EN: <p>Half the concentration → fewer collisions per unit time → shallower start. Half the amount of the limiting acid → half the final volume.</p>
      solution: "",
      misconception: {
        // EN (option A): The acid is limiting, and there is now half as much acid in moles (same volume, half the concentration). So half as much hydrogen forms.
        "0": "",
        // EN (option B): Lower concentration means less frequent collisions, so the initial gradient falls too.
        "1": "",
        // EN (option C): Lower concentration slows the reaction; it cannot make it steeper.
        "2": "",
      },
    },

    // ── r2-2-q020 · short · exam · SL · Reactivity 2.2.3 · 3 marks
    "r2-2-q020": {
      // EN: <p>Explain, using collision theory, why the rate of a reaction increases when the temperature is increased.</p>
      stem: "",
      hints: [
        // EN: There are two effects of temperature. Which is the bigger one?
        "",
        // EN: Use the words “proportion” and “activation energy”.
        "",
      ],
      // EN: <p>Mention both: more frequent collisions, and a greater proportion with E ≥ Ea. “More collisions” alone, or “particles have more energy” alone, does not earn the key mark.</p>
      solution: "",
      // EN: <p>At a higher temperature the particles have a greater average kinetic energy. A greater proportion of collisions have energy equal to or greater than the activation energy, so there are more successful collisions per unit time; this is the main reason. The particles also move faster, so collisions are more frequent.</p>
      answer: "",
      markscheme: [
        // EN: Particles have greater (average) kinetic energy / move faster.
        "",
        // EN: A greater proportion / fraction of collisions (particles) have energy ≥ Ea.
        "",
        // EN: Collisions are more frequent (more collisions per unit time); the Ea effect is the more important one.
        "",
      ],
    },

    // ── r2-2-q021 · short · exam · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q021": {
      // EN: <p>The gradient of a volume–time graph for a reaction decreases as time goes on. Explain why.</p>
      stem: "",
      hints: [
        // EN: What happens to the reactants as the reaction goes on?
        "",
        // EN: Write “frequency of collisions”, not just “fewer collisions”.
        "",
      ],
      // EN: <p>Lower reactant concentration → fewer collisions per unit time → lower rate. The gradient is zero when the limiting reactant is used up.</p>
      solution: "",
      // EN: <p>The reactants are used up, so their concentration falls. The frequency of collisions (and so of successful collisions) decreases, so the rate decreases.</p>
      answer: "",
      markscheme: [
        // EN: Concentration of reactant(s) decreases as they are used up.
        "",
        // EN: Frequency of (successful) collisions decreases / fewer collisions per unit time.
        "",
      ],
    },

    // ── r2-2-q022 · numeric · exam · SL · Reactivity 2.2.3 · 3 marks
    "r2-2-q022": {
      // EN: <p>0.750 <span class="unit">g</span> of powdered calcium carbonate is added to 40.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid.</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the final volume of carbon dioxide, in <span class="unit">cm3</span>. Take the molar volume of a gas under the conditions of the experiment as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Find the amounts of CaCO<sub>3</sub> (<i>M</i> = 100.09 <span class="unit">g mol-1</span>) and HCl. Which is limiting?
        "",
        // EN: The limiting reactant sets the amount of CO<sub>2</sub>. Then multiply by 24.0 <span class="unit">dm3 mol-1</span>.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaCO<sub>3</sub>) = 0.750 / 100.09 = 0.0074933 mol</div><div class="worked__math"><i>n</i>(HCl) = 0.0400 × 1.00 = 0.0400 mol; needed: 2 × 0.0074933 = 0.0150 mol, so HCl is in excess</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 0.0074933 mol</div><div class="worked__math"><i>V</i> = 0.0074933 × 24.0 = 0.17984 dm<sup>3</sup> = <b>180 <span class="unit">cm3</span></b></div>
      solution: "",
    },

    // ── r2-2-q023 · order · exam · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q023": {
      // EN: <p>Marble reacts with hydrochloric acid. The acid is in excess in each run. Put the runs in order of initial rate, <strong>slowest first</strong>.</p>
      stem: "",
      options: [
        // EN: 1.0 g of large chips, 0.50 mol dm<sup>−3</sup> acid, 20 °C
        "",
        // EN: 1.0 g of large chips, 1.0 mol dm<sup>−3</sup> acid, 20 °C
        "",
        // EN: 1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 20 °C
        "",
        // EN: 1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 40 °C
        "",
      ],
      hints: [
        // EN: Each run differs from the one before it by one change only.
        "",
        // EN: Each change (higher concentration, larger surface area, higher temperature) increases the rate.
        "",
      ],
      // EN: <p>Each step changes one factor in the direction that increases the rate: concentration, then surface area, then temperature.</p>
      solution: "",
    },

    // ── r2-2-q024 · mcq · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q024": {
      // EN: <p>What is the <strong>activation energy</strong>, Ea, of a reaction?</p>
      stem: "",
      options: [
        // EN: The average kinetic energy of the reactant particles.
        "",
        // EN: The energy released when the products form.
        "",
        // EN: The minimum energy that colliding particles need for a successful collision.
        "",
        // EN: The difference in energy between the reactants and the products.
        "",
      ],
      hints: [
        // EN: The guide’s definition has the word “minimum”.
        "",
      ],
      // EN: <p>Ea is the minimum energy that colliding particles need for a successful collision leading to a reaction.</p>
      solution: "",
      misconception: {
        // EN (option A): Ea is a fixed barrier for the reaction. The average kinetic energy changes with temperature; Ea does not.
        "0": "",
        // EN (option B): Energy released belongs to ΔH, not to the barrier the reactants must get over.
        "1": "",
        // EN (option D): That is the enthalpy change, ΔH.
        "3": "",
      },
    },

    // ── r2-2-q025 · mcq · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q025": {
      // EN: <p>A sample of gas is heated. How does its Maxwell–Boltzmann distribution curve change?</p>
      stem: "",
      options: [
        // EN: The peak becomes lower and moves to a higher energy; the area under the curve is unchanged.
        "",
        // EN: The peak becomes higher and moves to a higher energy.
        "",
        // EN: The peak stays the same height and moves to a higher energy.
        "",
        // EN: The peak becomes lower and moves to a higher energy; the area under the curve increases.
        "",
      ],
      hints: [
        // EN: The area under the curve is the number of particles.
        "",
      ],
      // EN: <p>Higher temperature: the peak moves to a higher energy and is lower, the curve is flatter with a longer tail, and the area is unchanged.</p>
      solution: "",
      misconception: {
        // EN (option B): The curve spreads out over a wider range of energies. With the same number of particles, a wider curve must be lower.
        "1": "",
        // EN (option C): If the curve spreads out and the height stayed the same, the area would grow. It cannot.
        "2": "",
        // EN (option D): The area represents the total number of particles. Heating does not add particles.
        "3": "",
      },
    },

    // ── r2-2-q026 · multi · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q026": {
      // EN: <p>Which statements about a Maxwell–Boltzmann distribution curve are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: The curve starts at the origin.
        "",
        // EN: The area under the curve represents the total number of particles.
        "",
        // EN: The curve is not symmetrical.
        "",
        // EN: The curve meets the energy axis at a maximum energy.
        "",
        // EN: Most particles have energy greater than the activation energy.
        "",
      ],
      hints: [
        // EN: Think about the shape near zero energy and at very high energy.
        "",
      ],
      // EN: <p>The curve starts at the origin (no particle has zero energy), rises to a peak, then falls in a long tail that never touches the axis. It is not symmetrical. Its area is the number of particles.</p>
      solution: "",
      misconception: {
        // EN (option D): There is no maximum energy. The tail gets closer and closer to the axis but never reaches it.
        "3": "",
        // EN (option E): For most reactions only a small fraction of particles is beyond Ea. If most were, the reaction would be very fast.
        "4": "",
      },
    },

    // ── r2-2-q027 · mcq · exam · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q027": {
      // EN: <p>On a Maxwell–Boltzmann distribution, the area under the curve to the right of the activation energy is shaded. What does the shaded area represent?</p>
      stem: "",
      options: [
        // EN: The number of particles with energy equal to or greater than Ea.
        "",
        // EN: The number of collisions per second.
        "",
        // EN: The activation energy of the reaction.
        "",
        // EN: The enthalpy change of the reaction.
        "",
      ],
      hints: [
        // EN: The area under the whole curve is the number of particles.
        "",
      ],
      // EN: <p>The shaded area is the number (or fraction) of particles with E ≥ Ea: the ones that can react if they collide with the right orientation.</p>
      solution: "",
      misconception: {
        // EN (option B): The graph shows particles and their energies, not how often they collide.
        "1": "",
        // EN (option C): Ea is a position on the energy axis, not an area.
        "2": "",
        // EN (option D): ΔH does not appear on a Maxwell–Boltzmann curve.
        "3": "",
      },
    },

    // ── r2-2-q028 · short · exam · SL · Reactivity 2.2.4 · 3 marks
    "r2-2-q028": {
      // EN: <p>Describe the Maxwell–Boltzmann curves you would sketch for a gas at temperatures <i>T</i><sub>1</sub> and <i>T</i><sub>2</sub>, where <i>T</i><sub>2</sub> &gt; <i>T</i><sub>1</sub>, and use them to explain why the rate is higher at <i>T</i><sub>2</sub>.</p>
      stem: "",
      hints: [
        // EN: Three things earn marks: axes, the shapes of the two curves, and Ea with the areas.
        "",
      ],
      // EN: <p>Use the Maxwell–Boltzmann widget on this page to check your sketch.</p>
      solution: "",
      // EN: <p>Axes: number of particles (y) against kinetic energy (x). Both curves start at the origin. The <i>T</i><sub>2</sub> curve has a lower peak at a higher energy and a longer tail; the areas are equal. With Ea marked, the area beyond Ea is larger for <i>T</i><sub>2</sub>, so a greater proportion of particles have E ≥ Ea and there are more successful collisions per unit time.</p>
      answer: "",
      markscheme: [
        // EN: Axes labelled: number (or fraction) of particles against kinetic energy.
        "",
        // EN: T₂ curve: lower peak, shifted to higher energy, same area (tail does not touch the axis).
        "",
        // EN: Ea marked; larger area beyond Ea at T₂, so a greater proportion of particles / collisions have E ≥ Ea.
        "",
      ],
    },

    // ── r2-2-q029 · mcq · challenge · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q029": {
      // EN: <p>A rise of 10 K near room temperature increases the collision frequency in a gas by less than 2 %, yet the rate of many reactions roughly doubles. Which explanation is correct?</p>
      stem: "",
      options: [
        // EN: The activation energy decreases as the temperature rises.
        "",
        // EN: The collision frequency doubles for every 10 K rise.
        "",
        // EN: The orientation of collisions improves at higher temperature.
        "",
        // EN: The number of particles with E ≥ Ea increases by a much larger proportion than the collision frequency.
        "",
      ],
      hints: [
        // EN: Look at the tail of the Maxwell–Boltzmann curve beyond Ea.
        "",
      ],
      // EN: <p>Ea is far out in the tail of the distribution. A small shift of the curve to higher energy makes the small area beyond Ea much larger in proportion, so the number of successful collisions per unit time rises sharply.</p>
      solution: "",
      misconception: {
        // EN (option A): Ea is a property of the reaction pathway. Temperature changes how many particles can get over the barrier, not the height of the barrier.
        "0": "",
        // EN (option B): The stem says the collision frequency rises by less than 2 %.
        "1": "",
        // EN (option C): Orientation depends on how the particles meet, not on their speed.
        "2": "",
      },
    },

    // ── r2-2-q030 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q030": {
      // EN: <p>How does a catalyst increase the rate of a reaction?</p>
      stem: "",
      options: [
        // EN: It increases the kinetic energy of the reactant particles.
        "",
        // EN: It provides an alternative reaction pathway with a lower activation energy.
        "",
        // EN: It makes ΔH more negative.
        "",
        // EN: It moves the Maxwell–Boltzmann curve to higher energy.
        "",
      ],
      hints: [
        // EN: The guide’s wording has the words “alternative” and “pathway”.
        "",
      ],
      // EN: <p>A catalyst provides an alternative reaction pathway with a lower Ea. A larger proportion of collisions have E ≥ Ea, so the rate increases.</p>
      solution: "",
      misconception: {
        // EN (option A): Only heating increases the kinetic energy of the particles. A catalyst works at the same temperature.
        "0": "",
        // EN (option C): The reactants and products are the same, so ΔH is the same.
        "2": "",
        // EN (option D): At the same temperature the curve is unchanged. A catalyst moves the Ea line, not the curve.
        "3": "",
      },
    },

    // ── r2-2-q031 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q031": {
      // EN: <p>A catalyst is added to an exothermic reaction. What happens to ΔH?</p>
      stem: "",
      options: [
        // EN: It does not change.
        "",
        // EN: It becomes more negative.
        "",
        // EN: It becomes less negative.
        "",
        // EN: It becomes zero.
        "",
      ],
      hints: [
        // EN: ΔH is the energy of the products minus the energy of the reactants.
        "",
      ],
      // EN: <p>ΔH is unchanged. Only the height of the barrier (Ea) is lower.</p>
      solution: "",
      misconception: {
        // EN (option B): A catalyst does not release energy. The energies of the reactants and products do not change.
        "1": "",
        // EN (option C): A catalyst lowers the barrier, not the energy difference between reactants and products.
        "2": "",
        // EN (option D): The reactants and products are still the same, so the energy difference between them is the same.
        "3": "",
      },
    },

    // ── r2-2-q032 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q032": {
      // EN: <p>What is an <strong>enzyme</strong>?</p>
      stem: "",
      options: [
        // EN: A reactant that is used up in cells.
        "",
        // EN: A biological catalyst.
        "",
        // EN: A product of respiration.
        "",
        // EN: A substance that raises the activation energy of a reaction.
        "",
      ],
      hints: [
        // EN: The guide gives the name for catalysts in living things.
        "",
      ],
      // EN: <p>Biological catalysts are called enzymes.</p>
      solution: "",
      misconception: {
        // EN (option A): An enzyme is not used up; like any catalyst it is still there at the end.
        "0": "",
        // EN (option C): Enzymes are proteins that speed up reactions; they are not waste products.
        "2": "",
        // EN (option D): A catalyst lowers Ea by providing an alternative pathway.
        "3": "",
      },
    },

    // ── r2-2-q033 · numeric · exam · SL · Reactivity 2.2.5 · 2 marks
    "r2-2-q033": {
      // EN: <p>For a reaction, ΔH = −85 <span class="unit">kJ mol-1</span>. With a catalyst, the activation energy of the forward reaction is 48 <span class="unit">kJ mol-1</span>.</p><p>Calculate the activation energy of the <strong>reverse</strong> reaction with the catalyst, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Sketch the profile. The products are 85 kJ mol⁻¹ below the reactants.
        "",
        // EN: From the products, the climb to the top of the barrier is 85 + 48.
        "",
      ],
      // EN: <div class="worked__math">Ea(reverse) = Ea(forward) − ΔH = 48 − (−85) = <b>133 <span class="unit">kJ mol-1</span></b></div>
      solution: "",
    },

    // ── r2-2-q034 · mcq · exam · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q034": {
      // EN: <p>A catalyst is added to a reaction at constant temperature. How does the Maxwell–Boltzmann diagram change?</p>
      stem: "",
      options: [
        // EN: The curve moves to higher energy.
        "",
        // EN: The curve is unchanged; the Ea line moves to a lower energy, so the area beyond it is larger.
        "",
        // EN: The curve becomes taller and narrower.
        "",
        // EN: A second curve is drawn for the catalysed reaction.
        "",
      ],
      hints: [
        // EN: The temperature is the same, so the particles have the same energies.
        "",
      ],
      // EN: <p>One curve; two Ea lines. Ea(catalysed) is to the left, so a larger area (more particles) has E ≥ Ea(cat).</p>
      solution: "",
      misconception: {
        // EN (option A): That is the effect of raising the temperature, not of a catalyst.
        "0": "",
        // EN (option C): The curve shape depends only on temperature, which is constant.
        "2": "",
        // EN (option D): There is one sample at one temperature, so there is one curve. Only the Ea markers differ.
        "3": "",
      },
    },

    // ── r2-2-q035 · short · exam · SL · Reactivity 2.2.5 · 3 marks
    "r2-2-q035": {
      // EN: <p>Explain, with reference to a Maxwell–Boltzmann distribution, how a catalyst increases the rate of a reaction.</p>
      stem: "",
      hints: [
        // EN: “Lowers Ea” alone is not enough: say how.
        "",
        // EN: Refer to the area under the curve beyond Ea.
        "",
      ],
      // EN: <p>The curve does not change (same temperature). Only the Ea line moves left.</p>
      solution: "",
      // EN: <p>The catalyst provides an alternative reaction pathway with a lower activation energy. On the Maxwell–Boltzmann distribution, Ea(cat) is at a lower energy, so a greater proportion of particles have energy ≥ Ea(cat). So there are more successful collisions per unit time.</p>
      answer: "",
      markscheme: [
        // EN: Alternative reaction pathway with lower Ea.
        "",
        // EN: Greater proportion / area of particles with E ≥ Ea(cat) on the (same) distribution.
        "",
        // EN: More successful collisions per unit time (collision frequency itself unchanged).
        "",
      ],
    },

    // ── r2-2-q036 · mcq · challenge · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q036": {
      // EN: <p>A catalyst lowers the activation energy of the forward reaction of an exothermic reaction by 40 <span class="unit">kJ mol-1</span>. By how much does it lower the activation energy of the reverse reaction?</p>
      stem: "",
      options: [
        // EN: Not at all.
        "",
        // EN: By 40 <span class="unit">kJ mol-1</span>.
        "",
        // EN: By more than 40 <span class="unit">kJ mol-1</span>.
        "",
        // EN: By an amount that depends on ΔH.
        "",
      ],
      hints: [
        // EN: Draw the profile. Which level moves when a catalyst is added?
        "",
      ],
      // EN: <p>Ea(reverse) = Ea(forward) − ΔH. ΔH does not change, so both activation energies fall by 40 <span class="unit">kJ mol-1</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): Both directions pass over the same barrier. Lowering the barrier lowers it for both.
        "0": "",
        // EN (option C): The reactant and product levels do not move, so both climbs shrink by exactly the drop in the top of the barrier.
        "2": "",
        // EN (option D): ΔH is the same with and without the catalyst, so it cancels out.
        "3": "",
      },
    },

    // ── r2-2-q037 · numeric · challenge · SL · Reactivity 2.2.1 · 3 marks
    "r2-2-q037": {
      // EN: <p>Marble chips react with 50.0 <span class="unit">cm3</span> of hydrochloric acid (marble in excess). At one moment, the tangent to the volume–time graph of CO<sub>2</sub> has a gradient of 0.80 <span class="unit">cm3 s-1</span>.</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the rate at which the concentration of HCl is decreasing at that moment, in <span class="unit">mol dm-3 s-1</span>. Take the molar volume of a gas as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Convert 0.80 cm³ s⁻¹ into mol s⁻¹ of CO<sub>2</sub> (24.0 dm³ = 24 000 cm³).
        "",
        // EN: Two mol of HCl are used for each mol of CO<sub>2</sub>. Then divide by the volume of the solution in dm³.
        "",
      ],
      // EN: <div class="worked__math">CO<sub>2</sub>: 0.80 / 24 000 = 3.33 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class="worked__math">HCl: 2 × 3.33 × 10<sup>−5</sup> = 6.67 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class="worked__math">rate = 6.67 × 10<sup>−5</sup> / 0.0500 = <b>1.3 × 10<sup>−3</sup> <span class="unit">mol dm-3 s-1</span></b></div>
      solution: "",
    },

    // ── r2-2-q038 · numeric · challenge · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q038": {
      // EN: <p>A reaction gives off carbon dioxide and is followed by mass loss. A tangent to the mass lost–time curve at 30 <span class="unit">s</span> passes through (0 <span class="unit">s</span>, 0.140 <span class="unit">g</span>) and (80 <span class="unit">s</span>, 0.420 <span class="unit">g</span>).</p><p>Calculate the rate of formation of CO<sub>2</sub> at 30 <span class="unit">s</span>, in <span class="unit">mol s-1</span>.</p>
      stem: "",
      hints: [
        // EN: First find the gradient in g s⁻¹.
        "",
        // EN: Divide by the molar mass of CO<sub>2</sub>, 44.01 g mol⁻¹.
        "",
      ],
      // EN: <div class="worked__math">gradient = (0.420 − 0.140) / 80 = 0.00350 g s<sup>−1</sup></div><div class="worked__math">rate = 0.00350 / 44.01 = <b>7.95 × 10<sup>−5</sup> <span class="unit">mol s-1</span></b></div>
      solution: "",
    },

    // ── r2-2-q039 · multi · challenge · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q039": {
      // EN: <p>Excess marble chips react with hydrochloric acid (run 1). In run 2 the final volume of CO<sub>2</sub> is the <strong>same</strong> but the initial rate is <strong>higher</strong>. Which single changes could explain run 2? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: The same mass of marble as smaller chips.
        "",
        // EN: A higher temperature.
        "",
        // EN: The same amount of acid in half the volume (twice the concentration).
        "",
        // EN: Twice the concentration of acid, same volume.
        "",
        // EN: A larger volume of the same acid.
        "",
      ],
      hints: [
        // EN: Final volume depends only on the amount of the limiting reactant (the acid).
        "",
        // EN: Rate depends on concentration, surface area and temperature.
        "",
      ],
      // EN: <p>Any change that raises the rate while keeping the amount (mol) of acid fixed fits: larger surface area, higher temperature, or the same moles at higher concentration.</p>
      solution: "",
      misconception: {
        // EN (option D): This doubles the amount of the limiting acid, so the final volume doubles too.
        "3": "",
        // EN (option E): More acid of the same concentration: the rate stays about the same, but there is more acid, so more gas forms.
        "4": "",
      },
    },

    // ── r2-2-q040 · short · challenge · SL · Reactivity 2.2.4 · 3 marks
    "r2-2-q040": {
      // EN: <p>The combustion of methane is very exothermic, yet a mixture of methane and air does not react at room temperature until a spark is applied. Once lit, it keeps burning. Explain these observations.</p>
      stem: "",
      hints: [
        // EN: ΔH tells you how much energy is released, not how fast.
        "",
        // EN: Where does the energy for the next molecules come from once it is burning?
        "",
      ],
      // EN: <p>Thermodynamics (ΔH) and kinetics (Ea) are different questions. A very exothermic reaction can be very slow if Ea is high. (Reactivity 1 link.)</p>
      solution: "",
      // EN: <p>The activation energy is high, so at room temperature almost no molecules have E ≥ Ea and the rate is negligible. The spark gives some molecules enough energy to react. The reaction is exothermic, so the energy released heats nearby molecules so that a large proportion have E ≥ Ea, and the reaction continues.</p>
      answer: "",
      markscheme: [
        // EN: High activation energy: very few particles have E ≥ Ea at room temperature.
        "",
        // EN: The spark supplies energy so that some collisions have E ≥ Ea.
        "",
        // EN: Energy released by the exothermic reaction raises the temperature, so more particles have E ≥ Ea and the reaction sustains itself.
        "",
      ],
    },

    // ── r2-2-q041 · short · challenge · SL · Reactivity 2.2.5 · 2 marks
    "r2-2-q041": {
      // EN: <p>A student writes: “A catalyst speeds up a reaction because it gives the particles more energy, so more of them have enough energy to react.” Identify the error and correct it.</p>
      stem: "",
      hints: [
        // EN: What changes the energy of particles? What does a catalyst change instead?
        "",
      ],
      // EN: <p>Only temperature changes the particle energies. The catalyst moves the Ea line, not the curve.</p>
      solution: "",
      // EN: <p>A catalyst does not change the energy of the particles (the distribution is the same at the same temperature). It provides an alternative pathway with a lower activation energy, so more of the existing particles have E ≥ Ea(cat).</p>
      answer: "",
      markscheme: [
        // EN: Error: a catalyst does not increase the (kinetic) energy of the particles / the Maxwell–Boltzmann curve is unchanged.
        "",
        // EN: Correction: alternative pathway with lower Ea, so a greater proportion of particles have E ≥ Ea(cat).
        "",
      ],
    },

  }
});
