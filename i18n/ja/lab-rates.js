/* lab-rates — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-rates', {
  strings: {

    // page title (browser tab)
    "Lab 13 Investigating rates of reaction | IB Chem Lab": "実験 13 反応速度を調べる | IB Chem Lab",

    // Investigating rates of reaction > page header > p
    "Lab 13 · Reactivity 2.2": "実験 13 · Reactivity 2.2",

    // Investigating rates of reaction > page header > h1
    "Investigating rates of reaction": "反応速度を調べる",

    // Investigating rates of reaction > page header > span
    "How can we measure how fast a reaction goes, and what do changes in the rate tell us about the collisions between particles?": "反応がどれくらい速く進むかは、どうすれば測れるでしょうか。また、速度の変化から、粒子どうしの衝突について何がわかるでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 2.2.1 to 2.2.4. That part is SL and HL core. The parts marked Additional HL (orders from initial rates, and the Arrhenius plot, Reactivity 2.2.9 to 2.2.13) are hidden in “SL core only” mode. Tick each item when you can do it without help.": "この実験では、Reactivity 2.2.1〜2.2.4 の土台になる技能を練習します。この部分は SL と HL 共通の内容です。Additional HL の部分（初速度から求める反応次数と、アレニウスプロット。Reactivity 2.2.9〜2.2.13）は、「SL 共通のみ」モードでは表示されません。助けなしでできるようになった項目に、チェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "Plan a rate investigation: name the independent, dependent and controlled variables, and give real safety precautions.": "反応速度を調べる実験を計画する：独立変数、従属変数、制御変数を挙げ、実際に役立つ安全上の注意を示す。",

    // What you need to be able to do > checklist > span
    "Choose a property to follow (gas volume, mass lost, time for a cross to disappear) and say why it works for that reaction.": "追跡する性質（気体の体積、失われた質量、× 印が見えなくなるまでの時間）を選び、その反応でなぜそれが使えるかを述べる。",

    // What you need to be able to do > checklist > span
    "Record readings in a table with headings, units and the uncertainty of each instrument.": "読みを、見出し・単位・各器具の不確かさをつけた表に記録する。",

    // What you need to be able to do > checklist > span
    "Plot volume (or mass lost) against time and draw a smooth curve of best fit.": "体積（または失われた質量）を時間に対してプロットし、最もよく合うなめらかな曲線を引く。",

    // What you need to be able to do > checklist > span
    "Find the rate at a given time, and the initial rate, from the gradient of a tangent, and give its unit.": "接線の傾きから、ある時刻での反応速度と初速度を求め、その単位を示す。",

    // What you need to be able to do > checklist > span
    "Compare runs that differ in concentration, temperature or surface area, and explain each result with collision theory.": "濃度、温度、表面積が異なる実験を比べ、それぞれの結果を衝突理論で説明する。",

    // What you need to be able to do > checklist > span
    "Work out percentage uncertainties and a percentage error, and say whether random error can explain a difference.": "百分率の不確かさと百分率誤差を求め、偶然誤差で違いを説明できるかどうかを述べる。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in a rate experiment, say which way each moves the result, and suggest improvements.": "反応速度の実験での偶然誤差と系統誤差を見分け、それぞれが結果をどちらの向きにずらすかを述べ、改善策を示す。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use initial rates from experiments that change one concentration at a time to find an order of reaction.": "濃度を 1 つずつ変えた実験の初速度から、反応次数を求める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Plot ln(1/<i>t</i>) (or ln <i>k</i>) against 1/<i>T</i> and use the gradient, −<i>E</i><sub>a</sub>/<i>R</i>, to find the activation energy.": "ln(1/<i>t</i>)（または ln <i>k</i>）を 1/<i>T</i> に対してプロットし、傾き −<i>E</i><sub>a</sub>/<i>R</i> から活性化エネルギーを求める。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背景の化学",

    // The chemistry behind it > p
    "The <dfn data-def=\"The change in concentration of a particular reactant or product per unit time.\">rate of reaction</dfn> is the change in concentration of a reactant or product per unit time. You rarely measure concentration directly. Instead you follow a property that changes as the reaction goes on, and use it as a measure of the rate. This lab uses three.": "<dfn data-def=\"特定の反応物または生成物の濃度が、単位時間あたりに変化する量。\">反応速度 <span class=\"en-term\">(rate of reaction)</span></dfn>とは、反応物または生成物の濃度が単位時間あたりに変化する量です。濃度を直接測ることはあまりありません。代わりに、反応が進むにつれて変化する性質を追跡し、それを速度の目安として使います。この実験では 3 つの方法を使います。",

    // The chemistry behind it > data-def attribute
    "The change in concentration of a particular reactant or product per unit time.": "特定の反応物または生成物の濃度が、単位時間あたりに変化する量。",

    // The chemistry behind it > table > caption
    "Two reactions and what is measured": "2 つの反応と、測定するもの",

    // The chemistry behind it > table > th
    "Reaction": "反応",

    // The chemistry behind it > table > th
    "Property followed": "追跡する性質",

    // The chemistry behind it > table > th
    "Why it works": "使える理由",

    // The chemistry behind it > table > td
    "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>": "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>",

    // The chemistry behind it > table > td
    "volume of CO<sub>2</sub> in a gas syringe": "気体用シリンジで測る CO<sub>2</sub> の体積",

    // The chemistry behind it > table > td
    "one gas is made, and it is not very soluble, so the volume grows as the reaction goes": "気体が 1 種類できて、あまり溶けないので、反応が進むにつれて体積が増えるから",

    // The chemistry behind it > table > td
    "(same reaction)": "（同じ反応）",

    // The chemistry behind it > table > td
    "mass lost from an open flask on a balance": "電子てんびんにのせた開放フラスコからの失われた質量",

    // The chemistry behind it > table > td
    "CO<sub>2</sub> escapes, so the mass falls (a cotton wool plug stops acid spray escaping)": "CO<sub>2</sub> が逃げるので質量が減る（脱脂綿の栓は、酸のしぶきが逃げるのを防ぐ）",

    // The chemistry behind it > table > td
    "<span class=\"chem\">Na2S2O3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + S(s) + SO2(g) + H2O(l)</span>": "<span class=\"chem\">Na2S2O3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + S(s) + SO2(g) + H2O(l)</span>",

    // The chemistry behind it > table > td
    "time for a cross under the flask to disappear": "フラスコの下の × 印が見えなくなるまでの時間",

    // The chemistry behind it > table > td
    "fine sulfur makes the mixture cloudy; the same amount of sulfur hides the cross each time": "細かい硫黄で混合物が濁る。× 印を隠す硫黄の量は、毎回同じだから",

    // The chemistry behind it > p
    "A rate from gas volume is in <span class=\"unit\">cm3 s-1</span> and from mass loss in <span class=\"unit\">g s-1</span>. These are proportional to the rate in <span class=\"unit\">mol dm-3 s-1</span>, so they are fine for comparing runs. In the clock reaction the same amount of reaction (the same cloudiness) has happened when the cross vanishes, so the average rate is proportional to 1/<i>t</i>. This is only a measure of the rate, not a rate in mol dm<sup>−3</sup> s<sup>−1</sup>.": "気体の体積から求めた速度の単位は <span class=\"unit\">cm3 s-1</span>、失われた質量から求めた速度の単位は <span class=\"unit\">g s-1</span> です。これらは <span class=\"unit\">mol dm-3 s-1</span> で表した反応速度に比例するので、実験どうしを比べるには十分です。時計反応では、× 印が消えたとき、同じ量の反応（同じ濁り）が起こっています。そのため平均の速さは 1/<i>t</i> に比例します。これはあくまで速度の目安であり、mol dm<sup>−3</sup> s<sup>−1</sup> で表した反応速度ではありません。",

    // The chemistry behind it > h3
    "Average rate, rate at an instant, initial rate": "平均の速度、瞬間の速度、初速度",

    // The chemistry behind it > li
    "The <b>average rate</b> over an interval is the change in the measured property divided by the time: the gradient of a chord joining two points on the curve.": "ある区間の<b>平均の速度</b>は、測定した性質の変化をその時間で割ったものです。曲線上の 2 点を結ぶ弦の傾きにあたります。",

    // The chemistry behind it > li
    "The <b>rate at time <i>t</i></b> is the gradient of the <dfn data-def=\"A straight line that touches a curve at one point and has the same direction as the curve there.\">tangent</dfn> to the curve at that time.": "<b>時刻 <i>t</i> での速度</b>は、その時刻での曲線の<dfn data-def=\"曲線に 1 点だけで接し、その点で曲線と同じ向きをもつ直線。\">接線 <span class=\"en-term\">(tangent)</span></dfn>の傾きです。",

    // The chemistry behind it > data-def attribute
    "A straight line that touches a curve at one point and has the same direction as the curve there.": "曲線に 1 点だけで接し、その点で曲線と同じ向きをもつ直線。",

    // The chemistry behind it > li
    "The <b>initial rate</b> is the gradient of the tangent at <i>t</i> = 0, when every concentration is known exactly. It is what you use to compare experiments.": "<b>初速度</b>は、<i>t</i> = 0 での接線の傾きです。このとき、すべての濃度が正確にわかっています。実験どうしを比べるときに使うのは、この初速度です。",

    // The chemistry behind it > h3
    "Collision theory in this lab": "この実験での衝突理論",

    // The chemistry behind it > p
    "Particles react when they collide with enough energy (at least the <dfn data-def=\"The minimum energy that colliding particles must have for the collision to lead to a reaction.\">activation energy</dfn>, <i>E</i><sub>a</sub>) and with a suitable orientation. Each factor you change affects either how often particles collide or what fraction of the collisions are successful.": "粒子が反応するのは、十分なエネルギー（少なくとも<dfn data-def=\"衝突する粒子が、反応につながる衝突を起こすために必要な最小のエネルギー。\">活性化エネルギー <span class=\"en-term\">(activation energy)</span></dfn>、<i>E</i><sub>a</sub>）をもち、適切な向きで衝突したときです。変える条件は、粒子が衝突する頻度か、衝突のうち反応につながる割合のどちらかに影響します。",

    // The chemistry behind it > data-def attribute
    "The minimum energy that colliding particles must have for the collision to lead to a reaction.": "衝突する粒子が、反応につながる衝突を起こすために必要な最小のエネルギー。",

    // The chemistry behind it > table > caption
    "Factors, collision theory and what you will see": "条件、衝突理論、グラフに見えること",

    // The chemistry behind it > table > th
    "You change": "変えるもの",

    // The chemistry behind it > table > th
    "Effect on the particles": "粒子への影響",

    // The chemistry behind it > table > th
    "In the graph": "グラフでは",

    // The chemistry behind it > table > th
    "Concentration of HCl": "HCl の濃度",

    // The chemistry behind it > table > td
    "More H<sup>+</sup> ions in each cm<sup>3</sup>, so more frequent collisions with the surface of the solid. The fraction of collisions with energy of at least <i>E</i><sub>a</sub> is unchanged.": "1 cm<sup>3</sup> あたりの H<sup>+</sup> イオンが増えるので、固体の表面との衝突がより頻繁になる。<i>E</i><sub>a</sub> 以上のエネルギーをもつ衝突の割合は変わらない。",

    // The chemistry behind it > table > td
    "Steeper at the start. Same final volume (CaCO<sub>3</sub> is limiting).": "最初の傾きが急になる。最終的な体積は同じ（CaCO<sub>3</sub> が制限反応物）。",

    // The chemistry behind it > table > th
    "Surface area of CaCO<sub>3</sub>": "CaCO<sub>3</sub> の表面積",

    // The chemistry behind it > table > td
    "More CaCO<sub>3</sub> particles exposed to the acid, so more collisions per second. Same fraction successful.": "酸にふれる CaCO<sub>3</sub> の粒子が増えるので、1 秒あたりの衝突が増える。反応につながる割合は同じ。",

    // The chemistry behind it > table > td
    "Much steeper at the start. Same final volume.": "最初の傾きがずっと急になる。最終的な体積は同じ。",

    // The chemistry behind it > table > th
    "Temperature": "温度",

    // The chemistry behind it > table > td
    "Particles move faster, so collisions are a little more frequent. The main effect is that a much larger fraction of collisions have energy of at least <i>E</i><sub>a</sub>.": "粒子が速く動くので、衝突の頻度は少し増える。主な効果は、<i>E</i><sub>a</sub> 以上のエネルギーをもつ衝突の割合が、ずっと大きくなることである。",

    // The chemistry behind it > table > td
    "Steeper at the start. Same final volume.": "最初の傾きが急になる。最終的な体積は同じ。",

    // The chemistry behind it > p
    "The full story is on the topic page: <a href=\"../topics/r2-2.html#rate\">rate and tangents</a>, <a href=\"../topics/r2-2.html#collisions\">collision theory</a>, <a href=\"../topics/r2-2.html#factors\">factors that change the rate</a> and <a href=\"../topics/r2-2.html#maxwell-boltzmann\">activation energy and the Maxwell–Boltzmann distribution</a>.": "くわしい説明は単元のページにあります：<a href=\"../topics/r2-2.html#rate\">反応速度と接線</a>、<a href=\"../topics/r2-2.html#collisions\">衝突理論</a>、<a href=\"../topics/r2-2.html#factors\">反応速度を変える条件</a>、<a href=\"../topics/r2-2.html#maxwell-boltzmann\">活性化エネルギーとマクスウェル・ボルツマン分布</a>。",

    // The chemistry behind it > Additional HL > h3
    "Additional HL: rate equations and the Arrhenius equation": "Additional HL：速度式とアレニウスの式",

    // The chemistry behind it > Additional HL > p
    "The <dfn data-def=\"The exponent to which the concentration of a reactant is raised in the rate equation.\">order</dfn> with respect to a reactant is found from experiments, not from the balanced equation. In the initial-rates method you change one starting concentration at a time and compare the initial rates. If doubling a concentration doubles the rate, the order is 1. If it multiplies the rate by 4, the order is 2. If it does nothing, the order is 0.": "反応物についての<dfn data-def=\"速度式で、その反応物の濃度にかかっている指数。\">反応次数 <span class=\"en-term\">(order)</span></dfn>は、つり合った反応式からではなく、実験から求めます。初速度法では、はじめの濃度を 1 つずつ変えて、初速度を比べます。濃度を 2 倍にして速度が 2 倍になれば、反応次数は 1 です。4 倍になれば 2 です。変わらなければ 0 です。",

    // The chemistry behind it > Additional HL > data-def attribute
    "The exponent to which the concentration of a reactant is raised in the rate equation.": "速度式で、その反応物の濃度にかかっている指数。",

    // The chemistry behind it > Additional HL > p
    "The rate constant <i>k</i> depends on temperature. The Arrhenius equation, <i>k</i> = <i>A</i>e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup>, has a straight-line form that you plot.": "速度定数 <i>k</i> は温度によって変わります。アレニウスの式 <i>k</i> = <i>A</i>e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup> には、プロットして使える直線の形があります。",

    // The chemistry behind it > equation > Additional HL > maths line
    "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>": "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>",

    // The chemistry behind it > equation > Additional HL > dt
    "gradient": "傾き",

    // The chemistry behind it > equation > Additional HL > dd
    "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span> (a graph of ln <i>k</i> against 1/<i>T</i>)": "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span>（ln <i>k</i> を 1/<i>T</i> に対してプロットしたグラフ）",

    // The chemistry behind it > equation > Additional HL > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "気体定数、8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // The chemistry behind it > equation > Additional HL > dd
    "temperature <span class=\"unit\">K</span>": "温度 <span class=\"unit\">K</span>",

    // The chemistry behind it > data booklet note > Additional HL > p
    "The data booklet gives the Arrhenius equation and its logarithmic (straight-line) form, and the gas constant <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>. Check your own copy. You need to know how to use them, not to memorize them.": "データ集には、アレニウスの式とその対数形（直線の形）、気体定数 <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span> がのっています。自分のデータ集で確かめましょう。覚える必要はなく、使い方を知っていれば十分です。",

    // The chemistry behind it > Additional HL > p
    "In the clock reaction the same amount of reaction happens in the time <i>t</i>, so the rate constant is proportional to 1/<i>t</i>. A graph of ln(1/<i>t</i>) against 1/<i>T</i> therefore has the same gradient, −<i>E</i><sub>a</sub>/<i>R</i>, as a graph of ln <i>k</i>. See <a href=\"../topics/r2-2h.html#rate-equations\">rate equations</a>, <a href=\"../topics/r2-2h.html#orders\">orders</a> and <a href=\"../topics/r2-2h.html#arrhenius\">the Arrhenius equation</a>.": "時計反応では、時間 <i>t</i> のあいだに同じ量の反応が起こるので、速度定数は 1/<i>t</i> に比例します。そのため、ln(1/<i>t</i>) を 1/<i>T</i> に対してプロットしたグラフは、ln <i>k</i> のグラフと同じ傾き −<i>E</i><sub>a</sub>/<i>R</i> をもちます。<a href=\"../topics/r2-2h.html#rate-equations\">速度式</a>、<a href=\"../topics/r2-2h.html#orders\">反応次数</a>、<a href=\"../topics/r2-2h.html#arrhenius\">アレニウスの式</a>を見てください。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、変数、安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to measure how the rate of a reaction depends on the concentration of a reactant, the temperature and the surface area of a solid, and to explain the results with collision theory. These are typical school practicals; your teacher may use a different set.": "<strong>目的：</strong>反応速度が、反応物の濃度、温度、固体の表面積によってどう変わるかを測り、結果を衝突理論で説明すること。これらは学校でよく行う実験です。先生が別の組み合わせを使うこともあります。",

    // Aim, variables and safety > table > caption
    "Variables: marble chips and hydrochloric acid": "変数：大理石の小片と塩酸",

    // Aim, variables and safety > table > th
    "Type": "種類",

    // Aim, variables and safety > table > th
    "Variable": "変数",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "測り方、または同じに保つ方法",

    // Aim, variables and safety > table > th
    "Independent": "独立変数",

    // Aim, variables and safety > table > td
    "one of: [HCl], temperature, form of CaCO<sub>3</sub>": "次のうち 1 つ：[HCl]、温度、CaCO<sub>3</sub> の形",

    // Aim, variables and safety > table > td
    "change one at a time: 0.50 to 2.00 <span class=\"unit\">mol dm-3</span>; 20 to 50 °C; large chips, small chips, powder": "1 つずつ変える：0.50〜2.00 <span class=\"unit\">mol dm-3</span>、20〜50 °C、大きな小片・小さな小片・粉末",

    // Aim, variables and safety > table > th
    "Dependent": "従属変数",

    // Aim, variables and safety > table > td
    "volume of CO<sub>2</sub> (or mass lost) against time": "時間に対する CO<sub>2</sub> の体積（または失われた質量）",

    // Aim, variables and safety > table > td
    "gas syringe (±0.5 <span class=\"unit\">cm3</span>) or balance (±0.01 g), and a stopwatch": "気体用シリンジ（±0.5 <span class=\"unit\">cm3</span>）または電子てんびん（±0.01 g）と、ストップウォッチ",

    // Aim, variables and safety > table > th
    "Controlled": "制御変数",

    // Aim, variables and safety > table > td
    "mass of CaCO<sub>3</sub>": "CaCO<sub>3</sub> の質量",

    // Aim, variables and safety > table > td
    "0.250 g each time, on the same balance": "毎回 0.250 g、同じ電子てんびんではかる",

    // Aim, variables and safety > table > td
    "volume of acid": "酸の体積",

    // Aim, variables and safety > table > td
    "50.0 <span class=\"unit\">cm3</span> in a measuring cylinder; acid is in excess, so the final volume is the same": "メスシリンダーで 50.0 <span class=\"unit\">cm3</span>。酸は過剰なので、最終的な体積は同じになる",

    // Aim, variables and safety > table > td
    "the other two factors": "ほかの 2 つの条件",

    // Aim, variables and safety > table > td
    "for example, when changing [HCl], keep 20 °C and the same chips": "例：[HCl] を変えるときは、20 °C と同じ小片を保つ",

    // Aim, variables and safety > table > td
    "same apparatus and same observer": "同じ器具と同じ観察者",

    // Aim, variables and safety > table > td
    "same flask, syringe and bung; the same person reads and times": "同じフラスコ、シリンジ、ゴム栓。読む人と時間をはかる人も同じ",

    // Aim, variables and safety > table > caption
    "Variables: sodium thiosulfate and hydrochloric acid": "変数：チオ硫酸ナトリウムと塩酸",

    // Aim, variables and safety > table > td
    "volume (so concentration) of thiosulfate, or temperature": "チオ硫酸ナトリウムの体積（つまり濃度）、または温度",

    // Aim, variables and safety > table > td
    "10 to 50 <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>, made up to 50.0 <span class=\"unit\">cm3</span> with water; 20 to 50 °C": "0.100 <span class=\"unit\">mol dm-3</span> の Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> を 10〜50 <span class=\"unit\">cm3</span>、水を加えて 50.0 <span class=\"unit\">cm3</span> にする。20〜50 °C",

    // Aim, variables and safety > table > td
    "time, <i>t</i>, for the cross to disappear": "× 印が見えなくなるまでの時間 <i>t</i>",

    // Aim, variables and safety > table > td
    "stopwatch; the rate is judged from 1/<i>t</i>": "ストップウォッチ。速度は 1/<i>t</i> から判断する",

    // Aim, variables and safety > table > td
    "total volume, and the acid added": "全体の体積と、加える酸",

    // Aim, variables and safety > table > td
    "always 50.0 <span class=\"unit\">cm3</span> of solution and 5.0 <span class=\"unit\">cm3</span> of 1.0 <span class=\"unit\">mol dm-3</span> HCl": "溶液は常に 50.0 <span class=\"unit\">cm3</span>、1.0 <span class=\"unit\">mol dm-3</span> の HCl は 5.0 <span class=\"unit\">cm3</span>",

    // Aim, variables and safety > table > td
    "the cross, the flask and the observer": "× 印、フラスコ、観察者",

    // Aim, variables and safety > table > td
    "same paper, same flask, same person, same lighting, looking from directly above": "同じ紙、同じフラスコ、同じ人、同じ明るさ、真上から見る",

    // Aim, variables and safety > h3
    "Equipment": "器具",

    // Aim, variables and safety > li
    "Conical flask (100 or 250 <span class=\"unit\">cm3</span>), one-hole bung and 100 <span class=\"unit\">cm3</span> gas syringe (or a balance reading to 0.01 g and cotton wool), and a balance reading to 0.001 g to weigh the CaCO<sub>3</sub>": "三角フラスコ（100 または 250 <span class=\"unit\">cm3</span>）、穴が 1 つのゴム栓と 100 <span class=\"unit\">cm3</span> の気体用シリンジ（または 0.01 g まで読める電子てんびんと脱脂綿）、CaCO<sub>3</sub> をはかるための 0.001 g まで読める電子てんびん",

    // Aim, variables and safety > li
    "Marble chips (large and small) and powdered CaCO<sub>3</sub>; hydrochloric acid, 0.50 to 2.00 <span class=\"unit\">mol dm-3</span>": "大理石の小片（大・小）と粉末の CaCO<sub>3</sub>、塩酸 0.50〜2.00 <span class=\"unit\">mol dm-3</span>",

    // Aim, variables and safety > li
    "0.100 <span class=\"unit\">mol dm-3</span> sodium thiosulfate solution, 1.0 <span class=\"unit\">mol dm-3</span> hydrochloric acid, paper with a black cross": "0.100 <span class=\"unit\">mol dm-3</span> のチオ硫酸ナトリウム水溶液、1.0 <span class=\"unit\">mol dm-3</span> の塩酸、黒い × 印を書いた紙",

    // Aim, variables and safety > li
    "Measuring cylinders, water bath, thermometer (±0.5 °C) or temperature probe, stopwatch": "メスシリンダー、水浴、温度計（±0.5 °C）または温度プローブ、ストップウォッチ",

    // Aim, variables and safety > p
    "Wear eye protection. Hydrochloric acid at 1 to 2 <span class=\"unit\">mol dm-3</span> irritates the skin and eyes: wipe up spills at once and rinse splashes with plenty of water. The reaction of thiosulfate with acid gives off sulfur dioxide, a toxic gas that can trigger asthma. Use only the small volumes in the method, work in a well-ventilated room or fume cupboard, keep your face away from the flask, and put the finished mixtures in the waste container your teacher gives you (the sulfur does not dissolve and can block a sink). Fit the bung quickly and keep the gas syringe plunger moving freely; a stuck plunger can pop the bung out or crack the glass. Warm water baths (up to 50 °C here) can scald, so hold flasks with a cloth or tongs, and never heat the acid directly in a flame.": "保護めがねをかけます。1〜2 <span class=\"unit\">mol dm-3</span> の塩酸は皮膚や目を刺激します。こぼしたらすぐにふき取り、はねたら大量の水で洗い流します。チオ硫酸塩と酸の反応では二酸化硫黄が出ます。これは有毒な気体で、ぜんそくの発作を起こすことがあります。方法にある少量だけを使い、換気のよい部屋かドラフトチャンバーで作業し、フラスコに顔を近づけないようにします。使い終わった混合物は、先生が指示する廃液容器に入れます（硫黄は溶けず、流しをつまらせることがあります）。ゴム栓はすばやくはめ、気体用シリンジのピストンが自由に動くようにしておきます。ピストンが動かなくなると、ゴム栓が抜けたりガラスが割れたりすることがあります。温水の水浴（ここでは最高 50 °C）はやけどのおそれがあるので、フラスコは布かトングでつかみ、酸を直接炎で加熱してはいけません。",

    // Method > h2
    // widget string (assets/js/widgets-lab-rates.js)
    "Method": "方法",

    // Method > h3
    "A. Gas syringe: marble chips and hydrochloric acid": "A. 気体用シリンジ：大理石の小片と塩酸",

    // Method > li
    "Set up the flask, bung and gas syringe. Check for leaks: seal the flask, push the plunger in a little and release it. It should spring back. <em>Why:</em> gas that leaks is never measured.": "フラスコ、ゴム栓、気体用シリンジを組み立てます。漏れがないか確かめます。フラスコを密閉し、ピストンを少し押し込んで離します。ピストンが戻ってくれば正常です。<em>理由：</em>漏れた気体は測定できないからです。",

    // Method > li
    "Weigh 0.250 g of CaCO<sub>3</sub> on a balance that reads to 0.001 g. <em>Why:</em> the same mass gives the same total volume of gas, so differences are due to the rate.": "CaCO<sub>3</sub> 0.250 g を、0.001 g まで読める電子てんびんではかります。<em>理由：</em>質量が同じなら気体の全体積も同じなので、結果の違いは反応速度によるものになるからです。",

    // Method > li
    "Measure 50.0 <span class=\"unit\">cm3</span> of hydrochloric acid into the flask. For the temperature runs, warm the acid in a water bath and check it with a thermometer before you start. <em>Why:</em> the starting temperature must be known and steady.": "塩酸 50.0 <span class=\"unit\">cm3</span> をはかり取ってフラスコに入れます。温度を変える実験では、水浴で酸を温め、始める前に温度計で確かめます。<em>理由：</em>はじめの温度がわかっていて、一定でなければならないからです。",

    // Method > li
    "Add the CaCO<sub>3</sub>, fit the bung at once and start the stopwatch. <em>Why:</em> the reaction starts on contact, so every second spent fitting the bung is gas not measured.": "CaCO<sub>3</sub> を加え、すぐにゴム栓をして、ストップウォッチを押します。<em>理由：</em>反応は接触したときに始まるので、栓をするのにかかった 1 秒ごとに、測れない気体が出ていくからです。",

    // Method > li
    "Read the syringe every 10 s (every 5 s or less for powder) until the volume stops rising. <em>Why:</em> the curve must have enough points to show its shape and where it flattens.": "体積が増えなくなるまで、10 秒ごとにシリンジを読みます（粉末では 5 秒ごと、またはもっと短く）。<em>理由：</em>曲線の形と、平らになる位置がわかるだけの点が必要だからです。",

    // Method > li
    "Repeat, changing one thing: the acid concentration (0.50, 1.00, 1.50, 2.00 <span class=\"unit\">mol dm-3</span>), the temperature, or the form of CaCO<sub>3</sub>.": "条件を 1 つだけ変えて、くり返します：酸の濃度（0.50、1.00、1.50、2.00 <span class=\"unit\">mol dm-3</span>）、温度、または CaCO<sub>3</sub> の形。",

    // Method > h3
    "B. Balance: mass lost": "B. 電子てんびん：失われた質量",

    // Method > li
    "Place the flask with the acid on the balance with a loose cotton wool plug in the neck. Add the CaCO<sub>3</sub> and plug the flask. <em>Why:</em> cotton wool lets CO<sub>2</sub> out but keeps acid spray in.": "酸を入れたフラスコを電子てんびんにのせ、口にゆるく脱脂綿の栓をします。CaCO<sub>3</sub> を加えて栓をします。<em>理由：</em>脱脂綿は CO<sub>2</sub> を通しますが、酸のしぶきは外に出さないからです。",

    // Method > li
    "Press the balance to zero (or note the reading), start the stopwatch and record the mass at fixed intervals. The mass lost is the first reading minus the later ones.": "電子てんびんをゼロにして（または表示を控えて）ストップウォッチを押し、決まった間隔で質量を記録します。失われた質量は、最初の読みから後の読みを引いたものです。",

    // Method > h3
    "C. Disappearing cross: sodium thiosulfate and hydrochloric acid": "C. 消える × 印：チオ硫酸ナトリウムと塩酸",

    // Method > li
    "Put the flask on the paper cross. Measure <i>V</i> <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> sodium thiosulfate into it and add water to make 50.0 <span class=\"unit\">cm3</span>. <em>Why:</em> the total volume is fixed, so the volume of thiosulfate stands for its concentration.": "フラスコを × 印を書いた紙の上に置きます。0.100 <span class=\"unit\">mol dm-3</span> のチオ硫酸ナトリウムを <i>V</i> <span class=\"unit\">cm3</span> はかってフラスコに入れ、水を加えて 50.0 <span class=\"unit\">cm3</span> にします。<em>理由：</em>全体の体積が一定なので、チオ硫酸ナトリウムの体積がその濃度を表すからです。",

    // Method > li
    "For temperature runs, bring the flask to the chosen temperature in a water bath and record it.": "温度を変える実験では、水浴でフラスコを決めた温度にして、その温度を記録します。",

    // Method > li
    "Add 5.0 <span class=\"unit\">cm3</span> of 1.0 <span class=\"unit\">mol dm-3</span> hydrochloric acid, swirl once and start the stopwatch together.": "1.0 <span class=\"unit\">mol dm-3</span> の塩酸 5.0 <span class=\"unit\">cm3</span> を加え、1 回だけ混ぜて、同時にストップウォッチを押します。",

    // Method > li
    "Look straight down through the mixture. Stop the stopwatch when the cross can no longer be seen. <em>Why:</em> by then the same amount of sulfur has formed each time, so 1/<i>t</i> is a measure of the rate.": "混合物をまっすぐ真上から見ます。× 印が見えなくなったらストップウォッチを止めます。<em>理由：</em>そのときには毎回同じ量の硫黄ができているので、1/<i>t</i> が速度の目安になるからです。",

    // Method > li
    "Repeat each condition, and take a mean of the times that agree.": "各条件でくり返し、値が合った時間の平均をとります。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "実験をする",

    // Run the experiment > p
    "Choose the conditions, then press Start. The stopwatch runs faster than real time. Readings go into the table and the graph. Every new run gives slightly different data, just as in a real lab: the model has a different small random error and some systematic effects each time.": "条件を選んで、スタートを押します。ストップウォッチは実際より速く進みます。読みは表とグラフに入ります。新しく実験するたびに、実際の実験室と同じで、データが少しずつ違います。モデルでは、そのつど小さな偶然誤差と、いくつかの系統的な影響が変わります。",

    // Run the experiment > widget > data-title attribute
    "Marble chips and hydrochloric acid": "大理石の小片と塩酸",

    // Run the experiment > widget > figcaption
    "Choose a method, the acid concentration, the temperature and the form of CaCO₃, then Start. Use “Show best-fit curve” and “Show tangent”, and move the slider: the gradient is worked out from the triangle on the graph. “Log the initial rate” stores the tangent at 0 s, and the lower graph plots the logged runs. The model hides its true initial rate until you press the reveal button. In the model the gas is read at room temperature, and some of it is lost before the bung is on and some stays dissolved, as in a real syringe.": "方法、酸の濃度、温度、CaCO₃ の形を選んで、スタートを押します。「最もよく合う曲線を表示」と「接線を表示」を使い、スライダーを動かします。傾きは、グラフ上の三角形から計算されます。「初速度を記録」を押すと 0 秒での接線が保存され、下のグラフには記録した実験がプロットされます。モデルの本当の初速度は、答えを表示するボタンを押すまで隠れています。モデルでは、気体は室温で読み取ります。実際のシリンジと同じで、ゴム栓をする前に一部が失われ、一部は溶けたままになります。",

    // Run the experiment > h3
    "Runs to try": "試してみる実験",

    // Run the experiment > li
    "1.00 <span class=\"unit\">mol dm-3</span>, 20 °C, large chips, gas syringe. Draw the best-fit curve and a tangent at 0 s and at 100 s. Why are the two gradients different?": "1.00 <span class=\"unit\">mol dm-3</span>、20 °C、大きな小片、気体用シリンジ。最もよく合う曲線を描き、0 秒と 100 秒で接線を引きます。2 つの傾きが違うのはなぜでしょうか。",

    // Run the experiment > li
    "Repeat at 0.50, 1.50 and 2.00 <span class=\"unit\">mol dm-3</span>, logging each initial rate. Compare the final volumes, then compare the initial rates with the concentrations. How many times faster is 2.00 than 0.50?": "0.50、1.50、2.00 <span class=\"unit\">mol dm-3</span> でくり返し、それぞれの初速度を記録します。最終的な体積をくらべてから、初速度と濃度をくらべます。2.00 は 0.50 の何倍速いでしょうか。",

    // Run the experiment > li
    "Change to small chips, then powder (use a shorter reading interval). What happens to the shape of the curve and to the final volume?": "小さな小片、次に粉末に変えます（読む間隔は短くします）。曲線の形と最終的な体積はどうなるでしょうか。",

    // Run the experiment > li
    "Change the temperature to 30, 40 and 50 °C. Does a rise of 10 °C always change the rate by the same factor?": "温度を 30、40、50 °C に変えます。10 °C 上がるたびに、反応速度はいつも同じ倍率で変わるでしょうか。",

    // Run the experiment > li
    "Switch to the balance. How many different values does the mass lost take? Why is the gradient less certain than with the syringe?": "電子てんびんに切り替えます。失われた質量は、何通りの値をとるでしょうか。シリンジのときより傾きが不確かになるのはなぜでしょうか。",

    // Run the experiment > widget > data-title attribute
    "Sodium thiosulfate and hydrochloric acid: disappearing cross": "チオ硫酸ナトリウムと塩酸：消える × 印",

    // Run the experiment > widget > figcaption
    "Choose the volume of thiosulfate and the temperature, then add the acid. When the cross vanishes the time goes into the table. Plot 1/<i>t</i> against concentration for one temperature and add the line of best fit. Each new batch has a slightly different set of hidden constants. The model judges the end point with about 4 % random scatter and lets the mixture cool a little during the run.": "チオ硫酸ナトリウムの体積と温度を選んで、酸を加えます。× 印が見えなくなると、その時間が表に入ります。1 つの温度について 1/<i>t</i> を濃度に対してプロットし、最もよく合う直線を加えます。新しい組（バッチ）ごとに、隠れた定数が少しずつ違います。モデルは、終点を約 4 % の偶然のばらつきで判断し、実験中に混合物を少し冷まします。",

    // Run the experiment > key idea > p
    "Rate and time are inverse: a faster reaction takes a shorter time. In a clock experiment plot 1/<i>t</i> (or compare ratios of 1/<i>t</i>), not <i>t</i>. A straight line through the origin for 1/<i>t</i> against concentration shows the rate is proportional to the concentration.": "速度と時間は逆の関係にあります。速い反応ほど時間が短くなります。時計反応の実験では、<i>t</i> ではなく 1/<i>t</i> をプロットします（または 1/<i>t</i> の比をくらべます）。1/<i>t</i> を濃度に対してプロットしたグラフが原点を通る直線なら、速度は濃度に比例していることがわかります。",

    // Run the experiment > Additional HL > h3
    "Additional HL: a temperature series": "Additional HL：温度を変えた一連の実験",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Arrhenius plot from the clock reaction": "時計反応からのアレニウスプロット",

    // Run the experiment > widget > Additional HL > figcaption
    "Each run gives a time at a different temperature. The table converts it to 1/<i>T</i> and ln(1/<i>t</i>). Add the line of best fit, then calculate <i>E</i><sub>a</sub> = −gradient × <i>R</i> before you compare with the model. Try the narrow temperature range: why is the result less reliable?": "実験のたびに、異なる温度での時間が得られます。表はそれを 1/<i>T</i> と ln(1/<i>t</i>) に変換します。最もよく合う直線を加え、モデルの値とくらべる前に <i>E</i><sub>a</sub> = −傾き × <i>R</i> を計算しましょう。温度の範囲をせまくしてみましょう。結果が信頼しにくくなるのはなぜでしょうか。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "データを処理する",

    // Processing the data > p
    "On a volume–time graph the curve is steepest at the start and becomes flat when the limiting reactant (here CaCO<sub>3</sub>) is used up. Draw a smooth curve through the points, not a join-the-dots line. To find a rate at one time, draw a tangent, make it long, pick two points <em>on the line</em> that are far apart, and divide the change in <i>y</i> by the change in <i>x</i>.": "体積と時間のグラフでは、曲線は最初がいちばん急で、制限反応物（ここでは CaCO<sub>3</sub>）が使い切られると平らになります。点を直線でつなぐのではなく、点を通るなめらかな曲線を引きます。ある時刻での速度を求めるには、接線を引き、長くして、<em>その線上</em>の遠く離れた 2 点を選び、<i>y</i> の変化を <i>x</i> の変化で割ります。",

    // Processing the data > table > caption
    "CO<sub>2</sub> from 0.250 g of large marble chips and 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> HCl at 20 °C (syringe ±0.5 cm<sup>3</sup>)": "0.250 g の大きな大理石の小片と、1.00 mol dm<sup>−3</sup> の HCl 50.0 cm<sup>3</sup> から、20 °C で出る CO<sub>2</sub>（シリンジ ±0.5 cm<sup>3</sup>）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-rates.js)
    "Time / s": "時間 / s",

    // Processing the data > table > th
    "Volume / cm<sup>3</sup>": "体積 / cm<sup>3</sup>",

    // Processing the data > worked example > h3
    "Rate at 60 s from a tangent": "接線から求める 60 秒での速度",

    // Processing the data > worked example > p
    "Use the table above. A smooth curve is drawn through the points. The tangent to the curve at 60 s passes through (20 s, 13 <span class=\"unit\">cm3</span>) and (100 s, 44 <span class=\"unit\">cm3</span>). (a) Find the rate of formation of CO<sub>2</sub> at 60 s in <span class=\"unit\">cm3 s-1</span>. (b) Compare it with the average rate over the first 60 s. (c) Express (a) as a rate of loss of HCl in <span class=\"unit\">mol dm-3 s-1</span>, using 24.0 <span class=\"unit\">dm3 mol-1</span> for the molar volume of a gas at room temperature (a textbook value).": "上の表を使います。点を通るなめらかな曲線を引きました。60 秒での曲線の接線は、(20 s, 13 <span class=\"unit\">cm3</span>) と (100 s, 44 <span class=\"unit\">cm3</span>) を通ります。(a) 60 秒での CO<sub>2</sub> の生成速度を <span class=\"unit\">cm3 s-1</span> で求めなさい。(b) 最初の 60 秒の平均の速度とくらべなさい。(c) 室温での気体のモル体積を 24.0 <span class=\"unit\">dm3 mol-1</span>（教科書の値）として、(a) を HCl が減る速度として <span class=\"unit\">mol dm-3 s-1</span> で表しなさい。",

    // Processing the data > worked example > data-title attribute
    "Take the gradient of the tangent": "接線の傾きを求める",

    // Processing the data > worked example > p
    "The rate at an instant is the gradient of the tangent there. Use two points far apart on the tangent, not two data points.": "ある瞬間の速度は、その時刻での接線の傾きです。データ点ではなく、接線上の遠く離れた 2 点を使います。",

    // Processing the data > worked example > maths line
    "gradient = Δ<i>V</i> ÷ Δ<i>t</i> = (44 − 13) ÷ (100 − 20) = 31 ÷ 80 = 0.3875 <span class=\"unit\">cm3 s-1</span>": "gradient = Δ<i>V</i> ÷ Δ<i>t</i> = (44 − 13) ÷ (100 − 20) = 31 ÷ 80 = 0.3875 <span class=\"unit\">cm3 s-1</span>",

    // Processing the data > worked example > data-title attribute
    "Round to the data": "データに合わせて丸める",

    // Processing the data > worked example > p
    "The points are read from a graph to about 2 significant figures.": "点はグラフから、およそ有効数字 2 桁で読み取っています。",

    // Processing the data > worked example > maths line
    "rate at 60 s = <b>0.39 <span class=\"unit\">cm3 s-1</span></b>": "rate at 60 s = <b>0.39 <span class=\"unit\">cm3 s-1</span></b>",

    // Processing the data > worked example > data-title attribute
    "Find the average rate for 0 to 60 s": "0〜60 秒の平均の速度を求める",

    // Processing the data > worked example > p
    "The average rate is the gradient of the chord from the start to 60 s.": "平均の速度は、始めから 60 秒までを結ぶ弦の傾きです。",

    // Processing the data > worked example > maths line
    "average rate = (29 − 0) ÷ (60 − 0) = 0.483 → <b>0.48 <span class=\"unit\">cm3 s-1</span></b>": "average rate = (29 − 0) ÷ (60 − 0) = 0.483 → <b>0.48 <span class=\"unit\">cm3 s-1</span></b>",

    // Processing the data > worked example > p
    "The average over the first minute is higher than the rate at 60 s, because the rate keeps falling as acid and CaCO<sub>3</sub> are used up and the surface of the chips shrinks.": "最初の 1 分間の平均は、60 秒での速度より大きくなります。酸と CaCO<sub>3</sub> が使われ、小片の表面も小さくなるので、速度が下がり続けるからです。",

    // Processing the data > worked example > data-title attribute
    "Change cm³ of gas into moles of HCl": "気体の cm³ を HCl の物質量に変える",

    // Processing the data > worked example > p
    "The equation gives 1 mol of CO<sub>2</sub> for every 2 mol of HCl, so HCl is used twice as fast as CO<sub>2</sub> is made.": "反応式では、HCl 2 mol あたり CO<sub>2</sub> が 1 mol できるので、HCl は CO<sub>2</sub> ができる速さの 2 倍の速さで使われます。",

    // Processing the data > worked example > maths line
    "<i>n</i>(CO<sub>2</sub>) per second = 0.3875 × 10<sup>−3</sup> <span class=\"unit\">dm3 s-1</span> ÷ 24.0 <span class=\"unit\">dm3 mol-1</span> = 1.615 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "<i>n</i>(CO<sub>2</sub>) per second = 0.3875 × 10<sup>−3</sup> <span class=\"unit\">dm3 s-1</span> ÷ 24.0 <span class=\"unit\">dm3 mol-1</span> = 1.615 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > worked example > maths line
    "<i>n</i>(HCl) used per second = 2 × 1.615 × 10<sup>−5</sup> = 3.229 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "<i>n</i>(HCl) used per second = 2 × 1.615 × 10<sup>−5</sup> = 3.229 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > worked example > data-title attribute
    "Divide by the volume of acid": "酸の体積で割る",

    // Processing the data > worked example > p
    "Rate in <span class=\"unit\">mol dm-3 s-1</span> is the change in concentration per second. The acid volume is 50.0 <span class=\"unit\">cm3</span> = 0.0500 <span class=\"unit\">dm3</span>.": "<span class=\"unit\">mol dm-3 s-1</span> で表した速度は、1 秒あたりの濃度の変化です。酸の体積は 50.0 <span class=\"unit\">cm3</span> = 0.0500 <span class=\"unit\">dm3</span> です。",

    // Processing the data > worked example > maths line
    "rate = 3.229 × 10<sup>−5</sup> ÷ 0.0500 = 6.458 × 10<sup>−4</sup> → <b>6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b>": "rate = 3.229 × 10<sup>−5</sup> ÷ 0.0500 = 6.458 × 10<sup>−4</sup> → <b>6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b>",

    // Processing the data > worked example > p
    "(a) 0.39 <span class=\"unit\">cm3 s-1</span>; (b) the average rate for 0 to 60 s is 0.48 <span class=\"unit\">cm3 s-1</span>, which is higher; (c) 6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span> (rate of loss of HCl).": "(a) 0.39 <span class=\"unit\">cm3 s-1</span>、(b) 0〜60 秒の平均の速度は 0.48 <span class=\"unit\">cm3 s-1</span> で、こちらのほうが大きい、(c) 6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span>（HCl が減る速度）。",

    // Processing the data > common mistake > p
    "Two common slips: using the average rate (total volume ÷ total time) when the question asks for the rate at a time, and drawing a tangent that cuts the curve instead of just touching it. Make the tangent long and read two points on the line.": "よくある間違いが 2 つあります。ある時刻での速度を聞かれているのに平均の速度（全体積 ÷ 全時間）を使うこと、そして、曲線にふれるだけでなく曲線を横切る接線を引くことです。接線は長く引き、線上の 2 点を読み取りましょう。",

    // Processing the data > try it > p
    "On a volume–time graph for CaCO<sub>3</sub> and hydrochloric acid, the tangent at 0 s passes through (0 s, 0 <span class=\"unit\">cm3</span>) and (24 s, 17 <span class=\"unit\">cm3</span>). Calculate the initial rate of formation of CO<sub>2</sub> in <span class=\"unit\">mol s-1</span>. Use 24.0 <span class=\"unit\">dm3 mol-1</span> for the molar volume of the gas.": "CaCO<sub>3</sub> と塩酸の体積と時間のグラフで、0 秒での接線は (0 s, 0 <span class=\"unit\">cm3</span>) と (24 s, 17 <span class=\"unit\">cm3</span>) を通ります。CO<sub>2</sub> の初期の生成速度を <span class=\"unit\">mol s-1</span> で計算しなさい。気体のモル体積は 24.0 <span class=\"unit\">dm3 mol-1</span> を使います。",

    // Processing the data > try it > li
    "First find the gradient in <span class=\"unit\">cm3 s-1</span>.": "まず、傾きを <span class=\"unit\">cm3 s-1</span> で求めます。",

    // Processing the data > try it > li
    "The gradient is 17 ÷ 24 = 0.708 <span class=\"unit\">cm3 s-1</span>. Convert cm<sup>3</sup> to dm<sup>3</sup>, then divide by 24.0.": "傾きは 17 ÷ 24 = 0.708 <span class=\"unit\">cm3 s-1</span> です。cm<sup>3</sup> を dm<sup>3</sup> に直してから、24.0 で割ります。",

    // Processing the data > try it > maths line
    "gradient = 17 ÷ 24 = 0.7083 <span class=\"unit\">cm3 s-1</span> = 7.083 × 10<sup>−4</sup> <span class=\"unit\">dm3 s-1</span>": "gradient = 17 ÷ 24 = 0.7083 <span class=\"unit\">cm3 s-1</span> = 7.083 × 10<sup>−4</sup> <span class=\"unit\">dm3 s-1</span>",

    // Processing the data > try it > maths line
    "<i>n</i> per second = 7.083 × 10<sup>−4</sup> ÷ 24.0 = 2.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "<i>n</i> per second = 7.083 × 10<sup>−4</sup> ÷ 24.0 = 2.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > h3
    "The clock reaction": "時計反応",

    // Processing the data > p
    "In the clock experiment the rate is compared as 1/<i>t</i>. Use ratios: if <i>t</i> halves, the rate doubles.": "時計反応の実験では、速度を 1/<i>t</i> で比べます。比を使いましょう。<i>t</i> が半分になれば、速度は 2 倍です。",

    // Processing the data > try it > p
    "In a thiosulfate clock experiment the cross disappears after 74 s at 30 °C and after 38 s at 40 °C. By what factor does the rate increase when the temperature rises from 30 °C to 40 °C?": "チオ硫酸塩の時計反応の実験で、× 印は 30 °C では 74 秒後に、40 °C では 38 秒後に消えます。温度が 30 °C から 40 °C に上がると、反応速度は何倍になるでしょうか。",

    // Processing the data > try it > li
    "The rate is proportional to 1/<i>t</i>.": "速度は 1/<i>t</i> に比例します。",

    // Processing the data > try it > li
    "rate at 40 °C ÷ rate at 30 °C = (1/38) ÷ (1/74) = 74 ÷ 38.": "40 °C での速度 ÷ 30 °C での速度 = (1/38) ÷ (1/74) = 74 ÷ 38。",

    // Processing the data > try it > maths line
    "rate ratio = (1 ÷ 38) ÷ (1 ÷ 74) = 74 ÷ 38 = 1.95": "rate ratio = (1 ÷ 38) ÷ (1 ÷ 74) = 74 ÷ 38 = 1.95",

    // Processing the data > try it > p
    "The rate is about 1.9 times faster. Notice it is not exactly 2: the “doubles every 10 K” rule is only a rough guide.": "速度は約 1.9 倍になります。ちょうど 2 倍ではないことに注目しましょう。「10 K 上がるごとに 2 倍」という決まりは、おおまかな目安にすぎません。",

    // Processing the data > Additional HL > h3
    "Additional HL: the order from initial rates": "Additional HL：初速度から求める反応次数",

    // Processing the data > Additional HL > p
    "Compare two experiments in which <em>only one</em> concentration differs. Here are initial rates for CaCO<sub>3</sub> and hydrochloric acid at 20 °C with the same chips.": "濃度が<em>1 つだけ</em>違う 2 つの実験をくらべます。次は、同じ小片を使い、20 °C で行った CaCO<sub>3</sub> と塩酸の初速度です。",

    // Processing the data > table > Additional HL > caption
    "Initial rates, large chips, 20 °C": "初速度、大きな小片、20 °C",

    // Processing the data > table > Additional HL > th
    "[HCl] / mol dm<sup>−3</sup>": "[HCl] / mol dm<sup>−3</sup>",

    // Processing the data > table > Additional HL > th
    "Initial rate / cm<sup>3</sup> s<sup>−1</sup>": "初速度 / cm<sup>3</sup> s<sup>−1</sup>",

    // Processing the data > worked example > Additional HL > h3
    "Order with respect to HCl": "HCl についての反応次数",

    // Processing the data > worked example > Additional HL > p
    "Use the table to deduce the order with respect to HCl, and write the rate equation. The unit of the rate is <span class=\"unit\">cm3 s-1</span>.": "表から HCl についての反応次数を導き、速度式を書きなさい。速度の単位は <span class=\"unit\">cm3 s-1</span> です。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Pick two experiments": "2 つの実験を選ぶ",

    // Processing the data > worked example > Additional HL > p
    "Only [HCl] changes, and the chips, temperature and acid volume are the same.": "変わるのは [HCl] だけで、小片、温度、酸の体積は同じです。",

    // Processing the data > worked example > Additional HL > maths line
    "0.50 and 2.00 <span class=\"unit\">mol dm-3</span> (the biggest change gives the clearest ratio)": "0.50 と 2.00 <span class=\"unit\">mol dm-3</span>（変化が最も大きいと、比がいちばんはっきりする）",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find the two factors": "2 つの倍率を求める",

    // Processing the data > worked example > Additional HL > p
    "Compare how many times the concentration and the rate have increased.": "濃度と速度が何倍になったかをくらべます。",

    // Processing the data > worked example > Additional HL > maths line
    "concentration: 2.00 ÷ 0.50 = 4.0; rate: 1.15 ÷ 0.29 = 3.97 ≈ 4.0": "濃度：2.00 ÷ 0.50 = 4.0、速度：1.15 ÷ 0.29 = 3.97 ≈ 4.0",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Deduce the order": "反応次数を導く",

    // Processing the data > worked example > Additional HL > p
    "If concentration × 4 gives rate × 4, then 4<sup>order</sup> = 4.": "濃度が 4 倍で速度が 4 倍なら、4<sup>order</sup> = 4 です（order は反応次数）。",

    // Processing the data > worked example > Additional HL > maths line
    "4<sup><i>n</i></sup> = 4, so <i>n</i> = <b>1</b>: first order with respect to HCl": "4<sup><i>n</i></sup> = 4 より <i>n</i> = <b>1</b>：HCl について一次",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Write the rate equation": "速度式を書く",

    // Processing the data > worked example > Additional HL > p
    "Only the reactants whose order is not 0 appear. The surface area of the solid is kept the same in every run, so it is included in <i>k</i>.": "速度式に現れるのは、反応次数が 0 でない反応物だけです。固体の表面積はどの実験でも同じなので、<i>k</i> に含まれます。",

    // Processing the data > worked example > Additional HL > maths line
    "rate = <i>k</i>[HCl] (for this surface area of CaCO<sub>3</sub>)": "速度 = <i>k</i>[HCl]（この表面積の CaCO<sub>3</sub> の場合）",

    // Processing the data > worked example > Additional HL > p
    "First order with respect to HCl: rate = <i>k</i>[HCl]. The rate constant <i>k</i> includes the surface area of the chips, so it changes if the chips change.": "HCl について一次：速度 = <i>k</i>[HCl]。速度定数 <i>k</i> には小片の表面積が含まれているので、小片が変われば値も変わります。",

    // Processing the data > Additional HL > h3
    "Additional HL: activation energy from a temperature series": "Additional HL：温度を変えた実験から求める活性化エネルギー",

    // Processing the data > Additional HL > p
    "In the thiosulfate clock, 50.0 <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> thiosulfate was timed at four temperatures. Rate ∝ 1/<i>t</i>.": "チオ硫酸塩の時計反応で、0.100 <span class=\"unit\">mol dm-3</span> のチオ硫酸塩 50.0 <span class=\"unit\">cm3</span> を 4 つの温度で測りました。速度 ∝ 1/<i>t</i> です。",

    // Processing the data > table > Additional HL > caption
    "Temperature series (thermometer ±0.5 °C, times ±1 s)": "温度を変えた実験（温度計 ±0.5 °C、時間 ±1 s）",

    // Processing the data > table > Additional HL > th
    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature / °C": "温度 / °C",

    // Processing the data > table > Additional HL > th
    "ln(1/<i>t</i>)": "ln(1/<i>t</i>)",

    // Processing the data > worked example > Additional HL > h3
    "Activation energy from the gradient": "傾きから求める活性化エネルギー",

    // Processing the data > worked example > Additional HL > p
    "A graph of ln(1/<i>t</i>) against 1/<i>T</i> for the data above has a straight line of best fit. Two points on the line, far apart, are (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.24) and (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.05). Determine the activation energy in <span class=\"unit\">kJ mol-1</span>.": "上のデータについて、ln(1/<i>t</i>) を 1/<i>T</i> に対してプロットしたグラフには、最もよく合う直線が引けます。直線上の遠く離れた 2 点は (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.24) と (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.05) です。活性化エネルギーを <span class=\"unit\">kJ mol-1</span> で求めなさい。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Link the graph to the equation": "グラフと式を結びつける",

    // Processing the data > worked example > Additional HL > p
    "The rate constant is proportional to 1/<i>t</i>, so ln(1/<i>t</i>) = −(<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i>) + a constant. The gradient is −<i>E</i><sub>a</sub>/<i>R</i>.": "速度定数は 1/<i>t</i> に比例するので、ln(1/<i>t</i>) = −(<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i>) + 定数 となります。傾きは −<i>E</i><sub>a</sub>/<i>R</i> です。",

    // Processing the data > worked example > Additional HL > maths line
    "gradient = −<i>E</i><sub>a</sub> ÷ <i>R</i>": "傾き = −<i>E</i><sub>a</sub> ÷ <i>R</i>",

    // Processing the data > worked example > Additional HL > p
    "Take ln of the number of seconds: there is no unit inside a logarithm.": "秒数の ln をとります。対数の中には単位はありません。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Calculate the gradient": "傾きを計算する",

    // Processing the data > worked example > Additional HL > p
    "Use two points on the line, in the order (second − first) for both <i>y</i> and <i>x</i>.": "直線上の 2 点を使い、<i>y</i> も <i>x</i> も (2 番目 − 1 番目) の順に引きます。",

    // Processing the data > worked example > Additional HL > maths line
    "gradient = (−4.05 − (−2.24)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.81 ÷ 3.0 × 10<sup>−4</sup> = −6.03 × 10<sup>3</sup> K": "gradient = (−4.05 − (−2.24)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.81 ÷ 3.0 × 10<sup>−4</sup> = −6.03 × 10<sup>3</sup> K",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find E_a": "E_a を求める",

    // Processing the data > worked example > Additional HL > p
    "<i>E</i><sub>a</sub> = −gradient × <i>R</i>, with <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>. The answer is in <span class=\"unit\">J mol-1</span>.": "<i>E</i><sub>a</sub> = −傾き × <i>R</i>、<i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span> です。答えは <span class=\"unit\">J mol-1</span> で出ます。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Convert and round": "単位を直して丸める",

    // Processing the data > worked example > Additional HL > p
    "The question asks for <span class=\"unit\">kJ mol-1</span>. Divide by 1000 and give 3 significant figures, as the gradient has.": "問題は <span class=\"unit\">kJ mol-1</span> で答えるよう求めています。1000 で割り、傾きと同じ有効数字 3 桁で答えます。",

    // Processing the data > worked example > Additional HL > p
    "<i>E</i><sub>a</sub> ≈ 50.1 <span class=\"unit\">kJ mol-1</span>. It is positive: the gradient is negative, and the minus sign in −<i>E</i><sub>a</sub>/<i>R</i> cancels it.": "<i>E</i><sub>a</sub> ≈ 50.1 <span class=\"unit\">kJ mol-1</span>。正の値です。傾きが負で、−<i>E</i><sub>a</sub>/<i>R</i> のマイナス記号と打ち消し合うからです。",

    // Processing the data > try it > Additional HL > p
    "Another clock experiment gives <i>t</i> = 62 s at 20.0 °C and <i>t</i> = 9.0 s at 50.0 °C. Rate ∝ 1/<i>t</i>. Use ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) = (<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>) to calculate <i>E</i><sub>a</sub> in <span class=\"unit\">kJ mol-1</span>.": "別の時計反応の実験で、20.0 °C では <i>t</i> = 62 s、50.0 °C では <i>t</i> = 9.0 s でした。速度 ∝ 1/<i>t</i> です。ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) = (<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>) を使って、<i>E</i><sub>a</sub> を <span class=\"unit\">kJ mol-1</span> で計算しなさい。",

    // Processing the data > try it > Additional HL > li
    "Convert both temperatures to kelvin. <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = <i>t</i><sub>1</sub>/<i>t</i><sub>2</sub> = 62 ÷ 9.0.": "2 つの温度をどちらもケルビンにします。<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = <i>t</i><sub>1</sub>/<i>t</i><sub>2</sub> = 62 ÷ 9.0 です。",

    // Processing the data > try it > Additional HL > li
    "<i>E</i><sub>a</sub> = <i>R</i> × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>). Divide by 1000 at the end.": "<i>E</i><sub>a</sub> = <i>R</i> × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>)。最後に 1000 で割ります。",

    // Processing the data > try it > Additional HL > maths line
    "ln(62 ÷ 9.0) = ln 6.889 = 1.930; 1/293.15 − 1/323.15 = 3.167 × 10<sup>−4</sup> <span class=\"unit\">K-1</span>": "ln(62 ÷ 9.0) = ln 6.889 = 1.930; 1/293.15 − 1/323.15 = 3.167 × 10<sup>−4</sup> <span class=\"unit\">K-1</span>",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確かさ",

    // Uncertainties > p
    "A gas syringe with 1 <span class=\"unit\">cm3</span> divisions is read to ±0.5 <span class=\"unit\">cm3</span>. A balance that shows two decimal places is ±0.01 g. A glass thermometer with 1 °C divisions is ±0.5 °C. A stopwatch reads to 0.01 s, but starting and stopping it by hand adds about a few tenths of a second, so ±1 s is a fair uncertainty for the readings above.": "1 <span class=\"unit\">cm3</span> ごとに目盛りのある気体用シリンジは、±0.5 <span class=\"unit\">cm3</span> まで読めます。小数第 2 位まで表示する電子てんびんは ±0.01 g です。1 °C ごとに目盛りのあるガラス温度計は ±0.5 °C です。ストップウォッチは 0.01 s まで読めますが、手で押して始めたり止めたりすると数十分の 1 秒ほどの誤差が加わります。そのため、上の読みでは ±1 s が妥当な不確かさです。",

    // Uncertainties > table > caption
    "Uncertainties for the gas syringe experiment": "気体用シリンジの実験での不確かさ",

    // Uncertainties > table > th
    "Quantity": "量",

    // Uncertainties > table > th
    "Value": "値",

    // Uncertainties > table > th
    "How the uncertainty is found": "不確かさの求め方",

    // Uncertainties > table > th
    "Final volume of gas": "気体の最終的な体積",

    // Uncertainties > table > td
    "<span class=\"mono\">56 ± 0.5 cm³</span>": "<span class=\"mono\">56 ± 0.5 cm³</span>",

    // Uncertainties > table > td
    "one syringe reading; percentage uncertainty 0.5 ÷ 56 × 100 = 0.9 %": "シリンジの読み 1 回。百分率の不確かさは 0.5 ÷ 56 × 100 = 0.9 %",

    // Uncertainties > table > th
    "Volume made between two readings": "2 回の読みの間にできた体積",

    // Uncertainties > table > td
    "<span class=\"mono\">36 ± 1.0 cm³</span>": "<span class=\"mono\">36 ± 1.0 cm³</span>",

    // Uncertainties > table > td
    "a difference of two readings: add the absolute uncertainties, 0.5 + 0.5": "2 つの読みの差：絶対不確かさを足す、0.5 + 0.5",

    // Uncertainties > table > th
    "Mass of CaCO<sub>3</sub>": "CaCO<sub>3</sub> の質量",

    // Uncertainties > table > td
    "balance reading to 0.001 g; percentage uncertainty 0.001 ÷ 0.250 × 100 = 0.4 %": "0.001 g まで読める電子てんびん。百分率の不確かさは 0.001 ÷ 0.250 × 100 = 0.4 %",

    // Uncertainties > table > th
    "Mass lost, balance method": "失われた質量、電子てんびんを使う方法",

    // Uncertainties > table > td
    "two balance readings subtracted: 0.01 + 0.01; percentage uncertainty 0.02 ÷ 0.11 × 100 = 18 %": "2 つの電子てんびんの読みを引く：0.01 + 0.01。百分率の不確かさは 0.02 ÷ 0.11 × 100 = 18 %",

    // Uncertainties > p
    "The last row shows why the gas syringe is better here: the total mass lost is only about 0.11 g, so a balance reading to 0.01 g gives a large percentage uncertainty. A balance reading to 0.001 g would help.": "最後の行は、ここで気体用シリンジのほうがよい理由を示しています。減った質量の合計は約 0.11 g しかないので、0.01 g まで読める電子てんびんでは百分率の不確かさが大きくなります。0.001 g まで読める電子てんびんなら改善できます。",

    // Uncertainties > h3
    "Is the difference from the theoretical value real?": "理論値との違いは本物でしょうか。",

    // Uncertainties > p
    "0.250 g of CaCO<sub>3</sub> (<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>) is 2.498 × 10<sup>−3</sup> mol. At 24.0 <span class=\"unit\">dm3 mol-1</span> it should give 2.498 × 10<sup>−3</sup> × 24 000 = 59.9 <span class=\"unit\">cm3</span> of CO<sub>2</sub>. A student collects 56 <span class=\"unit\">cm3</span>.": "CaCO<sub>3</sub> 0.250 g（<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>）は 2.498 × 10<sup>−3</sup> mol です。24.0 <span class=\"unit\">dm3 mol-1</span> では、CO<sub>2</sub> が 2.498 × 10<sup>−3</sup> × 24 000 = 59.9 <span class=\"unit\">cm3</span> 出るはずです。ある生徒は 56 <span class=\"unit\">cm3</span> を集めました。",

    // Uncertainties > li
    "<strong>Percentage error:</strong> (59.9 − 56) ÷ 59.9 × 100 = 6.5 %.": "<strong>百分率誤差：</strong>(59.9 − 56) ÷ 59.9 × 100 = 6.5 %。",

    // Uncertainties > li
    "<strong>Percentage uncertainty (mass + volume):</strong> 0.4 % + 0.9 % = 1.3 %. This is smaller than the percentage error, so random error in the measurements does not explain all of the shortfall.": "<strong>百分率の不確かさ（質量 + 体積）：</strong>0.4 % + 0.9 % = 1.3 %。これは百分率誤差より小さいので、測定の偶然誤差だけでは、不足分のすべてを説明できません。",

    // Uncertainties > li
    "<strong>Conclusion:</strong> a systematic error is likely. CO<sub>2</sub> is lost before the bung goes in, and some dissolves in the water in the flask. Both make the volume low.": "<strong>結論：</strong>系統誤差があると考えられます。ゴム栓をはめる前に CO<sub>2</sub> が失われ、一部がフラスコの水に溶けます。どちらも体積を小さくします。",

    // Uncertainties > h3
    "Uncertainty in a rate": "速度の不確かさ",

    // Uncertainties > p
    "The uncertainty in a rate from a tangent is mainly the uncertainty in where you draw the line. Draw the steepest and the shallowest tangent that still look reasonable; half the difference of the gradients is the absolute uncertainty. For example, tangents of 0.62 and 0.54 <span class=\"unit\">cm3 s-1</span> give a rate of 0.58 ± 0.04 <span class=\"unit\">cm3 s-1</span>, which is 7 %.": "接線から求めた速度の不確かさは、おもに線をどこに引くかの不確かさです。妥当と思える範囲で、いちばん急な接線と、いちばん緩やかな接線を引きます。2 つの傾きの差の半分が絶対不確かさです。たとえば、接線の傾きが 0.62 と 0.54 <span class=\"unit\">cm3 s-1</span> なら、速度は 0.58 ± 0.04 <span class=\"unit\">cm3 s-1</span>、つまり 7 % です。",

    // Uncertainties > Additional HL > h3
    "Additional HL: uncertainty in <i>E</i><sub>a</sub>": "Additional HL：<i>E</i><sub>a</sub> の不確かさ",

    // Uncertainties > Additional HL > p
    "The same method works for the Arrhenius plot: draw the steepest and shallowest lines that pass through the points (or their error bars), find both gradients, and take half the difference. Because <i>E</i><sub>a</sub> = −gradient × <i>R</i> and <i>R</i> is a constant, the percentage uncertainty in <i>E</i><sub>a</sub> equals the percentage uncertainty in the gradient. A narrow temperature range gives a short line, so the gradient is much less certain. In kelvin the 0.5 K uncertainty is only about 0.2 % of 1/<i>T</i>, but over a 10 K range the whole change in 1/<i>T</i> is only about 3 %, so random scatter in <i>t</i> matters a lot.": "アレニウスプロットでも同じ方法が使えます。点（または誤差の棒）を通る、いちばん急な直線といちばん緩やかな直線を引き、2 つの傾きを求めて、その差の半分をとります。<i>E</i><sub>a</sub> = −傾き × <i>R</i> で、<i>R</i> は定数なので、<i>E</i><sub>a</sub> の百分率の不確かさは、傾きの百分率の不確かさに等しくなります。温度の範囲がせまいと線が短くなり、傾きがずっと不確かになります。ケルビンでは 0.5 K の不確かさは 1/<i>T</i> のわずか約 0.2 % ですが、10 K の範囲では 1/<i>T</i> 全体の変化も約 3 % しかないので、<i>t</i> の偶然のばらつきが大きく影響します。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure, and the value to the same number of decimal places. When asked whether random error can explain a difference, compare the percentage error with the percentage uncertainty, and say which is larger.": "絶対不確かさは有効数字 1 桁で示し、値は同じ小数の桁数にそろえます。偶然誤差で違いを説明できるかを問われたら、百分率誤差と百分率の不確かさをくらべ、どちらが大きいかを述べます。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差と改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評価：誤差と改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeats and means reduce them. <dfn data-def=\"Errors that shift every reading in the same direction. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus.": "<dfn data-def=\"読みを真の値の上下に予測できないようにばらつかせる誤差。くり返して平均をとると、影響が小さくなる。\">偶然誤差 <span class=\"en-term\">(random errors)</span></dfn>は、読みを両方向にばらつかせるので、くり返しと平均で小さくできます。<dfn data-def=\"すべての読みを同じ向きにずらす誤差。くり返しても小さくならない。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>は、すべての結果を同じ向きにずらすので、方法や器具を変える必要があります。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "読みを真の値の上下に予測できないようにばらつかせる誤差。くり返して平均をとると、影響が小さくなる。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction. Repeating does not reduce them.": "すべての読みを同じ向きにずらす誤差。くり返しても小さくならない。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差の原因",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "誤差の種類と結果への影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "現実的な改善",

    // Evaluation: errors and improvements > table > td
    "Gas escapes while the bung is fitted": "ゴム栓をはめる間に気体が逃げる",

    // Evaluation: errors and improvements > table > td
    "Systematic. The first part of the curve is missing, so the initial rate is too low and the final volume too small.": "系統誤差。曲線の最初の部分が欠けるので、初速度は小さすぎ、最終的な体積も小さすぎる。",

    // Evaluation: errors and improvements > table > td
    "Hold the CaCO<sub>3</sub> in a small tube inside the flask and tip it into the acid after the bung is on, or use a flask with a side arm.": "CaCO<sub>3</sub> を小さな試験管に入れてフラスコの中に置き、ゴム栓をしてから酸に傾けて入れる。または、枝つきのフラスコを使う。",

    // Evaluation: errors and improvements > table > td
    "CO<sub>2</sub> dissolves in the water": "CO<sub>2</sub> が水に溶ける",

    // Evaluation: errors and improvements > table > td
    "Systematic. The volume (and the rate) are too low; more is lost when the solution is cooler.": "系統誤差。体積（と速度）が小さくなる。溶液が冷たいほど、失われる量は多い。",

    // Evaluation: errors and improvements > table > td
    "Use warm acid only if that is the variable being tested; reduce the volume of liquid; compare the final volume with the theoretical value and say so.": "温めた酸は、それが調べる変数のときだけ使う。液体の体積を減らす。最終的な体積を理論値と比べて、そのことを述べる。",

    // Evaluation: errors and improvements > table > td
    "Syringe plunger sticks or leaks": "シリンジのピストンが動かなくなる、または漏れる",

    // Evaluation: errors and improvements > table > td
    "Systematic or random. The readings jump, or the volume is low.": "系統誤差または偶然誤差。読みが飛ぶ、または体積が小さくなる。",

    // Evaluation: errors and improvements > table > td
    "Lubricate and tap the syringe, check the seal before every run, or use a pressure sensor.": "シリンジに潤滑をして軽くたたく、実験のたびに密閉を確かめる、または圧力センサーを使う。",

    // Evaluation: errors and improvements > table > td
    "Starting temperature not controlled, or the acid cools or warms during the run": "はじめの温度を制御していない、または実験中に酸が冷える、あるいは温まる",

    // Evaluation: errors and improvements > table > td
    "Systematic for the temperature runs. The true temperature is lower than stated, so the rate is lower than expected at high temperature.": "温度を変える実験では系統誤差。真の温度は記した値より低いので、高温での速度は予想より小さくなる。",

    // Evaluation: errors and improvements > table > td
    "Keep the flask in a water bath, record the temperature at the start and the end, and use the mean.": "フラスコを水浴に入れておき、はじめと終わりの温度を記録して、平均を使う。",

    // Evaluation: errors and improvements > table > td
    "Chips differ in size and shape between runs": "実験ごとに小片の大きさと形が違う",

    // Evaluation: errors and improvements > table > td
    "Random (between runs). The surface area is not the same, so the rate changes by an unwanted factor.": "偶然誤差（実験どうしの間）。表面積が同じでないので、望まない倍率で速度が変わる。",

    // Evaluation: errors and improvements > table > td
    "Use chips from one batch of similar size, or weigh the same mass and repeat; use powder for a reproducible surface area.": "同じ 1 つのロットから大きさの似た小片を使う、または同じ質量をはかってくり返す。表面積を再現できるように、粉末を使う。",

    // Evaluation: errors and improvements > table > td
    "Readings too far apart": "読みの間隔が長すぎる",

    // Evaluation: errors and improvements > table > td
    "The start of the curve and the initial rate are poorly defined, especially for powder.": "曲線の始まりと初速度がはっきり決まらない。特に粉末で目立つ。",

    // Evaluation: errors and improvements > table > td
    "Read every 2 to 5 s at the start, or use a gas pressure sensor and data logger.": "はじめは 2〜5 秒ごとに読む、または気体の圧力センサーとデータロガーを使う。",

    // Evaluation: errors and improvements > table > td
    "Balance with 0.01 g resolution": "分解能 0.01 g の電子てんびん",

    // Evaluation: errors and improvements > table > td
    "Random. The mass lost is only about 0.11 g, so each reading is about 9 % uncertain and the graph is a staircase.": "偶然誤差。減る質量は約 0.11 g しかないので、各読みの不確かさは約 9 % で、グラフは階段状になる。",

    // Evaluation: errors and improvements > table > td
    "Use a balance to 0.001 g, or a larger mass of CaCO<sub>3</sub> and acid.": "0.001 g まで読める電子てんびんを使う、または CaCO<sub>3</sub> と酸の量を増やす。",

    // Evaluation: errors and improvements > table > td
    "Mass method: acid spray or water vapour leaves the flask": "質量を測る方法：酸のしぶきや水蒸気がフラスコから出ていく",

    // Evaluation: errors and improvements > table > td
    "Systematic. The mass loss is too large, more so at high temperature.": "系統誤差。失われた質量が大きくなりすぎる。高温ほど大きくなる。",

    // Evaluation: errors and improvements > table > td
    "Use a cotton wool plug and a narrow-necked flask.": "脱脂綿の栓と、口の細いフラスコを使う。",

    // Evaluation: errors and improvements > table > td
    "Clock: judging when the cross disappears": "時計反応：× 印が消えるときの判断",

    // Evaluation: errors and improvements > table > td
    "Random. Different observers choose different moments, giving about ±5 % scatter in <i>t</i>.": "偶然誤差。観察者によって判断する瞬間が違うので、<i>t</i> に約 ±5 % のばらつきが出る。",

    // Evaluation: errors and improvements > table > td
    "Use the same observer and lighting, repeat, or use a light sensor and data logger.": "同じ観察者と同じ明るさにする、くり返す、または光センサーとデータロガーを使う。",

    // Evaluation: errors and improvements > table > td
    "Clock: the mixture cools (or warms) during the run": "時計反応：実験中に混合物が冷える（または温まる）",

    // Evaluation: errors and improvements > table > td
    "Systematic. At high temperature the mixture is cooler than the starting value, so <i>t</i> is too long and the rate too low.": "系統誤差。高温では混合物が最初の値より冷えるので、<i>t</i> が長すぎ、速度は小さすぎになる。",

    // Evaluation: errors and improvements > table > td
    "Use an insulated or smaller container, take the temperature at the start and the end and use the mean.": "断熱した容器か小さな容器を使い、はじめと終わりの温度をはかって平均を使う。",

    // Evaluation: errors and improvements > table > td
    "Clock: times under about 10 s": "時計反応：約 10 秒より短い時間",

    // Evaluation: errors and improvements > table > td
    "The reaction time of the observer is a large percentage of <i>t</i>.": "観察者の反応時間が、<i>t</i> に対して大きな割合になる。",

    // Evaluation: errors and improvements > table > td
    "Use lower concentrations so that times are longer, or an automatic timer.": "濃度を下げて時間を長くする、または自動のタイマーを使う。",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” earns no marks. Name the error, say which way it moves the result, and give an improvement that fixes that error, not just “be more careful”.": "「人為的な誤差」では得点になりません。誤差を具体的に挙げ、それが結果をどちらの向きにずらすかを述べ、「もっと注意する」だけではなく、その誤差を直せる改善策を示しましょう。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "試験対策",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check. The last three questions are Additional HL.": "これらの問題は Paper 1B の形式で、いま行った実験をもとに作られています。まず紙の上で解いてから、答え合わせをしましょう。最後の 3 問は Additional HL です。",

    // Exam practice > data-title attribute
    "Lab 13 exam practice": "実験 13 の試験対策",

    // Exam practice > not needed for IB > p
    "Half-lives, integrated rate equations and ln[A] against time plots are not in the course. At HL only whole-number orders are assessed. The mechanisms of heterogeneous catalysis are not assessed, and this lab does not use a catalyst.": "半減期、積分形の速度式、ln[A] と時間のプロットはコースの範囲外です。HL で扱うのは整数の反応次数だけです。不均一触媒のしくみは出題されず、この実験では触媒を使いません。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Gas syringe, 100 cm³ (±0.5 cm³)": "気体用シリンジ、100 cm³（±0.5 cm³）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Balance, mass lost (±0.01 g)": "電子てんびん、失われた質量（±0.01 g）",

    // widget string (assets/js/widgets-lab-rates.js)
    "HCl(aq), 50.0 cm³, concentration": "HCl(aq)、50.0 cm³、濃度",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.50 mol dm⁻³": "0.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "1.00 mol dm⁻³": "1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "1.50 mol dm⁻³": "1.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "2.00 mol dm⁻³": "2.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature of the acid": "酸の温度",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 °C (room temperature)": "20 °C（室温）",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 °C": "30 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "40 °C": "40 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "50 °C": "50 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.250 g of CaCO₃ as": "CaCO₃ 0.250 g の形：",

    // widget string (assets/js/widgets-lab-rates.js)
    "large marble chips": "大きな大理石の小片",

    // widget string (assets/js/widgets-lab-rates.js)
    "small marble chips": "小さな大理石の小片",

    // widget string (assets/js/widgets-lab-rates.js)
    "powder": "粉末",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reading every": "読む間隔",

    // widget string (assets/js/widgets-lab-rates.js)
    "2 s": "2 秒",

    // widget string (assets/js/widgets-lab-rates.js)
    "5 s": "5 秒",

    // widget string (assets/js/widgets-lab-rates.js)
    "10 s": "10 秒",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 s": "30 秒",

    // widget string (assets/js/widgets-lab-rates.js)
    "Clock speed": "時計の速さ",

    // widget string (assets/js/widgets-lab-rates.js)
    "10 × real time": "実時間の 10 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 × real time": "実時間の 30 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "100 × real time": "実時間の 100 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "Start": "スタート",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run to the end": "最後まで実行",

    // widget string (assets/js/widgets-lab-rates.js)
    "New run": "新しい実験",

    // widget string (assets/js/widgets-lab-rates.js)
    "Show best-fit curve": "最もよく合う曲線を表示",

    // widget string (assets/js/widgets-lab-rates.js)
    "Show tangent": "接線を表示",

    // widget string (assets/js/widgets-lab-rates.js)
    "Tangent at time t": "時刻 t での接線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log the initial rate": "初速度を記録",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reveal the model’s initial rate": "モデルの初速度を表示",

    // widget string (assets/js/widgets-lab-rates.js)
    "Clear the log": "記録を消去",

    // widget string (assets/js/widgets-lab-rates.js)
    "Time": "時間",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reading": "読み",

    // widget string (assets/js/widgets-lab-rates.js)
    "Readings": "読み",

    // widget string (assets/js/widgets-lab-rates.js)
    "Tangent": "接線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Model check": "モデルとの比較",

    // widget string (assets/js/widgets-lab-rates.js)
    "From the log": "記録から",

    // widget string (assets/js/widgets-lab-rates.js)
    "Apparatus: a conical flask containing hydrochloric acid and calcium carbonate. The gas goes to a gas syringe whose plunger moves out as carbon dioxide collects, or, in the other method, the open flask stands on a balance.": "装置：塩酸と炭酸カルシウムの入った三角フラスコ。気体は気体用シリンジに送られ、二酸化炭素がたまるとシリンジのピストンが外へ動きます。もう一方の方法では、開放したフラスコを電子てんびんにのせます。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run finished": "実験終了",

    // widget string (assets/js/widgets-lab-rates.js)
    "Pause": "一時停止",

    // widget string (assets/js/widgets-lab-rates.js)
    "Continue": "再開",

    // widget string (assets/js/widgets-lab-rates.js)
    "cm³": "cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "g": "g",

    // widget string (assets/js/widgets-lab-rates.js)
    "cm³ s⁻¹": "cm³ s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "g s⁻¹": "g s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "Not enough readings yet. Run the experiment first (at least 5 readings).": "読みがまだ足りません。先に実験をしてください（読みが 5 回以上必要です）。",

    // widget string (assets/js/widgets-lab-rates.js)
    "large chips": "大きな小片",

    // widget string (assets/js/widgets-lab-rates.js)
    "small chips": "小さな小片",

    // widget string (assets/js/widgets-lab-rates.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³ of gas": "気体 {v} cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} g lost": "{v} g 減少",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide best-fit curve": "最もよく合う曲線を隠す",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide tangent": "接線を隠す",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide the model’s initial rate": "モデルの初速度を隠す",

    // widget string (assets/js/widgets-lab-rates.js)
    "Press “Show tangent”, then move the slider.": "「接線を表示」を押してから、スライダーを動かしてください。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Not enough readings for a tangent (at least 5 are needed).": "接線を引くには読みが足りません（5 回以上必要です）。",

    // widget string (assets/js/widgets-lab-rates.js)
    "at t = {t0} s the gradient is {m} {u}, from Δ{y} / Δ{x} = {dy} / {dx} s": "t = {t0} s での傾きは {m} {u} で、Δ{y} / Δ{x} = {dy} / {dx} s から求めています",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hidden. Log your initial rate first, then compare.": "非表示です。先に自分の初速度を記録してから、くらべてください。",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s initial rate of CO₂ formation {a} {u}; yours (tangent at 0 s) {b} {u}; difference {p} %": "モデルの CO₂ の初期の生成速度 {a} {u}、あなたの値（0 秒での接線）{b} {u}、差 {p} %",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s initial rate of CO₂ formation {a} {u}": "モデルの CO₂ の初期の生成速度 {a} {u}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Raw data: {c} mol dm⁻³ HCl at {T} °C, {f}": "生データ：{c} mol dm⁻³ HCl、{T} °C、{f}",

    // widget string (assets/js/widgets-lab-rates.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "Volume of gas / cm³": "気体の体積 / cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.5 cm³": "±0.5 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Balance reading / g": "電子てんびんの読み / g",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.01 g": "±0.01 g",

    // widget string (assets/js/widgets-lab-rates.js)
    "Mass lost / g": "失われた質量 / g",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.02 g": "±0.02 g",

    // widget string (assets/js/widgets-lab-rates.js)
    "No readings yet. Press Start.": "読みはまだありません。スタートを押してください。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Results log: initial rates (gradient of the tangent at t = 0)": "結果の記録：初速度（t = 0 での接線の傾き）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run": "実験",

    // widget string (assets/js/widgets-lab-rates.js)
    "[HCl] / mol dm⁻³": "[HCl] / mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "CaCO₃": "CaCO₃",

    // widget string (assets/js/widgets-lab-rates.js)
    "Initial rate": "初速度",

    // widget string (assets/js/widgets-lab-rates.js)
    "Empty. Run an experiment, then press “Log the initial rate”.": "空です。実験をしてから「初速度を記録」を押してください。",

    // widget string (assets/js/widgets-lab-rates.js)
    "readings": "読み",

    // widget string (assets/js/widgets-lab-rates.js)
    "best-fit curve": "最良曲線",

    // widget string (assets/js/widgets-lab-rates.js)
    "tangent and triangle": "接線と三角形",

    // widget string (assets/js/widgets-lab-rates.js)
    "Δx = {v} s": "Δx = {v} s",

    // widget string (assets/js/widgets-lab-rates.js)
    "Δy = {v}": "Δy = {v}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the volume of gas against time for the readings in the table": "表の読みについての、気体の体積と時間のグラフ",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the mass lost against time for the readings in the table": "表の読みについての、失われた質量と時間のグラフ",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the initial rate against the concentration of hydrochloric acid, for the logged runs with the same temperature and form of calcium carbonate as the current run": "塩酸の濃度に対する初速度のグラフ。現在の実験と温度と炭酸カルシウムの形が同じ、記録された実験を示す",

    // widget string (assets/js/widgets-lab-rates.js)
    "Initial rate / {u}": "初速度 / {u}",

    // widget string (assets/js/widgets-lab-rates.js)
    "logged initial rates": "記録した初速度",

    // widget string (assets/js/widgets-lab-rates.js)
    "concentration × {c}, initial rate × {r} (runs at {T} °C, {f})": "濃度 × {c}、初速度 × {r}（{T} °C、{f} での実験）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log runs at different concentrations (same temperature and form).": "濃度を変えて実験を記録してください（温度と形は同じ）。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log runs at two or more concentrations (same temperature and form) to compare.": "くらべるには、2 つ以上の濃度で実験を記録してください（温度と形は同じ）。",

    // widget string (assets/js/widgets-lab-rates.js)
    "gas syringe": "気体用シリンジ",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³": "{v} cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "cotton wool plug": "脱脂綿の栓",

    // widget string (assets/js/widgets-lab-rates.js)
    "balance reading": "電子てんびんの読み",

    // widget string (assets/js/widgets-lab-rates.js)
    "mass lost": "失われた質量",

    // widget string (assets/js/widgets-lab-rates.js)
    "{c} mol dm⁻³ HCl, {T} °C, {f}": "{c} mol dm⁻³ HCl、{T} °C、{f}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Volume of 0.100 mol dm⁻³ Na₂S₂O₃(aq), made up to 50.0 cm³ with water": "0.100 mol dm⁻³ Na₂S₂O₃(aq) の体積（水を加えて 50.0 cm³ にする）",

    // widget string (assets/js/widgets-lab-rates.js)
    "10.0 cm³": "10.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "20.0 cm³": "20.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "30.0 cm³": "30.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "40.0 cm³": "40.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "50.0 cm³": "50.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Starting temperature": "はじめの温度",

    // widget string (assets/js/widgets-lab-rates.js)
    "{x} °C": "{x} °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 × real time": "実時間の 20 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "60 × real time": "実時間の 60 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "200 × real time": "実時間の 200 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "Add 5.0 cm³ of HCl and start timing": "HCl 5.0 cm³ を加えて計時を始める",

    // widget string (assets/js/widgets-lab-rates.js)
    "Skip to the end": "最後まで進める",

    // widget string (assets/js/widgets-lab-rates.js)
    "Add line of best fit": "最もよく合う直線を加える",

    // widget string (assets/js/widgets-lab-rates.js)
    "New batch (clear the table)": "新しい組（表を消去）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Stopwatch": "ストップウォッチ",

    // widget string (assets/js/widgets-lab-rates.js)
    "[S₂O₃²⁻] in the mixture": "混合物中の [S₂O₃²⁻]",

    // widget string (assets/js/widgets-lab-rates.js)
    "Best-fit line": "最良直線",

    // widget string (assets/js/widgets-lab-rates.js)
    "A conical flask seen from above, standing on a paper with a black cross. As sulfur forms the mixture turns cloudy and the cross fades. The stopwatch stops when the cross can no longer be seen.": "真上から見た三角フラスコ。黒い × 印を書いた紙の上に置いてあります。硫黄ができると混合物が濁り、× 印がかすれていきます。× 印が見えなくなると、ストップウォッチが止まります。",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.0 s": "0.0 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "{c} mol dm⁻³": "{c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide line of best fit": "最もよく合う直線を隠す",

    // widget string (assets/js/widgets-lab-rates.js)
    "Raw data and processing: disappearing cross": "生データと処理：消える × 印",

    // widget string (assets/js/widgets-lab-rates.js)
    "V(Na₂S₂O₃) / cm³": "V(Na₂S₂O₃) / cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "[S₂O₃²⁻] / mol dm⁻³": "[S₂O₃²⁻] / mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "Time, t / s": "時間 t / s",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/t / s⁻¹": "1/t / s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "No runs yet. Press the first button.": "実験はまだありません。最初のボタンを押してください。",

    // widget string (assets/js/widgets-lab-rates.js)
    "runs at {T} °C": "{T} °C での実験",

    // widget string (assets/js/widgets-lab-rates.js)
    "line of best fit": "最もよく合う直線",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/t = {m} × [S₂O₃²⁻] {s} {c} (intercept close to 0 means 1/t is proportional to concentration)": "1/t = {m} × [S₂O₃²⁻] {s} {c}（切片が 0 に近ければ、1/t は濃度に比例します）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Needs at least 3 runs at the temperature shown, and the line switched on.": "表示中の温度で 3 回以上の実験が必要で、直線の表示もオンにする必要があります。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of 1/t against the concentration of sodium thiosulfate for the runs at the chosen starting temperature": "選んだはじめの温度での実験について、チオ硫酸ナトリウムの濃度に対する 1/t のグラフ",

    // widget string (assets/js/widgets-lab-rates.js)
    "view from above": "真上から",

    // widget string (assets/js/widgets-lab-rates.js)
    "mixture": "混合物",

    // widget string (assets/js/widgets-lab-rates.js)
    "cross gone": "印が消えた",

    // widget string (assets/js/widgets-lab-rates.js)
    "cross fading": "印がかすむ",

    // widget string (assets/js/widgets-lab-rates.js)
    "clear, cross visible": "透明、印が見える",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³ Na₂S₂O₃, {T} °C": "Na₂S₂O₃ {v} cm³、{T} °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperatures": "温度",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 to 50 °C, seven runs": "20〜50 °C、7 回の実験",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 to 30 °C, six runs": "20〜30 °C、6 回の実験",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run a new series": "新しい組の実験をする",

    // widget string (assets/js/widgets-lab-rates.js)
    "Compare with the model’s Eₐ": "モデルの Eₐ とくらべる",

    // widget string (assets/js/widgets-lab-rates.js)
    "Gradient": "傾き",

    // widget string (assets/js/widgets-lab-rates.js)
    "Eₐ from the gradient": "傾きから求めた Eₐ",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide the model’s Eₐ": "モデルの Eₐ を隠す",

    // widget string (assets/js/widgets-lab-rates.js)
    "{g} K": "{g} K",

    // widget string (assets/js/widgets-lab-rates.js)
    "{e} kJ mol⁻¹": "{e} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s Eₐ {a} kJ mol⁻¹; yours {b} kJ mol⁻¹; difference {p} %": "モデルの Eₐ {a} kJ mol⁻¹、あなたの値 {b} kJ mol⁻¹、差 {p} %",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s Eₐ {a} kJ mol⁻¹ (add the line to compare)": "モデルの Eₐ {a} kJ mol⁻¹（くらべるには直線を加えてください）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hidden. Find Eₐ first, then compare.": "非表示です。先に Eₐ を求めてから、くらべてください。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of ln(1/t) against 1000/T for the temperature series. The points fall close to a straight line with a negative gradient.": "温度を変えた実験についての、ln(1/t) と 1000/T のグラフ。点は、傾きが負の直線の近くに並びます。",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/T / 10⁻³ K⁻¹": "1/T / 10⁻³ K⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "ln(1/t)": "ln(1/t)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature series: 50.0 cm³ of 0.100 mol dm⁻³ Na₂S₂O₃ each time": "温度を変えた実験：毎回 0.100 mol dm⁻³ Na₂S₂O₃ を 50.0 cm³ 使用",

    // widget string (assets/js/widgets-lab-rates.js)
    "T / K": "T / K",

  }
});
