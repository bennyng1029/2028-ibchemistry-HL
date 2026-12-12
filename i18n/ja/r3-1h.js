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
    "Calculate pOH from [OH<sup>−</sup>] and back, and use pH + pOH = 14.00 at 298 K.": "[OH<sup>−</sup>] から pOH を求め、pOH からもとの濃度に戻す。298 K で pH + pOH = 14.00 を使う。",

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
    "ammonium ion": "アンモニウム",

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
    "Same conversion as for an acid.": "酸のときと同じ変換です。",

    // Ka, Kb, pKa and pKb > worked example > p
    "[NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>] and [NH<sub>3</sub>] ≈ 0.200 mol dm<sup>−3</sup>.": "[NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>]、[NH<sub>3</sub>] ≈ 0.200 mol dm<sup>−3</sup>。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // The pH of salt solutions > worked example > data-title attribute
    "pOH, then pH": "pOH から pH へ",

    // Ka, Kb, pKa and pKb > worked example > p
    "pH + pOH = 14.00 at 298 K.": "298 K では pH + pOH = 14.00 です。",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "pOH = −log(1.886 × 10<sup>−3</sup>) = 2.724": "pOH = −log(1.886 × 10<sup>−3</sup>) = 2.724",

    // Ka, Kb, pKa and pKb > worked example > p
    "pH = 11.28": "pH = 11.28",

    // Ka, Kb, pKa and pKb > widget > data-title attribute
    "Weak acid and weak base calculator": "弱酸・弱塩基の計算ツール",

    // Ka, Kb, pKa and pKb > widget > data-kicker attribute
    "Step by step": "ステップごとに見る",

    // Ka, Kb, pKa and pKb > widget > figcaption
    "Choose the calculation, the concentration and the p<i>K</i> value, then reveal the working one step at a time. The last step checks the approximation: the readout compares your answer with the exact value. You are not expected to calculate the exact value.": "計算の種類、濃度、p<i>K</i> の値を選び、途中の計算を 1 段階ずつ表示します。最後の段階では近似を確かめます。表示部には、あなたの答えと厳密な値が並べて示されます。厳密な値を自分で計算する必要はありません。",

    // Ka, Kb, pKa and pKb > try it > p
    "Calculate the pH of 0.0400 mol dm<sup>−3</sup> benzoic acid, <span class=\"chem\">C6H5COOH</span>. p<i>K</i><sub>a</sub> = 4.20. Give the pH to 2 decimal places.": "0.0400 mol dm<sup>−3</sup> の安息香酸 <span class=\"chem\">C6H5COOH</span> の pH を計算しなさい。p<i>K</i><sub>a</sub> = 4.20。pH は小数第 2 位まで答えなさい。",

    // Ka, Kb, pKa and pKb > try it > li
    "<i>K</i><sub>a</sub> = 10<sup>−4.20</sup>. Assume [H<sup>+</sup>] = [C<sub>6</sub>H<sub>5</sub>COO<sup>−</sup>] and [C<sub>6</sub>H<sub>5</sub>COOH] ≈ 0.0400.": "<i>K</i><sub>a</sub> = 10<sup>−4.20</sup>。[H<sup>+</sup>] = [C<sub>6</sub>H<sub>5</sub>COO<sup>−</sup>]、[C<sub>6</sub>H<sub>5</sub>COOH] ≈ 0.0400 と仮定します。",

    // Ka, Kb, pKa and pKb > try it > maths line
    "pH = −log(1.589 × 10<sup>−3</sup>) = <b>2.80</b>": "pH = −log(1.589 × 10<sup>−3</sup>) = <b>2.80</b>",

    // Ka, Kb, pKa and pKb > common mistake > p
    "Three slips cost most marks here. Using the initial concentration as [H<sup>+</sup>] (that treats the acid as strong). Forgetting to square [H<sup>+</sup>]. Using <i>K</i><sub>a</sub> where the question gives a base and <i>K</i><sub>b</sub>.": "ここでは、3 つのミスで点を失いやすくなります。初めの濃度をそのまま [H<sup>+</sup>] として使う（これは酸を強酸として扱うことになります）。[H<sup>+</sup>] を 2 乗し忘れる。問題が塩基と <i>K</i><sub>b</sub> を与えているのに <i>K</i><sub>a</sub> を使う。",

    // Ka, Kb, pKa and pKb > exam tip (shown in English + translation) > p
    "Weak-acid calculations usually earn one mark for [H<sup>+</sup>] (or [OH<sup>−</sup>]), one for the expression with values substituted, and one for the answer, with pH to 2 decimal places. If asked for an assumption, state it in words: “the ionization of the acid is negligible, so [HA]<sub>eqm</sub> ≈ [HA]<sub>initial</sub>”, or “[H<sup>+</sup>] = [A<sup>−</sup>]”.": "弱酸の計算では、ふつう、[H<sup>+</sup>]（または [OH<sup>−</sup>]）で 1 点、値を代入した式で 1 点、答えで 1 点が与えられ、pH は小数第 2 位まで求めます。仮定を問われたら、言葉で書きます。「酸の電離は無視できるほど小さいので、[HA]<sub>eqm</sub> ≈ [HA]<sub>initial</sub>」や「[H<sup>+</sup>] = [A<sup>−</sup>]」のようにします。",

    // Ka, Kb, pKa and pKb > not needed for IB > p
    "You do not need to solve the quadratic equation for an exact weak-acid pH. The approximation is expected. You also do not need <i>K</i><sub>a</sub> values for the second or third ionization of polyprotic acids.": "弱酸の pH の厳密な値を求めるために、2 次方程式を解く必要はありません。近似を使うことが期待されています。また、多価の酸の第 2 電離、第 3 電離の <i>K</i><sub>a</sub> の値も必要ありません。",

    // Ka, Kb, pKa and pKb > data-title attribute
    "Ka and weak acid pH: quick check": "Ka と弱酸の pH：確認クイズ",

    // Ka × Kb = Kw for a conjugate pair > data-toc attribute
    "Ka × Kb = Kw": "Ka × Kb = Kw",

    // Ka × Kb = Kw for a conjugate pair > h2
    "K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub> for a conjugate pair": "共役な対の K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub>",

    // Ka × Kb = Kw for a conjugate pair > p
    "Every weak acid HA has a conjugate base A<sup>−</sup>, and A<sup>−</sup> is itself a weak base. Its two equilibria are linked. Multiply their expressions and almost everything cancels:": "弱酸 HA には必ず共役塩基 A<sup>−</sup> があり、A<sup>−</sup> 自身も弱塩基です。この 2 つの平衡は結びついています。2 つの式をかけ合わせると、ほとんどが消えます。",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "of the acid in the pair": "対になっている酸の",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "of its conjugate base": "その共役塩基の",

    // Ka × Kb = Kw for a conjugate pair > equation > dt
    "K<sub>w</sub>": "K<sub>w</sub>",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "1.00 × 10<sup>−14</sup> at 298 K": "298 K で 1.00 × 10<sup>−14</sup>",

    // Ka × Kb = Kw for a conjugate pair > key idea > p
    "The stronger the acid, the weaker its conjugate base, and the other way round. Ethanoic acid (p<i>K</i><sub>a</sub> 4.76) has a conjugate base with p<i>K</i><sub>b</sub> = 9.24. Ammonia (p<i>K</i><sub>b</sub> 4.75) has a conjugate acid, NH<sub>4</sub><sup>+</sup>, with p<i>K</i><sub>a</sub> = 9.25.": "酸が強いほど共役塩基は弱く、その逆も成り立ちます。エタン酸（p<i>K</i><sub>a</sub> 4.76）の共役塩基の p<i>K</i><sub>b</sub> は 9.24 です。アンモニア（p<i>K</i><sub>b</sub> 4.75）の共役酸 NH<sub>4</sub><sup>+</sup> の p<i>K</i><sub>a</sub> は 9.25 です。",

    // Ka × Kb = Kw for a conjugate pair > p
    "This is why the conjugate base of a strong acid, such as Cl<sup>−</sup> or NO<sub>3</sub><sup>−</sup>, has no measurable basic strength in water. It also tells you that the anion of a weak acid, such as CH<sub>3</sub>COO<sup>−</sup>, is a weak base. The next section uses this.": "このため、Cl<sup>−</sup> や NO<sub>3</sub><sup>−</sup> のような強酸の共役塩基は、水中では塩基としての強さが測れません。また、CH<sub>3</sub>COO<sup>−</sup> のような弱酸の陰イオンは、弱塩基になることもわかります。次の節でこれを使います。",

    // Ka × Kb = Kw for a conjugate pair > try it > data-label attribute
    "Ka of CH3NH3+": "CH3NH3+ の Ka",

    // Ka × Kb = Kw for a conjugate pair > try it > p
    "Methylamine, <span class=\"chem\">CH3NH2</span>, has p<i>K</i><sub>b</sub> = 3.34. Calculate <i>K</i><sub>a</sub> of its conjugate acid, <span class=\"chem\">CH3NH3+</span>, at 298 K.": "メチルアミン <span class=\"chem\">CH3NH2</span> の p<i>K</i><sub>b</sub> は 3.34 です。298 K での共役酸 <span class=\"chem\">CH3NH3+</span> の <i>K</i><sub>a</sub> を計算しなさい。",

    // Ka × Kb = Kw for a conjugate pair > try it > li
    "Find p<i>K</i><sub>a</sub> first: p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.": "まず p<i>K</i><sub>a</sub> を求めます。p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00。",

    // Ka × Kb = Kw for a conjugate pair > try it > li
    "<i>K</i><sub>a</sub> = 10<sup>−10.66</sup>.": "<i>K</i><sub>a</sub> = 10<sup>−10.66</sup>.",

    // Ka × Kb = Kw for a conjugate pair > data-title attribute
    "Conjugate pairs: quick check": "共役な対：確認クイズ",

    // The pH of salt solutions > data-toc attribute
    "pH of salt solutions": "塩の水溶液の pH",

    // The pH of salt solutions > h2
    "The pH of salt solutions": "塩の水溶液の pH",

    // The pH of salt solutions > p
    "A salt is not always neutral. Dissolve sodium ethanoate and the pH is about 9. Dissolve ammonium chloride and it is about 5. The reason is that some ions react with water. This is called <dfn data-def=\"Reaction of an ion of a salt with water, producing H₃O⁺ or OH⁻ and changing the pH.\">salt hydrolysis</dfn>.": "塩はいつも中性とは限りません。エタン酸ナトリウムを溶かすと pH は約 9 に、塩化アンモニウムを溶かすと約 5 になります。一部のイオンが水と反応するからです。これを<dfn data-def=\"塩のイオンが水と反応して H₃O⁺ または OH⁻ を生じ、pH を変えること。\">塩の加水分解 <span class=\"en-term\">(salt hydrolysis)</span></dfn>といいます。",

    // The pH of salt solutions > data-def attribute
    "Reaction of an ion of a salt with water, producing H₃O⁺ or OH⁻ and changing the pH.": "塩のイオンが水と反応して H₃O⁺ または OH⁻ を生じ、pH を変えること。",

    // The pH of salt solutions > p
    "Look at each ion and ask which acid or base it came from:": "それぞれのイオンが、どの酸や塩基からできたかを考えます。",

    // The pH of salt solutions > li
    "The ion from a <strong>strong</strong> acid or base (Na<sup>+</sup>, K<sup>+</sup>, Cl<sup>−</sup>, NO<sub>3</sub><sup>−</sup>, SO<sub>4</sub><sup>2−</sup>) does not react with water. It has no effect on the pH.": "<strong>強</strong>酸や強塩基からできたイオン（Na<sup>+</sup>、K<sup>+</sup>、Cl<sup>−</sup>、NO<sub>3</sub><sup>−</sup>、SO<sub>4</sub><sup>2−</sup>）は水と反応しません。pH に影響しません。",

    // The pH of salt solutions > li
    "The anion of a <strong>weak acid</strong> is a weak base. It accepts a proton from water and makes OH<sup>−</sup>. The solution is basic.": "<strong>弱酸</strong>の陰イオンは弱塩基です。水からプロトンを受け取って OH<sup>−</sup> をつくるので、水溶液は塩基性になります。",

    // The pH of salt solutions > li
    "The cation of a <strong>weak base</strong> is a weak acid. It donates a proton to water and makes H<sub>3</sub>O<sup>+</sup>. The solution is acidic.": "<strong>弱塩基</strong>の陽イオンは弱酸です。水にプロトンを与えて H<sub>3</sub>O<sup>+</sup> をつくるので、水溶液は酸性になります。",

    // The pH of salt solutions > table > caption
    "Hydrolysis of the ions you need to know": "覚えておくイオンの加水分解",

    // The pH of salt solutions > table > th
    "Ion": "イオン",

    // The pH of salt solutions > table > th
    "Hydrolysis equation": "加水分解の反応式",

    // The pH of salt solutions > table > th
    "Effect": "影響",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">NH4+</span>": "<span class=\"chem\">NH4+</span>",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">NH4+(aq) + H2O(l) &lt;=&gt; NH3(aq) + H3O+(aq)</span>": "<span class=\"chem\">NH4+(aq) + H2O(l) &lt;=&gt; NH3(aq) + H3O+(aq)</span>",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">RCOO-</span>, e.g. <span class=\"chem\">CH3COO-</span>": "<span class=\"chem\">RCOO-</span>、例：<span class=\"chem\">CH3COO-</span>",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">CH3COO-(aq) + H2O(l) &lt;=&gt; CH3COOH(aq) + OH-(aq)</span>": "<span class=\"chem\">CH3COO-(aq) + H2O(l) &lt;=&gt; CH3COOH(aq) + OH-(aq)</span>",

    // The pH of salt solutions > table > td
    // The pH of salt solutions > figure label
    "basic": "塩基性",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">CO3^2-</span>": "<span class=\"chem\">CO3^2-</span>",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">CO3^2-(aq) + H2O(l) &lt;=&gt; HCO3-(aq) + OH-(aq)</span>": "<span class=\"chem\">CO3^2-(aq) + H2O(l) &lt;=&gt; HCO3-(aq) + OH-(aq)</span>",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">HCO3-</span>": "<span class=\"chem\">HCO3-</span>",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">HCO3-(aq) + H2O(l) &lt;=&gt; H2CO3(aq) + OH-(aq)</span>": "<span class=\"chem\">HCO3-(aq) + H2O(l) &lt;=&gt; H2CO3(aq) + OH-(aq)</span>",

    // The pH of salt solutions > table > td
    "weakly basic": "弱い塩基性",

    // The pH of salt solutions > p
    "Hydrogencarbonate is amphiprotic: it could also lose a proton. In water it acts more strongly as a base than as an acid, so sodium hydrogencarbonate solution is weakly basic (pH about 8).": "炭酸水素イオンは両性で、プロトンを放出することもできます。水中では、酸としてよりも塩基としてのはたらきが強いので、炭酸水素ナトリウム水溶液は弱い塩基性（pH 約 8）です。",

    // The pH of salt solutions > aria-label attribute
    "A two by two grid for the pH of a salt solution. Rows: the acid the salt came from is strong or weak. Columns: the base it came from is strong or weak. Strong acid with strong base, such as NaCl: neutral. Weak acid with strong base, such as CH3COONa: basic, because the anion takes H plus from water and makes OH minus. Strong acid with weak base, such as NH4Cl: acidic, because the cation gives H plus to water. Weak acid with weak base, such as ammonium ethanoate: depends on comparing Ka of the cation with Kb of the anion.": "塩の水溶液の pH を示す 2 × 2 の表です。行は、塩のもとになった酸が強いか弱いか。列は、もとになった塩基が強いか弱いかです。強酸と強塩基の塩（NaCl など）は中性。弱酸と強塩基の塩（CH3COONa など）は、陰イオンが水から H プラスを受け取って OH マイナスをつくるので塩基性。強酸と弱塩基の塩（NH4Cl など）は、陽イオンが水に H プラスを与えるので酸性。弱酸と弱塩基の塩（エタン酸アンモニウムなど）は、陽イオンの Ka と陰イオンの Kb をくらべて決まります。",

    // The pH of salt solutions > figure label
    "base is strong": "塩基が強い",

    // The pH of salt solutions > figure label
    "base is weak": "塩基が弱い",

    // The pH of salt solutions > figure label
    "acid is strong": "酸が強い",

    // The pH of salt solutions > figure label
    "acid is weak": "酸が弱い",

    // The pH of salt solutions > figure label
    "(HCl, HNO₃)": "(HCl, HNO₃)",

    // The pH of salt solutions > figure label
    "(CH₃COOH)": "(CH₃COOH)",

    // The pH of salt solutions > figure label
    "neutral": "中性",

    // The pH of salt solutions > figure label
    "no ion reacts": "反応なし",

    // The pH of salt solutions > figure label
    "NH₄⁺ gives H⁺": "H⁺ を出す",

    // The pH of salt solutions > figure label
    "CH₃COO⁻ takes H⁺": "H⁺ を受ける",

    // The pH of salt solutions > figure label
    "compare": "くらべる",

    // The pH of salt solutions > figure label
    "Ka of cation": "陽イオンの Ka",

    // The pH of salt solutions > figure label
    "vs Kb of anion": "対 陰イオンの Kb",

    // The pH of salt solutions > figcaption
    "The pH of a salt solution depends on which acid and which base the salt came from. Read the row and the column.": "塩の水溶液の pH は、その塩がどの酸とどの塩基からできたかで決まります。行と列を読みましょう。",

    // The pH of salt solutions > key idea > p
    "Strong acid + strong base salt: neutral (NaCl). Weak acid + strong base salt: basic (CH<sub>3</sub>COONa, Na<sub>2</sub>CO<sub>3</sub>). Strong acid + weak base salt: acidic (NH<sub>4</sub>Cl). Weak acid + weak base salt: compare <i>K</i><sub>a</sub> of the cation with <i>K</i><sub>b</sub> of the anion (ammonium ethanoate is close to neutral, because 9.25 and 9.24 are almost equal).": "強酸と強塩基の塩：中性（NaCl）。弱酸と強塩基の塩：塩基性（CH<sub>3</sub>COONa、Na<sub>2</sub>CO<sub>3</sub>）。強酸と弱塩基の塩：酸性（NH<sub>4</sub>Cl）。弱酸と弱塩基の塩：陽イオンの <i>K</i><sub>a</sub> と陰イオンの <i>K</i><sub>b</sub> をくらべる（エタン酸アンモニウムは、9.25 と 9.24 がほとんど等しいので、ほぼ中性）。",

    // The pH of salt solutions > common mistake > p
    "Two common slips: leaving water out of the hydrolysis equation, and writing H<sup>+</sup> as a product for a carbonate or ethanoate. A basic ion takes a proton <em>from</em> water, so the product is OH<sup>−</sup>.": "よくあるミスが 2 つあります。加水分解の反応式で水を書き忘れること、そして、炭酸イオンやエタン酸イオンの反応で生成物に H<sup>+</sup> を書くことです。塩基性のイオンは水<em>から</em>プロトンを受け取るので、生成物は OH<sup>−</sup> です。",

    // The pH of salt solutions > p
    "You can also put a number on the pH of a salt solution. It is the weak acid or weak base method again, with <i>K</i> from <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>. This is useful because it is the pH at the equivalence point of a titration.": "塩の水溶液の pH も数値で求められます。弱酸・弱塩基の方法をもう一度使います。<i>K</i> は <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> から求めます。これは滴定の当量点の pH にあたるので、役に立ちます。",

    // The pH of salt solutions > worked example > data-kicker attribute
    "Worked example 5": "例題 5",

    // The pH of salt solutions > worked example > h3
    "pH of a salt of a weak acid": "弱酸の塩の pH",

    // The pH of salt solutions > worked example > p
    "Calculate the pH of 0.100 mol dm<sup>−3</sup> sodium ethanoate at 298 K. p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76.": "298 K で、0.100 mol dm<sup>−3</sup> のエタン酸ナトリウム水溶液の pH を計算しなさい。p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76。",

    // The pH of salt solutions > worked example > data-title attribute
    "Identify the active ion": "はたらくイオンを見つける",

    // The pH of salt solutions > worked example > p
    "Na<sup>+</sup> does nothing. CH<sub>3</sub>COO<sup>−</sup> is a weak base.": "Na<sup>+</sup> は何もしません。CH<sub>3</sub>COO<sup>−</sup> は弱塩基です。",

    // The pH of salt solutions > worked example > data-title attribute
    "Find Kb of the ion": "イオンの Kb を求める",

    // The pH of salt solutions > worked example > p
    "p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for the conjugate pair.": "共役な対では p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 です。",

    // The pH of salt solutions > worked example > maths line
    "p<i>K</i><sub>b</sub> = 14.00 − 4.76 = 9.24, so <i>K</i><sub>b</sub> = 5.754 × 10<sup>−10</sup>": "p<i>K</i><sub>b</sub> = 14.00 − 4.76 = 9.24 なので、<i>K</i><sub>b</sub> = 5.754 × 10<sup>−10</sup>",

    // The pH of salt solutions > worked example > p
    "Same approximations as for any weak base.": "ほかの弱塩基と同じ近似を使います。",

    // The pH of salt solutions > worked example > p
    "pH + pOH = 14.00.": "pH + pOH = 14.00。",

    // The pH of salt solutions > worked example > maths line
    "pOH = 5.12, so pH = 14.00 − 5.12 = <b>8.88</b>": "pOH = 5.12 なので、pH = 14.00 − 5.12 = <b>8.88</b>",

    // The pH of salt solutions > worked example > p
    "pH = 8.88: basic, as predicted.": "pH = 8.88：予測どおり塩基性です。",

    // The pH of salt solutions > try it > p
    "Calculate the pH of 0.0500 mol dm<sup>−3</sup> sodium methanoate, <span class=\"chem\">HCOONa</span>, at 298 K. p<i>K</i><sub>a</sub>(<span class=\"chem\">HCOOH</span>) = 3.75.": "298 K で、0.0500 mol dm<sup>−3</sup> のメタン酸ナトリウム <span class=\"chem\">HCOONa</span> 水溶液の pH を計算しなさい。p<i>K</i><sub>a</sub>(<span class=\"chem\">HCOOH</span>) = 3.75。",

    // The pH of salt solutions > try it > li
    "HCOO<sup>−</sup> is a weak base. Its p<i>K</i><sub>b</sub> is 14.00 − 3.75.": "HCOO<sup>−</sup> は弱塩基です。その p<i>K</i><sub>b</sub> は 14.00 − 3.75 です。",

    // The pH of salt solutions > try it > li
    "[OH<sup>−</sup>] = √(10<sup>−10.25</sup> × 0.0500). Then pOH, then pH.": "[OH<sup>−</sup>] = √(10<sup>−10.25</sup> × 0.0500)。次に pOH、そして pH を求めます。",

    // The pH of salt solutions > try it > maths line
    "pOH = 5.78, pH = <b>8.22</b>": "pOH = 5.78、pH = <b>8.22</b>",

    // The pH of salt solutions > not needed for IB > p
    "The acidity of hydrated metal ions, such as [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> or Al<sup>3+</sup>(aq), is not required. Only the ions in the table above are expected.": "[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> や Al<sup>3+</sup>(aq) のような水和した金属イオンの酸性は、出題範囲ではありません。上の表にあるイオンだけが出題されます。",

    // The pH of salt solutions > data-title attribute
    "Salt solutions: quick check": "塩の水溶液：確認クイズ",

    // pH curves for all four combinations > data-toc attribute
    "pH curves": "pH 曲線",

    // pH curves for all four combinations > h2
    "pH curves for all four combinations": "4 通りの組み合わせの pH 曲線",

    // pH curves for all four combinations > p
    "At SL you met one pH curve: a strong acid with a strong base. Now the acid, the base or both can be weak. Each combination gives a curve with its own shape, and you should be able to tell them apart at a glance.": "SL では、強酸と強塩基の pH 曲線を 1 つ学びました。ここでは、酸、塩基、またはその両方が弱い場合も扱います。組み合わせごとに曲線の形が違うので、ひと目で見分けられるようにしましょう。",

    // pH curves for all four combinations > h3
    "Five features to read from any curve": "どの曲線からも読み取る 5 つの特徴",

    // pH curves for all four combinations > li
    "<strong>Initial pH.</strong> About 1 for 0.1 mol dm<sup>−3</sup> strong acid, about 3 for a weak acid; about 13 for a strong base, about 11 for a weak base.": "<strong>初めの pH。</strong>0.1 mol dm<sup>−3</sup> の強酸では約 1、弱酸では約 3。強塩基では約 13、弱塩基では約 11。",

    // pH curves for all four combinations > li
    "<strong>Equivalence point.</strong> The middle of the steep section. Its volume follows from the stoichiometry. Its pH is the pH of the salt solution: 7 for strong + strong, above 7 if the acid is weak, below 7 if the base is weak.": "<strong>当量点。</strong>急に変化する部分の中央です。体積は化学量論から決まります。pH は、できた塩の水溶液の pH です。強酸 + 強塩基では 7、酸が弱ければ 7 より大きく、塩基が弱ければ 7 より小さくなります。",

    // pH curves for all four combinations > li
    "<strong>Steep section.</strong> Long for strong + strong, shorter if one partner is weak, and missing for weak + weak.": "<strong>pH が急に変化する部分。</strong>強 + 強では長く、一方が弱いと短くなり、弱 + 弱ではなくなります。",

    // pH curves for all four combinations > li
    "<strong>Buffer region.</strong> When a weak acid is in the flask, the early part of the curve is almost flat. Both HA and A<sup>−</sup> are present, so the mixture is a buffer.": "<strong>緩衝領域。</strong>フラスコに弱酸が入っているとき、曲線の初めのほうはほぼ平らです。HA と A<sup>−</sup> の両方があるので、混合溶液は緩衝液になっています。",

    // pH curves for all four combinations > li
    "<strong>Half-equivalence point.</strong> Halfway to equivalence, half of the weak acid has become A<sup>−</sup>. So [HA] = [A<sup>−</sup>], and the <i>K</i><sub>a</sub> expression gives <span class=\"mono\"><i>K</i><sub>a</sub> = [H<sup>+</sup>]</span>, that is <strong>pH = p<i>K</i><sub>a</sub></strong>. For a weak base in the flask, <strong>pOH = p<i>K</i><sub>b</sub></strong> at half-equivalence.": "<strong>半当量点。</strong>当量点までの半分のところでは、弱酸の半分が A<sup>−</sup> になっています。したがって [HA] = [A<sup>−</sup>] で、<i>K</i><sub>a</sub> の式から <span class=\"mono\"><i>K</i><sub>a</sub> = [H<sup>+</sup>]</span>、つまり <strong>pH = p<i>K</i><sub>a</sub></strong> となります。フラスコに弱塩基が入っているときは、半当量点で <strong>pOH = p<i>K</i><sub>b</sub></strong> になります。",

    // pH curves for all four combinations > widget > data-title attribute
    "pH curve explorer": "pH 曲線エクスプローラー",

    // pH curves for all four combinations > widget > figcaption
    "25.0 cm<sup>3</sup> is in the flask. Choose the combination, which solution is in the burette, the concentrations and the p<i>K</i> values. The curve is calculated exactly. The shaded band is the buffer region. Pick an indicator to see where its colour changes, which is used in the indicator sections below.": "フラスコには 25.0 cm<sup>3</sup> が入っています。組み合わせ、ビュレットに入れる溶液、濃度、p<i>K</i> の値を選びましょう。曲線は厳密に計算されます。色のついた帯は緩衝領域です。指示薬を選ぶと、色が変わる範囲が表示されます。これは、後の指示薬の節で使います。",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a strong acid with a strong base. It starts at pH 1.00, rises slowly, rises steeply through the equivalence point at 25 cubic centimetres and pH 7.00, then levels off near pH 12.5.": "強酸を強塩基で滴定した曲線です。pH 1.00 から始まり、ゆっくり上がり、25 cm³、pH 7.00 の当量点で急に上がり、pH 12.5 付近で落ち着きます。",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "strong acid + strong base": "強酸 + 強塩基",

    // pH curves for all four combinations > figure label
    "volume of base added / cm³": "加えた塩基の体積 / cm³",

    // pH curves for all four combinations > figure label
    "start 1.0": "開始 1.0",

    // pH curves for all four combinations > figure label
    "equivalence 7.0": "当量点 7.0",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a weak acid with a strong base. It starts near pH 2.9, has a buffer region before equivalence where pH equals pKa, 4.76, at half equivalence, and equivalence is at 25 cubic centimetres and pH 8.73, above 7.": "弱酸を強塩基で滴定した曲線です。pH 2.9 付近から始まり、当量点の前に緩衝領域があります。半当量点では pH が pKa の 4.76 に等しくなります。当量点は 25 cm³、pH 8.73 で、7 より大きくなります。",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "weak acid + strong base": "弱酸 + 強塩基",

    // pH curves for all four combinations > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "buffer region": "緩衝領域",

    // pH curves for all four combinations > figure label
    "start 2.9": "開始 2.9",

    // pH curves for all four combinations > figure label
    "pH = pKa = 4.76": "pH = pKa = 4.76",

    // pH curves for all four combinations > figure label
    "equivalence 8.7": "当量点 8.7",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a strong acid with a weak base. It starts at pH 1.00, equivalence is at 25 cubic centimetres and pH 5.28, below 7, and after equivalence there is a buffer region of excess weak base and its conjugate acid.": "強酸を弱塩基で滴定した曲線です。pH 1.00 から始まり、当量点は 25 cm³、pH 5.28 で 7 より小さくなります。当量点のあとには、過剰な弱塩基とその共役酸による緩衝領域があります。",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "strong acid + weak base": "強酸 + 弱塩基",

    // pH curves for all four combinations > figure label
    "equivalence 5.3": "当量点 5.3",

    // pH curves for all four combinations > figure label
    "pH = pKa of NH₄⁺, 9.25": "pH = NH₄⁺ の pKa、9.25",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a weak acid with a weak base. It starts near pH 2.9 and rises gradually with no steep section; the pH at the equivalence point is about 7.": "弱酸を弱塩基で滴定した曲線です。pH 2.9 付近から始まり、急な変化の部分がなく、なだらかに上がります。当量点の pH は約 7 です。",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "weak acid + weak base": "弱酸 + 弱塩基",

    // pH curves for all four combinations > figure label
    "equivalence about 7": "当量点 約 7",

    // pH curves for all four combinations > figcaption
    "The four curves, drawn for 0.100 mol dm<sup>−3</sup> solutions with the base added to 25.0 cm<sup>3</sup> of acid. Filled points are landmarks you can read; the shaded band is a buffer region. Calculated exactly, with p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76 and p<i>K</i><sub>b</sub>(NH<sub>3</sub>) = 4.75.": "0.100 mol dm<sup>−3</sup> の溶液で、25.0 cm<sup>3</sup> の酸に塩基を加えたときの 4 つの曲線です。点は読み取れる特徴点で、色のついた帯は緩衝領域です。p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76、p<i>K</i><sub>b</sub>(NH<sub>3</sub>) = 4.75 として厳密に計算しています。",

    // pH curves for all four combinations > table > caption
    "The four curves, for 0.100 mol dm<sup>−3</sup> solutions with base added to 25.0 cm<sup>3</sup> of acid": "0.100 mol dm<sup>−3</sup> の溶液で、25.0 cm<sup>3</sup> の酸に塩基を加えたときの 4 つの曲線",

    // pH curves for all four combinations > table > th
    "Acid + base": "酸 + 塩基",

    // pH curves for all four combinations > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Initial pH": "初めの pH",

    // pH curves for all four combinations > table > th
    "pH at equivalence": "当量点での pH",

    // pH curves for all four combinations > table > th
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Steep section": "急に変化する部分",

    // pH curves for all four combinations > table > th
    "Buffer region": "緩衝領域",

    // pH curves for all four combinations > table > th
    "strong + strong (HCl + NaOH)": "強 + 強（HCl + NaOH）",

    // pH curves for all four combinations > table > td
    "long, about pH 3 to 11": "長い、pH 約 3〜11",

    // pH curves for all four combinations > table > td
    // Choosing an indicator > table > td
    // widget string (assets/js/widgets-r3-1h.js)
    "none": "なし",

    // pH curves for all four combinations > table > th
    "weak + strong (CH<sub>3</sub>COOH + NaOH)": "弱 + 強（CH<sub>3</sub>COOH + NaOH）",

    // pH curves for all four combinations > table > td
    "about pH 7 to 11": "pH 約 7〜11",

    // pH curves for all four combinations > table > td
    "before equivalence; pH = p<i>K</i><sub>a</sub> = 4.76 at 12.5 cm<sup>3</sup>": "当量点の前。12.5 cm<sup>3</sup> で pH = p<i>K</i><sub>a</sub> = 4.76",

    // pH curves for all four combinations > table > th
    "strong + weak (HCl + NH<sub>3</sub>)": "強 + 弱（HCl + NH<sub>3</sub>）",

    // pH curves for all four combinations > table > td
    "about pH 3 to 7": "pH 約 3〜7",

    // pH curves for all four combinations > table > td
    "after equivalence (excess NH<sub>3</sub> with NH<sub>4</sub><sup>+</sup>)": "当量点のあと（過剰な NH<sub>3</sub> と NH<sub>4</sub><sup>+</sup>）",

    // pH curves for all four combinations > table > th
    "weak + weak (CH<sub>3</sub>COOH + NH<sub>3</sub>)": "弱 + 弱（CH<sub>3</sub>COOH + NH<sub>3</sub>）",

    // pH curves for all four combinations > table > td
    "about 7": "約 7",

    // pH curves for all four combinations > table > td
    "no sharp jump": "急な変化なし",

    // pH curves for all four combinations > table > td
    "before and after equivalence": "当量点の前と後",

    // pH curves for all four combinations > common mistake > p
    "Wrong idea: “p<i>K</i><sub>a</sub> is the pH at the equivalence point.” It is the pH at the <em>half</em>-equivalence point. At equivalence there is no HA left, only A<sup>−</sup>.": "間違った考え：「p<i>K</i><sub>a</sub> は当量点の pH である。」これは<em>半</em>当量点の pH です。当量点では HA は残っておらず、A<sup>−</sup> だけがあります。",

    // pH curves for all four combinations > worked example > data-kicker attribute
    "Worked example 6": "例題 6",

    // pH curves for all four combinations > worked example > h3
    "K<sub>a</sub> from a pH curve": "pH 曲線からの K<sub>a</sub>",

    // pH curves for all four combinations > worked example > p
    "A pH curve for 20.0 cm<sup>3</sup> of a weak acid titrated with sodium hydroxide shows the equivalence point at 18.0 cm<sup>3</sup>. At 9.0 cm<sup>3</sup> the pH is 3.90. Determine <i>K</i><sub>a</sub>.": "20.0 cm<sup>3</sup> の弱酸を水酸化ナトリウム水溶液で滴定した pH 曲線で、当量点は 18.0 cm<sup>3</sup> でした。9.0 cm<sup>3</sup> のときの pH は 3.90 です。<i>K</i><sub>a</sub> を求めなさい。",

    // pH curves for all four combinations > worked example > data-title attribute
    "Spot the half-equivalence point": "半当量点を見つける",

    // pH curves for all four combinations > worked example > p
    "9.0 cm<sup>3</sup> is half of 18.0 cm<sup>3</sup>, so half of the acid has been neutralized.": "9.0 cm<sup>3</sup> は 18.0 cm<sup>3</sup> の半分なので、酸の半分が中和されています。",

    // pH curves for all four combinations > worked example > maths line
    "[HA] = [A<sup>−</sup>], so p<i>K</i><sub>a</sub> = pH = 3.90": "[HA] = [A<sup>−</sup>] なので、p<i>K</i><sub>a</sub> = pH = 3.90",

    // pH curves for all four combinations > worked example > data-title attribute
    "Convert to Ka": "Ka に変換する",

    // pH curves for all four combinations > worked example > p
    "The question asks for <i>K</i><sub>a</sub>, not p<i>K</i><sub>a</sub>.": "問われているのは p<i>K</i><sub>a</sub> ではなく <i>K</i><sub>a</sub> です。",

    // pH curves for all four combinations > worked example > p
    "<i>K</i><sub>a</sub> = 1.26 × 10<sup>−4</sup> (p<i>K</i><sub>a</sub> 3.90). The volume of acid and the concentrations are not needed.": "<i>K</i><sub>a</sub> = 1.26 × 10<sup>−4</sup>（p<i>K</i><sub>a</sub> 3.90）。酸の体積と濃度は必要ありません。",

    // pH curves for all four combinations > try it > data-label attribute
    "pKb": "pKb",

    // pH curves for all four combinations > try it > p
    "A weak base B is titrated with hydrochloric acid. Halfway to the equivalence point the pH is 9.40. What is p<i>K</i><sub>b</sub> of B?": "弱塩基 B を塩酸で滴定します。当量点までの半分のところで pH は 9.40 です。B の p<i>K</i><sub>b</sub> はいくつですか。",

    // pH curves for all four combinations > try it > li
    "At half-equivalence, [B] = [BH<sup>+</sup>], so pOH = p<i>K</i><sub>b</sub>.": "半当量点では [B] = [BH<sup>+</sup>] なので、pOH = p<i>K</i><sub>b</sub> です。",

    // pH curves for all four combinations > try it > li
    "Convert the pH to pOH first.": "まず pH を pOH に変換します。",

    // pH curves for all four combinations > try it > maths line
    "pOH = 14.00 − 9.40 = 4.60 = p<i>K</i><sub>b</sub>": "pOH = 14.00 − 9.40 = 4.60 = p<i>K</i><sub>b</sub>",

    // pH curves for all four combinations > try it > p
    "p<i>K</i><sub>b</sub> = <b>4.60</b>. Equivalently, p<i>K</i><sub>a</sub> of BH<sup>+</sup> is 9.40.": "p<i>K</i><sub>b</sub> = <b>4.60</b>。同じことですが、BH<sup>+</sup> の p<i>K</i><sub>a</sub> は 9.40 です。",

    // pH curves for all four combinations > exam tip (shown in English + translation) > p
    "When you sketch a curve, label the axes (pH; volume of titrant / cm<sup>3</sup>), mark the initial pH, the equivalence volume and its pH, and draw the steep section vertically at that volume. For a weak acid, mark the half-equivalence volume and write “pH = p<i>K</i><sub>a</sub>”.": "曲線を描くときは、軸にラベルを付け（pH、滴下する溶液の体積 / cm<sup>3</sup>）、初めの pH、当量点の体積とその pH を示し、その体積で pH が急に変わる部分を垂直に描きます。弱酸では、半当量点の体積を示し、「pH = p<i>K</i><sub>a</sub>」と書きます。",

    // pH curves for all four combinations > not needed for IB > p
    "Only monoprotic acids and bases are assessed. You do not need pH curves with two equivalence points (for example H<sub>3</sub>PO<sub>4</sub> or Na<sub>2</sub>CO<sub>3</sub> titrated to two end points). For weak + weak you only interpret the general shape. No calculation is expected.": "評価されるのは 1 価の酸と塩基だけです。当量点が 2 つある pH 曲線（たとえば H<sub>3</sub>PO<sub>4</sub> や Na<sub>2</sub>CO<sub>3</sub> を 2 つの終点まで滴定したもの）は必要ありません。弱 + 弱では、おおまかな形を読み取るだけでよく、計算は求められません。",

    // pH curves for all four combinations > data-title attribute
    "pH curves: quick check": "pH 曲線：確認クイズ",

    // How indicators work > data-toc attribute
    "Indicators": "指示薬",

    // How indicators work > h2
    "How indicators work": "指示薬のしくみ",

    // How indicators work > p
    "An <dfn data-def=\"A weak acid (HIn) whose un-ionized form and conjugate base (In⁻) have different colours.\">acid–base indicator</dfn> is a weak acid, HIn. The acid form HIn and its conjugate base In<sup>−</sup> have different colours. Only a few drops are used, so the indicator does not change the pH of the solution. The solution changes the indicator.": "<dfn data-def=\"弱酸（HIn）で、電離していない形と共役塩基（In⁻）の色が異なるもの。\">酸塩基指示薬 <span class=\"en-term\">(acid–base indicator)</span></dfn>は弱酸 HIn です。酸の形 HIn と、その共役塩基 In<sup>−</sup> は色が違います。使うのは数滴だけなので、指示薬は溶液の pH を変えません。溶液のほうが指示薬を変えます。",

    // How indicators work > data-def attribute
    "A weak acid (HIn) whose un-ionized form and conjugate base (In⁻) have different colours.": "弱酸（HIn）で、電離していない形と共役塩基（In⁻）の色が異なるもの。",

    // How indicators work > p
    "<span class=\"chem\">HIn(aq) &lt;=&gt; H+(aq) + In-(aq)</span>": "<span class=\"chem\">HIn(aq) &lt;=&gt; H+(aq) + In-(aq)</span>",

    // How indicators work > p
    "Apply Le Chatelier’s principle from Reactivity 2.3:": "Reactivity 2.3 で学んだル・シャトリエの原理を当てはめます。",

    // How indicators work > li
    "In acid, [H<sup>+</sup>] is high. The equilibrium lies to the left, and you see the colour of HIn.": "酸性では [H<sup>+</sup>] が高く、平衡は左に偏り、HIn の色が見えます。",

    // How indicators work > li
    "In alkali, OH<sup>−</sup> removes H<sup>+</sup>. The equilibrium shifts to the right, and you see the colour of In<sup>−</sup>.": "アルカリ性では、OH<sup>−</sup> が H<sup>+</sup> を取り除きます。平衡は右に移動し、In<sup>−</sup> の色が見えます。",

    // How indicators work > p
    "Rearranging <i>K</i><sub>a</sub> for the indicator shows exactly where the change happens:": "指示薬の <i>K</i><sub>a</sub> の式を変形すると、色が変わる位置が正確にわかります。",

    // How indicators work > p
    "When pH = p<i>K</i><sub>a</sub>, [H<sup>+</sup>] = <i>K</i><sub>a</sub>, so the two forms are equal and you see a mixed colour. This is the <dfn data-def=\"The point in a titration at which the indicator changes colour. Its pH is about the pKa of the indicator.\">end point</dfn> of the indicator. The eye sees one pure colour only when one form is about ten times the other. So the visible colour change happens over roughly p<i>K</i><sub>a</sub> ± 1.": "pH = p<i>K</i><sub>a</sub> のとき、[H<sup>+</sup>] = <i>K</i><sub>a</sub> なので、2 つの形は等量になり、混ざった色に見えます。これが指示薬の<dfn data-def=\"滴定で指示薬の色が変わる点。その pH は指示薬の pKa にほぼ等しい。\">終点 <span class=\"en-term\">(end point)</span></dfn>です。目が 1 つの純粋な色として見分けられるのは、一方の形がもう一方の約 10 倍あるときだけです。そのため、色の変化が見えるのは、おおよそ p<i>K</i><sub>a</sub> ± 1 の範囲です。",

    // How indicators work > data-def attribute
    "The point in a titration at which the indicator changes colour. Its pH is about the pKa of the indicator.": "滴定で指示薬の色が変わる点。その pH は指示薬の pKa にほぼ等しい。",

    // How indicators work > key idea > p
    "The pH at the end point of an indicator is approximately equal to its p<i>K</i><sub>a</sub>.": "指示薬の終点の pH は、その p<i>K</i><sub>a</sub> にほぼ等しくなります。",

    // How indicators work > aria-label attribute
    "Two curves against pH for a weak acid with pKa 4.76. The fraction present as HA falls from nearly 1 at low pH to nearly 0 at high pH. The fraction present as A minus rises the other way. They cross at pH equal to pKa, where each is one half. Within one pH unit either side of the pKa both forms are present in useful amounts: this is the buffer region of a titration, and the colour-change zone of an indicator.": "pKa 4.76 の弱酸について、pH に対する 2 本の曲線を示した図です。HA として存在する割合は、低 pH ではほぼ 1 で、高 pH ではほぼ 0 まで下がります。A マイナスとして存在する割合は、その逆に上がります。2 本は pH が pKa に等しいところで交わり、どちらも 2 分の 1 です。pKa の前後 1 pH 単位以内では、どちらの形も十分な量あります。これが滴定の緩衝領域であり、指示薬の変色域です。",

    // How indicators work > figure label
    "pKa ± 1": "pKa ± 1",

    // How indicators work > figure label
    "at pH = pKa": "pH = pKa",

    // How indicators work > figure label
    "fraction of the acid": "酸の割合",

    // How indicators work > figcaption
    "The fraction of a weak acid present as HA and as A<sup>−</sup>, against pH. Where both forms are present in useful amounts (p<i>K</i><sub>a</sub> ± 1), a buffer works and an indicator shows a mixed colour.": "弱酸が HA として存在する割合と A<sup>−</sup> として存在する割合を、pH に対して示した図です。どちらの形も十分な量ある範囲（p<i>K</i><sub>a</sub> ± 1）では、緩衝液がはたらき、指示薬は混ざった色を示します。",

    // How indicators work > widget > data-title attribute
    "Inside an indicator": "指示薬の中で起こること",

    // How indicators work > widget > figcaption
    "Move the pH and watch the ratio of the two forms. Each unit of pH changes the ratio ten times. The colours of each form are given as words in the labels and readout.": "pH を動かして、2 つの形の比を見てみましょう。pH が 1 変わるごとに、比は 10 倍変わります。それぞれの形の色は、ラベルと表示部に言葉で示されます。",

    // How indicators work > table > caption
    "Common indicators": "おもな指示薬",

    // How indicators work > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Indicator": "指示薬",

    // How indicators work > table > th
    "p<i>K</i><sub>a</sub>": "p<i>K</i><sub>a</sub>",

    // How indicators work > table > th
    "pH range": "pH の範囲",

    // How indicators work > table > th
    "Colour in acid → in alkali": "酸性での色 → アルカリ性での色",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "methyl orange": "メチルオレンジ",

    // How indicators work > table > td
    "red → yellow": "赤 → 黄",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "bromophenol blue": "ブロモフェノールブルー",

    // How indicators work > table > td
    "yellow → blue": "黄 → 青",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "methyl red": "メチルレッド",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "bromothymol blue": "ブロモチモールブルー",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "phenol red": "フェノールレッド",

    // How indicators work > table > td
    "yellow → red": "黄 → 赤",

    // How indicators work > table > th
    // Choosing an indicator > table > td
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "phenolphthalein": "フェノールフタレイン",

    // How indicators work > table > td
    "colourless → pink": "無色 → 赤色（ピンク）",

    // How indicators work > data booklet note > p
    "The data booklet has a table of indicators with p<i>K</i><sub>a</sub>, pH range and colours. Use the booklet in the exam; you do not need to learn the values. The values in the table above are the long-standing ones from earlier IB booklets. We could not check them against the current booklet, so use the numbers printed in your own copy if they differ.": "データブックレットには、p<i>K</i><sub>a</sub>、pH の範囲、色を載せた指示薬の表があります。試験ではブックレットを使うので、値を覚える必要はありません。上の表の値は、以前の IB のブックレットで長く使われてきたものです。現在のブックレットと照合できていないので、手元のブックレットの数値が違っていたら、そちらを使ってください。",

    // How indicators work > data-title attribute
    "Indicators: quick check": "指示薬：確認クイズ",

    // Choosing an indicator > data-toc attribute
    // Choosing an indicator > h2
    "Choosing an indicator": "指示薬の選び方",

    // Choosing an indicator > p
    "Two points in a titration have similar names but different meanings. The <dfn data-def=\"The point at which stoichiometrically equivalent amounts of acid and base have reacted.\">equivalence point</dfn> is where the amounts of acid and base match the equation. The end point is where the indicator changes colour. A good indicator makes the two happen at the same volume.": "滴定には、名前は似ていても意味の違う 2 つの点があります。<dfn data-def=\"化学量論的に等しい物質量の酸と塩基が反応した点。\">当量点 <span class=\"en-term\">(equivalence point)</span></dfn>は、酸と塩基の物質量が反応式の比に合う点です。終点は、指示薬の色が変わる点です。よい指示薬は、この 2 つを同じ体積で起こします。",

    // Choosing an indicator > data-def attribute
    "The point at which stoichiometrically equivalent amounts of acid and base have reacted.": "化学量論的に等しい物質量の酸と塩基が反応した点。",

    // Choosing an indicator > p
    "That works when the indicator’s pH range lies within the steep section of the pH curve. In the steep section one drop of titrant changes the pH by several units, so the whole colour change happens in that one drop.": "これがうまくいくのは、指示薬の pH の範囲が pH 曲線の急に変化する部分に入っているときです。急に変化する部分では、滴下液 1 滴で pH が何単位も変わるので、色の変化がすべてその 1 滴の中で起こります。",

    // Choosing an indicator > table > caption
    "Suitable indicators": "適した指示薬",

    // Choosing an indicator > table > th
    "Titration": "滴定",

    // Choosing an indicator > table > th
    "Suitable": "適している",

    // Choosing an indicator > table > th
    "Unsuitable": "適していない",

    // Choosing an indicator > table > td
    "about pH 3–11": "pH 約 3〜11",

    // Choosing an indicator > table > td
    "almost any: methyl orange, bromothymol blue, phenolphthalein": "ほとんどどれでも：メチルオレンジ、ブロモチモールブルー、フェノールフタレイン",

    // Choosing an indicator > table > td
    "about pH 7–11": "pH 約 7〜11",

    // Choosing an indicator > table > td
    "methyl orange, methyl red: they change in the buffer region": "メチルオレンジ、メチルレッド：緩衝領域で色が変わる",

    // Choosing an indicator > table > td
    "about pH 3–7": "pH 約 3〜7",

    // Choosing an indicator > table > td
    "methyl orange, methyl red": "メチルオレンジ、メチルレッド",

    // Choosing an indicator > table > td
    "phenolphthalein: it changes in the buffer region": "フェノールフタレイン：緩衝領域で色が変わる",

    // Choosing an indicator > table > td
    "no indicator gives a sharp end point": "はっきりした終点を示す指示薬はない",

    // Choosing an indicator > table > td
    "all; use a pH meter instead": "すべて。かわりに pH メーターを使う",

    // Choosing an indicator > aria-label attribute
    "An indicator range ladder on a pH axis from 0 to 14. Bars show the colour-change range of six indicators: methyl orange 3.1 to 4.4, bromophenol blue 3.0 to 4.6, methyl red 4.4 to 6.2, bromothymol blue 6.0 to 7.6, phenol red 6.8 to 8.4 and phenolphthalein 8.3 to 10.0. Below, shaded bands show the steep section of each titration curve: strong acid with strong base about pH 3 to 11, weak acid with strong base about pH 7 to 11, strong acid with weak base about pH 3 to 7. Weak acid with weak base has no steep section. A diamond marks the equivalence point pH: 7.0, 8.7, 5.3 and about 7. An indicator is suitable when its bar lies inside the band.": "0 から 14 までの pH 軸に指示薬の範囲を並べた図です。棒は 6 つの指示薬の変色域を示します：メチルオレンジ 3.1〜4.4、ブロモフェノールブルー 3.0〜4.6、メチルレッド 4.4〜6.2、ブロモチモールブルー 6.0〜7.6、フェノールレッド 6.8〜8.4、フェノールフタレイン 8.3〜10.0。下の色のついた帯は、各滴定曲線の急に変化する部分を示します：強酸と強塩基は pH 約 3〜11、弱酸と強塩基は pH 約 7〜11、強酸と弱塩基は pH 約 3〜7。弱酸と弱塩基には急に変化する部分がありません。ひし形は当量点の pH を示し、7.0、8.7、5.3、約 7 です。棒が帯の中に入っている指示薬が適しています。",

    // Choosing an indicator > figure label
    "steep section": "急に変化する部分",

    // Choosing an indicator > figure label
    "strong + strong": "強 + 強",

    // Choosing an indicator > figure label
    "weak + strong": "弱 + 強",

    // Choosing an indicator > figure label
    "strong + weak": "強 + 弱",

    // Choosing an indicator > figure label
    "weak + weak": "弱 + 弱",

    // Choosing an indicator > figure label
    "no steep section": "急な変化なし",

    // Choosing an indicator > figcaption
    "Indicator ranges (bars) against the steep section of each titration curve (shaded). Diamonds mark the equivalence point. An indicator is suitable if its whole bar lies inside the shaded band. Acid is named first in each pair. Ranges are the table values above.": "指示薬の範囲（棒）と、各滴定曲線の急に変化する部分（色のついた帯）です。ひし形は当量点を示します。棒全体が色のついた帯の中に入っていれば、その指示薬は適しています。各組み合わせでは、酸を先に書いています。範囲は上の表の値です。",

    // Choosing an indicator > p
    "Go back to the pH curve explorer above and try it. Choose “weak acid + strong base” and methyl orange: the readout shows the colour changing after only a few cm<sup>3</sup>. Change to phenolphthalein: the end point falls within a drop of equivalence. Then dilute both solutions to 0.010 mol dm<sup>−3</sup> and watch the steep section shrink.": "上の pH 曲線エクスプローラーに戻って、試してみましょう。「弱酸 + 強塩基」とメチルオレンジを選ぶと、数 cm<sup>3</sup> 加えただけで色が変わることが表示部でわかります。フェノールフタレインに変えると、終点は当量点の 1 滴以内に入ります。次に、2 つの溶液を 0.010 mol dm<sup>−3</sup> に薄めて、急に変化する部分が小さくなるようすを見てみましょう。",

    // Choosing an indicator > worked example > data-kicker attribute
    "Worked example 7": "例題 7",

    // Choosing an indicator > worked example > h3
    "Justify a choice of indicator": "指示薬の選択を正当化する",

    // Choosing an indicator > worked example > p
    "Methanoic acid is titrated with potassium hydroxide solution. The equivalence point is at pH 8.2. Choose an indicator from the table and explain why methyl red is unsuitable.": "メタン酸を水酸化カリウム水溶液で滴定します。当量点の pH は 8.2 です。表から指示薬を 1 つ選び、メチルレッドが適さない理由を説明しなさい。",

    // Choosing an indicator > worked example > data-title attribute
    "Find the steep section": "急に変化する部分を見つける",

    // Choosing an indicator > worked example > p
    "A weak acid with a strong base gives an equivalence pH above 7 and a steep section from about 7 to 11.": "弱酸を強塩基で滴定すると、当量点の pH は 7 より大きく、急に変化する部分は約 7〜11 になります。",

    // Choosing an indicator > worked example > maths line
    "steep section ≈ pH 7–11; equivalence pH 8.2": "急に変化する部分 ≈ pH 7〜11、当量点の pH 8.2",

    // Choosing an indicator > worked example > data-title attribute
    "Match an indicator": "指示薬を合わせる",

    // Choosing an indicator > worked example > p
    "The range must lie within the steep section, around the equivalence pH.": "範囲が、当量点の pH のまわりで、急に変化する部分に入っている必要があります。",

    // Choosing an indicator > worked example > maths line
    "phenolphthalein, range 8.3–10.0: <b>suitable</b>": "フェノールフタレイン、範囲 8.3〜10.0：<b>適している</b>",

    // Choosing an indicator > worked example > data-title attribute
    "Reject methyl red": "メチルレッドを除く",

    // Choosing an indicator > worked example > p
    "Compare its range with the curve.": "その範囲を曲線とくらべます。",

    // Choosing an indicator > worked example > p
    "Methyl red changes between pH 4.4 and 6.2. On this curve that pH is reached in the buffer region, well before equivalence, and the pH there changes slowly. The colour would change gradually and too early.": "メチルレッドは pH 4.4〜6.2 で色が変わります。この曲線では、その pH は当量点よりずっと前の緩衝領域にあたり、そこでは pH はゆっくりとしか変わりません。色の変化は、だらだらと、早すぎる時点で起こってしまいます。",

    // Choosing an indicator > worked example > p
    "Phenolphthalein. Methyl red’s range is below the steep section.": "フェノールフタレイン。メチルレッドの範囲は、急に変化する部分より下にあります。",

    // Choosing an indicator > common mistake > p
    "Wrong idea: “choose the indicator that changes at pH 7.” The indicator must change at the pH of the <em>equivalence point</em>, which is 7 only for strong + strong.": "間違った考え：「pH 7 で色が変わる指示薬を選ぶ。」指示薬は<em>当量点</em>の pH で色が変わらなければなりません。当量点の pH が 7 になるのは、強 + 強のときだけです。",

    // Choosing an indicator > exam tip (shown in English + translation) > p
    "For “suitable indicator” marks, say that the indicator’s pH range (or p<i>K</i><sub>a</sub>) lies within the steep / vertical part of the curve, or includes the equivalence point pH. A name alone, without the reason, often earns only one mark.": "「適した指示薬」で点を取るには、指示薬の pH の範囲（または p<i>K</i><sub>a</sub>）が曲線の急に変化する部分（垂直な部分）に入っていること、または当量点の pH を含むことを述べます。理由がなく名前だけでは、1 点しか得られないことがよくあります。",

    // Choosing an indicator > data-title attribute
    "Choosing an indicator: quick check": "指示薬の選び方：確認クイズ",

    // Buffer solutions > data-toc attribute
    // Buffer solutions > h2
    "Buffer solutions": "緩衝液",

    // Buffer solutions > p
    "Add one drop of 1 mol dm<sup>−3</sup> hydrochloric acid to a beaker of pure water and the pH falls from 7 to about 3. Add it to blood and the pH hardly moves. Blood is a buffer.": "純水のビーカーに 1 mol dm<sup>−3</sup> の塩酸を 1 滴加えると、pH は 7 から約 3 に下がります。血液に加えても、pH はほとんど動きません。血液は緩衝液です。",

    // Buffer solutions > p
    "A <dfn data-def=\"A solution that resists changes in pH when small amounts of acid or alkali are added.\">buffer solution</dfn> resists changes in pH when small amounts of acid or alkali are added. It contains a weak acid and its conjugate base, <strong>both in large amounts</strong>.": "<dfn data-def=\"少量の酸やアルカリを加えても、pH の変化が小さい溶液。\">緩衝液 <span class=\"en-term\">(buffer solution)</span></dfn>は、少量の酸やアルカリを加えても pH があまり変化しない溶液です。弱酸とその共役塩基を、<strong>どちらも多量に</strong>含みます。",

    // Buffer solutions > data-def attribute
    "A solution that resists changes in pH when small amounts of acid or alkali are added.": "少量の酸やアルカリを加えても、pH の変化が小さい溶液。",

    // Buffer solutions > li
    "An <strong>acidic buffer</strong> (pH below 7): a weak acid and a salt of its conjugate base, for example ethanoic acid and sodium ethanoate.": "<strong>酸性の緩衝液</strong>（pH 7 より小さい）：弱酸と、その共役塩基の塩。たとえば、エタン酸とエタン酸ナトリウム。",

    // Buffer solutions > li
    "A <strong>basic buffer</strong> (pH above 7): a weak base and a salt of its conjugate acid, for example ammonia and ammonium chloride.": "<strong>塩基性の緩衝液</strong>（pH 7 より大きい）：弱塩基と、その共役酸の塩。たとえば、アンモニアと塩化アンモニウム。",

    // Buffer solutions > h3
    "How a buffer works": "緩衝液のはたらき",

    // Buffer solutions > p
    "Take the ethanoic acid / ethanoate buffer. Each component deals with one kind of addition:": "エタン酸とエタン酸イオンの緩衝液で考えます。2 つの成分が、それぞれ別の種類の添加に対応します。",

    // Buffer solutions > li
    "Added acid is removed by the conjugate base: <span class=\"chem\">CH3COO-(aq) + H+(aq) -&gt; CH3COOH(aq)</span>": "加えた酸は、共役塩基が取り除きます：<span class=\"chem\">CH3COO-(aq) + H+(aq) -&gt; CH3COOH(aq)</span>",

    // Buffer solutions > li
    "Added alkali is removed by the weak acid: <span class=\"chem\">CH3COOH(aq) + OH-(aq) -&gt; CH3COO-(aq) + H2O(l)</span>": "加えたアルカリは、弱酸が取り除きます：<span class=\"chem\">CH3COOH(aq) + OH-(aq) -&gt; CH3COO-(aq) + H2O(l)</span>",

    // Buffer solutions > p
    "Each reaction turns a little of one form into the other. Because both forms are present in large amounts, their ratio, and so the pH, changes very little. For the ammonia buffer, <span class=\"chem\">NH3</span> removes added H<sup>+</sup> and <span class=\"chem\">NH4+</span> removes added OH<sup>−</sup>.": "どちらの反応でも、一方の形がほんの少し他方の形に変わります。両方の形が多量にあるので、その比、したがって pH はほとんど変わりません。アンモニアの緩衝液では、<span class=\"chem\">NH3</span> が加えた H<sup>+</sup> を、<span class=\"chem\">NH4+</span> が加えた OH<sup>−</sup> を取り除きます。",

    // Buffer solutions > aria-label attribute
    "Two beakers of a buffer drawn as particles. Left, before: 8 HA molecules and 8 A minus ions, ratio A minus to HA 1.0. An arrow labelled add 2 H plus leads right to the same buffer after the addition: 10 HA and 6 A minus, ratio 0.6. Added H plus has turned 2 A minus into HA, so the ratio, and therefore the pH, changes only a little. The pH falls by about 0.22.": "緩衝液を粒子で描いた 2 つのビーカーです。左は加える前で、HA 分子 8 個と A マイナスイオン 8 個、A マイナス と HA の比は 1.0 です。「H プラス 2 個を加える」と書かれた矢印で右へ進むと、加えたあとの同じ緩衝液で、HA 10 個と A マイナス 6 個、比は 0.6 です。加えた H プラスが A マイナス 2 個を HA に変えたので、比、つまり pH は少ししか変わりません。pH は約 0.22 下がります。",

    // Buffer solutions > figure label
    "buffer": "緩衝液",

    // Buffer solutions > figure label
    "after adding acid": "酸を加えたあと",

    // Buffer solutions > figure label
    "add 2 H⁺": "H⁺ 2 個を加える",

    // Buffer solutions > figure label
    "A⁻ + H⁺ → HA": "A⁻ + H⁺ → HA",

    // Buffer solutions > figure label
    "pH = pKa": "pH = pKa",

    // Buffer solutions > figure label
    "pH = pKa − 0.22": "pH = pKa − 0.22",

    // Buffer solutions > figure label
    "Both forms are plentiful, so the ratio, and the pH, barely moves.": "どちらの形も多量にあるので、比も pH もほとんど動きません。",

    // Buffer solutions > figure label
    "Pure water given the same acid would change by several pH units.": "同じ酸を純水に加えると、pH は何単位も変わります。",

    // Buffer solutions > figcaption
    "A buffer at the particle level. Added H<sup>+</sup> is mopped up by A<sup>−</sup>, turning it into HA. The ratio changes from 1 to 0.6, so the pH falls by only 0.22.": "粒子のレベルで見た緩衝液です。加えた H<sup>+</sup> は A<sup>−</sup> に取り除かれ、HA になります。比は 1 から 0.6 に変わり、pH は 0.22 しか下がりません。",

    // Buffer solutions > widget > data-title attribute
    "Buffer simulator": "緩衝液シミュレーター",

    // Buffer solutions > widget > figcaption
    "Add small portions of acid or alkali to the buffer and to the same volume of pure water, or dilute both. Keep adding acid to see what happens when the base form runs out. The pH values are calculated exactly; the line below the chart gives the usual approximate estimate.": "緩衝液と、同じ体積の純水に、酸やアルカリを少しずつ加えたり、どちらも希釈したりしてみましょう。酸を加え続けると、塩基の形がなくなったときに何が起こるかがわかります。pH の値は厳密に計算されています。グラフの下の行には、ふつうの近似による推定値が示されます。",

    // Buffer solutions > h3
    "Making a buffer by partial neutralization": "部分中和による緩衝液のつくり方",

    // Buffer solutions > p
    "You do not need a bottle of the salt. Add a strong base to an <strong>excess</strong> of a weak acid. Part of the acid is converted into its conjugate base, and what is left is a mixture of both. For example, 50 cm<sup>3</sup> of 0.10 mol dm<sup>−3</sup> ethanoic acid with 25 cm<sup>3</sup> of 0.10 mol dm<sup>−3</sup> NaOH leaves equal amounts of CH<sub>3</sub>COOH and CH<sub>3</sub>COO<sup>−</sup>. This is exactly the buffer region of the weak acid pH curve. In the same way, a weak base with less than one equivalent of a strong acid makes a basic buffer.": "塩の瓶は必要ありません。<strong>過剰な</strong>弱酸に強塩基を加えます。酸の一部が共役塩基に変わり、残りと混ざった溶液になります。たとえば、0.10 mol dm<sup>−3</sup> のエタン酸 50 cm<sup>3</sup> に 0.10 mol dm<sup>−3</sup> の NaOH 25 cm<sup>3</sup> を加えると、CH<sub>3</sub>COOH と CH<sub>3</sub>COO<sup>−</sup> が等しい物質量で残ります。これは、弱酸の pH 曲線の緩衝領域そのものです。同じように、弱塩基に、1 当量より少ない強酸を加えると、塩基性の緩衝液ができます。",

    // Buffer solutions > common mistake > p
    "A strong acid with its salt (HCl + NaCl) is not a buffer. Cl<sup>−</sup> cannot remove added H<sup>+</sup>. And a buffer does not keep the pH constant: it only keeps the change small, until one component is used up.": "強酸とその塩（HCl + NaCl）は緩衝液ではありません。Cl<sup>−</sup> は加えた H<sup>+</sup> を取り除けないからです。また、緩衝液は pH を一定に保つのではありません。成分の一方が使い果たされるまで、変化を小さく保つだけです。",

    // Buffer solutions > exam tip (shown in English + translation) > p
    "To explain buffer action, give an equation for added H<sup>+</sup>, an equation for added OH<sup>−</sup>, and say that both components are present in large amounts (a large reservoir), so their ratio and the pH change only slightly.": "緩衝作用を説明するには、加えた H<sup>+</sup> についての反応式、加えた OH<sup>−</sup> についての反応式を書き、両方の成分が多量にある（大きなたくわえがある）ので、比、したがって pH がわずかしか変わらないことを述べます。",

    // Buffer solutions > data-title attribute
    "Buffers: quick check": "緩衝液：確認クイズ",

    // The pH of a buffer > data-toc attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Buffer pH": "緩衝液の pH",

    // The pH of a buffer > h2
    "The pH of a buffer": "緩衝液の pH",

    // The pH of a buffer > p
    "The pH of a buffer depends on two things: the p<i>K</i><sub>a</sub> of its weak acid (or p<i>K</i><sub>b</sub> of its weak base), and the ratio of the two components. Rearrange the <i>K</i><sub>a</sub> expression:": "緩衝液の pH は、2 つのことで決まります。弱酸の p<i>K</i><sub>a</sub>（または弱塩基の p<i>K</i><sub>b</sub>）と、2 つの成分の比です。<i>K</i><sub>a</sub> の式を変形します。",

    // The pH of a buffer > p
    "In a buffer, [HA] and [A<sup>−</sup>] are both large, and the small ionization hardly changes them. So you can use the amounts you put in. Taking −log of both sides gives a form that many books use:": "緩衝液では、[HA] と [A<sup>−</sup>] がどちらも大きく、わずかな電離ではほとんど変わりません。そこで、加えた量をそのまま使えます。両辺の −log をとると、多くの本で使われている形になります。",

    // The pH of a buffer > equation > maths line
    "pH = p<i>K</i><sub>a</sub> + log<sub>10</sub> <span class=\"frac\"><span>[A<sup>−</sup>]</span><span>[HA]</span></span>": "pH = p<i>K</i><sub>a</sub> + log<sub>10</sub> <span class=\"frac\"><span>[A<sup>−</sup>]</span><span>[HA]</span></span>",

    // The pH of a buffer > equation > dt
    "pK<sub>a</sub>": "pK<sub>a</sub>",

    // The pH of a buffer > equation > dd
    "of the weak acid in the buffer": "緩衝液中の弱酸の",

    // The pH of a buffer > equation > dt
    "[A<sup>−</sup>], [HA]": "[A<sup>−</sup>], [HA]",

    // The pH of a buffer > equation > dd
    "concentrations (or amounts, since the volume cancels) of the conjugate base and the weak acid <span class=\"unit\">mol dm-3</span>": "共役塩基と弱酸の濃度（体積は約分されるので、物質量でもよい） <span class=\"unit\">mol dm-3</span>",

    // The pH of a buffer > p
    "For a basic buffer, use p<i>K</i><sub>a</sub> of the conjugate acid (p<i>K</i><sub>a</sub> = 14.00 − p<i>K</i><sub>b</sub>), or the same form with pOH: <span class=\"mono\">pOH = p<i>K</i><sub>b</sub> + log([BH<sup>+</sup>]/[B])</span>.": "塩基性の緩衝液では、共役酸の p<i>K</i><sub>a</sub>（p<i>K</i><sub>a</sub> = 14.00 − p<i>K</i><sub>b</sub>）を使うか、pOH を使った同じ形の式を使います：<span class=\"mono\">pOH = p<i>K</i><sub>b</sub> + log([BH<sup>+</sup>]/[B])</span>。",

    // The pH of a buffer > key idea > p
    "Equal amounts of HA and A<sup>−</sup> give pH = p<i>K</i><sub>a</sub>. So to make a buffer of a chosen pH, pick a weak acid whose p<i>K</i><sub>a</sub> is close to that pH, then adjust the ratio.": "HA と A<sup>−</sup> が等量なら、pH = p<i>K</i><sub>a</sub> になります。したがって、ある pH の緩衝液をつくるには、p<i>K</i><sub>a</sub> がその pH に近い弱酸を選び、そのうえで比を調整します。",

    // The pH of a buffer > worked example > data-kicker attribute
    "Worked example 8": "例題 8",

    // The pH of a buffer > worked example > h3
    "pH of a buffer from its composition": "組成から求める緩衝液の pH",

    // The pH of a buffer > worked example > p
    "A buffer contains 0.200 mol dm<sup>−3</sup> ethanoic acid and 0.150 mol dm<sup>−3</sup> sodium ethanoate. p<i>K</i><sub>a</sub> = 4.76. Calculate its pH.": "0.200 mol dm<sup>−3</sup> のエタン酸と 0.150 mol dm<sup>−3</sup> のエタン酸ナトリウムを含む緩衝液があります。p<i>K</i><sub>a</sub> = 4.76。その pH を計算しなさい。",

    // The pH of a buffer > worked example > data-title attribute
    "Write Ka and rearrange": "Ka の式を書いて変形する",

    // The pH of a buffer > worked example > p
    "The concentrations in a buffer are the ones you made it with.": "緩衝液の濃度は、つくったときの濃度です。",

    // The pH of a buffer > worked example > data-title attribute
    "Substitute": "代入する",

    // The pH of a buffer > worked example > p
    "<i>K</i><sub>a</sub> = 10<sup>−4.76</sup> = 1.738 × 10<sup>−5</sup>.": "<i>K</i><sub>a</sub> = 10<sup>−4.76</sup> = 1.738 × 10<sup>−5</sup>.",

    // The pH of a buffer > worked example > p
    "Check with the log form: 4.76 + log(0.150 / 0.200) = 4.76 − 0.125.": "対数の形で確かめる：4.76 + log(0.150 / 0.200) = 4.76 − 0.125。",

    // The pH of a buffer > worked example > maths line
    "pH = −log(2.317 × 10<sup>−5</sup>) = <b>4.64</b>": "pH = −log(2.317 × 10<sup>−5</sup>) = <b>4.64</b>",

    // The pH of a buffer > worked example > p
    "pH = 4.64: a little below p<i>K</i><sub>a</sub>, because there is more acid than conjugate base.": "pH = 4.64：酸のほうが共役塩基より多いので、p<i>K</i><sub>a</sub> より少し小さくなります。",

    // The pH of a buffer > worked example > data-kicker attribute
    "Worked example 9": "例題 9",

    // The pH of a buffer > worked example > h3
    "A buffer made by partial neutralization": "部分中和でつくった緩衝液",

    // The pH of a buffer > worked example > p
    "50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> ethanoic acid is mixed with 20.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> sodium hydroxide. p<i>K</i><sub>a</sub> = 4.76. Calculate the pH of the mixture.": "0.200 mol dm<sup>−3</sup> のエタン酸 50.0 cm<sup>3</sup> と、0.200 mol dm<sup>−3</sup> の水酸化ナトリウム 20.0 cm<sup>3</sup> を混ぜます。p<i>K</i><sub>a</sub> = 4.76。混合溶液の pH を計算しなさい。",

    // The pH of a buffer > worked example > data-title attribute
    "Amounts mixed": "混ぜた物質量",

    // The pH of a buffer > worked example > p
    "Work in moles first. Convert cm<sup>3</sup> to dm<sup>3</sup>.": "まず物質量で考えます。cm<sup>3</sup> を dm<sup>3</sup> に変換します。",

    // The pH of a buffer > worked example > data-title attribute
    "React": "反応させる",

    // The pH of a buffer > worked example > p
    "OH<sup>−</sup> is the limiting reactant. It turns an equal amount of acid into ethanoate.": "OH<sup>−</sup> が限定反応物です。同じ物質量の酸がエタン酸イオンに変わります。",

    // The pH of a buffer > worked example > maths line
    "left: CH<sub>3</sub>COOH 0.00600 mol, CH<sub>3</sub>COO<sup>−</sup> 0.00400 mol": "残り：CH<sub>3</sub>COOH 0.00600 mol、CH<sub>3</sub>COO<sup>−</sup> 0.00400 mol",

    // The pH of a buffer > worked example > data-title attribute
    "Use the ratio": "比を使う",

    // The pH of a buffer > worked example > p
    "Both are in the same 70.0 cm<sup>3</sup>, so the volume cancels.": "どちらも同じ 70.0 cm<sup>3</sup> の中にあるので、体積は約分されます。",

    // The pH of a buffer > worked example > maths line
    "pH = 4.76 + log(0.00400 / 0.00600) = 4.76 − 0.176 = <b>4.58</b>": "pH = 4.76 + log(0.00400 / 0.00600) = 4.76 − 0.176 = <b>4.58</b>",

    // The pH of a buffer > worked example > p
    "pH = 4.58": "pH = 4.58",

    // The pH of a buffer > try it > p
    "A buffer contains 0.100 mol dm<sup>−3</sup> ammonia and 0.200 mol dm<sup>−3</sup> ammonium chloride. p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75. Calculate its pH at 298 K.": "0.100 mol dm<sup>−3</sup> のアンモニアと 0.200 mol dm<sup>−3</sup> の塩化アンモニウムを含む緩衝液があります。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。298 K での pH を計算しなさい。",

    // The pH of a buffer > try it > li
    "Either use pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]), or convert to p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25.": "pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]) を使うか、p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25 に変換します。",

    // The pH of a buffer > try it > li
    "pH = 9.25 + log(0.100 / 0.200).": "pH = 9.25 + log(0.100 / 0.200)。",

    // The pH of a buffer > try it > maths line
    "pH = 9.25 + log(0.100 / 0.200) = 9.25 − 0.301 = <b>8.95</b>": "pH = 9.25 + log(0.100 / 0.200) = 9.25 − 0.301 = <b>8.95</b>",

    // The pH of a buffer > h3
    "Diluting a buffer": "緩衝液を希釈する",

    // The pH of a buffer > p
    "Add water to a buffer and both [HA] and [A<sup>−</sup>] fall by the same factor. Their ratio stays the same, so the pH stays almost the same. Compare a strong acid: diluting it ten times raises the pH by a whole unit.": "緩衝液に水を加えると、[HA] と [A<sup>−</sup>] は同じ倍率で下がります。比は変わらないので、pH はほとんど変わりません。強酸と比較してみましょう。強酸を 10 倍に薄めると、pH は 1 つぶん上がります。",

    // The pH of a buffer > p
    "Dilution does change one thing. Each cm<sup>3</sup> now holds less HA and A<sup>−</sup>, so a smaller amount of added acid or alkali is enough to use one of them up. Try it in the buffer simulator: dilute, then add acid.": "希釈で変わることが 1 つあります。1 cm<sup>3</sup> あたりの HA と A<sup>−</sup> が少なくなるので、加えた酸やアルカリが少量でも、どちらかを使い切ってしまいます。緩衝液シミュレーターで、希釈してから酸を加えて試してみましょう。",

    // The pH of a buffer > common mistake > p
    "In partial neutralization problems, the most common error is to use the amounts <em>before</em> the reaction. React first, then use the amounts that are left.": "部分中和の問題で最も多いミスは、反応<em>前</em>の物質量を使ってしまうことです。先に反応させ、残った物質量を使いましょう。",

    // The pH of a buffer > not needed for IB > p
    "The guide does not name the Henderson–Hasselbalch equation. You may use the log form above, but you can always work from the <i>K</i><sub>a</sub> expression, and it may not be in the data booklet. Calculations of buffer capacity and the chemistry of blood buffers are not required.": "ガイドには、ヘンダーソン・ハッセルバルヒの式という名前は出てきません。上の対数の形を使ってもかまいませんが、いつでも <i>K</i><sub>a</sub> の式から計算できます。この式はデータブックレットにはない場合があります。緩衝能の計算や、血液の緩衝液の化学は必要ありません。",

    // The pH of a buffer > data-title attribute
    "Buffer pH: quick check": "緩衝液の pH：確認クイズ",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "つなげて考える",

    // Linking it up > p
    "These questions connect this page to other topics. Here are short answers.": "この問いは、このページを他のトピックとつなぎます。短い答えを示します。",

    // Linking it up > h3
    "Why are log scales useful for [H<sup>+</sup>], [OH<sup>−</sup>] and K<sub>a</sub>?": "[H<sup>+</sup>]、[OH<sup>−</sup>]、K<sub>a</sub> に対数目盛が便利なのはなぜですか。",

    // Linking it up > p
    "These quantities span many powers of ten: [H<sup>+</sup>] runs from about 1 to 10<sup>−14</sup> mol dm<sup>−3</sup>, and <i>K</i><sub>a</sub> values from 10<sup>−2</sup> to 10<sup>−10</sup> and beyond. A log scale turns them into small, easy numbers, and makes ratios into differences: one unit of pH or p<i>K</i><sub>a</sub> is a factor of ten. Structure 1.3 uses log scales in the same way for successive ionization energies.": "これらの量は、10 の何乗にもわたって変化します。[H<sup>+</sup>] はおよそ 1 から 10<sup>−14</sup> mol dm<sup>−3</sup> まで、<i>K</i><sub>a</sub> の値は 10<sup>−2</sup> から 10<sup>−10</sup> 以下にまで及びます。対数目盛にすると、小さくて扱いやすい数になり、比が差になります。pH や p<i>K</i><sub>a</sub> の 1 単位は 10 倍にあたります。Structure 1.3 でも、逐次イオン化エネルギーに同じように対数目盛を使いました。",

    // Linking it up > h3
    "How do the common polyatomic anions relate to the acids they come from?": "ふつうの多原子陰イオンは、もとの酸とどう関係していますか。",

    // Linking it up > p
    "Many polyatomic anions (Structure 2.1) are conjugate bases: ethanoate from ethanoic acid, carbonate and hydrogencarbonate from carbonic acid, nitrate from nitric acid. The stronger the parent acid, the weaker and more stable the anion as a base. That is why nitrate does not affect the pH of a solution and carbonate makes it alkaline.": "多くの多原子陰イオン（Structure 2.1）は共役塩基です。エタン酸からエタン酸イオン、炭酸から炭酸イオンと炭酸水素イオン、硝酸から硝酸イオンができます。もとの酸が強いほど、その陰イオンは塩基としては弱く、安定です。そのため、硝酸イオンは水溶液の pH に影響せず、炭酸イオンは水溶液をアルカリ性にします。",

    // Linking it up > h3
    "How does equilibrium theory explain indicators and buffers?": "平衡の理論は、指示薬と緩衝液をどう説明しますか。",

    // Linking it up > p
    "Both rely on Le Chatelier’s principle (Reactivity 2.3). An indicator’s equilibrium shifts as [H<sup>+</sup>] changes, which changes its colour. In a buffer, added H<sup>+</sup> or OH<sup>−</sup> shifts the HA ⇌ H<sup>+</sup> + A<sup>−</sup> equilibrium, and the large reservoir of both forms absorbs the change. <i>K</i><sub>a</sub> stays constant because the temperature does not change.": "どちらもル・シャトリエの原理（Reactivity 2.3）にもとづいています。指示薬の平衡は [H<sup>+</sup>] が変わると移動し、色が変わります。緩衝液では、加えた H<sup>+</sup> や OH<sup>−</sup> が HA ⇌ H<sup>+</sup> + A<sup>−</sup> の平衡を移動させますが、どちらの形も多量にあるたくわえが変化を吸収します。温度が変わらないので、<i>K</i><sub>a</sub> は一定のままです。",

    // Linking it up > h3
    "How does a titration give the concentration and the K<sub>a</sub> of an unknown acid?": "滴定から、未知の酸の濃度と K<sub>a</sub> がどのようにわかりますか。",

    // Linking it up > p
    "The equivalence volume gives the amount of acid, by the stoichiometry from Reactivity 2.1, and so its concentration. The pH at half-equivalence gives p<i>K</i><sub>a</sub> directly. The initial pH and the concentration together give a second estimate of <i>K</i><sub>a</sub>. A pH probe and data logger (Tool 2) record the whole curve.": "当量点の体積から、Reactivity 2.1 の化学量論によって酸の物質量が求まり、したがって濃度もわかります。半当量点の pH は、p<i>K</i><sub>a</sub> をそのまま与えます。初めの pH と濃度から、<i>K</i><sub>a</sub> の 2 つ目の推定値も得られます。pH プローブとデータロガー（ツール 2）を使えば、曲線全体を記録できます。",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習問題",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. Give pH to 2 decimal places. The p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub> values you need are given in each question.": "やさしい問題から発展問題まで、3 つのセットがあります。ここにある問題はすべて HL 追加内容です。pH は小数第 2 位まで答えなさい。必要な p<i>K</i><sub>a</sub> と p<i>K</i><sub>b</sub> の値は、各問題に書いてあります。",

    // Exam-style practice > data-title attribute
    "3.1 HL Foundation: one idea at a time": "3.1 HL 基礎：1 つずつ理解する",

    // Exam-style practice > data-title attribute
    "3.1 HL Exam standard": "3.1 HL 試験レベル",

    // Exam-style practice > data-title attribute
    "3.1 HL Challenge": "3.1 HL 発展",

    // Exam-style practice > p
    "For Brønsted–Lowry acids and bases, pH and the strong acid–strong base pH curve, go back to <a href=\"r3-1.html\">3.1 Proton transfer reactions</a>.": "ブレンステッド・ローリーの酸と塩基、pH、強酸と強塩基の pH 曲線については、<a href=\"r3-1.html\">3.1 プロトン移動反応</a>に戻ってください。",

    // widget string (assets/js/widgets-r3-1h.js)
    "red": "赤",

    // widget string (assets/js/widgets-r3-1h.js)
    "yellow": "黄",

    // widget string (assets/js/widgets-r3-1h.js)
    "blue": "青",

    // widget string (assets/js/widgets-r3-1h.js)
    "colourless": "無色",

    // widget string (assets/js/widgets-r3-1h.js)
    "pink": "ピンク",

    // widget string (assets/js/widgets-r3-1h.js)
    "Calculation": "計算",

    // widget string (assets/js/widgets-r3-1h.js)
    "Ka from pH": "pH からの Ka",

    // widget string (assets/js/widgets-r3-1h.js)
    "Concentration / mol dm⁻³": "濃度 / mol dm⁻³",

    // widget string (assets/js/widgets-r3-1h.js)
    "Measured pH": "測定した pH",

    // widget string (assets/js/widgets-r3-1h.js)
    "Next step": "次へ",

    // widget string (assets/js/widgets-r3-1h.js)
    "Show all steps": "すべての手順を表示",

    // widget string (assets/js/widgets-r3-1h.js)
    "Start again": "やり直す",

    // widget string (assets/js/widgets-r3-1h.js)
    "Result": "結果",

    // widget string (assets/js/widgets-r3-1h.js)
    "Fraction ionized": "電離した割合",

    // widget string (assets/js/widgets-r3-1h.js)
    "Approximation": "近似",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKb of the base": "塩基の pKb",

    // widget string (assets/js/widgets-r3-1h.js)
    "Write the equilibrium and Ka": "平衡と Ka を書く",

    // widget string (assets/js/widgets-r3-1h.js)
    "Write the equilibrium and Kb": "平衡と Kb を書く",

    // widget string (assets/js/widgets-r3-1h.js)
    "A weak acid only partly ionizes, so use its Ka expression.": "弱酸は一部しか電離しないので、その Ka の式を使います。",

    // widget string (assets/js/widgets-r3-1h.js)
    "A weak base only partly reacts with water, so use its Kb expression.": "弱塩基は一部しか水と反応しないので、その Kb の式を使います。",

    // widget string (assets/js/widgets-r3-1h.js)
    "The expression needs K, not pK. K = 10 to the power of minus pK.": "式に必要なのは pK ではなく K です。K = 10 の（−pK）乗です。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Make the two approximations": "2 つの近似をする",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each HA that ionizes gives one H+ and one A−. So little ionizes that [HA] stays close to its starting value.": "電離した HA 1 個につき、H+ と A− が 1 個ずつできます。電離する量はわずかなので、[HA] は初めの値に近いままです。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each B that reacts gives one BH+ and one OH−. So little reacts that [B] stays close to its starting value.": "反応した B 1 個につき、BH+ と OH− が 1 個ずつできます。反応する量はわずかなので、[B] は初めの値に近いままです。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Solve for [H+]": "[H+] を求める",

    // widget string (assets/js/widgets-r3-1h.js)
    "Solve for [OH−]": "[OH−] を求める",

    // widget string (assets/js/widgets-r3-1h.js)
    "Substitute, then take the square root.": "代入して、平方根をとります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH = −log[H+]. Give pH to 2 decimal places.": "pH = −log[H+]。pH は小数第 2 位まで答えます。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find pOH, then pH": "pOH を求めてから pH を求める",

    // widget string (assets/js/widgets-r3-1h.js)
    "At 298 K, pH + pOH = 14.00.": "298 K では pH + pOH = 14.00 です。",

    // widget string (assets/js/widgets-r3-1h.js)
    "The approximation is good when only a small fraction ionizes (a few percent or less).": "電離したのが小さい割合（数 % 以下）なら、近似は妥当です。",

    // widget string (assets/js/widgets-r3-1h.js)
    "fraction ionized = {x} ÷ {c} × 100 = {p} %": "電離した割合 = {x} ÷ {c} × 100 = {p} %",

    // widget string (assets/js/widgets-r3-1h.js)
    "Good: under 5 % ionized. The exact pH is {e}, the same to 2 d.p. or within 0.01.": "良好：電離は 5 % 未満です。厳密な pH は {e} で、小数第 2 位まで同じか、差は 0.01 以内です。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Weak: over 5 % ionized. The exact pH would be {e}. Exams still accept the approximate method unless told otherwise.": "弱い：電離は 5 % を超えています。厳密な pH は {e} になります。指示がなければ、試験では近似的な方法も認められます。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Impossible data": "ありえないデータ",

    // widget string (assets/js/widgets-r3-1h.js)
    "[H+] cannot be larger than the concentration of a monoprotic acid. Raise the pH or the concentration.": "1 価の酸では、[H+] が酸の濃度より大きくなることはありません。pH か濃度を大きくしてください。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Not a weak acid: change the data.": "弱酸ではありません：データを変えてください。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find [H+] from the pH": "pH から [H+] を求める",

    // widget string (assets/js/widgets-r3-1h.js)
    "[H+] = 10 to the power of minus pH.": "[H+] = 10 の（−pH）乗。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Use the ionization equation": "電離の式を使う",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each HA that ionizes gives one H+ and one A−, so [A−] = [H+].": "電離した HA 1 個につき、H+ と A− が 1 個ずつできるので、[A−] = [H+] です。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Square [H+], because [H+] and [A−] are equal.": "[H+] と [A−] は等しいので、[H+] を 2 乗します。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find pKa if asked": "必要なら pKa を求める",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa = −log Ka.": "pKa = −log Ka。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Good: under 5 % ionized. Using [HA] = c − [H+] gives Ka = {k}.": "良好：電離は 5 % 未満です。[HA] = c − [H+] を使うと、Ka = {k} になります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Weak: over 5 % ionized. Using [HA] = c − [H+] gives Ka = {k}.": "弱い：電離は 5 % を超えています。[HA] = c − [H+] を使うと、Ka = {k} になります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Acid and base": "酸と塩基",

    // widget string (assets/js/widgets-r3-1h.js)
    "In the burette": "ビュレットの中",

    // widget string (assets/js/widgets-r3-1h.js)
    "base (acid in the flask)": "塩基（フラスコには酸）",

    // widget string (assets/js/widgets-r3-1h.js)
    "acid (base in the flask)": "酸（フラスコには塩基）",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name} (range {lo}–{hi})": "{name}（範囲 {lo}–{hi}）",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa of the weak acid": "弱酸の pKa",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKb of the weak base": "弱塩基の pKb",

    // widget string (assets/js/widgets-r3-1h.js)
    "Acid concentration": "酸の濃度",

    // widget string (assets/js/widgets-r3-1h.js)
    "Base concentration": "塩基の濃度",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH curve: pH of the flask contents against volume of titrant added, with the equivalence point, the half-equivalence point, the buffer region and the chosen indicator range marked": "pH 曲線：加えた滴下液の体積に対するフラスコ内の pH。当量点、半当量点、緩衝領域、選んだ指示薬の範囲が示されています",

    // widget string (assets/js/widgets-r3-1h.js)
    "Equivalence point": "当量点",

    // widget string (assets/js/widgets-r3-1h.js)
    "Half-equivalence": "半当量点",

    // widget string (assets/js/widgets-r3-1h.js)
    "{v} cm³ at pH {p}": "{v} cm³、pH {p}",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH {p} at {v} cm³, so pKa = {k}": "{v} cm³ で pH {p}、よって pKa = {k}",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH {p} at {v} cm³, so pOH = {q} = pKb": "{v} cm³ で pH {p}、よって pOH = {q} = pKb",

    // widget string (assets/js/widgets-r3-1h.js)
    "not used: the species in the flask is strong": "使いません：フラスコ内の物質が強酸・強塩基です",

    // widget string (assets/js/widgets-r3-1h.js)
    "{d} pH units over ±0.20 cm³: no sharp jump": "±0.20 cm³ で {d} pH 単位：急な変化なし",

    // widget string (assets/js/widgets-r3-1h.js)
    "{a} to {b} over ±0.20 cm³": "±0.20 cm³ で {a} から {b}",

    // widget string (assets/js/widgets-r3-1h.js)
    "Choose an indicator to test it against this curve.": "指示薬を選ぶと、この曲線で試せます。",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name}: the curve never reaches pH {k}, so the colour never changes within this titration.": "{name}：曲線は pH {k} に達しないので、この滴定では色が変わりません。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Unsuitable: with no sharp jump the colour changes gradually over many cm³.": "適していません：急な変化がないので、色は何 cm³ にもわたってだんだん変わります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Suitable: its range lies in the steep section.": "適しています：範囲が急に変化する部分にあります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Usable, but not the best choice: its range is at the edge of the steep section.": "使えますが、最適ではありません：範囲が急に変化する部分の端にあります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Unsuitable: its range is outside the steep section.": "適していません：範囲が急に変化する部分の外にあります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name}: end point (pH {k}) at {v} cm³, {e} cm³ from equivalence. {verdict}": "{name}：終点（pH {k}）は {v} cm³ で、当量点から {e} cm³ ずれています。{verdict}",

    // widget string (assets/js/widgets-r3-1h.js)
    "Volume of titrant added / cm³": "加えた滴下液の体積 / cm³",

    // widget string (assets/js/widgets-r3-1h.js)
    "equivalence, pH {p}": "当量点、pH {p}",

    // widget string (assets/js/widgets-r3-1h.js)
    "half-equivalence: pH = pKa": "半当量点：pH = pKa",

    // widget string (assets/js/widgets-r3-1h.js)
    "half-equivalence: pOH = pKb": "半当量点：pOH = pKb",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH of the solution": "溶液の pH",

    // widget string (assets/js/widgets-r3-1h.js)
    "Bar showing the fractions of the indicator present as HIn (acid form) and In− (base form) at the chosen pH": "選んだ pH で、指示薬が HIn（酸の形）と In−（塩基の形）として存在する割合を示すバー",

    // widget string (assets/js/widgets-r3-1h.js)
    "[In⁻] : [HIn]": "[In⁻] : [HIn]",

    // widget string (assets/js/widgets-r3-1h.js)
    "Base form In⁻": "塩基の形 In⁻",

    // widget string (assets/js/widgets-r3-1h.js)
    "Colour seen": "見える色",

    // widget string (assets/js/widgets-r3-1h.js)
    "HIn: {c}": "HIn：{c}",

    // widget string (assets/js/widgets-r3-1h.js)
    "In⁻: {c}": "In⁻：{c}",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa {k}": "pKa {k}",

    // widget string (assets/js/widgets-r3-1h.js)
    "{c} (acid form, HIn, dominates)": "{c}（酸の形 HIn が優勢）",

    // widget string (assets/js/widgets-r3-1h.js)
    "{c} (base form, In⁻, dominates)": "{c}（塩基の形 In⁻ が優勢）",

    // widget string (assets/js/widgets-r3-1h.js)
    "changing: a mixture of {a} and {b}, inside the range {lo}–{hi}": "変化中：{a} と {b} の混合色、範囲 {lo}–{hi} の内側",

    // widget string (assets/js/widgets-r3-1h.js)
    "Buffer": "緩衝液",

    // widget string (assets/js/widgets-r3-1h.js)
    "ethanoic acid + sodium ethanoate (pKa 4.76)": "エタン酸 + エタン酸ナトリウム（pKa 4.76）",

    // widget string (assets/js/widgets-r3-1h.js)
    "ammonia + ammonium chloride (pKa of NH₄⁺ 9.25)": "アンモニア + 塩化アンモニウム（NH₄⁺ の pKa 9.25）",

    // widget string (assets/js/widgets-r3-1h.js)
    "[weak acid form] at the start": "はじめの［弱酸の形］",

    // widget string (assets/js/widgets-r3-1h.js)
    "[conjugate base form] at the start": "はじめの［共役塩基の形］",

    // widget string (assets/js/widgets-r3-1h.js)
    "Add 1.0 cm³ of 1.00 mol dm⁻³ HCl": "1.00 mol dm⁻³ の HCl を 1.0 cm³ 加える",

    // widget string (assets/js/widgets-r3-1h.js)
    "Add 1.0 cm³ of 1.00 mol dm⁻³ NaOH": "1.00 mol dm⁻³ の NaOH を 1.0 cm³ 加える",

    // widget string (assets/js/widgets-r3-1h.js)
    "Dilute ten times with water": "水で 10 倍に希釈する",

    // widget string (assets/js/widgets-r3-1h.js)
    "Water pH": "水の pH",

    // widget string (assets/js/widgets-r3-1h.js)
    "Amounts in the buffer": "緩衝液中の物質量",

    // widget string (assets/js/widgets-r3-1h.js)
    "What happened": "起こったこと",

    // widget string (assets/js/widgets-r3-1h.js)
    "Start: 100 cm³ of buffer and 100 cm³ of pure water.": "はじめ：緩衝液 100 cm³ と純水 100 cm³。",

    // widget string (assets/js/widgets-r3-1h.js)
    "The volume is already 10 dm³. Start again to dilute further.": "体積はすでに 10 dm³ です。さらに希釈するには、やり直してください。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Diluted: the volume is now {v} cm³. Both forms are diluted by the same factor, so their ratio is unchanged.": "希釈しました：体積は {v} cm³ になりました。どちらの形も同じ倍率で薄まるので、比は変わりません。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added H⁺ used up all of the base form. The buffer has been overwhelmed, so the pH falls sharply.": "加えた H⁺ が塩基の形をすべて使い切りました。緩衝液の能力を超えたので、pH が急に下がります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added H⁺ reacts with the base form: it becomes the acid form, so the ratio changes only a little.": "加えた H⁺ は塩基の形と反応して酸の形になるので、比は少ししか変わりません。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added OH⁻ used up all of the acid form. The buffer has been overwhelmed, so the pH rises sharply.": "加えた OH⁻ が酸の形をすべて使い切りました。緩衝液の能力を超えたので、pH が急に上がります。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added OH⁻ reacts with the acid form: it becomes the base form, so the ratio changes only a little.": "加えた OH⁻ は酸の形と反応して塩基の形になるので、比は少ししか変わりません。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Henderson–Hasselbalch estimate: pH = pKa + log(n(base form) ÷ n(acid form)) = {p}": "ヘンダーソン・ハッセルバルヒによる推定：pH = pKa + log(n(塩基の形) ÷ n(酸の形)) = {p}",

    // widget string (assets/js/widgets-r3-1h.js)
    "not valid, one form is used up": "使えません：一方の形がなくなっています",

    // widget string (assets/js/widgets-r3-1h.js)
    "Line chart of pH after each action, for the buffer and for pure water": "加えた操作のあとの pH の折れ線グラフ。緩衝液と純水",

  }
});
