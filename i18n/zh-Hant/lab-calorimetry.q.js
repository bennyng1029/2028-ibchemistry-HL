/* lab-calorimetry — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-calorimetry', {
  questions: {

    // ── lab-calorimetry-q001 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q001": {
      // EN: <p>In a neutralization experiment, a student records the temperature of the acid in the cup every 30 s for 2.5 min before adding the alkali. What is the main reason for doing this?</p>
      stem: "<p>在一個中和實驗中，學生在加入鹼液之前，每 30 s 記錄杯中酸的溫度一次，共 2.5 min。這樣做的主要原因是甚麼？</p>",
      options: [
        // EN: To warm the acid so that the reaction is faster.
        "把酸加熱，使反應較快。",
        // EN: To obtain a reliable starting temperature and check that it is steady before the reaction.
        "取得可靠的起始溫度，並確認它在反應前是穩定的。",
        // EN: To allow the thermometer to be calibrated against the alkali.
        "讓溫度計能對照鹼液來校準。",
        // EN: To measure how quickly the acid loses heat to the cup.
        "量度酸向杯散熱的快慢。",
      ],
      hints: [
        // EN: Δ<i>T</i> is a final temperature minus a starting temperature. How do you know the starting temperature is reliable?
        "Δ<i>T</i> 是終端溫度減去起始溫度。你怎樣知道起始溫度是可靠的？",
      ],
      // EN: <p>Several steady readings before mixing give a reliable starting temperature (their mean) and show that the temperature is not drifting. Δ<i>T</i> is then the extrapolated temperature minus this value.</p>
      solution: "<p>混合前幾個穩定的讀數，可以給出可靠的起始溫度（它們的平均值），並顯示溫度沒有漂移。Δ<i>T</i> 就是外推溫度減去這個值。</p>",
      misconception: {
        // EN (option A): The reaction between a strong acid and a strong base is very fast already. Warming the acid would also make the final temperature higher and spoil Δ<i>T</i>.
        "0": "強酸和強鹼的反應本來就非常快。把酸加熱還會令最終溫度更高，破壞 Δ<i>T</i>。",
        // EN (option C): The readings come from the acid alone and do not calibrate anything. Calibration needs a known fixed point such as ice and water.
        "2": "這些讀數只來自酸，並不能校準任何東西。校準需要已知的固定點，例如冰水混合物。",
        // EN (option D): Before mixing there is almost no temperature difference between the acid and the room, so very little heat is lost. The readings are for the starting temperature.
        "3": "混合前，酸與室溫幾乎沒有溫差，所以損失的熱極少。這些讀數是用來得出起始溫度的。",
      },
    },

    // ── lab-calorimetry-q002 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q002": {
      // EN: <p>25.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> hydrochloric acid is mixed with 25.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> sodium hydroxide solution in an insulated cup. Assume both solutions have a density of 1.00 g cm<sup>-3</sup>. What value of <i>m</i> should be used in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>
      stem: "<p>在隔熱杯中，把 25.0 cm<sup>3</sup> 1.00 mol dm<sup>-3</sup> 鹽酸與 25.0 cm<sup>3</sup> 1.00 mol dm<sup>-3</sup> 氫氧化鈉溶液混合。假設兩種溶液的密度都是 1.00 g cm<sup>-3</sup>。在 <i>Q</i> = <i>mc</i>Δ<i>T</i> 中，<i>m</i> 應該用哪個數值？</p>",
      options: [
        // EN: 25.0 g, the mass of the acid.
        "25.0 g，酸的質量。",
        // EN: 1.91 g, the mass of the HCl and NaOH that react.
        "1.91 g，起反應的 HCl 和 NaOH 的質量。",
        // EN: 50.0 g, the mass of the whole solution.
        "50.0 g，整份溶液的質量。",
        // EN: 50.0 g plus the mass of the cup.
        "50.0 g 加上杯的質量。",
      ],
      hints: [
        // EN: <i>m</i> is the mass of the liquid whose temperature changes.
        "<i>m</i> 是溫度有變化的那部分液體的質量。",
      ],
      // EN: <p>The solution that is heated has a volume of 25.0 + 25.0 = 50.0 cm<sup>3</sup>, which is 50.0 g at 1.00 g cm<sup>-3</sup>. It is the mass of the whole mixture, not of one reactant and not of the solutes.</p>
      solution: "<p>被加熱的溶液體積為 25.0 + 25.0 = 50.0 cm<sup>3</sup>，以 1.00 g cm<sup>-3</sup> 計即 50.0 g。它是整份混合物的質量，不是單一反應物的質量，也不是溶質的質量。</p>",
      misconception: {
        // EN (option A): The energy warms all of the liquid in the cup, including the added alkali. Using only the acid would make <i>Q</i> too small.
        "0": "能量會使杯中所有液體變熱，包括加入的鹼液。只用酸的質量會令 <i>Q</i> 偏小。",
        // EN (option B): The mass of dissolved chemicals is tiny. The energy warms the water in the solution, so <i>m</i> is the mass of the whole solution.
        "1": "溶解的化學物質質量很小。能量是令溶液中的水變熱，所以 <i>m</i> 是整份溶液的質量。",
        // EN (option D): In the course, <i>Q</i> = <i>mc</i>Δ<i>T</i> is applied to the solution only. A polystyrene cup absorbs very little energy and its heat capacity is not included.
        "3": "在本課程中，<i>Q</i> = <i>mc</i>Δ<i>T</i> 只應用於溶液。聚苯乙烯杯吸收的能量極少，它的熱容量不計算在內。",
      },
    },

    // ── lab-calorimetry-q003 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q003": {
      // EN: <p>A student burns ethanol in a spirit burner under a can of water. Which action is the safest way to put the flame out and handle the apparatus?</p>
      stem: "<p>一名學生在盛水的金屬罐下面，用酒精燈燃燒 ethanol。以下哪一個做法是熄火和處理儀器時最安全的？</p>",
      options: [
        // EN: Put the cap on the burner, and let the can and water cool before touching them.
        "把燈蓋蓋在酒精燈上，並待金屬罐和水冷卻後才觸碰它們。",
        // EN: Blow the flame out, then move the burner away from the can with bare fingers.
        "把火焰吹熄，然後徒手把酒精燈從金屬罐下移開。",
        // EN: Pour more ethanol into the burner while it is still alight, to keep the experiment going.
        "在酒精燈仍然燃燒時加入更多 ethanol，使實驗繼續進行。",
        // EN: Wet a cloth in ethanol and cover the burner.
        "用 ethanol 弄濕一塊布，蓋在酒精燈上。",
      ],
      hints: [
        // EN: Alcohols are flammable. How do you stop the fuel burning without adding to the hazard?
        "醇是易燃的。你怎樣能令燃料停止燃燒，又不增加危險？",
      ],
      // EN: <p>The flame is put out by putting the cap on the burner, which also stops the fuel evaporating. The can, clamp and water are hot, so they must cool before being handled.</p>
      solution: "<p>熄火的方法是把燈蓋蓋在酒精燈上，這同時可以防止燃料蒸發。金屬罐、夾和水都是熱的，所以必須先冷卻才可處理。</p>",
      misconception: {
        // EN (option B): Blowing can spread burning vapour or scatter the fuel. The burner and the can are also hot. Use the cap, and do not touch hot apparatus.
        "1": "吹氣可能使燃燒的蒸氣擴散，或使燃料濺出。酒精燈和金屬罐也是熱的。要用燈蓋，並且不要觸碰熱的儀器。",
        // EN (option C): Never refill a burner that is alight or hot: the vapour can ignite and the burner can flash back. Put the flame out and let it cool first.
        "2": "絕不可為仍在燃燒或仍然很熱的酒精燈添加燃料：蒸氣可能着火，酒精燈也可能回火。要先熄火，並讓它冷卻。",
        // EN (option D): Ethanol is flammable and would add fuel to the fire. Use the cap, or a damp cloth that has no fuel on it.
        "3": "ethanol 是易燃的，會為火增添燃料。要用燈蓋，或用沒有沾上燃料的濕布。",
      },
    },

    // ── lab-calorimetry-q004 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "lab-calorimetry-q004": {
      // EN: <p>50.0 cm<sup>3</sup> of 2.00 mol dm<sup>-3</sup> hydrochloric acid is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> sodium hydroxide solution in an insulated cup. The corrected temperature rise is 6.7 K. Assume a density of 1.00 g cm<sup>-3</sup> and <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> for the solution. Calculate the enthalpy change of neutralization, in kJ mol<sup>-1</sup>, with its sign.</p>
      stem: "<p>在隔熱杯中，把 50.0 cm<sup>3</sup> 2.00 mol dm<sup>-3</sup> 鹽酸加入 50.0 cm<sup>3</sup> 1.00 mol dm<sup>-3</sup> 氫氧化鈉溶液中。修正後的升溫為 6.7 K。假設溶液的密度為 1.00 g cm<sup>-3</sup>，<i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>。計算中和焓變，以 kJ mol<sup>-1</sup> 表示，並寫出正負號。</p>",
      hints: [
        // EN: Which reactant is limiting? <i>n</i> = <i>c</i> × <i>V</i> for each, and the equation is 1 : 1.
        "哪一種反應物是限量反應物？對各反應物計算 <i>n</i> = <i>c</i> × <i>V</i>，而方程式的比例是 1 : 1。",
        // EN: Δ<i>H</i> = −<i>Q</i> ÷ <i>n</i>, with <i>Q</i> in kJ.
        "Δ<i>H</i> = −<i>Q</i> ÷ <i>n</i>，其中 <i>Q</i> 以 kJ 表示。",
      ],
      // EN: <div class="worked__math"><i>m</i> = 50.0 + 50.0 = 100.0 g</div><div class="worked__math"><i>Q</i> = 100.0 × 4.18 × 6.7 = 2801 J = 2.801 kJ</div><div class="worked__math"><i>n</i>(HCl) = 2.00 × 0.0500 = 0.100 mol; <i>n</i>(NaOH) = 1.00 × 0.0500 = 0.0500 mol (limiting)</div><div class="worked__math">Δ<i>H</i> = −2.801 ÷ 0.0500 = −56.0 kJ mol<sup>-1</sup></div><p>The negative sign shows the reaction is exothermic. If you used the amount of the acid in excess (0.100 mol) you would get −28.0 kJ mol<sup>-1</sup>, which is wrong.</p>
      solution: "<div class=\"worked__math\"><i>m</i> = 50.0 + 50.0 = 100.0 g</div><div class=\"worked__math\"><i>Q</i> = 100.0 × 4.18 × 6.7 = 2801 J = 2.801 kJ</div><div class=\"worked__math\"><i>n</i>(HCl) = 2.00 × 0.0500 = 0.100 mol；<i>n</i>(NaOH) = 1.00 × 0.0500 = 0.0500 mol（限量反應物）</div><div class=\"worked__math\">Δ<i>H</i> = −2.801 ÷ 0.0500 = −56.0 kJ mol<sup>-1</sup></div><p>負號表示反應是放熱的。如果你用了過量的酸的量（0.100 mol），就會得到 −28.0 kJ mol<sup>-1</sup>，這是錯的。</p>",
    },

    // ── lab-calorimetry-q005 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q005": {
      // EN: <p>On a graph of temperature against time for a neutralization, a line of best fit is drawn through the cooling readings and extended back to the time of mixing. What is the purpose of this?</p>
      stem: "<p>在中和反應的溫度對時間圖上，通過冷卻讀數畫出一條最佳擬合線，並把它延伸回混合的時間。這樣做的目的是甚麼？</p>",
      options: [
        // EN: To remove random errors from the thermometer readings.
        "消除溫度計讀數的隨機誤差。",
        // EN: To correct for the heat absorbed by the cup.
        "修正杯所吸收的熱。",
        // EN: To find the time at which the reaction finishes.
        "找出反應完結的時間。",
        // EN: To estimate the temperature the solution would have reached if no heat had been lost after mixing.
        "估算混合後如果沒有熱損失，溶液會達到的溫度。",
      ],
      hints: [
        // EN: What happens to the temperature of the solution as soon as it is warmer than the room?
        "溶液一旦比室溫高，它的溫度會怎樣？",
      ],
      // EN: <p>The solution starts to lose heat the moment the reaction starts, so the highest reading is lower than the temperature reached by the reaction. Extending the cooling line back to the time of mixing estimates the temperature with no heat loss, and so gives a larger, more accurate Δ<i>T</i>.</p>
      solution: "<p>反應一開始，溶液就開始散失熱量，所以最高讀數低於反應所達到的溫度。把冷卻線延伸回混合的時間，就可以估算沒有熱損失時的溫度，從而得到較大、也較準確的 Δ<i>T</i>。</p>",
      misconception: {
        // EN (option A): A line of best fit does reduce the effect of scatter, but that is not why it is extended back. The extension estimates the temperature at the moment of mixing.
        "0": "最佳擬合線確實能減低分散的影響，但這不是把它延伸回去的原因。延伸是為了估算混合那一刻的溫度。",
        // EN (option B): Heat absorbed by the cup is not corrected by extrapolation, and is not part of the course. The extension deals with heat lost to the surroundings.
        "1": "外推並不修正杯所吸收的熱，這也不屬於本課程。延伸處理的是散失到周圍環境的熱。",
        // EN (option C): A reaction between a strong acid and a strong base is complete almost at once, at the time of mixing. The time at which the line meets the mixing time is not the end of the reaction.
        "2": "強酸和強鹼的反應在混合時幾乎立即完成。直線與混合時間相交的時間，並不是反應的終點。",
      },
    },

    // ── lab-calorimetry-q006 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q006": {
      // EN: <p>A solution is steady at 19.8 °C until two reagents are mixed at 3.0 min. After mixing, the temperature reaches a maximum and then falls in a straight line. The readings are 26.1 °C at 5.0 min, 25.8 °C at 6.0 min and 25.5 °C at 7.0 min. Extrapolate the cooling line back to 3.0 min and find the corrected temperature change, in K.</p>
      stem: "<p>一份溶液穩定在 19.8 °C，直至在 3.0 min 時把兩種試劑混合。混合後，溫度升至最高值，然後沿直線下降。讀數為：5.0 min 時 26.1 °C，6.0 min 時 25.8 °C，7.0 min 時 25.5 °C。把冷卻線外推回 3.0 min，求修正後的溫度變化，以 K 表示。</p>",
      hints: [
        // EN: The line falls by the same amount every minute. How much?
        "直線每分鐘下降的幅度相同。是多少？",
        // EN: Go back from 5.0 min to 3.0 min: 2 minutes of cooling to add back.
        "由 5.0 min 回到 3.0 min：要補回 2 分鐘的冷卻。",
      ],
      // EN: <div class="worked__math">fall per minute = 26.1 − 25.8 = 0.3 °C</div><div class="worked__math"><i>T</i> at 3.0 min = 26.1 + 2 × 0.3 = 26.7 °C</div><div class="worked__math">Δ<i>T</i> = 26.7 − 19.8 = 6.9 K</div><p>The highest reading alone would give a smaller Δ<i>T</i>, because it does not allow for the heat lost before the maximum.</p>
      solution: "<div class=\"worked__math\">每分鐘下降 = 26.1 − 25.8 = 0.3 °C</div><div class=\"worked__math\">3.0 min 時的 <i>T</i> = 26.1 + 2 × 0.3 = 26.7 °C</div><div class=\"worked__math\">Δ<i>T</i> = 26.7 − 19.8 = 6.9 K</div><p>單用最高讀數會得出較小的 Δ<i>T</i>，因為它沒有計及到達最高點之前散失的熱。</p>",
    },

    // ── lab-calorimetry-q007 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q007": {
      // EN: <p>A student burns ethanol in a spirit burner to heat water in a can, and calculates an enthalpy change of combustion of −690 kJ mol<sup>-1</sup>. The textbook value is −1367 kJ mol<sup>-1</sup>. Which is the main reason for the large difference?</p>
      stem: "<p>一名學生用酒精燈燃燒 ethanol，加熱罐中的水，算出燃燒焓變為 −690 kJ mol<sup>-1</sup>。課本值為 −1367 kJ mol<sup>-1</sup>。造成這個巨大差異的主要原因是哪一項？</p>",
      options: [
        // EN: The ethanol was not all used up, so the amount burned was too large.
        "ethanol 沒有全部用完，所以燃燒掉的量偏大。",
        // EN: Most of the energy released by the flame heated the air and the apparatus instead of the water, so Δ<i>T</i> was too small.
        "火焰釋出的大部分能量加熱了空氣和儀器而不是水，所以 Δ<i>T</i> 偏小。",
        // EN: The combustion of ethanol is less exothermic at lower temperatures.
        "ethanol 的燃燒在較低溫度下放熱較少。",
        // EN: The water absorbed energy to change state, so its temperature did not rise as much.
        "水吸收了能量來改變狀態，所以它的溫度升得沒有那麼多。",
      ],
      hints: [
        // EN: In an open spirit burner, where does the energy go besides the water?
        "在敞開的酒精燈中，除了水以外，能量還去了哪裏？",
      ],
      // EN: <p>Only a fraction of the energy from the flame reaches the water in the can. The rest warms the air and the burner and can, and is lost. Δ<i>T</i> is too small, so <i>Q</i> and |Δ<sub>c</sub><i>H</i>| are too small. Incomplete combustion and evaporation of fuel also contribute, but the heat lost to the air is the main cause.</p>
      solution: "<p>火焰的能量只有一部分傳到罐中的水。其餘的使空氣、酒精燈和金屬罐變熱，並且損失了。Δ<i>T</i> 偏小，所以 <i>Q</i> 和 |Δ<sub>c</sub><i>H</i>| 都偏小。不完全燃燒和燃料蒸發也有影響，但散失到空氣中的熱才是主要原因。</p>",
      misconception: {
        // EN (option A): The amount burned comes from the loss in mass of the burner, so it is measured. An unburnt remainder does not explain a result that is about half the true value.
        "0": "燃燒掉的量是由酒精燈的質量減少求得的，所以是量度出來的。未燃燒的剩餘部分，不能解釋約為真實值一半的結果。",
        // EN (option C): The textbook value is for standard conditions and the difference in Δ<i>H</i> between room temperature and flame temperature is small. It cannot explain a 50 % error.
        "2": "課本值是標準條件下的數值，而室溫與火焰溫度之間的 Δ<i>H</i> 差異很小。它不能解釋 50 % 的誤差。",
        // EN (option D): The water in the can stays liquid at about 20–50 °C: there is no change of state, so no energy is used that way.
        "3": "罐中的水在約 20–50 °C 時仍是液態：沒有發生狀態變化，所以沒有能量以這種方式被用掉。",
      },
    },

    // ── lab-calorimetry-q008 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "lab-calorimetry-q008": {
      // EN: <p>A spirit burner containing propan-1-ol, <span class="chem">C3H7OH</span> (<i>M</i> = 60.11 g mol<sup>-1</sup>), heats 200.0 g of water. The corrected temperature rise of the water is 11.5 K. The mass of the burner and fuel falls by 0.78 g. Calculate the enthalpy change of combustion of propan-1-ol, in kJ mol<sup>-1</sup>, with its sign. Use <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>.</p>
      stem: "<p>一盞盛有 propan-1-ol <span class=\"chem\">C3H7OH</span>（<i>M</i> = 60.11 g mol<sup>-1</sup>）的酒精燈，加熱 200.0 g 水。水的修正升溫為 11.5 K。酒精燈連燃料的質量減少 0.78 g。計算 propan-1-ol 的燃燒焓變，以 kJ mol<sup>-1</sup> 表示，並寫出正負號。使用 <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>。</p>",
      hints: [
        // EN: <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i> is the mass of water, not of the fuel.
        "<i>Q</i> = <i>mc</i>Δ<i>T</i> 中的 <i>m</i> 是水的質量，不是燃料的質量。",
        // EN: <i>n</i> is the mass of fuel burned divided by its molar mass.
        "<i>n</i> 是燃燒掉的燃料質量除以它的摩爾質量。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 200.0 × 4.18 × 11.5 = 9614 J = 9.614 kJ</div><div class="worked__math"><i>n</i> = 0.78 ÷ 60.11 = 0.01298 mol</div><div class="worked__math">Δ<sub>c</sub><i>H</i> = −9.614 ÷ 0.01298 = −741 kJ mol<sup>-1</sup></div><p>This is only about 37 % of the textbook value (−2021 kJ mol<sup>-1</sup>), which is typical of a spirit burner because of heat loss.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = 200.0 × 4.18 × 11.5 = 9614 J = 9.614 kJ</div><div class=\"worked__math\"><i>n</i> = 0.78 ÷ 60.11 = 0.01298 mol</div><div class=\"worked__math\">Δ<sub>c</sub><i>H</i> = −9.614 ÷ 0.01298 = −741 kJ mol<sup>-1</sup></div><p>這只是課本值（−2021 kJ mol<sup>-1</sup>）的約 37 %，由於熱損失，這對酒精燈來說很典型。</p>",
    },

    // ── lab-calorimetry-q009 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q009": {
      // EN: <p>Spirit-burner experiments give enthalpy changes of combustion of alcohols that are much smaller in size than the literature values. State <strong>two</strong> different reasons for this, and for each say how it affects the calculated value.</p>
      stem: "<p>用酒精燈實驗得出的醇的燃燒焓變，在數值上遠比文獻值小。試述<strong>兩個</strong>不同的原因，並就每個原因說明它對計算值的影響。</p>",
      hints: [
        // EN: Think about where the energy from the flame can go other than into the water, and about whether the fuel burns completely.
        "想一想火焰的能量除了進入水中，還可以去哪裏，以及燃料是否完全燃燒。",
      ],
      // EN: <p>Heat is lost to the surroundings (the air, the apparatus), so not all the energy reaches the water: Δ<i>T</i> and |Δ<i>H</i>| are too small. Also, the combustion is incomplete (soot forms), so less energy is released per mole of fuel: |Δ<i>H</i>| is too small. (Evaporation of fuel making the mass loss too big, or the water formed leaving as vapour, are also accepted.)</p>
      answer: "<p>熱損失到周圍環境（空氣、儀器），所以並非所有能量都傳到水中：Δ<i>T</i> 和 |Δ<i>H</i>| 偏小。此外，燃燒不完全（形成炭黑），所以每摩爾燃料釋出的能量較少：|Δ<i>H</i>| 偏小。（燃料蒸發令質量減少偏大，或生成的水以蒸氣離開，也可接受。）</p>",
      markscheme: [
        // EN: Heat loss to the surroundings / not all the energy from the flame heats the water, so Δ<i>T</i> (and the calculated |Δ<i>H</i>|) is too small.
        "熱損失到周圍環境 / 火焰的能量並非全部用來加熱水，所以 Δ<i>T</i>（以及算出的 |Δ<i>H</i>|）偏小。",
        // EN: A second, different reason with its effect: incomplete combustion (less energy per mole); fuel evaporating (n too big); heat absorbed by the can; water formed as vapour not liquid. Do not accept “human error” or “inaccurate apparatus”.
        "第二個不同的原因及其影響：不完全燃燒（每摩爾釋出的能量較少）；燃料蒸發（n 偏大）；金屬罐吸收的熱；生成的水為蒸氣而非液體。不接受「人為錯誤」或「儀器不準確」。",
      ],
    },

    // ── lab-calorimetry-q010 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q010": {
      // EN: <p>A thermometer is read to ±0.5 °C. The starting temperature of a solution is 21.0 °C and the extrapolated final temperature is 28.0 °C. Calculate the percentage uncertainty in the temperature change.</p>
      stem: "<p>溫度計的讀數準確至 ±0.5 °C。一份溶液的起始溫度為 21.0 °C，外推所得的終端溫度為 28.0 °C。計算溫度變化的百分不確定度。</p>",
      hints: [
        // EN: Δ<i>T</i> is a difference, so add the absolute uncertainties of the two readings.
        "Δ<i>T</i> 是差值，所以要把兩個讀數的絕對不確定度相加。",
        // EN: Percentage uncertainty = absolute uncertainty ÷ Δ<i>T</i> × 100.
        "百分不確定度 = 絕對不確定度 ÷ Δ<i>T</i> × 100。",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 28.0 − 21.0 = 7.0 K</div><div class="worked__math">absolute uncertainty = 0.5 + 0.5 = ±1.0 K</div><div class="worked__math">% uncertainty = 1.0 ÷ 7.0 × 100 = 14 %</div><p>A temperature rise of only 7 K with a ±0.5 °C thermometer gives a large percentage uncertainty. A digital probe (±0.1 °C) would reduce it to 2.9 %.</p>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 28.0 − 21.0 = 7.0 K</div><div class=\"worked__math\">絕對不確定度 = 0.5 + 0.5 = ±1.0 K</div><div class=\"worked__math\">% 不確定度 = 1.0 ÷ 7.0 × 100 = 14 %</div><p>用 ±0.5 °C 的溫度計量度只有 7 K 的升溫，百分不確定度會很大。數字探頭（±0.1 °C）可把它減至 2.9 %。</p>",
    },

    // ── lab-calorimetry-q011 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q011": {
      // EN: <p>A student finds an enthalpy change of neutralization of −54.0 kJ mol<sup>-1</sup> with an overall uncertainty of ±4.5 kJ mol<sup>-1</sup>. The textbook value is −57 kJ mol<sup>-1</sup>. Which conclusion is best supported by these data?</p>
      stem: "<p>一名學生求得中和焓變為 −54.0 kJ mol<sup>-1</sup>，整體不確定度為 ±4.5 kJ mol<sup>-1</sup>。課本值為 −57 kJ mol<sup>-1</sup>。這些數據最能支持哪一個結論？</p>",
      options: [
        // EN: The result is wrong, because it is not equal to −57 kJ mol<sup>-1</sup>.
        "結果是錯的，因為它不等於 −57 kJ mol<sup>-1</sup>。",
        // EN: The result must be affected by heat loss, because it is less negative than the textbook value.
        "結果一定受到熱損失影響，因為它比課本值的負值較小。",
        // EN: The textbook value lies within the range −58.5 to −49.5 kJ mol<sup>-1</sup>, so the result agrees with it within the uncertainty.
        "課本值落在 −58.5 至 −49.5 kJ mol<sup>-1</sup> 的範圍內，所以結果在不確定度範圍內與它吻合。",
        // EN: The result is precise because the uncertainty is small.
        "結果是精密的，因為不確定度很小。",
      ],
      hints: [
        // EN: Write the range of the result: value ± uncertainty. Is the textbook value inside it?
        "寫出結果的範圍：數值 ± 不確定度。課本值是否在範圍之內？",
      ],
      // EN: <div class="worked__math">range: −54.0 ± 4.5 = −58.5 to −49.5 kJ mol<sup>-1</sup></div><div class="worked__math">percentage error = 3.0 ÷ 57 × 100 = 5.3 %; percentage uncertainty = 4.5 ÷ 54.0 × 100 = 8.3 %</div><p>The percentage error is smaller than the percentage uncertainty, so the result agrees with the textbook value within its uncertainty. A systematic error cannot be ruled out, but there is no evidence for one.</p>
      solution: "<div class=\"worked__math\">範圍：−54.0 ± 4.5 = −58.5 至 −49.5 kJ mol<sup>-1</sup></div><div class=\"worked__math\">百分誤差 = 3.0 ÷ 57 × 100 = 5.3 %；百分不確定度 = 4.5 ÷ 54.0 × 100 = 8.3 %</div><p>百分誤差小於百分不確定度，所以結果在不確定度範圍內與課本值吻合。不能排除有系統誤差，但沒有證據顯示存在系統誤差。</p>",
      misconception: {
        // EN (option A): No experimental value is exactly equal to the literature value. The question is whether the difference is bigger than the uncertainty. Here the difference is 3.0 and the uncertainty is 4.5.
        "0": "任何實驗值都不會剛好等於文獻值。問題在於差異是否大於不確定度。這裏差異是 3.0，而不確定度是 4.5。",
        // EN (option B): Heat loss is likely, but these data cannot prove it: the difference (3.0 kJ mol<sup>-1</sup>) is smaller than the uncertainty (4.5), so random error could explain it.
        "1": "熱損失很可能存在，但這些數據不能證明它：差異（3.0 kJ mol<sup>-1</sup>）小於不確定度（4.5），所以隨機誤差已足以解釋。",
        // EN (option D): An uncertainty of ±4.5 kJ mol<sup>-1</sup> (8 %) is not small. And precision describes how close repeated results are, not how close they are to the true value.
        "3": "±4.5 kJ mol<sup>-1</sup>（8 %）的不確定度並不小。而且精密度描述的是重複結果之間有多接近，而不是它們與真值有多接近。",
      },
    },

    // ── lab-calorimetry-q012 · multi · challenge · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q012": {
      // EN: <p>A neutralization experiment gives a value of Δ<i>H</i> that is less exothermic than expected, because of heat loss. Which <strong>two</strong> changes would reduce the effect of heat loss on the result? Select both.</p>
      stem: "<p>一個中和實驗得出的 Δ<i>H</i> 比預期的放熱程度少，原因是熱損失。以下哪<strong>兩項</strong>改變可以減少熱損失對結果的影響？請選出兩項。</p>",
      options: [
        // EN: Put a lid on the polystyrene cup.
        "在聚苯乙烯杯上加蓋。",
        // EN: Extrapolate the cooling line on the temperature–time graph back to the time of mixing.
        "把溫度–時間圖上的冷卻線外推回混合的時間。",
        // EN: Repeat the experiment three times and calculate the mean of Δ<i>H</i>.
        "重複實驗三次，並計算 Δ<i>H</i> 的平均值。",
        // EN: Use a glass thermometer with 0.2 °C divisions.
        "使用每格 0.2 °C 的玻璃溫度計。",
      ],
      hints: [
        // EN: Heat loss is a systematic error. Which changes reduce the loss itself, or correct for it?
        "熱損失是系統誤差。哪些改變能減少損失本身，或修正它？",
      ],
      // EN: <p>A lid reduces the heat lost by evaporation and convection, so there is less loss. Extrapolating the cooling line to the time of mixing corrects the temperature for the heat already lost. Repeating the experiment reduces random error, and a finer thermometer reduces the uncertainty in each reading, but neither deals with heat loss.</p>
      solution: "<p>杯蓋可以減少因蒸發和對流而損失的熱，所以損失較少。把冷卻線外推到混合的時間，可以就已損失的熱修正溫度。重複實驗能減低隨機誤差，較精細的溫度計能減低每個讀數的不確定度，但兩者都不能處理熱損失。</p>",
      misconception: {
        // EN (option C): Heat loss pushes every run the same way (a systematic error). The mean of several runs has just as much heat loss as each run.
        "2": "熱損失把每次實驗的結果都推向同一方向（系統誤差）。多次實驗的平均值所含的熱損失，與每一次實驗的一樣多。",
        // EN (option D): Finer divisions reduce the uncertainty of each reading, but the solution still loses heat and every Δ<i>T</i> is still too small.
        "3": "較精細的刻度能減低每個讀數的不確定度，但溶液仍然會散失熱量，每個 Δ<i>T</i> 仍然偏小。",
      },
    },

    // ── lab-calorimetry-q013 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q013": {
      // EN: <p>A student compares the enthalpy changes of combustion of methanol, ethanol and propan-1-ol using the same spirit burner, can and balance. Which quantity must be kept the same for a fair comparison?</p>
      stem: "<p>一名學生用同一盞酒精燈、同一個金屬罐和同一台天平，比較 methanol、ethanol 和 propan-1-ol 的燃燒焓變。要進行公平的比較，哪一個量必須保持不變？</p>",
      options: [
        // EN: The mass of water in the can and the distance between the flame and the can.
        "罐中水的質量，以及火焰與金屬罐之間的距離。",
        // EN: The mass of fuel burned in each experiment.
        "每次實驗中燃燒掉的燃料質量。",
        // EN: The final temperature of the water.
        "水的最終溫度。",
        // EN: The molar mass of the fuel.
        "燃料的摩爾質量。",
      ],
      hints: [
        // EN: A controlled variable is something that could change the result if it were different but is not being studied.
        "控制變量是指：如果它不同，就可能改變結果，但並不是研究對象的變量。",
      ],
      // EN: <p>The mass of water and the flame-to-can distance both affect the temperature rise and the heat lost, so they must be controlled. The mass of fuel burned and the final temperature are measured results, and the molar mass is a property of the fuel.</p>
      solution: "<p>水的質量和火焰與金屬罐的距離，都會影響升溫和熱損失，所以必須控制。燃燒掉的燃料質量和最終溫度是量度所得的結果，而摩爾質量是燃料本身的性質。</p>",
      misconception: {
        // EN (option B): The mass burned depends on the fuel and the time. It is measured, and is used to find <i>n</i>. It does not need to be the same: ΔH is per mole.
        "1": "燃燒掉的質量取決於燃料和時間。它是量度出來的，用來求 <i>n</i>。它不需要保持相同：ΔH 是以每摩爾計的。",
        // EN (option C): The final temperature is the dependent variable, not a control. It is measured.
        "2": "最終溫度是應變量，不是控制變量。它是量度出來的。",
        // EN (option D): The molar mass is a property of the fuel, so it is different for each alcohol. It cannot be controlled.
        "3": "摩爾質量是燃料本身的性質，所以每種醇都不同。它無法被控制。",
      },
    },

    // ── lab-calorimetry-q014 · short · challenge · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q014": {
      // EN: <p>A student repeats a neutralization experiment in an open glass beaker instead of a polystyrene cup with a lid. Predict the effect on the temperature rise and on the calculated value of Δ<i>H</i>, and explain your prediction.</p>
      stem: "<p>一名學生用敞開的玻璃燒杯，而不是有蓋的聚苯乙烯杯，重做中和實驗。預測這對升溫和算出的 Δ<i>H</i> 有何影響，並解釋你的預測。</p>",
      hints: [
        // EN: What does a poorer insulator do to Δ<i>T</i>? Then what does a smaller Δ<i>T</i> do to <i>Q</i> and Δ<i>H</i>?
        "較差的絕熱體會對 Δ<i>T</i> 有甚麼影響？然後較小的 Δ<i>T</i> 對 <i>Q</i> 和 Δ<i>H</i> 又有甚麼影響？",
      ],
      // EN: <p>The temperature rise is smaller, because more energy is lost from the open glass beaker to the surroundings (glass conducts heat better than polystyrene, and the open top loses heat by evaporation and convection), and the glass also absorbs some energy. The calculated Δ<i>H</i> is therefore less exothermic (smaller in size, less negative) than before.</p>
      answer: "<p>升溫較小，因為敞開的玻璃燒杯向周圍環境散失更多能量（玻璃比聚苯乙烯更善於導熱，而敞開的杯口會因蒸發和對流而散熱），而且玻璃本身也吸收了一些能量。因此算出的 Δ<i>H</i> 的放熱程度比之前少（數值較小，負值較小）。</p>",
      markscheme: [
        // EN: The temperature rise (Δ<i>T</i>) is smaller / the maximum temperature is lower, because more heat is lost to the surroundings (glass is a poorer insulator, open top). Accept: the beaker absorbs some energy.
        "升溫（Δ<i>T</i>）較小 / 最高溫度較低，因為更多熱散失到周圍環境（玻璃是較差的絕熱體，杯口敞開）。可接受：燒杯吸收了一些能量。",
        // EN: The calculated Δ<i>H</i> is less exothermic / less negative / smaller in magnitude, because <i>Q</i> = <i>mc</i>Δ<i>T</i> is smaller while <i>n</i> is unchanged.
        "算出的 Δ<i>H</i> 放熱程度較少 / 負值較小 / 數值較小，因為 <i>Q</i> = <i>mc</i>Δ<i>T</i> 較小，而 <i>n</i> 不變。",
      ],
    },

  }
});
