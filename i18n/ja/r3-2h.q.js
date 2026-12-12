/* r3-2h — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-2h', {
  questions: {

    // ── r3-2h-q001 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q001": {
      // EN: <p>What is the standard electrode potential of the standard hydrogen electrode?</p>
      stem: "<p>標準水素電極の標準電極電位はいくつでしょうか。</p>",
      options: [
        // EN: +1.00 V, because the H<sup>+</sup> concentration is 1.00 <span class="unit">mol dm-3</span>
        "+1.00 V。H<sup>+</sup> の濃度が 1.00 <span class=\"unit\">mol dm-3</span> だから",
        // EN: +1.23 V
        "+1.23 V",
        // EN: It depends on the half-cell it is connected to.
        "つながれた半電池によって変わる。",
        // EN: 0.00 V, by convention
        "0.00 V。取り決めによる",
      ],
      hints: [
        // EN: The potential of a single half-cell cannot be measured, so one half-cell is chosen as the reference.
        "1 つの半電池だけの電位は測定できないので、1 つの半電池を基準に選びます。",
      ],
      // EN: <p>The standard hydrogen electrode is the reference half-cell. Its potential is set at 0.00 V by convention. Every other <i>E</i><sup>⦵</sup> value is measured relative to it.</p>
      solution: "<p>標準水素電極は、基準の半電池です。その電位は、取り決めにより 0.00 V と定められています。ほかのすべての <i>E</i><sup>⦵</sup> の値は、これを基準にして測定します。</p>",
      misconception: {
        // EN (option A): The 1.00 <span class="unit">mol dm-3</span> is a standard condition, not a voltage. The value of the reference is chosen, not measured.
        "0": "1.00 <span class=\"unit\">mol dm-3</span> は標準状態の条件であって、電圧ではありません。基準の値は、測定されたものではなく、決められたものです。",
        // EN (option B): +1.23 V is the value for the oxygen half-cell, O<sub>2</sub> / H<sub>2</sub>O. It is a different half-equation.
        "1": "+1.23 V は、酸素の半電池 O<sub>2</sub> / H<sub>2</sub>O の値です。別の半反応式です。",
        // EN (option C): The voltmeter reading depends on the other half-cell. The value given to the hydrogen electrode itself is fixed.
        "2": "電圧計の読みは、相手の半電池によって変わります。水素電極そのものに与えられた値は、固定です。",
      },
    },

    // ── r3-2h-q002 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q002": {
      // EN: <p>Which conditions are used for measuring standard electrode potentials?</p>
      stem: "<p>標準電極電位を測定するときの条件はどれでしょうか。</p>",
      options: [
        // EN: 273 K, 100 kPa, solutions of 1.00 <span class="unit">mol dm-3</span>
        "273 K、100 kPa、1.00 <span class=\"unit\">mol dm-3</span> の溶液",
        // EN: 298 K, 100 kPa, solutions of 0.100 <span class="unit">mol dm-3</span>
        "298 K、100 kPa、0.100 <span class=\"unit\">mol dm-3</span> の溶液",
        // EN: 298 K, any pressure, any concentration
        "298 K、任意の圧力、任意の濃度",
        // EN: 298 K, 100 kPa, solutions of 1.00 <span class="unit">mol dm-3</span>
        "298 K、100 kPa、1.00 <span class=\"unit\">mol dm-3</span> の溶液",
      ],
      hints: [
        // EN: They are the same standard conditions as for ΔH<sup>⦵</sup> and Δ<i>G</i><sup>⦵</sup>, plus a fixed concentration.
        "ΔH<sup>⦵</sup> や Δ<i>G</i><sup>⦵</sup> と同じ標準状態に、濃度の指定が加わったものです。",
      ],
      // EN: <p>Standard conditions: 298 K, 100 kPa (for any gas, such as H<sub>2</sub>) and 1.00 <span class="unit">mol dm-3</span> for the ions in solution.</p>
      solution: "<p>標準状態：298 K、100 kPa (H<sub>2</sub> のような気体について)、溶液中のイオンは 1.00 <span class=\"unit\">mol dm-3</span> です。</p>",
      misconception: {
        // EN (option A): 273 K is the temperature used for STP in gas calculations. Standard thermodynamic conditions use 298 K.
        "0": "273 K は、気体の計算での STP の温度です。熱力学の標準状態では 298 K を使います。",
        // EN (option B): Standard concentration is 1.00 <span class="unit">mol dm-3</span> for every ion in solution.
        "1": "標準濃度は、溶液中のどのイオンについても 1.00 <span class=\"unit\">mol dm-3</span> です。",
        // EN (option C): Electrode potentials change with concentration and gas pressure, so these must be fixed for the values to be comparable.
        "2": "電極電位は濃度や気体の圧力で変わるので、値をくらべられるようにするには、これらを決めておく必要があります。",
      },
    },

    // ── r3-2h-q003 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q003": {
      // EN: <p>Use these data booklet values.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr></tbody></table></div><p>Which species is the strongest oxidizing agent?</p>
      stem: "<p>次のデータブックレットの値を使いましょう。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr></tbody></table></div><p>最も強い酸化剤はどの化学種でしょうか。</p>",
      options: [
        // EN: <span class="chem">Zn^2+</span>
        "<span class=\"chem\">Zn^2+</span>",
        // EN: <span class="chem">Br2</span>
        "<span class=\"chem\">Br2</span>",
        // EN: <span class="chem">Cu^2+</span>
        "<span class=\"chem\">Cu^2+</span>",
        // EN: <span class="chem">Ag</span>
        "<span class=\"chem\">Ag</span>",
      ],
      hints: [
        // EN: Oxidizing agents are on the left of the half-equations.
        "酸化剤は、半反応式の左側にあります。",
        // EN: The more positive <i>E</i><sup>⦵</sup>, the more readily the left-hand species is reduced.
        "<i>E</i><sup>⦵</sup> がより正であるほど、左側の化学種は還元されやすくなります。",
      ],
      // EN: <p>Oxidizing agents are on the left. The most positive <i>E</i><sup>⦵</sup> is +1.07 V, so <span class="chem">Br2</span> is the most easily reduced: it is the strongest oxidizing agent.</p>
      solution: "<p>酸化剤は左側にあります。最も正の <i>E</i><sup>⦵</sup> は +1.07 V なので、<span class=\"chem\">Br2</span> が最も還元されやすく、最も強い酸化剤です。</p>",
      misconception: {
        // EN (option A): <span class="chem">Zn^2+</span> has the most negative value, so it is the <em>weakest</em> oxidizing agent here. A negative <i>E</i><sup>⦵</sup> means the oxidized form is hard to reduce.
        "0": "<span class=\"chem\">Zn^2+</span> は最も負の値をもつので、ここでは<em>最も弱い</em>酸化剤です。<i>E</i><sup>⦵</sup> が負なら、酸化型は還元されにくいということです。",
        // EN (option C): <span class="chem">Cu^2+</span> is an oxidizing agent, but its <i>E</i><sup>⦵</sup> is less positive than that of bromine.
        "2": "<span class=\"chem\">Cu^2+</span> は酸化剤ですが、<i>E</i><sup>⦵</sup> は臭素ほど正ではありません。",
        // EN (option D): <span class="chem">Ag</span> is on the right-hand side of its half-equation. It is a reducing agent, not an oxidizing agent.
        "3": "<span class=\"chem\">Ag</span> は半反応式の右側にあります。酸化剤ではなく、還元剤です。",
      },
    },

    // ── r3-2h-q004 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q004": {
      // EN: <p>Use these data booklet values.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Mg^2+ + 2e- <=> Mg</span></td><td class="num">−2.37</td></tr><tr><td><span class="chem">Fe^2+ + 2e- <=> Fe</span></td><td class="num">−0.45</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div><p>Which species is the strongest reducing agent?</p>
      stem: "<p>次のデータブックレットの値を使いましょう。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Mg^2+ + 2e- <=> Mg</span></td><td class=\"num\">−2.37</td></tr><tr><td><span class=\"chem\">Fe^2+ + 2e- <=> Fe</span></td><td class=\"num\">−0.45</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div><p>最も強い還元剤はどの化学種でしょうか。</p>",
      options: [
        // EN: <span class="chem">Mg^2+</span>
        "<span class=\"chem\">Mg^2+</span>",
        // EN: <span class="chem">Ag</span>
        "<span class=\"chem\">Ag</span>",
        // EN: <span class="chem">Ag^+</span>
        "<span class=\"chem\">Ag^+</span>",
        // EN: <span class="chem">Mg</span>
        "<span class=\"chem\">Mg</span>",
      ],
      hints: [
        // EN: Reducing agents are on the right of the half-equations.
        "還元剤は、半反応式の右側にあります。",
        // EN: The more negative <i>E</i><sup>⦵</sup>, the more readily the right-hand species gives away electrons.
        "<i>E</i><sup>⦵</sup> がより負であるほど、右側の化学種は電子を手放しやすくなります。",
      ],
      // EN: <p>Reducing agents are on the right. The most negative <i>E</i><sup>⦵</sup> is −2.37 V, so <span class="chem">Mg</span> loses electrons most readily: it is the strongest reducing agent.</p>
      solution: "<p>還元剤は右側にあります。最も負の <i>E</i><sup>⦵</sup> は −2.37 V なので、<span class=\"chem\">Mg</span> が最も電子を失いやすく、最も強い還元剤です。</p>",
      misconception: {
        // EN (option A): <span class="chem">Mg^2+</span> is on the left of its half-equation. It can only gain electrons, so it is an (extremely weak) oxidizing agent.
        "0": "<span class=\"chem\">Mg^2+</span> は半反応式の左側にあります。電子を受け取ることしかできないので、(きわめて弱い) 酸化剤です。",
        // EN (option B): Silver is the reduced form with the most positive <i>E</i><sup>⦵</sup>, so it is the weakest reducing agent of the three metals.
        "1": "銀は、最も正の <i>E</i><sup>⦵</sup> をもつ還元型で、3 つの金属のうち最も弱い還元剤です。",
        // EN (option C): <span class="chem">Ag^+</span> is the strongest oxidizing agent here, not a reducing agent.
        "2": "<span class=\"chem\">Ag^+</span> は、ここでは最も強い酸化剤であって、還元剤ではありません。",
      },
    },

    // ── r3-2h-q005 · numeric · exam · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q005": {
      // EN: <p>A nickel half-cell, <span class="chem">Ni^2+(aq) | Ni(s)</span>, is connected to a standard hydrogen electrode under standard conditions. The voltmeter reads 0.26 V, and the nickel electrode is the negative electrode.</p><p>Deduce the standard electrode potential of the nickel half-cell, in V.</p>
      stem: "<p>ニッケルの半電池 <span class=\"chem\">Ni^2+(aq) | Ni(s)</span> を、標準状態で標準水素電極につなぎます。電圧計は 0.26 V を示し、ニッケル電極は負極です。</p><p>ニッケルの半電池の標準電極電位を V で導きなさい (deduce)。</p>",
      hints: [
        // EN: The hydrogen electrode is 0.00 V, so the reading is the size of <i>E</i><sup>⦵</sup>.
        "水素電極は 0.00 V なので、読みが <i>E</i><sup>⦵</sup> の大きさです。",
        // EN: If the metal electrode is negative, electrons leave it: it is oxidized more readily than H<sub>2</sub>. What sign does that give?
        "金属電極が負なら、電子はそこから出ていきます。H<sub>2</sub> より酸化されやすいということです。それで符号はどうなるでしょうか。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = 0.26 V; the nickel electrode is negative, so it is the anode.</div><div class="worked__math"><i>E</i><sup>⦵</sup>(Ni<sup>2+</sup>/Ni) = 0.00 − 0.26 = <b>−0.26 V</b></div><p>A half-cell that is negative against the hydrogen electrode has a negative <i>E</i><sup>⦵</sup>.</p>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = 0.26 V；ニッケル電極は負極なので、アノードです。</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup>(Ni<sup>2+</sup>/Ni) = 0.00 − 0.26 = <b>−0.26 V</b></div><p>水素電極に対して負になる半電池は、負の <i>E</i><sup>⦵</sup> をもちます。</p>",
    },

    // ── r3-2h-q006 · order · exam · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q006": {
      // EN: <p>Use the data booklet values: <span class="chem">Zn^2+</span> −0.76 V, <span class="chem">Fe^2+</span> (to Fe) −0.45 V, <span class="chem">Cu^2+</span> +0.34 V, <span class="chem">Ag^+</span> +0.80 V, <span class="chem">Cl2</span> +1.36 V.</p><p>Put these species in order of strength as oxidizing agents, <strong>weakest first</strong>.</p>
      stem: "<p>データブックレットの値を使います：<span class=\"chem\">Zn^2+</span> −0.76 V、<span class=\"chem\">Fe^2+</span> (Fe になる) −0.45 V、<span class=\"chem\">Cu^2+</span> +0.34 V、<span class=\"chem\">Ag^+</span> +0.80 V、<span class=\"chem\">Cl2</span> +1.36 V。</p><p>これらの化学種を、酸化剤としての強さの順に、<strong>弱いものから</strong>並べなさい。</p>",
      options: [
        // EN: <span class="chem">Zn^2+</span>
        "<span class=\"chem\">Zn^2+</span>",
        // EN: <span class="chem">Fe^2+</span>
        "<span class=\"chem\">Fe^2+</span>",
        // EN: <span class="chem">Cu^2+</span>
        "<span class=\"chem\">Cu^2+</span>",
        // EN: <span class="chem">Ag^+</span>
        "<span class=\"chem\">Ag^+</span>",
        // EN: <span class="chem">Cl2</span>
        "<span class=\"chem\">Cl2</span>",
      ],
      hints: [
        // EN: All five are on the left of their half-equations, so all are oxidizing agents.
        "5 つとも半反応式の左側にあるので、どれも酸化剤です。",
        // EN: The more positive <i>E</i><sup>⦵</sup>, the stronger the oxidizing agent.
        "<i>E</i><sup>⦵</sup> がより正であるほど、強い酸化剤です。",
      ],
      // EN: <p>Order of <i>E</i><sup>⦵</sup> from most negative to most positive: <span class="chem">Zn^2+</span> (−0.76) &lt; <span class="chem">Fe^2+</span> (−0.45) &lt; <span class="chem">Cu^2+</span> (+0.34) &lt; <span class="chem">Ag^+</span> (+0.80) &lt; <span class="chem">Cl2</span> (+1.36).</p>
      solution: "<p><i>E</i><sup>⦵</sup> を最も負のものから最も正のものへ並べると：<span class=\"chem\">Zn^2+</span> (−0.76) &lt; <span class=\"chem\">Fe^2+</span> (−0.45) &lt; <span class=\"chem\">Cu^2+</span> (+0.34) &lt; <span class=\"chem\">Ag^+</span> (+0.80) &lt; <span class=\"chem\">Cl2</span> (+1.36)。</p>",
    },

    // ── r3-2h-q007 · short · exam · AHL · Reactivity 3.2.12 · 2 marks
    "r3-2h-q007": {
      // EN: <p>Explain why standard electrode potentials are measured against a standard hydrogen electrode, rather than measured for each half-cell on its own.</p>
      stem: "<p>標準電極電位を、半電池 1 つだけで測るのではなく、標準水素電極を基準にして測定する理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: What does a voltmeter actually measure?
        "電圧計が実際に測っているのは何でしょうか。",
        // EN: Why does every value need the same partner?
        "どの値にも、同じ相手が必要なのはなぜでしょうか。",
      ],
      // EN: <p>Only a difference in potential between two electrodes can be measured. Choosing one reference half-cell and calling it 0.00 V lets every other half-cell be given a value on the same scale.</p>
      solution: "<p>測定できるのは、2 つの電極の間の電位の差だけです。1 つの基準の半電池を選んで 0.00 V と決めれば、ほかのすべての半電池に、同じ尺度で値を与えられます。</p>",
      // EN: <p>A voltmeter can only measure a potential <em>difference</em>, which needs a complete circuit of two half-cells. The potential of one half-cell alone cannot be measured. So a reference half-cell, the standard hydrogen electrode, is given a potential of 0.00 V, and every other half-cell is measured against it under standard conditions.</p>
      answer: "<p>電圧計が測れるのは電位<em>差</em>だけで、そのためには 2 つの半電池による閉じた回路が必要です。1 つの半電池だけの電位は測定できません。そこで、基準の半電池である標準水素電極に 0.00 V の電位を与え、ほかのすべての半電池を、標準状態でこれを基準にして測定します。</p>",
      markscheme: [
        // EN: The potential of a single half-cell cannot be measured / only a potential difference between two half-cells can be measured.
        "1 つの半電池だけの電位は測定できない / 測定できるのは 2 つの半電池の間の電位差だけである。",
        // EN: The hydrogen electrode is a reference assigned 0.00 V, so all values are measured relative to it (and can be compared).
        "水素電極は 0.00 V を割り当てられた基準であり、すべての値はそれを基準にして測定される (そのため、値を比較できる)。",
      ],
    },

    // ── r3-2h-q008 · multi · exam · AHL · Reactivity 3.2.12 · 2 marks
    "r3-2h-q008": {
      // EN: <p>Half-cell X has a more positive standard electrode potential than half-cell Y. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>半電池 X は、半電池 Y より標準電極電位が正です。正しい記述はどれでしょうか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: The oxidized form in X is a stronger oxidizing agent than the oxidized form in Y.
        "X の酸化型は、Y の酸化型より強い酸化剤である。",
        // EN: The reduced form in X is a weaker reducing agent than the reduced form in Y.
        "X の還元型は、Y の還元型より弱い還元剤である。",
        // EN: In a cell made from X and Y, X is the positive electrode.
        "X と Y でつくった電池では、X が正極である。",
        // EN: The reaction at X is faster than the reaction at Y.
        "X での反応は、Y での反応より速い。",
        // EN: If the half-equation of X is doubled, its <i>E</i><sup>⦵</sup> is doubled.
        "X の半反応式を 2 倍にすると、その <i>E</i><sup>⦵</sup> も 2 倍になる。",
      ],
      hints: [
        // EN: A more positive <i>E</i><sup>⦵</sup> means the left-hand species is more easily reduced.
        "<i>E</i><sup>⦵</sup> がより正なら、左側の化学種は還元されやすくなります。",
        // EN: One of the wrong statements is about kinetics, the other about stoichiometry.
        "間違っている記述の 1 つは反応速度について、もう 1 つは量的関係についてです。",
      ],
      // EN: <p>More positive <i>E</i><sup>⦵</sup>: the oxidized form is more easily reduced (stronger oxidizing agent), so the reduced form gives up electrons less readily (weaker reducing agent). In a cell, reduction happens at X, the positive electrode. <i>E</i><sup>⦵</sup> says nothing about rate, and it is not multiplied by coefficients.</p>
      solution: "<p><i>E</i><sup>⦵</sup> がより正なら、酸化型は還元されやすく (強い酸化剤)、したがって還元型は電子を手放しにくい (弱い還元剤) ことになります。電池では、X で還元が起こり、X が正極です。<i>E</i><sup>⦵</sup> は反応の速さについては何も語らず、係数もかけません。</p>",
      misconception: {
        // EN (option D): <i>E</i><sup>⦵</sup> values tell you about the position of equilibrium and spontaneity. They say nothing about rate.
        "3": "<i>E</i><sup>⦵</sup> の値からわかるのは、平衡の位置と自発性です。速さについては何もわかりません。",
        // EN (option E): <i>E</i><sup>⦵</sup> does not depend on the amount: it is the same however the half-equation is multiplied.
        "4": "<i>E</i><sup>⦵</sup> は量に依存しません。半反応式を何倍にしても同じです。",
      },
    },

    // ── r3-2h-q009 · numeric · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q009": {
      // EN: <p>A voltaic cell is made from a zinc half-cell and a silver half-cell under standard conditions.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div><p>Calculate the standard cell potential, <i>E</i><sup>⦵</sup><sub>cell</sub>, in V.</p>
      stem: "<p>標準状態で、亜鉛の半電池と銀の半電池からガルバニ電池をつくります。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div><p>標準電池電位 <i>E</i><sup>⦵</sup><sub>cell</sub> を V で計算しなさい (calculate)。</p>",
      hints: [
        // EN: The half-cell with the more positive <i>E</i><sup>⦵</sup> is the cathode.
        "<i>E</i><sup>⦵</sup> がより正の半電池が、カソードです。",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode).
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(カソード) − <i>E</i><sup>⦵</sup>(アノード)。",
      ],
      // EN: <div class="worked__math">Cathode: Ag (+0.80 V). Anode: Zn (−0.76 V).</div><div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (−0.76) = <b>+1.56 V</b></div>
      solution: "<div class=\"worked__math\">カソード：Ag (+0.80 V)。アノード：Zn (−0.76 V)。</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (−0.76) = <b>+1.56 V</b></div>",
    },

    // ── r3-2h-q010 · mcq · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q010": {
      // EN: <p>A voltaic cell is made from a magnesium half-cell (<i>E</i><sup>⦵</sup> = −2.37 V) and a copper half-cell (<i>E</i><sup>⦵</sup> = +0.34 V). Which row is correct?</p>
      stem: "<p>マグネシウムの半電池 (<i>E</i><sup>⦵</sup> = −2.37 V) と銅の半電池 (<i>E</i><sup>⦵</sup> = +0.34 V) でガルバニ電池をつくります。正しい行はどれでしょうか。</p>",
      options: [
        // EN: Copper electrode: positive, cathode
        "銅電極：正極、カソード",
        // EN: Copper electrode: negative, anode
        "銅電極：負極、アノード",
        // EN: Magnesium electrode: positive, cathode
        "マグネシウム電極：正極、カソード",
        // EN: Magnesium electrode: positive, anode
        "マグネシウム電極：正極、アノード",
      ],
      hints: [
        // EN: The more positive <i>E</i><sup>⦵</sup> is reduced.
        "<i>E</i><sup>⦵</sup> がより正のほうが還元されます。",
        // EN: In a voltaic cell: cathode positive, anode negative.
        "ガルバニ電池では、カソードが正極、アノードが負極です。",
      ],
      // EN: <p><span class="chem">Cu^2+</span> has the more positive <i>E</i><sup>⦵</sup>, so it is reduced at the copper electrode. Reduction happens at the cathode, which is the positive electrode of a voltaic cell. Magnesium is oxidized at the negative anode.</p>
      solution: "<p><span class=\"chem\">Cu^2+</span> のほうが <i>E</i><sup>⦵</sup> が正なので、銅電極で還元されます。還元はカソードで起こり、これはガルバニ電池の正極です。マグネシウムは、負極のアノードで酸化されます。</p>",
      misconception: {
        // EN (option B): Copper has the more positive <i>E</i><sup>⦵</sup>, so <span class="chem">Cu^2+</span> is reduced there. Reduction happens at the cathode.
        "1": "銅のほうが <i>E</i><sup>⦵</sup> が正なので、そこで <span class=\"chem\">Cu^2+</span> が還元されます。還元はカソードで起こります。",
        // EN (option C): Magnesium has the more negative <i>E</i><sup>⦵</sup>, so it is oxidized. Oxidation happens at the anode.
        "2": "マグネシウムのほうが <i>E</i><sup>⦵</sup> が負なので、酸化されます。酸化はアノードで起こります。",
        // EN (option D): In a voltaic cell the anode is the negative electrode. (In an electrolytic cell it is positive.)
        "3": "ガルバニ電池では、アノードは負極です。(電解槽では正極です。)",
      },
    },

    // ── r3-2h-q011 · mcq · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q011": {
      // EN: <p>In a voltaic cell made from a lead half-cell (<i>E</i><sup>⦵</sup> = −0.13 V) and a silver half-cell (<i>E</i><sup>⦵</sup> = +0.80 V), how do electrons move?</p>
      stem: "<p>鉛の半電池 (<i>E</i><sup>⦵</sup> = −0.13 V) と銀の半電池 (<i>E</i><sup>⦵</sup> = +0.80 V) でつくったガルバニ電池で、電子はどのように動くでしょうか。</p>",
      options: [
        // EN: From silver to lead, through the external wire
        "銀から鉛へ、外部の導線を通って",
        // EN: From lead to silver, through the external wire
        "鉛から銀へ、外部の導線を通って",
        // EN: From lead to silver, through the salt bridge
        "鉛から銀へ、塩橋を通って",
        // EN: From silver to lead, through the salt bridge
        "銀から鉛へ、塩橋を通って",
      ],
      hints: [
        // EN: Which metal is oxidized? It gives away the electrons.
        "どちらの金属が酸化されるでしょうか。それが電子を出します。",
        // EN: What carries the current in the salt bridge?
        "塩橋の中で電流を運ぶのは何でしょうか。",
      ],
      // EN: <p>Lead (−0.13 V) is oxidized: <span class="chem">Pb -> Pb^2+ + 2e-</span>. The electrons travel through the external wire to the silver electrode, where <span class="chem">Ag^+</span> is reduced. Ions, not electrons, move through the salt bridge.</p>
      solution: "<p>鉛 (−0.13 V) が酸化されます：<span class=\"chem\">Pb -> Pb^2+ + 2e-</span>。電子は外部の導線を通って銀電極へ行き、そこで <span class=\"chem\">Ag^+</span> が還元されます。塩橋の中を動くのは、電子ではなくイオンです。</p>",
      misconception: {
        // EN (option A): Electrons leave the anode, where oxidation happens. Lead has the more negative <i>E</i><sup>⦵</sup>, so lead is the anode.
        "0": "電子は、酸化が起こるアノードから出ていきます。鉛のほうが <i>E</i><sup>⦵</sup> が負なので、鉛がアノードです。",
        // EN (option C): Electrons never travel through the salt bridge. Ions move in the salt bridge; electrons move in the wire.
        "2": "電子が塩橋を通ることはありません。塩橋の中を動くのはイオンで、電子が動くのは導線です。",
        // EN (option D): Electrons do not move through the salt bridge, and they flow from the anode (lead), not from silver.
        "3": "電子は塩橋を通りません。また、電子は銀からではなく、アノード (鉛) から流れます。",
      },
    },

    // ── r3-2h-q012 · mcq · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q012": {
      // EN: <p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub> for this reaction under standard conditions.</p><p><span class="chem">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Al^3+ + 3e- <=> Al</span></td><td class="num">−1.66</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div>
      stem: "<p>この反応の <i>E</i><sup>⦵</sup><sub>cell</sub> を、標準状態で計算しなさい (calculate)。</p><p><span class=\"chem\">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Al^3+ + 3e- <=> Al</span></td><td class=\"num\">−1.66</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div>",
      options: [
        // EN: −0.86 V
        "−0.86 V",
        // EN: +0.86 V
        "+0.86 V",
        // EN: +2.46 V
        "+2.46 V",
        // EN: +4.06 V
        "+4.06 V",
      ],
      hints: [
        // EN: Silver ions are reduced (cathode); aluminium is oxidized (anode).
        "銀イオンは還元され (カソード)、アルミニウムは酸化されます (アノード)。",
        // EN: Do not multiply by 3.
        "3 倍してはいけません。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode)</div><div class="worked__math">= +0.80 − (−1.66) = <b>+2.46 V</b></div><p>The coefficient 3 balances the electrons. It does not change <i>E</i><sup>⦵</sup>.</p>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(カソード) − <i>E</i><sup>⦵</sup>(アノード)</div><div class=\"worked__math\">= +0.80 − (−1.66) = <b>+2.46 V</b></div><p>係数の 3 は、電子の数をそろえるためのものです。<i>E</i><sup>⦵</sup> は変わりません。</p>",
      misconception: {
        // EN (option A): This adds the two values as written: +0.80 + (−1.66). Subtract the anode value from the cathode value instead.
        "0": "書かれた 2 つの値をそのまま足しています：+0.80 + (−1.66)。カソードの値からアノードの値を引きましょう。",
        // EN (option B): The sign of the aluminium value has been lost. +0.80 − (−1.66) is +0.80 + 1.66.
        "1": "アルミニウムの値の符号が落ちています。+0.80 − (−1.66) は +0.80 + 1.66 です。",
        // EN (option D): This multiplies the silver value by 3. <i>E</i><sup>⦵</sup> values are never multiplied by the coefficients.
        "3": "銀の値を 3 倍しています。<i>E</i><sup>⦵</sup> の値に、反応式の係数をかけてはいけません。",
      },
    },

    // ── r3-2h-q013 · mcq · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q013": {
      // EN: <p>Use the data booklet values below. Which reaction is spontaneous under standard conditions?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">2H^+ + 2e- <=> H2</span></td><td class="num">0.00</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div>
      stem: "<p>下のデータブックレットの値を使いましょう。標準状態で自発的に起こる反応はどれでしょうか。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">2H^+ + 2e- <=> H2</span></td><td class=\"num\">0.00</td></tr><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div>",
      options: [
        // EN: <span class="chem">Br2 + 2I^- -> 2Br^- + I2</span>
        "<span class=\"chem\">Br2 + 2I^- -> 2Br^- + I2</span>",
        // EN: <span class="chem">I2 + 2Cl^- -> 2I^- + Cl2</span>
        "<span class=\"chem\">I2 + 2Cl^- -> 2I^- + Cl2</span>",
        // EN: <span class="chem">Cu + 2H^+ -> Cu^2+ + H2</span>
        "<span class=\"chem\">Cu + 2H^+ -> Cu^2+ + H2</span>",
        // EN: <span class="chem">I2 + 2Br^- -> 2I^- + Br2</span>
        "<span class=\"chem\">I2 + 2Br^- -> 2I^- + Br2</span>",
      ],
      hints: [
        // EN: For each equation, find the species that is reduced and the species that is oxidized.
        "それぞれの式で、還元される化学種と酸化される化学種を見つけましょう。",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(species reduced) − <i>E</i><sup>⦵</sup>(species oxidized). Spontaneous if positive.
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(還元される化学種) − <i>E</i><sup>⦵</sup>(酸化される化学種)。正なら自発的です。",
      ],
      // EN: <div class="worked__math">Br<sub>2</sub> is reduced (+1.07 V); I<sup>−</sup> is oxidized (+0.54 V).</div><div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.07 − (+0.54) = +0.53 V, positive, so spontaneous.</div><p>The other three all give a negative <i>E</i><sup>⦵</sup><sub>cell</sub>.</p>
      solution: "<div class=\"worked__math\">Br<sub>2</sub> は還元され (+1.07 V)、I<sup>−</sup> は酸化されます (+0.54 V)。</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.07 − (+0.54) = +0.53 V。正なので自発的です。</div><p>ほかの 3 つは、どれも <i>E</i><sup>⦵</sup><sub>cell</sub> が負になります。</p>",
      misconception: {
        // EN (option B): Here <span class="chem">I2</span> would oxidize <span class="chem">Cl^-</span>. <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.36) = −0.82 V, so it does not happen. The reverse is spontaneous.
        "1": "この反応では、<span class=\"chem\">I2</span> が <span class=\"chem\">Cl^-</span> を酸化することになります。<i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.36) = −0.82 V なので、起こりません。逆の反応が自発的です。",
        // EN (option C): Here <span class="chem">H^+</span> would oxidize copper. <i>E</i><sup>⦵</sup><sub>cell</sub> = 0.00 − (+0.34) = −0.34 V. Copper does not react with dilute acids.
        "2": "この反応では、<span class=\"chem\">H^+</span> が銅を酸化することになります。<i>E</i><sup>⦵</sup><sub>cell</sub> = 0.00 − (+0.34) = −0.34 V です。銅はうすい酸と反応しません。",
        // EN (option D): Here <span class="chem">I2</span> would oxidize <span class="chem">Br^-</span>. <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.07) = −0.53 V, so it is not spontaneous.
        "3": "この反応では、<span class=\"chem\">I2</span> が <span class=\"chem\">Br^-</span> を酸化することになります。<i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.07) = −0.53 V なので、自発的ではありません。",
      },
    },

    // ── r3-2h-q014 · numeric · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q014": {
      // EN: <p>Chlorine oxidizes iron(II) ions:</p><p><span class="chem">Cl2(aq) + 2Fe^2+(aq) -> 2Cl^-(aq) + 2Fe^3+(aq)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div><p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub> for this reaction, in V.</p>
      stem: "<p>塩素は鉄(II)イオンを酸化します。</p><p><span class=\"chem\">Cl2(aq) + 2Fe^2+(aq) -> 2Cl^-(aq) + 2Fe^3+(aq)</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span></td><td class=\"num\">+0.77</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div><p>この反応の <i>E</i><sup>⦵</sup><sub>cell</sub> を V で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Chlorine is reduced. Which half-equation is reversed?
        "塩素は還元されます。逆向きになる半反応式はどちらでしょうか。",
        // EN: Do not multiply the iron value by 2.
        "鉄の値を 2 倍してはいけません。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(Cl<sub>2</sub>/Cl<sup>−</sup>) − <i>E</i><sup>⦵</sup>(Fe<sup>3+</sup>/Fe<sup>2+</sup>)</div><div class="worked__math">= +1.36 − (+0.77) = <b>+0.59 V</b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(Cl<sub>2</sub>/Cl<sup>−</sup>) − <i>E</i><sup>⦵</sup>(Fe<sup>3+</sup>/Fe<sup>2+</sup>)</div><div class=\"worked__math\">= +1.36 − (+0.77) = <b>+0.59 V</b></div>",
    },

    // ── r3-2h-q015 · short · exam · AHL · Reactivity 3.2.13 · 3 marks
    "r3-2h-q015": {
      // EN: <p>A student wants to know whether acidified potassium manganate(VII) can oxidize chloride ions to chlorine under standard conditions.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr><tr><td><span class="chem">MnO4^- + 8H^+ + 5e- <=> Mn^2+ + 4H2O</span></td><td class="num">+1.51</td></tr></tbody></table></div><p>Deduce whether the reaction is spontaneous. Include the overall equation and <i>E</i><sup>⦵</sup><sub>cell</sub>.</p>
      stem: "<p>ある生徒は、標準状態で、酸性にした過マンガン酸カリウム (マンガン(VII)酸カリウム) が塩化物イオンを酸化して塩素にできるかどうかを知りたいと思っています。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr><tr><td><span class=\"chem\">MnO4^- + 8H^+ + 5e- <=> Mn^2+ + 4H2O</span></td><td class=\"num\">+1.51</td></tr></tbody></table></div><p>反応が自発的かどうかを導きなさい (deduce)。全体の反応式と <i>E</i><sup>⦵</sup><sub>cell</sub> を含めること。</p>",
      hints: [
        // EN: Manganate(VII) has the more positive <i>E</i><sup>⦵</sup>, so it is the one that is reduced.
        "マンガン(VII)酸イオンのほうが <i>E</i><sup>⦵</sup> が正なので、還元されるのはこちらです。",
        // EN: To balance: the manganese half-equation uses 5 electrons, the chlorine one 2. Find the lowest common multiple.
        "つり合わせるには：マンガンの半反応式では電子が 5 個、塩素の半反応式では 2 個です。最小公倍数を見つけましょう。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V → spontaneous</div><div class="worked__math">×2: <span class="chem">2MnO4^- + 16H^+ + 10e- -> 2Mn^2+ + 8H2O</span></div><div class="worked__math">×5: <span class="chem">10Cl^- -> 5Cl2 + 10e-</span></div><div class="worked__math"><span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V → 自発的</div><div class=\"worked__math\">×2：<span class=\"chem\">2MnO4^- + 16H^+ + 10e- -> 2Mn^2+ + 8H2O</span></div><div class=\"worked__math\">×5：<span class=\"chem\">10Cl^- -> 5Cl2 + 10e-</span></div><div class=\"worked__math\"><span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></div>",
      // EN: <p><span class="chem">MnO4^-</span> is reduced and <span class="chem">Cl^-</span> is oxidized. <i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V. This is positive, so the reaction is spontaneous under standard conditions.</p><p><span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></p>
      answer: "<p><span class=\"chem\">MnO4^-</span> は還元され、<span class=\"chem\">Cl^-</span> は酸化されます。<i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V です。これは正なので、標準状態で反応は自発的です。</p><p><span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></p>",
      markscheme: [
        // EN: <span class="chem">MnO4^-</span> is reduced / is the oxidizing agent AND <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.15 V.
        "<span class=\"chem\">MnO4^-</span> が還元される / 酸化剤である、かつ <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.15 V。",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> is positive, so the reaction is spontaneous (under standard conditions).
        "<i>E</i><sup>⦵</sup><sub>cell</sub> が正なので、反応は (標準状態で) 自発的である。",
        // EN: Balanced equation: <span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span>.
        "つり合った反応式：<span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span>。",
      ],
    },

    // ── r3-2h-q016 · numeric · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q016": {
      // EN: <p>A half-cell of an unknown metal M in a 1.00 <span class="unit">mol dm-3</span> solution of <span class="chem">M^2+</span> is connected to a standard copper half-cell (<i>E</i><sup>⦵</sup> = +0.34 V). The cell potential is 1.52 V, and the copper electrode is positive.</p><p>Determine the standard electrode potential of the <span class="chem">M^2+</span> / M half-cell, in V.</p>
      stem: "<p>未知の金属 M の半電池 (<span class=\"chem\">M^2+</span> の 1.00 <span class=\"unit\">mol dm-3</span> 溶液に入れたもの) を、標準の銅の半電池 (<i>E</i><sup>⦵</sup> = +0.34 V) につなぎます。電池電位は 1.52 V で、銅電極は正極です。</p><p><span class=\"chem\">M^2+</span> / M の半電池の標準電極電位を V で求めなさい (determine)。</p>",
      hints: [
        // EN: Copper is the cathode, so M is the anode.
        "銅はカソードなので、M はアノードです。",
        // EN: Rearrange <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode).
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(カソード) − <i>E</i><sup>⦵</sup>(アノード) を変形しましょう。",
      ],
      // EN: <div class="worked__math">1.52 = +0.34 − <i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M)</div><div class="worked__math"><i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M) = 0.34 − 1.52 = <b>−1.18 V</b></div><p>This matches manganese in the data booklet.</p>
      solution: "<div class=\"worked__math\">1.52 = +0.34 − <i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M)</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M) = 0.34 − 1.52 = <b>−1.18 V</b></div><p>これは、データブックレットのマンガンの値と一致します。</p>",
    },

    // ── r3-2h-q017 · multi · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q017": {
      // EN: <p>Use the data booklet values below.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Fe^2+ + 2e- <=> Fe</span></td><td class="num">−0.45</td></tr><tr><td><span class="chem">Ni^2+ + 2e- <=> Ni</span></td><td class="num">−0.26</td></tr><tr><td><span class="chem">2H^+ + 2e- <=> H2</span></td><td class="num">0.00</td></tr><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr></tbody></table></div><p>Which species can reduce <span class="chem">I2</span> to <span class="chem">I^-</span> but <strong>cannot</strong> reduce <span class="chem">Fe^2+</span> to <span class="chem">Fe</span>, under standard conditions? Select <strong>all</strong> that apply.</p>
      stem: "<p>下のデータブックレットの値を使いましょう。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Fe^2+ + 2e- <=> Fe</span></td><td class=\"num\">−0.45</td></tr><tr><td><span class=\"chem\">Ni^2+ + 2e- <=> Ni</span></td><td class=\"num\">−0.26</td></tr><tr><td><span class=\"chem\">2H^+ + 2e- <=> H2</span></td><td class=\"num\">0.00</td></tr><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span></td><td class=\"num\">+0.77</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr></tbody></table></div><p>標準状態で、<span class=\"chem\">I2</span> を <span class=\"chem\">I^-</span> に還元できるが、<span class=\"chem\">Fe^2+</span> を <span class=\"chem\">Fe</span> に還元<strong>できない</strong>化学種はどれでしょうか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: <span class="chem">Zn</span>
        "<span class=\"chem\">Zn</span>",
        // EN: <span class="chem">Ni</span>
        "<span class=\"chem\">Ni</span>",
        // EN: <span class="chem">H2</span>
        "<span class=\"chem\">H2</span>",
        // EN: <span class="chem">Cu</span>
        "<span class=\"chem\">Cu</span>",
        // EN: <span class="chem">Fe^2+</span>
        "<span class=\"chem\">Fe^2+</span>",
        // EN: <span class="chem">Br^-</span>
        "<span class=\"chem\">Br^-</span>",
      ],
      hints: [
        // EN: To reduce <span class="chem">I2</span>, the reducing agent's half-equation must have <i>E</i><sup>⦵</sup> less positive than +0.54 V.
        "<span class=\"chem\">I2</span> を還元するには、還元剤の半反応式の <i>E</i><sup>⦵</sup> が +0.54 V より正でないことが必要です。",
        // EN: To be unable to reduce <span class="chem">Fe^2+</span>, its <i>E</i><sup>⦵</sup> must be more positive than −0.45 V.
        "<span class=\"chem\">Fe^2+</span> を還元できないためには、その <i>E</i><sup>⦵</sup> が −0.45 V より正であることが必要です。",
      ],
      // EN: <p>The reducing agent must come from a half-equation with <i>E</i><sup>⦵</sup> between −0.45 V and +0.54 V. These are Ni (−0.26 V), H<sub>2</sub> (0.00 V) and Cu (+0.34 V). Zn is too strong; <span class="chem">Fe^2+</span> and <span class="chem">Br^-</span> are too weak.</p>
      solution: "<p>還元剤は、<i>E</i><sup>⦵</sup> が −0.45 V と +0.54 V の間にある半反応式のものでなければなりません。Ni (−0.26 V)、H<sub>2</sub> (0.00 V)、Cu (+0.34 V) がそうです。Zn は強すぎます。<span class=\"chem\">Fe^2+</span> と <span class=\"chem\">Br^-</span> は弱すぎます。</p>",
      misconception: {
        // EN (option A): Zinc (−0.76 V) is below iron on the ladder, so it is a strong enough reducing agent to reduce <span class="chem">Fe^2+</span> as well.
        "0": "亜鉛 (−0.76 V) ははしご図で鉄より下にあるので、<span class=\"chem\">Fe^2+</span> も還元できるほど強い還元剤です。",
        // EN (option E): <span class="chem">Fe^2+</span> as a reducing agent belongs to the +0.77 V half-equation. That is above iodine, so it cannot reduce <span class="chem">I2</span>.
        "4": "還元剤としての <span class=\"chem\">Fe^2+</span> は、+0.77 V の半反応式のものです。それはヨウ素より上にあるので、<span class=\"chem\">I2</span> を還元できません。",
        // EN (option F): <span class="chem">Br^-</span> belongs to the +1.07 V half-equation, above iodine, so it cannot reduce <span class="chem">I2</span>.
        "5": "<span class=\"chem\">Br^-</span> は +1.07 V の半反応式のもので、ヨウ素より上にあるので、<span class=\"chem\">I2</span> を還元できません。",
      },
    },

    // ── r3-2h-q018 · short · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q018": {
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> for the reaction between magnesium and water is large and positive. Yet a piece of magnesium ribbon in cold water shows almost no visible reaction.</p><p>Suggest two reasons why a positive <i>E</i><sup>⦵</sup><sub>cell</sub> does not guarantee that a reaction will be seen.</p>
      stem: "<p>マグネシウムと水の反応の <i>E</i><sup>⦵</sup><sub>cell</sub> は、大きな正の値です。それでも、冷たい水の中のマグネシウムリボンには、目に見える反応がほとんど見られません。</p><p><i>E</i><sup>⦵</sup><sub>cell</sub> が正でも、反応が見られるとは限らない理由を 2 つ提案しなさい (suggest)。</p>",
      hints: [
        // EN: Think about kinetics (Reactivity 2.2).
        "反応速度 (Reactivity 2.2) を考えましょう。",
        // EN: What conditions does a "standard" value assume?
        "「標準」の値は、どんな条件を前提にしているでしょうか。",
      ],
      // EN: <p>Spontaneous does not mean fast. A high activation energy or a protective surface layer can make a favourable reaction too slow to see. And <i>E</i><sup>⦵</sup><sub>cell</sub> is calculated for standard conditions, which may not apply.</p>
      solution: "<p>自発的だということは、速いということではありません。活性化エネルギーが高かったり、表面に保護する層があったりすると、有利な反応でも、遅すぎて目に見えないことがあります。また、<i>E</i><sup>⦵</sup><sub>cell</sub> は標準状態について計算された値で、実際の条件には当てはまらないことがあります。</p>",
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> shows that a reaction is thermodynamically favourable, but says nothing about its rate: the activation energy may be high, so the reaction is very slow (here a surface oxide layer also protects the metal). Also, <i>E</i><sup>⦵</sup><sub>cell</sub> applies to standard conditions; real concentrations, pressures or temperature may differ.</p>
      answer: "<p><i>E</i><sup>⦵</sup><sub>cell</sub> は、反応が熱力学的に有利であることを示しますが、速さについては何も語りません。活性化エネルギーが高くて、反応がとても遅いのかもしれません (ここでは、表面の酸化物の層も金属を守っています)。また、<i>E</i><sup>⦵</sup><sub>cell</sub> は標準状態に当てはまる値で、実際の濃度、圧力、温度は違うかもしれません。</p>",
      markscheme: [
        // EN: <i>E</i><sup>⦵</sup> / <i>E</i><sup>⦵</sup><sub>cell</sub> gives no information about rate / the activation energy may be high / the reaction may be very slow (accept: a protective oxide layer).
        "<i>E</i><sup>⦵</sup> / <i>E</i><sup>⦵</sup><sub>cell</sub> は速さについての情報を与えない / 活性化エネルギーが高いのかもしれない / 反応がとても遅いのかもしれない (酸化物の保護層でも可)。",
        // EN: Conditions are not standard (concentration, pressure or temperature differ from standard values).
        "条件が標準状態ではない (濃度、圧力、温度が標準の値と違う)。",
      ],
    },

    // ── r3-2h-q019 · mcq · foundation · AHL · Reactivity 3.2.14 · 1 mark
    "r3-2h-q019": {
      // EN: <p>A redox reaction has a positive <i>E</i><sup>⦵</sup><sub>cell</sub>. What can be deduced about Δ<i>G</i><sup>⦵</sup> for the reaction?</p>
      stem: "<p>ある酸化還元反応の <i>E</i><sup>⦵</sup><sub>cell</sub> が正です。この反応の Δ<i>G</i><sup>⦵</sup> について、何が導けるでしょうか。</p>",
      options: [
        // EN: Δ<i>G</i><sup>⦵</sup> is positive, so the reaction is spontaneous.
        "Δ<i>G</i><sup>⦵</sup> は正なので、反応は自発的である。",
        // EN: Δ<i>G</i><sup>⦵</sup> is negative, so the reaction is spontaneous.
        "Δ<i>G</i><sup>⦵</sup> は負なので、反応は自発的である。",
        // EN: Δ<i>G</i><sup>⦵</sup> is positive, so the reaction is not spontaneous.
        "Δ<i>G</i><sup>⦵</sup> は正なので、反応は自発的でない。",
        // EN: Δ<i>G</i><sup>⦵</sup> is zero.
        "Δ<i>G</i><sup>⦵</sup> は 0 である。",
      ],
      hints: [
        // EN: Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. <i>n</i> and <i>F</i> are always positive.
        "Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> です。<i>n</i> と <i>F</i> は、いつも正です。",
      ],
      // EN: <p>Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. With <i>n</i> and <i>F</i> positive, a positive <i>E</i><sup>⦵</sup><sub>cell</sub> gives a negative Δ<i>G</i><sup>⦵</sup>: the reaction is spontaneous.</p>
      solution: "<p>Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> です。<i>n</i> と <i>F</i> が正なので、<i>E</i><sup>⦵</sup><sub>cell</sub> が正なら Δ<i>G</i><sup>⦵</sup> は負になり、反応は自発的です。</p>",
      misconception: {
        // EN (option A): A spontaneous reaction has a negative Δ<i>G</i><sup>⦵</sup> (Reactivity 1.4). The two signs are linked by the minus sign in Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>.
        "0": "自発的な反応では、Δ<i>G</i><sup>⦵</sup> は負です (Reactivity 1.4)。2 つの符号は、Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> のマイナス符号で結ばれています。",
        // EN (option C): Because of the minus sign in Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>, a positive <i>E</i><sup>⦵</sup><sub>cell</sub> gives a negative Δ<i>G</i><sup>⦵</sup>.
        "2": "Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> のマイナス符号があるので、<i>E</i><sup>⦵</sup><sub>cell</sub> が正なら Δ<i>G</i><sup>⦵</sup> は負になります。",
        // EN (option D): Δ<i>G</i><sup>⦵</sup> is zero only when <i>E</i><sup>⦵</sup><sub>cell</sub> is zero.
        "3": "Δ<i>G</i><sup>⦵</sup> が 0 になるのは、<i>E</i><sup>⦵</sup><sub>cell</sub> が 0 のときだけです。",
      },
    },

    // ── r3-2h-q020 · numeric · foundation · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q020": {
      // EN: <p>For the reaction <span class="chem">Mg(s) + Cu^2+(aq) -> Mg^2+(aq) + Cu(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +2.71 V.</p><p>Calculate Δ<i>G</i><sup>⦵</sup>, in <span class="unit">kJ mol-1</span>. Use <i>F</i> = 9.65 × 10<sup>4</sup> <span class="unit">C mol-1</span>.</p>
      stem: "<p>反応 <span class=\"chem\">Mg(s) + Cu^2+(aq) -> Mg^2+(aq) + Cu(s)</span> では、<i>E</i><sup>⦵</sup><sub>cell</sub> = +2.71 V です。</p><p>Δ<i>G</i><sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。<i>F</i> = 9.65 × 10<sup>4</sup> <span class=\"unit\">C mol-1</span> を使うこと。</p>",
      hints: [
        // EN: How many electrons are transferred in the equation as written?
        "書かれたとおりの反応式で、電子はいくつ移動するでしょうか。",
        // EN: Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> gives J mol<sup>−1</sup>. Divide by 1000 for kJ.
        "Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> からは J mol<sup>−1</sup> で答えが出ます。kJ にするには 1000 で割ります。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 2 (each Mg gives two electrons to one Cu<sup>2+</sup>)</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 2.71 = −523 030 J mol<sup>−1</sup></div><div class="worked__math">= <b>−523 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 2 (Mg 1 個が、Cu<sup>2+</sup> 1 個に電子を 2 個渡す)</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 2.71 = −523 030 J mol<sup>−1</sup></div><div class=\"worked__math\">= <b>−523 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r3-2h-q021 · numeric · exam · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q021": {
      // EN: <p>Chlorine reacts with bromide ions: <span class="chem">Cl2 + 2Br^- -> 2Cl^- + Br2</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div><p>Calculate Δ<i>G</i><sup>⦵</sup> for this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>塩素は臭化物イオンと反応します：<span class=\"chem\">Cl2 + 2Br^- -> 2Cl^- + Br2</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div><p>この反応の Δ<i>G</i><sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − (+1.07). Then find <i>n</i> from the equation.
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − (+1.07)。そのあと、反応式から <i>n</i> を求めます。",
        // EN: Two electrons pass from 2Br<sup>−</sup> to Cl<sub>2</sub>.
        "電子 2 個が、2Br<sup>−</sup> から Cl<sub>2</sub> へ移ります。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − 1.07 = +0.29 V</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.29 = −55 970 J mol<sup>−1</sup></div><div class="worked__math">= <b>−56.0 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − 1.07 = +0.29 V</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.29 = −55 970 J mol<sup>−1</sup></div><div class=\"worked__math\">= <b>−56.0 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r3-2h-q022 · mcq · exam · AHL · Reactivity 3.2.14 · 1 mark
    "r3-2h-q022": {
      // EN: <p>For <span class="chem">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +2.46 V. What is Δ<i>G</i><sup>⦵</sup>?</p>
      stem: "<p><span class=\"chem\">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span> では、<i>E</i><sup>⦵</sup><sub>cell</sub> = +2.46 V です。Δ<i>G</i><sup>⦵</sup> はいくつでしょうか。</p>",
      options: [
        // EN: −237 <span class="unit">kJ mol-1</span>
        "−237 <span class=\"unit\">kJ mol-1</span>",
        // EN: −712 <span class="unit">kJ mol-1</span>
        "−712 <span class=\"unit\">kJ mol-1</span>",
        // EN: +712 <span class="unit">kJ mol-1</span>
        "+712 <span class=\"unit\">kJ mol-1</span>",
        // EN: −2140 <span class="unit">kJ mol-1</span>
        "−2140 <span class=\"unit\">kJ mol-1</span>",
      ],
      hints: [
        // EN: <i>n</i> is the number of electrons transferred in the equation as written.
        "<i>n</i> は、書かれたとおりの反応式で移動する電子の数です。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 3</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −3 × 96 500 × 2.46 = −712 170 J mol<sup>−1</sup> = <b>−712 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 3</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −3 × 96 500 × 2.46 = −712 170 J mol<sup>−1</sup> = <b>−712 kJ mol<sup>−1</sup></b></div>",
      misconception: {
        // EN (option A): This uses <i>n</i> = 1. Each aluminium atom loses three electrons, one to each of three silver ions, so <i>n</i> = 3.
        "0": "<i>n</i> = 1 を使っています。アルミニウム原子 1 個は電子を 3 個失い、3 個の銀イオンに 1 個ずつ渡すので、<i>n</i> = 3 です。",
        // EN (option C): The minus sign has been lost. A positive <i>E</i><sup>⦵</sup><sub>cell</sub> always gives a negative Δ<i>G</i><sup>⦵</sup>.
        "2": "マイナス符号が落ちています。<i>E</i><sup>⦵</sup><sub>cell</sub> が正なら、Δ<i>G</i><sup>⦵</sup> はいつも負です。",
        // EN (option D): This multiplies by 3 twice: once in <i>n</i> and once more by tripling <i>E</i><sup>⦵</sup><sub>cell</sub>. <i>E</i><sup>⦵</sup><sub>cell</sub> is never multiplied.
        "3": "3 倍を 2 回しています。1 回は <i>n</i> で、もう 1 回は <i>E</i><sup>⦵</sup><sub>cell</sub> を 3 倍にしたことです。<i>E</i><sup>⦵</sup><sub>cell</sub> には、決してかけ算をしません。",
      },
    },

    // ── r3-2h-q023 · numeric · exam · AHL · Reactivity 3.2.14 · 3 marks
    "r3-2h-q023": {
      // EN: <p>Iron(III) ions oxidize iodide ions:</p><p><span class="chem">2Fe^3+(aq) + 2I^-(aq) -> 2Fe^2+(aq) + I2(aq)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr></tbody></table></div><p>Determine Δ<i>G</i><sup>⦵</sup> for this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>鉄(III)イオンはヨウ化物イオンを酸化します。</p><p><span class=\"chem\">2Fe^3+(aq) + 2I^-(aq) -> 2Fe^2+(aq) + I2(aq)</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span></td><td class=\"num\">+0.77</td></tr></tbody></table></div><p>この反応の Δ<i>G</i><sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span> で求めなさい (determine)。</p>",
      hints: [
        // EN: First find <i>E</i><sup>⦵</sup><sub>cell</sub>. Which species is reduced?
        "まず <i>E</i><sup>⦵</sup><sub>cell</sub> を求めましょう。還元されるのはどの化学種でしょうか。",
        // EN: Two electrons are transferred in the equation as written.
        "書かれたとおりの反応式で、電子 2 個が移動します。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = +0.23 V</div><div class="worked__math"><i>n</i> = 2</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.23 = −44 390 J mol<sup>−1</sup> = <b>−44.4 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = +0.23 V</div><div class=\"worked__math\"><i>n</i> = 2</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.23 = −44 390 J mol<sup>−1</sup> = <b>−44.4 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r3-2h-q024 · short · challenge · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q024": {
      // EN: <p>Two equations describe the same reaction:</p><p>(1) <span class="chem">Cu + 2Ag^+ -> Cu^2+ + 2Ag</span></p><p>(2) <span class="chem">2Cu + 4Ag^+ -> 2Cu^2+ + 4Ag</span></p><p>Compare <i>E</i><sup>⦵</sup><sub>cell</sub> and Δ<i>G</i><sup>⦵</sup> for equations (1) and (2). Explain your answer.</p>
      stem: "<p>2 つの反応式が、同じ反応を表しています。</p><p>(1) <span class=\"chem\">Cu + 2Ag^+ -> Cu^2+ + 2Ag</span></p><p>(2) <span class=\"chem\">2Cu + 4Ag^+ -> 2Cu^2+ + 4Ag</span></p><p>反応式 (1) と (2) の <i>E</i><sup>⦵</sup><sub>cell</sub> と Δ<i>G</i><sup>⦵</sup> を比較しなさい (compare)。答えの理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: Does a voltage depend on how much of the reaction there is?
        "電圧は、反応の量によるでしょうか。",
        // EN: Count <i>n</i> in each equation.
        "それぞれの反応式の <i>n</i> を数えましょう。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (+0.34) = +0.46 V for both</div><div class="worked__math">(1): Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88.8 kJ mol<sup>−1</sup></div><div class="worked__math">(2): Δ<i>G</i><sup>⦵</sup> = −4 × 96 500 × 0.46 = −178 kJ mol<sup>−1</sup></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (+0.34) = +0.46 V、どちらも同じ</div><div class=\"worked__math\">(1)：Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88.8 kJ mol<sup>−1</sup></div><div class=\"worked__math\">(2)：Δ<i>G</i><sup>⦵</sup> = −4 × 96 500 × 0.46 = −178 kJ mol<sup>−1</sup></div>",
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> is the same for both (+0.46 V), because a potential does not depend on the amount of substance. Δ<i>G</i><sup>⦵</sup> for (2) is twice that for (1), because <i>n</i> doubles from 2 to 4: Δ<i>G</i><sup>⦵</sup> is per mole of reaction <em>as written</em>.</p>
      answer: "<p><i>E</i><sup>⦵</sup><sub>cell</sub> は、どちらも同じ (+0.46 V) です。電位は物質の量に依存しないからです。(2) の Δ<i>G</i><sup>⦵</sup> は、(1) の 2 倍です。<i>n</i> が 2 から 4 に 2 倍になるからです。Δ<i>G</i><sup>⦵</sup> は、<em>書かれたとおりの</em>反応式 1 mol あたりの値です。</p>",
      markscheme: [
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> is the same for both equations (it does not depend on the amount / coefficients).
        "<i>E</i><sup>⦵</sup><sub>cell</sub> は、どちらの反応式でも同じである (量 / 係数に依存しない)。",
        // EN: Δ<i>G</i><sup>⦵</sup>(2) = 2 × Δ<i>G</i><sup>⦵</sup>(1), because <i>n</i> is 4 instead of 2 (Δ<i>G</i><sup>⦵</sup> refers to the equation as written).
        "Δ<i>G</i><sup>⦵</sup>(2) = 2 × Δ<i>G</i><sup>⦵</sup>(1)。<i>n</i> が 2 ではなく 4 だからである (Δ<i>G</i><sup>⦵</sup> は書かれたとおりの反応式についての値である)。",
      ],
    },

    // ── r3-2h-q025 · numeric · challenge · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q025": {
      // EN: <p>For a redox reaction in which two electrons are transferred, Δ<i>G</i><sup>⦵</sup> = −409 <span class="unit">kJ mol-1</span>.</p><p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub>, in V.</p>
      stem: "<p>電子 2 個が移動する酸化還元反応で、Δ<i>G</i><sup>⦵</sup> = −409 <span class=\"unit\">kJ mol-1</span> です。</p><p><i>E</i><sup>⦵</sup><sub>cell</sub> を V で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Rearrange: <i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>).
        "式を変形します：<i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>)。",
        // EN: Convert Δ<i>G</i><sup>⦵</sup> to J mol<sup>−1</sup> first.
        "まず Δ<i>G</i><sup>⦵</sup> を J mol<sup>−1</sup> に直しましょう。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>)</div><div class="worked__math">= −(−409 000) / (2 × 96 500) = <b>+2.12 V</b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>)</div><div class=\"worked__math\">= −(−409 000) / (2 × 96 500) = <b>+2.12 V</b></div>",
    },

    // ── r3-2h-q026 · numeric · challenge · AHL · Reactivity 3.2.14 · 3 marks
    "r3-2h-q026": {
      // EN: <p>For <span class="chem">Cu(s) + 2Ag^+(aq) <=> Cu^2+(aq) + 2Ag(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.46 V.</p><p>Calculate the equilibrium constant, <i>K</i>, at 298 K. Use Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> and Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> (Reactivity 1.4), with <i>R</i> = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p><span class=\"chem\">Cu(s) + 2Ag^+(aq) <=> Cu^2+(aq) + 2Ag(s)</span> では、<i>E</i><sup>⦵</sup><sub>cell</sub> = +0.46 V です。</p><p>298 K での平衡定数 <i>K</i> を計算しなさい (calculate)。Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> と Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> (Reactivity 1.4) を使い、<i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span> とします。</p>",
      hints: [
        // EN: First find Δ<i>G</i><sup>⦵</sup> in J mol<sup>−1</sup>, with <i>n</i> = 2.
        "まず、<i>n</i> = 2 として Δ<i>G</i><sup>⦵</sup> を J mol<sup>−1</sup> で求めましょう。",
        // EN: ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> / (<i>RT</i>). Then <i>K</i> = e<sup>ln <i>K</i></sup>.
        "ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> / (<i>RT</i>)。そのあと <i>K</i> = e<sup>ln <i>K</i></sup>。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88 780 J mol<sup>−1</sup></div><div class="worked__math">ln <i>K</i> = 88 780 / (8.31 × 298) = 35.85</div><div class="worked__math"><i>K</i> = e<sup>35.85</sup> = <b>3.7 × 10<sup>15</sup></b></div><p>A very large <i>K</i>: the reaction goes essentially to completion.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88 780 J mol<sup>−1</sup></div><div class=\"worked__math\">ln <i>K</i> = 88 780 / (8.31 × 298) = 35.85</div><div class=\"worked__math\"><i>K</i> = e<sup>35.85</sup> = <b>3.7 × 10<sup>15</sup></b></div><p><i>K</i> はとても大きいので、反応は実質的に完全に進みます。</p>",
    },

    // ── r3-2h-q027 · multi · exam · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q027": {
      // EN: <p>Which statements about Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> について、正しい記述はどれでしょうか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: <i>n</i> is the number of moles of electrons transferred in the equation as written.
        "<i>n</i> は、書かれたとおりの反応式で移動する電子の物質量である。",
        // EN: Using <i>F</i> in <span class="unit">C mol-1</span> and <i>E</i><sup>⦵</sup> in V gives Δ<i>G</i><sup>⦵</sup> in J mol<sup>−1</sup>.
        "<i>F</i> を <span class=\"unit\">C mol-1</span>、<i>E</i><sup>⦵</sup> を V で使うと、Δ<i>G</i><sup>⦵</sup> が J mol<sup>−1</sup> で得られる。",
        // EN: A negative <i>E</i><sup>⦵</sup><sub>cell</sub> gives a positive Δ<i>G</i><sup>⦵</sup>: the reaction is not spontaneous as written.
        "<i>E</i><sup>⦵</sup><sub>cell</sub> が負なら Δ<i>G</i><sup>⦵</sup> は正になり、書かれたとおりの反応は自発的でない。",
        // EN: <i>n</i> is the number of moles of ions in the equation.
        "<i>n</i> は、反応式のイオンの物質量である。",
        // EN: The equation gives Δ<i>G</i><sup>⦵</sup> directly in kJ mol<sup>−1</sup>.
        "この式からは、Δ<i>G</i><sup>⦵</sup> が直接 kJ mol<sup>−1</sup> で得られる。",
      ],
      hints: [
        // EN: 1 C × 1 V = 1 J.
        "1 C × 1 V = 1 J。",
      ],
      // EN: <p><i>n</i> is the amount of electrons transferred. Coulombs × volts = joules, so the result is in J mol<sup>−1</sup>; divide by 1000 for kJ mol<sup>−1</sup>. The minus sign means negative <i>E</i><sup>⦵</sup><sub>cell</sub> ↔ positive Δ<i>G</i><sup>⦵</sup>.</p>
      solution: "<p><i>n</i> は、移動する電子の物質量です。クーロン × ボルト = ジュールなので、結果は J mol<sup>−1</sup> で出ます。kJ mol<sup>−1</sup> にするには 1000 で割ります。マイナス符号は、<i>E</i><sup>⦵</sup><sub>cell</sub> が負 ↔ Δ<i>G</i><sup>⦵</sup> が正、という関係を表します。</p>",
      misconception: {
        // EN (option D): <i>n</i> counts electrons, not ions. Find it from the balanced half-equations.
        "3": "<i>n</i> は、イオンではなく電子を数えたものです。つり合った半反応式から求めましょう。",
        // EN (option E): C mol<sup>−1</sup> × V = J mol<sup>−1</sup>. You must divide by 1000 to get kJ mol<sup>−1</sup>.
        "4": "C mol<sup>−1</sup> × V = J mol<sup>−1</sup> です。kJ mol<sup>−1</sup> にするには 1000 で割る必要があります。",
      },
    },

    // ── r3-2h-q028 · mcq · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q028": {
      // EN: <p>Aqueous sodium chloride is electrolysed with inert electrodes. What is formed at the cathode?</p>
      stem: "<p>塩化ナトリウム水溶液を、不活性電極で電気分解します。カソードでできるものは何でしょうか。</p>",
      options: [
        // EN: sodium
        "ナトリウム",
        // EN: hydrogen
        "水素",
        // EN: chlorine
        "塩素",
        // EN: oxygen
        "酸素",
      ],
      hints: [
        // EN: Compare <i>E</i><sup>⦵</sup> for <span class="chem">Na^+</span> (−2.71 V) with water (−0.83 V).
        "<span class=\"chem\">Na^+</span> (−2.71 V) と水 (−0.83 V) の <i>E</i><sup>⦵</sup> をくらべましょう。",
      ],
      // EN: <p>At the cathode the species with the more positive <i>E</i><sup>⦵</sup> is reduced. Water (−0.83 V) beats <span class="chem">Na^+</span> (−2.71 V): <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.</p>
      solution: "<p>カソードでは、<i>E</i><sup>⦵</sup> がより正の化学種が還元されます。水 (−0.83 V) が <span class=\"chem\">Na^+</span> (−2.71 V) に勝ちます：<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>。</p>",
      misconception: {
        // EN (option A): Sodium forms only from <em>molten</em> sodium chloride. In water, <span class="chem">H2O</span> (−0.83 V) is reduced much more readily than <span class="chem">Na^+</span> (−2.71 V).
        "0": "ナトリウムができるのは、<em>融解した</em>塩化ナトリウムの場合だけです。水の中では、<span class=\"chem\">H2O</span> (−0.83 V) のほうが <span class=\"chem\">Na^+</span> (−2.71 V) よりずっと還元されやすいです。",
        // EN (option C): Chlorine forms by oxidation of chloride ions. Oxidation happens at the anode.
        "2": "塩素は、塩化物イオンの酸化でできます。酸化はアノードで起こります。",
        // EN (option D): Oxygen forms by oxidation of water. Oxidation happens at the anode.
        "3": "酸素は、水の酸化でできます。酸化はアノードで起こります。",
      },
    },

    // ── r3-2h-q029 · mcq · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q029": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed with inert electrodes. What is formed at the anode?</p>
      stem: "<p>硫酸銅(II)水溶液を、不活性電極で電気分解します。アノードでできるものは何でしょうか。</p>",
      options: [
        // EN: copper
        "銅",
        // EN: sulfur dioxide
        "二酸化硫黄",
        // EN: oxygen
        "酸素",
        // EN: hydrogen
        "水素",
      ],
      hints: [
        // EN: Which species can be oxidized at the anode: sulfate ions or water?
        "アノードで酸化されるのは、硫酸イオンと水のどちらでしょうか。",
      ],
      // EN: <p>Sulfate ions are not oxidized, so water is: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Oxygen forms at the anode.</p>
      solution: "<p>硫酸イオンは酸化されないので、水が酸化されます：<span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>。アノードでは酸素ができます。</p>",
      misconception: {
        // EN (option A): Copper forms by reduction of <span class="chem">Cu^2+</span>, at the cathode.
        "0": "銅は、カソードでの <span class=\"chem\">Cu^2+</span> の還元でできます。",
        // EN (option B): Sulfate ions are very hard to oxidize, so they are not discharged. Water is oxidized instead.
        "1": "硫酸イオンはとても酸化されにくいので、放電しません。代わりに水が酸化されます。",
        // EN (option D): Hydrogen would come from reduction, at the cathode. Here <span class="chem">Cu^2+</span> is reduced there instead.
        "3": "水素は、カソードでの還元でできます。ここでは、代わりに <span class=\"chem\">Cu^2+</span> がそこで還元されます。",
      },
    },

    // ── r3-2h-q030 · mcq · exam · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q030": {
      // EN: <p>Aqueous sodium chloride is electrolysed with inert electrodes, first as a concentrated solution and then as a very dilute solution. What is the main product at the anode in each case?</p>
      stem: "<p>塩化ナトリウム水溶液を、不活性電極で電気分解します。はじめは濃い溶液で、次にとてもうすい溶液で行います。それぞれの場合の、アノードでの主な生成物は何でしょうか。</p>",
      options: [
        // EN: concentrated: chlorine; dilute: chlorine
        "濃い場合：塩素、うすい場合：塩素",
        // EN: concentrated: oxygen; dilute: chlorine
        "濃い場合：酸素、うすい場合：塩素",
        // EN: concentrated: sodium; dilute: hydrogen
        "濃い場合：ナトリウム、うすい場合：水素",
        // EN: concentrated: chlorine; dilute: oxygen
        "濃い場合：塩素、うすい場合：酸素",
      ],
      hints: [
        // EN: The <i>E</i><sup>⦵</sup> values for water (+1.23 V) and chloride (+1.36 V) are close.
        "水 (+1.23 V) と塩化物イオン (+1.36 V) の <i>E</i><sup>⦵</sup> の値は近いです。",
        // EN: Which ion is present in large amounts in the concentrated solution?
        "濃い溶液に多く含まれるイオンはどれでしょうか。",
      ],
      // EN: <p><i>E</i><sup>⦵</sup> values favour oxidation of water slightly. In concentrated solution, the high <span class="chem">Cl^-</span> concentration makes chlorine the main product. In dilute solution, mainly oxygen forms.</p>
      solution: "<p><i>E</i><sup>⦵</sup> の値からは、水の酸化のほうがわずかに有利です。濃い溶液では、<span class=\"chem\">Cl^-</span> の濃度が高いので、塩素が主な生成物になります。うすい溶液では、主に酸素ができます。</p>",
      misconception: {
        // EN (option A): In a very dilute solution there are few chloride ions, and <i>E</i><sup>⦵</sup> favours water (+1.23 V against +1.36 V). Mainly oxygen forms.
        "0": "とてもうすい溶液では、塩化物イオンが少なく、<i>E</i><sup>⦵</sup> も水のほうが有利です (+1.23 V と +1.36 V)。主に酸素ができます。",
        // EN (option B): This is the wrong way round. A high chloride concentration makes chlorine the main product.
        "1": "これは逆です。塩化物イオンの濃度が高いと、塩素が主な生成物になります。",
        // EN (option C): Sodium and hydrogen would both come from reduction, which happens at the cathode, not the anode.
        "2": "ナトリウムも水素も、還元でできるもので、アノードではなくカソードで起こります。",
      },
    },

    // ── r3-2h-q031 · short · exam · AHL · Reactivity 3.2.15 · 3 marks
    "r3-2h-q031": {
      // EN: <p>Concentrated aqueous potassium chloride is electrolysed with inert electrodes. Hydrogen, not potassium, forms at the cathode.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">K^+ + e- <=> K</span></td><td class="num">−2.93</td></tr><tr><td><span class="chem">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class="num">−0.83</td></tr></tbody></table></div><p>Explain this, and write the half-equation for the reaction at the cathode.</p>
      stem: "<p>濃いカリウム塩化物水溶液 (塩化カリウム水溶液) を、不活性電極で電気分解します。カソードでは、カリウムではなく水素ができます。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">K^+ + e- <=> K</span></td><td class=\"num\">−2.93</td></tr><tr><td><span class=\"chem\">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class=\"num\">−0.83</td></tr></tbody></table></div><p>このことを説明し (explain)、カソードでの反応の半反応式を書きなさい (write)。</p>",
      hints: [
        // EN: Reduction happens at the cathode. Which two species could be reduced?
        "還元はカソードで起こります。還元される可能性のある化学種は、どの 2 つでしょうか。",
        // EN: The more positive <i>E</i><sup>⦵</sup> wins.
        "<i>E</i><sup>⦵</sup> がより正のほうが勝ちます。",
      ],
      // EN: <p>Compare: <span class="chem">K^+</span> −2.93 V; water −0.83 V. Water is reduced: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>. The <span class="chem">OH^-</span> ions formed make the solution alkaline.</p>
      solution: "<p>くらべます：<span class=\"chem\">K^+</span> −2.93 V、水 −0.83 V。水が還元されます：<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>。できた <span class=\"chem\">OH^-</span> イオンによって、溶液はアルカリ性になります。</p>",
      // EN: <p>At the cathode, the species that is most easily reduced is discharged: the one with the more positive <i>E</i><sup>⦵</sup>. Water (−0.83 V) has a much more positive <i>E</i><sup>⦵</sup> than <span class="chem">K^+</span> (−2.93 V), so water is reduced: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.</p>
      answer: "<p>カソードでは、最も還元されやすい化学種、つまり <i>E</i><sup>⦵</sup> がより正のものが放電します。水 (−0.83 V) の <i>E</i><sup>⦵</sup> は <span class=\"chem\">K^+</span> (−2.93 V) よりずっと正なので、水が還元されます：<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>。</p>",
      markscheme: [
        // EN: Water and <span class="chem">K^+</span> both compete to be reduced at the cathode.
        "水と <span class=\"chem\">K^+</span> の両方が、カソードで還元される候補である。",
        // EN: <i>E</i><sup>⦵</sup> for water (−0.83 V) is more positive / less negative than for <span class="chem">K^+</span> (−2.93 V), so water is more easily reduced.
        "水の <i>E</i><sup>⦵</sup> (−0.83 V) は、<span class=\"chem\">K^+</span> (−2.93 V) より正である / 負の度合いが小さいので、水のほうが還元されやすい。",
        // EN: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span> (accept <span class="chem">2H^+ + 2e- -> H2</span>).
        "<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span> (<span class=\"chem\">2H^+ + 2e- -> H2</span> でも可)。",
      ],
    },

    // ── r3-2h-q032 · order · exam · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q032": {
      // EN: <p>Use these values: <span class="chem">Ag^+</span> +0.80 V, <span class="chem">Cu^2+</span> +0.34 V, <span class="chem">H2O</span> (to <span class="chem">H2</span>) −0.83 V, <span class="chem">Na^+</span> −2.71 V.</p><p>Put these species in order of how readily they are reduced at the cathode in aqueous electrolysis, <strong>most readily reduced first</strong>.</p>
      stem: "<p>次の値を使います：<span class=\"chem\">Ag^+</span> +0.80 V、<span class=\"chem\">Cu^2+</span> +0.34 V、<span class=\"chem\">H2O</span> (<span class=\"chem\">H2</span> になる) −0.83 V、<span class=\"chem\">Na^+</span> −2.71 V。</p><p>水溶液の電気分解のカソードで、これらの化学種を、還元されやすい順に、<strong>最も還元されやすいものから</strong>並べなさい。</p>",
      options: [
        // EN: <span class="chem">Ag^+</span>
        "<span class=\"chem\">Ag^+</span>",
        // EN: <span class="chem">Cu^2+</span>
        "<span class=\"chem\">Cu^2+</span>",
        // EN: <span class="chem">H2O</span>
        "<span class=\"chem\">H2O</span>",
        // EN: <span class="chem">Na^+</span>
        "<span class=\"chem\">Na^+</span>",
      ],
      hints: [
        // EN: The more positive <i>E</i><sup>⦵</sup>, the more readily the species is reduced.
        "<i>E</i><sup>⦵</sup> がより正であるほど、その化学種は還元されやすくなります。",
      ],
      // EN: <p><span class="chem">Ag^+</span> (+0.80) &gt; <span class="chem">Cu^2+</span> (+0.34) &gt; <span class="chem">H2O</span> (−0.83) &gt; <span class="chem">Na^+</span> (−2.71). So silver and copper are deposited from their solutions, but sodium never is: water is reduced first.</p>
      solution: "<p><span class=\"chem\">Ag^+</span> (+0.80) &gt; <span class=\"chem\">Cu^2+</span> (+0.34) &gt; <span class=\"chem\">H2O</span> (−0.83) &gt; <span class=\"chem\">Na^+</span> (−2.71)。したがって、銀と銅は溶液から析出しますが、ナトリウムは決して析出しません。水が先に還元されるからです。</p>",
    },

    // ── r3-2h-q033 · multi · exam · AHL · Reactivity 3.2.15 · 2 marks
    "r3-2h-q033": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed using two <strong>copper</strong> electrodes. Which observations are expected? Select <strong>all</strong> that apply.</p>
      stem: "<p>硫酸銅(II)水溶液を、2 本の<strong>銅</strong>電極を使って電気分解します。予想される観察はどれでしょうか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: The cathode gains mass.
        "カソードの質量が増える。",
        // EN: The anode loses mass.
        "アノードの質量が減る。",
        // EN: The blue colour of the solution stays the same.
        "溶液の青い色が変わらない。",
        // EN: Bubbles of oxygen form at the anode.
        "アノードで酸素の泡ができる。",
        // EN: The solution becomes acidic.
        "溶液が酸性になる。",
      ],
      hints: [
        // EN: Which is more easily oxidized at the anode: copper metal (+0.34 V) or water (+1.23 V)?
        "アノードで酸化されやすいのは、金属の銅 (+0.34 V) と水 (+1.23 V) のどちらでしょうか。",
        // EN: Copper enters the solution at one electrode and leaves it at the other.
        "銅は、一方の電極で溶液に入り、もう一方の電極で出ていきます。",
      ],
      // EN: <p>Anode: <span class="chem">Cu -> Cu^2+ + 2e-</span> (it dissolves). Cathode: <span class="chem">Cu^2+ + 2e- -> Cu</span> (it gains mass). Copper ions are added and removed at the same rate, so the concentration and colour do not change.</p>
      solution: "<p>アノード：<span class=\"chem\">Cu -> Cu^2+ + 2e-</span> (溶ける)。カソード：<span class=\"chem\">Cu^2+ + 2e- -> Cu</span> (質量が増える)。銅イオンは同じ速さで加わり、取り去られるので、濃度も色も変わりません。</p>",
      misconception: {
        // EN (option D): With a copper anode, copper (+0.34 V) is oxidized much more readily than water (+1.23 V), so the anode dissolves instead of making oxygen.
        "3": "銅のアノードでは、銅 (+0.34 V) のほうが水 (+1.23 V) よりずっと酸化されやすいので、アノードは酸素を出さずに溶けます。",
        // EN (option E): Acid forms only when water is oxidized at the anode. Here the copper anode is oxidized instead.
        "4": "酸ができるのは、アノードで水が酸化されるときだけです。ここでは、代わりに銅のアノードが酸化されます。",
      },
    },

    // ── r3-2h-q034 · short · challenge · AHL · Reactivity 3.2.15 · 4 marks
    "r3-2h-q034": {
      // EN: <p>Aqueous potassium iodide is electrolysed with inert electrodes.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">K^+ + e- <=> K</span></td><td class="num">−2.93</td></tr><tr><td><span class="chem">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class="num">−0.83</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">O2 + 4H^+ + 4e- <=> 2H2O</span></td><td class="num">+1.23</td></tr></tbody></table></div><p>Deduce the product at each electrode, with half-equations, and state what happens to the pH of the solution.</p>
      stem: "<p>ヨウ化カリウム水溶液を、不活性電極で電気分解します。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半反応式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">K^+ + e- <=> K</span></td><td class=\"num\">−2.93</td></tr><tr><td><span class=\"chem\">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class=\"num\">−0.83</td></tr><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">O2 + 4H^+ + 4e- <=> 2H2O</span></td><td class=\"num\">+1.23</td></tr></tbody></table></div><p>それぞれの電極での生成物を、半反応式をつけて導き (deduce)、溶液の pH がどうなるかを述べなさい (state)。</p>",
      hints: [
        // EN: At the anode, the half-equation with the less positive <i>E</i><sup>⦵</sup> runs backwards (oxidation).
        "アノードでは、<i>E</i><sup>⦵</sup> がより正でない半反応式が逆向きに進みます (酸化)。",
        // EN: Which ions are left in solution at the end?
        "最後に溶液に残るイオンはどれでしょうか。",
      ],
      // EN: <div class="worked__math">Cathode: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span></div><div class="worked__math">Anode: <span class="chem">2I^- -> I2 + 2e-</span></div><p><span class="chem">K^+</span> and <span class="chem">OH^-</span> remain, so the solution becomes alkaline. Iodine colours the solution near the anode brown.</p>
      solution: "<div class=\"worked__math\">カソード：<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span></div><div class=\"worked__math\">アノード：<span class=\"chem\">2I^- -> I2 + 2e-</span></div><p><span class=\"chem\">K^+</span> と <span class=\"chem\">OH^-</span> が残るので、溶液はアルカリ性になります。ヨウ素によって、アノードの近くの溶液は茶色になります。</p>",
      // EN: <p>Cathode: water (−0.83 V) is reduced rather than <span class="chem">K^+</span> (−2.93 V): <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>. Anode: <span class="chem">I^-</span> (+0.54 V) is oxidized rather than water (+1.23 V): <span class="chem">2I^- -> I2 + 2e-</span>. The pH rises: <span class="chem">OH^-</span> ions build up, so the solution becomes alkaline (KOH forms).</p>
      answer: "<p>カソード：<span class=\"chem\">K^+</span> (−2.93 V) ではなく水 (−0.83 V) が還元されます：<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>。アノード：水 (+1.23 V) ではなく <span class=\"chem\">I^-</span> (+0.54 V) が酸化されます：<span class=\"chem\">2I^- -> I2 + 2e-</span>。pH は上がります。<span class=\"chem\">OH^-</span> イオンがたまるので、溶液はアルカリ性になります (KOH ができます)。</p>",
      markscheme: [
        // EN: Cathode: hydrogen, because water has the more positive <i>E</i><sup>⦵</sup> than <span class="chem">K^+</span>.
        "カソード：水素。水のほうが <span class=\"chem\">K^+</span> より <i>E</i><sup>⦵</sup> が正であるため。",
        // EN: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.
        "<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>。",
        // EN: Anode: iodine, <span class="chem">2I^- -> I2 + 2e-</span>, because <span class="chem">I^-</span> (+0.54 V) is more easily oxidized than water (+1.23 V).
        "アノード：ヨウ素、<span class=\"chem\">2I^- -> I2 + 2e-</span>。<span class=\"chem\">I^-</span> (+0.54 V) のほうが、水 (+1.23 V) より酸化されやすいため。",
        // EN: pH increases / the solution becomes alkaline (OH<sup>−</sup> forms).
        "pH が上がる / 溶液がアルカリ性になる (OH<sup>−</sup> ができる)。",
      ],
    },

    // ── r3-2h-q035 · mcq · challenge · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q035": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed with inert electrodes for a long time. What happens to the solution?</p>
      stem: "<p>硫酸銅(II)水溶液を、不活性電極で長時間電気分解します。溶液はどうなるでしょうか。</p>",
      options: [
        // EN: The blue colour fades and the pH rises.
        "青い色がうすくなり、pH が上がる。",
        // EN: The blue colour stays the same and the pH stays the same.
        "青い色は変わらず、pH も変わらない。",
        // EN: The blue colour fades and the pH falls.
        "青い色がうすくなり、pH が下がる。",
        // EN: The blue colour stays the same and the pH falls.
        "青い色は変わらず、pH が下がる。",
      ],
      hints: [
        // EN: What happens to <span class="chem">Cu^2+</span> at the cathode? Is it replaced?
        "カソードで <span class=\"chem\">Cu^2+</span> はどうなるでしょうか。補われるでしょうか。",
        // EN: Write the anode half-equation. What ion does it produce?
        "アノードの半反応式を書きましょう。どんなイオンができるでしょうか。",
      ],
      // EN: <p>Cathode: <span class="chem">Cu^2+</span> is deposited, so the blue fades. Anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>, so <span class="chem">H^+</span> builds up (with the sulfate ions, sulfuric acid forms) and the pH falls.</p>
      solution: "<p>カソード：<span class=\"chem\">Cu^2+</span> が析出するので、青い色がうすくなります。アノード：<span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span> なので、<span class=\"chem\">H^+</span> がたまり (硫酸イオンとあわせて硫酸になります)、pH が下がります。</p>",
      misconception: {
        // EN (option A): The anode makes <span class="chem">H^+</span>, not <span class="chem">OH^-</span>: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. <span class="chem">OH^-</span> would form only if water were reduced at the cathode.
        "0": "アノードでできるのは <span class=\"chem\">OH^-</span> ではなく <span class=\"chem\">H^+</span> です：<span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>。<span class=\"chem\">OH^-</span> ができるのは、カソードで水が還元されるときだけです。",
        // EN (option B): That is what happens with <em>copper</em> electrodes. With inert electrodes, copper ions are removed and not replaced.
        "1": "これは、<em>銅</em>電極の場合に起こることです。不活性電極では、銅イオンは取り除かれ、補われません。",
        // EN (option D): Copper ions are deposited on the cathode and not replaced, so the blue colour must fade.
        "3": "銅イオンはカソードに析出して補われないので、青い色はうすくならざるをえません。",
      },
    },

    // ── r3-2h-q036 · numeric · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q036": {
      // EN: <p>Water acidified with dilute sulfuric acid is electrolysed with inert electrodes. 36.0 <span class="unit">cm3</span> of hydrogen is collected at the cathode.</p><p>Calculate the volume of oxygen collected at the anode at the same temperature and pressure, in <span class="unit">cm3</span>.</p>
      stem: "<p>うすい硫酸で酸性にした水を、不活性電極で電気分解します。カソードで水素が 36.0 <span class=\"unit\">cm3</span> 集まりました。</p><p>同じ温度・圧力で、アノードに集まる酸素の体積を <span class=\"unit\">cm3</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Overall: <span class="chem">2H2O -> 2H2 + O2</span>.
        "全体：<span class=\"chem\">2H2O -> 2H2 + O2</span>。",
        // EN: Equal amounts of gas have equal volumes at the same temperature and pressure.
        "同じ温度・圧力では、同じ物質量の気体は同じ体積になります。",
      ],
      // EN: <div class="worked__math">Cathode: <span class="chem">4H^+ + 4e- -> 2H2</span>; anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span></div><div class="worked__math">For 4 electrons: 2 mol H<sub>2</sub> and 1 mol O<sub>2</sub></div><div class="worked__math"><i>V</i>(O<sub>2</sub>) = 36.0 / 2 = <b>18.0 cm<sup>3</sup></b></div>
      solution: "<div class=\"worked__math\">カソード：<span class=\"chem\">4H^+ + 4e- -> 2H2</span>；アノード：<span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span></div><div class=\"worked__math\">電子 4 個あたり：H<sub>2</sub> 2 mol と O<sub>2</sub> 1 mol</div><div class=\"worked__math\"><i>V</i>(O<sub>2</sub>) = 36.0 / 2 = <b>18.0 cm<sup>3</sup></b></div>",
    },

    // ── r3-2h-q037 · mcq · foundation · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q037": {
      // EN: <p>A steel spoon is to be electroplated with silver. Which electrode should the spoon be?</p>
      stem: "<p>鋼のスプーンに銀めっきをします。スプーンはどちらの電極にするべきでしょうか。</p>",
      options: [
        // EN: The anode, connected to the positive terminal
        "アノードにして、正極につなぐ",
        // EN: The cathode, connected to the positive terminal
        "カソードにして、正極につなぐ",
        // EN: Either electrode: it makes no difference
        "どちらの電極でもよい：違いはない",
        // EN: The cathode, connected to the negative terminal
        "カソードにして、負極につなぐ",
      ],
      hints: [
        // EN: <span class="chem">Ag^+ + e- -> Ag</span> is a reduction.
        "<span class=\"chem\">Ag^+ + e- -> Ag</span> は還元です。",
      ],
      // EN: <p>The silver must be deposited by reduction, <span class="chem">Ag^+ + e- -> Ag</span>, which happens at the cathode. In electrolysis the cathode is connected to the negative terminal.</p>
      solution: "<p>銀は、還元 <span class=\"chem\">Ag^+ + e- -> Ag</span> で析出させなければならず、これはカソードで起こります。電気分解では、カソードは負極につなぎます。</p>",
      misconception: {
        // EN (option A): Metal ions gain electrons to form metal. That is reduction, which happens at the cathode. As the anode, the spoon would be oxidized and would corrode.
        "0": "金属イオンは電子を受け取って金属になります。これは還元で、カソードで起こります。アノードにすると、スプーンは酸化されて腐食してしまいます。",
        // EN (option B): In an electrolytic cell the cathode is the <em>negative</em> electrode.
        "1": "電解槽では、カソードは<em>負</em>極です。",
        // EN (option C): Only the cathode receives the deposit, because only there are metal ions reduced.
        "2": "析出物がつくのはカソードだけです。金属イオンが還元されるのは、そこだけだからです。",
      },
    },

    // ── r3-2h-q038 · multi · foundation · AHL · Reactivity 3.2.16 · 2 marks
    "r3-2h-q038": {
      // EN: <p>A brass key is to be nickel-plated. Which features of the set-up are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>真鍮の鍵にニッケルめっきをします。装置の特徴として正しいものはどれでしょうか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: The key is the cathode.
        "鍵はカソードである。",
        // EN: The anode is a bar of nickel.
        "アノードはニッケルの棒である。",
        // EN: The electrolyte is an aqueous solution of a nickel(II) salt.
        "電解液は、ニッケル(II)塩の水溶液である。",
        // EN: The key is connected to the positive terminal.
        "鍵は正極につなぐ。",
        // EN: The electrolyte is aqueous sodium chloride.
        "電解液は、塩化ナトリウム水溶液である。",
      ],
      hints: [
        // EN: Where does the nickel come from? Where is it deposited?
        "ニッケルはどこから来るでしょうか。どこに析出するでしょうか。",
      ],
      // EN: <p>Object = cathode (negative). Anode = nickel bar, which dissolves: <span class="chem">Ni -> Ni^2+ + 2e-</span>. Electrolyte contains <span class="chem">Ni^2+</span>, which is deposited on the key: <span class="chem">Ni^2+ + 2e- -> Ni</span>.</p>
      solution: "<p>物体 = カソード (負)。アノード = ニッケルの棒で、溶けます：<span class=\"chem\">Ni -> Ni^2+ + 2e-</span>。電解液には <span class=\"chem\">Ni^2+</span> が含まれ、それが鍵の上に析出します：<span class=\"chem\">Ni^2+ + 2e- -> Ni</span>。</p>",
      misconception: {
        // EN (option D): The positive electrode is the anode, where oxidation happens. The key would corrode, not be plated.
        "3": "正極はアノードで、酸化が起こります。鍵はめっきされず、腐食してしまいます。",
        // EN (option E): There are no nickel ions to deposit. At the cathode, water would be reduced to hydrogen.
        "4": "析出するニッケルイオンがありません。カソードでは、水が還元されて水素になります。",
      },
    },

    // ── r3-2h-q039 · short · exam · AHL · Reactivity 3.2.16 · 3 marks
    "r3-2h-q039": {
      // EN: <p>Describe how a copper ring could be electroplated with silver. Include the half-equations at both electrodes.</p>
      stem: "<p>銅の指輪に銀めっきをする方法を記述しなさい (describe)。両方の電極での半反応式を含めること。</p>",
      hints: [
        // EN: Three things to choose: the electrode the ring is, the other electrode, the electrolyte.
        "選ぶものは 3 つです。指輪がなる電極、もう一方の電極、電解液です。",
      ],
      // EN: <p>Ring = cathode (−); silver bar = anode (+); electrolyte = silver nitrate solution. Silver dissolves at the anode and is deposited on the ring, so the concentration of <span class="chem">Ag^+</span> stays constant.</p>
      solution: "<p>指輪 = カソード (−)；銀の棒 = アノード (+)；電解液 = 硝酸銀溶液。銀はアノードで溶けて指輪に析出するので、<span class=\"chem\">Ag^+</span> の濃度は一定です。</p>",
      // EN: <p>Connect the ring to the negative terminal of a DC supply, so it is the cathode, and a bar of silver to the positive terminal as the anode. Dip both into a solution of a silver salt, such as aqueous silver nitrate. Anode: <span class="chem">Ag -> Ag^+ + e-</span>. Cathode (ring): <span class="chem">Ag^+ + e- -> Ag</span>.</p>
      answer: "<p>指輪を直流電源の負極につないでカソードにし、銀の棒を正極につないでアノードにします。両方を、硝酸銀水溶液のような銀塩の溶液に浸します。アノード：<span class=\"chem\">Ag -> Ag^+ + e-</span>。カソード (指輪)：<span class=\"chem\">Ag^+ + e- -> Ag</span>。</p>",
      markscheme: [
        // EN: The ring is the cathode / connected to the negative terminal, AND the anode is silver.
        "指輪がカソードである / 負極につなぐ、かつ、アノードが銀である。",
        // EN: The electrolyte contains <span class="chem">Ag^+</span> ions (e.g. AgNO<sub>3</sub>(aq)).
        "電解液に <span class=\"chem\">Ag^+</span> イオンが含まれている (例：AgNO<sub>3</sub>(aq))。",
        // EN: Both half-equations: anode <span class="chem">Ag -> Ag^+ + e-</span>; cathode <span class="chem">Ag^+ + e- -> Ag</span>.
        "両方の半反応式：アノード <span class=\"chem\">Ag -> Ag^+ + e-</span>；カソード <span class=\"chem\">Ag^+ + e- -> Ag</span>。",
      ],
    },

    // ── r3-2h-q040 · mcq · exam · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q040": {
      // EN: <p>An iron nail is copper-plated, with a copper anode in aqueous copper(II) sulfate. Which half-equation shows the reaction at the anode?</p>
      stem: "<p>鉄のくぎに銅めっきをします。硫酸銅(II)水溶液の中で、銅のアノードを使います。アノードでの反応を表す半反応式はどれでしょうか。</p>",
      options: [
        // EN: <span class="chem">Cu^2+ + 2e- -> Cu</span>
        "<span class=\"chem\">Cu^2+ + 2e- -> Cu</span>",
        // EN: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>
        "<span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>",
        // EN: <span class="chem">Cu -> Cu^2+ + 2e-</span>
        "<span class=\"chem\">Cu -> Cu^2+ + 2e-</span>",
        // EN: <span class="chem">Fe -> Fe^2+ + 2e-</span>
        "<span class=\"chem\">Fe -> Fe^2+ + 2e-</span>",
      ],
      hints: [
        // EN: The anode is made of copper. Oxidation happens at the anode.
        "アノードは銅でできています。酸化はアノードで起こります。",
      ],
      // EN: <p>At the copper anode, copper atoms are oxidized and dissolve: <span class="chem">Cu -> Cu^2+ + 2e-</span>. These ions replace the <span class="chem">Cu^2+</span> deposited on the nail.</p>
      solution: "<p>銅のアノードでは、銅原子が酸化されて溶けます：<span class=\"chem\">Cu -> Cu^2+ + 2e-</span>。このイオンが、くぎの上に析出した <span class=\"chem\">Cu^2+</span> を補います。</p>",
      misconception: {
        // EN (option A): This is reduction, the reaction on the nail at the cathode.
        "0": "これは還元で、くぎ (カソード) で起こる反応です。",
        // EN (option B): Water is oxidized only when the anode is inert. Copper (+0.34 V) is oxidized more readily than water (+1.23 V).
        "1": "水が酸化されるのは、アノードが不活性なときだけです。銅 (+0.34 V) のほうが水 (+1.23 V) より酸化されやすいです。",
        // EN (option D): The iron nail is the cathode, so it is not oxidized. This would happen only if it were wrongly connected as the anode.
        "3": "鉄のくぎはカソードなので、酸化されません。これが起こるのは、誤ってアノードにつないだ場合だけです。",
      },
    },

    // ── r3-2h-q041 · mcq · challenge · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q041": {
      // EN: <p>A student copper-plates a key in aqueous copper(II) sulfate, but uses a graphite rod as the anode instead of a copper bar. How does this change the process?</p>
      stem: "<p>ある生徒が、硫酸銅(II)水溶液で鍵に銅めっきをしますが、アノードに銅の棒ではなく黒鉛の棒を使います。これで、このプロセスはどう変わるでしょうか。</p>",
      options: [
        // EN: Nothing changes: copper is still deposited and the <span class="chem">Cu^2+</span> concentration stays constant.
        "何も変わらない：銅は析出し、<span class=\"chem\">Cu^2+</span> の濃度も一定のままである。",
        // EN: Oxygen forms at the anode and the concentration of <span class="chem">Cu^2+</span> falls, so the plating slows down.
        "アノードで酸素ができ、<span class=\"chem\">Cu^2+</span> の濃度が下がるので、めっきが遅くなる。",
        // EN: No copper is deposited, because there is no copper anode to supply it.
        "銅のアノードがなく、銅が供給されないので、銅は析出しない。",
        // EN: The graphite anode dissolves and carbon is deposited on the key.
        "黒鉛のアノードが溶け、炭素が鍵に析出する。",
      ],
      hints: [
        // EN: What is oxidized at an inert anode in copper(II) sulfate solution?
        "硫酸銅(II)溶液中の不活性なアノードで、酸化されるものは何でしょうか。",
        // EN: Is anything replacing the copper ions deposited on the key?
        "鍵に析出した銅イオンを補うものはあるでしょうか。",
      ],
      // EN: <p>At an inert anode water is oxidized: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Copper ions are still deposited on the key, but nothing replaces them, so their concentration (and the blue colour) falls and the solution becomes acidic.</p>
      solution: "<p>不活性なアノードでは、水が酸化されます：<span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>。銅イオンは鍵に析出し続けますが、それを補うものがないので、その濃度 (と青い色) は下がり、溶液は酸性になります。</p>",
      misconception: {
        // EN (option A): A copper anode replaces the copper ions that are deposited. Graphite cannot do this, so the solution is gradually used up.
        "0": "銅のアノードは、析出した銅イオンを補います。黒鉛にはそれができないので、溶液の銅イオンは少しずつ使い尽くされます。",
        // EN (option C): The copper ions already in the solution are deposited on the key at first. The anode is not the direct source of the deposit.
        "2": "溶液にもともとある銅イオンが、最初は鍵に析出します。アノードは、析出物の直接の供給源ではありません。",
        // EN (option D): Graphite is inert in this cell. Water is oxidized at its surface instead.
        "3": "この電池では、黒鉛は不活性です。代わりに、その表面で水が酸化されます。",
      },
    },

    // ── r3-2h-q042 · order · exam · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q042": {
      // EN: <p>Put these steps for silver-plating a metal spoon in a sensible order.</p>
      stem: "<p>金属のスプーンに銀めっきをする手順を、適切な順に並べなさい。</p>",
      options: [
        // EN: Clean and degrease the spoon so the coating will stick.
        "スプーンを洗って脱脂し、被膜がつくようにする。",
        // EN: Connect the spoon to the negative terminal and a silver bar to the positive terminal.
        "スプーンを負極に、銀の棒を正極につなぐ。",
        // EN: Dip both electrodes into aqueous silver nitrate.
        "両方の電極を、硝酸銀水溶液に浸す。",
        // EN: Pass a small direct current for a measured time.
        "決めた時間、小さな直流電流を流す。",
        // EN: Remove the spoon, rinse it with water and dry it.
        "スプーンを取り出し、水ですすいで乾かす。",
      ],
      hints: [
        // EN: The surface must be ready before any metal is deposited.
        "金属を析出させる前に、表面を準備しておく必要があります。",
        // EN: Current flows only once the circuit is complete through the electrolyte.
        "電解液を通る回路が完成してはじめて、電流が流れます。",
      ],
      // EN: <p>Clean → connect (spoon = cathode, silver = anode) → immerse in silver nitrate solution → pass a small current → rinse and dry. A small current gives an even coating that sticks well.</p>
      solution: "<p>洗う → つなぐ (スプーン = カソード、銀 = アノード) → 硝酸銀溶液に浸す → 小さな電流を流す → すすいで乾かす。小さな電流なら、むらのない、よくつく被膜ができます。</p>",
    },

  }
});
