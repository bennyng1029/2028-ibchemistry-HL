/* lab-redox-titration — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-redox-titration', {
  questions: {

    // ── lab-redox-titration-q001 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q001": {
      // EN: <p>Iron(II) ions are titrated with acidified potassium manganate(VII) from a burette. No indicator is added to the flask. Which statement explains why the end point can still be seen?</p>
      stem: "<p>用酸化的錳(VII)酸鉀從滴定管滴定鐵(II)離子。錐形瓶中沒有加入指示劑。下列哪項陳述解釋了為何仍然看得到終點？</p>",
      options: [
        // EN: Iron(II) ions change from green to yellow when they are oxidized, and this shows the end point.
        "鐵(II)離子被氧化時由綠色變為黃色，這顯示了終點。",
        // EN: Manganate(VII) ions are purple and the product, <span class="chem">Mn^2+</span>, is almost colourless, so the first excess drop gives a pink colour that stays.
        "錳(VII)酸根離子是紫色，而生成物 <span class=\"chem\">Mn^2+</span> 幾乎無色，所以第一滴過量的溶液會呈現持續不褪的粉紅色。",
        // EN: Sulfuric acid changes colour when all the iron(II) has been used up.
        "當鐵(II)全部用完時，硫酸會變色。",
        // EN: Manganese(II) ions are purple, so the solution slowly becomes purple as the titration goes on.
        "錳(II)離子是紫色，所以隨着滴定進行，溶液慢慢變成紫色。",
      ],
      hints: [
        // EN: Which ion is deeply coloured, the reactant or the product?
        "哪一種離子的顏色很深，是反應物還是生成物？",
      ],
      // EN: <p>Each drop of purple <span class="chem">MnO4-</span> is reduced to almost colourless <span class="chem">Mn^2+</span> while iron(II) remains. When the iron(II) has all reacted, the next drop is not decolourized, so the solution turns faint pink. The titration is self-indicating.</p>
      solution: "<p>只要鐵(II)仍然存在，每滴紫色的 <span class=\"chem\">MnO4-</span> 都會被還原為幾乎無色的 <span class=\"chem\">Mn^2+</span>。當鐵(II)全部反應完畢，下一滴不會褪色，溶液就變成淡粉紅色。這個滴定是自身指示的。</p>",
      misconception: {
        // EN (option A): The colour change of the iron ions is gradual and weak. It cannot be used to find the end point. The sharp change comes from the manganate(VII).
        "0": "鐵離子的顏色變化緩慢而且不明顯，不能用來找出終點。明顯的變色來自錳(VII)酸根。",
        // EN (option C): Sulfuric acid is in excess and does not react with the iron(II) or the manganate(VII). It does not change colour in this titration.
        "2": "硫酸是過量的，不會與鐵(II)或錳(VII)酸根反應。在這個滴定中它不會變色。",
        // EN (option D): The <span class="chem">Mn^2+</span> ion is almost colourless. The purple colour belongs to the <span class="chem">MnO4-</span> ion, which is used up while iron(II) is still present.
        "3": "<span class=\"chem\">Mn^2+</span> 離子幾乎無色。紫色屬於 <span class=\"chem\">MnO4-</span> 離子，而它在鐵(II)仍然存在時就已被用完。",
      },
    },

    // ── lab-redox-titration-q002 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q002": {
      // EN: <p>Which is the half-equation for the reduction of manganate(VII) ions in acidic solution?</p>
      stem: "<p>哪一條是酸性溶液中錳(VII)酸根離子還原的半方程式？</p>",
      options: [
        // EN: <span class="chem">MnO4- + 8H+ -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">MnO4- + 8H+ + 3e- -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ + 3e- -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">Mn^2+ + 4H2O -> MnO4- + 8H+ + 5e-</span>
        "<span class=\"chem\">Mn^2+ + 4H2O -> MnO4- + 8H+ + 5e-</span>",
      ],
      hints: [
        // EN: Balance O with water, H with H⁺, then charge with electrons.
        "用水平衡 O，用 H⁺ 平衡 H，最後用電子平衡電荷。",
        // EN: Mn changes oxidation state from +7 to +2.
        "Mn 的氧化態由 +7 變為 +2。",
      ],
      // EN: <p>Balance O with 4 <span class="chem">H2O</span>, then H with 8 <span class="chem">H+</span>. The charge on the left is −1 + 8 = +7 and on the right +2, so add 5 electrons to the left.</p><div class="worked__math"><span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></div><p>The 5 electrons match the change in oxidation state of manganese from +7 to +2.</p>
      solution: "<p>用 4 個 <span class=\"chem\">H2O</span> 平衡 O，再用 8 個 <span class=\"chem\">H+</span> 平衡 H。左邊的電荷是 −1 + 8 = +7，右邊是 +2，所以在左邊加 5 個電子。</p><div class=\"worked__math\"><span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></div><p>這 5 個電子與錳的氧化態由 +7 變為 +2 的變化相符。</p>",
      misconception: {
        // EN (option A): The atoms balance but the charge does not: +7 on the left and +2 on the right. Five electrons must be added to the left.
        "0": "原子數目平衡了，但電荷不平衡：左邊是 +7，右邊是 +2。必須在左邊加 5 個電子。",
        // EN (option B): The charge on the left is −1 + 8 − 3 = +4, but on the right it is +2. Manganese goes from +7 to +2, so 5 electrons are needed.
        "1": "左邊的電荷是 −1 + 8 − 3 = +4，但右邊是 +2。錳由 +7 變為 +2，所以需要 5 個電子。",
        // EN (option D): That is the reverse reaction, an oxidation. Manganate(VII) is reduced, so electrons are on the left.
        "3": "那是逆反應，屬於氧化。錳(VII)酸根被還原，所以電子在左邊。",
      },
    },

    // ── lab-redox-titration-q003 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q003": {
      // EN: <p>A student acidifies the iron(II) solution with dilute hydrochloric acid instead of dilute sulfuric acid before titrating with manganate(VII). How, and why, does this change the result?</p>
      stem: "<p>一名學生在用錳(VII)酸根滴定前，用稀鹽酸而不是稀硫酸把鐵(II)溶液酸化。這會怎樣改變結果？原因是甚麼？</p>",
      options: [
        // EN: The titre is too large, because chloride ions are also oxidized by manganate(VII).
        "滴定體積偏大，因為氯離子也被錳(VII)酸根氧化。",
        // EN: The titre is too small, because chloride ions react with iron(II) ions.
        "滴定體積偏小，因為氯離子與鐵(II)離子反應。",
        // EN: The titre is too small, because hydrochloric acid is too weak an acid to supply enough <span class="chem">H+</span>.
        "滴定體積偏小，因為鹽酸的酸性太弱，不能提供足夠的 <span class=\"chem\">H+</span>。",
        // EN: The titre is too large, because chloride ions are reduced by manganate(VII).
        "滴定體積偏大，因為氯離子被錳(VII)酸根還原。",
      ],
      hints: [
        // EN: Manganate(VII) is a strong oxidizing agent. What could the chloride ion do?
        "錳(VII)酸根是強氧化劑。氯離子可能會怎樣？",
      ],
      // EN: <p>Manganate(VII) oxidizes chloride ions to chlorine. The manganate(VII) used in this reaction is counted as if it had reacted with iron(II), so the titre is too large and the iron is overestimated. Sulfate ions do not react, so dilute sulfuric acid is used.</p>
      solution: "<p>錳(VII)酸根把氯離子氧化為氯氣。這個反應中用去的錳(VII)酸根，會被當作與鐵(II)反應了，所以滴定體積偏大，鐵的量被高估。硫酸根離子不會反應，因此使用稀硫酸。</p>",
      misconception: {
        // EN (option B): Chloride ions do not react with iron(II) ions. The problem is a side reaction with the manganate(VII).
        "1": "氯離子不會與鐵(II)離子反應。問題在於與錳(VII)酸根的副反應。",
        // EN (option C): Hydrochloric acid is a strong acid and supplies plenty of <span class="chem">H+</span>. The problem is the chloride ion.
        "2": "鹽酸是強酸，能提供大量 <span class=\"chem\">H+</span>。問題出在氯離子。",
        // EN (option D): The titre is too large, but chloride ions are oxidized (to chlorine), not reduced. Manganate(VII) is the oxidizing agent.
        "3": "滴定體積確實偏大，但氯離子是被氧化（變成氯氣），而不是被還原。錳(VII)酸根才是氧化劑。",
      },
    },

    // ── lab-redox-titration-q004 · numeric · foundation · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q004": {
      // EN: <p>A 25.00 <span class="unit">cm3</span> sample of an iron(II) solution is titrated with 0.0200 <span class="unit">mol dm-3</span> potassium manganate(VII) in excess acid. The titre is 22.40 <span class="unit">cm3</span>.</p><p>The equation is <span class="chem">MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O</span>. Calculate the amount of <span class="chem">Fe^2+</span> in the 25.00 <span class="unit">cm3</span> sample, in mol.</p>
      stem: "<p>用 0.0200 <span class=\"unit\">mol dm-3</span> 錳(VII)酸鉀在過量酸中滴定 25.00 <span class=\"unit\">cm3</span> 鐵(II)溶液樣本。滴定體積是 22.40 <span class=\"unit\">cm3</span>。</p><p>方程式是 <span class=\"chem\">MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O</span>。計算 25.00 <span class=\"unit\">cm3</span> 樣本中 <span class=\"chem\">Fe^2+</span> 的量，以 mol 表示。</p>",
      hints: [
        // EN: First find the amount of manganate(VII) used: n = CV, with V in dm³.
        "先求所用錳(VII)酸根的量：n = CV，V 以 dm³ 為單位。",
        // EN: The mole ratio is 1 : 5.
        "摩爾比是 1 : 5。",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0200 × 0.02240 = 4.480 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) = 5 × 4.480 × 10<sup>−4</sup> = <b>2.24 × 10<sup>−3</sup> mol</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0200 × 0.02240 = 4.480 × 10<sup>−4</sup> mol</div><div class=\"worked__math\"><i>n</i>(Fe<sup>2+</sup>) = 5 × 4.480 × 10<sup>−4</sup> = <b>2.24 × 10<sup>−3</sup> mol</b></div>",
    },

    // ── lab-redox-titration-q005 · numeric · exam · SL · Structure 1.4.5 · 3 marks
    "lab-redox-titration-q005": {
      // EN: <p>A student titrates 25.00 <span class="unit">cm3</span> portions of an iron(II) sulfate solution, acidified with excess dilute sulfuric acid, with 0.0150 <span class="unit">mol dm-3</span> potassium manganate(VII). The mean titre is 18.60 <span class="unit">cm3</span>.</p><p>Calculate the concentration of iron(II) ions in the solution, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>一名學生用 0.0150 <span class=\"unit\">mol dm-3</span> 錳(VII)酸鉀，滴定以過量稀硫酸酸化的 25.00 <span class=\"unit\">cm3</span> 硫酸鐵(II)溶液。平均滴定體積是 18.60 <span class=\"unit\">cm3</span>。</p><p>計算溶液中鐵(II)離子的濃度，以 <span class=\"unit\">mol dm-3</span> 表示。</p>",
      hints: [
        // EN: n(MnO₄⁻) = CV, then multiply by 5 for Fe²⁺.
        "n(MnO₄⁻) = CV，然後乘以 5 得出 Fe²⁺。",
        // EN: Divide the amount of Fe²⁺ by the volume of the sample in dm³ (0.02500).
        "把 Fe²⁺ 的量除以樣本的體積（以 dm³ 計，即 0.02500）。",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0150 × 0.01860 = 2.790 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) = 5 × 2.790 × 10<sup>−4</sup> = 1.395 × 10<sup>−3</sup> mol</div><div class="worked__math">[Fe<sup>2+</sup>] = 1.395 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0558 mol dm<sup>−3</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0150 × 0.01860 = 2.790 × 10<sup>−4</sup> mol</div><div class=\"worked__math\"><i>n</i>(Fe<sup>2+</sup>) = 5 × 2.790 × 10<sup>−4</sup> = 1.395 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">[Fe<sup>2+</sup>] = 1.395 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0558 mol dm<sup>−3</sup></b></div>",
    },

    // ── lab-redox-titration-q006 · numeric · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q006": {
      // EN: <p>A student carries out a rough titration and four accurate titrations of 25.00 <span class="unit">cm3</span> portions of an iron(II) solution. The titres are in the table.</p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Titration</th><th scope="col" class="num">Titre / cm³ (±0.10)</th></tr></thead><tbody><tr><th scope="row">rough</th><td class="num">24.90</td></tr><tr><th scope="row">1</th><td class="num">23.55</td></tr><tr><th scope="row">2</th><td class="num">23.50</td></tr><tr><th scope="row">3</th><td class="num">23.85</td></tr><tr><th scope="row">4</th><td class="num">23.55</td></tr></tbody></table></div><p>Calculate the mean titre that should be used in the calculation, in <span class="unit">cm3</span>.</p>
      stem: "<p>一名學生對 25.00 <span class=\"unit\">cm3</span> 鐵(II)溶液做了一次粗略滴定和四次準確滴定。滴定體積見下表。</p><div class=\"table-scroll\"><table class=\"data\"><caption>滴定體積</caption><thead><tr><th scope=\"col\">滴定</th><th scope=\"col\" class=\"num\">滴定體積 / cm³ (±0.10)</th></tr></thead><tbody><tr><th scope=\"row\">粗略</th><td class=\"num\">24.90</td></tr><tr><th scope=\"row\">1</th><td class=\"num\">23.55</td></tr><tr><th scope=\"row\">2</th><td class=\"num\">23.50</td></tr><tr><th scope=\"row\">3</th><td class=\"num\">23.85</td></tr><tr><th scope=\"row\">4</th><td class=\"num\">23.55</td></tr></tbody></table></div><p>計算應該用於計算的平均滴定體積，以 <span class=\"unit\">cm3</span> 表示。</p>",
      hints: [
        // EN: Leave out the rough titre.
        "不要計入粗略滴定的結果。",
        // EN: Which accurate titres are within 0.10 cm³ of each other?
        "哪些準確滴定的結果彼此相差在 0.10 cm³ 以內？",
      ],
      // EN: <p>The rough titre is not used. Titres 1, 2 and 4 are within 0.10 cm³ of each other (23.50 to 23.55). Titre 3 is 0.30 cm³ higher than titre 2 and is left out.</p><div class="worked__math">mean = (23.55 + 23.50 + 23.55) ÷ 3 = <b>23.53 cm³</b></div>
      solution: "<p>粗略滴定的結果不用。滴定 1、2 和 4 彼此相差在 0.10 cm³ 以內（23.50 至 23.55）。滴定 3 比滴定 2 高 0.30 cm³，所以剔除。</p><div class=\"worked__math\">平均值 = (23.55 + 23.50 + 23.55) ÷ 3 = <b>23.53 cm³</b></div>",
    },

    // ── lab-redox-titration-q007 · numeric · challenge · SL · Structure 1.4.5 · 4 marks
    "lab-redox-titration-q007": {
      // EN: <p>Three iron(II) sulfate tablets have a total mass of 1.02 g. They are dissolved in dilute sulfuric acid and the solution is made up to 100.0 <span class="unit">cm3</span> in a volumetric flask. A 25.00 <span class="unit">cm3</span> portion needs a mean titre of 17.70 <span class="unit">cm3</span> of 0.0100 <span class="unit">mol dm-3</span> potassium manganate(VII).</p><p>Calculate the percentage of iron by mass in the tablets. <i>A</i><sub>r</sub>(Fe) = 55.85.</p>
      stem: "<p>三片硫酸鐵(II)藥片的總質量是 1.02 g。把它們溶於稀硫酸，並在容量瓶中配成 100.0 <span class=\"unit\">cm3</span> 的溶液。25.00 <span class=\"unit\">cm3</span> 的部分需要平均滴定體積 17.70 <span class=\"unit\">cm3</span> 的 0.0100 <span class=\"unit\">mol dm-3</span> 錳(VII)酸鉀。</p><p>計算藥片中鐵的質量百分率。<i>A</i><sub>r</sub>(Fe) = 55.85。</p>",
      hints: [
        // EN: Find n(MnO₄⁻), then n(Fe²⁺) in the 25.00 cm³, then in the whole 100.0 cm³.
        "先求 n(MnO₄⁻)，再求 25.00 cm³ 中的 n(Fe²⁺)，然後求整個 100.0 cm³ 中的量。",
        // EN: Convert to a mass of iron and divide by 1.02 g.
        "換算為鐵的質量，再除以 1.02 g。",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0100 × 0.01770 = 1.770 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) in 25.00 cm³ = 5 × 1.770 × 10<sup>−4</sup> = 8.85 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) in 100.0 cm³ = 4 × 8.85 × 10<sup>−4</sup> = 3.54 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>m</i>(Fe) = 3.54 × 10<sup>−3</sup> × 55.85 = 0.1977 g</div><div class="worked__math">% Fe = 0.1977 ÷ 1.02 × 100 = <b>19.4 %</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0100 × 0.01770 = 1.770 × 10<sup>−4</sup> mol</div><div class=\"worked__math\">25.00 cm³ 中 <i>n</i>(Fe<sup>2+</sup>) = 5 × 1.770 × 10<sup>−4</sup> = 8.85 × 10<sup>−4</sup> mol</div><div class=\"worked__math\">100.0 cm³ 中 <i>n</i>(Fe<sup>2+</sup>) = 4 × 8.85 × 10<sup>−4</sup> = 3.54 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>m</i>(Fe) = 3.54 × 10<sup>−3</sup> × 55.85 = 0.1977 g</div><div class=\"worked__math\">Fe 的質量百分率 = 0.1977 ÷ 1.02 × 100 = <b>19.4 %</b></div>",
    },

    // ── lab-redox-titration-q008 · short · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q008": {
      // EN: <p>State the colour change at the end point of a titration of iron(II) with potassium manganate(VII) added from the burette, and explain why no indicator is needed.</p>
      stem: "<p>說明用滴定管加入錳(VII)酸鉀滴定鐵(II)時，終點的顏色變化，並解釋為何不需要指示劑。</p>",
      hints: [
        // EN: Think about which ion is coloured, and what happens to a drop of it before and after all the iron(II) has reacted.
        "想想哪一種離子有顏色，以及一滴該離子在鐵(II)全部反應前後會怎樣。",
      ],
      // EN: <p>The solution changes from pale yellow (or colourless) to a faint pink that lasts about 30 s. Manganate(VII) is purple and is reduced to almost colourless manganese(II), so it is decolourized while iron(II) remains. At the end point all the iron(II) has reacted, so the first excess drop of purple manganate(VII) gives the pink colour. The reagent acts as its own indicator.</p>
      answer: "<p>溶液由淡黃色（或無色）變為維持約 30 s 的淡粉紅色。錳(VII)酸根是紫色，被還原為幾乎無色的錳(II)，所以只要鐵(II)仍然存在，它就會褪色。在終點時，所有鐵(II)都已反應，所以第一滴過量的紫色錳(VII)酸根會產生粉紅色。這種試劑本身就是指示劑。</p>",
      markscheme: [
        // EN: Colour change from pale yellow / colourless to (faint) pink or purple that persists. Do not accept: “purple to colourless”.
        "顏色由淡黃色／無色變為持續不褪的（淡）粉紅色或紫色。不接受：「紫色變為無色」。",
        // EN: Manganate(VII) is coloured but its product, Mn²⁺, is (almost) colourless, so excess manganate(VII) after all Fe²⁺ has reacted gives the colour. Accept: the reagent is self-indicating.
        "錳(VII)酸根有顏色，但其生成物 Mn²⁺ 是（幾乎）無色的，所以在所有 Fe²⁺ 反應完畢後，過量的錳(VII)酸根會產生顏色。接受：該試劑是自身指示的。",
      ],
    },

    // ── lab-redox-titration-q009 · numeric · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q009": {
      // EN: <p>A burette reads to ±0.05 <span class="unit">cm3</span>. In one titration the initial reading is 0.40 <span class="unit">cm3</span> and the final reading is 23.85 <span class="unit">cm3</span>. Calculate the percentage uncertainty in the titre.</p>
      stem: "<p>滴定管的讀數準確至 ±0.05 <span class=\"unit\">cm3</span>。在一次滴定中，起始讀數是 0.40 <span class=\"unit\">cm3</span>，最後讀數是 23.85 <span class=\"unit\">cm3</span>。計算滴定體積的百分不確定度。</p>",
      hints: [
        // EN: The titre is a difference of two readings. Add their absolute uncertainties.
        "滴定體積是兩個讀數之差。把它們的絕對不確定度相加。",
        // EN: Percentage uncertainty = absolute uncertainty ÷ value × 100.
        "百分不確定度 = 絕對不確定度 ÷ 數值 × 100。",
      ],
      // EN: <div class="worked__math">titre = 23.85 − 0.40 = 23.45 cm³</div><div class="worked__math">absolute uncertainty = 0.05 + 0.05 = ±0.10 cm³</div><div class="worked__math">% uncertainty = 0.10 ÷ 23.45 × 100 = <b>0.43 %</b></div>
      solution: "<div class=\"worked__math\">滴定體積 = 23.85 − 0.40 = 23.45 cm³</div><div class=\"worked__math\">絕對不確定度 = 0.05 + 0.05 = ±0.10 cm³</div><div class=\"worked__math\">百分不確定度 = 0.10 ÷ 23.45 × 100 = <b>0.43 %</b></div>",
    },

    // ── lab-redox-titration-q010 · numeric · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q010": {
      // EN: <p>An iron tablet is labelled as containing 65.0 mg of iron. A student finds 63.4 mg of iron per tablet by titration with manganate(VII). Calculate the percentage error.</p>
      stem: "<p>一片鐵質藥片的標籤註明含鐵 65.0 mg。一名學生用錳(VII)酸根滴定，求得每片含鐵 63.4 mg。計算百分誤差。</p>",
      hints: [
        // EN: Percentage error = |experimental − accepted| ÷ accepted × 100.
        "百分誤差 = |實驗值 − 公認值| ÷ 公認值 × 100。",
      ],
      // EN: <div class="worked__math">% error = (65.0 − 63.4) ÷ 65.0 × 100 = <b>2.5 %</b></div><p>If the percentage uncertainty of the result is smaller than 2.5 %, random reading errors do not explain the difference, and a systematic error (for example, some iron(II) oxidized by air before the titration) is likely.</p>
      solution: "<div class=\"worked__math\">百分誤差 = (65.0 − 63.4) ÷ 65.0 × 100 = <b>2.5 %</b></div><p>如果結果的百分不確定度小於 2.5 %，隨機的讀數誤差就不能解釋這個差異，很可能存在系統誤差（例如滴定前有些鐵(II)被空氣氧化）。</p>",
    },

    // ── lab-redox-titration-q011 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q011": {
      // EN: <p>A student calculates a mass of iron in a tablet that is higher than the accepted value. Which error could explain this?</p>
      stem: "<p>一名學生算出藥片中鐵的質量高於公認值。下列哪一項誤差可以解釋這個結果？</p>",
      options: [
        // EN: Some iron(II) was oxidized to iron(III) by air while the tablets were dissolving.
        "藥片溶解時，有些鐵(II)被空氣氧化為鐵(III)。",
        // EN: The conical flask was rinsed with distilled water before the iron(II) solution was added.
        "加入鐵(II)溶液之前，錐形瓶用蒸餾水沖洗過。",
        // EN: The pipette still contained some water when the iron(II) solution was drawn up.
        "吸取鐵(II)溶液時，移液管內仍有一些水。",
        // EN: The burette was rinsed with distilled water and filled without rinsing with manganate(VII) solution.
        "滴定管用蒸餾水沖洗後，沒有再用錳(VII)酸根溶液沖洗便注入溶液。",
      ],
      hints: [
        // EN: Does each error make the titre larger or smaller?
        "每項誤差令滴定體積偏大還是偏小？",
      ],
      // EN: <p>Water left in the burette dilutes the manganate(VII), so more volume is needed to react with the same iron(II). The titre is too large, so the calculated amount of iron is too high. Errors 0 and 2 make the result too low, and error 1 has no effect.</p>
      solution: "<p>滴定管內殘留的水會稀釋錳(VII)酸根，所以與同量鐵(II)反應需要更大的體積。滴定體積偏大，所以算出的鐵的量偏高。誤差 0 和 2 使結果偏低，而誤差 1 沒有影響。</p>",
      misconception: {
        // EN (option A): Iron(III) does not react with manganate(VII), so less is titrated and the titre is too small. The calculated mass of iron would be too low.
        "0": "鐵(III)不會與錳(VII)酸根反應，所以被滴定的量減少，滴定體積偏小。算出的鐵的質量會偏低。",
        // EN (option B): Water in the flask does not change the amount of iron(II) in it, so the titre is unchanged. This is not an error.
        "1": "錐形瓶中的水不會改變其中鐵(II)的量，所以滴定體積不變。這不是誤差。",
        // EN (option C): Water in the pipette dilutes the sample, so there is less iron(II) in each 25.00 cm³ and the titre is too small.
        "2": "移液管內的水會稀釋樣本，所以每 25.00 cm³ 中的鐵(II)減少，滴定體積偏小。",
      },
    },

    // ── lab-redox-titration-q012 · multi · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q012": {
      // EN: <p>Which of these are <strong>random</strong> errors in a titration? Select all that apply.</p>
      stem: "<p>下列哪些是滴定中的<strong>隨機</strong>誤差？選出所有適用的答案。</p>",
      options: [
        // EN: Judging how pale the pink must be differs slightly from one titration to the next.
        "判斷粉紅色要淡到甚麼程度，每次滴定之間略有不同。",
        // EN: The manganate(VII) solution is weaker than the concentration on its label.
        "錳(VII)酸根溶液比標籤上的濃度弱。",
        // EN: The burette scale is read slightly too high in some titrations and slightly too low in others.
        "讀取滴定管刻度時，有些滴定讀得稍高，有些讀得稍低。",
        // EN: The pipette always delivers 24.94 <span class="unit">cm3</span> instead of 25.00 <span class="unit">cm3</span>.
        "移液管每次都只放出 24.94 <span class=\"unit\">cm3</span>，而不是 25.00 <span class=\"unit\">cm3</span>。",
      ],
      hints: [
        // EN: A random error scatters results both ways. A systematic error shifts them all the same way.
        "隨機誤差使結果向兩邊分散。系統誤差使所有結果向同一方向偏離。",
      ],
      // EN: <p>Judging the colour and reading the scale vary unpredictably, so the titres scatter above and below the true value: random. A solution that is too weak and a pipette that is consistently wrong shift every titre the same way: systematic. Repeating and averaging reduces random errors but not systematic ones.</p>
      solution: "<p>判斷顏色和讀取刻度都會不可預測地變化，所以滴定體積在真值上下分散：這是隨機誤差。偏弱的溶液和一直有偏差的移液管，使每個滴定體積都向同一方向偏離：這是系統誤差。重複量度並取平均值可以減低隨機誤差，但不能減低系統誤差。</p>",
      misconception: {
        // EN (option B): A solution that is weaker than its label affects every titration in the same way. That is a systematic error.
        "1": "比標籤弱的溶液以同樣方式影響每一次滴定。這是系統誤差。",
        // EN (option D): A pipette that always delivers the same wrong volume shifts every result in one direction. That is a systematic error.
        "3": "總是放出同一個錯誤體積的移液管，使每個結果都向同一方向偏離。這是系統誤差。",
      },
    },

    // ── lab-redox-titration-q013 · mcq · challenge · AHL · Reactivity 3.2.13 · 1 mark
    "lab-redox-titration-q013": {
      // EN: <p>Standard electrode potentials: <span class="chem">MnO4-</span> + 8H<sup>+</sup> + 5e<sup>−</sup> ⇌ Mn<sup>2+</sup> + 4H<sub>2</sub>O, <i>E</i>° = +1.51 V; <span class="chem">Cl2 + 2e- <=> 2Cl-</span>, <i>E</i>° = +1.36 V; <span class="chem">Fe^3+ + e- <=> Fe^2+</span>, <i>E</i>° = +0.77 V.</p><p>Which statement about titrating iron(II) with manganate(VII) in hydrochloric acid is correct?</p>
      stem: "<p>標準電極電勢：<span class=\"chem\">MnO4-</span> + 8H<sup>+</sup> + 5e<sup>−</sup> ⇌ Mn<sup>2+</sup> + 4H<sub>2</sub>O，<i>E</i>° = +1.51 V；<span class=\"chem\">Cl2 + 2e- <=> 2Cl-</span>，<i>E</i>° = +1.36 V；<span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span>，<i>E</i>° = +0.77 V。</p><p>下列哪項關於在鹽酸中用錳(VII)酸根滴定鐵(II)的陳述正確？</p>",
      options: [
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is −0.15 V, so chloride ions do not react.
        "錳(VII)酸根與氯離子反應的 <i>E</i>°<sub>cell</sub> 是 −0.15 V，所以氯離子不會反應。",
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is +0.15 V, so oxidizing chloride is feasible and would make the titre too large.
        "錳(VII)酸根與氯離子反應的 <i>E</i>°<sub>cell</sub> 是 +0.15 V，所以氧化氯離子是可行的，並會使滴定體積偏大。",
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is +2.87 V, so it reacts with chloride before it reacts with iron(II).
        "錳(VII)酸根與氯離子反應的 <i>E</i>°<sub>cell</sub> 是 +2.87 V，所以它先與氯離子反應，然後才與鐵(II)反應。",
        // EN: Chloride is more easily oxidized than iron(II), because the <i>E</i>° of the chlorine half-cell is more positive than that of the iron half-cell.
        "氯離子比鐵(II)更容易被氧化，因為氯半電池的 <i>E</i>° 比鐵半電池的更正。",
      ],
      hints: [
        // EN: <i>E</i>°<sub>cell</sub> = <i>E</i>°(reduction) − <i>E</i>°(oxidation).
        "<i>E</i>°<sub>cell</sub> = <i>E</i>°（還原）− <i>E</i>°（氧化）。",
        // EN: A positive <i>E</i>°<sub>cell</sub> means the reaction is feasible.
        "正的 <i>E</i>°<sub>cell</sub> 表示反應可行。",
      ],
      // EN: <p>Manganate(VII) has the most positive <i>E</i>°, so it is reduced. For chloride: <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V, which is positive, so oxidizing chloride to chlorine is feasible. The manganate(VII) used this way is counted as if it had reacted with iron(II), so the titre is too large. (For iron(II): +1.51 − 0.77 = +0.74 V.) A positive <i>E</i>°<sub>cell</sub> says the reaction is feasible, not how fast it is.</p>
      solution: "<p>錳(VII)酸根的 <i>E</i>° 最正，所以它被還原。對氯離子：<i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V，為正值，所以把氯離子氧化為氯氣是可行的。這樣用去的錳(VII)酸根，會被當作與鐵(II)反應了，所以滴定體積偏大。（對鐵(II)：+1.51 − 0.77 = +0.74 V。）正的 <i>E</i>°<sub>cell</sub> 只表示反應可行，並不表示反應有多快。</p>",
      misconception: {
        // EN (option A): The sign is the wrong way round. The more positive couple (manganate(VII), +1.51 V) is reduced, so <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V.
        "0": "正負號弄反了。電勢較正的電對（錳(VII)酸根，+1.51 V）被還原，所以 <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V。",
        // EN (option C): You subtract the electrode potentials: 1.51 − 1.36 = +0.15 V. Adding them is not correct.
        "2": "電極電勢要相減：1.51 − 1.36 = +0.15 V。把它們相加是不正確的。",
        // EN (option D): A more positive <i>E</i>° means the species on the left is a better oxidizing agent, so the right-hand species is harder to oxidize. Chloride (+1.36 V) is harder to oxidize than iron(II) (+0.77 V).
        "3": "<i>E</i>° 越正，表示左邊的物種是越強的氧化劑，所以右邊的物種越難被氧化。氯離子（+1.36 V）比鐵(II)（+0.77 V）更難被氧化。",
      },
    },

    // ── lab-redox-titration-q014 · numeric · challenge · SL · Structure 1.4.5 · 3 marks
    "lab-redox-titration-q014": {
      // EN: <p>In a different redox titration, 25.00 <span class="unit">cm3</span> of an iodine solution is titrated with 0.100 <span class="unit">mol dm-3</span> sodium thiosulfate solution. Starch indicator is added when the iodine solution has faded to pale yellow, and the end point is the change from blue-black to colourless. The titre is 20.00 <span class="unit">cm3</span>.</p><p>The equation is <span class="chem">I2 + 2S2O3^2- -> 2I- + S4O6^2-</span>. Calculate the concentration of iodine in the solution, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>在另一個氧化還原滴定中，用 0.100 <span class=\"unit\">mol dm-3</span> 硫代硫酸鈉溶液滴定 25.00 <span class=\"unit\">cm3</span> 碘溶液。當碘溶液褪至淡黃色時加入澱粉指示劑，終點是由藍黑色變為無色。滴定體積是 20.00 <span class=\"unit\">cm3</span>。</p><p>方程式是 <span class=\"chem\">I2 + 2S2O3^2- -> 2I- + S4O6^2-</span>。計算溶液中碘的濃度，以 <span class=\"unit\">mol dm-3</span> 表示。</p>",
      hints: [
        // EN: Find n(S₂O₃²⁻) = CV first.
        "先求 n(S₂O₃²⁻) = CV。",
        // EN: The mole ratio I₂ : S₂O₃²⁻ is 1 : 2.
        "I₂ : S₂O₃²⁻ 的摩爾比是 1 : 2。",
      ],
      // EN: <div class="worked__math"><i>n</i>(S<sub>2</sub>O<sub>3</sub><sup>2−</sup>) = 0.100 × 0.02000 = 2.000 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(I<sub>2</sub>) = 2.000 × 10<sup>−3</sup> ÷ 2 = 1.000 × 10<sup>−3</sup> mol</div><div class="worked__math">[I<sub>2</sub>] = 1.000 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0400 mol dm<sup>−3</sup></b></div><p>The method is the same as for manganate(VII): moles from <i>CV</i>, then the mole ratio from the equation.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(S<sub>2</sub>O<sub>3</sub><sup>2−</sup>) = 0.100 × 0.02000 = 2.000 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(I<sub>2</sub>) = 2.000 × 10<sup>−3</sup> ÷ 2 = 1.000 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">[I<sub>2</sub>] = 1.000 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0400 mol dm<sup>−3</sup></b></div><p>方法與錳(VII)酸根相同：由 <i>CV</i> 求摩爾數，再由方程式得出摩爾比。</p>",
    },

  }
});
