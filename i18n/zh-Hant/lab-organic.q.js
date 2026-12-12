/* lab-organic — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-organic', {
  questions: {

    // ── lab-organic-q001 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q001": {
      // EN: <p>Four alcohols are each heated with acidified potassium dichromate(VI). In which case does the orange solution stay orange?</p>
      stem: "<p>四種醇分別與酸化的重鉻(VI)酸鉀一起加熱。在哪一種情況下，橙色溶液保持橙色？</p>",
      options: [
        // EN: butan-1-ol
        "butan-1-ol",
        // EN: butan-2-ol
        "butan-2-ol",
        // EN: 2-methylpropan-1-ol
        "2-methylpropan-1-ol",
        // EN: 2-methylpropan-2-ol
        "2-methylpropan-2-ol",
      ],
      hints: [
        // EN: Count the carbon atoms bonded to the carbon that carries the OH group.
        "數一數與帶有 OH 基的碳原子相連的碳原子有多少個。",
      ],
      // EN: <p>2-Methylpropan-2-ol, <span class="chem">(CH3)3COH</span>, is a tertiary alcohol: the C–OH carbon is bonded to three other carbons and has no hydrogen atom. Oxidation needs an H atom on that carbon, so there is no reaction and the solution stays orange.</p>
      solution: "<p>2-Methylpropan-2-ol，<span class=\"chem\">(CH3)3COH</span>，是三級醇：C–OH 碳原子與另外三個碳原子相連，並且沒有氫原子。氧化需要該碳原子上有 H 原子，所以沒有反應，溶液保持橙色。</p>",
      misconception: {
        // EN (option A): Butan-1-ol is a primary alcohol. It has two hydrogen atoms on the C–OH carbon, so it is oxidized and the solution turns green.
        "0": "Butan-1-ol 是一級醇。它的 C–OH 碳原子上有兩個氫原子，所以會被氧化，溶液變為綠色。",
        // EN (option B): Butan-2-ol is a secondary alcohol. It has one hydrogen atom on the C–OH carbon, so it is oxidized to a ketone and the solution turns green.
        "1": "Butan-2-ol 是二級醇。它的 C–OH 碳原子上有一個氫原子，所以會被氧化成酮，溶液變為綠色。",
        // EN (option C): Despite the branch, 2-methylpropan-1-ol is a primary alcohol: the C–OH carbon is bonded to only one other carbon. It is oxidized.
        "2": "雖然有支鏈，2-methylpropan-1-ol 仍是一級醇：C–OH 碳原子只與另一個碳原子相連。它會被氧化。",
      },
    },

    // ── lab-organic-q002 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q002": {
      // EN: <p>A student wants to make ethanal from ethanol using acidified potassium dichromate(VI). Which method is best?</p>
      stem: "<p>一位學生想用酸化的重鉻(VI)酸鉀把 ethanol 製成 ethanal。哪一種方法最好？</p>",
      options: [
        // EN: Heat under reflux with an excess of the oxidizing agent.
        "用過量的氧化劑加熱回流。",
        // EN: Heat, and distil the ethanal off as it forms.
        "加熱，並在 ethanal 生成時把它蒸餾出來。",
        // EN: Heat in an open beaker so the ethanal can escape.
        "在敞口燒杯中加熱，讓 ethanal 逸出。",
        // EN: Heat under reflux for a short time, then let the mixture cool.
        "加熱回流一小段時間，然後讓混合物冷卻。",
      ],
      hints: [
        // EN: Ethanal boils at about 20 °C; ethanol boils at about 78 °C. How can you use that?
        "Ethanal 的沸點約為 20 °C；ethanol 的沸點約為 78 °C。怎樣利用這一點？",
      ],
      // EN: <p>Ethanal has the lowest boiling point of the compounds present (it cannot hydrogen-bond to itself). If the apparatus is set up for <strong>distillation</strong>, the ethanal vapour leaves the flask as it forms, passes through the condenser and is collected in a receiver kept in ice, so it does not meet the oxidizing agent again.</p>
      solution: "<p>Ethanal 是存在的化合物中沸點最低的（它分子之間不能形成氫鍵）。如果儀器裝置是<strong>蒸餾</strong>，ethanal 蒸氣一生成就離開燒瓶，經過冷凝器，被收集在放於冰中的接收器內，所以不會再接觸氧化劑。</p>",
      misconception: {
        // EN (option A): Reflux returns the ethanal to the hot mixture, where excess oxidizing agent turns it into ethanoic acid.
        "0": "回流把 ethanal 送回熱的混合物中，過量的氧化劑會把它變成 ethanoic acid。",
        // EN (option C): Ethanal and ethanol are flammable and volatile: an open beaker is a fire risk and loses most of the product. The product must be condensed and collected.
        "2": "Ethanal 和 ethanol 易燃且易揮發：敞口燒杯有火警風險，並會損失大部分產物。產物必須冷凝並收集。",
        // EN (option D): A short reflux gives a mixture of ethanal and ethanoic acid. It does not give a way of collecting the ethanal, which still sits in the flask with the oxidizing agent.
        "3": "短時間的回流會得到 ethanal 和 ethanoic acid 的混合物。這個方法也不能收集 ethanal，它仍然與氧化劑一起留在燒瓶中。",
      },
    },

    // ── lab-organic-q003 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q003": {
      // EN: <p>Ethanol is heated under reflux with an excess of acidified potassium dichromate(VI). What are the colour change and the final organic product?</p>
      stem: "<p>Ethanol 與過量酸化的重鉻(VI)酸鉀一起加熱回流。顏色變化和最終的有機產物是甚麼？</p>",
      options: [
        // EN: orange to green; ethanoic acid
        "由橙色變為綠色；ethanoic acid",
        // EN: green to orange; ethanal
        "由綠色變為橙色；ethanal",
        // EN: orange to colourless; ethanoic acid
        "由橙色變為無色；ethanoic acid",
        // EN: no colour change; ethanol
        "沒有顏色變化；ethanol",
      ],
      hints: [
        // EN: Under reflux the aldehyde is not removed. What happens to it?
        "回流時，醛不會被移走。它會有甚麼變化？",
      ],
      // EN: <p>Ethanol is oxidized first to ethanal and then, because reflux keeps the ethanal in the flask, to ethanoic acid. The dichromate(VI) is reduced to chromium(III), so the mixture turns from orange to green.</p><div class="worked__math"><span class="chem">CH3CH2OH + 2[O] -> CH3COOH + H2O</span></div>
      solution: "<p>Ethanol 先被氧化成 ethanal，然後，因為回流把 ethanal 留在燒瓶中，再被氧化成 ethanoic acid。重鉻(VI)酸鹽被還原成鉻(III)，所以混合物由橙色變為綠色。</p><div class=\"worked__math\"><span class=\"chem\">CH3CH2OH + 2[O] -> CH3COOH + H2O</span></div>",
      misconception: {
        // EN (option B): The colour change is in the opposite direction. Dichromate(VI) is orange; it is reduced to chromium(III), which is green. And reflux does not stop at ethanal.
        "1": "顏色變化的方向相反。重鉻(VI)酸鹽是橙色的；它被還原成鉻(III)，後者是綠色的。而且回流不會停在 ethanal。",
        // EN (option C): Chromium(III) in solution is green, not colourless. (Orange to colourless is the bromine water test.) The product is correct.
        "2": "溶液中的鉻(III)是綠色的，不是無色。（由橙色變為無色是溴水測試。）產物是正確的。",
        // EN (option D): Ethanol is a primary alcohol, so it is oxidized. The orange dichromate(VI) is reduced and turns green.
        "3": "Ethanol 是一級醇，所以會被氧化。橙色的重鉻(VI)酸鹽被還原，變為綠色。",
      },
    },

    // ── lab-organic-q004 · short · exam · SL · Reactivity 3.2.9 · 3 marks
    "lab-organic-q004": {
      // EN: <p>A class oxidizes ethanol with acidified potassium dichromate(VI) under reflux. Give <strong>three</strong> safety precautions, and say what each one prevents.</p>
      stem: "<p>一班學生用酸化的重鉻(VI)酸鉀，把 ethanol 加熱回流來氧化。寫出 (give) <strong>三項</strong>安全預防措施，並說明每一項防止甚麼。</p>",
      hints: [
        // EN: Think about fire, boiling and the chemicals themselves.
        "想一想火警、沸騰和化學品本身。",
      ],
      // EN: <p>Each precaution needs a named hazard. For example: granules, because without them the liquid can bump and throw hot acidic dichromate out; an electric mantle or water bath, because ethanol vapour is flammable; goggles and gloves, because acidified dichromate(VI) is corrosive and toxic.</p>
      solution: "<p>每項預防措施都需要指出一個具體的危險。例如：防暴沸粒，因為沒有它們，液體可能暴沸，把熱的酸性重鉻酸鹽噴出；電熱加熱罩或水浴，因為 ethanol 蒸氣易燃；護目鏡和手套，因為酸化的重鉻(VI)酸鹽有腐蝕性且有毒。</p>",
      // EN: <p>Add anti-bumping granules (prevents sudden boiling that throws out hot acid); heat with an electric mantle or a hot water bath, not a flame (ethanol vapour is flammable); never close the top of the condenser (prevents pressure build-up); wear goggles and gloves (dichromate(VI) is toxic and acidic); keep chromium waste in a labelled container.</p>
      answer: "<p>加入防暴沸粒（防止突然沸騰把熱酸噴出）；用電熱加熱罩或熱水浴加熱，不用火焰（ethanol 蒸氣易燃）；切勿封住冷凝器頂部（防止壓強積聚）；戴上護目鏡和手套（重鉻(VI)酸鹽有毒而且是酸性的）；把含鉻廢料放入貼上標籤的容器。</p>",
      markscheme: [
        // EN: Anti-bumping granules, to stop the liquid boiling suddenly and spraying out.
        "防暴沸粒，防止液體突然沸騰並噴出。",
        // EN: No naked flame: use a heating mantle or water bath, because ethanol (and its vapour) is flammable.
        "不用明火：用加熱罩或水浴，因為 ethanol（及其蒸氣）易燃。",
        // EN: Any one of: apparatus open at the top (no pressure build-up); goggles and gloves (corrosive, toxic chromium(VI)); chromium waste kept separate; cold water in at the bottom of the condenser.
        "以下任何一項：儀器頂部開口（沒有壓強積聚）；護目鏡和手套（有腐蝕性、有毒的鉻(VI)）；含鉻廢料分開存放；冷凝器的冷水由底部進入。",
      ],
    },

    // ── lab-organic-q005 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "lab-organic-q005": {
      // EN: <p>Bromine water (2 cm<sup>3</sup>) is added to 2 cm<sup>3</sup> of an unknown hydrocarbon, and the tube is stoppered, shaken and kept in the dark. Which observation shows that the hydrocarbon is an alkene?</p>
      stem: "<p>把溴水 (2 cm<sup>3</sup>) 加入 2 cm<sup>3</sup> 未知的烴中，並把試管塞好、搖動，然後放在暗處。哪一項觀察顯示該烴是烯烴？</p>",
      options: [
        // EN: The mixture stays orange.
        "混合物保持橙色。",
        // EN: The upper layer is orange-brown and the lower layer is pale yellow.
        "上層是橙棕色，下層是淡黃色。",
        // EN: The mixture changes from orange to colourless.
        "混合物由橙色變為無色。",
        // EN: The mixture turns from orange to green.
        "混合物由橙色變為綠色。",
      ],
      hints: [
        // EN: Bromine adds across the C=C bond, so the bromine is used up.
        "溴加成到 C=C 鍵上，所以溴被用掉。",
      ],
      // EN: <p>An alkene reacts with bromine by electrophilic addition, so the bromine is used up and the mixture goes from <strong>orange to colourless</strong> (not just “clear”). An alkane does not react in the dark, so the bromine stays and the organic layer becomes orange-brown.</p>
      solution: "<p>烯烴與溴發生親電加成，所以溴被用掉，混合物由<strong>橙色變為無色</strong>（不只是「變清」）。烷烴在暗處不反應，所以溴仍然存在，有機層變為橙棕色。</p>",
      misconception: {
        // EN (option A): If nothing happens the hydrocarbon is saturated (or the tube was not shaken). An alkene uses up the bromine.
        "0": "如果沒有任何變化，該烴是飽和的（或者試管沒有搖動）。烯烴會用掉溴。",
        // EN (option B): This is what an alkane does: the bromine is not used up but dissolves in the organic layer, which is on top because it is less dense than water.
        "1": "這是烷烴的表現：溴沒有被用掉，而是溶解在有機層中；有機層密度比水小，所以在上層。",
        // EN (option D): Orange to green is the dichromate(VI) test for oxidizable alcohols. Bromine water has no green product here.
        "3": "由橙色變為綠色是檢驗可氧化的醇的重鉻(VI)酸鹽測試。溴水在這裏不會產生綠色的產物。",
      },
    },

    // ── lab-organic-q006 · short · exam · SL · Reactivity 3.4.5 · 3 marks
    "lab-organic-q006": {
      // EN: <p>A student tests cyclohexane with bromine water. In the dark the upper layer turns orange-brown and the lower layer is pale yellow after shaking. When the tube is left in strong sunlight, the colour fades slowly and misty fumes form.</p><p>(a) Explain why the colour does not fade in the dark. (b) Explain what happens in sunlight. (c) State one change to the method so that the test gives a clear result.</p>
      stem: "<p>一位學生用溴水測試 cyclohexane。在暗處，搖動後上層變為橙棕色，下層是淡黃色。把試管放在強烈陽光下，顏色緩慢褪去，並產生霧狀煙霧。</p><p>(a) 解釋 (explain) 為甚麼在暗處顏色不褪去。(b) 解釋在陽光下發生甚麼事。(c) 說出 (state) 方法中的一項改變，使測試得到清晰的結果。</p>",
      hints: [
        // EN: Compare the electron density in a C=C bond with that in a C–C bond. What does light do to the Br–Br bond?
        "比較 C=C 鍵和 C–C 鍵的電子密度。光對 Br–Br 鍵有甚麼作用？",
      ],
      // EN: <p>(a) A saturated hydrocarbon has no region of high electron density, so bromine does not react by addition. (b) Light breaks the Br–Br bond homolytically into radicals, which start a slow radical substitution (Reactivity 3.3): <span class="chem">C6H12 + Br2 -> C6H11Br + HBr</span>. The HBr gives misty fumes in moist air. (c) The test is done in the dark so that only an alkene gives a positive result.</p>
      solution: "<p>(a) 飽和烴沒有電子密度高的區域，所以溴不會以加成方式反應。(b) 光使 Br–Br 鍵均裂成自由基，引發緩慢的自由基取代（Reactivity 3.3）：<span class=\"chem\">C6H12 + Br2 -> C6H11Br + HBr</span>。HBr 在潮濕空氣中形成霧狀煙霧。(c) 測試在暗處進行，使只有烯烴才得到陽性結果。</p>",
      // EN: <p>(a) Cyclohexane has no C=C bond, so bromine does not add to it. The bromine only dissolves in the organic layer. (b) In light, a slow radical substitution forms bromocyclohexane and hydrogen bromide (misty fumes). (c) Keep the tube in the dark, or compare it with a control.</p>
      answer: "<p>(a) Cyclohexane 沒有 C=C 鍵，所以溴不會加成到它上面。溴只是溶解在有機層中。(b) 在光下，緩慢的自由基取代生成 bromocyclohexane 和溴化氫（霧狀煙霧）。(c) 把試管保持在暗處，或者與對照比較。</p>",
      markscheme: [
        // EN: Cyclohexane is saturated: no C=C bond, so no addition reaction (bromine is just more soluble in the organic layer).
        "Cyclohexane 是飽和的：沒有 C=C 鍵，所以沒有加成反應（溴只是在有機層中較易溶解）。",
        // EN: In sunlight, radical substitution occurs, making a bromoalkane and HBr (misty fumes).
        "在陽光下發生自由基取代，生成溴代烷和 HBr（霧狀煙霧）。",
        // EN: Do the test in the dark (or in dim light).
        "在暗處（或昏暗的光線下）進行測試。",
      ],
    },

    // ── lab-organic-q007 · numeric · exam · SL · Reactivity 2.1.4 · 2 marks
    "lab-organic-q007": {
      // EN: <p>A student reacts 6.0 cm<sup>3</sup> of ethanol (density 0.789 g cm<sup>−3</sup>) with 4.0 cm<sup>3</sup> of glacial ethanoic acid (density 1.05 g cm<sup>−3</sup>) and a few drops of concentrated sulfuric acid. After reflux and purification, 3.15 g of ethyl ethanoate is obtained. <i>M</i>: ethanol 46.07, ethanoic acid 60.05, ethyl ethanoate 88.11 g mol<sup>−1</sup>.</p><p>Calculate the percentage yield.</p>
      stem: "<p>一位學生使 6.0 cm<sup>3</sup> ethanol（密度 0.789 g cm<sup>−3</sup>）與 4.0 cm<sup>3</sup> 純 ethanoic acid（密度 1.05 g cm<sup>−3</sup>）和幾滴濃硫酸反應。回流和純化後，得到 3.15 g ethyl ethanoate。<i>M</i>：ethanol 46.07，ethanoic acid 60.05，ethyl ethanoate 88.11 g mol<sup>−1</sup>。</p><p>計算 (calculate) 百分產率。</p>",
      hints: [
        // EN: Find <i>n</i> of each reagent from volume × density ÷ molar mass, and decide which is limiting.
        "用體積 × 密度 ÷ 摩爾質量求出每種試劑的 <i>n</i>，並判斷哪一種是限量反應物。",
        // EN: The acid is limiting: 0.0699 mol. The theoretical yield is 0.0699 × 88.11.
        "酸是限量反應物：0.0699 mol。理論產量是 0.0699 × 88.11。",
      ],
      // EN: <div class="worked__math"><i>n</i>(ethanol) = 6.0 × 0.789 ÷ 46.07 = 0.1028 mol</div><div class="worked__math"><i>n</i>(acid) = 4.0 × 1.05 ÷ 60.05 = 0.06994 mol (limiting)</div><div class="worked__math">theoretical mass = 0.06994 × 88.11 = 6.16 g</div><div class="worked__math">% yield = 3.15 ÷ 6.16 × 100 = 51.1 %</div><p>The acid is limiting because its amount (0.0699 mol) is smaller than that of ethanol (0.103 mol). Always compare amounts in mol, not volumes.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(ethanol) = 6.0 × 0.789 ÷ 46.07 = 0.1028 mol</div><div class=\"worked__math\"><i>n</i>(酸) = 4.0 × 1.05 ÷ 60.05 = 0.06994 mol（限量反應物）</div><div class=\"worked__math\">理論質量 = 0.06994 × 88.11 = 6.16 g</div><div class=\"worked__math\">百分產率 = 3.15 ÷ 6.16 × 100 = 51.1 %</div><p>酸是限量反應物，因為它的量 (0.0699 mol) 比 ethanol 的量 (0.103 mol) 小。一定要比較以 mol 表示的量，而不是體積。</p>",
    },

    // ── lab-organic-q008 · numeric · exam · SL · Tool 3 · 2 marks
    "lab-organic-q008": {
      // EN: <p>A student finds the mass of ester by difference. The empty flask is 49.59 g and the flask with the product is 52.34 g. The balance reads to ±0.01 g.</p><p>Calculate the percentage uncertainty in the mass of the product.</p>
      stem: "<p>一位學生以相減法求酯的質量。空燒瓶是 49.59 g，裝有產物的燒瓶是 52.34 g。天平讀至 ±0.01 g。</p><p>計算 (calculate) 產物質量的百分不確定度。</p>",
      hints: [
        // EN: The mass is a difference of two readings: add their absolute uncertainties.
        "質量是兩個讀數之差：把它們的絕對不確定度相加。",
        // EN: Mass = 2.75 g, uncertainty = ±0.02 g.
        "質量 = 2.75 g，不確定度 = ±0.02 g。",
      ],
      // EN: <div class="worked__math">mass = 52.34 − 49.59 = 2.75 g</div><div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">% uncertainty = 0.02 ÷ 2.75 × 100 = 0.73 %</div><p>A common slip is to use ±0.01 g, which gives 0.36 %. Both readings carry an uncertainty, and they add.</p>
      solution: "<div class=\"worked__math\">質量 = 52.34 − 49.59 = 2.75 g</div><div class=\"worked__math\">絕對不確定度 = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">百分不確定度 = 0.02 ÷ 2.75 × 100 = 0.73 %</div><p>常見的錯誤是用 ±0.01 g，這樣會得到 0.36%。兩個讀數都帶有不確定度，而且要相加。</p>",
    },

    // ── lab-organic-q009 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-organic-q009": {
      // EN: <p>Ethanol reacts with ethanoic acid to form ethyl ethanoate and water, with a concentrated sulfuric acid catalyst. The reaction is reversible. A student uses 5.0 cm<sup>3</sup> of ethanol with 5.0 cm<sup>3</sup> of ethanoic acid. Which change would <strong>increase</strong> the equilibrium yield?</p>
      stem: "<p>Ethanol 與 ethanoic acid 反應，生成 ethyl ethanoate 和水，並用濃硫酸作催化劑。這個反應是可逆的。一位學生用 5.0 cm<sup>3</sup> ethanol 和 5.0 cm<sup>3</sup> ethanoic acid。哪一項改變會<strong>提高</strong>平衡時的產率？</p>",
      options: [
        // EN: Use 10.0 cm³ of ethanoic acid with 5.0 cm³ of ethanol.
        "用 10.0 cm³ ethanoic acid 和 5.0 cm³ ethanol。",
        // EN: Use more catalyst.
        "使用更多催化劑。",
        // EN: Reflux for twice as long once equilibrium is reached.
        "達到平衡後再回流兩倍時間。",
        // EN: Add water to the mixture.
        "在混合物中加水。",
      ],
      hints: [
        // EN: Use Le Châtelier’s principle: which change makes the reaction to the right more favourable?
        "運用勒沙特列原理 (Le Châtelier’s principle)：哪一項改變使向右的反應更有利？",
      ],
      // EN: <p>An excess of one reactant shifts the equilibrium to the right, giving more ester per mole of the other (limiting) reactant. A catalyst does not change the position of equilibrium, extra time makes no difference once equilibrium has been reached, and added water shifts the equilibrium to the left.</p>
      solution: "<p>過量的一種反應物使平衡向右移動，使每 mol 另一種（限量）反應物得到更多酯。催化劑不會改變平衡位置，平衡一旦達到，多用時間也沒有分別，而加入的水會使平衡向左移動。</p>",
      misconception: {
        // EN (option B): A catalyst speeds up the approach to equilibrium but does not change the position of equilibrium or the yield at equilibrium.
        "1": "催化劑加快達到平衡的速率，但不改變平衡位置，也不改變平衡時的產率。",
        // EN (option C): Once equilibrium is reached, the composition no longer changes, so more time does not increase the yield.
        "2": "平衡一旦達到，組成就不再改變，所以多用時間不會提高產率。",
        // EN (option D): Water is a product. Adding it shifts the equilibrium to the left and lowers the yield of ester.
        "3": "水是產物。加入水會使平衡向左移動，降低酯的產率。",
      },
    },

    // ── lab-organic-q010 · mcq · exam · SL · Reactivity 2.1.4 · 1 mark
    "lab-organic-q010": {
      // EN: <p>A student prepares ethyl ethanoate. The crude product is not washed with sodium hydrogencarbonate solution, and is only dried and distilled. The percentage yield is calculated as 103 %. What is the most likely explanation?</p>
      stem: "<p>一位學生製備 ethyl ethanoate。粗產物沒有用碳酸氫鈉溶液洗滌，只經過乾燥和蒸餾。算出的百分產率是 103%。最可能的解釋是甚麼？</p>",
      options: [
        // EN: The reaction made more ester than the equation allows.
        "反應生成的酯比方程式容許的更多。",
        // EN: The balance had a negative systematic error.
        "天平有負的系統誤差。",
        // EN: The ester was decomposed during distillation.
        "酯在蒸餾時分解了。",
        // EN: The product still contains ethanol and other impurities that add to its mass.
        "產物仍含有 ethanol 和其他雜質，使質量增加。",
      ],
      hints: [
        // EN: What does washing remove that distillation alone does not?
        "洗滌除去了甚麼，是只靠蒸餾做不到的？",
      ],
      // EN: <p>Ethanol boils at about 78 °C and the ester at about 77 °C, so distillation cannot separate them. Without a wash, ethanol (and some water) distils over with the ester, and their mass is counted as ester, which makes the yield look too high. The yield cannot exceed 100 %; a value above it signals an impure or wet product.</p>
      solution: "<p>Ethanol 的沸點約為 78 °C，酯約為 77 °C，所以蒸餾不能把它們分開。沒有洗滌，ethanol（和一些水）會與酯一起蒸餾出來，它們的質量被當作酯的質量，使產率看似偏高。產率不可能超過 100%；高於 100% 的數值表示產物不純或含水。</p>",
      misconception: {
        // EN (option A): The equation sets the maximum. A reaction cannot make more product than the limiting reagent allows; a yield above 100 % means the product is not pure.
        "0": "方程式決定最大值。反應生成的產物不可能多於限量反應物容許的量；產率高於 100% 表示產物不純。",
        // EN (option B): A balance that reads low would give a smaller mass and a lower yield. Also, two readings are subtracted, so a constant offset cancels out.
        "1": "讀數偏低的天平會得到較小的質量和較低的產率。而且，兩個讀數是相減的，所以固定的偏差會抵銷。",
        // EN (option C): Decomposition would reduce the mass of ester and the yield would be lower.
        "2": "分解會減少酯的質量，產率會偏低。",
      },
    },

    // ── lab-organic-q011 · order · exam · SL · Tool 1 · 2 marks
    "lab-organic-q011": {
      // EN: <p>Put the steps for purifying the crude ethyl ethanoate after reflux in the correct order.</p>
      stem: "<p>把回流後純化粗 ethyl ethanoate 的步驟，按正確次序排列。</p>",
      options: [
        // EN: Cool the mixture and pour it into a separating funnel.
        "把混合物冷卻，並倒入分液漏斗。",
        // EN: Wash with sodium hydrogencarbonate solution, releasing the pressure, and run off the lower layer.
        "用碳酸氫鈉溶液洗滌，釋放壓強，並放出下層。",
        // EN: Dry the upper layer with anhydrous sodium sulfate.
        "用無水硫酸鈉乾燥上層。",
        // EN: Decant the liquid into a dry flask with granules.
        "把液體傾倒入附有防暴沸粒的乾燥燒瓶。",
        // EN: Distil and collect the liquid that boils close to 77 °C.
        "蒸餾，並收集沸點接近 77 °C 的液體。",
      ],
      hints: [
        // EN: Remove the acids and ethanol first, water next, and finish with a distillation.
        "先除去酸和 ethanol，然後除去水，最後蒸餾。",
      ],
      // EN: <p>Cool, separate and wash first (the hydrogencarbonate neutralizes the acids and the water layer takes most of the ethanol). Then dry (the drying agent removes water). Then decant away from the solid and distil, so that the ester is separated from the last traces of non-volatile material.</p>
      solution: "<p>先冷卻、分離和洗滌（碳酸氫鹽中和酸，水層帶走大部分 ethanol）。然後乾燥（乾燥劑除去水）。再把液體從固體上傾出並蒸餾，使酯與最後殘餘的不揮發物質分開。</p>",
    },

    // ── lab-organic-q012 · mcq · exam · AHL · Reactivity 3.4.11 · 1 mark
    "lab-organic-q012": {
      // EN: <p>Ethene reacts with bromine by electrophilic addition. Which statement about the mechanism is correct?</p>
      stem: "<p>Ethene 與溴發生親電加成。關於這個機理，哪一項陳述是正確的？</p>",
      options: [
        // EN: A bromine radical attacks the C=C bond and a free radical chain forms.
        "溴自由基進攻 C=C 鍵，形成自由基鏈反應。",
        // EN: The C=C bond acts as a nucleophile, and a carbocation intermediate forms.
        "C=C 鍵充當親核試劑，並形成碳正離子中間體。",
        // EN: A bromide ion attacks first, and the double bond then breaks.
        "溴離子先進攻，然後雙鍵斷裂。",
        // EN: The reaction is a single step with no intermediate, like SN2.
        "反應是一步完成的，沒有中間體，像 SN2 一樣。",
      ],
      hints: [
        // EN: What is the nucleophile in this reaction, and what is the electrophile?
        "這個反應中的親核試劑是甚麼？親電試劑又是甚麼？",
      ],
      // EN: <p>The π electrons of C=C induce a dipole in Br<sub>2</sub>. The nearer Br is δ+, so the alkene acts as a nucleophile, using its π electrons to form a bond to this Br while the Br–Br bond breaks heterolytically. This gives a carbocation and Br<sup>−</sup>. In step 2 the bromide ion uses a lone pair to attack the carbocation, giving <span class="chem">CH2BrCH2Br</span>.</p>
      solution: "<p>C=C 的 π 電子在 Br<sub>2</sub> 中誘發出偶極。較近的 Br 帶 δ+，所以烯烴充當親核試劑，用它的 π 電子與這個 Br 形成鍵，同時 Br–Br 鍵異裂。這樣生成碳正離子和 Br<sup>−</sup>。第 2 步，溴離子用孤電子對進攻碳正離子，生成 <span class=\"chem\">CH2BrCH2Br</span>。</p>",
      misconception: {
        // EN (option A): A radical mechanism needs light or heat to make radicals by homolytic fission. In the dark bromine reacts with an alkene by heterolytic fission, via a polarized Br–Br bond.
        "0": "自由基機理需要光或熱，經均裂產生自由基。在暗處，溴與烯烴反應是經極化的 Br–Br 鍵異裂進行的。",
        // EN (option C): The C=C bond is electron-rich and repels anions. The alkene attacks first, using its π electrons, and the bromide attacks the intermediate second.
        "2": "C=C 鍵電子豐富，會排斥陰離子。先進攻的是烯烴，它用 π 電子進攻，溴離子第二步才進攻中間體。",
        // EN (option D): The mechanism has two steps, with a carbocation intermediate (the slow step is the first one).
        "3": "這個機理有兩步，並有碳正離子中間體（慢步驟是第一步）。",
      },
    },

    // ── lab-organic-q013 · short · challenge · AHL · Reactivity 3.4.11 · 4 marks
    "lab-organic-q013": {
      // EN: <p>Explain, with reference to the mechanism, why ethene decolourizes bromine water but ethane does not, in the dark. Include the role of the π bond and what happens to the Br–Br bond.</p>
      stem: "<p>參考機理，解釋 (explain) 為甚麼 ethene 能使溴水褪色，而 ethane 在暗處不能。包括 π 鍵的作用，以及 Br–Br 鍵發生甚麼事。</p>",
      hints: [
        // EN: Describe what induces the dipole. Then describe each of the two steps in order.
        "描述是甚麼誘發出偶極。然後依次描述兩個步驟。",
      ],
      // EN: <p>See the model answer: four points are awarded for the induced dipole, the nucleophilic attack by the π bond, the carbocation and bromide ion, and the lack of reaction in an alkane because it has no electron-rich region.</p>
      solution: "<p>見模範答案：四分分別給予誘發偶極、π 鍵的親核進攻、碳正離子和溴離子，以及烷烴因為沒有電子豐富的區域而不反應。</p>",
      // EN: <p>Ethene has a region of high electron density (π bond). It repels the electrons in Br–Br, which induces a dipole: the nearer Br is δ+. The π electrons form a bond to the δ+ Br (nucleophilic attack by the alkene) while the Br–Br bond breaks heterolytically, giving Br<sup>−</sup> and a carbocation. Br<sup>−</sup> attacks the carbocation to give 1,2-dibromoethane. Ethane has no π bond and no region of high electron density, so Br<sub>2</sub> is not polarized and no reaction occurs in the dark.</p>
      answer: "<p>Ethene 有電子密度高的區域（π 鍵）。它排斥 Br–Br 中的電子，誘發出偶極：較近的 Br 帶 δ+。π 電子與 δ+ 的 Br 形成鍵（烯烴的親核進攻），同時 Br–Br 鍵異裂，生成 Br<sup>−</sup> 和碳正離子。Br<sup>−</sup> 進攻碳正離子，生成 1,2-dibromoethane。Ethane 沒有 π 鍵，也沒有電子密度高的區域，所以 Br<sub>2</sub> 不被極化，在暗處不發生反應。</p>",
      markscheme: [
        // EN: The C=C bond has a high electron density (π electrons) that repels the Br–Br bond electrons, inducing a dipole in Br<sub>2</sub>.
        "C=C 鍵的電子密度高（π 電子），排斥 Br–Br 鍵的電子，在 Br<sub>2</sub> 中誘發出偶極。",
        // EN: The π electrons attack the δ+ bromine atom (the alkene is the nucleophile, bromine the electrophile).
        "π 電子進攻 δ+ 的溴原子（烯烴是親核試劑，溴是親電試劑）。",
        // EN: The Br–Br bond breaks heterolytically, giving a carbocation intermediate and a bromide ion, which then attacks the carbocation (product 1,2-dibromoethane).
        "Br–Br 鍵異裂，生成碳正離子中間體和溴離子，溴離子然後進攻碳正離子（產物是 1,2-dibromoethane）。",
        // EN: Ethane has only σ bonds and no region of high electron density, so Br<sub>2</sub> is not polarized and it does not react in the dark.
        "Ethane 只有 σ 鍵，沒有電子密度高的區域，所以 Br<sub>2</sub> 不被極化，在暗處不反應。",
      ],
    },

    // ── lab-organic-q014 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "lab-organic-q014": {
      // EN: <p>For <span class="chem">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span>, the equilibrium constant is about 4 (a textbook value, with no units). A mixture of 0.200 mol of ethanol and 0.400 mol of ethanoic acid reaches equilibrium. All species are in the same solution, so the volume cancels from <i>K</i><sub>c</sub>.</p><p>Calculate the mass of ethyl ethanoate at equilibrium (<i>M</i> = 88.11 g mol<sup>−1</sup>).</p>
      stem: "<p>對於 <span class=\"chem\">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span>，平衡常數約為 4（課本數值，沒有單位）。0.200 mol ethanol 和 0.400 mol ethanoic acid 的混合物達到平衡。所有物質都在同一溶液中，所以體積在 <i>K</i><sub>c</sub> 中約去。</p><p>計算 (calculate) 平衡時 ethyl ethanoate 的質量（<i>M</i> = 88.11 g mol<sup>−1</sup>）。</p>",
      hints: [
        // EN: Let <i>x</i> mol of ester form. Then <i>K</i> = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>)).
        "設生成 <i>x</i> mol 酯。則 <i>K</i> = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))。",
        // EN: This gives 3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0. Solve the quadratic and take the root below 0.200.
        "得出 3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0。解這條二次方程，取小於 0.200 的根。",
      ],
      // EN: <div class="worked__math">4 = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))</div><div class="worked__math">3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0</div><div class="worked__math"><i>x</i> = (2.4 − √(5.76 − 3.84)) ÷ 6 = 0.169 mol (the other root, 0.631 mol, is more than 0.200 mol)</div><div class="worked__math">mass = 0.169 × 88.11 = 14.9 g</div><p>The ethanol is 84.5 % converted, compared with 66.7 % with equal amounts of each reactant: the excess of ethanoic acid pushes the equilibrium to the right.</p>
      solution: "<div class=\"worked__math\">4 = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))</div><div class=\"worked__math\">3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0</div><div class=\"worked__math\"><i>x</i> = (2.4 − √(5.76 − 3.84)) ÷ 6 = 0.169 mol（另一個根 0.631 mol 大於 0.200 mol）</div><div class=\"worked__math\">質量 = 0.169 × 88.11 = 14.9 g</div><p>Ethanol 有 84.5% 轉化，而兩種反應物等量時只有 66.7%：過量的 ethanoic acid 使平衡向右移動。</p>",
    },

  }
});
