/* r3-1h — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-1h', {
  strings: {

    // page title (browser tab)
    "3.1 Proton transfer reactions: Additional HL | IB Chem Lab": "3.1 質子轉移反應：HL 附加內容 | IB Chem Lab",

    // Proton transfer reactions: Additional HL > page header > p
    "Reactivity 3.1 · Additional HL": "Reactivity 3.1 · HL 附加內容",

    // Proton transfer reactions: Additional HL > page header > h1
    "Proton transfer reactions: Additional HL": "質子轉移反應：HL 附加內容",

    // Proton transfer reactions: Additional HL > page header > span
    "What happens when protons are transferred?": "質子轉移時會發生甚麼事？",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "你要做得到的事",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "本頁全部都是 HL 附加內容。不看筆記也做得到，就剔選該項。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate pOH from [OH<sup>−</sup>] and back, and use pH + pOH = 14.00 at 298 K.": "由 [OH<sup>−</sup>] 計算 pOH，並由 pOH 倒算回去；在 298 K 使用 pH + pOH = 14.00。",

    // What you need to be able to do > checklist > Additional HL > span
    "Write <i>K</i><sub>a</sub> and <i>K</i><sub>b</sub> expressions for weak acids and weak bases.": "寫出弱酸和弱鹼的 <i>K</i><sub>a</sub> 和 <i>K</i><sub>b</sub> 表達式。",

    // What you need to be able to do > checklist > Additional HL > span
    "Compare the strengths of weak acids and bases from <i>K</i><sub>a</sub>, <i>K</i><sub>b</sub>, p<i>K</i><sub>a</sub> or p<i>K</i><sub>b</sub> values.": "由 <i>K</i><sub>a</sub>、<i>K</i><sub>b</sub>、p<i>K</i><sub>a</sub> 或 p<i>K</i><sub>b</sub> 的數值，比較弱酸和弱鹼的強度。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate the pH of a weak acid or weak base, and <i>K</i><sub>a</sub> or <i>K</i><sub>b</sub> from a pH, using the approximation that ionization is small.": "利用「電離程度很小」這個近似，計算弱酸或弱鹼的 pH，並由 pH 計算 <i>K</i><sub>a</sub> 或 <i>K</i><sub>b</sub>。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> and p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for a conjugate pair.": "對一對共軛酸鹼，使用 <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> 和 p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00。",

    // What you need to be able to do > checklist > Additional HL > span
    "Write hydrolysis equations for NH<sub>4</sub><sup>+</sup>, RCOO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup> and HCO<sub>3</sub><sup>−</sup>, and predict whether a salt solution is acidic, neutral or basic.": "寫出 NH<sub>4</sub><sup>+</sup>、RCOO<sup>−</sup>、CO<sub>3</sub><sup>2−</sup> 和 HCO<sub>3</sub><sup>−</sup> 的水解方程式，並預測鹽溶液是酸性、中性還是鹼性。",

    // What you need to be able to do > checklist > Additional HL > span
    "Sketch and recognize the pH curves for all four combinations of strong and weak acids and bases.": "繪畫並認出強酸、弱酸與強鹼、弱鹼四種組合的 pH 曲線。",

    // What you need to be able to do > checklist > Additional HL > span
    "Read the initial pH, equivalence point, buffer region and half-equivalence point (pH = p<i>K</i><sub>a</sub> or pOH = p<i>K</i><sub>b</sub>) from a pH curve.": "由 pH 曲線讀出起始 pH、當量點、緩衝區和半當量點（pH = p<i>K</i><sub>a</sub> 或 pOH = p<i>K</i><sub>b</sub>）。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the equilibrium HIn ⇌ H<sup>+</sup> + In<sup>−</sup> to explain why an indicator changes colour near its p<i>K</i><sub>a</sub>.": "利用平衡 HIn ⇌ H<sup>+</sup> + In<sup>−</sup>，解釋指示劑為甚麼會在接近其 p<i>K</i><sub>a</sub> 時變色。",

    // What you need to be able to do > checklist > Additional HL > span
    "Choose a suitable indicator for a titration, and tell the end point from the equivalence point.": "為滴定選出合適的指示劑，並分辨滴定終點和當量點。",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe the composition of acidic and basic buffers, including those made by partial neutralization.": "描述酸性緩衝溶液和鹼性緩衝溶液的組成，包括以部分中和製成的緩衝溶液。",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain, with equations, how a buffer resists changes in pH.": "用方程式解釋緩衝溶液怎樣抵抗 pH 的變化。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate the pH of a buffer, or the composition needed for a given pH.": "計算緩衝溶液的 pH，或計算要得到某個 pH 所需的組成。",

    // What you need to be able to do > checklist > Additional HL > span
    "Explain the effect of dilution on the pH of a buffer.": "解釋稀釋對緩衝溶液 pH 的影響。",

    // Before you start > data-toc attribute
    // Before you start > h2
    "Before you start": "開始前先確認",

    // Before you start > p
    "This page builds on the SL and HL core content of Reactivity 3.1. Check that you can do these things first. If one is not secure, go back to <a href=\"r3-1.html\">3.1 Proton transfer reactions</a>.": "本頁建基於 Reactivity 3.1 的 SL 和 HL 核心內容。先確定你做得到以下各項。如果有一項未穩固，請回到 <a href=\"r3-1.html\">3.1 質子轉移反應</a>。",

    // Before you start > li
    "Identify the <strong>Brønsted–Lowry acid</strong> (proton donor) and <strong>base</strong> (proton acceptor) in an equation, and the two <strong>conjugate acid–base pairs</strong>.": "在方程式中找出<strong>布忍斯特–勞里酸</strong>（質子給予體）和<strong>鹼</strong>（質子接受體），以及兩對<strong>共軛酸鹼對</strong>。",

    // Before you start > li
    "Convert between pH and [H<sup>+</sup>]: pH = −log[H<sup>+</sup>] and [H<sup>+</sup>] = 10<sup>−pH</sup>.": "在 pH 和 [H<sup>+</sup>] 之間換算：pH = −log[H<sup>+</sup>]，[H<sup>+</sup>] = 10<sup>−pH</sup>。",

    // Before you start > li
    "Use <span class=\"mono\"><i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup></span> at 298 K.": "在 298 K 使用 <span class=\"mono\"><i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup></span>。",

    // Before you start > li
    "Explain that a <strong>strong</strong> acid or base is fully ionized in water and a <strong>weak</strong> one is only partly ionized.": "解釋<strong>強</strong>酸或強鹼在水中完全電離，而<strong>弱</strong>酸或弱鹼只有部分電離。",

    // Before you start > li
    "Sketch the pH curve for a strong acid titrated with a strong base, with its equivalence point at pH 7.": "繪畫強酸被強鹼滴定的 pH 曲線，當量點在 pH 7。",

    // Before you start > p
    "The core page treats weak acids in words. This page puts numbers on them: how weak, what pH, and what happens to the pH during a titration. It then uses those ideas to explain indicators and buffers. You will also need equilibrium constants from Reactivity 2.3.": "核心頁面只用文字討論弱酸。本頁會用數字來表達：有多弱、pH 是多少，以及滴定時 pH 怎樣變化。然後用這些概念解釋指示劑和緩衝溶液。你還需要 Reactivity 2.3 的平衡常數。",

    // The pOH scale > data-toc attribute
    // The pOH scale > equation > dt
    // The pOH scale > figure label
    "pOH": "pOH",

    // The pOH scale > h2
    "The pOH scale": "pOH 標度",

    // The pOH scale > p
    "pH is a log scale for [H<sup>+</sup>]. The <dfn data-def=\"pOH = −log[OH⁻]. A log scale for the concentration of hydroxide ions.\">pOH</dfn> scale does the same job for hydroxide ions. It is handy whenever you start from a base, because you meet [OH<sup>−</sup>] first.": "pH 是 [H<sup>+</sup>] 的對數標度。<dfn data-def=\"pOH = −log[OH⁻]。氫氧離子濃度的對數標度。\">pOH <span class=\"en-term\">(pOH)</span></dfn> 標度對氫氧離子做同樣的事。由鹼開始計算時，它很方便，因為你首先得到的是 [OH<sup>−</sup>]。",

    // The pOH scale > data-def attribute
    "pOH = −log[OH⁻]. A log scale for the concentration of hydroxide ions.": "pOH = −log[OH⁻]。氫氧離子濃度的對數標度。",

    // The pOH scale > equation > maths line
    "pOH = −log<sub>10</sub>[OH<sup>−</sup>] and [OH<sup>−</sup>] = 10<sup>−pOH</sup>": "pOH = −log<sub>10</sub>[OH<sup>−</sup>] and [OH<sup>−</sup>] = 10<sup>−pOH</sup>",

    // The pOH scale > equation > dt
    "[OH<sup>−</sup>]": "[OH<sup>−</sup>]",

    // The pOH scale > equation > dd
    "concentration of hydroxide ions <span class=\"unit\">mol dm-3</span>": "氫氧離子的濃度 <span class=\"unit\">mol dm-3</span>",

    // The pOH scale > p
    "Take logs of <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> and change the signs. You get a simple sum that holds in every aqueous solution at 298 K:": "對 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> 取對數，再改變正負號。你會得到一條簡單的加法關係，在 298 K 的每一種水溶液中都成立：",

    // The pOH scale > equation > maths line
    "pH + pOH = 14.00 (at 298 K)": "pH + pOH = 14.00（在 298 K）",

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
    "−log[H<sup>+</sup>], no unit": "−log[H<sup>+</sup>]，沒有單位",

    // The pOH scale > equation > dd
    "−log[OH<sup>−</sup>], no unit": "−log[OH<sup>−</sup>]，沒有單位",

    // The pOH scale > p
    "A neutral solution has pH = pOH = 7.00. An acidic solution has pOH above 7. An alkaline solution has pOH below 7.": "中性溶液的 pH = pOH = 7.00。酸性溶液的 pOH 大於 7。鹼性溶液的 pOH 小於 7。",

    // The pOH scale > data booklet note > p
    "The data booklet gives pH = −log[H<sup>+</sup>], pOH = −log[OH<sup>−</sup>] and <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup> at 298 K. The value 14.00 is p<i>K</i><sub>w</sub> at 298 K. At other temperatures <i>K</i><sub>w</sub> changes, so the sum is not 14.": "數據手冊提供 pH = −log[H<sup>+</sup>]、pOH = −log[OH<sup>−</sup>]，以及 298 K 時的 <i>K</i><sub>w</sub> = 1.00 × 10<sup>−14</sup>。14.00 是 298 K 時 p<i>K</i><sub>w</sub> 的值。在其他溫度下 <i>K</i><sub>w</sub> 會改變，所以兩者之和不是 14。",

    // The pOH scale > aria-label attribute
    "Two aligned scales. The top scale is pH from 0 on the left to 14 on the right. The bottom scale is pOH from 14 on the left to 0 on the right. Any vertical line crosses both scales and the two numbers add up to 14. For example pH 3 lines up with pOH 11. Neutral, pH 7 and pOH 7, is in the middle.": "兩條對齊的標度。上方的標度是 pH，由左邊的 0 到右邊的 14。下方的標度是 pOH，由左邊的 14 到右邊的 0。任何一條垂直線都會穿過兩條標度，兩個數字加起來是 14。例如 pH 3 對着 pOH 11。中性（pH 7 和 pOH 7）在正中間。",

    // The pOH scale > figure label
    // The pH of salt solutions > table > td
    // The pH of salt solutions > figure label
    "acidic": "酸性",

    // The pOH scale > figure label
    "alkaline": "鹼性",

    // The pOH scale > figure label
    "pH 3 + pOH 11 = 14": "pH 3 + pOH 11 = 14",

    // The pOH scale > figure label
    "pH 10 + pOH 4 = 14": "pH 10 + pOH 4 = 14",

    // The pOH scale > figure label
    "neutral: pH = pOH = 7.00": "中性：pH = pOH = 7.00",

    // The pOH scale > figcaption
    "The pH and pOH scales run in opposite directions. Line up any vertical, and the two numbers add up to 14.00 (at 298 K).": "pH 標度和 pOH 標度的方向相反。任意畫一條垂直線，兩個數字加起來都是 14.00（在 298 K）。",

    // The pOH scale > worked example > data-kicker attribute
    "Worked example 1": "例題 1",

    // The pOH scale > worked example > h3
    "pOH and pH of a strong base": "強鹼的 pOH 和 pH",

    // The pOH scale > worked example > p
    "Calculate the pOH and the pH of 0.0250 mol dm<sup>−3</sup> sodium hydroxide at 298 K.": "計算 298 K 時 0.0250 mol dm<sup>−3</sup> 氫氧化鈉的 pOH 和 pH。",

    // The pOH scale > worked example > data-title attribute
    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // The pH of salt solutions > worked example > data-title attribute
    "Find [OH⁻]": "求 [OH⁻]",

    // The pOH scale > worked example > p
    "NaOH is a strong base: every formula unit gives one OH<sup>−</sup> ion.": "NaOH 是強鹼：每個化學式單位給出一個 OH<sup>−</sup> 離子。",

    // The pOH scale > worked example > data-title attribute
    "Find pOH": "求 pOH",

    // The pOH scale > worked example > p
    "pOH is minus the log of [OH<sup>−</sup>].": "pOH 是 [OH<sup>−</sup>] 的對數的負值。",

    // The pOH scale > worked example > maths line
    "pOH = −log(0.0250) = 1.602": "pOH = −log(0.0250) = 1.602",

    // The pOH scale > worked example > data-title attribute
    "Find pH": "求 pH",

    // The pOH scale > worked example > p
    "At 298 K, pH + pOH = 14.00. Give pH to 2 decimal places.": "在 298 K，pH + pOH = 14.00。pH 寫到小數點後 2 位。",

    // The pOH scale > worked example > p
    "pOH = 1.60, pH = 12.40": "pOH = 1.60, pH = 12.40",

    // The pOH scale > try it > p
    "A solution has [OH<sup>−</sup>] = 4.0 × 10<sup>−3</sup> mol dm<sup>−3</sup> at 298 K. Calculate its pH to 2 decimal places.": "某溶液在 298 K 時 [OH<sup>−</sup>] = 4.0 × 10<sup>−3</sup> mol dm<sup>−3</sup>。計算它的 pH，答案寫到小數點後 2 位。",

    // The pOH scale > try it > li
    "Start with pOH, because you are given [OH<sup>−</sup>].": "題目給出的是 [OH<sup>−</sup>]，所以先求 pOH。",

    // The pOH scale > try it > li
    "pOH = −log(4.0 × 10<sup>−3</sup>). Then subtract it from 14.00.": "pOH = −log(4.0 × 10<sup>−3</sup>)。然後用 14.00 減去它。",

    // The pOH scale > try it > maths line
    "pOH = −log(4.0 × 10<sup>−3</sup>) = 2.398": "pOH = −log(4.0 × 10<sup>−3</sup>) = 2.398",

    // The pOH scale > common mistake > p
    "Wrong idea: “pH = −log[OH<sup>−</sup>] for a base.” That number is the pOH. Students often stop there and report a pH of 1.60 for an alkali. Always ask whether your answer makes sense: an alkali has a pH above 7.": "錯誤想法：「鹼的 pH = −log[OH<sup>−</sup>]。」那個數是 pOH。同學常常算到這裏就停下來，報告鹼的 pH 是 1.60。要養成習慣問自己：答案合理嗎？鹼的 pH 應該高於 7。",

    // The pOH scale > data-title attribute
    "pOH: quick check": "pOH：快速小測",

    // Ka, Kb, pKa and pKb > data-toc attribute
    "Ka, Kb and weak acid pH": "Ka、Kb 和弱酸的 pH",

    // Ka, Kb, pKa and pKb > h2
    "K<sub>a</sub>, K<sub>b</sub>, pK<sub>a</sub> and pK<sub>b</sub>": "K<sub>a</sub>, K<sub>b</sub>, pK<sub>a</sub> and pK<sub>b</sub>",

    // Ka, Kb, pKa and pKb > p
    "“Weak” covers a wide range. Ethanoic acid and methanoic acid are both weak, but methanoic acid ionizes about ten times more. To compare them we need a number. Because a weak acid sets up an equilibrium, that number is an equilibrium constant.": "「弱」的範圍很闊。乙酸和甲酸都是弱酸，但甲酸的電離程度大約是乙酸的十倍。要比較它們，我們需要一個數值。弱酸會建立平衡，所以這個數值就是平衡常數。",

    // Ka, Kb, pKa and pKb > h3
    "Weak acids: K<sub>a</sub>": "弱酸：K<sub>a</sub>",

    // Ka, Kb, pKa and pKb > p
    "For a weak acid HA in water:": "對水中的弱酸 HA：",

    // Ka, Kb, pKa and pKb > p
    "<span class=\"chem\">HA(aq) &lt;=&gt; H+(aq) + A-(aq)</span>": "<span class=\"chem\">HA(aq) &lt;=&gt; H+(aq) + A-(aq)</span>",

    // Ka, Kb, pKa and pKb > equation > maths line
    "<i>K</i><sub>a</sub> = <span class=\"frac\"><span>[H<sup>+</sup>][A<sup>−</sup>]</span><span>[HA]</span></span> p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>": "<i>K</i><sub>a</sub> = <span class=\"frac\"><span>[H<sup>+</sup>][A<sup>−</sup>]</span><span>[HA]</span></span> p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>",

    // Ka, Kb, pKa and pKb > equation > dt
    // Ka × Kb = Kw for a conjugate pair > equation > dt
    "K<sub>a</sub>": "K<sub>a</sub>",

    // Ka, Kb, pKa and pKb > equation > dd
    "acid dissociation constant <span class=\"unit\">mol dm-3</span> (units usually left out)": "酸解離常數 <span class=\"unit\">mol dm-3</span>（單位通常省略）",

    // Ka, Kb, pKa and pKb > equation > dt
    "[H<sup>+</sup>], [A<sup>−</sup>], [HA]": "[H<sup>+</sup>], [A<sup>−</sup>], [HA]",

    // Ka, Kb, pKa and pKb > equation > dd
    "equilibrium concentrations <span class=\"unit\">mol dm-3</span>": "平衡濃度 <span class=\"unit\">mol dm-3</span>",

    // Ka, Kb, pKa and pKb > p
    "The <dfn data-def=\"The equilibrium constant for the ionization of a weak acid, HA ⇌ H⁺ + A⁻.\">acid dissociation constant</dfn>, <i>K</i><sub>a</sub>, is larger for a stronger acid, because more of it is ionized. p<i>K</i><sub>a</sub> runs the other way: the <strong>smaller</strong> the p<i>K</i><sub>a</sub>, the stronger the acid. A difference of 1 in p<i>K</i><sub>a</sub> is a factor of 10 in <i>K</i><sub>a</sub>.": "<dfn data-def=\"弱酸電離 HA ⇌ H⁺ + A⁻ 的平衡常數。\">酸解離常數 <span class=\"en-term\">(acid dissociation constant)</span></dfn> <i>K</i><sub>a</sub> 越大，酸越強，因為有更多酸被電離。p<i>K</i><sub>a</sub> 的方向剛好相反：p<i>K</i><sub>a</sub> <strong>越小</strong>，酸越強。p<i>K</i><sub>a</sub> 相差 1，<i>K</i><sub>a</sub> 就相差 10 倍。",

    // Ka, Kb, pKa and pKb > data-def attribute
    "The equilibrium constant for the ionization of a weak acid, HA ⇌ H⁺ + A⁻.": "弱酸電離 HA ⇌ H⁺ + A⁻ 的平衡常數。",

    // Ka, Kb, pKa and pKb > h3
    "Weak bases: K<sub>b</sub>": "弱鹼：K<sub>b</sub>",

    // Ka, Kb, pKa and pKb > p
    "A weak base B takes a proton from water:": "弱鹼 B 會從水中取得質子：",

    // Ka, Kb, pKa and pKb > p
    "<span class=\"chem\">B(aq) + H2O(l) &lt;=&gt; BH+(aq) + OH-(aq)</span>": "<span class=\"chem\">B(aq) + H2O(l) &lt;=&gt; BH+(aq) + OH-(aq)</span>",

    // Ka, Kb, pKa and pKb > equation > maths line
    "<i>K</i><sub>b</sub> = <span class=\"frac\"><span>[BH<sup>+</sup>][OH<sup>−</sup>]</span><span>[B]</span></span> p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>": "<i>K</i><sub>b</sub> = <span class=\"frac\"><span>[BH<sup>+</sup>][OH<sup>−</sup>]</span><span>[B]</span></span> p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>",

    // Ka, Kb, pKa and pKb > equation > dt
    // Ka × Kb = Kw for a conjugate pair > equation > dt
    "K<sub>b</sub>": "K<sub>b</sub>",

    // Ka, Kb, pKa and pKb > equation > dd
    "base dissociation constant <span class=\"unit\">mol dm-3</span>": "鹼解離常數 <span class=\"unit\">mol dm-3</span>",

    // Ka, Kb, pKa and pKb > equation > dt
    "[BH<sup>+</sup>], [OH<sup>−</sup>], [B]": "[BH<sup>+</sup>], [OH<sup>−</sup>], [B]",

    // Ka, Kb, pKa and pKb > p
    "Water is the solvent. Its concentration hardly changes, so it does not appear in either expression. Ammonia, <span class=\"chem\">NH3</span>, and amines such as methylamine, <span class=\"chem\">CH3NH2</span>, are the usual weak bases.": "水是溶劑。它的濃度幾乎不變，所以不出現在任何一個表達式中。氨 <span class=\"chem\">NH3</span> 和甲胺 <span class=\"chem\">CH3NH2</span> 這類胺是常見的弱鹼。",

    // Ka, Kb, pKa and pKb > key idea > p
    "Stronger acid: larger <i>K</i><sub>a</sub>, smaller p<i>K</i><sub>a</sub>. Stronger base: larger <i>K</i><sub>b</sub>, smaller p<i>K</i><sub>b</sub>. Convert every value to the same form before you compare.": "較強的酸：<i>K</i><sub>a</sub> 較大，p<i>K</i><sub>a</sub> 較小。較強的鹼：<i>K</i><sub>b</sub> 較大，p<i>K</i><sub>b</sub> 較小。比較之前，先把所有數值換成同一種形式。",

    // Ka, Kb, pKa and pKb > aria-label attribute
    "A number line of pKa values from 3 to 10. Methanoic acid, pKa 3.75, benzoic acid, 4.20, ethanoic acid, 4.76, and the ammonium ion, 9.25, are marked. The smaller the pKa, the stronger the acid. The conjugate base of each has pKb equal to 14.00 minus pKa: 10.25, 9.80, 9.24 and 4.75. A stronger acid has a weaker conjugate base.": "pKa 由 3 到 10 的數線。圖中標出甲酸的 pKa 3.75、苯甲酸 4.20、乙酸 4.76 和銨離子 9.25。pKa 越小，酸越強。各自共軛鹼的 pKb 等於 14.00 減去 pKa：10.25、9.80、9.24 和 4.75。較強的酸，共軛鹼較弱。",

    // Ka, Kb, pKa and pKb > figure label
    "methanoic acid": "甲酸",

    // Ka, Kb, pKa and pKb > figure label
    "conjugate base pKb 10.25": "共軛鹼 pKb 10.25",

    // Ka, Kb, pKa and pKb > figure label
    "benzoic acid": "苯甲酸",

    // Ka, Kb, pKa and pKb > figure label
    "conjugate base pKb 9.80": "共軛鹼 pKb 9.80",

    // Ka, Kb, pKa and pKb > figure label
    "ethanoic acid": "乙酸",

    // Ka, Kb, pKa and pKb > figure label
    "conjugate base pKb 9.24": "共軛鹼 pKb 9.24",

    // Ka, Kb, pKa and pKb > figure label
    "ammonium ion": "銨離子",

    // Ka, Kb, pKa and pKb > figure label
    "conjugate base pKb 4.75": "共軛鹼 pKb 4.75",

    // Ka, Kb, pKa and pKb > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "pKa of the acid": "酸的 pKa",

    // Ka, Kb, pKa and pKb > figure label
    "stronger acid, weaker conjugate base": "酸較強，共軛鹼較弱",

    // Ka, Kb, pKa and pKb > figcaption
    "Some p<i>K</i><sub>a</sub> values used on this page. Moving left, the acid is stronger and its conjugate base is weaker, because p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.": "本頁用到的一些 p<i>K</i><sub>a</sub> 值。向左移，酸較強，而它的共軛鹼較弱，因為 p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00。",

    // Ka, Kb, pKa and pKb > data booklet note > p
    "The data booklet lists p<i>K</i><sub>a</sub> values for some weak acids and p<i>K</i><sub>b</sub> values for some weak bases. You do not learn them. On this page the values are always given in the question. Ethanoic acid, for example, is used with p<i>K</i><sub>a</sub> = 4.76.": "數據手冊列出了一些弱酸的 p<i>K</i><sub>a</sub> 值和一些弱鹼的 p<i>K</i><sub>b</sub> 值。你不需要背誦。在本頁中，數值一律會在題目中給出。例如乙酸使用 p<i>K</i><sub>a</sub> = 4.76。",

    // Ka, Kb, pKa and pKb > h3
    "Calculating the pH of a weak acid": "計算弱酸的 pH",

    // Ka, Kb, pKa and pKb > p
    "You cannot use pH = −log(concentration) for a weak acid, because most of it is not ionized. Use <i>K</i><sub>a</sub> and two simplifications:": "弱酸不能用 pH = −log(濃度)，因為大部分酸都沒有電離。要使用 <i>K</i><sub>a</sub> 和兩個簡化：",

    // Ka, Kb, pKa and pKb > li
    "Each HA that ionizes makes one H<sup>+</sup> and one A<sup>−</sup>, so <span class=\"mono\">[H<sup>+</sup>] = [A<sup>−</sup>]</span>. (The H<sup>+</sup> from water is negligible.)": "每個電離的 HA 產生一個 H<sup>+</sup> 和一個 A<sup>−</sup>，所以 <span class=\"mono\">[H<sup>+</sup>] = [A<sup>−</sup>]</span>。（水產生的 H<sup>+</sup> 可忽略。）",

    // Ka, Kb, pKa and pKb > li
    "So little HA ionizes that <span class=\"mono\">[HA]<sub>equilibrium</sub> ≈ [HA]<sub>initial</sub></span>.": "電離的 HA 非常少，所以 <span class=\"mono\">[HA]<sub>equilibrium</sub> ≈ [HA]<sub>initial</sub></span>。",

    // Ka, Kb, pKa and pKb > p
    "Then <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA]<sub>initial</sub>, which you can solve with one square root. There is no need for a quadratic equation.": "於是 <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA]<sub>initial</sub>，只要開一次平方根就能解出。不需要用二次方程。",

    // Ka, Kb, pKa and pKb > worked example > data-kicker attribute
    "Worked example 2": "例題 2",

    // Ka, Kb, pKa and pKb > worked example > h3
    // widget string (assets/js/widgets-r3-1h.js)
    "pH of a weak acid": "弱酸的 pH",

    // Ka, Kb, pKa and pKb > worked example > p
    "Calculate the pH of 0.100 mol dm<sup>−3</sup> ethanoic acid, <span class=\"chem\">CH3COOH</span>. p<i>K</i><sub>a</sub> = 4.76.": "計算 0.100 mol dm<sup>−3</sup> 乙酸 <span class=\"chem\">CH3COOH</span> 的 pH。p<i>K</i><sub>a</sub> = 4.76。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Convert pKa to Ka": "把 pKa 換算成 Ka",

    // Ka, Kb, pKa and pKb > worked example > p
    "The expression needs <i>K</i><sub>a</sub>, not p<i>K</i><sub>a</sub>.": "表達式需要的是 <i>K</i><sub>a</sub>，不是 p<i>K</i><sub>a</sub>。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    "Write Ka with the approximations": "用近似寫出 Ka",

    // Ka, Kb, pKa and pKb > worked example > p
    "[H<sup>+</sup>] = [CH<sub>3</sub>COO<sup>−</sup>], and [CH<sub>3</sub>COOH] ≈ 0.100 mol dm<sup>−3</sup>.": "[H<sup>+</sup>] = [CH<sub>3</sub>COO<sup>−</sup>]，而 [CH<sub>3</sub>COOH] ≈ 0.100 mol dm<sup>−3</sup>。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    "Solve for [H⁺]": "解出 [H⁺]",

    // Ka, Kb, pKa and pKb > worked example > p
    "Multiply both sides by 0.100, then take the square root.": "兩邊乘以 0.100，再開平方根。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // The pH of a buffer > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Find the pH": "求 pH",

    // Ka, Kb, pKa and pKb > worked example > p
    "Round pH to 2 decimal places.": "pH 寫到小數點後 2 位。",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "pH = −log(1.318 × 10<sup>−3</sup>) = <b>2.88</b>": "pH = −log(1.318 × 10<sup>−3</sup>) = <b>2.88</b>",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Check the approximation": "檢查近似是否合理",

    // Ka, Kb, pKa and pKb > worked example > p
    "The approximation is good if only a small fraction of the acid has ionized.": "如果只有一小部分酸電離，近似就是合理的。",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "1.318 × 10<sup>−3</sup> ÷ 0.100 × 100 = 1.3 % ionized": "1.318 × 10<sup>−3</sup> ÷ 0.100 × 100 = 1.3 % 電離",

    // Ka, Kb, pKa and pKb > worked example > p
    "pH = 2.88. A strong acid of the same concentration has pH 1.00.": "pH = 2.88。同濃度強酸的 pH 是 1.00。",

    // Ka, Kb, pKa and pKb > worked example > data-kicker attribute
    "Worked example 3": "例題 3",

    // Ka, Kb, pKa and pKb > worked example > h3
    "K<sub>a</sub> from a measured pH": "由量度得來的 pH 求 K<sub>a</sub>",

    // Ka, Kb, pKa and pKb > worked example > p
    "A 0.0500 mol dm<sup>−3</sup> solution of a weak acid HA has pH 3.12. Calculate <i>K</i><sub>a</sub> and p<i>K</i><sub>a</sub>.": "0.0500 mol dm<sup>−3</sup> 的弱酸 HA 溶液，pH 為 3.12。計算 <i>K</i><sub>a</sub> 和 p<i>K</i><sub>a</sub>。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    "Find [H⁺]": "求 [H⁺]",

    // Ka, Kb, pKa and pKb > worked example > p
    "Reverse the pH definition.": "把 pH 的定義倒轉過來用。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Substitute into Ka": "代入 Ka",

    // Ka, Kb, pKa and pKb > worked example > p
    "[HA] ≈ 0.0500 mol dm<sup>−3</sup>, because only 1.5 % has ionized.": "[HA] ≈ 0.0500 mol dm<sup>−3</sup>，因為只有 1.5 % 電離。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    "Find pKa": "求 pKa",

    // Ka, Kb, pKa and pKb > worked example > p
    "p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>.": "p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>。",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "p<i>K</i><sub>a</sub> = −log(1.15 × 10<sup>−5</sup>) = <b>4.94</b>": "p<i>K</i><sub>a</sub> = −log(1.15 × 10<sup>−5</sup>) = <b>4.94</b>",

    // Ka, Kb, pKa and pKb > worked example > p
    "<i>K</i><sub>a</sub> = 1.15 × 10<sup>−5</sup>, p<i>K</i><sub>a</sub> = 4.94": "<i>K</i><sub>a</sub> = 1.15 × 10<sup>−5</sup>, p<i>K</i><sub>a</sub> = 4.94",

    // Ka, Kb, pKa and pKb > h3
    "Calculating the pH of a weak base": "計算弱鹼的 pH",

    // Ka, Kb, pKa and pKb > p
    "The method is the same, with <i>K</i><sub>b</sub> and [OH<sup>−</sup>] in place of <i>K</i><sub>a</sub> and [H<sup>+</sup>]. It takes one extra step at the end: pOH to pH.": "方法相同，只是用 <i>K</i><sub>b</sub> 和 [OH<sup>−</sup>] 代替 <i>K</i><sub>a</sub> 和 [H<sup>+</sup>]。最後要多做一步：由 pOH 換成 pH。",

    // Ka, Kb, pKa and pKb > worked example > data-kicker attribute
    "Worked example 4": "例題 4",

    // Ka, Kb, pKa and pKb > worked example > h3
    // widget string (assets/js/widgets-r3-1h.js)
    "pH of a weak base": "弱鹼的 pH",

    // Ka, Kb, pKa and pKb > worked example > p
    "Calculate the pH of 0.200 mol dm<sup>−3</sup> aqueous ammonia at 298 K. p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75.": "計算 298 K 時 0.200 mol dm<sup>−3</sup> 氨水的 pH。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Convert pKb to Kb": "把 pKb 換算成 Kb",

    // Ka, Kb, pKa and pKb > worked example > p
    "Same conversion as for an acid.": "換算方法和酸相同。",

    // Ka, Kb, pKa and pKb > worked example > p
    "[NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>] and [NH<sub>3</sub>] ≈ 0.200 mol dm<sup>−3</sup>.": "[NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>]，而 [NH<sub>3</sub>] ≈ 0.200 mol dm<sup>−3</sup>。",

    // Ka, Kb, pKa and pKb > worked example > data-title attribute
    // The pH of salt solutions > worked example > data-title attribute
    "pOH, then pH": "先求 pOH，再求 pH",

    // Ka, Kb, pKa and pKb > worked example > p
    "pH + pOH = 14.00 at 298 K.": "在 298 K，pH + pOH = 14.00。",

    // Ka, Kb, pKa and pKb > worked example > maths line
    "pOH = −log(1.886 × 10<sup>−3</sup>) = 2.724": "pOH = −log(1.886 × 10<sup>−3</sup>) = 2.724",

    // Ka, Kb, pKa and pKb > worked example > p
    "pH = 11.28": "pH = 11.28",

    // Ka, Kb, pKa and pKb > widget > data-title attribute
    "Weak acid and weak base calculator": "弱酸和弱鹼計算器",

    // Ka, Kb, pKa and pKb > widget > data-kicker attribute
    "Step by step": "逐步進行",

    // Ka, Kb, pKa and pKb > widget > figcaption
    "Choose the calculation, the concentration and the p<i>K</i> value, then reveal the working one step at a time. The last step checks the approximation: the readout compares your answer with the exact value. You are not expected to calculate the exact value.": "選擇計算類型、濃度和 p<i>K</i> 值，然後一步一步展示計算過程。最後一步會檢查近似：讀數會把你的答案和精確值比較。你不需要計算精確值。",

    // Ka, Kb, pKa and pKb > try it > p
    "Calculate the pH of 0.0400 mol dm<sup>−3</sup> benzoic acid, <span class=\"chem\">C6H5COOH</span>. p<i>K</i><sub>a</sub> = 4.20. Give the pH to 2 decimal places.": "計算 0.0400 mol dm<sup>−3</sup> 苯甲酸 <span class=\"chem\">C6H5COOH</span> 的 pH。p<i>K</i><sub>a</sub> = 4.20。pH 寫到小數點後 2 位。",

    // Ka, Kb, pKa and pKb > try it > li
    "<i>K</i><sub>a</sub> = 10<sup>−4.20</sup>. Assume [H<sup>+</sup>] = [C<sub>6</sub>H<sub>5</sub>COO<sup>−</sup>] and [C<sub>6</sub>H<sub>5</sub>COOH] ≈ 0.0400.": "<i>K</i><sub>a</sub> = 10<sup>−4.20</sup>。假設 [H<sup>+</sup>] = [C<sub>6</sub>H<sub>5</sub>COO<sup>−</sup>]，而 [C<sub>6</sub>H<sub>5</sub>COOH] ≈ 0.0400。",

    // Ka, Kb, pKa and pKb > try it > maths line
    "pH = −log(1.589 × 10<sup>−3</sup>) = <b>2.80</b>": "pH = −log(1.589 × 10<sup>−3</sup>) = <b>2.80</b>",

    // Ka, Kb, pKa and pKb > common mistake > p
    "Three slips cost most marks here. Using the initial concentration as [H<sup>+</sup>] (that treats the acid as strong). Forgetting to square [H<sup>+</sup>]. Using <i>K</i><sub>a</sub> where the question gives a base and <i>K</i><sub>b</sub>.": "這裏有三個失誤最常令人失分。一是用起始濃度作為 [H<sup>+</sup>]（這等於把酸當作強酸）。二是忘記把 [H<sup>+</sup>] 平方。三是題目給出的是鹼，卻用了 <i>K</i><sub>a</sub> 而不是 <i>K</i><sub>b</sub>。",

    // Ka, Kb, pKa and pKb > exam tip (shown in English + translation) > p
    "Weak-acid calculations usually earn one mark for [H<sup>+</sup>] (or [OH<sup>−</sup>]), one for the expression with values substituted, and one for the answer, with pH to 2 decimal places. If asked for an assumption, state it in words: “the ionization of the acid is negligible, so [HA]<sub>eqm</sub> ≈ [HA]<sub>initial</sub>”, or “[H<sup>+</sup>] = [A<sup>−</sup>]”.": "弱酸的計算通常有一分給 [H<sup>+</sup>]（或 [OH<sup>−</sup>]），一分給代入數值的表達式，一分給答案（pH 要寫到小數點後 2 位）。如果題目要求寫出假設，要用文字說明：「酸的電離程度可忽略，所以 [HA]<sub>eqm</sub> ≈ [HA]<sub>initial</sub>」，或「[H<sup>+</sup>] = [A<sup>−</sup>]」。",

    // Ka, Kb, pKa and pKb > not needed for IB > p
    "You do not need to solve the quadratic equation for an exact weak-acid pH. The approximation is expected. You also do not need <i>K</i><sub>a</sub> values for the second or third ionization of polyprotic acids.": "要求弱酸的精確 pH 時，你不需要解二次方程。考試預期你使用近似。你也不需要多元酸第二次或第三次電離的 <i>K</i><sub>a</sub> 值。",

    // Ka, Kb, pKa and pKb > data-title attribute
    "Ka and weak acid pH: quick check": "Ka 和弱酸的 pH：快速小測",

    // Ka × Kb = Kw for a conjugate pair > data-toc attribute
    "Ka × Kb = Kw": "Ka × Kb = Kw",

    // Ka × Kb = Kw for a conjugate pair > h2
    "K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub> for a conjugate pair": "一對共軛酸鹼：K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub>",

    // Ka × Kb = Kw for a conjugate pair > p
    "Every weak acid HA has a conjugate base A<sup>−</sup>, and A<sup>−</sup> is itself a weak base. Its two equilibria are linked. Multiply their expressions and almost everything cancels:": "每種弱酸 HA 都有共軛鹼 A<sup>−</sup>，而 A<sup>−</sup> 本身是弱鹼。這兩個平衡互相關連。把兩個表達式相乘，差不多所有項都會約去：",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "of the acid in the pair": "這對酸鹼中酸的",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "of its conjugate base": "其共軛鹼的",

    // Ka × Kb = Kw for a conjugate pair > equation > dt
    "K<sub>w</sub>": "K<sub>w</sub>",

    // Ka × Kb = Kw for a conjugate pair > equation > dd
    "1.00 × 10<sup>−14</sup> at 298 K": "298 K 時為 1.00 × 10<sup>−14</sup>",

    // Ka × Kb = Kw for a conjugate pair > key idea > p
    "The stronger the acid, the weaker its conjugate base, and the other way round. Ethanoic acid (p<i>K</i><sub>a</sub> 4.76) has a conjugate base with p<i>K</i><sub>b</sub> = 9.24. Ammonia (p<i>K</i><sub>b</sub> 4.75) has a conjugate acid, NH<sub>4</sub><sup>+</sup>, with p<i>K</i><sub>a</sub> = 9.25.": "酸越強，它的共軛鹼越弱；反之亦然。乙酸（p<i>K</i><sub>a</sub> 4.76）的共軛鹼 p<i>K</i><sub>b</sub> = 9.24。氨（p<i>K</i><sub>b</sub> 4.75）的共軛酸 NH<sub>4</sub><sup>+</sup> 的 p<i>K</i><sub>a</sub> = 9.25。",

    // Ka × Kb = Kw for a conjugate pair > p
    "This is why the conjugate base of a strong acid, such as Cl<sup>−</sup> or NO<sub>3</sub><sup>−</sup>, has no measurable basic strength in water. It also tells you that the anion of a weak acid, such as CH<sub>3</sub>COO<sup>−</sup>, is a weak base. The next section uses this.": "這就是為甚麼強酸的共軛鹼，例如 Cl<sup>−</sup> 或 NO<sub>3</sub><sup>−</sup>，在水中沒有可量度的鹼性。它也說明，弱酸的陰離子（例如 CH<sub>3</sub>COO<sup>−</sup>）是弱鹼。下一節會用到這一點。",

    // Ka × Kb = Kw for a conjugate pair > try it > data-label attribute
    "Ka of CH3NH3+": "CH3NH3+ 的 Ka",

    // Ka × Kb = Kw for a conjugate pair > try it > p
    "Methylamine, <span class=\"chem\">CH3NH2</span>, has p<i>K</i><sub>b</sub> = 3.34. Calculate <i>K</i><sub>a</sub> of its conjugate acid, <span class=\"chem\">CH3NH3+</span>, at 298 K.": "甲胺 <span class=\"chem\">CH3NH2</span> 的 p<i>K</i><sub>b</sub> = 3.34。計算它的共軛酸 <span class=\"chem\">CH3NH3+</span> 在 298 K 的 <i>K</i><sub>a</sub>。",

    // Ka × Kb = Kw for a conjugate pair > try it > li
    "Find p<i>K</i><sub>a</sub> first: p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.": "先求 p<i>K</i><sub>a</sub>：p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00。",

    // Ka × Kb = Kw for a conjugate pair > try it > li
    "<i>K</i><sub>a</sub> = 10<sup>−10.66</sup>.": "<i>K</i><sub>a</sub> = 10<sup>−10.66</sup>.",

    // Ka × Kb = Kw for a conjugate pair > data-title attribute
    "Conjugate pairs: quick check": "共軛酸鹼對：快速小測",

    // The pH of salt solutions > data-toc attribute
    "pH of salt solutions": "鹽溶液的 pH",

    // The pH of salt solutions > h2
    "The pH of salt solutions": "鹽溶液的 pH",

    // The pH of salt solutions > p
    "A salt is not always neutral. Dissolve sodium ethanoate and the pH is about 9. Dissolve ammonium chloride and it is about 5. The reason is that some ions react with water. This is called <dfn data-def=\"Reaction of an ion of a salt with water, producing H₃O⁺ or OH⁻ and changing the pH.\">salt hydrolysis</dfn>.": "鹽不一定是中性的。把乙酸鈉溶於水，pH 約為 9。把氯化銨溶於水，pH 約為 5。原因是有些離子會和水反應。這稱為<dfn data-def=\"鹽的離子與水反應，產生 H₃O⁺ 或 OH⁻，令 pH 改變。\">鹽的水解 <span class=\"en-term\">(salt hydrolysis)</span></dfn>。",

    // The pH of salt solutions > data-def attribute
    "Reaction of an ion of a salt with water, producing H₃O⁺ or OH⁻ and changing the pH.": "鹽的離子與水反應，產生 H₃O⁺ 或 OH⁻，令 pH 改變。",

    // The pH of salt solutions > p
    "Look at each ion and ask which acid or base it came from:": "逐個離子看，問它來自哪一種酸或鹼：",

    // The pH of salt solutions > li
    "The ion from a <strong>strong</strong> acid or base (Na<sup>+</sup>, K<sup>+</sup>, Cl<sup>−</sup>, NO<sub>3</sub><sup>−</sup>, SO<sub>4</sub><sup>2−</sup>) does not react with water. It has no effect on the pH.": "來自<strong>強</strong>酸或強鹼的離子（Na<sup>+</sup>、K<sup>+</sup>、Cl<sup>−</sup>、NO<sub>3</sub><sup>−</sup>、SO<sub>4</sub><sup>2−</sup>）不會和水反應，對 pH 沒有影響。",

    // The pH of salt solutions > li
    "The anion of a <strong>weak acid</strong> is a weak base. It accepts a proton from water and makes OH<sup>−</sup>. The solution is basic.": "<strong>弱酸</strong>的陰離子是弱鹼。它從水中接受質子，產生 OH<sup>−</sup>。溶液呈鹼性。",

    // The pH of salt solutions > li
    "The cation of a <strong>weak base</strong> is a weak acid. It donates a proton to water and makes H<sub>3</sub>O<sup>+</sup>. The solution is acidic.": "<strong>弱鹼</strong>的陽離子是弱酸。它把質子給予水，產生 H<sub>3</sub>O<sup>+</sup>。溶液呈酸性。",

    // The pH of salt solutions > table > caption
    "Hydrolysis of the ions you need to know": "你需要認識的離子的水解",

    // The pH of salt solutions > table > th
    "Ion": "離子",

    // The pH of salt solutions > table > th
    "Hydrolysis equation": "水解方程式",

    // The pH of salt solutions > table > th
    "Effect": "影響",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">NH4+</span>": "<span class=\"chem\">NH4+</span>",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">NH4+(aq) + H2O(l) &lt;=&gt; NH3(aq) + H3O+(aq)</span>": "<span class=\"chem\">NH4+(aq) + H2O(l) &lt;=&gt; NH3(aq) + H3O+(aq)</span>",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">RCOO-</span>, e.g. <span class=\"chem\">CH3COO-</span>": "<span class=\"chem\">RCOO-</span>，例如 <span class=\"chem\">CH3COO-</span>",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">CH3COO-(aq) + H2O(l) &lt;=&gt; CH3COOH(aq) + OH-(aq)</span>": "<span class=\"chem\">CH3COO-(aq) + H2O(l) &lt;=&gt; CH3COOH(aq) + OH-(aq)</span>",

    // The pH of salt solutions > table > td
    // The pH of salt solutions > figure label
    "basic": "鹼性",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">CO3^2-</span>": "<span class=\"chem\">CO3^2-</span>",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">CO3^2-(aq) + H2O(l) &lt;=&gt; HCO3-(aq) + OH-(aq)</span>": "<span class=\"chem\">CO3^2-(aq) + H2O(l) &lt;=&gt; HCO3-(aq) + OH-(aq)</span>",

    // The pH of salt solutions > table > th
    "<span class=\"chem\">HCO3-</span>": "<span class=\"chem\">HCO3-</span>",

    // The pH of salt solutions > table > td
    "<span class=\"chem\">HCO3-(aq) + H2O(l) &lt;=&gt; H2CO3(aq) + OH-(aq)</span>": "<span class=\"chem\">HCO3-(aq) + H2O(l) &lt;=&gt; H2CO3(aq) + OH-(aq)</span>",

    // The pH of salt solutions > table > td
    "weakly basic": "弱鹼性",

    // The pH of salt solutions > p
    "Hydrogencarbonate is amphiprotic: it could also lose a proton. In water it acts more strongly as a base than as an acid, so sodium hydrogencarbonate solution is weakly basic (pH about 8).": "碳酸氫根離子是兩性物質 (amphiprotic)：它也可以失去質子。在水中，它作為鹼的傾向比作為酸強，所以碳酸氫鈉溶液呈弱鹼性（pH 約為 8）。",

    // The pH of salt solutions > aria-label attribute
    "A two by two grid for the pH of a salt solution. Rows: the acid the salt came from is strong or weak. Columns: the base it came from is strong or weak. Strong acid with strong base, such as NaCl: neutral. Weak acid with strong base, such as CH3COONa: basic, because the anion takes H plus from water and makes OH minus. Strong acid with weak base, such as NH4Cl: acidic, because the cation gives H plus to water. Weak acid with weak base, such as ammonium ethanoate: depends on comparing Ka of the cation with Kb of the anion.": "用來判斷鹽溶液 pH 的 2 × 2 表格。行：鹽所來自的酸是強還是弱。列：鹽所來自的鹼是強還是弱。強酸配強鹼，例如 NaCl：中性。弱酸配強鹼，例如 CH3COONa：鹼性，因為陰離子從水中取得 H 正離子，產生 OH 負離子。強酸配弱鹼，例如 NH4Cl：酸性，因為陽離子把 H 正離子給予水。弱酸配弱鹼，例如乙酸銨：要比較陽離子的 Ka 和陰離子的 Kb。",

    // The pH of salt solutions > figure label
    "base is strong": "鹼是強鹼",

    // The pH of salt solutions > figure label
    "base is weak": "鹼是弱鹼",

    // The pH of salt solutions > figure label
    "acid is strong": "酸是強酸",

    // The pH of salt solutions > figure label
    "acid is weak": "酸是弱酸",

    // The pH of salt solutions > figure label
    "(HCl, HNO₃)": "(HCl, HNO₃)",

    // The pH of salt solutions > figure label
    "(CH₃COOH)": "(CH₃COOH)",

    // The pH of salt solutions > figure label
    "neutral": "中性",

    // The pH of salt solutions > figure label
    "no ion reacts": "沒有離子反應",

    // The pH of salt solutions > figure label
    "NH₄⁺ gives H⁺": "NH₄⁺ 給出 H⁺",

    // The pH of salt solutions > figure label
    "CH₃COO⁻ takes H⁺": "CH₃COO⁻ 取得 H⁺",

    // The pH of salt solutions > figure label
    "compare": "比較",

    // The pH of salt solutions > figure label
    "Ka of cation": "陽離子的 Ka",

    // The pH of salt solutions > figure label
    "vs Kb of anion": "與陰離子的 Kb",

    // The pH of salt solutions > figcaption
    "The pH of a salt solution depends on which acid and which base the salt came from. Read the row and the column.": "鹽溶液的 pH，取決於鹽來自哪一種酸和哪一種鹼。看行和列就知道。",

    // The pH of salt solutions > key idea > p
    "Strong acid + strong base salt: neutral (NaCl). Weak acid + strong base salt: basic (CH<sub>3</sub>COONa, Na<sub>2</sub>CO<sub>3</sub>). Strong acid + weak base salt: acidic (NH<sub>4</sub>Cl). Weak acid + weak base salt: compare <i>K</i><sub>a</sub> of the cation with <i>K</i><sub>b</sub> of the anion (ammonium ethanoate is close to neutral, because 9.25 and 9.24 are almost equal).": "強酸 + 強鹼的鹽：中性（NaCl）。弱酸 + 強鹼的鹽：鹼性（CH<sub>3</sub>COONa、Na<sub>2</sub>CO<sub>3</sub>）。強酸 + 弱鹼的鹽：酸性（NH<sub>4</sub>Cl）。弱酸 + 弱鹼的鹽：比較陽離子的 <i>K</i><sub>a</sub> 和陰離子的 <i>K</i><sub>b</sub>（乙酸銨接近中性，因為 9.25 和 9.24 幾乎相等）。",

    // The pH of salt solutions > common mistake > p
    "Two common slips: leaving water out of the hydrolysis equation, and writing H<sup>+</sup> as a product for a carbonate or ethanoate. A basic ion takes a proton <em>from</em> water, so the product is OH<sup>−</sup>.": "兩個常見失誤：水解方程式中漏掉水，以及把碳酸根或乙酸根的產物寫成 H<sup>+</sup>。鹼性離子是<em>從</em>水中取得質子，所以產物是 OH<sup>−</sup>。",

    // The pH of salt solutions > p
    "You can also put a number on the pH of a salt solution. It is the weak acid or weak base method again, with <i>K</i> from <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>. This is useful because it is the pH at the equivalence point of a titration.": "你也可以為鹽溶液的 pH 算出數值。方法就是再用一次弱酸或弱鹼的方法，其中的 <i>K</i> 由 <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> 求得。這很有用，因為它就是滴定當量點的 pH。",

    // The pH of salt solutions > worked example > data-kicker attribute
    "Worked example 5": "例題 5",

    // The pH of salt solutions > worked example > h3
    "pH of a salt of a weak acid": "弱酸的鹽的 pH",

    // The pH of salt solutions > worked example > p
    "Calculate the pH of 0.100 mol dm<sup>−3</sup> sodium ethanoate at 298 K. p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76.": "計算 298 K 時 0.100 mol dm<sup>−3</sup> 乙酸鈉的 pH。p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76。",

    // The pH of salt solutions > worked example > data-title attribute
    "Identify the active ion": "找出起作用的離子",

    // The pH of salt solutions > worked example > p
    "Na<sup>+</sup> does nothing. CH<sub>3</sub>COO<sup>−</sup> is a weak base.": "Na<sup>+</sup> 不起作用。CH<sub>3</sub>COO<sup>−</sup> 是弱鹼。",

    // The pH of salt solutions > worked example > data-title attribute
    "Find Kb of the ion": "求該離子的 Kb",

    // The pH of salt solutions > worked example > p
    "p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for the conjugate pair.": "對這對共軛酸鹼，p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00。",

    // The pH of salt solutions > worked example > maths line
    "p<i>K</i><sub>b</sub> = 14.00 − 4.76 = 9.24, so <i>K</i><sub>b</sub> = 5.754 × 10<sup>−10</sup>": "p<i>K</i><sub>b</sub> = 14.00 − 4.76 = 9.24，所以 <i>K</i><sub>b</sub> = 5.754 × 10<sup>−10</sup>",

    // The pH of salt solutions > worked example > p
    "Same approximations as for any weak base.": "和任何弱鹼一樣，使用相同的近似。",

    // The pH of salt solutions > worked example > p
    "pH + pOH = 14.00.": "pH + pOH = 14.00。",

    // The pH of salt solutions > worked example > maths line
    "pOH = 5.12, so pH = 14.00 − 5.12 = <b>8.88</b>": "pOH = 5.12，所以 pH = 14.00 − 5.12 = <b>8.88</b>",

    // The pH of salt solutions > worked example > p
    "pH = 8.88: basic, as predicted.": "pH = 8.88：鹼性，與預測相符。",

    // The pH of salt solutions > try it > p
    "Calculate the pH of 0.0500 mol dm<sup>−3</sup> sodium methanoate, <span class=\"chem\">HCOONa</span>, at 298 K. p<i>K</i><sub>a</sub>(<span class=\"chem\">HCOOH</span>) = 3.75.": "計算 298 K 時 0.0500 mol dm<sup>−3</sup> 甲酸鈉 <span class=\"chem\">HCOONa</span> 的 pH。p<i>K</i><sub>a</sub>(<span class=\"chem\">HCOOH</span>) = 3.75。",

    // The pH of salt solutions > try it > li
    "HCOO<sup>−</sup> is a weak base. Its p<i>K</i><sub>b</sub> is 14.00 − 3.75.": "HCOO<sup>−</sup> 是弱鹼。它的 p<i>K</i><sub>b</sub> 是 14.00 − 3.75。",

    // The pH of salt solutions > try it > li
    "[OH<sup>−</sup>] = √(10<sup>−10.25</sup> × 0.0500). Then pOH, then pH.": "[OH<sup>−</sup>] = √(10<sup>−10.25</sup> × 0.0500)。然後求 pOH，再求 pH。",

    // The pH of salt solutions > try it > maths line
    "pOH = 5.78, pH = <b>8.22</b>": "pOH = 5.78, pH = <b>8.22</b>",

    // The pH of salt solutions > not needed for IB > p
    "The acidity of hydrated metal ions, such as [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> or Al<sup>3+</sup>(aq), is not required. Only the ions in the table above are expected.": "水合金屬離子的酸性，例如 [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> 或 Al<sup>3+</sup>(aq)，不在要求之內。只需要認識上表中的離子。",

    // The pH of salt solutions > data-title attribute
    "Salt solutions: quick check": "鹽溶液：快速小測",

    // pH curves for all four combinations > data-toc attribute
    "pH curves": "pH 曲線",

    // pH curves for all four combinations > h2
    "pH curves for all four combinations": "四種組合的 pH 曲線",

    // pH curves for all four combinations > p
    "At SL you met one pH curve: a strong acid with a strong base. Now the acid, the base or both can be weak. Each combination gives a curve with its own shape, and you should be able to tell them apart at a glance.": "在 SL 你學過一條 pH 曲線：強酸和強鹼。現在酸、鹼或兩者都可以是弱的。每種組合的曲線都有自己的形狀，你要能一眼分辨它們。",

    // pH curves for all four combinations > h3
    "Five features to read from any curve": "從任何曲線都要讀出的五個特徵",

    // pH curves for all four combinations > li
    "<strong>Initial pH.</strong> About 1 for 0.1 mol dm<sup>−3</sup> strong acid, about 3 for a weak acid; about 13 for a strong base, about 11 for a weak base.": "<strong>起始 pH。</strong>0.1 mol dm<sup>−3</sup> 強酸約為 1，弱酸約為 3；強鹼約為 13，弱鹼約為 11。",

    // pH curves for all four combinations > li
    "<strong>Equivalence point.</strong> The middle of the steep section. Its volume follows from the stoichiometry. Its pH is the pH of the salt solution: 7 for strong + strong, above 7 if the acid is weak, below 7 if the base is weak.": "<strong>當量點。</strong>陡峭部分的中間。它的體積可由化學計量關係得出。它的 pH 就是該鹽溶液的 pH：強 + 強是 7；如果酸是弱酸，則高於 7；如果鹼是弱鹼，則低於 7。",

    // pH curves for all four combinations > li
    "<strong>Steep section.</strong> Long for strong + strong, shorter if one partner is weak, and missing for weak + weak.": "<strong>陡峭部分。</strong>強 + 強的最長；其中一方是弱的就較短；弱 + 弱則沒有。",

    // pH curves for all four combinations > li
    "<strong>Buffer region.</strong> When a weak acid is in the flask, the early part of the curve is almost flat. Both HA and A<sup>−</sup> are present, so the mixture is a buffer.": "<strong>緩衝區。</strong>錐形瓶中有弱酸時，曲線的前段近乎水平。HA 和 A<sup>−</sup> 同時存在，所以混合物是緩衝溶液。",

    // pH curves for all four combinations > li
    "<strong>Half-equivalence point.</strong> Halfway to equivalence, half of the weak acid has become A<sup>−</sup>. So [HA] = [A<sup>−</sup>], and the <i>K</i><sub>a</sub> expression gives <span class=\"mono\"><i>K</i><sub>a</sub> = [H<sup>+</sup>]</span>, that is <strong>pH = p<i>K</i><sub>a</sub></strong>. For a weak base in the flask, <strong>pOH = p<i>K</i><sub>b</sub></strong> at half-equivalence.": "<strong>半當量點。</strong>到達當量點的一半時，一半的弱酸已變成 A<sup>−</sup>。所以 [HA] = [A<sup>−</sup>]，而 <i>K</i><sub>a</sub> 表達式給出 <span class=\"mono\"><i>K</i><sub>a</sub> = [H<sup>+</sup>]</span>，即 <strong>pH = p<i>K</i><sub>a</sub></strong>。如果錐形瓶中是弱鹼，在半當量點 <strong>pOH = p<i>K</i><sub>b</sub></strong>。",

    // pH curves for all four combinations > widget > data-title attribute
    "pH curve explorer": "pH 曲線探究器",

    // pH curves for all four combinations > widget > figcaption
    "25.0 cm<sup>3</sup> is in the flask. Choose the combination, which solution is in the burette, the concentrations and the p<i>K</i> values. The curve is calculated exactly. The shaded band is the buffer region. Pick an indicator to see where its colour changes, which is used in the indicator sections below.": "錐形瓶中有 25.0 cm<sup>3</sup>。選擇組合、滴定管中的溶液、濃度和 p<i>K</i> 值。曲線是精確計算的。陰影帶是緩衝區。選一種指示劑，就能看到它在哪裏變色；下面講指示劑的幾節會用到這一點。",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a strong acid with a strong base. It starts at pH 1.00, rises slowly, rises steeply through the equivalence point at 25 cubic centimetres and pH 7.00, then levels off near pH 12.5.": "強酸與強鹼的曲線。曲線從 pH 1.00 開始，緩慢上升，在 25 立方厘米、pH 7.00 的當量點急劇上升，然後在 pH 12.5 附近趨於平坦。",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "strong acid + strong base": "強酸 + 強鹼",

    // pH curves for all four combinations > figure label
    "volume of base added / cm³": "加入的鹼的體積 / cm³",

    // pH curves for all four combinations > figure label
    "start 1.0": "起點 1.0",

    // pH curves for all four combinations > figure label
    "equivalence 7.0": "當量點 7.0",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a weak acid with a strong base. It starts near pH 2.9, has a buffer region before equivalence where pH equals pKa, 4.76, at half equivalence, and equivalence is at 25 cubic centimetres and pH 8.73, above 7.": "弱酸與強鹼的曲線。曲線從 pH 2.9 附近開始，當量點之前有緩衝區，在半當量點 pH 等於 pKa，即 4.76；當量點在 25 立方厘米、pH 8.73，高於 7。",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "weak acid + strong base": "弱酸 + 強鹼",

    // pH curves for all four combinations > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "buffer region": "緩衝區",

    // pH curves for all four combinations > figure label
    "start 2.9": "起點 2.9",

    // pH curves for all four combinations > figure label
    "pH = pKa = 4.76": "pH = pKa = 4.76",

    // pH curves for all four combinations > figure label
    "equivalence 8.7": "當量點 8.7",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a strong acid with a weak base. It starts at pH 1.00, equivalence is at 25 cubic centimetres and pH 5.28, below 7, and after equivalence there is a buffer region of excess weak base and its conjugate acid.": "強酸與弱鹼的曲線。曲線從 pH 1.00 開始，當量點在 25 立方厘米、pH 5.28，低於 7；當量點之後有一個緩衝區，由過量的弱鹼及其共軛酸組成。",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "strong acid + weak base": "強酸 + 弱鹼",

    // pH curves for all four combinations > figure label
    "equivalence 5.3": "當量點 5.3",

    // pH curves for all four combinations > figure label
    "pH = pKa of NH₄⁺, 9.25": "pH = NH₄⁺ 的 pKa，9.25",

    // pH curves for all four combinations > aria-label attribute
    "Curve for a weak acid with a weak base. It starts near pH 2.9 and rises gradually with no steep section; the pH at the equivalence point is about 7.": "弱酸與弱鹼的曲線。曲線從 pH 2.9 附近開始，逐漸上升，沒有陡峭部分；當量點的 pH 約為 7。",

    // pH curves for all four combinations > figure label
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "weak acid + weak base": "弱酸 + 弱鹼",

    // pH curves for all four combinations > figure label
    "equivalence about 7": "當量點約 7",

    // pH curves for all four combinations > figcaption
    "The four curves, drawn for 0.100 mol dm<sup>−3</sup> solutions with the base added to 25.0 cm<sup>3</sup> of acid. Filled points are landmarks you can read; the shaded band is a buffer region. Calculated exactly, with p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76 and p<i>K</i><sub>b</sub>(NH<sub>3</sub>) = 4.75.": "四條曲線，皆為 0.100 mol dm<sup>−3</sup> 的溶液，把鹼加入 25.0 cm<sup>3</sup> 的酸中。實心點是你可以讀取的標誌點；陰影帶是緩衝區。曲線是精確計算的，使用 p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76 和 p<i>K</i><sub>b</sub>(NH<sub>3</sub>) = 4.75。",

    // pH curves for all four combinations > table > caption
    "The four curves, for 0.100 mol dm<sup>−3</sup> solutions with base added to 25.0 cm<sup>3</sup> of acid": "四條曲線，皆為 0.100 mol dm<sup>−3</sup> 的溶液，把鹼加入 25.0 cm<sup>3</sup> 的酸中",

    // pH curves for all four combinations > table > th
    "Acid + base": "酸 + 鹼",

    // pH curves for all four combinations > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Initial pH": "起始 pH",

    // pH curves for all four combinations > table > th
    "pH at equivalence": "當量點的 pH",

    // pH curves for all four combinations > table > th
    // Choosing an indicator > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Steep section": "陡峭部分",

    // pH curves for all four combinations > table > th
    "Buffer region": "緩衝區",

    // pH curves for all four combinations > table > th
    "strong + strong (HCl + NaOH)": "強 + 強（HCl + NaOH）",

    // pH curves for all four combinations > table > td
    "long, about pH 3 to 11": "長，約 pH 3 至 11",

    // pH curves for all four combinations > table > td
    // Choosing an indicator > table > td
    // widget string (assets/js/widgets-r3-1h.js)
    "none": "沒有",

    // pH curves for all four combinations > table > th
    "weak + strong (CH<sub>3</sub>COOH + NaOH)": "弱 + 強（CH<sub>3</sub>COOH + NaOH）",

    // pH curves for all four combinations > table > td
    "about pH 7 to 11": "約 pH 7 至 11",

    // pH curves for all four combinations > table > td
    "before equivalence; pH = p<i>K</i><sub>a</sub> = 4.76 at 12.5 cm<sup>3</sup>": "當量點之前；在 12.5 cm<sup>3</sup> 時 pH = p<i>K</i><sub>a</sub> = 4.76",

    // pH curves for all four combinations > table > th
    "strong + weak (HCl + NH<sub>3</sub>)": "強 + 弱（HCl + NH<sub>3</sub>）",

    // pH curves for all four combinations > table > td
    "about pH 3 to 7": "約 pH 3 至 7",

    // pH curves for all four combinations > table > td
    "after equivalence (excess NH<sub>3</sub> with NH<sub>4</sub><sup>+</sup>)": "當量點之後（過量的 NH<sub>3</sub> 與 NH<sub>4</sub><sup>+</sup>）",

    // pH curves for all four combinations > table > th
    "weak + weak (CH<sub>3</sub>COOH + NH<sub>3</sub>)": "弱 + 弱（CH<sub>3</sub>COOH + NH<sub>3</sub>）",

    // pH curves for all four combinations > table > td
    "about 7": "約 7",

    // pH curves for all four combinations > table > td
    "no sharp jump": "沒有明顯的急升",

    // pH curves for all four combinations > table > td
    "before and after equivalence": "當量點之前和之後",

    // pH curves for all four combinations > common mistake > p
    "Wrong idea: “p<i>K</i><sub>a</sub> is the pH at the equivalence point.” It is the pH at the <em>half</em>-equivalence point. At equivalence there is no HA left, only A<sup>−</sup>.": "錯誤想法：「p<i>K</i><sub>a</sub> 是當量點的 pH。」其實它是<em>半</em>當量點的 pH。在當量點，已經沒有 HA，只剩下 A<sup>−</sup>。",

    // pH curves for all four combinations > worked example > data-kicker attribute
    "Worked example 6": "例題 6",

    // pH curves for all four combinations > worked example > h3
    "K<sub>a</sub> from a pH curve": "由 pH 曲線求 K<sub>a</sub>",

    // pH curves for all four combinations > worked example > p
    "A pH curve for 20.0 cm<sup>3</sup> of a weak acid titrated with sodium hydroxide shows the equivalence point at 18.0 cm<sup>3</sup>. At 9.0 cm<sup>3</sup> the pH is 3.90. Determine <i>K</i><sub>a</sub>.": "20.0 cm<sup>3</sup> 弱酸被氫氧化鈉滴定，pH 曲線顯示當量點在 18.0 cm<sup>3</sup>。在 9.0 cm<sup>3</sup> 時，pH 是 3.90。求 <i>K</i><sub>a</sub>。",

    // pH curves for all four combinations > worked example > data-title attribute
    "Spot the half-equivalence point": "找出半當量點",

    // pH curves for all four combinations > worked example > p
    "9.0 cm<sup>3</sup> is half of 18.0 cm<sup>3</sup>, so half of the acid has been neutralized.": "9.0 cm<sup>3</sup> 是 18.0 cm<sup>3</sup> 的一半，所以有一半的酸已被中和。",

    // pH curves for all four combinations > worked example > maths line
    "[HA] = [A<sup>−</sup>], so p<i>K</i><sub>a</sub> = pH = 3.90": "[HA] = [A<sup>−</sup>]，所以 p<i>K</i><sub>a</sub> = pH = 3.90",

    // pH curves for all four combinations > worked example > data-title attribute
    "Convert to Ka": "換算成 Ka",

    // pH curves for all four combinations > worked example > p
    "The question asks for <i>K</i><sub>a</sub>, not p<i>K</i><sub>a</sub>.": "題目問的是 <i>K</i><sub>a</sub>，不是 p<i>K</i><sub>a</sub>。",

    // pH curves for all four combinations > worked example > p
    "<i>K</i><sub>a</sub> = 1.26 × 10<sup>−4</sup> (p<i>K</i><sub>a</sub> 3.90). The volume of acid and the concentrations are not needed.": "<i>K</i><sub>a</sub> = 1.26 × 10<sup>−4</sup>（p<i>K</i><sub>a</sub> 3.90）。不需要酸的體積和濃度。",

    // pH curves for all four combinations > try it > data-label attribute
    "pKb": "pKb",

    // pH curves for all four combinations > try it > p
    "A weak base B is titrated with hydrochloric acid. Halfway to the equivalence point the pH is 9.40. What is p<i>K</i><sub>b</sub> of B?": "弱鹼 B 被氫氯酸滴定。到達當量點一半時，pH 是 9.40。B 的 p<i>K</i><sub>b</sub> 是多少？",

    // pH curves for all four combinations > try it > li
    "At half-equivalence, [B] = [BH<sup>+</sup>], so pOH = p<i>K</i><sub>b</sub>.": "在半當量點，[B] = [BH<sup>+</sup>]，所以 pOH = p<i>K</i><sub>b</sub>。",

    // pH curves for all four combinations > try it > li
    "Convert the pH to pOH first.": "先把 pH 換算成 pOH。",

    // pH curves for all four combinations > try it > maths line
    "pOH = 14.00 − 9.40 = 4.60 = p<i>K</i><sub>b</sub>": "pOH = 14.00 − 9.40 = 4.60 = p<i>K</i><sub>b</sub>",

    // pH curves for all four combinations > try it > p
    "p<i>K</i><sub>b</sub> = <b>4.60</b>. Equivalently, p<i>K</i><sub>a</sub> of BH<sup>+</sup> is 9.40.": "p<i>K</i><sub>b</sub> = <b>4.60</b>。同樣地，BH<sup>+</sup> 的 p<i>K</i><sub>a</sub> 是 9.40。",

    // pH curves for all four combinations > exam tip (shown in English + translation) > p
    "When you sketch a curve, label the axes (pH; volume of titrant / cm<sup>3</sup>), mark the initial pH, the equivalence volume and its pH, and draw the steep section vertically at that volume. For a weak acid, mark the half-equivalence volume and write “pH = p<i>K</i><sub>a</sub>”.": "繪畫曲線時，要標示座標軸（pH；滴定劑體積 / cm<sup>3</sup>），標出起始 pH、當量點的體積及其 pH，並在該體積處垂直畫出陡峭部分。對弱酸，要標出半當量點的體積，並寫上「pH = p<i>K</i><sub>a</sub>」。",

    // pH curves for all four combinations > not needed for IB > p
    "Only monoprotic acids and bases are assessed. You do not need pH curves with two equivalence points (for example H<sub>3</sub>PO<sub>4</sub> or Na<sub>2</sub>CO<sub>3</sub> titrated to two end points). For weak + weak you only interpret the general shape. No calculation is expected.": "只考核一元酸和一元鹼。你不需要處理有兩個當量點的 pH 曲線（例如 H<sub>3</sub>PO<sub>4</sub> 或 Na<sub>2</sub>CO<sub>3</sub> 滴定至兩個終點）。弱 + 弱只需要解讀大致形狀，不要求計算。",

    // pH curves for all four combinations > data-title attribute
    "pH curves: quick check": "pH 曲線：快速小測",

    // How indicators work > data-toc attribute
    "Indicators": "指示劑",

    // How indicators work > h2
    "How indicators work": "指示劑怎樣運作",

    // How indicators work > p
    "An <dfn data-def=\"A weak acid (HIn) whose un-ionized form and conjugate base (In⁻) have different colours.\">acid–base indicator</dfn> is a weak acid, HIn. The acid form HIn and its conjugate base In<sup>−</sup> have different colours. Only a few drops are used, so the indicator does not change the pH of the solution. The solution changes the indicator.": "<dfn data-def=\"一種弱酸 (HIn)，其未電離形式與共軛鹼 (In⁻) 的顏色不同。\">酸鹼指示劑 <span class=\"en-term\">(acid–base indicator)</span></dfn>是一種弱酸 HIn。酸的形式 HIn 和它的共軛鹼 In<sup>−</sup> 顏色不同。只用幾滴，所以指示劑不會改變溶液的 pH。是溶液改變指示劑。",

    // How indicators work > data-def attribute
    "A weak acid (HIn) whose un-ionized form and conjugate base (In⁻) have different colours.": "一種弱酸 (HIn)，其未電離形式與共軛鹼 (In⁻) 的顏色不同。",

    // How indicators work > p
    "<span class=\"chem\">HIn(aq) &lt;=&gt; H+(aq) + In-(aq)</span>": "<span class=\"chem\">HIn(aq) &lt;=&gt; H+(aq) + In-(aq)</span>",

    // How indicators work > p
    "Apply Le Chatelier’s principle from Reactivity 2.3:": "應用 Reactivity 2.3 的勒沙特列原理：",

    // How indicators work > li
    "In acid, [H<sup>+</sup>] is high. The equilibrium lies to the left, and you see the colour of HIn.": "在酸中，[H<sup>+</sup>] 高。平衡位置偏左，你看到 HIn 的顏色。",

    // How indicators work > li
    "In alkali, OH<sup>−</sup> removes H<sup>+</sup>. The equilibrium shifts to the right, and you see the colour of In<sup>−</sup>.": "在鹼中，OH<sup>−</sup> 移除 H<sup>+</sup>。平衡向右移，你看到 In<sup>−</sup> 的顏色。",

    // How indicators work > p
    "Rearranging <i>K</i><sub>a</sub> for the indicator shows exactly where the change happens:": "把指示劑的 <i>K</i><sub>a</sub> 重新整理，就能準確看出在哪裏變色：",

    // How indicators work > p
    "When pH = p<i>K</i><sub>a</sub>, [H<sup>+</sup>] = <i>K</i><sub>a</sub>, so the two forms are equal and you see a mixed colour. This is the <dfn data-def=\"The point in a titration at which the indicator changes colour. Its pH is about the pKa of the indicator.\">end point</dfn> of the indicator. The eye sees one pure colour only when one form is about ten times the other. So the visible colour change happens over roughly p<i>K</i><sub>a</sub> ± 1.": "當 pH = p<i>K</i><sub>a</sub> 時，[H<sup>+</sup>] = <i>K</i><sub>a</sub>，兩種形式相等，你看到混合的顏色。這就是指示劑的<dfn data-def=\"滴定中指示劑變色的一點。它的 pH 約等於指示劑的 pKa。\">終點 <span class=\"en-term\">(end point)</span></dfn>。只有當其中一種形式約為另一種的十倍時，眼睛才看到單一的純色。所以肉眼可見的變色範圍大約是 p<i>K</i><sub>a</sub> ± 1。",

    // How indicators work > data-def attribute
    "The point in a titration at which the indicator changes colour. Its pH is about the pKa of the indicator.": "滴定中指示劑變色的一點。它的 pH 約等於指示劑的 pKa。",

    // How indicators work > key idea > p
    "The pH at the end point of an indicator is approximately equal to its p<i>K</i><sub>a</sub>.": "指示劑終點的 pH 約等於它的 p<i>K</i><sub>a</sub>。",

    // How indicators work > aria-label attribute
    "Two curves against pH for a weak acid with pKa 4.76. The fraction present as HA falls from nearly 1 at low pH to nearly 0 at high pH. The fraction present as A minus rises the other way. They cross at pH equal to pKa, where each is one half. Within one pH unit either side of the pKa both forms are present in useful amounts: this is the buffer region of a titration, and the colour-change zone of an indicator.": "pKa 為 4.76 的弱酸，兩條對 pH 作圖的曲線。以 HA 形式存在的分數，由低 pH 時接近 1 降至高 pH 時接近 0。以 A 負離子形式存在的分數則相反地上升。兩條曲線在 pH 等於 pKa 處相交，此時各佔一半。在 pKa 上下各 1 個 pH 單位之內，兩種形式都有可觀的量：這是滴定中的緩衝區，也是指示劑的變色範圍。",

    // How indicators work > figure label
    "pKa ± 1": "pKa ± 1",

    // How indicators work > figure label
    "at pH = pKa": "pH = pKa 時",

    // How indicators work > figure label
    "fraction of the acid": "酸的分數",

    // How indicators work > figcaption
    "The fraction of a weak acid present as HA and as A<sup>−</sup>, against pH. Where both forms are present in useful amounts (p<i>K</i><sub>a</sub> ± 1), a buffer works and an indicator shows a mixed colour.": "弱酸以 HA 和以 A<sup>−</sup> 存在的分數對 pH 作圖。兩種形式都有可觀的量時（p<i>K</i><sub>a</sub> ± 1），緩衝溶液才有效，指示劑也顯示混合的顏色。",

    // How indicators work > widget > data-title attribute
    "Inside an indicator": "指示劑內部",

    // How indicators work > widget > figcaption
    "Move the pH and watch the ratio of the two forms. Each unit of pH changes the ratio ten times. The colours of each form are given as words in the labels and readout.": "移動 pH，觀察兩種形式的比例。pH 每變 1 個單位，比例就變 10 倍。各種形式的顏色在標籤和讀數中以文字給出。",

    // How indicators work > table > caption
    "Common indicators": "常見的指示劑",

    // How indicators work > table > th
    // widget string (assets/js/widgets-r3-1h.js)
    "Indicator": "指示劑",

    // How indicators work > table > th
    "p<i>K</i><sub>a</sub>": "p<i>K</i><sub>a</sub>",

    // How indicators work > table > th
    "pH range": "pH 範圍",

    // How indicators work > table > th
    "Colour in acid → in alkali": "顏色：在酸中 → 在鹼中",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "methyl orange": "甲基橙",

    // How indicators work > table > td
    "red → yellow": "紅 → 黃",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "bromophenol blue": "溴酚藍",

    // How indicators work > table > td
    "yellow → blue": "黃 → 藍",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "methyl red": "甲基紅",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "bromothymol blue": "溴百里酚藍",

    // How indicators work > table > th
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "phenol red": "酚紅",

    // How indicators work > table > td
    "yellow → red": "黃 → 紅",

    // How indicators work > table > th
    // Choosing an indicator > table > td
    // Choosing an indicator > figure label
    // widget string (assets/js/widgets-r3-1h.js)
    "phenolphthalein": "酚酞",

    // How indicators work > table > td
    "colourless → pink": "無色 → 粉紅",

    // How indicators work > data booklet note > p
    "The data booklet has a table of indicators with p<i>K</i><sub>a</sub>, pH range and colours. Use the booklet in the exam; you do not need to learn the values. The values in the table above are the long-standing ones from earlier IB booklets. We could not check them against the current booklet, so use the numbers printed in your own copy if they differ.": "數據手冊有一個指示劑表，列出 p<i>K</i><sub>a</sub>、pH 範圍和顏色。考試時使用手冊；你不需要背誦這些數值。上表的數值是早期 IB 手冊沿用已久的數值。我們沒有辦法對照現行的手冊核實，所以如果與你手上那一本不同，請使用你的手冊上印出的數字。",

    // How indicators work > data-title attribute
    "Indicators: quick check": "指示劑：快速小測",

    // Choosing an indicator > data-toc attribute
    // Choosing an indicator > h2
    "Choosing an indicator": "選擇指示劑",

    // Choosing an indicator > p
    "Two points in a titration have similar names but different meanings. The <dfn data-def=\"The point at which stoichiometrically equivalent amounts of acid and base have reacted.\">equivalence point</dfn> is where the amounts of acid and base match the equation. The end point is where the indicator changes colour. A good indicator makes the two happen at the same volume.": "滴定中有兩個名稱相近、意思卻不同的點。<dfn data-def=\"酸和鹼按化學計量比剛好等量反應的一點。\">當量點 <span class=\"en-term\">(equivalence point)</span></dfn>，是酸和鹼的量剛好符合化學方程式的一點。終點，是指示劑變色的一點。好的指示劑，能令兩者在同一體積出現。",

    // Choosing an indicator > data-def attribute
    "The point at which stoichiometrically equivalent amounts of acid and base have reacted.": "酸和鹼按化學計量比剛好等量反應的一點。",

    // Choosing an indicator > p
    "That works when the indicator’s pH range lies within the steep section of the pH curve. In the steep section one drop of titrant changes the pH by several units, so the whole colour change happens in that one drop.": "當指示劑的 pH 範圍落在 pH 曲線的陡峭部分之內，就能做到。在陡峭部分，一滴滴定劑就令 pH 改變幾個單位，所以整個顏色變化都在這一滴之內完成。",

    // Choosing an indicator > table > caption
    "Suitable indicators": "合適的指示劑",

    // Choosing an indicator > table > th
    "Titration": "滴定",

    // Choosing an indicator > table > th
    "Suitable": "合適",

    // Choosing an indicator > table > th
    "Unsuitable": "不合適",

    // Choosing an indicator > table > td
    "about pH 3–11": "約 pH 3–11",

    // Choosing an indicator > table > td
    "almost any: methyl orange, bromothymol blue, phenolphthalein": "幾乎任何一種：甲基橙、溴百里酚藍、酚酞",

    // Choosing an indicator > table > td
    "about pH 7–11": "約 pH 7–11",

    // Choosing an indicator > table > td
    "methyl orange, methyl red: they change in the buffer region": "甲基橙、甲基紅：它們在緩衝區變色",

    // Choosing an indicator > table > td
    "about pH 3–7": "約 pH 3–7",

    // Choosing an indicator > table > td
    "methyl orange, methyl red": "甲基橙、甲基紅",

    // Choosing an indicator > table > td
    "phenolphthalein: it changes in the buffer region": "酚酞：它在緩衝區變色",

    // Choosing an indicator > table > td
    "no indicator gives a sharp end point": "沒有指示劑能給出清晰的終點",

    // Choosing an indicator > table > td
    "all; use a pH meter instead": "全部都不合適；改用 pH 計",

    // Choosing an indicator > aria-label attribute
    "An indicator range ladder on a pH axis from 0 to 14. Bars show the colour-change range of six indicators: methyl orange 3.1 to 4.4, bromophenol blue 3.0 to 4.6, methyl red 4.4 to 6.2, bromothymol blue 6.0 to 7.6, phenol red 6.8 to 8.4 and phenolphthalein 8.3 to 10.0. Below, shaded bands show the steep section of each titration curve: strong acid with strong base about pH 3 to 11, weak acid with strong base about pH 7 to 11, strong acid with weak base about pH 3 to 7. Weak acid with weak base has no steep section. A diamond marks the equivalence point pH: 7.0, 8.7, 5.3 and about 7. An indicator is suitable when its bar lies inside the band.": "pH 軸（0 至 14）上的指示劑範圍階梯圖。橫條顯示六種指示劑的變色範圍：甲基橙 3.1 至 4.4、溴酚藍 3.0 至 4.6、甲基紅 4.4 至 6.2、溴百里酚藍 6.0 至 7.6、酚紅 6.8 至 8.4、酚酞 8.3 至 10.0。下方的陰影帶顯示各滴定曲線的陡峭部分：強酸與強鹼約 pH 3 至 11，弱酸與強鹼約 pH 7 至 11，強酸與弱鹼約 pH 3 至 7。弱酸與弱鹼沒有陡峭部分。菱形標示當量點的 pH：7.0、8.7、5.3 和約 7。當指示劑的橫條完全落在陰影帶之內，它就是合適的。",

    // Choosing an indicator > figure label
    "steep section": "陡峭部分",

    // Choosing an indicator > figure label
    "strong + strong": "強 + 強",

    // Choosing an indicator > figure label
    "weak + strong": "弱 + 強",

    // Choosing an indicator > figure label
    "strong + weak": "強 + 弱",

    // Choosing an indicator > figure label
    "weak + weak": "弱 + 弱",

    // Choosing an indicator > figure label
    "no steep section": "沒有陡峭部分",

    // Choosing an indicator > figcaption
    "Indicator ranges (bars) against the steep section of each titration curve (shaded). Diamonds mark the equivalence point. An indicator is suitable if its whole bar lies inside the shaded band. Acid is named first in each pair. Ranges are the table values above.": "指示劑的範圍（橫條）與各滴定曲線的陡峭部分（陰影）。菱形標示當量點。如果指示劑的整條橫條都落在陰影帶之內，它就是合適的。每一對中，先列出酸。範圍取自上表的數值。",

    // Choosing an indicator > p
    "Go back to the pH curve explorer above and try it. Choose “weak acid + strong base” and methyl orange: the readout shows the colour changing after only a few cm<sup>3</sup>. Change to phenolphthalein: the end point falls within a drop of equivalence. Then dilute both solutions to 0.010 mol dm<sup>−3</sup> and watch the steep section shrink.": "回到上面的 pH 曲線探究器試試看。選「弱酸 + 強鹼」和甲基橙：讀數顯示只加入數 cm<sup>3</sup> 後顏色就開始變化。改選酚酞：終點落在當量點的一滴之內。然後把兩種溶液都稀釋至 0.010 mol dm<sup>−3</sup>，觀察陡峭部分怎樣縮短。",

    // Choosing an indicator > worked example > data-kicker attribute
    "Worked example 7": "例題 7",

    // Choosing an indicator > worked example > h3
    "Justify a choice of indicator": "說明選擇指示劑的理由",

    // Choosing an indicator > worked example > p
    "Methanoic acid is titrated with potassium hydroxide solution. The equivalence point is at pH 8.2. Choose an indicator from the table and explain why methyl red is unsuitable.": "甲酸被氫氧化鉀溶液滴定。當量點在 pH 8.2。從表中選出一種指示劑，並解釋為甚麼甲基紅不合適。",

    // Choosing an indicator > worked example > data-title attribute
    "Find the steep section": "找出陡峭部分",

    // Choosing an indicator > worked example > p
    "A weak acid with a strong base gives an equivalence pH above 7 and a steep section from about 7 to 11.": "弱酸與強鹼，當量點的 pH 高於 7，陡峭部分約在 pH 7 至 11。",

    // Choosing an indicator > worked example > maths line
    "steep section ≈ pH 7–11; equivalence pH 8.2": "陡峭部分 ≈ pH 7–11；當量點 pH 8.2",

    // Choosing an indicator > worked example > data-title attribute
    "Match an indicator": "配對指示劑",

    // Choosing an indicator > worked example > p
    "The range must lie within the steep section, around the equivalence pH.": "指示劑的範圍必須落在陡峭部分之內，並圍繞當量點的 pH。",

    // Choosing an indicator > worked example > maths line
    "phenolphthalein, range 8.3–10.0: <b>suitable</b>": "酚酞，範圍 8.3–10.0：<b>合適</b>",

    // Choosing an indicator > worked example > data-title attribute
    "Reject methyl red": "排除甲基紅",

    // Choosing an indicator > worked example > p
    "Compare its range with the curve.": "把它的範圍和曲線比較。",

    // Choosing an indicator > worked example > p
    "Methyl red changes between pH 4.4 and 6.2. On this curve that pH is reached in the buffer region, well before equivalence, and the pH there changes slowly. The colour would change gradually and too early.": "甲基紅在 pH 4.4 至 6.2 之間變色。在這條曲線上，這個 pH 出現在緩衝區，遠在當量點之前，而且那裏的 pH 變化緩慢。顏色會逐漸變化，而且變得太早。",

    // Choosing an indicator > worked example > p
    "Phenolphthalein. Methyl red’s range is below the steep section.": "酚酞。甲基紅的範圍低於陡峭部分。",

    // Choosing an indicator > common mistake > p
    "Wrong idea: “choose the indicator that changes at pH 7.” The indicator must change at the pH of the <em>equivalence point</em>, which is 7 only for strong + strong.": "錯誤想法：「選在 pH 7 變色的指示劑。」指示劑必須在<em>當量點</em>的 pH 變色，只有強 + 強的當量點才是 7。",

    // Choosing an indicator > exam tip (shown in English + translation) > p
    "For “suitable indicator” marks, say that the indicator’s pH range (or p<i>K</i><sub>a</sub>) lies within the steep / vertical part of the curve, or includes the equivalence point pH. A name alone, without the reason, often earns only one mark.": "回答「合適的指示劑」，要說明指示劑的 pH 範圍（或 p<i>K</i><sub>a</sub>）落在曲線的陡峭／垂直部分之內，或包含當量點的 pH。只寫名稱而沒有理由，往往只得一分。",

    // Choosing an indicator > data-title attribute
    "Choosing an indicator: quick check": "選擇指示劑：快速小測",

    // Buffer solutions > data-toc attribute
    // Buffer solutions > h2
    "Buffer solutions": "緩衝溶液",

    // Buffer solutions > p
    "Add one drop of 1 mol dm<sup>−3</sup> hydrochloric acid to a beaker of pure water and the pH falls from 7 to about 3. Add it to blood and the pH hardly moves. Blood is a buffer.": "在一杯純水中加入一滴 1 mol dm<sup>−3</sup> 氫氯酸，pH 會由 7 降至約 3。把它加到血液中，pH 幾乎不動。血液就是緩衝溶液。",

    // Buffer solutions > p
    "A <dfn data-def=\"A solution that resists changes in pH when small amounts of acid or alkali are added.\">buffer solution</dfn> resists changes in pH when small amounts of acid or alkali are added. It contains a weak acid and its conjugate base, <strong>both in large amounts</strong>.": "<dfn data-def=\"加入少量酸或鹼時，能抵抗 pH 變化的溶液。\">緩衝溶液 <span class=\"en-term\">(buffer solution)</span></dfn>在加入少量酸或鹼時，能抵抗 pH 的變化。它含有弱酸和它的共軛鹼，而且<strong>兩者都有大量</strong>。",

    // Buffer solutions > data-def attribute
    "A solution that resists changes in pH when small amounts of acid or alkali are added.": "加入少量酸或鹼時，能抵抗 pH 變化的溶液。",

    // Buffer solutions > li
    "An <strong>acidic buffer</strong> (pH below 7): a weak acid and a salt of its conjugate base, for example ethanoic acid and sodium ethanoate.": "<strong>酸性緩衝溶液</strong>（pH 低於 7）：一種弱酸，加上它的共軛鹼的鹽，例如乙酸和乙酸鈉。",

    // Buffer solutions > li
    "A <strong>basic buffer</strong> (pH above 7): a weak base and a salt of its conjugate acid, for example ammonia and ammonium chloride.": "<strong>鹼性緩衝溶液</strong>（pH 高於 7）：一種弱鹼，加上它的共軛酸的鹽，例如氨和氯化銨。",

    // Buffer solutions > h3
    "How a buffer works": "緩衝溶液怎樣運作",

    // Buffer solutions > p
    "Take the ethanoic acid / ethanoate buffer. Each component deals with one kind of addition:": "以乙酸／乙酸根的緩衝溶液為例。每個成分各自處理一種加入的物質：",

    // Buffer solutions > li
    "Added acid is removed by the conjugate base: <span class=\"chem\">CH3COO-(aq) + H+(aq) -&gt; CH3COOH(aq)</span>": "加入的酸會被共軛鹼移除：<span class=\"chem\">CH3COO-(aq) + H+(aq) -&gt; CH3COOH(aq)</span>",

    // Buffer solutions > li
    "Added alkali is removed by the weak acid: <span class=\"chem\">CH3COOH(aq) + OH-(aq) -&gt; CH3COO-(aq) + H2O(l)</span>": "加入的鹼會被弱酸移除：<span class=\"chem\">CH3COOH(aq) + OH-(aq) -&gt; CH3COO-(aq) + H2O(l)</span>",

    // Buffer solutions > p
    "Each reaction turns a little of one form into the other. Because both forms are present in large amounts, their ratio, and so the pH, changes very little. For the ammonia buffer, <span class=\"chem\">NH3</span> removes added H<sup>+</sup> and <span class=\"chem\">NH4+</span> removes added OH<sup>−</sup>.": "每個反應都把少量其中一種形式變成另一種。因為兩種形式都有大量，它們的比例，以及 pH，只會有很小的改變。對於氨的緩衝溶液，<span class=\"chem\">NH3</span> 移除加入的 H<sup>+</sup>，<span class=\"chem\">NH4+</span> 移除加入的 OH<sup>−</sup>。",

    // Buffer solutions > aria-label attribute
    "Two beakers of a buffer drawn as particles. Left, before: 8 HA molecules and 8 A minus ions, ratio A minus to HA 1.0. An arrow labelled add 2 H plus leads right to the same buffer after the addition: 10 HA and 6 A minus, ratio 0.6. Added H plus has turned 2 A minus into HA, so the ratio, and therefore the pH, changes only a little. The pH falls by about 0.22.": "以粒子表示的兩個緩衝溶液燒杯。左邊是加入前：8 個 HA 分子和 8 個 A 負離子，A 負離子與 HA 的比例是 1.0。一支標明加入 2 個 H 正離子的箭頭指向右邊加入後的同一緩衝溶液：10 個 HA 和 6 個 A 負離子，比例 0.6。加入的 H 正離子把 2 個 A 負離子變成了 HA，所以比例，以及 pH，只有很小的改變。pH 下降約 0.22。",

    // Buffer solutions > figure label
    "buffer": "緩衝溶液",

    // Buffer solutions > figure label
    "after adding acid": "加入酸後",

    // Buffer solutions > figure label
    "add 2 H⁺": "加入 2 個 H⁺",

    // Buffer solutions > figure label
    "A⁻ + H⁺ → HA": "A⁻ + H⁺ → HA",

    // Buffer solutions > figure label
    "pH = pKa": "pH = pKa",

    // Buffer solutions > figure label
    "pH = pKa − 0.22": "pH = pKa − 0.22",

    // Buffer solutions > figure label
    "Both forms are plentiful, so the ratio, and the pH, barely moves.": "兩種形式都很充足，所以比例，以及 pH，幾乎不變。",

    // Buffer solutions > figure label
    "Pure water given the same acid would change by several pH units.": "純水加入同樣的酸，會改變好幾個 pH 單位。",

    // Buffer solutions > figcaption
    "A buffer at the particle level. Added H<sup>+</sup> is mopped up by A<sup>−</sup>, turning it into HA. The ratio changes from 1 to 0.6, so the pH falls by only 0.22.": "緩衝溶液的粒子層次圖像。加入的 H<sup>+</sup> 被 A<sup>−</sup> 吸收，把它變成 HA。比例由 1 變為 0.6，所以 pH 只下降 0.22。",

    // Buffer solutions > widget > data-title attribute
    "Buffer simulator": "緩衝溶液模擬器",

    // Buffer solutions > widget > figcaption
    "Add small portions of acid or alkali to the buffer and to the same volume of pure water, or dilute both. Keep adding acid to see what happens when the base form runs out. The pH values are calculated exactly; the line below the chart gives the usual approximate estimate.": "把少量酸或鹼加入緩衝溶液和同體積的純水，或把兩者稀釋。持續加酸，看看鹼的形式用完時會怎樣。pH 值是精確計算的；圖表下方的一行給出一般使用的近似估算。",

    // Buffer solutions > h3
    "Making a buffer by partial neutralization": "以部分中和製成緩衝溶液",

    // Buffer solutions > p
    "You do not need a bottle of the salt. Add a strong base to an <strong>excess</strong> of a weak acid. Part of the acid is converted into its conjugate base, and what is left is a mixture of both. For example, 50 cm<sup>3</sup> of 0.10 mol dm<sup>−3</sup> ethanoic acid with 25 cm<sup>3</sup> of 0.10 mol dm<sup>−3</sup> NaOH leaves equal amounts of CH<sub>3</sub>COOH and CH<sub>3</sub>COO<sup>−</sup>. This is exactly the buffer region of the weak acid pH curve. In the same way, a weak base with less than one equivalent of a strong acid makes a basic buffer.": "你不一定要有那種鹽的一瓶試劑。把強鹼加入<strong>過量</strong>的弱酸中，部分酸會變成它的共軛鹼，剩下的就是兩者的混合物。例如，50 cm<sup>3</sup> 的 0.10 mol dm<sup>−3</sup> 乙酸加上 25 cm<sup>3</sup> 的 0.10 mol dm<sup>−3</sup> NaOH，剩下等量的 CH<sub>3</sub>COOH 和 CH<sub>3</sub>COO<sup>−</sup>。這正是弱酸 pH 曲線的緩衝區。同樣，弱鹼加上不足一當量的強酸，會形成鹼性緩衝溶液。",

    // Buffer solutions > common mistake > p
    "A strong acid with its salt (HCl + NaCl) is not a buffer. Cl<sup>−</sup> cannot remove added H<sup>+</sup>. And a buffer does not keep the pH constant: it only keeps the change small, until one component is used up.": "強酸和它的鹽（HCl + NaCl）不是緩衝溶液。Cl<sup>−</sup> 不能移除加入的 H<sup>+</sup>。此外，緩衝溶液並不是令 pH 保持不變：它只是令變化保持很小，直到其中一個成分用完為止。",

    // Buffer solutions > exam tip (shown in English + translation) > p
    "To explain buffer action, give an equation for added H<sup>+</sup>, an equation for added OH<sup>−</sup>, and say that both components are present in large amounts (a large reservoir), so their ratio and the pH change only slightly.": "要解釋緩衝作用，要寫出加入 H<sup>+</sup> 的方程式、加入 OH<sup>−</sup> 的方程式，並說明兩個成分都有大量（大量儲備），所以它們的比例和 pH 只有輕微的改變。",

    // Buffer solutions > data-title attribute
    "Buffers: quick check": "緩衝溶液：快速小測",

    // The pH of a buffer > data-toc attribute
    // widget string (assets/js/widgets-r3-1h.js)
    "Buffer pH": "緩衝溶液的 pH",

    // The pH of a buffer > h2
    "The pH of a buffer": "緩衝溶液的 pH",

    // The pH of a buffer > p
    "The pH of a buffer depends on two things: the p<i>K</i><sub>a</sub> of its weak acid (or p<i>K</i><sub>b</sub> of its weak base), and the ratio of the two components. Rearrange the <i>K</i><sub>a</sub> expression:": "緩衝溶液的 pH 取決於兩點：弱酸的 p<i>K</i><sub>a</sub>（或弱鹼的 p<i>K</i><sub>b</sub>），以及兩個成分的比例。把 <i>K</i><sub>a</sub> 表達式重新整理：",

    // The pH of a buffer > p
    "In a buffer, [HA] and [A<sup>−</sup>] are both large, and the small ionization hardly changes them. So you can use the amounts you put in. Taking −log of both sides gives a form that many books use:": "在緩衝溶液中，[HA] 和 [A<sup>−</sup>] 都很大，微小的電離幾乎不會改變它們。所以你可以直接用配製時加入的量。兩邊取 −log，就得到許多書本使用的形式：",

    // The pH of a buffer > equation > maths line
    "pH = p<i>K</i><sub>a</sub> + log<sub>10</sub> <span class=\"frac\"><span>[A<sup>−</sup>]</span><span>[HA]</span></span>": "pH = p<i>K</i><sub>a</sub> + log<sub>10</sub> <span class=\"frac\"><span>[A<sup>−</sup>]</span><span>[HA]</span></span>",

    // The pH of a buffer > equation > dt
    "pK<sub>a</sub>": "pK<sub>a</sub>",

    // The pH of a buffer > equation > dd
    "of the weak acid in the buffer": "緩衝溶液中弱酸的",

    // The pH of a buffer > equation > dt
    "[A<sup>−</sup>], [HA]": "[A<sup>−</sup>], [HA]",

    // The pH of a buffer > equation > dd
    "concentrations (or amounts, since the volume cancels) of the conjugate base and the weak acid <span class=\"unit\">mol dm-3</span>": "共軛鹼和弱酸的濃度（或物質的量，因為體積會約去）<span class=\"unit\">mol dm-3</span>",

    // The pH of a buffer > p
    "For a basic buffer, use p<i>K</i><sub>a</sub> of the conjugate acid (p<i>K</i><sub>a</sub> = 14.00 − p<i>K</i><sub>b</sub>), or the same form with pOH: <span class=\"mono\">pOH = p<i>K</i><sub>b</sub> + log([BH<sup>+</sup>]/[B])</span>.": "對鹼性緩衝溶液，使用共軛酸的 p<i>K</i><sub>a</sub>（p<i>K</i><sub>a</sub> = 14.00 − p<i>K</i><sub>b</sub>），或使用 pOH 的同一形式：<span class=\"mono\">pOH = p<i>K</i><sub>b</sub> + log([BH<sup>+</sup>]/[B])</span>。",

    // The pH of a buffer > key idea > p
    "Equal amounts of HA and A<sup>−</sup> give pH = p<i>K</i><sub>a</sub>. So to make a buffer of a chosen pH, pick a weak acid whose p<i>K</i><sub>a</sub> is close to that pH, then adjust the ratio.": "HA 和 A<sup>−</sup> 的量相等時，pH = p<i>K</i><sub>a</sub>。所以要配製指定 pH 的緩衝溶液，要選 p<i>K</i><sub>a</sub> 接近該 pH 的弱酸，再調整比例。",

    // The pH of a buffer > worked example > data-kicker attribute
    "Worked example 8": "例題 8",

    // The pH of a buffer > worked example > h3
    "pH of a buffer from its composition": "由組成求緩衝溶液的 pH",

    // The pH of a buffer > worked example > p
    "A buffer contains 0.200 mol dm<sup>−3</sup> ethanoic acid and 0.150 mol dm<sup>−3</sup> sodium ethanoate. p<i>K</i><sub>a</sub> = 4.76. Calculate its pH.": "某緩衝溶液含 0.200 mol dm<sup>−3</sup> 乙酸和 0.150 mol dm<sup>−3</sup> 乙酸鈉。p<i>K</i><sub>a</sub> = 4.76。計算它的 pH。",

    // The pH of a buffer > worked example > data-title attribute
    "Write Ka and rearrange": "寫出 Ka 並重新整理",

    // The pH of a buffer > worked example > p
    "The concentrations in a buffer are the ones you made it with.": "緩衝溶液中的濃度，就是配製時所用的濃度。",

    // The pH of a buffer > worked example > data-title attribute
    "Substitute": "代入數值",

    // The pH of a buffer > worked example > p
    "<i>K</i><sub>a</sub> = 10<sup>−4.76</sup> = 1.738 × 10<sup>−5</sup>.": "<i>K</i><sub>a</sub> = 10<sup>−4.76</sup> = 1.738 × 10<sup>−5</sup>.",

    // The pH of a buffer > worked example > p
    "Check with the log form: 4.76 + log(0.150 / 0.200) = 4.76 − 0.125.": "用對數形式檢查：4.76 + log(0.150 / 0.200) = 4.76 − 0.125。",

    // The pH of a buffer > worked example > maths line
    "pH = −log(2.317 × 10<sup>−5</sup>) = <b>4.64</b>": "pH = −log(2.317 × 10<sup>−5</sup>) = <b>4.64</b>",

    // The pH of a buffer > worked example > p
    "pH = 4.64: a little below p<i>K</i><sub>a</sub>, because there is more acid than conjugate base.": "pH = 4.64：比 p<i>K</i><sub>a</sub> 稍低，因為酸比共軛鹼多。",

    // The pH of a buffer > worked example > data-kicker attribute
    "Worked example 9": "例題 9",

    // The pH of a buffer > worked example > h3
    "A buffer made by partial neutralization": "以部分中和製成的緩衝溶液",

    // The pH of a buffer > worked example > p
    "50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> ethanoic acid is mixed with 20.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> sodium hydroxide. p<i>K</i><sub>a</sub> = 4.76. Calculate the pH of the mixture.": "把 50.0 cm<sup>3</sup> 的 0.200 mol dm<sup>−3</sup> 乙酸和 20.0 cm<sup>3</sup> 的 0.200 mol dm<sup>−3</sup> 氫氧化鈉混合。p<i>K</i><sub>a</sub> = 4.76。計算混合物的 pH。",

    // The pH of a buffer > worked example > data-title attribute
    "Amounts mixed": "混合的量",

    // The pH of a buffer > worked example > p
    "Work in moles first. Convert cm<sup>3</sup> to dm<sup>3</sup>.": "先用摩爾計算。把 cm<sup>3</sup> 換算成 dm<sup>3</sup>。",

    // The pH of a buffer > worked example > data-title attribute
    "React": "反應",

    // The pH of a buffer > worked example > p
    "OH<sup>−</sup> is the limiting reactant. It turns an equal amount of acid into ethanoate.": "OH<sup>−</sup> 是限量試劑。它把等量的酸變成乙酸根。",

    // The pH of a buffer > worked example > maths line
    "left: CH<sub>3</sub>COOH 0.00600 mol, CH<sub>3</sub>COO<sup>−</sup> 0.00400 mol": "剩餘：CH<sub>3</sub>COOH 0.00600 mol，CH<sub>3</sub>COO<sup>−</sup> 0.00400 mol",

    // The pH of a buffer > worked example > data-title attribute
    "Use the ratio": "使用比例",

    // The pH of a buffer > worked example > p
    "Both are in the same 70.0 cm<sup>3</sup>, so the volume cancels.": "兩者都在同一個 70.0 cm<sup>3</sup> 中，所以體積會約去。",

    // The pH of a buffer > worked example > maths line
    "pH = 4.76 + log(0.00400 / 0.00600) = 4.76 − 0.176 = <b>4.58</b>": "pH = 4.76 + log(0.00400 / 0.00600) = 4.76 − 0.176 = <b>4.58</b>",

    // The pH of a buffer > worked example > p
    "pH = 4.58": "pH = 4.58",

    // The pH of a buffer > try it > p
    "A buffer contains 0.100 mol dm<sup>−3</sup> ammonia and 0.200 mol dm<sup>−3</sup> ammonium chloride. p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75. Calculate its pH at 298 K.": "某緩衝溶液含 0.100 mol dm<sup>−3</sup> 氨和 0.200 mol dm<sup>−3</sup> 氯化銨。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。計算它在 298 K 的 pH。",

    // The pH of a buffer > try it > li
    "Either use pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]), or convert to p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25.": "可以用 pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])，或者換算成 p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25。",

    // The pH of a buffer > try it > li
    "pH = 9.25 + log(0.100 / 0.200).": "pH = 9.25 + log(0.100 / 0.200).",

    // The pH of a buffer > try it > maths line
    "pH = 9.25 + log(0.100 / 0.200) = 9.25 − 0.301 = <b>8.95</b>": "pH = 9.25 + log(0.100 / 0.200) = 9.25 − 0.301 = <b>8.95</b>",

    // The pH of a buffer > h3
    "Diluting a buffer": "稀釋緩衝溶液",

    // The pH of a buffer > p
    "Add water to a buffer and both [HA] and [A<sup>−</sup>] fall by the same factor. Their ratio stays the same, so the pH stays almost the same. Compare a strong acid: diluting it ten times raises the pH by a whole unit.": "把水加入緩衝溶液，[HA] 和 [A<sup>−</sup>] 都按相同倍數下降。它們的比例不變，所以 pH 幾乎不變。對比強酸：稀釋十倍，pH 會上升整整一個單位。",

    // The pH of a buffer > p
    "Dilution does change one thing. Each cm<sup>3</sup> now holds less HA and A<sup>−</sup>, so a smaller amount of added acid or alkali is enough to use one of them up. Try it in the buffer simulator: dilute, then add acid.": "稀釋確實會改變一樣東西。每 cm<sup>3</sup> 現在含有較少的 HA 和 A<sup>−</sup>，所以只需要較少量的酸或鹼，就能用完其中一個。在緩衝溶液模擬器中試試：先稀釋，再加酸。",

    // The pH of a buffer > common mistake > p
    "In partial neutralization problems, the most common error is to use the amounts <em>before</em> the reaction. React first, then use the amounts that are left.": "在部分中和的題目中，最常見的錯誤是使用<em>反應前</em>的量。先反應，再使用剩下的量。",

    // The pH of a buffer > not needed for IB > p
    "The guide does not name the Henderson–Hasselbalch equation. You may use the log form above, but you can always work from the <i>K</i><sub>a</sub> expression, and it may not be in the data booklet. Calculations of buffer capacity and the chemistry of blood buffers are not required.": "課程指引沒有點名 Henderson–Hasselbalch 方程。你可以使用上面的對數形式，但你始終可以從 <i>K</i><sub>a</sub> 表達式出發，而且它可能不在數據手冊中。緩衝容量的計算和血液緩衝系統的化學不在要求之內。",

    // The pH of a buffer > data-title attribute
    "Buffer pH: quick check": "緩衝溶液的 pH：快速小測",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "把知識連繫起來",

    // Linking it up > p
    "These questions connect this page to other topics. Here are short answers.": "這些問題把本頁和其他課題連繫起來。以下是簡短的答案。",

    // Linking it up > h3
    "Why are log scales useful for [H<sup>+</sup>], [OH<sup>−</sup>] and K<sub>a</sub>?": "為甚麼對數標度適用於 [H<sup>+</sup>]、[OH<sup>−</sup>] 和 K<sub>a</sub>？",

    // Linking it up > p
    "These quantities span many powers of ten: [H<sup>+</sup>] runs from about 1 to 10<sup>−14</sup> mol dm<sup>−3</sup>, and <i>K</i><sub>a</sub> values from 10<sup>−2</sup> to 10<sup>−10</sup> and beyond. A log scale turns them into small, easy numbers, and makes ratios into differences: one unit of pH or p<i>K</i><sub>a</sub> is a factor of ten. Structure 1.3 uses log scales in the same way for successive ionization energies.": "這些量跨越很多個 10 的冪：[H<sup>+</sup>] 由約 1 到 10<sup>−14</sup> mol dm<sup>−3</sup>，<i>K</i><sub>a</sub> 值由 10<sup>−2</sup> 到 10<sup>−10</sup> 甚至更小。對數標度把它們變成細小而易用的數字，並把比值變成差。pH 或 p<i>K</i><sub>a</sub> 每差一個單位，就是相差 10 倍。Structure 1.3 在逐級電離能上也同樣使用對數標度。",

    // Linking it up > h3
    "How do the common polyatomic anions relate to the acids they come from?": "常見的多原子陰離子和它們所來自的酸有甚麼關係？",

    // Linking it up > p
    "Many polyatomic anions (Structure 2.1) are conjugate bases: ethanoate from ethanoic acid, carbonate and hydrogencarbonate from carbonic acid, nitrate from nitric acid. The stronger the parent acid, the weaker and more stable the anion as a base. That is why nitrate does not affect the pH of a solution and carbonate makes it alkaline.": "許多多原子陰離子 (Structure 2.1) 都是共軛鹼：乙酸根來自乙酸，碳酸根和碳酸氫根來自碳酸，硝酸根來自硝酸。母體酸越強，這個陰離子作為鹼就越弱、越穩定。這就是為甚麼硝酸根不影響溶液的 pH，而碳酸根令溶液呈鹼性。",

    // Linking it up > h3
    "How does equilibrium theory explain indicators and buffers?": "平衡理論怎樣解釋指示劑和緩衝溶液？",

    // Linking it up > p
    "Both rely on Le Chatelier’s principle (Reactivity 2.3). An indicator’s equilibrium shifts as [H<sup>+</sup>] changes, which changes its colour. In a buffer, added H<sup>+</sup> or OH<sup>−</sup> shifts the HA ⇌ H<sup>+</sup> + A<sup>−</sup> equilibrium, and the large reservoir of both forms absorbs the change. <i>K</i><sub>a</sub> stays constant because the temperature does not change.": "兩者都依靠勒沙特列原理 (Reactivity 2.3)。[H<sup>+</sup>] 改變時，指示劑的平衡隨之移動，顏色就改變。在緩衝溶液中，加入的 H<sup>+</sup> 或 OH<sup>−</sup> 令 HA ⇌ H<sup>+</sup> + A<sup>−</sup> 平衡移動，而兩種形式的大量儲備就吸收了這個改變。因為溫度沒有改變，<i>K</i><sub>a</sub> 保持不變。",

    // Linking it up > h3
    "How does a titration give the concentration and the K<sub>a</sub> of an unknown acid?": "滴定怎樣得出未知酸的濃度和 K<sub>a</sub>？",

    // Linking it up > p
    "The equivalence volume gives the amount of acid, by the stoichiometry from Reactivity 2.1, and so its concentration. The pH at half-equivalence gives p<i>K</i><sub>a</sub> directly. The initial pH and the concentration together give a second estimate of <i>K</i><sub>a</sub>. A pH probe and data logger (Tool 2) record the whole curve.": "當量點的體積，配合 Reactivity 2.1 的化學計量關係，給出酸的量，從而得出濃度。半當量點的 pH 直接給出 p<i>K</i><sub>a</sub>。起始 pH 和濃度一起，可以給出 <i>K</i><sub>a</sub> 的第二個估算值。pH 探頭和數據記錄器 (Tool 2) 可以記錄整條曲線。",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "考試題型練習",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. Give pH to 2 decimal places. The p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub> values you need are given in each question.": "共三組，由入門到進階。這裏每條題目都屬於 HL 附加內容。pH 要寫到小數點後 2 位。每條題目都會給出你需要的 p<i>K</i><sub>a</sub> 和 p<i>K</i><sub>b</sub> 值。",

    // Exam-style practice > data-title attribute
    "3.1 HL Foundation: one idea at a time": "3.1 HL 基礎：每次一個概念",

    // Exam-style practice > data-title attribute
    "3.1 HL Exam standard": "3.1 HL 考試水平",

    // Exam-style practice > data-title attribute
    "3.1 HL Challenge": "3.1 HL 挑戰",

    // Exam-style practice > p
    "For Brønsted–Lowry acids and bases, pH and the strong acid–strong base pH curve, go back to <a href=\"r3-1.html\">3.1 Proton transfer reactions</a>.": "有關布忍斯特–勞里酸和鹼、pH，以及強酸與強鹼的 pH 曲線，請回到 <a href=\"r3-1.html\">3.1 質子轉移反應</a>。",

    // widget string (assets/js/widgets-r3-1h.js)
    "red": "紅色",

    // widget string (assets/js/widgets-r3-1h.js)
    "yellow": "黃色",

    // widget string (assets/js/widgets-r3-1h.js)
    "blue": "藍色",

    // widget string (assets/js/widgets-r3-1h.js)
    "colourless": "無色",

    // widget string (assets/js/widgets-r3-1h.js)
    "pink": "粉紅色",

    // widget string (assets/js/widgets-r3-1h.js)
    "Calculation": "計算類型",

    // widget string (assets/js/widgets-r3-1h.js)
    "Ka from pH": "由 pH 求 Ka",

    // widget string (assets/js/widgets-r3-1h.js)
    "Concentration / mol dm⁻³": "濃度 / mol dm⁻³",

    // widget string (assets/js/widgets-r3-1h.js)
    "Measured pH": "量度所得的 pH",

    // widget string (assets/js/widgets-r3-1h.js)
    "Next step": "下一步",

    // widget string (assets/js/widgets-r3-1h.js)
    "Show all steps": "顯示所有步驟",

    // widget string (assets/js/widgets-r3-1h.js)
    "Start again": "重新開始",

    // widget string (assets/js/widgets-r3-1h.js)
    "Result": "結果",

    // widget string (assets/js/widgets-r3-1h.js)
    "Fraction ionized": "電離分數",

    // widget string (assets/js/widgets-r3-1h.js)
    "Approximation": "近似",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKb of the base": "鹼的 pKb",

    // widget string (assets/js/widgets-r3-1h.js)
    "Write the equilibrium and Ka": "寫出平衡和 Ka",

    // widget string (assets/js/widgets-r3-1h.js)
    "Write the equilibrium and Kb": "寫出平衡和 Kb",

    // widget string (assets/js/widgets-r3-1h.js)
    "A weak acid only partly ionizes, so use its Ka expression.": "弱酸只有部分電離，所以使用它的 Ka 表達式。",

    // widget string (assets/js/widgets-r3-1h.js)
    "A weak base only partly reacts with water, so use its Kb expression.": "弱鹼只有部分與水反應，所以使用它的 Kb 表達式。",

    // widget string (assets/js/widgets-r3-1h.js)
    "The expression needs K, not pK. K = 10 to the power of minus pK.": "表達式需要的是 K，不是 pK。K = 10 的負 pK 次方。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Make the two approximations": "作出兩個近似",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each HA that ionizes gives one H+ and one A−. So little ionizes that [HA] stays close to its starting value.": "每個電離的 HA 給出一個 H+ 和一個 A−。電離的量非常少，所以 [HA] 接近它的起始值。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each B that reacts gives one BH+ and one OH−. So little reacts that [B] stays close to its starting value.": "每個反應的 B 給出一個 BH+ 和一個 OH−。反應的量非常少，所以 [B] 接近它的起始值。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Solve for [H+]": "解出 [H+]",

    // widget string (assets/js/widgets-r3-1h.js)
    "Solve for [OH−]": "解出 [OH−]",

    // widget string (assets/js/widgets-r3-1h.js)
    "Substitute, then take the square root.": "代入數值，再開平方根。",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH = −log[H+]. Give pH to 2 decimal places.": "pH = −log[H+]。pH 寫到小數點後 2 位。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find pOH, then pH": "先求 pOH，再求 pH",

    // widget string (assets/js/widgets-r3-1h.js)
    "At 298 K, pH + pOH = 14.00.": "在 298 K，pH + pOH = 14.00。",

    // widget string (assets/js/widgets-r3-1h.js)
    "The approximation is good when only a small fraction ionizes (a few percent or less).": "只有一小部分電離（百分之幾或更少）時，近似就是合理的。",

    // widget string (assets/js/widgets-r3-1h.js)
    "fraction ionized = {x} ÷ {c} × 100 = {p} %": "電離分數 = {x} ÷ {c} × 100 = {p} %",

    // widget string (assets/js/widgets-r3-1h.js)
    "Good: under 5 % ionized. The exact pH is {e}, the same to 2 d.p. or within 0.01.": "合理：電離少於 5 %。精確的 pH 是 {e}，與近似值在小數點後 2 位相同，或相差不超過 0.01。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Weak: over 5 % ionized. The exact pH would be {e}. Exams still accept the approximate method unless told otherwise.": "偏弱：電離多於 5 %。精確的 pH 會是 {e}。除非題目另有指示，考試仍然接受近似方法。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Impossible data": "不可能的數據",

    // widget string (assets/js/widgets-r3-1h.js)
    "[H+] cannot be larger than the concentration of a monoprotic acid. Raise the pH or the concentration.": "[H+] 不可能大於一元酸的濃度。請提高 pH 或濃度。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Not a weak acid: change the data.": "這不是弱酸：請更改數據。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find [H+] from the pH": "由 pH 求 [H+]",

    // widget string (assets/js/widgets-r3-1h.js)
    "[H+] = 10 to the power of minus pH.": "[H+] = 10 的負 pH 次方。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Use the ionization equation": "使用電離方程式",

    // widget string (assets/js/widgets-r3-1h.js)
    "Each HA that ionizes gives one H+ and one A−, so [A−] = [H+].": "每個電離的 HA 給出一個 H+ 和一個 A−，所以 [A−] = [H+]。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Square [H+], because [H+] and [A−] are equal.": "因為 [H+] 和 [A−] 相等，所以把 [H+] 平方。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Find pKa if asked": "題目要求時，求 pKa",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa = −log Ka.": "pKa = −log Ka。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Good: under 5 % ionized. Using [HA] = c − [H+] gives Ka = {k}.": "合理：電離少於 5 %。使用 [HA] = c − [H+]，得 Ka = {k}。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Weak: over 5 % ionized. Using [HA] = c − [H+] gives Ka = {k}.": "偏弱：電離多於 5 %。使用 [HA] = c − [H+]，得 Ka = {k}。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Acid and base": "酸和鹼",

    // widget string (assets/js/widgets-r3-1h.js)
    "In the burette": "滴定管中的溶液",

    // widget string (assets/js/widgets-r3-1h.js)
    "base (acid in the flask)": "鹼（錐形瓶中是酸）",

    // widget string (assets/js/widgets-r3-1h.js)
    "acid (base in the flask)": "酸（錐形瓶中是鹼）",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name} (range {lo}–{hi})": "{name}（範圍 {lo}–{hi}）",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa of the weak acid": "弱酸的 pKa",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKb of the weak base": "弱鹼的 pKb",

    // widget string (assets/js/widgets-r3-1h.js)
    "Acid concentration": "酸的濃度",

    // widget string (assets/js/widgets-r3-1h.js)
    "Base concentration": "鹼的濃度",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH curve: pH of the flask contents against volume of titrant added, with the equivalence point, the half-equivalence point, the buffer region and the chosen indicator range marked": "pH 曲線：錐形瓶內容物的 pH 對加入的滴定劑體積作圖，圖上標出當量點、半當量點、緩衝區和所選指示劑的範圍",

    // widget string (assets/js/widgets-r3-1h.js)
    "Equivalence point": "當量點",

    // widget string (assets/js/widgets-r3-1h.js)
    "Half-equivalence": "半當量點",

    // widget string (assets/js/widgets-r3-1h.js)
    "{v} cm³ at pH {p}": "{v} cm³，pH {p}",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH {p} at {v} cm³, so pKa = {k}": "在 {v} cm³ 時 pH {p}，所以 pKa = {k}",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH {p} at {v} cm³, so pOH = {q} = pKb": "在 {v} cm³ 時 pH {p}，所以 pOH = {q} = pKb",

    // widget string (assets/js/widgets-r3-1h.js)
    "not used: the species in the flask is strong": "不適用：錐形瓶中的物質是強酸或強鹼",

    // widget string (assets/js/widgets-r3-1h.js)
    "{d} pH units over ±0.20 cm³: no sharp jump": "在 ±0.20 cm³ 內變化 {d} 個 pH 單位：沒有明顯的急升",

    // widget string (assets/js/widgets-r3-1h.js)
    "{a} to {b} over ±0.20 cm³": "在 ±0.20 cm³ 內由 {a} 變到 {b}",

    // widget string (assets/js/widgets-r3-1h.js)
    "Choose an indicator to test it against this curve.": "選擇一種指示劑，用這條曲線來測試它。",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name}: the curve never reaches pH {k}, so the colour never changes within this titration.": "{name}：曲線從未到達 pH {k}，所以在這個滴定中顏色不會改變。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Unsuitable: with no sharp jump the colour changes gradually over many cm³.": "不合適：沒有明顯的急升，顏色會在許多 cm³ 的範圍內逐漸改變。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Suitable: its range lies in the steep section.": "合適：它的範圍落在陡峭部分之內。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Usable, but not the best choice: its range is at the edge of the steep section.": "可以使用，但不是最佳選擇：它的範圍在陡峭部分的邊緣。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Unsuitable: its range is outside the steep section.": "不合適：它的範圍在陡峭部分之外。",

    // widget string (assets/js/widgets-r3-1h.js)
    "{name}: end point (pH {k}) at {v} cm³, {e} cm³ from equivalence. {verdict}": "{name}：終點 (pH {k}) 在 {v} cm³，與當量點相差 {e} cm³。{verdict}",

    // widget string (assets/js/widgets-r3-1h.js)
    "Volume of titrant added / cm³": "加入的滴定劑體積 / cm³",

    // widget string (assets/js/widgets-r3-1h.js)
    "equivalence, pH {p}": "當量點，pH {p}",

    // widget string (assets/js/widgets-r3-1h.js)
    "half-equivalence: pH = pKa": "半當量點：pH = pKa",

    // widget string (assets/js/widgets-r3-1h.js)
    "half-equivalence: pOH = pKb": "半當量點：pOH = pKb",

    // widget string (assets/js/widgets-r3-1h.js)
    "pH of the solution": "溶液的 pH",

    // widget string (assets/js/widgets-r3-1h.js)
    "Bar showing the fractions of the indicator present as HIn (acid form) and In− (base form) at the chosen pH": "長條圖，顯示在所選 pH 下，指示劑以 HIn（酸的形式）和 In−（鹼的形式）存在的分數",

    // widget string (assets/js/widgets-r3-1h.js)
    "[In⁻] : [HIn]": "[In⁻] : [HIn]",

    // widget string (assets/js/widgets-r3-1h.js)
    "Base form In⁻": "鹼的形式 In⁻",

    // widget string (assets/js/widgets-r3-1h.js)
    "Colour seen": "看到的顏色",

    // widget string (assets/js/widgets-r3-1h.js)
    "HIn: {c}": "HIn：{c}",

    // widget string (assets/js/widgets-r3-1h.js)
    "In⁻: {c}": "In⁻：{c}",

    // widget string (assets/js/widgets-r3-1h.js)
    "pKa {k}": "pKa {k}",

    // widget string (assets/js/widgets-r3-1h.js)
    "{c} (acid form, HIn, dominates)": "{c}（酸的形式 HIn 佔優）",

    // widget string (assets/js/widgets-r3-1h.js)
    "{c} (base form, In⁻, dominates)": "{c}（鹼的形式 In⁻ 佔優）",

    // widget string (assets/js/widgets-r3-1h.js)
    "changing: a mixture of {a} and {b}, inside the range {lo}–{hi}": "正在變色：{a} 和 {b} 的混合，在範圍 {lo}–{hi} 之內",

    // widget string (assets/js/widgets-r3-1h.js)
    "Buffer": "緩衝溶液",

    // widget string (assets/js/widgets-r3-1h.js)
    "ethanoic acid + sodium ethanoate (pKa 4.76)": "乙酸 + 乙酸鈉 (pKa 4.76)",

    // widget string (assets/js/widgets-r3-1h.js)
    "ammonia + ammonium chloride (pKa of NH₄⁺ 9.25)": "氨 + 氯化銨 (NH₄⁺ 的 pKa 9.25)",

    // widget string (assets/js/widgets-r3-1h.js)
    "[weak acid form] at the start": "起初的 [弱酸形式]",

    // widget string (assets/js/widgets-r3-1h.js)
    "[conjugate base form] at the start": "起初的 [共軛鹼形式]",

    // widget string (assets/js/widgets-r3-1h.js)
    "Add 1.0 cm³ of 1.00 mol dm⁻³ HCl": "加入 1.0 cm³ 的 1.00 mol dm⁻³ HCl",

    // widget string (assets/js/widgets-r3-1h.js)
    "Add 1.0 cm³ of 1.00 mol dm⁻³ NaOH": "加入 1.0 cm³ 的 1.00 mol dm⁻³ NaOH",

    // widget string (assets/js/widgets-r3-1h.js)
    "Dilute ten times with water": "用水稀釋十倍",

    // widget string (assets/js/widgets-r3-1h.js)
    "Water pH": "水的 pH",

    // widget string (assets/js/widgets-r3-1h.js)
    "Amounts in the buffer": "緩衝溶液中的量",

    // widget string (assets/js/widgets-r3-1h.js)
    "What happened": "發生了甚麼事",

    // widget string (assets/js/widgets-r3-1h.js)
    "Start: 100 cm³ of buffer and 100 cm³ of pure water.": "開始：100 cm³ 的緩衝溶液和 100 cm³ 的純水。",

    // widget string (assets/js/widgets-r3-1h.js)
    "The volume is already 10 dm³. Start again to dilute further.": "體積已經是 10 dm³。請重新開始，才可再稀釋。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Diluted: the volume is now {v} cm³. Both forms are diluted by the same factor, so their ratio is unchanged.": "已稀釋：體積現在是 {v} cm³。兩種形式按相同倍數稀釋，所以它們的比例不變。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added H⁺ used up all of the base form. The buffer has been overwhelmed, so the pH falls sharply.": "加入的 H⁺ 用完了所有鹼的形式。緩衝溶液已被耗盡，所以 pH 急劇下降。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added H⁺ reacts with the base form: it becomes the acid form, so the ratio changes only a little.": "加入的 H⁺ 與鹼的形式反應：它變成酸的形式，所以比例只有很小的改變。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added OH⁻ used up all of the acid form. The buffer has been overwhelmed, so the pH rises sharply.": "加入的 OH⁻ 用完了所有酸的形式。緩衝溶液已被耗盡，所以 pH 急劇上升。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Added OH⁻ reacts with the acid form: it becomes the base form, so the ratio changes only a little.": "加入的 OH⁻ 與酸的形式反應：它變成鹼的形式，所以比例只有很小的改變。",

    // widget string (assets/js/widgets-r3-1h.js)
    "Henderson–Hasselbalch estimate: pH = pKa + log(n(base form) ÷ n(acid form)) = {p}": "Henderson–Hasselbalch 估算：pH = pKa + log(n(鹼的形式) ÷ n(酸的形式)) = {p}",

    // widget string (assets/js/widgets-r3-1h.js)
    "not valid, one form is used up": "不適用，其中一種形式已用完",

    // widget string (assets/js/widgets-r3-1h.js)
    "Line chart of pH after each action, for the buffer and for pure water": "折線圖，顯示每次操作後緩衝溶液和純水的 pH",

  }
});
