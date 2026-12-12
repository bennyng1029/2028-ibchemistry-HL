/* r1-2 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-2', {
  questions: {

    // ── r1-2-q001 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q001": {
      // EN: <p>Which statement about the energy changes when bonds break and form is correct?</p>
      stem: "<p>結合が切れるときとできるときのエネルギー変化について、正しい記述はどれですか。</p>",
      options: [
        // EN: Breaking a bond releases energy, and forming a bond absorbs energy.
        "結合が切れるときにエネルギーが放出され、結合ができるときにエネルギーが吸収される。",
        // EN: Breaking a bond absorbs energy, and forming a bond releases energy.
        "結合が切れるときにエネルギーが吸収され、結合ができるときにエネルギーが放出される。",
        // EN: Breaking and forming bonds both release energy.
        "結合が切れるときも、できるときも、エネルギーが放出される。",
        // EN: Breaking a bond releases energy only if the reaction is exothermic.
        "反応が発熱のときにだけ、結合が切れるときにエネルギーが放出される。",
      ],
      hints: [
        // EN: Think of two atoms attracted to each other. What do you have to do to separate them?
        "互いに引き合っている 2 つの原子を考えましょう。引き離すには何をしなければならないでしょうか。",
      ],
      // EN: <p>Bond breaking is always endothermic: energy is needed to overcome the attraction between the bonded atoms. Bond forming is always exothermic: the same energy is released when the attraction pulls the atoms together.</p>
      solution: "<p>結合の切断は常に吸熱です。結合している原子どうしの引力に打ち勝つためにエネルギーが必要だからです。結合の形成は常に発熱です。引力が原子を引き寄せるときに、同じ大きさのエネルギーが放出されるからです。</p>",
      misconception: {
        // EN (option A): This is the reverse. Atoms held by a bond attract each other, so you must put energy in to pull them apart. The idea that "breaking bonds releases energy" comes from food and fuel releasing energy overall, which is the net result of breaking and forming.
        "0": "これは逆です。結合している原子は互いに引き合っているので、引き離すにはエネルギーを加えなければなりません。「結合が切れるとエネルギーが放出される」という考えは、食べ物や燃料が全体としてエネルギーを放出することから来ています。それは、結合の切断と形成の正味の結果です。",
        // EN (option C): Pulling bonded atoms apart works against their attraction, so it always needs energy. Only forming bonds releases energy.
        "2": "結合している原子を引き離すのは、原子どうしの引力に逆らう変化なので、常にエネルギーが必要です。エネルギーを放出するのは結合の形成だけです。",
        // EN (option D): Breaking any bond is always endothermic. Whether the whole reaction is exothermic depends on the balance between energy absorbed in breaking and released in forming.
        "3": "どんな結合でも、切断は常に吸熱です。反応全体が発熱になるかどうかは、切断で吸収するエネルギーと形成で放出するエネルギーのつり合いで決まります。",
      },
    },

    // ── r1-2-q002 · numeric · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q002": {
      // EN: <p>Hydrogen reacts with chlorine: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span></p><div class="table-scroll"><table class="data"><caption>Bond enthalpies</caption><thead><tr><th scope="col">Bond</th><th scope="col" class="num">Bond enthalpy / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">H–H</th><td class="num">436</td></tr><tr><th scope="row">Cl–Cl (given)</th><td class="num">242</td></tr><tr><th scope="row">H–Cl (given)</th><td class="num">431</td></tr></tbody></table></div><p>Calculate the enthalpy change of this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>水素が塩素と反応します：<span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>結合エンタルピー</caption><thead><tr><th scope=\"col\">結合</th><th scope=\"col\" class=\"num\">結合エンタルピー / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">H–H</th><td class=\"num\">436</td></tr><tr><th scope=\"row\">Cl–Cl（与えられた値）</th><td class=\"num\">242</td></tr><tr><th scope=\"row\">H–Cl（与えられた値）</th><td class=\"num\">431</td></tr></tbody></table></div><p>この反応のエンタルピー変化を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Bonds broken: one H–H and one Cl–Cl. Bonds formed: count the H–Cl bonds in 2HCl.
        "切れる結合：H–H が 1 本と Cl–Cl が 1 本。できる結合：2HCl にある H–Cl 結合の数を数えましょう。",
        // EN: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).
        "Δ<i>H</i> = Σ(切れる結合) − Σ(できる結合)。",
      ],
      // EN: <div class="worked__math">Bonds broken = 436 + 242 = +678 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 2 × 431 = 862 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 678 − 862 = <strong>−184 <span class="unit">kJ mol-1</span></strong></div><p>Two H–Cl bonds form because the equation makes 2 mol of HCl. Forgetting the 2 gives +247, which has the wrong sign as well as the wrong size.</p>
      solution: "<div class=\"worked__math\">切れる結合 = 436 + 242 = +678 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">できる結合 = 2 × 431 = 862 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 678 − 862 = <strong>−184 <span class=\"unit\">kJ mol-1</span></strong></div><p>反応式では HCl が 2 mol できるので、H–Cl 結合は 2 本できます。2 をかけ忘れると +247 になり、大きさだけでなく符号も間違います。</p>",
    },

    // ── r1-2-q003 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q003": {
      // EN: <p>Which expression gives the enthalpy change of a reaction from average bond enthalpies?</p>
      stem: "<p>平均結合エンタルピーから反応のエンタルピー変化を求める式はどれですか。</p>",
      options: [
        // EN: Σ(bond enthalpies of bonds broken) − Σ(bond enthalpies of bonds formed)
        "Σ(切れる結合の結合エンタルピー) − Σ(できる結合の結合エンタルピー)",
        // EN: Σ(bond enthalpies of bonds formed) − Σ(bond enthalpies of bonds broken)
        "Σ(できる結合の結合エンタルピー) − Σ(切れる結合の結合エンタルピー)",
        // EN: Σ(bond enthalpies of bonds broken) + Σ(bond enthalpies of bonds formed)
        "Σ(切れる結合の結合エンタルピー) + Σ(できる結合の結合エンタルピー)",
        // EN: Σ(bonds broken) − Σ(bonds formed), counting the bonds in one molecule of each substance and ignoring the coefficients
        "Σ(切れる結合) − Σ(できる結合)。ただし、各物質 1 分子の結合を数え、係数は無視する",
      ],
      hints: [
        // EN: Energy in (breaking) is positive. Energy out (forming) is negative.
        "入るエネルギー（切断）は正、出るエネルギー（形成）は負です。",
      ],
      // EN: <p>Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed). The bonds broken are those in the reactants, the bonds formed are those in the products, and each is multiplied by the number of moles in the balanced equation.</p>
      solution: "<p>Δ<i>H</i> = Σ(切れる結合) − Σ(できる結合)。切れる結合は反応物にある結合、できる結合は生成物にある結合で、それぞれ釣り合った反応式の mol の数をかけます。</p>",
      misconception: {
        // EN (option B): This is "products minus reactants" applied to bond enthalpies. It gives the right size but the wrong sign. Breaking bonds is the energy taken in, so it carries the + sign.
        "1": "これは結合エンタルピーに「生成物 − 反応物」を当てはめた式です。大きさは合いますが、符号が逆になります。結合の切断は入るエネルギーなので、+ の符号がつきます。",
        // EN (option C): Adding the two treats both processes as absorbing energy. Forming bonds releases energy, so its total is subtracted.
        "2": "足し合わせると、どちらの過程もエネルギーを吸収することになります。結合の形成はエネルギーを放出するので、その合計は引きます。",
        // EN (option D): The coefficients tell you how many molecules react. Two molecules of O<sub>2</sub> means two O=O bonds to break, so the coefficients must be used.
        "3": "係数は、反応する分子の数を表します。O<sub>2</sub> が 2 分子なら、切る O=O 結合は 2 本なので、係数を使わなければなりません。",
      },
    },

    // ── r1-2-q004 · multi · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q004": {
      // EN: <p>An enthalpy of combustion calculated from average bond enthalpies is different from the value found from accurate measurements. Which reasons explain this? Select <strong>all</strong> that apply.</p>
      stem: "<p>平均結合エンタルピーから計算した燃焼エンタルピーは、正確な測定から得た値と異なります。この理由として正しいものを、<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Bond enthalpies are averages taken over many different compounds.
        "結合エンタルピーは、多くの異なる化合物で平均した値である。",
        // EN: Bond enthalpies apply to gases, but some substances in the reaction are liquids under standard conditions.
        "結合エンタルピーは気体に対する値だが、反応に関わる物質の一部は標準条件で液体である。",
        // EN: Heat is lost to the surroundings when bond enthalpies are used.
        "結合エンタルピーを使うと、熱が周囲に逃げる。",
        // EN: The actual strength of a bond depends a little on the rest of the molecule it is in.
        "結合の実際の強さは、その結合がある分子のほかの部分によって少し変わる。",
        // EN: Bond enthalpies can only be used for endothermic reactions.
        "結合エンタルピーは吸熱反応にしか使えない。",
      ],
      hints: [
        // EN: Ask what an "average" bond enthalpy is averaged over.
        "「平均」結合エンタルピーは、何について平均したものか考えましょう。",
        // EN: Ask what state the species must be in for a bond enthalpy to apply.
        "結合エンタルピーが使えるのは、物質がどんな状態のときか考えましょう。",
      ],
      // EN: <p>The C–H bond in methane is not exactly as strong as a C–H bond in ethanol, so the table gives an average over many compounds. Bond enthalpies also refer to gaseous species. If water forms as a liquid, extra energy is released as it condenses, and the bond-enthalpy calculation leaves that out.</p>
      solution: "<p>メタンの C–H 結合は、エタノールの C–H 結合とまったく同じ強さではないので、表には多くの化合物の平均値が載っています。また、結合エンタルピーは気体の物質に対する値です。水が液体として生じる場合、凝縮するときに余分なエネルギーが放出されますが、結合エンタルピーの計算ではそれが含まれません。</p>",
      misconception: {
        // EN (option C): Heat loss is a problem with a <em>measurement</em> in a calorimeter. A calculation from a table of data involves no experiment, so nothing is lost.
        "2": "熱の損失は、熱量計での<em>測定</em>の問題です。データの表からの計算には実験がないので、失われるものはありません。",
        // EN (option E): Bond enthalpies can be used for any reaction. Exothermic ones such as combustion are the most common examples.
        "4": "結合エンタルピーは、どんな反応にも使えます。燃焼のような発熱反応は、その最もよくある例です。",
      },
    },

    // ── r1-2-q005 · numeric · exam · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q005": {
      // EN: <p>Methane burns in oxygen: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)</span></p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>メタンが酸素中で燃えます：<span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)</span></p><p>データブックレットの平均結合エンタルピーを使って、エンタルピー変化を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Draw the structures. CH<sub>4</sub> has 4 C–H bonds; each O<sub>2</sub> has one O=O; CO<sub>2</sub> has 2 C=O; each H<sub>2</sub>O has 2 O–H.
        "構造を描きましょう。CH<sub>4</sub> には C–H が 4 本、O<sub>2</sub> 1 分子には O=O が 1 本、CO<sub>2</sub> には C=O が 2 本、H<sub>2</sub>O 1 分子には O–H が 2 本あります。",
        // EN: Booklet values: C–H 414, O=O 498, C=O 804, O–H 463 <span class="unit">kJ mol-1</span>.
        "ブックレットの値：C–H 414、O=O 498、C=O 804、O–H 463 <span class=\"unit\">kJ mol-1</span>。",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(C–H) + 2(O=O) = 4(414) + 2(498) = 1656 + 996 = +2652 <span class="unit">kJ mol-1</span> &nbsp; (M1)</div><div class="worked__math">Bonds formed = 2(C=O) + 4(O–H) = 2(804) + 4(463) = 1608 + 1852 = 3460 <span class="unit">kJ mol-1</span> &nbsp; (M2)</div><div class="worked__math">Δ<i>H</i> = 2652 − 3460 = <strong>−808 <span class="unit">kJ mol-1</span></strong> &nbsp; (M3)</div><p>Common slips: counting only 2 O–H bonds (one water molecule) gives +118; using formed − broken gives +808.</p>
      solution: "<div class=\"worked__math\">切れる結合 = 4(C–H) + 2(O=O) = 4(414) + 2(498) = 1656 + 996 = +2652 <span class=\"unit\">kJ mol-1</span> &nbsp; (M1)</div><div class=\"worked__math\">できる結合 = 2(C=O) + 4(O–H) = 2(804) + 4(463) = 1608 + 1852 = 3460 <span class=\"unit\">kJ mol-1</span> &nbsp; (M2)</div><div class=\"worked__math\">Δ<i>H</i> = 2652 − 3460 = <strong>−808 <span class=\"unit\">kJ mol-1</span></strong> &nbsp; (M3)</div><p>よくある間違い：O–H 結合を 2 本（水 1 分子）しか数えないと +118 になります。「できる結合 − 切れる結合」で計算すると +808 になります。</p>",
    },

    // ── r1-2-q006 · numeric · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q006": {
      // EN: <p>Ethene reacts with hydrogen in the presence of a nickel catalyst: <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span></p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>エテンがニッケル触媒の存在下で水素と反応します：<span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span></p><p>データブックレットの平均結合エンタルピーを使って、エンタルピー変化を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Only some bonds change. The C=C becomes C–C, the H–H breaks, and two new C–H bonds form. The other four C–H bonds are on both sides.
        "変化する結合は一部だけです。C=C は C–C になり、H–H が切れ、2 本の新しい C–H ができます。ほかの 4 本の C–H は両辺にあります。",
        // EN: C=C 614, H–H 436, C–C 346, C–H 414.
        "C=C 614、H–H 436、C–C 346、C–H 414。",
      ],
      // EN: <div class="worked__math">Bonds broken = C=C + H–H = 614 + 436 = +1050 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = C–C + 2(C–H) = 346 + 2(414) = 1174 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 1050 − 1174 = <strong>−124 <span class="unit">kJ mol-1</span></strong></div><p>Counting every bond gives the same answer: broken 614 + 4(414) + 436 = 2706, formed 346 + 6(414) = 2830, and 2706 − 2830 = −124.</p>
      solution: "<div class=\"worked__math\">切れる結合 = C=C + H–H = 614 + 436 = +1050 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">できる結合 = C–C + 2(C–H) = 346 + 2(414) = 1174 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 1050 − 1174 = <strong>−124 <span class=\"unit\">kJ mol-1</span></strong></div><p>すべての結合を数えても同じ答えになります。切れる結合 614 + 4(414) + 436 = 2706、できる結合 346 + 6(414) = 2830、2706 − 2830 = −124。</p>",
    },

    // ── r1-2-q007 · mcq · exam · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q007": {
      // EN: <p>Hydrazine has been used as a rocket fuel: <span class="chem">N2H4(g) + O2(g) -> N2(g) + 2H2O(g)</span></p><p>Hydrazine has the structure H<sub>2</sub>N–NH<sub>2</sub>. Use the booklet values for N–N, O=O and O–H, and these given values: N–H 391 <span class="unit">kJ mol-1</span>, N≡N 945 <span class="unit">kJ mol-1</span>. What is the enthalpy change, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>ヒドラジンはロケット燃料として使われてきました：<span class=\"chem\">N2H4(g) + O2(g) -> N2(g) + 2H2O(g)</span></p><p>ヒドラジンの構造は H<sub>2</sub>N–NH<sub>2</sub> です。N–N、O=O、O–H はブックレットの値を使い、さらに次の値が与えられています：N–H 391 <span class=\"unit\">kJ mol-1</span>、N≡N 945 <span class=\"unit\">kJ mol-1</span>。エンタルピー変化は <span class=\"unit\">kJ mol-1</span> 単位でいくらですか。</p>",
      options: [
        // EN: −577
        "−577",
        // EN: +577
        "+577",
        // EN: −735
        "−735",
        // EN: +349
        "+349",
      ],
      hints: [
        // EN: Bonds broken: 4 N–H, 1 N–N (158), 1 O=O (498).
        "切れる結合：N–H が 4 本、N–N が 1 本 (158)、O=O が 1 本 (498)。",
        // EN: Bonds formed: 1 N≡N and 4 O–H (463).
        "できる結合：N≡N が 1 本、O–H が 4 本 (463)。",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(391) + 158 + 498 = 2220 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 945 + 4(463) = 2797 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 2220 − 2797 = <strong>−577 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">切れる結合 = 4(391) + 158 + 498 = 2220 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">できる結合 = 945 + 4(463) = 2797 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 2220 − 2797 = <strong>−577 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option B): Right size, wrong sign: you calculated bonds formed − bonds broken.
        "1": "大きさは合っていますが、符号が違います。「できる結合 − 切れる結合」で計算しています。",
        // EN (option C): You left out the N–N bond in hydrazine. Bonds broken are 4(N–H) + N–N + O=O.
        "2": "ヒドラジンの N–N 結合を忘れています。切れる結合は 4(N–H) + N–N + O=O です。",
        // EN (option D): You counted the O–H bonds in only one water molecule. 2H<sub>2</sub>O contains 4 O–H bonds.
        "3": "水 1 分子の O–H 結合しか数えていません。2H<sub>2</sub>O には O–H 結合が 4 本あります。",
      },
    },

    // ── r1-2-q008 · short · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q008": {
      // EN: <p>The enthalpy of combustion of ethanol calculated from average bond enthalpies is −1263 <span class="unit">kJ mol-1</span> (with all species as gases). An accurate value measured under standard conditions, with ethanol and water as liquids, is −1367 <span class="unit">kJ mol-1</span>.</p><p>Explain why the two values differ.</p>
      stem: "<p>平均結合エンタルピーから計算したエタノールの燃焼エンタルピーは −1263 <span class=\"unit\">kJ mol-1</span> です（すべての物質を気体として計算）。エタノールと水が液体である標準条件で測定した正確な値は −1367 <span class=\"unit\">kJ mol-1</span> です。</p><p>2 つの値が異なる理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: There are two separate reasons. One is about the word "average".
        "理由は 2 つあり、別々のものです。1 つは「平均」という言葉に関係します。",
        // EN: The other is about the states of ethanol and water at 298 K.
        "もう 1 つは、298 K でのエタノールと水の状態に関係します。",
      ],
      // EN: <p>Two reasons are needed for two marks. "Heat loss" scores nothing here: no experiment was done for the bond-enthalpy value, and the measured value is described as accurate.</p>
      solution: "<p>2 点を得るには 2 つの理由が必要です。「Heat loss」はここでは得点になりません。結合エンタルピーの値には実験がなく、測定値は正確だと述べられているからです。</p>",
      // EN: <p>Average bond enthalpies are averages over many compounds, so the bonds in ethanol, CO<sub>2</sub> and H<sub>2</sub>O do not have exactly these strengths. Bond enthalpies also apply only to gaseous species; under standard conditions water forms as a liquid (and ethanol starts as a liquid), and the energy changes for these changes of state are not included in the calculation.</p>
      answer: "<p>平均結合エンタルピーは多くの化合物にわたる平均値なので、エタノール、CO<sub>2</sub>、H<sub>2</sub>O の結合は、ちょうどこれらの強さではありません。また、結合エンタルピーは気体の物質にしか当てはまりません。標準条件では水は液体としてできます（エタノールも最初は液体です）。これらの状態変化のエネルギー変化は、計算に含まれていません。</p>",
      markscheme: [
        // EN: Bond enthalpies are average values (from a range of compounds), not the values for the specific bonds in these molecules.
        "結合エンタルピーは（さまざまな化合物にわたる）平均値であり、これらの分子の特定の結合の値ではない。",
        // EN: Bond enthalpies refer to the gaseous state, but ethanol / water are liquids under standard conditions, so the energy of the change of state (e.g. condensing water releases energy) is not included.
        "結合エンタルピーは気体の状態に対する値だが、エタノールや水は標準条件で液体なので、状態変化のエネルギー（たとえば水が凝縮するときにエネルギーが放出されること）が含まれていない。",
      ],
    },

    // ── r1-2-q009 · numeric · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q009": {
      // EN: <p>For the reaction <span class="chem">H2(g) + F2(g) -> 2HF(g)</span>, Δ<i>H</i> = −542 <span class="unit">kJ mol-1</span>.</p><p>The H–F bond enthalpy is 568 <span class="unit">kJ mol-1</span> (given). Use the booklet value for H–H to determine the F–F bond enthalpy, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>反応 <span class=\"chem\">H2(g) + F2(g) -> 2HF(g)</span> の Δ<i>H</i> は −542 <span class=\"unit\">kJ mol-1</span> です。</p><p>H–F の結合エンタルピーは 568 <span class=\"unit\">kJ mol-1</span>（与えられた値）です。H–H にはブックレットの値を使って、F–F の結合エンタルピーを <span class=\"unit\">kJ mol-1</span> 単位で求めなさい (determine)。</p>",
      hints: [
        // EN: Write the bond-enthalpy equation with the unknown as <i>x</i>: −542 = (436 + <i>x</i>) − 2(568).
        "未知の値を <i>x</i> として、結合エンタルピーの式を書きます：−542 = (436 + <i>x</i>) − 2(568)。",
        // EN: Solve for <i>x</i>.
        "<i>x</i> について解きます。",
      ],
      // EN: <div class="worked__math">−542 = (436 + <i>x</i>) − 2(568)</div><div class="worked__math">−542 = <i>x</i> − 700</div><div class="worked__math"><i>x</i> = <strong>+158 <span class="unit">kJ mol-1</span></strong></div><p>A bond enthalpy is always positive. A negative answer here would mean the bonds-broken and bonds-formed terms had been swapped.</p>
      solution: "<div class=\"worked__math\">−542 = (436 + <i>x</i>) − 2(568)</div><div class=\"worked__math\">−542 = <i>x</i> − 700</div><div class=\"worked__math\"><i>x</i> = <strong>+158 <span class=\"unit\">kJ mol-1</span></strong></div><p>結合エンタルピーは常に正です。ここで負の答えになったとしたら、切れる結合の項とできる結合の項を入れ替えています。</p>",
    },

    // ── r1-2-q010 · order · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q010": {
      // EN: <p>Put these steps in order to calculate an enthalpy change from average bond enthalpies.</p>
      stem: "<p>平均結合エンタルピーからエンタルピー変化を計算する手順を、正しい順に並べなさい。</p>",
      options: [
        // EN: Write the balanced equation and draw the structure of every species, so that every bond is visible.
        "釣り合った反応式を書き、すべての物質の構造を描いて、すべての結合が見えるようにする。",
        // EN: List the bonds broken in the reactants, multiplied by the coefficients, and add their bond enthalpies.
        "反応物の切れる結合を、係数をかけて書き出し、結合エンタルピーを足す。",
        // EN: List the bonds formed in the products, multiplied by the coefficients, and add their bond enthalpies.
        "生成物のできる結合を、係数をかけて書き出し、結合エンタルピーを足す。",
        // EN: Subtract: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).
        "引き算をする：Δ<i>H</i> = Σ(切れる結合) − Σ(できる結合)。",
        // EN: Write the answer with its sign and the unit kJ mol<sup>−1</sup>.
        "符号と単位 kJ mol<sup>−1</sup> をつけて答えを書く。",
      ],
      hints: [
        // EN: You cannot count bonds until you can see them.
        "見えない結合は数えられません。",
      ],
      // EN: <p>Structures first, then the two totals, then the subtraction, then the sign and unit. Most lost marks come from a bond that was never drawn, so the first step matters most.</p>
      solution: "<p>まず構造、次に 2 つの合計、それから引き算、最後に符号と単位です。失点の多くは、描いていない結合があることから生じるので、最初の手順がいちばん大切です。</p>",
    },

    // ── r1-2-q011 · numeric · challenge · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q011": {
      // EN: <p>Use average bond enthalpies from the data booklet to estimate the energy released, in <span class="unit">kJ</span>, when 10.0 <span class="unit">g</span> of methane burns completely to form carbon dioxide and water vapour.</p><p><i>A</i><sub>r</sub>: C = 12.01, H = 1.01.</p>
      stem: "<p>データブックレットの平均結合エンタルピーを使って、メタン 10.0 <span class=\"unit\">g</span> が完全に燃焼して二酸化炭素と水蒸気になるときに放出されるエネルギーを <span class=\"unit\">kJ</span> 単位で見積もりなさい (estimate)。</p><p><i>A</i><sub>r</sub>：C = 12.01、H = 1.01。</p>",
      hints: [
        // EN: First find Δ<i>H</i> per mole of CH<sub>4</sub> from bond enthalpies (break 4 C–H and 2 O=O; form 2 C=O and 4 O–H).
        "まず、結合エンタルピーから CH<sub>4</sub> 1 mol あたりの Δ<i>H</i> を求めます（C–H 4 本と O=O 2 本が切れ、C=O 2 本と O–H 4 本ができます）。",
        // EN: Then find the amount of methane in 10.0 g and scale.
        "次に、10.0 g のメタンの物質量を求めて、倍にします。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = [4(414) + 2(498)] − [2(804) + 4(463)] = 2652 − 3460 = −808 <span class="unit">kJ mol-1</span></div><div class="worked__math"><i>n</i>(CH<sub>4</sub>) = 10.0 ÷ 16.05 = 0.6231 mol</div><div class="worked__math">Energy released = 0.6231 × 808 = <strong>503 <span class="unit">kJ</span></strong></div><p>The question asks for energy <em>released</em>, so a positive number is fine here. Written as an enthalpy change it would be −503 kJ.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = [4(414) + 2(498)] − [2(804) + 4(463)] = 2652 − 3460 = −808 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\"><i>n</i>(CH<sub>4</sub>) = 10.0 ÷ 16.05 = 0.6231 mol</div><div class=\"worked__math\">放出されるエネルギー = 0.6231 × 808 = <strong>503 <span class=\"unit\">kJ</span></strong></div><p>問われているのは<em>放出される</em>エネルギーなので、ここでは正の数で構いません。エンタルピー変化として書くなら −503 kJ になります。</p>",
    },

    // ── r1-2-q012 · mcq · challenge · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q012": {
      // EN: <p>For which reaction would Δ<i>H</i> calculated from bond enthalpies be closest to an accurate experimental value?</p>
      stem: "<p>結合エンタルピーから計算した Δ<i>H</i> が、正確な実験値にいちばん近くなるのは、どの反応ですか。</p>",
      options: [
        // EN: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>
        "<span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span>",
        // EN: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>
        "<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>",
        // EN: <span class="chem">C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)</span>
        "<span class=\"chem\">C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)</span>",
        // EN: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>",
      ],
      hints: [
        // EN: Two things make bond-enthalpy answers inaccurate: averaging, and non-gaseous species.
        "結合エンタルピーで求めた答えが不正確になる原因は 2 つあります。平均値であることと、気体ではない物質があることです。",
        // EN: For a diatomic molecule there is only one compound the value can come from.
        "二原子分子の結合では、その値のもとになる化合物は 1 つしかありません。",
      ],
      // EN: <p>Every species in H<sub>2</sub> + Cl<sub>2</sub> → 2HCl is a gas, and each bond is in a diatomic molecule. The H–H, Cl–Cl and H–Cl values come from those exact molecules, not from an average, so the calculated value matches experiment closely.</p>
      solution: "<p>H<sub>2</sub> + Cl<sub>2</sub> → 2HCl では、すべての物質が気体で、どの結合も二原子分子の中にあります。H–H、Cl–Cl、H–Cl の値はまさにこれらの分子から得られたもので、平均値ではないので、計算値は実験値とよく一致します。</p>",
      misconception: {
        // EN (option B): Ethanol and water are liquids here, and bond enthalpies apply only to gases. The C–H, C–C and C–O values are also averages over many compounds.
        "1": "ここではエタノールと水が液体で、結合エンタルピーは気体にしか当てはまりません。C–H、C–C、C–O の値も、多くの化合物にわたる平均値です。",
        // EN (option C): Glucose is a solid and water a liquid, so the change-of-state energies are missing from a bond-enthalpy calculation. Many of its bond values are also averages.
        "2": "グルコースは固体、水は液体なので、状態変化のエネルギーが結合エンタルピーの計算に含まれていません。結合の値の多くも平均値です。",
        // EN (option D): The water is a liquid in this equation, so the energy released when it condenses is not counted in the bond-enthalpy calculation.
        "3": "この反応式では水が液体なので、水が凝縮するときに放出されるエネルギーが結合エンタルピーの計算に含まれません。",
      },
    },

    // ── r1-2-q013 · numeric · challenge · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q013": {
      // EN: <p>Hydrogen peroxide decomposes: <span class="chem">2H2O2(g) -> 2H2O(g) + O2(g)</span>. Hydrogen peroxide has the structure H–O–O–H.</p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change <strong>per mole of hydrogen peroxide</strong>, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>過酸化水素が分解します：<span class=\"chem\">2H2O2(g) -> 2H2O(g) + O2(g)</span>。過酸化水素の構造は H–O–O–H です。</p><p>データブックレットの平均結合エンタルピーを使って、<strong>過酸化水素 1 mol あたり</strong>のエンタルピー変化を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: For the equation as written: break 4 O–H and 2 O–O; form 4 O–H and 1 O=O.
        "書かれたとおりの反応式では、O–H が 4 本と O–O が 2 本切れ、O–H が 4 本と O=O が 1 本できます。",
        // EN: O–O 144, O=O 498. Then divide the answer for the equation by 2.
        "O–O 144、O=O 498。そのあと、反応式についての答えを 2 で割ります。",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(463) + 2(144) = 2140 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 4(463) + 498 = 2350 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(equation) = 2140 − 2350 = −210 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(per mol H<sub>2</sub>O<sub>2</sub>) = −210 ÷ 2 = <strong>−105 <span class="unit">kJ mol-1</span></strong></div><p>The O–H bonds cancel: in effect two weak O–O bonds are replaced by one strong O=O bond.</p>
      solution: "<div class=\"worked__math\">切れる結合 = 4(463) + 2(144) = 2140 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">できる結合 = 4(463) + 498 = 2350 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(反応式) = 2140 − 2350 = −210 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(H<sub>2</sub>O<sub>2</sub> 1 mol あたり) = −210 ÷ 2 = <strong>−105 <span class=\"unit\">kJ mol-1</span></strong></div><p>O–H 結合は打ち消し合います。実質的には、弱い O–O 結合 2 本が強い O=O 結合 1 本に置き換わっています。</p>",
    },

    // ── r1-2-q014 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q014": {
      // EN: <p>The combustion of propane is exothermic. Which statement explains this in terms of bonds?</p>
      stem: "<p>プロパンの燃焼は発熱です。これを結合で説明している記述はどれですか。</p>",
      options: [
        // EN: More energy is absorbed when the bonds in the reactants break than is released when the bonds in the products form.
        "反応物の結合が切れるときに吸収されるエネルギーは、生成物の結合ができるときに放出されるエネルギーより大きい。",
        // EN: More energy is released when the bonds in the products form than is absorbed when the bonds in the reactants break.
        "生成物の結合ができるときに放出されるエネルギーは、反応物の結合が切れるときに吸収されるエネルギーより大きい。",
        // EN: Energy is released when the bonds in propane break.
        "プロパンの結合が切れるときにエネルギーが放出される。",
        // EN: The products have more bonds than the reactants.
        "生成物は反応物より結合の数が多い。",
      ],
      hints: [
        // EN: Exothermic means more energy out than in. Where does energy come out?
        "発熱とは、入るエネルギーより出るエネルギーが多いことです。エネルギーはどこから出てくるでしょうか。",
      ],
      // EN: <p>Breaking bonds takes energy in; forming bonds gives energy out. Because Σ(bonds formed) is larger than Σ(bonds broken), there is a net release of energy, so Δ<i>H</i> is negative.</p>
      solution: "<p>結合の切断ではエネルギーが入り、結合の形成ではエネルギーが出ます。Σ(できる結合) が Σ(切れる結合) より大きいので、正味ではエネルギーが放出され、Δ<i>H</i> は負になります。</p>",
      misconception: {
        // EN (option A): That describes an endothermic reaction: overall energy would be taken in.
        "0": "これは吸熱反応の説明です。全体としてはエネルギーが吸収されることになります。",
        // EN (option C): Bond breaking always absorbs energy. The energy comes from forming the strong C=O and O–H bonds.
        "2": "結合の切断は常にエネルギーを吸収します。エネルギーは、強い C=O 結合と O–H 結合ができるときに出てきます。",
        // EN (option D): Counting bonds is not enough. It is the total bond <em>enthalpy</em> that matters, and some bonds are much stronger than others.
        "3": "結合の数を数えるだけでは足りません。重要なのは結合<em>エンタルピー</em>の合計であり、結合によって強さはかなり違います。",
      },
    },

    // ── r1-2-q015 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q015": {
      // EN: <p>Which statement is Hess’s law?</p>
      stem: "<p>ヘスの法則はどれですか。</p>",
      options: [
        // EN: The enthalpy change for a reaction depends on the number of steps it takes.
        "反応のエンタルピー変化は、反応が進む段階の数によって決まる。",
        // EN: The enthalpy change for a reaction is independent of the pathway between the initial and final states.
        "反応のエンタルピー変化は、始状態と終状態の間の経路によらない。",
        // EN: The enthalpy change of a reaction equals the activation energy of the slowest step.
        "反応のエンタルピー変化は、最も遅い段階の活性化エネルギーに等しい。",
        // EN: Energy is released when bonds break and absorbed when bonds form.
        "結合が切れるときにエネルギーが放出され、結合ができるときにエネルギーが吸収される。",
      ],
      hints: [
        // EN: Think of the height difference between the bottom and the top of a hill. Does it depend on the path you climb?
        "丘のふもとと頂上の高さの差を考えましょう。登る道筋によって変わるでしょうか。",
      ],
      // EN: <p>Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. It follows from the conservation of energy.</p>
      solution: "<p>ヘスの法則：反応のエンタルピー変化は、始状態と終状態の間の経路によりません。これはエネルギー保存の法則から導かれます。</p>",
      misconception: {
        // EN (option A): This is the opposite of Hess’s law. However many steps you take, the total enthalpy change between the same start and finish is the same.
        "0": "これはヘスの法則の逆です。何段階かけても、同じ出発点から同じ到着点までのエンタルピー変化の合計は同じです。",
        // EN (option C): Activation energy is about rate (Reactivity 2.2), not about the overall enthalpy change.
        "2": "活性化エネルギーは反応の速さに関するもの（反応性 2.2）で、全体のエンタルピー変化ではありません。",
        // EN (option D): This statement is wrong in itself (breaking absorbs, forming releases), and it is not Hess’s law.
        "3": "この記述自体が間違いで（切断は吸収、形成は放出）、ヘスの法則でもありません。",
      },
    },

    // ── r1-2-q016 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q016": {
      // EN: <p>For the reaction <span class="chem">A -> 2B</span>, Δ<i>H</i> = −120 <span class="unit">kJ mol-1</span>.</p><p>What is Δ<i>H</i> for <span class="chem">4B -> 2A</span>?</p>
      stem: "<p>反応 <span class=\"chem\">A -> 2B</span> の Δ<i>H</i> は −120 <span class=\"unit\">kJ mol-1</span> です。</p><p><span class=\"chem\">4B -> 2A</span> の Δ<i>H</i> はいくらですか。</p>",
      options: [
        // EN: −240 <span class="unit">kJ mol-1</span>
        "−240 <span class=\"unit\">kJ mol-1</span>",
        // EN: +120 <span class="unit">kJ mol-1</span>
        "+120 <span class=\"unit\">kJ mol-1</span>",
        // EN: +60 <span class="unit">kJ mol-1</span>
        "+60 <span class=\"unit\">kJ mol-1</span>",
        // EN: +240 <span class="unit">kJ mol-1</span>
        "+240 <span class=\"unit\">kJ mol-1</span>",
      ],
      hints: [
        // EN: The new equation is the old one reversed, and also multiplied by 2.
        "新しい式は、もとの式を逆向きにして、さらに 2 倍したものです。",
      ],
      // EN: <div class="worked__math">Reverse: <span class="chem">2B -> A</span>, Δ<i>H</i> = +120 <span class="unit">kJ mol-1</span></div><div class="worked__math">Multiply by 2: <span class="chem">4B -> 2A</span>, Δ<i>H</i> = 2 × (+120) = <strong>+240 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">逆向き：<span class=\"chem\">2B -> A</span>、Δ<i>H</i> = +120 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">2 倍：<span class=\"chem\">4B -> 2A</span>、Δ<i>H</i> = 2 × (+120) = <strong>+240 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option A): You doubled the equation but did not change the sign. Reversing a reaction changes the sign of Δ<i>H</i>.
        "0": "式を 2 倍にしましたが、符号を変えていません。反応を逆向きにすると、Δ<i>H</i> の符号が変わります。",
        // EN (option B): You reversed the equation but did not double it. The new equation uses twice as much of everything.
        "1": "式を逆向きにしましたが、2 倍にしていません。新しい式では、すべての量が 2 倍になっています。",
        // EN (option C): You halved instead of doubling. 4B is twice 2B.
        "2": "2 倍ではなく半分にしています。4B は 2B の 2 倍です。",
      },
    },

    // ── r1-2-q017 · numeric · foundation · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q017": {
      // EN: <p>Use these equations:</p><p><span class="chem">2Cu(s) + O2(g) -> 2CuO(s)</span> &nbsp; Δ<i>H</i> = −314 <span class="unit">kJ mol-1</span></p><p><span class="chem">2Cu2O(s) + O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −292 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for <span class="chem">4Cu(s) + O2(g) -> 2Cu2O(s)</span>.</p>
      stem: "<p>次の式を使いなさい：</p><p><span class=\"chem\">2Cu(s) + O2(g) -> 2CuO(s)</span> &nbsp; Δ<i>H</i> = −314 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">2Cu2O(s) + O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −292 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">4Cu(s) + O2(g) -> 2Cu2O(s)</span> の Δ<i>H</i> を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: You need 4Cu on the left, so double the first equation.
        "左辺に 4Cu が必要なので、1 つ目の式を 2 倍します。",
        // EN: You need 2Cu<sub>2</sub>O on the right, so reverse the second equation. Then add.
        "右辺に 2Cu<sub>2</sub>O が必要なので、2 つ目の式を逆向きにします。そのあと足します。",
      ],
      // EN: <div class="worked__math">2 × first: <span class="chem">4Cu(s) + 2O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −628 <span class="unit">kJ mol-1</span></div><div class="worked__math">reverse second: <span class="chem">4CuO(s) -> 2Cu2O(s) + O2(g)</span> &nbsp; Δ<i>H</i> = +292 <span class="unit">kJ mol-1</span></div><div class="worked__math">Add (4CuO and one O<sub>2</sub> cancel): Δ<i>H</i> = −628 + 292 = <strong>−336 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">1 つ目の式 × 2：<span class=\"chem\">4Cu(s) + 2O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −628 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">2 つ目の式を逆向きに：<span class=\"chem\">4CuO(s) -> 2Cu2O(s) + O2(g)</span> &nbsp; Δ<i>H</i> = +292 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">足す（4CuO と O<sub>2</sub> 1 つ分が打ち消される）：Δ<i>H</i> = −628 + 292 = <strong>−336 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q018 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q018": {
      // EN: <p>Use these equations:</p><p><span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class="unit">kJ mol-1</span></p><p><span class="chem">CH3CHO(l) + 5/2O2(g) -> 2CO2(g) + 2H2O(l)</span> &nbsp; Δ<i>H</i> = −1167 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for the oxidation of ethanol to ethanal: <span class="chem">C2H5OH(l) + ½O2(g) -> CH3CHO(l) + H2O(l)</span>.</p>
      stem: "<p>次の式を使いなさい：</p><p><span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">CH3CHO(l) + 5/2O2(g) -> 2CO2(g) + 2H2O(l)</span> &nbsp; Δ<i>H</i> = −1167 <span class=\"unit\">kJ mol-1</span></p><p>エタノールがエタナールに酸化される反応 <span class=\"chem\">C2H5OH(l) + ½O2(g) -> CH3CHO(l) + H2O(l)</span> の Δ<i>H</i> を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Ethanol is a reactant in the target, so keep the first equation as it is.
        "エタノールは目的の式で反応物なので、1 つ目の式はそのまま使います。",
        // EN: Ethanal is a product in the target, so reverse the second equation. Then add.
        "エタナールは目的の式で生成物なので、2 つ目の式を逆向きにします。そのあと足します。",
      ],
      // EN: <div class="worked__math">first: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; −1367</div><div class="worked__math">reverse second: <span class="chem">2CO2(g) + 2H2O(l) -> CH3CHO(l) + 5/2O2(g)</span> &nbsp; +1167</div><div class="worked__math">Add: 2CO<sub>2</sub> cancels, 2H<sub>2</sub>O cancels leaving H<sub>2</sub>O on the right, 3O<sub>2</sub> − 5/2O<sub>2</sub> leaves ½O<sub>2</sub> on the left</div><div class="worked__math">Δ<i>H</i> = −1367 + 1167 = <strong>−200 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">1 つ目の式：<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; −1367</div><div class=\"worked__math\">2 つ目の式を逆向きに：<span class=\"chem\">2CO2(g) + 2H2O(l) -> CH3CHO(l) + 5/2O2(g)</span> &nbsp; +1167</div><div class=\"worked__math\">足す：2CO<sub>2</sub> は打ち消され、2H<sub>2</sub>O も打ち消されて右辺に H<sub>2</sub>O が残り、3O<sub>2</sub> − 5/2O<sub>2</sub> で左辺に ½O<sub>2</sub> が残る</div><div class=\"worked__math\">Δ<i>H</i> = −1367 + 1167 = <strong>−200 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q019 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q019": {
      // EN: <p>In an energy cycle, reactants X can be turned into products Y directly (Δ<i>H</i><sub>x</sub>). Both X and Y can also be turned into the same substances Z: X → Z has Δ<i>H</i><sub>1</sub> and Y → Z has Δ<i>H</i><sub>2</sub>.</p><p>Which expression gives Δ<i>H</i><sub>x</sub>?</p>
      stem: "<p>エネルギーサイクルで、反応物 X から生成物 Y へは直接変化できます（Δ<i>H</i><sub>x</sub>）。X も Y も、同じ物質 Z に変えることができます。X → Z は Δ<i>H</i><sub>1</sub>、Y → Z は Δ<i>H</i><sub>2</sub> です。</p><p>Δ<i>H</i><sub>x</sub> を表す式はどれですか。</p>",
      options: [
        // EN: Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>
        "Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>",
        // EN: Δ<i>H</i><sub>1</sub> + Δ<i>H</i><sub>2</sub>
        "Δ<i>H</i><sub>1</sub> + Δ<i>H</i><sub>2</sub>",
        // EN: Δ<i>H</i><sub>2</sub> − Δ<i>H</i><sub>1</sub>
        "Δ<i>H</i><sub>2</sub> − Δ<i>H</i><sub>1</sub>",
        // EN: −Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>
        "−Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>",
      ],
      hints: [
        // EN: Write the indirect route from X to Y: X → Z, then Z → Y.
        "X から Y への間接の経路を書きます：X → Z、次に Z → Y。",
        // EN: Going against an arrow changes the sign of its Δ<i>H</i>.
        "矢印と逆向きに進むと、その Δ<i>H</i> の符号が変わります。",
      ],
      // EN: <p>Route X → Z → Y: the first step is Δ<i>H</i><sub>1</sub>; the second step is the reverse of Y → Z, so it is −Δ<i>H</i><sub>2</sub>. By Hess’s law Δ<i>H</i><sub>x</sub> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>. This is the shape of the cycle used with combustion data.</p>
      solution: "<p>経路 X → Z → Y：最初の段階は Δ<i>H</i><sub>1</sub> です。2 番目の段階は Y → Z の逆なので、−Δ<i>H</i><sub>2</sub> です。ヘスの法則より Δ<i>H</i><sub>x</sub> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> です。これは燃焼データで使うサイクルの形です。</p>",
      misconception: {
        // EN (option B): The indirect route is X → Z then Z → Y. The second step goes against the Y → Z arrow, so its sign must change.
        "1": "間接の経路は X → Z、次に Z → Y です。2 番目の段階は Y → Z の矢印と逆向きなので、符号を変えなければなりません。",
        // EN (option C): This would be the route Y → X, the reverse of the one asked for.
        "2": "これは Y → X の経路で、問われている向きの逆です。",
        // EN (option D): Only one of the two arrows is followed backwards. Going X → Z follows Δ<i>H</i><sub>1</sub> forwards.
        "3": "2 本の矢印のうち逆向きにたどるのは 1 本だけです。X → Z は Δ<i>H</i><sub>1</sub> を順向きにたどります。",
      },
    },

    // ── r1-2-q020 · numeric · challenge · SL · Reactivity 1.2.2 · 4 marks
    "r1-2-q020": {
      // EN: <p>The enthalpy change for <span class="chem">CuSO4(s) + 5H2O(l) -> CuSO4.5H2O(s)</span> cannot be measured directly. A student dissolves each solid in water instead.</p><p>Experiment 1: 0.0250 mol of anhydrous <span class="chem">CuSO4</span> is added to 50.0 g of water. The temperature rises by 7.9 K.</p><p>Experiment 2: 0.0250 mol of <span class="chem">CuSO4.5H2O</span> is added to 50.0 g of water. The temperature falls by 1.3 K.</p><p>Assume the mass heated is 50.0 g and <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate Δ<i>H</i> for the hydration reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p><span class=\"chem\">CuSO4(s) + 5H2O(l) -> CuSO4.5H2O(s)</span> のエンタルピー変化は直接測れません。そこで、生徒はそれぞれの固体を水に溶かします。</p><p>実験 1：無水の <span class=\"chem\">CuSO4</span> 0.0250 mol を水 50.0 g に加えます。温度は 7.9 K 上がります。</p><p>実験 2：<span class=\"chem\">CuSO4.5H2O</span> 0.0250 mol を水 50.0 g に加えます。温度は 1.3 K 下がります。</p><p>加熱される質量は 50.0 g、<i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> とします。水和反応の Δ<i>H</i> を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Find Δ<i>H</i> for each dissolving with <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>. Watch the signs: one warms, one cools.
        "それぞれの溶解の Δ<i>H</i> を、<i>Q</i> = <i>mc</i>Δ<i>T</i> と Δ<i>H</i> = −<i>Q</i>/<i>n</i> で求めます。符号に注意しましょう。一方は温度が上がり、もう一方は下がります。",
        // EN: Both solids end as the same solution. Route: CuSO<sub>4</sub>(s) → solution, then solution → CuSO<sub>4</sub>·5H<sub>2</sub>O(s), which is the reverse of experiment 2.
        "どちらの固体も最後は同じ水溶液になります。経路：CuSO<sub>4</sub>(s) → 水溶液、次に水溶液 → CuSO<sub>4</sub>·5H<sub>2</sub>O(s)。これは実験 2 の逆です。",
      ],
      // EN: <div class="worked__math">Exp 1: <i>Q</i> = 50.0 × 4.18 × 7.9 = 1651 J; Δ<i>H</i><sub>1</sub> = −1.651 kJ ÷ 0.0250 mol = −66.0 <span class="unit">kJ mol-1</span></div><div class="worked__math">Exp 2: <i>Q</i> = 50.0 × 4.18 × 1.3 = 272 J absorbed; Δ<i>H</i><sub>2</sub> = +0.272 kJ ÷ 0.0250 mol = +10.9 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(hydration) = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −66.0 − (+10.9) = <strong>−76.9 <span class="unit">kJ mol-1</span></strong></div><p>Hess’s law lets two reactions you <em>can</em> measure give the enthalpy change of one you cannot. The temperature changes are only given to 2 s.f., so −77 is also a fair answer.</p>
      solution: "<div class=\"worked__math\">実験 1：<i>Q</i> = 50.0 × 4.18 × 7.9 = 1651 J；Δ<i>H</i><sub>1</sub> = −1.651 kJ ÷ 0.0250 mol = −66.0 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">実験 2：<i>Q</i> = 50.0 × 4.18 × 1.3 = 272 J 吸収；Δ<i>H</i><sub>2</sub> = +0.272 kJ ÷ 0.0250 mol = +10.9 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(水和) = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −66.0 − (+10.9) = <strong>−76.9 <span class=\"unit\">kJ mol-1</span></strong></div><p>ヘスの法則を使うと、測定<em>できる</em> 2 つの反応から、測定できない反応のエンタルピー変化が得られます。温度変化は有効数字 2 桁でしか与えられていないので、−77 も妥当な答えです。</p>",
    },

    // ── r1-2-q021 · short · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q021": {
      // EN: <p>State Hess’s law and explain why it must be true.</p>
      stem: "<p>ヘスの法則を述べ (state)、それが成り立たなければならない理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: The guiding question of this topic names the law that Hess’s law depends on.
        "このトピックの中心となる問いに、ヘスの法則の基になる法則の名前が出ています。",
      ],
      // EN: <p>The second mark needs the idea of a cycle: out by one route, back by another, ending where you started with a net gain or loss of energy. That is impossible.</p>
      solution: "<p>2 点目には、サイクルの考え方が必要です。一方の経路で行き、もう一方の経路で戻ると、出発点に戻ったときにエネルギーの増減があることになりますが、それはありえません。</p>",
      // EN: <p>The enthalpy change for a reaction is independent of the pathway between the initial and final states. If two routes between the same states had different enthalpy changes, you could go one way and come back the other and create (or destroy) energy, which breaks the law of conservation of energy.</p>
      answer: "<p>反応のエンタルピー変化は、始状態と終状態の間の経路によりません。同じ状態の間の 2 つの経路でエンタルピー変化が異なるとすれば、一方の経路で行き、もう一方の経路で戻ることでエネルギーを作り出せる（または失わせる）ことになり、エネルギー保存の法則に反します。</p>",
      markscheme: [
        // EN: Enthalpy change is independent of the route / pathway, depending only on the initial and final states.
        "エンタルピー変化は経路によらず、始状態と終状態だけで決まる。",
        // EN: Otherwise energy could be created or destroyed by going round a cycle; this would break the law of conservation of energy.
        "そうでなければ、サイクルを一周することでエネルギーを作り出したり失わせたりできてしまい、エネルギー保存の法則に反する。",
      ],
    },

    // ── r1-2-q022 · multi · foundation · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q022": {
      // EN: <p>Which statements about using thermochemical equations in Hess’s law are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>ヘスの法則で熱化学方程式を使うことについて、正しい記述はどれですか。<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: When an equation is reversed, the sign of Δ<i>H</i> changes.
        "式を逆向きにすると、Δ<i>H</i> の符号が変わる。",
        // EN: When an equation is multiplied by 2, Δ<i>H</i> is multiplied by 2.
        "式を 2 倍にすると、Δ<i>H</i> も 2 倍になる。",
        // EN: When equations are added, their Δ<i>H</i> values are added.
        "式を足し合わせると、それらの Δ<i>H</i> の値も足し合わされる。",
        // EN: When an equation is reversed, Δ<i>H</i> stays the same because the same bonds are involved.
        "式を逆向きにしても、同じ結合が関わるので Δ<i>H</i> は変わらない。",
        // EN: When an equation is halved, Δ<i>H</i> is unchanged because Δ<i>H</i> is "per mole".
        "式を半分にしても、Δ<i>H</i> は変わらない。Δ<i>H</i> は「1 mol あたり」だから。",
      ],
      hints: [
        // EN: Δ<i>H</i> belongs to the equation exactly as it is written.
        "Δ<i>H</i> は、書かれたとおりの式に対応します。",
      ],
      // EN: <p>Reverse → change the sign. Multiply or divide → do the same to Δ<i>H</i>. Add equations → add Δ<i>H</i> values.</p>
      solution: "<p>逆向きにする → 符号を変える。何倍かする、または何分の 1 かにする → Δ<i>H</i> にも同じ操作をする。式を足す → Δ<i>H</i> の値を足す。</p>",
      misconception: {
        // EN (option D): The same bonds are involved, but the ones broken in one direction are formed in the other. So the energy flows the other way and the sign changes.
        "3": "関わる結合は同じですが、一方向で切れる結合は、逆向きではできる結合になります。そのため、エネルギーの流れが逆になり、符号が変わります。",
        // EN (option E): "Per mole" means per mole of the equation as written. Halving the equation halves the amounts, so Δ<i>H</i> is halved too.
        "4": "「1 mol あたり」とは、書かれたとおりの式の 1 mol あたりという意味です。式を半分にすると物質の量も半分になるので、Δ<i>H</i> も半分になります。",
      },
    },

    // ── r1-2-q023 · numeric · challenge · SL · Reactivity 1.2.2 · 3 marks
    "r1-2-q023": {
      // EN: <p>Use these equations:</p><p><span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span> &nbsp; Δ<i>H</i> = −92 <span class="unit">kJ mol-1</span></p><p><span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span> &nbsp; Δ<i>H</i> = −572 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for <span class="chem">4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)</span>.</p>
      stem: "<p>次の式を使いなさい：</p><p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> &nbsp; Δ<i>H</i> = −92 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span> &nbsp; Δ<i>H</i> = −572 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)</span> の Δ<i>H</i> を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: NH<sub>3</sub> must be on the left with coefficient 4: reverse the first equation and multiply by 2.
        "NH<sub>3</sub> は左辺に係数 4 で必要です。1 つ目の式を逆向きにして 2 倍します。",
        // EN: You need 6H<sub>2</sub>O: multiply the second equation by 3. Check that the H<sub>2</sub> cancels.
        "6H<sub>2</sub>O が必要なので、2 つ目の式を 3 倍します。H<sub>2</sub> が打ち消されることを確かめましょう。",
      ],
      // EN: <div class="worked__math">−2 × first: <span class="chem">4NH3(g) -> 2N2(g) + 6H2(g)</span> &nbsp; Δ<i>H</i> = +184 <span class="unit">kJ mol-1</span></div><div class="worked__math">3 × second: <span class="chem">6H2(g) + 3O2(g) -> 6H2O(l)</span> &nbsp; Δ<i>H</i> = −1716 <span class="unit">kJ mol-1</span></div><div class="worked__math">Add (6H<sub>2</sub> cancels): Δ<i>H</i> = 184 − 1716 = <strong>−1532 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">1 つ目の式 × (−2)：<span class=\"chem\">4NH3(g) -> 2N2(g) + 6H2(g)</span> &nbsp; Δ<i>H</i> = +184 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">2 つ目の式 × 3：<span class=\"chem\">6H2(g) + 3O2(g) -> 6H2O(l)</span> &nbsp; Δ<i>H</i> = −1716 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">足す（6H<sub>2</sub> が打ち消される）：Δ<i>H</i> = 184 − 1716 = <strong>−1532 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q024 · order · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q024": {
      // EN: <p>Put these steps in order to find an enthalpy change by combining given equations.</p>
      stem: "<p>与えられた式を組み合わせてエンタルピー変化を求める手順を、正しい順に並べなさい。</p>",
      options: [
        // EN: Write down the target equation and note which side each substance is on.
        "目的の反応式を書き、各物質がどちら側にあるかを確かめる。",
        // EN: Reverse any given equation that has a target substance on the wrong side, changing the sign of its Δ<i>H</i>.
        "目的の物質が反対側にある式は逆向きにし、その Δ<i>H</i> の符号を変える。",
        // EN: Multiply each equation so that the target substances have the right coefficients, multiplying its Δ<i>H</i> too.
        "目的の物質の係数が合うように各式を何倍かし、Δ<i>H</i> も同じ倍にする。",
        // EN: Add the equations, cancelling substances that appear on both sides, and check the result is the target equation.
        "式を足し合わせ、両辺にある物質を打ち消し、結果が目的の反応式になっていることを確かめる。",
        // EN: Add the Δ<i>H</i> values of the equations you used.
        "使った式の Δ<i>H</i> の値を足す。",
      ],
      hints: [
        // EN: You cannot decide how to change an equation until you know what the target needs.
        "目的の式に何が必要かがわかるまで、式をどう変えるかは決められません。",
      ],
      // EN: <p>Target first; then direction; then amounts; then add and check; then add the Δ<i>H</i> values. Checking that the sum really is the target catches most errors.</p>
      solution: "<p>まず目的の式、次に向き、次に量、次に足し算と確認、最後に Δ<i>H</i> の値を足します。合計が本当に目的の式になっているかを確認すると、ほとんどの間違いを見つけられます。</p>",
    },

    // ── r1-2-q025 · mcq · foundation · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q025": {
      // EN: <p>Which equation represents the standard enthalpy of formation of ethanol?</p>
      stem: "<p>エタノールの標準生成エンタルピーを表す反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)</span>
        "<span class=\"chem\">4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)</span>",
        // EN: <span class="chem">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>
        "<span class=\"chem\">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>",
        // EN: <span class="chem">2C(g) + 6H(g) + O(g) -> C2H5OH(l)</span>
        "<span class=\"chem\">2C(g) + 6H(g) + O(g) -> C2H5OH(l)</span>",
        // EN: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>
        "<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>",
      ],
      hints: [
        // EN: Formation: one mole of the compound, from its elements in their standard states.
        "生成：標準状態の元素から化合物 1 mol ができる変化です。",
      ],
      // EN: <p>ΔH<sub>f</sub><sup>⦵</sup> is the enthalpy change when one mole of a compound forms from its elements in their standard states under standard conditions: <span class="chem">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>.</p>
      solution: "<p>ΔH<sub>f</sub><sup>⦵</sup> は、標準条件で、標準状態の元素から化合物 1 mol が生成するときのエンタルピー変化です：<span class=\"chem\">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>。</p>",
      misconception: {
        // EN (option A): This makes 2 mol of ethanol. ΔH<sub>f</sub> is for <em>one</em> mole of the compound, so fractions such as ½O<sub>2</sub> are allowed.
        "0": "これはエタノールが 2 mol できる式です。ΔH<sub>f</sub> は化合物 <em>1 mol</em> あたりなので、½O<sub>2</sub> のような分数も使えます。",
        // EN (option C): The elements must be in their standard states: carbon as solid graphite, hydrogen and oxygen as diatomic gases, not as gaseous atoms.
        "2": "元素は標準状態でなければなりません。炭素は固体の黒鉛、水素と酸素は気体の原子ではなく二原子分子です。",
        // EN (option D): This is the standard enthalpy of <em>combustion</em> of ethanol.
        "3": "これはエタノールの標準<em>燃焼</em>エンタルピーです。",
      },
    },

    // ── r1-2-q026 · mcq · foundation · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q026": {
      // EN: <p>Which species has a standard enthalpy of formation of zero?</p>
      stem: "<p>標準生成エンタルピーが 0 になる物質はどれですか。</p>",
      options: [
        // EN: <span class="chem">O3(g)</span>
        "<span class=\"chem\">O3(g)</span>",
        // EN: <span class="chem">O2(g)</span>
        "<span class=\"chem\">O2(g)</span>",
        // EN: <span class="chem">O(g)</span>
        "<span class=\"chem\">O(g)</span>",
        // EN: <span class="chem">H2O(l)</span>
        "<span class=\"chem\">H2O(l)</span>",
      ],
      hints: [
        // EN: Only an element <em>in its standard state</em> has ΔH<sub>f</sub> = 0.
        "ΔH<sub>f</sub> = 0 になるのは、<em>標準状態の</em>元素だけです。",
      ],
      // EN: <p>An element in its standard state is formed from itself with no change, so its ΔH<sub>f</sub><sup>⦵</sup> is zero. For oxygen the standard state is O<sub>2</sub>(g).</p>
      solution: "<p>標準状態の元素は、自分自身から変化なしにできるので、ΔH<sub>f</sub><sup>⦵</sup> は 0 です。酸素の標準状態は O<sub>2</sub>(g) です。</p>",
      misconception: {
        // EN (option A): Ozone is an element, but not in its standard state. The standard state of oxygen is O<sub>2</sub>(g), so forming O<sub>3</sub> from O<sub>2</sub> has an enthalpy change.
        "0": "オゾンは元素ですが、標準状態ではありません。酸素の標準状態は O<sub>2</sub>(g) なので、O<sub>2</sub> から O<sub>3</sub> をつくるときにはエンタルピー変化があります。",
        // EN (option C): Gaseous oxygen atoms are not the standard state. Making them from O<sub>2</sub> needs energy to break the O=O bond.
        "2": "気体の酸素原子は標準状態ではありません。O<sub>2</sub> からつくるには、O=O 結合を切るエネルギーが必要です。",
        // EN (option D): Water is a compound, and forming it from hydrogen and oxygen releases a lot of energy.
        "3": "水は化合物で、水素と酸素から水ができるときには大きなエネルギーが放出されます。",
      },
    },

    // ── r1-2-q027 · mcq · exam · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q027": {
      // EN: <p>Which equation represents the standard enthalpy of combustion of methanol?</p>
      stem: "<p>メタノールの標準燃焼エンタルピーを表す反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)</span>
        "<span class=\"chem\">2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)</span>",
        // EN: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(g)</span>
        "<span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(g)</span>",
        // EN: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>",
        // EN: <span class="chem">CH3OH(l) + O2(g) -> CO(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH3OH(l) + O2(g) -> CO(g) + 2H2O(l)</span>",
      ],
      hints: [
        // EN: One mole of fuel, complete combustion, standard states at 298 K.
        "燃料 1 mol、完全燃焼、298 K での標準状態です。",
      ],
      // EN: <p>The standard enthalpy of combustion is for one mole of the substance burned completely in oxygen under standard conditions, with products in their standard states: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>.</p>
      solution: "<p>標準燃焼エンタルピーは、標準条件で物質 1 mol が酸素中で完全に燃焼し、生成物が標準状態にあるときの値です：<span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>。</p>",
      misconception: {
        // EN (option A): This is correct chemistry but for 2 mol of methanol. ΔH<sub>c</sub> is per mole of the substance burned.
        "0": "化学としては正しい式ですが、メタノール 2 mol についての式です。ΔH<sub>c</sub> は燃やす物質 1 mol あたりです。",
        // EN (option B): Under standard conditions (298 K) water is a liquid. Using H<sub>2</sub>O(g) gives a different, less exothermic value.
        "1": "標準条件（298 K）では水は液体です。H<sub>2</sub>O(g) を使うと、発熱の度合いが小さい別の値になります。",
        // EN (option D): This is incomplete combustion. ΔH<sub>c</sub> is for complete combustion, with carbon ending as CO<sub>2</sub>.
        "3": "これは不完全燃焼です。ΔH<sub>c</sub> は完全燃焼についての値で、炭素は CO<sub>2</sub> になります。",
      },
    },

    // ── r1-2-q028 · short · exam · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q028": {
      // EN: <p>Deduce the equation, including state symbols, for the reaction whose enthalpy change is the standard enthalpy of formation of glucose, <span class="chem">C6H12O6(s)</span>.</p>
      stem: "<p>グルコース <span class=\"chem\">C6H12O6(s)</span> の標準生成エンタルピーに当たるエンタルピー変化の反応を、状態記号もつけた反応式で導きなさい (deduce)。</p>",
      hints: [
        // EN: Start from the elements in their standard states: carbon is a solid, hydrogen and oxygen are diatomic gases.
        "標準状態の元素から始めます。炭素は固体、水素と酸素は二原子分子の気体です。",
      ],
      // EN: <p>Count atoms in one glucose molecule: 6 C, 12 H (6 H<sub>2</sub>), 6 O (3 O<sub>2</sub>). Do not make 2 mol, and do not write H or O atoms.</p>
      solution: "<p>グルコース 1 分子の原子を数えます：C が 6 個、H が 12 個（H<sub>2</sub> が 6 つ）、O が 6 個（O<sub>2</sub> が 3 つ）。2 mol にしてはいけません。H 原子や O 原子も書いてはいけません。</p>",
      // EN: <p><span class="chem">6C(s) + 6H2(g) + 3O2(g) -> C6H12O6(s)</span></p>
      answer: "<p><span class=\"chem\">6C(s) + 6H2(g) + 3O2(g) -> C6H12O6(s)</span></p>",
      markscheme: [
        // EN: Correct formulas, balanced, forming exactly one mole of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> from C, H<sub>2</sub> and O<sub>2</sub>.
        "化学式が正しく、釣り合っていて、C、H<sub>2</sub>、O<sub>2</sub> からちょうど 1 mol の C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> ができている。",
        // EN: Correct state symbols: C(s), H<sub>2</sub>(g), O<sub>2</sub>(g), C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s).
        "状態記号が正しい：C(s)、H<sub>2</sub>(g)、O<sub>2</sub>(g)、C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s)。",
      ],
    },

    // ── r1-2-q029 · multi · exam · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q029": {
      // EN: <p>Which pairs of enthalpy changes are equal? Select <strong>all</strong> that apply.</p>
      stem: "<p>等しくなるエンタルピー変化の組はどれですか。<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(l)
        "H<sub>2</sub>(g) の ΔH<sub>c</sub><sup>⦵</sup> と H<sub>2</sub>O(l) の ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of C(graphite) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)
        "C(graphite) の ΔH<sub>c</sub><sup>⦵</sup> と CO<sub>2</sub>(g) の ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of CO(g) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)
        "CO(g) の ΔH<sub>c</sub><sup>⦵</sup> と CO<sub>2</sub>(g) の ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(g)
        "H<sub>2</sub>(g) の ΔH<sub>c</sub><sup>⦵</sup> と H<sub>2</sub>O(g) の ΔH<sub>f</sub><sup>⦵</sup>",
      ],
      hints: [
        // EN: Write both equations. If they are the same equation, the enthalpy changes are equal.
        "2 つの反応式を書きます。同じ式になれば、エンタルピー変化は等しくなります。",
      ],
      // EN: <p><span class="chem">H2(g) + ½O2(g) -> H2O(l)</span> is both the combustion of H<sub>2</sub> and the formation of H<sub>2</sub>O(l). <span class="chem">C(s) + O2(g) -> CO2(g)</span> is both the combustion of graphite and the formation of CO<sub>2</sub>.</p>
      solution: "<p><span class=\"chem\">H2(g) + ½O2(g) -> H2O(l)</span> は、H<sub>2</sub> の燃焼であり、同時に H<sub>2</sub>O(l) の生成でもあります。<span class=\"chem\">C(s) + O2(g) -> CO2(g)</span> は、黒鉛の燃焼であり、同時に CO<sub>2</sub> の生成でもあります。</p>",
      misconception: {
        // EN (option C): Burning CO starts from a compound, CO, not from the elements. Its equation is CO + ½O<sub>2</sub> → CO<sub>2</sub>, which is not a formation equation.
        "2": "CO の燃焼は、元素ではなく化合物の CO から始まります。その式は CO + ½O<sub>2</sub> → CO<sub>2</sub> で、生成の式ではありません。",
        // EN (option D): The standard combustion of hydrogen gives liquid water. Gaseous water is a different state with a different enthalpy.
        "3": "水素の標準燃焼では液体の水ができます。気体の水は状態が異なり、エンタルピーも異なります。",
      },
    },

    // ── r1-2-q030 · short · foundation · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q030": {
      // EN: <p>Define the <strong>standard enthalpy of combustion</strong> of a substance.</p>
      stem: "<p>物質の<strong>標準燃焼エンタルピー</strong>を定義しなさい (define)。</p>",
      hints: [
        // EN: Three ideas: how much substance, how completely it burns, and under what conditions.
        "3 つの要素があります。物質の量、どれだけ完全に燃えるか、そしてどんな条件か。",
      ],
      // EN: <p>"One mole" and "completely" are the words most often missing. Standard conditions are 100 kPa and 298 K.</p>
      solution: "<p>「1 mol」と「完全に」は、書き落としやすい言葉です。標準条件は 100 kPa と 298 K です。</p>",
      // EN: <p>The enthalpy change when one mole of a substance is completely burned in (excess) oxygen under standard conditions (100 kPa, 298 K), with all substances in their standard states.</p>
      answer: "<p>標準条件（100 kPa、298 K）で、物質 1 mol が（過剰の）酸素中で完全に燃焼するときのエンタルピー変化。すべての物質は標準状態にある。</p>",
      markscheme: [
        // EN: Enthalpy change when one mole of the substance is burned completely / in excess oxygen.
        "物質 1 mol が完全に（過剰の酸素中で）燃焼するときのエンタルピー変化。",
        // EN: Under standard conditions (100 kPa and 298 K) / with reactants and products in their standard states.
        "標準条件（100 kPa と 298 K）で、または反応物と生成物が標準状態にある。",
      ],
    },

    // ── r1-2-q031 · numeric · foundation · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q031": {
      // EN: <p>Calcium carbonate decomposes when heated: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CaCO3(s)</span></th><td class="num">−1207</td></tr><tr><th scope="row"><span class="chem">CaO(s)</span></th><td class="num">−635</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−394</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of the reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>炭酸カルシウムは加熱すると分解します：<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>与えられた標準生成エンタルピー</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CaCO3(s)</span></th><td class=\"num\">−1207</td></tr><tr><th scope=\"row\"><span class=\"chem\">CaO(s)</span></th><td class=\"num\">−635</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−394</td></tr></tbody></table></div><p>この反応の標準エンタルピー変化を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants).
        "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(生成物) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(反応物)。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = −635 + (−394) = −1029 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = −1207 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1029 − (−1207) = <strong>+178 <span class="unit">kJ mol-1</span></strong></div><p>The reaction is endothermic, which is why limestone has to be heated strongly to decompose.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(生成物) = −635 + (−394) = −1029 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(反応物) = −1207 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1029 − (−1207) = <strong>+178 <span class=\"unit\">kJ mol-1</span></strong></div><p>この反応は吸熱です。石灰石を分解するのに強く加熱しなければならないのは、このためです。</p>",
    },

    // ── r1-2-q032 · mcq · exam · AHL · Reactivity 1.2.4 · 1 mark
    "r1-2-q032": {
      // EN: <p>Use the given data to find the standard enthalpy change for <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H5OH(l)</span></th><td class="num">−278</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−394</td></tr><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">−286</td></tr></tbody></table></div>
      stem: "<p>与えられたデータを使って、<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> の標準エンタルピー変化を求めなさい。</p><div class=\"table-scroll\"><table class=\"data\"><caption>与えられた標準生成エンタルピー</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H5OH(l)</span></th><td class=\"num\">−278</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−394</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">−286</td></tr></tbody></table></div>",
      options: [
        // EN: +1368 <span class="unit">kJ mol-1</span>
        "+1368 <span class=\"unit\">kJ mol-1</span>",
        // EN: −796 <span class="unit">kJ mol-1</span>
        "−796 <span class=\"unit\">kJ mol-1</span>",
        // EN: −1368 <span class="unit">kJ mol-1</span>
        "−1368 <span class=\"unit\">kJ mol-1</span>",
        // EN: −1646 <span class="unit">kJ mol-1</span>
        "−1646 <span class=\"unit\">kJ mol-1</span>",
      ],
      hints: [
        // EN: ΔH<sub>f</sub> of O<sub>2</sub>(g) is zero. Multiply each value by its coefficient.
        "O<sub>2</sub>(g) の ΔH<sub>f</sub> は 0 です。各値に係数をかけます。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1646 − (−278) = <strong>−1368 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(生成物) = 2(−394) + 3(−286) = −788 − 858 = −1646 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(反応物) = −278 + 3(0) = −278 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1646 − (−278) = <strong>−1368 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option A): You used reactants − products. With formation data it is products − reactants.
        "0": "「反応物 − 生成物」を使っています。生成データでは「生成物 − 反応物」です。",
        // EN (option B): You used the ΔH<sub>f</sub> of water once. The equation has 3H<sub>2</sub>O, so multiply by 3.
        "1": "水の ΔH<sub>f</sub> を 1 回しか使っていません。式には 3H<sub>2</sub>O があるので、3 倍します。",
        // EN (option D): You left out the ethanol term. ΔH<sub>f</sub>(ethanol) is not zero; only elements in their standard states, such as O<sub>2</sub>, are zero.
        "3": "エタノールの項が抜けています。ΔH<sub>f</sub>(エタノール) は 0 ではありません。0 になるのは、O<sub>2</sub> のように標準状態の元素だけです。",
      },
    },

    // ── r1-2-q033 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q033": {
      // EN: <p>Propane cannot be made directly from carbon and hydrogen in a calorimeter, but its enthalpy of formation can be found from combustion data.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C(s)</span></th><td class="num">−394</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">−286</td></tr><tr><th scope="row"><span class="chem">C3H8(g)</span></th><td class="num">−2219</td></tr></tbody></table></div><p>Calculate the standard enthalpy of formation of propane, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>プロパンは、熱量計の中で炭素と水素から直接つくることはできませんが、生成エンタルピーは燃焼のデータから求められます。</p><div class=\"table-scroll\"><table class=\"data\"><caption>与えられた標準燃焼エンタルピー</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C(s)</span></th><td class=\"num\">−394</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">−286</td></tr><tr><th scope=\"row\"><span class=\"chem\">C3H8(g)</span></th><td class=\"num\">−2219</td></tr></tbody></table></div><p>プロパンの標準生成エンタルピーを <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Target: <span class="chem">3C(s) + 4H2(g) -> C3H8(g)</span>.
        "目的の式：<span class=\"chem\">3C(s) + 4H2(g) -> C3H8(g)</span>。",
        // EN: With combustion data: Δ<i>H</i> = ΣΔ<i>H</i><sub>c</sub>(reactants) − ΣΔ<i>H</i><sub>c</sub>(products).
        "燃焼データでは：Δ<i>H</i> = ΣΔ<i>H</i><sub>c</sub>(反応物) − ΣΔ<i>H</i><sub>c</sub>(生成物)。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = −2219 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>f</sub><sup>⦵</sup>(C<sub>3</sub>H<sub>8</sub>) = −2326 − (−2219) = <strong>−107 <span class="unit">kJ mol-1</span></strong></div><p>Using products − reactants by mistake gives +107: the right size with the wrong sign. Tables list −104 or −105 kJ mol<sup>−1</sup>; small differences come from rounding of data from different sources.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(反応物) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(生成物) = −2219 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>f</sub><sup>⦵</sup>(C<sub>3</sub>H<sub>8</sub>) = −2326 − (−2219) = <strong>−107 <span class=\"unit\">kJ mol-1</span></strong></div><p>間違えて「生成物 − 反応物」を使うと +107 になり、大きさは合っていても符号が違います。表では −104 や −105 kJ mol<sup>−1</sup> となっています。小さな違いは、別々の出典のデータの丸めから生じます。</p>",
    },

    // ── r1-2-q034 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q034": {
      // EN: <p>In the manufacture of nitric acid, ammonia is oxidized: <span class="chem">4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">−46</td></tr><tr><th scope="row"><span class="chem">NO(g)</span></th><td class="num">+90</td></tr><tr><th scope="row"><span class="chem">H2O(g)</span></th><td class="num">−242</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of the reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>硝酸の製造では、アンモニアが酸化されます：<span class=\"chem\">4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>与えられた標準生成エンタルピー</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">−46</td></tr><tr><th scope=\"row\"><span class=\"chem\">NO(g)</span></th><td class=\"num\">+90</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(g)</span></th><td class=\"num\">−242</td></tr></tbody></table></div><p>この反応の標準エンタルピー変化を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Multiply each ΔH<sub>f</sub> by its coefficient. O<sub>2</sub> counts as zero.
        "各 ΔH<sub>f</sub> に係数をかけます。O<sub>2</sub> は 0 とします。",
        // EN: NO has a positive ΔH<sub>f</sub>; keep its sign.
        "NO の ΔH<sub>f</sub> は正です。符号をそのまま使います。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = 4(+90) + 6(−242) = 360 − 1452 = −1092 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = 4(−46) + 5(0) = −184 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1092 − (−184) = <strong>−908 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(生成物) = 4(+90) + 6(−242) = 360 − 1452 = −1092 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(反応物) = 4(−46) + 5(0) = −184 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1092 − (−184) = <strong>−908 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q035 · mcq · foundation · AHL · Reactivity 1.2.4 · 1 mark
    "r1-2-q035": {
      // EN: <p>Which expression gives the standard enthalpy change of a reaction from standard enthalpies of <strong>combustion</strong>?</p>
      stem: "<p>標準<strong>燃焼</strong>エンタルピーから反応の標準エンタルピー変化を求める式はどれですか。</p>",
      options: [
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(products) − ΣΔH<sub>c</sub><sup>⦵</sup>(reactants)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(生成物) − ΣΔH<sub>c</sub><sup>⦵</sup>(反応物)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) + ΣΔH<sub>c</sub><sup>⦵</sup>(products)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(反応物) + ΣΔH<sub>c</sub><sup>⦵</sup>(生成物)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) − ΣΔH<sub>c</sub><sup>⦵</sup>(products)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(反応物) − ΣΔH<sub>c</sub><sup>⦵</sup>(生成物)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(products) only, because the reactants are burned
        "ΣΔH<sub>c</sub><sup>⦵</sup>(生成物) だけ。反応物は燃やされるから",
      ],
      hints: [
        // EN: Picture the cycle: reactants → combustion products → back up to products.
        "サイクルを思い浮かべましょう。反応物 → 燃焼生成物 → 生成物へ戻る。",
      ],
      // EN: <p>Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products). Both this and the formation formula are in the data booklet; the skill is choosing the right one.</p>
      solution: "<p>Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(反応物) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(生成物)。この式も生成エンタルピーの式も、データブックレットに載っています。大切なのは、正しいほうを選ぶことです。</p>",
      misconception: {
        // EN (option A): That is the order for formation data. Combustion arrows point <em>down</em> from the reactants and products, so the order is reversed.
        "0": "それは生成データの順序です。燃焼の矢印は反応物と生成物から<em>下向き</em>なので、順序が逆になります。",
        // EN (option B): In a cycle one arrow is followed forwards and the other backwards, so one sum is subtracted.
        "1": "サイクルでは、一方の矢印は順向きに、もう一方は逆向きにたどるので、一方の合計を引きます。",
        // EN (option D): Both reactants and products can be burned to the same combustion products; both sums are needed.
        "3": "反応物も生成物も、同じ燃焼生成物まで燃やせます。両方の合計が必要です。",
      },
    },

    // ── r1-2-q036 · numeric · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q036": {
      // EN: <p>The standard enthalpy of combustion of ethanol, <span class="chem">C2H5OH(l)</span>, is −1367 <span class="unit">kJ mol-1</span>. The standard enthalpies of formation of <span class="chem">CO2(g)</span> and <span class="chem">H2O(l)</span> are −394 and −286 <span class="unit">kJ mol-1</span>.</p><p>Calculate the standard enthalpy of formation of ethanol, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>エタノール <span class=\"chem\">C2H5OH(l)</span> の標準燃焼エンタルピーは −1367 <span class=\"unit\">kJ mol-1</span> です。<span class=\"chem\">CO2(g)</span> と <span class=\"chem\">H2O(l)</span> の標準生成エンタルピーは −394 と −286 <span class=\"unit\">kJ mol-1</span> です。</p><p>エタノールの標準生成エンタルピーを <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Write the combustion equation and apply the formation formula to it, with ΔH<sub>f</sub>(ethanol) as the unknown <i>x</i>.
        "燃焼の反応式を書き、ΔH<sub>f</sub>(エタノール) を未知数 <i>x</i> として、生成エンタルピーの式を当てはめます。",
        // EN: −1367 = [2(−394) + 3(−286)] − <i>x</i>.
        "−1367 = [2(−394) + 3(−286)] − <i>x</i>。",
      ],
      // EN: <div class="worked__math"><span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class="unit">kJ mol-1</span></div><div class="worked__math">−1367 = [2(−394) + 3(−286)] − [<i>x</i> + 3(0)]</div><div class="worked__math">−1367 = −1646 − <i>x</i></div><div class="worked__math"><i>x</i> = −1646 + 1367 = <strong>−279 <span class="unit">kJ mol-1</span></strong></div><p>The trick is to see the combustion reaction as just another reaction whose Δ<i>H</i> is known, then solve for the missing formation value. Tables list −278 kJ mol<sup>−1</sup>; the one-unit gap comes from rounding in the data.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">−1367 = [2(−394) + 3(−286)] − [<i>x</i> + 3(0)]</div><div class=\"worked__math\">−1367 = −1646 − <i>x</i></div><div class=\"worked__math\"><i>x</i> = −1646 + 1367 = <strong>−279 <span class=\"unit\">kJ mol-1</span></strong></div><p>コツは、燃焼反応を Δ<i>H</i> がわかっているただの反応とみなし、足りない生成エンタルピーを解くことです。表では −278 kJ mol<sup>−1</sup> です。1 違うのは、データの丸めによるものです。</p>",
    },

    // ── r1-2-q037 · numeric · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q037": {
      // EN: <p>Yeast ferments glucose: <span class="chem">C6H12O6(s) -> 2C2H5OH(l) + 2CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C6H12O6(s)</span></th><td class="num">−2803</td></tr><tr><th scope="row"><span class="chem">C2H5OH(l)</span></th><td class="num">−1367</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of fermentation, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>酵母がグルコースを発酵させます：<span class=\"chem\">C6H12O6(s) -> 2C2H5OH(l) + 2CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>与えられた標準燃焼エンタルピー</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C6H12O6(s)</span></th><td class=\"num\">−2803</td></tr><tr><th scope=\"row\"><span class=\"chem\">C2H5OH(l)</span></th><td class=\"num\">−1367</td></tr></tbody></table></div><p>発酵の標準エンタルピー変化を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: What is the enthalpy of combustion of CO<sub>2</sub>? It cannot burn any further.
        "CO<sub>2</sub> の燃焼エンタルピーはいくらでしょうか。これ以上は燃えません。",
        // EN: ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).
        "ΣΔH<sub>c</sub>(反応物) − ΣΔH<sub>c</sub>(生成物)。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = −2803 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = 2(−1367) + 2(0) = −2734 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −2803 − (−2734) = <strong>−69 <span class="unit">kJ mol-1</span></strong></div><p>CO<sub>2</sub> is already fully oxidized, so it has no enthalpy of combustion: it counts as zero, just as an element counts as zero in a formation calculation.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(反応物) = −2803 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(生成物) = 2(−1367) + 2(0) = −2734 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −2803 − (−2734) = <strong>−69 <span class=\"unit\">kJ mol-1</span></strong></div><p>CO<sub>2</sub> はすでに完全に酸化されているので、燃焼エンタルピーはありません。生成エンタルピーの計算で元素を 0 とするのと同じように、0 とします。</p>",
    },

    // ── r1-2-q038 · short · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q038": {
      // EN: <p>Two students find Δ<i>H</i> for <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O</span>. Student A uses average bond enthalpies and gets −808 <span class="unit">kJ mol-1</span>. Student B uses standard enthalpies of formation (CO<sub>2</sub> −394, H<sub>2</sub>O(l) −286, CH<sub>4</sub> −75 <span class="unit">kJ mol-1</span>) and gets −891 <span class="unit">kJ mol-1</span>.</p><p>Explain why B’s value is more exothermic, and state which value is more reliable for the standard reaction.</p>
      stem: "<p>2 人の生徒が <span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O</span> の Δ<i>H</i> を求めます。生徒 A は平均結合エンタルピーを使い、−808 <span class=\"unit\">kJ mol-1</span> を得ました。生徒 B は標準生成エンタルピー（CO<sub>2</sub> −394、H<sub>2</sub>O(l) −286、CH<sub>4</sub> −75 <span class=\"unit\">kJ mol-1</span>）を使い、−891 <span class=\"unit\">kJ mol-1</span> を得ました。</p><p>B の値のほうがより発熱になる理由を説明し (explain)、標準状態での反応にはどちらの値がより信頼できるかを述べなさい (state)。</p>",
      hints: [
        // EN: Compare the state of water in each method.
        "それぞれの方法での水の状態を比べましょう。",
        // EN: Which data set describes the actual molecules in this reaction?
        "この反応に出てくる実際の分子を表しているのは、どちらのデータでしょうか。",
      ],
      // EN: <div class="worked__math">Check: ΔH (B) = [−394 + 2(−286)] − [−75] = −966 + 75 = −891 <span class="unit">kJ mol-1</span></div><p>Most of the 83 kJ difference is the energy released as 2 mol of water vapour condenses; the rest comes from using average bond enthalpies. Do not blame heat loss: neither value came from an experiment by these students.</p>
      solution: "<div class=\"worked__math\">確認：ΔH (B) = [−394 + 2(−286)] − [−75] = −966 + 75 = −891 <span class=\"unit\">kJ mol-1</span></div><p>83 kJ の差の大部分は、水蒸気 2 mol が凝縮するときに放出されるエネルギーです。残りは、平均結合エンタルピーを使ったことによります。熱の損失を理由にしてはいけません。この生徒たちはどちらの値も実験から得たものではないからです。</p>",
      // EN: <p>Student B’s calculation has water as a liquid, the standard state at 298 K; bond enthalpies refer to gaseous water. Condensing 2 mol of water vapour releases extra energy, so B’s value is more exothermic. B’s value is also built from data measured for these exact compounds, whereas A’s bond enthalpies are averages over many compounds. So B’s value (−891 kJ mol⁻¹) is more reliable for the standard reaction.</p>
      answer: "<p>生徒 B の計算では、水は 298 K での標準状態である液体になっています。結合エンタルピーは気体の水に対する値です。水蒸気 2 mol が凝縮すると余分なエネルギーが放出されるので、B の値のほうがより発熱になります。また B の値は、これらの化合物そのものについて測定したデータから得られていますが、A の結合エンタルピーは多くの化合物にわたる平均値です。したがって、標準状態での反応には B の値 (−891 kJ mol⁻¹) のほうが信頼できます。</p>",
      markscheme: [
        // EN: B has H<sub>2</sub>O as a liquid (standard state) while bond enthalpies apply to gaseous H<sub>2</sub>O.
        "B は H<sub>2</sub>O を液体（標準状態）としているが、結合エンタルピーは気体の H<sub>2</sub>O に対する値である。",
        // EN: Condensation (gas → liquid) releases energy, so the value with liquid water is more exothermic.
        "凝縮（気体 → 液体）ではエネルギーが放出されるので、液体の水を使った値のほうがより発熱になる。",
        // EN: B’s value is more reliable: ΔH<sub>f</sub> data are specific to these compounds, while bond enthalpies are averages.
        "B の値のほうが信頼できる：ΔH<sub>f</sub> のデータはこれらの化合物に特有の値だが、結合エンタルピーは平均値である。",
      ],
    },

    // ── r1-2-q039 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q039": {
      // EN: <p>Use the given standard enthalpies of combustion to calculate the standard enthalpy change for <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span>, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H4(g)</span></th><td class="num">−1411</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">−286</td></tr><tr><th scope="row"><span class="chem">C2H6(g)</span></th><td class="num">−1560</td></tr></tbody></table></div>
      stem: "<p>与えられた標準燃焼エンタルピーを使って、<span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span> の標準エンタルピー変化を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p><div class=\"table-scroll\"><table class=\"data\"><caption>与えられた標準燃焼エンタルピー</caption><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H4(g)</span></th><td class=\"num\">−1411</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">−286</td></tr><tr><th scope=\"row\"><span class=\"chem\">C2H6(g)</span></th><td class=\"num\">−1560</td></tr></tbody></table></div>",
      hints: [
        // EN: ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).
        "ΣΔH<sub>c</sub>(反応物) − ΣΔH<sub>c</sub>(生成物)。",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = −1411 + (−286) = −1697 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = −1560 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1697 − (−1560) = <strong>−137 <span class="unit">kJ mol-1</span></strong></div><p>Compare: average bond enthalpies give −124 <span class="unit">kJ mol-1</span> for the same reaction. The difference comes from using averages.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(反応物) = −1411 + (−286) = −1697 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(生成物) = −1560 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1697 − (−1560) = <strong>−137 <span class=\"unit\">kJ mol-1</span></strong></div><p>比べてみましょう。平均結合エンタルピーでは、同じ反応が −124 <span class=\"unit\">kJ mol-1</span> になります。違いは平均値を使ったことから生じます。</p>",
    },

    // ── r1-2-q040 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q040": {
      // EN: <p>Which equation represents the lattice enthalpy of magnesium chloride, as defined in the IB data booklet?</p>
      stem: "<p>IB のデータブックレットの定義による、塩化マグネシウムの格子エンタルピーを表す反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">MgCl2(s) -> Mg^2+(g) + 2Cl-(g)</span>
        "<span class=\"chem\">MgCl2(s) -> Mg^2+(g) + 2Cl-(g)</span>",
        // EN: <span class="chem">Mg^2+(g) + 2Cl-(g) -> MgCl2(s)</span>
        "<span class=\"chem\">Mg^2+(g) + 2Cl-(g) -> MgCl2(s)</span>",
        // EN: <span class="chem">Mg(s) + Cl2(g) -> MgCl2(s)</span>
        "<span class=\"chem\">Mg(s) + Cl2(g) -> MgCl2(s)</span>",
        // EN: <span class="chem">MgCl2(s) -> Mg(g) + 2Cl(g)</span>
        "<span class=\"chem\">MgCl2(s) -> Mg(g) + 2Cl(g)</span>",
      ],
      hints: [
        // EN: Lattice enthalpy in the booklet is positive. Which process must absorb energy?
        "ブックレットの格子エンタルピーは正です。エネルギーを吸収するはずの過程はどれでしょうか。",
      ],
      // EN: <p>Lattice enthalpy: one mole of a solid ionic compound separated into its gaseous ions. It is always endothermic, e.g. +2540 <span class="unit">kJ mol-1</span> for MgCl<sub>2</sub>.</p>
      solution: "<p>格子エンタルピー：固体のイオン結晶 1 mol を気体のイオンにばらばらにする変化。常に吸熱で、たとえば MgCl<sub>2</sub> では +2540 <span class=\"unit\">kJ mol-1</span> です。</p>",
      misconception: {
        // EN (option B): This is the reverse process, used in some older textbooks. The booklet defines lattice enthalpy as breaking up the lattice, which is endothermic, so the values are positive.
        "1": "これは逆の過程で、古い教科書の一部で使われています。ブックレットは格子エンタルピーを結晶格子をばらばらにする変化と定義していて、これは吸熱なので、値は正です。",
        // EN (option C): This is the enthalpy of formation of MgCl<sub>2</sub>.
        "2": "これは MgCl<sub>2</sub> の生成エンタルピーです。",
        // EN (option D): The lattice separates into gaseous <em>ions</em>, not atoms.
        "3": "結晶格子がばらばらになる先は、気体の原子ではなく気体の<em>イオン</em>です。",
      },
    },

    // ── r1-2-q041 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q041": {
      // EN: <p>In a Born–Haber cycle for sodium chloride, what is the name of the enthalpy change for <span class="chem">Na(s) -> Na(g)</span>?</p>
      stem: "<p>塩化ナトリウムのボルン・ハーバーサイクルで、<span class=\"chem\">Na(s) -> Na(g)</span> のエンタルピー変化の名前は何ですか。</p>",
      options: [
        // EN: Enthalpy of atomization of sodium
        "ナトリウムの原子化エンタルピー",
        // EN: First ionization energy of sodium
        "ナトリウムの第一イオン化エネルギー",
        // EN: Electron affinity of sodium
        "ナトリウムの電子親和力",
        // EN: Lattice enthalpy of sodium
        "ナトリウムの格子エンタルピー",
      ],
      hints: [
        // EN: Solid metal becomes gaseous atoms. What is made?
        "固体の金属が気体の原子になります。何ができているでしょうか。",
      ],
      // EN: <p>Forming one mole of gaseous atoms from an element in its standard state is the enthalpy of atomization. For a metal it is the same as the enthalpy of sublimation.</p>
      solution: "<p>標準状態の元素から気体の原子 1 mol ができる変化は、原子化エンタルピーです。金属では昇華エンタルピーと同じです。</p>",
      misconception: {
        // EN (option B): No electron is removed here, so it is not an ionization energy. Markschemes do not accept "ionization energy" for other steps.
        "1": "ここでは電子は取り除かれていないので、イオン化エネルギーではありません。マークスキームでは、ほかの段階を「ionization energy」と呼ぶことは認められません。",
        // EN (option C): Electron affinity is about adding an electron to a gaseous atom; no electron changes hand here.
        "2": "電子親和力は、気体の原子に電子を加えることです。ここでは電子の受け渡しはありません。",
        // EN (option D): Lattice enthalpy belongs to an ionic compound, not to a metal.
        "3": "格子エンタルピーはイオン結晶についてのもので、金属についてのものではありません。",
      },
    },

    // ── r1-2-q042 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q042": {
      // EN: <p>The first electron affinity of oxygen is −141 <span class="unit">kJ mol-1</span>. Which statement about the second electron affinity of oxygen, <span class="chem">O-(g) + e- -> O^2-(g)</span>, is correct?</p>
      stem: "<p>酸素の第一電子親和力は −141 <span class=\"unit\">kJ mol-1</span> です。酸素の第二電子親和力 <span class=\"chem\">O-(g) + e- -> O^2-(g)</span> について、正しい記述はどれですか。</p>",
      options: [
        // EN: It is negative, because oxygen is very electronegative.
        "酸素は電気陰性度が非常に大きいので、負である。",
        // EN: It is negative and about twice the first electron affinity.
        "負で、第一電子親和力のおよそ 2 倍である。",
        // EN: It is positive, because the electron is added to a negative ion, which repels it.
        "電子が負のイオンに加えられ、反発を受けるので、正である。",
        // EN: It is zero, because O<sup>−</sup> already has a stable octet.
        "O<sup>−</sup> はすでに安定な八隅子をもつので、0 である。",
      ],
      hints: [
        // EN: What is the charge on the species receiving the electron?
        "電子を受け取る粒子の電荷はいくらでしょうか。",
      ],
      // EN: <p>Adding a second electron means pushing it onto a negative ion. The repulsion must be overcome, so the process absorbs energy: the second electron affinity of oxygen is +753 <span class="unit">kJ mol-1</span>.</p>
      solution: "<p>2 個目の電子を加えるとは、負のイオンに電子を押し込むことです。反発に打ち勝たなければならないので、この過程はエネルギーを吸収します。酸素の第二電子親和力は +753 <span class=\"unit\">kJ mol-1</span> です。</p>",
      misconception: {
        // EN (option A): Electronegativity is about attraction for a shared pair in a bond. Here an electron is being forced onto an ion that is already negative.
        "0": "電気陰性度は、結合の中で共有電子対を引きつける力についてのものです。ここでは、すでに負になっているイオンに電子を無理に加えています。",
        // EN (option B): Successive electron affinities do not simply double. The second one has the opposite sign: +753 <span class="unit">kJ mol-1</span> (a typical textbook value).
        "1": "逐次の電子親和力は、単純に 2 倍にはなりません。2 番目は符号が逆で、+753 <span class=\"unit\">kJ mol-1</span>（教科書の代表的な値）です。",
        // EN (option D): O<sup>−</sup> has 7 outer electrons, not 8. The O<sup>2−</sup> ion is stable in a lattice only because the lattice enthalpy repays the energy.
        "3": "O<sup>−</sup> の最外殻電子は 8 個ではなく 7 個です。O<sup>2−</sup> イオンが結晶格子の中で安定なのは、格子エンタルピーがそのエネルギーを補うからにすぎません。",
      },
    },

    // ── r1-2-q043 · numeric · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q043": {
      // EN: <p>Use the data to determine the lattice enthalpy of sodium chloride, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Na (given)</th><td class="num">+107</td></tr><tr><th scope="row">½ × Cl–Cl bond enthalpy (given)</th><td class="num">+121</td></tr><tr><th scope="row">First ionization energy of Na</th><td class="num">+496</td></tr><tr><th scope="row">First electron affinity of Cl</th><td class="num">−349</td></tr><tr><th scope="row">Enthalpy of formation of NaCl(s) (given)</th><td class="num">−411</td></tr></tbody></table></div>
      stem: "<p>データを使って、塩化ナトリウムの格子エンタルピーを <span class=\"unit\">kJ mol-1</span> 単位で求めなさい (determine)。</p><div class=\"table-scroll\"><table class=\"data\"><caption>データ</caption><thead><tr><th scope=\"col\">エンタルピー変化</th><th scope=\"col\" class=\"num\">値 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Na の原子化（与えられた値）</th><td class=\"num\">+107</td></tr><tr><th scope=\"row\">½ × Cl–Cl 結合エンタルピー（与えられた値）</th><td class=\"num\">+121</td></tr><tr><th scope=\"row\">Na の第一イオン化エネルギー</th><td class=\"num\">+496</td></tr><tr><th scope=\"row\">Cl の第一電子親和力</th><td class=\"num\">−349</td></tr><tr><th scope=\"row\">NaCl(s) の生成エンタルピー（与えられた値）</th><td class=\"num\">−411</td></tr></tbody></table></div>",
      hints: [
        // EN: Going round the cycle: ΔH<sub>f</sub> = atomizations + IE + EA − ΔH<sub>latt</sub>.
        "サイクルを一周すると：ΔH<sub>f</sub> = 原子化 + IE + EA − ΔH<sub>latt</sub>。",
        // EN: Rearrange: ΔH<sub>latt</sub> = (107 + 121 + 496 − 349) − (−411).
        "式を変形します：ΔH<sub>latt</sub> = (107 + 121 + 496 − 349) − (−411)。",
      ],
      // EN: <div class="worked__math">Sum of steps to gaseous ions = 107 + 121 + 496 + (−349) = +375 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 375 − (−411) = <strong>+786 <span class="unit">kJ mol-1</span></strong></div><p>This is close to the booklet value, +790 <span class="unit">kJ mol-1</span>. The small difference arises because the data come from different sources. A negative answer means the lattice enthalpy was treated as the formation of the lattice.</p>
      solution: "<div class=\"worked__math\">気体のイオンまでの各段階の合計 = 107 + 121 + 496 + (−349) = +375 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 375 − (−411) = <strong>+786 <span class=\"unit\">kJ mol-1</span></strong></div><p>ブックレットの値 +790 <span class=\"unit\">kJ mol-1</span> に近い値です。小さな違いは、データが別々の出典から来ていることから生じます。答えが負になった場合は、格子エンタルピーを結晶格子の生成として扱っています。</p>",
    },

    // ── r1-2-q044 · numeric · exam · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q044": {
      // EN: <p>Use the data to determine the lattice enthalpy of magnesium oxide, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Mg (given)</th><td class="num">+148</td></tr><tr><th scope="row">½ × O=O bond enthalpy</th><td class="num">+249</td></tr><tr><th scope="row">First ionization energy of Mg</th><td class="num">+738</td></tr><tr><th scope="row">Second ionization energy of Mg (given)</th><td class="num">+1451</td></tr><tr><th scope="row">First electron affinity of O</th><td class="num">−141</td></tr><tr><th scope="row">Second electron affinity of O</th><td class="num">+753</td></tr><tr><th scope="row">Enthalpy of formation of MgO(s) (given)</th><td class="num">−602</td></tr></tbody></table></div>
      stem: "<p>データを使って、酸化マグネシウムの格子エンタルピーを <span class=\"unit\">kJ mol-1</span> 単位で求めなさい (determine)。</p><div class=\"table-scroll\"><table class=\"data\"><caption>データ</caption><thead><tr><th scope=\"col\">エンタルピー変化</th><th scope=\"col\" class=\"num\">値 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Mg の原子化（与えられた値）</th><td class=\"num\">+148</td></tr><tr><th scope=\"row\">½ × O=O 結合エンタルピー</th><td class=\"num\">+249</td></tr><tr><th scope=\"row\">Mg の第一イオン化エネルギー</th><td class=\"num\">+738</td></tr><tr><th scope=\"row\">Mg の第二イオン化エネルギー（与えられた値）</th><td class=\"num\">+1451</td></tr><tr><th scope=\"row\">O の第一電子親和力</th><td class=\"num\">−141</td></tr><tr><th scope=\"row\">O の第二電子親和力</th><td class=\"num\">+753</td></tr><tr><th scope=\"row\">MgO(s) の生成エンタルピー（与えられた値）</th><td class=\"num\">−602</td></tr></tbody></table></div>",
      hints: [
        // EN: Both ionization energies of Mg and both electron affinities of O are needed for Mg<sup>2+</sup> and O<sup>2−</sup>.
        "Mg<sup>2+</sup> と O<sup>2−</sup> には、Mg の 2 つのイオン化エネルギーと、O の 2 つの電子親和力がどちらも必要です。",
        // EN: ΔH<sub>latt</sub> = (sum of steps to gaseous ions) − ΔH<sub>f</sub>.
        "ΔH<sub>latt</sub> = (気体のイオンまでの各段階の合計) − ΔH<sub>f</sub>。",
      ],
      // EN: <div class="worked__math">Sum = 148 + 249 + 738 + 1451 + (−141) + 753 = +3198 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 3198 − (−602) = <strong>+3800 <span class="unit">kJ mol-1</span></strong></div><p>The booklet lists +3791 <span class="unit">kJ mol-1</span>. Values calculated from data of different sources usually differ by a few kJ mol<sup>−1</sup>.</p>
      solution: "<div class=\"worked__math\">合計 = 148 + 249 + 738 + 1451 + (−141) + 753 = +3198 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 3198 − (−602) = <strong>+3800 <span class=\"unit\">kJ mol-1</span></strong></div><p>ブックレットの値は +3791 <span class=\"unit\">kJ mol-1</span> です。別々の出典のデータから計算した値は、たいてい数 kJ mol<sup>−1</sup> 違います。</p>",
    },

    // ── r1-2-q045 · numeric · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q045": {
      // EN: <p>Use the data to determine the lattice enthalpy of calcium oxide, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Ca (given)</th><td class="num">+178</td></tr><tr><th scope="row">½ × O=O bond enthalpy</th><td class="num">+249</td></tr><tr><th scope="row">First ionization energy of Ca</th><td class="num">+590</td></tr><tr><th scope="row">Second ionization energy of Ca (given)</th><td class="num">+1145</td></tr><tr><th scope="row">First electron affinity of O</th><td class="num">−141</td></tr><tr><th scope="row">Second electron affinity of O</th><td class="num">+753</td></tr><tr><th scope="row">Enthalpy of formation of CaO(s) (given)</th><td class="num">−635</td></tr></tbody></table></div>
      stem: "<p>データを使って、酸化カルシウムの格子エンタルピーを <span class=\"unit\">kJ mol-1</span> 単位で求めなさい (determine)。</p><div class=\"table-scroll\"><table class=\"data\"><caption>データ</caption><thead><tr><th scope=\"col\">エンタルピー変化</th><th scope=\"col\" class=\"num\">値 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Ca の原子化（与えられた値）</th><td class=\"num\">+178</td></tr><tr><th scope=\"row\">½ × O=O 結合エンタルピー</th><td class=\"num\">+249</td></tr><tr><th scope=\"row\">Ca の第一イオン化エネルギー</th><td class=\"num\">+590</td></tr><tr><th scope=\"row\">Ca の第二イオン化エネルギー（与えられた値）</th><td class=\"num\">+1145</td></tr><tr><th scope=\"row\">O の第一電子親和力</th><td class=\"num\">−141</td></tr><tr><th scope=\"row\">O の第二電子親和力</th><td class=\"num\">+753</td></tr><tr><th scope=\"row\">CaO(s) の生成エンタルピー（与えられた値）</th><td class=\"num\">−635</td></tr></tbody></table></div>",
      hints: [
        // EN: ΔH<sub>latt</sub> = (sum of the steps to gaseous ions) − ΔH<sub>f</sub>.
        "ΔH<sub>latt</sub> = (気体のイオンまでの各段階の合計) − ΔH<sub>f</sub>。",
      ],
      // EN: <div class="worked__math">Sum = 178 + 249 + 590 + 1145 + (−141) + 753 = +2774 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 2774 − (−635) = <strong>+3409 <span class="unit">kJ mol-1</span></strong></div><p>The booklet lists +3401 <span class="unit">kJ mol-1</span>; the small difference comes from combining data from different sources.</p>
      solution: "<div class=\"worked__math\">合計 = 178 + 249 + 590 + 1145 + (−141) + 753 = +2774 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 2774 − (−635) = <strong>+3409 <span class=\"unit\">kJ mol-1</span></strong></div><p>ブックレットの値は +3401 <span class=\"unit\">kJ mol-1</span> です。小さな違いは、別々の出典のデータを組み合わせたことから生じます。</p>",
    },

    // ── r1-2-q046 · mcq · exam · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q046": {
      // EN: <p>Values in <span class="unit">kJ mol-1</span>: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); first electron affinity of Cl −349; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p><p>What is the lattice enthalpy of MgCl<sub>2</sub>, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>値（<span class=\"unit\">kJ mol-1</span>）：Mg の原子化 +148（与えられる）、Mg の第一・第二イオン化エネルギー +738 と +1451（第二は与えられる）、Cl–Cl 結合エンタルピー 242（与えられる）、Cl の第一電子親和力 −349、MgCl<sub>2</sub>(s) の生成エンタルピー −641（与えられる）。</p><p>MgCl<sub>2</sub> の格子エンタルピーは <span class=\"unit\">kJ mol-1</span> 単位でいくらですか。</p>",
      options: [
        // EN: +2522
        "+2522",
        // EN: +2750
        "+2750",
        // EN: +1071
        "+1071",
        // EN: +1240
        "+1240",
      ],
      hints: [
        // EN: Two chloride ions: two atomizations of chlorine (each ½ × 242) and two electron affinities.
        "塩化物イオンは 2 個です。塩素の原子化が 2 回（それぞれ ½ × 242）、電子親和力が 2 回です。",
      ],
      // EN: <div class="worked__math">Sum = 148 + 738 + 1451 + 2(121) + 2(−349) = +1881 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 1881 − (−641) = <strong>+2522 <span class="unit">kJ mol-1</span></strong></div><p>The booklet value is +2540 <span class="unit">kJ mol-1</span>. A cycle built from data of different sources rarely closes to better than a few tens of kJ mol<sup>−1</sup> for a large lattice enthalpy.</p>
      solution: "<div class=\"worked__math\">合計 = 148 + 738 + 1451 + 2(121) + 2(−349) = +1881 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 1881 − (−641) = <strong>+2522 <span class=\"unit\">kJ mol-1</span></strong></div><p>ブックレットの値は +2540 <span class=\"unit\">kJ mol-1</span> です。別々の出典のデータから作ったサイクルは、格子エンタルピーが大きいと、数十 kJ mol<sup>−1</sup> より正確に閉じることはまれです。</p>",
      misconception: {
        // EN (option B): You formed only one Cl<sup>−</sup> ion. MgCl<sub>2</sub> needs 2 × ½(242) for atomization and 2 × (−349) for electron affinity.
        "1": "Cl<sup>−</sup> イオンを 1 個しかつくっていません。MgCl<sub>2</sub> では、原子化に 2 × ½(242)、電子親和力に 2 × (−349) が必要です。",
        // EN (option C): You left out the second ionization energy. Mg<sup>2+</sup> needs both electrons removed.
        "2": "第二イオン化エネルギーが抜けています。Mg<sup>2+</sup> には電子 2 個を取り除くことが必要です。",
        // EN (option D): You subtracted the enthalpy of formation instead of adding it. ΔH<sub>latt</sub> = (sum of steps) − ΔH<sub>f</sub>, and ΔH<sub>f</sub> is negative.
        "3": "生成エンタルピーを足すべきところで引いています。ΔH<sub>latt</sub> = (各段階の合計) − ΔH<sub>f</sub> で、ΔH<sub>f</sub> は負です。",
      },
    },

    // ── r1-2-q047 · order · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q047": {
      // EN: <p>Without using data, put these compounds in order of lattice enthalpy, <strong>smallest first</strong>. Use the charges and sizes of the ions.</p>
      stem: "<p>データを使わずに、これらの化合物を格子エンタルピーの<strong>小さい順</strong>に並べなさい。イオンの電荷と大きさを使いましょう。</p>",
      options: [
        // EN: <span class="chem">KCl</span>
        "<span class=\"chem\">KCl</span>",
        // EN: <span class="chem">NaCl</span>
        "<span class=\"chem\">NaCl</span>",
        // EN: <span class="chem">NaF</span>
        "<span class=\"chem\">NaF</span>",
        // EN: <span class="chem">CaO</span>
        "<span class=\"chem\">CaO</span>",
        // EN: <span class="chem">MgO</span>
        "<span class=\"chem\">MgO</span>",
      ],
      hints: [
        // EN: Charge matters most: the 2+/2− oxides have far larger lattice enthalpies than the 1+/1− halides.
        "いちばん重要なのは電荷です。2+ と 2− の酸化物は、1+ と 1− のハロゲン化物よりずっと大きな格子エンタルピーをもちます。",
        // EN: With the same charges, smaller ions are closer together and attract more strongly.
        "電荷が同じなら、イオンが小さいほどイオン同士が近くなり、強く引き合います。",
      ],
      // EN: <p>Booklet values: KCl 720 &lt; NaCl 790 &lt; NaF 930 &lt; CaO 3401 &lt; MgO 3791 <span class="unit">kJ mol-1</span>.</p><p>K<sup>+</sup> is larger than Na<sup>+</sup>, and Cl<sup>−</sup> is larger than F<sup>−</sup>, so the attraction rises from KCl to NaF. The oxides have doubly charged ions, so their lattice enthalpies are about four times larger; Mg<sup>2+</sup> is smaller than Ca<sup>2+</sup>.</p>
      solution: "<p>ブックレットの値：KCl 720 &lt; NaCl 790 &lt; NaF 930 &lt; CaO 3401 &lt; MgO 3791 <span class=\"unit\">kJ mol-1</span>。</p><p>K<sup>+</sup> は Na<sup>+</sup> より大きく、Cl<sup>−</sup> は F<sup>−</sup> より大きいので、引力は KCl から NaF へと大きくなります。酸化物は 2 価のイオンをもつので、格子エンタルピーはおよそ 4 倍になります。Mg<sup>2+</sup> は Ca<sup>2+</sup> より小さくなります。</p>",
    },

    // ── r1-2-q048 · short · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q048": {
      // EN: <p>The lattice enthalpy of MgO is 3791 <span class="unit">kJ mol-1</span> and that of NaCl is 790 <span class="unit">kJ mol-1</span>. Explain the difference.</p>
      stem: "<p>MgO の格子エンタルピーは 3791 <span class=\"unit\">kJ mol-1</span>、NaCl は 790 <span class=\"unit\">kJ mol-1</span> です。この違いを説明しなさい (explain)。</p>",
      hints: [
        // EN: Two factors decide the strength of the attraction between ions.
        "イオン間の引力の強さを決める要因は 2 つあります。",
      ],
      // EN: <p>Say <em>ionic</em> radius, not atomic radius: markschemes have insisted on this. "Charge density" is also accepted.</p>
      solution: "<p>原子半径ではなく<em>イオン</em>半径と言いましょう。マークスキームでは、この点が重視されてきました。「Charge density」も認められています。</p>",
      // EN: <p>Mg<sup>2+</sup> and O<sup>2−</sup> have twice the charges of Na<sup>+</sup> and Cl<sup>−</sup>, and the Mg<sup>2+</sup> and O<sup>2−</sup> ions are smaller (smaller ionic radii), so they are closer together. Both make the electrostatic attraction between the ions much stronger, so more energy is needed to separate them.</p>
      answer: "<p>Mg<sup>2+</sup> と O<sup>2−</sup> の電荷は Na<sup>+</sup> と Cl<sup>−</sup> の 2 倍で、Mg<sup>2+</sup> と O<sup>2−</sup> のイオンは小さい（イオン半径が小さい）ので、イオン同士がより近くにあります。どちらもイオン間の静電気的な引力をずっと強くするので、引き離すのにより多くのエネルギーが必要です。</p>",
      markscheme: [
        // EN: Higher ionic charges in MgO (2+ and 2−, compared with 1+ and 1−).
        "MgO ではイオンの電荷が大きい（2+ と 2−。NaCl は 1+ と 1−）。",
        // EN: Smaller ionic radii / ions closer together in MgO, so stronger electrostatic attraction (more energy to separate the ions).
        "MgO ではイオン半径が小さい / イオンがより近いので、静電気的な引力が強い（イオンを引き離すのにより多くのエネルギーが必要）。",
      ],
    },

    // ── r1-2-q049 · multi · foundation · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q049": {
      // EN: <p>Which enthalpy changes in the Born–Haber cycle for sodium oxide, <span class="chem">Na2O</span>, are <strong>exothermic</strong> (negative)? Select <strong>all</strong> that apply.</p>
      stem: "<p>酸化ナトリウム <span class=\"chem\">Na2O</span> のボルン・ハーバーサイクルで、<strong>発熱</strong>（負）のエンタルピー変化はどれですか。<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Atomization of sodium
        "ナトリウムの原子化",
        // EN: First ionization energy of sodium
        "ナトリウムの第一イオン化エネルギー",
        // EN: First electron affinity of oxygen
        "酸素の第一電子親和力",
        // EN: Second electron affinity of oxygen
        "酸素の第二電子親和力",
        // EN: Lattice enthalpy of Na<sub>2</sub>O (booklet convention)
        "Na<sub>2</sub>O の格子エンタルピー（ブックレットの約束）",
        // EN: Enthalpy of formation of Na<sub>2</sub>O
        "Na<sub>2</sub>O の生成エンタルピー",
      ],
      hints: [
        // EN: Only two steps release energy: one adds an electron to a neutral atom, and one makes the stable compound from its elements.
        "エネルギーを放出する段階は 2 つだけです。1 つは中性の原子に電子を加える段階、もう 1 つは元素から安定な化合物をつくる段階です。",
      ],
      // EN: <p>Exothermic: the first electron affinity of O (−141 <span class="unit">kJ mol-1</span>) and the enthalpy of formation of Na<sub>2</sub>O. Every other step is endothermic.</p>
      solution: "<p>発熱なのは、O の第一電子親和力（−141 <span class=\"unit\">kJ mol-1</span>）と Na<sub>2</sub>O の生成エンタルピーです。ほかの段階はすべて吸熱です。</p>",
      misconception: {
        // EN (option A): Turning a solid into a gas always needs energy.
        "0": "固体を気体にするには、常にエネルギーが必要です。",
        // EN (option B): Removing an electron from an atom always needs energy.
        "1": "原子から電子を取り除くには、常にエネルギーが必要です。",
        // EN (option D): The second electron is added to a negative ion and is repelled: +753 <span class="unit">kJ mol-1</span>.
        "3": "2 個目の電子は負のイオンに加えられ、反発を受けます：+753 <span class=\"unit\">kJ mol-1</span>。",
        // EN (option E): In the booklet convention lattice enthalpy is the separation of the lattice, which is endothermic.
        "4": "ブックレットの約束では、格子エンタルピーは結晶格子をばらばらにする変化で、吸熱です。",
      },
    },

    // ── r1-2-q050 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q050": {
      // EN: <p>Use these values (<span class="unit">kJ mol-1</span>) to determine the second electron affinity of oxygen: atomization of Ca +178 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of O −141; lattice enthalpy of CaO +3401; enthalpy of formation of CaO(s) −635 (given).</p>
      stem: "<p>次の値（<span class=\"unit\">kJ mol-1</span>）を使って、酸素の第二電子親和力を求めなさい (determine)：Ca の原子化 +178（与えられる）、½ × O=O 結合エンタルピー +249、Ca の第一・第二イオン化エネルギー +590 と +1145（第二は与えられる）、O の第一電子親和力 −141、CaO の格子エンタルピー +3401、CaO(s) の生成エンタルピー −635（与えられる）。</p>",
      hints: [
        // EN: Write the cycle equation with the second electron affinity as <i>x</i>: −635 = 178 + 249 + 590 + 1145 − 141 + <i>x</i> − 3401.
        "第二電子親和力を <i>x</i> として、サイクルの式を書きます：−635 = 178 + 249 + 590 + 1145 − 141 + <i>x</i> − 3401。",
      ],
      // EN: <div class="worked__math">−635 = 178 + 249 + 590 + 1145 + (−141) + <i>x</i> − 3401</div><div class="worked__math">−635 = <i>x</i> − 1380</div><div class="worked__math"><i>x</i> = <strong>+745 <span class="unit">kJ mol-1</span></strong></div><p>Positive, as expected: the electron is added to O<sup>−</sup>, which repels it. A typical textbook value is +753 <span class="unit">kJ mol-1</span>; data from different sources do not close a cycle exactly.</p>
      solution: "<div class=\"worked__math\">−635 = 178 + 249 + 590 + 1145 + (−141) + <i>x</i> − 3401</div><div class=\"worked__math\">−635 = <i>x</i> − 1380</div><div class=\"worked__math\"><i>x</i> = <strong>+745 <span class=\"unit\">kJ mol-1</span></strong></div><p>予想どおり正です。電子が O<sup>−</sup> に加えられ、反発を受けるからです。教科書の代表的な値は +753 <span class=\"unit\">kJ mol-1</span> で、別々の出典のデータでは、サイクルはぴったりとは閉じません。</p>",
    },

    // ── r1-2-q051 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q051": {
      // EN: <p>Determine the lattice enthalpy of sodium oxide, <span class="chem">Na2O</span>, in <span class="unit">kJ mol-1</span>, from these values (<span class="unit">kJ mol-1</span>): atomization of Na +107 (given); first ionization energy of Na +496; ½ × O=O bond enthalpy +249; first and second electron affinities of O −141 and +753; enthalpy of formation of Na<sub>2</sub>O(s) −414 (given).</p>
      stem: "<p>次の値（<span class=\"unit\">kJ mol-1</span>）から、酸化ナトリウム <span class=\"chem\">Na2O</span> の格子エンタルピーを <span class=\"unit\">kJ mol-1</span> 単位で求めなさい (determine)：Na の原子化 +107（与えられる）、Na の第一イオン化エネルギー +496、½ × O=O 結合エンタルピー +249、O の第一・第二電子親和力 −141 と +753、Na<sub>2</sub>O(s) の生成エンタルピー −414（与えられる）。</p>",
      hints: [
        // EN: Na<sub>2</sub>O contains two Na<sup>+</sup> ions, so the sodium steps are doubled.
        "Na<sub>2</sub>O には Na<sup>+</sup> イオンが 2 個あるので、ナトリウムの段階は 2 倍にします。",
      ],
      // EN: <div class="worked__math">Sum = 2(107) + 2(496) + 249 + (−141) + 753 = 214 + 992 + 249 − 141 + 753 = +2067 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 2067 − (−414) = <strong>+2481 <span class="unit">kJ mol-1</span></strong></div><p>Forgetting to double the sodium steps gives +1878.</p>
      solution: "<div class=\"worked__math\">合計 = 2(107) + 2(496) + 249 + (−141) + 753 = 214 + 992 + 249 − 141 + 753 = +2067 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 2067 − (−414) = <strong>+2481 <span class=\"unit\">kJ mol-1</span></strong></div><p>ナトリウムの段階を 2 倍し忘れると +1878 になります。</p>",
    },

    // ── r1-2-q052 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q052": {
      // EN: <p>Use these values (<span class="unit">kJ mol-1</span>) to determine the first electron affinity of chlorine: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); lattice enthalpy of MgCl<sub>2</sub> +2540; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p>
      stem: "<p>次の値（<span class=\"unit\">kJ mol-1</span>）を使って、塩素の第一電子親和力を求めなさい (determine)：Mg の原子化 +148（与えられる）、Mg の第一・第二イオン化エネルギー +738 と +1451（第二は与えられる）、Cl–Cl 結合エンタルピー 242（与えられる）、MgCl<sub>2</sub> の格子エンタルピー +2540、MgCl<sub>2</sub>(s) の生成エンタルピー −641（与えられる）。</p>",
      hints: [
        // EN: MgCl<sub>2</sub>: two Cl atoms are made (2 × ½ × 242) and two electrons are added, so the electron affinity appears as 2<i>x</i>.
        "MgCl<sub>2</sub>：Cl 原子が 2 個でき（2 × ½ × 242）、電子が 2 個加わるので、電子親和力は 2<i>x</i> として現れます。",
        // EN: −641 = 148 + 738 + 1451 + 242 + 2<i>x</i> − 2540.
        "−641 = 148 + 738 + 1451 + 242 + 2<i>x</i> − 2540。",
      ],
      // EN: <div class="worked__math">−641 = 148 + 738 + 1451 + 2(121) + 2<i>x</i> − 2540</div><div class="worked__math">−641 = 2<i>x</i> + 39</div><div class="worked__math">2<i>x</i> = −680, so <i>x</i> = <strong>−340 <span class="unit">kJ mol-1</span></strong></div><p>Forgetting to halve gives −680. The booklet value is −349 <span class="unit">kJ mol-1</span>; the difference comes from combining data from different sources.</p>
      solution: "<div class=\"worked__math\">−641 = 148 + 738 + 1451 + 2(121) + 2<i>x</i> − 2540</div><div class=\"worked__math\">−641 = 2<i>x</i> + 39</div><div class=\"worked__math\">2<i>x</i> = −680 より、<i>x</i> = <strong>−340 <span class=\"unit\">kJ mol-1</span></strong></div><p>半分にし忘れると −680 になります。ブックレットの値は −349 <span class=\"unit\">kJ mol-1</span> で、違いは別々の出典のデータを組み合わせたことから生じます。</p>",
    },

    // ── r1-2-q053 · short · challenge · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q053": {
      // EN: <p>Forming Mg<sup>2+</sup>(g) and O<sup>2−</sup>(g) from the elements needs about +3200 <span class="unit">kJ mol-1</span>, mostly for the second ionization energy of Mg and the second electron affinity of O. Use the Born–Haber cycle to explain why MgO still forms exothermically, and why "MgO" made of Mg<sup>+</sup> and O<sup>−</sup> ions does not exist.</p>
      stem: "<p>元素から Mg<sup>2+</sup>(g) と O<sup>2−</sup>(g) をつくるには、およそ +3200 <span class=\"unit\">kJ mol-1</span> が必要で、その大部分は Mg の第二イオン化エネルギーと O の第二電子親和力です。ボルン・ハーバーサイクルを使って、それでも MgO が発熱的に生成する理由と、Mg<sup>+</sup> と O<sup>−</sup> のイオンからなる「MgO」が存在しない理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: Compare the energy put in to make the ions with the energy given out when they come together.
        "イオンをつくるために加えるエネルギーと、イオンが集まるときに放出されるエネルギーを比べましょう。",
        // EN: How does the attraction between ions depend on their charges?
        "イオン間の引力は、電荷にどう依存するでしょうか。",
      ],
      // EN: <p>This links Reactivity 1.2.5 to Structure 2.1: lattice enthalpy depends strongly on ionic charge. You are not expected to calculate the lattice enthalpy of the hypothetical compound.</p>
      solution: "<p>これは反応性 1.2.5 と構造 2.1 をつなぐ問題です。格子エンタルピーはイオンの電荷に強く依存します。仮想の化合物の格子エンタルピーを計算する必要はありません。</p>",
      // EN: <p>The 2+ and 2− ions attract each other very strongly, so a very large amount of energy is released when the gaseous ions form the lattice (the reverse of the lattice enthalpy, −3791 kJ mol⁻¹). This is larger than the energy needed to make the ions, so ΔH<sub>f</sub> is negative. A lattice of Mg<sup>+</sup> and O<sup>−</sup> ions would save the second IE and second EA, but with only single charges its lattice enthalpy would be far smaller (roughly a quarter), so overall it would be much less stable than Mg<sup>2+</sup>O<sup>2−</sup>.</p>
      answer: "<p>2+ と 2− のイオンは互いに非常に強く引き合うので、気体のイオンが結晶格子をつくるときには非常に大きなエネルギーが放出されます（格子エンタルピーの逆で、−3791 kJ mol⁻¹）。これはイオンをつくるのに必要なエネルギーより大きいので、ΔH<sub>f</sub> は負になります。Mg<sup>+</sup> と O<sup>−</sup> のイオンからなる格子では、第二 IE と第二 EA が不要になりますが、電荷が 1 価だけなので格子エンタルピーははるかに小さくなり（およそ 4 分の 1）、全体として Mg<sup>2+</sup>O<sup>2−</sup> よりずっと不安定になります。</p>",
      markscheme: [
        // EN: Energy released when the gaseous 2+ and 2− ions form the lattice (−ΔH<sub>latt</sub>, about 3800 kJ mol⁻¹) is greater than the energy needed to form the ions, so ΔH<sub>f</sub> is negative.
        "気体の 2+ と 2− のイオンが結晶格子をつくるときに放出されるエネルギー（−ΔH<sub>latt</sub>、約 3800 kJ mol⁻¹）が、イオンをつくるのに必要なエネルギーより大きいので、ΔH<sub>f</sub> は負になる。",
        // EN: With 1+ and 1− charges the lattice enthalpy would be much smaller (weaker attraction), which would not make up for it; so Mg<sup>2+</sup>O<sup>2−</sup> is the more stable compound.
        "1+ と 1− の電荷では、格子エンタルピーははるかに小さく（引力が弱く）、それを補えない。したがって Mg<sup>2+</sup>O<sup>2−</sup> のほうが安定な化合物である。",
      ],
    },

  }
});
