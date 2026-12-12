/* lab-equilibrium — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-equilibrium', {
  questions: {

    // ── lab-equilibrium-q001 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q001": {
      // EN: <p>A red equilibrium mixture contains <span class="chem">Fe^3+(aq)</span>, <span class="chem">SCN-(aq)</span> and <span class="chem">[Fe(SCN)]^2+(aq)</span>. A student adds a few drops of concentrated iron(III) nitrate solution at constant temperature. What is observed and why?</p>
      stem: "<p>赤色の平衡混合物に、<span class=\"chem\">Fe^3+(aq)</span>、<span class=\"chem\">SCN-(aq)</span>、<span class=\"chem\">[Fe(SCN)]^2+(aq)</span> が含まれています。生徒が、温度を一定にして、濃い硝酸鉄(III)水溶液を数滴加えました。何が観察され、それはなぜですか。</p>",
      options: [
        // EN: The colour becomes deeper red, because the position of equilibrium shifts right and <i>K</i> increases.
        "平衡の位置が右に移動し、<i>K</i> が大きくなるので、色は濃い赤色になる。",
        // EN: The colour becomes deeper red, because the position of equilibrium shifts right and <i>K</i> is unchanged.
        "平衡の位置が右に移動し、<i>K</i> は変わらないので、色は濃い赤色になる。",
        // EN: The colour fades, because the position of equilibrium shifts left to use up the added iron(III) ions.
        "加えた鉄(III)イオンを使い切るように平衡の位置が左に移動するので、色がうすくなる。",
        // EN: The colour is unchanged, because iron(III) ions are not coloured.
        "鉄(III)イオンには色がないので、色は変わらない。",
      ],
      hints: [
        // EN: Added reactant: which direction uses it up?
        "加えられた反応物：どちらの向きに進めば、それが使われるでしょうか。",
        // EN: Does K change when the temperature has not changed?
        "温度が変わっていないとき、K は変わるでしょうか。",
      ],
      // EN: <p>Adding Fe<sup>3+</sup> increases the concentration of a reactant. The system partly opposes the change by using some of it up: the position shifts to the right, more [Fe(SCN)]<sup>2+</sup> forms and the colour deepens. The temperature is constant, so <i>K</i> is unchanged.</p>
      solution: "<p>Fe<sup>3+</sup> を加えると、反応物の濃度が大きくなります。系はその一部を使うことで、変化を部分的に打ち消します。平衡の位置は右に移動し、[Fe(SCN)]<sup>2+</sup> がさらにできて、色が濃くなります。温度は一定なので、<i>K</i> は変わりません。</p>",
      misconception: {
        // EN (option A): The shift is correct, but <i>K</i> only changes with temperature. Adding a reactant changes the concentrations, and they settle at a new equilibrium with the same <i>K</i>.
        "0": "移動の向きは正しいですが、<i>K</i> は温度でしか変わりません。反応物を加えると濃度が変わり、濃度は同じ <i>K</i> のまま新しい平衡に落ち着きます。",
        // EN (option C): The system opposes the change. Adding a reactant is opposed by using some of it up, which is the forward reaction, so the position shifts right.
        "2": "系は変化を打ち消します。反応物を加えた場合は、その一部が使われる向き、つまり正反応が進むことで打ち消されるので、平衡の位置は右に移動します。",
        // EN (option D): Iron(III) ions are a reactant. Adding more of a reactant shifts the position, and the complex it forms is red.
        "3": "鉄(III)イオンは反応物です。反応物をさらに加えると平衡の位置が移動し、できる錯体は赤色です。",
      },
    },

    // ── lab-equilibrium-q002 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q002": {
      // EN: <p>Silver nitrate solution is added to the red equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>. A white precipitate forms and the red colour fades. Which is the best explanation?</p>
      stem: "<p><span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> の赤色の平衡混合物に、硝酸銀水溶液を加えます。白い沈殿ができ、赤色がうすくなります。最も適切な説明はどれですか。</p>",
      options: [
        // EN: Silver ions are a catalyst, so the reverse reaction becomes faster than the forward reaction.
        "銀イオンは触媒なので、逆反応が正反応より速くなる。",
        // EN: Silver ions dilute the mixture, and dilution alone makes the colour fade.
        "銀イオンが混合物をうすめ、うすまりだけで色がうすくなる。",
        // EN: Silver ions react with the red complex and destroy it.
        "銀イオンが赤色の錯体と反応して、それを壊す。",
        // EN: Silver ions remove thiocyanate ions as a precipitate, so the position of equilibrium shifts to the left.
        "銀イオンがチオシアン酸イオンを沈殿として取り除くので、平衡の位置が左に移動する。",
      ],
      hints: [
        // EN: Which ion in the equilibrium forms an insoluble salt with silver?
        "平衡にあるイオンのうち、銀と溶けにくい塩をつくるのはどれでしょうか。",
      ],
      // EN: <p>Ag<sup>+</sup>(aq) + SCN<sup>−</sup>(aq) → AgSCN(s). Removing SCN<sup>−</sup> lowers a reactant concentration, so the position shifts to the left (the direction that makes more SCN<sup>−</sup>). [Fe(SCN)]<sup>2+</sup> dissociates and the red colour fades.</p>
      solution: "<p>Ag<sup>+</sup>(aq) + SCN<sup>−</sup>(aq) → AgSCN(s)。SCN<sup>−</sup> が取り除かれると反応物の濃度が下がるので、平衡の位置は左（SCN<sup>−</sup> がふえる向き）に移動します。[Fe(SCN)]<sup>2+</sup> が解離し、赤色がうすくなります。</p>",
      misconception: {
        // EN (option A): A catalyst speeds up the forward and reverse reactions equally and does not change the position of equilibrium. Also, silver is not a catalyst here: it is consumed in the precipitate.
        "0": "触媒は正反応と逆反応を同じだけ速くし、平衡の位置は変えません。またここでは、銀は触媒ではありません。銀は沈殿の中で消費されます。",
        // EN (option B): A few drops barely dilute the mixture. The fading is a chemical effect of removing an ion, not just dilution.
        "1": "数滴では、混合物はほとんどうすまりません。色がうすくなるのは、単なるうすまりではなく、イオンが取り除かれる化学的な影響です。",
        // EN (option C): The silver ions react with free SCN<sup>−</sup>, not with the complex. The complex then dissociates to replace the SCN<sup>−</sup> that was removed.
        "2": "銀イオンが反応するのは錯体ではなく、遊離の SCN<sup>−</sup> です。その後、取り除かれた SCN<sup>−</sup> を補うために錯体が解離します。",
      },
    },

    // ── lab-equilibrium-q003 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q003": {
      // EN: <p>A test tube containing the red equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> is placed in a hot water bath. The colour fades. What can be deduced?</p>
      stem: "<p><span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> の赤色の平衡混合物の入った試験管を、熱い湯浴に入れます。色がうすくなります。何が推論できますか。</p>",
      options: [
        // EN: The forward reaction is exothermic and <i>K</i> decreases.
        "正反応は発熱反応で、<i>K</i> は小さくなる。",
        // EN: The forward reaction is exothermic and <i>K</i> increases.
        "正反応は発熱反応で、<i>K</i> は大きくなる。",
        // EN: The forward reaction is endothermic and <i>K</i> decreases.
        "正反応は吸熱反応で、<i>K</i> は小さくなる。",
        // EN: The forward reaction is endothermic and <i>K</i> is unchanged.
        "正反応は吸熱反応で、<i>K</i> は変わらない。",
      ],
      hints: [
        // EN: Raising the temperature favours the endothermic direction. Which direction did the position shift?
        "温度を上げると吸熱の向きが有利になります。平衡の位置はどちらに移動したでしょうか。",
      ],
      // EN: <p>The colour fades, so the position shifts left, towards the reactants. Raising the temperature favours the endothermic direction, so the reverse reaction is endothermic and the forward reaction is exothermic. Less product at equilibrium means <i>K</i> has decreased.</p>
      solution: "<p>色がうすくなったので、平衡の位置は左、つまり反応物の側に移動しました。温度を上げると吸熱の向きが有利になるので、逆反応が吸熱反応で、正反応は発熱反応です。平衡での生成物が減ったので、<i>K</i> は小さくなっています。</p>",
      misconception: {
        // EN (option B): If <i>K</i> increased, more complex would form and the red would deepen. The colour faded, so <i>K</i> decreased.
        "1": "<i>K</i> が大きくなったのなら、錯体がより多くできて、赤色は濃くなるはずです。色がうすくなったので、<i>K</i> は小さくなりました。",
        // EN (option C): Heating favours the endothermic direction. The reverse reaction is favoured here, so the reverse reaction is the endothermic one, and the forward reaction is exothermic.
        "2": "加熱すると吸熱の向きが有利になります。ここでは逆反応が有利になったので、吸熱なのは逆反応で、正反応は発熱反応です。",
        // EN (option D): The temperature has changed, and temperature is the one change that alters <i>K</i>.
        "3": "温度が変わっています。温度は、<i>K</i> を変える唯一の変化です。",
      },
    },

    // ── lab-equilibrium-q004 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q004": {
      // EN: <p>A pink solution of cobalt(II) chloride in chloride ions turns blue when warmed and returns to pink when cooled in ice.</p><p class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)&nbsp;&nbsp;&nbsp;pink → blue</p><p>Which statement is correct?</p>
      stem: "<p>塩化物イオンを含む塩化コバルト(II)のピンク色の溶液は、温めると青色になり、氷で冷やすとピンク色に戻ります。</p><p class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)&nbsp;&nbsp;&nbsp;pink → blue</p><p>正しい記述はどれですか。</p>",
      options: [
        // EN: The forward reaction is exothermic and <i>K</i> is larger at the higher temperature.
        "正反応は発熱反応で、高い温度のほうが <i>K</i> は大きい。",
        // EN: The forward reaction is exothermic and <i>K</i> is smaller at the higher temperature.
        "正反応は発熱反応で、高い温度のほうが <i>K</i> は小さい。",
        // EN: The forward reaction is endothermic and <i>K</i> is larger at the higher temperature.
        "正反応は吸熱反応で、高い温度のほうが <i>K</i> は大きい。",
        // EN: The forward reaction is endothermic and <i>K</i> is the same at both temperatures.
        "正反応は吸熱反応で、<i>K</i> はどちらの温度でも同じである。",
      ],
      hints: [
        // EN: Warming gives more of the blue product. Which kind of reaction does heat favour?
        "温めると、青色の生成物が増えます。熱は、どちらの種類の反応を有利にするでしょうか。",
      ],
      // EN: <p>Warming gives more [CoCl<sub>4</sub>]<sup>2−</sup>: the forward reaction is favoured by a higher temperature, so it is endothermic. More product at equilibrium at the higher temperature means <i>K</i> is larger there. No reagent was added, so the change of concentrations must come from a change of <i>K</i>.</p>
      solution: "<p>温めると [CoCl<sub>4</sub>]<sup>2−</sup> が増えます。正反応は高い温度で有利になるので、吸熱反応です。高い温度で平衡での生成物が多いので、そこでは <i>K</i> が大きくなっています。試薬は何も加えていないので、濃度の変化は <i>K</i> の変化によるはずです。</p>",
      misconception: {
        // EN (option A): Warming shifts the position towards the endothermic direction. If the forward reaction were exothermic, warming would favour the reactants and the solution would turn pinker.
        "0": "温めると、平衡の位置は吸熱の向きに移動します。もし正反応が発熱反応なら、温めると反応物が有利になり、溶液はピンク色が強くなるはずです。",
        // EN (option B): Warming made more blue complex, so the forward reaction is favoured by heat, which means it is endothermic.
        "1": "温めると青色の錯体が増えたので、正反応は熱で有利になる、つまり吸熱反応です。",
        // EN (option D): The concentrations changed with temperature while nothing was added: that is only possible if <i>K</i> has changed.
        "3": "何も加えていないのに、温度で濃度が変わりました。これは <i>K</i> が変わった場合にしか起こりません。",
      },
    },

    // ── lab-equilibrium-q005 · short · exam · SL · Reactivity 2.3.4 · 2 marks
    "lab-equilibrium-q005": {
      // EN: <p>Concentrated hydrochloric acid is added to a violet solution of cobalt(II) chloride, and the solution turns blue.</p><p class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</p><p>Explain the colour change, and state what happens to the value of <i>K</i>.</p>
      stem: "<p>塩化コバルト(II)の紫色の溶液に濃塩酸を加えると、溶液は青色になります。</p><p class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</p><p>色の変化を説明（explain）し、<i>K</i> の値がどうなるかを述べ（state）なさい。</p>",
      hints: [
        // EN: Which species in the equilibrium does hydrochloric acid supply?
        "塩酸は、平衡にあるどの化学種を供給するでしょうか。",
      ],
      // EN: <p>Adding the acid increases the concentration of chloride ions, so the position of equilibrium shifts to the right to use up some of the added chloride (more blue [CoCl<sub>4</sub>]<sup>2−</sup> forms). <i>K</i> is unchanged, because it depends only on temperature.</p>
      answer: "<p>酸を加えると塩化物イオンの濃度が大きくなるので、加えられた塩化物イオンの一部を使うように平衡の位置が右に移動します（青色の [CoCl<sub>4</sub>]<sup>2−</sup> がさらにできます）。<i>K</i> は温度だけに依存するので、変わりません。</p>",
      markscheme: [
        // EN: Chloride ion concentration increases, so the position of equilibrium shifts to the right (forward) and more of the blue [CoCl<sub>4</sub>]<sup>2−</sup> forms.
        "塩化物イオンの濃度が大きくなるので、平衡の位置は右（正反応の向き）に移動し、青色の [CoCl<sub>4</sub>]<sup>2−</sup> がさらにできる。",
        // EN: <i>K</i> is unchanged because the temperature is constant (only temperature changes <i>K</i>).
        "温度が一定なので <i>K</i> は変わらない（<i>K</i> を変えるのは温度だけ）。",
      ],
    },

    // ── lab-equilibrium-q006 · mcq · foundation · SL · Tool 1 · 1 mark
    "lab-equilibrium-q006": {
      // EN: <p>In an experiment, 1 cm<sup>3</sup> of concentrated hydrochloric acid is added to a cobalt(II) chloride solution. Which precaution is the most appropriate?</p>
      stem: "<p>ある実験で、塩化コバルト(II)の溶液に濃塩酸 1 cm<sup>3</sup> を加えます。最も適切な安全上の注意はどれですか。</p>",
      options: [
        // EN: Work on an open bench and wear a lab coat only.
        "開放された実験台で、白衣だけを着て作業する。",
        // EN: Work in a fume cupboard and wear eye protection and gloves.
        "ドラフト内で作業し、保護眼鏡と手袋をつける。",
        // EN: Warm the acid first so that it mixes more quickly.
        "より速く混ざるように、まず酸を温める。",
        // EN: Pour any leftover acid and cobalt solution down the sink with a lot of water.
        "余った酸とコバルト溶液は、たくさんの水とともに流しに捨てる。",
      ],
      hints: [
        // EN: What are the hazards of concentrated hydrochloric acid, and of cobalt(II) chloride?
        "濃塩酸と塩化コバルト(II)には、それぞれどんな危険があるでしょうか。",
      ],
      // EN: <p>Concentrated HCl is corrosive and gives off irritating fumes, so it is used in a fume cupboard with eye protection and gloves. Cobalt solutions are toxic, so the waste is collected, not poured away.</p>
      solution: "<p>濃 HCl は腐食性があり、刺激性の蒸気を出すので、保護眼鏡と手袋をつけてドラフト内で使います。コバルトの溶液は有毒なので、廃液は流さずに集めます。</p>",
      misconception: {
        // EN (option A): Concentrated hydrochloric acid is corrosive and its fumes irritate the lungs. Eye protection is needed too, and a fume cupboard.
        "0": "濃塩酸は腐食性があり、その蒸気は肺を刺激します。保護眼鏡も、ドラフトも必要です。",
        // EN (option C): Warming concentrated acid increases the fumes and makes the hazard worse.
        "2": "濃い酸を温めると蒸気が増え、危険が大きくなります。",
        // EN (option D): Cobalt compounds are toxic and harmful to the environment; they go in a labelled waste container.
        "3": "コバルト化合物は有毒で、環境に害があります。ラベルのついた廃液容器に入れます。",
      },
    },

    // ── lab-equilibrium-q007 · multi · exam · SL · Tool 1 · 1 mark
    "lab-equilibrium-q007": {
      // EN: <p>A student investigates the effect of temperature on a cobalt(II) chloride equilibrium mixture by placing identical tubes in water baths at different temperatures and recording the colour. Which are <strong>controlled</strong> variables? Select all that apply.</p>
      stem: "<p>生徒が、塩化コバルト(II)の平衡混合物に対する温度の影響を、同じ試験管を異なる温度の湯浴に入れて色を記録することで調べます。<strong>制御変数</strong>はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: The volume of the cobalt solution in each tube.
        "各試験管に入れるコバルト溶液の体積。",
        // EN: The temperature of the water bath.
        "湯浴の温度。",
        // EN: The time each tube is left in its bath.
        "各試験管を湯浴に入れておく時間。",
        // EN: The colour of the solution.
        "溶液の色。",
      ],
      hints: [
        // EN: A controlled variable is kept the same in every tube. Which quantity is changed on purpose, and which is observed?
        "制御変数は、どの試験管でも同じに保たれる量です。意図的に変えられる量はどれで、観察される量はどれでしょうか。",
      ],
      // EN: <p>The temperature is the independent variable and the colour is the dependent variable. The volume of solution and the time in the bath are kept the same, so they are controlled.</p>
      solution: "<p>温度が独立変数で、色が従属変数です。溶液の体積と湯浴に入れる時間は、同じに保たれるので、制御変数です。</p>",
      misconception: {
        // EN (option B): The temperature is the variable the student changes on purpose: it is the independent variable.
        "1": "温度は、生徒が意図的に変える変数で、独立変数です。",
        // EN (option D): The colour is what is observed in response: it is the dependent variable.
        "3": "色は、その結果として観察されるもので、従属変数です。",
      },
    },

    // ── lab-equilibrium-q008 · numeric · exam · SL · Reactivity 2.3.3 · 1 mark
    "lab-equilibrium-q008": {
      // EN: <p>At a certain temperature, <i>K</i> = 0.050 for <span class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</span> (water omitted from the expression). Calculate <i>K</i> for the reverse reaction at the same temperature.</p>
      stem: "<p>ある温度で、<span class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</span> の <i>K</i> = 0.050 です（式では水を省く）。同じ温度での逆反応の <i>K</i> を計算しなさい。</p>",
      hints: [
        // EN: The expression for the reverse reaction is the reciprocal of the forward one.
        "逆反応の式は、正反応の式の逆数になります。",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = 1 ÷ <i>K</i> = 1 ÷ 0.050 = 20</div><p>A forward <i>K</i> below 1 means reactants are favoured; the reverse reaction has <i>K</i> above 1 and is favoured.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = 1 ÷ <i>K</i> = 1 ÷ 0.050 = 20</div><p>正反応の <i>K</i> が 1 より小さいことは、反応物が有利であることを意味します。逆反応の <i>K</i> は 1 より大きく、逆反応が有利です。</p>",
    },

    // ── lab-equilibrium-q009 · numeric · exam · AHL · Reactivity 2.3.5 · 1 mark
    "lab-equilibrium-q009": {
      // EN: <p>For <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>, a mixture has [Fe<sup>3+</sup>] = 3.0 × 10<sup>−3</sup> mol dm<sup>−3</sup>, [SCN<sup>−</sup>] = 2.0 × 10<sup>−4</sup> mol dm<sup>−3</sup> and [[Fe(SCN)]<sup>2+</sup>] = 1.2 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Calculate the reaction quotient, <i>Q</i>.</p>
      stem: "<p><span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> で、ある混合物の [Fe<sup>3+</sup>] = 3.0 × 10<sup>−3</sup> mol dm<sup>−3</sup>、[SCN<sup>−</sup>] = 2.0 × 10<sup>−4</sup> mol dm<sup>−3</sup>、[[Fe(SCN)]<sup>2+</sup>] = 1.2 × 10<sup>−4</sup> mol dm<sup>−3</sup> です。反応商 <i>Q</i> を計算しなさい。</p>",
      hints: [
        // EN: <i>Q</i> has the same expression as <i>K</i>, using the concentrations now.
        "<i>Q</i> は <i>K</i> と同じ式で、いまの濃度を使います。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = [[Fe(SCN)]<sup>2+</sup>] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])</div><div class="worked__math">= 1.2 × 10<sup>−4</sup> ÷ (3.0 × 10<sup>−3</sup> × 2.0 × 10<sup>−4</sup>) = 200</div><p>With <i>K</i> = 1.4 × 10<sup>2</sup>, <i>Q</i> &gt; <i>K</i>: the net reaction goes to the left.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = [[Fe(SCN)]<sup>2+</sup>] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])</div><div class=\"worked__math\">= 1.2 × 10<sup>−4</sup> ÷ (3.0 × 10<sup>−3</sup> × 2.0 × 10<sup>−4</sup>) = 200</div><p><i>K</i> = 1.4 × 10<sup>2</sup> なので、<i>Q</i> &gt; <i>K</i> です。正味の反応は左に進みます。</p>",
    },

    // ── lab-equilibrium-q010 · mcq · challenge · AHL · Reactivity 2.3.5 · 1 mark
    "lab-equilibrium-q010": {
      // EN: <p>An equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> is diluted by adding an equal volume of water at constant temperature. Which statement about the mixture immediately after dilution is correct?</p>
      stem: "<p><span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> の平衡混合物を、温度を一定にして、同じ体積の水を加えてうすめます。うすめた直後の混合物について、正しい記述はどれですか。</p>",
      options: [
        // EN: <i>Q</i> = <i>K</i> ÷ 2, so the net reaction goes to the right.
        "<i>Q</i> = <i>K</i> ÷ 2 なので、正味の反応は右に進む。",
        // EN: <i>Q</i> = <i>K</i>, because the temperature has not changed.
        "温度が変わっていないので、<i>Q</i> = <i>K</i> である。",
        // EN: <i>Q</i> = 2<i>K</i>, so the net reaction goes to the left.
        "<i>Q</i> = 2<i>K</i> なので、正味の反応は左に進む。",
        // EN: <i>Q</i> = 4<i>K</i>, so the net reaction goes to the left.
        "<i>Q</i> = 4<i>K</i> なので、正味の反応は左に進む。",
      ],
      hints: [
        // EN: Halve each of the three concentrations in the expression for <i>Q</i>. How does the ratio change?
        "<i>Q</i> の式の 3 つの濃度を、それぞれ半分にします。比はどう変わるでしょうか。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = (<i>c</i> ÷ 2) ÷ [(<i>a</i> ÷ 2)(<i>b</i> ÷ 2)] = 2 × <i>c</i> ÷ (<i>a</i><i>b</i>) = 2<i>K</i></div><p><i>Q</i> &gt; <i>K</i>, so the net reaction goes to the left: more of the side with more dissolved particles (two against one). This agrees with Le Châtelier’s principle.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = (<i>c</i> ÷ 2) ÷ [(<i>a</i> ÷ 2)(<i>b</i> ÷ 2)] = 2 × <i>c</i> ÷ (<i>a</i><i>b</i>) = 2<i>K</i></div><p><i>Q</i> &gt; <i>K</i> なので、正味の反応は左に進みます。溶けている粒子が多い側（2 個に対して 1 個）がふえます。これはルシャトリエの原理と一致します。</p>",
      misconception: {
        // EN (option A): Halving each concentration halves the numerator but divides the denominator by four. Work out the ratio carefully.
        "0": "各濃度を半分にすると、分子は半分になりますが、分母は 4 分の 1 になります。比を注意して計算しましょう。",
        // EN (option B): <i>K</i> is unchanged, but <i>Q</i> uses concentrations at that moment, and they have all changed.
        "1": "<i>K</i> は変わりませんが、<i>Q</i> はその時点の濃度を使い、その濃度がすべて変わっています。",
        // EN (option D): The numerator is halved and the denominator is quartered, so <i>Q</i> doubles, not quadruples.
        "3": "分子は半分、分母は 4 分の 1 になるので、<i>Q</i> は 4 倍ではなく 2 倍になります。",
      },
    },

    // ── lab-equilibrium-q011 · numeric · challenge · AHL · Reactivity 2.3.6 · 2 marks
    "lab-equilibrium-q011": {
      // EN: <p>A mixture is made with [Fe<sup>3+</sup>]<sub>0</sub> = 6.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> and [SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Its absorbance in a colorimeter is 0.395. A calibration graph for [Fe(SCN)]<sup>2+</sup> is a straight line through the origin with gradient 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>. Calculate <i>K</i><sub>c</sub> for <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>.</p>
      stem: "<p>[Fe<sup>3+</sup>]<sub>0</sub> = 6.00 × 10<sup>−3</sup> mol dm<sup>−3</sup>、[SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup> で混合物をつくります。比色計での吸光度は 0.395 です。[Fe(SCN)]<sup>2+</sup> の検量線は、原点を通る直線で、傾きは 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup> です。<span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> の <i>K</i><sub>c</sub> を計算しなさい。</p>",
      hints: [
        // EN: Find [[Fe(SCN)]<sup>2+</sup>] at equilibrium from absorbance ÷ gradient.
        "吸光度 ÷ 傾き から、平衡時の [[Fe(SCN)]<sup>2+</sup>] を求めます。",
        // EN: Subtract that from both starting concentrations (ICE table), then use <i>K</i><sub>c</sub> = [complex] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>]).
        "それを 2 つの最初の濃度から引き（ICE 表）、<i>K</i><sub>c</sub> = [錯体] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>]) を使います。",
      ],
      // EN: <div class="worked__math"><i>x</i> = 0.395 ÷ 4.53 × 10<sup>3</sup> = 8.72 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><div class="worked__math">[Fe<sup>3+</sup>]<sub>eq</sub> = 6.00 × 10<sup>−3</sup> − 8.72 × 10<sup>−5</sup> = 5.91 × 10<sup>−3</sup></div><div class="worked__math">[SCN<sup>−</sup>]<sub>eq</sub> = 2.00 × 10<sup>−4</sup> − 8.72 × 10<sup>−5</sup> = 1.13 × 10<sup>−4</sup></div><div class="worked__math"><i>K</i><sub>c</sub> = 8.72 × 10<sup>−5</sup> ÷ (5.91 × 10<sup>−3</sup> × 1.13 × 10<sup>−4</sup>) = 131 (about 1.3 × 10<sup>2</sup>)</div>
      solution: "<div class=\"worked__math\"><i>x</i> = 0.395 ÷ 4.53 × 10<sup>3</sup> = 8.72 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><div class=\"worked__math\">[Fe<sup>3+</sup>]<sub>eq</sub> = 6.00 × 10<sup>−3</sup> − 8.72 × 10<sup>−5</sup> = 5.91 × 10<sup>−3</sup></div><div class=\"worked__math\">[SCN<sup>−</sup>]<sub>eq</sub> = 2.00 × 10<sup>−4</sup> − 8.72 × 10<sup>−5</sup> = 1.13 × 10<sup>−4</sup></div><div class=\"worked__math\"><i>K</i><sub>c</sub> = 8.72 × 10<sup>−5</sup> ÷ (5.91 × 10<sup>−3</sup> × 1.13 × 10<sup>−4</sup>) = 131（約 1.3 × 10<sup>2</sup>）</div>",
    },

    // ── lab-equilibrium-q012 · mcq · exam · AHL · Reactivity 2.3.6 · 1 mark
    "lab-equilibrium-q012": {
      // EN: <p>To calibrate a colorimeter for [Fe(SCN)]<sup>2+</sup>, standards are made with a large excess of Fe<sup>3+</sup> and different small amounts of SCN<sup>−</sup>. Why is the large excess of Fe<sup>3+</sup> used?</p>
      stem: "<p>[Fe(SCN)]<sup>2+</sup> の比色計を検量するために、大過剰の Fe<sup>3+</sup> と、さまざまな少量の SCN<sup>−</sup> で標準溶液をつくります。なぜ大過剰の Fe<sup>3+</sup> を使うのですか。</p>",
      options: [
        // EN: Almost all the SCN<sup>−</sup> is converted to the complex, so [[Fe(SCN)]<sup>2+</sup>] is very nearly equal to the starting [SCN<sup>−</sup>].
        "SCN<sup>−</sup> のほとんどすべてが錯体に変わるので、[[Fe(SCN)]<sup>2+</sup>] は最初の [SCN<sup>−</sup>] にきわめて近くなる。",
        // EN: It increases the value of <i>K</i>, so that the complex is more stable.
        "<i>K</i> の値が大きくなり、錯体がより安定になる。",
        // EN: It acts as a catalyst, so the standards reach equilibrium sooner.
        "触媒として働くので、標準溶液がより早く平衡に達する。",
        // EN: It makes the solution colourless, so the colorimeter reads zero for the blank.
        "溶液が無色になるので、ブランクで比色計の読みがゼロになる。",
      ],
      hints: [
        // EN: What does a large excess of one reactant do to the position of equilibrium?
        "反応物の 1 つを大過剰にすると、平衡の位置はどうなるでしょうか。",
      ],
      // EN: <p>With a large excess of Fe<sup>3+</sup> the position is pushed so far to the right that nearly all the SCN<sup>−</sup> is converted. The concentration of the complex in each standard is then almost exactly the starting concentration of SCN<sup>−</sup>, which is known from the volumes used. This gives the calibration line.</p>
      solution: "<p>Fe<sup>3+</sup> が大過剰だと、平衡の位置は大きく右に偏り、SCN<sup>−</sup> のほとんどすべてが変換されます。すると、各標準溶液の錯体の濃度は、最初の SCN<sup>−</sup> の濃度にほぼ等しくなり、それは使った体積から分かっています。これで検量線が得られます。</p>",
      misconception: {
        // EN (option B): <i>K</i> depends only on temperature. Adding more reactant shifts the position, not <i>K</i>.
        "1": "<i>K</i> は温度だけに依存します。反応物をさらに加えると、<i>K</i> ではなく平衡の位置が移動します。",
        // EN (option C): Fe<sup>3+</sup> is a reactant, not a catalyst, and a catalyst would not change the position of equilibrium.
        "2": "Fe<sup>3+</sup> は触媒ではなく反応物で、触媒は平衡の位置を変えません。",
        // EN (option D): The blank is a separate solution with no SCN<sup>−</sup>. Fe<sup>3+</sup> is pale yellow and absorbs a little light, which is why the blank must contain it.
        "3": "ブランクは、SCN<sup>−</sup> を含まない別の溶液です。Fe<sup>3+</sup> は淡黄色で少し光を吸収するので、ブランクにはそれを含める必要があります。",
      },
    },

    // ── lab-equilibrium-q013 · short · challenge · AHL · Reactivity 2.3.6 · 2 marks
    "lab-equilibrium-q013": {
      // EN: <p>A student zeroes the colorimeter with distilled water instead of a blank containing Fe<sup>3+</sup> and nitric acid. Fe<sup>3+</sup> absorbs a little light at the wavelength used. State the effect of this error on the calibration line and on the values of <i>K</i><sub>c</sub>, and suggest an improvement.</p>
      stem: "<p>生徒が、Fe<sup>3+</sup> と硝酸を含むブランクの代わりに、蒸留水で比色計をゼロ合わせしました。Fe<sup>3+</sup> は、使った波長で少し光を吸収します。この誤差が検量線と <i>K</i><sub>c</sub> の値に与える影響を述べ（state）、改善案を挙げなさい。</p>",
      hints: [
        // EN: Does repeating the measurement remove this error? Is it random or systematic?
        "測定をくり返すと、この誤差はなくなるでしょうか。偶然誤差でしょうか、系統誤差でしょうか。",
      ],
      // EN: <p>Every absorbance reading is too high (the calibration line has a positive intercept, and the amount of the shift differs between tubes with different [Fe<sup>3+</sup>]). The concentrations of the complex found from the line are therefore wrong, so the values of <i>K</i><sub>c</sub> are systematically wrong. Zero the colorimeter with a blank that has the same Fe<sup>3+</sup> and acid but no thiocyanate.</p>
      answer: "<p>すべての吸光度の読みが高くなります（検量線の切片が正になり、ずれの大きさは [Fe<sup>3+</sup>] の異なる試験管ごとに違います）。したがって、検量線から求めた錯体の濃度は正しくなく、<i>K</i><sub>c</sub> の値も系統的に正しくなくなります。比色計は、チオシアン酸を除いて、Fe<sup>3+</sup> と酸は同じにしたブランクでゼロ合わせをします。</p>",
      markscheme: [
        // EN: Systematic error: all the absorbances are raised (positive intercept), by an amount that depends on [Fe<sup>3+</sup>], so [Fe(SCN)<sup>2+</sup>] and <i>K</i><sub>c</sub> are wrong (the direction depends on how the line is used).
        "系統誤差：すべての吸光度が [Fe<sup>3+</sup>] に応じた大きさだけ高くなり（切片が正）、したがって [Fe(SCN)<sup>2+</sup>] と <i>K</i><sub>c</sub> が正しくなくなる（どちら向きにずれるかは、直線の使い方による）。",
        // EN: Use a blank containing the same Fe<sup>3+</sup> and acid concentration but no SCN<sup>−</sup> to zero the colorimeter. Accept: subtract the absorbance of Fe<sup>3+</sup> alone.
        "Fe<sup>3+</sup> と酸の濃度は同じで、SCN<sup>−</sup> を含まないブランクで、比色計をゼロ合わせする。次も可：Fe<sup>3+</sup> だけの吸光度を差し引く。",
      ],
    },

    // ── lab-equilibrium-q014 · numeric · exam · AHL · Reactivity 2.3.6 · 1 mark
    "lab-equilibrium-q014": {
      // EN: <p>A student finds the mean <i>K</i><sub>c</sub> of the iron(III) thiocyanate equilibrium to be 1.52 × 10<sup>2</sup>. The textbook value is 1.40 × 10<sup>2</sup>. Calculate the percentage error.</p>
      stem: "<p>生徒が、チオシアン酸鉄(III)の平衡の <i>K</i><sub>c</sub> の平均が 1.52 × 10<sup>2</sup> であることを見つけました。教科書の値は 1.40 × 10<sup>2</sup> です。百分率誤差を計算しなさい。</p>",
      hints: [
        // EN: Percentage error = |experimental − literature| ÷ literature × 100.
        "百分率誤差 = |実験値 − 文献値| ÷ 文献値 × 100。",
      ],
      // EN: <div class="worked__math">% error = (152 − 140) ÷ 140 × 100 = 8.6 %</div><p>If the percentage uncertainty of the method is larger than this (about 7 % in the worked example in the lab), the difference is within the uncertainty; if it is smaller, a systematic error is likely.</p>
      solution: "<div class=\"worked__math\">% 誤差 = (152 − 140) ÷ 140 × 100 = 8.6 %</div><p>方法の百分率の不確かさがこれより大きければ（実験の例題では約 7 %）、差は不確かさの範囲内です。これより小さければ、系統誤差がある可能性が高くなります。</p>",
    },

  }
});
