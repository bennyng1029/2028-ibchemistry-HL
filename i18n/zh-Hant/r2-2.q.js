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
      stem: "<p>以下哪項陳述定義<strong>反應速率</strong>？</p>",
      options: [
        // EN: The change in concentration of a particular reactant or product per unit time.
        "某一反應物或產物的濃度在單位時間內的變化。",
        // EN: The time taken for the reaction to finish.
        "反應完成所需的時間。",
        // EN: The change in the amount of product formed during the reaction.
        "反應期間所生成產物的量的變化。",
        // EN: The minimum energy that colliding particles need to react.
        "碰撞粒子要發生反應所需的最低能量。",
      ],
      hints: [
        // EN: A rate in everyday life is “how much per second”. What changes in a reaction?
        "日常生活中的速率是「每秒多少」。在反應中，甚麼在改變？",
        // EN: The guide uses concentration of a reactant or product.
        "指南使用的是反應物或產物的濃度。",
      ],
      // EN: <p>Rate of reaction = change in concentration of a reactant or product ÷ time taken. Its usual unit is <span class="unit">mol dm-3 s-1</span>.</p>
      solution: "<p>反應速率 = 某一反應物或產物的濃度變化 ÷ 所需時間。常用單位是 <span class=\"unit\">mol dm-3 s-1</span>。</p>",
      misconception: {
        // EN (option B): A time is not a rate. A longer time means a slower reaction, so time is related to 1 / rate, but the rate itself is a change per unit time.
        "1": "時間不是速率。時間越長，反應越慢，所以時間與 1 / 速率有關，但速率本身是單位時間內的變化。",
        // EN (option C): This misses “per unit time”. The same change could happen in one second or in one week. Rate always divides by time.
        "2": "這個答案沒有「單位時間」。同樣的變化可以在一秒內發生，也可以在一星期內發生。速率一定要除以時間。",
        // EN (option D): That is the activation energy, Ea. It helps to explain the rate but it is not the rate.
        "3": "這是活化能 Ea。它有助解釋速率，但不是速率。",
      },
    },

    // ── r2-2-q002 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q002": {
      // EN: <p>Concentration is measured in <span class="unit">mol dm-3</span> and time in <span class="unit">s</span>. What is the unit of rate of reaction?</p>
      stem: "<p>濃度以 <span class=\"unit\">mol dm-3</span> 量度，時間以 <span class=\"unit\">s</span> 量度。反應速率的單位是甚麼？</p>",
      options: [
        // EN: <span class="unit">mol dm-3 s-1</span>
        "<span class=\"unit\">mol dm-3 s-1</span>",
        // EN: <span class="unit">mol dm-3</span>
        "<span class=\"unit\">mol dm-3</span>",
        // EN: <span class="unit">mol-1 dm3 s</span>
        "<span class=\"unit\">mol-1 dm3 s</span>",
        // EN: <span class="unit">mol dm-3 s</span>
        "<span class=\"unit\">mol dm-3 s</span>",
      ],
      hints: [
        // EN: Rate = Δ(concentration) ÷ Δ(time).
        "速率 = Δ(濃度) ÷ Δ(時間)。",
        // EN: Divide the units in the same way.
        "單位也照同樣方式相除。",
      ],
      // EN: <p>Rate = Δ[ ] / Δ<i>t</i>, so the unit is <span class="unit">mol dm-3</span> ÷ <span class="unit">s</span> = <span class="unit">mol dm-3 s-1</span>.</p>
      solution: "<p>速率 = Δ[ ] / Δ<i>t</i>，所以單位是 <span class=\"unit\">mol dm-3</span> ÷ <span class=\"unit\">s</span> = <span class=\"unit\">mol dm-3 s-1</span>。</p>",
      misconception: {
        // EN (option B): This is the unit of concentration. A rate is a concentration divided by a time, so it needs s<sup>−1</sup>.
        "1": "這是濃度的單位。速率是濃度除以時間，所以要有 s<sup>−1</sup>。",
        // EN (option C): This is the unit of time ÷ concentration: the ratio is upside down.
        "2": "這是時間 ÷ 濃度的單位：比值顛倒了。",
        // EN (option D): This is concentration × time. Rate divides by time, so the power of s is −1.
        "3": "這是濃度 × 時間。速率要除以時間，所以 s 的指數是 −1。",
      },
    },

    // ── r2-2-q003 · numeric · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q003": {
      // EN: <p>In a reaction in solution, the concentration of a reactant falls from 0.160 <span class="unit">mol dm-3</span> to 0.112 <span class="unit">mol dm-3</span> in the first 50.0 <span class="unit">s</span>.</p><p>Calculate the average rate of reaction over this time, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>在溶液中的某反應裏，某反應物的濃度在最初的 50.0 <span class=\"unit\">s</span> 內由 0.160 <span class=\"unit\">mol dm-3</span> 降至 0.112 <span class=\"unit\">mol dm-3</span>。</p><p>計算 (calculate) 這段時間內的平均反應速率，以 <span class=\"unit\">mol dm-3 s-1</span> 表示。</p>",
      hints: [
        // EN: Find the change in concentration first. Ignore the minus sign: a rate is given as a positive value.
        "先求出濃度的變化。不用理會負號：速率以正值表示。",
        // EN: Divide the change by 50.0 s.
        "把變化量除以 50.0 s。",
      ],
      // EN: <div class="worked__math">Δ[reactant] = 0.160 − 0.112 = 0.048 <span class="unit">mol dm-3</span></div><div class="worked__math">average rate = 0.048 <span class="unit">mol dm-3</span> / 50.0 <span class="unit">s</span> = <b>9.6 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span></b></div>
      solution: "<div class=\"worked__math\">Δ[反應物] = 0.160 − 0.112 = 0.048 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">平均速率 = 0.048 <span class=\"unit\">mol dm-3</span> / 50.0 <span class=\"unit\">s</span> = <b>9.6 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div>",
    },

    // ── r2-2-q004 · multi · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q004": {
      // EN: <p>Marble chips react with dilute hydrochloric acid in an open conical flask:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Which measurements could be used to follow the rate of this reaction? Select <strong>all</strong> that apply.</p>
      stem: "<p>大理石粒在開口錐形瓶內與稀鹽酸反應：</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>以下哪些量度可用來追蹤這個反應的速率？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: The mass of the flask and its contents, read on a balance at regular times.
        "每隔一段時間，用天平讀出燒瓶及內容物的質量。",
        // EN: The volume of gas collected in a gas syringe at regular times.
        "每隔一段時間，讀出氣體注射器所收集的氣體體積。",
        // EN: The pH of the solution at regular times.
        "每隔一段時間，量度溶液的 pH。",
        // EN: The absorbance of the solution in a colorimeter at regular times.
        "每隔一段時間，用比色計量度溶液的吸光度。",
      ],
      hints: [
        // EN: A property can be used only if it changes as the reaction goes on.
        "只有在反應過程中會改變的性質，才可以使用。",
        // EN: Which substances leave the flask, and which are used up? Is anything coloured?
        "哪些物質離開燒瓶？哪些被消耗？有沒有物質帶有顏色？",
      ],
      // EN: <p>Carbon dioxide escapes, so the mass falls (balance) and the gas can be collected (syringe). Acid is used up, so the pH rises. No species is coloured, so colorimetry does not work for this reaction.</p>
      solution: "<p>二氧化碳逸出，所以質量下降（用天平），而氣體也可以收集（用注射器）。酸被消耗，所以 pH 上升。沒有任何物種帶有顏色，所以這個反應不能用比色法。</p>",
      misconception: {
        // EN (option D): A colorimeter needs a coloured reactant or product. Every substance here is colourless, so the absorbance does not change.
        "3": "比色計需要有顏色的反應物或產物。這裏所有物質都是無色的，所以吸光度不會改變。",
      },
    },

    // ── r2-2-q005 · numeric · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q005": {
      // EN: <p>A student plots the volume of oxygen collected against time for the decomposition of hydrogen peroxide. A tangent drawn to the curve at <i>t</i> = 40 <span class="unit">s</span> passes through the points (0 <span class="unit">s</span>, 14 <span class="unit">cm3</span>) and (100 <span class="unit">s</span>, 79 <span class="unit">cm3</span>).</p><p>Calculate the rate of reaction at 40 <span class="unit">s</span>, in <span class="unit">cm3 s-1</span>.</p>
      stem: "<p>某學生為過氧化氫的分解，繪出所收集氧氣的體積對時間的圖。在 <i>t</i> = 40 <span class=\"unit\">s</span> 對曲線所畫的切線，通過 (0 <span class=\"unit\">s</span>, 14 <span class=\"unit\">cm3</span>) 和 (100 <span class=\"unit\">s</span>, 79 <span class=\"unit\">cm3</span>) 兩點。</p><p>計算 (calculate) 40 <span class=\"unit\">s</span> 時的反應速率，以 <span class=\"unit\">cm3 s-1</span> 表示。</p>",
      hints: [
        // EN: The rate at an instant is the gradient of the tangent at that time.
        "某一時刻的速率是該時刻切線的斜率。",
        // EN: Gradient = change in volume ÷ change in time, using the two points on the tangent (not points on the curve).
        "斜率 = 體積變化 ÷ 時間變化，要用切線上的兩點（不是曲線上的點）。",
      ],
      // EN: <div class="worked__math">gradient = (79 − 14) <span class="unit">cm3</span> / (100 − 0) <span class="unit">s</span></div><div class="worked__math">rate at 40 s = 65 / 100 = <b>0.65 <span class="unit">cm3 s-1</span></b></div><p>Markschemes accept a range for a gradient read from a sketch, but the unit is required when it is asked for.</p>
      solution: "<div class=\"worked__math\">斜率 = (79 − 14) <span class=\"unit\">cm3</span> / (100 − 0) <span class=\"unit\">s</span></div><div class=\"worked__math\">40 s 時的速率 = 65 / 100 = <b>0.65 <span class=\"unit\">cm3 s-1</span></b></div><p>評分準則接受從草圖讀出的斜率有一段範圍，但題目要求時，必須寫出單位。</p>",
    },

    // ── r2-2-q006 · mcq · exam · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q006": {
      // EN: <p>A graph shows the mass lost from a flask against time during a reaction. How is the <strong>initial rate</strong> found from the graph?</p>
      stem: "<p>圖中顯示某反應期間，燒瓶損失的質量對時間。怎樣從圖中求出<strong>初速率</strong>？</p>",
      options: [
        // EN: The gradient of a tangent drawn to the curve at <i>t</i> = 0.
        "在 <i>t</i> = 0 對曲線所畫切線的斜率。",
        // EN: Total mass lost ÷ total time for the reaction.
        "損失的總質量 ÷ 反應的總時間。",
        // EN: The mass lost when the curve becomes horizontal.
        "曲線變成水平時損失的質量。",
        // EN: The mass lost at the first reading ÷ the time of the first reading.
        "第一個讀數時損失的質量 ÷ 第一個讀數的時間。",
      ],
      hints: [
        // EN: The rate at one instant is a gradient at one point.
        "某一時刻的速率是某一點上的斜率。",
        // EN: Which line touches the curve at exactly t = 0?
        "哪一條線剛好在 t = 0 與曲線相切？",
      ],
      // EN: <p>Draw a tangent to the curve at <i>t</i> = 0 and calculate its gradient. That is the initial rate, here in <span class="unit">g s-1</span>.</p>
      solution: "<p>在 <i>t</i> = 0 對曲線畫切線，並計算它的斜率。這就是初速率，這裏的單位是 <span class=\"unit\">g s-1</span>。</p>",
      misconception: {
        // EN (option B): This is the average rate over the whole reaction. The reaction slows down, so the average is much lower than the starting rate.
        "1": "這是整個反應的平均速率。反應會減慢，所以平均速率遠低於起初的速率。",
        // EN (option C): This is the final reading. It tells you how much product formed (set by the limiting reactant), not how fast.
        "2": "這是最後的讀數。它告訴你生成了多少產物（由限量反應物決定），而不是反應有多快。",
        // EN (option D): This is an average over the first interval. The rate is already falling during that time, so it underestimates the initial rate; the tangent at t = 0 does not.
        "3": "這是最初一段時間內的平均速率。這段時間內速率已在下降，所以會低估初速率；t = 0 時的切線則不會。",
      },
    },

    // ── r2-2-q007 · numeric · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q007": {
      // EN: <p>Bromate(V) ions react with bromide ions in acid:</p><p><span class="chem">BrO3^- (aq) + 5Br^- (aq) + 6H^+ (aq) -> 3Br2(aq) + 3H2O(l)</span></p><p>At one moment the concentration of <span class="chem">BrO3^-</span> is falling at 2.4 × 10<sup>−5</sup> <span class="unit">mol dm-3 s-1</span>. Calculate the rate at which the concentration of bromine is increasing, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>溴酸(V)根離子在酸性溶液中與溴離子反應：</p><p><span class=\"chem\">BrO3^- (aq) + 5Br^- (aq) + 6H^+ (aq) -> 3Br2(aq) + 3H2O(l)</span></p><p>在某一刻，<span class=\"chem\">BrO3^-</span> 的濃度以 2.4 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span> 的速率下降。計算 (calculate) 溴濃度上升的速率，以 <span class=\"unit\">mol dm-3 s-1</span> 表示。</p>",
      hints: [
        // EN: Use the mole ratio in the equation: 1 <span class="chem">BrO3^-</span> gives 3 <span class="chem">Br2</span>.
        "利用方程式中的摩爾比：1 <span class=\"chem\">BrO3^-</span> 生成 3 <span class=\"chem\">Br2</span>。",
        // EN: Br<sub>2</sub> forms three times as fast as <span class="chem">BrO3^-</span> is used up.
        "Br<sub>2</sub> 的生成速率是 <span class=\"chem\">BrO3^-</span> 消耗速率的三倍。",
      ],
      // EN: <div class="worked__math">rate of formation of Br<sub>2</sub> = 3 × 2.4 × 10<sup>−5</sup></div><div class="worked__math">= <b>7.2 × 10<sup>−5</sup> <span class="unit">mol dm-3 s-1</span></b></div><p>This is why a rate is always stated for a <em>particular</em> reactant or product.</p>
      solution: "<div class=\"worked__math\">Br<sub>2</sub> 的生成速率 = 3 × 2.4 × 10<sup>−5</sup></div><div class=\"worked__math\">= <b>7.2 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div><p>這就是為甚麼速率必須指明是針對<em>某一</em>反應物或產物。</p>",
    },

    // ── r2-2-q008 · order · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q008": {
      // EN: <p>Put these steps in order to find the rate of reaction at a chosen time from a table of volume–time data.</p>
      stem: "<p>把以下步驟排列次序，以便從體積對時間的數據表求出所選時間的反應速率。</p>",
      options: [
        // EN: Plot volume against time and draw a smooth curve of best fit.
        "繪出體積對時間的圖，並畫一條平滑的最佳擬合曲線。",
        // EN: Mark the point on the curve at the chosen time.
        "在曲線上標出所選時間的點。",
        // EN: Draw a straight line that touches the curve at that point and follows its direction.
        "畫一條在該點與曲線相接觸、方向與曲線一致的直線。",
        // EN: Read the coordinates of two points far apart on the straight line.
        "在直線上讀出兩個相距很遠的點的坐標。",
        // EN: Divide the change in volume by the change in time and give the unit.
        "把體積的變化除以時間的變化，並寫出單位。",
      ],
      hints: [
        // EN: You cannot draw a tangent until there is a curve.
        "沒有曲線，就不能畫切線。",
        // EN: Points far apart on the line make the gradient more precise.
        "直線上相距很遠的兩點，可使斜率更精確。",
      ],
      // EN: <p>Curve of best fit → point at the chosen time → tangent → two well-separated points on the tangent → gradient = Δ<i>V</i> / Δ<i>t</i> in <span class="unit">cm3 s-1</span>.</p>
      solution: "<p>最佳擬合曲線 → 所選時間的點 → 切線 → 切線上兩個相距足夠遠的點 → 斜率 = Δ<i>V</i> / Δ<i>t</i>，單位是 <span class=\"unit\">cm3 s-1</span>。</p>",
    },

    // ── r2-2-q009 · short · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q009": {
      // EN: <p>A student adds marble chips to acid in a conical flask, then puts in the bung that leads to a gas syringe and starts the timer.</p><p>Identify one source of systematic error in this method and state its effect on the measured initial rate.</p>
      stem: "<p>某學生把大理石粒加入錐形瓶內的酸中，然後塞上連接氣體注射器的塞子，並開始計時。</p><p>指出 (identify) 這個方法中的一個系統誤差，並寫出 (state) 它對所量度的初速率的影響。</p>",
      hints: [
        // EN: Systematic errors push every reading the same way.
        "系統誤差使每個讀數都偏向同一方向。",
        // EN: Think about the gas made in the first few seconds.
        "想一想最初幾秒內生成的氣體。",
      ],
      // EN: <p>Gas made before the bung goes in is never collected, so every volume reading is too small and the initial gradient is too shallow. Improvement: put the chips in a small tube inside the flask, seal it, then tip the flask to start the reaction.</p>
      solution: "<p>塞上塞子之前生成的氣體不會被收集，所以每個體積讀數都偏小，初始斜率也偏平緩。改善方法：把大理石粒放在瓶內的小試管中，封好瓶口，然後傾側燒瓶才開始反應。</p>",
      // EN: <p>Some carbon dioxide escapes before the bung is in place (or some carbon dioxide dissolves in the water), so less gas is recorded at each time and the measured initial rate is too low.</p>
      answer: "<p>有些二氧化碳在塞上塞子之前已經逸出（或有些二氧化碳溶於水中），所以每個時間記錄到的氣體較少，量度到的初速率偏低。</p>",
      markscheme: [
        // EN: A valid systematic error: gas lost before the bung is inserted / CO₂ dissolves in the solution / delay in starting the timer.
        "一個有效的系統誤差：在塞上塞子之前氣體已損失／CO₂ 溶於溶液中／開始計時時有延誤。",
        // EN: Correct direction of the effect: the volumes recorded are too small, so the measured initial rate is lower than the true value.
        "影響的方向正確：記錄到的體積偏小，所以量度到的初速率低於真實數值。",
      ],
    },

    // ── r2-2-q010 · mcq · foundation · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q010": {
      // EN: <p>According to collision theory, which collisions between reactant particles lead to a reaction?</p>
      stem: "<p>根據碰撞理論，反應物粒子之間哪些碰撞會導致反應？</p>",
      options: [
        // EN: Collisions with energy equal to or greater than the activation energy and the correct orientation.
        "能量等於或大於活化能，而且取向正確的碰撞。",
        // EN: Every collision.
        "每一次碰撞。",
        // EN: Collisions with energy equal to or greater than the activation energy.
        "能量等於或大於活化能的碰撞。",
        // EN: Collisions with the correct orientation.
        "取向正確的碰撞。",
      ],
      hints: [
        // EN: There are two conditions.
        "有兩個條件。",
      ],
      // EN: <p>A successful collision has <b>both</b> energy ≥ Ea <b>and</b> the proper orientation (collision geometry).</p>
      solution: "<p>有效碰撞<b>既</b>要有能量 ≥ Ea，<b>又</b>要有適當的取向（碰撞的幾何排布）。</p>",
      misconception: {
        // EN (option B): In a gas at room temperature there are billions of collisions per second for each particle. If all of them worked, every reaction would be over almost at once.
        "1": "在室溫的氣體中，每個粒子每秒有數以十億計的碰撞。如果每一次都有效，所有反應幾乎會立刻完成。",
        // EN (option C): Energy is needed, but a fast collision at the wrong end of a molecule still does not break and make the right bonds.
        "2": "需要能量，但即使碰撞很快，如果撞在分子錯誤的一端，仍然不能斷開和形成正確的化學鍵。",
        // EN (option D): Orientation is needed, but a gentle collision with the right geometry does not have enough energy to break bonds.
        "3": "需要正確的取向，但幾何排布正確而力度輕微的碰撞，能量不足以使化學鍵斷裂。",
      },
    },

    // ── r2-2-q011 · mcq · foundation · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q011": {
      // EN: <p>Which change doubles the average kinetic energy of the particles in a sample of gas?</p>
      stem: "<p>下列哪項改變會使氣體樣本中粒子的平均動能加倍？</p>",
      options: [
        // EN: Heating it from 20 °C to 40 °C.
        "把氣體由 20 °C 加熱至 40 °C。",
        // EN: Doubling the pressure at constant temperature.
        "在溫度不變下，把壓強加倍。",
        // EN: Heating it from 200 K to 400 K.
        "把氣體由 200 K 加熱至 400 K。",
        // EN: Heating it from 100 °C to 200 °C.
        "把氣體由 100 °C 加熱至 200 °C。",
      ],
      hints: [
        // EN: Kinetic energy is proportional to absolute temperature.
        "動能與絕對溫度成正比。",
        // EN: Convert each option to kelvin.
        "把每個選項換算為開爾文。",
      ],
      // EN: <p>Average kinetic energy ∝ <i>T</i> in kelvin. Only 200 K → 400 K doubles <i>T</i>.</p>
      solution: "<p>平均動能 ∝ 以開爾文表示的 <i>T</i>。只有 200 K → 400 K 使 <i>T</i> 加倍。</p>",
      misconception: {
        // EN (option A): Average kinetic energy is proportional to the temperature in kelvin. 20 °C to 40 °C is 293 K to 313 K, an increase of only about 7 %.
        "0": "平均動能與以開爾文表示的溫度成正比。20 °C 至 40 °C 是 293 K 至 313 K，只增加約 7 %。",
        // EN (option B): At constant temperature the average kinetic energy is unchanged. More pressure means the particles are closer together, not faster.
        "1": "溫度不變時，平均動能不變。壓強增大，表示粒子靠得更近，而不是更快。",
        // EN (option D): In kelvin this is 373 K to 473 K, about 27 % more, not double. Always convert to kelvin.
        "3": "換算為開爾文，這是由 373 K 升至 473 K，增加約 27 %，不是加倍。一定要換算為開爾文。",
      },
    },

    // ── r2-2-q012 · numeric · exam · SL · Reactivity 2.2.2 · 2 marks
    "r2-2-q012": {
      // EN: <p>A gas is at 25.0 °C. To what temperature, in °C, must it be heated to double the average kinetic energy of its particles?</p>
      stem: "<p>某氣體的溫度是 25.0 °C。要使它的粒子的平均動能加倍，必須把它加熱至多少 °C？</p>",
      hints: [
        // EN: Convert 25.0 °C to kelvin by adding 273.15.
        "加上 273.15，把 25.0 °C 換算為開爾文。",
        // EN: Double the kelvin temperature, then convert back to °C.
        "把開爾文溫度加倍，再換算回 °C。",
      ],
      // EN: <div class="worked__math"><i>T</i> = 25.0 + 273.15 = 298.15 K</div><div class="worked__math">2 × 298.15 = 596.3 K</div><div class="worked__math">596.3 − 273.15 = <b>323 °C</b></div><p>Not 50.0 °C: doubling the Celsius number does not double the kinetic energy.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = 25.0 + 273.15 = 298.15 K</div><div class=\"worked__math\">2 × 298.15 = 596.3 K</div><div class=\"worked__math\">596.3 − 273.15 = <b>323 °C</b></div><p>不是 50.0 °C：把攝氏數值加倍，並不會使動能加倍。</p>",
    },

    // ── r2-2-q013 · mcq · exam · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q013": {
      // EN: <p>In the reaction <span class="chem">NO(g) + O3(g) -> NO2(g) + O2(g)</span>, a new bond forms between the N atom of NO and an <em>end</em> O atom of O<sub>3</sub>.</p><p>All four collisions below have energy greater than Ea. Which one is most likely to lead to reaction?</p>
      stem: "<p>在反應 <span class=\"chem\">NO(g) + O3(g) -> NO2(g) + O2(g)</span> 中，NO 的 N 原子與 O<sub>3</sub> 的<em>末端</em> O 原子之間形成新鍵。</p><p>以下四種碰撞的能量都大於 Ea。哪一種最有可能導致反應？</p>",
      options: [
        // EN: The O atom of NO strikes the central O atom of O<sub>3</sub>.
        "NO 的 O 原子撞向 O<sub>3</sub> 的中央 O 原子。",
        // EN: The N atom of NO strikes an end O atom of O<sub>3</sub>.
        "NO 的 N 原子撞向 O<sub>3</sub> 的末端 O 原子。",
        // EN: The O atom of NO strikes an end O atom of O<sub>3</sub>.
        "NO 的 O 原子撞向 O<sub>3</sub> 的末端 O 原子。",
        // EN: The N atom of NO strikes the central O atom of O<sub>3</sub>.
        "NO 的 N 原子撞向 O<sub>3</sub> 的中央 O 原子。",
      ],
      hints: [
        // EN: Read which two atoms form the new bond.
        "看看是哪兩個原子形成新鍵。",
        // EN: Those two atoms must meet.
        "這兩個原子必須相遇。",
      ],
      // EN: <p>The collision must bring together the atoms that form the new bond: the N atom of NO and an end O atom of O<sub>3</sub>. This is collision geometry (orientation).</p>
      solution: "<p>碰撞必須使形成新鍵的原子相遇：即 NO 的 N 原子和 O<sub>3</sub> 的末端 O 原子。這就是碰撞的幾何排布（取向）。</p>",
      misconception: {
        // EN (option A): Neither of the atoms that must bond is involved. Enough energy is not enough if the geometry is wrong.
        "0": "要成鍵的兩個原子都沒有參與。幾何排布錯誤的話，能量足夠也沒有用。",
        // EN (option C): The O end of NO is facing O<sub>3</sub>, so the N atom cannot form the new bond.
        "2": "NO 的 O 端正對着 O<sub>3</sub>，所以 N 原子不能形成新鍵。",
        // EN (option D): The central O atom of O<sub>3</sub> is not the atom that is transferred. The N atom must meet an end O atom.
        "3": "O<sub>3</sub> 的中央 O 原子不是被轉移的原子。N 原子必須與末端的 O 原子相遇。",
      },
    },

    // ── r2-2-q014 · short · exam · SL · Reactivity 2.2.2 · 2 marks
    "r2-2-q014": {
      // EN: <p>Explain why only a small fraction of collisions between reactant molecules in a gas lead to a reaction.</p>
      stem: "<p>解釋 (explain) 為甚麼氣體中反應物分子之間，只有一小部分的碰撞會導致反應。</p>",
      hints: [
        // EN: There are two reasons. One is about energy and one is about geometry.
        "有兩個原因，一個關於能量，一個關於幾何排布。",
      ],
      // EN: <p>A successful collision needs energy ≥ Ea and the right orientation. Most collisions fail at least one of these.</p>
      solution: "<p>有效碰撞需要能量 ≥ Ea 和正確的取向。大部分碰撞至少有一項不符合。</p>",
      // EN: <p>Most collisions have less energy than the activation energy, so bonds are not broken. Many collisions also have the wrong orientation (collision geometry), so the atoms that must bond do not meet.</p>
      answer: "<p>大部分碰撞的能量低於活化能，所以化學鍵不會斷裂。很多碰撞的取向（碰撞的幾何排布）也不正確，所以要成鍵的原子沒有相遇。</p>",
      markscheme: [
        // EN: Most collisions have energy less than the activation energy, Ea.
        "大部分碰撞的能量低於活化能 Ea。",
        // EN: Many collisions do not have the correct orientation / collision geometry.
        "很多碰撞沒有正確的取向／碰撞的幾何排布。",
      ],
    },

    // ── r2-2-q015 · mcq · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q015": {
      // EN: <p>Why does powdered calcium carbonate react faster with dilute acid than the same mass of large lumps?</p>
      stem: "<p>為甚麼碳酸鈣粉末與稀酸反應，比相同質量的大塊碳酸鈣快？</p>",
      options: [
        // EN: The powder has a larger surface area, so collisions with acid particles are more frequent.
        "粉末的表面積較大，所以與酸粒子的碰撞較頻密。",
        // EN: The particles in the powder have more kinetic energy.
        "粉末中粒子的動能較大。",
        // EN: The powder has a lower activation energy.
        "粉末的活化能較低。",
        // EN: The powder contains more moles of calcium carbonate.
        "粉末含有較多摩爾的碳酸鈣。",
      ],
      hints: [
        // EN: Only particles at the surface of a solid can be hit by acid particles.
        "只有固體表面的粒子才會被酸粒子撞到。",
      ],
      // EN: <p>Grinding exposes more surface. More particles of calcium carbonate can be hit at once, so the frequency of collisions with acid particles increases.</p>
      solution: "<p>研磨使更多表面暴露出來。同一時間有更多碳酸鈣粒子可被撞到，所以與酸粒子的碰撞頻率增加。</p>",
      misconception: {
        // EN (option B): The temperature is the same, so the average kinetic energy is the same.
        "1": "溫度相同，所以平均動能相同。",
        // EN (option C): Ea depends on the reaction pathway. Grinding does not change the pathway; only a catalyst does.
        "2": "Ea 取決於反應途徑。研磨不會改變反應途徑；只有催化劑才會。",
        // EN (option D): Same mass of the same substance means the same amount in moles.
        "3": "相同物質的質量相同，即物質的量（以 mol 計）相同。",
      },
    },

    // ── r2-2-q016 · mcq · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q016": {
      // EN: <p>The pressure of a mixture of reacting gases is increased by reducing its volume at constant temperature. Why does the rate increase?</p>
      stem: "<p>在溫度不變下，縮小體積以增加反應氣體混合物的壓強。為甚麼速率會上升？</p>",
      options: [
        // EN: The particles move faster.
        "粒子移動較快。",
        // EN: There are more particles per unit volume, so collisions are more frequent.
        "單位體積內的粒子較多，所以碰撞較頻密。",
        // EN: The activation energy decreases.
        "活化能下降。",
        // EN: A greater proportion of collisions have the correct orientation.
        "取向正確的碰撞所佔比例較大。",
      ],
      hints: [
        // EN: Higher pressure of a gas is like higher concentration of a solution.
        "氣體壓強較高，就如溶液濃度較高。",
      ],
      // EN: <p>The same particles are in a smaller volume, so the concentration is higher and collisions happen more often.</p>
      solution: "<p>相同的粒子處於較小的體積，所以濃度較高，碰撞也較頻密。</p>",
      misconception: {
        // EN (option A): The temperature is constant, so the particles have the same average speed.
        "0": "溫度不變，所以粒子的平均速率相同。",
        // EN (option C): Pressure does not change the reaction pathway, so Ea is unchanged.
        "2": "壓強不會改變反應途徑，所以 Ea 不變。",
        // EN (option D): The fraction of collisions with the correct orientation does not depend on how close together the particles are.
        "3": "取向正確的碰撞所佔的比例，與粒子靠得多近無關。",
      },
    },

    // ── r2-2-q017 · multi · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q017": {
      // EN: <p>Magnesium ribbon reacts with excess dilute hydrochloric acid. Which changes increase the initial rate? Select <strong>all</strong> that apply.</p>
      stem: "<p>鎂帶與過量的稀鹽酸反應。下列哪些改變會提高初速率？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: Using acid of higher concentration.
        "使用濃度較高的酸。",
        // EN: Warming the acid.
        "加熱酸。",
        // EN: Using magnesium powder instead of ribbon.
        "用鎂粉代替鎂帶。",
        // EN: Using a larger volume of the same acid.
        "使用較大體積的同一種酸。",
        // EN: Using a larger beaker.
        "使用較大的燒杯。",
      ],
      hints: [
        // EN: Ask for each change: is there a higher concentration, a larger surface, or higher temperature?
        "逐項問：濃度有沒有提高、表面積有沒有增大、溫度有沒有升高？",
      ],
      // EN: <p>Higher concentration, higher temperature and larger surface area all increase the rate. Volume of acid and beaker size do not change the concentration.</p>
      solution: "<p>濃度較高、溫度較高和表面積較大，都會提高速率。酸的體積和燒杯的大小不會改變濃度。</p>",
      misconception: {
        // EN (option D): More acid of the same concentration has the same number of acid particles per unit volume, so the collision frequency at the metal surface is unchanged.
        "3": "濃度相同的酸增多，單位體積內的酸粒子數目不變，所以金屬表面的碰撞頻率不變。",
        // EN (option E): The size of the container does not change the concentration of a solution or the surface area of the metal.
        "4": "容器的大小不會改變溶液的濃度，也不會改變金屬的表面積。",
      },
    },

    // ── r2-2-q018 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q018": {
      // EN: <p>Excess marble chips react with dilute hydrochloric acid and the gas is collected. The experiment is repeated with the same mass of marble as a powder and the same acid. How does the second volume–time curve compare with the first?</p>
      stem: "<p>過量的大理石粒與稀鹽酸反應，並收集氣體。實驗以相同質量的大理石粉末和相同的酸重複進行。第二條體積對時間曲線與第一條相比有何不同？</p>",
      options: [
        // EN: Steeper at the start; larger final volume.
        "起點較陡；最終體積較大。",
        // EN: Same gradient at the start; larger final volume.
        "起點斜率相同；最終體積較大。",
        // EN: Steeper at the start; same final volume.
        "起點較陡；最終體積相同。",
        // EN: Less steep at the start; same final volume.
        "起點較平緩；最終體積相同。",
      ],
      hints: [
        // EN: What sets the initial gradient? What sets the final volume?
        "甚麼決定起初的斜率？甚麼決定最終體積？",
        // EN: Which reactant is limiting?
        "哪一種反應物是限量反應物？",
      ],
      // EN: <p>Larger surface area → faster → steeper initial gradient. The acid is still limiting and its amount is unchanged → same final volume.</p>
      solution: "<p>表面積較大 → 反應較快 → 起初的斜率較陡。酸仍然是限量反應物，而且量不變 → 最終體積相同。</p>",
      misconception: {
        // EN (option A): The final volume is fixed by the limiting reactant. The acid is limiting and its amount is unchanged, so the same amount of gas forms.
        "0": "最終體積由限量反應物決定。酸是限量反應物，而且量不變，所以生成的氣體量相同。",
        // EN (option B): A larger surface area makes the reaction faster, so the initial gradient must change.
        "1": "表面積較大使反應較快，所以起初的斜率必然改變。",
        // EN (option D): Powder has a larger surface area, so the rate increases, not decreases.
        "3": "粉末的表面積較大，所以速率增加，而不是減少。",
      },
    },

    // ── r2-2-q019 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q019": {
      // EN: <p>Excess zinc reacts with 50.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> sulfuric acid and the hydrogen is collected. The experiment is repeated with 50.0 <span class="unit">cm3</span> of 0.500 <span class="unit">mol dm-3</span> sulfuric acid. How does the second curve compare with the first?</p>
      stem: "<p>過量的鋅與 50.0 <span class=\"unit\">cm3</span> 1.00 <span class=\"unit\">mol dm-3</span> 的硫酸反應，並收集氫氣。實驗改用 50.0 <span class=\"unit\">cm3</span> 0.500 <span class=\"unit\">mol dm-3</span> 的硫酸重複進行。第二條曲線與第一條相比有何不同？</p>",
      options: [
        // EN: Less steep at the start; same final volume.
        "起點較平緩；最終體積相同。",
        // EN: Same gradient at the start; half the final volume.
        "起點斜率相同；最終體積為一半。",
        // EN: Steeper at the start; half the final volume.
        "起點較陡；最終體積為一半。",
        // EN: Less steep at the start; half the final volume.
        "起點較平緩；最終體積為一半。",
      ],
      hints: [
        // EN: Work out the amount of acid in each run with n = CV.
        "用 n = CV 求出每次實驗中酸的量。",
        // EN: Concentration also controls the collision frequency.
        "濃度也控制碰撞頻率。",
      ],
      // EN: <p>Half the concentration → fewer collisions per unit time → shallower start. Half the amount of the limiting acid → half the final volume.</p>
      solution: "<p>濃度減半 → 單位時間內的碰撞較少 → 起點較平緩。限量的酸的量減半 → 最終體積減半。</p>",
      misconception: {
        // EN (option A): The acid is limiting, and there is now half as much acid in moles (same volume, half the concentration). So half as much hydrogen forms.
        "0": "酸是限量反應物，而現在酸的量（以 mol 計）只有一半（體積相同，濃度減半），所以生成的氫氣也只有一半。",
        // EN (option B): Lower concentration means less frequent collisions, so the initial gradient falls too.
        "1": "濃度較低，碰撞較不頻密，所以起初的斜率也會下降。",
        // EN (option C): Lower concentration slows the reaction; it cannot make it steeper.
        "2": "濃度較低會使反應減慢；不可能令曲線更陡。",
      },
    },

    // ── r2-2-q020 · short · exam · SL · Reactivity 2.2.3 · 3 marks
    "r2-2-q020": {
      // EN: <p>Explain, using collision theory, why the rate of a reaction increases when the temperature is increased.</p>
      stem: "<p>利用碰撞理論解釋 (explain) 為甚麼溫度升高時，反應速率會增加。</p>",
      hints: [
        // EN: There are two effects of temperature. Which is the bigger one?
        "溫度有兩種影響。哪一種影響較大？",
        // EN: Use the words “proportion” and “activation energy”.
        "使用「比例」和「活化能」這些詞語。",
      ],
      // EN: <p>Mention both: more frequent collisions, and a greater proportion with E ≥ Ea. “More collisions” alone, or “particles have more energy” alone, does not earn the key mark.</p>
      solution: "<p>兩點都要寫：碰撞較頻密，以及 E ≥ Ea 的碰撞所佔比例較大。只寫「碰撞較多」或只寫「粒子有較多能量」，得不到關鍵的一分。</p>",
      // EN: <p>At a higher temperature the particles have a greater average kinetic energy. A greater proportion of collisions have energy equal to or greater than the activation energy, so there are more successful collisions per unit time; this is the main reason. The particles also move faster, so collisions are more frequent.</p>
      answer: "<p>溫度較高時，粒子的平均動能較大。能量等於或大於活化能的碰撞所佔比例較大，所以單位時間內的有效碰撞較多；這是主要原因。粒子也移動得較快，所以碰撞較頻密。</p>",
      markscheme: [
        // EN: Particles have greater (average) kinetic energy / move faster.
        "粒子有較大的（平均）動能／移動較快。",
        // EN: A greater proportion / fraction of collisions (particles) have energy ≥ Ea.
        "能量 ≥ Ea 的碰撞（粒子）所佔的比例／分數較大。",
        // EN: Collisions are more frequent (more collisions per unit time); the Ea effect is the more important one.
        "碰撞較頻密（單位時間內的碰撞較多）；Ea 的影響較重要。",
      ],
    },

    // ── r2-2-q021 · short · exam · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q021": {
      // EN: <p>The gradient of a volume–time graph for a reaction decreases as time goes on. Explain why.</p>
      stem: "<p>某反應的體積對時間圖，其斜率隨時間推移而減小。解釋 (explain) 原因。</p>",
      hints: [
        // EN: What happens to the reactants as the reaction goes on?
        "隨着反應進行，反應物有甚麼變化？",
        // EN: Write “frequency of collisions”, not just “fewer collisions”.
        "要寫「碰撞的頻率」，不要只寫「碰撞較少」。",
      ],
      // EN: <p>Lower reactant concentration → fewer collisions per unit time → lower rate. The gradient is zero when the limiting reactant is used up.</p>
      solution: "<p>反應物濃度降低 → 單位時間內的碰撞較少 → 速率降低。限量反應物用完時，斜率為零。</p>",
      // EN: <p>The reactants are used up, so their concentration falls. The frequency of collisions (and so of successful collisions) decreases, so the rate decreases.</p>
      answer: "<p>反應物被消耗，所以它們的濃度下降。碰撞（以及有效碰撞）的頻率減少，所以速率下降。</p>",
      markscheme: [
        // EN: Concentration of reactant(s) decreases as they are used up.
        "反應物被消耗，所以它們的濃度下降。",
        // EN: Frequency of (successful) collisions decreases / fewer collisions per unit time.
        "（有效）碰撞的頻率下降／單位時間內的碰撞較少。",
      ],
    },

    // ── r2-2-q022 · numeric · exam · SL · Reactivity 2.2.3 · 3 marks
    "r2-2-q022": {
      // EN: <p>0.750 <span class="unit">g</span> of powdered calcium carbonate is added to 40.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid.</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the final volume of carbon dioxide, in <span class="unit">cm3</span>. Take the molar volume of a gas under the conditions of the experiment as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>把 0.750 <span class=\"unit\">g</span> 碳酸鈣粉末加入 40.0 <span class=\"unit\">cm3</span> 1.00 <span class=\"unit\">mol dm-3</span> 的鹽酸中。</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>計算 (calculate) 二氧化碳的最終體積，以 <span class=\"unit\">cm3</span> 表示。實驗條件下氣體的摩爾體積取 24.0 <span class=\"unit\">dm3 mol-1</span>。</p>",
      hints: [
        // EN: Find the amounts of CaCO<sub>3</sub> (<i>M</i> = 100.09 <span class="unit">g mol-1</span>) and HCl. Which is limiting?
        "求出 CaCO<sub>3</sub>（<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>）和 HCl 的量。哪一種是限量反應物？",
        // EN: The limiting reactant sets the amount of CO<sub>2</sub>. Then multiply by 24.0 <span class="unit">dm3 mol-1</span>.
        "限量反應物決定 CO<sub>2</sub> 的量。然後乘以 24.0 <span class=\"unit\">dm3 mol-1</span>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaCO<sub>3</sub>) = 0.750 / 100.09 = 0.0074933 mol</div><div class="worked__math"><i>n</i>(HCl) = 0.0400 × 1.00 = 0.0400 mol; needed: 2 × 0.0074933 = 0.0150 mol, so HCl is in excess</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 0.0074933 mol</div><div class="worked__math"><i>V</i> = 0.0074933 × 24.0 = 0.17984 dm<sup>3</sup> = <b>180 <span class="unit">cm3</span></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CaCO<sub>3</sub>) = 0.750 / 100.09 = 0.0074933 mol</div><div class=\"worked__math\"><i>n</i>(HCl) = 0.0400 × 1.00 = 0.0400 mol；所需：2 × 0.0074933 = 0.0150 mol，所以 HCl 過量</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 0.0074933 mol</div><div class=\"worked__math\"><i>V</i> = 0.0074933 × 24.0 = 0.17984 dm<sup>3</sup> = <b>180 <span class=\"unit\">cm3</span></b></div>",
    },

    // ── r2-2-q023 · order · exam · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q023": {
      // EN: <p>Marble reacts with hydrochloric acid. The acid is in excess in each run. Put the runs in order of initial rate, <strong>slowest first</strong>.</p>
      stem: "<p>大理石與鹽酸反應。每次實驗的酸都是過量的。把各次實驗按初速率排列次序，<strong>最慢的排在最前</strong>。</p>",
      options: [
        // EN: 1.0 g of large chips, 0.50 mol dm<sup>−3</sup> acid, 20 °C
        "1.0 g 大塊大理石，0.50 mol dm<sup>−3</sup> 的酸，20 °C",
        // EN: 1.0 g of large chips, 1.0 mol dm<sup>−3</sup> acid, 20 °C
        "1.0 g 大塊大理石，1.0 mol dm<sup>−3</sup> 的酸，20 °C",
        // EN: 1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 20 °C
        "1.0 g 粉末，1.0 mol dm<sup>−3</sup> 的酸，20 °C",
        // EN: 1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 40 °C
        "1.0 g 粉末，1.0 mol dm<sup>−3</sup> 的酸，40 °C",
      ],
      hints: [
        // EN: Each run differs from the one before it by one change only.
        "每次實驗與前一次相比，只有一項不同。",
        // EN: Each change (higher concentration, larger surface area, higher temperature) increases the rate.
        "每項改變（濃度較高、表面積較大、溫度較高）都會提高速率。",
      ],
      // EN: <p>Each step changes one factor in the direction that increases the rate: concentration, then surface area, then temperature.</p>
      solution: "<p>每一步都只改變一個因素，而且方向都使速率提高：先是濃度，然後是表面積，最後是溫度。</p>",
    },

    // ── r2-2-q024 · mcq · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q024": {
      // EN: <p>What is the <strong>activation energy</strong>, Ea, of a reaction?</p>
      stem: "<p>反應的<strong>活化能</strong> Ea 是甚麼？</p>",
      options: [
        // EN: The average kinetic energy of the reactant particles.
        "反應物粒子的平均動能。",
        // EN: The energy released when the products form.
        "產物形成時釋出的能量。",
        // EN: The minimum energy that colliding particles need for a successful collision.
        "碰撞粒子要發生有效碰撞所需的最低能量。",
        // EN: The difference in energy between the reactants and the products.
        "反應物與產物之間的能量差。",
      ],
      hints: [
        // EN: The guide’s definition has the word “minimum”.
        "指南中的定義有「最低」這個詞。",
      ],
      // EN: <p>Ea is the minimum energy that colliding particles need for a successful collision leading to a reaction.</p>
      solution: "<p>Ea 是碰撞粒子要發生有效碰撞而導致反應所需的最低能量。</p>",
      misconception: {
        // EN (option A): Ea is a fixed barrier for the reaction. The average kinetic energy changes with temperature; Ea does not.
        "0": "Ea 是某個反應的固定屏障。平均動能隨溫度而改變，Ea 則不會。",
        // EN (option B): Energy released belongs to ΔH, not to the barrier the reactants must get over.
        "1": "釋出的能量屬於 ΔH，不是反應物必須越過的屏障。",
        // EN (option D): That is the enthalpy change, ΔH.
        "3": "那是焓變 ΔH。",
      },
    },

    // ── r2-2-q025 · mcq · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q025": {
      // EN: <p>A sample of gas is heated. How does its Maxwell–Boltzmann distribution curve change?</p>
      stem: "<p>把某氣體樣本加熱。它的麥克斯韋–玻爾茲曼分佈曲線有甚麼改變？</p>",
      options: [
        // EN: The peak becomes lower and moves to a higher energy; the area under the curve is unchanged.
        "峰值變低並移向較高能量；曲線下的面積不變。",
        // EN: The peak becomes higher and moves to a higher energy.
        "峰值變高並移向較高能量。",
        // EN: The peak stays the same height and moves to a higher energy.
        "峰值高度不變，並移向較高能量。",
        // EN: The peak becomes lower and moves to a higher energy; the area under the curve increases.
        "峰值變低並移向較高能量；曲線下的面積增加。",
      ],
      hints: [
        // EN: The area under the curve is the number of particles.
        "曲線下的面積是粒子的數目。",
      ],
      // EN: <p>Higher temperature: the peak moves to a higher energy and is lower, the curve is flatter with a longer tail, and the area is unchanged.</p>
      solution: "<p>溫度較高：峰值移向較高能量而且變低，曲線較平，尾部較長，面積不變。</p>",
      misconception: {
        // EN (option B): The curve spreads out over a wider range of energies. With the same number of particles, a wider curve must be lower.
        "1": "曲線擴展至較闊的能量範圍。粒子數目相同，曲線闊了就必須較低。",
        // EN (option C): If the curve spreads out and the height stayed the same, the area would grow. It cannot.
        "2": "如果曲線擴展而高度不變，面積就會增大，但這是不可能的。",
        // EN (option D): The area represents the total number of particles. Heating does not add particles.
        "3": "面積代表粒子的總數。加熱並不會增加粒子。",
      },
    },

    // ── r2-2-q026 · multi · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q026": {
      // EN: <p>Which statements about a Maxwell–Boltzmann distribution curve are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些關於麥克斯韋–玻爾茲曼分佈曲線的陳述是正確的？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: The curve starts at the origin.
        "曲線從原點開始。",
        // EN: The area under the curve represents the total number of particles.
        "曲線下的面積代表粒子的總數。",
        // EN: The curve is not symmetrical.
        "曲線並不對稱。",
        // EN: The curve meets the energy axis at a maximum energy.
        "曲線在某個最大能量處與能量軸相交。",
        // EN: Most particles have energy greater than the activation energy.
        "大部分粒子的能量大於活化能。",
      ],
      hints: [
        // EN: Think about the shape near zero energy and at very high energy.
        "想一想能量接近零和能量極高時曲線的形狀。",
      ],
      // EN: <p>The curve starts at the origin (no particle has zero energy), rises to a peak, then falls in a long tail that never touches the axis. It is not symmetrical. Its area is the number of particles.</p>
      solution: "<p>曲線從原點開始（沒有粒子的能量為零），上升至一個峰值，然後下降，形成一條永遠不會碰到軸的長尾部。曲線並不對稱。它的面積是粒子的數目。</p>",
      misconception: {
        // EN (option D): There is no maximum energy. The tail gets closer and closer to the axis but never reaches it.
        "3": "沒有最大能量。尾部越來越接近軸，但永遠不會碰到。",
        // EN (option E): For most reactions only a small fraction of particles is beyond Ea. If most were, the reaction would be very fast.
        "4": "對大多數反應來說，只有一小部分粒子的能量超過 Ea。如果大部分粒子都超過，反應就會非常快。",
      },
    },

    // ── r2-2-q027 · mcq · exam · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q027": {
      // EN: <p>On a Maxwell–Boltzmann distribution, the area under the curve to the right of the activation energy is shaded. What does the shaded area represent?</p>
      stem: "<p>在麥克斯韋–玻爾茲曼分佈圖上，活化能右邊的曲線下面積以陰影顯示。陰影面積代表甚麼？</p>",
      options: [
        // EN: The number of particles with energy equal to or greater than Ea.
        "能量等於或大於 Ea 的粒子數目。",
        // EN: The number of collisions per second.
        "每秒的碰撞次數。",
        // EN: The activation energy of the reaction.
        "反應的活化能。",
        // EN: The enthalpy change of the reaction.
        "反應的焓變。",
      ],
      hints: [
        // EN: The area under the whole curve is the number of particles.
        "整條曲線下的面積是粒子的數目。",
      ],
      // EN: <p>The shaded area is the number (or fraction) of particles with E ≥ Ea: the ones that can react if they collide with the right orientation.</p>
      solution: "<p>陰影面積是 E ≥ Ea 的粒子數目（或分數）：如果它們以正確的取向碰撞，就能反應。</p>",
      misconception: {
        // EN (option B): The graph shows particles and their energies, not how often they collide.
        "1": "圖中顯示的是粒子和它們的能量，而不是它們碰撞的頻密程度。",
        // EN (option C): Ea is a position on the energy axis, not an area.
        "2": "Ea 是能量軸上的一個位置，不是面積。",
        // EN (option D): ΔH does not appear on a Maxwell–Boltzmann curve.
        "3": "ΔH 不會出現在麥克斯韋–玻爾茲曼曲線上。",
      },
    },

    // ── r2-2-q028 · short · exam · SL · Reactivity 2.2.4 · 3 marks
    "r2-2-q028": {
      // EN: <p>Describe the Maxwell–Boltzmann curves you would sketch for a gas at temperatures <i>T</i><sub>1</sub> and <i>T</i><sub>2</sub>, where <i>T</i><sub>2</sub> &gt; <i>T</i><sub>1</sub>, and use them to explain why the rate is higher at <i>T</i><sub>2</sub>.</p>
      stem: "<p>描述 (describe) 你會為溫度 <i>T</i><sub>1</sub> 和 <i>T</i><sub>2</sub> 的氣體（<i>T</i><sub>2</sub> &gt; <i>T</i><sub>1</sub>）繪出的麥克斯韋–玻爾茲曼曲線，並利用它們解釋 (explain) 為甚麼 <i>T</i><sub>2</sub> 時的速率較高。</p>",
      hints: [
        // EN: Three things earn marks: axes, the shapes of the two curves, and Ea with the areas.
        "有三項可得分：坐標軸、兩條曲線的形狀，以及 Ea 和面積。",
      ],
      // EN: <p>Use the Maxwell–Boltzmann widget on this page to check your sketch.</p>
      solution: "<p>利用本頁的麥克斯韋–玻爾茲曼模擬器，核對你的曲線草圖。</p>",
      // EN: <p>Axes: number of particles (y) against kinetic energy (x). Both curves start at the origin. The <i>T</i><sub>2</sub> curve has a lower peak at a higher energy and a longer tail; the areas are equal. With Ea marked, the area beyond Ea is larger for <i>T</i><sub>2</sub>, so a greater proportion of particles have E ≥ Ea and there are more successful collisions per unit time.</p>
      answer: "<p>坐標軸：粒子數目 (y) 對動能 (x)。兩條曲線都從原點開始。<i>T</i><sub>2</sub> 的曲線峰值較低，位於較高能量，尾部較長；兩者的面積相等。標出 Ea 後，<i>T</i><sub>2</sub> 在 Ea 以外的面積較大，所以 E ≥ Ea 的粒子所佔比例較大，單位時間內的有效碰撞較多。</p>",
      markscheme: [
        // EN: Axes labelled: number (or fraction) of particles against kinetic energy.
        "標明坐標軸：粒子的數目（或分數）對動能。",
        // EN: T₂ curve: lower peak, shifted to higher energy, same area (tail does not touch the axis).
        "T₂ 的曲線：峰值較低，移向較高能量，面積相同（尾部不碰到軸）。",
        // EN: Ea marked; larger area beyond Ea at T₂, so a greater proportion of particles / collisions have E ≥ Ea.
        "標出 Ea；T₂ 在 Ea 以外的面積較大，所以 E ≥ Ea 的粒子／碰撞所佔的比例較大。",
      ],
    },

    // ── r2-2-q029 · mcq · challenge · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q029": {
      // EN: <p>A rise of 10 K near room temperature increases the collision frequency in a gas by less than 2 %, yet the rate of many reactions roughly doubles. Which explanation is correct?</p>
      stem: "<p>在室溫附近，溫度每升高 10 K，氣體的碰撞頻率增加不到 2 %，但很多反應的速率卻大約加倍。以下哪個解釋正確？</p>",
      options: [
        // EN: The activation energy decreases as the temperature rises.
        "溫度上升時，活化能下降。",
        // EN: The collision frequency doubles for every 10 K rise.
        "溫度每升高 10 K，碰撞頻率就加倍。",
        // EN: The orientation of collisions improves at higher temperature.
        "溫度較高時，碰撞的取向會改善。",
        // EN: The number of particles with E ≥ Ea increases by a much larger proportion than the collision frequency.
        "E ≥ Ea 的粒子數目增加的比例，遠大於碰撞頻率增加的比例。",
      ],
      hints: [
        // EN: Look at the tail of the Maxwell–Boltzmann curve beyond Ea.
        "看看麥克斯韋–玻爾茲曼曲線在 Ea 以外的尾部。",
      ],
      // EN: <p>Ea is far out in the tail of the distribution. A small shift of the curve to higher energy makes the small area beyond Ea much larger in proportion, so the number of successful collisions per unit time rises sharply.</p>
      solution: "<p>Ea 位於分佈曲線尾部很遠的位置。曲線稍微移向較高能量，就使 Ea 以外的小面積按比例大幅增加，所以單位時間內的有效碰撞急劇上升。</p>",
      misconception: {
        // EN (option A): Ea is a property of the reaction pathway. Temperature changes how many particles can get over the barrier, not the height of the barrier.
        "0": "Ea 是反應途徑的性質。溫度改變的是有多少粒子能越過屏障，而不是屏障的高度。",
        // EN (option B): The stem says the collision frequency rises by less than 2 %.
        "1": "題目說碰撞頻率只增加不到 2 %。",
        // EN (option C): Orientation depends on how the particles meet, not on their speed.
        "2": "取向取決於粒子如何相遇，與它們的速率無關。",
      },
    },

    // ── r2-2-q030 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q030": {
      // EN: <p>How does a catalyst increase the rate of a reaction?</p>
      stem: "<p>催化劑如何提高反應速率？</p>",
      options: [
        // EN: It increases the kinetic energy of the reactant particles.
        "它增加反應物粒子的動能。",
        // EN: It provides an alternative reaction pathway with a lower activation energy.
        "它提供活化能較低的另一反應途徑。",
        // EN: It makes ΔH more negative.
        "它使 ΔH 更負。",
        // EN: It moves the Maxwell–Boltzmann curve to higher energy.
        "它使麥克斯韋–玻爾茲曼曲線移向較高能量。",
      ],
      hints: [
        // EN: The guide’s wording has the words “alternative” and “pathway”.
        "指南的措辭有「另一」和「途徑」這兩個詞。",
      ],
      // EN: <p>A catalyst provides an alternative reaction pathway with a lower Ea. A larger proportion of collisions have E ≥ Ea, so the rate increases.</p>
      solution: "<p>催化劑提供 Ea 較低的另一反應途徑。E ≥ Ea 的碰撞所佔比例較大，所以速率增加。</p>",
      misconception: {
        // EN (option A): Only heating increases the kinetic energy of the particles. A catalyst works at the same temperature.
        "0": "只有加熱才會增加粒子的動能。催化劑在相同溫度下起作用。",
        // EN (option C): The reactants and products are the same, so ΔH is the same.
        "2": "反應物和產物不變，所以 ΔH 不變。",
        // EN (option D): At the same temperature the curve is unchanged. A catalyst moves the Ea line, not the curve.
        "3": "溫度相同時，曲線不變。催化劑移動的是 Ea 線，不是曲線。",
      },
    },

    // ── r2-2-q031 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q031": {
      // EN: <p>A catalyst is added to an exothermic reaction. What happens to ΔH?</p>
      stem: "<p>在放熱反應中加入催化劑。ΔH 有甚麼變化？</p>",
      options: [
        // EN: It does not change.
        "沒有改變。",
        // EN: It becomes more negative.
        "變得更負。",
        // EN: It becomes less negative.
        "變得不那麼負。",
        // EN: It becomes zero.
        "變為零。",
      ],
      hints: [
        // EN: ΔH is the energy of the products minus the energy of the reactants.
        "ΔH 是產物的能量減去反應物的能量。",
      ],
      // EN: <p>ΔH is unchanged. Only the height of the barrier (Ea) is lower.</p>
      solution: "<p>ΔH 不變。只有屏障的高度 (Ea) 降低。</p>",
      misconception: {
        // EN (option B): A catalyst does not release energy. The energies of the reactants and products do not change.
        "1": "催化劑不會釋出能量。反應物和產物的能量都沒有改變。",
        // EN (option C): A catalyst lowers the barrier, not the energy difference between reactants and products.
        "2": "催化劑降低的是屏障，不是反應物與產物之間的能量差。",
        // EN (option D): The reactants and products are still the same, so the energy difference between them is the same.
        "3": "反應物和產物依然相同，所以它們之間的能量差也相同。",
      },
    },

    // ── r2-2-q032 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q032": {
      // EN: <p>What is an <strong>enzyme</strong>?</p>
      stem: "<p>甚麼是<strong>酶</strong>？</p>",
      options: [
        // EN: A reactant that is used up in cells.
        "在細胞內被消耗的反應物。",
        // EN: A biological catalyst.
        "一種生物催化劑。",
        // EN: A product of respiration.
        "呼吸作用的產物。",
        // EN: A substance that raises the activation energy of a reaction.
        "一種提高反應活化能的物質。",
      ],
      hints: [
        // EN: The guide gives the name for catalysts in living things.
        "指南為生物體內的催化劑起了一個名稱。",
      ],
      // EN: <p>Biological catalysts are called enzymes.</p>
      solution: "<p>生物催化劑稱為酶。</p>",
      misconception: {
        // EN (option A): An enzyme is not used up; like any catalyst it is still there at the end.
        "0": "酶不會被消耗；像所有催化劑一樣，它在反應完結時仍然存在。",
        // EN (option C): Enzymes are proteins that speed up reactions; they are not waste products.
        "2": "酶是加快反應的蛋白質；它們不是廢物。",
        // EN (option D): A catalyst lowers Ea by providing an alternative pathway.
        "3": "催化劑透過提供另一途徑來降低 Ea。",
      },
    },

    // ── r2-2-q033 · numeric · exam · SL · Reactivity 2.2.5 · 2 marks
    "r2-2-q033": {
      // EN: <p>For a reaction, ΔH = −85 <span class="unit">kJ mol-1</span>. With a catalyst, the activation energy of the forward reaction is 48 <span class="unit">kJ mol-1</span>.</p><p>Calculate the activation energy of the <strong>reverse</strong> reaction with the catalyst, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>某反應的 ΔH = −85 <span class=\"unit\">kJ mol-1</span>。有催化劑時，正反應的活化能是 48 <span class=\"unit\">kJ mol-1</span>。</p><p>計算 (calculate) 有催化劑時<strong>逆</strong>反應的活化能，以 <span class=\"unit\">kJ mol-1</span> 表示。</p>",
      hints: [
        // EN: Sketch the profile. The products are 85 kJ mol⁻¹ below the reactants.
        "繪出能量曲線圖草圖。產物比反應物低 85 kJ mol⁻¹。",
        // EN: From the products, the climb to the top of the barrier is 85 + 48.
        "從產物起計，爬升至屏障頂部是 85 + 48。",
      ],
      // EN: <div class="worked__math">Ea(reverse) = Ea(forward) − ΔH = 48 − (−85) = <b>133 <span class="unit">kJ mol-1</span></b></div>
      solution: "<div class=\"worked__math\">Ea(逆) = Ea(正) − ΔH = 48 − (−85) = <b>133 <span class=\"unit\">kJ mol-1</span></b></div>",
    },

    // ── r2-2-q034 · mcq · exam · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q034": {
      // EN: <p>A catalyst is added to a reaction at constant temperature. How does the Maxwell–Boltzmann diagram change?</p>
      stem: "<p>在溫度不變下，向某反應加入催化劑。麥克斯韋–玻爾茲曼圖有甚麼改變？</p>",
      options: [
        // EN: The curve moves to higher energy.
        "曲線移向較高能量。",
        // EN: The curve is unchanged; the Ea line moves to a lower energy, so the area beyond it is larger.
        "曲線不變；Ea 線移向較低能量，所以線外的面積較大。",
        // EN: The curve becomes taller and narrower.
        "曲線變得較高較窄。",
        // EN: A second curve is drawn for the catalysed reaction.
        "為有催化劑的反應另畫第二條曲線。",
      ],
      hints: [
        // EN: The temperature is the same, so the particles have the same energies.
        "溫度相同，所以粒子的能量相同。",
      ],
      // EN: <p>One curve; two Ea lines. Ea(catalysed) is to the left, so a larger area (more particles) has E ≥ Ea(cat).</p>
      solution: "<p>一條曲線；兩條 Ea 線。Ea(有催化劑) 在左邊，所以有較大面積（較多粒子）E ≥ Ea(cat)。</p>",
      misconception: {
        // EN (option A): That is the effect of raising the temperature, not of a catalyst.
        "0": "這是提高溫度的效果，不是催化劑的效果。",
        // EN (option C): The curve shape depends only on temperature, which is constant.
        "2": "曲線的形狀只取決於溫度，而溫度不變。",
        // EN (option D): There is one sample at one temperature, so there is one curve. Only the Ea markers differ.
        "3": "只有一個樣本、一個溫度，所以只有一條曲線。只有 Ea 的標記不同。",
      },
    },

    // ── r2-2-q035 · short · exam · SL · Reactivity 2.2.5 · 3 marks
    "r2-2-q035": {
      // EN: <p>Explain, with reference to a Maxwell–Boltzmann distribution, how a catalyst increases the rate of a reaction.</p>
      stem: "<p>參考麥克斯韋–玻爾茲曼分佈，解釋 (explain) 催化劑如何提高反應速率。</p>",
      hints: [
        // EN: “Lowers Ea” alone is not enough: say how.
        "只寫「降低 Ea」並不足夠：要說明如何降低。",
        // EN: Refer to the area under the curve beyond Ea.
        "要提到 Ea 以外的曲線下面積。",
      ],
      // EN: <p>The curve does not change (same temperature). Only the Ea line moves left.</p>
      solution: "<p>曲線不變（溫度相同）。只有 Ea 線向左移。</p>",
      // EN: <p>The catalyst provides an alternative reaction pathway with a lower activation energy. On the Maxwell–Boltzmann distribution, Ea(cat) is at a lower energy, so a greater proportion of particles have energy ≥ Ea(cat). So there are more successful collisions per unit time.</p>
      answer: "<p>催化劑提供活化能較低的另一反應途徑。在麥克斯韋–玻爾茲曼分佈上，Ea(cat) 位於較低的能量，所以能量 ≥ Ea(cat) 的粒子所佔比例較大。因此單位時間內的有效碰撞較多。</p>",
      markscheme: [
        // EN: Alternative reaction pathway with lower Ea.
        "活化能較低的另一反應途徑。",
        // EN: Greater proportion / area of particles with E ≥ Ea(cat) on the (same) distribution.
        "在（同一條）分佈曲線上，E ≥ Ea(cat) 的粒子所佔的比例／面積較大。",
        // EN: More successful collisions per unit time (collision frequency itself unchanged).
        "單位時間內的有效碰撞較多（碰撞頻率本身不變）。",
      ],
    },

    // ── r2-2-q036 · mcq · challenge · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q036": {
      // EN: <p>A catalyst lowers the activation energy of the forward reaction of an exothermic reaction by 40 <span class="unit">kJ mol-1</span>. By how much does it lower the activation energy of the reverse reaction?</p>
      stem: "<p>催化劑使某放熱反應的正反應活化能降低 40 <span class=\"unit\">kJ mol-1</span>。它使逆反應的活化能降低多少？</p>",
      options: [
        // EN: Not at all.
        "完全沒有降低。",
        // EN: By 40 <span class="unit">kJ mol-1</span>.
        "降低 40 <span class=\"unit\">kJ mol-1</span>。",
        // EN: By more than 40 <span class="unit">kJ mol-1</span>.
        "降低多於 40 <span class=\"unit\">kJ mol-1</span>。",
        // EN: By an amount that depends on ΔH.
        "降低的幅度取決於 ΔH。",
      ],
      hints: [
        // EN: Draw the profile. Which level moves when a catalyst is added?
        "繪出能量曲線圖。加入催化劑時，哪一個水平會移動？",
      ],
      // EN: <p>Ea(reverse) = Ea(forward) − ΔH. ΔH does not change, so both activation energies fall by 40 <span class="unit">kJ mol-1</span>.</p>
      solution: "<p>Ea(逆) = Ea(正) − ΔH。ΔH 不變，所以兩個活化能都下降 40 <span class=\"unit\">kJ mol-1</span>。</p>",
      misconception: {
        // EN (option A): Both directions pass over the same barrier. Lowering the barrier lowers it for both.
        "0": "兩個方向都越過同一道屏障。屏障降低，兩個方向都會降低。",
        // EN (option C): The reactant and product levels do not move, so both climbs shrink by exactly the drop in the top of the barrier.
        "2": "反應物和產物的水平都沒有移動，所以兩段爬升都剛好縮短了屏障頂部下降的幅度。",
        // EN (option D): ΔH is the same with and without the catalyst, so it cancels out.
        "3": "有催化劑和沒有催化劑時 ΔH 相同，所以它抵銷了。",
      },
    },

    // ── r2-2-q037 · numeric · challenge · SL · Reactivity 2.2.1 · 3 marks
    "r2-2-q037": {
      // EN: <p>Marble chips react with 50.0 <span class="unit">cm3</span> of hydrochloric acid (marble in excess). At one moment, the tangent to the volume–time graph of CO<sub>2</sub> has a gradient of 0.80 <span class="unit">cm3 s-1</span>.</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the rate at which the concentration of HCl is decreasing at that moment, in <span class="unit">mol dm-3 s-1</span>. Take the molar volume of a gas as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>大理石粒與 50.0 <span class=\"unit\">cm3</span> 鹽酸反應（大理石過量）。在某一刻，CO<sub>2</sub> 的體積對時間圖的切線斜率是 0.80 <span class=\"unit\">cm3 s-1</span>。</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>計算 (calculate) 那一刻 HCl 濃度下降的速率，以 <span class=\"unit\">mol dm-3 s-1</span> 表示。氣體的摩爾體積取 24.0 <span class=\"unit\">dm3 mol-1</span>。</p>",
      hints: [
        // EN: Convert 0.80 cm³ s⁻¹ into mol s⁻¹ of CO<sub>2</sub> (24.0 dm³ = 24 000 cm³).
        "把 0.80 cm³ s⁻¹ 換算為 CO<sub>2</sub> 的 mol s⁻¹（24.0 dm³ = 24 000 cm³）。",
        // EN: Two mol of HCl are used for each mol of CO<sub>2</sub>. Then divide by the volume of the solution in dm³.
        "每 1 mol CO<sub>2</sub> 要消耗 2 mol HCl。然後除以溶液的體積（以 dm³ 計）。",
      ],
      // EN: <div class="worked__math">CO<sub>2</sub>: 0.80 / 24 000 = 3.33 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class="worked__math">HCl: 2 × 3.33 × 10<sup>−5</sup> = 6.67 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class="worked__math">rate = 6.67 × 10<sup>−5</sup> / 0.0500 = <b>1.3 × 10<sup>−3</sup> <span class="unit">mol dm-3 s-1</span></b></div>
      solution: "<div class=\"worked__math\">CO<sub>2</sub>：0.80 / 24 000 = 3.33 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class=\"worked__math\">HCl：2 × 3.33 × 10<sup>−5</sup> = 6.67 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class=\"worked__math\">速率 = 6.67 × 10<sup>−5</sup> / 0.0500 = <b>1.3 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div>",
    },

    // ── r2-2-q038 · numeric · challenge · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q038": {
      // EN: <p>A reaction gives off carbon dioxide and is followed by mass loss. A tangent to the mass lost–time curve at 30 <span class="unit">s</span> passes through (0 <span class="unit">s</span>, 0.140 <span class="unit">g</span>) and (80 <span class="unit">s</span>, 0.420 <span class="unit">g</span>).</p><p>Calculate the rate of formation of CO<sub>2</sub> at 30 <span class="unit">s</span>, in <span class="unit">mol s-1</span>.</p>
      stem: "<p>某反應放出二氧化碳，並以質量損失追蹤。損失質量對時間曲線在 30 <span class=\"unit\">s</span> 的切線，通過 (0 <span class=\"unit\">s</span>, 0.140 <span class=\"unit\">g</span>) 和 (80 <span class=\"unit\">s</span>, 0.420 <span class=\"unit\">g</span>)。</p><p>計算 (calculate) 30 <span class=\"unit\">s</span> 時 CO<sub>2</sub> 的生成速率，以 <span class=\"unit\">mol s-1</span> 表示。</p>",
      hints: [
        // EN: First find the gradient in g s⁻¹.
        "先求出斜率，單位是 g s⁻¹。",
        // EN: Divide by the molar mass of CO<sub>2</sub>, 44.01 g mol⁻¹.
        "除以 CO<sub>2</sub> 的摩爾質量 44.01 g mol⁻¹。",
      ],
      // EN: <div class="worked__math">gradient = (0.420 − 0.140) / 80 = 0.00350 g s<sup>−1</sup></div><div class="worked__math">rate = 0.00350 / 44.01 = <b>7.95 × 10<sup>−5</sup> <span class="unit">mol s-1</span></b></div>
      solution: "<div class=\"worked__math\">斜率 = (0.420 − 0.140) / 80 = 0.00350 g s<sup>−1</sup></div><div class=\"worked__math\">速率 = 0.00350 / 44.01 = <b>7.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span></b></div>",
    },

    // ── r2-2-q039 · multi · challenge · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q039": {
      // EN: <p>Excess marble chips react with hydrochloric acid (run 1). In run 2 the final volume of CO<sub>2</sub> is the <strong>same</strong> but the initial rate is <strong>higher</strong>. Which single changes could explain run 2? Select <strong>all</strong> that apply.</p>
      stem: "<p>過量的大理石粒與鹽酸反應（實驗 1）。在實驗 2 中，CO<sub>2</sub> 的最終體積<strong>相同</strong>，但初速率<strong>較高</strong>。以下哪些單一改變可以解釋實驗 2？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: The same mass of marble as smaller chips.
        "相同質量的大理石，但是較小的碎塊。",
        // EN: A higher temperature.
        "較高的溫度。",
        // EN: The same amount of acid in half the volume (twice the concentration).
        "相同量的酸，但體積減半（濃度加倍）。",
        // EN: Twice the concentration of acid, same volume.
        "酸的濃度加倍，體積相同。",
        // EN: A larger volume of the same acid.
        "較大體積的同一種酸。",
      ],
      hints: [
        // EN: Final volume depends only on the amount of the limiting reactant (the acid).
        "最終體積只取決於限量反應物（酸）的量。",
        // EN: Rate depends on concentration, surface area and temperature.
        "速率取決於濃度、表面積和溫度。",
      ],
      // EN: <p>Any change that raises the rate while keeping the amount (mol) of acid fixed fits: larger surface area, higher temperature, or the same moles at higher concentration.</p>
      solution: "<p>任何在酸的量（mol）不變下提高速率的改變都符合：表面積較大、溫度較高，或摩爾數相同但濃度較高。</p>",
      misconception: {
        // EN (option D): This doubles the amount of the limiting acid, so the final volume doubles too.
        "3": "這會使限量的酸的量加倍，所以最終體積也加倍。",
        // EN (option E): More acid of the same concentration: the rate stays about the same, but there is more acid, so more gas forms.
        "4": "濃度相同的酸增多：速率大致不變，但酸較多，所以生成的氣體較多。",
      },
    },

    // ── r2-2-q040 · short · challenge · SL · Reactivity 2.2.4 · 3 marks
    "r2-2-q040": {
      // EN: <p>The combustion of methane is very exothermic, yet a mixture of methane and air does not react at room temperature until a spark is applied. Once lit, it keeps burning. Explain these observations.</p>
      stem: "<p>甲烷的燃燒非常放熱，但甲烷和空氣的混合物在室溫下不會反應，直至點火花出現。點燃後，它會持續燃燒。解釋 (explain) 這些觀察。</p>",
      hints: [
        // EN: ΔH tells you how much energy is released, not how fast.
        "ΔH 告訴你釋出多少能量，不是反應有多快。",
        // EN: Where does the energy for the next molecules come from once it is burning?
        "燃燒開始後，下一批分子的能量從哪裏來？",
      ],
      // EN: <p>Thermodynamics (ΔH) and kinetics (Ea) are different questions. A very exothermic reaction can be very slow if Ea is high. (Reactivity 1 link.)</p>
      solution: "<p>熱力學 (ΔH) 和動力學 (Ea) 是不同的問題。如果 Ea 很高，非常放熱的反應也可以非常慢。（連繫 Reactivity 1。）</p>",
      // EN: <p>The activation energy is high, so at room temperature almost no molecules have E ≥ Ea and the rate is negligible. The spark gives some molecules enough energy to react. The reaction is exothermic, so the energy released heats nearby molecules so that a large proportion have E ≥ Ea, and the reaction continues.</p>
      answer: "<p>活化能很高，所以在室溫下，幾乎沒有分子的 E ≥ Ea，速率可以忽略。點火花給予部分分子足夠的能量反應。反應是放熱的，釋出的能量使附近的分子升溫，令較大比例的分子 E ≥ Ea，所以反應繼續進行。</p>",
      markscheme: [
        // EN: High activation energy: very few particles have E ≥ Ea at room temperature.
        "活化能很高：在室溫下，只有極少粒子的 E ≥ Ea。",
        // EN: The spark supplies energy so that some collisions have E ≥ Ea.
        "火花提供能量，使部分碰撞的 E ≥ Ea。",
        // EN: Energy released by the exothermic reaction raises the temperature, so more particles have E ≥ Ea and the reaction sustains itself.
        "放熱反應釋出的能量使溫度上升，所以較多粒子的 E ≥ Ea，反應得以維持。",
      ],
    },

    // ── r2-2-q041 · short · challenge · SL · Reactivity 2.2.5 · 2 marks
    "r2-2-q041": {
      // EN: <p>A student writes: “A catalyst speeds up a reaction because it gives the particles more energy, so more of them have enough energy to react.” Identify the error and correct it.</p>
      stem: "<p>某學生寫道：「催化劑使反應加快，因為它給予粒子更多能量，所以有更多粒子有足夠能量反應。」指出 (identify) 錯誤並加以更正。</p>",
      hints: [
        // EN: What changes the energy of particles? What does a catalyst change instead?
        "甚麼會改變粒子的能量？催化劑改變的是甚麼？",
      ],
      // EN: <p>Only temperature changes the particle energies. The catalyst moves the Ea line, not the curve.</p>
      solution: "<p>只有溫度才會改變粒子的能量。催化劑移動的是 Ea 線，不是曲線。</p>",
      // EN: <p>A catalyst does not change the energy of the particles (the distribution is the same at the same temperature). It provides an alternative pathway with a lower activation energy, so more of the existing particles have E ≥ Ea(cat).</p>
      answer: "<p>催化劑不會改變粒子的能量（相同溫度下，分佈相同）。它提供活化能較低的另一途徑，所以現有粒子中有較多的 E ≥ Ea(cat)。</p>",
      markscheme: [
        // EN: Error: a catalyst does not increase the (kinetic) energy of the particles / the Maxwell–Boltzmann curve is unchanged.
        "錯誤：催化劑不會增加粒子的（動）能／麥克斯韋–玻爾茲曼曲線不變。",
        // EN: Correction: alternative pathway with lower Ea, so a greater proportion of particles have E ≥ Ea(cat).
        "更正：活化能較低的另一途徑，所以 E ≥ Ea(cat) 的粒子所佔的比例較大。",
      ],
    },

  }
});
