/* lab-equilibrium — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-equilibrium', {
  strings: {

    // page title (browser tab)
    "Lab 14 Le Chatelier's principle and K | IB Chem Lab": "実験 14 ルシャトリエの原理と K | IB Chem Lab",

    // Le Chatelier’s principle and the equilibrium constant > page header > p
    "Lab 14 · Reactivity 2.3": "実験 14 · Reactivity 2.3",

    // Le Chatelier’s principle and the equilibrium constant > page header > h1
    "Le Chatelier’s principle and the equilibrium constant": "ルシャトリエの原理と平衡定数",

    // Le Chatelier’s principle and the equilibrium constant > page header > span
    "How can the extent of a reversible reaction be influenced, and how can we measure the equilibrium constant from a colour?": "可逆反応の進む程度はどうすれば変えられるでしょうか。また、色から平衡定数を測るにはどうすればよいでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "The qualitative investigation (Parts A and B) is SL and HL core: Reactivity 2.3.4. The reaction quotient <i>Q</i>, the ICE table and the colorimetry in Part C are Additional HL (Reactivity 2.3.5 and 2.3.6) and are marked. Tick each item when you can do it without help.": "定性的な調べ（パート A と B）は SL と HL の共通内容（Reactivity 2.3.4）です。反応商 <i>Q</i>、ICE 表、パート C の比色法は Additional HL（Reactivity 2.3.5 と 2.3.6）で、印がついています。助けなしでできるようになったら、項目にチェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "Plan a qualitative investigation of an equilibrium: name the independent, dependent and controlled variables, and give real safety precautions.": "平衡の定性的な調べを計画する：独立変数、従属変数、制御変数を挙げ、実際に必要な安全上の注意を述べる。",

    // What you need to be able to do > checklist > span
    "Predict how the position of equilibrium shifts when a concentration or the temperature changes, and say what happens to the colour.": "濃度や温度を変えたとき、平衡の位置がどちらに移動するかを予想し、色がどうなるかを述べる。",

    // What you need to be able to do > checklist > span
    "Explain each shift with Le Châtelier’s principle, including the effect of a precipitate that removes an ion.": "イオンを取り除く沈殿の影響も含めて、それぞれの移動をルシャトリエの原理で説明する。",

    // What you need to be able to do > checklist > span
    "State which change alters the value of <i>K</i> (temperature only) and use the colour change to decide whether the forward reaction is exothermic or endothermic.": "<i>K</i> の値を変える変化は何か（温度のみ）を述べ、色の変化から正反応が発熱反応か吸熱反応かを判断する。",

    // What you need to be able to do > checklist > span
    "Record observations as a table of the change made, the colour before and after, and the shift.": "観察結果を、加えた変化、変化の前後の色、移動の向きの表として記録する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate <i>Q</i> just after a disturbance and compare it with <i>K</i> to give the direction of net reaction.": "妨害の直後の <i>Q</i> を計算し、<i>K</i> と比べて、正味の反応の向きを答える。",

    // What you need to be able to do > checklist > Additional HL > span
    "Make a calibration graph for a coloured complex, using a large excess of one reagent so that the other is used up.": "一方の試薬を大過剰にして、もう一方を使い切るようにし、有色の錯体の検量線をつくる。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use an ICE table with the absorbance data to find the equilibrium concentrations and <i>K</i><sub>c</sub>.": "吸光度のデータと ICE 表を使って、平衡濃度と <i>K</i><sub>c</sub> を求める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Propagate the uncertainties into <i>K</i><sub>c</sub>, and decide whether the percentage error is larger than the percentage uncertainty.": "不確かさを <i>K</i><sub>c</sub> に伝播させ、百分率誤差が百分率の不確かさより大きいかどうかを判断する。",

    // What you need to be able to do > checklist > span
    "Identify systematic and random errors in these methods and suggest realistic improvements.": "これらの方法での系統誤差と偶然誤差を見つけ、現実的な改善案を挙げる。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背景にある化学",

    // The chemistry behind it > p
    "Two reversible reactions give colour changes that you can see. In the first, the pale yellow hexaaqua iron(III) ion and thiocyanate ions make a deep red complex ion.": "目に見える色の変化を示す可逆反応が 2 つあります。1 つ目は、淡黄色のヘキサアクア鉄(III)イオンとチオシアン酸イオンが、濃い赤色の錯イオンをつくる反応です。",

    // The chemistry behind it > equation > dt
    "Fe<sup>3+</sup>": "Fe<sup>3+</sup>",

    // The chemistry behind it > equation > dd
    "pale yellow in dilute solution": "希薄な溶液では淡黄色",

    // The chemistry behind it > equation > dt
    "[Fe(SCN)]<sup>2+</sup>": "[Fe(SCN)]<sup>2+</sup>",

    // The chemistry behind it > equation > dd
    // widget string (assets/js/widgets-lab-equilibrium.js)
    "red": "赤色",

    // The chemistry behind it > p
    "In the second, the pink hexaaquacobalt(II) ion changes into a blue chloride complex when there is plenty of chloride ion. This is the same system as on the <a href=\"../topics/r2-3.html#le-chatelier\">topic page</a>.": "2 つ目は、ピンク色のヘキサアクアコバルト(II)イオンが、塩化物イオンが多いときに青色の塩化物錯体に変わる反応です。これは<a href=\"../topics/r2-3.html#le-chatelier\">トピックのページ</a>と同じ系です。",

    // The chemistry behind it > equation > dt
    "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>": "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>",

    // The chemistry behind it > equation > dd
    // widget string (assets/js/widgets-lab-equilibrium.js)
    "pink": "ピンク色",

    // The chemistry behind it > equation > dt
    "[CoCl<sub>4</sub>]<sup>2−</sup>": "[CoCl<sub>4</sub>]<sup>2−</sup>",

    // The chemistry behind it > equation > dd
    // widget string (assets/js/widgets-lab-equilibrium.js)
    "blue": "青色",

    // The chemistry behind it > p
    "Because the colours are so different, a change in the <em>position of equilibrium</em> can be seen as a change of colour. A tube that deepens in red has more of the complex; a tube that fades has less.": "色がこれほど違うので、<em>平衡の位置</em>の変化は色の変化として見えます。赤色が濃くなる試験管は錯体が増えていて、色がうすくなる試験管は錯体が減っています。",

    // The chemistry behind it > key idea > p
    "<dfn data-def=\"If a system at equilibrium is subjected to a change, the position of equilibrium shifts in the direction that partially counteracts the change.\">Le Châtelier’s principle</dfn>: when a change is made to a system at equilibrium, the position of equilibrium shifts so as to partly oppose the change. Only a change of temperature alters the value of <i>K</i>.": "<dfn data-def=\"平衡にある系に変化を加えると、平衡の位置は、その変化を部分的に打ち消す向きに移動する。\">ルシャトリエの原理 <span class=\"en-term\">(Le Châtelier’s principle)</span></dfn>：平衡にある系に変化を加えると、平衡の位置は、その変化を部分的に弱める向きに移動します。<i>K</i> の値を変えるのは温度の変化だけです。",

    // The chemistry behind it > key idea > data-def attribute
    "If a system at equilibrium is subjected to a change, the position of equilibrium shifts in the direction that partially counteracts the change.": "平衡にある系に変化を加えると、平衡の位置は、その変化を部分的に打ち消す向きに移動する。",

    // The chemistry behind it > li
    "<strong>Adding a reactant</strong> (or removing a product) shifts the position to the right. Removing a reactant, for example by precipitating it, shifts the position to the left.": "<strong>反応物を加える</strong>（または生成物を取り除く）と、平衡の位置は右に移動します。反応物を、たとえば沈殿させて取り除くと、平衡の位置は左に移動します。",

    // The chemistry behind it > li
    "<strong>Raising the temperature</strong> favours the endothermic direction; lowering it favours the exothermic direction. <i>K</i> changes, because it depends on temperature.": "<strong>温度を上げる</strong>と吸熱の向きが有利になり、温度を下げると発熱の向きが有利になります。温度に依存する <i>K</i> が変わります。",

    // The chemistry behind it > li
    "<strong>Diluting</strong> lowers all the concentrations. The side with more dissolved particles is favoured.": "<strong>うすめる</strong>と、すべての濃度が下がります。溶けている粒子の数が多い側が有利になります。",

    // The chemistry behind it > p
    "The full story is in <a href=\"../topics/r2-3.html#le-chatelier\">Le Châtelier’s principle</a> and, for the equilibrium law, <a href=\"../topics/r2-3.html\">Reactivity 2.3</a>.": "くわしくは、<a href=\"../topics/r2-3.html#le-chatelier\">ルシャトリエの原理</a>と、平衡の法則については <a href=\"../topics/r2-3.html\">Reactivity 2.3</a> を見てください。",

    // The chemistry behind it > Additional HL > h3
    "Q and K": "Q と K",

    // The chemistry behind it > Additional HL > p
    "Straight after a disturbance the mixture is no longer at equilibrium. The <dfn data-def=\"The equilibrium expression evaluated with the concentrations at any moment, not only at equilibrium.\">reaction quotient</dfn>, <i>Q</i>, uses the same expression as <i>K</i> with the concentrations at that moment.": "変化を加えた直後の混合物は、もう平衡にありません。<dfn data-def=\"ある時点の濃度を使って計算した平衡の式の値。平衡時の濃度だけでなく、どの時点の濃度でもよい。\">反応商 <span class=\"en-term\">(reaction quotient)</span></dfn> <i>Q</i> は、<i>K</i> と同じ式に、その時点の濃度を入れたものです。",

    // The chemistry behind it > Additional HL > data-def attribute
    "The equilibrium expression evaluated with the concentrations at any moment, not only at equilibrium.": "ある時点の濃度を使って計算した平衡の式の値。平衡時の濃度だけでなく、どの時点の濃度でもよい。",

    // The chemistry behind it > equation > Additional HL > dd
    "net reaction goes to the right (forward)": "正味の反応は右（正反応）に進む",

    // The chemistry behind it > equation > Additional HL > dd
    "the system is at equilibrium": "系は平衡にある",

    // The chemistry behind it > equation > Additional HL > dd
    "net reaction goes to the left (reverse)": "正味の反応は左（逆反応）に進む",

    // The chemistry behind it > Additional HL > p
    "Adding Fe<sup>3+</sup> makes the denominator bigger, so <i>Q</i> &lt; <i>K</i> and the forward reaction runs. Removing SCN<sup>−</sup> makes the denominator smaller, so <i>Q</i> &gt; <i>K</i> and the reverse reaction runs. Le Châtelier’s principle gives the same answers: <i>Q</i> against <i>K</i> is the quantitative version.": "Fe<sup>3+</sup> を加えると分母が大きくなるので <i>Q</i> &lt; <i>K</i> となり、正反応が進みます。SCN<sup>−</sup> を取り除くと分母が小さくなるので <i>Q</i> &gt; <i>K</i> となり、逆反応が進みます。ルシャトリエの原理も同じ答えを出します。<i>Q</i> と <i>K</i> の比較は、その定量的な版です。",

    // The chemistry behind it > Additional HL > p
    "The equilibrium constant can also be found from experiment. The complex is the only coloured species that matters, so its concentration at equilibrium can be read from the absorbance of the solution in a colorimeter. An ICE table then gives the other concentrations and <i>K</i><sub>c</sub>.": "平衡定数は実験からも求められます。問題になる有色の化学種は錯体だけなので、平衡時のその濃度は、比色計で溶液の吸光度を読めば分かります。その後、ICE 表から他の濃度と <i>K</i><sub>c</sub> が求められます。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、変数、安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to investigate how changes in concentration and temperature shift the position of two equilibria, to explain the observations with Le Châtelier’s principle, and (HL) to determine <i>K</i><sub>c</sub> for the iron(III) thiocyanate equilibrium from absorbance measurements.": "<strong>目的：</strong>濃度と温度の変化が 2 つの平衡の位置をどう移動させるかを調べ、観察結果をルシャトリエの原理で説明すること。さらに（HL）吸光度の測定から、チオシアン酸鉄(III)の平衡の <i>K</i><sub>c</sub> を求めること。",

    // Aim, variables and safety > table > caption
    "Variables": "変数",

    // Aim, variables and safety > table > th
    "Type": "種類",

    // Aim, variables and safety > table > th
    "Parts A and B: qualitative tests": "パート A と B：定性的な試験",

    // Aim, variables and safety > table > Additional HL > th
    "Part C (HL): colorimetry": "パート C（HL）：比色法",

    // Aim, variables and safety > table > th
    "Independent": "独立変数",

    // Aim, variables and safety > table > td
    "the disturbance made to the tube (reagent added, or temperature)": "試験管に加える妨害（加える試薬、または温度）",

    // Aim, variables and safety > table > Additional HL > td
    "the starting concentration of SCN<sup>−</sup> (calibration) and of Fe<sup>3+</sup> (mixtures)": "SCN<sup>−</sup>（検量線）と Fe<sup>3+</sup>（混合物）の最初の濃度",

    // Aim, variables and safety > table > th
    "Dependent": "従属変数",

    // Aim, variables and safety > table > td
    "the colour of the solution, and so the position of equilibrium": "溶液の色、つまり平衡の位置",

    // Aim, variables and safety > table > Additional HL > td
    "the absorbance of the solution at one wavelength": "1 つの波長での溶液の吸光度",

    // Aim, variables and safety > table > th
    "Controlled": "制御変数",

    // Aim, variables and safety > table > td
    "the volume and composition of the starting mixture; the same volume of each reagent; a white background and the same lighting; the same time left to reach equilibrium": "最初の混合物の体積と組成、各試薬の同じ体積、白い背景と同じ照明、平衡に達するまで置く同じ時間",

    // Aim, variables and safety > table > Additional HL > td
    "the same filter and cuvette; the temperature (25 °C); the total volume (10.00 cm<sup>3</sup>) and acid concentration; zeroing with the right blank each time": "同じフィルターとキュベット、温度（25 °C）、全体の体積（10.00 cm<sup>3</sup>）と酸の濃度、毎回適切なブランクでゼロ合わせをすること",

    // Aim, variables and safety > h3
    "Equipment": "器具",

    // Aim, variables and safety > li
    "Test tubes in a rack, a white tile or sheet of paper as background, droppers or 1 cm<sup>3</sup> graduated pipettes, a thermometer": "試験管立てに立てた試験管、背景用の白いタイルまたは紙、スポイトまたは 1 cm<sup>3</sup> の目盛つきピペット、温度計",

    // Aim, variables and safety > li
    "Water baths at about 50 °C and 80 °C (a kettle and beakers), and an ice–water bath": "約 50 °C と 80 °C の湯浴（電気ケトルとビーカー）、および氷水浴",

    // Aim, variables and safety > li
    "Iron(III) nitrate solution, 0.0200 mol dm<sup>−3</sup> (in 0.1 mol dm<sup>−3</sup> nitric acid), and a stronger one, 0.100 mol dm<sup>−3</sup>; potassium thiocyanate solutions, 0.00200 and 0.0100 mol dm<sup>−3</sup>; silver nitrate, 0.00500 mol dm<sup>−3</sup>; sodium hydroxide, 1.00 mol dm<sup>−3</sup>": "硝酸鉄(III)水溶液 0.0200 mol dm<sup>−3</sup>（0.1 mol dm<sup>−3</sup> の硝酸中）と、より濃いもの 0.100 mol dm<sup>−3</sup>、チオシアン酸カリウム水溶液 0.00200 と 0.0100 mol dm<sup>−3</sup>、硝酸銀 0.00500 mol dm<sup>−3</sup>、水酸化ナトリウム 1.00 mol dm<sup>−3</sup>",

    // Aim, variables and safety > li
    "A violet solution of cobalt(II) chloride (about 0.02 mol dm<sup>−3</sup>) in 2 mol dm<sup>−3</sup> chloride; concentrated hydrochloric acid; silver nitrate, 2.0 mol dm<sup>−3</sup> (all dispensed by your teacher)": "2 mol dm<sup>−3</sup> の塩化物イオンを含む、塩化コバルト(II)の紫色の溶液（約 0.02 mol dm<sup>−3</sup>）、濃塩酸、硝酸銀 2.0 mol dm<sup>−3</sup>（すべて先生が分注します）",

    // Aim, variables and safety > li
    "<span data-level=\"ahl\" data-no-badge=\"\">HL: colorimeter with a blue filter (about 450 nm) and 1.00 cm cuvettes, a burette, a 1 cm<sup>3</sup> graduated pipette, 10.00 cm<sup>3</sup> volumetric flasks, 0.100 mol dm<sup>−3</sup> nitric acid</span>": "<span data-level=\"ahl\" data-no-badge=\"\">HL：青色フィルター（約 450 nm）つきの比色計と 1.00 cm のキュベット、ビュレット、1 cm<sup>3</sup> の目盛つきピペット、10.00 cm<sup>3</sup> のメスフラスコ、0.100 mol dm<sup>−3</sup> の硝酸</span>",

    // Aim, variables and safety > p
    "Wear eye protection throughout. <b>Concentrated hydrochloric acid</b> is corrosive and its fumes irritate the lungs: use it only in a fume cupboard, one or two drops at a time, and wear gloves.": "実験中はずっと保護眼鏡をかけます。<b>濃塩酸</b>は腐食性があり、その蒸気は肺を刺激します。ドラフト内でのみ、1 回に 1 滴か 2 滴ずつ使い、手袋をつけます。",

    // Aim, variables and safety > p
    "<b>Cobalt(II) chloride</b> is toxic if swallowed, can cause an allergic skin reaction and may cause cancer if inhaled. Use only the solution, avoid skin contact, and wash your hands afterwards. <b>Silver nitrate</b> stains skin black; the 0.00500 mol dm<sup>−3</sup> solution irritates the eyes and skin, but the 2.0 mol dm<sup>−3</sup> solution is corrosive and oxidising, so wear gloves. <b>Sodium hydroxide</b> solution (1.00 mol dm<sup>−3</sup>) is corrosive to the eyes and skin: wear gloves. <b>Potassium thiocyanate</b> is harmful if swallowed, and it gives off toxic gases with strong acid: never pour thiocyanate waste into a container that holds acid.": "<b>塩化コバルト(II)</b>は、飲み込むと有毒で、アレルギー性の皮膚反応を起こすことがあり、吸い込むと発がんのおそれがあります。溶液だけを使い、皮膚につけないようにして、使用後は手を洗います。<b>硝酸銀</b>は皮膚を黒く染めます。0.00500 mol dm<sup>−3</sup> の溶液は目や皮膚を刺激しますが、2.0 mol dm<sup>−3</sup> の溶液は腐食性と酸化性があるので、手袋をつけます。<b>水酸化ナトリウム</b>水溶液（1.00 mol dm<sup>−3</sup>）は目や皮膚に対して腐食性があるので、手袋をつけます。<b>チオシアン酸カリウム</b>は飲み込むと有害で、強い酸と反応して有毒な気体を出します。チオシアン酸の廃液を、酸の入った容器に決して流し込まないでください。",

    // Aim, variables and safety > p
    "Hot water baths (up to 80 °C) can scald. Warm tubes in the bath in a rack or with a holder; do not heat the tubes over a flame. Put cobalt and silver waste in the labelled waste container, not down the sink.": "湯浴（80 °C まで）はやけどのおそれがあります。試験管は、試験管立てに立てるか、ホルダーで持って湯浴で温めます。炎の上で試験管を加熱してはいけません。コバルトと銀の廃液は、ラベルのついた廃液容器に入れ、流しに捨てません。",

    // Method > data-toc attribute
    // Method > h2
    "Method": "方法",

    // Method > h3
    "Part A: iron(III) thiocyanate": "パート A：チオシアン酸鉄(III)",

    // Method > li
    "Mix 5.0 cm<sup>3</sup> of 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup> with 5.0 cm<sup>3</sup> of 0.00200 mol dm<sup>−3</sup> SCN<sup>−</sup> in a test tube. Record the colour against a white background. <em>Why:</em> this is the control tube you compare everything with.": "試験管に、0.0200 mol dm<sup>−3</sup> の Fe<sup>3+</sup> 5.0 cm<sup>3</sup> と 0.00200 mol dm<sup>−3</sup> の SCN<sup>−</sup> 5.0 cm<sup>3</sup> を混ぜます。白い背景の前で色を記録します。<em>理由：</em>これは、すべてをくらべる基準になる対照の試験管です。",

    // Method > li
    "Make the same 10 cm<sup>3</sup> mixture in eight tubes in all. Keep one unchanged as a colour reference.": "同じ 10 cm<sup>3</sup> の混合物を、全部で 8 本の試験管につくります。1 本はそのまま、色の基準にします。",

    // Method > li
    "Add, one change per tube, 1 cm<sup>3</sup> of Fe<sup>3+</sup> (0.100 mol dm<sup>−3</sup>); 1 cm<sup>3</sup> of SCN<sup>−</sup> (0.0100 mol dm<sup>−3</sup>); 1 cm<sup>3</sup> of Ag<sup>+</sup> (0.00500 mol dm<sup>−3</sup>); 1 cm<sup>3</sup> of OH<sup>−</sup> (1.00 mol dm<sup>−3</sup>); and 4 cm<sup>3</sup> of water. <em>Why:</em> one change at a time. The four reagent tubes each get the same volume (1 cm<sup>3</sup>); the 4 cm<sup>3</sup> of water shows how much fading is only dilution.": "試験管ごとに 1 つずつ変化を加えます。Fe<sup>3+</sup>（0.100 mol dm<sup>−3</sup>）1 cm<sup>3</sup>、SCN<sup>−</sup>（0.0100 mol dm<sup>−3</sup>）1 cm<sup>3</sup>、Ag<sup>+</sup>（0.00500 mol dm<sup>−3</sup>）1 cm<sup>3</sup>、OH<sup>−</sup>（1.00 mol dm<sup>−3</sup>）1 cm<sup>3</sup>、そして水 4 cm<sup>3</sup> です。<em>理由：</em>一度に 1 つだけ変えるためです。4 本の試薬の試験管には、どれも同じ体積（1 cm<sup>3</sup>）を加えます。水 4 cm<sup>3</sup> の試験管は、うすまっただけでどれだけ色が消えるかを示します。",

    // Method > li
    "Mix gently, wait about 30 s, and compare each tube with the reference. Record the colour and any precipitate.": "静かに混ぜて約 30 s 待ち、それぞれの試験管を基準とくらべます。色と、沈殿があればそれも記録します。",

    // Method > li
    "Warm one tube in the 50 °C bath and cool another in the ice bath, for 2 min each. Compare with the reference at room temperature.": "1 本の試験管を 50 °C の湯浴で温め、もう 1 本を氷浴で冷やします。それぞれ 2 min です。室温の基準とくらべます。",

    // Method > h3
    "Part B: cobalt(II) chloride": "パート B：塩化コバルト(II)",

    // Method > li
    "Pour 10 cm<sup>3</sup> of the violet cobalt solution into each of four tubes. Keep one as a reference.": "紫色のコバルト溶液 10 cm<sup>3</sup> を、4 本の試験管にそれぞれ入れます。1 本は基準にしておきます。",

    // Method > li
    "In a fume cupboard add 1 cm<sup>3</sup> of concentrated hydrochloric acid to one tube; add 1 cm<sup>3</sup> of 2.0 mol dm<sup>−3</sup> silver nitrate to another; add 4 cm<sup>3</sup> of water to a third. Mix and compare each with the reference.": "ドラフト内で、1 本の試験管に濃塩酸 1 cm<sup>3</sup> を加えます。別の 1 本に 2.0 mol dm<sup>−3</sup> の硝酸銀 1 cm<sup>3</sup> を加え、3 本目に水 4 cm<sup>3</sup> を加えます。混ぜて、それぞれを基準とくらべます。",

    // Method > li
    "Warm a further tube in the 80 °C bath and cool another in ice, for 2 min each. <em>Why:</em> the temperature is changed without adding anything, so the concentrations do not change and any colour change is a change of <i>K</i>.": "さらに 1 本の試験管を 80 °C の湯浴で温め、もう 1 本を氷で冷やします。それぞれ 2 min です。<em>理由：</em>何も加えずに温度だけを変えるので濃度は変わらず、色の変化があれば、それは <i>K</i> の変化によるものです。",

    // Method > Additional HL > h3
    "Part C (HL): finding <i>K</i><sub>c</sub> by colorimetry": "パート C（HL）：比色法による <i>K</i><sub>c</sub> の測定",

    // Method > Additional HL > li
    "<strong>Calibration.</strong> Make five standards. Each contains 5.00 cm<sup>3</sup> of 0.400 mol dm<sup>−3</sup> Fe<sup>3+</sup> (in 0.1 mol dm<sup>−3</sup> HNO<sub>3</sub>) and 0.20, 0.40, 0.60, 0.80 or 1.00 cm<sup>3</sup> of 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup>, made up to 10.00 cm<sup>3</sup> with the acid. <em>Why:</em> with such a large excess of Fe<sup>3+</sup> almost all the SCN<sup>−</sup> is converted, so [[Fe(SCN)]<sup>2+</sup>] is very close to the starting [SCN<sup>−</sup>].": "<strong>検量線。</strong>5 つの標準溶液をつくります。どれも、0.400 mol dm<sup>−3</sup> の Fe<sup>3+</sup>（0.1 mol dm<sup>−3</sup> の HNO<sub>3</sub> 中）5.00 cm<sup>3</sup> と、2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> の SCN<sup>−</sup> を 0.20、0.40、0.60、0.80 または 1.00 cm<sup>3</sup> 含み、その酸で 10.00 cm<sup>3</sup> にします。<em>理由：</em>Fe<sup>3+</sup> がこれほど大過剰だと、SCN<sup>−</sup> のほとんどが錯体に変わるので、[[Fe(SCN)]<sup>2+</sup>] は最初の [SCN<sup>−</sup>] にきわめて近くなります。",

    // Method > Additional HL > li
    "Zero the colorimeter with a blank that has the same Fe<sup>3+</sup> and acid but no SCN<sup>−</sup>. Measure the absorbance of each standard and plot absorbance against starting [SCN<sup>−</sup>].": "SCN<sup>−</sup> を除いて、Fe<sup>3+</sup> と酸は同じにしたブランクで、比色計のゼロ合わせをします。各標準溶液の吸光度を測り、吸光度を最初の [SCN<sup>−</sup>] に対してプロットします。",

    // Method > Additional HL > li
    "<strong>Mixtures.</strong> Make five more tubes, each with 1.00 cm<sup>3</sup> of 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup> and 1.00, 2.00, 3.00, 4.00 or 5.00 cm<sup>3</sup> of 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup>, made up to 10.00 cm<sup>3</sup> with the acid. Leave them at 25 °C for 10 min, zero with a matching blank for each, and read the absorbance. <em>Why:</em> here Fe<sup>3+</sup> is not in huge excess, so there is a real equilibrium mixture.": "<strong>混合物。</strong>さらに 5 本の試験管をつくります。どれも 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> の SCN<sup>−</sup> 1.00 cm<sup>3</sup> と、0.0200 mol dm<sup>−3</sup> の Fe<sup>3+</sup> を 1.00、2.00、3.00、4.00 または 5.00 cm<sup>3</sup> 含み、酸で 10.00 cm<sup>3</sup> にします。25 °C で 10 min 置き、試験管ごとにそれに合ったブランクでゼロ合わせをして、吸光度を読みます。<em>理由：</em>ここでは Fe<sup>3+</sup> が大過剰ではないので、本物の平衡混合物になります。",

    // Method > Additional HL > li
    "Use the calibration line to turn each absorbance into the equilibrium [[Fe(SCN)]<sup>2+</sup>], then use an ICE table to find the other two concentrations and <i>K</i><sub>c</sub>.": "検量線を使って各吸光度を平衡時の [[Fe(SCN)]<sup>2+</sup>] に変換し、次に ICE 表を使って、他の 2 つの濃度と <i>K</i><sub>c</sub> を求めます。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "実験をする",

    // Run the experiment > h3
    "Parts A and B: disturb the equilibrium": "パート A と B：平衡に妨害を加える",

    // Run the experiment > p
    "Choose a system, a disturbance and an amount. Say what you expect, then press “Apply the change”. The three tubes show the mixture before the change, just after the change (before it has had time to shift) and at the new equilibrium. The colour is also written in words and the graph shows the concentrations against time. Change the tube again to build up a log.": "系、妨害、量を選びます。何が起こると思うかを考えてから、「変化を加える」を押します。3 本の試験管は、変化の前の混合物、変化の直後（まだ移動する時間がたっていない状態）、そして新しい平衡の混合物を示します。色は言葉でも書かれ、グラフは濃度を時間に対して示します。同じ試験管にもう一度変化を加えると、記録が増えていきます。",

    // Run the experiment > widget > data-title attribute
    "Disturbing an equilibrium": "平衡を乱す",

    // Run the experiment > widget > figcaption
    "The solution colours in the drawing are computed from the concentrations in the tube, with made-up absorptivities that give the familiar hues; they are an approximation of what you would see. Each run gives a slightly different value of <i>K</i>, as in a real sample. The graph’s sloping part is drawn with an illustrative time constant: both equilibria in real tubes settle in seconds. The model uses illustrative enthalpy changes of −20 kJ mol<sup>−1</sup> (iron) and +50 kJ mol<sup>−1</sup> (cobalt); they are not data-booklet values.": "図の溶液の色は、試験管の中の濃度から、見慣れた色合いになるようにつくった吸光係数を使って計算したものです。実際に見える色の近似です。実際の試料と同じように、実行するたびに <i>K</i> の値が少しずつ変わります。グラフの傾いた部分は、説明用の時定数で描いています。実際の試験管では、どちらの平衡も数秒で落ち着きます。このモデルは、説明用のエンタルピー変化として −20 kJ mol<sup>−1</sup>（鉄）と +50 kJ mol<sup>−1</sup>（コバルト）を使っています。データブックの値ではありません。",

    // Run the experiment > h3
    "Runs to try": "試してみよう",

    // Run the experiment > li
    "Iron system. Predict, then add Fe<sup>3+</sup>. Repeat with SCN<sup>−</sup>. Both shift the same way. Why?": "鉄の系。まず予想してから Fe<sup>3+</sup> を加えます。次に SCN<sup>−</sup> でもくり返します。どちらも同じ向きに移動します。なぜでしょうか。",

    // Run the experiment > li
    "Add Ag<sup>+</sup>, then OH<sup>−</sup>. Neither is in the equation, yet the red colour fades. Which species does each remove?": "Ag<sup>+</sup> を加え、次に OH<sup>−</sup> を加えます。どちらも反応式にはありませんが、赤色がうすくなります。それぞれが取り除く化学種は何でしょうか。",

    // Run the experiment > li
    "Add water. The colour fades. How much of that is only dilution? Compare with the “much paler” or “paler” wording and with the sloping part of the graph.": "水を加えます。色がうすくなります。そのうち、うすまっただけによる分はどれだけでしょうか。「前よりずっとうすい」や「前よりうすい」という表現、およびグラフの傾いた部分とくらべてみましょう。",

    // Run the experiment > li
    "Warm to 75 °C, then cool to 5 °C. Does <i>K</i> change? Is the forward reaction exothermic or endothermic?": "75 °C に温め、次に 5 °C に冷やします。<i>K</i> は変わるでしょうか。正反応は発熱反応でしょうか、吸熱反応でしょうか。",

    // Run the experiment > li
    "Cobalt system. Add Cl<sup>−</sup>, Ag<sup>+</sup> and water to a fresh tube, one at a time. Then heat and cool a fresh tube. Which direction is endothermic?": "コバルトの系。新しい試験管に、Cl<sup>−</sup>、Ag<sup>+</sup>、水を 1 つずつ加えます。次に、新しい試験管を温め、冷やします。吸熱なのはどちらの向きでしょうか。",

    // Run the experiment > key idea > p
    "Adding a reagent can change the colour in two ways: by shifting the equilibrium and by diluting the mixture. The shift is what Le Châtelier’s principle predicts. The final colour of a diluted mixture is paler than it was before even when the shift is to the right. Look at the direction, not only at the depth of colour.": "試薬を加えると、色は 2 通りの理由で変わることがあります。平衡が移動すること、そして混合物がうすまることです。移動は、ルシャトリエの原理が予測するものです。平衡が右に移動する場合でも、うすめた混合物の最終的な色は、前よりうすくなります。色の濃さだけでなく、向きに注目しましょう。",

    // Run the experiment > Additional HL > h3
    "Q against K": "Q と K の比較",

    // Run the experiment > Additional HL > p
    "Set concentrations and a temperature and see which way the net reaction goes. Start with the equilibrium values from the rig, then change one slider as if a reagent had just been added.": "濃度と温度を設定して、正味の反応がどちらに進むかを見ます。まず装置の平衡の値から始め、試薬を加えたばかりのつもりで、スライダーを 1 つ変えてみましょう。",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Q against K for the iron(III) thiocyanate system": "チオシアン酸鉄(III)の系での Q と K の比較",

    // Run the experiment > widget > Additional HL > figcaption
    "K is 1.4 × 10<sup>2</sup> at 25 °C (a textbook value) and changes with temperature using an illustrative enthalpy change of −20 kJ mol<sup>−1</sup>. The scale is logarithmic.": "K は 25 °C で 1.4 × 10<sup>2</sup>（教科書の値）で、説明用のエンタルピー変化 −20 kJ mol<sup>−1</sup> を使って温度とともに変わります。目盛りは対数です。",

    // Run the experiment > Additional HL > h3
    "Part C: colorimetry and <i>K</i><sub>c</sub>": "パート C：比色法と <i>K</i><sub>c</sub>",

    // Run the experiment > Additional HL > p
    "Measure the calibration standards, then the five mixtures. Draw the best-fit line and show the working. Try the other filters, and try zeroing with distilled water to see what goes wrong. A reading above 1.0 is marked, because colorimeters are not reliable there.": "検量用の標準溶液を測り、次に 5 つの混合物を測ります。最もよく合う直線を引いて、計算を示します。ほかのフィルターも試し、また蒸留水でゼロ合わせをして、何がうまくいかなくなるかを見てみましょう。1.0 を超える読みには印がつきます。比色計は、その範囲では信頼できないからです。",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Calibration and Kc by colorimetry": "比色法による検量線と Kc",

    // Run the experiment > widget > Additional HL > figcaption
    "The colorimeter model gives absorbance proportional to the concentration of the complex, at a path length of 1.00 cm, with random noise and a small contribution from the Fe<sup>3+</sup> itself. The molar absorptivity at 447 nm is 4.7 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup> cm<sup>−1</sup> (a textbook-level value); at the other filters the values are model values. Each run uses a slightly different true <i>K</i>, and the pipettes deliver slightly different volumes.": "比色計のモデルでは、吸光度は、光路長 1.00 cm で錯体の濃度に比例し、ランダムなノイズと、Fe<sup>3+</sup> 自身によるわずかな寄与があります。447 nm でのモル吸光係数は 4.7 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup> cm<sup>−1</sup>（教科書レベルの値）で、ほかのフィルターでの値はモデル上の値です。実行するたびに真の <i>K</i> が少しずつ違い、ピペットが分注する体積も少しずつ違います。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "データの処理",

    // Processing the data > worked example > h3
    "Predicting and explaining a shift": "移動を予測して説明する",

    // Processing the data > worked example > p
    "A student adds a few drops of silver nitrate to a red equilibrium mixture of Fe<sup>3+</sup>, SCN<sup>−</sup> and [Fe(SCN)]<sup>2+</sup>. A white precipitate forms and the solution turns pale orange. Explain the observations.": "生徒が、Fe<sup>3+</sup>、SCN<sup>−</sup>、[Fe(SCN)]<sup>2+</sup> の赤色の平衡混合物に、硝酸銀を数滴加えます。白い沈殿ができ、溶液は淡い橙色になります。観察結果を説明しなさい。",

    // Processing the data > worked example > data-title attribute
    "Say what the added ion does": "加えたイオンの働きを述べる",

    // Processing the data > worked example > p
    "Silver ions are not in the equilibrium, so look for a reaction with one of the species that is.": "銀イオンは平衡に含まれていないので、平衡にある化学種のどれかと起こる反応を探します。",

    // Processing the data > worked example > data-title attribute
    "State the change to the equilibrium": "平衡に起こる変化を述べる",

    // Processing the data > worked example > p
    "The precipitate is the white solid you see, and it removes one reactant from the solution.": "沈殿は目に見える白い固体で、溶液から反応物の 1 つを取り除きます。",

    // Processing the data > worked example > maths line
    "[SCN<sup>−</sup>] decreases": "[SCN<sup>−</sup>] が減少する",

    // Processing the data > worked example > data-title attribute
    "Apply Le Châtelier": "ルシャトリエの原理を使う",

    // Processing the data > worked example > p
    "The system opposes the change by making more of what was removed. That is the reverse reaction.": "系は、取り除かれたものをふやすことで、その変化を打ち消そうとします。それは逆反応です。",

    // Processing the data > worked example > maths line
    "position shifts to the left: [Fe(SCN)]<sup>2+</sup> → Fe<sup>3+</sup> + SCN<sup>−</sup>": "平衡の位置は左に移動する：[Fe(SCN)]<sup>2+</sup> → Fe<sup>3+</sup> + SCN<sup>−</sup>",

    // Processing the data > worked example > data-title attribute
    "Link to the observation and to K": "観察結果と K に結びつける",

    // Processing the data > worked example > p
    "Less red complex means a paler colour. Only temperature changes <i>K</i>.": "赤色の錯体が減るので、色はうすくなります。<i>K</i> を変えるのは温度だけです。",

    // Processing the data > worked example > maths line
    "colour fades to pale orange; <i>K</i> unchanged": "色がうすくなって淡い橙色になる、<i>K</i> は変わらない",

    // Processing the data > worked example > p
    "Ag<sup>+</sup> removes SCN<sup>−</sup> as AgSCN. The position shifts to the left, so there is less [Fe(SCN)]<sup>2+</sup> and the colour fades. <i>K</i> is unchanged because the temperature is the same.": "Ag<sup>+</sup> は SCN<sup>−</sup> を AgSCN として取り除きます。平衡の位置は左に移動するので、[Fe(SCN)]<sup>2+</sup> が減り、色がうすくなります。温度が同じなので、<i>K</i> は変わりません。",

    // Processing the data > try it > p
    "For Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq) ⇌ [Fe(SCN)]<sup>2+</sup>(aq), <i>K</i> = 1.4 × 10<sup>2</sup> at 25 °C. Calculate <i>K</i> for [Fe(SCN)]<sup>2+</sup>(aq) ⇌ Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq) at the same temperature.": "Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq) ⇌ [Fe(SCN)]<sup>2+</sup>(aq) では、25 °C で <i>K</i> = 1.4 × 10<sup>2</sup> です。同じ温度での [Fe(SCN)]<sup>2+</sup>(aq) ⇌ Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq) の <i>K</i> を計算しなさい。",

    // Processing the data > try it > li
    "The reverse reaction has the reciprocal expression for <i>K</i>.": "逆反応の <i>K</i> の式は、逆数になります。",

    // Processing the data > try it > p
    "A value much smaller than 1: the complex dissociates only a little, which agrees with a forward <i>K</i> much larger than 1.": "1 よりずっと小さい値：錯体はほんの少ししか解離しません。これは、正反応の <i>K</i> が 1 よりずっと大きいことと一致します。",

    // Processing the data > Additional HL > h3
    "Worked example: <i>K</i><sub>c</sub> from absorbance": "例題：吸光度から <i>K</i><sub>c</sub> を求める",

    // Processing the data > table > Additional HL > caption
    "Calibration standards (Fe<sup>3+</sup> 0.200 mol dm<sup>−3</sup> in each; blue filter; absorbance ±0.005)": "検量用の標準溶液（どれも Fe<sup>3+</sup> 0.200 mol dm<sup>−3</sup>、青色フィルター、吸光度 ±0.005）",

    // Processing the data > table > Additional HL > th
    "[SCN<sup>−</sup>] / 10<sup>−5</sup> mol dm<sup>−3</sup>": "[SCN<sup>−</sup>] / 10<sup>−5</sup> mol dm<sup>−3</sup>",

    // Processing the data > table > Additional HL > th
    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Absorbance": "吸光度",

    // Processing the data > worked example > Additional HL > h3
    "The equilibrium constant of Fe<sup>3+</sup> + SCN<sup>−</sup> ⇌ [Fe(SCN)]<sup>2+</sup>": "Fe<sup>3+</sup> + SCN<sup>−</sup> ⇌ [Fe(SCN)]<sup>2+</sup> の平衡定数",

    // Processing the data > worked example > Additional HL > p
    "The line of best fit through the calibration data passes through the origin and has a gradient of 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>. A mixture is made from 2.00 cm<sup>3</sup> of 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup> and 1.00 cm<sup>3</sup> of 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup>, made up to 10.00 cm<sup>3</sup>. Its absorbance is 0.333. Calculate <i>K</i><sub>c</sub>, and the percentage error if the textbook value is 1.4 × 10<sup>2</sup>.": "検量線のデータを通る最もよく合う直線は原点を通り、傾きは 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup> です。0.0200 mol dm<sup>−3</sup> の Fe<sup>3+</sup> 2.00 cm<sup>3</sup> と、2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> の SCN<sup>−</sup> 1.00 cm<sup>3</sup> から混合物をつくり、10.00 cm<sup>3</sup> にしました。その吸光度は 0.333 です。<i>K</i><sub>c</sub> と、教科書の値が 1.4 × 10<sup>2</sup> であるときの百分率誤差を計算しなさい。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Starting concentrations": "最初の濃度",

    // Processing the data > worked example > Additional HL > p
    "Dilution into 10.00 cm<sup>3</sup>: <i>c</i> = <i>c</i><sub>stock</sub> × <i>V</i> ÷ 10.00.": "10.00 cm<sup>3</sup> へのうすめ：<i>c</i> = <i>c</i><sub>stock</sub> × <i>V</i> ÷ 10.00。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Equilibrium [Fe(SCN)²⁺] from the line": "検量線から求める平衡時の [Fe(SCN)²⁺]",

    // Processing the data > worked example > Additional HL > p
    "The calibration line gives concentration = absorbance ÷ gradient.": "検量線から、濃度 = 吸光度 ÷ 傾き となります。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Fill in the ICE table": "ICE 表を埋める",

    // Processing the data > worked example > Additional HL > p
    "One mole of complex uses up one mole each of Fe<sup>3+</sup> and SCN<sup>−</sup>.": "錯体 1 mol ができるたびに、Fe<sup>3+</sup> と SCN<sup>−</sup> がそれぞれ 1 mol ずつ使われます。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Substitute into the expression": "式に代入する",

    // Processing the data > worked example > Additional HL > p
    "Use the equilibrium concentrations, in mol dm<sup>−3</sup>. The units work out as dm<sup>3</sup> mol<sup>−1</sup>, but equilibrium constants are normally quoted without units at this level.": "平衡時の濃度を mol dm<sup>−3</sup> で使います。単位は dm<sup>3</sup> mol<sup>−1</sup> になりますが、このレベルでは、平衡定数は通常、単位をつけずに表します。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Percentage error and rounding": "百分率誤差と四捨五入",

    // Processing the data > worked example > Additional HL > p
    "The textbook value has two significant figures and the method is less precise than the data, so quote <i>K</i><sub>c</sub> to two.": "教科書の値は有効数字 2 桁で、この方法はデータほど精度が高くないので、<i>K</i><sub>c</sub> は 2 桁で答えます。",

    // Processing the data > worked example > Additional HL > maths line
    "% error = (148 − 140) ÷ 140 × 100 = 5.7 %": "% 誤差 = (148 − 140) ÷ 140 × 100 = 5.7 %",

    // Processing the data > worked example > Additional HL > maths line
    "<i>K</i><sub>c</sub> = <b>1.5 × 10<sup>2</sup></b>, 5.7 % above the textbook value": "<i>K</i><sub>c</sub> = <b>1.5 × 10<sup>2</sup></b>、教科書の値より 5.7 % 高い",

    // Processing the data > worked example > Additional HL > p
    "<i>K</i><sub>c</sub> ≈ 1.5 × 10<sup>2</sup> (148), 5.7 % higher than 1.4 × 10<sup>2</sup>.": "<i>K</i><sub>c</sub> ≈ 1.5 × 10<sup>2</sup>（148）で、1.4 × 10<sup>2</sup> より 5.7 % 高い値です。",

    // Processing the data > try it > Additional HL > p
    "Another mixture has [Fe<sup>3+</sup>]<sub>0</sub> = 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> and [SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Its absorbance is 0.205. Use the same calibration gradient, 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>, to calculate <i>K</i><sub>c</sub>.": "別の混合物は、[Fe<sup>3+</sup>]<sub>0</sub> = 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup>、[SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup> です。その吸光度は 0.205 です。同じ検量線の傾き 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup> を使って、<i>K</i><sub>c</sub> を計算しなさい。",

    // Processing the data > try it > Additional HL > li
    "Find the equilibrium concentration of the complex first: absorbance ÷ gradient.": "まず、錯体の平衡濃度を求めます：吸光度 ÷ 傾き。",

    // Processing the data > try it > Additional HL > li
    "<i>x</i> = 4.53 × 10<sup>−5</sup> mol dm<sup>−3</sup>. Subtract it from both initial concentrations.": "<i>x</i> = 4.53 × 10<sup>−5</sup> mol dm<sup>−3</sup>。これを、2 つの最初の濃度の両方から引きます。",

    // Processing the data > common mistake > p
    "Do not use the starting concentrations in the expression for <i>K</i><sub>c</sub>. The expression needs the concentrations <em>at equilibrium</em>, which come from the ICE table.": "<i>K</i><sub>c</sub> の式に、最初の濃度を使ってはいけません。式に必要なのは<em>平衡時の</em>濃度で、これは ICE 表から求めます。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確かさ",

    // Uncertainties > p
    "Parts A and B are qualitative. They have no numerical result, so there is nothing to propagate. The uncertainty is in the judgement of a colour. Reduce it by comparing every tube with an unchanged reference tube against a white background, and by warming and cooling to temperatures read from a thermometer (±0.5 °C).": "パート A と B は定性的です。数値の結果がないので、伝播させるものはありません。不確かさは、色の判断にあります。すべての試験管を、白い背景の前で、変化させていない基準の試験管とくらべること、また温度計で読んだ温度（±0.5 °C）まで温めたり冷やしたりすることで、不確かさを小さくできます。",

    // Uncertainties > Additional HL > p
    "For Part C, work out the percentage uncertainty of each quantity in the worked example and add them. This is the rule for a quotient: add percentage uncertainties.": "パート C では、例題の各量の百分率の不確かさを求めて、足し合わせます。これは商の規則です。百分率の不確かさを足します。",

    // Uncertainties > table > Additional HL > caption
    "Percentage uncertainties for the worked example": "例題の百分率の不確かさ",

    // Uncertainties > table > Additional HL > th
    "Quantity": "量",

    // Uncertainties > table > Additional HL > th
    "Absolute uncertainty": "絶対不確かさ",

    // Uncertainties > table > Additional HL > th
    "Percentage uncertainty": "百分率の不確かさ",

    // Uncertainties > table > Additional HL > th
    "[Fe<sup>3+</sup>]<sub>0</sub>: 2.00 cm<sup>3</sup> from a burette, flask 10.00 cm<sup>3</sup>": "[Fe<sup>3+</sup>]<sub>0</sub>：ビュレットで 2.00 cm<sup>3</sup>、フラスコ 10.00 cm<sup>3</sup>",

    // Uncertainties > table > Additional HL > td
    "±0.05 cm<sup>3</sup>, ±0.02 cm<sup>3</sup>": "±0.05 cm<sup>3</sup>, ±0.02 cm<sup>3</sup>",

    // Uncertainties > table > Additional HL > th
    "[SCN<sup>−</sup>]<sub>0</sub>: 1.00 cm<sup>3</sup> pipette, flask 10.00 cm<sup>3</sup>": "[SCN<sup>−</sup>]<sub>0</sub>：1.00 cm<sup>3</sup> のピペット、フラスコ 10.00 cm<sup>3</sup>",

    // Uncertainties > table > Additional HL > td
    "±0.01 cm<sup>3</sup>, ±0.02 cm<sup>3</sup>": "±0.01 cm<sup>3</sup>, ±0.02 cm<sup>3</sup>",

    // Uncertainties > table > Additional HL > th
    "Absorbance 0.333": "吸光度 0.333",

    // Uncertainties > table > Additional HL > th
    "[SCN<sup>−</sup>]<sub>eq</sub> = 1.27 × 10<sup>−4</sup>": "[SCN<sup>−</sup>]<sub>eq</sub> = 1.27 × 10<sup>−4</sup>",

    // Uncertainties > table > Additional HL > td
    "±2.4 × 10<sup>−6</sup> from [SCN<sup>−</sup>]<sub>0</sub> and ±1.1 × 10<sup>−6</sup> from <i>x</i> (the two add): ±3.5 × 10<sup>−6</sup>": "[SCN<sup>−</sup>]<sub>0</sub> から ±2.4 × 10<sup>−6</sup>、<i>x</i> から ±1.1 × 10<sup>−6</sup>（この 2 つを足す）：±3.5 × 10<sup>−6</sup>",

    // Uncertainties > table > Additional HL > th
    "[Fe<sup>3+</sup>]<sub>eq</sub> = 3.93 × 10<sup>−3</sup>": "[Fe<sup>3+</sup>]<sub>eq</sub> = 3.93 × 10<sup>−3</sup>",

    // Uncertainties > table > Additional HL > td
    "almost the same as [Fe<sup>3+</sup>]<sub>0</sub>": "[Fe<sup>3+</sup>]<sub>0</sub> とほぼ同じ",

    // Uncertainties > table > Additional HL > th
    "<i>K</i><sub>c</sub> = <i>x</i> ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])": "<i>K</i><sub>c</sub> = <i>x</i> ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])",

    // Uncertainties > Additional HL > p
    "So <i>K</i><sub>c</sub> = 148 ± 10, or 1.5 × 10<sup>2</sup> ± 7 %. The percentage error (5.7 %) is smaller than the percentage uncertainty (7.0 %), so the result agrees with the textbook value within the uncertainty of the method. The calibration gradient has its own uncertainty, which this simple treatment leaves out, and the textbook value itself depends on the acid concentration and the ionic strength of the solution.": "したがって <i>K</i><sub>c</sub> = 148 ± 10、つまり 1.5 × 10<sup>2</sup> ± 7 % です。百分率誤差（5.7 %）は百分率の不確かさ（7.0 %）より小さいので、結果は、この方法の不確かさの範囲内で教科書の値と一致します。検量線の傾きにも固有の不確かさがありますが、この簡単な扱いでは含めていません。また、教科書の値そのものも、酸の濃度と溶液のイオン強度に左右されます。",

    // Uncertainties > Additional HL > p
    "The set of five values of <i>K</i><sub>c</sub> from the five tubes also shows the random error directly: half the range gives an uncertainty in the mean. A single tube with a small [Fe<sup>3+</sup>]<sub>0</sub> has a small absorbance and so a large percentage uncertainty.": "5 本の試験管から得た 5 つの <i>K</i><sub>c</sub> の値の組は、偶然誤差も直接示します。範囲の半分が、平均の不確かさになります。[Fe<sup>3+</sup>]<sub>0</sub> が小さい試験管 1 本では吸光度が小さいので、百分率の不確かさが大きくなります。",

    // Uncertainties > exam tip (shown in English + translation) > Additional HL > p
    "Give the final answer with a number of significant figures that matches the least precise data (usually 2 or 3 here). Compare the percentage error with the percentage uncertainty and say which is larger, and what that suggests: if the error is larger, there is a systematic error.": "最終的な答えは、最も精度の低いデータに合わせた有効数字の桁数で答えます（ここでは通常 2 桁か 3 桁です）。百分率誤差と百分率の不確かさをくらべて、どちらが大きいか、またそれが何を示すかを述べます。誤差のほうが大きければ、系統誤差があります。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差と改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評価：誤差と改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> are reduced by repeating and averaging. <dfn data-def=\"Errors that shift every reading in the same direction. Repeating does not reduce them: the method or apparatus must change.\">Systematic errors</dfn> need a change of method.": "<dfn data-def=\"読みを真の値の上下に予測できない形でばらつかせる誤差。くり返して平均すると、その影響は小さくなる。\">偶然誤差 <span class=\"en-term\">(Random errors)</span></dfn>は、くり返して平均すると小さくなります。<dfn data-def=\"すべての読みを同じ向きにずらす誤差。くり返しても小さくならず、方法や器具を変える必要がある。\">系統誤差 <span class=\"en-term\">(Systematic errors)</span></dfn>には、方法の変更が必要です。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "読みを真の値の上下に予測できない形でばらつかせる誤差。くり返して平均すると、その影響は小さくなる。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction. Repeating does not reduce them: the method or apparatus must change.": "すべての読みを同じ向きにずらす誤差。くり返しても小さくならず、方法や器具を変える必要がある。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差の原因",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "種類と結果への影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "現実的な改善",

    // Evaluation: errors and improvements > table > td
    "Judging colour by eye (Parts A and B)": "目で色を判断する（パート A と B）",

    // Evaluation: errors and improvements > table > td
    "Random and subjective. A small shift may not be seen, and two people may disagree.": "偶然誤差で、主観的です。小さな移動は見えないかもしれず、2 人の人で意見が分かれることがあります。",

    // Evaluation: errors and improvements > table > td
    "Compare with an unchanged reference tube on a white background; use a colorimeter to put a number on the change.": "変化させていない基準の試験管と、白い背景の前でくらべます。比色計を使うと、変化を数値で表せます。",

    // Evaluation: errors and improvements > table > td
    "Adding a large volume of a reagent": "試薬を大量に加える",

    // Evaluation: errors and improvements > table > td
    "The dilution also makes the solution paler, which can be mistaken for a shift to the left.": "うすまることでも溶液の色がうすくなるので、左への移動と見誤ることがあります。",

    // Evaluation: errors and improvements > table > td
    "Add the same small volume of water to the reference tube, so that the dilution is the same.": "基準の試験管にも同じ少量の水を加えて、うすまりの程度をそろえます。",

    // Evaluation: errors and improvements > table > td
    "Thiocyanate has not reached equilibrium, or the temperature has drifted": "チオシアン酸が平衡に達していない、または温度が変動した",

    // Evaluation: errors and improvements > table > td
    "Systematic. The complex concentration is off, and so is <i>K</i><sub>c</sub>.": "系統誤差です。錯体の濃度が、したがって <i>K</i><sub>c</sub> もずれます。",

    // Evaluation: errors and improvements > table > td
    "Leave the tubes for 10 min in a water bath at a fixed temperature, read the bath with a thermometer.": "試験管を、一定温度の湯浴に 10 min 置き、浴の温度を温度計で読みます。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Calibration assumes all the SCN<sup>−</sup> becomes complex": "検量線は、SCN<sup>−</sup> がすべて錯体になると仮定している",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. With 0.200 mol dm<sup>−3</sup> Fe<sup>3+</sup>, about 3 % of the SCN<sup>−</sup> is left over, so each concentration found from the line is about 3 % too large and <i>K</i><sub>c</sub> comes out high.": "系統誤差です。Fe<sup>3+</sup> が 0.200 mol dm<sup>−3</sup> だと、SCN<sup>−</sup> の約 3 % が残るので、検量線から求めた各濃度は約 3 % 大きすぎ、<i>K</i><sub>c</sub> は高く出ます。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Use a larger excess of Fe<sup>3+</sup>, or correct the calibration for the fraction converted, using a first estimate of <i>K</i><sub>c</sub>.": "Fe<sup>3+</sup> をさらに大過剰にするか、<i>K</i><sub>c</sub> の最初の推定値を使って、錯体になった割合について検量線を補正します。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Colorimeter zeroed with water instead of a blank": "比色計を、ブランクでなく水でゼロ合わせした",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. Fe<sup>3+</sup> itself absorbs a little light, so every absorbance is raised, and by different amounts in different tubes.": "系統誤差です。Fe<sup>3+</sup> 自身が少し光を吸収するので、すべての吸光度が高くなり、しかもその大きさは試験管によって異なります。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Zero with a blank that has the same Fe<sup>3+</sup> and acid but no SCN<sup>−</sup>.": "SCN<sup>−</sup> を除いて、Fe<sup>3+</sup> と酸は同じにしたブランクでゼロ合わせをします。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Small volumes of stock solution (0.20 cm<sup>3</sup>)": "原液の少量（0.20 cm<sup>3</sup>）",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Random. ±0.01 cm<sup>3</sup> is a 5 % uncertainty in that standard.": "偶然誤差です。±0.01 cm<sup>3</sup> は、その標準溶液では 5 % の不確かさになります。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Use a more dilute stock solution so that larger volumes are measured, or a more precise pipette.": "よりうすい原液を使って、より大きな体積をはかるか、より精度の高いピペットを使います。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Absorbance above 1.0, or the wrong filter": "吸光度が 1.0 を超える、またはフィルターが合っていない",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Readings become unreliable, or the sensitivity is low, so the percentage uncertainty is large.": "読みが信頼できなくなる、または感度が低くなるので、百分率の不確かさが大きくなります。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Choose the filter that the solution absorbs most (blue for this red complex) and dilute any tube that reads above 1.0.": "溶液が最もよく吸収するフィルター（この赤色の錯体では青色）を選び、1.0 を超えた試験管はうすめます。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Textbook <i>K</i><sub>c</sub> measured under different conditions": "教科書の <i>K</i><sub>c</sub> は異なる条件で測定されている",

    // Evaluation: errors and improvements > table > Additional HL > td
    "The acid concentration and ionic strength change the value, so a difference is not necessarily an error in the experiment.": "酸の濃度とイオン強度で値が変わるので、差があっても、それが実験の誤りとは限りません。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Say what conditions the literature value applies to, and keep the acid concentration the same in all tubes.": "文献値がどんな条件に当てはまるかを述べ、すべての試験管で酸の濃度を同じにします。",

    // Evaluation: errors and improvements > common mistake > p
    "“The reaction went to completion” is wrong for an equilibrium. The position shifts, but there is always some of each species. And “K increased” is wrong for a change of concentration: only temperature changes K.": "「反応が完全に進んだ」は、平衡では誤りです。平衡の位置は移動しますが、どの化学種も必ずいくらか残ります。また「K が大きくなった」は、濃度の変化では誤りです。K を変えるのは温度だけです。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "演習問題",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check. Questions marked Additional HL need <i>Q</i> or the ICE table.": "これらの問題は Paper 1B の形式で、いま行った実験をもとにしています。まず紙の上で解いてから、答えを確かめましょう。Additional HL の印がある問題では、<i>Q</i> または ICE 表が必要です。",

    // Exam practice > data-title attribute
    "Lab 14 exam practice": "実験 14 の演習問題",

    // Exam practice > not needed for IB > p
    "The guide asks you to apply Le Châtelier’s principle to concentration, pressure and temperature, and to know that a catalyst does not change the position or <i>K</i>. It does not ask you to know the colours of these particular complexes or their <i>K</i> values: in an exam they are given. The equilibrium constants in this lab are illustrative. Quadratic equations are not assessed in equilibrium calculations; the approximation for a very small <i>K</i> is.": "指導の手引きでは、濃度、圧力、温度へのルシャトリエの原理の適用と、触媒は平衡の位置も <i>K</i> も変えないことを知っていることが求められます。これらの錯体の色や <i>K</i> の値を知っていることは求められません。試験では、それらは与えられます。この実験の平衡定数は説明用のものです。平衡の計算で二次方程式は出題されませんが、<i>K</i> が非常に小さい場合の近似は出題されます。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "10⁻⁴ mol dm⁻³": "10⁻⁴ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe(SCN)²⁺]": "[Fe(SCN)²⁺]",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻]": "[SCN⁻]",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "10⁻³ mol dm⁻³": "10⁻³ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[CoCl₄²⁻]": "[CoCl₄²⁻]",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Co(H₂O)₆²⁺]": "[Co(H₂O)₆²⁺]",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "very pale yellow": "ごく淡い黄色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "pale orange": "淡い橙色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "orange-red": "橙赤色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "deep red": "濃い赤色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "very deep red (blood-red)": "とても濃い赤色（血のような赤）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "pink-violet": "ピンクがかった紫色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "violet": "紫色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "blue-violet": "青みがかった紫色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add Fe³⁺: iron(III) nitrate solution, 0.100 mol dm⁻³": "Fe³⁺ を加える：硝酸鉄(III)水溶液 0.100 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add SCN⁻: potassium thiocyanate solution, 0.0100 mol dm⁻³": "SCN⁻ を加える：チオシアン酸カリウム水溶液 0.0100 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add Ag⁺: silver nitrate solution, 0.00500 mol dm⁻³": "Ag⁺ を加える：硝酸銀水溶液 0.00500 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add OH⁻: sodium hydroxide solution, 1.00 mol dm⁻³": "OH⁻ を加える：水酸化ナトリウム水溶液 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add distilled water (dilute the mixture)": "蒸留水を加える（混合物をうすめる）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Warm the tube in a water bath at 50 °C": "試験管を 50 °C の湯浴で温める",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Warm the tube in a water bath at 75 °C": "試験管を 75 °C の湯浴で温める",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Cool the tube in an ice–water bath at 5 °C": "試験管を 5 °C の氷水浴で冷やす",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Return the tube to room temperature (25 °C)": "試験管を室温（25 °C）に戻す",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add Cl⁻: concentrated hydrochloric acid, 12 mol dm⁻³": "Cl⁻ を加える：濃塩酸 12 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add Ag⁺: silver nitrate solution, 2.0 mol dm⁻³": "Ag⁺ を加える：硝酸銀水溶液 2.0 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Warm the tube in a water bath at 80 °C": "試験管を 80 °C の湯浴で温める",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Cool the tube in an ice–water bath at 0 °C": "試験管を 0 °C の氷水浴で冷やす",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Equilibrium system": "平衡の系",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Iron(III) and thiocyanate (red complex)": "鉄(III)とチオシアン酸（赤色の錯体）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Cobalt(II) and chloride (pink and blue complexes)": "コバルト(II)と塩化物イオン（ピンク色と青色の錯体）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Disturbance": "妨害",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Amount of reagent or water": "試薬または水の量",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "small (0.5 cm³; water 2 cm³)": "少量（0.5 cm³、水は 2 cm³）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "medium (1.0 cm³; water 4 cm³)": "中量（1.0 cm³、水は 4 cm³）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "large (2.0 cm³; water 8 cm³)": "大量（2.0 cm³、水は 8 cm³）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Your prediction (optional)": "あなたの予想（任意）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "no prediction": "予想なし",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "shifts to the right": "右に移動する",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "shifts to the left": "左に移動する",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "no shift": "移動しない",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Apply the change": "変化を加える",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "New tube": "新しい試験管",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Colour before": "変化前の色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Colour at new equilibrium": "新しい平衡での色",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Position of equilibrium": "平衡の位置",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K": "K",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Your prediction": "あなたの予想",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Three test tubes drawn side by side: the mixture before the change, just after the change, and at the new equilibrium. The colour of each solution is also given in words below the tubes.": "3 本の試験管を横に並べた図：変化の前の混合物、変化の直後、新しい平衡での混合物。各溶液の色は、試験管の下に言葉でも書かれています。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Choose a disturbance, say what you expect to happen, then press “Apply the change”. The first tube shows the mixture you start with.": "妨害を選び、何が起こると思うかを考えてから、「変化を加える」を押します。1 本目の試験管は、最初の混合物を示します。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{K} at {T} °C (model value)": "{T} °C での {K}（モデルの値）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "much paler than before": "前よりずっとうすい",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "paler than before": "前よりうすい",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "about the same as before": "前とほぼ同じ",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "deeper than before": "前より濃い",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "much deeper than before": "前よりずっと濃い",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{w} ({r})": "{w} ({r})",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "shifts to the right: more {p}": "右に移動する：{p} が増える",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "shifts to the left: less {p}": "左に移動する：{p} が減る",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K unchanged: {K} (model value)": "K は変わらない：{K}（モデルの値）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K changed from {a} to {b} (model values)": "K は {a} から {b} に変化（モデルの値）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "none made": "なし",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "correct": "正しい",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "not correct: the shift is {d}": "正しくない：移動は{d}",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "none": "なし",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "to the right": "右向き",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "to the left": "左向き",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q just after the change = {Q}. K = {K}. Q {c} K, so the net reaction goes {d} until Q = K.": "変化の直後の Q = {Q}、K = {K}。Q {c} K なので、Q = K になるまで、正味の反応は{d}。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "very large (almost no free reactant left)": "非常に大きい（遊離した反応物はほとんど残っていない）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "in the forward direction": "正反応の向きに進みます",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "in the reverse direction": "逆反応の向きに進みます",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "neither way": "どちらの向きにも進みません",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The value of K does not change.": "K の値は変わりません。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K changes because the temperature changed.": "温度が変わったので、K が変わります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "More Fe³⁺ is added. The system opposes this by using up some of it, so the position shifts to the right and more [Fe(SCN)]²⁺ forms.": "Fe³⁺ が加えられました。系はその一部を使ってこれを打ち消そうとするので、平衡の位置は右に移動し、[Fe(SCN)]²⁺ がさらにできます。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "More SCN⁻ is added. The system uses up some of it, so the position shifts to the right and more [Fe(SCN)]²⁺ forms.": "SCN⁻ が加えられました。系はその一部を使うので、平衡の位置は右に移動し、[Fe(SCN)]²⁺ がさらにできます。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Ag⁺ reacts with SCN⁻ to form a white precipitate of silver thiocyanate, AgSCN. This removes SCN⁻, so the system replaces some of it: the position shifts to the left, some [Fe(SCN)]²⁺ dissociates and the red colour fades.": "Ag⁺ は SCN⁻ と反応して、チオシアン酸銀 AgSCN の白色沈殿をつくります。これで SCN⁻ が取り除かれるので、系はその一部を補おうとします。平衡の位置は左に移動し、[Fe(SCN)]²⁺ の一部が解離して、赤色がうすくなります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "OH⁻ reacts with Fe³⁺ to form a brown precipitate of iron(III) hydroxide, Fe(OH)₃. This removes Fe³⁺, so the position shifts to the left, some [Fe(SCN)]²⁺ dissociates and the red colour fades.": "OH⁻ は Fe³⁺ と反応して、水酸化鉄(III) Fe(OH)₃ の褐色沈殿をつくります。これで Fe³⁺ が取り除かれるので、平衡の位置は左に移動し、[Fe(SCN)]²⁺ の一部が解離して、赤色がうすくなります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Water lowers every concentration. The side with more dissolved particles is favoured (two particles on the left, one on the right), so the position shifts to the left. The paler colour is partly simple dilution and partly this shift.": "水を加えると、すべての濃度が下がります。溶けている粒子の数が多い側（左辺は 2 個、右辺は 1 個）が有利になるので、平衡の位置は左に移動します。色がうすくなるのは、一部は単なるうすまりによるもので、一部はこの移動によるものです。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The forward reaction is exothermic. Raising the temperature favours the endothermic direction, the reverse reaction, so the position shifts to the left and K decreases. The red colour fades.": "正反応は発熱反応です。温度を上げると吸熱の向き、つまり逆反応が有利になるので、平衡の位置は左に移動し、K は小さくなります。赤色がうすくなります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The forward reaction is exothermic. Lowering the temperature favours the exothermic direction, the forward reaction, so the position shifts to the right and K increases. The red colour deepens.": "正反応は発熱反応です。温度を下げると発熱の向き、つまり正反応が有利になるので、平衡の位置は右に移動し、K は大きくなります。赤色が濃くなります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The tube is already at 25 °C, so nothing changes.": "試験管はすでに 25 °C なので、何も変わりません。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "More Cl⁻ is added. The system uses up some of it, so the position shifts to the right and more of the blue [CoCl₄]²⁻ forms.": "Cl⁻ が加えられました。系はその一部を使うので、平衡の位置は右に移動し、青色の [CoCl₄]²⁻ がさらにできます。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Ag⁺ reacts with Cl⁻ to form a white precipitate of silver chloride, AgCl. This removes Cl⁻, so the position shifts to the left and the solution becomes pinker.": "Ag⁺ は Cl⁻ と反応して、塩化銀 AgCl の白色沈殿をつくります。これで Cl⁻ が取り除かれるので、平衡の位置は左に移動し、溶液はピンク色が強くなります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Water lowers every concentration. The left side has five dissolved particles (one Co²⁺ complex and four Cl⁻), the right side only one, so dilution favours the left: the position shifts to the left and the solution becomes pinker.": "水を加えると、すべての濃度が下がります。左辺には溶けている粒子が 5 個（Co²⁺ の錯体 1 個と Cl⁻ 4 個）、右辺には 1 個しかないので、うすめると左辺が有利になります。平衡の位置は左に移動し、溶液はピンク色が強くなります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The forward reaction is endothermic (Δ𝐻 > 0). Raising the temperature favours the endothermic direction, so the position shifts to the right and K increases. The solution turns bluer.": "正反応は吸熱反応です（Δ𝐻 > 0）。温度を上げると吸熱の向きが有利になるので、平衡の位置は右に移動し、K は大きくなります。溶液は青みが強くなります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The forward reaction is endothermic (Δ𝐻 > 0). Lowering the temperature favours the exothermic direction, the reverse reaction, so the position shifts to the left and K decreases. The solution turns pinker.": "正反応は吸熱反応です（Δ𝐻 > 0）。温度を下げると発熱の向き、つまり逆反応が有利になるので、平衡の位置は左に移動し、K は小さくなります。溶液はピンク色が強くなります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Log of the changes": "変化の記録",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "No.": "番号",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Change made": "加えた変化",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Colour before → after": "色の変化（前 → 後）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Shift": "移動",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "No changes yet.": "まだ変化はありません。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "right": "右",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "left": "左",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "not correct": "正しくない",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{l} ({v} cm³)": "{l}（{v} cm³）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Graph of the concentrations of the coloured complex and of one reactant against time, with a jump at each change and a gradual shift to the new equilibrium": "有色の錯体と反応物の 1 つの濃度を時間に対して示したグラフ。変化のたびに跳ね、その後ゆるやかに新しい平衡に移る",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Time / s": "時間 / s",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Concentration / {u}": "濃度 / {u}",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "before": "変化前",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "just after the change": "変化の直後",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "new equilibrium": "新しい平衡",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{T} °C": "{T} °C",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "(no change made yet)": "（まだ変化を加えていません）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Colorimeter filter": "比色計のフィルター",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Blue (447 nm)": "青色（447 nm）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Green (530 nm)": "緑色（530 nm）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Red (630 nm)": "赤色（630 nm）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Zero the colorimeter with": "比色計のゼロ合わせに使うもの",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "a blank with the same Fe³⁺ and acid, but no SCN⁻": "Fe³⁺ と酸は同じで、SCN⁻ を含まないブランク",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "distilled water": "蒸留水",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Measure the calibration standards": "検量用の標準溶液を測る",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Measure the five mixtures": "5 つの混合物を測る",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Draw the best-fit line": "最もよく合う直線を引く",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Show the K working (ICE)": "K の計算を示す（ICE）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "ICE table for tube": "試験管の ICE 表：",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "New run": "新しい実行",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Best-fit line": "最もよく合う直線",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Mean K": "K の平均",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Percentage error": "百分率誤差",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Measure the calibration standards first. The nominal volumes are in the tables; every pipette and burette delivers a slightly different volume each time.": "まず検量用の標準溶液を測ります。表にあるのは公称の体積で、ピペットやビュレットは、毎回少しずつ違う体積を分注します。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Calibration standards measured. Each has 5.00 cm³ of 0.400 mol dm⁻³ Fe³⁺, so Fe³⁺ is in huge excess. Plot absorbance against the starting [SCN⁻] and draw the best-fit line.": "検量用の標準溶液を測りました。どれも 0.400 mol dm⁻³ の Fe³⁺ 5.00 cm³ を含むので、Fe³⁺ は大過剰です。吸光度を最初の [SCN⁻] に対してプロットし、最もよく合う直線を引きましょう。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Mixtures measured. Each has 1.00 cm³ of 2.00 × 10⁻³ mol dm⁻³ SCN⁻ made up to 10.00 cm³, with the volume of 0.0200 mol dm⁻³ Fe³⁺ shown.": "混合物を測りました。どれも 2.00 × 10⁻³ mol dm⁻³ の SCN⁻ 1.00 cm³ を 10.00 cm³ にしたもので、示された体積の 0.0200 mol dm⁻³ Fe³⁺ を含みます。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Calibration standards (colorimeter {nm} nm, absorbance ±0.005)": "検量用の標準溶液（比色計 {nm} nm、吸光度 ±0.005）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Tube": "試験管",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "V(KSCN) / cm³": "V(KSCN) / cm³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "±0.01 cm³": "±0.01 cm³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻] / 10⁻⁵ mol dm⁻³": "[SCN⁻] / 10⁻⁵ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "No readings yet.": "まだ読みはありません。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "* A reading above 1.0 is outside the range where a colorimeter is reliable.": "* 1.0 を超える読みは、比色計が信頼できる範囲の外です。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Equilibrium mixtures (same filter, absorbance ±0.005)": "平衡混合物（同じフィルター、吸光度 ±0.005）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "V(Fe³⁺) / cm³": "V(Fe³⁺) / cm³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "±0.05 cm³": "±0.05 cm³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe³⁺]₀ / 10⁻³ mol dm⁻³": "[Fe³⁺]₀ / 10⁻³ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻]₀ / 10⁻⁴ mol dm⁻³": "[SCN⁻]₀ / 10⁻⁴ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "A = {m} × [Fe(SCN)²⁺] + ({b}); slope {m} dm³ mol⁻¹, R² = {r}": "A = {m} × [Fe(SCN)²⁺] + ({b})、傾き {m} dm³ mol⁻¹、R² = {r}",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "not drawn yet": "まだ描いていません",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Measure both the calibration standards and the five mixtures first.": "まず、検量用の標準溶液と 5 つの混合物の両方を測ってください。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{k} (mean of five; individual values {lo} to {hi})": "{k}（5 つの平均、個々の値は {lo} から {hi}）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{e} % compared with the textbook value of {k}": "{e} %（教科書の値 {k} と比べて）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "ICE table for tube {n} (concentrations in mol dm⁻³)": "試験管 {n} の ICE 表（濃度は mol dm⁻³）",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Initial": "初めの量",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Change": "変化",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Equilibrium": "平衡",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "<i>x</i> = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³, which is not a sensible concentration. Check the blank used to zero the colorimeter.": "<i>x</i> = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³ で、これは妥当な濃度ではありません。比色計のゼロ合わせに使ったブランクを確かめてください。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "<i>x</i> = [Fe(SCN)²⁺] = (A − intercept) ÷ slope = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³": "<i>x</i> = [Fe(SCN)²⁺] = (A − 切片) ÷ 傾き = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "<i>K</i><sub>c</sub> = [Fe(SCN)²⁺] ÷ ([Fe³⁺][SCN⁻]) = {x} ÷ ({a} × {b}) = {K}": "<i>K</i><sub>c</sub> = [Fe(SCN)²⁺] ÷ ([Fe³⁺][SCN⁻]) = {x} ÷ ({a} × {b}) = {K}",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K for each tube": "各試験管の K",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe(SCN)²⁺] / 10⁻⁵": "[Fe(SCN)²⁺] / 10⁻⁵",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe³⁺]eq / 10⁻³": "[Fe³⁺]eq / 10⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻]eq / 10⁻⁵": "[SCN⁻]eq / 10⁻⁵",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "standards": "標準溶液",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "best fit": "最もよく合う直線",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Calibration graph: absorbance of the standards against the starting concentration of thiocyanate, with the line of best fit once it has been drawn": "検量線のグラフ：標準溶液の吸光度を、チオシアン酸の最初の濃度に対して示したもの。直線を引くと、最もよく合う直線が表示される",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻] in the standard / 10⁻⁵ mol dm⁻³": "標準溶液中の [SCN⁻] / 10⁻⁵ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q": "Q",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Net reaction": "正味の反応",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe³⁺] / 10⁻³ mol dm⁻³": "[Fe³⁺] / 10⁻³ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻] / 10⁻⁴ mol dm⁻³": "[SCN⁻] / 10⁻⁴ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe(SCN)²⁺] / 10⁻⁴ mol dm⁻³": "[Fe(SCN)²⁺] / 10⁻⁴ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Temperature / °C": "温度 / °C",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "A logarithmic scale of Q and K. The marker for Q is to the left of the marker for K when the forward reaction is favoured, and to the right when the reverse reaction is favoured.": "Q と K の対数目盛り。正反応が有利なときは Q の印が K の印の左にあり、逆反応が有利なときは右にあります。",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q ≈ K: at equilibrium, no net change": "Q ≈ K：平衡にあり、正味の変化はない",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q < K: net reaction to the right (forward) until Q = K": "Q < K：Q = K になるまで、正味の反応は右（正反応）に進む",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q > K: net reaction to the left (reverse) until Q = K": "Q > K：Q = K になるまで、正味の反応は左（逆反応）に進む",

  }
});
