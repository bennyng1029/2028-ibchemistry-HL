/* lab-hess-law — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-hess-law', {
  questions: {

    // ── lab-hess-law-q001 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q001": {
      // EN: <p>The enthalpy change for <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span> is found from two experiments in which Mg and MgO each react with hydrochloric acid. Which statement explains why this works?</p>
      stem: "<p><span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span> のエンタルピー変化は、Mg と MgO がそれぞれ塩酸と反応する 2 つの実験から求められます。これがうまくいく理由を説明している文はどれですか。</p>",
      options: [
        // EN: The temperature change of the acid is the same in both experiments.
        "酸の温度変化が、2 つの実験で同じだから。",
        // EN: The enthalpy change depends only on the initial and final states, so two routes between the same states have the same total.
        "エンタルピー変化は始状態と終状態だけで決まるので、同じ状態の間の 2 つの経路は、合計が同じになるから。",
        // EN: Magnesium and magnesium oxide react at the same rate with the acid.
        "マグネシウムと酸化マグネシウムは、酸と同じ速さで反応するから。",
        // EN: The same mass of each solid is used in both experiments.
        "2 つの実験で、それぞれ同じ質量の固体を使うから。",
      ],
      hints: [
        // EN: Both routes (direct, or through the acid reactions) start from the same substances and end at the same substances.
        "どちらの経路（直接の経路と、酸との反応を通る経路）も、同じ物質から出発して同じ物質に着きます。",
      ],
      // EN: <p>Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. Mg + ½O<sub>2</sub> + 2HCl can reach MgCl<sub>2</sub>(aq) + H<sub>2</sub>O(l) directly (through MgO) or through Mg + 2HCl, so the two routes must have the same total enthalpy change.</p>
      solution: "<p>ヘスの法則：反応のエンタルピー変化は、始状態と終状態の間の経路によりません。Mg + ½O<sub>2</sub> + 2HCl は、MgCl<sub>2</sub>(aq) + H<sub>2</sub>O(l) に、直接（MgO を通って）も、Mg + 2HCl を通っても到達できるので、2 つの経路は同じ合計のエンタルピー変化にならなければなりません。</p>",
      misconception: {
        // EN (option A): The temperature changes are different (the two reactions release different amounts of energy). It is the final solution that is the same, not the temperature change.
        "0": "温度変化は異なります（2 つの反応は放出するエネルギーが違います）。同じなのは最後の溶液であって、温度変化ではありません。",
        // EN (option C): Rate has no effect on an enthalpy change. Hess’s law is about the energy difference between the start and the end.
        "2": "速さはエンタルピー変化に影響しません。ヘスの法則は、始めと終わりのエネルギーの差についての法則です。",
        // EN (option D): The masses are chosen to give a measurable temperature rise. They are not what links the two experiments; the common product, magnesium chloride solution, is.
        "3": "質量は、測定できる温度上昇が得られるように選びます。2 つの実験を結びつけるのは質量ではなく、共通の生成物である塩化マグネシウム水溶液です。",
      },
    },

    // ── lab-hess-law-q002 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q002": {
      // EN: <p>Magnesium ribbon is added to 1.00 mol dm<sup>−3</sup> hydrochloric acid in a polystyrene cup. Which is the most appropriate safety precaution?</p>
      stem: "<p>マグネシウムリボンを、ポリスチレンカップに入れた 1.00 mol dm<sup>−3</sup> の塩酸に加えます。最も適切な安全上の注意はどれですか。</p>",
      options: [
        // EN: Warm the acid first, because the reaction is too slow when cold.
        "冷たいと反応が遅すぎるので、先に酸を温める。",
        // EN: Seal the cup tightly with a bung so that no gas escapes.
        "気体が逃げないように、栓でカップをしっかり密閉する。",
        // EN: Wear eye protection and keep naked flames away, because hydrogen gas is made.
        "水素ガスが発生するので、保護眼鏡をかけ、裸火を遠ざける。",
        // EN: Work in a fume cupboard because the reaction gives off chlorine.
        "反応で塩素が発生するので、ヒュームフードの中で行う。",
      ],
      hints: [
        // EN: Write the equation for Mg with HCl. What gas is made, and what is its hazard?
        "Mg と HCl の反応式を書きましょう。どんな気体が発生し、その危険性は何でしょうか。",
      ],
      // EN: <p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>. Hydrogen is flammable, so keep flames away and allow it to escape. The acid can irritate the eyes, so wear eye protection.</p>
      solution: "<p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>。水素は可燃性なので、炎を遠ざけ、逃げられるようにします。酸は目を刺激することがあるので、保護眼鏡をかけます。</p>",
      misconception: {
        // EN (option A): Warming is unnecessary and would spoil the experiment: the reaction is already exothermic, and the starting temperature must be steady.
        "0": "温める必要はなく、実験を台無しにします。反応はもともと発熱反応で、初めの温度は安定していなければなりません。",
        // EN (option B): A sealed container would build up pressure from the hydrogen gas. The lid must have a hole so that gas can escape.
        "1": "密閉した容器では、水素ガスで圧力が高まります。気体が逃げられるように、ふたには穴が必要です。",
        // EN (option D): The gas is hydrogen, not chlorine. Dilute hydrochloric acid does not give off chlorine in this reaction.
        "3": "発生する気体は塩素ではなく水素です。希塩酸は、この反応で塩素を出しません。",
      },
    },

    // ── lab-hess-law-q003 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-hess-law-q003": {
      // EN: <p>50.0 cm<sup>3</sup> of acid solution rises in temperature by 12.4 °C when a solid reacts with it. Assume the density of the solution is 1.00 g cm<sup>−3</sup> and its specific heat capacity is 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate the energy transferred to the solution, in J.</p>
      stem: "<p>酸の溶液 50.0 cm<sup>3</sup> に固体を反応させると、温度が 12.4 °C 上がりました。溶液の密度は 1.00 g cm<sup>−3</sup>、比熱容量は 4.18 J g<sup>−1</sup> K<sup>−1</sup> とします。溶液に移ったエネルギーを J で計算しなさい。</p>",
      hints: [
        // EN: <i>q</i> = <i>mc</i>Δ<i>T</i>. The mass is 50.0 g.
        "<i>q</i> = <i>mc</i>Δ<i>T</i> です。質量は 50.0 g です。",
      ],
      // EN: <div class="worked__math"><i>q</i> = 50.0 × 4.18 × 12.4 = 2591.6 J</div><p>To 3 significant figures: <strong>2590 J</strong> (2.59 kJ).</p>
      solution: "<div class=\"worked__math\"><i>q</i> = 50.0 × 4.18 × 12.4 = 2591.6 J</div><p>有効数字 3 桁では：<strong>2590 J</strong>（2.59 kJ）。</p>",
    },

    // ── lab-hess-law-q004 · numeric · exam · SL · Reactivity 1.2.2 · 3 marks
    "lab-hess-law-q004": {
      // EN: <p>0.150 g of magnesium (<i>A</i><sub>r</sub> = 24.31) is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid. The extrapolated temperature rise is 13.6 °C. Calculate Δ<i>H</i> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> in kJ mol<sup>−1</sup>. Use <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and 1.00 g cm<sup>−3</sup>.</p>
      stem: "<p>マグネシウム 0.150 g（<i>A</i><sub>r</sub> = 24.31）を、1.00 mol dm<sup>−3</sup> の塩酸 50.0 cm<sup>3</sup> に加えます。外挿した温度上昇は 13.6 °C です。<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> の Δ<i>H</i> を kJ mol<sup>−1</sup> で計算しなさい。<i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>、1.00 g cm<sup>−3</sup> とします。</p>",
      hints: [
        // EN: Is the acid in excess? Compare 0.0500 mol HCl with twice <i>n</i>(Mg).
        "酸は過剰でしょうか。0.0500 mol の HCl と、<i>n</i>(Mg) の 2 倍を比べましょう。",
        // EN: Calculate <i>q</i> in joules, then divide by <i>n</i>(Mg) and convert to kJ. The reaction is exothermic.
        "<i>q</i> をジュールで計算し、<i>n</i>(Mg) で割って kJ に直します。この反応は発熱反応です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.150 ÷ 24.31 = 0.006170 mol; HCl needed = 0.01234 mol &lt; 0.0500 mol (excess)</div><div class="worked__math"><i>q</i> = 50.0 × 4.18 × 13.6 = 2842 J = 2.842 kJ</div><div class="worked__math">Δ<i>H</i> = −2.842 ÷ 0.006170 = −460.7 kJ mol<sup>−1</sup></div><p>To 3 s.f.: <strong>−461 kJ mol<sup>−1</sup></strong>. The sign is negative because the temperature rose.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.150 ÷ 24.31 = 0.006170 mol；必要な HCl = 0.01234 mol &lt; 0.0500 mol（過剰）</div><div class=\"worked__math\"><i>q</i> = 50.0 × 4.18 × 13.6 = 2842 J = 2.842 kJ</div><div class=\"worked__math\">Δ<i>H</i> = −2.842 ÷ 0.006170 = −460.7 kJ mol<sup>−1</sup></div><p>有効数字 3 桁では：<strong>−461 kJ mol<sup>−1</sup></strong>。温度が上がったので、符号は負です。</p>",
    },

    // ── lab-hess-law-q005 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q005": {
      // EN: <p>A student adds 0.30 g of magnesium (<i>A</i><sub>r</sub> = 24.31) to 25.0 cm<sup>3</sup> of 0.50 mol dm<sup>−3</sup> hydrochloric acid. Which statement is correct?</p>
      stem: "<p>ある生徒が、マグネシウム 0.30 g（<i>A</i><sub>r</sub> = 24.31）を、0.50 mol dm<sup>−3</sup> の塩酸 25.0 cm<sup>3</sup> に加えます。正しい文はどれですか。</p>",
      options: [
        // EN: Magnesium is limiting, because 0.30 g is a smaller mass than 25.0 g of acid.
        "0.30 g は 25.0 g の酸より質量が小さいので、マグネシウムが制限反応物である。",
        // EN: Both reactants are used up exactly.
        "両方の反応物がちょうど使い切られる。",
        // EN: Hydrochloric acid is in excess, because its volume is larger than that of the solid.
        "酸の体積が固体より大きいので、塩酸は過剰である。",
        // EN: Hydrochloric acid is limiting, so Δ<i>H</i> must be calculated from <i>n</i>(HCl) ÷ 2, not from the mass of magnesium weighed.
        "塩酸が制限反応物なので、Δ<i>H</i> は、はかり取ったマグネシウムの質量ではなく、<i>n</i>(HCl) ÷ 2 から計算しなければならない。",
      ],
      hints: [
        // EN: Calculate <i>n</i>(Mg) and <i>n</i>(HCl), and use the 1 : 2 ratio from the equation.
        "<i>n</i>(Mg) と <i>n</i>(HCl) を計算し、反応式の 1 : 2 の比を使いましょう。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.30 ÷ 24.31 = 0.01234 mol; HCl needed = 2 × 0.01234 = 0.02468 mol</div><div class="worked__math"><i>n</i>(HCl) = 0.50 × 0.0250 = 0.0125 mol &lt; 0.02468 mol</div><p>HCl is limiting. Only 0.0125 ÷ 2 = 0.00625 mol of Mg reacts, and some magnesium is left over. Δ<i>H</i> is found by dividing <i>q</i> by 0.00625 mol.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.30 ÷ 24.31 = 0.01234 mol；必要な HCl = 2 × 0.01234 = 0.02468 mol</div><div class=\"worked__math\"><i>n</i>(HCl) = 0.50 × 0.0250 = 0.0125 mol &lt; 0.02468 mol</div><p>HCl が制限反応物です。反応する Mg は 0.0125 ÷ 2 = 0.00625 mol だけで、マグネシウムの一部が残ります。Δ<i>H</i> は、<i>q</i> を 0.00625 mol で割って求めます。</p>",
      misconception: {
        // EN (option A): Limiting reagent is decided by moles and the equation ratio, not by comparing masses or volumes.
        "0": "制限反応物は、質量や体積の比較ではなく、物質量と反応式の比で決まります。",
        // EN (option B): n(Mg) = 0.01234 mol needs 0.02468 mol HCl, but there is only 0.0125 mol HCl. They are not in the 1 : 2 ratio.
        "1": "n(Mg) = 0.01234 mol には 0.02468 mol の HCl が必要ですが、HCl は 0.0125 mol しかありません。1 : 2 の比にはなっていません。",
        // EN (option C): Volume says nothing about amount on its own. n(HCl) = 0.50 × 0.0250 = 0.0125 mol, which is less than the 0.02468 mol needed.
        "2": "体積だけでは物質量はわかりません。n(HCl) = 0.50 × 0.0250 = 0.0125 mol で、必要な 0.02468 mol より少ないです。",
      },
    },

    // ── lab-hess-law-q006 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-hess-law-q006": {
      // EN: <p>In a calorimetry experiment the temperature is recorded every 30 s. The solid is added at 150 s. The student draws a line of best fit through the cooling readings and extends it back to 150 s. Why?</p>
      stem: "<p>熱量測定の実験で、温度を 30 s ごとに記録します。固体は 150 s に加えます。生徒は、冷却の読みに最もよく合う直線を引き、それを 150 s まで延ばします。なぜでしょうか。</p>",
      options: [
        // EN: To estimate the temperature rise there would have been if the reaction were instant and no heat were lost to the surroundings.
        "反応が一瞬で終わり、周囲へ熱が失われなかったとしたら、どれだけ温度が上がったかを見積もるため。",
        // EN: To remove the random error in each thermometer reading.
        "温度計の読み 1 つ 1 つの偶然誤差を取り除くため。",
        // EN: To correct for a thermometer that always reads too high.
        "いつも高く読む温度計を補正するため。",
        // EN: To find the time at which the reaction stops.
        "反応が止まった時刻を求めるため。",
      ],
      hints: [
        // EN: What happens to the solution’s temperature after the reaction has finished?
        "反応が終わったあと、溶液の温度はどうなるでしょうか。",
      ],
      // EN: <p>While the solid reacts, the solution is also losing heat to the room. The highest reading is therefore lower than the temperature that the reaction alone would have caused. Extending the cooling line back to the time of mixing estimates that temperature, so ΔT is larger and nearer the true value.</p>
      solution: "<p>固体が反応している間も、溶液は室内へ熱を失っています。そのため、最高の読みは、反応だけで生じたはずの温度より低くなります。冷却の直線を混ぜた時刻まで延ばすと、その温度を見積もれるので、ΔT は大きくなり、真の値に近づきます。</p>",
      misconception: {
        // EN (option B): Random errors are reduced by repeating and averaging, or by a line of best fit through many points. Extending the line back is a different correction.
        "1": "偶然誤差は、くり返して平均をとるか、多くの点に最もよく合う直線を引くと小さくなります。直線を延ばすのは、それとは別の補正です。",
        // EN (option C): A constant offset in the thermometer cancels when you subtract the starting temperature from another reading. The extrapolation corrects heat loss.
        "2": "温度計の一定のずれは、別の読みから初めの温度を引くときに打ち消されます。外挿が補正するのは熱の損失です。",
        // EN (option D): The end of the reaction is seen from the peak and from observations (no more bubbles). The extended line is read at the time of mixing, 150 s.
        "3": "反応の終わりは、ピークと観察（泡がもう出ない）からわかります。延ばした直線は、混ぜた時刻の 150 s で読みます。",
      },
    },

    // ── lab-hess-law-q007 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-hess-law-q007": {
      // EN: <p>A student does the Mg + HCl experiment in an open polystyrene cup with no lid and uses the highest temperature reached to find ΔT. State the effect of this on the calculated Δ<i>H</i>, and suggest one improvement to the method that would reduce the error.</p>
      stem: "<p>ある生徒が、ふたのない開いたポリスチレンカップで Mg + HCl の実験を行い、到達した最高温度を使って ΔT を求めました。これが計算した Δ<i>H</i> に与える影響を述べ、誤差を小さくできる方法の改善を 1 つ示しなさい。</p>",
      hints: [
        // EN: Does heat loss make the highest temperature too high or too low? What does that do to <i>q</i>?
        "熱の損失で、最高温度は高すぎる値になるでしょうか、低すぎる値になるでしょうか。それは <i>q</i> にどう影響するでしょうか。",
      ],
      // EN: <p>Heat is lost to the surroundings, so the highest temperature (and ΔT) is too low and the calculated Δ<i>H</i> is less negative (smaller in size) than the true value. Improvement: use a lid (more insulation), or plot temperature against time and extrapolate the cooling line back to the time of mixing.</p>
      answer: "<p>熱が周囲へ失われるので、最高温度（と ΔT）は低すぎる値になり、計算した Δ<i>H</i> は真の値より負の方向に小さく（大きさが小さく）なります。改善：ふたを使う（断熱性を高める）。または、温度を時間に対してプロットして、冷却の直線を混ぜた時刻まで外挿する。</p>",
      markscheme: [
        // EN: ΔT is too small / the calculated enthalpy change is less exothermic (less negative, smaller in magnitude) than the true value because heat is lost. Do not accept “the results are inaccurate”.
        "ΔT が小さすぎる／熱が失われるので、計算したエンタルピー変化は真の値より発熱の程度が小さい（負の方向に小さく、大きさが小さい）。「結果が不正確である」は認めない。",
        // EN: A lid or better insulation; or extrapolation of the cooling line to the time of mixing; or a data logger to take readings more often. Accept any one.
        "ふた、またはより良い断熱；または冷却の直線を混ぜた時刻まで外挿する；またはデータロガーでより頻繁に読む。どれか 1 つを認める。",
      ],
    },

    // ── lab-hess-law-q008 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q008": {
      // EN: <p>Experiment 1 uses magnesium and Experiment 2 uses magnesium oxide, each with hydrochloric acid. Which variable must be controlled to compare the two experiments fairly?</p>
      stem: "<p>実験 1 ではマグネシウム、実験 2 では酸化マグネシウムを、それぞれ塩酸と反応させます。2 つの実験を公平に比べるために、制御しなければならない変数はどれですか。</p>",
      options: [
        // EN: The mass of solid, which must be 0.20 g in both.
        "固体の質量。どちらも 0.20 g にしなければならない。",
        // EN: The volume and concentration of the acid, and its starting temperature.
        "酸の体積と濃度、および初めの温度。",
        // EN: The temperature rise.
        "温度上昇。",
        // EN: The amount of acid left over at the end.
        "終わりに残る酸の量。",
      ],
      hints: [
        // EN: A controlled variable is one you keep the same on purpose. Which quantities would change the temperature rise for reasons unrelated to the solid?
        "制御変数とは、意図して同じに保つ変数です。固体とは関係のない理由で温度上昇を変えてしまうのは、どの量でしょうか。",
      ],
      // EN: <p>The acid volume and concentration (so the same mass of solution to warm and enough acid in excess) and the starting temperature should be the same. The mass of solid is chosen for each solid separately, and the temperature rise is the measured result.</p>
      solution: "<p>酸の体積と濃度（温める溶液の質量が同じで、酸が十分に過剰になるように）と、初めの温度は同じにします。固体の質量は固体ごとに別々に選び、温度上昇は測定される結果です。</p>",
      misconception: {
        // EN (option A): Mg and MgO have different molar masses, so equal masses are different amounts in moles. Δ<i>H</i> is per mole, so each mass is chosen to give a good temperature rise and is then converted to moles.
        "0": "Mg と MgO はモル質量が異なるので、同じ質量でも物質量は異なります。Δ<i>H</i> は 1 モルあたりの値なので、それぞれの質量は、よい温度上昇が得られるように選び、そのあとで物質量に換算します。",
        // EN (option C): The temperature rise is the thing you measure (the dependent variable). It is not controlled.
        "2": "温度上昇は測定するもの（従属変数）です。制御はしません。",
        // EN (option D): That is a result of the amounts used, not something you set. What must be the same is the amount of acid you start with.
        "3": "それは使った量の結果であって、自分で設定するものではありません。同じにしなければならないのは、始めに入れる酸の量です。",
      },
    },

    // ── lab-hess-law-q009 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q009": {
      // EN: <p>A student finds Δ<i>H</i> = −466 kJ mol<sup>−1</sup> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> and Δ<i>H</i> = −148 kJ mol<sup>−1</sup> for <span class="chem">MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)</span>. The enthalpy change for <span class="chem">H2(g) + ½O2(g) -> H2O(l)</span> is −286 kJ mol<sup>−1</sup>. Calculate Δ<i>H</i> for <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>, in kJ mol<sup>−1</sup>.</p>
      stem: "<p>ある生徒は、<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> の Δ<i>H</i> = −466 kJ mol<sup>−1</sup>、<span class=\"chem\">MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)</span> の Δ<i>H</i> = −148 kJ mol<sup>−1</sup> を得ました。<span class=\"chem\">H2(g) + ½O2(g) -> H2O(l)</span> のエンタルピー変化は −286 kJ mol<sup>−1</sup> です。<span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span> の Δ<i>H</i> を kJ mol<sup>−1</sup> で計算しなさい。</p>",
      hints: [
        // EN: Keep the first equation, reverse the second, keep the third, and add the Δ<i>H</i> values.
        "1 つ目の反応式はそのまま、2 つ目は逆向きにして、3 つ目はそのままにし、Δ<i>H</i> の値を足します。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> + Δ<i>H</i>(H<sub>2</sub>O)</div><div class="worked__math">= (−466) − (−148) + (−286) = −466 + 148 − 286 = <b>−604 kJ mol<sup>−1</sup></b></div><p>Reversing the MgO equation changes the sign of its Δ<i>H</i> from −148 to +148.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> + Δ<i>H</i>(H<sub>2</sub>O)</div><div class=\"worked__math\">= (−466) − (−148) + (−286) = −466 + 148 − 286 = <b>−604 kJ mol<sup>−1</sup></b></div><p>MgO の反応式を逆向きにすると、その Δ<i>H</i> の符号が −148 から +148 に変わります。</p>",
    },

    // ── lab-hess-law-q010 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q010": {
      // EN: <p>Δ<i>H</i><sub>1</sub> = −460 ± 30 kJ mol<sup>−1</sup> and Δ<i>H</i><sub>2</sub> = −150 ± 10 kJ mol<sup>−1</sup>. What is the absolute uncertainty in the value of Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>?</p>
      stem: "<p>Δ<i>H</i><sub>1</sub> = −460 ± 30 kJ mol<sup>−1</sup>、Δ<i>H</i><sub>2</sub> = −150 ± 10 kJ mol<sup>−1</sup> です。Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> の値の絶対不確かさはいくらですか。</p>",
      options: [
        // EN: ± 10 kJ mol<sup>−1</sup>
        "± 10 kJ mol<sup>−1</sup>",
        // EN: ± 20 kJ mol<sup>−1</sup>
        "± 20 kJ mol<sup>−1</sup>",
        // EN: ± 40 kJ mol<sup>−1</sup>
        "± 40 kJ mol<sup>−1</sup>",
        // EN: ± 300 kJ mol<sup>−1</sup>
        "± 300 kJ mol<sup>−1</sup>",
      ],
      hints: [
        // EN: For a sum or a difference, add the absolute uncertainties.
        "和や差では、絶対不確かさを足します。",
      ],
      // EN: <p>Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −460 − (−150) = −310 kJ mol<sup>−1</sup>. The absolute uncertainties add: 30 + 10 = ±40 kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −460 − (−150) = −310 kJ mol<sup>−1</sup>。絶対不確かさは足し合わされます：30 + 10 = ±40 kJ mol<sup>−1</sup>。</p>",
      misconception: {
        // EN (option A): That is the uncertainty of Δ<i>H</i><sub>2</sub> only. Both values contribute to the uncertainty of the result.
        "0": "それは Δ<i>H</i><sub>2</sub> だけの不確かさです。結果の不確かさには、両方の値が影響します。",
        // EN (option B): Uncertainties do not subtract, even when the values do. A difference is less certain than either value, not more.
        "1": "値は引いても、不確かさは引きません。差は、どちらの値よりも確かさが低く、高くはなりません。",
        // EN (option D): That mixes up the rules. Percentage uncertainties are added for products and quotients; for a sum or difference, add the absolute uncertainties.
        "3": "規則を混同しています。百分率の不確かさを足すのは積と商のときで、和や差では絶対不確かさを足します。",
      },
    },

    // ── lab-hess-law-q011 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q011": {
      // EN: <p>In an experiment, the mass of magnesium is 0.25 ± 0.01 g, the volume of acid is 50.0 ± 0.5 cm<sup>3</sup> and the temperature change is 12.5 ± 0.2 °C. Δ<i>H</i> is calculated from −<i>mc</i>Δ<i>T</i> ÷ <i>n</i>, with <i>n</i> from the mass of Mg. Calculate the percentage uncertainty in Δ<i>H</i>.</p>
      stem: "<p>ある実験で、マグネシウムの質量は 0.25 ± 0.01 g、酸の体積は 50.0 ± 0.5 cm<sup>3</sup>、温度変化は 12.5 ± 0.2 °C でした。Δ<i>H</i> は −<i>mc</i>Δ<i>T</i> ÷ <i>n</i> から計算し、<i>n</i> は Mg の質量から求めます。Δ<i>H</i> の百分率の不確かさを計算しなさい。</p>",
      hints: [
        // EN: Δ<i>H</i> is a product and quotient of measured quantities, so add the percentage uncertainties.
        "Δ<i>H</i> は測定した量の積と商なので、百分率の不確かさを足します。",
        // EN: Percentage uncertainty = absolute ÷ value × 100 for each of the three quantities.
        "3 つの量それぞれについて、百分率の不確かさ = 絶対不確かさ ÷ 値 × 100 です。",
      ],
      // EN: <div class="worked__math">mass: 0.01 ÷ 0.25 × 100 = 4.0 %</div><div class="worked__math">volume (mass of solution): 0.5 ÷ 50.0 × 100 = 1.0 %</div><div class="worked__math">ΔT: 0.2 ÷ 12.5 × 100 = 1.6 %</div><div class="worked__math">total = 4.0 + 1.0 + 1.6 = <b>6.6 %</b></div><p>The mass of magnesium gives the biggest contribution. A larger mass of Mg would reduce it.</p>
      solution: "<div class=\"worked__math\">質量：0.01 ÷ 0.25 × 100 = 4.0 %</div><div class=\"worked__math\">体積（溶液の質量）：0.5 ÷ 50.0 × 100 = 1.0 %</div><div class=\"worked__math\">ΔT：0.2 ÷ 12.5 × 100 = 1.6 %</div><div class=\"worked__math\">合計 = 4.0 + 1.0 + 1.6 = <b>6.6 %</b></div><p>マグネシウムの質量の寄与が最も大きいです。Mg の質量を大きくすれば、それを小さくできます。</p>",
    },

    // ── lab-hess-law-q012 · numeric · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q012": {
      // EN: <p>A student’s result for the enthalpy change of <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span> is −595 kJ mol<sup>−1</sup>. The textbook value is −602 kJ mol<sup>−1</sup>. Calculate the percentage error.</p>
      stem: "<p>ある生徒が求めた <span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span> のエンタルピー変化は −595 kJ mol<sup>−1</sup> です。教科書の値は −602 kJ mol<sup>−1</sup> です。百分率誤差を計算しなさい。</p>",
      hints: [
        // EN: Percentage error = |experimental − textbook| ÷ |textbook| × 100.
        "百分率誤差 = |実験値 − 教科書の値| ÷ |教科書の値| × 100 です。",
      ],
      // EN: <div class="worked__math">% error = |−595 − (−602)| ÷ 602 × 100 = 7 ÷ 602 × 100 = 1.16 %</div><p>About <strong>1.2 %</strong>. If the percentage uncertainty of the result is larger than this, the difference can be explained by uncertainty alone.</p>
      solution: "<div class=\"worked__math\">% 誤差 = |−595 − (−602)| ÷ 602 × 100 = 7 ÷ 602 × 100 = 1.16 %</div><p>約 <strong>1.2 %</strong> です。結果の百分率の不確かさがこれより大きければ、その差は不確かさだけで説明できます。</p>",
    },

    // ── lab-hess-law-q013 · multi · challenge · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q013": {
      // EN: <p>Which of these would make the measured Δ<i>H</i> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> <strong>less negative</strong> than the true value? Select all that apply.</p>
      stem: "<p>次のうち、<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> の測定した Δ<i>H</i> を、真の値より<strong>負の方向に小さく</strong>するものはどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: Some heat is lost to the room before the highest temperature is reached.
        "最高温度に達する前に、室内へ熱が失われる。",
        // EN: The magnesium ribbon is covered with a layer of magnesium oxide, which is weighed as if it were magnesium.
        "マグネシウムリボンが酸化マグネシウムの層で覆われていて、それをマグネシウムとしてはかっている。",
        // EN: The specific heat capacity of the solution is lower than the 4.18 J g<sup>−1</sup> K<sup>−1</sup> used in the calculation.
        "溶液の比熱容量が、計算に使った 4.18 J g<sup>−1</sup> K<sup>−1</sup> より低い。",
        // EN: The thermometer is read to the nearest half division, sometimes a little above and sometimes a little below the true reading.
        "温度計の目盛りの半分まで読み、ときには真の読みより少し高く、ときには少し低く読む。",
      ],
      hints: [
        // EN: Decide for each whether ΔT, or the amount of magnesium that really reacted, is too small or too large in the calculation.
        "それぞれについて、計算での ΔT や、実際に反応したマグネシウムの量が、小さすぎるか大きすぎるかを考えましょう。",
      ],
      // EN: <p>Heat loss lowers the highest temperature, so <i>q</i> and the size of Δ<i>H</i> are too small. An oxide coat means the true amount of Mg is less than the mass suggests, and the oxide gives out less energy per gram, so Δ<i>H</i> per mole of Mg is too small in size. A lower real heat capacity makes the calculated value too negative, and reading to half a division is random.</p>
      solution: "<p>熱の損失で最高温度が下がるので、<i>q</i> も Δ<i>H</i> の大きさも小さすぎる値になります。酸化皮膜があると、Mg の本当の量は質量から考えられる量より少なく、酸化物は 1 g あたりに出すエネルギーが少ないので、Mg 1 モルあたりの Δ<i>H</i> は大きさが小さすぎる値になります。実際の熱容量が低いと、計算した値は負の方向に大きすぎる値になり、目盛りの半分まで読むのは偶然誤差です。</p>",
      misconception: {
        // EN (option C): If the true heat capacity is lower, the real <i>q</i> is smaller than the calculated one, so the calculated Δ<i>H</i> is more negative than the true value, not less.
        "2": "実際の熱容量が低ければ、実際の <i>q</i> は計算した値より小さいので、計算した Δ<i>H</i> は真の値より負の方向に大きくなり、小さくはなりません。",
        // EN (option D): This is a random error: it scatters results both ways and does not shift the mean in one direction.
        "3": "これは偶然誤差です。結果を両方向にばらつかせ、平均を一方向にはずらしません。",
      },
    },

    // ── lab-hess-law-q014 · mcq · exam · AHL · Reactivity 1.2.3 · 1 mark
    "lab-hess-law-q014": {
      // EN: <p>Which equation represents the standard enthalpy of formation of magnesium oxide?</p>
      stem: "<p>酸化マグネシウムの標準生成エンタルピーを表す反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>
        "<span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>",
        // EN: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>
        "<span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>",
        // EN: <span class="chem">Mg(g) + O(g) -> MgO(s)</span>
        "<span class=\"chem\">Mg(g) + O(g) -> MgO(s)</span>",
        // EN: <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>
        "<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>",
      ],
      hints: [
        // EN: One mole of the compound, formed from its elements in their standard states.
        "化合物 1 モルが、標準状態の元素から生成します。",
      ],
      // EN: <p>The enthalpy of formation is the enthalpy change when one mole of a compound forms from its elements in their standard states: <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>. This is the reaction found in the lab by Hess’s law; the textbook value is about −602 kJ mol<sup>−1</sup>.</p>
      solution: "<p>生成エンタルピーは、標準状態の元素から化合物 1 モルが生成するときのエンタルピー変化です：<span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>。これが、この実験でヘスの法則によって求めた反応です。教科書の値は約 −602 kJ mol<sup>−1</sup> です。</p>",
      misconception: {
        // EN (option B): This forms two moles. Enthalpy of formation is for the formation of one mole of the compound.
        "1": "これは 2 モルを生成します。生成エンタルピーは、化合物 1 モルの生成についての値です。",
        // EN (option C): The elements must be in their standard states: magnesium is a solid and oxygen is a diatomic gas, not separate gaseous atoms.
        "2": "元素は標準状態でなければなりません。マグネシウムは固体、酸素は二原子分子の気体であり、ばらばらの気体の原子ではありません。",
        // EN (option D): This is one of the reactions measured in the experiment. It does not form MgO from its elements.
        "3": "これは実験で測定した反応の 1 つです。元素から MgO を生成する反応ではありません。",
      },
    },

  }
});
