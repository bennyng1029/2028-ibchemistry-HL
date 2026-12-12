/* r1-1 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r1-1', {
  questions: {

    // ── r1-1-q001 · mcq · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q001": {
      // EN: <p>Which statement about heat and temperature is correct?</p>
      stem: "<p>關於熱和溫度，下列哪項陳述是正確的？</p>",
      options: [
        // EN: Heat and temperature are both measured in joules.
        "熱和溫度都以焦耳量度。",
        // EN: A large mass of water at 30 °C has a higher temperature than a small mass of water at 30 °C, because it holds more energy.
        "一大份 30 °C 的水，溫度比一小份 30 °C 的水高，因為它含有較多能量。",
        // EN: Temperature is the total kinetic energy of all the particles in a sample.
        "溫度是樣本中所有粒子動能的總和。",
        // EN: Heat is energy transferred because of a temperature difference; temperature is a measure of the average kinetic energy of the particles.
        "熱是因溫度差而轉移的能量；溫度是粒子平均動能的量度。",
      ],
      hints: [
        // EN: One of the two quantities depends on how much substance there is. The other does not.
        "這兩個量之中，有一個取決於物質的量，另一個則不然。",
        // EN: Which one does a thermometer read?
        "溫度計讀出的是哪一個？",
      ],
      // EN: <p>Heat is energy that flows because of a temperature difference (unit J). Temperature measures the average kinetic energy of the particles (unit K or °C) and does not depend on the amount of substance.</p>
      solution: "<p>熱是因溫度差而流動的能量（單位 J）。溫度量度的是粒子的平均動能（單位 K 或 °C），與物質的量無關。</p>",
      misconception: {
        // EN (option A): Heat is energy, so it is in joules. Temperature is measured in kelvin or degrees Celsius.
        "0": "熱是能量，所以以焦耳計。溫度以開爾文或攝氏度量度。",
        // EN (option B): Both samples are at 30 °C, so they have the same temperature. The large one holds more energy in total, but temperature depends on the <em>average</em> kinetic energy, not the total.
        "1": "兩份樣本都是 30 °C，所以溫度相同。大份的總共含有較多能量，但溫度取決於<em>平均</em>動能，而不是總動能。",
        // EN (option C): If temperature were the total, a bath would be “hotter” than a cup of boiling water. Temperature measures the <em>average</em> kinetic energy per particle.
        "2": "如果溫度是總和，一缸洗澡水就會比一杯沸水「更熱」。溫度量度的是每個粒子的<em>平均</em>動能。",
      },
    },

    // ── r1-1-q002 · mcq · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q002": {
      // EN: <p>Sodium hydroxide solution is neutralized by hydrochloric acid in a polystyrene cup. A thermometer in the cup shows a rise in temperature.</p><p>What is the <strong>system</strong> in this experiment?</p>
      stem: "<p>氫氧化鈉溶液在聚苯乙烯杯中被鹽酸中和。杯中的溫度計顯示溫度上升。</p><p>在這個實驗中，<strong>系統</strong>是甚麼？</p>",
      options: [
        // EN: The thermometer, because it measures the change
        "溫度計，因為它量度變化",
        // EN: The reacting substances: the acid and the alkali
        "起反應的物質：酸和鹼",
        // EN: The water and the cup, because their temperature changes
        "水和杯，因為它們的溫度有變化",
        // EN: The whole laboratory, because energy is conserved
        "整間實驗室，因為能量守恆",
      ],
      hints: [
        // EN: The system is what you are studying. The surroundings are everything else.
        "系統是你研究的對象。周圍環境是其餘的一切。",
      ],
      // EN: <p>The system is the reacting chemicals. The water they are dissolved in, the cup, the thermometer and the air are the surroundings. The thermometer shows that energy left the system and entered the surroundings.</p>
      solution: "<p>系統是起反應的化學物質。溶解它們的水、杯、溫度計和空氣都是周圍環境。溫度計顯示能量離開了系統，進入了周圍環境。</p>",
      misconception: {
        // EN (option A): The thermometer is part of the surroundings. It measures the surroundings, not the system.
        "0": "溫度計是周圍環境的一部分。它量度的是周圍環境，不是系統。",
        // EN (option C): The water and the cup warm up because energy is transferred <em>to</em> them. That makes them the surroundings.
        "2": "水和杯變暖，是因為能量被轉移<em>到</em>它們身上。這使它們成為周圍環境。",
        // EN (option D): Energy is conserved in the system and surroundings together, but the system is only the part you are studying: the reaction.
        "3": "能量在系統和周圍環境合起來是守恆的，但系統只是你研究的那一部分：即反應。",
      },
    },

    // ── r1-1-q003 · multi · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q003": {
      // EN: <p>Sample X is 100 g of water and sample Y is 400 g of water, both at 20 °C. Each sample is given exactly 2.0 kJ of heat.</p><p>Select <strong>all</strong> the correct statements.</p>
      stem: "<p>樣本 X 是 100 g 水，樣本 Y 是 400 g 水，兩者都在 20 °C。每個樣本都獲得剛好 2.0 kJ 的熱。</p><p>選出<strong>所有</strong>正確的陳述。</p>",
      options: [
        // EN: Both samples received the same amount of heat.
        "兩個樣本得到的熱相同。",
        // EN: X has a larger temperature rise than Y.
        "X 的升溫比 Y 大。",
        // EN: Both samples end at the same temperature, because they received the same heat.
        "兩個樣本最終溫度相同，因為它們得到的熱相同。",
        // EN: The average kinetic energy of the particles increases more in X than in Y.
        "X 中粒子平均動能的增加，比 Y 中的多。",
      ],
      hints: [
        // EN: The heat is the same. The number of particles sharing it is not.
        "熱是相同的，但分享這些熱的粒子數目並不相同。",
        // EN: Temperature follows the average kinetic energy per particle.
        "溫度跟隨每個粒子的平均動能。",
      ],
      // EN: <p>Both received 2.0 kJ. X has a quarter of the mass, so its temperature rise is four times larger: 2000 ÷ (100 × 4.18) = 4.8 K for X and 2000 ÷ (400 × 4.18) = 1.2 K for Y. The larger temperature rise means the average kinetic energy of the particles in X rose more.</p>
      solution: "<p>兩者都得到 2.0 kJ。X 的質量只有四分之一，所以它的升溫是四倍：X 是 2000 ÷ (100 × 4.18) = 4.8 K，Y 是 2000 ÷ (400 × 4.18) = 1.2 K。升溫較大，表示 X 中粒子的平均動能增加得較多。</p>",
      misconception: {
        // EN (option C): The same heat is shared among four times as many particles in Y, so Y warms by only a quarter as much. Equal heat does not mean equal temperature.
        "2": "相同的熱，在 Y 中由四倍多的粒子分享，所以 Y 的升溫只有四分之一。熱相同並不表示溫度相同。",
      },
    },

    // ── r1-1-q004 · mcq · exam · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q004": {
      // EN: <p>Which statement is true for <strong>any</strong> chemical reaction carried out in an insulated, closed container?</p>
      stem: "<p>對於在隔熱的密閉容器中進行的<strong>任何</strong>化學反應，下列哪項陳述是正確的？</p>",
      options: [
        // EN: Energy is created when bonds form.
        "形成化學鍵時會創造能量。",
        // EN: The total energy of the system and surroundings decreases in an exothermic reaction.
        "在放熱反應中，系統和周圍環境的總能量減少。",
        // EN: The energy lost by the system equals the energy gained by the surroundings.
        "系統失去的能量等於周圍環境得到的能量。",
        // EN: Energy can only move from the surroundings to the system.
        "能量只能從周圍環境移向系統。",
      ],
      hints: [
        // EN: Think about the law of conservation of energy.
        "想想能量守恆定律。",
      ],
      // EN: <p>Energy is conserved. Whatever energy leaves the system enters the surroundings (exothermic), or whatever leaves the surroundings enters the system (endothermic). The total energy does not change.</p>
      solution: "<p>能量是守恆的。離開系統的能量，全部進入周圍環境（放熱）；或者離開周圍環境的能量，全部進入系統（吸熱）。總能量不變。</p>",
      misconception: {
        // EN (option A): Energy is never created or destroyed. Forming bonds releases energy that was already stored in the system.
        "0": "能量不會被創造或消滅。形成化學鍵所釋放的能量，本來就儲存在系統中。",
        // EN (option B): The system loses energy in an exothermic reaction, but the surroundings gain exactly that amount. The total stays the same.
        "1": "在放熱反應中，系統失去能量，但周圍環境剛好得到同樣多的能量。總量保持不變。",
        // EN (option D): That describes only endothermic reactions. In exothermic reactions energy moves the other way.
        "3": "這只是吸熱反應的情況。在放熱反應中，能量的移動方向相反。",
      },
    },

    // ── r1-1-q005 · short · exam · SL · Reactivity 1.1.1 · 2 marks
    "r1-1-q005": {
      // EN: <p>A spark from a sparkler is at a temperature of over 1000 °C, yet a spark landing on your hand rarely burns it. A cup of water at 70 °C spilled on your hand can cause a serious burn.</p><p>Explain this difference in terms of heat and temperature.</p>
      stem: "<p>煙花棒的火花溫度超過 1000 °C，但火花落在你手上很少會灼傷你。一杯 70 °C 的水倒在你手上，卻可以造成嚴重燙傷。</p><p>用熱和溫度的概念，解釋這個分別。</p>",
      hints: [
        // EN: Which quantity burns you: the temperature of the object, or the energy it transfers to your skin?
        "灼傷你的是哪一個量：物體的溫度，還是它轉移到你皮膚的能量？",
        // EN: Think about how much substance there is in each case.
        "想想每種情況中有多少物質。",
      ],
      // EN: <p>Temperature tells you the average kinetic energy of the particles. Heat is the energy actually transferred, and it depends on the mass as well as the temperature change (<i>Q</i> = <i>mc</i>Δ<i>T</i>). A tiny spark has few particles, so it transfers little heat. A cupful of water transfers much more.</p>
      solution: "<p>溫度告訴你粒子的平均動能。熱是實際轉移的能量，它除了取決於溫度變化，還取決於質量（<i>Q</i> = <i>mc</i>Δ<i>T</i>）。一顆細小的火花只有很少粒子，所以轉移的熱很少。一杯水轉移的熱則多得多。</p>",
      // EN: <p>The spark is at a very high temperature, so its particles have a high average kinetic energy, but its mass is tiny, so it holds little energy and transfers very little heat to the skin. The water is at a lower temperature but has a much larger mass, so it transfers far more heat as it cools.</p>
      answer: "<p>火花的溫度很高，所以它的粒子平均動能很高，但它的質量極小，因此含有的能量很少，轉移給皮膚的熱也很少。水的溫度較低，但質量大得多，所以冷卻時轉移的熱多得多。</p>",
      markscheme: [
        // EN: High temperature of the spark means a high average kinetic energy of its particles, BUT its mass is very small, so the heat transferred is small.
        "火花溫度高，表示其粒子的平均動能高，但是它的質量非常小，所以轉移的熱很少。",
        // EN: The water has a much larger mass, so much more heat (energy) is transferred to the skin, even though its temperature is lower. (Accept reference to Q = mcΔT: Q depends on mass as well as on ΔT.)
        "水的質量大得多，所以即使溫度較低，轉移到皮膚的熱（能量）也多得多。（可接受提及 Q = mcΔT：Q 除了取決於 ΔT，還取決於質量。）",
      ],
    },

    // ── r1-1-q006 · mcq · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q006": {
      // EN: <p>When solid ammonium chloride dissolves in water, the temperature of the water falls.</p><p>Which row describes this process?</p>
      stem: "<p>固態氯化銨溶解在水中時，水的溫度下降。</p><p>哪一行描述這個過程？</p>",
      options: [
        // EN: exothermic; Δ<i>H</i> negative, because the water loses heat
        "放熱；Δ<i>H</i> 為負，因為水失去熱",
        // EN: endothermic; Δ<i>H</i> negative
        "吸熱；Δ<i>H</i> 為負",
        // EN: endothermic; Δ<i>H</i> positive
        "吸熱；Δ<i>H</i> 為正",
        // EN: exothermic; Δ<i>H</i> positive
        "放熱；Δ<i>H</i> 為正",
      ],
      hints: [
        // EN: The thermometer is in the surroundings. If they get colder, which way did energy move?
        "溫度計在周圍環境中。如果周圍環境變冷，能量是向哪一個方向移動？",
      ],
      // EN: <p>The temperature of the surroundings falls, so energy moved from the surroundings into the system. The process is endothermic and Δ<i>H</i> is positive.</p>
      solution: "<p>周圍環境的溫度下降，所以能量由周圍環境移入系統。這個過程是吸熱的，Δ<i>H</i> 為正。</p>",
      misconception: {
        // EN (option A): The water (the surroundings) loses heat, but it loses it <em>to</em> the system. The system gains energy, so the process is endothermic.
        "0": "水（周圍環境）失去熱，但它是把熱失<em>給</em>系統。系統得到能量，所以這個過程是吸熱的。",
        // EN (option B): Endothermic is right, but the system gains energy, so its enthalpy change is positive.
        "1": "吸熱是對的，但系統得到能量，所以它的焓變是正的。",
        // EN (option D): A fall in temperature of the surroundings means energy went into the system: endothermic. And exothermic changes always have a negative ΔH.
        "3": "周圍環境溫度下降，表示能量進入了系統：吸熱。而放熱變化的 ΔH 一定是負的。",
      },
    },

    // ── r1-1-q007 · multi · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q007": {
      // EN: <p>Select <strong>all</strong> the processes that are exothermic.</p>
      stem: "<p>選出<strong>所有</strong>放熱的過程。</p>",
      options: [
        // EN: Combustion of methane
        "甲烷的燃燒",
        // EN: Water freezing to ice
        "水凝固成冰",
        // EN: Ethanol evaporating from your skin
        "乙醇從你的皮膚蒸發",
        // EN: Thermal decomposition of calcium carbonate
        "碳酸鈣的熱分解",
        // EN: Neutralization of nitric acid by sodium hydroxide
        "硝酸被氫氧化鈉中和",
      ],
      hints: [
        // EN: Physical changes count too. Particles coming closer together release energy.
        "物理變化也計算在內。粒子靠近時會釋放能量。",
        // EN: A reaction that only keeps going while you heat it is taking energy in.
        "一個要不斷加熱才能繼續的反應，是在吸收能量。",
      ],
      // EN: <p>Exothermic: combustion, freezing (particles come together and release energy) and neutralization. Endothermic: evaporation and thermal decomposition, which both need energy to be supplied.</p>
      solution: "<p>放熱：燃燒、凝固（粒子聚在一起，釋放能量）和中和。吸熱：蒸發和熱分解，兩者都需要供應能量。</p>",
      misconception: {
        // EN (option C): Evaporation needs energy to separate the molecules. It takes that energy from your skin, which is why it feels cold: endothermic.
        "2": "蒸發需要能量把分子分開。它從你的皮膚吸取這些能量，所以你會覺得冷：吸熱。",
        // EN (option D): Calcium carbonate only decomposes while it is strongly heated. It needs a continuous supply of energy: endothermic.
        "3": "碳酸鈣只有在強烈加熱時才會分解。它需要持續供應能量：吸熱。",
      },
    },

    // ── r1-1-q008 · mcq · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q008": {
      // EN: <p>Magnesium ribbon is added to dilute hydrochloric acid in a test tube. The tube feels warm.</p><p>Which statement is correct?</p>
      stem: "<p>把鎂帶加入試管內的稀鹽酸中。試管感覺變暖。</p><p>哪項陳述是正確的？</p>",
      options: [
        // EN: Energy is transferred from the surroundings to the system, and Δ<i>H</i> is positive.
        "能量由周圍環境轉移到系統，Δ<i>H</i> 為正。",
        // EN: Energy is transferred from the system to the surroundings, and Δ<i>H</i> is positive.
        "能量由系統轉移到周圍環境，Δ<i>H</i> 為正。",
        // EN: No energy is transferred; the tube is warm because gas is produced.
        "沒有能量轉移；試管變暖是因為產生了氣體。",
        // EN: Energy is transferred from the system to the surroundings, and Δ<i>H</i> is negative.
        "能量由系統轉移到周圍環境，Δ<i>H</i> 為負。",
      ],
      hints: [
        // EN: The tube and your hand are the surroundings. They gained energy.
        "試管和你的手都是周圍環境，它們得到了能量。",
      ],
      // EN: <p>The surroundings warm up, so energy moved from the system to the surroundings. The reaction is exothermic and Δ<i>H</i> is negative.</p>
      solution: "<p>周圍環境變暖，所以能量由系統移到周圍環境。反應是放熱的，Δ<i>H</i> 為負。</p>",
      misconception: {
        // EN (option A): That would make the tube feel cold. A warm tube means the surroundings gained energy.
        "0": "這樣的話試管會變冷。試管變暖，表示周圍環境得到了能量。",
        // EN (option B): The direction is right, but the system lost energy, so its enthalpy change is negative.
        "1": "方向是對的，但系統失去了能量，所以它的焓變是負的。",
        // EN (option C): Making a gas does not warm anything by itself. The warmth is energy released by the reaction.
        "2": "產生氣體本身不會令任何東西變暖。暖是反應所釋放的能量。",
      },
    },

    // ── r1-1-q009 · short · exam · SL · Reactivity 1.1.2 · 2 marks
    "r1-1-q009": {
      // EN: <p>A student writes: “An instant cold pack is endothermic, so it gives out cold to your skin.”</p><p>Explain what really happens, in terms of energy transfer between the system and the surroundings.</p>
      stem: "<p>一位學生寫道：「即棄冷敷袋是吸熱的，所以它向你的皮膚放出冷。」</p><p>從系統與周圍環境之間的能量轉移，解釋真正發生了甚麼事。</p>",
      hints: [
        // EN: Heat always flows from hotter to colder. Which is hotter, your skin or the pack?
        "熱總是由較熱的物體流向較冷的物體。你的皮膚和冷敷袋，哪一個較熱？",
      ],
      // EN: <p>In an endothermic process energy is transferred from the surroundings to the system. Your skin is part of the surroundings, so it loses energy to the pack and its temperature drops. That is what “feels cold” means.</p>
      solution: "<p>在吸熱過程中，能量由周圍環境轉移到系統。你的皮膚是周圍環境的一部分，所以它把能量失給冷敷袋，溫度下降。這就是「覺得冷」的意思。</p>",
      // EN: <p>The dissolving in the pack is endothermic: the system absorbs energy from its surroundings, which include your skin. Your skin loses energy (heat flows from the skin into the pack), so its temperature falls. “Cold” is not transferred; energy is transferred the other way.</p>
      answer: "<p>冷敷袋中的溶解是吸熱的：系統從周圍環境（包括你的皮膚）吸收能量。你的皮膚失去能量（熱由皮膚流入冷敷袋），所以溫度下降。被轉移的不是「冷」；能量是向相反方向轉移。</p>",
      markscheme: [
        // EN: The system (the reaction or dissolving in the pack) absorbs energy / heat from the surroundings.
        "系統（冷敷袋中的反應或溶解）從周圍環境吸收能量／熱。",
        // EN: Energy (heat) flows from the skin to the pack, so the temperature of the skin (surroundings) decreases. (Do not accept “cold is transferred”.)
        "能量（熱）由皮膚流向冷敷袋，所以皮膚（周圍環境）的溫度下降。（不接受「冷被轉移」。）",
      ],
    },

    // ── r1-1-q010 · mcq · exam · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q010": {
      // EN: <p>Barium hydroxide crystals are mixed with solid ammonium chloride in a beaker standing on a wet wooden block. After a minute, the water under the beaker freezes.</p><p>Which statement explains this observation?</p>
      stem: "<p>把氫氧化鋇晶體與固態氯化銨在一個放於濕木塊上的燒杯中混合。一分鐘後，燒杯下的水結冰。</p><p>哪項陳述能解釋這個觀察？</p>",
      options: [
        // EN: The reaction releases energy, which turns the water into ice.
        "反應釋放能量，把水變成冰。",
        // EN: The products are more stable than the reactants, so the surroundings cool.
        "產物比反應物更穩定，所以周圍環境變冷。",
        // EN: The reaction absorbs energy from its surroundings, including the water, so the water cools until it freezes.
        "反應從周圍環境（包括水）吸收能量，所以水變冷直至結冰。",
        // EN: The reaction gives out cold, which passes through the glass into the water.
        "反應放出冷，冷穿過玻璃進入水中。",
      ],
      hints: [
        // EN: For water to freeze, it must lose energy. Where does that energy go?
        "水要結冰，必須失去能量。這些能量去了哪裏？",
      ],
      // EN: <p>The reaction is strongly endothermic. It takes energy from its surroundings: the beaker and the water underneath. The water loses so much energy that it freezes.</p>
      solution: "<p>這個反應是強烈吸熱的。它從周圍環境吸收能量：燒杯和下面的水。水失去大量能量，因而結冰。</p>",
      misconception: {
        // EN (option A): Water freezes when it <em>loses</em> energy. A reaction that released energy would warm the water.
        "0": "水結冰是因為<em>失去</em>能量。釋放能量的反應會使水變暖。",
        // EN (option B): If the products were more stable (lower in energy), energy would be released and the surroundings would warm.
        "1": "如果產物更穩定（能量較低），就會釋放能量，周圍環境會變暖。",
        // EN (option D): Cold is not a form of energy that moves. Energy moves from the warmer water into the reaction.
        "3": "冷不是一種會移動的能量。能量是由較暖的水移入反應。",
      },
    },

    // ── r1-1-q011 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q011": {
      // EN: <p>Which description matches the energy profile of an <strong>exothermic</strong> reaction?</p>
      stem: "<p>哪一項描述與<strong>放熱</strong>反應的能量曲線圖相符？</p>",
      options: [
        // EN: Products drawn above the reactants; Δ<i>H</i> arrow pointing up.
        "產物畫在反應物之上；Δ<i>H</i> 箭咀向上指。",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow pointing down from the reactant level to the product level.
        "產物畫在反應物之下；Δ<i>H</i> 箭咀由反應物能級向下指向產物能級。",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow drawn from the top of the hump down to the products.
        "產物畫在反應物之下；Δ<i>H</i> 箭咀由小山頂部向下畫到產物。",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow pointing up from the products to the reactants.
        "產物畫在反應物之下；Δ<i>H</i> 箭咀由產物向上指向反應物。",
      ],
      hints: [
        // EN: In an exothermic reaction energy is released. Do the products end up with more or less energy?
        "在放熱反應中，能量被釋放。產物最終的能量是較多還是較少？",
      ],
      // EN: <p>Exothermic: the products are lower in energy than the reactants. The Δ<i>H</i> arrow starts at the reactant level and points down to the product level, and Δ<i>H</i> is negative.</p>
      solution: "<p>放熱：產物的能量低於反應物。Δ<i>H</i> 箭咀從反應物能級開始，向下指向產物能級，而 Δ<i>H</i> 為負。</p>",
      misconception: {
        // EN (option A): That is an endothermic profile: the products have more energy than the reactants.
        "0": "這是吸熱的能量曲線圖：產物的能量比反應物多。",
        // EN (option C): The levels are right, but Δ<i>H</i> compares reactants with products only. An arrow from the top of the hump is a different quantity.
        "2": "能級是對的，但 Δ<i>H</i> 只是比較反應物和產物。由小山頂部畫出的箭咀，是另一個量。",
        // EN (option D): The levels are right, but Δ<i>H</i> always goes <em>from</em> reactants <em>to</em> products, so the arrow points down here.
        "3": "能級是對的，但 Δ<i>H</i> 一定是<em>由</em>反應物<em>指向</em>產物，所以這裏箭咀應向下。",
      },
    },

    // ── r1-1-q012 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q012": {
      // EN: <p>Which pair of axis labels is correct for an energy profile?</p>
      stem: "<p>下列哪一對坐標軸標示，對能量曲線圖是正確的？</p>",
      options: [
        // EN: y-axis: temperature; x-axis: time
        "y 軸：溫度；x 軸：時間",
        // EN: y-axis: potential energy; x-axis: reaction coordinate
        "y 軸：勢能；x 軸：反應坐標",
        // EN: y-axis: potential energy; x-axis: time
        "y 軸：勢能；x 軸：時間",
        // EN: y-axis: Δ<i>H</i>; x-axis: temperature
        "y 軸：Δ<i>H</i>；x 軸：溫度",
      ],
      hints: [
        // EN: The profile compares the stored energy of reactants and products as the reaction proceeds.
        "能量曲線圖比較的是反應物和產物在反應進行時所儲存的能量。",
      ],
      // EN: <p>Potential energy (or enthalpy) on the y-axis and reaction coordinate (progress of reaction) on the x-axis.</p>
      solution: "<p>y 軸是勢能（或焓），x 軸是反應坐標（反應進度）。</p>",
      misconception: {
        // EN (option A): Those are the axes of a temperature–time graph from a calorimetry experiment, not an energy profile.
        "0": "這些是量熱法實驗中溫度–時間圖的坐標軸，不是能量曲線圖的。",
        // EN (option C): The x-axis shows the progress from reactants to products, not time. A reaction does not move along the profile at a steady pace.
        "2": "x 軸顯示的是由反應物到產物的進度，不是時間。反應並不會以穩定的速度沿着曲線前進。",
        // EN (option D): Δ<i>H</i> is shown as an arrow <em>on</em> the profile, not as an axis.
        "3": "Δ<i>H</i> 是以曲線<em>上</em>的一支箭咀來表示，不是坐標軸。",
      },
    },

    // ── r1-1-q013 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q013": {
      // EN: <p>For the reaction A → B, Δ<i>H</i> = +45 <span class="unit">kJ mol-1</span>.</p><p>Which statement is correct?</p>
      stem: "<p>對於反應 A → B，Δ<i>H</i> = +45 <span class=\"unit\">kJ mol-1</span>。</p><p>哪項陳述是正確的？</p>",
      options: [
        // EN: B is more stable than A, because Δ<i>H</i> is positive.
        "B 比 A 穩定，因為 Δ<i>H</i> 為正。",
        // EN: A is more stable than B, because A is lower in energy.
        "A 比 B 穩定，因為 A 的能量較低。",
        // EN: A and B are equally stable, because energy is conserved.
        "A 和 B 同樣穩定，因為能量守恆。",
        // EN: The stability cannot be compared without the activation energy.
        "沒有活化能，就不能比較穩定性。",
      ],
      hints: [
        // EN: Positive Δ<i>H</i>: are the products above or below the reactants on a profile?
        "Δ<i>H</i> 為正：在能量曲線圖上，產物在反應物之上還是之下？",
      ],
      // EN: <p>Δ<i>H</i> is positive, so B is 45 kJ mol<sup>−1</sup> higher in energy than A. The lower-energy substance, A, is more stable.</p>
      solution: "<p>Δ<i>H</i> 為正，所以 B 的能量比 A 高 45 kJ mol<sup>−1</sup>。能量較低的物質 A 較穩定。</p>",
      misconception: {
        // EN (option A): A positive Δ<i>H</i> means B has <em>more</em> energy than A. Higher energy means less stable.
        "0": "Δ<i>H</i> 為正，表示 B 的能量比 A <em>多</em>。能量較高，穩定性較低。",
        // EN (option C): Energy is conserved overall, but 45 kJ mol<sup>−1</sup> moves from the surroundings into the system, so B ends up higher in energy than A.
        "2": "整體而言能量是守恆的，但有 45 kJ mol<sup>−1</sup> 由周圍環境移入系統，所以 B 的能量最終比 A 高。",
        // EN (option D): Relative stability depends only on the energy of A compared with B. The activation energy affects how fast the reaction goes.
        "3": "相對穩定性只取決於 A 與 B 的能量比較。活化能影響的是反應進行的快慢。",
      },
    },

    // ── r1-1-q014 · mcq · exam · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q014": {
      // EN: <p>For C(graphite) → C(diamond), Δ<i>H</i> = +1.9 <span class="unit">kJ mol-1</span>.</p><p>Which statement is correct?</p>
      stem: "<p>對於 C(石墨) → C(金剛石)，Δ<i>H</i> = +1.9 <span class=\"unit\">kJ mol-1</span>。</p><p>哪項陳述是正確的？</p>",
      options: [
        // EN: Diamond is more stable than graphite, because diamond is harder.
        "金剛石比石墨穩定，因為金剛石較硬。",
        // EN: The conversion of graphite into diamond is exothermic.
        "石墨轉變為金剛石是放熱的。",
        // EN: Diamond turns into graphite quickly at room temperature, because graphite is more stable.
        "金剛石在室溫下會很快變成石墨，因為石墨較穩定。",
        // EN: Graphite is more stable than diamond, because graphite has lower enthalpy.
        "石墨比金剛石穩定，因為石墨的焓較低。",
      ],
      hints: [
        // EN: Use the sign of Δ<i>H</i> to place the two forms on an energy profile.
        "用 Δ<i>H</i> 的正負號，把兩種形態放到能量曲線圖上。",
      ],
      // EN: <p>Δ<i>H</i> is positive, so diamond is higher in energy than graphite. Graphite, the lower-energy form, is more stable. The reverse change is exothermic but very slow, which is a question of rate (Reactivity 2.2), not stability.</p>
      solution: "<p>Δ<i>H</i> 為正，所以金剛石的能量比石墨高。能量較低的石墨較穩定。逆向的變化是放熱的，但非常緩慢，這屬於速率的問題（Reactivity 2.2），不是穩定性的問題。</p>",
      misconception: {
        // EN (option A): Hardness is a physical property of the structure. Energetic stability is about enthalpy, and diamond is higher in enthalpy.
        "0": "硬度是結構的物理性質。能量上的穩定性取決於焓，而金剛石的焓較高。",
        // EN (option B): Δ<i>H</i> is positive, so the change is endothermic.
        "1": "Δ<i>H</i> 為正，所以這個變化是吸熱的。",
        // EN (option C): Graphite is more stable, but stability says nothing about rate. The change is extremely slow, so diamonds last.
        "2": "石墨較穩定，但穩定性與速率無關。這個變化極其緩慢，所以金剛石能長久保存。",
      },
    },

    // ── r1-1-q015 · multi · exam · SL · Reactivity 1.1.3 · 2 marks
    "r1-1-q015": {
      // EN: <p>On an energy profile, the reactants are at 120 <span class="unit">kJ mol-1</span>, the top of the hump is at 200 <span class="unit">kJ mol-1</span> and the products are at 40 <span class="unit">kJ mol-1</span> (all on the same arbitrary scale).</p><p>Select <strong>all</strong> the correct statements.</p>
      stem: "<p>在一個能量曲線圖上，反應物位於 120 <span class=\"unit\">kJ mol-1</span>，小山頂部位於 200 <span class=\"unit\">kJ mol-1</span>，產物位於 40 <span class=\"unit\">kJ mol-1</span>（全部在同一個任意標度上）。</p><p>選出<strong>所有</strong>正確的陳述。</p>",
      options: [
        // EN: Δ<i>H</i> = −80 <span class="unit">kJ mol-1</span>
        "Δ<i>H</i> = −80 <span class=\"unit\">kJ mol-1</span>",
        // EN: Δ<i>H</i> = −160 <span class="unit">kJ mol-1</span>
        "Δ<i>H</i> = −160 <span class=\"unit\">kJ mol-1</span>",
        // EN: The reaction is exothermic.
        "反應是放熱的。",
        // EN: The reactants are more stable than the products.
        "反應物比產物穩定。",
        // EN: The temperature of the surroundings rises as the reaction occurs.
        "反應進行時，周圍環境的溫度上升。",
      ],
      hints: [
        // EN: Δ<i>H</i> = energy of products − energy of reactants. The hump is not used.
        "Δ<i>H</i> = 產物的能量 − 反應物的能量。小山不用計算在內。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = 40 − 120 = −80 <span class="unit">kJ mol-1</span></div><p>Negative, so exothermic: energy is released to the surroundings, which warm up. The products are lower in energy and so more stable. The hump (200) does not affect Δ<i>H</i>.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = 40 − 120 = −80 <span class=\"unit\">kJ mol-1</span></div><p>為負，所以是放熱：能量釋放到周圍環境，使其變暖。產物的能量較低，所以較穩定。小山（200）不影響 Δ<i>H</i>。</p>",
      misconception: {
        // EN (option B): −160 is the drop from the top of the hump to the products. Δ<i>H</i> is products − reactants: 40 − 120.
        "1": "−160 是由小山頂部下降到產物的差值。Δ<i>H</i> 是產物 − 反應物：40 − 120。",
        // EN (option D): The products are 80 kJ mol<sup>−1</sup> lower in energy, so the products are more stable.
        "3": "產物的能量低了 80 kJ mol<sup>−1</sup>，所以產物較穩定。",
      },
    },

    // ── r1-1-q016 · short · exam · SL · Reactivity 1.1.3 · 3 marks
    "r1-1-q016": {
      // EN: <p>Calcium carbonate decomposes when heated strongly:</p><p><span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span> &nbsp; Δ<i>H</i> = +178 <span class="unit">kJ mol-1</span></p><p>Sketch, on paper, the energy profile for this reaction. Then tick the marking points your sketch includes.</p>
      stem: "<p>碳酸鈣在強烈加熱時分解：</p><p><span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span> &nbsp; Δ<i>H</i> = +178 <span class=\"unit\">kJ mol-1</span></p><p>在紙上繪畫這個反應的能量曲線圖。然後剔選你的草圖包含的評分要點。</p>",
      hints: [
        // EN: Positive Δ<i>H</i>: the products have more energy than the reactants.
        "Δ<i>H</i> 為正：產物的能量比反應物多。",
        // EN: The arrow starts at the reactants and ends at the products.
        "箭咀從反應物開始，在產物結束。",
      ],
      // EN: <p>The reaction is endothermic, so the products sit above the reactant. The Δ<i>H</i> arrow points up from the reactant level to the product level. Label everything: the axes, the two levels, and the arrow with its sign.</p>
      solution: "<p>反應是吸熱的，所以產物位於反應物之上。Δ<i>H</i> 箭咀由反應物能級向上指向產物能級。要標示清楚每一項：坐標軸、兩個能級，以及附有正負號的箭咀。</p>",
      // EN: <p>Axes labelled potential energy (y) and reaction coordinate (x). A reactant level labelled <span class="chem">CaCO3(s)</span> on the left and a product level labelled <span class="chem">CaO(s) + CO2(g)</span> on the right, <em>higher</em> than the reactants. A vertical arrow from the reactant level up to the product level, labelled Δ<i>H</i> = +178 kJ mol<sup>−1</sup>. (A hump between the levels may be drawn but is not needed.)</p>
      answer: "<p>坐標軸分別標示為勢能（y）和反應坐標（x）。左邊的反應物能級標示為 <span class=\"chem\">CaCO3(s)</span>，右邊的產物能級標示為 <span class=\"chem\">CaO(s) + CO2(g)</span>，並且<em>高於</em>反應物。一支由反應物能級垂直向上指向產物能級的箭咀，標示為 Δ<i>H</i> = +178 kJ mol<sup>−1</sup>。（兩個能級之間可以畫一個小山，但不是必需的。）</p>",
      markscheme: [
        // EN: Both axes labelled: potential energy (or enthalpy) and reaction coordinate (or progress of reaction). Not “time”.
        "兩條坐標軸都有標示：勢能（或焓）和反應坐標（或反應進度）。不是「時間」。",
        // EN: Products (CaO + CO₂) drawn higher than the reactant (CaCO₃), both levels labelled.
        "產物（CaO + CO₂）畫得比反應物（CaCO₃）高，兩個能級都有標示。",
        // EN: ΔH arrow from the reactant level to the product level, pointing up, labelled +178 kJ mol⁻¹ (or ΔH positive).
        "ΔH 箭咀由反應物能級指向產物能級，向上指，標示為 +178 kJ mol⁻¹（或 ΔH 為正）。",
      ],
    },

    // ── r1-1-q017 · order · challenge · SL · Reactivity 1.1.3 · 2 marks
    "r1-1-q017": {
      // EN: <p>Three isomers X, Y and Z can be converted into each other:</p><p>X → Y &nbsp; Δ<i>H</i> = −12 <span class="unit">kJ mol-1</span><br>Y → Z &nbsp; Δ<i>H</i> = +30 <span class="unit">kJ mol-1</span></p><p>Put the isomers in order from <strong>most stable</strong> to <strong>least stable</strong>.</p>
      stem: "<p>三種異構體 X、Y 和 Z 可以互相轉換：</p><p>X → Y &nbsp; Δ<i>H</i> = −12 <span class=\"unit\">kJ mol-1</span><br>Y → Z &nbsp; Δ<i>H</i> = +30 <span class=\"unit\">kJ mol-1</span></p><p>把這些異構體由<strong>最穩定</strong>到<strong>最不穩定</strong>排序。</p>",
      options: [
        // EN: Y
        "Y",
        // EN: X
        "X",
        // EN: Z
        "Z",
      ],
      hints: [
        // EN: Give X an energy of 0. Where are Y and Z on the same scale?
        "把 X 的能量定為 0。在同一標度上，Y 和 Z 在哪裏？",
        // EN: Y is at −12. Z is 30 above Y.
        "Y 在 −12。Z 比 Y 高 30。",
      ],
      // EN: <div class="worked__math">X = 0; &nbsp; Y = 0 − 12 = −12; &nbsp; Z = −12 + 30 = +18 (<span class="unit">kJ mol-1</span>, relative)</div><p>Lowest energy is most stable: Y, then X, then Z.</p>
      solution: "<div class=\"worked__math\">X = 0; &nbsp; Y = 0 − 12 = −12; &nbsp; Z = −12 + 30 = +18 (<span class=\"unit\">kJ mol-1</span>，相對值)</div><p>能量最低的最穩定：Y，然後是 X，最後是 Z。</p>",
    },

    // ── r1-1-q018 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q018": {
      // EN: <p>Which conditions are used for standard enthalpy changes, Δ<i>H</i><sup>⦵</sup>, in the IB data booklet?</p>
      stem: "<p>IB 數據手冊中的標準焓變 Δ<i>H</i><sup>⦵</sup> 使用哪些條件？</p>",
      options: [
        // EN: 101.3 kPa and 273 K
        "101.3 kPa 和 273 K",
        // EN: 100 kPa and 273 K
        "100 kPa 和 273 K",
        // EN: 100 kPa and 298 K
        "100 kPa 和 298 K",
        // EN: 101.3 kPa and 298 K
        "101.3 kPa 和 298 K",
      ],
      hints: [
        // EN: Standard temperature for thermochemistry is room temperature, 25 °C.
        "熱化學的標準溫度是室溫，即 25 °C。",
      ],
      // EN: <p>Standard conditions are 100 kPa and 298 K (25 °C), with solutions at 1 mol dm<sup>−3</sup> and substances in their standard states.</p>
      solution: "<p>標準條件是 100 kPa 和 298 K（25 °C），溶液為 1 mol dm<sup>−3</sup>，物質處於標準狀態。</p>",
      misconception: {
        // EN (option A): Both values are wrong for enthalpy data: 101.3 kPa is the older standard pressure, and 273 K is the temperature for STP gas volumes.
        "0": "這兩個數值對焓的數據都不對：101.3 kPa 是較舊的標準壓強，而 273 K 是氣體體積 STP 的溫度。",
        // EN (option B): 100 kPa and 273 K are the STP conditions used for molar gas volumes. Enthalpy changes are quoted at 298 K.
        "1": "100 kPa 和 273 K 是用於摩爾氣體體積的 STP 條件。焓變是在 298 K 列出的。",
        // EN (option D): 298 K is right, but 101.3 kPa (1 atm) is the older standard pressure. The IB data booklet uses 100 kPa.
        "3": "298 K 是對的，但 101.3 kPa（1 atm）是較舊的標準壓強。IB 數據手冊用 100 kPa。",
      },
    },

    // ── r1-1-q019 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q019": {
      // EN: <p>What is the unit of the standard enthalpy change of a reaction, Δ<i>H</i><sup>⦵</sup>?</p>
      stem: "<p>反應的標準焓變 Δ<i>H</i><sup>⦵</sup> 的單位是甚麼？</p>",
      options: [
        // EN: <span class="unit">kJ mol-1</span>
        "<span class=\"unit\">kJ mol-1</span>",
        // EN: <span class="unit">kJ</span>
        "<span class=\"unit\">kJ</span>",
        // EN: <span class="unit">J g-1 K-1</span>
        "<span class=\"unit\">J g-1 K-1</span>",
        // EN: <span class="unit">kJ K-1</span>
        "<span class=\"unit\">kJ K-1</span>",
      ],
      hints: [
        // EN: Δ<i>H</i> = −<i>Q</i>/<i>n</i>: what are the units of <i>Q</i> and <i>n</i>?
        "Δ<i>H</i> = −<i>Q</i>/<i>n</i>：<i>Q</i> 和 <i>n</i> 的單位是甚麼？",
      ],
      // EN: <p>Δ<i>H</i> is energy per mole: kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i> 是每摩爾的能量：kJ mol<sup>−1</sup>。</p>",
      misconception: {
        // EN (option B): kJ is the unit of an amount of heat, <i>Q</i>, in one experiment. Δ<i>H</i> is per mole of reaction.
        "1": "kJ 是一次實驗中熱的量 <i>Q</i> 的單位。Δ<i>H</i> 是每摩爾反應的。",
        // EN (option C): This is the unit of specific heat capacity, <i>c</i>.
        "2": "這是比熱容量 <i>c</i> 的單位。",
        // EN (option D): Energy per kelvin is a heat capacity, not an enthalpy change.
        "3": "每開爾文的能量是熱容量，不是焓變。",
      },
    },

    // ── r1-1-q020 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q020": {
      // EN: <p>250 g of water is warmed from 18.2 °C to 30.6 °C. Calculate the heat absorbed by the water, in <span class="unit">kJ</span>.</p><p><i>c</i> = 4.18 <span class="unit">J g-1 K-1</span></p>
      stem: "<p>250 g 水由 18.2 °C 升溫至 30.6 °C。計算水吸收的熱，以 <span class=\"unit\">kJ</span> 表示。</p><p><i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span></p>",
      hints: [
        // EN: Δ<i>T</i> = 30.6 − 18.2. A change in °C is the same number in K.
        "Δ<i>T</i> = 30.6 − 18.2。°C 的變化與 K 的數值相同。",
        // EN: <i>Q</i> = <i>mc</i>Δ<i>T</i> gives joules. Divide by 1000 for kJ.
        "<i>Q</i> = <i>mc</i>Δ<i>T</i> 得出的是焦耳。除以 1000 得到 kJ。",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 30.6 − 18.2 = 12.4 K</div><div class="worked__math"><i>Q</i> = 250 g × 4.18 <span class="unit">J g-1 K-1</span> × 12.4 K = 12 958 J</div><div class="worked__math"><i>Q</i> = <strong>13.0 kJ</strong></div>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 30.6 − 18.2 = 12.4 K</div><div class=\"worked__math\"><i>Q</i> = 250 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 12.4 K = 12 958 J</div><div class=\"worked__math\"><i>Q</i> = <strong>13.0 kJ</strong></div>",
    },

    // ── r1-1-q021 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q021": {
      // EN: <p>2.09 <span class="unit">kJ</span> of heat is transferred to 125 g of water. Calculate the temperature rise of the water, in K.</p><p><i>c</i> = 4.18 <span class="unit">J g-1 K-1</span></p>
      stem: "<p>125 g 水獲得 2.09 <span class=\"unit\">kJ</span> 的熱。計算水的升溫，以 K 表示。</p><p><i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span></p>",
      hints: [
        // EN: Rearrange: Δ<i>T</i> = <i>Q</i> ÷ (<i>mc</i>).
        "重排：Δ<i>T</i> = <i>Q</i> ÷ (<i>mc</i>)。",
        // EN: Use <i>Q</i> in joules: 2090 J.
        "<i>Q</i> 要以焦耳計：2090 J。",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = <span class="frac"><span><i>Q</i></span><span><i>mc</i></span></span> = <span class="frac"><span>2090 J</span><span>125 g × 4.18 <span class="unit">J g-1 K-1</span></span></span> = <strong>4.00 K</strong></div>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = <span class=\"frac\"><span><i>Q</i></span><span><i>mc</i></span></span> = <span class=\"frac\"><span>2090 J</span><span>125 g × 4.18 <span class=\"unit\">J g-1 K-1</span></span></span> = <strong>4.00 K</strong></div>",
    },

    // ── r1-1-q022 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q022": {
      // EN: <p>A spirit burner containing propan-1-ol heats 200.0 g of water in a copper can. The burner loses 0.512 g.</p><p>In <i>Q</i> = <i>mc</i>Δ<i>T</i>, what is <i>m</i>?</p>
      stem: "<p>一盞盛有丙-1-醇的酒精燈，加熱銅罐中的 200.0 g 水。酒精燈減輕了 0.512 g。</p><p>在 <i>Q</i> = <i>mc</i>Δ<i>T</i> 中，<i>m</i> 是甚麼？</p>",
      options: [
        // EN: 0.512 g
        "0.512 g",
        // EN: 200.512 g
        "200.512 g",
        // EN: 200.0 g
        "200.0 g",
        // EN: the mass of the copper can
        "銅罐的質量",
      ],
      hints: [
        // EN: Which substance does the thermometer measure, and which has <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>?
        "溫度計量度的是哪種物質？哪一種物質的 <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>？",
      ],
      // EN: <p><i>m</i> is the mass of water that is heated, 200.0 g. The mass of fuel burned is used for the amount, <i>n</i>.</p>
      solution: "<p><i>m</i> 是被加熱的水的質量，即 200.0 g。燃燒掉的燃料質量是用來求物質的量 <i>n</i> 的。</p>",
      misconception: {
        // EN (option A): 0.512 g is the mass of fuel burned. You need it to find <i>n</i>, but <i>Q</i> is the heat taken in by the water.
        "0": "0.512 g 是燃燒掉的燃料質量。你需要它來求 <i>n</i>，但 <i>Q</i> 是水吸收的熱。",
        // EN (option B): The fuel is not heated by the flame in the can; only the water is. Do not add the two masses.
        "1": "罐中被火焰加熱的並不是燃料，只有水。不要把兩個質量相加。",
        // EN (option D): In this topic the heat absorbed by the can is ignored. <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water and c for water.
        "3": "在本課題中，罐吸收的熱忽略不計。<i>Q</i> = <i>mc</i>Δ<i>T</i> 用的是水和水的 c。",
      },
    },

    // ── r1-1-q023 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q023": {
      // EN: <p>The temperature of a solution rises from 19.5 °C to 27.0 °C. What is Δ<i>T</i> for use in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>
      stem: "<p>某溶液的溫度由 19.5 °C 上升到 27.0 °C。在 <i>Q</i> = <i>mc</i>Δ<i>T</i> 中使用的 Δ<i>T</i> 是多少？</p>",
      options: [
        // EN: 7.5 K
        "7.5 K",
        // EN: 280.5 K
        "280.5 K",
        // EN: 300.0 K
        "300.0 K",
        // EN: −7.5 K
        "−7.5 K",
      ],
      hints: [
        // EN: Δ<i>T</i> = final − initial. Does converting to kelvin change a difference?
        "Δ<i>T</i> = 終值 − 初值。換算成開爾文會改變差值嗎？",
      ],
      // EN: <p>Δ<i>T</i> = 27.0 − 19.5 = 7.5 °C = 7.5 K. Adding 273 to both temperatures leaves the difference unchanged.</p>
      solution: "<p>Δ<i>T</i> = 27.0 − 19.5 = 7.5 °C = 7.5 K。兩個溫度都加 273，差值不變。</p>",
      misconception: {
        // EN (option B): You added 273 to the difference. A temperature <em>change</em> is the same size in K and in °C.
        "1": "你把 273 加到差值上了。溫度的<em>變化</em>在 K 和 °C 中大小相同。",
        // EN (option C): That is the final temperature in kelvin, not the change.
        "2": "這是以開爾文表示的終值溫度，不是變化。",
        // EN (option D): Δ<i>T</i> is final − initial. The temperature rose, so Δ<i>T</i> is positive.
        "3": "Δ<i>T</i> 是終值 − 初值。溫度上升了，所以 Δ<i>T</i> 是正的。",
      },
    },

    // ── r1-1-q024 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q024": {
      // EN: <p>In a neutralization, the solution gains 2.85 <span class="unit">kJ</span> of heat when 0.0500 <span class="unit">mol</span> of water is formed. Calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>. Include the sign.</p>
      stem: "<p>在一個中和反應中，形成 0.0500 <span class=\"unit\">mol</span> 水時，溶液得到 2.85 <span class=\"unit\">kJ</span> 的熱。計算 Δ<i>H</i>，以 <span class=\"unit\">kJ mol-1</span> 表示。要寫出正負號。</p>",
      hints: [
        // EN: Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "Δ<i>H</i> = −<i>Q</i>/<i>n</i>。",
        // EN: The solution gained heat, so the reaction released it.
        "溶液得到熱，所以反應釋放了熱。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = −<span class="frac"><span>2.85 kJ</span><span>0.0500 mol</span></span> = <strong>−57.0 <span class="unit">kJ mol-1</span></strong></div><p>Negative: exothermic.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = −<span class=\"frac\"><span>2.85 kJ</span><span>0.0500 mol</span></span> = <strong>−57.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>為負：放熱。</p>",
    },

    // ── r1-1-q025 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q025": {
      // EN: <p>30.0 <span class="unit">cm3</span> of 2.00 <span class="unit">mol dm-3</span> hydrochloric acid is mixed with 30.0 <span class="unit">cm3</span> of 2.00 <span class="unit">mol dm-3</span> sodium hydroxide in a polystyrene cup. The temperature rises by 13.4 °C.</p><p><span class="chem">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span></p><p>Calculate the enthalpy change of neutralization, in <span class="unit">kJ mol-1</span>. Assume the density of the solution is 1.00 <span class="unit">g cm-3</span> and <i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>.</p>
      stem: "<p>在聚苯乙烯杯中，把 30.0 <span class=\"unit\">cm3</span> 2.00 <span class=\"unit\">mol dm-3</span> 鹽酸與 30.0 <span class=\"unit\">cm3</span> 2.00 <span class=\"unit\">mol dm-3</span> 氫氧化鈉混合。溫度上升 13.4 °C。</p><p><span class=\"chem\">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span></p><p>計算中和焓變，以 <span class=\"unit\">kJ mol-1</span> 表示。假設溶液的密度為 1.00 <span class=\"unit\">g cm-3</span>，<i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span>。</p>",
      hints: [
        // EN: The mass is that of both solutions together.
        "質量是兩種溶液加起來的質量。",
        // EN: <i>n</i>(H<sub>2</sub>O) = 2.00 × 0.0300 mol. Remember the sign.
        "<i>n</i>(H<sub>2</sub>O) = 2.00 × 0.0300 mol。記得正負號。",
      ],
      // EN: <div class="worked__math"><i>m</i> = 30.0 + 30.0 = 60.0 g</div><div class="worked__math"><i>Q</i> = 60.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 13.4 K = 3361 J = 3.361 kJ</div><div class="worked__math"><i>n</i> = 2.00 <span class="unit">mol dm-3</span> × 0.0300 <span class="unit">dm3</span> = 0.0600 mol</div><div class="worked__math">Δ<i>H</i> = −3.361 kJ ÷ 0.0600 mol = <strong>−56.0 <span class="unit">kJ mol-1</span></strong></div><p>Common wrong answers: −28.0 (mass of one solution only), −56 000 (J not converted), +56.0 (sign).</p>
      solution: "<div class=\"worked__math\"><i>m</i> = 30.0 + 30.0 = 60.0 g</div><div class=\"worked__math\"><i>Q</i> = 60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 13.4 K = 3361 J = 3.361 kJ</div><div class=\"worked__math\"><i>n</i> = 2.00 <span class=\"unit\">mol dm-3</span> × 0.0300 <span class=\"unit\">dm3</span> = 0.0600 mol</div><div class=\"worked__math\">Δ<i>H</i> = −3.361 kJ ÷ 0.0600 mol = <strong>−56.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>常見的錯誤答案：−28.0（只用了一種溶液的質量）、−56 000（沒有把 J 換算）、+56.0（正負號）。</p>",
    },

    // ── r1-1-q026 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q026": {
      // EN: <p>A spirit burner containing propan-1-ol, <span class="chem">C3H7OH</span>, heats 200.0 g of water. The burner loses 0.512 g and the water temperature rises by 14.6 °C.</p><p>Calculate the enthalpy change of combustion of propan-1-ol from these results, in <span class="unit">kJ mol-1</span>. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>
      stem: "<p>一盞盛有丙-1-醇 <span class=\"chem\">C3H7OH</span> 的酒精燈，加熱 200.0 g 水。酒精燈減輕了 0.512 g，水溫上升 14.6 °C。</p><p>根據這些結果，計算丙-1-醇的燃燒焓變，以 <span class=\"unit\">kJ mol-1</span> 表示。<i>A</i><sub>r</sub>：C = 12.01，H = 1.01，O = 16.00。</p>",
      hints: [
        // EN: <i>Q</i> uses the 200.0 g of water. <i>n</i> uses the 0.512 g of fuel.
        "<i>Q</i> 用 200.0 g 水。<i>n</i> 用 0.512 g 燃料。",
        // EN: <i>M</i>(C<sub>3</sub>H<sub>7</sub>OH) = 3(12.01) + 8(1.01) + 16.00.
        "<i>M</i>(C<sub>3</sub>H<sub>7</sub>OH) = 3(12.01) + 8(1.01) + 16.00。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 200.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 14.6 K = 12 206 J = 12.206 kJ</div><div class="worked__math"><i>M</i> = 3(12.01) + 8(1.01) + 16.00 = 60.11 <span class="unit">g mol-1</span></div><div class="worked__math"><i>n</i> = 0.512 g ÷ 60.11 <span class="unit">g mol-1</span> = 0.008518 mol</div><div class="worked__math">Δ<i>H</i> = −12.206 kJ ÷ 0.008518 mol = <strong>−1430 <span class="unit">kJ mol-1</span></strong> (−1433)</div><p>This is much less exothermic than the literature value (about −2020 kJ mol<sup>−1</sup>) because of heat loss and incomplete combustion.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = 200.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 14.6 K = 12 206 J = 12.206 kJ</div><div class=\"worked__math\"><i>M</i> = 3(12.01) + 8(1.01) + 16.00 = 60.11 <span class=\"unit\">g mol-1</span></div><div class=\"worked__math\"><i>n</i> = 0.512 g ÷ 60.11 <span class=\"unit\">g mol-1</span> = 0.008518 mol</div><div class=\"worked__math\">Δ<i>H</i> = −12.206 kJ ÷ 0.008518 mol = <strong>−1430 <span class=\"unit\">kJ mol-1</span></strong> (−1433)</div><p>這個結果的放熱程度遠小於文獻值（約 −2020 kJ mol<sup>−1</sup>），原因是熱損失和不完全燃燒。</p>",
    },

    // ── r1-1-q027 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q027": {
      // EN: <p>2.00 g of zinc powder (an excess) is added to 50.0 <span class="unit">cm3</span> of 0.400 <span class="unit">mol dm-3</span> copper(II) sulfate solution. The corrected temperature rise is 19.8 K.</p><p><span class="chem">Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)</span></p><p>What is Δ<i>H</i>, in <span class="unit">kJ mol-1</span>? (<i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>, density of solution 1.00 <span class="unit">g cm-3</span>, <i>A</i><sub>r</sub>(Zn) = 65.38)</p>
      stem: "<p>把 2.00 g 鋅粉（過量）加入 50.0 <span class=\"unit\">cm3</span> 0.400 <span class=\"unit\">mol dm-3</span> 硫酸銅(II)溶液中。修正後的升溫為 19.8 K。</p><p><span class=\"chem\">Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)</span></p><p>Δ<i>H</i> 是多少，以 <span class=\"unit\">kJ mol-1</span> 表示？（<i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span>，溶液密度 1.00 <span class=\"unit\">g cm-3</span>，<i>A</i><sub>r</sub>(Zn) = 65.38）</p>",
      options: [
        // EN: −207
        "−207",
        // EN: −135
        "−135",
        // EN: +207
        "+207",
        // EN: −4.14
        "−4.14",
      ],
      hints: [
        // EN: Which reactant is used up completely?
        "哪一種反應物被完全用盡？",
        // EN: <i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 mol.
        "<i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 mol。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 50.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 19.8 K = 4138 J = 4.138 kJ</div><div class="worked__math"><i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 = 0.0200 mol (Zn: 2.00 ÷ 65.38 = 0.0306 mol, in excess)</div><div class="worked__math">Δ<i>H</i> = −4.138 kJ ÷ 0.0200 mol = <strong>−207 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\"><i>Q</i> = 50.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 19.8 K = 4138 J = 4.138 kJ</div><div class=\"worked__math\"><i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 = 0.0200 mol（Zn：2.00 ÷ 65.38 = 0.0306 mol，過量）</div><div class=\"worked__math\">Δ<i>H</i> = −4.138 kJ ÷ 0.0200 mol = <strong>−207 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option B): You divided by the amount of zinc (0.0306 mol). Zinc is in excess, so not all of it reacts. Use the limiting reactant, copper(II) sulfate.
        "1": "你除以了鋅的量（0.0306 mol）。鋅是過量的，所以並非全部都反應。要用限量反應物硫酸銅(II)。",
        // EN (option C): The solution warmed up, so the reaction is exothermic and Δ<i>H</i> must be negative.
        "2": "溶液變暖了，所以反應是放熱的，Δ<i>H</i> 必須是負的。",
        // EN (option D): This is <i>Q</i> in kJ for this experiment. Δ<i>H</i> is per mole: divide by <i>n</i>.
        "3": "這是這次實驗以 kJ 計的 <i>Q</i>。Δ<i>H</i> 是每摩爾的：要除以 <i>n</i>。",
      },
    },

    // ── r1-1-q028 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q028": {
      // EN: <p>4.04 g of potassium nitrate, <span class="chem">KNO3</span>, is dissolved in 40.0 g of water. The temperature falls from 22.4 °C to 14.3 °C.</p><p>Calculate the enthalpy change of solution of potassium nitrate, in <span class="unit">kJ mol-1</span>. Use the mass of water as <i>m</i>, and include the sign. <i>A</i><sub>r</sub>: K = 39.10, N = 14.01, O = 16.00.</p>
      stem: "<p>把 4.04 g 硝酸鉀 <span class=\"chem\">KNO3</span> 溶解在 40.0 g 水中。溫度由 22.4 °C 降至 14.3 °C。</p><p>計算硝酸鉀的溶解焓變，以 <span class=\"unit\">kJ mol-1</span> 表示。用水的質量作 <i>m</i>，並寫出正負號。<i>A</i><sub>r</sub>：K = 39.10，N = 14.01，O = 16.00。</p>",
      hints: [
        // EN: Δ<i>T</i> = 14.3 − 22.4 is negative, so <i>Q</i> for the water is negative.
        "Δ<i>T</i> = 14.3 − 22.4 為負，所以水的 <i>Q</i> 為負。",
        // EN: <i>M</i>(KNO<sub>3</sub>) = 101.11 g mol<sup>−1</sup>. Δ<i>H</i> = −<i>Q</i>/<i>n</i> then comes out positive.
        "<i>M</i>(KNO<sub>3</sub>) = 101.11 g mol<sup>−1</sup>。Δ<i>H</i> = −<i>Q</i>/<i>n</i> 算出來就是正的。",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 14.3 − 22.4 = −8.1 K</div><div class="worked__math"><i>Q</i> = 40.0 g × 4.18 <span class="unit">J g-1 K-1</span> × (−8.1 K) = −1354 J = −1.354 kJ</div><div class="worked__math"><i>n</i> = 4.04 g ÷ 101.11 <span class="unit">g mol-1</span> = 0.03996 mol</div><div class="worked__math">Δ<i>H</i> = −(−1.354 kJ) ÷ 0.03996 mol = <strong>+33.9 <span class="unit">kJ mol-1</span></strong></div><p>Positive: endothermic, as the fall in temperature shows.</p>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 14.3 − 22.4 = −8.1 K</div><div class=\"worked__math\"><i>Q</i> = 40.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × (−8.1 K) = −1354 J = −1.354 kJ</div><div class=\"worked__math\"><i>n</i> = 4.04 g ÷ 101.11 <span class=\"unit\">g mol-1</span> = 0.03996 mol</div><div class=\"worked__math\">Δ<i>H</i> = −(−1.354 kJ) ÷ 0.03996 mol = <strong>+33.9 <span class=\"unit\">kJ mol-1</span></strong></div><p>為正：吸熱，與溫度下降相符。</p>",
    },

    // ── r1-1-q029 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q029": {
      // EN: <p>A student calculates the enthalpy change of a reaction between two aqueous solutions from the temperature rise in a polystyrene cup.</p><p>State <strong>two</strong> assumptions the student makes in the calculation.</p>
      stem: "<p>一位學生根據聚苯乙烯杯中的升溫，計算兩種水溶液之間反應的焓變。</p><p>說出該學生在計算中作出的<strong>兩個</strong>假設。</p>",
      hints: [
        // EN: How does the student turn a volume into a mass, and which value of <i>c</i> do they use?
        "學生怎樣把體積變成質量？他們用的是哪一個 <i>c</i> 值？",
        // EN: Where does the student assume all the energy goes?
        "學生假設所有能量去了哪裏？",
      ],
      // EN: <p>Each assumption lets the student use a simple equation: density 1.00 g cm<sup>−3</sup> turns cm<sup>3</sup> into g; <i>c</i> of water lets them use 4.18; no heat loss means the water’s <i>Q</i> equals the reaction’s energy.</p>
      solution: "<p>每個假設都讓學生可以使用簡單的方程式：密度 1.00 g cm<sup>−3</sup> 把 cm<sup>3</sup> 變成 g；用水的 <i>c</i> 就可以使用 4.18；沒有熱損失，水的 <i>Q</i> 就等於反應的能量。</p>",
      // EN: <p>Any two of: the density of the solution is 1.00 g cm<sup>−3</sup> (so 1 cm<sup>3</sup> has a mass of 1 g); the specific heat capacity of the solution is the same as that of water, 4.18 J g<sup>−1</sup> K<sup>−1</sup>; all the heat released goes into the solution (none is lost to the cup, thermometer or air); the reaction goes to completion.</p>
      answer: "<p>以下任何兩項：溶液的密度為 1.00 g cm<sup>−3</sup>（所以 1 cm<sup>3</sup> 的質量是 1 g）；溶液的比熱容量與水相同，即 4.18 J g<sup>−1</sup> K<sup>−1</sup>；釋放的熱全部進入溶液（沒有損失到杯、溫度計或空氣）；反應進行完全。</p>",
      markscheme: [
        // EN: One assumption: density of solution = 1.00 g cm⁻³ OR specific heat capacity of solution = that of water (4.18 J g⁻¹ K⁻¹).
        "一個假設：溶液密度 = 1.00 g cm⁻³ 或 溶液的比熱容量 = 水的比熱容量（4.18 J g⁻¹ K⁻¹）。",
        // EN: A second, different assumption: no heat lost to the surroundings / cup absorbs no heat OR the reaction is complete.
        "第二個不同的假設：沒有熱損失到周圍環境／杯不吸收熱 或 反應進行完全。",
      ],
    },

    // ── r1-1-q030 · short · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q030": {
      // EN: <p>A student uses a spirit burner under a metal can of water to find the enthalpy change of combustion of methanol. The result is −430 <span class="unit">kJ mol-1</span>, but the literature value is about −726 <span class="unit">kJ mol-1</span>.</p><p>Suggest <strong>two</strong> reasons for the difference and <strong>one</strong> improvement to the method.</p>
      stem: "<p>一位學生在盛水的金屬罐下面放一盞酒精燈，以求甲醇的燃燒焓變。結果是 −430 <span class=\"unit\">kJ mol-1</span>，但文獻值約為 −726 <span class=\"unit\">kJ mol-1</span>。</p><p>提出造成差異的<strong>兩個</strong>原因，以及<strong>一項</strong>對方法的改善。</p>",
      hints: [
        // EN: Where can the energy from the flame go, other than into the water?
        "火焰的能量除了進入水，還可以去哪裏？",
        // EN: Does all the fuel lost from the burner burn completely?
        "酒精燈減少的燃料，是否全部都完全燃燒了？",
      ],
      // EN: <p>All the main errors make the measured value less exothermic. The best answers say where the energy goes and pair each improvement with the error it reduces. Repeating the experiment does not help, because these are systematic errors.</p>
      solution: "<p>所有主要的誤差，都使量度值的放熱程度偏小。最好的答案會說明能量去了哪裏，並把每項改善與它所減少的誤差配對。重複實驗沒有幫助，因為這些都是系統誤差。</p>",
      // EN: <p>Reasons: heat is lost to the surroundings (air around the flame and can, the can itself) instead of reaching the water; incomplete combustion (soot) releases less energy; some methanol evaporates from the wick, so the mass loss is larger than the mass burned. Improvement: use a draught shield and a lid on the can (or insulate the can), keep the flame close to the can, cap the burner as soon as it is put out.</p>
      answer: "<p>原因：熱損失到周圍環境（火焰和罐周圍的空氣，以及罐本身），而沒有傳到水中；不完全燃燒（煙炱）釋放的能量較少；有些甲醇從燈芯蒸發，所以質量的減少大於燃燒掉的質量。改善：使用擋風罩，並給罐加蓋（或給罐隔熱），使火焰靠近罐，熄火後立即蓋上燈帽。</p>",
      markscheme: [
        // EN: Heat lost to the surroundings / air / can, so less heat reaches the water and ΔT is smaller.
        "熱損失到周圍環境／空氣／罐，所以傳到水中的熱較少，ΔT 較小。",
        // EN: A second reason: incomplete combustion (soot / CO) OR evaporation of the fuel from the wick, so n is overestimated.
        "第二個原因：不完全燃燒（煙炱／CO） 或 燃料從燈芯蒸發，所以 n 被高估。",
        // EN: An improvement that matches a stated reason: draught shield / lid / insulation / flame closer to the can / cap the burner and weigh straight away. (Do not accept “be more careful” or “repeat”.)
        "與所述原因相配的改善：擋風罩／蓋／隔熱／火焰靠近罐／蓋上燈帽並立即稱重。（不接受「更小心」或「重複」。）",
      ],
    },

    // ── r1-1-q031 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q031": {
      // EN: <p>Mixing 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid with 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali gives a temperature rise of Δ<i>T</i>.</p><p>What is the temperature rise when 50 <span class="unit">cm3</span> of each solution, at the same concentrations, are mixed?</p>
      stem: "<p>把 25 <span class=\"unit\">cm3</span> 1.0 <span class=\"unit\">mol dm-3</span> 酸與 25 <span class=\"unit\">cm3</span> 1.0 <span class=\"unit\">mol dm-3</span> 鹼混合，得到 Δ<i>T</i> 的升溫。</p><p>如果把濃度相同的兩種溶液各 50 <span class=\"unit\">cm3</span> 混合，升溫是多少？</p>",
      options: [
        // EN: 2Δ<i>T</i>
        "2Δ<i>T</i>",
        // EN: ½Δ<i>T</i>
        "½Δ<i>T</i>",
        // EN: 4Δ<i>T</i>
        "4Δ<i>T</i>",
        // EN: Δ<i>T</i>
        "Δ<i>T</i>",
      ],
      hints: [
        // EN: What happens to <i>n</i>, and to <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i>?
        "<i>n</i> 會怎樣？<i>Q</i> = <i>mc</i>Δ<i>T</i> 中的 <i>m</i> 又會怎樣？",
      ],
      // EN: <p>Doubling both volumes doubles the amount reacting (so the heat released doubles) and doubles the mass of solution. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) stays the same.</p>
      solution: "<p>兩種體積都加倍，反應的量加倍（所以釋放的熱加倍），溶液的質量也加倍。Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) 保持不變。</p>",
      misconception: {
        // EN (option A): Twice as much heat is released, but it is shared by twice the mass of solution, so the temperature rise is the same.
        "0": "釋放的熱是兩倍，但它由兩倍質量的溶液分享，所以升溫相同。",
        // EN (option B): The larger volume does not dilute the heat: the heat released doubles as well.
        "1": "較大的體積不會把熱沖淡：釋放的熱也加倍了。",
        // EN (option C): Only the amounts double, not anything else. The heat doubles and the mass doubles.
        "2": "不是只有量加倍，別的都不變。熱加倍，質量也加倍。",
      },
    },

    // ── r1-1-q032 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q032": {
      // EN: <p>Mixing 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid with 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali gives a temperature rise of Δ<i>T</i> and an enthalpy change Δ<i>H</i>.</p><p>The experiment is repeated with 25 <span class="unit">cm3</span> of each solution at 2.0 <span class="unit">mol dm-3</span>. What are the new temperature rise and enthalpy change?</p>
      stem: "<p>把 25 <span class=\"unit\">cm3</span> 1.0 <span class=\"unit\">mol dm-3</span> 酸與 25 <span class=\"unit\">cm3</span> 1.0 <span class=\"unit\">mol dm-3</span> 鹼混合，得到 Δ<i>T</i> 的升溫和 Δ<i>H</i> 的焓變。</p><p>用兩種溶液各 25 <span class=\"unit\">cm3</span>，濃度為 2.0 <span class=\"unit\">mol dm-3</span>，重複實驗。新的升溫和焓變是多少？</p>",
      options: [
        // EN: 2Δ<i>T</i> and Δ<i>H</i>
        "2Δ<i>T</i> 和 Δ<i>H</i>",
        // EN: 2Δ<i>T</i> and 2Δ<i>H</i>
        "2Δ<i>T</i> 和 2Δ<i>H</i>",
        // EN: Δ<i>T</i> and 2Δ<i>H</i>
        "Δ<i>T</i> 和 2Δ<i>H</i>",
        // EN: Δ<i>T</i> and Δ<i>H</i>
        "Δ<i>T</i> 和 Δ<i>H</i>",
      ],
      hints: [
        // EN: Which changes: the amount reacting, the mass of solution, or both?
        "哪一個有改變：反應的量、溶液的質量，還是兩者都變？",
      ],
      // EN: <p>Twice as many moles react in the same 50 g of solution, so twice the heat warms the same mass: Δ<i>T</i> doubles. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: both <i>Q</i> and <i>n</i> double, so Δ<i>H</i> is unchanged.</p>
      solution: "<p>在同樣的 50 g 溶液中，有兩倍摩爾數的物質反應，所以兩倍的熱加熱同樣的質量：Δ<i>T</i> 加倍。Δ<i>H</i> = −<i>Q</i>/<i>n</i>：<i>Q</i> 和 <i>n</i> 都加倍，所以 Δ<i>H</i> 不變。</p>",
      misconception: {
        // EN (option B): Δ<i>T</i> doubles, but Δ<i>H</i> is per mole. Twice the heat divided by twice the moles gives the same Δ<i>H</i>.
        "1": "Δ<i>T</i> 加倍，但 Δ<i>H</i> 是每摩爾的。兩倍的熱除以兩倍的摩爾數，得出相同的 Δ<i>H</i>。",
        // EN (option C): The mass of solution is unchanged while the heat released doubles, so Δ<i>T</i> must change. Δ<i>H</i> per mole does not.
        "2": "溶液質量不變，而釋放的熱加倍，所以 Δ<i>T</i> 一定會改變。每摩爾的 Δ<i>H</i> 則不會。",
        // EN (option D): Twice the amount reacts in the same mass of solution, so the solution warms twice as much.
        "3": "兩倍的量在相同質量的溶液中反應，所以溶液的升溫是兩倍。",
      },
    },

    // ── r1-1-q033 · order · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q033": {
      // EN: <p>Put these steps for processing solution-calorimetry data in order.</p>
      stem: "<p>把處理溶液量熱法數據的這些步驟排好次序。</p>",
      options: [
        // EN: Plot temperature against time and extrapolate the cooling line back to the time of mixing to find Δ<i>T</i>.
        "把溫度對時間作圖，並把冷卻線外推回混合的時間，以求 Δ<i>T</i>。",
        // EN: Calculate the heat gained by the solution with <i>Q</i> = <i>mc</i>Δ<i>T</i>.
        "用 <i>Q</i> = <i>mc</i>Δ<i>T</i> 計算溶液得到的熱。",
        // EN: Calculate the amount, in mol, of the limiting reactant.
        "計算限量反應物的物質的量，以 mol 表示。",
        // EN: Divide <i>Q</i>, in kJ, by the amount to find Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "把以 kJ 表示的 <i>Q</i> 除以物質的量，求 Δ<i>H</i> = −<i>Q</i>/<i>n</i>。",
        // EN: Write the answer with its sign and the unit kJ mol<sup>−1</sup>.
        "寫出答案，連同正負號和單位 kJ mol<sup>−1</sup>。",
      ],
      hints: [
        // EN: You need Δ<i>T</i> before you can find <i>Q</i>.
        "先要有 Δ<i>T</i>，才能求 <i>Q</i>。",
      ],
      // EN: <p>Δ<i>T</i> from the graph → <i>Q</i> = <i>mc</i>Δ<i>T</i> → <i>n</i> of the limiting reactant → Δ<i>H</i> = −<i>Q</i>/<i>n</i> → sign and unit. (Finding <i>n</i> could come before <i>Q</i>; it only has to come before the division.)</p>
      solution: "<p>由圖求 Δ<i>T</i> → <i>Q</i> = <i>mc</i>Δ<i>T</i> → 限量反應物的 <i>n</i> → Δ<i>H</i> = −<i>Q</i>/<i>n</i> → 正負號和單位。（求 <i>n</i> 也可以在 <i>Q</i> 之前；它只需要在相除之前完成。）</p>",
    },

    // ── r1-1-q034 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q034": {
      // EN: <p>A solution is steady at 19.8 °C. Two solutions are mixed at 3.0 min and the temperature is read every minute:</p><div class="table-scroll"><table class="data"><caption>Temperature readings after mixing</caption><thead><tr><th scope="col" class="num">time / min</th><th scope="col" class="num">temperature / °C</th></tr></thead><tbody><tr><td class="num">4.0</td><td class="num">26.1</td></tr><tr><td class="num">5.0</td><td class="num">25.9</td></tr><tr><td class="num">6.0</td><td class="num">25.7</td></tr><tr><td class="num">7.0</td><td class="num">25.5</td></tr><tr><td class="num">8.0</td><td class="num">25.3</td></tr></tbody></table></div><p>Extrapolate the cooling line back to the time of mixing and determine the corrected temperature change, in K.</p>
      stem: "<p>某溶液穩定在 19.8 °C。在 3.0 min 把兩種溶液混合，並每分鐘讀取溫度：</p><div class=\"table-scroll\"><table class=\"data\"><caption>混合後的溫度讀數</caption><thead><tr><th scope=\"col\" class=\"num\">時間 / min</th><th scope=\"col\" class=\"num\">溫度 / °C</th></tr></thead><tbody><tr><td class=\"num\">4.0</td><td class=\"num\">26.1</td></tr><tr><td class=\"num\">5.0</td><td class=\"num\">25.9</td></tr><tr><td class=\"num\">6.0</td><td class=\"num\">25.7</td></tr><tr><td class=\"num\">7.0</td><td class=\"num\">25.5</td></tr><tr><td class=\"num\">8.0</td><td class=\"num\">25.3</td></tr></tbody></table></div><p>把冷卻線外推回混合的時間，並求出修正後的溫度變化，以 K 表示。</p>",
      hints: [
        // EN: After the peak the temperature falls by the same amount every minute. How much?
        "最高點之後，溫度每分鐘下降的幅度相同。是多少？",
        // EN: Go back from 25.9 °C at 5.0 min to 3.0 min: that is 2 minutes of cooling to add back.
        "從 5.0 min 的 25.9 °C 回推到 3.0 min：即要加回 2 分鐘的冷卻量。",
      ],
      // EN: <div class="worked__math">cooling rate = 0.2 °C per minute</div><div class="worked__math">temperature at 3.0 min = 25.9 + 2 × 0.2 = 26.3 °C</div><div class="worked__math">Δ<i>T</i> = 26.3 − 19.8 = <strong>6.5 K</strong></div><p>Using the highest reading alone gives 26.1 − 19.8 = 6.3 K, which is too small because heat was already being lost before the peak.</p>
      solution: "<div class=\"worked__math\">冷卻速率 = 每分鐘 0.2 °C</div><div class=\"worked__math\">3.0 min 時的溫度 = 25.9 + 2 × 0.2 = 26.3 °C</div><div class=\"worked__math\">Δ<i>T</i> = 26.3 − 19.8 = <strong>6.5 K</strong></div><p>只用最高讀數，得出 26.1 − 19.8 = 6.3 K，這偏小，因為在到達最高點之前已有熱損失。</p>",
    },

    // ── r1-1-q035 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q035": {
      // EN: <p>A thermometer is read to ±0.1 °C. The initial temperature is 21.3 °C and the final temperature is 29.8 °C.</p><p>What is the absolute uncertainty in Δ<i>T</i>?</p>
      stem: "<p>溫度計讀數至 ±0.1 °C。初始溫度為 21.3 °C，最終溫度為 29.8 °C。</p><p>Δ<i>T</i> 的絕對不確定度是多少？</p>",
      options: [
        // EN: ±0.2 °C
        "±0.2 °C",
        // EN: ±0.1 °C
        "±0.1 °C",
        // EN: ±0.05 °C
        "±0.05 °C",
        // EN: ±2.4 °C
        "±2.4 °C",
      ],
      hints: [
        // EN: Δ<i>T</i> = final − initial. What happens to absolute uncertainties when you add or subtract?
        "Δ<i>T</i> = 終值 − 初值。加減時，絕對不確定度會怎樣？",
      ],
      // EN: <p>Δ<i>T</i> = 29.8 − 21.3 = 8.5 °C. For a difference, add the absolute uncertainties: ±0.1 + ±0.1 = ±0.2 °C. As a percentage, 0.2 ÷ 8.5 × 100 = 2.4 %.</p>
      solution: "<p>Δ<i>T</i> = 29.8 − 21.3 = 8.5 °C。對於差值，要把絕對不確定度相加：±0.1 + ±0.1 = ±0.2 °C。以百分率表示，0.2 ÷ 8.5 × 100 = 2.4 %。</p>",
      misconception: {
        // EN (option B): Δ<i>T</i> comes from two readings, each with its own uncertainty. When you subtract, the absolute uncertainties add.
        "1": "Δ<i>T</i> 來自兩個讀數，每個都有自己的不確定度。相減時，絕對不確定度要相加。",
        // EN (option C): Halving the uncertainty is not a rule for differences. The absolute uncertainties of the two readings add.
        "2": "對差值而言，沒有把不確定度減半這個規則。兩個讀數的絕對不確定度要相加。",
        // EN (option D): 2.4 is the <em>percentage</em> uncertainty (0.2 ÷ 8.5 × 100), not the absolute uncertainty.
        "3": "2.4 是<em>百分</em>不確定度（0.2 ÷ 8.5 × 100），不是絕對不確定度。",
      },
    },

    // ── r1-1-q036 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q036": {
      // EN: <p>State what is meant by the <strong>standard enthalpy change of a reaction</strong>, Δ<i>H</i><sup>⦵</sup>, including the conditions.</p>
      stem: "<p>說明<strong>反應的標準焓變</strong> Δ<i>H</i><sup>⦵</sup> 是甚麼意思，包括條件。</p>",
      hints: [
        // EN: Two parts: what Δ<i>H</i> is, and what “standard” adds.
        "有兩部分：Δ<i>H</i> 是甚麼，以及「標準」加入了甚麼。",
      ],
      // EN: <p>Δ<i>H</i> is the heat transferred at constant pressure. The ⦵ symbol adds the standard conditions: 100 kPa, 298 K and standard states. The unit is kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i> 是在恆壓下轉移的熱。⦵ 符號加入了標準條件：100 kPa、298 K 和標準狀態。單位是 kJ mol<sup>−1</sup>。</p>",
      // EN: <p>The heat transferred (energy change) at constant pressure for the reaction, per mole as written, under standard conditions: 100 kPa and 298 K, with all substances in their standard states (solutions at 1 mol dm<sup>−3</sup>).</p>
      answer: "<p>反應在標準條件（100 kPa 和 298 K，所有物質處於標準狀態，溶液為 1 mol dm<sup>−3</sup>）下，於恆壓下轉移的熱（能量變化），按所寫的每摩爾計。</p>",
      markscheme: [
        // EN: Heat transferred / energy change at constant pressure (per mole of reaction).
        "在恆壓下轉移的熱／能量變化（每摩爾反應）。",
        // EN: Under standard conditions: 100 kPa and 298 K (25 °C), with substances in their standard states.
        "在標準條件下：100 kPa 和 298 K（25 °C），物質處於標準狀態。",
      ],
    },

    // ── r1-1-q037 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q037": {
      // EN: <p>The enthalpy change of combustion of ethanol, <span class="chem">C2H5OH</span>, is −1367 <span class="unit">kJ mol-1</span> (given). In a spirit burner experiment, only 45.0 % of the heat released reaches the water.</p><p>Calculate the mass of ethanol, in g, that must be burned to raise the temperature of 250 g of water by 40.0 K. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>
      stem: "<p>乙醇 <span class=\"chem\">C2H5OH</span> 的燃燒焓變為 −1367 <span class=\"unit\">kJ mol-1</span>（已給）。在一次酒精燈實驗中，釋放的熱只有 45.0 % 傳到水中。</p><p>計算要燃燒多少質量的乙醇（以 g 表示），才能使 250 g 水升溫 40.0 K。<i>A</i><sub>r</sub>：C = 12.01，H = 1.01，O = 16.00。</p>",
      hints: [
        // EN: First find the heat the water must gain with <i>Q</i> = <i>mc</i>Δ<i>T</i>.
        "先用 <i>Q</i> = <i>mc</i>Δ<i>T</i> 求水必須得到的熱。",
        // EN: The fuel must release more than this: divide by 0.450. Then use 1367 kJ per mole to find the moles of ethanol.
        "燃料必須釋放比這更多的熱：除以 0.450。然後用每摩爾 1367 kJ 求乙醇的摩爾數。",
      ],
      // EN: <div class="worked__math"><i>Q</i>(water) = 250 g × 4.18 <span class="unit">J g-1 K-1</span> × 40.0 K = 41 800 J = 41.8 kJ</div><div class="worked__math">heat released by the fuel = 41.8 kJ ÷ 0.450 = 92.89 kJ</div><div class="worked__math"><i>n</i>(ethanol) = 92.89 kJ ÷ 1367 <span class="unit">kJ mol-1</span> = 0.06795 mol</div><div class="worked__math"><i>m</i> = 0.06795 mol × 46.08 <span class="unit">g mol-1</span> = <strong>3.13 g</strong></div><p>If you forgot the efficiency you would get 1.41 g; multiplying by 0.450 instead of dividing gives 0.634 g. Less heat reaching the water means <em>more</em> fuel is needed.</p>
      solution: "<div class=\"worked__math\"><i>Q</i>(水) = 250 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 40.0 K = 41 800 J = 41.8 kJ</div><div class=\"worked__math\">燃料釋放的熱 = 41.8 kJ ÷ 0.450 = 92.89 kJ</div><div class=\"worked__math\"><i>n</i>(乙醇) = 92.89 kJ ÷ 1367 <span class=\"unit\">kJ mol-1</span> = 0.06795 mol</div><div class=\"worked__math\"><i>m</i> = 0.06795 mol × 46.08 <span class=\"unit\">g mol-1</span> = <strong>3.13 g</strong></div><p>如果忘記了效率，會得到 1.41 g；如果乘以 0.450 而不是除以，會得到 0.634 g。傳到水中的熱較少，表示需要<em>更多</em>燃料。</p>",
    },

    // ── r1-1-q038 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q038": {
      // EN: <p>25.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid is mixed with 35.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> sodium hydroxide. The corrected temperature rise is 5.6 K.</p><p>Calculate the enthalpy change of neutralization, in <span class="unit">kJ mol-1</span>. Assume density 1.00 <span class="unit">g cm-3</span> and <i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>.</p>
      stem: "<p>把 25.0 <span class=\"unit\">cm3</span> 1.00 <span class=\"unit\">mol dm-3</span> 鹽酸與 35.0 <span class=\"unit\">cm3</span> 1.00 <span class=\"unit\">mol dm-3</span> 氫氧化鈉混合。修正後的升溫為 5.6 K。</p><p>計算中和焓變，以 <span class=\"unit\">kJ mol-1</span> 表示。假設密度為 1.00 <span class=\"unit\">g cm-3</span>，<i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span>。</p>",
      hints: [
        // EN: The amounts of acid and alkali are not equal. Which one runs out first?
        "酸和鹼的量並不相等。哪一個先用盡？",
        // EN: Mass = total volume. <i>n</i> = amount of the limiting reactant, the acid.
        "質量 = 總體積。<i>n</i> = 限量反應物（酸）的量。",
      ],
      // EN: <div class="worked__math"><i>n</i>(HCl) = 0.0250 mol; <i>n</i>(NaOH) = 0.0350 mol; 1 : 1, so HCl is limiting and 0.0250 mol H<sub>2</sub>O forms</div><div class="worked__math"><i>Q</i> = 60.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 5.6 K = 1404 J = 1.404 kJ</div><div class="worked__math">Δ<i>H</i> = −1.404 kJ ÷ 0.0250 mol = <strong>−56.2 <span class="unit">kJ mol-1</span></strong></div><p>Dividing by the amount of NaOH (the excess) gives −40.1 <span class="unit">kJ mol-1</span>, which is wrong: only 0.0250 mol of reaction happened.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(HCl) = 0.0250 mol; <i>n</i>(NaOH) = 0.0350 mol; 1 : 1，所以 HCl 是限量反應物，形成 0.0250 mol H<sub>2</sub>O</div><div class=\"worked__math\"><i>Q</i> = 60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 5.6 K = 1404 J = 1.404 kJ</div><div class=\"worked__math\">Δ<i>H</i> = −1.404 kJ ÷ 0.0250 mol = <strong>−56.2 <span class=\"unit\">kJ mol-1</span></strong></div><p>除以 NaOH（過量的一種）的量，得出 −40.1 <span class=\"unit\">kJ mol-1</span>，這是錯的：實際只有 0.0250 mol 的反應發生。</p>",
    },

    // ── r1-1-q039 · mcq · challenge · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q039": {
      // EN: <p>Experiment 1: 50 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid + 50 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali (reacting 1 : 1) gives a temperature rise Δ<i>T</i>.</p><p>Experiment 2: 100 <span class="unit">cm3</span> of the same acid + 50 <span class="unit">cm3</span> of the same alkali.</p><p>What is the temperature rise in experiment 2?</p>
      stem: "<p>實驗 1：50 <span class=\"unit\">cm3</span> 1.0 <span class=\"unit\">mol dm-3</span> 酸 + 50 <span class=\"unit\">cm3</span> 1.0 <span class=\"unit\">mol dm-3</span> 鹼（以 1 : 1 反應），得到升溫 Δ<i>T</i>。</p><p>實驗 2：100 <span class=\"unit\">cm3</span> 同一種酸 + 50 <span class=\"unit\">cm3</span> 同一種鹼。</p><p>實驗 2 的升溫是多少？</p>",
      options: [
        // EN: Δ<i>T</i>
        "Δ<i>T</i>",
        // EN: ⅔Δ<i>T</i>
        "⅔Δ<i>T</i>",
        // EN: 1½Δ<i>T</i>
        "1½Δ<i>T</i>",
        // EN: 2Δ<i>T</i>
        "2Δ<i>T</i>",
      ],
      hints: [
        // EN: Which reactant is limiting in experiment 2? Does the heat released change?
        "實驗 2 中哪一種反應物是限量反應物？釋放的熱有改變嗎？",
        // EN: Compare the masses of solution: 100 g and 150 g.
        "比較溶液的質量：100 g 和 150 g。",
      ],
      // EN: <p>The alkali is limiting in both, so the same 0.050 mol reacts and the same heat is released. In experiment 2 it is shared by 150 g instead of 100 g, so Δ<i>T</i> is 100/150 = ⅔ of the original.</p>
      solution: "<p>兩個實驗中，鹼都是限量反應物，所以反應的都是同樣的 0.050 mol，釋放的熱也相同。在實驗 2 中，這些熱由 150 g 而不是 100 g 分享，所以 Δ<i>T</i> 是原來的 100/150 = ⅔。</p>",
      misconception: {
        // EN (option A): The amount reacting is the same, so the heat released is the same, but it now warms 150 g instead of 100 g.
        "0": "反應的量相同，所以釋放的熱相同，但現在它要加熱 150 g，而不是 100 g。",
        // EN (option C): The extra acid has nothing to react with: the alkali is limiting in both experiments. More acid does not release more heat.
        "2": "多出來的酸沒有東西可以與它反應：兩個實驗中鹼都是限量反應物。更多的酸不會釋放更多的熱。",
        // EN (option D): Doubling the acid does not double the reaction, because the alkali runs out. It only adds mass to warm.
        "3": "酸加倍並不會使反應加倍，因為鹼會用盡。它只是多了要加熱的質量。",
      },
    },

    // ── r1-1-q040 · short · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q040": {
      // EN: <p>A student finds Δ<i>H</i> = −190 <span class="unit">kJ mol-1</span> for the reaction of excess zinc with copper(II) sulfate solution in an open beaker. A literature value is −218 <span class="unit">kJ mol-1</span> (given).</p><p>(a) Calculate the percentage error. (b) State whether the main error is random or systematic, with a reason. (c) Suggest one improvement.</p>
      stem: "<p>一位學生在敞口燒杯中，求過量鋅與硫酸銅(II)溶液反應的 Δ<i>H</i> = −190 <span class=\"unit\">kJ mol-1</span>。文獻值為 −218 <span class=\"unit\">kJ mol-1</span>（已給）。</p><p>(a) 計算百分誤差。(b) 說明主要誤差是隨機誤差還是系統誤差，並給出理由。(c) 提出一項改善。</p>",
      hints: [
        // EN: % error = |experimental − literature| ÷ |literature| × 100.
        "百分誤差 = |實驗值 − 文獻值| ÷ |文獻值| × 100。",
        // EN: Does heat loss make the answer too big sometimes and too small at other times?
        "熱損失是否有時使答案偏大，有時偏小？",
      ],
      // EN: <div class="worked__math">% error = <span class="frac"><span>218 − 190</span><span>218</span></span> × 100 = 12.8 %</div><p>Heat loss always pushes the result the same way, so it is systematic. A random error would scatter results on both sides of the true value, and averaging repeats would reduce it.</p>
      solution: "<div class=\"worked__math\">百分誤差 = <span class=\"frac\"><span>218 − 190</span><span>218</span></span> × 100 = 12.8 %</div><p>熱損失總是把結果推向同一方向，所以是系統誤差。隨機誤差會令結果散佈在真值兩邊，而把重複的結果取平均會減少它。</p>",
      // EN: <p>(a) % error = |−190 − (−218)| ÷ 218 × 100 = 12.8 % (13 %). (b) Systematic: heat loss to the surroundings always makes the measured temperature rise, and so |Δ<i>H</i>|, smaller, so repeating would not remove it. (c) Use an insulated (polystyrene) cup with a lid, and/or plot a temperature–time graph and extrapolate back to the time of mixing.</p>
      answer: "<p>(a) 百分誤差 = |−190 − (−218)| ÷ 218 × 100 = 12.8 %（13 %）。(b) 系統誤差：熱損失到周圍環境，總是使量度所得的升溫，以及 |Δ<i>H</i>|，偏小，所以重複實驗並不能消除它。(c) 使用有蓋的隔熱（聚苯乙烯）杯，及／或把溫度–時間圖外推回混合的時間。</p>",
      markscheme: [
        // EN: (a) 12.8 % (accept 13 %).
        "(a) 12.8 %（接受 13 %）。",
        // EN: (b) Systematic, because heat loss always acts in the same direction (the result is always too small in magnitude).
        "(b) 系統誤差，因為熱損失總是朝同一方向作用（結果的數值總是偏小）。",
        // EN: (c) Insulated cup / lid / extrapolation of a temperature–time graph to the time of mixing. (Do not accept “repeat the experiment”.)
        "(c) 隔熱杯／蓋／把溫度–時間圖外推到混合的時間。（不接受「重複實驗」。）",
      ],
    },

    // ── r1-1-q041 · multi · challenge · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q041": {
      // EN: <p>A student burns a fuel in a spirit burner under a metal can of water. Select <strong>all</strong> the changes that would bring the measured enthalpy change of combustion closer to the literature value.</p>
      stem: "<p>一位學生在盛水的金屬罐下用酒精燈燃燒一種燃料。選出<strong>所有</strong>能使量度所得的燃燒焓變更接近文獻值的改變。</p>",
      options: [
        // EN: Surround the burner and can with a draught shield.
        "用擋風罩圍住酒精燈和罐。",
        // EN: Stir the water during heating.
        "加熱時攪拌水。",
        // EN: Raise the can higher above the flame.
        "把罐升得離火焰更高。",
        // EN: Use a thermometer that reads to 0.01 °C instead of 0.1 °C.
        "改用讀數至 0.01 °C 的溫度計，而不是 0.1 °C 的。",
        // EN: Put a lid on the can.
        "給罐加蓋。",
      ],
      hints: [
        // EN: The main error is heat loss. Which changes reduce it or spread the heat through the water better?
        "主要誤差是熱損失。哪些改變能減少熱損失，或使熱在水中分佈得更均勻？",
      ],
      // EN: <p>A draught shield and a lid reduce heat loss to the air. Stirring spreads the heat evenly so the thermometer reads the true average temperature of the water. A more precise thermometer improves precision, not accuracy, and a higher can loses more heat.</p>
      solution: "<p>擋風罩和蓋可以減少熱損失到空氣。攪拌使熱均勻分佈，令溫度計讀出水的真正平均溫度。更精密的溫度計改善的是精密度，不是準確度；而把罐升高會損失更多的熱。</p>",
      misconception: {
        // EN (option C): Raising the can lets more of the hot gas escape around it, so even less heat reaches the water.
        "2": "把罐升高，會讓更多熱氣體從罐旁逸走，傳到水中的熱就更少。",
        // EN (option D): A more precise thermometer reduces the random uncertainty in Δ<i>T</i>, but it does nothing about heat loss, which is the main (systematic) error.
        "3": "更精密的溫度計可以減少 Δ<i>T</i> 的隨機不確定度，但對熱損失（主要的系統誤差）完全沒有幫助。",
      },
    },

    // ── r1-1-q042 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q042": {
      // EN: <p>The enthalpy change for dissolving ammonium nitrate, <span class="chem">NH4NO3</span> (<i>M</i> = 80.06 <span class="unit">g mol-1</span>), is +25.7 <span class="unit">kJ mol-1</span> (given).</p><p>6.00 g of ammonium nitrate is dissolved in 60.0 g of water at 21.0 °C in a perfectly insulated cup. Predict the final temperature, in °C. Use the mass of water as <i>m</i>.</p>
      stem: "<p>溶解硝酸銨 <span class=\"chem\">NH4NO3</span>（<i>M</i> = 80.06 <span class=\"unit\">g mol-1</span>）的焓變為 +25.7 <span class=\"unit\">kJ mol-1</span>（已給）。</p><p>在完美隔熱的杯中，把 6.00 g 硝酸銨溶解在 21.0 °C 的 60.0 g 水中。預測最終溫度，以 °C 表示。用水的質量作 <i>m</i>。</p>",
      hints: [
        // EN: Find <i>n</i>, then the energy absorbed by the dissolving: 25.7 kJ per mole.
        "求 <i>n</i>，再求溶解所吸收的能量：每摩爾 25.7 kJ。",
        // EN: That energy is taken from the water. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>), and the temperature goes down.
        "這些能量是從水中吸收的。Δ<i>T</i> = <i>Q</i>/(<i>mc</i>)，而溫度會下降。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 6.00 ÷ 80.06 = 0.07494 mol</div><div class="worked__math">energy absorbed = 0.07494 mol × 25.7 <span class="unit">kJ mol-1</span> = 1.926 kJ = 1926 J</div><div class="worked__math">fall in temperature = <span class="frac"><span>1926 J</span><span>60.0 g × 4.18 <span class="unit">J g-1 K-1</span></span></span> = 7.68 K</div><div class="worked__math">final temperature = 21.0 − 7.68 = <strong>13.3 °C</strong></div><p>A positive Δ<i>H</i> means the water is cooled. If you added 7.68 you got the direction wrong.</p>
      solution: "<div class=\"worked__math\"><i>n</i> = 6.00 ÷ 80.06 = 0.07494 mol</div><div class=\"worked__math\">吸收的能量 = 0.07494 mol × 25.7 <span class=\"unit\">kJ mol-1</span> = 1.926 kJ = 1926 J</div><div class=\"worked__math\">溫度下降 = <span class=\"frac\"><span>1926 J</span><span>60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span></span></span> = 7.68 K</div><div class=\"worked__math\">最終溫度 = 21.0 − 7.68 = <strong>13.3 °C</strong></div><p>Δ<i>H</i> 為正，表示水被冷卻。如果你加上 7.68，就是方向弄錯了。</p>",
    },

    // ── r1-1-q043 · numeric · challenge · SL · Reactivity 1.1.4 · 4 marks
    "r1-1-q043": {
      // EN: <p>5.00 g of ammonium chloride, <span class="chem">NH4Cl</span>, is added at 2.0 min to 50.0 g of water that has been steady at 22.0 °C. Readings:</p><div class="table-scroll"><table class="data"><caption>Temperature readings after adding the solid</caption><thead><tr><th scope="col" class="num">time / min</th><th scope="col" class="num">temperature / °C</th></tr></thead><tbody><tr><td class="num">3.0</td><td class="num">16.4</td></tr><tr><td class="num">4.0</td><td class="num">16.6</td></tr><tr><td class="num">5.0</td><td class="num">16.8</td></tr><tr><td class="num">6.0</td><td class="num">17.0</td></tr><tr><td class="num">7.0</td><td class="num">17.2</td></tr></tbody></table></div><p>By extrapolating to the time of mixing, calculate the enthalpy change of solution of ammonium chloride, in <span class="unit">kJ mol-1</span>. Use the mass of water as <i>m</i>. <i>A</i><sub>r</sub>: N = 14.01, H = 1.01, Cl = 35.45.</p>
      stem: "<p>在 2.0 min 把 5.00 g 氯化銨 <span class=\"chem\">NH4Cl</span> 加入穩定在 22.0 °C 的 50.0 g 水中。讀數如下：</p><div class=\"table-scroll\"><table class=\"data\"><caption>加入固體後的溫度讀數</caption><thead><tr><th scope=\"col\" class=\"num\">時間 / min</th><th scope=\"col\" class=\"num\">溫度 / °C</th></tr></thead><tbody><tr><td class=\"num\">3.0</td><td class=\"num\">16.4</td></tr><tr><td class=\"num\">4.0</td><td class=\"num\">16.6</td></tr><tr><td class=\"num\">5.0</td><td class=\"num\">16.8</td></tr><tr><td class=\"num\">6.0</td><td class=\"num\">17.0</td></tr><tr><td class=\"num\">7.0</td><td class=\"num\">17.2</td></tr></tbody></table></div><p>外推到混合的時間，計算氯化銨的溶解焓變，以 <span class=\"unit\">kJ mol-1</span> 表示。用水的質量作 <i>m</i>。<i>A</i><sub>r</sub>：N = 14.01，H = 1.01，Cl = 35.45。</p>",
      hints: [
        // EN: After the lowest point the solution warms by 0.2 °C per minute as it gains heat from the room. Extrapolate this line back to 2.0 min.
        "在最低點之後，溶液因從室內得熱而每分鐘回暖 0.2 °C。把這條線向後外推到 2.0 min。",
        // EN: At 2.0 min the line reads 16.2 °C, so Δ<i>T</i> = 16.2 − 22.0. Then <i>Q</i>, <i>n</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "在 2.0 min 時，這條線的讀數為 16.2 °C，所以 Δ<i>T</i> = 16.2 − 22.0。然後求 <i>Q</i>、<i>n</i> 和 Δ<i>H</i> = −<i>Q</i>/<i>n</i>。",
      ],
      // EN: <div class="worked__math">extrapolated temperature at 2.0 min = 16.4 − 0.2 = 16.2 °C</div><div class="worked__math">Δ<i>T</i> = 16.2 − 22.0 = −5.8 K</div><div class="worked__math"><i>Q</i> = 50.0 g × 4.18 <span class="unit">J g-1 K-1</span> × (−5.8 K) = −1212 J = −1.212 kJ</div><div class="worked__math"><i>M</i>(NH<sub>4</sub>Cl) = 14.01 + 4(1.01) + 35.45 = 53.50 <span class="unit">g mol-1</span>; <i>n</i> = 5.00 ÷ 53.50 = 0.09346 mol</div><div class="worked__math">Δ<i>H</i> = −(−1.212 kJ) ÷ 0.09346 mol = <strong>+13.0 <span class="unit">kJ mol-1</span></strong></div><p>Using the lowest reading only (Δ<i>T</i> = −5.6 K) gives +12.5 <span class="unit">kJ mol-1</span>. The extrapolation corrects for heat gained from the room while the solid was still dissolving.</p>
      solution: "<div class=\"worked__math\">2.0 min 時的外推溫度 = 16.4 − 0.2 = 16.2 °C</div><div class=\"worked__math\">Δ<i>T</i> = 16.2 − 22.0 = −5.8 K</div><div class=\"worked__math\"><i>Q</i> = 50.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × (−5.8 K) = −1212 J = −1.212 kJ</div><div class=\"worked__math\"><i>M</i>(NH<sub>4</sub>Cl) = 14.01 + 4(1.01) + 35.45 = 53.50 <span class=\"unit\">g mol-1</span>; <i>n</i> = 5.00 ÷ 53.50 = 0.09346 mol</div><div class=\"worked__math\">Δ<i>H</i> = −(−1.212 kJ) ÷ 0.09346 mol = <strong>+13.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>只用最低讀數（Δ<i>T</i> = −5.6 K）會得出 +12.5 <span class=\"unit\">kJ mol-1</span>。外推修正了固體仍在溶解時從室內所得的熱。</p>",
    },

  }
});
