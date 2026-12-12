/* r1-2 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r1-2', {
  questions: {

    // ── r1-2-q001 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q001": {
      // EN: <p>Which statement about the energy changes when bonds break and form is correct?</p>
      stem: "<p>以下哪項關於斷鍵和成鍵時能量變化的敘述是正確的？</p>",
      options: [
        // EN: Breaking a bond releases energy, and forming a bond absorbs energy.
        "斷鍵釋出能量，成鍵吸收能量。",
        // EN: Breaking a bond absorbs energy, and forming a bond releases energy.
        "斷鍵吸收能量，成鍵釋出能量。",
        // EN: Breaking and forming bonds both release energy.
        "斷鍵和成鍵都釋出能量。",
        // EN: Breaking a bond releases energy only if the reaction is exothermic.
        "只有在反應是放熱時，斷鍵才會釋出能量。",
      ],
      hints: [
        // EN: Think of two atoms attracted to each other. What do you have to do to separate them?
        "想像兩個互相吸引的原子。要把它們分開，你必須怎樣做？",
      ],
      // EN: <p>Bond breaking is always endothermic: energy is needed to overcome the attraction between the bonded atoms. Bond forming is always exothermic: the same energy is released when the attraction pulls the atoms together.</p>
      solution: "<p>斷鍵必定是吸熱的：需要能量去克服成鍵原子之間的吸引力。成鍵必定是放熱的：吸引力把原子拉在一起時，會釋出相同的能量。</p>",
      misconception: {
        // EN (option A): This is the reverse. Atoms held by a bond attract each other, so you must put energy in to pull them apart. The idea that "breaking bonds releases energy" comes from food and fuel releasing energy overall, which is the net result of breaking and forming.
        "0": "這剛好相反。由鍵連在一起的原子互相吸引，所以你必須輸入能量才能把它們拉開。「斷鍵會釋出能量」這個想法，來自食物和燃料整體上釋出能量，但那是斷鍵和成鍵的淨結果。",
        // EN (option C): Pulling bonded atoms apart works against their attraction, so it always needs energy. Only forming bonds releases energy.
        "2": "把成鍵的原子拉開，是逆着它們的吸引力做功，所以必定需要能量。只有成鍵才會釋出能量。",
        // EN (option D): Breaking any bond is always endothermic. Whether the whole reaction is exothermic depends on the balance between energy absorbed in breaking and released in forming.
        "3": "斷開任何鍵都必定是吸熱的。整個反應是否放熱，取決於斷鍵吸收的能量與成鍵釋出的能量之間的平衡。",
      },
    },

    // ── r1-2-q002 · numeric · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q002": {
      // EN: <p>Hydrogen reacts with chlorine: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span></p><div class="table-scroll"><table class="data"><caption>Bond enthalpies</caption><thead><tr><th scope="col">Bond</th><th scope="col" class="num">Bond enthalpy / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">H–H</th><td class="num">436</td></tr><tr><th scope="row">Cl–Cl (given)</th><td class="num">242</td></tr><tr><th scope="row">H–Cl (given)</th><td class="num">431</td></tr></tbody></table></div><p>Calculate the enthalpy change of this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>氫與氯反應：<span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>鍵焓</caption><thead><tr><th scope=\"col\">鍵</th><th scope=\"col\" class=\"num\">鍵焓 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">H–H</th><td class=\"num\">436</td></tr><tr><th scope=\"row\">Cl–Cl（已知）</th><td class=\"num\">242</td></tr><tr><th scope=\"row\">H–Cl（已知）</th><td class=\"num\">431</td></tr></tbody></table></div><p>計算 (calculate) 這個反應的焓變，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Bonds broken: one H–H and one Cl–Cl. Bonds formed: count the H–Cl bonds in 2HCl.
        "斷開的鍵：一個 H–H 和一個 Cl–Cl。形成的鍵：數一數 2HCl 中有多少個 H–Cl 鍵。",
        // EN: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).
        "Δ<i>H</i> = Σ(斷開的鍵) − Σ(形成的鍵)。",
      ],
      // EN: <div class="worked__math">Bonds broken = 436 + 242 = +678 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 2 × 431 = 862 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 678 − 862 = <strong>−184 <span class="unit">kJ mol-1</span></strong></div><p>Two H–Cl bonds form because the equation makes 2 mol of HCl. Forgetting the 2 gives +247, which has the wrong sign as well as the wrong size.</p>
      solution: "<div class=\"worked__math\">斷開的鍵 = 436 + 242 = +678 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">形成的鍵 = 2 × 431 = 862 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 678 − 862 = <strong>−184 <span class=\"unit\">kJ mol-1</span></strong></div><p>方程生成 2 mol HCl，所以形成兩個 H–Cl 鍵。漏了 2 會得出 +247，不但數值錯，正負號也錯。</p>",
    },

    // ── r1-2-q003 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q003": {
      // EN: <p>Which expression gives the enthalpy change of a reaction from average bond enthalpies?</p>
      stem: "<p>以下哪個表達式可由平均鍵焓求出反應的焓變？</p>",
      options: [
        // EN: Σ(bond enthalpies of bonds broken) − Σ(bond enthalpies of bonds formed)
        "Σ(斷開的鍵的鍵焓) − Σ(形成的鍵的鍵焓)",
        // EN: Σ(bond enthalpies of bonds formed) − Σ(bond enthalpies of bonds broken)
        "Σ(形成的鍵的鍵焓) − Σ(斷開的鍵的鍵焓)",
        // EN: Σ(bond enthalpies of bonds broken) + Σ(bond enthalpies of bonds formed)
        "Σ(斷開的鍵的鍵焓) + Σ(形成的鍵的鍵焓)",
        // EN: Σ(bonds broken) − Σ(bonds formed), counting the bonds in one molecule of each substance and ignoring the coefficients
        "Σ(斷開的鍵) − Σ(形成的鍵)，只計每種物質一個分子中的鍵，並忽略系數",
      ],
      hints: [
        // EN: Energy in (breaking) is positive. Energy out (forming) is negative.
        "輸入的能量（斷鍵）是正值。釋出的能量（成鍵）是負值。",
      ],
      // EN: <p>Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed). The bonds broken are those in the reactants, the bonds formed are those in the products, and each is multiplied by the number of moles in the balanced equation.</p>
      solution: "<p>Δ<i>H</i> = Σ(斷開的鍵) − Σ(形成的鍵)。斷開的鍵是反應物中的鍵，形成的鍵是生成物中的鍵，每種鍵都要乘以配平方程中的摩爾數。</p>",
      misconception: {
        // EN (option B): This is "products minus reactants" applied to bond enthalpies. It gives the right size but the wrong sign. Breaking bonds is the energy taken in, so it carries the + sign.
        "1": "這是把「生成物減反應物」套用到鍵焓上。數值正確，但正負號錯誤。斷鍵是吸入的能量，所以帶正號。",
        // EN (option C): Adding the two treats both processes as absorbing energy. Forming bonds releases energy, so its total is subtracted.
        "2": "相加就是把兩個過程都當作吸收能量。成鍵釋出能量，所以它的總和要減去。",
        // EN (option D): The coefficients tell you how many molecules react. Two molecules of O<sub>2</sub> means two O=O bonds to break, so the coefficients must be used.
        "3": "系數表示有多少個分子參與反應。兩個 O<sub>2</sub> 分子表示要斷開兩個 O=O 鍵，所以必須使用系數。",
      },
    },

    // ── r1-2-q004 · multi · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q004": {
      // EN: <p>An enthalpy of combustion calculated from average bond enthalpies is different from the value found from accurate measurements. Which reasons explain this? Select <strong>all</strong> that apply.</p>
      stem: "<p>由平均鍵焓算出的燃燒焓，與準確量度所得的數值不同。以下哪些原因可以解釋這一點？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: Bond enthalpies are averages taken over many different compounds.
        "鍵焓是就許多不同化合物取的平均值。",
        // EN: Bond enthalpies apply to gases, but some substances in the reaction are liquids under standard conditions.
        "鍵焓適用於氣體，但反應中有些物質在標準條件下是液體。",
        // EN: Heat is lost to the surroundings when bond enthalpies are used.
        "使用鍵焓時，熱量會散失到周圍環境。",
        // EN: The actual strength of a bond depends a little on the rest of the molecule it is in.
        "鍵的實際強度會稍受它所在分子其餘部分影響。",
        // EN: Bond enthalpies can only be used for endothermic reactions.
        "鍵焓只能用於吸熱反應。",
      ],
      hints: [
        // EN: Ask what an "average" bond enthalpy is averaged over.
        "想一想「平均」鍵焓是就甚麼取平均值。",
        // EN: Ask what state the species must be in for a bond enthalpy to apply.
        "想一想物種要處於甚麼狀態，鍵焓才適用。",
      ],
      // EN: <p>The C–H bond in methane is not exactly as strong as a C–H bond in ethanol, so the table gives an average over many compounds. Bond enthalpies also refer to gaseous species. If water forms as a liquid, extra energy is released as it condenses, and the bond-enthalpy calculation leaves that out.</p>
      solution: "<p>甲烷中的 C–H 鍵，強度與乙醇中的 C–H 鍵並不完全相同，所以表中列出的是就許多化合物取的平均值。鍵焓也只適用於氣態物種。如果水是以液態生成，它凝結時會釋出額外的能量，而鍵焓計算沒有計入這部分。</p>",
      misconception: {
        // EN (option C): Heat loss is a problem with a <em>measurement</em> in a calorimeter. A calculation from a table of data involves no experiment, so nothing is lost.
        "2": "熱量散失是在量熱計中進行<em>量度</em>時的問題。由數據表計算並不涉及實驗，所以沒有任何東西散失。",
        // EN (option E): Bond enthalpies can be used for any reaction. Exothermic ones such as combustion are the most common examples.
        "4": "鍵焓可用於任何反應。燃燒這類放熱反應正是最常見的例子。",
      },
    },

    // ── r1-2-q005 · numeric · exam · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q005": {
      // EN: <p>Methane burns in oxygen: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)</span></p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>甲烷在氧中燃燒：<span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)</span></p><p>利用數據手冊的平均鍵焓，計算 (calculate) 焓變，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Draw the structures. CH<sub>4</sub> has 4 C–H bonds; each O<sub>2</sub> has one O=O; CO<sub>2</sub> has 2 C=O; each H<sub>2</sub>O has 2 O–H.
        "畫出結構。CH<sub>4</sub> 有 4 個 C–H 鍵；每個 O<sub>2</sub> 有一個 O=O；CO<sub>2</sub> 有 2 個 C=O；每個 H<sub>2</sub>O 有 2 個 O–H。",
        // EN: Booklet values: C–H 414, O=O 498, C=O 804, O–H 463 <span class="unit">kJ mol-1</span>.
        "手冊的數值：C–H 414，O=O 498，C=O 804，O–H 463 <span class=\"unit\">kJ mol-1</span>。",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(C–H) + 2(O=O) = 4(414) + 2(498) = 1656 + 996 = +2652 <span class="unit">kJ mol-1</span> &nbsp; (M1)</div><div class="worked__math">Bonds formed = 2(C=O) + 4(O–H) = 2(804) + 4(463) = 1608 + 1852 = 3460 <span class="unit">kJ mol-1</span> &nbsp; (M2)</div><div class="worked__math">Δ<i>H</i> = 2652 − 3460 = <strong>−808 <span class="unit">kJ mol-1</span></strong> &nbsp; (M3)</div><p>Common slips: counting only 2 O–H bonds (one water molecule) gives +118; using formed − broken gives +808.</p>
      solution: "<div class=\"worked__math\">斷開的鍵 = 4(C–H) + 2(O=O) = 4(414) + 2(498) = 1656 + 996 = +2652 <span class=\"unit\">kJ mol-1</span> &nbsp; (M1)</div><div class=\"worked__math\">形成的鍵 = 2(C=O) + 4(O–H) = 2(804) + 4(463) = 1608 + 1852 = 3460 <span class=\"unit\">kJ mol-1</span> &nbsp; (M2)</div><div class=\"worked__math\">Δ<i>H</i> = 2652 − 3460 = <strong>−808 <span class=\"unit\">kJ mol-1</span></strong> &nbsp; (M3)</div><p>常見的失誤：只數 2 個 O–H 鍵（一個水分子）會得出 +118；使用形成 − 斷開會得出 +808。</p>",
    },

    // ── r1-2-q006 · numeric · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q006": {
      // EN: <p>Ethene reacts with hydrogen in the presence of a nickel catalyst: <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span></p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>乙烯在鎳催化劑存在下與氫反應：<span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span></p><p>利用數據手冊的平均鍵焓，計算 (calculate) 焓變，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Only some bonds change. The C=C becomes C–C, the H–H breaks, and two new C–H bonds form. The other four C–H bonds are on both sides.
        "只有部分鍵有變化。C=C 變成 C–C，H–H 斷開，並形成兩個新的 C–H 鍵。其餘四個 C–H 鍵在兩邊都有。",
        // EN: C=C 614, H–H 436, C–C 346, C–H 414.
        "C=C 614，H–H 436，C–C 346，C–H 414。",
      ],
      // EN: <div class="worked__math">Bonds broken = C=C + H–H = 614 + 436 = +1050 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = C–C + 2(C–H) = 346 + 2(414) = 1174 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 1050 − 1174 = <strong>−124 <span class="unit">kJ mol-1</span></strong></div><p>Counting every bond gives the same answer: broken 614 + 4(414) + 436 = 2706, formed 346 + 6(414) = 2830, and 2706 − 2830 = −124.</p>
      solution: "<div class=\"worked__math\">斷開的鍵 = C=C + H–H = 614 + 436 = +1050 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">形成的鍵 = C–C + 2(C–H) = 346 + 2(414) = 1174 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 1050 − 1174 = <strong>−124 <span class=\"unit\">kJ mol-1</span></strong></div><p>數算每一個鍵會得出相同的答案：斷開 614 + 4(414) + 436 = 2706，形成 346 + 6(414) = 2830，而 2706 − 2830 = −124。</p>",
    },

    // ── r1-2-q007 · mcq · exam · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q007": {
      // EN: <p>Hydrazine has been used as a rocket fuel: <span class="chem">N2H4(g) + O2(g) -> N2(g) + 2H2O(g)</span></p><p>Hydrazine has the structure H<sub>2</sub>N–NH<sub>2</sub>. Use the booklet values for N–N, O=O and O–H, and these given values: N–H 391 <span class="unit">kJ mol-1</span>, N≡N 945 <span class="unit">kJ mol-1</span>. What is the enthalpy change, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>肼曾用作火箭燃料：<span class=\"chem\">N2H4(g) + O2(g) -> N2(g) + 2H2O(g)</span></p><p>肼的結構是 H<sub>2</sub>N–NH<sub>2</sub>。使用手冊中 N–N、O=O 和 O–H 的數值，以及以下已知數值：N–H 391 <span class=\"unit\">kJ mol-1</span>，N≡N 945 <span class=\"unit\">kJ mol-1</span>。焓變是多少，單位為 <span class=\"unit\">kJ mol-1</span>？</p>",
      options: [
        // EN: −577
        "−577",
        // EN: +577
        "+577",
        // EN: −735
        "−735",
        // EN: +349
        "+349",
      ],
      hints: [
        // EN: Bonds broken: 4 N–H, 1 N–N (158), 1 O=O (498).
        "斷開的鍵：4 個 N–H，1 個 N–N (158)，1 個 O=O (498)。",
        // EN: Bonds formed: 1 N≡N and 4 O–H (463).
        "形成的鍵：1 個 N≡N 和 4 個 O–H (463)。",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(391) + 158 + 498 = 2220 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 945 + 4(463) = 2797 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 2220 − 2797 = <strong>−577 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">斷開的鍵 = 4(391) + 158 + 498 = 2220 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">形成的鍵 = 945 + 4(463) = 2797 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 2220 − 2797 = <strong>−577 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option B): Right size, wrong sign: you calculated bonds formed − bonds broken.
        "1": "數值正確，正負號錯誤：你計算的是形成的鍵 − 斷開的鍵。",
        // EN (option C): You left out the N–N bond in hydrazine. Bonds broken are 4(N–H) + N–N + O=O.
        "2": "你漏了肼中的 N–N 鍵。斷開的鍵是 4(N–H) + N–N + O=O。",
        // EN (option D): You counted the O–H bonds in only one water molecule. 2H<sub>2</sub>O contains 4 O–H bonds.
        "3": "你只數了一個水分子中的 O–H 鍵。2H<sub>2</sub>O 含有 4 個 O–H 鍵。",
      },
    },

    // ── r1-2-q008 · short · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q008": {
      // EN: <p>The enthalpy of combustion of ethanol calculated from average bond enthalpies is −1263 <span class="unit">kJ mol-1</span> (with all species as gases). An accurate value measured under standard conditions, with ethanol and water as liquids, is −1367 <span class="unit">kJ mol-1</span>.</p><p>Explain why the two values differ.</p>
      stem: "<p>由平均鍵焓算出的乙醇燃燒焓是 −1263 <span class=\"unit\">kJ mol-1</span>（所有物種均視為氣體）。在標準條件下準確量度所得的數值是 −1367 <span class=\"unit\">kJ mol-1</span>，此時乙醇和水均為液體。</p><p>解釋 (explain) 為何兩個數值不同。</p>",
      hints: [
        // EN: There are two separate reasons. One is about the word "average".
        "有兩個獨立的原因。其中一個與「平均」這個詞有關。",
        // EN: The other is about the states of ethanol and water at 298 K.
        "另一個與乙醇和水在 298 K 時的狀態有關。",
      ],
      // EN: <p>Two reasons are needed for two marks. "Heat loss" scores nothing here: no experiment was done for the bond-enthalpy value, and the measured value is described as accurate.</p>
      solution: "<p>要得 2 分，需要兩個原因。這裏寫「heat loss」（熱量損失）不得分：鍵焓的數值並沒有做實驗，而且量度值已說明是準確的。</p>",
      // EN: <p>Average bond enthalpies are averages over many compounds, so the bonds in ethanol, CO<sub>2</sub> and H<sub>2</sub>O do not have exactly these strengths. Bond enthalpies also apply only to gaseous species; under standard conditions water forms as a liquid (and ethanol starts as a liquid), and the energy changes for these changes of state are not included in the calculation.</p>
      answer: "<p>平均鍵焓是就許多化合物取的平均值，所以乙醇、CO<sub>2</sub> 和 H<sub>2</sub>O 中的鍵，強度並不剛好是這些數值。鍵焓也只適用於氣態物種；在標準條件下，水是以液態生成（乙醇起初也是液體），而這些物態變化的能量變化沒有計入計算之內。</p>",
      markscheme: [
        // EN: Bond enthalpies are average values (from a range of compounds), not the values for the specific bonds in these molecules.
        "鍵焓是平均值（就一系列化合物取的），而不是這些分子中特定的鍵的數值。",
        // EN: Bond enthalpies refer to the gaseous state, but ethanol / water are liquids under standard conditions, so the energy of the change of state (e.g. condensing water releases energy) is not included.
        "鍵焓指氣態，但乙醇／水在標準條件下是液體，所以物態變化的能量（例如水凝結時釋出能量）沒有計入。",
      ],
    },

    // ── r1-2-q009 · numeric · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q009": {
      // EN: <p>For the reaction <span class="chem">H2(g) + F2(g) -> 2HF(g)</span>, Δ<i>H</i> = −542 <span class="unit">kJ mol-1</span>.</p><p>The H–F bond enthalpy is 568 <span class="unit">kJ mol-1</span> (given). Use the booklet value for H–H to determine the F–F bond enthalpy, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>對於反應 <span class=\"chem\">H2(g) + F2(g) -> 2HF(g)</span>，Δ<i>H</i> = −542 <span class=\"unit\">kJ mol-1</span>。</p><p>H–F 鍵焓是 568 <span class=\"unit\">kJ mol-1</span>（已知）。利用手冊中 H–H 的數值，求出 (determine) F–F 鍵焓，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Write the bond-enthalpy equation with the unknown as <i>x</i>: −542 = (436 + <i>x</i>) − 2(568).
        "寫出鍵焓方程，把未知數設為 <i>x</i>：−542 = (436 + <i>x</i>) − 2(568)。",
        // EN: Solve for <i>x</i>.
        "解出 <i>x</i>。",
      ],
      // EN: <div class="worked__math">−542 = (436 + <i>x</i>) − 2(568)</div><div class="worked__math">−542 = <i>x</i> − 700</div><div class="worked__math"><i>x</i> = <strong>+158 <span class="unit">kJ mol-1</span></strong></div><p>A bond enthalpy is always positive. A negative answer here would mean the bonds-broken and bonds-formed terms had been swapped.</p>
      solution: "<div class=\"worked__math\">−542 = (436 + <i>x</i>) − 2(568)</div><div class=\"worked__math\">−542 = <i>x</i> − 700</div><div class=\"worked__math\"><i>x</i> = <strong>+158 <span class=\"unit\">kJ mol-1</span></strong></div><p>鍵焓必定是正值。如果這裏得出負值，就表示斷開的鍵和形成的鍵這兩項弄反了。</p>",
    },

    // ── r1-2-q010 · order · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q010": {
      // EN: <p>Put these steps in order to calculate an enthalpy change from average bond enthalpies.</p>
      stem: "<p>把這些步驟排成正確次序，以便由平均鍵焓計算焓變。</p>",
      options: [
        // EN: Write the balanced equation and draw the structure of every species, so that every bond is visible.
        "寫出配平方程，並畫出每個物種的結構，使每個鍵都看得見。",
        // EN: List the bonds broken in the reactants, multiplied by the coefficients, and add their bond enthalpies.
        "列出反應物中斷開的鍵，乘以系數，並把它們的鍵焓相加。",
        // EN: List the bonds formed in the products, multiplied by the coefficients, and add their bond enthalpies.
        "列出生成物中形成的鍵，乘以系數，並把它們的鍵焓相加。",
        // EN: Subtract: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).
        "相減：Δ<i>H</i> = Σ(斷開的鍵) − Σ(形成的鍵)。",
        // EN: Write the answer with its sign and the unit kJ mol<sup>−1</sup>.
        "寫出附有正負號和單位 kJ mol<sup>−1</sup> 的答案。",
      ],
      hints: [
        // EN: You cannot count bonds until you can see them.
        "看不到鍵，就無法數鍵。",
      ],
      // EN: <p>Structures first, then the two totals, then the subtraction, then the sign and unit. Most lost marks come from a bond that was never drawn, so the first step matters most.</p>
      solution: "<p>先畫結構，然後算出兩個總和，再相減，最後寫上正負號和單位。大部分失分都是因為有一個鍵從未畫出來，所以第一步最重要。</p>",
    },

    // ── r1-2-q011 · numeric · challenge · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q011": {
      // EN: <p>Use average bond enthalpies from the data booklet to estimate the energy released, in <span class="unit">kJ</span>, when 10.0 <span class="unit">g</span> of methane burns completely to form carbon dioxide and water vapour.</p><p><i>A</i><sub>r</sub>: C = 12.01, H = 1.01.</p>
      stem: "<p>利用數據手冊的平均鍵焓，估算 (estimate) 10.0 <span class=\"unit\">g</span> 甲烷完全燃燒生成二氧化碳和水蒸氣時釋出的能量，單位為 <span class=\"unit\">kJ</span>。</p><p><i>A</i><sub>r</sub>：C = 12.01，H = 1.01。</p>",
      hints: [
        // EN: First find Δ<i>H</i> per mole of CH<sub>4</sub> from bond enthalpies (break 4 C–H and 2 O=O; form 2 C=O and 4 O–H).
        "先由鍵焓求出每摩爾 CH<sub>4</sub> 的 Δ<i>H</i>（斷開 4 個 C–H 和 2 個 O=O；形成 2 個 C=O 和 4 個 O–H）。",
        // EN: Then find the amount of methane in 10.0 g and scale.
        "然後求出 10.0 g 甲烷的物質的量，再按比例計算。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = [4(414) + 2(498)] − [2(804) + 4(463)] = 2652 − 3460 = −808 <span class="unit">kJ mol-1</span></div><div class="worked__math"><i>n</i>(CH<sub>4</sub>) = 10.0 ÷ 16.05 = 0.6231 mol</div><div class="worked__math">Energy released = 0.6231 × 808 = <strong>503 <span class="unit">kJ</span></strong></div><p>The question asks for energy <em>released</em>, so a positive number is fine here. Written as an enthalpy change it would be −503 kJ.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = [4(414) + 2(498)] − [2(804) + 4(463)] = 2652 − 3460 = −808 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\"><i>n</i>(CH<sub>4</sub>) = 10.0 ÷ 16.05 = 0.6231 mol</div><div class=\"worked__math\">釋出的能量 = 0.6231 × 808 = <strong>503 <span class=\"unit\">kJ</span></strong></div><p>題目問的是<em>釋出</em>的能量，所以這裏寫正數就可以了。若寫成焓變，則是 −503 kJ。</p>",
    },

    // ── r1-2-q012 · mcq · challenge · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q012": {
      // EN: <p>For which reaction would Δ<i>H</i> calculated from bond enthalpies be closest to an accurate experimental value?</p>
      stem: "<p>對於哪個反應，由鍵焓算出的 Δ<i>H</i> 最接近準確的實驗值？</p>",
      options: [
        // EN: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>
        "<span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span>",
        // EN: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>
        "<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>",
        // EN: <span class="chem">C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)</span>
        "<span class=\"chem\">C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)</span>",
        // EN: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>",
      ],
      hints: [
        // EN: Two things make bond-enthalpy answers inaccurate: averaging, and non-gaseous species.
        "有兩件事使由鍵焓得出的答案不準確：取平均值，以及物種不是氣態。",
        // EN: For a diatomic molecule there is only one compound the value can come from.
        "雙原子分子的數值只可能來自一種化合物。",
      ],
      // EN: <p>Every species in H<sub>2</sub> + Cl<sub>2</sub> → 2HCl is a gas, and each bond is in a diatomic molecule. The H–H, Cl–Cl and H–Cl values come from those exact molecules, not from an average, so the calculated value matches experiment closely.</p>
      solution: "<p>H<sub>2</sub> + Cl<sub>2</sub> → 2HCl 中每個物種都是氣體，而且每個鍵都在雙原子分子中。H–H、Cl–Cl 和 H–Cl 的數值都來自這些確切的分子，而不是平均值，所以算出的數值與實驗值非常接近。</p>",
      misconception: {
        // EN (option B): Ethanol and water are liquids here, and bond enthalpies apply only to gases. The C–H, C–C and C–O values are also averages over many compounds.
        "1": "這裏的乙醇和水是液體，而鍵焓只適用於氣體。C–H、C–C 和 C–O 的數值也是就許多化合物取的平均值。",
        // EN (option C): Glucose is a solid and water a liquid, so the change-of-state energies are missing from a bond-enthalpy calculation. Many of its bond values are also averages.
        "2": "葡萄糖是固體，水是液體，所以鍵焓計算漏了物態變化的能量。它的許多鍵的數值也是平均值。",
        // EN (option D): The water is a liquid in this equation, so the energy released when it condenses is not counted in the bond-enthalpy calculation.
        "3": "這條方程中的水是液體，所以鍵焓計算沒有計入它凝結時釋出的能量。",
      },
    },

    // ── r1-2-q013 · numeric · challenge · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q013": {
      // EN: <p>Hydrogen peroxide decomposes: <span class="chem">2H2O2(g) -> 2H2O(g) + O2(g)</span>. Hydrogen peroxide has the structure H–O–O–H.</p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change <strong>per mole of hydrogen peroxide</strong>, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>過氧化氫分解：<span class=\"chem\">2H2O2(g) -> 2H2O(g) + O2(g)</span>。過氧化氫的結構是 H–O–O–H。</p><p>利用數據手冊的平均鍵焓，計算 (calculate) <strong>每摩爾過氧化氫</strong>的焓變，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: For the equation as written: break 4 O–H and 2 O–O; form 4 O–H and 1 O=O.
        "按所寫的方程：斷開 4 個 O–H 和 2 個 O–O；形成 4 個 O–H 和 1 個 O=O。",
        // EN: O–O 144, O=O 498. Then divide the answer for the equation by 2.
        "O–O 144，O=O 498。然後把方程的答案除以 2。",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(463) + 2(144) = 2140 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 4(463) + 498 = 2350 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(equation) = 2140 − 2350 = −210 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(per mol H<sub>2</sub>O<sub>2</sub>) = −210 ÷ 2 = <strong>−105 <span class="unit">kJ mol-1</span></strong></div><p>The O–H bonds cancel: in effect two weak O–O bonds are replaced by one strong O=O bond.</p>
      solution: "<div class=\"worked__math\">斷開的鍵 = 4(463) + 2(144) = 2140 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">形成的鍵 = 4(463) + 498 = 2350 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(方程) = 2140 − 2350 = −210 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(每摩爾 H<sub>2</sub>O<sub>2</sub>) = −210 ÷ 2 = <strong>−105 <span class=\"unit\">kJ mol-1</span></strong></div><p>O–H 鍵互相抵消：實際上是兩個弱的 O–O 鍵被一個強的 O=O 鍵取代。</p>",
    },

    // ── r1-2-q014 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q014": {
      // EN: <p>The combustion of propane is exothermic. Which statement explains this in terms of bonds?</p>
      stem: "<p>丙烷的燃燒是放熱的。以下哪項敘述從鍵的角度解釋這一點？</p>",
      options: [
        // EN: More energy is absorbed when the bonds in the reactants break than is released when the bonds in the products form.
        "反應物中的鍵斷開時吸收的能量，多於生成物中的鍵形成時釋出的能量。",
        // EN: More energy is released when the bonds in the products form than is absorbed when the bonds in the reactants break.
        "生成物中的鍵形成時釋出的能量，多於反應物中的鍵斷開時吸收的能量。",
        // EN: Energy is released when the bonds in propane break.
        "丙烷中的鍵斷開時釋出能量。",
        // EN: The products have more bonds than the reactants.
        "生成物的鍵比反應物多。",
      ],
      hints: [
        // EN: Exothermic means more energy out than in. Where does energy come out?
        "放熱表示釋出的能量比輸入的多。能量是在哪裏釋出的？",
      ],
      // EN: <p>Breaking bonds takes energy in; forming bonds gives energy out. Because Σ(bonds formed) is larger than Σ(bonds broken), there is a net release of energy, so Δ<i>H</i> is negative.</p>
      solution: "<p>斷鍵吸入能量；成鍵釋出能量。由於 Σ(形成的鍵) 大於 Σ(斷開的鍵)，所以淨結果是釋出能量，Δ<i>H</i> 為負值。</p>",
      misconception: {
        // EN (option A): That describes an endothermic reaction: overall energy would be taken in.
        "0": "這描述的是吸熱反應：整體上會吸入能量。",
        // EN (option C): Bond breaking always absorbs energy. The energy comes from forming the strong C=O and O–H bonds.
        "2": "斷鍵必定吸收能量。能量來自形成強的 C=O 鍵和 O–H 鍵。",
        // EN (option D): Counting bonds is not enough. It is the total bond <em>enthalpy</em> that matters, and some bonds are much stronger than others.
        "3": "只數鍵的數目並不足夠。重要的是鍵的總<em>焓</em>，而有些鍵比其他的強得多。",
      },
    },

    // ── r1-2-q015 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q015": {
      // EN: <p>Which statement is Hess’s law?</p>
      stem: "<p>哪一項敘述是赫斯定律？</p>",
      options: [
        // EN: The enthalpy change for a reaction depends on the number of steps it takes.
        "反應的焓變取決於它所經過的步驟數目。",
        // EN: The enthalpy change for a reaction is independent of the pathway between the initial and final states.
        "反應的焓變與始態和終態之間的途徑無關。",
        // EN: The enthalpy change of a reaction equals the activation energy of the slowest step.
        "反應的焓變等於最慢一步的活化能。",
        // EN: Energy is released when bonds break and absorbed when bonds form.
        "鍵斷開時釋出能量，鍵形成時吸收能量。",
      ],
      hints: [
        // EN: Think of the height difference between the bottom and the top of a hill. Does it depend on the path you climb?
        "想像山腳和山頂之間的高度差。它與你選擇的攀登路線有關嗎？",
      ],
      // EN: <p>Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. It follows from the conservation of energy.</p>
      solution: "<p>赫斯定律：反應的焓變與始態和終態之間的途徑無關。它源自能量守恆。</p>",
      misconception: {
        // EN (option A): This is the opposite of Hess’s law. However many steps you take, the total enthalpy change between the same start and finish is the same.
        "0": "這與赫斯定律剛好相反。無論你經過多少個步驟，由相同的起點到相同的終點，總焓變都是一樣的。",
        // EN (option C): Activation energy is about rate (Reactivity 2.2), not about the overall enthalpy change.
        "2": "活化能與速率有關 (Reactivity 2.2)，而不是整體的焓變。",
        // EN (option D): This statement is wrong in itself (breaking absorbs, forming releases), and it is not Hess’s law.
        "3": "這句敘述本身就是錯的（斷鍵吸收能量，成鍵釋出能量），而且它並不是赫斯定律。",
      },
    },

    // ── r1-2-q016 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q016": {
      // EN: <p>For the reaction <span class="chem">A -> 2B</span>, Δ<i>H</i> = −120 <span class="unit">kJ mol-1</span>.</p><p>What is Δ<i>H</i> for <span class="chem">4B -> 2A</span>?</p>
      stem: "<p>對於反應 <span class=\"chem\">A -> 2B</span>，Δ<i>H</i> = −120 <span class=\"unit\">kJ mol-1</span>。</p><p><span class=\"chem\">4B -> 2A</span> 的 Δ<i>H</i> 是多少？</p>",
      options: [
        // EN: −240 <span class="unit">kJ mol-1</span>
        "−240 <span class=\"unit\">kJ mol-1</span>",
        // EN: +120 <span class="unit">kJ mol-1</span>
        "+120 <span class=\"unit\">kJ mol-1</span>",
        // EN: +60 <span class="unit">kJ mol-1</span>
        "+60 <span class=\"unit\">kJ mol-1</span>",
        // EN: +240 <span class="unit">kJ mol-1</span>
        "+240 <span class=\"unit\">kJ mol-1</span>",
      ],
      hints: [
        // EN: The new equation is the old one reversed, and also multiplied by 2.
        "新方程是舊方程反轉後，再乘以 2。",
      ],
      // EN: <div class="worked__math">Reverse: <span class="chem">2B -> A</span>, Δ<i>H</i> = +120 <span class="unit">kJ mol-1</span></div><div class="worked__math">Multiply by 2: <span class="chem">4B -> 2A</span>, Δ<i>H</i> = 2 × (+120) = <strong>+240 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">反轉：<span class=\"chem\">2B -> A</span>，Δ<i>H</i> = +120 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">乘以 2：<span class=\"chem\">4B -> 2A</span>，Δ<i>H</i> = 2 × (+120) = <strong>+240 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option A): You doubled the equation but did not change the sign. Reversing a reaction changes the sign of Δ<i>H</i>.
        "0": "你把方程乘了 2，卻沒有改變正負號。反轉反應，Δ<i>H</i> 的正負號就會改變。",
        // EN (option B): You reversed the equation but did not double it. The new equation uses twice as much of everything.
        "1": "你把方程反轉了，卻沒有乘以 2。新方程所用的每種物質都是原來的兩倍。",
        // EN (option C): You halved instead of doubling. 4B is twice 2B.
        "2": "你減半了，而不是加倍。4B 是 2B 的兩倍。",
      },
    },

    // ── r1-2-q017 · numeric · foundation · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q017": {
      // EN: <p>Use these equations:</p><p><span class="chem">2Cu(s) + O2(g) -> 2CuO(s)</span> &nbsp; Δ<i>H</i> = −314 <span class="unit">kJ mol-1</span></p><p><span class="chem">2Cu2O(s) + O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −292 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for <span class="chem">4Cu(s) + O2(g) -> 2Cu2O(s)</span>.</p>
      stem: "<p>利用以下方程：</p><p><span class=\"chem\">2Cu(s) + O2(g) -> 2CuO(s)</span> &nbsp; Δ<i>H</i> = −314 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">2Cu2O(s) + O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −292 <span class=\"unit\">kJ mol-1</span></p><p>計算 (calculate) <span class=\"chem\">4Cu(s) + O2(g) -> 2Cu2O(s)</span> 的 Δ<i>H</i>，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: You need 4Cu on the left, so double the first equation.
        "左邊需要 4Cu，所以把第一條方程乘以 2。",
        // EN: You need 2Cu<sub>2</sub>O on the right, so reverse the second equation. Then add.
        "右邊需要 2Cu<sub>2</sub>O，所以把第二條方程反轉。然後相加。",
      ],
      // EN: <div class="worked__math">2 × first: <span class="chem">4Cu(s) + 2O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −628 <span class="unit">kJ mol-1</span></div><div class="worked__math">reverse second: <span class="chem">4CuO(s) -> 2Cu2O(s) + O2(g)</span> &nbsp; Δ<i>H</i> = +292 <span class="unit">kJ mol-1</span></div><div class="worked__math">Add (4CuO and one O<sub>2</sub> cancel): Δ<i>H</i> = −628 + 292 = <strong>−336 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">2 × 第一條：<span class=\"chem\">4Cu(s) + 2O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −628 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">反轉第二條：<span class=\"chem\">4CuO(s) -> 2Cu2O(s) + O2(g)</span> &nbsp; Δ<i>H</i> = +292 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">相加（4CuO 和一個 O<sub>2</sub> 抵消）：Δ<i>H</i> = −628 + 292 = <strong>−336 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q018 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q018": {
      // EN: <p>Use these equations:</p><p><span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class="unit">kJ mol-1</span></p><p><span class="chem">CH3CHO(l) + 5/2O2(g) -> 2CO2(g) + 2H2O(l)</span> &nbsp; Δ<i>H</i> = −1167 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for the oxidation of ethanol to ethanal: <span class="chem">C2H5OH(l) + ½O2(g) -> CH3CHO(l) + H2O(l)</span>.</p>
      stem: "<p>利用以下方程：</p><p><span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">CH3CHO(l) + 5/2O2(g) -> 2CO2(g) + 2H2O(l)</span> &nbsp; Δ<i>H</i> = −1167 <span class=\"unit\">kJ mol-1</span></p><p>計算 (calculate) 乙醇氧化成乙醛的 Δ<i>H</i>，單位為 <span class=\"unit\">kJ mol-1</span>：<span class=\"chem\">C2H5OH(l) + ½O2(g) -> CH3CHO(l) + H2O(l)</span>。</p>",
      hints: [
        // EN: Ethanol is a reactant in the target, so keep the first equation as it is.
        "乙醇在目標方程中是反應物，所以保留第一條方程不變。",
        // EN: Ethanal is a product in the target, so reverse the second equation. Then add.
        "乙醛在目標方程中是生成物，所以把第二條方程反轉。然後相加。",
      ],
      // EN: <div class="worked__math">first: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; −1367</div><div class="worked__math">reverse second: <span class="chem">2CO2(g) + 2H2O(l) -> CH3CHO(l) + 5/2O2(g)</span> &nbsp; +1167</div><div class="worked__math">Add: 2CO<sub>2</sub> cancels, 2H<sub>2</sub>O cancels leaving H<sub>2</sub>O on the right, 3O<sub>2</sub> − 5/2O<sub>2</sub> leaves ½O<sub>2</sub> on the left</div><div class="worked__math">Δ<i>H</i> = −1367 + 1167 = <strong>−200 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">第一條：<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; −1367</div><div class=\"worked__math\">反轉第二條：<span class=\"chem\">2CO2(g) + 2H2O(l) -> CH3CHO(l) + 5/2O2(g)</span> &nbsp; +1167</div><div class=\"worked__math\">相加：2CO<sub>2</sub> 抵消，2H<sub>2</sub>O 抵消，右邊剩下 H<sub>2</sub>O，3O<sub>2</sub> − 5/2O<sub>2</sub> 使左邊剩下 ½O<sub>2</sub></div><div class=\"worked__math\">Δ<i>H</i> = −1367 + 1167 = <strong>−200 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q019 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q019": {
      // EN: <p>In an energy cycle, reactants X can be turned into products Y directly (Δ<i>H</i><sub>x</sub>). Both X and Y can also be turned into the same substances Z: X → Z has Δ<i>H</i><sub>1</sub> and Y → Z has Δ<i>H</i><sub>2</sub>.</p><p>Which expression gives Δ<i>H</i><sub>x</sub>?</p>
      stem: "<p>在一個能量循環中，反應物 X 可以直接變成生成物 Y (Δ<i>H</i><sub>x</sub>)。X 和 Y 也可以變成相同的物質 Z：X → Z 的焓變是 Δ<i>H</i><sub>1</sub>，Y → Z 的焓變是 Δ<i>H</i><sub>2</sub>。</p><p>哪個表達式給出 Δ<i>H</i><sub>x</sub>？</p>",
      options: [
        // EN: Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>
        "Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>",
        // EN: Δ<i>H</i><sub>1</sub> + Δ<i>H</i><sub>2</sub>
        "Δ<i>H</i><sub>1</sub> + Δ<i>H</i><sub>2</sub>",
        // EN: Δ<i>H</i><sub>2</sub> − Δ<i>H</i><sub>1</sub>
        "Δ<i>H</i><sub>2</sub> − Δ<i>H</i><sub>1</sub>",
        // EN: −Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>
        "−Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>",
      ],
      hints: [
        // EN: Write the indirect route from X to Y: X → Z, then Z → Y.
        "寫出由 X 到 Y 的間接途徑：X → Z，然後 Z → Y。",
        // EN: Going against an arrow changes the sign of its Δ<i>H</i>.
        "逆着箭嘴走，它的 Δ<i>H</i> 正負號會改變。",
      ],
      // EN: <p>Route X → Z → Y: the first step is Δ<i>H</i><sub>1</sub>; the second step is the reverse of Y → Z, so it is −Δ<i>H</i><sub>2</sub>. By Hess’s law Δ<i>H</i><sub>x</sub> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>. This is the shape of the cycle used with combustion data.</p>
      solution: "<p>途徑 X → Z → Y：第一步是 Δ<i>H</i><sub>1</sub>；第二步是 Y → Z 的逆向，所以是 −Δ<i>H</i><sub>2</sub>。根據赫斯定律，Δ<i>H</i><sub>x</sub> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>。這是使用燃燒數據的循環的形狀。</p>",
      misconception: {
        // EN (option B): The indirect route is X → Z then Z → Y. The second step goes against the Y → Z arrow, so its sign must change.
        "1": "間接途徑是 X → Z，然後 Z → Y。第二步逆着 Y → Z 的箭嘴走，所以它的正負號必須改變。",
        // EN (option C): This would be the route Y → X, the reverse of the one asked for.
        "2": "這是途徑 Y → X，即題目所問途徑的逆向。",
        // EN (option D): Only one of the two arrows is followed backwards. Going X → Z follows Δ<i>H</i><sub>1</sub> forwards.
        "3": "兩個箭嘴之中，只有一個要逆向。X → Z 是順着 Δ<i>H</i><sub>1</sub> 走。",
      },
    },

    // ── r1-2-q020 · numeric · challenge · SL · Reactivity 1.2.2 · 4 marks
    "r1-2-q020": {
      // EN: <p>The enthalpy change for <span class="chem">CuSO4(s) + 5H2O(l) -> CuSO4.5H2O(s)</span> cannot be measured directly. A student dissolves each solid in water instead.</p><p>Experiment 1: 0.0250 mol of anhydrous <span class="chem">CuSO4</span> is added to 50.0 g of water. The temperature rises by 7.9 K.</p><p>Experiment 2: 0.0250 mol of <span class="chem">CuSO4.5H2O</span> is added to 50.0 g of water. The temperature falls by 1.3 K.</p><p>Assume the mass heated is 50.0 g and <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate Δ<i>H</i> for the hydration reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p><span class=\"chem\">CuSO4(s) + 5H2O(l) -> CuSO4.5H2O(s)</span> 的焓變無法直接量度。一名學生改為把每種固體分別溶於水。</p><p>實驗 1：把 0.0250 mol 無水 <span class=\"chem\">CuSO4</span> 加入 50.0 g 水中。溫度上升 7.9 K。</p><p>實驗 2：把 0.0250 mol <span class=\"chem\">CuSO4.5H2O</span> 加入 50.0 g 水中。溫度下降 1.3 K。</p><p>假設被加熱的質量是 50.0 g，而 <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>。計算 (calculate) 水合反應的 Δ<i>H</i>，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Find Δ<i>H</i> for each dissolving with <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>. Watch the signs: one warms, one cools.
        "用 <i>Q</i> = <i>mc</i>Δ<i>T</i> 和 Δ<i>H</i> = −<i>Q</i>/<i>n</i>，求出每次溶解的 Δ<i>H</i>。留意正負號：一次升溫，一次降溫。",
        // EN: Both solids end as the same solution. Route: CuSO<sub>4</sub>(s) → solution, then solution → CuSO<sub>4</sub>·5H<sub>2</sub>O(s), which is the reverse of experiment 2.
        "兩種固體最終都成為相同的溶液。途徑：CuSO<sub>4</sub>(s) → 溶液，然後溶液 → CuSO<sub>4</sub>·5H<sub>2</sub>O(s)，這是實驗 2 的逆向。",
      ],
      // EN: <div class="worked__math">Exp 1: <i>Q</i> = 50.0 × 4.18 × 7.9 = 1651 J; Δ<i>H</i><sub>1</sub> = −1.651 kJ ÷ 0.0250 mol = −66.0 <span class="unit">kJ mol-1</span></div><div class="worked__math">Exp 2: <i>Q</i> = 50.0 × 4.18 × 1.3 = 272 J absorbed; Δ<i>H</i><sub>2</sub> = +0.272 kJ ÷ 0.0250 mol = +10.9 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(hydration) = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −66.0 − (+10.9) = <strong>−76.9 <span class="unit">kJ mol-1</span></strong></div><p>Hess’s law lets two reactions you <em>can</em> measure give the enthalpy change of one you cannot. The temperature changes are only given to 2 s.f., so −77 is also a fair answer.</p>
      solution: "<div class=\"worked__math\">實驗 1：<i>Q</i> = 50.0 × 4.18 × 7.9 = 1651 J；Δ<i>H</i><sub>1</sub> = −1.651 kJ ÷ 0.0250 mol = −66.0 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">實驗 2：<i>Q</i> = 50.0 × 4.18 × 1.3 = 272 J（吸收）；Δ<i>H</i><sub>2</sub> = +0.272 kJ ÷ 0.0250 mol = +10.9 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(水合) = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −66.0 − (+10.9) = <strong>−76.9 <span class=\"unit\">kJ mol-1</span></strong></div><p>赫斯定律讓你由兩個<em>可以</em>量度的反應，求出一個無法量度的反應的焓變。溫度變化只給出 2 位有效數字，所以 −77 也是合理的答案。</p>",
    },

    // ── r1-2-q021 · short · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q021": {
      // EN: <p>State Hess’s law and explain why it must be true.</p>
      stem: "<p>寫出 (state) 赫斯定律，並解釋 (explain) 它為何必定成立。</p>",
      hints: [
        // EN: The guiding question of this topic names the law that Hess’s law depends on.
        "本課題的引導問題，已點出赫斯定律所依據的定律。",
      ],
      // EN: <p>The second mark needs the idea of a cycle: out by one route, back by another, ending where you started with a net gain or loss of energy. That is impossible.</p>
      solution: "<p>第二分需要循環的概念：沿一條途徑出去，再沿另一條途徑回來，最後回到起點，卻有淨得或淨失的能量。這是不可能的。</p>",
      // EN: <p>The enthalpy change for a reaction is independent of the pathway between the initial and final states. If two routes between the same states had different enthalpy changes, you could go one way and come back the other and create (or destroy) energy, which breaks the law of conservation of energy.</p>
      answer: "<p>反應的焓變與始態和終態之間的途徑無關。如果相同兩個狀態之間的兩條途徑有不同的焓變，你就可以沿一條走過去，再沿另一條走回來，從而創造（或消滅）能量，這違反了能量守恆定律。</p>",
      markscheme: [
        // EN: Enthalpy change is independent of the route / pathway, depending only on the initial and final states.
        "焓變與途徑無關，只取決於始態和終態。",
        // EN: Otherwise energy could be created or destroyed by going round a cycle; this would break the law of conservation of energy.
        "否則沿循環走一圈，就可以創造或消滅能量；這會違反能量守恆定律。",
      ],
    },

    // ── r1-2-q022 · multi · foundation · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q022": {
      // EN: <p>Which statements about using thermochemical equations in Hess’s law are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些關於在赫斯定律中使用熱化學方程的敘述是正確的？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: When an equation is reversed, the sign of Δ<i>H</i> changes.
        "方程反轉時，Δ<i>H</i> 的正負號改變。",
        // EN: When an equation is multiplied by 2, Δ<i>H</i> is multiplied by 2.
        "方程乘以 2 時，Δ<i>H</i> 也乘以 2。",
        // EN: When equations are added, their Δ<i>H</i> values are added.
        "方程相加時，它們的 Δ<i>H</i> 值也相加。",
        // EN: When an equation is reversed, Δ<i>H</i> stays the same because the same bonds are involved.
        "方程反轉時，Δ<i>H</i> 保持不變，因為涉及的是相同的鍵。",
        // EN: When an equation is halved, Δ<i>H</i> is unchanged because Δ<i>H</i> is "per mole".
        "方程減半時，Δ<i>H</i> 不變，因為 Δ<i>H</i> 是「每摩爾」的。",
      ],
      hints: [
        // EN: Δ<i>H</i> belongs to the equation exactly as it is written.
        "Δ<i>H</i> 屬於按原樣寫出的方程。",
      ],
      // EN: <p>Reverse → change the sign. Multiply or divide → do the same to Δ<i>H</i>. Add equations → add Δ<i>H</i> values.</p>
      solution: "<p>反轉 → 改變正負號。乘或除 → 對 Δ<i>H</i> 做相同的運算。方程相加 → Δ<i>H</i> 值相加。</p>",
      misconception: {
        // EN (option D): The same bonds are involved, but the ones broken in one direction are formed in the other. So the energy flows the other way and the sign changes.
        "3": "涉及的確是相同的鍵，但一個方向斷開的鍵，在另一個方向是形成的。所以能量的流向相反，正負號就改變了。",
        // EN (option E): "Per mole" means per mole of the equation as written. Halving the equation halves the amounts, so Δ<i>H</i> is halved too.
        "4": "「每摩爾」指按所寫方程的每摩爾。把方程減半，各物質的量也減半，所以 Δ<i>H</i> 也減半。",
      },
    },

    // ── r1-2-q023 · numeric · challenge · SL · Reactivity 1.2.2 · 3 marks
    "r1-2-q023": {
      // EN: <p>Use these equations:</p><p><span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span> &nbsp; Δ<i>H</i> = −92 <span class="unit">kJ mol-1</span></p><p><span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span> &nbsp; Δ<i>H</i> = −572 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for <span class="chem">4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)</span>.</p>
      stem: "<p>利用以下方程：</p><p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> &nbsp; Δ<i>H</i> = −92 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span> &nbsp; Δ<i>H</i> = −572 <span class=\"unit\">kJ mol-1</span></p><p>計算 (calculate) <span class=\"chem\">4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)</span> 的 Δ<i>H</i>，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: NH<sub>3</sub> must be on the left with coefficient 4: reverse the first equation and multiply by 2.
        "NH<sub>3</sub> 必須在左邊，系數為 4：把第一條方程反轉，並乘以 2。",
        // EN: You need 6H<sub>2</sub>O: multiply the second equation by 3. Check that the H<sub>2</sub> cancels.
        "你需要 6H<sub>2</sub>O：把第二條方程乘以 3。檢查 H<sub>2</sub> 是否抵消。",
      ],
      // EN: <div class="worked__math">−2 × first: <span class="chem">4NH3(g) -> 2N2(g) + 6H2(g)</span> &nbsp; Δ<i>H</i> = +184 <span class="unit">kJ mol-1</span></div><div class="worked__math">3 × second: <span class="chem">6H2(g) + 3O2(g) -> 6H2O(l)</span> &nbsp; Δ<i>H</i> = −1716 <span class="unit">kJ mol-1</span></div><div class="worked__math">Add (6H<sub>2</sub> cancels): Δ<i>H</i> = 184 − 1716 = <strong>−1532 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">−2 × 第一條：<span class=\"chem\">4NH3(g) -> 2N2(g) + 6H2(g)</span> &nbsp; Δ<i>H</i> = +184 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">3 × 第二條：<span class=\"chem\">6H2(g) + 3O2(g) -> 6H2O(l)</span> &nbsp; Δ<i>H</i> = −1716 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">相加（6H<sub>2</sub> 抵消）：Δ<i>H</i> = 184 − 1716 = <strong>−1532 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q024 · order · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q024": {
      // EN: <p>Put these steps in order to find an enthalpy change by combining given equations.</p>
      stem: "<p>把這些步驟排成正確次序，以便組合已知方程來求焓變。</p>",
      options: [
        // EN: Write down the target equation and note which side each substance is on.
        "寫出目標方程，並記下每種物質在哪一邊。",
        // EN: Reverse any given equation that has a target substance on the wrong side, changing the sign of its Δ<i>H</i>.
        "把目標物質在錯誤一邊的已知方程反轉，並改變它的 Δ<i>H</i> 的正負號。",
        // EN: Multiply each equation so that the target substances have the right coefficients, multiplying its Δ<i>H</i> too.
        "把每條方程乘以適當倍數，使目標物質的系數正確，並把它的 Δ<i>H</i> 也乘以該倍數。",
        // EN: Add the equations, cancelling substances that appear on both sides, and check the result is the target equation.
        "把方程相加，抵消兩邊都有的物質，並檢查結果是否就是目標方程。",
        // EN: Add the Δ<i>H</i> values of the equations you used.
        "把你所用方程的 Δ<i>H</i> 值相加。",
      ],
      hints: [
        // EN: You cannot decide how to change an equation until you know what the target needs.
        "你要先知道目標方程需要甚麼，才能決定怎樣改動方程。",
      ],
      // EN: <p>Target first; then direction; then amounts; then add and check; then add the Δ<i>H</i> values. Checking that the sum really is the target catches most errors.</p>
      solution: "<p>先寫目標方程；然後決定方向；然後調整量；然後相加並檢查；最後把 Δ<i>H</i> 值相加。檢查總和是否真的是目標方程，可以發現大部分錯誤。</p>",
    },

    // ── r1-2-q025 · mcq · foundation · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q025": {
      // EN: <p>Which equation represents the standard enthalpy of formation of ethanol?</p>
      stem: "<p>哪條方程代表乙醇的標準生成焓？</p>",
      options: [
        // EN: <span class="chem">4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)</span>
        "<span class=\"chem\">4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)</span>",
        // EN: <span class="chem">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>
        "<span class=\"chem\">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>",
        // EN: <span class="chem">2C(g) + 6H(g) + O(g) -> C2H5OH(l)</span>
        "<span class=\"chem\">2C(g) + 6H(g) + O(g) -> C2H5OH(l)</span>",
        // EN: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>
        "<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>",
      ],
      hints: [
        // EN: Formation: one mole of the compound, from its elements in their standard states.
        "生成：1 摩爾化合物，由處於標準態的元素生成。",
      ],
      // EN: <p>ΔH<sub>f</sub><sup>⦵</sup> is the enthalpy change when one mole of a compound forms from its elements in their standard states under standard conditions: <span class="chem">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>.</p>
      solution: "<p>ΔH<sub>f</sub><sup>⦵</sup> 是在標準條件下，由處於標準態的元素生成 1 摩爾化合物時的焓變：<span class=\"chem\">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>。</p>",
      misconception: {
        // EN (option A): This makes 2 mol of ethanol. ΔH<sub>f</sub> is for <em>one</em> mole of the compound, so fractions such as ½O<sub>2</sub> are allowed.
        "0": "這會生成 2 mol 乙醇。ΔH<sub>f</sub> 是針對 <em>1</em> 摩爾化合物，所以可以使用 ½O<sub>2</sub> 這類分數。",
        // EN (option C): The elements must be in their standard states: carbon as solid graphite, hydrogen and oxygen as diatomic gases, not as gaseous atoms.
        "2": "元素必須處於標準態：碳是固態石墨，氫和氧是雙原子氣體，而不是氣態原子。",
        // EN (option D): This is the standard enthalpy of <em>combustion</em> of ethanol.
        "3": "這是乙醇的標準<em>燃燒</em>焓。",
      },
    },

    // ── r1-2-q026 · mcq · foundation · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q026": {
      // EN: <p>Which species has a standard enthalpy of formation of zero?</p>
      stem: "<p>哪個物種的標準生成焓為零？</p>",
      options: [
        // EN: <span class="chem">O3(g)</span>
        "<span class=\"chem\">O3(g)</span>",
        // EN: <span class="chem">O2(g)</span>
        "<span class=\"chem\">O2(g)</span>",
        // EN: <span class="chem">O(g)</span>
        "<span class=\"chem\">O(g)</span>",
        // EN: <span class="chem">H2O(l)</span>
        "<span class=\"chem\">H2O(l)</span>",
      ],
      hints: [
        // EN: Only an element <em>in its standard state</em> has ΔH<sub>f</sub> = 0.
        "只有<em>處於標準態</em>的元素，ΔH<sub>f</sub> 才等於 0。",
      ],
      // EN: <p>An element in its standard state is formed from itself with no change, so its ΔH<sub>f</sub><sup>⦵</sup> is zero. For oxygen the standard state is O<sub>2</sub>(g).</p>
      solution: "<p>處於標準態的元素由自身生成，沒有任何變化，所以它的 ΔH<sub>f</sub><sup>⦵</sup> 為零。氧的標準態是 O<sub>2</sub>(g)。</p>",
      misconception: {
        // EN (option A): Ozone is an element, but not in its standard state. The standard state of oxygen is O<sub>2</sub>(g), so forming O<sub>3</sub> from O<sub>2</sub> has an enthalpy change.
        "0": "臭氧是元素，但不是處於標準態。氧的標準態是 O<sub>2</sub>(g)，所以由 O<sub>2</sub> 生成 O<sub>3</sub> 有焓變。",
        // EN (option C): Gaseous oxygen atoms are not the standard state. Making them from O<sub>2</sub> needs energy to break the O=O bond.
        "2": "氣態氧原子不是標準態。由 O<sub>2</sub> 生成它們，需要能量去斷開 O=O 鍵。",
        // EN (option D): Water is a compound, and forming it from hydrogen and oxygen releases a lot of energy.
        "3": "水是化合物，由氫和氧生成它會釋出大量能量。",
      },
    },

    // ── r1-2-q027 · mcq · exam · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q027": {
      // EN: <p>Which equation represents the standard enthalpy of combustion of methanol?</p>
      stem: "<p>哪條方程代表甲醇的標準燃燒焓？</p>",
      options: [
        // EN: <span class="chem">2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)</span>
        "<span class=\"chem\">2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)</span>",
        // EN: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(g)</span>
        "<span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(g)</span>",
        // EN: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>",
        // EN: <span class="chem">CH3OH(l) + O2(g) -> CO(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH3OH(l) + O2(g) -> CO(g) + 2H2O(l)</span>",
      ],
      hints: [
        // EN: One mole of fuel, complete combustion, standard states at 298 K.
        "1 摩爾燃料，完全燃燒，在 298 K 的標準態。",
      ],
      // EN: <p>The standard enthalpy of combustion is for one mole of the substance burned completely in oxygen under standard conditions, with products in their standard states: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>.</p>
      solution: "<p>標準燃燒焓針對 1 摩爾物質在標準條件下於氧中完全燃燒，生成物處於標準態：<span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>。</p>",
      misconception: {
        // EN (option A): This is correct chemistry but for 2 mol of methanol. ΔH<sub>c</sub> is per mole of the substance burned.
        "0": "這條方程在化學上正確，但針對的是 2 mol 甲醇。ΔH<sub>c</sub> 是針對每摩爾燃燒的物質。",
        // EN (option B): Under standard conditions (298 K) water is a liquid. Using H<sub>2</sub>O(g) gives a different, less exothermic value.
        "1": "在標準條件 (298 K) 下，水是液體。使用 H<sub>2</sub>O(g) 會得出另一個放熱程度較低的數值。",
        // EN (option D): This is incomplete combustion. ΔH<sub>c</sub> is for complete combustion, with carbon ending as CO<sub>2</sub>.
        "3": "這是不完全燃燒。ΔH<sub>c</sub> 針對完全燃燒，碳最終成為 CO<sub>2</sub>。",
      },
    },

    // ── r1-2-q028 · short · exam · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q028": {
      // EN: <p>Deduce the equation, including state symbols, for the reaction whose enthalpy change is the standard enthalpy of formation of glucose, <span class="chem">C6H12O6(s)</span>.</p>
      stem: "<p>推斷 (deduce) 一條附有物態符號的方程，其焓變就是葡萄糖 <span class=\"chem\">C6H12O6(s)</span> 的標準生成焓。</p>",
      hints: [
        // EN: Start from the elements in their standard states: carbon is a solid, hydrogen and oxygen are diatomic gases.
        "由處於標準態的元素開始：碳是固體，氫和氧是雙原子氣體。",
      ],
      // EN: <p>Count atoms in one glucose molecule: 6 C, 12 H (6 H<sub>2</sub>), 6 O (3 O<sub>2</sub>). Do not make 2 mol, and do not write H or O atoms.</p>
      solution: "<p>數一數一個葡萄糖分子中的原子：6 個 C，12 個 H（6 個 H<sub>2</sub>），6 個 O（3 個 O<sub>2</sub>）。不要生成 2 mol，也不要寫成 H 或 O 原子。</p>",
      // EN: <p><span class="chem">6C(s) + 6H2(g) + 3O2(g) -> C6H12O6(s)</span></p>
      answer: "<p><span class=\"chem\">6C(s) + 6H2(g) + 3O2(g) -> C6H12O6(s)</span></p>",
      markscheme: [
        // EN: Correct formulas, balanced, forming exactly one mole of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> from C, H<sub>2</sub> and O<sub>2</sub>.
        "化學式正確，已配平，由 C、H<sub>2</sub> 和 O<sub>2</sub> 剛好生成 1 摩爾 C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>。",
        // EN: Correct state symbols: C(s), H<sub>2</sub>(g), O<sub>2</sub>(g), C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s).
        "物態符號正確：C(s)、H<sub>2</sub>(g)、O<sub>2</sub>(g)、C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s)。",
      ],
    },

    // ── r1-2-q029 · multi · exam · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q029": {
      // EN: <p>Which pairs of enthalpy changes are equal? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些焓變配對是相等的？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(l)
        "H<sub>2</sub>(g) 的 ΔH<sub>c</sub><sup>⦵</sup> 和 H<sub>2</sub>O(l) 的 ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of C(graphite) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)
        "C(石墨) 的 ΔH<sub>c</sub><sup>⦵</sup> 和 CO<sub>2</sub>(g) 的 ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of CO(g) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)
        "CO(g) 的 ΔH<sub>c</sub><sup>⦵</sup> 和 CO<sub>2</sub>(g) 的 ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(g)
        "H<sub>2</sub>(g) 的 ΔH<sub>c</sub><sup>⦵</sup> 和 H<sub>2</sub>O(g) 的 ΔH<sub>f</sub><sup>⦵</sup>",
      ],
      hints: [
        // EN: Write both equations. If they are the same equation, the enthalpy changes are equal.
        "寫出兩條方程。如果它們是同一條方程，焓變就相等。",
      ],
      // EN: <p><span class="chem">H2(g) + ½O2(g) -> H2O(l)</span> is both the combustion of H<sub>2</sub> and the formation of H<sub>2</sub>O(l). <span class="chem">C(s) + O2(g) -> CO2(g)</span> is both the combustion of graphite and the formation of CO<sub>2</sub>.</p>
      solution: "<p><span class=\"chem\">H2(g) + ½O2(g) -> H2O(l)</span> 既是 H<sub>2</sub> 的燃燒，也是 H<sub>2</sub>O(l) 的生成。<span class=\"chem\">C(s) + O2(g) -> CO2(g)</span> 既是石墨的燃燒，也是 CO<sub>2</sub> 的生成。</p>",
      misconception: {
        // EN (option C): Burning CO starts from a compound, CO, not from the elements. Its equation is CO + ½O<sub>2</sub> → CO<sub>2</sub>, which is not a formation equation.
        "2": "燃燒 CO 是由化合物 CO 開始，而不是由元素開始。它的方程是 CO + ½O<sub>2</sub> → CO<sub>2</sub>，並不是生成方程。",
        // EN (option D): The standard combustion of hydrogen gives liquid water. Gaseous water is a different state with a different enthalpy.
        "3": "氫的標準燃燒生成液態水。氣態水是另一種物態，焓也不同。",
      },
    },

    // ── r1-2-q030 · short · foundation · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q030": {
      // EN: <p>Define the <strong>standard enthalpy of combustion</strong> of a substance.</p>
      stem: "<p>定義 (define) 物質的<strong>標準燃燒焓</strong>。</p>",
      hints: [
        // EN: Three ideas: how much substance, how completely it burns, and under what conditions.
        "三個概念：物質的量、燃燒有多完全，以及在甚麼條件下。",
      ],
      // EN: <p>"One mole" and "completely" are the words most often missing. Standard conditions are 100 kPa and 298 K.</p>
      solution: "<p>最常漏掉的是「one mole」（1 摩爾）和「completely」（完全）這兩個詞。標準條件是 100 kPa 和 298 K。</p>",
      // EN: <p>The enthalpy change when one mole of a substance is completely burned in (excess) oxygen under standard conditions (100 kPa, 298 K), with all substances in their standard states.</p>
      answer: "<p>在標準條件 (100 kPa，298 K) 下，1 摩爾物質在（過量）氧中完全燃燒時的焓變，所有物質均處於標準態。</p>",
      markscheme: [
        // EN: Enthalpy change when one mole of the substance is burned completely / in excess oxygen.
        "1 摩爾物質完全燃燒／在過量氧中燃燒時的焓變。",
        // EN: Under standard conditions (100 kPa and 298 K) / with reactants and products in their standard states.
        "在標準條件 (100 kPa 和 298 K) 下／反應物和生成物處於標準態。",
      ],
    },

    // ── r1-2-q031 · numeric · foundation · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q031": {
      // EN: <p>Calcium carbonate decomposes when heated: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CaCO3(s)</span></th><td class="num">−1207</td></tr><tr><th scope="row"><span class="chem">CaO(s)</span></th><td class="num">−635</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−394</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of the reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>碳酸鈣受熱分解：<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>已知的標準生成焓</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CaCO3(s)</span></th><td class=\"num\">−1207</td></tr><tr><th scope=\"row\"><span class=\"chem\">CaO(s)</span></th><td class=\"num\">−635</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−394</td></tr></tbody></table></div><p>計算 (calculate) 這個反應的標準焓變，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants).
        "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(生成物) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(反應物)。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = −635 + (−394) = −1029 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = −1207 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1029 − (−1207) = <strong>+178 <span class="unit">kJ mol-1</span></strong></div><p>The reaction is endothermic, which is why limestone has to be heated strongly to decompose.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(生成物) = −635 + (−394) = −1029 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(反應物) = −1207 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1029 − (−1207) = <strong>+178 <span class=\"unit\">kJ mol-1</span></strong></div><p>這個反應是吸熱的，這就是石灰石必須強力加熱才會分解的原因。</p>",
    },

    // ── r1-2-q032 · mcq · exam · AHL · Reactivity 1.2.4 · 1 mark
    "r1-2-q032": {
      // EN: <p>Use the given data to find the standard enthalpy change for <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H5OH(l)</span></th><td class="num">−278</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−394</td></tr><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">−286</td></tr></tbody></table></div>
      stem: "<p>利用已知數據，求 <span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> 的標準焓變。</p><div class=\"table-scroll\"><table class=\"data\"><caption>已知的標準生成焓</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H5OH(l)</span></th><td class=\"num\">−278</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−394</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">−286</td></tr></tbody></table></div>",
      options: [
        // EN: +1368 <span class="unit">kJ mol-1</span>
        "+1368 <span class=\"unit\">kJ mol-1</span>",
        // EN: −796 <span class="unit">kJ mol-1</span>
        "−796 <span class=\"unit\">kJ mol-1</span>",
        // EN: −1368 <span class="unit">kJ mol-1</span>
        "−1368 <span class=\"unit\">kJ mol-1</span>",
        // EN: −1646 <span class="unit">kJ mol-1</span>
        "−1646 <span class=\"unit\">kJ mol-1</span>",
      ],
      hints: [
        // EN: ΔH<sub>f</sub> of O<sub>2</sub>(g) is zero. Multiply each value by its coefficient.
        "O<sub>2</sub>(g) 的 ΔH<sub>f</sub> 為零。把每個數值乘以它的系數。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1646 − (−278) = <strong>−1368 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(生成物) = 2(−394) + 3(−286) = −788 − 858 = −1646 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(反應物) = −278 + 3(0) = −278 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1646 − (−278) = <strong>−1368 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option A): You used reactants − products. With formation data it is products − reactants.
        "0": "你用了反應物 − 生成物。使用生成數據時，應為生成物 − 反應物。",
        // EN (option B): You used the ΔH<sub>f</sub> of water once. The equation has 3H<sub>2</sub>O, so multiply by 3.
        "1": "你只用了一次水的 ΔH<sub>f</sub>。方程中有 3H<sub>2</sub>O，所以要乘以 3。",
        // EN (option D): You left out the ethanol term. ΔH<sub>f</sub>(ethanol) is not zero; only elements in their standard states, such as O<sub>2</sub>, are zero.
        "3": "你漏了乙醇這一項。乙醇的 ΔH<sub>f</sub> 不是零；只有處於標準態的元素（例如 O<sub>2</sub>）才是零。",
      },
    },

    // ── r1-2-q033 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q033": {
      // EN: <p>Propane cannot be made directly from carbon and hydrogen in a calorimeter, but its enthalpy of formation can be found from combustion data.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C(s)</span></th><td class="num">−394</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">−286</td></tr><tr><th scope="row"><span class="chem">C3H8(g)</span></th><td class="num">−2219</td></tr></tbody></table></div><p>Calculate the standard enthalpy of formation of propane, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>丙烷無法在量熱計中由碳和氫直接製成，但它的生成焓可以由燃燒數據求出。</p><div class=\"table-scroll\"><table class=\"data\"><caption>已知的標準燃燒焓</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C(s)</span></th><td class=\"num\">−394</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">−286</td></tr><tr><th scope=\"row\"><span class=\"chem\">C3H8(g)</span></th><td class=\"num\">−2219</td></tr></tbody></table></div><p>計算 (calculate) 丙烷的標準生成焓，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Target: <span class="chem">3C(s) + 4H2(g) -> C3H8(g)</span>.
        "目標方程：<span class=\"chem\">3C(s) + 4H2(g) -> C3H8(g)</span>。",
        // EN: With combustion data: Δ<i>H</i> = ΣΔ<i>H</i><sub>c</sub>(reactants) − ΣΔ<i>H</i><sub>c</sub>(products).
        "使用燃燒數據：Δ<i>H</i> = ΣΔ<i>H</i><sub>c</sub>(反應物) − ΣΔ<i>H</i><sub>c</sub>(生成物)。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = −2219 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>f</sub><sup>⦵</sup>(C<sub>3</sub>H<sub>8</sub>) = −2326 − (−2219) = <strong>−107 <span class="unit">kJ mol-1</span></strong></div><p>Using products − reactants by mistake gives +107: the right size with the wrong sign. Tables list −104 or −105 kJ mol<sup>−1</sup>; small differences come from rounding of data from different sources.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(反應物) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(生成物) = −2219 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>f</sub><sup>⦵</sup>(C<sub>3</sub>H<sub>8</sub>) = −2326 − (−2219) = <strong>−107 <span class=\"unit\">kJ mol-1</span></strong></div><p>誤用生成物 − 反應物會得出 +107：數值正確，正負號錯誤。數據表列出 −104 或 −105 kJ mol<sup>−1</sup>；細小的差異來自不同來源的數據的捨入。</p>",
    },

    // ── r1-2-q034 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q034": {
      // EN: <p>In the manufacture of nitric acid, ammonia is oxidized: <span class="chem">4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">−46</td></tr><tr><th scope="row"><span class="chem">NO(g)</span></th><td class="num">+90</td></tr><tr><th scope="row"><span class="chem">H2O(g)</span></th><td class="num">−242</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of the reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>製造硝酸時，氨會被氧化：<span class=\"chem\">4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>已知的標準生成焓</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">−46</td></tr><tr><th scope=\"row\"><span class=\"chem\">NO(g)</span></th><td class=\"num\">+90</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(g)</span></th><td class=\"num\">−242</td></tr></tbody></table></div><p>計算 (calculate) 這個反應的標準焓變，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Multiply each ΔH<sub>f</sub> by its coefficient. O<sub>2</sub> counts as zero.
        "把每個 ΔH<sub>f</sub> 乘以它的系數。O<sub>2</sub> 視為零。",
        // EN: NO has a positive ΔH<sub>f</sub>; keep its sign.
        "NO 的 ΔH<sub>f</sub> 是正值；保留它的正負號。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = 4(+90) + 6(−242) = 360 − 1452 = −1092 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = 4(−46) + 5(0) = −184 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1092 − (−184) = <strong>−908 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(生成物) = 4(+90) + 6(−242) = 360 − 1452 = −1092 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(反應物) = 4(−46) + 5(0) = −184 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1092 − (−184) = <strong>−908 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q035 · mcq · foundation · AHL · Reactivity 1.2.4 · 1 mark
    "r1-2-q035": {
      // EN: <p>Which expression gives the standard enthalpy change of a reaction from standard enthalpies of <strong>combustion</strong>?</p>
      stem: "<p>哪個表達式可由標準<strong>燃燒</strong>焓求出反應的標準焓變？</p>",
      options: [
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(products) − ΣΔH<sub>c</sub><sup>⦵</sup>(reactants)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(生成物) − ΣΔH<sub>c</sub><sup>⦵</sup>(反應物)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) + ΣΔH<sub>c</sub><sup>⦵</sup>(products)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(反應物) + ΣΔH<sub>c</sub><sup>⦵</sup>(生成物)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) − ΣΔH<sub>c</sub><sup>⦵</sup>(products)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(反應物) − ΣΔH<sub>c</sub><sup>⦵</sup>(生成物)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(products) only, because the reactants are burned
        "只有 ΣΔH<sub>c</sub><sup>⦵</sup>(生成物)，因為被燃燒的是反應物",
      ],
      hints: [
        // EN: Picture the cycle: reactants → combustion products → back up to products.
        "想像這個循環：反應物 → 燃燒生成物 → 再向上回到生成物。",
      ],
      // EN: <p>Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products). Both this and the formation formula are in the data booklet; the skill is choosing the right one.</p>
      solution: "<p>Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(反應物) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(生成物)。這條和生成公式都在數據手冊內；技巧在於選出正確的一條。</p>",
      misconception: {
        // EN (option A): That is the order for formation data. Combustion arrows point <em>down</em> from the reactants and products, so the order is reversed.
        "0": "那是生成數據的次序。燃燒的箭嘴由反應物和生成物<em>向下</em>指，所以次序相反。",
        // EN (option B): In a cycle one arrow is followed forwards and the other backwards, so one sum is subtracted.
        "1": "在循環中，一個箭嘴順着走，另一個逆着走，所以其中一個總和要減去。",
        // EN (option D): Both reactants and products can be burned to the same combustion products; both sums are needed.
        "3": "反應物和生成物都可以燃燒成相同的燃燒生成物；兩個總和都需要。",
      },
    },

    // ── r1-2-q036 · numeric · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q036": {
      // EN: <p>The standard enthalpy of combustion of ethanol, <span class="chem">C2H5OH(l)</span>, is −1367 <span class="unit">kJ mol-1</span>. The standard enthalpies of formation of <span class="chem">CO2(g)</span> and <span class="chem">H2O(l)</span> are −394 and −286 <span class="unit">kJ mol-1</span>.</p><p>Calculate the standard enthalpy of formation of ethanol, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>乙醇 <span class=\"chem\">C2H5OH(l)</span> 的標準燃燒焓是 −1367 <span class=\"unit\">kJ mol-1</span>。<span class=\"chem\">CO2(g)</span> 和 <span class=\"chem\">H2O(l)</span> 的標準生成焓分別是 −394 和 −286 <span class=\"unit\">kJ mol-1</span>。</p><p>計算 (calculate) 乙醇的標準生成焓，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Write the combustion equation and apply the formation formula to it, with ΔH<sub>f</sub>(ethanol) as the unknown <i>x</i>.
        "寫出燃燒方程，並把生成公式套用在它上面，把乙醇的 ΔH<sub>f</sub> 設為未知數 <i>x</i>。",
        // EN: −1367 = [2(−394) + 3(−286)] − <i>x</i>.
        "−1367 = [2(−394) + 3(−286)] − <i>x</i>。",
      ],
      // EN: <div class="worked__math"><span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class="unit">kJ mol-1</span></div><div class="worked__math">−1367 = [2(−394) + 3(−286)] − [<i>x</i> + 3(0)]</div><div class="worked__math">−1367 = −1646 − <i>x</i></div><div class="worked__math"><i>x</i> = −1646 + 1367 = <strong>−279 <span class="unit">kJ mol-1</span></strong></div><p>The trick is to see the combustion reaction as just another reaction whose Δ<i>H</i> is known, then solve for the missing formation value. Tables list −278 kJ mol<sup>−1</sup>; the one-unit gap comes from rounding in the data.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">−1367 = [2(−394) + 3(−286)] − [<i>x</i> + 3(0)]</div><div class=\"worked__math\">−1367 = −1646 − <i>x</i></div><div class=\"worked__math\"><i>x</i> = −1646 + 1367 = <strong>−279 <span class=\"unit\">kJ mol-1</span></strong></div><p>竅門是把燃燒反應當作另一個 Δ<i>H</i> 已知的反應，然後解出缺失的生成焓。數據表列出 −278 kJ mol<sup>−1</sup>；相差一個單位是來自數據的捨入。</p>",
    },

    // ── r1-2-q037 · numeric · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q037": {
      // EN: <p>Yeast ferments glucose: <span class="chem">C6H12O6(s) -> 2C2H5OH(l) + 2CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C6H12O6(s)</span></th><td class="num">−2803</td></tr><tr><th scope="row"><span class="chem">C2H5OH(l)</span></th><td class="num">−1367</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of fermentation, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>酵母使葡萄糖發酵：<span class=\"chem\">C6H12O6(s) -> 2C2H5OH(l) + 2CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>已知的標準燃燒焓</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C6H12O6(s)</span></th><td class=\"num\">−2803</td></tr><tr><th scope=\"row\"><span class=\"chem\">C2H5OH(l)</span></th><td class=\"num\">−1367</td></tr></tbody></table></div><p>計算 (calculate) 發酵的標準焓變，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: What is the enthalpy of combustion of CO<sub>2</sub>? It cannot burn any further.
        "CO<sub>2</sub> 的燃燒焓是多少？它不能再燃燒了。",
        // EN: ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).
        "ΣΔH<sub>c</sub>(反應物) − ΣΔH<sub>c</sub>(生成物)。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = −2803 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = 2(−1367) + 2(0) = −2734 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −2803 − (−2734) = <strong>−69 <span class="unit">kJ mol-1</span></strong></div><p>CO<sub>2</sub> is already fully oxidized, so it has no enthalpy of combustion: it counts as zero, just as an element counts as zero in a formation calculation.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(反應物) = −2803 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(生成物) = 2(−1367) + 2(0) = −2734 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −2803 − (−2734) = <strong>−69 <span class=\"unit\">kJ mol-1</span></strong></div><p>CO<sub>2</sub> 已經完全氧化，所以沒有燃燒焓：它視為零，就像元素在生成焓計算中視為零一樣。</p>",
    },

    // ── r1-2-q038 · short · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q038": {
      // EN: <p>Two students find Δ<i>H</i> for <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O</span>. Student A uses average bond enthalpies and gets −808 <span class="unit">kJ mol-1</span>. Student B uses standard enthalpies of formation (CO<sub>2</sub> −394, H<sub>2</sub>O(l) −286, CH<sub>4</sub> −75 <span class="unit">kJ mol-1</span>) and gets −891 <span class="unit">kJ mol-1</span>.</p><p>Explain why B’s value is more exothermic, and state which value is more reliable for the standard reaction.</p>
      stem: "<p>兩名學生求 <span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O</span> 的 Δ<i>H</i>。學生 A 用平均鍵焓，得出 −808 <span class=\"unit\">kJ mol-1</span>。學生 B 用標準生成焓（CO<sub>2</sub> −394，H<sub>2</sub>O(l) −286，CH<sub>4</sub> −75 <span class=\"unit\">kJ mol-1</span>），得出 −891 <span class=\"unit\">kJ mol-1</span>。</p><p>解釋 (explain) 為何 B 的數值放熱程度較大，並指出 (state) 對這個標準反應來說，哪個數值較可靠。</p>",
      hints: [
        // EN: Compare the state of water in each method.
        "比較兩種方法中水的狀態。",
        // EN: Which data set describes the actual molecules in this reaction?
        "哪一組數據描述的是這個反應中的實際分子？",
      ],
      // EN: <div class="worked__math">Check: ΔH (B) = [−394 + 2(−286)] − [−75] = −966 + 75 = −891 <span class="unit">kJ mol-1</span></div><p>Most of the 83 kJ difference is the energy released as 2 mol of water vapour condenses; the rest comes from using average bond enthalpies. Do not blame heat loss: neither value came from an experiment by these students.</p>
      solution: "<div class=\"worked__math\">檢查：ΔH (B) = [−394 + 2(−286)] − [−75] = −966 + 75 = −891 <span class=\"unit\">kJ mol-1</span></div><p>83 kJ 的差異，大部分來自 2 mol 水蒸氣凝結時釋出的能量；其餘來自使用平均鍵焓。不要歸咎於熱量損失：兩個數值都不是這兩名學生由實驗得來的。</p>",
      // EN: <p>Student B’s calculation has water as a liquid, the standard state at 298 K; bond enthalpies refer to gaseous water. Condensing 2 mol of water vapour releases extra energy, so B’s value is more exothermic. B’s value is also built from data measured for these exact compounds, whereas A’s bond enthalpies are averages over many compounds. So B’s value (−891 kJ mol⁻¹) is more reliable for the standard reaction.</p>
      answer: "<p>學生 B 的計算中，水是液體，這是它在 298 K 時的標準態；鍵焓則指氣態水。2 mol 水蒸氣凝結時會釋出額外的能量，所以 B 的數值放熱程度較大。B 的數值也是由針對這些確切化合物量度所得的數據建立的，而 A 的鍵焓則是就許多化合物取的平均值。所以對這個標準反應來說，B 的數值 (−891 kJ mol⁻¹) 較可靠。</p>",
      markscheme: [
        // EN: B has H<sub>2</sub>O as a liquid (standard state) while bond enthalpies apply to gaseous H<sub>2</sub>O.
        "B 把 H<sub>2</sub>O 當作液體（標準態），而鍵焓適用於氣態 H<sub>2</sub>O。",
        // EN: Condensation (gas → liquid) releases energy, so the value with liquid water is more exothermic.
        "凝結（氣 → 液）釋出能量，所以用液態水得出的數值放熱程度較大。",
        // EN: B’s value is more reliable: ΔH<sub>f</sub> data are specific to these compounds, while bond enthalpies are averages.
        "B 的數值較可靠：ΔH<sub>f</sub> 數據是針對這些化合物的，而鍵焓是平均值。",
      ],
    },

    // ── r1-2-q039 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q039": {
      // EN: <p>Use the given standard enthalpies of combustion to calculate the standard enthalpy change for <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span>, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H4(g)</span></th><td class="num">−1411</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">−286</td></tr><tr><th scope="row"><span class="chem">C2H6(g)</span></th><td class="num">−1560</td></tr></tbody></table></div>
      stem: "<p>利用已知的標準燃燒焓，計算 (calculate) <span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span> 的標準焓變，單位為 <span class=\"unit\">kJ mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><caption>已知的標準燃燒焓</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H4(g)</span></th><td class=\"num\">−1411</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">−286</td></tr><tr><th scope=\"row\"><span class=\"chem\">C2H6(g)</span></th><td class=\"num\">−1560</td></tr></tbody></table></div>",
      hints: [
        // EN: ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).
        "ΣΔH<sub>c</sub>(反應物) − ΣΔH<sub>c</sub>(生成物)。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = −1411 + (−286) = −1697 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = −1560 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1697 − (−1560) = <strong>−137 <span class="unit">kJ mol-1</span></strong></div><p>Compare: average bond enthalpies give −124 <span class="unit">kJ mol-1</span> for the same reaction. The difference comes from using averages.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(反應物) = −1411 + (−286) = −1697 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(生成物) = −1560 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1697 − (−1560) = <strong>−137 <span class=\"unit\">kJ mol-1</span></strong></div><p>比較：平均鍵焓對同一個反應給出 −124 <span class=\"unit\">kJ mol-1</span>。差異來自使用平均值。</p>",
    },

    // ── r1-2-q040 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q040": {
      // EN: <p>Which equation represents the lattice enthalpy of magnesium chloride, as defined in the IB data booklet?</p>
      stem: "<p>哪條方程代表氯化鎂的晶格焓（按 IB 數據手冊的定義）？</p>",
      options: [
        // EN: <span class="chem">MgCl2(s) -> Mg^2+(g) + 2Cl-(g)</span>
        "<span class=\"chem\">MgCl2(s) -> Mg^2+(g) + 2Cl-(g)</span>",
        // EN: <span class="chem">Mg^2+(g) + 2Cl-(g) -> MgCl2(s)</span>
        "<span class=\"chem\">Mg^2+(g) + 2Cl-(g) -> MgCl2(s)</span>",
        // EN: <span class="chem">Mg(s) + Cl2(g) -> MgCl2(s)</span>
        "<span class=\"chem\">Mg(s) + Cl2(g) -> MgCl2(s)</span>",
        // EN: <span class="chem">MgCl2(s) -> Mg(g) + 2Cl(g)</span>
        "<span class=\"chem\">MgCl2(s) -> Mg(g) + 2Cl(g)</span>",
      ],
      hints: [
        // EN: Lattice enthalpy in the booklet is positive. Which process must absorb energy?
        "手冊中的晶格焓是正值。哪個過程必須吸收能量？",
      ],
      // EN: <p>Lattice enthalpy: one mole of a solid ionic compound separated into its gaseous ions. It is always endothermic, e.g. +2540 <span class="unit">kJ mol-1</span> for MgCl<sub>2</sub>.</p>
      solution: "<p>晶格焓：1 摩爾固態離子化合物分離成氣態離子。它必定是吸熱的，例如 MgCl<sub>2</sub> 的晶格焓是 +2540 <span class=\"unit\">kJ mol-1</span>。</p>",
      misconception: {
        // EN (option B): This is the reverse process, used in some older textbooks. The booklet defines lattice enthalpy as breaking up the lattice, which is endothermic, so the values are positive.
        "1": "這是逆向過程，有些較舊的課本採用這種定義。手冊把晶格焓定義為拆開晶格，是吸熱的，所以數值為正。",
        // EN (option C): This is the enthalpy of formation of MgCl<sub>2</sub>.
        "2": "這是 MgCl<sub>2</sub> 的生成焓。",
        // EN (option D): The lattice separates into gaseous <em>ions</em>, not atoms.
        "3": "晶格分離成氣態<em>離子</em>，而不是原子。",
      },
    },

    // ── r1-2-q041 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q041": {
      // EN: <p>In a Born–Haber cycle for sodium chloride, what is the name of the enthalpy change for <span class="chem">Na(s) -> Na(g)</span>?</p>
      stem: "<p>在氯化鈉的玻恩–哈伯循環中，<span class=\"chem\">Na(s) -> Na(g)</span> 的焓變叫甚麼名稱？</p>",
      options: [
        // EN: Enthalpy of atomization of sodium
        "鈉的原子化焓",
        // EN: First ionization energy of sodium
        "鈉的第一電離能",
        // EN: Electron affinity of sodium
        "鈉的電子親合勢",
        // EN: Lattice enthalpy of sodium
        "鈉的晶格焓",
      ],
      hints: [
        // EN: Solid metal becomes gaseous atoms. What is made?
        "固態金屬變成氣態原子。生成了甚麼？",
      ],
      // EN: <p>Forming one mole of gaseous atoms from an element in its standard state is the enthalpy of atomization. For a metal it is the same as the enthalpy of sublimation.</p>
      solution: "<p>由處於標準態的元素生成 1 摩爾氣態原子，就是原子化焓。對金屬來說，它等於昇華焓。</p>",
      misconception: {
        // EN (option B): No electron is removed here, so it is not an ionization energy. Markschemes do not accept "ionization energy" for other steps.
        "1": "這裏沒有電子被移走，所以不是電離能。評分準則不接受把其他步驟稱為「ionization energy」（電離能）。",
        // EN (option C): Electron affinity is about adding an electron to a gaseous atom; no electron changes hand here.
        "2": "電子親合勢是指氣態原子得到一個電子；這裏沒有任何電子轉移。",
        // EN (option D): Lattice enthalpy belongs to an ionic compound, not to a metal.
        "3": "晶格焓屬於離子化合物，而不是金屬。",
      },
    },

    // ── r1-2-q042 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q042": {
      // EN: <p>The first electron affinity of oxygen is −141 <span class="unit">kJ mol-1</span>. Which statement about the second electron affinity of oxygen, <span class="chem">O-(g) + e- -> O^2-(g)</span>, is correct?</p>
      stem: "<p>氧的第一電子親合勢是 −141 <span class=\"unit\">kJ mol-1</span>。以下哪項關於氧的第二電子親合勢 <span class=\"chem\">O-(g) + e- -> O^2-(g)</span> 的敘述是正確的？</p>",
      options: [
        // EN: It is negative, because oxygen is very electronegative.
        "它是負值，因為氧的電負性很高。",
        // EN: It is negative and about twice the first electron affinity.
        "它是負值，而且約為第一電子親合勢的兩倍。",
        // EN: It is positive, because the electron is added to a negative ion, which repels it.
        "它是正值，因為電子加到帶負電的離子上，會受到排斥。",
        // EN: It is zero, because O<sup>−</sup> already has a stable octet.
        "它是零，因為 O<sup>−</sup> 已經有穩定的八隅體。",
      ],
      hints: [
        // EN: What is the charge on the species receiving the electron?
        "接受電子的物種帶有甚麼電荷？",
      ],
      // EN: <p>Adding a second electron means pushing it onto a negative ion. The repulsion must be overcome, so the process absorbs energy: the second electron affinity of oxygen is +753 <span class="unit">kJ mol-1</span>.</p>
      solution: "<p>加上第二個電子，就是把它推向一個帶負電的離子。必須克服排斥力，所以這個過程吸收能量：氧的第二電子親合勢是 +753 <span class=\"unit\">kJ mol-1</span>。</p>",
      misconception: {
        // EN (option A): Electronegativity is about attraction for a shared pair in a bond. Here an electron is being forced onto an ion that is already negative.
        "0": "電負性是指對鍵中共用電子對的吸引力。這裏是把一個電子強加到本來已帶負電的離子上。",
        // EN (option B): Successive electron affinities do not simply double. The second one has the opposite sign: +753 <span class="unit">kJ mol-1</span> (a typical textbook value).
        "1": "逐級的電子親合勢不會單純加倍。第二個的正負號相反：+753 <span class=\"unit\">kJ mol-1</span>（課本的典型數值）。",
        // EN (option D): O<sup>−</sup> has 7 outer electrons, not 8. The O<sup>2−</sup> ion is stable in a lattice only because the lattice enthalpy repays the energy.
        "3": "O<sup>−</sup> 有 7 個最外層電子，不是 8 個。O<sup>2−</sup> 離子能在晶格中穩定存在，只是因為晶格焓補償了所需的能量。",
      },
    },

    // ── r1-2-q043 · numeric · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q043": {
      // EN: <p>Use the data to determine the lattice enthalpy of sodium chloride, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Na (given)</th><td class="num">+107</td></tr><tr><th scope="row">½ × Cl–Cl bond enthalpy (given)</th><td class="num">+121</td></tr><tr><th scope="row">First ionization energy of Na</th><td class="num">+496</td></tr><tr><th scope="row">First electron affinity of Cl</th><td class="num">−349</td></tr><tr><th scope="row">Enthalpy of formation of NaCl(s) (given)</th><td class="num">−411</td></tr></tbody></table></div>
      stem: "<p>利用數據，求出 (determine) 氯化鈉的晶格焓，單位為 <span class=\"unit\">kJ mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><caption>數據</caption><thead><tr><th scope=\"col\">焓變</th><th scope=\"col\" class=\"num\">數值 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Na 的原子化（已知）</th><td class=\"num\">+107</td></tr><tr><th scope=\"row\">½ × Cl–Cl 鍵焓（已知）</th><td class=\"num\">+121</td></tr><tr><th scope=\"row\">Na 的第一電離能</th><td class=\"num\">+496</td></tr><tr><th scope=\"row\">Cl 的第一電子親合勢</th><td class=\"num\">−349</td></tr><tr><th scope=\"row\">NaCl(s) 的生成焓（已知）</th><td class=\"num\">−411</td></tr></tbody></table></div>",
      hints: [
        // EN: Going round the cycle: ΔH<sub>f</sub> = atomizations + IE + EA − ΔH<sub>latt</sub>.
        "沿循環走一圈：ΔH<sub>f</sub> = 原子化焓 + IE + EA − ΔH<sub>latt</sub>。",
        // EN: Rearrange: ΔH<sub>latt</sub> = (107 + 121 + 496 − 349) − (−411).
        "整理：ΔH<sub>latt</sub> = (107 + 121 + 496 − 349) − (−411)。",
      ],
      // EN: <div class="worked__math">Sum of steps to gaseous ions = 107 + 121 + 496 + (−349) = +375 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 375 − (−411) = <strong>+786 <span class="unit">kJ mol-1</span></strong></div><p>This is close to the booklet value, +790 <span class="unit">kJ mol-1</span>. The small difference arises because the data come from different sources. A negative answer means the lattice enthalpy was treated as the formation of the lattice.</p>
      solution: "<div class=\"worked__math\">到氣態離子的各步之和 = 107 + 121 + 496 + (−349) = +375 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 375 − (−411) = <strong>+786 <span class=\"unit\">kJ mol-1</span></strong></div><p>這與手冊值 +790 <span class=\"unit\">kJ mol-1</span> 很接近。出現小差異，是因為數據來自不同的來源。如果得出負值，就表示把晶格焓當作了晶格的形成。</p>",
    },

    // ── r1-2-q044 · numeric · exam · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q044": {
      // EN: <p>Use the data to determine the lattice enthalpy of magnesium oxide, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Mg (given)</th><td class="num">+148</td></tr><tr><th scope="row">½ × O=O bond enthalpy</th><td class="num">+249</td></tr><tr><th scope="row">First ionization energy of Mg</th><td class="num">+738</td></tr><tr><th scope="row">Second ionization energy of Mg (given)</th><td class="num">+1451</td></tr><tr><th scope="row">First electron affinity of O</th><td class="num">−141</td></tr><tr><th scope="row">Second electron affinity of O</th><td class="num">+753</td></tr><tr><th scope="row">Enthalpy of formation of MgO(s) (given)</th><td class="num">−602</td></tr></tbody></table></div>
      stem: "<p>利用數據，求出 (determine) 氧化鎂的晶格焓，單位為 <span class=\"unit\">kJ mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><caption>數據</caption><thead><tr><th scope=\"col\">焓變</th><th scope=\"col\" class=\"num\">數值 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Mg 的原子化（已知）</th><td class=\"num\">+148</td></tr><tr><th scope=\"row\">½ × O=O 鍵焓</th><td class=\"num\">+249</td></tr><tr><th scope=\"row\">Mg 的第一電離能</th><td class=\"num\">+738</td></tr><tr><th scope=\"row\">Mg 的第二電離能（已知）</th><td class=\"num\">+1451</td></tr><tr><th scope=\"row\">O 的第一電子親合勢</th><td class=\"num\">−141</td></tr><tr><th scope=\"row\">O 的第二電子親合勢</th><td class=\"num\">+753</td></tr><tr><th scope=\"row\">MgO(s) 的生成焓（已知）</th><td class=\"num\">−602</td></tr></tbody></table></div>",
      hints: [
        // EN: Both ionization energies of Mg and both electron affinities of O are needed for Mg<sup>2+</sup> and O<sup>2−</sup>.
        "形成 Mg<sup>2+</sup> 和 O<sup>2−</sup>，需要 Mg 的兩個電離能和 O 的兩個電子親合勢。",
        // EN: ΔH<sub>latt</sub> = (sum of steps to gaseous ions) − ΔH<sub>f</sub>.
        "ΔH<sub>latt</sub> = (到氣態離子的各步之和) − ΔH<sub>f</sub>。",
      ],
      // EN: <div class="worked__math">Sum = 148 + 249 + 738 + 1451 + (−141) + 753 = +3198 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 3198 − (−602) = <strong>+3800 <span class="unit">kJ mol-1</span></strong></div><p>The booklet lists +3791 <span class="unit">kJ mol-1</span>. Values calculated from data of different sources usually differ by a few kJ mol<sup>−1</sup>.</p>
      solution: "<div class=\"worked__math\">總和 = 148 + 249 + 738 + 1451 + (−141) + 753 = +3198 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 3198 − (−602) = <strong>+3800 <span class=\"unit\">kJ mol-1</span></strong></div><p>手冊列出 +3791 <span class=\"unit\">kJ mol-1</span>。由不同來源的數據算出的數值，通常相差幾 kJ mol<sup>−1</sup>。</p>",
    },

    // ── r1-2-q045 · numeric · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q045": {
      // EN: <p>Use the data to determine the lattice enthalpy of calcium oxide, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Ca (given)</th><td class="num">+178</td></tr><tr><th scope="row">½ × O=O bond enthalpy</th><td class="num">+249</td></tr><tr><th scope="row">First ionization energy of Ca</th><td class="num">+590</td></tr><tr><th scope="row">Second ionization energy of Ca (given)</th><td class="num">+1145</td></tr><tr><th scope="row">First electron affinity of O</th><td class="num">−141</td></tr><tr><th scope="row">Second electron affinity of O</th><td class="num">+753</td></tr><tr><th scope="row">Enthalpy of formation of CaO(s) (given)</th><td class="num">−635</td></tr></tbody></table></div>
      stem: "<p>利用數據，求出 (determine) 氧化鈣的晶格焓，單位為 <span class=\"unit\">kJ mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><caption>數據</caption><thead><tr><th scope=\"col\">焓變</th><th scope=\"col\" class=\"num\">數值 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Ca 的原子化（已知）</th><td class=\"num\">+178</td></tr><tr><th scope=\"row\">½ × O=O 鍵焓</th><td class=\"num\">+249</td></tr><tr><th scope=\"row\">Ca 的第一電離能</th><td class=\"num\">+590</td></tr><tr><th scope=\"row\">Ca 的第二電離能（已知）</th><td class=\"num\">+1145</td></tr><tr><th scope=\"row\">O 的第一電子親合勢</th><td class=\"num\">−141</td></tr><tr><th scope=\"row\">O 的第二電子親合勢</th><td class=\"num\">+753</td></tr><tr><th scope=\"row\">CaO(s) 的生成焓（已知）</th><td class=\"num\">−635</td></tr></tbody></table></div>",
      hints: [
        // EN: ΔH<sub>latt</sub> = (sum of the steps to gaseous ions) − ΔH<sub>f</sub>.
        "ΔH<sub>latt</sub> = (到氣態離子的各步之和) − ΔH<sub>f</sub>。",
      ],
      // EN: <div class="worked__math">Sum = 178 + 249 + 590 + 1145 + (−141) + 753 = +2774 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 2774 − (−635) = <strong>+3409 <span class="unit">kJ mol-1</span></strong></div><p>The booklet lists +3401 <span class="unit">kJ mol-1</span>; the small difference comes from combining data from different sources.</p>
      solution: "<div class=\"worked__math\">總和 = 178 + 249 + 590 + 1145 + (−141) + 753 = +2774 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 2774 − (−635) = <strong>+3409 <span class=\"unit\">kJ mol-1</span></strong></div><p>手冊列出 +3401 <span class=\"unit\">kJ mol-1</span>；小差異來自組合不同來源的數據。</p>",
    },

    // ── r1-2-q046 · mcq · exam · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q046": {
      // EN: <p>Values in <span class="unit">kJ mol-1</span>: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); first electron affinity of Cl −349; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p><p>What is the lattice enthalpy of MgCl<sub>2</sub>, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>數值單位為 <span class=\"unit\">kJ mol-1</span>：Mg 的原子化 +148（已知）；Mg 的第一和第二電離能 +738 和 +1451（第二電離能為已知）；Cl–Cl 鍵焓 242（已知）；Cl 的第一電子親合勢 −349；MgCl<sub>2</sub>(s) 的生成焓 −641（已知）。</p><p>MgCl<sub>2</sub> 的晶格焓是多少，單位為 <span class=\"unit\">kJ mol-1</span>？</p>",
      options: [
        // EN: +2522
        "+2522",
        // EN: +2750
        "+2750",
        // EN: +1071
        "+1071",
        // EN: +1240
        "+1240",
      ],
      hints: [
        // EN: Two chloride ions: two atomizations of chlorine (each ½ × 242) and two electron affinities.
        "兩個氯離子：氯的兩次原子化（每次 ½ × 242）和兩個電子親合勢。",
      ],
      // EN: <div class="worked__math">Sum = 148 + 738 + 1451 + 2(121) + 2(−349) = +1881 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 1881 − (−641) = <strong>+2522 <span class="unit">kJ mol-1</span></strong></div><p>The booklet value is +2540 <span class="unit">kJ mol-1</span>. A cycle built from data of different sources rarely closes to better than a few tens of kJ mol<sup>−1</sup> for a large lattice enthalpy.</p>
      solution: "<div class=\"worked__math\">總和 = 148 + 738 + 1451 + 2(121) + 2(−349) = +1881 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 1881 − (−641) = <strong>+2522 <span class=\"unit\">kJ mol-1</span></strong></div><p>手冊值是 +2540 <span class=\"unit\">kJ mol-1</span>。對於較大的晶格焓，由不同來源的數據建立的循環，很少能閉合到相差少於幾十 kJ mol<sup>−1</sup> 以內。</p>",
      misconception: {
        // EN (option B): You formed only one Cl<sup>−</sup> ion. MgCl<sub>2</sub> needs 2 × ½(242) for atomization and 2 × (−349) for electron affinity.
        "1": "你只形成了一個 Cl<sup>−</sup> 離子。MgCl<sub>2</sub> 的原子化需要 2 × ½(242)，電子親合勢需要 2 × (−349)。",
        // EN (option C): You left out the second ionization energy. Mg<sup>2+</sup> needs both electrons removed.
        "2": "你漏了第二電離能。Mg<sup>2+</sup> 需要移走兩個電子。",
        // EN (option D): You subtracted the enthalpy of formation instead of adding it. ΔH<sub>latt</sub> = (sum of steps) − ΔH<sub>f</sub>, and ΔH<sub>f</sub> is negative.
        "3": "你把生成焓減去了，而不是加上。ΔH<sub>latt</sub> = (各步之和) − ΔH<sub>f</sub>，而 ΔH<sub>f</sub> 是負值。",
      },
    },

    // ── r1-2-q047 · order · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q047": {
      // EN: <p>Without using data, put these compounds in order of lattice enthalpy, <strong>smallest first</strong>. Use the charges and sizes of the ions.</p>
      stem: "<p>不用數據，把這些化合物按晶格焓排序，<strong>最小的排最前</strong>。請利用離子的電荷和大小。</p>",
      options: [
        // EN: <span class="chem">KCl</span>
        "<span class=\"chem\">KCl</span>",
        // EN: <span class="chem">NaCl</span>
        "<span class=\"chem\">NaCl</span>",
        // EN: <span class="chem">NaF</span>
        "<span class=\"chem\">NaF</span>",
        // EN: <span class="chem">CaO</span>
        "<span class=\"chem\">CaO</span>",
        // EN: <span class="chem">MgO</span>
        "<span class=\"chem\">MgO</span>",
      ],
      hints: [
        // EN: Charge matters most: the 2+/2− oxides have far larger lattice enthalpies than the 1+/1− halides.
        "電荷的影響最大：2+／2− 的氧化物，晶格焓遠大於 1+／1− 的鹵化物。",
        // EN: With the same charges, smaller ions are closer together and attract more strongly.
        "電荷相同時，較小的離子靠得較近，吸引力較強。",
      ],
      // EN: <p>Booklet values: KCl 720 &lt; NaCl 790 &lt; NaF 930 &lt; CaO 3401 &lt; MgO 3791 <span class="unit">kJ mol-1</span>.</p><p>K<sup>+</sup> is larger than Na<sup>+</sup>, and Cl<sup>−</sup> is larger than F<sup>−</sup>, so the attraction rises from KCl to NaF. The oxides have doubly charged ions, so their lattice enthalpies are about four times larger; Mg<sup>2+</sup> is smaller than Ca<sup>2+</sup>.</p>
      solution: "<p>手冊的數值：KCl 720 &lt; NaCl 790 &lt; NaF 930 &lt; CaO 3401 &lt; MgO 3791 <span class=\"unit\">kJ mol-1</span>。</p><p>K<sup>+</sup> 比 Na<sup>+</sup> 大，Cl<sup>−</sup> 比 F<sup>−</sup> 大，所以吸引力由 KCl 到 NaF 逐步增強。氧化物含有帶雙電荷的離子，所以它們的晶格焓大約是四倍；Mg<sup>2+</sup> 比 Ca<sup>2+</sup> 小。</p>",
    },

    // ── r1-2-q048 · short · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q048": {
      // EN: <p>The lattice enthalpy of MgO is 3791 <span class="unit">kJ mol-1</span> and that of NaCl is 790 <span class="unit">kJ mol-1</span>. Explain the difference.</p>
      stem: "<p>MgO 的晶格焓是 3791 <span class=\"unit\">kJ mol-1</span>，NaCl 的晶格焓是 790 <span class=\"unit\">kJ mol-1</span>。解釋 (explain) 這個差異。</p>",
      hints: [
        // EN: Two factors decide the strength of the attraction between ions.
        "有兩個因素決定離子之間吸引力的強度。",
      ],
      // EN: <p>Say <em>ionic</em> radius, not atomic radius: markschemes have insisted on this. "Charge density" is also accepted.</p>
      solution: "<p>要說<em>離子</em>半徑，而不是原子半徑：評分準則對此十分堅持。「Charge density」（電荷密度）也被接受。</p>",
      // EN: <p>Mg<sup>2+</sup> and O<sup>2−</sup> have twice the charges of Na<sup>+</sup> and Cl<sup>−</sup>, and the Mg<sup>2+</sup> and O<sup>2−</sup> ions are smaller (smaller ionic radii), so they are closer together. Both make the electrostatic attraction between the ions much stronger, so more energy is needed to separate them.</p>
      answer: "<p>Mg<sup>2+</sup> 和 O<sup>2−</sup> 的電荷是 Na<sup>+</sup> 和 Cl<sup>−</sup> 的兩倍，而且 Mg<sup>2+</sup> 和 O<sup>2−</sup> 離子較小（離子半徑較小），所以靠得較近。兩者都使離子之間的靜電吸引力強得多，所以需要更多能量才能把它們分開。</p>",
      markscheme: [
        // EN: Higher ionic charges in MgO (2+ and 2−, compared with 1+ and 1−).
        "MgO 的離子電荷較高（2+ 和 2−，相對於 1+ 和 1−）。",
        // EN: Smaller ionic radii / ions closer together in MgO, so stronger electrostatic attraction (more energy to separate the ions).
        "MgO 的離子半徑較小／離子靠得較近，所以靜電吸引力較強（需要更多能量分離離子）。",
      ],
    },

    // ── r1-2-q049 · multi · foundation · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q049": {
      // EN: <p>Which enthalpy changes in the Born–Haber cycle for sodium oxide, <span class="chem">Na2O</span>, are <strong>exothermic</strong> (negative)? Select <strong>all</strong> that apply.</p>
      stem: "<p>在氧化鈉 <span class=\"chem\">Na2O</span> 的玻恩–哈伯循環中，哪些焓變是<strong>放熱</strong>的（負值）？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: Atomization of sodium
        "鈉的原子化",
        // EN: First ionization energy of sodium
        "鈉的第一電離能",
        // EN: First electron affinity of oxygen
        "氧的第一電子親合勢",
        // EN: Second electron affinity of oxygen
        "氧的第二電子親合勢",
        // EN: Lattice enthalpy of Na<sub>2</sub>O (booklet convention)
        "Na<sub>2</sub>O 的晶格焓（手冊慣例）",
        // EN: Enthalpy of formation of Na<sub>2</sub>O
        "Na<sub>2</sub>O 的生成焓",
      ],
      hints: [
        // EN: Only two steps release energy: one adds an electron to a neutral atom, and one makes the stable compound from its elements.
        "只有兩個步驟會釋出能量：一個是中性原子得到電子，一個是由元素生成穩定的化合物。",
      ],
      // EN: <p>Exothermic: the first electron affinity of O (−141 <span class="unit">kJ mol-1</span>) and the enthalpy of formation of Na<sub>2</sub>O. Every other step is endothermic.</p>
      solution: "<p>放熱的是：O 的第一電子親合勢 (−141 <span class=\"unit\">kJ mol-1</span>) 和 Na<sub>2</sub>O 的生成焓。其他每個步驟都是吸熱的。</p>",
      misconception: {
        // EN (option A): Turning a solid into a gas always needs energy.
        "0": "把固體變成氣體必定需要能量。",
        // EN (option B): Removing an electron from an atom always needs energy.
        "1": "由原子移走電子必定需要能量。",
        // EN (option D): The second electron is added to a negative ion and is repelled: +753 <span class="unit">kJ mol-1</span>.
        "3": "第二個電子加到負離子上，會受到排斥：+753 <span class=\"unit\">kJ mol-1</span>。",
        // EN (option E): In the booklet convention lattice enthalpy is the separation of the lattice, which is endothermic.
        "4": "按手冊慣例，晶格焓是晶格的分離，這是吸熱的。",
      },
    },

    // ── r1-2-q050 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q050": {
      // EN: <p>Use these values (<span class="unit">kJ mol-1</span>) to determine the second electron affinity of oxygen: atomization of Ca +178 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of O −141; lattice enthalpy of CaO +3401; enthalpy of formation of CaO(s) −635 (given).</p>
      stem: "<p>利用以下數值 (<span class=\"unit\">kJ mol-1</span>)，求出 (determine) 氧的第二電子親合勢：Ca 的原子化 +178（已知）；½ × O=O 鍵焓 +249；Ca 的第一和第二電離能 +590 和 +1145（第二電離能為已知）；O 的第一電子親合勢 −141；CaO 的晶格焓 +3401；CaO(s) 的生成焓 −635（已知）。</p>",
      hints: [
        // EN: Write the cycle equation with the second electron affinity as <i>x</i>: −635 = 178 + 249 + 590 + 1145 − 141 + <i>x</i> − 3401.
        "寫出循環方程，把第二電子親合勢設為 <i>x</i>：−635 = 178 + 249 + 590 + 1145 − 141 + <i>x</i> − 3401。",
      ],
      // EN: <div class="worked__math">−635 = 178 + 249 + 590 + 1145 + (−141) + <i>x</i> − 3401</div><div class="worked__math">−635 = <i>x</i> − 1380</div><div class="worked__math"><i>x</i> = <strong>+745 <span class="unit">kJ mol-1</span></strong></div><p>Positive, as expected: the electron is added to O<sup>−</sup>, which repels it. A typical textbook value is +753 <span class="unit">kJ mol-1</span>; data from different sources do not close a cycle exactly.</p>
      solution: "<div class=\"worked__math\">−635 = 178 + 249 + 590 + 1145 + (−141) + <i>x</i> − 3401</div><div class=\"worked__math\">−635 = <i>x</i> − 1380</div><div class=\"worked__math\"><i>x</i> = <strong>+745 <span class=\"unit\">kJ mol-1</span></strong></div><p>如預期是正值：電子加到 O<sup>−</sup> 上，會受到排斥。課本的典型數值是 +753 <span class=\"unit\">kJ mol-1</span>；來自不同來源的數據，不能令循環剛好閉合。</p>",
    },

    // ── r1-2-q051 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q051": {
      // EN: <p>Determine the lattice enthalpy of sodium oxide, <span class="chem">Na2O</span>, in <span class="unit">kJ mol-1</span>, from these values (<span class="unit">kJ mol-1</span>): atomization of Na +107 (given); first ionization energy of Na +496; ½ × O=O bond enthalpy +249; first and second electron affinities of O −141 and +753; enthalpy of formation of Na<sub>2</sub>O(s) −414 (given).</p>
      stem: "<p>根據以下數值 (<span class=\"unit\">kJ mol-1</span>)，求出 (determine) 氧化鈉 <span class=\"chem\">Na2O</span> 的晶格焓，單位為 <span class=\"unit\">kJ mol-1</span>：Na 的原子化 +107（已知）；Na 的第一電離能 +496；½ × O=O 鍵焓 +249；O 的第一和第二電子親合勢 −141 和 +753；Na<sub>2</sub>O(s) 的生成焓 −414（已知）。</p>",
      hints: [
        // EN: Na<sub>2</sub>O contains two Na<sup>+</sup> ions, so the sodium steps are doubled.
        "Na<sub>2</sub>O 含有兩個 Na<sup>+</sup> 離子，所以鈉的各步要乘以 2。",
      ],
      // EN: <div class="worked__math">Sum = 2(107) + 2(496) + 249 + (−141) + 753 = 214 + 992 + 249 − 141 + 753 = +2067 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 2067 − (−414) = <strong>+2481 <span class="unit">kJ mol-1</span></strong></div><p>Forgetting to double the sodium steps gives +1878.</p>
      solution: "<div class=\"worked__math\">總和 = 2(107) + 2(496) + 249 + (−141) + 753 = 214 + 992 + 249 − 141 + 753 = +2067 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 2067 − (−414) = <strong>+2481 <span class=\"unit\">kJ mol-1</span></strong></div><p>忘記把鈉的各步乘以 2，會得出 +1878。</p>",
    },

    // ── r1-2-q052 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q052": {
      // EN: <p>Use these values (<span class="unit">kJ mol-1</span>) to determine the first electron affinity of chlorine: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); lattice enthalpy of MgCl<sub>2</sub> +2540; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p>
      stem: "<p>利用以下數值 (<span class=\"unit\">kJ mol-1</span>)，求出 (determine) 氯的第一電子親合勢：Mg 的原子化 +148（已知）；Mg 的第一和第二電離能 +738 和 +1451（第二電離能為已知）；Cl–Cl 鍵焓 242（已知）；MgCl<sub>2</sub> 的晶格焓 +2540；MgCl<sub>2</sub>(s) 的生成焓 −641（已知）。</p>",
      hints: [
        // EN: MgCl<sub>2</sub>: two Cl atoms are made (2 × ½ × 242) and two electrons are added, so the electron affinity appears as 2<i>x</i>.
        "MgCl<sub>2</sub>：生成兩個 Cl 原子 (2 × ½ × 242)，並加上兩個電子，所以電子親合勢以 2<i>x</i> 出現。",
        // EN: −641 = 148 + 738 + 1451 + 242 + 2<i>x</i> − 2540.
        "−641 = 148 + 738 + 1451 + 242 + 2<i>x</i> − 2540。",
      ],
      // EN: <div class="worked__math">−641 = 148 + 738 + 1451 + 2(121) + 2<i>x</i> − 2540</div><div class="worked__math">−641 = 2<i>x</i> + 39</div><div class="worked__math">2<i>x</i> = −680, so <i>x</i> = <strong>−340 <span class="unit">kJ mol-1</span></strong></div><p>Forgetting to halve gives −680. The booklet value is −349 <span class="unit">kJ mol-1</span>; the difference comes from combining data from different sources.</p>
      solution: "<div class=\"worked__math\">−641 = 148 + 738 + 1451 + 2(121) + 2<i>x</i> − 2540</div><div class=\"worked__math\">−641 = 2<i>x</i> + 39</div><div class=\"worked__math\">2<i>x</i> = −680，所以 <i>x</i> = <strong>−340 <span class=\"unit\">kJ mol-1</span></strong></div><p>忘記減半會得出 −680。手冊值是 −349 <span class=\"unit\">kJ mol-1</span>；差異來自組合不同來源的數據。</p>",
    },

    // ── r1-2-q053 · short · challenge · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q053": {
      // EN: <p>Forming Mg<sup>2+</sup>(g) and O<sup>2−</sup>(g) from the elements needs about +3200 <span class="unit">kJ mol-1</span>, mostly for the second ionization energy of Mg and the second electron affinity of O. Use the Born–Haber cycle to explain why MgO still forms exothermically, and why "MgO" made of Mg<sup>+</sup> and O<sup>−</sup> ions does not exist.</p>
      stem: "<p>由元素生成 Mg<sup>2+</sup>(g) 和 O<sup>2−</sup>(g) 約需要 +3200 <span class=\"unit\">kJ mol-1</span>，主要用於 Mg 的第二電離能和 O 的第二電子親合勢。利用玻恩–哈伯循環，解釋 (explain) 為何 MgO 仍然是放熱地生成，以及為何由 Mg<sup>+</sup> 和 O<sup>−</sup> 離子組成的「MgO」並不存在。</p>",
      hints: [
        // EN: Compare the energy put in to make the ions with the energy given out when they come together.
        "比較生成離子所需輸入的能量，與離子聚合時釋出的能量。",
        // EN: How does the attraction between ions depend on their charges?
        "離子之間的吸引力與它們的電荷有何關係？",
      ],
      // EN: <p>This links Reactivity 1.2.5 to Structure 2.1: lattice enthalpy depends strongly on ionic charge. You are not expected to calculate the lattice enthalpy of the hypothetical compound.</p>
      solution: "<p>這把 Reactivity 1.2.5 與 Structure 2.1 聯繫起來：晶格焓在很大程度上取決於離子電荷。你不需要計算那個假設化合物的晶格焓。</p>",
      // EN: <p>The 2+ and 2− ions attract each other very strongly, so a very large amount of energy is released when the gaseous ions form the lattice (the reverse of the lattice enthalpy, −3791 kJ mol⁻¹). This is larger than the energy needed to make the ions, so ΔH<sub>f</sub> is negative. A lattice of Mg<sup>+</sup> and O<sup>−</sup> ions would save the second IE and second EA, but with only single charges its lattice enthalpy would be far smaller (roughly a quarter), so overall it would be much less stable than Mg<sup>2+</sup>O<sup>2−</sup>.</p>
      answer: "<p>2+ 和 2− 離子互相吸引得非常強，所以氣態離子形成晶格時會釋出非常大量的能量（即晶格焓的逆向，−3791 kJ mol⁻¹）。這比生成離子所需的能量大，所以 ΔH<sub>f</sub> 為負值。由 Mg<sup>+</sup> 和 O<sup>−</sup> 離子組成的晶格，雖然可以省去第二 IE 和第二 EA，但由於只有單電荷，它的晶格焓會小得多（約為四分之一），所以整體上遠不及 Mg<sup>2+</sup>O<sup>2−</sup> 穩定。</p>",
      markscheme: [
        // EN: Energy released when the gaseous 2+ and 2− ions form the lattice (−ΔH<sub>latt</sub>, about 3800 kJ mol⁻¹) is greater than the energy needed to form the ions, so ΔH<sub>f</sub> is negative.
        "氣態 2+ 和 2− 離子形成晶格時釋出的能量（−ΔH<sub>latt</sub>，約 3800 kJ mol⁻¹），大於生成離子所需的能量，所以 ΔH<sub>f</sub> 為負值。",
        // EN: With 1+ and 1− charges the lattice enthalpy would be much smaller (weaker attraction), which would not make up for it; so Mg<sup>2+</sup>O<sup>2−</sup> is the more stable compound.
        "電荷為 1+ 和 1− 時，晶格焓會小得多（吸引力較弱），不足以補償；所以 Mg<sup>2+</sup>O<sup>2−</sup> 是較穩定的化合物。",
      ],
    },

  }
});
