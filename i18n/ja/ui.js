/* ui — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'ui', {
  strings: {

    // shell: quiz.js
    "(maximum {n})": "（最大 {n} 点）",

    // shell: quiz.js
    "[{n} marks]": "[{n} 点]",

    // shell: quiz.js
    "[1 mark]": "[1 点]",

    // shell: core.js
    "{done} of {total} ticked": "{done} / {total} 項目にチェック済み",

    // shell: quiz.js
    "{good} of {total} items are in the right position. Move the others and check again.": "{total} 個のうち {good} 個が正しい位置にあります。残りを動かして、もう一度確認しましょう。",

    // shell: core.js
    "{label}, exact value": "{label}、正確な値",

    // shell: quiz.js
    "{n} questions match": "{n} 問が該当します",

    // shell: core.js
    "{shown} of {total} steps": "ステップ {shown} / {total}",

    // shell: core.js
    "<strong>IB Chem Lab</strong> is an independent study guide for the Structure and Reactivity themes of IB Chemistry.": "<strong>IB Chem Lab</strong> は、IB 化学の「Structure（構造）」と「Reactivity（反応性）」の 2 つのテーマを学ぶための、IB とは独立した学習ガイドです。",

    // shell: quiz.js
    "1 question matches": "1 問が該当します",

    // shell: quiz.js
    "10 questions": "10 問",

    // shell: quiz.js
    "20 questions": "20 問",

    // shell: mol.js
    "3-D model": "3D モデル",

    // shell: quiz.js
    "5 questions": "5 問",

    // shell: quiz.js
    "A tough set. Go back over the worked examples, then retry the questions below.": "今回は難しかったですね。例題をもう一度見直してから、下の問題にもう一度挑戦しましょう。",

    // shell: core.js
    // shell: quiz.js
    "Additional HL": "HL 追加内容",

    // shell: quiz.js
    "AHL only": "AHL のみ",

    // shell: core.js
    "All {total} steps shown, with the final answer.": "全 {total} ステップと最終的な答えを表示しました。",

    // shell: quiz.js
    "All correct. Try a harder tier next, or move on.": "全問正解です。次はもっと難しいレベルに挑戦するか、先へ進みましょう。",

    // shell: core.js
    "All labs": "すべての実験",

    // shell: quiz.js
    "All that match": "該当する問題すべて",

    // shell: core.js
    "Answer": "答え",

    // shell: quiz.js
    "Answer:": "答え：",

    // shell: quiz.js
    "Any": "指定なし",

    // topic 2.1 tile text
    "Balanced equations, reacting quantities, limiting reactants, yield and atom economy.": "化学反応式の係数合わせ、反応する物質の量、制限反応物、収率、アトムエコノミー。",

    // topic 1.2 tile text
    "Bond enthalpies and Hess’s law. At HL, formation and combustion data and Born–Haber cycles.": "結合エンタルピーとヘスの法則。HL では、生成・燃焼のデータとボルン・ハーバーサイクル。",

    // Lab 9 short name (tile, pager)
    "Bonding from properties": "性質から結合を調べる",

    // topic 3.1 tile text
    "Brønsted–Lowry acids and bases, pH, strong and weak acids, neutralization and titration curves.": "ブレンステッド・ローリーの酸と塩基、pH、強酸と弱酸、中和、滴定曲線。",

    // Lab 5 card text
    "Burn magnesium, heat a hydrate, and turn mass data into a formula.": "マグネシウムを燃焼させ、水和物を加熱し、質量のデータから化学式を求めます。",

    // shell: quiz.js
    "Calculation": "計算問題",

    // shell: core.js
    "Cancel": "キャンセル",

    // shell: quiz.js
    "Challenge": "チャレンジ",

    // Lab 7 card text
    "Change pressure, volume and temperature, plot the data and find absolute zero.": "圧力・体積・温度を変え、データをグラフにして絶対零度を求めます。",

    // shell: chart.js
    "Chart": "グラフ",

    // shell: core.js
    // shell: quiz.js
    "Check": "答え合わせ",

    // shell: core.js
    "Check each step of your working.": "途中の計算を 1 つずつ確認しましょう。",

    // shell: quiz.js
    "Check your working and try again, or take a hint.": "途中の計算を見直してもう一度やってみるか、ヒントを見ましょう。",

    // shell: quiz.js
    "Check your working and try again.": "途中の計算を見直して、もう一度やってみましょう。",

    // shell: core.js
    "Check your working, or take a hint.": "途中の計算を見直すか、ヒントを見ましょう。",

    // shell: chart.js
    "Chemical shift / ppm": "化学シフト / ppm",

    // Lab 1 card text
    "Choose a separation method, purify a solid by recrystallization and test its purity.": "分離法を選び、再結晶で固体を精製し、その純度を調べます。",

    // shell: quiz.js
    "Choose an option first.": "まず選択肢を 1 つ選んでください。",

    // shell: quiz.js
    "Choose one option.": "1 つ選んでください。",

    // shell: quiz.js
    "Choose your practice set": "練習する問題を選ぶ",

    // Lab 2 short name (tile, pager)
    "Chromatography": "クロマトグラフィー",

    // strand title
    "Classification of matter": "物質の分類",

    // shell: core.js
    "Close": "閉じる",

    // shell: core.js
    "Code and content:": "コードと内容：",

    // Lab 8 card text
    "Collect a gas, use pV = nRT, and find a molar mass with its uncertainty.": "気体を集め、pV = nRT を使って、モル質量を不確かさとともに求めます。",

    // shell: core.js
    "coming soon": "近日公開",

    // shell: core.js
    "Common mistake": "よくある間違い",

    // shell: quiz.js
    "Compare with the model answer": "模範解答とくらべる",

    // topic 1.3 tile text
    "Complete and incomplete combustion, fossil fuels, biofuels and fuel cells.": "完全燃焼と不完全燃焼、化石燃料、バイオ燃料、燃料電池。",

    // shell: chem.js
    // shell: quiz.js
    "Correct": "正解",

    // topic 1.4 title (menus, tiles)
    "Counting particles by mass: the mole": "質量で粒子を数える：モル",

    // topic 2.2 short name (tile)
    "Covalent model": "共有結合モデル",

    // topic 2.2 short name (tile)
    "Covalent model: HL": "共有結合モデル：HL",

    // shell: core.js
    "Diagram": "図",

    // shell: quiz.js
    "Difficulty": "難易度",

    // shell: mol.js
    "Drag or use the arrow keys to rotate.": "ドラッグするか矢印キーを使って回転できます。",

    // shell: mol.js
    "Drag to rotate": "ドラッグして回転",

    // topic 2.3 tile text
    "Dynamic equilibrium, the equilibrium constant and Le Chatelier’s principle. At HL, Q, K calculations and ΔG.": "動的平衡、平衡定数、ルシャトリエの原理。HL では、Q と K の計算、ΔG。",

    // topic 1.3 title (menus, tiles)
    // topic 1.3 short name (tile)
    "Electron configurations": "電子配置",

    // topic 3.3 short name (tile)
    "Electron sharing": "電子の共有",

    // topic 3.3 title (menus, tiles)
    "Electron sharing reactions": "電子共有反応",

    // topic 3.2 short name (tile)
    "Electron transfer": "電子の移動",

    // topic 3.2 title (menus, tiles)
    "Electron transfer reactions": "電子移動反応",

    // topic 3.2 title (menus, tiles)
    "Electron transfer reactions: Additional HL": "電子移動反応：HL 追加内容",

    // topic 3.2 short name (tile)
    "Electron transfer: HL": "電子の移動：HL",

    // topic 3.4 short name (tile)
    "Electron-pair sharing": "電子対の共有",

    // topic 3.4 title (menus, tiles)
    "Electron-pair sharing reactions": "電子対共有反応",

    // topic 3.4 title (menus, tiles)
    "Electron-pair sharing reactions: Additional HL": "電子対共有反応：HL 追加内容",

    // topic 3.4 short name (tile)
    "Electron-pair sharing: HL": "電子対の共有：HL",

    // topic 1.1 tile text
    "Elements, compounds and mixtures. States of matter, changes of state and temperature.": "元素・化合物・混合物。物質の三態、状態変化と温度。",

    // topic 1.3 tile text
    "Emission spectra, energy levels, orbitals and ionization energy.": "発光スペクトル、エネルギー準位、軌道、イオン化エネルギー。",

    // Lab 5 short name (tile, pager)
    "Empirical formula": "組成式",

    // topic 1.2 short name (tile)
    "Energy cycles": "エネルギーサイクル",

    // topic 1.2 title (menus, tiles)
    "Energy cycles in reactions": "反応のエネルギーサイクル",

    // topic 1.3 title (menus, tiles)
    // topic 1.3 short name (tile)
    "Energy from fuels": "燃料からのエネルギー",

    // topic 1.4 title (menus, tiles)
    // topic 1.4 short name (tile)
    "Entropy and spontaneity": "エントロピーと自発性",

    // topic 1.4 tile text
    "Entropy, Gibbs energy and why some reactions happen by themselves.": "エントロピー、ギブズエネルギー、そしてひとりでに進む反応がある理由。",

    // shell: quiz.js
    "Every item is in the right position.": "すべて正しい位置にあります。",

    // shell: quiz.js
    "Exam style": "試験形式",

    // shell: core.js
    "Exam tip": "試験のポイント",

    // topic 1.1 tile text
    "Exothermic and endothermic reactions, energy profiles and calorimetry with Q = mcΔT.": "発熱反応と吸熱反応、エネルギー図、Q = mcΔT を使った熱量測定。",

    // shell: core.js
    "Figure": "図",

    // Lab 5 title (labs page, related labs)
    "Finding an empirical formula by experiment": "実験で組成式を求める",

    // shell: quiz.js
    "Finish": "終了",

    // shell: quiz.js
    "Finished · {right} of {total} right": "終了 · {total} 問中 {right} 問正解",

    // Lab 4 title (labs page, related labs)
    "Flame tests and emission spectra": "炎色反応と発光スペクトル",

    // Lab 4 short name (tile, pager)
    "Flame tests and spectra": "炎色反応とスペクトル",

    // shell: core.js
    // shell: quiz.js
    "For standard form, type <span class=\"mono\">6.02e23</span> or <span class=\"mono\">6.02x10^23</span>.": "指数表記は <span class=\"mono\">6.02e23</span> または <span class=\"mono\">6.02x10^23</span> のように入力します。",

    // topic 2.2 tile text
    "Formal charge, expanded octets, resonance, hybridization, sigma and pi bonds.": "形式電荷、拡張オクテット、共鳴、混成、σ 結合と π 結合。",

    // shell: quiz.js
    "Foundation": "基礎",

    // topic 2.4 title (menus, tiles)
    "From models to materials": "モデルから材料へ",

    // topic 3.2 short name (tile)
    "Functional groups": "官能基",

    // topic 3.2 title (menus, tiles)
    "Functional groups: Additional HL": "官能基：HL 追加内容",

    // topic 3.2 title (menus, tiles)
    "Functional groups: classification of organic compounds": "官能基：有機化合物の分類",

    // topic 3.2 short name (tile)
    "Functional groups: HL": "官能基：HL",

    // Lab 7 short name (tile, pager)
    "Gas laws": "気体の法則",

    // shell: quiz.js
    "Good work. Retry the ones you missed while the ideas are fresh.": "よくできました。記憶が新しいうちに、間違えた問題にもう一度挑戦しましょう。",

    // topic 3.1 tile text
    "Groups, periods and blocks. Periodic trends and oxidation states.": "族・周期・ブロック。周期性と酸化数。",

    // shell: core.js
    "Guiding question": "導入の問い（Guiding question）",

    // Lab 10 card text
    "Halogen displacement reactions and the acid–base character of period 3 oxides.": "ハロゲンの置換反応と、第 3 周期の酸化物の酸・塩基としての性質を調べます。",

    // shell: core.js
    "Have a go on paper first. Then reveal one step at a time and compare.": "まず紙に自分で解いてみましょう。それから 1 ステップずつ表示して、自分の解き方とくらべます。",

    // Lab 3 title (labs page, related labs)
    "Heating and cooling curves": "加熱曲線と冷却曲線",

    // Lab 3 short name (tile, pager)
    "Heating curves": "加熱曲線",

    // shell: core.js
    // shell: quiz.js
    "Hint": "ヒント",

    // topic 2.3 short name (tile)
    "How far?": "どこまで？",

    // topic 2.3 title (menus, tiles)
    "How far? The extent of chemical change": "どこまで？ 化学変化の進む程度",

    // topic 2.2 short name (tile)
    "How fast?": "どれだけ速く？",

    // topic 2.2 title (menus, tiles)
    "How fast? Additional HL": "どれだけ速く？ HL 追加内容",

    // topic 2.2 short name (tile)
    "How fast? HL": "どれだけ速く？ HL",

    // topic 2.2 title (menus, tiles)
    "How fast? The rate of chemical change": "どれだけ速く？ 化学変化の速さ",

    // shell: quiz.js
    "How many": "問題数",

    // strand title
    "How much, how fast and how far?": "どれだけ、どれだけ速く、どこまで？",

    // topic 2.1 short name (tile)
    "How much?": "どれだけ？",

    // topic 2.1 title (menus, tiles)
    "How much? The amount of chemical change": "どれだけ？ 化学変化の量",

    // shell: core.js
    "I need a hint": "ヒントを見る",

    // topic 1.5 title (menus, tiles)
    // topic 1.5 short name (tile)
    "Ideal gases": "理想気体",

    // Lab 4 card text
    "Identify metal ions by flame colour and read line spectra.": "炎の色で金属イオンを特定し、線スペクトルを読み取ります。",

    // Lab 9 title (labs page, related labs)
    "Identifying the type of bonding from properties": "性質から結合の種類を見分ける",

    // shell: core.js
    "In your data booklet": "データブックレットに掲載",

    // shell: chart.js
    "Infrared spectrum": "赤外スペクトル",

    // shell: core.js
    "Interactive": "動かして学ぶ",

    // topic 1.1 title (menus, tiles)
    "Introduction to the particulate nature of matter": "物質の粒子性：入門",

    // Lab 7 title (labs page, related labs)
    "Investigating the gas laws": "気体の法則を調べる",

    // topic 2.1 short name (tile)
    "Ionic model": "イオン結合モデル",

    // topic 2.1 tile text
    "Ions, ionic bonds, lattices and the properties of ionic compounds.": "イオン、イオン結合、結晶格子、イオン化合物の性質。",

    // shell: core.js
    "It is not affiliated with, or endorsed by, the International Baccalaureate Organization. All questions and explanations are original. Always check details against the official subject guide and your teacher.": "国際バカロレア機構（IBO）とは関係がなく、その承認も受けていません。問題と解説はすべてオリジナルです。細かい点は、必ず公式の『指導の手引き』（subject guide）と担当の先生に確認してください。",

    // shell: core.js
    "Key idea": "重要な考え方",

    // lab number
    "Lab 1": "実験 1",

    // lab number
    "Lab 10": "実験 10",

    // lab number
    "Lab 2": "実験 2",

    // lab number
    "Lab 3": "実験 3",

    // lab number
    "Lab 4": "実験 4",

    // lab number
    "Lab 5": "実験 5",

    // lab number
    "Lab 6": "実験 6",

    // lab number
    "Lab 7": "実験 7",

    // lab number
    "Lab 8": "実験 8",

    // lab number
    "Lab 9": "実験 9",

    // shell: core.js
    "Labs": "実験",

    // shell: quiz.js
    "Level": "レベル",

    // topic 3.4 tile text
    "Lewis acids and bases, complex ions, SN1 and SN2, addition mechanisms, carbocation stability and electrophilic substitution of benzene.": "ルイス酸とルイス塩基、錯イオン、SN1 と SN2、付加反応の機構、カルボカチオンの安定性、ベンゼンの求電子置換反応。",

    // shell: mol.js
    "Lewis formula": "ルイス構造式",

    // topic 2.2 tile text
    "Lewis formulas, molecular shape, polarity and intermolecular forces.": "ルイス構造式、分子の形、極性、分子間力。",

    // Lab 3 card text
    "Log temperature against time and explain the flat parts with particles.": "温度を時間とともに記録し、グラフの平らな部分を粒子で説明します。",

    // Lab 6 card text
    "Make a standard solution, dilute it, and read an unknown off a calibration curve.": "標準溶液をつくって希釈し、検量線から未知試料の濃度を読み取ります。",

    // shell: quiz.js
    "Mark your own answer. Tick each point you made.": "自分の答えを採点しましょう。書けていたポイントにチェックを入れます。",

    // shell: chart.js
    "Mass spectrum": "質量スペクトル",

    // topic 1.1 short name (tile)
    "Measuring enthalpy": "エンタルピーの測定",

    // topic 1.1 title (menus, tiles)
    "Measuring enthalpy changes": "エンタルピー変化の測定",

    // topic 2.2 tile text
    "Measuring rates, collision theory, activation energy, the Maxwell–Boltzmann distribution and catalysts.": "反応速度の測定、衝突理論、活性化エネルギー、マクスウェル・ボルツマン分布、触媒。",

    // topic 2.2 tile text
    "Mechanisms, rate equations, orders, the rate constant and the Arrhenius equation.": "反応機構、速度式、反応次数、速度定数、アレニウスの式。",

    // shell: core.js
    "Menu": "メニュー",

    // topic 2.3 tile text
    "Metallic bonding, delocalized electrons and the properties of metals.": "金属結合、非局在化電子（自由電子）、金属の性質。",

    // topic 2.3 short name (tile)
    "Metallic model": "金属結合モデル",

    // shell: quiz.js
    "Missed": "不正解",

    // shell: core.js
    "MIT licence": "MIT ライセンス",

    // shell: core.js
    // shell: quiz.js
    "Mixed practice": "総合練習",

    // shell: quiz.js
    "Model answer": "模範解答",

    // strand title
    "Models of bonding and structure": "結合と構造のモデル",

    // strand title
    "Models of the particulate nature of matter": "物質の粒子性のモデル",

    // topic 2.4 short name (tile)
    "Models to materials": "モデルから材料へ",

    // Lab 8 short name (tile, pager)
    "Molar mass of a gas": "気体のモル質量",

    // Lab 8 title (labs page, related labs)
    "Molar volume and the molar mass of a gas": "モル体積と気体のモル質量",

    // topic 1.4 tile text
    "Moles, molar mass, formulas, concentration and gas volumes.": "モル、モル質量、化学式、濃度、気体の体積。",

    // shell: quiz.js
    "More practice": "もっと練習する",

    // shell: quiz.js
    "Move down: {step}": "下へ移動：{step}",

    // shell: quiz.js
    "Move up: {step}": "上へ移動：{step}",

    // shell: quiz.js
    "Moved to position {n} of {total}.": "{total} 個中 {n} 番目に移動しました。",

    // shell: quiz.js
    "Multiple choice": "選択問題",

    // shell: quiz.js
    "New set": "新しいセット",

    // shell: core.js
    "Next": "次へ",

    // shell: core.js
    // shell: quiz.js
    "Next hint ({n} of {total})": "次のヒント（{n} / {total}）",

    // shell: quiz.js
    "Next question": "次の問題",

    // shell: core.js
    "Next step ({n} of {total})": "次のステップ（{n} / {total}）",

    // shell: core.js
    "Nice. Compare your working with the full solution if you want to check your method.": "いいですね。解き方を確かめたいときは、自分の途中の計算を解答とくらべてみましょう。",

    // shell: quiz.js
    "No mistakes saved. Questions you get wrong will appear here so you can try them again.": "間違えた問題はまだありません。間違えた問題はここに保存され、あとでもう一度挑戦できます。",

    // shell: quiz.js
    "No questions match this selection yet.": "この条件に合う問題はまだありません。",

    // shell: quiz.js
    "Not correct": "不正解",

    // shell: core.js
    "Not needed for IB": "IB の範囲外",

    // shell: quiz.js
    "Not quite": "おしい！",

    // shell: quiz.js
    "Not this one": "これではありません",

    // shell: chem.js
    "Not yet": "まだ正解ではありません",

    // shell: chem.js
    "Now check your significant figures. Give your answer to {a} or {b} significant figures.": "次は有効数字を確認しましょう。有効数字 {a} 桁または {b} 桁で答えてください。",

    // shell: chem.js
    "Now check your significant figures. Give your answer to {n} significant figures.": "次は有効数字を確認しましょう。有効数字 {n} 桁で答えてください。",

    // shell: chem.js
    "Now check your significant figures. Give your answer to 1 significant figure.": "次は有効数字を確認しましょう。有効数字 1 桁で答えてください。",

    // topic 1.2 short name (tile)
    "Nuclear atom": "原子核をもつ原子",

    // topic 3.4 tile text
    "Nucleophiles and electrophiles, nucleophilic substitution and electrophilic addition.": "求核剤と求電子剤、求核置換反応、求電子付加反応。",

    // shell: core.js
    "On this page": "このページの内容",

    // topic 3.2 tile text
    "Organic formulas, homologous series, naming and isomers.": "有機化合物の化学式、同族列、命名法、異性体。",

    // topic 3.2 tile text
    "Oxidation and reduction, half-equations, the activity series, cells, electrolysis and organic redox.": "酸化と還元、半反応式、イオン化傾向、電池、電気分解、有機化合物の酸化還元。",

    // Lab 2 title (labs page, related labs)
    "Paper and thin-layer chromatography": "ペーパークロマトグラフィーと薄層クロマトグラフィー",

    // shell: quiz.js
    "Part marks": "部分点",

    // topic 1.1 short name (tile)
    "Particulate matter": "物質の粒子性",

    // topic 3.1 short name (tile)
    "Periodic table": "周期表",

    // Lab 10 short name (tile, pager)
    "Periodic trends": "周期的な傾向",

    // Lab 10 title (labs page, related labs)
    "Periodic trends in the laboratory": "実験で調べる周期的な傾向",

    // shell: quiz.js
    "Pick again, or look at the solution.": "もう一度選ぶか、解答を見ましょう。",

    // shell: quiz.js
    "Pick at least one topic.": "トピックを 1 つ以上選んでください。",

    // topic 3.1 tile text
    "pOH, Ka and Kb, salt solutions, pH curves, indicators and buffers.": "pOH、Ka と Kb、塩の水溶液、pH 曲線、指示薬、緩衝液。",

    // shell: core.js
    "Practice": "練習",

    // shell: mol.js
    "Press [ or ] to move between atoms and Enter to choose one.": "[ または ] キーで原子を切り替え、Enter キーで選びます。",

    // shell: core.js
    "Previous": "前へ",

    // shell: core.js
    "Previous and next lab": "前後の実験",

    // shell: core.js
    "Previous and next topic": "前後のトピック",

    // shell: core.js
    "Progress cleared.": "進み具合を消去しました。",

    // shell: chart.js
    "Proton NMR spectrum": "プロトン NMR スペクトル",

    // topic 3.1 short name (tile)
    "Proton transfer": "プロトンの移動",

    // topic 3.1 title (menus, tiles)
    "Proton transfer reactions": "プロトン移動反応",

    // topic 3.1 title (menus, tiles)
    "Proton transfer reactions: Additional HL": "プロトン移動反応：HL 追加内容",

    // topic 3.1 short name (tile)
    "Proton transfer: HL": "プロトンの移動：HL",

    // topic 1.2 tile text
    "Protons, neutrons and electrons. Isotopes, relative atomic mass and mass spectra.": "陽子・中性子・電子。同位体、相対原子質量、質量スペクトル。",

    // shell: quiz.js
    "Put in order": "並べ替え",

    // shell: quiz.js
    "Question {n} of {total} · {right} right": "第 {n} 問 / 全 {total} 問 · 正解 {right}",

    // shell: quiz.js
    "Question type": "問題の種類",

    // shell: quiz.js
    "Questions for this section are on their way.": "このセクションの問題は準備中です。",

    // shell: quiz.js
    "Quick check": "確認クイズ",

    // topic 3.3 tile text
    "Radicals, homolytic fission and the radical substitution of alkanes.": "ラジカル、ホモリシス（均一開裂）、アルカンのラジカル置換反応。",

    // strand name
    "Reactivity 1": "Reactivity 1",

    // strand name
    "Reactivity 2": "Reactivity 2",

    // strand name
    "Reactivity 3": "Reactivity 3",

    // shell: quiz.js
    "Read the points you missed, then try writing the answer again from memory later.": "書けなかったポイントを読みましょう。あとで、何も見ずにもう一度答えを書いてみてください。",

    // shell: quiz.js
    "Record my mark": "点数を記録する",

    // shell: core.js
    "Related labs": "関連する実験",

    // shell: chart.js
    "Relative abundance / %": "相対存在量 / %",

    // shell: core.js
    "Reset my progress": "進み具合をリセット",

    // shell: mol.js
    "Reset view": "表示を元に戻す",

    // shell: quiz.js
    "Retry the {n} I missed": "間違えた {n} 問にもう一度挑戦",

    // shell: quiz.js
    "Review my mistakes": "間違えた問題の復習",

    // shell: quiz.js
    "Review my mistakes ({n})": "間違えた問題の復習（{n}）",

    // shell: quiz.js
    "Right": "正解",

    // shell: quiz.js
    "right first time": "1 回目で正解",

    // shell: chem.js
    "Right value": "値は合っています",

    // Lab 2 card text
    "Run a chromatogram, measure Rf values and explain them with polarity.": "クロマトグラムをつくって Rf 値を測り、極性で説明します。",

    // shell: core.js
    "Safety": "安全",

    // shell: quiz.js
    "See my results": "結果を見る",

    // shell: quiz.js
    "Select all that apply": "当てはまるものをすべて選ぶ",

    // shell: quiz.js
    "Select at least one option first.": "まず選択肢を 1 つ以上選んでください。",

    // shell: quiz.js
    "Select every correct option.": "正しいものをすべて選んでください。",

    // shell: mol.js
    "Selected: {name}, atom {n} of {total}": "選択中：{name}（原子 {n} / {total}）",

    // Lab 1 title (labs page, related labs)
    "Separating and purifying mixtures": "混合物の分離と精製",

    // Lab 1 short name (tile, pager)
    "Separating mixtures": "混合物の分離",

    // shell: core.js
    "Show all steps": "すべてのステップを表示",

    // shell: core.js
    "Show full solution": "解答をすべて表示",

    // shell: quiz.js
    "Show solution": "解答を表示",

    // shell: core.js
    "Show step 1": "ステップ 1 を表示",

    // shell: chart.js
    "Signal": "シグナル",

    // shell: mol.js
    "Skeletal formula": "骨格構造式",

    // shell: quiz.js
    "Skip this question": "この問題をとばす",

    // shell: core.js
    "Skip to content": "本文へ移動",

    // shell: quiz.js
    "Skipped": "スキップ",

    // shell: core.js
    "SL + <span class=\"seg__hl\">HL</span>": "SL + <span class=\"seg__hl\">HL</span>",

    // shell: quiz.js
    "SL and AHL": "SL と AHL",

    // shell: core.js
    "SL core only": "SL のみ",

    // shell: quiz.js
    "SL only": "SL のみ",

    // shell: core.js
    "Solution": "解答",

    // shell: quiz.js
    "Solution|quiz": "解答",

    // shell: core.js
    // shell: quiz.js
    "soon": "準備中",

    // shell: core.js
    "Source code": "ソースコード",

    // shell: core.js
    "Source code: link coming soon.": "ソースコード：リンクは準備中です。",

    // topic 3.2 tile text
    "Standard electrode potentials, cell potentials, ΔG°, electrolysis of solutions and electroplating.": "標準電極電位、電池の電位、ΔG°、水溶液の電気分解、電気めっき。",

    // shell: core.js
    // shell: quiz.js
    "Standard level core": "標準レベル（SL）の内容（SL・HL 共通）",

    // Lab 6 short name (tile, pager)
    "Standard solutions": "標準溶液",

    // Lab 6 title (labs page, related labs)
    "Standard solutions and calibration curves": "標準溶液と検量線",

    // shell: core.js
    "Start again": "最初からやり直す",

    // shell: quiz.js
    "Start practice": "練習を始める",

    // shell: core.js
    "Step {n} of {total} shown.": "ステップ {n} / {total} を表示しました。",

    // shell: core.js
    "Steps hidden.": "ステップを非表示にしました。",

    // topic 3.2 tile text
    "Stereoisomers, and finding structures from mass, IR and NMR spectra.": "立体異性体と、質量スペクトル・赤外スペクトル・NMR スペクトルを使った構造決定。",

    // shell: mol.js
    "Stop turning": "回転を止める",

    // shell: mol.js
    "Structural formula": "構造式",

    // strand name
    "Structure 1": "Structure 1",

    // strand name
    "Structure 2": "Structure 2",

    // strand name
    "Structure 3": "Structure 3",

    // shell: core.js
    "Switch to dark theme": "ダークテーマに切り替える",

    // shell: core.js
    "Switch to light theme": "ライトテーマに切り替える",

    // shell: core.js
    "Table": "表",

    // Lab 9 card text
    "Test melting point, solubility and conductivity, then classify unknown solids.": "融点・溶けやすさ・電気伝導性を調べ、未知の固体を分類します。",

    // shell: chem.js
    "That is not a number I can read": "数値として読み取れません",

    // topic 2.4 tile text
    "The bonding triangle, alloys and polymers.": "結合の三角形、合金、高分子（ポリマー）。",

    // topic 2.2 title (menus, tiles)
    "The covalent model": "共有結合モデル",

    // topic 2.2 title (menus, tiles)
    "The covalent model: Additional HL": "共有結合モデル：HL 追加内容",

    // topic 1.5 tile text
    "The ideal gas model, the gas laws and pV = nRT.": "理想気体モデル、気体の法則、pV = nRT。",

    // topic 2.1 title (menus, tiles)
    "The ionic model": "イオン結合モデル",

    // topic 2.3 title (menus, tiles)
    "The metallic model": "金属結合モデル",

    // topic 1.4 short name (tile)
    "The mole": "モル",

    // topic 1.2 title (menus, tiles)
    "The nuclear atom": "原子核をもつ原子",

    // topic 3.1 title (menus, tiles)
    "The periodic table: classification of elements": "周期表：元素の分類",

    // shell: chem.js
    "The size is right but the sign is wrong.": "大きさは合っていますが、符号が違います。",

    // shell: core.js
    "This clears your ticks, quiz results and saved mistakes in this browser. It cannot be undone.": "このブラウザに保存されたチェック、クイズの結果、間違えた問題をすべて消去します。元に戻すことはできません。",

    // shell: core.js
    "This interactive could not start. The rest of the page still works.": "この教材を開始できませんでした。ページのほかの部分はそのまま使えます。",

    // shell: core.js
    "Topic {num}, {title}. {percent} percent done.": "トピック {num}、{title}。{percent} パーセント完了。",

    // shell: core.js
    "Topic {num}, {title}. Coming soon.": "トピック {num}、{title}。近日公開。",

    // shell: core.js
    "Topic tile {num}: {name}": "トピックのタイル {num}：{name}",

    // shell: core.js
    // shell: quiz.js
    "Topics": "トピック",

    // shell: core.js
    "Topics:": "トピック：",

    // shell: chart.js
    "Transmittance / %": "透過率 / %",

    // shell: core.js
    "Try it": "やってみよう",

    // shell: mol.js
    "Turn slowly": "ゆっくり回す",

    // shell: chem.js
    "Type a number such as <span class=\"mono\">0.025</span>, <span class=\"mono\">2.5e-2</span> or <span class=\"mono\">2.5x10^-2</span>.": "<span class=\"mono\">0.025</span>、<span class=\"mono\">2.5e-2</span>、<span class=\"mono\">2.5x10^-2</span> のように数値を入力してください。",

    // shell: quiz.js
    "Type your answer first.": "まず答えを入力してください。",

    // shell: quiz.js
    "Use the arrows to move each item up or down.": "矢印を使って、各項目を上下に動かします。",

    // shell: chart.js
    "Wavenumber / cm⁻¹": "波数 / cm⁻¹",

    // strand title
    "What are the mechanisms of chemical change?": "化学変化はどのように起こるのか",

    // strand title
    "What drives chemical reactions?": "化学反応を進める力は何か",

    // shell: core.js
    "Which content to show": "表示する内容",

    // shell: core.js
    "Why": "理由",

    // shell: core.js
    "Worked example": "例題",

    // shell: quiz.js
    "Written answer": "記述問題",

    // shell: core.js
    "Yes, reset": "はい、リセットします",

    // shell: quiz.js
    "You gave yourself {got} of {max} marks": "自己採点：{max} 点中 {got} 点",

    // shell: quiz.js
    "You gave yourself {got} of 1 mark": "自己採点：1 点中 {got} 点",

    // shell: quiz.js
    "You have {good} of the {total} correct options, and {bad} that should not be selected.": "正しい選択肢 {total} 個のうち {good} 個を選べています。選ぶべきでないものが {bad} 個あります。",

    // shell: quiz.js
    "You have {good} of the {total} correct options.": "正しい選択肢 {total} 個のうち {good} 個を選べています。",

    // shell: core.js
    // shell: quiz.js
    "Your answer": "あなたの答え",

    // shell: quiz.js
    "Your answer (write it here or on paper; it is not saved)": "あなたの答え（ここか紙に書きましょう。保存はされません）",

    // shell: chem.js
    "Your digits look right but the power of ten is off. Check your unit conversions (for example cm<sup>3</sup> to dm<sup>3</sup>, or g to kg).": "数字の並びは合っているようですが、桁（10 の何乗か）がずれています。単位の換算（たとえば cm<sup>3</sup> から dm<sup>3</sup>、g から kg）を確認しましょう。",

    // shell: core.js
    "Your progress is saved only in this browser. Nothing is sent anywhere.": "進み具合はこのブラウザにだけ保存されます。外部には何も送信されません。",

  }
});
