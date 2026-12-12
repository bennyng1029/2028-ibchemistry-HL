/* lab-redox-titration — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-redox-titration', {
  questions: {

    // ── lab-redox-titration-q001 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q001": {
      // EN: <p>Iron(II) ions are titrated with acidified potassium manganate(VII) from a burette. No indicator is added to the flask. Which statement explains why the end point can still be seen?</p>
      stem: "<p>鉄(II)イオンを、酸性にしたマンガン(VII)酸カリウムでビュレットから滴定します。フラスコには指示薬を加えません。それでも終点がわかる理由を説明している文はどれですか。</p>",
      options: [
        // EN: Iron(II) ions change from green to yellow when they are oxidized, and this shows the end point.
        "鉄(II)イオンは酸化されると緑色から黄色に変わり、それが終点を示す。",
        // EN: Manganate(VII) ions are purple and the product, <span class="chem">Mn^2+</span>, is almost colourless, so the first excess drop gives a pink colour that stays.
        "マンガン(VII)酸イオンは紫色で、生成物の <span class=\"chem\">Mn^2+</span> はほとんど無色なので、過剰になった最初の 1 滴が、消えない桃色を与える。",
        // EN: Sulfuric acid changes colour when all the iron(II) has been used up.
        "鉄(II)がすべて使われると、硫酸が色を変える。",
        // EN: Manganese(II) ions are purple, so the solution slowly becomes purple as the titration goes on.
        "マンガン(II)イオンは紫色なので、滴定が進むにつれて溶液が少しずつ紫色になる。",
      ],
      hints: [
        // EN: Which ion is deeply coloured, the reactant or the product?
        "濃く色づいているのは、反応物のイオンと生成物のイオンのどちらでしょうか。",
      ],
      // EN: <p>Each drop of purple <span class="chem">MnO4-</span> is reduced to almost colourless <span class="chem">Mn^2+</span> while iron(II) remains. When the iron(II) has all reacted, the next drop is not decolourized, so the solution turns faint pink. The titration is self-indicating.</p>
      solution: "<p>鉄(II)が残っているあいだは、紫色の <span class=\"chem\">MnO4-</span> が 1 滴ごとに還元されて、ほとんど無色の <span class=\"chem\">Mn^2+</span> になります。鉄(II)がすべて反応すると、次の 1 滴は脱色されないので、溶液はうすい桃色になります。この滴定は自己指示型です。</p>",
      misconception: {
        // EN (option A): The colour change of the iron ions is gradual and weak. It cannot be used to find the end point. The sharp change comes from the manganate(VII).
        "0": "鉄イオンの色の変化はゆるやかで弱く、終点を知るのには使えません。はっきりした変化は、マンガン(VII)酸イオンによるものです。",
        // EN (option C): Sulfuric acid is in excess and does not react with the iron(II) or the manganate(VII). It does not change colour in this titration.
        "2": "硫酸は過剰に入っていて、鉄(II)ともマンガン(VII)酸イオンとも反応しません。この滴定で硫酸が色を変えることはありません。",
        // EN (option D): The <span class="chem">Mn^2+</span> ion is almost colourless. The purple colour belongs to the <span class="chem">MnO4-</span> ion, which is used up while iron(II) is still present.
        "3": "<span class=\"chem\">Mn^2+</span> イオンはほとんど無色です。紫色は <span class=\"chem\">MnO4-</span> イオンの色で、鉄(II)がまだ残っているうちは、使われてなくなります。",
      },
    },

    // ── lab-redox-titration-q002 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q002": {
      // EN: <p>Which is the half-equation for the reduction of manganate(VII) ions in acidic solution?</p>
      stem: "<p>酸性溶液中でマンガン(VII)酸イオンが還元される半反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">MnO4- + 8H+ -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">MnO4- + 8H+ + 3e- -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ + 3e- -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">Mn^2+ + 4H2O -> MnO4- + 8H+ + 5e-</span>
        "<span class=\"chem\">Mn^2+ + 4H2O -> MnO4- + 8H+ + 5e-</span>",
      ],
      hints: [
        // EN: Balance O with water, H with H⁺, then charge with electrons.
        "O は水で、H は H⁺ で、電荷は電子で、の順につり合わせます。",
        // EN: Mn changes oxidation state from +7 to +2.
        "Mn の酸化数は +7 から +2 に変わります。",
      ],
      // EN: <p>Balance O with 4 <span class="chem">H2O</span>, then H with 8 <span class="chem">H+</span>. The charge on the left is −1 + 8 = +7 and on the right +2, so add 5 electrons to the left.</p><div class="worked__math"><span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></div><p>The 5 electrons match the change in oxidation state of manganese from +7 to +2.</p>
      solution: "<p>O を 4 <span class=\"chem\">H2O</span> でつり合わせ、つぎに H を 8 <span class=\"chem\">H+</span> でつり合わせます。左辺の電荷は −1 + 8 = +7、右辺は +2 なので、左辺に電子を 5 個加えます。</p><div class=\"worked__math\"><span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></div><p>電子 5 個は、マンガンの酸化数が +7 から +2 に変わることに対応します。</p>",
      misconception: {
        // EN (option A): The atoms balance but the charge does not: +7 on the left and +2 on the right. Five electrons must be added to the left.
        "0": "原子の数はあっていますが、電荷があっていません。左辺が +7、右辺が +2 です。左辺に電子を 5 個加える必要があります。",
        // EN (option B): The charge on the left is −1 + 8 − 3 = +4, but on the right it is +2. Manganese goes from +7 to +2, so 5 electrons are needed.
        "1": "左辺の電荷は −1 + 8 − 3 = +4 ですが、右辺は +2 です。マンガンは +7 から +2 になるので、電子は 5 個必要です。",
        // EN (option D): That is the reverse reaction, an oxidation. Manganate(VII) is reduced, so electrons are on the left.
        "3": "それは逆の反応で、酸化です。マンガン(VII)酸イオンは還元されるので、電子は左辺に入ります。",
      },
    },

    // ── lab-redox-titration-q003 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q003": {
      // EN: <p>A student acidifies the iron(II) solution with dilute hydrochloric acid instead of dilute sulfuric acid before titrating with manganate(VII). How, and why, does this change the result?</p>
      stem: "<p>ある生徒が、マンガン(VII)酸イオンで滴定する前に、鉄(II)溶液を希硫酸のかわりに希塩酸で酸性にしました。結果はどのように、またなぜ変わりますか。</p>",
      options: [
        // EN: The titre is too large, because chloride ions are also oxidized by manganate(VII).
        "塩化物イオンもマンガン(VII)酸イオンに酸化されるので、滴定値は大きくなりすぎる。",
        // EN: The titre is too small, because chloride ions react with iron(II) ions.
        "塩化物イオンが鉄(II)イオンと反応するので、滴定値は小さくなりすぎる。",
        // EN: The titre is too small, because hydrochloric acid is too weak an acid to supply enough <span class="chem">H+</span>.
        "塩酸は弱すぎる酸で、十分な <span class=\"chem\">H+</span> を供給できないので、滴定値は小さくなりすぎる。",
        // EN: The titre is too large, because chloride ions are reduced by manganate(VII).
        "塩化物イオンがマンガン(VII)酸イオンに還元されるので、滴定値は大きくなりすぎる。",
      ],
      hints: [
        // EN: Manganate(VII) is a strong oxidizing agent. What could the chloride ion do?
        "マンガン(VII)酸イオンは強い酸化剤です。塩化物イオンはどうなるでしょうか。",
      ],
      // EN: <p>Manganate(VII) oxidizes chloride ions to chlorine. The manganate(VII) used in this reaction is counted as if it had reacted with iron(II), so the titre is too large and the iron is overestimated. Sulfate ions do not react, so dilute sulfuric acid is used.</p>
      solution: "<p>マンガン(VII)酸イオンは塩化物イオンを酸化して塩素にします。この反応で使われたマンガン(VII)酸イオンも、鉄(II)と反応したものとして数えられるので、滴定値は大きくなりすぎ、鉄の量を多く見積もります。硫酸イオンは反応しないので、希硫酸を使います。</p>",
      misconception: {
        // EN (option B): Chloride ions do not react with iron(II) ions. The problem is a side reaction with the manganate(VII).
        "1": "塩化物イオンは鉄(II)イオンと反応しません。問題は、マンガン(VII)酸イオンとの副反応です。",
        // EN (option C): Hydrochloric acid is a strong acid and supplies plenty of <span class="chem">H+</span>. The problem is the chloride ion.
        "2": "塩酸は強酸で、<span class=\"chem\">H+</span> を十分に供給します。問題は塩化物イオンです。",
        // EN (option D): The titre is too large, but chloride ions are oxidized (to chlorine), not reduced. Manganate(VII) is the oxidizing agent.
        "3": "滴定値が大きくなりすぎる点は正しいですが、塩化物イオンは還元されるのではなく、（塩素に）酸化されます。マンガン(VII)酸イオンが酸化剤です。",
      },
    },

    // ── lab-redox-titration-q004 · numeric · foundation · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q004": {
      // EN: <p>A 25.00 <span class="unit">cm3</span> sample of an iron(II) solution is titrated with 0.0200 <span class="unit">mol dm-3</span> potassium manganate(VII) in excess acid. The titre is 22.40 <span class="unit">cm3</span>.</p><p>The equation is <span class="chem">MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O</span>. Calculate the amount of <span class="chem">Fe^2+</span> in the 25.00 <span class="unit">cm3</span> sample, in mol.</p>
      stem: "<p>鉄(II)溶液 25.00 <span class=\"unit\">cm3</span> を、過剰の酸の中で 0.0200 <span class=\"unit\">mol dm-3</span> のマンガン(VII)酸カリウムで滴定します。滴定値は 22.40 <span class=\"unit\">cm3</span> です。</p><p>反応式は <span class=\"chem\">MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O</span> です。25.00 <span class=\"unit\">cm3</span> の試料中の <span class=\"chem\">Fe^2+</span> の物質量を mol で計算しなさい (calculate)。</p>",
      hints: [
        // EN: First find the amount of manganate(VII) used: n = CV, with V in dm³.
        "まず、使ったマンガン(VII)酸イオンの物質量を求めます。n = CV で、V は dm³ にします。",
        // EN: The mole ratio is 1 : 5.
        "物質量の比は 1 : 5 です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0200 × 0.02240 = 4.480 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) = 5 × 4.480 × 10<sup>−4</sup> = <b>2.24 × 10<sup>−3</sup> mol</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0200 × 0.02240 = 4.480 × 10<sup>−4</sup> mol</div><div class=\"worked__math\"><i>n</i>(Fe<sup>2+</sup>) = 5 × 4.480 × 10<sup>−4</sup> = <b>2.24 × 10<sup>−3</sup> mol</b></div>",
    },

    // ── lab-redox-titration-q005 · numeric · exam · SL · Structure 1.4.5 · 3 marks
    "lab-redox-titration-q005": {
      // EN: <p>A student titrates 25.00 <span class="unit">cm3</span> portions of an iron(II) sulfate solution, acidified with excess dilute sulfuric acid, with 0.0150 <span class="unit">mol dm-3</span> potassium manganate(VII). The mean titre is 18.60 <span class="unit">cm3</span>.</p><p>Calculate the concentration of iron(II) ions in the solution, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>ある生徒が、過剰の希硫酸で酸性にした硫酸鉄(II)溶液 25.00 <span class=\"unit\">cm3</span> を、0.0150 <span class=\"unit\">mol dm-3</span> のマンガン(VII)酸カリウムで滴定します。平均の滴定値は 18.60 <span class=\"unit\">cm3</span> です。</p><p>溶液中の鉄(II)イオンの濃度を <span class=\"unit\">mol dm-3</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: n(MnO₄⁻) = CV, then multiply by 5 for Fe²⁺.
        "n(MnO₄⁻) = CV を求め、Fe²⁺ は 5 倍します。",
        // EN: Divide the amount of Fe²⁺ by the volume of the sample in dm³ (0.02500).
        "Fe²⁺ の物質量を、試料の体積（dm³ で 0.02500）で割ります。",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0150 × 0.01860 = 2.790 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) = 5 × 2.790 × 10<sup>−4</sup> = 1.395 × 10<sup>−3</sup> mol</div><div class="worked__math">[Fe<sup>2+</sup>] = 1.395 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0558 mol dm<sup>−3</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0150 × 0.01860 = 2.790 × 10<sup>−4</sup> mol</div><div class=\"worked__math\"><i>n</i>(Fe<sup>2+</sup>) = 5 × 2.790 × 10<sup>−4</sup> = 1.395 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">[Fe<sup>2+</sup>] = 1.395 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0558 mol dm<sup>−3</sup></b></div>",
    },

    // ── lab-redox-titration-q006 · numeric · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q006": {
      // EN: <p>A student carries out a rough titration and four accurate titrations of 25.00 <span class="unit">cm3</span> portions of an iron(II) solution. The titres are in the table.</p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Titration</th><th scope="col" class="num">Titre / cm³ (±0.10)</th></tr></thead><tbody><tr><th scope="row">rough</th><td class="num">24.90</td></tr><tr><th scope="row">1</th><td class="num">23.55</td></tr><tr><th scope="row">2</th><td class="num">23.50</td></tr><tr><th scope="row">3</th><td class="num">23.85</td></tr><tr><th scope="row">4</th><td class="num">23.55</td></tr></tbody></table></div><p>Calculate the mean titre that should be used in the calculation, in <span class="unit">cm3</span>.</p>
      stem: "<p>ある生徒が、鉄(II)溶液 25.00 <span class=\"unit\">cm3</span> を、予備滴定 1 回と本滴定 4 回で滴定しました。滴定値は表のとおりです。</p><div class=\"table-scroll\"><table class=\"data\"><caption>滴定値</caption><thead><tr><th scope=\"col\">滴定</th><th scope=\"col\" class=\"num\">滴定値 / cm³ (±0.10)</th></tr></thead><tbody><tr><th scope=\"row\">予備</th><td class=\"num\">24.90</td></tr><tr><th scope=\"row\">1</th><td class=\"num\">23.55</td></tr><tr><th scope=\"row\">2</th><td class=\"num\">23.50</td></tr><tr><th scope=\"row\">3</th><td class=\"num\">23.85</td></tr><tr><th scope=\"row\">4</th><td class=\"num\">23.55</td></tr></tbody></table></div><p>計算に使うべき平均の滴定値を <span class=\"unit\">cm3</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Leave out the rough titre.
        "予備滴定の滴定値は除きます。",
        // EN: Which accurate titres are within 0.10 cm³ of each other?
        "本滴定のうち、たがいに 0.10 cm³ 以内にあるのはどれでしょうか。",
      ],
      // EN: <p>The rough titre is not used. Titres 1, 2 and 4 are within 0.10 cm³ of each other (23.50 to 23.55). Titre 3 is 0.30 cm³ higher than titre 2 and is left out.</p><div class="worked__math">mean = (23.55 + 23.50 + 23.55) ÷ 3 = <b>23.53 cm³</b></div>
      solution: "<p>予備滴定の滴定値は使いません。滴定値 1、2、4 は、たがいに 0.10 cm³ 以内です（23.50 〜 23.55）。滴定値 3 は、滴定値 2 より 0.30 cm³ 大きいので、除きます。</p><div class=\"worked__math\">平均 = (23.55 + 23.50 + 23.55) ÷ 3 = <b>23.53 cm³</b></div>",
    },

    // ── lab-redox-titration-q007 · numeric · challenge · SL · Structure 1.4.5 · 4 marks
    "lab-redox-titration-q007": {
      // EN: <p>Three iron(II) sulfate tablets have a total mass of 1.02 g. They are dissolved in dilute sulfuric acid and the solution is made up to 100.0 <span class="unit">cm3</span> in a volumetric flask. A 25.00 <span class="unit">cm3</span> portion needs a mean titre of 17.70 <span class="unit">cm3</span> of 0.0100 <span class="unit">mol dm-3</span> potassium manganate(VII).</p><p>Calculate the percentage of iron by mass in the tablets. <i>A</i><sub>r</sub>(Fe) = 55.85.</p>
      stem: "<p>硫酸鉄(II)の錠剤 3 錠の質量は、合計 1.02 g です。これを希硫酸に溶かし、メスフラスコで 100.0 <span class=\"unit\">cm3</span> にします。その 25.00 <span class=\"unit\">cm3</span> を、0.0100 <span class=\"unit\">mol dm-3</span> のマンガン(VII)酸カリウムで滴定すると、平均の滴定値は 17.70 <span class=\"unit\">cm3</span> でした。</p><p>錠剤中の鉄の質量百分率を計算しなさい (calculate)。<i>A</i><sub>r</sub>(Fe) = 55.85。</p>",
      hints: [
        // EN: Find n(MnO₄⁻), then n(Fe²⁺) in the 25.00 cm³, then in the whole 100.0 cm³.
        "n(MnO₄⁻) を求め、つぎに 25.00 cm³ 中の n(Fe²⁺)、さらに 100.0 cm³ 全体の n(Fe²⁺) を求めます。",
        // EN: Convert to a mass of iron and divide by 1.02 g.
        "鉄の質量に直して、1.02 g で割ります。",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0100 × 0.01770 = 1.770 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) in 25.00 cm³ = 5 × 1.770 × 10<sup>−4</sup> = 8.85 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) in 100.0 cm³ = 4 × 8.85 × 10<sup>−4</sup> = 3.54 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>m</i>(Fe) = 3.54 × 10<sup>−3</sup> × 55.85 = 0.1977 g</div><div class="worked__math">% Fe = 0.1977 ÷ 1.02 × 100 = <b>19.4 %</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0100 × 0.01770 = 1.770 × 10<sup>−4</sup> mol</div><div class=\"worked__math\">25.00 cm³ 中の <i>n</i>(Fe<sup>2+</sup>) = 5 × 1.770 × 10<sup>−4</sup> = 8.85 × 10<sup>−4</sup> mol</div><div class=\"worked__math\">100.0 cm³ 中の <i>n</i>(Fe<sup>2+</sup>) = 4 × 8.85 × 10<sup>−4</sup> = 3.54 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>m</i>(Fe) = 3.54 × 10<sup>−3</sup> × 55.85 = 0.1977 g</div><div class=\"worked__math\">Fe の質量百分率 = 0.1977 ÷ 1.02 × 100 = <b>19.4 %</b></div>",
    },

    // ── lab-redox-titration-q008 · short · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q008": {
      // EN: <p>State the colour change at the end point of a titration of iron(II) with potassium manganate(VII) added from the burette, and explain why no indicator is needed.</p>
      stem: "<p>鉄(II)を、ビュレットから加えるマンガン(VII)酸カリウムで滴定するとき、終点での色の変化を述べ (state)、指示薬が必要ない理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: Think about which ion is coloured, and what happens to a drop of it before and after all the iron(II) has reacted.
        "どのイオンに色があるか、そして、鉄(II)がすべて反応する前と後で、その 1 滴がどうなるかを考えましょう。",
      ],
      // EN: <p>The solution changes from pale yellow (or colourless) to a faint pink that lasts about 30 s. Manganate(VII) is purple and is reduced to almost colourless manganese(II), so it is decolourized while iron(II) remains. At the end point all the iron(II) has reacted, so the first excess drop of purple manganate(VII) gives the pink colour. The reagent acts as its own indicator.</p>
      answer: "<p>溶液は、淡黄色（または無色）から、約 30 s 続くうすい桃色に変わります。マンガン(VII)酸イオンは紫色で、還元されてほとんど無色のマンガン(II)になるので、鉄(II)が残っているあいだは脱色されます。終点では鉄(II)がすべて反応しているので、過剰になった最初の 1 滴の紫色のマンガン(VII)酸イオンが桃色を与えます。この試薬は、それ自身が指示薬のはたらきをします。</p>",
      markscheme: [
        // EN: Colour change from pale yellow / colourless to (faint) pink or purple that persists. Do not accept: “purple to colourless”.
        "淡黄色または無色から、消えない（うすい）桃色または紫色への色の変化。認めない：「紫色から無色」。",
        // EN: Manganate(VII) is coloured but its product, Mn²⁺, is (almost) colourless, so excess manganate(VII) after all Fe²⁺ has reacted gives the colour. Accept: the reagent is self-indicating.
        "マンガン(VII)酸イオンには色があるが、生成物の Mn²⁺ は（ほとんど）無色なので、Fe²⁺ がすべて反応した後の過剰なマンガン(VII)酸イオンが色を与える。認める：この試薬は自己指示型である。",
      ],
    },

    // ── lab-redox-titration-q009 · numeric · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q009": {
      // EN: <p>A burette reads to ±0.05 <span class="unit">cm3</span>. In one titration the initial reading is 0.40 <span class="unit">cm3</span> and the final reading is 23.85 <span class="unit">cm3</span>. Calculate the percentage uncertainty in the titre.</p>
      stem: "<p>ビュレットは ±0.05 <span class=\"unit\">cm3</span> まで読みます。ある滴定で、最初の読みが 0.40 <span class=\"unit\">cm3</span>、最後の読みが 23.85 <span class=\"unit\">cm3</span> でした。滴定値の百分率の不確かさを計算しなさい (calculate)。</p>",
      hints: [
        // EN: The titre is a difference of two readings. Add their absolute uncertainties.
        "滴定値は 2 つの読みの差です。それぞれの絶対不確かさを足します。",
        // EN: Percentage uncertainty = absolute uncertainty ÷ value × 100.
        "百分率の不確かさ = 絶対不確かさ ÷ 値 × 100。",
      ],
      // EN: <div class="worked__math">titre = 23.85 − 0.40 = 23.45 cm³</div><div class="worked__math">absolute uncertainty = 0.05 + 0.05 = ±0.10 cm³</div><div class="worked__math">% uncertainty = 0.10 ÷ 23.45 × 100 = <b>0.43 %</b></div>
      solution: "<div class=\"worked__math\">滴定値 = 23.85 − 0.40 = 23.45 cm³</div><div class=\"worked__math\">絶対不確かさ = 0.05 + 0.05 = ±0.10 cm³</div><div class=\"worked__math\">百分率の不確かさ = 0.10 ÷ 23.45 × 100 = <b>0.43 %</b></div>",
    },

    // ── lab-redox-titration-q010 · numeric · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q010": {
      // EN: <p>An iron tablet is labelled as containing 65.0 mg of iron. A student finds 63.4 mg of iron per tablet by titration with manganate(VII). Calculate the percentage error.</p>
      stem: "<p>鉄の錠剤のラベルには、鉄 65.0 mg を含むと書かれています。ある生徒は、マンガン(VII)酸イオンによる滴定で、1 錠あたり鉄 63.4 mg という値を得ました。百分率誤差を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Percentage error = |experimental − accepted| ÷ accepted × 100.
        "百分率誤差 = |実験値 − 認められている値| ÷ 認められている値 × 100。",
      ],
      // EN: <div class="worked__math">% error = (65.0 − 63.4) ÷ 65.0 × 100 = <b>2.5 %</b></div><p>If the percentage uncertainty of the result is smaller than 2.5 %, random reading errors do not explain the difference, and a systematic error (for example, some iron(II) oxidized by air before the titration) is likely.</p>
      solution: "<div class=\"worked__math\">百分率誤差 = (65.0 − 63.4) ÷ 65.0 × 100 = <b>2.5 %</b></div><p>結果の百分率の不確かさが 2.5 % より小さければ、読みの偶然誤差ではこの差を説明できず、系統誤差（たとえば、滴定の前に鉄(II)の一部が空気で酸化された）があると考えられます。</p>",
    },

    // ── lab-redox-titration-q011 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q011": {
      // EN: <p>A student calculates a mass of iron in a tablet that is higher than the accepted value. Which error could explain this?</p>
      stem: "<p>ある生徒が、錠剤中の鉄の質量を、認められている値より高く計算しました。これを説明できる誤差はどれですか。</p>",
      options: [
        // EN: Some iron(II) was oxidized to iron(III) by air while the tablets were dissolving.
        "錠剤を溶かしているあいだに、鉄(II)の一部が空気で酸化されて鉄(III)になった。",
        // EN: The conical flask was rinsed with distilled water before the iron(II) solution was added.
        "鉄(II)溶液を入れる前に、三角フラスコを蒸留水ですすいだ。",
        // EN: The pipette still contained some water when the iron(II) solution was drawn up.
        "鉄(II)溶液を吸い上げたとき、ホールピペットにまだ水が残っていた。",
        // EN: The burette was rinsed with distilled water and filled without rinsing with manganate(VII) solution.
        "ビュレットを蒸留水ですすぎ、マンガン(VII)酸イオンの溶液ですすがずに満たした。",
      ],
      hints: [
        // EN: Does each error make the titre larger or smaller?
        "それぞれの誤差で、滴定値は大きくなるでしょうか、小さくなるでしょうか。",
      ],
      // EN: <p>Water left in the burette dilutes the manganate(VII), so more volume is needed to react with the same iron(II). The titre is too large, so the calculated amount of iron is too high. Errors 0 and 2 make the result too low, and error 1 has no effect.</p>
      solution: "<p>ビュレットに水が残っていると、マンガン(VII)酸イオンがうすまるので、同じ鉄(II)と反応させるのにより多くの体積が必要になります。滴定値は大きくなりすぎ、計算した鉄の量は多くなりすぎます。0 と 2 の誤差は結果を小さくし、1 は影響しません。</p>",
      misconception: {
        // EN (option A): Iron(III) does not react with manganate(VII), so less is titrated and the titre is too small. The calculated mass of iron would be too low.
        "0": "鉄(III)はマンガン(VII)酸イオンと反応しないので、滴定される量が減り、滴定値は小さくなります。計算した鉄の質量は小さくなります。",
        // EN (option B): Water in the flask does not change the amount of iron(II) in it, so the titre is unchanged. This is not an error.
        "1": "フラスコの水は、中の鉄(II)の量を変えないので、滴定値は変わりません。これは誤差ではありません。",
        // EN (option C): Water in the pipette dilutes the sample, so there is less iron(II) in each 25.00 cm³ and the titre is too small.
        "2": "ホールピペットの水は試料をうすめるので、25.00 cm³ 中の鉄(II)が少なくなり、滴定値は小さくなります。",
      },
    },

    // ── lab-redox-titration-q012 · multi · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q012": {
      // EN: <p>Which of these are <strong>random</strong> errors in a titration? Select all that apply.</p>
      stem: "<p>滴定での<strong>偶然</strong>誤差はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: Judging how pale the pink must be differs slightly from one titration to the next.
        "うすい桃色をどこまでとするかの判断が、滴定ごとに少しちがう。",
        // EN: The manganate(VII) solution is weaker than the concentration on its label.
        "マンガン(VII)酸イオンの溶液が、ラベルの濃度より弱い。",
        // EN: The burette scale is read slightly too high in some titrations and slightly too low in others.
        "ビュレットの目盛りを、ある滴定では少し高く、ほかの滴定では少し低く読む。",
        // EN: The pipette always delivers 24.94 <span class="unit">cm3</span> instead of 25.00 <span class="unit">cm3</span>.
        "ホールピペットが、いつも 25.00 <span class=\"unit\">cm3</span> のかわりに 24.94 <span class=\"unit\">cm3</span> を出す。",
      ],
      hints: [
        // EN: A random error scatters results both ways. A systematic error shifts them all the same way.
        "偶然誤差は、結果を両方向にばらつかせます。系統誤差は、すべてを同じ向きにずらします。",
      ],
      // EN: <p>Judging the colour and reading the scale vary unpredictably, so the titres scatter above and below the true value: random. A solution that is too weak and a pipette that is consistently wrong shift every titre the same way: systematic. Repeating and averaging reduces random errors but not systematic ones.</p>
      solution: "<p>色の判断と目盛りの読みは予測できないほどちがうので、滴定値は真の値の上と下にばらつきます。これが偶然誤差です。弱すぎる溶液と、いつもずれているホールピペットは、すべての滴定値を同じ向きにずらします。これが系統誤差です。くり返して平均をとると、偶然誤差は小さくなりますが、系統誤差は小さくなりません。</p>",
      misconception: {
        // EN (option B): A solution that is weaker than its label affects every titration in the same way. That is a systematic error.
        "1": "ラベルより弱い溶液は、すべての滴定に同じように影響します。これは系統誤差です。",
        // EN (option D): A pipette that always delivers the same wrong volume shifts every result in one direction. That is a systematic error.
        "3": "いつも同じ誤った体積を出すホールピペットは、すべての結果を一方向にずらします。これは系統誤差です。",
      },
    },

    // ── lab-redox-titration-q013 · mcq · challenge · AHL · Reactivity 3.2.13 · 1 mark
    "lab-redox-titration-q013": {
      // EN: <p>Standard electrode potentials: <span class="chem">MnO4-</span> + 8H<sup>+</sup> + 5e<sup>−</sup> ⇌ Mn<sup>2+</sup> + 4H<sub>2</sub>O, <i>E</i>° = +1.51 V; <span class="chem">Cl2 + 2e- <=> 2Cl-</span>, <i>E</i>° = +1.36 V; <span class="chem">Fe^3+ + e- <=> Fe^2+</span>, <i>E</i>° = +0.77 V.</p><p>Which statement about titrating iron(II) with manganate(VII) in hydrochloric acid is correct?</p>
      stem: "<p>標準電極電位：<span class=\"chem\">MnO4-</span> + 8H<sup>+</sup> + 5e<sup>−</sup> ⇌ Mn<sup>2+</sup> + 4H<sub>2</sub>O、<i>E</i>° = +1.51 V；<span class=\"chem\">Cl2 + 2e- <=> 2Cl-</span>、<i>E</i>° = +1.36 V；<span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span>、<i>E</i>° = +0.77 V。</p><p>鉄(II)を塩酸中でマンガン(VII)酸イオンで滴定することについて、正しい文はどれですか。</p>",
      options: [
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is −0.15 V, so chloride ions do not react.
        "マンガン(VII)酸イオンと塩化物イオンの反応の <i>E</i>°<sub>cell</sub> は −0.15 V なので、塩化物イオンは反応しない。",
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is +0.15 V, so oxidizing chloride is feasible and would make the titre too large.
        "マンガン(VII)酸イオンと塩化物イオンの反応の <i>E</i>°<sub>cell</sub> は +0.15 V なので、塩化物イオンの酸化は進みうる反応で、滴定値を大きくなりすぎさせる。",
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is +2.87 V, so it reacts with chloride before it reacts with iron(II).
        "マンガン(VII)酸イオンと塩化物イオンの反応の <i>E</i>°<sub>cell</sub> は +2.87 V なので、鉄(II)と反応するより先に塩化物イオンと反応する。",
        // EN: Chloride is more easily oxidized than iron(II), because the <i>E</i>° of the chlorine half-cell is more positive than that of the iron half-cell.
        "塩素の半電池の <i>E</i>° のほうが鉄の半電池より正なので、塩化物イオンは鉄(II)より酸化されやすい。",
      ],
      hints: [
        // EN: <i>E</i>°<sub>cell</sub> = <i>E</i>°(reduction) − <i>E</i>°(oxidation).
        "<i>E</i>°<sub>cell</sub> = <i>E</i>°(還元) − <i>E</i>°(酸化)。",
        // EN: A positive <i>E</i>°<sub>cell</sub> means the reaction is feasible.
        "<i>E</i>°<sub>cell</sub> が正なら、その反応は進みうる反応です。",
      ],
      // EN: <p>Manganate(VII) has the most positive <i>E</i>°, so it is reduced. For chloride: <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V, which is positive, so oxidizing chloride to chlorine is feasible. The manganate(VII) used this way is counted as if it had reacted with iron(II), so the titre is too large. (For iron(II): +1.51 − 0.77 = +0.74 V.) A positive <i>E</i>°<sub>cell</sub> says the reaction is feasible, not how fast it is.</p>
      solution: "<p>マンガン(VII)酸イオンは <i>E</i>° が最も正なので、還元されます。塩化物イオンの場合：<i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V で正なので、塩化物イオンが酸化されて塩素になる反応は進みうる反応です。このように使われたマンガン(VII)酸イオンも、鉄(II)と反応したものとして数えられるので、滴定値は大きくなりすぎます。（鉄(II)の場合：+1.51 − 0.77 = +0.74 V。）<i>E</i>°<sub>cell</sub> が正なら反応が進みうることを表しますが、その速さまではわかりません。</p>",
      misconception: {
        // EN (option A): The sign is the wrong way round. The more positive couple (manganate(VII), +1.51 V) is reduced, so <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V.
        "0": "符号が逆です。より正の組（マンガン(VII)酸イオン、+1.51 V）が還元されるので、<i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V です。",
        // EN (option C): You subtract the electrode potentials: 1.51 − 1.36 = +0.15 V. Adding them is not correct.
        "2": "電極電位は引き算をします：1.51 − 1.36 = +0.15 V。足すのは正しくありません。",
        // EN (option D): A more positive <i>E</i>° means the species on the left is a better oxidizing agent, so the right-hand species is harder to oxidize. Chloride (+1.36 V) is harder to oxidize than iron(II) (+0.77 V).
        "3": "<i>E</i>° がより正であることは、左辺の化学種がより強い酸化剤であることを表し、右辺の化学種は酸化されにくいということです。塩化物イオン (+1.36 V) は、鉄(II) (+0.77 V) より酸化されにくいです。",
      },
    },

    // ── lab-redox-titration-q014 · numeric · challenge · SL · Structure 1.4.5 · 3 marks
    "lab-redox-titration-q014": {
      // EN: <p>In a different redox titration, 25.00 <span class="unit">cm3</span> of an iodine solution is titrated with 0.100 <span class="unit">mol dm-3</span> sodium thiosulfate solution. Starch indicator is added when the iodine solution has faded to pale yellow, and the end point is the change from blue-black to colourless. The titre is 20.00 <span class="unit">cm3</span>.</p><p>The equation is <span class="chem">I2 + 2S2O3^2- -> 2I- + S4O6^2-</span>. Calculate the concentration of iodine in the solution, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>別の酸化還元滴定で、ヨウ素溶液 25.00 <span class=\"unit\">cm3</span> を、0.100 <span class=\"unit\">mol dm-3</span> のチオ硫酸ナトリウム水溶液で滴定します。ヨウ素溶液が淡黄色までうすくなったところでデンプン指示薬を加え、終点は青黒色から無色への変化です。滴定値は 20.00 <span class=\"unit\">cm3</span> です。</p><p>反応式は <span class=\"chem\">I2 + 2S2O3^2- -> 2I- + S4O6^2-</span> です。溶液中のヨウ素の濃度を <span class=\"unit\">mol dm-3</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Find n(S₂O₃²⁻) = CV first.
        "まず n(S₂O₃²⁻) = CV を求めます。",
        // EN: The mole ratio I₂ : S₂O₃²⁻ is 1 : 2.
        "I₂ : S₂O₃²⁻ の物質量の比は 1 : 2 です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(S<sub>2</sub>O<sub>3</sub><sup>2−</sup>) = 0.100 × 0.02000 = 2.000 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(I<sub>2</sub>) = 2.000 × 10<sup>−3</sup> ÷ 2 = 1.000 × 10<sup>−3</sup> mol</div><div class="worked__math">[I<sub>2</sub>] = 1.000 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0400 mol dm<sup>−3</sup></b></div><p>The method is the same as for manganate(VII): moles from <i>CV</i>, then the mole ratio from the equation.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(S<sub>2</sub>O<sub>3</sub><sup>2−</sup>) = 0.100 × 0.02000 = 2.000 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(I<sub>2</sub>) = 2.000 × 10<sup>−3</sup> ÷ 2 = 1.000 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">[I<sub>2</sub>] = 1.000 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0400 mol dm<sup>−3</sup></b></div><p>方法は、マンガン(VII)酸イオンの場合と同じです。<i>CV</i> から物質量を求め、つぎに反応式から物質量の比を使います。</p>",
    },

  }
});
