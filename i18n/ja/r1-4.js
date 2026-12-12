/* r1-4 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-4', {
  strings: {

    // page title (browser tab)
    "1.4 Entropy and spontaneity | IB Chem Lab": "1.4 エントロピーと自発性 | IB Chem Lab",

    // Entropy and spontaneity > page header > p
    "Reactivity 1.4 · Additional HL": "Reactivity 1.4 · Additional HL",

    // Entropy and spontaneity > page header > h1
    "Entropy and spontaneity": "エントロピーと自発性",

    // Entropy and spontaneity > page header > span
    "What determines the direction of chemical change?": "化学変化が進む向きは何で決まるのでしょうか。",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "できるようになること",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "このページの内容はすべて Additional HL です。ノートを見ずにできるようになったら、1 つずつチェックしましょう。",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe entropy as a measure of the dispersal of matter and energy, and rank solids, liquids and gases.": "エントロピーを物質とエネルギーの分散の度合いとして説明し、固体・液体・気体を順に並べる。",

    // What you need to be able to do > checklist > Additional HL > span
    "Predict whether a physical or chemical change increases or decreases the entropy of a system.": "物理変化や化学変化で、系のエントロピーが増えるか減るかを予測する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate ΔS<sup>⦵</sup> from standard entropy values, S<sup>⦵</sup>.": "標準エントロピー S<sup>⦵</sup> の値から ΔS<sup>⦵</sup> を計算する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup> to calculate any one of the terms, with consistent units.": "単位をそろえて、ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup> から、どの項でも計算で求める。",

    // What you need to be able to do > checklist > Additional HL > span
    "Interpret the sign of ΔG: a change is spontaneous when ΔG is negative.": "ΔG の符号を読み取る。ΔG が負のとき、その変化は自発的です。",

    // What you need to be able to do > checklist > Additional HL > span
    "Determine the temperature at which a reaction becomes spontaneous, and say whether it is above or below that temperature.": "反応が自発的になる温度を求め、その温度より高いときと低いときのどちらで自発的になるかを答える。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the signs of ΔH and ΔS to say when a reaction is spontaneous: always, never, at high T or at low T.": "ΔH と ΔS の符号から、反応がいつ自発的になるかを答える。いつでも・決して・高温で・低温で。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use ΔG = ΔG<sup>⦵</sup> + RT ln Q to decide the direction of change of a mixture.": "ΔG = ΔG<sup>⦵</sup> + RT ln Q を使って、混合物が変化する向きを判断する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Convert between ΔG<sup>⦵</sup> and K with ΔG<sup>⦵</sup> = −RT ln K, and link the sign of ΔG<sup>⦵</sup> to the size of K.": "ΔG<sup>⦵</sup> = −RT ln K で ΔG<sup>⦵</sup> と K を変換し、ΔG<sup>⦵</sup> の符号と K の大きさを結びつける。",

    // Before you start > data-toc attribute
    // Before you start > h2
    "Before you start": "始める前に",

    // Before you start > p
    "This page builds on two SL and HL core pages. Check that you can do these things first.": "このページは、SL と HL 共通の 2 つのページの内容の上に成り立っています。まず、次のことができるか確かめましょう。",

    // Before you start > li
    "Say that an <strong>exothermic</strong> change has a negative ΔH and an <strong>endothermic</strong> change has a positive ΔH, and give ΔH in <span class=\"unit\">kJ mol-1</span> with its sign. If not, go back to <a href=\"r1-1.html\">1.1 Measuring enthalpy changes</a>.": "<strong>発熱</strong>変化の ΔH は負、<strong>吸熱</strong>変化の ΔH は正であることを説明し、ΔH を符号つきで <span class=\"unit\">kJ mol-1</span> で表す。できなければ、<a href=\"r1-1.html\">1.1 Measuring enthalpy changes</a> に戻りましょう。",

    // Before you start > li
    "Calculate ΔH<sup>⦵</sup> from standard enthalpies of formation: products minus reactants, each multiplied by its coefficient, with ΔH<sub>f</sub><sup>⦵</sup> = 0 for an element in its standard state. If not, go back to <a href=\"r1-2.html\">1.2 Energy cycles in reactions</a> (the HL part).": "標準生成エンタルピーから ΔH<sup>⦵</sup> を計算する。生成物から反応物を引き、それぞれに係数をかける。標準状態の単体では ΔH<sub>f</sub><sup>⦵</sup> = 0 とする。できなければ、<a href=\"r1-2.html\">1.2 Energy cycles in reactions</a>（HL の部分）に戻りましょう。",

    // Before you start > li
    "Convert a temperature from °C to K by adding 273 (Structure 1.1).": "273 を足して、温度を °C から K に変換する（Structure 1.1）。",

    // Before you start > li
    "Recognise states of matter from state symbols: (s), (l), (g) and (aq).": "状態記号 (s)、(l)、(g)、(aq) から物質の状態を読み取る。",

    // Before you start > p
    "Enthalpy alone cannot tell you which way a change goes. Ice melts at room temperature, and that is endothermic. Ammonium nitrate dissolves in water and the beaker gets colder. This page adds the missing piece, <strong>entropy</strong>, and combines it with enthalpy in one quantity, <strong>Gibbs energy</strong>, that does predict the direction of change.": "エンタルピーだけでは、変化がどちら向きに進むかはわかりません。氷は室温で融けますが、これは吸熱変化です。硝酸アンモニウムは水に溶けて、ビーカーが冷たくなります。このページでは足りなかった考え方である<strong>エントロピー</strong>を学び、エンタルピーと 1 つの量にまとめた<strong>ギブズエネルギー</strong>を使って、変化の向きを予測します。",

    // Entropy: how spread out matter and energy are > data-toc attribute
    "What entropy is": "エントロピーとは",

    // Entropy: how spread out matter and energy are > h2
    "Entropy: how spread out matter and energy are": "エントロピー：物質とエネルギーの広がり方",

    // Entropy: how spread out matter and energy are > p
    "Open a bottle of perfume in a corner of a room. After a while you can smell it everywhere. The molecules spread out by themselves. They never gather back into the bottle on their own. Heat behaves the same way: a hot cup of tea passes energy to the cooler room until both are at the same temperature.": "部屋の隅で香水のびんを開けると、しばらくして部屋のどこでもにおいがします。分子はひとりでに広がり、自然にびんの中へ戻ることはありません。熱も同じです。熱いお茶は冷たい部屋にエネルギーを渡し、やがて両方が同じ温度になります。",

    // Entropy: how spread out matter and energy are > p
    "<dfn data-def=\"A measure of the dispersal or distribution of matter and/or energy in a system. Symbol S, unit J K⁻¹ mol⁻¹.\">Entropy</dfn>, symbol <i>S</i>, is a measure of the dispersal or distribution of matter and/or energy in a system. The more ways the particles and their energy can be arranged, the higher the entropy. Left to themselves, matter and energy tend to spread out.": "<dfn data-def=\"系の中での物質やエネルギーの分散（散らばり）の度合い。記号は S、単位は J K⁻¹ mol⁻¹。\">エントロピー <span class=\"en-term\">(entropy)</span></dfn>（記号 <i>S</i>）は、系の中での物質やエネルギーの分散の度合いを表す量です。粒子とそのエネルギーの並べ方が多いほど、エントロピーは大きくなります。物質とエネルギーは、放っておくと広がる向きに進みます。",

    // Entropy: how spread out matter and energy are > data-def attribute
    "A measure of the dispersal or distribution of matter and/or energy in a system. Symbol S, unit J K⁻¹ mol⁻¹.": "系の中での物質やエネルギーの分散（散らばり）の度合い。記号は S、単位は J K⁻¹ mol⁻¹。",

    // Entropy: how spread out matter and energy are > h3
    "Solid, liquid, gas": "固体・液体・気体",

    // Entropy: how spread out matter and energy are > p
    "In a solid, particles vibrate about fixed positions. In a liquid they move past each other but stay close together. In a gas they move fast and freely through the whole container. So, under the same conditions:": "固体では、粒子は決まった位置のまわりで振動しています。液体では、粒子は近くにいながら互いにすれ違って動きます。気体では、粒子は容器全体を速く自由に動き回ります。したがって、同じ条件では次の順になります。",

    // Entropy: how spread out matter and energy are > equation > maths line
    "<i>S</i>(solid) &lt; <i>S</i>(liquid) &lt; <i>S</i>(gas)": "<i>S</i>(固体) &lt; <i>S</i>(液体) &lt; <i>S</i>(気体)",

    // Entropy: how spread out matter and energy are > equation > dd
    "entropy <span class=\"unit\">J K-1 mol-1</span>": "エントロピー <span class=\"unit\">J K-1 mol-1</span>",

    // Entropy: how spread out matter and energy are > p
    "The jump from liquid to gas is much bigger than the jump from solid to liquid. For water at 298 K, the standard entropy of the liquid is 70.0 <span class=\"unit\">J K-1 mol-1</span> and of the gas 188.8 <span class=\"unit\">J K-1 mol-1</span>.": "液体から気体への増え方は、固体から液体への増え方よりずっと大きくなります。298 K の水では、液体の標準エントロピーは 70.0 <span class=\"unit\">J K-1 mol-1</span>、気体は 188.8 <span class=\"unit\">J K-1 mol-1</span> です。",

    // Entropy: how spread out matter and energy are > aria-label attribute
    "Particle pictures of entropy. A solid has particles in a tight, regular lattice and the lowest entropy. A liquid has particles close together but irregular. A gas has particles far apart and moving freely, with the highest entropy. A dissolving crystal sends its ions out through the water, which increases entropy.": "エントロピーの粒子モデル。固体は粒子が密で規則正しい結晶格子に並び、エントロピーが最も小さい。液体は粒子が近くにあるが不規則。気体は粒子が離れて自由に動き、エントロピーが最も大きい。結晶が溶けると、イオンが水中に散らばり、エントロピーが増える。",

    // Entropy: how spread out matter and energy are > figure label
    "solid": "固体",

    // Entropy: how spread out matter and energy are > figure label
    "liquid": "液体",

    // Entropy: how spread out matter and energy are > figure label
    "gas": "気体",

    // Entropy: how spread out matter and energy are > figure label
    "dissolving a salt": "塩の溶解",

    // Entropy: how spread out matter and energy are > figure label
    "crystal": "結晶",

    // Entropy: how spread out matter and energy are > figure label
    "ions spread through the water": "イオンが水中に広がる",

    // Entropy: how spread out matter and energy are > figcaption
    "Why S(solid) &lt; S(liquid) &lt; S(gas). The values under liquid and gas are the standard entropies of water, in J K<sup>−1</sup> mol<sup>−1</sup>. Below: a salt dissolving. Ions that were held in a lattice spread through the solution, so matter and energy are more dispersed.": "なぜ S(固体) &lt; S(液体) &lt; S(気体) なのか。液体と気体の下の値は、水の標準エントロピー（単位 J K<sup>−1</sup> mol<sup>−1</sup>）です。下の図は塩の溶解です。結晶格子に固定されていたイオンが溶液中に散らばるので、物質とエネルギーがより分散します。",

    // Entropy: how spread out matter and energy are > key idea > p
    "Gases dominate entropy changes. To predict the sign of ΔS for a reaction, count the moles of gas on each side first. More moles of gas on the product side means ΔS is positive.": "気体がエントロピー変化を支配します。反応で ΔS の符号を予測するには、まず両辺の気体の物質量を数えます。生成物側の気体の物質量が多いなら、ΔS は正です。",

    // Entropy: how spread out matter and energy are > h3
    "Predicting the sign of ΔS": "ΔS の符号の予測",

    // Entropy: how spread out matter and energy are > p
    "ΔS is the entropy of the final state minus the entropy of the initial state. Work through these checks in order.": "ΔS は、最終状態のエントロピーから最初の状態のエントロピーを引いたものです。次の確認を順に進めましょう。",

    // Entropy: how spread out matter and energy are > li
    "<strong>Moles of gas.</strong> If the number of moles of gas increases, ΔS is positive. If it decreases, ΔS is negative. For <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>, 4 mol of gas become 2 mol, so ΔS is negative.": "<strong>気体の物質量。</strong>気体の物質量が増えれば、ΔS は正です。減れば、ΔS は負です。<span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span> では、気体 4 mol が 2 mol になるので、ΔS は負です。",

    // Entropy: how spread out matter and energy are > li
    "<strong>Changes of state.</strong> Melting, boiling and sublimation increase entropy. Freezing, condensing and deposition decrease it.": "<strong>状態変化。</strong>融解・沸騰・昇華ではエントロピーが増えます。凝固・凝縮・凝華では減ります。",

    // Entropy: how spread out matter and energy are > li
    "<strong>Dissolving and mixing.</strong> A solid dissolving in water usually increases entropy, because its particles spread through the solution. A precipitate forming does the opposite.": "<strong>溶解と混合。</strong>固体が水に溶けると、粒子が溶液中に広がるので、たいていエントロピーは増えます。沈殿ができるときは逆になります。",

    // Entropy: how spread out matter and energy are > li
    "<strong>No change in moles of gas.</strong> If the moles of gas are equal on both sides, ΔS is small. You cannot predict its sign with confidence. You need data.": "<strong>気体の物質量が変わらない場合。</strong>両辺の気体の物質量が等しいと、ΔS は小さくなります。符号を確実に予測することはできず、データが必要です。",

    // Entropy: how spread out matter and energy are > aria-label attribute
    "Decision tree for the sign of the entropy change. First count the moles of gas. If they change, more gas on the right means positive delta S and less gas means negative. If they do not change, check for a change of state or dissolving: melting, boiling and dissolving are positive, the reverse and precipitation are negative. Otherwise the change is small and the sign needs data.": "エントロピー変化の符号を決める判断図。まず気体の物質量を数える。変化するなら、右辺に気体が多ければ ΔS は正、少なければ負。変化しないなら、状態変化や溶解がないか調べる。融解・沸騰・溶解は正、その逆と沈殿は負。どちらでもなければ変化は小さく、符号にはデータが必要。",

    // Entropy: how spread out matter and energy are > figure label
    "Do the moles of gas": "気体の物質量は",

    // Entropy: how spread out matter and energy are > figure label
    "change?": "変わる？",

    // Entropy: how spread out matter and energy are > figure label
    "yes": "はい",

    // Entropy: how spread out matter and energy are > figure label
    "no": "いいえ",

    // Entropy: how spread out matter and energy are > figure label
    "more gas on the right": "右辺の気体が多い",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS positive (+)": "ΔS は正 (+)",

    // Entropy: how spread out matter and energy are > figure label
    "less gas on the right": "右辺の気体が少ない",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS negative (−)": "ΔS は負 (−)",

    // Entropy: how spread out matter and energy are > figure label
    "state change or": "状態変化か",

    // Entropy: how spread out matter and energy are > figure label
    "dissolving?": "溶解？",

    // Entropy: how spread out matter and energy are > figure label
    "s → l → g, dissolving:": "s → l → g、溶解：",

    // Entropy: how spread out matter and energy are > figure label
    "reverse, precipitation:": "逆の変化、沈殿：",

    // Entropy: how spread out matter and energy are > figure label
    "no change at all:": "変化がまったくない：",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS small: use data": "ΔS は小さい：データを使う",

    // Entropy: how spread out matter and energy are > figcaption
    "Predicting the sign of ΔS. Always count the moles of gas first: it settles most questions. Only when the moles of gas are unchanged do the states and dissolving matter.": "ΔS の符号の予測。いつも最初に気体の物質量を数えましょう。それだけで、たいていの問題が決まります。気体の物質量が変わらないときだけ、状態や溶解が関わってきます。",

    // Entropy: how spread out matter and energy are > widget > data-title attribute
    "Entropy-sign sorter": "エントロピーの符号仕分け",

    // Entropy: how spread out matter and energy are > widget > figcaption
    "Predict the sign of ΔS for each change. After a correct answer the readout shows the moles of gas on each side. Count gas first, then look at the states.": "それぞれの変化で ΔS の符号を予測しましょう。正解すると、両辺の気体の物質量が表示されます。まず気体を数え、次に状態を見ましょう。",

    // Entropy: how spread out matter and energy are > common mistake > p
    "Wrong idea: “entropy is just disorder”. That word earns no marks on its own. Use the guide’s idea: entropy measures how <strong>dispersed</strong> matter and energy are. In an answer, say what changes, for example “3 mol of gas become 2 mol of gas, so there are fewer ways to distribute the energy”.": "よくある誤解：「エントロピーとは単なる乱雑さのこと」。この言葉だけでは得点になりません。ガイドの考え方を使いましょう。エントロピーは、物質とエネルギーがどれだけ<strong>分散</strong>しているかを表します。答えでは、何が変わるのかを書きます。たとえば「気体 3 mol が気体 2 mol になるので、エネルギーを分配する方法が少なくなる」のように書きます。",

    // Entropy: how spread out matter and energy are > exam tip (shown in English + translation) > p
    "When asked to predict the sign of ΔS, a sign alone scores nothing. Give the reason: “ΔS is negative because the number of moles of gas decreases (from 4 to 2)”. Read the state symbols carefully: <span class=\"chem\">H2O(l)</span> and <span class=\"chem\">H2O(g)</span> change the count.": "ΔS の符号を予測する問題では、符号だけでは得点になりません。理由を書きましょう。「気体の物質量が (4 から 2 に) 減るので、ΔS は負である」。状態記号をよく読みましょう。<span class=\"chem\">H2O(l)</span> と <span class=\"chem\">H2O(g)</span> では、数える物質量が変わります。",

    // Entropy: how spread out matter and energy are > not needed for IB > p
    "You do not need the statistical formula <i>S</i> = <i>k</i> ln <i>W</i>, counting microstates, the Boltzmann constant or the laws of thermodynamics as named content. Entropy on this course is the idea of dispersal plus standard entropy values from the data booklet.": "統計的な式 <i>S</i> = <i>k</i> ln <i>W</i>、微視的状態の数え上げ、ボルツマン定数、熱力学の法則（名前のついた内容として）は必要ありません。このコースでのエントロピーは、分散という考え方と、データブックレットにある標準エントロピーの値です。",

    // Entropy: how spread out matter and energy are > data-title attribute
    "Predicting ΔS: quick check": "ΔS の予測：確認クイズ",

    // Calculating ΔS⦵ from standard entropies > data-toc attribute
    "Calculating ΔS⦵": "ΔS⦵ の計算",

    // Calculating ΔS⦵ from standard entropies > h2
    "Calculating ΔS<sup>⦵</sup> from standard entropies": "標準エントロピーから ΔS<sup>⦵</sup> を計算する",

    // Calculating ΔS⦵ from standard entropies > p
    "Every substance has a <dfn data-def=\"The entropy of one mole of a substance in its standard state at a stated temperature (usually 298 K) and 100 kPa. Unit J K⁻¹ mol⁻¹.\">standard entropy</dfn>, <i>S</i><sup>⦵</sup>, the entropy of one mole of it in its standard state. Values are positive for every substance at 298 K, including elements. The change for a reaction is worked out just like ΔH from enthalpies of formation: products minus reactants.": "どの物質にも<dfn data-def=\"標準状態にある物質 1 mol のエントロピー。温度は指定された値（ふつうは 298 K）、圧力は 100 kPa。単位は J K⁻¹ mol⁻¹。\">標準エントロピー <span class=\"en-term\">(standard entropy)</span></dfn><i>S</i><sup>⦵</sup> があります。これは、標準状態にある物質 1 mol のエントロピーです。298 K では、単体も含め、どの物質でも値は正です。反応のエントロピー変化は、生成エンタルピーから ΔH を求めるときと同じように計算します。生成物から反応物を引きます。",

    // Calculating ΔS⦵ from standard entropies > data-def attribute
    "The entropy of one mole of a substance in its standard state at a stated temperature (usually 298 K) and 100 kPa. Unit J K⁻¹ mol⁻¹.": "標準状態にある物質 1 mol のエントロピー。温度は指定された値（ふつうは 298 K）、圧力は 100 kPa。単位は J K⁻¹ mol⁻¹。",

    // Calculating ΔS⦵ from standard entropies > equation > maths line
    "Δ<i>S</i><sup>⦵</sup> = Σ<i>S</i><sup>⦵</sup>(products) − Σ<i>S</i><sup>⦵</sup>(reactants)": "Δ<i>S</i><sup>⦵</sup> = Σ<i>S</i><sup>⦵</sup>(生成物) − Σ<i>S</i><sup>⦵</sup>(反応物)",

    // Calculating ΔS⦵ from standard entropies > equation > dd
    "standard entropy change of reaction <span class=\"unit\">J K-1 mol-1</span>": "反応の標準エントロピー変化 <span class=\"unit\">J K-1 mol-1</span>",

    // Calculating ΔS⦵ from standard entropies > equation > dd
    "standard entropy of each substance, multiplied by its coefficient <span class=\"unit\">J K-1 mol-1</span>": "各物質の標準エントロピーに係数をかけたもの <span class=\"unit\">J K-1 mol-1</span>",

    // Calculating ΔS⦵ from standard entropies > common mistake > p
    "Wrong idea: “elements have zero entropy, like their zero ΔH<sub>f</sub><sup>⦵</sup>”. They do not. <span class=\"chem\">H2(g)</span> has <i>S</i><sup>⦵</sup> = 130.7 <span class=\"unit\">J K-1 mol-1</span>. ΔH<sub>f</sub><sup>⦵</sup> is a <em>change</em> measured from the elements, so it is zero for them. <i>S</i><sup>⦵</sup> is an absolute value of the substance itself.": "よくある誤解：「単体のエントロピーは、ΔH<sub>f</sub><sup>⦵</sup> が 0 であるのと同じように 0 である」。そうではありません。<span class=\"chem\">H2(g)</span> の <i>S</i><sup>⦵</sup> は 130.7 <span class=\"unit\">J K-1 mol-1</span> です。ΔH<sub>f</sub><sup>⦵</sup> は単体を基準にして測る<em>変化</em>なので、単体では 0 になります。<i>S</i><sup>⦵</sup> は、その物質そのものの絶対的な値です。",

    // Calculating ΔS⦵ from standard entropies > data booklet note > p
    "Standard entropy values, <i>S</i><sup>⦵</sup>, are given in the data booklet with the other thermodynamic data for selected compounds. You do not need to memorize them. The equation for ΔS<sup>⦵</sup> above is not something to look up: learn it.": "標準エントロピー <i>S</i><sup>⦵</sup> の値は、データブックレットに、ほかの熱力学データとともに一部の化合物について載っています。暗記する必要はありません。上の ΔS<sup>⦵</sup> の式は、調べるものではありません。覚えましょう。",

    // Calculating ΔS⦵ from standard entropies > table > caption
    "Data used on this page (given values, 298 K, 100 kPa)": "このページで使うデータ（与えられた値、298 K、100 kPa）",

    // Calculating ΔS⦵ from standard entropies > table > th
    "Substance": "物質",

    // Calculating ΔS⦵ from standard entropies > table > th
    "ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>": "ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup>": "S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">CaCO3(s)</span>": "<span class=\"chem\">CaCO3(s)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">CaO(s)</span>": "<span class=\"chem\">CaO(s)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">CO2(g)</span>": "<span class=\"chem\">CO2(g)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">NH3(g)</span>": "<span class=\"chem\">NH3(g)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">SO2(g)</span>": "<span class=\"chem\">SO2(g)</span>",

    // Calculating ΔS⦵ from standard entropies > table > th
    "<span class=\"chem\">SO3(g)</span>": "<span class=\"chem\">SO3(g)</span>",

    // Calculating ΔS⦵ from standard entropies > p
    "These are literature values chosen to be close to the data booklet. In an exam, always use the values printed in your booklet or in the question.": "これらはデータブックレットに近い値を選んだ文献値です。試験では、必ずデータブックレットか問題に書かれた値を使いましょう。",

    // Calculating ΔS⦵ from standard entropies > worked example > h3
    "ΔS<sup>⦵</sup> for the synthesis of ammonia": "アンモニア合成の ΔS<sup>⦵</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "Calculate the standard entropy change for <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>. Use the data in the table.": "<span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span> の標準エントロピー変化を計算しなさい。表のデータを使います。",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Predict the sign first": "まず符号を予測する",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "A quick prediction catches a reversed subtraction later.": "先に予測しておくと、あとで引き算の順番を逆にしたミスに気づけます。",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "moles of gas: 4 → 2, so Δ<i>S</i><sup>⦵</sup> should be negative": "気体の物質量：4 → 2 なので、Δ<i>S</i><sup>⦵</sup> は負になるはず",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Products: multiply by coefficients": "生成物：係数をかける",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "<i>S</i><sup>⦵</sup> is per mole, and there are 2 mol of ammonia.": "<i>S</i><sup>⦵</sup> は 1 mol あたりの値で、アンモニアは 2 mol あります。",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "Σ<i>S</i><sup>⦵</sup>(products) = 2(192.8) = 385.6 J K<sup>−1</sup> mol<sup>−1</sup>": "Σ<i>S</i><sup>⦵</sup>(生成物) = 2(192.8) = 385.6 J K<sup>−1</sup> mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Reactants: include the elements": "反応物：単体も含める",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "Elements have non-zero standard entropies, so both gases count.": "単体の標準エントロピーも 0 ではないので、気体 2 種類のどちらも数えます。",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "Σ<i>S</i><sup>⦵</sup>(reactants) = 191.6 + 3(130.7) = 583.7 J K<sup>−1</sup> mol<sup>−1</sup>": "Σ<i>S</i><sup>⦵</sup>(反応物) = 191.6 + 3(130.7) = 583.7 J K<sup>−1</sup> mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Products minus reactants": "生成物 − 反応物",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "The data have one decimal place, so the answer does too.": "データの小数点以下は 1 桁なので、答えも 1 桁にします。",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>. Negative, as predicted from the moles of gas.": "ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>。気体の物質量から予測したとおり、負です。",

    // Calculating ΔS⦵ from standard entropies > aria-label attribute
    "Stacked bar diagram for the synthesis of ammonia. The reactants N2 plus three H2 have a total standard entropy of 583.7. The product, two NH3, has 385.6. The difference is minus 198.1 joules per kelvin per mole.": "アンモニア合成の積み上げ棒グラフ。反応物 N2 と H2 3 つ分の標準エントロピーの合計は 583.7。生成物 NH3 2 つ分は 385.6。差は 1 mol あたり、1 K あたり −198.1 ジュール。",

    // Calculating ΔS⦵ from standard entropies > figure label
    "reactants: 4 mol of gas": "反応物：気体 4 mol",

    // Calculating ΔS⦵ from standard entropies > figure label
    "products: 2 mol of gas": "生成物：気体 2 mol",

    // Calculating ΔS⦵ from standard entropies > figure label
    "Fewer moles of gas, so the entropy falls.": "気体の物質量が減るので、エントロピーは減る。",

    // Calculating ΔS⦵ from standard entropies > figcaption
    "The worked example drawn to scale. Each block is a coefficient times S<sup></sup>, in J K<sup>−1</sup> mol<sup>−1</sup>. The products are shorter than the reactants, so ΔS<sup></sup> is negative. Note that the elements N<sub>2</sub> and H<sub>2</sub> have large, non-zero blocks.": "例題を縮尺どおりに描いた図。各ブロックは、係数 × S<sup></sup>（単位 J K<sup>−1</sup> mol<sup>−1</sup>）です。生成物の方が反応物より短いので、ΔS<sup></sup> は負です。単体の N<sub>2</sub> と H<sub>2</sub> のブロックが大きく、0 ではないことに注目しましょう。",

    // Calculating ΔS⦵ from standard entropies > try it > p
    "Calculate ΔS<sup>⦵</sup> for the decomposition of calcium carbonate, <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>. Use the data in the table. Include the sign.": "炭酸カルシウムの熱分解 <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span> の ΔS<sup>⦵</sup> を計算しなさい。表のデータを使い、符号も書きます。",

    // Calculating ΔS⦵ from standard entropies > try it > li
    "Predict first: a gas is made from a solid. What sign do you expect?": "まず予測：固体から気体ができます。符号はどうなると思いますか。",

    // Calculating ΔS⦵ from standard entropies > try it > li
    "Δ<i>S</i><sup>⦵</sup> = [<i>S</i><sup>⦵</sup>(CaO) + <i>S</i><sup>⦵</sup>(CO<sub>2</sub>)] − <i>S</i><sup>⦵</sup>(CaCO<sub>3</sub>) = (38.1 + 213.8) − 92.9.": "Δ<i>S</i><sup>⦵</sup> = [<i>S</i><sup>⦵</sup>(CaO) + <i>S</i><sup>⦵</sup>(CO<sub>2</sub>)] − <i>S</i><sup>⦵</sup>(CaCO<sub>3</sub>) = (38.1 + 213.8) − 92.9。",

    // Calculating ΔS⦵ from standard entropies > try it > p
    "Positive, because 1 mol of gas is produced from a solid.": "正です。固体から気体 1 mol ができるからです。",

    // Calculating ΔS⦵ from standard entropies > data-title attribute
    "Calculating ΔS⦵: quick check": "ΔS⦵ の計算：確認クイズ",

    // Gibbs energy: combining ΔH and ΔS > data-toc attribute
    "Gibbs energy": "ギブズエネルギー",

    // Gibbs energy: combining ΔH and ΔS > h2
    "Gibbs energy: combining ΔH and ΔS": "ギブズエネルギー：ΔH と ΔS を組み合わせる",

    // Gibbs energy: combining ΔH and ΔS > p
    "Two things favour a change. An exothermic change (ΔH negative) releases energy, which spreads into the surroundings. An increase in the entropy of the system (ΔS positive) spreads out matter and energy inside the system. Sometimes the two agree. Sometimes they pull in opposite directions, and then temperature decides which one wins.": "変化を起こしやすくする要因は 2 つあります。発熱変化 (ΔH が負) はエネルギーを放出し、そのエネルギーは周囲に広がります。系のエントロピーが増えること (ΔS が正) は、系の内部で物質とエネルギーを広げます。この 2 つが同じ向きのこともあれば、逆向きに引き合うこともあります。逆向きのときは、温度でどちらが勝つかが決まります。",

    // Gibbs energy: combining ΔH and ΔS > p
    "The <dfn data-def=\"ΔG relates the energy that can be obtained from a chemical reaction to the change in enthalpy, ΔH, the change in entropy, ΔS, and the absolute temperature, T: ΔG = ΔH − TΔS.\">change in Gibbs energy</dfn>, ΔG, combines them. It relates the energy that can be obtained from a chemical reaction to the change in enthalpy, the change in entropy and the absolute temperature.": "<dfn data-def=\"ΔG は、化学反応から取り出せるエネルギーを、エンタルピー変化 ΔH、エントロピー変化 ΔS、絶対温度 T と結びつける量：ΔG = ΔH − TΔS。\">ギブズエネルギー変化 <span class=\"en-term\">(change in Gibbs energy)</span></dfn>ΔG は、この 2 つを組み合わせた量です。化学反応から取り出せるエネルギーを、エンタルピー変化、エントロピー変化、絶対温度と結びつけます。",

    // Gibbs energy: combining ΔH and ΔS > data-def attribute
    "ΔG relates the energy that can be obtained from a chemical reaction to the change in enthalpy, ΔH, the change in entropy, ΔS, and the absolute temperature, T: ΔG = ΔH − TΔS.": "ΔG は、化学反応から取り出せるエネルギーを、エンタルピー変化 ΔH、エントロピー変化 ΔS、絶対温度 T と結びつける量：ΔG = ΔH − TΔS。",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard Gibbs energy change <span class=\"unit\">kJ mol-1</span>": "標準ギブズエネルギー変化 <span class=\"unit\">kJ mol-1</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard enthalpy change <span class=\"unit\">kJ mol-1</span>": "標準エンタルピー変化 <span class=\"unit\">kJ mol-1</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "absolute temperature <span class=\"unit\">K</span>": "絶対温度 <span class=\"unit\">K</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard entropy change <span class=\"unit\">J K-1 mol-1</span>, divided by 1000 to give <span class=\"unit\">kJ K-1 mol-1</span>": "標準エントロピー変化 <span class=\"unit\">J K-1 mol-1</span>。1000 で割って <span class=\"unit\">kJ K-1 mol-1</span> にする",

    // Gibbs energy: combining ΔH and ΔS > key idea > p
    "ΔH is in kJ, but ΔS is in J. Before you multiply by <i>T</i>, divide ΔS by 1000. The term <i>T</i>ΔS then has the same unit as ΔH, <span class=\"unit\">kJ mol-1</span>.": "ΔH は kJ ですが、ΔS は J です。<i>T</i> をかける前に、ΔS を 1000 で割りましょう。そうすると、<i>T</i>ΔS の単位が ΔH と同じ <span class=\"unit\">kJ mol-1</span> になります。",

    // Gibbs energy: combining ΔH and ΔS > data booklet note > p
    "The equation Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> is given in the data booklet. You must know how to use it, and that <i>T</i> is in kelvin. “Standard” on this page means 298 K unless a question gives another temperature.": "Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> の式は、データブックレットに載っています。使い方と、<i>T</i> をケルビンで入れることを身につけておきましょう。このページで「標準」といえば、問題が別の温度を示さない限り 298 K です。",

    // Gibbs energy: combining ΔH and ΔS > worked example > h3
    "ΔG<sup>⦵</sup> for decomposing limestone at 298 K": "298 K での石灰石の分解の ΔG<sup>⦵</sup>",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Calculate ΔG<sup>⦵</sup> at 298 K for <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>, using the data in the table. State whether the reaction is spontaneous at 298 K.": "表のデータを使って、<span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span> の 298 K での ΔG<sup>⦵</sup> を計算しなさい。298 K でこの反応が自発的かどうかも述べなさい。",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Find ΔH⦵ from enthalpies of formation": "生成エンタルピーから ΔH⦵ を求める",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Products minus reactants, as in Reactivity 1.2.": "生成物から反応物を引きます。Reactivity 1.2 と同じです。",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Find ΔS⦵ and convert to kJ": "ΔS⦵ を求めて kJ に換算する",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "You found ΔS<sup>⦵</sup> in the last “Try it”. Divide by 1000 to match the kJ of ΔH.": "直前の「やってみよう」で ΔS<sup>⦵</sup> を求めました。ΔH の kJ に合わせて、1000 で割ります。",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Substitute": "代入する",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Keep the brackets so the signs stay right.": "かっこをつけたままにして、符号を間違えないようにします。",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Interpret the sign": "符号を読み取る",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "A change is spontaneous only if ΔG is negative.": "変化が自発的なのは、ΔG が負のときだけです。",

    // Gibbs energy: combining ΔH and ΔS > worked example > maths line
    "Δ<i>G</i><sup>⦵</sup> = <b>+131 kJ mol<sup>−1</sup></b>: positive, so not spontaneous at 298 K": "Δ<i>G</i><sup>⦵</sup> = <b>+131 kJ mol<sup>−1</sup></b>：正なので、298 K では自発的ではない",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "ΔG<sup>⦵</sup> = +131 kJ mol<sup>−1</sup> at 298 K. Limestone does not decompose at room temperature.": "298 K で ΔG<sup>⦵</sup> = +131 kJ mol<sup>−1</sup>。石灰石は室温では分解しません。",

    // Gibbs energy: combining ΔH and ΔS > common mistake > p
    "The commonest error on this topic: 178.5 − (298 × 159.0) = −47 200. Mixing kJ and J gives a huge number with the wrong sign. If your ΔG is tens of thousands, check the units. Writing ΔH in J (178 500 J mol<sup>−1</sup>) also works, but then ΔG comes out in J mol<sup>−1</sup>.": "この単元で最も多い間違いです。178.5 − (298 × 159.0) = −47 200。kJ と J を混ぜると、符号が違う巨大な値になります。ΔG が何万にもなったら、単位を確認しましょう。ΔH を J で書く (178 500 J mol<sup>−1</sup>) 方法でもかまいませんが、その場合は ΔG が J mol<sup>−1</sup> で出ます。",

    // Gibbs energy: combining ΔH and ΔS > aria-label attribute
    "Bar charts of delta H, minus T delta S and delta G for four changes. Calcium carbonate decomposition at 298 K: plus 178.5, minus 47.4, plus 131.1. Ammonia synthesis at 298 K: minus 91.8, plus 59.0, minus 32.8. Boiling water at 298 K: plus 44.0, minus 35.4, plus 8.6. Boiling water at 373 K: plus 44.0, minus 44.3, minus 0.3.": "4 つの変化について、ΔH、−TΔS、ΔG の棒グラフ。298 K での炭酸カルシウムの分解：+178.5、−47.4、+131.1。298 K でのアンモニア合成：−91.8、+59.0、−32.8。298 K での水の沸騰：+44.0、−35.4、+8.6。373 K での水の沸騰：+44.0、−44.3、−0.3。",

    // Gibbs energy: combining ΔH and ΔS > figure label
    "kJ mol⁻¹ (left of 0: negative, right: positive)": "kJ mol⁻¹（0 の左は負、右は正）",

    // Gibbs energy: combining ΔH and ΔS > figcaption
    "ΔG<sup></sup> is the sum of the first two bars (ΔH<sup></sup> and −TΔS<sup></sup>). The entropy term grows with temperature: for water, ΔG<sup></sup> is +8.6 kJ mol<sup>−1</sup> at 298 K, so it does not boil, but it is almost zero at 373 K (100 °C), where liquid and vapour are in balance. Data: the values on this page.": "ΔG<sup></sup> は、最初の 2 本の棒 (ΔH<sup></sup> と −TΔS<sup></sup>) の和です。エントロピーの項は温度とともに大きくなります。水の ΔG<sup></sup> は 298 K では +8.6 kJ mol<sup>−1</sup> なので沸騰しませんが、373 K (100 °C) ではほぼ 0 になり、液体と蒸気がつり合います。データ：このページの値。",

    // Gibbs energy: combining ΔH and ΔS > try it > p
    "For <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>. Calculate ΔG<sup>⦵</sup> at 298 K.": "<span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span> では、ΔH<sup>⦵</sup> = −91.8 kJ mol<sup>−1</sup>、ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup> です。298 K での ΔG<sup>⦵</sup> を計算しなさい。",

    // Gibbs energy: combining ΔH and ΔS > try it > li
    "Convert ΔS<sup>⦵</sup> to kJ first: −198.1 ÷ 1000 = −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.": "まず ΔS<sup>⦵</sup> を kJ に換算します。−198.1 ÷ 1000 = −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>。",

    // Gibbs energy: combining ΔH and ΔS > try it > li
    "Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)). Subtracting a negative number adds.": "Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))。負の数を引くことは、足すことです。",

    // Gibbs energy: combining ΔH and ΔS > try it > p
    "Negative, so the synthesis of ammonia is spontaneous at 298 K. The −TΔS term (+59.0) works against the reaction, but ΔH wins at this temperature.": "負なので、アンモニアの合成は 298 K で自発的です。−TΔS の項 (+59.0) は反応を妨げますが、この温度では ΔH の方が勝ちます。",

    // Gibbs energy: combining ΔH and ΔS > not needed for IB > p
    "You do not need to calculate ΔG<sup>⦵</sup> from tables of Gibbs energies of formation. The outcome is to use Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>. You also do not need any “ΔG of the universe” or entropy of the surroundings derivation.": "ギブズエネルギーの生成値の表から ΔG<sup>⦵</sup> を計算する必要はありません。求められているのは、Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> を使うことです。「宇宙の ΔG」や周囲のエントロピーを導く必要もありません。",

    // Gibbs energy: combining ΔH and ΔS > data-title attribute
    "Gibbs energy: quick check": "ギブズエネルギー：確認クイズ",

    // Spontaneity and the effect of temperature > data-toc attribute
    "Spontaneity and temperature": "自発性と温度",

    // Spontaneity and the effect of temperature > h2
    "Spontaneity and the effect of temperature": "自発性と温度の影響",

    // Spontaneity and the effect of temperature > p
    "At constant pressure, a change is <dfn data-def=\"At constant pressure, a change is spontaneous if the change in Gibbs energy, ΔG, is negative.\">spontaneous</dfn> if ΔG is negative. If ΔG is positive, the change does not happen by itself, but the reverse change is spontaneous.": "定圧のとき、ΔG が負ならその変化は<dfn data-def=\"定圧では、ギブズエネルギー変化 ΔG が負であれば、その変化は自発的である。\">自発的 <span class=\"en-term\">(spontaneous)</span></dfn>です。ΔG が正なら、その変化はひとりでには起こりませんが、逆向きの変化は自発的です。",

    // Spontaneity and the effect of temperature > data-def attribute
    "At constant pressure, a change is spontaneous if the change in Gibbs energy, ΔG, is negative.": "定圧では、ギブズエネルギー変化 ΔG が負であれば、その変化は自発的である。",

    // Spontaneity and the effect of temperature > p
    "“Spontaneous” says nothing about speed. Methane and oxygen have a very negative ΔG<sup>⦵</sup>, yet a gas cooker does not light until you supply a spark. The reaction has a high activation energy (Reactivity 2.2), so at room temperature it is extremely slow.": "「自発的」は、速さについては何も言っていません。メタンと酸素の ΔG<sup>⦵</sup> は大きな負の値ですが、ガスコンロは火花を与えるまで点火しません。この反応は活性化エネルギーが大きいので（Reactivity 2.2）、室温では極めて遅いのです。",

    // Spontaneity and the effect of temperature > common mistake > p
    "Wrong idea: “spontaneous means fast” or “exothermic means spontaneous”. ΔG decides whether a change can happen by itself. Activation energy decides how fast. And an endothermic change can be spontaneous if its entropy increase is large enough.": "よくある誤解：「自発的とは速いということだ」「発熱なら自発的だ」。変化がひとりで起こりうるかどうかを決めるのは ΔG です。どれだけ速いかを決めるのは活性化エネルギーです。また、吸熱変化でも、エントロピーの増加が十分に大きければ自発的になります。",

    // Spontaneity and the effect of temperature > h3
    "The four sign combinations": "符号の 4 通りの組み合わせ",

    // Spontaneity and the effect of temperature > p
    "In Δ<i>G</i> = Δ<i>H</i> − <i>T</i>Δ<i>S</i>, temperature multiplies only the entropy term. So the higher the temperature, the more ΔS matters.": "Δ<i>G</i> = Δ<i>H</i> − <i>T</i>Δ<i>S</i> では、温度がかかるのはエントロピーの項だけです。そのため、温度が高いほど ΔS の影響が大きくなります。",

    // Spontaneity and the effect of temperature > table > caption
    "When is a reaction spontaneous?": "反応はいつ自発的になるか",

    // Spontaneity and the effect of temperature > table > th
    "Sign of −TΔS": "−TΔS の符号",

    // Spontaneity and the effect of temperature > table > th
    "ΔG negative (spontaneous)…": "ΔG が負（自発的）になるのは…",

    // Spontaneity and the effect of temperature > table > th
    // Spontaneity and the effect of temperature > table > td
    // Gibbs energy and equilibrium > table > th
    // Gibbs energy and equilibrium > table > td
    "negative": "負",

    // Spontaneity and the effect of temperature > table > td
    // Spontaneity and the effect of temperature > table > th
    // Gibbs energy and equilibrium > table > td
    // Gibbs energy and equilibrium > table > th
    "positive": "正",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>all</strong> temperatures": "<strong>すべての</strong>温度で",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>no</strong> temperature": "<strong>どの</strong>温度でも<strong>ならない</strong>",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>low</strong> temperatures, below <i>T</i> = ΔH ÷ ΔS": "<strong>低い</strong>温度、<i>T</i> = ΔH ÷ ΔS より下",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>high</strong> temperatures, above <i>T</i> = ΔH ÷ ΔS": "<strong>高い</strong>温度、<i>T</i> = ΔH ÷ ΔS より上",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Four quadrant diagram. Horizontal axis: sign of delta H, negative on the left. Vertical axis: sign of delta S, positive at the top. Top left, delta H negative and delta S positive: spontaneous at all temperatures. Top right, both positive: spontaneous at high temperature. Bottom left, both negative: spontaneous at low temperature. Bottom right, delta H positive and delta S negative: never spontaneous.": "4 つの象限の図。横軸は ΔH の符号で、左が負。縦軸は ΔS の符号で、上が正。左上は ΔH が負で ΔS が正：すべての温度で自発的。右上は両方とも正：高温で自発的。左下は両方とも負：低温で自発的。右下は ΔH が正で ΔS が負：決して自発的にならない。",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous at": "自発的になる温度",

    // Spontaneity and the effect of temperature > figure label
    "all temperatures": "すべての温度",

    // Spontaneity and the effect of temperature > figure label
    "high T (above ΔH ÷ ΔS)": "高温 (ΔH ÷ ΔS より上)",

    // Spontaneity and the effect of temperature > figure label
    "low T (below ΔH ÷ ΔS)": "低温 (ΔH ÷ ΔS より下)",

    // Spontaneity and the effect of temperature > figure label
    "not spontaneous": "自発的でない",

    // Spontaneity and the effect of temperature > figure label
    "at any temperature": "どの温度でも",

    // Spontaneity and the effect of temperature > figure label
    "ΔH negative": "ΔH 負",

    // Spontaneity and the effect of temperature > figure label
    "ΔH positive": "ΔH 正",

    // Spontaneity and the effect of temperature > figure label
    "exothermic": "発熱",

    // Spontaneity and the effect of temperature > figure label
    "endothermic": "吸熱",

    // Spontaneity and the effect of temperature > figcaption
    "The four sign cases of ΔG = ΔH − TΔS. Top row: ΔS positive (entropy increases). Bottom row: ΔS negative. In the two shaded boxes on the diagonal, temperature decides. The cross-over temperature is T = ΔH ÷ ΔS, with ΔH and ΔS in matching units.": "ΔG = ΔH − TΔS の符号の 4 通り。上の段は ΔS が正 (エントロピーが増える)。下の段は ΔS が負。対角線上の 2 つの色つきの枠では、温度で決まります。切り替わる温度は T = ΔH ÷ ΔS で、ΔH と ΔS の単位をそろえて計算します。",

    // Spontaneity and the effect of temperature > widget > data-title attribute
    "ΔG against temperature": "ΔG と温度の関係",

    // Spontaneity and the effect of temperature > widget > figcaption
    "Choose a reaction or one of the four sign cases, then move the sliders. The line meets the axis at ΔH when T = 0, and its slope is −ΔS. Where it crosses ΔG = 0, the reaction changes from spontaneous to non-spontaneous. The calculation assumes ΔH and ΔS do not change with temperature.": "反応か、符号の 4 通りのうち 1 つを選び、スライダーを動かしましょう。直線は T = 0 のとき ΔH で縦軸と交わり、傾きは −ΔS です。ΔG = 0 と交わるところで、反応は自発的から非自発的に変わります。この計算では、ΔH と ΔS が温度で変わらないものとしています。",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH −, ΔS +: always spontaneous. The line starts at delta H -100 at 0 K with gradient minus delta S.": "温度に対する ΔG のグラフ。ΔH −、ΔS +：常に自発的。直線は 0 K で ΔH = −100 から始まり、傾きは −ΔS。",

    // Spontaneity and the effect of temperature > figure label
    "always spontaneous": "常に自発的",

    // Spontaneity and the effect of temperature > figure label
    "temperature": "温度",

    // Spontaneity and the effect of temperature > figure label
    // widget string (assets/js/widgets-r1-4.js)
    "ΔG / kJ mol⁻¹": "ΔG / kJ mol⁻¹",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH +, ΔS −: never spontaneous. The line starts at delta H 100 at 0 K with gradient minus delta S.": "温度に対する ΔG のグラフ。ΔH +、ΔS −：決して自発的にならない。直線は 0 K で ΔH = 100 から始まり、傾きは −ΔS。",

    // Spontaneity and the effect of temperature > figure label
    "never spontaneous": "決して自発的にならない",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH −, ΔS −: spontaneous below Tc. The line starts at delta H -100 at 0 K with gradient minus delta S.": "温度に対する ΔG のグラフ。ΔH −、ΔS −：Tc より低いと自発的。直線は 0 K で ΔH = −100 から始まり、傾きは −ΔS。",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous below Tc": "Tc より低いと自発的",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH +, ΔS +: spontaneous above Tc. The line starts at delta H 100 at 0 K with gradient minus delta S.": "温度に対する ΔG のグラフ。ΔH +、ΔS +：Tc より高いと自発的。直線は 0 K で ΔH = 100 から始まり、傾きは −ΔS。",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous above Tc": "Tc より高いと自発的",

    // Spontaneity and the effect of temperature > figcaption
    "The four straight-line graphs of ΔG = ΔH − TΔS (ΔH = ±100 kJ mol<sup>−1</sup>, ΔS = ±100 or ±150 J K<sup>−1</sup> mol<sup>−1</sup>). The dot on the vertical axis is ΔH (T = 0); the gradient is −ΔS. Where the line is below the axis (shaded), ΔG is negative and the reaction is spontaneous. T<sub>c</sub> is the cross-over temperature ΔH ÷ ΔS.": "ΔG = ΔH − TΔS の 4 つの直線グラフ (ΔH = ±100 kJ mol<sup>−1</sup>、ΔS = ±100 または ±150 J K<sup>−1</sup> mol<sup>−1</sup>)。縦軸上の点は ΔH (T = 0) で、傾きは −ΔS です。直線が軸より下 (色つき) にあるところでは、ΔG が負で、反応は自発的です。T<sub>c</sub> は切り替わる温度 ΔH ÷ ΔS です。",

    // Spontaneity and the effect of temperature > h3
    "The temperature at which a reaction becomes spontaneous": "反応が自発的になる温度",

    // Spontaneity and the effect of temperature > p
    "For the two “it depends” cases, the change-over happens where ΔG = 0. Set Δ<i>H</i> − <i>T</i>Δ<i>S</i> = 0 and rearrange:": "「場合による」2 通りでは、切り替わるのは ΔG = 0 のときです。Δ<i>H</i> − <i>T</i>Δ<i>S</i> = 0 とおいて、式を変形します。",

    // Spontaneity and the effect of temperature > equation > dd
    "temperature at which ΔG = 0 <span class=\"unit\">K</span>": "ΔG = 0 になる温度 <span class=\"unit\">K</span>",

    // Spontaneity and the effect of temperature > equation > dd
    "enthalpy change, in J mol<sup>−1</sup> (or kJ mol<sup>−1</sup> with ΔS in kJ)": "エンタルピー変化。J mol<sup>−1</sup> で表す (ΔS を kJ で表すなら kJ mol<sup>−1</sup>)",

    // Spontaneity and the effect of temperature > equation > dd
    "entropy change <span class=\"unit\">J K-1 mol-1</span>": "エントロピー変化 <span class=\"unit\">J K-1 mol-1</span>",

    // Spontaneity and the effect of temperature > p
    "This rearrangement is not in the data booklet. It assumes that ΔH and ΔS stay the same as the temperature changes. That is only approximately true, so the answer is an estimate.": "この変形した式は、データブックレットには載っていません。温度が変わっても ΔH と ΔS は変わらないと仮定しています。これは近似的にしか正しくないので、答えは見積もりです。",

    // Spontaneity and the effect of temperature > worked example > h3
    "The minimum temperature to decompose limestone": "石灰石が分解する最低温度",

    // Spontaneity and the effect of temperature > worked example > p
    "For <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>, ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. Determine the temperature above which the reaction is spontaneous.": "<span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span> では、ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>、ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup> です。この反応が自発的になる温度（それより高い温度）を求めなさい。",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Decide above or below": "高いか低いかを決める",

    // Spontaneity and the effect of temperature > worked example > p
    "Both ΔH and ΔS are positive, so −TΔS becomes more negative as T rises.": "ΔH も ΔS も正なので、T が上がると −TΔS はより負になります。",

    // Spontaneity and the effect of temperature > worked example > maths line
    "(+, +): spontaneous <b>above</b> the change-over temperature": "(+, +)：切り替わる温度より<b>高い</b>と自発的",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Set ΔG = 0": "ΔG = 0 とおく",

    // Spontaneity and the effect of temperature > worked example > p
    "At the change-over, ΔH = TΔS.": "切り替わるところでは、ΔH = TΔS です。",

    // Spontaneity and the effect of temperature > worked example > maths line
    "0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>, so <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup>": "0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> より、<i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup>",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Make the units match": "単位をそろえる",

    // Spontaneity and the effect of temperature > worked example > p
    "Convert ΔH to J, or ΔS to kJ. Either way the energy units cancel and leave K.": "ΔH を J に換算するか、ΔS を kJ に換算します。どちらでもエネルギーの単位が打ち消し合って K が残ります。",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Round and state the answer": "丸めて答えを書く",

    // Spontaneity and the effect of temperature > worked example > p
    "The data have 4 significant figures; 3 or 4 are fine here.": "データの有効数字は 4 桁なので、ここでは 3 桁か 4 桁で十分です。",

    // Spontaneity and the effect of temperature > worked example > maths line
    "spontaneous above <b>1123 K</b> (about 850 °C)": "<b>1123 K</b> (約 850 °C) より高いと自発的",

    // Spontaneity and the effect of temperature > worked example > p
    "Above about 1.12 × 10<sup>3</sup> K, assuming ΔH and ΔS do not change with temperature. This is why lime kilns run at around 900 °C or more.": "ΔH と ΔS が温度で変わらないとすると、約 1.12 × 10<sup>3</sup> K より高い温度です。石灰窯が 900 °C 前後かそれ以上で運転されるのは、このためです。",

    // Spontaneity and the effect of temperature > exam tip (shown in English + translation) > p
    "Markschemes reward three things here: ΔH and ΔS in matching units, the value of <i>T</i>, and the right direction (“above” for +/+, “below” for −/−). If you are asked for an assumption, write “ΔH and ΔS do not change with temperature”. To show spontaneity, always quote the <strong>sign of ΔG</strong>: “ΔG is negative, so the reaction is spontaneous”.": "マークスキームで評価されるのは、次の 3 点です。ΔH と ΔS の単位がそろっていること、<i>T</i> の値、そして向きが正しいこと (+/+ なら「より高い」、−/− なら「より低い」)。仮定を問われたら、「ΔH と ΔS は温度で変わらない」と書きます。自発性を示すには、必ず <strong>ΔG の符号</strong>を書きましょう。「ΔG は負なので、反応は自発的である」。",

    // Spontaneity and the effect of temperature > try it > data-label attribute
    "Temperature": "温度",

    // Spontaneity and the effect of temperature > try it > p
    "For <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = −188.0 J K<sup>−1</sup> mol<sup>−1</sup>. Determine the temperature at which ΔG<sup>⦵</sup> = 0. Is the reaction spontaneous above or below it?": "<span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span> では、ΔH<sup>⦵</sup> = −197.8 kJ mol<sup>−1</sup>、ΔS<sup>⦵</sup> = −188.0 J K<sup>−1</sup> mol<sup>−1</sup> です。ΔG<sup>⦵</sup> = 0 になる温度を求めなさい。反応は、その温度より高いときと低いときのどちらで自発的ですか。",

    // Spontaneity and the effect of temperature > try it > li
    "Both signs are negative. Which term gets bigger as T rises, and does it help or hinder?": "符号はどちらも負です。T が上がると大きくなるのはどちらの項で、それは反応を助けますか、妨げますか。",

    // Spontaneity and the effect of temperature > try it > li
    "<i>T</i> = 197 800 ÷ 188.0. The two minus signs cancel.": "<i>T</i> = 197 800 ÷ 188.0。2 つのマイナスは打ち消し合います。",

    // Spontaneity and the effect of temperature > try it > p
    "ΔH and ΔS are both negative, so the reaction is spontaneous <strong>below</strong> about 1052 K. Above it, the −TΔS term (positive) outweighs ΔH.": "ΔH と ΔS がどちらも負なので、反応は約 1052 K より<strong>低い</strong>と自発的です。それより高いと、(正の) −TΔS の項が ΔH を上回ります。",

    // Spontaneity and the effect of temperature > h3
    "Endothermic but spontaneous": "吸熱なのに自発的",

    // Spontaneity and the effect of temperature > p
    "Ammonium nitrate dissolves in water at room temperature and the solution gets colder. ΔH is positive, so on enthalpy alone it should not happen. But dissolving spreads the ions through the water, so ΔS is large and positive. At 298 K, TΔS is bigger than ΔH, so ΔG is negative. The entropy term wins.": "硝酸アンモニウムは室温で水に溶け、溶液は冷たくなります。ΔH は正なので、エンタルピーだけでは起こらないはずです。しかし、溶けるとイオンが水中に広がるので、ΔS は大きな正の値になります。298 K では TΔS が ΔH より大きいので、ΔG は負になります。エントロピーの項が勝つのです。",

    // Spontaneity and the effect of temperature > not needed for IB > p
    "You do not need to know how ΔH and ΔS themselves change with temperature (Kirchhoff’s law). In every calculation, treat them as constant and say so if asked for an assumption.": "ΔH と ΔS 自体が温度でどう変わるか（キルヒホッフの法則）は知らなくてかまいません。どの計算でも、これらは一定として扱い、仮定を問われたらそう書きます。",

    // Spontaneity and the effect of temperature > data-title attribute
    "Spontaneity: quick check": "自発性：確認クイズ",

    // Gibbs energy and equilibrium > data-toc attribute
    "ΔG, Q and K": "ΔG、Q、K",

    // Gibbs energy and equilibrium > h2
    "Gibbs energy and equilibrium": "ギブズエネルギーと平衡",

    // Gibbs energy and equilibrium > p
    "ΔG<sup>⦵</sup> is for the standard state: every substance at 100 kPa or 1 mol dm<sup>−3</sup>. A real mixture is rarely like that. Its Gibbs energy change, ΔG, depends on how much of each substance is present. The reaction quotient, <i>Q</i>, measures that (you meet <i>Q</i> and <i>K</i> properly in <a href=\"r2-3.html\">Reactivity 2.3</a>).": "ΔG<sup>⦵</sup> は標準状態、つまりすべての物質が 100 kPa または 1 mol dm<sup>−3</sup> のときの値です。実際の混合物がそうなっていることはまれです。その混合物のギブズエネルギー変化 ΔG は、各物質がどれだけあるかで決まります。それを表すのが反応商 <i>Q</i> です (<i>Q</i> と <i>K</i> は <a href=\"r2-3.html\">Reactivity 2.3</a> でしっかり学びます)。",

    // Gibbs energy and equilibrium > equation > maths line
    "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i>": "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i>",

    // Gibbs energy and equilibrium > equation > dd
    "Gibbs energy change for the mixture as it is now <span class=\"unit\">J mol-1</span>": "今の混合物のギブズエネルギー変化 <span class=\"unit\">J mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span>": "標準ギブズエネルギー変化 <span class=\"unit\">J mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "気体定数、8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "temperature <span class=\"unit\">K</span>": "温度 <span class=\"unit\">K</span>",

    // Gibbs energy and equilibrium > equation > dd
    "reaction quotient (no unit)": "反応商 (単位なし)",

    // Gibbs energy and equilibrium > h3
    "As a reaction runs, ΔG heads to zero": "反応が進むと、ΔG は 0 に向かう",

    // Gibbs energy and equilibrium > p
    "Start with only reactants. <i>Q</i> is tiny, ln <i>Q</i> is large and negative, so ΔG is negative and the forward reaction goes. As products form, <i>Q</i> rises and ΔG becomes less negative. When ΔG reaches zero there is no further net change: the system is at <strong>equilibrium</strong>, and <i>Q</i> = <i>K</i>. Put ΔG = 0 and <i>Q</i> = <i>K</i> into the equation:": "反応物だけから始めます。<i>Q</i> は非常に小さく、ln <i>Q</i> は絶対値の大きな負の数なので、ΔG は負になり、正反応が進みます。生成物ができるにつれて <i>Q</i> は大きくなり、ΔG は負の度合いが小さくなります。ΔG が 0 になると、それ以上の正味の変化はなくなります。系は<strong>平衡</strong>にあり、<i>Q</i> = <i>K</i> です。式に ΔG = 0 と <i>Q</i> = <i>K</i> を代入すると、次の式になります。",

    // Gibbs energy and equilibrium > equation > maths line
    "Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i>": "Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i>",

    // Gibbs energy and equilibrium > equation > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span> (not kJ)": "標準ギブズエネルギー変化 <span class=\"unit\">J mol-1</span> (kJ ではない)",

    // Gibbs energy and equilibrium > equation > dd
    "equilibrium constant (no unit)": "平衡定数 (単位なし)",

    // Gibbs energy and equilibrium > data booklet note > p
    "Both Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i> and Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> are in the data booklet, with <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. Because <i>R</i> is in joules, put ΔG<sup>⦵</sup> in J mol<sup>−1</sup>.": "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i> と Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> は、どちらも <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> とともにデータブックレットに載っています。<i>R</i> がジュールで表されているので、ΔG<sup>⦵</sup> は J mol<sup>−1</sup> にして入れます。",

    // Gibbs energy and equilibrium > table > caption
    "Sign of ΔG⦵ and size of K": "ΔG⦵ の符号と K の大きさ",

    // Gibbs energy and equilibrium > table > th
    "ln K": "ln K",

    // Gibbs energy and equilibrium > table > th
    "Equilibrium mixture": "平衡混合物",

    // Gibbs energy and equilibrium > table > td
    "mostly products": "ほとんど生成物",

    // Gibbs energy and equilibrium > table > th
    // Gibbs energy and equilibrium > table > td
    "zero": "ゼロ",

    // Gibbs energy and equilibrium > table > td
    "similar amounts of reactants and products": "反応物と生成物がほぼ同量",

    // Gibbs energy and equilibrium > table > td
    "mostly reactants": "ほとんど反応物",

    // Gibbs energy and equilibrium > aria-label attribute
    "Number line of delta G standard against K at 298 kelvin. Negative values to the left have K greater than 1 and favour products. At minus 40, K is about 1.0 times 10 to the 7; at minus 20, 3.2 times 10 to the 3; at zero, 1; at plus 20, 3.1 times 10 to the minus 4; at plus 40, 9.6 times 10 to the minus 8.": "298 K での標準 ΔG と K の数直線。左側の負の値では K が 1 より大きく、生成物が有利。−40 では K は約 1.0 × 10 の 7 乗、−20 では 3.2 × 10 の 3 乗、0 では 1、+20 では 3.1 × 10 の −4 乗、+40 では 9.6 × 10 の −8 乗。",

    // Gibbs energy and equilibrium > figure label
    "products favoured": "生成物が有利",

    // Gibbs energy and equilibrium > figure label
    "reactants favoured": "反応物が有利",

    // Gibbs energy and equilibrium > figure label
    "ΔG / kJ mol⁻¹ at 298 K": "ΔG / kJ mol⁻¹ (298 K)",

    // Gibbs energy and equilibrium > figure label
    "each step of 5.7 kJ mol⁻¹ changes K by a factor of 10": "5.7 kJ mol⁻¹ ごとに K が 10 倍変わる",

    // Gibbs energy and equilibrium > figcaption
    "ΔG<sup></sup> and K at 298 K, from ΔG<sup></sup> = −<i>RT</i> ln <i>K</i> with R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. The scale is exponential: every 5.7 kJ mol<sup>−1</sup> multiplies or divides K by 10. A moderate ΔG<sup></sup> of ±40 kJ mol<sup>−1</sup> already means a very one-sided equilibrium.": "298 K での ΔG<sup></sup> と K。ΔG<sup></sup> = −<i>RT</i> ln <i>K</i> から求めたもので、R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> です。目盛りは指数的で、5.7 kJ mol<sup>−1</sup> ごとに K が 10 倍または 10 分の 1 になります。±40 kJ mol<sup>−1</sup> という中程度の ΔG<sup></sup> でも、平衡はすでに大きく一方に偏ります。",

    // Gibbs energy and equilibrium > widget > data-title attribute
    "ΔG⦵ and K converter": "ΔG⦵ と K の変換",

    // Gibbs energy and equilibrium > widget > figcaption
    "Move ΔG<sup>⦵</sup> or the temperature, or type a value of K. The graph uses log<sub>10</sub> K, so a straight line means that equal steps in ΔG<sup>⦵</sup> multiply K by equal factors. A few kJ mol<sup>−1</sup> change K a lot.": "ΔG<sup>⦵</sup> か温度を動かすか、K の値を入力しましょう。グラフは log<sub>10</sub> K を使っているので、直線は、ΔG<sup>⦵</sup> が同じ幅だけ変わるたびに K が同じ倍率で変わることを意味します。数 kJ mol<sup>−1</sup> の違いで、K は大きく変わります。",

    // Gibbs energy and equilibrium > key idea > p
    "K depends exponentially on ΔG<sup>⦵</sup>. At 298 K, making ΔG<sup>⦵</sup> 5.7 kJ mol<sup>−1</sup> more negative makes K ten times bigger. A ΔG<sup>⦵</sup> of −40 kJ mol<sup>−1</sup> already means K ≈ 10<sup>7</sup>: the reaction goes almost to completion.": "K は ΔG<sup>⦵</sup> に対して指数的に変わります。298 K では、ΔG<sup>⦵</sup> を 5.7 kJ mol<sup>−1</sup> だけ小さく (より負に) すると、K は 10 倍になります。ΔG<sup>⦵</sup> が −40 kJ mol<sup>−1</sup> なら、すでに K ≈ 10<sup>7</sup> で、反応はほぼ完全に進みます。",

    // Gibbs energy and equilibrium > worked example > h3
    "K from ΔG<sup>⦵</sup>": "ΔG<sup>⦵</sup> から K を求める",

    // Gibbs energy and equilibrium > worked example > p
    "For <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> at 298 K, ΔG<sup>⦵</sup> = −32.77 kJ mol<sup>−1</sup>. Calculate K at 298 K.": "298 K での <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> では、ΔG<sup>⦵</sup> = −32.77 kJ mol<sup>−1</sup> です。298 K での K を計算しなさい。",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Convert ΔG⦵ to J": "ΔG⦵ を J に換算する",

    // Gibbs energy and equilibrium > worked example > p
    "R is in J K<sup>−1</sup> mol<sup>−1</sup>.": "R の単位は J K<sup>−1</sup> mol<sup>−1</sup> です。",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Rearrange for ln K": "ln K について解く",

    // Gibbs energy and equilibrium > worked example > p
    "Divide both sides by −RT.": "両辺を −RT で割ります。",

    // Gibbs energy and equilibrium > worked example > maths line
    "ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = −(−32 770) ÷ (8.31 × 298) = +13.23": "ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = −(−32 770) ÷ (8.31 × 298) = +13.23",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Undo the natural log": "自然対数をはずす",

    // Gibbs energy and equilibrium > worked example > p
    "Use the e<sup>x</sup> key, not 10<sup>x</sup>.": "10<sup>x</sup> ではなく、e<sup>x</sup> キーを使います。",

    // Gibbs energy and equilibrium > worked example > p
    "K ≈ 5.6 × 10<sup>5</sup>. ΔG<sup>⦵</sup> is negative and K is much bigger than 1: at equilibrium at 298 K, products are favoured. (In industry the reaction is still run hot, because at 298 K it is far too slow.)": "K ≈ 5.6 × 10<sup>5</sup>。ΔG<sup>⦵</sup> は負で、K は 1 よりずっと大きいので、298 K の平衡では生成物が有利です。(工業では、298 K では反応が遅すぎるため、この反応は高温で行います。)",

    // Gibbs energy and equilibrium > try it > p
    "An equilibrium has K = 2.5 × 10<sup>3</sup> at 298 K. Calculate ΔG<sup>⦵</sup> in kJ mol<sup>−1</sup>.": "ある平衡の 298 K での K は 2.5 × 10<sup>3</sup> です。ΔG<sup>⦵</sup> を kJ mol<sup>−1</sup> で計算しなさい。",

    // Gibbs energy and equilibrium > try it > li
    "K is bigger than 1, so what sign must ΔG<sup>⦵</sup> have?": "K は 1 より大きいので、ΔG<sup>⦵</sup> の符号は何になるでしょうか。",

    // Gibbs energy and equilibrium > try it > li
    "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2500) in J mol<sup>−1</sup>. Then divide by 1000.": "J mol<sup>−1</sup> で、Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2500)。そのあと 1000 で割ります。",

    // Gibbs energy and equilibrium > try it > maths line
    "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2.5 × 10<sup>3</sup>) = −8.31 × 298 × 7.824 = −19 375 J mol<sup>−1</sup>": "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2.5 × 10<sup>3</sup>) = −8.31 × 298 × 7.824 = −19 375 J mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > try it > p
    "ΔG<sup>⦵</sup> = <strong>−19.4 kJ mol<sup>−1</sup></strong>. Negative, as expected for K &gt; 1.": "ΔG<sup>⦵</sup> = <strong>−19.4 kJ mol<sup>−1</sup></strong>。K &gt; 1 なので、予想どおり負です。",

    // Gibbs energy and equilibrium > h3
    "Which way will a mixture go?": "混合物はどちらに進むか",

    // Gibbs energy and equilibrium > p
    "The sign of ΔG for the actual mixture tells you the direction of the net reaction. Negative: net forward reaction (Q &lt; K). Positive: net reverse reaction (Q &gt; K). Zero: equilibrium.": "実際の混合物の ΔG の符号から、正味の反応の向きがわかります。負：正味で正反応が進む (Q &lt; K)。正：正味で逆反応が進む (Q &gt; K)。ゼロ：平衡。",

    // Gibbs energy and equilibrium > widget > data-title attribute
    "Approaching equilibrium": "平衡に近づく",

    // Gibbs energy and equilibrium > widget > figcaption
    "Set ΔG<sup>⦵</sup> and a starting value of Q, then press “Let it react a little” several times. Each press moves the mixture part of the way towards equilibrium. Watch ΔG get closer to zero. It never changes sign by itself.": "ΔG<sup>⦵</sup> と Q の初期値を設定し、「少し反応させる」を何回か押しましょう。押すたびに、混合物は平衡に向かって少しずつ進みます。ΔG が 0 に近づくようすを見ましょう。ΔG がひとりでに符号を変えることはありません。",

    // Gibbs energy and equilibrium > worked example > h3
    "Direction of change from ΔG": "ΔG からわかる変化の向き",

    // Gibbs energy and equilibrium > worked example > p
    "For <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span> at 298 K, ΔG<sup>⦵</sup> = +4.78 kJ mol<sup>−1</sup>. A mixture has Q = 0.010. Calculate ΔG for this mixture and deduce which way the reaction goes.": "298 K での <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span> では、ΔG<sup>⦵</sup> = +4.78 kJ mol<sup>−1</sup> です。ある混合物の Q は 0.010 です。この混合物の ΔG を計算し、反応がどちらに進むかを推論しなさい。",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Work in J": "J で計算する",

    // Gibbs energy and equilibrium > worked example > p
    "RT ln Q comes out in J mol<sup>−1</sup>.": "RT ln Q は J mol<sup>−1</sup> で求まります。",

    // Gibbs energy and equilibrium > worked example > maths line
    "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × ln 0.010 = 8.31 × 298 × (−4.605) = −11 404 J mol<sup>−1</sup>": "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × ln 0.010 = 8.31 × 298 × (−4.605) = −11 404 J mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Add ΔG⦵": "ΔG⦵ を足す",

    // Gibbs energy and equilibrium > worked example > p
    "Both terms must be in the same unit.": "2 つの項は同じ単位でなければなりません。",

    // Gibbs energy and equilibrium > worked example > p
    "The sign of ΔG for the mixture gives the direction.": "この混合物の ΔG の符号が、進む向きを示します。",

    // Gibbs energy and equilibrium > worked example > maths line
    "Δ<i>G</i> &lt; 0: net forward reaction, more NO<sub>2</sub> forms": "Δ<i>G</i> &lt; 0：正味で正反応が進み、NO<sub>2</sub> がさらにできる",

    // Gibbs energy and equilibrium > worked example > p
    "ΔG = −6.6 kJ mol<sup>−1</sup>. Although ΔG<sup>⦵</sup> is positive, this mixture has so little NO<sub>2</sub> that the forward reaction is spontaneous until Q reaches K = 0.145.": "ΔG = −6.6 kJ mol<sup>−1</sup>。ΔG<sup>⦵</sup> は正ですが、この混合物には NO<sub>2</sub> がとても少ないので、Q が K = 0.145 に達するまでは正反応が自発的です。",

    // Gibbs energy and equilibrium > try it > p
    "A reaction has ΔG<sup>⦵</sup> = −10.0 kJ mol<sup>−1</sup> at 298 K. A mixture has Q = 50. Calculate ΔG for this mixture, in kJ mol<sup>−1</sup>.": "ある反応の 298 K での ΔG<sup>⦵</sup> は −10.0 kJ mol<sup>−1</sup> です。ある混合物の Q は 50 です。この混合物の ΔG を kJ mol<sup>−1</sup> で計算しなさい。",

    // Gibbs energy and equilibrium > try it > li
    "Work out <i>RT</i> ln <i>Q</i> in J mol<sup>−1</sup>, then convert to kJ.": "<i>RT</i> ln <i>Q</i> を J mol<sup>−1</sup> で求め、そのあと kJ に換算します。",

    // Gibbs energy and equilibrium > try it > li
    "Δ<i>G</i> = −10.0 + (8.31 × 298 × ln 50) ÷ 1000.": "Δ<i>G</i> = −10.0 + (8.31 × 298 × ln 50) ÷ 1000。",

    // Gibbs energy and equilibrium > try it > maths line
    "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × 3.912 = 9688 J mol<sup>−1</sup> = 9.688 kJ mol<sup>−1</sup>": "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × 3.912 = 9688 J mol<sup>−1</sup> = 9.688 kJ mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > try it > p
    "Still negative, so a little more forward reaction happens. It is close to zero: this mixture is almost at equilibrium (K = 57 at 298 K).": "まだ負なので、正反応がもう少し進みます。0 に近いので、この混合物は平衡にほぼ達しています (298 K で K = 57)。",

    // Gibbs energy and equilibrium > common mistake > p
    "Two slips cost most marks here. First, using ΔG<sup>⦵</sup> in kJ with R in J, which gives K ≈ 1 for every reaction. Second, using log<sub>10</sub> instead of ln. The equation uses the natural logarithm: the “ln” and “e<sup>x</sup>” keys.": "ここで大きく失点するミスは 2 つあります。1 つめは、R を J で表しているのに ΔG<sup>⦵</sup> を kJ のまま使うことで、どの反応でも K ≈ 1 になってしまいます。2 つめは、ln の代わりに log<sub>10</sub> を使うことです。この式で使うのは自然対数で、電卓の「ln」キーと「e<sup>x</sup>」キーです。",

    // Gibbs energy and equilibrium > not needed for IB > p
    "You do not need to derive these equations, use activities or partial-pressure equilibrium constants (K<sub>p</sub>), or work out how K changes with temperature from an equation. Write K expressions and use Q against K as in Reactivity 2.3. The link Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> belongs to Reactivity 3.2.": "これらの式を導く必要も、活量や圧平衡定数 (K<sub>p</sub>) を使う必要も、式から温度による K の変化を求める必要もありません。K の式を書き、Reactivity 2.3 のように Q と K を比べます。Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> との関係は Reactivity 3.2 で学びます。",

    // Gibbs energy and equilibrium > data-title attribute
    "ΔG, Q and K: quick check": "ΔG、Q、K：確認クイズ",

    // Linking it up > h2
    "Linking it up": "つなげてみよう",

    // Linking it up > p
    "The syllabus asks questions that connect this topic to others. Here are short answers.": "シラバスには、この単元をほかの単元と結びつける問いがあります。ここに短い答えをまとめました。",

    // Linking it up > h3
    "Why is the entropy of a perfect crystal at 0 K predicted to be zero? (Structure 1.1)": "0 K の完全結晶のエントロピーが 0 と予測されるのはなぜですか。(Structure 1.1)",

    // Linking it up > p
    "At 0 K the particles have the lowest possible energy and no motion to share it out. In a perfect crystal every particle sits in its one place in the lattice. There is only one way to arrange the particles and their energy, so nothing is dispersed and the entropy is zero. Any real substance above 0 K has positive entropy, which is why every S<sup>⦵</sup> value at 298 K is positive.": "0 K では、粒子のエネルギーは最も低く、エネルギーを分け合うための運動もありません。完全結晶では、すべての粒子が結晶格子の決まった 1 つの位置にいます。粒子とそのエネルギーの並べ方は 1 通りしかないので、何も分散しておらず、エントロピーは 0 です。0 K より高い温度の実在の物質は、エントロピーが正になります。298 K での S<sup>⦵</sup> の値がどれも正なのは、そのためです。",

    // Linking it up > h3
    "How can electrochemical data also be used to predict the spontaneity of a reaction? (Reactivity 3.2)": "電気化学のデータからも、反応が自発的かどうかを予測できるのはなぜですか。(Reactivity 3.2)",

    // Linking it up > p
    "In a voltaic cell, a reaction with a positive standard cell potential, E<sup>⦵</sup><sub>cell</sub>, is spontaneous. The two are linked by Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>: a positive E<sup>⦵</sup> gives a negative ΔG<sup>⦵</sup>. You will use this equation in Reactivity 3.2.": "電池 (ボルタ電池) では、標準電池電位 E<sup>⦵</sup><sub>cell</sub> が正の反応は自発的です。両者は Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> で結ばれています。E<sup>⦵</sup> が正なら、ΔG<sup>⦵</sup> は負になります。この式は Reactivity 3.2 で使います。",

    // Linking it up > h3
    "What is the equilibrium mixture likely to contain when ΔG is positive? (Reactivity 2.3)": "ΔG が正のとき、平衡混合物には何が含まれていると考えられますか。(Reactivity 2.3)",

    // Linking it up > p
    "If ΔG<sup>⦵</sup> is positive, ln K is negative and K &lt; 1. The equilibrium mixture contains mostly reactants, with only a small amount of products. It is never zero products: K is never exactly 0. The more positive ΔG<sup>⦵</sup>, the smaller K and the less product there is at equilibrium.": "ΔG<sup>⦵</sup> が正なら、ln K は負で、K &lt; 1 です。平衡混合物にはほとんど反応物が含まれ、生成物はわずかです。生成物が 0 になることはありません。K が厳密に 0 になることはないからです。ΔG<sup>⦵</sup> が大きな正の値であるほど、K は小さく、平衡での生成物は少なくなります。",

    // Linking it up > h3
    "Why does a spontaneous reaction sometimes not happen? (Reactivity 2.2)": "自発的な反応が起こらないことがあるのはなぜですか。(Reactivity 2.2)",

    // Linking it up > p
    "ΔG tells you whether products are favoured, not how fast they form. A reaction with a high activation energy can have a very negative ΔG<sup>⦵</sup> and still be too slow to notice, like paper burning in air or diamond turning into graphite. Heat or a catalyst can make it go at a useful rate.": "ΔG からわかるのは、生成物が有利かどうかであり、生成する速さではありません。活性化エネルギーが大きい反応は、ΔG<sup>⦵</sup> が大きな負の値でも、気づかないほど遅いことがあります。空気中の紙の燃焼や、ダイヤモンドが黒鉛に変わる変化がその例です。加熱や触媒によって、実用的な速さで進めることができます。",

    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. Unless a question says otherwise, use R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> and T = 298 K. You get feedback after each question, and questions you have not yet answered correctly come up first.": "基礎から発展までの 3 セットです。ここにある問題はすべて Additional HL です。問題に指示がない限り、R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>、T = 298 K を使います。各問題のあとにフィードバックが出ます。まだ正解していない問題が先に出ます。",

    // Exam-style practice > data-title attribute
    "1.4 Foundation: one idea at a time": "1.4 基礎：1 つずつ理解する",

    // Exam-style practice > data-title attribute
    "1.4 Exam standard": "1.4 試験レベル",

    // Exam-style practice > data-title attribute
    "1.4 Challenge": "1.4 発展",

    // Exam-style practice > p
    "For enthalpy changes from formation data, go back to <a href=\"r1-2.html\">1.2 Energy cycles in reactions</a>. For equilibrium constants and Q, see <a href=\"r2-3.html\">2.3 How far? The extent of chemical change</a>.": "生成データからエンタルピー変化を求めるには、<a href=\"r1-2.html\">1.2 Energy cycles in reactions</a> に戻りましょう。平衡定数と Q については、<a href=\"r2-3.html\">2.3 How far? The extent of chemical change</a> を見ましょう。",

    // widget string (assets/js/widgets-r1-4.js)
    "The graph needs chart.js. The readout below still gives every value.": "グラフの表示には chart.js が必要です。下の読み取り欄では、すべての値を確認できます。",

    // widget string (assets/js/widgets-r1-4.js)
    "A liquid turns into a gas. Gas particles move freely through the whole container, so matter and energy are far more spread out.": "液体が気体になります。気体の粒子は容器全体を自由に動くので、物質とエネルギーがはるかに広がります。",

    // widget string (assets/js/widgets-r1-4.js)
    "A gas turns into a solid (deposition). The particles are locked in fixed positions, so they are much less dispersed.": "気体が固体になります (凝華)。粒子は決まった位置に固定されるので、分散の度合いはずっと小さくなります。",

    // widget string (assets/js/widgets-r1-4.js)
    "Sublimation: a solid becomes a gas. This is the biggest single jump in entropy for a substance.": "昇華：固体が気体になります。物質のエントロピーが 1 回の変化で増える量としては最大です。",

    // widget string (assets/js/widgets-r1-4.js)
    "Dissolving: ions leave a fixed lattice and spread through the solution. Most solids that dissolve show an increase in entropy. No gas is involved, so the change is smaller than for boiling.": "溶解：イオンが固定された結晶格子から離れ、溶液中に広がります。溶ける固体の多くは、エントロピーが増えます。気体が関わらないので、沸騰より変化は小さくなります。",

    // widget string (assets/js/widgets-r1-4.js)
    "Precipitation is the reverse of dissolving. Ions that were spread through the solution come together into a solid lattice.": "沈殿は溶解の逆です。溶液中に広がっていたイオンが集まって、固体の結晶格子になります。",

    // widget string (assets/js/widgets-r1-4.js)
    "4 mol of gas become 2 mol of gas. Fewer gas particles means fewer ways to spread the energy, so entropy decreases.": "気体 4 mol が気体 2 mol になります。気体の粒子が少ないと、エネルギーを広げる方法が少なくなるので、エントロピーは減ります。",

    // widget string (assets/js/widgets-r1-4.js)
    "A solid gives a gas. Moles of gas go from 0 to 1, and that outweighs everything else.": "固体から気体ができます。気体の物質量は 0 から 1 になり、それがほかのすべてに勝ります。",

    // widget string (assets/js/widgets-r1-4.js)
    "A gas is made from liquids, and there are more particles on the right (3 mol against 2 mol).": "液体から気体ができ、右辺の方が粒子が多くなります (2 mol に対して 3 mol)。",

    // widget string (assets/js/widgets-r1-4.js)
    "3 mol of gas become 2 mol of gas, so entropy decreases.": "気体 3 mol が気体 2 mol になるので、エントロピーは減ります。",

    // widget string (assets/js/widgets-r1-4.js)
    "Hydrogen gas is produced from a solid and a solution. Moles of gas go from 0 to 1.": "固体と溶液から水素ガスができます。気体の物質量は 0 から 1 になります。",

    // widget string (assets/js/widgets-r1-4.js)
    "2 mol of gas on each side. Every species is a gas and the number of gas particles does not change, so ΔS is small. Data give ΔS⦵ = +20 J K⁻¹ mol⁻¹, but you could not predict that sign with confidence.": "両辺とも気体 2 mol です。すべての物質が気体で、気体の粒子の数が変わらないので、ΔS は小さくなります。データでは ΔS⦵ = +20 J K⁻¹ mol⁻¹ ですが、この符号を確実に予測することはできません。",

    // widget string (assets/js/widgets-r1-4.js)
    "1 mol of gas becomes 1 mol of gas. The solid carbon hardly changes the total, so ΔS is close to zero. Data give ΔS⦵ = +2.9 J K⁻¹ mol⁻¹.": "気体 1 mol が気体 1 mol になります。固体の炭素は合計にほとんど影響しないので、ΔS は 0 に近くなります。データでは ΔS⦵ = +2.9 J K⁻¹ mol⁻¹ です。",

    // widget string (assets/js/widgets-r1-4.js)
    "Watch the state of the water. 3 mol of gas become 1 mol of gas plus a liquid, so entropy decreases.": "水の状態に注意しましょう。気体 3 mol が、気体 1 mol と液体になるので、エントロピーは減ります。",

    // widget string (assets/js/widgets-r1-4.js)
    "One solid gives 2 mol of gas. A large increase in entropy.": "固体 1 つから気体 2 mol ができます。エントロピーは大きく増えます。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS positive: entropy increases": "ΔS は正：エントロピーが増える",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS negative: entropy decreases": "ΔS は負：エントロピーが減る",

    // widget string (assets/js/widgets-r1-4.js)
    "Hard to predict: no change in moles of gas": "予測しにくい：気体の物質量が変わらない",

    // widget string (assets/js/widgets-r1-4.js)
    "Your prediction": "あなたの予測",

    // widget string (assets/js/widgets-r1-4.js)
    "Next change": "次の変化",

    // widget string (assets/js/widgets-r1-4.js)
    "Start again": "もう一度",

    // widget string (assets/js/widgets-r1-4.js)
    "Change {n} of {total}": "変化 {n} / {total}",

    // widget string (assets/js/widgets-r1-4.js)
    "{s} of {n}": "{n} 問中 {s} 問",

    // widget string (assets/js/widgets-r1-4.js)
    "Correct": "正解",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. Count the moles of gas on each side first: the side with more gas has more entropy.": "惜しい。まず両辺の気体の物質量を数えましょう。気体が多い方がエントロピーも大きくなります。",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. No gas is involved here, so look at the states: is matter becoming more spread out (solid → solution) or less (solution → solid)?": "惜しい。ここには気体が関わっていないので、状態を見ましょう。物質はより広がっていますか (固体 → 溶液)、それとも狭まっていますか (溶液 → 固体)。",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. Count the moles of gas on each side. When they are equal, the change in entropy is small and its sign cannot be predicted reliably.": "惜しい。両辺の気体の物質量を数えましょう。等しいときは、エントロピー変化は小さく、符号を確実に予測することはできません。",

    // widget string (assets/js/widgets-r1-4.js)
    "Try again": "もう一度やる",

    // widget string (assets/js/widgets-r1-4.js)
    "All {total} changes done.": "{total} 個の変化をすべて終えました。",

    // widget string (assets/js/widgets-r1-4.js)
    "You got {s} of {n} right first time.": "{n} 問中 {s} 問を 1 回で正解しました。",

    // widget string (assets/js/widgets-r1-4.js)
    "The rule that does most of the work: count the moles of gas. If they are equal, look at the states. Press Start again to have another go.": "いちばん役に立つ決まりは、気体の物質量を数えることです。等しいときは、状態を見ます。「もう一度」を押して、もう一度挑戦しましょう。",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH negative, ΔS positive": "ケース：ΔH 負、ΔS 正",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH positive, ΔS negative": "ケース：ΔH 正、ΔS 負",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH negative, ΔS negative": "ケース：ΔH 負、ΔS 負",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH positive, ΔS positive": "ケース：ΔH 正、ΔS 正",

    // widget string (assets/js/widgets-r1-4.js)
    "CaCO₃(s) → CaO(s) + CO₂(g)": "CaCO₃(s) → CaO(s) + CO₂(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "N₂(g) + 3H₂(g) → 2NH₃(g)": "N₂(g) + 3H₂(g) → 2NH₃(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "N₂O₄(g) → 2NO₂(g)": "N₂O₄(g) → 2NO₂(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "H₂O(l) → H₂O(g)": "H₂O(l) → H₂O(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "2SO₂(g) + O₂(g) → 2SO₃(g)": "2SO₂(g) + O₂(g) → 2SO₃(g)",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH negative, ΔS positive: spontaneous at all temperatures.": "ΔH 負、ΔS 正：すべての温度で自発的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH positive, ΔS negative: not spontaneous at any temperature.": "ΔH 正、ΔS 負：どの温度でも自発的でない。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH negative, ΔS negative: spontaneous only below {T} K.": "ΔH 負、ΔS 負：{T} K より低い温度でのみ自発的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH positive, ΔS positive: spontaneous only above {T} K.": "ΔH 正、ΔS 正：{T} K より高い温度でのみ自発的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS is zero, so ΔG = ΔH at every temperature: spontaneous.": "ΔS が 0 なので、どの温度でも ΔG = ΔH：自発的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS is zero, so ΔG = ΔH at every temperature: not spontaneous.": "ΔS が 0 なので、どの温度でも ΔG = ΔH：自発的でない。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH and ΔS are both zero: the system is at equilibrium at every temperature.": "ΔH も ΔS も 0：どの温度でも系は平衡にある。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH is zero, so the sign of ΔG is the sign of −TΔS: spontaneous at every temperature above 0 K.": "ΔH が 0 なので、ΔG の符号は −TΔS の符号と同じ：0 K より高いすべての温度で自発的。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH is zero and ΔS is negative: not spontaneous at any temperature above 0 K.": "ΔH が 0 で ΔS が負：0 K より高いどの温度でも自発的でない。",

    // widget string (assets/js/widgets-r1-4.js)
    "Start from": "開始する反応",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH⦵": "ΔH⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS⦵": "ΔS⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "Temperature, T": "温度 T",

    // widget string (assets/js/widgets-r1-4.js)
    "At equilibrium (ΔG = 0)": "平衡 (ΔG = 0)",

    // widget string (assets/js/widgets-r1-4.js)
    "Yes: ΔG is negative": "はい：ΔG は負",

    // widget string (assets/js/widgets-r1-4.js)
    "No: ΔG is positive": "いいえ：ΔG は正",

    // widget string (assets/js/widgets-r1-4.js)
    "no temperature above 0 K": "0 K より高い温度ではなし",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG⦵": "ΔG⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "{T} K": "{T} K",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG < 0: spontaneous": "ΔG < 0：自発的",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG > 0: not spontaneous": "ΔG > 0：自発的でない",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of ΔG⦵ against temperature for the chosen ΔH⦵ and ΔS⦵. The line crosses ΔG = 0 at the temperature where the reaction changes from spontaneous to non-spontaneous.": "選んだ ΔH⦵ と ΔS⦵ での、温度に対する ΔG⦵ のグラフ。直線が ΔG = 0 と交わる温度で、反応は自発的から非自発的に変わる。",

    // widget string (assets/js/widgets-r1-4.js)
    "Temperature / K": "温度 / K",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG⦵ / kJ mol⁻¹": "ΔG⦵ / kJ mol⁻¹",

    // widget string (assets/js/widgets-r1-4.js)
    "Or type a value of K": "または K の値を入力",

    // widget string (assets/js/widgets-r1-4.js)
    "Find ΔG⦵ from K": "K から ΔG⦵ を求める",

    // widget string (assets/js/widgets-r1-4.js)
    "Type a positive number for K, for example 2.5e3 or 4.0 × 10^-5. K is never zero or negative.": "K には正の数を入力しましょう。たとえば 2.5e3 や 4.0 × 10^-5。K が 0 や負になることはありません。",

    // widget string (assets/js/widgets-r1-4.js)
    "For K = {K} at {T} K, ΔG⦵ = {G} kJ mol⁻¹. That is off the scale of this slider (±{max} kJ mol⁻¹), so the graph shows the nearest end.": "{T} K で K = {K} のとき、ΔG⦵ = {G} kJ mol⁻¹ です。これはこのスライダーの範囲 (±{max} kJ mol⁻¹) を超えているので、グラフには最も近い端が表示されます。",

    // widget string (assets/js/widgets-r1-4.js)
    "K = 1: about equal amounts of reactants and products": "K = 1：反応物と生成物がほぼ同量",

    // widget string (assets/js/widgets-r1-4.js)
    "K > 1: products favoured": "K > 1：生成物が有利",

    // widget string (assets/js/widgets-r1-4.js)
    "K < 1: reactants favoured": "K < 1：反応物が有利",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of log10 K against ΔG⦵ at the chosen temperature. It is a straight line: each step of the same size in ΔG⦵ multiplies K by the same factor.": "選んだ温度での、ΔG⦵ に対する log10 K のグラフ。直線になる。ΔG⦵ が同じ幅だけ変わるたびに、K は同じ倍率で変わる。",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ K": "log₁₀ K",

    // widget string (assets/js/widgets-r1-4.js)
    "K = {K}": "K = {K}",

    // widget string (assets/js/widgets-r1-4.js)
    "K > 1: products": "K > 1：生成物",

    // widget string (assets/js/widgets-r1-4.js)
    "K < 1: reactants": "K < 1：反応物",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ Q (starting mixture)": "log₁₀ Q (最初の混合物)",

    // widget string (assets/js/widgets-r1-4.js)
    "Let it react a little": "少し反応させる",

    // widget string (assets/js/widgets-r1-4.js)
    "Q = K and ΔG = 0: the mixture is at equilibrium. No further net change.": "Q = K で ΔG = 0：混合物は平衡にある。これ以上の正味の変化はない。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG is negative (Q < K): net forward reaction. Products form, Q rises and ΔG becomes less negative.": "ΔG は負 (Q < K)：正味で正反応が進む。生成物ができ、Q が大きくなり、ΔG は負の度合いが小さくなる。",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG is positive (Q > K): net reverse reaction. Reactants form, Q falls and ΔG becomes less positive.": "ΔG は正 (Q > K)：正味で逆反応が進む。反応物ができ、Q が小さくなり、ΔG は正の度合いが小さくなる。",

    // widget string (assets/js/widgets-r1-4.js)
    "Q = K": "Q = K",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of ΔG against log10 Q. ΔG rises in a straight line as Q increases and is zero where Q equals K.": "log10 Q に対する ΔG のグラフ。Q が大きくなるにつれて ΔG は直線的に増え、Q が K に等しいところで 0 になる。",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ Q": "log₁₀ Q",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG < 0: forward": "ΔG < 0：正反応",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG > 0: reverse": "ΔG > 0：逆反応",

  }
});
