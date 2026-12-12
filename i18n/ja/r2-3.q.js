/* r2-3 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-3', {
  questions: {

    // ── r2-3-q001 · mcq · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q001": {
      // EN: <p>Which statement is correct for a reversible reaction at dynamic equilibrium in a closed system?</p>
      stem: "<p>閉鎖系で動的平衡にある可逆反応について、正しい記述はどれですか。</p>",
      options: [
        // EN: The concentrations of the reactants and the products are equal.
        "反応物と生成物の濃度は等しい。",
        // EN: The forward and backward reactions have both stopped.
        "正反応も逆反応も止まっている。",
        // EN: The rate of the forward reaction is greater than the rate of the backward reaction.
        "正反応の速さは逆反応の速さより大きい。",
        // EN: The rate of the forward reaction equals the rate of the backward reaction.
        "正反応の速さは逆反応の速さに等しい。",
      ],
      hints: [
        // EN: “Dynamic” tells you that something is still happening.
        "「動的」とは、何かがまだ起こりつづけているということです。",
        // EN: Ask what has to be true for the concentrations to stop changing while both reactions continue.
        "どちらの反応も続いているのに、濃度が変わらなくなるには、何が成り立っている必要があるか考えましょう。",
      ],
      // EN: <p>At dynamic equilibrium both reactions continue at the same rate. Every product particle that forms is balanced by one that turns back, so the concentrations stay constant. They are usually not equal.</p>
      solution: "<p>動的平衡では、どちらの反応も同じ速さで続いています。できた生成物の粒子 1 個ごとに、もとに戻る粒子が 1 個あるので、濃度は一定のままです。濃度は、たいていは等しくありません。</p>",
      misconception: {
        // EN (option A): At equilibrium the concentrations are <em>constant</em>, not equal. A mixture can be 95 % products and still be at equilibrium.
        "0": "平衡では、濃度は<em>一定</em>であって、等しいとは限りません。混合物の 95 % が生成物でも、平衡であることがあります。",
        // EN (option B): Both reactions continue. That is what “dynamic” means. They go at the same rate, so there is no overall change.
        "1": "どちらの反応も続いています。これが「動的」の意味です。2 つの反応は同じ速さで進むので、全体としては変化がありません。",
        // EN (option C): If the forward rate were greater, products would keep building up and the concentrations would still be changing.
        "2": "正反応のほうが速ければ、生成物が増えつづけ、濃度は変わりつづけてしまいます。",
      },
    },

    // ── r2-3-q002 · multi · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q002": {
      // EN: <p>Which are characteristics of a system at dynamic equilibrium? Select <strong>all</strong> that apply.</p>
      stem: "<p>動的平衡にある系の特徴はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: It is a closed system: no matter enters or leaves.
        "閉鎖系である。物質が出入りしない。",
        // EN: Macroscopic properties such as colour and pressure are constant.
        "色や圧力などの巨視的な性質が一定である。",
        // EN: The amount of product is equal to the amount of reactant.
        "生成物の量と反応物の量が等しい。",
        // EN: Reactant particles are still turning into product particles.
        "反応物の粒子が、まだ生成物の粒子に変わりつづけている。",
        // EN: No more collisions take place between reactant particles.
        "反応物の粒子どうしの衝突は、もう起こらない。",
      ],
      hints: [
        // EN: There are three correct statements.
        "正しい記述は 3 つあります。",
        // EN: Think about what you can measure (colour, pressure) and what is happening to the particles.
        "測定できること（色、圧力）と、粒子に起こっていることを考えましょう。",
      ],
      // EN: <p>Correct: closed system; constant macroscopic properties (colour, pressure, concentration); both reactions continue at equal rates. The amounts of reactants and products are constant but not equal, and collisions never stop.</p>
      solution: "<p>正しいのは、閉鎖系であること、巨視的な性質（色、圧力、濃度）が一定であること、どちらの反応も等しい速さで続いていることです。反応物と生成物の量は一定ですが、等しくはありません。衝突が止まることもありません。</p>",
      misconception: {
        // EN (option C): The amounts are constant, but almost never equal. Their ratio depends on the value of K.
        "2": "量は一定ですが、等しいことはほとんどありません。その比は K の値によって決まります。",
        // EN (option E): Particles keep colliding and reacting in both directions. The two rates are simply equal.
        "4": "粒子は衝突しつづけ、どちらの向きにも反応しつづけています。2 つの速さがちょうど等しいだけです。",
      },
    },

    // ── r2-3-q003 · mcq · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q003": {
      // EN: <p>Some water is sealed in a flask and kept at 30 °C. After a while the pressure of water vapour in the flask stops changing. Which statement explains this?</p>
      stem: "<p>水をフラスコに封じ、30 °C に保ちます。しばらくすると、フラスコ内の水蒸気の圧力が変化しなくなりました。これを説明している記述はどれですか。</p>",
      options: [
        // EN: Evaporation has stopped because the air in the flask is saturated.
        "フラスコ内の空気が飽和しているので、蒸発が止まった。",
        // EN: All the liquid water has evaporated.
        "液体の水がすべて蒸発した。",
        // EN: The rate of evaporation equals the rate of condensation.
        "蒸発の速さが凝縮の速さに等しい。",
        // EN: The rate of condensation is greater than the rate of evaporation.
        "凝縮の速さが蒸発の速さより大きい。",
      ],
      hints: [
        // EN: This is a physical equilibrium: <span class="chem">H2O(l) <=> H2O(g)</span>.
        "これは物理平衡 <span class=\"chem\">H2O(l) <=> H2O(g)</span> です。",
        // EN: What two processes are happening at the surface of the liquid?
        "液体の表面では、どんな 2 つの過程が起こっていますか。",
      ],
      // EN: <p>In the sealed flask, <span class="chem">H2O(l) <=> H2O(g)</span> reaches dynamic equilibrium. Molecules still evaporate and condense, but at equal rates, so the amount of vapour, and so its pressure, stays constant.</p>
      solution: "<p>密閉したフラスコの中で、<span class=\"chem\">H2O(l) <=> H2O(g)</span> は動的平衡に達します。分子は蒸発と凝縮を続けていますが、その速さは等しいので、蒸気の量、つまり圧力が一定に保たれます。</p>",
      misconception: {
        // EN (option A): Molecules at the surface keep escaping. Evaporation never stops while there is liquid present.
        "0": "表面の分子は飛び出しつづけます。液体が残っているかぎり、蒸発は止まりません。",
        // EN (option B): Liquid is still present: the vapour pressure is constant because a balance has been reached, not because the liquid has gone.
        "1": "液体はまだ残っています。蒸気圧が一定なのは、つり合いに達したからで、液体がなくなったからではありません。",
        // EN (option D): If condensation were faster, the amount of vapour would fall and the pressure would keep dropping.
        "3": "凝縮のほうが速ければ、蒸気の量は減り、圧力は下がりつづけるはずです。",
      },
    },

    // ── r2-3-q004 · short · exam · SL · Reactivity 2.3.1 · 2 marks
    "r2-3-q004": {
      // EN: <p>A little liquid bromine is placed in a stoppered gas jar at constant temperature. The orange-brown colour of the vapour above the liquid becomes darker and then stops changing.</p><p>Describe <strong>two</strong> characteristics of the system once the colour stops changing. [2]</p>
      stem: "<p>少量の液体の臭素を、栓をした集気びんに入れ、温度を一定に保ちます。液体の上の蒸気の橙褐色は濃くなり、やがて変化しなくなりました。</p><p>色が変化しなくなったときの系の特徴を<strong>2 つ</strong>記述しなさい (describe)。[2]</p>",
      hints: [
        // EN: “Describe” means say what is true of the system, not why the colour got darker.
        "「記述しなさい」は、系について成り立つことを述べるという意味です。色がなぜ濃くなったかを述べるのではありません。",
        // EN: One point about rates, one about what stays the same.
        "1 つは速さについて、もう 1 つは変わらないものについて書きましょう。",
      ],
      // EN: <p>M1: evaporation and condensation happen at equal rates.</p><p>M2: the amount of bromine vapour, and so the colour, stays constant even though both processes continue.</p><p data-i18n="both">Exam tip: write “rates are equal”, never “concentrations are equal”.</p>
      solution: "<p>M1：蒸発と凝縮が等しい速さで起こっている。</p><p>M2：どちらの過程も続いているが、臭素の蒸気の量、したがって色は一定である。</p><p data-i18n=\"both\">Exam tip: write “rates are equal”, never “concentrations are equal”.</p>",
      // EN: <p>The system has reached dynamic equilibrium, <span class="chem">Br2(l) <=> Br2(g)</span>. The rate of evaporation equals the rate of condensation. The concentration of bromine vapour (the colour, the pressure) stays constant, although molecules are still moving between liquid and vapour.</p>
      answer: "<p>この系は動的平衡 <span class=\"chem\">Br2(l) <=> Br2(g)</span> に達しています。蒸発の速さと凝縮の速さは等しいです。分子は液体と蒸気の間を行き来しつづけていますが、臭素の蒸気の濃度（色、圧力）は一定のままです。</p>",
      markscheme: [
        // EN: Rate of evaporation = rate of condensation (rates of the forward and backward processes are equal).
        "蒸発の速さ = 凝縮の速さ（正方向の過程と逆方向の過程の速さが等しい）。",
        // EN: Concentration / amount of vapour (or colour, or vapour pressure) remains constant; both processes continue (it is dynamic). Accept “closed system” as an alternative second point.
        "蒸気の濃度 / 量（または色、蒸気圧）が一定のまま。どちらの過程も続いている（動的である）。「閉鎖系」を 2 つ目の別解として認める。",
      ],
    },

    // ── r2-3-q005 · mcq · exam · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q005": {
      // EN: <p>Hydrogen and iodine are sealed in a flask at 700 K and react: <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>. No HI is present at the start. Which describes the rates as the system approaches equilibrium?</p>
      stem: "<p>水素とヨウ素を 700 K でフラスコに封じると、<span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> のように反応します。はじめは HI がありません。系が平衡に近づくときの速さについて、正しい記述はどれですか。</p>",
      options: [
        // EN: The forward rate increases and the backward rate decreases until they are equal.
        "正反応の速さは大きくなり、逆反応の速さは小さくなって、やがて等しくなる。",
        // EN: The forward rate decreases and the backward rate increases until they are equal.
        "正反応の速さは小さくなり、逆反応の速さは大きくなって、やがて等しくなる。",
        // EN: Both rates decrease until they reach zero.
        "両方の速さが小さくなり、0 になる。",
        // EN: The forward rate stays constant while the backward rate rises to meet it.
        "正反応の速さは一定のままで、逆反応の速さが大きくなってそれに追いつく。",
      ],
      hints: [
        // EN: At the start, which reaction is fastest, and which has a rate of zero?
        "はじめは、どちらの反応が最も速く、どちらの速さが 0 でしょうか。",
        // EN: How do the concentrations of the reactants and of HI change with time?
        "反応物と HI の濃度は、時間とともにどう変わりますか。",
      ],
      // EN: <p>At the start there is no HI, so the backward rate is zero and the forward rate is at its highest. As H<sub>2</sub> and I<sub>2</sub> are used up, the forward rate falls. As HI builds up, the backward rate rises. When the two rates meet, equilibrium is reached.</p>
      solution: "<p>はじめは HI がないので、逆反応の速さは 0 で、正反応の速さは最大です。H<sub>2</sub> と I<sub>2</sub> が使われるにつれて、正反応の速さは下がります。HI が増えるにつれて、逆反応の速さは上がります。2 つの速さが一致したとき、平衡に達します。</p>",
      misconception: {
        // EN (option A): The forward rate depends on the concentrations of H<sub>2</sub> and I<sub>2</sub>, which fall as they are used up. So the forward rate falls, it does not rise.
        "0": "正反応の速さは H<sub>2</sub> と I<sub>2</sub> の濃度で決まり、これらは使われて減っていきます。したがって、正反応の速さは上がらず、下がります。",
        // EN (option C): The rates become equal, not zero. At equilibrium both reactions still go on.
        "2": "2 つの速さは 0 ではなく、等しくなります。平衡でも、どちらの反応も続いています。",
        // EN (option D): As H<sub>2</sub> and I<sub>2</sub> are used up their concentrations fall, so the forward rate cannot stay constant.
        "3": "H<sub>2</sub> と I<sub>2</sub> が使われると濃度が下がるので、正反応の速さは一定のままではいられません。",
      },
    },

    // ── r2-3-q006 · order · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q006": {
      // EN: <p>Colourless <span class="chem">N2O4</span> is sealed in a flask. It slowly forms brown <span class="chem">NO2</span>: <span class="chem">N2O4(g) <=> 2NO2(g)</span>. Put the stages in order, starting when the flask is sealed.</p>
      stem: "<p>無色の <span class=\"chem\">N2O4</span> をフラスコに封じると、ゆっくり褐色の <span class=\"chem\">NO2</span> ができます：<span class=\"chem\">N2O4(g) <=> 2NO2(g)</span>。フラスコを封じたときから始めて、段階を順に並べなさい。</p>",
      options: [
        // EN: Only N<sub>2</sub>O<sub>4</sub> is present: the forward rate is highest and the backward rate is zero.
        "N<sub>2</sub>O<sub>4</sub> だけがある：正反応の速さが最大で、逆反応の速さは 0。",
        // EN: NO<sub>2</sub> forms and the colour darkens: the forward rate falls and the backward rate rises.
        "NO<sub>2</sub> ができて色が濃くなる：正反応の速さは下がり、逆反応の速さは上がる。",
        // EN: The forward and backward rates become equal.
        "正反応と逆反応の速さが等しくなる。",
        // EN: The colour stays constant although both reactions continue.
        "どちらの反応も続いているが、色は一定のまま。",
      ],
      hints: [
        // EN: Start where there is no product at all.
        "生成物がまったくない状態から始めましょう。",
        // EN: The last stage is what you would observe once equilibrium has been reached.
        "最後の段階は、平衡に達した後に観察されることです。",
      ],
      // EN: <p>Only reactant at first, so only the forward reaction happens. As product forms, the forward rate falls and the backward rate rises. When the rates are equal the system is at equilibrium, and the colour stays constant even though both reactions are still going.</p>
      solution: "<p>はじめは反応物だけなので、起こるのは正反応だけです。生成物ができるにつれて、正反応の速さは下がり、逆反応の速さは上がります。速さが等しくなると、系は平衡にあり、どちらの反応も続いていますが、色は一定のままです。</p>",
    },

    // ── r2-3-q007 · short · challenge · SL · Reactivity 2.3.1 · 2 marks
    "r2-3-q007": {
      // EN: <p>A mixture of <span class="chem">H2</span>, <span class="chem">I2</span> and <span class="chem">HI</span> is at equilibrium in a sealed flask. A small amount of iodine made of a radioactive isotope is added, and the flask is kept at the same temperature. After some time the radioactivity is found in the <span class="chem">HI</span> molecules as well as in the <span class="chem">I2</span>.</p><p>Explain how this shows that the equilibrium is dynamic. [2]</p>
      stem: "<p><span class=\"chem\">H2</span>、<span class=\"chem\">I2</span>、<span class=\"chem\">HI</span> の混合物が、密閉したフラスコの中で平衡にあります。放射性同位体でできた少量のヨウ素を加え、フラスコを同じ温度に保ちます。しばらくすると、放射能が <span class=\"chem\">I2</span> だけでなく <span class=\"chem\">HI</span> の分子にも見つかりました。</p><p>このことが、平衡が動的であることをどう示しているかを説明しなさい (explain)。[2]</p>",
      hints: [
        // EN: If the reactions had stopped, where would the radioactive atoms stay?
        "反応が止まっていたら、放射性の原子はどこにとどまるでしょうか。",
        // EN: The concentrations did not change. What does that tell you about the two rates?
        "濃度は変わりませんでした。このことから、2 つの速さについて何がわかりますか。",
      ],
      // EN: <p>If the reactions had stopped, the radioactive atoms would stay in the I<sub>2</sub> molecules they were added as. Finding them in HI shows that I<sub>2</sub> is still turning into HI (and HI back into I<sub>2</sub>). Because the total concentrations stay constant, the two opposite reactions must have equal rates: the equilibrium is dynamic.</p>
      solution: "<p>反応が止まっていたら、放射性の原子は、加えたときの I<sub>2</sub> 分子の中にとどまるはずです。HI に見つかったことは、I<sub>2</sub> がまだ HI に変わりつづけている（そして HI が I<sub>2</sub> に戻っている）ことを示します。全体の濃度は一定なので、逆向きの 2 つの反応の速さは等しいはずです。したがって、平衡は動的です。</p>",
      // EN: <p>The radioactive iodine atoms can only end up in HI if the forward reaction is still happening, turning I<sub>2</sub> into HI. Over time the labelled atoms spread among I<sub>2</sub> and HI because both the forward and the backward reactions continue. Yet the overall concentrations stay the same, so the two reactions must be going at equal rates.</p>
      answer: "<p>放射性のヨウ素原子が HI に入るのは、I<sub>2</sub> を HI に変える正反応がまだ起こっている場合だけです。時間がたつと、正反応も逆反応も続いているので、印をつけた原子は I<sub>2</sub> と HI の間に広がります。それでも全体の濃度は変わらないので、2 つの反応は等しい速さで進んでいるはずです。</p>",
      markscheme: [
        // EN: Labelled iodine appearing in HI shows that the forward reaction (I<sub>2</sub> → HI) is still happening at equilibrium / the reactions have not stopped.
        "HI に印をつけたヨウ素が現れることは、平衡でも正反応 (I<sub>2</sub> → HI) がまだ起こっていること、つまり反応が止まっていないことを示す。",
        // EN: Labelled atoms are exchanged in both directions while the overall concentrations stay constant, so the forward and backward rates are equal.
        "印をつけた原子が両方向に入れ替わる一方で、全体の濃度は一定のままなので、正反応と逆反応の速さは等しい。",
      ],
    },

    // ── r2-3-q008 · mcq · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q008": {
      // EN: <p>What is the equilibrium constant expression for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>?</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> の平衡定数の式はどれですか。</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span><span>[NH<sub>3</sub>]<sup>2</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span><span>[NH<sub>3</sub>]<sup>2</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>2[NH<sub>3</sub>]</span><span>[N<sub>2</sub>] × 3[H<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>2[NH<sub>3</sub>]</span><span>[N<sub>2</sub>] × 3[H<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>] + [H<sub>2</sub>]<sup>3</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>] + [H<sub>2</sub>]<sup>3</sup></span></span>",
      ],
      hints: [
        // EN: Products over reactants.
        "生成物を反応物で割ります。",
        // EN: Each coefficient in the equation becomes a power.
        "反応式の各係数が指数になります。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span></div><p>Products on top, reactants underneath, terms multiplied, and each coefficient becomes the power of its concentration.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span></div><p>生成物が分子、反応物が分母にあり、項は掛け合わせ、各係数がその濃度の指数になります。</p>",
      misconception: {
        // EN (option A): This is upside down. Products go on top and reactants underneath.
        "0": "これは上下が逆です。生成物が分子、反応物が分母に来ます。",
        // EN (option B): The coefficients become <em>powers</em>, not multipliers.
        "1": "係数は掛ける数ではなく、<em>指数</em>になります。",
        // EN (option D): The concentration terms are multiplied together, not added.
        "3": "濃度の項は足し合わせるのではなく、掛け合わせます。",
      },
    },

    // ── r2-3-q009 · mcq · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q009": {
      // EN: <p>What is the equilibrium constant expression for <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>?</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> の平衡定数の式はどれですか。</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]</span><span>[SO<sub>2</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]</span><span>[SO<sub>2</sub>][O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span><span>[SO<sub>3</sub>]<sup>2</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span><span>[SO<sub>3</sub>]<sup>2</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[2SO<sub>3</sub>]</span><span>[2SO<sub>2</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[2SO<sub>3</sub>]</span><span>[2SO<sub>2</sub>][O<sub>2</sub>]</span></span>",
      ],
      hints: [
        // EN: Which species is the product?
        "生成物はどの物質ですか。",
        // EN: Where do the 2s go?
        "2 はどこに入りますか。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span></div>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span></div>",
      misconception: {
        // EN (option A): The coefficients are missing. The 2s in the equation must appear as powers.
        "0": "係数が抜けています。反応式の 2 は指数として現れなければなりません。",
        // EN (option C): This is the expression for the reverse reaction. For the equation as written, SO<sub>3</sub> is the product and goes on top.
        "2": "これは逆反応の式です。書かれたとおりの反応式では、SO<sub>3</sub> が生成物なので分子に来ます。",
        // EN (option D): A coefficient is not written inside the bracket. It becomes a power outside it.
        "3": "係数は括弧の中には書きません。括弧の外の指数になります。",
      },
    },

    // ── r2-3-q010 · mcq · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q010": {
      // EN: <p>Ammonia reacts with oxygen at high temperature: <span class="chem">4NH3(g) + 5O2(g) <=> 4NO(g) + 6H2O(g)</span>. What is the equilibrium constant expression?</p>
      stem: "<p>アンモニアは高温で酸素と反応します：<span class=\"chem\">4NH3(g) + 5O2(g) <=> 4NO(g) + 6H2O(g)</span>。平衡定数の式はどれですか。</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[NO]<sup>4</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NO][H<sub>2</sub>O]</span><span>[NH<sub>3</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO][H<sub>2</sub>O]</span><span>[NH<sub>3</sub>][O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>4[NO] + 6[H<sub>2</sub>O]</span><span>4[NH<sub>3</sub>] + 5[O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>4[NO] + 6[H<sub>2</sub>O]</span><span>4[NH<sub>3</sub>] + 5[O<sub>2</sub>]</span></span>",
      ],
      hints: [
        // EN: Check the state symbol of water.
        "水の状態記号を確認しましょう。",
        // EN: Every gaseous species in a gas-phase equilibrium appears in K.
        "気相の平衡では、気体の物質はすべて K に入ります。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span></div><p>All four species are gases, so this is a homogeneous equilibrium and every one of them appears, each raised to the power of its coefficient.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span></div><p>4 つの物質はすべて気体なので、これは均一系の平衡です。そのため、すべての物質が、それぞれの係数を指数として式に入ります。</p>",
      misconception: {
        // EN (option A): Water is a gas here, at the same temperature as everything else, so it is part of this homogeneous mixture and must appear in K.
        "0": "ここでは水はほかの物質と同じ温度の気体なので、この均一な混合物の一部であり、K に入らなければなりません。",
        // EN (option C): The coefficients have been left out. They must become powers.
        "2": "係数が抜けています。係数は指数にならなければなりません。",
        // EN (option D): Concentrations are multiplied and coefficients are powers. Nothing is added in a K expression.
        "3": "濃度は掛け合わせ、係数は指数になります。K の式には足し算はありません。",
      },
    },

    // ── r2-3-q011 · mcq · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q011": {
      // EN: <p>The equilibrium constant expression for a gas-phase reaction is</p><div class="worked__math"><i>K</i> = <span class="frac"><span>[NO<sub>2</sub>]<sup>2</sup></span><span>[NO]<sup>2</sup>[O<sub>2</sub>]</span></span></div><p>Which equation does it describe?</p>
      stem: "<p>ある気相反応の平衡定数の式は次のとおりです。</p><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NO<sub>2</sub>]<sup>2</sup></span><span>[NO]<sup>2</sup>[O<sub>2</sub>]</span></span></div><p>この式は、どの反応式を表していますか。</p>",
      options: [
        // EN: <span class="chem">2NO2(g) <=> 2NO(g) + O2(g)</span>
        "<span class=\"chem\">2NO2(g) <=> 2NO(g) + O2(g)</span>",
        // EN: <span class="chem">NO(g) + O2(g) <=> NO2(g)</span>
        "<span class=\"chem\">NO(g) + O2(g) <=> NO2(g)</span>",
        // EN: <span class="chem">2NO(g) + O2(g) <=> 2NO2(g)</span>
        "<span class=\"chem\">2NO(g) + O2(g) <=> 2NO2(g)</span>",
        // EN: <span class="chem">2NO(g) + O2(g) <=> NO2(g)</span>
        "<span class=\"chem\">2NO(g) + O2(g) <=> NO2(g)</span>",
      ],
      hints: [
        // EN: Species on top are products, species underneath are reactants.
        "分子にある物質は生成物、分母にある物質は反応物です。",
        // EN: Each power is a coefficient.
        "各指数が係数です。",
      ],
      // EN: <p>NO<sub>2</sub> is on top, so it is the product, with coefficient 2. NO (power 2) and O<sub>2</sub> (power 1) are underneath, so they are the reactants: <span class="chem">2NO(g) + O2(g) <=> 2NO2(g)</span>. The equation is balanced, as it must be.</p>
      solution: "<p>NO<sub>2</sub> は分子にあるので生成物で、係数は 2 です。NO（指数 2）と O<sub>2</sub>（指数 1）は分母にあるので反応物です：<span class=\"chem\">2NO(g) + O2(g) <=> 2NO2(g)</span>。この反応式は、必ずそうなるように、釣り合っています。</p>",
      misconception: {
        // EN (option A): This is the reverse reaction. Its K would have NO<sub>2</sub> on the bottom.
        "0": "これは逆反応です。その K では NO<sub>2</sub> が分母に来ます。",
        // EN (option B): The powers tell you the coefficients: NO and NO<sub>2</sub> both have a power of 2. This equation is not balanced either.
        "1": "指数が係数を表します。NO と NO<sub>2</sub> はどちらも指数が 2 です。この反応式は釣り合ってもいません。",
        // EN (option D): NO<sub>2</sub> has a power of 2 in the expression, so its coefficient is 2. This equation is not balanced.
        "3": "式の中で NO<sub>2</sub> の指数は 2 なので、その係数は 2 です。この反応式は釣り合っていません。",
      },
    },

    // ── r2-3-q012 · short · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q012": {
      // EN: <p>Ethanoic acid and ethanol are mixed and react to form ethyl ethanoate and water. All four substances are in the same liquid phase.</p><div class="worked__math"><span class="chem">CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)</span></div><p>Deduce the equilibrium constant expression. [1]</p>
      stem: "<p>エタン酸とエタノールを混ぜると、反応してエタン酸エチルと水ができます。4 つの物質はすべて同じ液相にあります。</p><div class=\"worked__math\"><span class=\"chem\">CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)</span></div><p>平衡定数の式を導きなさい (deduce)。[1]</p>",
      hints: [
        // EN: All coefficients are 1, so there are no powers to write.
        "係数はすべて 1 なので、書くべき指数はありません。",
        // EN: Water is a product here, made in the reaction. It is not the solvent.
        "ここでは水は反応でできる生成物で、溶媒ではありません。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div><p>This is a homogeneous equilibrium: everything is in one liquid phase. Water is formed in the reaction, so it appears in K like any other product.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div><p>これは均一系の平衡です。すべてが 1 つの液相にあります。水は反応で生じるので、ほかの生成物と同じように K に入ります。</p>",
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div>
      answer: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div>",
      markscheme: [
        // EN: Correct expression with both products on top and both reactants underneath, including [H<sub>2</sub>O].
        "2 つの生成物が分子、2 つの反応物が分母にあり、[H<sub>2</sub>O] を含む正しい式。",
      ],
    },

    // ── r2-3-q013 · multi · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q013": {
      // EN: <p>Which statements about the equilibrium constant, <i>K</i>, for a homogeneous reaction are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>均一系の反応の平衡定数 <i>K</i> について、正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: It is calculated from the concentrations at equilibrium.
        "平衡時の濃度から計算する。",
        // EN: Its value changes if the initial concentrations of the reactants are changed.
        "反応物のはじめの濃度を変えると、値が変わる。",
        // EN: The coefficients in the balanced equation appear as powers.
        "釣り合いのとれた反応式の係数が指数として現れる。",
        // EN: Its value depends on the temperature.
        "値は温度によって決まる。",
        // EN: Its value increases when a catalyst is added.
        "触媒を加えると、値が大きくなる。",
      ],
      hints: [
        // EN: Only one thing changes the value of K.
        "K の値を変えるのは、1 つだけです。",
        // EN: K is built from the equation and from equilibrium concentrations.
        "K は、反応式と平衡時の濃度から組み立てられます。",
      ],
      // EN: <p>K uses equilibrium concentrations, with coefficients as powers, and depends only on temperature. Starting concentrations and catalysts do not change it.</p>
      solution: "<p>K には平衡時の濃度を使い、係数を指数とし、温度だけに依存します。はじめの濃度や触媒は K を変えません。</p>",
      misconception: {
        // EN (option B): Different starting mixtures reach different equilibrium concentrations, but they always give the same value of K at that temperature.
        "1": "はじめの混合物が違えば、平衡時の濃度も違いますが、その温度では、いつも同じ K の値になります。",
        // EN (option E): A catalyst speeds up the forward and backward reactions equally. It does not change K or the equilibrium mixture.
        "4": "触媒は正反応と逆反応を同じだけ速くします。K も平衡混合物も変えません。",
      },
    },

    // ── r2-3-q014 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q014": {
      // EN: <p>At 298 K, an equilibrium has <i>K</i> = 2 × 10<sup>−9</sup>. What does this tell you about the equilibrium mixture?</p>
      stem: "<p>298 K で、ある平衡の <i>K</i> = 2 × 10<sup>−9</sup> です。このことから、平衡混合物についてどんなことがわかりますか。</p>",
      options: [
        // EN: It contains mostly reactants.
        "反応物がほとんどである。",
        // EN: It contains mostly products.
        "生成物がほとんどである。",
        // EN: It contains equal amounts of reactants and products.
        "反応物と生成物が同じ量ずつある。",
        // EN: The reaction reaches equilibrium very slowly.
        "反応は、とてもゆっくり平衡に達する。",
      ],
      hints: [
        // EN: K = [products] ÷ [reactants], roughly. Is the top bigger or smaller than the bottom?
        "おおまかには K = [生成物] ÷ [反応物] です。分子は分母より大きいですか、小さいですか。",
      ],
      // EN: <p>K ≪ 1, so the products term is far smaller than the reactants term. The equilibrium lies well to the left: the mixture is mostly reactants and the reaction hardly happens.</p>
      solution: "<p>K ≪ 1 なので、生成物の項は反応物の項よりはるかに小さいです。平衡は大きく左に偏っています。混合物は反応物がほとんどで、反応はほとんど起こりません。</p>",
      misconception: {
        // EN (option B): Products are on top of the K expression. A very small K means the top is tiny compared with the bottom: very little product.
        "1": "生成物は K の式の分子にあります。K が非常に小さいということは、分子が分母にくらべてごく小さい、つまり生成物がごくわずかだということです。",
        // EN (option C): Similar amounts of both would give K close to 1, not 2 × 10<sup>−9</sup>.
        "2": "両方が同程度なら K は 1 に近くなり、2 × 10<sup>−9</sup> にはなりません。",
        // EN (option D): K tells you how far a reaction goes, not how fast. A tiny K says nothing about the rate.
        "3": "K は反応がどこまで進むかを表し、どれだけ速いかは表しません。K が小さくても、速さについては何もわかりません。",
      },
    },

    // ── r2-3-q015 · numeric · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q015": {
      // EN: <p>For <span class="chem">A(g) + B(g) <=> C(g)</span>, <i>K</i> = 25 at a certain temperature. Calculate <i>K</i> for <span class="chem">C(g) <=> A(g) + B(g)</span> at the same temperature.</p>
      stem: "<p><span class=\"chem\">A(g) + B(g) <=> C(g)</span> の <i>K</i> は、ある温度で 25 です。同じ温度での <span class=\"chem\">C(g) <=> A(g) + B(g)</span> の <i>K</i> を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Write both expressions. How is one related to the other?
        "2 つの式を書きましょう。一方は他方とどんな関係にありますか。",
        // EN: Reversing the equation turns the expression upside down: <i>K</i>′ = 1 / <i>K</i>.
        "反応式を逆にすると、式の上下が入れ替わります：<i>K</i>′ = 1 / <i>K</i>。",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span><i>K</i></span></span> = <span class="frac"><span>1</span><span>25</span></span> = <strong>0.040</strong></div><p>The products of one reaction are the reactants of the other, so the expression is inverted.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span><i>K</i></span></span> = <span class=\"frac\"><span>1</span><span>25</span></span> = <strong>0.040</strong></div><p>一方の反応の生成物は他方の反応の反応物なので、式は逆数になります。</p>",
    },

    // ── r2-3-q016 · numeric · exam · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q016": {
      // EN: <p>At 500 K the equilibrium constant for <span class="chem">2NOBr(g) <=> 2NO(g) + Br2(g)</span> is 4.0 × 10<sup>−3</sup>. Calculate the equilibrium constant for <span class="chem">2NO(g) + Br2(g) <=> 2NOBr(g)</span> at 500 K.</p>
      stem: "<p>500 K での <span class=\"chem\">2NOBr(g) <=> 2NO(g) + Br2(g)</span> の平衡定数は 4.0 × 10<sup>−3</sup> です。500 K での <span class=\"chem\">2NO(g) + Br2(g) <=> 2NOBr(g)</span> の平衡定数を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Is the second equation the reverse of the first, with the same coefficients?
        "2 つ目の反応式は、1 つ目の係数は同じままで逆向きにしたものですか。",
        // EN: <i>K</i>′ = 1 / <i>K</i>.
        "<i>K</i>′ = 1 / <i>K</i>。",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>4.0 × 10<sup>−3</sup></span></span> = <strong>250</strong></div><p>The coefficients are the same, so only the inversion applies. A small K for one direction means a large K for the other.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>4.0 × 10<sup>−3</sup></span></span> = <strong>250</strong></div><p>係数は同じなので、逆数にするだけです。一方向の K が小さければ、逆方向の K は大きくなります。</p>",
    },

    // ── r2-3-q017 · mcq · exam · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q017": {
      // EN: <p>At a certain temperature, <i>K</i> = 0.020 for <span class="chem">2HI(g) <=> H2(g) + I2(g)</span>. What is <i>K</i> for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> at the same temperature?</p>
      stem: "<p>ある温度で、<span class=\"chem\">2HI(g) <=> H2(g) + I2(g)</span> の <i>K</i> = 0.020 です。同じ温度での <span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> の <i>K</i> はいくらですか。</p>",
      options: [
        // EN: −0.020
        "−0.020",
        // EN: 0.020
        "0.020",
        // EN: 50
        "50",
        // EN: 0.010
        "0.010",
      ],
      hints: [
        // EN: Write the K expression for each reaction.
        "それぞれの反応の K の式を書きましょう。",
        // EN: One expression is the other turned upside down.
        "一方の式は、他方の上下を入れ替えたものです。",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>0.020</span></span> = <strong>50</strong></div>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>0.020</span></span> = <strong>50</strong></div>",
      misconception: {
        // EN (option A): K is a ratio of concentrations, so it is always positive. Reversing a reaction inverts K; it does not change its sign.
        "0": "K は濃度の比なので、つねに正です。反応を逆にすると K は逆数になりますが、符号は変わりません。",
        // EN (option B): The two equations are different. Reversing the reaction swaps top and bottom of the expression, so K changes.
        "1": "2 つの反応式は別物です。反応を逆にすると、式の分子と分母が入れ替わるので、K は変わります。",
        // EN (option D): You halved K. Reversing an equation gives the reciprocal, 1 ÷ K.
        "3": "K を半分にしてしまっています。反応式を逆にすると、逆数 1 ÷ K になります。",
      },
    },

    // ── r2-3-q018 · numeric · challenge · SL · Reactivity 2.3.3 · 2 marks
    "r2-3-q018": {
      // EN: <p>At a certain temperature <i>K</i> = 0.50 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>K</i> for <span class="chem">NH3(g) <=> ½N2(g) + 3/2H2(g)</span> at the same temperature.</p>
      stem: "<p>ある温度で、<span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> の <i>K</i> = 0.50 です。</p><p>同じ温度での <span class=\"chem\">NH3(g) <=> ½N2(g) + 3/2H2(g)</span> の <i>K</i> を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Two changes have been made to the equation: it has been reversed and halved.
        "反応式には 2 つの変更が加えられています。逆向きにし、係数を半分にしています。",
        // EN: Reversing gives 1/<i>K</i>. Halving the coefficients halves every power, which is a square root.
        "逆向きにすると 1/<i>K</i> になります。係数を半分にすると、すべての指数が半分になり、つまり平方根になります。",
      ],
      // EN: <p>Write the new expression and compare it with the original:</p><div class="worked__math"><i>K</i>′ = <span class="frac"><span>[N<sub>2</sub>]<sup>1/2</sup>[H<sub>2</sub>]<sup>3/2</sup></span><span>[NH<sub>3</sub>]</span></span> = <span class="frac"><span>1</span><span><i>K</i><sup>1/2</sup></span></span></div><div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>√0.50</span></span> = <strong>1.4</strong></div><p>The guide asks you to handle reversed equations. Scaling an equation is the same idea applied to the powers, and is a good check that you understand where the powers come from.</p>
      solution: "<p>新しい式を書いて、もとの式と比べます。</p><div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>[N<sub>2</sub>]<sup>1/2</sup>[H<sub>2</sub>]<sup>3/2</sup></span><span>[NH<sub>3</sub>]</span></span> = <span class=\"frac\"><span>1</span><span><i>K</i><sup>1/2</sup></span></span></div><div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>√0.50</span></span> = <strong>1.4</strong></div><p>指導の手引きが求めているのは、反応式を逆にする場合の扱いです。反応式の係数を何倍かにするのは、同じ考え方を指数に当てはめたもので、指数がどこから来るかを理解しているかの確認にもなります。</p>",
    },

    // ── r2-3-q019 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q019": {
      // EN: <p>For which value of <i>K</i> would the equilibrium mixture contain significant amounts of both reactants and products?</p>
      stem: "<p>平衡混合物に、反応物と生成物の両方がかなりの量含まれるのは、<i>K</i> がどの値のときですか。</p>",
      options: [
        // EN: 5 × 10<sup>−12</sup>
        "5 × 10<sup>−12</sup>",
        // EN: 3 × 10<sup>15</sup>
        "3 × 10<sup>15</sup>",
        // EN: 1 × 10<sup>−6</sup>
        "1 × 10<sup>−6</sup>",
        // EN: 0.8
        "0.8",
      ],
      hints: [
        // EN: Products ÷ reactants ≈ 1 when there is a similar amount of each.
        "どちらも同程度の量なら、生成物 ÷ 反応物 ≈ 1 です。",
      ],
      // EN: <p>A value of K near 1 means the top and the bottom of the expression are of similar size, so there are significant amounts of both. Very small K: mostly reactants. Very large K: mostly products.</p>
      solution: "<p>K が 1 に近いということは、式の分子と分母が同程度の大きさで、両方がかなりの量あるということです。K が非常に小さければ反応物がほとんど、K が非常に大きければ生成物がほとんどです。</p>",
      misconception: {
        // EN (option A): This K is extremely small. The mixture is almost all reactants.
        "0": "この K は極端に小さい値です。混合物はほとんどが反応物です。",
        // EN (option B): This K is extremely large. The reaction goes almost to completion and very little reactant is left.
        "1": "この K は極端に大きい値です。反応はほぼ最後まで進み、反応物はほとんど残りません。",
        // EN (option C): K ≪ 1 here. The mixture is mostly reactants.
        "2": "ここでは K ≪ 1 です。混合物は反応物がほとんどです。",
      },
    },

    // ── r2-3-q033 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q033": {
      // EN: <p>A gaseous equilibrium mixture is in a sealed container. Which change alters the value of <i>K</i>?</p>
      stem: "<p>気体の平衡混合物が密閉容器に入っています。<i>K</i> の値を変えるのは、どの変化ですか。</p>",
      options: [
        // EN: Adding more of one of the reactants
        "反応物の 1 つをさらに加える",
        // EN: Increasing the pressure by reducing the volume
        "体積を小さくして圧力を上げる",
        // EN: Changing the temperature
        "温度を変える",
        // EN: Adding a catalyst
        "触媒を加える",
      ],
      hints: [
        // EN: K is a constant only at a fixed …?
        "K が一定なのは、何が一定のときだけでしょうか。",
      ],
      // EN: <p>K depends only on temperature. Changes in concentration or pressure move the position of equilibrium until the mixture fits the same K again. A catalyst changes neither.</p>
      solution: "<p>K は温度だけに依存します。濃度や圧力の変化は、混合物が再び同じ K を満たすまで、平衡の位置を移動させます。触媒は、どちらも変えません。</p>",
      misconception: {
        // EN (option A): Adding a reactant shifts the position of equilibrium, but the new mixture has the same value of K.
        "0": "反応物を加えると平衡の位置は移動しますが、新しい混合物の K の値は同じです。",
        // EN (option B): Pressure can change the equilibrium composition, but not K.
        "1": "圧力は平衡時の組成を変えることがありますが、K は変えません。",
        // EN (option D): A catalyst changes neither the position of equilibrium nor K. It only makes equilibrium arrive sooner.
        "3": "触媒は、平衡の位置も K も変えません。平衡に達する時間を短くするだけです。",
      },
    },

    // ── r2-3-q020 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q020": {
      // EN: <p>The equilibrium constant for a reaction is 1.6 × 10<sup>3</sup> at 300 K and 2.5 at 500 K. What can be deduced?</p>
      stem: "<p>ある反応の平衡定数は、300 K で 1.6 × 10<sup>3</sup>、500 K で 2.5 です。何が導けますか (deduce)。</p>",
      options: [
        // EN: The forward reaction is endothermic.
        "正反応は吸熱反応である。",
        // EN: The forward reaction is faster at 300 K than at 500 K.
        "正反応は、500 K より 300 K のほうが速い。",
        // EN: Nothing can be deduced about ΔH, because K depends only on concentrations.
        "K は濃度だけで決まるので、ΔH については何もわからない。",
        // EN: The forward reaction is exothermic.
        "正反応は発熱反応である。",
      ],
      hints: [
        // EN: Heating favours the endothermic direction.
        "加熱すると吸熱の向きが有利になります。",
        // EN: K falls as T rises. Which direction is being favoured by heating?
        "T が上がると K は小さくなります。加熱で有利になっているのはどちらの向きですか。",
      ],
      // EN: <p>K falls when the temperature rises, so heating favours the backward reaction. Heating favours the endothermic direction, so the backward reaction is endothermic and the forward reaction is <strong>exothermic</strong>.</p>
      solution: "<p>温度が上がると K が小さくなるので、加熱は逆反応を有利にします。加熱は吸熱の向きを有利にするので、逆反応が吸熱反応で、正反応は<strong>発熱反応</strong>です。</p>",
      misconception: {
        // EN (option A): If the forward reaction were endothermic, heating would favour it and K would get bigger. Here K gets smaller as T rises.
        "0": "正反応が吸熱反応なら、加熱はそちらを有利にし、K は大きくなるはずです。ここでは T が上がると K が小さくなっています。",
        // EN (option B): K says how far a reaction goes, not how fast. Rates almost always increase with temperature.
        "1": "K は反応がどこまで進むかを表し、どれだけ速いかは表しません。反応の速さは、ほとんどの場合、温度とともに大きくなります。",
        // EN (option C): K does change with temperature, and the direction of that change tells you the sign of ΔH.
        "2": "K は温度によって変わり、その変化の向きから ΔH の符号がわかります。",
      },
    },

    // ── r2-3-q021 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q021": {
      // EN: <p><span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span></p><p>What happens to the position of equilibrium when the pressure is increased at constant temperature?</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span></p><p>温度を一定にして圧力を上げると、平衡の位置はどうなりますか。</p>",
      options: [
        // EN: It shifts to the left, because the forward reaction is exothermic.
        "正反応が発熱反応なので、左に移動する。",
        // EN: It does not change, because only temperature affects an equilibrium.
        "平衡に影響するのは温度だけなので、変わらない。",
        // EN: It shifts to the left, because there are more gas molecules on the left.
        "左側の気体分子が多いので、左に移動する。",
        // EN: It shifts to the right, because there are fewer gas molecules on the right.
        "右側の気体分子が少ないので、右に移動する。",
      ],
      hints: [
        // EN: Count the moles of gas on each side.
        "両辺の気体の物質量を数えましょう。",
        // EN: The system responds by reducing the pressure. Which direction makes fewer gas molecules?
        "系は圧力を下げる向きに応答します。どちらの向きだと気体分子が少なくなりますか。",
      ],
      // EN: <p>4 mol of gas on the left, 2 mol on the right. Increasing the pressure favours the side with fewer gas molecules, so the position shifts to the right and more ammonia forms. K does not change.</p>
      solution: "<p>気体は、左辺が 4 mol、右辺が 2 mol です。圧力を上げると、気体分子の少ない側が有利になるので、平衡の位置は右に移動し、アンモニアがさらにできます。K は変わりません。</p>",
      misconception: {
        // EN (option A): The sign of ΔH tells you about a temperature change, not a pressure change.
        "0": "ΔH の符号からわかるのは温度変化の影響であって、圧力変化の影響ではありません。",
        // EN (option B): Only temperature changes <em>K</em>. Pressure can still change the position of equilibrium when the numbers of gas molecules differ.
        "1": "<em>K</em> を変えるのは温度だけです。気体分子の数が両辺で違うときは、圧力によって平衡の位置が変わることがあります。",
        // EN (option C): Higher pressure favours the side with <em>fewer</em> gas molecules, because moving that way reduces the pressure.
        "2": "高圧は、気体分子が<em>少ない</em>側に有利です。そちらに進むと圧力が下がるからです。",
      },
    },

    // ── r2-3-q022 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q022": {
      // EN: <p>What is the effect of adding a catalyst to a reversible reaction?</p>
      stem: "<p>可逆反応に触媒を加えると、どうなりますか。</p>",
      options: [
        // EN: The position of equilibrium shifts to the right and the yield increases.
        "平衡の位置が右に移動し、収率が上がる。",
        // EN: Equilibrium is reached more quickly, with the same composition.
        "同じ組成のまま、平衡により早く達する。",
        // EN: The value of K increases.
        "K の値が大きくなる。",
        // EN: Only the rate of the forward reaction increases.
        "正反応の速さだけが大きくなる。",
      ],
      hints: [
        // EN: A catalyst lowers the activation energy for both directions by the same amount.
        "触媒は、どちらの向きの活性化エネルギーも同じだけ下げます。",
      ],
      // EN: <p>A catalyst speeds up the forward and backward reactions equally. Equilibrium is reached sooner, but the equilibrium composition and K are unchanged.</p>
      solution: "<p>触媒は、正反応と逆反応を同じだけ速くします。平衡には早く達しますが、平衡時の組成も K も変わりません。</p>",
      misconception: {
        // EN (option A): A catalyst does not change how much product there is at equilibrium. It only gets you there sooner.
        "0": "触媒は、平衡時の生成物の量を変えません。そこに早く着かせるだけです。",
        // EN (option C): Only temperature changes K.
        "2": "K を変えるのは温度だけです。",
        // EN (option D): The catalyst provides an alternative pathway for both directions, so both rates increase by the same factor.
        "3": "触媒は両方向に別の経路を与えるので、両方の速さが同じ倍率で大きくなります。",
      },
    },

    // ── r2-3-q023 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q023": {
      // EN: <p><span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> &nbsp; Δ<i>H</i> &lt; 0</p><p>The volume of the container is halved at constant temperature. What happens?</p>
      stem: "<p><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> &nbsp; Δ<i>H</i> &lt; 0</p><p>温度を一定にして、容器の体積を半分にします。どうなりますか。</p>",
      options: [
        // EN: The position shifts to the right; K is unchanged.
        "平衡は右に移動する。K は変わらない。",
        // EN: The position does not change; K increases.
        "平衡の位置は変わらない。K は大きくなる。",
        // EN: The position does not change; K is unchanged.
        "平衡の位置は変わらない。K も変わらない。",
        // EN: The position shifts to the left; K decreases.
        "平衡は左に移動する。K は小さくなる。",
      ],
      hints: [
        // EN: Count the gas moles on each side.
        "両辺の気体の物質量を数えましょう。",
        // EN: Does a change of volume alter K?
        "体積が変わると K は変わりますか。",
      ],
      // EN: <p>2 mol of gas on the left, 2 mol on the right. Changing the pressure cannot be opposed by shifting either way, so the position does not change. Every concentration doubles, but their ratio, K, stays the same.</p>
      solution: "<p>気体は、左辺が 2 mol、右辺も 2 mol です。圧力の変化は、どちらに移動しても打ち消せないので、平衡の位置は変わりません。濃度はすべて 2 倍になりますが、その比である K は同じままです。</p>",
      misconception: {
        // EN (option A): There are 2 mol of gas on each side, so neither direction lowers the pressure. There is nothing for the system to oppose.
        "0": "気体は両辺とも 2 mol なので、どちらに進んでも圧力は下がりません。系が打ち消すものがありません。",
        // EN (option B): Only a change of temperature changes K. Halving the volume does not.
        "1": "K を変えるのは温度の変化だけです。体積を半分にしても変わりません。",
        // EN (option D): The negative ΔH matters only for a temperature change. Here the temperature is constant.
        "3": "ΔH が負であることが関係するのは温度を変えたときだけです。ここでは温度は一定です。",
      },
    },

    // ── r2-3-q024 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q024": {
      // EN: <p><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class="unit">kJ mol-1</span></p><p>What is the effect of raising the temperature?</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class=\"unit\">kJ mol-1</span></p><p>温度を上げると、どうなりますか。</p>",
      options: [
        // EN: Position shifts to the right; K increases.
        "平衡は右に移動する。K は大きくなる。",
        // EN: Position shifts to the left; K increases.
        "平衡は左に移動する。K は大きくなる。",
        // EN: Position shifts to the left; K decreases.
        "平衡は左に移動する。K は小さくなる。",
        // EN: Position does not change; K decreases.
        "平衡の位置は変わらない。K は小さくなる。",
      ],
      hints: [
        // EN: Which direction is endothermic?
        "どちらの向きが吸熱ですか。",
        // EN: If the position moves towards reactants, what happens to K?
        "平衡の位置が反応物の側に動くと、K はどうなりますか。",
      ],
      // EN: <p>The forward reaction is exothermic, so the backward reaction is endothermic. Raising the temperature favours the endothermic direction, absorbing some of the added heat. The position shifts left, there is less SO<sub>3</sub>, and K decreases.</p>
      solution: "<p>正反応は発熱反応なので、逆反応が吸熱反応です。温度を上げると、加えられた熱の一部を吸収する吸熱の向きが有利になります。平衡は左に移動し、SO<sub>3</sub> が減り、K は小さくなります。</p>",
      misconception: {
        // EN (option A): Heating favours the endothermic direction. With ΔH negative, that is the backward reaction.
        "0": "加熱すると吸熱の向きが有利になります。ΔH が負なら、それは逆反応です。",
        // EN (option B): Heating an exothermic reaction shifts the position to the left, so there is less product and K gets smaller, not larger.
        "1": "発熱反応を加熱すると平衡は左に移動します。生成物が減るので、K は大きくならず、小さくなります。",
        // EN (option D): A temperature change always moves the position of equilibrium; that is why K changes.
        "3": "温度が変わると、平衡の位置はいつも動きます。だから K が変わるのです。",
      },
    },

    // ── r2-3-q025 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q025": {
      // EN: <p><span class="chem">N2O4(g) <=> 2NO2(g)</span> &nbsp; Δ<i>H</i> = +57 <span class="unit">kJ mol-1</span></p><p>N<sub>2</sub>O<sub>4</sub> is colourless and NO<sub>2</sub> is brown. A sealed syringe of the equilibrium mixture is put into ice-cold water. What is observed, and what happens to K?</p>
      stem: "<p><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span> &nbsp; Δ<i>H</i> = +57 <span class=\"unit\">kJ mol-1</span></p><p>N<sub>2</sub>O<sub>4</sub> は無色で、NO<sub>2</sub> は褐色です。この平衡混合物を封じた注射器を、氷水に入れます。何が観察され、K はどうなりますか。</p>",
      options: [
        // EN: The mixture becomes paler; K decreases.
        "混合物は薄くなる。K は小さくなる。",
        // EN: The mixture becomes darker brown; K increases.
        "混合物は濃い褐色になる。K は大きくなる。",
        // EN: The mixture becomes paler; K is unchanged.
        "混合物は薄くなる。K は変わらない。",
        // EN: The colour does not change; K decreases.
        "色は変わらない。K は小さくなる。",
      ],
      hints: [
        // EN: Cooling favours the exothermic direction.
        "冷却すると発熱の向きが有利になります。",
        // EN: The forward reaction is endothermic, so which way is exothermic?
        "正反応は吸熱反応です。では、発熱になるのはどちらの向きですか。",
      ],
      // EN: <p>Cooling favours the exothermic direction, the backward reaction, which releases heat. The position shifts left: less brown NO<sub>2</sub>, so the gas becomes paler. Less product means K decreases.</p>
      solution: "<p>冷却すると、熱を放出する発熱の向き、つまり逆反応が有利になります。平衡は左に移動し、褐色の NO<sub>2</sub> が減るので、気体は薄くなります。生成物が減るので、K は小さくなります。</p>",
      misconception: {
        // EN (option B): Cooling favours the exothermic direction, which here is the backward reaction. Less NO<sub>2</sub> means a paler colour.
        "1": "冷却すると、発熱の向きが有利になります。ここでは逆反応です。NO<sub>2</sub> が減ると、色は薄くなります。",
        // EN (option C): This is a temperature change, so K does change. With less NO<sub>2</sub> on top of the expression, K is smaller.
        "2": "これは温度の変化なので、K は変わります。式の分子にある NO<sub>2</sub> が減るので、K は小さくなります。",
        // EN (option D): A temperature change shifts the position, so the amount of brown NO<sub>2</sub>, and the colour, must change.
        "3": "温度が変わると平衡の位置が移動するので、褐色の NO<sub>2</sub> の量、つまり色は変わるはずです。",
      },
    },

    // ── r2-3-q026 · short · exam · SL · Reactivity 2.3.4 · 2 marks
    "r2-3-q026": {
      // EN: <p>Methanol is made from carbon monoxide and hydrogen:</p><div class="worked__math"><span class="chem">CO(g) + 2H2(g) <=> CH3OH(g)</span></div><p>Predict and explain the effect of increasing the pressure on the equilibrium yield of methanol. [2]</p>
      stem: "<p>メタノールは、一酸化炭素と水素からつくられます。</p><div class=\"worked__math\"><span class=\"chem\">CO(g) + 2H2(g) <=> CH3OH(g)</span></div><p>圧力を上げたとき、メタノールの平衡収率にどんな影響があるかを予測し、説明しなさい (predict, explain)。[2]</p>",
      hints: [
        // EN: Count the moles of gas on each side.
        "両辺の気体の物質量を数えましょう。",
        // EN: One mark for the direction, one for the reason. “To oppose the change” alone is not a reason.
        "向きに 1 点、理由に 1 点です。「変化を打ち消すため」だけでは理由になりません。",
      ],
      // EN: <p>M1: the position shifts right, so the yield of methanol increases.</p><p>M2: the right-hand side has fewer gas molecules (1 mol against 3 mol), so shifting right lowers the pressure, partly opposing the increase.</p><p data-i18n="both">Exam tip: give the gas-mole count. “The equilibrium shifts to oppose the change” does not earn the reason mark on its own.</p>
      solution: "<p>M1：平衡の位置は右に移動するので、メタノールの収率は上がる。</p><p>M2：右辺は気体分子が少ない（3 mol に対して 1 mol）ので、右に移動すると圧力が下がり、圧力の上昇を部分的に打ち消す。</p><p data-i18n=\"both\">Exam tip: give the gas-mole count. “The equilibrium shifts to oppose the change” does not earn the reason mark on its own.</p>",
      // EN: <p>The yield of methanol increases (the position shifts to the right). There are 3 mol of gas on the left and only 1 mol on the right, so the forward reaction reduces the number of gas molecules and so opposes the increase in pressure.</p>
      answer: "<p>メタノールの収率は上がります（平衡の位置は右に移動します）。気体は左辺が 3 mol、右辺は 1 mol だけなので、正反応は気体分子の数を減らし、圧力の上昇を打ち消します。</p>",
      markscheme: [
        // EN: Yield increases / position of equilibrium shifts to the right (towards methanol).
        "収率が上がる / 平衡の位置が右（メタノールの方向）に移動する。",
        // EN: Fewer moles (molecules) of gas on the right (1 compared with 3), so the shift reduces the pressure / opposes the change.
        "右辺の気体の物質量（分子の数）が少ない（3 に対して 1）ので、移動すると圧力が下がる / 変化を打ち消す。",
      ],
    },

    // ── r2-3-q027 · multi · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q027": {
      // EN: <p><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class="unit">kJ mol-1</span></p><p>Which changes would increase the amount of SO<sub>3</sub> in the equilibrium mixture? Select <strong>all</strong> that apply.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class=\"unit\">kJ mol-1</span></p><p>平衡混合物中の SO<sub>3</sub> の量を増やす変化はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Lowering the temperature
        "温度を下げる",
        // EN: Increasing the pressure
        "圧力を上げる",
        // EN: Adding a catalyst
        "触媒を加える",
        // EN: Adding more oxygen
        "酸素をさらに加える",
        // EN: Raising the temperature
        "温度を上げる",
      ],
      hints: [
        // EN: Check each change separately: temperature (ΔH), pressure (gas moles), concentration, catalyst.
        "変化を 1 つずつ確認しましょう。温度 (ΔH)、圧力（気体の物質量）、濃度、触媒です。",
      ],
      // EN: <p>Lower temperature favours the exothermic forward reaction. Higher pressure favours the side with fewer gas molecules (2 mol against 3 mol). Adding O<sub>2</sub> shifts the position right to use some of it up. A catalyst does not change the equilibrium amount, and heating shifts it left.</p>
      solution: "<p>温度を下げると、発熱の正反応が有利になります。圧力を上げると、気体分子が少ない側（3 mol に対して 2 mol）が有利になります。O<sub>2</sub> を加えると、その一部を使うように平衡の位置が右に移動します。触媒は平衡時の量を変えず、加熱すると平衡は左に移動します。</p>",
      misconception: {
        // EN (option C): A catalyst helps the system reach equilibrium sooner, but the amount of SO<sub>3</sub> at equilibrium is the same.
        "2": "触媒は、系が平衡に早く達するのを助けますが、平衡時の SO<sub>3</sub> の量は同じです。",
        // EN (option E): Raising the temperature favours the endothermic, backward reaction. It lowers the equilibrium amount of SO<sub>3</sub> (it does increase the rate).
        "4": "温度を上げると、吸熱の逆反応が有利になります。平衡時の SO<sub>3</sub> の量は減ります（反応の速さは大きくなります）。",
      },
    },

    // ── r2-3-q028 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q028": {
      // EN: <p>In aqueous solution:</p><div class="worked__math"><span class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)</span></div><p>[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> is pink and [CoCl<sub>4</sub>]<sup>2−</sup> is blue. Concentrated hydrochloric acid, a source of Cl<sup>−</sup> ions, is added to a violet equilibrium mixture. What is seen?</p>
      stem: "<p>水溶液中で：</p><div class=\"worked__math\"><span class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)</span></div><p>[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> は桃色、[CoCl<sub>4</sub>]<sup>2−</sup> は青色です。紫色の平衡混合物に、Cl<sup>−</sup> イオンの供給源である濃塩酸を加えます。何が見えますか。</p>",
      options: [
        // EN: The solution becomes more pink.
        "溶液は桃色が強くなる。",
        // EN: There is no change, because K is unchanged.
        "K は変わらないので、変化は見られない。",
        // EN: The solution becomes colourless.
        "溶液は無色になる。",
        // EN: The solution becomes more blue.
        "溶液は青色が強くなる。",
      ],
      hints: [
        // EN: Cl<sup>−</sup> is a reactant. Which way will the system shift to remove some of it?
        "Cl<sup>−</sup> は反応物です。それを減らすために、系はどちらへ移動しますか。",
      ],
      // EN: <p>Adding Cl<sup>−</sup> increases the concentration of a reactant. The position shifts right to use some of it up, making more blue [CoCl<sub>4</sub>]<sup>2−</sup>, so the solution becomes more blue.</p>
      solution: "<p>Cl<sup>−</sup> を加えると、反応物の濃度が大きくなります。その一部を使うように平衡の位置は右に移動し、青色の [CoCl<sub>4</sub>]<sup>2−</sup> がさらにできるので、溶液は青色が強くなります。</p>",
      misconception: {
        // EN (option A): Adding a reactant moves the position towards the products, to use up some of the added Cl<sup>−</sup>. The product is blue.
        "0": "反応物を加えると、加えた Cl<sup>−</sup> の一部を使うように、平衡の位置は生成物の側に動きます。生成物は青色です。",
        // EN (option B): K is unchanged, but the position still moves. The new mixture has a different composition that fits the same K.
        "1": "K は変わりませんが、平衡の位置は動きます。新しい混合物は、同じ K を満たす別の組成になります。",
        // EN (option C): Both cobalt complexes are coloured, so the solution cannot become colourless.
        "2": "2 つのコバルトの錯イオンはどちらも色があるので、溶液が無色になることはありません。",
      },
    },

    // ── r2-3-q029 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q029": {
      // EN: <p>A concentration–time graph is recorded for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> at equilibrium. At one moment the concentrations of <strong>all three</strong> gases suddenly double. After that, [NH<sub>3</sub>] slowly rises while [N<sub>2</sub>] and [H<sub>2</sub>] slowly fall, until they level off again. What change was made?</p>
      stem: "<p>平衡にある <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> について、濃度と時間のグラフを記録しました。ある時点で、<strong>3 つとも</strong>の気体の濃度が急に 2 倍になりました。その後、[NH<sub>3</sub>] はゆっくり上がり、[N<sub>2</sub>] と [H<sub>2</sub>] はゆっくり下がって、やがてまた一定になりました。どんな変化が加えられましたか。</p>",
      options: [
        // EN: More nitrogen was added.
        "窒素を加えた。",
        // EN: The temperature was lowered.
        "温度を下げた。",
        // EN: A catalyst was added.
        "触媒を加えた。",
        // EN: The volume of the container was halved.
        "容器の体積を半分にした。",
      ],
      hints: [
        // EN: Which single change makes every gas concentration jump by the same factor at the same moment?
        "すべての気体の濃度が、同じ時点で同じ倍率で跳ね上がる変化は、どれか 1 つだけです。",
      ],
      // EN: <p>Halving the volume doubles every concentration instantly (the pressure doubles). The system then shifts right, towards fewer gas molecules: [NH<sub>3</sub>] rises while [N<sub>2</sub>] and [H<sub>2</sub>] fall, until the mixture fits K again.</p>
      solution: "<p>体積を半分にすると、すべての濃度がすぐに 2 倍になります（圧力が 2 倍になります）。その後、系は気体分子の少ない右に移動します。[NH<sub>3</sub>] が上がり、[N<sub>2</sub>] と [H<sub>2</sub>] が下がって、混合物は再び K を満たします。</p>",
      misconception: {
        // EN (option A): Adding nitrogen makes only [N<sub>2</sub>] jump. The other two concentrations would not change at that moment.
        "0": "窒素を加えると、跳ね上がるのは [N<sub>2</sub>] だけです。ほかの 2 つの濃度は、その時点では変わりません。",
        // EN (option B): A temperature change causes no sudden jump: the concentrations start changing gradually from the moment the temperature changes.
        "1": "温度の変化では、急な跳ね上がりは起こりません。温度が変わった時点から、濃度が徐々に変わりはじめます。",
        // EN (option C): A catalyst changes no concentration at all once the system is at equilibrium.
        "2": "系がすでに平衡にあるとき、触媒はどの濃度も変えません。",
      },
    },

    // ── r2-3-q030 · short · challenge · SL · Reactivity 2.3.4 · 3 marks
    "r2-3-q030": {
      // EN: <p>In one ammonia plant the reaction <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> (Δ<i>H</i> = −92 <span class="unit">kJ mol-1</span>) is run at about 700 K with an iron catalyst. A lower temperature would give a higher equilibrium yield.</p><p>Discuss why this temperature is chosen. [3]</p>
      stem: "<p>あるアンモニア工場では、反応 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span>（Δ<i>H</i> = −92 <span class=\"unit\">kJ mol-1</span>）を、鉄の触媒を使って約 700 K で行っています。もっと低い温度にすれば、平衡での収率は高くなります。</p><p>この温度が選ばれている理由を論じなさい (discuss)。[3]</p>",
      hints: [
        // EN: Think about yield (equilibrium) and rate (kinetics) separately.
        "収率（平衡）と速さ（反応速度）を分けて考えましょう。",
        // EN: What does the catalyst change, and what does it not change?
        "触媒が変えるものと、変えないものは何でしょうか。",
      ],
      // EN: <p>M1: the forward reaction is exothermic, so a lower temperature would shift the equilibrium right and increase the yield.</p><p>M2: but the rate would be too slow, because a smaller proportion of collisions would have energy ≥ <i>E</i><sub>a</sub>.</p><p>M3: 700 K is a compromise between an acceptable rate and an acceptable yield. The catalyst raises the rate but does not alter the equilibrium yield.</p>
      solution: "<p>M1：正反応は発熱反応なので、温度を下げると平衡が右に移動し、収率が上がる。</p><p>M2：しかし、<i>E</i><sub>a</sub> 以上のエネルギーをもつ衝突の割合が小さくなるので、反応の速さが遅すぎる。</p><p>M3：700 K は、許容できる速さと許容できる収率の折衷である。触媒は速さを上げるが、平衡での収率は変えない。</p>",
      // EN: <p>Because the forward reaction is exothermic, a lower temperature would shift the position of equilibrium to the right and give a higher equilibrium yield (K is larger at lower temperature). But at a low temperature the rate is very slow, so equilibrium would take far too long to reach. About 700 K is a compromise: the yield is lower, but ammonia forms fast enough to be economic. The catalyst increases the rate further but does not change the yield.</p>
      answer: "<p>正反応が発熱反応なので、温度を下げると平衡の位置が右に移動し、平衡での収率が高くなります（低温ほど K が大きい）。しかし、低温では反応の速さが非常に遅く、平衡に達するまでにあまりにも長い時間がかかります。約 700 K は折衷です。収率は低くなりますが、経済的に成り立つ速さでアンモニアができます。触媒は速さをさらに上げますが、収率は変えません。</p>",
      markscheme: [
        // EN: Lower temperature favours the exothermic forward reaction / gives a larger K and a higher equilibrium yield.
        "低温は発熱の正反応に有利 / K が大きくなり、平衡での収率が高くなる。",
        // EN: But at lower temperature the rate is too slow (fewer particles have E ≥ Ea), so equilibrium is reached too slowly.
        "しかし、低温では反応の速さが遅すぎる（E ≥ Ea の粒子が少ない）ので、平衡に達するのが遅すぎる。",
        // EN: The temperature is a compromise between rate and yield; the catalyst increases the rate but does not change the yield.
        "温度は速さと収率の折衷である。触媒は速さを上げるが、収率は変えない。",
      ],
    },

    // ── r2-3-q031 · multi · challenge · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q031": {
      // EN: <p>Extra nitrogen is added to an equilibrium mixture of <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> at constant temperature and volume. A new equilibrium is reached. Compared with the original equilibrium, which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>温度と体積を一定にして、<span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> の平衡混合物に窒素をさらに加えます。新しい平衡に達します。もとの平衡とくらべて、正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: K has the same value.
        "K の値は同じである。",
        // EN: [NH<sub>3</sub>] is higher.
        "[NH<sub>3</sub>] は高くなる。",
        // EN: [H<sub>2</sub>] is lower.
        "[H<sub>2</sub>] は低くなる。",
        // EN: [N<sub>2</sub>] is back to its original value.
        "[N<sub>2</sub>] はもとの値に戻る。",
        // EN: [N<sub>2</sub>] is lower than it was before the extra nitrogen was added.
        "[N<sub>2</sub>] は、窒素を加える前より低くなる。",
      ],
      hints: [
        // EN: Le Châtelier: the shift <em>partially</em> counteracts the change.
        "ルシャトリエの原理：移動は、変化を<em>部分的に</em>打ち消します。",
        // EN: Some H<sub>2</sub> reacts with the extra N<sub>2</sub>. What happens to [H<sub>2</sub>] and [NH<sub>3</sub>]?
        "H<sub>2</sub> の一部は、加えた N<sub>2</sub> と反応します。[H<sub>2</sub>] と [NH<sub>3</sub>] はどうなりますか。",
      ],
      // EN: <p>The temperature is constant, so K is unchanged. The position shifts right: N<sub>2</sub> and H<sub>2</sub> react to make more NH<sub>3</sub>, so [NH<sub>3</sub>] rises and [H<sub>2</sub>] falls. Only part of the added N<sub>2</sub> is used, so [N<sub>2</sub>] ends higher than at the start, though lower than just after the addition.</p>
      solution: "<p>温度は一定なので、K は変わりません。平衡の位置は右に移動します。N<sub>2</sub> と H<sub>2</sub> が反応して NH<sub>3</sub> がさらにできるので、[NH<sub>3</sub>] は上がり、[H<sub>2</sub>] は下がります。加えた N<sub>2</sub> の一部しか使われないので、[N<sub>2</sub>] は、最後には最初より高く、加えた直後よりは低くなります。</p>",
      misconception: {
        // EN (option D): The shift only partly opposes the change. Some of the added N<sub>2</sub> is used up, but [N<sub>2</sub>] stays higher than it was originally.
        "3": "移動は変化を部分的にしか打ち消しません。加えた N<sub>2</sub> の一部は使われますが、[N<sub>2</sub>] はもとの値より高いままです。",
        // EN (option E): The system cannot use up more nitrogen than was added: the shift partly, not fully, opposes the change.
        "4": "系は、加えた量以上の窒素を使うことはできません。移動は変化を、完全にではなく部分的に打ち消します。",
      },
    },

    // ── r2-3-q032 · mcq · challenge · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q032": {
      // EN: <p><span class="chem">CO2(g) + H2(g) <=> CO(g) + H2O(g)</span> &nbsp; Δ<i>H</i> = +41 <span class="unit">kJ mol-1</span></p><p>Which change increases the amount of CO in the equilibrium mixture?</p>
      stem: "<p><span class=\"chem\">CO2(g) + H2(g) <=> CO(g) + H2O(g)</span> &nbsp; Δ<i>H</i> = +41 <span class=\"unit\">kJ mol-1</span></p><p>平衡混合物中の CO の量を増やす変化はどれですか。</p>",
      options: [
        // EN: Increasing the pressure
        "圧力を上げる",
        // EN: Raising the temperature
        "温度を上げる",
        // EN: Adding a catalyst
        "触媒を加える",
        // EN: Removing some of the hydrogen
        "水素の一部を取り除く",
      ],
      hints: [
        // EN: Check the gas moles first, then the sign of ΔH.
        "まず気体の物質量を確認し、それから ΔH の符号を見ましょう。",
      ],
      // EN: <p>The forward reaction is endothermic, so raising the temperature shifts the position right and makes more CO (K increases). Pressure has no effect here because the gas moles are equal (2 = 2).</p>
      solution: "<p>正反応は吸熱反応なので、温度を上げると平衡の位置が右に移動し、CO が増えます（K は大きくなる）。気体の物質量が等しい（2 = 2）ので、ここでは圧力は影響しません。</p>",
      misconception: {
        // EN (option A): There are 2 mol of gas on each side, so pressure does not move this equilibrium.
        "0": "気体は両辺とも 2 mol なので、圧力はこの平衡を動かしません。",
        // EN (option C): A catalyst does not change the equilibrium amounts.
        "2": "触媒は、平衡時の量を変えません。",
        // EN (option D): Removing a reactant shifts the position to the left, which <em>reduces</em> the amount of CO.
        "3": "反応物を取り除くと平衡の位置は左に移動し、CO の量は<em>減ります</em>。",
      },
    },

    // ── r2-3-q034 · mcq · foundation · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q034": {
      // EN: <p>For a reaction mixture at constant temperature, the reaction quotient <i>Q</i> is smaller than <i>K</i>. What happens next?</p>
      stem: "<p>温度が一定の反応混合物で、反応商 <i>Q</i> が <i>K</i> より小さいとします。このあと何が起こりますか。</p>",
      options: [
        // EN: There is a net forward reaction until Q = K.
        "Q = K になるまで、正味の正反応が進む。",
        // EN: There is a net backward reaction until Q = K.
        "Q = K になるまで、正味の逆反応が進む。",
        // EN: Nothing: the mixture is at equilibrium.
        "何も起こらない。混合物は平衡にある。",
        // EN: K decreases until it equals Q.
        "K が Q に等しくなるまで小さくなる。",
      ],
      hints: [
        // EN: Q has products on top. To make Q bigger, what must happen?
        "Q は生成物が分子にあります。Q を大きくするには、何が起こる必要がありますか。",
      ],
      // EN: <p>Q &lt; K means the products term is too small. A net forward reaction makes products and uses reactants, so Q rises until it equals K.</p>
      solution: "<p>Q &lt; K は、生成物の項が小さすぎるということです。正味の正反応で生成物ができて反応物が使われるので、Q は K に等しくなるまで大きくなります。</p>",
      misconception: {
        // EN (option B): This is the comparison reversed. With Q &lt; K there are too few products, so more must form.
        "1": "これは比較が逆です。Q &lt; K のときは、生成物が少なすぎるので、さらにできなければなりません。",
        // EN (option C): The mixture is at equilibrium only when Q = K.
        "2": "混合物が平衡にあるのは、Q = K のときだけです。",
        // EN (option D): K is fixed at a given temperature. It is Q that changes as the mixture reacts.
        "3": "K は、ある温度では一定です。混合物が反応するにつれて変わるのは Q のほうです。",
      },
    },

    // ── r2-3-q035 · numeric · exam · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q035": {
      // EN: <p>For <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>, <i>K</i> = 50.0 at a certain temperature. A mixture at this temperature contains [H<sub>2</sub>] = 0.200 <span class="unit">mol dm-3</span>, [I<sub>2</sub>] = 0.100 <span class="unit">mol dm-3</span> and [HI] = 0.500 <span class="unit">mol dm-3</span>.</p><p>Calculate the reaction quotient, <i>Q</i>.</p>
      stem: "<p><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> の <i>K</i> は、ある温度で 50.0 です。この温度の混合物に、[H<sub>2</sub>] = 0.200 <span class=\"unit\">mol dm-3</span>、[I<sub>2</sub>] = 0.100 <span class=\"unit\">mol dm-3</span>、[HI] = 0.500 <span class=\"unit\">mol dm-3</span> が含まれています。</p><p>反応商 <i>Q</i> を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Q has the same form as K, but uses the concentrations you are given.
        "Q は K と同じ形ですが、与えられた濃度を使います。",
        // EN: <i>Q</i> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>]).
        "<i>Q</i> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>])。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = <span class="frac"><span>[HI]<sup>2</sup></span><span>[H<sub>2</sub>][I<sub>2</sub>]</span></span> = <span class="frac"><span>(0.500)<sup>2</sup></span><span>0.200 × 0.100</span></span> = <strong>12.5</strong></div><p>Q = 12.5 &lt; K = 50.0, so there will be a net forward reaction: more HI forms.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>[HI]<sup>2</sup></span><span>[H<sub>2</sub>][I<sub>2</sub>]</span></span> = <span class=\"frac\"><span>(0.500)<sup>2</sup></span><span>0.200 × 0.100</span></span> = <strong>12.5</strong></div><p>Q = 12.5 &lt; K = 50.0 なので、正味の正反応が進み、HI がさらにできます。</p>",
    },

    // ── r2-3-q036 · mcq · exam · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q036": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>, <i>K</i> = 85 at a certain temperature. A mixture has [SO<sub>2</sub>] = 0.40 <span class="unit">mol dm-3</span>, [O<sub>2</sub>] = 0.10 <span class="unit">mol dm-3</span> and [SO<sub>3</sub>] = 1.20 <span class="unit">mol dm-3</span>. Which statement is correct?</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> の <i>K</i> は、ある温度で 85 です。ある混合物は [SO<sub>2</sub>] = 0.40 <span class=\"unit\">mol dm-3</span>、[O<sub>2</sub>] = 0.10 <span class=\"unit\">mol dm-3</span>、[SO<sub>3</sub>] = 1.20 <span class=\"unit\">mol dm-3</span> です。正しい記述はどれですか。</p>",
      options: [
        // EN: Q = 90; there is a net forward reaction.
        "Q = 90。正味の正反応が進む。",
        // EN: Q = 30; there is a net forward reaction.
        "Q = 30。正味の正反応が進む。",
        // EN: Q = 0.011; there is a net forward reaction.
        "Q = 0.011。正味の正反応が進む。",
        // EN: Q = 90; there is a net backward reaction.
        "Q = 90。正味の逆反応が進む。",
      ],
      hints: [
        // EN: <i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> ÷ ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).
        "<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> ÷ ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>])。",
        // EN: Compare Q with K. Which is bigger?
        "Q と K を比べましょう。どちらが大きいですか。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = <span class="frac"><span>(1.20)<sup>2</sup></span><span>(0.40)<sup>2</sup> × 0.10</span></span> = <span class="frac"><span>1.44</span><span>0.016</span></span> = 90</div><p>Q = 90 &gt; K = 85, so the mixture has slightly too much product. There is a net backward reaction until Q falls to 85.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>(1.20)<sup>2</sup></span><span>(0.40)<sup>2</sup> × 0.10</span></span> = <span class=\"frac\"><span>1.44</span><span>0.016</span></span> = 90</div><p>Q = 90 &gt; K = 85 なので、混合物は生成物がわずかに多すぎます。Q が 85 に下がるまで、正味の逆反応が進みます。</p>",
      misconception: {
        // EN (option A): Q is right, but the comparison is reversed. Q &gt; K means there is too much product, so the backward reaction is favoured.
        "0": "Q は合っていますが、比較が逆です。Q &gt; K は生成物が多すぎるということなので、逆反応が有利です。",
        // EN (option B): You did not square the concentrations. Both [SO<sub>3</sub>] and [SO<sub>2</sub>] have a power of 2.
        "1": "濃度を 2 乗していません。[SO<sub>3</sub>] も [SO<sub>2</sub>] も指数は 2 です。",
        // EN (option C): This is 1/Q: the expression has been written upside down.
        "2": "これは 1/Q です。式の上下を逆に書いています。",
      },
    },

    // ── r2-3-q037 · numeric · challenge · AHL · Reactivity 2.3.5 · 2 marks
    "r2-3-q037": {
      // EN: <p>A 2.00 <span class="unit">dm3</span> sealed vessel contains 0.500 mol N<sub>2</sub>, 1.50 mol H<sub>2</sub> and 0.200 mol NH<sub>3</sub> at a temperature where <i>K</i> = 0.105 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>Q</i> for this mixture.</p>
      stem: "<p>2.00 <span class=\"unit\">dm3</span> の密閉容器に、0.500 mol の N<sub>2</sub>、1.50 mol の H<sub>2</sub>、0.200 mol の NH<sub>3</sub> が入っています。この温度では <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span> の <i>K</i> = 0.105 です。</p><p>この混合物の <i>Q</i> を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Q needs concentrations, not amounts. Divide each amount by 2.00 dm<sup>3</sup> first.
        "Q に必要なのは物質量ではなく濃度です。まず、それぞれの量を 2.00 dm<sup>3</sup> で割りましょう。",
        // EN: [N<sub>2</sub>] = 0.250, [H<sub>2</sub>] = 0.750, [NH<sub>3</sub>] = 0.100 mol dm<sup>−3</sup>.
        "[N<sub>2</sub>] = 0.250、[H<sub>2</sub>] = 0.750、[NH<sub>3</sub>] = 0.100 mol dm<sup>−3</sup>。",
      ],
      // EN: <div class="worked__math">[N<sub>2</sub>] = 0.500 ÷ 2.00 = 0.250; [H<sub>2</sub>] = 0.750; [NH<sub>3</sub>] = 0.100 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>Q</i> = <span class="frac"><span>(0.100)<sup>2</sup></span><span>0.250 × (0.750)<sup>3</sup></span></span> = <span class="frac"><span>0.0100</span><span>0.10547</span></span> = <strong>0.0948</strong></div><p>Using the amounts in mol directly gives 0.0237, which is wrong: the volume does not cancel here because the two sides have different numbers of moles. Q (0.0948) &lt; K (0.105), so a little more ammonia will form.</p>
      solution: "<div class=\"worked__math\">[N<sub>2</sub>] = 0.500 ÷ 2.00 = 0.250；[H<sub>2</sub>] = 0.750；[NH<sub>3</sub>] = 0.100 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>(0.100)<sup>2</sup></span><span>0.250 × (0.750)<sup>3</sup></span></span> = <span class=\"frac\"><span>0.0100</span><span>0.10547</span></span> = <strong>0.0948</strong></div><p>mol の量をそのまま使うと 0.0237 になり、間違いです。両辺の物質量の合計が違うので、ここでは体積が約分されません。Q (0.0948) &lt; K (0.105) なので、アンモニアが少しさらにできます。</p>",
    },

    // ── r2-3-q038 · mcq · foundation · AHL · Reactivity 2.3.6 · 1 mark
    "r2-3-q038": {
      // EN: <p>In an ICE table for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>, <i>x</i> mol of H<sub>2</sub> reacts on the way to equilibrium. What is the change in the amount of HI?</p>
      stem: "<p><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> の ICE 表で、平衡に達する間に H<sub>2</sub> が <i>x</i> mol 反応します。HI の物質量の変化はどれですか。</p>",
      options: [
        // EN: +2<i>x</i>
        "+2<i>x</i>",
        // EN: +<i>x</i>
        "+<i>x</i>",
        // EN: −2<i>x</i>
        "−2<i>x</i>",
        // EN: +<i>x</i><sup>2</sup>
        "+<i>x</i><sup>2</sup>",
      ],
      hints: [
        // EN: Use the coefficients in the equation as the mole ratio.
        "反応式の係数を、物質量の比として使いましょう。",
      ],
      // EN: <p>1 mol of H<sub>2</sub> makes 2 mol of HI. So if <i>x</i> mol of H<sub>2</sub> reacts, the amount of HI increases by 2<i>x</i> mol.</p>
      solution: "<p>H<sub>2</sub> 1 mol から HI 2 mol ができます。したがって、H<sub>2</sub> が <i>x</i> mol 反応すれば、HI の物質量は 2<i>x</i> mol 増えます。</p>",
      misconception: {
        // EN (option B): The mole ratio H<sub>2</sub> : HI is 1 : 2, so twice as much HI forms as H<sub>2</sub> reacts.
        "1": "H<sub>2</sub> : HI の物質量比は 1 : 2 なので、反応する H<sub>2</sub> の 2 倍の HI ができます。",
        // EN (option C): HI is a product, so its amount increases.
        "2": "HI は生成物なので、その量は増えます。",
        // EN (option D): The change follows the coefficient, as a multiplier. Powers belong only in the K expression.
        "3": "変化は、係数を掛ける数としてたどります。指数が現れるのは K の式だけです。",
      },
    },

    // ── r2-3-q039 · numeric · exam · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q039": {
      // EN: <p>1.00 mol of H<sub>2</sub> and 1.00 mol of I<sub>2</sub> are sealed in a 2.00 <span class="unit">dm3</span> flask and heated. At equilibrium the flask contains 1.56 mol of HI.</p><div class="worked__math"><span class="chem">H2(g) + I2(g) <=> 2HI(g)</span></div><p>Calculate <i>K</i> at this temperature.</p>
      stem: "<p>1.00 mol の H<sub>2</sub> と 1.00 mol の I<sub>2</sub> を 2.00 <span class=\"unit\">dm3</span> のフラスコに封じて加熱します。平衡時、フラスコには 1.56 mol の HI が含まれています。</p><div class=\"worked__math\"><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span></div><p>この温度での <i>K</i> を計算しなさい (calculate)。</p>",
      hints: [
        // EN: 1.56 mol of HI formed, so how much H<sub>2</sub> and I<sub>2</sub> reacted? Use the 1 : 2 ratio.
        "HI が 1.56 mol できたので、H<sub>2</sub> と I<sub>2</sub> はそれぞれ何 mol 反応しましたか。1 : 2 の比を使いましょう。",
        // EN: 0.78 mol of each reacted, leaving 0.22 mol of each. Convert all amounts to concentrations.
        "それぞれ 0.78 mol 反応し、0.22 mol ずつ残ります。すべての量を濃度に直しましょう。",
      ],
      // EN: <div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col" class="num">H<sub>2</sub></th><th scope="col" class="num">I<sub>2</sub></th><th scope="col" class="num">HI</th></tr></thead><tbody><tr><th scope="row">Initial / mol</th><td class="num">1.00</td><td class="num">1.00</td><td class="num">0</td></tr><tr><th scope="row">Change / mol</th><td class="num">−0.78</td><td class="num">−0.78</td><td class="num">+1.56</td></tr><tr><th scope="row">Equilibrium / mol</th><td class="num">0.22</td><td class="num">0.22</td><td class="num">1.56</td></tr><tr><th scope="row">Equilibrium / mol dm<sup>−3</sup></th><td class="num">0.110</td><td class="num">0.110</td><td class="num">0.780</td></tr></tbody></table></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.780)<sup>2</sup></span><span>0.110 × 0.110</span></span> = <strong>50.3</strong></div><p>Here the gas moles are equal on both sides, so the volume cancels and the amounts would give the same answer. Always convert anyway: it is a marking point when the moles differ.</p>
      solution: "<div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\" class=\"num\">H<sub>2</sub></th><th scope=\"col\" class=\"num\">I<sub>2</sub></th><th scope=\"col\" class=\"num\">HI</th></tr></thead><tbody><tr><th scope=\"row\">初め / mol</th><td class=\"num\">1.00</td><td class=\"num\">1.00</td><td class=\"num\">0</td></tr><tr><th scope=\"row\">変化 / mol</th><td class=\"num\">−0.78</td><td class=\"num\">−0.78</td><td class=\"num\">+1.56</td></tr><tr><th scope=\"row\">平衡時 / mol</th><td class=\"num\">0.22</td><td class=\"num\">0.22</td><td class=\"num\">1.56</td></tr><tr><th scope=\"row\">平衡時 / mol dm<sup>−3</sup></th><td class=\"num\">0.110</td><td class=\"num\">0.110</td><td class=\"num\">0.780</td></tr></tbody></table></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.780)<sup>2</sup></span><span>0.110 × 0.110</span></span> = <strong>50.3</strong></div><p>ここでは両辺の気体の物質量が等しいので、体積が約分され、物質量のままでも同じ答えになります。それでも、必ず濃度に直しましょう。物質量が違うときは、採点のポイントになります。</p>",
    },

    // ── r2-3-q040 · numeric · exam · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q040": {
      // EN: <p>0.400 mol of N<sub>2</sub>O<sub>4</sub> is placed in an empty 2.00 <span class="unit">dm3</span> vessel at a fixed temperature. At equilibrium the vessel contains 0.120 mol of NO<sub>2</sub>.</p><div class="worked__math"><span class="chem">N2O4(g) <=> 2NO2(g)</span></div><p>Calculate <i>K</i>.</p>
      stem: "<p>温度を一定にして、空の 2.00 <span class=\"unit\">dm3</span> の容器に 0.400 mol の N<sub>2</sub>O<sub>4</sub> を入れます。平衡時、容器には 0.120 mol の NO<sub>2</sub> が含まれています。</p><div class=\"worked__math\"><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span></div><p><i>K</i> を計算しなさい (calculate)。</p>",
      hints: [
        // EN: 0.120 mol NO<sub>2</sub> formed. By the 1 : 2 ratio, 0.060 mol N<sub>2</sub>O<sub>4</sub> reacted.
        "NO<sub>2</sub> が 0.120 mol できました。1 : 2 の比から、N<sub>2</sub>O<sub>4</sub> は 0.060 mol 反応しました。",
        // EN: Equilibrium amounts: 0.340 mol N<sub>2</sub>O<sub>4</sub> and 0.120 mol NO<sub>2</sub>. Divide by 2.00 dm<sup>3</sup> before you substitute.
        "平衡時の量は、N<sub>2</sub>O<sub>4</sub> が 0.340 mol、NO<sub>2</sub> が 0.120 mol です。代入する前に 2.00 dm<sup>3</sup> で割りましょう。",
      ],
      // EN: <div class="worked__math">N<sub>2</sub>O<sub>4</sub> reacted = 0.120 ÷ 2 = 0.060 mol; left = 0.400 − 0.060 = 0.340 mol</div><div class="worked__math">[N<sub>2</sub>O<sub>4</sub>] = 0.340 ÷ 2.00 = 0.170 <span class="unit">mol dm-3</span>; [NO<sub>2</sub>] = 0.120 ÷ 2.00 = 0.0600 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.0600)<sup>2</sup></span><span>0.170</span></span> = <strong>0.0212</strong></div><p>If you used amounts instead of concentrations you would get 0.0424, twice too big: there are 2 mol of gas on the right and 1 on the left, so the volume does not cancel.</p>
      solution: "<div class=\"worked__math\">反応した N<sub>2</sub>O<sub>4</sub> = 0.120 ÷ 2 = 0.060 mol；残り = 0.400 − 0.060 = 0.340 mol</div><div class=\"worked__math\">[N<sub>2</sub>O<sub>4</sub>] = 0.340 ÷ 2.00 = 0.170 <span class=\"unit\">mol dm-3</span>；[NO<sub>2</sub>] = 0.120 ÷ 2.00 = 0.0600 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.0600)<sup>2</sup></span><span>0.170</span></span> = <strong>0.0212</strong></div><p>濃度ではなく物質量を使うと 0.0424 になり、2 倍大きくなってしまいます。気体は右辺が 2 mol、左辺が 1 mol なので、体積は約分されません。</p>",
    },

    // ── r2-3-q041 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q041": {
      // EN: <p>0.400 mol of SO<sub>2</sub> and 0.300 mol of O<sub>2</sub> are put in a 4.00 <span class="unit">dm3</span> vessel with a catalyst. At equilibrium 0.320 mol of SO<sub>3</sub> is present.</p><div class="worked__math"><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span></div><p>Calculate <i>K</i> at this temperature.</p>
      stem: "<p>0.400 mol の SO<sub>2</sub> と 0.300 mol の O<sub>2</sub> を、触媒とともに 4.00 <span class=\"unit\">dm3</span> の容器に入れます。平衡時、SO<sub>3</sub> は 0.320 mol あります。</p><div class=\"worked__math\"><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span></div><p>この温度での <i>K</i> を計算しなさい (calculate)。</p>",
      hints: [
        // EN: SO<sub>2</sub> : O<sub>2</sub> : SO<sub>3</sub> = 2 : 1 : 2. So 0.320 mol SO<sub>2</sub> and 0.160 mol O<sub>2</sub> reacted.
        "SO<sub>2</sub> : O<sub>2</sub> : SO<sub>3</sub> = 2 : 1 : 2 です。したがって、SO<sub>2</sub> が 0.320 mol、O<sub>2</sub> が 0.160 mol 反応しました。",
        // EN: Equilibrium: 0.080 mol SO<sub>2</sub>, 0.140 mol O<sub>2</sub>, 0.320 mol SO<sub>3</sub>. Now divide by 4.00 dm<sup>3</sup>.
        "平衡時は、SO<sub>2</sub> が 0.080 mol、O<sub>2</sub> が 0.140 mol、SO<sub>3</sub> が 0.320 mol です。次に 4.00 dm<sup>3</sup> で割りましょう。",
      ],
      // EN: <div class="worked__math">Equilibrium amounts: SO<sub>2</sub> 0.400 − 0.320 = 0.080 mol; O<sub>2</sub> 0.300 − 0.160 = 0.140 mol; SO<sub>3</sub> 0.320 mol</div><div class="worked__math">Concentrations: [SO<sub>2</sub>] = 0.0200, [O<sub>2</sub>] = 0.0350, [SO<sub>3</sub>] = 0.0800 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.0800)<sup>2</sup></span><span>(0.0200)<sup>2</sup> × 0.0350</span></span> = <span class="frac"><span>0.00640</span><span>1.40 × 10<sup>−5</sup></span></span> = <strong>457</strong></div><p>The catalyst does not affect the answer: it changes only how quickly equilibrium is reached.</p>
      solution: "<div class=\"worked__math\">平衡時の量：SO<sub>2</sub> 0.400 − 0.320 = 0.080 mol；O<sub>2</sub> 0.300 − 0.160 = 0.140 mol；SO<sub>3</sub> 0.320 mol</div><div class=\"worked__math\">濃度：[SO<sub>2</sub>] = 0.0200、[O<sub>2</sub>] = 0.0350、[SO<sub>3</sub>] = 0.0800 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.0800)<sup>2</sup></span><span>(0.0200)<sup>2</sup> × 0.0350</span></span> = <span class=\"frac\"><span>0.00640</span><span>1.40 × 10<sup>−5</sup></span></span> = <strong>457</strong></div><p>触媒は答えに影響しません。変えるのは、平衡に達する速さだけです。</p>",
    },

    // ── r2-3-q042 · numeric · exam · AHL · Reactivity 2.3.6 · 2 marks
    "r2-3-q042": {
      // EN: <p>At a high temperature, <i>K</i> = 4.0 × 10<sup>−6</sup> for <span class="chem">N2(g) + O2(g) <=> 2NO(g)</span>. A mixture starts with [N<sub>2</sub>] = 0.80 <span class="unit">mol dm-3</span> and [O<sub>2</sub>] = 0.20 <span class="unit">mol dm-3</span> and no NO.</p><p>Calculate [NO] at equilibrium, stating the approximation you make. Give your answer in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>高温で、<span class=\"chem\">N2(g) + O2(g) <=> 2NO(g)</span> の <i>K</i> = 4.0 × 10<sup>−6</sup> です。混合物は、[N<sub>2</sub>] = 0.80 <span class=\"unit\">mol dm-3</span>、[O<sub>2</sub>] = 0.20 <span class=\"unit\">mol dm-3</span>、NO はない状態から始まります。</p><p>用いる近似を述べて、平衡時の [NO] を計算しなさい (calculate)。答えは <span class=\"unit\">mol dm-3</span> で示しなさい。</p>",
      hints: [
        // EN: K is very small, so very little N<sub>2</sub> and O<sub>2</sub> react. Take their equilibrium concentrations as 0.80 and 0.20.
        "K は非常に小さいので、反応する N<sub>2</sub> と O<sub>2</sub> はごくわずかです。平衡時の濃度を 0.80 と 0.20 とみなしましょう。",
        // EN: [NO]<sup>2</sup> = <i>K</i> × 0.80 × 0.20.
        "[NO]<sup>2</sup> = <i>K</i> × 0.80 × 0.20。",
      ],
      // EN: <p>Approximation: K is very small, so [N<sub>2</sub>] and [O<sub>2</sub>] at equilibrium ≈ their initial values.</p><div class="worked__math">4.0 × 10<sup>−6</sup> = <span class="frac"><span>[NO]<sup>2</sup></span><span>0.80 × 0.20</span></span></div><div class="worked__math">[NO]<sup>2</sup> = 6.4 × 10<sup>−7</sup>; [NO] = <strong>8.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></strong></div><p>Check: only 4.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span> of each reactant is used, 0.2 % of the O<sub>2</sub>. The approximation is justified.</p>
      solution: "<p>近似：K は非常に小さいので、平衡時の [N<sub>2</sub>] と [O<sub>2</sub>] は、はじめの値にほぼ等しい。</p><div class=\"worked__math\">4.0 × 10<sup>−6</sup> = <span class=\"frac\"><span>[NO]<sup>2</sup></span><span>0.80 × 0.20</span></span></div><div class=\"worked__math\">[NO]<sup>2</sup> = 6.4 × 10<sup>−7</sup>；[NO] = <strong>8.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></strong></div><p>確認：使われる各反応物は 4.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span> だけで、O<sub>2</sub> の 0.2 % です。近似は妥当です。</p>",
    },

    // ── r2-3-q043 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q043": {
      // EN: <p>Carbonyl chloride decomposes: <span class="chem">COCl2(g) <=> CO(g) + Cl2(g)</span>. At 373 K, <i>K</i> = 2.2 × 10<sup>−10</sup>. A sample of COCl<sub>2</sub> with an initial concentration of 0.500 <span class="unit">mol dm-3</span> is allowed to reach equilibrium at 373 K.</p><p>Calculate the equilibrium concentration of CO, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>塩化カルボニルは分解します：<span class=\"chem\">COCl2(g) <=> CO(g) + Cl2(g)</span>。373 K での <i>K</i> = 2.2 × 10<sup>−10</sup> です。はじめの濃度が 0.500 <span class=\"unit\">mol dm-3</span> の COCl<sub>2</sub> の試料を、373 K で平衡に達するまで置きます。</p><p>平衡時の CO の濃度を <span class=\"unit\">mol dm-3</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Let [CO] = [Cl<sub>2</sub>] = <i>x</i>. Then [COCl<sub>2</sub>] = 0.500 − <i>x</i>.
        "[CO] = [Cl<sub>2</sub>] = <i>x</i> とします。すると [COCl<sub>2</sub>] = 0.500 − <i>x</i> です。",
        // EN: K is tiny, so take 0.500 − <i>x</i> ≈ 0.500. Then <i>x</i><sup>2</sup> = <i>K</i> × 0.500.
        "K はごく小さいので、0.500 − <i>x</i> ≈ 0.500 とします。すると <i>x</i><sup>2</sup> = <i>K</i> × 0.500 です。",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span><i>x</i> × <i>x</i></span><span>0.500 − <i>x</i></span></span> ≈ <span class="frac"><span><i>x</i><sup>2</sup></span><span>0.500</span></span></div><div class="worked__math"><i>x</i><sup>2</sup> = 2.2 × 10<sup>−10</sup> × 0.500 = 1.1 × 10<sup>−10</sup></div><div class="worked__math"><i>x</i> = [CO] = <strong>1.0 × 10<sup>−5</sup> <span class="unit">mol dm-3</span></strong> (1.05 × 10<sup>−5</sup>)</div><p>The change is about 0.002 % of 0.500, so treating [COCl<sub>2</sub>] as constant is fully justified. You never need the quadratic formula in this topic.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span><i>x</i> × <i>x</i></span><span>0.500 − <i>x</i></span></span> ≈ <span class=\"frac\"><span><i>x</i><sup>2</sup></span><span>0.500</span></span></div><div class=\"worked__math\"><i>x</i><sup>2</sup> = 2.2 × 10<sup>−10</sup> × 0.500 = 1.1 × 10<sup>−10</sup></div><div class=\"worked__math\"><i>x</i> = [CO] = <strong>1.0 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3</span></strong> (1.05 × 10<sup>−5</sup>)</div><p>変化は 0.500 の約 0.002 % なので、[COCl<sub>2</sub>] を一定とみなすのは十分に妥当です。このトピックでは、二次方程式の解の公式は必要ありません。</p>",
    },

    // ── r2-3-q044 · short · exam · AHL · Reactivity 2.3.6 · 2 marks
    "r2-3-q044": {
      // EN: <p>When K is very small, equilibrium concentrations are often found with an approximation. State the approximation and explain why it is justified. [2]</p>
      stem: "<p>K が非常に小さいとき、平衡濃度は近似を使って求められることがよくあります。その近似を述べ (state)、それが妥当である理由を説明しなさい (explain)。[2]</p>",
      hints: [
        // EN: What do you replace (c − x) with?
        "(c − x) を何に置き換えますか。",
        // EN: Link it to what a very small K says about the extent of reaction.
        "K が非常に小さいことが、反応の進み具合について何を表すかと結びつけましょう。",
      ],
      // EN: <p>M1: assume [reactant]<sub>eqm</sub> ≈ [reactant]<sub>initial</sub>, that is, c − <i>x</i> ≈ c.</p><p>M2: with K very small, very little reacts, so <i>x</i> is tiny compared with c. This also avoids a quadratic equation, which you are not expected to solve.</p>
      solution: "<p>M1：[反応物]<sub>eqm</sub> ≈ [反応物]<sub>initial</sub>、つまり c − <i>x</i> ≈ c と仮定する。</p><p>M2：K が非常に小さいと、ほとんど反応しないので、<i>x</i> は c にくらべてごく小さい。これは二次方程式を避けることにもなり、二次方程式を解くことは求められない。</p>",
      // EN: <p>The equilibrium concentration of each reactant is taken to be equal to its initial concentration. This is justified because, when K is very small, the position of equilibrium lies far to the left: so little reactant is used up that the change, <i>x</i>, is negligible compared with the initial concentration.</p>
      answer: "<p>各反応物の平衡時の濃度は、はじめの濃度に等しいとみなします。これが妥当なのは、K が非常に小さいとき、平衡の位置が大きく左に偏っているからです。使われる反応物がごくわずかなので、変化 <i>x</i> は、はじめの濃度にくらべて無視できます。</p>",
      markscheme: [
        // EN: [reactant] at equilibrium ≈ [reactant] initially / the change <i>x</i> is ignored in (initial − <i>x</i>).
        "平衡時の [反応物] ≈ 初めの [反応物] / (初め − <i>x</i>) の中の変化 <i>x</i> を無視する。",
        // EN: Because K is very small the reaction hardly proceeds, so <i>x</i> is negligible compared with the initial value (for example less than 5 %).
        "K が非常に小さく、反応がほとんど進まないので、<i>x</i> は初めの値にくらべて無視できる（たとえば 5 % 未満）。",
      ],
    },

    // ── r2-3-q045 · order · exam · AHL · Reactivity 2.3.6 · 1 mark
    "r2-3-q045": {
      // EN: <p>You are given the initial amounts of all species, the volume of the vessel and the equilibrium amount of one product. Put the steps for calculating K in order.</p>
      stem: "<p>すべての物質のはじめの量、容器の体積、1 つの生成物の平衡時の量が与えられています。K を計算する手順を、順に並べなさい。</p>",
      options: [
        // EN: Write the balanced equation and the K expression.
        "釣り合いのとれた反応式と K の式を書く。",
        // EN: Enter the initial amount of every species.
        "すべての物質のはじめの量を書き入れる。",
        // EN: Use the known equilibrium amount and the mole ratio to find the change for every species.
        "既知の平衡時の量と物質量の比を使って、すべての物質の変化を求める。",
        // EN: Find each equilibrium amount: initial amount + change.
        "各物質の平衡時の量を求める：はじめの量 + 変化。",
        // EN: Divide each equilibrium amount by the volume to get concentrations.
        "平衡時の各量を体積で割って濃度にする。",
        // EN: Substitute the equilibrium concentrations into the K expression.
        "平衡時の濃度を K の式に代入する。",
      ],
      hints: [
        // EN: You cannot fill in the “Change” row until you know the initial row and one equilibrium value.
        "「変化」の行は、「初め」の行と平衡時の値が 1 つわかるまで埋められません。",
        // EN: Concentrations come last, just before you substitute.
        "濃度は、代入する直前の最後に出てきます。",
      ],
      // EN: <p>Equation and expression → Initial row → Change row (from the known value and the ratio) → Equilibrium row → divide by volume → substitute into K.</p>
      solution: "<p>反応式と式 → 初めの行 → 変化の行（既知の値と比から）→ 平衡時の行 → 体積で割る → K に代入。</p>",
    },

    // ── r2-3-q046 · mcq · foundation · AHL · Reactivity 2.3.7 · 1 mark
    "r2-3-q046": {
      // EN: <p>For a reaction at 298 K, Δ<i>G</i>° is negative. What can be deduced about <i>K</i> at 298 K?</p>
      stem: "<p>298 K での反応の Δ<i>G</i>° が負です。298 K での <i>K</i> について、何が導けますか (deduce)。</p>",
      options: [
        // EN: K &gt; 1
        "K &gt; 1",
        // EN: K &lt; 0
        "K &lt; 0",
        // EN: K = 0
        "K = 0",
        // EN: 0 &lt; K &lt; 1
        "0 &lt; K &lt; 1",
      ],
      hints: [
        // EN: Rearrange: ln K = −ΔG° ÷ RT. If ΔG° is negative, what is the sign of ln K?
        "変形すると ln K = −ΔG° ÷ RT です。ΔG° が負なら、ln K の符号はどうなりますか。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span></div><p>With ΔG° negative, ln K is positive, so K &gt; 1: products are favoured at equilibrium.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span></div><p>ΔG° が負なら ln K は正なので、K &gt; 1 です。平衡では生成物が有利です。</p>",
      misconception: {
        // EN (option B): K is a ratio of concentrations, so it can never be negative. The sign of ΔG° decides whether K is bigger or smaller than 1.
        "1": "K は濃度の比なので、負になることはありません。K が 1 より大きいか小さいかを決めるのは、ΔG° の符号です。",
        // EN (option C): K = 0 would mean no product at all. In ΔG° = −RT ln K, K = 1 corresponds to ΔG° = 0.
        "2": "K = 0 は、生成物がまったくないという意味です。ΔG° = −RT ln K では、K = 1 が ΔG° = 0 に対応します。",
        // EN (option D): This is the case for a positive ΔG°: then ln K is negative.
        "3": "これは ΔG° が正の場合です。そのときは ln K が負になります。",
      },
    },

    // ── r2-3-q047 · numeric · exam · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q047": {
      // EN: <p>For a reaction, Δ<i>G</i>° = −20.0 <span class="unit">kJ mol-1</span> at 298 K. Calculate the equilibrium constant, <i>K</i>, at 298 K. (Use the data booklet.)</p>
      stem: "<p>ある反応の 298 K での Δ<i>G</i>° は −20.0 <span class=\"unit\">kJ mol-1</span> です。298 K での平衡定数 <i>K</i> を計算しなさい (calculate)。（データブックレットを使ってよい。）</p>",
      hints: [
        // EN: ΔG° = −RT ln K, with R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. So ΔG° must be in J mol<sup>−1</sup>.
        "ΔG° = −RT ln K で、R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> です。したがって、ΔG° は J mol<sup>−1</sup> でなければなりません。",
        // EN: ln K = 20 000 ÷ (8.31 × 298) = 8.08. Then K = e<sup>8.08</sup>.
        "ln K = 20 000 ÷ (8.31 × 298) = 8.08。すると K = e<sup>8.08</sup> です。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span> = <span class="frac"><span>−(−20 000)</span><span>8.31 × 298</span></span> = 8.076</div><div class="worked__math"><i>K</i> = e<sup>8.076</sup> = <strong>3.22 × 10<sup>3</sup></strong></div><p data-i18n="both">Exam tip: convert kJ to J before you substitute. Using −20.0 with R = 8.31 gives K ≈ 1.01, which is wrong.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span> = <span class=\"frac\"><span>−(−20 000)</span><span>8.31 × 298</span></span> = 8.076</div><div class=\"worked__math\"><i>K</i> = e<sup>8.076</sup> = <strong>3.22 × 10<sup>3</sup></strong></div><p data-i18n=\"both\">Exam tip: convert kJ to J before you substitute. Using −20.0 with R = 8.31 gives K ≈ 1.01, which is wrong.</p>",
    },

    // ── r2-3-q048 · numeric · exam · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q048": {
      // EN: <p>An equilibrium has <i>K</i> = 1.8 × 10<sup>−5</sup> at 298 K. Calculate Δ<i>G</i>° for the reaction at 298 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>ある平衡の 298 K での <i>K</i> は 1.8 × 10<sup>−5</sup> です。298 K でのこの反応の Δ<i>G</i>° を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: ΔG° = −RT ln K. ln(1.8 × 10<sup>−5</sup>) is negative.
        "ΔG° = −RT ln K です。ln(1.8 × 10<sup>−5</sup>) は負です。",
        // EN: −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) gives an answer in J mol<sup>−1</sup>. Divide by 1000.
        "−8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) の答えの単位は J mol<sup>−1</sup> です。1000 で割りましょう。",
      ],
      // EN: <div class="worked__math">ln(1.8 × 10<sup>−5</sup>) = −10.925</div><div class="worked__math">Δ<i>G</i>° = −8.31 × 298 × (−10.925) = +27 055 J mol<sup>−1</sup></div><div class="worked__math">Δ<i>G</i>° = <strong>+27.1 <span class="unit">kJ mol-1</span></strong></div><p>K &lt; 1, so ΔG° must be positive: a useful check on the sign.</p>
      solution: "<div class=\"worked__math\">ln(1.8 × 10<sup>−5</sup>) = −10.925</div><div class=\"worked__math\">Δ<i>G</i>° = −8.31 × 298 × (−10.925) = +27 055 J mol<sup>−1</sup></div><div class=\"worked__math\">Δ<i>G</i>° = <strong>+27.1 <span class=\"unit\">kJ mol-1</span></strong></div><p>K &lt; 1 なので、ΔG° は正でなければなりません。符号の確認に役立ちます。</p>",
    },

    // ── r2-3-q049 · numeric · challenge · AHL · Reactivity 2.3.7 · 3 marks
    "r2-3-q049": {
      // EN: <p>For a gas-phase reaction, Δ<i>H</i>° = −45.0 <span class="unit">kJ mol-1</span> and Δ<i>S</i>° = −120 <span class="unit">J K-1 mol-1</span>. Assume these do not change with temperature. Calculate <i>K</i> at 400 K.</p>
      stem: "<p>ある気相反応で、Δ<i>H</i>° = −45.0 <span class=\"unit\">kJ mol-1</span>、Δ<i>S</i>° = −120 <span class=\"unit\">J K-1 mol-1</span> です。これらは温度によって変わらないものとします。400 K での <i>K</i> を計算しなさい (calculate)。</p>",
      hints: [
        // EN: First find ΔG° at 400 K with ΔG° = ΔH° − TΔS° (Reactivity 1.4). Watch the units of ΔS°.
        "まず、ΔG° = ΔH° − TΔS° (Reactivity 1.4) で 400 K での ΔG° を求めましょう。ΔS° の単位に注意してください。",
        // EN: ΔG° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>. Then ln K = −3000 ÷ (8.31 × 400).
        "ΔG° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>。すると ln K = −3000 ÷ (8.31 × 400) です。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup></div><div class="worked__math">ln <i>K</i> = <span class="frac"><span>−3000</span><span>8.31 × 400</span></span> = −0.9025</div><div class="worked__math"><i>K</i> = e<sup>−0.9025</sup> = <strong>0.41</strong></div><p>Although the reaction is exothermic, the entropy decrease makes ΔG° positive at 400 K, so K &lt; 1.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup></div><div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−3000</span><span>8.31 × 400</span></span> = −0.9025</div><div class=\"worked__math\"><i>K</i> = e<sup>−0.9025</sup> = <strong>0.41</strong></div><p>この反応は発熱反応ですが、エントロピーが減少するため、400 K では ΔG° が正になり、K &lt; 1 になります。</p>",
    },

    // ── r2-3-q050 · mcq · exam · AHL · Reactivity 2.3.7 · 1 mark
    "r2-3-q050": {
      // EN: <p>For a reaction at 298 K, Δ<i>G</i>° = +10.0 <span class="unit">kJ mol-1</span>. What is the value of <i>K</i>?</p>
      stem: "<p>298 K での反応の Δ<i>G</i>° は +10.0 <span class=\"unit\">kJ mol-1</span> です。<i>K</i> の値はいくらですか。</p>",
      options: [
        // EN: 0.996
        "0.996",
        // EN: 9.16 × 10<sup>−5</sup>
        "9.16 × 10<sup>−5</sup>",
        // EN: 56.7
        "56.7",
        // EN: 0.0176
        "0.0176",
      ],
      hints: [
        // EN: ln K = −ΔG° ÷ RT, with ΔG° in J mol<sup>−1</sup>.
        "ln K = −ΔG° ÷ RT で、ΔG° は J mol<sup>−1</sup> を使います。",
        // EN: ln K = −10 000 ÷ (8.31 × 298) = −4.04.
        "ln K = −10 000 ÷ (8.31 × 298) = −4.04。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−10 000</span><span>8.31 × 298</span></span> = −4.038</div><div class="worked__math"><i>K</i> = e<sup>−4.038</sup> = <strong>0.0176</strong></div>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−10 000</span><span>8.31 × 298</span></span> = −4.038</div><div class=\"worked__math\"><i>K</i> = e<sup>−4.038</sup> = <strong>0.0176</strong></div>",
      misconception: {
        // EN (option A): You used ΔG° in kJ with R in J. Convert +10.0 kJ mol<sup>−1</sup> to +10 000 J mol<sup>−1</sup> first.
        "0": "ΔG° を kJ のまま、R を J で使っています。まず +10.0 kJ mol<sup>−1</sup> を +10 000 J mol<sup>−1</sup> に直しましょう。",
        // EN (option B): You used 10<sup><i>x</i></sup> instead of e<sup><i>x</i></sup>. The equation uses the natural logarithm, ln.
        "1": "e<sup><i>x</i></sup> ではなく 10<sup><i>x</i></sup> を使っています。この式は自然対数 ln を使います。",
        // EN (option C): This is the value for ΔG° = −10.0 kJ mol<sup>−1</sup>. A positive ΔG° must give K &lt; 1.
        "2": "これは ΔG° = −10.0 kJ mol<sup>−1</sup> のときの値です。ΔG° が正なら K &lt; 1 になるはずです。",
      },
    },

    // ── r2-3-q051 · short · challenge · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q051": {
      // EN: <p>For the reaction of hydrogen with oxygen to form water vapour at 298 K, Δ<i>G</i>° is very negative and <i>K</i> is enormous. Yet a mixture of the two gases can be kept at room temperature for years without any noticeable change.</p><p>Explain this observation. [2]</p>
      stem: "<p>水素と酸素が反応して 298 K で水蒸気ができる反応では、Δ<i>G</i>° が非常に負で、<i>K</i> は途方もなく大きくなります。それなのに、この 2 つの気体の混合物は、室温で何年置いても、目立った変化がありません。</p><p>この観察結果を説明しなさい (explain)。[2]</p>",
      hints: [
        // EN: Is K about “how far” or “how fast”?
        "K は「どこまで進むか」を表しますか、それとも「どれだけ速いか」を表しますか。",
        // EN: Link to Reactivity 2.2: what controls the rate?
        "Reactivity 2.2 とつなげましょう。速さを決めるものは何ですか。",
      ],
      // EN: <p>M1: a very negative ΔG° (very large K) tells you the products are strongly favoured at equilibrium, not how fast equilibrium is reached.</p><p>M2: the activation energy is large, so hardly any collisions at 298 K have enough energy. The rate is effectively zero until a spark or a catalyst is used.</p>
      solution: "<p>M1：ΔG° が非常に負である（K が非常に大きい）ことは、平衡では生成物が強く有利であることを表し、平衡にどれだけ速く達するかは表さない。</p><p>M2：活性化エネルギーが大きいので、298 K では十分なエネルギーをもつ衝突がほとんどない。火花か触媒を使うまで、反応の速さは実質的に 0 である。</p>",
      // EN: <p>ΔG° and K describe the position of equilibrium: they show that the products are hugely favoured. They say nothing about the rate. The activation energy is high, so at room temperature almost no collisions have enough energy to react, and the reaction is extremely slow. A spark or a catalyst provides the energy or an alternative pathway.</p>
      answer: "<p>ΔG° と K は平衡の位置を表し、生成物が圧倒的に有利であることを示します。速さについては何も語りません。活性化エネルギーが高いので、室温では反応に十分なエネルギーをもつ衝突がほとんどなく、反応は極端に遅くなります。火花や触媒は、そのエネルギーや別の経路を与えます。</p>",
      markscheme: [
        // EN: ΔG° / K tell you the position (extent) of equilibrium, not the rate / how fast it is reached.
        "ΔG° / K は平衡の位置（進み具合）を表すのであって、速さ / どれだけ速く達するかを表すのではない。",
        // EN: The activation energy is high, so very few collisions at room temperature have E ≥ Ea: the rate is negligible.
        "活性化エネルギーが高いので、室温では E ≥ Ea の衝突がごくわずかで、反応の速さは無視できる。",
      ],
    },

  }
});
