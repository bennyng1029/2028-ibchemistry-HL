/* r1-1 — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r1-1', {
  strings: {

    // page title (browser tab)
    "Reactivity 1.1 Measuring enthalpy changes | IB Chem Lab": "Reactivity 1.1 量度焓變 | IB Chem Lab",

    // Measuring enthalpy changes > page header > p
    "Reactivity 1.1": "Reactivity 1.1",

    // Measuring enthalpy changes > page header > h1
    "Measuring enthalpy changes": "量度焓變",

    // Measuring enthalpy changes > page header > span
    "What can be deduced from the temperature change that accompanies chemical or physical change?": "伴隨化學變化或物理變化的溫度變化，可以推斷出甚麼？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你需要做到的事",

    // What you need to be able to do > p
    "This topic is about reading energy changes from temperature changes. Half of it is ideas, half is one calculation that you will use for the rest of the course. Tick each item when you can do it without your notes. All of it is SL and HL core. There is no Additional HL content in Reactivity 1.1.": "本課題講的是怎樣從溫度變化讀出能量變化。一半是概念，一半是一個你在餘下課程中會一再用到的計算。當你不看筆記也能做到某一項時，就把它剔選。所有內容都屬於 SL 和 HL 核心部分。Reactivity 1.1 沒有 Additional HL 的內容。",

    // What you need to be able to do > checklist > span
    "Say what the system and the surroundings are in a reaction, and explain that energy moves between them while the total energy stays the same.": "說出反應中的系統和周圍環境是甚麼，並解釋能量在兩者之間轉移，而總能量保持不變。",

    // What you need to be able to do > checklist > span
    "Explain the difference between heat and temperature.": "解釋熱和溫度的分別。",

    // What you need to be able to do > checklist > span
    "Classify a reaction as exothermic or endothermic from the temperature change of the surroundings, and give the sign of Δ<i>H</i>.": "根據周圍環境的溫度變化，把反應分類為放熱或吸熱，並寫出 Δ<i>H</i> 的正負號。",

    // What you need to be able to do > checklist > span
    "Sketch and interpret energy profiles for exothermic and endothermic reactions, and use them to compare the stability of reactants and products.": "繪畫並解讀放熱和吸熱反應的能量曲線圖，並用它們比較反應物和產物的穩定性。",

    // What you need to be able to do > checklist > span
    "State what Δ<i>H</i><sup>⦵</sup> means, including standard conditions and its unit, <span class=\"unit\">kJ mol-1</span>.": "說出 Δ<i>H</i><sup>⦵</sup> 的意思，包括標準條件及其單位 <span class=\"unit\">kJ mol-1</span>。",

    // What you need to be able to do > checklist > span
    "Use <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i> to calculate the enthalpy change of a reaction from calorimetry data.": "運用 <i>Q</i> = <i>mc</i>Δ<i>T</i> 和 Δ<i>H</i> = −<i>Q</i>/<i>n</i>，從量熱法數據計算反應的焓變。",

    // What you need to be able to do > checklist > span
    "Correct for heat loss with a temperature–time graph, and explain why measured enthalpy changes are usually smaller than literature values.": "用溫度–時間圖修正熱損失，並解釋為何量度所得的焓變通常比文獻值小。",

    // System, surroundings, heat and temperature > data-toc attribute
    "System, heat and temperature": "系統、熱和溫度",

    // System, surroundings, heat and temperature > h2
    // Where this topic stops > table > th
    "System, surroundings, heat and temperature": "系統、周圍環境、熱和溫度",

    // System, surroundings, heat and temperature > p
    "When magnesium ribbon fizzes in acid, the test tube gets warm. Energy has moved out of the reacting chemicals and into the water, the glass and your hand. To talk about this clearly, chemists split the world in two.": "把鎂帶放進酸中冒泡時，試管會變暖。能量從反應中的化學物質轉移到水、玻璃和你的手上。為了把這件事說清楚，化學家把世界分成兩部分。",

    // System, surroundings, heat and temperature > p
    "The <dfn data-def=\"The part being studied: in a reaction, the reacting chemicals.\">system</dfn> is the reacting chemicals. The <dfn data-def=\"Everything outside the system: the solvent water, the container, the thermometer, the air.\">surroundings</dfn> are everything else: the water the chemicals are dissolved in, the container, the thermometer and the air.": "<dfn data-def=\"被研究的部分：在反應中，指起反應的化學物質。\">系統 <span class=\"en-term\">(system)</span></dfn>是起反應的化學物質。<dfn data-def=\"系統以外的一切：作為溶劑的水、容器、溫度計和空氣。\">周圍環境 <span class=\"en-term\">(surroundings)</span></dfn>是其餘的一切：溶解化學物質的水、容器、溫度計和空氣。",

    // System, surroundings, heat and temperature > data-def attribute
    "The part being studied: in a reaction, the reacting chemicals.": "被研究的部分：在反應中，指起反應的化學物質。",

    // System, surroundings, heat and temperature > data-def attribute
    "Everything outside the system: the solvent water, the container, the thermometer, the air.": "系統以外的一切：作為溶劑的水、容器、溫度計和空氣。",

    // System, surroundings, heat and temperature > p
    "During a reaction, energy is transferred between the system and the surroundings. Energy is not made or destroyed. Whatever the system loses, the surroundings gain, and the other way round. This is the law of conservation of energy, and every calculation in Reactivity 1 rests on it.": "反應進行時，能量會在系統和周圍環境之間轉移。能量不會被創造或消滅。系統失去多少，周圍環境就得到多少，反之亦然。這就是能量守恆定律，Reactivity 1 的每個計算都以它為基礎。",

    // System, surroundings, heat and temperature > aria-label attribute
    "Two panels. Exothermic: arrows point out from the system to the surroundings, the surroundings warm up and delta H is negative. Endothermic: arrows point from the surroundings into the system, the surroundings cool down and delta H is positive.": "兩個圖。放熱：箭咀由系統指向周圍環境，周圍環境變熱，delta H 為負。吸熱：箭咀由周圍環境指向系統，周圍環境變冷，delta H 為正。",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    // Exothermic and endothermic reactions > table > td
    // Energy profiles and relative stability > figure label
    "Exothermic": "放熱",

    // System, surroundings, heat and temperature > figure label
    "surroundings": "周圍環境",

    // System, surroundings, heat and temperature > figure label
    "system": "系統",

    // System, surroundings, heat and temperature > figure label
    "reacting chemicals": "反應物質",

    // System, surroundings, heat and temperature > figure label
    "energy leaves the system": "能量離開系統",

    // System, surroundings, heat and temperature > figure label
    "surroundings warm up": "周圍環境變熱",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    "ΔH is negative": "ΔH 為負",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    // Exothermic and endothermic reactions > table > td
    // Energy profiles and relative stability > figure label
    "Endothermic": "吸熱",

    // System, surroundings, heat and temperature > figure label
    "energy enters the system": "能量進入系統",

    // System, surroundings, heat and temperature > figure label
    "surroundings cool down": "周圍環境變冷",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    "ΔH is positive": "ΔH 為正",

    // System, surroundings, heat and temperature > figcaption
    "The system is the reacting chemicals; everything else, including the water, the cup and the thermometer, is the surroundings. The arrows show the direction of energy transfer, and the sign of Δ<i>H</i> is written from the point of view of the system.": "系統是起反應的化學物質；其餘一切，包括水、杯和溫度計，都是周圍環境。箭咀顯示能量轉移的方向，而 Δ<i>H</i> 的正負號是從系統的角度來寫的。",

    // System, surroundings, heat and temperature > key idea > p
    "Energy lost by the system = energy gained by the surroundings. A thermometer cannot measure the system directly. It measures the surroundings, usually the water, and we work backwards to the reaction.": "系統失去的能量 = 周圍環境得到的能量。溫度計不能直接量度系統，它量度的是周圍環境（通常是水），然後我們再倒推回反應。",

    // System, surroundings, heat and temperature > h3
    "Heat is not the same as temperature": "熱不等於溫度",

    // System, surroundings, heat and temperature > p
    "<dfn data-def=\"A measure of the average kinetic energy of the particles in a substance. Measured in K or °C.\">Temperature</dfn> is a measure of the average kinetic energy of the particles. It does not depend on how much substance there is. A drop of boiling water and a kettle of boiling water are at the same temperature.": "<dfn data-def=\"物質中粒子平均動能的量度。單位為 K 或 °C。\">溫度 <span class=\"en-term\">(temperature)</span></dfn>是粒子平均動能的量度。它與物質的量無關。一滴沸水和一壺沸水的溫度相同。",

    // System, surroundings, heat and temperature > data-def attribute
    "A measure of the average kinetic energy of the particles in a substance. Measured in K or °C.": "物質中粒子平均動能的量度。單位為 K 或 °C。",

    // System, surroundings, heat and temperature > p
    "<dfn data-def=\"Energy transferred from one place to another because of a temperature difference. Measured in J or kJ.\">Heat</dfn> is energy that is transferred because of a temperature difference. It always flows from the hotter object to the colder one. It is measured in joules, and the amount needed depends on how much substance there is.": "<dfn data-def=\"因溫度差而由一處轉移到另一處的能量。單位為 J 或 kJ。\">熱 <span class=\"en-term\">(heat)</span></dfn>是因溫度差而轉移的能量。它總是由較熱的物體流向較冷的物體。熱以焦耳量度，所需的量取決於物質的量。",

    // System, surroundings, heat and temperature > data-def attribute
    "Energy transferred from one place to another because of a temperature difference. Measured in J or kJ.": "因溫度差而由一處轉移到另一處的能量。單位為 J 或 kJ。",

    // System, surroundings, heat and temperature > table > caption
    "Heat and temperature side by side": "熱和溫度的比較",

    // System, surroundings, heat and temperature > table > th
    "Heat": "熱",

    // System, surroundings, heat and temperature > table > th
    // The standard enthalpy change, ΔH⦵ > table > th
    "Temperature": "溫度",

    // System, surroundings, heat and temperature > table > th
    "What it is": "是甚麼",

    // System, surroundings, heat and temperature > table > td
    "Energy transferred because of a temperature difference": "因溫度差而轉移的能量",

    // System, surroundings, heat and temperature > table > td
    "A measure of the average kinetic energy of the particles": "粒子平均動能的量度",

    // System, surroundings, heat and temperature > table > th
    "Unit": "單位",

    // System, surroundings, heat and temperature > table > td
    "<span class=\"unit\">J</span> or <span class=\"unit\">kJ</span>": "<span class=\"unit\">J</span> 或 <span class=\"unit\">kJ</span>",

    // System, surroundings, heat and temperature > table > td
    "<span class=\"unit\">K</span> or °C": "<span class=\"unit\">K</span> 或 °C",

    // System, surroundings, heat and temperature > table > th
    "Depends on the amount of substance?": "是否取決於物質的量？",

    // System, surroundings, heat and temperature > table > td
    "Yes": "是",

    // System, surroundings, heat and temperature > table > td
    "No": "否",

    // System, surroundings, heat and temperature > table > th
    "Measured with": "用甚麼量度",

    // System, surroundings, heat and temperature > table > td
    "Not measured directly: calculated from a temperature change": "不能直接量度：由溫度變化計算得出",

    // System, surroundings, heat and temperature > table > td
    "A thermometer": "溫度計",

    // System, surroundings, heat and temperature > p
    "So the same amount of heat raises the temperature of a small sample more than a large one. In the small sample the energy is shared among fewer particles, so each particle, on average, speeds up more.": "所以，同樣多的熱使小樣本升溫比大樣本多。在小樣本中，能量由較少的粒子分享，因此每個粒子平均加快得更多。",

    // System, surroundings, heat and temperature > widget > data-title attribute
    "Heat versus temperature": "熱與溫度",

    // System, surroundings, heat and temperature > widget > figcaption
    "Give two samples of water the same heat and compare their temperature rise. Then switch to “same temperature rise” and compare the heat each one needs. Heat depends on the amount; temperature does not.": "給兩份水樣本相同的熱，比較它們的升溫。然後切換至「升溫相同」，比較各自所需的熱。熱取決於量，溫度則不然。",

    // System, surroundings, heat and temperature > common mistake > p
    "“The heat went up” mixes the two ideas. A temperature rises or falls; heat is transferred (it flows in or out). In an answer, say “the temperature of the water increased because heat was transferred to it from the reaction”.": "「熱上升了」把兩個概念混在一起。溫度會上升或下降；熱是被轉移的（流入或流出）。在答案中，應寫「水的溫度上升，是因為熱從反應轉移到水中」。",

    // System, surroundings, heat and temperature > not needed for IB > data-title attribute
    "Met before": "已學過",

    // System, surroundings, heat and temperature > not needed for IB > p
    "Temperature as a measure of the average kinetic energy of particles, and converting °C to K, are from Structure 1.1. You do not need a definition of internal energy or any work terms here.": "溫度是粒子平均動能的量度，以及把 °C 換算成 K，都在 Structure 1.1 學過。這裏不需要內能的定義，也不需要任何功的術語。",

    // System, surroundings, heat and temperature > data-title attribute
    "Heat and temperature: quick check": "熱和溫度：快速測驗",

    // Exothermic and endothermic reactions > data-toc attribute
    "Exothermic and endothermic": "放熱與吸熱",

    // Exothermic and endothermic reactions > h2
    "Exothermic and endothermic reactions": "放熱反應和吸熱反應",

    // Exothermic and endothermic reactions > p
    "Reactions are sorted by the direction the energy moves.": "反應是按能量移動的方向來分類的。",

    // Exothermic and endothermic reactions > p
    "<strong>Exothermic:</strong> energy is transferred <em>from the system to the surroundings</em>. The surroundings warm up, so the thermometer reading <b>rises</b>. Δ<i>H</i> is <b>negative</b>.": "<strong>放熱：</strong>能量<em>由系統轉移到周圍環境</em>。周圍環境變熱，所以溫度計讀數<b>上升</b>。Δ<i>H</i> 為<b>負</b>。",

    // Exothermic and endothermic reactions > p
    "<strong>Endothermic:</strong> energy is transferred <em>from the surroundings to the system</em>. The surroundings cool down, so the thermometer reading <b>falls</b>. Δ<i>H</i> is <b>positive</b>.": "<strong>吸熱：</strong>能量<em>由周圍環境轉移到系統</em>。周圍環境變冷，所以溫度計讀數<b>下降</b>。Δ<i>H</i> 為<b>正</b>。",

    // Exothermic and endothermic reactions > p
    "The sign of Δ<i>H</i> is written from the point of view of the system. In an exothermic reaction the system loses energy, so its enthalpy change is negative, even though the water gets hotter.": "Δ<i>H</i> 的正負號是從系統的角度來寫的。在放熱反應中，系統失去能量，所以它的焓變是負的，即使水變熱了。",

    // Exothermic and endothermic reactions > aria-label attribute
    "Two chains of reasoning. Exothermic: energy leaves the system, the surroundings warm up, the thermometer reading rises, delta H is negative. Endothermic: energy enters the system, the surroundings cool down, the thermometer reading falls, delta H is positive.": "兩條推理鏈。放熱：能量離開系統，周圍環境變熱，溫度計讀數上升，delta H 為負。吸熱：能量進入系統，周圍環境變冷，溫度計讀數下降，delta H 為正。",

    // Exothermic and endothermic reactions > figure label
    "Energy leaves the system": "能量離開系統",

    // Exothermic and endothermic reactions > figure label
    "Surroundings warm up": "周圍環境變熱",

    // Exothermic and endothermic reactions > figure label
    "Thermometer reading rises": "溫度計讀數上升",

    // Exothermic and endothermic reactions > figure label
    "Energy enters the system": "能量進入系統",

    // Exothermic and endothermic reactions > figure label
    "Surroundings cool down": "周圍環境變冷",

    // Exothermic and endothermic reactions > figure label
    "Thermometer reading falls": "溫度計讀數下降",

    // Exothermic and endothermic reactions > figcaption
    "Read down each column. The thermometer is in the surroundings, so its reading tells you which way the energy went. The sign of Δ<i>H</i> is the last step, not the first.": "逐欄由上往下讀。溫度計在周圍環境中，所以它的讀數告訴你能量流向哪一邊。Δ<i>H</i> 的正負號是最後一步，不是第一步。",

    // Exothermic and endothermic reactions > table > caption
    "Everyday examples": "日常例子",

    // Exothermic and endothermic reactions > table > th
    "Process": "過程",

    // Exothermic and endothermic reactions > table > th
    "Exothermic or endothermic": "放熱還是吸熱",

    // Exothermic and endothermic reactions > table > th
    "What you notice": "你會觀察到甚麼",

    // Exothermic and endothermic reactions > table > th
    "Burning a fuel (combustion)": "燃燒燃料（燃燒）",

    // Exothermic and endothermic reactions > table > td
    "Heat and light given out": "放出熱和光",

    // Exothermic and endothermic reactions > table > th
    "Neutralizing an acid with an alkali": "用鹼中和酸",

    // Exothermic and endothermic reactions > table > td
    "Solution warms up": "溶液變暖",

    // Exothermic and endothermic reactions > table > th
    "Magnesium or zinc reacting with an acid": "鎂或鋅與酸反應",

    // Exothermic and endothermic reactions > table > td
    "Tube gets warm, gas given off": "試管變暖，有氣體放出",

    // Exothermic and endothermic reactions > table > th
    "Dissolving ammonium nitrate in water": "硝酸銨溶解在水中",

    // Exothermic and endothermic reactions > table > td
    "Solution gets cold (used in instant cold packs)": "溶液變冷（用於即棄冷敷袋）",

    // Exothermic and endothermic reactions > table > th
    "Thermal decomposition of calcium carbonate": "碳酸鈣的熱分解",

    // Exothermic and endothermic reactions > table > td
    "Needs strong, continuous heating": "需要持續強烈加熱",

    // Exothermic and endothermic reactions > table > th
    "Photosynthesis": "光合作用",

    // Exothermic and endothermic reactions > table > td
    "Needs a continuous supply of light energy": "需要持續供應光能",

    // Exothermic and endothermic reactions > table > th
    "Freezing or condensing (physical changes)": "凝固或凝結（物理變化）",

    // Exothermic and endothermic reactions > table > td
    "Energy released as particles come closer together": "粒子靠近時釋放能量",

    // Exothermic and endothermic reactions > table > th
    "Melting, boiling or evaporating": "熔化、沸騰或蒸發",

    // Exothermic and endothermic reactions > table > td
    "Energy needed to separate particles": "需要能量把粒子分開",

    // Exothermic and endothermic reactions > common mistake > p
    "“An endothermic reaction gives out cold.” Cold is not a thing that moves. In an endothermic reaction the system <em>takes in</em> energy from the surroundings, so the surroundings (the water, the beaker, your hand) lose energy and their temperature falls.": "「吸熱反應放出冷。」冷不是會移動的東西。在吸熱反應中，系統從周圍環境<em>吸收</em>能量，所以周圍環境（水、燒杯、你的手）失去能量，溫度下降。",

    // Exothermic and endothermic reactions > exam tip (shown in English + translation) > p
    "Always write the sign: −57 kJ mol<sup>−1</sup> for exothermic, <b>+</b>26 kJ mol<sup>−1</sup> for endothermic. A correct number with a missing or wrong sign normally loses the final mark. When you explain, name both the direction of energy transfer and what happens to the temperature of the surroundings.": "一定要寫出正負號：放熱寫 −57 kJ mol<sup>−1</sup>，吸熱寫 <b>+</b>26 kJ mol<sup>−1</sup>。數值正確但漏寫或寫錯正負號，通常會失去最後一分。解釋時，要說明能量轉移的方向，以及周圍環境的溫度會怎樣變化。",

    // Exothermic and endothermic reactions > data-title attribute
    "Exothermic and endothermic: quick check": "放熱與吸熱：快速測驗",

    // Energy profiles and relative stability > data-toc attribute
    "Energy profiles": "能量曲線圖",

    // Energy profiles and relative stability > h2
    "Energy profiles and relative stability": "能量曲線圖與相對穩定性",

    // Energy profiles and relative stability > p
    "Whether a reaction is exothermic or endothermic depends on the <b>relative stability</b> of the reactants and the products. Lower potential energy means more stable.": "反應是放熱還是吸熱，取決於反應物和產物的<b>相對穩定性</b>。勢能越低，越穩定。",

    // Energy profiles and relative stability > li
    "If the products are <b>more stable</b> (lower in energy) than the reactants, the difference in energy is released to the surroundings. The reaction is exothermic.": "如果產物比反應物<b>更穩定</b>（能量較低），能量的差值會釋放到周圍環境。反應是放熱的。",

    // Energy profiles and relative stability > li
    "If the products are <b>less stable</b> (higher in energy) than the reactants, energy must be absorbed from the surroundings. The reaction is endothermic.": "如果產物比反應物<b>較不穩定</b>（能量較高），就必須從周圍環境吸收能量。反應是吸熱的。",

    // Energy profiles and relative stability > p
    "An <dfn data-def=\"A diagram of potential energy (y-axis) against reaction coordinate (x-axis), showing the energy levels of reactants and products.\">energy profile</dfn> shows this as a picture. Potential energy goes up the y-axis. The x-axis is the <dfn data-def=\"The progress of the reaction from reactants to products. It is not time.\">reaction coordinate</dfn>: the progress from reactants on the left to products on the right. Δ<i>H</i> is the vertical gap between the two levels, drawn as an arrow <em>from</em> the reactants <em>to</em> the products.": "<dfn data-def=\"勢能（y 軸）對反應坐標（x 軸）的圖，顯示反應物和產物的能級。\">能量曲線圖 <span class=\"en-term\">(energy profile)</span></dfn>把這一點畫成圖像。勢能在 y 軸向上增加。x 軸是<dfn data-def=\"反應由反應物進行到產物的進度。它不是時間。\">反應坐標 <span class=\"en-term\">(reaction coordinate)</span></dfn>：由左邊的反應物到右邊的產物的進度。Δ<i>H</i> 是兩個能級之間的垂直距離，畫成一支<em>由</em>反應物<em>指向</em>產物的箭咀。",

    // Energy profiles and relative stability > data-def attribute
    "A diagram of potential energy (y-axis) against reaction coordinate (x-axis), showing the energy levels of reactants and products.": "勢能（y 軸）對反應坐標（x 軸）的圖，顯示反應物和產物的能級。",

    // Energy profiles and relative stability > data-def attribute
    "The progress of the reaction from reactants to products. It is not time.": "反應由反應物進行到產物的進度。它不是時間。",

    // Energy profiles and relative stability > widget > data-title attribute
    "Energy profile explorer": "能量曲線圖探究",

    // Energy profiles and relative stability > widget > figcaption
    "Choose a reaction or drag the slider. Watch which way the Δ<i>H</i> arrow points and which level is labelled as more stable. The energy barrier is optional: it belongs to Reactivity 2.2.": "選擇一個反應，或拖動滑桿。留意 Δ<i>H</i> 箭咀指向哪一邊，以及哪一個能級被標示為較穩定。能量障壁是可選的：它屬於 Reactivity 2.2。",

    // Energy profiles and relative stability > aria-label attribute
    "Two energy profiles. Exothermic: products are drawn lower than reactants and the delta H arrow points down from the reactant level to the product level. Endothermic: products are higher than reactants and the arrow points up.": "兩個能量曲線圖。放熱：產物畫在反應物之下，delta H 箭咀由反應物能級向下指向產物能級。吸熱：產物高於反應物，箭咀向上指。",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "potential energy": "勢能",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "reaction coordinate": "反應坐標",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "reactants": "反應物",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "products": "產物",

    // Energy profiles and relative stability > figure label
    "negative": "負",

    // Energy profiles and relative stability > figure label
    "lower energy,": "能量較低，",

    // Energy profiles and relative stability > figure label
    "more stable": "較穩定",

    // Energy profiles and relative stability > figure label
    "positive": "正",

    // Energy profiles and relative stability > figcaption
    "Δ<i>H</i> is the vertical gap between the two levels, drawn from reactants to products. Lower energy means more stable: the products are the more stable side in the exothermic reaction, the reactants in the endothermic one.": "Δ<i>H</i> 是兩個能級之間的垂直距離，由反應物畫到產物。能量越低越穩定：在放熱反應中，產物是較穩定的一方；在吸熱反應中，則是反應物。",

    // Energy profiles and relative stability > h3
    "How to sketch an energy profile": "怎樣繪畫能量曲線圖",

    // Energy profiles and relative stability > li
    "Draw and label the axes: potential energy (y) and reaction coordinate (x). Do not use “time” on the x-axis.": "畫出並標示坐標軸：勢能（y）和反應坐標（x）。x 軸不要用「時間」。",

    // Energy profiles and relative stability > li
    "Draw a short horizontal line for the reactants on the left. Label it with the formulas, or “reactants”.": "在左邊為反應物畫一條短的水平線。用化學式標示，或寫「反應物」。",

    // Energy profiles and relative stability > li
    "Draw the products on the right: <em>lower</em> for exothermic, <em>higher</em> for endothermic.": "在右邊畫產物：放熱的畫得<em>較低</em>，吸熱的畫得<em>較高</em>。",

    // Energy profiles and relative stability > li
    "Draw a vertical arrow from the reactant level to the product level. Label it Δ<i>H</i> with its sign and value if you know it.": "畫一支由反應物能級指向產物能級的垂直箭咀。如果知道數值，就把它標示為 Δ<i>H</i>，並寫上正負號和數值。",

    // Energy profiles and relative stability > common mistake > p
    "Two common slips on a sketch: drawing the products <em>above</em> the reactants for an exothermic reaction, and starting the Δ<i>H</i> arrow at the top of the hump. Δ<i>H</i> only compares the reactants with the products, so the arrow goes from one level to the other.": "繪圖時有兩個常見的錯誤：放熱反應的產物畫在反應物<em>之上</em>，以及把 Δ<i>H</i> 箭咀由「小山」頂部開始畫。Δ<i>H</i> 只是比較反應物和產物，所以箭咀應由一個能級指向另一個能級。",

    // Energy profiles and relative stability > not needed for IB > data-title attribute
    "Comes later": "稍後學習",

    // Energy profiles and relative stability > not needed for IB > p
    "You will often see a hump between the two levels. Its height, the activation energy, the transition state and the effect of a catalyst are Reactivity 2.2. In this topic you only need the relative positions of the reactants and products and the Δ<i>H</i> arrow. A hump is not wrong on your sketch, but it is not what is being tested here.": "你經常會看到兩個能級之間有一個小山。它的高度、活化能、過渡態，以及催化劑的作用，都屬於 Reactivity 2.2。在本課題中，你只需要知道反應物和產物的相對位置，以及 Δ<i>H</i> 箭咀。你的草圖畫了小山不算錯，但這裏並不考核它。",

    // Energy profiles and relative stability > h3
    "Stability is not the same as speed": "穩定性不等於速率",

    // Energy profiles and relative stability > p
    "Graphite and diamond are both pure carbon. Changing graphite into diamond is endothermic (about +1.9 kJ mol<sup>−1</sup>), so graphite is the more stable form. Diamonds still do not turn into graphite on a shelf, because that change is far too slow. “More stable” in this topic means lower in energy. How fast a reaction goes is a separate question, answered in Reactivity 2.2.": "石墨和金剛石都是純碳。把石墨變成金剛石是吸熱的（約 +1.9 kJ mol<sup>−1</sup>），所以石墨是較穩定的形態。但金剛石放在架上仍不會變成石墨，因為這個變化實在太慢。本課題中的「較穩定」指能量較低。反應進行得多快是另一個問題，會在 Reactivity 2.2 解答。",

    // Energy profiles and relative stability > data-title attribute
    "Energy profiles: quick check": "能量曲線圖：快速測驗",

    // The standard enthalpy change, ΔH⦵ > data-toc attribute
    "Standard enthalpy change": "標準焓變 ΔH⦵",

    // The standard enthalpy change, ΔH⦵ > h2
    "The standard enthalpy change, Δ<i>H</i><sup>⦵</sup>": "標準焓變 Δ<i>H</i><sup>⦵</sup>",

    // The standard enthalpy change, ΔH⦵ > p
    "Most reactions in a school laboratory happen in open containers, at the constant pressure of the air. The heat transferred at constant pressure is called the <dfn data-def=\"The heat transferred between a system and its surroundings at constant pressure. Symbol ΔH.\">enthalpy change</dfn>, Δ<i>H</i>.": "學校實驗室中，大多數反應都在敞口容器內進行，處於空氣的恆定壓強之下。在恆壓下轉移的熱稱為<dfn data-def=\"系統與周圍環境之間在恆壓下轉移的熱。符號為 ΔH。\">焓變 <span class=\"en-term\">(enthalpy change)</span></dfn>，Δ<i>H</i>。",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "The heat transferred between a system and its surroundings at constant pressure. Symbol ΔH.": "系統與周圍環境之間在恆壓下轉移的熱。符號為 ΔH。",

    // The standard enthalpy change, ΔH⦵ > p
    "The value of Δ<i>H</i> changes a little with temperature, pressure and the states of the substances. So that values can be compared, they are quoted under agreed standard conditions. The <dfn data-def=\"The heat transferred at constant pressure under standard conditions and states. Unit kJ mol-1.\">standard enthalpy change</dfn>, Δ<i>H</i><sup>⦵</sup> (said “delta H standard”), is the heat transferred at constant pressure under standard conditions and states.": "Δ<i>H</i> 的數值會隨溫度、壓強和物質的物態稍有改變。為了讓數值可以互相比較，會在協定的標準條件下列出。<dfn data-def=\"在標準條件和標準狀態下，於恆壓下轉移的熱。單位為 kJ mol-1。\">標準焓變 <span class=\"en-term\">(standard enthalpy change)</span></dfn>，Δ<i>H</i><sup>⦵</sup>（讀作「delta H standard」），是在標準條件和標準狀態下，於恆壓下轉移的熱。",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "The heat transferred at constant pressure under standard conditions and states. Unit kJ mol-1.": "在標準條件和標準狀態下，於恆壓下轉移的熱。單位為 kJ mol-1。",

    // The standard enthalpy change, ΔH⦵ > table > caption
    "Standard conditions": "標準條件",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Quantity": "量",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Standard value": "標準值",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Pressure": "壓強",

    // The standard enthalpy change, ΔH⦵ > table > td
    "<span class=\"mono\">100 kPa</span>": "<span class=\"mono\">100 kPa</span>",

    // The standard enthalpy change, ΔH⦵ > table > td
    "<span class=\"mono\">298 K</span> (25 °C). Values are quoted at this temperature.": "<span class=\"mono\">298 K</span>（25 °C）。數值是在這個溫度下列出的。",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Solutions": "溶液",

    // The standard enthalpy change, ΔH⦵ > table > td
    "Concentration of <span class=\"mono\">1 mol dm<sup>−3</sup></span>": "濃度為 <span class=\"mono\">1 mol dm<sup>−3</sup></span>",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Substances": "物質",

    // The standard enthalpy change, ΔH⦵ > table > td
    "In their standard states: the physical state they are in at 100 kPa and 298 K": "處於標準狀態：即在 100 kPa 和 298 K 下所處的物態",

    // The standard enthalpy change, ΔH⦵ > common mistake > p
    "Older books use 101.3 kPa (1 atm) as standard pressure. The IB data booklet uses <b>100 kPa</b>. Also do not mix up standard conditions (298 K) with STP for gas volumes (273 K).": "較舊的書本用 101.3 kPa（1 atm）作標準壓強。IB 數據手冊用的是 <b>100 kPa</b>。此外，不要把標準條件（298 K）和氣體體積用的 STP（273 K）混淆。",

    // The standard enthalpy change, ΔH⦵ > h3
    "Units and thermochemical equations": "單位與熱化學方程式",

    // The standard enthalpy change, ΔH⦵ > p
    "Δ<i>H</i> is given in <span class=\"unit\">kJ mol-1</span>: kilojoules per mole of reaction, for the amounts in the equation as written. An equation with its Δ<i>H</i> and state symbols is a <dfn data-def=\"A balanced equation with state symbols and the enthalpy change for the amounts shown.\">thermochemical equation</dfn>:": "Δ<i>H</i> 的單位是 <span class=\"unit\">kJ mol-1</span>：即按所寫方程式的量計算，每摩爾反應的千焦耳數。附有 Δ<i>H</i> 和物態符號的方程式稱為<dfn data-def=\"附有物態符號，並註明所示量的焓變的平衡方程式。\">熱化學方程式 <span class=\"en-term\">(thermochemical equation)</span></dfn>：",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "A balanced equation with state symbols and the enthalpy change for the amounts shown.": "附有物態符號，並註明所示量的焓變的平衡方程式。",

    // The standard enthalpy change, ΔH⦵ > p
    "<span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span> &nbsp; <span class=\"nowrap\">Δ<i>H</i> ≈ −57 kJ mol<sup>−1</sup></span>": "<span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span> &nbsp; <span class=\"nowrap\">Δ<i>H</i> ≈ −57 kJ mol<sup>−1</sup></span>",

    // The standard enthalpy change, ΔH⦵ > p
    "This says that 57 kJ is released for every mole of water formed. State symbols matter, because changing a state (for example forming steam instead of liquid water) changes the energy.": "這表示每形成 1 摩爾水，便釋放 57 kJ。物態符號很重要，因為改變物態（例如形成水蒸氣而不是液態水）會改變能量。",

    // The standard enthalpy change, ΔH⦵ > aria-label attribute
    "The thermochemical equation H plus aq plus OH minus aq gives H2O liquid with delta H standard equal to minus 57 kilojoules per mole, annotated: state symbols matter, amounts as written, per mole of reaction, and the standard symbol means 100 kilopascals, 298 kelvin and 1 mole per cubic decimetre.": "熱化學方程式：H 加 aq 加 OH 減 aq 生成液態 H2O，delta H standard 等於負 57 千焦耳每摩爾。附註：物態符號很重要，量按所寫的計算，每摩爾反應，而標準符號代表 100 千帕、298 開爾文和每立方分米 1 摩爾。",

    // The standard enthalpy change, ΔH⦵ > figure label
    "state symbols:": "物態符號：",

    // The standard enthalpy change, ΔH⦵ > figure label
    "(aq) and (l) matter": "(aq) 和 (l) 很重要",

    // The standard enthalpy change, ΔH⦵ > figure label
    "amounts as written:": "量按所寫的計算：",

    // The standard enthalpy change, ΔH⦵ > figure label
    "1 mol of water formed": "形成 1 mol 水",

    // The standard enthalpy change, ΔH⦵ > figure label
    "per mole of reaction": "每摩爾反應",

    // The standard enthalpy change, ΔH⦵ > figure label
    "⦵ means standard: 100 kPa, 298 K, solutions at 1 mol dm⁻³,": "⦵ 表示標準：100 kPa、298 K，溶液為 1 mol dm⁻³，",

    // The standard enthalpy change, ΔH⦵ > figure label
    "substances in their standard states": "物質處於標準狀態",

    // The standard enthalpy change, ΔH⦵ > figcaption
    "What a standard enthalpy change tells you. Δ<i>H</i> goes with the equation exactly as it is written, so changing a coefficient or a state symbol changes the number.": "標準焓變告訴你甚麼。Δ<i>H</i> 與所寫的方程式完全對應，所以改變系數或物態符號，數值也會改變。",

    // The standard enthalpy change, ΔH⦵ > exam tip (shown in English + translation) > p
    "Energy for one experiment is in <span class=\"unit\">kJ</span>; an enthalpy change is in <span class=\"unit\">kJ mol-1</span>. Giving Δ<i>H</i> without “per mole” is a real error, not a style point.": "一次實驗的能量以 <span class=\"unit\">kJ</span> 表示；焓變則以 <span class=\"unit\">kJ mol-1</span> 表示。寫 Δ<i>H</i> 而不寫「每摩爾」是真正的錯誤，不只是格式問題。",

    // The standard enthalpy change, ΔH⦵ > data-title attribute
    "Standard enthalpy change: quick check": "標準焓變：快速測驗",

    // Calorimetry: ΔH from a temperature change > data-toc attribute
    "Calorimetry": "量熱法",

    // Calorimetry: ΔH from a temperature change > h2
    "Calorimetry: Δ<i>H</i> from a temperature change": "量熱法：由溫度變化求 Δ<i>H</i>",

    // Calorimetry: ΔH from a temperature change > p
    "The guide says that Δ<i>H</i><sup>⦵</sup> can be determined from the change in temperature of a pure substance. In practice that substance is water, or a dilute solution that behaves like water. You carry out the reaction so that its energy goes into a known mass of water, measure the temperature change, and work back to the reaction. This is <dfn data-def=\"Measuring the heat transferred in a reaction from the temperature change of a known mass of water or solution.\">calorimetry</dfn>.": "指南指出，Δ<i>H</i><sup>⦵</sup> 可以由純物質的溫度變化測定。實際上，這種物質是水，或表現與水相近的稀溶液。你進行反應，使反應的能量進入已知質量的水中，量度溫度變化，再倒推回反應。這就是<dfn data-def=\"由已知質量的水或溶液的溫度變化，量度反應中轉移的熱。\">量熱法 <span class=\"en-term\">(calorimetry)</span></dfn>。",

    // Calorimetry: ΔH from a temperature change > data-def attribute
    "Measuring the heat transferred in a reaction from the temperature change of a known mass of water or solution.": "由已知質量的水或溶液的溫度變化，量度反應中轉移的熱。",

    // Calorimetry: ΔH from a temperature change > aria-label attribute
    "Two pieces of calorimetry apparatus. Left, a coffee-cup calorimeter: an insulated cup holding solution, with a lid, a thermometer and a stirrer. Right, a spirit burner heating water in a metal can with a thermometer in the water; the burner is weighed before and after.": "兩套量熱法儀器。左邊是咖啡杯量熱器：一個有蓋的隔熱杯，盛着溶液，附有溫度計和攪拌棒。右邊是酒精燈，加熱金屬罐中的水，水中放有溫度計；燈在前後都要稱重。",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > widget > data-title attribute
    "Coffee-cup calorimeter": "咖啡杯量熱器",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "thermometer": "溫度計",

    // Calorimetry: ΔH from a temperature change > figure label
    "stirrer": "攪拌棒",

    // Calorimetry: ΔH from a temperature change > figure label
    "lid": "杯蓋",

    // Calorimetry: ΔH from a temperature change > figure label
    "solution": "溶液",

    // Calorimetry: ΔH from a temperature change > figure label
    "insulated cup": "隔熱杯",

    // Calorimetry: ΔH from a temperature change > figure label
    "Spirit burner and can": "酒精燈和金屬罐",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "metal can": "金屬罐",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "water": "水",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "flame": "火焰",

    // Calorimetry: ΔH from a temperature change > figure label
    "ethanol": "乙醇",

    // Calorimetry: ΔH from a temperature change > figure label
    "weigh before": "燃燒前",

    // Calorimetry: ΔH from a temperature change > figure label
    "and after": "和燃燒後稱重",

    // Calorimetry: ΔH from a temperature change > figcaption
    "Left: for reactions in solution, the temperature rise is measured in the solution itself. Right: for a fuel, the burner heats a known mass of water and the fuel burned is found from the loss in mass.": "左：對於溶液中的反應，直接在溶液中量度升溫。右：對於燃料，酒精燈加熱已知質量的水，而燃燒掉的燃料量則由質量的減少求得。",

    // Calorimetry: ΔH from a temperature change > h3
    "Two equations, two steps": "兩條方程式，兩個步驟",

    // Calorimetry: ΔH from a temperature change > p
    "Step 1: the heat gained by the water.": "步驟 1：水所得到的熱。",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "heat transferred to the water <span class=\"unit\">J</span>": "轉移到水的熱 <span class=\"unit\">J</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "mass of the water or solution that changes temperature <span class=\"unit\">g</span>": "溫度有改變的水或溶液的質量 <span class=\"unit\">g</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g-1 K-1</span>": "水的比熱容量，4.18 <span class=\"unit\">J g-1 K-1</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "temperature change, final − initial <span class=\"unit\">K</span>": "溫度變化，終值 − 初值 <span class=\"unit\">K</span>",

    // Calorimetry: ΔH from a temperature change > p
    "Step 2: the enthalpy change per mole of reaction.": "步驟 2：每摩爾反應的焓變。",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "enthalpy change of the reaction <span class=\"unit\">kJ mol-1</span>": "反應的焓變 <span class=\"unit\">kJ mol-1</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "heat from step 1, converted to <span class=\"unit\">kJ</span>": "步驟 1 的熱，換算成 <span class=\"unit\">kJ</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "amount of the substance that reacts completely (the limiting reactant), or of the fuel burned <span class=\"unit\">mol</span>": "完全反應的物質的量（限量反應物），或燃燒掉的燃料的量 <span class=\"unit\">mol</span>",

    // Calorimetry: ΔH from a temperature change > p
    "The minus sign is there because <i>Q</i> is the heat gained by the <em>surroundings</em>, and Δ<i>H</i> is about the <em>system</em>. If the water warms up, Δ<i>T</i> and <i>Q</i> are positive, so Δ<i>H</i> comes out negative: exothermic. If the water cools, Δ<i>T</i> and <i>Q</i> are negative, so Δ<i>H</i> is positive: endothermic.": "有負號，是因為 <i>Q</i> 是<em>周圍環境</em>得到的熱，而 Δ<i>H</i> 是關於<em>系統</em>的。如果水變暖，Δ<i>T</i> 和 <i>Q</i> 是正的，所以 Δ<i>H</i> 算出來是負的：放熱。如果水變冷，Δ<i>T</i> 和 <i>Q</i> 是負的，所以 Δ<i>H</i> 是正的：吸熱。",

    // Calorimetry: ΔH from a temperature change > data booklet note > p
    "The equation <i>Q</i> = <i>mc</i>Δ<i>T</i> and the specific heat capacity of water, <span class=\"mono\">4.18 J g<sup>−1</sup> K<sup>−1</sup></span>, are in the data booklet. Use 4.18, not 4.184. Δ<i>H</i> = −<i>Q</i>/<i>n</i> is named in the guide’s learning outcome, and it is not confirmed as printed in the booklet, so learn it.": "方程式 <i>Q</i> = <i>mc</i>Δ<i>T</i> 和水的比熱容量 <span class=\"mono\">4.18 J g<sup>−1</sup> K<sup>−1</sup></span> 都在數據手冊中。用 4.18，不要用 4.184。Δ<i>H</i> = −<i>Q</i>/<i>n</i> 在指南的學習成果中有提到，但並不確定手冊有印出，所以要記住。",

    // Calorimetry: ΔH from a temperature change > key idea > p
    "A temperature <em>change</em> is the same number in K and in °C. A rise from 20.0 °C to 30.0 °C is a rise of 10.0 K. Never add 273 to Δ<i>T</i>.": "溫度的<em>變化</em>在 K 和 °C 中是同一個數。由 20.0 °C 升至 30.0 °C，是升了 10.0 K。千萬不要在 Δ<i>T</i> 上加 273。",

    // Calorimetry: ΔH from a temperature change > h3
    "What goes into <i>m</i> and <i>n</i>": "<i>m</i> 和 <i>n</i> 應填入甚麼",

    // Calorimetry: ΔH from a temperature change > li
    "<b><i>m</i> is the mass of the liquid that is heated</b>: the water in the can for a fuel, or the whole solution in the cup. Mixing 25.0 cm<sup>3</sup> with 25.0 cm<sup>3</sup> gives 50.0 g of solution. It is not the mass of the fuel, and it is not the mass of one solution only.": "<b><i>m</i> 是被加熱的液體的質量</b>：燃料的話，是罐中的水；在杯中的話，是整個溶液。把 25.0 cm<sup>3</sup> 和 25.0 cm<sup>3</sup> 混合，得到 50.0 g 溶液。它不是燃料的質量，也不是只其中一種溶液的質量。",

    // Calorimetry: ΔH from a temperature change > li
    "<b><i>n</i> is the amount that reacts completely.</b> For a fuel, it is the mass burned (mass before − mass after) divided by its molar mass. For solutions, it is the limiting reactant, not the one in excess.": "<b><i>n</i> 是完全反應的量。</b>燃料的話，是燃燒掉的質量（燃燒前質量 − 燃燒後質量）除以它的摩爾質量。溶液的話，是限量反應物，而不是過量的那一種。",

    // Calorimetry: ΔH from a temperature change > table > caption
    "Standard assumptions in solution calorimetry": "溶液量熱法的標準假設",

    // Calorimetry: ΔH from a temperature change > table > th
    "Assumption": "假設",

    // Calorimetry: ΔH from a temperature change > table > th
    "Why it is needed": "為何需要",

    // Calorimetry: ΔH from a temperature change > table > th
    "Density of the solution is 1.00 g cm<sup>−3</sup>": "溶液的密度為 1.00 g cm<sup>−3</sup>",

    // Calorimetry: ΔH from a temperature change > table > td
    "Turns a volume in cm<sup>3</sup> into a mass in g": "把以 cm<sup>3</sup> 計的體積變成以 g 計的質量",

    // Calorimetry: ΔH from a temperature change > table > th
    "Specific heat capacity of the solution = that of water": "溶液的比熱容量 = 水的比熱容量",

    // Calorimetry: ΔH from a temperature change > table > td
    "Lets you use 4.18 J g<sup>−1</sup> K<sup>−1</sup>": "讓你可以使用 4.18 J g<sup>−1</sup> K<sup>−1</sup>",

    // Calorimetry: ΔH from a temperature change > table > th
    "All the heat goes into (or comes from) the solution": "所有熱都進入（或來自）溶液",

    // Calorimetry: ΔH from a temperature change > table > td
    "Ignores the cup, the thermometer and any heat lost to the air": "忽略杯、溫度計和任何散失到空氣的熱",

    // Calorimetry: ΔH from a temperature change > table > th
    "The reaction is complete": "反應進行完全",

    // Calorimetry: ΔH from a temperature change > table > td
    "So <i>n</i> is the full amount of the limiting reactant": "所以 <i>n</i> 是限量反應物的全部量",

    // Calorimetry: ΔH from a temperature change > aria-label attribute
    "Flow chart of the calorimetry calculation. The mass heated, the temperature change and the specific heat capacity give Q equals m c delta T. The amount in moles of the limiting reactant or fuel burned is divided into minus Q to give delta H.": "量熱法計算的流程圖。被加熱的質量、溫度變化和比熱容量，得出 Q 等於 m c delta T。把負 Q 除以限量反應物或燃燒掉的燃料的物質的量（以摩爾計），得出 delta H。",

    // Calorimetry: ΔH from a temperature change > figure label
    "mass heated": "被加熱的質量",

    // Calorimetry: ΔH from a temperature change > figure label
    "final − initial": "終值 − 初值",

    // Calorimetry: ΔH from a temperature change > figure label
    "Q = mcΔT": "Q = mcΔT",

    // Calorimetry: ΔH from a temperature change > figure label
    "joules, then ÷ 1000 for kJ": "焦耳，再 ÷ 1000 換成 kJ",

    // Calorimetry: ΔH from a temperature change > figure label
    "n / mol": "n / mol",

    // Calorimetry: ΔH from a temperature change > figure label
    "limiting reactant": "限量反應物",

    // Calorimetry: ΔH from a temperature change > figure label
    "kJ mol⁻¹, with its sign": "kJ mol⁻¹，連同正負號",

    // Calorimetry: ΔH from a temperature change > figure label
    "Temperature rises: Q is positive, so ΔH is negative.": "溫度上升：Q 為正，所以 ΔH 為負。",

    // Calorimetry: ΔH from a temperature change > figure label
    "Temperature falls: Q is negative, so ΔH is positive.": "溫度下降：Q 為負，所以 ΔH 為正。",

    // Calorimetry: ΔH from a temperature change > figcaption
    "The two equations as a route map. Every line of working in a calorimetry question fills one of these boxes.": "兩條方程式就像一幅路線圖。量熱法題目中的每一行運算，都是填入這些方格的其中一格。",

    // Calorimetry: ΔH from a temperature change > worked example > h3
    "Enthalpy change of neutralization": "中和焓變",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "40.0 cm<sup>3</sup> of 1.50 mol dm<sup>−3</sup> nitric acid is added to 40.0 cm<sup>3</sup> of 1.50 mol dm<sup>−3</sup> potassium hydroxide in a polystyrene cup. The temperature rises by 10.1 °C.": "在聚苯乙烯杯中，把 40.0 cm<sup>3</sup> 1.50 mol dm<sup>−3</sup> 硝酸加入 40.0 cm<sup>3</sup> 1.50 mol dm<sup>−3</sup> 氫氧化鉀中。溫度上升 10.1 °C。",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "<span class=\"chem\">HNO3(aq) + KOH(aq) -&gt; KNO3(aq) + H2O(l)</span>": "<span class=\"chem\">HNO3(aq) + KOH(aq) -&gt; KNO3(aq) + H2O(l)</span>",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Calculate the enthalpy change of reaction, in kJ mol<sup>−1</sup>. Assume the solution has a density of 1.00 g cm<sup>−3</sup> and the specific heat capacity of water.": "計算該反應的焓變，以 kJ mol<sup>−1</sup> 表示。假設溶液的密度為 1.00 g cm<sup>−3</sup>，比熱容量與水相同。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the mass that is heated": "求被加熱的質量",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Both solutions end up in the cup, so the whole 80.0 cm<sup>3</sup> warms up.": "兩種溶液最終都在杯中，所以整個 80.0 cm<sup>3</sup> 都會升溫。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Calculate Q": "計算 Q",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "A rise of 10.1 °C is a rise of 10.1 K.": "升溫 10.1 °C 即是升溫 10.1 K。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the amount that reacts": "求反應的量",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The acid and the alkali react 1 : 1 and are present in equal amounts, so 0.0600 mol of water forms.": "酸和鹼以 1 : 1 反應，而且量相等，所以形成 0.0600 mol 水。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Divide and add the sign": "相除，並加上正負號",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The water warmed up, so the reaction is exothermic and Δ<i>H</i> is negative.": "水變暖了，所以反應是放熱的，Δ<i>H</i> 為負。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Round to the data": "按數據取捨位數",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The data have 3 significant figures.": "數據有 3 位有效數字。",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "−56.3 kJ mol<sup>−1</sup>": "−56.3 kJ mol<sup>−1</sup>",

    // Calorimetry: ΔH from a temperature change > try it > p
    "Excess zinc powder is added to 50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> copper(II) sulfate solution. The highest temperature, corrected for heat loss, is 9.8 °C above the starting temperature. <span class=\"chem\">Zn(s) + CuSO4(aq) -&gt; ZnSO4(aq) + Cu(s)</span>. Calculate Δ<i>H</i>, in kJ mol<sup>−1</sup>.": "把過量鋅粉加入 50.0 cm<sup>3</sup> 0.200 mol dm<sup>−3</sup> 硫酸銅(II)溶液中。經熱損失修正後的最高溫度，比起始溫度高 9.8 °C。<span class=\"chem\">Zn(s) + CuSO4(aq) -&gt; ZnSO4(aq) + Cu(s)</span>。計算 Δ<i>H</i>，以 kJ mol<sup>−1</sup> 表示。",

    // Calorimetry: ΔH from a temperature change > try it > li
    "The solution is 50.0 cm<sup>3</sup>, so <i>m</i> = 50.0 g. The zinc is in excess, so the copper(II) sulfate is the limiting reactant.": "溶液為 50.0 cm<sup>3</sup>，所以 <i>m</i> = 50.0 g。鋅過量，所以硫酸銅(II)是限量反應物。",

    // Calorimetry: ΔH from a temperature change > try it > li
    "<i>Q</i> = 50.0 × 4.18 × 9.8 J. <i>n</i> = 0.200 × 0.0500 mol. Then Δ<i>H</i> = −<i>Q</i>/<i>n</i>, with <i>Q</i> in kJ.": "<i>Q</i> = 50.0 × 4.18 × 9.8 J。<i>n</i> = 0.200 × 0.0500 mol。然後 Δ<i>H</i> = −<i>Q</i>/<i>n</i>，其中 <i>Q</i> 以 kJ 計。",

    // Calorimetry: ΔH from a temperature change > try it > p
    "<strong>−205 kJ mol<sup>−1</sup></strong>. The sign is negative because the solution warmed up.": "<strong>−205 kJ mol<sup>−1</sup></strong>。正負號為負，是因為溶液變暖了。",

    // Calorimetry: ΔH from a temperature change > h3
    "Combustion of a fuel": "燃料的燃燒",

    // Calorimetry: ΔH from a temperature change > p
    "To measure the enthalpy change of combustion of a liquid fuel, a spirit burner heats water in a metal can. You weigh the burner before and after, and record the temperature rise of the water.": "要量度液體燃料的燃燒焓變，可用酒精燈加熱金屬罐中的水。你在燃燒前後為酒精燈稱重，並記錄水的升溫。",

    // Calorimetry: ΔH from a temperature change > worked example > data-kicker attribute
    "Worked example 2": "例題 2",

    // Calorimetry: ΔH from a temperature change > worked example > h3
    "Enthalpy change of combustion of ethanol": "乙醇的燃燒焓變",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "A spirit burner containing ethanol, <span class=\"chem\">C2H5OH</span>, heats 150.0 g of water. The burner loses 0.690 g and the water temperature rises by 21.4 °C. Calculate the enthalpy change of combustion of ethanol from these data.": "一盞盛有乙醇 <span class=\"chem\">C2H5OH</span> 的酒精燈，加熱 150.0 g 水。酒精燈減輕了 0.690 g，水溫上升 21.4 °C。根據這些數據，計算乙醇的燃燒焓變。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Calculate Q for the water": "計算水的 Q",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "<i>m</i> is the water, not the ethanol.": "<i>m</i> 是水，不是乙醇。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the amount of ethanol burned": "求燃燒掉的乙醇的量",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "This time <i>n</i> comes from the mass of fuel used. <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 2(12.01) + 6(1.01) + 16.00 = 46.08 g mol<sup>−1</sup>.": "這次 <i>n</i> 由用掉的燃料質量求得。<i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 2(12.01) + 6(1.01) + 16.00 = 46.08 g mol<sup>−1</sup>。",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Burning is exothermic, so the sign is negative.": "燃燒是放熱的，所以正負號為負。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Round and compare": "取捨位數並比較",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Three significant figures. A literature value is about −1367 kJ mol<sup>−1</sup>, so a lot of heat did not reach the water.": "三位有效數字。文獻值約為 −1367 kJ mol<sup>−1</sup>，所以有很多熱沒有傳到水中。",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "−896 kJ mol<sup>−1</sup> (much less exothermic than the literature value, because of heat loss and incomplete combustion)": "−896 kJ mol<sup>−1</sup>（放熱程度遠小於文獻值，原因是熱損失和不完全燃燒）",

    // Calorimetry: ΔH from a temperature change > try it > p
    "5.00 g of ammonium nitrate, <span class=\"chem\">NH4NO3</span> (<i>M</i> = 80.06 g mol<sup>−1</sup>), dissolves in 50.0 g of water. The temperature falls from 21.5 °C to 14.0 °C. Taking <i>m</i> as the mass of water, calculate Δ<i>H</i> for dissolving, in kJ mol<sup>−1</sup>. Include the sign.": "5.00 g 硝酸銨 <span class=\"chem\">NH4NO3</span>（<i>M</i> = 80.06 g mol<sup>−1</sup>）溶解在 50.0 g 水中。溫度由 21.5 °C 降至 14.0 °C。取 <i>m</i> 為水的質量，計算溶解的 Δ<i>H</i>，以 kJ mol<sup>−1</sup> 表示。要寫出正負號。",

    // Calorimetry: ΔH from a temperature change > try it > li
    "Δ<i>T</i> = final − initial is negative here, so <i>Q</i> for the water is negative.": "Δ<i>T</i> = 終值 − 初值，這裏是負的，所以水的 <i>Q</i> 是負的。",

    // Calorimetry: ΔH from a temperature change > try it > li
    "<i>Q</i> = 50.0 × 4.18 × (−7.5) J. <i>n</i> = 5.00 ÷ 80.06 mol. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: two minus signs make a positive.": "<i>Q</i> = 50.0 × 4.18 × (−7.5) J。<i>n</i> = 5.00 ÷ 80.06 mol。Δ<i>H</i> = −<i>Q</i>/<i>n</i>：兩個負號相乘得正。",

    // Calorimetry: ΔH from a temperature change > try it > p
    "<strong>+25.1 kJ mol<sup>−1</sup></strong>: endothermic, as the temperature fall shows. (+25 is also fine, since Δ<i>T</i> has 2 significant figures.)": "<strong>+25.1 kJ mol<sup>−1</sup></strong>：吸熱，與溫度下降相符。（答 +25 也可以，因為 Δ<i>T</i> 有 2 位有效數字。）",

    // Calorimetry: ΔH from a temperature change > common mistake > p
    "The four classic slips: using the mass of the fuel or solid as <i>m</i>; dividing by the amount of the reactant in excess; forgetting to change J to kJ (an answer 1000 times too big); and leaving off the sign.": "四個典型的失誤：用燃料或固體的質量作 <i>m</i>；除以過量反應物的量；忘記把 J 換成 kJ（答案大了 1000 倍）；以及漏寫正負號。",

    // Calorimetry: ΔH from a temperature change > h3
    "Changing the amounts: a reasoning shortcut": "改變量：一個推理捷徑",

    // Calorimetry: ΔH from a temperature change > p
    "For a neutralization in a cup, Δ<i>T</i> depends on the heat released <em>per gram of solution</em>.": "對於杯中的中和反應，Δ<i>T</i> 取決於<em>每克溶液</em>釋放的熱。",

    // Calorimetry: ΔH from a temperature change > li
    "Double the volumes of both solutions, same concentrations: twice the heat, but twice the mass to warm. <b>Δ<i>T</i> stays the same.</b>": "兩種溶液的體積都加倍，濃度不變：熱加倍，但要加熱的質量也加倍。<b>Δ<i>T</i> 不變。</b>",

    // Calorimetry: ΔH from a temperature change > li
    "Double the concentrations, same volumes: twice the heat, same mass. <b>Δ<i>T</i> doubles.</b>": "濃度加倍，體積不變：熱加倍，質量不變。<b>Δ<i>T</i> 加倍。</b>",

    // Calorimetry: ΔH from a temperature change > li
    "In every case Δ<i>H</i>, in kJ mol<sup>−1</sup>, stays the same. It is a property of the reaction, not of the experiment.": "無論哪一種情況，以 kJ mol<sup>−1</sup> 計的 Δ<i>H</i> 都不變。它是反應的性質，不是實驗的性質。",

    // Calorimetry: ΔH from a temperature change > data-title attribute
    "Calorimetry calculations: quick check": "量熱法計算：快速測驗",

    // Heat loss, the cooling-curve correction and evaluation > data-toc attribute
    "Heat loss and evaluation": "熱損失與評估",

    // Heat loss, the cooling-curve correction and evaluation > h2
    "Heat loss, the cooling-curve correction and evaluation": "熱損失、冷卻曲線修正與評估",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Calorimetry values are almost always smaller than literature values. The reason is heat loss: while the reaction is still releasing energy, some of it is already leaking out to the cup, the thermometer and the air. By the time the reading peaks, the mixture has lost heat it will never show you.": "量熱法的數值幾乎總是比文獻值小。原因是熱損失：反應仍在釋放能量時，部分能量已經漏到杯、溫度計和空氣中。到了讀數達到最高點時，混合物已經損失了一些熱，而你永遠看不到這部分熱。",

    // Heat loss, the cooling-curve correction and evaluation > p
    "For reactions in solution there is a good fix. Take readings for a few minutes <em>before</em> mixing to get a steady starting temperature. Mix, then keep reading every 30 s for several minutes. Plot temperature against time. Draw a line of best fit through the cooling part after the peak and <b>extrapolate it back to the time of mixing</b>. The extrapolated value estimates the temperature the mixture would have reached if the reaction had been instant and no heat had been lost.": "對於溶液中的反應，有一個好的補救方法。在混合<em>之前</em>先讀數幾分鐘，得到穩定的起始溫度。混合後，每 30 s 讀數一次，持續幾分鐘。把溫度對時間作圖。在最高點後的冷卻部分畫一條最佳擬合線，並<b>把它向後外推到混合的時間</b>。外推所得的數值，估計了假如反應瞬間完成而且沒有熱損失，混合物會達到的溫度。",

    // Heat loss, the cooling-curve correction and evaluation > widget > figcaption
    "Choose an experiment, the amounts and the calorimeter. Readings are taken every 30 s with a thermometer read to 0.1 °C, so each run scatters a little. Compare the open beaker with the lidded cup, and compare Δ<i>H</i> from the highest (or lowest) reading with Δ<i>H</i> from the extrapolation. The model Δ<i>H</i> values are approximate literature values.": "選擇一項實驗、用量和量熱器。每隔 30 s 用讀數至 0.1 °C 的溫度計讀數，所以每次實驗的結果都會略有分散。比較敞口燒杯和有蓋的杯，並比較由最高（或最低）讀數求得的 Δ<i>H</i> 和由外推求得的 Δ<i>H</i>。模型的 Δ<i>H</i> 值是近似的文獻值。",

    // Heat loss, the cooling-curve correction and evaluation > exam tip (shown in English + translation) > p
    "On a temperature–time graph, draw a straight line through the points <em>after</em> the peak and extend it back to the time of mixing. Read Δ<i>T</i> as the extrapolated value minus the steady starting temperature. Say which value you used: markschemes credit the extrapolated Δ<i>T</i>.": "在溫度–時間圖上，通過最高點<em>之後</em>的各點畫一條直線，並把它向後延伸到混合的時間。Δ<i>T</i> 取外推值減去穩定的起始溫度。要說明你用的是哪一個值：評分準則給分的是外推所得的 Δ<i>T</i>。",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Endothermic reactions": "吸熱反應",

    // Heat loss, the cooling-curve correction and evaluation > p
    "The same idea works in reverse. The solution cools, then slowly warms back up as it gains heat from the room. Extrapolate the warming line back to the time of mixing to find the lowest temperature it would have reached without that heat gain.": "同樣的想法反過來也適用。溶液先變冷，然後因為從室內吸熱而慢慢回暖。把回暖的線向後外推到混合的時間，就可以求出假如沒有這種得熱，溶液會達到的最低溫度。",

    // Heat loss, the cooling-curve correction and evaluation > aria-label attribute
    "A spirit burner heating a metal can of water. A thick solid arrow from the flame into the water is the heat counted in Q. Dashed arrows show heat lost to the air around the flame, to the air around the can, and into the can and thermometer. Two notes: soot means incomplete combustion, and evaporation of fuel overstates the amount burned.": "一盞酒精燈加熱盛水的金屬罐。一支粗實線箭咀由火焰指向水，代表計入 Q 的熱。虛線箭咀顯示熱損失到火焰周圍的空氣、罐周圍的空氣，以及進入罐和溫度計。兩項附註：煙炱表示不完全燃燒，燃料蒸發會使燃燒掉的量被高估。",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "into the water: this is Q": "進入水：這就是 Q",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "to the air": "散失到空氣",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "around the flame": "火焰周圍",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "around the can": "罐周圍",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "warms the can and": "使罐和",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "Soot on the can: incomplete combustion, less energy released": "罐上有煙炱：不完全燃燒，釋放的能量較少",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "Fuel evaporating from the wick: mass loss overstates n": "燃料從燈芯蒸發：質量減少使 n 被高估",

    // Heat loss, the cooling-curve correction and evaluation > figcaption
    "Only the solid arrow is counted in <i>Q</i> = <i>mc</i>Δ<i>T</i>. Everything that leaks away, and any fuel that did not burn, makes the measured |Δ<i>H</i>| too small.": "只有實線箭咀計入 <i>Q</i> = <i>mc</i>Δ<i>T</i>。所有漏走的熱，以及沒有燃燒的燃料，都會令量度所得的 |Δ<i>H</i>| 偏小。",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Why the measured value is too small, and what to do": "量度值為何偏小，以及怎樣改善",

    // Heat loss, the cooling-curve correction and evaluation > table > caption
    "Sources of error in calorimetry": "量熱法的誤差來源",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Source of error": "誤差來源",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Effect on |Δ<i>H</i>|": "對 |Δ<i>H</i>| 的影響",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Improvement": "改善方法",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Heat lost to the air, cup and thermometer": "熱損失到空氣、杯和溫度計",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Δ<i>T</i> too small, so |Δ<i>H</i>| too small": "Δ<i>T</i> 偏小，所以 |Δ<i>H</i>| 偏小",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Insulated cup with a lid; extrapolate a temperature–time graph": "使用有蓋的隔熱杯；把溫度–時間圖外推",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Spirit burner: heat lost to the air around the flame and can": "酒精燈：熱損失到火焰和罐周圍的空氣",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Much of the heat never reaches the water, so |Δ<i>H</i>| too small": "大部分熱沒有傳到水中，所以 |Δ<i>H</i>| 偏小",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Draught shield; lid on the can; flame close to the can; stir the water": "使用擋風罩；給罐加蓋；火焰靠近罐；攪拌水",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Incomplete combustion (soot on the can)": "不完全燃燒（罐上有煙炱）",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Less energy released per mole burned, so |Δ<i>H</i>| too small": "每燃燒 1 摩爾釋放的能量較少，所以 |Δ<i>H</i>| 偏小",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Good supply of air; a soot layer also insulates the can": "供應充足的空氣；煙炱層還會使罐隔熱",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Fuel evaporates from the wick": "燃料從燈芯蒸發",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Mass loss includes fuel that did not burn, so <i>n</i> too big and |Δ<i>H</i>| too small": "質量減少包括了沒有燃燒的燃料，所以 <i>n</i> 偏大，|Δ<i>H</i>| 偏小",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Put the cap on the burner as soon as it is put out; weigh straight away": "熄火後立即蓋上燈帽；立即稱重",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Solution assumed to have <i>c</i> and density of water": "假設溶液的 <i>c</i> 和密度與水相同",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Small error, either way": "誤差很小，偏高偏低皆有可能",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Accepted simplification; use dilute solutions": "這是可接受的簡化；使用稀溶液",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Heat loss is a <b>systematic</b> error: it always pushes the result the same way, so repeating the experiment does not remove it. The scatter of the thermometer readings is a <b>random</b> error: averaging repeats reduces it.": "熱損失是<b>系統</b>誤差：它總是把結果推向同一方向，所以重複實驗並不能消除它。溫度計讀數的分散是<b>隨機</b>誤差：把重複的結果取平均可以減少它。",

    // Heat loss, the cooling-curve correction and evaluation > common mistake > p
    "“Human error” or “heat loss” on its own earns little. Say what is lost, where it goes, which way it moves the result, and give an improvement that tackles that cause.": "只寫「人為錯誤」或「熱損失」，得分很少。要說明損失了甚麼、去了哪裏、把結果推向哪一個方向，並提出針對該原因的改善方法。",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Uncertainty in Δ<i>T</i>": "Δ<i>T</i> 的不確定度",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Δ<i>T</i> is the difference of two readings, so their absolute uncertainties add. With a thermometer read to ±0.1 °C, readings of 21.3 °C and 29.8 °C give Δ<i>T</i> = 8.5 ± 0.2 K, a percentage uncertainty of 0.2 ÷ 8.5 × 100 = 2.4 %. A bigger Δ<i>T</i> (more concentrated solutions) makes this percentage smaller.": "Δ<i>T</i> 是兩個讀數的差，所以它們的絕對不確定度要相加。溫度計讀數至 ±0.1 °C，讀數 21.3 °C 和 29.8 °C 得出 Δ<i>T</i> = 8.5 ± 0.2 K，百分不確定度為 0.2 ÷ 8.5 × 100 = 2.4 %。較大的 Δ<i>T</i>（較濃的溶液）會使這個百分數較小。",

    // Heat loss, the cooling-curve correction and evaluation > aria-label attribute
    "Temperature against time graph. The temperature is steady at 20.6 degrees Celsius until mixing at 3.0 minutes, peaks at 27.9 at 4.0 minutes and then cools by 0.3 degrees per minute. A dashed line through the cooling readings is extended back to 3.0 minutes, where it reads 28.2, giving a corrected temperature change of 7.6 kelvin instead of 7.3.": "溫度對時間的圖。溫度在 20.6 攝氏度保持穩定，直至 3.0 分鐘混合；在 4.0 分鐘達到最高點 27.9，其後每分鐘冷卻 0.3 度。一條穿過冷卻讀數的虛線向後延伸到 3.0 分鐘，在該處讀數為 28.2，得出修正後的溫度變化為 7.6 開爾文，而不是 7.3。",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "time / min": "時間 / min",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "temperature / °C": "溫度 / °C",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "mixed": "混合",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "extrapolated": "外推",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "highest reading: 27.9": "最高讀數：27.9",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "(ΔT would be only 7.3 K)": "（ΔT 只會是 7.3 K）",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "extrapolate the cooling": "把冷卻線",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "line back to the time": "向後外推到",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "of mixing": "混合的時間",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "steady start 20.6": "穩定起始值 20.6",

    // Heat loss, the cooling-curve correction and evaluation > figcaption
    "The data from the “Try it” below. The dashed line through the cooling readings, extended back to the time of mixing, gives the corrected Δ<i>T</i>.": "下面「試一試」的數據。穿過冷卻讀數、並向後延伸到混合時間的虛線，得出修正後的 Δ<i>T</i>。",

    // Heat loss, the cooling-curve correction and evaluation > try it > p
    "A solution is steady at 20.6 °C. The reagents are mixed at 3.0 min. Readings after mixing: 4.0 min 27.9 °C (the highest), 5.0 min 27.6 °C, 6.0 min 27.3 °C, 7.0 min 27.0 °C, 8.0 min 26.7 °C. Extrapolate the cooling back to 3.0 min and find the corrected Δ<i>T</i>.": "某溶液穩定在 20.6 °C。在 3.0 min 把試劑混合。混合後的讀數：4.0 min 27.9 °C（最高）、5.0 min 27.6 °C、6.0 min 27.3 °C、7.0 min 27.0 °C、8.0 min 26.7 °C。把冷卻線外推回 3.0 min，求出修正後的 Δ<i>T</i>。",

    // Heat loss, the cooling-curve correction and evaluation > try it > li
    "From 5.0 min onwards the temperature falls by the same amount each minute. How much?": "從 5.0 min 起，溫度每分鐘下降的幅度相同。是多少？",

    // Heat loss, the cooling-curve correction and evaluation > try it > li
    "It falls 0.3 °C per minute. Go back from 27.6 °C at 5.0 min to 3.0 min: add 2 × 0.3 °C. Then subtract 20.6 °C.": "每分鐘下降 0.3 °C。從 5.0 min 的 27.6 °C 回推到 3.0 min：加上 2 × 0.3 °C。然後減去 20.6 °C。",

    // Heat loss, the cooling-curve correction and evaluation > try it > maths line
    "extrapolated temperature at 3.0 min = 27.6 + 2 × 0.3 = 28.2 °C": "3.0 min 的外推溫度 = 27.6 + 2 × 0.3 = 28.2 °C",

    // Heat loss, the cooling-curve correction and evaluation > try it > p
    "<strong>7.6 K</strong>, compared with 7.3 K from the highest reading alone.": "<strong>7.6 K</strong>，而單用最高讀數得出的是 7.3 K。",

    // Heat loss, the cooling-curve correction and evaluation > not needed for IB > p
    "The heat absorbed by the calorimeter itself (a “calorimeter constant”), bomb calorimetry and the difference between Δ<i>H</i> and Δ<i>U</i> are not in the guide. In this topic <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water only. Named experiments (neutralization, displacement, dissolving, combustion) are contexts for practice, not a list to memorize.": "量熱器本身吸收的熱（「量熱器常數」）、彈式量熱法，以及 Δ<i>H</i> 和 Δ<i>U</i> 的分別，都不在指南之內。在本課題中，<i>Q</i> = <i>mc</i>Δ<i>T</i> 只用水來計算。有名稱的實驗（中和、置換、溶解、燃燒）是練習的情境，不是要背誦的清單。",

    // Heat loss, the cooling-curve correction and evaluation > data-title attribute
    "Heat loss and evaluation: quick check": "熱損失與評估：快速測驗",

    // Where this topic stops > data-toc attribute
    "What is not in 1.1": "1.1 不包括甚麼",

    // Where this topic stops > h2
    "Where this topic stops": "本課題的界線",

    // Where this topic stops > p
    "Energetics is a big area, and books often run several topics together. This table shows what is in Reactivity 1.1 and where the rest lives.": "能量學是一個很大的範疇，書本常常把幾個課題連在一起講。這個表顯示哪些內容屬於 Reactivity 1.1，其餘的在哪裏學。",

    // Where this topic stops > table > caption
    "In, later, or not needed": "包括、稍後學習，還是不需要",

    // Where this topic stops > table > th
    "Idea": "概念",

    // Where this topic stops > table > th
    "Status": "狀況",

    // Where this topic stops > table > td
    "In this topic (1.1.1)": "本課題（1.1.1）",

    // Where this topic stops > table > th
    "Exothermic, endothermic, sign of Δ<i>H</i>, energy profiles": "放熱、吸熱、Δ<i>H</i> 的正負號、能量曲線圖",

    // Where this topic stops > table > td
    "In this topic (1.1.2, 1.1.3)": "本課題（1.1.2、1.1.3）",

    // Where this topic stops > table > th
    "<i>Q</i> = <i>mc</i>Δ<i>T</i>, Δ<i>H</i> = −<i>Q</i>/<i>n</i>, heat-loss correction": "<i>Q</i> = <i>mc</i>Δ<i>T</i>、Δ<i>H</i> = −<i>Q</i>/<i>n</i>、熱損失修正",

    // Where this topic stops > table > td
    "In this topic (1.1.4)": "本課題（1.1.4）",

    // Where this topic stops > table > th
    "Bond enthalpies, Hess’s law with given equations": "鍵焓、運用已給方程式的蓋斯定律",

    // Where this topic stops > table > td
    "Next: Reactivity 1.2": "下一課題：Reactivity 1.2",

    // Where this topic stops > table > th
    "Calculations from tables of Δ<i>H</i><sub>f</sub><sup>⦵</sup> or Δ<i>H</i><sub>c</sub><sup>⦵</sup>, Born–Haber cycles": "由 Δ<i>H</i><sub>f</sub><sup>⦵</sup> 或 Δ<i>H</i><sub>c</sub><sup>⦵</sup> 的表格作計算、玻恩–哈伯循環",

    // Where this topic stops > table > td
    "Reactivity 1.2, Additional HL": "Reactivity 1.2，Additional HL",

    // Where this topic stops > table > th
    "Fuels, complete and incomplete combustion": "燃料、完全燃燒和不完全燃燒",

    // Where this topic stops > table > td
    "Reactivity 1.3": "Reactivity 1.3",

    // Where this topic stops > table > th
    "Activation energy, catalysts on an energy profile": "活化能、能量曲線圖上的催化劑",

    // Where this topic stops > table > td
    "Reactivity 2.2": "Reactivity 2.2",

    // Where this topic stops > table > th
    "Finding the limiting reactant": "找出限量反應物",

    // Where this topic stops > table > td
    "Reactivity 2.1 (here the question usually tells you which is in excess)": "Reactivity 2.1（這裏題目通常會告訴你哪一種過量）",

    // Where this topic stops > table > th
    "Calorimeter heat capacity, bomb calorimetry, Δ<i>U</i> and work": "量熱器的熱容量、彈式量熱法、Δ<i>U</i> 和功",

    // Where this topic stops > table > td
    "Not in the IB guide": "不在 IB 指南之內",

    // Where this topic stops > table > th
    "Memorizing <i>c</i> for water or <i>Q</i> = <i>mc</i>Δ<i>T</i>": "背誦水的 <i>c</i> 或 <i>Q</i> = <i>mc</i>Δ<i>T</i>",

    // Where this topic stops > table > td
    "Not needed: both are in the data booklet": "不需要：兩者都在數據手冊中",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "把知識連繫起來",

    // Linking it up > p
    "The guide lists linking questions that connect this topic to others. Here are short answers to two of them (in our own words), and two further connections you will use soon.": "指南列出了把本課題與其他課題連繫起來的問題。這裏用我們自己的話，簡短回答其中兩條，並說明你很快就會用到的另外兩個連繫。",

    // Linking it up > h3
    "How is temperature related to the kinetic energy of particles? (Structure 1.1)": "溫度與粒子的動能有甚麼關係？（Structure 1.1）",

    // Linking it up > p
    "Temperature is a measure of the average kinetic energy of the particles. When the reaction transfers energy to the water, the water molecules move faster on average, and the thermometer shows that as a rise in temperature. This is why a temperature change can tell you about an energy change, but only once you know how much water shared the energy.": "溫度是粒子平均動能的量度。當反應把能量轉移到水時，水分子平均運動得更快，溫度計便顯示為溫度上升。這就是為甚麼溫度變化可以告訴你能量變化，但前提是要知道有多少水分享了這些能量。",

    // Linking it up > h3
    "Why do calorimetry experiments typically measure a smaller temperature change than expected from theoretical values? (Tool 1, Inquiry 2)": "為甚麼量熱法實驗所量度到的溫度變化，通常比理論值預期的小？（Tool 1, Inquiry 2）",

    // Linking it up > p
    "Because energy escapes before you can measure it: to the air, the container and the thermometer, and in combustion also to the flame’s surroundings and into incomplete burning. These errors all act in the same direction, so the measured Δ<i>T</i>, and hence |Δ<i>H</i>|, is too small. Insulation and the extrapolation method reduce the error but never remove it.": "因為能量在你量度之前已經逸走：散失到空氣、容器和溫度計，而在燃燒時，還會散失到火焰周圍和因不完全燃燒而損失。這些誤差全都朝同一方向作用，所以量度所得的 Δ<i>T</i>，以及 |Δ<i>H</i>|，都偏小。隔熱和外推法可以減少誤差，但永遠不能消除它。",

    // Linking it up > h3
    "Connection: from calorimetry to Hess’s law (Reactivity 1.2)": "連繫：由量熱法到蓋斯定律（Reactivity 1.2）",

    // Linking it up > p
    "Some enthalpy changes cannot be measured directly, for example because the reaction is too slow. In Reactivity 1.2 you combine Δ<i>H</i> values, some of them measured by calorimetry, to find the one you cannot measure.": "有些焓變不能直接量度，例如因為反應太慢。在 Reactivity 1.2，你會結合多個 Δ<i>H</i> 值（其中一些是用量熱法量度的），求出那個不能量度的值。",

    // Linking it up > h3
    "Connection: the hump on the profile (Reactivity 2.2)": "連繫：曲線上的小山（Reactivity 2.2）",

    // Linking it up > p
    "An exothermic reaction with very stable products can still be extremely slow, like diamond turning into graphite. The energy barrier between reactants and products, the activation energy, decides the rate. That is the subject of Reactivity 2.2.": "產物非常穩定的放熱反應，仍可以極其緩慢，就像金剛石變成石墨一樣。反應物和產物之間的能量障壁，即活化能，決定速率。這是 Reactivity 2.2 的內容。",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "考試形式練習",

    // Exam-style practice > p
    "Work through the three levels in order. For every calculation, write <i>m</i>, Δ<i>T</i> and <i>n</i> on paper first, then the sign. Each set draws questions you have not yet answered correctly first.": "按次序完成這三個程度。每一個計算，都先在紙上寫下 <i>m</i>、Δ<i>T</i> 和 <i>n</i>，然後才寫正負號。每一組都會先抽出你尚未答對的題目。",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "基礎：一次一個概念",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 foundation": "Reactivity 1.1 基礎",

    // Exam-style practice > h3
    "Exam standard": "考試水平",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 exam standard": "Reactivity 1.1 考試水平",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "挑戰：7 分程度的延伸",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 challenge": "Reactivity 1.1 挑戰",

    // widget string (assets/js/widgets-r1-1.js)
    "Compare": "比較",

    // widget string (assets/js/widgets-r1-1.js)
    "Same heat for both": "兩者的熱相同",

    // widget string (assets/js/widgets-r1-1.js)
    "Same temperature rise for both": "兩者的升溫相同",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of water in A": "A 中水的質量",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of water in B": "B 中水的質量",

    // widget string (assets/js/widgets-r1-1.js)
    "Heat given to each sample": "給予各樣本的熱",

    // widget string (assets/js/widgets-r1-1.js)
    "Temperature rise of each sample": "各樣本的升溫",

    // widget string (assets/js/widgets-r1-1.js)
    "Two beakers of water, A and B, each with a thermometer. The water level shows the mass and the thermometer shows the final temperature.": "兩個盛水的燒杯 A 和 B，各有一支溫度計。水位顯示質量，溫度計顯示最終溫度。",

    // widget string (assets/js/widgets-r1-1.js)
    "Sample A": "樣本 A",

    // widget string (assets/js/widgets-r1-1.js)
    "Sample B": "樣本 B",

    // widget string (assets/js/widgets-r1-1.js)
    "What it shows": "顯示甚麼",

    // widget string (assets/js/widgets-r1-1.js)
    "{Q} kJ in, ΔT = +{dT} K, final {T} °C": "輸入 {Q} kJ，ΔT = +{dT} K，終值 {T} °C",

    // widget string (assets/js/widgets-r1-1.js)
    "Equal masses of water: the same heat gives the same temperature rise.": "水的質量相等：相同的熱得出相同的升溫。",

    // widget string (assets/js/widgets-r1-1.js)
    "Same heat, different temperature rise. In the smaller sample the energy is shared among fewer particles, so their average kinetic energy, and the temperature, rises more.": "熱相同，升溫不同。在較小的樣本中，能量由較少的粒子分享，所以它們的平均動能和溫度上升得更多。",

    // widget string (assets/js/widgets-r1-1.js)
    "Same temperature rise, different heat. The larger sample has more particles to speed up, so it needs {r} times as much energy.": "升溫相同，熱不同。較大的樣本有更多粒子要加速，所以需要 {r} 倍的能量。",

    // widget string (assets/js/widgets-r1-1.js)
    "Your own value (use the slider)": "你自己的數值（使用滑桿）",

    // widget string (assets/js/widgets-r1-1.js)
    "Hydrogen burns to give liquid water": "氫燃燒生成液態水",

    // widget string (assets/js/widgets-r1-1.js)
    "Zinc displaces copper from copper(II) ions": "鋅從銅(II)離子中置換出銅",

    // widget string (assets/js/widgets-r1-1.js)
    "Neutralization of a strong acid by a strong base": "強酸被強鹼中和",

    // widget string (assets/js/widgets-r1-1.js)
    "Ammonium nitrate dissolves in water": "硝酸銨溶解在水中",

    // widget string (assets/js/widgets-r1-1.js)
    "Calcium carbonate decomposes on heating": "碳酸鈣加熱分解",

    // widget string (assets/js/widgets-r1-1.js)
    "Reaction": "反應",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH of the reaction": "反應的 ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Path between reactants and products": "反應物與產物之間的途徑",

    // widget string (assets/js/widgets-r1-1.js)
    "Levels and ΔH only": "只顯示能級和 ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Show the energy barrier too": "同時顯示能量障壁",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy profile: potential energy of reactants and products against the reaction coordinate, with an arrow for ΔH": "能量曲線圖：反應物和產物的勢能對反應坐標，並附有 ΔH 的箭咀",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH": "ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Type of reaction": "反應類型",

    // widget string (assets/js/widgets-r1-1.js)
    "More stable": "較穩定",

    // widget string (assets/js/widgets-r1-1.js)
    "Surroundings": "周圍環境",

    // widget string (assets/js/widgets-r1-1.js)
    "barrier: Reactivity 2.2": "障壁：Reactivity 2.2",

    // widget string (assets/js/widgets-r1-1.js)
    "lower energy: more stable": "能量較低：較穩定",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH = 0: same energy": "ΔH = 0：能量相同",

    // widget string (assets/js/widgets-r1-1.js)
    "energy released to the surroundings": "能量釋放到周圍環境",

    // widget string (assets/js/widgets-r1-1.js)
    "energy absorbed from the surroundings": "能量由周圍環境吸收",

    // widget string (assets/js/widgets-r1-1.js)
    "no net energy transfer": "沒有淨能量轉移",

    // widget string (assets/js/widgets-r1-1.js)
    "exothermic": "放熱",

    // widget string (assets/js/widgets-r1-1.js)
    "endothermic": "吸熱",

    // widget string (assets/js/widgets-r1-1.js)
    "neither": "兩者皆非",

    // widget string (assets/js/widgets-r1-1.js)
    "equal": "相等",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy flows from the system to the surroundings, so the surroundings warm up.": "能量由系統流向周圍環境，所以周圍環境變熱。",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy flows from the surroundings to the system, so the surroundings cool down.": "能量由周圍環境流向系統，所以周圍環境變冷。",

    // widget string (assets/js/widgets-r1-1.js)
    "No net transfer: the temperature does not change.": "沒有淨轉移：溫度不變。",

    // widget string (assets/js/widgets-r1-1.js)
    "HCl(aq) + NaOH(aq): neutralization": "HCl(aq) + NaOH(aq)：中和反應",

    // widget string (assets/js/widgets-r1-1.js)
    "Zn(s), in excess, + CuSO₄(aq): displacement": "Zn(s)（過量）+ CuSO₄(aq)：置換反應",

    // widget string (assets/js/widgets-r1-1.js)
    "NH₄NO₃(s) dissolving in water": "NH₄NO₃(s) 溶解在水中",

    // widget string (assets/js/widgets-r1-1.js)
    "Experiment": "實驗",

    // widget string (assets/js/widgets-r1-1.js)
    "Calorimeter": "量熱器",

    // widget string (assets/js/widgets-r1-1.js)
    "Polystyrene cup with a lid": "有蓋的聚苯乙烯杯",

    // widget string (assets/js/widgets-r1-1.js)
    "Glass beaker, no lid": "無蓋的玻璃燒杯",

    // widget string (assets/js/widgets-r1-1.js)
    "Perfect insulation (imaginary)": "完美隔熱（假想）",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of each solution": "每種溶液的體積",

    // widget string (assets/js/widgets-r1-1.js)
    "Concentration of each solution": "每種溶液的濃度",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of CuSO₄(aq)": "CuSO₄(aq) 的體積",

    // widget string (assets/js/widgets-r1-1.js)
    "Concentration of CuSO₄(aq)": "CuSO₄(aq) 的濃度",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of NH₄NO₃ added": "加入的 NH₄NO₃ 質量",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of water": "水的體積",

    // widget string (assets/js/widgets-r1-1.js)
    "Repeat the run": "重複實驗",

    // widget string (assets/js/widgets-r1-1.js)
    "Hide the extrapolation": "隱藏外推線",

    // widget string (assets/js/widgets-r1-1.js)
    "Show the extrapolation": "顯示外推線",

    // widget string (assets/js/widgets-r1-1.js)
    "Temperature–time graph of the readings, with the time of mixing marked and a line through the later readings extrapolated back to the time of mixing": "讀數的溫度–時間圖，標出混合的時間，並有一條穿過後段讀數、向後外推到混合時間的線",

    // widget string (assets/js/widgets-r1-1.js)
    "Raw data table": "原始數據表",

    // widget string (assets/js/widgets-r1-1.js)
    "Initial temperature": "初始溫度",

    // widget string (assets/js/widgets-r1-1.js)
    "Highest or lowest reading": "最高或最低讀數",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT from that reading": "由該讀數得出的 ΔT",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT by extrapolation": "由外推得出的 ΔT",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH from extrapolated ΔT": "由外推 ΔT 得出的 ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Value used by the model": "模型所用的數值",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of solution: {a} cm³ + {a} cm³ = {m} cm³, so {m} g": "溶液的質量：{a} cm³ + {a} cm³ = {m} cm³，所以是 {m} g",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of solution: {m} cm³, so {m} g": "溶液的質量：{m} cm³，所以是 {m} g",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of water heated or cooled: {m} g (the solid is left out)": "被加熱或冷卻的水的質量：{m} g（不計固體）",

    // widget string (assets/js/widgets-r1-1.js)
    "Using the highest or lowest reading instead gives ΔT = {dT} K and ΔH = {dH} kJ mol⁻¹.": "改用最高或最低讀數，則得出 ΔT = {dT} K 和 ΔH = {dH} kJ mol⁻¹。",

    // widget string (assets/js/widgets-r1-1.js)
    "With perfect insulation no heat is lost, so the extreme reading and the extrapolation agree (apart from the scatter of the readings) and ΔH matches the model value.": "在完美隔熱下沒有熱損失，所以極端讀數和外推值相符（只有讀數的分散除外），ΔH 與模型值吻合。",

    // widget string (assets/js/widgets-r1-1.js)
    "Heat is exchanged with the room while the reaction is still going, so the extreme reading is never as far from the start as it would be with no heat loss. The extrapolated line estimates the temperature at the moment of mixing, which corrects most of this. Some error remains: no correction is perfect.": "反應仍在進行時，熱已經與室內交換，所以極端讀數永遠不會像沒有熱損失時那樣偏離起始值。外推線估計混合那一刻的溫度，可以修正大部分誤差。但仍有一些誤差：沒有任何修正是完美的。",

    // widget string (assets/js/widgets-r1-1.js)
    "Here the solution cools, so it gains heat from the room: Q for the water is negative and ΔH is positive (endothermic).": "這裏溶液變冷，所以它從室內得熱：水的 Q 為負，ΔH 為正（吸熱）。",

    // widget string (assets/js/widgets-r1-1.js)
    "mixed (no reading)": "混合（沒有讀數）",

    // widget string (assets/js/widgets-r1-1.js)
    "Readings every 30 s; thermometer ±0.1 °C": "每 30 s 讀數；溫度計 ±0.1 °C",

    // widget string (assets/js/widgets-r1-1.js)
    "time / s": "時間 / s",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT = {v} K": "ΔT = {v} K",

    // widget string (assets/js/widgets-r1-1.js)
    "highest reading": "最高讀數",

    // widget string (assets/js/widgets-r1-1.js)
    "lowest reading": "最低讀數",

  }
});
