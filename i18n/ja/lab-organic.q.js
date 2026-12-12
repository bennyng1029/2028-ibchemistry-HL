/* lab-organic — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-organic', {
  questions: {

    // ── lab-organic-q001 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q001": {
      // EN: <p>Four alcohols are each heated with acidified potassium dichromate(VI). In which case does the orange solution stay orange?</p>
      stem: "<p>4 種類のアルコールを、それぞれ硫酸酸性の二クロム酸カリウム(VI)と加熱します。橙色の溶液が橙色のままなのは、どの場合ですか。</p>",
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
        "OH 基がついた炭素に結合している炭素原子の数を数えましょう。",
      ],
      // EN: <p>2-Methylpropan-2-ol, <span class="chem">(CH3)3COH</span>, is a tertiary alcohol: the C–OH carbon is bonded to three other carbons and has no hydrogen atom. Oxidation needs an H atom on that carbon, so there is no reaction and the solution stays orange.</p>
      solution: "<p>2-methylpropan-2-ol、<span class=\"chem\">(CH3)3COH</span> は第三級アルコールです。C–OH の炭素は他の 3 つの炭素と結合していて、水素原子がありません。酸化にはその炭素上の H 原子が必要なので、反応は起こらず、溶液は橙色のままです。</p>",
      misconception: {
        // EN (option A): Butan-1-ol is a primary alcohol. It has two hydrogen atoms on the C–OH carbon, so it is oxidized and the solution turns green.
        "0": "butan-1-ol は第一級アルコールです。C–OH の炭素に水素原子が 2 つあるので、酸化されて、溶液は緑色になります。",
        // EN (option B): Butan-2-ol is a secondary alcohol. It has one hydrogen atom on the C–OH carbon, so it is oxidized to a ketone and the solution turns green.
        "1": "butan-2-ol は第二級アルコールです。C–OH の炭素に水素原子が 1 つあるので、酸化されてケトンになり、溶液は緑色になります。",
        // EN (option C): Despite the branch, 2-methylpropan-1-ol is a primary alcohol: the C–OH carbon is bonded to only one other carbon. It is oxidized.
        "2": "枝分かれがあっても、2-methylpropan-1-ol は第一級アルコールです。C–OH の炭素が結合している炭素は 1 つだけだからです。酸化されます。",
      },
    },

    // ── lab-organic-q002 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q002": {
      // EN: <p>A student wants to make ethanal from ethanol using acidified potassium dichromate(VI). Which method is best?</p>
      stem: "<p>ある生徒が、硫酸酸性の二クロム酸カリウム(VI)を使って、ethanol から ethanal をつくりたいと考えています。もっともよい方法はどれですか。</p>",
      options: [
        // EN: Heat under reflux with an excess of the oxidizing agent.
        "過剰の酸化剤を加えて、還流で加熱する。",
        // EN: Heat, and distil the ethanal off as it forms.
        "加熱して、できた ethanal をそばから留出させる。",
        // EN: Heat in an open beaker so the ethanal can escape.
        "ethanal が逃げられるように、開いたビーカーで加熱する。",
        // EN: Heat under reflux for a short time, then let the mixture cool.
        "短時間だけ還流で加熱し、混合物を冷ます。",
      ],
      hints: [
        // EN: Ethanal boils at about 20 °C; ethanol boils at about 78 °C. How can you use that?
        "ethanal の沸点は約 20 °C、ethanol の沸点は約 78 °C です。これをどう使えばよいでしょうか。",
      ],
      // EN: <p>Ethanal has the lowest boiling point of the compounds present (it cannot hydrogen-bond to itself). If the apparatus is set up for <strong>distillation</strong>, the ethanal vapour leaves the flask as it forms, passes through the condenser and is collected in a receiver kept in ice, so it does not meet the oxidizing agent again.</p>
      solution: "<p>ethanal は、存在する化合物のうちで沸点がもっとも低い化合物です（分子どうしで水素結合をつくれないからです）。器具を<strong>蒸留</strong>用に組むと、ethanal の蒸気はできるそばからフラスコを出て、冷却器を通り、氷で冷やした受器に集まるので、ふたたび酸化剤に触れません。</p>",
      misconception: {
        // EN (option A): Reflux returns the ethanal to the hot mixture, where excess oxidizing agent turns it into ethanoic acid.
        "0": "還流では ethanal が熱い混合物に戻り、過剰の酸化剤によって ethanoic acid になります。",
        // EN (option C): Ethanal and ethanol are flammable and volatile: an open beaker is a fire risk and loses most of the product. The product must be condensed and collected.
        "2": "ethanal と ethanol は引火性で揮発しやすいので、開いたビーカーは火災の危険があり、生成物の大部分も失われます。生成物は凝縮して集めなければなりません。",
        // EN (option D): A short reflux gives a mixture of ethanal and ethanoic acid. It does not give a way of collecting the ethanal, which still sits in the flask with the oxidizing agent.
        "3": "短い還流では、ethanal と ethanoic acid の混合物ができます。ethanal を集める方法にはならず、ethanal は酸化剤とともにフラスコの中に残ります。",
      },
    },

    // ── lab-organic-q003 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q003": {
      // EN: <p>Ethanol is heated under reflux with an excess of acidified potassium dichromate(VI). What are the colour change and the final organic product?</p>
      stem: "<p>ethanol を、過剰の硫酸酸性の二クロム酸カリウム(VI)とともに還流で加熱します。色の変化と、最終的な有機化合物は何ですか。</p>",
      options: [
        // EN: orange to green; ethanoic acid
        "橙色から緑色；ethanoic acid",
        // EN: green to orange; ethanal
        "緑色から橙色；ethanal",
        // EN: orange to colourless; ethanoic acid
        "橙色から無色；ethanoic acid",
        // EN: no colour change; ethanol
        "色の変化なし；ethanol",
      ],
      hints: [
        // EN: Under reflux the aldehyde is not removed. What happens to it?
        "還流では、アルデヒドは取り除かれません。アルデヒドはどうなるでしょうか。",
      ],
      // EN: <p>Ethanol is oxidized first to ethanal and then, because reflux keeps the ethanal in the flask, to ethanoic acid. The dichromate(VI) is reduced to chromium(III), so the mixture turns from orange to green.</p><div class="worked__math"><span class="chem">CH3CH2OH + 2[O] -> CH3COOH + H2O</span></div>
      solution: "<p>ethanol はまず ethanal に酸化され、還流では ethanal がフラスコに残るので、次に ethanoic acid に酸化されます。二クロム酸(VI)はクロム(III)に還元されるので、混合物は橙色から緑色に変わります。</p><div class=\"worked__math\"><span class=\"chem\">CH3CH2OH + 2[O] -> CH3COOH + H2O</span></div>",
      misconception: {
        // EN (option B): The colour change is in the opposite direction. Dichromate(VI) is orange; it is reduced to chromium(III), which is green. And reflux does not stop at ethanal.
        "1": "色の変化の向きが逆です。二クロム酸(VI)は橙色で、還元されると緑色のクロム(III)になります。また、還流では ethanal で止まりません。",
        // EN (option C): Chromium(III) in solution is green, not colourless. (Orange to colourless is the bromine water test.) The product is correct.
        "2": "溶液中のクロム(III)は無色ではなく緑色です（橙色から無色は臭素水の検出反応です）。生成物は正しいです。",
        // EN (option D): Ethanol is a primary alcohol, so it is oxidized. The orange dichromate(VI) is reduced and turns green.
        "3": "ethanol は第一級アルコールなので酸化されます。橙色の二クロム酸(VI)は還元されて緑色になります。",
      },
    },

    // ── lab-organic-q004 · short · exam · SL · Reactivity 3.2.9 · 3 marks
    "lab-organic-q004": {
      // EN: <p>A class oxidizes ethanol with acidified potassium dichromate(VI) under reflux. Give <strong>three</strong> safety precautions, and say what each one prevents.</p>
      stem: "<p>ある授業で、硫酸酸性の二クロム酸カリウム(VI)を使って、ethanol を還流で酸化します。安全のための注意を<strong>3 つ</strong>挙げ、それぞれが何を防ぐかを答えなさい。</p>",
      hints: [
        // EN: Think about fire, boiling and the chemicals themselves.
        "火、沸騰、そして薬品そのものについて考えましょう。",
      ],
      // EN: <p>Each precaution needs a named hazard. For example: granules, because without them the liquid can bump and throw hot acidic dichromate out; an electric mantle or water bath, because ethanol vapour is flammable; goggles and gloves, because acidified dichromate(VI) is corrosive and toxic.</p>
      solution: "<p>それぞれの注意には、名前をあげた危険が必要です。たとえば：沸騰石は、ないと液が突沸して熱い酸性の二クロム酸塩が飛び出すことがあるため。電気のマントルヒーターか湯浴は、ethanol の蒸気が引火性であるため。保護めがねと手袋は、硫酸酸性の二クロム酸カリウム(VI)が腐食性で毒性があるため。</p>",
      // EN: <p>Add anti-bumping granules (prevents sudden boiling that throws out hot acid); heat with an electric mantle or a hot water bath, not a flame (ethanol vapour is flammable); never close the top of the condenser (prevents pressure build-up); wear goggles and gloves (dichromate(VI) is toxic and acidic); keep chromium waste in a labelled container.</p>
      answer: "<p>沸騰石を入れる（熱い酸が飛び出す突沸を防ぐ）；炎ではなく、電気のマントルヒーターか湯浴で加熱する（ethanol の蒸気は引火性）；冷却器の上端は決して閉じない（圧力が高まるのを防ぐ）；保護めがねと手袋をつける（二クロム酸(VI)は毒性があり酸性）；クロムを含む廃液はラベルをつけた容器に入れる。</p>",
      markscheme: [
        // EN: Anti-bumping granules, to stop the liquid boiling suddenly and spraying out.
        "沸騰石：液が突然沸騰して飛び散るのを防ぐ。",
        // EN: No naked flame: use a heating mantle or water bath, because ethanol (and its vapour) is flammable.
        "裸火は使わない：マントルヒーターか湯浴を使う。ethanol（とその蒸気）は引火性であるため。",
        // EN: Any one of: apparatus open at the top (no pressure build-up); goggles and gloves (corrosive, toxic chromium(VI)); chromium waste kept separate; cold water in at the bottom of the condenser.
        "次のいずれか 1 つ：装置の上端が開いている（圧力が高まらない）；保護めがねと手袋（腐食性で、毒性のあるクロム(VI)）；クロムを含む廃液は別にしておく；冷却器の下から冷水を入れる。",
      ],
    },

    // ── lab-organic-q005 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "lab-organic-q005": {
      // EN: <p>Bromine water (2 cm<sup>3</sup>) is added to 2 cm<sup>3</sup> of an unknown hydrocarbon, and the tube is stoppered, shaken and kept in the dark. Which observation shows that the hydrocarbon is an alkene?</p>
      stem: "<p>未知の炭化水素 2 cm<sup>3</sup> に臭素水 (2 cm<sup>3</sup>) を加え、試験管に栓をして振り、暗所に置きます。この炭化水素がアルケンであることを示す観察はどれですか。</p>",
      options: [
        // EN: The mixture stays orange.
        "混合物は橙色のままである。",
        // EN: The upper layer is orange-brown and the lower layer is pale yellow.
        "上の層が橙褐色で、下の層が薄い黄色である。",
        // EN: The mixture changes from orange to colourless.
        "混合物の色が橙色から無色に変わる。",
        // EN: The mixture turns from orange to green.
        "混合物が橙色から緑色に変わる。",
      ],
      hints: [
        // EN: Bromine adds across the C=C bond, so the bromine is used up.
        "臭素は C=C 結合に付加するので、臭素は消費されます。",
      ],
      // EN: <p>An alkene reacts with bromine by electrophilic addition, so the bromine is used up and the mixture goes from <strong>orange to colourless</strong> (not just “clear”). An alkane does not react in the dark, so the bromine stays and the organic layer becomes orange-brown.</p>
      solution: "<p>アルケンは臭素と求電子付加で反応するので、臭素が消費され、混合物は<strong>橙色から無色</strong>に変わります（単に「透明」ではありません）。アルカンは暗所では反応しないので、臭素が残り、有機層は橙褐色になります。</p>",
      misconception: {
        // EN (option A): If nothing happens the hydrocarbon is saturated (or the tube was not shaken). An alkene uses up the bromine.
        "0": "何も起こらないなら、その炭化水素は飽和です（または試験管を振っていません）。アルケンは臭素を消費します。",
        // EN (option B): This is what an alkane does: the bromine is not used up but dissolves in the organic layer, which is on top because it is less dense than water.
        "1": "これはアルカンの場合です。臭素は消費されず、有機層に溶けます。有機層は水より密度が小さいので上にあります。",
        // EN (option D): Orange to green is the dichromate(VI) test for oxidizable alcohols. Bromine water has no green product here.
        "3": "橙色から緑色は、酸化されるアルコールを調べる二クロム酸(VI)の検出反応です。臭素水では、ここに緑色の生成物はありません。",
      },
    },

    // ── lab-organic-q006 · short · exam · SL · Reactivity 3.4.5 · 3 marks
    "lab-organic-q006": {
      // EN: <p>A student tests cyclohexane with bromine water. In the dark the upper layer turns orange-brown and the lower layer is pale yellow after shaking. When the tube is left in strong sunlight, the colour fades slowly and misty fumes form.</p><p>(a) Explain why the colour does not fade in the dark. (b) Explain what happens in sunlight. (c) State one change to the method so that the test gives a clear result.</p>
      stem: "<p>ある生徒が、cyclohexane を臭素水で調べます。暗所で振ったあと、上の層は橙褐色になり、下の層は薄い黄色になりました。試験管を強い日光の下に置くと、色がゆっくり薄くなり、もや状の煙ができました。</p><p>(a) 暗所で色が薄くならない理由を説明しなさい。(b) 日光の下で何が起こるかを説明しなさい。(c) この検出反応で明確な結果が出るように、方法を 1 つ変更しなさい。</p>",
      hints: [
        // EN: Compare the electron density in a C=C bond with that in a C–C bond. What does light do to the Br–Br bond?
        "C=C 結合と C–C 結合の電子密度をくらべましょう。光は Br–Br 結合に何をするでしょうか。",
      ],
      // EN: <p>(a) A saturated hydrocarbon has no region of high electron density, so bromine does not react by addition. (b) Light breaks the Br–Br bond homolytically into radicals, which start a slow radical substitution (Reactivity 3.3): <span class="chem">C6H12 + Br2 -> C6H11Br + HBr</span>. The HBr gives misty fumes in moist air. (c) The test is done in the dark so that only an alkene gives a positive result.</p>
      solution: "<p>(a) 飽和炭化水素には電子密度の高い部分がないので、臭素は付加反応をしません。(b) 光は Br–Br 結合を均等に開裂させてラジカルにし、ラジカルがゆっくりしたラジカル置換を始めます（Reactivity 3.3）：<span class=\"chem\">C6H12 + Br2 -> C6H11Br + HBr</span>。HBr は湿った空気中でもや状の煙になります。(c) 検出反応は暗所で行い、アルケンだけが陽性になるようにします。</p>",
      // EN: <p>(a) Cyclohexane has no C=C bond, so bromine does not add to it. The bromine only dissolves in the organic layer. (b) In light, a slow radical substitution forms bromocyclohexane and hydrogen bromide (misty fumes). (c) Keep the tube in the dark, or compare it with a control.</p>
      answer: "<p>(a) cyclohexane には C=C 結合がないので、臭素は付加しません。臭素は有機層に溶けるだけです。(b) 光があると、ゆっくりしたラジカル置換で、bromocyclohexane と臭化水素（もや状の煙）ができます。(c) 試験管を暗所に置くか、対照実験とくらべます。</p>",
      markscheme: [
        // EN: Cyclohexane is saturated: no C=C bond, so no addition reaction (bromine is just more soluble in the organic layer).
        "cyclohexane は飽和：C=C 結合がないので付加反応は起こらない（臭素は有機層によく溶けるだけ）。",
        // EN: In sunlight, radical substitution occurs, making a bromoalkane and HBr (misty fumes).
        "日光の下ではラジカル置換が起こり、ブロモアルカンと HBr（もや状の煙）ができる。",
        // EN: Do the test in the dark (or in dim light).
        "検出反応は暗所（または薄暗い場所）で行う。",
      ],
    },

    // ── lab-organic-q007 · numeric · exam · SL · Reactivity 2.1.4 · 2 marks
    "lab-organic-q007": {
      // EN: <p>A student reacts 6.0 cm<sup>3</sup> of ethanol (density 0.789 g cm<sup>−3</sup>) with 4.0 cm<sup>3</sup> of glacial ethanoic acid (density 1.05 g cm<sup>−3</sup>) and a few drops of concentrated sulfuric acid. After reflux and purification, 3.15 g of ethyl ethanoate is obtained. <i>M</i>: ethanol 46.07, ethanoic acid 60.05, ethyl ethanoate 88.11 g mol<sup>−1</sup>.</p><p>Calculate the percentage yield.</p>
      stem: "<p>ある生徒が、ethanol 6.0 cm<sup>3</sup>（密度 0.789 g cm<sup>−3</sup>）と、氷酢酸 4.0 cm<sup>3</sup>（密度 1.05 g cm<sup>−3</sup>）、濃硫酸数滴を反応させます。還流と精製のあと、ethyl ethanoate が 3.15 g 得られました。<i>M</i>：ethanol 46.07、ethanoic acid 60.05、ethyl ethanoate 88.11 g mol<sup>−1</sup>。</p><p>収率 (%) を計算しなさい。</p>",
      hints: [
        // EN: Find <i>n</i> of each reagent from volume × density ÷ molar mass, and decide which is limiting.
        "体積 × 密度 ÷ モル質量で、それぞれの試薬の <i>n</i> を求め、どちらが制限試薬かを決めましょう。",
        // EN: The acid is limiting: 0.0699 mol. The theoretical yield is 0.0699 × 88.11.
        "酸が制限試薬で、0.0699 mol です。理論収量は 0.0699 × 88.11 です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(ethanol) = 6.0 × 0.789 ÷ 46.07 = 0.1028 mol</div><div class="worked__math"><i>n</i>(acid) = 4.0 × 1.05 ÷ 60.05 = 0.06994 mol (limiting)</div><div class="worked__math">theoretical mass = 0.06994 × 88.11 = 6.16 g</div><div class="worked__math">% yield = 3.15 ÷ 6.16 × 100 = 51.1 %</div><p>The acid is limiting because its amount (0.0699 mol) is smaller than that of ethanol (0.103 mol). Always compare amounts in mol, not volumes.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(ethanol) = 6.0 × 0.789 ÷ 46.07 = 0.1028 mol</div><div class=\"worked__math\"><i>n</i>(acid) = 4.0 × 1.05 ÷ 60.05 = 0.06994 mol (limiting)</div><div class=\"worked__math\">theoretical mass = 0.06994 × 88.11 = 6.16 g</div><div class=\"worked__math\">% yield = 3.15 ÷ 6.16 × 100 = 51.1 %</div><p>酸の物質量 (0.0699 mol) が ethanol の物質量 (0.103 mol) より小さいので、酸が制限試薬です。体積ではなく、必ず mol で表した物質量をくらべましょう。</p>",
    },

    // ── lab-organic-q008 · numeric · exam · SL · Tool 3 · 2 marks
    "lab-organic-q008": {
      // EN: <p>A student finds the mass of ester by difference. The empty flask is 49.59 g and the flask with the product is 52.34 g. The balance reads to ±0.01 g.</p><p>Calculate the percentage uncertainty in the mass of the product.</p>
      stem: "<p>ある生徒が、差からエステルの質量を求めます。空のフラスコは 49.59 g、生成物を入れたフラスコは 52.34 g です。電子てんびんは ±0.01 g まで読みます。</p><p>生成物の質量の百分率不確かさを計算しなさい。</p>",
      hints: [
        // EN: The mass is a difference of two readings: add their absolute uncertainties.
        "質量は 2 つの示度の差です。それぞれの絶対不確かさを足します。",
        // EN: Mass = 2.75 g, uncertainty = ±0.02 g.
        "質量 = 2.75 g、不確かさ = ±0.02 g。",
      ],
      // EN: <div class="worked__math">mass = 52.34 − 49.59 = 2.75 g</div><div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">% uncertainty = 0.02 ÷ 2.75 × 100 = 0.73 %</div><p>A common slip is to use ±0.01 g, which gives 0.36 %. Both readings carry an uncertainty, and they add.</p>
      solution: "<div class=\"worked__math\">mass = 52.34 − 49.59 = 2.75 g</div><div class=\"worked__math\">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">% uncertainty = 0.02 ÷ 2.75 × 100 = 0.73 %</div><p>よくある間違いは ±0.01 g を使うことで、0.36 % になってしまいます。どちらの示度にも不確かさがあり、それらは足し合わせます。</p>",
    },

    // ── lab-organic-q009 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-organic-q009": {
      // EN: <p>Ethanol reacts with ethanoic acid to form ethyl ethanoate and water, with a concentrated sulfuric acid catalyst. The reaction is reversible. A student uses 5.0 cm<sup>3</sup> of ethanol with 5.0 cm<sup>3</sup> of ethanoic acid. Which change would <strong>increase</strong> the equilibrium yield?</p>
      stem: "<p>ethanol と ethanoic acid が反応して ethyl ethanoate と水ができます。触媒は濃硫酸で、この反応は可逆反応です。ある生徒は、ethanol 5.0 cm<sup>3</sup> と ethanoic acid 5.0 cm<sup>3</sup> を使います。平衡での収量を<strong>増やす</strong>のは、どの変更ですか。</p>",
      options: [
        // EN: Use 10.0 cm³ of ethanoic acid with 5.0 cm³ of ethanol.
        "ethanol 5.0 cm³ に対して、ethanoic acid 10.0 cm³ を使う。",
        // EN: Use more catalyst.
        "触媒をもっと使う。",
        // EN: Reflux for twice as long once equilibrium is reached.
        "平衡に達したあと、2 倍の時間還流する。",
        // EN: Add water to the mixture.
        "混合物に水を加える。",
      ],
      hints: [
        // EN: Use Le Châtelier’s principle: which change makes the reaction to the right more favourable?
        "ルシャトリエの原理を使いましょう。どの変更が右向きの反応を有利にするでしょうか。",
      ],
      // EN: <p>An excess of one reactant shifts the equilibrium to the right, giving more ester per mole of the other (limiting) reactant. A catalyst does not change the position of equilibrium, extra time makes no difference once equilibrium has been reached, and added water shifts the equilibrium to the left.</p>
      solution: "<p>一方の反応物を過剰にすると平衡は右に移り、もう一方の（制限される）反応物 1 mol あたりのエステルが多くなります。触媒は平衡の位置を変えず、平衡に達したあとは時間を延ばしても変わらず、水を加えると平衡は左に移ります。</p>",
      misconception: {
        // EN (option B): A catalyst speeds up the approach to equilibrium but does not change the position of equilibrium or the yield at equilibrium.
        "1": "触媒は平衡に達するまでの速さを上げますが、平衡の位置も平衡での収量も変えません。",
        // EN (option C): Once equilibrium is reached, the composition no longer changes, so more time does not increase the yield.
        "2": "平衡に達すると組成は変化しなくなるので、時間を延ばしても収量は増えません。",
        // EN (option D): Water is a product. Adding it shifts the equilibrium to the left and lowers the yield of ester.
        "3": "水は生成物です。水を加えると平衡は左に移り、エステルの収量は下がります。",
      },
    },

    // ── lab-organic-q010 · mcq · exam · SL · Reactivity 2.1.4 · 1 mark
    "lab-organic-q010": {
      // EN: <p>A student prepares ethyl ethanoate. The crude product is not washed with sodium hydrogencarbonate solution, and is only dried and distilled. The percentage yield is calculated as 103 %. What is the most likely explanation?</p>
      stem: "<p>ある生徒が ethyl ethanoate をつくります。粗生成物を炭酸水素ナトリウム水溶液で洗わず、乾燥と蒸留だけを行いました。収率を計算すると 103 % になりました。もっとも可能性の高い説明はどれですか。</p>",
      options: [
        // EN: The reaction made more ester than the equation allows.
        "反応で、反応式から求められるより多くのエステルができた。",
        // EN: The balance had a negative systematic error.
        "電子てんびんに負の系統誤差があった。",
        // EN: The ester was decomposed during distillation.
        "蒸留のときにエステルが分解した。",
        // EN: The product still contains ethanol and other impurities that add to its mass.
        "生成物に ethanol などの不純物が残っていて、その質量が加わっている。",
      ],
      hints: [
        // EN: What does washing remove that distillation alone does not?
        "蒸留だけでは除けないものを、洗浄は何を除くでしょうか。",
      ],
      // EN: <p>Ethanol boils at about 78 °C and the ester at about 77 °C, so distillation cannot separate them. Without a wash, ethanol (and some water) distils over with the ester, and their mass is counted as ester, which makes the yield look too high. The yield cannot exceed 100 %; a value above it signals an impure or wet product.</p>
      solution: "<p>ethanol の沸点は約 78 °C、エステルの沸点は約 77 °C なので、蒸留では分けられません。洗浄しないと、ethanol（と一部の水）がエステルとともに留出し、その質量がエステルとして数えられるので、収率が高く見えます。収率は 100 % を超えることはできません。超えた値は、生成物が不純物や水を含んでいることを示します。</p>",
      misconception: {
        // EN (option A): The equation sets the maximum. A reaction cannot make more product than the limiting reagent allows; a yield above 100 % means the product is not pure.
        "0": "反応式が最大値を決めます。反応では、制限試薬から求められる量より多くの生成物はできません。収率が 100 % を超えるのは、生成物が純粋でないことを意味します。",
        // EN (option B): A balance that reads low would give a smaller mass and a lower yield. Also, two readings are subtracted, so a constant offset cancels out.
        "1": "電子てんびんの示度が低いと、質量が小さくなり、収率も低くなります。また、2 つの示度を引き算するので、一定のずれは打ち消されます。",
        // EN (option C): Decomposition would reduce the mass of ester and the yield would be lower.
        "2": "分解すればエステルの質量が減り、収率は低くなります。",
      },
    },

    // ── lab-organic-q011 · order · exam · SL · Tool 1 · 2 marks
    "lab-organic-q011": {
      // EN: <p>Put the steps for purifying the crude ethyl ethanoate after reflux in the correct order.</p>
      stem: "<p>還流後の粗 ethyl ethanoate を精製する操作を、正しい順に並べなさい。</p>",
      options: [
        // EN: Cool the mixture and pour it into a separating funnel.
        "混合物を冷まし、分液ろうとに注ぐ。",
        // EN: Wash with sodium hydrogencarbonate solution, releasing the pressure, and run off the lower layer.
        "炭酸水素ナトリウム水溶液で洗い、圧力を抜きながら、下の層を流し出す。",
        // EN: Dry the upper layer with anhydrous sodium sulfate.
        "上の層を無水硫酸ナトリウムで乾燥する。",
        // EN: Decant the liquid into a dry flask with granules.
        "液を、沸騰石を入れた乾いたフラスコに傾斜して移す。",
        // EN: Distil and collect the liquid that boils close to 77 °C.
        "蒸留して、77 °C 付近で沸騰する液を集める。",
      ],
      hints: [
        // EN: Remove the acids and ethanol first, water next, and finish with a distillation.
        "まず酸と ethanol を除き、次に水を除き、最後に蒸留をします。",
      ],
      // EN: <p>Cool, separate and wash first (the hydrogencarbonate neutralizes the acids and the water layer takes most of the ethanol). Then dry (the drying agent removes water). Then decant away from the solid and distil, so that the ester is separated from the last traces of non-volatile material.</p>
      solution: "<p>まず冷まして分け、洗います（炭酸水素塩は酸を中和し、水層は ethanol の大部分を取り込みます）。次に乾燥します（乾燥剤が水を除きます）。次に固体から液を傾斜して移し、蒸留すると、エステルが、揮発しないものの最後のわずかな量から分けられます。</p>",
    },

    // ── lab-organic-q012 · mcq · exam · AHL · Reactivity 3.4.11 · 1 mark
    "lab-organic-q012": {
      // EN: <p>Ethene reacts with bromine by electrophilic addition. Which statement about the mechanism is correct?</p>
      stem: "<p>ethene は臭素と求電子付加で反応します。この機構について正しい記述はどれですか。</p>",
      options: [
        // EN: A bromine radical attacks the C=C bond and a free radical chain forms.
        "臭素ラジカルが C=C 結合を攻撃し、ラジカル連鎖反応が起こる。",
        // EN: The C=C bond acts as a nucleophile, and a carbocation intermediate forms.
        "C=C 結合が求核剤としてはたらき、カルボカチオン中間体ができる。",
        // EN: A bromide ion attacks first, and the double bond then breaks.
        "臭化物イオンが先に攻撃し、そのあとで二重結合が切れる。",
        // EN: The reaction is a single step with no intermediate, like SN2.
        "SN2 のように、中間体のない 1 段階の反応である。",
      ],
      hints: [
        // EN: What is the nucleophile in this reaction, and what is the electrophile?
        "この反応で、求核剤は何で、求電子剤は何でしょうか。",
      ],
      // EN: <p>The π electrons of C=C induce a dipole in Br<sub>2</sub>. The nearer Br is δ+, so the alkene acts as a nucleophile, using its π electrons to form a bond to this Br while the Br–Br bond breaks heterolytically. This gives a carbocation and Br<sup>−</sup>. In step 2 the bromide ion uses a lone pair to attack the carbocation, giving <span class="chem">CH2BrCH2Br</span>.</p>
      solution: "<p>C=C の π 電子が Br<sub>2</sub> に双極子を誘起します。近いほうの Br が δ+ になるので、アルケンは求核剤としてはたらき、π 電子でこの Br と結合をつくり、同時に Br–Br 結合が不均等に開裂します。これにより、カルボカチオンと Br<sup>−</sup> ができます。第 2 段階では、臭化物イオンが非共有電子対を使ってカルボカチオンを攻撃し、<span class=\"chem\">CH2BrCH2Br</span> ができます。</p>",
      misconception: {
        // EN (option A): A radical mechanism needs light or heat to make radicals by homolytic fission. In the dark bromine reacts with an alkene by heterolytic fission, via a polarized Br–Br bond.
        "0": "ラジカル機構では、均等開裂でラジカルをつくるために、光か熱が必要です。暗所では、臭素は分極した Br–Br 結合を通じ、不均等開裂でアルケンと反応します。",
        // EN (option C): The C=C bond is electron-rich and repels anions. The alkene attacks first, using its π electrons, and the bromide attacks the intermediate second.
        "2": "C=C 結合は電子が豊富で、陰イオンを反発します。最初に攻撃するのは π 電子を使うアルケンで、臭化物イオンは 2 番目に中間体を攻撃します。",
        // EN (option D): The mechanism has two steps, with a carbocation intermediate (the slow step is the first one).
        "3": "この機構は 2 段階で、カルボカチオンの中間体があります（遅いのは第 1 段階です）。",
      },
    },

    // ── lab-organic-q013 · short · challenge · AHL · Reactivity 3.4.11 · 4 marks
    "lab-organic-q013": {
      // EN: <p>Explain, with reference to the mechanism, why ethene decolourizes bromine water but ethane does not, in the dark. Include the role of the π bond and what happens to the Br–Br bond.</p>
      stem: "<p>暗所で、ethene が臭素水の色を消すのに、ethane は消さない理由を、機構に触れて説明しなさい。π 結合のはたらきと、Br–Br 結合に何が起こるかを含めること。</p>",
      hints: [
        // EN: Describe what induces the dipole. Then describe each of the two steps in order.
        "何が双極子を誘起するかを説明します。次に、2 つの段階を順に説明します。",
      ],
      // EN: <p>See the model answer: four points are awarded for the induced dipole, the nucleophilic attack by the π bond, the carbocation and bromide ion, and the lack of reaction in an alkane because it has no electron-rich region.</p>
      solution: "<p>模範解答を見てください：誘起双極子、π 結合による求核攻撃、カルボカチオンと臭化物イオン、そして、アルカンには電子が豊富な部分がないので反応しないこと、の 4 点が得点になります。</p>",
      // EN: <p>Ethene has a region of high electron density (π bond). It repels the electrons in Br–Br, which induces a dipole: the nearer Br is δ+. The π electrons form a bond to the δ+ Br (nucleophilic attack by the alkene) while the Br–Br bond breaks heterolytically, giving Br<sup>−</sup> and a carbocation. Br<sup>−</sup> attacks the carbocation to give 1,2-dibromoethane. Ethane has no π bond and no region of high electron density, so Br<sub>2</sub> is not polarized and no reaction occurs in the dark.</p>
      answer: "<p>ethene には、電子密度の高い部分 (π 結合) があります。それが Br–Br の電子と反発して双極子が誘起され、近いほうの Br が δ+ になります。π 電子が δ+ の Br と結合をつくり（アルケンによる求核攻撃）、同時に Br–Br 結合が不均等に開裂して、Br<sup>−</sup> とカルボカチオンができます。Br<sup>−</sup> がカルボカチオンを攻撃して 1,2-dibromoethane ができます。ethane には π 結合も、電子密度の高い部分もないので、Br<sub>2</sub> は分極せず、暗所では反応が起こりません。</p>",
      markscheme: [
        // EN: The C=C bond has a high electron density (π electrons) that repels the Br–Br bond electrons, inducing a dipole in Br<sub>2</sub>.
        "C=C 結合は電子密度が高く（π 電子）、Br–Br 結合の電子と反発して、Br<sub>2</sub> に双極子を誘起する。",
        // EN: The π electrons attack the δ+ bromine atom (the alkene is the nucleophile, bromine the electrophile).
        "π 電子が δ+ の臭素原子を攻撃する（アルケンが求核剤で、臭素が求電子剤）。",
        // EN: The Br–Br bond breaks heterolytically, giving a carbocation intermediate and a bromide ion, which then attacks the carbocation (product 1,2-dibromoethane).
        "Br–Br 結合が不均等に開裂し、カルボカチオン中間体と臭化物イオンができ、臭化物イオンがカルボカチオンを攻撃する（生成物は 1,2-dibromoethane）。",
        // EN: Ethane has only σ bonds and no region of high electron density, so Br<sub>2</sub> is not polarized and it does not react in the dark.
        "ethane には σ 結合しかなく、電子密度の高い部分がないので、Br<sub>2</sub> は分極せず、暗所では反応しない。",
      ],
    },

    // ── lab-organic-q014 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "lab-organic-q014": {
      // EN: <p>For <span class="chem">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span>, the equilibrium constant is about 4 (a textbook value, with no units). A mixture of 0.200 mol of ethanol and 0.400 mol of ethanoic acid reaches equilibrium. All species are in the same solution, so the volume cancels from <i>K</i><sub>c</sub>.</p><p>Calculate the mass of ethyl ethanoate at equilibrium (<i>M</i> = 88.11 g mol<sup>−1</sup>).</p>
      stem: "<p><span class=\"chem\">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span> の平衡定数は約 4 です（教科書の値で、単位はありません）。ethanol 0.200 mol と ethanoic acid 0.400 mol の混合物が平衡に達します。すべての化学種が同じ溶液中にあるので、体積は <i>K</i><sub>c</sub> から消えます。</p><p>平衡での ethyl ethanoate の質量を計算しなさい（<i>M</i> = 88.11 g mol<sup>−1</sup>）。</p>",
      hints: [
        // EN: Let <i>x</i> mol of ester form. Then <i>K</i> = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>)).
        "エステルが <i>x</i> mol できるとします。すると <i>K</i> = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>)) です。",
        // EN: This gives 3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0. Solve the quadratic and take the root below 0.200.
        "これから 3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0 になります。二次方程式を解き、0.200 より小さい解をとります。",
      ],
      // EN: <div class="worked__math">4 = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))</div><div class="worked__math">3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0</div><div class="worked__math"><i>x</i> = (2.4 − √(5.76 − 3.84)) ÷ 6 = 0.169 mol (the other root, 0.631 mol, is more than 0.200 mol)</div><div class="worked__math">mass = 0.169 × 88.11 = 14.9 g</div><p>The ethanol is 84.5 % converted, compared with 66.7 % with equal amounts of each reactant: the excess of ethanoic acid pushes the equilibrium to the right.</p>
      solution: "<div class=\"worked__math\">4 = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))</div><div class=\"worked__math\">3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0</div><div class=\"worked__math\"><i>x</i> = (2.4 − √(5.76 − 3.84)) ÷ 6 = 0.169 mol (the other root, 0.631 mol, is more than 0.200 mol)</div><div class=\"worked__math\">mass = 0.169 × 88.11 = 14.9 g</div><p>ethanol の 84.5 % が変化しています。反応物を同じ物質量ずつ使った場合の 66.7 % とくらべると、過剰の ethanoic acid が平衡を右に移しています。</p>",
    },

  }
});
