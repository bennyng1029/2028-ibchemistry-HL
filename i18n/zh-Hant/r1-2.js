/* r1-2 — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r1-2', {
  strings: {

    // page title (browser tab)
    "Reactivity 1.2 Energy cycles in reactions | IB Chem Lab": "Reactivity 1.2 反應中的能量循環 | IB Chem Lab",

    // Energy cycles in reactions > page header > p
    "Reactivity 1.2": "Reactivity 1.2",

    // Energy cycles in reactions > page header > h1
    "Energy cycles in reactions": "反應中的能量循環",

    // Energy cycles in reactions > page header > span
    "How does application of the law of conservation of energy help us to predict energy changes during reactions?": "應用能量守恆定律，如何幫助我們預測反應中的能量變化？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "Energy cannot be created or destroyed. This whole topic uses that one law to work out enthalpy changes you cannot measure directly. Bond enthalpies and Hess’s law with given equations are SL and HL core. Formation and combustion data and Born–Haber cycles are Additional HL. Tick each item when you can do it without notes.": "能量不能憑空產生或消失。整個課題都用這條定律，去求出無法直接量度的焓變。鍵焓和用已知方程的赫斯定律屬於 SL 和 HL 核心內容。生成數據、燃燒數據和玻恩–哈伯循環屬於 HL 附加內容。能不看筆記做到時，就在項目旁打剔。",

    // What you need to be able to do > checklist > span
    "Explain that bond breaking absorbs energy and bond forming releases energy, and use this to say why a reaction is exothermic or endothermic.": "解釋斷鍵吸收能量、成鍵釋出能量，並以此說明反應為何是放熱或吸熱。",

    // What you need to be able to do > checklist > span
    "Calculate Δ<i>H</i> of a reaction from average bond enthalpies, counting every bond broken and formed.": "根據平均鍵焓計算反應的 Δ<i>H</i>，並數清所有斷開和形成的鍵。",

    // What you need to be able to do > checklist > span
    "Explain why bond enthalpy values are averages, and why a Δ<i>H</i> found from them can differ from a measured value.": "解釋為何鍵焓值是平均值，以及為何由鍵焓求得的 Δ<i>H</i> 可能與量度值不同。",

    // What you need to be able to do > checklist > span
    "State Hess’s law and link it to the conservation of energy.": "寫出赫斯定律，並把它與能量守恆聯繫起來。",

    // What you need to be able to do > checklist > span
    "Reverse, multiply and add given thermochemical equations to find an unknown Δ<i>H</i>.": "把已知的熱化學方程反轉、乘以倍數並相加，以求出未知的 Δ<i>H</i>。",

    // What you need to be able to do > checklist > Additional HL > span
    "Define the standard enthalpies of formation and combustion, and write their equations with state symbols.": "定義標準生成焓和標準燃燒焓，並寫出附有物態符號的方程。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate Δ<i>H</i><sup>⦵</sup> of a reaction from enthalpies of formation.": "根據生成焓計算反應的 Δ<i>H</i><sup>⦵</sup>。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate Δ<i>H</i><sup>⦵</sup> of a reaction from enthalpies of combustion.": "根據燃燒焓計算反應的 Δ<i>H</i><sup>⦵</sup>。",

    // What you need to be able to do > checklist > Additional HL > span
    "Name each step of a Born–Haber cycle and read its sign and value from a diagram.": "說出玻恩–哈伯循環中每一步的名稱，並由圖中讀出它的正負號和數值。",

    // What you need to be able to do > checklist > Additional HL > span
    "Determine a lattice enthalpy, an enthalpy of formation or another missing value from a Born–Haber cycle for univalent and divalent ions.": "就一價和二價離子，由玻恩–哈伯循環求出晶格焓、生成焓或其他缺失的數值。",

    // Bond breaking absorbs energy, bond forming releases it > data-toc attribute
    "Bond enthalpies": "鍵焓",

    // Bond breaking absorbs energy, bond forming releases it > h2
    "Bond breaking absorbs energy, bond forming releases it": "斷鍵吸收能量，成鍵釋出能量",

    // Bond breaking absorbs energy, bond forming releases it > p
    "Two bonded atoms attract each other. To pull them apart you have to put energy in, so <strong>breaking a bond is always endothermic</strong>. When the bond forms again, the same energy comes out, so <strong>forming a bond is always exothermic</strong>.": "兩個成鍵的原子互相吸引。要把它們拉開，必須輸入能量，所以<strong>斷鍵必定是吸熱的</strong>。鍵再次形成時，會釋出相同的能量，所以<strong>成鍵必定是放熱的</strong>。",

    // Bond breaking absorbs energy, bond forming releases it > p
    "A chemical reaction does both. The bonds in the reactants break, and the bonds in the products form. Whether the whole reaction is exothermic depends on which is bigger.": "化學反應兩者都有。反應物中的鍵斷開，生成物中的鍵形成。整個反應是否放熱，要看哪一邊的能量較大。",

    // Bond breaking absorbs energy, bond forming releases it > li
    "More energy released forming bonds than absorbed breaking them: <b>exothermic</b>, Δ<i>H</i> negative.": "成鍵釋出的能量多於斷鍵吸收的能量：<b>放熱</b>，Δ<i>H</i> 為負值。",

    // Bond breaking absorbs energy, bond forming releases it > li
    "More energy absorbed breaking bonds than released forming them: <b>endothermic</b>, Δ<i>H</i> positive.": "斷鍵吸收的能量多於成鍵釋出的能量：<b>吸熱</b>，Δ<i>H</i> 為正值。",

    // Bond breaking absorbs energy, bond forming releases it > common mistake > p
    "“Burning fuel releases energy, so breaking the bonds in the fuel releases energy.” No. Breaking bonds always takes energy in. The energy from a fuel comes from forming the strong C=O and O–H bonds in the products.": "「燃料燃燒時釋出能量，所以燃料中的鍵斷開時會釋出能量。」不對。斷鍵一定要吸收能量。燃料的能量來自生成物中形成的強 C=O 鍵和 O–H 鍵。",

    // Bond breaking absorbs energy, bond forming releases it > h3
    "Average bond enthalpy": "平均鍵焓",

    // Bond breaking absorbs energy, bond forming releases it > p
    "The <dfn data-def=\"The energy needed to break one mole of a given bond in gaseous molecules, averaged over a range of similar compounds.\">average bond enthalpy</dfn> is the energy needed to break one mole of a given bond in gaseous molecules, averaged over many compounds. A C–H bond in methane is not quite the same as a C–H bond in ethanol, so the table gives one average value for all of them.": "<dfn data-def=\"在氣態分子中，斷開 1 摩爾某種鍵所需的能量，並就一系列相似化合物取平均值。\">平均鍵焓 <span class=\"en-term\">(average bond enthalpy)</span></dfn>是在氣態分子中斷開 1 摩爾某種鍵所需的能量，並就許多化合物取平均值。甲烷中的 C–H 鍵與乙醇中的 C–H 鍵並不完全相同，所以表中只列出適用於它們全部的一個平均值。",

    // Bond breaking absorbs energy, bond forming releases it > data-def attribute
    "The energy needed to break one mole of a given bond in gaseous molecules, averaged over a range of similar compounds.": "在氣態分子中，斷開 1 摩爾某種鍵所需的能量，並就一系列相似化合物取平均值。",

    // Bond breaking absorbs energy, bond forming releases it > table > caption
    "Average bond enthalpies used on this page (kJ mol<sup>−1</sup>)": "本頁使用的平均鍵焓 (kJ mol<sup>−1</sup>)",

    // Bond breaking absorbs energy, bond forming releases it > table > th
    "Bond": "鍵",

    // Bond breaking absorbs energy, bond forming releases it > table > th
    // Born–Haber cycles > table > Additional HL > th
    "kJ mol<sup>−1</sup>": "kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > data booklet note > p
    "Average bond enthalpies are in the data booklet. Use the booklet values, not older tables (for example C–H 412 or O=O 496): the final answer must match the booklet. The booklet lists more bonds than the table above (Cl–Cl and N≡N among them). Where a question here needs one that is not in the table, it prints the value as given data.": "平均鍵焓載於數據手冊。請使用手冊上的數值，不要用舊表上的數值（例如 C–H 412 或 O=O 496）：最終答案必須與手冊一致。手冊列出的鍵比上表多（包括 Cl–Cl 和 N≡N）。本頁題目需要表中沒有的鍵時，會把數值作為已知數據印出。",

    // Bond breaking absorbs energy, bond forming releases it > equation > maths line
    "Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed)": "Δ<i>H</i> = Σ(斷開的鍵) − Σ(形成的鍵)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "enthalpy change of the reaction as written <span class=\"unit\">kJ mol-1</span>": "按所寫方程計算的反應焓變 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > equation > dt
    "Σ(bonds broken)": "Σ(斷開的鍵)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "total of the bond enthalpies of all bonds in the reactants <span class=\"unit\">kJ mol-1</span>": "反應物中所有鍵的鍵焓總和 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > equation > dt
    "Σ(bonds formed)": "Σ(形成的鍵)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "total of the bond enthalpies of all bonds in the products <span class=\"unit\">kJ mol-1</span>": "生成物中所有鍵的鍵焓總和 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > p
    "This relationship is not one of the data booklet equations (the booklet gives the bond enthalpy values, not this rule), so learn it. It reads “energy in minus energy out”. Every species must be a gas for it to apply.": "這個關係式不是數據手冊中的方程（手冊給出的是鍵焓值，而不是這條規則），所以要記住它。它的意思是「輸入的能量減去釋出的能量」。所有物種都必須是氣態，這條式才適用。",

    // Bond breaking absorbs energy, bond forming releases it > widget > data-title attribute
    "Bond-enthalpy calculator": "鍵焓計算器",

    // Bond breaking absorbs energy, bond forming releases it > widget > figcaption
    "Choose a reaction to see every bond broken and formed, and the energy-level diagram: up to separated atoms, then down to the products. Switch to “Only bonds that change” to see that bonds on both sides cancel.": "選一個反應，就會看到每一個斷開和形成的鍵，以及能量圖：先上升至分開的原子，再下降至生成物。切換到「只顯示有變化的鍵」，就會看到兩邊都有的鍵互相抵消。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > h3
    "Combustion of propane from bond enthalpies": "由鍵焓計算丙烷的燃燒焓",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Use average bond enthalpies to calculate the enthalpy change for <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(g)</span>.": "利用平均鍵焓，計算 <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(g)</span> 的焓變。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Draw every structure": "畫出每個結構",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "You cannot count bonds you cannot see. Propane is CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>.": "看不到的鍵就無法數。丙烷是 CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Total the bonds broken": "計算斷開的鍵的總和",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Multiply by the coefficients: 5 molecules of O<sub>2</sub> means 5 O=O bonds.": "乘以系數：5 個 O<sub>2</sub> 分子即有 5 個 O=O 鍵。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > maths line
    "broken = 2(346) + 8(414) + 5(498) = 692 + 3312 + 2490 = +6494 kJ mol<sup>−1</sup>": "斷開 = 2(346) + 8(414) + 5(498) = 692 + 3312 + 2490 = +6494 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Total the bonds formed": "計算形成的鍵的總和",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "3CO<sub>2</sub> has 6 C=O bonds; 4H<sub>2</sub>O has 8 O–H bonds.": "3CO<sub>2</sub> 有 6 個 C=O 鍵；4H<sub>2</sub>O 有 8 個 O–H 鍵。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > maths line
    "formed = 6(804) + 8(463) = 4824 + 3704 = 8528 kJ mol<sup>−1</sup>": "形成 = 6(804) + 8(463) = 4824 + 3704 = 8528 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Subtract, and give the sign": "相減，並寫出正負號",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Energy in minus energy out. The answer is negative, so the reaction is exothermic, as a combustion must be.": "輸入的能量減去釋出的能量。答案為負值，所以反應是放熱的，燃燒反應本來就應如此。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Δ<i>H</i> = −2034 kJ mol<sup>−1</sup>": "Δ<i>H</i> = −2034 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > aria-label attribute
    "Bar-by-bar energy diagram for the combustion of propane, drawn to scale. Bonds broken, two C–C, eight C–H and five O=O, lift the energy by 6494 kilojoules per mole to separated atoms. Bonds formed, six C=O and eight O–H, release 8528. The net change, delta H, is minus 2034.": "丙烷燃燒的逐條能量圖，按比例繪製。斷開的鍵（2 個 C–C、8 個 C–H 和 5 個 O=O）使能量上升 6494 千焦耳每摩爾，到達分開的原子。形成的鍵（6 個 C=O 和 8 個 O–H）釋出 8528。淨變化 ΔH 為負 2034。",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    // Hess’s law with formation and combustion data > Additional HL > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "reactants": "反應物",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    "separated atoms": "分開的原子",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    // Hess’s law with formation and combustion data > Additional HL > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "products": "生成物",

    // Bond breaking absorbs energy, bond forming releases it > figcaption
    "The worked example above, drawn to scale. Each bar is one kind of bond, as long as its total bond enthalpy: the three bars up are the energy you pay, the two bars down are the energy you get back. The second set is bigger, so Δ<i>H</i> is negative.": "按比例繪製上面的例題。每條柱代表一種鍵，長度是該種鍵的總鍵焓：向上的三條柱是你付出的能量，向下的兩條柱是你取回的能量。第二組較大，所以 Δ<i>H</i> 為負值。",

    // Bond breaking absorbs energy, bond forming releases it > try it > p
    "Use average bond enthalpies to calculate Δ<i>H</i> for the combustion of gaseous ethanol: <span class=\"chem\">C2H5OH(g) + 3O2(g) -&gt; 2CO2(g) + 3H2O(g)</span>. Ethanol is CH<sub>3</sub>–CH<sub>2</sub>–O–H.": "利用平均鍵焓，計算氣態乙醇燃燒的 Δ<i>H</i>：<span class=\"chem\">C2H5OH(g) + 3O2(g) -&gt; 2CO2(g) + 3H2O(g)</span>。乙醇是 CH<sub>3</sub>–CH<sub>2</sub>–O–H。",

    // Bond breaking absorbs energy, bond forming releases it > try it > li
    "Ethanol has 1 C–C, 5 C–H, 1 C–O and 1 O–H bond. Do not forget the three O=O.": "乙醇有 1 個 C–C、5 個 C–H、1 個 C–O 和 1 個 O–H 鍵。別忘了還有三個 O=O。",

    // Bond breaking absorbs energy, bond forming releases it > try it > li
    "Broken = 346 + 5(414) + 358 + 463 + 3(498). Formed = 4(804) + 6(463).": "斷開 = 346 + 5(414) + 358 + 463 + 3(498)。形成 = 4(804) + 6(463)。",

    // Bond breaking absorbs energy, bond forming releases it > try it > maths line
    "broken = 346 + 2070 + 358 + 463 + 1494 = 4731 kJ mol<sup>−1</sup>": "斷開 = 346 + 2070 + 358 + 463 + 1494 = 4731 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > try it > maths line
    "formed = 3216 + 2778 = 5994 kJ mol<sup>−1</sup>": "形成 = 3216 + 2778 = 5994 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > h3
    "Why bond-enthalpy answers are only estimates": "為何由鍵焓得出的答案只是估計值",

    // Bond breaking absorbs energy, bond forming releases it > p
    "An accurate measured value for burning liquid ethanol to liquid water is about −1367 kJ mol<sup>−1</sup>, but bond enthalpies give −1263 kJ mol<sup>−1</sup>. There are two reasons, and you need both.": "液態乙醇燃燒生成液態水，準確的量度值約為 −1367 kJ mol<sup>−1</sup>，但由鍵焓算出的是 −1263 kJ mol<sup>−1</sup>。原因有兩個，兩個都要知道。",

    // Bond breaking absorbs energy, bond forming releases it > li
    "<b>They are averages.</b> The real strength of a bond depends a little on the rest of the molecule, so the average is never exactly right for one particular compound.": "<b>它們是平均值。</b>鍵的實際強度會稍受分子其餘部分影響，所以平均值對個別化合物來說從不完全準確。",

    // Bond breaking absorbs energy, bond forming releases it > li
    "<b>They apply to gases.</b> Under standard conditions ethanol and water are liquids. When water vapour condenses, extra energy is released, and a bond-enthalpy calculation leaves it out.": "<b>它們只適用於氣態。</b>在標準條件下，乙醇和水都是液體。水蒸氣凝結時會釋出額外的能量，而鍵焓計算沒有計入這部分。",

    // Bond breaking absorbs energy, bond forming releases it > exam tip (shown in English + translation) > p
    "Markschemes give one mark for each step: Σ(bonds broken), Σ(bonds formed), then Δ<i>H</i> with its sign. Show both totals, so a slip in one still lets the others score. When asked why the value differs from experiment, write “average values” and “bond enthalpies refer to the gaseous state”. “Heat loss” does not score: no experiment was done.": "評分準則每一步給 1 分：Σ(斷開的鍵)、Σ(形成的鍵)，然後是附有正負號的 Δ<i>H</i>。兩個總和都要寫出來，這樣即使其中一個出錯，其餘部分仍可得分。題目問為何數值與實驗值不同時，寫「average values」（平均值）和「bond enthalpies refer to the gaseous state」（鍵焓指氣態）。寫「heat loss」（熱量損失）不得分：這裏並沒有做實驗。",

    // Bond breaking absorbs energy, bond forming releases it > not needed for IB > p
    "You do not need to learn any bond enthalpy values; they are in the data booklet. You also do not need the difference between a bond dissociation enthalpy for one particular molecule and an average bond enthalpy, beyond knowing that the booklet values are averages.": "你不需要記住任何鍵焓值；它們都在數據手冊內。你也不需要分辨某一特定分子的鍵解離焓與平均鍵焓，只需知道手冊上的數值是平均值。",

    // Bond breaking absorbs energy, bond forming releases it > data-title attribute
    "Bond enthalpies: quick check": "鍵焓：快速小測",

    // Hess’s law: the route does not matter > data-toc attribute
    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Hess’s law": "赫斯定律",

    // Hess’s law: the route does not matter > h2
    "Hess’s law: the route does not matter": "赫斯定律：途徑並不重要",

    // Hess’s law: the route does not matter > p
    "<dfn data-def=\"The enthalpy change for a reaction is independent of the pathway between the initial and final states.\">Hess’s law</dfn>: the enthalpy change for a reaction is independent of the pathway between the initial and final states.": "<dfn data-def=\"反應的焓變與始態和終態之間的途徑無關。\">赫斯定律 <span class=\"en-term\">(Hess’s law)</span></dfn>：反應的焓變與始態和終態之間的途徑無關。",

    // Hess’s law: the route does not matter > data-def attribute
    "The enthalpy change for a reaction is independent of the pathway between the initial and final states.": "反應的焓變與始態和終態之間的途徑無關。",

    // Hess’s law: the route does not matter > p
    "It has to be true. If one route from A to B gave out more energy than another, you could go from A to B by the first route and back by the second, and end up where you started with energy to spare. That would create energy, and energy is conserved.": "這必定成立。假設由 A 到 B 的一條途徑釋出的能量比另一條多，你就可以沿第一條由 A 到 B，再沿第二條回來，結果回到起點，還多出能量。這等於創造了能量，但能量是守恆的。",

    // Hess’s law: the route does not matter > key idea > p
    "Hess’s law lets you find an enthalpy change that is hard or impossible to measure, from other enthalpy changes that you can measure. You build a cycle: two routes between the same start and finish must have the same total Δ<i>H</i>.": "赫斯定律讓你從可以量度的其他焓變，求出難以量度甚至無法量度的焓變。你建立一個循環：起點和終點相同的兩條途徑，總 Δ<i>H</i> 必須相同。",

    // Hess’s law: the route does not matter > aria-label attribute
    "Hess cycle. Carbon and oxygen at top left, carbon monoxide and half an oxygen at top right, carbon dioxide at the bottom. Direct arrow along the top: delta H wanted. Arrow from top left down to carbon dioxide: minus 394. Arrow from top right down to carbon dioxide: minus 283.": "赫斯循環。左上方是碳和氧，右上方是一氧化碳和半份氧，下方是二氧化碳。頂部的直接箭嘴：要求的 ΔH。由左上方向下指向二氧化碳的箭嘴：負 394。由右上方向下指向二氧化碳的箭嘴：負 283。",

    // Hess’s law: the route does not matter > figcaption
    "Two routes from carbon and oxygen to carbon dioxide. Direct: −394 kJ mol<sup>−1</sup>. Indirect: through carbon monoxide. So Δ<i>H</i> + (−283) = −394.": "由碳和氧到二氧化碳的兩條途徑。直接：−394 kJ mol<sup>−1</sup>。間接：經過一氧化碳。所以 Δ<i>H</i> + (−283) = −394。",

    // Hess’s law: the route does not matter > h3
    "Three rules for combining equations": "組合方程的三條規則",

    // Hess’s law: the route does not matter > p
    "A Δ<i>H</i> value belongs to its equation exactly as written. So when you change the equation, change Δ<i>H</i> in the same way.": "Δ<i>H</i> 值屬於它按原樣寫出的方程。所以當你改變方程時，Δ<i>H</i> 也要以同樣方式改變。",

    // Hess’s law: the route does not matter > table > caption
    "What happens to Δ<i>H</i>": "Δ<i>H</i> 會怎樣變化",

    // Hess’s law: the route does not matter > table > th
    "You do this to the equation": "你對方程做的事",

    // Hess’s law: the route does not matter > table > th
    "Do this to Δ<i>H</i>": "對 Δ<i>H</i> 做的事",

    // Hess’s law: the route does not matter > table > th
    "Reverse it (swap sides)": "反轉（兩邊對調）",

    // Hess’s law: the route does not matter > table > td
    "Change the sign": "改變正負號",

    // Hess’s law: the route does not matter > table > th
    "Multiply it by a number (for example 2 or ½)": "乘以一個數（例如 2 或 ½）",

    // Hess’s law: the route does not matter > table > td
    "Multiply by the same number": "乘以相同的數",

    // Hess’s law: the route does not matter > table > th
    "Add it to another equation": "與另一條方程相加",

    // Hess’s law: the route does not matter > table > td
    "Add the two Δ<i>H</i> values": "把兩個 Δ<i>H</i> 值相加",

    // Hess’s law: the route does not matter > aria-label attribute
    "Three panels. Reverse: an arrow from A to B with delta H minus 100 becomes an arrow from B to A with plus 100. Multiply: doubling the amount doubles the arrow, from minus 100 to minus 200. Add: two steps of minus 100 and minus 50 add to a single arrow of minus 150.": "三幅圖。反轉：由 A 指向 B、ΔH 為負 100 的箭嘴，變成由 B 指向 A、ΔH 為正 100 的箭嘴。相乘：物質的量加倍，箭嘴也加倍，由負 100 變成負 200。相加：負 100 和負 50 的兩個步驟，加起來成為一個負 150 的箭嘴。",

    // Hess’s law: the route does not matter > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "Reverse": "反轉",

    // Hess’s law: the route does not matter > figure label
    "change the sign": "改變正負號",

    // Hess’s law: the route does not matter > figure label
    "Multiply": "相乘",

    // Hess’s law: the route does not matter > figure label
    "scale ΔH the same way": "ΔH 同樣倍增",

    // Hess’s law: the route does not matter > figure label
    "twice the amount": "量加倍",

    // Hess’s law: the route does not matter > figure label
    "Add": "相加",

    // Hess’s law: the route does not matter > figure label
    "add the ΔH values": "ΔH 值相加",

    // Hess’s law: the route does not matter > figure label
    "two steps = one route": "兩步 = 一途徑",

    // Hess’s law: the route does not matter > figcaption
    "The three rules as arrows. The length of an arrow is its Δ<i>H</i>: reverse it and it points the other way, double the amounts and it doubles, join two steps and the lengths add.": "三條規則以箭嘴表示。箭嘴的長度就是它的 Δ<i>H</i>：反轉它，箭嘴就指向相反方向；物質的量加倍，箭嘴就加倍；把兩個步驟接起來，長度就相加。",

    // Hess’s law: the route does not matter > p
    "The method: write the target equation; reverse any given equation that has a target substance on the wrong side; multiply so that the amounts match; add, cancel anything that appears on both sides, and check you have the target.": "方法：寫出目標方程；把目標物質在錯誤一邊的已知方程反轉；乘以適當倍數，使物質的量相符；相加，抵消兩邊都有的物質，並檢查結果是否就是目標方程。",

    // Hess’s law: the route does not matter > worked example > h3
    "The enthalpy change for making carbon monoxide": "一氧化碳的生成焓",

    // Hess’s law: the route does not matter > worked example > p
    "Carbon always burns partly to CO<sub>2</sub>, so Δ<i>H</i> for <span class=\"chem\">C(s) + ½O2(g) -&gt; CO(g)</span> cannot be measured directly. Find it from:": "碳燃燒時總會有一部分生成 CO<sub>2</sub>，所以 <span class=\"chem\">C(s) + ½O2(g) -&gt; CO(g)</span> 的 Δ<i>H</i> 無法直接量度。請由以下方程求出：",

    // Hess’s law: the route does not matter > worked example > p
    "<span class=\"chem\">C(s) + O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>1</sub> = −394 kJ mol<sup>−1</sup>": "<span class=\"chem\">C(s) + O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>1</sub> = −394 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > p
    "<span class=\"chem\">CO(g) + ½O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>2</sub> = −283 kJ mol<sup>−1</sup>": "<span class=\"chem\">CO(g) + ½O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>2</sub> = −283 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Check which side each target substance is on": "檢查每種目標物質在哪一邊",

    // Hess’s law: the route does not matter > worked example > p
    "C is a reactant in the target and in equation 1, so keep equation 1. CO is a product in the target but a reactant in equation 2, so reverse equation 2.": "C 在目標方程和方程 1 中都是反應物，所以保留方程 1。CO 在目標方程中是生成物，但在方程 2 中是反應物，所以把方程 2 反轉。",

    // Hess’s law: the route does not matter > worked example > maths line
    "reverse 2: CO<sub>2</sub>(g) → CO(g) + ½O<sub>2</sub>(g) &nbsp; Δ<i>H</i> = +283 kJ mol<sup>−1</sup>": "反轉 2：CO<sub>2</sub>(g) → CO(g) + ½O<sub>2</sub>(g) &nbsp; Δ<i>H</i> = +283 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Add and cancel": "相加並抵消",

    // Hess’s law: the route does not matter > worked example > p
    "CO<sub>2</sub> appears on both sides and cancels. O<sub>2</sub> on the left minus ½O<sub>2</sub> on the right leaves ½O<sub>2</sub> on the left.": "CO<sub>2</sub> 在兩邊都出現，互相抵消。左邊的 O<sub>2</sub> 減去右邊的 ½O<sub>2</sub>，剩下左邊的 ½O<sub>2</sub>。",

    // Hess’s law: the route does not matter > worked example > maths line
    "C(s) + ½O<sub>2</sub>(g) → CO(g) &nbsp; (the target)": "C(s) + ½O<sub>2</sub>(g) → CO(g) &nbsp; （目標方程）",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Add the ΔH values": "把 ΔH 值相加",

    // Hess’s law: the route does not matter > worked example > p
    "The same operations apply to Δ<i>H</i>.": "同樣的運算也用在 Δ<i>H</i> 上。",

    // Hess’s law: the route does not matter > worked example > p
    "Δ<i>H</i> = −111 kJ mol<sup>−1</sup>": "Δ<i>H</i> = −111 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > aria-label attribute
    "Energy-level diagram to scale. Carbon plus oxygen is at zero, carbon monoxide plus half an oxygen is at minus 111, and carbon dioxide is at minus 394. The direct route is minus 394. The indirect route is delta H, unknown, then minus 283. So delta H is minus 111.": "按比例繪製的能級圖。碳加氧在零，一氧化碳加半份氧在負 111，二氧化碳在負 394。直接途徑是負 394。間接途徑是 ΔH（未知），然後是負 283。所以 ΔH 為負 111。",

    // Hess’s law: the route does not matter > figure label
    "−394 = ΔH + (−283), so ΔH = −111 kJ mol⁻¹": "−394 = ΔH + (−283)，所以 ΔH = −111 kJ mol⁻¹",

    // Hess’s law: the route does not matter > figcaption
    "The worked example as an energy ladder, drawn to scale. Both routes start and finish at the same levels, so the two routes drop by the same total.": "把例題畫成按比例的能量階梯圖。兩條途徑的起點和終點水平相同，所以兩條途徑下降的總量相同。",

    // Hess’s law: the route does not matter > widget > data-title attribute
    "Hess’s law builder": "赫斯定律組合器",

    // Hess’s law: the route does not matter > widget > figcaption
    "Pick a problem. For each given equation, choose whether to reverse it and what to multiply it by. The widget adds your equations, cancels what appears on both sides and tells you when the result is the target.": "選一道題。對每條已知方程，選擇是否反轉，以及乘以多少。小工具會把你的方程相加，抵消兩邊都有的物質，並在結果等於目標方程時通知你。",

    // Hess’s law: the route does not matter > try it > p
    "Use <span class=\"chem\">S(s) + O2(g) -&gt; SO2(g)</span>, Δ<i>H</i> = −297 kJ mol<sup>−1</sup>, and <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>, Δ<i>H</i> = −198 kJ mol<sup>−1</sup>, to find Δ<i>H</i> for <span class=\"chem\">S(s) + 3/2O2(g) -&gt; SO3(g)</span>.": "利用 <span class=\"chem\">S(s) + O2(g) -&gt; SO2(g)</span>，Δ<i>H</i> = −297 kJ mol<sup>−1</sup>，以及 <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>，Δ<i>H</i> = −198 kJ mol<sup>−1</sup>，求 <span class=\"chem\">S(s) + 3/2O2(g) -&gt; SO3(g)</span> 的 Δ<i>H</i>。",

    // Hess’s law: the route does not matter > try it > li
    "The target makes one SO<sub>3</sub>, but the second equation makes two. What do you multiply it by?": "目標方程生成一個 SO<sub>3</sub>，但第二條方程生成兩個。要乘以多少？",

    // Hess’s law: the route does not matter > try it > li
    "Keep the first equation; halve the second. Δ<i>H</i> = −297 + ½(−198).": "保留第一條方程；把第二條減半。Δ<i>H</i> = −297 + ½(−198)。",

    // Hess’s law: the route does not matter > try it > maths line
    "½ × second: SO<sub>2</sub>(g) + ½O<sub>2</sub>(g) → SO<sub>3</sub>(g) &nbsp; Δ<i>H</i> = −99 kJ mol<sup>−1</sup>": "½ × 第二條：SO<sub>2</sub>(g) + ½O<sub>2</sub>(g) → SO<sub>3</sub>(g) &nbsp; Δ<i>H</i> = −99 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > h3
    "Hess’s law in the laboratory": "實驗室中的赫斯定律",

    // Hess’s law: the route does not matter > p
    "Some reactions cannot be done in a calorimeter. The reaction of anhydrous copper(II) sulfate with water to form the blue hydrated solid is an example: you cannot add exactly five water molecules to each formula unit. But you can dissolve each solid in water separately and measure both temperature changes (Reactivity 1.1). Both routes end in the same solution, so the difference between the two enthalpy changes is the one you want.": "有些反應無法在量熱計中進行。無水硫酸銅(II)與水反應生成藍色水合固體就是一例：你不能剛好為每個化學式單位加上五個水分子。但你可以分別把兩種固體溶於水，並量度兩者的溫度變化（Reactivity 1.1）。兩條途徑都終止於同一溶液，所以兩個焓變之差就是你要求的數值。",

    // Hess’s law: the route does not matter > common mistake > p
    "The two slips that cost the most marks: reversing an equation but keeping the sign of Δ<i>H</i>, and multiplying an equation by 2 but not its Δ<i>H</i>. Write the new Δ<i>H</i> next to every equation you change, before you add anything.": "最令人失分的兩個失誤：把方程反轉了，卻沒有改變 Δ<i>H</i> 的正負號；以及把方程乘以 2，卻沒有把它的 Δ<i>H</i> 也乘以 2。在相加之前，先在每條改動過的方程旁寫出新的 Δ<i>H</i>。",

    // Hess’s law: the route does not matter > exam tip (shown in English + translation) > p
    "Show each manipulated equation with its new Δ<i>H</i>. Markschemes usually give one mark for the correct manipulation (right signs and multiples) and one for the answer with its sign and unit.": "寫出每條經過處理的方程及其新的 Δ<i>H</i>。評分準則通常為正確的處理（正負號和倍數正確）給 1 分，為附有正負號和單位的答案再給 1 分。",

    // Hess’s law: the route does not matter > not needed for IB > p
    "At SL the Hess’s law skill is combining given equations, as here. Calculating Δ<i>H</i> from tables of enthalpies of formation or combustion with the booklet formulas is Additional HL.": "在 SL，赫斯定律的技能是組合已知方程，就像這裏一樣。利用數據手冊公式，由生成焓表或燃燒焓表計算 Δ<i>H</i>，屬於 HL 附加內容。",

    // Hess’s law: the route does not matter > data-title attribute
    "Hess’s law: quick check": "赫斯定律：快速小測",

    // Standard enthalpies of formation and combustion > Additional HL > data-toc attribute
    "Formation and combustion": "生成和燃燒",

    // Standard enthalpies of formation and combustion > Additional HL > h2
    "Standard enthalpies of formation and combustion": "標準生成焓和標準燃燒焓",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "Instead of listing an enthalpy change for every possible reaction, chemists list two kinds of enthalpy change for each substance. Any other reaction can then be built from these with Hess’s law.": "化學家不會為每一個可能的反應都列出焓變，而是為每種物質列出兩種焓變。之後任何其他反應都可以用赫斯定律由這些數據建構出來。",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "“Standard” (the symbol <sup>⦵</sup>) means standard conditions, 100 kPa and 298 K, with every substance in its <dfn data-def=\"The pure form of a substance that is most stable at 100 kPa and 298 K, for example O2(g), C(s, graphite), H2O(l).\">standard state</dfn>: its most stable form under those conditions.": "「標準」（符號 <sup>⦵</sup>）指標準條件，即 100 kPa 和 298 K，而且每種物質都處於它的<dfn data-def=\"在 100 kPa 和 298 K 下最穩定的物質純淨形態，例如 O2(g)、C(s, 石墨)、H2O(l)。\">標準態 <span class=\"en-term\">(standard state)</span></dfn>，即它在這些條件下最穩定的形態。",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The pure form of a substance that is most stable at 100 kPa and 298 K, for example O2(g), C(s, graphite), H2O(l).": "在 100 kPa 和 298 K 下最穩定的物質純淨形態，例如 O2(g)、C(s, 石墨)、H2O(l)。",

    // Standard enthalpies of formation and combustion > Additional HL > h3
    "Formation": "生成",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.\">standard enthalpy of formation</dfn>, Δ<i>H</i><sub>f</sub><sup>⦵</sup>, is the enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.": "<dfn data-def=\"在標準條件下，由處於標準態的元素生成 1 摩爾化合物時的焓變。\">標準生成焓 <span class=\"en-term\">(standard enthalpy of formation)</span></dfn> Δ<i>H</i><sub>f</sub><sup>⦵</sup> 是在標準條件下，由處於標準態的元素生成 1 摩爾化合物時的焓變。",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.": "在標準條件下，由處於標準態的元素生成 1 摩爾化合物時的焓變。",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "carbon in its standard state, graphite": "碳以標準態存在，即石墨",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "diatomic gases, not atoms": "雙原子氣體，而不是原子",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "C<sub>2</sub>H<sub>5</sub>OH(l)": "C<sub>2</sub>H<sub>5</sub>OH(l)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "exactly one mole of product, so fractions such as ½O<sub>2</sub> are fine": "生成物剛好是 1 摩爾，所以可以用 ½O<sub>2</sub> 這類分數",

    // Standard enthalpies of formation and combustion > key idea > Additional HL > p
    "The enthalpy of formation of an element in its standard state is zero: forming O<sub>2</sub>(g) from O<sub>2</sub>(g) is no change at all. This is why O<sub>2</sub> drops out of formation calculations. It is not zero for an element in another form, such as O<sub>3</sub>(g) or O(g).": "處於標準態的元素，其生成焓為零：由 O<sub>2</sub>(g) 生成 O<sub>2</sub>(g)，根本沒有任何變化。這就是 O<sub>2</sub> 在生成焓計算中不用計算的原因。對於以其他形態存在的元素，例如 O<sub>3</sub>(g) 或 O(g)，生成焓則不是零。",

    // Standard enthalpies of formation and combustion > Additional HL > h3
    "Combustion": "燃燒",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.\">standard enthalpy of combustion</dfn>, Δ<i>H</i><sub>c</sub><sup>⦵</sup>, is the enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions. It is always negative.": "<dfn data-def=\"在標準條件下，1 摩爾物質在氧氣中完全燃燒時的焓變。\">標準燃燒焓 <span class=\"en-term\">(standard enthalpy of combustion)</span></dfn> Δ<i>H</i><sub>c</sub><sup>⦵</sup> 是在標準條件下，1 摩爾物質在氧氣中完全燃燒時的焓變。它必定是負值。",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.": "在標準條件下，1 摩爾物質在氧氣中完全燃燒時的焓變。",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "CH<sub>3</sub>OH(l)": "CH<sub>3</sub>OH(l)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "one mole of the substance burned": "燃燒的物質剛好是 1 摩爾",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "CO<sub>2</sub>(g)": "CO<sub>2</sub>(g)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "complete combustion: carbon ends as CO<sub>2</sub>, not CO or C": "完全燃燒：碳最終成為 CO<sub>2</sub>，而不是 CO 或 C",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "water is a liquid at 298 K": "水在 298 K 時是液體",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "Some equations do two jobs. <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> is both the combustion of hydrogen and the formation of water, so the two values are equal. The same is true for graphite and carbon dioxide.": "有些方程有兩重身分。<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> 既是氫的燃燒，也是水的生成，所以兩個數值相等。石墨和二氧化碳也是這樣。",

    // Standard enthalpies of formation and combustion > Additional HL > aria-label attribute
    "Energy-level diagram to scale for ethanol. The elements are at zero. Ethanol plus oxygen is 278 kilojoules per mole lower, the standard enthalpy of formation. Carbon dioxide plus water is at minus 1646. The step from ethanol down to the products is the enthalpy of combustion, minus 1368.": "按比例繪製的乙醇能級圖。元素在零。乙醇加氧低 278 千焦耳每摩爾，這是標準生成焓。二氧化碳加水在負 1646。由乙醇下降至生成物的一步是燃燒焓，負 1368。",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    // Born–Haber cycles > Additional HL > figure label
    "ΔHf": "ΔHf",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "ΔHc": "ΔHc",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "2ΔHf(CO₂)": "2ΔHf(CO₂)",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "+ 3ΔHf(H₂O)": "+ 3ΔHf(H₂O)",

    // Standard enthalpies of formation and combustion > Additional HL > figcaption
    "Formation and combustion on one ladder, to scale. Δ<i>H</i><sub>f</sub> climbs from the elements to the compound; Δ<i>H</i><sub>c</sub> burns the compound to CO<sub>2</sub> and H<sub>2</sub>O. The data give −1368; tables list −1367.": "把生成和燃燒畫在同一個階梯圖上，按比例繪製。Δ<i>H</i><sub>f</sub> 由元素上升至化合物；Δ<i>H</i><sub>c</sub> 把化合物燃燒成 CO<sub>2</sub> 和 H<sub>2</sub>O。數據給出 −1368；數據表列出 −1367。",

    // Standard enthalpies of formation and combustion > common mistake > Additional HL > p
    "Four ways to lose the mark for a formation or combustion equation: making 2 mol instead of 1; writing H<sub>2</sub>O(g) instead of H<sub>2</sub>O(l); starting from atoms such as O(g) instead of O<sub>2</sub>(g); and, for combustion, making CO instead of CO<sub>2</sub>.": "生成方程或燃燒方程失分的四種情況：生成 2 摩爾而不是 1 摩爾；寫成 H<sub>2</sub>O(g) 而不是 H<sub>2</sub>O(l)；由 O(g) 這類原子開始，而不是由 O<sub>2</sub>(g) 開始；以及燃燒時生成 CO 而不是 CO<sub>2</sub>。",

    // Standard enthalpies of formation and combustion > data booklet note > Additional HL > p
    "Tables of Δ<i>H</i><sub>f</sub><sup>⦵</sup> and Δ<i>H</i><sub>c</sub><sup>⦵</sup> values are in the data booklet, so you do not learn the numbers. On this page they are given with each question; your booklet may differ by a few kJ mol<sup>−1</sup>.": "Δ<i>H</i><sub>f</sub><sup>⦵</sup> 和 Δ<i>H</i><sub>c</sub><sup>⦵</sup> 的數值表載於數據手冊，所以不用記住這些數字。在本頁，數值會隨每道題目一併提供；你的手冊所載的數值可能相差幾 kJ mol<sup>−1</sup>。",

    // Standard enthalpies of formation and combustion > Additional HL > data-title attribute
    "Formation and combustion: quick check": "生成和燃燒：快速小測",

    // Hess’s law with formation and combustion data > Additional HL > data-toc attribute
    "Hess’s law with data": "利用數據的赫斯定律",

    // Hess’s law with formation and combustion data > Additional HL > h2
    "Hess’s law with formation and combustion data": "利用生成數據和燃燒數據的赫斯定律",

    // Hess’s law with formation and combustion data > Additional HL > p
    "Every reaction can go “through the elements”: break the reactants down into their elements, then build the products from them. Every reaction of compounds of C, H and O can also go “through the combustion products”: burn the reactants, and compare with burning the products. These two cycles give the two formulas in the data booklet.": "每個反應都可以「經過元素」進行：把反應物分解成元素，再由元素生成生成物。含 C、H 和 O 的化合物的每個反應，也可以「經過燃燒生成物」進行：燃燒反應物，再與燃燒生成物比較。這兩個循環得出數據手冊中的兩條公式。",

    // Hess’s law with formation and combustion data > equation > Additional HL > maths line
    "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants)": "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(生成物) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(反應物)",

    // Hess’s law with formation and combustion data > equation > Additional HL > dt
    "ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>": "ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>",

    // Hess’s law with formation and combustion data > equation > Additional HL > dd
    "sum of the enthalpies of formation, each multiplied by its coefficient <span class=\"unit\">kJ mol-1</span>": "生成焓的總和，每個數值都乘以它的系數 <span class=\"unit\">kJ mol-1</span>",

    // Hess’s law with formation and combustion data > equation > Additional HL > maths line
    "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products)": "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(反應物) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(生成物)",

    // Hess’s law with formation and combustion data > equation > Additional HL > dt
    "ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>": "ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>",

    // Hess’s law with formation and combustion data > equation > Additional HL > dd
    "sum of the enthalpies of combustion, each multiplied by its coefficient <span class=\"unit\">kJ mol-1</span>": "燃燒焓的總和，每個數值都乘以它的系數 <span class=\"unit\">kJ mol-1</span>",

    // Hess’s law with formation and combustion data > data booklet note > Additional HL > p
    "Both formulas are in the data booklet. The skill is to pick the one that matches the data you are given, and to multiply every value by its coefficient.": "兩條公式都在數據手冊內。技巧在於挑選與所給數據相符的公式，並把每個數值乘以它的系數。",

    // Hess’s law with formation and combustion data > Additional HL > p
    "Why are they opposite ways round? In the formation cycle the arrows point <em>up</em> from the elements to both reactants and products. In the combustion cycle the arrows point <em>down</em> from both reactants and products to CO<sub>2</sub> and H<sub>2</sub>O. Going against an arrow changes its sign, so the order flips.": "為何它們的先後次序相反？在生成循環中，箭嘴由元素<em>向上</em>指向反應物和生成物。在燃燒循環中，箭嘴由反應物和生成物<em>向下</em>指向 CO<sub>2</sub> 和 H<sub>2</sub>O。逆着箭嘴的方向走，正負號會改變，所以次序就倒轉了。",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Decision map for choosing a method to find an enthalpy change. Average bond enthalpies lead to delta H equals bonds broken minus bonds formed. Other equations with delta H values lead to Hess law: reverse, multiply, add. A table of enthalpies of formation leads to products minus reactants. A table of enthalpies of combustion leads to reactants minus products. The last two are Additional HL, drawn with dashed boxes.": "選擇求焓變方法的決策圖。平均鍵焓，得出 ΔH 等於斷開的鍵減去形成的鍵。附有 ΔH 值的其他方程，用赫斯定律：反轉、相乘、相加。生成焓表，得出生成物減去反應物。燃燒焓表，得出反應物減去生成物。後兩者屬於 HL 附加內容，以虛線框表示。",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Which route?": "選哪條途徑？",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "You are given…": "已知……",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Use…": "用……",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Average bond enthalpies": "平均鍵焓",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "all species gaseous": "所有物種均為氣態",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΔH = Σ(broken) − Σ(formed)": "ΔH = Σ(斷開) − Σ(形成)",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "SL and HL": "SL 和 HL",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Equations with ΔH values": "附有 ΔH 值的方程",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "a cycle you can build": "可建立的循環",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "reverse, multiply, add": "反轉、相乘、相加",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "A table of ΔHf values": "ΔHf 數值表",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "elements count as zero": "元素視為零",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Σ(products) − Σ(reactants)": "Σ(生成物) − Σ(反應物)",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Additional HL": "HL 附加內容",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "A table of ΔHc values": "ΔHc 數值表",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "CO₂ and H₂O count as zero": "CO₂ 和 H₂O 視為零",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Σ(reactants) − Σ(products)": "Σ(反應物) − Σ(生成物)",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Look at the data first; the data choose the method. Dashed boxes are Additional HL. If the question gives ionization energies and electron affinities for an ionic solid, the route is a Born–Haber cycle.": "先看數據；由數據決定方法。虛線框屬於 HL 附加內容。如果題目為離子固體提供電離能和電子親合勢，所用的途徑就是玻恩–哈伯循環。",

    // Hess’s law with formation and combustion data > widget > Additional HL > data-title attribute
    "Formation or combustion: which way round?": "生成還是燃燒：次序是哪一邊？",

    // Hess’s law with formation and combustion data > widget > Additional HL > figcaption
    "Choose a reaction and the kind of data. The cycle shows which way the arrows point. Then try “Swapped order” to see the most common slip: the sign flips.": "選一個反應和數據種類。循環會顯示箭嘴的方向。然後試試「次序對調」，看看最常見的失誤：正負號會倒轉。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > h3
    "From enthalpies of formation": "由生成焓計算",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Calculate Δ<i>H</i><sup>⦵</sup> for <span class=\"chem\">C2H5OH(l) + 3O2(g) -&gt; 2CO2(g) + 3H2O(l)</span>.": "計算 <span class=\"chem\">C2H5OH(l) + 3O2(g) -&gt; 2CO2(g) + 3H2O(l)</span> 的 Δ<i>H</i><sup>⦵</sup>。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Given Δ<i>H</i><sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C<sub>2</sub>H<sub>5</sub>OH(l) −278, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.": "已知 Δ<i>H</i><sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>：C<sub>2</sub>H<sub>5</sub>OH(l) −278，CO<sub>2</sub>(g) −394，H<sub>2</sub>O(l) −286。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Sum for the products": "生成物的總和",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Multiply each value by its coefficient.": "把每個數值乘以它的系數。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(生成物) = 2(−394) + 3(−286) = −788 − 858 = −1646 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Sum for the reactants": "反應物的總和",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "O<sub>2</sub>(g) is an element in its standard state, so it counts as zero.": "O<sub>2</sub>(g) 是處於標準態的元素，所以視為零。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(反應物) = −278 + 3(0) = −278 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Products minus reactants": "生成物減去反應物",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Write the bracket round the negative number so the two minus signs are not lost.": "把括號寫在負數的外面，這樣兩個負號就不會漏掉。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Δ<i>H</i><sup>⦵</sup> = −1368 kJ mol<sup>−1</sup>. This is the enthalpy of combustion of ethanol; tables give −1367, the same within rounding.": "Δ<i>H</i><sup>⦵</sup> = −1368 kJ mol<sup>−1</sup>。這是乙醇的燃燒焓；數據表給出 −1367，在捨入誤差範圍內相同。",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Hess cycle for the formation-data worked example. Reactants ethanol and oxygen top left, products carbon dioxide and water top right, elements in their standard states at the bottom. Arrows up from the elements to the reactants, minus 278, and to the products, minus 1646. The top arrow, delta H, is minus 1646 minus minus 278, which is minus 1368.": "生成數據例題的赫斯循環。左上方是反應物乙醇和氧，右上方是生成物二氧化碳和水，下方是處於標準態的元素。由元素向上指向反應物的箭嘴是負 278，指向生成物的箭嘴是負 1646。頂部的箭嘴 ΔH 是負 1646 減負 278，即負 1368。",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "elements in standard states": "處於標準態的元素",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHf = −278": "ΣΔHf = −278",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHf = −1646": "ΣΔHf = −1646",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Formation data: both arrows start at the elements, so Δ<i>H</i> = Σ products − Σ reactants.": "生成數據：兩個箭嘴都由元素出發，所以 Δ<i>H</i> = Σ 生成物 − Σ 反應物。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > h3
    "From enthalpies of combustion": "由燃燒焓計算",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Carbon and hydrogen do not react cleanly to give methane, so its enthalpy of formation is found from combustion data. Calculate Δ<i>H</i><sub>f</sub><sup>⦵</sup> of CH<sub>4</sub>(g).": "碳和氫不能乾淨利落地反應生成甲烷，所以它的生成焓要由燃燒數據求出。計算 CH<sub>4</sub>(g) 的 Δ<i>H</i><sub>f</sub><sup>⦵</sup>。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Given Δ<i>H</i><sub>c</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C(s) −394, H<sub>2</sub>(g) −286, CH<sub>4</sub>(g) −891.": "已知 Δ<i>H</i><sub>c</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>：C(s) −394，H<sub>2</sub>(g) −286，CH<sub>4</sub>(g) −891。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Write the target equation": "寫出目標方程",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "An enthalpy of formation: one mole of methane from its elements.": "這是生成焓：由元素生成 1 摩爾甲烷。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Both elements burn, so both have a value. Multiply by the coefficients.": "兩種元素都會燃燒，所以都有數值。乘以各自的系數。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>c</sub>(reactants) = −394 + 2(−286) = −966 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>c</sub>(反應物) = −394 + 2(−286) = −966 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Reactants minus products": "反應物減去生成物",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "With combustion data the order is reversed compared with formation data.": "使用燃燒數據時，次序與使用生成數據時相反。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Δ<i>H</i><sub>f</sub><sup>⦵</sup>(CH<sub>4</sub>) = −75 kJ mol<sup>−1</sup>": "Δ<i>H</i><sub>f</sub><sup>⦵</sup>(CH<sub>4</sub>) = −75 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Hess cycle for the combustion-data worked example. Reactants carbon and hydrogen top left, product methane top right, carbon dioxide and water at the bottom. Arrows down from the reactants, minus 966, and from methane, minus 891. The enthalpy of formation of methane is minus 966 minus minus 891, which is minus 75.": "燃燒數據例題的赫斯循環。左上方是反應物碳和氫，右上方是生成物甲烷，下方是二氧化碳和水。由反應物向下的箭嘴是負 966，由甲烷向下的箭嘴是負 891。甲烷的生成焓是負 966 減負 891，即負 75。",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHc = −966": "ΣΔHc = −966",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHc = −891": "ΣΔHc = −891",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΔHf = −966 − (−891)": "ΔHf = −966 − (−891)",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Combustion data: both arrows end at CO<sub>2</sub> and H<sub>2</sub>O, so Δ<i>H</i> = Σ reactants − Σ products.": "燃燒數據：兩個箭嘴都終止於 CO<sub>2</sub> 和 H<sub>2</sub>O，所以 Δ<i>H</i> = Σ 反應物 − Σ 生成物。",

    // Hess’s law with formation and combustion data > try it > Additional HL > p
    "Calculate the standard enthalpy of combustion of propane, <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>, from these given Δ<i>H</i><sub>f</sub><sup>⦵</sup> values in kJ mol<sup>−1</sup>: C<sub>3</sub>H<sub>8</sub>(g) −104, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.": "根據以下已知的 Δ<i>H</i><sub>f</sub><sup>⦵</sup> 值（單位為 kJ mol<sup>−1</sup>），計算丙烷的標準燃燒焓，即 <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>：C<sub>3</sub>H<sub>8</sub>(g) −104，CO<sub>2</sub>(g) −394，H<sub>2</sub>O(l) −286。",

    // Hess’s law with formation and combustion data > try it > Additional HL > li
    "Formation data: products minus reactants. O<sub>2</sub> counts as zero.": "生成數據：生成物減去反應物。O<sub>2</sub> 視為零。",

    // Hess’s law with formation and combustion data > try it > Additional HL > li
    "Products: 3(−394) + 4(−286). Reactants: −104.": "生成物：3(−394) + 4(−286)。反應物：−104。",

    // Hess’s law with formation and combustion data > try it > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(products) = −1182 − 1144 = −2326 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(生成物) = −1182 − 1144 = −2326 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > try it > Additional HL > p
    "Tables of combustion data give −2219 kJ mol<sup>−1</sup>; the small difference is rounding in the data.": "燃燒數據表給出 −2219 kJ mol<sup>−1</sup>；這個小差異來自數據的捨入。",

    // Hess’s law with formation and combustion data > common mistake > Additional HL > p
    "The two commonest slips: using “products − reactants” with combustion data, which flips the sign; and giving O<sub>2</sub> a non-zero enthalpy of formation. O<sub>2</sub>, H<sub>2</sub>, N<sub>2</sub> and C(graphite) are elements in their standard states, so their Δ<i>H</i><sub>f</sub><sup>⦵</sup> is zero. In combustion data, CO<sub>2</sub> and H<sub>2</sub>O cannot burn further, so they count as zero too.": "兩個最常見的失誤：對燃燒數據使用「生成物 − 反應物」，結果正負號倒轉；以及給 O<sub>2</sub> 一個不是零的生成焓。O<sub>2</sub>、H<sub>2</sub>、N<sub>2</sub> 和 C(石墨) 都是處於標準態的元素，所以它們的 Δ<i>H</i><sub>f</sub><sup>⦵</sup> 為零。在燃燒數據中，CO<sub>2</sub> 和 H<sub>2</sub>O 不能再燃燒，所以也視為零。",

    // Hess’s law with formation and combustion data > exam tip (shown in English + translation) > Additional HL > p
    "Write the formula you are using before you substitute. Markschemes usually say “Award [2] for correct final answer”, but if the answer is wrong, a correctly written sum with coefficients can still earn the first mark.": "代入數值之前，先寫出你所用的公式。評分準則通常寫「Award [2] for correct final answer」（最終答案正確，給 [2] 分），但如果答案錯誤，一個寫得正確並附有系數的求和式，仍可得第一分。",

    // Hess’s law with formation and combustion data > Additional HL > data-title attribute
    "Formation and combustion data: quick check": "生成數據和燃燒數據：快速小測",

    // Born–Haber cycles > Additional HL > data-toc attribute
    // Born–Haber cycles > Additional HL > h2
    "Born–Haber cycles": "玻恩–哈伯循環",

    // Born–Haber cycles > Additional HL > p
    "The lattice enthalpy of an ionic compound cannot be measured directly: you cannot pull a crystal apart into separate gaseous ions in a calorimeter. A <dfn data-def=\"An energy cycle, an application of Hess’s law, that links the enthalpy of formation of an ionic compound to the steps that turn its elements into gaseous ions.\">Born–Haber cycle</dfn> is a Hess’s law cycle that finds it from values that can be measured.": "離子化合物的晶格焓無法直接量度：你不可能在量熱計中把晶體拉開成分離的氣態離子。<dfn data-def=\"一種能量循環，是赫斯定律的應用，把離子化合物的生成焓與把它的元素變成氣態離子的各個步驟聯繫起來。\">玻恩–哈伯循環 <span class=\"en-term\">(Born–Haber cycle)</span></dfn>是一個赫斯定律循環，利用可以量度的數值求出晶格焓。",

    // Born–Haber cycles > Additional HL > data-def attribute
    "An energy cycle, an application of Hess’s law, that links the enthalpy of formation of an ionic compound to the steps that turn its elements into gaseous ions.": "一種能量循環，是赫斯定律的應用，把離子化合物的生成焓與把它的元素變成氣態離子的各個步驟聯繫起來。",

    // Born–Haber cycles > Additional HL > p
    "The idea: there are two routes from the elements to the solid ionic compound.": "概念：由元素到固態離子化合物，有兩條途徑。",

    // Born–Haber cycles > Additional HL > li
    "<b>Direct:</b> the enthalpy of formation, Δ<i>H</i><sub>f</sub>.": "<b>直接：</b>生成焓 Δ<i>H</i><sub>f</sub>。",

    // Born–Haber cycles > Additional HL > li
    "<b>Indirect:</b> turn the elements into gaseous atoms, turn the atoms into gaseous ions, then let the ions come together into the lattice.": "<b>間接：</b>把元素變成氣態原子，把原子變成氣態離子，然後讓離子聚合成晶格。",

    // Born–Haber cycles > Additional HL > h3
    "The steps and their names": "各個步驟和它們的名稱",

    // Born–Haber cycles > table > Additional HL > caption
    "Steps in the Born–Haber cycle for sodium chloride": "氯化鈉的玻恩–哈伯循環中的各個步驟",

    // Born–Haber cycles > table > Additional HL > th
    "Name": "名稱",

    // Born–Haber cycles > table > Additional HL > th
    "Equation": "方程",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of atomization of Na (given)": "Na 的原子化焓（已知）",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(s) -&gt; Na(g)</span>": "<span class=\"chem\">Na(s) -&gt; Na(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of atomization of Cl: ½ × Cl–Cl bond enthalpy (given 242)": "Cl 的原子化焓：½ × Cl–Cl 鍵焓（已知 242）",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">½Cl2(g) -&gt; Cl(g)</span>": "<span class=\"chem\">½Cl2(g) -&gt; Cl(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "First ionization energy of Na": "Na 的第一電離能",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(g) -&gt; Na+(g) + e-</span>": "<span class=\"chem\">Na(g) -&gt; Na+(g) + e-</span>",

    // Born–Haber cycles > table > Additional HL > th
    "First electron affinity of Cl": "Cl 的第一電子親合勢",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Cl(g) + e- -&gt; Cl-(g)</span>": "<span class=\"chem\">Cl(g) + e- -&gt; Cl-(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of formation of NaCl (given)": "NaCl 的生成焓（已知）",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(s) + ½Cl2(g) -&gt; NaCl(s)</span>": "<span class=\"chem\">Na(s) + ½Cl2(g) -&gt; NaCl(s)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Lattice enthalpy of NaCl (data booklet)": "NaCl 的晶格焓（數據手冊）",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">NaCl(s) -&gt; Na+(g) + Cl-(g)</span>": "<span class=\"chem\">NaCl(s) -&gt; Na+(g) + Cl-(g)</span>",

    // Born–Haber cycles > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of gaseous atoms is formed from an element in its standard state.\">enthalpy of atomization</dfn> makes one mole of gaseous atoms from an element in its standard state. For a metal it is the same as sublimation. For a diatomic gas such as Cl<sub>2</sub> or O<sub>2</sub> it is half the bond enthalpy, because one mole of bonds gives two moles of atoms.": "<dfn data-def=\"由處於標準態的元素生成 1 摩爾氣態原子時的焓變。\">原子化焓 <span class=\"en-term\">(enthalpy of atomization)</span></dfn>是由處於標準態的元素生成 1 摩爾氣態原子。對金屬來說，它等於昇華焓。對 Cl<sub>2</sub> 或 O<sub>2</sub> 這類雙原子氣體來說，它是鍵焓的一半，因為 1 摩爾的鍵產生 2 摩爾原子。",

    // Born–Haber cycles > Additional HL > data-def attribute
    "The enthalpy change when one mole of gaseous atoms is formed from an element in its standard state.": "由處於標準態的元素生成 1 摩爾氣態原子時的焓變。",

    // Born–Haber cycles > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. Always positive in the IB data booklet.\">lattice enthalpy</dfn>, Δ<i>H</i><sub>latt</sub>, is the enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. It is always endothermic, because the ions attract each other.": "<dfn data-def=\"把 1 摩爾固態離子化合物分離成氣態離子時的焓變。在 IB 數據手冊中必定是正值。\">晶格焓 <span class=\"en-term\">(lattice enthalpy)</span></dfn> Δ<i>H</i><sub>latt</sub> 是把 1 摩爾固態離子化合物分離成氣態離子時的焓變。由於離子互相吸引，它必定是吸熱的。",

    // Born–Haber cycles > Additional HL > data-def attribute
    "The enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. Always positive in the IB data booklet.": "把 1 摩爾固態離子化合物分離成氣態離子時的焓變。在 IB 數據手冊中必定是正值。",

    // Born–Haber cycles > data booklet note > Additional HL > p
    "First ionization energies and electron affinities are in the data booklet, and so are lattice enthalpies, listed as positive values: NaCl 790, MgO 3791 kJ mol<sup>−1</sup>. The second electron affinity of oxygen (+753 kJ mol<sup>−1</sup> on this page) is a textbook value that sources quote slightly differently (about +744 to +800), so treat it as a value you are given. Other values, such as atomization enthalpies of metals and second ionization energies, are given in the question.": "第一電離能和電子親合勢載於數據手冊，晶格焓也載於其中，並以正值列出：NaCl 790，MgO 3791 kJ mol<sup>−1</sup>。氧的第二電子親合勢（本頁用 +753 kJ mol<sup>−1</sup>）是課本數值，各來源引用的數值略有不同（約 +744 至 +800），所以請把它當作題目給出的數值。其他數值，例如金屬的原子化焓和第二電離能，會在題目中給出。",

    // Born–Haber cycles > common mistake > Additional HL > p
    "Some textbooks define lattice enthalpy the other way round, as ions forming the lattice (−790 kJ mol<sup>−1</sup>). The IB booklet uses the separation of the lattice, so it is positive. Mixing the two conventions flips the sign in your cycle algebra.": "有些課本把晶格焓的定義反過來，定為離子形成晶格 (−790 kJ mol<sup>−1</sup>)。IB 手冊採用晶格分離的定義，所以是正值。兩種慣例混用，你在循環的代數運算中就會弄反正負號。",

    // Born–Haber cycles > Additional HL > h3
    "Reading the cycle": "讀懂循環",

    // Born–Haber cycles > Additional HL > p
    "Going round the cycle and back to the start, the total enthalpy change is zero. That gives one equation to solve for whichever value is missing:": "沿着循環走一圈回到起點，總焓變為零。這就給出一條方程，可以解出任何缺失的數值：",

    // Born–Haber cycles > equation > Additional HL > maths line
    "Δ<i>H</i><sub>f</sub> = Δ<i>H</i><sub>at</sub>(metal) + IE + Δ<i>H</i><sub>at</sub>(non-metal) + EA − Δ<i>H</i><sub>latt</sub>": "Δ<i>H</i><sub>f</sub> = Δ<i>H</i><sub>at</sub>(金屬) + IE + Δ<i>H</i><sub>at</sub>(非金屬) + EA − Δ<i>H</i><sub>latt</sub>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>f</sub>": "Δ<i>H</i><sub>f</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "enthalpy of formation of the solid compound <span class=\"unit\">kJ mol-1</span>": "固態化合物的生成焓 <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>at</sub>": "Δ<i>H</i><sub>at</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "enthalpies of atomization, multiplied by the number of atoms in the formula <span class=\"unit\">kJ mol-1</span>": "原子化焓，乘以化學式中的原子數目 <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "IE": "IE",

    // Born–Haber cycles > equation > Additional HL > dd
    "ionization energies of the metal (first, and second for a 2+ ion) <span class=\"unit\">kJ mol-1</span>": "金屬的電離能（第一電離能；形成 2+ 離子時還有第二電離能） <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "EA": "EA",

    // Born–Haber cycles > equation > Additional HL > dd
    "electron affinities of the non-metal (first, and second for a 2− ion) <span class=\"unit\">kJ mol-1</span>": "非金屬的電子親合勢（第一電子親合勢；形成 2− 離子時還有第二電子親合勢） <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>latt</sub>": "Δ<i>H</i><sub>latt</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "lattice enthalpy, positive <span class=\"unit\">kJ mol-1</span>": "晶格焓，正值 <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > Additional HL > p
    "The lattice enthalpy is subtracted because its arrow points up from the solid to the ions, against the direction of travel from elements to compound.": "晶格焓要減去，因為它的箭嘴由固體向上指向離子，與由元素走向化合物的方向相反。",

    // Born–Haber cycles > widget > Additional HL > data-title attribute
    "Born–Haber cycle explorer": "玻恩–哈伯循環探究器",

    // Born–Haber cycles > widget > Additional HL > figcaption
    "Build a cycle one step at a time, or switch to “Find the unknown”: one value is hidden and you work it out from the rest. Compare NaCl with MgCl<sub>2</sub> and MgO to see the extra steps for 2+ and 2− ions.": "逐步建立一個循環，或切換到「求未知數」：其中一個數值被隱藏，你要由其餘數值求出它。比較 NaCl、MgCl<sub>2</sub> 和 MgO，看看 2+ 和 2− 離子多出的步驟。",

    // Born–Haber cycles > worked example > Additional HL > h3
    "Lattice enthalpy of sodium chloride": "氯化鈉的晶格焓",

    // Born–Haber cycles > worked example > Additional HL > p
    "Use the values in the table above, without the booklet lattice enthalpy, to determine the lattice enthalpy of NaCl.": "利用上表的數值（不用手冊的晶格焓），求 NaCl 的晶格焓。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Add the steps from elements to gaseous ions": "把由元素到氣態離子的各步相加",

    // Born–Haber cycles > worked example > Additional HL > p
    "Up arrows are positive, down arrows negative.": "向上的箭嘴為正，向下的箭嘴為負。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Use the cycle equation": "使用循環方程",

    // Born–Haber cycles > worked example > Additional HL > p
    "The two routes from the elements to NaCl(s) must have the same total.": "由元素到 NaCl(s) 的兩條途徑，總和必須相同。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Solve, and check the sign": "解方程，並檢查正負號",

    // Born–Haber cycles > worked example > Additional HL > p
    "A lattice enthalpy in the booklet convention must be positive.": "按手冊的慣例，晶格焓必須是正值。",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>latt</sub>(NaCl) = +786 kJ mol<sup>−1</sup>. The booklet gives +790: the values in a cycle come from different measurements, so they rarely close exactly.": "Δ<i>H</i><sub>latt</sub>(NaCl) = +786 kJ mol<sup>−1</sup>。手冊給出 +790：循環中的數值來自不同的量度，所以很少剛好閉合。",

    // Born–Haber cycles > Additional HL > aria-label attribute
    "Waterfall energy diagram for sodium chloride, drawn to scale. From the elements at zero: atomize sodium plus 107, atomize chlorine plus 121, first ionization energy of sodium plus 496, first electron affinity of chlorine minus 349, then the gaseous ions fall by 786 into the solid lattice. The total from the elements to NaCl solid is the enthalpy of formation, minus 411.": "氯化鈉的瀑布式能量圖，按比例繪製。由零處的元素開始：鈉原子化加 107，氯原子化加 121，鈉的第一電離能加 496，氯的第一電子親合勢減 349，然後氣態離子下降 786，成為固態晶格。由元素到固態 NaCl 的總變化就是生成焓，負 411。",

    // Born–Haber cycles > Additional HL > figure label
    "atomize": "原子化",

    // Born–Haber cycles > Additional HL > figure label
    "first IE": "第一 IE",

    // Born–Haber cycles > Additional HL > figure label
    "first EA": "第一 EA",

    // Born–Haber cycles > Additional HL > figure label
    "ions →": "離子 →",

    // Born–Haber cycles > Additional HL > figure label
    "lattice": "晶格",

    // Born–Haber cycles > Additional HL > figure label
    "elements: 0": "元素：0",

    // Born–Haber cycles > Additional HL > figcaption
    "The sodium chloride cycle drawn to scale. Bars up cost energy, bars down release it. The fifth bar is the reverse of lattice enthalpy: the cycle gives +786 kJ mol<sup>−1</sup> for the separation (booklet value +790, for comparison only).": "按比例繪製的氯化鈉循環。向上的柱消耗能量，向下的柱釋出能量。第五條柱是晶格焓的逆向：循環得出分離的數值為 +786 kJ mol<sup>−1</sup>（手冊值 +790，僅供比較）。",

    // Born–Haber cycles > Additional HL > h3
    "Divalent ions: count every step": "二價離子：數清每一步",

    // Born–Haber cycles > Additional HL > p
    "For a 2+ metal ion the cycle needs the first <em>and</em> second ionization energies. For an oxide ion it needs the first electron affinity of oxygen, which is negative, and the second, which is <b>positive</b>: the second electron is pushed onto a negative ion and repelled. For a formula such as MgCl<sub>2</sub>, everything about chlorine happens twice.": "對於 2+ 金屬離子，循環需要第一<em>和</em>第二電離能。對於氧離子，循環需要氧的第一電子親合勢（為負值），以及第二電子親合勢（為<b>正值</b>）：第二個電子被推向一個帶負電的離子，受到排斥。對於 MgCl<sub>2</sub> 這類化學式，氯的所有步驟都要做兩次。",

    // Born–Haber cycles > worked example > Additional HL > h3
    "Lattice enthalpy of magnesium oxide": "氧化鎂的晶格焓",

    // Born–Haber cycles > worked example > Additional HL > p
    "Values in kJ mol<sup>−1</sup>: atomization of Mg +148 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Mg +738 and +1451 (second given); first and second electron affinities of O −141 and +753; Δ<i>H</i><sub>f</sub>(MgO) −602 (given). Determine the lattice enthalpy of MgO.": "數值單位為 kJ mol<sup>−1</sup>：Mg 的原子化 +148（已知）；½ × O=O 鍵焓 +249；Mg 的第一和第二電離能 +738 和 +1451（第二電離能為已知）；O 的第一和第二電子親合勢 −141 和 +753；Δ<i>H</i><sub>f</sub>(MgO) −602（已知）。求 MgO 的晶格焓。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Make the gaseous atoms": "生成氣態原子",

    // Born–Haber cycles > worked example > Additional HL > p
    "One Mg atom and one O atom: half a mole of O<sub>2</sub> bonds.": "一個 Mg 原子和一個 O 原子：半摩爾 O<sub>2</sub> 的鍵。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Make the gaseous ions": "生成氣態離子",

    // Born–Haber cycles > worked example > Additional HL > p
    "Mg<sup>2+</sup> needs two ionization energies; O<sup>2−</sup> needs two electron affinities.": "Mg<sup>2+</sup> 需要兩個電離能；O<sup>2−</sup> 需要兩個電子親合勢。",

    // Born–Haber cycles > worked example > Additional HL > maths line
    "total to Mg<sup>2+</sup>(g) + O<sup>2−</sup>(g) = 397 + 2801 = +3198 kJ mol<sup>−1</sup>": "到 Mg<sup>2+</sup>(g) + O<sup>2−</sup>(g) 的總和 = 397 + 2801 = +3198 kJ mol<sup>−1</sup>",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Close the cycle": "閉合循環",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>f</sub> = (sum of steps) − Δ<i>H</i><sub>latt</sub>.": "Δ<i>H</i><sub>f</sub> = (各步之和) − Δ<i>H</i><sub>latt</sub>。",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>latt</sub>(MgO) = +3800 kJ mol<sup>−1</sup> (booklet: +3791), almost five times that of NaCl.": "Δ<i>H</i><sub>latt</sub>(MgO) = +3800 kJ mol<sup>−1</sup>（手冊：+3791），幾乎是 NaCl 的五倍。",

    // Born–Haber cycles > try it > Additional HL > p
    "Determine the lattice enthalpy of calcium chloride, CaCl<sub>2</sub>. Values in kJ mol<sup>−1</sup>: atomization of Ca +178 (given); Cl–Cl bond enthalpy 242 (given); first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of Cl −349; Δ<i>H</i><sub>f</sub>(CaCl<sub>2</sub>) −796 (given).": "求氯化鈣 CaCl<sub>2</sub> 的晶格焓。數值單位為 kJ mol<sup>−1</sup>：Ca 的原子化 +178（已知）；Cl–Cl 鍵焓 242（已知）；Ca 的第一和第二電離能 +590 和 +1145（第二電離能為已知）；Cl 的第一電子親合勢 −349；Δ<i>H</i><sub>f</sub>(CaCl<sub>2</sub>) −796（已知）。",

    // Born–Haber cycles > try it > Additional HL > li
    "Two chloride ions: atomize two Cl atoms (2 × ½ × 242) and add two electron affinities (2 × −349).": "兩個氯離子：把兩個 Cl 原子原子化 (2 × ½ × 242)，並加上兩個電子親合勢 (2 × −349)。",

    // Born–Haber cycles > try it > Additional HL > li
    "Sum of steps = 178 + 242 + 590 + 1145 − 698. Then Δ<i>H</i><sub>latt</sub> = sum − Δ<i>H</i><sub>f</sub>.": "各步之和 = 178 + 242 + 590 + 1145 − 698。然後 Δ<i>H</i><sub>latt</sub> = 總和 − Δ<i>H</i><sub>f</sub>。",

    // Born–Haber cycles > try it > Additional HL > maths line
    "sum = 178 + 2(121) + 590 + 1145 + 2(−349) = +1457 kJ mol<sup>−1</sup>": "總和 = 178 + 2(121) + 590 + 1145 + 2(−349) = +1457 kJ mol<sup>−1</sup>",

    // Born–Haber cycles > try it > Additional HL > p
    "The booklet lists +2271 kJ mol<sup>−1</sup>; the difference comes from combining data from different sources.": "手冊列出 +2271 kJ mol<sup>−1</sup>；差異來自組合不同來源的數據。",

    // Born–Haber cycles > Additional HL > h3
    "What the numbers tell you": "這些數字告訴你甚麼",

    // Born–Haber cycles > Additional HL > p
    "Lattice enthalpy measures the strength of the ionic bonding (Structure 2.1). It is larger when the ions have <b>higher charges</b> and <b>smaller ionic radii</b>, because the ions attract each other more strongly. Compare KCl 720, NaCl 790 and NaF 930 with CaO 3401 and MgO 3791 kJ mol<sup>−1</sup>. The cycle also shows why MgO exists at all: making Mg<sup>2+</sup> and O<sup>2−</sup> costs over 3000 kJ mol<sup>−1</sup>, but the huge lattice enthalpy more than repays it.": "晶格焓量度離子鍵的強度 (Structure 2.1)。離子的<b>電荷越高</b>、<b>離子半徑越小</b>，晶格焓就越大，因為離子之間的吸引力越強。比較 KCl 720、NaCl 790 和 NaF 930，與 CaO 3401 和 MgO 3791 kJ mol<sup>−1</sup>。循環也說明了 MgO 為何會存在：生成 Mg<sup>2+</sup> 和 O<sup>2−</sup> 要耗費超過 3000 kJ mol<sup>−1</sup>，但龐大的晶格焓足以補償有餘。",

    // Born–Haber cycles > Additional HL > aria-label attribute
    "Horizontal bar chart of booklet lattice enthalpies: potassium chloride 720, sodium chloride 790, sodium fluoride 930, calcium oxide 3401 and magnesium oxide 3791 kilojoules per mole. The two oxides, with 2 plus and 2 minus ions, have bars about four times longer than the three 1 plus 1 minus halides.": "手冊中晶格焓的橫向棒形圖：氯化鉀 720，氯化鈉 790，氟化鈉 930，氧化鈣 3401，氧化鎂 3791 千焦耳每摩爾。兩種氧化物含 2 正和 2 負離子，棒的長度約為三種含 1 正和 1 負離子的鹵化物的四倍。",

    // Born–Haber cycles > Additional HL > figure label
    "Lattice enthalpy / kJ mol⁻¹": "晶格焓 / kJ mol⁻¹",

    // Born–Haber cycles > Additional HL > figure label
    "ion charges shown beside each formula": "離子電荷標在化學式旁",

    // Born–Haber cycles > Additional HL > figcaption
    "Lattice enthalpy (data booklet values) against the ions in the compound. Doubling both charges gives about four times the lattice enthalpy; among the 1+, 1− compounds, smaller ions give larger values.": "晶格焓（數據手冊的數值）與化合物中離子的關係。兩個電荷都加倍，晶格焓約增至四倍；在 1+、1− 的化合物之中，離子越小，數值越大。",

    // Born–Haber cycles > common mistake > Additional HL > p
    "The Born–Haber slips markschemes see most: one atomization and one electron affinity of chlorine for MgCl<sub>2</sub> instead of two; the first ionization energy only for Mg<sup>2+</sup>; the whole Cl–Cl bond enthalpy instead of half for one Cl atom; a negative second electron affinity for oxygen; and calling a step “ionization energy” when it is an atomization or an electron affinity.": "評分準則最常見到的玻恩–哈伯循環失誤：MgCl<sub>2</sub> 只用一個氯的原子化和一個電子親合勢，而不是兩個；形成 Mg<sup>2+</sup> 只用第一電離能；一個 Cl 原子用了整個 Cl–Cl 鍵焓，而不是一半；把氧的第二電子親合勢寫成負值；以及把原子化或電子親合勢的步驟稱為「電離能」。",

    // Born–Haber cycles > exam tip (shown in English + translation) > Additional HL > p
    "Name steps exactly: “enthalpy of atomization”, “first ionization energy”, “first electron affinity”, “lattice enthalpy”, “enthalpy of formation”. When comparing lattice enthalpies, say <em>ionic</em> radius and ionic charge; markschemes have refused “atomic radius” and plain “size”.": "步驟的名稱要精確：「enthalpy of atomization」（原子化焓）、「first ionization energy」（第一電離能）、「first electron affinity」（第一電子親合勢）、「lattice enthalpy」（晶格焓）、「enthalpy of formation」（生成焓）。比較晶格焓時，要說<em>離子</em>半徑和離子電荷；評分準則不接受「atomic radius」（原子半徑）和單單寫「size」（大小）。",

    // Born–Haber cycles > not needed for IB > Additional HL > p
    "You will not be asked to construct a complete Born–Haber cycle from nothing: you interpret one and determine values from it. Only univalent and divalent ions are included, so no Al<sup>3+</sup> or N<sup>3−</sup>. Enthalpies of solution and hydration cycles, and calculated (theoretical) lattice enthalpies such as Born–Landé, are not in the course.": "你不會被要求由零開始建構完整的玻恩–哈伯循環：你只需詮釋一個循環，並由它求出數值。只涉及一價和二價離子，所以不會有 Al<sup>3+</sup> 或 N<sup>3−</sup>。溶解焓和水合循環，以及計算（理論）晶格焓，例如玻恩–朗德公式，都不在課程之內。",

    // Born–Haber cycles > Additional HL > data-title attribute
    "Born–Haber cycles: quick check": "玻恩–哈伯循環：快速小測",

    // Where this topic stops > data-toc attribute
    "What is not in 1.2": "1.2 不包括甚麼",

    // Where this topic stops > h2
    "Where this topic stops": "本課題的範圍",

    // Where this topic stops > p
    "Energy cycles attract a lot of extra material. This table shows what is in Reactivity 1.2, what is elsewhere, and what you can leave alone.": "能量循環牽涉很多額外的內容。下表列出哪些屬於 Reactivity 1.2、哪些在別處，以及哪些可以不理。",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "屬於本課題、在別處，還是不需要",

    // Where this topic stops > table > th
    "Idea": "概念",

    // Where this topic stops > table > th
    // widget string (assets/js/widgets-r1-2.js)
    "Status": "狀態",

    // Where this topic stops > table > th
    "Δ<i>H</i> from average bond enthalpies; why they are averages": "由平均鍵焓求 Δ<i>H</i>；為何它們是平均值",

    // Where this topic stops > table > td
    "SL and HL (1.2.1)": "SL 和 HL (1.2.1)",

    // Where this topic stops > table > th
    "Hess’s law with given equations": "用已知方程的赫斯定律",

    // Where this topic stops > table > td
    "SL and HL (1.2.2)": "SL 和 HL (1.2.2)",

    // Where this topic stops > table > th
    "Δ<i>H</i><sub>f</sub><sup>⦵</sup> and Δ<i>H</i><sub>c</sub><sup>⦵</sup>: definitions, equations, calculations with the booklet formulas": "Δ<i>H</i><sub>f</sub><sup>⦵</sup> 和 Δ<i>H</i><sub>c</sub><sup>⦵</sup>：定義、方程、利用手冊公式的計算",

    // Where this topic stops > table > td
    "Additional HL (1.2.3, 1.2.4)": "HL 附加內容 (1.2.3, 1.2.4)",

    // Where this topic stops > table > th
    "Born–Haber cycles for univalent and divalent ions": "一價和二價離子的玻恩–哈伯循環",

    // Where this topic stops > table > td
    "Additional HL (1.2.5)": "HL 附加內容 (1.2.5)",

    // Where this topic stops > table > th
    "Measuring Δ<i>H</i> by calorimetry, <i>Q</i> = <i>mc</i>Δ<i>T</i>": "用量熱法量度 Δ<i>H</i>，<i>Q</i> = <i>mc</i>Δ<i>T</i>",

    // Where this topic stops > table > td
    "Reactivity 1.1": "Reactivity 1.1",

    // Where this topic stops > table > th
    "Lattice enthalpy as a measure of ionic bond strength (charge and radius)": "晶格焓作為離子鍵強度的量度（電荷和半徑）",

    // Where this topic stops > table > td
    "Structure 2.1": "Structure 2.1",

    // Where this topic stops > table > th
    "Entropy and Gibbs energy": "熵和吉布斯自由能",

    // Where this topic stops > table > td
    "Reactivity 1.4 (Additional HL)": "Reactivity 1.4（HL 附加內容）",

    // Where this topic stops > table > th
    "Constructing a whole Born–Haber cycle unaided; ions with charge 3+ or 3−": "不靠協助自行建構整個玻恩–哈伯循環；電荷為 3+ 或 3− 的離子",

    // Where this topic stops > table > td
    "Not assessed": "不考核",

    // Where this topic stops > table > th
    "Enthalpy of solution and hydration cycles; Born–Landé or Kapustinskii lattice energies": "溶解焓和水合循環；玻恩–朗德或卡普辛斯基晶格能",

    // Where this topic stops > table > td
    "Not in the IB guide": "不在 IB 指引內",

    // Where this topic stops > table > th
    "Memorizing bond enthalpies, Δ<i>H</i><sub>f</sub>, Δ<i>H</i><sub>c</sub> or lattice enthalpy values": "記住鍵焓、Δ<i>H</i><sub>f</sub>、Δ<i>H</i><sub>c</sub> 或晶格焓的數值",

    // Where this topic stops > table > td
    "Not needed: they are in the data booklet": "不需要：它們都在數據手冊內",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "連結其他課題",

    // Linking it up > p
    "The guide asks questions that connect this topic to others. Here are short answers.": "指引提出一些把本課題與其他課題連結起來的問題。以下是簡短的答案。",

    // Linking it up > h3
    "How would you expect bond enthalpy data to relate to bond length and polarity?": "你預期鍵焓數據與鍵長和極性有何關係？",

    // Linking it up > p
    "Shorter bonds are usually stronger: the shared electrons are closer to both nuclei. That is why C≡C is stronger than C=C, which is stronger than C–C (Structure 2.2). A polar bond often has some extra strength from the attraction between the partial charges, so the very polar H–F bond is much stronger than the non-polar F–F bond.": "較短的鍵通常較強：共用電子更接近兩個原子核。因此 C≡C 比 C=C 強，C=C 又比 C–C 強 (Structure 2.2)。極性鍵常因部分電荷之間的吸引力而有額外的強度，所以極性很強的 H–F 鍵比非極性的 F–F 鍵強得多。",

    // Linking it up > h3
    "How does the strength of a carbon–halogen bond affect the rate of nucleophilic substitution?": "碳–鹵素鍵的強度如何影響親核取代的速率？",

    // Linking it up > p
    "To substitute a halogenoalkane, the C–halogen bond must break. The C–I bond is the weakest and C–F the strongest, so iodoalkanes react fastest and fluoroalkanes hardly react at all. Bond enthalpy, not bond polarity, decides the order here. You will meet this in Reactivity 3.4.": "要取代鹵烷，C–鹵素鍵必須斷開。C–I 鍵最弱，C–F 鍵最強，所以碘烷反應最快，氟烷幾乎不反應。這裏決定次序的是鍵焓，而不是鍵的極性。你會在 Reactivity 3.4 學到這一點。",

    // Linking it up > h3
    "Why do CFCs in the atmosphere release chlorine radicals but not fluorine radicals?": "為何大氣中的氯氟烴 (CFC) 會釋出氯自由基，卻不釋出氟自由基？",

    // Linking it up > p
    "Ultraviolet light high in the atmosphere has enough energy to break the weaker C–Cl bond but not the much stronger C–F bond. So the chlorine atoms come off as radicals and destroy ozone (Reactivity 3.3).": "高空大氣中的紫外光，能量足以斷開較弱的 C–Cl 鍵，卻不足以斷開強得多的 C–F 鍵。所以氯原子會以自由基的形式脫離，並破壞臭氧 (Reactivity 3.3)。",

    // Linking it up > Additional HL > h3
    "What factors influence the strength of lattice enthalpy in an ionic compound?": "有哪些因素影響離子化合物晶格焓的大小？",

    // Linking it up > Additional HL > p
    "The charges on the ions and their ionic radii. Higher charges and smaller ions give a stronger electrostatic attraction, so a larger lattice enthalpy. Charge has the bigger effect: MgO (2+, 2−) has nearly five times the lattice enthalpy of NaCl (1+, 1−). This links the Born–Haber values here to melting points in Structure 2.1.": "離子的電荷和離子半徑。電荷越高、離子越小，靜電吸引力越強，晶格焓就越大。電荷的影響較大：MgO (2+, 2−) 的晶格焓幾乎是 NaCl (1+, 1−) 的五倍。這把這裏的玻恩–哈伯數值，與 Structure 2.1 的熔點聯繫起來。",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "考試題型練習",

    // Exam-style practice > p
    "Work through the three levels in order. Write your working on paper with every sign, then type the answer. Each set draws questions you have not yet answered correctly first. In “SL core only” mode the Additional HL questions are left out.": "按次序做完三個程度的題目。先在紙上寫出附有每個正負號的演算過程，然後輸入答案。每一組都會先抽出你尚未答對的題目。在「只做 SL 核心」模式下，HL 附加內容的題目不會出現。",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "基礎：每次一個概念",

    // Exam-style practice > data-title attribute
    "1.2 foundation": "1.2 基礎",

    // Exam-style practice > h3
    "Exam standard": "考試程度",

    // Exam-style practice > data-title attribute
    "1.2 exam standard": "1.2 考試程度",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "挑戰：衝擊 7 級",

    // Exam-style practice > data-title attribute
    "1.2 challenge": "1.2 挑戰",

    // Exam-style practice > Additional HL > data-title attribute
    "1.2 Additional HL only: formation, combustion and Born–Haber": "只限 1.2 HL 附加內容：生成、燃燒和玻恩–哈伯",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of methane": "甲烷的燃燒",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrogenation of ethene": "乙烯的氫化",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrogen and chlorine": "氫和氯",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of hydrogen": "氫的燃燒",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of ethanol (gas)": "乙醇（氣態）的燃燒",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydration of ethene": "乙烯的水合",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrazine burning in oxygen": "肼在氧中燃燒",

    // widget string (assets/js/widgets-r1-2.js)
    "Reaction": "反應",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds to count": "要計算的鍵",

    // widget string (assets/js/widgets-r1-2.js)
    "Every bond": "所有鍵",

    // widget string (assets/js/widgets-r1-2.js)
    "Only bonds that change": "只顯示有變化的鍵",

    // widget string (assets/js/widgets-r1-2.js)
    "Energy-level diagram: reactants, an upward arrow for the energy absorbed to break bonds, a higher level of separated atoms, a downward arrow for the energy released when new bonds form, and the products; a third arrow shows ΔH from reactants to products": "能級圖：反應物，一個向上的箭嘴代表斷鍵時吸收的能量，更高的一級是分開的原子，一個向下的箭嘴代表新鍵形成時釋出的能量，然後是生成物；第三個箭嘴顯示由反應物到生成物的 ΔH",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds broken (absorbed)": "斷開的鍵（吸收）",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds formed (released)": "形成的鍵（釋出）",

    // widget string (assets/js/widgets-r1-2.js)
    "So": "所以",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds": "鍵",

    // widget string (assets/js/widgets-r1-2.js)
    "Working": "演算",

    // widget string (assets/js/widgets-r1-2.js)
    "Total": "總和",

    // widget string (assets/js/widgets-r1-2.js)
    "enthalpy": "焓",

    // widget string (assets/js/widgets-r1-2.js)
    "gaseous atoms": "氣態原子",

    // widget string (assets/js/widgets-r1-2.js)
    "after breaking only these bonds": "只斷開這些鍵之後",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds broken: energy absorbed (+)": "斷開的鍵：吸收能量 (+)",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds formed: energy released (−)": "形成的鍵：釋出能量 (−)",

    // widget string (assets/js/widgets-r1-2.js)
    "More energy is released forming bonds than is absorbed breaking them: exothermic.": "成鍵釋出的能量多於斷鍵吸收的能量：放熱。",

    // widget string (assets/js/widgets-r1-2.js)
    "More energy is absorbed breaking bonds than is released forming them: endothermic.": "斷鍵吸收的能量多於成鍵釋出的能量：吸熱。",

    // widget string (assets/js/widgets-r1-2.js)
    "* Value given here, not one of the booklet values quoted on this page.": "* 這裏給出的數值，不是本頁所引用的手冊數值。",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds that appear on both sides cancel. The answer is the same as counting every bond, with less arithmetic.": "兩邊都出現的鍵會互相抵消。答案與數算每一個鍵相同，但運算較少。",

    // widget string (assets/js/widgets-r1-2.js)
    "Every species is a gas, so these average bond enthalpies apply. ΔH = Σ(bonds broken) − Σ(bonds formed).": "所有物種都是氣態，所以適用這些平均鍵焓。ΔH = Σ(斷開的鍵) − Σ(形成的鍵)。",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation of carbon monoxide": "一氧化碳的生成焓",

    // widget string (assets/js/widgets-r1-2.js)
    "Sulfur to sulfur trioxide": "硫變成三氧化硫",

    // widget string (assets/js/widgets-r1-2.js)
    "Nitrogen to nitrogen dioxide": "氮變成二氧化氮",

    // widget string (assets/js/widgets-r1-2.js)
    "Methane from its elements": "由元素生成甲烷",

    // widget string (assets/js/widgets-r1-2.js)
    "Problem": "題目",

    // widget string (assets/js/widgets-r1-2.js)
    "Reset": "重設",

    // widget string (assets/js/widgets-r1-2.js)
    "Show a solution": "顯示題解",

    // widget string (assets/js/widgets-r1-2.js)
    "ΔH of your combination": "你的組合的 ΔH",

    // widget string (assets/js/widgets-r1-2.js)
    "(nothing: everything cancels)": "（沒有：全部抵消）",

    // widget string (assets/js/widgets-r1-2.js)
    "Target equation": "目標方程",

    // widget string (assets/js/widgets-r1-2.js)
    "Equation {n} as given": "方程 {n}（照原樣）",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (do not use)": "0（不使用）",

    // widget string (assets/js/widgets-r1-2.js)
    "Multiply by": "乘以",

    // widget string (assets/js/widgets-r1-2.js)
    "Used as": "用作",

    // widget string (assets/js/widgets-r1-2.js)
    "Add the equations you used and cancel what appears on both sides": "把你用過的方程相加，並抵消兩邊都有的物質",

    // widget string (assets/js/widgets-r1-2.js)
    "(no equations used)": "（沒有使用任何方程）",

    // widget string (assets/js/widgets-r1-2.js)
    "This is the target equation, so by Hess’s law ΔH = {h} kJ mol<sup>−1</sup>.": "這是目標方程，所以根據赫斯定律，ΔH = {h} kJ mol<sup>−1</sup>。",

    // widget string (assets/js/widgets-r1-2.js)
    "Choose how to use each given equation.": "選擇如何使用每條已知方程。",

    // widget string (assets/js/widgets-r1-2.js)
    "{c} on the left": "左邊有 {c}",

    // widget string (assets/js/widgets-r1-2.js)
    "{c} on the right": "右邊有 {c}",

    // widget string (assets/js/widgets-r1-2.js)
    "none": "沒有",

    // widget string (assets/js/widgets-r1-2.js)
    "{sp}: you have {have}, the target has {want}.": "{sp}：你有 {have}，目標方程有 {want}。",

    // widget string (assets/js/widgets-r1-2.js)
    "Not the target yet.": "還不是目標方程。",

    // widget string (assets/js/widgets-r1-2.js)
    "Matches the target equation.": "與目標方程相符。",

    // widget string (assets/js/widgets-r1-2.js)
    "Does not match the target yet.": "仍與目標方程不符。",

    // widget string (assets/js/widgets-r1-2.js)
    "No equations used.": "沒有使用任何方程。",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation of methane": "甲烷的生成",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation of propane": "丙烷的生成",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of methanol": "甲醇的燃燒",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of ethanol": "乙醇的燃燒",

    // widget string (assets/js/widgets-r1-2.js)
    "Data you are given": "已知數據",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpies of formation, ΔHf": "生成焓，ΔHf",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpies of combustion, ΔHc": "燃燒焓，ΔHc",

    // widget string (assets/js/widgets-r1-2.js)
    "Formula": "公式",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet order": "手冊的次序",

    // widget string (assets/js/widgets-r1-2.js)
    "Swapped order (a common slip)": "次序對調（常見失誤）",

    // widget string (assets/js/widgets-r1-2.js)
    "Hess cycle. Top left: reactants. Top right: products. A horizontal arrow between them is the ΔH wanted. With formation data, arrows go up from the elements at the bottom to the reactants and to the products. With combustion data, arrows go down from the reactants and from the products to the combustion products at the bottom.": "赫斯循環。左上方：反應物。右上方：生成物。兩者之間的水平箭嘴是要求的 ΔH。使用生成數據時，箭嘴由下方的元素向上指向反應物和生成物。使用燃燒數據時，箭嘴由反應物和生成物向下指向下方的燃燒生成物。",

    // widget string (assets/js/widgets-r1-2.js)
    "Σ reactants": "Σ 反應物",

    // widget string (assets/js/widgets-r1-2.js)
    "Σ products": "Σ 生成物",

    // widget string (assets/js/widgets-r1-2.js)
    "Check": "檢查",

    // widget string (assets/js/widgets-r1-2.js)
    "elements in their standard states": "處於標準態的元素",

    // widget string (assets/js/widgets-r1-2.js)
    "combustion products": "燃燒生成物",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (does not burn)": "0（不會燃燒）",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (already fully burned)": "0（已完全燃燒）",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (element)": "0（元素）",

    // widget string (assets/js/widgets-r1-2.js)
    "Given ΔHf values": "已知 ΔHf 值",

    // widget string (assets/js/widgets-r1-2.js)
    "Given ΔHc values": "已知 ΔHc 值",

    // widget string (assets/js/widgets-r1-2.js)
    "Substance": "物質",

    // widget string (assets/js/widgets-r1-2.js)
    "Amount": "量",

    // widget string (assets/js/widgets-r1-2.js)
    "Wrong order: the sign is flipped. The correct answer is {h} kJ mol<sup>−1</sup>.": "次序錯誤：正負號倒轉了。正確答案是 {h} kJ mol<sup>−1</sup>。",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation: products minus reactants. Elements in their standard states count as zero.": "生成：生成物減去反應物。處於標準態的元素視為零。",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion: reactants minus products. Anything that cannot burn further counts as zero.": "燃燒：反應物減去生成物。不能再燃燒的物質視為零。",

    // widget string (assets/js/widgets-r1-2.js)
    "Sign flipped by the slip.": "正負號因失誤而倒轉。",

    // widget string (assets/js/widgets-r1-2.js)
    "The other data set gives the same ΔH: {h} kJ mol<sup>−1</sup>.": "用另一組數據得出相同的 ΔH：{h} kJ mol<sup>−1</sup>。",

    // widget string (assets/js/widgets-r1-2.js)
    "The other data set gives {h} kJ mol<sup>−1</sup>: the same within the rounding of the given data.": "用另一組數據得出 {h} kJ mol<sup>−1</sup>：在已知數據的捨入誤差範圍內相同。",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of atomization of {el}": "{el} 的原子化焓",

    // widget string (assets/js/widgets-r1-2.js)
    "½ × {bond} bond enthalpy ({v})": "½ × {bond} 鍵焓 ({v})",

    // widget string (assets/js/widgets-r1-2.js)
    "First ionization energy of {el}": "{el} 的第一電離能",

    // widget string (assets/js/widgets-r1-2.js)
    "Second ionization energy of {el}": "{el} 的第二電離能",

    // widget string (assets/js/widgets-r1-2.js)
    "First electron affinity of {el}": "{el} 的第一電子親合勢",

    // widget string (assets/js/widgets-r1-2.js)
    "Second electron affinity of {el}": "{el} 的第二電子親合勢",

    // widget string (assets/js/widgets-r1-2.js)
    "Compound": "化合物",

    // widget string (assets/js/widgets-r1-2.js)
    "Mode": "模式",

    // widget string (assets/js/widgets-r1-2.js)
    "Build it step by step": "逐步建立",

    // widget string (assets/js/widgets-r1-2.js)
    "Find the unknown": "求未知數",

    // widget string (assets/js/widgets-r1-2.js)
    "Unknown": "未知數",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy": "晶格焓",

    // widget string (assets/js/widgets-r1-2.js)
    "Back": "上一步",

    // widget string (assets/js/widgets-r1-2.js)
    "Next step": "下一步",

    // widget string (assets/js/widgets-r1-2.js)
    "Show all": "全部顯示",

    // widget string (assets/js/widgets-r1-2.js)
    "Show working": "顯示演算",

    // widget string (assets/js/widgets-r1-2.js)
    "Your value / kJ mol<sup>−1</sup> (with its sign)": "你的數值 / kJ mol<sup>−1</sup>（附正負號）",

    // widget string (assets/js/widgets-r1-2.js)
    "Born–Haber cycle drawn as energy levels. The elements are at zero. Numbered arrows go up for atomization and ionization, and down for a negative electron affinity. The lattice enthalpy arrow goes up from the solid compound to the gaseous ions, and the enthalpy of formation arrow goes down from the elements to the compound. Not to scale.": "以能級表示的玻恩–哈伯循環。元素在零。有編號的箭嘴向上代表原子化和電離，向下代表負的電子親合勢。晶格焓的箭嘴由固態化合物向上指向氣態離子，生成焓的箭嘴由元素向下指向化合物。並非按比例繪製。",

    // widget string (assets/js/widgets-r1-2.js)
    "Step": "步驟",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy change": "焓變",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle": "由這個循環得出的晶格焓",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation": "生成焓",

    // widget string (assets/js/widgets-r1-2.js)
    "given": "已知",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle (booklet value: {v})": "由這個循環得出的晶格焓（手冊值：{v}）",

    // widget string (assets/js/widgets-r1-2.js)
    "Steps in the cycle for {f}": "{f} 的循環中的各步驟",

    // widget string (assets/js/widgets-r1-2.js)
    "Elements in their standard states: the zero of the cycle.": "處於標準態的元素：循環的零點。",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle: solid to gaseous ions": "由這個循環得出的晶格焓：固體變成氣態離子",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation: elements to solid": "生成焓：元素變成固體",

    // widget string (assets/js/widgets-r1-2.js)
    "Find: {name}": "求：{name}",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data.": "手冊的數值：第一電離能、電子親合勢和 O=O 鍵焓。金屬的原子化焓、第二電離能和 ΔH<sub>f</sub> 是已知數據。",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data. The lattice enthalpy shown is the one this cycle gives; the booklet value ({v} kJ mol<sup>−1</sup>) differs slightly because the data come from different sources.": "手冊的數值：第一電離能、電子親合勢和 O=O 鍵焓。金屬的原子化焓、第二電離能和 ΔH<sub>f</sub> 是已知數據。顯示的晶格焓是這個循環得出的數值；手冊值（{v} kJ mol<sup>−1</sup>）略有不同，因為數據來自不同的來源。",

    // widget string (assets/js/widgets-r1-2.js)
    "Hess’s law: going round the cycle, the total enthalpy change is zero.": "赫斯定律：沿循環走一圈，總焓變為零。",

    // widget string (assets/js/widgets-r1-2.js)
    "sum of steps 1 to {n}": "第 1 至 {n} 步之和",

    // widget string (assets/js/widgets-r1-2.js)
    "sum of steps": "各步之和",

    // widget string (assets/js/widgets-r1-2.js)
    "Type a number, with a minus sign if it is negative.": "輸入一個數；如果是負數，要加上負號。",

    // widget string (assets/js/widgets-r1-2.js)
    "Correct: {v} kJ mol<sup>−1</sup>.": "正確：{v} kJ mol<sup>−1</sup>。",

    // widget string (assets/js/widgets-r1-2.js)
    "Right size, wrong sign. Look at the direction of that arrow in the cycle.": "大小正確，正負號錯誤。請看循環中那個箭嘴的方向。",

    // widget string (assets/js/widgets-r1-2.js)
    "That is the value for {n} mol. The question wants the value per mole of atoms or ions: divide by {n}.": "這是 {n} 摩爾的數值。題目要的是每摩爾原子或離子的數值：除以 {n}。",

    // widget string (assets/js/widgets-r1-2.js)
    "Not yet. Go round the cycle: every step up is +, every step down is −, and the total must equal ΔH<sub>f</sub>.": "仍未正確。沿循環走一圈：每一步向上為 +，每一步向下為 −，總和必須等於 ΔH<sub>f</sub>。",

    // widget string (assets/js/widgets-r1-2.js)
    "not to scale": "不按比例",

  }
});
