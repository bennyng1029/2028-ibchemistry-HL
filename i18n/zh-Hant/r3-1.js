/* r3-1 — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-1', {
  strings: {

    // page title (browser tab)
    "3.1 Proton transfer reactions | IB Chem Lab": "3.1 質子轉移反應",

    // Proton transfer reactions > page header > p
    "Reactivity 3.1": "Reactivity 3.1",

    // Proton transfer reactions > page header > h1
    "Proton transfer reactions": "質子轉移反應",

    // Proton transfer reactions > page header > span
    "What happens when protons are transferred?": "質子轉移時會發生甚麼事？",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "學習目標",

    // What you need to be able to do > h2
    "What you need to be able to do": "你需要做到的事",

    // What you need to be able to do > p
    "This page covers the part of Reactivity 3.1 that SL and HL students share. Tick each one when you can do it without looking at your notes.": "本頁涵蓋 Reactivity 3.1 中 SL 和 HL 同學共同學習的部分。每項做到後就勾選，過程中不要看筆記。",

    // What you need to be able to do > checklist > span
    "Deduce the Brønsted–Lowry acid and the Brønsted–Lowry base in a reaction.": "推斷反應中的布忍斯特–勞里酸和布忍斯特–勞里鹼。",

    // What you need to be able to do > checklist > span
    "Deduce the conjugate acid or the conjugate base of a species, and pick out both conjugate pairs in an equation.": "推斷某物種的共軛酸或共軛鹼，並在方程式中指出兩個共軛酸鹼對。",

    // What you need to be able to do > checklist > span
    "Write equations that show an amphiprotic species, such as water or the hydrogencarbonate ion, acting as an acid and as a base.": "寫出方程式，說明兩性質子物種（例如水或碳酸氫根離子）如何分別作為酸和作為鹼。",

    // What you need to be able to do > checklist > span
    "Calculate pH from [H<sup>+</sup>] and [H<sup>+</sup>] from pH, and explain that one pH unit is a tenfold change in [H<sup>+</sup>].": "由 [H<sup>+</sup>] 計算 pH，並由 pH 計算 [H<sup>+</sup>]，同時解釋 pH 每相差一個單位，[H<sup>+</sup>] 就相差十倍。",

    // What you need to be able to do > checklist > span
    "Describe how to measure pH with a pH meter and with universal indicator.": "描述如何用 pH 計和通用指示劑量度 pH。",

    // What you need to be able to do > checklist > span
    "Recognize that <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> at 298 K, and use it to find the pH of a strong base solution.": "認識 298 K 時 <i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup>，並用它求強鹼溶液的 pH。",

    // What you need to be able to do > checklist > span
    "Explain the difference between strong and weak acids and bases in terms of the extent of ionization, and name the common strong acids and bases.": "從電離程度解釋強酸和弱酸、強鹼和弱鹼的分別，並說出常見的強酸和強鹼。",

    // What you need to be able to do > checklist > span
    "Describe how pH, conductivity and rate of reaction distinguish a strong acid from a weak acid of the same concentration.": "描述如何利用 pH、導電性和反應速率，區分濃度相同的強酸和弱酸。",

    // What you need to be able to do > checklist > span
    "Write equations for the reactions of acids with metal oxides, metal hydroxides, carbonates and hydrogencarbonates.": "寫出酸與金屬氧化物、金屬氫氧化物、碳酸鹽和碳酸氫鹽反應的方程式。",

    // What you need to be able to do > checklist > span
    "Sketch and interpret the pH curve for a strong acid–strong base titration, including the starting pH and the equivalence point.": "繪畫略圖並解讀強酸–強鹼滴定的 pH 曲線，包括起始 pH 和等當點。",

    // What you need to be able to do > p
    "HL students: pOH, <i>K</i><sub>a</sub> and <i>K</i><sub>b</sub>, salt solutions, pH curves with weak acids and bases, indicators and buffers are on the <a href=\"r3-1h.html\">Additional HL page for 3.1</a>.": "HL 同學：pOH、<i>K</i><sub>a</sub> 和 <i>K</i><sub>b</sub>、鹽溶液、涉及弱酸和弱鹼的 pH 曲線、指示劑和緩衝溶液，都在<a href=\"r3-1h.html\">3.1 的 HL 附加內容頁</a>。",

    // Brønsted–Lowry acids and bases > data-toc attribute
    // Brønsted–Lowry acids and bases > h2
    "Brønsted–Lowry acids and bases": "布忍斯特–勞里酸和鹼",

    // Brønsted–Lowry acids and bases > p
    "A hydrogen atom is one proton and one electron. Take the electron away and a bare proton is left: H<sup>+</sup>. So when chemists talk about a “proton” in acid–base chemistry, they mean an H<sup>+</sup> ion.": "氫原子由一個質子和一個電子組成。拿走電子，就只剩下一個裸質子：H<sup>+</sup>。所以化學家在酸鹼化學中說「質子」，指的就是 H<sup>+</sup> 離子。",

    // Brønsted–Lowry acids and bases > p
    "In the Brønsted–Lowry model, an acid–base reaction is the <em>transfer</em> of a proton from one species to another.": "在布忍斯特–勞里模型中，酸鹼反應就是質子由一個物種<em>轉移</em>到另一個物種。",

    // Brønsted–Lowry acids and bases > li
    "A <dfn data-def=\"A proton (H+) donor.\">Brønsted–Lowry acid</dfn> is a proton donor.": "<dfn data-def=\"質子 (H+) 給予體。\">布忍斯特–勞里酸 <span class=\"en-term\">(Brønsted–Lowry acid)</span></dfn>是質子給予體。",

    // Brønsted–Lowry acids and bases > data-def attribute
    "A proton (H+) donor.": "質子 (H+) 給予體。",

    // Brønsted–Lowry acids and bases > li
    "A <dfn data-def=\"A proton (H+) acceptor.\">Brønsted–Lowry base</dfn> is a proton acceptor.": "<dfn data-def=\"質子 (H+) 接受體。\">布忍斯特–勞里鹼 <span class=\"en-term\">(Brønsted–Lowry base)</span></dfn>是質子接受體。",

    // Brønsted–Lowry acids and bases > data-def attribute
    "A proton (H+) acceptor.": "質子 (H+) 接受體。",

    // Brønsted–Lowry acids and bases > p
    "To accept a proton, a base needs a lone pair of electrons. The proton bonds to that lone pair.": "鹼要接受質子，必須有一對孤電子對。質子會與這對孤電子對成鍵。",

    // Brønsted–Lowry acids and bases > aria-label attribute
    "Hydrogen chloride gives a proton to water. A curved arrow labelled H plus runs from H C l to H 2 O. The products are a chloride ion and a hydronium ion. H C l is labelled acid, proton donor. Water is labelled base, proton acceptor.": "氯化氫把質子給予水。標示為 H+ 的彎箭頭由 HCl 指向 H2O。產物是氯離子和水合氫離子。HCl 標示為酸，即質子給予體。水標示為鹼，即質子接受體。",

    // Brønsted–Lowry acids and bases > figure label
    // Conjugate acid–base pairs > figure label
    // Strong and weak acids and bases > figure label
    // pH curves for strong acid–strong base titrations > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "acid": "酸",

    // Brønsted–Lowry acids and bases > figure label
    "proton donor": "質子給予體",

    // Brønsted–Lowry acids and bases > figure label
    // Conjugate acid–base pairs > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "base": "鹼",

    // Brønsted–Lowry acids and bases > figure label
    "proton acceptor": "質子接受體",

    // Brønsted–Lowry acids and bases > figure label
    "lost H⁺": "失去 H⁺",

    // Brønsted–Lowry acids and bases > figure label
    "gained H⁺": "得到 H⁺",

    // Brønsted–Lowry acids and bases > figcaption
    "Hydrogen chloride dissolving in water. The proton moves from HCl to a lone pair on the oxygen atom of water.": "氯化氫溶於水。質子由 HCl 轉移到水中氧原子的一對孤電子對上。",

    // Brønsted–Lowry acids and bases > p
    "The product <span class=\"chem\">H3O+</span> is the <dfn data-def=\"H3O+, a water molecule that has accepted a proton. It is how a proton exists in aqueous solution.\">hydronium ion</dfn> (also called the oxonium ion). A bare proton never floats free in water: it is always attached to a water molecule. So <span class=\"chem\">H+(aq)</span> and <span class=\"chem\">H3O+(aq)</span> mean the same thing, and you may use either.": "產物 <span class=\"chem\">H3O+</span> 是<dfn data-def=\"H3O+，即接受了一個質子的水分子。質子在水溶液中就是以這種形式存在。\">水合氫離子 <span class=\"en-term\">(hydronium ion)</span></dfn>（又稱氧鎓離子）。裸質子絕不會在水中自由漂浮，它總是連接着水分子。所以 <span class=\"chem\">H+(aq)</span> 和 <span class=\"chem\">H3O+(aq)</span> 的意思相同，兩種寫法都可以用。",

    // Brønsted–Lowry acids and bases > data-def attribute
    "H3O+, a water molecule that has accepted a proton. It is how a proton exists in aqueous solution.": "H3O+，即接受了一個質子的水分子。質子在水溶液中就是以這種形式存在。",

    // Brønsted–Lowry acids and bases > h3
    "Finding the acid and the base": "找出酸和鹼",

    // Brønsted–Lowry acids and bases > p
    "Follow the proton. Compare each species on the left with the species on the right that has one H<sup>+</sup> more or one H<sup>+</sup> fewer.": "跟着質子走。把左邊每個物種，與右邊多了一個 H<sup>+</sup> 或少了一個 H<sup>+</sup> 的物種比較。",

    // Brønsted–Lowry acids and bases > p
    "<span class=\"chem\">NH3</span> becomes <span class=\"chem\">NH4+</span>: it gained a proton, so it is the base. <span class=\"chem\">H2O</span> becomes <span class=\"chem\">OH-</span>: it lost a proton, so here water is the acid.": "<span class=\"chem\">NH3</span> 變成 <span class=\"chem\">NH4+</span>：它得到一個質子，所以是鹼。<span class=\"chem\">H2O</span> 變成 <span class=\"chem\">OH-</span>：它失去一個質子，所以這裏水是酸。",

    // Brønsted–Lowry acids and bases > p
    "Proton transfer does not need water. Hydrogen chloride gas and ammonia gas react to form a white smoke of ammonium chloride. HCl donates a proton (acid) and <span class=\"chem\">NH3</span> accepts it (base).": "質子轉移並不一定需要水。氯化氫氣體和氨氣反應，會生成氯化銨的白煙。HCl 給出質子（酸），<span class=\"chem\">NH3</span> 接受質子（鹼）。",

    // Brønsted–Lowry acids and bases > common mistake > p
    "A base does not have to contain OH. Ammonia, the carbonate ion and the oxide ion are all Brønsted–Lowry bases. What every base needs is a lone pair that can accept a proton.": "鹼不一定含有 OH。氨、碳酸根離子和氧離子都是布忍斯特–勞里鹼。每種鹼都需要的，是一對能接受質子的孤電子對。",

    // Brønsted–Lowry acids and bases > exam tip (shown in English + translation) > p
    "Definitions earn a mark only with the word <b>proton</b> (or H<sup>+</sup>): “acid: proton donor”, “base: proton acceptor”. To identify the acid in an equation, name the species, for example “<span class=\"chem\">H2O</span> is the acid because it donates a proton to <span class=\"chem\">NH3</span>”.": "定義必須有 <b>proton</b>（質子）一詞（或 H<sup>+</sup>）才得分：「acid: proton donor」、「base: proton acceptor」。要在方程式中指出哪個是酸，就要點出該物種的名稱，例如：「<span class=\"chem\">H2O</span> is the acid because it donates a proton to <span class=\"chem\">NH3</span>」。",

    // Brønsted–Lowry acids and bases > not needed for IB > p
    "Lewis acids and bases (electron-pair acceptors and donors) are Additional HL, in Reactivity 3.4. The older Arrhenius definitions are not assessed.": "路易斯酸和鹼（電子對接受體和電子對給予體）屬於 HL 附加內容，在 Reactivity 3.4。較舊的阿侖尼烏斯定義不會考核。",

    // Brønsted–Lowry acids and bases > data-title attribute
    "Brønsted–Lowry acids and bases: quick check": "布忍斯特–勞里酸和鹼：快速小測",

    // Conjugate acid–base pairs > data-toc attribute
    // Conjugate acid–base pairs > h2
    "Conjugate acid–base pairs": "共軛酸鹼對",

    // Conjugate acid–base pairs > p
    "When an acid gives away its proton, what is left can take a proton back. So it is a base. Chemists call it the <dfn data-def=\"The species formed when an acid loses one proton.\">conjugate base</dfn> of the acid. In the same way, a base that has gained a proton becomes its <dfn data-def=\"The species formed when a base gains one proton.\">conjugate acid</dfn>.": "酸給出質子後，剩下的部分可以把質子取回，所以它是鹼。化學家稱它為該酸的<dfn data-def=\"酸失去一個質子後形成的物種。\">共軛鹼 <span class=\"en-term\">(conjugate base)</span></dfn>。同樣，得到質子的鹼會變成它的<dfn data-def=\"鹼得到一個質子後形成的物種。\">共軛酸 <span class=\"en-term\">(conjugate acid)</span></dfn>。",

    // Conjugate acid–base pairs > data-def attribute
    "The species formed when an acid loses one proton.": "酸失去一個質子後形成的物種。",

    // Conjugate acid–base pairs > data-def attribute
    "The species formed when a base gains one proton.": "鹼得到一個質子後形成的物種。",

    // Conjugate acid–base pairs > p
    "A <dfn data-def=\"Two species that differ by a single proton (H+).\">conjugate acid–base pair</dfn> is two species that differ by a single proton.": "<dfn data-def=\"相差一個質子 (H+) 的兩個物種。\">共軛酸鹼對 <span class=\"en-term\">(conjugate acid–base pair)</span></dfn>是相差一個質子的兩個物種。",

    // Conjugate acid–base pairs > data-def attribute
    "Two species that differ by a single proton (H+).": "相差一個質子 (H+) 的兩個物種。",

    // Conjugate acid–base pairs > table > caption
    "Some conjugate acid–base pairs": "一些共軛酸鹼對",

    // Conjugate acid–base pairs > table > th
    "Acid": "酸",

    // Conjugate acid–base pairs > table > th
    "Conjugate base": "共軛鹼",

    // Conjugate acid–base pairs > table > th
    "What changed": "有何變化",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">HCl</span>": "<span class=\"chem\">HCl</span>",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">Cl-</span>": "<span class=\"chem\">Cl-</span>",

    // Conjugate acid–base pairs > table > td
    "lost one H<sup>+</sup>: one H fewer and the charge falls by 1": "失去一個 H<sup>+</sup>：少了一個 H，電荷減少 1",

    // Conjugate acid–base pairs > table > td
    "lost one H<sup>+</sup>": "失去一個 H<sup>+</sup>",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">OH-</span>": "<span class=\"chem\">OH-</span>",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">NH4+</span>": "<span class=\"chem\">NH4+</span>",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">NH3</span>": "<span class=\"chem\">NH3</span>",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">CH3COOH</span>": "<span class=\"chem\">CH3COOH</span>",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">CH3COO-</span>": "<span class=\"chem\">CH3COO-</span>",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">HCO3-</span>": "<span class=\"chem\">HCO3-</span>",

    // Conjugate acid–base pairs > table > td
    "<span class=\"chem\">CO3^2-</span>": "<span class=\"chem\">CO3^2-</span>",

    // Conjugate acid–base pairs > p
    "Every Brønsted–Lowry reaction has <b>two</b> conjugate pairs, one on each side of the reaction. The acid on the left pairs with a base on the right. The base on the left pairs with an acid on the right.": "每個布忍斯特–勞里反應都有<b>兩個</b>共軛酸鹼對，分處反應的兩邊。左邊的酸與右邊的鹼成對，左邊的鹼與右邊的酸成對。",

    // Conjugate acid–base pairs > li
    "<span class=\"chem\">CH3COOH</span> (acid) and <span class=\"chem\">CH3COO-</span> (its conjugate base)": "<span class=\"chem\">CH3COOH</span>（酸）和 <span class=\"chem\">CH3COO-</span>（它的共軛鹼）",

    // Conjugate acid–base pairs > li
    "<span class=\"chem\">H2O</span> (base) and <span class=\"chem\">H3O+</span> (its conjugate acid)": "<span class=\"chem\">H2O</span>（鹼）和 <span class=\"chem\">H3O+</span>（它的共軛酸）",

    // Conjugate acid–base pairs > p
    "In the reverse reaction the roles swap round: <span class=\"chem\">H3O+</span> donates a proton to <span class=\"chem\">CH3COO-</span>. That is why the species on the right are called an acid and a base too.": "在逆反應中，角色會對調：<span class=\"chem\">H3O+</span> 把質子給予 <span class=\"chem\">CH3COO-</span>。這就是為甚麼右邊的物種也稱為酸和鹼。",

    // Conjugate acid–base pairs > aria-label attribute
    "The equation CH3COOH plus H2O in equilibrium with CH3COO minus plus H3O plus. A curved arrow shows H plus moving from CH3COOH to H2O. CH3COOH is the acid and CH3COO minus is its conjugate base: conjugate pair 1, joined by a solid bracket. H2O is the base and H3O plus is its conjugate acid: conjugate pair 2, joined by a dashed bracket.": "方程式 CH3COOH 加 H2O 處於平衡，生成 CH3COO 負離子加 H3O 正離子。一支彎箭頭表示 H+ 由 CH3COOH 移向 H2O。CH3COOH 是酸，CH3COO 負離子是它的共軛鹼：共軛對 1，以實線括號相連。H2O 是鹼，H3O 正離子是它的共軛酸：共軛對 2，以虛線括號相連。",

    // Conjugate acid–base pairs > figure label
    // Strong and weak acids and bases > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "conjugate base": "共軛鹼",

    // Conjugate acid–base pairs > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "conjugate acid": "共軛酸",

    // Conjugate acid–base pairs > figure label
    "conjugate pair 1": "共軛對 1",

    // Conjugate acid–base pairs > figure label
    "conjugate pair 2": "共軛對 2",

    // Conjugate acid–base pairs > figcaption
    "Two conjugate pairs in one equation. Pair 1 (solid bracket): the acid and the base it becomes. Pair 2 (dashed bracket): the base and the acid it becomes. Each pair differs by one H<sup>+</sup>.": "一條方程式中的兩個共軛對。對 1（實線括號）：酸和它變成的鹼。對 2（虛線括號）：鹼和它變成的酸。每對相差一個 H<sup>+</sup>。",

    // Conjugate acid–base pairs > widget > data-title attribute
    "Conjugate pair finder": "共軛對配對器",

    // Conjugate acid–base pairs > widget > figcaption
    "Choose a reaction. Pick a label, then tap the species it belongs to. Check your four labels; the widget then shows the two conjugate pairs.": "選擇一個反應。選一個標籤，然後點選它所屬的物種。檢查你的四個標籤後，小工具會顯示兩個共軛對。",

    // Conjugate acid–base pairs > common mistake > p
    "A conjugate pair is never two acids or two bases, and never the two reactants. If your “pair” has the same number of hydrogen atoms, or both species are on the same side of the arrow, it is not a pair. Remember the charge too: the conjugate base of <span class=\"chem\">HSO4-</span> is <span class=\"chem\">SO4^2-</span>, not <span class=\"chem\">SO4-</span>.": "共軛對絕不會是兩個酸或兩個鹼，也絕不會是兩個反應物。如果你的「對」中兩個物種的氫原子數目相同，或兩者在箭頭的同一邊，就不是共軛對。還要留意電荷：<span class=\"chem\">HSO4-</span> 的共軛鹼是 <span class=\"chem\">SO4^2-</span>，不是 <span class=\"chem\">SO4-</span>。",

    // Conjugate acid–base pairs > exam tip (shown in English + translation) > p
    "When asked to identify the conjugate pairs, give both, written as acid / base: “<span class=\"chem\">CH3COOH</span> / <span class=\"chem\">CH3COO-</span> and <span class=\"chem\">H3O+</span> / <span class=\"chem\">H2O</span>”. Both pairs must be correct for the mark.": "題目要求指出共軛對時，兩對都要寫，格式為酸 / 鹼：「<span class=\"chem\">CH3COOH</span> / <span class=\"chem\">CH3COO-</span> and <span class=\"chem\">H3O+</span> / <span class=\"chem\">H2O</span>」。兩對都正確才得分。",

    // Conjugate acid–base pairs > data-title attribute
    "Conjugate pairs: quick check": "共軛對：快速小測",

    // Amphiprotic species > data-toc attribute
    // Amphiprotic species > h2
    "Amphiprotic species": "兩性質子物種",

    // Amphiprotic species > p
    "Look again at water. With HCl it accepted a proton. With <span class=\"chem\">NH3</span> it donated one. A species that can act both as a Brønsted–Lowry acid and as a Brønsted–Lowry base is <dfn data-def=\"Able to act both as a Brønsted–Lowry acid (proton donor) and as a Brønsted–Lowry base (proton acceptor).\">amphiprotic</dfn>.": "再看看水。與 HCl 反應時，它接受了質子；與 <span class=\"chem\">NH3</span> 反應時，它給出了質子。既能作為布忍斯特–勞里酸，又能作為布忍斯特–勞里鹼的物種，稱為<dfn data-def=\"既能作為布忍斯特–勞里酸（質子給予體），又能作為布忍斯特–勞里鹼（質子接受體）。\">兩性質子物種 <span class=\"en-term\">(amphiprotic)</span></dfn>。",

    // Amphiprotic species > data-def attribute
    "Able to act both as a Brønsted–Lowry acid (proton donor) and as a Brønsted–Lowry base (proton acceptor).": "既能作為布忍斯特–勞里酸（質子給予體），又能作為布忍斯特–勞里鹼（質子接受體）。",

    // Amphiprotic species > p
    "To be amphiprotic, a species needs two things: a hydrogen atom it can lose as H<sup>+</sup>, and a lone pair that can accept an H<sup>+</sup>.": "物種要是兩性質子的，需要兩個條件：有一個可以作為 H<sup>+</sup> 失去的氫原子，以及一對可以接受 H<sup>+</sup> 的孤電子對。",

    // Amphiprotic species > h3
    "Common examples": "常見例子",

    // Amphiprotic species > li
    "<span class=\"small\">Water as an acid, then as a base</span> <span class=\"chem\">H2O + NH3 &lt;=&gt; OH- + NH4+</span><br> <span class=\"chem\">H2O + HNO3 -&gt; H3O+ + NO3-</span>": "<span class=\"small\">水先作為酸，再作為鹼</span> <span class=\"chem\">H2O + NH3 &lt;=&gt; OH- + NH4+</span><br> <span class=\"chem\">H2O + HNO3 -&gt; H3O+ + NO3-</span>",

    // Amphiprotic species > li
    "<span class=\"small\">Hydrogencarbonate as an acid, then as a base</span> <span class=\"chem\">HCO3- + OH- -&gt; CO3^2- + H2O</span><br> <span class=\"chem\">HCO3- + H3O+ -&gt; H2CO3 + H2O</span>": "<span class=\"small\">碳酸氫根離子先作為酸，再作為鹼</span> <span class=\"chem\">HCO3- + OH- -&gt; CO3^2- + H2O</span><br> <span class=\"chem\">HCO3- + H3O+ -&gt; H2CO3 + H2O</span>",

    // Amphiprotic species > li
    "<span class=\"small\">Dihydrogenphosphate as an acid, then as a base</span> <span class=\"chem\">H2PO4- + OH- -&gt; HPO4^2- + H2O</span><br> <span class=\"chem\">H2PO4- + H3O+ -&gt; H3PO4 + H2O</span>": "<span class=\"small\">磷酸二氫根離子先作為酸，再作為鹼</span> <span class=\"chem\">H2PO4- + OH- -&gt; HPO4^2- + H2O</span><br> <span class=\"chem\">H2PO4- + H3O+ -&gt; H3PO4 + H2O</span>",

    // Amphiprotic species > li
    "<span class=\"small\">An amino acid (glycine): the –COOH group donates, the –NH<sub>2</sub> group accepts</span> <span class=\"chem\">H2NCH2COOH + OH- -&gt; H2NCH2COO- + H2O</span><br> <span class=\"chem\">H2NCH2COOH + H3O+ -&gt;</span> <span class=\"chem\">H<sub>3</sub>N<sup>+</sup>CH<sub>2</sub>COOH</span> + <span class=\"chem\">H2O</span>": "<span class=\"small\">氨基酸（甘氨酸）：–COOH 基團給出質子，–NH<sub>2</sub> 基團接受質子</span> <span class=\"chem\">H2NCH2COOH + OH- -&gt; H2NCH2COO- + H2O</span><br> <span class=\"chem\">H2NCH2COOH + H3O+ -&gt;</span> <span class=\"chem\">H<sub>3</sub>N<sup>+</sup>CH<sub>2</sub>COOH</span> + <span class=\"chem\">H2O</span>",

    // Amphiprotic species > aria-label attribute
    "Two proton ladders. Top row: H2CO3, HCO3 minus and CO3 2 minus, joined by arrows that remove or add one H plus. H2CO3 can only donate, so it is an acid only. CO3 2 minus can only accept, so it is a base only. HCO3 minus is in the middle and can do both: it is amphiprotic. Bottom row: H3O plus, H2O and OH minus, with water in the middle as the amphiprotic species.": "兩條質子階梯。上排：H2CO3、HCO3 負離子和 CO3 2 負離子，以箭頭相連，箭頭表示移走或加上一個 H+。H2CO3 只能給出質子，所以只是酸。CO3 2 負離子只能接受質子，所以只是鹼。HCO3 負離子在中間，兩者皆可：它是兩性質子物種。下排：H3O 正離子、H2O 和 OH 負離子，水在中間，是兩性質子物種。",

    // Amphiprotic species > figure label
    "acid only": "只作酸",

    // Amphiprotic species > figure label
    "acid or base": "可作酸或鹼",

    // Amphiprotic species > figure label
    "base only": "只作鹼",

    // Amphiprotic species > figcaption
    "Proton ladders. A solid arrow takes a proton away (the species acts as an acid); a dashed arrow adds one (it acts as a base). Only the species in the middle can go both ways, so only those are amphiprotic.": "質子階梯。實線箭頭表示移走一個質子（物種作為酸）；虛線箭頭表示加上一個質子（物種作為鹼）。只有中間的物種兩個方向都可以，所以只有它們是兩性質子物種。",

    // Amphiprotic species > p
    "Water even reacts with itself. One molecule donates a proton and another accepts it. This happens to a tiny extent, and it is the reason pure water contains some ions (see <a href=\"#kw\"><i>K</i><sub>w</sub></a> below).": "水甚至會與自己反應：一個分子給出質子，另一個分子接受質子。這個反應只在極小程度上發生，也就是純水含有少量離子的原因（見下文的 <a href=\"#kw\"><i>K</i><sub>w</sub></a>）。",

    // Amphiprotic species > key idea > p
    "To show that a species is amphiprotic you need <b>two</b> equations: one where it donates a proton (to a base such as <span class=\"chem\">OH-</span>) and one where it accepts a proton (from an acid such as <span class=\"chem\">H3O+</span>).": "要證明某物種是兩性質子物種，你需要<b>兩條</b>方程式：一條是它給出質子（給予 <span class=\"chem\">OH-</span> 等鹼），另一條是它接受質子（來自 <span class=\"chem\">H3O+</span> 等酸）。",

    // Amphiprotic species > common mistake > p
    "The carbonate ion, <span class=\"chem\">CO3^2-</span>, is not amphiprotic: it has no hydrogen to donate. The ammonium ion, <span class=\"chem\">NH4+</span>, is not amphiprotic either: it has no lone pair left to accept another proton.": "碳酸根離子 <span class=\"chem\">CO3^2-</span> 不是兩性質子物種：它沒有可以給出的氫。銨離子 <span class=\"chem\">NH4+</span> 也不是：它已沒有孤電子對去接受另一個質子。",

    // Amphiprotic species > not needed for IB > p
    "The broader word “amphoteric” (able to react as an acid and as a base, used for oxides such as aluminium oxide) is in Structure 3.1. You are not expected to argue about the difference between amphoteric and amphiprotic.": "含義較廣的「兩性」(amphoteric)（能同時作為酸和鹼反應，用於描述氧化鋁等氧化物）在 Structure 3.1。你不需要辯論 amphoteric 和 amphiprotic 的分別。",

    // Amphiprotic species > data-title attribute
    "Amphiprotic species: quick check": "兩性質子物種：快速小測",

    // The pH scale > data-toc attribute
    // The pH scale > h2
    "The pH scale": "pH 標度",

    // The pH scale > p
    "The concentration of hydrogen ions in a solution can be anywhere from about 1 <span class=\"unit\">mol dm-3</span> down to 0.000 000 000 000 01 <span class=\"unit\">mol dm-3</span>. Numbers that small are awkward to compare. The pH scale turns them into simple numbers between about 0 and 14.": "溶液中氫離子的濃度，可以由約 1 <span class=\"unit\">mol dm-3</span> 低至 0.000 000 000 000 01 <span class=\"unit\">mol dm-3</span>。這麼小的數字很難比較。pH 標度把它們變成約 0 至 14 之間的簡單數字。",

    // The pH scale > equation > maths line
    "pH = −log<sub>10</sub>[H<sup>+</sup>] &nbsp;&nbsp;&nbsp; [H<sup>+</sup>] = 10<sup>−pH</sup>": "pH = −log<sub>10</sub>[H<sup>+</sup>] &nbsp;&nbsp;&nbsp; [H<sup>+</sup>] = 10<sup>−pH</sup>",

    // The pH scale > equation > dt
    // The pH scale > figure label
    // The pH scale > try it > data-label attribute
    // The ion product constant of water, Kw > table > th
    // The ion product constant of water, Kw > figure label
    // The ion product constant of water, Kw > try it > data-label attribute
    // pH curves for strong acid–strong base titrations > figure label
    // pH curves for strong acid–strong base titrations > try it > data-label attribute
    // widget string (assets/js/widgets-r3-1.js)
    "pH": "pH",

    // The pH scale > equation > dd
    "a number with no unit": "沒有單位的數",

    // The pH scale > equation > dd
    "concentration of hydrogen ions (or <span class=\"chem\">H3O+</span>) <span class=\"unit\">mol dm-3</span>": "氫離子（或 <span class=\"chem\">H3O+</span>）的濃度 <span class=\"unit\">mol dm-3</span>",

    // The pH scale > p
    "Three things follow from the minus sign and the logarithm.": "負號和對數帶來三個結果。",

    // The pH scale > li
    "The <b>higher</b> the [H<sup>+</sup>], the <b>lower</b> the pH.": "[H<sup>+</sup>] <b>越高</b>，pH <b>越低</b>。",

    // The pH scale > li
    "A change of <b>one</b> pH unit is a <b>tenfold</b> change in [H<sup>+</sup>]. A solution of pH 3 has ten times the [H<sup>+</sup>] of one with pH 4, and 1000 times the [H<sup>+</sup>] of one with pH 6.": "pH 相差<b>一</b>個單位，[H<sup>+</sup>] 就相差<b>十倍</b>。pH 3 的溶液，[H<sup>+</sup>] 是 pH 4 的溶液的十倍，也是 pH 6 的溶液中 [H<sup>+</sup>] 的 1000 倍。",

    // The pH scale > li
    "At 298 K, acidic solutions have pH below 7, neutral solutions pH 7 and alkaline solutions pH above 7.": "在 298 K 時，酸性溶液的 pH 低於 7，中性溶液的 pH 為 7，鹼性溶液的 pH 高於 7。",

    // The pH scale > data booklet note > p
    "pH = −log<sub>10</sub>[H<sup>+</sup>] and [H<sup>+</sup>] = 10<sup>−pH</sup> are in section 1 of the data booklet. You still need to be fluent with the log and 10<sup><i>x</i></sup> keys on your calculator.": "pH = −log<sub>10</sub>[H<sup>+</sup>] 和 [H<sup>+</sup>] = 10<sup>−pH</sup> 在數據手冊第 1 節。你仍須熟練使用計算機上的 log 和 10<sup><i>x</i></sup> 鍵。",

    // The pH scale > aria-label attribute
    "A vertical pH scale from 0 at the top to 14 at the bottom. Beside each even pH value is the hydrogen ion concentration, from 1 mol per dm cubed at pH 0 down to 10 to the minus 14 at pH 14. Everyday examples are placed at their typical pH: stomach acid about 1.5, lemon juice about 2.4, vinegar about 2.9, black coffee about 5.0, pure water 7.00, blood about 7.4, seawater about 8.1, household ammonia about 11.6 and bleach about 12.5. pH below 7 is acidic and pH above 7 is alkaline.": "一條垂直的 pH 標度，頂部是 0，底部是 14。每個偶數 pH 值旁邊標示氫離子濃度，由 pH 0 的 1 mol 每 dm 立方，到 pH 14 的 10 的負 14 次方。日常溶液標在它們的典型 pH 位置：胃酸約 1.5，檸檬汁約 2.4，醋約 2.9，黑咖啡約 5.0，純水 7.00，血液約 7.4，海水約 8.1，家用氨水約 11.6，漂白水約 12.5。pH 低於 7 是酸性，pH 高於 7 是鹼性。",

    // The pH scale > figure label
    "[H⁺] / mol dm⁻³": "[H⁺] / mol dm⁻³",

    // The pH scale > figure label
    "stomach acid": "胃酸",

    // The pH scale > figure label
    "lemon juice": "檸檬汁",

    // The pH scale > figure label
    "vinegar": "醋",

    // The pH scale > figure label
    "black coffee": "黑咖啡",

    // The pH scale > figure label
    "pure water, 7.00": "純水，7.00",

    // The pH scale > figure label
    "blood": "血液",

    // The pH scale > figure label
    "seawater": "海水",

    // The pH scale > figure label
    "household ammonia": "家用氨水",

    // The pH scale > figure label
    "bleach": "漂白水",

    // The pH scale > figure label
    "acidic: pH below 7": "酸性：pH 低於 7",

    // The pH scale > figure label
    "alkaline: pH above 7": "鹼性：pH 高於 7",

    // The pH scale > figcaption
    "The pH scale at 298 K, with typical (rounded) values for everyday solutions. Each step down the scale divides [H<sup>+</sup>] by 10 (the left column). Typical values vary from sample to sample.": "298 K 時的 pH 標度，附日常溶液的典型（約整）數值。標度每下降一級，[H<sup>+</sup>] 就除以 10（左欄）。典型數值會因樣本而異。",

    // The pH scale > widget > data-title attribute
    "pH, [H+] and [OH−]": "pH、[H+] 和 [OH−]",

    // The pH scale > widget > figcaption
    "Move the pH slider, or use the −1 and +1 buttons. Compare two solutions: the bars are drawn to an ordinary (linear) scale, so one pH unit makes one bar ten times longer than the other.": "移動 pH 滑桿，或按 −1 和 +1 鍵。比較兩個溶液：長條按一般（線性）標度繪畫，所以 pH 相差一個單位，其中一條就比另一條長十倍。",

    // The pH scale > worked example > h3
    "pH from [H<sup>+</sup>]": "由 [H<sup>+</sup>] 求 pH",

    // The pH scale > worked example > p
    "Hydrochloric acid is a strong acid: every HCl molecule gives one H<sup>+</sup> ion. Calculate the pH of 0.0250 <span class=\"unit\">mol dm-3</span> hydrochloric acid.": "鹽酸是強酸：每個 HCl 分子給出一個 H<sup>+</sup> 離子。計算 0.0250 <span class=\"unit\">mol dm-3</span> 鹽酸的 pH。",

    // The pH scale > worked example > data-title attribute
    "Find [H+]": "求 [H+]",

    // The pH scale > worked example > p
    "A strong monoprotic acid is fully ionized, so [H<sup>+</sup>] equals the acid concentration.": "強一元酸完全電離，所以 [H<sup>+</sup>] 等於酸的濃度。",

    // The pH scale > worked example > data-title attribute
    "Use the pH equation": "使用 pH 方程式",

    // The pH scale > worked example > p
    "pH is minus the logarithm (base 10) of [H<sup>+</sup>].": "pH 是 [H<sup>+</sup>] 的對數（以 10 為底）的負值。",

    // The pH scale > worked example > maths line
    "pH = −log<sub>10</sub>(0.0250) = 1.6020…": "pH = −log<sub>10</sub>(0.0250) = 1.6020…",

    // The pH scale > worked example > data-title attribute
    "Round": "約整",

    // The pH scale > worked example > p
    "pH values are normally given to 2 decimal places.": "pH 值通常取至小數點後 2 位。",

    // The pH scale > worked example > p
    "pH = 1.60": "pH = 1.60",

    // The pH scale > try it > p
    "A sample of rainwater has [H<sup>+</sup>] = 3.7 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span>. Calculate its pH to 2 decimal places.": "一份雨水樣本的 [H<sup>+</sup>] = 3.7 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span>。計算它的 pH，取至小數點後 2 位。",

    // The pH scale > try it > li
    "Use pH = −log<sub>10</sub>[H<sup>+</sup>]. Type the concentration into your calculator with the power of ten.": "使用 pH = −log<sub>10</sub>[H<sup>+</sup>]。在計算機輸入濃度時要連同 10 的冪。",

    // The pH scale > try it > li
    "The answer lies between 3 and 4, because 3.7 × 10<sup>−4</sup> lies between 10<sup>−3</sup> and 10<sup>−4</sup>.": "答案介乎 3 和 4 之間，因為 3.7 × 10<sup>−4</sup> 介乎 10<sup>−3</sup> 和 10<sup>−4</sup> 之間。",

    // The pH scale > try it > maths line
    "pH = −log<sub>10</sub>(3.7 × 10<sup>−4</sup>) = 3.4318… = 3.43": "pH = −log<sub>10</sub>(3.7 × 10<sup>−4</sup>) = 3.4318… = 3.43",

    // The pH scale > worked example > data-kicker attribute
    "Worked example 2": "例題 2",

    // The pH scale > worked example > h3
    "[H<sup>+</sup>] from pH": "由 pH 求 [H<sup>+</sup>]",

    // The pH scale > worked example > p
    "A soft drink has a pH of 4.35. Calculate [H<sup>+</sup>] in the drink.": "一種汽水的 pH 為 4.35。計算汽水中的 [H<sup>+</sup>]。",

    // The pH scale > worked example > data-title attribute
    "Rearrange": "變換公式",

    // The pH scale > worked example > p
    "The inverse of “−log<sub>10</sub>” is “10 to the power of minus”.": "「−log<sub>10</sub>」的逆運算是「10 的負冪」。",

    // The pH scale > worked example > data-title attribute
    "Substitute": "代入",

    // The pH scale > worked example > p
    "Remember the minus sign in the power.": "記得冪中的負號。",

    // The pH scale > worked example > p
    "A pH with 2 decimal places fixes [H<sup>+</sup>] to about 2 significant figures.": "pH 取小數點後 2 位，就把 [H<sup>+</sup>] 限定在大約 2 位有效數字。",

    // The pH scale > worked example > p
    "[H<sup>+</sup>] = 4.5 × 10<sup>−5</sup> mol dm<sup>−3</sup>": "[H<sup>+</sup>] = 4.5 × 10<sup>−5</sup> mol dm<sup>−3</sup>",

    // The pH scale > try it > p
    "A solution of baking soda in a cleaning product has a pH of 9.20. Calculate [H<sup>+</sup>].": "一種清潔劑中的小蘇打溶液，pH 為 9.20。計算 [H<sup>+</sup>]。",

    // The pH scale > try it > li
    "Use [H<sup>+</sup>] = 10<sup>−pH</sup>.": "使用 [H<sup>+</sup>] = 10<sup>−pH</sup>。",

    // The pH scale > try it > li
    "The answer is between 10<sup>−9</sup> and 10<sup>−10</sup> <span class=\"unit\">mol dm-3</span>.": "答案介乎 10<sup>−9</sup> 和 10<sup>−10</sup> <span class=\"unit\">mol dm-3</span> 之間。",

    // The pH scale > h3
    "Dilution and the tenfold rule": "稀釋和十倍規則",

    // The pH scale > p
    "Dilute 10 cm<sup>3</sup> of a strong acid to 100 cm<sup>3</sup> with water. [H<sup>+</sup>] becomes ten times smaller, so the pH goes up by exactly 1. Dilute it by 100 times and the pH goes up by 2. Diluting an acid makes its pH move towards 7, but water alone can never take it past 7.": "把 10 cm<sup>3</sup> 強酸用水稀釋至 100 cm<sup>3</sup>，[H<sup>+</sup>] 會變成十分之一，所以 pH 剛好上升 1。稀釋 100 倍，pH 就上升 2。稀釋酸會使它的 pH 趨向 7，但單靠加水，永遠不能使它越過 7。",

    // The pH scale > h3
    "Measuring pH": "量度 pH",

    // The pH scale > p
    "A <b>pH meter</b> has a glass electrode that you dip into the solution. It gives a reading to 1 or 2 decimal places. Calibrate it first with buffer solutions of known pH, and rinse the electrode with distilled water between samples.": "<b>pH 計</b>有一支玻璃電極，浸入溶液中使用，讀數可取至小數點後 1 或 2 位。使用前先用已知 pH 的緩衝溶液校正，每測完一個樣本，要用蒸餾水沖洗電極。",

    // The pH scale > p
    "<b>Universal indicator</b> is a mixture of indicators that turns a range of colours across the pH scale: red in strong acid, through orange and yellow, green near neutral, to blue and purple in strong alkali. You compare the colour with a chart. It gives the pH only to about the nearest whole number, and it is hard to read in a coloured solution.": "<b>通用指示劑</b>是多種指示劑的混合物，在整個 pH 標度上會呈現一系列顏色：強酸中是紅色，之後是橙色和黃色，接近中性時是綠色，強鹼中是藍色和紫色。你把顏色與比色表對照。它只能把 pH 準確至最接近的整數，而且在有顏色的溶液中很難讀。",

    // The pH scale > common mistake > p
    "pH is not proportional to [H<sup>+</sup>]. A solution of pH 2 is not “twice as acidic” as one of pH 4: its [H<sup>+</sup>] is 10<sup>2</sup> = 100 times greater. And a lower pH means <em>more</em> H<sup>+</sup>, not less.": "pH 與 [H<sup>+</sup>] 並不成正比。pH 2 的溶液並不是比 pH 4 的溶液「酸兩倍」：它的 [H<sup>+</sup>] 大 10<sup>2</sup> = 100 倍。而且 pH 越低，H<sup>+</sup> 是<em>越多</em>，不是越少。",

    // The pH scale > exam tip (shown in English + translation) > p
    "Give pH values to 2 decimal places unless the question asks otherwise. Keep the unrounded [H<sup>+</sup>] in your calculator until the last step: rounding [H<sup>+</sup>] first can shift the second decimal place.": "除非題目另有要求，pH 值取至小數點後 2 位。在最後一步之前，計算機中要保留未約整的 [H<sup>+</sup>]：先約整 [H<sup>+</sup>]，可能會令小數點後第 2 位改變。",

    // The pH scale > data-title attribute
    "pH calculations: quick check": "pH 計算：快速小測",

    // The ion product constant of water, Kw > data-toc attribute
    "The ion product of water, Kw": "水的離子積 Kw",

    // The ion product constant of water, Kw > h2
    "The ion product constant of water, <i>K</i><sub>w</sub>": "水的離子積常數 <i>K</i><sub>w</sub>",

    // The ion product constant of water, Kw > p
    "Pure water ionizes very slightly, because water is amphiprotic.": "純水只會極輕微地電離，因為水是兩性質子物種。",

    // The ion product constant of water, Kw > p
    "The product of the two ion concentrations is a constant at a given temperature. It is called the <dfn data-def=\"Kw = [H+][OH−]. At 298 K its value is 1.00 × 10^−14.\">ion product constant of water</dfn>, <i>K</i><sub>w</sub>.": "在某一溫度下，兩種離子濃度的乘積是一個常數。它稱為<dfn data-def=\"Kw = [H+][OH−]。在 298 K 時，它的值是 1.00 × 10^−14。\">水的離子積常數 <span class=\"en-term\">(ion product constant of water)</span></dfn> <i>K</i><sub>w</sub>。",

    // The ion product constant of water, Kw > data-def attribute
    "Kw = [H+][OH−]. At 298 K its value is 1.00 × 10^−14.": "Kw = [H+][OH−]。在 298 K 時，它的值是 1.00 × 10^−14。",

    // The ion product constant of water, Kw > equation > maths line
    "<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> at 298 K": "<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup> at 298 K",

    // The ion product constant of water, Kw > equation > dt
    "<i>K</i><sub>w</sub>": "<i>K</i><sub>w</sub>",

    // The ion product constant of water, Kw > equation > dd
    "ion product constant of water <span class=\"unit\">mol2 dm-6</span>": "水的離子積常數 <span class=\"unit\">mol2 dm-6</span>",

    // The ion product constant of water, Kw > equation > dd
    "hydrogen ion concentration <span class=\"unit\">mol dm-3</span>": "氫離子濃度 <span class=\"unit\">mol dm-3</span>",

    // The ion product constant of water, Kw > equation > dt
    "[OH<sup>−</sup>]": "[OH<sup>−</sup>]",

    // The ion product constant of water, Kw > equation > dd
    "hydroxide ion concentration <span class=\"unit\">mol dm-3</span>": "氫氧離子濃度 <span class=\"unit\">mol dm-3</span>",

    // The ion product constant of water, Kw > data booklet note > p
    "<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] is in section 1 of the data booklet, and its value, 1.00 × 10<sup>−14</sup> <span class=\"unit\">mol2 dm-6</span> at 298 K, is in section 2.": "<i>K</i><sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] 在數據手冊第 1 節，而它在 298 K 時的值 1.00 × 10<sup>−14</sup> <span class=\"unit\">mol2 dm-6</span> 在第 2 節。",

    // The ion product constant of water, Kw > p
    "Because the product is fixed, [H<sup>+</sup>] and [OH<sup>−</sup>] are <b>inversely</b> related. Every aqueous solution contains both ions. If one goes up, the other must go down.": "由於乘積固定，[H<sup>+</sup>] 和 [OH<sup>−</sup>] 成<b>反比</b>關係。每個水溶液都同時含有這兩種離子。其中一種增加，另一種必定減少。",

    // The ion product constant of water, Kw > table > caption
    "[H<sup>+</sup>] and [OH<sup>−</sup>] at 298 K": "298 K 時的 [H<sup>+</sup>] 和 [OH<sup>−</sup>]",

    // The ion product constant of water, Kw > table > th
    "Solution": "溶液",

    // The ion product constant of water, Kw > table > th
    "[H<sup>+</sup>] / mol dm<sup>−3</sup>": "[H<sup>+</sup>] / mol dm<sup>−3</sup>",

    // The ion product constant of water, Kw > table > th
    "[OH<sup>−</sup>] / mol dm<sup>−3</sup>": "[OH<sup>−</sup>] / mol dm<sup>−3</sup>",

    // The ion product constant of water, Kw > table > th
    // widget string (assets/js/widgets-r3-1.js)
    "acidic": "酸性",

    // The ion product constant of water, Kw > table > th
    "neutral (pure water)": "中性（純水）",

    // The ion product constant of water, Kw > table > th
    // widget string (assets/js/widgets-r3-1.js)
    "alkaline": "鹼性",

    // The ion product constant of water, Kw > p
    "A solution is <b>neutral</b> when [H<sup>+</sup>] = [OH<sup>−</sup>]. At 298 K that happens at pH 7.00.": "當 [H<sup>+</sup>] = [OH<sup>−</sup>] 時，溶液是<b>中性</b>的。在 298 K 時，這發生在 pH 7.00。",

    // The ion product constant of water, Kw > aria-label attribute
    "A graph of log of concentration against pH. The line for H plus falls from 10 to the 0 at pH 0 to 10 to the minus 14 at pH 14. The line for OH minus rises the other way. The lines cross at pH 7, where both concentrations are 10 to the minus 7. At pH 3, H plus is 10 to the minus 3 and OH minus is 10 to the minus 11: the two exponents add up to minus 14.": "濃度的對數對 pH 的圖表。H 正離子的線由 pH 0 時的 10 的 0 次方，下降至 pH 14 時的 10 的負 14 次方。OH 負離子的線則反方向上升。兩線在 pH 7 相交，此時兩者濃度都是 10 的負 7 次方。在 pH 3 時，H 正離子是 10 的負 3 次方，OH 負離子是 10 的負 11 次方：兩個指數相加得負 14。",

    // The ion product constant of water, Kw > figure label
    "equal at pH 7": "pH 7 時相等",

    // The ion product constant of water, Kw > figure label
    "exponents add up to −14": "指數相加為 −14",

    // The ion product constant of water, Kw > figure label
    "acidic (pH below 7)": "酸性（pH 低於 7）",

    // The ion product constant of water, Kw > figure label
    "alkaline (pH above 7)": "鹼性（pH 高於 7）",

    // The ion product constant of water, Kw > figure label
    "concentration / mol dm⁻³ (log scale)": "濃度 / mol dm⁻³（對數標度）",

    // The ion product constant of water, Kw > figcaption
    "[H<sup>+</sup>] (solid line) and [OH<sup>−</sup>] (dashed line) on a logarithmic axis. They cross at pH 7, where the solution is neutral. At any pH the two exponents add up to −14, because [H<sup>+</sup>][OH<sup>−</sup>] = 10<sup>−14</sup>.": "[H<sup>+</sup>]（實線）和 [OH<sup>−</sup>]（虛線）畫在對數軸上。它們在 pH 7 相交，此時溶液是中性。在任何 pH 下，兩個指數相加都是 −14，因為 [H<sup>+</sup>][OH<sup>−</sup>] = 10<sup>−14</sup>。",

    // The ion product constant of water, Kw > h3
    "pH of a strong base": "強鹼的 pH",

    // The ion product constant of water, Kw > p
    "A strong base gives you [OH<sup>−</sup>] directly. Use <i>K</i><sub>w</sub> to turn it into [H<sup>+</sup>], then find the pH.": "強鹼直接給你 [OH<sup>−</sup>]。用 <i>K</i><sub>w</sub> 把它換算成 [H<sup>+</sup>]，再求 pH。",

    // The ion product constant of water, Kw > worked example > h3
    "pH of a sodium hydroxide solution": "氫氧化鈉溶液的 pH",

    // The ion product constant of water, Kw > worked example > p
    "Calculate the pH of 0.050 <span class=\"unit\">mol dm-3</span> sodium hydroxide solution at 298 K.": "計算 298 K 時 0.050 <span class=\"unit\">mol dm-3</span> 氫氧化鈉溶液的 pH。",

    // The ion product constant of water, Kw > worked example > data-title attribute
    "Find [OH−]": "求 [OH−]",

    // The ion product constant of water, Kw > worked example > p
    "NaOH is a strong base: each formula unit gives one OH<sup>−</sup> ion.": "NaOH 是強鹼：每個化學式單位給出一個 OH<sup>−</sup> 離子。",

    // The ion product constant of water, Kw > worked example > data-title attribute
    "Use Kw to find [H+]": "用 Kw 求 [H+]",

    // The ion product constant of water, Kw > worked example > p
    "[H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup>, so divide <i>K</i><sub>w</sub> by [OH<sup>−</sup>].": "[H<sup>+</sup>][OH<sup>−</sup>] = 1.00 × 10<sup>−14</sup>，所以把 <i>K</i><sub>w</sub> 除以 [OH<sup>−</sup>]。",

    // The ion product constant of water, Kw > worked example > data-title attribute
    "Find the pH": "求 pH",

    // The ion product constant of water, Kw > worked example > p
    "Now it is an ordinary pH calculation.": "現在就是一般的 pH 計算。",

    // The ion product constant of water, Kw > worked example > maths line
    "pH = −log<sub>10</sub>(2.0 × 10<sup>−13</sup>) = 12.698…": "pH = −log<sub>10</sub>(2.0 × 10<sup>−13</sup>) = 12.698…",

    // The ion product constant of water, Kw > worked example > data-title attribute
    "Round and check": "約整和檢查",

    // The ion product constant of water, Kw > worked example > data-label attribute
    "Check": "檢查",

    // The ion product constant of water, Kw > worked example > p
    "An alkali must have pH above 7. To 2 decimal places:": "鹼性溶液的 pH 必定高於 7。取至小數點後 2 位：",

    // The ion product constant of water, Kw > worked example > p
    "pH = 12.70": "pH = 12.70",

    // The ion product constant of water, Kw > try it > p
    "Calculate the pH of 0.0080 <span class=\"unit\">mol dm-3</span> potassium hydroxide solution at 298 K.": "計算 298 K 時 0.0080 <span class=\"unit\">mol dm-3</span> 氫氧化鉀溶液的 pH。",

    // The ion product constant of water, Kw > try it > li
    "KOH is a strong base, so [OH<sup>−</sup>] = 0.0080 <span class=\"unit\">mol dm-3</span>.": "KOH 是強鹼，所以 [OH<sup>−</sup>] = 0.0080 <span class=\"unit\">mol dm-3</span>。",

    // The ion product constant of water, Kw > try it > li
    "[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0080. Then take −log<sub>10</sub>.": "[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / 0.0080。然後取 −log<sub>10</sub>。",

    // The ion product constant of water, Kw > try it > maths line
    "pH = −log<sub>10</sub>(1.25 × 10<sup>−12</sup>) = 11.90": "pH = −log<sub>10</sub>(1.25 × 10<sup>−12</sup>) = 11.90",

    // The ion product constant of water, Kw > try it > p
    "A sample of vinegar has a pH of 3.20 at 298 K. Calculate the concentration of hydroxide ions in it.": "一份醋樣本在 298 K 時的 pH 為 3.20。計算其中氫氧離子的濃度。",

    // The ion product constant of water, Kw > try it > li
    "First find [H<sup>+</sup>] = 10<sup>−3.20</sup>.": "先求 [H<sup>+</sup>] = 10<sup>−3.20</sup>。",

    // The ion product constant of water, Kw > try it > li
    "Then [OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>]. The answer is very small, because the solution is acidic.": "然後 [OH<sup>−</sup>] = <i>K</i><sub>w</sub> / [H<sup>+</sup>]。因為溶液是酸性，答案會非常小。",

    // The ion product constant of water, Kw > common mistake > p
    "An acidic solution still contains OH<sup>−</sup> ions, and an alkaline one still contains H<sup>+</sup> ions. “Acidic” means [H<sup>+</sup>] &gt; [OH<sup>−</sup>], not that there is no OH<sup>−</sup>.": "酸性溶液仍然含有 OH<sup>−</sup> 離子，鹼性溶液也仍然含有 H<sup>+</sup> 離子。「酸性」的意思是 [H<sup>+</sup>] &gt; [OH<sup>−</sup>]，並不是完全沒有 OH<sup>−</sup>。",

    // The ion product constant of water, Kw > not needed for IB > p
    "pOH and the shortcut pH + pOH = 14 are Additional HL (Reactivity 3.1.9). At SL, go through [H<sup>+</sup>] = <i>K</i><sub>w</sub> / [OH<sup>−</sup>] as above. <i>K</i><sub>w</sub> changes with temperature (an equilibrium idea from Reactivity 2.3), so 1.00 × 10<sup>−14</sup> and “neutral = pH 7” hold only at 298 K.": "pOH 和捷徑 pH + pOH = 14 屬於 HL 附加內容 (Reactivity 3.1.9)。在 SL，要像上面那樣經 [H<sup>+</sup>] = <i>K</i><sub>w</sub> / [OH<sup>−</sup>] 來計算。<i>K</i><sub>w</sub> 隨溫度改變（這是 Reactivity 2.3 的平衡概念），所以 1.00 × 10<sup>−14</sup> 和「中性 = pH 7」只在 298 K 成立。",

    // The ion product constant of water, Kw > data-title attribute
    "Kw: quick check": "Kw：快速小測",

    // Strong and weak acids and bases > data-toc attribute
    // Strong and weak acids and bases > h2
    "Strong and weak acids and bases": "強酸、弱酸、強鹼和弱鹼",

    // Strong and weak acids and bases > p
    "Acids differ in how much of the acid ionizes when it dissolves in water. This is called the <b>extent of ionization</b>.": "酸溶於水時，各種酸電離的多少不同。這稱為<b>電離程度</b>。",

    // Strong and weak acids and bases > li
    "A <dfn data-def=\"An acid that is completely ionized in aqueous solution.\">strong acid</dfn> ionizes completely in water. The reaction goes to completion, so the equation has a single arrow.": "<dfn data-def=\"在水溶液中完全電離的酸。\">強酸 <span class=\"en-term\">(strong acid)</span></dfn>在水中完全電離。反應進行至完全，所以方程式只用單箭頭。",

    // Strong and weak acids and bases > data-def attribute
    "An acid that is completely ionized in aqueous solution.": "在水溶液中完全電離的酸。",

    // Strong and weak acids and bases > li
    "A <dfn data-def=\"An acid that is only partially ionized in aqueous solution; an equilibrium is set up.\">weak acid</dfn> ionizes only partly. An equilibrium is set up, and most of the acid stays as un-ionized molecules.": "<dfn data-def=\"在水溶液中只部分電離的酸；會建立平衡。\">弱酸 <span class=\"en-term\">(weak acid)</span></dfn>只部分電離。這會建立平衡，大部分酸仍然以未電離的分子存在。",

    // Strong and weak acids and bases > data-def attribute
    "An acid that is only partially ionized in aqueous solution; an equilibrium is set up.": "在水溶液中只部分電離的酸；會建立平衡。",

    // Strong and weak acids and bases > p
    "Bases are the same. A <dfn data-def=\"A base that is completely ionized (dissociated) in aqueous solution.\">strong base</dfn> such as sodium hydroxide is fully ionized. A <dfn data-def=\"A base that is only partially ionized in aqueous solution; an equilibrium is set up.\">weak base</dfn> such as ammonia reacts with water only partly.": "鹼也是一樣。氫氧化鈉等<dfn data-def=\"在水溶液中完全電離（離解）的鹼。\">強鹼 <span class=\"en-term\">(strong base)</span></dfn>完全電離。氨等<dfn data-def=\"在水溶液中只部分電離的鹼；會建立平衡。\">弱鹼 <span class=\"en-term\">(weak base)</span></dfn>只與水部分反應。",

    // Strong and weak acids and bases > data-def attribute
    "A base that is completely ionized (dissociated) in aqueous solution.": "在水溶液中完全電離（離解）的鹼。",

    // Strong and weak acids and bases > data-def attribute
    "A base that is only partially ionized in aqueous solution; an equilibrium is set up.": "在水溶液中只部分電離的鹼；會建立平衡。",

    // Strong and weak acids and bases > p
    "The words “ionization” and “dissociation” are used for the same thing here.": "在這裏，「電離」(ionization) 和「離解」(dissociation) 兩個詞指同一回事。",

    // Strong and weak acids and bases > table > caption
    "Acids and bases to know": "需要認識的酸和鹼",

    // Strong and weak acids and bases > table > th
    "Strong": "強",

    // Strong and weak acids and bases > table > th
    "Weak (examples)": "弱（例子）",

    // Strong and weak acids and bases > table > th
    "Acids": "酸",

    // Strong and weak acids and bases > table > td
    "hydrochloric <span class=\"chem\">HCl</span>, hydrobromic <span class=\"chem\">HBr</span>, hydroiodic <span class=\"chem\">HI</span>, nitric <span class=\"chem\">HNO3</span>, sulfuric <span class=\"chem\">H2SO4</span> (its first proton)": "鹽酸（氫氯酸）<span class=\"chem\">HCl</span>、氫溴酸 <span class=\"chem\">HBr</span>、氫碘酸 <span class=\"chem\">HI</span>、硝酸 <span class=\"chem\">HNO3</span>、硫酸 <span class=\"chem\">H2SO4</span>（第一個質子）",

    // Strong and weak acids and bases > table > td
    "ethanoic acid <span class=\"chem\">CH3COOH</span> and other carboxylic acids, carbonic acid <span class=\"chem\">H2CO3</span>": "乙酸 <span class=\"chem\">CH3COOH</span> 和其他羧酸、碳酸 <span class=\"chem\">H2CO3</span>",

    // Strong and weak acids and bases > table > th
    "Bases": "鹼",

    // Strong and weak acids and bases > table > td
    "group 1 hydroxides: <span class=\"chem\">LiOH</span>, <span class=\"chem\">NaOH</span>, <span class=\"chem\">KOH</span>": "第 1 族氫氧化物：<span class=\"chem\">LiOH</span>、<span class=\"chem\">NaOH</span>、<span class=\"chem\">KOH</span>",

    // Strong and weak acids and bases > table > td
    "ammonia <span class=\"chem\">NH3</span>, amines such as <span class=\"chem\">CH3NH2</span>": "氨 <span class=\"chem\">NH3</span>、胺類，例如 <span class=\"chem\">CH3NH2</span>",

    // Strong and weak acids and bases > h3
    "Strong is not the same as concentrated": "強不等於濃",

    // Strong and weak acids and bases > p
    "<b>Strength</b> tells you the extent of ionization: what fraction of the acid has given away its proton. <b>Concentration</b> tells you how much acid is dissolved per dm<sup>3</sup>. You can have a dilute solution of a strong acid (0.001 <span class=\"unit\">mol dm-3</span> HCl) or a concentrated solution of a weak acid (glacial ethanoic acid). The dilute strong acid can even have the higher pH.": "<b>強度</b>說明電離程度：有多大比例的酸給出了質子。<b>濃度</b>說明每 dm<sup>3</sup> 溶解了多少酸。你可以有強酸的稀溶液（0.001 <span class=\"unit\">mol dm-3</span> HCl），也可以有弱酸的濃溶液（冰乙酸）。稀的強酸，pH 甚至可以比較高。",

    // Strong and weak acids and bases > widget > data-title attribute
    "Strong and weak at the same concentration": "相同濃度的強酸和弱酸",

    // Strong and weak acids and bases > widget > figcaption
    "Both beakers hold the same concentration. The particle picture shows the proportion that is ionized (water molecules are left out). Change the concentration: the pH values change, but the strong one always has the far higher ion concentration.": "兩個燒杯盛有相同的濃度。粒子圖顯示電離的比例（水分子已省略）。改變濃度：pH 值會改變，但強酸的離子濃度始終高得多。",

    // Strong and weak acids and bases > aria-label attribute
    "A ladder of five conjugate acid–base pairs. Acids from strongest at the top to weakest at the bottom: HCl, H3O plus, CH3COOH, NH4 plus, H2O. Their conjugate bases, from weakest at the top to strongest at the bottom: Cl minus, H2O, CH3COO minus, NH3, OH minus. The stronger the acid, the weaker its conjugate base.": "五個共軛酸鹼對組成的階梯。酸由上至下由最強至最弱：HCl、H3O 正離子、CH3COOH、NH4 正離子、H2O。它們的共軛鹼由上至下由最弱至最強：Cl 負離子、H2O、CH3COO 負離子、NH3、OH 負離子。酸越強，它的共軛鹼越弱。",

    // Strong and weak acids and bases > figure label
    "stronger acid": "較強的酸",

    // Strong and weak acids and bases > figure label
    "stronger base": "較強的鹼",

    // Strong and weak acids and bases > figcaption
    "The stronger an acid, the weaker its conjugate base. Reading across a row: an acid gives up H<sup>+</sup> to become its conjugate base.": "酸越強，它的共軛鹼越弱。橫向閱讀每一行：酸給出 H<sup>+</sup>，變成它的共軛鹼。",

    // Strong and weak acids and bases > h3
    "Telling them apart in the lab": "在實驗室中區分它們",

    // Strong and weak acids and bases > p
    "Compare solutions of the <b>same concentration</b>, for example 0.10 <span class=\"unit\">mol dm-3</span> HCl and 0.10 <span class=\"unit\">mol dm-3</span> <span class=\"chem\">CH3COOH</span>. The strong acid has a much higher [H<sup>+</sup>], and more ions in total.": "比較<b>相同濃度</b>的溶液，例如 0.10 <span class=\"unit\">mol dm-3</span> HCl 和 0.10 <span class=\"unit\">mol dm-3</span> <span class=\"chem\">CH3COOH</span>。強酸的 [H<sup>+</sup>] 高得多，離子的總數也較多。",

    // Strong and weak acids and bases > table > caption
    "Strong acid and weak acid of the same concentration": "相同濃度的強酸和弱酸",

    // Strong and weak acids and bases > table > th
    "Test": "測試",

    // Strong and weak acids and bases > table > th
    "Strong acid": "強酸",

    // Strong and weak acids and bases > table > th
    "Weak acid": "弱酸",

    // Strong and weak acids and bases > table > th
    "Why": "原因",

    // Strong and weak acids and bases > table > th
    "pH (meter or universal indicator)": "pH（pH 計或通用指示劑）",

    // Strong and weak acids and bases > table > td
    "lower": "較低",

    // Strong and weak acids and bases > table > td
    "higher": "較高",

    // Strong and weak acids and bases > table > td
    "higher [H<sup>+</sup>] in the strong acid": "強酸的 [H<sup>+</sup>] 較高",

    // Strong and weak acids and bases > table > th
    "electrical conductivity": "導電性",

    // Strong and weak acids and bases > table > td
    "more ions carry the current": "較多離子運載電流",

    // Strong and weak acids and bases > table > th
    "rate with magnesium or calcium carbonate": "與鎂或碳酸鈣反應的速率",

    // Strong and weak acids and bases > table > td
    "faster (more bubbles)": "較快（氣泡較多）",

    // Strong and weak acids and bases > table > td
    "slower": "較慢",

    // Strong and weak acids and bases > table > td
    "higher [H<sup>+</sup>], so more frequent successful collisions": "[H<sup>+</sup>] 較高，所以有效碰撞較頻密",

    // Strong and weak acids and bases > table > th
    "total volume of gas with excess metal or carbonate": "與過量金屬或碳酸鹽反應所產生氣體的總體積",

    // Strong and weak acids and bases > table > td
    "same": "相同",

    // Strong and weak acids and bases > table > td
    "same amount of acid; the weak acid’s equilibrium shifts to release more H<sup>+</sup> as it is used up": "酸的量相同；弱酸的平衡在酸被消耗時會移動，釋出更多 H<sup>+</sup>",

    // Strong and weak acids and bases > table > th
    "amount of alkali needed to neutralize it": "中和它所需的鹼量",

    // Strong and weak acids and bases > table > td
    "same amount of acid molecules to neutralize": "中和所需的酸分子數量相同",

    // Strong and weak acids and bases > h3
    "Which way does an acid–base equilibrium lie?": "酸鹼平衡偏向哪一邊？",

    // Strong and weak acids and bases > p
    "Every acid–base reaction has an acid on each side, competing to donate a proton. The equilibrium lies on the side of the <b>weaker</b> acid and the weaker base. For ethanoic acid in water, <span class=\"chem\">H3O+</span> is a stronger acid than <span class=\"chem\">CH3COOH</span>, so the equilibrium lies to the left: most of the acid stays as molecules. For HCl, <span class=\"chem\">H3O+</span> is the weaker acid, so the reaction goes all the way to the right. In general, the stronger an acid, the weaker its conjugate base: <span class=\"chem\">Cl-</span> has almost no tendency to take a proton back.": "每個酸鹼反應的兩邊都有一個酸，它們互相競爭給出質子。平衡會偏向<b>較弱</b>的酸和較弱的鹼那一邊。對於乙酸在水中的情況，<span class=\"chem\">H3O+</span> 是比 <span class=\"chem\">CH3COOH</span> 更強的酸，所以平衡偏向左邊：大部分酸仍以分子存在。對於 HCl，<span class=\"chem\">H3O+</span> 是較弱的酸，所以反應完全向右進行。一般來說，酸越強，它的共軛鹼越弱：<span class=\"chem\">Cl-</span> 幾乎沒有取回質子的傾向。",

    // Strong and weak acids and bases > common mistake > p
    "“A weak acid makes less hydrogen gas with magnesium” is wrong if the acid amounts are equal. It makes the same volume, just more slowly. Also, “strong” does not mean “concentrated”, and “weak” does not mean “dilute”.": "如果酸的量相同，「弱酸與鎂反應產生較少氫氣」的說法是錯的。它產生的體積相同，只是速度較慢。另外，「強」不等於「濃」，「弱」也不等於「稀」。",

    // Strong and weak acids and bases > exam tip (shown in English + translation) > p
    "When you compare a strong and a weak acid, say “of the <b>same concentration</b>”, and link the observation to [H<sup>+</sup>] or to the number of ions: “HCl is completely ionized, so it has a higher [H<sup>+</sup>] than ethanoic acid of the same concentration. So it has a lower pH, a higher conductivity and reacts faster with magnesium.”": "比較強酸和弱酸時，要說「<b>相同濃度</b>」，並把觀察結果與 [H<sup>+</sup>] 或離子數目連繫起來：「HCl 完全電離，所以它的 [H<sup>+</sup>] 比相同濃度的乙酸高。因此它的 pH 較低、導電性較高，與鎂反應也較快。」",

    // Strong and weak acids and bases > not needed for IB > p
    "At SL, strength is qualitative. Calculating the pH of a weak acid or base with <i>K</i><sub>a</sub>, <i>K</i><sub>b</sub>, p<i>K</i><sub>a</sub> or p<i>K</i><sub>b</sub> is Additional HL (Reactivity 3.1.10–3.1.11). Do not treat <span class=\"chem\">H2SO4</span> as giving two H<sup>+</sup> ions in a pH calculation unless the question tells you to.": "在 SL，強度只是定性的。利用 <i>K</i><sub>a</sub>、<i>K</i><sub>b</sub>、p<i>K</i><sub>a</sub> 或 p<i>K</i><sub>b</sub> 計算弱酸或弱鹼的 pH，屬於 HL 附加內容 (Reactivity 3.1.10–3.1.11)。除非題目要求，否則在 pH 計算中不要把 <span class=\"chem\">H2SO4</span> 當作給出兩個 H<sup>+</sup> 離子。",

    // Strong and weak acids and bases > data-title attribute
    "Strong and weak: quick check": "強和弱：快速小測",

    // Neutralization > data-toc attribute
    // Neutralization > h2
    "Neutralization": "中和作用",

    // Neutralization > p
    "An acid reacts with a base to form a <dfn data-def=\"An ionic compound formed when the hydrogen of an acid is replaced by a metal ion or an ammonium ion.\">salt</dfn> and, usually, water. This is <dfn data-def=\"The reaction of an acid with a base to form a salt and (usually) water. In aqueous solution: H+(aq) + OH−(aq) → H2O(l).\">neutralization</dfn>. The reaction is exothermic.": "酸與鹼反應，生成<dfn data-def=\"酸中的氫被金屬離子或銨離子取代後形成的離子化合物。\">鹽 <span class=\"en-term\">(salt)</span></dfn>，通常還有水。這就是<dfn data-def=\"酸與鹼反應，生成鹽和（通常還有）水。在水溶液中：H+(aq) + OH−(aq) → H2O(l)。\">中和作用 <span class=\"en-term\">(neutralization)</span></dfn>。這個反應是放熱的。",

    // Neutralization > data-def attribute
    "An ionic compound formed when the hydrogen of an acid is replaced by a metal ion or an ammonium ion.": "酸中的氫被金屬離子或銨離子取代後形成的離子化合物。",

    // Neutralization > data-def attribute
    "The reaction of an acid with a base to form a salt and (usually) water. In aqueous solution: H+(aq) + OH−(aq) → H2O(l).": "酸與鹼反應，生成鹽和（通常還有）水。在水溶液中：H+(aq) + OH−(aq) → H2O(l)。",

    // Neutralization > p
    "The salt is named from the metal (or ammonium) and the acid: hydrochloric acid gives <b>chlorides</b>, sulfuric acid gives <b>sulfates</b>, nitric acid gives <b>nitrates</b> and ethanoic acid gives <b>ethanoates</b>.": "鹽的名稱由金屬（或銨）和酸而來：鹽酸（氫氯酸）生成<b>氯化物</b>，硫酸生成<b>硫酸鹽</b>，硝酸生成<b>硝酸鹽</b>，乙酸生成<b>乙酸鹽</b>。",

    // Neutralization > aria-label attribute
    "A map of acid reactions. An acid reacts with a metal oxide to give a salt and water; with a metal hydroxide to give a salt and water; with a metal carbonate to give a salt, water and carbon dioxide; and with a metal hydrogencarbonate to give a salt, water and carbon dioxide. These four are neutralizations. A fifth, dashed arrow, acid with a reactive metal giving a salt and hydrogen, is a redox reaction and not a neutralization.": "酸的反應圖。酸與金屬氧化物反應，生成鹽和水；與金屬氫氧化物反應，生成鹽和水；與金屬碳酸鹽反應，生成鹽、水和二氧化碳；與金屬碳酸氫鹽反應，生成鹽、水和二氧化碳。這四個都是中和反應。第五個以虛線箭頭表示：酸與活潑金屬反應，生成鹽和氫氣，是氧化還原反應，不是中和反應。",

    // Neutralization > figure label
    "an acid": "酸",

    // Neutralization > figure label
    "+ metal oxide": "+ 金屬氧化物",

    // Neutralization > figure label
    "gives salt + water": "生成鹽 + 水",

    // Neutralization > figure label
    "+ metal hydroxide": "+ 金屬氫氧化物",

    // Neutralization > figure label
    "+ metal carbonate": "+ 金屬碳酸鹽",

    // Neutralization > figure label
    "gives salt + water + CO₂": "生成鹽 + 水 + CO₂",

    // Neutralization > figure label
    "+ metal hydrogencarbonate": "+ 金屬碳酸氫鹽",

    // Neutralization > figure label
    "+ reactive metal": "+ 活潑金屬",

    // Neutralization > figure label
    "gives salt + H₂: redox, not neutralization": "生成鹽 + H₂：氧化還原，不是中和",

    // Neutralization > figcaption
    "What an acid does with each kind of base. The first four are neutralizations. Acid with a metal is a different kind of reaction (Reactivity 3.2).": "酸與各種鹼的反應。首四個是中和反應。酸與金屬的反應是另一類反應 (Reactivity 3.2)。",

    // Neutralization > table > caption
    "The four reactions you must be able to write": "你必須能寫出的四個反應",

    // Neutralization > table > th
    "Acid +": "酸 +",

    // Neutralization > table > th
    "Products": "產物",

    // Neutralization > table > th
    "Example": "例子",

    // Neutralization > table > th
    "metal oxide": "金屬氧化物",

    // Neutralization > table > td
    "salt + water": "鹽 + 水",

    // Neutralization > table > td
    "<span class=\"chem\">CuO(s) + H2SO4(aq) -&gt; CuSO4(aq) + H2O(l)</span>": "<span class=\"chem\">CuO(s) + H2SO4(aq) -&gt; CuSO4(aq) + H2O(l)</span>",

    // Neutralization > table > th
    "metal hydroxide": "金屬氫氧化物",

    // Neutralization > table > td
    "<span class=\"chem\">NaOH(aq) + HCl(aq) -&gt; NaCl(aq) + H2O(l)</span>": "<span class=\"chem\">NaOH(aq) + HCl(aq) -&gt; NaCl(aq) + H2O(l)</span>",

    // Neutralization > table > th
    "metal carbonate": "金屬碳酸鹽",

    // Neutralization > table > td
    "salt + water + carbon dioxide": "鹽 + 水 + 二氧化碳",

    // Neutralization > table > td
    "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>": "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>",

    // Neutralization > table > th
    "metal hydrogencarbonate": "金屬碳酸氫鹽",

    // Neutralization > table > td
    "<span class=\"chem\">NaHCO3(s) + HCl(aq) -&gt; NaCl(aq) + H2O(l) + CO2(g)</span>": "<span class=\"chem\">NaHCO3(s) + HCl(aq) -&gt; NaCl(aq) + H2O(l) + CO2(g)</span>",

    // Neutralization > p
    "Ammonia is a base too. It accepts the proton directly, so it forms an ammonium salt with no water: <span class=\"chem\">NH3(aq) + HNO3(aq) -&gt; NH4NO3(aq)</span>.": "氨也是鹼。它直接接受質子，所以生成銨鹽而沒有水：<span class=\"chem\">NH3(aq) + HNO3(aq) -&gt; NH4NO3(aq)</span>。",

    // Neutralization > h3
    "The ionic equation": "離子方程式",

    // Neutralization > p
    "In a reaction between a strong acid and a strong base in solution, the metal ion and the acid’s anion do not change. They are <b>spectator ions</b>. Leave them out and every such reaction has the same ionic equation:": "在強酸與強鹼在溶液中的反應裏，金屬離子和酸的陰離子都沒有改變。它們是<b>旁觀離子</b>。把它們省略後，每個這類反應都有相同的離子方程式：",

    // Neutralization > p
    "For a carbonate the ionic equation is <span class=\"chem\">CO3^2-(aq) + 2H+(aq) -&gt; H2O(l) + CO2(g)</span>. Each one is a proton transfer: the base (<span class=\"chem\">OH-</span>, <span class=\"chem\">O^2-</span>, <span class=\"chem\">CO3^2-</span> or <span class=\"chem\">HCO3-</span>) accepts protons from the acid.": "對於碳酸鹽，離子方程式是 <span class=\"chem\">CO3^2-(aq) + 2H+(aq) -&gt; H2O(l) + CO2(g)</span>。每一個都是質子轉移：鹼（<span class=\"chem\">OH-</span>、<span class=\"chem\">O^2-</span>、<span class=\"chem\">CO3^2-</span> 或 <span class=\"chem\">HCO3-</span>）從酸接受質子。",

    // Neutralization > worked example > h3
    "Writing a neutralization equation": "寫出中和反應方程式",

    // Neutralization > worked example > p
    "Formulate a balanced equation, with state symbols, for the reaction of nitric acid with solid calcium carbonate.": "擬定硝酸與固體碳酸鈣反應的配平方程式，並附上物態符號。",

    // Neutralization > worked example > data-title attribute
    "Name the products": "寫出產物名稱",

    // Neutralization > worked example > p
    "Acid + carbonate gives a salt, water and carbon dioxide. Nitric acid makes nitrates.": "酸 + 碳酸鹽生成鹽、水和二氧化碳。硝酸生成硝酸鹽。",

    // Neutralization > worked example > maths line
    "calcium nitrate + water + carbon dioxide": "硝酸鈣 + 水 + 二氧化碳",

    // Neutralization > worked example > data-title attribute
    "Write the salt formula from the ion charges": "由離子電荷寫出鹽的化學式",

    // Neutralization > worked example > p
    "The charges must cancel: one <span class=\"chem\">Ca^2+</span> needs two <span class=\"chem\">NO3-</span>.": "電荷必須互相抵銷：一個 <span class=\"chem\">Ca^2+</span> 需要兩個 <span class=\"chem\">NO3-</span>。",

    // Neutralization > worked example > maths line
    "<span class=\"chem\">Ca^2+</span> and <span class=\"chem\">NO3-</span> → <span class=\"chem\">Ca(NO3)2</span>": "<span class=\"chem\">Ca^2+</span> and <span class=\"chem\">NO3-</span> → <span class=\"chem\">Ca(NO3)2</span>",

    // Neutralization > worked example > data-title attribute
    "Write and balance": "寫出方程式並配平",

    // Neutralization > worked example > p
    "The salt has two nitrate ions, so two <span class=\"chem\">HNO3</span> are needed. Then check H, C and O.": "鹽含有兩個硝酸根離子，所以需要兩個 <span class=\"chem\">HNO3</span>。然後檢查 H、C 和 O。",

    // Neutralization > worked example > data-title attribute
    "Add state symbols": "加上物態符號",

    // Neutralization > worked example > p
    "The salt is soluble, water is a liquid and carbon dioxide is a gas.": "鹽是可溶的，水是液體，二氧化碳是氣體。",

    // Neutralization > worked example > p
    "<span class=\"chem\">CaCO3(s) + 2HNO3(aq) -&gt; Ca(NO3)2(aq) + H2O(l) + CO2(g)</span>": "<span class=\"chem\">CaCO3(s) + 2HNO3(aq) -&gt; Ca(NO3)2(aq) + H2O(l) + CO2(g)</span>",

    // Neutralization > common mistake > p
    "Acid + carbonate gives carbon dioxide, not hydrogen. Hydrogen comes from acid + a reactive metal, and that is a redox reaction (Reactivity 3.2), not a neutralization.": "酸 + 碳酸鹽生成二氧化碳，不是氫氣。氫氣來自酸 + 活潑金屬，那是氧化還原反應 (Reactivity 3.2)，不是中和反應。",

    // Neutralization > exam tip (shown in English + translation) > p
    "Get the salt formula right first, from the ion charges, then balance. State symbols are needed only when the question asks for them. An ionic equation must balance in charge as well as in atoms.": "先由離子電荷寫對鹽的化學式，然後才配平。只有題目要求時，才需要寫物態符號。離子方程式除了原子數目，電荷也必須平衡。",

    // Neutralization > data-title attribute
    "Neutralization: quick check": "中和作用：快速小測",

    // pH curves for strong acid–strong base titrations > data-toc attribute
    "pH curves": "pH 曲線",

    // pH curves for strong acid–strong base titrations > h2
    "pH curves for strong acid–strong base titrations": "強酸–強鹼滴定的 pH 曲線",

    // pH curves for strong acid–strong base titrations > p
    "In a titration, a solution from a burette is added a little at a time to a measured volume of another solution in a conical flask. If you measure the pH after each addition, with a pH meter or a pH probe and data logger, and plot it against the volume added, you get a <dfn data-def=\"A graph of pH against the volume of titrant added during a titration.\">pH curve</dfn>.": "在滴定中，把滴定管中的溶液逐少加入錐形瓶內已量度體積的另一種溶液。如果在每次加入後都量度 pH（用 pH 計或 pH 探頭連數據記錄器），再把 pH 對所加體積作圖，就得到 <dfn data-def=\"滴定過程中，pH 對所加滴定劑體積的圖表。\">pH 曲線 <span class=\"en-term\">(pH curve)</span></dfn>。",

    // pH curves for strong acid–strong base titrations > data-def attribute
    "A graph of pH against the volume of titrant added during a titration.": "滴定過程中，pH 對所加滴定劑體積的圖表。",

    // pH curves for strong acid–strong base titrations > p
    "The <dfn data-def=\"The point at which stoichiometrically equivalent amounts of acid and base have reacted.\">equivalence point</dfn> is the point at which the amounts of acid and base added are exactly enough to react with each other, as the equation says.": "<dfn data-def=\"酸和鹼按化學計量比相等的量剛好反應完畢的一點。\">等當點 <span class=\"en-term\">(equivalence point)</span></dfn>是所加的酸和鹼的量剛好足夠按方程式互相反應的一點。",

    // pH curves for strong acid–strong base titrations > data-def attribute
    "The point at which stoichiometrically equivalent amounts of acid and base have reacted.": "酸和鹼按化學計量比相等的量剛好反應完畢的一點。",

    // pH curves for strong acid–strong base titrations > widget > data-title attribute
    "Titration curve: strong acid and strong base": "滴定曲線：強酸和強鹼",

    // pH curves for strong acid–strong base titrations > widget > figcaption
    "Move the burette slider to add the solution. The readout gives the amount in excess and the pH. Try “acid added to base” to see the same curve upside down, and change a concentration to move the equivalence point.": "移動滴定管滑桿來加入溶液。讀數顯示過量的量和 pH。試試「酸加入鹼」，看看上下倒轉的同一條曲線，並改變濃度，看等當點如何移動。",

    // pH curves for strong acid–strong base titrations > aria-label attribute
    "Titration apparatus. A burette holding the base is clamped above a conical flask holding the acid. A tap controls the flow, one drop at a time. A pH probe dips into the flask and is wired to a pH meter that shows the pH.": "滴定儀器。盛着鹼的滴定管夾在盛着酸的錐形瓶上方。活塞控制流量，一次一滴。一支 pH 探頭浸入錐形瓶中，並以電線連接到顯示 pH 的 pH 計。",

    // pH curves for strong acid–strong base titrations > figure label
    "pH meter": "pH 計",

    // pH curves for strong acid–strong base titrations > figure label
    "burette": "滴定管",

    // pH curves for strong acid–strong base titrations > figure label
    "(holds the base)": "（盛着鹼）",

    // pH curves for strong acid–strong base titrations > figure label
    "tap": "活塞",

    // pH curves for strong acid–strong base titrations > figure label
    "one drop": "一次",

    // pH curves for strong acid–strong base titrations > figure label
    "at a time": "一滴",

    // pH curves for strong acid–strong base titrations > figure label
    "conical flask": "錐形瓶",

    // pH curves for strong acid–strong base titrations > figure label
    "pH probe": "pH 探頭",

    // pH curves for strong acid–strong base titrations > figure label
    "swirl, or stir,": "每次加入後",

    // pH curves for strong acid–strong base titrations > figure label
    "after each addition": "搖動或攪拌",

    // pH curves for strong acid–strong base titrations > figcaption
    "The apparatus for a titration with a pH meter. The reading on the meter, plotted against the volume from the burette, gives the pH curve.": "用 pH 計進行滴定的儀器。把計上的讀數對滴定管所加的體積作圖，就得到 pH 曲線。",

    // pH curves for strong acid–strong base titrations > h3
    "The features to know": "要認識的特徵",

    // pH curves for strong acid–strong base titrations > p
    "For a strong acid in the flask with a strong base added (for example 25.00 cm<sup>3</sup> of 0.100 <span class=\"unit\">mol dm-3</span> HCl with 0.100 <span class=\"unit\">mol dm-3</span> NaOH):": "對於錐形瓶中盛強酸、加入強鹼的情況（例如 25.00 cm<sup>3</sup> 0.100 <span class=\"unit\">mol dm-3</span> HCl 加入 0.100 <span class=\"unit\">mol dm-3</span> NaOH）：",

    // pH curves for strong acid–strong base titrations > li
    "<b>Intercept with the pH axis.</b> The curve starts at the pH of the acid alone: −log<sub>10</sub>(0.100) = 1.00.": "<b>與 pH 軸的交點。</b>曲線由單獨的酸的 pH 開始：−log<sub>10</sub>(0.100) = 1.00。",

    // pH curves for strong acid–strong base titrations > li
    "<b>A slow rise.</b> Most of the H<sup>+</sup> is still there, so the pH climbs only slowly. Even when 90% of the acid has been neutralized (22.50 cm<sup>3</sup> of base), the pH has risen by only about 1.3 units, to 2.28.": "<b>緩慢上升。</b>大部分 H<sup>+</sup> 仍然存在，所以 pH 只是緩慢上升。即使已有 90% 的酸被中和（加入 22.50 cm<sup>3</sup> 鹼），pH 也只是上升了約 1.3 個單位，至 2.28。",

    // pH curves for strong acid–strong base titrations > li
    "<b>A steep, almost vertical section</b> around the equivalence point, from about pH 3 to about pH 11. One drop of base changes the pH by several units.": "在等當點附近有<b>一段陡峭、近乎垂直的部分</b>，由約 pH 3 到約 pH 11。一滴鹼就令 pH 改變幾個單位。",

    // pH curves for strong acid–strong base titrations > li
    "<b>The equivalence point</b> is in the middle of the vertical section, at pH 7.00 (at 298 K) and at the volume where amount of base = amount of acid: here 25.00 cm<sup>3</sup>.": "<b>等當點</b>位於垂直部分的中間，在 pH 7.00（298 K 時），以及鹼的量 = 酸的量的體積處：這裏是 25.00 cm<sup>3</sup>。",

    // pH curves for strong acid–strong base titrations > li
    "<b>A flattening off</b> after the equivalence point, rising slowly towards the pH of the base itself (pH 13.00 for 0.100 <span class=\"unit\">mol dm-3</span> NaOH).": "等當點之後<b>漸趨平坦</b>，緩慢上升，趨向鹼本身的 pH（0.100 <span class=\"unit\">mol dm-3</span> NaOH 的 pH 為 13.00）。",

    // pH curves for strong acid–strong base titrations > aria-label attribute
    "A sketch of the pH curve for 25.00 cubic centimetres of 0.100 mol per dm cubed hydrochloric acid titrated with 0.100 mol per dm cubed sodium hydroxide. The curve starts at pH 1.00 and rises slowly. It then rises almost vertically, from about pH 3 to about pH 11, around the equivalence point at 25.00 cubic centimetres and pH 7.00. After that it flattens and levels off near pH 13.": "25.00 立方厘米 0.100 mol 每 dm 立方鹽酸，以 0.100 mol 每 dm 立方氫氧化鈉滴定的 pH 曲線略圖。曲線由 pH 1.00 開始，緩慢上升。然後在等當點（25.00 立方厘米、pH 7.00）附近近乎垂直地上升，由約 pH 3 到約 pH 11。之後曲線變得平坦，在 pH 13 附近趨於穩定。",

    // pH curves for strong acid–strong base titrations > figure label
    "start: pH 1.00": "起點：pH 1.00",

    // pH curves for strong acid–strong base titrations > figure label
    "slow rise": "緩慢上升",

    // pH curves for strong acid–strong base titrations > figure label
    "steep section,": "陡峭部分，",

    // pH curves for strong acid–strong base titrations > figure label
    "pH 3 to 11": "pH 3 至 11",

    // pH curves for strong acid–strong base titrations > figure label
    // widget string (assets/js/widgets-r3-1.js)
    "equivalence point": "等當點",

    // pH curves for strong acid–strong base titrations > figure label
    "levels off near pH 13": "在 pH 13 附近趨穩",

    // pH curves for strong acid–strong base titrations > figure label
    "volume of NaOH added / cm³": "所加 NaOH 的體積 / cm³",

    // pH curves for strong acid–strong base titrations > figcaption
    "The five features on one curve (25.00 cm<sup>3</sup> of 0.100 mol dm<sup>−3</sup> HCl with 0.100 mol dm<sup>−3</sup> NaOH). The equivalence point is the middle of the steep section.": "一條曲線上的五個特徵（25.00 cm<sup>3</sup> 0.100 mol dm<sup>−3</sup> HCl 加入 0.100 mol dm<sup>−3</sup> NaOH）。等當點在陡峭部分的中間。",

    // pH curves for strong acid–strong base titrations > p
    "The pH at the equivalence point is 7 because the solution then holds only a salt of a strong acid and a strong base, such as NaCl, in water.": "等當點的 pH 是 7，因為這時溶液只含有強酸和強鹼所生成的鹽（例如 NaCl）在水中的溶液。",

    // pH curves for strong acid–strong base titrations > p
    "If acid is added from the burette to a base in the flask, the curve has the same features upside down: it starts high, falls slowly, drops steeply through pH 7 at the equivalence point, and levels off at a low pH.": "如果是由滴定管把酸加入錐形瓶中的鹼，曲線有相同的特徵，只是上下倒轉：它由高 pH 開始，緩慢下降，在等當點急降並經過 pH 7，最後在低 pH 趨於平穩。",

    // pH curves for strong acid–strong base titrations > worked example > h3
    "Using a pH curve": "使用 pH 曲線",

    // pH curves for strong acid–strong base titrations > worked example > p
    "25.00 cm<sup>3</sup> of hydrochloric acid is titrated with 0.100 <span class=\"unit\">mol dm-3</span> sodium hydroxide. The pH curve has its vertical section, and pH 7, at 21.60 cm<sup>3</sup>. Determine the concentration of the acid, and the pH at which the curve starts.": "用 0.100 <span class=\"unit\">mol dm-3</span> 氫氧化鈉滴定 25.00 cm<sup>3</sup> 鹽酸。pH 曲線的垂直部分和 pH 7 出現在 21.60 cm<sup>3</sup>。求酸的濃度，以及曲線的起始 pH。",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Read the equivalence volume": "讀出等當點的體積",

    // pH curves for strong acid–strong base titrations > worked example > p
    "The equivalence point is the middle of the steep section.": "等當點是陡峭部分的中間。",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Amount of base added": "所加鹼的量",

    // pH curves for strong acid–strong base titrations > worked example > p
    "<i>n</i> = <i>cV</i>, with the volume in dm<sup>3</sup>.": "<i>n</i> = <i>cV</i>，體積以 dm<sup>3</sup> 為單位。",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Use the 1 : 1 ratio": "使用 1 : 1 的比例",

    // pH curves for strong acid–strong base titrations > worked example > p
    "<span class=\"chem\">HCl + NaOH -&gt; NaCl + H2O</span>, so the amount of acid equals the amount of base.": "<span class=\"chem\">HCl + NaOH -&gt; NaCl + H2O</span>，所以酸的量等於鹼的量。",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Concentration of the acid": "酸的濃度",

    // pH curves for strong acid–strong base titrations > worked example > p
    "Divide by the volume of acid in dm<sup>3</sup>.": "除以酸的體積（以 dm<sup>3</sup> 為單位）。",

    // pH curves for strong acid–strong base titrations > worked example > data-title attribute
    "Starting pH": "起始 pH",

    // pH curves for strong acid–strong base titrations > worked example > p
    "Before any base is added, [H<sup>+</sup>] equals the acid concentration (strong acid).": "在加入任何鹼之前，[H<sup>+</sup>] 等於酸的濃度（強酸）。",

    // pH curves for strong acid–strong base titrations > worked example > maths line
    "pH = −log<sub>10</sub>(0.0864) = 1.063… = <b>1.06</b>": "pH = −log<sub>10</sub>(0.0864) = 1.063… = <b>1.06</b>",

    // pH curves for strong acid–strong base titrations > worked example > p
    "c(HCl) = 0.0864 mol dm<sup>−3</sup>; the curve starts at pH 1.06": "c(HCl) = 0.0864 mol dm<sup>−3</sup>；曲線由 pH 1.06 開始",

    // pH curves for strong acid–strong base titrations > try it > p
    "20.00 cm<sup>3</sup> of nitric acid is titrated with 0.150 <span class=\"unit\">mol dm-3</span> potassium hydroxide. The equivalence point is at 16.80 cm<sup>3</sup>. Calculate the concentration of the nitric acid.": "用 0.150 <span class=\"unit\">mol dm-3</span> 氫氧化鉀滴定 20.00 cm<sup>3</sup> 硝酸。等當點在 16.80 cm<sup>3</sup>。計算硝酸的濃度。",

    // pH curves for strong acid–strong base titrations > try it > li
    "Find the amount of KOH: <i>n</i> = <i>cV</i>, with <i>V</i> in dm<sup>3</sup>.": "求 KOH 的量：<i>n</i> = <i>cV</i>，<i>V</i> 以 dm<sup>3</sup> 為單位。",

    // pH curves for strong acid–strong base titrations > try it > li
    "<span class=\"chem\">HNO3 + KOH -&gt; KNO3 + H2O</span> is 1 : 1. Divide the amount of acid by 0.02000 dm<sup>3</sup>.": "<span class=\"chem\">HNO3 + KOH -&gt; KNO3 + H2O</span> 是 1 : 1。把酸的量除以 0.02000 dm<sup>3</sup>。",

    // pH curves for strong acid–strong base titrations > try it > p
    "Use your answer above. At what pH does the pH curve for this titration start?": "利用你上面的答案。這個滴定的 pH 曲線由哪個 pH 開始？",

    // pH curves for strong acid–strong base titrations > try it > li
    "Nitric acid is a strong acid, so [H<sup>+</sup>] equals its concentration.": "硝酸是強酸，所以 [H<sup>+</sup>] 等於它的濃度。",

    // pH curves for strong acid–strong base titrations > try it > li
    "pH = −log<sub>10</sub>(0.126). A concentration above 0.1 <span class=\"unit\">mol dm-3</span> gives a pH below 1.": "pH = −log<sub>10</sub>(0.126)。濃度高於 0.1 <span class=\"unit\">mol dm-3</span>，pH 就低於 1。",

    // pH curves for strong acid–strong base titrations > try it > maths line
    "pH = −log<sub>10</sub>(0.126) = 0.8996… = 0.90": "pH = −log<sub>10</sub>(0.126) = 0.8996… = 0.90",

    // pH curves for strong acid–strong base titrations > h3
    "Doing the titration well": "做好滴定",

    // pH curves for strong acid–strong base titrations > li
    "Rinse the burette with the solution it will hold, and the pipette with the solution it will deliver. Rinse the conical flask with distilled water only.": "用將要盛載的溶液沖洗滴定管，用將要轉移的溶液沖洗移液管。錐形瓶只用蒸餾水沖洗。",

    // pH curves for strong acid–strong base titrations > li
    "Read the burette at the bottom of the meniscus, at eye level. A burette reading has an uncertainty of ±0.05 cm<sup>3</sup>, and a titre (the difference of two readings) ±0.10 cm<sup>3</sup>.": "讀取滴定管讀數時，視線與彎月面最低處齊平。滴定管讀數的不確定度是 ±0.05 cm<sup>3</sup>，而滴定量（兩個讀數之差）的不確定度是 ±0.10 cm<sup>3</sup>。",

    // pH curves for strong acid–strong base titrations > li
    "Add the solution drop by drop near the equivalence point, and swirl. Repeat until you have concordant titres (within 0.10 cm<sup>3</sup> of each other).": "接近等當點時要逐滴加入溶液，並搖動。重複實驗，直至得到一致的滴定量（彼此相差在 0.10 cm<sup>3</sup> 以內）。",

    // pH curves for strong acid–strong base titrations > common mistake > p
    "The equivalence point is not where the curve starts to level off. It is the midpoint of the steep section. And the starting pH depends on the concentration of the acid: 0.0100 <span class=\"unit\">mol dm-3</span> HCl starts at pH 2.00, not 1.": "等當點並不是曲線開始變平坦的地方，而是陡峭部分的中點。而且起始 pH 取決於酸的濃度：0.0100 <span class=\"unit\">mol dm-3</span> HCl 由 pH 2.00 開始，不是 1。",

    // pH curves for strong acid–strong base titrations > exam tip (shown in English + translation) > p
    "A “sketch” of a pH curve earns marks for: the correct starting pH; a gradual rise; a vertical section at the equivalence volume; pH 7 at the equivalence point; and levelling off at a high pH. Label both axes: “pH” and “volume of base added / cm<sup>3</sup>”.": "pH 曲線的「略圖」在以下各項得分：正確的起始 pH；逐漸上升；在等當點體積處有垂直部分；等當點的 pH 為 7；最後在高 pH 趨於平穩。兩條軸都要標示：「pH」和「volume of base added / cm<sup>3</sup>」。",

    // pH curves for strong acid–strong base titrations > not needed for IB > p
    "Only monoprotic acids are assessed here, so no curves with two steps (such as <span class=\"chem\">H2SO4</span> or <span class=\"chem\">H3PO4</span>). Curves involving weak acids or weak bases, buffer regions, reading p<i>K</i><sub>a</sub> from a curve, and choosing an indicator are Additional HL (Reactivity 3.1.13–3.1.15).": "這裏只考核一元酸，所以不會有兩個階段的曲線（例如 <span class=\"chem\">H2SO4</span> 或 <span class=\"chem\">H3PO4</span>）。涉及弱酸或弱鹼的曲線、緩衝區、由曲線讀取 p<i>K</i><sub>a</sub>，以及選擇指示劑，都屬於 HL 附加內容 (Reactivity 3.1.13–3.1.15)。",

    // pH curves for strong acid–strong base titrations > data-title attribute
    "pH curves: quick check": "pH 曲線：快速小測",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "連繫各部分",

    // Linking it up > p
    "These questions connect this topic to others, with short answers.": "這些問題把本課題與其他課題連繫起來，並附有簡短答案。",

    // Linking it up > h3
    "How does a titration find a concentration?": "滴定如何求出濃度？",

    // Linking it up > p
    "A neutralization goes to completion in a known ratio. At the equivalence point, the amount of the base you added (<i>n</i> = <i>cV</i>) tells you the amount of acid in the flask, through the mole ratio in the equation. A pH curve or an indicator shows you when you have reached that point. (Reactivity 2.1)": "中和反應按已知的比例進行至完全。在等當點，你加入的鹼的量 (<i>n</i> = <i>cV</i>)，透過方程式中的摩爾比，就能說明錐形瓶中酸的量。pH 曲線或指示劑會顯示你甚麼時候到達這一點。(Reactivity 2.1)",

    // Linking it up > h3
    "Why does a weak acid form an equilibrium?": "為甚麼弱酸會形成平衡？",

    // Linking it up > p
    "The ionization of a weak acid is reversible: the conjugate base takes protons back. A dynamic equilibrium forms, with the forward and backward rates equal. When H<sup>+</sup> is removed by a metal or a base, the equilibrium shifts to the right and more acid ionizes, which is why the total amount of gas is the same as for a strong acid. (Reactivity 2.3)": "弱酸的電離是可逆的：共軛鹼會把質子取回。這就形成動態平衡，正反應和逆反應的速率相等。當金屬或鹼移走 H<sup>+</sup> 時，平衡向右移動，更多酸電離，所以氣體的總量與強酸相同。(Reactivity 2.3)",

    // Linking it up > h3
    "How are oxides linked to acids and bases?": "氧化物與酸和鹼有何關係？",

    // Linking it up > p
    "Metal oxides are basic: their oxide ions accept protons, so they neutralize acids. Many non-metal oxides react with water to form acids, for example <span class=\"chem\">CO2</span> gives carbonic acid. This is behind acid rain and ocean acidification. (Structure 3.1)": "金屬氧化物是鹼性的：它們的氧離子接受質子，所以能中和酸。許多非金屬氧化物與水反應生成酸，例如 <span class=\"chem\">CO2</span> 生成碳酸。這是酸雨和海洋酸化背後的原因。(Structure 3.1)",

    // Linking it up > Additional HL > h3
    "Why are logarithmic scales useful for [H<sup>+</sup>]?": "為甚麼對數標度適用於 [H<sup>+</sup>]？",

    // Linking it up > Additional HL > p
    "[H<sup>+</sup>] spans about 14 powers of ten. A log scale squeezes this range into numbers from about 0 to 14, and makes a tenfold change look like a step of 1. Successive ionization energies (Structure 1.3) are plotted on a log scale for the same reason.": "[H<sup>+</sup>] 跨越約 14 個數量級。對數標度把這個範圍壓縮成約 0 至 14 的數字，並使十倍的變化看起來只是 1 的一步。逐級電離能 (Structure 1.3) 也出於同一原因用對數標度作圖。",

    // Linking it up > Additional HL > h3
    "How are polyatomic anions related to common acids?": "多原子陰離子與常見的酸有何關係？",

    // Linking it up > Additional HL > p
    "Many polyatomic anions are conjugate bases of common acids: <span class=\"chem\">NO3-</span> of nitric acid, <span class=\"chem\">HSO4-</span> of sulfuric acid, <span class=\"chem\">CH3COO-</span> of ethanoic acid. The stronger the acid, the more stable (and the weaker as a base) its conjugate anion. (Structure 2.1)": "許多多原子陰離子是常見酸的共軛鹼：<span class=\"chem\">NO3-</span> 是硝酸的共軛鹼，<span class=\"chem\">HSO4-</span> 是硫酸的共軛鹼，<span class=\"chem\">CH3COO-</span> 是乙酸的共軛鹼。酸越強，它的共軛陰離子越穩定（作為鹼則越弱）。(Structure 2.1)",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "試題練習",

    // Exam-style practice > p
    "Three sets, from first steps to level 7. Questions you have not yet answered correctly come first. All questions are original and written in the style of the IB papers.": "共三組，由入門步驟到 7 級。你未曾答對的題目會排在最前。所有題目都是原創，按 IB 試卷的風格撰寫。",

    // Exam-style practice > data-title attribute
    "Foundation: one idea at a time": "基礎：一次掌握一個概念",

    // Exam-style practice > data-title attribute
    "Exam standard": "考試水平",

    // Exam-style practice > data-title attribute
    "Challenge: level 7": "挑戰：7 級",

    // Exam-style practice > p
    "<a class=\"btn\" href=\"../practice.html\">Open the practice arena</a>": "<a class=\"btn\" href=\"../practice.html\">開啟練習場</a>",

    // Where this topic continues > data-toc attribute
    "Next: Additional HL": "下一頁：HL 附加內容",

    // Where this topic continues > h2
    "Where this topic continues": "本課題的延續",

    // Where this topic continues > p
    "This is the end of the SL and HL core for Reactivity 3.1. SL students have now finished the topic.": "這是 Reactivity 3.1 的 SL 和 HL 核心內容的終點。SL 同學至此已完成這個課題。",

    // Where this topic continues > p
    "HL students continue on the Additional HL page. It covers pOH, <i>K</i><sub>a</sub>, <i>K</i><sub>b</sub>, p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub>, the pH of salt solutions, pH curves for all four combinations of strong and weak acids and bases, indicators, and buffer solutions.": "HL 同學請繼續學習 HL 附加內容頁。內容包括 pOH、<i>K</i><sub>a</sub>、<i>K</i><sub>b</sub>、p<i>K</i><sub>a</sub> 和 p<i>K</i><sub>b</sub>、鹽溶液的 pH、強弱酸和強弱鹼四種組合的 pH 曲線、指示劑和緩衝溶液。",

    // Where this topic continues > p
    "<a class=\"btn btn--primary\" href=\"r3-1h.html\">Go to 3.1 Additional HL</a>": "<a class=\"btn btn--primary\" href=\"r3-1h.html\">前往 3.1 HL 附加內容</a>",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrogen chloride + water": "氯化氫 + 水",

    // widget string (assets/js/widgets-r3-1.js)
    "HCl is a strong acid, so the arrow is one way. Water accepts the proton on a lone pair of its oxygen atom.": "HCl 是強酸，所以箭頭是單向的。水以氧原子上的一對孤電子對接受質子。",

    // widget string (assets/js/widgets-r3-1.js)
    "ammonia + water": "氨 + 水",

    // widget string (assets/js/widgets-r3-1.js)
    "Here water is the acid. The base comes first in this equation, so do not label by position.": "這裏水是酸。這條方程式中鹼排在前面，所以不要按位置貼標籤。",

    // widget string (assets/js/widgets-r3-1.js)
    "ethanoic acid + water": "乙酸 + 水",

    // widget string (assets/js/widgets-r3-1.js)
    "Only the H of the –COOH group is donated. The three H atoms on the carbon stay put.": "只有 –COOH 基團中的 H 會給出。碳原子上的三個 H 原子保持不動。",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrogencarbonate + hydroxide": "碳酸氫根離子 + 氫氧離子",

    // widget string (assets/js/widgets-r3-1.js)
    "Hydrogencarbonate acts as an acid here. Compare the next reaction, where it acts as a base: it is amphiprotic.": "這裏碳酸氫根離子作為酸。比較下一個反應，它在那裏作為鹼：它是兩性質子物種。",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrogencarbonate + hydronium": "碳酸氫根離子 + 水合氫離子",

    // widget string (assets/js/widgets-r3-1.js)
    "Hydrogencarbonate acts as a base here: it accepts a proton and becomes carbonic acid.": "這裏碳酸氫根離子作為鹼：它接受質子，變成碳酸。",

    // widget string (assets/js/widgets-r3-1.js)
    "dihydrogenphosphate + ammonia": "磷酸二氫根離子 + 氨",

    // widget string (assets/js/widgets-r3-1.js)
    "No water is involved: a proton passes straight from one species to the other. When an ion loses H+, its charge becomes one more negative.": "這裏沒有水參與：質子直接由一個物種傳給另一個物種。離子失去 H+ 後，它的電荷會多一個負電荷。",

    // widget string (assets/js/widgets-r3-1.js)
    "methylamine + water": "甲胺 + 水",

    // widget string (assets/js/widgets-r3-1.js)
    "Like ammonia, the amine accepts a proton on the lone pair of its nitrogen atom.": "與氨一樣，胺在氮原子的孤電子對上接受質子。",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrogensulfate + carbonate": "硫酸氫根離子 + 碳酸根離子",

    // widget string (assets/js/widgets-r3-1.js)
    "Check the charges: {a} loses H<sup>+</sup> and becomes {b}; {c} gains H<sup>+</sup> and becomes {d}.": "檢查電荷：{a} 失去 H<sup>+</sup> 變成 {b}；{c} 得到 H<sup>+</sup> 變成 {d}。",

    // widget string (assets/js/widgets-r3-1.js)
    "nitric acid + sulfuric acid": "硝酸 + 硫酸",

    // widget string (assets/js/widgets-r3-1.js)
    "A surprise: nitric acid is the base here. Sulfuric acid is the stronger acid and pushes a proton onto {f}. A species is an acid or a base only in a given reaction.": "出人意料：這裏硝酸是鹼。硫酸是較強的酸，把質子推給 {f}。物種只在某個特定反應中才是酸或鹼。",

    // widget string (assets/js/widgets-r3-1.js)
    "Reaction": "反應",

    // widget string (assets/js/widgets-r3-1.js)
    "Choose a label": "選擇標籤",

    // widget string (assets/js/widgets-r3-1.js)
    "1. Choose a label. 2. Tap the species it belongs to. Tap again to remove it.": "1. 選擇一個標籤。2. 點選它所屬的物種。再點選一次可移除。",

    // widget string (assets/js/widgets-r3-1.js)
    "Labels placed": "已貼的標籤",

    // widget string (assets/js/widgets-r3-1.js)
    "Result": "結果",

    // widget string (assets/js/widgets-r3-1.js)
    "Check my labels": "檢查我的標籤",

    // widget string (assets/js/widgets-r3-1.js)
    "Show the answer": "顯示答案",

    // widget string (assets/js/widgets-r3-1.js)
    "Clear": "清除",

    // widget string (assets/js/widgets-r3-1.js)
    "{f}, labelled {role}": "{f}，標籤：{role}",

    // widget string (assets/js/widgets-r3-1.js)
    "{f}, no label yet": "{f}，尚未貼標籤",

    // widget string (assets/js/widgets-r3-1.js)
    "(right)": "（正確）",

    // widget string (assets/js/widgets-r3-1.js)
    "(not right)": "（不正確）",

    // widget string (assets/js/widgets-r3-1.js)
    "Label all four species, then check.": "請為四個物種都貼上標籤，然後檢查。",

    // widget string (assets/js/widgets-r3-1.js)
    "Pair 1: {a} (acid) and {b} (its conjugate base). They differ by one H<sup>+</sup>.": "對 1：{a}（酸）和 {b}（它的共軛鹼）。它們相差一個 H<sup>+</sup>。",

    // widget string (assets/js/widgets-r3-1.js)
    "Pair 2: {a} (conjugate acid) and {b} (the base it came from). They differ by one H<sup>+</sup>.": "對 2：{a}（共軛酸）和 {b}（它所由來的鹼）。它們相差一個 H<sup>+</sup>。",

    // widget string (assets/js/widgets-r3-1.js)
    "Place all four labels first.": "請先貼上全部四個標籤。",

    // widget string (assets/js/widgets-r3-1.js)
    "Answer": "答案",

    // widget string (assets/js/widgets-r3-1.js)
    "All four are right.": "四個全部正確。",

    // widget string (assets/js/widgets-r3-1.js)
    "Answer shown.": "已顯示答案。",

    // widget string (assets/js/widgets-r3-1.js)
    "4 out of 4 right.": "4 個中答對 4 個。",

    // widget string (assets/js/widgets-r3-1.js)
    "{n} out of 4 right.": "4 個中答對 {n} 個。",

    // widget string (assets/js/widgets-r3-1.js)
    "Follow the proton. The species that loses H<sup>+</sup> on the left is the acid; what it becomes on the right is its conjugate base. The species that gains H<sup>+</sup> is the base; what it becomes is its conjugate acid.": "跟着質子走。左邊失去 H<sup>+</sup> 的物種是酸；它在右邊變成的物種是它的共軛鹼。得到 H<sup>+</sup> 的物種是鹼；它變成的物種是它的共軛酸。",

    // widget string (assets/js/widgets-r3-1.js)
    "{n} out of 4 right. Change the labels marked “not right” and check again.": "4 個中答對 {n} 個。把標示為「不正確」的標籤修改後，再檢查一次。",

    // widget string (assets/js/widgets-r3-1.js)
    "Choose…": "請選擇…",

    // widget string (assets/js/widgets-r3-1.js)
    "stomach acid (about 1.5)": "胃酸（約 1.5）",

    // widget string (assets/js/widgets-r3-1.js)
    "lemon juice (about 2.4)": "檸檬汁（約 2.4）",

    // widget string (assets/js/widgets-r3-1.js)
    "vinegar (about 2.9)": "醋（約 2.9）",

    // widget string (assets/js/widgets-r3-1.js)
    "black coffee (about 5.0)": "黑咖啡（約 5.0）",

    // widget string (assets/js/widgets-r3-1.js)
    "pure water at 298 K (7.00)": "298 K 時的純水（7.00）",

    // widget string (assets/js/widgets-r3-1.js)
    "blood (about 7.4)": "血液（約 7.4）",

    // widget string (assets/js/widgets-r3-1.js)
    "seawater (about 8.1)": "海水（約 8.1）",

    // widget string (assets/js/widgets-r3-1.js)
    "household ammonia (about 11.6)": "家用氨水（約 11.6）",

    // widget string (assets/js/widgets-r3-1.js)
    "bleach (about 12.5)": "漂白水（約 12.5）",

    // widget string (assets/js/widgets-r3-1.js)
    "pH of solution A": "溶液 A 的 pH",

    // widget string (assets/js/widgets-r3-1.js)
    "Compare with solution B, pH": "與溶液 B 比較，pH",

    // widget string (assets/js/widgets-r3-1.js)
    "A: −1 pH": "A：−1 pH",

    // widget string (assets/js/widgets-r3-1.js)
    "A: +1 pH": "A：+1 pH",

    // widget string (assets/js/widgets-r3-1.js)
    "Typical solution for A": "A 的典型溶液",

    // widget string (assets/js/widgets-r3-1.js)
    "A pH scale from 0 to 14 with markers for solutions A and B, and two bars drawn to a linear scale comparing their hydrogen ion concentrations": "0 至 14 的 pH 標度，標有溶液 A 和 B 的記號，以及兩條按線性標度繪畫、比較它們氫離子濃度的長條",

    // widget string (assets/js/widgets-r3-1.js)
    "pH of A": "A 的 pH",

    // widget string (assets/js/widgets-r3-1.js)
    "[H+] in A": "A 中的 [H+]",

    // widget string (assets/js/widgets-r3-1.js)
    "[OH−] in A": "A 中的 [OH−]",

    // widget string (assets/js/widgets-r3-1.js)
    "[H+] × [OH−]": "[H+] × [OH−]",

    // widget string (assets/js/widgets-r3-1.js)
    "A is": "A 是",

    // widget string (assets/js/widgets-r3-1.js)
    "Compared with B": "與 B 比較",

    // widget string (assets/js/widgets-r3-1.js)
    "neutral": "中性",

    // widget string (assets/js/widgets-r3-1.js)
    "[H⁺] drawn to a linear scale (longest bar = full width)": "[H⁺] 按線性標度繪畫（最長的長條 = 全寬）",

    // widget string (assets/js/widgets-r3-1.js)
    "too small to see": "小得看不見",

    // widget string (assets/js/widgets-r3-1.js)
    "neutral: [H<sup>+</sup>] = [OH<sup>−</sup>]": "中性：[H<sup>+</sup>] = [OH<sup>−</sup>]",

    // widget string (assets/js/widgets-r3-1.js)
    "acidic: [H<sup>+</sup>] &gt; [OH<sup>−</sup>]": "酸性：[H<sup>+</sup>] &gt; [OH<sup>−</sup>]",

    // widget string (assets/js/widgets-r3-1.js)
    "alkaline: [OH<sup>−</sup>] &gt; [H<sup>+</sup>]": "鹼性：[OH<sup>−</sup>] &gt; [H<sup>+</sup>]",

    // widget string (assets/js/widgets-r3-1.js)
    "A and B have the same [H<sup>+</sup>].": "A 和 B 的 [H<sup>+</sup>] 相同。",

    // widget string (assets/js/widgets-r3-1.js)
    "A is {d} pH units lower, so its [H<sup>+</sup>] is 10<sup>{d}</sup> = {f} times that of B.": "A 的 pH 低 {d} 個單位，所以它的 [H<sup>+</sup>] 是 B 的 10<sup>{d}</sup> = {f} 倍。",

    // widget string (assets/js/widgets-r3-1.js)
    "A is {d} pH units higher, so its [H<sup>+</sup>] is 10<sup>{d}</sup> = {f} times smaller than that of B.": "A 的 pH 高 {d} 個單位，所以它的 [H<sup>+</sup>] 是 B 的 10<sup>{d}</sup> 分之一，即小 {f} 倍。",

    // widget string (assets/js/widgets-r3-1.js)
    "hydrochloric acid": "鹽酸（氫氯酸）",

    // widget string (assets/js/widgets-r3-1.js)
    "ethanoic acid": "乙酸",

    // widget string (assets/js/widgets-r3-1.js)
    "sodium hydroxide": "氫氧化鈉",

    // widget string (assets/js/widgets-r3-1.js)
    "ammonia": "氨",

    // widget string (assets/js/widgets-r3-1.js)
    "Compare": "比較",

    // widget string (assets/js/widgets-r3-1.js)
    "two acids": "兩種酸",

    // widget string (assets/js/widgets-r3-1.js)
    "two bases": "兩種鹼",

    // widget string (assets/js/widgets-r3-1.js)
    "Concentration of each": "兩者的濃度",

    // widget string (assets/js/widgets-r3-1.js)
    "Two beakers of the same concentration. The strong one is shown fully ionized; the weak one is shown mostly as un-ionized molecules with only a few ions.": "兩個燒杯濃度相同。強的一個顯示為完全電離；弱的一個顯示為大部分是未電離的分子，只有少量離子。",

    // widget string (assets/js/widgets-r3-1.js)
    "pH, strong": "pH，強",

    // widget string (assets/js/widgets-r3-1.js)
    "pH, weak": "pH，弱",

    // widget string (assets/js/widgets-r3-1.js)
    "Ionized, weak": "電離比例，弱",

    // widget string (assets/js/widgets-r3-1.js)
    "Conductivity, weak vs strong": "導電性，弱與強比較",

    // widget string (assets/js/widgets-r3-1.js)
    "Also": "另外",

    // widget string (assets/js/widgets-r3-1.js)
    "strong: {name}": "強：{name}",

    // widget string (assets/js/widgets-r3-1.js)
    "weak: {name}": "弱：{name}",

    // widget string (assets/js/widgets-r3-1.js)
    "all ionized": "全部電離",

    // widget string (assets/js/widgets-r3-1.js)
    "about 1 in {n} ionized": "約每 {n} 個有 1 個電離",

    // widget string (assets/js/widgets-r3-1.js)
    "(at least one pair is drawn)": "（至少繪有一對）",

    // widget string (assets/js/widgets-r3-1.js)
    "about {p}": "約 {p}",

    // widget string (assets/js/widgets-r3-1.js)
    "about {n} times lower": "約低 {n} 倍",

    // widget string (assets/js/widgets-r3-1.js)
    "Rate with magnesium: faster for HCl (higher [H<sup>+</sup>]). Total volume of hydrogen with excess magnesium: the same, because the amounts of acid are equal.": "與鎂反應的速率：HCl 較快（[H<sup>+</sup>] 較高）。與過量鎂反應所產生氫氣的總體積：相同，因為酸的量相同。",

    // widget string (assets/js/widgets-r3-1.js)
    "Volume of acid needed to neutralize equal volumes: the same, because the amounts of base are equal.": "中和相同體積所需的酸的體積：相同，因為鹼的量相同。",

    // widget string (assets/js/widgets-r3-1.js)
    "filled circle with + : H<sub>3</sub>O<sup>+</sup> ion": "實心圓加 +：H<sub>3</sub>O<sup>+</sup> 離子",

    // widget string (assets/js/widgets-r3-1.js)
    "open circle with − : anion ({a} or {b})": "空心圓加 −：陰離子（{a} 或 {b}）",

    // widget string (assets/js/widgets-r3-1.js)
    "double circle: un-ionized {f} molecule": "雙圈：未電離的 {f} 分子",

    // widget string (assets/js/widgets-r3-1.js)
    "filled circle with − : OH<sup>−</sup> ion": "實心圓加 −：OH<sup>−</sup> 離子",

    // widget string (assets/js/widgets-r3-1.js)
    "open circle with + : cation ({a} or {b})": "空心圓加 +：陽離子（{a} 或 {b}）",

    // widget string (assets/js/widgets-r3-1.js)
    "Set-up": "設定",

    // widget string (assets/js/widgets-r3-1.js)
    "base added to acid": "鹼加入酸",

    // widget string (assets/js/widgets-r3-1.js)
    "acid added to base": "酸加入鹼",

    // widget string (assets/js/widgets-r3-1.js)
    "Flask: 25.00 cm³ of concentration": "錐形瓶：25.00 cm³，濃度",

    // widget string (assets/js/widgets-r3-1.js)
    "Burette concentration": "滴定管的濃度",

    // widget string (assets/js/widgets-r3-1.js)
    "Volume added from the burette": "由滴定管加入的體積",

    // widget string (assets/js/widgets-r3-1.js)
    "Show the whole curve": "顯示整條曲線",

    // widget string (assets/js/widgets-r3-1.js)
    "Go to the equivalence point": "前往等當點",

    // widget string (assets/js/widgets-r3-1.js)
    "pH curve: pH from 0 to 14 against volume added from 0 to 50 cubic centimetres, with the current point and the equivalence point marked": "pH 曲線：pH 由 0 至 14，對所加體積由 0 至 50 立方厘米，並標有目前的點和等當點",

    // widget string (assets/js/widgets-r3-1.js)
    "Volume added": "所加體積",

    // widget string (assets/js/widgets-r3-1.js)
    "In excess": "過量",

    // widget string (assets/js/widgets-r3-1.js)
    "Stage": "階段",

    // widget string (assets/js/widgets-r3-1.js)
    "volume of {x} added / cm³": "所加 {x} 的體積 / cm³",

    // widget string (assets/js/widgets-r3-1.js)
    "{v} cm³, pH 7.00": "{v} cm³，pH 7.00",

    // widget string (assets/js/widgets-r3-1.js)
    "start: pH {p}": "起點：pH {p}",

    // widget string (assets/js/widgets-r3-1.js)
    "amount of {x} in the flask = {c} × 0.02500 = {n} mol": "錐形瓶中 {x} 的量 = {c} × 0.02500 = {n} mol",

    // widget string (assets/js/widgets-r3-1.js)
    "amount of {x} added = {c} × {v} = {n} mol": "所加 {x} 的量 = {c} × {v} = {n} mol",

    // widget string (assets/js/widgets-r3-1.js)
    "nothing": "沒有",

    // widget string (assets/js/widgets-r3-1.js)
    "At the equivalence point. Only a salt and water are present, so pH = 7.00 at 298 K.": "在等當點。這時只有鹽和水，所以 298 K 時 pH = 7.00。",

    // widget string (assets/js/widgets-r3-1.js)
    "neither in excess: the solution is neutral, pH = 7.00": "兩者都沒有過量：溶液是中性，pH = 7.00",

    // widget string (assets/js/widgets-r3-1.js)
    "excess {s} = {n} mol in {V} cm³": "過量的 {s} = {n} mol，在 {V} cm³ 中",

    // widget string (assets/js/widgets-r3-1.js)
    "Just before the equivalence point: on the steep section. One more drop changes the pH a lot.": "剛好在等當點之前：在陡峭部分。再多加一滴，pH 就大幅改變。",

    // widget string (assets/js/widgets-r3-1.js)
    "Nothing added yet: the pH is that of the {x} alone.": "尚未加入任何東西：pH 就是單獨的 {x} 的 pH。",

    // widget string (assets/js/widgets-r3-1.js)
    "Before the equivalence point: the {x} in the flask is in excess, so the pH changes slowly.": "等當點之前：錐形瓶中的 {x} 過量，所以 pH 變化緩慢。",

    // widget string (assets/js/widgets-r3-1.js)
    "Just past the equivalence point: still on the steep section.": "剛好過了等當點：仍在陡峭部分。",

    // widget string (assets/js/widgets-r3-1.js)
    "After the equivalence point: the {x} from the burette is in excess, and the curve levels off.": "在等當點之後：滴定管加入的 {x} 過量，曲線趨於平穩。",

  }
});
