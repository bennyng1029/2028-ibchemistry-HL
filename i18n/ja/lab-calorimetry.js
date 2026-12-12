/* lab-calorimetry — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-calorimetry', {
  strings: {

    // page title (browser tab)
    "Lab 11 Measuring enthalpy changes with a calorimeter | IB Chem Lab": "実験 11 熱量計でエンタルピー変化を測定する | IB Chem Lab",

    // Measuring enthalpy changes with a calorimeter > page header > p
    "Lab 11 · Reactivity 1.1": "実験 11 · Reactivity 1.1",

    // Measuring enthalpy changes with a calorimeter > page header > h1
    "Measuring enthalpy changes with a calorimeter": "熱量計でエンタルピー変化を測定する",

    // Measuring enthalpy changes with a calorimeter > page header > span
    "What can be deduced from the temperature change that accompanies a chemical change?": "化学変化にともなう温度変化から、何がわかるでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 1.1.4. All of it is SL and HL core. Tick each item when you can do it without help.": "この実験では、Reactivity 1.1.4 の土台になる技能を練習します。すべて SL と HL 共通の内容です。助けなしでできるようになった項目に、チェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "Plan a calorimetry experiment (neutralization or combustion): name the independent, dependent and controlled variables, and give real safety precautions.": "熱量測定の実験（中和または燃焼）を計画する：独立変数、従属変数、制御変数を挙げ、実際に役立つ安全上の注意を示す。",

    // What you need to be able to do > checklist > span
    "Record temperature and time in a table with headings, units and uncertainties, including readings <em>before</em> the reaction starts.": "温度と時間を、見出し・単位・不確かさをつけた表に記録する。反応が始まる<em>前</em>の読みも記録する。",

    // What you need to be able to do > checklist > span
    "Plot temperature against time, draw a line of best fit through the cooling readings and extrapolate it back to the time of mixing (or of flame-out).": "温度を時間に対してプロットし、冷却部分の読みを通る最もよく合う直線を引いて、混ぜた時刻（または消火した時刻）まで外挿する。",

    // What you need to be able to do > checklist > span
    "Read the corrected temperature change, Δ<i>T</i>, from the extrapolated line and the steady starting temperature.": "外挿した直線と安定した初めの温度から、補正した温度変化 Δ<i>T</i> を読み取る。",

    // What you need to be able to do > checklist > span
    "Use <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i> to find Δ<i>H</i> in <span class=\"unit\">kJ mol-1</span> with the correct sign, choosing <i>m</i> and <i>n</i> correctly.": "<i>Q</i> = <i>mc</i>Δ<i>T</i> と Δ<i>H</i> = −<i>Q</i>/<i>n</i> を使って、Δ<i>H</i> を符号も正しく <span class=\"unit\">kJ mol-1</span> で求める。そのとき <i>m</i> と <i>n</i> を正しく選ぶ。",

    // What you need to be able to do > checklist > span
    "Calculate a percentage error against a literature value and a percentage uncertainty for Δ<i>T</i> and Δ<i>H</i>, and compare the two.": "文献値と比べた百分率誤差と、Δ<i>T</i> と Δ<i>H</i> の百分率の不確かさを計算し、両者を比べる。",

    // What you need to be able to do > checklist > span
    "Explain why a measured enthalpy change is smaller in size than the literature value (especially for combustion), say whether each error is random or systematic, and suggest realistic improvements.": "測定したエンタルピー変化の大きさが文献値より小さくなる理由（とくに燃焼）を説明し、それぞれの誤差が偶然誤差か系統誤差かを述べ、現実的な改善案を示す。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背景にある化学",

    // The chemistry behind it > p
    "An exothermic reaction transfers energy from the system to the surroundings, so the surroundings get warmer. If the surroundings are a known mass of water, the temperature rise tells us how much energy was transferred. Divide by the amount of reactant that reacted and you have the enthalpy change per mole.": "発熱反応は、系から周囲へエネルギーを移すので、周囲が温かくなります。周囲が質量のわかっている水なら、温度上昇から移ったエネルギーの量がわかります。それを反応した物質の物質量で割れば、1 モルあたりのエンタルピー変化になります。",

    // The chemistry behind it > equation > dd
    "heat gained by the water or solution <span class=\"unit\">J</span> (divide by 1000 for kJ)": "水または溶液が得た熱 <span class=\"unit\">J</span>（kJ にするには 1000 で割る）",

    // The chemistry behind it > equation > dd
    "mass of the water or solution that is heated <span class=\"unit\">g</span>": "加熱される水または溶液の質量 <span class=\"unit\">g</span>",

    // The chemistry behind it > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g-1 K-1</span>": "水の比熱容量、4.18 <span class=\"unit\">J g-1 K-1</span>",

    // The chemistry behind it > equation > dd
    "temperature change <span class=\"unit\">K</span> (the same number as in °C)": "温度変化 <span class=\"unit\">K</span>（°C での数値と同じ）",

    // The chemistry behind it > equation > dd
    "amount of the limiting reactant, or of the fuel burned <span class=\"unit\">mol</span>": "制限反応物、または燃やした燃料の物質量 <span class=\"unit\">mol</span>",

    // The chemistry behind it > p
    "The minus sign matters. If the water warms up, <i>Q</i> is positive and Δ<i>H</i> is negative: the reaction is exothermic.": "マイナス符号が大切です。水が温まれば <i>Q</i> は正、Δ<i>H</i> は負になり、反応は発熱反応です。",

    // The chemistry behind it > p
    "Two typical school practicals use this idea. In a <strong>neutralization</strong>, a strong acid and a strong base react in solution. The reaction is essentially <span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span>, so any strong acid with any strong base gives nearly the same Δ<i>H</i>, about −57 <span class=\"unit\">kJ mol-1</span> (textbook value). In a <strong>combustion</strong>, a spirit burner heats water in a metal can, and the fuel burned is found from the loss in mass.": "この考え方を使う代表的な学校の実験が 2 つあります。<strong>中和</strong>では、強酸と強塩基が溶液中で反応します。反応は本質的に <span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span> なので、どんな強酸とどんな強塩基の組み合わせでも、Δ<i>H</i> はほぼ同じで、約 −57 <span class=\"unit\">kJ mol-1</span>（教科書の値）です。<strong>燃焼</strong>では、アルコールランプで金属缶の水を温め、燃やした燃料の量は質量の減少から求めます。",

    // The chemistry behind it > p
    "For the full story, see <a href=\"../topics/r1-1.html#calorimetry\">calorimetry</a> and <a href=\"../topics/r1-1.html#heat-loss\">heat loss and the cooling-curve correction</a> in Reactivity 1.1.": "詳しくは、Reactivity 1.1 の<a href=\"../topics/r1-1.html#calorimetry\">熱量測定</a>と<a href=\"../topics/r1-1.html#heat-loss\">熱の損失と冷却曲線による補正</a>を見てください。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、変数、安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to determine the enthalpy change of neutralization of hydrochloric acid with sodium hydroxide, and the enthalpy change of combustion of an alcohol, from temperature changes, and to find how much heat loss affects each result.": "<strong>目的：</strong>温度変化から、塩酸と水酸化ナトリウムの中和エンタルピー変化と、あるアルコールの燃焼エンタルピー変化を求めること。また、熱の損失がそれぞれの結果にどれくらい影響するかを調べること。",

    // Aim, variables and safety > table > caption
    "Variables: neutralization in a polystyrene cup": "変数：ポリスチレンカップでの中和",

    // Aim, variables and safety > table > th
    "Type": "種類",

    // Aim, variables and safety > table > th
    "Variable": "変数",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "測定の方法、または同じに保つ方法",

    // Aim, variables and safety > table > th
    "Independent": "独立変数",

    // Aim, variables and safety > table > td
    "time": "時間",

    // Aim, variables and safety > table > td
    "stopwatch, reading every 30 s; the alkali is added at a fixed time": "ストップウォッチで 30 s ごとに読む。アルカリは決めた時刻に加える",

    // Aim, variables and safety > table > th
    "Dependent": "従属変数",

    // Aim, variables and safety > table > td
    "temperature of the solution": "溶液の温度",

    // Aim, variables and safety > table > td
    "thermometer or probe in the solution, stirred": "溶液に温度計または温度プローブを入れ、かき混ぜながら測る",

    // Aim, variables and safety > table > th
    "Controlled": "制御変数",

    // Aim, variables and safety > table > td
    "volumes and concentrations": "体積と濃度",

    // Aim, variables and safety > table > td
    "the same measuring cylinders (±0.5 cm<sup>3</sup>); solutions from the same bottles": "同じメスシリンダー（±0.5 cm<sup>3</sup>）を使う。溶液は同じ試薬びんのものを使う",

    // Aim, variables and safety > table > td
    "starting temperatures": "初めの温度",

    // Aim, variables and safety > table > td
    "both solutions left in the room together, so they start at the same temperature": "2 つの溶液を同じ部屋にいっしょに置いておき、同じ温度から始める",

    // Aim, variables and safety > table > td
    "container, lid and stirring": "容器、ふた、かき混ぜ方",

    // Aim, variables and safety > table > td
    "same cup, lid on, stir continuously": "同じカップを使い、ふたをして、絶えずかき混ぜる",

    // Aim, variables and safety > table > caption
    "Variables: combustion of an alcohol": "変数：アルコールの燃焼",

    // Aim, variables and safety > table > td
    "time (or, when comparing, the alcohol)": "時間（または、比べるときはアルコール）",

    // Aim, variables and safety > table > td
    "stopwatch; burn for a fixed time": "ストップウォッチ。決めた時間だけ燃やす",

    // Aim, variables and safety > table > td
    "temperature of the water, and mass of fuel burned": "水の温度と、燃やした燃料の質量",

    // Aim, variables and safety > table > td
    "thermometer; burner weighed before and after (balance ±0.01 g)": "温度計。バーナーを前後で質量測定する（天びん ±0.01 g）",

    // Aim, variables and safety > table > td
    "mass of water": "水の質量",

    // Aim, variables and safety > table > td
    "weigh about 100 g into the can each time": "毎回、約 100 g を缶に量り取る",

    // Aim, variables and safety > table > td
    "distance from flame to can; draught shield; same can": "炎から缶までの距離、風よけ、同じ缶",

    // Aim, variables and safety > table > td
    "clamp the can at a fixed height; same shield each run": "缶を一定の高さに固定する。どの回も同じ風よけを使う",

    // Aim, variables and safety > table > td
    "stirring; starting temperature": "かき混ぜ、初めの温度",

    // Aim, variables and safety > table > td
    "stir throughout; start each run with water at room temperature": "ずっとかき混ぜる。どの回も室温の水から始める",

    // Aim, variables and safety > h3
    "Equipment": "器具",

    // Aim, variables and safety > li
    "Neutralization: polystyrene cup in a beaker for support, lid with holes, two 50 cm<sup>3</sup> measuring cylinders, 1.00 mol dm<sup>-3</sup> <span class=\"chem\">HCl(aq)</span> and <span class=\"chem\">NaOH(aq)</span>, digital temperature probe (±0.1 °C) or thermometer, stirrer, stopwatch": "中和：支えにするためビーカーに入れたポリスチレンカップ、穴のあるふた、50 cm<sup>3</sup> メスシリンダー 2 本、1.00 mol dm<sup>-3</sup> の <span class=\"chem\">HCl(aq)</span> と <span class=\"chem\">NaOH(aq)</span>、デジタル温度プローブ（±0.1 °C）または温度計、かき混ぜ棒、ストップウォッチ",

    // Aim, variables and safety > li
    "Combustion: spirit burner with an alcohol, copper (or metal) can, clamp and stand, about 100 g of water, draught shield, thermometer, stirrer, balance (±0.01 g), stopwatch": "燃焼：アルコール入りのアルコールランプ、銅製（または金属製）の缶、クランプとスタンド、約 100 g の水、風よけ、温度計、かき混ぜ棒、天びん（±0.01 g）、ストップウォッチ",

    // Aim, variables and safety > p
    "Wear eye protection. Sodium hydroxide solution at 1 mol dm<sup>-3</sup> is corrosive and can damage the eyes and skin, and hydrochloric acid at this concentration is low hazard but should still be kept out of the eyes: wash any splashes off with plenty of water and tell your teacher. The alcohols are flammable, and their vapour can ignite: keep the fuel bottle capped and away from the flame, never refill a burner that is lit or still hot, and put the flame out by putting the cap on the burner. Tie back long hair, clear the bench, and have a damp cloth or fire blanket available. The can, the clamp and the water become hot, so let them cool before you touch them. Do not use the alcohols near other flames, and never taste or smell the solutions or fuels.": "保護眼鏡をかけます。1 mol dm<sup>-3</sup> の水酸化ナトリウム水溶液は腐食性があり、目や皮膚を傷めることがあります。この濃度の塩酸は危険性が低いものの、やはり目に入らないようにします。はねた液は大量の水で洗い流し、先生に伝えましょう。アルコールは引火性で、蒸気に火がつくことがあります。燃料のびんはふたを閉めて炎から離し、火のついた（または熱いままの）バーナーには決して燃料を補充せず、消火はバーナーにキャップをかぶせて行います。長い髪は束ね、実験台の上は片づけ、ぬれぞうきんか防火シートを用意します。缶、クランプ、水は熱くなるので、冷めてからさわります。アルコールは他の炎の近くで使わず、溶液や燃料を味見したりにおいをかいだりしてはいけません。",

    // Method > data-toc attribute
    // Method > h2
    "Method": "方法",

    // Method > h3
    "Neutralization (temperature–time graph)": "中和（温度−時間グラフ）",

    // Method > li
    "Measure 50.0 cm<sup>3</sup> of the hydrochloric acid into the polystyrene cup, put on the lid and put in the probe and stirrer. Leave the sodium hydroxide solution beside it. <em>Why:</em> both solutions reach the same temperature, so there is a single starting temperature.": "塩酸 50.0 cm<sup>3</sup> をポリスチレンカップに量り取り、ふたをして、プローブとかき混ぜ棒を入れます。水酸化ナトリウム水溶液はそのそばに置いておきます。<em>理由：</em>2 つの溶液が同じ温度になり、初めの温度が 1 つに決まります。",

    // Method > li
    "Start the stopwatch and record the temperature every 30 s for 2.5 min, stirring gently. <em>Why:</em> a run of steady readings before mixing gives a reliable starting temperature and shows that nothing is drifting.": "ストップウォッチをスタートし、静かにかき混ぜながら 2.5 min のあいだ 30 s ごとに温度を記録します。<em>理由：</em>混ぜる前の安定した読みが続けば、信頼できる初めの温度が得られ、温度が変動していないこともわかります。",

    // Method > li
    "At 150 s, add 50.0 cm<sup>3</sup> of the sodium hydroxide solution quickly and replace the lid. Do not record a reading at this moment. <em>Why:</em> the time of mixing is the point you will extrapolate back to, so it must be known.": "150 s のところで、水酸化ナトリウム水溶液 50.0 cm<sup>3</sup> をすばやく加えて、ふたを戻します。この瞬間には読みを記録しません。<em>理由：</em>混ぜた時刻は外挿して戻る点なので、はっきりわかっている必要があります。",

    // Method > li
    "Keep stirring and record the temperature every 30 s until 10 min. <em>Why:</em> you need several readings on the cooling part of the graph to draw a good line.": "かき混ぜ続け、10 min まで 30 s ごとに温度を記録します。<em>理由：</em>よい直線を引くには、グラフの冷却部分に読みがいくつも必要です。",

    // Method > li
    "Plot temperature (y-axis) against time (x-axis). Draw a line of best fit through the cooling readings and extend it back to the time of mixing. Read the extrapolated temperature there.": "温度（y 軸）を時間（x 軸）に対してプロットします。冷却部分の読みを通る最もよく合う直線を引き、混ぜた時刻まで延ばします。そこでの外挿した温度を読み取ります。",

    // Method > li
    "Calculate Δ<i>T</i>, then <i>Q</i>, then Δ<i>H</i>. Repeat the whole experiment and compare.": "Δ<i>T</i>、次に <i>Q</i>、次に Δ<i>H</i> を計算します。実験全体をくり返して、結果を比べます。",

    // Method > h3
    "Combustion of an alcohol": "アルコールの燃焼",

    // Method > li
    "Weigh about 100 g of water into the can (record the mass to 0.1 g). Clamp the can above the burner with the draught shield in place. Weigh the burner and its fuel and record the mass to 0.01 g. <em>Why:</em> the mass lost is the fuel burned, and the mass of water is the <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i>.": "約 100 g の水を缶に量り取ります（質量は 0.1 g まで記録）。風よけを置いたまま、缶をバーナーの上にクランプで固定します。バーナーと燃料の質量を量り、0.01 g まで記録します。<em>理由：</em>減った質量が燃えた燃料の質量で、水の質量が <i>Q</i> = <i>mc</i>Δ<i>T</i> の <i>m</i> です。",

    // Method > li
    "Stir and record the water temperature every 30 s for 1 min. <em>Why:</em> this gives the starting temperature.": "かき混ぜながら、1 min のあいだ 30 s ごとに水温を記録します。<em>理由：</em>初めの温度が得られます。",

    // Method > li
    "Light the burner and note the time. Stir all the time and keep recording. Put out the flame after the chosen time by putting the cap on the burner, and note that time too. <em>Why:</em> capping stops further burning and stops fuel evaporating.": "バーナーに火をつけ、時刻を書きとめます。ずっとかき混ぜ、記録を続けます。決めた時間がたったらバーナーにキャップをかぶせて消火し、その時刻も書きとめます。<em>理由：</em>キャップをすれば、それ以上燃えず、燃料の蒸発も止まります。",

    // Method > li
    "Weigh the burner and fuel straight away. Keep stirring and record the temperature for another 5 min while the water cools slowly.": "すぐにバーナーと燃料の質量を量ります。かき混ぜ続け、水がゆっくり冷えていくあいだ、さらに 5 min 温度を記録します。",

    // Method > li
    "Plot temperature against time. Draw a line of best fit through the cooling readings and extend it back to the time the flame was put out. <em>Why:</em> this estimates the temperature rise with no heat loss after the burner was capped.": "温度を時間に対してプロットします。冷却部分の読みを通る最もよく合う直線を引き、消火した時刻まで延ばします。<em>理由：</em>バーナーにキャップをした後の熱の損失がないとして、温度上昇を見積もれます。",

    // Method > li
    "Calculate Δ<i>T</i>, <i>Q</i>, the amount of fuel <i>n</i> = mass burned ÷ <i>M</i>, and Δ<sub>c</sub><i>H</i>.": "Δ<i>T</i>、<i>Q</i>、燃料の物質量 <i>n</i> = 燃えた質量 ÷ <i>M</i>、そして Δ<sub>c</sub><i>H</i> を計算します。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "実験をする",

    // Run the experiment > p
    "Choose an experiment and the apparatus, then press Start. The stopwatch runs faster than real time. Readings are logged at the interval you choose and go into the table and onto the graph. Every new run gives slightly different results, just as in a real lab. When the run has finished, the analysis tool in the next section uses your data.": "実験とその装置を選び、「Start」を押します。ストップウォッチは実際より速く進みます。選んだ間隔で読みが記録され、表とグラフに入ります。実際の実験と同じように、実行するたびに結果が少しずつ変わります。実行が終わると、次のセクションの解析ツールがそのデータを使います。",

    // Run the experiment > widget > data-title attribute
    "Calorimetry rig": "熱量測定の装置",

    // Run the experiment > widget > figcaption
    "The drawing shows the thermometer level and, for combustion, whether the flame is lit. The model is simplified: each run has random scatter in the readings and small differences in the volumes, concentrations and masses, and the heat loss depends on the apparatus you choose.": "図は、温度計の液面の高さと、燃焼の場合は炎がついているかどうかを示しています。このモデルは単純化してあります。どの回も読みに偶然のばらつきがあり、体積、濃度、質量にも小さな違いがあります。熱の損失は、選んだ装置によって変わります。",

    // Run the experiment > h3
    "Runs to try": "試してみる実験",

    // Run the experiment > li
    "Neutralization, polystyrene cup with a lid, digital probe, readings every 30 s. Run to the end and look at the graph.": "中和、ふたつきポリスチレンカップ、デジタルプローブ、30 s ごとの読み。最後まで実行して、グラフを見ましょう。",

    // Run the experiment > li
    "Repeat with the glass beaker. How does the cooling part of the graph change? What happens to the extrapolated Δ<i>T</i>?": "ガラスのビーカーでくり返します。グラフの冷却部分はどう変わるでしょうか。外挿した Δ<i>T</i> はどうなるでしょうか。",

    // Run the experiment > li
    "Change to the glass thermometer (±0.5 °C). Do the points scatter more? How does this change the percentage uncertainty?": "ガラスの温度計（±0.5 °C）に変えます。点のばらつきは大きくなるでしょうか。百分率の不確かさはどう変わるでしょうか。",

    // Run the experiment > li
    "Combustion of ethanol with the draught shield, burning for 180 s. Compare the highest temperature with the extrapolated one.": "エタノールの燃焼を、風よけをつけて 180 s 燃やして行います。最高温度と外挿した温度を比べましょう。",

    // Run the experiment > li
    "Repeat without the draught shield, and then with propan-1-ol and butan-1-ol. Which alcohol gives Δ<sub>c</sub><i>H</i> closest to the literature value, and why is every result so far from it?": "風よけなしでくり返し、さらに propan-1-ol と butan-1-ol でも行います。文献値にいちばん近い Δ<sub>c</sub><i>H</i> が得られるのはどのアルコールでしょうか。また、どの結果も文献値からこれほど離れているのはなぜでしょうか。",

    // Run the experiment > key idea > p
    "For the neutralization, the highest reading is lower than the temperature the solution would have reached with no heat loss, because heat starts leaking away the moment the reaction begins. The cooling line, extended back to the time of mixing, estimates that no-loss temperature. For the combustion, the extrapolation corrects only for loss <em>after</em> the flame is out. The energy that escaped to the air while the flame was burning is not recovered.": "中和では、最高の読みは、熱の損失がなければ溶液が達したはずの温度より低くなります。反応が始まった瞬間から熱が逃げはじめるからです。冷却の直線を混ぜた時刻まで延ばすと、損失がない場合の温度を見積もれます。燃焼では、外挿で補正できるのは、炎が消えた<em>後</em>の損失だけです。炎が燃えているあいだに空気へ逃げたエネルギーは、取り戻せません。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "データの処理",

    // Processing the data > p
    "Use the analysis tool below on a finished run: choose the part of the cooling curve to fit, and the tool draws the line of best fit, extends it back to the time of mixing (or flame-out), and works out Δ<i>T</i>, <i>Q</i> and Δ<i>H</i> both ways. Do the calculation yourself first, then use the tool to check it.": "終わった実験について、下の解析ツールを使います。冷却曲線のどの部分に直線を当てはめるかを選ぶと、ツールが最もよく合う直線を引き、混ぜた時刻（または消火した時刻）まで延ばして、Δ<i>T</i>、<i>Q</i>、Δ<i>H</i> を両方の方法で求めます。まず自分で計算してから、ツールで確かめましょう。",

    // Processing the data > widget > data-title attribute
    "Graph analysis: extrapolating to the time of mixing": "グラフの解析：混ぜた時刻まで外挿する",

    // Processing the data > widget > figcaption
    "Fit the line only to the cooling readings after the temperature has peaked and settled into a steady fall. Readings taken just after mixing or just after the flame goes out are still affected by the thermometer lag and the hot apparatus, and are not on the straight part.": "直線を当てはめるのは、温度が最高になった後で、安定して下がりはじめた冷却部分の読みだけにします。混ぜた直後や炎が消えた直後の読みは、温度計の遅れや熱い器具の影響を受けていて、直線の部分にのっていません。",

    // Processing the data > table > caption
    "Neutralization: 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> HCl + 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> NaOH (digital probe, ±0.1 °C)": "中和：1.00 mol dm<sup>-3</sup> の HCl 50.0 cm<sup>3</sup> + 1.00 mol dm<sup>-3</sup> の NaOH 50.0 cm<sup>3</sup>（デジタルプローブ、±0.1 °C）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Time / s": "時間 / s",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Temperature / °C": "温度 / °C",

    // Processing the data > table > th
    "Note": "メモ",

    // Processing the data > table > td
    "acid in the cup": "カップの中の酸",

    // Processing the data > table > td
    "NaOH added, no reading": "NaOH を加えた、読みなし",

    // Processing the data > table > td
    "still rising": "まだ上昇中",

    // Processing the data > table > td
    "highest reading": "最高の読み",

    // Processing the data > table > td
    "cooling": "冷却中",

    // Processing the data > worked example > h3
    "Δ<i>H</i> of neutralization from a temperature–time graph": "温度−時間グラフから求める中和の Δ<i>H</i>",

    // Processing the data > worked example > p
    "Use the table above. Find the enthalpy change of neutralization, in <span class=\"unit\">kJ mol-1</span>, using the extrapolated temperature rise. The textbook value is −57 <span class=\"unit\">kJ mol-1</span>. Calculate the percentage error. Assume the solutions have density 1.00 g cm<sup>-3</sup> and the specific heat capacity of water.": "上の表を使います。外挿した温度上昇を使って、中和エンタルピー変化を <span class=\"unit\">kJ mol-1</span> で求めなさい。教科書の値は −57 <span class=\"unit\">kJ mol-1</span> です。百分率誤差を計算しなさい。溶液の密度は 1.00 g cm<sup>-3</sup>、比熱容量は水と同じとします。",

    // Processing the data > worked example > data-title attribute
    "Find the starting temperature": "初めの温度を求める",

    // Processing the data > worked example > p
    "The readings before 150 s are steady, so their mean is the temperature at the moment of mixing.": "150 s より前の読みは安定しているので、その平均が混ぜた瞬間の温度です。",

    // Processing the data > worked example > maths line
    "mean = (21.2 + 21.2 + 21.3 + 21.2 + 21.2) ÷ 5 = 21.22, so <i>T</i><sub>start</sub> = 21.2 °C": "平均 = (21.2 + 21.2 + 21.3 + 21.2 + 21.2) ÷ 5 = 21.22 なので、<i>T</i><sub>start</sub> = 21.2 °C",

    // Processing the data > worked example > data-title attribute
    "Extrapolate the cooling line": "冷却の直線を外挿する",

    // Processing the data > worked example > p
    "From 240 s the readings fall by 0.1 °C every 30 s, a straight line. Extend it back 90 s to the time of mixing, 150 s.": "240 s 以降、読みは 30 s ごとに 0.1 °C ずつ下がり、直線になっています。この直線を、混ぜた時刻の 150 s まで、90 s 分さかのぼって延ばします。",

    // Processing the data > worked example > maths line
    "fall in 90 s = 3 × 0.1 = 0.3 °C, so <i>T</i> at 150 s = 27.5 + 0.3 = 27.8 °C": "90 s での低下 = 3 × 0.1 = 0.3 °C なので、150 s での <i>T</i> = 27.5 + 0.3 = 27.8 °C",

    // Processing the data > worked example > data-title attribute
    "Find the temperature change": "温度変化を求める",

    // Processing the data > worked example > p
    "Corrected Δ<i>T</i> is the extrapolated temperature minus the starting temperature.": "補正した Δ<i>T</i> は、外挿した温度から初めの温度を引いたものです。",

    // Processing the data > worked example > data-title attribute
    "Calculate the heat gained, Q": "得た熱 Q を計算する",

    // Processing the data > worked example > p
    "The whole solution is heated: 50.0 cm<sup>3</sup> + 50.0 cm<sup>3</sup> = 100.0 cm<sup>3</sup>, which is 100.0 g. It is not the mass of the acid alone.": "温められるのは溶液全体です。50.0 cm<sup>3</sup> + 50.0 cm<sup>3</sup> = 100.0 cm<sup>3</sup> で、これは 100.0 g です。酸だけの質量ではありません。",

    // Processing the data > worked example > data-title attribute
    "Find the amount that reacted": "反応した物質量を求める",

    // Processing the data > worked example > p
    "The equation is 1 : 1 and both solutions have the same amount, so either one gives <i>n</i>.": "反応式の比は 1 : 1 で、2 つの溶液の物質量は同じなので、どちらからでも <i>n</i> が求まります。",

    // Processing the data > worked example > data-title attribute
    "Calculate ΔH, with its sign, and the error": "符号もつけて ΔH と誤差を計算する",

    // Processing the data > worked example > p
    "Δ<i>H</i> = −<i>Q</i>/<i>n</i>. The solution warmed, so the reaction was exothermic and Δ<i>H</i> is negative. Give 3 significant figures, as for the data.": "Δ<i>H</i> = −<i>Q</i>/<i>n</i> です。溶液は温まったので反応は発熱反応であり、Δ<i>H</i> は負になります。データと同じ有効数字 3 桁で答えます。",

    // Processing the data > worked example > maths line
    "% error = (57 − 55.2) ÷ 57 × 100 = <b>3.2 %</b>": "% 誤差 = (57 − 55.2) ÷ 57 × 100 = <b>3.2 %</b>",

    // Processing the data > worked example > p
    "Δ<i>H</i> = −55.2 <span class=\"unit\">kJ mol-1</span>, 3.2 % less exothermic than the textbook value.": "Δ<i>H</i> = −55.2 <span class=\"unit\">kJ mol-1</span> で、教科書の値より 3.2 % だけ発熱が小さい値です。",

    // Processing the data > common mistake > p
    "Using the highest reading (27.6 °C) gives Δ<i>T</i> = 6.4 K and Δ<i>H</i> = −53.5 kJ mol<sup>-1</sup>, an error of 6.1 %. The extrapolation roughly halves the error here because it puts back the heat that leaked out while the temperature was still rising.": "最高の読み（27.6 °C）を使うと、Δ<i>T</i> = 6.4 K、Δ<i>H</i> = −53.5 kJ mol<sup>-1</sup> となり、誤差は 6.1 % です。ここでは外挿によって誤差がほぼ半分になります。温度がまだ上がっているあいだに逃げた熱を、戻して補っているからです。",

    // Processing the data > try it > p
    "A student burns ethanol, <span class=\"chem\">C2H5OH</span> (<i>M</i> = 46.08 g mol<sup>-1</sup>), in a spirit burner to heat 100.0 g of water in a can. The extrapolated temperature rise is 20.7 K. The burner and ethanol have a mass of 120.50 g before and 119.64 g after. Calculate the enthalpy change of combustion of ethanol, in <span class=\"unit\">kJ mol-1</span>, with its sign.": "ある生徒が、アルコールランプでエタノール <span class=\"chem\">C2H5OH</span>（<i>M</i> = 46.08 g mol<sup>-1</sup>）を燃やして、缶の中の 100.0 g の水を温めます。外挿した温度上昇は 20.7 K です。バーナーとエタノールを合わせた質量は、燃焼前が 120.50 g、燃焼後が 119.64 g でした。エタノールの燃焼エンタルピー変化を、符号もつけて <span class=\"unit\">kJ mol-1</span> で計算しなさい。",

    // Processing the data > try it > li
    "First find <i>Q</i> for the water, in kJ, and the amount of ethanol burned from the loss in mass.": "まず、水の <i>Q</i> を kJ で求め、質量の減少から燃えたエタノールの物質量を求めましょう。",

    // Processing the data > try it > li
    "<i>Q</i> = 100.0 × 4.18 × 20.7 = 8653 J. The mass burned is 0.86 g, so <i>n</i> = 0.86 ÷ 46.08. Then Δ<i>H</i> = −<i>Q</i>/<i>n</i>.": "<i>Q</i> = 100.0 × 4.18 × 20.7 = 8653 J です。燃えた質量は 0.86 g なので、<i>n</i> = 0.86 ÷ 46.08 です。そして Δ<i>H</i> = −<i>Q</i>/<i>n</i> です。",

    // Processing the data > try it > p
    "The textbook value is −1367 <span class=\"unit\">kJ mol-1</span>, so the percentage error is (1367 − 464) ÷ 1367 × 100 = 66 %. Only about a third of the energy released reached the water. That is typical for a spirit burner.": "教科書の値は −1367 <span class=\"unit\">kJ mol-1</span> なので、百分率誤差は (1367 − 464) ÷ 1367 × 100 = 66 % です。放出されたエネルギーのうち、水に届いたのは約 3 分の 1 だけです。アルコールランプでは、これがふつうです。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確かさ",

    // Uncertainties > p
    "Every measuring instrument has an uncertainty. Typical values for this lab are a digital probe ±0.1 °C, a glass thermometer with 1 °C divisions ±0.5 °C, a 50 cm<sup>3</sup> measuring cylinder ±0.5 cm<sup>3</sup>, and a balance ±0.01 g.": "測定器具にはすべて不確かさがあります。この実験での代表的な値は、デジタルプローブが ±0.1 °C、1 °C 目盛りのガラス温度計が ±0.5 °C、50 cm<sup>3</sup> のメスシリンダーが ±0.5 cm<sup>3</sup>、天びんが ±0.01 g です。",

    // Uncertainties > h3
    "Uncertainty in ΔT": "ΔT の不確かさ",

    // Uncertainties > p
    "Δ<i>T</i> is a difference of two temperatures, so the absolute uncertainties add. With the digital probe: Δ<i>T</i> = 6.6 ± 0.2 K, which is 0.2 ÷ 6.6 × 100 = 3.0 %. With a glass thermometer, Δ<i>T</i> = 6.6 ± 1.0 K, which is 15 %. The temperature rise is small, so the thermometer matters.": "Δ<i>T</i> は 2 つの温度の差なので、絶対不確かさを足します。デジタルプローブなら Δ<i>T</i> = 6.6 ± 0.2 K で、0.2 ÷ 6.6 × 100 = 3.0 % です。ガラス温度計なら Δ<i>T</i> = 6.6 ± 1.0 K で、15 % です。温度上昇は小さいので、温度計の選び方が大きく効きます。",

    // Uncertainties > h3
    "Uncertainty in the final answer": "最終的な答えの不確かさ",

    // Uncertainties > p
    "Δ<i>H</i> = −<i>mc</i>Δ<i>T</i>/<i>n</i> is a product and a quotient, so the percentage uncertainties add. Take <i>c</i> as exact.": "Δ<i>H</i> = −<i>mc</i>Δ<i>T</i>/<i>n</i> は積と商なので、百分率の不確かさを足します。<i>c</i> は正確な値とします。",

    // Uncertainties > table > caption
    "Percentage uncertainty in ΔH of neutralization (digital probe)": "中和の ΔH の百分率の不確かさ（デジタルプローブ）",

    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Quantity": "量",

    // Uncertainties > table > th
    "Value ± absolute uncertainty": "値 ± 絶対不確かさ",

    // Uncertainties > table > th
    "Percentage uncertainty": "百分率の不確かさ",

    // Uncertainties > table > td
    "<span class=\"mono\">6.6 ± 0.2 K</span> (two temperatures, 0.1 + 0.1)": "<span class=\"mono\">6.6 ± 0.2 K</span>（2 つの温度、0.1 + 0.1）",

    // Uncertainties > table > th
    "<i>m</i> (total volume)": "<i>m</i>（全体の体積）",

    // Uncertainties > table > td
    "<span class=\"mono\">100.0 ± 1.0 g</span> (two cylinders, 0.5 + 0.5)": "<span class=\"mono\">100.0 ± 1.0 g</span>（2 本のメスシリンダー、0.5 + 0.5）",

    // Uncertainties > table > th
    "<i>n</i> (from one volume)": "<i>n</i>（一方の体積から）",

    // Uncertainties > table > td
    "<span class=\"mono\">0.0500 mol</span>, volume 50.0 ± 0.5 cm<sup>3</sup>": "<span class=\"mono\">0.0500 mol</span>、体積 50.0 ± 0.5 cm<sup>3</sup>",

    // Uncertainties > table > td
    "<span class=\"mono\">−55 ± 3 kJ mol<sup>-1</sup></span>": "<span class=\"mono\">−55 ± 3 kJ mol<sup>-1</sup></span>",

    // Uncertainties > p
    "Percentage uncertainty in Δ<i>H</i> = 3.0 + 1.0 + 1.0 = 5.0 %, and 5.0 % of 55.2 is 2.8, which is 3 to one significant figure, so Δ<i>H</i> = −55 ± 3 kJ mol<sup>-1</sup>. The percentage error against −57 was 3.2 %. That is <em>smaller</em> than the percentage uncertainty (5.0 %), so the result agrees with the textbook value within its uncertainty.": "Δ<i>H</i> の百分率の不確かさ = 3.0 + 1.0 + 1.0 = 5.0 % で、55.2 の 5.0 % は 2.8 です。有効数字 1 桁にすると 3 なので、Δ<i>H</i> = −55 ± 3 kJ mol<sup>-1</sup> です。−57 と比べた百分率誤差は 3.2 % でした。これは百分率の不確かさ（5.0 %）より<em>小さい</em>ので、結果は不確かさの範囲内で教科書の値と一致します。",

    // Uncertainties > try it > p
    "A student repeats the neutralization with a glass thermometer (±0.5 °C). The temperature rise is again 6.6 K, and the volumes are 50.0 ± 0.5 cm<sup>3</sup> as above. Calculate the percentage uncertainty in Δ<i>H</i>.": "ある生徒が、ガラス温度計（±0.5 °C）を使って中和をくり返します。温度上昇はやはり 6.6 K で、体積は上と同じ 50.0 ± 0.5 cm<sup>3</sup> です。Δ<i>H</i> の百分率の不確かさを計算しなさい。",

    // Uncertainties > try it > li
    "Δ<i>T</i> is the difference of two readings, so add two uncertainties of ±0.5 °C.": "Δ<i>T</i> は 2 つの読みの差なので、±0.5 °C の不確かさを 2 つ足します。",

    // Uncertainties > try it > li
    "Percentage uncertainty of Δ<i>T</i> = 1.0 ÷ 6.6 × 100. Then add the 1.0 % for <i>m</i> and the 1.0 % for <i>n</i>.": "Δ<i>T</i> の百分率の不確かさ = 1.0 ÷ 6.6 × 100 です。これに <i>m</i> の 1.0 % と <i>n</i> の 1.0 % を足します。",

    // Uncertainties > try it > maths line
    "Δ<i>T</i> = 6.6 ± 1.0 K, which is 1.0 ÷ 6.6 × 100 = 15.2 %": "Δ<i>T</i> = 6.6 ± 1.0 K で、1.0 ÷ 6.6 × 100 = 15.2 % です",

    // Uncertainties > try it > maths line
    "total = 15.2 + 1.0 + 1.0 = 17.2 %": "合計 = 15.2 + 1.0 + 1.0 = 17.2 %",

    // Uncertainties > try it > p
    "About 17 %: far larger than with the digital probe. The choice of thermometer dominates the uncertainty.": "約 17 % で、デジタルプローブの場合よりずっと大きくなります。不確かさの大部分は、温度計の選び方で決まります。",

    // Uncertainties > h3
    "Percentage error compared with percentage uncertainty": "百分率誤差と百分率の不確かさをくらべる",

    // Uncertainties > li
    "<strong>Neutralization:</strong> percentage error 3.2 % is smaller than the percentage uncertainty 5.0 %, so random error in the readings could explain it. The extrapolation has done its job.": "<strong>中和：</strong>百分率誤差 3.2 % は百分率の不確かさ 5.0 % より小さいので、読みの偶然誤差で説明できます。外挿が役目を果たしました。",

    // Uncertainties > li
    "<strong>Combustion (Try it):</strong> percentage error 66 % is far larger than the percentage uncertainty (with a digital probe: Δ<i>T</i> 1.0 %, mass of water 0.1 %, mass of fuel 0.02 ÷ 0.86 × 100 = 2.3 %, a total of 3.4 %). The difference is a <strong>systematic</strong> error: most of the heat never reached the water.": "<strong>燃焼（Try it）：</strong>百分率誤差 66 % は、百分率の不確かさ（デジタルプローブの場合：Δ<i>T</i> が 1.0 %、水の質量が 0.1 %、燃料の質量が 0.02 ÷ 0.86 × 100 = 2.3 %、合計 3.4 %）よりはるかに大きくなっています。この差は<strong>系統</strong>誤差によるもので、熱の大部分が水に届かなかったのです。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure, with the value to the same decimal place. When asked whether the difference from the literature value is explained by uncertainty, compare the percentage error with the percentage uncertainty and say which is larger. If the error is larger, name a systematic error and say which way it moves the result.": "絶対不確かさは有効数字 1 桁で示し、値は同じ小数の位までそろえます。文献値との差が不確かさで説明できるかと問われたら、百分率誤差と百分率の不確かさを比べて、どちらが大きいかを述べます。誤差のほうが大きいなら、系統誤差を挙げ、それが結果をどちらの向きに動かすかを述べます。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差と改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評価：誤差と改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and averaging reduces them. <dfn data-def=\"Errors that shift every result in the same direction, for example heat lost to the air. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus. Heat loss is the big one in calorimetry, and the reason that measured values of Δ<i>H</i> are usually smaller in size than literature values.": "<dfn data-def=\"読みを真の値の上下に予測できないようにばらつかせる誤差です。くり返して平均をとると、影響が小さくなります。\">偶然誤差 <span class=\"en-term\">(random errors)</span></dfn>は読みを両方向にばらつかせるので、くり返して平均をとると小さくなります。<dfn data-def=\"すべての結果を同じ向きにずらす誤差です。たとえば、空気に逃げた熱があります。くり返しても小さくなりません。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>はすべての結果を同じ向きにずらすので、方法や器具を変える必要があります。熱量測定でとくに大きいのが熱の損失で、測定した Δ<i>H</i> の大きさが文献値より小さくなるのがふつうなのは、これが理由です。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "読みを真の値の上下に予測できないようにばらつかせる誤差です。くり返して平均をとると、影響が小さくなります。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction, for example heat lost to the air. Repeating does not reduce them.": "すべての結果を同じ向きにずらす誤差です。たとえば、空気に逃げた熱があります。くり返しても小さくなりません。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差の原因",

    // Evaluation: errors and improvements > table > th
    "Type and effect on |ΔH|": "種類と |ΔH| への影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "現実的な改善",

    // Evaluation: errors and improvements > table > td
    "Neutralization: heat lost from the solution to the cup and the air after mixing": "中和：混ぜた後に、溶液からカップと空気へ熱が逃げる",

    // Evaluation: errors and improvements > table > td
    "Systematic. Highest reading is too low, so Δ<i>T</i> and |Δ<i>H</i>| are too small.": "系統誤差。最高の読みが低すぎるので、Δ<i>T</i> と |Δ<i>H</i>| が小さすぎる。",

    // Evaluation: errors and improvements > table > td
    "Polystyrene cup with a lid; extrapolate the cooling line back to the time of mixing": "ふたつきのポリスチレンカップを使う。冷却の直線を混ぜた時刻まで外挿する",

    // Evaluation: errors and improvements > table > td
    "The cup and thermometer absorb some energy, which is ignored in <i>mc</i>Δ<i>T</i>": "カップと温度計がエネルギーを少し吸収するが、<i>mc</i>Δ<i>T</i> では無視している",

    // Evaluation: errors and improvements > table > td
    "Systematic. Δ<i>T</i> too small; larger with a glass beaker than with polystyrene.": "系統誤差。Δ<i>T</i> が小さすぎる。ポリスチレンよりガラスのビーカーのほうが大きい。",

    // Evaluation: errors and improvements > table > td
    "Use polystyrene, which has a small heat capacity and is a good insulator": "熱容量が小さく、断熱性のよいポリスチレンを使う",

    // Evaluation: errors and improvements > table > td
    "Assuming density 1.00 g cm<sup>-3</sup> and <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> for the solution": "溶液の密度を 1.00 g cm<sup>-3</sup>、<i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> と仮定している",

    // Evaluation: errors and improvements > table > td
    "Small, either way (the true <i>c</i> of the solution is a little lower)": "影響は小さく、どちら向きにもなりうる（溶液の本当の <i>c</i> はやや小さい）",

    // Evaluation: errors and improvements > table > td
    "Accepted simplification; keep solutions dilute": "認められている単純化。溶液は薄いままにしておく",

    // Evaluation: errors and improvements > table > td
    "Measuring cylinder volumes (±0.5 cm<sup>3</sup>) and the stated concentrations": "メスシリンダーの体積（±0.5 cm<sup>3</sup>）と、表示されている濃度",

    // Evaluation: errors and improvements > table > td
    "Random and systematic. <i>n</i> and <i>m</i> are not exactly as assumed, so |Δ<i>H</i>| can come out too high or too low.": "偶然誤差と系統誤差。<i>n</i> と <i>m</i> が仮定どおりの値ではないので、|Δ<i>H</i>| は高くも低くもなりうる。",

    // Evaluation: errors and improvements > table > td
    "Use a pipette or burette; standardise the solutions": "ホールピペットかビュレットを使う。溶液を標定する",

    // Evaluation: errors and improvements > table > td
    "Glass thermometer read to ±0.5 °C, so Δ<i>T</i> has a large percentage uncertainty": "ガラス温度計は ±0.5 °C まで読むので、Δ<i>T</i> の百分率の不確かさが大きい",

    // Evaluation: errors and improvements > table > td
    "Random. Scatter in Δ<i>T</i> in either direction.": "偶然誤差。Δ<i>T</i> がどちら向きにもばらつく。",

    // Evaluation: errors and improvements > table > td
    "Digital probe (±0.1 °C) or a data logger; a bigger Δ<i>T</i> from more concentrated solutions": "デジタルプローブ（±0.1 °C）かデータロガーを使う。溶液を濃くして Δ<i>T</i> を大きくする",

    // Evaluation: errors and improvements > table > td
    "Combustion: most of the heat from the flame goes into the air, not the water": "燃焼：炎の熱の大部分が、水ではなく空気に行く",

    // Evaluation: errors and improvements > table > td
    "Systematic and large. Δ<i>T</i> far too small, so |Δ<sub>c</sub><i>H</i>| much too low (often a third to a half of the literature value).": "系統誤差で、大きい。Δ<i>T</i> がはるかに小さすぎるので、|Δ<sub>c</sub><i>H</i>| がずっと低くなる（文献値の 3 分の 1 から半分になることが多い）。",

    // Evaluation: errors and improvements > table > td
    "Draught shield; clamp the can close to the flame; lid on the can; stir; use a copper can": "風よけを使う。缶を炎の近くにクランプで固定する。缶にふたをする。かき混ぜる。銅製の缶を使う",

    // Evaluation: errors and improvements > table > td
    "Incomplete combustion (soot on the can)": "不完全燃焼（缶にすすがつく）",

    // Evaluation: errors and improvements > table > td
    "Systematic. Less energy released per mole, and soot insulates the can. |Δ<sub>c</sub><i>H</i>| too low.": "系統誤差。1 モルあたりに放出されるエネルギーが少なく、すすが缶を断熱する。|Δ<sub>c</sub><i>H</i>| が低すぎる。",

    // Evaluation: errors and improvements > table > td
    "Adjust the wick; ensure a good air supply; clean the can between runs": "芯を調節する。空気を十分に供給する。実験の合間に缶を掃除する",

    // Evaluation: errors and improvements > table > td
    "Fuel evaporates from the wick after the flame is out": "炎が消えた後に、芯から燃料が蒸発する",

    // Evaluation: errors and improvements > table > td
    "Systematic. Mass lost is more than mass burned, so <i>n</i> too big and |Δ<sub>c</sub><i>H</i>| too low.": "系統誤差。減った質量が燃えた質量より多いので、<i>n</i> が大きすぎ、|Δ<sub>c</sub><i>H</i>| が低すぎる。",

    // Evaluation: errors and improvements > table > td
    "Cap the burner at once and weigh immediately": "すぐにバーナーにキャップをして、すぐに質量を量る",

    // Evaluation: errors and improvements > table > td
    "Water formed leaves as vapour, so the energy released as it condenses is not collected": "生成した水が蒸気のまま出ていくので、凝縮するときに放出されるエネルギーが集められない",

    // Evaluation: errors and improvements > table > td
    "Systematic. The literature value is for liquid water, so |Δ<sub>c</sub><i>H</i>| too low.": "系統誤差。文献値は液体の水についての値なので、|Δ<sub>c</sub><i>H</i>| が低すぎる。",

    // Evaluation: errors and improvements > table > td
    "Cannot be fixed with a burner; state it as a limitation": "バーナーでは改善できない。限界として述べる",

    // Evaluation: errors and improvements > table > td
    "Heat absorbed by the metal can, not included in <i>mc</i>Δ<i>T</i> of the water": "金属缶が熱を吸収するが、水の <i>mc</i>Δ<i>T</i> には含まれていない",

    // Evaluation: errors and improvements > table > td
    "Systematic. |Δ<sub>c</sub><i>H</i>| too low, but small by comparison with the heat lost to the air.": "系統誤差。|Δ<sub>c</sub><i>H</i>| が低すぎるが、空気への熱の損失にくらべると小さい。",

    // Evaluation: errors and improvements > table > td
    "Use a thin can; or find the can’s heat capacity separately (beyond the course)": "薄い缶を使う。または、缶の熱容量を別に求める（コースの範囲外）",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” earns no marks, and “heat loss” on its own earns little. Say what is lost and where it goes, which way it moves the result, and give an improvement that tackles that cause. Remember too that repeating the experiment does not reduce heat loss.": "「人為的ミス」では点がもらえず、「熱の損失」だけでもほとんど点になりません。何がどこへ失われるのか、それが結果をどちら向きに動かすのかを述べ、その原因に対処する改善案を示します。また、実験をくり返しても熱の損失は減らないことも覚えておきましょう。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "演習問題",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check.": "これらの問題は Paper 1B の形式で、いま行った実験をもとにしています。まず紙の上で解いてから、答えを確かめましょう。",

    // Exam practice > data-title attribute
    "Lab 11 exam practice": "実験 11 の演習問題",

    // Exam practice > not needed for IB > p
    "The heat capacity of the calorimeter itself (a calorimeter constant), bomb calorimetry and the difference between Δ<i>H</i> and Δ<i>U</i> are not in the course. In this lab <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water or solution only. The two experiments here are typical school practicals, not a required list. Calculations of enthalpy changes from enthalpies of formation or combustion tables are Additional HL, in Reactivity 1.2.": "熱量計そのものの熱容量（熱量計定数）、ボンベ熱量計、Δ<i>H</i> と Δ<i>U</i> の違いは、コースの範囲外です。この実験では、<i>Q</i> = <i>mc</i>Δ<i>T</i> は水または溶液だけに使います。ここで扱う 2 つの実験は代表的な学校の実験であり、必須の一覧ではありません。生成エンタルピーや燃焼エンタルピーの表からエンタルピー変化を計算する問題は HL 追加内容で、Reactivity 1.2 で扱います。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Polystyrene cup with a lid": "ふたつきのポリスチレンカップ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Polystyrene cup, no lid": "ふたなしのポリスチレンカップ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Glass beaker, no lid": "ふたなしのガラスのビーカー",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Ethanol, C₂H₅OH": "エタノール、C₂H₅OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ethanol": "エタノール",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Propan-1-ol, C₃H₇OH": "Propan-1-ol、C₃H₇OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "propan-1-ol": "propan-1-ol",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Butan-1-ol, C₄H₉OH": "Butan-1-ol、C₄H₉OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "butan-1-ol": "butan-1-ol",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Experiment": "実験",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Neutralization: HCl(aq) + NaOH(aq)": "中和：HCl(aq) + NaOH(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Combustion: alcohol in a spirit burner": "燃焼：アルコールランプのアルコール",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Container": "容器",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Amounts": "量",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Timing": "時間",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Thermometer": "温度計",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Digital probe (±0.1 °C)": "デジタルプローブ（±0.1 °C）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Glass, 1 °C divisions (±0.5 °C)": "ガラス、1 °C 目盛り（±0.5 °C）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Log a reading every": "読みを記録する間隔",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "15 s": "15 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "30 s": "30 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "60 s": "60 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Clock speed": "時計の速さ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "10 × real time": "実際の 10 倍の速さ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "30 × real time": "実際の 30 倍の速さ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "60 × real time": "実際の 60 倍の速さ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Start": "スタート",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run to the end": "最後まで実行",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "New run": "新しい実行",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "50.0 cm³ + 50.0 cm³, both 1.00 mol dm⁻³": "50.0 cm³ + 50.0 cm³、どちらも 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "25.0 cm³ + 25.0 cm³, both 1.00 mol dm⁻³": "25.0 cm³ + 25.0 cm³、どちらも 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Add the NaOH at 150 s": "150 s で NaOH を加える",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "With a draught shield": "風よけあり",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "No draught shield": "風よけなし",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burn for 120 s": "120 s 燃やす",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burn for 180 s": "180 s 燃やす",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Time": "時間",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Stage": "段階",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Readings": "読み",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Apparatus. Neutralization: an insulated cup of solution with a thermometer and a stirrer. Combustion: a spirit burner under a metal can of water with a thermometer and a stirrer. The drawing shows the thermometer level and whether the flame is lit.": "装置。中和：断熱したカップに入れた溶液、温度計、かき混ぜ棒。燃焼：金属缶に入れた水の下にあるアルコールランプ、温度計、かき混ぜ棒。図は、温度計の液面の高さと、炎がついているかどうかを示しています。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run finished": "実行終了",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Pause": "一時停止",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Continue": "再開",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "NaOH added; stirring starts": "NaOH を加えた。かき混ぜを始める",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "mixture, stirring": "混合溶液、かき混ぜ中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "acid in the cup, stirring": "カップの中の酸、かき混ぜ中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out, stirring": "消火、かき混ぜ中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame lit; soot on the can": "炎がついている。缶にすすがつく",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame lit, stirring": "炎がついている、かき混ぜ中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "water in the can, stirring": "缶の中の水、かき混ぜ中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "burner lit": "バーナーに点火",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out; burner capped": "消火。バーナーにキャップをした",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} °C": "{T} °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Measurements for this run": "この実行での測定値",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Hydrochloric acid, HCl(aq)": "塩酸、HCl(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{V} cm³ (±0.5 cm³), 1.00 mol dm⁻³": "{V} cm³（±0.5 cm³）、1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Sodium hydroxide, NaOH(aq)": "水酸化ナトリウム、NaOH(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Assume for the solution": "溶液について仮定すること",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "density 1.00 g cm⁻³, c = 4.18 J g⁻¹ K⁻¹": "密度 1.00 g cm⁻³、c = 4.18 J g⁻¹ K⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Mass of water in the can": "缶の中の水の質量",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{m} g (±0.1 g)": "{m} g（±0.1 g）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fuel": "燃料",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{name}, M = {M} g mol⁻¹": "{name}、M = {M} g mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burner and fuel before": "燃焼前のバーナーと燃料",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{m} g (±0.01 g)": "{m} g（±0.01 g）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burner and fuel after": "燃焼後のバーナーと燃料",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "not weighed yet": "まだ量っていない",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Draught shield": "風よけ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "yes": "あり",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "no": "なし",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Raw data: {what}": "生データ：{what}",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "neutralization": "中和",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "combustion": "燃焼",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±0.1 °C": "±0.1 °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "What you see": "観察できること",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "No readings yet.": "まだ読みがありません。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Graph of temperature against time for the readings in the table": "表の読みについての、温度と時間のグラフ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "readings": "読み",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "draught shield": "風よけあり",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "no draught shield": "風よけなし",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "stopwatch": "ストップウォッチ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "thermometer": "温度計",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "state": "状態",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Starting temperature": "初めの温度",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Extrapolated temperature": "外挿した温度",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ΔT, extrapolated": "ΔT（外挿）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ΔH, extrapolated": "ΔH（外挿）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fit the line from": "直線を当てはめる範囲の始まり",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fit the line to": "直線を当てはめる範囲の終わり",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Choose a sensible part of the curve": "曲線のうち、適切な部分を選びましょう",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Empty graph: no finished run yet": "空のグラフ：終了した実行がまだありません",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The run is not finished. Press “Run to the end” in the experiment above, then come back here.": "実行が終わっていません。上の実験で「最後まで実行」を押してから、ここに戻ってきてください。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run the experiment above first. Press “Run to the end”, then come back here.": "先に、上の実験を実行してください。「最後まで実行」を押してから、ここに戻ってきてください。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Choose at least two readings after the event for the line of best fit.": "最もよく合う直線のために、その出来事より後の読みを 2 つ以上選んでください。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "mixing": "混ぜた時刻",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out": "消火の時刻",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} K": "{T} K",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{H} kJ mol⁻¹": "{H} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Graph of temperature against time. The line of best fit through the chosen cooling readings is extended back to the time of {ev}.": "温度と時間のグラフです。選んだ冷却部分の読みを通る最もよく合う直線を、{ev}まで延ばしています。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "line of best fit, extrapolated": "最もよく合う直線（外挿）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} °C at {s} s": "{s} s での {T} °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Worked out from the line you drew (check your own working first)": "引いた直線からの計算結果（まず自分の計算を確かめましょう）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "From the highest reading": "最高の読みから",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "From the extrapolated line": "外挿した直線から",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Temperature after": "後の温度",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{n} mol ({what})": "{n} mol（{what}）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "limiting reactant, from c × V": "制限反応物、c × V から",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "fuel burned, from the loss in mass ÷ M": "燃やした燃料、質量の減少 ÷ M から",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "kJ mol⁻¹": "kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Literature (textbook) value": "文献値（教科書の値）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Percentage error": "百分率誤差",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Percentage uncertainty in ΔH": "ΔH の百分率の不確かさ",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Slope of the line: {s} K per minute. Percentage uncertainties added: ΔT {a} %, mass {b} %, amount {c} %.": "直線の傾き：1 min あたり {s} K。足し合わせた百分率の不確かさ：ΔT {a} %、質量 {b} %、物質量 {c} %。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The percentage error is no bigger than the percentage uncertainty: the result agrees with the textbook value within its uncertainty.": "百分率誤差は百分率の不確かさ以下です。結果は、不確かさの範囲内で教科書の値と一致しています。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The percentage error is bigger than the percentage uncertainty: look for a systematic error such as heat loss or heat absorbed by the container.": "百分率誤差が百分率の不確かさより大きくなっています。熱の損失や容器に吸収された熱のような、系統誤差を探しましょう。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Only about {p} % of the literature energy per mole shows up in the water. The rest went to the air and the apparatus, or the fuel did not burn completely. That is a systematic error, far bigger than the percentage uncertainty.": "文献値の 1 モルあたりのエネルギーのうち、水に現れたのは約 {p} % だけです。残りは空気や装置に逃げたか、燃料が完全には燃えなかったためです。これは系統誤差で、百分率の不確かさよりずっと大きくなっています。",

  }
});
