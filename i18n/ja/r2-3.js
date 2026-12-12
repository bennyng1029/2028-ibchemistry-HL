/* r2-3 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-3', {
  strings: {

    // page title (browser tab)
    "2.3 How far? The extent of chemical change | IB Chem Lab": "2.3 どこまで進む？化学変化の進み具合 | IB Chem Lab",

    // How far? The extent of chemical change > page header > p
    "Reactivity 2.3": "Reactivity 2.3",

    // How far? The extent of chemical change > page header > h1
    "How far? The extent of chemical change": "どこまで進む？化学変化の進み具合",

    // How far? The extent of chemical change > page header > span
    "How can the extent of a reversible reaction be influenced?": "可逆反応の進み具合は、どうすれば変えられるでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "Many reactions do not go to completion. They stop changing while reactants and products are both still present. This topic is about where that point lies and how you can move it. The first four ideas are SL and HL core. The last three, marked Additional HL, are calculations for HL students.": "多くの反応は、最後まで進みません。反応物と生成物が両方残ったまま、変化が止まって見えます。このトピックでは、その状態がどこにあるのか、そしてそれをどう動かせるのかを学びます。はじめの 4 つは SL と HL に共通の内容です。最後の 3 つは HL 追加内容 (Additional HL) で、HL の生徒向けの計算です。",

    // What you need to be able to do > checklist > span
    "Describe the characteristics of a physical and a chemical system at dynamic equilibrium.": "物理系と化学系が動的平衡にあるときの特徴を記述する。",

    // What you need to be able to do > checklist > span
    "Deduce the equilibrium constant expression, <i>K</i>, from the equation for a homogeneous reaction.": "均一系の反応の反応式から、平衡定数の式 <i>K</i> を導く。",

    // What you need to be able to do > checklist > span
    "Use the size of <i>K</i> to judge the extent of a reaction (<i>K</i> ≪ 1, &lt; 1, ≈ 1, &gt; 1, ≫ 1), and know that <i>K</i> depends on temperature.": "<i>K</i> の大きさから反応の進み具合を判断する（<i>K</i> ≪ 1、&lt; 1、≈ 1、&gt; 1、≫ 1）。また、<i>K</i> が温度に依存することを知っておく。",

    // What you need to be able to do > checklist > span
    "Find <i>K</i> for the reverse of a reaction at the same temperature.": "同じ温度での逆反応の <i>K</i> を求める。",

    // What you need to be able to do > checklist > span
    "Apply Le Châtelier’s principle to predict and explain the effect of changing concentration, pressure or temperature, or adding a catalyst, on the position of equilibrium and on <i>K</i>.": "ルシャトリエの原理を使って、濃度・圧力・温度の変化や触媒の添加が、平衡の位置と <i>K</i> に及ぼす影響を予測し、説明する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate the reaction quotient, <i>Q</i>, and compare it with <i>K</i> to predict the direction of net reaction.": "反応商 <i>Q</i> を計算し、<i>K</i> と比べて、正味の反応の向きを予測する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Solve equilibrium problems from initial and equilibrium data with an ICE table, converting amounts to concentrations.": "初期のデータと平衡時のデータから、ICE 表を使って平衡の問題を解く。このとき、物質量を濃度に直す。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the approximation that, when <i>K</i> is very small, equilibrium and initial reactant concentrations are equal.": "<i>K</i> が非常に小さいときは、平衡時の反応物の濃度と最初の濃度が等しいとみなす近似を使う。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate <i>K</i> from Δ<i>G</i>° and Δ<i>G</i>° from <i>K</i> with Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>.": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> を使って、Δ<i>G</i>° から <i>K</i> を、<i>K</i> から Δ<i>G</i>° を計算する。",

    // Dynamic equilibrium > data-toc attribute
    // Dynamic equilibrium > h2
    "Dynamic equilibrium": "動的平衡",

    // Dynamic equilibrium > p
    "Heat hydrogen and iodine in a sealed flask and they react to form hydrogen iodide. Heat pure hydrogen iodide in a second flask at the same temperature and it breaks down into hydrogen and iodine. The reaction goes both ways. It is <dfn data-def=\"A reaction that can go in both directions: reactants form products and products re-form reactants. Shown with the ⇌ sign.\">reversible</dfn>, written with the sign ⇌:": "密閉したフラスコの中で水素とヨウ素を加熱すると、反応してヨウ化水素ができます。別のフラスコで純粋なヨウ化水素を同じ温度で加熱すると、水素とヨウ素に分解します。この反応は両方向に進みます。つまり<dfn data-def=\"どちらの向きにも進むことができる反応。反応物から生成物ができ、生成物がまた反応物に戻る。⇌ の記号で表す。\">可逆反応 <span class=\"en-term\">(reversible reaction)</span></dfn>であり、記号 ⇌ を使って次のように書きます。",

    // Dynamic equilibrium > data-def attribute
    "A reaction that can go in both directions: reactants form products and products re-form reactants. Shown with the ⇌ sign.": "どちらの向きにも進むことができる反応。反応物から生成物ができ、生成物がまた反応物に戻る。⇌ の記号で表す。",

    // Dynamic equilibrium > equation > dd
    "the forward reaction (left to right)": "正反応（左から右）",

    // Dynamic equilibrium > equation > dd
    "the backward reaction (right to left)": "逆反応（右から左）",

    // Dynamic equilibrium > p
    "Both flasks end up with a mixture of all three gases whose colour stops changing. Look closely at the particles, though, and nothing has stopped. HI molecules are still forming, and other HI molecules are still breaking up. The two reactions are going at the same rate, so they cancel out.": "どちらのフラスコも、最後は 3 種類の気体の混合物になり、色が変わらなくなります。ところが粒子に注目すると、何も止まっていません。HI 分子はできつづけ、別の HI 分子は分解しつづけています。2 つの反応が同じ速さで進むので、変化が打ち消し合っているのです。",

    // Dynamic equilibrium > p
    "This state is called <dfn data-def=\"The state of a reversible reaction in a closed system when the rates of the forward and backward reactions are equal, so the concentrations of reactants and products stay constant.\">dynamic equilibrium</dfn>. It can only be reached in a <dfn data-def=\"A system that no matter can enter or leave. Energy can still be exchanged with the surroundings.\">closed system</dfn>: if a product could escape, the backward reaction would have nothing to work with.": "この状態を<dfn data-def=\"閉鎖系で可逆反応の正反応と逆反応の速さが等しくなり、反応物と生成物の濃度が一定に保たれている状態。\">動的平衡 <span class=\"en-term\">(dynamic equilibrium)</span></dfn>といいます。動的平衡になるのは<dfn data-def=\"物質が出入りできない系。周囲とのエネルギーのやりとりはできる。\">閉鎖系 <span class=\"en-term\">(closed system)</span></dfn>の中だけです。生成物が逃げてしまうと、逆反応が進むための物質がなくなってしまいます。",

    // Dynamic equilibrium > data-def attribute
    "The state of a reversible reaction in a closed system when the rates of the forward and backward reactions are equal, so the concentrations of reactants and products stay constant.": "閉鎖系で可逆反応の正反応と逆反応の速さが等しくなり、反応物と生成物の濃度が一定に保たれている状態。",

    // Dynamic equilibrium > data-def attribute
    "A system that no matter can enter or leave. Energy can still be exchanged with the surroundings.": "物質が出入りできない系。周囲とのエネルギーのやりとりはできる。",

    // Dynamic equilibrium > key idea > p
    "At dynamic equilibrium in a closed system, the rate of the forward reaction equals the rate of the backward reaction. Both reactions continue, so the concentrations stay constant. They are not, in general, equal.": "閉鎖系の動的平衡では、正反応の速さと逆反応の速さが等しくなります。どちらの反応も続いているので、濃度は一定のままです。ただし、濃度が等しいとは限りません。",

    // Dynamic equilibrium > h3
    "How equilibrium is reached": "平衡に達するまで",

    // Dynamic equilibrium > p
    "At the start there are only reactants, so only the forward reaction can happen, at its fastest. As reactants are used up, the forward rate falls. As products build up, the backward rate rises from zero. Eventually the two rates meet. From then on, every product particle that forms is matched by one that turns back, and the composition no longer changes.": "はじめは反応物しかないので、起こるのは正反応だけで、その速さは最大です。反応物が減るにつれて、正反応の速さは小さくなります。生成物が増えるにつれて、逆反応の速さは 0 から大きくなります。やがて 2 つの速さが一致します。それ以後は、できた生成物の粒子 1 個に対して、もとに戻る粒子が 1 個あるので、組成は変わらなくなります。",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture at the start: twelve A particles and no B, so only the forward reaction can happen and its arrow is long.": "はじめの粒子のモデル：A 粒子が十二個、B 粒子はなく、起こるのは正反応だけで、その矢印は長い。",

    // Dynamic equilibrium > figure label
    "Start": "開始",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "forward": "正反応",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "backward": "逆反応",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "none yet": "まだなし",

    // Dynamic equilibrium > figure label
    "only reactant: forward reaction only": "反応物のみ：正反応だけ",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture part-way: eight A and four B, forward rate arrow shorter and a short backward arrow.": "途中の粒子のモデル：A が八個、B が四個で、正反応の速さの矢印は短くなり、短い逆反応の矢印がある。",

    // Dynamic equilibrium > figure label
    "Approaching equilibrium": "平衡に近づく",

    // Dynamic equilibrium > figure label
    "forward rate falls, backward rate rises": "正反応は遅く、逆反応は速くなる",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture at equilibrium: four A and eight B, with forward and backward arrows of equal length.": "平衡時の粒子のモデル：A が四個、B が八個で、正反応と逆反応の矢印の長さが等しい。",

    // Dynamic equilibrium > figure label
    "At equilibrium": "平衡時",

    // Dynamic equilibrium > figure label
    "equal rates: the numbers stop changing": "速さが等しい：数は変わらない",

    // Dynamic equilibrium > figcaption
    "The reaction A ⇌ B at the particle level (circle = A, square = B). At equilibrium particles are still turning into each other, so the picture keeps changing, but the numbers of A and B do not. The counts are illustrative.": "粒子レベルで見た A ⇌ B の反応（円 = A、四角 = B）。平衡時にも粒子は互いに変わりつづけているので、絵は変わりつづけますが、A と B の数は変わりません。粒子の数は例示のためのものです。",

    // Dynamic equilibrium > widget > data-title attribute
    "Watching equilibrium arrive": "平衡に達するようすを見る",

    // Dynamic equilibrium > widget > figcaption
    "Press Play, or drag the time slider. Then start from B instead of A: the same equilibrium mixture is reached from either side. A catalyst gets there sooner but does not change where the lines level off. A larger K gives more B at equilibrium.": "「再生」を押すか、時間のスライダーをドラッグしてください。次に、A ではなく B から始めてみましょう。どちらの側から始めても、同じ平衡混合物になります。触媒を使うと平衡に早く達しますが、グラフが水平になる位置は変わりません。K が大きいほど、平衡時の B が多くなります。",

    // Dynamic equilibrium > h3
    "Characteristics of a system at equilibrium": "平衡状態にある系の特徴",

    // Dynamic equilibrium > li
    "It is a closed system, at constant temperature.": "閉鎖系で、温度が一定である。",

    // Dynamic equilibrium > li
    "The forward and backward rates are equal, and both reactions continue.": "正反応と逆反応の速さが等しく、どちらの反応も続いている。",

    // Dynamic equilibrium > li
    "The concentrations of reactants and products are constant.": "反応物と生成物の濃度が一定である。",

    // Dynamic equilibrium > li
    "Macroscopic properties, the ones you can see or measure such as colour, pressure and density, are constant.": "巨視的な性質、つまり色・圧力・密度のように目で見たり測定したりできる性質が一定である。",

    // Dynamic equilibrium > li
    "The same equilibrium can be reached from either direction: from reactants, from products, or from any mixture.": "同じ平衡に、どちらの向きからでも到達できる。反応物からでも、生成物からでも、どんな混合物からでもよい。",

    // Dynamic equilibrium > h3
    "Physical equilibrium": "物理平衡",

    // Dynamic equilibrium > p
    "Equilibrium is not only about chemical reactions. Put some water in a sealed flask. Molecules escape from the surface (evaporation) and vapour molecules return to the liquid (condensation). At first evaporation is faster. As the vapour builds up, condensation speeds up until the two rates are equal. The vapour pressure then stays constant even though molecules are still crossing the surface: <span class=\"chem\">H2O(l) &lt;=&gt; H2O(g)</span>. The same is true for bromine in a stoppered jar, where you can see the orange-brown vapour reach a constant colour.": "平衡は化学反応だけのものではありません。密閉したフラスコに水を入れてみましょう。分子は表面から飛び出し（蒸発）、蒸気の分子は液体に戻ります（凝縮）。はじめは蒸発のほうが速いのですが、蒸気が増えるにつれて凝縮が速くなり、やがて 2 つの速さが等しくなります。すると、分子が表面を出入りしつづけていても、蒸気圧は一定になります：<span class=\"chem\">H2O(l) &lt;=&gt; H2O(g)</span>。栓をしたびんの中の臭素も同じで、橙褐色の蒸気の色が一定になるのが見えます。",

    // Dynamic equilibrium > common mistake > p
    "“At equilibrium the reaction has stopped” and “at equilibrium the concentrations are equal” are both wrong. The reactions continue at equal rates, and the concentrations are constant but usually different. A mixture can be 99 % products and still be at equilibrium.": "「平衡では反応が止まっている」も「平衡では濃度が等しい」も、どちらも間違いです。反応は等しい速さで続いており、濃度は一定ですが、たいていは等しくありません。混合物の 99 % が生成物でも、平衡であることがあります。",

    // Dynamic equilibrium > exam tip (shown in English + translation) > p
    "When asked to describe dynamic equilibrium, say “closed system”, “rates of the forward and backward reactions are equal” and “concentrations remain constant”. Do not write “concentrations are equal”.": "動的平衡を記述するときは、「閉鎖系 (closed system)」「正反応と逆反応の速さが等しい (rates of the forward and backward reactions are equal)」「濃度が一定のまま (concentrations remain constant)」と書きましょう。「濃度が等しい」とは書かないでください。",

    // Dynamic equilibrium > not needed for IB > p
    "You may read that radioactive or heavy isotopes prove that equilibrium is dynamic: a labelled atom added to one side soon turns up on the other. That is good evidence to understand, but you do not need to describe particular experiments.": "放射性同位体や重い同位体が、平衡が動的であることの証拠になるという話を読むことがあるかもしれません。印をつけた原子を片側に加えると、まもなくもう片側にも現れます。これは理解しておくとよい証拠ですが、個々の実験を記述できる必要はありません。",

    // Dynamic equilibrium > data-title attribute
    "Dynamic equilibrium: quick check": "動的平衡：確認クイズ",

    // The equilibrium law and the expression for K > data-toc attribute
    "The equilibrium constant": "平衡定数",

    // The equilibrium law and the expression for K > h2
    "The equilibrium law and the expression for <i>K</i>": "平衡の法則と <i>K</i> の式",

    // The equilibrium law and the expression for K > p
    "Start many different mixtures of hydrogen, iodine and hydrogen iodide at the same temperature and let each reach equilibrium. The concentrations at the end are all different. But one combination of them always comes out the same. That combination is set by the equation, and its value is the <dfn data-def=\"The value of the equilibrium expression, products over reactants with each concentration raised to the power of its coefficient, calculated from equilibrium concentrations. It is constant at a given temperature.\">equilibrium constant</dfn>, <i>K</i>.": "水素・ヨウ素・ヨウ化水素のいろいろな混合物を、同じ温度で用意し、それぞれ平衡に達するまで待ちます。最後の濃度はどれもばらばらです。ところが、その濃度を組み合わせたある 1 つの値は、いつも同じになります。この組み合わせは反応式で決まり、その値が<dfn data-def=\"平衡濃度から計算した平衡の式の値。生成物の濃度の積を反応物の濃度の積で割ったもので、各濃度は係数を指数にする。一定の温度では一定である。\">平衡定数 <span class=\"en-term\">(equilibrium constant)</span></dfn> <i>K</i> です。",

    // The equilibrium law and the expression for K > data-def attribute
    "The value of the equilibrium expression, products over reactants with each concentration raised to the power of its coefficient, calculated from equilibrium concentrations. It is constant at a given temperature.": "平衡濃度から計算した平衡の式の値。生成物の濃度の積を反応物の濃度の積で割ったもので、各濃度は係数を指数にする。一定の温度では一定である。",

    // The equilibrium law and the expression for K > p
    "The <dfn data-def=\"For aA + bB ⇌ cC + dD, K = [C]^c[D]^d / ([A]^a[B]^b), using equilibrium concentrations at a given temperature.\">equilibrium law</dfn> says how to build it from the balanced equation:": "釣り合いのとれた反応式から K の式を作る方法を示すのが<dfn data-def=\"aA + bB ⇌ cC + dD では、ある温度での平衡濃度を使って K = [C]^c[D]^d / ([A]^a[B]^b) となる。\">平衡の法則 <span class=\"en-term\">(equilibrium law)</span></dfn>です。",

    // The equilibrium law and the expression for K > data-def attribute
    "For aA + bB ⇌ cC + dD, K = [C]^c[D]^d / ([A]^a[B]^b), using equilibrium concentrations at a given temperature.": "aA + bB ⇌ cC + dD では、ある温度での平衡濃度を使って K = [C]^c[D]^d / ([A]^a[B]^b) となる。",

    // The equilibrium law and the expression for K > equation > dd
    "concentration of X at equilibrium <span class=\"unit\">mol dm-3</span>": "平衡時の X の濃度 <span class=\"unit\">mol dm-3</span>",

    // The equilibrium law and the expression for K > equation > dd
    "coefficients in the balanced equation, used as powers": "釣り合いのとれた反応式の係数。指数として使う",

    // The equilibrium law and the expression for K > equation > dd
    "equilibrium constant at that temperature (no unit needed)": "その温度での平衡定数（単位は不要）",

    // The equilibrium law and the expression for K > li
    "Products go on top, reactants underneath.": "生成物を分子に、反応物を分母に置く。",

    // The equilibrium law and the expression for K > li
    "Square brackets mean concentration at equilibrium.": "角括弧は平衡時の濃度を表す。",

    // The equilibrium law and the expression for K > li
    "Each coefficient becomes the power of its concentration.": "各係数が、その濃度の指数になる。",

    // The equilibrium law and the expression for K > li
    "Terms are multiplied, never added.": "項は掛け合わせる。足し合わせることはない。",

    // The equilibrium law and the expression for K > aria-label attribute
    "Anatomy of an equilibrium constant expression: for aA + bB ⇌ cC + dD, K equals [C] to the power c times [D] to the power d, divided by [A] to the power a times [B] to the power b; products on top, reactants underneath, coefficients become powers; only for homogeneous equilibria.": "平衡定数の式のしくみ：aA + bB ⇌ cC + dD のとき、K は [C] の c 乗と [D] の d 乗の積を、[A] の a 乗と [B] の b 乗の積で割ったもの。生成物が上、反応物が下で、係数が指数になる。均一系の平衡にだけ使える。",

    // The equilibrium law and the expression for K > figure label
    "aA + bB ⇌ cC + dD": "aA + bB ⇌ cC + dD",

    // The equilibrium law and the expression for K > figure label
    // What the size of K tells you > figure label
    // Le Châtelier’s principle > figure label
    "products": "生成物",

    // The equilibrium law and the expression for K > figure label
    "on top": "分子",

    // The equilibrium law and the expression for K > figure label
    // What the size of K tells you > figure label
    // Le Châtelier’s principle > figure label
    "reactants": "反応物",

    // The equilibrium law and the expression for K > figure label
    "underneath": "分母",

    // The equilibrium law and the expression for K > figure label
    "each coefficient becomes a power": "係数が指数になる",

    // The equilibrium law and the expression for K > figure label
    "Only for a homogeneous equilibrium: everything in": "均一系の平衡のみ：すべてが",

    // The equilibrium law and the expression for K > figure label
    "one phase (all gases, or all in one solution).": "1 つの相にある（全部気体、または全部 1 つの溶液）。",

    // The equilibrium law and the expression for K > figure label
    "Example: N₂ + 3H₂ ⇌ 2NH₃": "例：N₂ + 3H₂ ⇌ 2NH₃",

    // The equilibrium law and the expression for K > figure label
    "K = [NH₃]² / ([N₂][H₂]³)": "K = [NH₃]² / ([N₂][H₂]³)",

    // The equilibrium law and the expression for K > figcaption
    "Building <i>K</i> from the balanced equation. Square brackets mean concentration at equilibrium in <span class=\"unit\">mol dm-3</span>.": "釣り合いのとれた反応式から <i>K</i> を組み立てる。角括弧は、平衡時の濃度を <span class=\"unit\">mol dm-3</span> で表したものです。",

    // The equilibrium law and the expression for K > worked example > h3
    "Writing an expression for K": "K の式を書く",

    // The equilibrium law and the expression for K > worked example > p
    "Deduce the equilibrium constant expression for <span class=\"chem\">CH4(g) + H2O(g) &lt;=&gt; CO(g) + 3H2(g)</span>.": "<span class=\"chem\">CH4(g) + H2O(g) &lt;=&gt; CO(g) + 3H2(g)</span> の平衡定数の式を導きなさい (deduce)。",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Check that it is homogeneous": "均一系かどうかを確認する",

    // The equilibrium law and the expression for K > worked example > p
    "Every species is a gas, so they are all in one phase and all appear in K.": "すべての物質が気体なので、全部が 1 つの相にあり、すべてが K に入ります。",

    // The equilibrium law and the expression for K > worked example > maths line
    "all (g): homogeneous": "すべて (g)：均一系",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Products on top": "生成物を分子に置く",

    // The equilibrium law and the expression for K > worked example > p
    "CO has coefficient 1, H<sub>2</sub> has coefficient 3.": "CO の係数は 1、H<sub>2</sub> の係数は 3 です。",

    // The equilibrium law and the expression for K > worked example > maths line
    "top: [CO][H<sub>2</sub>]<sup>3</sup>": "分子：[CO][H<sub>2</sub>]<sup>3</sup>",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Reactants underneath": "反応物を分母に置く",

    // The equilibrium law and the expression for K > worked example > p
    "Both coefficients are 1, so no powers are written.": "係数はどちらも 1 なので、指数は書きません。",

    // The equilibrium law and the expression for K > worked example > maths line
    "bottom: [CH<sub>4</sub>][H<sub>2</sub>O]": "分母：[CH<sub>4</sub>][H<sub>2</sub>O]",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Put it together": "1 つにまとめる",

    // The equilibrium law and the expression for K > worked example > p
    "Check every species appears once, with its coefficient as the power.": "すべての物質が 1 回ずつ現れ、係数が指数になっているかを確認します。",

    // The equilibrium law and the expression for K > worked example > p
    "<i>K</i> = [CO][H<sub>2</sub>]<sup>3</sup> / ([CH<sub>4</sub>][H<sub>2</sub>O])": "<i>K</i> = [CO][H<sub>2</sub>]<sup>3</sup> / ([CH<sub>4</sub>][H<sub>2</sub>O])",

    // The equilibrium law and the expression for K > p
    "A <dfn data-def=\"An equilibrium in which all the reactants and products are in the same phase, for example all gases or all in one solution.\">homogeneous</dfn> equilibrium has everything in one phase: all gases, or all dissolved in one solution, or one liquid mixture. In an aqueous reaction, water that is only the solvent does not appear in the equation, so it is not in K. In a reaction such as esterification, where water is made as a product in a liquid mixture, [H<sub>2</sub>O] does appear.": "<dfn data-def=\"すべての反応物と生成物が同じ相にある平衡。たとえば全部が気体、または全部が 1 つの溶液にある場合。\">均一系 <span class=\"en-term\">(homogeneous)</span></dfn>の平衡では、すべてが 1 つの相にあります。つまり、全部が気体、全部が 1 つの溶液に溶けている、または 1 つの液体の混合物になっている場合です。水溶液中の反応では、溶媒でしかない水は反応式に現れないので、K にも入りません。エステル化のように、液体の混合物の中で水が生成物としてできる反応では、[H<sub>2</sub>O] が K に入ります。",

    // The equilibrium law and the expression for K > data-def attribute
    "An equilibrium in which all the reactants and products are in the same phase, for example all gases or all in one solution.": "すべての反応物と生成物が同じ相にある平衡。たとえば全部が気体、または全部が 1 つの溶液にある場合。",

    // The equilibrium law and the expression for K > widget > data-title attribute
    "K expression builder": "K の式ビルダー",

    // The equilibrium law and the expression for K > widget > figcaption
    "Choose a reaction to see its expression built step by step. Then reverse it or scale it and watch how K changes. The readout uses the size of K to describe the extent of the reaction (the boundaries are a rough guide).": "反応を選ぶと、その式が順を追って組み立てられます。次に、その反応を逆向きにしたり、係数を何倍かにしたりして、K がどう変わるかを見ましょう。表示では、K の大きさをもとに反応の進み具合を表しています（境目はおおよその目安です）。",

    // The equilibrium law and the expression for K > common mistake > p
    "Coefficients are powers, not multipliers: for <span class=\"chem\">2SO2 + O2 &lt;=&gt; 2SO3</span> the top is [SO<sub>3</sub>]<sup>2</sup>, not 2[SO<sub>3</sub>]. And the expression is always products over reactants for the equation exactly as it is written.": "係数は指数であって、掛け算ではありません。<span class=\"chem\">2SO2 + O2 &lt;=&gt; 2SO3</span> では、分子は 2[SO<sub>3</sub>] ではなく [SO<sub>3</sub>]<sup>2</sup> です。また、式はつねに、書かれた反応式そのままで、生成物を反応物で割ったものです。",

    // The equilibrium law and the expression for K > not needed for IB > p
    "You only need K for homogeneous reactions. Expressions for heterogeneous equilibria (with solids), K<sub>p</sub> in partial pressures, and K<sub>sp</sub> for solubility are not required. Some books write K<sub>c</sub>; the IB uses <i>K</i>. Units of K are not expected.": "K が必要なのは均一系の反応だけです。固体を含む不均一系の平衡の式、分圧で表す K<sub>p</sub>、溶解度に関する K<sub>sp</sub> は必要ありません。K<sub>c</sub> と書く本もありますが、IB では <i>K</i> を使います。K の単位は求められません。",

    // The equilibrium law and the expression for K > data-title attribute
    "Equilibrium constant expressions: quick check": "平衡定数の式：確認クイズ",

    // What the size of K tells you > data-toc attribute
    "Size of K and extent": "K の大きさと進み具合",

    // What the size of K tells you > h2
    "What the size of <i>K</i> tells you": "<i>K</i> の大きさからわかること",

    // What the size of K tells you > p
    "Products are on top of the expression, so a large K means the equilibrium mixture has a lot of product compared with reactant. The <dfn data-def=\"The relative amounts of reactants and products in an equilibrium mixture. 'Lies to the right' means mostly products.\">position of equilibrium</dfn> lies to the right. A small K means it lies to the left.": "生成物は式の分子にあるので、K が大きいと、平衡混合物には反応物にくらべて生成物がたくさんあります。このとき<dfn data-def=\"平衡混合物中の反応物と生成物の相対的な量。「右に偏っている」は、生成物が多いことを表す。\">平衡の位置 <span class=\"en-term\">(position of equilibrium)</span></dfn>は右に偏っています。K が小さければ、左に偏っています。",

    // What the size of K tells you > data-def attribute
    "The relative amounts of reactants and products in an equilibrium mixture. 'Lies to the right' means mostly products.": "平衡混合物中の反応物と生成物の相対的な量。「右に偏っている」は、生成物が多いことを表す。",

    // What the size of K tells you > aria-label attribute
    "A log scale of K from 10 to the minus 8 up to 10 to the 8 divided into five bands: K much less than 1 mostly reactants, K less than 1, K about 1 with both present, K greater than 1, and K much greater than 1 mostly products; three bars show the proportions of reactants and products.": "K の対数目盛り。10 の −8 乗から 10 の 8 乗までを 5 つの帯に分けています。K ≪ 1 は反応物がほとんど、K &lt; 1、K ≈ 1 は両方が存在、K &gt; 1、K ≫ 1 は生成物がほとんどです。3 本の棒グラフは反応物と生成物の割合を示しています。",

    // What the size of K tells you > figure label
    "Size of K (log scale)": "K の大きさ（対数目盛り）",

    // What the size of K tells you > figure label
    "mostly reactants": "反応物がほとんど",

    // What the size of K tells you > figure label
    "both present": "両方が存在",

    // What the size of K tells you > figure label
    "mostly products": "生成物がほとんど",

    // What the size of K tells you > figure label
    "extent of reaction grows": "進み具合が大きくなる",

    // What the size of K tells you > figcaption
    "Each step to the right multiplies <i>K</i> by a large factor. The bars show the equilibrium mixture for <i>K</i> = 10<sup>−6</sup>, 1 and 10<sup>6</sup>. The band boundaries are a rough guide. <i>K</i> says how far, never how fast.": "右に 1 段進むごとに、<i>K</i> は大きな倍率で増えます。棒グラフは、<i>K</i> = 10<sup>−6</sup>、1、10<sup>6</sup> のときの平衡混合物を示します。帯の境目はおおよその目安です。<i>K</i> が表すのは、どこまで進むかであり、どれだけ速く進むかではありません。",

    // What the size of K tells you > li
    "<b>K ≪ 1</b><span>Mostly reactants. The reaction hardly proceeds (for example K = 10<sup>−10</sup>).</span>": "<b>K ≪ 1</b><span>反応物がほとんど。反応はほとんど進みません（たとえば K = 10<sup>−10</sup>）。</span>",

    // What the size of K tells you > li
    "<b>K &lt; 1</b><span>Reactants are favoured, but there is some product.</span>": "<b>K &lt; 1</b><span>反応物のほうが多いが、生成物も少しある。</span>",

    // What the size of K tells you > li
    "<b>K ≈ 1</b><span>Significant amounts of both reactants and products.</span>": "<b>K ≈ 1</b><span>反応物と生成物の両方がかなりの量ある。</span>",

    // What the size of K tells you > li
    "<b>K &gt; 1</b><span>Products are favoured, with some reactants left.</span>": "<b>K &gt; 1</b><span>生成物のほうが多く、反応物も少し残る。</span>",

    // What the size of K tells you > li
    "<b>K ≫ 1</b><span>Mostly products. The reaction goes almost to completion (for example K = 10<sup>10</sup>).</span>": "<b>K ≫ 1</b><span>生成物がほとんど。反応はほぼ最後まで進みます（たとえば K = 10<sup>10</sup>）。</span>",

    // What the size of K tells you > key idea > p
    "K tells you how far a reaction goes, not how fast. A reaction with an enormous K can still be too slow to notice. The value of K depends only on temperature: change the temperature and K changes.": "K は、反応がどこまで進むかを表し、どれだけ速く進むかは表しません。K が非常に大きい反応でも、遅すぎて変化に気づかないことがあります。K の値は温度だけで決まり、温度が変われば K も変わります。",

    // What the size of K tells you > h3
    "K for the reverse reaction": "逆反応の K",

    // What the size of K tells you > p
    "If you write an equation backwards, the products become reactants and the expression turns upside down. So at the same temperature:": "反応式を逆向きに書くと、生成物が反応物になり、式の分子と分母が入れ替わります。そのため、同じ温度では次のようになります。",

    // What the size of K tells you > equation > dd
    "equilibrium constant for the equation as written": "書かれたとおりの反応式の平衡定数",

    // What the size of K tells you > equation > dd
    "equilibrium constant for the reverse equation, same temperature": "逆向きの反応式の平衡定数（同じ温度）",

    // What the size of K tells you > worked example > h3
    "K for a reversed equation": "逆向きの反応式の K",

    // What the size of K tells you > worked example > p
    "At 700 K, <i>K</i> = 54 for <span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2HI(g) &lt;=&gt; H2(g) + I2(g)</span> at 700 K.": "700 K で、<span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span> の <i>K</i> = 54 です。700 K での <span class=\"chem\">2HI(g) &lt;=&gt; H2(g) + I2(g)</span> の <i>K</i> を計算しなさい (calculate)。",

    // What the size of K tells you > worked example > data-title attribute
    "Write both expressions": "2 つの式を書く",

    // What the size of K tells you > worked example > p
    "Comparing them shows the relationship.": "2 つをくらべると、関係がわかります。",

    // What the size of K tells you > worked example > data-title attribute
    "Spot the inversion": "逆数になっていることに気づく",

    // What the size of K tells you > worked example > p
    "One is the other turned upside down, so K′ = 1/K.": "一方は他方の分子と分母を入れ替えたものなので、K′ = 1/K です。",

    // What the size of K tells you > worked example > data-title attribute
    "Round to the data": "データの桁数にそろえる",

    // What the size of K tells you > worked example > p
    "K was given to 2 significant figures.": "K は有効数字 2 桁で与えられています。",

    // What the size of K tells you > worked example > p
    "<i>K</i>′ = 0.019. Decomposition of HI hardly happens at 700 K, while its formation is favoured.": "<i>K</i>′ = 0.019。700 K では HI の分解はほとんど起こらず、生成のほうが有利です。",

    // What the size of K tells you > try it > p
    "At a certain temperature, <i>K</i> = 800 for <span class=\"chem\">2NO(g) + O2(g) &lt;=&gt; 2NO2(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2NO2(g) &lt;=&gt; 2NO(g) + O2(g)</span> at the same temperature.": "ある温度で、<span class=\"chem\">2NO(g) + O2(g) &lt;=&gt; 2NO2(g)</span> の <i>K</i> = 800 です。同じ温度での <span class=\"chem\">2NO2(g) &lt;=&gt; 2NO(g) + O2(g)</span> の <i>K</i> を計算しなさい (calculate)。",

    // What the size of K tells you > try it > li
    "Is the second equation the first one reversed, with the same coefficients?": "2 つ目の反応式は、1 つ目の反応式を逆にしたもので、係数は同じですか。",

    // What the size of K tells you > try it > li
    "Yes, so <i>K</i>′ = 1 / 800.": "はい。したがって <i>K</i>′ = 1 / 800 です。",

    // What the size of K tells you > try it > p
    "A large K one way means a small K the other way.": "一方向で K が大きければ、逆方向では K が小さくなります。",

    // What the size of K tells you > p
    "If you multiply all the coefficients by 2, every power doubles and K is squared. If you halve them, K becomes √K. The guide names only the reverse relationship, but scaling follows from the same rule: the coefficients are the powers.": "すべての係数を 2 倍にすると、すべての指数が 2 倍になるので、K は 2 乗になります。係数を半分にすると、K は √K になります。指導の手引きに書かれているのは逆反応の関係だけですが、係数が指数になるという同じ規則から、係数を何倍かにした場合も導けます。",

    // What the size of K tells you > try it > p
    "At a certain temperature, <i>K</i> = 20 for <span class=\"chem\">SO2(g) + ½O2(g) &lt;=&gt; SO3(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span>.": "ある温度で、<span class=\"chem\">SO2(g) + ½O2(g) &lt;=&gt; SO3(g)</span> の <i>K</i> = 20 です。<span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span> の <i>K</i> を計算しなさい (calculate)。",

    // What the size of K tells you > try it > li
    "The second equation is the first with every coefficient doubled. What happens to each power?": "2 つ目の反応式は、1 つ目の係数をすべて 2 倍にしたものです。それぞれの指数はどうなりますか。",

    // What the size of K tells you > try it > li
    "Each power doubles, so the whole expression is squared: 20<sup>2</sup>.": "どの指数も 2 倍になるので、式全体が 2 乗になります：20<sup>2</sup>。",

    // What the size of K tells you > common mistake > p
    "The K for a reversed reaction is 1/K, not −K. K is a ratio of concentrations and is always positive.": "逆反応の K は 1/K であり、−K ではありません。K は濃度の比で、つねに正の値です。",

    // What the size of K tells you > not needed for IB > p
    "You need to know that K depends on temperature and which way it changes (next section). Calculating K at a new temperature (the van ’t Hoff equation) is not required.": "K が温度に依存すること、そしてどちら向きに変わるかを知っておく必要があります（次の節）。新しい温度での K を計算すること（ファント・ホッフの式）は求められません。",

    // What the size of K tells you > Additional HL > p
    "At HL you will connect the size of K to the Gibbs energy change: a negative Δ<i>G</i>° means K &gt; 1. See <a href=\"#gibbs\">K and ΔG°</a> below.": "HL では、K の大きさをギブズエネルギー変化と結びつけます。Δ<i>G</i>° が負なら K &gt; 1 です。下の <a href=\"#gibbs\">K と ΔG°</a> を見てください。",

    // What the size of K tells you > data-title attribute
    "Size of K and the reverse reaction: quick check": "K の大きさと逆反応：確認クイズ",

    // Le Châtelier’s principle > data-toc attribute
    // Le Châtelier’s principle > h2
    "Le Châtelier’s principle": "ルシャトリエの原理",

    // Le Châtelier’s principle > p
    "An equilibrium mixture is balanced. Disturb it, by adding a substance, squeezing it or heating it, and it stops being at equilibrium. It then reacts until it reaches a new equilibrium. <dfn data-def=\"If a system at equilibrium is subjected to a change, the position of equilibrium shifts so as to partially counteract (oppose) the change.\">Le Châtelier’s principle</dfn> predicts which way it goes:": "平衡混合物は釣り合っています。物質を加える、圧縮する、加熱するなどして乱すと、平衡ではなくなります。すると反応が進み、新しい平衡に達します。どちらに進むかを予測するのが<dfn data-def=\"平衡にある系に変化を加えると、平衡の位置は、その変化を部分的に打ち消す（弱める）向きに移動する。\">ルシャトリエの原理 <span class=\"en-term\">(Le Châtelier’s principle)</span></dfn>です。",

    // Le Châtelier’s principle > data-def attribute
    "If a system at equilibrium is subjected to a change, the position of equilibrium shifts so as to partially counteract (oppose) the change.": "平衡にある系に変化を加えると、平衡の位置は、その変化を部分的に打ち消す（弱める）向きに移動する。",

    // Le Châtelier’s principle > key idea > p
    "If a system at equilibrium is subjected to a change, the position of equilibrium shifts in the direction that partially counteracts the change.": "平衡にある系に変化を加えると、平衡の位置は、その変化を部分的に打ち消す向きに移動する。",

    // Le Châtelier’s principle > p
    "“Partially” matters. The system never fully cancels the change. If you add a reactant, some of it is used up, but there is still more of it than before you added it.": "「部分的に」が大事です。系が変化を完全に打ち消すことはありません。反応物を加えると、その一部は使われますが、加える前より多く残っています。",

    // Le Châtelier’s principle > h3
    "Changing a concentration": "濃度を変える",

    // Le Châtelier’s principle > p
    "Add a reactant, or remove a product, and the position shifts to the right: the system uses up some of the added reactant, or makes more of the removed product. Remove a reactant, or add a product, and it shifts to the left. K does not change. The new mixture has different concentrations that fit the same K.": "反応物を加える、または生成物を取り除くと、平衡の位置は右に移動します。系が、加えられた反応物の一部を使うか、取り除かれた生成物をつくるからです。反応物を取り除く、または生成物を加えると、左に移動します。K は変わりません。新しい混合物は、同じ K を満たす別の濃度になります。",

    // Le Châtelier’s principle > p
    "Example: cobalt(II) chloride solution contains a pink and a blue complex in equilibrium.": "例：塩化コバルト(II)の溶液には、桃色の錯イオンと青色の錯イオンが平衡状態で含まれています。",

    // Le Châtelier’s principle > equation > dt
    "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>": "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>",

    // Le Châtelier’s principle > equation > dd
    "pink": "桃色",

    // Le Châtelier’s principle > equation > dt
    "[CoCl<sub>4</sub>]<sup>2−</sup>": "[CoCl<sub>4</sub>]<sup>2−</sup>",

    // Le Châtelier’s principle > equation > dd
    "blue": "青色",

    // Le Châtelier’s principle > p
    "Adding concentrated hydrochloric acid (more Cl<sup>−</sup>) turns the solution bluer. Adding silver nitrate removes Cl<sup>−</sup> as a white precipitate of silver chloride and turns it pinker.": "濃塩酸（Cl<sup>−</sup> が増える）を加えると、溶液は青みが強くなります。硝酸銀を加えると、Cl<sup>−</sup> が塩化銀の白色沈殿として取り除かれ、桃色が強くなります。",

    // Le Châtelier’s principle > h3
    "Changing the pressure": "圧力を変える",

    // Le Châtelier’s principle > p
    "For a reaction of gases, pressure depends on the number of gas molecules. Increasing the pressure (usually by squeezing the mixture into a smaller volume) shifts the position towards the side with fewer gas molecules, because that lowers the pressure again. Decreasing the pressure shifts it towards more gas molecules.": "気体の反応では、圧力は気体分子の数に左右されます。圧力を上げる（ふつうは混合気体をより小さな体積に押し縮める）と、再び圧力が下がるように、気体分子の数が少ない側に平衡の位置が移動します。圧力を下げると、気体分子の数が多い側に移動します。",

    // Le Châtelier’s principle > li
    "<span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span>: 4 mol of gas → 2 mol. Higher pressure shifts it right, giving more ammonia.": "<span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span>：気体 4 mol → 2 mol。圧力を高くすると右に移動し、アンモニアが増えます。",

    // Le Châtelier’s principle > li
    "<span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span>: 2 mol → 2 mol. Pressure has no effect on the position.": "<span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span>：2 mol → 2 mol。圧力は平衡の位置に影響しません。",

    // Le Châtelier’s principle > p
    "K does not change. Squeezing the mixture raises every concentration at once; the shift then brings the ratio back to the same K.": "K は変わりません。混合気体を圧縮すると、すべての濃度が同時に大きくなります。その後の移動で、比が同じ K に戻ります。",

    // Le Châtelier’s principle > h3
    "Changing the temperature": "温度を変える",

    // Le Châtelier’s principle > p
    "Temperature is different: it is the only change that alters K. Raising the temperature favours the <b>endothermic</b> direction, which absorbs some of the added heat. Lowering it favours the <b>exothermic</b> direction.": "温度は特別で、K を変える唯一の変化です。温度を上げると、加えられた熱の一部を吸収する<b>吸熱</b>の向きが有利になります。温度を下げると、<b>発熱</b>の向きが有利になります。",

    // Le Châtelier’s principle > table > caption
    "The effect of temperature on K": "温度が K に与える影響",

    // Le Châtelier’s principle > table > th
    "Forward reaction": "正反応",

    // Le Châtelier’s principle > table > th
    // Le Châtelier’s principle > figure label
    "Raise the temperature": "温度を上げる",

    // Le Châtelier’s principle > table > th
    "Lower the temperature": "温度を下げる",

    // Le Châtelier’s principle > table > th
    "Exothermic (Δ<i>H</i> &lt; 0)": "発熱反応（Δ<i>H</i> &lt; 0）",

    // Le Châtelier’s principle > table > td
    "shifts left; K decreases": "左に移動する。K は小さくなる",

    // Le Châtelier’s principle > table > td
    "shifts right; K increases": "右に移動する。K は大きくなる",

    // Le Châtelier’s principle > table > th
    "Endothermic (Δ<i>H</i> &gt; 0)": "吸熱反応（Δ<i>H</i> &gt; 0）",

    // Le Châtelier’s principle > p
    "Example: <span class=\"chem\">2NO2(g) &lt;=&gt; N2O4(g)</span>, Δ<i>H</i> = −57 kJ mol<sup>−1</sup>. NO<sub>2</sub> is brown and N<sub>2</sub>O<sub>4</sub> is colourless. A sealed tube of the mixture turns darker brown in hot water (shift left) and paler in ice (shift right).": "例：<span class=\"chem\">2NO2(g) &lt;=&gt; N2O4(g)</span>、Δ<i>H</i> = −57 kJ mol<sup>−1</sup>。NO<sub>2</sub> は褐色で、N<sub>2</sub>O<sub>4</sub> は無色です。この混合気体を封じた管は、お湯の中では濃い褐色になり（左に移動）、氷の中では薄くなります（右に移動）。",

    // Le Châtelier’s principle > h3
    "Adding a catalyst": "触媒を加える",

    // Le Châtelier’s principle > p
    "A catalyst provides an alternative pathway with a lower activation energy for the forward <em>and</em> the backward reaction, so both rates increase by the same factor. Equilibrium is reached sooner, but the position and K do not change.": "触媒は、正反応<em>にも</em>逆反応にも、活性化エネルギーのより低い別の経路を与えます。そのため、両方の速さが同じ倍率で大きくなります。平衡には早く達しますが、平衡の位置も K も変わりません。",

    // Le Châtelier’s principle > table > caption
    "Summary: effect on position and on K": "まとめ：平衡の位置と K への影響",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Change": "変化",

    // Le Châtelier’s principle > table > th
    "Position of equilibrium": "平衡の位置",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Value of K": "K の値",

    // Le Châtelier’s principle > table > th
    "Add a reactant / remove a product": "反応物を加える / 生成物を取り除く",

    // Le Châtelier’s principle > table > td
    // Le Châtelier’s principle > figure label
    "shifts right": "右に移動する",

    // Le Châtelier’s principle > table > td
    "no change": "変化しない",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Increase pressure": "圧力を上げる",

    // Le Châtelier’s principle > table > td
    "shifts towards fewer gas molecules (no shift if equal)": "気体分子の数が少ない側に移動する（等しければ移動しない）",

    // Le Châtelier’s principle > table > th
    "Raise temperature": "温度を上げる",

    // Le Châtelier’s principle > table > td
    "shifts in the endothermic direction": "吸熱の向きに移動する",

    // Le Châtelier’s principle > table > td
    "changes (up if forward is endothermic)": "変化する（正反応が吸熱なら大きくなる）",

    // Le Châtelier’s principle > table > th
    // Le Châtelier’s principle > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Add a catalyst": "触媒を加える",

    // Le Châtelier’s principle > table > td
    "no change (equilibrium reached sooner)": "変化しない（平衡に早く達する）",

    // Le Châtelier’s principle > widget > data-title attribute
    "Le Châtelier explorer": "ルシャトリエの原理を調べよう",

    // Le Châtelier’s principle > widget > figcaption
    "Pick a system and make changes one at a time. Each change is numbered on the graph. Watch for a sudden jump (a concentration or pressure change) or a smooth drift (a temperature change), and check the readout to see whether K changed. The numbers come from a simple model and show the direction and rough size of each change, not data to learn.": "系を 1 つ選び、変化を 1 つずつ加えていきます。変化にはグラフ上で番号が付きます。濃度や圧力を変えたときの急な跳ね上がりや、温度を変えたときのなめらかなずれに注目し、表示を見て K が変わったかどうかを確認しましょう。数値は簡単なモデルによるもので、変化の向きとおおよその大きさを示すだけです。覚えるためのデータではありません。",

    // Le Châtelier’s principle > aria-label attribute
    "Adding a reactant: bars for reactant and product at equilibrium, just after the reactant is added when the reactant bar is taller, and at the new equilibrium where the reactant is partly used and the product is higher. K is unchanged.": "反応物を加える：平衡時、反応物を加えた直後（反応物の棒が高い）、新しい平衡（反応物が一部使われ、生成物が増えている）の、反応物と生成物の棒グラフ。K は変わりません。",

    // Le Châtelier’s principle > figure label
    "Add a reactant": "反応物を加える",

    // Le Châtelier’s principle > figure label
    // Equilibrium calculations > Additional HL > figure label
    "equilibrium": "平衡",

    // Le Châtelier’s principle > figure label
    "A added": "A を添加",

    // Le Châtelier’s principle > figure label
    "new equilibrium": "新しい平衡",

    // Le Châtelier’s principle > figure label
    "shifts right: uses some of the A": "右に移動：A の一部を使う",

    // Le Châtelier’s principle > figure label
    "K unchanged": "K は不変",

    // Le Châtelier’s principle > aria-label attribute
    "Raising the pressure on N₂ + 3H₂ ⇌ 2NH₃: four moles of gas on the left against two on the right, so the position shifts right; with equal numbers of moles there is no shift; K is unchanged.": "N₂ + 3H₂ ⇌ 2NH₃ の圧力を上げる：左辺は気体 4 mol、右辺は 2 mol なので、平衡の位置は右に移動します。物質量が等しければ移動しません。K は変わりません。",

    // Le Châtelier’s principle > figure label
    "Raise the pressure": "圧力を上げる",

    // Le Châtelier’s principle > figure label
    "N₂ + 3H₂ ⇌ 2NH₃": "N₂ + 3H₂ ⇌ 2NH₃",

    // Le Châtelier’s principle > figure label
    "4 mol gas": "気体 4 mol",

    // Le Châtelier’s principle > figure label
    "2 mol gas": "気体 2 mol",

    // Le Châtelier’s principle > figure label
    "higher pressure favours fewer gas molecules": "高圧は気体分子が少ない側に有利",

    // Le Châtelier’s principle > figure label
    "equal moles on both sides: no shift": "両辺の物質量が等しい：移動なし",

    // Le Châtelier’s principle > aria-label attribute
    "Raising the temperature of an exothermic reaction: the system absorbs the heat by shifting left, the endothermic direction, and K decreases; cooling shifts right and K increases.": "発熱反応の温度を上げる：系は左（吸熱の向き）に移動して熱を吸収し、K は小さくなります。冷却すると右に移動し、K は大きくなります。",

    // Le Châtelier’s principle > figure label
    "A + B ⇌ C + heat": "A + B ⇌ C + 熱",

    // Le Châtelier’s principle > figure label
    "(forward exothermic)": "（正反応は発熱）",

    // Le Châtelier’s principle > figure label
    "heat added: the system absorbs heat": "加熱：系が熱を吸収する",

    // Le Châtelier’s principle > figure label
    "shifts left, the endothermic way": "左に移動（吸熱の向き）",

    // Le Châtelier’s principle > figure label
    "K decreases": "K は小さくなる",

    // Le Châtelier’s principle > figure label
    "cooling: shifts right, K increases": "冷却：右に移動し、K は大きくなる",

    // Le Châtelier’s principle > figure label
    "only temperature changes K": "K を変えるのは温度だけ",

    // Le Châtelier’s principle > aria-label attribute
    "Adding a catalyst: an energy profile with a lower barrier for both directions, so both rates increase equally; the position of equilibrium and K do not change, but equilibrium is reached sooner.": "触媒を加える：両方向の障壁が低いエネルギー図。両方の速さが同じだけ大きくなるので、平衡の位置も K も変わりませんが、平衡には早く達します。",

    // Le Châtelier’s principle > figure label
    "lower barrier, both ways": "障壁が低くなる（両方向）",

    // Le Châtelier’s principle > figure label
    "forward and backward rates rise": "正反応と逆反応の速さが上がる",

    // Le Châtelier’s principle > figure label
    "by the same factor": "同じ倍率で",

    // Le Châtelier’s principle > figure label
    "no shift, K unchanged": "移動なし、K は不変",

    // Le Châtelier’s principle > figure label
    "equilibrium is reached sooner": "平衡に早く達する",

    // Le Châtelier’s principle > figcaption
    "Four changes and the response to each. Only the temperature change alters <i>K</i>. The bar heights and particle numbers are illustrative.": "4 つの変化と、それぞれに対する応答。<i>K</i> を変えるのは温度の変化だけです。棒の高さと粒子の数は例示のためのものです。",

    // Le Châtelier’s principle > h3
    "Reading concentration–time graphs": "濃度と時間のグラフの読み方",

    // Le Châtelier’s principle > li
    "One line jumps suddenly, then the others adjust: that substance was added or removed.": "1 本の線が急に跳ね上がり、ほかの線が調整される：その物質が加えられた、または取り除かれた。",

    // Le Châtelier’s principle > li
    "All gas concentrations jump by the same factor at once: the volume (pressure) was changed.": "すべての気体の濃度が、同時に同じ倍率で跳ね上がる：体積（圧力）が変えられた。",

    // Le Châtelier’s principle > li
    "No jump, but the lines drift smoothly to new levels: the temperature was changed, and K has a new value.": "跳ね上がりはなく、線がなめらかに新しい水準へずれる：温度が変えられ、K が新しい値になった。",

    // Le Châtelier’s principle > li
    "Nothing changes at all: a catalyst was added to a system already at equilibrium.": "何も変わらない：すでに平衡にある系に触媒が加えられた。",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which the reactant line jumps up at one moment then falls while the product line rises.": "濃度と時間のグラフ。ある時点で反応物の線が跳ね上がってから下がり、生成物の線が上がる。",

    // Le Châtelier’s principle > figure label
    "Reactant added": "反応物を添加",

    // Le Châtelier’s principle > figure label
    // Equilibrium calculations > Additional HL > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Time": "時間",

    // Le Châtelier’s principle > figure label
    "Concentration": "濃度",

    // Le Châtelier’s principle > figure label
    "add R": "R 添加",

    // Le Châtelier’s principle > figure label
    "one line jumps, then the others adjust": "1 本が跳ね上がり、ほかが調整される",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which both lines jump up together at one moment, then the reactant falls and the product rises.": "濃度と時間のグラフ。ある時点で両方の線が一緒に跳ね上がり、その後、反応物は下がり、生成物は上がる。",

    // Le Châtelier’s principle > figure label
    "Volume halved": "体積を半分に",

    // Le Châtelier’s principle > figure label
    "squeeze": "圧縮",

    // Le Châtelier’s principle > figure label
    "all gases jump by the same factor": "すべての気体が同じ倍率で跳ね上がる",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph with no jump at the change: both lines drift smoothly to new levels.": "濃度と時間のグラフ。変化の時点で跳ね上がりはなく、両方の線がなめらかに新しい水準へずれる。",

    // Le Châtelier’s principle > figure label
    "Temperature changed": "温度を変える",

    // Le Châtelier’s principle > figure label
    "heat": "加熱",

    // Le Châtelier’s principle > figure label
    "no jump: smooth drift to new levels": "跳ね上がりなし：なめらかにずれる",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which both lines stay flat when a catalyst is added.": "濃度と時間のグラフ。触媒を加えても両方の線は水平のまま。",

    // Le Châtelier’s principle > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Catalyst added": "触媒を添加",

    // Le Châtelier’s principle > figure label
    "catalyst": "触媒",

    // Le Châtelier’s principle > figure label
    "nothing changes at equilibrium": "平衡では何も変わらない",

    // Le Châtelier’s principle > figcaption
    "How to read a concentration–time graph for a system at equilibrium (R = reactant, P = product). Look at the moment of change: a jump of one line, a jump of all lines, a smooth drift, or nothing at all.": "平衡にある系の濃度と時間のグラフの読み方（R = 反応物、P = 生成物）。変化の瞬間に注目します。1 本の線が跳ね上がる、すべての線が跳ね上がる、なめらかにずれる、何も起こらない、のどれかです。",

    // Le Châtelier’s principle > h3
    "Rate against yield in industry": "工業における反応の速さと収率",

    // Le Châtelier’s principle > p
    "In the Haber process, <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> is exothermic. A low temperature would give a higher equilibrium yield, but the rate would be far too slow. Plants therefore use a compromise temperature, a high pressure (fewer gas molecules on the right; limited by the cost of equipment and energy), an iron catalyst to raise the rate, and they remove ammonia as it forms so that the position keeps shifting right. You will be given the conditions in a question; you do not need to memorize them.": "ハーバー・ボッシュ法（ハーバー法）の <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> は発熱反応です。低温にすれば平衡での収率は高くなりますが、反応の速さがあまりにも遅くなります。そのため工場では、折衷した温度、高い圧力（右辺の気体分子が少ない。設備とエネルギーの費用で上限がある）、速さを上げる鉄の触媒を使い、さらにアンモニアができるそばから取り除いて、平衡の位置が右に移動しつづけるようにします。条件は問題で与えられるので、覚える必要はありません。",

    // Le Châtelier’s principle > aria-label attribute
    "Schematic graph against temperature: the equilibrium yield of an exothermic reaction falls as temperature rises while the rate rises; a shaded band between marks a compromise temperature.": "温度に対する模式的なグラフ：発熱反応の平衡収率は温度が上がると下がり、反応の速さは上がる。2 本の間の色付きの帯が、折衷した温度を示す。",

    // Le Châtelier’s principle > figure label
    "Temperature →": "温度 →",

    // Le Châtelier’s principle > figure label
    "Relative value": "相対値",

    // Le Châtelier’s principle > figure label
    "equilibrium yield": "平衡収率",

    // Le Châtelier’s principle > figure label
    "rate": "速さ",

    // Le Châtelier’s principle > figure label
    "compromise": "折衷",

    // Le Châtelier’s principle > figure label
    "low T: high yield,": "低温：収率は高いが、",

    // Le Châtelier’s principle > figure label
    "rate too slow": "速さが遅すぎる",

    // Le Châtelier’s principle > figure label
    "high T: fast,": "高温：速いが、",

    // Le Châtelier’s principle > figure label
    "low yield": "収率が低い",

    // Le Châtelier’s principle > figcaption
    "Exothermic reaction such as the Haber process: a low temperature favours yield, a high temperature favours rate. Plants use a compromise temperature and add a catalyst, which raises the rate curve without changing the yield curve. Schematic.": "ハーバー・ボッシュ法のような発熱反応では、低温は収率に有利で、高温は速さに有利です。工場では折衷した温度を使い、触媒を加えます。触媒は速さの曲線を上げますが、収率の曲線は変えません。模式図です。",

    // Le Châtelier’s principle > common mistake > p
    "Saying “a catalyst increases the yield” or “increasing pressure increases K” loses marks. A catalyst changes only how fast equilibrium is reached. Only temperature changes K. And for temperature, check both parts: the direction of the shift and the direction of K’s change go together.": "「触媒は収率を上げる」や「圧力を上げると K が大きくなる」と書くと減点されます。触媒が変えるのは、平衡に達する速さだけです。K を変えるのは温度だけです。温度については、2 つの部分を確認します。移動する向きと、K が変わる向きはセットです。",

    // Le Châtelier’s principle > exam tip (shown in English + translation) > p
    "Le Châtelier answers usually score one mark for the direction of shift and one for the reason. Give a specific reason: “fewer moles of gas on the right (2 compared with 4)” or “the forward reaction is exothermic”. “It shifts to oppose the change” on its own does not earn the reason mark.": "ルシャトリエの原理の解答では、ふつう、移動の向きに 1 点、理由に 1 点が与えられます。具体的な理由を書きましょう。たとえば「右辺の気体の物質量が少ない（4 に対して 2）」や「正反応は発熱反応である」です。「変化を打ち消す向きに移動する」だけでは、理由の点はもらえません。",

    // Le Châtelier’s principle > not needed for IB > p
    "Adding an unreactive gas to a container at constant volume, and explanations using partial pressures, are not in the guide. Stick to changes of concentration, pressure (by changing volume), temperature and catalysts.": "体積一定の容器に反応しない気体を加える場合や、分圧を使った説明は、指導の手引きの範囲外です。濃度の変化、圧力の変化（体積を変えて行う）、温度の変化、触媒の 4 つに絞って学びましょう。",

    // Le Châtelier’s principle > data-title attribute
    "Le Châtelier’s principle: quick check": "ルシャトリエの原理：確認クイズ",

    // The reaction quotient, Q > Additional HL > data-toc attribute
    "Reaction quotient Q": "反応商 Q",

    // The reaction quotient, Q > Additional HL > h2
    "The reaction quotient, <i>Q</i>": "反応商 <i>Q</i>",

    // The reaction quotient, Q > Additional HL > p
    "K uses equilibrium concentrations. But you can put <em>any</em> set of concentrations into the same expression. The result is the <dfn data-def=\"The value of the equilibrium expression calculated with the concentrations at a given moment, which need not be equilibrium concentrations.\">reaction quotient</dfn>, <i>Q</i>. Comparing Q with K tells you whether a mixture is at equilibrium and, if not, which way it will react.": "K には平衡時の濃度を使います。しかし、同じ式に<em>どんな</em>濃度の組を入れてもかまいません。その結果が<dfn data-def=\"ある時点の濃度を使って計算した平衡の式の値。平衡時の濃度である必要はない。\">反応商 <span class=\"en-term\">(reaction quotient)</span></dfn> <i>Q</i> です。Q を K と比べると、混合物が平衡にあるかどうか、平衡にないときはどちらに反応が進むかがわかります。",

    // The reaction quotient, Q > Additional HL > data-def attribute
    "The value of the equilibrium expression calculated with the concentrations at a given moment, which need not be equilibrium concentrations.": "ある時点の濃度を使って計算した平衡の式の値。平衡時の濃度である必要はない。",

    // The reaction quotient, Q > equation > Additional HL > maths line
    "<i>Q</i> = <span class=\"frac\"><span>[C]<sup><i>c</i></sup>[D]<sup><i>d</i></sup></span><span>[A]<sup><i>a</i></sup>[B]<sup><i>b</i></sup></span></span> &nbsp; (any moment)": "<i>Q</i> = <span class=\"frac\"><span>[C]<sup><i>c</i></sup>[D]<sup><i>d</i></sup></span><span>[A]<sup><i>a</i></sup>[B]<sup><i>b</i></sup></span></span> &nbsp;（任意の時点）",

    // The reaction quotient, Q > equation > Additional HL > dd
    "concentration of X at the moment considered <span class=\"unit\">mol dm-3</span>": "考えている時点での X の濃度 <span class=\"unit\">mol dm-3</span>",

    // The reaction quotient, Q > equation > Additional HL > dd
    "reaction quotient (same form as K)": "反応商（K と同じ形）",

    // The reaction quotient, Q > Additional HL > aria-label attribute
    "Number line: K marked at the centre; to its left Q is less than K, too little product, so net forward reaction towards K; to its right Q is greater than K, too much product, so net backward reaction towards K; equal means equilibrium.": "数直線。中央に K がある。左側では Q が K より小さく、生成物が少なすぎるので、K に向かって正味の正反応が進む。右側では Q が K より大きく、生成物が多すぎるので、K に向かって正味の逆反応が進む。等しければ平衡。",

    // The reaction quotient, Q > Additional HL > figure label
    "Q compared with K": "Q と K の比較",

    // The reaction quotient, Q > Additional HL > figure label
    "Q increases →": "Q が大きくなる →",

    // The reaction quotient, Q > Additional HL > figure label
    // The reaction quotient, Q > table > Additional HL > td
    "at equilibrium": "平衡",

    // The reaction quotient, Q > Additional HL > figure label
    "too little product": "生成物が少なすぎる",

    // The reaction quotient, Q > Additional HL > figure label
    "net forward reaction": "正味の正反応",

    // The reaction quotient, Q > Additional HL > figure label
    "too much product": "生成物が多すぎる",

    // The reaction quotient, Q > Additional HL > figure label
    "net backward reaction": "正味の逆反応",

    // The reaction quotient, Q > Additional HL > figure label
    "The mixture always moves so that Q approaches K.": "混合物は、Q が K に近づくように動きます。",

    // The reaction quotient, Q > Additional HL > figcaption
    "Q is the equilibrium expression evaluated with the concentrations you have now. Whichever side of <i>K</i> it lies on, the net reaction moves it back to <i>K</i>. Worked example: <i>Q</i> = 8.0 × 10<sup>−3</sup> is right of <i>K</i> = 4.6 × 10<sup>−3</sup>, so the backward reaction runs.": "Q は、いまの濃度で計算した平衡の式の値です。<i>K</i> のどちら側にあっても、正味の反応が Q を <i>K</i> に戻します。例題：<i>Q</i> = 8.0 × 10<sup>−3</sup> は <i>K</i> = 4.6 × 10<sup>−3</sup> の右側にあるので、逆反応が進みます。",

    // The reaction quotient, Q > table > Additional HL > caption
    "Comparing Q with K": "Q と K の比較",

    // The reaction quotient, Q > table > Additional HL > th
    // widget string (assets/js/widgets-r2-3.js)
    "Comparison": "比較",

    // The reaction quotient, Q > table > Additional HL > th
    "Meaning": "意味",

    // The reaction quotient, Q > table > Additional HL > th
    "What happens": "起こること",

    // The reaction quotient, Q > table > Additional HL > td
    "too little product for equilibrium": "平衡には生成物が少なすぎる",

    // The reaction quotient, Q > table > Additional HL > td
    "net forward reaction until Q = K": "Q = K になるまで、正味の正反応が進む",

    // The reaction quotient, Q > table > Additional HL > td
    "no net change": "正味の変化なし",

    // The reaction quotient, Q > table > Additional HL > td
    "too much product for equilibrium": "平衡には生成物が多すぎる",

    // The reaction quotient, Q > table > Additional HL > td
    "net backward reaction until Q = K": "Q = K になるまで、正味の逆反応が進む",

    // The reaction quotient, Q > Additional HL > p
    "This is the reasoning behind Le Châtelier’s principle. Adding a reactant makes the bottom of Q bigger, so Q drops below K, and the forward reaction runs until Q is back up to K. Heating an exothermic reaction does not change Q at that moment, but it lowers K, so now Q &gt; K and the backward reaction runs.": "これが、ルシャトリエの原理の背後にある考え方です。反応物を加えると、Q の分母が大きくなるので、Q は K より小さくなり、Q が K に戻るまで正反応が進みます。発熱反応を加熱しても、その瞬間には Q は変わりませんが、K が小さくなるので、Q &gt; K となり、逆反応が進みます。",

    // The reaction quotient, Q > worked example > Additional HL > h3
    "Which way will it go?": "どちらに進むか",

    // The reaction quotient, Q > worked example > Additional HL > p
    "For <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span>, <i>K</i> = 4.6 × 10<sup>−3</sup> at 298 K. A mixture at 298 K has [N<sub>2</sub>O<sub>4</sub>] = 0.050 mol dm<sup>−3</sup> and [NO<sub>2</sub>] = 0.020 mol dm<sup>−3</sup>. Determine the direction of net reaction.": "<span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span> の <i>K</i> は、298 K で 4.6 × 10<sup>−3</sup> です。298 K の混合物で [N<sub>2</sub>O<sub>4</sub>] = 0.050 mol dm<sup>−3</sup>、[NO<sub>2</sub>] = 0.020 mol dm<sup>−3</sup> です。正味の反応の向きを求めなさい (determine)。",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Write the expression": "式を書く",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q has the same form as K.": "Q は K と同じ形をしています。",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Substitute the concentrations you have": "いまの濃度を代入する",

    // The reaction quotient, Q > worked example > Additional HL > p
    "These are not equilibrium values, which is why the result is Q, not K.": "これは平衡時の値ではないので、結果は K ではなく Q になります。",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Compare with K": "K と比べる",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q is bigger than K, so there is too much product.": "Q が K より大きいので、生成物が多すぎます。",

    // The reaction quotient, Q > worked example > Additional HL > maths line
    "8.0 × 10<sup>−3</sup> &gt; 4.6 × 10<sup>−3</sup>: <b>net backward reaction</b>": "8.0 × 10<sup>−3</sup> &gt; 4.6 × 10<sup>−3</sup>：<b>正味の逆反応</b>",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q &gt; K, so NO<sub>2</sub> combines to form N<sub>2</sub>O<sub>4</sub> until Q falls to 4.6 × 10<sup>−3</sup>.": "Q &gt; K なので、Q が 4.6 × 10<sup>−3</sup> に下がるまで、NO<sub>2</sub> が結合して N<sub>2</sub>O<sub>4</sub> ができます。",

    // The reaction quotient, Q > widget > Additional HL > data-title attribute
    "Q against K": "Q と K の比較",

    // The reaction quotient, Q > widget > Additional HL > figcaption
    "Move the concentration sliders. Q moves along the powers-of-ten scale and the arrow shows which way it must travel to reach K. Try to find a mixture that is exactly at equilibrium.": "濃度のスライダーを動かしてください。Q は 10 のべき乗の目盛り上を動き、矢印は K に達するためにどちらへ進まなければならないかを示します。ちょうど平衡になる混合物を見つけてみましょう。",

    // The reaction quotient, Q > try it > Additional HL > p
    "For <span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span>, <i>K</i> = 85. A mixture contains [SO<sub>2</sub>] = 0.80, [O<sub>2</sub>] = 0.50 and [SO<sub>3</sub>] = 0.20 mol dm<sup>−3</sup>. Calculate Q. (Then decide which way it will react.)": "<span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span> の <i>K</i> = 85 です。ある混合物は [SO<sub>2</sub>] = 0.80、[O<sub>2</sub>] = 0.50、[SO<sub>3</sub>] = 0.20 mol dm<sup>−3</sup> です。Q を計算しなさい (calculate)。（次に、どちらへ反応が進むかを判断しましょう。）",

    // The reaction quotient, Q > try it > Additional HL > li
    "<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> / ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).": "<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> / ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>])。",

    // The reaction quotient, Q > try it > Additional HL > p
    "Q = 0.125, much less than K = 85, so there is a net forward reaction: more SO<sub>3</sub> forms.": "Q = 0.125 で、K = 85 よりずっと小さいので、正味の正反応が進み、SO<sub>3</sub> がさらにできます。",

    // The reaction quotient, Q > common mistake > Additional HL > p
    "Do not reverse the comparison. Q &lt; K means the mixture is short of products, so it moves forward. A quick check: the reaction always moves so that Q gets closer to K.": "比較を逆にしないでください。Q &lt; K は、混合物の生成物が足りないということなので、正反応が進みます。簡単な確認方法：反応は、Q が K に近づくようにいつも進みます。",

    // The reaction quotient, Q > Additional HL > data-title attribute
    "Reaction quotient: quick check": "反応商：確認クイズ",

    // Equilibrium calculations > Additional HL > data-toc attribute
    // Equilibrium calculations > Additional HL > h2
    "Equilibrium calculations": "平衡の計算",

    // Equilibrium calculations > Additional HL > p
    "The equilibrium law lets you work out the composition of an equilibrium mixture. The tool is an <dfn data-def=\"A table with rows for Initial amounts, the Change on reaching equilibrium, and the Equilibrium amounts, used to organize an equilibrium calculation.\">ICE table</dfn>: a row of Initial amounts, a row of Changes, and a row of Equilibrium amounts, with one column per species.": "平衡の法則を使うと、平衡混合物の組成を求められます。そのための道具が<dfn data-def=\"Initial（初めの量）、Change（平衡に達するまでの変化）、Equilibrium（平衡時の量）の行からなる表。平衡の計算を整理するために使う。\">ICE 表 <span class=\"en-term\">(ICE table)</span></dfn>です。物質ごとに 1 列とし、初めの量 (Initial) の行、変化 (Change) の行、平衡時の量 (Equilibrium) の行をつくります。",

    // Equilibrium calculations > Additional HL > data-def attribute
    "A table with rows for Initial amounts, the Change on reaching equilibrium, and the Equilibrium amounts, used to organize an equilibrium calculation.": "Initial（初めの量）、Change（平衡に達するまでの変化）、Equilibrium（平衡時の量）の行からなる表。平衡の計算を整理するために使う。",

    // Equilibrium calculations > Additional HL > h3
    "Method in words": "手順",

    // Equilibrium calculations > Additional HL > li
    "Write the balanced equation and the K expression.": "釣り合いのとれた反応式と K の式を書く。",

    // Equilibrium calculations > Additional HL > li
    "Fill in the initial amounts (or concentrations).": "初めの量（または濃度）を書き入れる。",

    // Equilibrium calculations > Additional HL > li
    "Use the coefficients as a mole ratio to write every change in terms of one value: known from the data, or <i>x</i>.": "係数を物質量の比として使い、すべての変化を 1 つの値で表す。データから知られている値か、<i>x</i> を使う。",

    // Equilibrium calculations > Additional HL > li
    "Equilibrium = initial + change, for every species.": "すべての物質について、平衡時 = 初め + 変化 とする。",

    // Equilibrium calculations > Additional HL > li
    "If you have amounts in mol, divide by the volume to get concentrations.": "量が mol で与えられているときは、体積で割って濃度にする。",

    // Equilibrium calculations > Additional HL > li
    "Substitute equilibrium concentrations into K.": "平衡時の濃度を K の式に代入する。",

    // Equilibrium calculations > table > Additional HL > caption
    "ICE table for <span class=\"chem\">PCl5 &lt;=&gt; PCl3 + Cl2</span> (1.50 dm<sup>3</sup>)": "<span class=\"chem\">PCl5 &lt;=&gt; PCl3 + Cl2</span> の ICE 表（1.50 dm<sup>3</sup>）",

    // Equilibrium calculations > table > Additional HL > th
    "PCl<sub>5</sub>": "PCl<sub>5</sub>",

    // Equilibrium calculations > table > Additional HL > th
    "PCl<sub>3</sub>": "PCl<sub>3</sub>",

    // Equilibrium calculations > table > Additional HL > th
    "Cl<sub>2</sub>": "Cl<sub>2</sub>",

    // Equilibrium calculations > table > Additional HL > th
    "I / mol": "I / mol",

    // Equilibrium calculations > table > Additional HL > th
    "C / mol": "C / mol",

    // Equilibrium calculations > table > Additional HL > th
    "E / mol": "E / mol",

    // Equilibrium calculations > table > Additional HL > th
    "E / mol dm<sup>−3</sup>": "E / mol dm<sup>−3</sup>",

    // Equilibrium calculations > Additional HL > p
    "Divide by 1.50 dm<sup>3</sup> to get the last row. Then <i>K</i> = 0.0800 × 0.0800 ÷ 0.0533 = 0.120.": "最後の行は 1.50 dm<sup>3</sup> で割って求めます。すると <i>K</i> = 0.0800 × 0.0800 ÷ 0.0533 = 0.120 です。",

    // Equilibrium calculations > Additional HL > aria-label attribute
    "Concentration–time graph for PCl₅ ⇌ PCl₃ + Cl₂ in the worked example: PCl₅ falls from 0.133 to 0.0533 mol per dm³ while PCl₃ and Cl₂ rise together from 0 to 0.0800 mol per dm³, then all three stay constant.": "例題の PCl₅ ⇌ PCl₃ + Cl₂ の濃度と時間のグラフ。PCl₅ は 0.133 から 0.0533 mol dm⁻³ まで下がり、PCl₃ と Cl₂ は一緒に 0 から 0.0800 mol dm⁻³ まで上がり、その後、3 つとも一定になる。",

    // Equilibrium calculations > Additional HL > figure label
    "Concentration / mol dm⁻³": "濃度 / mol dm⁻³",

    // Equilibrium calculations > Additional HL > figure label
    "[PCl₅] E: 0.0533": "[PCl₅] E: 0.0533",

    // Equilibrium calculations > Additional HL > figure label
    "[PCl₃] = [Cl₂] E: 0.0800": "[PCl₃] = [Cl₂] E: 0.0800",

    // Equilibrium calculations > Additional HL > figcaption
    "The ICE table (left) and the concentration–time graph (right) show the same story. Row I is the left edge of the graph, row E is the flat part on the right, and the Change row is the distance travelled between them.": "ICE 表（左）と濃度と時間のグラフ（右）は、同じことを表しています。I の行はグラフの左端、E の行は右側の水平な部分、C の行はその間の移動距離にあたります。",

    // Equilibrium calculations > worked example > Additional HL > h3
    "K from initial and equilibrium amounts": "初めの量と平衡時の量から K を求める",

    // Equilibrium calculations > worked example > Additional HL > p
    "0.200 mol of PCl<sub>5</sub> is heated in a sealed 1.50 dm<sup>3</sup> flask. At equilibrium the flask contains 0.120 mol of Cl<sub>2</sub>. <span class=\"chem\">PCl5(g) &lt;=&gt; PCl3(g) + Cl2(g)</span>. Calculate K at this temperature.": "0.200 mol の PCl<sub>5</sub> を、密閉した 1.50 dm<sup>3</sup> のフラスコで加熱します。平衡時、フラスコには 0.120 mol の Cl<sub>2</sub> が含まれています。<span class=\"chem\">PCl5(g) &lt;=&gt; PCl3(g) + Cl2(g)</span>。この温度での K を計算しなさい (calculate)。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Initial row": "初めの行",

    // Equilibrium calculations > worked example > Additional HL > p
    "Only PCl<sub>5</sub> is present at the start.": "はじめは PCl<sub>5</sub> だけがあります。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Change row from the known value": "既知の値から変化の行を求める",

    // Equilibrium calculations > worked example > Additional HL > p
    "0.120 mol of Cl<sub>2</sub> formed. The ratio is 1 : 1 : 1.": "Cl<sub>2</sub> が 0.120 mol できました。比は 1 : 1 : 1 です。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Equilibrium row": "平衡時の行",

    // Equilibrium calculations > worked example > Additional HL > p
    "Initial + change.": "初め + 変化。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Convert to concentrations": "濃度に直す",

    // Equilibrium calculations > worked example > Additional HL > p
    "1 mol of gas becomes 2 mol, so the volume does not cancel.": "気体 1 mol が 2 mol になるので、体積は約分されません。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Substitute into K": "K に代入する",

    // Equilibrium calculations > worked example > Additional HL > p
    "Round once, at the end, to 3 significant figures.": "丸めるのは最後に 1 回だけ。有効数字 3 桁にします。",

    // Equilibrium calculations > common mistake > Additional HL > p
    "Two common slips: forgetting to use the mole ratio in the Change row (2<i>x</i>, not <i>x</i>, for a coefficient of 2), and putting amounts in mol straight into K. Divide by the volume unless the total moles of gas are the same on both sides, and even then it is safer to divide.": "ありがちなミスが 2 つあります。C の行で物質量の比を使い忘れること（係数が 2 なら、<i>x</i> ではなく 2<i>x</i>）と、mol の量をそのまま K に入れることです。両辺の気体の物質量の合計が同じ場合を除いて、体積で割ってください。同じ場合でも、割っておくほうが安全です。",

    // Equilibrium calculations > Additional HL > h3
    "When K is very small": "K が非常に小さいとき",

    // Equilibrium calculations > Additional HL > p
    "If K is very small, the reaction hardly proceeds. The change <i>x</i> is then tiny compared with the starting concentrations of the reactants, so you can treat each reactant’s equilibrium concentration as equal to its initial concentration: <span class=\"mono\">c − <i>x</i> ≈ c</span>. This turns the problem into one you can solve with a square root. A common rule of thumb is that the approximation is safe when <i>x</i> is under about 5 % of the starting concentration. The guide only asks you to state and use the approximation, so treat the 5 % check as a sensible habit rather than a required step.": "K が非常に小さいと、反応はほとんど進みません。すると変化 <i>x</i> は、反応物のはじめの濃度にくらべてとても小さいので、各反応物の平衡時の濃度を、はじめの濃度に等しいとみなせます：<span class=\"mono\">c − <i>x</i> ≈ c</span>。こうすると、問題は平方根を使って解ける形になります。経験則として、<i>x</i> がはじめの濃度の約 5 % 未満なら、この近似は安全です。指導の手引きが求めているのは、この近似を述べて使うことだけなので、5 % の確認は、必須の手順ではなく、心がけておくとよい習慣と考えてください。",

    // Equilibrium calculations > worked example > Additional HL > h3
    "Using the small-K approximation": "K が小さいときの近似を使う",

    // Equilibrium calculations > worked example > Additional HL > p
    "At a certain temperature, <i>K</i> = 1.0 × 10<sup>−13</sup> for <span class=\"chem\">2HF(g) &lt;=&gt; H2(g) + F2(g)</span>. Pure HF with an initial concentration of 2.00 mol dm<sup>−3</sup> is allowed to reach equilibrium. Calculate [H<sub>2</sub>] at equilibrium.": "ある温度で、<span class=\"chem\">2HF(g) &lt;=&gt; H2(g) + F2(g)</span> の <i>K</i> = 1.0 × 10<sup>−13</sup> です。はじめの濃度が 2.00 mol dm<sup>−3</sup> の純粋な HF を平衡にします。平衡時の [H<sub>2</sub>] を計算しなさい (calculate)。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Set up the ICE rows with x": "x を使って ICE の行をつくる",

    // Equilibrium calculations > worked example > Additional HL > p
    "Let [H<sub>2</sub>] = [F<sub>2</sub>] = <i>x</i>. By the ratio, 2<i>x</i> of HF reacts.": "[H<sub>2</sub>] = [F<sub>2</sub>] = <i>x</i> とします。比から、HF は 2<i>x</i> 反応します。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Make the approximation": "近似をする",

    // Equilibrium calculations > worked example > Additional HL > p
    "K is tiny, so 2<i>x</i> is negligible next to 2.00.": "K はごく小さいので、2.00 にくらべて 2<i>x</i> は無視できます。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Solve": "解く",

    // Equilibrium calculations > worked example > Additional HL > p
    "Substitute and take the square root.": "代入して、平方根をとります。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Check the approximation": "近似を確認する",

    // Equilibrium calculations > worked example > Additional HL > p
    "2<i>x</i> is about 1.3 × 10<sup>−6</sup>, far less than 5 % of 2.00.": "2<i>x</i> は約 1.3 × 10<sup>−6</sup> で、2.00 の 5 % よりはるかに小さい。",

    // Equilibrium calculations > worked example > Additional HL > maths line
    "approximation justified": "近似は妥当",

    // Equilibrium calculations > worked example > Additional HL > p
    "[H<sub>2</sub>] = 6.3 × 10<sup>−7</sup> mol dm<sup>−3</sup>": "[H<sub>2</sub>] = 6.3 × 10<sup>−7</sup> mol dm<sup>−3</sup>",

    // Equilibrium calculations > widget > Additional HL > data-title attribute
    "ICE-table solver": "ICE 表ソルバー",

    // Equilibrium calculations > widget > Additional HL > figcaption
    "Choose a problem type and a reaction, then change the data. The table and working update as you type. In small-K mode the check compares the approximate answer with the exact one, so you can see when the approximation starts to fail.": "問題の種類と反応を選んでから、データを変えてみましょう。入力すると、表と計算の過程が更新されます。K が小さい場合のモードでは、近似解と厳密解を比べるので、近似がいつ成り立たなくなるかがわかります。",

    // Equilibrium calculations > try it > Additional HL > p
    "0.400 mol of N<sub>2</sub>O<sub>4</sub> is placed in a 2.00 dm<sup>3</sup> vessel. At equilibrium there is 0.120 mol of NO<sub>2</sub>. Calculate K for <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span>.": "0.400 mol の N<sub>2</sub>O<sub>4</sub> を 2.00 dm<sup>3</sup> の容器に入れます。平衡時の NO<sub>2</sub> は 0.120 mol です。<span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span> の K を計算しなさい (calculate)。",

    // Equilibrium calculations > try it > Additional HL > li
    "By the 1 : 2 ratio, 0.060 mol of N<sub>2</sub>O<sub>4</sub> reacted, so 0.340 mol is left.": "1 : 2 の比から、N<sub>2</sub>O<sub>4</sub> は 0.060 mol 反応したので、0.340 mol 残っています。",

    // Equilibrium calculations > try it > Additional HL > li
    "[N<sub>2</sub>O<sub>4</sub>] = 0.170 and [NO<sub>2</sub>] = 0.0600 mol dm<sup>−3</sup>. K = (0.0600)<sup>2</sup> / 0.170.": "[N<sub>2</sub>O<sub>4</sub>] = 0.170、[NO<sub>2</sub>] = 0.0600 mol dm<sup>−3</sup>。K = (0.0600)<sup>2</sup> / 0.170。",

    // Equilibrium calculations > try it > Additional HL > p
    "Using amounts instead of concentrations would give 0.0424, twice too big.": "濃度ではなく物質量を使うと 0.0424 になり、2 倍大きくなってしまいます。",

    // Equilibrium calculations > try it > Additional HL > p
    "For <span class=\"chem\">N2(g) + O2(g) &lt;=&gt; 2NO(g)</span>, <i>K</i> = 4.0 × 10<sup>−6</sup>. Starting with [N<sub>2</sub>] = 0.80 and [O<sub>2</sub>] = 0.20 mol dm<sup>−3</sup>, calculate [NO] at equilibrium.": "<span class=\"chem\">N2(g) + O2(g) &lt;=&gt; 2NO(g)</span> の <i>K</i> = 4.0 × 10<sup>−6</sup> です。はじめの [N<sub>2</sub>] = 0.80、[O<sub>2</sub>] = 0.20 mol dm<sup>−3</sup> から始めたとき、平衡時の [NO] を計算しなさい (calculate)。",

    // Equilibrium calculations > try it > Additional HL > li
    "Assume [N<sub>2</sub>] and [O<sub>2</sub>] do not change noticeably.": "[N<sub>2</sub>] と [O<sub>2</sub>] は目立って変わらないものとします。",

    // Equilibrium calculations > try it > Additional HL > li
    "[NO]<sup>2</sup> = 4.0 × 10<sup>−6</sup> × 0.80 × 0.20.": "[NO]<sup>2</sup> = 4.0 × 10<sup>−6</sup> × 0.80 × 0.20。",

    // Equilibrium calculations > exam tip (shown in English + translation) > Additional HL > p
    "State the approximation in words when you use it: “K is very small, so [reactant] at equilibrium ≈ [reactant] initially”. The markscheme often gives a mark for it.": "この近似を使うときは、言葉で述べましょう：「K は非常に小さいので、平衡時の [反応物] ≈ 初めの [反応物]」。マークスキームでは、これに点が与えられることがよくあります。",

    // Equilibrium calculations > not needed for IB > Additional HL > p
    "Quadratic equations will not be assessed. If an equilibrium problem seems to need the quadratic formula, look for a perfect square or for the small-K approximation.": "二次方程式は出題されません。平衡の問題で二次方程式の解の公式が必要そうに見えたら、完全平方になっていないか、または K が小さいときの近似が使えないかを探してください。",

    // Equilibrium calculations > Additional HL > data-title attribute
    "Equilibrium calculations: quick check": "平衡の計算：確認クイズ",

    // The equilibrium constant and Gibbs energy > Additional HL > data-toc attribute
    "K and ΔG°": "K と ΔG°",

    // The equilibrium constant and Gibbs energy > Additional HL > h2
    "The equilibrium constant and Gibbs energy": "平衡定数とギブズエネルギー",

    // The equilibrium constant and Gibbs energy > Additional HL > p
    "In <a href=\"r1-4.html\">Reactivity 1.4</a> you use the standard Gibbs energy change, Δ<i>G</i>°, to judge whether a reaction is spontaneous. K and Δ<i>G</i>° are two measures of the same thing: where the position of equilibrium lies. They are linked by:": "<a href=\"r1-4.html\">Reactivity 1.4</a> では、標準ギブズエネルギー変化 Δ<i>G</i>° を使って、反応が自発的かどうかを判断します。K と Δ<i>G</i>° は、平衡の位置がどこにあるかを表す、同じことの 2 つの尺度です。2 つは次の式で結ばれています。",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > maths line
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span>": "標準ギブズエネルギー変化 <span class=\"unit\">J mol-1</span>",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "気体定数、8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "temperature <span class=\"unit\">K</span>": "温度 <span class=\"unit\">K</span>",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "equilibrium constant at T": "温度 T での平衡定数",

    // The equilibrium constant and Gibbs energy > data booklet note > Additional HL > p
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> and <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> are in the data booklet. Rearranged: ln <i>K</i> = −Δ<i>G</i>° / <i>RT</i>, so <i>K</i> = e<sup>−Δ<i>G</i>°/<i>RT</i></sup>.": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> と <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> は、データブックレット (data booklet) に載っています。変形すると ln <i>K</i> = −Δ<i>G</i>° / <i>RT</i> で、<i>K</i> = e<sup>−Δ<i>G</i>°/<i>RT</i></sup> となります。",

    // The equilibrium constant and Gibbs energy > table > Additional HL > caption
    "Sign of ΔG° and size of K": "ΔG° の符号と K の大きさ",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "ln <i>K</i>": "ln <i>K</i>",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    // widget string (assets/js/widgets-r2-3.js)
    "Position": "位置",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "negative": "負",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "positive": "正",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "products favoured": "生成物が有利",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "zero": "0",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "similar amounts of both": "両方が同程度",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "reactants favoured": "反応物が有利",

    // The equilibrium constant and Gibbs energy > Additional HL > aria-label attribute
    "Graph of log base 10 of K against ΔG° at 298 K: a straight line sloping down through K equals 1 at ΔG° zero; ΔG° of minus 33.0 gives K 6.13 times 10 to the 5, ΔG° of plus 27.1 gives K 1.8 times 10 to the minus 5.": "底を 10 とする K の対数（常用対数）と、298 K での ΔG° のグラフ。ΔG° が 0 のとき K = 1 を通る右下がりの直線。ΔG° が −33.0 のとき K は 6.13 × 10 の 5 乗、ΔG° が +27.1 のとき K は 1.8 × 10 の −5 乗。",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° / kJ mol⁻¹": "ΔG° / kJ mol⁻¹",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "log₁₀ K": "log₁₀ K",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "ΔG° negative: K > 1": "ΔG° が負：K > 1",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "ΔG° positive: K < 1": "ΔG° が正：K < 1",

    // The equilibrium constant and Gibbs energy > Additional HL > figcaption
    "At 298 K, log<sub>10</sub> <i>K</i> = −Δ<i>G</i>° / 5.70 (Δ<i>G</i>° in kJ mol<sup>−1</sup>). Every 5.7 kJ mol<sup>−1</sup> changes <i>K</i> by a factor of ten, which is why a few tens of kJ mol<sup>−1</sup> span many powers of ten. The two marked points are from the worked example and the Try it.": "298 K では log<sub>10</sub> <i>K</i> = −Δ<i>G</i>° / 5.70 です（Δ<i>G</i>° の単位は kJ mol<sup>−1</sup>）。5.7 kJ mol<sup>−1</sup> ごとに <i>K</i> が 10 倍変わるので、数十 kJ mol<sup>−1</sup> で 10 の何乗分も変わります。印のついた 2 つの点は、例題と「やってみよう」のものです。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > h3
    // widget string (assets/js/widgets-r2-3.js)
    "K from ΔG°": "ΔG° から K を求める",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "For a reaction at 298 K, Δ<i>G</i>° = −33.0 kJ mol<sup>−1</sup>. Calculate K.": "298 K での反応の Δ<i>G</i>° = −33.0 kJ mol<sup>−1</sup> です。K を計算しなさい (calculate)。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Convert to joules": "ジュールに直す",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "R is in J K<sup>−1</sup> mol<sup>−1</sup>, so ΔG° must be in J mol<sup>−1</sup>.": "R の単位は J K<sup>−1</sup> mol<sup>−1</sup> なので、ΔG° も J mol<sup>−1</sup> にしなければなりません。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Find ln K": "ln K を求める",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "Rearrange ΔG° = −RT ln K.": "ΔG° = −RT ln K を変形します。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > maths line
    "ln <i>K</i> = <span class=\"frac\"><span>−(−33 000)</span><span>8.31 × 298</span></span> = 13.326": "ln <i>K</i> = <span class=\"frac\"><span>−(−33 000)</span><span>8.31 × 298</span></span> = 13.326",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Take the exponential": "指数をとる",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "Use e<sup>x</sup>, not 10<sup>x</sup>: the equation uses the natural logarithm.": "e<sup>x</sup> を使います。10<sup>x</sup> ではありません。この式は自然対数を使っています。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Round and check": "丸めて確認する",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "ΔG° is negative, so K must be greater than 1. It is.": "ΔG° は負なので、K は 1 より大きいはずです。そのとおりです。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "<i>K</i> = 6.13 × 10<sup>5</sup>: products strongly favoured.": "<i>K</i> = 6.13 × 10<sup>5</sup>：生成物が非常に有利。",

    // The equilibrium constant and Gibbs energy > widget > Additional HL > data-title attribute
    "From ΔG° to K and back": "ΔG° から K へ、そして逆へ",

    // The equilibrium constant and Gibbs energy > widget > Additional HL > figcaption
    "Move ΔG° and the temperature, or switch to “ΔG° from K” and type a value of K. Notice how a few tens of kJ mol<sup>−1</sup> change K by many powers of ten.": "ΔG° と温度を動かすか、「K から ΔG°」に切り替えて K の値を入力してください。数十 kJ mol<sup>−1</sup> で K が 10 の何乗分も変わることに注目しましょう。",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > p
    "An equilibrium has <i>K</i> = 1.8 × 10<sup>−5</sup> at 298 K. Calculate Δ<i>G</i>°, in kJ mol<sup>−1</sup>.": "ある平衡で、298 K での <i>K</i> = 1.8 × 10<sup>−5</sup> です。Δ<i>G</i>° を kJ mol<sup>−1</sup> で計算しなさい (calculate)。",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > li
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>. ln(1.8 × 10<sup>−5</sup>) is negative, so expect a positive answer.": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>。ln(1.8 × 10<sup>−5</sup>) は負なので、答えは正になるはずです。",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > li
    "−8.31 × 298 × (−10.93) gives J mol<sup>−1</sup>. Divide by 1000.": "−8.31 × 298 × (−10.93) で、単位は J mol<sup>−1</sup> になります。1000 で割ります。",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > maths line
    "Δ<i>G</i>° = −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) = +27 055 J mol<sup>−1</sup> = +27.1 kJ mol<sup>−1</sup>": "Δ<i>G</i>° = −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) = +27 055 J mol<sup>−1</sup> = +27.1 kJ mol<sup>−1</sup>",

    // The equilibrium constant and Gibbs energy > common mistake > Additional HL > p
    "Putting ΔG° in kJ mol<sup>−1</sup> with R = 8.31 gives a K close to 1 every time, which is a factor-of-1000 error in the exponent. Use J mol<sup>−1</sup>, T in kelvin, and ln (not log).": "ΔG° を kJ mol<sup>−1</sup> のまま R = 8.31 と使うと、K はいつも 1 に近くなります。これは指数で 1000 倍の誤りです。J mol<sup>−1</sup>、T はケルビン、そして ln（log ではない）を使ってください。",

    // The equilibrium constant and Gibbs energy > not needed for IB > Additional HL > p
    "The equation Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i>, for mixtures that are not at equilibrium, belongs to Reactivity 1.4, not here. In this topic you only need Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>.": "平衡にない混合物についての式 Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i> は、ここではなく Reactivity 1.4 の内容です。このトピックで必要なのは、Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> だけです。",

    // The equilibrium constant and Gibbs energy > Additional HL > data-title attribute
    "K and ΔG°: quick check": "K と ΔG°：確認クイズ",

    // Where this topic stops > data-toc attribute
    "What is not in 2.3": "2.3 に含まれないこと",

    // Where this topic stops > h2
    "Where this topic stops": "このトピックの範囲の終わり",

    // Where this topic stops > p
    "Equilibrium is a big subject in university chemistry. This table shows what the IB asks for and what you can leave alone.": "平衡は、大学の化学では大きな分野です。この表は、IB が求めている内容と、省いてよい内容を示しています。",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "範囲内、別のトピック、不要",

    // Where this topic stops > table > th
    "Idea": "内容",

    // Where this topic stops > table > th
    "Status": "扱い",

    // Where this topic stops > table > th
    "Dynamic equilibrium, K expressions for homogeneous reactions, size of K, K for the reverse reaction, Le Châtelier": "動的平衡、均一系の反応の K の式、K の大きさ、逆反応の K、ルシャトリエの原理",

    // Where this topic stops > table > td
    "SL and HL core (2.3.1–2.3.4)": "SL と HL に共通の内容 (2.3.1–2.3.4)",

    // Where this topic stops > table > th
    "Q, ICE-table calculations, the small-K approximation, Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>": "Q、ICE 表を使った計算、K が小さいときの近似、Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>",

    // Where this topic stops > table > td
    "Additional HL (2.3.5–2.3.7)": "HL 追加内容 (2.3.5–2.3.7)",

    // Where this topic stops > table > th
    "K<sub>a</sub>, K<sub>b</sub>, K<sub>w</sub> and pH": "K<sub>a</sub>、K<sub>b</sub>、K<sub>w</sub> と pH",

    // Where this topic stops > table > td
    "Elsewhere: Reactivity 3.1": "別のトピック：Reactivity 3.1",

    // Where this topic stops > table > th
    "Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i>; Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>°": "Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i>；Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>°",

    // Where this topic stops > table > td
    "Elsewhere: Reactivity 1.4 (HL)": "別のトピック：Reactivity 1.4（HL）",

    // Where this topic stops > table > th
    "K for heterogeneous equilibria, K<sub>p</sub> and partial pressures, K<sub>sp</sub>": "不均一系の平衡の K、K<sub>p</sub> と分圧、K<sub>sp</sub>",

    // Where this topic stops > table > td
    "Not in the IB guide": "IB の指導の手引きにはない",

    // Where this topic stops > table > th
    "Solving quadratic equations for equilibrium concentrations": "平衡濃度を求めるための二次方程式の解法",

    // Where this topic stops > table > td
    "Not assessed": "出題されない",

    // Where this topic stops > table > th
    "Van ’t Hoff equation; adding an inert gas at constant volume": "ファント・ホッフの式、体積一定で不活性ガスを加えること",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "つなげて考える",

    // Linking it up > p
    "These questions connect equilibrium with other parts of the course. Here are short answers.": "この問いは、平衡をコースのほかの部分とつなげるためのものです。短い答えを示します。",

    // Linking it up > h3
    "How are physical equilibria such as liquid–vapour related to the particle model?": "液体と蒸気のような物理平衡は、粒子モデルとどう関係していますか。",

    // Linking it up > p
    "In a sealed container, the fastest particles at the surface of a liquid escape, and vapour particles that hit the surface are captured. When the two rates are equal the vapour pressure is constant. Structure 1.1 describes the particles; this topic adds the idea that both processes keep going.": "密閉した容器では、液体の表面にある最も速い粒子が飛び出し、表面にぶつかった蒸気の粒子はとらえられます。2 つの速さが等しくなると、蒸気圧は一定になります。Structure 1.1 では粒子を学びましたが、このトピックでは、2 つの過程が両方とも続いているという考え方が加わります。",

    // Linking it up > h3
    "Why do industrial processes often run at conditions that do not give the highest yield?": "工業的な反応は、なぜ収率が最大にならない条件で行われることが多いのですか。",

    // Linking it up > p
    "Because rate matters as much as yield. Conditions that favour a high equilibrium yield, such as a low temperature for an exothermic reaction, can make the rate too slow (Reactivity 2.2). Plants choose a compromise and use a catalyst to get to equilibrium faster.": "反応の速さも収率と同じくらい大切だからです。平衡での収率を高くする条件、たとえば発熱反応での低温は、反応を遅くしすぎることがあります (Reactivity 2.2)。工場では折衷した条件を選び、触媒を使って平衡に早く達するようにします。",

    // Linking it up > h3
    "How are K<sub>a</sub>, K<sub>b</sub> and K<sub>w</sub> related to K?": "K<sub>a</sub>、K<sub>b</sub>、K<sub>w</sub> は K とどう関係していますか。",

    // Linking it up > p
    "They are equilibrium constants for particular reactions with water: ionization of an acid, a base, or water itself. They follow the same equilibrium law and depend only on temperature. You meet them in Reactivity 3.1.": "これらは、水が関わる特定の反応、つまり酸の電離、塩基の電離、水自身の電離についての平衡定数です。同じ平衡の法則に従い、温度だけで決まります。Reactivity 3.1 で学びます。",

    // Linking it up > Additional HL > h3
    "Where else is the small-K approximation used?": "K が小さいときの近似は、ほかにどこで使いますか。",

    // Linking it up > Additional HL > p
    "In weak-acid pH calculations (Reactivity 3.1, HL). A weak acid ionizes so little that its equilibrium concentration is taken as equal to its starting concentration, exactly as in this topic.": "弱酸の pH の計算です (Reactivity 3.1、HL)。弱酸はほんのわずかしか電離しないので、平衡時の濃度を、はじめの濃度に等しいとみなします。このトピックとまったく同じです。",

    // Linking it up > Additional HL > h3
    "How are ΔG°, K and E° connected?": "ΔG°、K、E° はどうつながっていますか。",

    // Linking it up > Additional HL > p
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> links Gibbs energy to the position of equilibrium. In Reactivity 3.2 (HL), Δ<i>G</i>° = −<i>nFE</i>° links it to cell potentials. So a large positive E° means a negative Δ<i>G</i>° and a large K.": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> は、ギブズエネルギーを平衡の位置に結びつけます。Reactivity 3.2 (HL) では、Δ<i>G</i>° = −<i>nFE</i>° が、ギブズエネルギーを電池の電位に結びつけます。したがって、E° が大きな正の値なら、Δ<i>G</i>° は負で、K は大きくなります。",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習",

    // Exam-style practice > p
    "Work through the three levels in order. Questions you have not yet answered correctly come up first. In “SL core only” mode the Additional HL questions are left out.": "3 つのレベルを順に進めましょう。まだ正解していない問題が先に出ます。「SL 共通の内容のみ」のモードでは、HL 追加内容の問題は除かれます。",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "基礎：1 つずつ理解する",

    // Exam-style practice > data-title attribute
    "2.3 foundation": "2.3 基礎",

    // Exam-style practice > h3
    "Exam standard": "試験レベル",

    // Exam-style practice > data-title attribute
    "2.3 exam standard": "2.3 試験レベル",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "チャレンジ：レベル 7 をめざす",

    // Exam-style practice > data-title attribute
    "2.3 challenge": "2.3 チャレンジ",

    // Exam-style practice > Additional HL > h3
    "Additional HL only": "HL 追加内容のみ",

    // Exam-style practice > Additional HL > data-title attribute
    "2.3 Additional HL: Q, K calculations and ΔG°": "2.3 HL 追加内容：Q、K の計算、ΔG°",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≫ 1: the equilibrium mixture is mostly products. The reaction goes almost to completion.": "K ≫ 1：平衡混合物は生成物がほとんど。反応はほぼ最後まで進む。",

    // widget string (assets/js/widgets-r2-3.js)
    "K > 1: products are favoured, but a useful amount of reactants is still present.": "K > 1：生成物が有利だが、反応物もそれなりに残っている。",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≈ 1: significant amounts of both reactants and products are present.": "K ≈ 1：反応物と生成物の両方がかなりの量ある。",

    // widget string (assets/js/widgets-r2-3.js)
    "K < 1: reactants are favoured. Only some of the reactants have turned into products.": "K < 1：反応物が有利。反応物の一部だけが生成物になっている。",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≪ 1: the equilibrium mixture is mostly reactants. The reaction hardly happens.": "K ≪ 1：平衡混合物は反応物がほとんど。反応はほとんど起こらない。",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium constant, K": "平衡定数 K",

    // widget string (assets/js/widgets-r2-3.js)
    "Start with": "開始時の状態",

    // widget string (assets/js/widgets-r2-3.js)
    "only A (reactant)": "A（反応物）のみ",

    // widget string (assets/js/widgets-r2-3.js)
    "only B (product)": "B（生成物）のみ",

    // widget string (assets/js/widgets-r2-3.js)
    "Play from 0 s": "0 s から再生",

    // widget string (assets/js/widgets-r2-3.js)
    "Pause": "一時停止",

    // widget string (assets/js/widgets-r2-3.js)
    "Two graphs against time for the reaction A ⇌ B. Top: the concentrations of A and B change, then level off. Bottom: the forward rate falls and the backward rate rises until they are equal.": "反応 A ⇌ B の、時間に対する 2 つのグラフ。上：A と B の濃度が変化し、やがて一定になる。下：正反応の速さが下がり、逆反応の速さが上がって、やがて等しくなる。",

    // widget string (assets/js/widgets-r2-3.js)
    "Forward rate": "正反応の速さ",

    // widget string (assets/js/widgets-r2-3.js)
    "Backward rate": "逆反応の速さ",

    // widget string (assets/js/widgets-r2-3.js)
    "State": "状態",

    // widget string (assets/js/widgets-r2-3.js)
    "At equilibrium: the forward and backward rates are equal, so [A] and [B] stay constant. Both reactions are still happening.": "平衡：正反応と逆反応の速さが等しいので、[A] と [B] は一定。どちらの反応も起こりつづけている。",

    // widget string (assets/js/widgets-r2-3.js)
    "Not yet at equilibrium: the forward rate is bigger, so there is a net change from A to B.": "まだ平衡ではない：正反応の速さのほうが大きいので、正味では A から B に変化する。",

    // widget string (assets/js/widgets-r2-3.js)
    "Not yet at equilibrium: the backward rate is bigger, so there is a net change from B to A.": "まだ平衡ではない：逆反応の速さのほうが大きいので、正味では B から A に変化する。",

    // widget string (assets/js/widgets-r2-3.js)
    "concentration / mol dm⁻³": "濃度 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "rate / mol dm⁻³ s⁻¹": "反応の速さ / mol dm⁻³ s⁻¹",

    // widget string (assets/js/widgets-r2-3.js)
    "time / s": "時間 / s",

    // widget string (assets/js/widgets-r2-3.js)
    "equilibrium reached": "平衡に達した",

    // widget string (assets/js/widgets-r2-3.js)
    "Ammonia (Haber process)": "アンモニア（ハーバー・ボッシュ法）",

    // widget string (assets/js/widgets-r2-3.js)
    "Sulfur trioxide (Contact process)": "三酸化硫黄（接触法）",

    // widget string (assets/js/widgets-r2-3.js)
    "Hydrogen iodide": "ヨウ化水素",

    // widget string (assets/js/widgets-r2-3.js)
    "Nitrogen dioxide and dinitrogen tetroxide": "二酸化窒素と四酸化二窒素",

    // widget string (assets/js/widgets-r2-3.js)
    "Oxidation of ammonia": "アンモニアの酸化",

    // widget string (assets/js/widgets-r2-3.js)
    "Steam reforming of methane": "メタンの水蒸気改質",

    // widget string (assets/js/widgets-r2-3.js)
    "Making an ester (all liquids, one phase)": "エステルをつくる（すべて液体、1 つの相）",

    // widget string (assets/js/widgets-r2-3.js)
    "Iron(III) thiocyanate (aqueous)": "チオシアン酸鉄(III)（水溶液）",

    // widget string (assets/js/widgets-r2-3.js)
    "Reaction": "反応",

    // widget string (assets/js/widgets-r2-3.js)
    "Direction": "向き",

    // widget string (assets/js/widgets-r2-3.js)
    "as written": "書かれたまま",

    // widget string (assets/js/widgets-r2-3.js)
    "reversed": "逆向き",

    // widget string (assets/js/widgets-r2-3.js)
    "Multiply the equation by": "反応式を何倍するか",

    // widget string (assets/js/widgets-r2-3.js)
    "log₁₀ of K for the equation as first written": "最初に書かれた反応式の K の log₁₀",

    // widget string (assets/js/widgets-r2-3.js)
    "K as first written": "最初に書かれた反応式の K",

    // widget string (assets/js/widgets-r2-3.js)
    "Relationship": "関係",

    // widget string (assets/js/widgets-r2-3.js)
    "K for your equation": "この反応式の K",

    // widget string (assets/js/widgets-r2-3.js)
    "Extent": "進み具合",

    // widget string (assets/js/widgets-r2-3.js)
    "Products go on top: {list}.": "生成物は分子に置く：{list}。",

    // widget string (assets/js/widgets-r2-3.js)
    "Reactants go underneath: {list}.": "反応物は分母に置く：{list}。",

    // widget string (assets/js/widgets-r2-3.js)
    "Each coefficient in the equation becomes a power. A coefficient of 1 is not written.": "反応式の各係数が指数になる。係数 1 は書かない。",

    // widget string (assets/js/widgets-r2-3.js)
    "Square brackets mean the concentration at equilibrium, in mol dm<sup>−3</sup>.": "角括弧は平衡時の濃度を mol dm<sup>−3</sup> で表す。",

    // widget string (assets/js/widgets-r2-3.js)
    "Water is a product here, not the solvent, so [H<sub>2</sub>O] is part of the expression.": "ここでは水は生成物であって溶媒ではないので、[H<sub>2</sub>O] は式に入る。",

    // widget string (assets/js/widgets-r2-3.js)
    "Water is the solvent and does not appear in the equation, so it is not in the expression.": "水は溶媒で、反応式に現れないので、式には入らない。",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = K (the same equation)": "K′ = K（同じ反応式）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / K (reversed)": "K′ = 1 / K（逆向き）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = K² (doubled)": "K′ = K²（2 倍）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / K² (reversed and doubled)": "K′ = 1 / K²（逆向きで 2 倍）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = √K (halved)": "K′ = √K（半分）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / √K (reversed and halved)": "K′ = 1 / √K（逆向きで半分）",

    // widget string (assets/js/widgets-r2-3.js)
    "N₂ + 3H₂ ⇌ 2NH₃ (Haber process)": "N₂ + 3H₂ ⇌ 2NH₃（ハーバー・ボッシュ法）",

    // widget string (assets/js/widgets-r2-3.js)
    "2NO₂ ⇌ N₂O₄ (brown and colourless gases)": "2NO₂ ⇌ N₂O₄（褐色と無色の気体）",

    // widget string (assets/js/widgets-r2-3.js)
    "H₂ + I₂ ⇌ 2HI (equal gas moles)": "H₂ + I₂ ⇌ 2HI（気体の物質量が等しい）",

    // widget string (assets/js/widgets-r2-3.js)
    "Cobalt(II) chloride complexes (pink and blue, in solution)": "塩化コバルト(II)の錯イオン（桃色と青色、溶液中）",

    // widget string (assets/js/widgets-r2-3.js)
    "System at equilibrium": "平衡にある系",

    // widget string (assets/js/widgets-r2-3.js)
    "Changes you can make": "加えられる変化",

    // widget string (assets/js/widgets-r2-3.js)
    "Concentration against time. Each change you make is marked by a numbered dashed line; the lines show how the concentrations respond.": "濃度と時間のグラフ。加えた変化は、番号付きの破線で示します。線は、濃度がどう応答するかを表します。",

    // widget string (assets/js/widgets-r2-3.js)
    "Shift of position": "平衡の位置の移動",

    // widget string (assets/js/widgets-r2-3.js)
    "Why": "理由",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium concentrations / mol dm⁻³": "平衡時の濃度 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "What you would see": "見えるようす",

    // widget string (assets/js/widgets-r2-3.js)
    "forward reaction endothermic": "正反応は吸熱",

    // widget string (assets/js/widgets-r2-3.js)
    "The system is at equilibrium. Choose a change.": "系は平衡にあります。変化を選んでください。",

    // widget string (assets/js/widgets-r2-3.js)
    "at {T} K": "{T} K のとき",

    // widget string (assets/js/widgets-r2-3.js)
    "Paler: less brown NO₂ is present.": "薄くなる：褐色の NO₂ が減る。",

    // widget string (assets/js/widgets-r2-3.js)
    "Darker brown: more NO₂ is present.": "濃い褐色になる：NO₂ が増える。",

    // widget string (assets/js/widgets-r2-3.js)
    "Brown: NO₂ is brown, N₂O₄ is colourless.": "褐色：NO₂ は褐色で、N₂O₄ は無色。",

    // widget string (assets/js/widgets-r2-3.js)
    "More blue: more [CoCl₄]²⁻ is present.": "青が濃くなる：[CoCl₄]²⁻ が増える。",

    // widget string (assets/js/widgets-r2-3.js)
    "More pink: more [Co(H₂O)₆]²⁺ is present.": "桃色が濃くなる：[Co(H₂O)₆]²⁺ が増える。",

    // widget string (assets/js/widgets-r2-3.js)
    "Violet: a mixture of pink [Co(H₂O)₆]²⁺ and blue [CoCl₄]²⁻.": "紫色：桃色の [Co(H₂O)₆]²⁺ と青色の [CoCl₄]²⁻ の混合。",

    // widget string (assets/js/widgets-r2-3.js)
    "All three gases are colourless, so you would see no change.": "3 つの気体はどれも無色なので、変化は見えない。",

    // widget string (assets/js/widgets-r2-3.js)
    "Add {f}": "{f} を加える",

    // widget string (assets/js/widgets-r2-3.js)
    "Remove some {f}": "{f} の一部を取り除く",

    // widget string (assets/js/widgets-r2-3.js)
    "Add {ag} (removes {cl})": "{ag} を加える（{cl} が除かれる）",

    // widget string (assets/js/widgets-r2-3.js)
    "Decrease pressure": "圧力を下げる",

    // widget string (assets/js/widgets-r2-3.js)
    "Heat": "加熱",

    // widget string (assets/js/widgets-r2-3.js)
    "Cool": "冷却",

    // widget string (assets/js/widgets-r2-3.js)
    "Reset": "リセット",

    // widget string (assets/js/widgets-r2-3.js)
    "More {f} added": "{f} を追加した",

    // widget string (assets/js/widgets-r2-3.js)
    "Some {f} removed": "{f} の一部を取り除いた",

    // widget string (assets/js/widgets-r2-3.js)
    "{ag} added: it removes {cl} as a white precipitate of AgCl": "{ag} を加えた：{cl} が白色の AgCl の沈殿として除かれる",

    // widget string (assets/js/widgets-r2-3.js)
    "Pressure doubled by halving the volume": "体積を半分にして圧力を 2 倍にした",

    // widget string (assets/js/widgets-r2-3.js)
    "Pressure halved by doubling the volume": "体積を 2 倍にして圧力を半分にした",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature raised to {T} K": "温度を {T} K に上げた",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature lowered to {T} K": "温度を {T} K に下げた",

    // widget string (assets/js/widgets-r2-3.js)
    "Catalyst present": "触媒あり",

    // widget string (assets/js/widgets-r2-3.js)
    "Adding a reactant: the system uses up some of it by making more products, so the position shifts to the right. K does not change.": "反応物を加えると、系はその一部を使って生成物をさらにつくるので、平衡の位置は右に移動します。K は変わりません。",

    // widget string (assets/js/widgets-r2-3.js)
    "Removing a product: the system makes more of it to replace some of what was removed, so the position shifts to the right. K does not change.": "生成物を取り除くと、系は取り除かれた分を補うために生成物をさらにつくるので、平衡の位置は右に移動します。K は変わりません。",

    // widget string (assets/js/widgets-r2-3.js)
    "Removing a reactant: the system makes more of it by turning products back into reactants, so the position shifts to the left. K does not change.": "反応物を取り除くと、系は生成物を反応物に戻して反応物をさらにつくるので、平衡の位置は左に移動します。K は変わりません。",

    // widget string (assets/js/widgets-r2-3.js)
    "There are {n} mol of gas on each side, so neither direction changes the pressure. The position does not move and K does not change. (All concentrations still change because the volume changed.)": "両辺とも気体は {n} mol なので、どちらに進んでも圧力は変わりません。平衡の位置は動かず、K も変わりません。（体積が変わったので、濃度はすべて変わります。）",

    // widget string (assets/js/widgets-r2-3.js)
    "Higher pressure favours the side with fewer gas molecules ({a} mol on the left, {b} mol on the right), because moving that way lowers the pressure. K does not change.": "高圧は気体分子の少ない側（左は {a} mol、右は {b} mol）に有利です。そちらへ進むと圧力が下がるからです。K は変わりません。",

    // widget string (assets/js/widgets-r2-3.js)
    "Lower pressure favours the side with more gas molecules ({a} mol on the left, {b} mol on the right), because moving that way raises the pressure. K does not change.": "低圧は気体分子の多い側（左は {a} mol、右は {b} mol）に有利です。そちらへ進むと圧力が上がるからです。K は変わりません。",

    // widget string (assets/js/widgets-r2-3.js)
    "Raising the temperature favours the endothermic direction, which absorbs heat. Here that is the backward reaction, so the position shifts left and K decreases.": "温度を上げると、熱を吸収する吸熱の向きが有利になります。ここでは逆反応なので、平衡の位置は左に移動し、K は小さくなります。",

    // widget string (assets/js/widgets-r2-3.js)
    "Raising the temperature favours the endothermic direction, which absorbs heat. Here that is the forward reaction, so the position shifts right and K increases.": "温度を上げると、熱を吸収する吸熱の向きが有利になります。ここでは正反応なので、平衡の位置は右に移動し、K は大きくなります。",

    // widget string (assets/js/widgets-r2-3.js)
    "Lowering the temperature favours the exothermic direction, which releases heat. Here that is the forward reaction, so the position shifts right and K increases.": "温度を下げると、熱を放出する発熱の向きが有利になります。ここでは正反応なので、平衡の位置は右に移動し、K は大きくなります。",

    // widget string (assets/js/widgets-r2-3.js)
    "Lowering the temperature favours the exothermic direction, which releases heat. Here that is the backward reaction, so the position shifts left and K decreases.": "温度を下げると、熱を放出する発熱の向きが有利になります。ここでは逆反応なので、平衡の位置は左に移動し、K は小さくなります。",

    // widget string (assets/js/widgets-r2-3.js)
    "A catalyst speeds up the forward and backward reactions by the same factor. The system is already at equilibrium, so nothing changes. After your next change, equilibrium is reached sooner.": "触媒は、正反応と逆反応を同じ倍率で速くします。系はすでに平衡にあるので、何も変わりません。次の変化を加えた後は、平衡に早く達します。",

    // widget string (assets/js/widgets-r2-3.js)
    "To the right (towards products). Net forward reaction until Q = K again.": "右へ（生成物の方向）。再び Q = K になるまで、正味の正反応が進む。",

    // widget string (assets/js/widgets-r2-3.js)
    "To the left (towards reactants). Net backward reaction until Q = K again.": "左へ（反応物の方向）。再び Q = K になるまで、正味の逆反応が進む。",

    // widget string (assets/js/widgets-r2-3.js)
    "No shift: the mixture is still at equilibrium.": "移動なし：混合物はまだ平衡にある。",

    // widget string (assets/js/widgets-r2-3.js)
    "{K} (unchanged)": "{K}（変化なし）",

    // widget string (assets/js/widgets-r2-3.js)
    "{a} → {b} at {T} K": "{a} → {b}（{T} K）",

    // widget string (assets/js/widgets-r2-3.js)
    "time →": "時間 →",

    // widget string (assets/js/widgets-r2-3.js)
    "H₂ + I₂ ⇌ 2HI, K = 50.0": "H₂ + I₂ ⇌ 2HI、K = 50.0",

    // widget string (assets/js/widgets-r2-3.js)
    "2SO₂ + O₂ ⇌ 2SO₃, K = 85": "2SO₂ + O₂ ⇌ 2SO₃、K = 85",

    // widget string (assets/js/widgets-r2-3.js)
    "N₂O₄ ⇌ 2NO₂, K = 4.6 × 10⁻³": "N₂O₄ ⇌ 2NO₂、K = 4.6 × 10⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "A scale of values on a powers-of-ten axis, with K marked above the line and Q marked below it. An arrow shows which way Q must move to reach K.": "10 のべき乗の軸上の値の目盛り。K は線の上に、Q は線の下に印がある。矢印は、Q が K に達するためにどちらへ動かなければならないかを示す。",

    // widget string (assets/js/widgets-r2-3.js)
    "Net reaction": "正味の反応",

    // widget string (assets/js/widgets-r2-3.js)
    "[{f}] / mol dm⁻³": "[{f}] / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "Q uses the concentrations right now, which need not be equilibrium values. K is fixed at this temperature.": "Q はいまの濃度で計算するので、平衡時の値とは限りません。この温度では K は一定です。",

    // widget string (assets/js/widgets-r2-3.js)
    "The mixture is at (or very close to) equilibrium. No net change.": "混合物は平衡（またはほぼ平衡）にあります。正味の変化はありません。",

    // widget string (assets/js/widgets-r2-3.js)
    "Net forward reaction: products form and reactants are used up, so Q rises until it equals K.": "正味の正反応：生成物ができて反応物が使われるので、Q は K に等しくなるまで大きくなります。",

    // widget string (assets/js/widgets-r2-3.js)
    "Net backward reaction: reactants re-form and products are used up, so Q falls until it equals K.": "正味の逆反応：反応物が再びでき、生成物が使われるので、Q は K に等しくなるまで小さくなります。",

    // widget string (assets/js/widgets-r2-3.js)
    "Q rises: net forward": "Q が大きくなる：正味の正反応",

    // widget string (assets/js/widgets-r2-3.js)
    "Q falls: net backward": "Q が小さくなる：正味の逆反応",

    // widget string (assets/js/widgets-r2-3.js)
    "Problem type": "問題の種類",

    // widget string (assets/js/widgets-r2-3.js)
    "Find K from equilibrium data": "平衡のデータから K を求める",

    // widget string (assets/js/widgets-r2-3.js)
    "Small K: find equilibrium concentrations": "K が小さいとき：平衡濃度を求める",

    // widget string (assets/js/widgets-r2-3.js)
    "Result": "結果",

    // widget string (assets/js/widgets-r2-3.js)
    "Check": "確認",

    // widget string (assets/js/widgets-r2-3.js)
    "Volume / dm³": "体積 / dm³",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial {f} / mol": "{f} の初めの量 / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium {f} / mol": "{f} の平衡時の量 / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "K": "K",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial [{f}] / mol dm⁻³": "[{f}] の初めの濃度 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "ICE table": "ICE 表",

    // widget string (assets/js/widgets-r2-3.js)
    "Type a volume greater than zero.": "0 より大きい体積を入力してください。",

    // widget string (assets/js/widgets-r2-3.js)
    "Type every amount as a number of moles, zero or more.": "すべての量を、0 以上の物質量 (mol) の数値で入力してください。",

    // widget string (assets/js/widgets-r2-3.js)
    "With these numbers some amount at equilibrium would be zero or negative. Check the data: the known amount cannot be bigger than the reactants allow.": "この数値では、平衡時のある量が 0 か負になってしまいます。データを確認してください。既知の量が、反応物から可能な量より大きくなることはありません。",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial / mol": "初め / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Change / mol": "変化 / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium / mol": "平衡時 / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium / mol dm⁻³": "平衡時 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "change in {f} = {a} − {b} = {c} mol": "{f} の変化 = {a} − {b} = {c} mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Use the coefficients to get every other change from this one. Then divide each equilibrium amount by the volume, {V} dm<sup>3</sup>.": "係数を使って、これをもとにほかのすべての変化を求めます。次に、平衡時の各量を体積 {V} dm<sup>3</sup> で割ります。",

    // widget string (assets/js/widgets-r2-3.js)
    "Here the total number of moles is the same on both sides, so the volume cancels: you would get the same K from the amounts in mol. Do not rely on this for other reactions.": "ここでは両辺の物質量の合計が同じなので、体積は約分されます。mol の量からでも同じ K が得られます。ほかの反応ではこれに頼らないでください。",

    // widget string (assets/js/widgets-r2-3.js)
    "The volume cancels for this reaction.": "この反応では、体積は約分される。",

    // widget string (assets/js/widgets-r2-3.js)
    "The volume does not cancel: you must use concentrations, not amounts.": "体積は約分されないので、物質量ではなく濃度を使わなければならない。",

    // widget string (assets/js/widgets-r2-3.js)
    "Type K as a positive number, for example 4.0e-6.": "K は正の数で入力してください。例：4.0e-6。",

    // widget string (assets/js/widgets-r2-3.js)
    "Type each initial concentration as a number greater than zero.": "はじめの濃度は、それぞれ 0 より大きい数で入力してください。",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial / mol dm⁻³": "初め / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "Change / mol dm⁻³": "変化 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "K is very small, so very little reacts: <i>x</i> is tiny compared with the initial concentrations. Assume each reactant concentration at equilibrium equals its initial value.": "K は非常に小さいので、ほとんど反応しません。<i>x</i> は、はじめの濃度にくらべてごく小さくなります。平衡時の各反応物の濃度は、はじめの値に等しいと仮定します。",

    // widget string (assets/js/widgets-r2-3.js)
    "Check: the reactants lose at most {p} % of their starting value, so the approximation is {v}. (Solving without the approximation gives <i>x</i> = {e}.)": "確認：反応物が減るのは、はじめの値の最大でも {p} % なので、近似は{v}（近似なしで解くと <i>x</i> = {e} です）。",

    // widget string (assets/js/widgets-r2-3.js)
    "justified": "妥当です",

    // widget string (assets/js/widgets-r2-3.js)
    "NOT justified": "妥当ではありません",

    // widget string (assets/js/widgets-r2-3.js)
    "Less than 5 % of the reactant is used up, so the approximation holds.": "使われる反応物は 5 % 未満なので、近似は成り立ちます。",

    // widget string (assets/js/widgets-r2-3.js)
    "More than 5 % of the reactant is used up, so the approximation is not safe here.": "使われる反応物は 5 % を超えるので、ここでは近似は安全ではありません。",

    // widget string (assets/js/widgets-r2-3.js)
    "Calculate": "計算する",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° from K": "K から ΔG° を求める",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG°": "ΔG°",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature": "温度",

    // widget string (assets/js/widgets-r2-3.js)
    "Graph of K on a powers-of-ten scale against ΔG° at the chosen temperature. K is 1 where ΔG° is zero; negative ΔG° gives K greater than 1.": "選んだ温度での、K（10 のべき乗の目盛り）と ΔG° のグラフ。ΔG° が 0 のとき K は 1。ΔG° が負なら K は 1 より大きい。",

    // widget string (assets/js/widgets-r2-3.js)
    "Type K as a positive number, for example 1.8e-5.": "K は正の数で入力してください。例：1.8e-5。",

    // widget string (assets/js/widgets-r2-3.js)
    "R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> is in joules, so ΔG° must be in J mol<sup>−1</sup>. T is in kelvin. “ln” is the natural logarithm, not log<sub>10</sub>.": "R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> はジュール単位なので、ΔG° は J mol<sup>−1</sup> にしなければなりません。T はケルビンです。「ln」は自然対数で、log<sub>10</sub> ではありません。",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° ≈ 0 and K ≈ 1: similar amounts of reactants and products.": "ΔG° ≈ 0 で K ≈ 1：反応物と生成物が同程度。",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° < 0 and K > 1: products are favoured at equilibrium.": "ΔG° < 0 で K > 1：平衡では生成物が有利。",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° > 0 and K < 1: reactants are favoured at equilibrium.": "ΔG° > 0 で K < 1：平衡では反応物が有利。",

    // widget string (assets/js/widgets-r2-3.js)
    "K (powers-of-ten scale)": "K（10 のべき乗の目盛り）",

    // widget string (assets/js/widgets-r2-3.js)
    "K = 1": "K = 1",

  }
});
