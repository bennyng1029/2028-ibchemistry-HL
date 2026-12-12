/* lab-organic — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-organic', {
  strings: {

    // page title (browser tab)
    "Lab 18 Organic reactions in the laboratory | IB Chem Lab": "実験 18 実験室での有機反応 | IB Chem Lab",

    // Organic reactions in the laboratory > page header > p
    "Lab 18 · Reactivity 3.4": "実験 18 · Reactivity 3.4",

    // Organic reactions in the laboratory > page header > h1
    "Organic reactions in the laboratory": "実験室での有機反応",

    // Organic reactions in the laboratory > page header > span
    "How do the choice of reagent and apparatus decide which organic product you get, and how do you show what you have made and how much of it?": "試薬と器具の選び方は、得られる有機化合物をどのように決めるのでしょうか。また、何をどれだけつくったかは、どう示せばよいのでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This lab covers three typical school practicals. Parts A and B are SL and HL core: the oxidation of alcohols (Reactivity 3.2.9) and the bromine water test (Reactivity 3.4.5). Part C, making an ester, is practical technique and percentage yield (Reactivity 2.1.4), with the equilibrium idea from Reactivity 2.3. One block, on the mechanism behind the bromine test, is Additional HL and is marked. Tick each item when you can do it without help.": "この実験では、学校でよく行われる 3 つの実験を扱います。パート A と B は SL・HL 共通の内容で、アルコールの酸化（Reactivity 3.2.9）と臭素水の検出反応（Reactivity 3.4.5）です。パート C のエステルの合成は、実験技術と収率（Reactivity 2.1.4）の練習で、Reactivity 2.3 の平衡の考え方も使います。臭素水の反応のしくみを扱う 1 つのブロックは Additional HL で、印がついています。自分の力でできるようになったら、各項目にチェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "Classify an alcohol as primary, secondary or tertiary, and say which of them are oxidized by acidified potassium dichromate(VI).": "アルコールを第一級・第二級・第三級に分類し、硫酸酸性の二クロム酸カリウム(VI)で酸化されるのはどれかを答える。",

    // What you need to be able to do > checklist > span
    "Give the observation for a positive test: orange to green for dichromate(VI), and orange to colourless for bromine water.": "陽性の反応で見られる変化を答える：二クロム酸(VI)は橙色から緑色、臭素水は橙色から無色。",

    // What you need to be able to do > checklist > span
    "Choose reflux or distillation, and say why: reflux gives the carboxylic acid, distillation gives the aldehyde.": "還流と蒸留のどちらを使うかを選び、理由を述べる：還流ではカルボン酸、蒸留ではアルデヒドが得られる。",

    // What you need to be able to do > checklist > span
    "Explain the safe choices: granules against bumping, a mantle or water bath instead of a flame, cold water in at the bottom of the condenser.": "安全のための選び方を説明する：突沸を防ぐ沸騰石、炎ではなくマントルヒーターか湯浴、冷却器の下から入れる冷水。",

    // What you need to be able to do > checklist > span
    "Write equations with [O] for each oxidation, and name the organic product.": "それぞれの酸化の反応式を [O] を使って書き、生じる有機化合物の名前を答える。",

    // What you need to be able to do > checklist > span
    "Use bromine water to tell an alkene from an alkane, and say why the test is shaken in the dark.": "臭素水でアルケンとアルカンを見分け、この検出反応を暗所で振り混ぜて行う理由を答える。",

    // What you need to be able to do > checklist > span
    "Describe how a liquid product is purified: wash, dry, distil, and say what each step removes.": "液体の生成物の精製方法を説明する：洗う、乾燥する、蒸留する。それぞれの操作で何が除かれるかも答える。",

    // What you need to be able to do > checklist > span
    "Work out a theoretical yield from the limiting reagent and a percentage yield, with its uncertainty, and give reasons why it is below 100 %.": "制限試薬から理論収量を求め、収率 (%) を不確かさとともに計算し、100 % より小さくなる理由を挙げる。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors and suggest improvements that fix them.": "偶然誤差と系統誤差を見分け、それらを減らす改善策を提案する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain the bromine test with the mechanism of electrophilic addition: the induced dipole in Br<sub>2</sub> and the carbocation.": "求電子付加の機構で臭素水の反応を説明する：Br<sub>2</sub> に生じる誘起双極子とカルボカチオン。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背景にある化学",

    // The chemistry behind it > h3
    "A. Oxidation of alcohols": "A. アルコールの酸化",

    // The chemistry behind it > p
    "What happens depends on the class of the alcohol. Acidified potassium dichromate(VI) is an oxidizing agent, written [O] in equations. The orange dichromate(VI) ion is reduced, and the colour changes to green as chromium(III) forms.": "何が起こるかは、アルコールの種類によって決まります。硫酸酸性の二クロム酸カリウム(VI)は酸化剤で、反応式では [O] と書きます。橙色の二クロム酸(VI)イオンが還元され、クロム(III)ができるので、色は緑色に変わります。",

    // The chemistry behind it > table > caption
    "Oxidation with acidified potassium dichromate(VI)": "硫酸酸性の二クロム酸カリウム(VI)による酸化",

    // The chemistry behind it > table > th
    // widget string (assets/js/widgets-lab-organic.js)
    "Alcohol": "アルコール",

    // The chemistry behind it > table > th
    // widget string (assets/js/widgets-lab-organic.js)
    "Apparatus": "器具",

    // The chemistry behind it > table > th
    "Product": "生成物",

    // The chemistry behind it > table > th
    "Equation": "反応式",

    // The chemistry behind it > table > th
    "ethanol (primary)": "ethanol（第一級）",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-organic.js)
    "distillation": "蒸留",

    // The chemistry behind it > table > td
    "ethanal": "ethanal",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-organic.js)
    "reflux": "還流",

    // The chemistry behind it > table > td
    "ethanoic acid": "ethanoic acid",

    // The chemistry behind it > table > th
    "propan-2-ol (secondary)": "propan-2-ol（第二級）",

    // The chemistry behind it > table > td
    "either": "どちらでもよい",

    // The chemistry behind it > table > td
    "propanone": "propanone",

    // The chemistry behind it > table > th
    "2-methylpropan-2-ol (tertiary)": "2-methylpropan-2-ol（第三級）",

    // The chemistry behind it > table > td
    "no reaction": "反応しない",

    // The chemistry behind it > table > td
    "the mixture stays orange": "混合物は橙色のまま",

    // The chemistry behind it > p
    "The aldehyde boils at a much lower temperature than the alcohol, because it cannot form hydrogen bonds with itself (ethanal about 20 °C, ethanol about 78 °C, ethanoic acid about 118 °C; textbook values). That is why the choice of apparatus matters. In <strong>distillation</strong> the ethanal vapour leaves the flask as soon as it forms, so it is not oxidized further, and it is collected in a receiver kept in ice. Under <strong>reflux</strong> a vertical condenser sends everything back into the flask, so the ethanal stays in the hot oxidizing mixture and goes on to ethanoic acid. For the full story see <a href=\"../topics/r3-2.html#alcohol-oxidation\">oxidation of alcohols</a> in Reactivity 3.2.": "アルデヒドは、分子どうしで水素結合をつくれないので、アルコールよりずっと低い温度で沸騰します（ethanal は約 20 °C、ethanol は約 78 °C、ethanoic acid は約 118 °C。教科書の値です）。そのため、器具の選び方が重要になります。<strong>蒸留</strong>では、ethanal の蒸気ができるとすぐにフラスコから出ていくので、それ以上酸化されず、氷で冷やした受器に集められます。<strong>還流</strong>では、垂直につけた冷却器がすべてをフラスコに戻すので、ethanal は熱い酸化性の混合物の中にとどまり、ethanoic acid まで酸化されます。詳しくは Reactivity 3.2 の<a href=\"../topics/r3-2.html#alcohol-oxidation\">アルコールの酸化</a>を見てください。",

    // The chemistry behind it > h3
    "B. The bromine water test": "B. 臭素水の検出反応",

    // The chemistry behind it > p
    "Bromine water is orange. An <strong>alkene</strong> decolourizes it: the bromine adds across the C=C bond, so the colour changes from orange to colourless. An <strong>alkane</strong> does not decolourize it in the dark, because there is no C=C bond to add to. Bromine is more soluble in the organic layer than in water, so when an alkane is shaken with bromine water the upper (organic) layer takes the orange-brown colour and the lower layer becomes paler. In strong light an alkane does react slowly by radical substitution (<a href=\"../topics/r3-3.html\">Reactivity 3.3</a>), giving a bromoalkane and misty fumes of hydrogen bromide, so the test should be done in the dark or in dim light. See <a href=\"../topics/r3-4.html#addition\">electrophilic addition</a> in Reactivity 3.4.": "臭素水は橙色です。<strong>アルケン</strong>は臭素水の色を消します。臭素が C=C 結合に付加するので、色が橙色から無色に変わります。<strong>アルカン</strong>は、付加できる C=C 結合がないので、暗所では臭素水の色を消しません。臭素は水より有機層によく溶けるので、アルカンを臭素水と振り混ぜると、上の（有機）層が橙褐色になり、下の層は色がうすくなります。強い光の下では、アルカンはラジカル置換反応（<a href=\"../topics/r3-3.html\">Reactivity 3.3</a>）でゆっくり反応し、ブロモアルカンと、臭化水素の白いもや状の煙ができます。そのため、この検出反応は暗所か薄暗い場所で行います。Reactivity 3.4 の<a href=\"../topics/r3-4.html#addition\">求電子付加</a>も見てください。",

    // The chemistry behind it > p
    "Hex-1-ene reacts to give 1,2-dibromohexane.": "hex-1-ene は反応して 1,2-dibromohexane になります。",

    // The chemistry behind it > Additional HL > h4
    "Why bromine adds to an alkene (Additional HL)": "臭素がアルケンに付加する理由（Additional HL）",

    // The chemistry behind it > Additional HL > p
    "Bromine is not polar, but the electrons in the C=C bond repel the electrons in the Br–Br bond as the molecule approaches, which <strong>induces a dipole</strong>. The nearer Br becomes δ+. The pair of electrons in the C=C bond forms a new bond to this Br, and the Br–Br bond breaks heterolytically, giving Br<sup>−</sup> and a <strong>carbocation</strong>. The bromide ion then uses a lone pair to attack the carbocation. The alkene is the nucleophile and bromine is the electrophile. This is the same mechanism as for hydrogen bromide, described in <a href=\"../topics/r3-4h.html#addition\">electrophilic addition mechanisms</a>.": "臭素は極性分子ではありませんが、Br–Br 結合の電子は、分子が近づくと C=C 結合の電子と反発し、<strong>双極子が誘起</strong>されます。近いほうの Br が δ+ になります。C=C 結合の電子対がこの Br と新しい結合をつくり、Br–Br 結合は不均等に開裂して、Br<sup>−</sup> と<strong>カルボカチオン</strong>ができます。次に臭化物イオンが非共有電子対を使ってカルボカチオンを攻撃します。アルケンは求核剤、臭素は求電子剤としてはたらきます。これは臭化水素の場合と同じ機構で、<a href=\"../topics/r3-4h.html#addition\">求電子付加の機構</a>で説明しています。",

    // The chemistry behind it > Additional HL > p
    "An alkane has no region of high electron density, so Br<sub>2</sub> is not polarized and there is no ionic reaction. This is why an alkane does not decolourize bromine water in the dark.": "アルカンには電子密度の高い部分がないので、Br<sub>2</sub> は分極せず、イオンが関わる反応は起こりません。これが、アルカンが暗所で臭素水の色を消さない理由です。",

    // The chemistry behind it > h3
    "C. Making an ester": "C. エステルの合成",

    // The chemistry behind it > p
    "An alcohol and a carboxylic acid react to make an ester and water. A few drops of concentrated sulfuric acid act as a catalyst, and also take up some of the water. Ethanol and ethanoic acid give ethyl ethanoate:": "アルコールとカルボン酸が反応すると、エステルと水ができます。濃硫酸を数滴加えると触媒としてはたらき、水の一部も吸収します。ethanol と ethanoic acid からは ethyl ethanoate ができます。",

    // The chemistry behind it > p
    "The reaction is reversible. The equilibrium constant is about 4 for this reaction (a textbook value), so with equal amounts of each reactant only about two thirds of them can turn into ester (<a href=\"../topics/r2-3.html\">Reactivity 2.3</a>). Using an excess of one reagent shifts the equilibrium to the right. Heating under reflux makes the reaction fast enough to reach equilibrium in a lesson, and keeps the volatile ethanol and ester in the flask.": "この反応は可逆反応です。この反応の平衡定数は約 4 なので（教科書の値）、反応物を同じ物質量ずつ混ぜると、エステルに変わるのは約 3 分の 2 までです（<a href=\"../topics/r2-3.html\">Reactivity 2.3</a>）。一方の試薬を過剰に使うと、平衡は右に移ります。還流で加熱すると、1 回の授業のうちに平衡に達する速さになり、揮発しやすい ethanol とエステルもフラスコの中にとどまります。",

    // The chemistry behind it > p
    "The mixture after reflux contains the ester, unreacted ethanol, unreacted ethanoic acid, water and sulfuric acid. Each is removed in turn: sodium hydrogencarbonate solution neutralizes the acids (carbon dioxide forms) and washes out most of the ethanol, drying removes water, and distillation separates the ester (boiling point about 77 °C) from anything less volatile. Ethanol boils at almost the same temperature as the ester, so distillation cannot separate them: they must be washed out first.": "還流のあとの混合物には、エステル、未反応の ethanol、未反応の ethanoic acid、水、硫酸が含まれています。これらを順に取り除きます。炭酸水素ナトリウム水溶液は酸を中和し（二酸化炭素ができます）、ethanol の大部分も洗い流します。乾燥は水を除き、蒸留はエステル（沸点は約 77 °C）を、揮発しにくいものから分けます。ethanol の沸点はエステルとほぼ同じなので、蒸留では分けられません。先に洗い流しておく必要があります。",

    // The chemistry behind it > not needed for IB > p
    "Part C is here for the practical skills (Tool 1: reflux, separating, drying, distillation) and for percentage yield and equilibrium. You do not need to learn the mechanism of esterification, or the values used for losses in this virtual rig.": "パート C は、実験技術（ツール 1：還流、分離、乾燥、蒸留）と、収率や平衡を練習するためのものです。エステル化の機構や、この仮想の装置で損失に使われている値を覚える必要はありません。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、変数、安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> (A) to find out how the class of an alcohol and the apparatus decide the product of oxidation; (B) to use bromine water to tell an alkene from an alkane; (C) to make ethyl ethanoate, purify it, and find the percentage yield.": "<strong>目的：</strong>(A) アルコールの種類と器具が酸化の生成物をどう決めるかを調べる。(B) 臭素水でアルケンとアルカンを見分ける。(C) ethyl ethanoate をつくって精製し、収率を求める。",

    // Aim, variables and safety > table > caption
    "Variables (typical school practicals)": "変数（学校でよく行われる実験の例）",

    // Aim, variables and safety > table > th
    "Part": "パート",

    // Aim, variables and safety > table > th
    "Type": "種類",

    // Aim, variables and safety > table > th
    "Variable": "変数",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "測定のしかた、または同じにするしかた",

    // Aim, variables and safety > table > td
    "Independent": "独立変数",

    // Aim, variables and safety > table > td
    "class of alcohol; reflux or distillation": "アルコールの種類、還流か蒸留か",

    // Aim, variables and safety > table > td
    "chosen in turn: ethanol, propan-2-ol, 2-methylpropan-2-ol": "順に選ぶ：ethanol、propan-2-ol、2-methylpropan-2-ol",

    // Aim, variables and safety > table > td
    "Dependent": "従属変数",

    // Aim, variables and safety > table > td
    "colour of the mixture; temperature at the still head; product": "混合物の色、蒸留ヘッドの温度、生成物",

    // Aim, variables and safety > table > td
    "observation; thermometer (1 °C divisions, ±0.5 °C); test of the product": "観察、温度計（目盛り 1 °C、±0.5 °C）、生成物の検出",

    // Aim, variables and safety > table > td
    "Controlled": "制御変数",

    // Aim, variables and safety > table > td
    "volume of alcohol, volume and concentration of oxidizing mixture, heating time, heat source": "アルコールの体積、酸化剤の混合物の体積と濃度、加熱時間、熱源",

    // Aim, variables and safety > table > td
    "measuring cylinder, same stock solution, stopwatch, same mantle setting": "メスシリンダー、同じ原液、ストップウォッチ、同じマントルヒーターの設定",

    // Aim, variables and safety > table > td
    "the sample (alkane or alkene)": "試料（アルカンまたはアルケン）",

    // Aim, variables and safety > table > td
    "2 cm<sup>3</sup> of each sample": "各試料 2 cm<sup>3</sup>",

    // Aim, variables and safety > table > td
    "colour of each layer": "各層の色",

    // Aim, variables and safety > table > td
    "observation, against a white background": "観察（白い背景で）",

    // Aim, variables and safety > table > td
    "volume of bromine water, shaking, light, time": "臭素水の体積、振り混ぜ方、光、時間",

    // Aim, variables and safety > table > td
    "same 2 cm<sup>3</sup>; same number of shakes; tubes kept in the dark": "同じ 2 cm<sup>3</sup>、振る回数は同じ、試験管は暗所に置く",

    // Aim, variables and safety > table > td
    "amount of one reactant, time under reflux, work-up steps": "一方の反応物の量、還流の時間、後処理の操作",

    // Aim, variables and safety > table > td
    "measuring cylinder (±0.1 cm<sup>3</sup>), stopwatch": "メスシリンダー（±0.1 cm<sup>3</sup>）、ストップウォッチ",

    // Aim, variables and safety > table > td
    "mass of product, boiling range, appearance": "生成物の質量、沸点の範囲、外観",

    // Aim, variables and safety > table > td
    "balance (±0.01 g), thermometer": "電子てんびん（±0.01 g）、温度計",

    // Aim, variables and safety > table > td
    "catalyst, heat source, washing volumes": "触媒、熱源、洗浄に使う液の体積",

    // Aim, variables and safety > table > td
    "same acid, same number of drops, same wash volume": "同じ酸、同じ滴数、洗浄液の体積は同じ",

    // Aim, variables and safety > h3
    "Equipment": "器具",

    // Aim, variables and safety > li
    "Round-bottomed flask (50 or 100 cm<sup>3</sup>), anti-bumping granules, Liebig condenser with rubber tubing, clamps and stand, electric heating mantle or hot water bath": "丸底フラスコ（50 または 100 cm<sup>3</sup>）、沸騰石、ゴム管をつけたリービッヒ冷却器、クランプとスタンド、電気のマントルヒーターまたは湯浴",

    // Aim, variables and safety > li
    "For distillation: still head, thermometer, a receiver (conical flask) standing in an ice bath": "蒸留の場合：蒸留ヘッド、温度計、氷浴に入れた受器（三角フラスコ）",

    // Aim, variables and safety > li
    "Test tubes with stoppers, dropping pipettes, 10 cm<sup>3</sup> measuring cylinders, separating funnel, anhydrous sodium sulfate, balance (±0.01 g)": "栓つきの試験管、スポイト、10 cm<sup>3</sup> のメスシリンダー、分液ろうと、無水硫酸ナトリウム、電子てんびん（±0.01 g）",

    // Aim, variables and safety > p
    "Wear chemical splash goggles and gloves. Acidified potassium dichromate(VI) is toxic, corrosive and a suspected carcinogen: avoid skin contact and keep all chromium waste in a labelled container, never down the sink. Ethanol, ethanal, the alkenes and ethyl ethanoate are highly flammable, and ethanal boils at about 20 °C and is harmful, so there must be no naked flames: heat with an electric mantle or a hot water bath, and keep the receiver in ice. Never heat a closed apparatus: the top of the condenser stays open. Always add anti-bumping granules before heating, or the liquid can boil suddenly and throw hot acid out. Bromine water is toxic and corrosive, and its vapour irritates the lungs: use it in a fume cupboard and keep the tubes stoppered. Concentrated sulfuric acid and glacial ethanoic acid are corrosive: add the acid to the alcohol slowly and with swirling. In the separating funnel, sodium hydrogencarbonate makes carbon dioxide with the acids: swirl before stoppering, then release the pressure by opening the tap often, with the funnel held upside down and pointing away from people.": "保護めがねと手袋をつけます。硫酸酸性の二クロム酸カリウム(VI)は、毒性があり、腐食性で、発がん性の疑いがあります。皮膚につけないようにし、クロムを含む廃液は、流しに捨てずに、ラベルをつけた容器に集めます。ethanol、ethanal、アルケン、ethyl ethanoate は引火性が高く、ethanal は沸点が約 20 °C で有害なので、裸火は使いません。電気のマントルヒーターか湯浴で加熱し、受器は氷で冷やします。密閉した装置は絶対に加熱せず、冷却器の上端は開けておきます。加熱の前には必ず沸騰石を入れます。入れないと、液が突然沸騰して、熱い酸が飛び出すことがあります。臭素水は毒性があり、腐食性で、蒸気は肺を刺激します。ドラフトの中で使い、試験管には栓をしておきます。濃硫酸と氷酢酸（glacial ethanoic acid）は腐食性があります。酸をアルコールにゆっくり、かき混ぜながら加えます。分液ろうとの中では、炭酸水素ナトリウムが酸と反応して二酸化炭素が出ます。栓をする前に振り混ぜ、栓をしたあとはろうとを逆さにして人のいない方に向け、コックをこまめに開けて圧力を抜きます。",

    // Method > h2
    "Method": "方法",

    // Method > h3
    // Run the experiment > h3
    "Part A: oxidation of alcohols": "パート A：アルコールの酸化",

    // Method > li
    "Put about 2 cm<sup>3</sup> of the alcohol and 10 cm<sup>3</sup> of acidified potassium dichromate(VI) solution into a round-bottomed flask, and add a few anti-bumping granules. <em>Why:</em> granules give small bubbles a place to form, so the liquid boils steadily and does not bump.": "アルコール約 2 cm<sup>3</sup> と、硫酸酸性の二クロム酸カリウム(VI)水溶液 10 cm<sup>3</sup> を丸底フラスコに入れ、沸騰石を数個加えます。<em>理由：</em>沸騰石があると小さな泡ができる場所ができるので、液が穏やかに沸騰し、突沸しません。",

    // Method > li
    "<strong>Reflux:</strong> fit a vertical condenser, with cold water entering at the bottom and leaving at the top, and heat gently with a mantle or hot water bath for about 20 minutes. <em>Why:</em> water enters at the bottom so the jacket fills completely; the condenser returns vapours to the flask, so the aldehyde cannot escape and is oxidized to the acid.": "<strong>還流：</strong>垂直の冷却器をつけ、冷水を下から入れて上から出します。マントルヒーターか湯浴で、約 20 分間、穏やかに加熱します。<em>理由：</em>水を下から入れると、冷却用のジャケットが水で満たされます。冷却器が蒸気をフラスコに戻すので、アルデヒドは逃げられず、酸に酸化されます。",

    // Method > li
    "<strong>Distillation:</strong> fit a still head with a thermometer, a downward condenser and a receiver in an ice bath. Heat until the temperature at the head is steady, and collect the liquid that distils at that temperature. <em>Why:</em> the aldehyde is the most volatile compound present, so it distils off before it is oxidized further. The thermometer bulb must be level with the side arm to read the boiling point of the vapour.": "<strong>蒸留：</strong>温度計つきの蒸留ヘッド、下向きの冷却器、氷浴に入れた受器をつけます。ヘッドの温度が一定になるまで加熱し、その温度で留出する液を集めます。<em>理由：</em>アルデヒドは、存在する化合物のうちもっとも揮発しやすいので、それ以上酸化される前に留出します。温度計の球部は、蒸気の沸点を正しく読むために、枝管の高さに合わせます。",

    // Method > li
    "Record the colour at the start and the end, the time at which green is first seen, the temperature at the head, and the smell of the product (by wafting, never by sniffing the tube).": "はじめと終わりの色、緑色が最初に見えた時刻、ヘッドの温度、生成物のにおいを記録します（においは手であおいで確かめます。試験管を直接かいではいけません）。",

    // Method > li
    "Repeat with the other alcohols.": "ほかのアルコールでもくり返します。",

    // Method > h3
    "Part B: bromine water test": "パート B：臭素水の検出反応",

    // Method > li
    "Put 2 cm<sup>3</sup> of the sample in a test tube. In a fume cupboard, add 2 cm<sup>3</sup> of bromine water.": "試料 2 cm<sup>3</sup> を試験管に入れます。ドラフトの中で、臭素水 2 cm<sup>3</sup> を加えます。",

    // Method > li
    "Stopper the tube and shake it well, then stand it in a rack in the dark. <em>Why:</em> the sample and the water do not mix, so shaking is needed to bring the bromine and the sample into contact. Dark conditions prevent the slow reaction of alkanes with bromine in light.": "試験管に栓をしてよく振り、暗所の試験管立てに立てます。<em>理由：</em>試料と水は混ざらないので、臭素と試料を接触させるために振る必要があります。暗くしておくと、光があるときのアルカンと臭素のゆっくりした反応を防げます。",

    // Method > li
    "Record the colour of the upper and lower layers after 1 minute, and again after 15 minutes. Repeat with the other samples.": "1 分後と 15 分後に、上の層と下の層の色を記録します。ほかの試料でもくり返します。",

    // Method > h3
    "Part C: ethyl ethanoate": "パート C：ethyl ethanoate",

    // Method > li
    "Measure 5.0 cm<sup>3</sup> of ethanol and 6.0 cm<sup>3</sup> of glacial ethanoic acid into a dry flask. Add a few drops of concentrated sulfuric acid slowly, swirling, and add granules. <em>Why:</em> the acid is a catalyst, so the reaction reaches equilibrium in minutes instead of days.": "ethanol 5.0 cm<sup>3</sup> と氷酢酸 6.0 cm<sup>3</sup> を、乾いたフラスコに量り取ります。濃硫酸を数滴、かき混ぜながらゆっくり加え、沸騰石を入れます。<em>理由：</em>酸は触媒なので、反応は何日もかからず、数分で平衡に達します。",

    // Method > li
    "Heat under reflux for 30 minutes. <em>Why:</em> ethanol and the ester are volatile and flammable; reflux keeps them in the flask.": "30 分間、還流で加熱します。<em>理由：</em>ethanol とエステルは揮発しやすく、引火性があります。還流にするとフラスコの中にとどまります。",

    // Method > li
    "Cool, then pour into a separating funnel. Add 20 cm<sup>3</sup> of saturated sodium hydrogencarbonate solution, swirl, stopper and invert, releasing the pressure often. Run off the lower aqueous layer. Repeat until there is no more fizzing. <em>Why:</em> this neutralizes the ethanoic acid and sulfuric acid, and washes out the ethanol.": "冷まして、分液ろうとに注ぎます。飽和炭酸水素ナトリウム水溶液 20 cm<sup>3</sup> を加え、振り混ぜて栓をし、逆さにして、こまめに圧力を抜きます。下の水層を流し出します。泡が出なくなるまでくり返します。<em>理由：</em>ethanoic acid と硫酸が中和され、ethanol も洗い流されます。",

    // Method > li
    "Pour the upper ester layer into a dry flask and add anhydrous sodium sulfate until it no longer clumps. <em>Why:</em> it takes up the dissolved water.": "上のエステル層を乾いたフラスコに移し、固まらなくなるまで無水硫酸ナトリウムを加えます。<em>理由：</em>溶けている水を吸収します。",

    // Method > li
    "Decant into a dry distillation flask with granules. Distil, collecting the fraction that boils at 74–80 °C. <em>Why:</em> this separates the ester from the non-volatile residue.": "沸騰石を入れた乾いた蒸留フラスコに、液を傾けて移します。蒸留し、74〜80 °C で沸騰する留分を集めます。<em>理由：</em>エステルを、揮発しない残りから分けます。",

    // Method > li
    "Weigh the product in a pre-weighed flask. Record the boiling range and the smell of the product.": "あらかじめ質量を量ったフラスコに入れて、生成物の質量を量ります。生成物の沸点の範囲とにおいを記録します。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "実験をする",

    // Run the experiment > p
    "Each widget is a virtual version of one part. Every new run gives slightly different random results, as in a real lab. Unsafe or poor choices have consequences, as they would in a real lab.": "それぞれのウィジェットは、実験の 1 つのパートを仮想的に再現したものです。実際の実験室と同じように、実行するたびに少しずつ違うランダムな結果が出ます。危険な選び方や不適切な選び方をすると、実際の実験室と同じように、その結果が起こります。",

    // Run the experiment > widget > data-title attribute
    "Oxidation rig": "酸化の装置",

    // Run the experiment > widget > figcaption
    "The drawing shows the apparatus you chose. The graph appears for a distillation: it plots the temperature at the still head. Make a choice, press “Heat the mixture”, decide what was made, then check. Percentages in the answer are values from the model.": "図は、選んだ装置を示しています。グラフは蒸留のときに表示され、蒸留ヘッドの温度を表します。選択をして、「混合物を加熱する」を押し、何ができたかを判断してから、答え合わせをしましょう。答えに出てくる百分率は、モデルの値です。",

    // Run the experiment > h4
    "Runs to try": "試す実験",

    // Run the experiment > li
    "Ethanol, reflux, 20 min. What is the product, and what does it smell of?": "ethanol、還流、20 分。生成物は何で、どんなにおいがしますか。",

    // Run the experiment > li
    "Ethanol, distillation. What does the thermometer read while the product distils, and what happens to the reading later?": "ethanol、蒸留。生成物が留出しているあいだ、温度計は何度を示し、その後その示度はどうなりますか。",

    // Run the experiment > li
    "Propan-2-ol, reflux and then distillation. Does the apparatus change the product?": "propan-2-ol、還流したあとに蒸留。器具を変えると生成物は変わりますか。",

    // Run the experiment > li
    "2-Methylpropan-2-ol, and ethanol with dilute sulfuric acid only (the control).": "2-methylpropan-2-ol、そして希硫酸だけを加えた ethanol（対照実験）。",

    // Run the experiment > li
    "Heat without granules, then with a Bunsen flame. What goes wrong?": "沸騰石なしで加熱し、次にガスバーナーの炎で加熱します。何が問題になるでしょうか。",

    // Run the experiment > h3
    "Part B: the bromine water test": "パート B：臭素水の検出反応",

    // Run the experiment > widget > data-title attribute
    "Bromine water test": "臭素水の検出反応",

    // Run the experiment > widget > figcaption
    "Each test is added to your table. Choose “Unknown X”, test it, then decide whether it is an alkene or an alkane. Try “Do not shake” and “Strong light” to see why the method says what it says.": "行った検出反応は、すべて表に追加されます。「未知の試料 X」を選んで調べ、アルケンかアルカンかを判断しましょう。「振らない」と「強い光」も試して、方法に書かれているとおりにする理由を確かめましょう。",

    // Run the experiment > h3
    "Part C: making and purifying ethyl ethanoate": "パート C：ethyl ethanoate の合成と精製",

    // Run the experiment > widget > data-title attribute
    "Ester preparation": "エステルの合成",

    // Run the experiment > widget > figcaption
    "The theoretical yield uses the limiting reagent. A real chemist cannot see the “mass of ester” at each stage: they only see the final mass and its properties, so an impure or wet product can look like a good yield. Compare the percentage yield you work out from the balance with the true ester content that is revealed.": "理論収量は制限試薬をもとに求めます。実際の化学者は、各段階の「エステルの質量」を見ることはできません。見えるのは最終的な質量と生成物の性質だけなので、不純物を含む生成物や水を含む生成物でも、収量が多いように見えることがあります。電子てんびんの質量から求めた収率と、明らかにされる本当のエステルの含有量とを、くらべてみましょう。",

    // Run the experiment > li
    "Use the default settings. Work out the percentage yield from the mass on the balance.": "初期設定のままで実験します。電子てんびんの質量から収率 (%) を求めましょう。",

    // Run the experiment > li
    "Leave out the catalyst, then use 2 cm<sup>3</sup>. What changes, and what is the side effect of a large amount?": "触媒を入れずに実験し、次に 2 cm<sup>3</sup> 使います。何が変わりますか。多量に使うと、どんな副作用がありますか。",

    // Run the experiment > li
    "Shorten the time under reflux to 10 min, then lengthen it to 60 min. Does the yield keep rising?": "還流の時間を 10 分に短くし、次に 60 分に長くします。収率は上がり続けますか。",

    // Run the experiment > li
    "Use 8.0 cm<sup>3</sup> of ethanoic acid with 5.0 cm<sup>3</sup> of ethanol. Why is the yield higher?": "ethanol 5.0 cm<sup>3</sup> に対して、ethanoic acid 8.0 cm<sup>3</sup> を使います。収率が高くなるのはなぜですか。",

    // Run the experiment > li
    "Leave out the washes, then the drying, then the distillation. Look at the mass, the smell, the boiling range and the pH paper.": "洗浄をやめ、次に乾燥をやめ、次に蒸留をやめます。質量、におい、沸点の範囲、pH 試験紙を見ましょう。",

    // Run the experiment > key idea > p
    "The apparatus decides the product of an oxidation: distillation takes the aldehyde out of the reaction, reflux keeps it in. A tertiary alcohol never reacts because it has no hydrogen atom on the carbon bonded to the OH group.": "器具が酸化の生成物を決めます。蒸留ではアルデヒドが反応の場から取り出され、還流ではアルデヒドが反応の場にとどまります。第三級アルコールは、OH 基がついた炭素に水素原子がないので、決して反応しません。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "データの処理",

    // Processing the data > p
    "For Parts A and B the results are observations, and you must give them in full: “orange to green”, “orange to colourless”, not “it changed colour”. For Part C you also have measurements.": "パート A と B の結果は観察です。「色が変わった」ではなく、「橙色から緑色」「橙色から無色」のように、詳しく書かなければいけません。パート C には測定値もあります。",

    // Processing the data > table > caption
    "Raw data for the preparation of ethyl ethanoate": "ethyl ethanoate の合成の生データ",

    // Processing the data > table > th
    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-organic.js)
    "Quantity": "量",

    // Processing the data > table > th
    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-organic.js)
    "Value": "値",

    // Processing the data > table > th
    "Uncertainty": "不確かさ",

    // Processing the data > table > th
    "volume of ethanol": "ethanol の体積",

    // Processing the data > table > td
    "5.0 cm<sup>3</sup>": "5.0 cm<sup>3</sup>",

    // Processing the data > table > td
    "±0.1 cm<sup>3</sup>": "±0.1 cm<sup>3</sup>",

    // Processing the data > table > th
    "volume of ethanoic acid": "ethanoic acid の体積",

    // Processing the data > table > td
    "6.0 cm<sup>3</sup>": "6.0 cm<sup>3</sup>",

    // Processing the data > table > th
    "time under reflux": "還流の時間",

    // Processing the data > table > td
    "30 min": "30 min",

    // Processing the data > table > td
    "±1 min": "±1 min",

    // Processing the data > table > th
    "mass of empty flask": "空のフラスコの質量",

    // Processing the data > table > th
    "mass of flask and product": "フラスコと生成物の質量",

    // Processing the data > table > th
    "boiling range of the product": "生成物の沸点の範囲",

    // Processing the data > table > td
    "76.5 to 77.5 °C": "76.5 〜 77.5 °C",

    // Processing the data > p
    "Textbook values: density of ethanol 0.789 g cm<sup>−3</sup>, density of glacial ethanoic acid 1.05 g cm<sup>−3</sup>. Molar masses: ethanol 46.07, ethanoic acid 60.05, ethyl ethanoate 88.11 g mol<sup>−1</sup>.": "教科書の値：ethanol の密度 0.789 g cm<sup>−3</sup>、氷酢酸の密度 1.05 g cm<sup>−3</sup>。モル質量：ethanol 46.07、ethanoic acid 60.05、ethyl ethanoate 88.11 g mol<sup>−1</sup>。",

    // Processing the data > worked example > h3
    "The percentage yield of ethyl ethanoate": "ethyl ethanoate の収率",

    // Processing the data > worked example > p
    "Use the table above. The equation is <span class=\"chem\">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span>. Find the limiting reagent, the theoretical yield and the percentage yield.": "上の表を使います。反応式は <span class=\"chem\">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span> です。制限試薬、理論収量、収率を求めましょう。",

    // Processing the data > worked example > data-title attribute
    "Amount of each reactant": "それぞれの反応物の物質量",

    // Processing the data > worked example > p
    "Mass = volume × density, then <i>n</i> = <i>m</i> ÷ <i>M</i>.": "質量 = 体積 × 密度、次に <i>n</i> = <i>m</i> ÷ <i>M</i> を使います。",

    // Processing the data > worked example > maths line
    "<i>n</i>(ethanol) = 5.0 × 0.789 ÷ 46.07 = 0.0856 mol": "<i>n</i>(ethanol) = 5.0 × 0.789 ÷ 46.07 = 0.0856 mol",

    // Processing the data > worked example > maths line
    "<i>n</i>(ethanoic acid) = 6.0 × 1.05 ÷ 60.05 = 0.105 mol": "<i>n</i>(ethanoic acid) = 6.0 × 1.05 ÷ 60.05 = 0.105 mol",

    // Processing the data > worked example > data-title attribute
    "Limiting reagent": "制限試薬",

    // Processing the data > worked example > p
    "The ratio is 1 : 1, so the smaller amount runs out first.": "物質量の比は 1 : 1 なので、物質量の小さいほうが先になくなります。",

    // Processing the data > worked example > maths line
    "ethanol is limiting (0.0856 mol &lt; 0.105 mol)": "ethanol が制限試薬 (0.0856 mol &lt; 0.105 mol)",

    // Processing the data > worked example > data-title attribute
    // widget string (assets/js/widgets-lab-organic.js)
    "Theoretical yield": "理論収量",

    // Processing the data > worked example > p
    "1 mol of ethanol could make at most 1 mol of ester.": "ethanol 1 mol からは、エステルが最大で 1 mol できます。",

    // Processing the data > worked example > data-title attribute
    "Actual yield": "実際の収量",

    // Processing the data > worked example > p
    "The mass of the product is the difference between two balance readings.": "生成物の質量は、電子てんびんの 2 つの示度の差です。",

    // Processing the data > worked example > data-title attribute
    // Uncertainties > table > th
    "Percentage yield": "収率",

    // Processing the data > worked example > p
    "Actual ÷ theoretical × 100.": "実際の収量 ÷ 理論収量 × 100。",

    // Processing the data > worked example > p
    "Ethanol is limiting. Theoretical yield 7.54 g, percentage yield 48.0 %.": "ethanol が制限試薬です。理論収量は 7.54 g、収率は 48.0 % です。",

    // Processing the data > common mistake > p
    "Taking the limiting reagent by volume (6.0 cm<sup>3</sup> is more than 5.0 cm<sup>3</sup>, so “ethanoic acid is in excess”) happens to work here, but only by luck. Compare <em>amounts in mol</em>: densities and molar masses differ. Also, a yield above 100 % does not mean the reaction made extra product: it means the product is wet or impure.": "体積で制限試薬を決める（6.0 cm<sup>3</sup> は 5.0 cm<sup>3</sup> より多いので「ethanoic acid が過剰」とする）方法は、ここではたまたまうまくいきますが、偶然にすぎません。<em>mol で表した物質量</em>をくらべましょう。密度とモル質量が違うからです。また、収率が 100 % を超えても、反応で余分に生成物ができたわけではありません。生成物が水を含んでいるか、不純物を含んでいるということです。",

    // Processing the data > try it > p
    "In a second run, 8.0 cm<sup>3</sup> of ethanol and 6.0 cm<sup>3</sup> of ethanoic acid are refluxed with the catalyst. The mass of purified ester is 5.12 g. Calculate the percentage yield. Use the density and molar mass values above.": "2 回目の実験では、ethanol 8.0 cm<sup>3</sup> と ethanoic acid 6.0 cm<sup>3</sup> を、触媒とともに還流します。精製したエステルの質量は 5.12 g でした。収率を計算しなさい。上の密度とモル質量の値を使いましょう。",

    // Processing the data > try it > li
    "Find the amount in mol of each reactant, then decide which is limiting.": "それぞれの反応物の物質量を mol で求め、どちらが制限試薬かを決めましょう。",

    // Processing the data > try it > li
    "<i>n</i>(ethanol) = 0.137 mol and <i>n</i>(ethanoic acid) = 0.105 mol, so the acid is limiting. Now use 0.105 mol × 88.11.": "<i>n</i>(ethanol) = 0.137 mol、<i>n</i>(ethanoic acid) = 0.105 mol なので、酸が制限試薬です。次に 0.105 mol × 88.11 を使います。",

    // Processing the data > try it > maths line
    "<i>n</i>(ethanol) = 8.0 × 0.789 ÷ 46.07 = 0.137 mol; <i>n</i>(acid) = 6.0 × 1.05 ÷ 60.05 = 0.105 mol": "<i>n</i>(ethanol) = 8.0 × 0.789 ÷ 46.07 = 0.137 mol；<i>n</i>(acid) = 6.0 × 1.05 ÷ 60.05 = 0.105 mol",

    // Processing the data > try it > maths line
    "theoretical yield = 0.105 × 88.11 = 9.24 g": "理論収量 = 0.105 × 88.11 = 9.24 g",

    // Processing the data > try it > maths line
    "% yield = 5.12 ÷ 9.24 × 100 = 55.4 %": "収率 = 5.12 ÷ 9.24 × 100 = 55.4 %",

    // Processing the data > try it > p
    "The limiting reagent is the acid, not the ethanol, because the amount of ethanol is larger. The yield is higher than in the worked example because an excess of ethanol pushes the equilibrium to the right.": "ethanol の物質量のほうが大きいので、制限試薬は ethanol ではなく酸です。ethanol が過剰で平衡が右に移るので、収率は上の例題より高くなります。",

    // Processing the data > h3
    "Why is the yield below 100 %?": "収率が 100 % より小さくなるのはなぜですか",

    // Processing the data > p
    "With 5.0 cm<sup>3</sup> of ethanol and 6.0 cm<sup>3</sup> of acid and <i>K</i><sub>c</sub> = 4, the equilibrium could give at most about 73 % conversion of ethanol, which is 5.5 g of ester (a model value, from the equilibrium expression; this kind of equilibrium calculation is Additional HL, Reactivity 2.3.6). The measured 48 % is lower still, because of losses in the washes, in the separating funnel, in the drying agent and in the distillation flask and condenser, plus some time under reflux that was too short to reach equilibrium. These are all losses of product, not errors in the data.": "ethanol 5.0 cm<sup>3</sup>、酸 6.0 cm<sup>3</sup>、<i>K</i><sub>c</sub> = 4 の場合、平衡で ethanol が変化する割合は最大でも約 73 % で、エステルでは 5.5 g です（平衡の式から求めたモデルの値です。この種の平衡の計算は Additional HL の Reactivity 2.3.6 の内容です）。実際に測定した 48 % はこれよりさらに低くなっています。洗浄、分液ろうと、乾燥剤、蒸留フラスコと冷却器での損失があることに加え、還流の時間が短くて平衡に達していなかった分もあるからです。これらはすべて生成物の損失であり、データの誤りではありません。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確かさ",

    // Uncertainties > p
    "The 10 cm<sup>3</sup> measuring cylinder is read to ±0.1 cm<sup>3</sup>, the balance to ±0.01 g, and the thermometer (1 °C divisions) to ±0.5 °C.": "10 cm<sup>3</sup> のメスシリンダーは ±0.1 cm<sup>3</sup>、電子てんびんは ±0.01 g、温度計（目盛り 1 °C）は ±0.5 °C まで読みます。",

    // Uncertainties > table > caption
    "Uncertainties for the ethyl ethanoate result": "ethyl ethanoate の結果の不確かさ",

    // Uncertainties > table > th
    "How the uncertainty is found": "不確かさの求め方",

    // Uncertainties > table > th
    "Volume of ethanol": "ethanol の体積",

    // Uncertainties > table > td
    "<span class=\"mono\">5.0 ± 0.1 cm³</span>": "<span class=\"mono\">5.0 ± 0.1 cm³</span>",

    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-organic.js)
    "Mass of product": "生成物の質量",

    // Uncertainties > table > td
    "a difference of two readings: add the absolute uncertainties, 0.01 + 0.01": "2 つの示度の差：絶対不確かさを足す、0.01 + 0.01",

    // Uncertainties > table > th
    "Percentage uncertainty in the mass": "質量の百分率不確かさ",

    // Uncertainties > table > td
    "a quotient: add the percentage uncertainties, 2.0 % + 0.55 % = 2.6 %; 2.6 % of 48.0 is 1.2, which is given as ±1 %": "商：百分率不確かさを足す、2.0 % + 0.55 % = 2.6 %；48.0 の 2.6 % は 1.2 で、±1 % と表す",

    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-organic.js)
    "Boiling range": "沸点の範囲",

    // Uncertainties > table > td
    "the mid-point of 76.5 to 77.5 °C; one reading is ±0.5 °C": "76.5 〜 77.5 °C の中点；1 回の読みは ±0.5 °C",

    // Uncertainties > p
    "The literature boiling point of ethyl ethanoate is about 77 °C, so the boiling range agrees with it within the uncertainty of the thermometer (percentage uncertainty 0.5 ÷ 77.0 × 100 = 0.65 %). A narrow range close to the literature value is evidence of purity, but it does not prove it.": "ethyl ethanoate の文献上の沸点は約 77 °C なので、沸点の範囲は温度計の不確かさの範囲内で文献値と一致しています（百分率不確かさは 0.5 ÷ 77.0 × 100 = 0.65 %）。文献値に近い狭い範囲は、純度が高い証拠になりますが、純粋であることを証明するものではありません。",

    // Uncertainties > p
    "The uncertainty in the percentage yield (±1 %) is small compared with the gap between the percentage yield and 100 % (52 %). The gap is therefore caused by incomplete reaction and by losses, not by the instruments. For the same reason, a student cannot blame “measuring error” for a low yield.": "収率の不確かさ (±1 %) は、収率と 100 % の差 (52 %) にくらべて小さいです。したがって、この差は、器具ではなく、反応が完全に進まなかったことと損失が原因です。同じ理由で、収率が低いことを「測定の誤差」のせいにはできません。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give the absolute uncertainty to one significant figure, and the value to the same decimal place. For a mass found by difference, add the absolute uncertainties of both readings. For a product or quotient, add the percentage uncertainties.": "絶対不確かさは有効数字 1 桁で表し、値も同じ小数の位までそろえます。差から求めた質量では、2 つの示度の絶対不確かさを足します。積や商では、百分率不確かさを足します。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差と改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評価：誤差と改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter results both ways. <dfn data-def=\"Errors that shift every result in the same direction, for example a product that is always wet. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way. In preparations, most of the reasons for a low yield are not errors in measuring but losses of product, so you must say what was lost and where.": "<dfn data-def=\"読みを真の値の上下に予測できないようにばらつかせる誤差。くり返して平均をとると、影響が小さくなる。\">偶然誤差 <span class=\"en-term\">(random errors)</span></dfn>は、結果を両方向にばらつかせます。<dfn data-def=\"すべての結果を同じ向きにずらす誤差。たとえば、生成物がいつも水を含んでいる場合。くり返しても小さくならない。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>は、すべての結果を同じ向きにずらします。物質の合成では、収率が低い理由の大部分は測定の誤りではなく生成物の損失なので、何がどこで失われたかを述べなければなりません。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "読みを真の値の上下に予測できないようにばらつかせる誤差。くり返して平均をとると、影響が小さくなる。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction, for example a product that is always wet. Repeating does not reduce them.": "すべての結果を同じ向きにずらす誤差。たとえば、生成物がいつも水を含んでいる場合。くり返しても小さくならない。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差の原因",

    // Evaluation: errors and improvements > table > th
    "Effect on the result": "結果への影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "現実的な改善",

    // Evaluation: errors and improvements > table > td
    "Oxidation: heated too long during distillation": "酸化：蒸留で加熱しすぎた",

    // Evaluation: errors and improvements > table > td
    "The head temperature rises, and unreacted alcohol (and some water) distils over. The distillate is not pure aldehyde.": "ヘッドの温度が上がり、未反応のアルコール（と一部の水）が留出する。留出液は純粋なアルデヒドではなくなる。",

    // Evaluation: errors and improvements > table > td
    "Stop collecting when the head temperature rises above the boiling point of the aldehyde; add the dichromate to the hot alcohol slowly.": "ヘッドの温度がアルデヒドの沸点を超えたら集めるのをやめる。二クロム酸塩は熱いアルコールにゆっくり加える。",

    // Evaluation: errors and improvements > table > td
    "Oxidation: reflux time too short": "酸化：還流の時間が短すぎた",

    // Evaluation: errors and improvements > table > td
    "The aldehyde has not all reached the acid, so the product is a mixture.": "アルデヒドがすべては酸まで酸化されていないので、生成物は混合物になる。",

    // Evaluation: errors and improvements > table > td
    "Reflux for longer, until the smell of the aldehyde has gone.": "アルデヒドのにおいがなくなるまで、長く還流する。",

    // Evaluation: errors and improvements > table > td
    "Bromine test: not shaken": "臭素水の検出反応：振らなかった",

    // Evaluation: errors and improvements > table > td
    "The bromine and the alkene do not mix, so the colour fades only slowly at the boundary and the test looks negative.": "臭素とアルケンが混ざらないので、境目で色がゆっくり薄くなるだけで、陰性のように見える。",

    // Evaluation: errors and improvements > table > td
    "Stopper the tube and shake well.": "試験管に栓をして、よく振る。",

    // Evaluation: errors and improvements > table > td
    "Bromine test: done in strong light": "臭素水の検出反応：強い光の下で行った",

    // Evaluation: errors and improvements > table > td
    "Alkanes react slowly by radical substitution, so the colour fades and the alkane may be mistaken for an alkene.": "アルカンがラジカル置換でゆっくり反応して色が薄くなり、アルカンをアルケンと間違えるおそれがある。",

    // Evaluation: errors and improvements > table > td
    "Keep the tubes in the dark, and compare with a tube that has not been shaken.": "試験管を暗所に置き、振っていない試験管とくらべる。",

    // Evaluation: errors and improvements > table > td
    "Ester: equilibrium not complete (time too short, no catalyst)": "エステル：平衡に達していない（時間が短すぎる、触媒がない）",

    // Evaluation: errors and improvements > table > td
    "Systematic: yield is lower than the equilibrium limit.": "系統誤差：収率が平衡の限界より低くなる。",

    // Evaluation: errors and improvements > table > td
    "Reflux for 30 min or longer, and use the catalyst.": "30 min 以上還流し、触媒を使う。",

    // Evaluation: errors and improvements > table > td
    "Ester: reaction is reversible": "エステル：反応が可逆反応である",

    // Evaluation: errors and improvements > table > td
    "Systematic: yield is limited to about 70 % even with perfect technique.": "系統誤差：技術が完璧でも、収率は約 70 % に制限される。",

    // Evaluation: errors and improvements > table > td
    "Use an excess of one cheap reagent, or remove the water.": "安価な試薬の一方を過剰に使うか、水を除く。",

    // Evaluation: errors and improvements > table > td
    "Ester: product left in the funnel and glassware": "エステル：生成物が分液ろうとやガラス器具に残った",

    // Evaluation: errors and improvements > table > td
    "Loss of product, so the yield is too low. Some ester also dissolves in the aqueous layer.": "生成物が失われるので、収率が低くなりすぎる。エステルの一部は水層にも溶ける。",

    // Evaluation: errors and improvements > table > td
    "Use saturated hydrogencarbonate solution (the ester is less soluble in it), drain the layers carefully, avoid unnecessary transfers and do not wash more than needed.": "飽和炭酸水素ナトリウム水溶液を使う（エステルはこれに溶けにくい）。層を慎重に分け、不必要な移し替えは避け、必要以上に洗わない。",

    // Evaluation: errors and improvements > table > td
    "Ester: not washed or not dried": "エステル：洗浄しなかった、または乾燥しなかった",

    // Evaluation: errors and improvements > table > td
    "The product contains ethanol, acid or water, so its mass is too high and the yield looks too high; the boiling range is wide, or the liquid is cloudy.": "生成物に ethanol、酸、水が含まれるので、質量が大きくなりすぎて収率が高く見える。沸点の範囲が広くなったり、液が白くにごったりする。",

    // Evaluation: errors and improvements > table > td
    "Wash until no more gas forms, dry until the drying agent no longer clumps, then distil.": "気体が出なくなるまで洗い、乾燥剤が固まらなくなるまで乾燥し、そのあとで蒸留する。",

    // Evaluation: errors and improvements > table > td
    "Ester: heated in an open flask": "エステル：開いたフラスコで加熱した",

    // Evaluation: errors and improvements > table > td
    "The ethanol and ester evaporate, so the yield is lower, and the flammable vapour is a fire risk.": "ethanol とエステルが蒸発して収率が低くなり、引火性の蒸気は火災の危険にもなる。",

    // Evaluation: errors and improvements > table > td
    "Always use reflux.": "必ず還流を使う。",

    // Evaluation: errors and improvements > table > td
    "Reading the cylinder or balance": "メスシリンダーや電子てんびんの読み",

    // Evaluation: errors and improvements > table > td
    "Random, small compared with the losses above.": "偶然誤差。上の損失にくらべて小さい。",

    // Evaluation: errors and improvements > table > td
    "Read at eye level; use a pipette for small volumes.": "目の高さで読む。少量の体積にはピペットを使う。",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” earns no marks. Say what was lost or what was present (for example water or ethanol in the product), say which way it moves the percentage yield, and give an improvement that fixes it.": "「ヒューマンエラー」では得点になりません。何が失われたか、何が含まれていたか（たとえば生成物の中の水や ethanol）を述べ、それが収率をどちらに動かすかを述べ、それを解消する改善策を挙げましょう。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "演習問題",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check. Questions that use Additional HL content (the mechanism, or equilibrium calculations) are marked.": "これらの問題は Paper 1B の形式で、いま行った実験をもとにつくられています。まず紙の上で解いてから、答え合わせをしましょう。Additional HL の内容（機構や平衡の計算）を使う問題には印がついています。",

    // Exam practice > data-title attribute
    "Lab 18 exam practice": "実験 18 の試験対策",

    // Exam practice > not needed for IB > p
    "You do not need the mechanism of the oxidation or the full ionic equation with dichromate(VI) ions: the equation with [O] is enough. At SL you do not need the mechanism of the addition of bromine. Esterification is used in this lab for technique and for yield; check what your teacher expects you to know about the reaction itself.": "酸化の機構や、二クロム酸(VI)イオンを使ったイオン反応式の全体は必要ありません。[O] を使った反応式で十分です。SL では、臭素の付加の機構も必要ありません。この実験では、エステル化は実験技術と収率のために使っています。反応そのものについてどこまで知っておく必要があるかは、担当の先生に確認してください。",

    // widget string (assets/js/widgets-lab-organic.js)
    "No runs yet.": "まだ実験がありません。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Check": "答え合わせ",

    // widget string (assets/js/widgets-lab-organic.js)
    "a sharp, vinegar smell": "鋭い酢のようなにおい",

    // widget string (assets/js/widgets-lab-organic.js)
    "Hex-1-ene": "Hex-1-ene",

    // widget string (assets/js/widgets-lab-organic.js)
    "Ethanol (primary)": "Ethanol（第一級）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Propan-1-ol (primary)": "Propan-1-ol（第一級）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Propan-2-ol (secondary)": "Propan-2-ol（第二級）",

    // widget string (assets/js/widgets-lab-organic.js)
    "2-Methylpropan-2-ol (tertiary)": "2-Methylpropan-2-ol（第三級）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Hexane (alkane)": "Hexane（アルカン）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Cyclohexane (alkane)": "Cyclohexane（アルカン）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Hex-1-ene (alkene)": "Hex-1-ene（アルケン）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Cyclohexene (alkene)": "Cyclohexene（アルケン）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Alcohol (2.0 cm³)": "アルコール (2.0 cm³)",

    // widget string (assets/js/widgets-lab-organic.js)
    "Reagent": "試薬",

    // widget string (assets/js/widgets-lab-organic.js)
    "Acidified potassium dichromate(VI), orange": "硫酸酸性の二クロム酸カリウム(VI)、橙色",

    // widget string (assets/js/widgets-lab-organic.js)
    "Dilute sulfuric acid only (control)": "希硫酸のみ（対照）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Heat under reflux": "還流で加熱する",

    // widget string (assets/js/widgets-lab-organic.js)
    "Distil off the product as it forms": "生成物ができるそばから留出させる",

    // widget string (assets/js/widgets-lab-organic.js)
    "Heat source": "熱源",

    // widget string (assets/js/widgets-lab-organic.js)
    "Electric heating mantle": "電気のマントルヒーター",

    // widget string (assets/js/widgets-lab-organic.js)
    "Hot water bath": "湯浴",

    // widget string (assets/js/widgets-lab-organic.js)
    "Bunsen burner flame": "ガスバーナーの炎",

    // widget string (assets/js/widgets-lab-organic.js)
    "Anti-bumping granules": "沸騰石",

    // widget string (assets/js/widgets-lab-organic.js)
    "Added": "入れる",

    // widget string (assets/js/widgets-lab-organic.js)
    "Not added": "入れない",

    // widget string (assets/js/widgets-lab-organic.js)
    "Heating time": "加熱時間",

    // widget string (assets/js/widgets-lab-organic.js)
    "Heat the mixture": "混合物を加熱する",

    // widget string (assets/js/widgets-lab-organic.js)
    "New run": "新しい実験",

    // widget string (assets/js/widgets-lab-organic.js)
    "What is the main organic product?": "主な有機化合物は何ですか",

    // widget string (assets/js/widgets-lab-organic.js)
    "Choose…": "選択…",

    // widget string (assets/js/widgets-lab-organic.js)
    "An aldehyde": "アルデヒド",

    // widget string (assets/js/widgets-lab-organic.js)
    "A ketone": "ケトン",

    // widget string (assets/js/widgets-lab-organic.js)
    "A carboxylic acid": "カルボン酸",

    // widget string (assets/js/widgets-lab-organic.js)
    "No oxidation: no reaction": "酸化されない：反応しない",

    // widget string (assets/js/widgets-lab-organic.js)
    "Check my conclusion": "結論を確かめる",

    // widget string (assets/js/widgets-lab-organic.js)
    "Colour of the mixture": "混合物の色",

    // widget string (assets/js/widgets-lab-organic.js)
    "Thermometer at the still head": "蒸留ヘッドの温度計",

    // widget string (assets/js/widgets-lab-organic.js)
    "Apparatus. Left or centre: a round-bottomed flask with a vertical condenser for reflux, or a flask with a still head, thermometer, downward condenser and a receiver in ice for distillation. The colour of the mixture is named in the readout below.": "装置。左または中央：還流用の、垂直の冷却器をつけた丸底フラスコ、または蒸留用の、蒸留ヘッド、温度計、下向きの冷却器、氷に入れた受器をつけたフラスコ。混合物の色は下の表示に書かれています。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Not heated yet.": "まだ加熱していません。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Heat the mixture first, then decide what was made.": "先に混合物を加熱してから、何ができたかを判断しましょう。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Choose an answer first.": "先に答えを選びましょう。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Correct.": "正解です。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Not quite.": "おしいです。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Nothing was oxidized: the mixture stayed {c}, so there was no reaction (the alcohol is tertiary, or there was no oxidizing agent).": "何も酸化されませんでした。混合物は{c}のままだったので、反応は起こっていません（アルコールが第三級であるか、酸化剤がありませんでした）。",

    // widget string (assets/js/widgets-lab-organic.js)
    "colourless": "無色",

    // widget string (assets/js/widgets-lab-organic.js)
    "orange": "橙色",

    // widget string (assets/js/widgets-lab-organic.js)
    "The main product is {n} ({f}).": "主な生成物は {n} ({f}) です。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Primary alcohols are oxidized in two steps: {a} then {b}.": "第一級アルコールは 2 段階で酸化されます：{a}、次に {b}。",

    // widget string (assets/js/widgets-lab-organic.js)
    "left in the flask: {x} % alcohol, {y} % ketone": "フラスコに残る量：アルコール {x} %、ケトン {y} %",

    // widget string (assets/js/widgets-lab-organic.js)
    "collected in the receiver: {z} % ketone": "受器に集まる量：ケトン {z} %",

    // widget string (assets/js/widgets-lab-organic.js)
    "left in the flask: {x} % alcohol, {y} % aldehyde, {z} % acid": "フラスコに残る量：アルコール {x} %、アルデヒド {y} %、酸 {z} %",

    // widget string (assets/js/widgets-lab-organic.js)
    "collected in the receiver: {y} % aldehyde, {x} % alcohol": "受器に集まる量：アルデヒド {y} %、アルコール {x} %",

    // widget string (assets/js/widgets-lab-organic.js)
    "in the flask: {x} % alcohol, {y} % aldehyde, {z} % acid": "フラスコの中：アルコール {x} %、アルデヒド {y} %、酸 {z} %",

    // widget string (assets/js/widgets-lab-organic.js)
    "Model values, as a percentage of the alcohol you started with:": "はじめのアルコールに対する百分率で表したモデルの値：",

    // widget string (assets/js/widgets-lab-organic.js)
    "Stopped by the teacher.": "先生に止められました。",

    // widget string (assets/js/widgets-lab-organic.js)
    "{a} and its vapour are flammable, and the vapour from the apparatus can reach a naked flame. Use an electric heating mantle or a hot water bath, with no flames in the room.": "{a} とその蒸気は引火性があり、装置から出た蒸気が裸火に届くことがあります。電気のマントルヒーターか湯浴を使い、部屋に火を置かないようにしましょう。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Not heated.": "加熱していません。",

    // widget string (assets/js/widgets-lab-organic.js)
    "The mixture bumped.": "混合物が突沸しました。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Without anti-bumping granules the liquid became superheated, then boiled suddenly and threw hot, acidic, chromium-containing liquid up the apparatus. In a real laboratory you would stop, switch off the heat and clear up. Add granules and run again.": "沸騰石がないと、液が過熱状態になり、突然沸騰して、熱くて酸性でクロムを含む液が装置の上のほうまで飛び散りました。実際の実験室では、加熱を止めて、火を消し、片づけます。沸騰石を入れて、もう一度実験しましょう。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Spilt: run stopped.": "こぼれました：実験を中止しました。",

    // widget string (assets/js/widgets-lab-organic.js)
    "colourless (no dichromate)": "無色（二クロム酸塩なし）",

    // widget string (assets/js/widgets-lab-organic.js)
    "stays orange for the whole {m} min": "{m} 分のあいだずっと橙色のまま",

    // widget string (assets/js/widgets-lab-organic.js)
    "orange to green; first green seen after about {m} min": "橙色から緑色。最初に緑色が見えたのは約 {m} 分後",

    // widget string (assets/js/widgets-lab-organic.js)
    "steady at about {T} °C (graph below)": "約 {T} °C で一定（下のグラフ）",

    // widget string (assets/js/widgets-lab-organic.js)
    "{T} °C at the end": "最後は {T} °C",

    // widget string (assets/js/widgets-lab-organic.js)
    "steady at about {T} °C for a while, then rises again": "しばらく約 {T} °C で一定で、その後ふたたび上がる",

    // widget string (assets/js/widgets-lab-organic.js)
    "rises slowly towards {T} °C": "{T} °C に向けてゆっくり上がる",

    // widget string (assets/js/widgets-lab-organic.js)
    "Receiver (cooled in ice)": "受器（氷で冷却）",

    // widget string (assets/js/widgets-lab-organic.js)
    "colourless liquid collects, with {s}": "無色の液が集まる（{s}）",

    // widget string (assets/js/widgets-lab-organic.js)
    "secondary": "第二級",

    // widget string (assets/js/widgets-lab-organic.js)
    "a sweet, solvent smell": "甘い、溶剤のようなにおい",

    // widget string (assets/js/widgets-lab-organic.js)
    "colourless liquid with the smell of the alcohol; nothing new forms": "アルコールのにおいがする無色の液。新しい物質はできていない",

    // widget string (assets/js/widgets-lab-organic.js)
    "Mixture left in the flask": "フラスコに残った混合物",

    // widget string (assets/js/widgets-lab-organic.js)
    "green solution": "緑色の溶液",

    // widget string (assets/js/widgets-lab-organic.js)
    "orange solution": "橙色の溶液",

    // widget string (assets/js/widgets-lab-organic.js)
    "colourless solution": "無色の溶液",

    // widget string (assets/js/widgets-lab-organic.js)
    "not used: the vapour condenses and runs back": "使わない：蒸気が凝縮して戻る",

    // widget string (assets/js/widgets-lab-organic.js)
    "Condenser": "冷却器",

    // widget string (assets/js/widgets-lab-organic.js)
    "vapour condenses and drips back into the flask; the mixture boils gently": "蒸気が凝縮してフラスコに滴り落ち、混合物は穏やかに沸騰する",

    // widget string (assets/js/widgets-lab-organic.js)
    "After {m} min": "{m} 分後",

    // widget string (assets/js/widgets-lab-organic.js)
    "green solution; the mixture smells {s}": "緑色の溶液。混合物のにおい：{s}",

    // widget string (assets/js/widgets-lab-organic.js)
    "sweet and solvent-like": "甘く、溶剤のようなにおい",

    // widget string (assets/js/widgets-lab-organic.js)
    "green solution; the mixture smells of {s}": "緑色の溶液。混合物のにおい：{s}",

    // widget string (assets/js/widgets-lab-organic.js)
    "green solution; the mixture still smells of {s}": "緑色の溶液。混合物にはまだ次のにおいが残る：{s}",

    // widget string (assets/js/widgets-lab-organic.js)
    "orange solution with the smell of the alcohol; nothing new forms": "橙色の溶液で、アルコールのにおいがする。新しい物質はできていない",

    // widget string (assets/js/widgets-lab-organic.js)
    "colourless solution with the smell of the alcohol": "無色の溶液で、アルコールのにおいがする",

    // widget string (assets/js/widgets-lab-organic.js)
    "Observations for this run": "この実験の観察",

    // widget string (assets/js/widgets-lab-organic.js)
    "What you look at": "見るもの",

    // widget string (assets/js/widgets-lab-organic.js)
    "What you see": "見えるもの",

    // widget string (assets/js/widgets-lab-organic.js)
    "K₂Cr₂O₇ / H₂SO₄": "K₂Cr₂O₇ / H₂SO₄",

    // widget string (assets/js/widgets-lab-organic.js)
    "H₂SO₄ only": "H₂SO₄ のみ",

    // widget string (assets/js/widgets-lab-organic.js)
    "water bath": "湯浴",

    // widget string (assets/js/widgets-lab-organic.js)
    "mantle": "マントル",

    // widget string (assets/js/widgets-lab-organic.js)
    "orange → green": "橙色 → 緑色",

    // widget string (assets/js/widgets-lab-organic.js)
    "stays orange": "橙色のまま",

    // widget string (assets/js/widgets-lab-organic.js)
    "Graph of the temperature at the still head against time during the distillation": "蒸留中の蒸留ヘッドの温度と時間のグラフ",

    // widget string (assets/js/widgets-lab-organic.js)
    "Time / min": "時間 / 分",

    // widget string (assets/js/widgets-lab-organic.js)
    "Temperature / °C": "温度 / °C",

    // widget string (assets/js/widgets-lab-organic.js)
    "head thermometer": "ヘッドの温度計",

    // widget string (assets/js/widgets-lab-organic.js)
    "Your runs so far": "これまでの実験",

    // widget string (assets/js/widgets-lab-organic.js)
    "Heat": "加熱",

    // widget string (assets/js/widgets-lab-organic.js)
    "Colour change": "色の変化",

    // widget string (assets/js/widgets-lab-organic.js)
    "Bunsen flame": "バーナーの炎",

    // widget string (assets/js/widgets-lab-organic.js)
    "heating mantle": "マントルヒーター",

    // widget string (assets/js/widgets-lab-organic.js)
    "cold water in": "冷水 入",

    // widget string (assets/js/widgets-lab-organic.js)
    "water out": "水 出",

    // widget string (assets/js/widgets-lab-organic.js)
    "vertical condenser": "垂直冷却器",

    // widget string (assets/js/widgets-lab-organic.js)
    "open at the top": "上端は開放",

    // widget string (assets/js/widgets-lab-organic.js)
    "flask, mixture and boiling granules": "フラスコ、混合物、沸騰石",

    // widget string (assets/js/widgets-lab-organic.js)
    "thermometer": "温度計",

    // widget string (assets/js/widgets-lab-organic.js)
    "still head": "蒸留ヘッド",

    // widget string (assets/js/widgets-lab-organic.js)
    "condenser": "冷却器",

    // widget string (assets/js/widgets-lab-organic.js)
    "water in": "水 入",

    // widget string (assets/js/widgets-lab-organic.js)
    "receiver in ice": "氷中の受器",

    // widget string (assets/js/widgets-lab-organic.js)
    "Sample (2 cm³)": "試料 (2 cm³)",

    // widget string (assets/js/widgets-lab-organic.js)
    "Unknown X (random)": "未知の試料 X（ランダム）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Light": "光",

    // widget string (assets/js/widgets-lab-organic.js)
    "In the dark (tube in a cupboard)": "暗所（試験管を戸棚に入れる）",

    // widget string (assets/js/widgets-lab-organic.js)
    "In strong light (sunlight or UV lamp)": "強い光の下（日光または紫外線ランプ）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Mixing": "混ぜ方",

    // widget string (assets/js/widgets-lab-organic.js)
    "Stopper, then shake well": "栓をして、よく振る",

    // widget string (assets/js/widgets-lab-organic.js)
    "Do not shake": "振らない",

    // widget string (assets/js/widgets-lab-organic.js)
    "Observe after": "観察するのは",

    // widget string (assets/js/widgets-lab-organic.js)
    "1 min": "1 min",

    // widget string (assets/js/widgets-lab-organic.js)
    "15 min": "15 min",

    // widget string (assets/js/widgets-lab-organic.js)
    "Add 2 cm³ of bromine water and test": "臭素水 2 cm³ を加えて調べる",

    // widget string (assets/js/widgets-lab-organic.js)
    "New unknown": "新しい未知の試料",

    // widget string (assets/js/widgets-lab-organic.js)
    "Is X an alkene or an alkane?": "X はアルケンですか、アルカンですか",

    // widget string (assets/js/widgets-lab-organic.js)
    "Alkene (unsaturated)": "アルケン（不飽和）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Alkane (saturated)": "アルカン（飽和）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Check my decision": "判断を確かめる",

    // widget string (assets/js/widgets-lab-organic.js)
    "Upper layer (organic)": "上の層（有機層）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Lower layer (aqueous)": "下の層（水層）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Fumes": "煙",

    // widget string (assets/js/widgets-lab-organic.js)
    "A test tube with two liquid layers: the organic liquid above and the bromine water below. The colour of each layer is named in the readout below.": "2 つの液体の層ができた試験管：上が有機化合物の液体で、下が臭素水です。それぞれの層の色は、下の表示に書かれています。",

    // widget string (assets/js/widgets-lab-organic.js)
    "misty (steamy) fumes when the stopper is removed": "栓を外すと、もや状の（湯気のような）煙が出る",

    // widget string (assets/js/widgets-lab-organic.js)
    "none": "なし",

    // widget string (assets/js/widgets-lab-organic.js)
    "Unknown X": "未知の試料 X",

    // widget string (assets/js/widgets-lab-organic.js)
    "strong light": "強い光",

    // widget string (assets/js/widgets-lab-organic.js)
    "dark": "暗所",

    // widget string (assets/js/widgets-lab-organic.js)
    "shaken": "振った",

    // widget string (assets/js/widgets-lab-organic.js)
    "not shaken": "振らない",

    // widget string (assets/js/widgets-lab-organic.js)
    "yes": "はい",

    // widget string (assets/js/widgets-lab-organic.js)
    "no": "いいえ",

    // widget string (assets/js/widgets-lab-organic.js)
    "Choose “Unknown X” as the sample to use this check.": "この答え合わせを使うには、試料として「未知の試料 X」を選んでください。",

    // widget string (assets/js/widgets-lab-organic.js)
    "X was {n}.": "X は {n} でした。",

    // widget string (assets/js/widgets-lab-organic.js)
    "The product is {p}. Bromine is used up as it adds across the C=C bond, so the orange colour goes.": "生成物は {p} です。臭素は C=C 結合に付加して消費されるので、橙色が消えます。",

    // widget string (assets/js/widgets-lab-organic.js)
    "An alkane has no C=C bond. In the dark nothing happens: the bromine just dissolves in the organic layer. In strong light a slow radical substitution can occur, which makes {hbr} (misty fumes), so the colour fades slowly.": "アルカンには C=C 結合がありません。暗所では何も起こらず、臭素は有機層に溶けるだけです。強い光の下では、ゆっくりしたラジカル置換が起こり、{hbr}（もや状の煙）ができるので、色がゆっくり薄くなります。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Your tests so far": "これまでの検出反応",

    // widget string (assets/js/widgets-lab-organic.js)
    "Sample": "試料",

    // widget string (assets/js/widgets-lab-organic.js)
    "Upper layer": "上の層",

    // widget string (assets/js/widgets-lab-organic.js)
    "Lower layer": "下の層",

    // widget string (assets/js/widgets-lab-organic.js)
    "organic sample (colourless)": "有機化合物の試料（無色）",

    // widget string (assets/js/widgets-lab-organic.js)
    "bromine water (orange)": "臭素水（橙色）",

    // widget string (assets/js/widgets-lab-organic.js)
    "upper layer: {w}": "上の層：{w}",

    // widget string (assets/js/widgets-lab-organic.js)
    "lower layer: {w}": "下の層：{w}",

    // widget string (assets/js/widgets-lab-organic.js)
    "The organic liquid floats on the water.": "有機化合物の液体は水に浮かびます。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Ethanol": "ethanol",

    // widget string (assets/js/widgets-lab-organic.js)
    "Glacial ethanoic acid": "氷酢酸 (glacial ethanoic acid)",

    // widget string (assets/js/widgets-lab-organic.js)
    "Concentrated H₂SO₄ catalyst": "濃 H₂SO₄ 触媒",

    // widget string (assets/js/widgets-lab-organic.js)
    "None": "なし",

    // widget string (assets/js/widgets-lab-organic.js)
    "A few drops (about 0.3 cm³)": "数滴（約 0.3 cm³）",

    // widget string (assets/js/widgets-lab-organic.js)
    "2 cm³ (large amount)": "2 cm³（多量）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Reflux with a vertical condenser": "垂直の冷却器をつけて還流",

    // widget string (assets/js/widgets-lab-organic.js)
    "Open flask, no condenser": "開いたフラスコ、冷却器なし",

    // widget string (assets/js/widgets-lab-organic.js)
    "Time under reflux": "還流の時間",

    // widget string (assets/js/widgets-lab-organic.js)
    "Washes with saturated NaHCO₃(aq), 20 cm³ each": "飽和 NaHCO₃(aq) での洗浄、各 20 cm³",

    // widget string (assets/js/widgets-lab-organic.js)
    "No wash": "洗浄なし",

    // widget string (assets/js/widgets-lab-organic.js)
    "1 wash": "1 回洗浄",

    // widget string (assets/js/widgets-lab-organic.js)
    "2 washes": "2 回洗浄",

    // widget string (assets/js/widgets-lab-organic.js)
    "3 washes": "3 回洗浄",

    // widget string (assets/js/widgets-lab-organic.js)
    "Drying": "乾燥",

    // widget string (assets/js/widgets-lab-organic.js)
    "Anhydrous sodium sulfate, then decant": "無水硫酸ナトリウムで乾燥し、傾斜して移す",

    // widget string (assets/js/widgets-lab-organic.js)
    "No drying": "乾燥なし",

    // widget string (assets/js/widgets-lab-organic.js)
    "Distillation": "蒸留",

    // widget string (assets/js/widgets-lab-organic.js)
    "Simple distillation, collect 74–80 °C": "単蒸留、74〜80 °C を集める",

    // widget string (assets/js/widgets-lab-organic.js)
    "Simple distillation, collect everything": "単蒸留、すべて集める",

    // widget string (assets/js/widgets-lab-organic.js)
    "No distillation": "蒸留なし",

    // widget string (assets/js/widgets-lab-organic.js)
    "Make and purify the ester": "エステルを合成して精製する",

    // widget string (assets/js/widgets-lab-organic.js)
    "Your percentage yield (from the mass of product)": "あなたの収率（生成物の質量から）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Measurements made so far": "これまでの測定",

    // widget string (assets/js/widgets-lab-organic.js)
    "Ethanol, volume": "ethanol の体積",

    // widget string (assets/js/widgets-lab-organic.js)
    "{v} cm³": "{v} cm³",

    // widget string (assets/js/widgets-lab-organic.js)
    "Glacial ethanoic acid, volume": "氷酢酸の体積",

    // widget string (assets/js/widgets-lab-organic.js)
    "Densities (textbook values)": "密度（教科書の値）",

    // widget string (assets/js/widgets-lab-organic.js)
    "ethanol 0.789 g cm⁻³; ethanoic acid 1.05 g cm⁻³": "ethanol 0.789 g cm⁻³；ethanoic acid 1.05 g cm⁻³",

    // widget string (assets/js/widgets-lab-organic.js)
    "Molar masses": "モル質量",

    // widget string (assets/js/widgets-lab-organic.js)
    "ethanol {a}; ethanoic acid {b}; ethyl ethanoate {c} g mol⁻¹": "ethanol {a}；ethanoic acid {b}；ethyl ethanoate {c} g mol⁻¹",

    // widget string (assets/js/widgets-lab-organic.js)
    "Ethanol and ethyl ethanoate vapours are highly flammable and ethanoic acid vapour is corrosive. Heat with an electric mantle or a hot water bath, with a condenser, and with no naked flames.": "ethanol と ethyl ethanoate の蒸気は引火性が高く、ethanoic acid の蒸気は腐食性があります。電気のマントルヒーターか湯浴で、冷却器をつけて加熱し、裸火は使わないでください。",

    // widget string (assets/js/widgets-lab-organic.js)
    "{m} g": "{m} g",

    // widget string (assets/js/widgets-lab-organic.js)
    "vigorous fizzing (CO₂)": "激しく泡が出る (CO₂)",

    // widget string (assets/js/widgets-lab-organic.js)
    "weak fizzing (CO₂)": "弱く泡が出る (CO₂)",

    // widget string (assets/js/widgets-lab-organic.js)
    "no more fizzing": "もう泡が出ない",

    // widget string (assets/js/widgets-lab-organic.js)
    "Crude product after reflux": "還流後の粗生成物",

    // widget string (assets/js/widgets-lab-organic.js)
    "mixture has darkened; it smells of vinegar and a sweet ester": "混合物は黒ずんでおり、酢のにおいと、甘いエステルのにおいがする",

    // widget string (assets/js/widgets-lab-organic.js)
    "colourless mixture, vinegar smell and a sweet ester smell": "無色の混合物で、酢のにおいと、甘いエステルのにおいがする",

    // widget string (assets/js/widgets-lab-organic.js)
    "After the washes": "洗浄後",

    // widget string (assets/js/widgets-lab-organic.js)
    "no washing: one mixed liquid, no separate layers": "洗浄なし：1 つにまざった液で、層は分かれていない",

    // widget string (assets/js/widgets-lab-organic.js)
    "two layers: the ester floats on the aqueous layer; {e}": "2 つの層：エステルが水層の上に浮かぶ；{e}",

    // widget string (assets/js/widgets-lab-organic.js)
    "After drying": "乾燥後",

    // widget string (assets/js/widgets-lab-organic.js)
    "liquid clears once it is dry": "乾燥すると液が透明になる",

    // widget string (assets/js/widgets-lab-organic.js)
    "liquid is cloudy: water is present": "液がにごっている：水が含まれている",

    // widget string (assets/js/widgets-lab-organic.js)
    "liquid looks clear": "液は透明に見える",

    // widget string (assets/js/widgets-lab-organic.js)
    "After distillation": "蒸留後",

    // widget string (assets/js/widgets-lab-organic.js)
    "not distilled": "蒸留していない",

    // widget string (assets/js/widgets-lab-organic.js)
    "collected as the fraction boiling near the boiling point of the ester": "エステルの沸点に近い留分として集めた",

    // widget string (assets/js/widgets-lab-organic.js)
    "Mass of ethyl ethanoate in the product at each stage (hidden from you in a real lab)": "各段階での生成物中の ethyl ethanoate の質量（実際の実験室では見えません）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Stage": "段階",

    // widget string (assets/js/widgets-lab-organic.js)
    "Ester / g": "エステル / g",

    // widget string (assets/js/widgets-lab-organic.js)
    "sweet and fruity, but with a sharp vinegar smell": "甘くてフルーツのようなにおいだが、酢のようなツンとしたにおいもする",

    // widget string (assets/js/widgets-lab-organic.js)
    "sweet and fruity, like nail-varnish remover or pear drops": "甘くてフルーツのようなにおいで、除光液やピアドロップ（洋ナシ味のキャンディー）に似ている",

    // widget string (assets/js/widgets-lab-organic.js)
    "not measured": "測定していない",

    // widget string (assets/js/widgets-lab-organic.js)
    "starts near 71 °C, then rises (cloudy first drops)": "約 71 °C から始まり、その後上がる（最初の数滴はにごっている）",

    // widget string (assets/js/widgets-lab-organic.js)
    "{a} to {b} °C": "{a} 〜 {b} °C",

    // widget string (assets/js/widgets-lab-organic.js)
    "moist pH paper turns orange or red (acidic)": "ぬらした pH 試験紙がオレンジ色か赤色になる（酸性）",

    // widget string (assets/js/widgets-lab-organic.js)
    "moist pH paper stays green or yellow-green (neutral)": "ぬらした pH 試験紙が緑色か黄緑色のまま（中性）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Observations on the product": "生成物の観察",

    // widget string (assets/js/widgets-lab-organic.js)
    "Test": "検査",

    // widget string (assets/js/widgets-lab-organic.js)
    "Result": "結果",

    // widget string (assets/js/widgets-lab-organic.js)
    "Balance reading (±0.01 g)": "電子てんびんの示度 (±0.01 g)",

    // widget string (assets/js/widgets-lab-organic.js)
    "Appearance": "外観",

    // widget string (assets/js/widgets-lab-organic.js)
    "cloudy, colourless": "にごった無色",

    // widget string (assets/js/widgets-lab-organic.js)
    "clear, colourless liquid": "透明で無色の液体",

    // widget string (assets/js/widgets-lab-organic.js)
    "Smell (wafted)": "におい（手であおいで確かめる）",

    // widget string (assets/js/widgets-lab-organic.js)
    "Moist pH paper": "ぬらした pH 試験紙",

    // widget string (assets/js/widgets-lab-organic.js)
    "Theory": "理論値",

    // widget string (assets/js/widgets-lab-organic.js)
    "Reflux": "還流",

    // widget string (assets/js/widgets-lab-organic.js)
    "Washed": "洗浄",

    // widget string (assets/js/widgets-lab-organic.js)
    "Dried": "乾燥",

    // widget string (assets/js/widgets-lab-organic.js)
    "Distilled": "蒸留",

    // widget string (assets/js/widgets-lab-organic.js)
    "Bar chart of the mass of ethyl ethanoate: the theoretical yield and what is left after reflux, the washes, drying and distillation": "ethyl ethanoate の質量の棒グラフ：理論収量と、還流、洗浄、乾燥、蒸留のあとに残る量",

    // widget string (assets/js/widgets-lab-organic.js)
    "Mass of ethyl ethanoate / g": "ethyl ethanoate の質量 / g",

    // widget string (assets/js/widgets-lab-organic.js)
    "ester": "エステル",

    // widget string (assets/js/widgets-lab-organic.js)
    "Make the ester first, then work out the yield from the mass on the balance.": "先にエステルをつくってから、電子てんびんの質量で収率を求めましょう。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Correct: {y} %. Work: theoretical yield = {th} g, so % yield = {m} ÷ {th} × 100.": "正解：{y} %。計算：理論収量 = {th} g なので、収率 (%) = {m} ÷ {th} × 100。",

    // widget string (assets/js/widgets-lab-organic.js)
    "But only {p} % of your product is ester, so the true yield is lower ({ty} %).": "ただし、生成物のうちエステルは {p} % だけなので、本当の収率はもっと低くなります（{ty} %）。",

    // widget string (assets/js/widgets-lab-organic.js)
    "The product is {p} % ester.": "生成物の {p} % がエステルです。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Right value. Give it to 2 or 3 significant figures.": "値は合っています。有効数字 2 桁か 3 桁で答えましょう。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Type a number, such as 45.": "45 のような数を入力しましょう。",

    // widget string (assets/js/widgets-lab-organic.js)
    "Not yet. First find the limiting reagent: n = volume × density ÷ M for each, then theoretical mass = n(limiting) × 88.11. Then % yield = actual ÷ theoretical × 100.": "まだです。まず制限試薬を求めます。それぞれについて n = 体積 × 密度 ÷ M を求め、理論質量 = n(制限試薬) × 88.11 とします。次に 収率 (%) = 実際の収量 ÷ 理論収量 × 100 です。",

  }
});
