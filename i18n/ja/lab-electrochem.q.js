/* lab-electrochem — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-electrochem', {
  questions: {

    // ── lab-electrochem-q001 · mcq · foundation · SL · Reactivity 3.2.6 · 1 mark
    "lab-electrochem-q001": {
      // EN: <p>In a voltaic cell, a salt bridge joins the two half-cells. What is its main function?</p>
      stem: "<p>ボルタ電池では、塩橋が 2 つの半電池をつないでいます。塩橋の主なはたらきは何ですか。</p>",
      options: [
        // EN: It lets electrons travel from one half-cell to the other.
        "電子が一方の半電池から他方の半電池へ移動できるようにする。",
        // EN: It lets ions move between the half-cells, so that charge does not build up and the circuit is complete.
        "イオンが半電池の間を移動できるようにして、電荷がたまらないようにし、回路をつなぐ。",
        // EN: It supplies the electrons that flow round the circuit.
        "回路を流れる電子を供給する。",
        // EN: It increases the voltage of the cell.
        "電池の電圧を大きくする。",
      ],
      hints: [
        // EN: What carries the charge through the solutions, and what would happen to the charge in each beaker without a bridge?
        "溶液の中で電荷を運ぶのは何でしょうか。また、塩橋がなければ、それぞれのビーカーの電荷はどうなるでしょうか。",
      ],
      // EN: <p>Electrons flow through the external wire. Ions flow through the salt bridge: anions towards the anode half-cell and cations towards the cathode half-cell. This stops positive charge building up around the anode and negative charge around the cathode, so the reaction can continue.</p>
      solution: "<p>電子は外部の導線の中を流れます。イオンは塩橋の中を流れます。陰イオンはアノード側の半電池へ、陽イオンはカソード側の半電池へ向かいます。これにより、アノードのまわりに正の電荷が、カソードのまわりに負の電荷がたまるのを防ぐので、反応が続けられます。</p>",
      misconception: {
        // EN (option A): Electrons move only in the metal wire. In the solutions and the salt bridge, the charge is carried by ions.
        "0": "電子が動くのは金属の導線の中だけです。溶液と塩橋の中では、イオンが電荷を運びます。",
        // EN (option C): The electrons come from the metal that is oxidized at the anode, not from the salt bridge.
        "2": "電子は、アノードで酸化される金属から出てきます。塩橋から出てくるのではありません。",
        // EN (option D): The salt bridge completes the circuit. The voltage is set by the two half-cells, not by the bridge.
        "3": "塩橋は回路をつなぎます。電圧を決めるのは 2 つの半電池で、塩橋ではありません。",
      },
    },

    // ── lab-electrochem-q002 · mcq · foundation · SL · Reactivity 3.2.5, 3.2.6 · 1 mark
    "lab-electrochem-q002": {
      // EN: <p>A voltaic cell is made from zinc in <span class="chem">Zn^2+(aq)</span> and copper in <span class="chem">Cu^2+(aq)</span>, joined by a salt bridge and a wire through a voltmeter. Zinc is more reactive than copper. Which statement is correct?</p>
      stem: "<p>亜鉛を <span class=\"chem\">Zn^2+(aq)</span> に、銅を <span class=\"chem\">Cu^2+(aq)</span> に入れ、塩橋と、電圧計を通る導線でつないで、ボルタ電池をつくります。亜鉛は銅より反応性が高いです。正しい記述はどれですか。</p>",
      options: [
        // EN: Copper is the anode, and it is the negative electrode.
        "銅がアノードで、負の電極である。",
        // EN: Electrons flow through the salt bridge from the copper half-cell to the zinc half-cell.
        "電子は、塩橋の中を銅の半電池から亜鉛の半電池へ流れる。",
        // EN: Zinc is the cathode, where zinc ions are reduced.
        "亜鉛がカソードで、亜鉛イオンが還元される。",
        // EN: Electrons flow through the wire from the zinc electrode to the copper electrode.
        "電子は、導線の中を亜鉛の電極から銅の電極へ流れる。",
      ],
      hints: [
        // EN: Oxidation happens at the anode. Which metal is oxidized?
        "酸化はアノードで起こります。酸化されるのはどちらの金属でしょうか。",
      ],
      // EN: <p>Zinc is oxidized: <span class="chem">Zn(s) -> Zn^2+(aq) + 2e-</span>, so zinc is the anode (negative electrode). The electrons travel through the external wire to the copper, where <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>, so copper is the cathode (positive electrode).</p>
      solution: "<p>亜鉛が酸化されます：<span class=\"chem\">Zn(s) -> Zn^2+(aq) + 2e-</span>。したがって、亜鉛がアノード（負の電極）です。電子は外部の導線を通って銅へ移動し、銅では <span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span> が起こるので、銅がカソード（正の電極）です。</p>",
      misconception: {
        // EN (option A): The more reactive metal, zinc, is oxidized, so zinc is the anode. Copper ions are reduced at the copper cathode.
        "0": "反応性の高い金属である亜鉛が酸化されるので、亜鉛がアノードです。銅イオンは、銅のカソードで還元されます。",
        // EN (option B): Electrons never enter the salt bridge. They go through the wire, and ions move in the bridge.
        "1": "電子が塩橋に入ることはありません。電子は導線を通り、塩橋の中ではイオンが動きます。",
        // EN (option C): Reduction takes place at the cathode, but it is copper(II) ions that are reduced here. Zinc metal is oxidized at the anode.
        "2": "還元はカソードで起こりますが、ここで還元されるのは銅(II)イオンです。金属の亜鉛は、アノードで酸化されます。",
      },
    },

    // ── lab-electrochem-q003 · mcq · exam · SL · Reactivity 3.2.3, 3.2.6 · 1 mark
    "lab-electrochem-q003": {
      // EN: <p>A student builds two cells with 1.0 mol dm<sup>−3</sup> solutions and a salt bridge. In each, the red (+) lead of a digital voltmeter is connected to the first metal named. The voltmeter reads positive when the red lead is on the positive electrode.</p><div class="table-scroll"><table class="data"><caption>Voltmeter readings</caption><thead><tr><th scope="col">Red lead on / black lead on</th><th scope="col" class="num">Reading / V</th></tr></thead><tbody><tr><td>Cu / Fe</td><td class="num">+0.78</td></tr><tr><td>Fe / Zn</td><td class="num">+0.31</td></tr></tbody></table></div><p>Which row gives the three metals in order of decreasing reactivity?</p>
      stem: "<p>1.0 mol dm<sup>−3</sup> の溶液と塩橋を使って、2 つの電池をつくりました。どちらの電池でも、デジタル電圧計の赤 (+) のリード線は、最初に書かれた金属につないであります。電圧計は、赤のリード線が正極についているときに正の値を示します。</p><div class=\"table-scroll\"><table class=\"data\"><caption>電圧計の読み</caption><thead><tr><th scope=\"col\">赤のリード線 / 黒のリード線</th><th scope=\"col\" class=\"num\">読み / V</th></tr></thead><tbody><tr><td>Cu / Fe</td><td class=\"num\">+0.78</td></tr><tr><td>Fe / Zn</td><td class=\"num\">+0.31</td></tr></tbody></table></div><p>3 つの金属を、反応性が高いものから順に並べたのはどれですか。</p>",
      options: [
        // EN: Zn, Fe, Cu
        "Zn、Fe、Cu",
        // EN: Cu, Fe, Zn
        "Cu、Fe、Zn",
        // EN: Fe, Zn, Cu
        "Fe、Zn、Cu",
        // EN: Zn, Cu, Fe
        "Zn、Cu、Fe",
      ],
      hints: [
        // EN: A positive reading means the lead on the first metal is on the positive electrode (the cathode). The more reactive metal is the negative electrode (the anode).
        "読みが正なら、最初の金属につないだリード線は、正極（カソード）についています。反応性が高い金属は、負極（アノード）です。",
      ],
      // EN: <p>Cell 1: copper is positive (cathode), so iron is the anode: Fe is more reactive than Cu. Cell 2: iron is positive (cathode), so zinc is the anode: Zn is more reactive than Fe.</p><div class="worked__math">Zn &gt; Fe &gt; Cu</div>
      solution: "<p>電池 1：銅が正（カソード）なので、鉄がアノードです。したがって Fe は Cu より反応性が高いです。電池 2：鉄が正（カソード）なので、亜鉛がアノードです。したがって Zn は Fe より反応性が高いです。</p><div class=\"worked__math\">Zn &gt; Fe &gt; Cu</div>",
      misconception: {
        // EN (option B): This is the reverse order. A positive reading means the red lead is on the positive electrode, which is the less reactive metal.
        "1": "これは逆の順序です。読みが正なら、赤のリード線は正極についていて、その金属のほうが反応性が低いのです。",
        // EN (option C): In the second cell iron is the positive electrode, so it is the less reactive of iron and zinc.
        "2": "2 番目の電池では、鉄が正の電極なので、鉄と亜鉛のうち、鉄のほうが反応性が低いのです。",
        // EN (option D): In the first cell copper is the positive electrode and iron the negative one, so iron is more reactive than copper.
        "3": "1 番目の電池では、銅が正の電極、鉄が負の電極なので、鉄のほうが銅より反応性が高いのです。",
      },
    },

    // ── lab-electrochem-q004 · numeric · exam · SL · Tool 3: uncertainties · 1 mark
    "lab-electrochem-q004": {
      // EN: <p>A digital voltmeter shows 0.74 V for an iron–copper cell. The uncertainty of the voltmeter is ±0.01 V. Calculate the percentage uncertainty of this reading.</p>
      stem: "<p>デジタル電圧計が、鉄と銅の電池で 0.74 V を示しています。電圧計の不確かさは ±0.01 V です。この読みの百分率の不確かさを計算しなさい。</p>",
      hints: [
        // EN: Percentage uncertainty = absolute uncertainty ÷ measured value × 100.
        "百分率の不確かさ = 絶対不確かさ ÷ 測定値 × 100。",
      ],
      // EN: <div class="worked__math">% uncertainty = 0.01 ÷ 0.74 × 100 = 1.35 %</div><p>About <strong>1.4 %</strong> (or 1 % to one significant figure).</p>
      solution: "<div class=\"worked__math\">百分率の不確かさ = 0.01 ÷ 0.74 × 100 = 1.35 %</div><p>約 <strong>1.4 %</strong>（有効数字 1 桁なら 1 %）です。</p>",
    },

    // ── lab-electrochem-q005 · short · exam · SL · Reactivity 3.2.6 · 2 marks
    "lab-electrochem-q005": {
      // EN: <p>A student sets up a zinc–copper cell but forgets the salt bridge. The voltmeter reads 0.00 V. Explain this reading.</p>
      stem: "<p>生徒が、亜鉛と銅の電池をつくりましたが、塩橋をつけ忘れました。電圧計は 0.00 V を示しています。この読みを説明しなさい。</p>",
      hints: [
        // EN: Think about the ions in each beaker once electrons have left one electrode and arrived at the other.
        "電子が一方の電極から出て、もう一方の電極に着いたあと、それぞれのビーカーのイオンはどうなるか考えましょう。",
      ],
      // EN: <p>Without the salt bridge the circuit is not complete: ions cannot move between the half-cells. As soon as a few electrons move, charge builds up in each half-cell (positive around the anode, negative around the cathode), which stops any more electrons flowing, so there is no sustained current and no voltage is measured.</p>
      answer: "<p>塩橋がないと、回路がつながっていません。イオンが半電池の間を移動できないのです。わずかな電子が動くと、すぐに、それぞれの半電池に電荷がたまります（アノードのまわりには正、カソードのまわりには負）。そのため、それ以上電子が流れなくなり、持続する電流はなく、電圧も測定されません。</p>",
      markscheme: [
        // EN: The circuit is incomplete / there is no path for ions to move between the half-cells.
        "回路がつながっていない / イオンが半電池の間を移動する経路がない。",
        // EN: Charge would build up in each half-cell (excess positive ions near the anode, excess negative charge near the cathode), so the reaction cannot continue / no current flows. Accept: ions cannot flow to balance the charge.
        "それぞれの半電池に電荷がたまる（アノードの近くには正イオンが過剰に、カソードの近くには負の電荷が過剰に）ので、反応が続けられない / 電流が流れない。許容：電荷のつり合いをとるためのイオンが流れられない。",
      ],
    },

    // ── lab-electrochem-q006 · mcq · foundation · SL · Tool 1: safety · 1 mark
    "lab-electrochem-q006": {
      // EN: <p>A student prepares voltaic cells with solutions of copper(II) sulfate and silver nitrate. Which precaution is the most appropriate?</p>
      stem: "<p>生徒が、硫酸銅(II)と硝酸銀の水溶液を使って、ボルタ電池をつくります。最も適切な注意はどれですか。</p>",
      options: [
        // EN: Hold the metal strips with bare hands, because the solutions are only at 1.0 mol dm<sup>−3</sup>.
        "溶液は 1.0 mol dm<sup>−3</sup> にすぎないので、金属の板を素手で持つ。",
        // EN: Heat the solutions to make the voltage steadier.
        "電圧を安定させるために、溶液を加熱する。",
        // EN: Wear eye protection, avoid skin contact, and wash hands afterwards. Collect the used solutions for disposal.
        "保護眼鏡をつけ、皮膚につけないようにし、終わったら手を洗う。使った溶液は回収して処分する。",
        // EN: Pour the leftover silver nitrate solution down the sink with plenty of water.
        "余った硝酸銀水溶液を、たくさんの水といっしょに流しに捨てる。",
      ],
      hints: [
        // EN: Think about the hazards of the solutions, and what is done with metal ions that are harmful to the environment.
        "溶液にはどんな危険があるか、また、環境に有害な金属イオンはどう扱うかを考えましょう。",
      ],
      // EN: <p>Eye protection, avoiding skin contact, washing hands and collecting waste solutions are the sensible precautions. Heating is unnecessary, and metal-ion solutions should not go down the drain.</p>
      solution: "<p>保護眼鏡をつけること、皮膚につけないこと、手を洗うこと、廃液を回収することが、適切な注意です。加熱は不要で、金属イオンの溶液は排水口に流してはいけません。</p>",
      misconception: {
        // EN (option A): Copper(II) sulfate is harmful and silver nitrate stains skin and is corrosive to the eyes, even at 1.0 mol dm<sup>−3</sup>. Avoid skin contact.
        "0": "硫酸銅(II)は有害で、硝酸銀は、1.0 mol dm<sup>−3</sup> でも皮膚を染め、目に対して腐食性があります。皮膚につけないようにします。",
        // EN (option B): Heating is unnecessary and adds a hazard. It would also change the voltage, because a cell voltage depends on temperature.
        "1": "加熱は不要で、危険を増やします。また、電池の電圧は温度によって変わるので、電圧も変わってしまいます。",
        // EN (option D): Silver compounds are toxic to aquatic life. The leftover solution is collected for disposal, not poured down the sink.
        "3": "銀の化合物は水生生物に有毒です。余った溶液は、流しに捨てずに、回収して処分します。",
      },
    },

    // ── lab-electrochem-q007 · short · exam · SL · Tool 1: variables · 2 marks
    "lab-electrochem-q007": {
      // EN: <p>A student measures the voltage of several voltaic cells, each made from two different metals, to compare the reactivity of the metals. State <strong>two</strong> variables that must be controlled, and how each is controlled.</p>
      stem: "<p>生徒が、金属の反応性をくらべるために、2 種類の異なる金属でつくったいくつものボルタ電池の電圧を測ります。制御しなければならない変数を<strong>2 つ</strong>挙げ、それぞれをどのように制御するかを述べなさい。</p>",
      hints: [
        // EN: The independent variable is the pair of metals. What else changes the voltage of a cell?
        "独立変数は、金属の組み合わせです。ほかに、電池の電圧を変えるものは何でしょうか。",
      ],
      // EN: <p>Concentration of the metal-ion solutions: use 1.0 mol dm<sup>−3</sup> for every half-cell (made up from the same stock solutions). Temperature: do all measurements at room temperature (or in a water bath at the same temperature). Also acceptable: the same type of salt bridge (the same KNO<sub>3</sub> solution), surface area / cleaning of the electrodes, the same voltmeter.</p>
      answer: "<p>金属イオンの溶液の濃度：すべての半電池で 1.0 mol dm<sup>−3</sup> を使う（同じ原液から調製する）。温度：すべての測定を室温で行う（または、同じ温度の水浴で行う）。このほかに、同じ種類の塩橋（同じ KNO<sub>3</sub> 水溶液）、電極の表面積やみがき方、同じ電圧計も許容されます。</p>",
      markscheme: [
        // EN: Concentration of the ion solutions kept the same, for example all 1.0 mol dm<sup>−3</sup>. (Do not accept: “amount of solution” alone.)
        "イオンの溶液の濃度を同じに保つ。たとえば、すべて 1.0 mol dm<sup>−3</sup>。（許容しない：「溶液の量」だけ。）",
        // EN: A second controlled variable with a method, for example temperature (same room temperature), the same salt bridge solution, the same voltmeter or the electrodes cleaned in the same way.
        "方法を添えた、2 つ目の制御変数。たとえば、温度（同じ室温）、同じ塩橋の溶液、同じ電圧計、同じ方法でみがいた電極。",
      ],
    },

    // ── lab-electrochem-q008 · short · exam · SL · Tool 1: evaluation · 2 marks
    "lab-electrochem-q008": {
      // EN: <p>A student finds that the voltage readings for a magnesium–copper cell are different every time the cell is set up, and the voltmeter reading drifts for the first half minute. Suggest <strong>two</strong> changes to the method that would make the results more reliable, and say why each helps.</p>
      stem: "<p>生徒は、マグネシウムと銅の電池の電圧の読みが、電池をつくるたびに違い、電圧計の読みも最初の 30 秒ほどはふらつくことに気づきました。結果をより信頼できるものにする方法の変更を<strong>2 つ</strong>提案し、それぞれがなぜ役に立つかを述べなさい。</p>",
      hints: [
        // EN: Magnesium ribbon is covered by a layer of oxide. Which kind of error does repeating and averaging reduce?
        "マグネシウムリボンは、酸化物の層でおおわれています。繰り返して平均をとると、どの種類の誤差が小さくなるでしょうか。",
      ],
      // EN: <p>Clean the metal strips with emery paper before use: this removes the oxide layer, which otherwise lowers and varies the voltage. Wait for the reading to settle and repeat each measurement with fresh solutions and a fresh salt bridge, then take a mean: this reduces random errors. (Also acceptable: use the same concentration and temperature each time; use a high-resistance digital voltmeter and connect for the same time before reading.)</p>
      answer: "<p>使う前に、金属の板を紙やすりでみがく：酸化物の層を取り除きます。酸化物の層があると、電圧が低くなり、ばらつきます。読みが落ち着くのを待ち、そのつど新しい溶液と新しい塩橋で、それぞれの測定を繰り返して、平均をとる：これで偶然誤差が小さくなります。（このほか、毎回同じ濃度と温度を使う、高抵抗のデジタル電圧計を使い、読む前に同じ時間だけつないでおく、も許容されます。）</p>",
      markscheme: [
        // EN: A change that removes a source of error, such as cleaning the electrodes (removing the oxide film), with a reason.
        "電極をみがく（酸化物の膜を取り除く）など、誤差の原因を取り除く変更と、その理由。",
        // EN: A second, different change, such as repeating the readings and taking a mean (reduces random error), using fresh salt bridge and solutions, or waiting for a steady reading, with a reason. Do not accept: “be more careful” or “use more accurate equipment”.
        "2 つ目の、別の変更。たとえば、測定を繰り返して平均をとる（偶然誤差を小さくする）、新しい塩橋と溶液を使う、読みが安定するのを待つ、と、その理由。許容しない：「もっと注意する」、「もっと正確な器具を使う」。",
      ],
    },

    // ── lab-electrochem-q009 · mcq · challenge · SL · Reactivity 3.2.6 (extension, not required by the guide) · 1 mark
    "lab-electrochem-q009": {
      // EN: <p>A zinc–copper cell with both solutions at 1.0 mol dm<sup>−3</sup> gives 1.06 V. The copper(II) sulfate solution is then diluted to 0.010 mol dm<sup>−3</sup>, and nothing else is changed. The cell reaction is <span class="chem">Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)</span>. What happens to the voltage?</p>
      stem: "<p>両方の溶液が 1.0 mol dm<sup>−3</sup> の亜鉛と銅の電池が、1.06 V を示します。次に、硫酸銅(II)水溶液を 0.010 mol dm<sup>−3</sup> にうすめ、ほかは何も変えません。電池の反応は <span class=\"chem\">Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)</span> です。電圧はどうなりますか。</p>",
      options: [
        // EN: It increases, because there are fewer copper ions to accept electrons.
        "上がる。電子を受け取る銅イオンが少なくなるから。",
        // EN: It decreases, because the reaction is less strongly driven forwards when there are fewer <span class="chem">Cu^2+</span> ions.
        "下がる。<span class=\"chem\">Cu^2+</span> イオンが少ないと、反応が右向きに進む力が弱くなるから。",
        // EN: It stays the same, because the metals have not changed.
        "変わらない。金属は変わっていないから。",
        // EN: It becomes negative, because copper becomes the anode.
        "負になる。銅がアノードになるから。",
      ],
      hints: [
        // EN: Use Le Chatelier’s principle on the cell reaction: what does removing a reactant do to the position of equilibrium?
        "電池の反応に、ルシャトリエの原理を使いましょう。反応物を減らすと、平衡の位置はどうなるでしょうか。",
      ],
      // EN: <p>Lowering the concentration of a reactant (<span class="chem">Cu^2+</span>) pushes the reaction less far towards the products, so the cell voltage is lower than 1.06 V. It is still positive, and zinc is still the anode. The quantitative relationship (the Nernst equation) is not in the IB course; only this trend is a sensible prediction.</p>
      solution: "<p>反応物（<span class=\"chem\">Cu^2+</span>）の濃度を下げると、反応が生成物のほうへ進む度合いが小さくなるので、電池の電圧は 1.06 V より低くなります。それでも正の値で、亜鉛はやはりアノードです。量的な関係（ネルンストの式）は IB の内容に含まれません。この傾向だけが、妥当な予測です。</p>",
      misconception: {
        // EN (option A): Fewer reactant ions make the forward reaction less favourable, so the voltage falls.
        "0": "反応物のイオンが少なくなると、右向きの反応が起こりにくくなるので、電圧は下がります。",
        // EN (option C): The standard potential belongs to the metals, but the actual cell voltage also depends on the concentrations of the ions.
        "2": "標準電位は金属に固有ですが、実際の電池の電圧は、イオンの濃度にも左右されます。",
        // EN (option D): Zinc is still much more reactive than copper in dilute solution. The voltage falls a little, but zinc remains the anode.
        "3": "うすい溶液でも、亜鉛は銅よりずっと反応性が高いままです。電圧は少し下がりますが、亜鉛がアノードであることは変わりません。",
      },
    },

    // ── lab-electrochem-q010 · numeric · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "lab-electrochem-q010": {
      // EN: <p>A cell is made from magnesium in <span class="chem">Mg^2+(aq)</span> and silver in <span class="chem">Ag+(aq)</span> under standard conditions. Use the textbook values E<sup>⦵</sup>(<span class="chem">Mg^2+/Mg</span>) = −2.37 V and E<sup>⦵</sup>(<span class="chem">Ag+/Ag</span>) = +0.80 V. Calculate E<sup>⦵</sup><sub>cell</sub> in V.</p>
      stem: "<p>標準状態で、<span class=\"chem\">Mg^2+(aq)</span> に入れたマグネシウムと、<span class=\"chem\">Ag+(aq)</span> に入れた銀で電池をつくります。教科書の値 E<sup>⦵</sup>(<span class=\"chem\">Mg^2+/Mg</span>) = −2.37 V と E<sup>⦵</sup>(<span class=\"chem\">Ag+/Ag</span>) = +0.80 V を使います。E<sup>⦵</sup><sub>cell</sub> を V で計算しなさい。</p>",
      hints: [
        // EN: E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). Which half-cell is the cathode?
        "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(カソード) − E<sup>⦵</sup>(アノード)。カソードになる半電池はどちらでしょうか。",
      ],
      // EN: <div class="worked__math">Cathode: Ag (+0.80 V). Anode: Mg (−2.37 V).</div><div class="worked__math">E<sup>⦵</sup><sub>cell</sub> = +0.80 − (−2.37) = <b>+3.17 V</b></div><p>Do not multiply the silver value by 2: E<sup>⦵</sup> does not depend on how many moles of electrons the equation shows.</p>
      solution: "<div class=\"worked__math\">カソード：Ag (+0.80 V)。アノード：Mg (−2.37 V)。</div><div class=\"worked__math\">E<sup>⦵</sup><sub>cell</sub> = +0.80 − (−2.37) = <b>+3.17 V</b></div><p>銀の値を 2 倍してはいけません。E<sup>⦵</sup> は、反応式に示された電子の物質量には依存しません。</p>",
    },

    // ── lab-electrochem-q011 · mcq · exam · AHL · Reactivity 3.2.13, Tool 3 · 1 mark
    "lab-electrochem-q011": {
      // EN: <p>A student measures a zinc–copper cell with 1.0 mol dm<sup>−3</sup> solutions at room temperature. Three readings are 1.05 V, 1.07 V and 1.06 V (voltmeter uncertainty ±0.01 V). The textbook value of E<sup>⦵</sup><sub>cell</sub> is 1.10 V. Which conclusion is best?</p>
      stem: "<p>生徒が、1.0 mol dm<sup>−3</sup> の溶液を使った亜鉛と銅の電池を、室温で測定しました。3 回の読みは 1.05 V、1.07 V、1.06 V でした（電圧計の不確かさ ±0.01 V）。E<sup>⦵</sup><sub>cell</sub> の教科書の値は 1.10 V です。最も適切な結論はどれですか。</p>",
      options: [
        // EN: The measured value agrees with the textbook value within the uncertainty of the voltmeter.
        "測定値は、電圧計の不確かさの範囲内で、教科書の値と一致している。",
        // EN: The textbook value must be wrong, because the three readings agree with each other.
        "3 回の読みが互いに一致しているので、教科書の値が間違っているに違いない。",
        // EN: The difference is caused by random errors, because it is smaller than 5 %.
        "差は 5 % より小さいので、偶然誤差が原因である。",
        // EN: The mean, 1.06 V, is about 3.6 % below the textbook value. This is larger than the 0.9 % uncertainty, so a systematic error is likely.
        "平均の 1.06 V は、教科書の値より約 3.6 % 低い。これは 0.9 % の不確かさより大きいので、系統誤差がある可能性が高い。",
      ],
      hints: [
        // EN: Calculate the percentage difference from the textbook value and the percentage uncertainty of the mean, and compare them.
        "教科書の値との百分率の差と、平均の百分率の不確かさを計算して、くらべましょう。",
      ],
      // EN: <div class="worked__math">mean = (1.05 + 1.07 + 1.06) ÷ 3 = 1.06 V</div><div class="worked__math">% difference = (1.10 − 1.06) ÷ 1.10 × 100 = 3.6 %</div><div class="worked__math">% uncertainty = 0.01 ÷ 1.06 × 100 = 0.9 %</div><p>The difference is bigger than the uncertainty and the readings agree with each other, so there is a systematic error: for example concentrations that are not exactly 1.0 mol dm<sup>−3</sup>, a surface film on the zinc, or a junction effect at the salt bridge.</p>
      solution: "<div class=\"worked__math\">平均 = (1.05 + 1.07 + 1.06) ÷ 3 = 1.06 V</div><div class=\"worked__math\">百分率の差 = (1.10 − 1.06) ÷ 1.10 × 100 = 3.6 %</div><div class=\"worked__math\">百分率の不確かさ = 0.01 ÷ 1.06 × 100 = 0.9 %</div><p>差は不確かさより大きく、読みどうしも一致しているので、系統誤差があります。たとえば、濃度が厳密には 1.0 mol dm<sup>−3</sup> でない、亜鉛の表面に膜がある、塩橋の接合部での影響がある、などです。</p>",
      misconception: {
        // EN (option A): The mean is 0.04 V below the textbook value, which is more than the ±0.01 V uncertainty of the voltmeter. It is not within the uncertainty.
        "0": "平均は教科書の値より 0.04 V 低く、これは電圧計の不確かさ ±0.01 V より大きいです。不確かさの範囲内ではありません。",
        // EN (option B): Good agreement between repeats shows that random errors are small. It does not show that the textbook value is wrong.
        "1": "繰り返した測定がよく一致していることは、偶然誤差が小さいことを示します。教科書の値が間違っていることを示すわけではありません。",
        // EN (option C): The size of the difference alone does not tell you the type of error. Compare it with the percentage uncertainty. Repeats that agree closely suggest a systematic error.
        "2": "差の大きさだけでは、誤差の種類はわかりません。百分率の不確かさとくらべましょう。繰り返した測定がよく一致している場合は、系統誤差が疑われます。",
      },
    },

    // ── lab-electrochem-q012 · mcq · exam · AHL · Reactivity 3.2.15, 3.2.16 · 1 mark
    "lab-electrochem-q012": {
      // EN: <p>Copper(II) sulfate solution is electrolysed using two copper electrodes. After 20 minutes, which statement describes the result?</p>
      stem: "<p>2 枚の銅電極を使って、硫酸銅(II)水溶液を電気分解します。20 分後の結果を正しく述べているのはどれですか。</p>",
      options: [
        // EN: The cathode gains mass, the anode loses a similar mass, and the solution stays blue.
        "カソードは質量が増え、アノードは同じくらい質量が減り、溶液は青いままである。",
        // EN: The cathode gains mass, the anode does not change, and oxygen forms at the anode.
        "カソードは質量が増え、アノードは変化せず、アノードで酸素ができる。",
        // EN: Both electrodes lose mass, and the solution becomes paler.
        "どちらの電極も質量が減り、溶液はうすい色になる。",
        // EN: The cathode loses mass and the anode gains mass, because electrons flow from the cathode to the anode.
        "電子はカソードからアノードへ流れるので、カソードは質量が減り、アノードは質量が増える。",
      ],
      hints: [
        // EN: What is reduced at the cathode? What is oxidized at a copper anode, and what does that do to the amount of <span class="chem">Cu^2+</span> in the solution?
        "カソードで還元されるのは何でしょうか。銅のアノードで酸化されるのは何で、それは溶液中の <span class=\"chem\">Cu^2+</span> の量にどう影響するでしょうか。",
      ],
      // EN: <div class="worked__math">cathode: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span></div><div class="worked__math">anode: <span class="chem">Cu(s) -> Cu^2+(aq) + 2e-</span></div><p>Each copper atom that dissolves at the anode puts a copper(II) ion in the solution, and each copper(II) ion that is reduced at the cathode takes one out. The cathode gains about as much mass as the anode loses, and the concentration (the blue colour) stays the same. In practice the anode loses slightly more, because small pieces of copper fall off it.</p>
      solution: "<div class=\"worked__math\">カソード：<span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span></div><div class=\"worked__math\">アノード：<span class=\"chem\">Cu(s) -> Cu^2+(aq) + 2e-</span></div><p>アノードで溶ける銅原子 1 個ごとに、銅(II)イオンが 1 個溶液に加わり、カソードで還元される銅(II)イオン 1 個ごとに、溶液から 1 個が取り除かれます。カソードの質量の増加量は、アノードの減少量とほぼ同じで、濃度（青い色）は変わりません。実際には、アノードから小さな銅のかけらが落ちるので、アノードの減少量のほうが少し大きくなります。</p>",
      misconception: {
        // EN (option B): With an inert anode (graphite) this would be right. A copper anode is itself oxidized, which needs less energy than oxidizing water.
        "1": "不活性なアノード（黒鉛）なら、これは正しくなります。銅のアノードは、それ自身が酸化されますが、これは水を酸化するよりも少ないエネルギーですみます。",
        // EN (option C): Copper ions are reduced at the cathode, so the cathode gains copper. It does not lose mass.
        "2": "カソードでは銅イオンが還元されるので、カソードには銅が付着します。質量は減りません。",
        // EN (option D): Reduction (copper plating) happens at the cathode, so it gains mass. The anode is where copper is oxidized and dissolves.
        "3": "還元（銅のめっき）はカソードで起こるので、カソードは質量が増えます。アノードは、銅が酸化されて溶ける電極です。",
      },
    },

    // ── lab-electrochem-q013 · short · exam · AHL · Reactivity 3.2.15 · 3 marks
    "lab-electrochem-q013": {
      // EN: <p>The electrolysis of copper(II) sulfate solution is repeated with a graphite anode instead of a copper anode. The cathode is still copper. Write the half-equation at each electrode, and state what happens to the colour of the solution.</p>
      stem: "<p>硫酸銅(II)水溶液の電気分解を、銅のアノードの代わりに黒鉛のアノードで繰り返します。カソードは、これまでどおり銅です。それぞれの電極での半反応式を書き、溶液の色がどうなるかを述べなさい。</p>",
      hints: [
        // EN: Graphite is inert. Which species is oxidized at an inert anode in a dilute aqueous solution of a sulfate: the sulfate ion or water?
        "黒鉛は不活性です。硫酸塩のうすい水溶液では、不活性なアノードで酸化されるのは、硫酸イオンと水のどちらでしょうか。",
      ],
      // EN: <p>Cathode: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>. Anode: <span class="chem">2H2O(l) -> O2(g) + 4H^+(aq) + 4e-</span> (oxygen is formed; the sulfate ion is not oxidized). The blue colour fades, because copper(II) ions are removed at the cathode and none are added at the anode.</p>
      answer: "<p>カソード：<span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span>。アノード：<span class=\"chem\">2H2O(l) -> O2(g) + 4H^+(aq) + 4e-</span>（酸素ができる。硫酸イオンは酸化されない）。青い色はうすくなります。銅(II)イオンはカソードで取り除かれ、アノードでは加わらないからです。</p>",
      markscheme: [
        // EN: Cathode: <span class="chem">Cu^2+ + 2e- -> Cu</span>. Accept: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>.
        "カソード：<span class=\"chem\">Cu^2+ + 2e- -> Cu</span>。許容：<span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span>。",
        // EN: Anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Accept: <span class="chem">4OH^- -> O2 + 2H2O + 4e-</span>. Do not accept: oxidation of sulfate.
        "アノード：<span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>。許容：<span class=\"chem\">4OH^- -> O2 + 2H2O + 4e-</span>。許容しない：硫酸イオンの酸化。",
        // EN: The blue colour fades / the solution becomes paler, because the concentration of <span class="chem">Cu^2+</span> falls.
        "青い色がうすくなる / 溶液の色がうすくなる。<span class=\"chem\">Cu^2+</span> の濃度が下がるから。",
      ],
    },

    // ── lab-electrochem-q014 · numeric · exam · AHL · Reactivity 3.2.16, Tool 3 · 2 marks
    "lab-electrochem-q014": {
      // EN: <p>In an electrolysis of copper(II) sulfate with copper electrodes, the cathode is weighed on a balance with an uncertainty of ±0.01 g.</p><div class="table-scroll"><table class="data"><caption>Cathode mass</caption><thead><tr><th scope="col"></th><th scope="col" class="num">Mass / g</th></tr></thead><tbody><tr><td>before</td><td class="num">6.52</td></tr><tr><td>after</td><td class="num">6.67</td></tr></tbody></table></div><p>Calculate the percentage uncertainty of the mass gained by the cathode.</p>
      stem: "<p>銅電極を使った硫酸銅(II)の電気分解で、カソードの質量を、不確かさ ±0.01 g の電子てんびんではかります。</p><div class=\"table-scroll\"><table class=\"data\"><caption>カソードの質量</caption><thead><tr><th scope=\"col\"></th><th scope=\"col\" class=\"num\">質量 / g</th></tr></thead><tbody><tr><td>前</td><td class=\"num\">6.52</td></tr><tr><td>後</td><td class=\"num\">6.67</td></tr></tbody></table></div><p>カソードの質量の増加量の百分率の不確かさを計算しなさい。</p>",
      hints: [
        // EN: The mass gained is a difference of two readings. Add the absolute uncertainties, then divide by the mass gained.
        "質量の増加量は、2 つの読みの差です。絶対不確かさを足し、それを質量の増加量で割ります。",
      ],
      // EN: <div class="worked__math">mass gained = 6.67 − 6.52 = 0.15 g</div><div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">% uncertainty = 0.02 ÷ 0.15 × 100 = <b>13 %</b></div><p>A difference between two close readings has a large percentage uncertainty. A balance reading to 0.001 g, or a longer run that deposits more copper, would reduce it.</p>
      solution: "<div class=\"worked__math\">質量の増加量 = 6.67 − 6.52 = 0.15 g</div><div class=\"worked__math\">絶対不確かさ = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">百分率の不確かさ = 0.02 ÷ 0.15 × 100 = <b>13 %</b></div><p>近い 2 つの読みの差は、百分率の不確かさが大きくなります。0.001 g まで読む電子てんびんを使うか、より多くの銅が付着するように長く行えば、不確かさは小さくなります。</p>",
    },

  }
});
