/* r2-2 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-2', {
  questions: {

    // ── r2-2-q001 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q001": {
      // EN: <p>Which statement defines the <strong>rate of a reaction</strong>?</p>
      stem: "<p><strong>反応速度</strong>を定義している記述はどれですか。</p>",
      options: [
        // EN: The change in concentration of a particular reactant or product per unit time.
        "特定の反応物または生成物の濃度が、単位時間あたりに変化する量。",
        // EN: The time taken for the reaction to finish.
        "反応が終わるまでにかかる時間。",
        // EN: The change in the amount of product formed during the reaction.
        "反応中に生成した生成物の物質量の変化。",
        // EN: The minimum energy that colliding particles need to react.
        "衝突する粒子が反応するために必要な最小のエネルギー。",
      ],
      hints: [
        // EN: A rate in everyday life is “how much per second”. What changes in a reaction?
        "日常生活での速さは「1 秒あたりどれだけか」です。反応では何が変化するでしょうか。",
        // EN: The guide uses concentration of a reactant or product.
        "指導の手引きでは、反応物または生成物の濃度を使います。",
      ],
      // EN: <p>Rate of reaction = change in concentration of a reactant or product ÷ time taken. Its usual unit is <span class="unit">mol dm-3 s-1</span>.</p>
      solution: "<p>反応速度 = 反応物または生成物の濃度の変化 ÷ かかった時間。ふつうの単位は <span class=\"unit\">mol dm-3 s-1</span> です。</p>",
      misconception: {
        // EN (option B): A time is not a rate. A longer time means a slower reaction, so time is related to 1 / rate, but the rate itself is a change per unit time.
        "1": "時間は反応速度ではありません。時間が長いほど反応は遅いので、時間は 1 / 反応速度に関係しますが、反応速度そのものは単位時間あたりの変化です。",
        // EN (option C): This misses “per unit time”. The same change could happen in one second or in one week. Rate always divides by time.
        "2": "これには「単位時間あたり」がありません。同じ変化が 1 秒で起こることも 1 週間で起こることもあります。反応速度は必ず時間で割ります。",
        // EN (option D): That is the activation energy, Ea. It helps to explain the rate but it is not the rate.
        "3": "これは活性化エネルギー Ea です。反応速度の説明には役立ちますが、反応速度そのものではありません。",
      },
    },

    // ── r2-2-q002 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q002": {
      // EN: <p>Concentration is measured in <span class="unit">mol dm-3</span> and time in <span class="unit">s</span>. What is the unit of rate of reaction?</p>
      stem: "<p>濃度は <span class=\"unit\">mol dm-3</span>、時間は <span class=\"unit\">s</span> で測ります。反応速度の単位は何ですか。</p>",
      options: [
        // EN: <span class="unit">mol dm-3 s-1</span>
        "<span class=\"unit\">mol dm-3 s-1</span>",
        // EN: <span class="unit">mol dm-3</span>
        "<span class=\"unit\">mol dm-3</span>",
        // EN: <span class="unit">mol-1 dm3 s</span>
        "<span class=\"unit\">mol-1 dm3 s</span>",
        // EN: <span class="unit">mol dm-3 s</span>
        "<span class=\"unit\">mol dm-3 s</span>",
      ],
      hints: [
        // EN: Rate = Δ(concentration) ÷ Δ(time).
        "反応速度 = Δ(濃度) ÷ Δ(時間)。",
        // EN: Divide the units in the same way.
        "単位も同じように割ります。",
      ],
      // EN: <p>Rate = Δ[ ] / Δ<i>t</i>, so the unit is <span class="unit">mol dm-3</span> ÷ <span class="unit">s</span> = <span class="unit">mol dm-3 s-1</span>.</p>
      solution: "<p>反応速度 = Δ[ ] / Δ<i>t</i> なので、単位は <span class=\"unit\">mol dm-3</span> ÷ <span class=\"unit\">s</span> = <span class=\"unit\">mol dm-3 s-1</span> です。</p>",
      misconception: {
        // EN (option B): This is the unit of concentration. A rate is a concentration divided by a time, so it needs s<sup>−1</sup>.
        "1": "これは濃度の単位です。反応速度は濃度を時間で割ったものなので、s<sup>−1</sup> が必要です。",
        // EN (option C): This is the unit of time ÷ concentration: the ratio is upside down.
        "2": "これは時間 ÷ 濃度の単位です。比が逆になっています。",
        // EN (option D): This is concentration × time. Rate divides by time, so the power of s is −1.
        "3": "これは濃度 × 時間です。反応速度は時間で割るので、s の指数は −1 になります。",
      },
    },

    // ── r2-2-q003 · numeric · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q003": {
      // EN: <p>In a reaction in solution, the concentration of a reactant falls from 0.160 <span class="unit">mol dm-3</span> to 0.112 <span class="unit">mol dm-3</span> in the first 50.0 <span class="unit">s</span>.</p><p>Calculate the average rate of reaction over this time, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>溶液中のある反応で、反応物の濃度が最初の 50.0 <span class=\"unit\">s</span> で 0.160 <span class=\"unit\">mol dm-3</span> から 0.112 <span class=\"unit\">mol dm-3</span> に下がった。</p><p>この間の平均の反応速度を <span class=\"unit\">mol dm-3 s-1</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Find the change in concentration first. Ignore the minus sign: a rate is given as a positive value.
        "まず濃度の変化を求めます。マイナスの符号は無視します。反応速度は正の値で表します。",
        // EN: Divide the change by 50.0 s.
        "変化を 50.0 s で割ります。",
      ],
      // EN: <div class="worked__math">Δ[reactant] = 0.160 − 0.112 = 0.048 <span class="unit">mol dm-3</span></div><div class="worked__math">average rate = 0.048 <span class="unit">mol dm-3</span> / 50.0 <span class="unit">s</span> = <b>9.6 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span></b></div>
      solution: "<div class=\"worked__math\">Δ[反応物] = 0.160 − 0.112 = 0.048 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">平均の反応速度 = 0.048 <span class=\"unit\">mol dm-3</span> / 50.0 <span class=\"unit\">s</span> = <b>9.6 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div>",
    },

    // ── r2-2-q004 · multi · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q004": {
      // EN: <p>Marble chips react with dilute hydrochloric acid in an open conical flask:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Which measurements could be used to follow the rate of this reaction? Select <strong>all</strong> that apply.</p>
      stem: "<p>大理石片を、口の開いた三角フラスコの中で希塩酸と反応させる。</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>この反応の速さを追うのに使える測定はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: The mass of the flask and its contents, read on a balance at regular times.
        "一定の時間ごとに、天秤でフラスコと中身の質量を読む。",
        // EN: The volume of gas collected in a gas syringe at regular times.
        "一定の時間ごとに、ガスシリンジに集めた気体の体積を読む。",
        // EN: The pH of the solution at regular times.
        "一定の時間ごとに、溶液の pH を測る。",
        // EN: The absorbance of the solution in a colorimeter at regular times.
        "一定の時間ごとに、比色計で溶液の吸光度を測る。",
      ],
      hints: [
        // EN: A property can be used only if it changes as the reaction goes on.
        "反応が進むにつれて変化する性質だけが使えます。",
        // EN: Which substances leave the flask, and which are used up? Is anything coloured?
        "フラスコから出ていく物質はどれで、使われてなくなる物質はどれでしょうか。色のある物質はあるでしょうか。",
      ],
      // EN: <p>Carbon dioxide escapes, so the mass falls (balance) and the gas can be collected (syringe). Acid is used up, so the pH rises. No species is coloured, so colorimetry does not work for this reaction.</p>
      solution: "<p>二酸化炭素が逃げるので質量が減ります（天秤）。また、気体を集めることもできます（シリンジ）。酸が使われるので、pH は上がります。色のある化学種はないので、比色法は、この反応には使えません。</p>",
      misconception: {
        // EN (option D): A colorimeter needs a coloured reactant or product. Every substance here is colourless, so the absorbance does not change.
        "3": "比色計には、色のある反応物か生成物が必要です。ここではどの物質も無色なので、吸光度は変わりません。",
      },
    },

    // ── r2-2-q005 · numeric · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q005": {
      // EN: <p>A student plots the volume of oxygen collected against time for the decomposition of hydrogen peroxide. A tangent drawn to the curve at <i>t</i> = 40 <span class="unit">s</span> passes through the points (0 <span class="unit">s</span>, 14 <span class="unit">cm3</span>) and (100 <span class="unit">s</span>, 79 <span class="unit">cm3</span>).</p><p>Calculate the rate of reaction at 40 <span class="unit">s</span>, in <span class="unit">cm3 s-1</span>.</p>
      stem: "<p>生徒は、過酸化水素の分解で集めた酸素の体積を、時間に対してグラフにした。曲線の <i>t</i> = 40 <span class=\"unit\">s</span> での接線は、(0 <span class=\"unit\">s</span>, 14 <span class=\"unit\">cm3</span>) と (100 <span class=\"unit\">s</span>, 79 <span class=\"unit\">cm3</span>) を通る。</p><p>40 <span class=\"unit\">s</span> での反応速度を <span class=\"unit\">cm3 s-1</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: The rate at an instant is the gradient of the tangent at that time.
        "ある瞬間の反応速度は、その時刻での接線の傾きです。",
        // EN: Gradient = change in volume ÷ change in time, using the two points on the tangent (not points on the curve).
        "傾き = 体積の変化 ÷ 時間の変化。接線上の 2 点を使います（曲線上の点ではありません）。",
      ],
      // EN: <div class="worked__math">gradient = (79 − 14) <span class="unit">cm3</span> / (100 − 0) <span class="unit">s</span></div><div class="worked__math">rate at 40 s = 65 / 100 = <b>0.65 <span class="unit">cm3 s-1</span></b></div><p>Markschemes accept a range for a gradient read from a sketch, but the unit is required when it is asked for.</p>
      solution: "<div class=\"worked__math\">傾き = (79 − 14) <span class=\"unit\">cm3</span> / (100 − 0) <span class=\"unit\">s</span></div><div class=\"worked__math\">40 s での反応速度 = 65 / 100 = <b>0.65 <span class=\"unit\">cm3 s-1</span></b></div><p>マークスキームは、略図から読み取った傾きに幅を認めますが、求められたときは単位が必要です。</p>",
    },

    // ── r2-2-q006 · mcq · exam · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q006": {
      // EN: <p>A graph shows the mass lost from a flask against time during a reaction. How is the <strong>initial rate</strong> found from the graph?</p>
      stem: "<p>反応中に、フラスコから減った質量を時間に対してグラフにした。グラフから<strong>初速度</strong>を求めるには、どうしますか。</p>",
      options: [
        // EN: The gradient of a tangent drawn to the curve at <i>t</i> = 0.
        "<i>t</i> = 0 で曲線に引いた接線の傾き。",
        // EN: Total mass lost ÷ total time for the reaction.
        "減った質量の合計 ÷ 反応の全体の時間。",
        // EN: The mass lost when the curve becomes horizontal.
        "曲線が水平になったときの、減った質量。",
        // EN: The mass lost at the first reading ÷ the time of the first reading.
        "最初の測定値での、減った質量 ÷ 最初の測定の時刻。",
      ],
      hints: [
        // EN: The rate at one instant is a gradient at one point.
        "ある瞬間の速さは、1 点での傾きです。",
        // EN: Which line touches the curve at exactly t = 0?
        "ちょうど t = 0 で曲線に接する直線はどれでしょうか。",
      ],
      // EN: <p>Draw a tangent to the curve at <i>t</i> = 0 and calculate its gradient. That is the initial rate, here in <span class="unit">g s-1</span>.</p>
      solution: "<p><i>t</i> = 0 で曲線に接線を引き、その傾きを計算します。それが初速度で、ここでは <span class=\"unit\">g s-1</span> で表します。</p>",
      misconception: {
        // EN (option B): This is the average rate over the whole reaction. The reaction slows down, so the average is much lower than the starting rate.
        "1": "これは反応全体の平均の速さです。反応は遅くなっていくので、平均は出発点の速さよりずっと小さくなります。",
        // EN (option C): This is the final reading. It tells you how much product formed (set by the limiting reactant), not how fast.
        "2": "これは最終の読みです。生成物がどれだけできたか（制限反応物で決まる）はわかりますが、どれだけ速いかはわかりません。",
        // EN (option D): This is an average over the first interval. The rate is already falling during that time, so it underestimates the initial rate; the tangent at t = 0 does not.
        "3": "これは最初の区間の平均です。その間にも反応速度は下がっているので、初速度は小さく見積もられます。t = 0 での接線なら、そうなりません。",
      },
    },

    // ── r2-2-q007 · numeric · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q007": {
      // EN: <p>Bromate(V) ions react with bromide ions in acid:</p><p><span class="chem">BrO3^- (aq) + 5Br^- (aq) + 6H^+ (aq) -> 3Br2(aq) + 3H2O(l)</span></p><p>At one moment the concentration of <span class="chem">BrO3^-</span> is falling at 2.4 × 10<sup>−5</sup> <span class="unit">mol dm-3 s-1</span>. Calculate the rate at which the concentration of bromine is increasing, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>臭素酸(V)イオンは、酸性溶液中で臭化物イオンと反応する。</p><p><span class=\"chem\">BrO3^- (aq) + 5Br^- (aq) + 6H^+ (aq) -> 3Br2(aq) + 3H2O(l)</span></p><p>ある瞬間に、<span class=\"chem\">BrO3^-</span> の濃度は 2.4 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span> の速さで減っている。臭素の濃度が増えている速さを <span class=\"unit\">mol dm-3 s-1</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Use the mole ratio in the equation: 1 <span class="chem">BrO3^-</span> gives 3 <span class="chem">Br2</span>.
        "反応式の物質量の比を使います。1 の <span class=\"chem\">BrO3^-</span> から 3 の <span class=\"chem\">Br2</span> ができます。",
        // EN: Br<sub>2</sub> forms three times as fast as <span class="chem">BrO3^-</span> is used up.
        "Br<sub>2</sub> は、<span class=\"chem\">BrO3^-</span> が使われる速さの 3 倍の速さでできます。",
      ],
      // EN: <div class="worked__math">rate of formation of Br<sub>2</sub> = 3 × 2.4 × 10<sup>−5</sup></div><div class="worked__math">= <b>7.2 × 10<sup>−5</sup> <span class="unit">mol dm-3 s-1</span></b></div><p>This is why a rate is always stated for a <em>particular</em> reactant or product.</p>
      solution: "<div class=\"worked__math\">Br<sub>2</sub> の生成速度 = 3 × 2.4 × 10<sup>−5</sup></div><div class=\"worked__math\">= <b>7.2 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div><p>だから、反応速度は必ず<em>特定の</em>反応物または生成物について示します。</p>",
    },

    // ── r2-2-q008 · order · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q008": {
      // EN: <p>Put these steps in order to find the rate of reaction at a chosen time from a table of volume–time data.</p>
      stem: "<p>体積と時間のデータの表から、選んだ時刻での反応速度を求める手順を、正しい順に並べなさい。</p>",
      options: [
        // EN: Plot volume against time and draw a smooth curve of best fit.
        "体積を時間に対してプロットし、なめらかな最適な曲線を描く。",
        // EN: Mark the point on the curve at the chosen time.
        "選んだ時刻に当たる曲線上の点に印を付ける。",
        // EN: Draw a straight line that touches the curve at that point and follows its direction.
        "その点で曲線に接し、曲線と同じ向きに進む直線を引く。",
        // EN: Read the coordinates of two points far apart on the straight line.
        "直線上の、離れた 2 点の座標を読む。",
        // EN: Divide the change in volume by the change in time and give the unit.
        "体積の変化を時間の変化で割り、単位を書く。",
      ],
      hints: [
        // EN: You cannot draw a tangent until there is a curve.
        "曲線がなければ、接線は引けません。",
        // EN: Points far apart on the line make the gradient more precise.
        "直線上の離れた点を使うと、傾きの精度が上がります。",
      ],
      // EN: <p>Curve of best fit → point at the chosen time → tangent → two well-separated points on the tangent → gradient = Δ<i>V</i> / Δ<i>t</i> in <span class="unit">cm3 s-1</span>.</p>
      solution: "<p>最適な曲線 → 選んだ時刻の点 → 接線 → 接線上の離れた 2 点 → 傾き = Δ<i>V</i> / Δ<i>t</i>（単位は <span class=\"unit\">cm3 s-1</span>）。</p>",
    },

    // ── r2-2-q009 · short · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q009": {
      // EN: <p>A student adds marble chips to acid in a conical flask, then puts in the bung that leads to a gas syringe and starts the timer.</p><p>Identify one source of systematic error in this method and state its effect on the measured initial rate.</p>
      stem: "<p>生徒は、三角フラスコの酸に大理石片を加えてから、ガスシリンジにつながるゴム栓をして、タイマーを始めた。</p><p>この方法での系統誤差を 1 つ特定し (identify)、それが測定した初速度に与える影響を述べなさい (state)。</p>",
      hints: [
        // EN: Systematic errors push every reading the same way.
        "系統誤差は、すべての測定値を同じ方向にずらします。",
        // EN: Think about the gas made in the first few seconds.
        "最初の数秒間にできる気体について考えましょう。",
      ],
      // EN: <p>Gas made before the bung goes in is never collected, so every volume reading is too small and the initial gradient is too shallow. Improvement: put the chips in a small tube inside the flask, seal it, then tip the flask to start the reaction.</p>
      solution: "<p>栓をする前にできた気体は集められないので、どの体積の読みも小さすぎ、最初の傾きがゆるやかになります。改善：大理石片を、フラスコの中の小さな試験管に入れて密閉し、フラスコを傾けて反応を始めます。</p>",
      // EN: <p>Some carbon dioxide escapes before the bung is in place (or some carbon dioxide dissolves in the water), so less gas is recorded at each time and the measured initial rate is too low.</p>
      answer: "<p>栓をする前に、二酸化炭素の一部が逃げる（または二酸化炭素の一部が水に溶ける）ので、各時刻で記録される気体が少なくなり、測定した初速度が小さすぎる。</p>",
      markscheme: [
        // EN: A valid systematic error: gas lost before the bung is inserted / CO₂ dissolves in the solution / delay in starting the timer.
        "妥当な系統誤差：栓をする前に気体が失われる／CO₂ が溶液に溶ける／タイマーを始めるのが遅れる。",
        // EN: Correct direction of the effect: the volumes recorded are too small, so the measured initial rate is lower than the true value.
        "影響の向きが正しい：記録される体積が小さすぎるので、測定した初速度が真の値より小さい。",
      ],
    },

    // ── r2-2-q010 · mcq · foundation · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q010": {
      // EN: <p>According to collision theory, which collisions between reactant particles lead to a reaction?</p>
      stem: "<p>衝突理論によると、反応物の粒子どうしの衝突のうち、反応につながるのはどれですか。</p>",
      options: [
        // EN: Collisions with energy equal to or greater than the activation energy and the correct orientation.
        "活性化エネルギーと等しいか、それより大きいエネルギーをもち、向きが正しい衝突。",
        // EN: Every collision.
        "すべての衝突。",
        // EN: Collisions with energy equal to or greater than the activation energy.
        "活性化エネルギーと等しいか、それより大きいエネルギーをもつ衝突。",
        // EN: Collisions with the correct orientation.
        "向きが正しい衝突。",
      ],
      hints: [
        // EN: There are two conditions.
        "条件は 2 つあります。",
      ],
      // EN: <p>A successful collision has <b>both</b> energy ≥ Ea <b>and</b> the proper orientation (collision geometry).</p>
      solution: "<p>有効衝突は、エネルギー ≥ Ea <b>かつ</b>正しい向き（衝突の幾何）の<b>両方</b>をもちます。</p>",
      misconception: {
        // EN (option B): In a gas at room temperature there are billions of collisions per second for each particle. If all of them worked, every reaction would be over almost at once.
        "1": "室温の気体では、粒子 1 個あたり毎秒何十億回も衝突します。すべてが反応につながるなら、どの反応もほとんど一瞬で終わってしまいます。",
        // EN (option C): Energy is needed, but a fast collision at the wrong end of a molecule still does not break and make the right bonds.
        "2": "エネルギーは必要ですが、分子の間違った側に速く衝突しても、正しい結合は切れたり、できたりしません。",
        // EN (option D): Orientation is needed, but a gentle collision with the right geometry does not have enough energy to break bonds.
        "3": "向きは必要ですが、向きが正しくても、穏やかな衝突では結合を切るだけのエネルギーがありません。",
      },
    },

    // ── r2-2-q011 · mcq · foundation · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q011": {
      // EN: <p>Which change doubles the average kinetic energy of the particles in a sample of gas?</p>
      stem: "<p>気体の試料の粒子の平均運動エネルギーを 2 倍にするのは、どの変化ですか。</p>",
      options: [
        // EN: Heating it from 20 °C to 40 °C.
        "20 °C から 40 °C に加熱する。",
        // EN: Doubling the pressure at constant temperature.
        "温度一定で、圧力を 2 倍にする。",
        // EN: Heating it from 200 K to 400 K.
        "200 K から 400 K に加熱する。",
        // EN: Heating it from 100 °C to 200 °C.
        "100 °C から 200 °C に加熱する。",
      ],
      hints: [
        // EN: Kinetic energy is proportional to absolute temperature.
        "運動エネルギーは絶対温度に比例します。",
        // EN: Convert each option to kelvin.
        "各選択肢をケルビンに直します。",
      ],
      // EN: <p>Average kinetic energy ∝ <i>T</i> in kelvin. Only 200 K → 400 K doubles <i>T</i>.</p>
      solution: "<p>平均運動エネルギー ∝ ケルビンで表した <i>T</i>。<i>T</i> が 2 倍になるのは、200 K → 400 K だけです。</p>",
      misconception: {
        // EN (option A): Average kinetic energy is proportional to the temperature in kelvin. 20 °C to 40 °C is 293 K to 313 K, an increase of only about 7 %.
        "0": "平均運動エネルギーは、ケルビンで表した温度に比例します。20 °C から 40 °C は 293 K から 313 K で、増えるのは約 7 % だけです。",
        // EN (option B): At constant temperature the average kinetic energy is unchanged. More pressure means the particles are closer together, not faster.
        "1": "温度が一定なら、平均運動エネルギーは変わりません。圧力が上がると、粒子は速くなるのではなく、近づきます。",
        // EN (option D): In kelvin this is 373 K to 473 K, about 27 % more, not double. Always convert to kelvin.
        "3": "ケルビンでは 373 K から 473 K で、約 27 % の増加であり、2 倍ではありません。必ずケルビンに直しましょう。",
      },
    },

    // ── r2-2-q012 · numeric · exam · SL · Reactivity 2.2.2 · 2 marks
    "r2-2-q012": {
      // EN: <p>A gas is at 25.0 °C. To what temperature, in °C, must it be heated to double the average kinetic energy of its particles?</p>
      stem: "<p>ある気体は 25.0 °C にある。粒子の平均運動エネルギーを 2 倍にするには、何 °C まで加熱しなければなりませんか。</p>",
      hints: [
        // EN: Convert 25.0 °C to kelvin by adding 273.15.
        "25.0 °C に 273.15 を足して、ケルビンに直します。",
        // EN: Double the kelvin temperature, then convert back to °C.
        "ケルビン温度を 2 倍にしてから、°C に戻します。",
      ],
      // EN: <div class="worked__math"><i>T</i> = 25.0 + 273.15 = 298.15 K</div><div class="worked__math">2 × 298.15 = 596.3 K</div><div class="worked__math">596.3 − 273.15 = <b>323 °C</b></div><p>Not 50.0 °C: doubling the Celsius number does not double the kinetic energy.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = 25.0 + 273.15 = 298.15 K</div><div class=\"worked__math\">2 × 298.15 = 596.3 K</div><div class=\"worked__math\">596.3 − 273.15 = <b>323 °C</b></div><p>50.0 °C ではありません。セルシウス温度の数値を 2 倍にしても、運動エネルギーは 2 倍になりません。</p>",
    },

    // ── r2-2-q013 · mcq · exam · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q013": {
      // EN: <p>In the reaction <span class="chem">NO(g) + O3(g) -> NO2(g) + O2(g)</span>, a new bond forms between the N atom of NO and an <em>end</em> O atom of O<sub>3</sub>.</p><p>All four collisions below have energy greater than Ea. Which one is most likely to lead to reaction?</p>
      stem: "<p>反応 <span class=\"chem\">NO(g) + O3(g) -> NO2(g) + O2(g)</span> では、NO の N 原子と O<sub>3</sub> の<em>端の</em> O 原子の間に、新しい結合ができる。</p><p>下の 4 つの衝突は、どれも Ea より大きいエネルギーをもつ。反応につながる可能性がいちばん高いのはどれですか。</p>",
      options: [
        // EN: The O atom of NO strikes the central O atom of O<sub>3</sub>.
        "NO の O 原子が、O<sub>3</sub> の中央の O 原子にぶつかる。",
        // EN: The N atom of NO strikes an end O atom of O<sub>3</sub>.
        "NO の N 原子が、O<sub>3</sub> の端の O 原子にぶつかる。",
        // EN: The O atom of NO strikes an end O atom of O<sub>3</sub>.
        "NO の O 原子が、O<sub>3</sub> の端の O 原子にぶつかる。",
        // EN: The N atom of NO strikes the central O atom of O<sub>3</sub>.
        "NO の N 原子が、O<sub>3</sub> の中央の O 原子にぶつかる。",
      ],
      hints: [
        // EN: Read which two atoms form the new bond.
        "新しい結合をつくる 2 つの原子がどれか、読み取りましょう。",
        // EN: Those two atoms must meet.
        "その 2 つの原子が出会わなければなりません。",
      ],
      // EN: <p>The collision must bring together the atoms that form the new bond: the N atom of NO and an end O atom of O<sub>3</sub>. This is collision geometry (orientation).</p>
      solution: "<p>衝突は、新しい結合をつくる原子どうし、つまり NO の N 原子と O<sub>3</sub> の端の O 原子を出会わせなければなりません。これが衝突の幾何（向き）です。</p>",
      misconception: {
        // EN (option A): Neither of the atoms that must bond is involved. Enough energy is not enough if the geometry is wrong.
        "0": "結合しなければならない原子が、どちらも関わっていません。向きが間違っていれば、エネルギーが十分でも足りません。",
        // EN (option C): The O end of NO is facing O<sub>3</sub>, so the N atom cannot form the new bond.
        "2": "NO の O 側が O<sub>3</sub> に向いているので、N 原子は新しい結合をつくれません。",
        // EN (option D): The central O atom of O<sub>3</sub> is not the atom that is transferred. The N atom must meet an end O atom.
        "3": "O<sub>3</sub> の中央の O 原子は、移る原子ではありません。N 原子は端の O 原子に出会う必要があります。",
      },
    },

    // ── r2-2-q014 · short · exam · SL · Reactivity 2.2.2 · 2 marks
    "r2-2-q014": {
      // EN: <p>Explain why only a small fraction of collisions between reactant molecules in a gas lead to a reaction.</p>
      stem: "<p>気体の反応物の分子どうしの衝突のうち、反応につながるのがごく一部だけなのはなぜか、説明しなさい (explain)。</p>",
      hints: [
        // EN: There are two reasons. One is about energy and one is about geometry.
        "理由は 2 つあります。1 つはエネルギー、もう 1 つは幾何（向き）に関することです。",
      ],
      // EN: <p>A successful collision needs energy ≥ Ea and the right orientation. Most collisions fail at least one of these.</p>
      solution: "<p>有効衝突には、エネルギー ≥ Ea と正しい向きが必要です。ほとんどの衝突は、少なくとも一方を満たしません。</p>",
      // EN: <p>Most collisions have less energy than the activation energy, so bonds are not broken. Many collisions also have the wrong orientation (collision geometry), so the atoms that must bond do not meet.</p>
      answer: "<p>ほとんどの衝突は、活性化エネルギーより小さいエネルギーしかもたないので、結合が切れない。また、多くの衝突は向き（衝突の幾何）が正しくないので、結合する原子どうしが出会わない。</p>",
      markscheme: [
        // EN: Most collisions have energy less than the activation energy, Ea.
        "ほとんどの衝突は、活性化エネルギー Ea より小さいエネルギーしかもたない。",
        // EN: Many collisions do not have the correct orientation / collision geometry.
        "多くの衝突は、正しい向き／衝突の幾何をもたない。",
      ],
    },

    // ── r2-2-q015 · mcq · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q015": {
      // EN: <p>Why does powdered calcium carbonate react faster with dilute acid than the same mass of large lumps?</p>
      stem: "<p>粉末の炭酸カルシウムは、同じ質量の大きな塊より、希酸と速く反応するのはなぜですか。</p>",
      options: [
        // EN: The powder has a larger surface area, so collisions with acid particles are more frequent.
        "粉末は表面積が大きいので、酸の粒子との衝突の頻度が高くなる。",
        // EN: The particles in the powder have more kinetic energy.
        "粉末の粒子のほうが、運動エネルギーが大きい。",
        // EN: The powder has a lower activation energy.
        "粉末のほうが、活性化エネルギーが低い。",
        // EN: The powder contains more moles of calcium carbonate.
        "粉末のほうが、炭酸カルシウムの物質量が多い。",
      ],
      hints: [
        // EN: Only particles at the surface of a solid can be hit by acid particles.
        "固体の表面にある粒子だけが、酸の粒子にぶつかられます。",
      ],
      // EN: <p>Grinding exposes more surface. More particles of calcium carbonate can be hit at once, so the frequency of collisions with acid particles increases.</p>
      solution: "<p>砕くと表面が増えます。一度に酸の粒子がぶつかる炭酸カルシウムの粒子が増えるので、衝突の頻度が高くなります。</p>",
      misconception: {
        // EN (option B): The temperature is the same, so the average kinetic energy is the same.
        "1": "温度が同じなので、平均運動エネルギーも同じです。",
        // EN (option C): Ea depends on the reaction pathway. Grinding does not change the pathway; only a catalyst does.
        "2": "Ea は反応の経路で決まります。砕いても経路は変わりません。経路を変えるのは触媒だけです。",
        // EN (option D): Same mass of the same substance means the same amount in moles.
        "3": "同じ物質で質量が同じなら、物質量も同じです。",
      },
    },

    // ── r2-2-q016 · mcq · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q016": {
      // EN: <p>The pressure of a mixture of reacting gases is increased by reducing its volume at constant temperature. Why does the rate increase?</p>
      stem: "<p>温度一定で体積を減らし、反応する気体の混合物の圧力を上げる。反応速度が上がるのはなぜですか。</p>",
      options: [
        // EN: The particles move faster.
        "粒子が速く動くから。",
        // EN: There are more particles per unit volume, so collisions are more frequent.
        "単位体積あたりの粒子が増えるので、衝突の頻度が高くなるから。",
        // EN: The activation energy decreases.
        "活性化エネルギーが下がるから。",
        // EN: A greater proportion of collisions have the correct orientation.
        "向きが正しい衝突の割合が大きくなるから。",
      ],
      hints: [
        // EN: Higher pressure of a gas is like higher concentration of a solution.
        "気体の圧力が高くなることは、溶液の濃度が高くなることに似ています。",
      ],
      // EN: <p>The same particles are in a smaller volume, so the concentration is higher and collisions happen more often.</p>
      solution: "<p>同じ粒子がより小さな体積にあるので、濃度が高くなり、衝突がより頻繁に起こります。</p>",
      misconception: {
        // EN (option A): The temperature is constant, so the particles have the same average speed.
        "0": "温度が一定なので、粒子の平均の速さは同じです。",
        // EN (option C): Pressure does not change the reaction pathway, so Ea is unchanged.
        "2": "圧力は反応の経路を変えないので、Ea は変わりません。",
        // EN (option D): The fraction of collisions with the correct orientation does not depend on how close together the particles are.
        "3": "向きが正しい衝突の割合は、粒子どうしがどれだけ近いかには左右されません。",
      },
    },

    // ── r2-2-q017 · multi · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q017": {
      // EN: <p>Magnesium ribbon reacts with excess dilute hydrochloric acid. Which changes increase the initial rate? Select <strong>all</strong> that apply.</p>
      stem: "<p>マグネシウムのリボンを、過剰の希塩酸と反応させる。初速度が大きくなる変化はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Using acid of higher concentration.
        "より濃い酸を使う。",
        // EN: Warming the acid.
        "酸を温める。",
        // EN: Using magnesium powder instead of ribbon.
        "リボンの代わりに、マグネシウムの粉末を使う。",
        // EN: Using a larger volume of the same acid.
        "同じ酸を、より多い体積で使う。",
        // EN: Using a larger beaker.
        "より大きなビーカーを使う。",
      ],
      hints: [
        // EN: Ask for each change: is there a higher concentration, a larger surface, or higher temperature?
        "変化ごとに、濃度が高くなるか、表面が大きくなるか、温度が高くなるかを考えます。",
      ],
      // EN: <p>Higher concentration, higher temperature and larger surface area all increase the rate. Volume of acid and beaker size do not change the concentration.</p>
      solution: "<p>濃度が高い、温度が高い、表面積が大きいはどれも、反応速度を上げます。酸の体積やビーカーの大きさは、濃度を変えません。</p>",
      misconception: {
        // EN (option D): More acid of the same concentration has the same number of acid particles per unit volume, so the collision frequency at the metal surface is unchanged.
        "3": "同じ濃度の酸を増やしても、単位体積あたりの酸の粒子の数は同じなので、金属の表面での衝突の頻度は変わりません。",
        // EN (option E): The size of the container does not change the concentration of a solution or the surface area of the metal.
        "4": "容器の大きさは、溶液の濃度も、金属の表面積も変えません。",
      },
    },

    // ── r2-2-q018 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q018": {
      // EN: <p>Excess marble chips react with dilute hydrochloric acid and the gas is collected. The experiment is repeated with the same mass of marble as a powder and the same acid. How does the second volume–time curve compare with the first?</p>
      stem: "<p>過剰の大理石片を希塩酸と反応させ、気体を集める。同じ質量の大理石を粉末にして、同じ酸を使い、実験を繰り返す。2 回目の体積と時間の曲線は、1 回目と比べてどうなりますか。</p>",
      options: [
        // EN: Steeper at the start; larger final volume.
        "出発点が急で、最終的な体積は大きい。",
        // EN: Same gradient at the start; larger final volume.
        "出発点の傾きは同じで、最終的な体積は大きい。",
        // EN: Steeper at the start; same final volume.
        "出発点が急で、最終的な体積は同じ。",
        // EN: Less steep at the start; same final volume.
        "出発点がゆるやかで、最終的な体積は同じ。",
      ],
      hints: [
        // EN: What sets the initial gradient? What sets the final volume?
        "何が最初の傾きを決め、何が最終的な体積を決めるでしょうか。",
        // EN: Which reactant is limiting?
        "制限反応物はどちらでしょうか。",
      ],
      // EN: <p>Larger surface area → faster → steeper initial gradient. The acid is still limiting and its amount is unchanged → same final volume.</p>
      solution: "<p>表面積が大きい → 速い → 最初の傾きが急。酸がやはり制限反応物で、その物質量は変わらない → 最終的な体積は同じ。</p>",
      misconception: {
        // EN (option A): The final volume is fixed by the limiting reactant. The acid is limiting and its amount is unchanged, so the same amount of gas forms.
        "0": "最終的な体積は、制限反応物で決まります。制限反応物は酸で、その物質量は変わらないので、できる気体の量は同じです。",
        // EN (option B): A larger surface area makes the reaction faster, so the initial gradient must change.
        "1": "表面積が大きいと反応が速くなるので、最初の傾きは変わるはずです。",
        // EN (option D): Powder has a larger surface area, so the rate increases, not decreases.
        "3": "粉末は表面積が大きいので、反応速度は下がるのではなく、上がります。",
      },
    },

    // ── r2-2-q019 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q019": {
      // EN: <p>Excess zinc reacts with 50.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> sulfuric acid and the hydrogen is collected. The experiment is repeated with 50.0 <span class="unit">cm3</span> of 0.500 <span class="unit">mol dm-3</span> sulfuric acid. How does the second curve compare with the first?</p>
      stem: "<p>過剰の亜鉛を、1.00 <span class=\"unit\">mol dm-3</span> の硫酸 50.0 <span class=\"unit\">cm3</span> と反応させ、水素を集める。0.500 <span class=\"unit\">mol dm-3</span> の硫酸 50.0 <span class=\"unit\">cm3</span> で、実験を繰り返す。2 本目の曲線は、1 本目と比べてどうなりますか。</p>",
      options: [
        // EN: Less steep at the start; same final volume.
        "出発点がゆるやかで、最終的な体積は同じ。",
        // EN: Same gradient at the start; half the final volume.
        "出発点の傾きは同じで、最終的な体積は半分。",
        // EN: Steeper at the start; half the final volume.
        "出発点が急で、最終的な体積は半分。",
        // EN: Less steep at the start; half the final volume.
        "出発点がゆるやかで、最終的な体積は半分。",
      ],
      hints: [
        // EN: Work out the amount of acid in each run with n = CV.
        "n = CV で、それぞれの実験での酸の物質量を求めます。",
        // EN: Concentration also controls the collision frequency.
        "濃度は、衝突の頻度も左右します。",
      ],
      // EN: <p>Half the concentration → fewer collisions per unit time → shallower start. Half the amount of the limiting acid → half the final volume.</p>
      solution: "<p>濃度が半分 → 単位時間あたりの衝突が減る → 出発点がゆるやか。制限反応物の酸の物質量が半分 → 最終的な体積が半分。</p>",
      misconception: {
        // EN (option A): The acid is limiting, and there is now half as much acid in moles (same volume, half the concentration). So half as much hydrogen forms.
        "0": "酸が制限反応物で、その物質量 (mol) は半分になっています（体積は同じで、濃度が半分）。したがって、できる水素も半分です。",
        // EN (option B): Lower concentration means less frequent collisions, so the initial gradient falls too.
        "1": "濃度が低いと衝突の頻度が下がるので、最初の傾きも小さくなります。",
        // EN (option C): Lower concentration slows the reaction; it cannot make it steeper.
        "2": "濃度が低いと反応は遅くなります。急になることはありません。",
      },
    },

    // ── r2-2-q020 · short · exam · SL · Reactivity 2.2.3 · 3 marks
    "r2-2-q020": {
      // EN: <p>Explain, using collision theory, why the rate of a reaction increases when the temperature is increased.</p>
      stem: "<p>衝突理論を使って、温度を上げると反応速度が大きくなる理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: There are two effects of temperature. Which is the bigger one?
        "温度の影響は 2 つあります。大きいのはどちらでしょうか。",
        // EN: Use the words “proportion” and “activation energy”.
        "「割合」と「活性化エネルギー」という言葉を使いましょう。",
      ],
      // EN: <p>Mention both: more frequent collisions, and a greater proportion with E ≥ Ea. “More collisions” alone, or “particles have more energy” alone, does not earn the key mark.</p>
      solution: "<p>両方を書きます。衝突の頻度が高くなることと、E ≥ Ea の衝突の割合が大きくなること。「衝突が増える」だけ、または「粒子のエネルギーが大きい」だけでは、重要な点になりません。</p>",
      // EN: <p>At a higher temperature the particles have a greater average kinetic energy. A greater proportion of collisions have energy equal to or greater than the activation energy, so there are more successful collisions per unit time; this is the main reason. The particles also move faster, so collisions are more frequent.</p>
      answer: "<p>温度が高いと、粒子の平均運動エネルギーが大きくなる。活性化エネルギーと等しいか、それより大きいエネルギーをもつ衝突の割合が大きくなるので、単位時間あたりの有効衝突が増える。これがおもな理由である。また、粒子が速く動くので、衝突の頻度も高くなる。</p>",
      markscheme: [
        // EN: Particles have greater (average) kinetic energy / move faster.
        "粒子の（平均）運動エネルギーが大きい／粒子が速く動く。",
        // EN: A greater proportion / fraction of collisions (particles) have energy ≥ Ea.
        "E ≥ Ea のエネルギーをもつ衝突（粒子）の割合が大きい。",
        // EN: Collisions are more frequent (more collisions per unit time); the Ea effect is the more important one.
        "衝突の頻度が高い（単位時間あたりの衝突が多い）。Ea に関する影響のほうが重要である。",
      ],
    },

    // ── r2-2-q021 · short · exam · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q021": {
      // EN: <p>The gradient of a volume–time graph for a reaction decreases as time goes on. Explain why.</p>
      stem: "<p>ある反応の体積と時間のグラフの傾きは、時間が経つにつれて小さくなる。その理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: What happens to the reactants as the reaction goes on?
        "反応が進むと、反応物はどうなるでしょうか。",
        // EN: Write “frequency of collisions”, not just “fewer collisions”.
        "単に「衝突が減る」ではなく、「衝突の頻度」と書きましょう。",
      ],
      // EN: <p>Lower reactant concentration → fewer collisions per unit time → lower rate. The gradient is zero when the limiting reactant is used up.</p>
      solution: "<p>反応物の濃度が下がる → 単位時間あたりの衝突が減る → 反応速度が下がる。制限反応物が使い切られると、傾きは 0 になります。</p>",
      // EN: <p>The reactants are used up, so their concentration falls. The frequency of collisions (and so of successful collisions) decreases, so the rate decreases.</p>
      answer: "<p>反応物が使われるので、その濃度が下がる。衝突（したがって有効衝突）の頻度が下がるので、反応速度が下がる。</p>",
      markscheme: [
        // EN: Concentration of reactant(s) decreases as they are used up.
        "反応物が使われて、濃度が下がる。",
        // EN: Frequency of (successful) collisions decreases / fewer collisions per unit time.
        "（有効）衝突の頻度が下がる／単位時間あたりの衝突が減る。",
      ],
    },

    // ── r2-2-q022 · numeric · exam · SL · Reactivity 2.2.3 · 3 marks
    "r2-2-q022": {
      // EN: <p>0.750 <span class="unit">g</span> of powdered calcium carbonate is added to 40.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid.</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the final volume of carbon dioxide, in <span class="unit">cm3</span>. Take the molar volume of a gas under the conditions of the experiment as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>0.750 <span class=\"unit\">g</span> の粉末の炭酸カルシウムを、1.00 <span class=\"unit\">mol dm-3</span> の塩酸 40.0 <span class=\"unit\">cm3</span> に加える。</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>二酸化炭素の最終的な体積を <span class=\"unit\">cm3</span> で計算しなさい (calculate)。実験条件での気体のモル体積は 24.0 <span class=\"unit\">dm3 mol-1</span> とする。</p>",
      hints: [
        // EN: Find the amounts of CaCO<sub>3</sub> (<i>M</i> = 100.09 <span class="unit">g mol-1</span>) and HCl. Which is limiting?
        "CaCO<sub>3</sub>（<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>）と HCl の物質量を求めます。どちらが制限反応物でしょうか。",
        // EN: The limiting reactant sets the amount of CO<sub>2</sub>. Then multiply by 24.0 <span class="unit">dm3 mol-1</span>.
        "制限反応物が CO<sub>2</sub> の物質量を決めます。それに 24.0 <span class=\"unit\">dm3 mol-1</span> をかけます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaCO<sub>3</sub>) = 0.750 / 100.09 = 0.0074933 mol</div><div class="worked__math"><i>n</i>(HCl) = 0.0400 × 1.00 = 0.0400 mol; needed: 2 × 0.0074933 = 0.0150 mol, so HCl is in excess</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 0.0074933 mol</div><div class="worked__math"><i>V</i> = 0.0074933 × 24.0 = 0.17984 dm<sup>3</sup> = <b>180 <span class="unit">cm3</span></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CaCO<sub>3</sub>) = 0.750 / 100.09 = 0.0074933 mol</div><div class=\"worked__math\"><i>n</i>(HCl) = 0.0400 × 1.00 = 0.0400 mol；必要量：2 × 0.0074933 = 0.0150 mol なので、HCl は過剰</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 0.0074933 mol</div><div class=\"worked__math\"><i>V</i> = 0.0074933 × 24.0 = 0.17984 dm<sup>3</sup> = <b>180 <span class=\"unit\">cm3</span></b></div>",
    },

    // ── r2-2-q023 · order · exam · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q023": {
      // EN: <p>Marble reacts with hydrochloric acid. The acid is in excess in each run. Put the runs in order of initial rate, <strong>slowest first</strong>.</p>
      stem: "<p>大理石を塩酸と反応させる。どの実験でも酸は過剰である。実験を、初速度の<strong>遅いものから順に</strong>並べなさい。</p>",
      options: [
        // EN: 1.0 g of large chips, 0.50 mol dm<sup>−3</sup> acid, 20 °C
        "大きな片 1.0 g、0.50 mol dm<sup>−3</sup> の酸、20 °C",
        // EN: 1.0 g of large chips, 1.0 mol dm<sup>−3</sup> acid, 20 °C
        "大きな片 1.0 g、1.0 mol dm<sup>−3</sup> の酸、20 °C",
        // EN: 1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 20 °C
        "粉末 1.0 g、1.0 mol dm<sup>−3</sup> の酸、20 °C",
        // EN: 1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 40 °C
        "粉末 1.0 g、1.0 mol dm<sup>−3</sup> の酸、40 °C",
      ],
      hints: [
        // EN: Each run differs from the one before it by one change only.
        "どの実験も、直前の実験とは 1 つの変化だけが違います。",
        // EN: Each change (higher concentration, larger surface area, higher temperature) increases the rate.
        "どの変化（濃度が高い、表面積が大きい、温度が高い）も、反応速度を上げます。",
      ],
      // EN: <p>Each step changes one factor in the direction that increases the rate: concentration, then surface area, then temperature.</p>
      solution: "<p>1 段階ごとに、反応速度が上がる向きに 1 つの要因を変えています。濃度、次に表面積、次に温度の順です。</p>",
    },

    // ── r2-2-q024 · mcq · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q024": {
      // EN: <p>What is the <strong>activation energy</strong>, Ea, of a reaction?</p>
      stem: "<p>反応の<strong>活性化エネルギー</strong> Ea とは何ですか。</p>",
      options: [
        // EN: The average kinetic energy of the reactant particles.
        "反応物の粒子の平均運動エネルギー。",
        // EN: The energy released when the products form.
        "生成物ができるときに放出されるエネルギー。",
        // EN: The minimum energy that colliding particles need for a successful collision.
        "衝突する粒子が有効衝突を起こすために必要な最小のエネルギー。",
        // EN: The difference in energy between the reactants and the products.
        "反応物と生成物のエネルギーの差。",
      ],
      hints: [
        // EN: The guide’s definition has the word “minimum”.
        "指導の手引きの定義には、「最小」という言葉があります。",
      ],
      // EN: <p>Ea is the minimum energy that colliding particles need for a successful collision leading to a reaction.</p>
      solution: "<p>Ea は、衝突する粒子が、反応につながる有効衝突を起こすために必要な最小のエネルギーです。</p>",
      misconception: {
        // EN (option A): Ea is a fixed barrier for the reaction. The average kinetic energy changes with temperature; Ea does not.
        "0": "Ea は、その反応に固有の壁の高さです。平均運動エネルギーは温度によって変わりますが、Ea は変わりません。",
        // EN (option B): Energy released belongs to ΔH, not to the barrier the reactants must get over.
        "1": "放出されるエネルギーは ΔH に関するもので、反応物が越えなければならない壁ではありません。",
        // EN (option D): That is the enthalpy change, ΔH.
        "3": "それはエンタルピー変化 ΔH です。",
      },
    },

    // ── r2-2-q025 · mcq · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q025": {
      // EN: <p>A sample of gas is heated. How does its Maxwell–Boltzmann distribution curve change?</p>
      stem: "<p>気体の試料を加熱する。マクスウェル・ボルツマン分布の曲線は、どう変わりますか。</p>",
      options: [
        // EN: The peak becomes lower and moves to a higher energy; the area under the curve is unchanged.
        "ピークは低くなり、高いエネルギーのほうへ動く。曲線の下の面積は変わらない。",
        // EN: The peak becomes higher and moves to a higher energy.
        "ピークは高くなり、高いエネルギーのほうへ動く。",
        // EN: The peak stays the same height and moves to a higher energy.
        "ピークの高さは変わらず、高いエネルギーのほうへ動く。",
        // EN: The peak becomes lower and moves to a higher energy; the area under the curve increases.
        "ピークは低くなり、高いエネルギーのほうへ動く。曲線の下の面積は増える。",
      ],
      hints: [
        // EN: The area under the curve is the number of particles.
        "曲線の下の面積は、粒子の数を表します。",
      ],
      // EN: <p>Higher temperature: the peak moves to a higher energy and is lower, the curve is flatter with a longer tail, and the area is unchanged.</p>
      solution: "<p>温度が高いと、ピークは高いエネルギーのほうへ動いて低くなり、曲線は平らになって裾が長くなり、面積は変わりません。</p>",
      misconception: {
        // EN (option B): The curve spreads out over a wider range of energies. With the same number of particles, a wider curve must be lower.
        "1": "曲線は、より広い範囲のエネルギーに広がります。粒子の数が同じなら、曲線が広がれば、低くならなければなりません。",
        // EN (option C): If the curve spreads out and the height stayed the same, the area would grow. It cannot.
        "2": "曲線が広がって高さが同じなら、面積は増えてしまいます。そうはなりません。",
        // EN (option D): The area represents the total number of particles. Heating does not add particles.
        "3": "面積は、粒子の総数を表します。加熱しても粒子は増えません。",
      },
    },

    // ── r2-2-q026 · multi · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q026": {
      // EN: <p>Which statements about a Maxwell–Boltzmann distribution curve are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>マクスウェル・ボルツマン分布の曲線について、正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: The curve starts at the origin.
        "曲線は原点から始まる。",
        // EN: The area under the curve represents the total number of particles.
        "曲線の下の面積は、粒子の総数を表す。",
        // EN: The curve is not symmetrical.
        "曲線は左右対称ではない。",
        // EN: The curve meets the energy axis at a maximum energy.
        "曲線は、最大のエネルギーでエネルギー軸と交わる。",
        // EN: Most particles have energy greater than the activation energy.
        "ほとんどの粒子は、活性化エネルギーより大きいエネルギーをもつ。",
      ],
      hints: [
        // EN: Think about the shape near zero energy and at very high energy.
        "エネルギーが 0 に近いところと、非常に高いところの形を考えましょう。",
      ],
      // EN: <p>The curve starts at the origin (no particle has zero energy), rises to a peak, then falls in a long tail that never touches the axis. It is not symmetrical. Its area is the number of particles.</p>
      solution: "<p>曲線は原点から始まり（エネルギーが 0 の粒子はない）、ピークまで上がり、そのあと軸に決して触れない長い裾になります。左右対称ではありません。面積は粒子の数を表します。</p>",
      misconception: {
        // EN (option D): There is no maximum energy. The tail gets closer and closer to the axis but never reaches it.
        "3": "エネルギーの最大値はありません。裾は軸にどんどん近づきますが、決して届きません。",
        // EN (option E): For most reactions only a small fraction of particles is beyond Ea. If most were, the reaction would be very fast.
        "4": "ほとんどの反応では、Ea を超える粒子はごく一部です。ほとんどの粒子が超えるなら、反応はとても速くなってしまいます。",
      },
    },

    // ── r2-2-q027 · mcq · exam · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q027": {
      // EN: <p>On a Maxwell–Boltzmann distribution, the area under the curve to the right of the activation energy is shaded. What does the shaded area represent?</p>
      stem: "<p>マクスウェル・ボルツマン分布で、活性化エネルギーより右側の、曲線の下の面積に色をつけた。色をつけた面積は何を表しますか。</p>",
      options: [
        // EN: The number of particles with energy equal to or greater than Ea.
        "Ea と等しいか、それより大きいエネルギーをもつ粒子の数。",
        // EN: The number of collisions per second.
        "1 秒あたりの衝突の数。",
        // EN: The activation energy of the reaction.
        "反応の活性化エネルギー。",
        // EN: The enthalpy change of the reaction.
        "反応のエンタルピー変化。",
      ],
      hints: [
        // EN: The area under the whole curve is the number of particles.
        "曲線全体の下の面積は、粒子の数です。",
      ],
      // EN: <p>The shaded area is the number (or fraction) of particles with E ≥ Ea: the ones that can react if they collide with the right orientation.</p>
      solution: "<p>色をつけた面積は、E ≥ Ea の粒子の数（または割合）です。向きが正しく衝突すれば、反応できる粒子です。</p>",
      misconception: {
        // EN (option B): The graph shows particles and their energies, not how often they collide.
        "1": "グラフが示すのは粒子とそのエネルギーで、どれだけ頻繁に衝突するかではありません。",
        // EN (option C): Ea is a position on the energy axis, not an area.
        "2": "Ea はエネルギー軸上の位置で、面積ではありません。",
        // EN (option D): ΔH does not appear on a Maxwell–Boltzmann curve.
        "3": "ΔH は、マクスウェル・ボルツマン曲線には現れません。",
      },
    },

    // ── r2-2-q028 · short · exam · SL · Reactivity 2.2.4 · 3 marks
    "r2-2-q028": {
      // EN: <p>Describe the Maxwell–Boltzmann curves you would sketch for a gas at temperatures <i>T</i><sub>1</sub> and <i>T</i><sub>2</sub>, where <i>T</i><sub>2</sub> &gt; <i>T</i><sub>1</sub>, and use them to explain why the rate is higher at <i>T</i><sub>2</sub>.</p>
      stem: "<p>気体の温度が <i>T</i><sub>1</sub> と <i>T</i><sub>2</sub>（<i>T</i><sub>2</sub> &gt; <i>T</i><sub>1</sub>）のときに描くマクスウェル・ボルツマン曲線を記述し (describe)、それを使って、<i>T</i><sub>2</sub> で反応速度が大きい理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: Three things earn marks: axes, the shapes of the two curves, and Ea with the areas.
        "得点になるのは 3 つです。軸、2 本の曲線の形、そして Ea と面積です。",
      ],
      // EN: <p>Use the Maxwell–Boltzmann widget on this page to check your sketch.</p>
      solution: "<p>このページのマクスウェル・ボルツマン分布のウィジェットで、スケッチを確かめましょう。</p>",
      // EN: <p>Axes: number of particles (y) against kinetic energy (x). Both curves start at the origin. The <i>T</i><sub>2</sub> curve has a lower peak at a higher energy and a longer tail; the areas are equal. With Ea marked, the area beyond Ea is larger for <i>T</i><sub>2</sub>, so a greater proportion of particles have E ≥ Ea and there are more successful collisions per unit time.</p>
      answer: "<p>軸：粒子の数 (y) を運動エネルギー (x) に対して。どちらの曲線も原点から始まる。<i>T</i><sub>2</sub> の曲線はピークが低く、より高いエネルギーにあり、裾が長い。面積は等しい。Ea を示すと、Ea より右側の面積は <i>T</i><sub>2</sub> のほうが大きいので、E ≥ Ea の粒子の割合が大きく、単位時間あたりの有効衝突が多い。</p>",
      markscheme: [
        // EN: Axes labelled: number (or fraction) of particles against kinetic energy.
        "軸のラベル：粒子の数（または割合）と運動エネルギー。",
        // EN: T₂ curve: lower peak, shifted to higher energy, same area (tail does not touch the axis).
        "T₂ の曲線：ピークが低く、高いエネルギーのほうへずれ、面積は同じ（裾は軸に触れない）。",
        // EN: Ea marked; larger area beyond Ea at T₂, so a greater proportion of particles / collisions have E ≥ Ea.
        "Ea を示す。T₂ では Ea より右側の面積が大きいので、E ≥ Ea の粒子／衝突の割合が大きい。",
      ],
    },

    // ── r2-2-q029 · mcq · challenge · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q029": {
      // EN: <p>A rise of 10 K near room temperature increases the collision frequency in a gas by less than 2 %, yet the rate of many reactions roughly doubles. Which explanation is correct?</p>
      stem: "<p>室温付近で 10 K 上げても、気体の衝突頻度は 2 % 未満しか増えないが、多くの反応の反応速度は約 2 倍になる。正しい説明はどれですか。</p>",
      options: [
        // EN: The activation energy decreases as the temperature rises.
        "温度が上がると、活性化エネルギーが下がる。",
        // EN: The collision frequency doubles for every 10 K rise.
        "10 K 上がるごとに、衝突頻度が 2 倍になる。",
        // EN: The orientation of collisions improves at higher temperature.
        "温度が高いと、衝突の向きがよくなる。",
        // EN: The number of particles with E ≥ Ea increases by a much larger proportion than the collision frequency.
        "E ≥ Ea をもつ粒子の数が、衝突頻度よりはるかに大きい割合で増える。",
      ],
      hints: [
        // EN: Look at the tail of the Maxwell–Boltzmann curve beyond Ea.
        "マクスウェル・ボルツマン曲線の、Ea より右側の裾を見ましょう。",
      ],
      // EN: <p>Ea is far out in the tail of the distribution. A small shift of the curve to higher energy makes the small area beyond Ea much larger in proportion, so the number of successful collisions per unit time rises sharply.</p>
      solution: "<p>Ea は分布の裾のずっと遠くにあります。曲線がわずかに高いエネルギーのほうへずれると、Ea より右側の小さな面積は、割合としてはるかに大きくなるので、単位時間あたりの有効衝突の数が急に増えます。</p>",
      misconception: {
        // EN (option A): Ea is a property of the reaction pathway. Temperature changes how many particles can get over the barrier, not the height of the barrier.
        "0": "Ea は反応の経路で決まる値です。温度が変えるのは、壁を越えられる粒子の数であって、壁の高さではありません。",
        // EN (option B): The stem says the collision frequency rises by less than 2 %.
        "1": "問題文には、衝突頻度の増加は 2 % 未満とあります。",
        // EN (option C): Orientation depends on how the particles meet, not on their speed.
        "2": "向きは、粒子がどう出会うかで決まり、速さでは決まりません。",
      },
    },

    // ── r2-2-q030 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q030": {
      // EN: <p>How does a catalyst increase the rate of a reaction?</p>
      stem: "<p>触媒は、どのようにして反応速度を大きくしますか。</p>",
      options: [
        // EN: It increases the kinetic energy of the reactant particles.
        "反応物の粒子の運動エネルギーを大きくする。",
        // EN: It provides an alternative reaction pathway with a lower activation energy.
        "活性化エネルギーのより低い、別の反応経路を与える。",
        // EN: It makes ΔH more negative.
        "ΔH をより負の値にする。",
        // EN: It moves the Maxwell–Boltzmann curve to higher energy.
        "マクスウェル・ボルツマン曲線を高いエネルギーのほうへ動かす。",
      ],
      hints: [
        // EN: The guide’s wording has the words “alternative” and “pathway”.
        "指導の手引きの表現には、「別の」と「経路」という言葉があります。",
      ],
      // EN: <p>A catalyst provides an alternative reaction pathway with a lower Ea. A larger proportion of collisions have E ≥ Ea, so the rate increases.</p>
      solution: "<p>触媒は、Ea のより低い別の反応経路を与えます。E ≥ Ea の衝突の割合が大きくなるので、反応速度が上がります。</p>",
      misconception: {
        // EN (option A): Only heating increases the kinetic energy of the particles. A catalyst works at the same temperature.
        "0": "粒子の運動エネルギーを大きくするのは、加熱だけです。触媒は同じ温度ではたらきます。",
        // EN (option C): The reactants and products are the same, so ΔH is the same.
        "2": "反応物と生成物は同じなので、ΔH は同じです。",
        // EN (option D): At the same temperature the curve is unchanged. A catalyst moves the Ea line, not the curve.
        "3": "同じ温度では、曲線は変わりません。触媒が動かすのは Ea の線であって、曲線ではありません。",
      },
    },

    // ── r2-2-q031 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q031": {
      // EN: <p>A catalyst is added to an exothermic reaction. What happens to ΔH?</p>
      stem: "<p>発熱反応に触媒を加える。ΔH はどうなりますか。</p>",
      options: [
        // EN: It does not change.
        "変わらない。",
        // EN: It becomes more negative.
        "より負の値になる。",
        // EN: It becomes less negative.
        "負の値が小さくなる。",
        // EN: It becomes zero.
        "0 になる。",
      ],
      hints: [
        // EN: ΔH is the energy of the products minus the energy of the reactants.
        "ΔH は、生成物のエネルギーから反応物のエネルギーを引いたものです。",
      ],
      // EN: <p>ΔH is unchanged. Only the height of the barrier (Ea) is lower.</p>
      solution: "<p>ΔH は変わりません。低くなるのは、壁の高さ (Ea) だけです。</p>",
      misconception: {
        // EN (option B): A catalyst does not release energy. The energies of the reactants and products do not change.
        "1": "触媒はエネルギーを放出しません。反応物と生成物のエネルギーは変わりません。",
        // EN (option C): A catalyst lowers the barrier, not the energy difference between reactants and products.
        "2": "触媒が下げるのは壁であって、反応物と生成物のエネルギーの差ではありません。",
        // EN (option D): The reactants and products are still the same, so the energy difference between them is the same.
        "3": "反応物と生成物は同じままなので、その間のエネルギーの差も同じです。",
      },
    },

    // ── r2-2-q032 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q032": {
      // EN: <p>What is an <strong>enzyme</strong>?</p>
      stem: "<p><strong>酵素</strong>とは何ですか。</p>",
      options: [
        // EN: A reactant that is used up in cells.
        "細胞の中で使われてなくなる反応物。",
        // EN: A biological catalyst.
        "生物がもつ触媒。",
        // EN: A product of respiration.
        "呼吸の生成物。",
        // EN: A substance that raises the activation energy of a reaction.
        "反応の活性化エネルギーを上げる物質。",
      ],
      hints: [
        // EN: The guide gives the name for catalysts in living things.
        "指導の手引きには、生物がもつ触媒の名前が書かれています。",
      ],
      // EN: <p>Biological catalysts are called enzymes.</p>
      solution: "<p>生物がもつ触媒は、酵素とよばれます。</p>",
      misconception: {
        // EN (option A): An enzyme is not used up; like any catalyst it is still there at the end.
        "0": "酵素は使われてなくなりません。どの触媒とも同じように、最後にもそこにあります。",
        // EN (option C): Enzymes are proteins that speed up reactions; they are not waste products.
        "2": "酵素は反応を速めるタンパク質で、老廃物ではありません。",
        // EN (option D): A catalyst lowers Ea by providing an alternative pathway.
        "3": "触媒は、別の経路を与えて Ea を下げます。",
      },
    },

    // ── r2-2-q033 · numeric · exam · SL · Reactivity 2.2.5 · 2 marks
    "r2-2-q033": {
      // EN: <p>For a reaction, ΔH = −85 <span class="unit">kJ mol-1</span>. With a catalyst, the activation energy of the forward reaction is 48 <span class="unit">kJ mol-1</span>.</p><p>Calculate the activation energy of the <strong>reverse</strong> reaction with the catalyst, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>ある反応で ΔH = −85 <span class=\"unit\">kJ mol-1</span> である。触媒があるとき、正反応の活性化エネルギーは 48 <span class=\"unit\">kJ mol-1</span> である。</p><p>触媒がある場合の<strong>逆</strong>反応の活性化エネルギーを <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Sketch the profile. The products are 85 kJ mol⁻¹ below the reactants.
        "エネルギー図を描きましょう。生成物は反応物より 85 kJ mol⁻¹ 低くなります。",
        // EN: From the products, the climb to the top of the barrier is 85 + 48.
        "生成物から壁の頂上までの高さは、85 + 48 です。",
      ],
      // EN: <div class="worked__math">Ea(reverse) = Ea(forward) − ΔH = 48 − (−85) = <b>133 <span class="unit">kJ mol-1</span></b></div>
      solution: "<div class=\"worked__math\">Ea(逆) = Ea(正) − ΔH = 48 − (−85) = <b>133 <span class=\"unit\">kJ mol-1</span></b></div>",
    },

    // ── r2-2-q034 · mcq · exam · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q034": {
      // EN: <p>A catalyst is added to a reaction at constant temperature. How does the Maxwell–Boltzmann diagram change?</p>
      stem: "<p>温度一定の反応に、触媒を加える。マクスウェル・ボルツマン分布の図は、どう変わりますか。</p>",
      options: [
        // EN: The curve moves to higher energy.
        "曲線が、高いエネルギーのほうへ動く。",
        // EN: The curve is unchanged; the Ea line moves to a lower energy, so the area beyond it is larger.
        "曲線は変わらない。Ea の線が低いエネルギーのほうへ動くので、その右側の面積が大きくなる。",
        // EN: The curve becomes taller and narrower.
        "曲線が、高く、狭くなる。",
        // EN: A second curve is drawn for the catalysed reaction.
        "触媒ありの反応について、2 本目の曲線を描く。",
      ],
      hints: [
        // EN: The temperature is the same, so the particles have the same energies.
        "温度が同じなので、粒子のエネルギーも同じです。",
      ],
      // EN: <p>One curve; two Ea lines. Ea(catalysed) is to the left, so a larger area (more particles) has E ≥ Ea(cat).</p>
      solution: "<p>曲線は 1 本で、Ea の線が 2 本。Ea(触媒あり) は左側にあるので、E ≥ Ea(cat) の面積（粒子）が大きくなります。</p>",
      misconception: {
        // EN (option A): That is the effect of raising the temperature, not of a catalyst.
        "0": "それは触媒ではなく、温度を上げたときの影響です。",
        // EN (option C): The curve shape depends only on temperature, which is constant.
        "2": "曲線の形は、温度だけで決まります。温度は一定です。",
        // EN (option D): There is one sample at one temperature, so there is one curve. Only the Ea markers differ.
        "3": "試料は 1 つで、温度も 1 つなので、曲線は 1 本です。違うのは Ea の印だけです。",
      },
    },

    // ── r2-2-q035 · short · exam · SL · Reactivity 2.2.5 · 3 marks
    "r2-2-q035": {
      // EN: <p>Explain, with reference to a Maxwell–Boltzmann distribution, how a catalyst increases the rate of a reaction.</p>
      stem: "<p>マクスウェル・ボルツマン分布を使って、触媒が反応速度を大きくするしくみを説明しなさい (explain)。</p>",
      hints: [
        // EN: “Lowers Ea” alone is not enough: say how.
        "「Ea を下げる」だけでは足りません。どのようにかを書きましょう。",
        // EN: Refer to the area under the curve beyond Ea.
        "曲線の下の、Ea より右側の面積に触れましょう。",
      ],
      // EN: <p>The curve does not change (same temperature). Only the Ea line moves left.</p>
      solution: "<p>曲線は変わりません（温度が同じ）。動くのは Ea の線だけで、左へ動きます。</p>",
      // EN: <p>The catalyst provides an alternative reaction pathway with a lower activation energy. On the Maxwell–Boltzmann distribution, Ea(cat) is at a lower energy, so a greater proportion of particles have energy ≥ Ea(cat). So there are more successful collisions per unit time.</p>
      answer: "<p>触媒は、活性化エネルギーのより低い別の反応経路を与える。マクスウェル・ボルツマン分布では、Ea(cat) はより低いエネルギーにあるので、Ea(cat) と等しいか、それより大きいエネルギーをもつ粒子の割合が大きくなる。したがって、単位時間あたりの有効衝突が増える。</p>",
      markscheme: [
        // EN: Alternative reaction pathway with lower Ea.
        "Ea のより低い、別の反応経路。",
        // EN: Greater proportion / area of particles with E ≥ Ea(cat) on the (same) distribution.
        "（同じ）分布で、E ≥ Ea(cat) の粒子の割合／面積が大きい。",
        // EN: More successful collisions per unit time (collision frequency itself unchanged).
        "単位時間あたりの有効衝突が増える（衝突頻度そのものは変わらない）。",
      ],
    },

    // ── r2-2-q036 · mcq · challenge · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q036": {
      // EN: <p>A catalyst lowers the activation energy of the forward reaction of an exothermic reaction by 40 <span class="unit">kJ mol-1</span>. By how much does it lower the activation energy of the reverse reaction?</p>
      stem: "<p>触媒が、発熱反応の正反応の活性化エネルギーを 40 <span class=\"unit\">kJ mol-1</span> 下げる。逆反応の活性化エネルギーは、どれだけ下がりますか。</p>",
      options: [
        // EN: Not at all.
        "まったく下がらない。",
        // EN: By 40 <span class="unit">kJ mol-1</span>.
        "40 <span class=\"unit\">kJ mol-1</span> 下がる。",
        // EN: By more than 40 <span class="unit">kJ mol-1</span>.
        "40 <span class=\"unit\">kJ mol-1</span> より多く下がる。",
        // EN: By an amount that depends on ΔH.
        "ΔH によって決まる量だけ下がる。",
      ],
      hints: [
        // EN: Draw the profile. Which level moves when a catalyst is added?
        "エネルギー図を描きましょう。触媒を加えると、どの準位が動くでしょうか。",
      ],
      // EN: <p>Ea(reverse) = Ea(forward) − ΔH. ΔH does not change, so both activation energies fall by 40 <span class="unit">kJ mol-1</span>.</p>
      solution: "<p>Ea(逆) = Ea(正) − ΔH。ΔH は変わらないので、どちらの活性化エネルギーも 40 <span class=\"unit\">kJ mol-1</span> 下がります。</p>",
      misconception: {
        // EN (option A): Both directions pass over the same barrier. Lowering the barrier lowers it for both.
        "0": "どちらの方向も、同じ壁を越えます。壁を低くすれば、両方向で低くなります。",
        // EN (option C): The reactant and product levels do not move, so both climbs shrink by exactly the drop in the top of the barrier.
        "2": "反応物と生成物の準位は動かないので、どちらの登る高さも、壁の頂上が下がった分だけ小さくなります。",
        // EN (option D): ΔH is the same with and without the catalyst, so it cancels out.
        "3": "ΔH は、触媒があってもなくても同じなので、打ち消されます。",
      },
    },

    // ── r2-2-q037 · numeric · challenge · SL · Reactivity 2.2.1 · 3 marks
    "r2-2-q037": {
      // EN: <p>Marble chips react with 50.0 <span class="unit">cm3</span> of hydrochloric acid (marble in excess). At one moment, the tangent to the volume–time graph of CO<sub>2</sub> has a gradient of 0.80 <span class="unit">cm3 s-1</span>.</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the rate at which the concentration of HCl is decreasing at that moment, in <span class="unit">mol dm-3 s-1</span>. Take the molar volume of a gas as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>大理石片を、50.0 <span class=\"unit\">cm3</span> の塩酸と反応させる（大理石は過剰）。ある瞬間に、CO<sub>2</sub> の体積と時間のグラフの接線の傾きは 0.80 <span class=\"unit\">cm3 s-1</span> である。</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>その瞬間に、HCl の濃度が減っていく速さを <span class=\"unit\">mol dm-3 s-1</span> で計算しなさい (calculate)。気体のモル体積は 24.0 <span class=\"unit\">dm3 mol-1</span> とする。</p>",
      hints: [
        // EN: Convert 0.80 cm³ s⁻¹ into mol s⁻¹ of CO<sub>2</sub> (24.0 dm³ = 24 000 cm³).
        "0.80 cm³ s⁻¹ を、CO<sub>2</sub> の mol s⁻¹ に直します（24.0 dm³ = 24 000 cm³）。",
        // EN: Two mol of HCl are used for each mol of CO<sub>2</sub>. Then divide by the volume of the solution in dm³.
        "CO<sub>2</sub> 1 mol あたり、HCl が 2 mol 使われます。次に、溶液の体積 (dm³) で割ります。",
      ],
      // EN: <div class="worked__math">CO<sub>2</sub>: 0.80 / 24 000 = 3.33 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class="worked__math">HCl: 2 × 3.33 × 10<sup>−5</sup> = 6.67 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class="worked__math">rate = 6.67 × 10<sup>−5</sup> / 0.0500 = <b>1.3 × 10<sup>−3</sup> <span class="unit">mol dm-3 s-1</span></b></div>
      solution: "<div class=\"worked__math\">CO<sub>2</sub>：0.80 / 24 000 = 3.33 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class=\"worked__math\">HCl：2 × 3.33 × 10<sup>−5</sup> = 6.67 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class=\"worked__math\">反応速度 = 6.67 × 10<sup>−5</sup> / 0.0500 = <b>1.3 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div>",
    },

    // ── r2-2-q038 · numeric · challenge · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q038": {
      // EN: <p>A reaction gives off carbon dioxide and is followed by mass loss. A tangent to the mass lost–time curve at 30 <span class="unit">s</span> passes through (0 <span class="unit">s</span>, 0.140 <span class="unit">g</span>) and (80 <span class="unit">s</span>, 0.420 <span class="unit">g</span>).</p><p>Calculate the rate of formation of CO<sub>2</sub> at 30 <span class="unit">s</span>, in <span class="unit">mol s-1</span>.</p>
      stem: "<p>二酸化炭素を出す反応を、質量の減少で追う。30 <span class=\"unit\">s</span> での、減った質量と時間の曲線の接線は、(0 <span class=\"unit\">s</span>, 0.140 <span class=\"unit\">g</span>) と (80 <span class=\"unit\">s</span>, 0.420 <span class=\"unit\">g</span>) を通る。</p><p>30 <span class=\"unit\">s</span> での CO<sub>2</sub> の生成速度を <span class=\"unit\">mol s-1</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: First find the gradient in g s⁻¹.
        "まず、傾きを g s⁻¹ で求めます。",
        // EN: Divide by the molar mass of CO<sub>2</sub>, 44.01 g mol⁻¹.
        "CO<sub>2</sub> のモル質量 44.01 g mol⁻¹ で割ります。",
      ],
      // EN: <div class="worked__math">gradient = (0.420 − 0.140) / 80 = 0.00350 g s<sup>−1</sup></div><div class="worked__math">rate = 0.00350 / 44.01 = <b>7.95 × 10<sup>−5</sup> <span class="unit">mol s-1</span></b></div>
      solution: "<div class=\"worked__math\">傾き = (0.420 − 0.140) / 80 = 0.00350 g s<sup>−1</sup></div><div class=\"worked__math\">反応速度 = 0.00350 / 44.01 = <b>7.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span></b></div>",
    },

    // ── r2-2-q039 · multi · challenge · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q039": {
      // EN: <p>Excess marble chips react with hydrochloric acid (run 1). In run 2 the final volume of CO<sub>2</sub> is the <strong>same</strong> but the initial rate is <strong>higher</strong>. Which single changes could explain run 2? Select <strong>all</strong> that apply.</p>
      stem: "<p>過剰の大理石片を塩酸と反応させる（実験 1）。実験 2 では、CO<sub>2</sub> の最終的な体積は<strong>同じ</strong>だが、初速度は<strong>大きい</strong>。実験 2 を説明できるのは、どの変化 1 つですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: The same mass of marble as smaller chips.
        "同じ質量の大理石を、より小さな片にする。",
        // EN: A higher temperature.
        "温度を上げる。",
        // EN: The same amount of acid in half the volume (twice the concentration).
        "同じ物質量の酸を半分の体積にする（濃度が 2 倍）。",
        // EN: Twice the concentration of acid, same volume.
        "酸の濃度を 2 倍にし、体積は同じにする。",
        // EN: A larger volume of the same acid.
        "同じ酸を、より多い体積で使う。",
      ],
      hints: [
        // EN: Final volume depends only on the amount of the limiting reactant (the acid).
        "最終的な体積は、制限反応物（酸）の物質量だけで決まります。",
        // EN: Rate depends on concentration, surface area and temperature.
        "反応速度は、濃度、表面積、温度で決まります。",
      ],
      // EN: <p>Any change that raises the rate while keeping the amount (mol) of acid fixed fits: larger surface area, higher temperature, or the same moles at higher concentration.</p>
      solution: "<p>酸の物質量 (mol) を変えずに反応速度を上げる変化が当てはまります。表面積を大きくする、温度を上げる、同じ物質量でより高い濃度にする、です。</p>",
      misconception: {
        // EN (option D): This doubles the amount of the limiting acid, so the final volume doubles too.
        "3": "これは制限反応物の酸の物質量を 2 倍にするので、最終的な体積も 2 倍になります。",
        // EN (option E): More acid of the same concentration: the rate stays about the same, but there is more acid, so more gas forms.
        "4": "同じ濃度の酸を増やすと、反応速度はほぼ同じですが、酸が多いので、気体も多くできます。",
      },
    },

    // ── r2-2-q040 · short · challenge · SL · Reactivity 2.2.4 · 3 marks
    "r2-2-q040": {
      // EN: <p>The combustion of methane is very exothermic, yet a mixture of methane and air does not react at room temperature until a spark is applied. Once lit, it keeps burning. Explain these observations.</p>
      stem: "<p>メタンの燃焼は非常に発熱的だが、メタンと空気の混合物は、火花を与えるまで、室温では反応しない。いったん火がつくと、燃え続ける。これらの観察を説明しなさい (explain)。</p>",
      hints: [
        // EN: ΔH tells you how much energy is released, not how fast.
        "ΔH はどれだけのエネルギーが放出されるかを示すもので、どれだけ速いかを示すものではありません。",
        // EN: Where does the energy for the next molecules come from once it is burning?
        "燃え始めたら、次の分子が反応するエネルギーはどこから来るでしょうか。",
      ],
      // EN: <p>Thermodynamics (ΔH) and kinetics (Ea) are different questions. A very exothermic reaction can be very slow if Ea is high. (Reactivity 1 link.)</p>
      solution: "<p>熱力学 (ΔH) と反応速度論 (Ea) は、別の問いです。Ea が高ければ、非常に発熱的な反応でも、非常に遅いことがあります。（Reactivity 1 との関連。）</p>",
      // EN: <p>The activation energy is high, so at room temperature almost no molecules have E ≥ Ea and the rate is negligible. The spark gives some molecules enough energy to react. The reaction is exothermic, so the energy released heats nearby molecules so that a large proportion have E ≥ Ea, and the reaction continues.</p>
      answer: "<p>活性化エネルギーが高いので、室温では E ≥ Ea をもつ分子がほとんどなく、反応速度は無視できるほど小さい。火花は、一部の分子に、反応するのに十分なエネルギーを与える。反応は発熱的なので、放出されたエネルギーが周りの分子を温め、E ≥ Ea をもつ分子の割合が大きくなって、反応が続く。</p>",
      markscheme: [
        // EN: High activation energy: very few particles have E ≥ Ea at room temperature.
        "活性化エネルギーが高い：室温では、E ≥ Ea をもつ粒子がごくわずかである。",
        // EN: The spark supplies energy so that some collisions have E ≥ Ea.
        "火花がエネルギーを与えるので、一部の衝突が E ≥ Ea をもつ。",
        // EN: Energy released by the exothermic reaction raises the temperature, so more particles have E ≥ Ea and the reaction sustains itself.
        "発熱反応で放出されたエネルギーが温度を上げ、E ≥ Ea の粒子が増えるので、反応が自分で持続する。",
      ],
    },

    // ── r2-2-q041 · short · challenge · SL · Reactivity 2.2.5 · 2 marks
    "r2-2-q041": {
      // EN: <p>A student writes: “A catalyst speeds up a reaction because it gives the particles more energy, so more of them have enough energy to react.” Identify the error and correct it.</p>
      stem: "<p>生徒は「触媒は粒子にもっとエネルギーを与えるので、反応するのに十分なエネルギーをもつ粒子が増え、反応が速くなる」と書いた。誤りを特定し (identify)、訂正しなさい。</p>",
      hints: [
        // EN: What changes the energy of particles? What does a catalyst change instead?
        "粒子のエネルギーを変えるのは何でしょうか。触媒が代わりに変えるのは何でしょうか。",
      ],
      // EN: <p>Only temperature changes the particle energies. The catalyst moves the Ea line, not the curve.</p>
      solution: "<p>粒子のエネルギーを変えるのは、温度だけです。触媒が動かすのは Ea の線であって、曲線ではありません。</p>",
      // EN: <p>A catalyst does not change the energy of the particles (the distribution is the same at the same temperature). It provides an alternative pathway with a lower activation energy, so more of the existing particles have E ≥ Ea(cat).</p>
      answer: "<p>触媒は、粒子のエネルギーを変えない（同じ温度では、分布は同じ）。触媒は、活性化エネルギーのより低い別の経路を与えるので、既にある粒子のうち、E ≥ Ea(cat) をもつものが増える。</p>",
      markscheme: [
        // EN: Error: a catalyst does not increase the (kinetic) energy of the particles / the Maxwell–Boltzmann curve is unchanged.
        "誤り：触媒は粒子の（運動）エネルギーを大きくしない／マクスウェル・ボルツマン曲線は変わらない。",
        // EN: Correction: alternative pathway with lower Ea, so a greater proportion of particles have E ≥ Ea(cat).
        "訂正：Ea のより低い別の経路があるので、E ≥ Ea(cat) の粒子の割合が大きくなる。",
      ],
    },

  }
});
