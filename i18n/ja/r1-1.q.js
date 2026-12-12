/* r1-1 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-1', {
  questions: {

    // ── r1-1-q001 · mcq · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q001": {
      // EN: <p>Which statement about heat and temperature is correct?</p>
      stem: "<p>熱と温度について、正しい記述はどれですか。</p>",
      options: [
        // EN: Heat and temperature are both measured in joules.
        "熱と温度は、どちらもジュールで表される。",
        // EN: A large mass of water at 30 °C has a higher temperature than a small mass of water at 30 °C, because it holds more energy.
        "30 °C の大量の水は、30 °C の少量の水より、より多くのエネルギーをもつので、温度が高い。",
        // EN: Temperature is the total kinetic energy of all the particles in a sample.
        "温度は、試料中のすべての粒子の運動エネルギーの合計である。",
        // EN: Heat is energy transferred because of a temperature difference; temperature is a measure of the average kinetic energy of the particles.
        "熱は温度差のために移動するエネルギーであり、温度は粒子の平均運動エネルギーの尺度である。",
      ],
      hints: [
        // EN: One of the two quantities depends on how much substance there is. The other does not.
        "2 つの量のうち、一方は物質の量によって変わります。もう一方は変わりません。",
        // EN: Which one does a thermometer read?
        "温度計が読み取るのは、どちらでしょうか。",
      ],
      // EN: <p>Heat is energy that flows because of a temperature difference (unit J). Temperature measures the average kinetic energy of the particles (unit K or °C) and does not depend on the amount of substance.</p>
      solution: "<p>熱は、温度差のために流れるエネルギーです（単位は J）。温度は粒子の平均運動エネルギーの尺度で（単位は K または °C）、物質の量には関係しません。</p>",
      misconception: {
        // EN (option A): Heat is energy, so it is in joules. Temperature is measured in kelvin or degrees Celsius.
        "0": "熱はエネルギーなので、ジュールで表します。温度は、ケルビンまたはセルシウス度で表します。",
        // EN (option B): Both samples are at 30 °C, so they have the same temperature. The large one holds more energy in total, but temperature depends on the <em>average</em> kinetic energy, not the total.
        "1": "どちらの試料も 30 °C なので、温度は同じです。大量の水のほうが全体では多くのエネルギーをもちますが、温度は合計ではなく<em>平均</em>運動エネルギーで決まります。",
        // EN (option C): If temperature were the total, a bath would be “hotter” than a cup of boiling water. Temperature measures the <em>average</em> kinetic energy per particle.
        "2": "温度が合計だとすると、1 杯の沸騰した水より、お風呂のほうが「熱い」ことになってしまいます。温度は、粒子 1 個あたりの<em>平均</em>運動エネルギーの尺度です。",
      },
    },

    // ── r1-1-q002 · mcq · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q002": {
      // EN: <p>Sodium hydroxide solution is neutralized by hydrochloric acid in a polystyrene cup. A thermometer in the cup shows a rise in temperature.</p><p>What is the <strong>system</strong> in this experiment?</p>
      stem: "<p>水酸化ナトリウム水溶液を、発泡ポリスチレンのカップの中で塩酸で中和します。カップに入れた温度計は、温度の上昇を示します。</p><p>この実験で<strong>系</strong>は何ですか。</p>",
      options: [
        // EN: The thermometer, because it measures the change
        "温度計。変化を測るから",
        // EN: The reacting substances: the acid and the alkali
        "反応する物質：酸とアルカリ",
        // EN: The water and the cup, because their temperature changes
        "水とカップ。温度が変わるから",
        // EN: The whole laboratory, because energy is conserved
        "実験室全体。エネルギーは保存されるから",
      ],
      hints: [
        // EN: The system is what you are studying. The surroundings are everything else.
        "系は、調べている部分です。外界は、それ以外のすべてです。",
      ],
      // EN: <p>The system is the reacting chemicals. The water they are dissolved in, the cup, the thermometer and the air are the surroundings. The thermometer shows that energy left the system and entered the surroundings.</p>
      solution: "<p>系は、反応する物質です。それらを溶かしている水、カップ、温度計、空気は外界です。温度計は、エネルギーが系から出て外界に入ったことを示します。</p>",
      misconception: {
        // EN (option A): The thermometer is part of the surroundings. It measures the surroundings, not the system.
        "0": "温度計は外界の一部です。温度計が測るのは系ではなく外界です。",
        // EN (option C): The water and the cup warm up because energy is transferred <em>to</em> them. That makes them the surroundings.
        "2": "水とカップが温まるのは、エネルギーがそれらに<em>移った</em>からです。だから、それらは外界です。",
        // EN (option D): Energy is conserved in the system and surroundings together, but the system is only the part you are studying: the reaction.
        "3": "エネルギーは系と外界を合わせて保存されますが、系は調べている部分、つまり反応だけです。",
      },
    },

    // ── r1-1-q003 · multi · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q003": {
      // EN: <p>Sample X is 100 g of water and sample Y is 400 g of water, both at 20 °C. Each sample is given exactly 2.0 kJ of heat.</p><p>Select <strong>all</strong> the correct statements.</p>
      stem: "<p>試料 X は水 100 g、試料 Y は水 400 g で、どちらも 20 °C です。それぞれの試料に、ちょうど 2.0 kJ の熱を与えます。</p><p>正しい記述を<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Both samples received the same amount of heat.
        "どちらの試料も、同じ量の熱を受け取った。",
        // EN: X has a larger temperature rise than Y.
        "X のほうが Y より、温度の上昇が大きい。",
        // EN: Both samples end at the same temperature, because they received the same heat.
        "同じ熱を受け取ったので、どちらの試料も同じ温度になる。",
        // EN: The average kinetic energy of the particles increases more in X than in Y.
        "粒子の平均運動エネルギーは、Y より X のほうが大きく増える。",
      ],
      hints: [
        // EN: The heat is the same. The number of particles sharing it is not.
        "熱は同じです。それを分け合う粒子の数は同じではありません。",
        // EN: Temperature follows the average kinetic energy per particle.
        "温度は、粒子 1 個あたりの平均運動エネルギーに従います。",
      ],
      // EN: <p>Both received 2.0 kJ. X has a quarter of the mass, so its temperature rise is four times larger: 2000 ÷ (100 × 4.18) = 4.8 K for X and 2000 ÷ (400 × 4.18) = 1.2 K for Y. The larger temperature rise means the average kinetic energy of the particles in X rose more.</p>
      solution: "<p>どちらも 2.0 kJ を受け取りました。X の質量は Y の 4 分の 1 なので、温度の上昇は 4 倍大きくなります。X は 2000 ÷ (100 × 4.18) = 4.8 K、Y は 2000 ÷ (400 × 4.18) = 1.2 K です。温度の上昇が大きいということは、X の粒子の平均運動エネルギーのほうが大きく増えたということです。</p>",
      misconception: {
        // EN (option C): The same heat is shared among four times as many particles in Y, so Y warms by only a quarter as much. Equal heat does not mean equal temperature.
        "2": "Y では、同じ熱を 4 倍の数の粒子が分け合うので、温度の上昇は 4 分の 1 しかありません。熱が等しくても、温度が等しくなるわけではありません。",
      },
    },

    // ── r1-1-q004 · mcq · exam · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q004": {
      // EN: <p>Which statement is true for <strong>any</strong> chemical reaction carried out in an insulated, closed container?</p>
      stem: "<p>断熱された密閉容器の中で行う<strong>どんな</strong>化学反応にも当てはまる記述はどれですか。</p>",
      options: [
        // EN: Energy is created when bonds form.
        "結合ができるときに、エネルギーが作られる。",
        // EN: The total energy of the system and surroundings decreases in an exothermic reaction.
        "発熱反応では、系と外界を合わせた全エネルギーが減る。",
        // EN: The energy lost by the system equals the energy gained by the surroundings.
        "系が失ったエネルギーは、外界が得たエネルギーに等しい。",
        // EN: Energy can only move from the surroundings to the system.
        "エネルギーは、外界から系へしか移動できない。",
      ],
      hints: [
        // EN: Think about the law of conservation of energy.
        "エネルギー保存の法則を考えましょう。",
      ],
      // EN: <p>Energy is conserved. Whatever energy leaves the system enters the surroundings (exothermic), or whatever leaves the surroundings enters the system (endothermic). The total energy does not change.</p>
      solution: "<p>エネルギーは保存されます。系から出たエネルギーは外界に入るか（発熱）、外界から出たエネルギーが系に入るか（吸熱）のどちらかです。全エネルギーは変わりません。</p>",
      misconception: {
        // EN (option A): Energy is never created or destroyed. Forming bonds releases energy that was already stored in the system.
        "0": "エネルギーが作られたり消えたりすることはありません。結合ができるときに放出されるのは、すでに系に蓄えられていたエネルギーです。",
        // EN (option B): The system loses energy in an exothermic reaction, but the surroundings gain exactly that amount. The total stays the same.
        "1": "発熱反応では系がエネルギーを失いますが、外界がちょうどその分を得ます。合計は変わりません。",
        // EN (option D): That describes only endothermic reactions. In exothermic reactions energy moves the other way.
        "3": "それは吸熱反応だけの説明です。発熱反応では、エネルギーは逆向きに移動します。",
      },
    },

    // ── r1-1-q005 · short · exam · SL · Reactivity 1.1.1 · 2 marks
    "r1-1-q005": {
      // EN: <p>A spark from a sparkler is at a temperature of over 1000 °C, yet a spark landing on your hand rarely burns it. A cup of water at 70 °C spilled on your hand can cause a serious burn.</p><p>Explain this difference in terms of heat and temperature.</p>
      stem: "<p>線香花火の火花の温度は 1000 °C を超えますが、手に落ちた火花でやけどすることはまずありません。70 °C の水をカップ 1 杯、手にこぼすと、重いやけどになることがあります。</p><p>この違いを、熱と温度の言葉で説明しなさい (explain)。</p>",
      hints: [
        // EN: Which quantity burns you: the temperature of the object, or the energy it transfers to your skin?
        "やけどをさせるのは、どの量でしょうか。物体の温度でしょうか、それとも皮膚へ移動するエネルギーでしょうか。",
        // EN: Think about how much substance there is in each case.
        "それぞれの場合に、物質がどれだけあるかを考えましょう。",
      ],
      // EN: <p>Temperature tells you the average kinetic energy of the particles. Heat is the energy actually transferred, and it depends on the mass as well as the temperature change (<i>Q</i> = <i>mc</i>Δ<i>T</i>). A tiny spark has few particles, so it transfers little heat. A cupful of water transfers much more.</p>
      solution: "<p>温度は、粒子の平均運動エネルギーを表します。熱は実際に移動するエネルギーで、温度変化だけでなく質量にも比例します（<i>Q</i> = <i>mc</i>Δ<i>T</i>）。小さな火花には粒子が少ないので、移動する熱は少しです。カップ 1 杯の水が移動させる熱は、はるかに多くなります。</p>",
      // EN: <p>The spark is at a very high temperature, so its particles have a high average kinetic energy, but its mass is tiny, so it holds little energy and transfers very little heat to the skin. The water is at a lower temperature but has a much larger mass, so it transfers far more heat as it cools.</p>
      answer: "<p>火花は温度が非常に高いので、粒子の平均運動エネルギーは大きいですが、質量がごくわずかなので、もっているエネルギーは少なく、皮膚へ移動する熱もごくわずかです。水は温度が低めですが、質量がはるかに大きいので、冷えるときに移動する熱がずっと多くなります。</p>",
      markscheme: [
        // EN: High temperature of the spark means a high average kinetic energy of its particles, BUT its mass is very small, so the heat transferred is small.
        "火花の温度が高いことは、その粒子の平均運動エネルギーが大きいことを意味するが、質量がきわめて小さいので、移動する熱は小さい。",
        // EN: The water has a much larger mass, so much more heat (energy) is transferred to the skin, even though its temperature is lower. (Accept reference to Q = mcΔT: Q depends on mass as well as on ΔT.)
        "水は質量がはるかに大きいので、温度は低くても、皮膚へ移動する熱（エネルギー）はずっと多い。（Q = mcΔT への言及も可：Q は ΔT だけでなく質量にも依存する。）",
      ],
    },

    // ── r1-1-q006 · mcq · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q006": {
      // EN: <p>When solid ammonium chloride dissolves in water, the temperature of the water falls.</p><p>Which row describes this process?</p>
      stem: "<p>固体の塩化アンモニウムが水に溶けると、水の温度が下がります。</p><p>この過程を表しているのは、どの行ですか。</p>",
      options: [
        // EN: exothermic; Δ<i>H</i> negative, because the water loses heat
        "発熱。水が熱を失うので、Δ<i>H</i> は負",
        // EN: endothermic; Δ<i>H</i> negative
        "吸熱。Δ<i>H</i> は負",
        // EN: endothermic; Δ<i>H</i> positive
        "吸熱。Δ<i>H</i> は正",
        // EN: exothermic; Δ<i>H</i> positive
        "発熱。Δ<i>H</i> は正",
      ],
      hints: [
        // EN: The thermometer is in the surroundings. If they get colder, which way did energy move?
        "温度計は外界に入っています。外界が冷えたなら、エネルギーはどちらの向きに移動したでしょうか。",
      ],
      // EN: <p>The temperature of the surroundings falls, so energy moved from the surroundings into the system. The process is endothermic and Δ<i>H</i> is positive.</p>
      solution: "<p>外界の温度が下がったので、エネルギーは外界から系へ移動しました。この過程は吸熱で、Δ<i>H</i> は正です。</p>",
      misconception: {
        // EN (option A): The water (the surroundings) loses heat, but it loses it <em>to</em> the system. The system gains energy, so the process is endothermic.
        "0": "水（外界）は熱を失いますが、それは系<em>へ</em>失うのです。系がエネルギーを得るので、この過程は吸熱です。",
        // EN (option B): Endothermic is right, but the system gains energy, so its enthalpy change is positive.
        "1": "吸熱は合っていますが、系がエネルギーを得るので、そのエンタルピー変化は正です。",
        // EN (option D): A fall in temperature of the surroundings means energy went into the system: endothermic. And exothermic changes always have a negative ΔH.
        "3": "外界の温度が下がるのは、エネルギーが系に入ったということで、吸熱です。そして、発熱変化の ΔH はいつも負です。",
      },
    },

    // ── r1-1-q007 · multi · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q007": {
      // EN: <p>Select <strong>all</strong> the processes that are exothermic.</p>
      stem: "<p>発熱である過程を<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Combustion of methane
        "メタンの燃焼",
        // EN: Water freezing to ice
        "水が凍って氷になる",
        // EN: Ethanol evaporating from your skin
        "エタノールが皮膚から蒸発する",
        // EN: Thermal decomposition of calcium carbonate
        "炭酸カルシウムの熱分解",
        // EN: Neutralization of nitric acid by sodium hydroxide
        "硝酸を水酸化ナトリウムで中和する",
      ],
      hints: [
        // EN: Physical changes count too. Particles coming closer together release energy.
        "物理変化も含まれます。粒子が近づくときは、エネルギーが放出されます。",
        // EN: A reaction that only keeps going while you heat it is taking energy in.
        "加熱し続けている間だけ進む反応は、エネルギーを取り込んでいます。",
      ],
      // EN: <p>Exothermic: combustion, freezing (particles come together and release energy) and neutralization. Endothermic: evaporation and thermal decomposition, which both need energy to be supplied.</p>
      solution: "<p>発熱：燃焼、凝固（粒子が集まってエネルギーを放出する）、中和。吸熱：蒸発と熱分解で、どちらもエネルギーを供給する必要があります。</p>",
      misconception: {
        // EN (option C): Evaporation needs energy to separate the molecules. It takes that energy from your skin, which is why it feels cold: endothermic.
        "2": "蒸発では、分子を引き離すためにエネルギーが必要です。そのエネルギーを皮膚から奪うので冷たく感じます。吸熱です。",
        // EN (option D): Calcium carbonate only decomposes while it is strongly heated. It needs a continuous supply of energy: endothermic.
        "3": "炭酸カルシウムは、強く加熱している間だけ分解します。エネルギーを供給し続ける必要があるので、吸熱です。",
      },
    },

    // ── r1-1-q008 · mcq · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q008": {
      // EN: <p>Magnesium ribbon is added to dilute hydrochloric acid in a test tube. The tube feels warm.</p><p>Which statement is correct?</p>
      stem: "<p>試験管の中の希塩酸にマグネシウムのリボンを加えます。試験管は温かく感じます。</p><p>正しい記述はどれですか。</p>",
      options: [
        // EN: Energy is transferred from the surroundings to the system, and Δ<i>H</i> is positive.
        "エネルギーは外界から系へ移動し、Δ<i>H</i> は正である。",
        // EN: Energy is transferred from the system to the surroundings, and Δ<i>H</i> is positive.
        "エネルギーは系から外界へ移動し、Δ<i>H</i> は正である。",
        // EN: No energy is transferred; the tube is warm because gas is produced.
        "エネルギーは移動せず、気体が生じるので試験管が温かい。",
        // EN: Energy is transferred from the system to the surroundings, and Δ<i>H</i> is negative.
        "エネルギーは系から外界へ移動し、Δ<i>H</i> は負である。",
      ],
      hints: [
        // EN: The tube and your hand are the surroundings. They gained energy.
        "試験管と手は外界です。それらはエネルギーを得ました。",
      ],
      // EN: <p>The surroundings warm up, so energy moved from the system to the surroundings. The reaction is exothermic and Δ<i>H</i> is negative.</p>
      solution: "<p>外界が温まったので、エネルギーは系から外界へ移動しました。この反応は発熱で、Δ<i>H</i> は負です。</p>",
      misconception: {
        // EN (option A): That would make the tube feel cold. A warm tube means the surroundings gained energy.
        "0": "それなら、試験管は冷たく感じるはずです。試験管が温かいのは、外界がエネルギーを得たということです。",
        // EN (option B): The direction is right, but the system lost energy, so its enthalpy change is negative.
        "1": "向きは合っていますが、系はエネルギーを失ったので、そのエンタルピー変化は負です。",
        // EN (option C): Making a gas does not warm anything by itself. The warmth is energy released by the reaction.
        "2": "気体ができることだけで、何かが温まることはありません。温かさは、反応が放出したエネルギーによるものです。",
      },
    },

    // ── r1-1-q009 · short · exam · SL · Reactivity 1.1.2 · 2 marks
    "r1-1-q009": {
      // EN: <p>A student writes: “An instant cold pack is endothermic, so it gives out cold to your skin.”</p><p>Explain what really happens, in terms of energy transfer between the system and the surroundings.</p>
      stem: "<p>ある生徒が「即席の冷却パックは吸熱なので、皮膚に冷たさを出している」と書きました。</p><p>本当は何が起こっているのかを、系と外界の間のエネルギー移動の言葉で説明しなさい (explain)。</p>",
      hints: [
        // EN: Heat always flows from hotter to colder. Which is hotter, your skin or the pack?
        "熱は必ず、温度の高いほうから低いほうへ流れます。皮膚とパックのどちらが温度が高いでしょうか。",
      ],
      // EN: <p>In an endothermic process energy is transferred from the surroundings to the system. Your skin is part of the surroundings, so it loses energy to the pack and its temperature drops. That is what “feels cold” means.</p>
      solution: "<p>吸熱の過程では、エネルギーが外界から系へ移動します。皮膚は外界の一部なので、パックへエネルギーを失い、温度が下がります。これが「冷たく感じる」ということです。</p>",
      // EN: <p>The dissolving in the pack is endothermic: the system absorbs energy from its surroundings, which include your skin. Your skin loses energy (heat flows from the skin into the pack), so its temperature falls. “Cold” is not transferred; energy is transferred the other way.</p>
      answer: "<p>パックの中の溶解は吸熱です。系は、皮膚を含む外界からエネルギーを吸収します。皮膚はエネルギーを失い（熱は皮膚からパックへ流れる）、温度が下がります。移動するのは「冷たさ」ではなく、エネルギーが逆向きに移動するのです。</p>",
      markscheme: [
        // EN: The system (the reaction or dissolving in the pack) absorbs energy / heat from the surroundings.
        "系（パックの中の反応または溶解）が、外界からエネルギー／熱を吸収する。",
        // EN: Energy (heat) flows from the skin to the pack, so the temperature of the skin (surroundings) decreases. (Do not accept “cold is transferred”.)
        "エネルギー（熱）が皮膚からパックへ流れるので、皮膚（外界）の温度が下がる。（「冷たさが移動する」は不可。）",
      ],
    },

    // ── r1-1-q010 · mcq · exam · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q010": {
      // EN: <p>Barium hydroxide crystals are mixed with solid ammonium chloride in a beaker standing on a wet wooden block. After a minute, the water under the beaker freezes.</p><p>Which statement explains this observation?</p>
      stem: "<p>水酸化バリウムの結晶を固体の塩化アンモニウムと混ぜ、ぬれた木の板の上に置いたビーカーの中で反応させます。1 分後、ビーカーの下の水が凍ります。</p><p>この観察を説明している記述はどれですか。</p>",
      options: [
        // EN: The reaction releases energy, which turns the water into ice.
        "反応がエネルギーを放出し、そのエネルギーが水を氷に変える。",
        // EN: The products are more stable than the reactants, so the surroundings cool.
        "生成物が反応物より安定なので、外界が冷える。",
        // EN: The reaction absorbs energy from its surroundings, including the water, so the water cools until it freezes.
        "反応が水を含む外界からエネルギーを吸収するので、水が凍るまで冷える。",
        // EN: The reaction gives out cold, which passes through the glass into the water.
        "反応が冷たさを出し、それがガラスを通って水に伝わる。",
      ],
      hints: [
        // EN: For water to freeze, it must lose energy. Where does that energy go?
        "水が凍るには、エネルギーを失わなければなりません。そのエネルギーはどこへ行くでしょうか。",
      ],
      // EN: <p>The reaction is strongly endothermic. It takes energy from its surroundings: the beaker and the water underneath. The water loses so much energy that it freezes.</p>
      solution: "<p>この反応は大きな吸熱です。外界であるビーカーとその下の水からエネルギーを奪います。水が大量のエネルギーを失うので、凍ります。</p>",
      misconception: {
        // EN (option A): Water freezes when it <em>loses</em> energy. A reaction that released energy would warm the water.
        "0": "水が凍るのは、エネルギーを<em>失う</em>ときです。エネルギーを放出する反応なら、水は温まります。",
        // EN (option B): If the products were more stable (lower in energy), energy would be released and the surroundings would warm.
        "1": "生成物が（エネルギーが低く）より安定なら、エネルギーが放出され、外界は温まります。",
        // EN (option D): Cold is not a form of energy that moves. Energy moves from the warmer water into the reaction.
        "3": "冷たさは、移動するエネルギーの形ではありません。エネルギーは、温かい水から反応へ移動します。",
      },
    },

    // ── r1-1-q011 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q011": {
      // EN: <p>Which description matches the energy profile of an <strong>exothermic</strong> reaction?</p>
      stem: "<p><strong>発熱</strong>反応のエネルギー図と合っているのは、どの記述ですか。</p>",
      options: [
        // EN: Products drawn above the reactants; Δ<i>H</i> arrow pointing up.
        "生成物が反応物より上に描かれ、Δ<i>H</i> の矢印は上向き。",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow pointing down from the reactant level to the product level.
        "生成物が反応物より下に描かれ、Δ<i>H</i> の矢印は反応物の水準から生成物の水準へ下向き。",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow drawn from the top of the hump down to the products.
        "生成物が反応物より下に描かれ、Δ<i>H</i> の矢印は山の頂上から生成物まで下向き。",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow pointing up from the products to the reactants.
        "生成物が反応物より下に描かれ、Δ<i>H</i> の矢印は生成物から反応物へ上向き。",
      ],
      hints: [
        // EN: In an exothermic reaction energy is released. Do the products end up with more or less energy?
        "発熱反応ではエネルギーが放出されます。生成物のもつエネルギーは増えるでしょうか、減るでしょうか。",
      ],
      // EN: <p>Exothermic: the products are lower in energy than the reactants. The Δ<i>H</i> arrow starts at the reactant level and points down to the product level, and Δ<i>H</i> is negative.</p>
      solution: "<p>発熱では、生成物のエネルギーは反応物より低くなります。Δ<i>H</i> の矢印は反応物の水準から始まり、生成物の水準へ下向きに向かい、Δ<i>H</i> は負です。</p>",
      misconception: {
        // EN (option A): That is an endothermic profile: the products have more energy than the reactants.
        "0": "それは吸熱のエネルギー図です。生成物のほうが、反応物よりエネルギーが高くなっています。",
        // EN (option C): The levels are right, but Δ<i>H</i> compares reactants with products only. An arrow from the top of the hump is a different quantity.
        "2": "水準は合っていますが、Δ<i>H</i> は反応物と生成物だけを比べたものです。山の頂上からの矢印は、別の量を表します。",
        // EN (option D): The levels are right, but Δ<i>H</i> always goes <em>from</em> reactants <em>to</em> products, so the arrow points down here.
        "3": "水準は合っていますが、Δ<i>H</i> はいつも反応物<em>から</em>生成物<em>へ</em>向かうので、ここでは矢印は下向きです。",
      },
    },

    // ── r1-1-q012 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q012": {
      // EN: <p>Which pair of axis labels is correct for an energy profile?</p>
      stem: "<p>エネルギー図の軸のラベルの組み合わせで、正しいのはどれですか。</p>",
      options: [
        // EN: y-axis: temperature; x-axis: time
        "縦軸：温度、横軸：時間",
        // EN: y-axis: potential energy; x-axis: reaction coordinate
        "縦軸：ポテンシャルエネルギー、横軸：反応座標",
        // EN: y-axis: potential energy; x-axis: time
        "縦軸：ポテンシャルエネルギー、横軸：時間",
        // EN: y-axis: Δ<i>H</i>; x-axis: temperature
        "縦軸：Δ<i>H</i>、横軸：温度",
      ],
      hints: [
        // EN: The profile compares the stored energy of reactants and products as the reaction proceeds.
        "エネルギー図は、反応が進むにつれて、反応物と生成物のもつエネルギーを比べます。",
      ],
      // EN: <p>Potential energy (or enthalpy) on the y-axis and reaction coordinate (progress of reaction) on the x-axis.</p>
      solution: "<p>縦軸はポテンシャルエネルギー（またはエンタルピー）、横軸は反応座標（反応の進み具合）です。</p>",
      misconception: {
        // EN (option A): Those are the axes of a temperature–time graph from a calorimetry experiment, not an energy profile.
        "0": "それらは、熱量測定の実験で描く温度−時間グラフの軸であり、エネルギー図の軸ではありません。",
        // EN (option C): The x-axis shows the progress from reactants to products, not time. A reaction does not move along the profile at a steady pace.
        "2": "横軸は、反応物から生成物への進み具合を表し、時間ではありません。反応がエネルギー図の上を一定の速さで進むわけではありません。",
        // EN (option D): Δ<i>H</i> is shown as an arrow <em>on</em> the profile, not as an axis.
        "3": "Δ<i>H</i> は、エネルギー図の<em>上に</em>矢印として示すもので、軸ではありません。",
      },
    },

    // ── r1-1-q013 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q013": {
      // EN: <p>For the reaction A → B, Δ<i>H</i> = +45 <span class="unit">kJ mol-1</span>.</p><p>Which statement is correct?</p>
      stem: "<p>反応 A → B で、Δ<i>H</i> = +45 <span class=\"unit\">kJ mol-1</span> です。</p><p>正しい記述はどれですか。</p>",
      options: [
        // EN: B is more stable than A, because Δ<i>H</i> is positive.
        "Δ<i>H</i> が正なので、B は A より安定である。",
        // EN: A is more stable than B, because A is lower in energy.
        "A のほうがエネルギーが低いので、A は B より安定である。",
        // EN: A and B are equally stable, because energy is conserved.
        "エネルギーは保存されるので、A と B は同じ安定性である。",
        // EN: The stability cannot be compared without the activation energy.
        "活性化エネルギーがわからないと、安定性は比べられない。",
      ],
      hints: [
        // EN: Positive Δ<i>H</i>: are the products above or below the reactants on a profile?
        "Δ<i>H</i> が正のとき、エネルギー図で生成物は反応物の上でしょうか、下でしょうか。",
      ],
      // EN: <p>Δ<i>H</i> is positive, so B is 45 kJ mol<sup>−1</sup> higher in energy than A. The lower-energy substance, A, is more stable.</p>
      solution: "<p>Δ<i>H</i> は正なので、B は A より 45 kJ mol<sup>−1</sup> 高いエネルギーをもっています。エネルギーが低い物質 A のほうが安定です。</p>",
      misconception: {
        // EN (option A): A positive Δ<i>H</i> means B has <em>more</em> energy than A. Higher energy means less stable.
        "0": "Δ<i>H</i> が正とは、B が A より<em>多くの</em>エネルギーをもつことです。エネルギーが高いほど不安定です。",
        // EN (option C): Energy is conserved overall, but 45 kJ mol<sup>−1</sup> moves from the surroundings into the system, so B ends up higher in energy than A.
        "2": "エネルギーは全体として保存されますが、45 kJ mol<sup>−1</sup> が外界から系へ移動するので、B は A よりエネルギーが高くなります。",
        // EN (option D): Relative stability depends only on the energy of A compared with B. The activation energy affects how fast the reaction goes.
        "3": "相対的な安定性は、A と B のエネルギーの比較だけで決まります。活性化エネルギーは、反応の速さに影響します。",
      },
    },

    // ── r1-1-q014 · mcq · exam · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q014": {
      // EN: <p>For C(graphite) → C(diamond), Δ<i>H</i> = +1.9 <span class="unit">kJ mol-1</span>.</p><p>Which statement is correct?</p>
      stem: "<p>C(黒鉛) → C(ダイヤモンド) で、Δ<i>H</i> = +1.9 <span class=\"unit\">kJ mol-1</span> です。</p><p>正しい記述はどれですか。</p>",
      options: [
        // EN: Diamond is more stable than graphite, because diamond is harder.
        "ダイヤモンドは硬いので、黒鉛より安定である。",
        // EN: The conversion of graphite into diamond is exothermic.
        "黒鉛からダイヤモンドへの変化は発熱である。",
        // EN: Diamond turns into graphite quickly at room temperature, because graphite is more stable.
        "黒鉛のほうが安定なので、ダイヤモンドは室温で速やかに黒鉛に変わる。",
        // EN: Graphite is more stable than diamond, because graphite has lower enthalpy.
        "黒鉛はエンタルピーが低いので、ダイヤモンドより安定である。",
      ],
      hints: [
        // EN: Use the sign of Δ<i>H</i> to place the two forms on an energy profile.
        "Δ<i>H</i> の符号を使って、2 つの形をエネルギー図の上に置いてみましょう。",
      ],
      // EN: <p>Δ<i>H</i> is positive, so diamond is higher in energy than graphite. Graphite, the lower-energy form, is more stable. The reverse change is exothermic but very slow, which is a question of rate (Reactivity 2.2), not stability.</p>
      solution: "<p>Δ<i>H</i> は正なので、ダイヤモンドは黒鉛よりエネルギーが高くなります。エネルギーの低い形である黒鉛のほうが安定です。逆向きの変化は発熱ですが、非常に遅く、それは安定性ではなく速さ（Reactivity 2.2）の問題です。</p>",
      misconception: {
        // EN (option A): Hardness is a physical property of the structure. Energetic stability is about enthalpy, and diamond is higher in enthalpy.
        "0": "硬さは構造がもつ物理的な性質です。エネルギーの面での安定性はエンタルピーで決まり、ダイヤモンドはエンタルピーが高いほうです。",
        // EN (option B): Δ<i>H</i> is positive, so the change is endothermic.
        "1": "Δ<i>H</i> は正なので、この変化は吸熱です。",
        // EN (option C): Graphite is more stable, but stability says nothing about rate. The change is extremely slow, so diamonds last.
        "2": "黒鉛のほうが安定ですが、安定性は速さについて何も教えてくれません。変化は極めて遅いので、ダイヤモンドは残ります。",
      },
    },

    // ── r1-1-q015 · multi · exam · SL · Reactivity 1.1.3 · 2 marks
    "r1-1-q015": {
      // EN: <p>On an energy profile, the reactants are at 120 <span class="unit">kJ mol-1</span>, the top of the hump is at 200 <span class="unit">kJ mol-1</span> and the products are at 40 <span class="unit">kJ mol-1</span> (all on the same arbitrary scale).</p><p>Select <strong>all</strong> the correct statements.</p>
      stem: "<p>エネルギー図で、反応物は 120 <span class=\"unit\">kJ mol-1</span>、山の頂上は 200 <span class=\"unit\">kJ mol-1</span>、生成物は 40 <span class=\"unit\">kJ mol-1</span> にあります（すべて同じ任意の目盛りです）。</p><p>正しい記述を<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Δ<i>H</i> = −80 <span class="unit">kJ mol-1</span>
        "Δ<i>H</i> = −80 <span class=\"unit\">kJ mol-1</span>",
        // EN: Δ<i>H</i> = −160 <span class="unit">kJ mol-1</span>
        "Δ<i>H</i> = −160 <span class=\"unit\">kJ mol-1</span>",
        // EN: The reaction is exothermic.
        "この反応は発熱である。",
        // EN: The reactants are more stable than the products.
        "反応物のほうが生成物より安定である。",
        // EN: The temperature of the surroundings rises as the reaction occurs.
        "反応が起こると、外界の温度が上がる。",
      ],
      hints: [
        // EN: Δ<i>H</i> = energy of products − energy of reactants. The hump is not used.
        "Δ<i>H</i> = 生成物のエネルギー − 反応物のエネルギー です。山は使いません。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = 40 − 120 = −80 <span class="unit">kJ mol-1</span></div><p>Negative, so exothermic: energy is released to the surroundings, which warm up. The products are lower in energy and so more stable. The hump (200) does not affect Δ<i>H</i>.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = 40 − 120 = −80 <span class=\"unit\">kJ mol-1</span></div><p>負なので発熱です。エネルギーが外界へ放出され、外界は温まります。生成物はエネルギーが低いので、より安定です。山（200）は Δ<i>H</i> に影響しません。</p>",
      misconception: {
        // EN (option B): −160 is the drop from the top of the hump to the products. Δ<i>H</i> is products − reactants: 40 − 120.
        "1": "−160 は、山の頂上から生成物までの落差です。Δ<i>H</i> は 生成物 − 反応物、つまり 40 − 120 です。",
        // EN (option D): The products are 80 kJ mol<sup>−1</sup> lower in energy, so the products are more stable.
        "3": "生成物のエネルギーは 80 kJ mol<sup>−1</sup> 低いので、生成物のほうが安定です。",
      },
    },

    // ── r1-1-q016 · short · exam · SL · Reactivity 1.1.3 · 3 marks
    "r1-1-q016": {
      // EN: <p>Calcium carbonate decomposes when heated strongly:</p><p><span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span> &nbsp; Δ<i>H</i> = +178 <span class="unit">kJ mol-1</span></p><p>Sketch, on paper, the energy profile for this reaction. Then tick the marking points your sketch includes.</p>
      stem: "<p>炭酸カルシウムは、強く加熱すると分解します。</p><p><span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span> &nbsp; Δ<i>H</i> = +178 <span class=\"unit\">kJ mol-1</span></p><p>この反応のエネルギー図を、紙に描きなさい (sketch)。そのあと、自分の図に含まれている採点ポイントにチェックを付けましょう。</p>",
      hints: [
        // EN: Positive Δ<i>H</i>: the products have more energy than the reactants.
        "Δ<i>H</i> が正なので、生成物のほうが反応物よりエネルギーが高くなります。",
        // EN: The arrow starts at the reactants and ends at the products.
        "矢印は反応物から始まり、生成物で終わります。",
      ],
      // EN: <p>The reaction is endothermic, so the products sit above the reactant. The Δ<i>H</i> arrow points up from the reactant level to the product level. Label everything: the axes, the two levels, and the arrow with its sign.</p>
      solution: "<p>この反応は吸熱なので、生成物は反応物の上にきます。Δ<i>H</i> の矢印は、反応物の水準から生成物の水準へ上向きです。軸、2 つの水準、符号を付けた矢印のすべてにラベルを付けましょう。</p>",
      // EN: <p>Axes labelled potential energy (y) and reaction coordinate (x). A reactant level labelled <span class="chem">CaCO3(s)</span> on the left and a product level labelled <span class="chem">CaO(s) + CO2(g)</span> on the right, <em>higher</em> than the reactants. A vertical arrow from the reactant level up to the product level, labelled Δ<i>H</i> = +178 kJ mol<sup>−1</sup>. (A hump between the levels may be drawn but is not needed.)</p>
      answer: "<p>軸にラベルを付ける：ポテンシャルエネルギー（縦）と反応座標（横）。左に反応物の水準を描いて <span class=\"chem\">CaCO3(s)</span> とラベルを付け、右に生成物の水準を反応物より<em>高く</em>描いて <span class=\"chem\">CaO(s) + CO2(g)</span> とラベルを付ける。反応物の水準から生成物の水準へ、縦の矢印を上向きに引き、Δ<i>H</i> = +178 kJ mol<sup>−1</sup> とラベルを付ける。（2 つの水準の間に山を描いてもよいが、必須ではない。）</p>",
      markscheme: [
        // EN: Both axes labelled: potential energy (or enthalpy) and reaction coordinate (or progress of reaction). Not “time”.
        "両方の軸にラベルがある：ポテンシャルエネルギー（またはエンタルピー）と反応座標（または反応の進み具合）。「時間」は不可。",
        // EN: Products (CaO + CO₂) drawn higher than the reactant (CaCO₃), both levels labelled.
        "生成物 (CaO + CO₂) が反応物 (CaCO₃) より高く描かれ、2 つの水準の両方にラベルがある。",
        // EN: ΔH arrow from the reactant level to the product level, pointing up, labelled +178 kJ mol⁻¹ (or ΔH positive).
        "ΔH の矢印が反応物の水準から生成物の水準へ上向きに描かれ、+178 kJ mol⁻¹（または ΔH が正）とラベルがある。",
      ],
    },

    // ── r1-1-q017 · order · challenge · SL · Reactivity 1.1.3 · 2 marks
    "r1-1-q017": {
      // EN: <p>Three isomers X, Y and Z can be converted into each other:</p><p>X → Y &nbsp; Δ<i>H</i> = −12 <span class="unit">kJ mol-1</span><br>Y → Z &nbsp; Δ<i>H</i> = +30 <span class="unit">kJ mol-1</span></p><p>Put the isomers in order from <strong>most stable</strong> to <strong>least stable</strong>.</p>
      stem: "<p>3 つの異性体 X、Y、Z は、互いに変換できます。</p><p>X → Y &nbsp; Δ<i>H</i> = −12 <span class=\"unit\">kJ mol-1</span><br>Y → Z &nbsp; Δ<i>H</i> = +30 <span class=\"unit\">kJ mol-1</span></p><p>異性体を、<strong>最も安定</strong>なものから<strong>最も不安定</strong>なものの順に並べなさい。</p>",
      options: [
        // EN: Y
        "Y",
        // EN: X
        "X",
        // EN: Z
        "Z",
      ],
      hints: [
        // EN: Give X an energy of 0. Where are Y and Z on the same scale?
        "X のエネルギーを 0 としましょう。同じ目盛りで、Y と Z はどこにあるでしょうか。",
        // EN: Y is at −12. Z is 30 above Y.
        "Y は −12 にあります。Z は Y より 30 高い位置にあります。",
      ],
      // EN: <div class="worked__math">X = 0; &nbsp; Y = 0 − 12 = −12; &nbsp; Z = −12 + 30 = +18 (<span class="unit">kJ mol-1</span>, relative)</div><p>Lowest energy is most stable: Y, then X, then Z.</p>
      solution: "<div class=\"worked__math\">X = 0; &nbsp; Y = 0 − 12 = −12; &nbsp; Z = −12 + 30 = +18 (<span class=\"unit\">kJ mol-1</span>、相対値)</div><p>エネルギーが最も低いものが最も安定です。Y、X、Z の順です。</p>",
    },

    // ── r1-1-q018 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q018": {
      // EN: <p>Which conditions are used for standard enthalpy changes, Δ<i>H</i><sup>⦵</sup>, in the IB data booklet?</p>
      stem: "<p>IB のデータブックレットで、標準エンタルピー変化 Δ<i>H</i><sup>⦵</sup> に使われる条件はどれですか。</p>",
      options: [
        // EN: 101.3 kPa and 273 K
        "101.3 kPa と 273 K",
        // EN: 100 kPa and 273 K
        "100 kPa と 273 K",
        // EN: 100 kPa and 298 K
        "100 kPa と 298 K",
        // EN: 101.3 kPa and 298 K
        "101.3 kPa と 298 K",
      ],
      hints: [
        // EN: Standard temperature for thermochemistry is room temperature, 25 °C.
        "熱化学の標準温度は、室温の 25 °C です。",
      ],
      // EN: <p>Standard conditions are 100 kPa and 298 K (25 °C), with solutions at 1 mol dm<sup>−3</sup> and substances in their standard states.</p>
      solution: "<p>標準条件は 100 kPa と 298 K（25 °C）で、溶液は 1 mol dm<sup>−3</sup>、物質は標準状態です。</p>",
      misconception: {
        // EN (option A): Both values are wrong for enthalpy data: 101.3 kPa is the older standard pressure, and 273 K is the temperature for STP gas volumes.
        "0": "エンタルピーのデータには、どちらの値も合っていません。101.3 kPa は古い標準圧力で、273 K は気体の体積に使う STP の温度です。",
        // EN (option B): 100 kPa and 273 K are the STP conditions used for molar gas volumes. Enthalpy changes are quoted at 298 K.
        "1": "100 kPa と 273 K は、モル体積に使う STP の条件です。エンタルピー変化は 298 K で示します。",
        // EN (option D): 298 K is right, but 101.3 kPa (1 atm) is the older standard pressure. The IB data booklet uses 100 kPa.
        "3": "298 K は合っていますが、101.3 kPa (1 atm) は古い標準圧力です。IB のデータブックレットでは 100 kPa を使います。",
      },
    },

    // ── r1-1-q019 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q019": {
      // EN: <p>What is the unit of the standard enthalpy change of a reaction, Δ<i>H</i><sup>⦵</sup>?</p>
      stem: "<p>反応の標準エンタルピー変化 Δ<i>H</i><sup>⦵</sup> の単位は何ですか。</p>",
      options: [
        // EN: <span class="unit">kJ mol-1</span>
        "<span class=\"unit\">kJ mol-1</span>",
        // EN: <span class="unit">kJ</span>
        "<span class=\"unit\">kJ</span>",
        // EN: <span class="unit">J g-1 K-1</span>
        "<span class=\"unit\">J g-1 K-1</span>",
        // EN: <span class="unit">kJ K-1</span>
        "<span class=\"unit\">kJ K-1</span>",
      ],
      hints: [
        // EN: Δ<i>H</i> = −<i>Q</i>/<i>n</i>: what are the units of <i>Q</i> and <i>n</i>?
        "Δ<i>H</i> = −<i>Q</i>/<i>n</i> です。<i>Q</i> と <i>n</i> の単位は何でしょうか。",
      ],
      // EN: <p>Δ<i>H</i> is energy per mole: kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i> は 1 mol あたりのエネルギーなので、kJ mol<sup>−1</sup> です。</p>",
      misconception: {
        // EN (option B): kJ is the unit of an amount of heat, <i>Q</i>, in one experiment. Δ<i>H</i> is per mole of reaction.
        "1": "kJ は、1 回の実験での熱量 <i>Q</i> の単位です。Δ<i>H</i> は反応 1 mol あたりです。",
        // EN (option C): This is the unit of specific heat capacity, <i>c</i>.
        "2": "これは比熱容量 <i>c</i> の単位です。",
        // EN (option D): Energy per kelvin is a heat capacity, not an enthalpy change.
        "3": "1 ケルビンあたりのエネルギーは熱容量で、エンタルピー変化ではありません。",
      },
    },

    // ── r1-1-q020 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q020": {
      // EN: <p>250 g of water is warmed from 18.2 °C to 30.6 °C. Calculate the heat absorbed by the water, in <span class="unit">kJ</span>.</p><p><i>c</i> = 4.18 <span class="unit">J g-1 K-1</span></p>
      stem: "<p>250 g の水を 18.2 °C から 30.6 °C に温めます。水が吸収した熱を <span class=\"unit\">kJ</span> で計算しなさい (calculate)。</p><p><i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span></p>",
      hints: [
        // EN: Δ<i>T</i> = 30.6 − 18.2. A change in °C is the same number in K.
        "Δ<i>T</i> = 30.6 − 18.2。°C での変化は、K でも同じ数値です。",
        // EN: <i>Q</i> = <i>mc</i>Δ<i>T</i> gives joules. Divide by 1000 for kJ.
        "<i>Q</i> = <i>mc</i>Δ<i>T</i> の答えはジュールです。kJ にするには 1000 で割ります。",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 30.6 − 18.2 = 12.4 K</div><div class="worked__math"><i>Q</i> = 250 g × 4.18 <span class="unit">J g-1 K-1</span> × 12.4 K = 12 958 J</div><div class="worked__math"><i>Q</i> = <strong>13.0 kJ</strong></div>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 30.6 − 18.2 = 12.4 K</div><div class=\"worked__math\"><i>Q</i> = 250 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 12.4 K = 12 958 J</div><div class=\"worked__math\"><i>Q</i> = <strong>13.0 kJ</strong></div>",
    },

    // ── r1-1-q021 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q021": {
      // EN: <p>2.09 <span class="unit">kJ</span> of heat is transferred to 125 g of water. Calculate the temperature rise of the water, in K.</p><p><i>c</i> = 4.18 <span class="unit">J g-1 K-1</span></p>
      stem: "<p>2.09 <span class=\"unit\">kJ</span> の熱が、125 g の水に移動します。水の温度上昇を K で計算しなさい (calculate)。</p><p><i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span></p>",
      hints: [
        // EN: Rearrange: Δ<i>T</i> = <i>Q</i> ÷ (<i>mc</i>).
        "式を変形します：Δ<i>T</i> = <i>Q</i> ÷ (<i>mc</i>)。",
        // EN: Use <i>Q</i> in joules: 2090 J.
        "<i>Q</i> はジュールで使います：2090 J。",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = <span class="frac"><span><i>Q</i></span><span><i>mc</i></span></span> = <span class="frac"><span>2090 J</span><span>125 g × 4.18 <span class="unit">J g-1 K-1</span></span></span> = <strong>4.00 K</strong></div>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = <span class=\"frac\"><span><i>Q</i></span><span><i>mc</i></span></span> = <span class=\"frac\"><span>2090 J</span><span>125 g × 4.18 <span class=\"unit\">J g-1 K-1</span></span></span> = <strong>4.00 K</strong></div>",
    },

    // ── r1-1-q022 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q022": {
      // EN: <p>A spirit burner containing propan-1-ol heats 200.0 g of water in a copper can. The burner loses 0.512 g.</p><p>In <i>Q</i> = <i>mc</i>Δ<i>T</i>, what is <i>m</i>?</p>
      stem: "<p>プロパン-1-オールの入ったアルコールランプで、銅の缶に入った 200.0 g の水を加熱します。ランプの質量は 0.512 g 減ります。</p><p><i>Q</i> = <i>mc</i>Δ<i>T</i> の <i>m</i> は何ですか。</p>",
      options: [
        // EN: 0.512 g
        "0.512 g",
        // EN: 200.512 g
        "200.512 g",
        // EN: 200.0 g
        "200.0 g",
        // EN: the mass of the copper can
        "銅の缶の質量",
      ],
      hints: [
        // EN: Which substance does the thermometer measure, and which has <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>?
        "温度計が測っているのはどの物質で、<i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> なのはどれでしょうか。",
      ],
      // EN: <p><i>m</i> is the mass of water that is heated, 200.0 g. The mass of fuel burned is used for the amount, <i>n</i>.</p>
      solution: "<p><i>m</i> は温められる水の質量で、200.0 g です。燃えた燃料の質量は、物質量 <i>n</i> を求めるのに使います。</p>",
      misconception: {
        // EN (option A): 0.512 g is the mass of fuel burned. You need it to find <i>n</i>, but <i>Q</i> is the heat taken in by the water.
        "0": "0.512 g は燃えた燃料の質量です。<i>n</i> を求めるのに必要ですが、<i>Q</i> は水が受け取った熱です。",
        // EN (option B): The fuel is not heated by the flame in the can; only the water is. Do not add the two masses.
        "1": "缶の中で炎に温められるのは燃料ではなく、水だけです。2 つの質量を足してはいけません。",
        // EN (option D): In this topic the heat absorbed by the can is ignored. <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water and c for water.
        "3": "このトピックでは、缶が吸収する熱は無視します。<i>Q</i> = <i>mc</i>Δ<i>T</i> には、水と水の c を使います。",
      },
    },

    // ── r1-1-q023 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q023": {
      // EN: <p>The temperature of a solution rises from 19.5 °C to 27.0 °C. What is Δ<i>T</i> for use in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>
      stem: "<p>溶液の温度が 19.5 °C から 27.0 °C に上がります。<i>Q</i> = <i>mc</i>Δ<i>T</i> に使う Δ<i>T</i> はいくつですか。</p>",
      options: [
        // EN: 7.5 K
        "7.5 K",
        // EN: 280.5 K
        "280.5 K",
        // EN: 300.0 K
        "300.0 K",
        // EN: −7.5 K
        "−7.5 K",
      ],
      hints: [
        // EN: Δ<i>T</i> = final − initial. Does converting to kelvin change a difference?
        "Δ<i>T</i> = 最終 − 初期 です。ケルビンに直すと、差は変わるでしょうか。",
      ],
      // EN: <p>Δ<i>T</i> = 27.0 − 19.5 = 7.5 °C = 7.5 K. Adding 273 to both temperatures leaves the difference unchanged.</p>
      solution: "<p>Δ<i>T</i> = 27.0 − 19.5 = 7.5 °C = 7.5 K です。両方の温度に 273 を足しても、差は変わりません。</p>",
      misconception: {
        // EN (option B): You added 273 to the difference. A temperature <em>change</em> is the same size in K and in °C.
        "1": "差に 273 を足しています。温度の<em>変化</em>は、K でも °C でも同じ大きさです。",
        // EN (option C): That is the final temperature in kelvin, not the change.
        "2": "これはケルビンで表した最終温度で、変化ではありません。",
        // EN (option D): Δ<i>T</i> is final − initial. The temperature rose, so Δ<i>T</i> is positive.
        "3": "Δ<i>T</i> は 最終 − 初期 です。温度は上がったので、Δ<i>T</i> は正です。",
      },
    },

    // ── r1-1-q024 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q024": {
      // EN: <p>In a neutralization, the solution gains 2.85 <span class="unit">kJ</span> of heat when 0.0500 <span class="unit">mol</span> of water is formed. Calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>. Include the sign.</p>
      stem: "<p>中和で、水が 0.0500 <span class=\"unit\">mol</span> できたとき、溶液は 2.85 <span class=\"unit\">kJ</span> の熱を得ます。Δ<i>H</i> を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。符号も書くこと。</p>",
      hints: [
        // EN: Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "Δ<i>H</i> = −<i>Q</i>/<i>n</i> です。",
        // EN: The solution gained heat, so the reaction released it.
        "溶液が熱を得たので、反応が熱を放出したことになります。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = −<span class="frac"><span>2.85 kJ</span><span>0.0500 mol</span></span> = <strong>−57.0 <span class="unit">kJ mol-1</span></strong></div><p>Negative: exothermic.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = −<span class=\"frac\"><span>2.85 kJ</span><span>0.0500 mol</span></span> = <strong>−57.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>負：発熱です。</p>",
    },

    // ── r1-1-q025 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q025": {
      // EN: <p>30.0 <span class="unit">cm3</span> of 2.00 <span class="unit">mol dm-3</span> hydrochloric acid is mixed with 30.0 <span class="unit">cm3</span> of 2.00 <span class="unit">mol dm-3</span> sodium hydroxide in a polystyrene cup. The temperature rises by 13.4 °C.</p><p><span class="chem">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span></p><p>Calculate the enthalpy change of neutralization, in <span class="unit">kJ mol-1</span>. Assume the density of the solution is 1.00 <span class="unit">g cm-3</span> and <i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>.</p>
      stem: "<p>2.00 <span class=\"unit\">mol dm-3</span> の塩酸 30.0 <span class=\"unit\">cm3</span> と、2.00 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウム 30.0 <span class=\"unit\">cm3</span> を、発泡ポリスチレンのカップの中で混ぜます。温度は 13.4 °C 上がります。</p><p><span class=\"chem\">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span></p><p>中和のエンタルピー変化を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。溶液の密度は 1.00 <span class=\"unit\">g cm-3</span>、<i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span> とします。</p>",
      hints: [
        // EN: The mass is that of both solutions together.
        "質量は、2 つの溶液を合わせたものです。",
        // EN: <i>n</i>(H<sub>2</sub>O) = 2.00 × 0.0300 mol. Remember the sign.
        "<i>n</i>(H<sub>2</sub>O) = 2.00 × 0.0300 mol。符号を忘れないようにしましょう。",
      ],
      // EN: <div class="worked__math"><i>m</i> = 30.0 + 30.0 = 60.0 g</div><div class="worked__math"><i>Q</i> = 60.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 13.4 K = 3361 J = 3.361 kJ</div><div class="worked__math"><i>n</i> = 2.00 <span class="unit">mol dm-3</span> × 0.0300 <span class="unit">dm3</span> = 0.0600 mol</div><div class="worked__math">Δ<i>H</i> = −3.361 kJ ÷ 0.0600 mol = <strong>−56.0 <span class="unit">kJ mol-1</span></strong></div><p>Common wrong answers: −28.0 (mass of one solution only), −56 000 (J not converted), +56.0 (sign).</p>
      solution: "<div class=\"worked__math\"><i>m</i> = 30.0 + 30.0 = 60.0 g</div><div class=\"worked__math\"><i>Q</i> = 60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 13.4 K = 3361 J = 3.361 kJ</div><div class=\"worked__math\"><i>n</i> = 2.00 <span class=\"unit\">mol dm-3</span> × 0.0300 <span class=\"unit\">dm3</span> = 0.0600 mol</div><div class=\"worked__math\">Δ<i>H</i> = −3.361 kJ ÷ 0.0600 mol = <strong>−56.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>よくある間違った答え：−28.0（片方の溶液の質量だけを使った）、−56 000（J を換算していない）、+56.0（符号の誤り）。</p>",
    },

    // ── r1-1-q026 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q026": {
      // EN: <p>A spirit burner containing propan-1-ol, <span class="chem">C3H7OH</span>, heats 200.0 g of water. The burner loses 0.512 g and the water temperature rises by 14.6 °C.</p><p>Calculate the enthalpy change of combustion of propan-1-ol from these results, in <span class="unit">kJ mol-1</span>. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>
      stem: "<p>プロパン-1-オール <span class=\"chem\">C3H7OH</span> の入ったアルコールランプで、200.0 g の水を加熱します。ランプの質量は 0.512 g 減り、水の温度は 14.6 °C 上がります。</p><p>この結果から、プロパン-1-オールの燃焼のエンタルピー変化を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。<i>A</i><sub>r</sub>：C = 12.01、H = 1.01、O = 16.00。</p>",
      hints: [
        // EN: <i>Q</i> uses the 200.0 g of water. <i>n</i> uses the 0.512 g of fuel.
        "<i>Q</i> には水の 200.0 g を使います。<i>n</i> には燃料の 0.512 g を使います。",
        // EN: <i>M</i>(C<sub>3</sub>H<sub>7</sub>OH) = 3(12.01) + 8(1.01) + 16.00.
        "<i>M</i>(C<sub>3</sub>H<sub>7</sub>OH) = 3(12.01) + 8(1.01) + 16.00。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 200.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 14.6 K = 12 206 J = 12.206 kJ</div><div class="worked__math"><i>M</i> = 3(12.01) + 8(1.01) + 16.00 = 60.11 <span class="unit">g mol-1</span></div><div class="worked__math"><i>n</i> = 0.512 g ÷ 60.11 <span class="unit">g mol-1</span> = 0.008518 mol</div><div class="worked__math">Δ<i>H</i> = −12.206 kJ ÷ 0.008518 mol = <strong>−1430 <span class="unit">kJ mol-1</span></strong> (−1433)</div><p>This is much less exothermic than the literature value (about −2020 kJ mol<sup>−1</sup>) because of heat loss and incomplete combustion.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = 200.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 14.6 K = 12 206 J = 12.206 kJ</div><div class=\"worked__math\"><i>M</i> = 3(12.01) + 8(1.01) + 16.00 = 60.11 <span class=\"unit\">g mol-1</span></div><div class=\"worked__math\"><i>n</i> = 0.512 g ÷ 60.11 <span class=\"unit\">g mol-1</span> = 0.008518 mol</div><div class=\"worked__math\">Δ<i>H</i> = −12.206 kJ ÷ 0.008518 mol = <strong>−1430 <span class=\"unit\">kJ mol-1</span></strong> (−1433)</div><p>これは文献値（約 −2020 kJ mol<sup>−1</sup>）よりずっと小さい発熱量です。熱の損失と不完全燃焼が原因です。</p>",
    },

    // ── r1-1-q027 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q027": {
      // EN: <p>2.00 g of zinc powder (an excess) is added to 50.0 <span class="unit">cm3</span> of 0.400 <span class="unit">mol dm-3</span> copper(II) sulfate solution. The corrected temperature rise is 19.8 K.</p><p><span class="chem">Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)</span></p><p>What is Δ<i>H</i>, in <span class="unit">kJ mol-1</span>? (<i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>, density of solution 1.00 <span class="unit">g cm-3</span>, <i>A</i><sub>r</sub>(Zn) = 65.38)</p>
      stem: "<p>亜鉛の粉末 2.00 g（過剰）を、0.400 <span class=\"unit\">mol dm-3</span> の硫酸銅(II) 水溶液 50.0 <span class=\"unit\">cm3</span> に加えます。補正した温度上昇は 19.8 K です。</p><p><span class=\"chem\">Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)</span></p><p>Δ<i>H</i> は <span class=\"unit\">kJ mol-1</span> でいくつですか。（<i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span>、溶液の密度 1.00 <span class=\"unit\">g cm-3</span>、<i>A</i><sub>r</sub>(Zn) = 65.38）</p>",
      options: [
        // EN: −207
        "−207",
        // EN: −135
        "−135",
        // EN: +207
        "+207",
        // EN: −4.14
        "−4.14",
      ],
      hints: [
        // EN: Which reactant is used up completely?
        "完全に使い切られる反応物はどれでしょうか。",
        // EN: <i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 mol.
        "<i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 mol。",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 50.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 19.8 K = 4138 J = 4.138 kJ</div><div class="worked__math"><i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 = 0.0200 mol (Zn: 2.00 ÷ 65.38 = 0.0306 mol, in excess)</div><div class="worked__math">Δ<i>H</i> = −4.138 kJ ÷ 0.0200 mol = <strong>−207 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\"><i>Q</i> = 50.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 19.8 K = 4138 J = 4.138 kJ</div><div class=\"worked__math\"><i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 = 0.0200 mol (Zn: 2.00 ÷ 65.38 = 0.0306 mol、過剰)</div><div class=\"worked__math\">Δ<i>H</i> = −4.138 kJ ÷ 0.0200 mol = <strong>−207 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option B): You divided by the amount of zinc (0.0306 mol). Zinc is in excess, so not all of it reacts. Use the limiting reactant, copper(II) sulfate.
        "1": "亜鉛の物質量 (0.0306 mol) で割っています。亜鉛は過剰なので、すべてが反応するわけではありません。制限反応物の硫酸銅(II) を使います。",
        // EN (option C): The solution warmed up, so the reaction is exothermic and Δ<i>H</i> must be negative.
        "2": "溶液が温まったので反応は発熱で、Δ<i>H</i> は負でなければなりません。",
        // EN (option D): This is <i>Q</i> in kJ for this experiment. Δ<i>H</i> is per mole: divide by <i>n</i>.
        "3": "これは、この実験での <i>Q</i> を kJ で表したものです。Δ<i>H</i> は 1 mol あたりなので、<i>n</i> で割ります。",
      },
    },

    // ── r1-1-q028 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q028": {
      // EN: <p>4.04 g of potassium nitrate, <span class="chem">KNO3</span>, is dissolved in 40.0 g of water. The temperature falls from 22.4 °C to 14.3 °C.</p><p>Calculate the enthalpy change of solution of potassium nitrate, in <span class="unit">kJ mol-1</span>. Use the mass of water as <i>m</i>, and include the sign. <i>A</i><sub>r</sub>: K = 39.10, N = 14.01, O = 16.00.</p>
      stem: "<p>硝酸カリウム <span class=\"chem\">KNO3</span> 4.04 g を、水 40.0 g に溶かします。温度は 22.4 °C から 14.3 °C に下がります。</p><p>硝酸カリウムの溶解のエンタルピー変化を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。<i>m</i> には水の質量を使い、符号も書くこと。<i>A</i><sub>r</sub>：K = 39.10、N = 14.01、O = 16.00。</p>",
      hints: [
        // EN: Δ<i>T</i> = 14.3 − 22.4 is negative, so <i>Q</i> for the water is negative.
        "Δ<i>T</i> = 14.3 − 22.4 は負なので、水の <i>Q</i> は負です。",
        // EN: <i>M</i>(KNO<sub>3</sub>) = 101.11 g mol<sup>−1</sup>. Δ<i>H</i> = −<i>Q</i>/<i>n</i> then comes out positive.
        "<i>M</i>(KNO<sub>3</sub>) = 101.11 g mol<sup>−1</sup>。すると Δ<i>H</i> = −<i>Q</i>/<i>n</i> は正になります。",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 14.3 − 22.4 = −8.1 K</div><div class="worked__math"><i>Q</i> = 40.0 g × 4.18 <span class="unit">J g-1 K-1</span> × (−8.1 K) = −1354 J = −1.354 kJ</div><div class="worked__math"><i>n</i> = 4.04 g ÷ 101.11 <span class="unit">g mol-1</span> = 0.03996 mol</div><div class="worked__math">Δ<i>H</i> = −(−1.354 kJ) ÷ 0.03996 mol = <strong>+33.9 <span class="unit">kJ mol-1</span></strong></div><p>Positive: endothermic, as the fall in temperature shows.</p>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 14.3 − 22.4 = −8.1 K</div><div class=\"worked__math\"><i>Q</i> = 40.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × (−8.1 K) = −1354 J = −1.354 kJ</div><div class=\"worked__math\"><i>n</i> = 4.04 g ÷ 101.11 <span class=\"unit\">g mol-1</span> = 0.03996 mol</div><div class=\"worked__math\">Δ<i>H</i> = −(−1.354 kJ) ÷ 0.03996 mol = <strong>+33.9 <span class=\"unit\">kJ mol-1</span></strong></div><p>正：温度が下がったことからわかるとおり、吸熱です。</p>",
    },

    // ── r1-1-q029 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q029": {
      // EN: <p>A student calculates the enthalpy change of a reaction between two aqueous solutions from the temperature rise in a polystyrene cup.</p><p>State <strong>two</strong> assumptions the student makes in the calculation.</p>
      stem: "<p>ある生徒が、2 つの水溶液の間の反応のエンタルピー変化を、発泡ポリスチレンのカップでの温度上昇から計算します。</p><p>この計算で生徒が置いている仮定を<strong>2 つ</strong>述べなさい (state)。</p>",
      hints: [
        // EN: How does the student turn a volume into a mass, and which value of <i>c</i> do they use?
        "生徒は、体積をどのように質量に変え、どんな <i>c</i> の値を使っているでしょうか。",
        // EN: Where does the student assume all the energy goes?
        "生徒は、エネルギーがすべてどこへ行くと仮定しているでしょうか。",
      ],
      // EN: <p>Each assumption lets the student use a simple equation: density 1.00 g cm<sup>−3</sup> turns cm<sup>3</sup> into g; <i>c</i> of water lets them use 4.18; no heat loss means the water’s <i>Q</i> equals the reaction’s energy.</p>
      solution: "<p>どの仮定も、生徒が簡単な式を使えるようにするものです。密度 1.00 g cm<sup>−3</sup> により cm<sup>3</sup> を g にでき、水の <i>c</i> により 4.18 を使え、熱の損失がないとすれば、水の <i>Q</i> が反応のエネルギーに等しくなります。</p>",
      // EN: <p>Any two of: the density of the solution is 1.00 g cm<sup>−3</sup> (so 1 cm<sup>3</sup> has a mass of 1 g); the specific heat capacity of the solution is the same as that of water, 4.18 J g<sup>−1</sup> K<sup>−1</sup>; all the heat released goes into the solution (none is lost to the cup, thermometer or air); the reaction goes to completion.</p>
      answer: "<p>次のうちの 2 つ：溶液の密度は 1.00 g cm<sup>−3</sup> である（つまり 1 cm<sup>3</sup> の質量は 1 g）。溶液の比熱容量は水と同じ 4.18 J g<sup>−1</sup> K<sup>−1</sup> である。放出された熱はすべて溶液に入る（カップ、温度計、空気へは逃げない）。反応は完全に進む。</p>",
      markscheme: [
        // EN: One assumption: density of solution = 1.00 g cm⁻³ OR specific heat capacity of solution = that of water (4.18 J g⁻¹ K⁻¹).
        "仮定を 1 つ：溶液の密度 = 1.00 g cm⁻³、または溶液の比熱容量 = 水の比熱容量 (4.18 J g⁻¹ K⁻¹)。",
        // EN: A second, different assumption: no heat lost to the surroundings / cup absorbs no heat OR the reaction is complete.
        "異なる 2 つ目の仮定：外界へ熱が逃げない／カップが熱を吸収しない、または反応が完全に進む。",
      ],
    },

    // ── r1-1-q030 · short · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q030": {
      // EN: <p>A student uses a spirit burner under a metal can of water to find the enthalpy change of combustion of methanol. The result is −430 <span class="unit">kJ mol-1</span>, but the literature value is about −726 <span class="unit">kJ mol-1</span>.</p><p>Suggest <strong>two</strong> reasons for the difference and <strong>one</strong> improvement to the method.</p>
      stem: "<p>ある生徒が、金属缶の水の下にアルコールランプを置いて、メタノールの燃焼のエンタルピー変化を求めます。結果は −430 <span class=\"unit\">kJ mol-1</span> ですが、文献値は約 −726 <span class=\"unit\">kJ mol-1</span> です。</p><p>この違いの理由を<strong>2 つ</strong>と、方法の改善を<strong>1 つ</strong>、提案しなさい (suggest)。</p>",
      hints: [
        // EN: Where can the energy from the flame go, other than into the water?
        "炎のエネルギーは、水以外のどこへ行くでしょうか。",
        // EN: Does all the fuel lost from the burner burn completely?
        "ランプから減った燃料は、すべて完全に燃えたでしょうか。",
      ],
      // EN: <p>All the main errors make the measured value less exothermic. The best answers say where the energy goes and pair each improvement with the error it reduces. Repeating the experiment does not help, because these are systematic errors.</p>
      solution: "<p>主な誤差はどれも、測定値を、実際より発熱量の小さい値にします。よい答えは、エネルギーがどこへ行くかを書き、それぞれの改善策を、それが減らす誤差と組み合わせます。これらは系統誤差なので、実験をくり返しても役に立ちません。</p>",
      // EN: <p>Reasons: heat is lost to the surroundings (air around the flame and can, the can itself) instead of reaching the water; incomplete combustion (soot) releases less energy; some methanol evaporates from the wick, so the mass loss is larger than the mass burned. Improvement: use a draught shield and a lid on the can (or insulate the can), keep the flame close to the can, cap the burner as soon as it is put out.</p>
      answer: "<p>理由：熱が水に届かずに、外界（炎と缶のまわりの空気、缶そのもの）へ失われる。不完全燃焼（すす）では放出されるエネルギーが少ない。メタノールの一部が芯から蒸発するので、質量の減少が燃えた質量より大きくなる。改善：風よけと缶のふたを使う（または缶を断熱する）、炎を缶に近づける、火を消したらすぐランプにキャップをする。</p>",
      markscheme: [
        // EN: Heat lost to the surroundings / air / can, so less heat reaches the water and ΔT is smaller.
        "外界／空気／缶へ熱が失われるので、水に届く熱が少なくなり、ΔT が小さくなる。",
        // EN: A second reason: incomplete combustion (soot / CO) OR evaporation of the fuel from the wick, so n is overestimated.
        "2 つ目の理由：不完全燃焼（すす／CO）、または芯からの燃料の蒸発で n が過大に見積もられる。",
        // EN: An improvement that matches a stated reason: draught shield / lid / insulation / flame closer to the can / cap the burner and weigh straight away. (Do not accept “be more careful” or “repeat”.)
        "述べた理由に対応した改善：風よけ／ふた／断熱／炎を缶に近づける／ランプにキャップをしてすぐ質量を量る。（「もっと注意する」や「くり返す」は不可。）",
      ],
    },

    // ── r1-1-q031 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q031": {
      // EN: <p>Mixing 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid with 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali gives a temperature rise of Δ<i>T</i>.</p><p>What is the temperature rise when 50 <span class="unit">cm3</span> of each solution, at the same concentrations, are mixed?</p>
      stem: "<p>25 <span class=\"unit\">cm3</span> の 1.0 <span class=\"unit\">mol dm-3</span> の酸と、25 <span class=\"unit\">cm3</span> の 1.0 <span class=\"unit\">mol dm-3</span> のアルカリを混ぜると、温度は Δ<i>T</i> 上がります。</p><p>同じ濃度で、それぞれ 50 <span class=\"unit\">cm3</span> を混ぜたときの温度上昇はいくつですか。</p>",
      options: [
        // EN: 2Δ<i>T</i>
        "2Δ<i>T</i>",
        // EN: ½Δ<i>T</i>
        "½Δ<i>T</i>",
        // EN: 4Δ<i>T</i>
        "4Δ<i>T</i>",
        // EN: Δ<i>T</i>
        "Δ<i>T</i>",
      ],
      hints: [
        // EN: What happens to <i>n</i>, and to <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i>?
        "<i>n</i> と、<i>Q</i> = <i>mc</i>Δ<i>T</i> の <i>m</i> は、どうなるでしょうか。",
      ],
      // EN: <p>Doubling both volumes doubles the amount reacting (so the heat released doubles) and doubles the mass of solution. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) stays the same.</p>
      solution: "<p>2 つの体積を両方とも 2 倍にすると、反応する物質量が 2 倍になり（放出される熱も 2 倍）、溶液の質量も 2 倍になります。Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) は変わりません。</p>",
      misconception: {
        // EN (option A): Twice as much heat is released, but it is shared by twice the mass of solution, so the temperature rise is the same.
        "0": "放出される熱は 2 倍ですが、それを 2 倍の質量の溶液が分け合うので、温度上昇は同じです。",
        // EN (option B): The larger volume does not dilute the heat: the heat released doubles as well.
        "1": "体積が増えても、熱が薄まることはありません。放出される熱も 2 倍になります。",
        // EN (option C): Only the amounts double, not anything else. The heat doubles and the mass doubles.
        "2": "2 倍になるのは量だけではありません。熱も質量も 2 倍になります。",
      },
    },

    // ── r1-1-q032 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q032": {
      // EN: <p>Mixing 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid with 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali gives a temperature rise of Δ<i>T</i> and an enthalpy change Δ<i>H</i>.</p><p>The experiment is repeated with 25 <span class="unit">cm3</span> of each solution at 2.0 <span class="unit">mol dm-3</span>. What are the new temperature rise and enthalpy change?</p>
      stem: "<p>25 <span class=\"unit\">cm3</span> の 1.0 <span class=\"unit\">mol dm-3</span> の酸と、25 <span class=\"unit\">cm3</span> の 1.0 <span class=\"unit\">mol dm-3</span> のアルカリを混ぜると、温度は Δ<i>T</i> 上がり、エンタルピー変化は Δ<i>H</i> になります。</p><p>この実験を、それぞれの溶液を 25 <span class=\"unit\">cm3</span>、2.0 <span class=\"unit\">mol dm-3</span> にしてくり返します。新しい温度上昇とエンタルピー変化はいくつですか。</p>",
      options: [
        // EN: 2Δ<i>T</i> and Δ<i>H</i>
        "2Δ<i>T</i> と Δ<i>H</i>",
        // EN: 2Δ<i>T</i> and 2Δ<i>H</i>
        "2Δ<i>T</i> と 2Δ<i>H</i>",
        // EN: Δ<i>T</i> and 2Δ<i>H</i>
        "Δ<i>T</i> と 2Δ<i>H</i>",
        // EN: Δ<i>T</i> and Δ<i>H</i>
        "Δ<i>T</i> と Δ<i>H</i>",
      ],
      hints: [
        // EN: Which changes: the amount reacting, the mass of solution, or both?
        "変わるのは、反応する物質量、溶液の質量、その両方のどれでしょうか。",
      ],
      // EN: <p>Twice as many moles react in the same 50 g of solution, so twice the heat warms the same mass: Δ<i>T</i> doubles. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: both <i>Q</i> and <i>n</i> double, so Δ<i>H</i> is unchanged.</p>
      solution: "<p>同じ 50 g の溶液の中で 2 倍の物質量が反応するので、2 倍の熱が同じ質量を温め、Δ<i>T</i> は 2 倍になります。Δ<i>H</i> = −<i>Q</i>/<i>n</i> では、<i>Q</i> も <i>n</i> も 2 倍になるので、Δ<i>H</i> は変わりません。</p>",
      misconception: {
        // EN (option B): Δ<i>T</i> doubles, but Δ<i>H</i> is per mole. Twice the heat divided by twice the moles gives the same Δ<i>H</i>.
        "1": "Δ<i>T</i> は 2 倍になりますが、Δ<i>H</i> は 1 mol あたりです。2 倍の熱を 2 倍の物質量で割ると、Δ<i>H</i> は同じになります。",
        // EN (option C): The mass of solution is unchanged while the heat released doubles, so Δ<i>T</i> must change. Δ<i>H</i> per mole does not.
        "2": "溶液の質量は変わらず、放出される熱は 2 倍なので、Δ<i>T</i> は変わるはずです。1 mol あたりの Δ<i>H</i> は変わりません。",
        // EN (option D): Twice the amount reacts in the same mass of solution, so the solution warms twice as much.
        "3": "同じ質量の溶液の中で 2 倍の量が反応するので、溶液は 2 倍温まります。",
      },
    },

    // ── r1-1-q033 · order · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q033": {
      // EN: <p>Put these steps for processing solution-calorimetry data in order.</p>
      stem: "<p>溶液の熱量測定のデータを処理する手順を、正しい順に並べなさい。</p>",
      options: [
        // EN: Plot temperature against time and extrapolate the cooling line back to the time of mixing to find Δ<i>T</i>.
        "温度を時間に対してグラフにし、冷却の直線を混ぜた時刻まで外挿して、Δ<i>T</i> を求める。",
        // EN: Calculate the heat gained by the solution with <i>Q</i> = <i>mc</i>Δ<i>T</i>.
        "<i>Q</i> = <i>mc</i>Δ<i>T</i> で、溶液が得た熱を計算する。",
        // EN: Calculate the amount, in mol, of the limiting reactant.
        "制限反応物の物質量を mol で計算する。",
        // EN: Divide <i>Q</i>, in kJ, by the amount to find Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "kJ で表した <i>Q</i> を物質量で割り、Δ<i>H</i> = −<i>Q</i>/<i>n</i> を求める。",
        // EN: Write the answer with its sign and the unit kJ mol<sup>−1</sup>.
        "答えを、符号と単位 kJ mol<sup>−1</sup> を付けて書く。",
      ],
      hints: [
        // EN: You need Δ<i>T</i> before you can find <i>Q</i>.
        "<i>Q</i> を求める前に、Δ<i>T</i> が必要です。",
      ],
      // EN: <p>Δ<i>T</i> from the graph → <i>Q</i> = <i>mc</i>Δ<i>T</i> → <i>n</i> of the limiting reactant → Δ<i>H</i> = −<i>Q</i>/<i>n</i> → sign and unit. (Finding <i>n</i> could come before <i>Q</i>; it only has to come before the division.)</p>
      solution: "<p>グラフから Δ<i>T</i> → <i>Q</i> = <i>mc</i>Δ<i>T</i> → 制限反応物の <i>n</i> → Δ<i>H</i> = −<i>Q</i>/<i>n</i> → 符号と単位。（<i>n</i> を求めるのは <i>Q</i> より前でもかまいません。割り算より前であればよいのです。）</p>",
    },

    // ── r1-1-q034 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q034": {
      // EN: <p>A solution is steady at 19.8 °C. Two solutions are mixed at 3.0 min and the temperature is read every minute:</p><div class="table-scroll"><table class="data"><caption>Temperature readings after mixing</caption><thead><tr><th scope="col" class="num">time / min</th><th scope="col" class="num">temperature / °C</th></tr></thead><tbody><tr><td class="num">4.0</td><td class="num">26.1</td></tr><tr><td class="num">5.0</td><td class="num">25.9</td></tr><tr><td class="num">6.0</td><td class="num">25.7</td></tr><tr><td class="num">7.0</td><td class="num">25.5</td></tr><tr><td class="num">8.0</td><td class="num">25.3</td></tr></tbody></table></div><p>Extrapolate the cooling line back to the time of mixing and determine the corrected temperature change, in K.</p>
      stem: "<p>溶液の温度は 19.8 °C で安定しています。3.0 分に 2 つの溶液を混ぜ、温度を 1 分ごとに読み取ります。</p><div class=\"table-scroll\"><table class=\"data\"><caption>混ぜたあとの温度の読み取り値</caption><thead><tr><th scope=\"col\" class=\"num\">時間 / min</th><th scope=\"col\" class=\"num\">温度 / °C</th></tr></thead><tbody><tr><td class=\"num\">4.0</td><td class=\"num\">26.1</td></tr><tr><td class=\"num\">5.0</td><td class=\"num\">25.9</td></tr><tr><td class=\"num\">6.0</td><td class=\"num\">25.7</td></tr><tr><td class=\"num\">7.0</td><td class=\"num\">25.5</td></tr><tr><td class=\"num\">8.0</td><td class=\"num\">25.3</td></tr></tbody></table></div><p>冷却の直線を混ぜた時刻まで外挿し、補正した温度変化を K で求めなさい (determine)。</p>",
      hints: [
        // EN: After the peak the temperature falls by the same amount every minute. How much?
        "ピークのあと、温度は毎分同じだけ下がります。どれだけでしょうか。",
        // EN: Go back from 25.9 °C at 5.0 min to 3.0 min: that is 2 minutes of cooling to add back.
        "5.0 分の 25.9 °C から 3.0 分までさかのぼります。冷却 2 分間の分を足し戻すことになります。",
      ],
      // EN: <div class="worked__math">cooling rate = 0.2 °C per minute</div><div class="worked__math">temperature at 3.0 min = 25.9 + 2 × 0.2 = 26.3 °C</div><div class="worked__math">Δ<i>T</i> = 26.3 − 19.8 = <strong>6.5 K</strong></div><p>Using the highest reading alone gives 26.1 − 19.8 = 6.3 K, which is too small because heat was already being lost before the peak.</p>
      solution: "<div class=\"worked__math\">冷却の速さ = 0.2 °C / 分</div><div class=\"worked__math\">3.0 分の温度 = 25.9 + 2 × 0.2 = 26.3 °C</div><div class=\"worked__math\">Δ<i>T</i> = 26.3 − 19.8 = <strong>6.5 K</strong></div><p>最高の読み取り値だけを使うと 26.1 − 19.8 = 6.3 K になり、ピークの前にすでに熱が失われていたため、小さくなりすぎます。</p>",
    },

    // ── r1-1-q035 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q035": {
      // EN: <p>A thermometer is read to ±0.1 °C. The initial temperature is 21.3 °C and the final temperature is 29.8 °C.</p><p>What is the absolute uncertainty in Δ<i>T</i>?</p>
      stem: "<p>温度計は ±0.1 °C まで読みます。初期温度は 21.3 °C、最終温度は 29.8 °C です。</p><p>Δ<i>T</i> の絶対不確かさはいくつですか。</p>",
      options: [
        // EN: ±0.2 °C
        "±0.2 °C",
        // EN: ±0.1 °C
        "±0.1 °C",
        // EN: ±0.05 °C
        "±0.05 °C",
        // EN: ±2.4 °C
        "±2.4 °C",
      ],
      hints: [
        // EN: Δ<i>T</i> = final − initial. What happens to absolute uncertainties when you add or subtract?
        "Δ<i>T</i> = 最終 − 初期 です。足し算や引き算をするとき、絶対不確かさはどうなるでしょうか。",
      ],
      // EN: <p>Δ<i>T</i> = 29.8 − 21.3 = 8.5 °C. For a difference, add the absolute uncertainties: ±0.1 + ±0.1 = ±0.2 °C. As a percentage, 0.2 ÷ 8.5 × 100 = 2.4 %.</p>
      solution: "<p>Δ<i>T</i> = 29.8 − 21.3 = 8.5 °C です。差の不確かさは、絶対不確かさを足します：±0.1 + ±0.1 = ±0.2 °C。百分率では、0.2 ÷ 8.5 × 100 = 2.4 % です。</p>",
      misconception: {
        // EN (option B): Δ<i>T</i> comes from two readings, each with its own uncertainty. When you subtract, the absolute uncertainties add.
        "1": "Δ<i>T</i> は 2 つの読み取り値から求めるので、それぞれに不確かさがあります。引き算をするとき、絶対不確かさは足されます。",
        // EN (option C): Halving the uncertainty is not a rule for differences. The absolute uncertainties of the two readings add.
        "2": "不確かさを半分にするという規則は、差には当てはまりません。2 つの読み取り値の絶対不確かさを足します。",
        // EN (option D): 2.4 is the <em>percentage</em> uncertainty (0.2 ÷ 8.5 × 100), not the absolute uncertainty.
        "3": "2.4 は<em>百分率</em>の不確かさ (0.2 ÷ 8.5 × 100) で、絶対不確かさではありません。",
      },
    },

    // ── r1-1-q036 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q036": {
      // EN: <p>State what is meant by the <strong>standard enthalpy change of a reaction</strong>, Δ<i>H</i><sup>⦵</sup>, including the conditions.</p>
      stem: "<p><strong>反応の標準エンタルピー変化</strong> Δ<i>H</i><sup>⦵</sup> とは何かを、条件も含めて述べなさい (state)。</p>",
      hints: [
        // EN: Two parts: what Δ<i>H</i> is, and what “standard” adds.
        "2 つの部分があります。Δ<i>H</i> とは何か、そして「標準」が何を加えるか、です。",
      ],
      // EN: <p>Δ<i>H</i> is the heat transferred at constant pressure. The ⦵ symbol adds the standard conditions: 100 kPa, 298 K and standard states. The unit is kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i> は、一定の圧力のもとで移動する熱です。⦵ の記号は標準条件を加えます：100 kPa、298 K、標準状態です。単位は kJ mol<sup>−1</sup> です。</p>",
      // EN: <p>The heat transferred (energy change) at constant pressure for the reaction, per mole as written, under standard conditions: 100 kPa and 298 K, with all substances in their standard states (solutions at 1 mol dm<sup>−3</sup>).</p>
      answer: "<p>標準条件（100 kPa、298 K で、すべての物質が標準状態にある。溶液は 1 mol dm<sup>−3</sup>）のもとで、一定の圧力で、書かれたとおりの反応 1 mol あたりに移動する熱（エネルギー変化）。</p>",
      markscheme: [
        // EN: Heat transferred / energy change at constant pressure (per mole of reaction).
        "一定の圧力で移動する熱／エネルギー変化（反応 1 mol あたり）。",
        // EN: Under standard conditions: 100 kPa and 298 K (25 °C), with substances in their standard states.
        "標準条件のもと：100 kPa と 298 K (25 °C)、物質は標準状態。",
      ],
    },

    // ── r1-1-q037 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q037": {
      // EN: <p>The enthalpy change of combustion of ethanol, <span class="chem">C2H5OH</span>, is −1367 <span class="unit">kJ mol-1</span> (given). In a spirit burner experiment, only 45.0 % of the heat released reaches the water.</p><p>Calculate the mass of ethanol, in g, that must be burned to raise the temperature of 250 g of water by 40.0 K. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>
      stem: "<p>エタノール <span class=\"chem\">C2H5OH</span> の燃焼のエンタルピー変化は −1367 <span class=\"unit\">kJ mol-1</span>（与えられた値）です。アルコールランプを使った実験では、放出された熱のうち 45.0 % だけが水に届きます。</p><p>250 g の水の温度を 40.0 K 上げるために燃やす必要があるエタノールの質量を g で計算しなさい (calculate)。<i>A</i><sub>r</sub>：C = 12.01、H = 1.01、O = 16.00。</p>",
      hints: [
        // EN: First find the heat the water must gain with <i>Q</i> = <i>mc</i>Δ<i>T</i>.
        "まず、<i>Q</i> = <i>mc</i>Δ<i>T</i> で、水が得なければならない熱を求めます。",
        // EN: The fuel must release more than this: divide by 0.450. Then use 1367 kJ per mole to find the moles of ethanol.
        "燃料はそれより多くの熱を放出しなければなりません。0.450 で割ります。次に 1 mol あたり 1367 kJ を使って、エタノールの物質量を求めます。",
      ],
      // EN: <div class="worked__math"><i>Q</i>(water) = 250 g × 4.18 <span class="unit">J g-1 K-1</span> × 40.0 K = 41 800 J = 41.8 kJ</div><div class="worked__math">heat released by the fuel = 41.8 kJ ÷ 0.450 = 92.89 kJ</div><div class="worked__math"><i>n</i>(ethanol) = 92.89 kJ ÷ 1367 <span class="unit">kJ mol-1</span> = 0.06795 mol</div><div class="worked__math"><i>m</i> = 0.06795 mol × 46.08 <span class="unit">g mol-1</span> = <strong>3.13 g</strong></div><p>If you forgot the efficiency you would get 1.41 g; multiplying by 0.450 instead of dividing gives 0.634 g. Less heat reaching the water means <em>more</em> fuel is needed.</p>
      solution: "<div class=\"worked__math\"><i>Q</i>(水) = 250 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 40.0 K = 41 800 J = 41.8 kJ</div><div class=\"worked__math\">燃料が放出する熱 = 41.8 kJ ÷ 0.450 = 92.89 kJ</div><div class=\"worked__math\"><i>n</i>(エタノール) = 92.89 kJ ÷ 1367 <span class=\"unit\">kJ mol-1</span> = 0.06795 mol</div><div class=\"worked__math\"><i>m</i> = 0.06795 mol × 46.08 <span class=\"unit\">g mol-1</span> = <strong>3.13 g</strong></div><p>効率を忘れると 1.41 g になります。割らずに 0.450 を掛けると 0.634 g になります。水に届く熱が少ないほど、<em>より多くの</em>燃料が必要です。</p>",
    },

    // ── r1-1-q038 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q038": {
      // EN: <p>25.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid is mixed with 35.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> sodium hydroxide. The corrected temperature rise is 5.6 K.</p><p>Calculate the enthalpy change of neutralization, in <span class="unit">kJ mol-1</span>. Assume density 1.00 <span class="unit">g cm-3</span> and <i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>.</p>
      stem: "<p>1.00 <span class=\"unit\">mol dm-3</span> の塩酸 25.0 <span class=\"unit\">cm3</span> と、1.00 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウム 35.0 <span class=\"unit\">cm3</span> を混ぜます。補正した温度上昇は 5.6 K です。</p><p>中和のエンタルピー変化を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。密度は 1.00 <span class=\"unit\">g cm-3</span>、<i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span> とします。</p>",
      hints: [
        // EN: The amounts of acid and alkali are not equal. Which one runs out first?
        "酸とアルカリの物質量は等しくありません。先になくなるのはどちらでしょうか。",
        // EN: Mass = total volume. <i>n</i> = amount of the limiting reactant, the acid.
        "質量 = 全体の体積。<i>n</i> = 制限反応物、つまり酸の物質量。",
      ],
      // EN: <div class="worked__math"><i>n</i>(HCl) = 0.0250 mol; <i>n</i>(NaOH) = 0.0350 mol; 1 : 1, so HCl is limiting and 0.0250 mol H<sub>2</sub>O forms</div><div class="worked__math"><i>Q</i> = 60.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 5.6 K = 1404 J = 1.404 kJ</div><div class="worked__math">Δ<i>H</i> = −1.404 kJ ÷ 0.0250 mol = <strong>−56.2 <span class="unit">kJ mol-1</span></strong></div><p>Dividing by the amount of NaOH (the excess) gives −40.1 <span class="unit">kJ mol-1</span>, which is wrong: only 0.0250 mol of reaction happened.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(HCl) = 0.0250 mol; <i>n</i>(NaOH) = 0.0350 mol; 1 : 1 なので、HCl が制限反応物で、0.0250 mol の H<sub>2</sub>O ができる</div><div class=\"worked__math\"><i>Q</i> = 60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 5.6 K = 1404 J = 1.404 kJ</div><div class=\"worked__math\">Δ<i>H</i> = −1.404 kJ ÷ 0.0250 mol = <strong>−56.2 <span class=\"unit\">kJ mol-1</span></strong></div><p>NaOH（過剰）の物質量で割ると −40.1 <span class=\"unit\">kJ mol-1</span> になりますが、これは間違いです。反応したのは 0.0250 mol だけだからです。</p>",
    },

    // ── r1-1-q039 · mcq · challenge · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q039": {
      // EN: <p>Experiment 1: 50 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid + 50 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali (reacting 1 : 1) gives a temperature rise Δ<i>T</i>.</p><p>Experiment 2: 100 <span class="unit">cm3</span> of the same acid + 50 <span class="unit">cm3</span> of the same alkali.</p><p>What is the temperature rise in experiment 2?</p>
      stem: "<p>実験 1：1.0 <span class=\"unit\">mol dm-3</span> の酸 50 <span class=\"unit\">cm3</span> と 1.0 <span class=\"unit\">mol dm-3</span> のアルカリ 50 <span class=\"unit\">cm3</span>（1 : 1 で反応）で、温度は Δ<i>T</i> 上がります。</p><p>実験 2：同じ酸 100 <span class=\"unit\">cm3</span> と、同じアルカリ 50 <span class=\"unit\">cm3</span>。</p><p>実験 2 での温度上昇はいくつですか。</p>",
      options: [
        // EN: Δ<i>T</i>
        "Δ<i>T</i>",
        // EN: ⅔Δ<i>T</i>
        "⅔Δ<i>T</i>",
        // EN: 1½Δ<i>T</i>
        "1½Δ<i>T</i>",
        // EN: 2Δ<i>T</i>
        "2Δ<i>T</i>",
      ],
      hints: [
        // EN: Which reactant is limiting in experiment 2? Does the heat released change?
        "実験 2 で制限反応物はどちらでしょうか。放出される熱は変わるでしょうか。",
        // EN: Compare the masses of solution: 100 g and 150 g.
        "溶液の質量を比べましょう：100 g と 150 g。",
      ],
      // EN: <p>The alkali is limiting in both, so the same 0.050 mol reacts and the same heat is released. In experiment 2 it is shared by 150 g instead of 100 g, so Δ<i>T</i> is 100/150 = ⅔ of the original.</p>
      solution: "<p>どちらの実験でもアルカリが制限反応物なので、同じ 0.050 mol が反応し、同じ熱が放出されます。実験 2 では、それを 100 g ではなく 150 g が分け合うので、Δ<i>T</i> は元の 100/150 = ⅔ になります。</p>",
      misconception: {
        // EN (option A): The amount reacting is the same, so the heat released is the same, but it now warms 150 g instead of 100 g.
        "0": "反応する物質量は同じなので、放出される熱も同じですが、今度は 100 g ではなく 150 g を温めることになります。",
        // EN (option C): The extra acid has nothing to react with: the alkali is limiting in both experiments. More acid does not release more heat.
        "2": "余分な酸は反応する相手がありません。どちらの実験でもアルカリが制限反応物です。酸を増やしても、放出される熱は増えません。",
        // EN (option D): Doubling the acid does not double the reaction, because the alkali runs out. It only adds mass to warm.
        "3": "アルカリがなくなるので、酸を 2 倍にしても反応は 2 倍になりません。温める質量が増えるだけです。",
      },
    },

    // ── r1-1-q040 · short · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q040": {
      // EN: <p>A student finds Δ<i>H</i> = −190 <span class="unit">kJ mol-1</span> for the reaction of excess zinc with copper(II) sulfate solution in an open beaker. A literature value is −218 <span class="unit">kJ mol-1</span> (given).</p><p>(a) Calculate the percentage error. (b) State whether the main error is random or systematic, with a reason. (c) Suggest one improvement.</p>
      stem: "<p>ある生徒が、過剰の亜鉛と硫酸銅(II) 水溶液を開いたビーカーの中で反応させ、Δ<i>H</i> = −190 <span class=\"unit\">kJ mol-1</span> を得ました。文献値は −218 <span class=\"unit\">kJ mol-1</span>（与えられた値）です。</p><p>(a) 百分率誤差を計算しなさい (calculate)。(b) 主な誤差が偶然誤差か系統誤差かを、理由とともに述べなさい (state)。(c) 改善を 1 つ提案しなさい (suggest)。</p>",
      hints: [
        // EN: % error = |experimental − literature| ÷ |literature| × 100.
        "誤差の百分率 = |実験値 − 文献値| ÷ |文献値| × 100。",
        // EN: Does heat loss make the answer too big sometimes and too small at other times?
        "熱の損失で、答えが大きくなりすぎるときと小さくなりすぎるときがあるでしょうか。",
      ],
      // EN: <div class="worked__math">% error = <span class="frac"><span>218 − 190</span><span>218</span></span> × 100 = 12.8 %</div><p>Heat loss always pushes the result the same way, so it is systematic. A random error would scatter results on both sides of the true value, and averaging repeats would reduce it.</p>
      solution: "<div class=\"worked__math\">誤差の百分率 = <span class=\"frac\"><span>218 − 190</span><span>218</span></span> × 100 = 12.8 %</div><p>熱の損失は結果をいつも同じ向きにずらすので、系統誤差です。偶然誤差なら、結果が真の値の両側にばらつき、くり返して平均すると小さくなります。</p>",
      // EN: <p>(a) % error = |−190 − (−218)| ÷ 218 × 100 = 12.8 % (13 %). (b) Systematic: heat loss to the surroundings always makes the measured temperature rise, and so |Δ<i>H</i>|, smaller, so repeating would not remove it. (c) Use an insulated (polystyrene) cup with a lid, and/or plot a temperature–time graph and extrapolate back to the time of mixing.</p>
      answer: "<p>(a) 誤差の百分率 = |−190 − (−218)| ÷ 218 × 100 = 12.8 %（13 %）。(b) 系統誤差：外界への熱の損失は、測定される温度上昇、したがって |Δ<i>H</i>| をいつも小さくするので、くり返しても取り除けない。(c) ふた付きの断熱した（発泡ポリスチレンの）カップを使う。または、温度−時間グラフを描いて、混ぜた時刻まで外挿する。</p>",
      markscheme: [
        // EN: (a) 12.8 % (accept 13 %).
        "(a) 12.8 %（13 % も可）。",
        // EN: (b) Systematic, because heat loss always acts in the same direction (the result is always too small in magnitude).
        "(b) 系統誤差。熱の損失はいつも同じ向きに働く（結果は、大きさがいつも小さくなる）ため。",
        // EN: (c) Insulated cup / lid / extrapolation of a temperature–time graph to the time of mixing. (Do not accept “repeat the experiment”.)
        "(c) 断熱カップ／ふた／温度−時間グラフを混ぜた時刻まで外挿する。（「実験をくり返す」は不可。）",
      ],
    },

    // ── r1-1-q041 · multi · challenge · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q041": {
      // EN: <p>A student burns a fuel in a spirit burner under a metal can of water. Select <strong>all</strong> the changes that would bring the measured enthalpy change of combustion closer to the literature value.</p>
      stem: "<p>ある生徒が、金属缶の水の下に置いたアルコールランプで燃料を燃やします。測定した燃焼のエンタルピー変化を文献値に近づける変更を、<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Surround the burner and can with a draught shield.
        "ランプと缶のまわりを風よけで囲む。",
        // EN: Stir the water during heating.
        "加熱中に水をかき混ぜる。",
        // EN: Raise the can higher above the flame.
        "缶を炎からより高い位置に上げる。",
        // EN: Use a thermometer that reads to 0.01 °C instead of 0.1 °C.
        "0.1 °C ではなく 0.01 °C まで読める温度計を使う。",
        // EN: Put a lid on the can.
        "缶にふたをする。",
      ],
      hints: [
        // EN: The main error is heat loss. Which changes reduce it or spread the heat through the water better?
        "主な誤差は熱の損失です。それを減らしたり、熱を水全体によく行きわたらせたりする変更はどれでしょうか。",
      ],
      // EN: <p>A draught shield and a lid reduce heat loss to the air. Stirring spreads the heat evenly so the thermometer reads the true average temperature of the water. A more precise thermometer improves precision, not accuracy, and a higher can loses more heat.</p>
      solution: "<p>風よけとふたは、空気への熱の損失を減らします。かき混ぜると熱が均一に行きわたり、温度計が水の本当の平均温度を示します。より精密な温度計は、正確さではなく精度（ばらつきの小ささ）を高めるだけで、缶を高くすると、失われる熱が増えます。</p>",
      misconception: {
        // EN (option C): Raising the can lets more of the hot gas escape around it, so even less heat reaches the water.
        "2": "缶を高くすると、熱い気体が缶のまわりからより多く逃げるので、水に届く熱はさらに減ります。",
        // EN (option D): A more precise thermometer reduces the random uncertainty in Δ<i>T</i>, but it does nothing about heat loss, which is the main (systematic) error.
        "3": "より精密な温度計は、Δ<i>T</i> の偶然の不確かさを減らしますが、主な（系統）誤差である熱の損失には何の効果もありません。",
      },
    },

    // ── r1-1-q042 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q042": {
      // EN: <p>The enthalpy change for dissolving ammonium nitrate, <span class="chem">NH4NO3</span> (<i>M</i> = 80.06 <span class="unit">g mol-1</span>), is +25.7 <span class="unit">kJ mol-1</span> (given).</p><p>6.00 g of ammonium nitrate is dissolved in 60.0 g of water at 21.0 °C in a perfectly insulated cup. Predict the final temperature, in °C. Use the mass of water as <i>m</i>.</p>
      stem: "<p>硝酸アンモニウム <span class=\"chem\">NH4NO3</span>（<i>M</i> = 80.06 <span class=\"unit\">g mol-1</span>）が溶けるときのエンタルピー変化は、+25.7 <span class=\"unit\">kJ mol-1</span>（与えられた値）です。</p><p>硝酸アンモニウム 6.00 g を、21.0 °C の水 60.0 g に、完全に断熱されたカップの中で溶かします。最終温度を °C で予測しなさい (predict)。<i>m</i> には水の質量を使うこと。</p>",
      hints: [
        // EN: Find <i>n</i>, then the energy absorbed by the dissolving: 25.7 kJ per mole.
        "<i>n</i> を求め、次に溶解で吸収されるエネルギーを求めます：1 mol あたり 25.7 kJ です。",
        // EN: That energy is taken from the water. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>), and the temperature goes down.
        "そのエネルギーは水から奪われます。Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) で、温度は下がります。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 6.00 ÷ 80.06 = 0.07494 mol</div><div class="worked__math">energy absorbed = 0.07494 mol × 25.7 <span class="unit">kJ mol-1</span> = 1.926 kJ = 1926 J</div><div class="worked__math">fall in temperature = <span class="frac"><span>1926 J</span><span>60.0 g × 4.18 <span class="unit">J g-1 K-1</span></span></span> = 7.68 K</div><div class="worked__math">final temperature = 21.0 − 7.68 = <strong>13.3 °C</strong></div><p>A positive Δ<i>H</i> means the water is cooled. If you added 7.68 you got the direction wrong.</p>
      solution: "<div class=\"worked__math\"><i>n</i> = 6.00 ÷ 80.06 = 0.07494 mol</div><div class=\"worked__math\">吸収されるエネルギー = 0.07494 mol × 25.7 <span class=\"unit\">kJ mol-1</span> = 1.926 kJ = 1926 J</div><div class=\"worked__math\">温度の低下 = <span class=\"frac\"><span>1926 J</span><span>60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span></span></span> = 7.68 K</div><div class=\"worked__math\">最終温度 = 21.0 − 7.68 = <strong>13.3 °C</strong></div><p>Δ<i>H</i> が正とは、水が冷えるということです。7.68 を足したなら、向きを間違えています。</p>",
    },

    // ── r1-1-q043 · numeric · challenge · SL · Reactivity 1.1.4 · 4 marks
    "r1-1-q043": {
      // EN: <p>5.00 g of ammonium chloride, <span class="chem">NH4Cl</span>, is added at 2.0 min to 50.0 g of water that has been steady at 22.0 °C. Readings:</p><div class="table-scroll"><table class="data"><caption>Temperature readings after adding the solid</caption><thead><tr><th scope="col" class="num">time / min</th><th scope="col" class="num">temperature / °C</th></tr></thead><tbody><tr><td class="num">3.0</td><td class="num">16.4</td></tr><tr><td class="num">4.0</td><td class="num">16.6</td></tr><tr><td class="num">5.0</td><td class="num">16.8</td></tr><tr><td class="num">6.0</td><td class="num">17.0</td></tr><tr><td class="num">7.0</td><td class="num">17.2</td></tr></tbody></table></div><p>By extrapolating to the time of mixing, calculate the enthalpy change of solution of ammonium chloride, in <span class="unit">kJ mol-1</span>. Use the mass of water as <i>m</i>. <i>A</i><sub>r</sub>: N = 14.01, H = 1.01, Cl = 35.45.</p>
      stem: "<p>塩化アンモニウム <span class=\"chem\">NH4Cl</span> 5.00 g を、22.0 °C で安定している水 50.0 g に 2.0 分に加えます。読み取り値は次のとおりです。</p><div class=\"table-scroll\"><table class=\"data\"><caption>固体を加えたあとの温度の読み取り値</caption><thead><tr><th scope=\"col\" class=\"num\">時間 / min</th><th scope=\"col\" class=\"num\">温度 / °C</th></tr></thead><tbody><tr><td class=\"num\">3.0</td><td class=\"num\">16.4</td></tr><tr><td class=\"num\">4.0</td><td class=\"num\">16.6</td></tr><tr><td class=\"num\">5.0</td><td class=\"num\">16.8</td></tr><tr><td class=\"num\">6.0</td><td class=\"num\">17.0</td></tr><tr><td class=\"num\">7.0</td><td class=\"num\">17.2</td></tr></tbody></table></div><p>混ぜた時刻まで外挿して、塩化アンモニウムの溶解のエンタルピー変化を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。<i>m</i> には水の質量を使うこと。<i>A</i><sub>r</sub>：N = 14.01、H = 1.01、Cl = 35.45。</p>",
      hints: [
        // EN: After the lowest point the solution warms by 0.2 °C per minute as it gains heat from the room. Extrapolate this line back to 2.0 min.
        "最低点のあと、溶液は室温から熱を得て、毎分 0.2 °C ずつ温まります。この直線を 2.0 分まで外挿しましょう。",
        // EN: At 2.0 min the line reads 16.2 °C, so Δ<i>T</i> = 16.2 − 22.0. Then <i>Q</i>, <i>n</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "2.0 分で直線は 16.2 °C を示すので、Δ<i>T</i> = 16.2 − 22.0。次に <i>Q</i>、<i>n</i>、Δ<i>H</i> = −<i>Q</i>/<i>n</i> を求めます。",
      ],
      // EN: <div class="worked__math">extrapolated temperature at 2.0 min = 16.4 − 0.2 = 16.2 °C</div><div class="worked__math">Δ<i>T</i> = 16.2 − 22.0 = −5.8 K</div><div class="worked__math"><i>Q</i> = 50.0 g × 4.18 <span class="unit">J g-1 K-1</span> × (−5.8 K) = −1212 J = −1.212 kJ</div><div class="worked__math"><i>M</i>(NH<sub>4</sub>Cl) = 14.01 + 4(1.01) + 35.45 = 53.50 <span class="unit">g mol-1</span>; <i>n</i> = 5.00 ÷ 53.50 = 0.09346 mol</div><div class="worked__math">Δ<i>H</i> = −(−1.212 kJ) ÷ 0.09346 mol = <strong>+13.0 <span class="unit">kJ mol-1</span></strong></div><p>Using the lowest reading only (Δ<i>T</i> = −5.6 K) gives +12.5 <span class="unit">kJ mol-1</span>. The extrapolation corrects for heat gained from the room while the solid was still dissolving.</p>
      solution: "<div class=\"worked__math\">2.0 分の外挿温度 = 16.4 − 0.2 = 16.2 °C</div><div class=\"worked__math\">Δ<i>T</i> = 16.2 − 22.0 = −5.8 K</div><div class=\"worked__math\"><i>Q</i> = 50.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × (−5.8 K) = −1212 J = −1.212 kJ</div><div class=\"worked__math\"><i>M</i>(NH<sub>4</sub>Cl) = 14.01 + 4(1.01) + 35.45 = 53.50 <span class=\"unit\">g mol-1</span>; <i>n</i> = 5.00 ÷ 53.50 = 0.09346 mol</div><div class=\"worked__math\">Δ<i>H</i> = −(−1.212 kJ) ÷ 0.09346 mol = <strong>+13.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>最低の読み取り値だけ (Δ<i>T</i> = −5.6 K) を使うと +12.5 <span class=\"unit\">kJ mol-1</span> になります。外挿は、固体がまだ溶けている間に室温から得た熱を補正します。</p>",
    },

  }
});
