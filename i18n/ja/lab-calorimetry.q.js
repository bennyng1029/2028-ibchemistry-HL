/* lab-calorimetry — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-calorimetry', {
  questions: {

    // ── lab-calorimetry-q001 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q001": {
      // EN: <p>In a neutralization experiment, a student records the temperature of the acid in the cup every 30 s for 2.5 min before adding the alkali. What is the main reason for doing this?</p>
      stem: "<p>中和の実験で、ある生徒がアルカリを加える前の 2.5 min のあいだ、カップの中の酸の温度を 30 s ごとに記録します。こうする主な理由は何ですか。</p>",
      options: [
        // EN: To warm the acid so that the reaction is faster.
        "反応が速くなるように酸を温めるため。",
        // EN: To obtain a reliable starting temperature and check that it is steady before the reaction.
        "信頼できる初めの温度を得て、反応の前にそれが安定していることを確かめるため。",
        // EN: To allow the thermometer to be calibrated against the alkali.
        "温度計をアルカリに対して較正できるようにするため。",
        // EN: To measure how quickly the acid loses heat to the cup.
        "酸がカップへ熱を失う速さを測るため。",
      ],
      hints: [
        // EN: Δ<i>T</i> is a final temperature minus a starting temperature. How do you know the starting temperature is reliable?
        "Δ<i>T</i> は、最終の温度から初めの温度を引いたものです。初めの温度が信頼できると、どうしてわかるでしょうか。",
      ],
      // EN: <p>Several steady readings before mixing give a reliable starting temperature (their mean) and show that the temperature is not drifting. Δ<i>T</i> is then the extrapolated temperature minus this value.</p>
      solution: "<p>混ぜる前に安定した読みがいくつもあれば、信頼できる初めの温度（その平均）が得られ、温度が変動していないこともわかります。Δ<i>T</i> は、外挿した温度からこの値を引いたものになります。</p>",
      misconception: {
        // EN (option A): The reaction between a strong acid and a strong base is very fast already. Warming the acid would also make the final temperature higher and spoil Δ<i>T</i>.
        "0": "強酸と強塩基の反応は、もともと非常に速いです。酸を温めると最終の温度も高くなり、Δ<i>T</i> が正しくなくなります。",
        // EN (option C): The readings come from the acid alone and do not calibrate anything. Calibration needs a known fixed point such as ice and water.
        "2": "読みは酸だけのものであり、何も較正しません。較正には、氷と水のような、わかっている定点が必要です。",
        // EN (option D): Before mixing there is almost no temperature difference between the acid and the room, so very little heat is lost. The readings are for the starting temperature.
        "3": "混ぜる前は、酸と室温の差がほとんどないので、失われる熱はごくわずかです。この読みは初めの温度のためのものです。",
      },
    },

    // ── lab-calorimetry-q002 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q002": {
      // EN: <p>25.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> hydrochloric acid is mixed with 25.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> sodium hydroxide solution in an insulated cup. Assume both solutions have a density of 1.00 g cm<sup>-3</sup>. What value of <i>m</i> should be used in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>
      stem: "<p>1.00 mol dm<sup>-3</sup> の塩酸 25.0 cm<sup>3</sup> を、1.00 mol dm<sup>-3</sup> の水酸化ナトリウム水溶液 25.0 cm<sup>3</sup> と、断熱したカップの中で混ぜます。どちらの溶液も密度は 1.00 g cm<sup>-3</sup> とします。<i>Q</i> = <i>mc</i>Δ<i>T</i> の <i>m</i> には、どの値を使うべきですか。</p>",
      options: [
        // EN: 25.0 g, the mass of the acid.
        "25.0 g、酸の質量。",
        // EN: 1.91 g, the mass of the HCl and NaOH that react.
        "1.91 g、反応する HCl と NaOH の質量。",
        // EN: 50.0 g, the mass of the whole solution.
        "50.0 g、溶液全体の質量。",
        // EN: 50.0 g plus the mass of the cup.
        "50.0 g にカップの質量を足した値。",
      ],
      hints: [
        // EN: <i>m</i> is the mass of the liquid whose temperature changes.
        "<i>m</i> は、温度が変わる液体の質量です。",
      ],
      // EN: <p>The solution that is heated has a volume of 25.0 + 25.0 = 50.0 cm<sup>3</sup>, which is 50.0 g at 1.00 g cm<sup>-3</sup>. It is the mass of the whole mixture, not of one reactant and not of the solutes.</p>
      solution: "<p>温められる溶液の体積は 25.0 + 25.0 = 50.0 cm<sup>3</sup> で、1.00 g cm<sup>-3</sup> なので 50.0 g です。これは混合液全体の質量であり、片方の反応物の質量でも、溶けている物質の質量でもありません。</p>",
      misconception: {
        // EN (option A): The energy warms all of the liquid in the cup, including the added alkali. Using only the acid would make <i>Q</i> too small.
        "0": "エネルギーは、加えたアルカリも含めて、カップの中の液体すべてを温めます。酸だけを使うと <i>Q</i> が小さくなりすぎます。",
        // EN (option B): The mass of dissolved chemicals is tiny. The energy warms the water in the solution, so <i>m</i> is the mass of the whole solution.
        "1": "溶けている化学物質の質量はごくわずかです。エネルギーは溶液中の水を温めるので、<i>m</i> は溶液全体の質量です。",
        // EN (option D): In the course, <i>Q</i> = <i>mc</i>Δ<i>T</i> is applied to the solution only. A polystyrene cup absorbs very little energy and its heat capacity is not included.
        "3": "コースでは、<i>Q</i> = <i>mc</i>Δ<i>T</i> は溶液だけに適用します。ポリスチレンのカップが吸収するエネルギーはごくわずかで、その熱容量は含めません。",
      },
    },

    // ── lab-calorimetry-q003 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q003": {
      // EN: <p>A student burns ethanol in a spirit burner under a can of water. Which action is the safest way to put the flame out and handle the apparatus?</p>
      stem: "<p>ある生徒が、水の入った缶の下でアルコールランプのエタノールを燃やしています。炎を消し、器具を扱うのに、いちばん安全な方法はどれですか。</p>",
      options: [
        // EN: Put the cap on the burner, and let the can and water cool before touching them.
        "バーナーにキャップをかぶせ、缶と水が冷めてからさわる。",
        // EN: Blow the flame out, then move the burner away from the can with bare fingers.
        "炎を吹き消し、素手でバーナーを缶から遠ざける。",
        // EN: Pour more ethanol into the burner while it is still alight, to keep the experiment going.
        "実験を続けるために、まだ火がついているバーナーにエタノールを注ぎ足す。",
        // EN: Wet a cloth in ethanol and cover the burner.
        "エタノールでぬらした布をバーナーにかぶせる。",
      ],
      hints: [
        // EN: Alcohols are flammable. How do you stop the fuel burning without adding to the hazard?
        "アルコールは引火性です。危険を増やさずに、燃料が燃えるのを止めるにはどうすればよいでしょうか。",
      ],
      // EN: <p>The flame is put out by putting the cap on the burner, which also stops the fuel evaporating. The can, clamp and water are hot, so they must cool before being handled.</p>
      solution: "<p>炎を消すには、バーナーにキャップをかぶせます。これで燃料の蒸発も止まります。缶、クランプ、水は熱いので、冷めてから扱わなければなりません。</p>",
      misconception: {
        // EN (option B): Blowing can spread burning vapour or scatter the fuel. The burner and the can are also hot. Use the cap, and do not touch hot apparatus.
        "1": "吹くと、燃えている蒸気が広がったり、燃料が飛び散ったりすることがあります。バーナーと缶も熱くなっています。キャップを使い、熱い器具にはさわりません。",
        // EN (option C): Never refill a burner that is alight or hot: the vapour can ignite and the burner can flash back. Put the flame out and let it cool first.
        "2": "火がついている、または熱いバーナーには、決して燃料を補充してはいけません。蒸気に火がつき、バーナーに炎が逆流することがあります。まず消火して、冷まします。",
        // EN (option D): Ethanol is flammable and would add fuel to the fire. Use the cap, or a damp cloth that has no fuel on it.
        "3": "エタノールは引火性で、火に燃料を足すことになります。キャップを使うか、燃料のついていない湿った布を使います。",
      },
    },

    // ── lab-calorimetry-q004 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "lab-calorimetry-q004": {
      // EN: <p>50.0 cm<sup>3</sup> of 2.00 mol dm<sup>-3</sup> hydrochloric acid is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> sodium hydroxide solution in an insulated cup. The corrected temperature rise is 6.7 K. Assume a density of 1.00 g cm<sup>-3</sup> and <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> for the solution. Calculate the enthalpy change of neutralization, in kJ mol<sup>-1</sup>, with its sign.</p>
      stem: "<p>2.00 mol dm<sup>-3</sup> の塩酸 50.0 cm<sup>3</sup> を、1.00 mol dm<sup>-3</sup> の水酸化ナトリウム水溶液 50.0 cm<sup>3</sup> に、断熱したカップの中で加えます。補正した温度上昇は 6.7 K です。溶液の密度は 1.00 g cm<sup>-3</sup>、<i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> とします。中和エンタルピー変化を、符号もつけて kJ mol<sup>-1</sup> で計算しなさい。</p>",
      hints: [
        // EN: Which reactant is limiting? <i>n</i> = <i>c</i> × <i>V</i> for each, and the equation is 1 : 1.
        "制限反応物はどちらでしょうか。それぞれについて <i>n</i> = <i>c</i> × <i>V</i> を求めます。反応式の比は 1 : 1 です。",
        // EN: Δ<i>H</i> = −<i>Q</i> ÷ <i>n</i>, with <i>Q</i> in kJ.
        "Δ<i>H</i> = −<i>Q</i> ÷ <i>n</i> で、<i>Q</i> は kJ にします。",
      ],
      // EN: <div class="worked__math"><i>m</i> = 50.0 + 50.0 = 100.0 g</div><div class="worked__math"><i>Q</i> = 100.0 × 4.18 × 6.7 = 2801 J = 2.801 kJ</div><div class="worked__math"><i>n</i>(HCl) = 2.00 × 0.0500 = 0.100 mol; <i>n</i>(NaOH) = 1.00 × 0.0500 = 0.0500 mol (limiting)</div><div class="worked__math">Δ<i>H</i> = −2.801 ÷ 0.0500 = −56.0 kJ mol<sup>-1</sup></div><p>The negative sign shows the reaction is exothermic. If you used the amount of the acid in excess (0.100 mol) you would get −28.0 kJ mol<sup>-1</sup>, which is wrong.</p>
      solution: "<div class=\"worked__math\"><i>m</i> = 50.0 + 50.0 = 100.0 g</div><div class=\"worked__math\"><i>Q</i> = 100.0 × 4.18 × 6.7 = 2801 J = 2.801 kJ</div><div class=\"worked__math\"><i>n</i>(HCl) = 2.00 × 0.0500 = 0.100 mol; <i>n</i>(NaOH) = 1.00 × 0.0500 = 0.0500 mol (limiting)</div><div class=\"worked__math\">Δ<i>H</i> = −2.801 ÷ 0.0500 = −56.0 kJ mol<sup>-1</sup></div><p>負の符号は、反応が発熱反応であることを示します。過剰な酸の物質量（0.100 mol）を使うと −28.0 kJ mol<sup>-1</sup> になりますが、これは誤りです。</p>",
    },

    // ── lab-calorimetry-q005 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q005": {
      // EN: <p>On a graph of temperature against time for a neutralization, a line of best fit is drawn through the cooling readings and extended back to the time of mixing. What is the purpose of this?</p>
      stem: "<p>中和の温度−時間グラフで、冷却部分の読みを通る最もよく合う直線を引き、混ぜた時刻まで延ばします。この目的は何ですか。</p>",
      options: [
        // EN: To remove random errors from the thermometer readings.
        "温度計の読みの偶然誤差を取り除くため。",
        // EN: To correct for the heat absorbed by the cup.
        "カップが吸収した熱を補正するため。",
        // EN: To find the time at which the reaction finishes.
        "反応が終わる時刻を求めるため。",
        // EN: To estimate the temperature the solution would have reached if no heat had been lost after mixing.
        "混ぜた後に熱が失われなかったとしたら、溶液が達したはずの温度を見積もるため。",
      ],
      hints: [
        // EN: What happens to the temperature of the solution as soon as it is warmer than the room?
        "溶液が室温より温かくなったとたん、温度はどうなるでしょうか。",
      ],
      // EN: <p>The solution starts to lose heat the moment the reaction starts, so the highest reading is lower than the temperature reached by the reaction. Extending the cooling line back to the time of mixing estimates the temperature with no heat loss, and so gives a larger, more accurate Δ<i>T</i>.</p>
      solution: "<p>溶液は、反応が始まった瞬間から熱を失いはじめるので、最高の読みは、反応が達した温度より低くなります。冷却の直線を混ぜた時刻まで延ばすと、熱の損失がない場合の温度が見積もれ、より大きく、より正確な Δ<i>T</i> が得られます。</p>",
      misconception: {
        // EN (option A): A line of best fit does reduce the effect of scatter, but that is not why it is extended back. The extension estimates the temperature at the moment of mixing.
        "0": "最もよく合う直線はばらつきの影響を小さくしますが、直線を後ろへ延ばす理由はそこではありません。延長は、混ぜた瞬間の温度を見積もるためのものです。",
        // EN (option B): Heat absorbed by the cup is not corrected by extrapolation, and is not part of the course. The extension deals with heat lost to the surroundings.
        "1": "カップが吸収した熱は、外挿では補正されず、コースの範囲にも入りません。延長が扱うのは、周囲へ失われた熱です。",
        // EN (option C): A reaction between a strong acid and a strong base is complete almost at once, at the time of mixing. The time at which the line meets the mixing time is not the end of the reaction.
        "2": "強酸と強塩基の反応は、混ぜた時点でほぼすぐに完了します。直線が混ぜた時刻と交わる時刻は、反応の終わりではありません。",
      },
    },

    // ── lab-calorimetry-q006 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q006": {
      // EN: <p>A solution is steady at 19.8 °C until two reagents are mixed at 3.0 min. After mixing, the temperature reaches a maximum and then falls in a straight line. The readings are 26.1 °C at 5.0 min, 25.8 °C at 6.0 min and 25.5 °C at 7.0 min. Extrapolate the cooling line back to 3.0 min and find the corrected temperature change, in K.</p>
      stem: "<p>溶液は、3.0 min に 2 つの試薬を混ぜるまで、19.8 °C で安定しています。混ぜた後、温度は最大に達し、そのあと直線的に下がります。読みは、5.0 min で 26.1 °C、6.0 min で 25.8 °C、7.0 min で 25.5 °C です。冷却の直線を 3.0 min まで外挿して、補正した温度変化を K で求めなさい。</p>",
      hints: [
        // EN: The line falls by the same amount every minute. How much?
        "直線は、1 分ごとに同じだけ下がっています。いくらでしょうか。",
        // EN: Go back from 5.0 min to 3.0 min: 2 minutes of cooling to add back.
        "5.0 min から 3.0 min まで戻ります。冷却の 2 分間分を足し戻します。",
      ],
      // EN: <div class="worked__math">fall per minute = 26.1 − 25.8 = 0.3 °C</div><div class="worked__math"><i>T</i> at 3.0 min = 26.1 + 2 × 0.3 = 26.7 °C</div><div class="worked__math">Δ<i>T</i> = 26.7 − 19.8 = 6.9 K</div><p>The highest reading alone would give a smaller Δ<i>T</i>, because it does not allow for the heat lost before the maximum.</p>
      solution: "<div class=\"worked__math\">fall per minute = 26.1 − 25.8 = 0.3 °C</div><div class=\"worked__math\"><i>T</i> at 3.0 min = 26.1 + 2 × 0.3 = 26.7 °C</div><div class=\"worked__math\">Δ<i>T</i> = 26.7 − 19.8 = 6.9 K</div><p>最高の読みだけを使うと、最大になる前に失われた熱が考慮されないので、Δ<i>T</i> は小さくなってしまいます。</p>",
    },

    // ── lab-calorimetry-q007 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q007": {
      // EN: <p>A student burns ethanol in a spirit burner to heat water in a can, and calculates an enthalpy change of combustion of −690 kJ mol<sup>-1</sup>. The textbook value is −1367 kJ mol<sup>-1</sup>. Which is the main reason for the large difference?</p>
      stem: "<p>ある生徒が、アルコールランプでエタノールを燃やして缶の水を温め、燃焼エンタルピー変化を −690 kJ mol<sup>-1</sup> と計算しました。教科書の値は −1367 kJ mol<sup>-1</sup> です。この大きな差の主な理由はどれですか。</p>",
      options: [
        // EN: The ethanol was not all used up, so the amount burned was too large.
        "エタノールがすべて使われなかったので、燃えた量が大きくなりすぎた。",
        // EN: Most of the energy released by the flame heated the air and the apparatus instead of the water, so Δ<i>T</i> was too small.
        "炎が放出したエネルギーの大部分が、水ではなく空気と器具を温めたので、Δ<i>T</i> が小さくなりすぎた。",
        // EN: The combustion of ethanol is less exothermic at lower temperatures.
        "エタノールの燃焼は、低い温度では発熱が小さくなる。",
        // EN: The water absorbed energy to change state, so its temperature did not rise as much.
        "水が状態変化にエネルギーを吸収したので、温度があまり上がらなかった。",
      ],
      hints: [
        // EN: In an open spirit burner, where does the energy go besides the water?
        "ふたのないアルコールランプでは、エネルギーは水のほかにどこへ行くでしょうか。",
      ],
      // EN: <p>Only a fraction of the energy from the flame reaches the water in the can. The rest warms the air and the burner and can, and is lost. Δ<i>T</i> is too small, so <i>Q</i> and |Δ<sub>c</sub><i>H</i>| are too small. Incomplete combustion and evaporation of fuel also contribute, but the heat lost to the air is the main cause.</p>
      solution: "<p>炎のエネルギーのうち、缶の水に届くのは一部だけです。残りは空気、バーナー、缶を温め、失われます。Δ<i>T</i> が小さくなりすぎるので、<i>Q</i> と |Δ<sub>c</sub><i>H</i>| も小さくなりすぎます。不完全燃焼や燃料の蒸発も影響しますが、主な原因は空気への熱の損失です。</p>",
      misconception: {
        // EN (option A): The amount burned comes from the loss in mass of the burner, so it is measured. An unburnt remainder does not explain a result that is about half the true value.
        "0": "燃えた量は、バーナーの質量の減少から求めるので、測定されています。燃え残りがあっても、真の値の約半分という結果は説明できません。",
        // EN (option C): The textbook value is for standard conditions and the difference in Δ<i>H</i> between room temperature and flame temperature is small. It cannot explain a 50 % error.
        "2": "教科書の値は標準状態のものであり、室温と炎の温度での Δ<i>H</i> の差は小さいです。50 % の誤差は、それでは説明できません。",
        // EN (option D): The water in the can stays liquid at about 20–50 °C: there is no change of state, so no energy is used that way.
        "3": "缶の水は、約 20〜50 °C では液体のままです。状態変化はないので、そのためにエネルギーが使われることはありません。",
      },
    },

    // ── lab-calorimetry-q008 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "lab-calorimetry-q008": {
      // EN: <p>A spirit burner containing propan-1-ol, <span class="chem">C3H7OH</span> (<i>M</i> = 60.11 g mol<sup>-1</sup>), heats 200.0 g of water. The corrected temperature rise of the water is 11.5 K. The mass of the burner and fuel falls by 0.78 g. Calculate the enthalpy change of combustion of propan-1-ol, in kJ mol<sup>-1</sup>, with its sign. Use <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>.</p>
      stem: "<p>propan-1-ol <span class=\"chem\">C3H7OH</span>（<i>M</i> = 60.11 g mol<sup>-1</sup>）を入れたアルコールランプで、200.0 g の水を温めます。水の補正した温度上昇は 11.5 K です。バーナーと燃料を合わせた質量は 0.78 g 減りました。propan-1-ol の燃焼エンタルピー変化を、符号もつけて kJ mol<sup>-1</sup> で計算しなさい。<i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> を使います。</p>",
      hints: [
        // EN: <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i> is the mass of water, not of the fuel.
        "<i>Q</i> = <i>mc</i>Δ<i>T</i> の <i>m</i> は水の質量で、燃料の質量ではありません。",
        // EN: <i>n</i> is the mass of fuel burned divided by its molar mass.
        "<i>n</i> は、燃えた燃料の質量をそのモル質量で割ったものです。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 200.0 × 4.18 × 11.5 = 9614 J = 9.614 kJ</div><div class="worked__math"><i>n</i> = 0.78 ÷ 60.11 = 0.01298 mol</div><div class="worked__math">Δ<sub>c</sub><i>H</i> = −9.614 ÷ 0.01298 = −741 kJ mol<sup>-1</sup></div><p>This is only about 37 % of the textbook value (−2021 kJ mol<sup>-1</sup>), which is typical of a spirit burner because of heat loss.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = 200.0 × 4.18 × 11.5 = 9614 J = 9.614 kJ</div><div class=\"worked__math\"><i>n</i> = 0.78 ÷ 60.11 = 0.01298 mol</div><div class=\"worked__math\">Δ<sub>c</sub><i>H</i> = −9.614 ÷ 0.01298 = −741 kJ mol<sup>-1</sup></div><p>これは教科書の値（−2021 kJ mol<sup>-1</sup>）の約 37 % にすぎません。熱の損失のため、アルコールランプではこうなるのがふつうです。</p>",
    },

    // ── lab-calorimetry-q009 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q009": {
      // EN: <p>Spirit-burner experiments give enthalpy changes of combustion of alcohols that are much smaller in size than the literature values. State <strong>two</strong> different reasons for this, and for each say how it affects the calculated value.</p>
      stem: "<p>アルコールランプを使った実験では、アルコールの燃焼エンタルピー変化が、文献値よりずっと小さい大きさになります。この理由を<strong>2 つ</strong>、異なるものを挙げ、それぞれが計算値にどう影響するかを述べなさい。</p>",
      hints: [
        // EN: Think about where the energy from the flame can go other than into the water, and about whether the fuel burns completely.
        "炎のエネルギーが水以外に行く先はどこか、また燃料が完全に燃えるかどうかを考えましょう。",
      ],
      // EN: <p>Heat is lost to the surroundings (the air, the apparatus), so not all the energy reaches the water: Δ<i>T</i> and |Δ<i>H</i>| are too small. Also, the combustion is incomplete (soot forms), so less energy is released per mole of fuel: |Δ<i>H</i>| is too small. (Evaporation of fuel making the mass loss too big, or the water formed leaving as vapour, are also accepted.)</p>
      answer: "<p>熱が周囲（空気、器具）へ失われるので、エネルギーのすべてが水に届きません。Δ<i>T</i> と |Δ<i>H</i>| が小さくなりすぎます。また、燃焼が不完全（すすができる）なので、燃料 1 モルあたりに放出されるエネルギーが少なくなり、|Δ<i>H</i>| が小さくなりすぎます。（燃料が蒸発して質量の減少が大きくなりすぎること、生成した水が蒸気として出ていくことも認められます。）</p>",
      markscheme: [
        // EN: Heat loss to the surroundings / not all the energy from the flame heats the water, so Δ<i>T</i> (and the calculated |Δ<i>H</i>|) is too small.
        "周囲への熱の損失。炎のエネルギーのすべてが水を温めるわけではないので、Δ<i>T</i>（と計算した |Δ<i>H</i>|）が小さくなりすぎる。",
        // EN: A second, different reason with its effect: incomplete combustion (less energy per mole); fuel evaporating (n too big); heat absorbed by the can; water formed as vapour not liquid. Do not accept “human error” or “inaccurate apparatus”.
        "2 つ目の、異なる理由とその影響：不完全燃焼（1 モルあたりのエネルギーが少ない）、燃料の蒸発（n が大きすぎる）、缶が吸収した熱、生成した水が液体でなく蒸気であること。「人為的ミス」や「不正確な器具」は認めない。",
      ],
    },

    // ── lab-calorimetry-q010 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q010": {
      // EN: <p>A thermometer is read to ±0.5 °C. The starting temperature of a solution is 21.0 °C and the extrapolated final temperature is 28.0 °C. Calculate the percentage uncertainty in the temperature change.</p>
      stem: "<p>温度計は ±0.5 °C まで読みます。溶液の初めの温度は 21.0 °C、外挿した最終の温度は 28.0 °C です。温度変化の百分率の不確かさを計算しなさい。</p>",
      hints: [
        // EN: Δ<i>T</i> is a difference, so add the absolute uncertainties of the two readings.
        "Δ<i>T</i> は差なので、2 つの読みの絶対不確かさを足します。",
        // EN: Percentage uncertainty = absolute uncertainty ÷ Δ<i>T</i> × 100.
        "百分率の不確かさ = 絶対不確かさ ÷ Δ<i>T</i> × 100 です。",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 28.0 − 21.0 = 7.0 K</div><div class="worked__math">absolute uncertainty = 0.5 + 0.5 = ±1.0 K</div><div class="worked__math">% uncertainty = 1.0 ÷ 7.0 × 100 = 14 %</div><p>A temperature rise of only 7 K with a ±0.5 °C thermometer gives a large percentage uncertainty. A digital probe (±0.1 °C) would reduce it to 2.9 %.</p>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 28.0 − 21.0 = 7.0 K</div><div class=\"worked__math\">absolute uncertainty = 0.5 + 0.5 = ±1.0 K</div><div class=\"worked__math\">% uncertainty = 1.0 ÷ 7.0 × 100 = 14 %</div><p>温度上昇がわずか 7 K しかないと、±0.5 °C の温度計では百分率の不確かさが大きくなります。デジタルプローブ（±0.1 °C）なら、2.9 % に減らせます。</p>",
    },

    // ── lab-calorimetry-q011 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q011": {
      // EN: <p>A student finds an enthalpy change of neutralization of −54.0 kJ mol<sup>-1</sup> with an overall uncertainty of ±4.5 kJ mol<sup>-1</sup>. The textbook value is −57 kJ mol<sup>-1</sup>. Which conclusion is best supported by these data?</p>
      stem: "<p>ある生徒が、中和エンタルピー変化を −54.0 kJ mol<sup>-1</sup>、全体の不確かさを ±4.5 kJ mol<sup>-1</sup> と求めました。教科書の値は −57 kJ mol<sup>-1</sup> です。このデータからいちばんよく裏づけられる結論はどれですか。</p>",
      options: [
        // EN: The result is wrong, because it is not equal to −57 kJ mol<sup>-1</sup>.
        "結果は −57 kJ mol<sup>-1</sup> に等しくないので、誤りである。",
        // EN: The result must be affected by heat loss, because it is less negative than the textbook value.
        "教科書の値より負の値が小さいので、結果は熱の損失の影響を受けているはずである。",
        // EN: The textbook value lies within the range −58.5 to −49.5 kJ mol<sup>-1</sup>, so the result agrees with it within the uncertainty.
        "教科書の値は −58.5 から −49.5 kJ mol<sup>-1</sup> の範囲内にあるので、結果は不確かさの範囲内で一致している。",
        // EN: The result is precise because the uncertainty is small.
        "不確かさが小さいので、結果は精度が高い。",
      ],
      hints: [
        // EN: Write the range of the result: value ± uncertainty. Is the textbook value inside it?
        "結果の範囲を、値 ± 不確かさで書きましょう。教科書の値はその中に入っているでしょうか。",
      ],
      // EN: <div class="worked__math">range: −54.0 ± 4.5 = −58.5 to −49.5 kJ mol<sup>-1</sup></div><div class="worked__math">percentage error = 3.0 ÷ 57 × 100 = 5.3 %; percentage uncertainty = 4.5 ÷ 54.0 × 100 = 8.3 %</div><p>The percentage error is smaller than the percentage uncertainty, so the result agrees with the textbook value within its uncertainty. A systematic error cannot be ruled out, but there is no evidence for one.</p>
      solution: "<div class=\"worked__math\">range: −54.0 ± 4.5 = −58.5 to −49.5 kJ mol<sup>-1</sup></div><div class=\"worked__math\">percentage error = 3.0 ÷ 57 × 100 = 5.3 %; percentage uncertainty = 4.5 ÷ 54.0 × 100 = 8.3 %</div><p>百分率誤差は百分率の不確かさより小さいので、結果は不確かさの範囲内で教科書の値と一致します。系統誤差の可能性を否定はできませんが、それを示す証拠はありません。</p>",
      misconception: {
        // EN (option A): No experimental value is exactly equal to the literature value. The question is whether the difference is bigger than the uncertainty. Here the difference is 3.0 and the uncertainty is 4.5.
        "0": "実験値が文献値とぴったり等しくなることはありません。問題は、その差が不確かさより大きいかどうかです。ここでは差が 3.0 で、不確かさは 4.5 です。",
        // EN (option B): Heat loss is likely, but these data cannot prove it: the difference (3.0 kJ mol<sup>-1</sup>) is smaller than the uncertainty (4.5), so random error could explain it.
        "1": "熱の損失はありそうですが、このデータからは証明できません。差（3.0 kJ mol<sup>-1</sup>）が不確かさ（4.5）より小さいので、偶然誤差で説明できてしまいます。",
        // EN (option D): An uncertainty of ±4.5 kJ mol<sup>-1</sup> (8 %) is not small. And precision describes how close repeated results are, not how close they are to the true value.
        "3": "±4.5 kJ mol<sup>-1</sup>（8 %）の不確かさは、小さくありません。また、精度（precision）は、くり返した結果がどれだけ近いかを表すもので、真の値にどれだけ近いかではありません。",
      },
    },

    // ── lab-calorimetry-q012 · multi · challenge · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q012": {
      // EN: <p>A neutralization experiment gives a value of Δ<i>H</i> that is less exothermic than expected, because of heat loss. Which <strong>two</strong> changes would reduce the effect of heat loss on the result? Select both.</p>
      stem: "<p>中和の実験で、熱の損失のために、予想より発熱が小さい Δ<i>H</i> が得られました。熱の損失が結果に与える影響を小さくする変更を、次から<strong>2 つ</strong>選びなさい。両方選んでください。</p>",
      options: [
        // EN: Put a lid on the polystyrene cup.
        "ポリスチレンカップにふたをする。",
        // EN: Extrapolate the cooling line on the temperature–time graph back to the time of mixing.
        "温度−時間グラフの冷却の直線を、混ぜた時刻まで外挿する。",
        // EN: Repeat the experiment three times and calculate the mean of Δ<i>H</i>.
        "実験を 3 回くり返して、Δ<i>H</i> の平均を計算する。",
        // EN: Use a glass thermometer with 0.2 °C divisions.
        "0.2 °C 目盛りのガラス温度計を使う。",
      ],
      hints: [
        // EN: Heat loss is a systematic error. Which changes reduce the loss itself, or correct for it?
        "熱の損失は系統誤差です。損失そのものを減らす、または損失を補正する変更はどれでしょうか。",
      ],
      // EN: <p>A lid reduces the heat lost by evaporation and convection, so there is less loss. Extrapolating the cooling line to the time of mixing corrects the temperature for the heat already lost. Repeating the experiment reduces random error, and a finer thermometer reduces the uncertainty in each reading, but neither deals with heat loss.</p>
      solution: "<p>ふたをすると、蒸発と対流による熱の損失が減るので、損失そのものが少なくなります。冷却の直線を混ぜた時刻まで外挿すると、すでに失われた熱の分だけ温度が補正されます。実験をくり返すと偶然誤差が小さくなり、目盛りの細かい温度計は各読みの不確かさを小さくしますが、どちらも熱の損失には対処しません。</p>",
      misconception: {
        // EN (option C): Heat loss pushes every run the same way (a systematic error). The mean of several runs has just as much heat loss as each run.
        "2": "熱の損失は、どの回の結果も同じ向きにずらします（系統誤差）。何回かの平均にも、1 回ごとと同じだけの熱の損失があります。",
        // EN (option D): Finer divisions reduce the uncertainty of each reading, but the solution still loses heat and every Δ<i>T</i> is still too small.
        "3": "目盛りが細かくなると、各読みの不確かさは小さくなりますが、溶液はやはり熱を失い、どの Δ<i>T</i> もやはり小さすぎます。",
      },
    },

    // ── lab-calorimetry-q013 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q013": {
      // EN: <p>A student compares the enthalpy changes of combustion of methanol, ethanol and propan-1-ol using the same spirit burner, can and balance. Which quantity must be kept the same for a fair comparison?</p>
      stem: "<p>ある生徒が、同じアルコールランプ、缶、天びんを使って、methanol、ethanol、propan-1-ol の燃焼エンタルピー変化を比べます。公平に比べるには、どの量を同じにしなければなりませんか。</p>",
      options: [
        // EN: The mass of water in the can and the distance between the flame and the can.
        "缶の水の質量と、炎から缶までの距離。",
        // EN: The mass of fuel burned in each experiment.
        "それぞれの実験で燃やした燃料の質量。",
        // EN: The final temperature of the water.
        "水の最終の温度。",
        // EN: The molar mass of the fuel.
        "燃料のモル質量。",
      ],
      hints: [
        // EN: A controlled variable is something that could change the result if it were different but is not being studied.
        "制御変数とは、異なると結果が変わりうるが、調べる対象ではない量のことです。",
      ],
      // EN: <p>The mass of water and the flame-to-can distance both affect the temperature rise and the heat lost, so they must be controlled. The mass of fuel burned and the final temperature are measured results, and the molar mass is a property of the fuel.</p>
      solution: "<p>水の質量と、炎から缶までの距離は、どちらも温度上昇と熱の損失に影響するので、制御しなければなりません。燃やした燃料の質量と最終の温度は測定される結果であり、モル質量は燃料の性質です。</p>",
      misconception: {
        // EN (option B): The mass burned depends on the fuel and the time. It is measured, and is used to find <i>n</i>. It does not need to be the same: ΔH is per mole.
        "1": "燃えた質量は、燃料と時間によって決まります。これは測定する量で、<i>n</i> を求めるのに使います。ΔH は 1 モルあたりの値なので、同じにする必要はありません。",
        // EN (option C): The final temperature is the dependent variable, not a control. It is measured.
        "2": "最終の温度は従属変数であって、制御変数ではありません。測定する量です。",
        // EN (option D): The molar mass is a property of the fuel, so it is different for each alcohol. It cannot be controlled.
        "3": "モル質量は燃料の性質なので、アルコールごとに違います。制御することはできません。",
      },
    },

    // ── lab-calorimetry-q014 · short · challenge · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q014": {
      // EN: <p>A student repeats a neutralization experiment in an open glass beaker instead of a polystyrene cup with a lid. Predict the effect on the temperature rise and on the calculated value of Δ<i>H</i>, and explain your prediction.</p>
      stem: "<p>ある生徒が、ふたつきのポリスチレンカップの代わりに、ふたのないガラスのビーカーで中和の実験をくり返します。温度上昇と、計算される Δ<i>H</i> の値への影響を予測しなさい (predict)。また、その予測を説明しなさい (explain)。</p>",
      hints: [
        // EN: What does a poorer insulator do to Δ<i>T</i>? Then what does a smaller Δ<i>T</i> do to <i>Q</i> and Δ<i>H</i>?
        "断熱性の悪い容器は Δ<i>T</i> をどうするでしょうか。そして、Δ<i>T</i> が小さくなると、<i>Q</i> と Δ<i>H</i> はどうなるでしょうか。",
      ],
      // EN: <p>The temperature rise is smaller, because more energy is lost from the open glass beaker to the surroundings (glass conducts heat better than polystyrene, and the open top loses heat by evaporation and convection), and the glass also absorbs some energy. The calculated Δ<i>H</i> is therefore less exothermic (smaller in size, less negative) than before.</p>
      answer: "<p>温度上昇は小さくなります。ふたのないガラスのビーカーからは、より多くのエネルギーが周囲へ失われるからです（ガラスはポリスチレンより熱をよく伝え、開いた上面からは蒸発と対流で熱が失われます）。また、ガラスもエネルギーを少し吸収します。そのため、計算される Δ<i>H</i> は、前より発熱が小さく（大きさが小さく、負の値が小さく）なります。</p>",
      markscheme: [
        // EN: The temperature rise (Δ<i>T</i>) is smaller / the maximum temperature is lower, because more heat is lost to the surroundings (glass is a poorer insulator, open top). Accept: the beaker absorbs some energy.
        "温度上昇（Δ<i>T</i>）が小さい / 最高温度が低い。周囲へより多くの熱が失われるため（ガラスは断熱性が悪い、上面が開いている）。「ビーカーがエネルギーを少し吸収する」も認める。",
        // EN: The calculated Δ<i>H</i> is less exothermic / less negative / smaller in magnitude, because <i>Q</i> = <i>mc</i>Δ<i>T</i> is smaller while <i>n</i> is unchanged.
        "計算される Δ<i>H</i> は、発熱が小さい / 負の値が小さい / 大きさが小さい。<i>n</i> が変わらないまま、<i>Q</i> = <i>mc</i>Δ<i>T</i> が小さくなるため。",
      ],
    },

  }
});
