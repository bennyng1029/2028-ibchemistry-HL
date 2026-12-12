/* lab-hess-law — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-hess-law', {
  strings: {

    // page title (browser tab)
    "Lab 12 Verifying Hess’s law by experiment | IB Chem Lab": "実験 12 実験でヘスの法則を確かめる | IB Chem Lab",

    // Verifying Hess’s law by experiment > page header > p
    "Lab 12 · Reactivity 1.2": "実験 12 · Reactivity 1.2",

    // Verifying Hess’s law by experiment > page header > h1
    "Verifying Hess’s law by experiment": "実験でヘスの法則を確かめる",

    // Verifying Hess’s law by experiment > page header > span
    "How can two reactions you can measure be combined to give the enthalpy change of a reaction you cannot?": "測定できる 2 つの反応を組み合わせて、測定できない反応のエンタルピー変化を求めるには、どうすればよいでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 1.2.2 (Hess’s law), using the calorimetry from Reactivity 1.1. All of it is SL and HL core, apart from the one block marked Additional HL. Tick each item when you can do it without help.": "この実験では、Reactivity 1.1 の熱量測定を使って、Reactivity 1.2.2（ヘスの法則）の土台になる技能を練習します。「Additional HL」と書いた 1 つのブロックを除いて、すべて SL と HL の共通内容です。助けなしでできるようになったら、各項目にチェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "Plan a calorimetry experiment: name the independent, dependent and controlled variables, and give real safety precautions.": "熱量測定の実験を計画する：独立変数、従属変数、制御変数を挙げ、実際に役立つ安全上の注意を示す。",

    // What you need to be able to do > checklist > span
    "Show by calculation which reactant is limiting, and use the amount of that reactant to find ΔH per mole.": "どちらの反応物が制限反応物かを計算で示し、その反応物の物質量から 1 モルあたりの ΔH を求める。",

    // What you need to be able to do > checklist > span
    "Plot temperature against time, and extrapolate the cooling line back to the time of mixing to find the temperature change.": "温度を時間に対してプロットし、冷却の直線を混ぜた時刻まで外挿して、温度変化を求める。",

    // What you need to be able to do > checklist > span
    "Calculate q = mcΔT and then ΔH = −q ÷ n, with the correct sign, units and significant figures.": "q = mcΔT を計算し、続いて ΔH = −q ÷ n を、正しい符号、単位、有効数字で計算する。",

    // What you need to be able to do > checklist > span
    "Combine three equations in an energy cycle, reversing and adding the ΔH values, to find an enthalpy change that cannot be measured directly.": "3 つの反応式をエネルギーサイクルにまとめ、ΔH の値を逆向きにしたり足したりして、直接は測定できないエンタルピー変化を求める。",

    // What you need to be able to do > checklist > span
    "Propagate uncertainties: add percentage uncertainties for a quotient, add absolute uncertainties for a sum or difference.": "不確かさを伝える：商では百分率の不確かさを足し、和や差では絶対不確かさを足す。",

    // What you need to be able to do > checklist > span
    "Calculate a percentage error against a literature value and compare it with the percentage uncertainty.": "文献値と比べて百分率誤差を計算し、百分率の不確かさと比べる。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors (heat loss, heat absorbed by the cup, impure solids) and say which way each moves the result.": "偶然誤差と系統誤差（熱の損失、カップが吸収する熱、不純な固体）を見分け、それぞれが結果をどちらへずらすかを述べる。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背景にある化学",

    // The chemistry behind it > p
    "Burning magnesium in oxygen to make magnesium oxide releases a lot of energy, but you cannot measure it in a school calorimeter: the reaction is far too hot and fast, and some of the product is lost as smoke. <dfn data-def=\"The enthalpy change for a reaction is independent of the pathway between the initial and final states.\">Hess’s law</dfn> gets round this. Both magnesium and magnesium oxide react with hydrochloric acid, gently enough to measure the temperature rise. Each reaction ends in the same solution, magnesium chloride in water, so the two can be joined in a cycle.": "マグネシウムを酸素中で燃やして酸化マグネシウムをつくると大量のエネルギーが放出されますが、学校の熱量計では測れません。反応が高温で速すぎるうえに、生成物の一部が煙になって失われるからです。<dfn data-def=\"反応のエンタルピー変化は、始状態と終状態の間の経路によらない。\">ヘスの法則 <span class=\"en-term\">(Hess’s law)</span></dfn>を使えば、これを避けられます。マグネシウムも酸化マグネシウムも塩酸と反応し、その反応は温度上昇を測れるほど穏やかです。どちらの反応も、塩化マグネシウムの水溶液という同じ溶液で終わるので、2 つをサイクルにつなぐことができます。",

    // The chemistry behind it > data-def attribute
    "The enthalpy change for a reaction is independent of the pathway between the initial and final states.": "反応のエンタルピー変化は、始状態と終状態の間の経路によらない。",

    // The chemistry behind it > equation > dd
    "mass of the solution (volume × 1.00 g cm<sup>−3</sup>) <span class=\"unit\">g</span>": "溶液の質量（体積 × 1.00 g cm<sup>−3</sup>）<span class=\"unit\">g</span>",

    // The chemistry behind it > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g<sup>−1</sup> K<sup>−1</sup></span>": "水の比熱容量、4.18 <span class=\"unit\">J g<sup>−1</sup> K<sup>−1</sup></span>",

    // The chemistry behind it > equation > dd
    "temperature rise <span class=\"unit\">K</span> (the same number in °C)": "温度上昇 <span class=\"unit\">K</span>（°C で表した数値と同じ）",

    // The chemistry behind it > equation > dd
    "amount of the limiting reactant <span class=\"unit\">mol</span>": "制限反応物の物質量 <span class=\"unit\">mol</span>",

    // The chemistry behind it > p
    "Divide <i>q</i> in joules by 1000 to get kilojoules. The temperature rises, so the reaction releases energy to the solution: it is exothermic, and Δ<i>H</i> is negative.": "<i>q</i> をジュールで表した値を 1000 で割ると、キロジュールになります。温度が上がるので、反応は溶液にエネルギーを放出しています。つまり発熱反応で、Δ<i>H</i> は負です。",

    // The chemistry behind it > h3
    "The three equations": "3 つの反応式",

    // The chemistry behind it > li
    "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span><br>Δ<i>H</i><sub>1</sub>, measured in Experiment 1": "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span><br>Δ<i>H</i><sub>1</sub>、実験 1 で測定する",

    // The chemistry behind it > li
    "<span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span><br>Δ<i>H</i><sub>2</sub>, measured in Experiment 2": "<span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span><br>Δ<i>H</i><sub>2</sub>、実験 2 で測定する",

    // The chemistry behind it > li
    "<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span><br>Δ<i>H</i> = −286 kJ mol<sup>−1</sup>, a textbook value, not measured here": "<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span><br>Δ<i>H</i> = −286 kJ mol<sup>−1</sup>、教科書の値で、この実験では測定しない",

    // The chemistry behind it > p
    "Target: <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, Δ<i>H</i> = ?, which is equation (1) − (2) + (3).": "目標：<span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>、Δ<i>H</i> = ?。これは反応式 (1) − (2) + (3) にあたります。",

    // The chemistry behind it > p
    "To build the target, keep (1) because Mg is a reactant. Reverse (2), because MgO is a product in the target but a reactant in (2), so its Δ<i>H</i> changes sign. Keep (3) to put ½O<sub>2</sub> on the left. Add them, and <span class=\"chem\">MgCl2(aq)</span>, <span class=\"chem\">H2(g)</span>, <span class=\"chem\">H2O(l)</span> and <span class=\"chem\">2HCl(aq)</span> all cancel:": "目標の式をつくるには、Mg が反応物なので (1) はそのまま使います。(2) は逆向きにします。MgO は目標の式では生成物ですが、(2) では反応物だからで、その Δ<i>H</i> は符号が変わります。(3) は、½O<sub>2</sub> を左辺に置くためそのまま使います。これらを足すと、<span class=\"chem\">MgCl2(aq)</span>、<span class=\"chem\">H2(g)</span>、<span class=\"chem\">H2O(l)</span>、<span class=\"chem\">2HCl(aq)</span> はすべて消えます。",

    // The chemistry behind it > aria-label attribute
    "Energy cycle. Top left: magnesium, half an oxygen and hydrochloric acid. Top right: magnesium oxide and hydrochloric acid. The arrow along the top is the unknown enthalpy change of formation of magnesium oxide. Below left: magnesium chloride solution, hydrogen and half an oxygen, reached by delta H 1. Bottom: magnesium chloride solution and water, reached from the left box by minus 286 and from the top right box by delta H 2.": "エネルギーサイクルの図。左上：マグネシウム、半分の酸素、塩酸。右上：酸化マグネシウムと塩酸。上の矢印は、酸化マグネシウムの生成エンタルピー変化で、未知の値です。左下：塩化マグネシウム水溶液、水素、半分の酸素で、Δ H 1 で到達します。下：塩化マグネシウム水溶液と水で、左の箱からは −286、右上の箱からは Δ H 2 で到達します。",

    // The chemistry behind it > figcaption
    "The cycle. Route one, the direct route: Mg and O<sub>2</sub> make MgO (the unknown Δ<i>H</i>), then MgO reacts with acid (Δ<i>H</i><sub>2</sub>). Route two: Mg reacts with acid (Δ<i>H</i><sub>1</sub>), then the hydrogen burns to water (−286). Both routes start and end at the same place, so Δ<i>H</i> + Δ<i>H</i><sub>2</sub> = Δ<i>H</i><sub>1</sub> + (−286). The distances here are not to scale; the widget in the processing section draws them to scale.": "サイクルの図です。経路 1（直接の経路）：Mg と O<sub>2</sub> から MgO ができ（未知の Δ<i>H</i>）、次に MgO が酸と反応します（Δ<i>H</i><sub>2</sub>）。経路 2：Mg が酸と反応し（Δ<i>H</i><sub>1</sub>）、次に水素が燃えて水になります（−286）。どちらの経路も同じところから出発して同じところに着くので、Δ<i>H</i> + Δ<i>H</i><sub>2</sub> = Δ<i>H</i><sub>1</sub> + (−286) です。ここでの距離は縮尺どおりではありません。処理の節のウィジェットは縮尺どおりに描きます。",

    // The chemistry behind it > p
    "For the full story see <a href=\"../topics/r1-2.html#hess\">Hess’s law</a> in Reactivity 1.2, and <a href=\"../topics/r1-1.html\">measuring energy changes</a> in Reactivity 1.1.": "詳しくは、Reactivity 1.2 の<a href=\"../topics/r1-2.html#hess\">ヘスの法則</a>と、Reactivity 1.1 の<a href=\"../topics/r1-1.html\">エネルギー変化の測定</a>を見てください。",

    // The chemistry behind it > key idea > Additional HL > p
    "The target equation, <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, makes one mole of the compound from its elements in their standard states. Its Δ<i>H</i> is therefore the standard enthalpy of formation of magnesium oxide, and equation (3) is the enthalpy of formation of liquid water. At HL you use data like these in Reactivity 1.2.3 and 1.2.4. In this lab the textbook values are about −602 kJ mol<sup>−1</sup> for MgO and −286 kJ mol<sup>−1</sup> for H<sub>2</sub>O(l). At SL you only need to treat (3) as a given equation.": "目標の反応式 <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> は、標準状態の元素から化合物 1 モルをつくる反応です。したがって、その Δ<i>H</i> は酸化マグネシウムの標準生成エンタルピーで、反応式 (3) は液体の水の生成エンタルピーです。HL では、Reactivity 1.2.3 と 1.2.4 でこのようなデータを使います。この実験での教科書の値は、MgO が約 −602 kJ mol<sup>−1</sup>、H<sub>2</sub>O(l) が −286 kJ mol<sup>−1</sup> です。SL では、(3) を与えられた反応式として扱えば十分です。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、変数、安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to find the enthalpy change for <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> by measuring the enthalpy changes of magnesium and of magnesium oxide with hydrochloric acid, and combining them with the textbook enthalpy of formation of water, and to compare it with the textbook value of about −602 kJ mol<sup>−1</sup>.": "<strong>目的：</strong>マグネシウムおよび酸化マグネシウムと塩酸との反応のエンタルピー変化を測定し、それらを水の生成エンタルピーの教科書の値と組み合わせて、<span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> のエンタルピー変化を求め、教科書の値（約 −602 kJ mol<sup>−1</sup>）と比べること。",

    // Aim, variables and safety > table > caption
    "Variables (for each of the two experiments)": "変数（2 つの実験のそれぞれについて）",

    // Aim, variables and safety > table > th
    "Type": "種類",

    // Aim, variables and safety > table > th
    "Variable": "変数",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "測り方、または同じに保つ方法",

    // Aim, variables and safety > table > th
    "Independent": "独立変数",

    // Aim, variables and safety > table > td
    "time (and which solid is added)": "時間（と、加える固体）",

    // Aim, variables and safety > table > td
    "stopwatch, reading every 30 s; Experiment 1 uses Mg, Experiment 2 uses MgO": "ストップウォッチで 30 s ごとに読む。実験 1 は Mg、実験 2 は MgO を使う",

    // Aim, variables and safety > table > th
    "Dependent": "従属変数",

    // Aim, variables and safety > table > td
    "temperature of the solution": "溶液の温度",

    // Aim, variables and safety > table > td
    "digital probe or thermometer with the bulb in the solution, not touching the cup": "デジタルプローブか温度計の球部を、カップに触れないように溶液に入れる",

    // Aim, variables and safety > table > th
    "Controlled": "制御変数",

    // Aim, variables and safety > table > td
    "volume and concentration of acid": "酸の体積と濃度",

    // Aim, variables and safety > table > td
    "the same measuring cylinder; acid from the same stock bottle": "同じメスシリンダーを使う。酸は同じ保存びんから取る",

    // Aim, variables and safety > table > td
    "starting temperature": "初めの温度",

    // Aim, variables and safety > table > td
    "acid at room temperature; the same time (150 s) before adding the solid": "酸は室温にする。固体を加える前の時間（150 s）を同じにする",

    // Aim, variables and safety > table > td
    "the vessel": "容器",

    // Aim, variables and safety > table > td
    "the same polystyrene cup and lid, stirring in the same way": "同じポリスチレンカップとふたを使い、同じようにかき混ぜる",

    // Aim, variables and safety > table > td
    "form of the solid": "固体の状態",

    // Aim, variables and safety > table > td
    "Mg ribbon cleaned and cut in short pieces; MgO as a fresh fine powder": "Mg リボンは磨いて短く切る。MgO は新しい細かい粉末を使う",

    // Aim, variables and safety > p
    "The mass of solid is not a variable to keep fixed between the two experiments, because the two solids have different molar masses. What matters is that each is <em>weighed</em> accurately and that the acid is in excess.": "固体の質量は、2 つの実験で同じに保つ変数ではありません。2 つの固体はモル質量が違うからです。大切なのは、それぞれを正確に<em>はかり取る</em>ことと、酸が過剰にあることです。",

    // Aim, variables and safety > h3
    "Equipment": "器具",

    // Aim, variables and safety > li
    "Polystyrene cup in a 250 cm<sup>3</sup> beaker (for support), with a lid with a hole for the thermometer": "250 cm<sup>3</sup> のビーカーに支えられたポリスチレンカップと、温度計を通す穴のあるふた",

    // Aim, variables and safety > li
    "Digital temperature probe (±0.1 °C) or a thermometer with 1 °C divisions (±0.5 °C), stopwatch": "デジタル温度プローブ（±0.1 °C）、または 1 °C 刻みの温度計（±0.5 °C）、ストップウォッチ",

    // Aim, variables and safety > li
    "50 cm<sup>3</sup> measuring cylinder, balance (±0.01 g), weighing boat": "50 cm<sup>3</sup> のメスシリンダー、電子てんびん（±0.01 g）、薬包紙",

    // Aim, variables and safety > li
    "1.00 mol dm<sup>−3</sup> hydrochloric acid, magnesium ribbon (and fine sandpaper), magnesium oxide powder": "1.00 mol dm<sup>−3</sup> の塩酸、マグネシウムリボン（と細かい紙やすり）、酸化マグネシウム粉末",

    // Aim, variables and safety > p
    "Wear eye protection throughout. Dilute hydrochloric acid at these concentrations is a low hazard but can irritate the eyes and skin: rinse any splash with plenty of water. The reaction of magnesium with the acid makes hydrogen, which is flammable, so keep naked flames away and work in a ventilated room. Magnesium ribbon is a flammable solid: do not hold it near a flame. Magnesium oxide powder is an irritant if the dust gets in the eyes or is breathed in, so pour it gently and do not blow it. The solution warms by up to about 30 °C with the amounts in the method (more with larger masses or stronger acid) and can splash while it fizzes, so keep the lid on and do not lean over the cup.": "実験中は保護眼鏡をかけます。この濃度の希塩酸は危険性が低いものの、目や皮膚を刺激することがあります。はねたら、たっぷりの水で洗い流します。マグネシウムと酸の反応では水素が発生します。水素は可燃性なので、裸火を遠ざけ、換気のよい部屋で行います。マグネシウムリボンは可燃性の固体なので、炎の近くで持たないでください。酸化マグネシウムの粉末は、粉じんが目に入ったり吸い込んだりすると刺激になるので、静かに注ぎ、息を吹きかけないでください。方法に書いた量では、溶液の温度は最大で約 30 °C 上がり（量が多いか酸が濃いと、さらに上がります）、泡立つときにはねることがあります。そのため、ふたをしたままにして、カップの上にかがみ込まないでください。",

    // Method > data-toc attribute
    // Method > h2
    "Method": "方法",

    // Method > h3
    "For each experiment (do Experiment 1 and Experiment 2 the same way)": "各実験について（実験 1 と実験 2 を同じように行う）",

    // Method > li
    "Measure 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid in the measuring cylinder and pour it into the polystyrene cup, standing in a beaker. <em>Why:</em> polystyrene is a good insulator and the beaker stops the cup tipping over.": "1.00 mol dm<sup>−3</sup> の塩酸 50.0 cm<sup>3</sup> をメスシリンダーではかり、ビーカーに立てたポリスチレンカップに注ぎます。<em>理由：</em>ポリスチレンは断熱性が高く、ビーカーはカップが倒れるのを防ぎます。",

    // Method > li
    "Weigh the solid in a boat: about 0.20 g of cleaned magnesium ribbon (cut in short pieces) or about 0.60 g of magnesium oxide powder. Record the mass to ±0.01 g. <em>Why:</em> these amounts give a temperature rise of about 10–20 °C, so the uncertainty of the thermometer is small compared with it. The acid must be in excess (check this by calculation).": "固体を薬包紙の上ではかり取ります。磨いたマグネシウムリボン（短く切ったもの）なら約 0.20 g、酸化マグネシウム粉末なら約 0.60 g です。質量を ±0.01 g まで記録します。<em>理由：</em>この量なら温度上昇は約 10〜20 °C になり、温度計の不確かさがそれに比べて小さくなります。酸は過剰でなければなりません（計算で確かめます）。",

    // Method > li
    "Put on the lid, place the thermometer in the acid and stir gently. Record the temperature every 30 s for 2 minutes (0, 30, 60, 90, 120 s). <em>Why:</em> this gives the starting temperature, and shows whether it is steady.": "ふたをし、温度計を酸に入れて、静かにかき混ぜます。2 分間、30 s ごとに温度を記録します（0、30、60、90、120 s）。<em>理由：</em>初めの温度がわかり、それが安定しているかどうかも確かめられます。",

    // Method > li
    "At 150 s, tip the solid into the cup, replace the lid at once and stir gently. Do not record a reading at 150 s. <em>Why:</em> the temperature is changing too fast to read, and you will find the temperature change from the graph instead.": "150 s のときに、固体をカップに入れ、すぐにふたを戻して、静かにかき混ぜます。150 s の読みは記録しません。<em>理由：</em>温度の変化が速すぎて読めないので、温度変化はかわりにグラフから求めます。",

    // Method > li
    "Keep stirring and record the temperature every 30 s until 600 s. Note what you see: bubbles, any solid left at the end. <em>Why:</em> leftover solid shows which reactant ran out.": "かき混ぜながら、600 s まで 30 s ごとに温度を記録します。見えたこと（泡、最後に残った固体）を書き留めます。<em>理由：</em>固体が残っていれば、どちらの反応物がなくなったかがわかります。",

    // Method > li
    "Plot temperature (y-axis) against time (x-axis). Draw a straight line of best fit through the cooling readings after the peak and extend it back to 150 s. The difference between that temperature and the starting temperature is ΔT. <em>Why:</em> the solution was losing heat to the room while it warmed up, and the extended line estimates the temperature it would have reached if the reaction had been instant and there had been no heat loss.": "温度（y 軸）を時間（x 軸）に対してプロットします。ピークのあとの冷却の読みに最もよく合う直線を引き、それを 150 s まで延ばします。その温度と初めの温度の差が ΔT です。<em>理由：</em>溶液は温まっている間にも室内へ熱を失っています。延ばした直線は、反応が一瞬で終わり、熱の損失がなかったとしたら到達したはずの温度を見積もります。",

    // Method > li
    "Calculate <i>q</i> = <i>mc</i>Δ<i>T</i>, the amount of the limiting reactant, and Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>.": "<i>q</i> = <i>mc</i>Δ<i>T</i>、制限反応物の物質量、そして Δ<i>H</i> = −<i>q</i> ÷ <i>n</i> を計算します。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "実験を行う",

    // Run the experiment > p
    "Choose the reaction, the amount of acid, the mass of solid, the vessel and the thermometer, then press Start. The stopwatch runs faster than real time. The solid is added at 150 s. Readings go into the table and the graph. Every new run gives slightly different results, just as in a real lab: the starting temperature, the heat loss, the purity of the solid and the thermometer readings all change.": "反応、酸の量、固体の質量、容器、温度計を選んで、「スタート」を押します。ストップウォッチは実際の時間より速く進みます。固体は 150 s に加わります。読みは表とグラフに入ります。実際の実験と同じように、実行するたびに結果が少しずつ変わります。初めの温度、熱の損失、固体の純度、温度計の読みがそれぞれ変わるからです。",

    // Run the experiment > widget > data-title attribute
    "Calorimetry rig": "熱量測定の装置",

    // Run the experiment > widget > figcaption
    "The drawing shows the cup, the thermometer, the bubbles of hydrogen (for Mg) and any solid that is left. After the run, “Process the data” fits a straight line through the cooling readings from the time you choose, extends it back to 150 s and works through the calculation, including the limiting reagent. Try your own calculation first, and then check it. “Keep this result” stores the answer for the energy cycle further down the page. The model is simplified: heat loss, heat taken up by the vessel, the real heat capacity of the solution and the purity of the solid are all built in, but you are not told their values.": "図は、カップ、温度計、水素の泡（Mg の場合）、残っている固体を表しています。実行のあと、「データを処理」は、選んだ時刻からの冷却の読みに直線を当てはめ、それを 150 s まで延ばして、制限試薬を含めて計算を進めます。まず自分で計算してから、確かめましょう。「この結果をエネルギーサイクル用に保存」は、答えをページの下のエネルギーサイクルのために保存します。このモデルは簡略化してあります。熱の損失、容器が吸収する熱、溶液の実際の熱容量、固体の純度はすべて組み込まれていますが、その値は知らされません。",

    // Run the experiment > h3
    "Runs to try": "試してみる実行",

    // Run the experiment > li
    "Experiment 1, defaults (0.20 g Mg, 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> acid, cup with lid). Process the data and note the temperature change and Δ<i>H</i><sub>1</sub>.": "実験 1、初期設定（0.20 g の Mg、1.00 mol dm<sup>−3</sup> の酸 50.0 cm<sup>3</sup>、ふた付きカップ）。データを処理して、温度変化と Δ<i>H</i><sub>1</sub> を書き留めます。",

    // Run the experiment > li
    "Repeat with 25.0 cm<sup>3</sup> of 0.50 mol dm<sup>−3</sup> acid and 0.20 g of Mg. Which reactant is limiting now? What do you see at the end of the run, and which amount must you use for <i>n</i>?": "0.50 mol dm<sup>−3</sup> の酸 25.0 cm<sup>3</sup> と Mg 0.20 g でくり返します。今度はどちらの反応物が制限反応物でしょうか。実行の終わりに何が見えますか。<i>n</i> にはどちらの量を使うべきでしょうか。",

    // Run the experiment > li
    "Change the vessel to a glass beaker. Compare the simple ΔT (highest reading minus start) with the extrapolated ΔT, and the Δ<i>H</i> you get.": "容器をガラスのビーカーに変えます。単純な ΔT（最高の読み − 初めの読み）と外挿した ΔT を比べ、得られる Δ<i>H</i> も比べます。",

    // Run the experiment > li
    "Experiment 2 with the defaults (0.60 g MgO). Process the data and keep both results.": "実験 2 を初期設定（0.60 g の MgO）で行います。データを処理して、両方の結果を保存します。",

    // Run the experiment > li
    "Switch to old MgO powder, or uncleaned Mg ribbon. Which way does each move your Δ<i>H</i>, and why?": "古い MgO 粉末、または磨いていない Mg リボンに切り替えます。それぞれ Δ<i>H</i> をどちらへずらし、それはなぜでしょうか。",

    // Run the experiment > li
    "Use the glass thermometer and compare the total percentage uncertainty with the digital probe.": "ガラス温度計を使い、全体の百分率の不確かさをデジタルプローブの場合と比べます。",

    // Run the experiment > key idea > p
    "Put the acid in excess. If the acid runs out, solid is left over at the end and only part of it has reacted. The enthalpy change is per mole of the reactant that is used up, so you must work from the amount of the limiting reactant, not from the mass you weighed.": "酸は過剰にします。酸が先になくなると、終わりに固体が残り、反応したのはその一部だけです。エンタルピー変化は、使い切られた反応物 1 モルあたりの値なので、はかり取った質量ではなく、制限反応物の物質量から計算しなければなりません。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "データの処理",

    // Processing the data > p
    "Here is a full set of data for Experiment 1. A student measured 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid with a measuring cylinder (±0.5 cm<sup>3</sup>), and weighed 0.20 g of cleaned magnesium ribbon on a balance (±0.01 g). A digital probe (±0.1 °C) recorded the temperature. The magnesium was added at 150 s.": "これは実験 1 の一組のデータです。ある生徒が、1.00 mol dm<sup>−3</sup> の塩酸 50.0 cm<sup>3</sup> をメスシリンダー（±0.5 cm<sup>3</sup>）ではかり取り、磨いたマグネシウムリボン 0.20 g を電子てんびん（±0.01 g）ではかりました。温度はデジタルプローブ（±0.1 °C）で記録しました。マグネシウムは 150 s に加えました。",

    // Processing the data > table > caption
    "Experiment 1: magnesium with hydrochloric acid (readings every 30 s, probe ±0.1 °C)": "実験 1：マグネシウムと塩酸（30 s ごとの読み、プローブ ±0.1 °C）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Time / s": "時間 / s",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Temperature / °C": "温度 / °C",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "What you see": "観察",

    // Processing the data > table > td
    // widget string (assets/js/widgets-lab-hess-law.js)
    "acid only": "酸だけ",

    // Processing the data > table > td
    "magnesium added; no reading": "マグネシウムを加える；読みなし",

    // Processing the data > table > td
    "vigorous bubbles": "激しく泡立つ",

    // Processing the data > table > td
    // widget string (assets/js/widgets-lab-hess-law.js)
    "bubbles slowing": "泡が弱まる",

    // Processing the data > table > td
    "no bubbles, no solid left": "泡なし、固体は残っていない",

    // Processing the data > worked example > h3
    "Δ<i>H</i><sub>1</sub> for magnesium and hydrochloric acid": "マグネシウムと塩酸の Δ<i>H</i><sub>1</sub>",

    // Processing the data > worked example > p
    "Use the table above to find the enthalpy change, in kJ mol<sup>−1</sup>, for <span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>. <i>A</i><sub>r</sub>(Mg) = 24.31. Take <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and a solution density of 1.00 g cm<sup>−3</sup>.": "上の表を使って、<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span> のエンタルピー変化を kJ mol<sup>−1</sup> で求めなさい。<i>A</i><sub>r</sub>(Mg) = 24.31 です。<i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>、溶液の密度は 1.00 g cm<sup>−3</sup> とします。",

    // Processing the data > worked example > data-title attribute
    "Check the limiting reagent": "制限試薬を確かめる",

    // Processing the data > worked example > p
    "The enthalpy change is per mole of the reactant that is used up. From the equation, 1 mol Mg needs 2 mol HCl.": "エンタルピー変化は、使い切られた反応物 1 モルあたりの値です。反応式から、1 mol の Mg には 2 mol の HCl が必要です。",

    // Processing the data > worked example > maths line
    "<i>n</i>(HCl) = 1.00 × 0.0500 = 0.0500 mol; needed = 2 × 0.008227 = 0.01645 mol": "<i>n</i>(HCl) = 1.00 × 0.0500 = 0.0500 mol；必要量 = 2 × 0.008227 = 0.01645 mol",

    // Processing the data > worked example > maths line
    "0.0500 &gt; 0.01645, so HCl is in excess and Mg is limiting. This agrees with “no solid left”.": "0.0500 &gt; 0.01645 なので、HCl は過剰で、Mg が制限反応物です。これは「固体が残っていない」ことと合っています。",

    // Processing the data > worked example > data-title attribute
    "Find the starting temperature": "初めの温度を求める",

    // Processing the data > worked example > p
    "Use the mean of the readings before the solid was added, not a single reading.": "1 つの読みではなく、固体を加える前の読みの平均を使います。",

    // Processing the data > worked example > data-title attribute
    "Extrapolate the cooling line": "冷却の直線を外挿する",

    // Processing the data > worked example > p
    "Plot all the readings. The solution warms for about 100 s, then cools slowly as it loses heat. Fit a straight line to the cooling readings from 300 s to 600 s and extend it back to 150 s, the time of mixing.": "すべての読みをプロットします。溶液は約 100 s のあいだ温まり、そのあとは熱を失ってゆっくり冷えます。300 s から 600 s までの冷却の読みに直線を当てはめ、それを混ぜた時刻の 150 s まで延ばします。",

    // Processing the data > worked example > maths line
    "line of best fit (11 points): <i>T</i> = 39.75 − 0.00467 <i>t</i>": "最もよく合う直線（11 点）：<i>T</i> = 39.75 − 0.00467 <i>t</i>",

    // Processing the data > worked example > maths line
    "at <i>t</i> = 150 s: <i>T</i> = 39.75 − 0.70 = 39.05 °C": "<i>t</i> = 150 s のとき：<i>T</i> = 39.75 − 0.70 = 39.05 °C",

    // Processing the data > worked example > data-title attribute
    "Find ΔT": "ΔT を求める",

    // Processing the data > worked example > p
    "Subtract the starting temperature from the extrapolated temperature. A change of 1 °C is a change of 1 K.": "外挿した温度から初めの温度を引きます。1 °C の変化は 1 K の変化です。",

    // Processing the data > worked example > maths line
    "(The highest reading, 38.4 °C, would give only 17.4 K: it ignores the heat lost before the peak.)": "（最高の読み 38.4 °C を使うと 17.4 K にしかなりません。ピークの前に失われた熱を無視しているからです。）",

    // Processing the data > worked example > data-title attribute
    "Calculate q and n": "q と n を計算する",

    // Processing the data > worked example > p
    "The mass of solution is 50.0 cm<sup>3</sup> × 1.00 g cm<sup>−3</sup> = 50.0 g. Use the limiting reactant for <i>n</i>.": "溶液の質量は 50.0 cm<sup>3</sup> × 1.00 g cm<sup>−3</sup> = 50.0 g です。<i>n</i> には制限反応物を使います。",

    // Processing the data > worked example > data-title attribute
    "Calculate ΔH and round": "ΔH を計算して丸める",

    // Processing the data > worked example > p
    "Energy is released, so the sign is negative. Give 3 significant figures, as in the data.": "エネルギーが放出されるので、符号は負です。データと同じく、有効数字 3 桁で答えます。",

    // Processing the data > worked example > p
    "Δ<i>H</i><sub>1</sub> = −457 kJ mol<sup>−1</sup>. Magnesium is limiting; ΔT = 18.0 K.": "Δ<i>H</i><sub>1</sub> = −457 kJ mol<sup>−1</sup>。マグネシウムが制限反応物で、ΔT = 18.0 K です。",

    // Processing the data > common mistake > p
    "Using the highest temperature minus the starting temperature gives a ΔT that is too small, because some heat has already been lost to the room. In the worked example that error is 0.6 K, which is 3 %. Extrapolating the cooling line back to the time of mixing corrects for it. Do not extrapolate from the first few readings after mixing, when the solution is still warming.": "最高温度から初めの温度を引いて ΔT を求めると、すでに室内へ熱が失われているので、ΔT が小さすぎる値になります。この例では、その誤差は 0.6 K で、3 % にあたります。冷却の直線を混ぜた時刻まで外挿すると、これを補正できます。混ぜた直後で、まだ溶液が温まっている最初の数個の読みから外挿してはいけません。",

    // Processing the data > try it > p
    "In Experiment 2, 0.600 g of magnesium oxide (<i>M</i> = 40.30 g mol<sup>−1</sup>) is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid. The extrapolated temperature change is 10.6 °C. Calculate Δ<i>H</i><sub>2</sub> for <span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span>, in kJ mol<sup>−1</sup>. Take <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and 1.00 g cm<sup>−3</sup>.": "実験 2 では、酸化マグネシウム 0.600 g（<i>M</i> = 40.30 g mol<sup>−1</sup>）を、1.00 mol dm<sup>−3</sup> の塩酸 50.0 cm<sup>3</sup> に加えます。外挿した温度変化は 10.6 °C です。<span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span> の Δ<i>H</i><sub>2</sub> を kJ mol<sup>−1</sup> で計算しなさい。<i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>、1.00 g cm<sup>−3</sup> とします。",

    // Processing the data > try it > li
    "Check the limiting reagent first: <i>n</i>(MgO) = 0.600 ÷ 40.30, and the acid needed is twice that.": "まず制限試薬を確かめます。<i>n</i>(MgO) = 0.600 ÷ 40.30 で、必要な酸はその 2 倍です。",

    // Processing the data > try it > li
    "<i>q</i> = 50.0 × 4.18 × 10.6 in joules; then Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>(MgO), converted to kJ.": "<i>q</i> = 50.0 × 4.18 × 10.6 をジュールで求めます。次に Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>(MgO) を計算し、kJ に直します。",

    // Processing the data > try it > maths line
    "<i>n</i>(MgO) = 0.600 ÷ 40.30 = 0.01489 mol; HCl needed = 0.02978 mol &lt; 0.0500 mol, so MgO is limiting": "<i>n</i>(MgO) = 0.600 ÷ 40.30 = 0.01489 mol；必要な HCl = 0.02978 mol &lt; 0.0500 mol なので、MgO が制限反応物",

    // Processing the data > widget > data-title attribute
    "Energy cycle for MgO": "MgO のエネルギーサイクル",

    // Processing the data > widget > figcaption
    "The cycle is drawn to scale for the numbers you choose: the vertical distance between levels is proportional to the enthalpy change. Move the sliders, or load the results you kept from the rig. The result, its uncertainty and the percentage error against the textbook value update as you go. The value for water, −286 kJ mol<sup>−1</sup>, is a textbook value and is taken as exact here.": "サイクルは、選んだ数値に合わせて縮尺どおりに描かれます。準位の間の縦の距離は、エンタルピー変化に比例します。スライダーを動かすか、実験装置で保存した結果を読み込みます。結果、その不確かさ、教科書の値に対する百分率誤差は、そのつど更新されます。水の値 −286 kJ mol<sup>−1</sup> は教科書の値で、ここでは正確な値として扱います。",

    // Uncertainties and percentage error > data-toc attribute
    "Uncertainties": "不確かさ",

    // Uncertainties and percentage error > h2
    "Uncertainties and percentage error": "不確かさと百分率誤差",

    // Uncertainties and percentage error > p
    "Every measurement in a ΔH calculation has an uncertainty. For Experiment 1 in the worked example:": "ΔH の計算に使う測定値には、どれも不確かさがあります。例として、上の例題の実験 1 を考えます。",

    // Uncertainties and percentage error > table > caption
    "Percentage uncertainties for Δ<i>H</i><sub>1</sub>": "Δ<i>H</i><sub>1</sub> の百分率の不確かさ",

    // Uncertainties and percentage error > table > th
    "Quantity": "量",

    // Uncertainties and percentage error > table > th
    "Value and uncertainty": "値と不確かさ",

    // Uncertainties and percentage error > table > th
    "Percentage uncertainty": "百分率の不確かさ",

    // Uncertainties and percentage error > table > th
    "Temperature change ΔT (a difference of two readings)": "温度変化 ΔT（2 つの読みの差）",

    // Uncertainties and percentage error > table > th
    "Volume of acid (mass of solution)": "酸の体積（溶液の質量）",

    // Uncertainties and percentage error > table > td
    "<span class=\"mono\">50.0 ± 0.5 cm³</span>": "<span class=\"mono\">50.0 ± 0.5 cm³</span>",

    // Uncertainties and percentage error > table > th
    "Mass of Mg (so the amount, <i>n</i>)": "Mg の質量（したがって物質量 <i>n</i>）",

    // Uncertainties and percentage error > table > th
    "Δ<i>H</i><sub>1</sub> = −<i>mc</i>Δ<i>T</i> ÷ <i>n</i> (product and quotient: add the percentages; <i>c</i> is taken as exact)": "Δ<i>H</i><sub>1</sub> = −<i>mc</i>Δ<i>T</i> ÷ <i>n</i>（積と商：百分率を足す。<i>c</i> は正確な値とする）",

    // Uncertainties and percentage error > table > td
    "<span class=\"mono\">−457 ± 32 kJ mol⁻¹</span>": "<span class=\"mono\">−457 ± 32 kJ mol⁻¹</span>",

    // Uncertainties and percentage error > p
    "The mass of magnesium dominates: 0.20 g on a balance reading to 0.01 g is a 5 % uncertainty. Using 0.40 g would halve it. A larger mass also gives a larger ΔT, which reduces its percentage uncertainty too. The limit is the acid: it must stay in excess, and the solution must not get too hot.": "マグネシウムの質量が最も大きく影響します。0.01 g まで読める電子てんびんで 0.20 g をはかると、不確かさは 5 % です。0.40 g を使えば半分になります。質量を大きくすると ΔT も大きくなるので、その百分率の不確かさも小さくなります。限界は酸で、酸は過剰のままでなければならず、溶液が熱くなりすぎてもいけません。",

    // Uncertainties and percentage error > worked example > h3
    "Combining the results: ΔH for Mg + ½O<sub>2</sub> → MgO": "結果を組み合わせる：Mg + ½O<sub>2</sub> → MgO の ΔH",

    // Uncertainties and percentage error > worked example > p
    "Use Δ<i>H</i><sub>1</sub> = −457 ± 32 kJ mol<sup>−1</sup> (worked example) and Δ<i>H</i><sub>2</sub> = −149 ± 7 kJ mol<sup>−1</sup> (Try it), with Δ<i>H</i> for <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> = −286 kJ mol<sup>−1</sup> (textbook value). Find Δ<i>H</i> for <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, its uncertainty, and the percentage error against the textbook value of −602 kJ mol<sup>−1</sup>.": "Δ<i>H</i><sub>1</sub> = −457 ± 32 kJ mol<sup>−1</sup>（例題）、Δ<i>H</i><sub>2</sub> = −149 ± 7 kJ mol<sup>−1</sup>（Try it）、<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> の Δ<i>H</i> = −286 kJ mol<sup>−1</sup>（教科書の値）を使います。<span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> の Δ<i>H</i>、その不確かさ、教科書の値 −602 kJ mol<sup>−1</sup> に対する百分率誤差を求めなさい。",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Combine the equations": "反応式を組み合わせる",

    // Uncertainties and percentage error > worked example > p
    "Keep (1); reverse (2), which changes the sign of its Δ<i>H</i>; keep (3). Then add.": "(1) はそのまま、(2) は逆向きにして Δ<i>H</i> の符号を変え、(3) はそのままにします。そのあとで足します。",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Add the absolute uncertainties": "絶対不確かさを足す",

    // Uncertainties and percentage error > worked example > p
    "This is a sum and a difference, so the absolute uncertainties add, even for the term that is subtracted. The value for water is a textbook value, which we treat as exact.": "これは和と差なので、引く項についても、絶対不確かさを足します。水の値は教科書の値で、正確な値として扱います。",

    // Uncertainties and percentage error > worked example > maths line
    "uncertainty = 32 + 7 = ±39 kJ mol<sup>−1</sup>": "不確かさ = 32 + 7 = ±39 kJ mol<sup>−1</sup>",

    // Uncertainties and percentage error > worked example > maths line
    "percentage uncertainty = 39 ÷ 594 × 100 = 6.6 %": "百分率の不確かさ = 39 ÷ 594 × 100 = 6.6 %",

    // Uncertainties and percentage error > worked example > data-title attribute
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Percentage error": "百分率誤差",

    // Uncertainties and percentage error > worked example > p
    "Compare with the textbook value: |experimental − textbook| ÷ |textbook| × 100.": "教科書の値と比べます：|実験値 − 教科書の値| ÷ |教科書の値| × 100。",

    // Uncertainties and percentage error > worked example > maths line
    "% error = |−594 − (−602)| ÷ 602 × 100 = 8 ÷ 602 × 100 = 1.3 %": "% 誤差 = |−594 − (−602)| ÷ 602 × 100 = 8 ÷ 602 × 100 = 1.3 %",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Compare the error with the uncertainty": "誤差を不確かさと比べる",

    // Uncertainties and percentage error > worked example > p
    "If the percentage error is smaller than the percentage uncertainty, random uncertainty can explain the difference.": "百分率誤差が百分率の不確かさより小さければ、偶然の不確かさで差を説明できます。",

    // Uncertainties and percentage error > worked example > maths line
    "1.3 % &lt; 6.6 %, so the result agrees with the textbook value within the uncertainty.": "1.3 % &lt; 6.6 % なので、結果は不確かさの範囲内で教科書の値と一致しています。",

    // Uncertainties and percentage error > worked example > maths line
    "Result: Δ<i>H</i> = <b>−590 ± 40 kJ mol<sup>−1</sup></b> (uncertainty to 1 s.f., value to the same place)": "結果：Δ<i>H</i> = <b>−590 ± 40 kJ mol<sup>−1</sup></b>（不確かさは有効数字 1 桁、値はそれと同じ位まで）",

    // Uncertainties and percentage error > worked example > p
    "Δ<i>H</i> = −594 kJ mol<sup>−1</sup> (reported as −590 ± 40); percentage error 1.3 %, smaller than the 6.6 % uncertainty.": "Δ<i>H</i> = −594 kJ mol<sup>−1</sup>（−590 ± 40 と報告する）。百分率誤差は 1.3 % で、6.6 % の不確かさより小さい。",

    // Uncertainties and percentage error > try it > p
    "Another student finds Δ<i>H</i><sub>1</sub> = −462 kJ mol<sup>−1</sup> and Δ<i>H</i><sub>2</sub> = −155 kJ mol<sup>−1</sup>. Use −286 kJ mol<sup>−1</sup> for the enthalpy change of H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O(l). Calculate Δ<i>H</i> for Mg + ½O<sub>2</sub> → MgO, then its percentage error against −602 kJ mol<sup>−1</sup>.": "別の生徒は、Δ<i>H</i><sub>1</sub> = −462 kJ mol<sup>−1</sup>、Δ<i>H</i><sub>2</sub> = −155 kJ mol<sup>−1</sup> を得ました。H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O(l) のエンタルピー変化には −286 kJ mol<sup>−1</sup> を使います。Mg + ½O<sub>2</sub> → MgO の Δ<i>H</i> を計算し、次に −602 kJ mol<sup>−1</sup> に対する百分率誤差を求めなさい。",

    // Uncertainties and percentage error > try it > li
    "Δ<i>H</i> = −462 + 155 − 286 = −593. Now use |−593 − (−602)| ÷ 602 × 100.": "Δ<i>H</i> = −462 + 155 − 286 = −593。次に |−593 − (−602)| ÷ 602 × 100 を使います。",

    // Uncertainties and percentage error > try it > maths line
    "% error = |−593 − (−602)| ÷ 602 × 100 = 9 ÷ 602 × 100 = 1.5 %": "% 誤差 = |−593 − (−602)| ÷ 602 × 100 = 9 ÷ 602 × 100 = 1.5 %",

    // Uncertainties and percentage error > try it > p
    "About 1.5 %. Note that a −593 that looks close hides two measurements, each with its own uncertainty: the two uncertainties add.": "約 1.5 % です。−593 という近い値に見えても、その裏には 2 つの測定があり、それぞれに不確かさがあることに注意しましょう。2 つの不確かさは足し合わされます。",

    // Uncertainties and percentage error > exam tip (shown in English + translation) > p
    "Give the absolute uncertainty to one significant figure and the value to the same decimal place. For a sum or difference add the <em>absolute</em> uncertainties; for a product or quotient add the <em>percentage</em> uncertainties. When asked whether the result is consistent with the literature value, compare the percentage error with the percentage uncertainty, and say which is larger.": "絶対不確かさは有効数字 1 桁で、値はそれと同じ小数位まで答えます。和や差では<em>絶対</em>不確かさを足し、積や商では<em>百分率</em>の不確かさを足します。結果が文献値と矛盾しないかを問われたら、百分率誤差と百分率の不確かさを比べて、どちらが大きいかを述べます。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差と改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評価：誤差と改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and taking a mean reduces them. <dfn data-def=\"Errors that shift every reading in the same direction, for example a thermometer that always reads 0.5 °C low. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so repeats do not help. In this lab several systematic errors push Δ<i>H</i><sub>1</sub> and Δ<i>H</i><sub>2</sub> towards zero (the size of each is too small), and one pushes them the other way. Because Δ<i>H</i><sub>2</sub> is subtracted, errors in the two experiments partly cancel in the final answer.": "<dfn data-def=\"読みを真の値の上下に予測できないようにばらつかせる誤差。くり返して平均をとると、影響が小さくなる。\">偶然誤差 <span class=\"en-term\">(Random errors)</span></dfn>は、読みを両方向にばらつかせるので、くり返して平均をとると小さくなります。<dfn data-def=\"すべての読みを同じ向きにずらす誤差。たとえば、いつも 0.5 °C 低く読む温度計。くり返しても小さくならない。\">系統誤差 <span class=\"en-term\">(Systematic errors)</span></dfn>は、すべての結果を同じ向きにずらすので、くり返しても役に立ちません。この実験では、いくつかの系統誤差が Δ<i>H</i><sub>1</sub> と Δ<i>H</i><sub>2</sub> を 0 に近づけ（それぞれの大きさが小さすぎる値になり）、1 つはそれと逆向きにずらします。Δ<i>H</i><sub>2</sub> は引くので、2 つの実験の誤差は、最終的な答えでは一部が打ち消し合います。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "読みを真の値の上下に予測できないようにばらつかせる誤差。くり返して平均をとると、影響が小さくなる。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction, for example a thermometer that always reads 0.5 °C low. Repeating does not reduce them.": "すべての読みを同じ向きにずらす誤差。たとえば、いつも 0.5 °C 低く読む温度計。くり返しても小さくならない。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差の原因",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "種類と結果への影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "現実的な改善",

    // Evaluation: errors and improvements > table > td
    "Heat lost to the room while the solution warms and afterwards": "溶液が温まっている間とそのあとに、室内へ失われる熱",

    // Evaluation: errors and improvements > table > td
    "Systematic. The highest temperature is too low, so ΔT and the size of Δ<i>H</i> are too small. Larger with no lid or a glass beaker.": "系統誤差。最高温度が低すぎるので、ΔT も Δ<i>H</i> の大きさも小さすぎる値になる。ふたがないときやガラスのビーカーでは、さらに大きくなる。",

    // Evaluation: errors and improvements > table > td
    "Use a polystyrene cup with a lid, stir, and extrapolate the cooling line back to 150 s (or use a data logger to get more points).": "ふた付きのポリスチレンカップを使い、かき混ぜて、冷却の直線を 150 s まで外挿する（またはデータロガーでより多くの点を得る）。",

    // Evaluation: errors and improvements > table > td
    "Heat absorbed by the cup and the thermometer, which the calculation ignores": "カップと温度計が吸収する熱（計算では無視している）",

    // Evaluation: errors and improvements > table > td
    "Systematic. Some energy warms the cup, so ΔT is too small and the size of Δ<i>H</i> is too small. Much worse for a glass beaker.": "系統誤差。エネルギーの一部がカップを温めるので、ΔT も Δ<i>H</i> の大きさも小さすぎる値になる。ガラスのビーカーでははるかに悪くなる。",

    // Evaluation: errors and improvements > table > td
    "Use a polystyrene cup (small heat capacity), or find the heat capacity of the calorimeter in a separate experiment and include it.": "ポリスチレンカップ（熱容量が小さい）を使うか、熱量計の熱容量を別の実験で求めて計算に含める。",

    // Evaluation: errors and improvements > table > td
    "The solution’s specific heat capacity is a little below 4.18 J g<sup>−1</sup> K<sup>−1</sup>, and its density is not exactly 1.00 g cm<sup>−3</sup>": "溶液の比熱容量は 4.18 J g<sup>−1</sup> K<sup>−1</sup> より少し小さく、密度もちょうど 1.00 g cm<sup>−3</sup> ではない",

    // Evaluation: errors and improvements > table > td
    "Systematic. The value of <i>mc</i> is not exactly right, so the calculated <i>q</i> is slightly off (here too large).": "系統誤差。<i>mc</i> の値が正確でないので、計算した <i>q</i> が少しずれる（ここでは大きすぎる）。",

    // Evaluation: errors and improvements > table > td
    "Use data for the actual solution, or accept this as a limit of the method and state it.": "実際の溶液のデータを使うか、方法の限界として受け入れて、そのことを明記する。",

    // Evaluation: errors and improvements > table > td
    "Magnesium ribbon with an oxide coat": "酸化皮膜のあるマグネシウムリボン",

    // Evaluation: errors and improvements > table > td
    "Systematic. Some of the weighed mass is MgO, not Mg, so <i>n</i>(Mg) is too large and less heat is released per gram: the size of Δ<i>H</i><sub>1</sub> is too small.": "系統誤差。はかり取った質量の一部は Mg ではなく MgO なので、<i>n</i>(Mg) が大きすぎる値になり、1 g あたりの放出熱が少なくなる。そのため Δ<i>H</i><sub>1</sub> の大きさが小さすぎる値になる。",

    // Evaluation: errors and improvements > table > td
    "Clean the ribbon with fine sandpaper just before weighing.": "はかる直前に、細かい紙やすりでリボンを磨く。",

    // Evaluation: errors and improvements > table > td
    "Magnesium oxide powder that has taken up water and carbon dioxide from the air": "空気中の水と二酸化炭素を吸収した酸化マグネシウム粉末",

    // Evaluation: errors and improvements > table > td
    "Systematic. Part of the sample is magnesium hydroxide or carbonate, so less heat per gram: the size of Δ<i>H</i><sub>2</sub> is too small.": "系統誤差。試料の一部が水酸化マグネシウムか炭酸マグネシウムになっていて、1 g あたりの放出熱が少なくなる。そのため Δ<i>H</i><sub>2</sub> の大きさが小さすぎる値になる。",

    // Evaluation: errors and improvements > table > td
    "Use a fresh sample from a sealed bottle, kept closed.": "密閉したびんの新しい試料を使い、ふたを閉めておく。",

    // Evaluation: errors and improvements > table > td
    "MgO does not all react in the time (lumps, slow dissolving)": "MgO が時間内にすべては反応しない（かたまりがある、溶けるのが遅い）",

    // Evaluation: errors and improvements > table > td
    "Systematic. The temperature rise is too small and still creeping up at the end.": "系統誤差。温度上昇が小さすぎ、終わりの時点でもまだゆっくり上がり続けている。",

    // Evaluation: errors and improvements > table > td
    "Use a fine powder, stir well, and wait until the temperature has clearly peaked.": "細かい粉末を使い、よくかき混ぜて、温度がはっきりピークに達するまで待つ。",

    // Evaluation: errors and improvements > table > td
    "Acid not in excess": "酸が過剰でない",

    // Evaluation: errors and improvements > table > td
    "Systematic if you use the mass of solid for <i>n</i>: too much <i>n</i>, so the size of Δ<i>H</i> is too small. Solid is left at the end.": "固体の質量から <i>n</i> を求めると系統誤差になる。<i>n</i> が大きすぎ、Δ<i>H</i> の大きさが小さすぎる値になる。終わりに固体が残る。",

    // Evaluation: errors and improvements > table > td
    "Calculate the amounts before starting; use the limiting reactant for <i>n</i>.": "始める前に物質量を計算しておき、<i>n</i> には制限反応物を使う。",

    // Evaluation: errors and improvements > table > td
    "Reading the cylinder, the thermometer and the balance; the balance reads only to ±0.01 g": "メスシリンダー、温度計、電子てんびんの読み取り。電子てんびんは ±0.01 g までしか読めない",

    // Evaluation: errors and improvements > table > td
    "Random. The largest percentage uncertainty is usually the mass of Mg (5 % for 0.20 g).": "偶然誤差。百分率の不確かさが最も大きいのは、たいてい Mg の質量（0.20 g で 5 %）。",

    // Evaluation: errors and improvements > table > td
    "Use a larger mass of solid, or a balance reading to 0.001 g; repeat and take a mean.": "固体の質量を大きくするか、0.001 g まで読める電子てんびんを使う。くり返して平均をとる。",

    // Evaluation: errors and improvements > table > td
    "Hydrogen gas leaving carries a little energy away; some spray escapes": "出ていく水素ガスがエネルギーを少し持ち去る。飛沫が少し逃げる",

    // Evaluation: errors and improvements > table > td
    "Small and systematic. The size of Δ<i>H</i><sub>1</sub> is slightly too small.": "小さな系統誤差。Δ<i>H</i><sub>1</sub> の大きさが少し小さすぎる値になる。",

    // Evaluation: errors and improvements > table > td
    "Keep the lid on and add the solid in small pieces.": "ふたをしたままにし、固体を少しずつ加える。",

    // Evaluation: errors and improvements > p
    "Notice that the final answer depends on <em>two</em> measurements, each with its own random and systematic errors. A result that is within about 1 to 2 % of −602 kJ mol<sup>−1</sup> can still have a total uncertainty of 5 % to 7 %, so an agreement can be partly luck, and a disagreement of a few percent is not a surprise. Δ<i>H</i><sub>1</sub> (about −460) matters more than Δ<i>H</i><sub>2</sub> (about −150) because its absolute uncertainty is larger.": "最終的な答えは<em>2 つ</em>の測定に依存していて、それぞれに偶然誤差と系統誤差があることに注意しましょう。結果が −602 kJ mol<sup>−1</sup> の約 1〜2 % 以内にあっても、全体の不確かさは 5 % から 7 % になることがあります。したがって、一致は一部が偶然のこともありますし、数 % のずれがあっても意外ではありません。絶対不確かさが大きいので、Δ<i>H</i><sub>1</sub>（約 −460）は Δ<i>H</i><sub>2</sub>（約 −150）より重要です。",

    // Evaluation: errors and improvements > common mistake > p
    "“Heat loss” on its own is not enough. Say which way it moves the result: the temperature rise is too small, so the size of Δ<i>H</i> is too small (the value is less negative). Then give an improvement that deals with that error, such as an insulating lid or extrapolating the cooling line.": "「熱の損失」とだけ書いても十分ではありません。それが結果をどちらへずらすかを書きましょう。温度上昇が小さすぎるので、Δ<i>H</i> の大きさが小さすぎる（値が負の方向に小さい）、と書きます。そのうえで、断熱性のあるふたや冷却の直線の外挿のように、その誤差に対処する改善を挙げます。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "試験対策",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiment you have just done. Work on paper first, then check.": "この問題は Paper 1B の形式で、いま行った実験をもとにしています。まず紙の上で解き、そのあとで確かめましょう。",

    // Exam practice > data-title attribute
    "Lab 12 exam practice": "実験 12 の試験対策",

    // Exam practice > not needed for IB > p
    "In this lab the energy is assumed to go into the solution only, and the heat absorbed by the cup is discussed as an error, not corrected for. Using enthalpies of formation and combustion in calculations, and Born–Haber cycles, are Additional HL topics (Reactivity 1.2.3 to 1.2.5). The values of about −286 and −602 kJ mol<sup>−1</sup> used here are textbook values for the enthalpies of formation of water and magnesium oxide; the enthalpy changes of the two acid reactions in the virtual rig are model values for this lab. None of them is for memorizing.": "この実験では、エネルギーは溶液にだけ移ると仮定し、カップが吸収する熱は補正せずに、誤差として扱います。生成エンタルピーや燃焼エンタルピーを計算に使うこと、およびボルン・ハーバーサイクルは、Additional HL の内容です（Reactivity 1.2.3〜1.2.5）。ここで使う約 −286 と −602 kJ mol<sup>−1</sup> は、水と酸化マグネシウムの生成エンタルピーの教科書の値です。仮想の装置での 2 つの酸との反応のエンタルピー変化は、この実験用のモデルの値です。どれも暗記する必要はありません。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Magnesium + hydrochloric acid": "マグネシウム + 塩酸",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "magnesium ribbon": "マグネシウムリボン",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Magnesium oxide + hydrochloric acid": "酸化マグネシウム + 塩酸",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "magnesium oxide powder": "酸化マグネシウム粉末",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Reaction": "反応",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Experiment 1: Mg + HCl": "実験 1：Mg + HCl",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Experiment 2: MgO + HCl": "実験 2：MgO + HCl",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Hydrochloric acid concentration": "塩酸の濃度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "0.50 mol dm⁻³": "0.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "1.00 mol dm⁻³": "1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "2.00 mol dm⁻³": "2.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Volume of acid (measuring cylinder, ±0.5 cm³)": "酸の体積（メスシリンダー、±0.5 cm³）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "25.0 cm³": "25.0 cm³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "50.0 cm³": "50.0 cm³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Mass of solid (balance, ±0.01 g)": "固体の質量（電子てんびん、±0.01 g）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Sample": "試料",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Vessel": "容器",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Polystyrene cup with a lid": "ふた付きポリスチレンカップ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Polystyrene cup, no lid": "ふたなしポリスチレンカップ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Glass beaker": "ガラスのビーカー",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Thermometer": "温度計",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Digital probe (±0.1 °C)": "デジタルプローブ（±0.1 °C）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Glass, 1 °C divisions (±0.5 °C)": "ガラス、1 °C 刻み（±0.5 °C）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Clock speed": "時計の速さ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "10 × real time": "実時間の 10 倍",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "30 × real time": "実時間の 30 倍",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "60 × real time": "実時間の 60 倍",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Cooling line starts at": "冷却の直線の開始時刻",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Start": "スタート",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Run to the end": "最後まで実行",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "New run": "新しい実行",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Process the data": "データを処理",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Keep this result for the energy cycle": "この結果をエネルギーサイクル用に保存",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Ribbon cleaned with sandpaper": "紙やすりで磨いたリボン",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Ribbon not cleaned": "磨いていないリボン",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Fresh, dry powder": "新しい乾いた粉末",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Old powder left open to the air": "空気にさらして放置した古い粉末",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Time": "時間",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Readings": "読み",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Apparatus: a cup of hydrochloric acid with a thermometer. The solid is added after 150 seconds. Bubbles show hydrogen gas being made; a pile at the bottom shows solid that has not yet reacted.": "装置：温度計を入れた塩酸のカップ。固体は 150 秒後に加わります。泡は水素ガスの発生を表し、底にたまった粉は、まだ反応していない固体を表します。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Run finished": "実行終了",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Pause": "一時停止",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Continue": "続ける",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "solid added": "固体を加えた",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "vigorous bubbles of gas": "激しく泡立つ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "bubbles stopped; magnesium left over": "泡が止まった；マグネシウムが残っている",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "no more bubbles; no solid left": "泡はもう出ない；固体は残っていない",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "white powder dissolving": "白い粉が溶けている",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "white solid left over": "白い固体が残っている",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "clear solution; no solid left": "透明な溶液；固体は残っていない",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "solid added; no reading": "固体を加えた；読みなし",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Finish the run and press “Process the data” first.": "先に実行を終えて、「データを処理」を押してください。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Kept: ΔH = {h} ± {u} kJ mol⁻¹ for {name}. Open the energy cycle below to use it.": "保存しました：{name} の ΔH = {h} ± {u} kJ mol⁻¹。下のエネルギーサイクルで使えます。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Finish the run (press Start or “Run to the end”), then process the data.": "実行を終えて（「スタート」か「最後まで実行」を押して）から、データを処理してください。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Not enough readings on the cooling line. Move “Cooling line starts at” earlier, so that at least three readings are used.": "冷却の直線に使える読みが足りません。少なくとも 3 つの読みが使われるように、「冷却の直線の開始時刻」を早くしてください。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Your calculation, checked: {name}": "計算の確認：{name}",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Mean temperature before the solid is added": "固体を加える前の平均温度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{T} °C": "{T} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Cooling line: temperature at 150 s (extrapolated)": "冷却の直線：150 s での温度（外挿）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Temperature change ΔT (extrapolated)": "温度変化 ΔT（外挿）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} ± {b} °C": "{a} ± {b} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "For comparison: highest reading minus starting mean": "比較：最高の読み − 初めの平均",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} °C (too small: heat was lost)": "{a} °C（小さすぎる：熱が失われた）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Amount of solid, n = m ÷ M": "固体の物質量、n = m ÷ M",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{n} mol": "{n} mol",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Amount of HCl, n = cV; needed = 2 × n(solid)": "HCl の物質量、n = cV；必要量 = 2 × n(固体)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} mol; {b} mol": "{a} mol; {b} mol",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Limiting reagent": "制限試薬",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "HCl: the acid runs out, so use n(HCl) ÷ 2 for the amount that reacted": "HCl：酸が先になくなるので、反応した量には n(HCl) ÷ 2 を使う",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "the solid (HCl is in excess)": "固体（HCl は過剰）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Energy transferred, q = mcΔT (m = volume × 1.00 g cm⁻³)": "移ったエネルギー、q = mcΔT（m = 体積 × 1.00 g cm⁻³）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{q} J": "{q} J",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Enthalpy change, ΔH = −q ÷ n": "エンタルピー変化、ΔH = −q ÷ n",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{h} kJ mol⁻¹": "{h} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Percentage uncertainty: ΔT, volume, amount of limiting reagent": "百分率の不確かさ：ΔT、体積、制限試薬の物質量",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} % + {b} % + {c} %": "{a} % + {b} % + {c} %",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Total uncertainty": "全体の不確かさ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{p} % = ± {u} kJ mol⁻¹": "{p} % = ± {u} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Using n(solid) instead would give {h} kJ mol⁻¹, which is far too small in size. Always check which reactant is limiting.": "代わりに n(固体) を使うと {h} kJ mol⁻¹ となり、大きさが小さすぎる値になります。必ず、どちらが制限反応物かを確かめましょう。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Hide the processing": "処理を隠す",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Raw data: {name}": "生データ：{name}",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±0.1 °C": "±0.1 °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "No readings yet. Press Start.": "まだ読みがありません。「スタート」を押してください。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "readings": "読み",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "cooling line, extended back": "冷却の直線（延長）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔT = {a} °C": "ΔT = {a} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Graph of temperature against time for the readings in the table": "表の読みについての、温度と時間のグラフ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{v} cm³ HCl(aq), {c} mol dm⁻³": "{v} cm³ HCl(aq)、{c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "stopwatch": "ストップウォッチ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "thermometer": "温度計",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "contents": "内容物",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH₁ for Mg + 2HCl, kJ mol⁻¹": "Mg + 2HCl の ΔH₁、kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty in ΔH₁": "ΔH₁ の不確かさ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH₂ for MgO + 2HCl, kJ mol⁻¹": "MgO + 2HCl の ΔH₂、kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty in ΔH₂": "ΔH₂ の不確かさ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Load the results I kept from the experiment": "実験で保存した結果を読み込む",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Loaded both of your results.": "2 つの結果を両方とも読み込みました。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Loaded your result for experiment {n} only. Keep a result for the other experiment in the rig above.": "実験 {n} の結果だけを読み込みました。上の装置で、もう一方の実験の結果も保存してください。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "You have not kept a result yet. In the rig above, finish a run, press “Process the data”, then “Keep this result for the energy cycle”.": "まだ結果を保存していません。上の装置で、実行を終えて「データを処理」を押し、「この結果をエネルギーサイクル用に保存」を押してください。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Reset to example values": "例の値に戻す",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH for Mg + ½O₂ → MgO": "Mg + ½O₂ → MgO の ΔH",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty": "不確かさ",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Textbook value": "教科書の値",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Compare": "比較",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Energy cycle drawn to scale. The top level is magnesium, oxygen and hydrochloric acid. Below it are the levels for magnesium chloride solution with hydrogen and oxygen, for magnesium oxide with hydrochloric acid, and for magnesium chloride solution with water at the bottom.": "縮尺どおりに描いたエネルギーサイクル。一番上の準位は、マグネシウム、酸素、塩酸です。その下に、塩化マグネシウム水溶液と水素と酸素の準位、酸化マグネシウムと塩酸の準位、一番下に塩化マグネシウム水溶液と水の準位があります。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "± {u} kJ mol⁻¹ ({p} %)": "± {u} kJ mol⁻¹ ({p} %)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{e} %": "{e} %",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "The percentage error is smaller than the percentage uncertainty, so the result agrees with the textbook value within the uncertainty.": "百分率誤差が百分率の不確かさより小さいので、結果は不確かさの範囲内で教科書の値と一致しています。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "The percentage error is larger than the percentage uncertainty, so a systematic error is likely (heat loss, an impure sample, the heat capacity assumed).": "百分率誤差が百分率の不確かさより大きいので、系統誤差がある可能性が高いです（熱の損失、不純な試料、仮定した熱容量）。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Two routes from the top level to the bottom level": "一番上の準位から一番下の準位までの 2 つの経路",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "kJ mol⁻¹, drawn to scale": "kJ mol⁻¹、縮尺どおり",

  }
});
