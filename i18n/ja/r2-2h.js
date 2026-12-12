/* r2-2h — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-2h', {
  strings: {

    // page title (browser tab)
    "2.2 How fast? Additional HL | IB Chem Lab": "2.2 どれくらい速い？：HL 追加内容 | IB Chem Lab",

    // How fast? Additional HL > page header > p
    "Reactivity 2.2 · Additional HL": "Reactivity 2.2 · HL 追加内容",

    // How fast? Additional HL > page header > h1
    "How fast? Additional HL": "どれくらい速い？：HL 追加内容",

    // How fast? Additional HL > page header > span
    "How can the rate of a reaction be controlled?": "反応の速さは、どうすれば制御できるでしょうか。",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "できるようになること",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "このページの内容はすべて HL 追加内容です。ノートを見ずにできるようになったら、1 つずつチェックしましょう。",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain why a rate equation can only be found by experiment.": "速度式は実験でしか求められない理由を説明する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the orders and the rate equation from a table of initial rates.": "初速度の表から、反応次数と速度式を導く。",

    // What you need to be able to do > checklist > Additional HL > span
    "State what the order with respect to a reactant and the overall order mean.": "反応物についての反応次数と全次数が何を表すかを述べる。",

    // What you need to be able to do > checklist > Additional HL > span
    "Sketch and identify concentration–time and rate–concentration graphs for zero, first and second order.": "0 次、1 次、2 次の反応について、濃度–時間のグラフと速度–濃度のグラフの概形を描き、見分ける。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate k, or a missing rate or concentration, from the rate equation.": "速度式から、k や、わからない速度・濃度を計算する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the units of k from the overall order.": "全次数から、k の単位を導く。",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain that many reactions happen in elementary steps, and that the slowest step sets the rate.": "多くの反応は素反応の連続で進み、最も遅い段階が速さを決めることを説明する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Evaluate a proposed mechanism against the overall equation and the rate equation.": "示された反応機構を、全体の反応式と速度式に照らして評価する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Recognize the intermediates (and any catalyst) in a mechanism.": "反応機構のなかの中間体（と触媒があればその触媒）を見つける。",

    // What you need to be able to do > checklist > Additional HL > span
    "Distinguish an intermediate from a transition state, and find both on an energy profile.": "中間体と遷移状態を区別し、エネルギー図のなかでその両方を見つける。",

    // What you need to be able to do > checklist > Additional HL > span
    "Sketch and interpret the energy profile of a multistep reaction, including the Ea of the rate-determining step.": "多段階反応のエネルギー図の概形を描いて読み取る。律速段階の Ea も含める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the terms unimolecular, bimolecular and termolecular for an elementary step.": "素反応について、単分子、二分子、三分子という用語を使う。",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe how the rate constant changes with temperature.": "速度定数が温度によってどう変わるかを記述する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use a graph of ln k against 1/T to find the activation energy.": "ln k と 1/T のグラフから活性化エネルギーを求める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Find the activation energy from rate constants at two temperatures.": "2 つの温度での速度定数から、活性化エネルギーを求める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain what the Arrhenius factor A stands for, and find it from data.": "アレニウス式の因子 A が何を表すかを説明し、データから求める。",

    // Before you start > data-toc attribute
    // Before you start > h2
    "Before you start": "はじめに",

    // Before you start > p
    "This page builds on the SL and HL core content of Reactivity 2.2. Check that you can do these things first. If one is not secure, go back to <a href=\"r2-2.html\">2.2 How fast? The rate of chemical change</a>.": "このページは、Reactivity 2.2 の SL と HL の基本内容のうえに成り立っています。まず、次のことができるか確認しましょう。あやしいところがあれば、<a href=\"r2-2.html\">2.2 どれくらい速い？ 化学変化の速さ</a>に戻ってください。",

    // Before you start > li
    "Define the <strong>rate of reaction</strong> as the change in concentration of a reactant or product per unit time, in <span class=\"unit\">mol dm-3 s-1</span>.": "<strong>反応速度</strong>を、単位時間あたりの反応物または生成物の濃度の変化として定義し、その単位 <span class=\"unit\">mol dm-3 s-1</span> を書く。",

    // Before you start > li
    "Find a rate from the gradient of a <strong>tangent</strong> to a concentration–time graph. The <strong>initial rate</strong> is the gradient at time zero.": "濃度–時間グラフの<strong>接線</strong>の傾きから速度を求める。<strong>初速度</strong>は、時間 0 での傾きである。",

    // Before you start > li
    "Explain that particles react only when they collide with energy of at least the <strong>activation energy</strong>, E<sub>a</sub>, and with the right orientation.": "粒子が反応するのは、<strong>活性化エネルギー</strong> E<sub>a</sub> 以上のエネルギーで、しかも正しい向きで衝突したときだけであることを説明する。",

    // Before you start > li
    "Use a <strong>Maxwell–Boltzmann</strong> curve to explain why a higher temperature gives a larger proportion of collisions with E ≥ E<sub>a</sub>.": "<strong>マクスウェル・ボルツマン</strong>分布曲線を使い、温度が高いほど E ≥ E<sub>a</sub> の衝突の割合が大きくなる理由を説明する。",

    // Before you start > li
    "Explain that a <strong>catalyst</strong> provides an alternative reaction pathway with a lower activation energy, and sketch a one-step energy profile with and without one.": "<strong>触媒</strong>は活性化エネルギーのより低い別の反応経路をつくることを説明し、触媒がある場合とない場合の 1 段階反応のエネルギー図の概形を描く。",

    // Before you start > p
    "The core page explains rate in words and pictures. This page makes it quantitative. It takes the <strong>rate equation</strong> first, because you need it to test a mechanism. Then it looks at <strong>mechanisms</strong> step by step, and finishes with the <strong>Arrhenius equation</strong>, which links the rate constant to temperature and activation energy.": "基本ページでは、反応の速さを言葉と図で説明しました。このページでは、それを数量で扱います。まず<strong>速度式</strong>を取り上げます。反応機構を調べるのに必要だからです。次に<strong>反応機構</strong>を 1 段階ずつ見ていき、最後に<strong>アレニウスの式</strong>を学びます。これは、速度定数と温度・活性化エネルギーを結びつける式です。",

    // Rate equations come from experiments > data-toc attribute
    "Rate equations": "速度式",

    // Rate equations come from experiments > h2
    "Rate equations come from experiments": "速度式は実験から決まる",

    // Rate equations come from experiments > p
    "For a reaction between A and B, the rate usually depends on the concentrations of the reactants. The <dfn data-def=\"An equation that shows how the rate depends on the concentration of each reactant: rate = k[A]^m[B]^n.\">rate equation</dfn> (or rate law) shows exactly how:": "A と B の反応では、速さはふつう反応物の濃度に左右されます。<dfn data-def=\"反応物それぞれの濃度に速さがどう依存するかを表す式。rate = k[A]^m[B]^n。\">速度式 <span class=\"en-term\">(rate equation)</span></dfn>（速度法則 (rate law) ともいいます）は、その関係を正確に表します。",

    // Rate equations come from experiments > data-def attribute
    "An equation that shows how the rate depends on the concentration of each reactant: rate = k[A]^m[B]^n.": "反応物それぞれの濃度に速さがどう依存するかを表す式。rate = k[A]^m[B]^n。",

    // Rate equations come from experiments > equation > maths line
    "rate = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>": "rate = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>",

    // Rate equations come from experiments > equation > dt
    // widget string (assets/js/widgets-r2-2h.js)
    "rate": "速度",

    // Rate equations come from experiments > equation > dd
    "rate of reaction <span class=\"unit\">mol dm-3 s-1</span>": "反応速度 <span class=\"unit\">mol dm-3 s-1</span>",

    // Rate equations come from experiments > equation > dd
    "rate constant (its units depend on <i>m</i> + <i>n</i>)": "速度定数（単位は <i>m</i> + <i>n</i> によって変わる）",

    // Rate equations come from experiments > equation > dd
    "concentrations of the reactants <span class=\"unit\">mol dm-3</span>": "反応物の濃度 <span class=\"unit\">mol dm-3</span>",

    // Rate equations come from experiments > equation > dd
    "orders with respect to A and B (0, 1 or 2; no units)": "A と B についての反応次数（0、1、2 のいずれか。単位なし）",

    // Rate equations come from experiments > p
    "The powers <i>m</i> and <i>n</i> are <strong>not</strong> the coefficients in the balanced equation. They depend on the mechanism, the series of steps by which the reaction really happens. You cannot see the mechanism in the equation, so the rate equation can only be found by experiment.": "指数 <i>m</i> と <i>n</i> は、つり合った反応式の係数とは<strong>関係ありません</strong>。反応が実際に進む一連の段階、つまり反応機構によって決まります。反応機構は反応式からはわからないので、速度式は実験でしか求められません。",

    // Rate equations come from experiments > common mistake > p
    "Wrong idea: for <span class=\"chem\">2NO + 2H2 -&gt; N2 + 2H2O</span> the rate equation is rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>]<sup>2</sup>. In fact experiments give rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>]. Never write a rate equation from the coefficients. The one exception is a single elementary step, which you will meet in the mechanisms section.": "よくある誤解：<span class=\"chem\">2NO + 2H2 -&gt; N2 + 2H2O</span> の速度式は rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>]<sup>2</sup> である。実際の実験では rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>] になります。係数から速度式を書いてはいけません。唯一の例外は、1 つの素反応だけの場合で、これは反応機構の節で出てきます。",

    // Rate equations come from experiments > h3
    "The initial-rates method": "初速度法",

    // Rate equations come from experiments > p
    "You run the reaction several times at the same temperature. Each time you change the starting concentration of <strong>one</strong> reactant and keep the others the same. You measure the <strong>initial rate</strong>, because at time zero you know every concentration exactly, and no product has yet built up.": "同じ温度で、反応を何回か行います。そのたびに、反応物の<strong>1 つ</strong>だけ最初の濃度を変え、ほかは同じにします。測るのは<strong>初速度</strong>です。時間 0 ならすべての濃度が正確にわかり、生成物もまだたまっていないからです。",

    // Rate equations come from experiments > li
    "Concentration × 2, rate unchanged: order 0 (2<sup>0</sup> = 1).": "濃度 × 2 で速度が変わらない：0 次（2<sup>0</sup> = 1）。",

    // Rate equations come from experiments > li
    "Concentration × 2, rate × 2: order 1 (2<sup>1</sup> = 2).": "濃度 × 2 で速度 × 2：1 次（2<sup>1</sup> = 2）。",

    // Rate equations come from experiments > li
    "Concentration × 2, rate × 4: order 2 (2<sup>2</sup> = 4).": "濃度 × 2 で速度 × 4：2 次（2<sup>2</sup> = 4）。",

    // Rate equations come from experiments > p
    "The factor is not always 2. If a concentration is tripled, a first-order rate triples and a second-order rate goes up 3<sup>2</sup> = 9 times.": "倍率はいつも 2 とは限りません。濃度が 3 倍になれば、1 次の速度は 3 倍、2 次の速度は 3<sup>2</sup> = 9 倍になります。",

    // Rate equations come from experiments > widget > data-title attribute
    "Initial-rates explorer": "初速度エクスプローラー",

    // Rate equations come from experiments > widget > data-kicker attribute
    "Virtual experiment": "仮想実験",

    // Rate equations come from experiments > widget > figcaption
    "Each mystery reaction has a hidden rate equation. Choose [A] and [B] and run an experiment. Change one concentration at a time, deduce both orders, then calculate k from any one experiment and choose its units. The rates are simulated and given to 3 significant figures.": "それぞれの謎の反応には、隠された速度式があります。[A] と [B] を選んで実験してみましょう。濃度は 1 つずつ変えて 2 つの反応次数を導き、どれか 1 つの実験から k を計算して、その単位を選びます。速度はシミュレーションで、有効数字 3 桁で表示されます。",

    // Rate equations come from experiments > aria-label attribute
    "Flow chart from initial-rate data to the rate equation and the rate constant: measure initial rates, compare two experiments that differ in one concentration, find each order from the factors, write the rate equation, then calculate k and its units.": "初速度のデータから速度式と速度定数を求める流れ図：初速度を測定し、濃度が 1 つだけ違う 2 つの実験を比べ、倍率から各反応次数を求め、速度式を書き、k とその単位を計算する。",

    // Rate equations come from experiments > figure label
    "Initial rates measured,": "初速度を測定する。",

    // Rate equations come from experiments > figure label
    "one concentration changed at a time": "濃度は 1 回に 1 つだけ変える",

    // Rate equations come from experiments > figure label
    "Choose two experiments in which": "次のような 2 つの実験を選ぶ。",

    // Rate equations come from experiments > figure label
    "only one concentration differs": "違うのは 1 つの濃度だけ",

    // Rate equations come from experiments > figure label
    "concentration factor → rate factor": "濃度の倍率 → 速度の倍率",

    // Rate equations come from experiments > figure label
    "e.g. ×2 gives ×4, so order 2": "例：×2 で ×4 なら 2 次",

    // Rate equations come from experiments > figure label
    "Write rate = k[A]ᵐ[B]ⁿ": "rate = k[A]ᵐ[B]ⁿ と書く",

    // Rate equations come from experiments > figure label
    "leave out any reactant of order 0": "0 次の反応物は書かない",

    // Rate equations come from experiments > figure label
    "k = rate ÷ ([A]ᵐ[B]ⁿ), from one run": "k = rate ÷ ([A]ᵐ[B]ⁿ)（1 回の実験から）",

    // Rate equations come from experiments > figure label
    "units follow from the overall order": "単位は全次数から決まる",

    // Rate equations come from experiments > figure label
    "repeat for each reactant": "各反応物について繰り返す",

    // Rate equations come from experiments > figcaption
    "The method in five steps. Steps 2 and 3 are repeated for each reactant. Always say which two experiments you compared.": "この方法は 5 つのステップです。ステップ 2 と 3 は、反応物ごとに繰り返します。どの 2 つの実験を比べたかを、必ず書きましょう。",

    // Rate equations come from experiments > worked example > data-kicker attribute
    "Worked example 1": "例題 1",

    // Rate equations come from experiments > worked example > h3
    "A rate equation with three reactants": "3 つの反応物がある速度式",

    // Rate equations come from experiments > worked example > p
    "Propanone reacts with iodine in acid solution. The acid (<span class=\"chem\">H+</span>) is a catalyst.": "プロパノンは、酸性溶液中でヨウ素と反応します。酸（<span class=\"chem\">H+</span>）は触媒です。",

    // Rate equations come from experiments > worked example > p
    "<span class=\"chem\">CH3COCH3 + I2 -&gt; CH3COCH2I + HI</span>": "<span class=\"chem\">CH3COCH3 + I2 -&gt; CH3COCH2I + HI</span>",

    // Rate equations come from experiments > worked example > table > caption
    "Initial rates at 25 °C (given data)": "25 °C での初速度（与えられたデータ）",

    // Rate equations come from experiments > worked example > table > th
    // Rate equations come from experiments > try it > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "Experiment": "実験",

    // Rate equations come from experiments > worked example > table > th
    "[<span class=\"chem\">CH3COCH3</span>] / <span class=\"unit\">mol dm-3</span>": "[<span class=\"chem\">CH3COCH3</span>] / <span class=\"unit\">mol dm-3</span>",

    // Rate equations come from experiments > worked example > table > th
    "[<span class=\"chem\">I2</span>] / <span class=\"unit\">mol dm-3</span>": "[<span class=\"chem\">I2</span>] / <span class=\"unit\">mol dm-3</span>",

    // Rate equations come from experiments > worked example > table > th
    "[<span class=\"chem\">H+</span>] / <span class=\"unit\">mol dm-3</span>": "[<span class=\"chem\">H+</span>] / <span class=\"unit\">mol dm-3</span>",

    // Rate equations come from experiments > worked example > table > th
    // Rate equations come from experiments > try it > table > th
    "Initial rate / <span class=\"unit\">mol dm-3 s-1</span>": "初速度 / <span class=\"unit\">mol dm-3 s-1</span>",

    // Rate equations come from experiments > worked example > p
    "Deduce the order with respect to each reactant and the rate equation.": "各反応物についての反応次数と、速度式を導きなさい (deduce)。",

    // Rate equations come from experiments > worked example > data-title attribute
    "Propanone: experiments 1 and 2": "プロパノン：実験 1 と 2",

    // Rate equations come from experiments > worked example > p
    "Only [propanone] changes between these two experiments.": "この 2 つの実験で変わるのは [プロパノン] だけです。",

    // Rate equations come from experiments > worked example > maths line
    "[propanone] × 2; rate × (1.68 × 10<sup>−6</sup> ÷ 8.40 × 10<sup>−7</sup>) = × 2": "[プロパノン] × 2、速度 × (1.68 × 10<sup>−6</sup> ÷ 8.40 × 10<sup>−7</sup>) = × 2",

    // Rate equations come from experiments > worked example > maths line
    "2 = 2<sup>1</sup>, so <b>first order</b> in propanone": "2 = 2<sup>1</sup> なので、プロパノンについて<b>一次</b>",

    // Rate equations come from experiments > worked example > data-title attribute
    "Iodine: experiments 2 and 3": "ヨウ素：実験 2 と 3",

    // Rate equations come from experiments > worked example > p
    "Only [<span class=\"chem\">I2</span>] changes between these two.": "この 2 つで変わるのは [<span class=\"chem\">I2</span>] だけです。",

    // Rate equations come from experiments > worked example > maths line
    "[I<sub>2</sub>] × 2; rate × 1 (no change)": "[I<sub>2</sub>] × 2、速度 × 1（変化なし）",

    // Rate equations come from experiments > worked example > maths line
    "1 = 2<sup>0</sup>, so <b>zero order</b> in iodine": "1 = 2<sup>0</sup> なので、ヨウ素について<b>ゼロ次</b>",

    // Rate equations come from experiments > worked example > data-title attribute
    "Acid: experiments 1 and 4": "酸：実験 1 と 4",

    // Rate equations come from experiments > worked example > p
    "Only [<span class=\"chem\">H+</span>] changes. This time the factor is 3, not 2.": "変わるのは [<span class=\"chem\">H+</span>] だけです。今回の倍率は 2 ではなく 3 です。",

    // Rate equations come from experiments > worked example > maths line
    "[H<sup>+</sup>] × 3; rate × (2.52 × 10<sup>−6</sup> ÷ 8.40 × 10<sup>−7</sup>) = × 3": "[H<sup>+</sup>] × 3、速度 × (2.52 × 10<sup>−6</sup> ÷ 8.40 × 10<sup>−7</sup>) = × 3",

    // Rate equations come from experiments > worked example > maths line
    "3 = 3<sup>1</sup>, so <b>first order</b> in H<sup>+</sup>": "3 = 3<sup>1</sup> なので、H<sup>+</sup> について<b>一次</b>",

    // Rate equations come from experiments > worked example > data-title attribute
    "Write the rate equation": "速度式を書く",

    // Rate equations come from experiments > worked example > p
    "A zero-order reactant is left out, because [I<sub>2</sub>]<sup>0</sup> = 1.": "0 次の反応物は書きません。[I<sub>2</sub>]<sup>0</sup> = 1 だからです。",

    // Rate equations come from experiments > worked example > maths line
    "rate = <i>k</i>[CH<sub>3</sub>COCH<sub>3</sub>][H<sup>+</sup>]": "rate = <i>k</i>[CH<sub>3</sub>COCH<sub>3</sub>][H<sup>+</sup>]",

    // Rate equations come from experiments > worked example > p
    "Iodine is in the overall equation but not in the rate equation. So iodine must react only in a fast step that comes after the slow step. The catalyst, <span class=\"chem\">H+</span>, does appear in the rate equation.": "ヨウ素は全体の反応式にはありますが、速度式にはありません。ということは、ヨウ素が反応するのは、遅い段階のあとの速い段階だけだとわかります。触媒の <span class=\"chem\">H+</span> は、速度式に現れます。",

    // Rate equations come from experiments > worked example > p
    "First order in propanone, zero order in iodine, first order in <span class=\"chem\">H+</span>: rate = <i>k</i>[CH<sub>3</sub>COCH<sub>3</sub>][H<sup>+</sup>], second order overall.": "プロパノンについて 1 次、ヨウ素について 0 次、<span class=\"chem\">H+</span> について 1 次：rate = <i>k</i>[CH<sub>3</sub>COCH<sub>3</sub>][H<sup>+</sup>]、全次数は 2 です。",

    // Rate equations come from experiments > exam tip (shown in English + translation) > p
    "Show which two experiments you compared and the factor for the concentration and for the rate, for example “experiments 1 and 2: [A] doubles, rate doubles, so first order”. A bare order with no comparison can lose the mark.": "どの 2 つの実験を比べたか、濃度の倍率と速度の倍率を示しましょう。たとえば「実験 1 と 2：[A] が 2 倍で速度が 2 倍なので、1 次」のようにします。比べずに次数だけ書くと、点を失うことがあります。",

    // Rate equations come from experiments > try it > p
    "For the reaction of P with Q at constant temperature:": "一定温度での P と Q の反応について：",

    // Rate equations come from experiments > try it > table > caption
    "Initial rates (given data)": "初速度（与えられたデータ）",

    // Rate equations come from experiments > try it > table > th
    "[P] / <span class=\"unit\">mol dm-3</span>": "[P] / <span class=\"unit\">mol dm-3</span>",

    // Rate equations come from experiments > try it > table > th
    "[Q] / <span class=\"unit\">mol dm-3</span>": "[Q] / <span class=\"unit\">mol dm-3</span>",

    // Rate equations come from experiments > try it > p
    "Calculate the initial rate when [P] = 0.25 <span class=\"unit\">mol dm-3</span> and [Q] = 0.40 <span class=\"unit\">mol dm-3</span>.": "[P] = 0.25 <span class=\"unit\">mol dm-3</span>、[Q] = 0.40 <span class=\"unit\">mol dm-3</span> のときの初速度を計算しなさい (calculate)。",

    // Rate equations come from experiments > try it > li
    "Find the order in P from experiments 1 and 2, and the order in Q from experiments 1 and 3.": "実験 1 と 2 から P についての反応次数を、実験 1 と 3 から Q についての反応次数を求めます。",

    // Rate equations come from experiments > try it > li
    "The rate equation is rate = <i>k</i>[P]. Find <i>k</i> from experiment 1, or scale experiment 1: [P] goes from 0.10 to 0.25.": "速度式は rate = <i>k</i>[P] です。実験 1 から <i>k</i> を求めるか、実験 1 を拡大して考えます。[P] は 0.10 から 0.25 になります。",

    // Rate equations come from experiments > try it > maths line
    "[P] × 3, rate × 3: first order. [Q] × 2, rate × 1: zero order.": "[P] × 3 で速度 × 3：1 次。[Q] × 2 で速度 × 1：0 次。",

    // Rate equations come from experiments > try it > maths line
    "rate = 2.0 × 10<sup>−3</sup> × 0.25 = <b>5.0 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b>": "rate = 2.0 × 10<sup>−3</sup> × 0.25 = <b>5.0 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b>",

    // Rate equations come from experiments > try it > p
    "[Q] = 0.40 makes no difference, because the reaction is zero order in Q.": "この反応は Q について 0 次なので、[Q] = 0.40 は結果に影響しません。",

    // Rate equations come from experiments > not needed for IB > p
    "You do not need the “isolation method” or the term pseudo-first-order. You may be told that one reactant is in large excess, but you only need to use the data you are given.": "「孤立法 (isolation method)」や擬 1 次反応という用語は必要ありません。反応物の 1 つが大過剰にあると言われることはありますが、与えられたデータだけを使えば大丈夫です。",

    // Rate equations come from experiments > data-title attribute
    "Rate equations: quick check": "速度式：確認クイズ",

    // Orders of reaction and their graphs > data-toc attribute
    "Orders and their graphs": "反応次数とグラフ",

    // Orders of reaction and their graphs > h2
    "Orders of reaction and their graphs": "反応次数とそのグラフ",

    // Orders of reaction and their graphs > p
    "The <dfn data-def=\"The exponent to which the concentration of that reactant is raised in the rate equation.\">order with respect to a reactant</dfn> is the power of its concentration in the rate equation. The <dfn data-def=\"The sum of the orders with respect to each reactant.\">overall order</dfn> is the sum of the orders. For rate = <i>k</i>[A]<sup>2</sup>[B], the reaction is second order in A, first order in B and third order overall.": "<dfn data-def=\"速度式で、その反応物の濃度にかかっている指数。\">ある反応物についての反応次数 <span class=\"en-term\">(order with respect to a reactant)</span></dfn>とは、速度式でその反応物の濃度にかかっている指数のことです。<dfn data-def=\"各反応物についての反応次数の和。\">全次数 <span class=\"en-term\">(overall order)</span></dfn>は、それらの次数の和です。rate = <i>k</i>[A]<sup>2</sup>[B] なら、この反応は A について 2 次、B について 1 次、全体で 3 次です。",

    // Orders of reaction and their graphs > data-def attribute
    "The exponent to which the concentration of that reactant is raised in the rate equation.": "速度式で、その反応物の濃度にかかっている指数。",

    // Orders of reaction and their graphs > data-def attribute
    "The sum of the orders with respect to each reactant.": "各反応物についての反応次数の和。",

    // Orders of reaction and their graphs > p
    "The order of a reactant can tell you how many particles of it take part in the rate-determining step. You will use this idea in the mechanisms section.": "反応物の反応次数から、その反応物の粒子がいくつ律速段階に関わるかがわかることがあります。この考え方は、反応機構の節で使います。",

    // Orders of reaction and their graphs > table > caption
    "The three orders you need, for one reactant A": "反応物 A についての、必要な 3 つの反応次数",

    // Orders of reaction and their graphs > table > th
    "Order": "反応次数",

    // Orders of reaction and their graphs > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "Rate equation": "速度式",

    // Orders of reaction and their graphs > table > th
    "[A] × 2 makes the rate": "[A] × 2 で速度は",

    // Orders of reaction and their graphs > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "[A]–time graph": "[A]–時間グラフ",

    // Orders of reaction and their graphs > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "Rate–[A] graph": "速度–[A] グラフ",

    // Orders of reaction and their graphs > table > td
    // The rate constant, k, and its units > table > td
    "rate = <i>k</i>": "rate = <i>k</i>",

    // Orders of reaction and their graphs > table > td
    "× 1 (no change)": "× 1（変化なし）",

    // Orders of reaction and their graphs > table > td
    "straight line sloping down: constant gradient": "右下がりの直線：傾きが一定",

    // Orders of reaction and their graphs > table > td
    "horizontal straight line": "水平な直線",

    // Orders of reaction and their graphs > table > td
    // The rate constant, k, and its units > table > td
    "rate = <i>k</i>[A]": "rate = <i>k</i>[A]",

    // Orders of reaction and their graphs > table > td
    "curve; the gradient gets smaller as [A] falls": "曲線：[A] が減るにつれて傾きが小さくなる",

    // Orders of reaction and their graphs > table > td
    // Orders of reaction and their graphs > figure label
    "straight line through the origin": "原点を通る直線",

    // Orders of reaction and their graphs > table > td
    "rate = <i>k</i>[A]<sup>2</sup>": "rate = <i>k</i>[A]<sup>2</sup>",

    // Orders of reaction and their graphs > table > td
    "curve, steep at first, then levelling off with a long tail": "曲線：最初は急で、そのあと緩やかになり、長く裾を引く",

    // Orders of reaction and their graphs > table > td
    "upward curve (parabola) through the origin": "原点を通る上向きの曲線（放物線）",

    // Orders of reaction and their graphs > aria-label attribute
    "Zero order: concentration against time on top and rate against concentration below. straight line down: constant gradient; horizontal line.": "0 次：上は濃度と時間、下は速度と濃度のグラフ。右下がりの直線（傾き一定）と水平な直線。",

    // Orders of reaction and their graphs > figure label
    "Zero order": "0 次",

    // Orders of reaction and their graphs > figure label
    // The rate constant, k, and its units > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "rate = k": "rate = k",

    // Orders of reaction and their graphs > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "Time": "時間",

    // Orders of reaction and their graphs > figure label
    "straight line down: constant gradient": "右下がりの直線：傾き一定",

    // Orders of reaction and their graphs > figure label
    "Rate": "速度",

    // Orders of reaction and their graphs > figure label
    "horizontal line": "水平な直線",

    // Orders of reaction and their graphs > aria-label attribute
    "First order: concentration against time on top and rate against concentration below. curve: gradient falls as [A] falls; straight line through the origin.": "1 次：上は濃度と時間、下は速度と濃度のグラフ。曲線（[A] が減ると傾きが小さくなる）と、原点を通る直線。",

    // Orders of reaction and their graphs > figure label
    "First order": "1 次",

    // Orders of reaction and their graphs > figure label
    // The rate constant, k, and its units > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "rate = k[A]": "rate = k[A]",

    // Orders of reaction and their graphs > figure label
    "curve: gradient falls as [A] falls": "曲線：[A] が減ると傾きが小さくなる",

    // Orders of reaction and their graphs > aria-label attribute
    "Second order: concentration against time on top and rate against concentration below. steep, then a long shallow tail; curve through the origin, steepening.": "2 次：上は濃度と時間、下は速度と濃度のグラフ。最初は急で、長く緩やかな裾を引く曲線と、原点を通って急になっていく曲線。",

    // Orders of reaction and their graphs > figure label
    "Second order": "2 次",

    // Orders of reaction and their graphs > figure label
    // The rate constant, k, and its units > figure label
    "rate = k[A]²": "rate = k[A]²",

    // Orders of reaction and their graphs > figure label
    "steep, then a long shallow tail": "最初は急で、長く緩やかな裾を引く",

    // Orders of reaction and their graphs > figure label
    "curve through the origin, steepening": "原点を通り、急になっていく曲線",

    // Orders of reaction and their graphs > figcaption
    "The same two graphs for each order. The rate–concentration graph is the one that shows the order directly: horizontal means 0, a straight line through the origin means 1, a curve that steepens means 2. The scales are qualitative.": "それぞれの反応次数について、2 つのグラフを並べました。反応次数が直接わかるのは速度–濃度グラフです。水平なら 0 次、原点を通る直線なら 1 次、急になっていく曲線なら 2 次です。目盛りは定性的なものです。",

    // Orders of reaction and their graphs > widget > data-title attribute
    "Order graph gallery": "反応次数のグラフ集",

    // Orders of reaction and their graphs > widget > data-kicker attribute
    // Reaction mechanisms and the rate-determining step > widget > data-kicker attribute
    "Model": "モデル",

    // Orders of reaction and their graphs > widget > figcaption
    "Choose an order and move the time slider. The dashed tangent on the [A]–time graph has a gradient equal to minus the rate. The same moment is marked on the rate–[A] graph. In this model k = 0.0200 in the units for each order, so all three rates are equal when [A] = 1.00 mol dm<sup>−3</sup>.": "反応次数を選んで、時間のスライダーを動かしましょう。[A]–時間グラフの破線の接線の傾きは、速度にマイナスをつけた値に等しくなります。同じ時刻が、速度–[A] グラフにも印で示されます。このモデルでは、各反応次数の単位で k = 0.0200 なので、[A] = 1.00 mol dm<sup>−3</sup> のとき、3 つの速度は等しくなります。",

    // Orders of reaction and their graphs > p
    "The two kinds of graph are linked. Each point on a rate–[A] graph is the gradient of a tangent to the [A]–time graph. A zero-order reaction has the same gradient all the way down, so it is a straight line until A runs out. In a first- or second-order reaction the gradient gets smaller as [A] falls, so the line curves.": "2 種類のグラフは結びついています。速度–[A] グラフの各点は、[A]–時間グラフの接線の傾きです。0 次反応は、傾きが最後まで同じなので、A がなくなるまで直線です。1 次や 2 次の反応では、[A] が減るにつれて傾きが小さくなるので、線は曲がります。",

    // Orders of reaction and their graphs > common mistake > p
    "Two graphs are straight lines, and students swap them. A <strong>straight, sloping [A]–time</strong> line means zero order. A <strong>straight rate–[A]</strong> line through the origin means first order. Always read the axis labels first.": "直線になるグラフが 2 つあるので、取り違えがよくあります。<strong>[A]–時間グラフが傾いた直線</strong>なら 0 次です。<strong>速度–[A] グラフが原点を通る直線</strong>なら 1 次です。まず軸のラベルを必ず読みましょう。",

    // Orders of reaction and their graphs > exam tip (shown in English + translation) > p
    "When you sketch, label both axes with quantity and unit, start a rate–[A] line at the origin for first and second order, and draw the second-order curve bending upwards. A sketch needs the right shape, not exact values.": "グラフの概形を描くときは、両方の軸に量と単位をラベルとして書きます。速度–[A] の線は、1 次と 2 次では原点から始め、2 次の曲線は上向きに曲げます。概形で大切なのは正しい形で、正確な値は必要ありません。",

    // Orders of reaction and their graphs > try it > data-label attribute
    "Rate multiplied by": "速度は何倍か",

    // Orders of reaction and their graphs > try it > p
    "A reaction is second order with respect to X. At constant temperature, [X] is tripled and nothing else changes. By what factor does the rate increase?": "ある反応は X について 2 次です。一定温度で [X] を 3 倍にし、ほかは変えません。速度は何倍になりますか。",

    // Orders of reaction and their graphs > try it > li
    "The rate is proportional to [X]<sup>2</sup>.": "速度は [X]<sup>2</sup> に比例します。",

    // Orders of reaction and their graphs > try it > li
    "Raise the concentration factor to the power of the order.": "濃度の倍率を、反応次数乗します。",

    // Orders of reaction and their graphs > try it > maths line
    "rate factor = 3<sup>2</sup> = <b>9</b>": "速度の倍率 = 3<sup>2</sup> = <b>9</b>",

    // Orders of reaction and their graphs > not needed for IB > p
    "Only orders 0, 1 and 2 (whole numbers) are assessed. Half-life, integrated rate equations such as ln[A] = ln[A]<sub>0</sub> − <i>kt</i>, and straight-line plots of ln[A] or 1/[A] against time are not in the IB course. You only need concentration–time and rate–concentration graphs.": "評価されるのは、0 次、1 次、2 次（整数）だけです。半減期、積分速度式（ln[A] = ln[A]<sub>0</sub> − <i>kt</i> など）、ln[A] や 1/[A] と時間の直線プロットは、IB のコースにはありません。必要なのは、濃度–時間グラフと速度–濃度グラフだけです。",

    // Orders of reaction and their graphs > data-title attribute
    "Orders and graphs: quick check": "反応次数とグラフ：確認クイズ",

    // The rate constant, k, and its units > data-toc attribute
    "The rate constant k": "速度定数 k",

    // The rate constant, k, and its units > h2
    "The rate constant, <i>k</i>, and its units": "速度定数 <i>k</i> とその単位",

    // The rate constant, k, and its units > p
    "The <dfn data-def=\"The proportionality constant in the rate equation. It depends on temperature, and its units depend on the overall order.\">rate constant</dfn>, <i>k</i>, is the constant of proportionality in the rate equation. At a fixed temperature it stays the same whatever the concentrations. Change the temperature and <i>k</i> changes: for almost all reactions, <i>k</i> gets larger as the temperature rises. A catalyst also gives a larger <i>k</i>, because it provides a pathway with a lower E<sub>a</sub>.": "<dfn data-def=\"速度式の比例定数。温度によって変わり、その単位は全次数によって決まる。\">速度定数 <span class=\"en-term\">(rate constant)</span></dfn> <i>k</i> は、速度式の比例定数です。温度が一定なら、濃度が変わっても同じ値のままです。温度を変えると <i>k</i> も変わります。ほとんどの反応で、温度が上がると <i>k</i> は大きくなります。触媒を加えても <i>k</i> は大きくなります。E<sub>a</sub> のより低い経路ができるからです。",

    // The rate constant, k, and its units > data-def attribute
    "The proportionality constant in the rate equation. It depends on temperature, and its units depend on the overall order.": "速度式の比例定数。温度によって変わり、その単位は全次数によって決まる。",

    // The rate constant, k, and its units > h3
    // widget string (assets/js/widgets-r2-2h.js)
    "Units of k": "k の単位",

    // The rate constant, k, and its units > p
    "The units are not given in the data booklet. Work them out each time: rearrange the rate equation for <i>k</i>, then put in the units of rate (<span class=\"unit\">mol dm-3 s-1</span>) and of each concentration (<span class=\"unit\">mol dm-3</span>).": "単位はデータブックレットに載っていません。そのつど自分で求めます。速度式を <i>k</i> について解き、速度の単位（<span class=\"unit\">mol dm-3 s-1</span>）と各濃度の単位（<span class=\"unit\">mol dm-3</span>）を入れます。",

    // The rate constant, k, and its units > table > caption
    "Units of k for each overall order (time in seconds)": "全次数ごとの k の単位（時間は秒）",

    // The rate constant, k, and its units > table > th
    // The rate constant, k, and its units > figure label
    "Overall order": "全次数",

    // The rate constant, k, and its units > table > th
    "Example rate equation": "速度式の例",

    // The rate constant, k, and its units > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "Units of <i>k</i>": "<i>k</i> の単位",

    // The rate constant, k, and its units > table > td
    "<span class=\"unit\">mol dm-3 s-1</span>": "<span class=\"unit\">mol dm-3 s-1</span>",

    // The rate constant, k, and its units > table > td
    "rate = <i>k</i>[A][B] or <i>k</i>[A]<sup>2</sup>": "rate = <i>k</i>[A][B] または <i>k</i>[A]<sup>2</sup>",

    // The rate constant, k, and its units > table > td
    "<span class=\"unit\">dm3 mol-1 s-1</span>": "<span class=\"unit\">dm3 mol-1 s-1</span>",

    // The rate constant, k, and its units > table > td
    "rate = <i>k</i>[A]<sup>2</sup>[B]": "rate = <i>k</i>[A]<sup>2</sup>[B]",

    // The rate constant, k, and its units > table > td
    "<span class=\"unit\">dm6 mol-2 s-1</span>": "<span class=\"unit\">dm6 mol-2 s-1</span>",

    // The rate constant, k, and its units > aria-label attribute
    "Ladder of units of the rate constant: order 0 mol dm⁻³ s⁻¹, order 1 s⁻¹, order 2 dm³ mol⁻¹ s⁻¹, order 3 dm⁶ mol⁻² s⁻¹; each step up one order divides by mol dm⁻³.": "速度定数の単位の階段：0 次は mol dm⁻³ s⁻¹、1 次は s⁻¹、2 次は dm³ mol⁻¹ s⁻¹、3 次は dm⁶ mol⁻² s⁻¹。次数が 1 つ上がるごとに、mol dm⁻³ で割る。",

    // The rate constant, k, and its units > figure label
    "Units of k (time in s)": "k の単位（時間は s）",

    // The rate constant, k, and its units > figure label
    "order 0": "0 次",

    // The rate constant, k, and its units > figure label
    "mol dm⁻³ s⁻¹": "mol dm⁻³ s⁻¹",

    // The rate constant, k, and its units > figure label
    "÷ mol dm⁻³": "÷ mol dm⁻³",

    // The rate constant, k, and its units > figure label
    "order 1": "1 次",

    // The rate constant, k, and its units > figure label
    "order 2": "2 次",

    // The rate constant, k, and its units > figure label
    "dm³ mol⁻¹ s⁻¹": "dm³ mol⁻¹ s⁻¹",

    // The rate constant, k, and its units > figure label
    "order 3": "3 次",

    // The rate constant, k, and its units > figure label
    "rate = k[A]²[B]": "rate = k[A]²[B]",

    // The rate constant, k, and its units > figure label
    "dm⁶ mol⁻² s⁻¹": "dm⁶ mol⁻² s⁻¹",

    // The rate constant, k, and its units > figcaption
    "Each extra order divides the units of k by another <span class=\"unit\">mol dm-3</span>. Check any answer by putting your units back into the rate equation: you must get <span class=\"unit\">mol dm-3 s-1</span>.": "次数が 1 つ増えるごとに、k の単位を、さらに <span class=\"unit\">mol dm-3</span> で割ります。答えは、自分の出した単位を速度式に戻して確かめましょう。<span class=\"unit\">mol dm-3 s-1</span> になるはずです。",

    // The rate constant, k, and its units > p
    "Each extra order adds one more <span class=\"unit\">dm3 mol-1</span>. If the time is in minutes, write <span class=\"unit\">min-1</span> in place of <span class=\"unit\">s-1</span>.": "次数が 1 つ増えるごとに、<span class=\"unit\">dm3 mol-1</span> が 1 つ増えます。時間が分なら、<span class=\"unit\">s-1</span> の代わりに <span class=\"unit\">min-1</span> と書きます。",

    // The rate constant, k, and its units > worked example > data-kicker attribute
    "Worked example 2": "例題 2",

    // The rate constant, k, and its units > worked example > h3
    "The value and units of k": "k の値と単位",

    // The rate constant, k, and its units > worked example > p
    "For <span class=\"chem\">2NO + 2H2 -&gt; N2 + 2H2O</span>, rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>]. When [NO] = 0.0100 <span class=\"unit\">mol dm-3</span> and [H<sub>2</sub>] = 0.0100 <span class=\"unit\">mol dm-3</span>, the initial rate is 3.15 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span>. Calculate <i>k</i> and give its units.": "<span class=\"chem\">2NO + 2H2 -&gt; N2 + 2H2O</span> では、rate = <i>k</i>[NO]<sup>2</sup>[H<sub>2</sub>] です。[NO] = 0.0100 <span class=\"unit\">mol dm-3</span>、[H<sub>2</sub>] = 0.0100 <span class=\"unit\">mol dm-3</span> のとき、初速度は 3.15 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span> です。<i>k</i> を計算し、その単位も答えなさい (calculate)。",

    // The rate constant, k, and its units > worked example > data-title attribute
    "Rearrange for k": "k について解く",

    // The rate constant, k, and its units > worked example > p
    "Make k the subject before you put in any numbers.": "数値を入れる前に、k を左辺にして式を整理します。",

    // The rate constant, k, and its units > worked example > maths line
    "<i>k</i> = rate ÷ ([NO]<sup>2</sup>[H<sub>2</sub>])": "<i>k</i> = rate ÷ ([NO]<sup>2</sup>[H<sub>2</sub>])",

    // The rate constant, k, and its units > worked example > data-title attribute
    "Substitute the values": "値を代入する",

    // The rate constant, k, and its units > worked example > p
    "Square [NO], because the reaction is second order in NO.": "この反応は NO について 2 次なので、[NO] を 2 乗します。",

    // The rate constant, k, and its units > worked example > data-title attribute
    "Work out the units": "単位を求める",

    // The rate constant, k, and its units > worked example > p
    "Do the same rearrangement with the units. The reaction is third order overall.": "単位についても同じ変形をします。この反応は全体で 3 次です。",

    // The rate constant, k, and its units > worked example > maths line
    "units = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>3</sup>": "単位 = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>3</sup>",

    // The rate constant, k, and its units > worked example > data-title attribute
    // The Arrhenius equation > worked example > data-title attribute
    "Give the answer": "答えを書く",

    // The rate constant, k, and its units > worked example > p
    "The data have 3 significant figures.": "データは有効数字 3 桁です。",

    // The rate constant, k, and its units > worked example > p
    "<i>k</i> = 31.5 <span class=\"unit\">dm6 mol-2 s-1</span> (the same as <span class=\"unit\">mol-2 dm6 s-1</span>).": "<i>k</i> = 31.5 <span class=\"unit\">dm6 mol-2 s-1</span>（<span class=\"unit\">mol-2 dm6 s-1</span> と同じ）。",

    // The rate constant, k, and its units > common mistake > p
    "A common slip is to write the units upside down, for example <span class=\"unit\">mol2 dm-6 s-1</span> for a third-order k. Check by putting your units back into the rate equation: you must get <span class=\"unit\">mol dm-3 s-1</span>.": "単位を上下逆にしてしまうミスがよくあります。たとえば 3 次の k の単位を <span class=\"unit\">mol2 dm-6 s-1</span> と書いてしまうものです。自分の出した単位を速度式に戻して確かめましょう。<span class=\"unit\">mol dm-3 s-1</span> になるはずです。",

    // The rate constant, k, and its units > try it > p
    "A reaction has rate = <i>k</i>[A]<sup>2</sup>. When [A] = 0.0250 <span class=\"unit\">mol dm-3</span>, the rate is 4.50 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span>. Calculate the value of <i>k</i>.": "ある反応は rate = <i>k</i>[A]<sup>2</sup> です。[A] = 0.0250 <span class=\"unit\">mol dm-3</span> のとき、速度は 4.50 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span> です。<i>k</i> の値を計算しなさい (calculate)。",

    // The rate constant, k, and its units > try it > li
    "<i>k</i> = rate ÷ [A]<sup>2</sup>.": "<i>k</i> = rate ÷ [A]<sup>2</sup>。",

    // The rate constant, k, and its units > exam tip (shown in English + translation) > p
    "Markschemes accept any equivalent order of the units, so <span class=\"unit\">dm3 mol-1 s-1</span> and <span class=\"unit\">mol-1 dm3 s-1</span> both score. When a question asks for units, they usually carry their own mark.": "マークスキームでは、単位の並び順が違っていても同じものなら認められます。<span class=\"unit\">dm3 mol-1 s-1</span> でも <span class=\"unit\">mol-1 dm3 s-1</span> でも点がもらえます。単位を求める問題では、単位だけで 1 点になることがふつうです。",

    // The rate constant, k, and its units > data-title attribute
    "The rate constant: quick check": "速度定数：確認クイズ",

    // Reaction mechanisms and the rate-determining step > data-toc attribute
    "Mechanisms and the slow step": "反応機構と遅い段階",

    // Reaction mechanisms and the rate-determining step > h2
    "Reaction mechanisms and the rate-determining step": "反応機構と律速段階",

    // Reaction mechanisms and the rate-determining step > p
    "Most reactions do not happen in one collision. They happen in a series of simple steps. Each one is an <dfn data-def=\"A single step in a reaction mechanism: one collision or one particle breaking apart.\">elementary step</dfn>. The full list of steps is the <dfn data-def=\"The series of elementary steps by which a reaction happens.\">reaction mechanism</dfn>.": "ほとんどの反応は、1 回の衝突では起こりません。いくつかの単純な段階を順に経て進みます。その 1 つ 1 つが<dfn data-def=\"反応機構の中の 1 つの段階。1 回の衝突、または 1 個の粒子が分解すること。\">素反応 <span class=\"en-term\">(elementary step)</span></dfn>です。段階を全部並べたものが<dfn data-def=\"反応が起こる、素反応の連なり。\">反応機構 <span class=\"en-term\">(reaction mechanism)</span></dfn>です。",

    // Reaction mechanisms and the rate-determining step > data-def attribute
    "A single step in a reaction mechanism: one collision or one particle breaking apart.": "反応機構の中の 1 つの段階。1 回の衝突、または 1 個の粒子が分解すること。",

    // Reaction mechanisms and the rate-determining step > data-def attribute
    "The series of elementary steps by which a reaction happens.": "反応が起こる、素反応の連なり。",

    // Reaction mechanisms and the rate-determining step > p
    "The steps run at different speeds. The overall reaction cannot go faster than its slowest step, in the same way that a queue moves only as fast as its slowest checkout. The slowest step is the <dfn data-def=\"The slowest step in a mechanism. It determines the rate of the overall reaction.\">rate-determining step</dfn> (RDS).": "段階ごとに速さは違います。反応全体は、いちばん遅い段階より速くは進めません。レジの列が、いちばん遅いレジの速さでしか進まないのと同じです。いちばん遅い段階が<dfn data-def=\"反応機構のなかでいちばん遅い段階。反応全体の速度を決める。\">律速段階 <span class=\"en-term\">(rate-determining step)</span></dfn>（RDS）です。",

    // Reaction mechanisms and the rate-determining step > data-def attribute
    "The slowest step in a mechanism. It determines the rate of the overall reaction.": "反応機構のなかでいちばん遅い段階。反応全体の速度を決める。",

    // Reaction mechanisms and the rate-determining step > h3
    "An example": "例",

    // Reaction mechanisms and the rate-determining step > p
    "Below about 500 K, nitrogen dioxide and carbon monoxide react: <span class=\"chem\">NO2 + CO -&gt; NO + CO2</span>. The experimental rate equation is rate = <i>k</i>[NO<sub>2</sub>]<sup>2</sup>. Carbon monoxide is not in it. A mechanism that fits is:": "約 500 K 以下では、二酸化窒素と一酸化炭素が反応します：<span class=\"chem\">NO2 + CO -&gt; NO + CO2</span>。実験で求めた速度式は rate = <i>k</i>[NO<sub>2</sub>]<sup>2</sup> で、一酸化炭素は入っていません。これに合う反応機構は次のとおりです。",

    // Reaction mechanisms and the rate-determining step > li
    "Step 1 (slow): <span class=\"chem\">NO2 + NO2 -&gt; NO3 + NO</span>": "段階 1（遅い）：<span class=\"chem\">NO2 + NO2 -&gt; NO3 + NO</span>",

    // Reaction mechanisms and the rate-determining step > li
    "Step 2 (fast): <span class=\"chem\">NO3 + CO -&gt; NO2 + CO2</span>": "段階 2（速い）：<span class=\"chem\">NO3 + CO -&gt; NO2 + CO2</span>",

    // Reaction mechanisms and the rate-determining step > p
    "<span class=\"chem\">NO3</span> is made in step 1 and used up in step 2. It is an <dfn data-def=\"A species formed in one step of a mechanism and used up in a later step. It does not appear in the overall equation.\">intermediate</dfn>. Intermediates never appear in the overall equation. If you add the two steps and cancel what appears on both sides, you get the overall equation back.": "<span class=\"chem\">NO3</span> は段階 1 でつくられ、段階 2 で使われます。これが<dfn data-def=\"反応機構のある段階でできて、あとの段階で使われる化学種。全体の反応式には現れない。\">中間体 <span class=\"en-term\">(intermediate)</span></dfn>です。中間体は、全体の反応式には決して現れません。2 つの段階を足して、両辺に現れるものを消すと、全体の反応式に戻ります。",

    // Reaction mechanisms and the rate-determining step > data-def attribute
    "A species formed in one step of a mechanism and used up in a later step. It does not appear in the overall equation.": "反応機構のある段階でできて、あとの段階で使われる化学種。全体の反応式には現れない。",

    // Reaction mechanisms and the rate-determining step > h3
    "How to evaluate a proposed mechanism": "示された反応機構を評価する方法",

    // Reaction mechanisms and the rate-determining step > p
    "A mechanism is a hypothesis. To be acceptable it must pass two tests:": "反応機構は仮説です。受け入れられるには、2 つのテストに合格する必要があります。",

    // Reaction mechanisms and the rate-determining step > li
    "<strong>Stoichiometry:</strong> the steps must add up to the overall balanced equation.": "<strong>化学量論：</strong>段階を足すと、全体のつり合った反応式になること。",

    // Reaction mechanisms and the rate-determining step > li
    "<strong>Kinetics:</strong> it must give the experimental rate equation. The rate equation contains the reactants of the rate-determining step. If one of those reactants is an intermediate, replace it by the species that made it in the earlier steps. Species that react only <em>after</em> the RDS do not appear. A catalyst can appear.": "<strong>速度論：</strong>実験で求めた速度式が得られること。速度式には、律速段階の反応物が入ります。その反応物の 1 つが中間体なら、前の段階でそれをつくった化学種に置き換えます。律速段階の<em>あと</em>で初めて反応する化学種は現れません。触媒は現れることがあります。",

    // Reaction mechanisms and the rate-determining step > aria-label attribute
    "Two tests for a mechanism applied to NO₂ + CO: adding the two steps and cancelling the intermediate NO₃ gives the overall equation, and the slow step contains two NO₂ and no CO so the predicted rate equation is rate = k[NO₂]².": "NO₂ + CO への 2 つのテスト：2 つの段階を足して中間体 NO₃ を消すと全体の反応式になる。遅い段階には NO₂ が 2 個あって CO はないので、予測される速度式は rate = k[NO₂]² になる。",

    // Reaction mechanisms and the rate-determining step > figure label
    "Step 1 (slow)": "段階 1（遅い）",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₂ + NO₂ → NO₃ + NO": "NO₂ + NO₂ → NO₃ + NO",

    // Reaction mechanisms and the rate-determining step > figure label
    "Step 2 (fast)": "段階 2（速い）",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₃ + CO → NO₂ + CO₂": "NO₃ + CO → NO₂ + CO₂",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₃ is made": "NO₃ がつくられる",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₃ is used up": "NO₃ が使われる",

    // Reaction mechanisms and the rate-determining step > figure label
    "so NO₃ is an intermediate": "だから NO₃ は中間体",

    // Reaction mechanisms and the rate-determining step > figure label
    "Test 1: stoichiometry": "テスト 1：化学量論",

    // Reaction mechanisms and the rate-determining step > figure label
    "add the steps, cancel": "段階を足して",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₃ and one NO₂:": "NO₃ と NO₂ 1 個を消す：",

    // Reaction mechanisms and the rate-determining step > figure label
    "NO₂ + CO → NO + CO₂": "NO₂ + CO → NO + CO₂",

    // Reaction mechanisms and the rate-determining step > figure label
    "matches the equation": "反応式と一致",

    // Reaction mechanisms and the rate-determining step > figure label
    "Test 2: kinetics": "テスト 2：速度論",

    // Reaction mechanisms and the rate-determining step > figure label
    "slow step has two NO₂": "遅い段階には NO₂ が 2 個",

    // Reaction mechanisms and the rate-determining step > figure label
    "and no CO, so the": "CO はないので、",

    // Reaction mechanisms and the rate-determining step > figure label
    "predicted rate equation:": "予測される速度式：",

    // Reaction mechanisms and the rate-determining step > figure label
    "rate = k[NO₂]²": "rate = k[NO₂]²",

    // Reaction mechanisms and the rate-determining step > figcaption
    "A mechanism is acceptable only if it passes both tests. Passing them shows it is possible, not that it is proved.": "反応機構が受け入れられるのは、2 つのテストの両方に合格したときだけです。合格は、その反応機構がありうることを示すだけで、証明されたことにはなりません。",

    // Reaction mechanisms and the rate-determining step > widget > data-title attribute
    "Mechanism builder": "反応機構ビルダー",

    // Reaction mechanisms and the rate-determining step > widget > figcaption
    "Choose a reaction, a proposed mechanism and which step is slow. The tool checks both tests, names the intermediates and any catalyst, and gives the molecularity of each step. The energy profile is a sketch, not to scale: it shows only which barrier is biggest.": "反応、示された反応機構、遅い段階を選びましょう。ツールが 2 つのテストを確かめ、中間体と触媒があればそれを示し、各段階の分子度を教えてくれます。エネルギー図は概略で、縮尺は合っていません。どの障壁がいちばん大きいかだけを示しています。",

    // Reaction mechanisms and the rate-determining step > p
    "Look at the iodide-catalysed decomposition of hydrogen peroxide in the mechanism builder. The iodide ion is used in step 1 and made again in step 2. A species like that is a <strong>catalyst</strong>: it is used up and then regenerated, so it is not in the overall equation, but it can appear in the rate equation. An intermediate is the other way round: made first, then used up.": "反応機構ビルダーで、ヨウ化物イオンが触媒になる過酸化水素の分解を見てみましょう。ヨウ化物イオンは段階 1 で使われ、段階 2 で再びつくられます。このような化学種が<strong>触媒</strong>です。使われたあとに再生するので、全体の反応式には現れませんが、速度式には現れることがあります。中間体はその逆で、先につくられ、そのあと使われます。",

    // Reaction mechanisms and the rate-determining step > worked example > data-kicker attribute
    "Worked example 3": "例題 3",

    // Reaction mechanisms and the rate-determining step > worked example > h3
    "Evaluate a proposed mechanism": "示された反応機構を評価する",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Hydrogen reacts with iodine monochloride: <span class=\"chem\">H2 + 2ICl -&gt; I2 + 2HCl</span>. The experimental rate equation is rate = <i>k</i>[H<sub>2</sub>][ICl]. A student proposes:": "水素は一塩化ヨウ素と反応します：<span class=\"chem\">H2 + 2ICl -&gt; I2 + 2HCl</span>。実験で求めた速度式は rate = <i>k</i>[H<sub>2</sub>][ICl] です。ある生徒が次の反応機構を提案しました。",

    // Reaction mechanisms and the rate-determining step > worked example > li
    "Step 1 (slow): <span class=\"chem\">H2 + ICl -&gt; HI + HCl</span>": "段階 1（遅い）：<span class=\"chem\">H2 + ICl -&gt; HI + HCl</span>",

    // Reaction mechanisms and the rate-determining step > worked example > li
    "Step 2 (fast): <span class=\"chem\">HI + ICl -&gt; I2 + HCl</span>": "段階 2（速い）：<span class=\"chem\">HI + ICl -&gt; I2 + HCl</span>",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Evaluate this mechanism and identify the intermediate.": "この反応機構を評価し (evaluate)、中間体を特定しなさい (identify)。",

    // Reaction mechanisms and the rate-determining step > worked example > data-title attribute
    "Add the steps": "段階を足す",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Test 1: the steps must give the overall equation.": "テスト 1：段階を足すと、全体の反応式になること。",

    // Reaction mechanisms and the rate-determining step > worked example > maths line
    "cancel HI: H<sub>2</sub> + 2ICl → I<sub>2</sub> + 2HCl ✓": "HI を消す：H<sub>2</sub> + 2ICl → I<sub>2</sub> + 2HCl ✓",

    // Reaction mechanisms and the rate-determining step > worked example > data-title attribute
    "Predict the rate equation": "速度式を予測する",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Test 2: the slow step is step 1, and nothing comes before it.": "テスト 2：遅い段階は段階 1 で、その前には何もありません。",

    // Reaction mechanisms and the rate-determining step > worked example > maths line
    "reactants in the RDS: one H<sub>2</sub>, one ICl → rate = <i>k</i>[H<sub>2</sub>][ICl] ✓": "RDS の反応物は H<sub>2</sub> が 1 個、ICl が 1 個 → rate = <i>k</i>[H<sub>2</sub>][ICl] ✓",

    // Reaction mechanisms and the rate-determining step > worked example > data-title attribute
    "Find the intermediate": "中間体を見つける",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Look for a species made in one step and used in a later one.": "ある段階でつくられ、あとの段階で使われる化学種を探します。",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "HI is formed in step 1 and used in step 2, so HI is the intermediate.": "HI は段階 1 でできて段階 2 で使われるので、HI が中間体です。",

    // Reaction mechanisms and the rate-determining step > worked example > data-title attribute
    "Conclude carefully": "結論は慎重に述べる",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Agreement with the data supports a mechanism. It cannot prove it.": "データと一致すれば、反応機構の裏づけになります。しかし、証明にはなりません。",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "The mechanism is consistent with both the equation and the rate equation, so it is a possible mechanism.": "この反応機構は、反応式とも速度式とも矛盾しないので、可能性のある反応機構です。",

    // Reaction mechanisms and the rate-determining step > worked example > p
    "Consistent: the steps add up to the overall equation and the slow step gives rate = <i>k</i>[H<sub>2</sub>][ICl]. HI is the intermediate.": "矛盾しない：段階を足すと全体の反応式になり、遅い段階から rate = <i>k</i>[H<sub>2</sub>][ICl] が得られます。HI が中間体です。",

    // Reaction mechanisms and the rate-determining step > h3
    "When the slow step is not the first step": "遅い段階が最初の段階でないとき",

    // Reaction mechanisms and the rate-determining step > p
    "For <span class=\"chem\">2NO + Br2 -&gt; 2NOBr</span>, rate = <i>k</i>[NO]<sup>2</sup>[Br<sub>2</sub>]. A possible mechanism has a fast first step and a slow second step:": "<span class=\"chem\">2NO + Br2 -&gt; 2NOBr</span> では、rate = <i>k</i>[NO]<sup>2</sup>[Br<sub>2</sub>] です。考えられる反応機構は、最初が速い段階で、2 番目が遅い段階です。",

    // Reaction mechanisms and the rate-determining step > li
    "Step 1 (fast, reversible): <span class=\"chem\">NO + Br2 &lt;=&gt; NOBr2</span>": "段階 1（速い、可逆）：<span class=\"chem\">NO + Br2 &lt;=&gt; NOBr2</span>",

    // Reaction mechanisms and the rate-determining step > li
    "Step 2 (slow): <span class=\"chem\">NOBr2 + NO -&gt; 2NOBr</span>": "段階 2（遅い）：<span class=\"chem\">NOBr2 + NO -&gt; 2NOBr</span>",

    // Reaction mechanisms and the rate-determining step > p
    "The RDS contains the intermediate <span class=\"chem\">NOBr2</span>. Replace it with the species that made it, NO and Br<sub>2</sub>. The RDS then involves two NO and one Br<sub>2</sub> in total, so rate = <i>k</i>[NO]<sup>2</sup>[Br<sub>2</sub>], as observed.": "RDS には中間体 <span class=\"chem\">NOBr2</span> が入っています。これを、それをつくった化学種の NO と Br<sub>2</sub> に置き換えます。すると RDS には合計で NO が 2 個、Br<sub>2</sub> が 1 個関わるので、rate = <i>k</i>[NO]<sup>2</sup>[Br<sub>2</sub>] となり、観察結果と一致します。",

    // Reaction mechanisms and the rate-determining step > common mistake > p
    "Wrong idea: “the mechanism agrees with the rate equation, so it is proved”. Data can only support a mechanism or rule it out. Another mechanism might fit the same data equally well.": "よくある誤解：「反応機構が速度式と一致したから、証明された」。データができるのは、反応機構を裏づけるか、否定するかだけです。同じデータに同じくらいよく合う、別の反応機構があるかもしれません。",

    // Reaction mechanisms and the rate-determining step > exam tip (shown in English + translation) > p
    "To evaluate a mechanism, make two points: the steps add up to the overall equation, and the slow step (with the earlier steps that make any intermediate it uses) gives the rate equation. An intermediate must never appear in your final rate equation.": "反応機構を評価するときは、2 つのことを述べます。段階を足すと全体の反応式になること、そして遅い段階（その段階が使う中間体をつくる前の段階も含めて）から速度式が得られることです。中間体は、最終的な速度式には決して現れてはいけません。",

    // Reaction mechanisms and the rate-determining step > not needed for IB > p
    "You do not need the steady-state approximation, the algebra of pre-equilibria, or the detailed mechanisms of homogeneous and heterogeneous catalysts (such as adsorption on a surface). Use the simple rule above.": "定常状態近似、前駆平衡の計算、均一触媒や不均一触媒の詳しい反応機構（表面への吸着など）は必要ありません。上の簡単なルールを使います。",

    // Reaction mechanisms and the rate-determining step > data-title attribute
    "Mechanisms: quick check": "反応機構：確認クイズ",

    // Energy profiles of multistep reactions > data-toc attribute
    "Multistep energy profiles": "多段階反応のエネルギー図",

    // Energy profiles of multistep reactions > h2
    "Energy profiles of multistep reactions": "多段階反応のエネルギー図",

    // Energy profiles of multistep reactions > p
    "Each elementary step has its own energy barrier. So the energy profile of a two-step reaction has two humps, and a three-step reaction has three. The mechanism builder above draws one for each mechanism.": "素反応ごとに、それぞれのエネルギー障壁があります。だから、2 段階反応のエネルギー図には山が 2 つ、3 段階反応には山が 3 つあります。上の反応機構ビルダーは、反応機構ごとにそれを描きます。",

    // Energy profiles of multistep reactions > li
    "Every <strong>peak</strong> is a <dfn data-def=\"The highest-energy arrangement of atoms at the top of the energy barrier of a step. Bonds are partly broken and partly made, and it cannot be isolated.\">transition state</dfn> (also called an activated complex). Bonds are partly broken and partly made. It exists for an instant and cannot be isolated.": "<strong>山</strong>の頂上はすべて<dfn data-def=\"段階のエネルギー障壁の頂上にある、いちばんエネルギーの高い原子の配置。結合は部分的に切れ、部分的にできていて、取り出すことはできない。\">遷移状態 <span class=\"en-term\">(transition state)</span></dfn>（活性錯合体ともいいます）です。結合は部分的に切れ、部分的にできています。一瞬しか存在せず、取り出すことはできません。",

    // Energy profiles of multistep reactions > data-def attribute
    "The highest-energy arrangement of atoms at the top of the energy barrier of a step. Bonds are partly broken and partly made, and it cannot be isolated.": "段階のエネルギー障壁の頂上にある、いちばんエネルギーの高い原子の配置。結合は部分的に切れ、部分的にできていて、取り出すことはできない。",

    // Energy profiles of multistep reactions > li
    "Every <strong>trough</strong> between two peaks is an <strong>intermediate</strong>. It is a real species with complete bonds. It can last long enough to be detected, though it is usually used up quickly.": "2 つの山の間の<strong>谷</strong>は、どれも<strong>中間体</strong>です。結合が完成した、実在する化学種です。ふつうはすぐに使われてしまいますが、検出できる程度の時間は存在できます。",

    // Energy profiles of multistep reactions > li
    "The <strong>rate-determining step</strong> has the largest activation energy, measured from the level where that step starts up to its own peak. In the profiles you will meet, its transition state is also the highest point.": "<strong>律速段階</strong>は、活性化エネルギーがいちばん大きい段階です。活性化エネルギーは、その段階が始まる準位から、その段階自身の山の頂上まで測ります。これから出会うエネルギー図では、律速段階の遷移状態は、いちばん高い点にもなっています。",

    // Energy profiles of multistep reactions > li
    "Δ<i>H</i> is still measured from the reactants to the products. The intermediates do not change it.": "Δ<i>H</i> は、いつも反応物から生成物まで測ります。中間体があっても変わりません。",

    // Energy profiles of multistep reactions > key idea > p
    "Peaks are transition states. Troughs are intermediates. The number of peaks equals the number of steps, and there is one trough fewer than there are peaks.": "山は遷移状態で、谷は中間体です。山の数は段階の数に等しく、谷の数は山の数より 1 つ少なくなります。",

    // Energy profiles of multistep reactions > aria-label attribute
    "Energy profile of a two-step reaction with two peaks labelled transition state 1 and 2 and one trough labelled intermediate; arrows mark Ea of step 1 from reactants to the first peak, Ea of step 2 from the intermediate to the second peak, and ΔH from reactants to products.": "2 段階反応のエネルギー図。2 つの山には遷移状態 1 と 2、1 つの谷には中間体と書かれている。矢印は、反応物から 1 つ目の山までの段階 1 の Ea、中間体から 2 つ目の山までの段階 2 の Ea、反応物から生成物までの ΔH を示す。",

    // Energy profiles of multistep reactions > figure label
    "Reaction progress": "反応の進行",

    // Energy profiles of multistep reactions > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "Potential energy": "ポテンシャルエネルギー",

    // Energy profiles of multistep reactions > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "reactants": "反応物",

    // Energy profiles of multistep reactions > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "products": "生成物",

    // Energy profiles of multistep reactions > figure label
    // widget string (assets/js/widgets-r2-2h.js)
    "intermediate": "中間体",

    // Energy profiles of multistep reactions > figure label
    "step 2 is the RDS": "段階 2 が RDS",

    // Energy profiles of multistep reactions > figure label
    "(larger Ea)": "（Ea が大きい）",

    // Energy profiles of multistep reactions > figcaption
    "Levels from worked example 4 (kJ mol<sup>−1</sup>): TS 1 = +62, intermediate = +18, TS 2 = +95, products = −35. E<sub>a</sub>(1) = 62 and E<sub>a</sub>(2) = 77. Peaks are transition states (TS); the trough is the intermediate.": "例題 4 の準位 (kJ mol<sup>−1</sup>)：TS 1 = +62、中間体 = +18、TS 2 = +95、生成物 = −35。E<sub>a</sub>(1) = 62、E<sub>a</sub>(2) = 77。山は遷移状態 (TS)、谷は中間体です。",

    // Energy profiles of multistep reactions > worked example > data-kicker attribute
    "Worked example 4": "例題 4",

    // Energy profiles of multistep reactions > worked example > h3
    "Read a two-step profile": "2 段階のエネルギー図を読む",

    // Energy profiles of multistep reactions > worked example > p
    "The energy profile of a two-step reaction has these levels, relative to the reactants at 0 <span class=\"unit\">kJ mol-1</span>: first peak +62, trough +18, second peak +95, products −35. Identify the rate-determining step and its activation energy, and state Δ<i>H</i>.": "2 段階反応のエネルギー図の準位は、反応物を 0 <span class=\"unit\">kJ mol-1</span> としたとき、1 つ目の山が +62、谷が +18、2 つ目の山が +95、生成物が −35 です。律速段階とその活性化エネルギーを特定し (identify)、Δ<i>H</i> を述べなさい (state)。",

    // Energy profiles of multistep reactions > worked example > data-title attribute
    "Activation energy of step 1": "段階 1 の活性化エネルギー",

    // Energy profiles of multistep reactions > worked example > p
    "Step 1 starts at the reactants and rises to the first peak.": "段階 1 は反応物から始まり、1 つ目の山まで上がります。",

    // Energy profiles of multistep reactions > worked example > data-title attribute
    "Activation energy of step 2": "段階 2 の活性化エネルギー",

    // Energy profiles of multistep reactions > worked example > p
    "Step 2 starts at the intermediate in the trough, not at the reactants.": "段階 2 は反応物からではなく、谷にある中間体から始まります。",

    // Energy profiles of multistep reactions > worked example > data-title attribute
    "Choose the slow step": "遅い段階を選ぶ",

    // Energy profiles of multistep reactions > worked example > p
    "The larger barrier makes a step slower.": "障壁が大きいほど、その段階は遅くなります。",

    // Energy profiles of multistep reactions > worked example > p
    "Step 2 has the larger activation energy (and the higher peak), so step 2 is the rate-determining step.": "段階 2 のほうが活性化エネルギーが大きい（山も高い）ので、段階 2 が律速段階です。",

    // Energy profiles of multistep reactions > worked example > data-title attribute
    "Find ΔH": "Δ<i>H</i> を求める",

    // Energy profiles of multistep reactions > worked example > p
    "ΔH = products − reactants.": "ΔH = 生成物 − 反応物。",

    // Energy profiles of multistep reactions > worked example > maths line
    "Δ<i>H</i> = −35 − 0 = −35 kJ mol<sup>−1</sup> (exothermic)": "Δ<i>H</i> = −35 − 0 = −35 kJ mol<sup>−1</sup>（発熱）",

    // Energy profiles of multistep reactions > worked example > p
    "Step 2 is rate-determining, with E<sub>a</sub> = 77 <span class=\"unit\">kJ mol-1</span>. Δ<i>H</i> = −35 <span class=\"unit\">kJ mol-1</span>.": "段階 2 が律速段階で、E<sub>a</sub> = 77 <span class=\"unit\">kJ mol-1</span> です。Δ<i>H</i> = −35 <span class=\"unit\">kJ mol-1</span>。",

    // Energy profiles of multistep reactions > common mistake > p
    "Students often measure the activation energy of a later step from the reactants instead of from the trough it starts in. Another slip is to label a peak as an intermediate. An intermediate sits in a trough.": "後の段階の活性化エネルギーを、その段階が始まる谷からではなく、反応物から測ってしまう間違いがよくあります。山を中間体と書いてしまうミスもあります。中間体は谷にあります。",

    // Energy profiles of multistep reactions > try it > data-label attribute
    "Ea of the rate-determining step": "律速段階の Ea",

    // Energy profiles of multistep reactions > try it > p
    "A two-step reaction has these levels, relative to the reactants at 0 <span class=\"unit\">kJ mol-1</span>: first peak +35, trough +10, second peak +88, products −20. What is the activation energy of the rate-determining step?": "2 段階反応のエネルギー準位は、反応物を 0 <span class=\"unit\">kJ mol-1</span> としたとき、1 つ目の山が +35、谷が +10、2 つ目の山が +88、生成物が −20 です。律速段階の活性化エネルギーはいくらですか。",

    // Energy profiles of multistep reactions > try it > li
    "Work out the barrier of each step from the level where that step starts.": "各段階の障壁は、その段階が始まる準位から求めます。",

    // Energy profiles of multistep reactions > try it > li
    "Step 2 starts at the trough, +10 <span class=\"unit\">kJ mol-1</span>.": "段階 2 は谷、+10 <span class=\"unit\">kJ mol-1</span> から始まります。",

    // Energy profiles of multistep reactions > try it > p
    "Step 2 has the larger barrier, so it is rate-determining: E<sub>a</sub> = <b>78 kJ mol<sup>−1</sup></b>.": "段階 2 のほうが障壁が大きいので律速段階です。E<sub>a</sub> = <b>78 kJ mol<sup>−1</sup></b>。",

    // Energy profiles of multistep reactions > data-title attribute
    "Multistep energy profiles: quick check": "多段階反応のエネルギー図：確認クイズ",

    // Molecularity of an elementary step > data-toc attribute
    // Molecularity of an elementary step > table > th
    "Molecularity": "分子度",

    // Molecularity of an elementary step > h2
    "Molecularity of an elementary step": "素反応の分子度",

    // Molecularity of an elementary step > p
    "The <dfn data-def=\"The number of reacting particles taking part in an elementary step.\">molecularity</dfn> of an elementary step is the number of reacting particles that take part in it.": "素反応の<dfn data-def=\"素反応に関わる、反応する粒子の数。\">分子度 <span class=\"en-term\">(molecularity)</span></dfn>とは、その素反応に関わる反応粒子の数のことです。",

    // Molecularity of an elementary step > data-def attribute
    "The number of reacting particles taking part in an elementary step.": "素反応に関わる、反応する粒子の数。",

    // Molecularity of an elementary step > table > caption
    "The three kinds of elementary step": "素反応の 3 つの種類",

    // Molecularity of an elementary step > table > th
    "Particles": "粒子",

    // Molecularity of an elementary step > table > th
    "Example step": "素反応の例",

    // Molecularity of an elementary step > table > th
    "What happens": "何が起こるか",

    // Molecularity of an elementary step > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "unimolecular": "単分子 (unimolecular)",

    // Molecularity of an elementary step > table > td
    "<span class=\"chem\">N2O4 -&gt; 2NO2</span>": "<span class=\"chem\">N2O4 -&gt; 2NO2</span>",

    // Molecularity of an elementary step > table > td
    "one particle breaks apart or rearranges": "1 個の粒子が分解または組み替わる",

    // Molecularity of an elementary step > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "bimolecular": "二分子 (bimolecular)",

    // Molecularity of an elementary step > table > td
    "<span class=\"chem\">NO2 + NO2 -&gt; NO3 + NO</span>": "<span class=\"chem\">NO2 + NO2 -&gt; NO3 + NO</span>",

    // Molecularity of an elementary step > table > td
    // Molecularity of an elementary step > figure label
    "two particles collide": "2 個の粒子が衝突する",

    // Molecularity of an elementary step > table > th
    // widget string (assets/js/widgets-r2-2h.js)
    "termolecular": "三分子 (termolecular)",

    // Molecularity of an elementary step > table > td
    "<span class=\"chem\">2NO + O2 -&gt; 2NO2</span>": "<span class=\"chem\">2NO + O2 -&gt; 2NO2</span>",

    // Molecularity of an elementary step > table > td
    "three particles collide at the same moment": "3 個の粒子が同じ瞬間に衝突する",

    // Molecularity of an elementary step > aria-label attribute
    "Unimolecular step: one N₂O₄ particle breaks into two NO₂ particles.": "単分子の素反応：1 個の N₂O₄ 粒子が 2 個の NO₂ 粒子に分解する。",

    // Molecularity of an elementary step > figure label
    "Unimolecular": "単分子",

    // Molecularity of an elementary step > figure label
    "NO₂ + NO₂": "NO₂ + NO₂",

    // Molecularity of an elementary step > figure label
    "one particle breaks apart": "1 個が分解する",

    // Molecularity of an elementary step > aria-label attribute
    "Bimolecular step: two particles collide.": "二分子の素反応：2 個の粒子が衝突する。",

    // Molecularity of an elementary step > figure label
    "Bimolecular": "二分子",

    // Molecularity of an elementary step > figure label
    "the usual case": "ふつうはこれ",

    // Molecularity of an elementary step > aria-label attribute
    "Termolecular step: three particles meet at the same moment, which is rare.": "三分子の素反応：3 個の粒子が同じ瞬間に出会う。まれである。",

    // Molecularity of an elementary step > figure label
    "Termolecular": "三分子",

    // Molecularity of an elementary step > figure label
    "three at the same instant: rare": "同時に 3 個：まれ",

    // Molecularity of an elementary step > figcaption
    "Molecularity counts the reacting particles in <em>one elementary step</em>. The more particles that must meet at once, the less likely the step.": "分子度は、<em>1 つの素反応</em>のなかの反応粒子を数えます。同時に出会わなければならない粒子が多いほど、その反応は起こりにくくなります。",

    // Molecularity of an elementary step > p
    "Termolecular steps are rare. Three particles must meet at the same instant, with enough energy and the right orientation, and that seldom happens. Steps with four or more particles are not proposed at all.": "三分子の素反応はまれです。3 個の粒子が同じ瞬間に出会い、しかも十分なエネルギーと正しい向きをもつ必要があり、そんなことはめったに起こりません。4 個以上の粒子が関わる段階は、そもそも考えません。",

    // Molecularity of an elementary step > h3
    "Molecularity is not the same as order": "分子度と反応次数は同じではない",

    // Molecularity of an elementary step > p
    "For an elementary step, and only for an elementary step, you can write the rate equation from the equation of the step: a bimolecular step <span class=\"chem\">A + B -&gt; products</span> has rate = <i>k</i>[A][B]. Molecularity belongs to one step of a proposed mechanism. Order is measured for the whole reaction. When the slow step is the first step, you can read the rate equation straight from it: the coefficients in that step are the orders. When it is not, the intermediates have to be replaced first, so the orders need not equal the molecularity of any step.": "素反応については、そして素反応に限り、その反応式から速度式を書くことができます。二分子の素反応 <span class=\"chem\">A + B -&gt; products</span> なら rate = <i>k</i>[A][B] です。分子度は、示された反応機構の 1 つの段階がもつ性質です。反応次数は、反応全体について測るものです。遅い段階が最初の段階なら、速度式をそこから直接読み取れます。その段階の係数が、そのまま反応次数になります。そうでないときは、まず中間体を置き換える必要があるので、反応次数がどの段階の分子度とも等しいとは限りません。",

    // Molecularity of an elementary step > common mistake > p
    "Wrong idea: “the reaction is second order, so it is bimolecular”. Overall order comes from experiment. Molecularity is a property of a single step in a mechanism. A reaction can be second order even if its slow step is unimolecular: a fast, reversible step <span class=\"chem\">A + B &lt;=&gt; AB</span> followed by a slow step <span class=\"chem\">AB -&gt; products</span> gives rate = <i>k</i>[A][B], because [AB] is proportional to [A][B].": "よくある誤解：「2 次反応だから二分子反応だ」。全次数は実験から決まります。分子度は、反応機構のなかの 1 つの段階の性質です。遅い段階が単分子でも、反応が 2 次になることがあります。速くて可逆な段階 <span class=\"chem\">A + B &lt;=&gt; AB</span> のあとに遅い段階 <span class=\"chem\">AB -&gt; products</span> が続く場合、[AB] は [A][B] に比例するので、rate = <i>k</i>[A][B] になります。",

    // Molecularity of an elementary step > data-title attribute
    "Molecularity: quick check": "分子度：確認クイズ",

    // The Arrhenius equation > data-toc attribute
    // The Arrhenius equation > h2
    "The Arrhenius equation": "アレニウスの式",

    // The Arrhenius equation > p
    "As the temperature rises, the rate constant increases, and not in a straight line: it rises faster and faster. The reason is in the Maxwell–Boltzmann curve. A small rise in temperature makes a large difference to the fraction of collisions with energy of at least E<sub>a</sub>. The Arrhenius equation puts this into numbers.": "温度が上がると速度定数は大きくなります。しかも直線的ではなく、だんだん急に大きくなります。その理由は、マクスウェル・ボルツマン分布曲線にあります。温度がわずかに上がるだけで、E<sub>a</sub> 以上のエネルギーをもつ衝突の割合が大きく変わるのです。アレニウスの式は、これを数式で表します。",

    // The Arrhenius equation > aria-label attribute
    "Graph of the rate constant k against temperature: a curve that rises more and more steeply.": "速度定数 k と温度のグラフ：だんだん急になって上昇する曲線。",

    // The Arrhenius equation > figure label
    "Temperature, T / K": "温度 T / K",

    // The Arrhenius equation > figure label
    "Rate constant, k": "速度定数 k",

    // The Arrhenius equation > figure label
    "k rises faster": "k はどんどん",

    // The Arrhenius equation > figure label
    "and faster": "大きくなる",

    // The Arrhenius equation > p
    "<i>k</i> against <i>T</i>: a curve, rising ever faster.": "<i>k</i> と <i>T</i> のグラフ：曲線で、どんどん急に上昇します。",

    // The Arrhenius equation > aria-label attribute
    "Arrhenius plot: ln k against 1/T is a straight line sloping down with gradient minus Ea over R.": "アレニウスプロット：ln k と 1/T のグラフは右下がりの直線で、傾きは −Ea/R。",

    // The Arrhenius equation > figure label
    // The Arrhenius factor, A > figure label
    "ln k": "ln k",

    // The Arrhenius equation > figure label
    "high T": "高温",

    // The Arrhenius equation > figure label
    "low T": "低温",

    // The Arrhenius equation > figure label
    // The Arrhenius equation > equation > dt
    "gradient": "傾き",

    // The Arrhenius equation > figure label
    "= −Ea/R": "= −Ea/R",

    // The Arrhenius equation > p
    "ln <i>k</i> against 1/<i>T</i>: a straight line. Low temperature is on the right.": "ln <i>k</i> と 1/<i>T</i> のグラフ：直線になります。低温は右側です。",

    // The Arrhenius equation > figcaption
    "The same data in two forms. Taking logarithms turns the curve into a line, so the gradient gives E<sub>a</sub>. Schematic sketches.": "同じデータを 2 通りに表したものです。対数をとると曲線が直線になり、その傾きから E<sub>a</sub> がわかります。概念図です。",

    // The Arrhenius equation > equation > dd
    "rate constant (units depend on the order)": "速度定数（単位は反応次数によって変わる）",

    // The Arrhenius equation > equation > dd
    "Arrhenius factor (same units as <i>k</i>)": "アレニウス因子（<i>k</i> と同じ単位）",

    // The Arrhenius equation > equation > dt
    // widget string (assets/js/widgets-r2-2h.js)
    "Ea": "Ea",

    // The Arrhenius equation > equation > dd
    "activation energy <span class=\"unit\">J mol-1</span>": "活性化エネルギー <span class=\"unit\">J mol-1</span>",

    // The Arrhenius equation > equation > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "気体定数、8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // The Arrhenius equation > equation > dd
    "temperature <span class=\"unit\">K</span>": "温度 <span class=\"unit\">K</span>",

    // The Arrhenius equation > p
    "The term e<sup>−Ea/RT</sup> is always less than 1. You can think of it as the fraction of collisions that have enough energy to react. A larger E<sub>a</sub> makes it smaller; a higher T makes it larger.": "e<sup>−Ea/RT</sup> の項は、いつも 1 より小さくなります。反応するのに十分なエネルギーをもつ衝突の割合と考えることができます。E<sub>a</sub> が大きいほど小さくなり、T が高いほど大きくなります。",

    // The Arrhenius equation > h3
    "The straight-line form": "直線の形にする",

    // The Arrhenius equation > p
    "Take natural logarithms of both sides:": "両辺の自然対数をとります。",

    // The Arrhenius equation > equation > maths line
    "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>": "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>",

    // The Arrhenius equation > equation > dd
    "ln <i>k</i>": "ln <i>k</i>",

    // The Arrhenius equation > equation > dd
    "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span>": "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span>",

    // The Arrhenius equation > equation > dt
    "intercept": "切片",

    // The Arrhenius equation > equation > dd
    "ln <i>A</i> (at 1/<i>T</i> = 0)": "ln <i>A</i>（1/<i>T</i> = 0 のとき）",

    // The Arrhenius equation > p
    "This has the form y = mx + c. So a graph of ln <i>k</i> against 1/<i>T</i> is a straight line with a negative gradient. The gradient is −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × R.": "これは y = mx + c の形です。だから、ln <i>k</i> と 1/<i>T</i> のグラフは、傾きが負の直線になります。傾きは −E<sub>a</sub>/R なので、E<sub>a</sub> = −傾き × R です。",

    // The Arrhenius equation > data booklet note > p
    "The data booklet gives both forms of the Arrhenius equation and R = 8.31 <span class=\"unit\">J K-1 mol-1</span>. You need to know how to use them, not memorize them.": "データブックレットには、アレニウスの式の 2 つの形と R = 8.31 <span class=\"unit\">J K-1 mol-1</span> が載っています。覚える必要はなく、使えるようになれば大丈夫です。",

    // The Arrhenius equation > widget > data-title attribute
    "Arrhenius plot": "アレニウスプロット",

    // The Arrhenius equation > widget > data-kicker attribute
    "Simulated data": "シミュレーションデータ",

    // The Arrhenius equation > widget > figcaption
    "Set the activation energy, then look at the data and the best-fit line. Switch to “k against T” to see the curve. With realistic scatter, the points do not lie exactly on the line, so the Ea from the gradient is close to, but not exactly, the value used. The best-fit line is calculated by least squares.": "活性化エネルギーを設定して、データと最適な直線を見てみましょう。「k と T」に切り替えると曲線が見えます。現実的なばらつきがあるので、点は直線上にぴったりは並びません。そのため、傾きから求めた Ea は、設定した値に近いものの、同じにはなりません。最適な直線は最小二乗法で求めています。",

    // The Arrhenius equation > worked example > data-kicker attribute
    "Worked example 5": "例題 5",

    // The Arrhenius equation > worked example > h3
    "Activation energy from an Arrhenius plot": "アレニウスプロットから求める活性化エネルギー",

    // The Arrhenius equation > worked example > p
    "A best-fit line on a graph of ln <i>k</i> against 1/<i>T</i> passes through the points (3.00 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20) and (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −8.40). Determine the activation energy in <span class=\"unit\">kJ mol-1</span>.": "ln <i>k</i> と 1/<i>T</i> のグラフの最適な直線が、点 (3.00 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20) と (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −8.40) を通ります。活性化エネルギーを <span class=\"unit\">kJ mol-1</span> で求めなさい (determine)。",

    // The Arrhenius equation > worked example > data-title attribute
    "Find the gradient": "傾きを求める",

    // The Arrhenius equation > worked example > p
    "Use two points on the line, far apart, not two raw data points.": "実測データの 2 点ではなく、直線上の、遠く離れた 2 点を使います。",

    // The Arrhenius equation > worked example > maths line
    "gradient = (−8.40 − (−4.20)) ÷ (3.40 × 10<sup>−3</sup> − 3.00 × 10<sup>−3</sup>)": "傾き = (−8.40 − (−4.20)) ÷ (3.40 × 10<sup>−3</sup> − 3.00 × 10<sup>−3</sup>)",

    // The Arrhenius equation > worked example > data-title attribute
    "Use gradient = −Ea / R": "傾き = −Ea / R を使う",

    // The Arrhenius equation > worked example > p
    "The minus signs cancel, so Ea comes out positive.": "マイナスの符号が打ち消し合うので、Ea は正の値になります。",

    // The Arrhenius equation > worked example > data-title attribute
    "Convert to kJ mol−1": "kJ mol−1 に直す",

    // The Arrhenius equation > worked example > p
    "R is in joules, so the answer is in J mol<sup>−1</sup> until you divide by 1000.": "R の単位はジュールなので、1000 で割るまで、答えは J mol<sup>−1</sup> です。",

    // The Arrhenius equation > worked example > p
    "<i>E</i><sub>a</sub> = 87.3 <span class=\"unit\">kJ mol-1</span> (3 s.f.).": "<i>E</i><sub>a</sub> = 87.3 <span class=\"unit\">kJ mol-1</span>（有効数字 3 桁）。",

    // The Arrhenius equation > aria-label attribute
    "Arrhenius plot with a gradient triangle: ln k against 1/T is a line through (3.00 × 10⁻³, −4.20) and (3.40 × 10⁻³, −8.40); the triangle has base 4.0 × 10⁻⁴ and height −4.20, so the gradient is −1.05 × 10⁴ K and Ea is 87.3 kJ per mole.": "傾きの三角形をかいたアレニウスプロット：ln k と 1/T のグラフは、(3.00 × 10⁻³, −4.20) と (3.40 × 10⁻³, −8.40) を通る直線で、三角形の底辺は 4.0 × 10⁻⁴、高さは −4.20。したがって傾きは −1.05 × 10⁴ K、Ea は 87.3 kJ mol⁻¹。",

    // The Arrhenius equation > figure label
    "gradient = Δy/Δx": "傾き = Δy/Δx",

    // The Arrhenius equation > figure label
    "Ea = 87.3 kJ mol⁻¹": "Ea = 87.3 kJ mol⁻¹",

    // The Arrhenius equation > figcaption
    "Worked example 5 drawn out. Squares are data points; the line is the best fit. The triangle uses two points <em>on the line</em>, far apart, not two data points.": "例題 5 を図にしたものです。四角は実測データの点で、直線は最適な直線です。三角形には、実測データの 2 点ではなく、<em>直線上の</em>遠く離れた 2 点を使います。",

    // The Arrhenius equation > h3
    "Two temperatures, two rate constants": "2 つの温度と 2 つの速度定数",

    // The Arrhenius equation > p
    "Write the linear form at each temperature and subtract. ln <i>A</i> cancels:": "それぞれの温度で直線の形の式を書き、引き算します。ln <i>A</i> が消えます。",

    // The Arrhenius equation > equation > maths line
    "ln <span class=\"frac\"><span><i>k</i><sub>2</sub></span><span><i>k</i><sub>1</sub></span></span> = <span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> (<span class=\"frac\"><span>1</span><span><i>T</i><sub>1</sub></span></span> − <span class=\"frac\"><span>1</span><span><i>T</i><sub>2</sub></span></span>)": "ln <span class=\"frac\"><span><i>k</i><sub>2</sub></span><span><i>k</i><sub>1</sub></span></span> = <span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> (<span class=\"frac\"><span>1</span><span><i>T</i><sub>1</sub></span></span> − <span class=\"frac\"><span>1</span><span><i>T</i><sub>2</sub></span></span>)",

    // The Arrhenius equation > equation > dd
    "rate constants at <i>T</i><sub>1</sub> and <i>T</i><sub>2</sub> (same units)": "<i>T</i><sub>1</sub> と <i>T</i><sub>2</sub> での速度定数（同じ単位）",

    // The Arrhenius equation > equation > dd
    "temperatures <span class=\"unit\">K</span>": "温度 <span class=\"unit\">K</span>",

    // The Arrhenius equation > equation > dt
    "Ea, R": "Ea、R",

    // The Arrhenius equation > equation > dd
    "as above": "上と同じ",

    // The Arrhenius equation > p
    "If your copy of the data booklet does not print this form, derive it as above: it takes two lines. Because only the ratio <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> is used, you can use the ratio of two initial rates instead, if everything except the temperature was kept the same.": "お手元のデータブックレットにこの形が載っていなければ、上のように導いてください。2 行でできます。使うのは比 <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> だけなので、温度以外の条件がすべて同じなら、2 つの初速度の比で代用することもできます。",

    // The Arrhenius equation > worked example > data-kicker attribute
    "Worked example 6": "例題 6",

    // The Arrhenius equation > worked example > h3
    "Activation energy from two temperatures": "2 つの温度から求める活性化エネルギー",

    // The Arrhenius equation > worked example > p
    "A reaction has <i>k</i> = 1.20 × 10<sup>−3</sup> <span class=\"unit\">s-1</span> at 25.0 °C and <i>k</i> = 8.10 × 10<sup>−3</sup> <span class=\"unit\">s-1</span> at 45.0 °C. Calculate the activation energy.": "ある反応の速度定数は、25.0 °C で <i>k</i> = 1.20 × 10<sup>−3</sup> <span class=\"unit\">s-1</span>、45.0 °C で <i>k</i> = 8.10 × 10<sup>−3</sup> <span class=\"unit\">s-1</span> です。活性化エネルギーを計算しなさい (calculate)。",

    // The Arrhenius equation > worked example > data-title attribute
    "Convert to kelvin": "ケルビンに直す",

    // The Arrhenius equation > worked example > p
    "The Arrhenius equation needs absolute temperature.": "アレニウスの式には絶対温度が必要です。",

    // The Arrhenius equation > worked example > data-title attribute
    "Work out both sides": "両辺を計算する",

    // The Arrhenius equation > worked example > p
    "Keep plenty of digits: 1/T values are close together.": "桁数を多めに残します。1/T の値は近い値になるからです。",

    // The Arrhenius equation > worked example > maths line
    "ln (8.10 × 10<sup>−3</sup> ÷ 1.20 × 10<sup>−3</sup>) = ln 6.75 = 1.9095": "ln (8.10 × 10<sup>−3</sup> ÷ 1.20 × 10<sup>−3</sup>) = ln 6.75 = 1.9095",

    // The Arrhenius equation > worked example > data-title attribute
    "Rearrange for Ea": "Ea について解く",

    // The Arrhenius equation > worked example > p
    "Ea = R × ln(k2/k1) ÷ (1/T1 − 1/T2).": "Ea = R × ln(k2/k1) ÷ (1/T1 − 1/T2)。",

    // The Arrhenius equation > worked example > p
    "Convert to kJ mol<sup>−1</sup> and round to 3 s.f.": "kJ mol<sup>−1</sup> に直し、有効数字 3 桁にします。",

    // The Arrhenius equation > worked example > p
    "<i>E</i><sub>a</sub> = 75.3 <span class=\"unit\">kJ mol-1</span>.": "<i>E</i><sub>a</sub> = 75.3 <span class=\"unit\">kJ mol-1</span>。",

    // The Arrhenius equation > common mistake > p
    "The three classic slips: using °C instead of K, leaving E<sub>a</sub> in J when the question asks for kJ (or putting E<sub>a</sub> in kJ with R = 8.31), and losing the minus sign so that E<sub>a</sub> comes out negative. E<sub>a</sub> is always positive. Also use ln, not log<sub>10</sub>.": "よくある 3 つのミスは次のとおりです。K ではなく °C を使う。問題が kJ を求めているのに E<sub>a</sub> を J のままにする（または R = 8.31 のまま E<sub>a</sub> を kJ にする）。マイナスの符号を落として E<sub>a</sub> が負になる。E<sub>a</sub> はいつも正です。また、log<sub>10</sub> ではなく ln を使います。",

    // The Arrhenius equation > try it > p
    "A reaction has <i>k</i> = 4.60 × 10<sup>−4</sup> <span class=\"unit\">s-1</span> at 30.0 °C and <i>k</i> = 2.90 × 10<sup>−3</sup> <span class=\"unit\">s-1</span> at 55.0 °C. Calculate the activation energy, in <span class=\"unit\">kJ mol-1</span>.": "ある反応の速度定数は、30.0 °C で <i>k</i> = 4.60 × 10<sup>−4</sup> <span class=\"unit\">s-1</span>、55.0 °C で <i>k</i> = 2.90 × 10<sup>−3</sup> <span class=\"unit\">s-1</span> です。活性化エネルギーを <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。",

    // The Arrhenius equation > try it > li
    "Convert both temperatures to kelvin: 303.15 K and 328.15 K.": "2 つの温度をケルビンに直します。303.15 K と 328.15 K です。",

    // The Arrhenius equation > try it > li
    "<i>E</i><sub>a</sub> = 8.31 × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>). Then divide by 1000.": "<i>E</i><sub>a</sub> = 8.31 × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>)。そのあと 1000 で割ります。",

    // The Arrhenius equation > try it > maths line
    "ln (2.90 × 10<sup>−3</sup> ÷ 4.60 × 10<sup>−4</sup>) = ln 6.304 = 1.8412": "ln (2.90 × 10<sup>−3</sup> ÷ 4.60 × 10<sup>−4</sup>) = ln 6.304 = 1.8412",

    // The Arrhenius equation > exam tip (shown in English + translation) > p
    "In a Paper 1B graph question: plot ln <i>k</i> (no units inside the log) against 1/<i>T</i>, draw one straight best-fit line, and take the gradient from two points on your line that are far apart. Markschemes accept a range of answers for a gradient read from a graph.": "Paper 1B のグラフの問題では、ln <i>k</i>（対数の中には単位を入れない）を 1/<i>T</i> に対してプロットし、最適な直線を 1 本引き、その直線上の遠く離れた 2 点から傾きを求めます。グラフから読み取った傾きには、ある範囲の答えが認められます。",

    // The Arrhenius equation > data-title attribute
    "The Arrhenius equation: quick check": "アレニウスの式：確認クイズ",

    // The Arrhenius factor, A > data-toc attribute
    "The Arrhenius factor A": "アレニウス因子 A",

    // The Arrhenius factor, A > h2
    "The Arrhenius factor, <i>A</i>": "アレニウス因子 <i>A</i>",

    // The Arrhenius factor, A > p
    "Collision theory says a reaction needs collisions that have enough energy <strong>and</strong> the right orientation. The Arrhenius equation has one factor for each idea:": "衝突理論では、反応には、十分なエネルギー<strong>と</strong>正しい向きをもつ衝突が必要です。アレニウスの式には、それぞれの考え方に対応する因子があります。",

    // The Arrhenius factor, A > li
    "e<sup>−Ea/RT</sup> deals with <strong>energy</strong>: the fraction of collisions with at least E<sub>a</sub>.": "e<sup>−Ea/RT</sup> は<strong>エネルギー</strong>を表します。E<sub>a</sub> 以上のエネルギーをもつ衝突の割合です。",

    // The Arrhenius factor, A > li
    "The <dfn data-def=\"The pre-exponential factor in the Arrhenius equation. It takes into account the frequency of collisions with proper orientation.\">Arrhenius factor</dfn>, <i>A</i>, deals with <strong>frequency and orientation</strong>: how often particles collide with a proper orientation.": "<dfn data-def=\"アレニウスの式の前指数因子。正しい向きでの衝突の頻度を表す。\">アレニウス因子 <span class=\"en-term\">(Arrhenius factor)</span></dfn> <i>A</i> は、<strong>頻度と向き</strong>を表します。粒子が正しい向きで衝突する回数です。",

    // The Arrhenius factor, A > data-def attribute
    "The pre-exponential factor in the Arrhenius equation. It takes into account the frequency of collisions with proper orientation.": "アレニウスの式の前指数因子。正しい向きでの衝突の頻度を表す。",

    // The Arrhenius factor, A > p
    "So <i>A</i> is the value <i>k</i> would have if every correctly oriented collision had enough energy. It has the same units as <i>k</i>. Over a normal range of temperatures, it is treated as a constant. Reactions between large molecules, which must line up in one particular way, tend to have smaller values of <i>A</i>.": "つまり <i>A</i> は、正しい向きの衝突がすべて十分なエネルギーをもっていたとしたときの <i>k</i> の値です。単位は <i>k</i> と同じです。ふつうの温度の範囲では、定数として扱います。大きな分子どうしの反応は、特定の向きにそろう必要があるので、<i>A</i> の値が小さくなりがちです。",

    // The Arrhenius factor, A > aria-label attribute
    "Two ideas for the Arrhenius factor: the best-fit line of ln k against 1/T extended back to 1/T equals zero meets the y-axis at ln A; and in k equals A times e to the minus Ea over RT, A covers collision frequency and orientation while the exponential term is the fraction of collisions with enough energy.": "アレニウス因子についての 2 つの考え方：ln k と 1/T の最適な直線を 1/T = 0 まで延ばすと、y 軸と ln A で交わる。また、k = A × e^(−Ea/RT) で、A は衝突の頻度と向きを表し、指数の項は十分なエネルギーをもつ衝突の割合を表す。",

    // The Arrhenius factor, A > figure label
    "1/T / 10⁻³ K⁻¹ (0 is the y-axis)": "1/T / 10⁻³ K⁻¹（0 のところが y 軸）",

    // The Arrhenius factor, A > figure label
    "intercept = ln A": "切片 = ln A",

    // The Arrhenius factor, A > figure label
    "extend the line back": "直線を延ばす",

    // The Arrhenius factor, A > figure label
    "(dashed) to 1/T = 0": "（破線）1/T = 0 まで",

    // The Arrhenius factor, A > figure label
    "measured": "測定値",

    // The Arrhenius factor, A > figure label
    "k = A × e^(−Ea/RT)": "k = A × e^(−Ea/RT)",

    // The Arrhenius factor, A > figure label
    "A: collision frequency": "A：衝突の頻度",

    // The Arrhenius factor, A > figure label
    "with right orientation": "正しい向きの",

    // The Arrhenius factor, A > figure label
    "e^(−Ea/RT): fraction": "e^(−Ea/RT)：割合",

    // The Arrhenius factor, A > figure label
    "of collisions with E ≥ Ea": "E ≥ Ea の衝突の",

    // The Arrhenius factor, A > figcaption
    "Left: the intercept is a long way outside the measured data, which is why <em>A</em> is calculated rather than read. Below: each part of the equation answers one condition of collision theory.": "左：切片は、測定したデータからずっと離れたところにあります。だから <em>A</em> は、読み取るのではなく計算で求めます。下：式の各部分は、衝突理論の条件のそれぞれに対応しています。",

    // The Arrhenius factor, A > h3
    "Finding A from data": "データから A を求める",

    // The Arrhenius factor, A > p
    "On a graph of ln <i>k</i> against 1/<i>T</i>, the intercept at 1/<i>T</i> = 0 is ln <i>A</i>. That point is far off the left of any real graph, so calculate it: put the gradient and one point on the line into ln <i>k</i> = gradient × (1/<i>T</i>) + ln <i>A</i>.": "ln <i>k</i> と 1/<i>T</i> のグラフで、1/<i>T</i> = 0 のときの切片が ln <i>A</i> です。その点は、実際のグラフの範囲のずっと左の外側にあるので、計算で求めます。傾きと直線上の 1 点を、ln <i>k</i> = 傾き × (1/<i>T</i>) + ln <i>A</i> に代入します。",

    // The Arrhenius factor, A > worked example > data-kicker attribute
    "Worked example 7": "例題 7",

    // The Arrhenius factor, A > worked example > h3
    "The Arrhenius factor from the best-fit line": "最適な直線から求めるアレニウス因子",

    // The Arrhenius factor, A > worked example > p
    "Use the line in worked example 5 (gradient −1.05 × 10<sup>4</sup> K, passing through (3.00 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20)). The reaction is first order, with <i>k</i> in <span class=\"unit\">s-1</span>. Determine <i>A</i>.": "例題 5 の直線（傾き −1.05 × 10<sup>4</sup> K、点 (3.00 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20) を通る）を使います。反応は 1 次で、<i>k</i> の単位は <span class=\"unit\">s-1</span> です。<i>A</i> を求めなさい (determine)。",

    // The Arrhenius factor, A > worked example > data-title attribute
    "Write the line": "直線の式を書く",

    // The Arrhenius factor, A > worked example > p
    "The linear Arrhenius equation is y = mx + c, with c = ln A.": "アレニウスの式を直線の形にすると y = mx + c で、c = ln A です。",

    // The Arrhenius factor, A > worked example > maths line
    "ln <i>k</i> = −1.05 × 10<sup>4</sup> × (1/<i>T</i>) + ln <i>A</i>": "ln <i>k</i> = −1.05 × 10<sup>4</sup> × (1/<i>T</i>) + ln <i>A</i>",

    // The Arrhenius factor, A > worked example > data-title attribute
    "Substitute a point on the line": "直線上の点を代入する",

    // The Arrhenius factor, A > worked example > p
    "Any point on the best-fit line will do.": "最適な直線上の点なら、どれを使ってもかまいません。",

    // The Arrhenius factor, A > worked example > maths line
    "−4.20 = −1.05 × 10<sup>4</sup> × 3.00 × 10<sup>−3</sup> + ln <i>A</i>": "−4.20 = −1.05 × 10<sup>4</sup> × 3.00 × 10<sup>−3</sup> + ln <i>A</i>",

    // The Arrhenius factor, A > worked example > maths line
    "ln <i>A</i> = −4.20 + 31.5 = 27.3": "ln <i>A</i> = −4.20 + 31.5 = 27.3",

    // The Arrhenius factor, A > worked example > data-title attribute
    "Undo the logarithm": "対数をもとに戻す",

    // The Arrhenius factor, A > worked example > p
    "A = e<sup>ln A</sup>. The units are the units of k.": "A = e<sup>ln A</sup>。単位は k の単位と同じです。",

    // The Arrhenius factor, A > worked example > p
    "<i>A</i> = 7.2 × 10<sup>11</sup> <span class=\"unit\">s-1</span> (2 s.f.: a small error in ln A makes a large error in A).": "<i>A</i> = 7.2 × 10<sup>11</sup> <span class=\"unit\">s-1</span>（有効数字 2 桁。ln A のわずかな誤差が、A では大きな誤差になります）。",

    // The Arrhenius factor, A > try it > p
    "A first-order reaction has E<sub>a</sub> = 85.0 <span class=\"unit\">kJ mol-1</span> and <i>k</i> = 3.60 × 10<sup>−4</sup> <span class=\"unit\">s-1</span> at 298 K. Calculate the Arrhenius factor, <i>A</i>.": "1 次反応の E<sub>a</sub> = 85.0 <span class=\"unit\">kJ mol-1</span>、298 K での <i>k</i> = 3.60 × 10<sup>−4</sup> <span class=\"unit\">s-1</span> です。アレニウス因子 <i>A</i> を計算しなさい (calculate)。",

    // The Arrhenius factor, A > try it > li
    "Rearrange <i>k</i> = <i>A</i>e<sup>−Ea/RT</sup> to <i>A</i> = <i>k</i> × e<sup>Ea/RT</sup>.": "<i>k</i> = <i>A</i>e<sup>−Ea/RT</sup> を変形して、<i>A</i> = <i>k</i> × e<sup>Ea/RT</sup> とします。",

    // The Arrhenius factor, A > try it > li
    "Use E<sub>a</sub> = 85 000 <span class=\"unit\">J mol-1</span>: Ea/RT = 85 000 ÷ (8.31 × 298) = 34.32.": "E<sub>a</sub> = 85 000 <span class=\"unit\">J mol-1</span> を使います。Ea/RT = 85 000 ÷ (8.31 × 298) = 34.32。",

    // The Arrhenius factor, A > key idea > p
    "Temperature changes <i>k</i> through the e<sup>−Ea/RT</sup> term. A catalyst changes <i>k</i> by lowering E<sub>a</sub>. Neither changes the orders in the rate equation.": "温度は、e<sup>−Ea/RT</sup> の項を通して <i>k</i> を変えます。触媒は、E<sub>a</sub> を下げることで <i>k</i> を変えます。どちらも、速度式の反応次数は変えません。",

    // The Arrhenius factor, A > not needed for IB > p
    "You do not need a formula for collision frequency, a separate “steric factor”, or transition-state theory. You only need to say that <i>A</i> takes into account the frequency of collisions with the proper orientation.": "衝突頻度の式、別個の「立体因子」、遷移状態理論は必要ありません。<i>A</i> には、正しい向きでの衝突の頻度が含まれている、と言えれば十分です。",

    // The Arrhenius factor, A > data-title attribute
    "The Arrhenius factor: quick check": "アレニウス因子：確認クイズ",

    // Linking it up > h2
    "Linking it up": "つなげてみよう",

    // Linking it up > p
    "The syllabus asks questions that connect this topic to others. Here are short answers to four of them.": "シラバスには、このトピックをほかのトピックとつなげる問いがあります。そのうち 4 つに、短く答えます。",

    // Linking it up > h3
    "How are the SN1 and SN2 mechanisms supported by kinetic data?": "SN1 と SN2 の反応機構は、速度のデータでどう裏づけられるでしょうか。",

    // Linking it up > p
    "For a tertiary halogenoalkane, the rate depends only on [halogenoalkane]: rate = <i>k</i>[RX]. That fits a slow first step in which the C–X bond breaks on its own (unimolecular), followed by a fast attack of the nucleophile. For a primary halogenoalkane, rate = <i>k</i>[RX][OH<sup>−</sup>]. That fits one bimolecular step in which the nucleophile attacks as the halide leaves. You will study these mechanisms in Reactivity 3.4. The mechanism builder includes the tertiary case.": "第三級のハロゲノアルカン (halogenoalkane) では、速さは [ハロゲノアルカン] だけで決まります。rate = <i>k</i>[RX] です。これは、まず C–X 結合が単独で切れる遅い段階（単分子）があり、そのあとに求核剤の速い攻撃が続く、という機構に合います。第一級のハロゲノアルカンでは、rate = <i>k</i>[RX][OH<sup>−</sup>] です。これは、ハロゲン化物イオンが離れるのと同時に求核剤が攻撃する、1 つの二分子の段階に合います。これらの反応機構は Reactivity 3.4 で学びます。反応機構ビルダーには、第三級の場合も入っています。",

    // Linking it up > h3
    "Can a reaction mechanism ever be proved?": "反応機構は証明できるでしょうか。",

    // Linking it up > p
    "No. A mechanism is a scientific hypothesis. Kinetic data can rule a mechanism out, or show it is consistent, but more than one mechanism may fit the same data. Detecting a proposed intermediate makes a mechanism more convincing. This is how much of science works: models are supported by evidence, not proved by it.": "できません。反応機構は科学的な仮説です。速度のデータで、ある反応機構を否定したり、データと矛盾しないことを示したりはできますが、同じデータに合う反応機構が複数あることもあります。仮定した中間体が検出されれば、その反応機構はより説得力を増します。科学の多くはこのように進みます。モデルは証拠によって裏づけられますが、証明されるわけではありません。",

    // Linking it up > h3
    "Why is the rate usually measured as an initial rate?": "なぜ、速度はふつう初速度として測るのでしょうか。",

    // Linking it up > p
    "At the start, every concentration is known from how the mixture was made, and no products are present to react back or interfere. Later, concentrations have changed by amounts you would have to calculate, and the rate must be found from a tangent drawn by eye, which adds uncertainty (Tool 3).": "反応の初めには、混ぜ合わせ方からすべての濃度がわかり、逆反応したり邪魔をしたりする生成物もありません。時間がたつと、濃度は変化していて、その量は計算しなければなりません。また、速度は目で見て引いた接線から求めることになり、不確かさが増えます（Tool 3）。",

    // Linking it up > h3
    "How can technology help to find an activation energy?": "活性化エネルギーを求めるのに、技術はどう役立つでしょうか。",

    // Linking it up > p
    "A data logger with a colorimeter or gas pressure sensor can follow a reaction at several temperatures. A spreadsheet then calculates 1/<i>T</i> and ln <i>k</i>, plots them, and fits a straight line. Minus the gradient times R gives E<sub>a</sub> (Tools 2 and 3).": "比色計や気体の圧力センサーをつないだデータロガーを使えば、いくつもの温度で反応を追跡できます。そのあと表計算ソフトで 1/<i>T</i> と ln <i>k</i> を計算し、プロットして、直線を当てはめます。傾きにマイナスをつけて R をかけると E<sub>a</sub> が求まります（Tools 2 と 3）。",

    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. You get feedback after each question, and questions you have not yet answered correctly come up first.": "基礎から発展まで、3 つのセットがあります。ここにある問題はすべて HL 追加内容です。1 問ごとにフィードバックがあり、まだ正解していない問題が先に出ます。",

    // Exam-style practice > data-title attribute
    "2.2 HL Foundation: one idea at a time": "2.2 HL 基礎：1 つずつ理解する",

    // Exam-style practice > data-title attribute
    "2.2 HL Exam standard": "2.2 HL 試験レベル",

    // Exam-style practice > data-title attribute
    "2.2 HL Challenge": "2.2 HL チャレンジ",

    // Exam-style practice > p
    "For rates from graphs, collision theory, Maxwell–Boltzmann curves and catalysts, go back to <a href=\"r2-2.html\">2.2 How fast? The rate of chemical change</a>.": "グラフからの速度、衝突理論、マクスウェル・ボルツマン分布曲線、触媒については、<a href=\"r2-2.html\">2.2 どれくらい速い？ 化学変化の速さ</a>に戻ってください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "NO₂ + CO → NO + CO₂ (below about 500 K)": "NO₂ + CO → NO + CO₂（約 500 K 以下）",

    // widget string (assets/js/widgets-r2-2h.js)
    "2NO + Br₂ → 2NOBr": "2NO + Br₂ → 2NOBr",

    // widget string (assets/js/widgets-r2-2h.js)
    "2H₂O₂ → 2H₂O + O₂ (catalysed by I⁻ ions)": "2H₂O₂ → 2H₂O + O₂（I⁻ イオンが触媒）",

    // widget string (assets/js/widgets-r2-2h.js)
    "(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻": "(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻",

    // widget string (assets/js/widgets-r2-2h.js)
    "Reaction": "反応",

    // widget string (assets/js/widgets-r2-2h.js)
    "Proposed mechanism": "示された反応機構",

    // widget string (assets/js/widgets-r2-2h.js)
    "Slow step": "遅い段階",

    // widget string (assets/js/widgets-r2-2h.js)
    "Step {n}": "段階 {n}",

    // widget string (assets/js/widgets-r2-2h.js)
    "Schematic energy profile for the chosen mechanism: one hump for each step, with transition states at the peaks and intermediates in the troughs between them": "選んだ反応機構の概略のエネルギー図：段階ごとに 1 つの山があり、山の頂上に遷移状態、山と山の間の谷に中間体がある",

    // widget string (assets/js/widgets-r2-2h.js)
    "Experimental rate equation": "実験で求めた速度式",

    // widget string (assets/js/widgets-r2-2h.js)
    "Predicted by this mechanism": "この反応機構から予測される速度式",

    // widget string (assets/js/widgets-r2-2h.js)
    "Intermediates": "中間体",

    // widget string (assets/js/widgets-r2-2h.js)
    "Catalyst": "触媒",

    // widget string (assets/js/widgets-r2-2h.js)
    "Overall equation:": "全体の反応式：",

    // widget string (assets/js/widgets-r2-2h.js)
    "Experimental rate equation:": "実験で求めた速度式：",

    // widget string (assets/js/widgets-r2-2h.js)
    "slow: rate-determining": "遅い：律速段階",

    // widget string (assets/js/widgets-r2-2h.js)
    "fast": "速い",

    // widget string (assets/js/widgets-r2-2h.js)
    "Yes.": "はい。",

    // widget string (assets/js/widgets-r2-2h.js)
    "The steps add up to the overall equation.": "段階を足すと、全体の反応式になります。",

    // widget string (assets/js/widgets-r2-2h.js)
    "No.": "いいえ。",

    // widget string (assets/js/widgets-r2-2h.js)
    "The steps add up to {eq}, not to the overall equation.": "段階を足すと {eq} になり、全体の反応式になりません。",

    // widget string (assets/js/widgets-r2-2h.js)
    "The slow step gives {eq}, which matches the experimental rate equation.": "遅い段階から {eq} が得られ、実験で求めた速度式と一致します。",

    // widget string (assets/js/widgets-r2-2h.js)
    "The slow step gives {eq}, which does not match the experimental rate equation.": "遅い段階から {eq} が得られ、実験で求めた速度式と一致しません。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Consistent with the data. This supports the mechanism, but it does not prove it: another mechanism could fit the same data.": "データと矛盾しません。これは反応機構を裏づけますが、証明するものではありません。同じデータに合う別の反応機構もありえます。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Not consistent with the data, so this mechanism (with this slow step) can be rejected.": "データと矛盾するので、この反応機構（この遅い段階をもつもの）は退けられます。",

    // widget string (assets/js/widgets-r2-2h.js)
    "This single step is termolecular. Three particles colliding at the same moment, with enough energy and the right orientation, is very unlikely, so a mechanism made of bimolecular steps is more probable.": "この段階は三分子です。3 個の粒子が同じ瞬間に、十分なエネルギーと正しい向きで衝突することはきわめて起こりにくいので、二分子の段階だけからなる反応機構のほうが、可能性が高くなります。",

    // widget string (assets/js/widgets-r2-2h.js)
    "{x} is used in one step and made again in a later step, so it is a catalyst. It appears in the rate equation but not in the overall equation.": "{x} は、ある段階で使われ、あとの段階で再びつくられるので、触媒です。速度式には現れますが、全体の反応式には現れません。",

    // widget string (assets/js/widgets-r2-2h.js)
    "none": "なし",

    // widget string (assets/js/widgets-r2-2h.js)
    "Reaction coordinate": "反応座標",

    // widget string (assets/js/widgets-r2-2h.js)
    "TS": "TS",

    // widget string (assets/js/widgets-r2-2h.js)
    "TS{n}": "TS{n}",

    // widget string (assets/js/widgets-r2-2h.js)
    "Mystery reaction {n}": "謎の反応 {n}",

    // widget string (assets/js/widgets-r2-2h.js)
    "A random reaction": "ランダムな反応",

    // widget string (assets/js/widgets-r2-2h.js)
    "[A] / mol dm⁻³": "[A] / mol dm⁻³",

    // widget string (assets/js/widgets-r2-2h.js)
    "[B] / mol dm⁻³": "[B] / mol dm⁻³",

    // widget string (assets/js/widgets-r2-2h.js)
    "Run experiment": "実験する",

    // widget string (assets/js/widgets-r2-2h.js)
    "The table is full. Clear it to start again.": "表がいっぱいです。消してやり直してください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "You have already run this experiment. Change one concentration.": "この実験はもう行いました。濃度を 1 つ変えてください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Clear table": "表を消す",

    // widget string (assets/js/widgets-r2-2h.js)
    "The reaction is A + B → products. Its rate equation is hidden. Run experiments, then deduce the rate equation and the rate constant.": "反応は A + B → 生成物です。速度式は隠されています。実験をして、速度式と速度定数を導いてください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to A": "A についての反応次数",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to B": "B についての反応次数",

    // widget string (assets/js/widgets-r2-2h.js)
    "e.g. 4.5e-2": "例：4.5e-2",

    // widget string (assets/js/widgets-r2-2h.js)
    "Rate constant <i>k</i>": "速度定数 <i>k</i>",

    // widget string (assets/js/widgets-r2-2h.js)
    "Check": "確認",

    // widget string (assets/js/widgets-r2-2h.js)
    "Show the answer": "答えを見る",

    // widget string (assets/js/widgets-r2-2h.js)
    "Experiments run": "行った実験",

    // widget string (assets/js/widgets-r2-2h.js)
    "Rate constant": "速度定数",

    // widget string (assets/js/widgets-r2-2h.js)
    "No experiments yet. Choose [A] and [B], then press Run experiment.": "まだ実験がありません。[A] と [B] を選んで、「実験する」を押してください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Initial rates at constant temperature": "一定温度での初速度",

    // widget string (assets/js/widgets-r2-2h.js)
    "Initial rate / mol dm<sup>−3</sup> s<sup>−1</sup>": "初速度 / mol dm<sup>−3</sup> s<sup>−1</sup>",

    // widget string (assets/js/widgets-r2-2h.js)
    "not yet deduced": "まだ導いていません",

    // widget string (assets/js/widgets-r2-2h.js)
    "Run two experiments in which only [{x}] changes.": "[{x}] だけが変わる 2 つの実験を行ってください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Experiments {i} and {j}: [{x}] × {cf}, rate × {rf}. {rf} = {cf}<sup>{o}</sup>, so the order with respect to {x} is {o}.": "実験 {i} と {j}：[{x}] × {cf}、速度 × {rf}。{rf} = {cf}<sup>{o}</sup> なので、{x} についての反応次数は {o} です。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Run at least three experiments first: you need one pair that changes only [A] and one pair that changes only [B].": "まず、少なくとも 3 回実験してください。[A] だけが変わる組と、[B] だけが変わる組が必要です。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Choose an order for A and for B.": "A と B の反応次数を選んでください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to A: correct.": "A についての反応次数：正解です。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to A: not right. Compare two experiments in which only [A] changes.": "A についての反応次数：違います。[A] だけが変わる 2 つの実験を比べましょう。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to B: correct.": "B についての反応次数：正解です。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Order with respect to B: not right. Compare two experiments in which only [B] changes.": "B についての反応次数：違います。[B] だけが変わる 2 つの実験を比べましょう。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Type a value for k, using one experiment and your rate equation.": "1 つの実験と自分の速度式を使って、k の値を入力してください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "I cannot read the value of k. Type a number such as 4.5e-2.": "k の値が読み取れません。4.5e-2 のような数を入力してください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "k: correct value.": "k：正しい値です。",

    // widget string (assets/js/widgets-r2-2h.js)
    "k: not right. Rearrange: k = rate ÷ ([A]<sup>m</sup>[B]<sup>n</sup>), and use the units of each value.": "k：違います。式を変形しましょう。k = rate ÷ ([A]<sup>m</sup>[B]<sup>n</sup>) で、各値の単位も使います。",

    // widget string (assets/js/widgets-r2-2h.js)
    "k: check your orders first. The value of k depends on them.": "k：まず反応次数を確認しましょう。k の値は反応次数によって決まります。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Choose the units of k.": "k の単位を選んでください。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Units of k: correct.": "k の単位：正解です。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Units of k: not right. Put the units of rate, concentration and k into the rate equation and solve for k.": "k の単位：違います。速度、濃度、k の単位を速度式に入れて、k について解きましょう。",

    // widget string (assets/js/widgets-r2-2h.js)
    "(overall order {o})": "（全次数 {o}）",

    // widget string (assets/js/widgets-r2-2h.js)
    "Any experiment gives the same k (within rounding). The units come from rate ÷ concentration<sup>{o}</sup>.": "どの実験からでも、同じ k が得られます（四捨五入の範囲で）。単位は rate ÷ 濃度<sup>{o}</sup> から決まります。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Zero": "0 次",

    // widget string (assets/js/widgets-r2-2h.js)
    "First": "1 次",

    // widget string (assets/js/widgets-r2-2h.js)
    "Second": "2 次",

    // widget string (assets/js/widgets-r2-2h.js)
    "Compare all": "すべて比較",

    // widget string (assets/js/widgets-r2-2h.js)
    "Starting concentration [A]₀": "初濃度 [A]₀",

    // widget string (assets/js/widgets-r2-2h.js)
    "Two graphs. Left or top: concentration of A against time. Right or bottom: rate against concentration of A. A marker shows the chosen time on both graphs; the tangent on the first graph has a gradient equal to minus the rate.": "2 つのグラフ。左または上：A の濃度と時間。右または下：速度と A の濃度。選んだ時刻が両方のグラフに印で示されます。最初のグラフの接線の傾きは、速度にマイナスをつけた値に等しくなります。",

    // widget string (assets/js/widgets-r2-2h.js)
    "[A] at this time": "この時刻の [A]",

    // widget string (assets/js/widgets-r2-2h.js)
    "Rate at this time": "この時刻の速度",

    // widget string (assets/js/widgets-r2-2h.js)
    "rate = k, rate = k[A], rate = k[A]<sup>2</sup>": "rate = k、rate = k[A]、rate = k[A]<sup>2</sup>",

    // widget string (assets/js/widgets-r2-2h.js)
    "order {o}: {v}": "{o} 次：{v}",

    // widget string (assets/js/widgets-r2-2h.js)
    "Zero order falls in a straight line. First and second order curve, and second order levels off most.": "0 次は直線的に減ります。1 次と 2 次は曲線を描き、2 次はいちばん緩やかになります。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Zero: horizontal line. First: straight line through the origin. Second: upward curve through the origin.": "0 次：水平な直線。1 次：原点を通る直線。2 次：原点を通る上向きの曲線。",

    // widget string (assets/js/widgets-r2-2h.js)
    "depends on the order": "次数によって決まる",

    // widget string (assets/js/widgets-r2-2h.js)
    "rate = k[A]<sup>2</sup>": "rate = k[A]<sup>2</sup>",

    // widget string (assets/js/widgets-r2-2h.js)
    "(A is used up)": "（A が使い果たされる）",

    // widget string (assets/js/widgets-r2-2h.js)
    "Straight line with a constant negative gradient: the rate does not change as A is used up.": "傾きが一定の負の直線：A が使われても、速度は変わりません。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Curve: the gradient falls as [A] falls. Doubling [A] doubles the gradient.": "曲線：[A] が下がると傾きが小さくなります。[A] が 2 倍になると、傾きも 2 倍になります。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Curve that falls steeply at first and then levels off more slowly than first order: rate depends on [A]².": "最初は急に下がり、そのあと 1 次よりも緩やかに平らになる曲線：速度は [A]² に依存します。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Horizontal line: the rate is the same at every concentration.": "水平な直線：速度はどの濃度でも同じです。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Straight line through the origin: rate ∝ [A].": "原点を通る直線：rate ∝ [A]。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Upward curve through the origin: doubling [A] makes the rate four times bigger.": "原点を通る上向きの曲線：[A] が 2 倍になると、速度は 4 倍になります。",

    // widget string (assets/js/widgets-r2-2h.js)
    "time / s": "時間 / s",

    // widget string (assets/js/widgets-r2-2h.js)
    "rate / mol dm⁻³ s⁻¹": "速度 / mol dm⁻³ s⁻¹",

    // widget string (assets/js/widgets-r2-2h.js)
    "zero order": "0 次",

    // widget string (assets/js/widgets-r2-2h.js)
    "first order": "1 次",

    // widget string (assets/js/widgets-r2-2h.js)
    "second order": "2 次",

    // widget string (assets/js/widgets-r2-2h.js)
    "tangent: gradient = −rate": "接線：傾き = −速度",

    // widget string (assets/js/widgets-r2-2h.js)
    "This diagram needs chart.js.": "この図には chart.js が必要です。",

    // widget string (assets/js/widgets-r2-2h.js)
    "Plot": "プロット",

    // widget string (assets/js/widgets-r2-2h.js)
    "ln k against 1/T": "ln k と 1/T",

    // widget string (assets/js/widgets-r2-2h.js)
    "k against T": "k と T",

    // widget string (assets/js/widgets-r2-2h.js)
    "Activation energy used to make the data": "データをつくるのに使った活性化エネルギー",

    // widget string (assets/js/widgets-r2-2h.js)
    "Arrhenius factor A used": "使ったアレニウス因子 A",

    // widget string (assets/js/widgets-r2-2h.js)
    "Measurement scatter": "測定のばらつき",

    // widget string (assets/js/widgets-r2-2h.js)
    "None": "なし",

    // widget string (assets/js/widgets-r2-2h.js)
    "Realistic": "現実的",

    // widget string (assets/js/widgets-r2-2h.js)
    "New measurements": "新しい測定",

    // widget string (assets/js/widgets-r2-2h.js)
    "Gradient of best-fit line": "最適な直線の傾き",

    // widget string (assets/js/widgets-r2-2h.js)
    "Ea = −gradient × R": "Ea = −傾き × R",

    // widget string (assets/js/widgets-r2-2h.js)
    "Intercept = ln A": "切片 = ln A",

    // widget string (assets/js/widgets-r2-2h.js)
    "A = e<sup>intercept</sup>": "A = e<sup>切片</sup>",

    // widget string (assets/js/widgets-r2-2h.js)
    "(used: {v})": "（使った値：{v}）",

    // widget string (assets/js/widgets-r2-2h.js)
    "Simulated rate constants for a first-order reaction": "1 次反応のシミュレーション速度定数",

  }
});
