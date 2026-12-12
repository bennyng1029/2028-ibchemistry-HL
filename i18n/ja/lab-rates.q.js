/* lab-rates — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-rates', {
  questions: {

    // ── lab-rates-q001 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q001": {
      // EN: <p>A student follows the reaction of marble chips with hydrochloric acid with a gas syringe and plots the volume of gas against time. The curve is steep at first and then flattens. Which method gives the rate of reaction at 60 s?</p>
      stem: "<p>ある生徒が、大理石の小片と塩酸の反応を気体用シリンジで追跡し、気体の体積を時間に対してプロットしました。曲線は最初は急で、そのあと平らになります。60 秒での反応速度を求める方法はどれですか。</p>",
      options: [
        // EN: Divide the final volume of gas by the total time taken.
        "気体の最終的な体積を、かかった全体の時間で割る。",
        // EN: Draw a tangent to the curve at 60 s and find its gradient.
        "60 秒での曲線に接線を引き、その傾きを求める。",
        // EN: Divide the volume at 60 s by 60 s.
        "60 秒での体積を 60 秒で割る。",
        // EN: Find the area under the curve between 0 and 60 s.
        "0 秒から 60 秒までの曲線の下の面積を求める。",
      ],
      hints: [
        // EN: The rate is the change in volume per unit time. Which line on a curve has the same gradient as the curve at one point?
        "反応速度は、単位時間あたりの体積の変化です。曲線上のある 1 点で、曲線と同じ傾きをもつ線はどれでしょうか。",
      ],
      // EN: <p>The rate at an instant is the gradient of the tangent to the curve at that time. Dividing a volume by a time gives an average rate over an interval, not the rate at a particular time.</p>
      solution: "<p>ある瞬間の速度は、その時刻での曲線の接線の傾きです。体積を時間で割ると、ある区間の平均の速度が得られるだけで、ある時刻での速度は得られません。</p>",
      misconception: {
        // EN (option A): That gives the average rate over the whole reaction. The rate changes during the reaction, so it is not the rate at 60 s.
        "0": "それは反応全体の平均の速度です。反応速度は反応の途中で変わるので、60 秒での速度ではありません。",
        // EN (option C): That is the average rate over the first 60 s. Because the reaction slows down, it is larger than the rate at 60 s.
        "2": "それは最初の 60 秒の平均の速度です。反応は遅くなっていくので、60 秒での速度より大きくなります。",
        // EN (option D): The area under a volume–time graph has no meaning as a rate. The rate is the gradient.
        "3": "体積と時間のグラフの下の面積は、反応速度としては意味がありません。反応速度は傾きです。",
      },
    },

    // ── lab-rates-q002 · multi · foundation · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q002": {
      // EN: <p>A student uses the “disappearing cross” method to investigate the effect of <strong>temperature</strong> on the rate of the reaction between sodium thiosulfate solution and hydrochloric acid. Which of these must be kept constant? Select all that apply.</p>
      stem: "<p>ある生徒が、「消える × 印」の方法で、チオ硫酸ナトリウム水溶液と塩酸の反応の速度に対する<strong>温度</strong>の影響を調べます。次のうち、一定に保たなければならないものはどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: The volume and concentration of the sodium thiosulfate solution.
        "チオ硫酸ナトリウム水溶液の体積と濃度。",
        // EN: The volume and concentration of the hydrochloric acid added.
        "加える塩酸の体積と濃度。",
        // EN: The temperature of the mixture.
        "混合物の温度。",
        // EN: The same cross, the same flask and the same person judging the end point.
        "同じ × 印、同じフラスコ、終点を判断する同じ人。",
      ],
      hints: [
        // EN: Only the independent variable is changed. Everything else that could affect the time is a controlled variable.
        "変えるのは独立変数だけです。時間に影響しうるほかのものはすべて制御変数です。",
      ],
      // EN: <p>The temperature is changed on purpose. The amounts and concentrations of both solutions, and the cross, flask and observer, must stay the same so that any change in the time is due to the temperature alone.</p>
      solution: "<p>温度は意図して変えます。時間の変化が温度だけによるようにするには、両方の溶液の量と濃度、そして × 印、フラスコ、観察者を同じにしておかなければなりません。</p>",
      misconception: {
        // EN (option C): Temperature is the independent variable here. It is the one thing the student changes on purpose.
        "2": "この実験では、温度が独立変数です。生徒が意図して変える、ただ 1 つのものです。",
      },
    },

    // ── lab-rates-q003 · numeric · foundation · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q003": {
      // EN: <p>On a graph of volume of gas (<span class="unit">cm3</span>) against time (s), a tangent drawn at 40 s passes through the points (10 s, 18 <span class="unit">cm3</span>) and (70 s, 36 <span class="unit">cm3</span>). Calculate the rate of reaction at 40 s in <span class="unit">cm3 s-1</span>.</p>
      stem: "<p>気体の体積 (<span class=\"unit\">cm3</span>) と時間 (s) のグラフで、40 秒で引いた接線は、点 (10 s, 18 <span class=\"unit\">cm3</span>) と (70 s, 36 <span class=\"unit\">cm3</span>) を通ります。40 秒での反応速度を <span class=\"unit\">cm3 s-1</span> で計算しなさい。</p>",
      hints: [
        // EN: Rate = gradient of the tangent = change in volume ÷ change in time.
        "反応速度 = 接線の傾き = 体積の変化 ÷ 時間の変化。",
      ],
      // EN: <div class="worked__math">gradient = (36 − 18) ÷ (70 − 10) = 18 ÷ 60 = 0.300 <span class="unit">cm3 s-1</span></div><p>The rate at 40 s is <strong>0.30 <span class="unit">cm3 s-1</span></strong>.</p>
      solution: "<div class=\"worked__math\">傾き = (36 − 18) ÷ (70 − 10) = 18 ÷ 60 = 0.300 <span class=\"unit\">cm3 s-1</span></div><p>40 秒での反応速度は <strong>0.30 <span class=\"unit\">cm3 s-1</span></strong> です。</p>",
    },

    // ── lab-rates-q004 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q004": {
      // EN: <p>The same mass of calcium carbonate is reacted with excess hydrochloric acid, once as large marble chips and once as a powder. The powder reacts much faster. What is the best explanation?</p>
      stem: "<p>同じ質量の炭酸カルシウムを過剰の塩酸と反応させます。1 回は大きな大理石の小片、もう 1 回は粉末です。粉末のほうがずっと速く反応します。最も適切な説明はどれですか。</p>",
      options: [
        // EN: The activation energy of the reaction is lower for the powder.
        "粉末のほうが、反応の活性化エネルギーが低い。",
        // EN: A greater fraction of the collisions has energy of at least the activation energy.
        "活性化エネルギー以上のエネルギーをもつ衝突の割合が、より大きい。",
        // EN: More particles of calcium carbonate are exposed to the acid, so collisions are more frequent.
        "酸にふれる炭酸カルシウムの粒子が増えるので、衝突がより頻繁になる。",
        // EN: The particles of the powder move faster than the particles in the chips.
        "粉末の粒子のほうが、小片の粒子より速く動いている。",
      ],
      hints: [
        // EN: Which of the factors in collision theory does a larger surface area change: the frequency of collisions, or the fraction that are successful?
        "表面積が大きくなると、衝突理論の 2 つの要因のうち、衝突の頻度と反応につながる割合のどちらが変わるでしょうか。",
      ],
      // EN: <p>Powder has a much larger surface area. More calcium carbonate particles are in contact with the acid, so there are more collisions per second and more successful collisions per second. The activation energy and the fraction of collisions with enough energy are unchanged.</p>
      solution: "<p>粉末は表面積がずっと大きくなります。酸にふれている炭酸カルシウムの粒子が増えるので、1 秒あたりの衝突も、1 秒あたりの反応につながる衝突も増えます。活性化エネルギーと、十分なエネルギーをもつ衝突の割合は変わりません。</p>",
      misconception: {
        // EN (option A): The activation energy depends on the reaction, not on the size of the pieces. Only a catalyst changes it.
        "0": "活性化エネルギーは反応によって決まり、小片の大きさでは決まりません。それを変えるのは触媒だけです。",
        // EN (option B): The fraction of collisions with enough energy depends on the temperature and the activation energy, and neither has changed.
        "1": "十分なエネルギーをもつ衝突の割合は、温度と活性化エネルギーで決まり、どちらも変わっていません。",
        // EN (option D): The temperature, and so the average kinetic energy, is the same. Particles inside a solid do not move around like those in a gas or solution.
        "3": "温度は同じなので、平均の運動エネルギーも同じです。固体の中の粒子は、気体や溶液の粒子のようには動き回りません。",
      },
    },

    // ── lab-rates-q005 · short · exam · SL · Reactivity 2.2.4 · 2 marks
    "lab-rates-q005": {
      // EN: <p>In the reaction of sodium thiosulfate with hydrochloric acid, the cross disappears after 60 s at 20 °C and after 31 s at 30 °C. Explain, using collision theory, why the reaction is faster at the higher temperature.</p>
      stem: "<p>チオ硫酸ナトリウムと塩酸の反応で、× 印は 20 °C では 60 秒後に、30 °C では 31 秒後に消えます。高い温度のほうが反応が速い理由を、衝突理論を使って説明しなさい。</p>",
      hints: [
        // EN: One mark is about the energy of the collisions (activation energy), one is about how many successful collisions happen per second.
        "1 点は衝突のエネルギー（活性化エネルギー）について、もう 1 点は 1 秒あたり反応につながる衝突がいくつ起こるかについてです。",
      ],
      // EN: <p>At the higher temperature the particles have a greater average kinetic energy, so a larger fraction of the collisions has energy of at least the activation energy. Collisions are also a little more frequent. So more collisions per second are successful and the rate is greater.</p>
      answer: "<p>高い温度では粒子の平均の運動エネルギーが大きくなるので、活性化エネルギー以上のエネルギーをもつ衝突の割合が大きくなります。衝突の頻度も少し増えます。そのため、1 秒あたりに反応につながる衝突が増え、反応速度が大きくなります。</p>",
      markscheme: [
        // EN: The particles have more (average) kinetic energy / move faster, so a greater proportion (fraction) of particles or collisions has energy greater than or equal to the activation energy. Do not accept “more particles have enough energy” without “greater proportion”.
        "粒子の（平均の）運動エネルギーが大きい、または粒子が速く動くので、活性化エネルギー以上のエネルギーをもつ粒子または衝突の割合（比率）が大きい。「greater proportion」がなく、「十分なエネルギーをもつ粒子が増える」だけの答えは認めない。",
        // EN: There are more frequent collisions, so more successful collisions per unit time. Accept: more collisions per second that lead to a reaction.
        "衝突がより頻繁になるので、単位時間あたりに反応につながる衝突が増える。認める：1 秒あたりに反応につながる衝突が増える。",
      ],
    },

    // ── lab-rates-q006 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q006": {
      // EN: <p>Two experiments each use 0.250 g of calcium carbonate and 50.0 <span class="unit">cm3</span> of hydrochloric acid at 20 °C. In experiment 1 the acid is 0.50 <span class="unit">mol dm-3</span>. In experiment 2 it is 2.00 <span class="unit">mol dm-3</span>. The acid is in excess in both. Which comparison of the gas syringe results is correct?</p>
      stem: "<p>2 つの実験では、どちらも炭酸カルシウム 0.250 g と、20 °C の塩酸 50.0 <span class=\"unit\">cm3</span> を使います。実験 1 の酸は 0.50 <span class=\"unit\">mol dm-3</span>、実験 2 の酸は 2.00 <span class=\"unit\">mol dm-3</span> です。どちらも酸は過剰です。気体用シリンジの結果の比べ方として、正しいものはどれですか。</p>",
      options: [
        // EN: The final volumes of gas are the same, and the initial rate is greater in experiment 2.
        "気体の最終的な体積は同じで、初速度は実験 2 のほうが大きい。",
        // EN: The final volume is four times greater in experiment 2, and the initial rate is the same.
        "最終的な体積は実験 2 のほうが 4 倍大きく、初速度は同じである。",
        // EN: The final volumes are the same, and the initial rate is the same.
        "最終的な体積は同じで、初速度も同じである。",
        // EN: The final volume is greater in experiment 1, because the reaction takes longer.
        "反応に時間がかかるので、最終的な体積は実験 1 のほうが大きい。",
      ],
      hints: [
        // EN: Which reactant limits the amount of CO₂? Does the concentration of the other reactant change how much CO₂ is made, or only how fast?
        "CO₂ の量を決めるのはどちらの反応物でしょうか。もう一方の反応物の濃度は、CO₂ のできる量を変えるでしょうか、それとも速さだけを変えるでしょうか。",
      ],
      // EN: <p>0.250 g of CaCO<sub>3</sub> is 2.50 mmol and needs 5.0 mmol of HCl. Even 25 mmol (0.50 <span class="unit">mol dm-3</span> in 50.0 <span class="unit">cm3</span>) is in excess, so CaCO<sub>3</sub> limits the CO<sub>2</sub> and the final volumes are equal. The higher concentration gives more frequent collisions, so the initial rate is greater.</p>
      solution: "<p>CaCO<sub>3</sub> 0.250 g は 2.50 mmol で、HCl は 5.0 mmol 必要です。0.50 <span class=\"unit\">mol dm-3</span> の 50.0 <span class=\"unit\">cm3</span> に含まれる 25 mmol でも過剰なので、CO<sub>2</sub> の量を決めるのは CaCO<sub>3</sub> で、最終的な体積は等しくなります。濃度が高いほうが衝突が頻繁になるので、初速度は大きくなります。</p>",
      misconception: {
        // EN (option B): The amount of gas is set by the calcium carbonate, which is the limiting reactant and the same in both. The acid concentration changes the rate, not the final volume.
        "1": "気体の量は炭酸カルシウムで決まります。炭酸カルシウムは制限反応物で、2 つの実験で同じです。酸の濃度が変えるのは反応速度で、最終的な体積ではありません。",
        // EN (option C): A higher concentration means more H⁺ ions in each cm³, so collisions with the solid are more frequent and the initial rate is greater.
        "2": "濃度が高いと、1 cm³ あたりの H⁺ イオンが多くなります。そのため固体との衝突が頻繁になり、初速度は大きくなります。",
        // EN (option D): Both reactions end with the same amount of CaCO₃ used up. A longer time does not produce more gas.
        "3": "どちらの反応も、使われる CaCO₃ の量は同じで終わります。時間が長くかかっても、気体の量は増えません。",
      },
    },

    // ── lab-rates-q007 · numeric · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q007": {
      // EN: <p>A gas syringe is read to ±0.5 <span class="unit">cm3</span>. At 20 s the reading is 12.0 <span class="unit">cm3</span> and at 80 s it is 48.0 <span class="unit">cm3</span>. Calculate the percentage uncertainty in the volume of gas made between 20 s and 80 s.</p>
      stem: "<p>気体用シリンジは ±0.5 <span class=\"unit\">cm3</span> まで読みます。20 秒での読みは 12.0 <span class=\"unit\">cm3</span>、80 秒での読みは 48.0 <span class=\"unit\">cm3</span> です。20 秒から 80 秒の間にできた気体の体積の百分率の不確かさを計算しなさい。</p>",
      hints: [
        // EN: The volume made is a difference of two readings. For a difference, add the absolute uncertainties, then divide by the value.
        "できた体積は 2 つの読みの差です。差の場合は、絶対不確かさを足してから、値で割ります。",
      ],
      // EN: <div class="worked__math">volume made = 48.0 − 12.0 = 36.0 <span class="unit">cm3</span></div><div class="worked__math">absolute uncertainty = 0.5 + 0.5 = ±1.0 <span class="unit">cm3</span></div><div class="worked__math">percentage uncertainty = 1.0 ÷ 36.0 × 100 = 2.78 %</div><p>About <strong>2.8 %</strong>.</p>
      solution: "<div class=\"worked__math\">できた体積 = 48.0 − 12.0 = 36.0 <span class=\"unit\">cm3</span></div><div class=\"worked__math\">絶対不確かさ = 0.5 + 0.5 = ±1.0 <span class=\"unit\">cm3</span></div><div class=\"worked__math\">百分率の不確かさ = 1.0 ÷ 36.0 × 100 = 2.78 %</div><p>約 <strong>2.8 %</strong> です。</p>",
    },

    // ── lab-rates-q008 · numeric · foundation · SL · Reactivity 2.2.1 · 2 marks
    "lab-rates-q008": {
      // EN: <p>0.250 g of calcium carbonate, <span class="chem">CaCO3</span> (<i>M</i> = 100.09 <span class="unit">g mol-1</span>), reacts completely with excess hydrochloric acid: <span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span>. Calculate the volume of carbon dioxide, in <span class="unit">cm3</span>, that should be collected at room temperature. Take the molar volume of a gas as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>炭酸カルシウム <span class=\"chem\">CaCO3</span> (<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>) 0.250 g が、過剰の塩酸と完全に反応します：<span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span>。室温で集まるはずの二酸化炭素の体積を <span class=\"unit\">cm3</span> で計算しなさい。気体のモル体積は 24.0 <span class=\"unit\">dm3 mol-1</span> とします。</p>",
      hints: [
        // EN: Find the amount of CaCO₃ in mol. The mole ratio CaCO₃ : CO₂ is 1 : 1.
        "CaCO₃ の物質量を mol で求めます。物質量の比 CaCO₃ : CO₂ は 1 : 1 です。",
        // EN: Volume in dm³ = n × 24.0. Then convert to cm³.
        "dm³ での体積 = n × 24.0。そのあと cm³ に直します。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaCO<sub>3</sub>) = 0.250 ÷ 100.09 = 2.498 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 2.498 × 10<sup>−3</sup> mol (1 : 1)</div><div class="worked__math"><i>V</i> = 2.498 × 10<sup>−3</sup> × 24.0 = 0.05995 <span class="unit">dm3</span> = 59.95 <span class="unit">cm3</span></div><p>To 3 significant figures: <strong>59.9 <span class="unit">cm3</span></strong>.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CaCO<sub>3</sub>) = 0.250 ÷ 100.09 = 2.498 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 2.498 × 10<sup>−3</sup> mol (1 : 1)</div><div class=\"worked__math\"><i>V</i> = 2.498 × 10<sup>−3</sup> × 24.0 = 0.05995 <span class=\"unit\">dm3</span> = 59.95 <span class=\"unit\">cm3</span></div><p>有効数字 3 桁では：<strong>59.9 <span class=\"unit\">cm3</span></strong> です。</p>",
    },

    // ── lab-rates-q009 · mcq · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q009": {
      // EN: <p>A student reacts 0.250 g of calcium carbonate with excess hydrochloric acid and expects 59.9 <span class="unit">cm3</span> of CO<sub>2</sub>, but the gas syringe finally reads 53 <span class="unit">cm3</span> in each of three repeats. Which explanation best fits this result?</p>
      stem: "<p>ある生徒が、炭酸カルシウム 0.250 g を過剰の塩酸と反応させ、CO<sub>2</sub> が 59.9 <span class=\"unit\">cm3</span> 出ると予想しましたが、3 回くり返しても、気体用シリンジの最終的な読みはどれも 53 <span class=\"unit\">cm3</span> でした。この結果に最もよく合う説明はどれですか。</p>",
      options: [
        // EN: The syringe was read from the side, which is a random error.
        "シリンジを横から読んだ。これは偶然誤差である。",
        // EN: The stopwatch was started late in each run.
        "どの実験でも、ストップウォッチを押すのが遅れた。",
        // EN: The acid concentration was too low, so less CO₂ formed.
        "酸の濃度が低すぎたので、できた CO₂ が少なかった。",
        // EN: Some CO₂ escaped before the bung was fitted and some dissolved in the liquid.
        "ゴム栓をはめる前に CO₂ の一部が逃げ、一部が液体に溶けた。",
      ],
      hints: [
        // EN: The same shortfall in every repeat points to a systematic error. Which of these removes gas from the measurement?
        "くり返しても毎回同じだけ足りないのは、系統誤差を示しています。このうち、測定から気体を取り除くのはどれでしょうか。",
      ],
      // EN: <p>CO<sub>2</sub> that escapes while the bung is being fitted is never collected, and CO<sub>2</sub> is moderately soluble in water, so some stays in the flask. Both make the volume low every time. Repeating the experiment does not remove a systematic error: the method must change (for example, tip in the solid after the bung is on).</p>
      solution: "<p>ゴム栓をはめている間に逃げた CO<sub>2</sub> は集められません。また、CO<sub>2</sub> は水にある程度溶けるので、一部はフラスコの中に残ります。どちらも、毎回体積を小さくします。実験をくり返しても系統誤差はなくなりません。方法を変える必要があります（たとえば、ゴム栓をしてから固体を傾けて入れる）。</p>",
      misconception: {
        // EN (option A): A reading error from the side would scatter the three repeats up and down. All three are low by about the same amount, which suggests a systematic error.
        "0": "横から読んだ読み誤りなら、3 回の結果は上下にばらつきます。3 回とも同じくらい小さいので、系統誤差だと考えられます。",
        // EN (option B): A late start changes the times recorded, not the final volume of gas.
        "1": "始めるのが遅れると、記録される時間は変わりますが、気体の最終的な体積は変わりません。",
        // EN (option C): The acid is in excess, so its concentration does not change how much CO₂ forms. The amount is set by the calcium carbonate.
        "2": "酸は過剰なので、その濃度は CO₂ のできる量を変えません。量を決めるのは炭酸カルシウムです。",
      },
    },

    // ── lab-rates-q010 · numeric · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q010": {
      // EN: <p>In the balance method, the mass of a flask and its contents is 128.50 g at the start and 128.39 g at the end (balance ±0.01 g). The mass lost is 0.11 g. Calculate the percentage uncertainty in the mass lost.</p>
      stem: "<p>電子てんびんを使う方法で、フラスコと中身の質量は、はじめが 128.50 g、終わりが 128.39 g でした（電子てんびん ±0.01 g）。減った質量は 0.11 g です。減った質量の百分率の不確かさを計算しなさい。</p>",
      hints: [
        // EN: The mass lost is a difference of two readings. Add the absolute uncertainties.
        "減った質量は 2 つの読みの差です。絶対不確かさを足します。",
      ],
      // EN: <div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">percentage uncertainty = 0.02 ÷ 0.11 × 100 = 18.2 %</div><p>About <strong>18 %</strong>. This is large because only a small mass is lost, so the gas syringe (or a balance reading to 0.001 g) is a better choice.</p>
      solution: "<div class=\"worked__math\">絶対不確かさ = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">百分率の不確かさ = 0.02 ÷ 0.11 × 100 = 18.2 %</div><p>約 <strong>18 %</strong> です。減る質量がわずかなので、この値は大きくなります。そのため、気体用シリンジ（または 0.001 g まで読める電子てんびん）のほうがよい選択です。</p>",
    },

    // ── lab-rates-q011 · short · challenge · SL · Reactivity 2.2.1 · 2 marks
    "lab-rates-q011": {
      // EN: <p>A student repeats the thiosulfate clock reaction at 50 °C and the cross disappears after 6.2 s. Give one reason why this time is less reliable than one measured at 20 °C, and suggest one improvement that addresses your reason.</p>
      stem: "<p>ある生徒がチオ硫酸塩の時計反応を 50 °C でくり返し、× 印は 6.2 秒後に消えました。この時間が 20 °C で測った時間より信頼しにくい理由を 1 つ挙げ、その理由に対応する改善策を 1 つ提案しなさい。</p>",
      hints: [
        // EN: At short times a fixed error of about 0.5 s is a large percentage. What could you change so the time is longer, or measured automatically?
        "短い時間では、約 0.5 秒の一定の誤差が大きな割合になります。時間が長くなるように、または自動で測れるように、何を変えられるでしょうか。",
      ],
      // EN: <p>Starting and stopping the stopwatch by hand, and judging when the cross vanishes, gives an error of a few tenths of a second, which is a large percentage of a short time. Use a lower concentration of thiosulfate so the time is longer, or use a light sensor and data logger.</p>
      answer: "<p>ストップウォッチを手で押して始めたり止めたりすることと、× 印が消えたときを判断することで、数十分の 1 秒の誤差が生じます。これは短い時間に対しては大きな割合です。チオ硫酸ナトリウムの濃度を下げて時間を長くするか、光センサーとデータロガーを使います。</p>",
      markscheme: [
        // EN: A valid reason, for example: the reaction time of the person (or judging the end point) is a large percentage of a short time; or the mixture cools during the run so the temperature is lower than stated. Accept either, but not just “human error”.
        "妥当な理由。たとえば、人の反応時間（または終点の判断）が短い時間に対して大きな割合になる、または実験中に混合物が冷えて、温度が記した値より低くなる。どちらでも認めるが、「人為的な誤差」だけは認めない。",
        // EN: An improvement that fixes that reason, for example: lower the concentration so that the time is longer; use a light sensor or data logger; insulate the flask, or use the mean of the starting and final temperatures.
        "その理由を直せる改善策。たとえば、濃度を下げて時間を長くする、光センサーまたはデータロガーを使う、フラスコを断熱する、またははじめと終わりの温度の平均を使う。",
      ],
    },

    // ── lab-rates-q012 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "lab-rates-q012": {
      // EN: <p>In a thiosulfate clock experiment the total volume is kept at 50.0 <span class="unit">cm3</span> by adding water, and the rate is taken as 1/<i>t</i>.</p><div class="table-scroll"><table class="data"><caption>Disappearing cross at 20 °C</caption><thead><tr><th scope="col" class="num">Volume of 0.100 mol dm<sup>−3</sup> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> / cm<sup>3</sup></th><th scope="col" class="num">Time, t / s</th></tr></thead><tbody><tr><td class="num">20.0</td><td class="num">150</td></tr><tr><td class="num">40.0</td><td class="num">75</td></tr></tbody></table></div><p>What is the order of reaction with respect to thiosulfate?</p>
      stem: "<p>チオ硫酸塩の時計反応の実験で、水を加えて全体の体積を 50.0 <span class=\"unit\">cm3</span> に保ち、反応速度を 1/<i>t</i> とします。</p><div class=\"table-scroll\"><table class=\"data\"><caption>20 °C での消える × 印</caption><thead><tr><th scope=\"col\" class=\"num\">0.100 mol dm<sup>−3</sup> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> の体積 / cm<sup>3</sup></th><th scope=\"col\" class=\"num\">時間 t / s</th></tr></thead><tbody><tr><td class=\"num\">20.0</td><td class=\"num\">150</td></tr><tr><td class=\"num\">40.0</td><td class=\"num\">75</td></tr></tbody></table></div><p>チオ硫酸塩についての反応次数はどれですか。</p>",
      options: [
        // EN: Zero
        "0 次",
        // EN: Second
        "2 次",
        // EN: First
        "1 次",
        // EN: It cannot be deduced without the balanced equation.
        "つり合った反応式がなければ導けない。",
      ],
      hints: [
        // EN: Doubling the volume doubles the concentration. How many times faster is the reaction if the time halves?
        "体積を 2 倍にすると濃度も 2 倍になります。時間が半分になると、反応は何倍速くなるでしょうか。",
      ],
      // EN: <p>Concentration × 2 (20.0 to 40.0 <span class="unit">cm3</span> in the same total volume). Rate ∝ 1/<i>t</i>, so rate = (1 ÷ 75) ÷ (1 ÷ 150) = 2 times faster. 2<sup><i>n</i></sup> = 2, so <i>n</i> = 1: <strong>first order</strong>.</p>
      solution: "<p>濃度は 2 倍です（全体の体積が同じで、20.0 から 40.0 <span class=\"unit\">cm3</span>）。速度 ∝ 1/<i>t</i> なので、速度 = (1 ÷ 75) ÷ (1 ÷ 150) = 2 倍速くなります。2<sup><i>n</i></sup> = 2 より <i>n</i> = 1：<strong>1 次</strong>です。</p>",
      misconception: {
        // EN (option A): Zero order would mean the rate does not change when the concentration doubles. Here the time halves, so the rate doubles.
        "0": "0 次なら、濃度が 2 倍になっても速度は変わらないはずです。ここでは時間が半分になっているので、速度は 2 倍です。",
        // EN (option B): Second order would give four times the rate when the concentration doubles. The time would fall to a quarter.
        "1": "2 次なら、濃度が 2 倍になると速度は 4 倍になります。時間は 4 分の 1 になるはずです。",
        // EN (option D): Orders are found from experimental data, as here, not from the coefficients in the balanced equation.
        "3": "反応次数は、つり合った反応式の係数からではなく、ここで行ったように実験データから求めます。",
      },
    },

    // ── lab-rates-q013 · numeric · exam · AHL · Reactivity 2.2.13 · 3 marks
    "lab-rates-q013": {
      // EN: <p>A graph of ln(1/<i>t</i>) against 1/<i>T</i> for a clock reaction is a straight line. Two points on the line are (3.10 × 10<sup>−3</sup> <span class="unit">K-1</span>, −2.40) and (3.40 × 10<sup>−3</sup> <span class="unit">K-1</span>, −4.20). Calculate the activation energy, in <span class="unit">kJ mol-1</span>. <i>R</i> = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>時計反応について、ln(1/<i>t</i>) を 1/<i>T</i> に対してプロットしたグラフは直線になります。直線上の 2 点は (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.40) と (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20) です。活性化エネルギーを <span class=\"unit\">kJ mol-1</span> で計算しなさい。<i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span> です。</p>",
      hints: [
        // EN: The gradient of a graph of ln <i>k</i> (or ln(1/<i>t</i>)) against 1/<i>T</i> is −<i>E</i><sub>a</sub>/<i>R</i>.
        "ln <i>k</i>（または ln(1/<i>t</i>)）を 1/<i>T</i> に対してプロットしたグラフの傾きは −<i>E</i><sub>a</sub>/<i>R</i> です。",
        // EN: Gradient = Δy ÷ Δx. Then <i>E</i><sub>a</sub> = −gradient × <i>R</i>, in J mol⁻¹. Divide by 1000.
        "傾き = Δy ÷ Δx。そのあと <i>E</i><sub>a</sub> = −傾き × <i>R</i> で、単位は J mol⁻¹ です。1000 で割ります。",
      ],
      // EN: <div class="worked__math">gradient = (−4.20 − (−2.40)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.80 ÷ 3.0 × 10<sup>−4</sup> = −6.00 × 10<sup>3</sup> K</div><div class="worked__math"><i>E</i><sub>a</sub> = 6.00 × 10<sup>3</sup> × 8.31 = 4.99 × 10<sup>4</sup> <span class="unit">J mol-1</span> = 49.9 <span class="unit">kJ mol-1</span></div><p><strong>49.9 <span class="unit">kJ mol-1</span></strong>. The activation energy is positive.</p>
      solution: "<div class=\"worked__math\">傾き = (−4.20 − (−2.40)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.80 ÷ 3.0 × 10<sup>−4</sup> = −6.00 × 10<sup>3</sup> K</div><div class=\"worked__math\"><i>E</i><sub>a</sub> = 6.00 × 10<sup>3</sup> × 8.31 = 4.99 × 10<sup>4</sup> <span class=\"unit\">J mol-1</span> = 49.9 <span class=\"unit\">kJ mol-1</span></div><p><strong>49.9 <span class=\"unit\">kJ mol-1</span></strong> です。活性化エネルギーは正の値です。</p>",
    },

    // ── lab-rates-q014 · mcq · challenge · AHL · Reactivity 2.2.12 · 1 mark
    "lab-rates-q014": {
      // EN: <p>A student plots ln(1/<i>t</i>) against 1/<i>T</i> for a clock reaction and gets a straight line with a gradient of −6.0 × 10<sup>3</sup> K. Which change to the reaction would make the gradient less steep (a smaller size)?</p>
      stem: "<p>ある生徒が、時計反応について ln(1/<i>t</i>) を 1/<i>T</i> に対してプロットし、傾き −6.0 × 10<sup>3</sup> K の直線を得ました。反応をどのように変えると、傾きが緩やかに（大きさが小さく）なりますか。</p>",
      options: [
        // EN: Adding a catalyst that lowers the activation energy.
        "活性化エネルギーを下げる触媒を加える。",
        // EN: Using a higher concentration of one reactant.
        "反応物の 1 つの濃度を高くする。",
        // EN: Measuring the temperature in °C instead of kelvin.
        "温度をケルビンではなく °C ではかる。",
        // EN: Taking the readings over a wider range of temperature.
        "より広い温度範囲で読みをとる。",
      ],
      hints: [
        // EN: The gradient is −Eₐ/R. Which change alters Eₐ?
        "傾きは −Eₐ/R です。Eₐ を変えるのはどの変更でしょうか。",
      ],
      // EN: <p>The gradient is −<i>E</i><sub>a</sub>/<i>R</i>. Only a change in the activation energy changes the gradient. A catalyst provides a pathway with a lower <i>E</i><sub>a</sub>, so the size of the gradient falls. Changing a concentration shifts the line up or down (the constant term) but not its gradient.</p>
      solution: "<p>傾きは −<i>E</i><sub>a</sub>/<i>R</i> です。傾きを変えるのは、活性化エネルギーの変化だけです。触媒は <i>E</i><sub>a</sub> のより低い反応経路を与えるので、傾きの大きさは小さくなります。濃度を変えると、直線は上下に動きます（定数項）が、傾きは変わりません。</p>",
      misconception: {
        // EN (option B): A higher concentration changes the rate at every temperature by the same factor. It shifts the line up, but the gradient, −Eₐ/R, is unchanged.
        "1": "濃度が高くなると、どの温度でも速度が同じ倍率で変わります。直線は上に動きますが、傾き −Eₐ/R は変わりません。",
        // EN (option C): The Arrhenius equation needs kelvin. Using °C gives a curve, not a line, and does not change the activation energy.
        "2": "アレニウスの式にはケルビンが必要です。°C を使うと直線ではなく曲線になり、活性化エネルギーは変わりません。",
        // EN (option D): A wider range gives a more reliable gradient, but the gradient of the true line is still −Eₐ/R.
        "3": "範囲が広いと傾きは信頼しやすくなりますが、真の直線の傾きは −Eₐ/R のままです。",
      },
    },

  }
});
