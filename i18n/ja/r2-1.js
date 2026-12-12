/* r2-1 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-1', {
  strings: {

    // page title (browser tab)
    "2.1 How much? The amount of chemical change | IB Chem Lab": "2.1 どれだけ？ 化学変化の量 | IB Chem Lab",

    // How much? The amount of chemical change > page header > p
    "Reactivity 2.1": "Reactivity 2.1",

    // How much? The amount of chemical change > page header > h1
    "How much? The amount of chemical change": "どれだけ？ 化学変化の量",

    // How much? The amount of chemical change > page header > span
    "How are chemical equations used to calculate reacting ratios?": "化学反応式を使って、反応する量の比をどのように計算するのでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "身につけること",

    // What you need to be able to do > p
    "Structure 1.4 taught you to turn a mass, a gas volume or a solution into moles. This topic adds the chemical equation: it tells you how the moles of one substance are linked to the moles of another. All of Reactivity 2.1 is SL and HL core. There is no Additional HL content here.": "Structure 1.4 では、質量、気体の体積、溶液を物質量に直す方法を学びました。このトピックでは化学反応式を加えます。化学反応式からは、ある物質の物質量が別の物質の物質量とどう結びつくかがわかります。Reactivity 2.1 はすべて SL と HL に共通の内容で、HL 追加内容はありません。",

    // What you need to be able to do > checklist > span
    "Deduce a balanced equation, with state symbols, when the reactants and products are given.": "反応物と生成物が与えられたとき、状態記号つきの釣り合った化学反応式を導く。",

    // What you need to be able to do > checklist > span
    "Use the mole ratio of an equation to calculate reacting masses.": "化学反応式の物質量の比を使って、反応する物質の質量を計算する。",

    // What you need to be able to do > checklist > span
    "Calculate reacting gas volumes, at STP with 22.7 dm<sup>3</sup> mol<sup>−1</sup> and from volume ratios.": "STP でのモル体積 22.7 dm<sup>3</sup> mol<sup>−1</sup> と体積比を使って、反応する気体の体積を計算する。",

    // What you need to be able to do > checklist > span
    "Calculate reacting volumes and concentrations of solutions, including the result of a titration.": "滴定の結果を含め、反応する溶液の体積と濃度を計算する。",

    // What you need to be able to do > checklist > span
    "Identify the limiting and the excess reactant from given data, and show the working.": "与えられたデータから制限反応物と過剰な反応物を特定し、計算過程を示す。",

    // What you need to be able to do > checklist > span
    "Calculate how much of the excess reactant is left over.": "過剰な反応物が余った量を計算する。",

    // What you need to be able to do > checklist > span
    "Distinguish between theoretical yield and experimental yield.": "理論収量と実験収量を区別する。",

    // What you need to be able to do > checklist > span
    "Calculate percentage yield, and work backwards from a yield to the mass of reactant needed.": "収率 (%) を計算し、収量から逆算して必要な反応物の質量を求める。",

    // What you need to be able to do > checklist > span
    "Calculate the atom economy of a reaction from its balanced equation and compare two routes.": "釣り合った化学反応式からアトムエコノミーを計算し、2 つの合成経路を比較する。",

    // What you need to be able to do > checklist > span
    "Explain the difference between percentage yield and atom economy, and link atom economy to waste in green chemistry.": "収率とアトムエコノミーの違いを説明し、アトムエコノミーをグリーンケミストリーの廃棄物の問題と結びつける。",

    // What you need to be able to do > key idea > p
    "Every calculation on this page has the same three-step spine: <strong>convert what you know to moles, use the mole ratio from the equation, convert moles to what you want</strong>. The first and last steps are Structure 1.4 and 1.5. The middle step is new.": "このページのどの計算も、同じ 3 段階の流れでできています。<strong>わかっている量を物質量に直し、化学反応式の物質量の比を使い、物質量を求めたい量に直します</strong>。最初と最後の段階は Structure 1.4 と 1.5 で学びました。新しいのは真ん中の段階です。",

    // Balanced equations > data-toc attribute
    // Balanced equations > h2
    "Balanced equations": "釣り合った化学反応式",

    // Balanced equations > p
    "In a chemical reaction, atoms are rearranged. None are made and none are destroyed. So every atom on the left of an equation must appear on the right. That is why mass is conserved: the same atoms, joined differently, have the same total mass.": "化学反応では、原子が組み替わります。原子が新しくできることも、なくなることもありません。だから、化学反応式の左辺にあるすべての原子は、右辺にもなければなりません。質量が保存されるのはそのためです。同じ原子が違う形で結びついただけなので、全体の質量は変わりません。",

    // Balanced equations > p
    "A <dfn data-def=\"An equation with the same number of atoms of each element on both sides. The coefficients give the mole ratio of the reaction.\">balanced equation</dfn> shows this by putting a <dfn data-def=\"The number in front of a formula in an equation. It multiplies the whole formula. An unwritten coefficient is 1.\">coefficient</dfn> in front of each formula. The coefficients give the ratio in which particles react, and so the ratio in moles.": "<dfn data-def=\"両辺で各元素の原子の数が等しい化学反応式。係数は反応の物質量の比を表します。\">釣り合った化学反応式 <span class=\"en-term\">(balanced equation)</span></dfn>は、各化学式の前に<dfn data-def=\"化学反応式で化学式の前に付ける数。化学式全体にかかります。書かれていない係数は 1 です。\">係数 <span class=\"en-term\">(coefficient)</span></dfn>を付けて、このことを表します。係数は粒子が反応する比を表し、したがって物質量の比も表します。",

    // Balanced equations > data-def attribute
    "An equation with the same number of atoms of each element on both sides. The coefficients give the mole ratio of the reaction.": "両辺で各元素の原子の数が等しい化学反応式。係数は反応の物質量の比を表します。",

    // Balanced equations > data-def attribute
    "The number in front of a formula in an equation. It multiplies the whole formula. An unwritten coefficient is 1.": "化学反応式で化学式の前に付ける数。化学式全体にかかります。書かれていない係数は 1 です。",

    // Balanced equations > p
    "<span class=\"chem\">2H2(g) + O2(g) -&gt; 2H2O(l)</span> means 2 molecules of hydrogen react with 1 molecule of oxygen to make 2 molecules of water. Scale it up by <i>N</i><sub>A</sub>: 2 mol of <span class=\"chem\">H2</span> react with 1 mol of <span class=\"chem\">O2</span> to make 2 mol of <span class=\"chem\">H2O</span>.": "<span class=\"chem\">2H2(g) + O2(g) -&gt; 2H2O(l)</span> は、水素分子 2 個と酸素分子 1 個が反応して、水分子 2 個ができることを表します。これを <i>N</i><sub>A</sub> 倍すると、<span class=\"chem\">H2</span> 2 mol と <span class=\"chem\">O2</span> 1 mol が反応して、<span class=\"chem\">H2O</span> 2 mol ができることになります。",

    // Balanced equations > aria-label attribute
    "Particle picture of 2H2 + O2 giving 2H2O. Before: two hydrogen molecules and one oxygen molecule. After: two water molecules. Both sides have 4 hydrogen atoms and 2 oxygen atoms.": "2H2 + O2 から 2H2O ができる反応の粒子の図。反応前は水素分子 2 個と酸素分子 1 個。反応後は水分子 2 個。両辺とも水素原子 4 個と酸素原子 2 個です。",

    // Balanced equations > figure label
    "react": "反応",

    // Balanced equations > figure label
    "4 H atoms, 2 O atoms": "H 原子 4 個、O 原子 2 個",

    // Balanced equations > figure label
    "hydrogen atom": "水素原子",

    // Balanced equations > figure label
    "oxygen atom": "酸素原子",

    // Balanced equations > figcaption
    "The reaction 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O as particles. The atoms are rearranged, none are made or lost: 4 H and 2 O on each side. The coefficient 2 means two whole molecules, so the ratio of molecules (and of moles) is 2 : 1 : 2.": "反応 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O を粒子で表した図です。原子は組み替わるだけで、新しくできることも失われることもなく、両辺とも H 4 個と O 2 個です。係数 2 は分子が丸ごと 2 個あることを表すので、分子の個数の比（物質量の比も同じ）は 2 : 1 : 2 です。",

    // Balanced equations > h3
    "Method in words": "手順",

    // Balanced equations > li
    "<strong>Write the correct formula of every substance</strong><span>Use the formulas you are given, or work them out from the ion charges. Never change a formula afterwards.</span>": "<strong>すべての物質の正しい化学式を書く</strong><span>与えられた化学式を使うか、イオンの電荷から導きます。あとで化学式を書き換えてはいけません。</span>",

    // Balanced equations > li
    "<strong>Count the atoms of each element on each side</strong><span>A coefficient multiplies everything in the formula, including atoms inside brackets.</span>": "<strong>各元素の原子の数を両辺で数える</strong><span>係数は、括弧の中の原子も含めて、化学式のすべてにかかります。</span>",

    // Balanced equations > li
    "<strong>Balance one element at a time with coefficients</strong><span>Start with an element that is in only one substance on each side. Leave an element that appears on its own, such as <span class=\"chem\">O2</span> or <span class=\"chem\">Fe</span>, until last.</span>": "<strong>係数を使って、1 つの元素ずつ釣り合わせる</strong><span>両辺とも 1 つの物質にだけ含まれる元素から始めます。<span class=\"chem\">O2</span> や <span class=\"chem\">Fe</span> のように単体で現れる元素は、最後にします。</span>",

    // Balanced equations > li
    "<strong>Clear fractions and check</strong><span>If you used ½, multiply every coefficient by 2. Recount every element. Give the lowest whole-number ratio.</span>": "<strong>分数をなくして確かめる</strong><span>½ を使ったときは、すべての係数を 2 倍します。すべての元素を数え直します。最も簡単な整数比にします。</span>",

    // Balanced equations > li
    "<strong>Add state symbols</strong><span>(s), (l), (g) and (aq) for aqueous, meaning dissolved in water.</span>": "<strong>状態記号を付ける</strong><span>(s)、(l)、(g)、(aq) です。(aq) は水溶液、つまり水に溶けていることを表します。</span>",

    // Balanced equations > common mistake > p
    "Changing a subscript to balance an equation changes the substance. Writing <span class=\"chem\">H2O2</span> instead of <span class=\"chem\">2H2O</span> “balances” the oxygen, but hydrogen peroxide is not water. Only change the coefficients.": "化学反応式を釣り合わせるために添え字を変えると、別の物質になってしまいます。<span class=\"chem\">2H2O</span> のかわりに <span class=\"chem\">H2O2</span> と書くと酸素は「釣り合い」ますが、過酸化水素は水ではありません。変えてよいのは係数だけです。",

    // Balanced equations > widget > data-title attribute
    "Equation balancer": "化学反応式の係数合わせ",

    // Balanced equations > widget > figcaption
    "Pick a reaction and change the coefficients with the − and + buttons. The table counts the atoms of each element on each side. The readout also adds up the molar masses on each side: when the equation balances, the masses are equal, because mass is conserved.": "反応を選び、− と + のボタンで係数を変えます。表には、各元素の原子の数が両辺で表示されます。読み取り欄には両辺のモル質量の合計も表示されます。反応式が釣り合うと、質量が保存されるので、両辺の質量が等しくなります。",

    // Balanced equations > worked example > h3
    "Combustion of butane": "ブタンの燃焼",

    // Balanced equations > worked example > p
    "Deduce the balanced equation, with state symbols, for the complete combustion of butane gas, <span class=\"chem\">C4H10</span>, to give carbon dioxide and liquid water.": "気体のブタン <span class=\"chem\">C4H10</span> が完全燃焼して、二酸化炭素と液体の水ができる反応について、状態記号つきの釣り合った化学反応式を導きなさい (deduce)。",

    // Balanced equations > worked example > data-title attribute
    "Write the formulas": "化学式を書く",

    // Balanced equations > worked example > p
    "Complete combustion of a hydrocarbon gives only carbon dioxide and water.": "炭化水素が完全燃焼すると、二酸化炭素と水だけができます。",

    // Balanced equations > worked example > data-title attribute
    "Balance carbon, then hydrogen": "炭素、次に水素を釣り合わせる",

    // Balanced equations > worked example > p
    "Carbon and hydrogen are each in only one substance on each side, so they are easy to fix first.": "炭素と水素は、それぞれ両辺とも 1 つの物質にだけ含まれるので、先に合わせるのが簡単です。",

    // Balanced equations > worked example > data-title attribute
    "Balance oxygen last": "最後に酸素を釣り合わせる",

    // Balanced equations > worked example > p
    "There are 4 × 2 + 5 × 1 = 13 O atoms on the right. Oxygen is on its own on the left, so a fraction is allowed for now.": "右辺には O 原子が 4 × 2 + 5 × 1 = 13 個あります。酸素は左辺で単体として現れるので、この段階では分数を使ってかまいません。",

    // Balanced equations > worked example > data-title attribute
    "Clear the fraction and add states": "分数をなくし、状態を付ける",

    // Balanced equations > worked example > p
    "Multiply every coefficient by 2. Then recount: C 8 = 8, H 20 = 20, O 26 = 26.": "すべての係数を 2 倍します。そして数え直します。C 8 = 8、H 20 = 20、O 26 = 26。",

    // Balanced equations > worked example > p
    "<span class=\"chem\">2C4H10(g) + 13O2(g) -&gt; 8CO2(g) + 10H2O(l)</span>": "<span class=\"chem\">2C4H10(g) + 13O2(g) -&gt; 8CO2(g) + 10H2O(l)</span>",

    // Balanced equations > try it > data-label attribute
    "Coefficient of O2": "O2 の係数",

    // Balanced equations > try it > p
    "Balance the equation for the complete combustion of pentane, <span class=\"chem\">C5H12</span>, using the lowest whole numbers. What is the coefficient of oxygen?": "ペンタン <span class=\"chem\">C5H12</span> の完全燃焼の化学反応式を、最も小さい整数で釣り合わせなさい。酸素の係数はいくつですか。",

    // Balanced equations > try it > li
    "Balance C first (5 CO<sub>2</sub>), then H (12 H atoms make 6 H<sub>2</sub>O).": "まず C を合わせ (5 CO<sub>2</sub>)、次に H を合わせます (H 12 個で 6 H<sub>2</sub>O)。",

    // Balanced equations > try it > li
    "Count the O atoms on the right: 5 × 2 + 6 × 1. Halve it for the number of O<sub>2</sub>.": "右辺の O 原子を数えます。5 × 2 + 6 × 1。それを半分にすると O<sub>2</sub> の数になります。",

    // Balanced equations > try it > p
    "O on the right: 10 + 6 = 16 atoms, so 8 <span class=\"chem\">O2</span>. No fraction, so <strong>8</strong> is already the lowest whole number.": "右辺の O は 10 + 6 = 16 個なので、<span class=\"chem\">O2</span> は 8 個です。分数はないので、<strong>8</strong> がすでに最も小さい整数です。",

    // Balanced equations > exam tip (shown in English + translation) > p
    "When a question asks for an equation “with state symbols”, a missing or wrong state symbol can cost the mark. A mark for “correct formulas” and a separate mark for “correct coefficients” is common, so write the formulas carefully even if you cannot balance it.": "問題が「状態記号つき」の化学反応式を求めているときは、状態記号が抜けたり間違ったりすると点を失うことがあります。「化学式が正しい」ことに 1 点、「係数が正しい」ことにさらに 1 点が与えられるのはよくあることです。釣り合わせられなくても、化学式は丁寧に書きましょう。",

    // Balanced equations > not needed for IB > p
    "You do not need to balance redox equations with half-equations here: that is Reactivity 3.2. Ionic equations for precipitation and neutralization appear in Reactivity 3, but the counting rule is the same.": "ここでは、半反応式を使った酸化還元反応式の係数合わせは必要ありません。それは Reactivity 3.2 の内容です。沈殿や中和のイオン反応式は Reactivity 3 に出てきますが、原子を数える規則は同じです。",

    // Balanced equations > data-title attribute
    "Balanced equations: quick check": "釣り合った化学反応式：確認問題",

    // Reacting masses from the mole ratio > data-toc attribute
    "Reacting masses": "反応する質量",

    // Reacting masses from the mole ratio > h2
    "Reacting masses from the mole ratio": "物質量の比から反応する質量を求める",

    // Reacting masses from the mole ratio > p
    "A balance measures grams, but an equation counts moles. To get from the mass of one substance to the mass of another, you have to pass through moles twice: once for the substance you know and once for the substance you want. The coefficients join the two.": "はかりで測れるのはグラムですが、化学反応式が数えるのは物質量です。ある物質の質量から別の物質の質量を求めるには、物質量を 2 回通ります。わかっている物質で 1 回、求めたい物質で 1 回です。2 つをつなぐのが係数です。",

    // Reacting masses from the mole ratio > equation > maths line
    "<i>n</i>(wanted) = <i>n</i>(given) × <span class=\"frac\"><span>coefficient of wanted</span><span>coefficient of given</span></span>": "<i>n</i>(求める物質) = <i>n</i>(与えられた物質) × <span class=\"frac\"><span>求める物質の係数</span><span>与えられた物質の係数</span></span>",

    // Reacting masses from the mole ratio > equation > dd
    "amount of substance <span class=\"unit\">mol</span>": "物質量 <span class=\"unit\">mol</span>",

    // Reacting masses from the mole ratio > equation > dt
    "coefficients": "係数",

    // Reacting masses from the mole ratio > equation > dd
    "from the balanced equation (exact numbers)": "釣り合った化学反応式から（正確な数）",

    // Reacting masses from the mole ratio > p
    "If you need to review <i>n</i> = <i>m</i> / <i>M</i> or molar mass, go back to <a href=\"s1-4.html#molar-mass\">Structure 1.4: molar mass</a>.": "<i>n</i> = <i>m</i> / <i>M</i> やモル質量を復習したいときは、<a href=\"s1-4.html#molar-mass\">Structure 1.4：モル質量</a>に戻りましょう。",

    // Reacting masses from the mole ratio > aria-label attribute
    "Mole map. Mass, gas volume at STP or solution concentration and volume of the given substance are converted to moles of the given substance. The amount is multiplied by coefficient of wanted over coefficient of given to get moles of the wanted substance, which is converted to mass, gas volume or solution volume.": "物質量の地図。与えられた物質の質量、STP での気体の体積、または溶液の濃度と体積を、与えられた物質の物質量に直します。その物質量に「求める物質の係数 ÷ 与えられた物質の係数」を掛けて、求める物質の物質量を出します。それを質量、気体の体積、または溶液の体積に直します。",

    // Reacting masses from the mole ratio > figure label
    "given substance": "与えられた物質",

    // Reacting masses from the mole ratio > figure label
    "mass": "質量",

    // Reacting masses from the mole ratio > figure label
    "gas volume": "気体の体積",

    // Reacting masses from the mole ratio > figure label
    "dm³ at STP": "STP での dm³",

    // Reacting masses from the mole ratio > figure label
    "solution": "溶液",

    // Reacting masses from the mole ratio > figure label
    "C and V": "C と V",

    // Reacting masses from the mole ratio > figure label
    "n(given)": "n(与えられた物質)",

    // Reacting masses from the mole ratio > figure label
    "mol": "mol",

    // Reacting masses from the mole ratio > figure label
    "× coefficient of wanted": "× 求める物質の係数",

    // Reacting masses from the mole ratio > figure label
    "÷ coefficient of given": "÷ 与えられた物質の係数",

    // Reacting masses from the mole ratio > figure label
    "n(wanted)": "n(求める物質)",

    // Reacting masses from the mole ratio > figure label
    "÷ C gives V": "÷ C で V が出る",

    // Reacting masses from the mole ratio > figure label
    "V or C": "V または C",

    // Reacting masses from the mole ratio > figure label
    "wanted substance": "求める物質",

    // Reacting masses from the mole ratio > figcaption
    "The route for every reacting-quantity question. Always go through moles, and cross from one substance to the other only with the coefficient ratio of the balanced equation. The shaded boxes are the two amounts in moles; the middle step is the only one that uses the equation.": "反応する量を求める問題すべてに共通の道筋です。必ず物質量を通り、一方の物質からもう一方の物質へは、釣り合った化学反応式の係数の比だけで渡ります。色のついた 2 つの箱が物質量で表した 2 つの量です。化学反応式を使うのは真ん中の段階だけです。",

    // Reacting masses from the mole ratio > widget > data-title attribute
    "Reacting quantities: the equation route": "反応する量：化学反応式を使った道筋",

    // Reacting masses from the mole ratio > widget > figcaption
    "Pick a reaction, the substance you know and the substance you want. The strip shows the three steps: to moles, across with the mole ratio, out of moles. You can give a mass, a gas volume at STP, or a solution's concentration and volume. The working appears line by line, with molar masses from the data booklet.": "反応、わかっている物質、求めたい物質を選びます。帯に 3 つの段階が表示されます。物質量に直す、物質量の比で渡る、物質量から直す、の 3 つです。与える量は、質量、STP での気体の体積、溶液の濃度と体積のどれでもかまいません。計算は 1 行ずつ表示され、モル質量にはデータブックレットの値を使います。",

    // Reacting masses from the mole ratio > worked example > h3
    "Mass of product from mass of reactant": "反応物の質量から生成物の質量を求める",

    // Reacting masses from the mole ratio > worked example > p
    "Calculate the mass of carbon dioxide formed when 10.0 g of propane burns completely.": "プロパン 10.0 g が完全燃焼するときにできる二酸化炭素の質量を計算しなさい (calculate)。",

    // Reacting masses from the mole ratio > worked example > p
    "<span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>": "<span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>",

    // Reacting masses from the mole ratio > worked example > data-title attribute
    "Convert the given mass to moles": "与えられた質量を物質量に直す",

    // Reacting masses from the mole ratio > worked example > p
    "The equation works in moles, so this is always step 1.": "化学反応式は物質量で成り立っているので、これがいつも段階 1 になります。",

    // Reacting masses from the mole ratio > worked example > data-title attribute
    "Use the mole ratio": "物質量の比を使う",

    // Reacting masses from the mole ratio > worked example > p
    "1 mol of propane gives 3 mol of carbon dioxide.": "プロパン 1 mol から二酸化炭素 3 mol ができます。",

    // Reacting masses from the mole ratio > worked example > data-title attribute
    "Convert moles to mass": "物質量を質量に直す",

    // Reacting masses from the mole ratio > worked example > p
    "Use the molar mass of the substance you want, not the one you started with.": "最初の物質ではなく、求めたい物質のモル質量を使います。",

    // Reacting masses from the mole ratio > worked example > data-title attribute
    // Reacting gas volumes > worked example > data-title attribute
    // Reacting solutions and titration calculations > worked example > data-title attribute
    // Percentage yield > worked example > data-title attribute
    "Round to the data": "データの桁数に合わせる",

    // Reacting masses from the mole ratio > worked example > p
    "10.0 g has 3 significant figures. The coefficients are exact.": "10.0 g は有効数字 3 桁です。係数は正確な数です。",

    // Reacting masses from the mole ratio > worked example > p
    "29.9 g of CO<sub>2</sub>": "CO<sub>2</sub> 29.9 g",

    // Reacting masses from the mole ratio > common mistake > p
    "The masses in an equation are not in the ratio of the coefficients. 10.0 g of propane does not make 30.0 g of carbon dioxide. Only <em>moles</em> follow the coefficients, so never skip the conversion to moles.": "化学反応式の質量は、係数の比にはなりません。プロパン 10.0 g から二酸化炭素 30.0 g はできません。係数に従うのは<em>物質量</em>だけです。物質量への変換を省いてはいけません。",

    // Reacting masses from the mole ratio > try it > p
    "Copper(II) oxide is reduced by hydrogen: <span class=\"chem\">CuO(s) + H2(g) -&gt; Cu(s) + H2O(l)</span>. Calculate the mass of copper formed from 12.0 g of copper(II) oxide.": "酸化銅(II)は水素で還元されます。<span class=\"chem\">CuO(s) + H2(g) -&gt; Cu(s) + H2O(l)</span>。酸化銅(II) 12.0 g からできる銅の質量を計算しなさい。",

    // Reacting masses from the mole ratio > try it > li
    "Find <i>n</i>(CuO) with <i>M</i>(CuO) = 63.55 + 16.00 = 79.55 g mol<sup>−1</sup>.": "<i>M</i>(CuO) = 63.55 + 16.00 = 79.55 g mol<sup>−1</sup> を使って <i>n</i>(CuO) を求めます。",

    // Reacting masses from the mole ratio > try it > li
    "The ratio CuO : Cu is 1 : 1. Multiply the moles of Cu by 63.55 g mol<sup>−1</sup>.": "CuO : Cu の比は 1 : 1 です。Cu の物質量に 63.55 g mol<sup>−1</sup> を掛けます。",

    // Reacting masses from the mole ratio > try it > p
    "To 3 significant figures: <strong>9.59 g</strong>.": "有効数字 3 桁では、<strong>9.59 g</strong> です。",

    // Reacting masses from the mole ratio > try it > p
    "In the thermite reaction, <span class=\"chem\">Fe2O3(s) + 2Al(s) -&gt; 2Fe(l) + Al2O3(s)</span>. Calculate the mass of aluminium needed to make 50.0 g of iron.": "テルミット反応では、<span class=\"chem\">Fe2O3(s) + 2Al(s) -&gt; 2Fe(l) + Al2O3(s)</span> が起こります。鉄 50.0 g をつくるのに必要なアルミニウムの質量を計算しなさい。",

    // Reacting masses from the mole ratio > try it > li
    "Here you know the product and want a reactant. The method is the same: product mass → moles first.": "ここでは生成物がわかっていて、反応物を求めます。方法は同じです。まず生成物の質量を物質量に直します。",

    // Reacting masses from the mole ratio > try it > li
    "<i>n</i>(Fe) = 50.0 ÷ 55.85. The ratio Al : Fe is 2 : 2, which is 1 : 1.": "<i>n</i>(Fe) = 50.0 ÷ 55.85。Al : Fe の比は 2 : 2、つまり 1 : 1 です。",

    // Reacting masses from the mole ratio > try it > p
    "To 3 significant figures: <strong>24.2 g</strong>.": "有効数字 3 桁では、<strong>24.2 g</strong> です。",

    // Reacting masses from the mole ratio > data booklet note > p
    "Use the relative atomic masses to two decimal places from the periodic table in the data booklet (H 1.01, C 12.01, O 16.00 …). <i>n</i> = <i>m</i> / <i>M</i> is printed there too.": "相対原子質量は、データブックレットの周期表にある小数第 2 位までの値を使います (H 1.01、C 12.01、O 16.00 …)。<i>n</i> = <i>m</i> / <i>M</i> もデータブックレットに載っています。",

    // Reacting masses from the mole ratio > data-title attribute
    "Reacting masses: quick check": "反応する質量：確認問題",

    // Reacting gas volumes > data-toc attribute
    // Reacting gas volumes > h2
    "Reacting gas volumes": "反応する気体の体積",

    // Reacting gas volumes > p
    "Gases are usually measured by volume, not mass. There are two ways in, depending on what the question gives you.": "気体は、質量ではなく体積で測るのがふつうです。問題で何が与えられているかによって、入り方が 2 通りあります。",

    // Reacting gas volumes > li
    "<strong>Gas volume at STP.</strong> One mole of any ideal gas at STP (273.15 K and 100 kPa) takes up 22.7 dm<sup>3</sup>. So <i>n</i> = <i>V</i> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup>, and <i>V</i> = <i>n</i> × 22.7. See <a href=\"s1-5.html#molar-volume\">Structure 1.5: molar volume</a>. At other conditions, use <i>PV</i> = <i>nRT</i> (<a href=\"s1-5.html#pvnrt\">Structure 1.5</a>).": "<strong>STP での気体の体積。</strong>STP (273.15 K、100 kPa) では、理想気体 1 mol の体積は 22.7 dm<sup>3</sup> です。したがって <i>n</i> = <i>V</i> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup>、<i>V</i> = <i>n</i> × 22.7 です。<a href=\"s1-5.html#molar-volume\">Structure 1.5：モル体積</a>を見てください。STP 以外の条件では <i>PV</i> = <i>nRT</i> を使います (<a href=\"s1-5.html#pvnrt\">Structure 1.5</a>)。",

    // Reacting gas volumes > li
    "<strong>Gas to gas at the same temperature and pressure.</strong> By Avogadro’s law, the volume ratio equals the mole ratio, so you never need moles at all. See <a href=\"s1-4.html#avogadro\">Structure 1.4: Avogadro’s law</a>.": "<strong>同じ温度・圧力での気体どうし。</strong>アボガドロの法則により、体積比は物質量の比に等しいので、物質量を使う必要がまったくありません。<a href=\"s1-4.html#avogadro\">Structure 1.4：アボガドロの法則</a>を見てください。",

    // Reacting gas volumes > aria-label attribute
    "Gas volumes in N2 plus 3H2 giving 2NH3 at constant temperature and pressure. 10 cm3 of nitrogen reacts with 30 cm3 of hydrogen to give 20 cm3 of ammonia. Each unit box holds the same number of molecules.": "温度と圧力が一定のときの、N2 + 3H2 から 2NH3 ができる反応の気体の体積。窒素 10 cm3 が水素 30 cm3 と反応して、アンモニア 20 cm3 ができます。1 つの単位の箱には同じ数の分子が入っています。",

    // Reacting gas volumes > figure label
    "10 cm³": "10 cm³",

    // Reacting gas volumes > figure label
    "30 cm³": "30 cm³",

    // Reacting gas volumes > figure label
    "20 cm³": "20 cm³",

    // Reacting gas volumes > figure label
    "NH₃": "NH₃",

    // Reacting gas volumes > figure label
    "N₂ + 3H₂ → 2NH₃, all gases at the same T and P": "N₂ + 3H₂ → 2NH₃、すべて同じ T と P の気体",

    // Reacting gas volumes > figure label
    "volume ratio 1 : 3 : 2 is the mole ratio": "体積比 1 : 3 : 2 が物質量の比",

    // Reacting gas volumes > figcaption
    "At the same temperature and pressure, equal volumes hold equal numbers of molecules (Avogadro’s law). Each box is 10 cm<sup>3</sup> and holds the same number of molecules, so 10 cm<sup>3</sup> of N<sub>2</sub> reacts with 30 cm<sup>3</sup> of H<sub>2</sub> to give 20 cm<sup>3</sup> of NH<sub>3</sub>. The total volume falls from 40 cm<sup>3</sup> to 20 cm<sup>3</sup>.": "同じ温度・圧力では、同じ体積の気体に同じ数の分子が入っています (アボガドロの法則)。1 つの箱は 10 cm<sup>3</sup> で、同じ数の分子が入っているので、N<sub>2</sub> 10 cm<sup>3</sup> が H<sub>2</sub> 30 cm<sup>3</sup> と反応して、NH<sub>3</sub> 20 cm<sup>3</sup> ができます。全体の体積は 40 cm<sup>3</sup> から 20 cm<sup>3</sup> に減ります。",

    // Reacting gas volumes > data booklet note > p
    "Molar volume of an ideal gas at STP: <span class=\"mono\">22.7 dm<sup>3</sup> mol<sup>−1</sup></span> (2.27 × 10<sup>−2</sup> m<sup>3</sup> mol<sup>−1</sup>). STP is 273.15 K and 100 kPa. The ideal gas equation <i>PV</i> = <i>nRT</i> and <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> are also in the booklet.": "STP での理想気体のモル体積：<span class=\"mono\">22.7 dm<sup>3</sup> mol<sup>−1</sup></span> (2.27 × 10<sup>−2</sup> m<sup>3</sup> mol<sup>−1</sup>)。STP は 273.15 K と 100 kPa です。理想気体の状態方程式 <i>PV</i> = <i>nRT</i> と <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> もデータブックレットに載っています。",

    // Reacting gas volumes > worked example > h3
    "Mass to gas volume at STP": "質量から STP での気体の体積を求める",

    // Reacting gas volumes > worked example > p
    "Potassium chlorate decomposes on heating: <span class=\"chem\">2KClO3(s) -&gt; 2KCl(s) + 3O2(g)</span>. Calculate the volume of oxygen, measured at STP, produced from 2.45 g of potassium chlorate.": "塩素酸カリウムは加熱すると分解します。<span class=\"chem\">2KClO3(s) -&gt; 2KCl(s) + 3O2(g)</span>。塩素酸カリウム 2.45 g からできる酸素の、STP で測った体積を計算しなさい。",

    // Reacting gas volumes > worked example > data-title attribute
    "Moles of the given substance": "与えられた物質の物質量",

    // Reacting gas volumes > worked example > data-title attribute
    // Reacting solutions and titration calculations > worked example > data-title attribute
    "Mole ratio": "物質量の比",

    // Reacting gas volumes > worked example > p
    "2 mol of KClO<sub>3</sub> give 3 mol of O<sub>2</sub>.": "KClO<sub>3</sub> 2 mol から O<sub>2</sub> 3 mol ができます。",

    // Reacting gas volumes > worked example > data-title attribute
    "Moles to volume at STP": "物質量から STP での体積へ",

    // Reacting gas volumes > worked example > p
    "The question says STP, so the molar volume applies.": "問題に STP とあるので、モル体積が使えます。",

    // Reacting gas volumes > worked example > p
    "0.681 dm<sup>3</sup> of O<sub>2</sub> at STP": "STP で O<sub>2</sub> 0.681 dm<sup>3</sup>",

    // Reacting gas volumes > common mistake > p
    "22.4 dm<sup>3</sup> mol<sup>−1</sup> is the old value for 101.3 kPa. The IB data booklet uses <strong>22.7</strong>. And 22.7 is only for gases at STP: never use it for a liquid such as water, or for a gas at 25 °C.": "22.4 dm<sup>3</sup> mol<sup>−1</sup> は 101.3 kPa のときの古い値です。IB のデータブックレットでは <strong>22.7</strong> を使います。また、22.7 が使えるのは STP の気体だけです。水のような液体や、25 °C の気体には使ってはいけません。",

    // Reacting gas volumes > try it > p
    "Calcium carbonate reacts with excess hydrochloric acid: <span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>. Calculate the mass of calcium carbonate needed to produce 0.500 dm<sup>3</sup> of carbon dioxide at STP.": "炭酸カルシウムは過剰な塩酸と反応します。<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>。STP で二酸化炭素 0.500 dm<sup>3</sup> をつくるのに必要な炭酸カルシウムの質量を計算しなさい。",

    // Reacting gas volumes > try it > li
    "Start from what you know: the gas volume. <i>n</i>(CO<sub>2</sub>) = 0.500 ÷ 22.7.": "わかっているもの、つまり気体の体積から始めます。<i>n</i>(CO<sub>2</sub>) = 0.500 ÷ 22.7。",

    // Reacting gas volumes > try it > li
    "CaCO<sub>3</sub> : CO<sub>2</sub> = 1 : 1. Then <i>m</i> = <i>n</i> × 100.09 g mol<sup>−1</sup>.": "",

    // Reacting gas volumes > try it > p
    "To 3 significant figures: <strong>2.20 g</strong>.": "",

    // Reacting gas volumes > try it > p
    "0.500 g of magnesium reacts with excess dilute hydrochloric acid: <span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>. Calculate the volume of hydrogen at 298 K and 100 kPa, in dm<sup>3</sup>.": "",

    // Reacting gas volumes > try it > li
    "These are not STP conditions, so 22.7 does not apply. Find <i>n</i>(H<sub>2</sub>), then use <i>PV</i> = <i>nRT</i>.": "",

    // Reacting gas volumes > try it > li
    "<i>V</i> = <i>nRT</i> ÷ <i>P</i>. With <i>P</i> in kPa, the volume comes out in dm<sup>3</sup>.": "",

    // Reacting gas volumes > try it > p
    "To 3 significant figures: <strong>0.509 dm<sup>3</sup></strong>.": "",

    // Reacting gas volumes > exam tip (shown in English + translation) > p
    "In a gas question, write the conditions next to the volume (“at STP”). If water is a product, check its state symbol: <span class=\"chem\">H2O(l)</span> has no gas volume.": "",

    // Reacting gas volumes > data-title attribute
    "Reacting gas volumes: quick check": "",

    // Reacting solutions and titration calculations > data-toc attribute
    "Solutions and titrations": "",

    // Reacting solutions and titration calculations > h2
    "Reacting solutions and titration calculations": "",

    // Reacting solutions and titration calculations > p
    "For a solution, the amount comes from <i>n</i> = <i>CV</i>, with <i>V</i> in dm<sup>3</sup> (see <a href=\"s1-4.html#concentration\">Structure 1.4: concentration</a>). Once you have moles, the mole ratio works exactly as before.": "",

    // Reacting solutions and titration calculations > p
    "A <dfn data-def=\"A method in which a solution of known concentration is added from a burette to a measured volume of another solution until the reaction is just complete (the end point).\">titration</dfn> is the practical use of this. A pipette delivers an exact volume of one solution. A burette adds the second solution until an indicator changes colour at the <dfn data-def=\"The point in a titration at which the indicator changes colour, showing that the reactants have been added in the mole ratio of the equation.\">end point</dfn>. The volume added is the <dfn data-def=\"The volume of solution added from the burette to reach the end point.\">titre</dfn>.": "",

    // Reacting solutions and titration calculations > data-def attribute
    "A method in which a solution of known concentration is added from a burette to a measured volume of another solution until the reaction is just complete (the end point).": "",

    // Reacting solutions and titration calculations > data-def attribute
    "The point in a titration at which the indicator changes colour, showing that the reactants have been added in the mole ratio of the equation.": "",

    // Reacting solutions and titration calculations > data-def attribute
    "The volume of solution added from the burette to reach the end point.": "",

    // Reacting solutions and titration calculations > h3
    "Which titres to use": "",

    // Reacting solutions and titration calculations > p
    "The first run is a rough one, to find roughly where the end point is. Accurate runs are repeated until two or more are <dfn data-def=\"Titres that agree closely, usually within 0.10 cm³ of each other.\">concordant</dfn>, which usually means within 0.10 cm<sup>3</sup>. Average only the concordant titres.": "",

    // Reacting solutions and titration calculations > data-def attribute
    "Titres that agree closely, usually within 0.10 cm³ of each other.": "",

    // Reacting solutions and titration calculations > table > caption
    "Titration results (burette readings in cm<sup>3</sup>)": "",

    // Reacting solutions and titration calculations > table > th
    "Run": "",

    // Reacting solutions and titration calculations > table > th
    "Rough": "",

    // Reacting solutions and titration calculations > table > th
    "Titre / cm<sup>3</sup>": "",

    // Reacting solutions and titration calculations > p
    "Runs 2 and 3 agree within 0.10 cm<sup>3</sup>. Run 1 does not, and the rough run is never used. Mean titre = (23.40 + 23.50) ÷ 2 = <span class=\"mono\">23.45 cm<sup>3</sup></span>.": "",

    // Reacting solutions and titration calculations > aria-label attribute
    "Titration apparatus. A burette holding a solution of known concentration sits above a conical flask on a white tile. The flask holds a measured volume of the other solution plus indicator. Example readings: start 0.20, end 23.60, titre 23.40 cubic centimetres.": "",

    // Reacting solutions and titration calculations > figure label
    "burette": "",

    // Reacting solutions and titration calculations > figure label
    "solution of known concentration;": "",

    // Reacting solutions and titration calculations > figure label
    "read the bottom of the meniscus": "",

    // Reacting solutions and titration calculations > figure label
    "start reading": "",

    // Reacting solutions and titration calculations > figure label
    "end reading": "",

    // Reacting solutions and titration calculations > figure label
    "titre = end − start": "",

    // Reacting solutions and titration calculations > figure label
    "tap": "",

    // Reacting solutions and titration calculations > figure label
    "drop by drop near the": "",

    // Reacting solutions and titration calculations > figure label
    "end point": "",

    // Reacting solutions and titration calculations > figure label
    "conical flask": "",

    // Reacting solutions and titration calculations > figure label
    "measured volume of the other": "",

    // Reacting solutions and titration calculations > figure label
    "solution, plus indicator": "",

    // Reacting solutions and titration calculations > figure label
    "white tile: makes the colour change easy to see": "",

    // Reacting solutions and titration calculations > aria-label attribute
    "Titre results on a number line. Rough 24.10, run 1 23.65, run 2 23.40 and run 3 23.50 cubic centimetres. Runs 2 and 3 are within 0.10 and are averaged to 23.45.": "",

    // Reacting solutions and titration calculations > figure label
    "concordant: within 0.10 cm³, so use these": "",

    // Reacting solutions and titration calculations > figure label
    "rough": "",

    // Reacting solutions and titration calculations > figure label
    "run 1": "",

    // Reacting solutions and titration calculations > figure label
    "run 2": "",

    // Reacting solutions and titration calculations > figure label
    "run 3": "",

    // Reacting solutions and titration calculations > figure label
    "mean of runs 2 and 3 = 23.45 cm³": "",

    // Reacting solutions and titration calculations > figure label
    "titre / cm³": "",

    // Reacting solutions and titration calculations > figcaption
    "A titration set-up and its results. Top: the burette delivers the known solution until the indicator changes colour; the titre is the end reading minus the start reading. Bottom: the four titres from the table above on a line. Only runs 2 and 3 agree within 0.10 cm<sup>3</sup>, so only they are averaged. The rough run and run 1 (open circles) are not used.": "",

    // Reacting solutions and titration calculations > worked example > h3
    "Concentration from a titration": "",

    // Reacting solutions and titration calculations > worked example > p
    "25.00 cm<sup>3</sup> of sulfuric acid is titrated with 0.100 mol dm<sup>−3</sup> sodium hydroxide. The mean titre is 23.45 cm<sup>3</sup>. Calculate the concentration of the sulfuric acid.": "",

    // Reacting solutions and titration calculations > worked example > p
    "<span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -&gt; Na2SO4(aq) + 2H2O(l)</span>": "",

    // Reacting solutions and titration calculations > worked example > data-title attribute
    "Moles of the solution you know fully": "",

    // Reacting solutions and titration calculations > worked example > p
    "You know both <i>C</i> and <i>V</i> for the sodium hydroxide. Convert cm<sup>3</sup> to dm<sup>3</sup>.": "",

    // Reacting solutions and titration calculations > worked example > p
    "Sulfuric acid is diprotic: 1 mol reacts with 2 mol of NaOH.": "",

    // Reacting solutions and titration calculations > worked example > data-title attribute
    "Concentration": "",

    // Reacting solutions and titration calculations > worked example > p
    "Divide by the volume of acid in the flask, in dm<sup>3</sup>.": "",

    // Reacting solutions and titration calculations > worked example > p
    "0.0469 mol dm<sup>−3</sup>": "",

    // Reacting solutions and titration calculations > common mistake > p
    "Two classic slips: assuming a 1 : 1 ratio when the acid is diprotic (such as <span class=\"chem\">H2SO4</span>) or the base is a carbonate (<span class=\"chem\">Na2CO3</span> needs 2 <span class=\"chem\">HCl</span>), and putting cm<sup>3</sup> straight into <i>n</i> = <i>CV</i>.": "",

    // Reacting solutions and titration calculations > try it > p
    "What volume of 0.120 mol dm<sup>−3</sup> hydrochloric acid exactly reacts with 25.00 cm<sup>3</sup> of 0.0500 mol dm<sup>−3</sup> sodium carbonate? <span class=\"chem\">Na2CO3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + H2O(l) + CO2(g)</span>": "",

    // Reacting solutions and titration calculations > try it > li
    "<i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 0.0500 × 0.02500. Then use the ratio 1 : 2.": "",

    // Reacting solutions and titration calculations > try it > li
    "<i>V</i>(HCl) = <i>n</i>(HCl) ÷ 0.120 gives dm<sup>3</sup>. Multiply by 1000 for cm<sup>3</sup>.": "",

    // Reacting solutions and titration calculations > try it > p
    "<strong>20.8 cm<sup>3</sup></strong>.": "",

    // Reacting solutions and titration calculations > not needed for IB > p
    "Back titrations are not named in the guide, and the acid–base theory behind indicators belongs to Reactivity 3.1. Here you only need the calculation: amounts from <i>n</i> = <i>CV</i>, the mole ratio, and a concentration or volume at the end.": "",

    // Reacting solutions and titration calculations > data-title attribute
    "Solutions and titrations: quick check": "",

    // Limiting and excess reactants > data-toc attribute
    // widget string (assets/js/widgets-r2-1.js)
    "Limiting reactant": "",

    // Limiting and excess reactants > h2
    "Limiting and excess reactants": "",

    // Limiting and excess reactants > p
    "Reactants are rarely mixed in exactly the ratio of the equation. Usually one runs out first. That reactant is the <dfn data-def=\"The reactant that is completely used up first. It determines the maximum amount of product (the theoretical yield).\">limiting reactant</dfn>: when it is gone, the reaction stops. Some of the other reactant, the <dfn data-def=\"A reactant present in more than the amount needed to react with the limiting reactant. Some of it is left over at the end.\">excess reactant</dfn>, is left over.": "",

    // Limiting and excess reactants > data-def attribute
    "The reactant that is completely used up first. It determines the maximum amount of product (the theoretical yield).": "",

    // Limiting and excess reactants > data-def attribute
    "A reactant present in more than the amount needed to react with the limiting reactant. Some of it is left over at the end.": "",

    // Limiting and excess reactants > p
    "Think of making sandwiches with 2 slices of bread and 1 slice of cheese each. With 10 slices of bread and 7 of cheese, you make 5 sandwiches. Bread limits you, even though you have more bread than cheese, because each sandwich needs twice as much bread.": "",

    // Limiting and excess reactants > key idea > p
    "To find the limiting reactant, <strong>divide the amount in moles of each reactant by its coefficient</strong>. The smallest result is the limiting reactant. Comparing masses, or comparing moles without the coefficients, does not work.": "",

    // Limiting and excess reactants > aria-label attribute
    "Bar model for 3.00 g of magnesium and 50.0 cm3 of 0.800 mol per dm3 hydrochloric acid. Moles divided by coefficient: Mg 0.1234, HCl 0.0200, so HCl is limiting. All 0.0400 mol of HCl is used, along with 0.0200 mol of Mg, leaving 0.1034 mol of Mg.": "",

    // Limiting and excess reactants > figure label
    "Test: n ÷ coefficient, in mol": "",

    // Limiting and excess reactants > figure label
    "0.1234 excess": "",

    // Limiting and excess reactants > figure label
    "HCl": "",

    // Limiting and excess reactants > figure label
    "0.0200 limiting": "",

    // Limiting and excess reactants > figure label
    "Amounts in mol: used up and left over": "",

    // Limiting and excess reactants > figure label
    "0.1034 mol left over": "",

    // Limiting and excess reactants > figure label
    "0.0400 mol, all used": "",

    // Limiting and excess reactants > figure label
    "used up": "",

    // Limiting and excess reactants > figure label
    // widget string (assets/js/widgets-r2-1.js)
    "left over": "",

    // Limiting and excess reactants > figure label
    "Mg + 2HCl: 0.0400 mol HCl reacts with 0.0200 mol Mg": "",

    // Limiting and excess reactants > figcaption
    "The worked example below as bars. The top panel is the test: the smaller number is the limiting reactant. The bottom panel follows the amounts: the limiting reactant is used up completely; the excess reactant is only partly used, and what is left is the amount present minus the amount that reacts (0.1234 − 0.0200 = 0.1034 mol, which is 2.51 g).": "",

    // Limiting and excess reactants > widget > data-title attribute
    "Which reactant runs out?": "",

    // Limiting and excess reactants > widget > figcaption
    "Choose a reaction and set the number of molecules of each reactant. The sliders move in steps of the coefficient so that whole molecules react. The “after” box shows the product and the left-over excess reactant in a dashed frame. Each letter marks an atom. The same reasoning works with moles, which are just very large numbers of molecules.": "",

    // Limiting and excess reactants > worked example > h3
    "Limiting reactant, theoretical yield and excess left over": "",

    // Limiting and excess reactants > worked example > p
    "3.00 g of magnesium is added to 50.0 cm<sup>3</sup> of 0.800 mol dm<sup>−3</sup> hydrochloric acid.": "",

    // Limiting and excess reactants > worked example > p
    "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>": "",

    // Limiting and excess reactants > worked example > p
    "Identify the limiting reactant, calculate the maximum mass of magnesium chloride, and the mass of the excess reactant left over.": "",

    // Limiting and excess reactants > worked example > data-title attribute
    "Moles of each reactant": "",

    // Limiting and excess reactants > worked example > data-title attribute
    "Divide by the coefficients and compare": "",

    // Limiting and excess reactants > worked example > p
    "This puts both reactants on the same scale: “how many times could the equation run?”": "",

    // Limiting and excess reactants > worked example > maths line
    "0.0200 is smaller, so <b>HCl is limiting</b> and Mg is in excess": "",

    // Limiting and excess reactants > worked example > data-title attribute
    "Theoretical yield from the limiting reactant": "",

    // Limiting and excess reactants > worked example > p
    "Always calculate the product from the limiting reactant.": "",

    // Limiting and excess reactants > worked example > data-title attribute
    "Excess left over": "",

    // Limiting and excess reactants > worked example > p
    "Amount present minus amount that reacts.": "",

    // Limiting and excess reactants > worked example > maths line
    "<i>n</i>(Mg reacting) = 0.0200 mol; <i>m</i> = 0.0200 × 24.31 = 0.4862 g": "",

    // Limiting and excess reactants > worked example > maths line
    "<i>m</i>(Mg left) = 3.00 − 0.4862 = <b>2.51 g</b>": "",

    // Limiting and excess reactants > worked example > p
    "HCl is limiting; 1.90 g of MgCl<sub>2</sub> at most; 2.51 g of Mg left over": "",

    // Limiting and excess reactants > common mistake > p
    "Here Mg also has more moles than HCl, but that is not the reason HCl is limiting. With 0.050 mol of each, HCl would still be limiting because the equation needs twice as much HCl. Always divide by the coefficients first.": "",

    // Limiting and excess reactants > p
    "The <dfn data-def=\"The maximum amount or mass of product that could form from the limiting reactant, assuming complete reaction and no losses.\">theoretical yield</dfn> is the maximum amount of product that the limiting reactant can give, calculated from the equation. The <dfn data-def=\"The amount or mass of product actually obtained in an experiment.\">experimental yield</dfn> is what you actually collect and weigh. They are rarely the same: see the next section.": "",

    // Limiting and excess reactants > data-def attribute
    "The maximum amount or mass of product that could form from the limiting reactant, assuming complete reaction and no losses.": "",

    // Limiting and excess reactants > data-def attribute
    "The amount or mass of product actually obtained in an experiment.": "",

    // Limiting and excess reactants > try it > p
    "10.0 g of hydrogen and 64.0 g of oxygen react: <span class=\"chem\">2H2(g) + O2(g) -&gt; 2H2O(l)</span>. Calculate the theoretical yield of water, in g.": "",

    // Limiting and excess reactants > try it > li
    "<i>n</i>(H<sub>2</sub>) = 10.0 ÷ 2.02 and <i>n</i>(O<sub>2</sub>) = 64.0 ÷ 32.00. Divide each by its coefficient.": "",

    // Limiting and excess reactants > try it > li
    "H<sub>2</sub>: 4.950 ÷ 2 = 2.475; O<sub>2</sub>: 2.000 ÷ 1 = 2.000. The smaller one is limiting.": "",

    // Limiting and excess reactants > try it > maths line
    "O<sub>2</sub> is limiting. <i>n</i>(H<sub>2</sub>O) = 2.000 × 2 = 4.000 mol": "",

    // Limiting and excess reactants > try it > p
    "To 3 significant figures: <strong>72.1 g</strong>. Notice that the reactant with the smaller mass, hydrogen, is the one in excess.": "",

    // Limiting and excess reactants > try it > p
    "For the same mixture, calculate the mass of the excess reactant left over at the end.": "",

    // Limiting and excess reactants > try it > li
    "Hydrogen is in excess. How many moles of H<sub>2</sub> react with 2.000 mol of O<sub>2</sub>?": "",

    // Limiting and excess reactants > try it > li
    "4.000 mol of H<sub>2</sub> react. Subtract from the 4.950 mol present and convert to grams.": "",

    // Limiting and excess reactants > try it > maths line
    "<i>n</i>(H<sub>2</sub> left) = 4.9505 − 4.000 = 0.9505 mol": "",

    // Limiting and excess reactants > try it > maths line
    "<i>m</i>(H<sub>2</sub> left) = 0.9505 × 2.02 = 1.92 g": "",

    // Limiting and excess reactants > try it > p
    "<strong>1.92 g</strong> of hydrogen is left over.": "",

    // Limiting and excess reactants > exam tip (shown in English + translation) > p
    "“Identify the limiting reactant” earns no mark for the name alone. Show both amounts in moles and compare them using the mole ratio, then name it.": "",

    // Limiting and excess reactants > data-title attribute
    "Limiting reactant: quick check": "",

    // Percentage yield > data-toc attribute
    // Percentage yield > h2
    // Percentage yield > worked example > data-title attribute
    // Atom economy and green chemistry > table > th
    "Percentage yield": "",

    // Percentage yield > p
    "The percentage yield compares what you got with what you could have got.": "",

    // Percentage yield > equation > maths line
    "percentage yield = <span class=\"frac\"><span>experimental yield</span><span>theoretical yield</span></span> × 100": "",

    // Percentage yield > equation > dt
    "experimental yield": "",

    // Percentage yield > equation > dd
    "amount or mass actually obtained <span class=\"unit\">g</span> or <span class=\"unit\">mol</span>": "",

    // Percentage yield > equation > dt
    "theoretical yield": "",

    // Percentage yield > equation > dd
    "maximum from the limiting reactant, in the same unit": "",

    // Percentage yield > key idea > p
    "This equation is not printed in the data booklet, so learn it. Both yields must be in the same unit: both in grams or both in moles.": "",

    // Percentage yield > h3
    "Why the yield is less than 100 %": "",

    // Percentage yield > li
    "The reaction does not go to completion, for example because it is reversible (Reactivity 2.3) or too slow.": "",

    // Percentage yield > li
    "Side reactions make other products from the same reactants.": "",

    // Percentage yield > li
    "Product is lost during transfer, filtration or purification, for example left on the filter paper or dissolved in the washings.": "",

    // Percentage yield > p
    "A yield above 100 % does not mean extra product was made. It means the product weighed is not pure: it is still wet with solvent, or it contains an impurity such as unreacted solid.": "",

    // Percentage yield > worked example > h3
    "Yield of a preparation": "",

    // Percentage yield > worked example > p
    "4.00 g of copper(II) oxide is reacted with excess sulfuric acid. The solution is crystallized and 10.2 g of hydrated copper(II) sulfate, <span class=\"chem\">CuSO4.5H2O</span>, is collected. Each mole of CuO gives one mole of the hydrated salt. Calculate the percentage yield.": "",

    // Percentage yield > worked example > data-title attribute
    "Moles of the limiting reactant": "",

    // Percentage yield > worked example > p
    "The acid is in excess, so CuO is limiting.": "",

    // Percentage yield > worked example > data-title attribute
    "Theoretical yield": "",

    // Percentage yield > worked example > p
    "1 : 1 ratio. Include the water of crystallization in the molar mass, because that is what you weigh.": "",

    // Percentage yield > worked example > maths line
    "theoretical yield = 0.050283 × 249.72 = 12.557 g": "",

    // Percentage yield > worked example > maths line
    "percentage yield = 10.2 ÷ 12.557 × 100 = 81.23 %": "",

    // Percentage yield > worked example > maths line
    "percentage yield = <b>81.2 %</b>": "",

    // Percentage yield > aria-label attribute
    "Stacked bar. The theoretical yield of copper sulfate pentahydrate is 12.557 g. 10.2 g was collected, which is 81.2 percent, and 2.36 g was not collected.": "",

    // Percentage yield > figure label
    "theoretical yield 12.557 g": "",

    // Percentage yield > figure label
    "collected 10.2 g": "",

    // Percentage yield > figure label
    "not collected": "",

    // Percentage yield > figure label
    "percentage yield = 81.2 %": "",

    // Percentage yield > figure label
    "Where the missing 2.36 g can go:": "",

    // Percentage yield > figure label
    "• reaction incomplete or reversible": "",

    // Percentage yield > figure label
    "• side reactions make other products": "",

    // Percentage yield > figure label
    "• lost on filter paper, in washings, in transfers": "",

    // Percentage yield > figcaption
    "The 81.2 % worked example as one bar. The yield is the filled part divided by the whole bar, so it can only exceed 100 % if the product is impure.": "",

    // Percentage yield > common mistake > p
    "Dividing the theoretical yield by the experimental yield gives a value above 100 % for a normal experiment. Check: the experimental yield goes on top, and the answer is normally below 100 %.": "",

    // Percentage yield > h3
    "Working backwards": "",

    // Percentage yield > p
    "Industry and exam questions often reverse the problem: “how much reactant do I need to make a given mass of product, if the yield is only 85 %?” First find the theoretical yield you must aim for: theoretical = wanted ÷ (percentage yield ÷ 100). It is bigger than what you want. Then work back to the reactant.": "",

    // Percentage yield > try it > p
    "Calcium oxide is made by heating calcium carbonate: <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>. The percentage yield is 85.0 %. Calculate the mass of calcium carbonate needed to obtain 5.00 g of calcium oxide.": "",

    // Percentage yield > try it > li
    "The theoretical yield must be larger than 5.00 g: 5.00 ÷ 0.850.": "",

    // Percentage yield > try it > li
    "Convert that mass of CaO (56.08 g mol<sup>−1</sup>) to moles, use the 1 : 1 ratio, then multiply by 100.09 g mol<sup>−1</sup>.": "",

    // Percentage yield > try it > maths line
    "theoretical yield of CaO = 5.00 ÷ 0.850 = 5.8824 g": "",

    // Percentage yield > try it > p
    "To 3 significant figures: <strong>10.5 g</strong>.": "",

    // Percentage yield > try it > p
    "A product is made in two steps. Step 1 has a yield of 70.0 % and step 2 has a yield of 85.0 %. Calculate the overall percentage yield.": "",

    // Percentage yield > try it > li
    "Step 2 only gets 70.0 % of the material to start with. It then keeps 85.0 % of that.": "",

    // Percentage yield > try it > li
    "Multiply the yields as decimals: 0.700 × 0.850.": "",

    // Percentage yield > try it > maths line
    "overall yield = 0.700 × 0.850 × 100 = 59.5 %": "",

    // Percentage yield > try it > p
    "<strong>59.5 %</strong>. Yields of steps multiply, so long syntheses lose a lot of material.": "",

    // Percentage yield > aria-label attribute
    "Bars of material remaining through a two-step synthesis. 100 percent at the start, 70.0 percent after step 1, 59.5 percent after step 2.": "",

    // Percentage yield > figure label
    "start: theoretical yield": "",

    // Percentage yield > figure label
    "step 1 keeps 70.0 %: × 0.700": "",

    // Percentage yield > figure label
    "after step 1": "",

    // Percentage yield > figure label
    "step 2 keeps 85.0 % of that: × 0.850": "",

    // Percentage yield > figure label
    "after step 2 (overall)": "",

    // Percentage yield > figcaption
    "Yields of successive steps multiply: 0.700 × 0.850 = 0.595. Each step starts from what the last step delivered, so the bars shrink faster than the individual yields suggest.": "",

    // Percentage yield > exam tip (shown in English + translation) > p
    "“Suggest why the yield is less than 100 %” wants a reason that fits the method described: name the step where product is lost or the reason the reaction is incomplete. A general phrase such as “human error” earns nothing.": "",

    // Percentage yield > data-title attribute
    "Percentage yield: quick check": "",

    // Atom economy and green chemistry > data-toc attribute
    // Atom economy and green chemistry > table > th
    "Atom economy": "",

    // Atom economy and green chemistry > h2
    "Atom economy and green chemistry": "",

    // Atom economy and green chemistry > p
    "A reaction can have a 100 % yield and still make a lot of waste. In <span class=\"chem\">CaCO3 -&gt; CaO + CO2</span>, even a perfect yield of lime releases 44 g of carbon dioxide for every 56 g of calcium oxide. <dfn data-def=\"The molar mass of the desired product divided by the total molar mass of all reactants in the balanced equation, as a percentage. It measures how much of the reactant mass ends up in the desired product.\">Atom economy</dfn> measures this: what percentage of the mass of the reactants ends up in the product you want.": "",

    // Atom economy and green chemistry > data-def attribute
    "The molar mass of the desired product divided by the total molar mass of all reactants in the balanced equation, as a percentage. It measures how much of the reactant mass ends up in the desired product.": "",

    // Atom economy and green chemistry > equation > maths line
    "% atom economy = <span class=\"frac\"><span>molar mass of desired product</span><span>molar mass of all reactants</span></span> × 100": "",

    // Atom economy and green chemistry > equation > dt
    "desired product": "",

    // Atom economy and green chemistry > equation > dd
    "coefficient × <i>M</i> of the product you want <span class=\"unit\">g mol-1</span>": "",

    // Atom economy and green chemistry > equation > dt
    "all reactants": "",

    // Atom economy and green chemistry > equation > dd
    "sum of coefficient × <i>M</i> for every reactant in the balanced equation <span class=\"unit\">g mol-1</span>": "",

    // Atom economy and green chemistry > data booklet note > p
    "The atom economy equation is given in the data booklet. Percentage yield is not.": "",

    // Atom economy and green chemistry > p
    "Atom economy is a key idea of <dfn data-def=\"Designing chemical products and processes that reduce or remove the use and production of hazardous substances and waste.\">green chemistry</dfn>. The higher the atom economy, the less of the reactant atoms end up as by-products, so there is less waste to treat or dispose of, and fewer raw materials are used. <strong>Addition reactions</strong>, including addition polymerization (<a href=\"s2-4.html\">Structure 2.4</a>), have an atom economy of 100 %: there is only one product.": "",

    // Atom economy and green chemistry > data-def attribute
    "Designing chemical products and processes that reduce or remove the use and production of hazardous substances and waste.": "",

    // Atom economy and green chemistry > aria-label attribute
    "Comparison of percentage yield and atom economy. Heating calcium carbonate at 100 percent yield still has an atom economy of 56.0 percent, since 44.0 percent of the reactant mass is carbon dioxide. Hydration of ethene to ethanol has an atom economy of 100 percent even if the yield is only 70 percent.": "",

    // Atom economy and green chemistry > figure label
    "CaCO₃ → CaO + CO₂": "",

    // Atom economy and green chemistry > figure label
    "percentage yield (all possible CaO collected)": "",

    // Atom economy and green chemistry > figure label
    "atom economy": "",

    // Atom economy and green chemistry > figure label
    "CaO 56.0 %": "",

    // Atom economy and green chemistry > figure label
    "CO₂ 44.0 %": "",

    // Atom economy and green chemistry > figure label
    "C₂H₄ + H₂O → C₂H₅OH": "",

    // Atom economy and green chemistry > figure label
    "percentage yield (example: 70 % collected)": "",

    // Atom economy and green chemistry > figure label
    "C₂H₅OH 100 %": "",

    // Atom economy and green chemistry > figure label
    "Yield and atom economy are independent.": "",

    // Atom economy and green chemistry > figcaption
    "Yield measures how much of the possible product you collect. Atom economy measures how much of the reactant mass could ever end up in the wanted product, and is fixed by the balanced equation (56.08 ÷ 100.09 = 56.0 % for CaO; 46.08 ÷ 46.08 = 100 % for ethanol from ethene). A good route needs both a high yield and a high atom economy.": "",

    // Atom economy and green chemistry > worked example > h3
    "Atom economy of steam reforming": "",

    // Atom economy and green chemistry > worked example > p
    "Hydrogen is made from methane: <span class=\"chem\">CH4(g) + H2O(g) -&gt; CO(g) + 3H2(g)</span>. Calculate the atom economy for hydrogen.": "",

    // Atom economy and green chemistry > worked example > data-title attribute
    "Desired product, with its coefficient": "",

    // Atom economy and green chemistry > worked example > p
    "Three moles of hydrogen form per mole of equation.": "",

    // Atom economy and green chemistry > worked example > data-title attribute
    "All the reactants, with coefficients": "",

    // Atom economy and green chemistry > worked example > data-title attribute
    "Divide and multiply by 100": "",

    // Atom economy and green chemistry > worked example > maths line
    "atom economy = 6.06 ÷ 34.07 × 100 = 17.787 %": "",

    // Atom economy and green chemistry > worked example > maths line
    "atom economy = <b>17.8 %</b>": "",

    // Atom economy and green chemistry > worked example > p
    "17.8 %. Most of the mass ends up as carbon monoxide, which can still be used in a further step.": "",

    // Atom economy and green chemistry > widget > data-title attribute
    "Compare two routes": "",

    // Atom economy and green chemistry > widget > figcaption
    "Choose a product to compare two ways of making it, or type your own balanced equation and choose the desired product. The bar shows how the reactant mass is shared between the desired product (filled part) and the other products (empty part). The working uses molar masses from the data booklet.": "",

    // Atom economy and green chemistry > common mistake > p
    "Three slips: forgetting the coefficients (in <span class=\"chem\">2C2H5OH</span> the product mass is 2 × 46.08), putting the desired product in the denominator, and using the masses actually weighed out in an experiment. Atom economy comes from the balanced equation only.": "",

    // Atom economy and green chemistry > table > caption
    "Percentage yield and atom economy are different measures": "",

    // Atom economy and green chemistry > table > th
    "Compares": "",

    // Atom economy and green chemistry > table > td
    "product obtained with the maximum possible": "",

    // Atom economy and green chemistry > table > td
    "mass of desired product with mass of all reactants": "",

    // Atom economy and green chemistry > table > th
    "Needs": "",

    // Atom economy and green chemistry > table > td
    "an experiment (a measured mass)": "",

    // Atom economy and green chemistry > table > td
    "only the balanced equation": "",

    // Atom economy and green chemistry > table > th
    "Tells you": "",

    // Atom economy and green chemistry > table > td
    "how well the reaction and method worked": "",

    // Atom economy and green chemistry > table > td
    "how much waste the reaction makes even if it works perfectly": "",

    // Atom economy and green chemistry > table > th
    "Improved by": "",

    // Atom economy and green chemistry > table > td
    "better technique, conditions, less loss": "",

    // Atom economy and green chemistry > table > td
    "choosing a different reaction": "",

    // Atom economy and green chemistry > try it > p
    "Ethene can be made by dehydrating ethanol: <span class=\"chem\">C2H5OH(g) -&gt; C2H4(g) + H2O(g)</span>. Calculate the atom economy for ethene.": "",

    // Atom economy and green chemistry > try it > li
    "<i>M</i>(C<sub>2</sub>H<sub>4</sub>) = 28.06 g mol<sup>−1</sup> and <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup>.": "",

    // Atom economy and green chemistry > try it > li
    "There is only one reactant, so the denominator is 46.08.": "",

    // Atom economy and green chemistry > try it > maths line
    "atom economy = 28.06 ÷ 46.08 × 100 = 60.894 %": "",

    // Atom economy and green chemistry > try it > p
    "To 3 significant figures: <strong>60.9 %</strong>.": "",

    // Atom economy and green chemistry > not needed for IB > p
    "The twelve principles of green chemistry and other green metrics, such as the E-factor, are not required. Atom economy is the only quantitative green measure in the guide.": "",

    // Atom economy and green chemistry > data-title attribute
    "Atom economy: quick check": "",

    // Where this topic stops > data-toc attribute
    "What is not in 2.1": "",

    // Where this topic stops > h2
    "Where this topic stops": "",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "",

    // Where this topic stops > table > th
    "Idea": "",

    // Where this topic stops > table > th
    // widget string (assets/js/widgets-r2-1.js)
    "Status": "",

    // Where this topic stops > table > th
    "Balancing, mole ratios, limiting reactant, yields, atom economy": "",

    // Where this topic stops > table > td
    "In this topic (2.1.1–2.1.5)": "",

    // Where this topic stops > table > th
    "<i>n</i> = <i>m</i>/<i>M</i>, <i>n</i> = <i>CV</i>, Avogadro’s law, empirical formulas": "",

    // Where this topic stops > table > td
    "Structure 1.4": "",

    // Where this topic stops > table > th
    "Molar volume at STP, <i>PV</i> = <i>nRT</i>": "",

    // Where this topic stops > table > td
    "Structure 1.5": "",

    // Where this topic stops > table > th
    "Acid–base theory, indicators, pH curves": "",

    // Where this topic stops > table > td
    "Reactivity 3.1": "",

    // Where this topic stops > table > th
    "Redox titrations and half-equations": "",

    // Where this topic stops > table > td
    "Reactivity 3.2": "",

    // Where this topic stops > table > th
    "Yield of reversible reactions at equilibrium": "",

    // Where this topic stops > table > td
    "Reactivity 2.3": "",

    // Where this topic stops > table > th
    "Back titration, ppm, E-factor, the twelve green-chemistry principles": "",

    // Where this topic stops > table > td
    "Not in the IB guide": "",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "",

    // Linking it up > p
    "Some connections between this topic and others in the course, answered briefly.": "",

    // Linking it up > h3
    "How does the law of conservation of mass underlie balancing equations?": "",

    // Linking it up > p
    "Atoms are not created or destroyed in a chemical reaction, only rearranged. Balancing makes the number of atoms of each element the same on both sides, and because the same atoms have the same total mass, the total mass of reactants equals the total mass of products. The balancer widget shows this: when the atoms balance, the molar masses on each side add up to the same value.": "",

    // Linking it up > h3
    "How can titrations be used to find an unknown concentration?": "",

    // Linking it up > p
    "If you know the concentration and volume of one solution, you know its amount in moles. The titration tells you when the second solution has been added in exactly the mole ratio of the equation, so the equation gives the amount of the second substance. Dividing by its volume gives its concentration. The same logic works for acid–base (Reactivity 3.1) and redox (Reactivity 3.2) titrations.": "",

    // Linking it up > h3
    "Why do experimental yields fall short of, or sometimes exceed, the theoretical yield?": "",

    // Linking it up > p
    "They fall short because reactions may be incomplete or reversible, side reactions use up reactants, and product is lost in transfers and purification. A measured yield above 100 % shows the product was impure, usually still wet or mixed with unreacted solid. These are systematic errors, so repeating the experiment does not remove them.": "",

    // Linking it up > h3
    "Why is the atom economy of addition polymerization 100 %?": "",

    // Linking it up > p
    "All the monomer molecules join together into one product, the polymer, and nothing else is formed. So the mass of the desired product equals the mass of all the reactants (Structure 2.4). The same is true of any addition reaction, which is why addition routes score highly in green chemistry, while substitution and elimination always make a second product.": "",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "",

    // Exam-style practice > p
    "Work through the three levels in order. Write every calculation on paper with units before you type an answer. Each set draws questions you have not yet answered correctly first.": "",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "",

    // Exam-style practice > data-title attribute
    "2.1 foundation": "",

    // Exam-style practice > h3
    "Exam standard": "",

    // Exam-style practice > data-title attribute
    "2.1 exam standard": "",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "",

    // Exam-style practice > data-title attribute
    "2.1 challenge": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Reaction": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Set all to 1": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Show a balanced version": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Equation with a coefficient control in front of each formula": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass of reactants": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass of products": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Decrease the coefficient of {f}": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Increase the coefficient of {f}": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Atoms of each element on each side": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Element": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Left": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Right": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Equal?": "",

    // widget string (assets/js/widgets-r2-1.js)
    "{el}: {a} on the left, {b} on the right": "",

    // widget string (assets/js/widgets-r2-1.js)
    "yes": "",

    // widget string (assets/js/widgets-r2-1.js)
    "no": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Not balanced yet. {list}.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Change only the coefficients, the big numbers in front. The subscripts are fixed by the formula of each substance. Balance elements that appear in only one formula on each side first, and leave an element that appears on its own (such as O<sub>2</sub>) until last.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Balanced, but not in the lowest whole-number ratio. Divide every coefficient by {g}.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Atoms are conserved, so the equation is balanced. IB answers use the smallest whole numbers, so simplify it.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Balanced. Every element has the same number of atoms on both sides.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Balanced equation: {eq}. The coefficients give the mole ratio of the reaction.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Gas volume at STP": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Solution (concentration and volume)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Amount (mol)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass (g)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Gas volume at STP (dm³)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of a solution of known concentration": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Concentration of a known volume of solution": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Given substance": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Given as": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of solution / cm<sup>3</sup>": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Wanted substance": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Find": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Route of the calculation: given quantity, amount of given substance, amount of wanted substance, wanted quantity": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Mole ratio (wanted : given)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Answer": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass of {f} / g": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of {f} at STP / dm<sup>3</sup>": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Concentration of {f} / mol dm<sup>−3</sup>": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of {f} solution / cm<sup>3</sup>": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Concentration of the {f} solution / mol dm<sup>−3</sup>": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of the {f} solution / cm<sup>3</sup>": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Choose two different substances. The equation links one substance to another.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Type a positive number for the quantity you are given.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Type the volume of the solution in cm<sup>3</sup>.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Mole ratio from the equation: {w} : {g} = {cw} : {cg}": "",

    // widget string (assets/js/widgets-r2-1.js)
    "({sf} s.f.)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Type the concentration of the solution of the wanted substance.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Type the volume of the solution of the wanted substance, in cm<sup>3</sup>.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Given: {f}": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Amount of {f}": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Wanted: {f}": "",

    // widget string (assets/js/widgets-r2-1.js)
    "22.7 dm<sup>3</sup> mol<sup>−1</sup> is the molar volume of an ideal gas at STP (273.15 K, 100 kPa), from the data booklet. Use it only for gases at STP.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Water is a liquid here, so it has no gas volume. Its amount still follows the mole ratio.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Rounded to {sf} significant figures, the fewest in the data you typed. The working keeps extra digits until the end.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Molecules of reactant A": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Molecules of reactant B": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Particle picture of the reaction mixture before and after the reaction, with the limiting reactant used up and the excess reactant left over": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Product formed": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Left over": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Molecules of {f} (steps of {c})": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Divide each amount by its coefficient in the equation:": "",

    // widget string (assets/js/widgets-r2-1.js)
    "The two numbers are equal, so the reactants are in the exact mole ratio of the equation. Both are used up and nothing is left over.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "The smaller number belongs to {f}, so {f} runs out first: it is the limiting reactant. {g} is in excess.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "{f} that reacts = {n}; left over = {l}": "",

    // widget string (assets/js/widgets-r2-1.js)
    "formed": "",

    // widget string (assets/js/widgets-r2-1.js)
    "neither (exact ratio)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "nothing": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Before the reaction": "",

    // widget string (assets/js/widgets-r2-1.js)
    "After the reaction": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Write one arrow, as in C2H5OH -> C2H4 + H2O.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Check the terms on each side. Separate them with +.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "“{f}” is not a formula this tool can read. Use capital letters for element symbols.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "The equation is not balanced. {el}: {a} on the left, {b} on the right. Atom economy needs a balanced equation.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Ethanol": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Hydration of ethene (addition)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Fermentation of glucose": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Chloroethane": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Ethene + hydrogen chloride (addition)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Ethane + chlorine (substitution)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Ethene": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Dehydration of ethanol (elimination)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Cracking of decane": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Hydrogen": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Steam reforming of methane": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Electrolysis of water": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Iron": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Reduction by carbon monoxide": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Reduction by aluminium (thermite)": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Titanium": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Reduction by magnesium": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Reduction by sodium": "",

    // widget string (assets/js/widgets-r2-1.js)
    "My own equation": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Desired product": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Balanced equation": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Desired product in your equation": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Route 1 atom economy": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Route 2 atom economy": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Verdict": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Desired product:": "",

    // widget string (assets/js/widgets-r2-1.js)
    "All reactants:": "",

    // widget string (assets/js/widgets-r2-1.js)
    "atom economy = {a} ÷ {b} × 100 = <b>{ae} %</b>": "",

    // widget string (assets/js/widgets-r2-1.js)
    "{p} % of the reactant mass ends up in the desired product and {q} % in other products": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Filled part: desired product, {p} %. Empty part: other products (waste unless they can be used), {q} %.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Your equation": "",

    // widget string (assets/js/widgets-r2-1.js)
    "100 %: every reactant atom ends up in the desired product, as in an addition reaction.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "{q} % of the reactant mass ends up in other products.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Route {n}: {name}": "",

    // widget string (assets/js/widgets-r2-1.js)
    "The two routes have the same atom economy.": "",

    // widget string (assets/js/widgets-r2-1.js)
    "Route {n} has the higher atom economy, so less of the reactant mass is wasted. Yield, energy use, rate and the value of any by-product also matter.": "",

  }
});
