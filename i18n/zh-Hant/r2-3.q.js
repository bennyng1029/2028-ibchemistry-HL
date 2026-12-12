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
      stem: "<p>對於在封閉系統中處於動態平衡的可逆反應，以下哪項陳述正確？</p>",
      options: [
        // EN: The concentrations of the reactants and the products are equal.
        "反應物和生成物的濃度相等。",
        // EN: The forward and backward reactions have both stopped.
        "正反應和逆反應都已停止。",
        // EN: The rate of the forward reaction is greater than the rate of the backward reaction.
        "正反應的速率大於逆反應的速率。",
        // EN: The rate of the forward reaction equals the rate of the backward reaction.
        "正反應的速率等於逆反應的速率。",
      ],
      hints: [
        // EN: “Dynamic” tells you that something is still happening.
        "「動態」告訴你仍有事情在發生。",
        // EN: Ask what has to be true for the concentrations to stop changing while both reactions continue.
        "想想：要使濃度停止改變而兩個反應仍然繼續，必須符合甚麼條件？",
      ],
      // EN: <p>At dynamic equilibrium both reactions continue at the same rate. Every product particle that forms is balanced by one that turns back, so the concentrations stay constant. They are usually not equal.</p>
      solution: "<p>在動態平衡中，兩個反應以相同速率繼續進行。每生成一個生成物粒子，就有一個粒子變回去，所以濃度保持不變。濃度通常並不相等。</p>",
      misconception: {
        // EN (option A): At equilibrium the concentrations are <em>constant</em>, not equal. A mixture can be 95 % products and still be at equilibrium.
        "0": "平衡時濃度是<em>不變</em>，不是相等。混合物可以有 95 % 是生成物，仍然處於平衡。",
        // EN (option B): Both reactions continue. That is what “dynamic” means. They go at the same rate, so there is no overall change.
        "1": "兩個反應都繼續進行，這正是「動態」的意思。它們速率相同，所以整體沒有變化。",
        // EN (option C): If the forward rate were greater, products would keep building up and the concentrations would still be changing.
        "2": "如果正反應速率較大，生成物會不斷積聚，濃度仍會不斷改變。",
      },
    },

    // ── r2-3-q002 · multi · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q002": {
      // EN: <p>Which are characteristics of a system at dynamic equilibrium? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些是處於動態平衡的系統的特徵？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: It is a closed system: no matter enters or leaves.
        "它是封閉系統：物質不能進出。",
        // EN: Macroscopic properties such as colour and pressure are constant.
        "顏色和壓強等宏觀性質保持不變。",
        // EN: The amount of product is equal to the amount of reactant.
        "生成物的量等於反應物的量。",
        // EN: Reactant particles are still turning into product particles.
        "反應物粒子仍在變成生成物粒子。",
        // EN: No more collisions take place between reactant particles.
        "反應物粒子之間不再發生碰撞。",
      ],
      hints: [
        // EN: There are three correct statements.
        "有三項陳述是正確的。",
        // EN: Think about what you can measure (colour, pressure) and what is happening to the particles.
        "想想你可以量度甚麼（顏色、壓強），以及粒子正在發生甚麼事。",
      ],
      // EN: <p>Correct: closed system; constant macroscopic properties (colour, pressure, concentration); both reactions continue at equal rates. The amounts of reactants and products are constant but not equal, and collisions never stop.</p>
      solution: "<p>正確的是：封閉系統；宏觀性質（顏色、壓強、濃度）保持不變；兩個反應以相同速率繼續進行。反應物和生成物的量保持不變但並不相等，而碰撞從不停止。</p>",
      misconception: {
        // EN (option C): The amounts are constant, but almost never equal. Their ratio depends on the value of K.
        "2": "這些量保持不變，但幾乎從不相等。它們的比值取決於 K 的值。",
        // EN (option E): Particles keep colliding and reacting in both directions. The two rates are simply equal.
        "4": "粒子繼續碰撞，並向兩個方向反應。只是兩個速率相等。",
      },
    },

    // ── r2-3-q003 · mcq · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q003": {
      // EN: <p>Some water is sealed in a flask and kept at 30 °C. After a while the pressure of water vapour in the flask stops changing. Which statement explains this?</p>
      stem: "<p>把一些水密封在燒瓶中，保持在 30 °C。過了一段時間，燒瓶中水蒸氣的壓強不再改變。以下哪項陳述可以解釋這現象？</p>",
      options: [
        // EN: Evaporation has stopped because the air in the flask is saturated.
        "蒸發已停止，因為燒瓶中的空氣已飽和。",
        // EN: All the liquid water has evaporated.
        "所有液態水都已蒸發。",
        // EN: The rate of evaporation equals the rate of condensation.
        "蒸發的速率等於凝結的速率。",
        // EN: The rate of condensation is greater than the rate of evaporation.
        "凝結的速率大於蒸發的速率。",
      ],
      hints: [
        // EN: This is a physical equilibrium: <span class="chem">H2O(l) <=> H2O(g)</span>.
        "這是物理平衡：<span class=\"chem\">H2O(l) <=> H2O(g)</span>。",
        // EN: What two processes are happening at the surface of the liquid?
        "在液體表面正在發生哪兩個過程？",
      ],
      // EN: <p>In the sealed flask, <span class="chem">H2O(l) <=> H2O(g)</span> reaches dynamic equilibrium. Molecules still evaporate and condense, but at equal rates, so the amount of vapour, and so its pressure, stays constant.</p>
      solution: "<p>在密封的燒瓶中，<span class=\"chem\">H2O(l) <=> H2O(g)</span> 達到動態平衡。分子仍在蒸發和凝結，但速率相等，所以蒸氣的量以至它的壓強保持不變。</p>",
      misconception: {
        // EN (option A): Molecules at the surface keep escaping. Evaporation never stops while there is liquid present.
        "0": "表面的分子不斷逸出。只要仍有液體，蒸發就不會停止。",
        // EN (option B): Liquid is still present: the vapour pressure is constant because a balance has been reached, not because the liquid has gone.
        "1": "液體仍然存在：蒸氣壓不變是因為達到了平衡，而不是因為液體沒有了。",
        // EN (option D): If condensation were faster, the amount of vapour would fall and the pressure would keep dropping.
        "3": "如果凝結較快，蒸氣的量會減少，壓強會不斷下降。",
      },
    },

    // ── r2-3-q004 · short · exam · SL · Reactivity 2.3.1 · 2 marks
    "r2-3-q004": {
      // EN: <p>A little liquid bromine is placed in a stoppered gas jar at constant temperature. The orange-brown colour of the vapour above the liquid becomes darker and then stops changing.</p><p>Describe <strong>two</strong> characteristics of the system once the colour stops changing. [2]</p>
      stem: "<p>在恆溫下，把少量液態溴放進有塞的集氣瓶中。液體上方蒸氣的橙褐色先變深，然後不再改變。</p><p>描述顏色不再改變後，該系統的<strong>兩個</strong>特徵。[2]</p>",
      hints: [
        // EN: “Describe” means say what is true of the system, not why the colour got darker.
        "「描述」是說出系統有甚麼特點，不是解釋顏色為何變深。",
        // EN: One point about rates, one about what stays the same.
        "一點關於速率，一點關於甚麼保持不變。",
      ],
      // EN: <p>M1: evaporation and condensation happen at equal rates.</p><p>M2: the amount of bromine vapour, and so the colour, stays constant even though both processes continue.</p><p data-i18n="both">Exam tip: write “rates are equal”, never “concentrations are equal”.</p>
      solution: "<p>M1：蒸發和凝結以相同速率進行。</p><p>M2：溴蒸氣的量以至顏色保持不變，即使兩個過程仍在繼續。</p><p data-i18n=\"both\">考試提示：要寫「速率相等」，絕不要寫「濃度相等」。</p>",
      // EN: <p>The system has reached dynamic equilibrium, <span class="chem">Br2(l) <=> Br2(g)</span>. The rate of evaporation equals the rate of condensation. The concentration of bromine vapour (the colour, the pressure) stays constant, although molecules are still moving between liquid and vapour.</p>
      answer: "<p>系統已達到動態平衡，<span class=\"chem\">Br2(l) <=> Br2(g)</span>。蒸發的速率等於凝結的速率。溴蒸氣的濃度（顏色、壓強）保持不變，雖然分子仍在液體和蒸氣之間移動。</p>",
      markscheme: [
        // EN: Rate of evaporation = rate of condensation (rates of the forward and backward processes are equal).
        "蒸發速率 = 凝結速率（正向和逆向過程的速率相等）。",
        // EN: Concentration / amount of vapour (or colour, or vapour pressure) remains constant; both processes continue (it is dynamic). Accept “closed system” as an alternative second point.
        "蒸氣的濃度／量（或顏色，或蒸氣壓）保持不變；兩個過程都繼續進行（是動態的）。接受「封閉系統」作為另一個第二點。",
      ],
    },

    // ── r2-3-q005 · mcq · exam · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q005": {
      // EN: <p>Hydrogen and iodine are sealed in a flask at 700 K and react: <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>. No HI is present at the start. Which describes the rates as the system approaches equilibrium?</p>
      stem: "<p>氫氣和碘在 700 K 下密封在燒瓶中並發生反應：<span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span>。開始時沒有 HI。以下哪項描述系統趨向平衡時的速率？</p>",
      options: [
        // EN: The forward rate increases and the backward rate decreases until they are equal.
        "正反應速率上升，逆反應速率下降，直至相等。",
        // EN: The forward rate decreases and the backward rate increases until they are equal.
        "正反應速率下降，逆反應速率上升，直至相等。",
        // EN: Both rates decrease until they reach zero.
        "兩個速率都下降，直至為零。",
        // EN: The forward rate stays constant while the backward rate rises to meet it.
        "正反應速率保持不變，逆反應速率上升至與它相等。",
      ],
      hints: [
        // EN: At the start, which reaction is fastest, and which has a rate of zero?
        "開始時，哪個反應最快？哪個的速率為零？",
        // EN: How do the concentrations of the reactants and of HI change with time?
        "反應物和 HI 的濃度隨時間怎樣改變？",
      ],
      // EN: <p>At the start there is no HI, so the backward rate is zero and the forward rate is at its highest. As H<sub>2</sub> and I<sub>2</sub> are used up, the forward rate falls. As HI builds up, the backward rate rises. When the two rates meet, equilibrium is reached.</p>
      solution: "<p>開始時沒有 HI，所以逆反應速率為零，正反應速率最高。隨着 H<sub>2</sub> 和 I<sub>2</sub> 被用掉，正反應速率下降。隨着 HI 積聚，逆反應速率上升。兩個速率相遇時，就達到平衡。</p>",
      misconception: {
        // EN (option A): The forward rate depends on the concentrations of H<sub>2</sub> and I<sub>2</sub>, which fall as they are used up. So the forward rate falls, it does not rise.
        "0": "正反應速率取決於 H<sub>2</sub> 和 I<sub>2</sub> 的濃度，而它們被用掉時會下降。所以正反應速率是下降，不是上升。",
        // EN (option C): The rates become equal, not zero. At equilibrium both reactions still go on.
        "2": "兩個速率會變得相等，而不是零。平衡時兩個反應仍在進行。",
        // EN (option D): As H<sub>2</sub> and I<sub>2</sub> are used up their concentrations fall, so the forward rate cannot stay constant.
        "3": "H<sub>2</sub> 和 I<sub>2</sub> 被用掉時，濃度下降，所以正反應速率不可能保持不變。",
      },
    },

    // ── r2-3-q006 · order · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q006": {
      // EN: <p>Colourless <span class="chem">N2O4</span> is sealed in a flask. It slowly forms brown <span class="chem">NO2</span>: <span class="chem">N2O4(g) <=> 2NO2(g)</span>. Put the stages in order, starting when the flask is sealed.</p>
      stem: "<p>把無色的 <span class=\"chem\">N2O4</span> 密封在燒瓶中。它慢慢生成褐色的 <span class=\"chem\">NO2</span>：<span class=\"chem\">N2O4(g) <=> 2NO2(g)</span>。由燒瓶密封時開始，把各階段按次序排列。</p>",
      options: [
        // EN: Only N<sub>2</sub>O<sub>4</sub> is present: the forward rate is highest and the backward rate is zero.
        "只有 N<sub>2</sub>O<sub>4</sub>：正反應速率最高，逆反應速率為零。",
        // EN: NO<sub>2</sub> forms and the colour darkens: the forward rate falls and the backward rate rises.
        "NO<sub>2</sub> 生成，顏色變深：正反應速率下降，逆反應速率上升。",
        // EN: The forward and backward rates become equal.
        "正反應和逆反應的速率變得相等。",
        // EN: The colour stays constant although both reactions continue.
        "顏色保持不變，雖然兩個反應仍在進行。",
      ],
      hints: [
        // EN: Start where there is no product at all.
        "由完全沒有生成物的時候開始。",
        // EN: The last stage is what you would observe once equilibrium has been reached.
        "最後一個階段是平衡達到後你會觀察到的現象。",
      ],
      // EN: <p>Only reactant at first, so only the forward reaction happens. As product forms, the forward rate falls and the backward rate rises. When the rates are equal the system is at equilibrium, and the colour stays constant even though both reactions are still going.</p>
      solution: "<p>起初只有反應物，所以只有正反應發生。隨着生成物生成，正反應速率下降，逆反應速率上升。速率相等時，系統處於平衡，而顏色保持不變，雖然兩個反應仍在進行。</p>",
    },

    // ── r2-3-q007 · short · challenge · SL · Reactivity 2.3.1 · 2 marks
    "r2-3-q007": {
      // EN: <p>A mixture of <span class="chem">H2</span>, <span class="chem">I2</span> and <span class="chem">HI</span> is at equilibrium in a sealed flask. A small amount of iodine made of a radioactive isotope is added, and the flask is kept at the same temperature. After some time the radioactivity is found in the <span class="chem">HI</span> molecules as well as in the <span class="chem">I2</span>.</p><p>Explain how this shows that the equilibrium is dynamic. [2]</p>
      stem: "<p>在密封燒瓶中，<span class=\"chem\">H2</span>、<span class=\"chem\">I2</span> 和 <span class=\"chem\">HI</span> 的混合物處於平衡。加入少量由放射性同位素組成的碘，並使燒瓶保持相同溫度。過了一段時間，發現放射性不但出現在 <span class=\"chem\">I2</span> 中，也出現在 <span class=\"chem\">HI</span> 分子中。</p><p>解釋這怎樣顯示該平衡是動態的。[2]</p>",
      hints: [
        // EN: If the reactions had stopped, where would the radioactive atoms stay?
        "如果反應已經停止，放射性原子會留在哪裏？",
        // EN: The concentrations did not change. What does that tell you about the two rates?
        "濃度沒有改變。這告訴你兩個速率有甚麼關係？",
      ],
      // EN: <p>If the reactions had stopped, the radioactive atoms would stay in the I<sub>2</sub> molecules they were added as. Finding them in HI shows that I<sub>2</sub> is still turning into HI (and HI back into I<sub>2</sub>). Because the total concentrations stay constant, the two opposite reactions must have equal rates: the equilibrium is dynamic.</p>
      solution: "<p>如果反應已經停止，放射性原子會留在它們被加入時所在的 I<sub>2</sub> 分子中。在 HI 中找到它們，顯示 I<sub>2</sub> 仍在變成 HI（HI 也在變回 I<sub>2</sub>）。由於總濃度保持不變，兩個相反的反應速率必定相等：這個平衡是動態的。</p>",
      // EN: <p>The radioactive iodine atoms can only end up in HI if the forward reaction is still happening, turning I<sub>2</sub> into HI. Over time the labelled atoms spread among I<sub>2</sub> and HI because both the forward and the backward reactions continue. Yet the overall concentrations stay the same, so the two reactions must be going at equal rates.</p>
      answer: "<p>只有在正反應仍在進行、把 I<sub>2</sub> 變成 HI 時，放射性碘原子才會出現在 HI 中。隨着時間過去，被標記的原子分佈在 I<sub>2</sub> 和 HI 中，因為正反應和逆反應都繼續進行。但整體濃度保持不變，所以兩個反應的速率必定相等。</p>",
      markscheme: [
        // EN: Labelled iodine appearing in HI shows that the forward reaction (I<sub>2</sub> → HI) is still happening at equilibrium / the reactions have not stopped.
        "帶標記的碘出現在 HI 中，顯示平衡時正反應（I<sub>2</sub> → HI）仍在進行／反應沒有停止。",
        // EN: Labelled atoms are exchanged in both directions while the overall concentrations stay constant, so the forward and backward rates are equal.
        "帶標記的原子向兩個方向交換，而整體濃度保持不變，所以正反應和逆反應的速率相等。",
      ],
    },

    // ── r2-3-q008 · mcq · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q008": {
      // EN: <p>What is the equilibrium constant expression for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>?</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> 的平衡常數表達式是甚麼？</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span><span>[NH<sub>3</sub>]<sup>2</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span><span>[NH<sub>3</sub>]<sup>2</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>2[NH<sub>3</sub>]</span><span>[N<sub>2</sub>] × 3[H<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>2[NH<sub>3</sub>]</span><span>[N<sub>2</sub>] × 3[H<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>] + [H<sub>2</sub>]<sup>3</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>] + [H<sub>2</sub>]<sup>3</sup></span></span>",
      ],
      hints: [
        // EN: Products over reactants.
        "生成物在上，反應物在下。",
        // EN: Each coefficient in the equation becomes a power.
        "方程式中的每個系數成為指數。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span></div><p>Products on top, reactants underneath, terms multiplied, and each coefficient becomes the power of its concentration.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span></div><p>生成物在上，反應物在下，各項相乘，每個系數成為其濃度的指數。</p>",
      misconception: {
        // EN (option A): This is upside down. Products go on top and reactants underneath.
        "0": "這是上下顛倒了。生成物在上，反應物在下。",
        // EN (option B): The coefficients become <em>powers</em>, not multipliers.
        "1": "系數成為<em>指數</em>，不是乘數。",
        // EN (option D): The concentration terms are multiplied together, not added.
        "3": "濃度項是相乘，不是相加。",
      },
    },

    // ── r2-3-q009 · mcq · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q009": {
      // EN: <p>What is the equilibrium constant expression for <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>?</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> 的平衡常數表達式是甚麼？</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]</span><span>[SO<sub>2</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]</span><span>[SO<sub>2</sub>][O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span><span>[SO<sub>3</sub>]<sup>2</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span><span>[SO<sub>3</sub>]<sup>2</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[2SO<sub>3</sub>]</span><span>[2SO<sub>2</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[2SO<sub>3</sub>]</span><span>[2SO<sub>2</sub>][O<sub>2</sub>]</span></span>",
      ],
      hints: [
        // EN: Which species is the product?
        "哪一種物質是生成物？",
        // EN: Where do the 2s go?
        "兩個 2 應該放在哪裏？",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span></div>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span></div>",
      misconception: {
        // EN (option A): The coefficients are missing. The 2s in the equation must appear as powers.
        "0": "缺少了系數。方程式中的 2 必須以指數出現。",
        // EN (option C): This is the expression for the reverse reaction. For the equation as written, SO<sub>3</sub> is the product and goes on top.
        "2": "這是逆反應的表達式。按方程式的原樣，SO<sub>3</sub> 是生成物，要放在上面。",
        // EN (option D): A coefficient is not written inside the bracket. It becomes a power outside it.
        "3": "系數不寫在括號內，而是成為括號外的指數。",
      },
    },

    // ── r2-3-q010 · mcq · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q010": {
      // EN: <p>Ammonia reacts with oxygen at high temperature: <span class="chem">4NH3(g) + 5O2(g) <=> 4NO(g) + 6H2O(g)</span>. What is the equilibrium constant expression?</p>
      stem: "<p>氨在高溫下與氧反應：<span class=\"chem\">4NH3(g) + 5O2(g) <=> 4NO(g) + 6H2O(g)</span>。平衡常數表達式是甚麼？</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[NO]<sup>4</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NO][H<sub>2</sub>O]</span><span>[NH<sub>3</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO][H<sub>2</sub>O]</span><span>[NH<sub>3</sub>][O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>4[NO] + 6[H<sub>2</sub>O]</span><span>4[NH<sub>3</sub>] + 5[O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>4[NO] + 6[H<sub>2</sub>O]</span><span>4[NH<sub>3</sub>] + 5[O<sub>2</sub>]</span></span>",
      ],
      hints: [
        // EN: Check the state symbol of water.
        "留意水的狀態符號。",
        // EN: Every gaseous species in a gas-phase equilibrium appears in K.
        "氣相平衡中的每種氣態物質都要寫進 K。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span></div><p>All four species are gases, so this is a homogeneous equilibrium and every one of them appears, each raised to the power of its coefficient.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span></div><p>四種物質都是氣體，所以這是同相平衡，每一種都要寫出，各取其系數為指數。</p>",
      misconception: {
        // EN (option A): Water is a gas here, at the same temperature as everything else, so it is part of this homogeneous mixture and must appear in K.
        "0": "這裏的水是氣體，與其他物質的溫度相同，所以它是這個同相混合物的一部分，必須寫進 K。",
        // EN (option C): The coefficients have been left out. They must become powers.
        "2": "漏掉了系數。它們必須成為指數。",
        // EN (option D): Concentrations are multiplied and coefficients are powers. Nothing is added in a K expression.
        "3": "濃度相乘，系數是指數。K 表達式中沒有任何相加。",
      },
    },

    // ── r2-3-q011 · mcq · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q011": {
      // EN: <p>The equilibrium constant expression for a gas-phase reaction is</p><div class="worked__math"><i>K</i> = <span class="frac"><span>[NO<sub>2</sub>]<sup>2</sup></span><span>[NO]<sup>2</sup>[O<sub>2</sub>]</span></span></div><p>Which equation does it describe?</p>
      stem: "<p>某氣相反應的平衡常數表達式是</p><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NO<sub>2</sub>]<sup>2</sup></span><span>[NO]<sup>2</sup>[O<sub>2</sub>]</span></span></div><p>它描述哪一條方程式？</p>",
      options: [
        // EN: <span class="chem">2NO2(g) <=> 2NO(g) + O2(g)</span>
        "<span class=\"chem\">2NO2(g) <=> 2NO(g) + O2(g)</span>",
        // EN: <span class="chem">NO(g) + O2(g) <=> NO2(g)</span>
        "<span class=\"chem\">NO(g) + O2(g) <=> NO2(g)</span>",
        // EN: <span class="chem">2NO(g) + O2(g) <=> 2NO2(g)</span>
        "<span class=\"chem\">2NO(g) + O2(g) <=> 2NO2(g)</span>",
        // EN: <span class="chem">2NO(g) + O2(g) <=> NO2(g)</span>
        "<span class=\"chem\">2NO(g) + O2(g) <=> NO2(g)</span>",
      ],
      hints: [
        // EN: Species on top are products, species underneath are reactants.
        "在上面的物質是生成物，在下面的物質是反應物。",
        // EN: Each power is a coefficient.
        "每個指數就是一個系數。",
      ],
      // EN: <p>NO<sub>2</sub> is on top, so it is the product, with coefficient 2. NO (power 2) and O<sub>2</sub> (power 1) are underneath, so they are the reactants: <span class="chem">2NO(g) + O2(g) <=> 2NO2(g)</span>. The equation is balanced, as it must be.</p>
      solution: "<p>NO<sub>2</sub> 在上面，所以它是生成物，系數是 2。NO（指數 2）和 O<sub>2</sub>（指數 1）在下面，所以它們是反應物：<span class=\"chem\">2NO(g) + O2(g) <=> 2NO2(g)</span>。這條方程式是配平的，也必須如此。</p>",
      misconception: {
        // EN (option A): This is the reverse reaction. Its K would have NO<sub>2</sub> on the bottom.
        "0": "這是逆反應。它的 K 會把 NO<sub>2</sub> 放在下面。",
        // EN (option B): The powers tell you the coefficients: NO and NO<sub>2</sub> both have a power of 2. This equation is not balanced either.
        "1": "指數告訴你系數：NO 和 NO<sub>2</sub> 的指數都是 2。這條方程式也沒有配平。",
        // EN (option D): NO<sub>2</sub> has a power of 2 in the expression, so its coefficient is 2. This equation is not balanced.
        "3": "NO<sub>2</sub> 在表達式中的指數是 2，所以它的系數是 2。這條方程式沒有配平。",
      },
    },

    // ── r2-3-q012 · short · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q012": {
      // EN: <p>Ethanoic acid and ethanol are mixed and react to form ethyl ethanoate and water. All four substances are in the same liquid phase.</p><div class="worked__math"><span class="chem">CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)</span></div><p>Deduce the equilibrium constant expression. [1]</p>
      stem: "<p>把乙酸和乙醇混合，它們反應生成乙酸乙酯和水。四種物質都在同一個液相中。</p><div class=\"worked__math\"><span class=\"chem\">CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)</span></div><p>推斷平衡常數表達式。[1]</p>",
      hints: [
        // EN: All coefficients are 1, so there are no powers to write.
        "所有系數都是 1，所以不用寫指數。",
        // EN: Water is a product here, made in the reaction. It is not the solvent.
        "這裏水是生成物，由反應生成。它不是溶劑。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div><p>This is a homogeneous equilibrium: everything is in one liquid phase. Water is formed in the reaction, so it appears in K like any other product.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div><p>這是同相平衡：所有物質都在同一個液相中。水由反應生成，所以和其他生成物一樣要寫進 K。</p>",
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div>
      answer: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div>",
      markscheme: [
        // EN: Correct expression with both products on top and both reactants underneath, including [H<sub>2</sub>O].
        "正確的表達式：兩種生成物在上，兩種反應物在下，包括 [H<sub>2</sub>O]。",
      ],
    },

    // ── r2-3-q013 · multi · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q013": {
      // EN: <p>Which statements about the equilibrium constant, <i>K</i>, for a homogeneous reaction are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>關於同相反應的平衡常數 <i>K</i>，以下哪些陳述正確？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: It is calculated from the concentrations at equilibrium.
        "它由平衡時的濃度計算。",
        // EN: Its value changes if the initial concentrations of the reactants are changed.
        "如果改變反應物的初始濃度，它的值會改變。",
        // EN: The coefficients in the balanced equation appear as powers.
        "配平方程式中的系數以指數形式出現。",
        // EN: Its value depends on the temperature.
        "它的值取決於溫度。",
        // EN: Its value increases when a catalyst is added.
        "加入催化劑時，它的值會增大。",
      ],
      hints: [
        // EN: Only one thing changes the value of K.
        "只有一樣東西會改變 K 的值。",
        // EN: K is built from the equation and from equilibrium concentrations.
        "K 由方程式和平衡濃度構成。",
      ],
      // EN: <p>K uses equilibrium concentrations, with coefficients as powers, and depends only on temperature. Starting concentrations and catalysts do not change it.</p>
      solution: "<p>K 用平衡濃度，以系數作指數，並且只取決於溫度。起始濃度和催化劑都不會改變它。</p>",
      misconception: {
        // EN (option B): Different starting mixtures reach different equilibrium concentrations, but they always give the same value of K at that temperature.
        "1": "不同的起始混合物會達到不同的平衡濃度，但在該溫度下，它們總是得出相同的 K 值。",
        // EN (option E): A catalyst speeds up the forward and backward reactions equally. It does not change K or the equilibrium mixture.
        "4": "催化劑使正反應和逆反應同樣加快。它不會改變 K 或平衡混合物。",
      },
    },

    // ── r2-3-q014 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q014": {
      // EN: <p>At 298 K, an equilibrium has <i>K</i> = 2 × 10<sup>−9</sup>. What does this tell you about the equilibrium mixture?</p>
      stem: "<p>在 298 K 時，某平衡的 <i>K</i> = 2 × 10<sup>−9</sup>。這告訴你平衡混合物的甚麼資訊？</p>",
      options: [
        // EN: It contains mostly reactants.
        "它大部分是反應物。",
        // EN: It contains mostly products.
        "它大部分是生成物。",
        // EN: It contains equal amounts of reactants and products.
        "它含有等量的反應物和生成物。",
        // EN: The reaction reaches equilibrium very slowly.
        "反應非常慢才達到平衡。",
      ],
      hints: [
        // EN: K = [products] ÷ [reactants], roughly. Is the top bigger or smaller than the bottom?
        "K 大致是 [生成物] ÷ [反應物]。分子比分母大還是小？",
      ],
      // EN: <p>K ≪ 1, so the products term is far smaller than the reactants term. The equilibrium lies well to the left: the mixture is mostly reactants and the reaction hardly happens.</p>
      solution: "<p>K ≪ 1，所以生成物項遠小於反應物項。平衡位置遠遠偏左：混合物大部分是反應物，反應幾乎不發生。</p>",
      misconception: {
        // EN (option B): Products are on top of the K expression. A very small K means the top is tiny compared with the bottom: very little product.
        "1": "生成物在 K 表達式的上面。K 非常小，表示分子比分母小得多：生成物極少。",
        // EN (option C): Similar amounts of both would give K close to 1, not 2 × 10<sup>−9</sup>.
        "2": "兩者的量相近，會使 K 接近 1，而不是 2 × 10<sup>−9</sup>。",
        // EN (option D): K tells you how far a reaction goes, not how fast. A tiny K says nothing about the rate.
        "3": "K 說明反應進行到多遠，而不是多快。K 很小並不說明速率。",
      },
    },

    // ── r2-3-q015 · numeric · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q015": {
      // EN: <p>For <span class="chem">A(g) + B(g) <=> C(g)</span>, <i>K</i> = 25 at a certain temperature. Calculate <i>K</i> for <span class="chem">C(g) <=> A(g) + B(g)</span> at the same temperature.</p>
      stem: "<p>對於 <span class=\"chem\">A(g) + B(g) <=> C(g)</span>，在某溫度下 <i>K</i> = 25。計算在同一溫度下 <span class=\"chem\">C(g) <=> A(g) + B(g)</span> 的 <i>K</i>。</p>",
      hints: [
        // EN: Write both expressions. How is one related to the other?
        "寫出兩個表達式。其中一個與另一個有甚麼關係？",
        // EN: Reversing the equation turns the expression upside down: <i>K</i>′ = 1 / <i>K</i>.
        "把方程式反轉，表達式就上下顛倒：<i>K</i>′ = 1 / <i>K</i>。",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span><i>K</i></span></span> = <span class="frac"><span>1</span><span>25</span></span> = <strong>0.040</strong></div><p>The products of one reaction are the reactants of the other, so the expression is inverted.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span><i>K</i></span></span> = <span class=\"frac\"><span>1</span><span>25</span></span> = <strong>0.040</strong></div><p>其中一個反應的生成物是另一個反應的反應物，所以表達式被倒轉。</p>",
    },

    // ── r2-3-q016 · numeric · exam · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q016": {
      // EN: <p>At 500 K the equilibrium constant for <span class="chem">2NOBr(g) <=> 2NO(g) + Br2(g)</span> is 4.0 × 10<sup>−3</sup>. Calculate the equilibrium constant for <span class="chem">2NO(g) + Br2(g) <=> 2NOBr(g)</span> at 500 K.</p>
      stem: "<p>在 500 K 時，<span class=\"chem\">2NOBr(g) <=> 2NO(g) + Br2(g)</span> 的平衡常數是 4.0 × 10<sup>−3</sup>。計算在 500 K 時 <span class=\"chem\">2NO(g) + Br2(g) <=> 2NOBr(g)</span> 的平衡常數。</p>",
      hints: [
        // EN: Is the second equation the reverse of the first, with the same coefficients?
        "第二條方程式是不是第一條的逆反應，而且系數相同？",
        // EN: <i>K</i>′ = 1 / <i>K</i>.
        "<i>K</i>′ = 1 / <i>K</i>。",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>4.0 × 10<sup>−3</sup></span></span> = <strong>250</strong></div><p>The coefficients are the same, so only the inversion applies. A small K for one direction means a large K for the other.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>4.0 × 10<sup>−3</sup></span></span> = <strong>250</strong></div><p>系數相同，所以只需要倒轉。一個方向的 K 小，另一個方向的 K 就大。</p>",
    },

    // ── r2-3-q017 · mcq · exam · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q017": {
      // EN: <p>At a certain temperature, <i>K</i> = 0.020 for <span class="chem">2HI(g) <=> H2(g) + I2(g)</span>. What is <i>K</i> for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> at the same temperature?</p>
      stem: "<p>在某溫度下，<span class=\"chem\">2HI(g) <=> H2(g) + I2(g)</span> 的 <i>K</i> = 0.020。在同一溫度下，<span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> 的 <i>K</i> 是多少？</p>",
      options: [
        // EN: −0.020
        "−0.020",
        // EN: 0.020
        "0.020",
        // EN: 50
        "50",
        // EN: 0.010
        "0.010",
      ],
      hints: [
        // EN: Write the K expression for each reaction.
        "寫出每個反應的 K 表達式。",
        // EN: One expression is the other turned upside down.
        "其中一個表達式是另一個的上下顛倒。",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>0.020</span></span> = <strong>50</strong></div>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>0.020</span></span> = <strong>50</strong></div>",
      misconception: {
        // EN (option A): K is a ratio of concentrations, so it is always positive. Reversing a reaction inverts K; it does not change its sign.
        "0": "K 是濃度的比值，所以永遠是正數。把反應反轉會使 K 倒轉，而不是改變它的正負號。",
        // EN (option B): The two equations are different. Reversing the reaction swaps top and bottom of the expression, so K changes.
        "1": "這兩條方程式不同。把反應反轉會使表達式的分子和分母對調，所以 K 會改變。",
        // EN (option D): You halved K. Reversing an equation gives the reciprocal, 1 ÷ K.
        "3": "你把 K 減半了。把方程式反轉得出的是倒數，即 1 ÷ K。",
      },
    },

    // ── r2-3-q018 · numeric · challenge · SL · Reactivity 2.3.3 · 2 marks
    "r2-3-q018": {
      // EN: <p>At a certain temperature <i>K</i> = 0.50 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>K</i> for <span class="chem">NH3(g) <=> ½N2(g) + 3/2H2(g)</span> at the same temperature.</p>
      stem: "<p>在某溫度下，<span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> 的 <i>K</i> = 0.50。</p><p>計算在同一溫度下 <span class=\"chem\">NH3(g) <=> ½N2(g) + 3/2H2(g)</span> 的 <i>K</i>。</p>",
      hints: [
        // EN: Two changes have been made to the equation: it has been reversed and halved.
        "方程式作了兩項改變：反轉和減半。",
        // EN: Reversing gives 1/<i>K</i>. Halving the coefficients halves every power, which is a square root.
        "反轉得出 1/<i>K</i>。系數減半，每個指數也減半，即開平方。",
      ],
      // EN: <p>Write the new expression and compare it with the original:</p><div class="worked__math"><i>K</i>′ = <span class="frac"><span>[N<sub>2</sub>]<sup>1/2</sup>[H<sub>2</sub>]<sup>3/2</sup></span><span>[NH<sub>3</sub>]</span></span> = <span class="frac"><span>1</span><span><i>K</i><sup>1/2</sup></span></span></div><div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>√0.50</span></span> = <strong>1.4</strong></div><p>The guide asks you to handle reversed equations. Scaling an equation is the same idea applied to the powers, and is a good check that you understand where the powers come from.</p>
      solution: "<p>寫出新的表達式，並與原來的比較：</p><div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>[N<sub>2</sub>]<sup>1/2</sup>[H<sub>2</sub>]<sup>3/2</sup></span><span>[NH<sub>3</sub>]</span></span> = <span class=\"frac\"><span>1</span><span><i>K</i><sup>1/2</sup></span></span></div><div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>√0.50</span></span> = <strong>1.4</strong></div><p>課程指引要求你處理反轉的方程式。放大或縮小方程式是同一個概念應用在指數上，也可以檢驗你是否明白指數從何而來。</p>",
    },

    // ── r2-3-q019 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q019": {
      // EN: <p>For which value of <i>K</i> would the equilibrium mixture contain significant amounts of both reactants and products?</p>
      stem: "<p><i>K</i> 的值是以下哪一個時，平衡混合物會含有可觀量的反應物和生成物？</p>",
      options: [
        // EN: 5 × 10<sup>−12</sup>
        "5 × 10<sup>−12</sup>",
        // EN: 3 × 10<sup>15</sup>
        "3 × 10<sup>15</sup>",
        // EN: 1 × 10<sup>−6</sup>
        "1 × 10<sup>−6</sup>",
        // EN: 0.8
        "0.8",
      ],
      hints: [
        // EN: Products ÷ reactants ≈ 1 when there is a similar amount of each.
        "當兩者的量相近時，生成物 ÷ 反應物 ≈ 1。",
      ],
      // EN: <p>A value of K near 1 means the top and the bottom of the expression are of similar size, so there are significant amounts of both. Very small K: mostly reactants. Very large K: mostly products.</p>
      solution: "<p>K 接近 1，表示表達式的分子和分母大小相近，所以兩者都有可觀的量。K 非常小：大部分是反應物。K 非常大：大部分是生成物。</p>",
      misconception: {
        // EN (option A): This K is extremely small. The mixture is almost all reactants.
        "0": "這個 K 極小。混合物幾乎全是反應物。",
        // EN (option B): This K is extremely large. The reaction goes almost to completion and very little reactant is left.
        "1": "這個 K 極大。反應幾乎進行到完全，剩下的反應物很少。",
        // EN (option C): K ≪ 1 here. The mixture is mostly reactants.
        "2": "這裏 K ≪ 1。混合物大部分是反應物。",
      },
    },

    // ── r2-3-q033 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q033": {
      // EN: <p>A gaseous equilibrium mixture is in a sealed container. Which change alters the value of <i>K</i>?</p>
      stem: "<p>密封容器中有一個氣態的平衡混合物。哪一項改變會改變 <i>K</i> 的值？</p>",
      options: [
        // EN: Adding more of one of the reactants
        "加入更多其中一種反應物",
        // EN: Increasing the pressure by reducing the volume
        "縮小體積以增加壓強",
        // EN: Changing the temperature
        "改變溫度",
        // EN: Adding a catalyst
        "加入催化劑",
      ],
      hints: [
        // EN: K is a constant only at a fixed …?
        "K 只在固定的……下才是常數？",
      ],
      // EN: <p>K depends only on temperature. Changes in concentration or pressure move the position of equilibrium until the mixture fits the same K again. A catalyst changes neither.</p>
      solution: "<p>K 只取決於溫度。濃度或壓強的改變會使平衡位置移動，直至混合物再次符合同一個 K。催化劑兩者都不改變。</p>",
      misconception: {
        // EN (option A): Adding a reactant shifts the position of equilibrium, but the new mixture has the same value of K.
        "0": "加入反應物會使平衡位置移動，但新混合物的 K 值相同。",
        // EN (option B): Pressure can change the equilibrium composition, but not K.
        "1": "壓強可以改變平衡的組成，但不會改變 K。",
        // EN (option D): A catalyst changes neither the position of equilibrium nor K. It only makes equilibrium arrive sooner.
        "3": "催化劑既不改變平衡位置，也不改變 K。它只使平衡較早到達。",
      },
    },

    // ── r2-3-q020 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q020": {
      // EN: <p>The equilibrium constant for a reaction is 1.6 × 10<sup>3</sup> at 300 K and 2.5 at 500 K. What can be deduced?</p>
      stem: "<p>某反應的平衡常數在 300 K 時是 1.6 × 10<sup>3</sup>，在 500 K 時是 2.5。可以推斷出甚麼？</p>",
      options: [
        // EN: The forward reaction is endothermic.
        "正反應是吸熱的。",
        // EN: The forward reaction is faster at 300 K than at 500 K.
        "正反應在 300 K 時比在 500 K 時快。",
        // EN: Nothing can be deduced about ΔH, because K depends only on concentrations.
        "不能推斷 ΔH，因為 K 只取決於濃度。",
        // EN: The forward reaction is exothermic.
        "正反應是放熱的。",
      ],
      hints: [
        // EN: Heating favours the endothermic direction.
        "加熱有利於吸熱方向。",
        // EN: K falls as T rises. Which direction is being favoured by heating?
        "K 隨 T 上升而下降。加熱有利於哪個方向？",
      ],
      // EN: <p>K falls when the temperature rises, so heating favours the backward reaction. Heating favours the endothermic direction, so the backward reaction is endothermic and the forward reaction is <strong>exothermic</strong>.</p>
      solution: "<p>溫度上升時 K 下降，所以加熱有利於逆反應。加熱有利於吸熱方向，所以逆反應是吸熱的，正反應是<strong>放熱</strong>的。</p>",
      misconception: {
        // EN (option A): If the forward reaction were endothermic, heating would favour it and K would get bigger. Here K gets smaller as T rises.
        "0": "如果正反應是吸熱的，加熱會有利於它，K 會變大。這裏 K 隨 T 上升而變小。",
        // EN (option B): K says how far a reaction goes, not how fast. Rates almost always increase with temperature.
        "1": "K 說明反應進行到多遠，而不是多快。速率幾乎總是隨溫度上升而增加。",
        // EN (option C): K does change with temperature, and the direction of that change tells you the sign of ΔH.
        "2": "K 確實隨溫度改變，而改變的方向告訴你 ΔH 的正負。",
      },
    },

    // ── r2-3-q021 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q021": {
      // EN: <p><span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span></p><p>What happens to the position of equilibrium when the pressure is increased at constant temperature?</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span></p><p>在溫度不變下增加壓強，平衡位置會有甚麼變化？</p>",
      options: [
        // EN: It shifts to the left, because the forward reaction is exothermic.
        "向左移，因為正反應是放熱的。",
        // EN: It does not change, because only temperature affects an equilibrium.
        "不變，因為只有溫度會影響平衡。",
        // EN: It shifts to the left, because there are more gas molecules on the left.
        "向左移，因為左邊的氣體分子較多。",
        // EN: It shifts to the right, because there are fewer gas molecules on the right.
        "向右移，因為右邊的氣體分子較少。",
      ],
      hints: [
        // EN: Count the moles of gas on each side.
        "數一數兩邊的氣體摩爾數。",
        // EN: The system responds by reducing the pressure. Which direction makes fewer gas molecules?
        "系統的反應是降低壓強。哪個方向會使氣體分子變少？",
      ],
      // EN: <p>4 mol of gas on the left, 2 mol on the right. Increasing the pressure favours the side with fewer gas molecules, so the position shifts to the right and more ammonia forms. K does not change.</p>
      solution: "<p>左邊有 4 mol 氣體，右邊有 2 mol。增加壓強有利於氣體分子較少的一邊，所以平衡位置向右移，生成更多氨。K 不變。</p>",
      misconception: {
        // EN (option A): The sign of ΔH tells you about a temperature change, not a pressure change.
        "0": "ΔH 的正負說明的是溫度的改變，不是壓強的改變。",
        // EN (option B): Only temperature changes <em>K</em>. Pressure can still change the position of equilibrium when the numbers of gas molecules differ.
        "1": "只有溫度會改變 <em>K</em>。當兩邊的氣體分子數目不同時，壓強仍然可以改變平衡位置。",
        // EN (option C): Higher pressure favours the side with <em>fewer</em> gas molecules, because moving that way reduces the pressure.
        "2": "高壓有利於氣體分子<em>較少</em>的一邊，因為向那個方向移動會降低壓強。",
      },
    },

    // ── r2-3-q022 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q022": {
      // EN: <p>What is the effect of adding a catalyst to a reversible reaction?</p>
      stem: "<p>在可逆反應中加入催化劑有甚麼效果？</p>",
      options: [
        // EN: The position of equilibrium shifts to the right and the yield increases.
        "平衡位置向右移，產率增加。",
        // EN: Equilibrium is reached more quickly, with the same composition.
        "較快達到平衡，組成相同。",
        // EN: The value of K increases.
        "K 的值增大。",
        // EN: Only the rate of the forward reaction increases.
        "只有正反應速率增加。",
      ],
      hints: [
        // EN: A catalyst lowers the activation energy for both directions by the same amount.
        "催化劑使兩個方向的活化能降低相同的幅度。",
      ],
      // EN: <p>A catalyst speeds up the forward and backward reactions equally. Equilibrium is reached sooner, but the equilibrium composition and K are unchanged.</p>
      solution: "<p>催化劑使正反應和逆反應同樣加快。平衡較早達到，但平衡組成和 K 都不變。</p>",
      misconception: {
        // EN (option A): A catalyst does not change how much product there is at equilibrium. It only gets you there sooner.
        "0": "催化劑不會改變平衡時生成物的量。它只使你較早到達平衡。",
        // EN (option C): Only temperature changes K.
        "2": "只有溫度會改變 K。",
        // EN (option D): The catalyst provides an alternative pathway for both directions, so both rates increase by the same factor.
        "3": "催化劑為兩個方向提供另一途徑，所以兩個速率增加的倍數相同。",
      },
    },

    // ── r2-3-q023 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q023": {
      // EN: <p><span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> &nbsp; Δ<i>H</i> &lt; 0</p><p>The volume of the container is halved at constant temperature. What happens?</p>
      stem: "<p><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> &nbsp; Δ<i>H</i> &lt; 0</p><p>在溫度不變下，容器的體積減半。會有甚麼變化？</p>",
      options: [
        // EN: The position shifts to the right; K is unchanged.
        "平衡位置向右移；K 不變。",
        // EN: The position does not change; K increases.
        "平衡位置不變；K 增大。",
        // EN: The position does not change; K is unchanged.
        "平衡位置不變；K 不變。",
        // EN: The position shifts to the left; K decreases.
        "平衡位置向左移；K 減小。",
      ],
      hints: [
        // EN: Count the gas moles on each side.
        "數一數兩邊的氣體摩爾數。",
        // EN: Does a change of volume alter K?
        "體積改變會改變 K 嗎？",
      ],
      // EN: <p>2 mol of gas on the left, 2 mol on the right. Changing the pressure cannot be opposed by shifting either way, so the position does not change. Every concentration doubles, but their ratio, K, stays the same.</p>
      solution: "<p>左邊有 2 mol 氣體，右邊也有 2 mol。壓強的改變不能靠向任何一邊移動來對抗，所以平衡位置不變。每個濃度都加倍，但它們的比值 K 保持不變。</p>",
      misconception: {
        // EN (option A): There are 2 mol of gas on each side, so neither direction lowers the pressure. There is nothing for the system to oppose.
        "0": "兩邊都有 2 mol 氣體，所以任何一個方向都不會降低壓強。系統沒有東西可以對抗。",
        // EN (option B): Only a change of temperature changes K. Halving the volume does not.
        "1": "只有溫度改變才會改變 K。體積減半不會。",
        // EN (option D): The negative ΔH matters only for a temperature change. Here the temperature is constant.
        "3": "ΔH 為負只在溫度改變時才有關係。這裏溫度保持不變。",
      },
    },

    // ── r2-3-q024 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q024": {
      // EN: <p><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class="unit">kJ mol-1</span></p><p>What is the effect of raising the temperature?</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class=\"unit\">kJ mol-1</span></p><p>升高溫度有甚麼效果？</p>",
      options: [
        // EN: Position shifts to the right; K increases.
        "平衡位置向右移；K 增大。",
        // EN: Position shifts to the left; K increases.
        "平衡位置向左移；K 增大。",
        // EN: Position shifts to the left; K decreases.
        "平衡位置向左移；K 減小。",
        // EN: Position does not change; K decreases.
        "平衡位置不變；K 減小。",
      ],
      hints: [
        // EN: Which direction is endothermic?
        "哪個方向是吸熱的？",
        // EN: If the position moves towards reactants, what happens to K?
        "如果平衡位置移向反應物，K 會怎樣？",
      ],
      // EN: <p>The forward reaction is exothermic, so the backward reaction is endothermic. Raising the temperature favours the endothermic direction, absorbing some of the added heat. The position shifts left, there is less SO<sub>3</sub>, and K decreases.</p>
      solution: "<p>正反應是放熱的，所以逆反應是吸熱的。升高溫度有利於吸熱方向，吸收部分加入的熱。平衡位置向左移，SO<sub>3</sub> 減少，K 減小。</p>",
      misconception: {
        // EN (option A): Heating favours the endothermic direction. With ΔH negative, that is the backward reaction.
        "0": "加熱有利於吸熱方向。ΔH 為負，吸熱的是逆反應。",
        // EN (option B): Heating an exothermic reaction shifts the position to the left, so there is less product and K gets smaller, not larger.
        "1": "加熱放熱反應會使平衡位置向左移，所以生成物減少，K 變小，不是變大。",
        // EN (option D): A temperature change always moves the position of equilibrium; that is why K changes.
        "3": "溫度改變一定會使平衡位置移動；這正是 K 改變的原因。",
      },
    },

    // ── r2-3-q025 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q025": {
      // EN: <p><span class="chem">N2O4(g) <=> 2NO2(g)</span> &nbsp; Δ<i>H</i> = +57 <span class="unit">kJ mol-1</span></p><p>N<sub>2</sub>O<sub>4</sub> is colourless and NO<sub>2</sub> is brown. A sealed syringe of the equilibrium mixture is put into ice-cold water. What is observed, and what happens to K?</p>
      stem: "<p><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span> &nbsp; Δ<i>H</i> = +57 <span class=\"unit\">kJ mol-1</span></p><p>N<sub>2</sub>O<sub>4</sub> 是無色，NO<sub>2</sub> 是褐色。把一支裝有平衡混合物的密封針筒放進冰水中。會觀察到甚麼現象？K 又會怎樣？</p>",
      options: [
        // EN: The mixture becomes paler; K decreases.
        "混合物變淡；K 減小。",
        // EN: The mixture becomes darker brown; K increases.
        "混合物變成較深的褐色；K 增大。",
        // EN: The mixture becomes paler; K is unchanged.
        "混合物變淡；K 不變。",
        // EN: The colour does not change; K decreases.
        "顏色不變；K 減小。",
      ],
      hints: [
        // EN: Cooling favours the exothermic direction.
        "降溫有利於放熱方向。",
        // EN: The forward reaction is endothermic, so which way is exothermic?
        "正反應是吸熱的，那麼哪個方向是放熱的？",
      ],
      // EN: <p>Cooling favours the exothermic direction, the backward reaction, which releases heat. The position shifts left: less brown NO<sub>2</sub>, so the gas becomes paler. Less product means K decreases.</p>
      solution: "<p>降溫有利於放熱方向，即釋出熱的逆反應。平衡位置向左移：褐色的 NO<sub>2</sub> 減少，所以氣體變淡。生成物減少，表示 K 減小。</p>",
      misconception: {
        // EN (option B): Cooling favours the exothermic direction, which here is the backward reaction. Less NO<sub>2</sub> means a paler colour.
        "1": "降溫有利於放熱方向，這裏是逆反應。NO<sub>2</sub> 減少，顏色就變淡。",
        // EN (option C): This is a temperature change, so K does change. With less NO<sub>2</sub> on top of the expression, K is smaller.
        "2": "這是溫度的改變，所以 K 會改變。表達式上面的 NO<sub>2</sub> 減少，K 就變小。",
        // EN (option D): A temperature change shifts the position, so the amount of brown NO<sub>2</sub>, and the colour, must change.
        "3": "溫度改變會使平衡位置移動，所以褐色 NO<sub>2</sub> 的量以至顏色一定會改變。",
      },
    },

    // ── r2-3-q026 · short · exam · SL · Reactivity 2.3.4 · 2 marks
    "r2-3-q026": {
      // EN: <p>Methanol is made from carbon monoxide and hydrogen:</p><div class="worked__math"><span class="chem">CO(g) + 2H2(g) <=> CH3OH(g)</span></div><p>Predict and explain the effect of increasing the pressure on the equilibrium yield of methanol. [2]</p>
      stem: "<p>甲醇由一氧化碳和氫氣製成：</p><div class=\"worked__math\"><span class=\"chem\">CO(g) + 2H2(g) <=> CH3OH(g)</span></div><p>預測並解釋增加壓強對甲醇平衡產率的影響。[2]</p>",
      hints: [
        // EN: Count the moles of gas on each side.
        "數一數兩邊的氣體摩爾數。",
        // EN: One mark for the direction, one for the reason. “To oppose the change” alone is not a reason.
        "方向佔一分，原因佔一分。單寫「為了對抗改變」不算原因。",
      ],
      // EN: <p>M1: the position shifts right, so the yield of methanol increases.</p><p>M2: the right-hand side has fewer gas molecules (1 mol against 3 mol), so shifting right lowers the pressure, partly opposing the increase.</p><p data-i18n="both">Exam tip: give the gas-mole count. “The equilibrium shifts to oppose the change” does not earn the reason mark on its own.</p>
      solution: "<p>M1：平衡位置向右移，所以甲醇的產率增加。</p><p>M2：右邊的氣體分子較少（1 mol 對 3 mol），所以向右移會降低壓強，部分對抗壓強的增加。</p><p data-i18n=\"both\">考試提示：要寫出氣體摩爾數。單寫「平衡向對抗改變的方向移動」得不到原因的分數。</p>",
      // EN: <p>The yield of methanol increases (the position shifts to the right). There are 3 mol of gas on the left and only 1 mol on the right, so the forward reaction reduces the number of gas molecules and so opposes the increase in pressure.</p>
      answer: "<p>甲醇的產率增加（平衡位置向右移）。左邊有 3 mol 氣體，右邊只有 1 mol，所以正反應使氣體分子數目減少，從而對抗壓強的增加。</p>",
      markscheme: [
        // EN: Yield increases / position of equilibrium shifts to the right (towards methanol).
        "產率增加／平衡位置向右移（移向甲醇）。",
        // EN: Fewer moles (molecules) of gas on the right (1 compared with 3), so the shift reduces the pressure / opposes the change.
        "右邊的氣體摩爾數（分子數）較少（1 對 3），所以移動會降低壓強／對抗改變。",
      ],
    },

    // ── r2-3-q027 · multi · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q027": {
      // EN: <p><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class="unit">kJ mol-1</span></p><p>Which changes would increase the amount of SO<sub>3</sub> in the equilibrium mixture? Select <strong>all</strong> that apply.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class=\"unit\">kJ mol-1</span></p><p>以下哪些改變會增加平衡混合物中 SO<sub>3</sub> 的量？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: Lowering the temperature
        "降低溫度",
        // EN: Increasing the pressure
        "增加壓強",
        // EN: Adding a catalyst
        "加入催化劑",
        // EN: Adding more oxygen
        "加入更多氧",
        // EN: Raising the temperature
        "升高溫度",
      ],
      hints: [
        // EN: Check each change separately: temperature (ΔH), pressure (gas moles), concentration, catalyst.
        "逐一檢查每項改變：溫度（ΔH）、壓強（氣體摩爾數）、濃度、催化劑。",
      ],
      // EN: <p>Lower temperature favours the exothermic forward reaction. Higher pressure favours the side with fewer gas molecules (2 mol against 3 mol). Adding O<sub>2</sub> shifts the position right to use some of it up. A catalyst does not change the equilibrium amount, and heating shifts it left.</p>
      solution: "<p>降溫有利於放熱的正反應。加壓有利於氣體分子較少的一邊（2 mol 對 3 mol）。加入 O<sub>2</sub> 使平衡位置向右移，用掉其中一部分。催化劑不會改變平衡時的量，而加熱會使平衡向左移。</p>",
      misconception: {
        // EN (option C): A catalyst helps the system reach equilibrium sooner, but the amount of SO<sub>3</sub> at equilibrium is the same.
        "2": "催化劑幫助系統較早達到平衡，但平衡時 SO<sub>3</sub> 的量相同。",
        // EN (option E): Raising the temperature favours the endothermic, backward reaction. It lowers the equilibrium amount of SO<sub>3</sub> (it does increase the rate).
        "4": "升高溫度有利於吸熱的逆反應。它會降低平衡時 SO<sub>3</sub> 的量（但確實會提高速率）。",
      },
    },

    // ── r2-3-q028 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q028": {
      // EN: <p>In aqueous solution:</p><div class="worked__math"><span class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)</span></div><p>[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> is pink and [CoCl<sub>4</sub>]<sup>2−</sup> is blue. Concentrated hydrochloric acid, a source of Cl<sup>−</sup> ions, is added to a violet equilibrium mixture. What is seen?</p>
      stem: "<p>在水溶液中：</p><div class=\"worked__math\"><span class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)</span></div><p>[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> 是粉紅色，[CoCl<sub>4</sub>]<sup>2−</sup> 是藍色。在紫色的平衡混合物中加入濃氫氯酸，它是 Cl<sup>−</sup> 離子的來源。會看到甚麼現象？</p>",
      options: [
        // EN: The solution becomes more pink.
        "溶液變得更粉紅。",
        // EN: There is no change, because K is unchanged.
        "沒有變化，因為 K 不變。",
        // EN: The solution becomes colourless.
        "溶液變成無色。",
        // EN: The solution becomes more blue.
        "溶液變得更藍。",
      ],
      hints: [
        // EN: Cl<sup>−</sup> is a reactant. Which way will the system shift to remove some of it?
        "Cl<sup>−</sup> 是反應物。系統會向哪個方向移動以除去其中一部分？",
      ],
      // EN: <p>Adding Cl<sup>−</sup> increases the concentration of a reactant. The position shifts right to use some of it up, making more blue [CoCl<sub>4</sub>]<sup>2−</sup>, so the solution becomes more blue.</p>
      solution: "<p>加入 Cl<sup>−</sup> 會增加一種反應物的濃度。平衡位置向右移，用掉其中一部分，生成更多藍色的 [CoCl<sub>4</sub>]<sup>2−</sup>，所以溶液變得更藍。</p>",
      misconception: {
        // EN (option A): Adding a reactant moves the position towards the products, to use up some of the added Cl<sup>−</sup>. The product is blue.
        "0": "加入反應物會使平衡位置移向生成物，以用掉部分加入的 Cl<sup>−</sup>。生成物是藍色的。",
        // EN (option B): K is unchanged, but the position still moves. The new mixture has a different composition that fits the same K.
        "1": "K 不變，但平衡位置仍然移動。新混合物的組成不同，但符合同一個 K。",
        // EN (option C): Both cobalt complexes are coloured, so the solution cannot become colourless.
        "2": "兩種鈷配離子都有顏色，所以溶液不可能變成無色。",
      },
    },

    // ── r2-3-q029 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q029": {
      // EN: <p>A concentration–time graph is recorded for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> at equilibrium. At one moment the concentrations of <strong>all three</strong> gases suddenly double. After that, [NH<sub>3</sub>] slowly rises while [N<sub>2</sub>] and [H<sub>2</sub>] slowly fall, until they level off again. What change was made?</p>
      stem: "<p>記錄了處於平衡的 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> 的濃度對時間圖。在某一刻，<strong>三種</strong>氣體的濃度突然全部加倍。之後 [NH<sub>3</sub>] 慢慢上升，[N<sub>2</sub>] 和 [H<sub>2</sub>] 慢慢下降，直至再次穩定。作了哪項改變？</p>",
      options: [
        // EN: More nitrogen was added.
        "加入了更多氮。",
        // EN: The temperature was lowered.
        "降低了溫度。",
        // EN: A catalyst was added.
        "加入了催化劑。",
        // EN: The volume of the container was halved.
        "容器的體積減半。",
      ],
      hints: [
        // EN: Which single change makes every gas concentration jump by the same factor at the same moment?
        "哪一項改變會使每種氣體的濃度在同一刻以相同倍數躍升？",
      ],
      // EN: <p>Halving the volume doubles every concentration instantly (the pressure doubles). The system then shifts right, towards fewer gas molecules: [NH<sub>3</sub>] rises while [N<sub>2</sub>] and [H<sub>2</sub>] fall, until the mixture fits K again.</p>
      solution: "<p>體積減半會使每個濃度即時加倍（壓強加倍）。系統然後向右移，移向氣體分子較少的一邊：[NH<sub>3</sub>] 上升，[N<sub>2</sub>] 和 [H<sub>2</sub>] 下降，直至混合物再次符合 K。</p>",
      misconception: {
        // EN (option A): Adding nitrogen makes only [N<sub>2</sub>] jump. The other two concentrations would not change at that moment.
        "0": "加入氮只會使 [N<sub>2</sub>] 躍升。另外兩種濃度在那一刻不會改變。",
        // EN (option B): A temperature change causes no sudden jump: the concentrations start changing gradually from the moment the temperature changes.
        "1": "溫度改變不會引起突然的躍升：濃度由溫度改變的一刻開始逐漸改變。",
        // EN (option C): A catalyst changes no concentration at all once the system is at equilibrium.
        "2": "當系統已處於平衡，催化劑完全不會改變任何濃度。",
      },
    },

    // ── r2-3-q030 · short · challenge · SL · Reactivity 2.3.4 · 3 marks
    "r2-3-q030": {
      // EN: <p>In one ammonia plant the reaction <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> (Δ<i>H</i> = −92 <span class="unit">kJ mol-1</span>) is run at about 700 K with an iron catalyst. A lower temperature would give a higher equilibrium yield.</p><p>Discuss why this temperature is chosen. [3]</p>
      stem: "<p>在某氨廠中，反應 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span>（Δ<i>H</i> = −92 <span class=\"unit\">kJ mol-1</span>）在約 700 K 下以鐵催化劑進行。較低的溫度會令平衡產率較高。</p><p>討論為何選用這個溫度。[3]</p>",
      hints: [
        // EN: Think about yield (equilibrium) and rate (kinetics) separately.
        "分別想想產率（平衡）和速率（動力學）。",
        // EN: What does the catalyst change, and what does it not change?
        "催化劑改變甚麼？又不改變甚麼？",
      ],
      // EN: <p>M1: the forward reaction is exothermic, so a lower temperature would shift the equilibrium right and increase the yield.</p><p>M2: but the rate would be too slow, because a smaller proportion of collisions would have energy ≥ <i>E</i><sub>a</sub>.</p><p>M3: 700 K is a compromise between an acceptable rate and an acceptable yield. The catalyst raises the rate but does not alter the equilibrium yield.</p>
      solution: "<p>M1：正反應是放熱的，所以較低的溫度會使平衡向右移，使產率增加。</p><p>M2：但速率會太慢，因為能量 ≥ <i>E</i><sub>a</sub> 的碰撞所佔的比例會較小。</p><p>M3：700 K 是在可接受的速率和可接受的產率之間的折衷。催化劑提高速率，但不會改變平衡產率。</p>",
      // EN: <p>Because the forward reaction is exothermic, a lower temperature would shift the position of equilibrium to the right and give a higher equilibrium yield (K is larger at lower temperature). But at a low temperature the rate is very slow, so equilibrium would take far too long to reach. About 700 K is a compromise: the yield is lower, but ammonia forms fast enough to be economic. The catalyst increases the rate further but does not change the yield.</p>
      answer: "<p>因為正反應是放熱的，較低的溫度會使平衡位置向右移，得到較高的平衡產率（溫度越低，K 越大）。但在低溫下速率非常慢，要達到平衡需時太長。約 700 K 是折衷的做法：產率較低，但氨生成得夠快，符合經濟效益。催化劑進一步提高速率，但不會改變產率。</p>",
      markscheme: [
        // EN: Lower temperature favours the exothermic forward reaction / gives a larger K and a higher equilibrium yield.
        "較低的溫度有利於放熱的正反應／使 K 較大，平衡產率較高。",
        // EN: But at lower temperature the rate is too slow (fewer particles have E ≥ Ea), so equilibrium is reached too slowly.
        "但在較低的溫度下速率太慢（能量 E ≥ Ea 的粒子較少），所以平衡達到得太慢。",
        // EN: The temperature is a compromise between rate and yield; the catalyst increases the rate but does not change the yield.
        "溫度是速率和產率之間的折衷；催化劑提高速率，但不改變產率。",
      ],
    },

    // ── r2-3-q031 · multi · challenge · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q031": {
      // EN: <p>Extra nitrogen is added to an equilibrium mixture of <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> at constant temperature and volume. A new equilibrium is reached. Compared with the original equilibrium, which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>在溫度和體積不變下，向 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> 的平衡混合物加入額外的氮。系統達到新的平衡。與原來的平衡比較，以下哪些陳述正確？選出<strong>所有</strong>正確的選項。</p>",
      options: [
        // EN: K has the same value.
        "K 的值相同。",
        // EN: [NH<sub>3</sub>] is higher.
        "[NH<sub>3</sub>] 較高。",
        // EN: [H<sub>2</sub>] is lower.
        "[H<sub>2</sub>] 較低。",
        // EN: [N<sub>2</sub>] is back to its original value.
        "[N<sub>2</sub>] 回復至原來的值。",
        // EN: [N<sub>2</sub>] is lower than it was before the extra nitrogen was added.
        "[N<sub>2</sub>] 比加入額外的氮之前低。",
      ],
      hints: [
        // EN: Le Châtelier: the shift <em>partially</em> counteracts the change.
        "勒沙特列：移動只會<em>部分</em>抵消改變。",
        // EN: Some H<sub>2</sub> reacts with the extra N<sub>2</sub>. What happens to [H<sub>2</sub>] and [NH<sub>3</sub>]?
        "部分 H<sub>2</sub> 會與額外的 N<sub>2</sub> 反應。[H<sub>2</sub>] 和 [NH<sub>3</sub>] 會怎樣？",
      ],
      // EN: <p>The temperature is constant, so K is unchanged. The position shifts right: N<sub>2</sub> and H<sub>2</sub> react to make more NH<sub>3</sub>, so [NH<sub>3</sub>] rises and [H<sub>2</sub>] falls. Only part of the added N<sub>2</sub> is used, so [N<sub>2</sub>] ends higher than at the start, though lower than just after the addition.</p>
      solution: "<p>溫度不變，所以 K 不變。平衡位置向右移：N<sub>2</sub> 和 H<sub>2</sub> 反應生成更多 NH<sub>3</sub>，所以 [NH<sub>3</sub>] 上升，[H<sub>2</sub>] 下降。加入的 N<sub>2</sub> 只有一部分被用掉，所以 [N<sub>2</sub>] 最後比開始時高，但比剛加入後低。</p>",
      misconception: {
        // EN (option D): The shift only partly opposes the change. Some of the added N<sub>2</sub> is used up, but [N<sub>2</sub>] stays higher than it was originally.
        "3": "移動只會部分對抗改變。加入的 N<sub>2</sub> 有一部分被用掉，但 [N<sub>2</sub>] 仍然比原來高。",
        // EN (option E): The system cannot use up more nitrogen than was added: the shift partly, not fully, opposes the change.
        "4": "系統用掉的氮不可能比加入的多：移動只是部分而不是完全對抗改變。",
      },
    },

    // ── r2-3-q032 · mcq · challenge · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q032": {
      // EN: <p><span class="chem">CO2(g) + H2(g) <=> CO(g) + H2O(g)</span> &nbsp; Δ<i>H</i> = +41 <span class="unit">kJ mol-1</span></p><p>Which change increases the amount of CO in the equilibrium mixture?</p>
      stem: "<p><span class=\"chem\">CO2(g) + H2(g) <=> CO(g) + H2O(g)</span> &nbsp; Δ<i>H</i> = +41 <span class=\"unit\">kJ mol-1</span></p><p>哪一項改變會增加平衡混合物中 CO 的量？</p>",
      options: [
        // EN: Increasing the pressure
        "增加壓強",
        // EN: Raising the temperature
        "升高溫度",
        // EN: Adding a catalyst
        "加入催化劑",
        // EN: Removing some of the hydrogen
        "移走部分氫氣",
      ],
      hints: [
        // EN: Check the gas moles first, then the sign of ΔH.
        "先檢查氣體摩爾數，再看 ΔH 的正負。",
      ],
      // EN: <p>The forward reaction is endothermic, so raising the temperature shifts the position right and makes more CO (K increases). Pressure has no effect here because the gas moles are equal (2 = 2).</p>
      solution: "<p>正反應是吸熱的，所以升高溫度使平衡位置向右移，生成更多 CO（K 增大）。這裏壓強沒有影響，因為氣體摩爾數相等（2 = 2）。</p>",
      misconception: {
        // EN (option A): There are 2 mol of gas on each side, so pressure does not move this equilibrium.
        "0": "兩邊都有 2 mol 氣體，所以壓強不會使這個平衡移動。",
        // EN (option C): A catalyst does not change the equilibrium amounts.
        "2": "催化劑不會改變平衡時的量。",
        // EN (option D): Removing a reactant shifts the position to the left, which <em>reduces</em> the amount of CO.
        "3": "移走反應物會使平衡位置向左移，這會<em>減少</em> CO 的量。",
      },
    },

    // ── r2-3-q034 · mcq · foundation · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q034": {
      // EN: <p>For a reaction mixture at constant temperature, the reaction quotient <i>Q</i> is smaller than <i>K</i>. What happens next?</p>
      stem: "<p>在溫度不變的反應混合物中，反應商 <i>Q</i> 小於 <i>K</i>。接着會發生甚麼？</p>",
      options: [
        // EN: There is a net forward reaction until Q = K.
        "淨正反應，直至 Q = K。",
        // EN: There is a net backward reaction until Q = K.
        "淨逆反應，直至 Q = K。",
        // EN: Nothing: the mixture is at equilibrium.
        "沒有變化：混合物處於平衡。",
        // EN: K decreases until it equals Q.
        "K 減小，直至等於 Q。",
      ],
      hints: [
        // EN: Q has products on top. To make Q bigger, what must happen?
        "Q 的分子是生成物。要使 Q 變大，必須發生甚麼？",
      ],
      // EN: <p>Q &lt; K means the products term is too small. A net forward reaction makes products and uses reactants, so Q rises until it equals K.</p>
      solution: "<p>Q &lt; K 表示生成物項太小。淨正反應生成生成物並用掉反應物，所以 Q 上升，直至等於 K。</p>",
      misconception: {
        // EN (option B): This is the comparison reversed. With Q &lt; K there are too few products, so more must form.
        "1": "這是把比較顛倒了。Q &lt; K 時生成物太少，所以必須生成更多。",
        // EN (option C): The mixture is at equilibrium only when Q = K.
        "2": "只有 Q = K 時，混合物才處於平衡。",
        // EN (option D): K is fixed at a given temperature. It is Q that changes as the mixture reacts.
        "3": "在指定溫度下 K 是固定的。混合物反應時改變的是 Q。",
      },
    },

    // ── r2-3-q035 · numeric · exam · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q035": {
      // EN: <p>For <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>, <i>K</i> = 50.0 at a certain temperature. A mixture at this temperature contains [H<sub>2</sub>] = 0.200 <span class="unit">mol dm-3</span>, [I<sub>2</sub>] = 0.100 <span class="unit">mol dm-3</span> and [HI] = 0.500 <span class="unit">mol dm-3</span>.</p><p>Calculate the reaction quotient, <i>Q</i>.</p>
      stem: "<p>對於 <span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span>，在某溫度下 <i>K</i> = 50.0。在這溫度下的一個混合物含有 [H<sub>2</sub>] = 0.200 <span class=\"unit\">mol dm-3</span>、[I<sub>2</sub>] = 0.100 <span class=\"unit\">mol dm-3</span> 和 [HI] = 0.500 <span class=\"unit\">mol dm-3</span>。</p><p>計算反應商 <i>Q</i>。</p>",
      hints: [
        // EN: Q has the same form as K, but uses the concentrations you are given.
        "Q 的形式與 K 相同，但用的是題目給你的濃度。",
        // EN: <i>Q</i> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>]).
        "<i>Q</i> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>])。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = <span class="frac"><span>[HI]<sup>2</sup></span><span>[H<sub>2</sub>][I<sub>2</sub>]</span></span> = <span class="frac"><span>(0.500)<sup>2</sup></span><span>0.200 × 0.100</span></span> = <strong>12.5</strong></div><p>Q = 12.5 &lt; K = 50.0, so there will be a net forward reaction: more HI forms.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>[HI]<sup>2</sup></span><span>[H<sub>2</sub>][I<sub>2</sub>]</span></span> = <span class=\"frac\"><span>(0.500)<sup>2</sup></span><span>0.200 × 0.100</span></span> = <strong>12.5</strong></div><p>Q = 12.5 &lt; K = 50.0，所以會有淨正反應：生成更多 HI。</p>",
    },

    // ── r2-3-q036 · mcq · exam · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q036": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>, <i>K</i> = 85 at a certain temperature. A mixture has [SO<sub>2</sub>] = 0.40 <span class="unit">mol dm-3</span>, [O<sub>2</sub>] = 0.10 <span class="unit">mol dm-3</span> and [SO<sub>3</sub>] = 1.20 <span class="unit">mol dm-3</span>. Which statement is correct?</p>
      stem: "<p>對於 <span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span>，在某溫度下 <i>K</i> = 85。某混合物的 [SO<sub>2</sub>] = 0.40 <span class=\"unit\">mol dm-3</span>、[O<sub>2</sub>] = 0.10 <span class=\"unit\">mol dm-3</span>、[SO<sub>3</sub>] = 1.20 <span class=\"unit\">mol dm-3</span>。以下哪項陳述正確？</p>",
      options: [
        // EN: Q = 90; there is a net forward reaction.
        "Q = 90；有淨正反應。",
        // EN: Q = 30; there is a net forward reaction.
        "Q = 30；有淨正反應。",
        // EN: Q = 0.011; there is a net forward reaction.
        "Q = 0.011；有淨正反應。",
        // EN: Q = 90; there is a net backward reaction.
        "Q = 90；有淨逆反應。",
      ],
      hints: [
        // EN: <i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> ÷ ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).
        "<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> ÷ ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>])。",
        // EN: Compare Q with K. Which is bigger?
        "比較 Q 和 K。哪一個較大？",
      ],
      // EN: <div class="worked__math"><i>Q</i> = <span class="frac"><span>(1.20)<sup>2</sup></span><span>(0.40)<sup>2</sup> × 0.10</span></span> = <span class="frac"><span>1.44</span><span>0.016</span></span> = 90</div><p>Q = 90 &gt; K = 85, so the mixture has slightly too much product. There is a net backward reaction until Q falls to 85.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>(1.20)<sup>2</sup></span><span>(0.40)<sup>2</sup> × 0.10</span></span> = <span class=\"frac\"><span>1.44</span><span>0.016</span></span> = 90</div><p>Q = 90 &gt; K = 85，所以混合物的生成物稍多。有淨逆反應，直至 Q 降至 85。</p>",
      misconception: {
        // EN (option A): Q is right, but the comparison is reversed. Q &gt; K means there is too much product, so the backward reaction is favoured.
        "0": "Q 是對的，但比較顛倒了。Q &gt; K 表示生成物太多，所以逆反應佔優。",
        // EN (option B): You did not square the concentrations. Both [SO<sub>3</sub>] and [SO<sub>2</sub>] have a power of 2.
        "1": "你沒有把濃度平方。[SO<sub>3</sub>] 和 [SO<sub>2</sub>] 的指數都是 2。",
        // EN (option C): This is 1/Q: the expression has been written upside down.
        "2": "這是 1/Q：表達式寫得上下顛倒了。",
      },
    },

    // ── r2-3-q037 · numeric · challenge · AHL · Reactivity 2.3.5 · 2 marks
    "r2-3-q037": {
      // EN: <p>A 2.00 <span class="unit">dm3</span> sealed vessel contains 0.500 mol N<sub>2</sub>, 1.50 mol H<sub>2</sub> and 0.200 mol NH<sub>3</sub> at a temperature where <i>K</i> = 0.105 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>Q</i> for this mixture.</p>
      stem: "<p>一個 2.00 <span class=\"unit\">dm3</span> 的密封容器中，含有 0.500 mol N<sub>2</sub>、1.50 mol H<sub>2</sub> 和 0.200 mol NH<sub>3</sub>。在這溫度下，<span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> 的 <i>K</i> = 0.105。</p><p>計算這混合物的 <i>Q</i>。</p>",
      hints: [
        // EN: Q needs concentrations, not amounts. Divide each amount by 2.00 dm<sup>3</sup> first.
        "Q 需要用濃度，不是物質的量。先把每個量除以 2.00 dm<sup>3</sup>。",
        // EN: [N<sub>2</sub>] = 0.250, [H<sub>2</sub>] = 0.750, [NH<sub>3</sub>] = 0.100 mol dm<sup>−3</sup>.
        "[N<sub>2</sub>] = 0.250，[H<sub>2</sub>] = 0.750，[NH<sub>3</sub>] = 0.100 mol dm<sup>−3</sup>。",
      ],
      // EN: <div class="worked__math">[N<sub>2</sub>] = 0.500 ÷ 2.00 = 0.250; [H<sub>2</sub>] = 0.750; [NH<sub>3</sub>] = 0.100 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>Q</i> = <span class="frac"><span>(0.100)<sup>2</sup></span><span>0.250 × (0.750)<sup>3</sup></span></span> = <span class="frac"><span>0.0100</span><span>0.10547</span></span> = <strong>0.0948</strong></div><p>Using the amounts in mol directly gives 0.0237, which is wrong: the volume does not cancel here because the two sides have different numbers of moles. Q (0.0948) &lt; K (0.105), so a little more ammonia will form.</p>
      solution: "<div class=\"worked__math\">[N<sub>2</sub>] = 0.500 ÷ 2.00 = 0.250; [H<sub>2</sub>] = 0.750; [NH<sub>3</sub>] = 0.100 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>(0.100)<sup>2</sup></span><span>0.250 × (0.750)<sup>3</sup></span></span> = <span class=\"frac\"><span>0.0100</span><span>0.10547</span></span> = <strong>0.0948</strong></div><p>直接用以 mol 為單位的量會得出 0.0237，這是錯的：這裏兩邊的摩爾數不同，所以體積不會約去。Q (0.0948) &lt; K (0.105)，所以會多生成少許氨。</p>",
    },

    // ── r2-3-q038 · mcq · foundation · AHL · Reactivity 2.3.6 · 1 mark
    "r2-3-q038": {
      // EN: <p>In an ICE table for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>, <i>x</i> mol of H<sub>2</sub> reacts on the way to equilibrium. What is the change in the amount of HI?</p>
      stem: "<p>在 <span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> 的 ICE 表中，趨向平衡時有 <i>x</i> mol 的 H<sub>2</sub> 反應。HI 的量的變化是多少？</p>",
      options: [
        // EN: +2<i>x</i>
        "+2<i>x</i>",
        // EN: +<i>x</i>
        "+<i>x</i>",
        // EN: −2<i>x</i>
        "−2<i>x</i>",
        // EN: +<i>x</i><sup>2</sup>
        "+<i>x</i><sup>2</sup>",
      ],
      hints: [
        // EN: Use the coefficients in the equation as the mole ratio.
        "用方程式中的系數作摩爾比。",
      ],
      // EN: <p>1 mol of H<sub>2</sub> makes 2 mol of HI. So if <i>x</i> mol of H<sub>2</sub> reacts, the amount of HI increases by 2<i>x</i> mol.</p>
      solution: "<p>1 mol 的 H<sub>2</sub> 生成 2 mol 的 HI。所以如果有 <i>x</i> mol 的 H<sub>2</sub> 反應，HI 的量就增加 2<i>x</i> mol。</p>",
      misconception: {
        // EN (option B): The mole ratio H<sub>2</sub> : HI is 1 : 2, so twice as much HI forms as H<sub>2</sub> reacts.
        "1": "H<sub>2</sub> : HI 的摩爾比是 1 : 2，所以生成的 HI 是反應的 H<sub>2</sub> 的兩倍。",
        // EN (option C): HI is a product, so its amount increases.
        "2": "HI 是生成物，所以它的量增加。",
        // EN (option D): The change follows the coefficient, as a multiplier. Powers belong only in the K expression.
        "3": "變化量按系數成為乘數。指數只屬於 K 表達式。",
      },
    },

    // ── r2-3-q039 · numeric · exam · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q039": {
      // EN: <p>1.00 mol of H<sub>2</sub> and 1.00 mol of I<sub>2</sub> are sealed in a 2.00 <span class="unit">dm3</span> flask and heated. At equilibrium the flask contains 1.56 mol of HI.</p><div class="worked__math"><span class="chem">H2(g) + I2(g) <=> 2HI(g)</span></div><p>Calculate <i>K</i> at this temperature.</p>
      stem: "<p>把 1.00 mol 的 H<sub>2</sub> 和 1.00 mol 的 I<sub>2</sub> 密封在 2.00 <span class=\"unit\">dm3</span> 的燒瓶中加熱。平衡時燒瓶內有 1.56 mol 的 HI。</p><div class=\"worked__math\"><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span></div><p>計算這溫度下的 <i>K</i>。</p>",
      hints: [
        // EN: 1.56 mol of HI formed, so how much H<sub>2</sub> and I<sub>2</sub> reacted? Use the 1 : 2 ratio.
        "生成了 1.56 mol 的 HI，那麼有多少 H<sub>2</sub> 和 I<sub>2</sub> 反應了？用 1 : 2 的比例。",
        // EN: 0.78 mol of each reacted, leaving 0.22 mol of each. Convert all amounts to concentrations.
        "各有 0.78 mol 反應了，各剩下 0.22 mol。把所有量換算成濃度。",
      ],
      // EN: <div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col" class="num">H<sub>2</sub></th><th scope="col" class="num">I<sub>2</sub></th><th scope="col" class="num">HI</th></tr></thead><tbody><tr><th scope="row">Initial / mol</th><td class="num">1.00</td><td class="num">1.00</td><td class="num">0</td></tr><tr><th scope="row">Change / mol</th><td class="num">−0.78</td><td class="num">−0.78</td><td class="num">+1.56</td></tr><tr><th scope="row">Equilibrium / mol</th><td class="num">0.22</td><td class="num">0.22</td><td class="num">1.56</td></tr><tr><th scope="row">Equilibrium / mol dm<sup>−3</sup></th><td class="num">0.110</td><td class="num">0.110</td><td class="num">0.780</td></tr></tbody></table></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.780)<sup>2</sup></span><span>0.110 × 0.110</span></span> = <strong>50.3</strong></div><p>Here the gas moles are equal on both sides, so the volume cancels and the amounts would give the same answer. Always convert anyway: it is a marking point when the moles differ.</p>
      solution: "<div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\" class=\"num\">H<sub>2</sub></th><th scope=\"col\" class=\"num\">I<sub>2</sub></th><th scope=\"col\" class=\"num\">HI</th></tr></thead><tbody><tr><th scope=\"row\">初始 / mol</th><td class=\"num\">1.00</td><td class=\"num\">1.00</td><td class=\"num\">0</td></tr><tr><th scope=\"row\">變化 / mol</th><td class=\"num\">−0.78</td><td class=\"num\">−0.78</td><td class=\"num\">+1.56</td></tr><tr><th scope=\"row\">平衡 / mol</th><td class=\"num\">0.22</td><td class=\"num\">0.22</td><td class=\"num\">1.56</td></tr><tr><th scope=\"row\">平衡 / mol dm<sup>−3</sup></th><td class=\"num\">0.110</td><td class=\"num\">0.110</td><td class=\"num\">0.780</td></tr></tbody></table></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.780)<sup>2</sup></span><span>0.110 × 0.110</span></span> = <strong>50.3</strong></div><p>這裏兩邊的氣體摩爾數相等，所以體積會約去，用物質的量也會得出相同的答案。但無論如何都要換算：當摩爾數不同時，這是一個得分點。</p>",
    },

    // ── r2-3-q040 · numeric · exam · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q040": {
      // EN: <p>0.400 mol of N<sub>2</sub>O<sub>4</sub> is placed in an empty 2.00 <span class="unit">dm3</span> vessel at a fixed temperature. At equilibrium the vessel contains 0.120 mol of NO<sub>2</sub>.</p><div class="worked__math"><span class="chem">N2O4(g) <=> 2NO2(g)</span></div><p>Calculate <i>K</i>.</p>
      stem: "<p>在固定溫度下，把 0.400 mol 的 N<sub>2</sub>O<sub>4</sub> 放進空的 2.00 <span class=\"unit\">dm3</span> 容器。平衡時容器內有 0.120 mol 的 NO<sub>2</sub>。</p><div class=\"worked__math\"><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span></div><p>計算 <i>K</i>。</p>",
      hints: [
        // EN: 0.120 mol NO<sub>2</sub> formed. By the 1 : 2 ratio, 0.060 mol N<sub>2</sub>O<sub>4</sub> reacted.
        "生成了 0.120 mol 的 NO<sub>2</sub>。按 1 : 2 的比例，反應了 0.060 mol 的 N<sub>2</sub>O<sub>4</sub>。",
        // EN: Equilibrium amounts: 0.340 mol N<sub>2</sub>O<sub>4</sub> and 0.120 mol NO<sub>2</sub>. Divide by 2.00 dm<sup>3</sup> before you substitute.
        "平衡量：0.340 mol N<sub>2</sub>O<sub>4</sub> 和 0.120 mol NO<sub>2</sub>。代入前先除以 2.00 dm<sup>3</sup>。",
      ],
      // EN: <div class="worked__math">N<sub>2</sub>O<sub>4</sub> reacted = 0.120 ÷ 2 = 0.060 mol; left = 0.400 − 0.060 = 0.340 mol</div><div class="worked__math">[N<sub>2</sub>O<sub>4</sub>] = 0.340 ÷ 2.00 = 0.170 <span class="unit">mol dm-3</span>; [NO<sub>2</sub>] = 0.120 ÷ 2.00 = 0.0600 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.0600)<sup>2</sup></span><span>0.170</span></span> = <strong>0.0212</strong></div><p>If you used amounts instead of concentrations you would get 0.0424, twice too big: there are 2 mol of gas on the right and 1 on the left, so the volume does not cancel.</p>
      solution: "<div class=\"worked__math\">反應了的 N<sub>2</sub>O<sub>4</sub> = 0.120 ÷ 2 = 0.060 mol；剩下 = 0.400 − 0.060 = 0.340 mol</div><div class=\"worked__math\">[N<sub>2</sub>O<sub>4</sub>] = 0.340 ÷ 2.00 = 0.170 <span class=\"unit\">mol dm-3</span>; [NO<sub>2</sub>] = 0.120 ÷ 2.00 = 0.0600 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.0600)<sup>2</sup></span><span>0.170</span></span> = <strong>0.0212</strong></div><p>如果用物質的量而不是濃度，會得到 0.0424，大了一倍：右邊有 2 mol 氣體，左邊有 1 mol，所以體積不會約去。</p>",
    },

    // ── r2-3-q041 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q041": {
      // EN: <p>0.400 mol of SO<sub>2</sub> and 0.300 mol of O<sub>2</sub> are put in a 4.00 <span class="unit">dm3</span> vessel with a catalyst. At equilibrium 0.320 mol of SO<sub>3</sub> is present.</p><div class="worked__math"><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span></div><p>Calculate <i>K</i> at this temperature.</p>
      stem: "<p>把 0.400 mol 的 SO<sub>2</sub> 和 0.300 mol 的 O<sub>2</sub> 連同催化劑放進 4.00 <span class=\"unit\">dm3</span> 的容器。平衡時有 0.320 mol 的 SO<sub>3</sub>。</p><div class=\"worked__math\"><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span></div><p>計算這溫度下的 <i>K</i>。</p>",
      hints: [
        // EN: SO<sub>2</sub> : O<sub>2</sub> : SO<sub>3</sub> = 2 : 1 : 2. So 0.320 mol SO<sub>2</sub> and 0.160 mol O<sub>2</sub> reacted.
        "SO<sub>2</sub> : O<sub>2</sub> : SO<sub>3</sub> = 2 : 1 : 2。所以反應了 0.320 mol 的 SO<sub>2</sub> 和 0.160 mol 的 O<sub>2</sub>。",
        // EN: Equilibrium: 0.080 mol SO<sub>2</sub>, 0.140 mol O<sub>2</sub>, 0.320 mol SO<sub>3</sub>. Now divide by 4.00 dm<sup>3</sup>.
        "平衡時：0.080 mol SO<sub>2</sub>、0.140 mol O<sub>2</sub>、0.320 mol SO<sub>3</sub>。現在除以 4.00 dm<sup>3</sup>。",
      ],
      // EN: <div class="worked__math">Equilibrium amounts: SO<sub>2</sub> 0.400 − 0.320 = 0.080 mol; O<sub>2</sub> 0.300 − 0.160 = 0.140 mol; SO<sub>3</sub> 0.320 mol</div><div class="worked__math">Concentrations: [SO<sub>2</sub>] = 0.0200, [O<sub>2</sub>] = 0.0350, [SO<sub>3</sub>] = 0.0800 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.0800)<sup>2</sup></span><span>(0.0200)<sup>2</sup> × 0.0350</span></span> = <span class="frac"><span>0.00640</span><span>1.40 × 10<sup>−5</sup></span></span> = <strong>457</strong></div><p>The catalyst does not affect the answer: it changes only how quickly equilibrium is reached.</p>
      solution: "<div class=\"worked__math\">平衡量：SO<sub>2</sub> 0.400 − 0.320 = 0.080 mol; O<sub>2</sub> 0.300 − 0.160 = 0.140 mol; SO<sub>3</sub> 0.320 mol</div><div class=\"worked__math\">濃度：[SO<sub>2</sub>] = 0.0200, [O<sub>2</sub>] = 0.0350, [SO<sub>3</sub>] = 0.0800 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.0800)<sup>2</sup></span><span>(0.0200)<sup>2</sup> × 0.0350</span></span> = <span class=\"frac\"><span>0.00640</span><span>1.40 × 10<sup>−5</sup></span></span> = <strong>457</strong></div><p>催化劑不影響答案：它只改變達到平衡的快慢。</p>",
    },

    // ── r2-3-q042 · numeric · exam · AHL · Reactivity 2.3.6 · 2 marks
    "r2-3-q042": {
      // EN: <p>At a high temperature, <i>K</i> = 4.0 × 10<sup>−6</sup> for <span class="chem">N2(g) + O2(g) <=> 2NO(g)</span>. A mixture starts with [N<sub>2</sub>] = 0.80 <span class="unit">mol dm-3</span> and [O<sub>2</sub>] = 0.20 <span class="unit">mol dm-3</span> and no NO.</p><p>Calculate [NO] at equilibrium, stating the approximation you make. Give your answer in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>在高溫下，<span class=\"chem\">N2(g) + O2(g) <=> 2NO(g)</span> 的 <i>K</i> = 4.0 × 10<sup>−6</sup>。某混合物開始時 [N<sub>2</sub>] = 0.80 <span class=\"unit\">mol dm-3</span>，[O<sub>2</sub>] = 0.20 <span class=\"unit\">mol dm-3</span>，沒有 NO。</p><p>計算平衡時的 [NO]，並說明你作的近似。答案以 <span class=\"unit\">mol dm-3</span> 表示。</p>",
      hints: [
        // EN: K is very small, so very little N<sub>2</sub> and O<sub>2</sub> react. Take their equilibrium concentrations as 0.80 and 0.20.
        "K 非常小，所以只有極少量 N<sub>2</sub> 和 O<sub>2</sub> 反應。把它們的平衡濃度當作 0.80 和 0.20。",
        // EN: [NO]<sup>2</sup> = <i>K</i> × 0.80 × 0.20.
        "[NO]<sup>2</sup> = <i>K</i> × 0.80 × 0.20。",
      ],
      // EN: <p>Approximation: K is very small, so [N<sub>2</sub>] and [O<sub>2</sub>] at equilibrium ≈ their initial values.</p><div class="worked__math">4.0 × 10<sup>−6</sup> = <span class="frac"><span>[NO]<sup>2</sup></span><span>0.80 × 0.20</span></span></div><div class="worked__math">[NO]<sup>2</sup> = 6.4 × 10<sup>−7</sup>; [NO] = <strong>8.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></strong></div><p>Check: only 4.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span> of each reactant is used, 0.2 % of the O<sub>2</sub>. The approximation is justified.</p>
      solution: "<p>近似：K 非常小，所以平衡時的 [N<sub>2</sub>] 和 [O<sub>2</sub>] ≈ 它們的初始值。</p><div class=\"worked__math\">4.0 × 10<sup>−6</sup> = <span class=\"frac\"><span>[NO]<sup>2</sup></span><span>0.80 × 0.20</span></span></div><div class=\"worked__math\">[NO]<sup>2</sup> = 6.4 × 10<sup>−7</sup>; [NO] = <strong>8.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></strong></div><p>檢查：每種反應物只用掉 4.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span>，即 O<sub>2</sub> 的 0.2 %。這個近似成立。</p>",
    },

    // ── r2-3-q043 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q043": {
      // EN: <p>Carbonyl chloride decomposes: <span class="chem">COCl2(g) <=> CO(g) + Cl2(g)</span>. At 373 K, <i>K</i> = 2.2 × 10<sup>−10</sup>. A sample of COCl<sub>2</sub> with an initial concentration of 0.500 <span class="unit">mol dm-3</span> is allowed to reach equilibrium at 373 K.</p><p>Calculate the equilibrium concentration of CO, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>碳醯氯會分解：<span class=\"chem\">COCl2(g) <=> CO(g) + Cl2(g)</span>。在 373 K 時，<i>K</i> = 2.2 × 10<sup>−10</sup>。初始濃度為 0.500 <span class=\"unit\">mol dm-3</span> 的 COCl<sub>2</sub> 樣本，在 373 K 下達到平衡。</p><p>計算 CO 的平衡濃度，單位為 <span class=\"unit\">mol dm-3</span>。</p>",
      hints: [
        // EN: Let [CO] = [Cl<sub>2</sub>] = <i>x</i>. Then [COCl<sub>2</sub>] = 0.500 − <i>x</i>.
        "設 [CO] = [Cl<sub>2</sub>] = <i>x</i>。那麼 [COCl<sub>2</sub>] = 0.500 − <i>x</i>。",
        // EN: K is tiny, so take 0.500 − <i>x</i> ≈ 0.500. Then <i>x</i><sup>2</sup> = <i>K</i> × 0.500.
        "K 很小，所以取 0.500 − <i>x</i> ≈ 0.500。然後 <i>x</i><sup>2</sup> = <i>K</i> × 0.500。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span><i>x</i> × <i>x</i></span><span>0.500 − <i>x</i></span></span> ≈ <span class="frac"><span><i>x</i><sup>2</sup></span><span>0.500</span></span></div><div class="worked__math"><i>x</i><sup>2</sup> = 2.2 × 10<sup>−10</sup> × 0.500 = 1.1 × 10<sup>−10</sup></div><div class="worked__math"><i>x</i> = [CO] = <strong>1.0 × 10<sup>−5</sup> <span class="unit">mol dm-3</span></strong> (1.05 × 10<sup>−5</sup>)</div><p>The change is about 0.002 % of 0.500, so treating [COCl<sub>2</sub>] as constant is fully justified. You never need the quadratic formula in this topic.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span><i>x</i> × <i>x</i></span><span>0.500 − <i>x</i></span></span> ≈ <span class=\"frac\"><span><i>x</i><sup>2</sup></span><span>0.500</span></span></div><div class=\"worked__math\"><i>x</i><sup>2</sup> = 2.2 × 10<sup>−10</sup> × 0.500 = 1.1 × 10<sup>−10</sup></div><div class=\"worked__math\"><i>x</i> = [CO] = <strong>1.0 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3</span></strong> (1.05 × 10<sup>−5</sup>)</div><p>變化量約為 0.500 的 0.002 %，所以把 [COCl<sub>2</sub>] 當作不變是完全合理的。在本課題中你不需要用二次方程式公式。</p>",
    },

    // ── r2-3-q044 · short · exam · AHL · Reactivity 2.3.6 · 2 marks
    "r2-3-q044": {
      // EN: <p>When K is very small, equilibrium concentrations are often found with an approximation. State the approximation and explain why it is justified. [2]</p>
      stem: "<p>當 K 非常小時，平衡濃度往往用近似求出。說明這個近似，並解釋為何它成立。[2]</p>",
      hints: [
        // EN: What do you replace (c − x) with?
        "你把 (c − x) 換成甚麼？",
        // EN: Link it to what a very small K says about the extent of reaction.
        "把它與 K 非常小對反應程度的意義聯繫起來。",
      ],
      // EN: <p>M1: assume [reactant]<sub>eqm</sub> ≈ [reactant]<sub>initial</sub>, that is, c − <i>x</i> ≈ c.</p><p>M2: with K very small, very little reacts, so <i>x</i> is tiny compared with c. This also avoids a quadratic equation, which you are not expected to solve.</p>
      solution: "<p>M1：假設 [反應物]<sub>eqm</sub> ≈ [反應物]<sub>initial</sub>，即 c − <i>x</i> ≈ c。</p><p>M2：K 非常小，只有極少量反應，所以 <i>x</i> 與 c 相比小得多。這也避免了二次方程式，你不需要解它。</p>",
      // EN: <p>The equilibrium concentration of each reactant is taken to be equal to its initial concentration. This is justified because, when K is very small, the position of equilibrium lies far to the left: so little reactant is used up that the change, <i>x</i>, is negligible compared with the initial concentration.</p>
      answer: "<p>把每種反應物的平衡濃度當作等於它的初始濃度。這個近似成立，因為當 K 非常小時，平衡位置遠遠偏左：用掉的反應物非常少，所以變化量 <i>x</i> 與初始濃度相比可以忽略。</p>",
      markscheme: [
        // EN: [reactant] at equilibrium ≈ [reactant] initially / the change <i>x</i> is ignored in (initial − <i>x</i>).
        "平衡時的 [反應物] ≈ 初始的 [反應物]／在（初始 − <i>x</i>）中忽略變化量 <i>x</i>。",
        // EN: Because K is very small the reaction hardly proceeds, so <i>x</i> is negligible compared with the initial value (for example less than 5 %).
        "因為 K 非常小，反應幾乎不進行，所以 <i>x</i> 與初始值相比可以忽略（例如少於 5 %）。",
      ],
    },

    // ── r2-3-q045 · order · exam · AHL · Reactivity 2.3.6 · 1 mark
    "r2-3-q045": {
      // EN: <p>You are given the initial amounts of all species, the volume of the vessel and the equilibrium amount of one product. Put the steps for calculating K in order.</p>
      stem: "<p>題目給你所有物質的初始量、容器的體積，以及一種生成物的平衡量。把計算 K 的步驟按次序排列。</p>",
      options: [
        // EN: Write the balanced equation and the K expression.
        "寫出配平的方程式和 K 表達式。",
        // EN: Enter the initial amount of every species.
        "填入每種物質的初始量。",
        // EN: Use the known equilibrium amount and the mole ratio to find the change for every species.
        "用已知的平衡量和摩爾比，求出每種物質的變化量。",
        // EN: Find each equilibrium amount: initial amount + change.
        "求出每個平衡量：初始量 + 變化量。",
        // EN: Divide each equilibrium amount by the volume to get concentrations.
        "把每個平衡量除以體積，得出濃度。",
        // EN: Substitute the equilibrium concentrations into the K expression.
        "把平衡濃度代入 K 表達式。",
      ],
      hints: [
        // EN: You cannot fill in the “Change” row until you know the initial row and one equilibrium value.
        "在知道初始量一行和一個平衡值之前，你無法填寫「變化量」一行。",
        // EN: Concentrations come last, just before you substitute.
        "濃度最後才求，就在代入之前。",
      ],
      // EN: <p>Equation and expression → Initial row → Change row (from the known value and the ratio) → Equilibrium row → divide by volume → substitute into K.</p>
      solution: "<p>方程式和表達式 → 初始量一行 → 變化量一行（由已知值和比例求出）→ 平衡量一行 → 除以體積 → 代入 K。</p>",
    },

    // ── r2-3-q046 · mcq · foundation · AHL · Reactivity 2.3.7 · 1 mark
    "r2-3-q046": {
      // EN: <p>For a reaction at 298 K, Δ<i>G</i>° is negative. What can be deduced about <i>K</i> at 298 K?</p>
      stem: "<p>某反應在 298 K 時 Δ<i>G</i>° 為負。可以推斷 298 K 時的 <i>K</i> 怎樣？</p>",
      options: [
        // EN: K &gt; 1
        "K &gt; 1",
        // EN: K &lt; 0
        "K &lt; 0",
        // EN: K = 0
        "K = 0",
        // EN: 0 &lt; K &lt; 1
        "0 &lt; K &lt; 1",
      ],
      hints: [
        // EN: Rearrange: ln K = −ΔG° ÷ RT. If ΔG° is negative, what is the sign of ln K?
        "整理：ln K = −ΔG° ÷ RT。如果 ΔG° 是負數，ln K 的正負號是甚麼？",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span></div><p>With ΔG° negative, ln K is positive, so K &gt; 1: products are favoured at equilibrium.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span></div><p>ΔG° 為負，ln K 為正，所以 K &gt; 1：平衡時偏向生成物。</p>",
      misconception: {
        // EN (option B): K is a ratio of concentrations, so it can never be negative. The sign of ΔG° decides whether K is bigger or smaller than 1.
        "1": "K 是濃度的比值，所以永遠不會是負數。ΔG° 的正負決定 K 比 1 大還是小。",
        // EN (option C): K = 0 would mean no product at all. In ΔG° = −RT ln K, K = 1 corresponds to ΔG° = 0.
        "2": "K = 0 表示完全沒有生成物。在 ΔG° = −RT ln K 中，K = 1 對應 ΔG° = 0。",
        // EN (option D): This is the case for a positive ΔG°: then ln K is negative.
        "3": "這是 ΔG° 為正的情況：這時 ln K 是負數。",
      },
    },

    // ── r2-3-q047 · numeric · exam · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q047": {
      // EN: <p>For a reaction, Δ<i>G</i>° = −20.0 <span class="unit">kJ mol-1</span> at 298 K. Calculate the equilibrium constant, <i>K</i>, at 298 K. (Use the data booklet.)</p>
      stem: "<p>某反應在 298 K 時 Δ<i>G</i>° = −20.0 <span class=\"unit\">kJ mol-1</span>。計算 298 K 時的平衡常數 <i>K</i>。（使用數據手冊。）</p>",
      hints: [
        // EN: ΔG° = −RT ln K, with R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. So ΔG° must be in J mol<sup>−1</sup>.
        "ΔG° = −RT ln K，R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>。所以 ΔG° 必須用 J mol<sup>−1</sup>。",
        // EN: ln K = 20 000 ÷ (8.31 × 298) = 8.08. Then K = e<sup>8.08</sup>.
        "ln K = 20 000 ÷ (8.31 × 298) = 8.08。然後 K = e<sup>8.08</sup>。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span> = <span class="frac"><span>−(−20 000)</span><span>8.31 × 298</span></span> = 8.076</div><div class="worked__math"><i>K</i> = e<sup>8.076</sup> = <strong>3.22 × 10<sup>3</sup></strong></div><p data-i18n="both">Exam tip: convert kJ to J before you substitute. Using −20.0 with R = 8.31 gives K ≈ 1.01, which is wrong.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span> = <span class=\"frac\"><span>−(−20 000)</span><span>8.31 × 298</span></span> = 8.076</div><div class=\"worked__math\"><i>K</i> = e<sup>8.076</sup> = <strong>3.22 × 10<sup>3</sup></strong></div><p data-i18n=\"both\">考試提示：代入前要把 kJ 換算成 J。把 −20.0 與 R = 8.31 一起使用，會得出 K ≈ 1.01，這是錯的。</p>",
    },

    // ── r2-3-q048 · numeric · exam · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q048": {
      // EN: <p>An equilibrium has <i>K</i> = 1.8 × 10<sup>−5</sup> at 298 K. Calculate Δ<i>G</i>° for the reaction at 298 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>某平衡在 298 K 時 <i>K</i> = 1.8 × 10<sup>−5</sup>。計算該反應在 298 K 時的 Δ<i>G</i>°，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: ΔG° = −RT ln K. ln(1.8 × 10<sup>−5</sup>) is negative.
        "ΔG° = −RT ln K。ln(1.8 × 10<sup>−5</sup>) 是負數。",
        // EN: −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) gives an answer in J mol<sup>−1</sup>. Divide by 1000.
        "−8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) 得出的答案以 J mol<sup>−1</sup> 為單位。除以 1000。",
      ],
      // EN: <div class="worked__math">ln(1.8 × 10<sup>−5</sup>) = −10.925</div><div class="worked__math">Δ<i>G</i>° = −8.31 × 298 × (−10.925) = +27 055 J mol<sup>−1</sup></div><div class="worked__math">Δ<i>G</i>° = <strong>+27.1 <span class="unit">kJ mol-1</span></strong></div><p>K &lt; 1, so ΔG° must be positive: a useful check on the sign.</p>
      solution: "<div class=\"worked__math\">ln(1.8 × 10<sup>−5</sup>) = −10.925</div><div class=\"worked__math\">Δ<i>G</i>° = −8.31 × 298 × (−10.925) = +27 055 J mol<sup>−1</sup></div><div class=\"worked__math\">Δ<i>G</i>° = <strong>+27.1 <span class=\"unit\">kJ mol-1</span></strong></div><p>K &lt; 1，所以 ΔG° 必須是正數：這是檢查正負號的好方法。</p>",
    },

    // ── r2-3-q049 · numeric · challenge · AHL · Reactivity 2.3.7 · 3 marks
    "r2-3-q049": {
      // EN: <p>For a gas-phase reaction, Δ<i>H</i>° = −45.0 <span class="unit">kJ mol-1</span> and Δ<i>S</i>° = −120 <span class="unit">J K-1 mol-1</span>. Assume these do not change with temperature. Calculate <i>K</i> at 400 K.</p>
      stem: "<p>某氣相反應的 Δ<i>H</i>° = −45.0 <span class=\"unit\">kJ mol-1</span>，Δ<i>S</i>° = −120 <span class=\"unit\">J K-1 mol-1</span>。假設它們不隨溫度改變。計算 400 K 時的 <i>K</i>。</p>",
      hints: [
        // EN: First find ΔG° at 400 K with ΔG° = ΔH° − TΔS° (Reactivity 1.4). Watch the units of ΔS°.
        "先用 ΔG° = ΔH° − TΔS° 求 400 K 時的 ΔG°（Reactivity 1.4）。留意 ΔS° 的單位。",
        // EN: ΔG° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>. Then ln K = −3000 ÷ (8.31 × 400).
        "ΔG° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>。然後 ln K = −3000 ÷ (8.31 × 400)。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup></div><div class="worked__math">ln <i>K</i> = <span class="frac"><span>−3000</span><span>8.31 × 400</span></span> = −0.9025</div><div class="worked__math"><i>K</i> = e<sup>−0.9025</sup> = <strong>0.41</strong></div><p>Although the reaction is exothermic, the entropy decrease makes ΔG° positive at 400 K, so K &lt; 1.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup></div><div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−3000</span><span>8.31 × 400</span></span> = −0.9025</div><div class=\"worked__math\"><i>K</i> = e<sup>−0.9025</sup> = <strong>0.41</strong></div><p>雖然反應是放熱的，但熵減小使 400 K 時的 ΔG° 為正，所以 K &lt; 1。</p>",
    },

    // ── r2-3-q050 · mcq · exam · AHL · Reactivity 2.3.7 · 1 mark
    "r2-3-q050": {
      // EN: <p>For a reaction at 298 K, Δ<i>G</i>° = +10.0 <span class="unit">kJ mol-1</span>. What is the value of <i>K</i>?</p>
      stem: "<p>某反應在 298 K 時 Δ<i>G</i>° = +10.0 <span class=\"unit\">kJ mol-1</span>。<i>K</i> 的值是多少？</p>",
      options: [
        // EN: 0.996
        "0.996",
        // EN: 9.16 × 10<sup>−5</sup>
        "9.16 × 10<sup>−5</sup>",
        // EN: 56.7
        "56.7",
        // EN: 0.0176
        "0.0176",
      ],
      hints: [
        // EN: ln K = −ΔG° ÷ RT, with ΔG° in J mol<sup>−1</sup>.
        "ln K = −ΔG° ÷ RT，ΔG° 用 J mol<sup>−1</sup>。",
        // EN: ln K = −10 000 ÷ (8.31 × 298) = −4.04.
        "ln K = −10 000 ÷ (8.31 × 298) = −4.04。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−10 000</span><span>8.31 × 298</span></span> = −4.038</div><div class="worked__math"><i>K</i> = e<sup>−4.038</sup> = <strong>0.0176</strong></div>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−10 000</span><span>8.31 × 298</span></span> = −4.038</div><div class=\"worked__math\"><i>K</i> = e<sup>−4.038</sup> = <strong>0.0176</strong></div>",
      misconception: {
        // EN (option A): You used ΔG° in kJ with R in J. Convert +10.0 kJ mol<sup>−1</sup> to +10 000 J mol<sup>−1</sup> first.
        "0": "你把以 kJ 為單位的 ΔG° 與以 J 為單位的 R 一起用了。先把 +10.0 kJ mol<sup>−1</sup> 換算成 +10 000 J mol<sup>−1</sup>。",
        // EN (option B): You used 10<sup><i>x</i></sup> instead of e<sup><i>x</i></sup>. The equation uses the natural logarithm, ln.
        "1": "你用了 10<sup><i>x</i></sup> 而不是 e<sup><i>x</i></sup>。這條方程式用的是自然對數 ln。",
        // EN (option C): This is the value for ΔG° = −10.0 kJ mol<sup>−1</sup>. A positive ΔG° must give K &lt; 1.
        "2": "這是 ΔG° = −10.0 kJ mol<sup>−1</sup> 時的值。ΔG° 為正，K 必須小於 1。",
      },
    },

    // ── r2-3-q051 · short · challenge · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q051": {
      // EN: <p>For the reaction of hydrogen with oxygen to form water vapour at 298 K, Δ<i>G</i>° is very negative and <i>K</i> is enormous. Yet a mixture of the two gases can be kept at room temperature for years without any noticeable change.</p><p>Explain this observation. [2]</p>
      stem: "<p>氫與氧在 298 K 下反應生成水蒸氣，Δ<i>G</i>° 為很大的負數，<i>K</i> 極大。但這兩種氣體的混合物可以在室溫下存放多年，也沒有任何明顯變化。</p><p>解釋這個觀察結果。[2]</p>",
      hints: [
        // EN: Is K about “how far” or “how fast”?
        "K 說明的是「多遠」還是「多快」？",
        // EN: Link to Reactivity 2.2: what controls the rate?
        "聯繫 Reactivity 2.2：是甚麼控制速率？",
      ],
      // EN: <p>M1: a very negative ΔG° (very large K) tells you the products are strongly favoured at equilibrium, not how fast equilibrium is reached.</p><p>M2: the activation energy is large, so hardly any collisions at 298 K have enough energy. The rate is effectively zero until a spark or a catalyst is used.</p>
      solution: "<p>M1：ΔG° 為很大的負數（K 極大），說明平衡時強烈偏向生成物，而不是說明平衡達到得多快。</p><p>M2：活化能很大，所以在 298 K 時幾乎沒有碰撞有足夠的能量。在使用火花或催化劑之前，速率實際上是零。</p>",
      // EN: <p>ΔG° and K describe the position of equilibrium: they show that the products are hugely favoured. They say nothing about the rate. The activation energy is high, so at room temperature almost no collisions have enough energy to react, and the reaction is extremely slow. A spark or a catalyst provides the energy or an alternative pathway.</p>
      answer: "<p>ΔG° 和 K 描述平衡位置：它們顯示強烈偏向生成物。它們沒有說明速率。活化能很高，所以在室溫下幾乎沒有碰撞有足夠的能量反應，反應極慢。火花或催化劑提供能量或另一途徑。</p>",
      markscheme: [
        // EN: ΔG° / K tell you the position (extent) of equilibrium, not the rate / how fast it is reached.
        "ΔG° ／ K 說明平衡位置（程度），而不是速率／達到平衡的快慢。",
        // EN: The activation energy is high, so very few collisions at room temperature have E ≥ Ea: the rate is negligible.
        "活化能很高，所以在室溫下只有極少碰撞的 E ≥ Ea：速率可以忽略。",
      ],
    },

  }
});
