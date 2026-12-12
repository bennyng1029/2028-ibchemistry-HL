/* r1-4 — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r1-4', {
  strings: {

    // page title (browser tab)
    "1.4 Entropy and spontaneity | IB Chem Lab": "1.4 熵與自發性 | IB Chem Lab",

    // Entropy and spontaneity > page header > p
    "Reactivity 1.4 · Additional HL": "Reactivity 1.4 · HL 附加內容",

    // Entropy and spontaneity > page header > h1
    "Entropy and spontaneity": "熵與自發性",

    // Entropy and spontaneity > page header > span
    "What determines the direction of chemical change?": "化學變化的方向由甚麼決定？",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "你要做得到的事",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "本頁全部都是 HL 附加內容。不看筆記也做得到，就剔選該項。",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe entropy as a measure of the dispersal of matter and energy, and rank solids, liquids and gases.": "描述熵是物質和能量分散程度的量度，並把固體、液體和氣體按熵的高低排列。",

    // What you need to be able to do > checklist > Additional HL > span
    "Predict whether a physical or chemical change increases or decreases the entropy of a system.": "預測物理變化或化學變化會令系統的熵增加還是減少。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate ΔS<sup>⦵</sup> from standard entropy values, S<sup>⦵</sup>.": "由標準熵值 S<sup>⦵</sup> 計算 ΔS<sup>⦵</sup>。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup> to calculate any one of the terms, with consistent units.": "用 ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup> 計算其中任何一項，並使單位一致。",

    // What you need to be able to do > checklist > Additional HL > span
    "Interpret the sign of ΔG: a change is spontaneous when ΔG is negative.": "詮釋 ΔG 的正負號：ΔG 為負時，變化是自發的。",

    // What you need to be able to do > checklist > Additional HL > span
    "Determine the temperature at which a reaction becomes spontaneous, and say whether it is above or below that temperature.": "求出反應變成自發的溫度，並說明反應在高於還是低於該溫度時是自發的。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the signs of ΔH and ΔS to say when a reaction is spontaneous: always, never, at high T or at low T.": "用 ΔH 和 ΔS 的正負號判斷反應何時是自發的：任何溫度、任何溫度都不是、高溫時或低溫時。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use ΔG = ΔG<sup>⦵</sup> + RT ln Q to decide the direction of change of a mixture.": "用 ΔG = ΔG<sup>⦵</sup> + RT ln Q 判斷混合物的變化方向。",

    // What you need to be able to do > checklist > Additional HL > span
    "Convert between ΔG<sup>⦵</sup> and K with ΔG<sup>⦵</sup> = −RT ln K, and link the sign of ΔG<sup>⦵</sup> to the size of K.": "用 ΔG<sup>⦵</sup> = −RT ln K 在 ΔG<sup>⦵</sup> 和 K 之間換算，並把 ΔG<sup>⦵</sup> 的正負號和 K 的大小連繫起來。",

    // Before you start > data-toc attribute
    // Before you start > h2
    "Before you start": "開始前",

    // Before you start > p
    "This page builds on two SL and HL core pages. Check that you can do these things first.": "本頁建基於兩個 SL 和 HL 核心內容的頁面。先確定你做得到以下各項。",

    // Before you start > li
    "Say that an <strong>exothermic</strong> change has a negative ΔH and an <strong>endothermic</strong> change has a positive ΔH, and give ΔH in <span class=\"unit\">kJ mol-1</span> with its sign. If not, go back to <a href=\"r1-1.html\">1.1 Measuring enthalpy changes</a>.": "說明<strong>放熱</strong>變化的 ΔH 為負，<strong>吸熱</strong>變化的 ΔH 為正，並以 <span class=\"unit\">kJ mol-1</span> 寫出帶正負號的 ΔH。如果做不到，請回到 <a href=\"r1-1.html\">1.1 量度焓變</a>。",

    // Before you start > li
    "Calculate ΔH<sup>⦵</sup> from standard enthalpies of formation: products minus reactants, each multiplied by its coefficient, with ΔH<sub>f</sub><sup>⦵</sup> = 0 for an element in its standard state. If not, go back to <a href=\"r1-2.html\">1.2 Energy cycles in reactions</a> (the HL part).": "由標準生成焓計算 ΔH<sup>⦵</sup>：生成物減反應物，各項乘以各自的系數，而處於標準狀態的元素，其 ΔH<sub>f</sub><sup>⦵</sup> = 0。如果做不到，請回到 <a href=\"r1-2.html\">1.2 反應中的能量循環</a>（HL 部分）。",

    // Before you start > li
    "Convert a temperature from °C to K by adding 273 (Structure 1.1).": "把溫度由 °C 換算成 K，方法是加 273（Structure 1.1）。",

    // Before you start > li
    "Recognise states of matter from state symbols: (s), (l), (g) and (aq).": "由物態符號辨認物質的狀態：(s)、(l)、(g) 和 (aq)。",

    // Before you start > p
    "Enthalpy alone cannot tell you which way a change goes. Ice melts at room temperature, and that is endothermic. Ammonium nitrate dissolves in water and the beaker gets colder. This page adds the missing piece, <strong>entropy</strong>, and combines it with enthalpy in one quantity, <strong>Gibbs energy</strong>, that does predict the direction of change.": "單靠焓，並不能告訴你變化朝哪個方向進行。冰在室溫下熔化，而熔化是吸熱的。硝酸銨溶於水時，燒杯會變冷。本頁補上缺少的一環：<strong>熵</strong>，並把它和焓合併成一個量，即<strong>吉布斯自由能</strong>，由它預測變化的方向。",

    // Entropy: how spread out matter and energy are > data-toc attribute
    "What entropy is": "熵是甚麼",

    // Entropy: how spread out matter and energy are > h2
    "Entropy: how spread out matter and energy are": "熵：物質和能量分散的程度",

    // Entropy: how spread out matter and energy are > p
    "Open a bottle of perfume in a corner of a room. After a while you can smell it everywhere. The molecules spread out by themselves. They never gather back into the bottle on their own. Heat behaves the same way: a hot cup of tea passes energy to the cooler room until both are at the same temperature.": "在房間一角打開一瓶香水。過一會，你在房間各處都聞到香味。分子自己散開了，卻不會自己重新聚回瓶中。熱也是這樣：一杯熱茶把能量傳給較冷的房間，直至兩者溫度相同。",

    // Entropy: how spread out matter and energy are > p
    "<dfn data-def=\"A measure of the dispersal or distribution of matter and/or energy in a system. Symbol S, unit J K⁻¹ mol⁻¹.\">Entropy</dfn>, symbol <i>S</i>, is a measure of the dispersal or distribution of matter and/or energy in a system. The more ways the particles and their energy can be arranged, the higher the entropy. Left to themselves, matter and energy tend to spread out.": "<dfn data-def=\"系統中物質和／或能量分散或分佈程度的量度。符號 S，單位 J K⁻¹ mol⁻¹。\">熵 <span class=\"en-term\">(entropy)</span></dfn>，符號 <i>S</i>，是系統中物質和／或能量分散或分佈程度的量度。粒子及其能量可以有越多種排列方式，熵就越高。物質和能量如果不受干預，傾向於散開。",

    // Entropy: how spread out matter and energy are > data-def attribute
    "A measure of the dispersal or distribution of matter and/or energy in a system. Symbol S, unit J K⁻¹ mol⁻¹.": "系統中物質和／或能量分散或分佈程度的量度。符號 S，單位 J K⁻¹ mol⁻¹。",

    // Entropy: how spread out matter and energy are > h3
    "Solid, liquid, gas": "固體、液體、氣體",

    // Entropy: how spread out matter and energy are > p
    "In a solid, particles vibrate about fixed positions. In a liquid they move past each other but stay close together. In a gas they move fast and freely through the whole container. So, under the same conditions:": "固體中的粒子在固定位置附近振動。液體中的粒子會互相滑過，但仍然靠得很近。氣體中的粒子運動快速，可以在整個容器內自由移動。所以在相同條件下：",

    // Entropy: how spread out matter and energy are > equation > maths line
    "<i>S</i>(solid) &lt; <i>S</i>(liquid) &lt; <i>S</i>(gas)": "<i>S</i>(solid) &lt; <i>S</i>(liquid) &lt; <i>S</i>(gas)",

    // Entropy: how spread out matter and energy are > equation > dd
    "entropy <span class=\"unit\">J K-1 mol-1</span>": "熵 <span class=\"unit\">J K-1 mol-1</span>",

    // Entropy: how spread out matter and energy are > p
    "The jump from liquid to gas is much bigger than the jump from solid to liquid. For water at 298 K, the standard entropy of the liquid is 70.0 <span class=\"unit\">J K-1 mol-1</span> and of the gas 188.8 <span class=\"unit\">J K-1 mol-1</span>.": "由液體變成氣體，熵的升幅遠大於由固體變成液體。在 298 K 時，液態水的標準熵是 70.0 <span class=\"unit\">J K-1 mol-1</span>，氣態水則是 188.8 <span class=\"unit\">J K-1 mol-1</span>。",

    // Entropy: how spread out matter and energy are > aria-label attribute
    "Particle pictures of entropy. A solid has particles in a tight, regular lattice and the lowest entropy. A liquid has particles close together but irregular. A gas has particles far apart and moving freely, with the highest entropy. A dissolving crystal sends its ions out through the water, which increases entropy.": "熵的粒子圖像。固體的粒子排成緊密而規則的晶格，熵最低。液體的粒子靠得很近，但排列不規則。氣體的粒子相距很遠，自由運動，熵最高。晶體溶解時，離子散到水中，熵增加。",

    // Entropy: how spread out matter and energy are > figure label
    "solid": "固體",

    // Entropy: how spread out matter and energy are > figure label
    "liquid": "液體",

    // Entropy: how spread out matter and energy are > figure label
    "gas": "氣體",

    // Entropy: how spread out matter and energy are > figure label
    "dissolving a salt": "鹽的溶解",

    // Entropy: how spread out matter and energy are > figure label
    "crystal": "晶體",

    // Entropy: how spread out matter and energy are > figure label
    "ions spread through the water": "離子散佈在水中",

    // Entropy: how spread out matter and energy are > figcaption
    "Why S(solid) &lt; S(liquid) &lt; S(gas). The values under liquid and gas are the standard entropies of water, in J K<sup>−1</sup> mol<sup>−1</sup>. Below: a salt dissolving. Ions that were held in a lattice spread through the solution, so matter and energy are more dispersed.": "為何 S(固體) &lt; S(液體) &lt; S(氣體)。液體和氣體下方的數值是水的標準熵，單位是 J K<sup>−1</sup> mol<sup>−1</sup>。下圖：鹽的溶解。原本困在晶格中的離子散佈在溶液中，所以物質和能量更為分散。",

    // Entropy: how spread out matter and energy are > key idea > p
    "Gases dominate entropy changes. To predict the sign of ΔS for a reaction, count the moles of gas on each side first. More moles of gas on the product side means ΔS is positive.": "氣體主導熵的變化。要預測反應的 ΔS 的正負號，先數一數兩邊氣體的摩爾數。生成物一邊的氣體摩爾數較多，ΔS 就是正的。",

    // Entropy: how spread out matter and energy are > h3
    "Predicting the sign of ΔS": "預測 ΔS 的正負號",

    // Entropy: how spread out matter and energy are > p
    "ΔS is the entropy of the final state minus the entropy of the initial state. Work through these checks in order.": "ΔS 是終態的熵減去始態的熵。依次做以下檢查。",

    // Entropy: how spread out matter and energy are > li
    "<strong>Moles of gas.</strong> If the number of moles of gas increases, ΔS is positive. If it decreases, ΔS is negative. For <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>, 4 mol of gas become 2 mol, so ΔS is negative.": "<strong>氣體的摩爾數。</strong>氣體的摩爾數增加，ΔS 為正；減少，ΔS 為負。<span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span> 中，4 mol 氣體變成 2 mol，所以 ΔS 為負。",

    // Entropy: how spread out matter and energy are > li
    "<strong>Changes of state.</strong> Melting, boiling and sublimation increase entropy. Freezing, condensing and deposition decrease it.": "<strong>物態變化。</strong>熔化、沸騰和昇華會令熵增加。凝固、凝結和凝華會令熵減少。",

    // Entropy: how spread out matter and energy are > li
    "<strong>Dissolving and mixing.</strong> A solid dissolving in water usually increases entropy, because its particles spread through the solution. A precipitate forming does the opposite.": "<strong>溶解和混合。</strong>固體溶於水，熵通常增加，因為粒子散佈到溶液中。沉澱形成則相反。",

    // Entropy: how spread out matter and energy are > li
    "<strong>No change in moles of gas.</strong> If the moles of gas are equal on both sides, ΔS is small. You cannot predict its sign with confidence. You need data.": "<strong>氣體的摩爾數沒有改變。</strong>如果兩邊氣體的摩爾數相等，ΔS 很小，你無法有把握地預測它的正負號，需要數據。",

    // Entropy: how spread out matter and energy are > aria-label attribute
    "Decision tree for the sign of the entropy change. First count the moles of gas. If they change, more gas on the right means positive delta S and less gas means negative. If they do not change, check for a change of state or dissolving: melting, boiling and dissolving are positive, the reverse and precipitation are negative. Otherwise the change is small and the sign needs data.": "熵變正負號的決策樹。先數氣體的摩爾數。如果有改變：右邊氣體較多，ΔS 為正；氣體較少，ΔS 為負。如果沒有改變，就檢查有沒有物態變化或溶解：熔化、沸騰和溶解為正，相反的變化和沉澱為負。否則變化很小，正負號需要數據。",

    // Entropy: how spread out matter and energy are > figure label
    "Do the moles of gas": "氣體的摩爾數",

    // Entropy: how spread out matter and energy are > figure label
    "change?": "改變？",

    // Entropy: how spread out matter and energy are > figure label
    "yes": "是",

    // Entropy: how spread out matter and energy are > figure label
    "no": "否",

    // Entropy: how spread out matter and energy are > figure label
    "more gas on the right": "右邊氣體較多",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS positive (+)": "ΔS 為正 (+)",

    // Entropy: how spread out matter and energy are > figure label
    "less gas on the right": "右邊氣體較少",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS negative (−)": "ΔS 為負 (−)",

    // Entropy: how spread out matter and energy are > figure label
    "state change or": "有物態變化或",

    // Entropy: how spread out matter and energy are > figure label
    "dissolving?": "溶解嗎？",

    // Entropy: how spread out matter and energy are > figure label
    "s → l → g, dissolving:": "s → l → g、溶解：",

    // Entropy: how spread out matter and energy are > figure label
    "reverse, precipitation:": "相反變化、沉澱：",

    // Entropy: how spread out matter and energy are > figure label
    "no change at all:": "完全沒有變化：",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS small: use data": "ΔS 很小：用數據",

    // Entropy: how spread out matter and energy are > figcaption
    "Predicting the sign of ΔS. Always count the moles of gas first: it settles most questions. Only when the moles of gas are unchanged do the states and dissolving matter.": "預測 ΔS 的正負號。永遠先數氣體的摩爾數：多數題目靠它就能解決。只有氣體的摩爾數不變時，物態和溶解才需要考慮。",

    // Entropy: how spread out matter and energy are > widget > data-title attribute
    "Entropy-sign sorter": "熵的正負號分類器",

    // Entropy: how spread out matter and energy are > widget > figcaption
    "Predict the sign of ΔS for each change. After a correct answer the readout shows the moles of gas on each side. Count gas first, then look at the states.": "預測每個變化的 ΔS 的正負號。答對後，讀數會顯示兩邊氣體的摩爾數。先數氣體，再看物態。",

    // Entropy: how spread out matter and energy are > common mistake > p
    "Wrong idea: “entropy is just disorder”. That word earns no marks on its own. Use the guide’s idea: entropy measures how <strong>dispersed</strong> matter and energy are. In an answer, say what changes, for example “3 mol of gas become 2 mol of gas, so there are fewer ways to distribute the energy”.": "錯誤想法：「熵只是混亂」。單用「混亂」這個詞得不到分數。要用本指南的概念：熵量度物質和能量的<strong>分散</strong>程度。作答時要說明甚麼改變了，例如：「3 mol 氣體變成 2 mol 氣體，所以分配能量的方式變少了」。",

    // Entropy: how spread out matter and energy are > exam tip (shown in English + translation) > p
    "When asked to predict the sign of ΔS, a sign alone scores nothing. Give the reason: “ΔS is negative because the number of moles of gas decreases (from 4 to 2)”. Read the state symbols carefully: <span class=\"chem\">H2O(l)</span> and <span class=\"chem\">H2O(g)</span> change the count.": "題目要求預測 ΔS 的正負號時，只寫正負號是得不到分數的。要給出理由：「ΔS 為負，因為氣體的摩爾數減少（由 4 減至 2）」。仔細閱讀物態符號：<span class=\"chem\">H2O(l)</span> 和 <span class=\"chem\">H2O(g)</span> 會改變氣體的摩爾數。",

    // Entropy: how spread out matter and energy are > not needed for IB > p
    "You do not need the statistical formula <i>S</i> = <i>k</i> ln <i>W</i>, counting microstates, the Boltzmann constant or the laws of thermodynamics as named content. Entropy on this course is the idea of dispersal plus standard entropy values from the data booklet.": "你不需要統計公式 <i>S</i> = <i>k</i> ln <i>W</i>、微觀狀態的計數、玻爾茲曼常數，也不需要把熱力學定律當作指名內容來學。本課程中的熵，是分散的概念，再加上數據手冊給的標準熵值。",

    // Entropy: how spread out matter and energy are > data-title attribute
    "Predicting ΔS: quick check": "預測 ΔS：快速小測",

    // Calculating ΔS⦵ from standard entropies > data-toc attribute
    "Calculating ΔS⦵": "計算 ΔS⦵",

    // Calculating ΔS⦵ from standard entropies > h2
    "Calculating ΔS<sup>⦵</sup> from standard entropies": "由標準熵計算 ΔS<sup>⦵</sup>",

    // Calculating ΔS⦵ from standard entropies > p
    "Every substance has a <dfn data-def=\"The entropy of one mole of a substance in its standard state at a stated temperature (usually 298 K) and 100 kPa. Unit J K⁻¹ mol⁻¹.\">standard entropy</dfn>, <i>S</i><sup>⦵</sup>, the entropy of one mole of it in its standard state. Values are positive for every substance at 298 K, including elements. The change for a reaction is worked out just like ΔH from enthalpies of formation: products minus reactants.": "每種物質都有<dfn data-def=\"一摩爾物質在標準狀態、指定溫度（通常是 298 K）和 100 kPa 下的熵。單位 J K⁻¹ mol⁻¹。\">標準熵 <span class=\"en-term\">(standard entropy)</span></dfn> <i>S</i><sup>⦵</sup>，即一摩爾該物質在標準狀態下的熵。在 298 K 時，所有物質（包括元素）的標準熵都是正值。反應的熵變，求法和由生成焓求 ΔH 一樣：生成物減反應物。",

    // Calculating ΔS⦵ from standard entropies > data-def attribute
    "The entropy of one mole of a substance in its standard state at a stated temperature (usually 298 K) and 100 kPa. Unit J K⁻¹ mol⁻¹.": "一摩爾物質在標準狀態、指定溫度（通常是 298 K）和 100 kPa 下的熵。單位 J K⁻¹ mol⁻¹。",

    // Calculating ΔS⦵ from standard entropies > equation > maths line
    "Δ<i>S</i><sup>⦵</sup> = Σ<i>S</i><sup>⦵</sup>(products) − Σ<i>S</i><sup>⦵</sup>(reactants)": "Δ<i>S</i><sup>⦵</sup> = Σ<i>S</i><sup>⦵</sup>(products) − Σ<i>S</i><sup>⦵</sup>(reactants)",

    // Calculating ΔS⦵ from standard entropies > equation > dd
    "standard entropy change of reaction <span class=\"unit\">J K-1 mol-1</span>": "反應的標準熵變 <span class=\"unit\">J K-1 mol-1</span>",

    // Calculating ΔS⦵ from standard entropies > equation > dd
    "standard entropy of each substance, multiplied by its coefficient <span class=\"unit\">J K-1 mol-1</span>": "各物質的標準熵，乘以它的系數 <span class=\"unit\">J K-1 mol-1</span>",

    // Calculating ΔS⦵ from standard entropies > common mistake > p
    "Wrong idea: “elements have zero entropy, like their zero ΔH<sub>f</sub><sup>⦵</sup>”. They do not. <span class=\"chem\">H2(g)</span> has <i>S</i><sup>⦵</sup> = 130.7 <span class=\"unit\">J K-1 mol-1</span>. ΔH<sub>f</sub><sup>⦵</sup> is a <em>change</em> measured from the elements, so it is zero for them. <i>S</i><sup>⦵</sup> is an absolute value of the substance itself.": "錯誤想法：「元素的熵是零，就像它們的 ΔH<sub>f</sub><sup>⦵</sup> 是零一樣」。事實並非如此。<span class=\"chem\">H2(g)</span> 的 <i>S</i><sup>⦵</sup> = 130.7 <span class=\"unit\">J K-1 mol-1</span>。ΔH<sub>f</sub><sup>⦵</sup> 是由元素量度起的<em>變化</em>，所以元素的這個值為零。<i>S</i><sup>⦵</sup> 則是物質本身的絕對值。",

    // Calculating ΔS⦵ from standard entropies > data booklet note > p
    "Standard entropy values, <i>S</i><sup>⦵</sup>, are given in the data booklet with the other thermodynamic data for selected compounds. You do not need to memorize them. The equation for ΔS<sup>⦵</sup> above is not something to look up: learn it.": "標準熵值 <i>S</i><sup>⦵</sup> 連同部分化合物的其他熱力學數據，都列在數據手冊內。你不需要背誦。上面計算 ΔS<sup>⦵</sup> 的公式不會在手冊中找到，要自己學會。",

    // Calculating ΔS⦵ from standard entropies > table > caption
    "Data used on this page (given values, 298 K, 100 kPa)": "本頁使用的數據（給定數值，298 K，100 kPa）",

    // Calculating ΔS⦵ from standard entropies > table > th
    "Substance": "物質",

    // Calculating ΔS⦵ from standard entropies > table > th
    "ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>": "ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup>": "S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">CaCO3(s)</span>": "<span class=\"chem\">CaCO3(s)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">CaO(s)</span>": "<span class=\"chem\">CaO(s)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">CO2(g)</span>": "<span class=\"chem\">CO2(g)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">NH3(g)</span>": "<span class=\"chem\">NH3(g)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">SO2(g)</span>": "<span class=\"chem\">SO2(g)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">SO3(g)</span>": "<span class=\"chem\">SO3(g)</span>",

    // Calculating ΔS⦵ from standard entropies > p
    "These are literature values chosen to be close to the data booklet. In an exam, always use the values printed in your booklet or in the question.": "這些是文獻數值，選取的是與數據手冊相近的數值。考試時，一律使用你的手冊或題目所給的數值。",

    // Calculating ΔS⦵ from standard entropies > worked example > h3
    "ΔS<sup>⦵</sup> for the synthesis of ammonia": "合成氨的 ΔS<sup>⦵</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "Calculate the standard entropy change for <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>. Use the data in the table.": "計算 <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span> 的標準熵變。使用表中的數據。",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Predict the sign first": "先預測正負號",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "A quick prediction catches a reversed subtraction later.": "先作快速預測，日後就能發現減法顛倒了。",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "moles of gas: 4 → 2, so Δ<i>S</i><sup>⦵</sup> should be negative": "氣體的摩爾數：4 → 2，所以 Δ<i>S</i><sup>⦵</sup> 應為負",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Products: multiply by coefficients": "生成物：乘以系數",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "<i>S</i><sup>⦵</sup> is per mole, and there are 2 mol of ammonia.": "<i>S</i><sup>⦵</sup> 是每摩爾的數值，而氨有 2 mol。",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "Σ<i>S</i><sup>⦵</sup>(products) = 2(192.8) = 385.6 J K<sup>−1</sup> mol<sup>−1</sup>": "Σ<i>S</i><sup>⦵</sup>(products) = 2(192.8) = 385.6 J K<sup>−1</sup> mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Reactants: include the elements": "反應物：包括元素",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "Elements have non-zero standard entropies, so both gases count.": "元素的標準熵不是零，所以兩種氣體都要計算。",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "Σ<i>S</i><sup>⦵</sup>(reactants) = 191.6 + 3(130.7) = 583.7 J K<sup>−1</sup> mol<sup>−1</sup>": "Σ<i>S</i><sup>⦵</sup>(reactants) = 191.6 + 3(130.7) = 583.7 J K<sup>−1</sup> mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Products minus reactants": "生成物減反應物",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "The data have one decimal place, so the answer does too.": "數據有一位小數，所以答案也取一位小數。",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>. Negative, as predicted from the moles of gas.": "ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>。為負，和由氣體摩爾數作出的預測一致。",

    // Calculating ΔS⦵ from standard entropies > aria-label attribute
    "Stacked bar diagram for the synthesis of ammonia. The reactants N2 plus three H2 have a total standard entropy of 583.7. The product, two NH3, has 385.6. The difference is minus 198.1 joules per kelvin per mole.": "合成氨的堆疊條形圖。反應物 N2 加三個 H2 的標準熵總和是 583.7。生成物兩個 NH3 是 385.6。兩者之差是每開爾文每摩爾減 198.1 焦耳。",

    // Calculating ΔS⦵ from standard entropies > figure label
    "reactants: 4 mol of gas": "反應物：4 mol 氣體",

    // Calculating ΔS⦵ from standard entropies > figure label
    "products: 2 mol of gas": "生成物：2 mol 氣體",

    // Calculating ΔS⦵ from standard entropies > figure label
    "Fewer moles of gas, so the entropy falls.": "氣體的摩爾數減少，所以熵下降。",

    // Calculating ΔS⦵ from standard entropies > figcaption
    "The worked example drawn to scale. Each block is a coefficient times S<sup>⦵</sup>, in J K<sup>−1</sup> mol<sup>−1</sup>. The products are shorter than the reactants, so ΔS<sup>⦵</sup> is negative. Note that the elements N<sub>2</sub> and H<sub>2</sub> have large, non-zero blocks.": "按比例繪畫的例題。每一格是系數乘以 S<sup>⦵</sup>，單位是 J K<sup>−1</sup> mol<sup>−1</sup>。生成物比反應物短，所以 ΔS<sup>⦵</sup> 為負。留意元素 N<sub>2</sub> 和 H<sub>2</sub> 的格子很大，並不是零。",

    // Calculating ΔS⦵ from standard entropies > try it > p
    "Calculate ΔS<sup>⦵</sup> for the decomposition of calcium carbonate, <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>. Use the data in the table. Include the sign.": "計算碳酸鈣分解 <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span> 的 ΔS<sup>⦵</sup>。使用表中的數據。要寫出正負號。",

    // Calculating ΔS⦵ from standard entropies > try it > li
    "Predict first: a gas is made from a solid. What sign do you expect?": "先預測：固體生成氣體。你預期正負號是甚麼？",

    // Calculating ΔS⦵ from standard entropies > try it > li
    "Δ<i>S</i><sup>⦵</sup> = [<i>S</i><sup>⦵</sup>(CaO) + <i>S</i><sup>⦵</sup>(CO<sub>2</sub>)] − <i>S</i><sup>⦵</sup>(CaCO<sub>3</sub>) = (38.1 + 213.8) − 92.9.": "Δ<i>S</i><sup>⦵</sup> = [<i>S</i><sup>⦵</sup>(CaO) + <i>S</i><sup>⦵</sup>(CO<sub>2</sub>)] − <i>S</i><sup>⦵</sup>(CaCO<sub>3</sub>) = (38.1 + 213.8) − 92.9.",

    // Calculating ΔS⦵ from standard entropies > try it > p
    "Positive, because 1 mol of gas is produced from a solid.": "為正，因為由固體生成 1 mol 氣體。",

    // Calculating ΔS⦵ from standard entropies > data-title attribute
    "Calculating ΔS⦵: quick check": "計算 ΔS⦵：快速小測",

    // Gibbs energy: combining ΔH and ΔS > data-toc attribute
    "Gibbs energy": "吉布斯自由能",

    // Gibbs energy: combining ΔH and ΔS > h2
    "Gibbs energy: combining ΔH and ΔS": "吉布斯自由能：結合 ΔH 和 ΔS",

    // Gibbs energy: combining ΔH and ΔS > p
    "Two things favour a change. An exothermic change (ΔH negative) releases energy, which spreads into the surroundings. An increase in the entropy of the system (ΔS positive) spreads out matter and energy inside the system. Sometimes the two agree. Sometimes they pull in opposite directions, and then temperature decides which one wins.": "有兩個因素有利於變化發生。放熱變化（ΔH 為負）釋出能量，能量散到周圍。系統的熵增加（ΔS 為正），則令系統內的物質和能量更為分散。有時兩者一致；有時兩者方向相反，這時由溫度決定哪一個佔上風。",

    // Gibbs energy: combining ΔH and ΔS > p
    "The <dfn data-def=\"ΔG relates the energy that can be obtained from a chemical reaction to the change in enthalpy, ΔH, the change in entropy, ΔS, and the absolute temperature, T: ΔG = ΔH − TΔS.\">change in Gibbs energy</dfn>, ΔG, combines them. It relates the energy that can be obtained from a chemical reaction to the change in enthalpy, the change in entropy and the absolute temperature.": "<dfn data-def=\"ΔG 把化學反應可獲得的能量，與焓變 ΔH、熵變 ΔS 和絕對溫度 T 連繫起來：ΔG = ΔH − TΔS。\">吉布斯自由能變 <span class=\"en-term\">(change in Gibbs energy)</span></dfn> ΔG 把兩者結合起來。它把化學反應可獲得的能量，與焓變、熵變和絕對溫度連繫起來。",

    // Gibbs energy: combining ΔH and ΔS > data-def attribute
    "ΔG relates the energy that can be obtained from a chemical reaction to the change in enthalpy, ΔH, the change in entropy, ΔS, and the absolute temperature, T: ΔG = ΔH − TΔS.": "ΔG 把化學反應可獲得的能量，與焓變 ΔH、熵變 ΔS 和絕對溫度 T 連繫起來：ΔG = ΔH − TΔS。",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard Gibbs energy change <span class=\"unit\">kJ mol-1</span>": "標準吉布斯自由能變 <span class=\"unit\">kJ mol-1</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard enthalpy change <span class=\"unit\">kJ mol-1</span>": "標準焓變 <span class=\"unit\">kJ mol-1</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "absolute temperature <span class=\"unit\">K</span>": "絕對溫度 <span class=\"unit\">K</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard entropy change <span class=\"unit\">J K-1 mol-1</span>, divided by 1000 to give <span class=\"unit\">kJ K-1 mol-1</span>": "標準熵變 <span class=\"unit\">J K-1 mol-1</span>，除以 1000 化為 <span class=\"unit\">kJ K-1 mol-1</span>",

    // Gibbs energy: combining ΔH and ΔS > key idea > p
    "ΔH is in kJ, but ΔS is in J. Before you multiply by <i>T</i>, divide ΔS by 1000. The term <i>T</i>ΔS then has the same unit as ΔH, <span class=\"unit\">kJ mol-1</span>.": "ΔH 的單位是 kJ，但 ΔS 的單位是 J。乘以 <i>T</i> 之前，先把 ΔS 除以 1000。這樣 <i>T</i>ΔS 的單位便和 ΔH 一樣，都是 <span class=\"unit\">kJ mol-1</span>。",

    // Gibbs energy: combining ΔH and ΔS > data booklet note > p
    "The equation Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> is given in the data booklet. You must know how to use it, and that <i>T</i> is in kelvin. “Standard” on this page means 298 K unless a question gives another temperature.": "公式 Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> 已列在數據手冊內。你必須懂得使用它，並知道 <i>T</i> 的單位是開爾文。除非題目給出另一溫度，否則本頁的「標準」指 298 K。",

    // Gibbs energy: combining ΔH and ΔS > worked example > h3
    "ΔG<sup>⦵</sup> for decomposing limestone at 298 K": "石灰石分解在 298 K 時的 ΔG<sup>⦵</sup>",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Calculate ΔG<sup>⦵</sup> at 298 K for <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>, using the data in the table. State whether the reaction is spontaneous at 298 K.": "利用表中的數據，計算 <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span> 在 298 K 時的 ΔG<sup>⦵</sup>。說明反應在 298 K 時是否自發。",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Find ΔH⦵ from enthalpies of formation": "由生成焓求 ΔH⦵",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Products minus reactants, as in Reactivity 1.2.": "生成物減反應物，方法和 Reactivity 1.2 一樣。",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Find ΔS⦵ and convert to kJ": "求 ΔS⦵ 並換算成 kJ",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "You found ΔS<sup>⦵</sup> in the last “Try it”. Divide by 1000 to match the kJ of ΔH.": "你在上一個「試一試」中已求得 ΔS<sup>⦵</sup>。除以 1000，使單位與 ΔH 的 kJ 配合。",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Substitute": "代入數值",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Keep the brackets so the signs stay right.": "保留括號，正負號才不會出錯。",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Interpret the sign": "詮釋正負號",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "A change is spontaneous only if ΔG is negative.": "只有 ΔG 為負，變化才是自發的。",

    // Gibbs energy: combining ΔH and ΔS > worked example > maths line
    "Δ<i>G</i><sup>⦵</sup> = <b>+131 kJ mol<sup>−1</sup></b>: positive, so not spontaneous at 298 K": "Δ<i>G</i><sup>⦵</sup> = <b>+131 kJ mol<sup>−1</sup></b>: positive, so not spontaneous at 298 K",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "ΔG<sup>⦵</sup> = +131 kJ mol<sup>−1</sup> at 298 K. Limestone does not decompose at room temperature.": "ΔG<sup>⦵</sup> = +131 kJ mol<sup>−1</sup>（298 K）。石灰石在室溫下不會分解。",

    // Gibbs energy: combining ΔH and ΔS > common mistake > p
    "The commonest error on this topic: 178.5 − (298 × 159.0) = −47 200. Mixing kJ and J gives a huge number with the wrong sign. If your ΔG is tens of thousands, check the units. Writing ΔH in J (178 500 J mol<sup>−1</sup>) also works, but then ΔG comes out in J mol<sup>−1</sup>.": "這個課題最常見的錯誤：178.5 − (298 × 159.0) = −47 200。把 kJ 和 J 混在一起，會得出一個很大、而且正負號錯誤的數字。如果你求得的 ΔG 有幾萬那麼大，就要檢查單位。把 ΔH 寫成 J（178 500 J mol<sup>−1</sup>）也可以，但這樣 ΔG 的單位就是 J mol<sup>−1</sup>。",

    // Gibbs energy: combining ΔH and ΔS > aria-label attribute
    "Bar charts of delta H, minus T delta S and delta G for four changes. Calcium carbonate decomposition at 298 K: plus 178.5, minus 47.4, plus 131.1. Ammonia synthesis at 298 K: minus 91.8, plus 59.0, minus 32.8. Boiling water at 298 K: plus 44.0, minus 35.4, plus 8.6. Boiling water at 373 K: plus 44.0, minus 44.3, minus 0.3.": "ΔH、−TΔS 和 ΔG 對四種變化的條形圖。碳酸鈣分解（298 K）：+178.5、−47.4、+131.1。合成氨（298 K）：−91.8、+59.0、−32.8。水沸騰（298 K）：+44.0、−35.4、+8.6。水沸騰（373 K）：+44.0、−44.3、−0.3。",

    // Gibbs energy: combining ΔH and ΔS > figure label
    "kJ mol⁻¹ (left of 0: negative, right: positive)": "kJ mol⁻¹（0 的左邊為負，右邊為正）",

    // Gibbs energy: combining ΔH and ΔS > figcaption
    "ΔG<sup>⦵</sup> is the sum of the first two bars (ΔH<sup>⦵</sup> and −TΔS<sup>⦵</sup>). The entropy term grows with temperature: for water, ΔG<sup>⦵</sup> is +8.6 kJ mol<sup>−1</sup> at 298 K, so it does not boil, but it is almost zero at 373 K (100 °C), where liquid and vapour are in balance. Data: the values on this page.": "ΔG<sup>⦵</sup> 是前兩條條形（ΔH<sup>⦵</sup> 和 −TΔS<sup>⦵</sup>）的總和。熵的一項隨溫度增大：以水為例，298 K 時 ΔG<sup>⦵</sup> 是 +8.6 kJ mol<sup>−1</sup>，所以水不會沸騰；而 373 K（100 °C）時它幾乎是零，液體和蒸氣在此達至平衡。數據：本頁的數值。",

    // Gibbs energy: combining ΔH and ΔS > try it > p
    "For <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>. Calculate ΔG<sup>⦵</sup> at 298 K.": "<span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span> 的 ΔH<sup>⦵</sup> = −91.8 kJ mol<sup>−1</sup>，ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>。計算 298 K 時的 ΔG<sup>⦵</sup>。",

    // Gibbs energy: combining ΔH and ΔS > try it > li
    "Convert ΔS<sup>⦵</sup> to kJ first: −198.1 ÷ 1000 = −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.": "先把 ΔS<sup>⦵</sup> 換算成 kJ：−198.1 ÷ 1000 = −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>。",

    // Gibbs energy: combining ΔH and ΔS > try it > li
    "Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)). Subtracting a negative number adds.": "Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))。減去一個負數，等於加上它。",

    // Gibbs energy: combining ΔH and ΔS > try it > p
    "Negative, so the synthesis of ammonia is spontaneous at 298 K. The −TΔS term (+59.0) works against the reaction, but ΔH wins at this temperature.": "為負，所以合成氨在 298 K 時是自發的。−TΔS 一項（+59.0）不利於反應，但在這個溫度下 ΔH 佔上風。",

    // Gibbs energy: combining ΔH and ΔS > not needed for IB > p
    "You do not need to calculate ΔG<sup>⦵</sup> from tables of Gibbs energies of formation. The outcome is to use Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>. You also do not need any “ΔG of the universe” or entropy of the surroundings derivation.": "你不需要用吉布斯自由能生成表去計算 ΔG<sup>⦵</sup>。要求掌握的是使用 Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>。你也不需要任何「宇宙的 ΔG」或環境熵的推導。",

    // Gibbs energy: combining ΔH and ΔS > data-title attribute
    "Gibbs energy: quick check": "吉布斯自由能：快速小測",

    // Spontaneity and the effect of temperature > data-toc attribute
    "Spontaneity and temperature": "自發性與溫度",

    // Spontaneity and the effect of temperature > h2
    "Spontaneity and the effect of temperature": "自發性與溫度的影響",

    // Spontaneity and the effect of temperature > p
    "At constant pressure, a change is <dfn data-def=\"At constant pressure, a change is spontaneous if the change in Gibbs energy, ΔG, is negative.\">spontaneous</dfn> if ΔG is negative. If ΔG is positive, the change does not happen by itself, but the reverse change is spontaneous.": "在恆壓下，如果 ΔG 為負，變化就是<dfn data-def=\"在恆壓下，如果吉布斯自由能變 ΔG 為負，變化就是自發的。\">自發的 <span class=\"en-term\">(spontaneous)</span></dfn>。如果 ΔG 為正，變化不會自行發生，但逆向變化是自發的。",

    // Spontaneity and the effect of temperature > data-def attribute
    "At constant pressure, a change is spontaneous if the change in Gibbs energy, ΔG, is negative.": "在恆壓下，如果吉布斯自由能變 ΔG 為負，變化就是自發的。",

    // Spontaneity and the effect of temperature > p
    "“Spontaneous” says nothing about speed. Methane and oxygen have a very negative ΔG<sup>⦵</sup>, yet a gas cooker does not light until you supply a spark. The reaction has a high activation energy (Reactivity 2.2), so at room temperature it is extremely slow.": "「自發」並沒有說明速率。甲烷和氧的 ΔG<sup>⦵</sup> 是很大的負值，但燃氣爐要有火花才會點着。這個反應的活化能很高（Reactivity 2.2），所以在室溫下極其緩慢。",

    // Spontaneity and the effect of temperature > common mistake > p
    "Wrong idea: “spontaneous means fast” or “exothermic means spontaneous”. ΔG decides whether a change can happen by itself. Activation energy decides how fast. And an endothermic change can be spontaneous if its entropy increase is large enough.": "錯誤想法：「自發就是快」，或「放熱就是自發」。ΔG 決定變化能否自行發生，活化能決定變化有多快。而且只要熵增加得夠大，吸熱變化也可以是自發的。",

    // Spontaneity and the effect of temperature > h3
    "The four sign combinations": "四種正負號組合",

    // Spontaneity and the effect of temperature > p
    "In Δ<i>G</i> = Δ<i>H</i> − <i>T</i>Δ<i>S</i>, temperature multiplies only the entropy term. So the higher the temperature, the more ΔS matters.": "在 Δ<i>G</i> = Δ<i>H</i> − <i>T</i>Δ<i>S</i> 中，溫度只乘以熵的一項。所以溫度越高，ΔS 越重要。",

    // Spontaneity and the effect of temperature > table > caption
    "When is a reaction spontaneous?": "反應何時是自發的？",

    // Spontaneity and the effect of temperature > table > th
    "Sign of −TΔS": "−TΔS 的正負號",

    // Spontaneity and the effect of temperature > table > th
    "ΔG negative (spontaneous)…": "ΔG 為負（自發）……",

    // Spontaneity and the effect of temperature > table > th
    // Spontaneity and the effect of temperature > table > td
    // Gibbs energy and equilibrium > table > th
    // Gibbs energy and equilibrium > table > td
    "negative": "為負",

    // Spontaneity and the effect of temperature > table > td
    // Spontaneity and the effect of temperature > table > th
    // Gibbs energy and equilibrium > table > td
    // Gibbs energy and equilibrium > table > th
    "positive": "為正",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>all</strong> temperatures": "在<strong>所有</strong>溫度下",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>no</strong> temperature": "在<strong>任何</strong>溫度下都不是",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>low</strong> temperatures, below <i>T</i> = ΔH ÷ ΔS": "在<strong>低</strong>溫下，即低於 <i>T</i> = ΔH ÷ ΔS",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>high</strong> temperatures, above <i>T</i> = ΔH ÷ ΔS": "在<strong>高</strong>溫下，即高於 <i>T</i> = ΔH ÷ ΔS",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Four quadrant diagram. Horizontal axis: sign of delta H, negative on the left. Vertical axis: sign of delta S, positive at the top. Top left, delta H negative and delta S positive: spontaneous at all temperatures. Top right, both positive: spontaneous at high temperature. Bottom left, both negative: spontaneous at low temperature. Bottom right, delta H positive and delta S negative: never spontaneous.": "四象限圖。橫軸：ΔH 的正負號，左邊為負。縱軸：ΔS 的正負號，上方為正。左上：ΔH 為負、ΔS 為正，在所有溫度下都是自發的。右上：兩者皆為正，在高溫下是自發的。左下：兩者皆為負，在低溫下是自發的。右下：ΔH 為正、ΔS 為負，永遠不是自發的。",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous at": "自發於",

    // Spontaneity and the effect of temperature > figure label
    "all temperatures": "所有溫度",

    // Spontaneity and the effect of temperature > figure label
    "high T (above ΔH ÷ ΔS)": "高溫（高於 ΔH ÷ ΔS）",

    // Spontaneity and the effect of temperature > figure label
    "low T (below ΔH ÷ ΔS)": "低溫（低於 ΔH ÷ ΔS）",

    // Spontaneity and the effect of temperature > figure label
    "not spontaneous": "非自發",

    // Spontaneity and the effect of temperature > figure label
    "at any temperature": "任何溫度下",

    // Spontaneity and the effect of temperature > figure label
    "ΔH negative": "ΔH 為負",

    // Spontaneity and the effect of temperature > figure label
    "ΔH positive": "ΔH 為正",

    // Spontaneity and the effect of temperature > figure label
    "exothermic": "放熱",

    // Spontaneity and the effect of temperature > figure label
    "endothermic": "吸熱",

    // Spontaneity and the effect of temperature > figcaption
    "The four sign cases of ΔG = ΔH − TΔS. Top row: ΔS positive (entropy increases). Bottom row: ΔS negative. In the two shaded boxes on the diagonal, temperature decides. The cross-over temperature is T = ΔH ÷ ΔS, with ΔH and ΔS in matching units.": "ΔG = ΔH − TΔS 的四種正負號情況。上列：ΔS 為正（熵增加）。下列：ΔS 為負。在對角線上兩個有陰影的格子中，由溫度決定。轉折溫度是 T = ΔH ÷ ΔS，其中 ΔH 和 ΔS 的單位要配合。",

    // Spontaneity and the effect of temperature > widget > data-title attribute
    "ΔG against temperature": "ΔG 對溫度",

    // Spontaneity and the effect of temperature > widget > figcaption
    "Choose a reaction or one of the four sign cases, then move the sliders. The line meets the axis at ΔH when T = 0, and its slope is −ΔS. Where it crosses ΔG = 0, the reaction changes from spontaneous to non-spontaneous. The calculation assumes ΔH and ΔS do not change with temperature.": "選擇一個反應或四種正負號情況之一，然後移動滑桿。T = 0 時，直線與縱軸相交於 ΔH，斜率是 −ΔS。直線與 ΔG = 0 相交之處，反應由自發轉為非自發。計算假設 ΔH 和 ΔS 不隨溫度改變。",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH −, ΔS +: always spontaneous. The line starts at delta H -100 at 0 K with gradient minus delta S.": "ΔG 對溫度的圖，ΔH −、ΔS +：永遠是自發的。直線在 0 K 時由 ΔH −100 開始，斜率為 −ΔS。",

    // Spontaneity and the effect of temperature > figure label
    "always spontaneous": "永遠自發",

    // Spontaneity and the effect of temperature > figure label
    "temperature": "溫度",

    // Spontaneity and the effect of temperature > figure label
    // widget string (assets/js/widgets-r1-4.js)
    "ΔG / kJ mol⁻¹": "ΔG / kJ mol⁻¹",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH +, ΔS −: never spontaneous. The line starts at delta H 100 at 0 K with gradient minus delta S.": "ΔG 對溫度的圖，ΔH +、ΔS −：永遠不是自發的。直線在 0 K 時由 ΔH 100 開始，斜率為 −ΔS。",

    // Spontaneity and the effect of temperature > figure label
    "never spontaneous": "永不自發",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH −, ΔS −: spontaneous below Tc. The line starts at delta H -100 at 0 K with gradient minus delta S.": "ΔG 對溫度的圖，ΔH −、ΔS −：低於 Tc 時是自發的。直線在 0 K 時由 ΔH −100 開始，斜率為 −ΔS。",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous below Tc": "低於 Tc 自發",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH +, ΔS +: spontaneous above Tc. The line starts at delta H 100 at 0 K with gradient minus delta S.": "ΔG 對溫度的圖，ΔH +、ΔS +：高於 Tc 時是自發的。直線在 0 K 時由 ΔH 100 開始，斜率為 −ΔS。",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous above Tc": "高於 Tc 自發",

    // Spontaneity and the effect of temperature > figcaption
    "The four straight-line graphs of ΔG = ΔH − TΔS (ΔH = ±100 kJ mol<sup>−1</sup>, ΔS = ±100 or ±150 J K<sup>−1</sup> mol<sup>−1</sup>). The dot on the vertical axis is ΔH (T = 0); the gradient is −ΔS. Where the line is below the axis (shaded), ΔG is negative and the reaction is spontaneous. T<sub>c</sub> is the cross-over temperature ΔH ÷ ΔS.": "ΔG = ΔH − TΔS 的四條直線圖（ΔH = ±100 kJ mol<sup>−1</sup>，ΔS = ±100 或 ±150 J K<sup>−1</sup> mol<sup>−1</sup>）。縱軸上的點是 ΔH（T = 0）；斜率是 −ΔS。直線在軸的下方（有陰影）之處，ΔG 為負，反應是自發的。T<sub>c</sub> 是轉折溫度 ΔH ÷ ΔS。",

    // Spontaneity and the effect of temperature > h3
    "The temperature at which a reaction becomes spontaneous": "反應變成自發的溫度",

    // Spontaneity and the effect of temperature > p
    "For the two “it depends” cases, the change-over happens where ΔG = 0. Set Δ<i>H</i> − <i>T</i>Δ<i>S</i> = 0 and rearrange:": "對於兩種「視乎情況」的組合，轉變發生在 ΔG = 0 之處。令 Δ<i>H</i> − <i>T</i>Δ<i>S</i> = 0 並整理：",

    // Spontaneity and the effect of temperature > equation > dd
    "temperature at which ΔG = 0 <span class=\"unit\">K</span>": "ΔG = 0 時的溫度 <span class=\"unit\">K</span>",

    // Spontaneity and the effect of temperature > equation > dd
    "enthalpy change, in J mol<sup>−1</sup> (or kJ mol<sup>−1</sup> with ΔS in kJ)": "焓變，單位 J mol<sup>−1</sup>（如果 ΔS 用 kJ，就用 kJ mol<sup>−1</sup>）",

    // Spontaneity and the effect of temperature > equation > dd
    "entropy change <span class=\"unit\">J K-1 mol-1</span>": "熵變 <span class=\"unit\">J K-1 mol-1</span>",

    // Spontaneity and the effect of temperature > p
    "This rearrangement is not in the data booklet. It assumes that ΔH and ΔS stay the same as the temperature changes. That is only approximately true, so the answer is an estimate.": "這個整理後的公式不在數據手冊內。它假設 ΔH 和 ΔS 不隨溫度改變，但這只是近似成立，所以答案只是估計值。",

    // Spontaneity and the effect of temperature > worked example > h3
    "The minimum temperature to decompose limestone": "分解石灰石所需的最低溫度",

    // Spontaneity and the effect of temperature > worked example > p
    "For <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>, ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. Determine the temperature above which the reaction is spontaneous.": "<span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span> 的 ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>，ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>。求反應在甚麼溫度以上是自發的。",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Decide above or below": "決定是高於還是低於",

    // Spontaneity and the effect of temperature > worked example > p
    "Both ΔH and ΔS are positive, so −TΔS becomes more negative as T rises.": "ΔH 和 ΔS 都為正，所以 T 上升時，−TΔS 變得更負。",

    // Spontaneity and the effect of temperature > worked example > maths line
    "(+, +): spontaneous <b>above</b> the change-over temperature": "(+, +)：在轉折溫度<b>以上</b>是自發的",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Set ΔG = 0": "令 ΔG = 0",

    // Spontaneity and the effect of temperature > worked example > p
    "At the change-over, ΔH = TΔS.": "在轉折點，ΔH = TΔS。",

    // Spontaneity and the effect of temperature > worked example > maths line
    "0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>, so <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup>": "0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>，所以 <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup>",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Make the units match": "使單位配合",

    // Spontaneity and the effect of temperature > worked example > p
    "Convert ΔH to J, or ΔS to kJ. Either way the energy units cancel and leave K.": "把 ΔH 換算成 J，或把 ΔS 換算成 kJ。兩種做法都會令能量單位約去，剩下 K。",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Round and state the answer": "湊整並寫出答案",

    // Spontaneity and the effect of temperature > worked example > p
    "The data have 4 significant figures; 3 or 4 are fine here.": "數據有 4 位有效數字；這裏取 3 位或 4 位都可以。",

    // Spontaneity and the effect of temperature > worked example > maths line
    "spontaneous above <b>1123 K</b> (about 850 °C)": "在 <b>1123 K</b> 以上是自發的（約 850 °C）",

    // Spontaneity and the effect of temperature > worked example > p
    "Above about 1.12 × 10<sup>3</sup> K, assuming ΔH and ΔS do not change with temperature. This is why lime kilns run at around 900 °C or more.": "在約 1.12 × 10<sup>3</sup> K 以上是自發的，假設 ΔH 和 ΔS 不隨溫度改變。這就是石灰窰要在約 900 °C 或更高溫度下運作的原因。",

    // Spontaneity and the effect of temperature > exam tip (shown in English + translation) > p
    "Markschemes reward three things here: ΔH and ΔS in matching units, the value of <i>T</i>, and the right direction (“above” for +/+, “below” for −/−). If you are asked for an assumption, write “ΔH and ΔS do not change with temperature”. To show spontaneity, always quote the <strong>sign of ΔG</strong>: “ΔG is negative, so the reaction is spontaneous”.": "評分準則在這裏獎勵三項：ΔH 和 ΔS 單位配合、<i>T</i> 的數值，以及方向正確（+/+ 為「以上」，−/− 為「以下」）。如果題目問你一項假設，就寫「ΔH 和 ΔS 不隨溫度改變」。要證明自發性，一定要寫出 <strong>ΔG 的正負號</strong>：「ΔG 為負，所以反應是自發的」。",

    // Spontaneity and the effect of temperature > try it > data-label attribute
    "Temperature": "溫度",

    // Spontaneity and the effect of temperature > try it > p
    "For <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = −188.0 J K<sup>−1</sup> mol<sup>−1</sup>. Determine the temperature at which ΔG<sup>⦵</sup> = 0. Is the reaction spontaneous above or below it?": "<span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span> 的 ΔH<sup>⦵</sup> = −197.8 kJ mol<sup>−1</sup>，ΔS<sup>⦵</sup> = −188.0 J K<sup>−1</sup> mol<sup>−1</sup>。求 ΔG<sup>⦵</sup> = 0 時的溫度。反應在這個溫度以上還是以下是自發的？",

    // Spontaneity and the effect of temperature > try it > li
    "Both signs are negative. Which term gets bigger as T rises, and does it help or hinder?": "兩個正負號都是負。T 上升時，哪一項會變大？它是有利還是不利？",

    // Spontaneity and the effect of temperature > try it > li
    "<i>T</i> = 197 800 ÷ 188.0. The two minus signs cancel.": "<i>T</i> = 197 800 ÷ 188.0。兩個負號互相抵消。",

    // Spontaneity and the effect of temperature > try it > p
    "ΔH and ΔS are both negative, so the reaction is spontaneous <strong>below</strong> about 1052 K. Above it, the −TΔS term (positive) outweighs ΔH.": "ΔH 和 ΔS 都為負，所以反應在約 1052 K <strong>以下</strong>是自發的。高於這個溫度，−TΔS 一項（為正）大於 ΔH。",

    // Spontaneity and the effect of temperature > h3
    "Endothermic but spontaneous": "吸熱但自發",

    // Spontaneity and the effect of temperature > p
    "Ammonium nitrate dissolves in water at room temperature and the solution gets colder. ΔH is positive, so on enthalpy alone it should not happen. But dissolving spreads the ions through the water, so ΔS is large and positive. At 298 K, TΔS is bigger than ΔH, so ΔG is negative. The entropy term wins.": "硝酸銨在室溫下溶於水，溶液會變冷。ΔH 為正，單看焓的話，這個變化不應該發生。但溶解令離子散佈在水中，所以 ΔS 很大而且為正。在 298 K 時，TΔS 大於 ΔH，所以 ΔG 為負。熵的一項佔上風。",

    // Spontaneity and the effect of temperature > not needed for IB > p
    "You do not need to know how ΔH and ΔS themselves change with temperature (Kirchhoff’s law). In every calculation, treat them as constant and say so if asked for an assumption.": "你不需要知道 ΔH 和 ΔS 本身怎樣隨溫度改變（基爾霍夫定律）。在所有計算中，把它們當作常數，如果題目問你一項假設，就要說明這點。",

    // Spontaneity and the effect of temperature > data-title attribute
    "Spontaneity: quick check": "自發性：快速小測",

    // Gibbs energy and equilibrium > data-toc attribute
    "ΔG, Q and K": "ΔG、Q 和 K",

    // Gibbs energy and equilibrium > h2
    "Gibbs energy and equilibrium": "吉布斯自由能與平衡",

    // Gibbs energy and equilibrium > p
    "ΔG<sup>⦵</sup> is for the standard state: every substance at 100 kPa or 1 mol dm<sup>−3</sup>. A real mixture is rarely like that. Its Gibbs energy change, ΔG, depends on how much of each substance is present. The reaction quotient, <i>Q</i>, measures that (you meet <i>Q</i> and <i>K</i> properly in <a href=\"r2-3.html\">Reactivity 2.3</a>).": "ΔG<sup>⦵</sup> 是針對標準狀態的：每種物質都處於 100 kPa 或 1 mol dm<sup>−3</sup>。真實的混合物很少是這樣的，它的吉布斯自由能變 ΔG，取決於每種物質有多少。反應商 <i>Q</i> 就是量度這一點（你會在 <a href=\"r2-3.html\">Reactivity 2.3</a> 正式學習 <i>Q</i> 和 <i>K</i>）。",

    // Gibbs energy and equilibrium > equation > maths line
    "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i>": "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i>",

    // Gibbs energy and equilibrium > equation > dd
    "Gibbs energy change for the mixture as it is now <span class=\"unit\">J mol-1</span>": "混合物在目前組成下的吉布斯自由能變 <span class=\"unit\">J mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span>": "標準吉布斯自由能變 <span class=\"unit\">J mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "氣體常數，8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "temperature <span class=\"unit\">K</span>": "溫度 <span class=\"unit\">K</span>",

    // Gibbs energy and equilibrium > equation > dd
    "reaction quotient (no unit)": "反應商（沒有單位）",

    // Gibbs energy and equilibrium > h3
    "As a reaction runs, ΔG heads to zero": "反應進行時，ΔG 趨向零",

    // Gibbs energy and equilibrium > p
    "Start with only reactants. <i>Q</i> is tiny, ln <i>Q</i> is large and negative, so ΔG is negative and the forward reaction goes. As products form, <i>Q</i> rises and ΔG becomes less negative. When ΔG reaches zero there is no further net change: the system is at <strong>equilibrium</strong>, and <i>Q</i> = <i>K</i>. Put ΔG = 0 and <i>Q</i> = <i>K</i> into the equation:": "一開始只有反應物。<i>Q</i> 很小，ln <i>Q</i> 是很大的負值，所以 ΔG 為負，正向反應進行。隨着生成物形成，<i>Q</i> 上升，ΔG 的負值變小。ΔG 達到零時，不再有淨變化：系統處於<strong>平衡</strong>，而 <i>Q</i> = <i>K</i>。把 ΔG = 0 和 <i>Q</i> = <i>K</i> 代入公式：",

    // Gibbs energy and equilibrium > equation > maths line
    "Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i>": "Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i>",

    // Gibbs energy and equilibrium > equation > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span> (not kJ)": "標準吉布斯自由能變 <span class=\"unit\">J mol-1</span>（不是 kJ）",

    // Gibbs energy and equilibrium > equation > dd
    "equilibrium constant (no unit)": "平衡常數（沒有單位）",

    // Gibbs energy and equilibrium > data booklet note > p
    "Both Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i> and Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> are in the data booklet, with <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. Because <i>R</i> is in joules, put ΔG<sup>⦵</sup> in J mol<sup>−1</sup>.": "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i> 和 Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> 兩條公式都列在數據手冊內，<i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>。因為 <i>R</i> 用焦耳，所以 ΔG<sup>⦵</sup> 要用 J mol<sup>−1</sup>。",

    // Gibbs energy and equilibrium > table > caption
    "Sign of ΔG⦵ and size of K": "ΔG⦵ 的正負號與 K 的大小",

    // Gibbs energy and equilibrium > table > th
    "ln K": "ln K",

    // Gibbs energy and equilibrium > table > th
    "Equilibrium mixture": "平衡混合物",

    // Gibbs energy and equilibrium > table > td
    "mostly products": "大部分是生成物",

    // Gibbs energy and equilibrium > table > th
    // Gibbs energy and equilibrium > table > td
    "zero": "零",

    // Gibbs energy and equilibrium > table > td
    "similar amounts of reactants and products": "反應物和生成物的量相近",

    // Gibbs energy and equilibrium > table > td
    "mostly reactants": "大部分是反應物",

    // Gibbs energy and equilibrium > aria-label attribute
    "Number line of delta G standard against K at 298 kelvin. Negative values to the left have K greater than 1 and favour products. At minus 40, K is about 1.0 times 10 to the 7; at minus 20, 3.2 times 10 to the 3; at zero, 1; at plus 20, 3.1 times 10 to the minus 4; at plus 40, 9.6 times 10 to the minus 8.": "ΔG 標準值對 298 K 時 K 的數線。左邊的負值，K 大於 1，有利於生成物。在 −40 時，K 約為 1.0 乘 10 的 7 次方；−20 時為 3.2 乘 10 的 3 次方；0 時為 1；+20 時為 3.1 乘 10 的 −4 次方；+40 時為 9.6 乘 10 的 −8 次方。",

    // Gibbs energy and equilibrium > figure label
    "products favoured": "有利於生成物",

    // Gibbs energy and equilibrium > figure label
    "reactants favoured": "有利於反應物",

    // Gibbs energy and equilibrium > figure label
    "ΔG / kJ mol⁻¹ at 298 K": "ΔG / kJ mol⁻¹（298 K）",

    // Gibbs energy and equilibrium > figure label
    "each step of 5.7 kJ mol⁻¹ changes K by a factor of 10": "每增減 5.7 kJ mol⁻¹，K 就變為 10 倍或十分之一",

    // Gibbs energy and equilibrium > figcaption
    "ΔG<sup>⦵</sup> and K at 298 K, from ΔG<sup>⦵</sup> = −<i>RT</i> ln <i>K</i> with R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. The scale is exponential: every 5.7 kJ mol<sup>−1</sup> multiplies or divides K by 10. A moderate ΔG<sup>⦵</sup> of ±40 kJ mol<sup>−1</sup> already means a very one-sided equilibrium.": "298 K 時的 ΔG<sup>⦵</sup> 和 K，由 ΔG<sup>⦵</sup> = −<i>RT</i> ln <i>K</i> 求得，R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>。標尺是指數式的：每 5.7 kJ mol<sup>−1</sup> 會令 K 乘以或除以 10。ΔG<sup>⦵</sup> 只是 ±40 kJ mol<sup>−1</sup> 這個中等數值，平衡已經非常偏向一方。",

    // Gibbs energy and equilibrium > widget > data-title attribute
    "ΔG⦵ and K converter": "ΔG⦵ 和 K 換算器",

    // Gibbs energy and equilibrium > widget > figcaption
    "Move ΔG<sup>⦵</sup> or the temperature, or type a value of K. The graph uses log<sub>10</sub> K, so a straight line means that equal steps in ΔG<sup>⦵</sup> multiply K by equal factors. A few kJ mol<sup>−1</sup> change K a lot.": "移動 ΔG<sup>⦵</sup> 或溫度，或者輸入 K 的數值。圖中使用 log<sub>10</sub> K，所以直線表示 ΔG<sup>⦵</sup> 每改變相同的量，K 就乘以相同的倍數。幾 kJ mol<sup>−1</sup> 的改變，已經令 K 大幅改變。",

    // Gibbs energy and equilibrium > key idea > p
    "K depends exponentially on ΔG<sup>⦵</sup>. At 298 K, making ΔG<sup>⦵</sup> 5.7 kJ mol<sup>−1</sup> more negative makes K ten times bigger. A ΔG<sup>⦵</sup> of −40 kJ mol<sup>−1</sup> already means K ≈ 10<sup>7</sup>: the reaction goes almost to completion.": "K 隨 ΔG<sup>⦵</sup> 呈指數變化。在 298 K 時，ΔG<sup>⦵</sup> 每再負 5.7 kJ mol<sup>−1</sup>，K 就大 10 倍。ΔG<sup>⦵</sup> 為 −40 kJ mol<sup>−1</sup> 已表示 K ≈ 10<sup>7</sup>：反應差不多完全進行。",

    // Gibbs energy and equilibrium > worked example > h3
    "K from ΔG<sup>⦵</sup>": "由 ΔG<sup>⦵</sup> 求 K",

    // Gibbs energy and equilibrium > worked example > p
    "For <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> at 298 K, ΔG<sup>⦵</sup> = −32.77 kJ mol<sup>−1</sup>. Calculate K at 298 K.": "<span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> 在 298 K 時的 ΔG<sup>⦵</sup> = −32.77 kJ mol<sup>−1</sup>。計算 298 K 時的 K。",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Convert ΔG⦵ to J": "把 ΔG⦵ 換算成 J",

    // Gibbs energy and equilibrium > worked example > p
    "R is in J K<sup>−1</sup> mol<sup>−1</sup>.": "R 的單位是 J K<sup>−1</sup> mol<sup>−1</sup>。",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Rearrange for ln K": "整理出 ln K",

    // Gibbs energy and equilibrium > worked example > p
    "Divide both sides by −RT.": "兩邊除以 −RT。",

    // Gibbs energy and equilibrium > worked example > maths line
    "ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = −(−32 770) ÷ (8.31 × 298) = +13.23": "ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = −(−32 770) ÷ (8.31 × 298) = +13.23",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Undo the natural log": "還原自然對數",

    // Gibbs energy and equilibrium > worked example > p
    "Use the e<sup>x</sup> key, not 10<sup>x</sup>.": "用 e<sup>x</sup> 鍵，不是 10<sup>x</sup>。",

    // Gibbs energy and equilibrium > worked example > p
    "K ≈ 5.6 × 10<sup>5</sup>. ΔG<sup>⦵</sup> is negative and K is much bigger than 1: at equilibrium at 298 K, products are favoured. (In industry the reaction is still run hot, because at 298 K it is far too slow.)": "K ≈ 5.6 × 10<sup>5</sup>。ΔG<sup>⦵</sup> 為負，K 遠大於 1：在 298 K 達至平衡時，有利於生成物。（工業上這個反應仍然在高溫下進行，因為在 298 K 時反應太慢。）",

    // Gibbs energy and equilibrium > try it > p
    "An equilibrium has K = 2.5 × 10<sup>3</sup> at 298 K. Calculate ΔG<sup>⦵</sup> in kJ mol<sup>−1</sup>.": "某平衡在 298 K 時 K = 2.5 × 10<sup>3</sup>。計算 ΔG<sup>⦵</sup>，單位 kJ mol<sup>−1</sup>。",

    // Gibbs energy and equilibrium > try it > li
    "K is bigger than 1, so what sign must ΔG<sup>⦵</sup> have?": "K 大於 1，所以 ΔG<sup>⦵</sup> 的正負號必須是甚麼？",

    // Gibbs energy and equilibrium > try it > li
    "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2500) in J mol<sup>−1</sup>. Then divide by 1000.": "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2500)，單位 J mol<sup>−1</sup>。然後除以 1000。",

    // Gibbs energy and equilibrium > try it > maths line
    "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2.5 × 10<sup>3</sup>) = −8.31 × 298 × 7.824 = −19 375 J mol<sup>−1</sup>": "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2.5 × 10<sup>3</sup>) = −8.31 × 298 × 7.824 = −19 375 J mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > try it > p
    "ΔG<sup>⦵</sup> = <strong>−19.4 kJ mol<sup>−1</sup></strong>. Negative, as expected for K &gt; 1.": "ΔG<sup>⦵</sup> = <strong>−19.4 kJ mol<sup>−1</sup></strong>。為負，K &gt; 1 時正是如此。",

    // Gibbs energy and equilibrium > h3
    "Which way will a mixture go?": "混合物會朝哪個方向進行？",

    // Gibbs energy and equilibrium > p
    "The sign of ΔG for the actual mixture tells you the direction of the net reaction. Negative: net forward reaction (Q &lt; K). Positive: net reverse reaction (Q &gt; K). Zero: equilibrium.": "實際混合物的 ΔG 的正負號，告訴你淨反應的方向。為負：淨正向反應（Q &lt; K）。為正：淨逆向反應（Q &gt; K）。為零：平衡。",

    // Gibbs energy and equilibrium > widget > data-title attribute
    "Approaching equilibrium": "趨向平衡",

    // Gibbs energy and equilibrium > widget > figcaption
    "Set ΔG<sup>⦵</sup> and a starting value of Q, then press “Let it react a little” several times. Each press moves the mixture part of the way towards equilibrium. Watch ΔG get closer to zero. It never changes sign by itself.": "設定 ΔG<sup>⦵</sup> 和 Q 的起始值，然後多次按「讓它反應一點」。每按一次，混合物就向平衡走近一段。留意 ΔG 越來越接近零。它自己永遠不會改變正負號。",

    // Gibbs energy and equilibrium > worked example > h3
    "Direction of change from ΔG": "由 ΔG 判斷變化的方向",

    // Gibbs energy and equilibrium > worked example > p
    "For <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span> at 298 K, ΔG<sup>⦵</sup> = +4.78 kJ mol<sup>−1</sup>. A mixture has Q = 0.010. Calculate ΔG for this mixture and deduce which way the reaction goes.": "<span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span> 在 298 K 時的 ΔG<sup>⦵</sup> = +4.78 kJ mol<sup>−1</sup>。某混合物的 Q = 0.010。計算這個混合物的 ΔG，並推斷反應朝哪個方向進行。",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Work in J": "用 J 計算",

    // Gibbs energy and equilibrium > worked example > p
    "RT ln Q comes out in J mol<sup>−1</sup>.": "RT ln Q 的單位是 J mol<sup>−1</sup>。",

    // Gibbs energy and equilibrium > worked example > maths line
    "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × ln 0.010 = 8.31 × 298 × (−4.605) = −11 404 J mol<sup>−1</sup>": "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × ln 0.010 = 8.31 × 298 × (−4.605) = −11 404 J mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Add ΔG⦵": "加上 ΔG⦵",

    // Gibbs energy and equilibrium > worked example > p
    "Both terms must be in the same unit.": "兩項必須使用相同的單位。",

    // Gibbs energy and equilibrium > worked example > p
    "The sign of ΔG for the mixture gives the direction.": "混合物的 ΔG 的正負號，給出反應的方向。",

    // Gibbs energy and equilibrium > worked example > maths line
    "Δ<i>G</i> &lt; 0: net forward reaction, more NO<sub>2</sub> forms": "Δ<i>G</i> &lt; 0：淨正向反應，生成更多 NO<sub>2</sub>",

    // Gibbs energy and equilibrium > worked example > p
    "ΔG = −6.6 kJ mol<sup>−1</sup>. Although ΔG<sup>⦵</sup> is positive, this mixture has so little NO<sub>2</sub> that the forward reaction is spontaneous until Q reaches K = 0.145.": "ΔG = −6.6 kJ mol<sup>−1</sup>。雖然 ΔG<sup>⦵</sup> 為正，但這個混合物中 NO<sub>2</sub> 太少，所以正向反應是自發的，直至 Q 達到 K = 0.145。",

    // Gibbs energy and equilibrium > try it > p
    "A reaction has ΔG<sup>⦵</sup> = −10.0 kJ mol<sup>−1</sup> at 298 K. A mixture has Q = 50. Calculate ΔG for this mixture, in kJ mol<sup>−1</sup>.": "某反應在 298 K 時的 ΔG<sup>⦵</sup> = −10.0 kJ mol<sup>−1</sup>。某混合物的 Q = 50。計算這個混合物的 ΔG，單位 kJ mol<sup>−1</sup>。",

    // Gibbs energy and equilibrium > try it > li
    "Work out <i>RT</i> ln <i>Q</i> in J mol<sup>−1</sup>, then convert to kJ.": "先求出 <i>RT</i> ln <i>Q</i>（單位 J mol<sup>−1</sup>），再換算成 kJ。",

    // Gibbs energy and equilibrium > try it > li
    "Δ<i>G</i> = −10.0 + (8.31 × 298 × ln 50) ÷ 1000.": "Δ<i>G</i> = −10.0 + (8.31 × 298 × ln 50) ÷ 1000。",

    // Gibbs energy and equilibrium > try it > maths line
    "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × 3.912 = 9688 J mol<sup>−1</sup> = 9.688 kJ mol<sup>−1</sup>": "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × 3.912 = 9688 J mol<sup>−1</sup> = 9.688 kJ mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > try it > p
    "Still negative, so a little more forward reaction happens. It is close to zero: this mixture is almost at equilibrium (K = 57 at 298 K).": "仍然為負，所以還有少量正向反應會發生。數值接近零：這個混合物幾乎已達平衡（298 K 時 K = 57）。",

    // Gibbs energy and equilibrium > common mistake > p
    "Two slips cost most marks here. First, using ΔG<sup>⦵</sup> in kJ with R in J, which gives K ≈ 1 for every reaction. Second, using log<sub>10</sub> instead of ln. The equation uses the natural logarithm: the “ln” and “e<sup>x</sup>” keys.": "有兩個失誤最令人失分。第一，ΔG<sup>⦵</sup> 用 kJ 而 R 用 J，這會令每個反應的 K ≈ 1。第二，用了 log<sub>10</sub> 而不是 ln。公式使用的是自然對數：計算機上的「ln」和「e<sup>x</sup>」鍵。",

    // Gibbs energy and equilibrium > not needed for IB > p
    "You do not need to derive these equations, use activities or partial-pressure equilibrium constants (K<sub>p</sub>), or work out how K changes with temperature from an equation. Write K expressions and use Q against K as in Reactivity 2.3. The link Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> belongs to Reactivity 3.2.": "你不需要推導這些公式，不需要使用活度或分壓平衡常數 (K<sub>p</sub>)，也不需要由公式求出 K 怎樣隨溫度改變。要寫出 K 的表示式，並像 Reactivity 2.3 那樣用 Q 與 K 比較。Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> 這個關係屬於 Reactivity 3.2。",

    // Gibbs energy and equilibrium > data-title attribute
    "ΔG, Q and K: quick check": "ΔG、Q 和 K：快速小測",

    // Linking it up > h2
    "Linking it up": "把知識連繫起來",

    // Linking it up > p
    "The syllabus asks questions that connect this topic to others. Here are short answers.": "課程大綱有些問題，把這個課題和其他課題連繫起來。以下是簡短的回答。",

    // Linking it up > h3
    "Why is the entropy of a perfect crystal at 0 K predicted to be zero? (Structure 1.1)": "為何預測絕對零度（0 K）下完美晶體的熵是零？（Structure 1.1）",

    // Linking it up > p
    "At 0 K the particles have the lowest possible energy and no motion to share it out. In a perfect crystal every particle sits in its one place in the lattice. There is only one way to arrange the particles and their energy, so nothing is dispersed and the entropy is zero. Any real substance above 0 K has positive entropy, which is why every S<sup>⦵</sup> value at 298 K is positive.": "在 0 K 時，粒子的能量最低，也沒有運動可以分配能量。在完美晶體中，每個粒子都在晶格中唯一的位置。粒子及其能量只有一種排列方式，所以沒有任何分散，熵為零。0 K 以上的任何真實物質，熵都是正值，這就是 298 K 時每個 S<sup>⦵</sup> 值都是正數的原因。",

    // Linking it up > h3
    "How can electrochemical data also be used to predict the spontaneity of a reaction? (Reactivity 3.2)": "電化學數據怎樣同樣可用來預測反應的自發性？（Reactivity 3.2）",

    // Linking it up > p
    "In a voltaic cell, a reaction with a positive standard cell potential, E<sup>⦵</sup><sub>cell</sub>, is spontaneous. The two are linked by Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>: a positive E<sup>⦵</sup> gives a negative ΔG<sup>⦵</sup>. You will use this equation in Reactivity 3.2.": "在伏打電池中，標準電池電勢 E<sup>⦵</sup><sub>cell</sub> 為正的反應是自發的。兩者由 Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> 連繫起來：E<sup>⦵</sup> 為正，ΔG<sup>⦵</sup> 就為負。你會在 Reactivity 3.2 使用這條公式。",

    // Linking it up > h3
    "What is the equilibrium mixture likely to contain when ΔG is positive? (Reactivity 2.3)": "ΔG 為正時，平衡混合物大概含有甚麼？（Reactivity 2.3）",

    // Linking it up > p
    "If ΔG<sup>⦵</sup> is positive, ln K is negative and K &lt; 1. The equilibrium mixture contains mostly reactants, with only a small amount of products. It is never zero products: K is never exactly 0. The more positive ΔG<sup>⦵</sup>, the smaller K and the less product there is at equilibrium.": "如果 ΔG<sup>⦵</sup> 為正，ln K 為負，K &lt; 1。平衡混合物大部分是反應物，只有少量生成物。生成物不會是零：K 永遠不會剛好是 0。ΔG<sup>⦵</sup> 越正，K 越小，平衡時的生成物就越少。",

    // Linking it up > h3
    "Why does a spontaneous reaction sometimes not happen? (Reactivity 2.2)": "為何自發反應有時不會發生？（Reactivity 2.2）",

    // Linking it up > p
    "ΔG tells you whether products are favoured, not how fast they form. A reaction with a high activation energy can have a very negative ΔG<sup>⦵</sup> and still be too slow to notice, like paper burning in air or diamond turning into graphite. Heat or a catalyst can make it go at a useful rate.": "ΔG 告訴你生成物是否有利，而不是生成物生成得多快。活化能很高的反應，ΔG<sup>⦵</sup> 可以是很大的負值，但仍然慢得察覺不到，例如紙在空氣中燃燒，或鑽石變成石墨。加熱或使用催化劑，可以令反應以有用的速率進行。",

    // Exam-style practice > h2
    "Exam-style practice": "考試題型練習",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. Unless a question says otherwise, use R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> and T = 298 K. You get feedback after each question, and questions you have not yet answered correctly come up first.": "共三組題目，由入門到進階。這裏每一題都是 HL 附加內容。除非題目另有說明，否則使用 R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> 和 T = 298 K。每答完一題都有回饋，而你尚未答對的題目會先出現。",

    // Exam-style practice > data-title attribute
    "1.4 Foundation: one idea at a time": "1.4 基礎：每次一個概念",

    // Exam-style practice > data-title attribute
    "1.4 Exam standard": "1.4 考試程度",

    // Exam-style practice > data-title attribute
    "1.4 Challenge": "1.4 挑戰",

    // Exam-style practice > p
    "For enthalpy changes from formation data, go back to <a href=\"r1-2.html\">1.2 Energy cycles in reactions</a>. For equilibrium constants and Q, see <a href=\"r2-3.html\">2.3 How far? The extent of chemical change</a>.": "如果想複習由生成數據求焓變，請回到 <a href=\"r1-2.html\">1.2 反應中的能量循環</a>。平衡常數和 Q 見 <a href=\"r2-3.html\">2.3 反應進行到甚麼程度？化學變化的程度</a>。",

    // widget string (assets/js/widgets-r1-4.js)
    "The graph needs chart.js. The readout below still gives every value.": "繪圖需要 chart.js。下面的讀數仍然會給出每個數值。",

    // widget string (assets/js/widgets-r1-4.js)
    "A liquid turns into a gas. Gas particles move freely through the whole container, so matter and energy are far more spread out.": "液體變成氣體。氣體粒子可以在整個容器內自由移動，所以物質和能量分散得多。",

    // widget string (assets/js/widgets-r1-4.js)
    "A gas turns into a solid (deposition). The particles are locked in fixed positions, so they are much less dispersed.": "氣體變成固體（凝華）。粒子被鎖在固定位置，分散程度低得多。",

    // widget string (assets/js/widgets-r1-4.js)
    "Sublimation: a solid becomes a gas. This is the biggest single jump in entropy for a substance.": "昇華：固體變成氣體。這是一種物質熵增幅最大的單一變化。",

    // widget string (assets/js/widgets-r1-4.js)
    "Dissolving: ions leave a fixed lattice and spread through the solution. Most solids that dissolve show an increase in entropy. No gas is involved, so the change is smaller than for boiling.": "溶解：離子離開固定的晶格，散佈在溶液中。大部分溶解的固體，熵都會增加。這裏沒有氣體，所以變化比沸騰的小。",

    // widget string (assets/js/widgets-r1-4.js)
    "Precipitation is the reverse of dissolving. Ions that were spread through the solution come together into a solid lattice.": "沉澱是溶解的逆過程。原本散佈在溶液中的離子，聚集成固體晶格。",

    // widget string (assets/js/widgets-r1-4.js)
    "4 mol of gas become 2 mol of gas. Fewer gas particles means fewer ways to spread the energy, so entropy decreases.": "4 mol 氣體變成 2 mol 氣體。氣體粒子減少，分配能量的方式也就減少，所以熵減少。",

    // widget string (assets/js/widgets-r1-4.js)
    "A solid gives a gas. Moles of gas go from 0 to 1, and that outweighs everything else.": "固體生成氣體。氣體的摩爾數由 0 增至 1，這個影響蓋過其他一切。",

    // widget string (assets/js/widgets-r1-4.js)
    "A gas is made from liquids, and there are more particles on the right (3 mol against 2 mol).": "由液體生成氣體，而且右邊的粒子較多（3 mol 對 2 mol）。",

    // widget string (assets/js/widgets-r1-4.js)
    "3 mol of gas become 2 mol of gas, so entropy decreases.": "3 mol 氣體變成 2 mol 氣體，所以熵減少。",

    // widget string (assets/js/widgets-r1-4.js)
    "Hydrogen gas is produced from a solid and a solution. Moles of gas go from 0 to 1.": "氫氣由固體和溶液生成。氣體的摩爾數由 0 增至 1。",

    // widget string (assets/js/widgets-r1-4.js)
    "2 mol of gas on each side. Every species is a gas and the number of gas particles does not change, so ΔS is small. Data give ΔS⦵ = +20 J K⁻¹ mol⁻¹, but you could not predict that sign with confidence.": "兩邊各有 2 mol 氣體。每種物質都是氣體，氣體粒子的數目不變，所以 ΔS 很小。數據給出 ΔS⦵ = +20 J K⁻¹ mol⁻¹，但你無法有把握地預測這個正負號。",

    // widget string (assets/js/widgets-r1-4.js)
    "1 mol of gas becomes 1 mol of gas. The solid carbon hardly changes the total, so ΔS is close to zero. Data give ΔS⦵ = +2.9 J K⁻¹ mol⁻¹.": "1 mol 氣體變成 1 mol 氣體。固體碳對總數幾乎沒有影響，所以 ΔS 接近零。數據給出 ΔS⦵ = +2.9 J K⁻¹ mol⁻¹。",

    // widget string (assets/js/widgets-r1-4.js)
    "Watch the state of the water. 3 mol of gas become 1 mol of gas plus a liquid, so entropy decreases.": "留意水的狀態。3 mol 氣體變成 1 mol 氣體加一種液體，所以熵減少。",

    // widget string (assets/js/widgets-r1-4.js)
    "One solid gives 2 mol of gas. A large increase in entropy.": "一種固體生成 2 mol 氣體。熵大幅增加。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS positive: entropy increases": "ΔS 為正：熵增加",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS negative: entropy decreases": "ΔS 為負：熵減少",

    // widget string (assets/js/widgets-r1-4.js)
    "Hard to predict: no change in moles of gas": "難以預測：氣體的摩爾數沒有改變",

    // widget string (assets/js/widgets-r1-4.js)
    "Your prediction": "你的預測",

    // widget string (assets/js/widgets-r1-4.js)
    "Next change": "下一個變化",

    // widget string (assets/js/widgets-r1-4.js)
    "Start again": "重新開始",

    // widget string (assets/js/widgets-r1-4.js)
    "Change {n} of {total}": "第 {n} 個變化，共 {total} 個",

    // widget string (assets/js/widgets-r1-4.js)
    "{s} of {n}": "{s} / {n}",

    // widget string (assets/js/widgets-r1-4.js)
    "Correct": "正確",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. Count the moles of gas on each side first: the side with more gas has more entropy.": "仍未正確。先數兩邊氣體的摩爾數：氣體較多的一邊熵較高。",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. No gas is involved here, so look at the states: is matter becoming more spread out (solid → solution) or less (solution → solid)?": "仍未正確。這裏沒有氣體，所以要看物態：物質是變得更分散（固體 → 溶液），還是更不分散（溶液 → 固體）？",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. Count the moles of gas on each side. When they are equal, the change in entropy is small and its sign cannot be predicted reliably.": "仍未正確。數一數兩邊氣體的摩爾數。兩邊相等時，熵變很小，正負號無法可靠地預測。",

    // widget string (assets/js/widgets-r1-4.js)
    "Try again": "再試一次",

    // widget string (assets/js/widgets-r1-4.js)
    "All {total} changes done.": "全部 {total} 個變化已完成。",

    // widget string (assets/js/widgets-r1-4.js)
    "You got {s} of {n} right first time.": "你首次就答對了 {s} 個，共 {n} 個。",

    // widget string (assets/js/widgets-r1-4.js)
    "The rule that does most of the work: count the moles of gas. If they are equal, look at the states. Press Start again to have another go.": "最管用的規則：數氣體的摩爾數。如果相等，就看物態。按「重新開始」再試一次。",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH negative, ΔS positive": "情況：ΔH 為負，ΔS 為正",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH positive, ΔS negative": "情況：ΔH 為正，ΔS 為負",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH negative, ΔS negative": "情況：ΔH 為負，ΔS 為負",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH positive, ΔS positive": "情況：ΔH 為正，ΔS 為正",

    // widget string (assets/js/widgets-r1-4.js)
    "CaCO₃(s) → CaO(s) + CO₂(g)": "CaCO₃(s) → CaO(s) + CO₂(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "N₂(g) + 3H₂(g) → 2NH₃(g)": "N₂(g) + 3H₂(g) → 2NH₃(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "N₂O₄(g) → 2NO₂(g)": "N₂O₄(g) → 2NO₂(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "H₂O(l) → H₂O(g)": "H₂O(l) → H₂O(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "2SO₂(g) + O₂(g) → 2SO₃(g)": "2SO₂(g) + O₂(g) → 2SO₃(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH negative, ΔS positive: spontaneous at all temperatures.": "ΔH 為負，ΔS 為正：在所有溫度下都是自發的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH positive, ΔS negative: not spontaneous at any temperature.": "ΔH 為正，ΔS 為負：在任何溫度下都不是自發的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH negative, ΔS negative: spontaneous only below {T} K.": "ΔH 為負，ΔS 為負：只在 {T} K 以下是自發的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH positive, ΔS positive: spontaneous only above {T} K.": "ΔH 為正，ΔS 為正：只在 {T} K 以上是自發的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS is zero, so ΔG = ΔH at every temperature: spontaneous.": "ΔS 為零，所以在每個溫度下 ΔG = ΔH：是自發的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS is zero, so ΔG = ΔH at every temperature: not spontaneous.": "ΔS 為零，所以在每個溫度下 ΔG = ΔH：不是自發的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH and ΔS are both zero: the system is at equilibrium at every temperature.": "ΔH 和 ΔS 都是零：系統在每個溫度下都處於平衡。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH is zero, so the sign of ΔG is the sign of −TΔS: spontaneous at every temperature above 0 K.": "ΔH 為零，所以 ΔG 的正負號就是 −TΔS 的正負號：在 0 K 以上的每個溫度下都是自發的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH is zero and ΔS is negative: not spontaneous at any temperature above 0 K.": "ΔH 為零，ΔS 為負：在 0 K 以上的任何溫度下都不是自發的。",

    // widget string (assets/js/widgets-r1-4.js)
    "Start from": "起始反應",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH⦵": "ΔH⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS⦵": "ΔS⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "Temperature, T": "溫度，T",

    // widget string (assets/js/widgets-r1-4.js)
    "At equilibrium (ΔG = 0)": "平衡時 (ΔG = 0)",

    // widget string (assets/js/widgets-r1-4.js)
    "Yes: ΔG is negative": "是：ΔG 為負",

    // widget string (assets/js/widgets-r1-4.js)
    "No: ΔG is positive": "否：ΔG 為正",

    // widget string (assets/js/widgets-r1-4.js)
    "no temperature above 0 K": "0 K 以上沒有任何溫度",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG⦵": "ΔG⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "{T} K": "{T} K",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG < 0: spontaneous": "ΔG < 0：自發",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG > 0: not spontaneous": "ΔG > 0：非自發",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of ΔG⦵ against temperature for the chosen ΔH⦵ and ΔS⦵. The line crosses ΔG = 0 at the temperature where the reaction changes from spontaneous to non-spontaneous.": "在所選 ΔH⦵ 和 ΔS⦵ 下，ΔG⦵ 對溫度的圖。直線與 ΔG = 0 相交之處，是反應由自發轉為非自發的溫度。",

    // widget string (assets/js/widgets-r1-4.js)
    "Temperature / K": "溫度 / K",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG⦵ / kJ mol⁻¹": "ΔG⦵ / kJ mol⁻¹",

    // widget string (assets/js/widgets-r1-4.js)
    "Or type a value of K": "或輸入 K 的數值",

    // widget string (assets/js/widgets-r1-4.js)
    "Find ΔG⦵ from K": "由 K 求 ΔG⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "Type a positive number for K, for example 2.5e3 or 4.0 × 10^-5. K is never zero or negative.": "輸入 K 的正數，例如 2.5e3 或 4.0 × 10^-5。K 永遠不是零或負數。",

    // widget string (assets/js/widgets-r1-4.js)
    "For K = {K} at {T} K, ΔG⦵ = {G} kJ mol⁻¹. That is off the scale of this slider (±{max} kJ mol⁻¹), so the graph shows the nearest end.": "K = {K}（{T} K）時，ΔG⦵ = {G} kJ mol⁻¹。這超出了這個滑桿的範圍（±{max} kJ mol⁻¹），所以圖中顯示最接近的一端。",

    // widget string (assets/js/widgets-r1-4.js)
    "K = 1: about equal amounts of reactants and products": "K = 1：反應物和生成物的量大致相等",

    // widget string (assets/js/widgets-r1-4.js)
    "K > 1: products favoured": "K > 1：有利於生成物",

    // widget string (assets/js/widgets-r1-4.js)
    "K < 1: reactants favoured": "K < 1：有利於反應物",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of log10 K against ΔG⦵ at the chosen temperature. It is a straight line: each step of the same size in ΔG⦵ multiplies K by the same factor.": "在所選溫度下，log10 K 對 ΔG⦵ 的圖。這是一條直線：ΔG⦵ 每改變相同的量，K 就乘以相同的倍數。",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ K": "log₁₀ K",

    // widget string (assets/js/widgets-r1-4.js)
    "K = {K}": "K = {K}",

    // widget string (assets/js/widgets-r1-4.js)
    "K > 1: products": "K > 1：生成物",

    // widget string (assets/js/widgets-r1-4.js)
    "K < 1: reactants": "K < 1：反應物",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ Q (starting mixture)": "log₁₀ Q（起始混合物）",

    // widget string (assets/js/widgets-r1-4.js)
    "Let it react a little": "讓它反應一點",

    // widget string (assets/js/widgets-r1-4.js)
    "Q = K and ΔG = 0: the mixture is at equilibrium. No further net change.": "Q = K 而且 ΔG = 0：混合物處於平衡，不再有淨變化。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG is negative (Q < K): net forward reaction. Products form, Q rises and ΔG becomes less negative.": "ΔG 為負 (Q < K)：淨正向反應。生成物形成，Q 上升，ΔG 的負值變小。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG is positive (Q > K): net reverse reaction. Reactants form, Q falls and ΔG becomes less positive.": "ΔG 為正 (Q > K)：淨逆向反應。反應物形成，Q 下降，ΔG 的正值變小。",

    // widget string (assets/js/widgets-r1-4.js)
    "Q = K": "Q = K",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of ΔG against log10 Q. ΔG rises in a straight line as Q increases and is zero where Q equals K.": "ΔG 對 log10 Q 的圖。Q 增大時，ΔG 呈直線上升，在 Q 等於 K 時為零。",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ Q": "log₁₀ Q",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG < 0: forward": "ΔG < 0：正向",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG > 0: reverse": "ΔG > 0：逆向",

  }
});
