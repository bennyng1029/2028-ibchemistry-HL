/* lab-titration — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-titration', {
  strings: {

    // page title (browser tab)
    "Lab 15 Acid–base titration | IB Chem Lab": "実験 15 酸と塩基の滴定 | IB Chem Lab",

    // Acid–base titration > page header > p
    "Lab 15 · Reactivity 3.1": "実験 15 · Reactivity 3.1",

    // Acid–base titration > page header > h1
    "Acid–base titration": "酸と塩基の滴定",

    // Acid–base titration > page header > span
    "How can careful measurements of volume tell us the concentration of an acid or a base, and how sure can we be of the answer?": "体積を注意深くはかると、酸や塩基の濃度がどのようにしてわかるのでしょうか。また、その答えはどれくらい確かなのでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This lab practises the skills behind neutralization and titration in Reactivity 3.1 (and the amount-of-substance calculations of Reactivity 2.1). The checklist items marked HL are Additional HL, and are hidden in “SL core only” mode. Tick each item when you can do it without help.": "この実験では、Reactivity 3.1 の中和と滴定の基本技能（と Reactivity 2.1 の物質量の計算）を練習します。HL と書かれたチェック項目は HL 追加内容で、「SL のみ」モードでは表示されません。助けなしでできるようになったら、項目にチェックを付けましょう。",

    // What you need to be able to do > checklist > span
    "Describe how to use a pipette and a burette correctly, including rinsing, filling, removing air from the tip and reading the meniscus.": "ホールピペットとビュレットの正しい使い方を、洗い方、満たし方、先端の空気の抜き方、メニスカスの読み方も含めて記述する。",

    // What you need to be able to do > checklist > span
    "Name the independent, dependent and controlled variables of a titration, and give real safety precautions.": "滴定の独立変数、従属変数、制御変数を挙げ、実際の安全上の注意を述べる。",

    // What you need to be able to do > checklist > span
    "Record burette readings to ±0.05 cm³ in a table with headings and units, and work out each titre.": "ビュレットの読みを ±0.05 cm³ まで、見出しと単位をつけた表に記録し、それぞれの滴定値を求める。",

    // What you need to be able to do > checklist > span
    "Do a rough titration, then accurate ones until two or more titres are concordant (within 0.10 cm³), and average only those.": "予備滴定をしてから、2 つ以上の滴定値が一致する（0.10 cm³ 以内）まで本滴定をくり返し、一致したものだけを平均する。",

    // What you need to be able to do > checklist > span
    "Use the mole ratio from the equation to calculate the concentration of the unknown in mol dm⁻³.": "反応式のモル比を使って、未知の溶液の濃度を mol dm⁻³ で計算する。",

    // What you need to be able to do > checklist > span
    "Find the uncertainty of the titre and of the pipette, add the percentage uncertainties for the result, and compare the result with a percentage error.": "滴定値とホールピペットの不確かさを求め、結果の百分率の不確かさを足し合わせて、結果を百分率誤差とくらべる。",

    // What you need to be able to do > checklist > span
    "Say what an indicator does and describe the colour change of methyl orange and phenolphthalein.": "指示薬のはたらきを説明し、メチルオレンジとフェノールフタレインの色の変化を記述する。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in a titration and suggest improvements that fix them.": "滴定での偶然誤差と系統誤差を見分け、それを解消する改善策を提案する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Take pH readings during a titration, plot the pH curve and find the equivalence point from the steepest section.": "滴定の間に pH を測定して pH 曲線をかき、最も急な部分から当量点を求める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Tell the equivalence point from the end point, and choose an indicator whose colour-change range lies on the steep part of the curve.": "当量点と終点のちがいを説明し、変色域が曲線の急な部分にある指示薬を選ぶ。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背景にある化学",

    // The chemistry behind it > p
    "A <dfn data-def=\"A method of finding the concentration of a solution by measuring the volume of another solution of known concentration that reacts exactly with it.\">titration</dfn> measures how much of one solution is needed to react exactly with a measured volume of another. For an acid and a base the reaction is neutralization. A strong acid and a strong base, and the weak acid ethanoic acid with a strong base, react in a 1 : 1 ratio:": "<dfn data-def=\"濃度がわかっている別の溶液のうち、ちょうど反応する体積をはかって、溶液の濃度を求める方法です。\">滴定 <span class=\"en-term\">(titration)</span></dfn>では、体積をはかった一方の溶液とちょうど反応するのに、もう一方の溶液がどれだけ必要かをはかります。酸と塩基の場合、反応は中和です。強酸と強塩基の反応、および弱酸のエタン酸と強塩基の反応は、1 : 1 の比で進みます。",

    // The chemistry behind it > data-def attribute
    "A method of finding the concentration of a solution by measuring the volume of another solution of known concentration that reacts exactly with it.": "濃度がわかっている別の溶液のうち、ちょうど反応する体積をはかって、溶液の濃度を求める方法です。",

    // The chemistry behind it > p
    "The solution in the burette is the <dfn data-def=\"A solution whose concentration is known accurately.\">standard solution</dfn>. The solution in the flask is the one you want to find out about. The point at which exactly equal amounts have reacted (here, equal moles of H<sup>+</sup> and OH<sup>−</sup>) is the <dfn data-def=\"The point in a titration at which the amounts of the two reactants are exactly in the ratio of the balanced equation.\">equivalence point</dfn>. You cannot see it directly, so you add an indicator that changes colour near it. The point where the indicator changes colour is the <dfn data-def=\"The point in a titration at which the indicator changes colour. It is where you stop, and it should be as close as possible to the equivalence point.\">end point</dfn>.": "ビュレットに入れる溶液が<dfn data-def=\"濃度が正確にわかっている溶液です。\">標準溶液 <span class=\"en-term\">(standard solution)</span></dfn>です。フラスコに入れる溶液が、調べたい溶液です。ちょうど等しい物質量が反応した点（ここでは H<sup>+</sup> と OH<sup>−</sup> の物質量が等しくなる点）が<dfn data-def=\"2 つの反応物の物質量が、つり合った反応式の比にちょうどなる、滴定の中の点です。\">当量点 <span class=\"en-term\">(equivalence point)</span></dfn>です。当量点は直接は見えないので、その近くで色が変わる指示薬を加えます。指示薬の色が変わる点が<dfn data-def=\"滴定の中で、指示薬の色が変わる点です。ここで滴下をやめます。できるだけ当量点に近いことが望まれます。\">終点 <span class=\"en-term\">(end point)</span></dfn>です。",

    // The chemistry behind it > data-def attribute
    "A solution whose concentration is known accurately.": "濃度が正確にわかっている溶液です。",

    // The chemistry behind it > data-def attribute
    "The point in a titration at which the amounts of the two reactants are exactly in the ratio of the balanced equation.": "2 つの反応物の物質量が、つり合った反応式の比にちょうどなる、滴定の中の点です。",

    // The chemistry behind it > data-def attribute
    "The point in a titration at which the indicator changes colour. It is where you stop, and it should be as close as possible to the equivalence point.": "滴定の中で、指示薬の色が変わる点です。ここで滴下をやめます。できるだけ当量点に近いことが望まれます。",

    // The chemistry behind it > equation > dd
    "amount of solute <span class=\"unit\">mol</span>": "溶質の物質量 <span class=\"unit\">mol</span>",

    // The chemistry behind it > equation > dd
    "concentration <span class=\"unit\">mol dm⁻³</span>": "濃度 <span class=\"unit\">mol dm⁻³</span>",

    // The chemistry behind it > equation > dd
    "volume of solution in dm³ (cm³ ÷ 1000)": "溶液の体積（dm³ で表す。cm³ ÷ 1000）",

    // The chemistry behind it > p
    "For a 1 : 1 reaction, <i>c</i><sub>acid</sub> × <i>V</i><sub>acid</sub> = <i>c</i><sub>base</sub> × <i>V</i><sub>base</sub>, and the volumes can stay in cm³ because the 1000 cancels. For a ratio other than 1 : 1, always go through moles and the equation.": "1 : 1 の反応では <i>c</i><sub>acid</sub> × <i>V</i><sub>acid</sub> = <i>c</i><sub>base</sub> × <i>V</i><sub>base</sub> となり、1000 が消えるので、体積は cm³ のままで使えます。比が 1 : 1 でないときは、必ず物質量と反応式を通して考えます。",

    // The chemistry behind it > h3
    "Two indicators": "2 つの指示薬",

    // The chemistry behind it > table > caption
    "Indicators used in this lab (textbook colour-change ranges)": "この実験で使う指示薬（教科書の変色域）",

    // The chemistry behind it > table > th
    "Indicator": "指示薬",

    // The chemistry behind it > table > th
    "pH range of the colour change": "色が変わる pH の範囲",

    // The chemistry behind it > table > th
    "Colour in acid": "酸性での色",

    // The chemistry behind it > table > th
    "Colour in alkali": "アルカリ性での色",

    // The chemistry behind it > table > th
    "methyl orange": "メチルオレンジ",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "red": "赤",

    // The chemistry behind it > table > td
    "yellow (orange in between)": "黄（途中はだいだい）",

    // The chemistry behind it > table > th
    "phenolphthalein": "フェノールフタレイン",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "colourless": "無色",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "pink": "赤桃",

    // The chemistry behind it > p
    "These ranges are textbook values. In the simulation, the colours in the drawing are stand-ins drawn from the site’s colour palette, and the colour name is always written beside them. For why an indicator works, and for how to choose one, see <a href=\"../topics/r3-1h.html#indicators\">indicators</a> and <a href=\"../topics/r3-1h.html#choosing\">choosing an indicator</a> (Additional HL). For the strong acid–strong base curve, see <a href=\"../topics/r3-1.html#ph-curves\">titration curves</a>.": "この範囲は教科書の値です。シミュレーションの図の色は、このサイトの配色から選んだ代用の色で、色の名前をいつもそばに書いてあります。指示薬がはたらくしくみと選び方については、<a href=\"../topics/r3-1h.html#indicators\">指示薬</a>と<a href=\"../topics/r3-1h.html#choosing\">指示薬の選び方</a>（HL 追加内容）を見てください。強酸と強塩基の曲線については、<a href=\"../topics/r3-1.html#ph-curves\">滴定曲線</a>を見てください。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、変数、安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to find the concentration of an unknown acid (or base) by titration against a standard solution, to compare the result with the accepted value, and to decide whether any difference can be explained by the uncertainties of the apparatus.": "<strong>目的：</strong>標準溶液を使った滴定で、未知の酸（または塩基）の濃度を求め、結果を認められた値とくらべて、差が器具の不確かさで説明できるかどうかを判断すること。",

    // Aim, variables and safety > table > caption
    "Variables": "変数",

    // Aim, variables and safety > table > th
    "Type": "種類",

    // Aim, variables and safety > table > th
    "Variable": "変数",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "はかり方、または同じに保つ方法",

    // Aim, variables and safety > table > th
    "Independent": "独立変数",

    // Aim, variables and safety > table > td
    "the solution being analysed (and, when you compare indicators, the indicator used)": "分析する溶液（指示薬をくらべるときは、使う指示薬も）",

    // Aim, variables and safety > table > td
    "the unknown acid or base; one indicator per set of titrations": "未知の酸または塩基。1 組の滴定ごとに指示薬は 1 つ",

    // Aim, variables and safety > table > th
    "Dependent": "従属変数",

    // Aim, variables and safety > table > td
    "volume of standard solution needed to reach the end point (the titre)": "終点に達するのに必要な標準溶液の体積（滴定値）",

    // Aim, variables and safety > table > td
    "burette, each reading ±0.05 cm³; judge the first permanent colour change, always on the same white tile": "ビュレット、読みはそれぞれ ±0.05 cm³。最初に色が変わって消えなくなった点で判断する。いつも同じ白いタイルの上で行う",

    // Aim, variables and safety > table > th
    "Controlled": "制御変数",

    // Aim, variables and safety > table > td
    "volume of the solution in the flask": "フラスコに入れる溶液の体積",

    // Aim, variables and safety > table > td
    "25.00 cm³ by pipette (±0.06 cm³) every time": "毎回ホールピペットで 25.00 cm³（±0.06 cm³）",

    // Aim, variables and safety > table > td
    "concentration of the standard solution": "標準溶液の濃度",

    // Aim, variables and safety > table > td
    "same burette solution, kept stoppered; not diluted by rinsing water": "ビュレットには同じ溶液を使い、栓をしておく。洗った水でうすめない",

    // Aim, variables and safety > table > td
    "indicator and number of drops": "指示薬とその滴数",

    // Aim, variables and safety > table > td
    "the same indicator, 3 drops, in every flask. The indicator is itself a weak acid or base and uses a tiny amount of titrant.": "どのフラスコにも同じ指示薬を 3 滴。指示薬自体が弱酸か弱塩基で、滴定液をごくわずかに使う。",

    // Aim, variables and safety > table > td
    "temperature": "温度",

    // Aim, variables and safety > table > td
    "room temperature; solutions left in the room so that glassware is not warm": "室温。溶液を室内に置いておき、ガラス器具があたたかくならないようにする",

    // Aim, variables and safety > h3
    "Equipment": "器具",

    // Aim, variables and safety > li
    "50 cm³ burette, a small funnel, retort stand with a clamp and a white tile": "50 cm³ のビュレット、小さいろうと、クランプつきのスタンド、白いタイル",

    // Aim, variables and safety > li
    "25.00 cm³ pipette with a pipette filler (never use your mouth)": "25.00 cm³ のホールピペットとピペット用のゴム球（口で吸わない）",

    // Aim, variables and safety > li
    "250 cm³ conical flasks, wash bottle of distilled water, beakers for the solutions": "250 cm³ の三角フラスコ、蒸留水の入った洗びん、溶液を入れるビーカー",

    // Aim, variables and safety > li
    "0.1000 mol dm⁻³ standard NaOH or HCl; the unknown acid or base; methyl orange and phenolphthalein indicator solutions": "0.1000 mol dm⁻³ の標準の NaOH または HCl、未知の酸または塩基、メチルオレンジとフェノールフタレインの指示薬溶液",

    // Aim, variables and safety > p
    "Wear eye protection. At about 0.1 mol dm⁻³, sodium hydroxide can irritate the eyes and skin and hydrochloric acid is a low hazard, but keep both out of your eyes; wash off any splash with plenty of water. Take more care with any stock solution that is more concentrated. Phenolphthalein is usually supplied as a solution in ethanol, which is flammable, so keep it away from flames. Methyl orange is toxic if swallowed. Use a pipette filler and a funnel, take the funnel out of the burette before you start so a drip cannot fall in and spoil the reading, and mop up spills at once. Clamp the burette firmly, so that it cannot topple, and keep glassware away from the edge of the bench.": "保護めがねをかけます。約 0.1 mol dm⁻³ の水酸化ナトリウムは目や皮膚を刺激することがあり、塩酸は危険性が低いものですが、どちらも目に入れないようにし、はねたときは多量の水で洗い流します。もっと濃い原液は、さらに注意して扱います。フェノールフタレインはふつうエタノールの溶液として売られていて、エタノールは引火性があるので、火から離します。メチルオレンジは飲み込むと有毒です。ゴム球とろうとを使い、始める前にろうとをビュレットから外して、しずくが落ちて読みが狂わないようにします。こぼしたらすぐにふき取ります。ビュレットは倒れないようにしっかり固定し、ガラス器具は実験台の端から離して置きます。",

    // Method > h2
    "Method": "方法",

    // Method > h3
    "Preparing the apparatus": "器具の準備",

    // Method > li
    "Rinse the burette with a little of the solution it will hold, running some through the tip. <em>Why:</em> water left on the wall would dilute the solution and make the titre too large.": "ビュレットを、入れる溶液で少量すすぎ、先端からも少し流します。<em>理由：</em>壁に水が残っていると溶液がうすまり、滴定値が大きくなるからです。",

    // Method > li
    "Rinse the pipette with a little of the solution it will hold. <em>Why:</em> the same reason. Do <em>not</em> rinse the pipette or the burette with water just before use.": "ホールピペットも、入れる溶液で少量すすぎます。<em>理由：</em>同じです。使う直前に、ホールピペットやビュレットを水で洗っては<em>いけません</em>。",

    // Method > li
    "Rinse the conical flask with distilled water only. <em>Why:</em> a damp flask is fine because it does not change the number of moles of acid or base you put in. Rinsing it with the solution would add extra moles.": "三角フラスコは蒸留水だけですすぎます。<em>理由：</em>ぬれたフラスコでかまわないのは、入れる酸や塩基の物質量が変わらないからです。溶液ですすぐと、余分な物質量が入ってしまいます。",

    // Method > li
    "Fill the burette using a funnel, then take the funnel out. Open the tap so the tip is completely filled and there is no air bubble, and set the level a little below the 0 mark. <em>Why:</em> an air bubble in the tip leaves during the titration and makes the volume read from the scale larger than the volume delivered.": "ろうとを使ってビュレットに溶液を入れ、そのあとでろうとを外します。コックを開いて先端まで完全に満たし、気泡がないようにして、液面を 0 の目盛りより少し下に合わせます。<em>理由：</em>先端の気泡は滴定中に出ていくので、目盛りから読んだ体積が、実際に出た体積より大きくなってしまうからです。",

    // Method > h3
    "Titrating": "滴定する",

    // Method > li
    "Use the pipette to put 25.00 cm³ of the solution in the flask, touching the tip against the wall for a moment, and add 3 drops of indicator. Stand the flask on a white tile. <em>Why:</em> the tile makes the colour change easy to see. Do not blow out the last drop.": "ホールピペットで溶液 25.00 cm³ をフラスコに入れます。先端をしばらく壁につけ、指示薬を 3 滴加えます。フラスコを白いタイルの上に置きます。<em>理由：</em>タイルがあると色の変化が見やすくなるからです。最後の 1 滴は吹き出さないでください。",

    // Method > li
    "Record the initial burette reading to the nearest 0.05 cm³, with your eye level with the bottom of the meniscus.": "ビュレットの最初の読みを、目の高さをメニスカスの底に合わせて、0.05 cm³ の位まで記録します。",

    // Method > li
    "<strong>Rough titration:</strong> run in the titrant about 1 cm³ at a time, swirling all the time, until the colour changes. Record the volume. <em>Why:</em> this tells you roughly where the end point is, so that you can approach it slowly next time. The rough titre is not used in the average.": "<strong>予備滴定：</strong>ずっとフラスコを回しながら、滴定液を約 1 cm³ ずつ加え、色が変わるまで続けます。体積を記録します。<em>理由：</em>終点のおおよその位置がわかるので、次はゆっくり近づけます。予備滴定の滴定値は平均には使いません。",

    // Method > li
    "<strong>Accurate titrations:</strong> refill to near zero and add titrant quickly until about 2 cm³ before the rough titre, then add it drop by drop. Wash the inside of the flask with distilled water from the wash bottle. <em>Why:</em> the washing water adds no moles of acid or base, and it brings drops from the wall into the solution.": "<strong>本滴定：</strong>ビュレットを 0 近くまで満たし直し、予備滴定の滴定値の約 2 cm³ 手前まで滴定液を一気に加え、そこからは 1 滴ずつ加えます。フラスコの内側を、洗びんの蒸留水で洗い流します。<em>理由：</em>洗った水は酸や塩基の物質量を増やさず、壁についたしずくを溶液の中に入れてくれるからです。",

    // Method > li
    "Stop at the first permanent colour change (it lasts 30 s). Record the final reading.": "最初に色が変わって消えなくなった（30 s 続く）ところで止めます。最後の読みを記録します。",

    // Method > li
    "Repeat until you have at least two accurate titres within 0.10 cm³ of each other (concordant). Take the mean of these titres only.": "互いに 0.10 cm³ 以内（一致している）の本滴定の滴定値が少なくとも 2 つ得られるまでくり返します。この滴定値だけの平均を求めます。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "実験をする",

    // Run the experiment > p
    "Choose an experiment and an indicator. Move the slider (or use the buttons) to add titrant from the burette, and watch the colour in the flask. About 1 drop is 0.05 cm³. When you reach the end point, press “Record rough titration” (the first time) or “Record accurate titration”. The burette is refilled to a new starting reading each time. Press “Analyse my titres” to get the mean of the concordant titres, the concentration and the percentage error. Each new run gives a different hidden concentration, a pipette whose true volume differs a little from 25.00 cm³, and a small random error when you read the burette, just as in a real lab.": "実験と指示薬を選びます。スライダー（またはボタン）で、ビュレットから滴定液を加え、フラスコの色を見ましょう。約 1 滴が 0.05 cm³ です。終点に達したら、「予備滴定を記録」（1 回目）または「本滴定を記録」を押します。ビュレットは、そのつど新しい最初の読みまで満たし直されます。「滴定値を分析」を押すと、一致した滴定値の平均、濃度、百分率誤差が求まります。新しい実験のたびに、隠された濃度が変わり、ホールピペットの実際の体積が 25.00 cm³ から少しずれ、ビュレットを読むときに小さな偶然誤差が入ります。本物の実験室と同じです。",

    // Run the experiment > widget > data-title attribute
    "Titration rig": "滴定の装置",

    // Run the experiment > widget > figcaption
    "The drawing shows the burette (readings in cm³) and the flask. The colour name is written in the readout and beside the flask, because the colours on screen are only stand-ins for the real ones. The model solves the acid–base equilibria at every volume, so the end point of each indicator is where the real one would be.": "図には、ビュレット（読みは cm³）とフラスコが描かれています。画面の色は本物の色の代用にすぎないので、色の名前を表示欄とフラスコのそばに書いてあります。モデルは、どの体積でも酸塩基平衡を解いているので、各指示薬の終点は、本物と同じ位置になります。",

    // Run the experiment > h3
    "Runs to try": "試してみる実験",

    // Run the experiment > li
    "Unknown HCl with phenolphthalein. Do a rough titration, then three accurate ones, and analyse.": "未知の HCl をフェノールフタレインで。予備滴定を 1 回、本滴定を 3 回して、分析します。",

    // Run the experiment > li
    "Same experiment with methyl orange. Is the end point the same? Compare the two means.": "同じ実験をメチルオレンジで行います。終点は同じでしょうか。2 つの平均をくらべましょう。",

    // Run the experiment > li
    "Unknown ethanoic acid with phenolphthalein. Then repeat with methyl orange. What goes wrong, and how does the colour change look as you add titrant?": "未知のエタン酸をフェノールフタレインで行い、そのあとメチルオレンジでもくり返します。何がうまくいかないでしょうか。滴定液を加えるとき、色の変化はどう見えるでしょうか。",

    // Run the experiment > li
    "Standardise NaOH with HCl from the burette and methyl orange. Which way does the colour change, and what do you stop at?": "ビュレットの HCl とメチルオレンジで NaOH を標定します。色はどちら向きに変わるでしょうか。何で止めればよいでしょうか。",

    // Run the experiment > li
    "Deliberately overshoot one titration by a few drops. What happens to your mean if you include it in the average?": "滴定を 1 回、わざと数滴ぶん行きすぎます。それを平均に入れると、平均はどうなるでしょうか。",

    // Run the experiment > key idea > p
    "The rough titration is not wasted: it tells you where to slow down. It is never included in the mean. When you average, use only the accurate titres that agree within 0.10 cm³, which is the combined uncertainty of reading a burette twice.": "予備滴定は無駄ではありません。どこでゆっくりにすればよいかがわかります。ただし、平均には絶対に入れません。平均するときは、0.10 cm³ 以内で一致した本滴定だけを使います。0.10 cm³ は、ビュレットを 2 回読むときの合わせた不確かさです。",

    // Run the experiment > Additional HL > h3
    "AHL: measure the pH curve": "AHL：pH 曲線を測定する",

    // Run the experiment > Additional HL > p
    "A pH meter dipped in the flask gives the pH after each addition. The graph of pH against volume is the <dfn data-def=\"A graph of pH against the volume of titrant added during a titration.\">pH curve</dfn>. Take the readings for each titration, find the equivalence point from the steepest part of the curve, and see whether the end point of each indicator falls on it. Try all three titrations with both indicators. (The data are simulated: each run has a small calibration error in the meter, and the readings include a little random noise.)": "フラスコに pH メーターを入れておくと、加えるたびに pH がわかります。pH を加えた滴定液の体積に対してかいたグラフが<dfn data-def=\"滴定で加えた滴定液の体積に対する pH のグラフです。\">pH 曲線 <span class=\"en-term\">(pH curve)</span></dfn>です。それぞれの滴定で読みをとり、曲線のいちばん急な部分から当量点を求めて、各指示薬の終点がそこにあるかどうかを見ましょう。3 つの滴定を、どれも両方の指示薬で試します。（データはシミュレーションです。実験ごとにメーターの較正に小さな誤差があり、読みには少しの偶然のばらつきが含まれます。）",

    // Run the experiment > Additional HL > data-def attribute
    "A graph of pH against the volume of titrant added during a titration.": "滴定で加えた滴定液の体積に対する pH のグラフです。",

    // Run the experiment > widget > Additional HL > data-title attribute
    "pH curve and indicator match": "pH 曲線と指示薬の対応",

    // Run the experiment > widget > Additional HL > figcaption
    "Horizontal lines mark the colour-change range of the chosen indicator; the vertical line is the equivalence point from your readings. The model uses textbook values: p<i>K</i><sub>a</sub> of ethanoic acid 4.76, p<i>K</i><sub>b</sub> of ammonia 4.75, and <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup> at 25 °C. “Suitable” is judged here as: the indicator’s end point is within 0.15 cm³ (3 drops) of the equivalence point.": "横線は、選んだ指示薬の変色域を表します。縦線は、読みから求めた当量点です。モデルは教科書の値を使っています。エタン酸の p<i>K</i><sub>a</sub> は 4.76、アンモニアの p<i>K</i><sub>b</sub> は 4.75、25 °C での <i>K</i><sub>w</sub> は 1.0 × 10<sup>−14</sup> です。ここでは、指示薬の終点が当量点の 0.15 cm³（3 滴）以内にあれば「適している」と判断します。",

    // Run the experiment > Additional HL > li
    "<strong>HCl with NaOH:</strong> the vertical section is long, so both methyl orange and phenolphthalein work.": "<strong>HCl と NaOH：</strong>垂直の部分が長いので、メチルオレンジもフェノールフタレインも使えます。",

    // Run the experiment > Additional HL > li
    "<strong>Ethanoic acid with NaOH:</strong> the equivalence point is above pH 7 and the vertical section lies at about pH 7 to 10.3. Methyl orange changes colour in the buffer region, long before the equivalence point.": "<strong>エタン酸と NaOH：</strong>当量点は pH 7 より上にあり、垂直の部分は pH 約 7 から 10.3 にあります。メチルオレンジは、当量点よりずっと前の緩衝領域で色が変わります。",

    // Run the experiment > Additional HL > li
    "<strong>Ammonia with HCl:</strong> the equivalence point is below pH 7, so phenolphthalein changes colour far too early.": "<strong>アンモニアと HCl：</strong>当量点は pH 7 より下にあるので、フェノールフタレインは早すぎるところで色が変わってしまいます。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "データの処理",

    // Processing the data > p
    "Find each titre as final reading − initial reading. Ignore the rough titration. Choose the accurate titres that are concordant (within 0.10 cm³ of each other), take their mean, and use the mean in your calculation. Do not average a titre that is clearly different from the others, and do not throw away a titre only because it is far from what you expected.": "それぞれの滴定値は、最後の読み − 最初の読みで求めます。予備滴定は除きます。一致した本滴定の滴定値（互いに 0.10 cm³ 以内）を選んで平均し、その平均を計算に使います。ほかの値から明らかにずれた滴定値は平均に入れてはいけません。また、予想した値から遠いというだけで滴定値を捨ててもいけません。",

    // Processing the data > table > caption
    "Titration of 25.00 cm³ of hydrochloric acid with 0.1000 mol dm⁻³ sodium hydroxide, phenolphthalein indicator (burette readings ±0.05 cm³)": "25.00 cm³ の塩酸を 0.1000 mol dm⁻³ の水酸化ナトリウムで滴定した結果。指示薬はフェノールフタレイン（ビュレットの読みは ±0.05 cm³）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Titration": "滴定",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Initial reading / cm³": "最初の読み / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Final reading / cm³": "最後の読み / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Titre / cm³": "滴定値 / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "rough": "予備",

    // Processing the data > worked example > h3
    "The concentration of the hydrochloric acid": "塩酸の濃度",

    // Processing the data > worked example > p
    "Use the table above. Find the mean titre, the concentration of the hydrochloric acid, its uncertainty, and the percentage error. The concentration marked on the stock bottle is 0.1000 mol dm⁻³. The pipette is 25.00 ± 0.06 cm³.": "上の表を使います。平均の滴定値、塩酸の濃度、その不確かさ、百分率誤差を求めなさい。原液のびんに書かれた濃度は 0.1000 mol dm⁻³ です。ホールピペットは 25.00 ± 0.06 cm³ です。",

    // Processing the data > worked example > data-title attribute
    "Choose the concordant titres": "一致した滴定値を選ぶ",

    // Processing the data > worked example > p
    "The rough titre (26.40) is only a guide. Titre 1 (25.65) is 0.35 cm³ from the others: probably a drop too many. Titres 2, 3 and 4 lie within 0.10 cm³ of one another.": "予備滴定の滴定値（26.40）は目安にすぎません。滴定 1（25.65）はほかの値から 0.35 cm³ はなれていて、おそらく 1 滴多く入れすぎています。滴定 2、3、4 は互いに 0.10 cm³ 以内に入っています。",

    // Processing the data > worked example > maths line
    "25.30, 25.20 and 25.25 cm³ (spread 25.30 − 25.20 = 0.10 cm³)": "25.30、25.20、25.25 cm³（幅 25.30 − 25.20 = 0.10 cm³）",

    // Processing the data > worked example > data-title attribute
    "Take the mean": "平均を求める",

    // Processing the data > worked example > p
    "The mean of concordant titres reduces the effect of random reading error.": "一致した滴定値の平均をとると、読みの偶然誤差の影響が小さくなります。",

    // Processing the data > worked example > maths line
    "mean titre = (25.30 + 25.20 + 25.25) ÷ 3 = 25.25 cm³": "平均の滴定値 = (25.30 + 25.20 + 25.25) ÷ 3 = 25.25 cm³",

    // Processing the data > worked example > data-title attribute
    "Amount of NaOH": "NaOH の物質量",

    // Processing the data > worked example > p
    "Use <i>n</i> = <i>c</i><i>V</i>, with the volume in dm³.": "<i>n</i> = <i>c</i><i>V</i> を使います。体積は dm³ にします。",

    // Processing the data > worked example > data-title attribute
    "Use the mole ratio": "モル比を使う",

    // Processing the data > worked example > p
    "HCl + NaOH → NaCl + H<sub>2</sub>O is 1 : 1, so the moles of HCl in the flask equal the moles of NaOH.": "HCl + NaOH → NaCl + H<sub>2</sub>O は 1 : 1 なので、フラスコの中の HCl の物質量は NaOH の物質量に等しくなります。",

    // Processing the data > worked example > data-title attribute
    "Concentration of the acid": "酸の濃度",

    // Processing the data > worked example > p
    "Divide by the volume of acid, 25.00 cm³ = 0.02500 dm³.": "酸の体積 25.00 cm³ = 0.02500 dm³ で割ります。",

    // Processing the data > worked example > data-title attribute
    "Percentage uncertainty": "百分率の不確かさ",

    // Processing the data > worked example > p
    "The titre is a difference of two readings, so its absolute uncertainty is 0.05 + 0.05 = 0.10 cm³. The concentration is found by a quotient, so add the percentage uncertainties.": "滴定値は 2 つの読みの差なので、その絶対不確かさは 0.05 + 0.05 = 0.10 cm³ です。濃度は商で求めるので、百分率の不確かさを足します。",

    // Processing the data > worked example > maths line
    "titre: 0.10 ÷ 25.25 × 100 = 0.40 %; pipette: 0.06 ÷ 25.00 × 100 = 0.24 %": "滴定値：0.10 ÷ 25.25 × 100 = 0.40 %；ホールピペット：0.06 ÷ 25.00 × 100 = 0.24 %",

    // Processing the data > worked example > maths line
    "total = 0.40 + 0.24 = 0.64 %, so ± 0.64 % × 0.1010 = ± 0.0006 mol dm<sup>−3</sup>": "合計 = 0.40 + 0.24 = 0.64 %、よって ± 0.64 % × 0.1010 = ± 0.0006 mol dm<sup>−3</sup>",

    // Processing the data > worked example > data-title attribute
    // widget string (assets/js/widgets-lab-titration.js)
    "Percentage error": "百分率誤差",

    // Processing the data > worked example > p
    "Compare with the accepted value: |experimental − accepted| ÷ accepted × 100.": "認められた値とくらべます：|実験値 − 認められた値| ÷ 認められた値 × 100。",

    // Processing the data > worked example > maths line
    "% error = (0.1010 − 0.1000) ÷ 0.1000 × 100 = 1.0 %": "百分率誤差 = (0.1010 − 0.1000) ÷ 0.1000 × 100 = 1.0 %",

    // Processing the data > worked example > p
    "<i>c</i>(HCl) = 0.1010 ± 0.0006 mol dm<sup>−3</sup>; the percentage error is 1.0 %, which is larger than the percentage uncertainty (0.64 %).": "<i>c</i>(HCl) = 0.1010 ± 0.0006 mol dm<sup>−3</sup>。百分率誤差は 1.0 % で、百分率の不確かさ（0.64 %）より大きくなっています。",

    // Processing the data > common mistake > p
    "Do not average all the titres “just to use more data”. The rough titre and any titre that is not concordant carry a mistake (an overshoot, a bubble, a splash). Also take care with the volume of the burette solution: the titre is the volume run in, not the final reading.": "「データを増やすため」といって、すべての滴定値を平均してはいけません。予備滴定の値や、一致しなかった滴定値には、ミス（行きすぎ、気泡、はねなど）があります。ビュレットの溶液の体積にも注意しましょう。滴定値は流し入れた体積で、最後の読みではありません。",

    // Processing the data > try it > p
    "A student titrates 25.00 cm³ of ethanoic acid with 0.1000 mol dm⁻³ sodium hydroxide. The concordant titres are 22.45, 22.40 and 22.50 cm³. The ethanoic acid was made up to 0.0910 mol dm⁻³. Calculate the percentage error in the student’s concentration.": "ある生徒が、25.00 cm³ のエタン酸を 0.1000 mol dm⁻³ の水酸化ナトリウムで滴定します。一致した滴定値は 22.45、22.40、22.50 cm³ でした。エタン酸は 0.0910 mol dm⁻³ にしてつくってありました。この生徒が求めた濃度の百分率誤差を計算しなさい。",

    // Processing the data > try it > li
    "The mean of the concordant titres is 22.45 cm³. Use <i>c</i> = 0.1000 × 22.45 ÷ 25.00.": "一致した滴定値の平均は 22.45 cm³ です。<i>c</i> = 0.1000 × 22.45 ÷ 25.00 を使います。",

    // Processing the data > try it > li
    "The concentration is 0.0898 mol dm⁻³. Now use |0.0910 − 0.0898| ÷ 0.0910 × 100.": "濃度は 0.0898 mol dm⁻³ です。次に |0.0910 − 0.0898| ÷ 0.0910 × 100 を使います。",

    // Processing the data > try it > maths line
    "mean titre = (22.45 + 22.40 + 22.50) ÷ 3 = 22.45 cm³": "平均の滴定値 = (22.45 + 22.40 + 22.50) ÷ 3 = 22.45 cm³",

    // Processing the data > try it > maths line
    "% error = (0.0910 − 0.0898) ÷ 0.0910 × 100 = 1.3 %": "百分率誤差 = (0.0910 − 0.0898) ÷ 0.0910 × 100 = 1.3 %",

    // Processing the data > try it > p
    "The percentage uncertainty is 0.10 ÷ 22.45 × 100 + 0.06 ÷ 25.00 × 100 = 0.45 % + 0.24 % = 0.69 %, which is smaller than the error. A systematic error is likely. The value is low, which fits an end point judged a little early, or a stock solution a little weaker than its label.": "百分率の不確かさは 0.10 ÷ 22.45 × 100 + 0.06 ÷ 25.00 × 100 = 0.45 % + 0.24 % = 0.69 % で、誤差より小さくなっています。系統誤差があると考えられます。値が低いのは、終点を少し早めに判断したか、原液がラベルよりやや弱かったことと合います。",

    // Processing the data > Additional HL > h3
    "AHL: from a pH curve to the equivalence point and an indicator": "AHL：pH 曲線から当量点と指示薬を求める",

    // Processing the data > table > Additional HL > caption
    "pH readings for 25.00 cm³ of ethanoic acid titrated with 0.1000 mol dm⁻³ NaOH (simulated data)": "25.00 cm³ のエタン酸を 0.1000 mol dm⁻³ の NaOH で滴定したときの pH の読み（シミュレーションのデータ）",

    // Processing the data > table > Additional HL > th
    "Volume of NaOH / cm³": "NaOH の体積 / cm³",

    // Processing the data > table > Additional HL > th
    // widget string (assets/js/widgets-lab-titration.js)
    "pH": "pH",

    // Processing the data > worked example > Additional HL > h3
    "Equivalence point, concentration, p<i>K</i><sub>a</sub> and indicator": "当量点、濃度、p<i>K</i><sub>a</sub>、指示薬",

    // Processing the data > worked example > Additional HL > p
    "Use the table. Find the equivalence volume and the concentration of the acid. Find the p<i>K</i><sub>a</sub> and <i>K</i><sub>a</sub> of ethanoic acid from the curve. Decide whether methyl orange (3.1–4.4) or phenolphthalein (8.3–10.0) is suitable.": "表を使います。当量点の体積と酸の濃度を求めなさい。曲線から、エタン酸の p<i>K</i><sub>a</sub> と <i>K</i><sub>a</sub> を求めなさい。メチルオレンジ (3.1–4.4) とフェノールフタレイン (8.3–10.0) のどちらが適しているかを判断しなさい。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find the steep section": "急な部分を見つける",

    // Processing the data > worked example > Additional HL > p
    "The equivalence point is in the middle of the vertical section of the curve. The pH changes by 3.1 units between 24.9 and 25.1 cm³, and much more slowly elsewhere.": "当量点は、曲線の垂直な部分の真ん中にあります。pH は 24.9 から 25.1 cm³ の間に 3.1 だけ変わり、ほかのところではずっとゆるやかに変わります。",

    // Processing the data > worked example > Additional HL > maths line
    "vertical section from 24.9 to 25.1 cm³, middle = 25.0 cm³ (pH 8.73)": "垂直な部分は 24.9 から 25.1 cm³、中央 = 25.0 cm³（pH 8.73）",

    // Processing the data > worked example > Additional HL > data-title attribute
    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Concentration": "濃度",

    // Processing the data > worked example > Additional HL > p
    "1 : 1 reaction, so the acid concentration follows from the equivalence volume.": "反応は 1 : 1 なので、酸の濃度は当量点の体積から求まります。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Half-equivalence point": "半当量点",

    // Processing the data > worked example > Additional HL > p
    "At half the equivalence volume, half of the acid has been converted to its conjugate base, so [CH<sub>3</sub>COOH] = [CH<sub>3</sub>COO<sup>−</sup>] and pH = p<i>K</i><sub>a</sub>.": "当量点の体積の半分のところでは、酸の半分が共役塩基に変わっているので、[CH<sub>3</sub>COOH] = [CH<sub>3</sub>COO<sup>−</sup>] で、pH = p<i>K</i><sub>a</sub> です。",

    // Processing the data > worked example > Additional HL > maths line
    "half-equivalence = 12.5 cm³, pH = 4.76, so p<i>K</i><sub>a</sub> = 4.76": "半当量点 = 12.5 cm³、pH = 4.76、よって p<i>K</i><sub>a</sub> = 4.76",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Choose the indicator": "指示薬を選ぶ",

    // Processing the data > worked example > Additional HL > p
    "An indicator is suitable if its colour changes within the vertical section, which here reaches from about pH 7 to about pH 10. Methyl orange changes at pH 3.1–4.4, in the buffer region, at about 2 cm³ of NaOH, so the end point is far from 25.0 cm³.": "指示薬は、垂直な部分の中で色が変われば適しています。ここでは垂直な部分が pH 約 7 から約 10 に及びます。メチルオレンジの変色域は pH 3.1–4.4 で、緩衝領域にあり、NaOH 約 2 cm³ のところで色が変わるので、終点は 25.0 cm³ から大きくはなれます。",

    // Processing the data > worked example > Additional HL > maths line
    "phenolphthalein 8.3–10.0 lies on the vertical section; the equivalence pH is 8.7": "フェノールフタレイン 8.3–10.0 は垂直な部分にあります。当量点の pH は 8.7 です",

    // Processing the data > worked example > Additional HL > p
    "Equivalence point 25.0 cm³ (pH 8.7); <i>c</i> = 0.100 mol dm<sup>−3</sup>; p<i>K</i><sub>a</sub> = 4.76 (<i>K</i><sub>a</sub> = 1.7 × 10<sup>−5</sup>); phenolphthalein is suitable, methyl orange is not.": "当量点 25.0 cm³（pH 8.7）、<i>c</i> = 0.100 mol dm<sup>−3</sup>、p<i>K</i><sub>a</sub> = 4.76（<i>K</i><sub>a</sub> = 1.7 × 10<sup>−5</sup>）。フェノールフタレインは適していて、メチルオレンジは適していません。",

    // Processing the data > try it > Additional HL > p
    "A weak acid HA is titrated with NaOH. The equivalence point is at 20.0 cm³. At 10.0 cm³ the pH is 4.35. Calculate <i>K</i><sub>a</sub> for HA.": "弱酸 HA を NaOH で滴定します。当量点は 20.0 cm³ です。10.0 cm³ のときの pH は 4.35 です。HA の <i>K</i><sub>a</sub> を計算しなさい。",

    // Processing the data > try it > Additional HL > li
    "10.0 cm³ is half of 20.0 cm³, the half-equivalence point.": "10.0 cm³ は 20.0 cm³ の半分で、半当量点です。",

    // Processing the data > try it > Additional HL > li
    "At half-equivalence, pH = p<i>K</i><sub>a</sub>, so p<i>K</i><sub>a</sub> = 4.35. Then <i>K</i><sub>a</sub> = 10<sup>−p<i>K</i><sub>a</sub></sup>.": "半当量点では pH = p<i>K</i><sub>a</sub> なので、p<i>K</i><sub>a</sub> = 4.35 です。次に <i>K</i><sub>a</sub> = 10<sup>−p<i>K</i><sub>a</sub></sup> を使います。",

    // Processing the data > key idea > Additional HL > p
    "Equivalence point and end point are not the same thing. The equivalence point is a fact about the amounts (n(acid) = n(base) in a 1 : 1 reaction). The end point is where the indicator changes colour. A good choice of indicator makes them agree to within a drop or two.": "当量点と終点は同じものではありません。当量点は物質量についての事実です（1 : 1 の反応では n(酸) = n(塩基)）。終点は指示薬の色が変わる点です。指示薬をうまく選ぶと、この 2 つは 1 滴か 2 滴の範囲で一致します。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確かさ",

    // Uncertainties > p
    "A burette with 0.1 cm³ divisions can be read to the nearest half division, so each reading is ±0.05 cm³. The titre is the difference of two readings, so its absolute uncertainty is the sum, ±0.10 cm³. A 25.00 cm³ pipette is marked with its own tolerance; ±0.06 cm³ is typical of a class B pipette and ±0.03 cm³ of a class A pipette (use the value printed on your glassware). The standard solution is taken to be exact in this lab.": "目盛りが 0.1 cm³ ごとのビュレットは、目盛りの半分まで読めるので、1 回の読みは ±0.05 cm³ です。滴定値は 2 つの読みの差なので、絶対不確かさはその和の ±0.10 cm³ です。25.00 cm³ のホールピペットには、それぞれの許容差が表示されています。±0.06 cm³ はクラス B のホールピペットに、±0.03 cm³ はクラス A のホールピペットによくある値です（使うガラス器具に書かれた値を使います）。この実験では、標準溶液は正確であるとみなします。",

    // Uncertainties > table > caption
    "Uncertainties in the worked example": "例題の不確かさ",

    // Uncertainties > table > th
    "Quantity": "量",

    // Uncertainties > table > th
    "Value": "値",

    // Uncertainties > table > th
    "How the uncertainty is found": "不確かさの求め方",

    // Uncertainties > table > th
    "Titre": "滴定値",

    // Uncertainties > table > td
    "<span class=\"mono\">25.25 ± 0.10 cm³</span>": "<span class=\"mono\">25.25 ± 0.10 cm³</span>",

    // Uncertainties > table > td
    "two burette readings, 0.05 + 0.05 (a difference: add absolute uncertainties)": "ビュレットの 2 回の読み、0.05 + 0.05（差なので、絶対不確かさを足す）",

    // Uncertainties > table > th
    "% uncertainty of titre": "滴定値の百分率の不確かさ",

    // Uncertainties > table > th
    "% uncertainty of pipette": "ホールピペットの百分率の不確かさ",

    // Uncertainties > table > th
    "% uncertainty of <i>c</i>": "<i>c</i> の百分率の不確かさ",

    // Uncertainties > table > td
    "the concentration is a quotient: add the percentage uncertainties": "濃度は商なので、百分率の不確かさを足す",

    // Uncertainties > table > td
    "<span class=\"mono\">0.1010 ± 0.0006 mol dm⁻³</span>": "<span class=\"mono\">0.1010 ± 0.0006 mol dm⁻³</span>",

    // Uncertainties > p
    "Try changing the numbers in the widget below. Notice that a bigger titre makes the percentage uncertainty of the titre smaller, so it is better to choose a concentration for which the titre is about 20–25 cm³ rather than 5 cm³.": "下のウィジェットで数値を変えてみましょう。滴定値が大きいほど、滴定値の百分率の不確かさが小さくなることに注目してください。そのため、滴定値が 5 cm³ ではなく 20〜25 cm³ ぐらいになる濃度を選ぶほうがよいのです。",

    // Uncertainties > widget > data-title attribute
    "Uncertainty of a titration result": "滴定結果の不確かさ",

    // Uncertainties > widget > figcaption
    "Set the sliders, then compare the bar for the percentage uncertainty with the bar for the percentage error.": "スライダーを動かして、百分率の不確かさの棒と、百分率誤差の棒をくらべましょう。",

    // Uncertainties > h3
    "Is the difference from the accepted value real?": "認められた値との差は本物でしょうか",

    // Uncertainties > li
    "<strong>Percentage error larger than the percentage uncertainty</strong> (as in the worked example: 1.0 % against 0.64 %). Reading the burette does not explain it. Look for a systematic error such as an unsuitable indicator, a bubble in the tip, a stock bottle that is not exactly 0.1000 mol dm⁻³, or an end point judged too late.": "<strong>百分率誤差が百分率の不確かさより大きい</strong>（例題のように、1.0 % に対して 0.64 %）。ビュレットの読みでは説明できません。適さない指示薬、先端の気泡、ちょうど 0.1000 mol dm⁻³ ではない原液のびん、終点の判断が遅すぎたことなど、系統誤差を探します。",

    // Uncertainties > li
    "<strong>Percentage error smaller than the percentage uncertainty.</strong> The result agrees with the accepted value within what the apparatus can show. You cannot say that there is an error.": "<strong>百分率誤差が百分率の不確かさより小さい。</strong>結果は、器具で示せる範囲で、認められた値と一致しています。誤差があるとは言えません。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure and quote the value to the same decimal place: 0.1010 ± 0.0006 mol dm⁻³. Add <em>absolute</em> uncertainties for a sum or a difference (the titre); add <em>percentage</em> uncertainties for a product or a quotient (the concentration).": "絶対不確かさは有効数字 1 桁で表し、値も同じ小数の位までそろえて書きます：0.1010 ± 0.0006 mol dm⁻³。和や差（滴定値）では<em>絶対</em>不確かさを足し、積や商（濃度）では<em>百分率</em>の不確かさを足します。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差と改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評価：誤差と改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> are reduced by repeating and averaging. <dfn data-def=\"Errors that shift every result in the same direction. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus.": "<dfn data-def=\"読みを、真の値の上下に予測できないようにばらつかせる誤差です。くり返して平均すると、影響が小さくなります。\">偶然誤差 <span class=\"en-term\">(random errors)</span></dfn>は、くり返して平均すると小さくなります。<dfn data-def=\"すべての結果を同じ向きにずらす誤差です。くり返しても小さくなりません。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>は、すべての結果を同じ向きにずらすので、方法や器具を変える必要があります。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "読みを、真の値の上下に予測できないようにばらつかせる誤差です。くり返して平均すると、影響が小さくなります。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction. Repeating does not reduce them.": "すべての結果を同じ向きにずらす誤差です。くり返しても小さくなりません。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差の原因",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "種類と結果への影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "現実的な改善策",

    // Evaluation: errors and improvements > table > td
    "Burette not rinsed with the titrant, or left wet with water": "ビュレットを滴定液ですすがなかった、または水でぬれたままだった",

    // Evaluation: errors and improvements > table > td
    "Systematic. The titrant is diluted, so the titre is too large and the calculated concentration of the unknown is too high.": "系統誤差。滴定液がうすまるので、滴定値が大きくなりすぎ、計算した未知の溶液の濃度は高くなりすぎる。",

    // Evaluation: errors and improvements > table > td
    "Rinse with a little of the solution it will hold.": "入れる溶液で少量すすぐ。",

    // Evaluation: errors and improvements > table > td
    "Air bubble in the burette tip at the start": "最初にビュレットの先端に空気の泡があった",

    // Evaluation: errors and improvements > table > td
    "Systematic. The bubble leaves during the titration, so the volume read is larger than the volume delivered and the calculated concentration is too high.": "系統誤差。泡は滴定中に出ていくので、読んだ体積は、出た体積より大きくなり、計算した濃度は高くなりすぎる。",

    // Evaluation: errors and improvements > table > td
    "Run some titrant through the tip until it is full, and check for bubbles before the initial reading.": "先端が満たされるまで滴定液を流し、最初の読みの前に気泡がないか確かめる。",

    // Evaluation: errors and improvements > table > td
    "Overshooting the end point": "終点を行きすぎる",

    // Evaluation: errors and improvements > table > td
    "Random in size but always in one direction: the titre is too large. A pale pink that fades is not an end point; a colour that stays for 30 s is.": "大きさは偶然だが、向きはいつも同じで、滴定値は大きくなりすぎる。すぐ消える薄い桃色は終点ではない。30 s 続く色が終点である。",

    // Evaluation: errors and improvements > table > td
    "Add drop by drop near the end, use a white tile, and use a rough titration first. Repeat until titres are concordant.": "終点の近くでは 1 滴ずつ加え、白いタイルを使い、最初に予備滴定をする。滴定値が一致するまでくり返す。",

    // Evaluation: errors and improvements > table > td
    "Unsuitable indicator (methyl orange for a weak acid with a strong base)": "適さない指示薬（弱酸を強塩基で滴定するときのメチルオレンジ）",

    // Evaluation: errors and improvements > table > td
    "Systematic. The colour changes before the equivalence point, so the titre is far too small.": "系統誤差。当量点より前に色が変わるので、滴定値がはるかに小さくなる。",

    // Evaluation: errors and improvements > table > td
    "Choose an indicator that changes colour on the steep part of the curve; check with a pH meter.": "曲線の急な部分で色が変わる指示薬を選び、pH メーターで確かめる。",

    // Evaluation: errors and improvements > table > td
    "Reading the meniscus (parallax, judging half divisions)": "メニスカスの読み（視差、目盛りの半分の判断）",

    // Evaluation: errors and improvements > table > td
    "Random. Readings scatter by about ±0.05 cm³.": "偶然誤差。読みは約 ±0.05 cm³ ばらつく。",

    // Evaluation: errors and improvements > table > td
    "Read at eye level, take the bottom of the meniscus, and average concordant titres.": "目の高さで、メニスカスの底を読み、一致した滴定値を平均する。",

    // Evaluation: errors and improvements > table > td
    "Concentration of the standard solution not exactly as marked (NaOH absorbs carbon dioxide and water from the air)": "標準溶液の濃度が表示どおりでない（NaOH は空気中の二酸化炭素と水分を吸収する）",

    // Evaluation: errors and improvements > table > td
    "Systematic. Every concentration found from it is shifted by the same proportion.": "系統誤差。それをもとに求めたどの濃度も、同じ割合だけずれる。",

    // Evaluation: errors and improvements > table > td
    "Standardise the NaOH against a primary standard or a freshly made standard solution, and keep the bottle stoppered.": "NaOH を一次標準物質、またはつくりたての標準溶液で標定し、びんには栓をしておく。",

    // Evaluation: errors and improvements > table > td
    "Drops left on the wall of the flask or the burette tip": "フラスコの壁やビュレットの先端にしずくが残った",

    // Evaluation: errors and improvements > table > td
    "Random. Some titrant does not reach the solution, so the titre is slightly too large.": "偶然誤差。滴定液の一部が溶液に届かないので、滴定値がわずかに大きくなる。",

    // Evaluation: errors and improvements > table > td
    "Rinse the wall with distilled water from the wash bottle; touch the tip to the flask.": "洗びんの蒸留水で壁を洗い流す。先端をフラスコにつける。",

    // Evaluation: errors and improvements > common mistake > p
    "Washing the walls of the flask with distilled water does not change the result, because the moles of acid are the same. Adding extra indicator does: the indicator is a weak acid or base and reacts with a little of the titrant. Use only 2 or 3 drops.": "フラスコの壁を蒸留水で洗い流しても、酸の物質量は同じなので、結果は変わりません。指示薬を余分に加えると、結果が変わります。指示薬は弱酸か弱塩基で、滴定液を少し消費するからです。使うのは 2 滴か 3 滴だけにします。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "演習問題",

    // Exam practice > p
    "These questions are in the style of Paper 1B and are built on the experiment you have just done. The last three are Additional HL. Work on paper first, then check.": "これらの問題は Paper 1B の形式で、いま行った実験をもとにしています。最後の 3 問は HL 追加内容です。まず紙の上で解いてから、確かめましょう。",

    // Exam practice > data-title attribute
    "Lab 15 exam practice": "実験 15 の演習問題",

    // Exam practice > not needed for IB > p
    "The indicator ranges in this lab are textbook values: use the values your teacher or the data booklet gives you. Titrations in this lab use monoprotic acids and bases only. pH curves with two equivalence points are not covered here.": "この実験の指示薬の範囲は教科書の値です。実際には、担当の先生やデータブックレットの値を使ってください。この実験の滴定は 1 価の酸と塩基だけです。当量点が 2 つある pH 曲線は、ここでは扱いません。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange": "メチルオレンジ",

    // widget string (assets/js/widgets-lab-titration.js)
    "orange-red": "だいだい赤",

    // widget string (assets/js/widgets-lab-titration.js)
    "orange": "だいだい",

    // widget string (assets/js/widgets-lab-titration.js)
    "yellow": "黄",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein": "フェノールフタレイン",

    // widget string (assets/js/widgets-lab-titration.js)
    "pale pink": "うすい赤桃",

    // widget string (assets/js/widgets-lab-titration.js)
    "Unknown HCl, titrated with 0.1000 mol dm⁻³ NaOH": "未知の HCl を 0.1000 mol dm⁻³ の NaOH で滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "hydrochloric acid, unknown concentration": "塩酸、濃度は未知",

    // widget string (assets/js/widgets-lab-titration.js)
    "NaOH": "NaOH",

    // widget string (assets/js/widgets-lab-titration.js)
    "0.1000 mol dm⁻³ sodium hydroxide": "0.1000 mol dm⁻³ の水酸化ナトリウム",

    // widget string (assets/js/widgets-lab-titration.js)
    "HCl": "HCl",

    // widget string (assets/js/widgets-lab-titration.js)
    "Unknown ethanoic acid, titrated with 0.1000 mol dm⁻³ NaOH": "未知のエタン酸を 0.1000 mol dm⁻³ の NaOH で滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "ethanoic acid, unknown concentration": "エタン酸、濃度は未知",

    // widget string (assets/js/widgets-lab-titration.js)
    "CH₃COOH": "CH₃COOH",

    // widget string (assets/js/widgets-lab-titration.js)
    "Standardise NaOH, titrated with 0.1000 mol dm⁻³ HCl": "NaOH を標定する（0.1000 mol dm⁻³ の HCl で滴定）",

    // widget string (assets/js/widgets-lab-titration.js)
    "sodium hydroxide, unknown concentration": "水酸化ナトリウム、濃度は未知",

    // widget string (assets/js/widgets-lab-titration.js)
    "0.1000 mol dm⁻³ hydrochloric acid": "0.1000 mol dm⁻³ の塩酸",

    // widget string (assets/js/widgets-lab-titration.js)
    "Experiment": "実験",

    // widget string (assets/js/widgets-lab-titration.js)
    "Indicator (3 drops in the flask)": "指示薬（フラスコに 3 滴）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein (colour change at pH 8.3–10.0)": "フェノールフタレイン（pH 8.3–10.0 で変色）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange (colour change at pH 3.1–4.4)": "メチルオレンジ（pH 3.1–4.4 で変色）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Titrant added from the burette": "ビュレットから加えた滴定液",

    // widget string (assets/js/widgets-lab-titration.js)
    "cm³": "cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add 1.00 cm³": "1.00 cm³ 加える",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add 1 drop (0.05 cm³)": "1 滴（0.05 cm³）加える",

    // widget string (assets/js/widgets-lab-titration.js)
    "Record rough titration": "予備滴定を記録",

    // widget string (assets/js/widgets-lab-titration.js)
    "Record accurate titration": "本滴定を記録",

    // widget string (assets/js/widgets-lab-titration.js)
    "Analyse my titres": "滴定値を分析",

    // widget string (assets/js/widgets-lab-titration.js)
    "New run (new flask and new unknown)": "新しい実験（新しいフラスコと新しい未知の溶液）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Burette reading": "ビュレットの読み",

    // widget string (assets/js/widgets-lab-titration.js)
    "Colour in the flask": "フラスコの色",

    // widget string (assets/js/widgets-lab-titration.js)
    "Stop when": "止めるとき",

    // widget string (assets/js/widgets-lab-titration.js)
    "Analysis": "分析",

    // widget string (assets/js/widgets-lab-titration.js)
    "A burette of titrant above a conical flask. The level in the burette falls as titrant is added. The flask shows the colour of the indicator, and the colour is also written beside the drawing.": "三角フラスコの上に、滴定液を入れたビュレットがあります。滴定液を加えると、ビュレットの液面は下がります。フラスコには指示薬の色が出て、その色は図のそばにも文字で書いてあります。",

    // widget string (assets/js/widgets-lab-titration.js)
    "the first pale pink that stays for 30 s": "最初に出た、30 s 消えないうすい赤桃色",

    // widget string (assets/js/widgets-lab-titration.js)
    "the first full orange (not orange-red)": "最初に出た完全なだいだい色（だいだい赤ではない）",

    // widget string (assets/js/widgets-lab-titration.js)
    "the pink just disappears (colourless)": "赤桃色がちょうど消える（無色）",

    // widget string (assets/js/widgets-lab-titration.js)
    "the yellow first turns orange": "黄色が最初にだいだい色になる",

    // widget string (assets/js/widgets-lab-titration.js)
    "{x} cm³": "{x} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "(about 1 drop = 0.05 cm³; slow down near the end point)": "（約 1 滴 = 0.05 cm³。終点の近くではゆっくり）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Press “Analyse my titres” when you have at least two accurate titrations.": "本滴定を 2 回以上行ったら、「滴定値を分析」を押します。",

    // widget string (assets/js/widgets-lab-titration.js)
    "No titrations recorded yet. Do a rough one first, then accurate ones.": "まだ滴定を記録していません。まず予備滴定、次に本滴定を行います。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add some titrant first.": "先に滴定液を少し加えてください。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Raw data: {what} in the flask, {ind}": "生データ：フラスコの {what}、{ind}",

    // widget string (assets/js/widgets-lab-titration.js)
    "Colour at the end": "終点での色",

    // widget string (assets/js/widgets-lab-titration.js)
    "No titrations yet.": "まだ滴定がありません。",

    // widget string (assets/js/widgets-lab-titration.js)
    "accurate {n}": "本滴定 {n}",

    // widget string (assets/js/widgets-lab-titration.js)
    "You need at least two accurate titrations.": "本滴定が 2 回以上必要です。",

    // widget string (assets/js/widgets-lab-titration.js)
    "No two accurate titres agree within 0.10 cm³ yet. Repeat the titration, more slowly near the end point.": "0.10 cm³ 以内で一致する本滴定の滴定値は、まだありません。終点の近くをもっとゆっくり、滴定をくり返しましょう。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Concordant titres (within 0.10 cm³): {g} cm³": "一致した滴定値（0.10 cm³ 以内）：{g} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre = {m} cm³": "平均の滴定値 = {m} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "c({w}) = 0.1000 × {m} ÷ 25.00 = {c} mol dm⁻³": "c({w}) = 0.1000 × {m} ÷ 25.00 = {c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "% uncertainty = 0.10 ÷ {m} × 100 + 0.06 ÷ 25.00 × 100 = {a} % + {b} % = {tot} %": "百分率の不確かさ = 0.10 ÷ {m} × 100 + 0.06 ÷ 25.00 × 100 = {a} % + {b} % = {tot} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "c = {c} ± {u} mol dm⁻³": "c = {c} ± {u} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Prepared (accepted) value = {a} mol dm⁻³, so the % error = {e} %": "調製した（認められた）値 = {a} mol dm⁻³、よって百分率誤差 = {e} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "The % error is larger than the % uncertainty, so random reading error does not explain the difference. Look for a systematic error: is the indicator suitable? Is the end point colour judged correctly?": "百分率誤差が百分率の不確かさより大きいので、読みの偶然誤差では差を説明できません。系統誤差を探しましょう。指示薬は適していますか。終点の色の判断は正しかったですか。",

    // widget string (assets/js/widgets-lab-titration.js)
    "The % error is smaller than the % uncertainty, so your result agrees with the accepted value within the uncertainty of the apparatus.": "百分率誤差が百分率の不確かさより小さいので、結果は、器具の不確かさの範囲で、認められた値と一致しています。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre {m} cm³, c = {c} mol dm⁻³, % error {e} %. Working shown below the table.": "平均の滴定値 {m} cm³、c = {c} mol dm⁻³、百分率誤差 {e} %。計算は表の下に示してあります。",

    // widget string (assets/js/widgets-lab-titration.js)
    "burette holds": "ビュレットの中身",

    // widget string (assets/js/widgets-lab-titration.js)
    "burette reading": "ビュレットの読み",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ pipetted into the flask": "フラスコに入れた 25.00 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "colour of the flask": "フラスコの色",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ HCl, titrated with 0.1000 mol dm⁻³ NaOH": "25.00 cm³ の HCl を 0.1000 mol dm⁻³ の NaOH で滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ ethanoic acid, titrated with 0.1000 mol dm⁻³ NaOH": "25.00 cm³ のエタン酸を 0.1000 mol dm⁻³ の NaOH で滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ ammonia, titrated with 0.1000 mol dm⁻³ HCl": "25.00 cm³ のアンモニアを 0.1000 mol dm⁻³ の HCl で滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "NH₃": "NH₃",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH readings every": "pH を読む間隔",

    // widget string (assets/js/widgets-lab-titration.js)
    "2.0 cm³ throughout": "全体で 2.0 cm³ ごと",

    // widget string (assets/js/widgets-lab-titration.js)
    "1.0 cm³ throughout": "全体で 1.0 cm³ ごと",

    // widget string (assets/js/widgets-lab-titration.js)
    "2 cm³, then every 0.2 cm³ from 22.0 to 28.0 cm³": "2 cm³ ごと、22.0 から 28.0 cm³ は 0.2 cm³ ごと",

    // widget string (assets/js/widgets-lab-titration.js)
    "Indicator to compare": "くらべる指示薬",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange (3.1–4.4)": "メチルオレンジ (3.1–4.4)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein (8.3–10.0)": "フェノールフタレイン (8.3–10.0)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Take the pH readings": "pH を読む",

    // widget string (assets/js/widgets-lab-titration.js)
    "New run": "新しい実験",

    // widget string (assets/js/widgets-lab-titration.js)
    "Equivalence point from your data": "データから求めた当量点",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH at equivalence; steep part ±1 drop": "当量点での pH、急な部分は ±1 滴",

    // widget string (assets/js/widgets-lab-titration.js)
    "End point of the indicator": "指示薬の終点",

    // widget string (assets/js/widgets-lab-titration.js)
    "Is the indicator suitable?": "指示薬は適していますか",

    // widget string (assets/js/widgets-lab-titration.js)
    "{v} ± {h} cm³ (midpoint of the steepest section of the readings)": "{v} ± {h} cm³（読みのいちばん急な部分の中点）",

    // widget string (assets/js/widgets-lab-titration.js)
    "No readings yet. Press “Take the pH readings”.": "まだ読みがありません。「pH を読む」を押してください。",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH {e} at the equivalence point; the curve goes from pH {a} to pH {b} between one drop before and one drop after it": "当量点での pH は {e}。曲線は、当量点の 1 滴前と 1 滴後の間に pH {a} から pH {b} まで変わります",

    // widget string (assets/js/widgets-lab-titration.js)
    "The indicator never changes colour in this titration.": "この滴定では、指示薬は色が変わりません。",

    // widget string (assets/js/widgets-lab-titration.js)
    "No.": "いいえ。",

    // widget string (assets/js/widgets-lab-titration.js)
    "{n} changes colour at {v} cm³, which is {d} cm³ {dir} the equivalence point ({e} cm³)": "{n} は {v} cm³ で色が変わり、当量点（{e} cm³）より {d} cm³ {dir}です",

    // widget string (assets/js/widgets-lab-titration.js)
    "before": "前",

    // widget string (assets/js/widgets-lab-titration.js)
    "after": "後",

    // widget string (assets/js/widgets-lab-titration.js)
    "Yes: the end point is within 0.15 cm³ (3 drops) of the equivalence point, so the titre would be right to within the uncertainty of the burette.": "はい。終点は当量点の 0.15 cm³（3 滴）以内なので、滴定値はビュレットの不確かさの範囲で正しくなります。",

    // widget string (assets/js/widgets-lab-titration.js)
    "No: the end point is {d} cm³ from the equivalence point. The indicator changes colour on a flat part of the curve, not on the vertical section.": "いいえ。終点は当量点から {d} cm³ はなれています。この指示薬は、曲線の垂直な部分ではなく、平らな部分で色が変わります。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Take the readings first.": "先に読みをとってください。",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH readings": "pH の読み",

    // widget string (assets/js/widgets-lab-titration.js)
    "{n} range": "{n} の範囲",

    // widget string (assets/js/widgets-lab-titration.js)
    "equivalence {v} cm³": "当量点 {v} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "end point {v} cm³": "終点 {v} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Graph of pH against volume of titrant added. The readings form a pH curve. Two horizontal lines mark the colour-change range of the chosen indicator, and a vertical line marks the equivalence point found from the readings.": "加えた滴定液の体積に対する pH のグラフ。読みが pH 曲線をつくります。2 本の横線は選んだ指示薬の変色域を表し、縦線は読みから求めた当量点を表します。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Volume of titrant added / cm³": "加えた滴定液の体積 / cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre": "平均の滴定値",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of ONE burette reading": "ビュレットの読み 1 回の不確かさ",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of the pipette": "ホールピペットの不確かさ",

    // widget string (assets/js/widgets-lab-titration.js)
    "Your concentration": "あなたの濃度",

    // widget string (assets/js/widgets-lab-titration.js)
    "mol dm⁻³": "mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Accepted concentration": "認められた濃度",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of the titre (two readings)": "滴定値の不確かさ（2 回の読み）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Percentage uncertainties": "百分率の不確かさ",

    // widget string (assets/js/widgets-lab-titration.js)
    "Conclusion": "結論",

    // widget string (assets/js/widgets-lab-titration.js)
    "Two horizontal bars. The first is the percentage uncertainty of the result and the second is the percentage error of the result. Their lengths can be compared.": "2 本の横棒。1 本目は結果の百分率の不確かさ、2 本目は結果の百分率誤差です。長さをくらべられます。",

    // widget string (assets/js/widgets-lab-titration.js)
    "±{d} cm³": "±{d} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "titre {a} % + pipette {b} % = {c} %": "滴定値 {a} % + ホールピペット {b} % = {c} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "{c} ± {u} mol dm⁻³": "{c} ± {u} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "{e} %": "{e} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "The percentage error is larger than the percentage uncertainty: random reading error does not explain it. Suspect a systematic error.": "百分率誤差が百分率の不確かさより大きいので、読みの偶然誤差では説明できません。系統誤差を疑いましょう。",

    // widget string (assets/js/widgets-lab-titration.js)
    "The percentage error is no larger than the percentage uncertainty: the result agrees with the accepted value within the uncertainty.": "百分率誤差が百分率の不確かさ以下なので、結果は、不確かさの範囲で、認められた値と一致しています。",

    // widget string (assets/js/widgets-lab-titration.js)
    "% uncertainty {x} %": "百分率の不確かさ {x} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "% error {x} %": "百分率誤差 {x} %",

  }
});
