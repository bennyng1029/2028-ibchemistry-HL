/* lab-equilibrium — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-equilibrium', {
  questions: {

    // ── lab-equilibrium-q001 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q001": {
      // EN: <p>A red equilibrium mixture contains <span class="chem">Fe^3+(aq)</span>, <span class="chem">SCN-(aq)</span> and <span class="chem">[Fe(SCN)]^2+(aq)</span>. A student adds a few drops of concentrated iron(III) nitrate solution at constant temperature. What is observed and why?</p>
      stem: "<p>一個紅色的平衡混合物含有 <span class=\"chem\">Fe^3+(aq)</span>、<span class=\"chem\">SCN-(aq)</span> 和 <span class=\"chem\">[Fe(SCN)]^2+(aq)</span>。一位學生在恆溫下加入幾滴濃的硝酸鐵(III)溶液。會觀察到甚麼？原因是甚麼？</p>",
      options: [
        // EN: The colour becomes deeper red, because the position of equilibrium shifts right and <i>K</i> increases.
        "顏色變成較深的紅色，因為平衡位置向右移，而且 <i>K</i> 增大。",
        // EN: The colour becomes deeper red, because the position of equilibrium shifts right and <i>K</i> is unchanged.
        "顏色變成較深的紅色，因為平衡位置向右移，而且 <i>K</i> 不變。",
        // EN: The colour fades, because the position of equilibrium shifts left to use up the added iron(III) ions.
        "顏色變淡，因為平衡位置向左移，以用去加入的鐵(III)離子。",
        // EN: The colour is unchanged, because iron(III) ions are not coloured.
        "顏色不變，因為鐵(III)離子沒有顏色。",
      ],
      hints: [
        // EN: Added reactant: which direction uses it up?
        "加入了反應物：哪一個方向會把它用去？",
        // EN: Does K change when the temperature has not changed?
        "溫度沒有改變，K 會改變嗎？",
      ],
      // EN: <p>Adding Fe<sup>3+</sup> increases the concentration of a reactant. The system partly opposes the change by using some of it up: the position shifts to the right, more [Fe(SCN)]<sup>2+</sup> forms and the colour deepens. The temperature is constant, so <i>K</i> is unchanged.</p>
      solution: "<p>加入 Fe<sup>3+</sup> 會增加一種反應物的濃度。系統會部分對抗這個改變，用去其中一些：平衡位置向右移，形成更多 [Fe(SCN)]<sup>2+</sup>，顏色變深。溫度不變，所以 <i>K</i> 不變。</p>",
      misconception: {
        // EN (option A): The shift is correct, but <i>K</i> only changes with temperature. Adding a reactant changes the concentrations, and they settle at a new equilibrium with the same <i>K</i>.
        "0": "平衡移動的方向是對的，但 <i>K</i> 只會隨溫度改變。加入反應物改變的是濃度，它們會在新的平衡穩定下來，而 <i>K</i> 不變。",
        // EN (option C): The system opposes the change. Adding a reactant is opposed by using some of it up, which is the forward reaction, so the position shifts right.
        "2": "系統會對抗改變。加入反應物，系統對抗的方法是用去其中一些，也就是正向反應，所以平衡位置向右移。",
        // EN (option D): Iron(III) ions are a reactant. Adding more of a reactant shifts the position, and the complex it forms is red.
        "3": "鐵(III)離子是反應物。加入更多反應物會令平衡位置移動，而它形成的絡合物是紅色的。",
      },
    },

    // ── lab-equilibrium-q002 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q002": {
      // EN: <p>Silver nitrate solution is added to the red equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>. A white precipitate forms and the red colour fades. Which is the best explanation?</p>
      stem: "<p>向 <span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> 的紅色平衡混合物中加入硝酸銀溶液。生成白色沉澱物，紅色變淡。哪一項是最佳的解釋？</p>",
      options: [
        // EN: Silver ions are a catalyst, so the reverse reaction becomes faster than the forward reaction.
        "銀離子是催化劑，所以逆向反應變得比正向反應快。",
        // EN: Silver ions dilute the mixture, and dilution alone makes the colour fade.
        "銀離子稀釋了混合物，單是稀釋就令顏色變淡。",
        // EN: Silver ions react with the red complex and destroy it.
        "銀離子與紅色絡合物反應並把它破壞。",
        // EN: Silver ions remove thiocyanate ions as a precipitate, so the position of equilibrium shifts to the left.
        "銀離子把硫氰酸根離子以沉澱物的形式移去，所以平衡位置向左移。",
      ],
      hints: [
        // EN: Which ion in the equilibrium forms an insoluble salt with silver?
        "平衡中的哪一種離子會與銀形成不溶性的鹽？",
      ],
      // EN: <p>Ag<sup>+</sup>(aq) + SCN<sup>−</sup>(aq) → AgSCN(s). Removing SCN<sup>−</sup> lowers a reactant concentration, so the position shifts to the left (the direction that makes more SCN<sup>−</sup>). [Fe(SCN)]<sup>2+</sup> dissociates and the red colour fades.</p>
      solution: "<p>Ag<sup>+</sup>(aq) + SCN<sup>−</sup>(aq) → AgSCN(s)。移去 SCN<sup>−</sup> 降低了一種反應物的濃度，所以平衡位置向左移（向製造更多 SCN<sup>−</sup> 的方向）。[Fe(SCN)]<sup>2+</sup> 解離，紅色變淡。</p>",
      misconception: {
        // EN (option A): A catalyst speeds up the forward and reverse reactions equally and does not change the position of equilibrium. Also, silver is not a catalyst here: it is consumed in the precipitate.
        "0": "催化劑令正向和逆向反應同樣地加快，不會改變平衡位置。此外，這裏的銀不是催化劑：它在沉澱物中被消耗掉。",
        // EN (option B): A few drops barely dilute the mixture. The fading is a chemical effect of removing an ion, not just dilution.
        "1": "幾滴液體幾乎不會稀釋混合物。顏色變淡是移去一種離子的化學效應，不只是稀釋。",
        // EN (option C): The silver ions react with free SCN<sup>−</sup>, not with the complex. The complex then dissociates to replace the SCN<sup>−</sup> that was removed.
        "2": "銀離子與游離的 SCN<sup>−</sup> 反應，而不是與絡合物反應。絡合物隨後解離，以補回被移去的 SCN<sup>−</sup>。",
      },
    },

    // ── lab-equilibrium-q003 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q003": {
      // EN: <p>A test tube containing the red equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> is placed in a hot water bath. The colour fades. What can be deduced?</p>
      stem: "<p>把盛有 <span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> 紅色平衡混合物的試管放進熱水浴中。顏色變淡。可以推斷出甚麼？</p>",
      options: [
        // EN: The forward reaction is exothermic and <i>K</i> decreases.
        "正向反應是放熱的，而且 <i>K</i> 減小。",
        // EN: The forward reaction is exothermic and <i>K</i> increases.
        "正向反應是放熱的，而且 <i>K</i> 增大。",
        // EN: The forward reaction is endothermic and <i>K</i> decreases.
        "正向反應是吸熱的，而且 <i>K</i> 減小。",
        // EN: The forward reaction is endothermic and <i>K</i> is unchanged.
        "正向反應是吸熱的，而且 <i>K</i> 不變。",
      ],
      hints: [
        // EN: Raising the temperature favours the endothermic direction. Which direction did the position shift?
        "升高溫度有利於吸熱方向。平衡位置向哪一個方向移動？",
      ],
      // EN: <p>The colour fades, so the position shifts left, towards the reactants. Raising the temperature favours the endothermic direction, so the reverse reaction is endothermic and the forward reaction is exothermic. Less product at equilibrium means <i>K</i> has decreased.</p>
      solution: "<p>顏色變淡，所以平衡位置向左移，即向反應物移動。升高溫度有利於吸熱方向，所以逆向反應是吸熱的，正向反應是放熱的。平衡時生成物減少，表示 <i>K</i> 已減小。</p>",
      misconception: {
        // EN (option B): If <i>K</i> increased, more complex would form and the red would deepen. The colour faded, so <i>K</i> decreased.
        "1": "如果 <i>K</i> 增大，就會形成更多絡合物，紅色會變深。顏色變淡了，所以 <i>K</i> 減小。",
        // EN (option C): Heating favours the endothermic direction. The reverse reaction is favoured here, so the reverse reaction is the endothermic one, and the forward reaction is exothermic.
        "2": "加熱有利於吸熱方向。這裏逆向反應佔優，所以逆向反應是吸熱的，正向反應是放熱的。",
        // EN (option D): The temperature has changed, and temperature is the one change that alters <i>K</i>.
        "3": "溫度已經改變，而溫度正是會改變 <i>K</i> 的唯一改變。",
      },
    },

    // ── lab-equilibrium-q004 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q004": {
      // EN: <p>A pink solution of cobalt(II) chloride in chloride ions turns blue when warmed and returns to pink when cooled in ice.</p><p class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)&nbsp;&nbsp;&nbsp;pink → blue</p><p>Which statement is correct?</p>
      stem: "<p>氯化鈷(II)在氯離子中的粉紅色溶液，加熱時變成藍色，放在冰中冷卻時又變回粉紅色。</p><p class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)&nbsp;&nbsp;&nbsp;pink → blue</p><p>哪一項陳述正確？</p>",
      options: [
        // EN: The forward reaction is exothermic and <i>K</i> is larger at the higher temperature.
        "正向反應是放熱的，而且在較高溫度下 <i>K</i> 較大。",
        // EN: The forward reaction is exothermic and <i>K</i> is smaller at the higher temperature.
        "正向反應是放熱的，而且在較高溫度下 <i>K</i> 較小。",
        // EN: The forward reaction is endothermic and <i>K</i> is larger at the higher temperature.
        "正向反應是吸熱的，而且在較高溫度下 <i>K</i> 較大。",
        // EN: The forward reaction is endothermic and <i>K</i> is the same at both temperatures.
        "正向反應是吸熱的，而且在兩個溫度下 <i>K</i> 相同。",
      ],
      hints: [
        // EN: Warming gives more of the blue product. Which kind of reaction does heat favour?
        "加熱得到更多藍色的生成物。熱有利於哪一種反應？",
      ],
      // EN: <p>Warming gives more [CoCl<sub>4</sub>]<sup>2−</sup>: the forward reaction is favoured by a higher temperature, so it is endothermic. More product at equilibrium at the higher temperature means <i>K</i> is larger there. No reagent was added, so the change of concentrations must come from a change of <i>K</i>.</p>
      solution: "<p>加熱得到更多 [CoCl<sub>4</sub>]<sup>2−</sup>：較高的溫度有利於正向反應，所以它是吸熱的。較高溫度下平衡時的生成物較多，表示該溫度下 <i>K</i> 較大。沒有加入任何試劑，所以濃度的變化必定來自 <i>K</i> 的改變。</p>",
      misconception: {
        // EN (option A): Warming shifts the position towards the endothermic direction. If the forward reaction were exothermic, warming would favour the reactants and the solution would turn pinker.
        "0": "加熱會令平衡位置向吸熱方向移動。如果正向反應是放熱的，加熱就會有利於反應物，溶液會變得更粉紅。",
        // EN (option B): Warming made more blue complex, so the forward reaction is favoured by heat, which means it is endothermic.
        "1": "加熱產生了更多藍色的絡合物，所以正向反應受熱有利，也就是說它是吸熱的。",
        // EN (option D): The concentrations changed with temperature while nothing was added: that is only possible if <i>K</i> has changed.
        "3": "沒有加入任何東西，濃度卻隨溫度改變：這只有在 <i>K</i> 改變了的情況下才可能發生。",
      },
    },

    // ── lab-equilibrium-q005 · short · exam · SL · Reactivity 2.3.4 · 2 marks
    "lab-equilibrium-q005": {
      // EN: <p>Concentrated hydrochloric acid is added to a violet solution of cobalt(II) chloride, and the solution turns blue.</p><p class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</p><p>Explain the colour change, and state what happens to the value of <i>K</i>.</p>
      stem: "<p>向氯化鈷(II)的紫色溶液中加入濃鹽酸，溶液變成藍色。</p><p class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</p><p>解釋 (explain) 顏色的變化，並說明 <i>K</i> 的值會有甚麼變化。</p>",
      hints: [
        // EN: Which species in the equilibrium does hydrochloric acid supply?
        "鹽酸為平衡提供了哪一種物種？",
      ],
      // EN: <p>Adding the acid increases the concentration of chloride ions, so the position of equilibrium shifts to the right to use up some of the added chloride (more blue [CoCl<sub>4</sub>]<sup>2−</sup> forms). <i>K</i> is unchanged, because it depends only on temperature.</p>
      answer: "<p>加入酸增加了氯離子的濃度，所以平衡位置向右移，以用去一部分加入的氯離子（形成更多藍色的 [CoCl<sub>4</sub>]<sup>2−</sup>）。<i>K</i> 不變，因為它只取決於溫度。</p>",
      markscheme: [
        // EN: Chloride ion concentration increases, so the position of equilibrium shifts to the right (forward) and more of the blue [CoCl<sub>4</sub>]<sup>2−</sup> forms.
        "氯離子濃度增加，所以平衡位置向右（正向）移，形成更多藍色的 [CoCl<sub>4</sub>]<sup>2−</sup>。",
        // EN: <i>K</i> is unchanged because the temperature is constant (only temperature changes <i>K</i>).
        "<i>K</i> 不變，因為溫度不變（只有溫度才會改變 <i>K</i>）。",
      ],
    },

    // ── lab-equilibrium-q006 · mcq · foundation · SL · Tool 1 · 1 mark
    "lab-equilibrium-q006": {
      // EN: <p>In an experiment, 1 cm<sup>3</sup> of concentrated hydrochloric acid is added to a cobalt(II) chloride solution. Which precaution is the most appropriate?</p>
      stem: "<p>在一個實驗中，向氯化鈷(II)溶液加入 1 cm<sup>3</sup> 濃鹽酸。哪一項預防措施最恰當？</p>",
      options: [
        // EN: Work on an open bench and wear a lab coat only.
        "在開放的實驗桌上工作，只穿實驗袍。",
        // EN: Work in a fume cupboard and wear eye protection and gloves.
        "在煙櫥內工作，並佩戴護目鏡和手套。",
        // EN: Warm the acid first so that it mixes more quickly.
        "先把酸加熱，使它混合得更快。",
        // EN: Pour any leftover acid and cobalt solution down the sink with a lot of water.
        "把剩下的酸和鈷溶液連同大量水倒進水槽。",
      ],
      hints: [
        // EN: What are the hazards of concentrated hydrochloric acid, and of cobalt(II) chloride?
        "濃鹽酸和氯化鈷(II)各有甚麼危害？",
      ],
      // EN: <p>Concentrated HCl is corrosive and gives off irritating fumes, so it is used in a fume cupboard with eye protection and gloves. Cobalt solutions are toxic, so the waste is collected, not poured away.</p>
      solution: "<p>濃 HCl 具腐蝕性，並會釋出刺激性煙霧，所以要在煙櫥內使用，並佩戴護目鏡和手套。鈷溶液有毒，所以廢液要收集起來，不可倒掉。</p>",
      misconception: {
        // EN (option A): Concentrated hydrochloric acid is corrosive and its fumes irritate the lungs. Eye protection is needed too, and a fume cupboard.
        "0": "濃鹽酸具腐蝕性，其煙霧會刺激肺部。還需要護目鏡和煙櫥。",
        // EN (option C): Warming concentrated acid increases the fumes and makes the hazard worse.
        "2": "加熱濃酸會增加煙霧，令危害更嚴重。",
        // EN (option D): Cobalt compounds are toxic and harmful to the environment; they go in a labelled waste container.
        "3": "鈷化合物有毒，對環境有害；它們要放進貼上標籤的廢液容器。",
      },
    },

    // ── lab-equilibrium-q007 · multi · exam · SL · Tool 1 · 1 mark
    "lab-equilibrium-q007": {
      // EN: <p>A student investigates the effect of temperature on a cobalt(II) chloride equilibrium mixture by placing identical tubes in water baths at different temperatures and recording the colour. Which are <strong>controlled</strong> variables? Select all that apply.</p>
      stem: "<p>一位學生探究溫度對氯化鈷(II)平衡混合物的影響，方法是把相同的試管放進不同溫度的水浴中，並記錄顏色。哪些是<strong>控制</strong>變量？選出所有適用的答案。</p>",
      options: [
        // EN: The volume of the cobalt solution in each tube.
        "每支試管中鈷溶液的體積。",
        // EN: The temperature of the water bath.
        "水浴的溫度。",
        // EN: The time each tube is left in its bath.
        "每支試管在水浴中放置的時間。",
        // EN: The colour of the solution.
        "溶液的顏色。",
      ],
      hints: [
        // EN: A controlled variable is kept the same in every tube. Which quantity is changed on purpose, and which is observed?
        "控制變量是在每支試管中都保持相同的量。哪一個量是刻意改變的，哪一個是觀察的？",
      ],
      // EN: <p>The temperature is the independent variable and the colour is the dependent variable. The volume of solution and the time in the bath are kept the same, so they are controlled.</p>
      solution: "<p>溫度是自變量，顏色是應變量。溶液的體積和在水浴中的時間保持不變，所以它們是控制變量。</p>",
      misconception: {
        // EN (option B): The temperature is the variable the student changes on purpose: it is the independent variable.
        "1": "溫度是學生刻意改變的變量：它是自變量。",
        // EN (option D): The colour is what is observed in response: it is the dependent variable.
        "3": "顏色是作為回應而觀察到的：它是應變量。",
      },
    },

    // ── lab-equilibrium-q008 · numeric · exam · SL · Reactivity 2.3.3 · 1 mark
    "lab-equilibrium-q008": {
      // EN: <p>At a certain temperature, <i>K</i> = 0.050 for <span class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</span> (water omitted from the expression). Calculate <i>K</i> for the reverse reaction at the same temperature.</p>
      stem: "<p>在某一溫度下，<span class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</span> 的 <i>K</i> = 0.050（表達式中不包括水）。計算在相同溫度下逆向反應的 <i>K</i>。</p>",
      hints: [
        // EN: The expression for the reverse reaction is the reciprocal of the forward one.
        "逆向反應的表達式是正向表達式的倒數。",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = 1 ÷ <i>K</i> = 1 ÷ 0.050 = 20</div><p>A forward <i>K</i> below 1 means reactants are favoured; the reverse reaction has <i>K</i> above 1 and is favoured.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = 1 ÷ <i>K</i> = 1 ÷ 0.050 = 20</div><p>正向的 <i>K</i> 小於 1，表示反應物佔優；逆向反應的 <i>K</i> 大於 1，所以逆向反應佔優。</p>",
    },

    // ── lab-equilibrium-q009 · numeric · exam · AHL · Reactivity 2.3.5 · 1 mark
    "lab-equilibrium-q009": {
      // EN: <p>For <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>, a mixture has [Fe<sup>3+</sup>] = 3.0 × 10<sup>−3</sup> mol dm<sup>−3</sup>, [SCN<sup>−</sup>] = 2.0 × 10<sup>−4</sup> mol dm<sup>−3</sup> and [[Fe(SCN)]<sup>2+</sup>] = 1.2 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Calculate the reaction quotient, <i>Q</i>.</p>
      stem: "<p>對於 <span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>，某混合物的 [Fe<sup>3+</sup>] = 3.0 × 10<sup>−3</sup> mol dm<sup>−3</sup>，[SCN<sup>−</sup>] = 2.0 × 10<sup>−4</sup> mol dm<sup>−3</sup>，[[Fe(SCN)]<sup>2+</sup>] = 1.2 × 10<sup>−4</sup> mol dm<sup>−3</sup>。計算反應商 <i>Q</i>。</p>",
      hints: [
        // EN: <i>Q</i> has the same expression as <i>K</i>, using the concentrations now.
        "<i>Q</i> 與 <i>K</i> 的表達式相同，但用的是現時的濃度。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = [[Fe(SCN)]<sup>2+</sup>] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])</div><div class="worked__math">= 1.2 × 10<sup>−4</sup> ÷ (3.0 × 10<sup>−3</sup> × 2.0 × 10<sup>−4</sup>) = 200</div><p>With <i>K</i> = 1.4 × 10<sup>2</sup>, <i>Q</i> &gt; <i>K</i>: the net reaction goes to the left.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = [[Fe(SCN)]<sup>2+</sup>] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])</div><div class=\"worked__math\">= 1.2 × 10<sup>−4</sup> ÷ (3.0 × 10<sup>−3</sup> × 2.0 × 10<sup>−4</sup>) = 200</div><p><i>K</i> = 1.4 × 10<sup>2</sup>，所以 <i>Q</i> &gt; <i>K</i>：淨反應向左進行。</p>",
    },

    // ── lab-equilibrium-q010 · mcq · challenge · AHL · Reactivity 2.3.5 · 1 mark
    "lab-equilibrium-q010": {
      // EN: <p>An equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> is diluted by adding an equal volume of water at constant temperature. Which statement about the mixture immediately after dilution is correct?</p>
      stem: "<p>在恆溫下，加入等體積的水稀釋 <span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> 的平衡混合物。關於稀釋後一刻的混合物，哪一項陳述正確？</p>",
      options: [
        // EN: <i>Q</i> = <i>K</i> ÷ 2, so the net reaction goes to the right.
        "<i>Q</i> = <i>K</i> ÷ 2，所以淨反應向右進行。",
        // EN: <i>Q</i> = <i>K</i>, because the temperature has not changed.
        "<i>Q</i> = <i>K</i>，因為溫度沒有改變。",
        // EN: <i>Q</i> = 2<i>K</i>, so the net reaction goes to the left.
        "<i>Q</i> = 2<i>K</i>，所以淨反應向左進行。",
        // EN: <i>Q</i> = 4<i>K</i>, so the net reaction goes to the left.
        "<i>Q</i> = 4<i>K</i>，所以淨反應向左進行。",
      ],
      hints: [
        // EN: Halve each of the three concentrations in the expression for <i>Q</i>. How does the ratio change?
        "把 <i>Q</i> 表達式中的三個濃度各減半。比值會怎樣改變？",
      ],
      // EN: <div class="worked__math"><i>Q</i> = (<i>c</i> ÷ 2) ÷ [(<i>a</i> ÷ 2)(<i>b</i> ÷ 2)] = 2 × <i>c</i> ÷ (<i>a</i><i>b</i>) = 2<i>K</i></div><p><i>Q</i> &gt; <i>K</i>, so the net reaction goes to the left: more of the side with more dissolved particles (two against one). This agrees with Le Châtelier’s principle.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = (<i>c</i> ÷ 2) ÷ [(<i>a</i> ÷ 2)(<i>b</i> ÷ 2)] = 2 × <i>c</i> ÷ (<i>a</i><i>b</i>) = 2<i>K</i></div><p><i>Q</i> &gt; <i>K</i>，所以淨反應向左進行：溶解粒子較多的一邊（兩個對一個）增多。這與勒沙特列原理相符。</p>",
      misconception: {
        // EN (option A): Halving each concentration halves the numerator but divides the denominator by four. Work out the ratio carefully.
        "0": "每個濃度減半，分子減半，但分母變成原來的四分之一。要小心計算比值。",
        // EN (option B): <i>K</i> is unchanged, but <i>Q</i> uses concentrations at that moment, and they have all changed.
        "1": "<i>K</i> 不變，但 <i>Q</i> 用的是該一刻的濃度，而它們全都改變了。",
        // EN (option D): The numerator is halved and the denominator is quartered, so <i>Q</i> doubles, not quadruples.
        "3": "分子減半而分母變成四分之一，所以 <i>Q</i> 是變成兩倍，而不是四倍。",
      },
    },

    // ── lab-equilibrium-q011 · numeric · challenge · AHL · Reactivity 2.3.6 · 2 marks
    "lab-equilibrium-q011": {
      // EN: <p>A mixture is made with [Fe<sup>3+</sup>]<sub>0</sub> = 6.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> and [SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Its absorbance in a colorimeter is 0.395. A calibration graph for [Fe(SCN)]<sup>2+</sup> is a straight line through the origin with gradient 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>. Calculate <i>K</i><sub>c</sub> for <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>.</p>
      stem: "<p>配製一個混合物，[Fe<sup>3+</sup>]<sub>0</sub> = 6.00 × 10<sup>−3</sup> mol dm<sup>−3</sup>，[SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>。它在比色計中的吸光度為 0.395。[Fe(SCN)]<sup>2+</sup> 的校準圖是一條通過原點的直線，斜率為 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>。計算 <span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> 的 <i>K</i><sub>c</sub>。</p>",
      hints: [
        // EN: Find [[Fe(SCN)]<sup>2+</sup>] at equilibrium from absorbance ÷ gradient.
        "由吸光度 ÷ 斜率求出平衡時的 [[Fe(SCN)]<sup>2+</sup>]。",
        // EN: Subtract that from both starting concentrations (ICE table), then use <i>K</i><sub>c</sub> = [complex] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>]).
        "從兩個起始濃度中減去它（ICE 表），然後用 <i>K</i><sub>c</sub> = [絡合物] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])。",
      ],
      // EN: <div class="worked__math"><i>x</i> = 0.395 ÷ 4.53 × 10<sup>3</sup> = 8.72 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><div class="worked__math">[Fe<sup>3+</sup>]<sub>eq</sub> = 6.00 × 10<sup>−3</sup> − 8.72 × 10<sup>−5</sup> = 5.91 × 10<sup>−3</sup></div><div class="worked__math">[SCN<sup>−</sup>]<sub>eq</sub> = 2.00 × 10<sup>−4</sup> − 8.72 × 10<sup>−5</sup> = 1.13 × 10<sup>−4</sup></div><div class="worked__math"><i>K</i><sub>c</sub> = 8.72 × 10<sup>−5</sup> ÷ (5.91 × 10<sup>−3</sup> × 1.13 × 10<sup>−4</sup>) = 131 (about 1.3 × 10<sup>2</sup>)</div>
      solution: "<div class=\"worked__math\"><i>x</i> = 0.395 ÷ 4.53 × 10<sup>3</sup> = 8.72 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><div class=\"worked__math\">[Fe<sup>3+</sup>]<sub>eq</sub> = 6.00 × 10<sup>−3</sup> − 8.72 × 10<sup>−5</sup> = 5.91 × 10<sup>−3</sup></div><div class=\"worked__math\">[SCN<sup>−</sup>]<sub>eq</sub> = 2.00 × 10<sup>−4</sup> − 8.72 × 10<sup>−5</sup> = 1.13 × 10<sup>−4</sup></div><div class=\"worked__math\"><i>K</i><sub>c</sub> = 8.72 × 10<sup>−5</sup> ÷ (5.91 × 10<sup>−3</sup> × 1.13 × 10<sup>−4</sup>) = 131（約 1.3 × 10<sup>2</sup>）</div>",
    },

    // ── lab-equilibrium-q012 · mcq · exam · AHL · Reactivity 2.3.6 · 1 mark
    "lab-equilibrium-q012": {
      // EN: <p>To calibrate a colorimeter for [Fe(SCN)]<sup>2+</sup>, standards are made with a large excess of Fe<sup>3+</sup> and different small amounts of SCN<sup>−</sup>. Why is the large excess of Fe<sup>3+</sup> used?</p>
      stem: "<p>為了校準比色計以量度 [Fe(SCN)]<sup>2+</sup>，所配製的標準溶液含有大大過量的 Fe<sup>3+</sup> 和不同的少量 SCN<sup>−</sup>。為甚麼要使用大大過量的 Fe<sup>3+</sup>？</p>",
      options: [
        // EN: Almost all the SCN<sup>−</sup> is converted to the complex, so [[Fe(SCN)]<sup>2+</sup>] is very nearly equal to the starting [SCN<sup>−</sup>].
        "幾乎所有 SCN<sup>−</sup> 都轉化成絡合物，所以 [[Fe(SCN)]<sup>2+</sup>] 非常接近起始的 [SCN<sup>−</sup>]。",
        // EN: It increases the value of <i>K</i>, so that the complex is more stable.
        "它會增大 <i>K</i> 的值，使絡合物更穩定。",
        // EN: It acts as a catalyst, so the standards reach equilibrium sooner.
        "它起催化劑的作用，使標準溶液更快達到平衡。",
        // EN: It makes the solution colourless, so the colorimeter reads zero for the blank.
        "它使溶液變得無色，所以比色計對空白溶液的讀數為零。",
      ],
      hints: [
        // EN: What does a large excess of one reactant do to the position of equilibrium?
        "大大過量的一種反應物會對平衡位置有甚麼影響？",
      ],
      // EN: <p>With a large excess of Fe<sup>3+</sup> the position is pushed so far to the right that nearly all the SCN<sup>−</sup> is converted. The concentration of the complex in each standard is then almost exactly the starting concentration of SCN<sup>−</sup>, which is known from the volumes used. This gives the calibration line.</p>
      solution: "<p>Fe<sup>3+</sup> 大大過量時，平衡位置被推向右方，幾乎所有 SCN<sup>−</sup> 都轉化了。於是每個標準溶液中絡合物的濃度，就差不多等於 SCN<sup>−</sup> 的起始濃度，而起始濃度可以由所用的體積得知。這就得出校準線。</p>",
      misconception: {
        // EN (option B): <i>K</i> depends only on temperature. Adding more reactant shifts the position, not <i>K</i>.
        "1": "<i>K</i> 只取決於溫度。加入更多反應物改變的是平衡位置，而不是 <i>K</i>。",
        // EN (option C): Fe<sup>3+</sup> is a reactant, not a catalyst, and a catalyst would not change the position of equilibrium.
        "2": "Fe<sup>3+</sup> 是反應物，不是催化劑；而且催化劑不會改變平衡位置。",
        // EN (option D): The blank is a separate solution with no SCN<sup>−</sup>. Fe<sup>3+</sup> is pale yellow and absorbs a little light, which is why the blank must contain it.
        "3": "空白溶液是另一份不含 SCN<sup>−</sup> 的溶液。Fe<sup>3+</sup> 是淡黃色，會吸收少量光，這就是空白溶液必須含有它的原因。",
      },
    },

    // ── lab-equilibrium-q013 · short · challenge · AHL · Reactivity 2.3.6 · 2 marks
    "lab-equilibrium-q013": {
      // EN: <p>A student zeroes the colorimeter with distilled water instead of a blank containing Fe<sup>3+</sup> and nitric acid. Fe<sup>3+</sup> absorbs a little light at the wavelength used. State the effect of this error on the calibration line and on the values of <i>K</i><sub>c</sub>, and suggest an improvement.</p>
      stem: "<p>一位學生用蒸餾水，而不是含有 Fe<sup>3+</sup> 和硝酸的空白溶液，把比色計調零。Fe<sup>3+</sup> 在所用的波長下會吸收少量光。說明 (state) 這個誤差對校準線和 <i>K</i><sub>c</sub> 值的影響，並提出 (suggest) 一項改善方法。</p>",
      hints: [
        // EN: Does repeating the measurement remove this error? Is it random or systematic?
        "重複量度能消除這個誤差嗎？它是隨機誤差還是系統誤差？",
      ],
      // EN: <p>Every absorbance reading is too high (the calibration line has a positive intercept, and the amount of the shift differs between tubes with different [Fe<sup>3+</sup>]). The concentrations of the complex found from the line are therefore wrong, so the values of <i>K</i><sub>c</sub> are systematically wrong. Zero the colorimeter with a blank that has the same Fe<sup>3+</sup> and acid but no thiocyanate.</p>
      answer: "<p>每個吸光度讀數都偏高（校準線有正的截距，而且在 [Fe<sup>3+</sup>] 不同的試管之間，偏移的幅度也不同）。因此由直線求出的絡合物濃度是錯誤的，所以 <i>K</i><sub>c</sub> 的值有系統性的錯誤。用含有相同 Fe<sup>3+</sup> 和酸、但不含硫氰酸根的空白溶液把比色計調零。</p>",
      markscheme: [
        // EN: Systematic error: all the absorbances are raised (positive intercept), by an amount that depends on [Fe<sup>3+</sup>], so [Fe(SCN)<sup>2+</sup>] and <i>K</i><sub>c</sub> are wrong (the direction depends on how the line is used).
        "系統誤差：所有吸光度都被抬高（正截距），抬高的幅度取決於 [Fe<sup>3+</sup>]，所以 [Fe(SCN)<sup>2+</sup>] 和 <i>K</i><sub>c</sub> 都是錯的（偏差的方向取決於怎樣使用這條直線）。",
        // EN: Use a blank containing the same Fe<sup>3+</sup> and acid concentration but no SCN<sup>−</sup> to zero the colorimeter. Accept: subtract the absorbance of Fe<sup>3+</sup> alone.
        "用含有相同濃度的 Fe<sup>3+</sup> 和酸、但不含 SCN<sup>−</sup> 的空白溶液把比色計調零。接受：減去只有 Fe<sup>3+</sup> 時的吸光度。",
      ],
    },

    // ── lab-equilibrium-q014 · numeric · exam · AHL · Reactivity 2.3.6 · 1 mark
    "lab-equilibrium-q014": {
      // EN: <p>A student finds the mean <i>K</i><sub>c</sub> of the iron(III) thiocyanate equilibrium to be 1.52 × 10<sup>2</sup>. The textbook value is 1.40 × 10<sup>2</sup>. Calculate the percentage error.</p>
      stem: "<p>一位學生求得硫氰酸鐵(III)平衡的平均 <i>K</i><sub>c</sub> 為 1.52 × 10<sup>2</sup>。課本的數值為 1.40 × 10<sup>2</sup>。計算 (calculate) 百分誤差。</p>",
      hints: [
        // EN: Percentage error = |experimental − literature| ÷ literature × 100.
        "百分誤差 = |實驗值 − 文獻值| ÷ 文獻值 × 100。",
      ],
      // EN: <div class="worked__math">% error = (152 − 140) ÷ 140 × 100 = 8.6 %</div><p>If the percentage uncertainty of the method is larger than this (about 7 % in the worked example in the lab), the difference is within the uncertainty; if it is smaller, a systematic error is likely.</p>
      solution: "<div class=\"worked__math\">百分誤差 = (152 − 140) ÷ 140 × 100 = 8.6 %</div><p>如果方法的百分不確定度比這個數值大（實驗中的示範例題約為 7 %），這個差異就在不確定度範圍之內；如果較小，就很可能存在系統誤差。</p>",
    },

  }
});
