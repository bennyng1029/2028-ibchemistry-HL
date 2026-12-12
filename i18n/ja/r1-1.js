/* r1-1 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-1', {
  strings: {

    // page title (browser tab)
    "Reactivity 1.1 Measuring enthalpy changes | IB Chem Lab": "Reactivity 1.1 エンタルピー変化の測定 | IB Chem Lab",

    // Measuring enthalpy changes > page header > p
    "Reactivity 1.1": "Reactivity 1.1",

    // Measuring enthalpy changes > page header > h1
    "Measuring enthalpy changes": "エンタルピー変化の測定",

    // Measuring enthalpy changes > page header > span
    "What can be deduced from the temperature change that accompanies chemical or physical change?": "化学変化や物理変化にともなう温度変化から、何がわかるでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This topic is about reading energy changes from temperature changes. Half of it is ideas, half is one calculation that you will use for the rest of the course. Tick each item when you can do it without your notes. All of it is SL and HL core. There is no Additional HL content in Reactivity 1.1.": "このトピックは、温度変化からエネルギーの変化を読み取る学習です。半分は考え方、残りの半分はこのあとのコースでずっと使う 1 つの計算です。ノートを見ずにできるようになったら、項目ごとにチェックを付けましょう。すべて SL・HL 共通の内容で、Reactivity 1.1 に HL 追加内容 (Additional HL) はありません。",

    // What you need to be able to do > checklist > span
    "Say what the system and the surroundings are in a reaction, and explain that energy moves between them while the total energy stays the same.": "反応における系と外界とは何かを述べ、エネルギーは両者の間で移動するが、全体のエネルギーは変わらないことを説明する。",

    // What you need to be able to do > checklist > span
    "Explain the difference between heat and temperature.": "熱と温度の違いを説明する。",

    // What you need to be able to do > checklist > span
    "Classify a reaction as exothermic or endothermic from the temperature change of the surroundings, and give the sign of Δ<i>H</i>.": "外界の温度変化から反応を発熱反応か吸熱反応かに分類し、Δ<i>H</i> の符号を答える。",

    // What you need to be able to do > checklist > span
    "Sketch and interpret energy profiles for exothermic and endothermic reactions, and use them to compare the stability of reactants and products.": "発熱反応と吸熱反応のエネルギー図（エネルギープロファイル）を描いて読み取り、反応物と生成物の安定性を比べる。",

    // What you need to be able to do > checklist > span
    "State what Δ<i>H</i><sup>⦵</sup> means, including standard conditions and its unit, <span class=\"unit\">kJ mol-1</span>.": "Δ<i>H</i><sup>⦵</sup> の意味（標準状態と単位 <span class=\"unit\">kJ mol-1</span> を含む）を述べる。",

    // What you need to be able to do > checklist > span
    "Use <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i> to calculate the enthalpy change of a reaction from calorimetry data.": "<i>Q</i> = <i>mc</i>Δ<i>T</i> と Δ<i>H</i> = −<i>Q</i>/<i>n</i> を使って、熱量測定のデータから反応のエンタルピー変化を計算する。",

    // What you need to be able to do > checklist > span
    "Correct for heat loss with a temperature–time graph, and explain why measured enthalpy changes are usually smaller than literature values.": "温度−時間グラフで熱の損失を補正し、測定したエンタルピー変化が文献値より小さくなることが多い理由を説明する。",

    // System, surroundings, heat and temperature > data-toc attribute
    "System, heat and temperature": "系と熱と温度",

    // System, surroundings, heat and temperature > h2
    // Where this topic stops > table > th
    "System, surroundings, heat and temperature": "系、外界、熱、温度",

    // System, surroundings, heat and temperature > p
    "When magnesium ribbon fizzes in acid, the test tube gets warm. Energy has moved out of the reacting chemicals and into the water, the glass and your hand. To talk about this clearly, chemists split the world in two.": "マグネシウムのリボンが酸の中で泡を出すと、試験管が温かくなります。エネルギーが、反応している物質から水やガラス、そして手へ移ったのです。これをはっきり話すために、化学では世界を 2 つに分けます。",

    // System, surroundings, heat and temperature > p
    "The <dfn data-def=\"The part being studied: in a reaction, the reacting chemicals.\">system</dfn> is the reacting chemicals. The <dfn data-def=\"Everything outside the system: the solvent water, the container, the thermometer, the air.\">surroundings</dfn> are everything else: the water the chemicals are dissolved in, the container, the thermometer and the air.": "<dfn data-def=\"調べている部分です。反応では、反応する物質のことです。\">系 <span class=\"en-term\">(system)</span></dfn>は、反応する物質です。<dfn data-def=\"系の外側すべてです。溶媒の水、容器、温度計、空気などです。\">外界 <span class=\"en-term\">(surroundings)</span></dfn>は、それ以外のすべてです。物質を溶かしている水、容器、温度計、空気などが外界です。",

    // System, surroundings, heat and temperature > data-def attribute
    "The part being studied: in a reaction, the reacting chemicals.": "調べている部分です。反応では、反応する物質のことです。",

    // System, surroundings, heat and temperature > data-def attribute
    "Everything outside the system: the solvent water, the container, the thermometer, the air.": "系の外側すべてです。溶媒の水、容器、温度計、空気などです。",

    // System, surroundings, heat and temperature > p
    "During a reaction, energy is transferred between the system and the surroundings. Energy is not made or destroyed. Whatever the system loses, the surroundings gain, and the other way round. This is the law of conservation of energy, and every calculation in Reactivity 1 rests on it.": "反応の間、エネルギーは系と外界の間で移動します。エネルギーは作られることも、なくなることもありません。系が失った分は外界が得て、その逆も同じです。これがエネルギー保存の法則で、Reactivity 1 のすべての計算はこれにもとづいています。",

    // System, surroundings, heat and temperature > aria-label attribute
    "Two panels. Exothermic: arrows point out from the system to the surroundings, the surroundings warm up and delta H is negative. Endothermic: arrows point from the surroundings into the system, the surroundings cool down and delta H is positive.": "2 つの図です。発熱：矢印は系から外界へ向かい、外界は温まり、デルタ H は負です。吸熱：矢印は外界から系へ向かい、外界は冷え、デルタ H は正です。",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    // Exothermic and endothermic reactions > table > td
    // Energy profiles and relative stability > figure label
    "Exothermic": "発熱",

    // System, surroundings, heat and temperature > figure label
    "surroundings": "外界",

    // System, surroundings, heat and temperature > figure label
    "system": "系",

    // System, surroundings, heat and temperature > figure label
    "reacting chemicals": "反応する物質",

    // System, surroundings, heat and temperature > figure label
    "energy leaves the system": "エネルギーが系から出る",

    // System, surroundings, heat and temperature > figure label
    "surroundings warm up": "外界が温まる",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    "ΔH is negative": "ΔH は負",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    // Exothermic and endothermic reactions > table > td
    // Energy profiles and relative stability > figure label
    "Endothermic": "吸熱",

    // System, surroundings, heat and temperature > figure label
    "energy enters the system": "エネルギーが系に入る",

    // System, surroundings, heat and temperature > figure label
    "surroundings cool down": "外界が冷える",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    "ΔH is positive": "ΔH は正",

    // System, surroundings, heat and temperature > figcaption
    "The system is the reacting chemicals; everything else, including the water, the cup and the thermometer, is the surroundings. The arrows show the direction of energy transfer, and the sign of Δ<i>H</i> is written from the point of view of the system.": "系は反応する物質です。水、カップ、温度計を含め、それ以外はすべて外界です。矢印はエネルギーの移動する向きを表します。Δ<i>H</i> の符号は、系から見た向きで書きます。",

    // System, surroundings, heat and temperature > key idea > p
    "Energy lost by the system = energy gained by the surroundings. A thermometer cannot measure the system directly. It measures the surroundings, usually the water, and we work backwards to the reaction.": "系が失ったエネルギー = 外界が得たエネルギー。温度計では系を直接測れません。測れるのは外界（ふつうは水）で、そこから逆算して反応を調べます。",

    // System, surroundings, heat and temperature > h3
    "Heat is not the same as temperature": "熱と温度は同じではありません",

    // System, surroundings, heat and temperature > p
    "<dfn data-def=\"A measure of the average kinetic energy of the particles in a substance. Measured in K or °C.\">Temperature</dfn> is a measure of the average kinetic energy of the particles. It does not depend on how much substance there is. A drop of boiling water and a kettle of boiling water are at the same temperature.": "<dfn data-def=\"物質をつくる粒子の平均運動エネルギーの尺度です。K または °C で表します。\">温度 <span class=\"en-term\">(temperature)</span></dfn>は、粒子の平均運動エネルギーの尺度です。物質の量には関係しません。沸騰している水の 1 滴と、やかん 1 杯の沸騰している水は、同じ温度です。",

    // System, surroundings, heat and temperature > data-def attribute
    "A measure of the average kinetic energy of the particles in a substance. Measured in K or °C.": "物質をつくる粒子の平均運動エネルギーの尺度です。K または °C で表します。",

    // System, surroundings, heat and temperature > p
    "<dfn data-def=\"Energy transferred from one place to another because of a temperature difference. Measured in J or kJ.\">Heat</dfn> is energy that is transferred because of a temperature difference. It always flows from the hotter object to the colder one. It is measured in joules, and the amount needed depends on how much substance there is.": "<dfn data-def=\"温度差があるために、ある場所から別の場所へ移動するエネルギーです。J または kJ で表します。\">熱 <span class=\"en-term\">(heat)</span></dfn>は、温度差のために移動するエネルギーです。熱は必ず、温度の高い物体から低い物体へ流れます。単位はジュールで、必要な量は物質の量によって変わります。",

    // System, surroundings, heat and temperature > data-def attribute
    "Energy transferred from one place to another because of a temperature difference. Measured in J or kJ.": "温度差があるために、ある場所から別の場所へ移動するエネルギーです。J または kJ で表します。",

    // System, surroundings, heat and temperature > table > caption
    "Heat and temperature side by side": "熱と温度の比較",

    // System, surroundings, heat and temperature > table > th
    "Heat": "熱",

    // System, surroundings, heat and temperature > table > th
    // The standard enthalpy change, ΔH⦵ > table > th
    "Temperature": "温度",

    // System, surroundings, heat and temperature > table > th
    "What it is": "何か",

    // System, surroundings, heat and temperature > table > td
    "Energy transferred because of a temperature difference": "温度差のために移動するエネルギー",

    // System, surroundings, heat and temperature > table > td
    "A measure of the average kinetic energy of the particles": "粒子の平均運動エネルギーの尺度",

    // System, surroundings, heat and temperature > table > th
    "Unit": "単位",

    // System, surroundings, heat and temperature > table > td
    "<span class=\"unit\">J</span> or <span class=\"unit\">kJ</span>": "<span class=\"unit\">J</span> または <span class=\"unit\">kJ</span>",

    // System, surroundings, heat and temperature > table > td
    "<span class=\"unit\">K</span> or °C": "<span class=\"unit\">K</span> または °C",

    // System, surroundings, heat and temperature > table > th
    "Depends on the amount of substance?": "物質の量によって変わるか",

    // System, surroundings, heat and temperature > table > td
    "Yes": "変わる",

    // System, surroundings, heat and temperature > table > td
    "No": "変わらない",

    // System, surroundings, heat and temperature > table > th
    "Measured with": "測り方",

    // System, surroundings, heat and temperature > table > td
    "Not measured directly: calculated from a temperature change": "直接は測れない。温度変化から計算する",

    // System, surroundings, heat and temperature > table > td
    "A thermometer": "温度計",

    // System, surroundings, heat and temperature > p
    "So the same amount of heat raises the temperature of a small sample more than a large one. In the small sample the energy is shared among fewer particles, so each particle, on average, speeds up more.": "そのため、同じ量の熱を加えても、温度は少量の試料のほうが大量の試料より大きく上がります。少量の試料ではエネルギーを分け合う粒子が少ないので、粒子 1 個あたりの平均の速さがより大きく増えるからです。",

    // System, surroundings, heat and temperature > widget > data-title attribute
    "Heat versus temperature": "熱と温度",

    // System, surroundings, heat and temperature > widget > figcaption
    "Give two samples of water the same heat and compare their temperature rise. Then switch to “same temperature rise” and compare the heat each one needs. Heat depends on the amount; temperature does not.": "2 つの水の試料に同じ熱を与えて、温度の上がり方を比べましょう。次に「同じ温度上昇」に切り替えて、それぞれに必要な熱を比べます。熱は量によって変わり、温度は変わりません。",

    // System, surroundings, heat and temperature > common mistake > p
    "“The heat went up” mixes the two ideas. A temperature rises or falls; heat is transferred (it flows in or out). In an answer, say “the temperature of the water increased because heat was transferred to it from the reaction”.": "「熱が上がった」という言い方は、2 つの考えを混同しています。温度は上がったり下がったりし、熱は移動します（流れ込む、流れ出る）。答案では「反応から水へ熱が移動したので、水の温度が上がった」と書きましょう。",

    // System, surroundings, heat and temperature > not needed for IB > data-title attribute
    "Met before": "すでに学んだこと",

    // System, surroundings, heat and temperature > not needed for IB > p
    "Temperature as a measure of the average kinetic energy of particles, and converting °C to K, are from Structure 1.1. You do not need a definition of internal energy or any work terms here.": "温度が粒子の平均運動エネルギーの尺度であることと、°C から K への変換は、Structure 1.1 で学びました。ここでは、内部エネルギーの定義も仕事に関する用語も必要ありません。",

    // System, surroundings, heat and temperature > data-title attribute
    "Heat and temperature: quick check": "熱と温度：確認クイズ",

    // Exothermic and endothermic reactions > data-toc attribute
    "Exothermic and endothermic": "発熱と吸熱",

    // Exothermic and endothermic reactions > h2
    "Exothermic and endothermic reactions": "発熱反応と吸熱反応",

    // Exothermic and endothermic reactions > p
    "Reactions are sorted by the direction the energy moves.": "反応は、エネルギーが移動する向きで分類します。",

    // Exothermic and endothermic reactions > p
    "<strong>Exothermic:</strong> energy is transferred <em>from the system to the surroundings</em>. The surroundings warm up, so the thermometer reading <b>rises</b>. Δ<i>H</i> is <b>negative</b>.": "<strong>発熱 (exothermic)：</strong>エネルギーが<em>系から外界へ</em>移動します。外界が温まるので、温度計の示す値は<b>上がります</b>。Δ<i>H</i> は<b>負</b>です。",

    // Exothermic and endothermic reactions > p
    "<strong>Endothermic:</strong> energy is transferred <em>from the surroundings to the system</em>. The surroundings cool down, so the thermometer reading <b>falls</b>. Δ<i>H</i> is <b>positive</b>.": "<strong>吸熱 (endothermic)：</strong>エネルギーが<em>外界から系へ</em>移動します。外界が冷えるので、温度計の示す値は<b>下がります</b>。Δ<i>H</i> は<b>正</b>です。",

    // Exothermic and endothermic reactions > p
    "The sign of Δ<i>H</i> is written from the point of view of the system. In an exothermic reaction the system loses energy, so its enthalpy change is negative, even though the water gets hotter.": "Δ<i>H</i> の符号は、系から見た向きで書きます。発熱反応では系がエネルギーを失うので、水が熱くなっても、系のエンタルピー変化は負です。",

    // Exothermic and endothermic reactions > aria-label attribute
    "Two chains of reasoning. Exothermic: energy leaves the system, the surroundings warm up, the thermometer reading rises, delta H is negative. Endothermic: energy enters the system, the surroundings cool down, the thermometer reading falls, delta H is positive.": "2 つの推論の流れです。発熱：エネルギーが系から出る、外界が温まる、温度計の値が上がる、デルタ H は負。吸熱：エネルギーが系に入る、外界が冷える、温度計の値が下がる、デルタ H は正。",

    // Exothermic and endothermic reactions > figure label
    "Energy leaves the system": "エネルギーが系から出る",

    // Exothermic and endothermic reactions > figure label
    "Surroundings warm up": "外界が温まる",

    // Exothermic and endothermic reactions > figure label
    "Thermometer reading rises": "温度計の値が上がる",

    // Exothermic and endothermic reactions > figure label
    "Energy enters the system": "エネルギーが系に入る",

    // Exothermic and endothermic reactions > figure label
    "Surroundings cool down": "外界が冷える",

    // Exothermic and endothermic reactions > figure label
    "Thermometer reading falls": "温度計の値が下がる",

    // Exothermic and endothermic reactions > figcaption
    "Read down each column. The thermometer is in the surroundings, so its reading tells you which way the energy went. The sign of Δ<i>H</i> is the last step, not the first.": "それぞれの列を上から下へ読みましょう。温度計は外界に入っているので、その値からエネルギーが移動した向きがわかります。Δ<i>H</i> の符号は最初ではなく、最後のステップです。",

    // Exothermic and endothermic reactions > table > caption
    "Everyday examples": "身近な例",

    // Exothermic and endothermic reactions > table > th
    "Process": "過程",

    // Exothermic and endothermic reactions > table > th
    "Exothermic or endothermic": "発熱か吸熱か",

    // Exothermic and endothermic reactions > table > th
    "What you notice": "気づくこと",

    // Exothermic and endothermic reactions > table > th
    "Burning a fuel (combustion)": "燃料を燃やす（燃焼）",

    // Exothermic and endothermic reactions > table > td
    "Heat and light given out": "熱と光が出る",

    // Exothermic and endothermic reactions > table > th
    "Neutralizing an acid with an alkali": "酸をアルカリで中和する",

    // Exothermic and endothermic reactions > table > td
    "Solution warms up": "溶液が温まる",

    // Exothermic and endothermic reactions > table > th
    "Magnesium or zinc reacting with an acid": "マグネシウムや亜鉛が酸と反応する",

    // Exothermic and endothermic reactions > table > td
    "Tube gets warm, gas given off": "試験管が温かくなり、気体が出る",

    // Exothermic and endothermic reactions > table > th
    "Dissolving ammonium nitrate in water": "硝酸アンモニウムを水に溶かす",

    // Exothermic and endothermic reactions > table > td
    "Solution gets cold (used in instant cold packs)": "溶液が冷たくなる（即席の冷却パックに利用）",

    // Exothermic and endothermic reactions > table > th
    "Thermal decomposition of calcium carbonate": "炭酸カルシウムの熱分解",

    // Exothermic and endothermic reactions > table > td
    "Needs strong, continuous heating": "強い加熱を続ける必要がある",

    // Exothermic and endothermic reactions > table > th
    "Photosynthesis": "光合成",

    // Exothermic and endothermic reactions > table > td
    "Needs a continuous supply of light energy": "光エネルギーを供給し続ける必要がある",

    // Exothermic and endothermic reactions > table > th
    "Freezing or condensing (physical changes)": "凝固または凝縮（物理変化）",

    // Exothermic and endothermic reactions > table > td
    "Energy released as particles come closer together": "粒子が近づくときにエネルギーが放出される",

    // Exothermic and endothermic reactions > table > th
    "Melting, boiling or evaporating": "融解、沸騰、蒸発",

    // Exothermic and endothermic reactions > table > td
    "Energy needed to separate particles": "粒子を引き離すのにエネルギーが必要",

    // Exothermic and endothermic reactions > common mistake > p
    "“An endothermic reaction gives out cold.” Cold is not a thing that moves. In an endothermic reaction the system <em>takes in</em> energy from the surroundings, so the surroundings (the water, the beaker, your hand) lose energy and their temperature falls.": "「吸熱反応は冷たさを出す」というのは誤りです。冷たさは移動するものではありません。吸熱反応では、系が外界からエネルギーを<em>取り込む</em>ので、外界（水、ビーカー、手）はエネルギーを失い、温度が下がります。",

    // Exothermic and endothermic reactions > exam tip (shown in English + translation) > p
    "Always write the sign: −57 kJ mol<sup>−1</sup> for exothermic, <b>+</b>26 kJ mol<sup>−1</sup> for endothermic. A correct number with a missing or wrong sign normally loses the final mark. When you explain, name both the direction of energy transfer and what happens to the temperature of the surroundings.": "必ず符号を書きましょう。発熱なら −57 kJ mol<sup>−1</sup>、吸熱なら <b>+</b>26 kJ mol<sup>−1</sup> です。数値が合っていても符号がなかったり間違っていたりすると、ふつう最後の 1 点を失います。説明するときは、エネルギーが移動する向きと、外界の温度がどうなるかの両方を書きましょう。",

    // Exothermic and endothermic reactions > data-title attribute
    "Exothermic and endothermic: quick check": "発熱と吸熱：確認クイズ",

    // Energy profiles and relative stability > data-toc attribute
    "Energy profiles": "エネルギー図",

    // Energy profiles and relative stability > h2
    "Energy profiles and relative stability": "エネルギー図と相対的な安定性",

    // Energy profiles and relative stability > p
    "Whether a reaction is exothermic or endothermic depends on the <b>relative stability</b> of the reactants and the products. Lower potential energy means more stable.": "反応が発熱か吸熱かは、反応物と生成物の<b>相対的な安定性</b>で決まります。ポテンシャルエネルギーが低いほど安定です。",

    // Energy profiles and relative stability > li
    "If the products are <b>more stable</b> (lower in energy) than the reactants, the difference in energy is released to the surroundings. The reaction is exothermic.": "生成物が反応物より<b>安定</b>（エネルギーが低い）なら、そのエネルギーの差が外界に放出されます。反応は発熱です。",

    // Energy profiles and relative stability > li
    "If the products are <b>less stable</b> (higher in energy) than the reactants, energy must be absorbed from the surroundings. The reaction is endothermic.": "生成物が反応物より<b>不安定</b>（エネルギーが高い）なら、外界からエネルギーを吸収しなければなりません。反応は吸熱です。",

    // Energy profiles and relative stability > p
    "An <dfn data-def=\"A diagram of potential energy (y-axis) against reaction coordinate (x-axis), showing the energy levels of reactants and products.\">energy profile</dfn> shows this as a picture. Potential energy goes up the y-axis. The x-axis is the <dfn data-def=\"The progress of the reaction from reactants to products. It is not time.\">reaction coordinate</dfn>: the progress from reactants on the left to products on the right. Δ<i>H</i> is the vertical gap between the two levels, drawn as an arrow <em>from</em> the reactants <em>to</em> the products.": "<dfn data-def=\"縦軸にポテンシャルエネルギー、横軸に反応座標をとり、反応物と生成物のエネルギーの高さを示した図です。\">エネルギー図 <span class=\"en-term\">(energy profile)</span></dfn>は、これを絵で表したものです。縦軸はポテンシャルエネルギーです。横軸は<dfn data-def=\"反応物から生成物へ反応が進む度合いです。時間ではありません。\">反応座標 <span class=\"en-term\">(reaction coordinate)</span></dfn>で、左の反応物から右の生成物へ向かう反応の進みを表します。Δ<i>H</i> は 2 つの水準の縦の差で、反応物<em>から</em>生成物<em>へ</em>向かう矢印で描きます。",

    // Energy profiles and relative stability > data-def attribute
    "A diagram of potential energy (y-axis) against reaction coordinate (x-axis), showing the energy levels of reactants and products.": "縦軸にポテンシャルエネルギー、横軸に反応座標をとり、反応物と生成物のエネルギーの高さを示した図です。",

    // Energy profiles and relative stability > data-def attribute
    "The progress of the reaction from reactants to products. It is not time.": "反応物から生成物へ反応が進む度合いです。時間ではありません。",

    // Energy profiles and relative stability > widget > data-title attribute
    "Energy profile explorer": "エネルギー図を調べよう",

    // Energy profiles and relative stability > widget > figcaption
    "Choose a reaction or drag the slider. Watch which way the Δ<i>H</i> arrow points and which level is labelled as more stable. The energy barrier is optional: it belongs to Reactivity 2.2.": "反応を選ぶか、スライダーを動かしましょう。Δ<i>H</i> の矢印がどちらを向くか、どちらの水準が「より安定」と示されるかを見てください。エネルギー障壁の表示は任意です。これは Reactivity 2.2 の内容です。",

    // Energy profiles and relative stability > aria-label attribute
    "Two energy profiles. Exothermic: products are drawn lower than reactants and the delta H arrow points down from the reactant level to the product level. Endothermic: products are higher than reactants and the arrow points up.": "2 つのエネルギー図です。発熱：生成物は反応物より低く描かれ、デルタ H の矢印は反応物の水準から生成物の水準へ下向きです。吸熱：生成物は反応物より高く、矢印は上向きです。",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "potential energy": "位置エネルギー",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "reaction coordinate": "反応座標",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "reactants": "反応物",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "products": "生成物",

    // Energy profiles and relative stability > figure label
    "negative": "負",

    // Energy profiles and relative stability > figure label
    "lower energy,": "低エネルギー、",

    // Energy profiles and relative stability > figure label
    "more stable": "より安定",

    // Energy profiles and relative stability > figure label
    "positive": "正",

    // Energy profiles and relative stability > figcaption
    "Δ<i>H</i> is the vertical gap between the two levels, drawn from reactants to products. Lower energy means more stable: the products are the more stable side in the exothermic reaction, the reactants in the endothermic one.": "Δ<i>H</i> は 2 つの水準の縦の差で、反応物から生成物へ向けて描きます。エネルギーが低いほど安定です。発熱反応では生成物のほうが、吸熱反応では反応物のほうが安定です。",

    // Energy profiles and relative stability > h3
    "How to sketch an energy profile": "エネルギー図の描き方",

    // Energy profiles and relative stability > li
    "Draw and label the axes: potential energy (y) and reaction coordinate (x). Do not use “time” on the x-axis.": "軸を描いてラベルを付けます：ポテンシャルエネルギー（縦）と反応座標（横）。横軸に「時間」は使いません。",

    // Energy profiles and relative stability > li
    "Draw a short horizontal line for the reactants on the left. Label it with the formulas, or “reactants”.": "左側に、反応物を表す短い水平線を引きます。化学式か「反応物」というラベルを付けます。",

    // Energy profiles and relative stability > li
    "Draw the products on the right: <em>lower</em> for exothermic, <em>higher</em> for endothermic.": "右側に生成物を描きます。発熱なら<em>低く</em>、吸熱なら<em>高く</em>描きます。",

    // Energy profiles and relative stability > li
    "Draw a vertical arrow from the reactant level to the product level. Label it Δ<i>H</i> with its sign and value if you know it.": "反応物の水準から生成物の水準へ、縦の矢印を引きます。Δ<i>H</i> というラベルを付け、わかっていれば符号と値も書きます。",

    // Energy profiles and relative stability > common mistake > p
    "Two common slips on a sketch: drawing the products <em>above</em> the reactants for an exothermic reaction, and starting the Δ<i>H</i> arrow at the top of the hump. Δ<i>H</i> only compares the reactants with the products, so the arrow goes from one level to the other.": "描くときの間違いが 2 つよくあります。発熱反応なのに生成物を反応物の<em>上</em>に描くことと、Δ<i>H</i> の矢印を山の頂上から始めることです。Δ<i>H</i> は反応物と生成物だけを比べるので、矢印は一方の水準からもう一方の水準へ引きます。",

    // Energy profiles and relative stability > not needed for IB > data-title attribute
    "Comes later": "あとで学びます",

    // Energy profiles and relative stability > not needed for IB > p
    "You will often see a hump between the two levels. Its height, the activation energy, the transition state and the effect of a catalyst are Reactivity 2.2. In this topic you only need the relative positions of the reactants and products and the Δ<i>H</i> arrow. A hump is not wrong on your sketch, but it is not what is being tested here.": "2 つの水準の間に山が描かれているのをよく見かけます。その高さ（活性化エネルギー）、遷移状態、触媒の効果は Reactivity 2.2 の内容です。このトピックでは、反応物と生成物の相対的な位置と Δ<i>H</i> の矢印だけが必要です。山を描いても間違いではありませんが、ここで問われるのはそこではありません。",

    // Energy profiles and relative stability > h3
    "Stability is not the same as speed": "安定していることと、速いことは別です",

    // Energy profiles and relative stability > p
    "Graphite and diamond are both pure carbon. Changing graphite into diamond is endothermic (about +1.9 kJ mol<sup>−1</sup>), so graphite is the more stable form. Diamonds still do not turn into graphite on a shelf, because that change is far too slow. “More stable” in this topic means lower in energy. How fast a reaction goes is a separate question, answered in Reactivity 2.2.": "黒鉛とダイヤモンドは、どちらも純粋な炭素です。黒鉛からダイヤモンドへの変化は吸熱（約 +1.9 kJ mol<sup>−1</sup>）なので、黒鉛のほうが安定な形です。それでも、ダイヤモンドが棚の上で黒鉛に変わることはありません。その変化が非常に遅いからです。このトピックで「より安定」とは、エネルギーが低いことを意味します。反応がどれだけ速く進むかは別の問題で、Reactivity 2.2 で学びます。",

    // Energy profiles and relative stability > data-title attribute
    "Energy profiles: quick check": "エネルギー図：確認クイズ",

    // The standard enthalpy change, ΔH⦵ > data-toc attribute
    "Standard enthalpy change": "標準エンタルピー変化",

    // The standard enthalpy change, ΔH⦵ > h2
    "The standard enthalpy change, Δ<i>H</i><sup>⦵</sup>": "標準エンタルピー変化 Δ<i>H</i><sup>⦵</sup>",

    // The standard enthalpy change, ΔH⦵ > p
    "Most reactions in a school laboratory happen in open containers, at the constant pressure of the air. The heat transferred at constant pressure is called the <dfn data-def=\"The heat transferred between a system and its surroundings at constant pressure. Symbol ΔH.\">enthalpy change</dfn>, Δ<i>H</i>.": "学校の実験室で行う反応の多くは、開いた容器の中で、空気の圧力（一定の圧力）のもとで起こります。一定の圧力のもとで移動する熱を、<dfn data-def=\"一定の圧力のもとで、系と外界の間で移動する熱です。記号は ΔH です。\">エンタルピー変化 <span class=\"en-term\">(enthalpy change)</span></dfn> Δ<i>H</i> といいます。",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "The heat transferred between a system and its surroundings at constant pressure. Symbol ΔH.": "一定の圧力のもとで、系と外界の間で移動する熱です。記号は ΔH です。",

    // The standard enthalpy change, ΔH⦵ > p
    "The value of Δ<i>H</i> changes a little with temperature, pressure and the states of the substances. So that values can be compared, they are quoted under agreed standard conditions. The <dfn data-def=\"The heat transferred at constant pressure under standard conditions and states. Unit kJ mol-1.\">standard enthalpy change</dfn>, Δ<i>H</i><sup>⦵</sup> (said “delta H standard”), is the heat transferred at constant pressure under standard conditions and states.": "Δ<i>H</i> の値は、温度、圧力、物質の状態によって少し変わります。そこで、値を比べられるように、取り決めた標準条件のもとで示します。<dfn data-def=\"標準条件と標準状態のもとで、一定の圧力で移動する熱です。単位は kJ mol-1 です。\">標準エンタルピー変化 <span class=\"en-term\">(standard enthalpy change)</span></dfn> Δ<i>H</i><sup>⦵</sup>（「デルタ H スタンダード」と読みます）は、標準条件と標準状態のもとで、一定の圧力で移動する熱です。",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "The heat transferred at constant pressure under standard conditions and states. Unit kJ mol-1.": "標準条件と標準状態のもとで、一定の圧力で移動する熱です。単位は kJ mol-1 です。",

    // The standard enthalpy change, ΔH⦵ > table > caption
    "Standard conditions": "標準条件",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Quantity": "量",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Standard value": "標準の値",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Pressure": "圧力",

    // The standard enthalpy change, ΔH⦵ > table > td
    "<span class=\"mono\">100 kPa</span>": "<span class=\"mono\">100 kPa</span>",

    // The standard enthalpy change, ΔH⦵ > table > td
    "<span class=\"mono\">298 K</span> (25 °C). Values are quoted at this temperature.": "<span class=\"mono\">298 K</span>（25 °C）。値はこの温度で示します。",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Solutions": "溶液",

    // The standard enthalpy change, ΔH⦵ > table > td
    "Concentration of <span class=\"mono\">1 mol dm<sup>−3</sup></span>": "濃度 <span class=\"mono\">1 mol dm<sup>−3</sup></span>",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Substances": "物質",

    // The standard enthalpy change, ΔH⦵ > table > td
    "In their standard states: the physical state they are in at 100 kPa and 298 K": "標準状態にある：100 kPa、298 K でその物質がとる物理的な状態",

    // The standard enthalpy change, ΔH⦵ > common mistake > p
    "Older books use 101.3 kPa (1 atm) as standard pressure. The IB data booklet uses <b>100 kPa</b>. Also do not mix up standard conditions (298 K) with STP for gas volumes (273 K).": "古い本では、標準圧力として 101.3 kPa（1 atm）を使っています。IB のデータブックレットでは<b>100 kPa</b> です。また、標準条件（298 K）と、気体の体積に使う STP（273 K）を混同しないようにしましょう。",

    // The standard enthalpy change, ΔH⦵ > h3
    "Units and thermochemical equations": "単位と熱化学方程式",

    // The standard enthalpy change, ΔH⦵ > p
    "Δ<i>H</i> is given in <span class=\"unit\">kJ mol-1</span>: kilojoules per mole of reaction, for the amounts in the equation as written. An equation with its Δ<i>H</i> and state symbols is a <dfn data-def=\"A balanced equation with state symbols and the enthalpy change for the amounts shown.\">thermochemical equation</dfn>:": "Δ<i>H</i> は <span class=\"unit\">kJ mol-1</span> で表します。書かれたとおりの化学反応式の量での、反応 1 mol あたりのキロジュールです。Δ<i>H</i> と状態記号をともなう反応式を<dfn data-def=\"状態記号をつけた釣り合いのとれた反応式に、示された量に対するエンタルピー変化を添えたものです。\">熱化学方程式 <span class=\"en-term\">(thermochemical equation)</span></dfn>といいます。",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "A balanced equation with state symbols and the enthalpy change for the amounts shown.": "状態記号をつけた釣り合いのとれた反応式に、示された量に対するエンタルピー変化を添えたものです。",

    // The standard enthalpy change, ΔH⦵ > p
    "<span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span> &nbsp; <span class=\"nowrap\">Δ<i>H</i> ≈ −57 kJ mol<sup>−1</sup></span>": "<span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span> &nbsp; <span class=\"nowrap\">Δ<i>H</i> ≈ −57 kJ mol<sup>−1</sup></span>",

    // The standard enthalpy change, ΔH⦵ > p
    "This says that 57 kJ is released for every mole of water formed. State symbols matter, because changing a state (for example forming steam instead of liquid water) changes the energy.": "これは、水が 1 mol できるごとに 57 kJ が放出されることを表しています。状態記号は重要です。状態が変わる（たとえば液体の水ではなく水蒸気ができる）と、エネルギーも変わるからです。",

    // The standard enthalpy change, ΔH⦵ > aria-label attribute
    "The thermochemical equation H plus aq plus OH minus aq gives H2O liquid with delta H standard equal to minus 57 kilojoules per mole, annotated: state symbols matter, amounts as written, per mole of reaction, and the standard symbol means 100 kilopascals, 298 kelvin and 1 mole per cubic decimetre.": "熱化学方程式 H プラス aq プラス OH マイナス aq は H2O 液体 を生じ、デルタ H スタンダードはマイナス 57 キロジュール毎モルです。注釈：状態記号は重要、量は書かれたとおり、反応 1 モルあたり、標準の記号は 100 キロパスカル、298 ケルビン、1 モル毎立方デシメートルを意味します。",

    // The standard enthalpy change, ΔH⦵ > figure label
    "state symbols:": "状態記号：",

    // The standard enthalpy change, ΔH⦵ > figure label
    "(aq) and (l) matter": "(aq) と (l) が重要",

    // The standard enthalpy change, ΔH⦵ > figure label
    "amounts as written:": "量は書かれたとおり：",

    // The standard enthalpy change, ΔH⦵ > figure label
    "1 mol of water formed": "水 1 mol ができる",

    // The standard enthalpy change, ΔH⦵ > figure label
    "per mole of reaction": "反応 1 mol あたり",

    // The standard enthalpy change, ΔH⦵ > figure label
    "⦵ means standard: 100 kPa, 298 K, solutions at 1 mol dm⁻³,": "⦵ は標準を表す：100 kPa、298 K、溶液は 1 mol dm⁻³、",

    // The standard enthalpy change, ΔH⦵ > figure label
    "substances in their standard states": "物質は標準状態",

    // The standard enthalpy change, ΔH⦵ > figcaption
    "What a standard enthalpy change tells you. Δ<i>H</i> goes with the equation exactly as it is written, so changing a coefficient or a state symbol changes the number.": "標準エンタルピー変化が表すことです。Δ<i>H</i> は書かれたとおりの反応式に対応するので、係数や状態記号を変えると数値も変わります。",

    // The standard enthalpy change, ΔH⦵ > exam tip (shown in English + translation) > p
    "Energy for one experiment is in <span class=\"unit\">kJ</span>; an enthalpy change is in <span class=\"unit\">kJ mol-1</span>. Giving Δ<i>H</i> without “per mole” is a real error, not a style point.": "1 回の実験で出入りするエネルギーは <span class=\"unit\">kJ</span> で表し、エンタルピー変化は <span class=\"unit\">kJ mol-1</span> で表します。Δ<i>H</i> を「1 mol あたり」なしで答えるのは、書き方の問題ではなく、れっきとした誤りです。",

    // The standard enthalpy change, ΔH⦵ > data-title attribute
    "Standard enthalpy change: quick check": "標準エンタルピー変化：確認クイズ",

    // Calorimetry: ΔH from a temperature change > data-toc attribute
    "Calorimetry": "熱量測定",

    // Calorimetry: ΔH from a temperature change > h2
    "Calorimetry: Δ<i>H</i> from a temperature change": "熱量測定：温度変化から Δ<i>H</i> を求める",

    // Calorimetry: ΔH from a temperature change > p
    "The guide says that Δ<i>H</i><sup>⦵</sup> can be determined from the change in temperature of a pure substance. In practice that substance is water, or a dilute solution that behaves like water. You carry out the reaction so that its energy goes into a known mass of water, measure the temperature change, and work back to the reaction. This is <dfn data-def=\"Measuring the heat transferred in a reaction from the temperature change of a known mass of water or solution.\">calorimetry</dfn>.": "指導の手引きには、Δ<i>H</i><sup>⦵</sup> は純物質の温度変化から求められると書かれています。実際には、その物質は水か、水と同じようにふるまううすい溶液です。反応のエネルギーが質量のわかっている水に入るように反応させ、温度変化を測り、そこから反応を逆算します。これが<dfn data-def=\"質量のわかっている水や溶液の温度変化から、反応で移動した熱を測ることです。\">熱量測定 <span class=\"en-term\">(calorimetry)</span></dfn>です。",

    // Calorimetry: ΔH from a temperature change > data-def attribute
    "Measuring the heat transferred in a reaction from the temperature change of a known mass of water or solution.": "質量のわかっている水や溶液の温度変化から、反応で移動した熱を測ることです。",

    // Calorimetry: ΔH from a temperature change > aria-label attribute
    "Two pieces of calorimetry apparatus. Left, a coffee-cup calorimeter: an insulated cup holding solution, with a lid, a thermometer and a stirrer. Right, a spirit burner heating water in a metal can with a thermometer in the water; the burner is weighed before and after.": "2 種類の熱量測定の装置です。左は発泡スチロールのカップを使った熱量計で、溶液の入った断熱カップに、ふた、温度計、かくはん棒が付いています。右は、金属缶の水をアルコールランプで加熱する装置で、缶の水に温度計が入っています。ランプは前後で質量を量ります。",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > widget > data-title attribute
    "Coffee-cup calorimeter": "カップ型の熱量計",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "thermometer": "温度計",

    // Calorimetry: ΔH from a temperature change > figure label
    "stirrer": "撹拌棒",

    // Calorimetry: ΔH from a temperature change > figure label
    "lid": "ふた",

    // Calorimetry: ΔH from a temperature change > figure label
    "solution": "溶液",

    // Calorimetry: ΔH from a temperature change > figure label
    "insulated cup": "断熱カップ",

    // Calorimetry: ΔH from a temperature change > figure label
    "Spirit burner and can": "アルコールランプと缶",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "metal can": "金属缶",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "water": "水",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "flame": "炎",

    // Calorimetry: ΔH from a temperature change > figure label
    "ethanol": "エタノール",

    // Calorimetry: ΔH from a temperature change > figure label
    "weigh before": "前に量る",

    // Calorimetry: ΔH from a temperature change > figure label
    "and after": "後も量る",

    // Calorimetry: ΔH from a temperature change > figcaption
    "Left: for reactions in solution, the temperature rise is measured in the solution itself. Right: for a fuel, the burner heats a known mass of water and the fuel burned is found from the loss in mass.": "左：溶液中の反応では、溶液そのものの温度上昇を測ります。右：燃料では、ランプで質量のわかっている水を加熱し、燃えた燃料の量は質量の減少から求めます。",

    // Calorimetry: ΔH from a temperature change > h3
    "Two equations, two steps": "2 つの式、2 つのステップ",

    // Calorimetry: ΔH from a temperature change > p
    "Step 1: the heat gained by the water.": "ステップ 1：水が得た熱。",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "heat transferred to the water <span class=\"unit\">J</span>": "水に移動した熱 <span class=\"unit\">J</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "mass of the water or solution that changes temperature <span class=\"unit\">g</span>": "温度が変わる水または溶液の質量 <span class=\"unit\">g</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g-1 K-1</span>": "水の比熱容量、4.18 <span class=\"unit\">J g-1 K-1</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "temperature change, final − initial <span class=\"unit\">K</span>": "温度変化、最終温度 − 初期温度 <span class=\"unit\">K</span>",

    // Calorimetry: ΔH from a temperature change > p
    "Step 2: the enthalpy change per mole of reaction.": "ステップ 2：反応 1 mol あたりのエンタルピー変化。",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "enthalpy change of the reaction <span class=\"unit\">kJ mol-1</span>": "反応のエンタルピー変化 <span class=\"unit\">kJ mol-1</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "heat from step 1, converted to <span class=\"unit\">kJ</span>": "ステップ 1 で求めた熱を <span class=\"unit\">kJ</span> に換算したもの",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "amount of the substance that reacts completely (the limiting reactant), or of the fuel burned <span class=\"unit\">mol</span>": "完全に反応する物質（制限反応物）、または燃えた燃料の物質量 <span class=\"unit\">mol</span>",

    // Calorimetry: ΔH from a temperature change > p
    "The minus sign is there because <i>Q</i> is the heat gained by the <em>surroundings</em>, and Δ<i>H</i> is about the <em>system</em>. If the water warms up, Δ<i>T</i> and <i>Q</i> are positive, so Δ<i>H</i> comes out negative: exothermic. If the water cools, Δ<i>T</i> and <i>Q</i> are negative, so Δ<i>H</i> is positive: endothermic.": "マイナス符号が付くのは、<i>Q</i> が<em>外界</em>の得た熱であり、Δ<i>H</i> は<em>系</em>についての値だからです。水が温まれば Δ<i>T</i> と <i>Q</i> は正なので、Δ<i>H</i> は負（発熱）になります。水が冷えれば Δ<i>T</i> と <i>Q</i> は負なので、Δ<i>H</i> は正（吸熱）になります。",

    // Calorimetry: ΔH from a temperature change > data booklet note > p
    "The equation <i>Q</i> = <i>mc</i>Δ<i>T</i> and the specific heat capacity of water, <span class=\"mono\">4.18 J g<sup>−1</sup> K<sup>−1</sup></span>, are in the data booklet. Use 4.18, not 4.184. Δ<i>H</i> = −<i>Q</i>/<i>n</i> is named in the guide’s learning outcome, and it is not confirmed as printed in the booklet, so learn it.": "式 <i>Q</i> = <i>mc</i>Δ<i>T</i> と、水の比熱容量 <span class=\"mono\">4.18 J g<sup>−1</sup> K<sup>−1</sup></span> は、データブックレットに載っています。4.184 ではなく 4.18 を使います。Δ<i>H</i> = −<i>Q</i>/<i>n</i> は指導の手引きの学習成果に挙げられていますが、データブックレットに載っているかどうかは確認できていないので、覚えておきましょう。",

    // Calorimetry: ΔH from a temperature change > key idea > p
    "A temperature <em>change</em> is the same number in K and in °C. A rise from 20.0 °C to 30.0 °C is a rise of 10.0 K. Never add 273 to Δ<i>T</i>.": "温度の<em>変化</em>は、K でも °C でも同じ数値です。20.0 °C から 30.0 °C への上昇は 10.0 K の上昇です。Δ<i>T</i> に 273 を足してはいけません。",

    // Calorimetry: ΔH from a temperature change > h3
    "What goes into <i>m</i> and <i>n</i>": "<i>m</i> と <i>n</i> に入れるもの",

    // Calorimetry: ΔH from a temperature change > li
    "<b><i>m</i> is the mass of the liquid that is heated</b>: the water in the can for a fuel, or the whole solution in the cup. Mixing 25.0 cm<sup>3</sup> with 25.0 cm<sup>3</sup> gives 50.0 g of solution. It is not the mass of the fuel, and it is not the mass of one solution only.": "<b><i>m</i> は、温められる液体の質量です。</b>燃料なら缶の中の水、溶液なら、カップの中の溶液全体です。25.0 cm<sup>3</sup> と 25.0 cm<sup>3</sup> を混ぜれば、溶液は 50.0 g です。燃料の質量ではなく、片方の溶液だけの質量でもありません。",

    // Calorimetry: ΔH from a temperature change > li
    "<b><i>n</i> is the amount that reacts completely.</b> For a fuel, it is the mass burned (mass before − mass after) divided by its molar mass. For solutions, it is the limiting reactant, not the one in excess.": "<b><i>n</i> は、完全に反応する物質の量です。</b>燃料なら、燃えた質量（燃焼前の質量 − 燃焼後の質量）をモル質量で割ったものです。溶液なら、過剰にある物質ではなく、制限反応物です。",

    // Calorimetry: ΔH from a temperature change > table > caption
    "Standard assumptions in solution calorimetry": "溶液の熱量測定での標準的な仮定",

    // Calorimetry: ΔH from a temperature change > table > th
    "Assumption": "仮定",

    // Calorimetry: ΔH from a temperature change > table > th
    "Why it is needed": "必要な理由",

    // Calorimetry: ΔH from a temperature change > table > th
    "Density of the solution is 1.00 g cm<sup>−3</sup>": "溶液の密度は 1.00 g cm<sup>−3</sup> とする",

    // Calorimetry: ΔH from a temperature change > table > td
    "Turns a volume in cm<sup>3</sup> into a mass in g": "cm<sup>3</sup> で表した体積を、g で表した質量に変えられる",

    // Calorimetry: ΔH from a temperature change > table > th
    "Specific heat capacity of the solution = that of water": "溶液の比熱容量は水と同じとする",

    // Calorimetry: ΔH from a temperature change > table > td
    "Lets you use 4.18 J g<sup>−1</sup> K<sup>−1</sup>": "4.18 J g<sup>−1</sup> K<sup>−1</sup> を使える",

    // Calorimetry: ΔH from a temperature change > table > th
    "All the heat goes into (or comes from) the solution": "熱はすべて溶液に入る（溶液から出る）とする",

    // Calorimetry: ΔH from a temperature change > table > td
    "Ignores the cup, the thermometer and any heat lost to the air": "カップや温度計、空気中へ逃げる熱を無視する",

    // Calorimetry: ΔH from a temperature change > table > th
    "The reaction is complete": "反応は完全に進むとする",

    // Calorimetry: ΔH from a temperature change > table > td
    "So <i>n</i> is the full amount of the limiting reactant": "<i>n</i> が制限反応物の全量になる",

    // Calorimetry: ΔH from a temperature change > aria-label attribute
    "Flow chart of the calorimetry calculation. The mass heated, the temperature change and the specific heat capacity give Q equals m c delta T. The amount in moles of the limiting reactant or fuel burned is divided into minus Q to give delta H.": "熱量測定の計算のフローチャートです。加熱された質量、温度変化、比熱容量から、Q イコール m c デルタ T が求まります。制限反応物または燃えた燃料の物質量（モル）で、マイナス Q を割ると、デルタ H が求まります。",

    // Calorimetry: ΔH from a temperature change > figure label
    "mass heated": "加熱された質量",

    // Calorimetry: ΔH from a temperature change > figure label
    "final − initial": "最終 − 初期",

    // Calorimetry: ΔH from a temperature change > figure label
    "Q = mcΔT": "Q = mcΔT",

    // Calorimetry: ΔH from a temperature change > figure label
    "joules, then ÷ 1000 for kJ": "ジュール、kJ にするには ÷ 1000",

    // Calorimetry: ΔH from a temperature change > figure label
    "n / mol": "n / mol",

    // Calorimetry: ΔH from a temperature change > figure label
    "limiting reactant": "制限反応物",

    // Calorimetry: ΔH from a temperature change > figure label
    "kJ mol⁻¹, with its sign": "kJ mol⁻¹、符号付き",

    // Calorimetry: ΔH from a temperature change > figure label
    "Temperature rises: Q is positive, so ΔH is negative.": "温度が上がる：Q は正、よって ΔH は負。",

    // Calorimetry: ΔH from a temperature change > figure label
    "Temperature falls: Q is negative, so ΔH is positive.": "温度が下がる：Q は負、よって ΔH は正。",

    // Calorimetry: ΔH from a temperature change > figcaption
    "The two equations as a route map. Every line of working in a calorimetry question fills one of these boxes.": "2 つの式を道順の地図にしたものです。熱量測定の問題の計算の各行は、これらの箱のどれかを埋めます。",

    // Calorimetry: ΔH from a temperature change > worked example > h3
    "Enthalpy change of neutralization": "中和のエンタルピー変化",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "40.0 cm<sup>3</sup> of 1.50 mol dm<sup>−3</sup> nitric acid is added to 40.0 cm<sup>3</sup> of 1.50 mol dm<sup>−3</sup> potassium hydroxide in a polystyrene cup. The temperature rises by 10.1 °C.": "1.50 mol dm<sup>−3</sup> の硝酸 40.0 cm<sup>3</sup> を、1.50 mol dm<sup>−3</sup> の水酸化カリウム 40.0 cm<sup>3</sup> に、発泡ポリスチレンのカップの中で加えます。温度は 10.1 °C 上がります。",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "<span class=\"chem\">HNO3(aq) + KOH(aq) -&gt; KNO3(aq) + H2O(l)</span>": "<span class=\"chem\">HNO3(aq) + KOH(aq) -&gt; KNO3(aq) + H2O(l)</span>",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Calculate the enthalpy change of reaction, in kJ mol<sup>−1</sup>. Assume the solution has a density of 1.00 g cm<sup>−3</sup> and the specific heat capacity of water.": "反応のエンタルピー変化を kJ mol<sup>−1</sup> で計算しなさい。溶液の密度は 1.00 g cm<sup>−3</sup>、比熱容量は水と同じとします。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the mass that is heated": "温められる質量を求める",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Both solutions end up in the cup, so the whole 80.0 cm<sup>3</sup> warms up.": "2 つの溶液はどちらもカップに入るので、80.0 cm<sup>3</sup> 全体が温まります。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Calculate Q": "Q を計算する",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "A rise of 10.1 °C is a rise of 10.1 K.": "10.1 °C の上昇は 10.1 K の上昇です。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the amount that reacts": "反応する物質量を求める",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The acid and the alkali react 1 : 1 and are present in equal amounts, so 0.0600 mol of water forms.": "酸とアルカリは 1 : 1 で反応し、等しい量だけあるので、水は 0.0600 mol できます。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Divide and add the sign": "割って符号を付ける",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The water warmed up, so the reaction is exothermic and Δ<i>H</i> is negative.": "水が温まったので反応は発熱で、Δ<i>H</i> は負です。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Round to the data": "データに合わせて丸める",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The data have 3 significant figures.": "データは有効数字 3 桁です。",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "−56.3 kJ mol<sup>−1</sup>": "−56.3 kJ mol<sup>−1</sup>",

    // Calorimetry: ΔH from a temperature change > try it > p
    "Excess zinc powder is added to 50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> copper(II) sulfate solution. The highest temperature, corrected for heat loss, is 9.8 °C above the starting temperature. <span class=\"chem\">Zn(s) + CuSO4(aq) -&gt; ZnSO4(aq) + Cu(s)</span>. Calculate Δ<i>H</i>, in kJ mol<sup>−1</sup>.": "過剰の亜鉛粉末を、0.200 mol dm<sup>−3</sup> の硫酸銅(II) 水溶液 50.0 cm<sup>3</sup> に加えます。熱の損失を補正した最高温度は、最初の温度より 9.8 °C 高くなります。<span class=\"chem\">Zn(s) + CuSO4(aq) -&gt; ZnSO4(aq) + Cu(s)</span>。Δ<i>H</i> を kJ mol<sup>−1</sup> で計算しなさい。",

    // Calorimetry: ΔH from a temperature change > try it > li
    "The solution is 50.0 cm<sup>3</sup>, so <i>m</i> = 50.0 g. The zinc is in excess, so the copper(II) sulfate is the limiting reactant.": "溶液は 50.0 cm<sup>3</sup> なので <i>m</i> = 50.0 g です。亜鉛は過剰なので、硫酸銅(II) が制限反応物です。",

    // Calorimetry: ΔH from a temperature change > try it > li
    "<i>Q</i> = 50.0 × 4.18 × 9.8 J. <i>n</i> = 0.200 × 0.0500 mol. Then Δ<i>H</i> = −<i>Q</i>/<i>n</i>, with <i>Q</i> in kJ.": "<i>Q</i> = 50.0 × 4.18 × 9.8 J。<i>n</i> = 0.200 × 0.0500 mol。次に Δ<i>H</i> = −<i>Q</i>/<i>n</i> を、<i>Q</i> を kJ にして計算します。",

    // Calorimetry: ΔH from a temperature change > try it > p
    "<strong>−205 kJ mol<sup>−1</sup></strong>. The sign is negative because the solution warmed up.": "<strong>−205 kJ mol<sup>−1</sup></strong>。溶液が温まったので、符号は負です。",

    // Calorimetry: ΔH from a temperature change > h3
    "Combustion of a fuel": "燃料の燃焼",

    // Calorimetry: ΔH from a temperature change > p
    "To measure the enthalpy change of combustion of a liquid fuel, a spirit burner heats water in a metal can. You weigh the burner before and after, and record the temperature rise of the water.": "液体燃料の燃焼のエンタルピー変化を測るには、アルコールランプで金属缶の水を加熱します。ランプの質量を前後で量り、水の温度上昇を記録します。",

    // Calorimetry: ΔH from a temperature change > worked example > data-kicker attribute
    "Worked example 2": "例題 2",

    // Calorimetry: ΔH from a temperature change > worked example > h3
    "Enthalpy change of combustion of ethanol": "エタノールの燃焼のエンタルピー変化",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "A spirit burner containing ethanol, <span class=\"chem\">C2H5OH</span>, heats 150.0 g of water. The burner loses 0.690 g and the water temperature rises by 21.4 °C. Calculate the enthalpy change of combustion of ethanol from these data.": "エタノール <span class=\"chem\">C2H5OH</span> の入ったアルコールランプで、150.0 g の水を加熱します。ランプの質量は 0.690 g 減り、水の温度は 21.4 °C 上がります。これらのデータから、エタノールの燃焼のエンタルピー変化を計算しなさい。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Calculate Q for the water": "水の Q を計算する",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "<i>m</i> is the water, not the ethanol.": "<i>m</i> は水の質量で、エタノールの質量ではありません。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the amount of ethanol burned": "燃えたエタノールの物質量を求める",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "This time <i>n</i> comes from the mass of fuel used. <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 2(12.01) + 6(1.01) + 16.00 = 46.08 g mol<sup>−1</sup>.": "今度は、<i>n</i> を、使った燃料の質量から求めます。<i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 2(12.01) + 6(1.01) + 16.00 = 46.08 g mol<sup>−1</sup>。",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Burning is exothermic, so the sign is negative.": "燃焼は発熱なので、符号は負です。",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Round and compare": "丸めて比べる",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Three significant figures. A literature value is about −1367 kJ mol<sup>−1</sup>, so a lot of heat did not reach the water.": "有効数字は 3 桁です。文献値は約 −1367 kJ mol<sup>−1</sup> なので、多くの熱が水に届かなかったことがわかります。",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "−896 kJ mol<sup>−1</sup> (much less exothermic than the literature value, because of heat loss and incomplete combustion)": "−896 kJ mol<sup>−1</sup>（文献値よりずっと小さい発熱量です。熱の損失と不完全燃焼が原因です）",

    // Calorimetry: ΔH from a temperature change > try it > p
    "5.00 g of ammonium nitrate, <span class=\"chem\">NH4NO3</span> (<i>M</i> = 80.06 g mol<sup>−1</sup>), dissolves in 50.0 g of water. The temperature falls from 21.5 °C to 14.0 °C. Taking <i>m</i> as the mass of water, calculate Δ<i>H</i> for dissolving, in kJ mol<sup>−1</sup>. Include the sign.": "硝酸アンモニウム <span class=\"chem\">NH4NO3</span>（<i>M</i> = 80.06 g mol<sup>−1</sup>）5.00 g を、水 50.0 g に溶かします。温度は 21.5 °C から 14.0 °C に下がります。<i>m</i> を水の質量として、溶解の Δ<i>H</i> を kJ mol<sup>−1</sup> で計算しなさい。符号も書くこと。",

    // Calorimetry: ΔH from a temperature change > try it > li
    "Δ<i>T</i> = final − initial is negative here, so <i>Q</i> for the water is negative.": "Δ<i>T</i> = 最終 − 初期 はここでは負なので、水の <i>Q</i> は負です。",

    // Calorimetry: ΔH from a temperature change > try it > li
    "<i>Q</i> = 50.0 × 4.18 × (−7.5) J. <i>n</i> = 5.00 ÷ 80.06 mol. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: two minus signs make a positive.": "<i>Q</i> = 50.0 × 4.18 × (−7.5) J。<i>n</i> = 5.00 ÷ 80.06 mol。Δ<i>H</i> = −<i>Q</i>/<i>n</i>：マイナスが 2 つで正になります。",

    // Calorimetry: ΔH from a temperature change > try it > p
    "<strong>+25.1 kJ mol<sup>−1</sup></strong>: endothermic, as the temperature fall shows. (+25 is also fine, since Δ<i>T</i> has 2 significant figures.)": "<strong>+25.1 kJ mol<sup>−1</sup></strong>：温度が下がったことからわかるとおり、吸熱です。（Δ<i>T</i> は有効数字 2 桁なので、+25 でもかまいません。）",

    // Calorimetry: ΔH from a temperature change > common mistake > p
    "The four classic slips: using the mass of the fuel or solid as <i>m</i>; dividing by the amount of the reactant in excess; forgetting to change J to kJ (an answer 1000 times too big); and leaving off the sign.": "よくある 4 つの間違いです。燃料や固体の質量を <i>m</i> に使う。過剰にある反応物の物質量で割る。J を kJ に直し忘れる（答えが 1000 倍大きくなる）。符号を書かない。",

    // Calorimetry: ΔH from a temperature change > h3
    "Changing the amounts: a reasoning shortcut": "量を変えたときの考え方の近道",

    // Calorimetry: ΔH from a temperature change > p
    "For a neutralization in a cup, Δ<i>T</i> depends on the heat released <em>per gram of solution</em>.": "カップの中での中和では、Δ<i>T</i> は<em>溶液 1 g あたり</em>に放出される熱で決まります。",

    // Calorimetry: ΔH from a temperature change > li
    "Double the volumes of both solutions, same concentrations: twice the heat, but twice the mass to warm. <b>Δ<i>T</i> stays the same.</b>": "2 つの溶液の体積を 2 倍にして濃度は同じ場合：熱は 2 倍ですが、温める質量も 2 倍です。<b>Δ<i>T</i> は変わりません。</b>",

    // Calorimetry: ΔH from a temperature change > li
    "Double the concentrations, same volumes: twice the heat, same mass. <b>Δ<i>T</i> doubles.</b>": "濃度を 2 倍にして体積は同じ場合：熱は 2 倍で、質量は同じです。<b>Δ<i>T</i> は 2 倍になります。</b>",

    // Calorimetry: ΔH from a temperature change > li
    "In every case Δ<i>H</i>, in kJ mol<sup>−1</sup>, stays the same. It is a property of the reaction, not of the experiment.": "どの場合でも、kJ mol<sup>−1</sup> で表した Δ<i>H</i> は変わりません。これは実験ではなく、反応そのものの性質だからです。",

    // Calorimetry: ΔH from a temperature change > data-title attribute
    "Calorimetry calculations: quick check": "熱量測定の計算：確認クイズ",

    // Heat loss, the cooling-curve correction and evaluation > data-toc attribute
    "Heat loss and evaluation": "熱の損失と評価",

    // Heat loss, the cooling-curve correction and evaluation > h2
    "Heat loss, the cooling-curve correction and evaluation": "熱の損失、冷却曲線による補正、評価",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Calorimetry values are almost always smaller than literature values. The reason is heat loss: while the reaction is still releasing energy, some of it is already leaking out to the cup, the thermometer and the air. By the time the reading peaks, the mixture has lost heat it will never show you.": "熱量測定で得られる値は、ほとんどいつも文献値より小さくなります。理由は熱の損失です。反応がまだエネルギーを放出している間に、その一部がカップや温度計、空気へ逃げていきます。読み取りの値が最高になるころには、混合物はすでに熱を失っていて、その分は測定値に現れません。",

    // Heat loss, the cooling-curve correction and evaluation > p
    "For reactions in solution there is a good fix. Take readings for a few minutes <em>before</em> mixing to get a steady starting temperature. Mix, then keep reading every 30 s for several minutes. Plot temperature against time. Draw a line of best fit through the cooling part after the peak and <b>extrapolate it back to the time of mixing</b>. The extrapolated value estimates the temperature the mixture would have reached if the reaction had been instant and no heat had been lost.": "溶液中の反応には、よい補正の方法があります。混ぜる<em>前</em>の数分間、温度を読み取って、安定した初期温度を求めます。混ぜたあと、数分間、30 秒ごとに読み取りを続けます。温度を時間に対してグラフにします。最高点のあとの冷却部分に最適な直線を引き、<b>混ぜた時刻まで外挿します</b>。外挿した値は、反応が一瞬で終わり、熱がまったく失われなかったとしたら到達したはずの温度の推定値です。",

    // Heat loss, the cooling-curve correction and evaluation > widget > figcaption
    "Choose an experiment, the amounts and the calorimeter. Readings are taken every 30 s with a thermometer read to 0.1 °C, so each run scatters a little. Compare the open beaker with the lidded cup, and compare Δ<i>H</i> from the highest (or lowest) reading with Δ<i>H</i> from the extrapolation. The model Δ<i>H</i> values are approximate literature values.": "実験、量、熱量計を選びましょう。読み取りは 30 秒ごとに、0.1 °C まで読む温度計で行うので、実行のたびに少しばらつきます。開いたビーカーとふた付きのカップを比べ、最高（または最低）の読み取りからの Δ<i>H</i> と、外挿からの Δ<i>H</i> も比べましょう。モデルの Δ<i>H</i> の値は、おおよその文献値です。",

    // Heat loss, the cooling-curve correction and evaluation > exam tip (shown in English + translation) > p
    "On a temperature–time graph, draw a straight line through the points <em>after</em> the peak and extend it back to the time of mixing. Read Δ<i>T</i> as the extrapolated value minus the steady starting temperature. Say which value you used: markschemes credit the extrapolated Δ<i>T</i>.": "温度−時間グラフでは、最高点の<em>後</em>の点を通る直線を引き、混ぜた時刻まで延長します。外挿した値から安定した初期温度を引いたものを Δ<i>T</i> とします。どちらの値を使ったかを書きましょう。採点基準（マークスキーム）で点になるのは、外挿した Δ<i>T</i> です。",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Endothermic reactions": "吸熱反応",

    // Heat loss, the cooling-curve correction and evaluation > p
    "The same idea works in reverse. The solution cools, then slowly warms back up as it gains heat from the room. Extrapolate the warming line back to the time of mixing to find the lowest temperature it would have reached without that heat gain.": "同じ考え方が逆向きにも使えます。溶液は冷えたあと、室温から熱を得て、ゆっくり温まっていきます。温まっていく部分の直線を、混ぜた時刻まで外挿すると、熱を得なかった場合に達したはずの最低温度がわかります。",

    // Heat loss, the cooling-curve correction and evaluation > aria-label attribute
    "A spirit burner heating a metal can of water. A thick solid arrow from the flame into the water is the heat counted in Q. Dashed arrows show heat lost to the air around the flame, to the air around the can, and into the can and thermometer. Two notes: soot means incomplete combustion, and evaporation of fuel overstates the amount burned.": "金属缶に入れた水をアルコールランプで加熱している図です。炎から水へ向かう太い実線の矢印が、Q に数えられる熱です。破線の矢印は、炎のまわりの空気へ、缶のまわりの空気へ、缶と温度計へ逃げる熱を表します。注記が 2 つあります。すすは不完全燃焼を意味し、燃料の蒸発は燃えた量を多く見積もらせます。",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "into the water: this is Q": "水へ：これが Q",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "to the air": "空気へ",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "around the flame": "炎のまわり",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "around the can": "缶のまわり",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "warms the can and": "缶を温める、",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "Soot on the can: incomplete combustion, less energy released": "缶のすす：不完全燃焼で、放出されるエネルギーが減る",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "Fuel evaporating from the wick: mass loss overstates n": "芯から燃料が蒸発：質量の減少が n を多く見せる",

    // Heat loss, the cooling-curve correction and evaluation > figcaption
    "Only the solid arrow is counted in <i>Q</i> = <i>mc</i>Δ<i>T</i>. Everything that leaks away, and any fuel that did not burn, makes the measured |Δ<i>H</i>| too small.": "<i>Q</i> = <i>mc</i>Δ<i>T</i> に数えられるのは、実線の矢印だけです。逃げていくものすべてと、燃えなかった燃料のせいで、測定した |Δ<i>H</i>| は小さくなりすぎます。",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Why the measured value is too small, and what to do": "測定値が小さくなりすぎる理由と、その対策",

    // Heat loss, the cooling-curve correction and evaluation > table > caption
    "Sources of error in calorimetry": "熱量測定の誤差の原因",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Source of error": "誤差の原因",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Effect on |Δ<i>H</i>|": "|Δ<i>H</i>| への影響",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Improvement": "改善策",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Heat lost to the air, cup and thermometer": "空気、カップ、温度計へ熱が逃げる",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Δ<i>T</i> too small, so |Δ<i>H</i>| too small": "Δ<i>T</i> が小さくなりすぎ、|Δ<i>H</i>| も小さくなりすぎる",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Insulated cup with a lid; extrapolate a temperature–time graph": "ふた付きの断熱カップを使う。温度−時間グラフを外挿する",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Spirit burner: heat lost to the air around the flame and can": "アルコールランプ：炎と缶のまわりの空気へ熱が逃げる",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Much of the heat never reaches the water, so |Δ<i>H</i>| too small": "熱の多くが水に届かないので、|Δ<i>H</i>| が小さくなりすぎる",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Draught shield; lid on the can; flame close to the can; stir the water": "風よけを使う。缶にふたをする。炎を缶に近づける。水をかき混ぜる",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Incomplete combustion (soot on the can)": "不完全燃焼（缶のすす）",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Less energy released per mole burned, so |Δ<i>H</i>| too small": "燃えた 1 mol あたりに放出されるエネルギーが減るので、|Δ<i>H</i>| が小さくなりすぎる",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Good supply of air; a soot layer also insulates the can": "空気を十分に供給する。すすの層は缶の断熱にもなる",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Fuel evaporates from the wick": "芯から燃料が蒸発する",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Mass loss includes fuel that did not burn, so <i>n</i> too big and |Δ<i>H</i>| too small": "質量の減少に燃えなかった燃料も含まれるので、<i>n</i> が大きくなりすぎ、|Δ<i>H</i>| が小さくなりすぎる",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Put the cap on the burner as soon as it is put out; weigh straight away": "火を消したらすぐにランプにキャップをかぶせる。すぐに質量を量る",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Solution assumed to have <i>c</i> and density of water": "溶液の <i>c</i> と密度は水と同じとみなす",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Small error, either way": "小さな誤差で、どちらの向きにもなりうる",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Accepted simplification; use dilute solutions": "受け入れられている簡略化。うすい溶液を使う",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Heat loss is a <b>systematic</b> error: it always pushes the result the same way, so repeating the experiment does not remove it. The scatter of the thermometer readings is a <b>random</b> error: averaging repeats reduces it.": "熱の損失は<b>系統</b>誤差です。いつも結果を同じ向きにずらすので、実験をくり返しても取り除けません。温度計の読み取りのばらつきは<b>偶然</b>誤差で、くり返した値を平均すると小さくなります。",

    // Heat loss, the cooling-curve correction and evaluation > common mistake > p
    "“Human error” or “heat loss” on its own earns little. Say what is lost, where it goes, which way it moves the result, and give an improvement that tackles that cause.": "「ヒューマンエラー」や「熱の損失」とだけ書いても、ほとんど点になりません。何が失われ、どこへ行き、結果をどちらにずらすのかを書き、その原因に対応した改善策を挙げましょう。",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Uncertainty in Δ<i>T</i>": "Δ<i>T</i> の不確かさ",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Δ<i>T</i> is the difference of two readings, so their absolute uncertainties add. With a thermometer read to ±0.1 °C, readings of 21.3 °C and 29.8 °C give Δ<i>T</i> = 8.5 ± 0.2 K, a percentage uncertainty of 0.2 ÷ 8.5 × 100 = 2.4 %. A bigger Δ<i>T</i> (more concentrated solutions) makes this percentage smaller.": "Δ<i>T</i> は 2 つの読み取り値の差なので、それぞれの絶対不確かさは足し合わせます。温度計を ±0.1 °C まで読むと、21.3 °C と 29.8 °C の読み取りから Δ<i>T</i> = 8.5 ± 0.2 K となり、百分率不確かさは 0.2 ÷ 8.5 × 100 = 2.4 % です。Δ<i>T</i> が大きいほど（溶液が濃いほど）、この百分率は小さくなります。",

    // Heat loss, the cooling-curve correction and evaluation > aria-label attribute
    "Temperature against time graph. The temperature is steady at 20.6 degrees Celsius until mixing at 3.0 minutes, peaks at 27.9 at 4.0 minutes and then cools by 0.3 degrees per minute. A dashed line through the cooling readings is extended back to 3.0 minutes, where it reads 28.2, giving a corrected temperature change of 7.6 kelvin instead of 7.3.": "温度と時間のグラフです。混ぜる 3.0 分まで温度は 20.6 ℃ で安定し、4.0 分に 27.9 でピークとなり、そのあと 1 分あたり 0.3 度ずつ下がります。冷却の読み取り値を通る破線を 3.0 分まで延ばすと 28.2 を示し、補正後の温度変化は 7.3 ではなく 7.6 ケルビンとなります。",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "time / min": "時間 / min",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "temperature / °C": "温度 / °C",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "mixed": "混合",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "extrapolated": "外挿値",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "highest reading: 27.9": "最高の読み取り：27.9",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "(ΔT would be only 7.3 K)": "（ΔT は 7.3 K にしかならない）",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "extrapolate the cooling": "冷却部分の直線を",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "line back to the time": "混ぜた時刻まで",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "of mixing": "外挿する",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "steady start 20.6": "安定した初期温度 20.6",

    // Heat loss, the cooling-curve correction and evaluation > figcaption
    "The data from the “Try it” below. The dashed line through the cooling readings, extended back to the time of mixing, gives the corrected Δ<i>T</i>.": "下の「やってみよう」のデータです。冷却の読み取り値を通る破線を混ぜた時刻まで延ばすと、補正後の Δ<i>T</i> がわかります。",

    // Heat loss, the cooling-curve correction and evaluation > try it > p
    "A solution is steady at 20.6 °C. The reagents are mixed at 3.0 min. Readings after mixing: 4.0 min 27.9 °C (the highest), 5.0 min 27.6 °C, 6.0 min 27.3 °C, 7.0 min 27.0 °C, 8.0 min 26.7 °C. Extrapolate the cooling back to 3.0 min and find the corrected Δ<i>T</i>.": "溶液は 20.6 °C で安定しています。3.0 分に試薬を混ぜます。混ぜたあとの読み取り：4.0 分 27.9 °C（最高）、5.0 分 27.6 °C、6.0 分 27.3 °C、7.0 分 27.0 °C、8.0 分 26.7 °C。冷却部分を 3.0 分まで外挿して、補正後の Δ<i>T</i> を求めなさい。",

    // Heat loss, the cooling-curve correction and evaluation > try it > li
    "From 5.0 min onwards the temperature falls by the same amount each minute. How much?": "5.0 分以降、温度は毎分同じだけ下がります。どれだけでしょうか。",

    // Heat loss, the cooling-curve correction and evaluation > try it > li
    "It falls 0.3 °C per minute. Go back from 27.6 °C at 5.0 min to 3.0 min: add 2 × 0.3 °C. Then subtract 20.6 °C.": "毎分 0.3 °C 下がります。5.0 分の 27.6 °C から 3.0 分までさかのぼるので、2 × 0.3 °C を足します。そのあと 20.6 °C を引きます。",

    // Heat loss, the cooling-curve correction and evaluation > try it > maths line
    "extrapolated temperature at 3.0 min = 27.6 + 2 × 0.3 = 28.2 °C": "3.0 分の外挿温度 = 27.6 + 2 × 0.3 = 28.2 °C",

    // Heat loss, the cooling-curve correction and evaluation > try it > p
    "<strong>7.6 K</strong>, compared with 7.3 K from the highest reading alone.": "<strong>7.6 K</strong>。最高の読み取り値だけから求めた 7.3 K と比べてください。",

    // Heat loss, the cooling-curve correction and evaluation > not needed for IB > p
    "The heat absorbed by the calorimeter itself (a “calorimeter constant”), bomb calorimetry and the difference between Δ<i>H</i> and Δ<i>U</i> are not in the guide. In this topic <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water only. Named experiments (neutralization, displacement, dissolving, combustion) are contexts for practice, not a list to memorize.": "熱量計そのものが吸収する熱（「熱量計定数」）、ボンベ熱量計、Δ<i>H</i> と Δ<i>U</i> の違いは、指導の手引きに含まれていません。このトピックでは、<i>Q</i> = <i>mc</i>Δ<i>T</i> は水だけについて使います。実験の名前（中和、置換、溶解、燃焼）は練習の場面であり、暗記する一覧ではありません。",

    // Heat loss, the cooling-curve correction and evaluation > data-title attribute
    "Heat loss and evaluation: quick check": "熱の損失と評価：確認クイズ",

    // Where this topic stops > data-toc attribute
    "What is not in 1.1": "1.1 に含まれないもの",

    // Where this topic stops > h2
    "Where this topic stops": "このトピックの範囲",

    // Where this topic stops > p
    "Energetics is a big area, and books often run several topics together. This table shows what is in Reactivity 1.1 and where the rest lives.": "エネルギーの学習は大きな分野で、本では複数のトピックがまとめて扱われることがよくあります。この表は、Reactivity 1.1 に含まれる内容と、残りの内容がどこで扱われるかを示しています。",

    // Where this topic stops > table > caption
    "In, later, or not needed": "このトピックで扱う、あとで扱う、不要",

    // Where this topic stops > table > th
    "Idea": "内容",

    // Where this topic stops > table > th
    "Status": "扱い",

    // Where this topic stops > table > td
    "In this topic (1.1.1)": "このトピック（1.1.1）",

    // Where this topic stops > table > th
    "Exothermic, endothermic, sign of Δ<i>H</i>, energy profiles": "発熱、吸熱、Δ<i>H</i> の符号、エネルギー図",

    // Where this topic stops > table > td
    "In this topic (1.1.2, 1.1.3)": "このトピック（1.1.2、1.1.3）",

    // Where this topic stops > table > th
    "<i>Q</i> = <i>mc</i>Δ<i>T</i>, Δ<i>H</i> = −<i>Q</i>/<i>n</i>, heat-loss correction": "<i>Q</i> = <i>mc</i>Δ<i>T</i>、Δ<i>H</i> = −<i>Q</i>/<i>n</i>、熱の損失の補正",

    // Where this topic stops > table > td
    "In this topic (1.1.4)": "このトピック（1.1.4）",

    // Where this topic stops > table > th
    "Bond enthalpies, Hess’s law with given equations": "結合エンタルピー、与えられた反応式を使うヘスの法則",

    // Where this topic stops > table > td
    "Next: Reactivity 1.2": "次：Reactivity 1.2",

    // Where this topic stops > table > th
    "Calculations from tables of Δ<i>H</i><sub>f</sub><sup>⦵</sup> or Δ<i>H</i><sub>c</sub><sup>⦵</sup>, Born–Haber cycles": "Δ<i>H</i><sub>f</sub><sup>⦵</sup> や Δ<i>H</i><sub>c</sub><sup>⦵</sup> の表を使う計算、ボルン・ハーバーサイクル",

    // Where this topic stops > table > td
    "Reactivity 1.2, Additional HL": "Reactivity 1.2、HL 追加内容 (Additional HL)",

    // Where this topic stops > table > th
    "Fuels, complete and incomplete combustion": "燃料、完全燃焼と不完全燃焼",

    // Where this topic stops > table > td
    "Reactivity 1.3": "Reactivity 1.3",

    // Where this topic stops > table > th
    "Activation energy, catalysts on an energy profile": "活性化エネルギー、エネルギー図の上での触媒",

    // Where this topic stops > table > td
    "Reactivity 2.2": "Reactivity 2.2",

    // Where this topic stops > table > th
    "Finding the limiting reactant": "制限反応物を見つけること",

    // Where this topic stops > table > td
    "Reactivity 2.1 (here the question usually tells you which is in excess)": "Reactivity 2.1（ここでは、どちらが過剰かは問題に書かれているのがふつうです）",

    // Where this topic stops > table > th
    "Calorimeter heat capacity, bomb calorimetry, Δ<i>U</i> and work": "熱量計の熱容量、ボンベ熱量計、Δ<i>U</i> と仕事",

    // Where this topic stops > table > td
    "Not in the IB guide": "IB の指導の手引きには含まれない",

    // Where this topic stops > table > th
    "Memorizing <i>c</i> for water or <i>Q</i> = <i>mc</i>Δ<i>T</i>": "水の <i>c</i> や <i>Q</i> = <i>mc</i>Δ<i>T</i> を暗記すること",

    // Where this topic stops > table > td
    "Not needed: both are in the data booklet": "不要：どちらもデータブックレットに載っています",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "つなげて考える",

    // Linking it up > p
    "The guide lists linking questions that connect this topic to others. Here are short answers to two of them (in our own words), and two further connections you will use soon.": "指導の手引きには、このトピックを他のトピックとつなげる問いが挙げられています。そのうち 2 つについて、短い答えを（このサイトの言葉で）示します。さらに、このあとすぐに使う 2 つのつながりも示します。",

    // Linking it up > h3
    "How is temperature related to the kinetic energy of particles? (Structure 1.1)": "温度は粒子の運動エネルギーとどう関係していますか。(Structure 1.1)",

    // Linking it up > p
    "Temperature is a measure of the average kinetic energy of the particles. When the reaction transfers energy to the water, the water molecules move faster on average, and the thermometer shows that as a rise in temperature. This is why a temperature change can tell you about an energy change, but only once you know how much water shared the energy.": "温度は、粒子の平均運動エネルギーの尺度です。反応が水にエネルギーを移すと、水分子は平均して速く動くようになり、温度計はそれを温度の上昇として示します。だから温度変化からエネルギーの変化がわかるのですが、それはエネルギーを何 g の水が分け合ったかがわかっているときに限ります。",

    // Linking it up > h3
    "Why do calorimetry experiments typically measure a smaller temperature change than expected from theoretical values? (Tool 1, Inquiry 2)": "熱量測定の実験では、理論値から予想されるよりも、ふつう小さな温度変化が測定されるのはなぜですか。(Tool 1, Inquiry 2)",

    // Linking it up > p
    "Because energy escapes before you can measure it: to the air, the container and the thermometer, and in combustion also to the flame’s surroundings and into incomplete burning. These errors all act in the same direction, so the measured Δ<i>T</i>, and hence |Δ<i>H</i>|, is too small. Insulation and the extrapolation method reduce the error but never remove it.": "測定する前にエネルギーが逃げてしまうからです。空気、容器、温度計へ逃げ、燃焼では炎のまわりや不完全燃焼にも逃げます。こうした誤差はどれも同じ向きに働くので、測定した Δ<i>T</i>、したがって |Δ<i>H</i>| は小さくなりすぎます。断熱や外挿の方法で誤差は減らせますが、完全になくすことはできません。",

    // Linking it up > h3
    "Connection: from calorimetry to Hess’s law (Reactivity 1.2)": "つながり：熱量測定からヘスの法則へ (Reactivity 1.2)",

    // Linking it up > p
    "Some enthalpy changes cannot be measured directly, for example because the reaction is too slow. In Reactivity 1.2 you combine Δ<i>H</i> values, some of them measured by calorimetry, to find the one you cannot measure.": "エンタルピー変化には、反応が遅すぎるなどの理由で、直接測れないものがあります。Reactivity 1.2 では、いくつかの Δ<i>H</i> の値（熱量測定で測ったものもあります）を組み合わせて、測れないものを求めます。",

    // Linking it up > h3
    "Connection: the hump on the profile (Reactivity 2.2)": "つながり：エネルギー図の山 (Reactivity 2.2)",

    // Linking it up > p
    "An exothermic reaction with very stable products can still be extremely slow, like diamond turning into graphite. The energy barrier between reactants and products, the activation energy, decides the rate. That is the subject of Reactivity 2.2.": "生成物がとても安定な発熱反応でも、ダイヤモンドが黒鉛に変わる反応のように、非常に遅いことがあります。反応物と生成物の間のエネルギー障壁、つまり活性化エネルギーが、速さを決めます。これは Reactivity 2.2 の内容です。",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "試験形式の練習",

    // Exam-style practice > p
    "Work through the three levels in order. For every calculation, write <i>m</i>, Δ<i>T</i> and <i>n</i> on paper first, then the sign. Each set draws questions you have not yet answered correctly first.": "3 つのレベルを順番に取り組みましょう。計算問題では、まず <i>m</i>、Δ<i>T</i>、<i>n</i> を紙に書き、そのあとで符号を書きます。それぞれのセットでは、まだ正解していない問題が先に出ます。",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "基礎：1 つずつ考え方を確かめる",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 foundation": "Reactivity 1.1 基礎",

    // Exam-style practice > h3
    "Exam standard": "試験レベル",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 exam standard": "Reactivity 1.1 試験レベル",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "チャレンジ：レベル 7 に向けた発展",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 challenge": "Reactivity 1.1 チャレンジ",

    // widget string (assets/js/widgets-r1-1.js)
    "Compare": "比較",

    // widget string (assets/js/widgets-r1-1.js)
    "Same heat for both": "どちらも同じ熱",

    // widget string (assets/js/widgets-r1-1.js)
    "Same temperature rise for both": "どちらも同じ温度上昇",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of water in A": "A の水の質量",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of water in B": "B の水の質量",

    // widget string (assets/js/widgets-r1-1.js)
    "Heat given to each sample": "それぞれに与える熱",

    // widget string (assets/js/widgets-r1-1.js)
    "Temperature rise of each sample": "それぞれの温度上昇",

    // widget string (assets/js/widgets-r1-1.js)
    "Two beakers of water, A and B, each with a thermometer. The water level shows the mass and the thermometer shows the final temperature.": "水の入った 2 つのビーカー A と B で、それぞれ温度計が入っています。水位は質量を、温度計は最終温度を表します。",

    // widget string (assets/js/widgets-r1-1.js)
    "Sample A": "試料 A",

    // widget string (assets/js/widgets-r1-1.js)
    "Sample B": "試料 B",

    // widget string (assets/js/widgets-r1-1.js)
    "What it shows": "わかること",

    // widget string (assets/js/widgets-r1-1.js)
    "{Q} kJ in, ΔT = +{dT} K, final {T} °C": "{Q} kJ を与える、ΔT = +{dT} K、最終 {T} °C",

    // widget string (assets/js/widgets-r1-1.js)
    "Equal masses of water: the same heat gives the same temperature rise.": "水の質量が等しければ、同じ熱で同じだけ温度が上がります。",

    // widget string (assets/js/widgets-r1-1.js)
    "Same heat, different temperature rise. In the smaller sample the energy is shared among fewer particles, so their average kinetic energy, and the temperature, rises more.": "同じ熱でも、温度の上がり方は違います。少量の試料ではエネルギーを分け合う粒子が少ないので、平均運動エネルギーと温度がより大きく上がります。",

    // widget string (assets/js/widgets-r1-1.js)
    "Same temperature rise, different heat. The larger sample has more particles to speed up, so it needs {r} times as much energy.": "同じ温度上昇でも、必要な熱は違います。大量の試料には速くしなければならない粒子が多いので、{r} 倍のエネルギーが必要です。",

    // widget string (assets/js/widgets-r1-1.js)
    "Your own value (use the slider)": "自分で値を決める（スライダーを使う）",

    // widget string (assets/js/widgets-r1-1.js)
    "Hydrogen burns to give liquid water": "水素が燃えて液体の水ができる",

    // widget string (assets/js/widgets-r1-1.js)
    "Zinc displaces copper from copper(II) ions": "亜鉛が銅(II) イオンから銅を置換する",

    // widget string (assets/js/widgets-r1-1.js)
    "Neutralization of a strong acid by a strong base": "強酸と強塩基の中和",

    // widget string (assets/js/widgets-r1-1.js)
    "Ammonium nitrate dissolves in water": "硝酸アンモニウムが水に溶ける",

    // widget string (assets/js/widgets-r1-1.js)
    "Calcium carbonate decomposes on heating": "炭酸カルシウムが加熱で分解する",

    // widget string (assets/js/widgets-r1-1.js)
    "Reaction": "反応",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH of the reaction": "反応の ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Path between reactants and products": "反応物と生成物の間の経路",

    // widget string (assets/js/widgets-r1-1.js)
    "Levels and ΔH only": "水準と ΔH だけ",

    // widget string (assets/js/widgets-r1-1.js)
    "Show the energy barrier too": "エネルギー障壁も表示する",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy profile: potential energy of reactants and products against the reaction coordinate, with an arrow for ΔH": "エネルギー図：反応物と生成物のポテンシャルエネルギーを反応座標に対して示し、ΔH を矢印で表したもの",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH": "ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Type of reaction": "反応の種類",

    // widget string (assets/js/widgets-r1-1.js)
    "More stable": "より安定",

    // widget string (assets/js/widgets-r1-1.js)
    "Surroundings": "外界",

    // widget string (assets/js/widgets-r1-1.js)
    "barrier: Reactivity 2.2": "障壁：Reactivity 2.2",

    // widget string (assets/js/widgets-r1-1.js)
    "lower energy: more stable": "エネルギーが低い：より安定",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH = 0: same energy": "ΔH = 0：エネルギーが同じ",

    // widget string (assets/js/widgets-r1-1.js)
    "energy released to the surroundings": "エネルギーが外界へ放出される",

    // widget string (assets/js/widgets-r1-1.js)
    "energy absorbed from the surroundings": "エネルギーが外界から吸収される",

    // widget string (assets/js/widgets-r1-1.js)
    "no net energy transfer": "正味のエネルギー移動なし",

    // widget string (assets/js/widgets-r1-1.js)
    "exothermic": "発熱",

    // widget string (assets/js/widgets-r1-1.js)
    "endothermic": "吸熱",

    // widget string (assets/js/widgets-r1-1.js)
    "neither": "どちらでもない",

    // widget string (assets/js/widgets-r1-1.js)
    "equal": "等しい",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy flows from the system to the surroundings, so the surroundings warm up.": "エネルギーが系から外界へ流れるので、外界は温まります。",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy flows from the surroundings to the system, so the surroundings cool down.": "エネルギーが外界から系へ流れるので、外界は冷えます。",

    // widget string (assets/js/widgets-r1-1.js)
    "No net transfer: the temperature does not change.": "正味の移動はなく、温度は変わりません。",

    // widget string (assets/js/widgets-r1-1.js)
    "HCl(aq) + NaOH(aq): neutralization": "HCl(aq) + NaOH(aq)：中和",

    // widget string (assets/js/widgets-r1-1.js)
    "Zn(s), in excess, + CuSO₄(aq): displacement": "Zn(s)（過剰）+ CuSO₄(aq)：置換",

    // widget string (assets/js/widgets-r1-1.js)
    "NH₄NO₃(s) dissolving in water": "NH₄NO₃(s) が水に溶ける",

    // widget string (assets/js/widgets-r1-1.js)
    "Experiment": "実験",

    // widget string (assets/js/widgets-r1-1.js)
    "Calorimeter": "熱量計",

    // widget string (assets/js/widgets-r1-1.js)
    "Polystyrene cup with a lid": "ふた付きの発泡ポリスチレンのカップ",

    // widget string (assets/js/widgets-r1-1.js)
    "Glass beaker, no lid": "ふたなしのガラスのビーカー",

    // widget string (assets/js/widgets-r1-1.js)
    "Perfect insulation (imaginary)": "完全な断熱（仮想）",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of each solution": "それぞれの溶液の体積",

    // widget string (assets/js/widgets-r1-1.js)
    "Concentration of each solution": "それぞれの溶液の濃度",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of CuSO₄(aq)": "CuSO₄(aq) の体積",

    // widget string (assets/js/widgets-r1-1.js)
    "Concentration of CuSO₄(aq)": "CuSO₄(aq) の濃度",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of NH₄NO₃ added": "加える NH₄NO₃ の質量",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of water": "水の体積",

    // widget string (assets/js/widgets-r1-1.js)
    "Repeat the run": "もう一度実行する",

    // widget string (assets/js/widgets-r1-1.js)
    "Hide the extrapolation": "外挿を隠す",

    // widget string (assets/js/widgets-r1-1.js)
    "Show the extrapolation": "外挿を表示する",

    // widget string (assets/js/widgets-r1-1.js)
    "Temperature–time graph of the readings, with the time of mixing marked and a line through the later readings extrapolated back to the time of mixing": "読み取り値の温度−時間グラフ。混ぜた時刻と、あとの読み取り値を通り混ぜた時刻まで外挿した直線を示している",

    // widget string (assets/js/widgets-r1-1.js)
    "Raw data table": "測定値の表",

    // widget string (assets/js/widgets-r1-1.js)
    "Initial temperature": "初期温度",

    // widget string (assets/js/widgets-r1-1.js)
    "Highest or lowest reading": "最高または最低の読み取り値",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT from that reading": "その読み取り値からの ΔT",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT by extrapolation": "外挿による ΔT",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH from extrapolated ΔT": "外挿した ΔT からの ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Value used by the model": "モデルが使う値",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of solution: {a} cm³ + {a} cm³ = {m} cm³, so {m} g": "溶液の質量：{a} cm³ + {a} cm³ = {m} cm³、よって {m} g",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of solution: {m} cm³, so {m} g": "溶液の質量：{m} cm³、よって {m} g",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of water heated or cooled: {m} g (the solid is left out)": "温められる（冷やされる）水の質量：{m} g（固体は含めない）",

    // widget string (assets/js/widgets-r1-1.js)
    "Using the highest or lowest reading instead gives ΔT = {dT} K and ΔH = {dH} kJ mol⁻¹.": "最高または最低の読み取り値を代わりに使うと、ΔT = {dT} K、ΔH = {dH} kJ mol⁻¹ になります。",

    // widget string (assets/js/widgets-r1-1.js)
    "With perfect insulation no heat is lost, so the extreme reading and the extrapolation agree (apart from the scatter of the readings) and ΔH matches the model value.": "完全に断熱されていれば熱は失われないので、極値の読み取り値と外挿値は（読み取りのばらつきを除いて）一致し、ΔH はモデルの値と合います。",

    // widget string (assets/js/widgets-r1-1.js)
    "Heat is exchanged with the room while the reaction is still going, so the extreme reading is never as far from the start as it would be with no heat loss. The extrapolated line estimates the temperature at the moment of mixing, which corrects most of this. Some error remains: no correction is perfect.": "反応がまだ進んでいる間に室温との間で熱が出入りするので、極値の読み取り値は、熱の損失がない場合ほど初期温度から離れません。外挿した直線は混ぜた瞬間の温度を推定するので、この影響のほとんどが補正されます。ただし誤差は少し残ります。完璧な補正はありません。",

    // widget string (assets/js/widgets-r1-1.js)
    "Here the solution cools, so it gains heat from the room: Q for the water is negative and ΔH is positive (endothermic).": "ここでは溶液が冷えるので室温から熱を得ます。水の Q は負、ΔH は正（吸熱）です。",

    // widget string (assets/js/widgets-r1-1.js)
    "mixed (no reading)": "混合（読み取りなし）",

    // widget string (assets/js/widgets-r1-1.js)
    "Readings every 30 s; thermometer ±0.1 °C": "30 秒ごとに読み取り。温度計 ±0.1 °C",

    // widget string (assets/js/widgets-r1-1.js)
    "time / s": "時間 / s",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT = {v} K": "ΔT = {v} K",

    // widget string (assets/js/widgets-r1-1.js)
    "highest reading": "最高の読み取り値",

    // widget string (assets/js/widgets-r1-1.js)
    "lowest reading": "最低の読み取り値",

  }
});
