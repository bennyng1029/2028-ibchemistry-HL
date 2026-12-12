/* r3-1h — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-1h', {
  strings: {

    // page title (browser tab)
    "3.1 Proton transfer reactions: Additional HL | IB Chem Lab": "3.1 プロトン移動反応：HL 追加内容 | IB Chem Lab",

    // Proton transfer reactions: Additional HL > page header > p
    "Reactivity 3.1 · Additional HL": "Reactivity 3.1 · HL 追加内容",

    // Proton transfer reactions: Additional HL > page header > h1
    "Proton transfer reactions: Additional HL": "プロトン移動反応：HL 追加内容",

    // Proton transfer reactions: Additional HL > page header > span
    "What happens when protons are transferred?": "プロトンが移動すると、何が起こるでしょうか。",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "身につけること",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "このページの内容はすべて HL 追加内容です。ノートを見ずにできるようになったら、1 つずつチェックしましょう。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate pOH from [OH<sup>−</sup>] and back, and use pH + pOH = 14.00 at 298 K.": "[OH<sup>−</sup>] から pOH を求め、逆に pOH から [OH<sup>−</sup>] を求める。298 K で pH + pOH = 14.00 を使う。",

    // What you need to be able to do > checklist > Additional HL > span
    "Write <i>K</i><sub>a</sub> and <i>K</i><sub>b</sub> expressions for weak acids and weak bases.": "弱酸と弱塩基の <i>K</i><sub>a</sub> と <i>K</i><sub>b</sub> の式を書く。",

    // What you need to be able to do > checklist > Additional HL > span
    "Compare the strengths of weak acids and bases from <i>K</i><sub>a</sub>, <i>K</i><sub>b</sub>, p<i>K</i><sub>a</sub> or p<i>K</i><sub>b</sub> values.": "<i>K</i><sub>a</sub>、<i>K</i><sub>b</sub>、p<i>K</i><sub>a</sub>、p<i>K</i><sub>b</sub> の値から、弱酸と弱塩基の強さを比較する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate the pH of a weak acid or weak base, and <i>K</i><sub>a</sub> or <i>K</i><sub>b</sub> from a pH, using the approximation that ionization is small.": "電離の程度が小さいという近似を使って、弱酸や弱塩基の pH を求める。また、pH から <i>K</i><sub>a</sub> や <i>K</i><sub>b</sub> を求める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> and p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for a conjugate pair.": "共役な酸と塩基の対について、<i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> と p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 を使う。",

    // What you need to be able to do > checklist > Additional HL > span
    "Write hydrolysis equations for NH<sub>4</sub><sup>+</sup>, RCOO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup> and HCO<sub>3</sub><sup>−</sup>, and predict whether a salt solution is acidic, neutral or basic.": "NH<sub>4</sub><sup>+</sup>、RCOO<sup>−</sup>、CO<sub>3</sub><sup>2−</sup>、HCO<sub>3</sub><sup>−</sup> の加水分解の反応式を書き、塩の水溶液が酸性、中性、塩基性のどれになるかを予測する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Sketch and recognize the pH curves for all four combinations of strong and weak acids and bases.": "強酸・弱酸と強塩基・弱塩基の 4 通りの組み合わせすべてについて、pH 曲線の概形を描き、見分ける。",

    // What you need to be able to do > checklist > Additional HL > span
    "Read the initial pH, equivalence point, buffer region and half-equivalence point (pH = p<i>K</i><sub>a</sub> or pOH = p<i>K</i><sub>b</sub>) from a pH curve.": "pH 曲線から、初めの pH、当量点、緩衝領域、半当量点（pH = p<i>K</i><sub>a</sub> または pOH = p<i>K</i><sub>b</sub>）を読み取る。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the equilibrium HIn ⇌ H<sup>+</sup> + In<sup>−</sup> to explain why an indicator changes colour near its p<i>K</i><sub>a</sub>.": "平衡 HIn ⇌ H<sup>+</sup> + In<sup>−</sup> を使って、指示薬が p<i>K</i><sub>a</sub> の近くで色を変える理由を説明する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Choose a suitable indicator for a titration, and tell the end point from the equivalence point.": "滴定に適した指示薬を選び、終点と当量点の違いを説明する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe the composition of acidic and basic buffers, including those made by partial neutralization.": "部分中和でつくったものも含めて、酸性の緩衝液と塩基性の緩衝液の組成を記述する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain, with equations, how a buffer resists changes in pH.": "緩衝液が pH の変化を抑えるしくみを、反応式を使って説明する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate the pH of a buffer, or the composition needed for a given pH.": "緩衝液の pH、または、ある pH にするために必要な組成を計算する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain the effect of dilution on the pH of a buffer.": "希釈が緩衝液の pH に与える影響を説明する。",

    // Before you start > data-toc attribute
    // Before you start > h2
    "Before you start": "はじめに",

    // Before you start > p
    "This page builds on the SL and HL core content of Reactivity 3.1. Check that you can do these things first. If one is not secure, go back to <a href=\"r3-1.html\">3.1 Proton transfer reactions</a>.": "このページは、Reactivity 3.1 の SL と HL の共通内容（コア）をもとにしています。まず、次のことができるか確認しましょう。確実でないものがあれば、<a href=\"r3-1.html\">3.1 プロトン移動反応</a>に戻ってください。",

    // Before you start > li
    "Identify the <strong>Brønsted–Lowry acid</strong> (proton donor) and <strong>base</strong> (proton acceptor) in an equation, and the two <strong>conjugate acid–base pairs</strong>.": "式の中の<strong>ブレンステッド・ローリーの酸</strong>（プロトン供与体）と<strong>塩基</strong>（プロトン受容体）、および 2 組の<strong>共役酸塩基対</strong>を見つける。",

    // Before you start > li
    "Convert between pH and [H<sup>+</sup>]: pH = −log[H<sup>+</sup>] and [H<sup>+</sup>] = 10<sup>−pH</sup>.": "pH と [H<sup>+</sup>] を相互に変換する：pH = −log[H<sup>+</sup>]、[H<sup>+</sup>] = 10<sup>−pH</sup>。",

    // Before you start > li
    "Use <span class=\"mono\"><i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup></span> at 298 K.": "298 K で <span class=\"mono\"><i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup></span> を使う。",

    // Before you start > li
    "Explain that a <strong>strong</strong> acid or base is fully ionized in water and a <strong>weak</strong> one is only partly ionized.": "<strong>強</strong>酸・強塩基は水中で完全に電離し、<strong>弱</strong>酸・弱塩基は一部しか電離しないことを説明する。",

    // Before you start > li
    "Sketch the pH curve for a strong acid titrated with a strong base, with its equivalence point at pH 7.": "強酸を強塩基で滴定したときの pH 曲線を描く。当量点は pH 7 になる。",

    // Before you start > p
    "The core page treats weak acids in words. This page puts numbers on them: how weak, what pH, and what happens to the pH during a titration. It then uses those ideas to explain indicators and buffers. You will also need equilibrium constants from Reactivity 2.3.": "コアのページでは、弱酸を言葉で扱いました。このページでは、それを数値で表します。どのくらい弱いのか、pH はいくつか、滴定中に pH がどう変わるかを調べます。そのうえで、指示薬と緩衝液をこれらの考え方で説明します。Reactivity 2.3 の平衡定数も必要になります。",

    // The pOH scale > data-toc attribute
    // The pOH scale > equation > dt
    // The pOH scale > figure label
    "pOH": "pOH",

    // The pOH scale > h2
    "The pOH scale": "pOH のスケール",

    // The pOH scale > p
    "pH is a log scale for [H<sup>+</sup>]. The <dfn data-def=\"pOH = −log[OH⁻]. A log scale for the concentration of hydroxide ions.\">pOH</dfn> scale does the same job for hydroxide ions. It is handy whenever you start from a base, because you meet [OH<sup>−</sup>] first.": "pH は [H<sup>+</sup>] の対数目盛です。<dfn data-def=\"pOH = −log[OH⁻]。水酸化物イオンの濃度の対数目盛。\">pOH <span class=\"en-term\">(pOH)</span></dfn> は、水酸化物イオンについて同じはたらきをする目盛です。塩基から考えはじめるときは、最初に [OH<sup>−</sup>] が出てくるので便利です。",

    // The pOH scale > data-def attribute
    "pOH = −log[OH⁻]. A log scale for the concentration of hydroxide ions.": "pOH = −log[OH⁻]。水酸化物イオンの濃度の対数目盛。",

    // The pOH scale > equation > maths line
    "pOH = −log<sub>10</sub>[OH<sup>−</sup>] and [OH<sup>−</sup>] = 10<sup>−pOH</sup>": "pOH = −log<sub>10</sub>[OH<sup>−</sup>]、[OH<sup>−</sup>] = 10<sup>−pOH</sup>",

    // The pOH scale > equation > dt
    "[OH<sup>−</sup>]": "[OH<sup>−</sup>]",

    // The pOH scale > equation > dd
    "concentration of hydroxide ions <span class=\"unit\">mol dm-3</span>": "水酸化物イオンの濃度 <span class=\"unit\">mol dm-3</span>",

    // The pOH scale > p
    "Take logs of <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> and change the signs. You get a simple sum that holds in every aqueous solution at 298 K:": "<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> の両辺の対数をとって、符号を変えます。すると、298 K のどの水溶液でも成り立つ、簡単な和の式が得られます。",

    // The pOH scale > equation > maths line
    "pH + pOH = 14.00 (at 298 K)": "pH + pOH = 14.00（298 K）",

    // The pOH scale > equation > dt
    // The pOH scale > figure label
    // The pOH scale > try it > data-label attribute
    // Ka, Kb, pKa and pKb > try it > data-label attribute
    // The pH of salt solutions > try it > data-label attribute
    // How indicators work > figure label
    // Choosing an indicator > figure label
    // The pH of a buffer > try it > data-label attribute
    "pH": "pH",

    // The pOH scale > equation > dd
    "−log[H<sup>+</sup>], no unit": "−log[H<sup>+</sup>]、単位なし",

    // The pOH scale > equation > dd
    "−log[OH<sup>−</sup>], no unit": "−log[OH<sup>−</sup>]、単位なし",

    // The pOH scale > p
    "A neutral solution has pH = pOH = 7.00. An acidic solution has pOH above 7. An alkaline solution has pOH below 7.": "中性の水溶液では pH = pOH = 7.00 です。酸性の水溶液では pOH が 7 より大きく、アルカリ性の水溶液では pOH が 7 より小さくなります。",

    // The pOH scale > data booklet note > p
    "The data booklet gives pH = −log[H<sup>+</sup>], pOH = −log[OH<sup>−</sup>] and <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup> at 298 K. The value 14.00 is p<i>K</i><sub>w</sub> at 298 K. At other temperatures <i>K</i><sub>w</sub> changes, so the sum is not 14.": "データブックレットには、pH = −log[H<sup>+</sup>]、pOH = −log[OH<sup>−</sup>]、298 K での <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup> が載っています。14.00 という値は、298 K での p<i>K</i><sub>w</sub> です。ほかの温度では <i>K</i><sub>w</sub> が変わるので、和は 14 になりません。",

    // The pOH scale > aria-label attribute
    "Two aligned scales. The top scale is pH from 0 on the left to 14 on the right. The bottom scale is pOH from 14 on the left to 0 on the right. Any vertical line crosses both scales and the two numbers add up to 14. For example pH 3 lines up with pOH 11. Neutral, pH 7 and pOH 7, is in the middle.": "2 本の目盛をそろえて並べた図です。上の目盛は pH で、左の 0 から右の 14 まで。下の目盛は pOH で、左の 14 から右の 0 までです。どこに縦線を引いても 2 つの目盛にまたがり、2 つの数の和は 14 になります。たとえば pH 3 は pOH 11 と同じ位置です。中性、つまり pH 7 と pOH 7 は真ん中にあります。",

    // The pOH scale > figure label
    // The pH of salt solutions > table > td
    // The pH of salt solutions > figure label
    "acidic": "酸性",

    // The pOH scale > figure label
    "alkaline": "アルカリ性",

    // The pOH scale > figure label
    "pH 3 + pOH 11 = 14": "pH 3 + pOH 11 = 14",

    // The pOH scale > figure label
    "pH 10 + pOH 4 = 14": "pH 10 + pOH 4 = 14",

    // The pOH scale > figure label
    "neutral: pH = pOH = 7.00": "中性：pH = pOH = 7.00",

    // The pOH scale > figcaption
    "The pH and pOH scales run in opposite directions. Line up any vertical, and the two numbers add up to 14.00 (at 298 K).": "pH の目盛と pOH の目盛は、逆向きに進みます。縦線をどこに引いても、2 つの数の和は 14.00 になります（298 K）。",

    // The pOH scale > worked example > data-kicker attribute
    "Worked example 1": "例題 1",

    // The pOH scale > worked example > h3
    "pOH and pH of a strong base": "強塩基の pOH と pH",

    // The pOH scale > worked example > p
    "Calculate the pOH and the pH of 0.0250 mol dm<sup>−3</sup> sodium hydroxide at 298 K.": "298 K で、0.0250 mol dm<sup>−3</sup> の水酸化ナトリウム水溶液の pOH と pH を計算しなさい。",

    // The pOH scale > worked example > data-title attribute
    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // The pH of salt solutions > worked example > data-title attribute
    "Find [OH⁻]": "[OH⁻] を求める",

    // The pOH scale > worked example > p
    "NaOH is a strong base: every formula unit gives one OH<sup>−</sup> ion.": "NaOH は強塩基なので、化学式 1 つあたり OH<sup>−</sup> が 1 個できます。",

    // The pOH scale > worked example > data-title attribute
    "Find pOH": "pOH を求める",

    // The pOH scale > worked example > p
    "pOH is minus the log of [OH<sup>−</sup>].": "pOH は [OH<sup>−</sup>] の対数にマイナスをつけたものです。",

    // The pOH scale > worked example > maths line
    "pOH = −log(0.0250) = 1.602": "pOH = −log(0.0250) = 1.602",

    // The pOH scale > worked example > data-title attribute
    "Find pH": "pH を求める",

    // The pOH scale > worked example > p
    "At 298 K, pH + pOH = 14.00. Give pH to 2 decimal places.": "298 K では pH + pOH = 14.00 です。pH は小数第 2 位まで答えます。",

    // The pOH scale > worked example > p
    "pOH = 1.60, pH = 12.40": "pOH = 1.60、pH = 12.40",

    // The pOH scale > try it > p
    "A solution has [OH<sup>−</sup>] = 4.0 × 10<sup>−3</sup> mol dm<sup>−3</sup> at 298 K. Calculate its pH to 2 decimal places.": "298 K で、ある水溶液の [OH<sup>−</sup>] = 4.0 × 10<sup>−3</sup> mol dm<sup>−3</sup> です。pH を小数第 2 位まで計算しなさい。",

    // The pOH scale > try it > li
    "Start with pOH, because you are given [OH<sup>−</sup>].": "[OH<sup>−</sup>] が与えられているので、まず pOH を求めます。",

    // The pOH scale > try it > li
    "pOH = −log(4.0 × 10<sup>−3</sup>). Then subtract it from 14.00.": "pOH = −log(4.0 × 10<sup>−3</sup>)。次に、それを 14.00 から引きます。",

    // The pOH scale > try it > maths line
    "pOH = −log(4.0 × 10<sup>−3</sup>) = 2.398": "pOH = −log(4.0 × 10<sup>−3</sup>) = 2.398",

    // The pOH scale > common mistake > p
    "Wrong idea: “pH = −log[OH<sup>−</sup>] for a base.” That number is the pOH. Students often stop there and report a pH of 1.60 for an alkali. Always ask whether your answer makes sense: an alkali has a pH above 7.": "間違った考え：「塩基では pH = −log[OH<sup>−</sup>] である。」この値は pOH です。ここで止めて、アルカリ性の水溶液の pH を 1.60 と答えてしまう人がよくいます。答えが妥当かどうかをいつも確かめましょう。アルカリ性の水溶液の pH は 7 より大きくなります。",

    // The pOH scale > data-title attribute
    "pOH: quick check": "pOH：確認クイズ",

    // Ka, Kb, pKa and pKb > data-toc attribute
    "Ka, Kb and weak acid pH": "Ka、Kb と弱酸の pH",

    // Ka, Kb, pKa and pKb > h2
    "K<sub>a</sub>, K<sub>b</sub>, pK<sub>a</sub> and pK<sub>b</sub>": "K<sub>a</sub>、K<sub>b</sub>、pK<sub>a</sub>、pK<sub>b</sub>",

    // Ka, Kb, pKa and pKb > p
    "“Weak” covers a wide range. Ethanoic acid and methanoic acid are both weak, but methanoic acid ionizes about ten times more. To compare them we need a number. Because a weak acid sets up an equilibrium, that number is an equilibrium constant.": "「弱い」といっても、強さには幅があります。エタン酸とメタン酸はどちらも弱酸ですが、メタン酸のほうが約 10 倍多く電離します。くらべるには数値が必要です。弱酸は平衡の状態になるので、その数値は平衡定数です。",

    // Ka, Kb, pKa and pKb > h3
    "Weak acids: K<sub>a</sub>": "弱酸：K<sub>a</sub>",

    // Ka, Kb, pKa and pKb > p
    "For a weak acid HA in water:": "水中の弱酸 HA について：",

    // Ka, Kb, pKa and pKb > p
    "<span class=\"chem\">HA(aq) &lt;=&gt; H+(aq) + A-(aq)</span>": "<span class=\"chem\">HA(aq) &lt;=&gt; H+(aq) + A-(aq)</span>",

    // Ka, Kb, pKa and pKb > equation > maths line
    "<i>K</i><sub>a</sub> = <span class=\"frac\"><span>[H<sup>+</sup>][A<sup>−</sup>]</span><span>[HA]</span></span> p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>": "<i>K</i><sub>a</sub> = <span class=\"frac\"><span>[H<sup>+</sup>][A<sup>−</sup>]</span><span>[HA]</span></span> p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>",

    // Ka, Kb, pKa and pKb > equation > dt
    // Ka × Kb = Kw for a conjugate pair > equation > dt
    "K<sub>a</sub>": "K<sub>a</sub>",

    // Ka, Kb, pKa and pKb > equation > dd
    "acid dissociation constant <span class=\"unit\">mol dm-3</span> (units usually left out)": "酸解離定数 <span class=\"unit\">mol dm-3</span>（単位は通常省略します）",

    // Ka, Kb, pKa and pKb > equation > dt
    "[H<sup>+</sup>], [A<sup>−</sup>], [HA]": "[H<sup>+</sup>], [A<sup>−</sup>], [HA]",

    // Ka, Kb, pKa and pKb > equation > dd
    "equilibrium concentrations <span class=\"unit\">mol dm-3</span>": "平衡時の濃度 <span class=\"unit\">mol dm-3</span>",

    // Ka, Kb, pKa and pKb > p
    "The <dfn data-def=\"The equilibrium constant for the ionization of a weak acid, HA ⇌ H⁺ + A⁻.\">acid dissociation constant</dfn>, <i>K</i><sub>a</sub>, is larger for a stronger acid, because more of it is ionized. p<i>K</i><sub>a</sub> runs the other way: the <strong>smaller</strong> the p<i>K</i><sub>a</sub>, the stronger the acid. A difference of 1 in p<i>K</i><sub>a</sub> is a factor of 10 in <i>K</i><sub>a</sub>.": "<dfn data-def=\"弱酸の電離 HA ⇌ H⁺ + A⁻ の平衡定数。\">酸解離定数 <span class=\"en-term\">(acid dissociation constant)</span></dfn> <i>K</i><sub>a</sub> は、強い酸ほど大きくなります。電離する割合が大きいからです。p<i>K</i><sub>a</sub> は逆向きで、p<i>K</i><sub>a</sub> が<strong>小さい</strong>ほど強い酸です。p<i>K</i><sub>a</sub> が 1 違うと、<i>K</i><sub>a</sub> は 10 倍違います。",

    // Ka, Kb, pKa and pKb > data-def attribute
    "The equilibrium constant for the ionization of a weak acid, HA ⇌ H⁺ + A⁻.": "弱酸の電離 HA ⇌ H⁺ + A⁻ の平衡定数。",

    // Ka, Kb, pKa and pKb > h3
    "Weak bases: K<sub>b</sub>": "弱塩基：K<sub>b</sub>",

    // Ka, Kb, pKa and pKb > p
    "A weak base B takes a proton from water:": "弱塩基 B は、水からプロトンを受け取ります。",

    // Ka, Kb, pKa and pKb > p
    "<span class=\"chem\">B(aq) + H2O(l) &lt;=&gt; BH+(aq) + OH-(aq)</span>": "<span class=\"chem\">B(aq) + H2O(l) &lt;=&gt; BH+(aq) + OH-(aq)</span>",

    // Ka, Kb, pKa and pKb > equation > maths line
    "<i>K</i><sub>b</sub> = <span class=\"frac\"><span>[BH<sup>+</sup>][OH<sup>−</sup>]</span><span>[B]</span></span> p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>": "<i>K</i><sub>b</sub> = <span class=\"frac\"><span>[BH<sup>+</sup>][OH<sup>−</sup>]</span><span>[B]</span></span> p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>",

    // Ka, Kb, pKa and pKb > equation > dt
    // Ka × Kb = Kw for a conjugate pair > equation > dt
    "K<sub>b</sub>": "K<sub>b</sub>",

    // Ka, Kb, pKa and pKb > equation > dd
    "base dissociation constant <span class=\"unit\">mol dm-3</span>": "塩基解離定数 <span class=\"unit\">mol dm-3</span>",

    // Ka, Kb, pKa and pKb > equation > dt
    "[BH<sup>+</sup>], [OH<sup>−</sup>], [B]": "[BH<sup>+</sup>], [OH<sup>−</sup>], [B]",

    // Ka, Kb, pKa and pKb > p
    "Water is the solvent. Its concentration hardly changes, so it does not appear in either expression. Ammonia, <span class=\"chem\">NH3</span>, and amines such as methylamine, <span class=\"chem\">CH3NH2</span>, are the usual weak bases.": "水は溶媒です。水の濃度はほとんど変わらないので、どちらの式にも現れません。アンモニア <span class=\"chem\">NH3</span> と、メチルアミン <span class=\"chem\">CH3NH2</span> のようなアミンが、代表的な弱塩基です。",

    // Ka, Kb, pKa and pKb > key idea > p
    "Stronger acid: larger <i>K</i><sub>a</sub>, smaller p<i>K</i><sub>a</sub>. Stronger base: larger <i>K</i><sub>b</sub>, smaller p<i>K</i><sub>b</sub>. Convert every value to the same form before you compare.": "強い酸：<i>K</i><sub>a</sub> が大きく、p<i>K</i><sub>a</sub> が小さい。強い塩基：<i>K</i><sub>b</sub> が大きく、p<i>K</i><sub>b</sub> が小さい。くらべる前に、すべての値を同じ形にそろえましょう。",

    // Ka, Kb, pKa and pKb > aria-label attribute
    "A number line of pKa values from 3 to 10. Methanoic acid, pKa 3.75, benzoic acid, 4.20, ethanoic acid, 4.76, and the ammonium ion, 9.25, are marked. The smaller the pKa, the stronger the acid. The conjugate base of each has pKb equal to 14.00 minus pKa: 10.25, 9.80, 9.24 and 4.75. A stronger acid has a weaker conjugate base.": "3 から 10 までの pKa の数直線です。メタン酸 pKa 3.75、安息香酸 4.20、エタン酸 4.76、アンモニウムイオン 9.25 が示されています。pKa が小さいほど、強い酸です。それぞれの共役塩基の pKb は 14.00 から pKa を引いた値で、10.25、9.80、9.24、4.75 です。強い酸の共役塩基は、弱い塩基です。",

    // Ka, Kb, pKa and pKb > figure label
    "methanoic acid": "メタン酸",

    // Ka, Kb, pKa and pKb > figure label
    "conjugate base pKb 10.25": "共役塩基 pKb 10.25",

    // Ka, Kb, pKa and pKb > figure label
    "benzoic acid": "安息香酸",

    // Ka, Kb, pKa and pKb > figure label
    "conjugate base pKb 9.80": "共役塩基 pKb 9.80",

    // Ka, Kb, pKa and pKb > figure label
    "ethanoic acid": "エタン酸",

    // Ka, Kb, pKa and pKb > figure label
    "conjugate base pKb 9.24": "共役塩基 pKb 9.24",

    // Ka, Kb, pKa and pKb > figure label
    "ammonium ion": "アンモニウムイオン",

    // Ka, Kb, pKa and pKb > figure label
    "conjugate base pKb 4.75": "共役塩基 pKb 4.75",

    // Ka, Kb, pKa and pKb > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "pKa of the acid": "酸の pKa",

    // Ka, Kb, pKa and pKb > figure label
    "stronger acid, weaker conjugate base": "強い酸ほど共役塩基は弱い",

    // Ka, Kb, pKa and pKb > figcaption
    "Some p<i>K</i><sub>a</sub> values used on this page. Moving left, the acid is stronger and its conjugate base is weaker, because p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.": "このページで使う p<i>K</i><sub>a</sub> の値です。左へ行くほど酸は強く、その共役塩基は弱くなります。p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 だからです。",

    // Ka, Kb, pKa and pKb > data booklet note > p
    "The data booklet lists p<i>K</i><sub>a</sub> values for some weak acids and p<i>K</i><sub>b</sub> values for some weak bases. You do not learn them. On this page the values are always given in the question. Ethanoic acid, for example, is used with p<i>K</i><sub>a</sub> = 4.76.": "データブックレットには、いくつかの弱酸の p<i>K</i><sub>a</sub> と、いくつかの弱塩基の p<i>K</i><sub>b</sub> が載っています。覚える必要はありません。このページでは、必要な値はいつも問題に書いてあります。たとえば、エタン酸には p<i>K</i><sub>a</sub> = 4.76 を使います。",

    // Ka, Kb, pKa and pKb > h3
    "Calculating the pH of a weak acid": "弱酸の pH を計算する",

    // Ka, Kb, pKa and pKb > p
    "You cannot use pH = −log(concentration) for a weak acid, because most of it is not ionized. Use <i>K</i><sub>a</sub> and two simplifications:": "弱酸の大部分は電離していないので、pH = −log（濃度）は使えません。<i>K</i><sub>a</sub> と、次の 2 つの簡略化を使います。",

    // Ka, Kb, pKa and pKb > li
    "Each HA that ionizes makes one H<sup>+</sup> and one A<sup>−</sup>, so <span class=\"mono\">[H<sup>+</sup>] = [A<sup>−</sup>]</span>. (The H<sup>+</sup> from water is negligible.)": "電離した HA 1 個につき、H<sup>+</sup> と A<sup>−</sup> が 1 個ずつできるので、<span class=\"mono\">[H<sup>+</sup>] = [A<sup>−</sup>]</span> です。（水から生じる H<sup>+</sup> は無視できます。）",

    // Ka, Kb, pKa and pKb > li
    "So little HA ionizes that <span class=\"mono\">[HA]<sub>equilibrium</sub> ≈ [HA]<sub>initial</sub></span>.": "電離する HA はごくわずかなので、<span class=\"mono\">[HA]<sub>equilibrium</sub> ≈ [HA]<sub>initial</sub></span> です。",

    // Ka, Kb, pKa and pKb > p
    "Then <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA]<sub>initial</sub>, which you can solve with one square root. There is no need for a quadratic equation.": "すると <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA]<sub>initial</sub> となり、平方根を 1 回とるだけで解けます。2 次方程式は必要ありません。",

    // Ka, Kb, pKa and pKb > worked example > data-kicker attribute
    "Worked example 2": "例題 2",

    // Ka, Kb, pKa and pKb > worked example > h3
    // widget string (assets/js/widgets-r3-1h.js)
    "pH of a weak acid": "弱酸の pH",

    // Ka, Kb, pKa and pKb > worked example > p
    "Calculate the pH of 0.100 mol dm<sup>−3</sup> ethanoic acid, <span class=\"chem\">CH3COOH</span>. p<i>K</i><sub>a</sub> = 4.76.": "0.100 mol dm<sup>−3</sup> のエタン酸 <span class=\"chem\">CH3COOH</span> の pH を計算しなさい。p<i>K</i><sub>a</sub> = 4.76。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Convert pKa to Ka": "pKa を Ka に変換する",

    // Ka, Kb, pKa and pKb > worked example > p
    "The expression needs <i>K</i><sub>a</sub>, not p<i>K</i><sub>a</sub>.": "式に必要なのは p<i>K</i><sub>a</sub> ではなく <i>K</i><sub>a</sub> です。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    "Write Ka with the approximations": "近似を使って Ka の式を書く",

    // Ka, Kb, pKa and pKb > worked example > p
    "[H<sup>+</sup>] = [CH<sub>3</sub>COO<sup>−</sup>], and [CH<sub>3</sub>COOH] ≈ 0.100 mol dm<sup>−3</sup>.": "[H<sup>+</sup>] = [CH<sub>3</sub>COO<sup>−</sup>]、[CH<sub>3</sub>COOH] ≈ 0.100 mol dm<sup>−3</sup>。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    "Solve for [H⁺]": "[H⁺] を求める",

    // Ka, Kb, pKa and pKb > worked example > p
    "Multiply both sides by 0.100, then take the square root.": "両辺に 0.100 をかけてから、平方根をとります。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // The pH of a buffer > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Find the pH": "pH を求める",

    // Ka, Kb, pKa and pKb > worked example > p
    "Round pH to 2 decimal places.": "pH は小数第 2 位まで丸めます。",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "pH = −log(1.318 × 10<sup>−3</sup>) = <b>2.88</b>": "pH = −log(1.318 × 10<sup>−3</sup>) = <b>2.88</b>",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Check the approximation": "近似を確かめる",

    // Ka, Kb, pKa and pKb > worked example > p
    "The approximation is good if only a small fraction of the acid has ionized.": "酸のうち電離したのがわずかな割合なら、近似は妥当です。",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "1.318 × 10<sup>−3</sup> ÷ 0.100 × 100 = 1.3 % ionized": "1.318 × 10<sup>−3</sup> ÷ 0.100 × 100 = 1.3 % 電離",

    // Ka, Kb, pKa and pKb > worked example > p
    "pH = 2.88. A strong acid of the same concentration has pH 1.00.": "pH = 2.88。同じ濃度の強酸の pH は 1.00 です。",

    // Ka, Kb, pKa and pKb > worked example > data-kicker attribute
    "Worked example 3": "例題 3",

    // Ka, Kb, pKa and pKb > worked example > h3
    "K<sub>a</sub> from a measured pH": "測定した pH からの K<sub>a</sub>",

    // Ka, Kb, pKa and pKb > worked example > p
    "A 0.0500 mol dm<sup>−3</sup> solution of a weak acid HA has pH 3.12. Calculate <i>K</i><sub>a</sub> and p<i>K</i><sub>a</sub>.": "弱酸 HA の 0.0500 mol dm<sup>−3</sup> 水溶液の pH は 3.12 です。<i>K</i><sub>a</sub> と p<i>K</i><sub>a</sub> を計算しなさい。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    "Find [H⁺]": "[H⁺] を求める",

    // Ka, Kb, pKa and pKb > worked example > p
    "Reverse the pH definition.": "pH の定義を逆にたどります。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Substitute into Ka": "Ka の式に代入する",

    // Ka, Kb, pKa and pKb > worked example > p
    "[HA] ≈ 0.0500 mol dm<sup>−3</sup>, because only 1.5 % has ionized.": "電離したのは 1.5 % だけなので、[HA] ≈ 0.0500 mol dm<sup>−3</sup> です。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    "Find pKa": "pKa を求める",

    // Ka, Kb, pKa and pKb > worked example > p
    "p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>.": "p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>。",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "p<i>K</i><sub>a</sub> = −log(1.15 × 10<sup>−5</sup>) = <b>4.94</b>": "p<i>K</i><sub>a</sub> = −log(1.15 × 10<sup>−5</sup>) = <b>4.94</b>",

    // Ka, Kb, pKa and pKb > worked example > p
    "<i>K</i><sub>a</sub> = 1.15 × 10<sup>−5</sup>, p<i>K</i><sub>a</sub> = 4.94": "<i>K</i><sub>a</sub> = 1.15 × 10<sup>−5</sup>, p<i>K</i><sub>a</sub> = 4.94",

    // Ka, Kb, pKa and pKb > h3
    "Calculating the pH of a weak base": "弱塩基の pH を計算する",

    // Ka, Kb, pKa and pKb > p
    "The method is the same, with <i>K</i><sub>b</sub> and [OH<sup>−</sup>] in place of <i>K</i><sub>a</sub> and [H<sup>+</sup>]. It takes one extra step at the end: pOH to pH.": "方法は同じで、<i>K</i><sub>a</sub> と [H<sup>+</sup>] のかわりに <i>K</i><sub>b</sub> と [OH<sup>−</sup>] を使います。最後に、pOH から pH を求める段階が 1 つ増えます。",

    // Ka, Kb, pKa and pKb > worked example > data-kicker attribute
    "Worked example 4": "例題 4",

    // Ka, Kb, pKa and pKb > worked example > h3
    // widget string (assets/js/widgets-r3-1h.js)
    "pH of a weak base": "弱塩基の pH",

    // Ka, Kb, pKa and pKb > worked example > p
    "Calculate the pH of 0.200 mol dm<sup>−3</sup> aqueous ammonia at 298 K. p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75.": "298 K で、0.200 mol dm<sup>−3</sup> のアンモニア水の pH を計算しなさい。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Convert pKb to Kb": "pKb を Kb に変換する",

    // Ka, Kb, pKa and pKb > worked example > p
    "Same conversion as for an acid.": "",

    // Ka, Kb, pKa and pKb > worked example > p
    "[NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>] and [NH<sub>3</sub>] ≈ 0.200 mol dm<sup>−3</sup>.": "",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // The pH of salt solutions > worked example > data-title attribute
    "pOH, then pH": "",

    // Ka, Kb, pKa and pKb > worked example > p
    "pH + pOH = 14.00 at 298 K.": "",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "pOH = −log(1.886 × 10<sup>−3</sup>) = 2.724": "",

    // Ka, Kb, pKa and pKb > worked example > p
    "pH = 11.28": "",

    // Ka, Kb, pKa and pKb > widget > data-title attribute
    "Weak acid and weak base calculator": "",

    // Ka, Kb, pKa and pKb > widget > data-kicker attribute
    "Step by step": "",

    // Ka, Kb, pKa and pKb > widget > figcaption
    "Choose the calculation, the concentration and the p<i>K</i> value, then reveal the working one step at a time. The last step checks the approximation: the readout compares your answer with the exact value. You are not expected to calculate the exact value.": "",

    // Ka, Kb, pKa and pKb > try it > p
    "Calculate the pH of 0.0400 mol dm<sup>−3</sup> benzoic acid, <span class=\"chem\">C6H5COOH</span>. p<i>K</i><sub>a</sub> = 4.20. Give the pH to 2 decimal places.": "",

    // Ka, Kb, pKa and pKb > try it > li
    "<i>K</i><sub>a</sub> = 10<sup>−4.20</sup>. Assume [H<sup>+</sup>] = [C<sub>6</sub>H<sub>5</sub>COO<sup>−</sup>] and [C<sub>6</sub>H<sub>5</sub>COOH] ≈ 0.0400.": "",

    // Ka, Kb, pKa and pKb > try it > maths line
    "pH = −log(1.589 × 10<sup>−3</sup>) = <b>2.80</b>": "",

    // Ka, Kb, pKa and pKb > common mistake > p
    "Three slips cost most marks here. Using the initial concentration as [H<sup>+</sup>] (that treats the acid as strong). Forgetting to square [H<sup>+</sup>]. Using <i>K</i><sub>a</sub> where the question gives a base and <i>K</i><sub>b</sub>.": "",

    // Ka, Kb, pKa and pKb > exam tip (shown in English + translation) > p
    "Weak-acid calculations usually earn one mark for [H<sup>+</sup>] (or [OH<sup>−</sup>]), one for the expression with values substituted, and one for the answer, with pH to 2 decimal places. If asked for an assumption, state it in words: “the ionization of the acid is negligible, so [HA]<sub>eqm</sub> ≈ [HA]<sub>initial</sub>”, or “[H<sup>+</sup>] = [A<sup>−</sup>]”.": "",

    // Ka, Kb, pKa and pKb > not needed for IB > p
    "You do not need to solve the quadratic equation for an exact weak-acid pH. The approximation is expected. You also do not need <i>K</i><sub>a</sub> values for the second or third ionization of polyprotic acids.": "",

    // Ka, Kb, pKa and pKb > data-title attribute
    "Ka and weak acid pH: quick check": "",

    // Ka × Kb = Kw for a conjugate pair > data-toc attribute
    "Ka × Kb = Kw": "",

    // Ka × Kb = Kw for a conjugate pair > h2
    "K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub> for a conjugate pair": "",

    // Ka × Kb = Kw for a conjugate pair > p
    "Every weak acid HA has a conjugate base A<sup>−</sup>, and A<sup>−</sup> is itself a weak base. Its two equilibria are linked. Multiply their expressions and almost everything cancels:": "",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "of the acid in the pair": "",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "of its conjugate base": "",

    // Ka × Kb = Kw for a conjugate pair > equation > dt
    "K<sub>w</sub>": "",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "1.00 × 10<sup>−14</sup> at 298 K": "",

    // Ka × Kb = Kw for a conjugate pair > key idea > p
    "The stronger the acid, the weaker its conjugate base, and the other way round. Ethanoic acid (p<i>K</i><sub>a</sub> 4.76) has a conjugate base with p<i>K</i><sub>b</sub> = 9.24. Ammonia (p<i>K</i><sub>b</sub> 4.75) has a conjugate acid, NH<sub>4</sub><sup>+</sup>, with p<i>K</i><sub>a</sub> = 9.25.": "",

    // Ka × Kb = Kw for a conjugate pair > p
    "This is why the conjugate base of a strong acid, such as Cl<sup>−</sup> or NO<sub>3</sub><sup>−</sup>, has no measurable basic strength in water. It also tells you that the anion of a weak acid, such as CH<sub>3</sub>COO<sup>−</sup>, is a weak base. The next section uses this.": "",

    // Ka × Kb = Kw for a conjugate pair > try it > data-label attribute
    "Ka of CH3NH3+": "",

    // Ka × Kb = Kw for a conjugate pair > try it > p
    "Methylamine, <span class=\"chem\">CH3NH2</span>, has p<i>K</i><sub>b</sub> = 3.34. Calculate <i>K</i><sub>a</sub> of its conjugate acid, <span class=\"chem\">CH3NH3+</span>, at 298 K.": "",

    // Ka × Kb = Kw for a conjugate pair > try it > li
    "Find p<i>K</i><sub>a</sub> first: p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.": "",

    // Ka × Kb = Kw for a conjugate pair > try it > li
    "<i>K</i><sub>a</sub> = 10<sup>−10.66</sup>.": "",

    // Ka × Kb = Kw for a conjugate pair > data-title attribute
    "Conjugate pairs: quick check": "",

    // The pH of salt solutions > data-toc attribute
    "pH of salt solutions": "",

    // The pH of salt solutions > h2
    "The pH of salt solutions": "",

    // The pH of salt solutions > p
    "A salt is not always neutral. Dissolve sodium ethanoate and the pH is about 9. Dissolve ammonium chloride and it is about 5. The reason is that some ions react with water. This is called <dfn data-def=\"Reaction of an ion of a salt with water, producing H₃O⁺ or OH⁻ and changing the pH.\">salt hydrolysis</dfn>.": "",

    // The pH of salt solutions > data-def attribute
    "Reaction of an ion of a salt with water, producing H₃O⁺ or OH⁻ and changing the pH.": "",

    // The pH of salt solutions > p
    "Look at each ion and ask which acid or base it came from:": "",

    // The pH of salt solutions > li
    "The ion from a <strong>strong</strong> acid or base (Na<sup>+</sup>, K<sup>+</sup>, Cl<sup>−</sup>, NO<sub>3</sub><sup>−</sup>, SO<sub>4</sub><sup>2−</sup>) does not react with water. It has no effect on the pH.": "",

    // The pH of salt solutions > li
    "The anion of a <strong>weak acid</strong> is a weak base. It accepts a proton from water and makes OH<sup>−</sup>. The solution is basic.": "",

    // The pH of salt solutions > li
    "The cation of a <strong>weak base</strong> is a weak acid. It donates a proton to water and makes H<sub>3</sub>O<sup>+</sup>. The solution is acidic.": "",

    // The pH of salt solutions > table > caption
    "Hydrolysis of the ions you need to know": "",

    // The pH of salt solutions > table > th
    "Ion": "",

    // The pH of salt solutions > table > th
    "Hydrolysis equation": "",

    // The pH of salt solutions > table > th
    "Effect": "",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">NH4+</span>": "",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">NH4+(aq) + H2O(l) &lt;=&gt; NH3(aq) + H3O+(aq)</span>": "",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">RCOO-</span>, e.g. <span class=\"chem\">CH3COO-</span>": "",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">CH3COO-(aq) + H2O(l) &lt;=&gt; CH3COOH(aq) + OH-(aq)</span>": "",

    // The pH of salt solutions > table > td
    // The pH of salt solutions > figure label
    "basic": "",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">CO3^2-</span>": "",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">CO3^2-(aq) + H2O(l) &lt;=&gt; HCO3-(aq) + OH-(aq)</span>": "",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">HCO3-</span>": "",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">HCO3-(aq) + H2O(l) &lt;=&gt; H2CO3(aq) + OH-(aq)</span>": "",

    // The pH of salt solutions > table > td
    "weakly basic": "",

    // The pH of salt solutions > p
    "Hydrogencarbonate is amphiprotic: it could also lose a proton. In water it acts more strongly as a base than as an acid, so sodium hydrogencarbonate solution is weakly basic (pH about 8).": "",

    // The pH of salt solutions > aria-label attribute
    "A two by two grid for the pH of a salt solution. Rows: the acid the salt came from is strong or weak. Columns: the base it came from is strong or weak. Strong acid with strong base, such as NaCl: neutral. Weak acid with strong base, such as CH3COONa: basic, because the anion takes H plus from water and makes OH minus. Strong acid with weak base, such as NH4Cl: acidic, because the cation gives H plus to water. Weak acid with weak base, such as ammonium ethanoate: depends on comparing Ka of the cation with Kb of the anion.": "",

    // The pH of salt solutions > figure label
    "base is strong": "",

    // The pH of salt solutions > figure label
    "base is weak": "",

    // The pH of salt solutions > figure label
    "acid is strong": "",

    // The pH of salt solutions > figure label
    "acid is weak": "",

    // The pH of salt solutions > figure label
    "(HCl, HNO₃)": "",

    // The pH of salt solutions > figure label
    "(CH₃COOH)": "",

    // The pH of salt solutions > figure label
    "neutral": "",

    // The pH of salt solutions > figure label
    "no ion reacts": "",

    // The pH of salt solutions > figure label
    "NH₄⁺ gives H⁺": "",

    // The pH of salt solutions > figure label
    "CH₃COO⁻ takes H⁺": "",

    // The pH of salt solutions > figure label
    "compare": "",

    // The pH of salt solutions > figure label
    "Ka of cation": "",

    // The pH of salt solutions > figure label
    "vs Kb of anion": "",

    // The pH of salt solutions > figcaption
    "The pH of a salt solution depends on which acid and which base the salt came from. Read the row and the column.": "",

    // The pH of salt solutions > key idea > p
    "Strong acid + strong base salt: neutral (NaCl). Weak acid + strong base salt: basic (CH<sub>3</sub>COONa, Na<sub>2</sub>CO<sub>3</sub>). Strong acid + weak base salt: acidic (NH<sub>4</sub>Cl). Weak acid + weak base salt: compare <i>K</i><sub>a</sub> of the cation with <i>K</i><sub>b</sub> of the anion (ammonium ethanoate is close to neutral, because 9.25 and 9.24 are almost equal).": "",

    // The pH of salt solutions > common mistake > p
    "Two common slips: leaving water out of the hydrolysis equation, and writing H<sup>+</sup> as a product for a carbonate or ethanoate. A basic ion takes a proton <em>from</em> water, so the product is OH<sup>−</sup>.": "",

    // The pH of salt solutions > p
    "You can also put a number on the pH of a salt solution. It is the weak acid or weak base method again, with <i>K</i> from <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>. This is useful because it is the pH at the equivalence point of a titration.": "",

    // The pH of salt solutions > worked example > data-kicker attribute
    "Worked example 5": "",

    // The pH of salt solutions > worked example > h3
    "pH of a salt of a weak acid": "",

    // The pH of salt solutions > worked example > p
    "Calculate the pH of 0.100 mol dm<sup>−3</sup> sodium ethanoate at 298 K. p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76.": "",

    // The pH of salt solutions > worked example > data-title attribute
    "Identify the active ion": "",

    // The pH of salt solutions > worked example > p
    "Na<sup>+</sup> does nothing. CH<sub>3</sub>COO<sup>−</sup> is a weak base.": "",

    // The pH of salt solutions > worked example > data-title attribute
    "Find Kb of the ion": "",

    // The pH of salt solutions > worked example > p
    "p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for the conjugate pair.": "",

    // The pH of salt solutions > worked example > maths line
    "p<i>K</i><sub>b</sub> = 14.00 − 4.76 = 9.24, so <i>K</i><sub>b</sub> = 5.754 × 10<sup>−10</sup>": "",

    // The pH of salt solutions > worked example > p
    "Same approximations as for any weak base.": "",

    // The pH of salt solutions > worked example > p
    "pH + pOH = 14.00.": "",

    // The pH of salt solutions > worked example > maths line
    "pOH = 5.12, so pH = 14.00 − 5.12 = <b>8.88</b>": "",

    // The pH of salt solutions > worked example > p
    "pH = 8.88: basic, as predicted.": "",

    // The pH of salt solutions > try it > p
    "Calculate the pH of 0.0500 mol dm<sup>−3</sup> sodium methanoate, <span class=\"chem\">HCOONa</span>, at 298 K. p<i>K</i><sub>a</sub>(<span class=\"chem\">HCOOH</span>) = 3.75.": "",

    // The pH of salt solutions > try it > li
    "HCOO<sup>−</sup> is a weak base. Its p<i>K</i><sub>b</sub> is 14.00 − 3.75.": "",

    // The pH of salt solutions > try it > li
    "[OH<sup>−</sup>] = √(10<sup>−10.25</sup> × 0.0500). Then pOH, then pH.": "",

    // The pH of salt solutions > try it > maths line
    "pOH = 5.78, pH = <b>8.22</b>": "",

    // The pH of salt solutions > not needed for IB > p
    "The acidity of hydrated metal ions, such as [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> or Al<sup>3+</sup>(aq), is not required. Only the ions in the table above are expected.": "",

    // The pH of salt solutions > data-title attribute
    "Salt solutions: quick check": "",

    // pH curves for all four combinations > data-toc attribute
    "pH curves": "",

    // pH curves for all four combinations > h2
    "pH curves for all four combinations": "",

    // pH curves for all four combinations > p
    "At SL you met one pH curve: a strong acid with a strong base. Now the acid, the base or both can be weak. Each combination gives a curve with its own shape, and you should be able to tell them apart at a glance.": "",

    // pH curves for all four combinations > h3
    "Five features to read from any curve": "",

    // pH curves for all four combinations > li
    "<strong>Initial pH.</strong> About 1 for 0.1 mol dm<sup>−3</sup> strong acid, about 3 for a weak acid; about 13 for a strong base, about 11 for a weak base.": "",

    // pH curves for all four combinations > li
    "<strong>Equivalence point.</strong> The middle of the steep section. Its volume follows from the stoichiometry. Its pH is the pH of the salt solution: 7 for strong + strong, above 7 if the acid is weak, below 7 if the base is weak.": "",

    // pH curves for all four combinations > li
    "<strong>Steep section.</strong> Long for strong + strong, shorter if one partner is weak, and missing for weak + weak.": "",

    // pH curves for all four combinations > li
    "<strong>Buffer region.</strong> When a weak acid is in the flask, the early part of the curve is almost flat. Both HA and A<sup>−</sup> are present, so the mixture is a buffer.": "",

    // pH curves for all four combinations > li
    "<strong>Half-equivalence point.</strong> Halfway to equivalence, half of the weak acid has become A<sup>−</sup>. So [HA] = [A<sup>−</sup>], and the <i>K</i><sub>a</sub> expression gives <span class=\"mono\"><i>K</i><sub>a</sub> = [H<sup>+</sup>]</span>, that is <strong>pH = p<i>K</i><sub>a</sub></strong>. For a weak base in the flask, <strong>pOH = p<i>K</i><sub>b</sub></strong> at half-equivalence.": "",

    // pH curves for all four combinations > widget > data-title attribute
    "pH curve explorer": "",

    // pH curves for all four combinations > widget > figcaption
    "25.0 cm<sup>3</sup> is in the flask. Choose the combination, which solution is in the burette, the concentrations and the p<i>K</i> values. The curve is calculated exactly. The shaded band is the buffer region. Pick an indicator to see where its colour changes, which is used in the indicator sections below.": "",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a strong acid with a strong base. It starts at pH 1.00, rises slowly, rises steeply through the equivalence point at 25 cubic centimetres and pH 7.00, then levels off near pH 12.5.": "",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "strong acid + strong base": "",

    // pH curves for all four combinations > figure label
    "volume of base added / cm³": "",

    // pH curves for all four combinations > figure label
    "start 1.0": "",

    // pH curves for all four combinations > figure label
    "equivalence 7.0": "",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a weak acid with a strong base. It starts near pH 2.9, has a buffer region before equivalence where pH equals pKa, 4.76, at half equivalence, and equivalence is at 25 cubic centimetres and pH 8.73, above 7.": "",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "weak acid + strong base": "",

    // pH curves for all four combinations > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "buffer region": "",

    // pH curves for all four combinations > figure label
    "start 2.9": "",

    // pH curves for all four combinations > figure label
    "pH = pKa = 4.76": "",

    // pH curves for all four combinations > figure label
    "equivalence 8.7": "",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a strong acid with a weak base. It starts at pH 1.00, equivalence is at 25 cubic centimetres and pH 5.28, below 7, and after equivalence there is a buffer region of excess weak base and its conjugate acid.": "",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "strong acid + weak base": "",

    // pH curves for all four combinations > figure label
    "equivalence 5.3": "",

    // pH curves for all four combinations > figure label
    "pH = pKa of NH₄⁺, 9.25": "",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a weak acid with a weak base. It starts near pH 2.9 and rises gradually with no steep section; the pH at the equivalence point is about 7.": "",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "weak acid + weak base": "",

    // pH curves for all four combinations > figure label
    "equivalence about 7": "",

    // pH curves for all four combinations > figcaption
    "The four curves, drawn for 0.100 mol dm<sup>−3</sup> solutions with the base added to 25.0 cm<sup>3</sup> of acid. Filled points are landmarks you can read; the shaded band is a buffer region. Calculated exactly, with p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76 and p<i>K</i><sub>b</sub>(NH<sub>3</sub>) = 4.75.": "",

    // pH curves for all four combinations > table > caption
    "The four curves, for 0.100 mol dm<sup>−3</sup> solutions with base added to 25.0 cm<sup>3</sup> of acid": "",

    // pH curves for all four combinations > table > th
    "Acid + base": "",

    // pH curves for all four combinations > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Initial pH": "",

    // pH curves for all four combinations > table > th
    "pH at equivalence": "",

    // pH curves for all four combinations > table > th
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Steep section": "",

    // pH curves for all four combinations > table > th
    "Buffer region": "",

    // pH curves for all four combinations > table > th
    "strong + strong (HCl + NaOH)": "",

    // pH curves for all four combinations > table > td
    "long, about pH 3 to 11": "",

    // pH curves for all four combinations > table > td
    // Choosing an indicator > table > td
    // widget string (assets/js/widgets-r3-1h.js)
    "none": "",

    // pH curves for all four combinations > table > th
    "weak + strong (CH<sub>3</sub>COOH + NaOH)": "",

    // pH curves for all four combinations > table > td
    "about pH 7 to 11": "",

    // pH curves for all four combinations > table > td
    "before equivalence; pH = p<i>K</i><sub>a</sub> = 4.76 at 12.5 cm<sup>3</sup>": "",

    // pH curves for all four combinations > table > th
    "strong + weak (HCl + NH<sub>3</sub>)": "",

    // pH curves for all four combinations > table > td
    "about pH 3 to 7": "",

    // pH curves for all four combinations > table > td
    "after equivalence (excess NH<sub>3</sub> with NH<sub>4</sub><sup>+</sup>)": "",

    // pH curves for all four combinations > table > th
    "weak + weak (CH<sub>3</sub>COOH + NH<sub>3</sub>)": "",

    // pH curves for all four combinations > table > td
    "about 7": "",

    // pH curves for all four combinations > table > td
    "no sharp jump": "",

    // pH curves for all four combinations > table > td
    "before and after equivalence": "",

    // pH curves for all four combinations > common mistake > p
    "Wrong idea: “p<i>K</i><sub>a</sub> is the pH at the equivalence point.” It is the pH at the <em>half</em>-equivalence point. At equivalence there is no HA left, only A<sup>−</sup>.": "",

    // pH curves for all four combinations > worked example > data-kicker attribute
    "Worked example 6": "",

    // pH curves for all four combinations > worked example > h3
    "K<sub>a</sub> from a pH curve": "",

    // pH curves for all four combinations > worked example > p
    "A pH curve for 20.0 cm<sup>3</sup> of a weak acid titrated with sodium hydroxide shows the equivalence point at 18.0 cm<sup>3</sup>. At 9.0 cm<sup>3</sup> the pH is 3.90. Determine <i>K</i><sub>a</sub>.": "",

    // pH curves for all four combinations > worked example > data-title attribute
    "Spot the half-equivalence point": "",

    // pH curves for all four combinations > worked example > p
    "9.0 cm<sup>3</sup> is half of 18.0 cm<sup>3</sup>, so half of the acid has been neutralized.": "",

    // pH curves for all four combinations > worked example > maths line
    "[HA] = [A<sup>−</sup>], so p<i>K</i><sub>a</sub> = pH = 3.90": "",

    // pH curves for all four combinations > worked example > data-title attribute
    "Convert to Ka": "",

    // pH curves for all four combinations > worked example > p
    "The question asks for <i>K</i><sub>a</sub>, not p<i>K</i><sub>a</sub>.": "",

    // pH curves for all four combinations > worked example > p
    "<i>K</i><sub>a</sub> = 1.26 × 10<sup>−4</sup> (p<i>K</i><sub>a</sub> 3.90). The volume of acid and the concentrations are not needed.": "",

    // pH curves for all four combinations > try it > data-label attribute
    "pKb": "",

    // pH curves for all four combinations > try it > p
    "A weak base B is titrated with hydrochloric acid. Halfway to the equivalence point the pH is 9.40. What is p<i>K</i><sub>b</sub> of B?": "",

    // pH curves for all four combinations > try it > li
    "At half-equivalence, [B] = [BH<sup>+</sup>], so pOH = p<i>K</i><sub>b</sub>.": "",

    // pH curves for all four combinations > try it > li
    "Convert the pH to pOH first.": "",

    // pH curves for all four combinations > try it > maths line
    "pOH = 14.00 − 9.40 = 4.60 = p<i>K</i><sub>b</sub>": "",

    // pH curves for all four combinations > try it > p
    "p<i>K</i><sub>b</sub> = <b>4.60</b>. Equivalently, p<i>K</i><sub>a</sub> of BH<sup>+</sup> is 9.40.": "",

    // pH curves for all four combinations > exam tip (shown in English + translation) > p
    "When you sketch a curve, label the axes (pH; volume of titrant / cm<sup>3</sup>), mark the initial pH, the equivalence volume and its pH, and draw the steep section vertically at that volume. For a weak acid, mark the half-equivalence volume and write “pH = p<i>K</i><sub>a</sub>”.": "",

    // pH curves for all four combinations > not needed for IB > p
    "Only monoprotic acids and bases are assessed. You do not need pH curves with two equivalence points (for example H<sub>3</sub>PO<sub>4</sub> or Na<sub>2</sub>CO<sub>3</sub> titrated to two end points). For weak + weak you only interpret the general shape. No calculation is expected.": "",

    // pH curves for all four combinations > data-title attribute
    "pH curves: quick check": "",

    // How indicators work > data-toc attribute
    "Indicators": "",

    // How indicators work > h2
    "How indicators work": "",

    // How indicators work > p
    "An <dfn data-def=\"A weak acid (HIn) whose un-ionized form and conjugate base (In⁻) have different colours.\">acid–base indicator</dfn> is a weak acid, HIn. The acid form HIn and its conjugate base In<sup>−</sup> have different colours. Only a few drops are used, so the indicator does not change the pH of the solution. The solution changes the indicator.": "",

    // How indicators work > data-def attribute
    "A weak acid (HIn) whose un-ionized form and conjugate base (In⁻) have different colours.": "",

    // How indicators work > p
    "<span class=\"chem\">HIn(aq) &lt;=&gt; H+(aq) + In-(aq)</span>": "",

    // How indicators work > p
    "Apply Le Chatelier’s principle from Reactivity 2.3:": "",

    // How indicators work > li
    "In acid, [H<sup>+</sup>] is high. The equilibrium lies to the left, and you see the colour of HIn.": "",

    // How indicators work > li
    "In alkali, OH<sup>−</sup> removes H<sup>+</sup>. The equilibrium shifts to the right, and you see the colour of In<sup>−</sup>.": "",

    // How indicators work > p
    "Rearranging <i>K</i><sub>a</sub> for the indicator shows exactly where the change happens:": "",

    // How indicators work > p
    "When pH = p<i>K</i><sub>a</sub>, [H<sup>+</sup>] = <i>K</i><sub>a</sub>, so the two forms are equal and you see a mixed colour. This is the <dfn data-def=\"The point in a titration at which the indicator changes colour. Its pH is about the pKa of the indicator.\">end point</dfn> of the indicator. The eye sees one pure colour only when one form is about ten times the other. So the visible colour change happens over roughly p<i>K</i><sub>a</sub> ± 1.": "",

    // How indicators work > data-def attribute
    "The point in a titration at which the indicator changes colour. Its pH is about the pKa of the indicator.": "",

    // How indicators work > key idea > p
    "The pH at the end point of an indicator is approximately equal to its p<i>K</i><sub>a</sub>.": "",

    // How indicators work > aria-label attribute
    "Two curves against pH for a weak acid with pKa 4.76. The fraction present as HA falls from nearly 1 at low pH to nearly 0 at high pH. The fraction present as A minus rises the other way. They cross at pH equal to pKa, where each is one half. Within one pH unit either side of the pKa both forms are present in useful amounts: this is the buffer region of a titration, and the colour-change zone of an indicator.": "",

    // How indicators work > figure label
    "pKa ± 1": "",

    // How indicators work > figure label
    "at pH = pKa": "",

    // How indicators work > figure label
    "fraction of the acid": "",

    // How indicators work > figcaption
    "The fraction of a weak acid present as HA and as A<sup>−</sup>, against pH. Where both forms are present in useful amounts (p<i>K</i><sub>a</sub> ± 1), a buffer works and an indicator shows a mixed colour.": "",

    // How indicators work > widget > data-title attribute
    "Inside an indicator": "",

    // How indicators work > widget > figcaption
    "Move the pH and watch the ratio of the two forms. Each unit of pH changes the ratio ten times. The colours of each form are given as words in the labels and readout.": "",

    // How indicators work > table > caption
    "Common indicators": "",

    // How indicators work > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Indicator": "",

    // How indicators work > table > th
    "p<i>K</i><sub>a</sub>": "",

    // How indicators work > table > th
    "pH range": "",

    // How indicators work > table > th
    "Colour in acid → in alkali": "",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "methyl orange": "",

    // How indicators work > table > td
    "red → yellow": "",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "bromophenol blue": "",

    // How indicators work > table > td
    "yellow → blue": "",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "methyl red": "",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "bromothymol blue": "",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "phenol red": "",

    // How indicators work > table > td
    "yellow → red": "",

    // How indicators work > table > th
    // Choosing an indicator > table > td
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "phenolphthalein": "",

    // How indicators work > table > td
    "colourless → pink": "",

    // How indicators work > data booklet note > p
    "The data booklet has a table of indicators with p<i>K</i><sub>a</sub>, pH range and colours. Use the booklet in the exam; you do not need to learn the values. The values in the table above are the long-standing ones from earlier IB booklets. We could not check them against the current booklet, so use the numbers printed in your own copy if they differ.": "",

    // How indicators work > data-title attribute
    "Indicators: quick check": "",

    // Choosing an indicator > data-toc attribute
    // Choosing an indicator > h2
    "Choosing an indicator": "",

    // Choosing an indicator > p
    "Two points in a titration have similar names but different meanings. The <dfn data-def=\"The point at which stoichiometrically equivalent amounts of acid and base have reacted.\">equivalence point</dfn> is where the amounts of acid and base match the equation. The end point is where the indicator changes colour. A good indicator makes the two happen at the same volume.": "",

    // Choosing an indicator > data-def attribute
    "The point at which stoichiometrically equivalent amounts of acid and base have reacted.": "",

    // Choosing an indicator > p
    "That works when the indicator’s pH range lies within the steep section of the pH curve. In the steep section one drop of titrant changes the pH by several units, so the whole colour change happens in that one drop.": "",

    // Choosing an indicator > table > caption
    "Suitable indicators": "",

    // Choosing an indicator > table > th
    "Titration": "",

    // Choosing an indicator > table > th
    "Suitable": "",

    // Choosing an indicator > table > th
    "Unsuitable": "",

    // Choosing an indicator > table > td
    "about pH 3–11": "",

    // Choosing an indicator > table > td
    "almost any: methyl orange, bromothymol blue, phenolphthalein": "",

    // Choosing an indicator > table > td
    "about pH 7–11": "",

    // Choosing an indicator > table > td
    "methyl orange, methyl red: they change in the buffer region": "",

    // Choosing an indicator > table > td
    "about pH 3–7": "",

    // Choosing an indicator > table > td
    "methyl orange, methyl red": "",

    // Choosing an indicator > table > td
    "phenolphthalein: it changes in the buffer region": "",

    // Choosing an indicator > table > td
    "no indicator gives a sharp end point": "",

    // Choosing an indicator > table > td
    "all; use a pH meter instead": "",

    // Choosing an indicator > aria-label attribute
    "An indicator range ladder on a pH axis from 0 to 14. Bars show the colour-change range of six indicators: methyl orange 3.1 to 4.4, bromophenol blue 3.0 to 4.6, methyl red 4.4 to 6.2, bromothymol blue 6.0 to 7.6, phenol red 6.8 to 8.4 and phenolphthalein 8.3 to 10.0. Below, shaded bands show the steep section of each titration curve: strong acid with strong base about pH 3 to 11, weak acid with strong base about pH 7 to 11, strong acid with weak base about pH 3 to 7. Weak acid with weak base has no steep section. A diamond marks the equivalence point pH: 7.0, 8.7, 5.3 and about 7. An indicator is suitable when its bar lies inside the band.": "",

    // Choosing an indicator > figure label
    "steep section": "",

    // Choosing an indicator > figure label
    "strong + strong": "",

    // Choosing an indicator > figure label
    "weak + strong": "",

    // Choosing an indicator > figure label
    "strong + weak": "",

    // Choosing an indicator > figure label
    "weak + weak": "",

    // Choosing an indicator > figure label
    "no steep section": "",

    // Choosing an indicator > figcaption
    "Indicator ranges (bars) against the steep section of each titration curve (shaded). Diamonds mark the equivalence point. An indicator is suitable if its whole bar lies inside the shaded band. Acid is named first in each pair. Ranges are the table values above.": "",

    // Choosing an indicator > p
    "Go back to the pH curve explorer above and try it. Choose “weak acid + strong base” and methyl orange: the readout shows the colour changing after only a few cm<sup>3</sup>. Change to phenolphthalein: the end point falls within a drop of equivalence. Then dilute both solutions to 0.010 mol dm<sup>−3</sup> and watch the steep section shrink.": "",

    // Choosing an indicator > worked example > data-kicker attribute
    "Worked example 7": "",

    // Choosing an indicator > worked example > h3
    "Justify a choice of indicator": "",

    // Choosing an indicator > worked example > p
    "Methanoic acid is titrated with potassium hydroxide solution. The equivalence point is at pH 8.2. Choose an indicator from the table and explain why methyl red is unsuitable.": "",

    // Choosing an indicator > worked example > data-title attribute
    "Find the steep section": "",

    // Choosing an indicator > worked example > p
    "A weak acid with a strong base gives an equivalence pH above 7 and a steep section from about 7 to 11.": "",

    // Choosing an indicator > worked example > maths line
    "steep section ≈ pH 7–11; equivalence pH 8.2": "",

    // Choosing an indicator > worked example > data-title attribute
    "Match an indicator": "",

    // Choosing an indicator > worked example > p
    "The range must lie within the steep section, around the equivalence pH.": "",

    // Choosing an indicator > worked example > maths line
    "phenolphthalein, range 8.3–10.0: <b>suitable</b>": "",

    // Choosing an indicator > worked example > data-title attribute
    "Reject methyl red": "",

    // Choosing an indicator > worked example > p
    "Compare its range with the curve.": "",

    // Choosing an indicator > worked example > p
    "Methyl red changes between pH 4.4 and 6.2. On this curve that pH is reached in the buffer region, well before equivalence, and the pH there changes slowly. The colour would change gradually and too early.": "",

    // Choosing an indicator > worked example > p
    "Phenolphthalein. Methyl red’s range is below the steep section.": "",

    // Choosing an indicator > common mistake > p
    "Wrong idea: “choose the indicator that changes at pH 7.” The indicator must change at the pH of the <em>equivalence point</em>, which is 7 only for strong + strong.": "",

    // Choosing an indicator > exam tip (shown in English + translation) > p
    "For “suitable indicator” marks, say that the indicator’s pH range (or p<i>K</i><sub>a</sub>) lies within the steep / vertical part of the curve, or includes the equivalence point pH. A name alone, without the reason, often earns only one mark.": "",

    // Choosing an indicator > data-title attribute
    "Choosing an indicator: quick check": "",

    // Buffer solutions > data-toc attribute
    // Buffer solutions > h2
    "Buffer solutions": "",

    // Buffer solutions > p
    "Add one drop of 1 mol dm<sup>−3</sup> hydrochloric acid to a beaker of pure water and the pH falls from 7 to about 3. Add it to blood and the pH hardly moves. Blood is a buffer.": "",

    // Buffer solutions > p
    "A <dfn data-def=\"A solution that resists changes in pH when small amounts of acid or alkali are added.\">buffer solution</dfn> resists changes in pH when small amounts of acid or alkali are added. It contains a weak acid and its conjugate base, <strong>both in large amounts</strong>.": "",

    // Buffer solutions > data-def attribute
    "A solution that resists changes in pH when small amounts of acid or alkali are added.": "",

    // Buffer solutions > li
    "An <strong>acidic buffer</strong> (pH below 7): a weak acid and a salt of its conjugate base, for example ethanoic acid and sodium ethanoate.": "",

    // Buffer solutions > li
    "A <strong>basic buffer</strong> (pH above 7): a weak base and a salt of its conjugate acid, for example ammonia and ammonium chloride.": "",

    // Buffer solutions > h3
    "How a buffer works": "",

    // Buffer solutions > p
    "Take the ethanoic acid / ethanoate buffer. Each component deals with one kind of addition:": "",

    // Buffer solutions > li
    "Added acid is removed by the conjugate base: <span class=\"chem\">CH3COO-(aq) + H+(aq) -&gt; CH3COOH(aq)</span>": "",

    // Buffer solutions > li
    "Added alkali is removed by the weak acid: <span class=\"chem\">CH3COOH(aq) + OH-(aq) -&gt; CH3COO-(aq) + H2O(l)</span>": "",

    // Buffer solutions > p
    "Each reaction turns a little of one form into the other. Because both forms are present in large amounts, their ratio, and so the pH, changes very little. For the ammonia buffer, <span class=\"chem\">NH3</span> removes added H<sup>+</sup> and <span class=\"chem\">NH4+</span> removes added OH<sup>−</sup>.": "",

    // Buffer solutions > aria-label attribute
    "Two beakers of a buffer drawn as particles. Left, before: 8 HA molecules and 8 A minus ions, ratio A minus to HA 1.0. An arrow labelled add 2 H plus leads right to the same buffer after the addition: 10 HA and 6 A minus, ratio 0.6. Added H plus has turned 2 A minus into HA, so the ratio, and therefore the pH, changes only a little. The pH falls by about 0.22.": "",

    // Buffer solutions > figure label
    "buffer": "",

    // Buffer solutions > figure label
    "after adding acid": "",

    // Buffer solutions > figure label
    "add 2 H⁺": "",

    // Buffer solutions > figure label
    "A⁻ + H⁺ → HA": "",

    // Buffer solutions > figure label
    "pH = pKa": "",

    // Buffer solutions > figure label
    "pH = pKa − 0.22": "",

    // Buffer solutions > figure label
    "Both forms are plentiful, so the ratio, and the pH, barely moves.": "",

    // Buffer solutions > figure label
    "Pure water given the same acid would change by several pH units.": "",

    // Buffer solutions > figcaption
    "A buffer at the particle level. Added H<sup>+</sup> is mopped up by A<sup>−</sup>, turning it into HA. The ratio changes from 1 to 0.6, so the pH falls by only 0.22.": "",

    // Buffer solutions > widget > data-title attribute
    "Buffer simulator": "",

    // Buffer solutions > widget > figcaption
    "Add small portions of acid or alkali to the buffer and to the same volume of pure water, or dilute both. Keep adding acid to see what happens when the base form runs out. The pH values are calculated exactly; the line below the chart gives the usual approximate estimate.": "",

    // Buffer solutions > h3
    "Making a buffer by partial neutralization": "",

    // Buffer solutions > p
    "You do not need a bottle of the salt. Add a strong base to an <strong>excess</strong> of a weak acid. Part of the acid is converted into its conjugate base, and what is left is a mixture of both. For example, 50 cm<sup>3</sup> of 0.10 mol dm<sup>−3</sup> ethanoic acid with 25 cm<sup>3</sup> of 0.10 mol dm<sup>−3</sup> NaOH leaves equal amounts of CH<sub>3</sub>COOH and CH<sub>3</sub>COO<sup>−</sup>. This is exactly the buffer region of the weak acid pH curve. In the same way, a weak base with less than one equivalent of a strong acid makes a basic buffer.": "",

    // Buffer solutions > common mistake > p
    "A strong acid with its salt (HCl + NaCl) is not a buffer. Cl<sup>−</sup> cannot remove added H<sup>+</sup>. And a buffer does not keep the pH constant: it only keeps the change small, until one component is used up.": "",

    // Buffer solutions > exam tip (shown in English + translation) > p
    "To explain buffer action, give an equation for added H<sup>+</sup>, an equation for added OH<sup>−</sup>, and say that both components are present in large amounts (a large reservoir), so their ratio and the pH change only slightly.": "",

    // Buffer solutions > data-title attribute
    "Buffers: quick check": "",

    // The pH of a buffer > data-toc attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Buffer pH": "",

    // The pH of a buffer > h2
    "The pH of a buffer": "",

    // The pH of a buffer > p
    "The pH of a buffer depends on two things: the p<i>K</i><sub>a</sub> of its weak acid (or p<i>K</i><sub>b</sub> of its weak base), and the ratio of the two components. Rearrange the <i>K</i><sub>a</sub> expression:": "",

    // The pH of a buffer > p
    "In a buffer, [HA] and [A<sup>−</sup>] are both large, and the small ionization hardly changes them. So you can use the amounts you put in. Taking −log of both sides gives a form that many books use:": "",

    // The pH of a buffer > equation > maths line
    "pH = p<i>K</i><sub>a</sub> + log<sub>10</sub> <span class=\"frac\"><span>[A<sup>−</sup>]</span><span>[HA]</span></span>": "",

    // The pH of a buffer > equation > dt
    "pK<sub>a</sub>": "",

    // The pH of a buffer > equation > dd
    "of the weak acid in the buffer": "",

    // The pH of a buffer > equation > dt
    "[A<sup>−</sup>], [HA]": "",

    // The pH of a buffer > equation > dd
    "concentrations (or amounts, since the volume cancels) of the conjugate base and the weak acid <span class=\"unit\">mol dm-3</span>": "",

    // The pH of a buffer > p
    "For a basic buffer, use p<i>K</i><sub>a</sub> of the conjugate acid (p<i>K</i><sub>a</sub> = 14.00 − p<i>K</i><sub>b</sub>), or the same form with pOH: <span class=\"mono\">pOH = p<i>K</i><sub>b</sub> + log([BH<sup>+</sup>]/[B])</span>.": "",

    // The pH of a buffer > key idea > p
    "Equal amounts of HA and A<sup>−</sup> give pH = p<i>K</i><sub>a</sub>. So to make a buffer of a chosen pH, pick a weak acid whose p<i>K</i><sub>a</sub> is close to that pH, then adjust the ratio.": "",

    // The pH of a buffer > worked example > data-kicker attribute
    "Worked example 8": "",

    // The pH of a buffer > worked example > h3
    "pH of a buffer from its composition": "",

    // The pH of a buffer > worked example > p
    "A buffer contains 0.200 mol dm<sup>−3</sup> ethanoic acid and 0.150 mol dm<sup>−3</sup> sodium ethanoate. p<i>K</i><sub>a</sub> = 4.76. Calculate its pH.": "",

    // The pH of a buffer > worked example > data-title attribute
    "Write Ka and rearrange": "",

    // The pH of a buffer > worked example > p
    "The concentrations in a buffer are the ones you made it with.": "",

    // The pH of a buffer > worked example > data-title attribute
    "Substitute": "",

    // The pH of a buffer > worked example > p
    "<i>K</i><sub>a</sub> = 10<sup>−4.76</sup> = 1.738 × 10<sup>−5</sup>.": "",

    // The pH of a buffer > worked example > p
    "Check with the log form: 4.76 + log(0.150 / 0.200) = 4.76 − 0.125.": "",

    // The pH of a buffer > worked example > maths line
    "pH = −log(2.317 × 10<sup>−5</sup>) = <b>4.64</b>": "",

    // The pH of a buffer > worked example > p
    "pH = 4.64: a little below p<i>K</i><sub>a</sub>, because there is more acid than conjugate base.": "",

    // The pH of a buffer > worked example > data-kicker attribute
    "Worked example 9": "",

    // The pH of a buffer > worked example > h3
    "A buffer made by partial neutralization": "",

    // The pH of a buffer > worked example > p
    "50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> ethanoic acid is mixed with 20.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> sodium hydroxide. p<i>K</i><sub>a</sub> = 4.76. Calculate the pH of the mixture.": "",

    // The pH of a buffer > worked example > data-title attribute
    "Amounts mixed": "",

    // The pH of a buffer > worked example > p
    "Work in moles first. Convert cm<sup>3</sup> to dm<sup>3</sup>.": "",

    // The pH of a buffer > worked example > data-title attribute
    "React": "",

    // The pH of a buffer > worked example > p
    "OH<sup>−</sup> is the limiting reactant. It turns an equal amount of acid into ethanoate.": "",

    // The pH of a buffer > worked example > maths line
    "left: CH<sub>3</sub>COOH 0.00600 mol, CH<sub>3</sub>COO<sup>−</sup> 0.00400 mol": "",

    // The pH of a buffer > worked example > data-title attribute
    "Use the ratio": "",

    // The pH of a buffer > worked example > p
    "Both are in the same 70.0 cm<sup>3</sup>, so the volume cancels.": "",

    // The pH of a buffer > worked example > maths line
    "pH = 4.76 + log(0.00400 / 0.00600) = 4.76 − 0.176 = <b>4.58</b>": "",

    // The pH of a buffer > worked example > p
    "pH = 4.58": "",

    // The pH of a buffer > try it > p
    "A buffer contains 0.100 mol dm<sup>−3</sup> ammonia and 0.200 mol dm<sup>−3</sup> ammonium chloride. p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75. Calculate its pH at 298 K.": "",

    // The pH of a buffer > try it > li
    "Either use pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]), or convert to p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25.": "",

    // The pH of a buffer > try it > li
    "pH = 9.25 + log(0.100 / 0.200).": "",

    // The pH of a buffer > try it > maths line
    "pH = 9.25 + log(0.100 / 0.200) = 9.25 − 0.301 = <b>8.95</b>": "",

    // The pH of a buffer > h3
    "Diluting a buffer": "",

    // The pH of a buffer > p
    "Add water to a buffer and both [HA] and [A<sup>−</sup>] fall by the same factor. Their ratio stays the same, so the pH stays almost the same. Compare a strong acid: diluting it ten times raises the pH by a whole unit.": "",

    // The pH of a buffer > p
    "Dilution does change one thing. Each cm<sup>3</sup> now holds less HA and A<sup>−</sup>, so a smaller amount of added acid or alkali is enough to use one of them up. Try it in the buffer simulator: dilute, then add acid.": "",

    // The pH of a buffer > common mistake > p
    "In partial neutralization problems, the most common error is to use the amounts <em>before</em> the reaction. React first, then use the amounts that are left.": "",

    // The pH of a buffer > not needed for IB > p
    "The guide does not name the Henderson–Hasselbalch equation. You may use the log form above, but you can always work from the <i>K</i><sub>a</sub> expression, and it may not be in the data booklet. Calculations of buffer capacity and the chemistry of blood buffers are not required.": "",

    // The pH of a buffer > data-title attribute
    "Buffer pH: quick check": "",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "",

    // Linking it up > p
    "These questions connect this page to other topics. Here are short answers.": "",

    // Linking it up > h3
    "Why are log scales useful for [H<sup>+</sup>], [OH<sup>−</sup>] and K<sub>a</sub>?": "",

    // Linking it up > p
    "These quantities span many powers of ten: [H<sup>+</sup>] runs from about 1 to 10<sup>−14</sup> mol dm<sup>−3</sup>, and <i>K</i><sub>a</sub> values from 10<sup>−2</sup> to 10<sup>−10</sup> and beyond. A log scale turns them into small, easy numbers, and makes ratios into differences: one unit of pH or p<i>K</i><sub>a</sub> is a factor of ten. Structure 1.3 uses log scales in the same way for successive ionization energies.": "",

    // Linking it up > h3
    "How do the common polyatomic anions relate to the acids they come from?": "",

    // Linking it up > p
    "Many polyatomic anions (Structure 2.1) are conjugate bases: ethanoate from ethanoic acid, carbonate and hydrogencarbonate from carbonic acid, nitrate from nitric acid. The stronger the parent acid, the weaker and more stable the anion as a base. That is why nitrate does not affect the pH of a solution and carbonate makes it alkaline.": "",

    // Linking it up > h3
    "How does equilibrium theory explain indicators and buffers?": "",

    // Linking it up > p
    "Both rely on Le Chatelier’s principle (Reactivity 2.3). An indicator’s equilibrium shifts as [H<sup>+</sup>] changes, which changes its colour. In a buffer, added H<sup>+</sup> or OH<sup>−</sup> shifts the HA ⇌ H<sup>+</sup> + A<sup>−</sup> equilibrium, and the large reservoir of both forms absorbs the change. <i>K</i><sub>a</sub> stays constant because the temperature does not change.": "",

    // Linking it up > h3
    "How does a titration give the concentration and the K<sub>a</sub> of an unknown acid?": "",

    // Linking it up > p
    "The equivalence volume gives the amount of acid, by the stoichiometry from Reactivity 2.1, and so its concentration. The pH at half-equivalence gives p<i>K</i><sub>a</sub> directly. The initial pH and the concentration together give a second estimate of <i>K</i><sub>a</sub>. A pH probe and data logger (Tool 2) record the whole curve.": "",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. Give pH to 2 decimal places. The p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub> values you need are given in each question.": "",

    // Exam-style practice > data-title attribute
    "3.1 HL Foundation: one idea at a time": "",

    // Exam-style practice > data-title attribute
    "3.1 HL Exam standard": "",

    // Exam-style practice > data-title attribute
    "3.1 HL Challenge": "",

    // Exam-style practice > p
    "For Brønsted–Lowry acids and bases, pH and the strong acid–strong base pH curve, go back to <a href=\"r3-1.html\">3.1 Proton transfer reactions</a>.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "red": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "yellow": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "blue": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "colourless": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pink": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Calculation": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Ka from pH": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Concentration / mol dm⁻³": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Measured pH": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Next step": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Show all steps": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Start again": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Result": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Fraction ionized": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Approximation": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKb of the base": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Write the equilibrium and Ka": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Write the equilibrium and Kb": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "A weak acid only partly ionizes, so use its Ka expression.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "A weak base only partly reacts with water, so use its Kb expression.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "The expression needs K, not pK. K = 10 to the power of minus pK.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Make the two approximations": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each HA that ionizes gives one H+ and one A−. So little ionizes that [HA] stays close to its starting value.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each B that reacts gives one BH+ and one OH−. So little reacts that [B] stays close to its starting value.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Solve for [H+]": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Solve for [OH−]": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Substitute, then take the square root.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH = −log[H+]. Give pH to 2 decimal places.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find pOH, then pH": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "At 298 K, pH + pOH = 14.00.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "The approximation is good when only a small fraction ionizes (a few percent or less).": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "fraction ionized = {x} ÷ {c} × 100 = {p} %": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Good: under 5 % ionized. The exact pH is {e}, the same to 2 d.p. or within 0.01.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Weak: over 5 % ionized. The exact pH would be {e}. Exams still accept the approximate method unless told otherwise.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Impossible data": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "[H+] cannot be larger than the concentration of a monoprotic acid. Raise the pH or the concentration.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Not a weak acid: change the data.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find [H+] from the pH": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "[H+] = 10 to the power of minus pH.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Use the ionization equation": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each HA that ionizes gives one H+ and one A−, so [A−] = [H+].": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Square [H+], because [H+] and [A−] are equal.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find pKa if asked": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa = −log Ka.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Good: under 5 % ionized. Using [HA] = c − [H+] gives Ka = {k}.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Weak: over 5 % ionized. Using [HA] = c − [H+] gives Ka = {k}.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Acid and base": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "In the burette": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "base (acid in the flask)": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "acid (base in the flask)": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name} (range {lo}–{hi})": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa of the weak acid": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKb of the weak base": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Acid concentration": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Base concentration": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH curve: pH of the flask contents against volume of titrant added, with the equivalence point, the half-equivalence point, the buffer region and the chosen indicator range marked": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Equivalence point": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Half-equivalence": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "{v} cm³ at pH {p}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH {p} at {v} cm³, so pKa = {k}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH {p} at {v} cm³, so pOH = {q} = pKb": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "not used: the species in the flask is strong": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "{d} pH units over ±0.20 cm³: no sharp jump": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "{a} to {b} over ±0.20 cm³": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Choose an indicator to test it against this curve.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name}: the curve never reaches pH {k}, so the colour never changes within this titration.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Unsuitable: with no sharp jump the colour changes gradually over many cm³.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Suitable: its range lies in the steep section.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Usable, but not the best choice: its range is at the edge of the steep section.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Unsuitable: its range is outside the steep section.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name}: end point (pH {k}) at {v} cm³, {e} cm³ from equivalence. {verdict}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Volume of titrant added / cm³": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "equivalence, pH {p}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "half-equivalence: pH = pKa": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "half-equivalence: pOH = pKb": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH of the solution": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Bar showing the fractions of the indicator present as HIn (acid form) and In− (base form) at the chosen pH": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "[In⁻] : [HIn]": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Base form In⁻": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Colour seen": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "HIn: {c}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "In⁻: {c}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa {k}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "{c} (acid form, HIn, dominates)": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "{c} (base form, In⁻, dominates)": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "changing: a mixture of {a} and {b}, inside the range {lo}–{hi}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Buffer": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "ethanoic acid + sodium ethanoate (pKa 4.76)": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "ammonia + ammonium chloride (pKa of NH₄⁺ 9.25)": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "[weak acid form] at the start": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "[conjugate base form] at the start": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Add 1.0 cm³ of 1.00 mol dm⁻³ HCl": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Add 1.0 cm³ of 1.00 mol dm⁻³ NaOH": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Dilute ten times with water": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Water pH": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Amounts in the buffer": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "What happened": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Start: 100 cm³ of buffer and 100 cm³ of pure water.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "The volume is already 10 dm³. Start again to dilute further.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Diluted: the volume is now {v} cm³. Both forms are diluted by the same factor, so their ratio is unchanged.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added H⁺ used up all of the base form. The buffer has been overwhelmed, so the pH falls sharply.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added H⁺ reacts with the base form: it becomes the acid form, so the ratio changes only a little.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added OH⁻ used up all of the acid form. The buffer has been overwhelmed, so the pH rises sharply.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added OH⁻ reacts with the acid form: it becomes the base form, so the ratio changes only a little.": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Henderson–Hasselbalch estimate: pH = pKa + log(n(base form) ÷ n(acid form)) = {p}": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "not valid, one form is used up": "",

    // widget string (assets/js/widgets-r3-1h.js)
    "Line chart of pH after each action, for the buffer and for pure water": "",

  }
});
