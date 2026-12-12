/* r1-2 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-2', {
  strings: {

    // page title (browser tab)
    "Reactivity 1.2 Energy cycles in reactions | IB Chem Lab": "反応性 1.2 反応のエネルギーサイクル | IB Chem Lab",

    // Energy cycles in reactions > page header > p
    "Reactivity 1.2": "反応性 1.2",

    // Energy cycles in reactions > page header > h1
    "Energy cycles in reactions": "反応のエネルギーサイクル",

    // Energy cycles in reactions > page header > span
    "How does application of the law of conservation of energy help us to predict energy changes during reactions?": "エネルギー保存の法則を使うと、反応中のエネルギー変化をどのように予測できるのでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "Energy cannot be created or destroyed. This whole topic uses that one law to work out enthalpy changes you cannot measure directly. Bond enthalpies and Hess’s law with given equations are SL and HL core. Formation and combustion data and Born–Haber cycles are Additional HL. Tick each item when you can do it without notes.": "エネルギーは作り出すことも消し去ることもできません。このトピックでは、この 1 つの法則を使って、直接測れないエンタルピー変化を求めます。結合エンタルピーと、与えられた反応式を使うヘスの法則は SL と HL の共通内容です。生成エンタルピーと燃焼エンタルピーのデータ、およびボルン・ハーバーサイクルは HL 追加内容です。ノートを見ずにできるようになったら、各項目にチェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "Explain that bond breaking absorbs energy and bond forming releases energy, and use this to say why a reaction is exothermic or endothermic.": "結合の切断はエネルギーを吸収し、結合の形成はエネルギーを放出することを説明し、これを使って反応が発熱か吸熱かを述べる。",

    // What you need to be able to do > checklist > span
    "Calculate Δ<i>H</i> of a reaction from average bond enthalpies, counting every bond broken and formed.": "切れる結合と生じる結合をすべて数えて、平均結合エンタルピーから反応の Δ<i>H</i> を計算する。",

    // What you need to be able to do > checklist > span
    "Explain why bond enthalpy values are averages, and why a Δ<i>H</i> found from them can differ from a measured value.": "結合エンタルピーの値が平均値である理由と、それから求めた Δ<i>H</i> が測定値と異なることがある理由を説明する。",

    // What you need to be able to do > checklist > span
    "State Hess’s law and link it to the conservation of energy.": "ヘスの法則を述べ、エネルギー保存の法則と結びつける。",

    // What you need to be able to do > checklist > span
    "Reverse, multiply and add given thermochemical equations to find an unknown Δ<i>H</i>.": "与えられた熱化学方程式を逆向きにしたり、何倍かにしたり、足し合わせたりして、未知の Δ<i>H</i> を求める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Define the standard enthalpies of formation and combustion, and write their equations with state symbols.": "標準生成エンタルピーと標準燃焼エンタルピーを定義し、状態記号をつけてそれらの反応式を書く。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate Δ<i>H</i><sup>⦵</sup> of a reaction from enthalpies of formation.": "生成エンタルピーから反応の Δ<i>H</i><sup>⦵</sup> を計算する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate Δ<i>H</i><sup>⦵</sup> of a reaction from enthalpies of combustion.": "燃焼エンタルピーから反応の Δ<i>H</i><sup>⦵</sup> を計算する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Name each step of a Born–Haber cycle and read its sign and value from a diagram.": "ボルン・ハーバーサイクルの各段階に名前をつけ、図から符号と値を読み取る。",

    // What you need to be able to do > checklist > Additional HL > span
    "Determine a lattice enthalpy, an enthalpy of formation or another missing value from a Born–Haber cycle for univalent and divalent ions.": "1 価と 2 価のイオンについて、ボルン・ハーバーサイクルから格子エンタルピー、生成エンタルピーなど不足している値を求める。",

    // Bond breaking absorbs energy, bond forming releases it > data-toc attribute
    "Bond enthalpies": "結合エンタルピー",

    // Bond breaking absorbs energy, bond forming releases it > h2
    "Bond breaking absorbs energy, bond forming releases it": "結合の切断はエネルギーを吸収し、結合の形成はエネルギーを放出する",

    // Bond breaking absorbs energy, bond forming releases it > p
    "Two bonded atoms attract each other. To pull them apart you have to put energy in, so <strong>breaking a bond is always endothermic</strong>. When the bond forms again, the same energy comes out, so <strong>forming a bond is always exothermic</strong>.": "結合している 2 つの原子は互いに引き合っています。引き離すにはエネルギーを加える必要があるので、<strong>結合の切断は常に吸熱</strong>です。結合がもう一度できるときは同じ大きさのエネルギーが出ていくので、<strong>結合の形成は常に発熱</strong>です。",

    // Bond breaking absorbs energy, bond forming releases it > p
    "A chemical reaction does both. The bonds in the reactants break, and the bonds in the products form. Whether the whole reaction is exothermic depends on which is bigger.": "化学反応では、この両方が起こります。反応物の結合が切れ、生成物の結合ができます。反応全体が発熱になるかどうかは、どちらが大きいかで決まります。",

    // Bond breaking absorbs energy, bond forming releases it > li
    "More energy released forming bonds than absorbed breaking them: <b>exothermic</b>, Δ<i>H</i> negative.": "結合の形成で放出するエネルギーが、結合の切断で吸収するエネルギーより大きい場合は<b>発熱</b>で、Δ<i>H</i> は負です。",

    // Bond breaking absorbs energy, bond forming releases it > li
    "More energy absorbed breaking bonds than released forming them: <b>endothermic</b>, Δ<i>H</i> positive.": "結合の切断で吸収するエネルギーが、結合の形成で放出するエネルギーより大きい場合は<b>吸熱</b>で、Δ<i>H</i> は正です。",

    // Bond breaking absorbs energy, bond forming releases it > common mistake > p
    "“Burning fuel releases energy, so breaking the bonds in the fuel releases energy.” No. Breaking bonds always takes energy in. The energy from a fuel comes from forming the strong C=O and O–H bonds in the products.": "「燃料が燃えるとエネルギーが放出されるので、燃料の結合が切れるときにエネルギーが放出される。」これは間違いです。結合を切るときは必ずエネルギーが必要です。燃料から得られるエネルギーは、生成物にある強い C=O 結合と O–H 結合ができるときに出てきます。",

    // Bond breaking absorbs energy, bond forming releases it > h3
    "Average bond enthalpy": "平均結合エンタルピー",

    // Bond breaking absorbs energy, bond forming releases it > p
    "The <dfn data-def=\"The energy needed to break one mole of a given bond in gaseous molecules, averaged over a range of similar compounds.\">average bond enthalpy</dfn> is the energy needed to break one mole of a given bond in gaseous molecules, averaged over many compounds. A C–H bond in methane is not quite the same as a C–H bond in ethanol, so the table gives one average value for all of them.": "<dfn data-def=\"気体分子中の特定の結合 1 mol を切るのに必要なエネルギーを、似た化合物の範囲で平均した値。\">平均結合エンタルピー <span class=\"en-term\">(average bond enthalpy)</span></dfn>は、気体分子中の特定の結合 1 mol を切るのに必要なエネルギーを、多くの化合物で平均した値です。メタンの C–H 結合とエタノールの C–H 結合はまったく同じではないので、表ではそれらすべてに 1 つの平均値を示しています。",

    // Bond breaking absorbs energy, bond forming releases it > data-def attribute
    "The energy needed to break one mole of a given bond in gaseous molecules, averaged over a range of similar compounds.": "気体分子中の特定の結合 1 mol を切るのに必要なエネルギーを、似た化合物の範囲で平均した値。",

    // Bond breaking absorbs energy, bond forming releases it > table > caption
    "Average bond enthalpies used on this page (kJ mol<sup>−1</sup>)": "このページで使う平均結合エンタルピー (kJ mol<sup>−1</sup>)",

    // Bond breaking absorbs energy, bond forming releases it > table > th
    "Bond": "結合",

    // Bond breaking absorbs energy, bond forming releases it > table > th
    // Born–Haber cycles > table > Additional HL > th
    "kJ mol<sup>−1</sup>": "kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > data booklet note > p
    "Average bond enthalpies are in the data booklet. Use the booklet values, not older tables (for example C–H 412 or O=O 496): the final answer must match the booklet. The booklet lists more bonds than the table above (Cl–Cl and N≡N among them). Where a question here needs one that is not in the table, it prints the value as given data.": "平均結合エンタルピーはデータブックレットに載っています。古い表の値（たとえば C–H 412 や O=O 496）ではなく、必ずブックレットの値を使ってください。最終的な答えがブックレットと一致する必要があります。ブックレットには上の表より多くの結合が載っています（Cl–Cl や N≡N など）。ここで表にない結合が必要な問題では、その値が与えられたデータとして示されます。",

    // Bond breaking absorbs energy, bond forming releases it > equation > maths line
    "Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed)": "Δ<i>H</i> = Σ(切れる結合) − Σ(できる結合)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "enthalpy change of the reaction as written <span class=\"unit\">kJ mol-1</span>": "書かれたとおりの反応のエンタルピー変化 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > equation > dt
    "Σ(bonds broken)": "Σ(切れる結合)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "total of the bond enthalpies of all bonds in the reactants <span class=\"unit\">kJ mol-1</span>": "反応物にあるすべての結合の結合エンタルピーの合計 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > equation > dt
    "Σ(bonds formed)": "Σ(できる結合)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "total of the bond enthalpies of all bonds in the products <span class=\"unit\">kJ mol-1</span>": "生成物にあるすべての結合の結合エンタルピーの合計 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > p
    "This relationship is not one of the data booklet equations (the booklet gives the bond enthalpy values, not this rule), so learn it. It reads “energy in minus energy out”. Every species must be a gas for it to apply.": "この関係はデータブックレットの式ではありません（ブックレットにあるのは結合エンタルピーの値で、この規則ではありません）。自分で覚えましょう。「入るエネルギー − 出るエネルギー」と読みます。使えるのは、すべての物質が気体のときだけです。",

    // Bond breaking absorbs energy, bond forming releases it > widget > data-title attribute
    "Bond-enthalpy calculator": "結合エンタルピーの計算ツール",

    // Bond breaking absorbs energy, bond forming releases it > widget > figcaption
    "Choose a reaction to see every bond broken and formed, and the energy-level diagram: up to separated atoms, then down to the products. Switch to “Only bonds that change” to see that bonds on both sides cancel.": "反応を選ぶと、切れる結合とできる結合のすべてと、エネルギー準位図が表示されます。図は、いったん原子にばらばらになるところまで上がり、そこから生成物まで下がります。「変化する結合だけ」に切り替えると、両辺にある結合が打ち消し合うことがわかります。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > h3
    "Combustion of propane from bond enthalpies": "結合エンタルピーによるプロパンの燃焼の計算",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Use average bond enthalpies to calculate the enthalpy change for <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(g)</span>.": "平均結合エンタルピーを使って、<span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(g)</span> のエンタルピー変化を計算しなさい。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Draw every structure": "すべての構造を描く",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "You cannot count bonds you cannot see. Propane is CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>.": "見えない結合は数えられません。プロパンは CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub> です。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Total the bonds broken": "切れる結合を合計する",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Multiply by the coefficients: 5 molecules of O<sub>2</sub> means 5 O=O bonds.": "係数をかけます。O<sub>2</sub> が 5 分子なら、O=O 結合は 5 本です。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > maths line
    "broken = 2(346) + 8(414) + 5(498) = 692 + 3312 + 2490 = +6494 kJ mol<sup>−1</sup>": "切れる結合 = 2(346) + 8(414) + 5(498) = 692 + 3312 + 2490 = +6494 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Total the bonds formed": "できる結合を合計する",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "3CO<sub>2</sub> has 6 C=O bonds; 4H<sub>2</sub>O has 8 O–H bonds.": "3CO<sub>2</sub> には C=O 結合が 6 本、4H<sub>2</sub>O には O–H 結合が 8 本あります。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > maths line
    "formed = 6(804) + 8(463) = 4824 + 3704 = 8528 kJ mol<sup>−1</sup>": "できる結合 = 6(804) + 8(463) = 4824 + 3704 = 8528 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Subtract, and give the sign": "引き算をして、符号をつける",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Energy in minus energy out. The answer is negative, so the reaction is exothermic, as a combustion must be.": "入るエネルギー − 出るエネルギーです。答えは負なので、燃焼であれば当然のことですが、この反応は発熱です。",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Δ<i>H</i> = −2034 kJ mol<sup>−1</sup>": "Δ<i>H</i> = −2034 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > aria-label attribute
    "Bar-by-bar energy diagram for the combustion of propane, drawn to scale. Bonds broken, two C–C, eight C–H and five O=O, lift the energy by 6494 kilojoules per mole to separated atoms. Bonds formed, six C=O and eight O–H, release 8528. The net change, delta H, is minus 2034.": "プロパンの燃焼を、縮尺どおりに棒で表したエネルギー図です。切れる結合は C–C が 2 本、C–H が 8 本、O=O が 5 本で、エネルギーを 1 mol あたり 6494 キロジュール押し上げ、ばらばらの原子の状態にします。できる結合は C=O が 6 本、O–H が 8 本で、8528 を放出します。正味の変化 ΔH は −2034 です。",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    // Hess’s law with formation and combustion data > Additional HL > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "reactants": "反応物",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    "separated atoms": "ばらばらの原子",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    // Hess’s law with formation and combustion data > Additional HL > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "products": "生成物",

    // Bond breaking absorbs energy, bond forming releases it > figcaption
    "The worked example above, drawn to scale. Each bar is one kind of bond, as long as its total bond enthalpy: the three bars up are the energy you pay, the two bars down are the energy you get back. The second set is bigger, so Δ<i>H</i> is negative.": "上の例題を縮尺どおりに描いた図です。1 本の棒が 1 種類の結合を表し、長さはその結合エンタルピーの合計です。上向きの 3 本は支払うエネルギー、下向きの 2 本は返ってくるエネルギーです。後者のほうが大きいので、Δ<i>H</i> は負になります。",

    // Bond breaking absorbs energy, bond forming releases it > try it > p
    "Use average bond enthalpies to calculate Δ<i>H</i> for the combustion of gaseous ethanol: <span class=\"chem\">C2H5OH(g) + 3O2(g) -&gt; 2CO2(g) + 3H2O(g)</span>. Ethanol is CH<sub>3</sub>–CH<sub>2</sub>–O–H.": "平均結合エンタルピーを使って、気体のエタノールの燃焼 <span class=\"chem\">C2H5OH(g) + 3O2(g) -&gt; 2CO2(g) + 3H2O(g)</span> の Δ<i>H</i> を計算しなさい。エタノールは CH<sub>3</sub>–CH<sub>2</sub>–O–H です。",

    // Bond breaking absorbs energy, bond forming releases it > try it > li
    "Ethanol has 1 C–C, 5 C–H, 1 C–O and 1 O–H bond. Do not forget the three O=O.": "エタノールには C–C が 1 本、C–H が 5 本、C–O が 1 本、O–H が 1 本あります。3 本の O=O を忘れないようにしましょう。",

    // Bond breaking absorbs energy, bond forming releases it > try it > li
    "Broken = 346 + 5(414) + 358 + 463 + 3(498). Formed = 4(804) + 6(463).": "切れる結合 = 346 + 5(414) + 358 + 463 + 3(498)。できる結合 = 4(804) + 6(463)。",

    // Bond breaking absorbs energy, bond forming releases it > try it > maths line
    "broken = 346 + 2070 + 358 + 463 + 1494 = 4731 kJ mol<sup>−1</sup>": "切れる結合 = 346 + 2070 + 358 + 463 + 1494 = 4731 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > try it > maths line
    "formed = 3216 + 2778 = 5994 kJ mol<sup>−1</sup>": "できる結合 = 3216 + 2778 = 5994 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > h3
    "Why bond-enthalpy answers are only estimates": "結合エンタルピーで求めた答えが推定値にすぎない理由",

    // Bond breaking absorbs energy, bond forming releases it > p
    "An accurate measured value for burning liquid ethanol to liquid water is about −1367 kJ mol<sup>−1</sup>, but bond enthalpies give −1263 kJ mol<sup>−1</sup>. There are two reasons, and you need both.": "液体のエタノールが燃えて液体の水になるときの正確な測定値は約 −1367 kJ mol<sup>−1</sup> ですが、結合エンタルピーからは −1263 kJ mol<sup>−1</sup> になります。理由は 2 つあり、両方とも書けるようにしておく必要があります。",

    // Bond breaking absorbs energy, bond forming releases it > li
    "<b>They are averages.</b> The real strength of a bond depends a little on the rest of the molecule, so the average is never exactly right for one particular compound.": "<b>平均値であること。</b>結合の本当の強さは、分子のほかの部分によって少し変わります。そのため、平均値が特定の化合物にぴったり合うことはありません。",

    // Bond breaking absorbs energy, bond forming releases it > li
    "<b>They apply to gases.</b> Under standard conditions ethanol and water are liquids. When water vapour condenses, extra energy is released, and a bond-enthalpy calculation leaves it out.": "<b>気体に対する値であること。</b>標準条件ではエタノールも水も液体です。水蒸気が凝縮するときには余分なエネルギーが放出されますが、結合エンタルピーの計算ではこれが含まれません。",

    // Bond breaking absorbs energy, bond forming releases it > exam tip (shown in English + translation) > p
    "Markschemes give one mark for each step: Σ(bonds broken), Σ(bonds formed), then Δ<i>H</i> with its sign. Show both totals, so a slip in one still lets the others score. When asked why the value differs from experiment, write “average values” and “bond enthalpies refer to the gaseous state”. “Heat loss” does not score: no experiment was done.": "マークスキームでは、Σ(切れる結合)、Σ(できる結合)、符号つきの Δ<i>H</i> の各段階に 1 点ずつ与えられます。2 つの合計をどちらも書いておけば、片方を間違えても残りの点が取れます。値が実験と違う理由を問われたら、「average values」と「bond enthalpies refer to the gaseous state」と書きます。「Heat loss」は得点になりません。実験をしていないからです。",

    // Bond breaking absorbs energy, bond forming releases it > not needed for IB > p
    "You do not need to learn any bond enthalpy values; they are in the data booklet. You also do not need the difference between a bond dissociation enthalpy for one particular molecule and an average bond enthalpy, beyond knowing that the booklet values are averages.": "結合エンタルピーの値を覚える必要はありません。データブックレットに載っています。また、ある分子の結合解離エンタルピーと平均結合エンタルピーの違いも、ブックレットの値が平均値であることを知っていれば、それ以上は必要ありません。",

    // Bond breaking absorbs energy, bond forming releases it > data-title attribute
    "Bond enthalpies: quick check": "結合エンタルピー：確認テスト",

    // Hess’s law: the route does not matter > data-toc attribute
    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Hess’s law": "ヘスの法則",

    // Hess’s law: the route does not matter > h2
    "Hess’s law: the route does not matter": "ヘスの法則：経路は関係ない",

    // Hess’s law: the route does not matter > p
    "<dfn data-def=\"The enthalpy change for a reaction is independent of the pathway between the initial and final states.\">Hess’s law</dfn>: the enthalpy change for a reaction is independent of the pathway between the initial and final states.": "<dfn data-def=\"反応のエンタルピー変化は、始状態と終状態の間の経路によらない。\">ヘスの法則 <span class=\"en-term\">(Hess’s law)</span></dfn>：反応のエンタルピー変化は、始状態と終状態の間の経路によりません。",

    // Hess’s law: the route does not matter > data-def attribute
    "The enthalpy change for a reaction is independent of the pathway between the initial and final states.": "反応のエンタルピー変化は、始状態と終状態の間の経路によらない。",

    // Hess’s law: the route does not matter > p
    "It has to be true. If one route from A to B gave out more energy than another, you could go from A to B by the first route and back by the second, and end up where you started with energy to spare. That would create energy, and energy is conserved.": "これは成り立つはずの法則です。A から B へ行く経路の一方が他方より多くのエネルギーを出すとすると、最初の経路で A から B へ行き、もう一方の経路で戻れば、エネルギーを余らせたまま元の場所に戻れてしまいます。それではエネルギーを作り出すことになり、エネルギー保存の法則に反します。",

    // Hess’s law: the route does not matter > key idea > p
    "Hess’s law lets you find an enthalpy change that is hard or impossible to measure, from other enthalpy changes that you can measure. You build a cycle: two routes between the same start and finish must have the same total Δ<i>H</i>.": "ヘスの法則を使うと、測定しにくい、あるいは測定できないエンタルピー変化を、測定できる別のエンタルピー変化から求められます。サイクルを作ります。同じ出発点から同じ到着点までの 2 つの経路は、Δ<i>H</i> の合計が等しくなります。",

    // Hess’s law: the route does not matter > aria-label attribute
    "Hess cycle. Carbon and oxygen at top left, carbon monoxide and half an oxygen at top right, carbon dioxide at the bottom. Direct arrow along the top: delta H wanted. Arrow from top left down to carbon dioxide: minus 394. Arrow from top right down to carbon dioxide: minus 283.": "ヘスサイクルの図です。左上に炭素と酸素、右上に一酸化炭素と酸素の半分、下に二酸化炭素があります。上辺の直接の矢印は、求めたい ΔH です。左上から二酸化炭素への下向きの矢印は −394、右上から二酸化炭素への下向きの矢印は −283 です。",

    // Hess’s law: the route does not matter > figcaption
    "Two routes from carbon and oxygen to carbon dioxide. Direct: −394 kJ mol<sup>−1</sup>. Indirect: through carbon monoxide. So Δ<i>H</i> + (−283) = −394.": "炭素と酸素から二酸化炭素までの 2 つの経路。直接の経路は −394 kJ mol<sup>−1</sup>。間接の経路は一酸化炭素を経由します。したがって Δ<i>H</i> + (−283) = −394 です。",

    // Hess’s law: the route does not matter > h3
    "Three rules for combining equations": "反応式を組み合わせる 3 つの規則",

    // Hess’s law: the route does not matter > p
    "A Δ<i>H</i> value belongs to its equation exactly as written. So when you change the equation, change Δ<i>H</i> in the same way.": "Δ<i>H</i> の値は、書かれたとおりの反応式に対応しています。したがって、反応式を変えたら、Δ<i>H</i> も同じように変えます。",

    // Hess’s law: the route does not matter > table > caption
    "What happens to Δ<i>H</i>": "Δ<i>H</i> はどうなるか",

    // Hess’s law: the route does not matter > table > th
    "You do this to the equation": "反応式にすること",

    // Hess’s law: the route does not matter > table > th
    "Do this to Δ<i>H</i>": "Δ<i>H</i> にすること",

    // Hess’s law: the route does not matter > table > th
    "Reverse it (swap sides)": "逆向きにする（両辺を入れ替える）",

    // Hess’s law: the route does not matter > table > td
    "Change the sign": "符号を変える",

    // Hess’s law: the route does not matter > table > th
    "Multiply it by a number (for example 2 or ½)": "数（たとえば 2 や ½）をかける",

    // Hess’s law: the route does not matter > table > td
    "Multiply by the same number": "同じ数をかける",

    // Hess’s law: the route does not matter > table > th
    "Add it to another equation": "ほかの反応式に足す",

    // Hess’s law: the route does not matter > table > td
    "Add the two Δ<i>H</i> values": "2 つの Δ<i>H</i> を足す",

    // Hess’s law: the route does not matter > aria-label attribute
    "Three panels. Reverse: an arrow from A to B with delta H minus 100 becomes an arrow from B to A with plus 100. Multiply: doubling the amount doubles the arrow, from minus 100 to minus 200. Add: two steps of minus 100 and minus 50 add to a single arrow of minus 150.": "3 つの図です。逆向き：ΔH が −100 の A から B への矢印は、+100 の B から A への矢印になります。かける：量が 2 倍になると矢印も 2 倍になり、−100 から −200 になります。足す：−100 と −50 の 2 つの段階を足すと、−150 の 1 本の矢印になります。",

    // Hess’s law: the route does not matter > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "Reverse": "逆向き",

    // Hess’s law: the route does not matter > figure label
    "change the sign": "符号を変える",

    // Hess’s law: the route does not matter > figure label
    "Multiply": "かける",

    // Hess’s law: the route does not matter > figure label
    "scale ΔH the same way": "ΔH も同じ倍にする",

    // Hess’s law: the route does not matter > figure label
    "twice the amount": "量が 2 倍",

    // Hess’s law: the route does not matter > figure label
    "Add": "足す",

    // Hess’s law: the route does not matter > figure label
    "add the ΔH values": "ΔH を足す",

    // Hess’s law: the route does not matter > figure label
    "two steps = one route": "2 段階 = 1 経路",

    // Hess’s law: the route does not matter > figcaption
    "The three rules as arrows. The length of an arrow is its Δ<i>H</i>: reverse it and it points the other way, double the amounts and it doubles, join two steps and the lengths add.": "3 つの規則を矢印で表した図です。矢印の長さが Δ<i>H</i> です。逆向きにすると矢印の向きが反対になり、量を 2 倍にすると 2 倍の長さになり、2 つの段階をつなぐと長さが足されます。",

    // Hess’s law: the route does not matter > p
    "The method: write the target equation; reverse any given equation that has a target substance on the wrong side; multiply so that the amounts match; add, cancel anything that appears on both sides, and check you have the target.": "手順：求めたい反応式を書きます。目的の物質が反対側にある反応式は逆向きにします。量がそろうように何倍かします。足し合わせて、両辺にあるものを打ち消し、目的の式になっていることを確かめます。",

    // Hess’s law: the route does not matter > worked example > h3
    "The enthalpy change for making carbon monoxide": "一酸化炭素ができるときのエンタルピー変化",

    // Hess’s law: the route does not matter > worked example > p
    "Carbon always burns partly to CO<sub>2</sub>, so Δ<i>H</i> for <span class=\"chem\">C(s) + ½O2(g) -&gt; CO(g)</span> cannot be measured directly. Find it from:": "炭素は必ず一部が CO<sub>2</sub> になって燃えるので、<span class=\"chem\">C(s) + ½O2(g) -&gt; CO(g)</span> の Δ<i>H</i> を直接測ることはできません。次の 2 つから求めます。",

    // Hess’s law: the route does not matter > worked example > p
    "<span class=\"chem\">C(s) + O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>1</sub> = −394 kJ mol<sup>−1</sup>": "<span class=\"chem\">C(s) + O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>1</sub> = −394 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > p
    "<span class=\"chem\">CO(g) + ½O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>2</sub> = −283 kJ mol<sup>−1</sup>": "<span class=\"chem\">CO(g) + ½O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>2</sub> = −283 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Check which side each target substance is on": "目的の物質がどちら側にあるかを確かめる",

    // Hess’s law: the route does not matter > worked example > p
    "C is a reactant in the target and in equation 1, so keep equation 1. CO is a product in the target but a reactant in equation 2, so reverse equation 2.": "C は目的の式でも式 1 でも反応物なので、式 1 はそのまま使います。CO は目的の式では生成物ですが、式 2 では反応物なので、式 2 を逆向きにします。",

    // Hess’s law: the route does not matter > worked example > maths line
    "reverse 2: CO<sub>2</sub>(g) → CO(g) + ½O<sub>2</sub>(g) &nbsp; Δ<i>H</i> = +283 kJ mol<sup>−1</sup>": "式 2 を逆向きにする：CO<sub>2</sub>(g) → CO(g) + ½O<sub>2</sub>(g) &nbsp; Δ<i>H</i> = +283 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Add and cancel": "足して、打ち消す",

    // Hess’s law: the route does not matter > worked example > p
    "CO<sub>2</sub> appears on both sides and cancels. O<sub>2</sub> on the left minus ½O<sub>2</sub> on the right leaves ½O<sub>2</sub> on the left.": "CO<sub>2</sub> は両辺にあるので打ち消されます。左辺の O<sub>2</sub> から右辺の ½O<sub>2</sub> を引くと、左辺に ½O<sub>2</sub> が残ります。",

    // Hess’s law: the route does not matter > worked example > maths line
    "C(s) + ½O<sub>2</sub>(g) → CO(g) &nbsp; (the target)": "C(s) + ½O<sub>2</sub>(g) → CO(g) &nbsp; （目的の式）",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Add the ΔH values": "ΔH を足す",

    // Hess’s law: the route does not matter > worked example > p
    "The same operations apply to Δ<i>H</i>.": "Δ<i>H</i> にも同じ操作をします。",

    // Hess’s law: the route does not matter > worked example > p
    "Δ<i>H</i> = −111 kJ mol<sup>−1</sup>": "Δ<i>H</i> = −111 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > aria-label attribute
    "Energy-level diagram to scale. Carbon plus oxygen is at zero, carbon monoxide plus half an oxygen is at minus 111, and carbon dioxide is at minus 394. The direct route is minus 394. The indirect route is delta H, unknown, then minus 283. So delta H is minus 111.": "縮尺どおりのエネルギー準位図です。炭素と酸素が 0、一酸化炭素と酸素の半分が −111、二酸化炭素が −394 にあります。直接の経路は −394 です。間接の経路は、未知の ΔH の段階と、続く −283 の段階です。したがって ΔH は −111 です。",

    // Hess’s law: the route does not matter > figure label
    "−394 = ΔH + (−283), so ΔH = −111 kJ mol⁻¹": "−394 = ΔH + (−283) より、ΔH = −111 kJ mol⁻¹",

    // Hess’s law: the route does not matter > figcaption
    "The worked example as an energy ladder, drawn to scale. Both routes start and finish at the same levels, so the two routes drop by the same total.": "上の例題をエネルギーのはしごとして縮尺どおりに描いた図です。どちらの経路も同じ高さから出発して同じ高さに着くので、2 つの経路で下がる合計は同じです。",

    // Hess’s law: the route does not matter > widget > data-title attribute
    "Hess’s law builder": "ヘスの法則ビルダー",

    // Hess’s law: the route does not matter > widget > figcaption
    "Pick a problem. For each given equation, choose whether to reverse it and what to multiply it by. The widget adds your equations, cancels what appears on both sides and tells you when the result is the target.": "問題を選びます。与えられた各反応式について、逆向きにするかどうかと、何倍するかを選びます。ウィジェットが式を足し合わせて、両辺にあるものを打ち消し、結果が目的の式になったときに知らせます。",

    // Hess’s law: the route does not matter > try it > p
    "Use <span class=\"chem\">S(s) + O2(g) -&gt; SO2(g)</span>, Δ<i>H</i> = −297 kJ mol<sup>−1</sup>, and <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>, Δ<i>H</i> = −198 kJ mol<sup>−1</sup>, to find Δ<i>H</i> for <span class=\"chem\">S(s) + 3/2O2(g) -&gt; SO3(g)</span>.": "<span class=\"chem\">S(s) + O2(g) -&gt; SO2(g)</span>、Δ<i>H</i> = −297 kJ mol<sup>−1</sup>、および <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>、Δ<i>H</i> = −198 kJ mol<sup>−1</sup> を使って、<span class=\"chem\">S(s) + 3/2O2(g) -&gt; SO3(g)</span> の Δ<i>H</i> を求めなさい。",

    // Hess’s law: the route does not matter > try it > li
    "The target makes one SO<sub>3</sub>, but the second equation makes two. What do you multiply it by?": "目的の式では SO<sub>3</sub> が 1 つできますが、2 つ目の式では 2 つできます。何倍すればよいでしょうか。",

    // Hess’s law: the route does not matter > try it > li
    "Keep the first equation; halve the second. Δ<i>H</i> = −297 + ½(−198).": "1 つ目の式はそのまま使い、2 つ目の式は半分にします。Δ<i>H</i> = −297 + ½(−198)。",

    // Hess’s law: the route does not matter > try it > maths line
    "½ × second: SO<sub>2</sub>(g) + ½O<sub>2</sub>(g) → SO<sub>3</sub>(g) &nbsp; Δ<i>H</i> = −99 kJ mol<sup>−1</sup>": "½ × 二つ目の式：SO<sub>2</sub>(g) + ½O<sub>2</sub>(g) → SO<sub>3</sub>(g) &nbsp; Δ<i>H</i> = −99 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > h3
    "Hess’s law in the laboratory": "実験室でのヘスの法則",

    // Hess’s law: the route does not matter > p
    "Some reactions cannot be done in a calorimeter. The reaction of anhydrous copper(II) sulfate with water to form the blue hydrated solid is an example: you cannot add exactly five water molecules to each formula unit. But you can dissolve each solid in water separately and measure both temperature changes (Reactivity 1.1). Both routes end in the same solution, so the difference between the two enthalpy changes is the one you want.": "熱量計では行えない反応もあります。無水硫酸銅(II)が水と反応して青い水和物の固体になる反応がその例です。化学式 1 つあたりにちょうど 5 個の水分子だけを加えることはできません。しかし、それぞれの固体を別々に水に溶かして、どちらも温度変化を測ることはできます（反応性 1.1）。どちらの経路も同じ水溶液にたどり着くので、2 つのエンタルピー変化の差が求めたい値になります。",

    // Hess’s law: the route does not matter > common mistake > p
    "The two slips that cost the most marks: reversing an equation but keeping the sign of Δ<i>H</i>, and multiplying an equation by 2 but not its Δ<i>H</i>. Write the new Δ<i>H</i> next to every equation you change, before you add anything.": "最も点を失いやすい 2 つの間違いは、反応式を逆向きにしたのに Δ<i>H</i> の符号を変えないことと、反応式を 2 倍したのに Δ<i>H</i> を 2 倍しないことです。式を足す前に、変えたすべての式の横に新しい Δ<i>H</i> を書きましょう。",

    // Hess’s law: the route does not matter > exam tip (shown in English + translation) > p
    "Show each manipulated equation with its new Δ<i>H</i>. Markschemes usually give one mark for the correct manipulation (right signs and multiples) and one for the answer with its sign and unit.": "変形した各反応式を、新しい Δ<i>H</i> といっしょに書きましょう。マークスキームでは通常、正しい変形（符号と倍数が正しいこと）に 1 点、符号と単位つきの答えに 1 点が与えられます。",

    // Hess’s law: the route does not matter > not needed for IB > p
    "At SL the Hess’s law skill is combining given equations, as here. Calculating Δ<i>H</i> from tables of enthalpies of formation or combustion with the booklet formulas is Additional HL.": "SL で必要なヘスの法則の技能は、ここで扱っているように、与えられた反応式を組み合わせることです。ブックレットの式を使って生成エンタルピーや燃焼エンタルピーの表から Δ<i>H</i> を計算するのは、HL 追加内容です。",

    // Hess’s law: the route does not matter > data-title attribute
    "Hess’s law: quick check": "ヘスの法則：確認テスト",

    // Standard enthalpies of formation and combustion > Additional HL > data-toc attribute
    "Formation and combustion": "生成と燃焼",

    // Standard enthalpies of formation and combustion > Additional HL > h2
    "Standard enthalpies of formation and combustion": "標準生成エンタルピーと標準燃焼エンタルピー",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "Instead of listing an enthalpy change for every possible reaction, chemists list two kinds of enthalpy change for each substance. Any other reaction can then be built from these with Hess’s law.": "考えられる反応すべてについてエンタルピー変化を並べる代わりに、化学者は物質ごとに 2 種類のエンタルピー変化を表にしています。ほかのどんな反応も、ヘスの法則を使って、これらから組み立てられます。",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "“Standard” (the symbol <sup>⦵</sup>) means standard conditions, 100 kPa and 298 K, with every substance in its <dfn data-def=\"The pure form of a substance that is most stable at 100 kPa and 298 K, for example O2(g), C(s, graphite), H2O(l).\">standard state</dfn>: its most stable form under those conditions.": "「標準」（記号は <sup>⦵</sup>）は、標準条件の 100 kPa、298 K で、すべての物質が<dfn data-def=\"100 kPa、298 K で最も安定な物質の純粋な形。たとえば O2(g)、C(s, graphite)、H2O(l)。\">標準状態 <span class=\"en-term\">(standard state)</span></dfn>、つまりその条件で最も安定な形にあることを表します。",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The pure form of a substance that is most stable at 100 kPa and 298 K, for example O2(g), C(s, graphite), H2O(l).": "100 kPa、298 K で最も安定な物質の純粋な形。たとえば O2(g)、C(s, graphite)、H2O(l)。",

    // Standard enthalpies of formation and combustion > Additional HL > h3
    "Formation": "生成",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.\">standard enthalpy of formation</dfn>, Δ<i>H</i><sub>f</sub><sup>⦵</sup>, is the enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.": "<dfn data-def=\"標準条件で、標準状態の元素から化合物 1 mol が生成するときのエンタルピー変化。\">標準生成エンタルピー <span class=\"en-term\">(standard enthalpy of formation)</span></dfn> Δ<i>H</i><sub>f</sub><sup>⦵</sup> は、標準条件で、標準状態の元素から化合物 1 mol が生成するときのエンタルピー変化です。",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.": "標準条件で、標準状態の元素から化合物 1 mol が生成するときのエンタルピー変化。",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "carbon in its standard state, graphite": "標準状態の炭素は黒鉛",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "diatomic gases, not atoms": "原子ではなく二原子の気体",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "C<sub>2</sub>H<sub>5</sub>OH(l)": "C<sub>2</sub>H<sub>5</sub>OH(l)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "exactly one mole of product, so fractions such as ½O<sub>2</sub> are fine": "生成物はちょうど 1 mol なので、½O<sub>2</sub> のような分数も使えます",

    // Standard enthalpies of formation and combustion > key idea > Additional HL > p
    "The enthalpy of formation of an element in its standard state is zero: forming O<sub>2</sub>(g) from O<sub>2</sub>(g) is no change at all. This is why O<sub>2</sub> drops out of formation calculations. It is not zero for an element in another form, such as O<sub>3</sub>(g) or O(g).": "標準状態の元素の生成エンタルピーは 0 です。O<sub>2</sub>(g) から O<sub>2</sub>(g) をつくるのは、まったく変化がないからです。このため、生成エンタルピーの計算では O<sub>2</sub> が消えます。O<sub>3</sub>(g) や O(g) のように標準状態でない形の元素では、0 にはなりません。",

    // Standard enthalpies of formation and combustion > Additional HL > h3
    "Combustion": "燃焼",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.\">standard enthalpy of combustion</dfn>, Δ<i>H</i><sub>c</sub><sup>⦵</sup>, is the enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions. It is always negative.": "<dfn data-def=\"標準条件で、物質 1 mol が酸素中で完全に燃焼するときのエンタルピー変化。\">標準燃焼エンタルピー <span class=\"en-term\">(standard enthalpy of combustion)</span></dfn> Δ<i>H</i><sub>c</sub><sup>⦵</sup> は、標準条件で、物質 1 mol が酸素中で完全に燃焼するときのエンタルピー変化です。常に負になります。",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.": "標準条件で、物質 1 mol が酸素中で完全に燃焼するときのエンタルピー変化。",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "CH<sub>3</sub>OH(l)": "CH<sub>3</sub>OH(l)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "one mole of the substance burned": "燃やす物質は 1 mol",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "CO<sub>2</sub>(g)": "CO<sub>2</sub>(g)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "complete combustion: carbon ends as CO<sub>2</sub>, not CO or C": "完全燃焼：炭素は CO や C ではなく CO<sub>2</sub> になる",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "water is a liquid at 298 K": "水は 298 K で液体",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "Some equations do two jobs. <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> is both the combustion of hydrogen and the formation of water, so the two values are equal. The same is true for graphite and carbon dioxide.": "1 つの式が 2 つの役目を果たすこともあります。<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> は、水素の燃焼であり、同時に水の生成でもあるので、2 つの値は等しくなります。黒鉛と二酸化炭素についても同じです。",

    // Standard enthalpies of formation and combustion > Additional HL > aria-label attribute
    "Energy-level diagram to scale for ethanol. The elements are at zero. Ethanol plus oxygen is 278 kilojoules per mole lower, the standard enthalpy of formation. Carbon dioxide plus water is at minus 1646. The step from ethanol down to the products is the enthalpy of combustion, minus 1368.": "エタノールについての、縮尺どおりのエネルギー準位図です。元素が 0 にあります。エタノールと酸素は 1 mol あたり 278 キロジュール低く、これが標準生成エンタルピーです。二酸化炭素と水は −1646 にあります。エタノールから生成物へ下がる段階が燃焼エンタルピーで、−1368 です。",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    // Born–Haber cycles > Additional HL > figure label
    "ΔHf": "ΔHf",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "ΔHc": "ΔHc",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "2ΔHf(CO₂)": "2ΔHf(CO₂)",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "+ 3ΔHf(H₂O)": "+ 3ΔHf(H₂O)",

    // Standard enthalpies of formation and combustion > Additional HL > figcaption
    "Formation and combustion on one ladder, to scale. Δ<i>H</i><sub>f</sub> climbs from the elements to the compound; Δ<i>H</i><sub>c</sub> burns the compound to CO<sub>2</sub> and H<sub>2</sub>O. The data give −1368; tables list −1367.": "生成と燃焼を 1 つのはしごに表した、縮尺どおりの図です。Δ<i>H</i><sub>f</sub> は元素から化合物へ上がり、Δ<i>H</i><sub>c</sub> は化合物を燃やして CO<sub>2</sub> と H<sub>2</sub>O にします。データからは −1368 になり、表の値は −1367 です。",

    // Standard enthalpies of formation and combustion > common mistake > Additional HL > p
    "Four ways to lose the mark for a formation or combustion equation: making 2 mol instead of 1; writing H<sub>2</sub>O(g) instead of H<sub>2</sub>O(l); starting from atoms such as O(g) instead of O<sub>2</sub>(g); and, for combustion, making CO instead of CO<sub>2</sub>.": "生成や燃焼の反応式で点を失う 4 つの間違いがあります。1 mol ではなく 2 mol つくること。H<sub>2</sub>O(l) の代わりに H<sub>2</sub>O(g) と書くこと。O<sub>2</sub>(g) の代わりに O(g) のような原子から始めること。そして燃焼で CO<sub>2</sub> ではなく CO をつくることです。",

    // Standard enthalpies of formation and combustion > data booklet note > Additional HL > p
    "Tables of Δ<i>H</i><sub>f</sub><sup>⦵</sup> and Δ<i>H</i><sub>c</sub><sup>⦵</sup> values are in the data booklet, so you do not learn the numbers. On this page they are given with each question; your booklet may differ by a few kJ mol<sup>−1</sup>.": "Δ<i>H</i><sub>f</sub><sup>⦵</sup> と Δ<i>H</i><sub>c</sub><sup>⦵</sup> の表はデータブックレットにあるので、数値を覚える必要はありません。このページでは、各問題に値が与えられています。お手元のブックレットとは数 kJ mol<sup>−1</sup> 違うことがあります。",

    // Standard enthalpies of formation and combustion > Additional HL > data-title attribute
    "Formation and combustion: quick check": "生成と燃焼：確認テスト",

    // Hess’s law with formation and combustion data > Additional HL > data-toc attribute
    "Hess’s law with data": "データを使うヘスの法則",

    // Hess’s law with formation and combustion data > Additional HL > h2
    "Hess’s law with formation and combustion data": "生成と燃焼のデータを使うヘスの法則",

    // Hess’s law with formation and combustion data > Additional HL > p
    "Every reaction can go “through the elements”: break the reactants down into their elements, then build the products from them. Every reaction of compounds of C, H and O can also go “through the combustion products”: burn the reactants, and compare with burning the products. These two cycles give the two formulas in the data booklet.": "どの反応も「元素を経由」できます。反応物を元素まで分解し、その元素から生成物をつくります。C、H、O の化合物の反応は「燃焼生成物を経由」することもできます。反応物を燃やし、生成物を燃やした場合と比べます。この 2 つのサイクルから、データブックレットの 2 つの式が得られます。",

    // Hess’s law with formation and combustion data > equation > Additional HL > maths line
    "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants)": "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(生成物) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(反応物)",

    // Hess’s law with formation and combustion data > equation > Additional HL > dt
    "ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>": "ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>",

    // Hess’s law with formation and combustion data > equation > Additional HL > dd
    "sum of the enthalpies of formation, each multiplied by its coefficient <span class=\"unit\">kJ mol-1</span>": "各生成エンタルピーに係数をかけて合計した値 <span class=\"unit\">kJ mol-1</span>",

    // Hess’s law with formation and combustion data > equation > Additional HL > maths line
    "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products)": "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(反応物) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(生成物)",

    // Hess’s law with formation and combustion data > equation > Additional HL > dt
    "ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>": "ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>",

    // Hess’s law with formation and combustion data > equation > Additional HL > dd
    "sum of the enthalpies of combustion, each multiplied by its coefficient <span class=\"unit\">kJ mol-1</span>": "各燃焼エンタルピーに係数をかけて合計した値 <span class=\"unit\">kJ mol-1</span>",

    // Hess’s law with formation and combustion data > data booklet note > Additional HL > p
    "Both formulas are in the data booklet. The skill is to pick the one that matches the data you are given, and to multiply every value by its coefficient.": "どちらの式もデータブックレットに載っています。大切なのは、与えられたデータに合うほうの式を選ぶことと、すべての値に係数をかけることです。",

    // Hess’s law with formation and combustion data > Additional HL > p
    "Why are they opposite ways round? In the formation cycle the arrows point <em>up</em> from the elements to both reactants and products. In the combustion cycle the arrows point <em>down</em> from both reactants and products to CO<sub>2</sub> and H<sub>2</sub>O. Going against an arrow changes its sign, so the order flips.": "2 つの式で引く順序が逆なのはなぜでしょうか。生成のサイクルでは、矢印は元素から反応物と生成物の両方へ<em>上向き</em>です。燃焼のサイクルでは、矢印は反応物と生成物の両方から CO<sub>2</sub> と H<sub>2</sub>O へ<em>下向き</em>です。矢印と逆向きに進むと符号が変わるので、順序が入れ替わります。",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Decision map for choosing a method to find an enthalpy change. Average bond enthalpies lead to delta H equals bonds broken minus bonds formed. Other equations with delta H values lead to Hess law: reverse, multiply, add. A table of enthalpies of formation leads to products minus reactants. A table of enthalpies of combustion leads to reactants minus products. The last two are Additional HL, drawn with dashed boxes.": "エンタルピー変化を求める方法を選ぶための判断図です。平均結合エンタルピーからは、ΔH = 切れる結合 − できる結合 になります。ΔH の値つきのほかの反応式からは、ヘスの法則（逆向きにする、かける、足す）になります。生成エンタルピーの表からは、生成物 − 反応物になります。燃焼エンタルピーの表からは、反応物 − 生成物になります。最後の 2 つは HL 追加内容で、破線の箱で描かれています。",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Which route?": "どの経路を使うか",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "You are given…": "与えられるもの",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Use…": "使用",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Average bond enthalpies": "平均結合エンタルピー",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "all species gaseous": "すべて気体",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΔH = Σ(broken) − Σ(formed)": "ΔH = Σ(切れる) − Σ(できる)",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "SL and HL": "SL と HL",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Equations with ΔH values": "ΔH の値つきの反応式",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "a cycle you can build": "組み立てられるサイクル",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "reverse, multiply, add": "逆向き、かける、足す",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "A table of ΔHf values": "ΔHf の表",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "elements count as zero": "元素は 0 とする",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Σ(products) − Σ(reactants)": "Σ(生成物) − Σ(反応物)",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Additional HL": "HL 追加内容",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "A table of ΔHc values": "ΔHc の表",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "CO₂ and H₂O count as zero": "CO₂ と H₂O は 0 とする",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Σ(reactants) − Σ(products)": "Σ(反応物) − Σ(生成物)",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Look at the data first; the data choose the method. Dashed boxes are Additional HL. If the question gives ionization energies and electron affinities for an ionic solid, the route is a Born–Haber cycle.": "まずデータを見ましょう。データが方法を決めます。破線の箱は HL 追加内容です。イオン結晶についてイオン化エネルギーと電子親和力が与えられている問題なら、ボルン・ハーバーサイクルを使います。",

    // Hess’s law with formation and combustion data > widget > Additional HL > data-title attribute
    "Formation or combustion: which way round?": "生成か燃焼か：どちらが逆向きか",

    // Hess’s law with formation and combustion data > widget > Additional HL > figcaption
    "Choose a reaction and the kind of data. The cycle shows which way the arrows point. Then try “Swapped order” to see the most common slip: the sign flips.": "反応とデータの種類を選びます。サイクルには矢印の向きが表示されます。次に「順序を入れ替える」を選ぶと、いちばん多い間違いである符号の反転を確かめられます。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > h3
    "From enthalpies of formation": "生成エンタルピーから",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Calculate Δ<i>H</i><sup>⦵</sup> for <span class=\"chem\">C2H5OH(l) + 3O2(g) -&gt; 2CO2(g) + 3H2O(l)</span>.": "<span class=\"chem\">C2H5OH(l) + 3O2(g) -&gt; 2CO2(g) + 3H2O(l)</span> の Δ<i>H</i><sup>⦵</sup> を計算しなさい。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Given Δ<i>H</i><sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C<sub>2</sub>H<sub>5</sub>OH(l) −278, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.": "与えられた Δ<i>H</i><sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>：C<sub>2</sub>H<sub>5</sub>OH(l) −278、CO<sub>2</sub>(g) −394、H<sub>2</sub>O(l) −286。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Sum for the products": "生成物の合計",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Multiply each value by its coefficient.": "各値に係数をかけます。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(生成物) = 2(−394) + 3(−286) = −788 − 858 = −1646 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Sum for the reactants": "反応物の合計",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "O<sub>2</sub>(g) is an element in its standard state, so it counts as zero.": "O<sub>2</sub>(g) は標準状態の元素なので、0 とします。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(反応物) = −278 + 3(0) = −278 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Products minus reactants": "生成物 − 反応物",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Write the bracket round the negative number so the two minus signs are not lost.": "2 つのマイナス記号を見失わないように、負の数にはかっこをつけます。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Δ<i>H</i><sup>⦵</sup> = −1368 kJ mol<sup>−1</sup>. This is the enthalpy of combustion of ethanol; tables give −1367, the same within rounding.": "Δ<i>H</i><sup>⦵</sup> = −1368 kJ mol<sup>−1</sup>。これはエタノールの燃焼エンタルピーです。表の値は −1367 で、丸めの範囲で同じです。",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Hess cycle for the formation-data worked example. Reactants ethanol and oxygen top left, products carbon dioxide and water top right, elements in their standard states at the bottom. Arrows up from the elements to the reactants, minus 278, and to the products, minus 1646. The top arrow, delta H, is minus 1646 minus minus 278, which is minus 1368.": "生成データを使った例題のヘスサイクルです。左上に反応物のエタノールと酸素、右上に生成物の二酸化炭素と水、下に標準状態の元素があります。元素から反応物への上向きの矢印は −278、生成物への上向きの矢印は −1646 です。上の矢印 ΔH は、−1646 引く (−278) で −1368 です。",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "elements in standard states": "標準状態の元素",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHf = −278": "ΣΔHf = −278",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHf = −1646": "ΣΔHf = −1646",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Formation data: both arrows start at the elements, so Δ<i>H</i> = Σ products − Σ reactants.": "生成データ：どちらの矢印も元素から始まるので、Δ<i>H</i> = Σ生成物 − Σ反応物 です。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > h3
    "From enthalpies of combustion": "燃焼エンタルピーから",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Carbon and hydrogen do not react cleanly to give methane, so its enthalpy of formation is found from combustion data. Calculate Δ<i>H</i><sub>f</sub><sup>⦵</sup> of CH<sub>4</sub>(g).": "炭素と水素はきれいに反応してメタンになるわけではないので、メタンの生成エンタルピーは燃焼のデータから求めます。CH<sub>4</sub>(g) の Δ<i>H</i><sub>f</sub><sup>⦵</sup> を計算しなさい。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Given Δ<i>H</i><sub>c</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C(s) −394, H<sub>2</sub>(g) −286, CH<sub>4</sub>(g) −891.": "与えられた Δ<i>H</i><sub>c</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>：C(s) −394、H<sub>2</sub>(g) −286、CH<sub>4</sub>(g) −891。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Write the target equation": "目的の反応式を書く",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "An enthalpy of formation: one mole of methane from its elements.": "生成エンタルピーです。元素からメタン 1 mol ができます。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Both elements burn, so both have a value. Multiply by the coefficients.": "2 つの元素はどちらも燃えるので、どちらにも値があります。係数をかけます。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>c</sub>(reactants) = −394 + 2(−286) = −966 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>c</sub>(反応物) = −394 + 2(−286) = −966 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Reactants minus products": "反応物 − 生成物",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "With combustion data the order is reversed compared with formation data.": "燃焼データでは、生成データとは順序が逆になります。",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Δ<i>H</i><sub>f</sub><sup>⦵</sup>(CH<sub>4</sub>) = −75 kJ mol<sup>−1</sup>": "Δ<i>H</i><sub>f</sub><sup>⦵</sup>(CH<sub>4</sub>) = −75 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Hess cycle for the combustion-data worked example. Reactants carbon and hydrogen top left, product methane top right, carbon dioxide and water at the bottom. Arrows down from the reactants, minus 966, and from methane, minus 891. The enthalpy of formation of methane is minus 966 minus minus 891, which is minus 75.": "燃焼データを使った例題のヘスサイクルです。左上に反応物の炭素と水素、右上に生成物のメタン、下に二酸化炭素と水があります。反応物からの下向きの矢印は −966、メタンからの下向きの矢印は −891 です。メタンの生成エンタルピーは、−966 引く (−891) で −75 です。",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHc = −966": "ΣΔHc = −966",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHc = −891": "ΣΔHc = −891",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΔHf = −966 − (−891)": "ΔHf = −966 − (−891)",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Combustion data: both arrows end at CO<sub>2</sub> and H<sub>2</sub>O, so Δ<i>H</i> = Σ reactants − Σ products.": "燃焼データ：どちらの矢印も CO<sub>2</sub> と H<sub>2</sub>O で終わるので、Δ<i>H</i> = Σ反応物 − Σ生成物 です。",

    // Hess’s law with formation and combustion data > try it > Additional HL > p
    "Calculate the standard enthalpy of combustion of propane, <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>, from these given Δ<i>H</i><sub>f</sub><sup>⦵</sup> values in kJ mol<sup>−1</sup>: C<sub>3</sub>H<sub>8</sub>(g) −104, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.": "次の Δ<i>H</i><sub>f</sub><sup>⦵</sup> の値（kJ mol<sup>−1</sup>）から、プロパンの標準燃焼エンタルピー <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span> を計算しなさい。C<sub>3</sub>H<sub>8</sub>(g) −104、CO<sub>2</sub>(g) −394、H<sub>2</sub>O(l) −286。",

    // Hess’s law with formation and combustion data > try it > Additional HL > li
    "Formation data: products minus reactants. O<sub>2</sub> counts as zero.": "生成データなので、生成物 − 反応物です。O<sub>2</sub> は 0 とします。",

    // Hess’s law with formation and combustion data > try it > Additional HL > li
    "Products: 3(−394) + 4(−286). Reactants: −104.": "生成物：3(−394) + 4(−286)。反応物：−104。",

    // Hess’s law with formation and combustion data > try it > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(products) = −1182 − 1144 = −2326 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(生成物) = −1182 − 1144 = −2326 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > try it > Additional HL > p
    "Tables of combustion data give −2219 kJ mol<sup>−1</sup>; the small difference is rounding in the data.": "燃焼データの表では −2219 kJ mol<sup>−1</sup> です。小さな違いはデータの丸めによるものです。",

    // Hess’s law with formation and combustion data > common mistake > Additional HL > p
    "The two commonest slips: using “products − reactants” with combustion data, which flips the sign; and giving O<sub>2</sub> a non-zero enthalpy of formation. O<sub>2</sub>, H<sub>2</sub>, N<sub>2</sub> and C(graphite) are elements in their standard states, so their Δ<i>H</i><sub>f</sub><sup>⦵</sup> is zero. In combustion data, CO<sub>2</sub> and H<sub>2</sub>O cannot burn further, so they count as zero too.": "いちばん多い 2 つの間違いは、燃焼データに「生成物 − 反応物」を使って符号を反転させてしまうことと、O<sub>2</sub> の生成エンタルピーを 0 以外にしてしまうことです。O<sub>2</sub>、H<sub>2</sub>、N<sub>2</sub>、C(graphite) は標準状態の元素なので、Δ<i>H</i><sub>f</sub><sup>⦵</sup> は 0 です。燃焼データでは、CO<sub>2</sub> と H<sub>2</sub>O はそれ以上燃えないので、これらも 0 とします。",

    // Hess’s law with formation and combustion data > exam tip (shown in English + translation) > Additional HL > p
    "Write the formula you are using before you substitute. Markschemes usually say “Award [2] for correct final answer”, but if the answer is wrong, a correctly written sum with coefficients can still earn the first mark.": "数値を代入する前に、使う式を書きましょう。マークスキームには通常「Award [2] for correct final answer」とありますが、答えが間違っていても、係数をつけた計算式が正しく書けていれば、最初の 1 点が取れることがあります。",

    // Hess’s law with formation and combustion data > Additional HL > data-title attribute
    "Formation and combustion data: quick check": "生成と燃焼のデータ：確認テスト",

    // Born–Haber cycles > Additional HL > data-toc attribute
    // Born–Haber cycles > Additional HL > h2
    "Born–Haber cycles": "ボルン・ハーバーサイクル",

    // Born–Haber cycles > Additional HL > p
    "The lattice enthalpy of an ionic compound cannot be measured directly: you cannot pull a crystal apart into separate gaseous ions in a calorimeter. A <dfn data-def=\"An energy cycle, an application of Hess’s law, that links the enthalpy of formation of an ionic compound to the steps that turn its elements into gaseous ions.\">Born–Haber cycle</dfn> is a Hess’s law cycle that finds it from values that can be measured.": "イオン結晶の格子エンタルピーは直接測れません。熱量計の中で結晶を気体のイオンにばらばらに引き離すことはできないからです。<dfn data-def=\"ヘスの法則を応用したエネルギーのサイクルで、イオン結晶の生成エンタルピーを、元素を気体のイオンにする各段階と結びつけるもの。\">ボルン・ハーバーサイクル <span class=\"en-term\">(Born–Haber cycle)</span></dfn>は、測定できる値から格子エンタルピーを求める、ヘスの法則のサイクルです。",

    // Born–Haber cycles > Additional HL > data-def attribute
    "An energy cycle, an application of Hess’s law, that links the enthalpy of formation of an ionic compound to the steps that turn its elements into gaseous ions.": "ヘスの法則を応用したエネルギーのサイクルで、イオン結晶の生成エンタルピーを、元素を気体のイオンにする各段階と結びつけるもの。",

    // Born–Haber cycles > Additional HL > p
    "The idea: there are two routes from the elements to the solid ionic compound.": "考え方：元素からイオン結晶の固体までには、2 つの経路があります。",

    // Born–Haber cycles > Additional HL > li
    "<b>Direct:</b> the enthalpy of formation, Δ<i>H</i><sub>f</sub>.": "<b>直接：</b>生成エンタルピー Δ<i>H</i><sub>f</sub>。",

    // Born–Haber cycles > Additional HL > li
    "<b>Indirect:</b> turn the elements into gaseous atoms, turn the atoms into gaseous ions, then let the ions come together into the lattice.": "<b>間接：</b>元素を気体の原子にし、その原子を気体のイオンにし、そのイオンが集まって結晶格子になります。",

    // Born–Haber cycles > Additional HL > h3
    "The steps and their names": "各段階とその名前",

    // Born–Haber cycles > table > Additional HL > caption
    "Steps in the Born–Haber cycle for sodium chloride": "塩化ナトリウムのボルン・ハーバーサイクルの各段階",

    // Born–Haber cycles > table > Additional HL > th
    "Name": "名前",

    // Born–Haber cycles > table > Additional HL > th
    "Equation": "反応式",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of atomization of Na (given)": "Na の原子化エンタルピー（与えられる）",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(s) -&gt; Na(g)</span>": "<span class=\"chem\">Na(s) -&gt; Na(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of atomization of Cl: ½ × Cl–Cl bond enthalpy (given 242)": "Cl の原子化エンタルピー：½ × Cl–Cl 結合エンタルピー（与えられる値は 242）",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">½Cl2(g) -&gt; Cl(g)</span>": "<span class=\"chem\">½Cl2(g) -&gt; Cl(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "First ionization energy of Na": "Na の第一イオン化エネルギー",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(g) -&gt; Na+(g) + e-</span>": "<span class=\"chem\">Na(g) -&gt; Na+(g) + e-</span>",

    // Born–Haber cycles > table > Additional HL > th
    "First electron affinity of Cl": "Cl の第一電子親和力",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Cl(g) + e- -&gt; Cl-(g)</span>": "<span class=\"chem\">Cl(g) + e- -&gt; Cl-(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of formation of NaCl (given)": "NaCl の生成エンタルピー（与えられる）",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(s) + ½Cl2(g) -&gt; NaCl(s)</span>": "<span class=\"chem\">Na(s) + ½Cl2(g) -&gt; NaCl(s)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Lattice enthalpy of NaCl (data booklet)": "NaCl の格子エンタルピー（データブックレット）",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">NaCl(s) -&gt; Na+(g) + Cl-(g)</span>": "<span class=\"chem\">NaCl(s) -&gt; Na+(g) + Cl-(g)</span>",

    // Born–Haber cycles > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of gaseous atoms is formed from an element in its standard state.\">enthalpy of atomization</dfn> makes one mole of gaseous atoms from an element in its standard state. For a metal it is the same as sublimation. For a diatomic gas such as Cl<sub>2</sub> or O<sub>2</sub> it is half the bond enthalpy, because one mole of bonds gives two moles of atoms.": "<dfn data-def=\"標準状態の元素から、気体の原子 1 mol が生成するときのエンタルピー変化。\">原子化エンタルピー <span class=\"en-term\">(enthalpy of atomization)</span></dfn>は、標準状態の元素から気体の原子 1 mol をつくるときのエンタルピー変化です。金属では昇華と同じです。Cl<sub>2</sub> や O<sub>2</sub> のような二原子の気体では、結合 1 mol から原子 2 mol ができるので、結合エンタルピーの半分になります。",

    // Born–Haber cycles > Additional HL > data-def attribute
    "The enthalpy change when one mole of gaseous atoms is formed from an element in its standard state.": "標準状態の元素から、気体の原子 1 mol が生成するときのエンタルピー変化。",

    // Born–Haber cycles > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. Always positive in the IB data booklet.\">lattice enthalpy</dfn>, Δ<i>H</i><sub>latt</sub>, is the enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. It is always endothermic, because the ions attract each other.": "<dfn data-def=\"固体のイオン結晶 1 mol を気体のイオンにばらばらにするときのエンタルピー変化。IB のデータブックレットでは常に正。\">格子エンタルピー <span class=\"en-term\">(lattice enthalpy)</span></dfn> Δ<i>H</i><sub>latt</sub> は、固体のイオン結晶 1 mol を気体のイオンにばらばらにするときのエンタルピー変化です。イオン同士が引き合っているので、常に吸熱です。",

    // Born–Haber cycles > Additional HL > data-def attribute
    "The enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. Always positive in the IB data booklet.": "固体のイオン結晶 1 mol を気体のイオンにばらばらにするときのエンタルピー変化。IB のデータブックレットでは常に正。",

    // Born–Haber cycles > data booklet note > Additional HL > p
    "First ionization energies and electron affinities are in the data booklet, and so are lattice enthalpies, listed as positive values: NaCl 790, MgO 3791 kJ mol<sup>−1</sup>. The second electron affinity of oxygen (+753 kJ mol<sup>−1</sup> on this page) is a textbook value that sources quote slightly differently (about +744 to +800), so treat it as a value you are given. Other values, such as atomization enthalpies of metals and second ionization energies, are given in the question.": "第一イオン化エネルギーと電子親和力はデータブックレットに載っています。格子エンタルピーも正の値で載っています：NaCl 790、MgO 3791 kJ mol<sup>−1</sup>。酸素の第二電子親和力（このページでは +753 kJ mol<sup>−1</sup>）は教科書の値で、出典によって少しずつ異なります（およそ +744 から +800）。そのため、与えられた値として扱ってください。金属の原子化エンタルピーや第二イオン化エネルギーなど、ほかの値は問題で与えられます。",

    // Born–Haber cycles > common mistake > Additional HL > p
    "Some textbooks define lattice enthalpy the other way round, as ions forming the lattice (−790 kJ mol<sup>−1</sup>). The IB booklet uses the separation of the lattice, so it is positive. Mixing the two conventions flips the sign in your cycle algebra.": "教科書によっては、格子エンタルピーを逆向きに、つまりイオンが結晶格子をつくる変化（−790 kJ mol<sup>−1</sup>）として定義するものもあります。IB のブックレットは結晶格子をばらばらにする変化を使うので、値は正です。2 つの約束を混ぜると、サイクルの計算で符号が反転してしまいます。",

    // Born–Haber cycles > Additional HL > h3
    "Reading the cycle": "サイクルの読み方",

    // Born–Haber cycles > Additional HL > p
    "Going round the cycle and back to the start, the total enthalpy change is zero. That gives one equation to solve for whichever value is missing:": "サイクルを一周して出発点に戻ると、エンタルピー変化の合計は 0 です。これで、足りない値を求める 1 つの式ができます。",

    // Born–Haber cycles > equation > Additional HL > maths line
    "Δ<i>H</i><sub>f</sub> = Δ<i>H</i><sub>at</sub>(metal) + IE + Δ<i>H</i><sub>at</sub>(non-metal) + EA − Δ<i>H</i><sub>latt</sub>": "Δ<i>H</i><sub>f</sub> = Δ<i>H</i><sub>at</sub>(金属) + IE + Δ<i>H</i><sub>at</sub>(非金属) + EA − Δ<i>H</i><sub>latt</sub>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>f</sub>": "Δ<i>H</i><sub>f</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "enthalpy of formation of the solid compound <span class=\"unit\">kJ mol-1</span>": "固体の化合物の生成エンタルピー <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>at</sub>": "Δ<i>H</i><sub>at</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "enthalpies of atomization, multiplied by the number of atoms in the formula <span class=\"unit\">kJ mol-1</span>": "原子化エンタルピーに、化学式中の原子の数をかけたもの <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "IE": "IE",

    // Born–Haber cycles > equation > Additional HL > dd
    "ionization energies of the metal (first, and second for a 2+ ion) <span class=\"unit\">kJ mol-1</span>": "金属のイオン化エネルギー（第一と、2+ イオンの場合は第二） <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "EA": "EA",

    // Born–Haber cycles > equation > Additional HL > dd
    "electron affinities of the non-metal (first, and second for a 2− ion) <span class=\"unit\">kJ mol-1</span>": "非金属の電子親和力（第一と、2− イオンの場合は第二） <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>latt</sub>": "Δ<i>H</i><sub>latt</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "lattice enthalpy, positive <span class=\"unit\">kJ mol-1</span>": "格子エンタルピー、正の値 <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > Additional HL > p
    "The lattice enthalpy is subtracted because its arrow points up from the solid to the ions, against the direction of travel from elements to compound.": "格子エンタルピーを引くのは、その矢印が固体からイオンへ上向きで、元素から化合物へ向かう進行方向とは逆だからです。",

    // Born–Haber cycles > widget > Additional HL > data-title attribute
    "Born–Haber cycle explorer": "ボルン・ハーバーサイクル・エクスプローラー",

    // Born–Haber cycles > widget > Additional HL > figcaption
    "Build a cycle one step at a time, or switch to “Find the unknown”: one value is hidden and you work it out from the rest. Compare NaCl with MgCl<sub>2</sub> and MgO to see the extra steps for 2+ and 2− ions.": "サイクルを 1 段階ずつ組み立てます。「未知の値を求める」に切り替えると、1 つの値が隠されているので、残りから求めます。NaCl を MgCl<sub>2</sub> や MgO と比べて、2+ イオンや 2− イオンで増える段階を確かめましょう。",

    // Born–Haber cycles > worked example > Additional HL > h3
    "Lattice enthalpy of sodium chloride": "塩化ナトリウムの格子エンタルピー",

    // Born–Haber cycles > worked example > Additional HL > p
    "Use the values in the table above, without the booklet lattice enthalpy, to determine the lattice enthalpy of NaCl.": "上の表の値を使い、ブックレットの格子エンタルピーは使わずに、NaCl の格子エンタルピーを求めなさい。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Add the steps from elements to gaseous ions": "元素から気体のイオンまでの段階を足す",

    // Born–Haber cycles > worked example > Additional HL > p
    "Up arrows are positive, down arrows negative.": "上向きの矢印は正、下向きの矢印は負です。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Use the cycle equation": "サイクルの式を使う",

    // Born–Haber cycles > worked example > Additional HL > p
    "The two routes from the elements to NaCl(s) must have the same total.": "元素から NaCl(s) までの 2 つの経路は、合計が同じでなければなりません。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Solve, and check the sign": "解いて、符号を確かめる",

    // Born–Haber cycles > worked example > Additional HL > p
    "A lattice enthalpy in the booklet convention must be positive.": "ブックレットの約束での格子エンタルピーは、正でなければなりません。",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>latt</sub>(NaCl) = +786 kJ mol<sup>−1</sup>. The booklet gives +790: the values in a cycle come from different measurements, so they rarely close exactly.": "Δ<i>H</i><sub>latt</sub>(NaCl) = +786 kJ mol<sup>−1</sup>。ブックレットは +790 です。サイクルの値はそれぞれ別の測定から得られたものなので、ぴったり閉じることはまれです。",

    // Born–Haber cycles > Additional HL > aria-label attribute
    "Waterfall energy diagram for sodium chloride, drawn to scale. From the elements at zero: atomize sodium plus 107, atomize chlorine plus 121, first ionization energy of sodium plus 496, first electron affinity of chlorine minus 349, then the gaseous ions fall by 786 into the solid lattice. The total from the elements to NaCl solid is the enthalpy of formation, minus 411.": "塩化ナトリウムについての、縮尺どおりの滝のようなエネルギー図です。0 の元素から、ナトリウムの原子化で +107、塩素の原子化で +121、ナトリウムの第一イオン化エネルギーで +496、塩素の第一電子親和力で −349、そして気体のイオンが固体の結晶格子になるときに 786 下がります。元素から固体の NaCl までの合計が生成エンタルピーで、−411 です。",

    // Born–Haber cycles > Additional HL > figure label
    "atomize": "原子化",

    // Born–Haber cycles > Additional HL > figure label
    "first IE": "第一 IE",

    // Born–Haber cycles > Additional HL > figure label
    "first EA": "第一 EA",

    // Born–Haber cycles > Additional HL > figure label
    "ions →": "イオン →",

    // Born–Haber cycles > Additional HL > figure label
    "lattice": "格子",

    // Born–Haber cycles > Additional HL > figure label
    "elements: 0": "元素：0",

    // Born–Haber cycles > Additional HL > figcaption
    "The sodium chloride cycle drawn to scale. Bars up cost energy, bars down release it. The fifth bar is the reverse of lattice enthalpy: the cycle gives +786 kJ mol<sup>−1</sup> for the separation (booklet value +790, for comparison only).": "縮尺どおりに描いた塩化ナトリウムのサイクルです。上向きの棒はエネルギーが必要な段階、下向きの棒はエネルギーを放出する段階です。5 本目の棒は格子エンタルピーの逆の変化です。このサイクルからは、ばらばらにする変化として +786 kJ mol<sup>−1</sup> が得られます（ブックレットの値 +790 は比較のためだけに示しています）。",

    // Born–Haber cycles > Additional HL > h3
    "Divalent ions: count every step": "2 価のイオン：すべての段階を数える",

    // Born–Haber cycles > Additional HL > p
    "For a 2+ metal ion the cycle needs the first <em>and</em> second ionization energies. For an oxide ion it needs the first electron affinity of oxygen, which is negative, and the second, which is <b>positive</b>: the second electron is pushed onto a negative ion and repelled. For a formula such as MgCl<sub>2</sub>, everything about chlorine happens twice.": "2+ の金属イオンでは、サイクルに第一イオン化エネルギー<em>と</em>第二イオン化エネルギーが必要です。酸化物イオンでは、酸素の第一電子親和力（負）と、<b>正</b>の第二電子親和力が必要です。2 個目の電子は、すでに負の電荷をもつイオンに押し込まれ、反発を受けるからです。MgCl<sub>2</sub> のような化学式では、塩素に関することはすべて 2 回起こります。",

    // Born–Haber cycles > worked example > Additional HL > h3
    "Lattice enthalpy of magnesium oxide": "酸化マグネシウムの格子エンタルピー",

    // Born–Haber cycles > worked example > Additional HL > p
    "Values in kJ mol<sup>−1</sup>: atomization of Mg +148 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Mg +738 and +1451 (second given); first and second electron affinities of O −141 and +753; Δ<i>H</i><sub>f</sub>(MgO) −602 (given). Determine the lattice enthalpy of MgO.": "値は kJ mol<sup>−1</sup>：Mg の原子化 +148（与えられる）、½ × O=O 結合エンタルピー +249、Mg の第一・第二イオン化エネルギー +738 と +1451（第二は与えられる）、O の第一・第二電子親和力 −141 と +753、Δ<i>H</i><sub>f</sub>(MgO) −602（与えられる）。MgO の格子エンタルピーを求めなさい。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Make the gaseous atoms": "気体の原子をつくる",

    // Born–Haber cycles > worked example > Additional HL > p
    "One Mg atom and one O atom: half a mole of O<sub>2</sub> bonds.": "Mg 原子 1 個と O 原子 1 個なので、O<sub>2</sub> の結合は半分の mol です。",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Make the gaseous ions": "気体のイオンをつくる",

    // Born–Haber cycles > worked example > Additional HL > p
    "Mg<sup>2+</sup> needs two ionization energies; O<sup>2−</sup> needs two electron affinities.": "Mg<sup>2+</sup> には 2 つのイオン化エネルギー、O<sup>2−</sup> には 2 つの電子親和力が必要です。",

    // Born–Haber cycles > worked example > Additional HL > maths line
    "total to Mg<sup>2+</sup>(g) + O<sup>2−</sup>(g) = 397 + 2801 = +3198 kJ mol<sup>−1</sup>": "Mg<sup>2+</sup>(g) + O<sup>2−</sup>(g) までの合計 = 397 + 2801 = +3198 kJ mol<sup>−1</sup>",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Close the cycle": "サイクルを閉じる",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>f</sub> = (sum of steps) − Δ<i>H</i><sub>latt</sub>.": "Δ<i>H</i><sub>f</sub> = (各段階の合計) − Δ<i>H</i><sub>latt</sub>。",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>latt</sub>(MgO) = +3800 kJ mol<sup>−1</sup> (booklet: +3791), almost five times that of NaCl.": "Δ<i>H</i><sub>latt</sub>(MgO) = +3800 kJ mol<sup>−1</sup>（ブックレット：+3791）で、NaCl のほぼ 5 倍です。",

    // Born–Haber cycles > try it > Additional HL > p
    "Determine the lattice enthalpy of calcium chloride, CaCl<sub>2</sub>. Values in kJ mol<sup>−1</sup>: atomization of Ca +178 (given); Cl–Cl bond enthalpy 242 (given); first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of Cl −349; Δ<i>H</i><sub>f</sub>(CaCl<sub>2</sub>) −796 (given).": "塩化カルシウム CaCl<sub>2</sub> の格子エンタルピーを求めなさい。値は kJ mol<sup>−1</sup>：Ca の原子化 +178（与えられる）、Cl–Cl 結合エンタルピー 242（与えられる）、Ca の第一・第二イオン化エネルギー +590 と +1145（第二は与えられる）、Cl の第一電子親和力 −349、Δ<i>H</i><sub>f</sub>(CaCl<sub>2</sub>) −796（与えられる）。",

    // Born–Haber cycles > try it > Additional HL > li
    "Two chloride ions: atomize two Cl atoms (2 × ½ × 242) and add two electron affinities (2 × −349).": "塩化物イオンが 2 個あります。Cl 原子 2 個を原子化し（2 × ½ × 242）、電子親和力を 2 回加えます（2 × −349）。",

    // Born–Haber cycles > try it > Additional HL > li
    "Sum of steps = 178 + 242 + 590 + 1145 − 698. Then Δ<i>H</i><sub>latt</sub> = sum − Δ<i>H</i><sub>f</sub>.": "各段階の合計 = 178 + 242 + 590 + 1145 − 698。そのあと Δ<i>H</i><sub>latt</sub> = 合計 − Δ<i>H</i><sub>f</sub> です。",

    // Born–Haber cycles > try it > Additional HL > maths line
    "sum = 178 + 2(121) + 590 + 1145 + 2(−349) = +1457 kJ mol<sup>−1</sup>": "合計 = 178 + 2(121) + 590 + 1145 + 2(−349) = +1457 kJ mol<sup>−1</sup>",

    // Born–Haber cycles > try it > Additional HL > p
    "The booklet lists +2271 kJ mol<sup>−1</sup>; the difference comes from combining data from different sources.": "ブックレットの値は +2271 kJ mol<sup>−1</sup> です。違いは、異なる出典のデータを組み合わせたことから生じます。",

    // Born–Haber cycles > Additional HL > h3
    "What the numbers tell you": "数値からわかること",

    // Born–Haber cycles > Additional HL > p
    "Lattice enthalpy measures the strength of the ionic bonding (Structure 2.1). It is larger when the ions have <b>higher charges</b> and <b>smaller ionic radii</b>, because the ions attract each other more strongly. Compare KCl 720, NaCl 790 and NaF 930 with CaO 3401 and MgO 3791 kJ mol<sup>−1</sup>. The cycle also shows why MgO exists at all: making Mg<sup>2+</sup> and O<sup>2−</sup> costs over 3000 kJ mol<sup>−1</sup>, but the huge lattice enthalpy more than repays it.": "格子エンタルピーは、イオン結合の強さを表します（構造 2.1）。イオンの<b>電荷が大きい</b>ほど、また<b>イオン半径が小さい</b>ほど、イオン同士が強く引き合うので、大きくなります。KCl 720、NaCl 790、NaF 930 と、CaO 3401、MgO 3791 kJ mol<sup>−1</sup> を比べてみましょう。このサイクルからは、MgO がそもそも存在する理由もわかります。Mg<sup>2+</sup> と O<sup>2−</sup> をつくるには 3000 kJ mol<sup>−1</sup> を超えるエネルギーが必要ですが、非常に大きな格子エンタルピーがそれを十分に補うのです。",

    // Born–Haber cycles > Additional HL > aria-label attribute
    "Horizontal bar chart of booklet lattice enthalpies: potassium chloride 720, sodium chloride 790, sodium fluoride 930, calcium oxide 3401 and magnesium oxide 3791 kilojoules per mole. The two oxides, with 2 plus and 2 minus ions, have bars about four times longer than the three 1 plus 1 minus halides.": "ブックレットの格子エンタルピーの横棒グラフです。塩化カリウム 720、塩化ナトリウム 790、フッ化ナトリウム 930、酸化カルシウム 3401、酸化マグネシウム 3791 キロジュール毎モル。2+ と 2− のイオンからなる 2 つの酸化物の棒は、1+ と 1− のハロゲン化物 3 つの棒の約 4 倍の長さです。",

    // Born–Haber cycles > Additional HL > figure label
    "Lattice enthalpy / kJ mol⁻¹": "格子エンタルピー / kJ mol⁻¹",

    // Born–Haber cycles > Additional HL > figure label
    "ion charges shown beside each formula": "化学式の横にイオンの電荷を示す",

    // Born–Haber cycles > Additional HL > figcaption
    "Lattice enthalpy (data booklet values) against the ions in the compound. Doubling both charges gives about four times the lattice enthalpy; among the 1+, 1− compounds, smaller ions give larger values.": "化合物中のイオンと格子エンタルピー（データブックレットの値）。電荷を両方とも 2 倍にすると、格子エンタルピーはおよそ 4 倍になります。1+ と 1− の化合物の中では、イオンが小さいほど値が大きくなります。",

    // Born–Haber cycles > common mistake > Additional HL > p
    "The Born–Haber slips markschemes see most: one atomization and one electron affinity of chlorine for MgCl<sub>2</sub> instead of two; the first ionization energy only for Mg<sup>2+</sup>; the whole Cl–Cl bond enthalpy instead of half for one Cl atom; a negative second electron affinity for oxygen; and calling a step “ionization energy” when it is an atomization or an electron affinity.": "マークスキームでよく見られるボルン・ハーバーサイクルの間違いは次のとおりです。MgCl<sub>2</sub> で塩素の原子化と電子親和力を 2 回ではなく 1 回しか数えること。Mg<sup>2+</sup> に第一イオン化エネルギーしか使わないこと。Cl 原子 1 個に Cl–Cl 結合エンタルピーの半分ではなく全部を使うこと。酸素の第二電子親和力を負にすること。そして、原子化や電子親和力の段階を「ionization energy」と呼ぶことです。",

    // Born–Haber cycles > exam tip (shown in English + translation) > Additional HL > p
    "Name steps exactly: “enthalpy of atomization”, “first ionization energy”, “first electron affinity”, “lattice enthalpy”, “enthalpy of formation”. When comparing lattice enthalpies, say <em>ionic</em> radius and ionic charge; markschemes have refused “atomic radius” and plain “size”.": "各段階は正確な名前で呼びましょう。「enthalpy of atomization」「first ionization energy」「first electron affinity」「lattice enthalpy」「enthalpy of formation」です。格子エンタルピーを比べるときは、<em>イオン</em>半径とイオンの電荷という言葉を使います。マークスキームでは「atomic radius」や単なる「size」は認められていません。",

    // Born–Haber cycles > not needed for IB > Additional HL > p
    "You will not be asked to construct a complete Born–Haber cycle from nothing: you interpret one and determine values from it. Only univalent and divalent ions are included, so no Al<sup>3+</sup> or N<sup>3−</sup>. Enthalpies of solution and hydration cycles, and calculated (theoretical) lattice enthalpies such as Born–Landé, are not in the course.": "完全なボルン・ハーバーサイクルを何もないところから組み立てる問題は出ません。出るのは、与えられたサイクルを読み取り、そこから値を求める問題です。扱うのは 1 価と 2 価のイオンだけなので、Al<sup>3+</sup> や N<sup>3−</sup> は出ません。溶解エンタルピーや水和のサイクル、ボルン・ランデの式などで計算する（理論的な）格子エンタルピーは、このコースの範囲外です。",

    // Born–Haber cycles > Additional HL > data-title attribute
    "Born–Haber cycles: quick check": "ボルン・ハーバーサイクル：確認テスト",

    // Where this topic stops > data-toc attribute
    "What is not in 1.2": "1.2 に含まれないこと",

    // Where this topic stops > h2
    "Where this topic stops": "このトピックの範囲の終わり",

    // Where this topic stops > p
    "Energy cycles attract a lot of extra material. This table shows what is in Reactivity 1.2, what is elsewhere, and what you can leave alone.": "エネルギーサイクルには、多くの追加の内容がつきものです。この表は、反応性 1.2 に含まれるもの、ほかのトピックにあるもの、無視してよいものを示します。",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "含まれる、ほかにある、必要ない",

    // Where this topic stops > table > th
    "Idea": "内容",

    // Where this topic stops > table > th
    // widget string (assets/js/widgets-r1-2.js)
    "Status": "位置づけ",

    // Where this topic stops > table > th
    "Δ<i>H</i> from average bond enthalpies; why they are averages": "平均結合エンタルピーからの Δ<i>H</i>。それらが平均値である理由",

    // Where this topic stops > table > td
    "SL and HL (1.2.1)": "SL と HL（1.2.1）",

    // Where this topic stops > table > th
    "Hess’s law with given equations": "与えられた反応式を使うヘスの法則",

    // Where this topic stops > table > td
    "SL and HL (1.2.2)": "SL と HL（1.2.2）",

    // Where this topic stops > table > th
    "Δ<i>H</i><sub>f</sub><sup>⦵</sup> and Δ<i>H</i><sub>c</sub><sup>⦵</sup>: definitions, equations, calculations with the booklet formulas": "Δ<i>H</i><sub>f</sub><sup>⦵</sup> と Δ<i>H</i><sub>c</sub><sup>⦵</sup>：定義、反応式、ブックレットの式を使う計算",

    // Where this topic stops > table > td
    "Additional HL (1.2.3, 1.2.4)": "HL 追加内容（1.2.3、1.2.4）",

    // Where this topic stops > table > th
    "Born–Haber cycles for univalent and divalent ions": "1 価と 2 価のイオンのボルン・ハーバーサイクル",

    // Where this topic stops > table > td
    "Additional HL (1.2.5)": "HL 追加内容（1.2.5）",

    // Where this topic stops > table > th
    "Measuring Δ<i>H</i> by calorimetry, <i>Q</i> = <i>mc</i>Δ<i>T</i>": "熱量測定による Δ<i>H</i> の測定、<i>Q</i> = <i>mc</i>Δ<i>T</i>",

    // Where this topic stops > table > td
    "Reactivity 1.1": "反応性 1.1",

    // Where this topic stops > table > th
    "Lattice enthalpy as a measure of ionic bond strength (charge and radius)": "イオン結合の強さの尺度としての格子エンタルピー（電荷と半径）",

    // Where this topic stops > table > td
    "Structure 2.1": "構造 2.1",

    // Where this topic stops > table > th
    "Entropy and Gibbs energy": "エントロピーとギブズエネルギー",

    // Where this topic stops > table > td
    "Reactivity 1.4 (Additional HL)": "反応性 1.4（HL 追加内容）",

    // Where this topic stops > table > th
    "Constructing a whole Born–Haber cycle unaided; ions with charge 3+ or 3−": "ボルン・ハーバーサイクル全体を自力で組み立てること。3+ や 3− の電荷のイオン",

    // Where this topic stops > table > td
    "Not assessed": "評価の対象外",

    // Where this topic stops > table > th
    "Enthalpy of solution and hydration cycles; Born–Landé or Kapustinskii lattice energies": "溶解エンタルピーと水和のサイクル。ボルン・ランデまたはカプスチンスキーの格子エネルギー",

    // Where this topic stops > table > td
    "Not in the IB guide": "IB の指導の手引きにはない",

    // Where this topic stops > table > th
    "Memorizing bond enthalpies, Δ<i>H</i><sub>f</sub>, Δ<i>H</i><sub>c</sub> or lattice enthalpy values": "結合エンタルピー、Δ<i>H</i><sub>f</sub>、Δ<i>H</i><sub>c</sub>、格子エンタルピーの値を暗記すること",

    // Where this topic stops > table > td
    "Not needed: they are in the data booklet": "必要ない：データブックレットに載っている",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "ほかのトピックとのつながり",

    // Linking it up > p
    "The guide asks questions that connect this topic to others. Here are short answers.": "指導の手引きには、このトピックをほかのトピックと結びつける問いがあります。短い答えを示します。",

    // Linking it up > h3
    "How would you expect bond enthalpy data to relate to bond length and polarity?": "結合エンタルピーのデータは、結合の長さや極性とどう関係すると考えられますか。",

    // Linking it up > p
    "Shorter bonds are usually stronger: the shared electrons are closer to both nuclei. That is why C≡C is stronger than C=C, which is stronger than C–C (Structure 2.2). A polar bond often has some extra strength from the attraction between the partial charges, so the very polar H–F bond is much stronger than the non-polar F–F bond.": "短い結合は、たいてい強い結合です。共有されている電子が両方の原子核に近いからです。そのため C≡C は C=C より強く、C=C は C–C より強くなります（構造 2.2）。極性のある結合は、部分電荷どうしの引力によってさらに強くなることが多いので、極性の大きな H–F 結合は、無極性の F–F 結合よりずっと強くなります。",

    // Linking it up > h3
    "How does the strength of a carbon–halogen bond affect the rate of nucleophilic substitution?": "炭素–ハロゲン結合の強さは、求核置換の速さにどのように影響しますか。",

    // Linking it up > p
    "To substitute a halogenoalkane, the C–halogen bond must break. The C–I bond is the weakest and C–F the strongest, so iodoalkanes react fastest and fluoroalkanes hardly react at all. Bond enthalpy, not bond polarity, decides the order here. You will meet this in Reactivity 3.4.": "ハロアルカンが置換されるには、C–ハロゲン結合が切れなければなりません。C–I 結合はいちばん弱く、C–F 結合はいちばん強いので、ヨードアルカンはいちばん速く反応し、フルオロアルカンはほとんど反応しません。ここで順序を決めるのは、結合の極性ではなく結合エンタルピーです。反応性 3.4 で学びます。",

    // Linking it up > h3
    "Why do CFCs in the atmosphere release chlorine radicals but not fluorine radicals?": "大気中の CFC は、なぜ塩素ラジカルを放出するのに、フッ素ラジカルは放出しないのですか。",

    // Linking it up > p
    "Ultraviolet light high in the atmosphere has enough energy to break the weaker C–Cl bond but not the much stronger C–F bond. So the chlorine atoms come off as radicals and destroy ozone (Reactivity 3.3).": "大気の高いところにある紫外線は、弱いほうの C–Cl 結合を切るのに十分なエネルギーをもっていますが、ずっと強い C–F 結合を切るほどではありません。そのため塩素原子がラジカルとして離れ、オゾンを破壊します（反応性 3.3）。",

    // Linking it up > Additional HL > h3
    "What factors influence the strength of lattice enthalpy in an ionic compound?": "イオン結合の化合物で、格子エンタルピーの大きさに影響する要因は何ですか。",

    // Linking it up > Additional HL > p
    "The charges on the ions and their ionic radii. Higher charges and smaller ions give a stronger electrostatic attraction, so a larger lattice enthalpy. Charge has the bigger effect: MgO (2+, 2−) has nearly five times the lattice enthalpy of NaCl (1+, 1−). This links the Born–Haber values here to melting points in Structure 2.1.": "イオンの電荷とイオン半径です。電荷が大きく、イオンが小さいほど、静電気的な引力が強くなり、格子エンタルピーが大きくなります。電荷の影響のほうが大きく、MgO（2+、2−）の格子エンタルピーは NaCl（1+、1−）のほぼ 5 倍です。ここでのボルン・ハーバーの値は、構造 2.1 の融点とつながっています。",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習問題",

    // Exam-style practice > p
    "Work through the three levels in order. Write your working on paper with every sign, then type the answer. Each set draws questions you have not yet answered correctly first. In “SL core only” mode the Additional HL questions are left out.": "3 つのレベルを順番に解きましょう。符号をすべて書き込んだ計算を紙に書いてから、答えを入力します。各セットでは、まだ正解していない問題が先に出ます。「SL 内容のみ」モードでは、HL 追加内容の問題は出ません。",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "基礎：1 回に 1 つの考え方",

    // Exam-style practice > data-title attribute
    "1.2 foundation": "1.2 基礎",

    // Exam-style practice > h3
    "Exam standard": "試験レベル",

    // Exam-style practice > data-title attribute
    "1.2 exam standard": "1.2 試験レベル",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "チャレンジ：レベル 7 に挑戦",

    // Exam-style practice > data-title attribute
    "1.2 challenge": "1.2 チャレンジ",

    // Exam-style practice > Additional HL > data-title attribute
    "1.2 Additional HL only: formation, combustion and Born–Haber": "1.2 HL 追加内容のみ：生成、燃焼、ボルン・ハーバー",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of methane": "メタンの燃焼",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrogenation of ethene": "エテンの水素化",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrogen and chlorine": "水素と塩素",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of hydrogen": "水素の燃焼",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of ethanol (gas)": "エタノール（気体）の燃焼",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydration of ethene": "エテンの水和",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrazine burning in oxygen": "酸素中でのヒドラジンの燃焼",

    // widget string (assets/js/widgets-r1-2.js)
    "Reaction": "反応",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds to count": "数える結合",

    // widget string (assets/js/widgets-r1-2.js)
    "Every bond": "すべての結合",

    // widget string (assets/js/widgets-r1-2.js)
    "Only bonds that change": "変化する結合だけ",

    // widget string (assets/js/widgets-r1-2.js)
    "Energy-level diagram: reactants, an upward arrow for the energy absorbed to break bonds, a higher level of separated atoms, a downward arrow for the energy released when new bonds form, and the products; a third arrow shows ΔH from reactants to products": "エネルギー準位図：反応物、結合を切るために吸収するエネルギーを示す上向きの矢印、ばらばらの原子の高い準位、新しい結合ができるときに放出するエネルギーを示す下向きの矢印、そして生成物。3 本目の矢印は、反応物から生成物への ΔH を示します。",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds broken (absorbed)": "切れる結合（吸収）",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds formed (released)": "できる結合（放出）",

    // widget string (assets/js/widgets-r1-2.js)
    "So": "したがって",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds": "結合",

    // widget string (assets/js/widgets-r1-2.js)
    "Working": "計算",

    // widget string (assets/js/widgets-r1-2.js)
    "Total": "合計",

    // widget string (assets/js/widgets-r1-2.js)
    "enthalpy": "エンタルピー",

    // widget string (assets/js/widgets-r1-2.js)
    "gaseous atoms": "気体の原子",

    // widget string (assets/js/widgets-r1-2.js)
    "after breaking only these bonds": "これらの結合だけを切った後",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds broken: energy absorbed (+)": "切れる結合：吸収するエネルギー (+)",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds formed: energy released (−)": "できる結合：放出するエネルギー (−)",

    // widget string (assets/js/widgets-r1-2.js)
    "More energy is released forming bonds than is absorbed breaking them: exothermic.": "結合ができるときに放出するエネルギーのほうが、結合を切るときに吸収するエネルギーより大きいので、発熱です。",

    // widget string (assets/js/widgets-r1-2.js)
    "More energy is absorbed breaking bonds than is released forming them: endothermic.": "結合を切るときに吸収するエネルギーのほうが、結合ができるときに放出するエネルギーより大きいので、吸熱です。",

    // widget string (assets/js/widgets-r1-2.js)
    "* Value given here, not one of the booklet values quoted on this page.": "* このページで引用しているブックレットの値ではなく、ここで与えられた値です。",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds that appear on both sides cancel. The answer is the same as counting every bond, with less arithmetic.": "両辺にある結合は打ち消し合います。すべての結合を数えた場合と答えは同じで、計算が少なくなります。",

    // widget string (assets/js/widgets-r1-2.js)
    "Every species is a gas, so these average bond enthalpies apply. ΔH = Σ(bonds broken) − Σ(bonds formed).": "すべての物質が気体なので、これらの平均結合エンタルピーが使えます。ΔH = Σ(切れる結合) − Σ(できる結合)。",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation of carbon monoxide": "一酸化炭素の生成エンタルピー",

    // widget string (assets/js/widgets-r1-2.js)
    "Sulfur to sulfur trioxide": "硫黄から三酸化硫黄",

    // widget string (assets/js/widgets-r1-2.js)
    "Nitrogen to nitrogen dioxide": "窒素から二酸化窒素",

    // widget string (assets/js/widgets-r1-2.js)
    "Methane from its elements": "元素からのメタン",

    // widget string (assets/js/widgets-r1-2.js)
    "Problem": "問題",

    // widget string (assets/js/widgets-r1-2.js)
    "Reset": "リセット",

    // widget string (assets/js/widgets-r1-2.js)
    "Show a solution": "解答を見る",

    // widget string (assets/js/widgets-r1-2.js)
    "ΔH of your combination": "組み合わせた ΔH",

    // widget string (assets/js/widgets-r1-2.js)
    "(nothing: everything cancels)": "（なし：すべて打ち消される）",

    // widget string (assets/js/widgets-r1-2.js)
    "Target equation": "目的の反応式",

    // widget string (assets/js/widgets-r1-2.js)
    "Equation {n} as given": "与えられた式 {n}",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (do not use)": "0（使わない）",

    // widget string (assets/js/widgets-r1-2.js)
    "Multiply by": "かける数",

    // widget string (assets/js/widgets-r1-2.js)
    "Used as": "使い方",

    // widget string (assets/js/widgets-r1-2.js)
    "Add the equations you used and cancel what appears on both sides": "使った式を足して、両辺にあるものを打ち消す",

    // widget string (assets/js/widgets-r1-2.js)
    "(no equations used)": "（式を使っていません）",

    // widget string (assets/js/widgets-r1-2.js)
    "This is the target equation, so by Hess’s law ΔH = {h} kJ mol<sup>−1</sup>.": "これが目的の反応式なので、ヘスの法則より ΔH = {h} kJ mol<sup>−1</sup> です。",

    // widget string (assets/js/widgets-r1-2.js)
    "Choose how to use each given equation.": "与えられた各式をどう使うかを選びましょう。",

    // widget string (assets/js/widgets-r1-2.js)
    "{c} on the left": "左辺に {c}",

    // widget string (assets/js/widgets-r1-2.js)
    "{c} on the right": "右辺に {c}",

    // widget string (assets/js/widgets-r1-2.js)
    "none": "なし",

    // widget string (assets/js/widgets-r1-2.js)
    "{sp}: you have {have}, the target has {want}.": "{sp}：手元に {have}、目的の式では {want}。",

    // widget string (assets/js/widgets-r1-2.js)
    "Not the target yet.": "まだ目的の式ではありません。",

    // widget string (assets/js/widgets-r1-2.js)
    "Matches the target equation.": "目的の反応式と一致しました。",

    // widget string (assets/js/widgets-r1-2.js)
    "Does not match the target yet.": "まだ目的の反応式と一致しません。",

    // widget string (assets/js/widgets-r1-2.js)
    "No equations used.": "式を使っていません。",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation of methane": "メタンの生成",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation of propane": "プロパンの生成",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of methanol": "メタノールの燃焼",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of ethanol": "エタノールの燃焼",

    // widget string (assets/js/widgets-r1-2.js)
    "Data you are given": "与えられるデータ",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpies of formation, ΔHf": "生成エンタルピー ΔHf",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpies of combustion, ΔHc": "燃焼エンタルピー ΔHc",

    // widget string (assets/js/widgets-r1-2.js)
    "Formula": "式",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet order": "ブックレットの順序",

    // widget string (assets/js/widgets-r1-2.js)
    "Swapped order (a common slip)": "順序を入れ替える（よくある間違い）",

    // widget string (assets/js/widgets-r1-2.js)
    "Hess cycle. Top left: reactants. Top right: products. A horizontal arrow between them is the ΔH wanted. With formation data, arrows go up from the elements at the bottom to the reactants and to the products. With combustion data, arrows go down from the reactants and from the products to the combustion products at the bottom.": "ヘスサイクルの図です。左上に反応物、右上に生成物があり、その間の水平の矢印が求めたい ΔH です。生成データでは、下の元素から反応物と生成物へ上向きの矢印が出ます。燃焼データでは、反応物と生成物から下の燃焼生成物へ下向きの矢印が出ます。",

    // widget string (assets/js/widgets-r1-2.js)
    "Σ reactants": "Σ反応物",

    // widget string (assets/js/widgets-r1-2.js)
    "Σ products": "Σ生成物",

    // widget string (assets/js/widgets-r1-2.js)
    "Check": "確認",

    // widget string (assets/js/widgets-r1-2.js)
    "elements in their standard states": "標準状態の元素",

    // widget string (assets/js/widgets-r1-2.js)
    "combustion products": "燃焼生成物",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (does not burn)": "0（燃えない）",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (already fully burned)": "0（すでに完全に燃えている）",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (element)": "0（元素）",

    // widget string (assets/js/widgets-r1-2.js)
    "Given ΔHf values": "与えられた ΔHf の値",

    // widget string (assets/js/widgets-r1-2.js)
    "Given ΔHc values": "与えられた ΔHc の値",

    // widget string (assets/js/widgets-r1-2.js)
    "Substance": "物質",

    // widget string (assets/js/widgets-r1-2.js)
    "Amount": "量",

    // widget string (assets/js/widgets-r1-2.js)
    "Wrong order: the sign is flipped. The correct answer is {h} kJ mol<sup>−1</sup>.": "順序が逆なので、符号が反転しています。正しい答えは {h} kJ mol<sup>−1</sup> です。",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation: products minus reactants. Elements in their standard states count as zero.": "生成：生成物 − 反応物。標準状態の元素は 0 とします。",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion: reactants minus products. Anything that cannot burn further counts as zero.": "燃焼：反応物 − 生成物。それ以上燃えないものは 0 とします。",

    // widget string (assets/js/widgets-r1-2.js)
    "Sign flipped by the slip.": "間違いによって符号が反転しました。",

    // widget string (assets/js/widgets-r1-2.js)
    "The other data set gives the same ΔH: {h} kJ mol<sup>−1</sup>.": "もう一方のデータでも同じ ΔH になります：{h} kJ mol<sup>−1</sup>。",

    // widget string (assets/js/widgets-r1-2.js)
    "The other data set gives {h} kJ mol<sup>−1</sup>: the same within the rounding of the given data.": "もう一方のデータでは {h} kJ mol<sup>−1</sup> になります。与えられたデータの丸めの範囲で同じです。",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of atomization of {el}": "{el} の原子化エンタルピー",

    // widget string (assets/js/widgets-r1-2.js)
    "½ × {bond} bond enthalpy ({v})": "½ × {bond} 結合エンタルピー（{v}）",

    // widget string (assets/js/widgets-r1-2.js)
    "First ionization energy of {el}": "{el} の第一イオン化エネルギー",

    // widget string (assets/js/widgets-r1-2.js)
    "Second ionization energy of {el}": "{el} の第二イオン化エネルギー",

    // widget string (assets/js/widgets-r1-2.js)
    "First electron affinity of {el}": "{el} の第一電子親和力",

    // widget string (assets/js/widgets-r1-2.js)
    "Second electron affinity of {el}": "{el} の第二電子親和力",

    // widget string (assets/js/widgets-r1-2.js)
    "Compound": "化合物",

    // widget string (assets/js/widgets-r1-2.js)
    "Mode": "モード",

    // widget string (assets/js/widgets-r1-2.js)
    "Build it step by step": "1 段階ずつ組み立てる",

    // widget string (assets/js/widgets-r1-2.js)
    "Find the unknown": "未知の値を求める",

    // widget string (assets/js/widgets-r1-2.js)
    "Unknown": "未知の値",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy": "格子エンタルピー",

    // widget string (assets/js/widgets-r1-2.js)
    "Back": "戻る",

    // widget string (assets/js/widgets-r1-2.js)
    "Next step": "次の段階",

    // widget string (assets/js/widgets-r1-2.js)
    "Show all": "すべて表示",

    // widget string (assets/js/widgets-r1-2.js)
    "Show working": "計算を表示",

    // widget string (assets/js/widgets-r1-2.js)
    "Your value / kJ mol<sup>−1</sup> (with its sign)": "あなたの値 / kJ mol<sup>−1</sup>（符号つき）",

    // widget string (assets/js/widgets-r1-2.js)
    "Born–Haber cycle drawn as energy levels. The elements are at zero. Numbered arrows go up for atomization and ionization, and down for a negative electron affinity. The lattice enthalpy arrow goes up from the solid compound to the gaseous ions, and the enthalpy of formation arrow goes down from the elements to the compound. Not to scale.": "エネルギー準位として描いたボルン・ハーバーサイクルです。元素が 0 にあります。番号つきの矢印は、原子化とイオン化では上向き、負の電子親和力では下向きです。格子エンタルピーの矢印は固体の化合物から気体のイオンへ上向き、生成エンタルピーの矢印は元素から化合物へ下向きです。縮尺は正確ではありません。",

    // widget string (assets/js/widgets-r1-2.js)
    "Step": "段階",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy change": "エンタルピー変化",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle": "このサイクルから求めた格子エンタルピー",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation": "生成エンタルピー",

    // widget string (assets/js/widgets-r1-2.js)
    "given": "与えられる",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle (booklet value: {v})": "このサイクルから求めた格子エンタルピー（ブックレットの値：{v}）",

    // widget string (assets/js/widgets-r1-2.js)
    "Steps in the cycle for {f}": "{f} のサイクルの各段階",

    // widget string (assets/js/widgets-r1-2.js)
    "Elements in their standard states: the zero of the cycle.": "標準状態の元素：サイクルの 0。",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle: solid to gaseous ions": "このサイクルから求めた格子エンタルピー：固体から気体のイオン",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation: elements to solid": "生成エンタルピー：元素から固体",

    // widget string (assets/js/widgets-r1-2.js)
    "Find: {name}": "求めるもの：{name}",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data.": "ブックレットの値：第一イオン化エネルギー、電子親和力、O=O 結合エンタルピー。金属の原子化エンタルピー、第二イオン化エネルギー、ΔH<sub>f</sub> は与えられたデータです。",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data. The lattice enthalpy shown is the one this cycle gives; the booklet value ({v} kJ mol<sup>−1</sup>) differs slightly because the data come from different sources.": "ブックレットの値：第一イオン化エネルギー、電子親和力、O=O 結合エンタルピー。金属の原子化エンタルピー、第二イオン化エネルギー、ΔH<sub>f</sub> は与えられたデータです。表示した格子エンタルピーはこのサイクルから求めた値です。データが別々の出典から来ているので、ブックレットの値（{v} kJ mol<sup>−1</sup>）とは少し異なります。",

    // widget string (assets/js/widgets-r1-2.js)
    "Hess’s law: going round the cycle, the total enthalpy change is zero.": "ヘスの法則：サイクルを一周すると、エンタルピー変化の合計は 0 です。",

    // widget string (assets/js/widgets-r1-2.js)
    "sum of steps 1 to {n}": "段階 1 から {n} までの合計",

    // widget string (assets/js/widgets-r1-2.js)
    "sum of steps": "各段階の合計",

    // widget string (assets/js/widgets-r1-2.js)
    "Type a number, with a minus sign if it is negative.": "数値を入力します。負の場合はマイナス記号をつけます。",

    // widget string (assets/js/widgets-r1-2.js)
    "Correct: {v} kJ mol<sup>−1</sup>.": "正解です：{v} kJ mol<sup>−1</sup>。",

    // widget string (assets/js/widgets-r1-2.js)
    "Right size, wrong sign. Look at the direction of that arrow in the cycle.": "大きさは合っていますが、符号が違います。サイクルでその矢印がどちら向きかを見直しましょう。",

    // widget string (assets/js/widgets-r1-2.js)
    "That is the value for {n} mol. The question wants the value per mole of atoms or ions: divide by {n}.": "それは {n} mol あたりの値です。問題で求めているのは、原子またはイオン 1 mol あたりの値なので、{n} で割ります。",

    // widget string (assets/js/widgets-r1-2.js)
    "Not yet. Go round the cycle: every step up is +, every step down is −, and the total must equal ΔH<sub>f</sub>.": "まだ違います。サイクルを一周しましょう。上向きの段階は +、下向きの段階は − で、合計は ΔH<sub>f</sub> に等しくなければなりません。",

    // widget string (assets/js/widgets-r1-2.js)
    "not to scale": "縮尺は正確ではありません",

  }
});
