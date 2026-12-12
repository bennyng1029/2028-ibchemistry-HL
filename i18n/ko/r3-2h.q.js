/* r3-2h — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r3-2h', {
  questions: {

    // ── r3-2h-q001 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q001": {
      // EN: <p>What is the standard electrode potential of the standard hydrogen electrode?</p>
      stem: "<p>표준 수소 전극의 표준 전극 전위는 얼마입니까?</p>",
      options: [
        // EN: +1.00 V, because the H<sup>+</sup> concentration is 1.00 <span class="unit">mol dm-3</span>
        "+1.00 V, H<sup>+</sup> 농도가 1.00 <span class=\"unit\">mol dm-3</span>이기 때문",
        // EN: +1.23 V
        "+1.23 V",
        // EN: It depends on the half-cell it is connected to.
        "연결된 반쪽 전지에 따라 달라진다.",
        // EN: 0.00 V, by convention
        "약속에 따라 0.00 V",
      ],
      hints: [
        // EN: The potential of a single half-cell cannot be measured, so one half-cell is chosen as the reference.
        "반쪽 전지 하나의 전위는 측정할 수 없으므로, 반쪽 전지 하나를 기준으로 정해요.",
      ],
      // EN: <p>The standard hydrogen electrode is the reference half-cell. Its potential is set at 0.00 V by convention. Every other <i>E</i><sup>⦵</sup> value is measured relative to it.</p>
      solution: "<p>표준 수소 전극은 기준 반쪽 전지예요. 이 전극의 전위는 약속에 따라 0.00 V로 정해요. 다른 모든 <i>E</i><sup>⦵</sup> 값은 이것을 기준으로 측정해요.</p>",
      misconception: {
        // EN (option A): The 1.00 <span class="unit">mol dm-3</span> is a standard condition, not a voltage. The value of the reference is chosen, not measured.
        "0": "1.00 <span class=\"unit\">mol dm-3</span>은 표준 조건이지 전압이 아니에요. 기준의 값은 측정하는 것이 아니라 정하는 것이에요.",
        // EN (option B): +1.23 V is the value for the oxygen half-cell, O<sub>2</sub> / H<sub>2</sub>O. It is a different half-equation.
        "1": "+1.23 V는 산소 반쪽 전지 O<sub>2</sub> / H<sub>2</sub>O의 값이에요. 다른 반쪽 반응식이에요.",
        // EN (option C): The voltmeter reading depends on the other half-cell. The value given to the hydrogen electrode itself is fixed.
        "2": "전압계 눈금은 상대편 반쪽 전지에 따라 달라져요. 수소 전극 자체에 주어진 값은 고정되어 있어요.",
      },
    },

    // ── r3-2h-q002 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q002": {
      // EN: <p>Which conditions are used for measuring standard electrode potentials?</p>
      stem: "<p>표준 전극 전위를 측정할 때 쓰는 조건은 무엇입니까?</p>",
      options: [
        // EN: 273 K, 100 kPa, solutions of 1.00 <span class="unit">mol dm-3</span>
        "273 K, 100 kPa, 1.00 <span class=\"unit\">mol dm-3</span> 용액",
        // EN: 298 K, 100 kPa, solutions of 0.100 <span class="unit">mol dm-3</span>
        "298 K, 100 kPa, 0.100 <span class=\"unit\">mol dm-3</span> 용액",
        // EN: 298 K, any pressure, any concentration
        "298 K, 아무 압력, 아무 농도",
        // EN: 298 K, 100 kPa, solutions of 1.00 <span class="unit">mol dm-3</span>
        "298 K, 100 kPa, 1.00 <span class=\"unit\">mol dm-3</span> 용액",
      ],
      hints: [
        // EN: They are the same standard conditions as for ΔH<sup>⦵</sup> and Δ<i>G</i><sup>⦵</sup>, plus a fixed concentration.
        "ΔH<sup>⦵</sup>과 Δ<i>G</i><sup>⦵</sup>의 표준 조건과 같고, 거기에 농도가 정해져 있어요.",
      ],
      // EN: <p>Standard conditions: 298 K, 100 kPa (for any gas, such as H<sub>2</sub>) and 1.00 <span class="unit">mol dm-3</span> for the ions in solution.</p>
      solution: "<p>표준 조건: 298 K, 100 kPa(H<sub>2</sub> 같은 모든 기체), 용액 속 이온은 1.00 <span class=\"unit\">mol dm-3</span>.</p>",
      misconception: {
        // EN (option A): 273 K is the temperature used for STP in gas calculations. Standard thermodynamic conditions use 298 K.
        "0": "273 K는 기체 계산에서 STP에 쓰는 온도예요. 표준 열역학 조건은 298 K를 써요.",
        // EN (option B): Standard concentration is 1.00 <span class="unit">mol dm-3</span> for every ion in solution.
        "1": "표준 농도는 용액 속 모든 이온에 대해 1.00 <span class=\"unit\">mol dm-3</span>이에요.",
        // EN (option C): Electrode potentials change with concentration and gas pressure, so these must be fixed for the values to be comparable.
        "2": "전극 전위는 농도와 기체 압력에 따라 달라지므로, 값을 비교할 수 있으려면 이것들을 고정해야 해요.",
      },
    },

    // ── r3-2h-q003 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q003": {
      // EN: <p>Use these data booklet values.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr></tbody></table></div><p>Which species is the strongest oxidizing agent?</p>
      stem: "<p>다음 데이터 부클릿 값을 이용하시오.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr></tbody></table></div><p>가장 강한 산화제인 화학종은 무엇입니까?</p>",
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
        "산화제는 반쪽 반응식의 왼쪽에 있어요.",
        // EN: The more positive <i>E</i><sup>⦵</sup>, the more readily the left-hand species is reduced.
        "<i>E</i><sup>⦵</sup>가 더 양수일수록 왼쪽 화학종이 더 쉽게 환원돼요.",
      ],
      // EN: <p>Oxidizing agents are on the left. The most positive <i>E</i><sup>⦵</sup> is +1.07 V, so <span class="chem">Br2</span> is the most easily reduced: it is the strongest oxidizing agent.</p>
      solution: "<p>산화제는 왼쪽에 있어요. <i>E</i><sup>⦵</sup>가 가장 양수인 값은 +1.07 V이므로 <span class=\"chem\">Br2</span>이 가장 쉽게 환원돼요. 가장 강한 산화제예요.</p>",
      misconception: {
        // EN (option A): <span class="chem">Zn^2+</span> has the most negative value, so it is the <em>weakest</em> oxidizing agent here. A negative <i>E</i><sup>⦵</sup> means the oxidized form is hard to reduce.
        "0": "<span class=\"chem\">Zn^2+</span>은 값이 가장 낮은 음수이므로 여기서 <em>가장 약한</em> 산화제예요. <i>E</i><sup>⦵</sup>가 음수이면 산화된 형태는 환원되기 어려워요.",
        // EN (option C): <span class="chem">Cu^2+</span> is an oxidizing agent, but its <i>E</i><sup>⦵</sup> is less positive than that of bromine.
        "2": "<span class=\"chem\">Cu^2+</span>도 산화제이지만, <i>E</i><sup>⦵</sup>가 브로민보다 덜 양수예요.",
        // EN (option D): <span class="chem">Ag</span> is on the right-hand side of its half-equation. It is a reducing agent, not an oxidizing agent.
        "3": "<span class=\"chem\">Ag</span>은 반쪽 반응식의 오른쪽에 있어요. 산화제가 아니라 환원제예요.",
      },
    },

    // ── r3-2h-q004 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q004": {
      // EN: <p>Use these data booklet values.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Mg^2+ + 2e- <=> Mg</span></td><td class="num">−2.37</td></tr><tr><td><span class="chem">Fe^2+ + 2e- <=> Fe</span></td><td class="num">−0.45</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div><p>Which species is the strongest reducing agent?</p>
      stem: "<p>다음 데이터 부클릿 값을 이용하시오.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Mg^2+ + 2e- <=> Mg</span></td><td class=\"num\">−2.37</td></tr><tr><td><span class=\"chem\">Fe^2+ + 2e- <=> Fe</span></td><td class=\"num\">−0.45</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div><p>가장 강한 환원제인 화학종은 무엇입니까?</p>",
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
        "환원제는 반쪽 반응식의 오른쪽에 있어요.",
        // EN: The more negative <i>E</i><sup>⦵</sup>, the more readily the right-hand species gives away electrons.
        "<i>E</i><sup>⦵</sup>가 더 음수일수록 오른쪽 화학종이 전자를 더 쉽게 내놓아요.",
      ],
      // EN: <p>Reducing agents are on the right. The most negative <i>E</i><sup>⦵</sup> is −2.37 V, so <span class="chem">Mg</span> loses electrons most readily: it is the strongest reducing agent.</p>
      solution: "<p>환원제는 오른쪽에 있어요. <i>E</i><sup>⦵</sup>가 가장 음수인 값은 −2.37 V이므로 <span class=\"chem\">Mg</span>이 전자를 가장 쉽게 잃어요. 가장 강한 환원제예요.</p>",
      misconception: {
        // EN (option A): <span class="chem">Mg^2+</span> is on the left of its half-equation. It can only gain electrons, so it is an (extremely weak) oxidizing agent.
        "0": "<span class=\"chem\">Mg^2+</span>은 반쪽 반응식의 왼쪽에 있어요. 전자를 얻을 수만 있으므로 (매우 약한) 산화제예요.",
        // EN (option B): Silver is the reduced form with the most positive <i>E</i><sup>⦵</sup>, so it is the weakest reducing agent of the three metals.
        "1": "은은 <i>E</i><sup>⦵</sup>가 가장 양수인 환원된 형태이므로, 세 금속 중 가장 약한 환원제예요.",
        // EN (option C): <span class="chem">Ag^+</span> is the strongest oxidizing agent here, not a reducing agent.
        "2": "<span class=\"chem\">Ag^+</span>은 여기서 가장 강한 산화제이지 환원제가 아니에요.",
      },
    },

    // ── r3-2h-q005 · numeric · exam · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q005": {
      // EN: <p>A nickel half-cell, <span class="chem">Ni^2+(aq) | Ni(s)</span>, is connected to a standard hydrogen electrode under standard conditions. The voltmeter reads 0.26 V, and the nickel electrode is the negative electrode.</p><p>Deduce the standard electrode potential of the nickel half-cell, in V.</p>
      stem: "<p>니켈 반쪽 전지 <span class=\"chem\">Ni^2+(aq) | Ni(s)</span>를 표준 조건에서 표준 수소 전극에 연결했습니다. 전압계는 0.26 V를 가리키고, 니켈 전극이 (−)극입니다.</p><p>니켈 반쪽 전지의 표준 전극 전위를 V 단위로 추론하시오 (deduce).</p>",
      hints: [
        // EN: The hydrogen electrode is 0.00 V, so the reading is the size of <i>E</i><sup>⦵</sup>.
        "수소 전극은 0.00 V이므로 눈금은 <i>E</i><sup>⦵</sup>의 크기예요.",
        // EN: If the metal electrode is negative, electrons leave it: it is oxidized more readily than H<sub>2</sub>. What sign does that give?
        "금속 전극이 (−)극이면 전자가 그 전극에서 나가요. H<sub>2</sub>보다 더 쉽게 산화된다는 뜻이에요. 그러면 부호는 무엇일까요?",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = 0.26 V; the nickel electrode is negative, so it is the anode.</div><div class="worked__math"><i>E</i><sup>⦵</sup>(Ni<sup>2+</sup>/Ni) = 0.00 − 0.26 = <b>−0.26 V</b></div><p>A half-cell that is negative against the hydrogen electrode has a negative <i>E</i><sup>⦵</sup>.</p>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = 0.26 V; 니켈 전극이 (−)극이므로 산화 전극이다.</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup>(Ni<sup>2+</sup>/Ni) = 0.00 − 0.26 = <b>−0.26 V</b></div><p>수소 전극에 대해 (−)인 반쪽 전지는 <i>E</i><sup>⦵</sup>가 음수예요.</p>",
    },

    // ── r3-2h-q006 · order · exam · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q006": {
      // EN: <p>Use the data booklet values: <span class="chem">Zn^2+</span> −0.76 V, <span class="chem">Fe^2+</span> (to Fe) −0.45 V, <span class="chem">Cu^2+</span> +0.34 V, <span class="chem">Ag^+</span> +0.80 V, <span class="chem">Cl2</span> +1.36 V.</p><p>Put these species in order of strength as oxidizing agents, <strong>weakest first</strong>.</p>
      stem: "<p>데이터 부클릿 값을 이용하시오: <span class=\"chem\">Zn^2+</span> −0.76 V, <span class=\"chem\">Fe^2+</span> (Fe로) −0.45 V, <span class=\"chem\">Cu^2+</span> +0.34 V, <span class=\"chem\">Ag^+</span> +0.80 V, <span class=\"chem\">Cl2</span> +1.36 V.</p><p>이 화학종을 산화제로서의 세기 순서로 놓으시오. <strong>가장 약한 것부터</strong>.</p>",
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
        "다섯 가지 모두 반쪽 반응식의 왼쪽에 있으므로 모두 산화제예요.",
        // EN: The more positive <i>E</i><sup>⦵</sup>, the stronger the oxidizing agent.
        "<i>E</i><sup>⦵</sup>가 더 양수일수록 더 강한 산화제예요.",
      ],
      // EN: <p>Order of <i>E</i><sup>⦵</sup> from most negative to most positive: <span class="chem">Zn^2+</span> (−0.76) &lt; <span class="chem">Fe^2+</span> (−0.45) &lt; <span class="chem">Cu^2+</span> (+0.34) &lt; <span class="chem">Ag^+</span> (+0.80) &lt; <span class="chem">Cl2</span> (+1.36).</p>
      solution: "<p><i>E</i><sup>⦵</sup>를 가장 음수인 것부터 가장 양수인 것 순으로: <span class=\"chem\">Zn^2+</span> (−0.76) &lt; <span class=\"chem\">Fe^2+</span> (−0.45) &lt; <span class=\"chem\">Cu^2+</span> (+0.34) &lt; <span class=\"chem\">Ag^+</span> (+0.80) &lt; <span class=\"chem\">Cl2</span> (+1.36).</p>",
    },

    // ── r3-2h-q007 · short · exam · AHL · Reactivity 3.2.12 · 2 marks
    "r3-2h-q007": {
      // EN: <p>Explain why standard electrode potentials are measured against a standard hydrogen electrode, rather than measured for each half-cell on its own.</p>
      stem: "<p>표준 전극 전위를 반쪽 전지마다 따로 측정하지 않고 표준 수소 전극을 기준으로 측정하는 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: What does a voltmeter actually measure?
        "전압계는 실제로 무엇을 측정할까요?",
        // EN: Why does every value need the same partner?
        "모든 값에 같은 짝이 필요한 이유는 무엇일까요?",
      ],
      // EN: <p>Only a difference in potential between two electrodes can be measured. Choosing one reference half-cell and calling it 0.00 V lets every other half-cell be given a value on the same scale.</p>
      solution: "<p>두 전극 사이의 전위차만 측정할 수 있어요. 기준 반쪽 전지 하나를 정해 0.00 V라고 하면, 다른 모든 반쪽 전지에 같은 눈금 위의 값을 줄 수 있어요.</p>",
      // EN: <p>A voltmeter can only measure a potential <em>difference</em>, which needs a complete circuit of two half-cells. The potential of one half-cell alone cannot be measured. So a reference half-cell, the standard hydrogen electrode, is given a potential of 0.00 V, and every other half-cell is measured against it under standard conditions.</p>
      answer: "<p>전압계는 전위<em>차</em>만 측정할 수 있고, 이를 위해서는 반쪽 전지 두 개로 이루어진 완전한 회로가 필요해요. 반쪽 전지 하나만의 전위는 측정할 수 없어요. 그래서 기준 반쪽 전지인 표준 수소 전극의 전위를 0.00 V로 정하고, 다른 모든 반쪽 전지를 표준 조건에서 이것을 기준으로 측정해요.</p>",
      markscheme: [
        // EN: The potential of a single half-cell cannot be measured / only a potential difference between two half-cells can be measured.
        "반쪽 전지 하나의 전위는 측정할 수 없다 / 반쪽 전지 두 개 사이의 전위차만 측정할 수 있다.",
        // EN: The hydrogen electrode is a reference assigned 0.00 V, so all values are measured relative to it (and can be compared).
        "수소 전극은 0.00 V로 정한 기준이므로 모든 값을 이것에 상대적으로 측정한다(그리고 서로 비교할 수 있다).",
      ],
    },

    // ── r3-2h-q008 · multi · exam · AHL · Reactivity 3.2.12 · 2 marks
    "r3-2h-q008": {
      // EN: <p>Half-cell X has a more positive standard electrode potential than half-cell Y. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>반쪽 전지 X의 표준 전극 전위가 반쪽 전지 Y보다 더 양수입니다. 옳은 설명을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: The oxidized form in X is a stronger oxidizing agent than the oxidized form in Y.
        "X의 산화된 형태는 Y의 산화된 형태보다 더 강한 산화제이다.",
        // EN: The reduced form in X is a weaker reducing agent than the reduced form in Y.
        "X의 환원된 형태는 Y의 환원된 형태보다 더 약한 환원제이다.",
        // EN: In a cell made from X and Y, X is the positive electrode.
        "X와 Y로 만든 전지에서 X가 (+)극이다.",
        // EN: The reaction at X is faster than the reaction at Y.
        "X에서의 반응이 Y에서의 반응보다 빠르다.",
        // EN: If the half-equation of X is doubled, its <i>E</i><sup>⦵</sup> is doubled.
        "X의 반쪽 반응식을 2배 하면 <i>E</i><sup>⦵</sup>도 2배가 된다.",
      ],
      hints: [
        // EN: A more positive <i>E</i><sup>⦵</sup> means the left-hand species is more easily reduced.
        "<i>E</i><sup>⦵</sup>가 더 양수이면 왼쪽 화학종이 더 쉽게 환원돼요.",
        // EN: One of the wrong statements is about kinetics, the other about stoichiometry.
        "틀린 설명 중 하나는 반응 속도에 관한 것이고, 다른 하나는 화학량론에 관한 것이에요.",
      ],
      // EN: <p>More positive <i>E</i><sup>⦵</sup>: the oxidized form is more easily reduced (stronger oxidizing agent), so the reduced form gives up electrons less readily (weaker reducing agent). In a cell, reduction happens at X, the positive electrode. <i>E</i><sup>⦵</sup> says nothing about rate, and it is not multiplied by coefficients.</p>
      solution: "<p><i>E</i><sup>⦵</sup>가 더 양수이면 산화된 형태가 더 쉽게 환원되므로(더 강한 산화제), 환원된 형태는 전자를 덜 쉽게 내놓아요(더 약한 환원제). 전지에서는 X에서 환원이 일어나므로 X가 (+)극이에요. <i>E</i><sup>⦵</sup>는 속도에 대해 아무것도 말해 주지 않고, 계수를 곱하지도 않아요.</p>",
      misconception: {
        // EN (option D): <i>E</i><sup>⦵</sup> values tell you about the position of equilibrium and spontaneity. They say nothing about rate.
        "3": "<i>E</i><sup>⦵</sup> 값은 평형의 위치와 자발성을 알려 줘요. 속도에 대해서는 아무것도 말해 주지 않아요.",
        // EN (option E): <i>E</i><sup>⦵</sup> does not depend on the amount: it is the same however the half-equation is multiplied.
        "4": "<i>E</i><sup>⦵</sup>는 양에 따라 달라지지 않아요. 반쪽 반응식에 어떤 수를 곱해도 같아요.",
      },
    },

    // ── r3-2h-q009 · numeric · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q009": {
      // EN: <p>A voltaic cell is made from a zinc half-cell and a silver half-cell under standard conditions.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div><p>Calculate the standard cell potential, <i>E</i><sup>⦵</sup><sub>cell</sub>, in V.</p>
      stem: "<p>표준 조건에서 아연 반쪽 전지와 은 반쪽 전지로 볼타 전지를 만들었습니다.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div><p>표준 전지 전위 <i>E</i><sup>⦵</sup><sub>cell</sub>을 V 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: The half-cell with the more positive <i>E</i><sup>⦵</sup> is the cathode.
        "<i>E</i><sup>⦵</sup>가 더 양수인 반쪽 전지가 환원 전극이에요.",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode).
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(환원 전극) − <i>E</i><sup>⦵</sup>(산화 전극).",
      ],
      // EN: <div class="worked__math">Cathode: Ag (+0.80 V). Anode: Zn (−0.76 V).</div><div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (−0.76) = <b>+1.56 V</b></div>
      solution: "<div class=\"worked__math\">환원 전극: Ag (+0.80 V). 산화 전극: Zn (−0.76 V).</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (−0.76) = <b>+1.56 V</b></div>",
    },

    // ── r3-2h-q010 · mcq · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q010": {
      // EN: <p>A voltaic cell is made from a magnesium half-cell (<i>E</i><sup>⦵</sup> = −2.37 V) and a copper half-cell (<i>E</i><sup>⦵</sup> = +0.34 V). Which row is correct?</p>
      stem: "<p>마그네슘 반쪽 전지(<i>E</i><sup>⦵</sup> = −2.37 V)와 구리 반쪽 전지(<i>E</i><sup>⦵</sup> = +0.34 V)로 볼타 전지를 만들었습니다. 옳은 것은 어느 줄입니까?</p>",
      options: [
        // EN: Copper electrode: positive, cathode
        "구리 전극: (+)극, 환원 전극",
        // EN: Copper electrode: negative, anode
        "구리 전극: (−)극, 산화 전극",
        // EN: Magnesium electrode: positive, cathode
        "마그네슘 전극: (+)극, 환원 전극",
        // EN: Magnesium electrode: positive, anode
        "마그네슘 전극: (+)극, 산화 전극",
      ],
      hints: [
        // EN: The more positive <i>E</i><sup>⦵</sup> is reduced.
        "<i>E</i><sup>⦵</sup>가 더 양수인 쪽이 환원돼요.",
        // EN: In a voltaic cell: cathode positive, anode negative.
        "볼타 전지에서는 환원 전극이 (+)극, 산화 전극이 (−)극이에요.",
      ],
      // EN: <p><span class="chem">Cu^2+</span> has the more positive <i>E</i><sup>⦵</sup>, so it is reduced at the copper electrode. Reduction happens at the cathode, which is the positive electrode of a voltaic cell. Magnesium is oxidized at the negative anode.</p>
      solution: "<p><span class=\"chem\">Cu^2+</span>의 <i>E</i><sup>⦵</sup>가 더 양수이므로 구리 전극에서 환원돼요. 환원은 환원 전극에서 일어나고, 환원 전극은 볼타 전지의 (+)극이에요. 마그네슘은 (−)극인 산화 전극에서 산화돼요.</p>",
      misconception: {
        // EN (option B): Copper has the more positive <i>E</i><sup>⦵</sup>, so <span class="chem">Cu^2+</span> is reduced there. Reduction happens at the cathode.
        "1": "구리의 <i>E</i><sup>⦵</sup>가 더 양수이므로 그곳에서 <span class=\"chem\">Cu^2+</span>이 환원돼요. 환원은 환원 전극에서 일어나요.",
        // EN (option C): Magnesium has the more negative <i>E</i><sup>⦵</sup>, so it is oxidized. Oxidation happens at the anode.
        "2": "마그네슘의 <i>E</i><sup>⦵</sup>가 더 음수이므로 산화돼요. 산화는 산화 전극에서 일어나요.",
        // EN (option D): In a voltaic cell the anode is the negative electrode. (In an electrolytic cell it is positive.)
        "3": "볼타 전지에서 산화 전극은 (−)극이에요. (전기 분해 전지에서는 (+)극이에요.)",
      },
    },

    // ── r3-2h-q011 · mcq · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q011": {
      // EN: <p>In a voltaic cell made from a lead half-cell (<i>E</i><sup>⦵</sup> = −0.13 V) and a silver half-cell (<i>E</i><sup>⦵</sup> = +0.80 V), how do electrons move?</p>
      stem: "<p>납 반쪽 전지(<i>E</i><sup>⦵</sup> = −0.13 V)와 은 반쪽 전지(<i>E</i><sup>⦵</sup> = +0.80 V)로 만든 볼타 전지에서 전자는 어떻게 움직입니까?</p>",
      options: [
        // EN: From silver to lead, through the external wire
        "외부 도선을 통해 은에서 납으로",
        // EN: From lead to silver, through the external wire
        "외부 도선을 통해 납에서 은으로",
        // EN: From lead to silver, through the salt bridge
        "염다리를 통해 납에서 은으로",
        // EN: From silver to lead, through the salt bridge
        "염다리를 통해 은에서 납으로",
      ],
      hints: [
        // EN: Which metal is oxidized? It gives away the electrons.
        "어느 금속이 산화될까요? 그 금속이 전자를 내놓아요.",
        // EN: What carries the current in the salt bridge?
        "염다리에서는 무엇이 전류를 나를까요?",
      ],
      // EN: <p>Lead (−0.13 V) is oxidized: <span class="chem">Pb -> Pb^2+ + 2e-</span>. The electrons travel through the external wire to the silver electrode, where <span class="chem">Ag^+</span> is reduced. Ions, not electrons, move through the salt bridge.</p>
      solution: "<p>납(−0.13 V)이 산화돼요: <span class=\"chem\">Pb -> Pb^2+ + 2e-</span>. 전자는 외부 도선을 따라 은 전극으로 가고, 그곳에서 <span class=\"chem\">Ag^+</span>이 환원돼요. 염다리에서 움직이는 것은 전자가 아니라 이온이에요.</p>",
      misconception: {
        // EN (option A): Electrons leave the anode, where oxidation happens. Lead has the more negative <i>E</i><sup>⦵</sup>, so lead is the anode.
        "0": "전자는 산화가 일어나는 산화 전극에서 나가요. 납의 <i>E</i><sup>⦵</sup>가 더 음수이므로 납이 산화 전극이에요.",
        // EN (option C): Electrons never travel through the salt bridge. Ions move in the salt bridge; electrons move in the wire.
        "2": "전자는 염다리를 통해 이동하지 않아요. 염다리에서는 이온이, 도선에서는 전자가 움직여요.",
        // EN (option D): Electrons do not move through the salt bridge, and they flow from the anode (lead), not from silver.
        "3": "전자는 염다리를 통해 이동하지 않고, 은이 아니라 산화 전극(납)에서 흘러나와요.",
      },
    },

    // ── r3-2h-q012 · mcq · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q012": {
      // EN: <p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub> for this reaction under standard conditions.</p><p><span class="chem">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Al^3+ + 3e- <=> Al</span></td><td class="num">−1.66</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div>
      stem: "<p>표준 조건에서 이 반응의 <i>E</i><sup>⦵</sup><sub>cell</sub>을 계산하시오.</p><p><span class=\"chem\">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Al^3+ + 3e- <=> Al</span></td><td class=\"num\">−1.66</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div>",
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
        "은 이온이 환원되고(환원 전극), 알루미늄이 산화돼요(산화 전극).",
        // EN: Do not multiply by 3.
        "3을 곱하지 마세요.",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode)</div><div class="worked__math">= +0.80 − (−1.66) = <b>+2.46 V</b></div><p>The coefficient 3 balances the electrons. It does not change <i>E</i><sup>⦵</sup>.</p>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(환원 전극) − <i>E</i><sup>⦵</sup>(산화 전극)</div><div class=\"worked__math\">= +0.80 − (−1.66) = <b>+2.46 V</b></div><p>계수 3은 전자 수를 맞추기 위한 거예요. <i>E</i><sup>⦵</sup>는 바뀌지 않아요.</p>",
      misconception: {
        // EN (option A): This adds the two values as written: +0.80 + (−1.66). Subtract the anode value from the cathode value instead.
        "0": "적힌 두 값을 더한 것이에요: +0.80 + (−1.66). 환원 전극 값에서 산화 전극 값을 빼야 해요.",
        // EN (option B): The sign of the aluminium value has been lost. +0.80 − (−1.66) is +0.80 + 1.66.
        "1": "알루미늄 값의 부호가 사라졌어요. +0.80 − (−1.66)은 +0.80 + 1.66이에요.",
        // EN (option D): This multiplies the silver value by 3. <i>E</i><sup>⦵</sup> values are never multiplied by the coefficients.
        "3": "은의 값에 3을 곱한 것이에요. <i>E</i><sup>⦵</sup> 값에는 계수를 절대 곱하지 않아요.",
      },
    },

    // ── r3-2h-q013 · mcq · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q013": {
      // EN: <p>Use the data booklet values below. Which reaction is spontaneous under standard conditions?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">2H^+ + 2e- <=> H2</span></td><td class="num">0.00</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div>
      stem: "<p>아래 데이터 부클릿 값을 이용하시오. 표준 조건에서 자발적인 반응은 어느 것입니까?</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">2H^+ + 2e- <=> H2</span></td><td class=\"num\">0.00</td></tr><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div>",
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
        "각 반응식에서 환원되는 화학종과 산화되는 화학종을 찾으세요.",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(species reduced) − <i>E</i><sup>⦵</sup>(species oxidized). Spontaneous if positive.
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(환원되는 화학종) − <i>E</i><sup>⦵</sup>(산화되는 화학종). 양수이면 자발적이에요.",
      ],
      // EN: <div class="worked__math">Br<sub>2</sub> is reduced (+1.07 V); I<sup>−</sup> is oxidized (+0.54 V).</div><div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.07 − (+0.54) = +0.53 V, positive, so spontaneous.</div><p>The other three all give a negative <i>E</i><sup>⦵</sup><sub>cell</sub>.</p>
      solution: "<div class=\"worked__math\">Br<sub>2</sub>은 환원된다(+1.07 V); I<sup>−</sup>은 산화된다(+0.54 V).</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.07 − (+0.54) = +0.53 V, 양수이므로 자발적이다.</div><p>나머지 세 반응은 모두 <i>E</i><sup>⦵</sup><sub>cell</sub>이 음수예요.</p>",
      misconception: {
        // EN (option B): Here <span class="chem">I2</span> would oxidize <span class="chem">Cl^-</span>. <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.36) = −0.82 V, so it does not happen. The reverse is spontaneous.
        "1": "여기서는 <span class=\"chem\">I2</span>이 <span class=\"chem\">Cl^-</span>을 산화하는 거예요. <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.36) = −0.82 V이므로 일어나지 않아요. 역반응이 자발적이에요.",
        // EN (option C): Here <span class="chem">H^+</span> would oxidize copper. <i>E</i><sup>⦵</sup><sub>cell</sub> = 0.00 − (+0.34) = −0.34 V. Copper does not react with dilute acids.
        "2": "여기서는 <span class=\"chem\">H^+</span>이 구리를 산화하는 거예요. <i>E</i><sup>⦵</sup><sub>cell</sub> = 0.00 − (+0.34) = −0.34 V. 구리는 묽은 산과 반응하지 않아요.",
        // EN (option D): Here <span class="chem">I2</span> would oxidize <span class="chem">Br^-</span>. <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.07) = −0.53 V, so it is not spontaneous.
        "3": "여기서는 <span class=\"chem\">I2</span>이 <span class=\"chem\">Br^-</span>을 산화하는 거예요. <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.07) = −0.53 V이므로 자발적이지 않아요.",
      },
    },

    // ── r3-2h-q014 · numeric · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q014": {
      // EN: <p>Chlorine oxidizes iron(II) ions:</p><p><span class="chem">Cl2(aq) + 2Fe^2+(aq) -> 2Cl^-(aq) + 2Fe^3+(aq)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div><p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub> for this reaction, in V.</p>
      stem: "<p>염소가 철(II) 이온을 산화합니다.</p><p><span class=\"chem\">Cl2(aq) + 2Fe^2+(aq) -> 2Cl^-(aq) + 2Fe^3+(aq)</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span></td><td class=\"num\">+0.77</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div><p>이 반응의 <i>E</i><sup>⦵</sup><sub>cell</sub>을 V 단위로 계산하시오.</p>",
      hints: [
        // EN: Chlorine is reduced. Which half-equation is reversed?
        "염소가 환원돼요. 어느 반쪽 반응식을 거꾸로 써야 할까요?",
        // EN: Do not multiply the iron value by 2.
        "철의 값에 2를 곱하지 마세요.",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(Cl<sub>2</sub>/Cl<sup>−</sup>) − <i>E</i><sup>⦵</sup>(Fe<sup>3+</sup>/Fe<sup>2+</sup>)</div><div class="worked__math">= +1.36 − (+0.77) = <b>+0.59 V</b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(Cl<sub>2</sub>/Cl<sup>−</sup>) − <i>E</i><sup>⦵</sup>(Fe<sup>3+</sup>/Fe<sup>2+</sup>)</div><div class=\"worked__math\">= +1.36 − (+0.77) = <b>+0.59 V</b></div>",
    },

    // ── r3-2h-q015 · short · exam · AHL · Reactivity 3.2.13 · 3 marks
    "r3-2h-q015": {
      // EN: <p>A student wants to know whether acidified potassium manganate(VII) can oxidize chloride ions to chlorine under standard conditions.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr><tr><td><span class="chem">MnO4^- + 8H^+ + 5e- <=> Mn^2+ + 4H2O</span></td><td class="num">+1.51</td></tr></tbody></table></div><p>Deduce whether the reaction is spontaneous. Include the overall equation and <i>E</i><sup>⦵</sup><sub>cell</sub>.</p>
      stem: "<p>한 학생이 표준 조건에서 산성화한 과망가니즈산 포타슘(manganate(VII)) 용액이 염화 이온을 염소로 산화할 수 있는지 알고 싶어 합니다.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr><tr><td><span class=\"chem\">MnO4^- + 8H^+ + 5e- <=> Mn^2+ + 4H2O</span></td><td class=\"num\">+1.51</td></tr></tbody></table></div><p>이 반응이 자발적인지 추론하시오 (deduce). 전체 반응식과 <i>E</i><sup>⦵</sup><sub>cell</sub>을 포함하시오.</p>",
      hints: [
        // EN: Manganate(VII) has the more positive <i>E</i><sup>⦵</sup>, so it is the one that is reduced.
        "망가니즈산(VII) 이온의 <i>E</i><sup>⦵</sup>가 더 양수이므로 환원되는 쪽이에요.",
        // EN: To balance: the manganese half-equation uses 5 electrons, the chlorine one 2. Find the lowest common multiple.
        "균형을 맞추려면 망가니즈 반쪽 반응식은 전자 5개, 염소 반쪽 반응식은 전자 2개를 써요. 최소공배수를 찾으세요.",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V → spontaneous</div><div class="worked__math">×2: <span class="chem">2MnO4^- + 16H^+ + 10e- -> 2Mn^2+ + 8H2O</span></div><div class="worked__math">×5: <span class="chem">10Cl^- -> 5Cl2 + 10e-</span></div><div class="worked__math"><span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V → 자발적</div><div class=\"worked__math\">×2: <span class=\"chem\">2MnO4^- + 16H^+ + 10e- -> 2Mn^2+ + 8H2O</span></div><div class=\"worked__math\">×5: <span class=\"chem\">10Cl^- -> 5Cl2 + 10e-</span></div><div class=\"worked__math\"><span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></div>",
      // EN: <p><span class="chem">MnO4^-</span> is reduced and <span class="chem">Cl^-</span> is oxidized. <i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V. This is positive, so the reaction is spontaneous under standard conditions.</p><p><span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></p>
      answer: "<p><span class=\"chem\">MnO4^-</span>은 환원되고 <span class=\"chem\">Cl^-</span>은 산화돼요. <i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V. 양수이므로 표준 조건에서 반응은 자발적이에요.</p><p><span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></p>",
      markscheme: [
        // EN: <span class="chem">MnO4^-</span> is reduced / is the oxidizing agent AND <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.15 V.
        "<span class=\"chem\">MnO4^-</span>이 환원된다 / 산화제이다, 그리고 <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.15 V.",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> is positive, so the reaction is spontaneous (under standard conditions).
        "<i>E</i><sup>⦵</sup><sub>cell</sub>이 양수이므로 반응은 (표준 조건에서) 자발적이다.",
        // EN: Balanced equation: <span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span>.
        "균형 잡힌 반응식: <span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span>.",
      ],
    },

    // ── r3-2h-q016 · numeric · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q016": {
      // EN: <p>A half-cell of an unknown metal M in a 1.00 <span class="unit">mol dm-3</span> solution of <span class="chem">M^2+</span> is connected to a standard copper half-cell (<i>E</i><sup>⦵</sup> = +0.34 V). The cell potential is 1.52 V, and the copper electrode is positive.</p><p>Determine the standard electrode potential of the <span class="chem">M^2+</span> / M half-cell, in V.</p>
      stem: "<p>미지의 금속 M의 반쪽 전지를 <span class=\"chem\">M^2+</span> 1.00 <span class=\"unit\">mol dm-3</span> 용액에 담가 표준 구리 반쪽 전지(<i>E</i><sup>⦵</sup> = +0.34 V)에 연결했습니다. 전지 전위는 1.52 V이고, 구리 전극이 (+)극입니다.</p><p><span class=\"chem\">M^2+</span> / M 반쪽 전지의 표준 전극 전위를 V 단위로 구하시오 (determine).</p>",
      hints: [
        // EN: Copper is the cathode, so M is the anode.
        "구리가 환원 전극이므로 M은 산화 전극이에요.",
        // EN: Rearrange <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode).
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(환원 전극) − <i>E</i><sup>⦵</sup>(산화 전극)을 정리하세요.",
      ],
      // EN: <div class="worked__math">1.52 = +0.34 − <i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M)</div><div class="worked__math"><i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M) = 0.34 − 1.52 = <b>−1.18 V</b></div><p>This matches manganese in the data booklet.</p>
      solution: "<div class=\"worked__math\">1.52 = +0.34 − <i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M)</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M) = 0.34 − 1.52 = <b>−1.18 V</b></div><p>데이터 부클릿의 망가니즈와 일치해요.</p>",
    },

    // ── r3-2h-q017 · multi · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q017": {
      // EN: <p>Use the data booklet values below.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Fe^2+ + 2e- <=> Fe</span></td><td class="num">−0.45</td></tr><tr><td><span class="chem">Ni^2+ + 2e- <=> Ni</span></td><td class="num">−0.26</td></tr><tr><td><span class="chem">2H^+ + 2e- <=> H2</span></td><td class="num">0.00</td></tr><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr></tbody></table></div><p>Which species can reduce <span class="chem">I2</span> to <span class="chem">I^-</span> but <strong>cannot</strong> reduce <span class="chem">Fe^2+</span> to <span class="chem">Fe</span>, under standard conditions? Select <strong>all</strong> that apply.</p>
      stem: "<p>아래 데이터 부클릿 값을 이용하시오.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Fe^2+ + 2e- <=> Fe</span></td><td class=\"num\">−0.45</td></tr><tr><td><span class=\"chem\">Ni^2+ + 2e- <=> Ni</span></td><td class=\"num\">−0.26</td></tr><tr><td><span class=\"chem\">2H^+ + 2e- <=> H2</span></td><td class=\"num\">0.00</td></tr><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span></td><td class=\"num\">+0.77</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr></tbody></table></div><p>표준 조건에서 <span class=\"chem\">I2</span>을 <span class=\"chem\">I^-</span>으로 환원할 수 있지만 <span class=\"chem\">Fe^2+</span>을 <span class=\"chem\">Fe</span>로 환원할 수는 <strong>없는</strong> 화학종은 무엇입니까? 해당하는 것을 <strong>모두</strong> 고르시오.</p>",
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
        "<span class=\"chem\">I2</span>을 환원하려면 환원제의 반쪽 반응식 <i>E</i><sup>⦵</sup>가 +0.54 V보다 덜 양수여야 해요.",
        // EN: To be unable to reduce <span class="chem">Fe^2+</span>, its <i>E</i><sup>⦵</sup> must be more positive than −0.45 V.
        "<span class=\"chem\">Fe^2+</span>을 환원하지 못하려면 그 <i>E</i><sup>⦵</sup>가 −0.45 V보다 더 양수여야 해요.",
      ],
      // EN: <p>The reducing agent must come from a half-equation with <i>E</i><sup>⦵</sup> between −0.45 V and +0.54 V. These are Ni (−0.26 V), H<sub>2</sub> (0.00 V) and Cu (+0.34 V). Zn is too strong; <span class="chem">Fe^2+</span> and <span class="chem">Br^-</span> are too weak.</p>
      solution: "<p>환원제는 <i>E</i><sup>⦵</sup>가 −0.45 V와 +0.54 V 사이인 반쪽 반응식에서 나와야 해요. Ni(−0.26 V), H<sub>2</sub>(0.00 V), Cu(+0.34 V)가 그래요. Zn은 너무 강하고, <span class=\"chem\">Fe^2+</span>과 <span class=\"chem\">Br^-</span>은 너무 약해요.</p>",
      misconception: {
        // EN (option A): Zinc (−0.76 V) is below iron on the ladder, so it is a strong enough reducing agent to reduce <span class="chem">Fe^2+</span> as well.
        "0": "아연(−0.76 V)은 사다리에서 철보다 아래에 있으므로 <span class=\"chem\">Fe^2+</span>도 환원할 만큼 강한 환원제예요.",
        // EN (option E): <span class="chem">Fe^2+</span> as a reducing agent belongs to the +0.77 V half-equation. That is above iodine, so it cannot reduce <span class="chem">I2</span>.
        "4": "환원제로서의 <span class=\"chem\">Fe^2+</span>은 +0.77 V 반쪽 반응식에 속해요. 이것은 아이오딘보다 위에 있으므로 <span class=\"chem\">I2</span>을 환원할 수 없어요.",
        // EN (option F): <span class="chem">Br^-</span> belongs to the +1.07 V half-equation, above iodine, so it cannot reduce <span class="chem">I2</span>.
        "5": "<span class=\"chem\">Br^-</span>은 +1.07 V 반쪽 반응식에 속하고 아이오딘보다 위에 있으므로 <span class=\"chem\">I2</span>을 환원할 수 없어요.",
      },
    },

    // ── r3-2h-q018 · short · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q018": {
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> for the reaction between magnesium and water is large and positive. Yet a piece of magnesium ribbon in cold water shows almost no visible reaction.</p><p>Suggest two reasons why a positive <i>E</i><sup>⦵</sup><sub>cell</sub> does not guarantee that a reaction will be seen.</p>
      stem: "<p>마그네슘과 물의 반응에서 <i>E</i><sup>⦵</sup><sub>cell</sub>은 큰 양수입니다. 그런데 찬물 속 마그네슘 리본은 눈에 띄는 반응을 거의 보이지 않습니다.</p><p><i>E</i><sup>⦵</sup><sub>cell</sub>이 양수여도 반응이 눈에 보인다고 보장되지 않는 이유를 두 가지 제안하시오 (suggest).</p>",
      hints: [
        // EN: Think about kinetics (Reactivity 2.2).
        "반응 속도론(Reactivity 2.2)을 생각해 보세요.",
        // EN: What conditions does a "standard" value assume?
        "“표준” 값은 어떤 조건을 가정할까요?",
      ],
      // EN: <p>Spontaneous does not mean fast. A high activation energy or a protective surface layer can make a favourable reaction too slow to see. And <i>E</i><sup>⦵</sup><sub>cell</sub> is calculated for standard conditions, which may not apply.</p>
      solution: "<p>자발적이라고 해서 빠른 것은 아니에요. 활성화 에너지가 높거나 보호하는 표면층이 있으면 유리한 반응도 너무 느려서 보이지 않을 수 있어요. 또 <i>E</i><sup>⦵</sup><sub>cell</sub>은 표준 조건에서 계산한 값인데, 실제 조건은 그렇지 않을 수 있어요.</p>",
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> shows that a reaction is thermodynamically favourable, but says nothing about its rate: the activation energy may be high, so the reaction is very slow (here a surface oxide layer also protects the metal). Also, <i>E</i><sup>⦵</sup><sub>cell</sub> applies to standard conditions; real concentrations, pressures or temperature may differ.</p>
      answer: "<p><i>E</i><sup>⦵</sup><sub>cell</sub>은 반응이 열역학적으로 유리하다는 것을 보여 주지만 속도에 대해서는 아무것도 말해 주지 않아요. 활성화 에너지가 높아서 반응이 매우 느릴 수 있어요(여기서는 표면 산화물 층도 금속을 보호해요). 또 <i>E</i><sup>⦵</sup><sub>cell</sub>은 표준 조건에 적용되는데, 실제 농도, 압력, 온도는 다를 수 있어요.</p>",
      markscheme: [
        // EN: <i>E</i><sup>⦵</sup> / <i>E</i><sup>⦵</sup><sub>cell</sub> gives no information about rate / the activation energy may be high / the reaction may be very slow (accept: a protective oxide layer).
        "<i>E</i><sup>⦵</sup> / <i>E</i><sup>⦵</sup><sub>cell</sub>은 속도에 대한 정보를 주지 않는다 / 활성화 에너지가 높을 수 있다 / 반응이 매우 느릴 수 있다 (인정: 보호하는 산화물 층).",
        // EN: Conditions are not standard (concentration, pressure or temperature differ from standard values).
        "조건이 표준 조건이 아니다(농도, 압력, 온도가 표준값과 다르다).",
      ],
    },

    // ── r3-2h-q019 · mcq · foundation · AHL · Reactivity 3.2.14 · 1 mark
    "r3-2h-q019": {
      // EN: <p>A redox reaction has a positive <i>E</i><sup>⦵</sup><sub>cell</sub>. What can be deduced about Δ<i>G</i><sup>⦵</sup> for the reaction?</p>
      stem: "<p>어떤 산화·환원 반응의 <i>E</i><sup>⦵</sup><sub>cell</sub>이 양수입니다. 이 반응의 Δ<i>G</i><sup>⦵</sup>에 대해 무엇을 추론할 수 있습니까?</p>",
      options: [
        // EN: Δ<i>G</i><sup>⦵</sup> is positive, so the reaction is spontaneous.
        "Δ<i>G</i><sup>⦵</sup>은 양수이므로 반응은 자발적이다.",
        // EN: Δ<i>G</i><sup>⦵</sup> is negative, so the reaction is spontaneous.
        "Δ<i>G</i><sup>⦵</sup>은 음수이므로 반응은 자발적이다.",
        // EN: Δ<i>G</i><sup>⦵</sup> is positive, so the reaction is not spontaneous.
        "Δ<i>G</i><sup>⦵</sup>은 양수이므로 반응은 자발적이지 않다.",
        // EN: Δ<i>G</i><sup>⦵</sup> is zero.
        "Δ<i>G</i><sup>⦵</sup>은 0이다.",
      ],
      hints: [
        // EN: Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. <i>n</i> and <i>F</i> are always positive.
        "Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. <i>n</i>과 <i>F</i>는 항상 양수예요.",
      ],
      // EN: <p>Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. With <i>n</i> and <i>F</i> positive, a positive <i>E</i><sup>⦵</sup><sub>cell</sub> gives a negative Δ<i>G</i><sup>⦵</sup>: the reaction is spontaneous.</p>
      solution: "<p>Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. <i>n</i>과 <i>F</i>가 양수이므로 <i>E</i><sup>⦵</sup><sub>cell</sub>이 양수이면 Δ<i>G</i><sup>⦵</sup>은 음수예요. 반응은 자발적이에요.</p>",
      misconception: {
        // EN (option A): A spontaneous reaction has a negative Δ<i>G</i><sup>⦵</sup> (Reactivity 1.4). The two signs are linked by the minus sign in Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>.
        "0": "자발적인 반응은 Δ<i>G</i><sup>⦵</sup>이 음수예요(Reactivity 1.4). 두 부호는 Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>의 마이너스 부호로 연결돼요.",
        // EN (option C): Because of the minus sign in Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>, a positive <i>E</i><sup>⦵</sup><sub>cell</sub> gives a negative Δ<i>G</i><sup>⦵</sup>.
        "2": "Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>의 마이너스 부호 때문에 <i>E</i><sup>⦵</sup><sub>cell</sub>이 양수이면 Δ<i>G</i><sup>⦵</sup>은 음수예요.",
        // EN (option D): Δ<i>G</i><sup>⦵</sup> is zero only when <i>E</i><sup>⦵</sup><sub>cell</sub> is zero.
        "3": "Δ<i>G</i><sup>⦵</sup>은 <i>E</i><sup>⦵</sup><sub>cell</sub>이 0일 때만 0이에요.",
      },
    },

    // ── r3-2h-q020 · numeric · foundation · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q020": {
      // EN: <p>For the reaction <span class="chem">Mg(s) + Cu^2+(aq) -> Mg^2+(aq) + Cu(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +2.71 V.</p><p>Calculate Δ<i>G</i><sup>⦵</sup>, in <span class="unit">kJ mol-1</span>. Use <i>F</i> = 9.65 × 10<sup>4</sup> <span class="unit">C mol-1</span>.</p>
      stem: "<p>반응 <span class=\"chem\">Mg(s) + Cu^2+(aq) -> Mg^2+(aq) + Cu(s)</span>에서 <i>E</i><sup>⦵</sup><sub>cell</sub> = +2.71 V입니다.</p><p>Δ<i>G</i><sup>⦵</sup>을 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. <i>F</i> = 9.65 × 10<sup>4</sup> <span class=\"unit\">C mol-1</span>을 쓰시오.</p>",
      hints: [
        // EN: How many electrons are transferred in the equation as written?
        "쓰인 반응식에서 전자가 몇 개 이동할까요?",
        // EN: Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> gives J mol<sup>−1</sup>. Divide by 1000 for kJ.
        "Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>은 J mol<sup>−1</sup>로 나와요. kJ로 바꾸려면 1000으로 나누세요.",
      ],
      // EN: <div class="worked__math"><i>n</i> = 2 (each Mg gives two electrons to one Cu<sup>2+</sup>)</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 2.71 = −523 030 J mol<sup>−1</sup></div><div class="worked__math">= <b>−523 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 2 (Mg 하나가 Cu<sup>2+</sup> 하나에 전자 2개를 준다)</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 2.71 = −523 030 J mol<sup>−1</sup></div><div class=\"worked__math\">= <b>−523 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r3-2h-q021 · numeric · exam · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q021": {
      // EN: <p>Chlorine reacts with bromide ions: <span class="chem">Cl2 + 2Br^- -> 2Cl^- + Br2</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div><p>Calculate Δ<i>G</i><sup>⦵</sup> for this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>염소는 브로민화 이온과 반응합니다: <span class=\"chem\">Cl2 + 2Br^- -> 2Cl^- + Br2</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div><p>이 반응의 Δ<i>G</i><sup>⦵</sup>을 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오.</p>",
      hints: [
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − (+1.07). Then find <i>n</i> from the equation.
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − (+1.07). 그다음 반응식에서 <i>n</i>을 구하세요.",
        // EN: Two electrons pass from 2Br<sup>−</sup> to Cl<sub>2</sub>.
        "전자 2개가 2Br<sup>−</sup>에서 Cl<sub>2</sub>로 이동해요.",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − 1.07 = +0.29 V</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.29 = −55 970 J mol<sup>−1</sup></div><div class="worked__math">= <b>−56.0 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − 1.07 = +0.29 V</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.29 = −55 970 J mol<sup>−1</sup></div><div class=\"worked__math\">= <b>−56.0 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r3-2h-q022 · mcq · exam · AHL · Reactivity 3.2.14 · 1 mark
    "r3-2h-q022": {
      // EN: <p>For <span class="chem">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +2.46 V. What is Δ<i>G</i><sup>⦵</sup>?</p>
      stem: "<p><span class=\"chem\">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span>에서 <i>E</i><sup>⦵</sup><sub>cell</sub> = +2.46 V입니다. Δ<i>G</i><sup>⦵</sup>은 얼마입니까?</p>",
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
        "<i>n</i>은 쓰인 반응식에서 이동한 전자의 수예요.",
      ],
      // EN: <div class="worked__math"><i>n</i> = 3</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −3 × 96 500 × 2.46 = −712 170 J mol<sup>−1</sup> = <b>−712 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 3</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −3 × 96 500 × 2.46 = −712 170 J mol<sup>−1</sup> = <b>−712 kJ mol<sup>−1</sup></b></div>",
      misconception: {
        // EN (option A): This uses <i>n</i> = 1. Each aluminium atom loses three electrons, one to each of three silver ions, so <i>n</i> = 3.
        "0": "<i>n</i> = 1을 쓴 거예요. 알루미늄 원자 하나는 전자 3개를 잃고, 은 이온 세 개에 하나씩 주므로 <i>n</i> = 3이에요.",
        // EN (option C): The minus sign has been lost. A positive <i>E</i><sup>⦵</sup><sub>cell</sub> always gives a negative Δ<i>G</i><sup>⦵</sup>.
        "2": "마이너스 부호가 사라졌어요. <i>E</i><sup>⦵</sup><sub>cell</sub>이 양수이면 Δ<i>G</i><sup>⦵</sup>은 항상 음수예요.",
        // EN (option D): This multiplies by 3 twice: once in <i>n</i> and once more by tripling <i>E</i><sup>⦵</sup><sub>cell</sub>. <i>E</i><sup>⦵</sup><sub>cell</sub> is never multiplied.
        "3": "3을 두 번 곱한 거예요. 한 번은 <i>n</i>에서, 또 한 번은 <i>E</i><sup>⦵</sup><sub>cell</sub>을 3배 해서예요. <i>E</i><sup>⦵</sup><sub>cell</sub>에는 곱하지 않아요.",
      },
    },

    // ── r3-2h-q023 · numeric · exam · AHL · Reactivity 3.2.14 · 3 marks
    "r3-2h-q023": {
      // EN: <p>Iron(III) ions oxidize iodide ions:</p><p><span class="chem">2Fe^3+(aq) + 2I^-(aq) -> 2Fe^2+(aq) + I2(aq)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr></tbody></table></div><p>Determine Δ<i>G</i><sup>⦵</sup> for this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>철(III) 이온이 아이오딘화 이온을 산화합니다.</p><p><span class=\"chem\">2Fe^3+(aq) + 2I^-(aq) -> 2Fe^2+(aq) + I2(aq)</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span></td><td class=\"num\">+0.77</td></tr></tbody></table></div><p>이 반응의 Δ<i>G</i><sup>⦵</sup>을 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오.</p>",
      hints: [
        // EN: First find <i>E</i><sup>⦵</sup><sub>cell</sub>. Which species is reduced?
        "먼저 <i>E</i><sup>⦵</sup><sub>cell</sub>을 구하세요. 어느 화학종이 환원될까요?",
        // EN: Two electrons are transferred in the equation as written.
        "쓰인 반응식에서 전자 2개가 이동해요.",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = +0.23 V</div><div class="worked__math"><i>n</i> = 2</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.23 = −44 390 J mol<sup>−1</sup> = <b>−44.4 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = +0.23 V</div><div class=\"worked__math\"><i>n</i> = 2</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.23 = −44 390 J mol<sup>−1</sup> = <b>−44.4 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r3-2h-q024 · short · challenge · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q024": {
      // EN: <p>Two equations describe the same reaction:</p><p>(1) <span class="chem">Cu + 2Ag^+ -> Cu^2+ + 2Ag</span></p><p>(2) <span class="chem">2Cu + 4Ag^+ -> 2Cu^2+ + 4Ag</span></p><p>Compare <i>E</i><sup>⦵</sup><sub>cell</sub> and Δ<i>G</i><sup>⦵</sup> for equations (1) and (2). Explain your answer.</p>
      stem: "<p>두 반응식이 같은 반응을 나타냅니다.</p><p>(1) <span class=\"chem\">Cu + 2Ag^+ -> Cu^2+ + 2Ag</span></p><p>(2) <span class=\"chem\">2Cu + 4Ag^+ -> 2Cu^2+ + 4Ag</span></p><p>반응식 (1)과 (2)의 <i>E</i><sup>⦵</sup><sub>cell</sub>과 Δ<i>G</i><sup>⦵</sup>을 비교하시오 (compare). 답의 이유를 설명하시오.</p>",
      hints: [
        // EN: Does a voltage depend on how much of the reaction there is?
        "전압은 반응의 양에 따라 달라질까요?",
        // EN: Count <i>n</i> in each equation.
        "각 반응식에서 <i>n</i>을 세어 보세요.",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (+0.34) = +0.46 V for both</div><div class="worked__math">(1): Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88.8 kJ mol<sup>−1</sup></div><div class="worked__math">(2): Δ<i>G</i><sup>⦵</sup> = −4 × 96 500 × 0.46 = −178 kJ mol<sup>−1</sup></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (+0.34) = +0.46 V, 둘 다 같다</div><div class=\"worked__math\">(1): Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88.8 kJ mol<sup>−1</sup></div><div class=\"worked__math\">(2): Δ<i>G</i><sup>⦵</sup> = −4 × 96 500 × 0.46 = −178 kJ mol<sup>−1</sup></div>",
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> is the same for both (+0.46 V), because a potential does not depend on the amount of substance. Δ<i>G</i><sup>⦵</sup> for (2) is twice that for (1), because <i>n</i> doubles from 2 to 4: Δ<i>G</i><sup>⦵</sup> is per mole of reaction <em>as written</em>.</p>
      answer: "<p><i>E</i><sup>⦵</sup><sub>cell</sub>은 둘 다 같아요(+0.46 V). 전위는 물질의 양에 따라 달라지지 않기 때문이에요. (2)의 Δ<i>G</i><sup>⦵</sup>은 (1)의 두 배예요. <i>n</i>이 2에서 4로 두 배가 되기 때문이에요. Δ<i>G</i><sup>⦵</sup>은 <em>쓰인 대로의</em> 반응 1 mol당 값이에요.</p>",
      markscheme: [
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> is the same for both equations (it does not depend on the amount / coefficients).
        "<i>E</i><sup>⦵</sup><sub>cell</sub>은 두 반응식에서 같다(양 / 계수에 따라 달라지지 않는다).",
        // EN: Δ<i>G</i><sup>⦵</sup>(2) = 2 × Δ<i>G</i><sup>⦵</sup>(1), because <i>n</i> is 4 instead of 2 (Δ<i>G</i><sup>⦵</sup> refers to the equation as written).
        "Δ<i>G</i><sup>⦵</sup>(2) = 2 × Δ<i>G</i><sup>⦵</sup>(1). <i>n</i>이 2가 아니라 4이기 때문이다(Δ<i>G</i><sup>⦵</sup>은 쓰인 대로의 반응식에 대한 값이다).",
      ],
    },

    // ── r3-2h-q025 · numeric · challenge · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q025": {
      // EN: <p>For a redox reaction in which two electrons are transferred, Δ<i>G</i><sup>⦵</sup> = −409 <span class="unit">kJ mol-1</span>.</p><p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub>, in V.</p>
      stem: "<p>전자 2개가 이동하는 산화·환원 반응에서 Δ<i>G</i><sup>⦵</sup> = −409 <span class=\"unit\">kJ mol-1</span>입니다.</p><p><i>E</i><sup>⦵</sup><sub>cell</sub>을 V 단위로 계산하시오.</p>",
      hints: [
        // EN: Rearrange: <i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>).
        "식을 정리하세요: <i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>).",
        // EN: Convert Δ<i>G</i><sup>⦵</sup> to J mol<sup>−1</sup> first.
        "먼저 Δ<i>G</i><sup>⦵</sup>을 J mol<sup>−1</sup>로 바꾸세요.",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>)</div><div class="worked__math">= −(−409 000) / (2 × 96 500) = <b>+2.12 V</b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>)</div><div class=\"worked__math\">= −(−409 000) / (2 × 96 500) = <b>+2.12 V</b></div>",
    },

    // ── r3-2h-q026 · numeric · challenge · AHL · Reactivity 3.2.14 · 3 marks
    "r3-2h-q026": {
      // EN: <p>For <span class="chem">Cu(s) + 2Ag^+(aq) <=> Cu^2+(aq) + 2Ag(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.46 V.</p><p>Calculate the equilibrium constant, <i>K</i>, at 298 K. Use Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> and Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> (Reactivity 1.4), with <i>R</i> = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p><span class=\"chem\">Cu(s) + 2Ag^+(aq) <=> Cu^2+(aq) + 2Ag(s)</span>에서 <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.46 V입니다.</p><p>298 K에서 평형 상수 <i>K</i>를 계산하시오. Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>과 Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i>(Reactivity 1.4)를 이용하고, <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>을 쓰시오.</p>",
      hints: [
        // EN: First find Δ<i>G</i><sup>⦵</sup> in J mol<sup>−1</sup>, with <i>n</i> = 2.
        "먼저 <i>n</i> = 2로 Δ<i>G</i><sup>⦵</sup>을 J mol<sup>−1</sup> 단위로 구하세요.",
        // EN: ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> / (<i>RT</i>). Then <i>K</i> = e<sup>ln <i>K</i></sup>.
        "ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> / (<i>RT</i>). 그다음 <i>K</i> = e<sup>ln <i>K</i></sup>.",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88 780 J mol<sup>−1</sup></div><div class="worked__math">ln <i>K</i> = 88 780 / (8.31 × 298) = 35.85</div><div class="worked__math"><i>K</i> = e<sup>35.85</sup> = <b>3.7 × 10<sup>15</sup></b></div><p>A very large <i>K</i>: the reaction goes essentially to completion.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88 780 J mol<sup>−1</sup></div><div class=\"worked__math\">ln <i>K</i> = 88 780 / (8.31 × 298) = 35.85</div><div class=\"worked__math\"><i>K</i> = e<sup>35.85</sup> = <b>3.7 × 10<sup>15</sup></b></div><p><i>K</i>가 매우 커요. 반응은 사실상 끝까지 진행돼요.</p>",
    },

    // ── r3-2h-q027 · multi · exam · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q027": {
      // EN: <p>Which statements about Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>에 대한 설명 중 옳은 것을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: <i>n</i> is the number of moles of electrons transferred in the equation as written.
        "<i>n</i>은 쓰인 반응식에서 이동한 전자의 몰수이다.",
        // EN: Using <i>F</i> in <span class="unit">C mol-1</span> and <i>E</i><sup>⦵</sup> in V gives Δ<i>G</i><sup>⦵</sup> in J mol<sup>−1</sup>.
        "<i>F</i>를 <span class=\"unit\">C mol-1</span>로, <i>E</i><sup>⦵</sup>를 V로 쓰면 Δ<i>G</i><sup>⦵</sup>이 J mol<sup>−1</sup> 단위로 나온다.",
        // EN: A negative <i>E</i><sup>⦵</sup><sub>cell</sub> gives a positive Δ<i>G</i><sup>⦵</sup>: the reaction is not spontaneous as written.
        "<i>E</i><sup>⦵</sup><sub>cell</sub>이 음수이면 Δ<i>G</i><sup>⦵</sup>은 양수이다. 쓰인 대로의 반응은 자발적이지 않다.",
        // EN: <i>n</i> is the number of moles of ions in the equation.
        "<i>n</i>은 반응식에 있는 이온의 몰수이다.",
        // EN: The equation gives Δ<i>G</i><sup>⦵</sup> directly in kJ mol<sup>−1</sup>.
        "이 식은 Δ<i>G</i><sup>⦵</sup>을 곧바로 kJ mol<sup>−1</sup> 단위로 준다.",
      ],
      hints: [
        // EN: 1 C × 1 V = 1 J.
        "1 C × 1 V = 1 J.",
      ],
      // EN: <p><i>n</i> is the amount of electrons transferred. Coulombs × volts = joules, so the result is in J mol<sup>−1</sup>; divide by 1000 for kJ mol<sup>−1</sup>. The minus sign means negative <i>E</i><sup>⦵</sup><sub>cell</sub> ↔ positive Δ<i>G</i><sup>⦵</sup>.</p>
      solution: "<p><i>n</i>은 이동한 전자의 물질량이에요. 쿨롬 × 볼트 = 줄이므로 결과는 J mol<sup>−1</sup> 단위예요. kJ mol<sup>−1</sup>로 나타내려면 1000으로 나눠요. 마이너스 부호는 <i>E</i><sup>⦵</sup><sub>cell</sub>이 음수 ↔ Δ<i>G</i><sup>⦵</sup>이 양수임을 뜻해요.</p>",
      misconception: {
        // EN (option D): <i>n</i> counts electrons, not ions. Find it from the balanced half-equations.
        "3": "<i>n</i>은 이온이 아니라 전자를 세는 거예요. 균형 잡힌 반쪽 반응식에서 구하세요.",
        // EN (option E): C mol<sup>−1</sup> × V = J mol<sup>−1</sup>. You must divide by 1000 to get kJ mol<sup>−1</sup>.
        "4": "C mol<sup>−1</sup> × V = J mol<sup>−1</sup>. kJ mol<sup>−1</sup>로 나타내려면 1000으로 나눠야 해요.",
      },
    },

    // ── r3-2h-q028 · mcq · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q028": {
      // EN: <p>Aqueous sodium chloride is electrolysed with inert electrodes. What is formed at the cathode?</p>
      stem: "<p>염화 나트륨 수용액을 불활성 전극으로 전기 분해합니다. 환원 전극에서 생기는 것은 무엇입니까?</p>",
      options: [
        // EN: sodium
        "나트륨",
        // EN: hydrogen
        "수소",
        // EN: chlorine
        "염소",
        // EN: oxygen
        "산소",
      ],
      hints: [
        // EN: Compare <i>E</i><sup>⦵</sup> for <span class="chem">Na^+</span> (−2.71 V) with water (−0.83 V).
        "<span class=\"chem\">Na^+</span>(−2.71 V)와 물(−0.83 V)의 <i>E</i><sup>⦵</sup>를 비교하세요.",
      ],
      // EN: <p>At the cathode the species with the more positive <i>E</i><sup>⦵</sup> is reduced. Water (−0.83 V) beats <span class="chem">Na^+</span> (−2.71 V): <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.</p>
      solution: "<p>환원 전극에서는 <i>E</i><sup>⦵</sup>가 더 양수인 화학종이 환원돼요. 물(−0.83 V)이 <span class=\"chem\">Na^+</span>(−2.71 V)를 이겨요: <span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>.</p>",
      misconception: {
        // EN (option A): Sodium forms only from <em>molten</em> sodium chloride. In water, <span class="chem">H2O</span> (−0.83 V) is reduced much more readily than <span class="chem">Na^+</span> (−2.71 V).
        "0": "나트륨은 <em>용융</em> 염화 나트륨에서만 생겨요. 물에서는 <span class=\"chem\">H2O</span>(−0.83 V)가 <span class=\"chem\">Na^+</span>(−2.71 V)보다 훨씬 더 쉽게 환원돼요.",
        // EN (option C): Chlorine forms by oxidation of chloride ions. Oxidation happens at the anode.
        "2": "염소는 염화 이온이 산화되어 생겨요. 산화는 산화 전극에서 일어나요.",
        // EN (option D): Oxygen forms by oxidation of water. Oxidation happens at the anode.
        "3": "산소는 물이 산화되어 생겨요. 산화는 산화 전극에서 일어나요.",
      },
    },

    // ── r3-2h-q029 · mcq · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q029": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed with inert electrodes. What is formed at the anode?</p>
      stem: "<p>황산 구리(II) 수용액을 불활성 전극으로 전기 분해합니다. 산화 전극에서 생기는 것은 무엇입니까?</p>",
      options: [
        // EN: copper
        "구리",
        // EN: sulfur dioxide
        "이산화 황",
        // EN: oxygen
        "산소",
        // EN: hydrogen
        "수소",
      ],
      hints: [
        // EN: Which species can be oxidized at the anode: sulfate ions or water?
        "산화 전극에서 산화될 수 있는 것은 황산 이온과 물 중 어느 쪽일까요?",
      ],
      // EN: <p>Sulfate ions are not oxidized, so water is: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Oxygen forms at the anode.</p>
      solution: "<p>황산 이온은 산화되지 않으므로 물이 산화돼요: <span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>. 산화 전극에서 산소가 생겨요.</p>",
      misconception: {
        // EN (option A): Copper forms by reduction of <span class="chem">Cu^2+</span>, at the cathode.
        "0": "구리는 <span class=\"chem\">Cu^2+</span>이 환원 전극에서 환원되어 생겨요.",
        // EN (option B): Sulfate ions are very hard to oxidize, so they are not discharged. Water is oxidized instead.
        "1": "황산 이온은 산화되기 매우 어려우므로 방전되지 않아요. 대신 물이 산화돼요.",
        // EN (option D): Hydrogen would come from reduction, at the cathode. Here <span class="chem">Cu^2+</span> is reduced there instead.
        "3": "수소는 환원 전극에서 환원되어 생겨요. 여기서는 그곳에서 <span class=\"chem\">Cu^2+</span>이 대신 환원돼요.",
      },
    },

    // ── r3-2h-q030 · mcq · exam · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q030": {
      // EN: <p>Aqueous sodium chloride is electrolysed with inert electrodes, first as a concentrated solution and then as a very dilute solution. What is the main product at the anode in each case?</p>
      stem: "<p>염화 나트륨 수용액을 불활성 전극으로 전기 분해합니다. 먼저 진한 용액으로, 그다음 아주 묽은 용액으로 합니다. 각 경우 산화 전극의 주된 생성물은 무엇입니까?</p>",
      options: [
        // EN: concentrated: chlorine; dilute: chlorine
        "진한 용액: 염소; 묽은 용액: 염소",
        // EN: concentrated: oxygen; dilute: chlorine
        "진한 용액: 산소; 묽은 용액: 염소",
        // EN: concentrated: sodium; dilute: hydrogen
        "진한 용액: 나트륨; 묽은 용액: 수소",
        // EN: concentrated: chlorine; dilute: oxygen
        "진한 용액: 염소; 묽은 용액: 산소",
      ],
      hints: [
        // EN: The <i>E</i><sup>⦵</sup> values for water (+1.23 V) and chloride (+1.36 V) are close.
        "물(+1.23 V)과 염화 이온(+1.36 V)의 <i>E</i><sup>⦵</sup> 값은 비슷해요.",
        // EN: Which ion is present in large amounts in the concentrated solution?
        "진한 용액에는 어떤 이온이 많이 들어 있을까요?",
      ],
      // EN: <p><i>E</i><sup>⦵</sup> values favour oxidation of water slightly. In concentrated solution, the high <span class="chem">Cl^-</span> concentration makes chlorine the main product. In dilute solution, mainly oxygen forms.</p>
      solution: "<p><i>E</i><sup>⦵</sup> 값은 물의 산화를 약간 유리하게 해요. 진한 용액에서는 <span class=\"chem\">Cl^-</span> 농도가 높아서 염소가 주된 생성물이에요. 묽은 용액에서는 주로 산소가 생겨요.</p>",
      misconception: {
        // EN (option A): In a very dilute solution there are few chloride ions, and <i>E</i><sup>⦵</sup> favours water (+1.23 V against +1.36 V). Mainly oxygen forms.
        "0": "아주 묽은 용액에는 염화 이온이 적고 <i>E</i><sup>⦵</sup>는 물 쪽이 유리해요(+1.23 V 대 +1.36 V). 주로 산소가 생겨요.",
        // EN (option B): This is the wrong way round. A high chloride concentration makes chlorine the main product.
        "1": "거꾸로예요. 염화 이온 농도가 높으면 염소가 주된 생성물이에요.",
        // EN (option C): Sodium and hydrogen would both come from reduction, which happens at the cathode, not the anode.
        "2": "나트륨과 수소는 모두 환원으로 생기는데, 환원은 산화 전극이 아니라 환원 전극에서 일어나요.",
      },
    },

    // ── r3-2h-q031 · short · exam · AHL · Reactivity 3.2.15 · 3 marks
    "r3-2h-q031": {
      // EN: <p>Concentrated aqueous potassium chloride is electrolysed with inert electrodes. Hydrogen, not potassium, forms at the cathode.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">K^+ + e- <=> K</span></td><td class="num">−2.93</td></tr><tr><td><span class="chem">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class="num">−0.83</td></tr></tbody></table></div><p>Explain this, and write the half-equation for the reaction at the cathode.</p>
      stem: "<p>진한 염화 포타슘 수용액을 불활성 전극으로 전기 분해합니다. 환원 전극에서는 포타슘이 아니라 수소가 생깁니다.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">K^+ + e- <=> K</span></td><td class=\"num\">−2.93</td></tr><tr><td><span class=\"chem\">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class=\"num\">−0.83</td></tr></tbody></table></div><p>그 이유를 설명하고 (explain), 환원 전극에서 일어나는 반응의 반쪽 반응식을 쓰시오.</p>",
      hints: [
        // EN: Reduction happens at the cathode. Which two species could be reduced?
        "환원은 환원 전극에서 일어나요. 환원될 수 있는 두 화학종은 무엇일까요?",
        // EN: The more positive <i>E</i><sup>⦵</sup> wins.
        "<i>E</i><sup>⦵</sup>가 더 양수인 쪽이 이겨요.",
      ],
      // EN: <p>Compare: <span class="chem">K^+</span> −2.93 V; water −0.83 V. Water is reduced: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>. The <span class="chem">OH^-</span> ions formed make the solution alkaline.</p>
      solution: "<p>비교하면 <span class=\"chem\">K^+</span> −2.93 V; 물 −0.83 V. 물이 환원돼요: <span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>. 생긴 <span class=\"chem\">OH^-</span> 이온 때문에 용액이 염기성이 돼요.</p>",
      // EN: <p>At the cathode, the species that is most easily reduced is discharged: the one with the more positive <i>E</i><sup>⦵</sup>. Water (−0.83 V) has a much more positive <i>E</i><sup>⦵</sup> than <span class="chem">K^+</span> (−2.93 V), so water is reduced: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.</p>
      answer: "<p>환원 전극에서는 가장 쉽게 환원되는 화학종, 곧 <i>E</i><sup>⦵</sup>가 더 양수인 것이 방전돼요. 물(−0.83 V)은 <span class=\"chem\">K^+</span>(−2.93 V)보다 <i>E</i><sup>⦵</sup>가 훨씬 더 양수이므로 물이 환원돼요: <span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>.</p>",
      markscheme: [
        // EN: Water and <span class="chem">K^+</span> both compete to be reduced at the cathode.
        "물과 <span class=\"chem\">K^+</span>이 환원 전극에서 환원되려고 경쟁한다.",
        // EN: <i>E</i><sup>⦵</sup> for water (−0.83 V) is more positive / less negative than for <span class="chem">K^+</span> (−2.93 V), so water is more easily reduced.
        "물의 <i>E</i><sup>⦵</sup>(−0.83 V)가 <span class=\"chem\">K^+</span>(−2.93 V)보다 더 양수이다 / 덜 음수이다. 그래서 물이 더 쉽게 환원된다.",
        // EN: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span> (accept <span class="chem">2H^+ + 2e- -> H2</span>).
        "<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span> (인정: <span class=\"chem\">2H^+ + 2e- -> H2</span>).",
      ],
    },

    // ── r3-2h-q032 · order · exam · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q032": {
      // EN: <p>Use these values: <span class="chem">Ag^+</span> +0.80 V, <span class="chem">Cu^2+</span> +0.34 V, <span class="chem">H2O</span> (to <span class="chem">H2</span>) −0.83 V, <span class="chem">Na^+</span> −2.71 V.</p><p>Put these species in order of how readily they are reduced at the cathode in aqueous electrolysis, <strong>most readily reduced first</strong>.</p>
      stem: "<p>다음 값을 이용하시오: <span class=\"chem\">Ag^+</span> +0.80 V, <span class=\"chem\">Cu^2+</span> +0.34 V, <span class=\"chem\">H2O</span> (<span class=\"chem\">H2</span>로) −0.83 V, <span class=\"chem\">Na^+</span> −2.71 V.</p><p>이 화학종을 수용액 전기 분해의 환원 전극에서 환원되기 쉬운 순서로 놓으시오. <strong>가장 쉽게 환원되는 것부터</strong>.</p>",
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
        "<i>E</i><sup>⦵</sup>가 더 양수일수록 그 화학종이 더 쉽게 환원돼요.",
      ],
      // EN: <p><span class="chem">Ag^+</span> (+0.80) &gt; <span class="chem">Cu^2+</span> (+0.34) &gt; <span class="chem">H2O</span> (−0.83) &gt; <span class="chem">Na^+</span> (−2.71). So silver and copper are deposited from their solutions, but sodium never is: water is reduced first.</p>
      solution: "<p><span class=\"chem\">Ag^+</span> (+0.80) &gt; <span class=\"chem\">Cu^2+</span> (+0.34) &gt; <span class=\"chem\">H2O</span> (−0.83) &gt; <span class=\"chem\">Na^+</span> (−2.71). 그래서 은과 구리는 그 용액에서 석출되지만, 나트륨은 절대 석출되지 않아요. 물이 먼저 환원되기 때문이에요.</p>",
    },

    // ── r3-2h-q033 · multi · exam · AHL · Reactivity 3.2.15 · 2 marks
    "r3-2h-q033": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed using two <strong>copper</strong> electrodes. Which observations are expected? Select <strong>all</strong> that apply.</p>
      stem: "<p>황산 구리(II) 수용액을 <strong>구리</strong> 전극 두 개로 전기 분해합니다. 예상되는 관찰을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: The cathode gains mass.
        "환원 전극의 질량이 늘어난다.",
        // EN: The anode loses mass.
        "산화 전극의 질량이 줄어든다.",
        // EN: The blue colour of the solution stays the same.
        "용액의 파란색이 그대로이다.",
        // EN: Bubbles of oxygen form at the anode.
        "산화 전극에서 산소 기포가 생긴다.",
        // EN: The solution becomes acidic.
        "용액이 산성이 된다.",
      ],
      hints: [
        // EN: Which is more easily oxidized at the anode: copper metal (+0.34 V) or water (+1.23 V)?
        "산화 전극에서 더 쉽게 산화되는 것은 구리 금속(+0.34 V)과 물(+1.23 V) 중 어느 쪽일까요?",
        // EN: Copper enters the solution at one electrode and leaves it at the other.
        "구리는 한 전극에서 용액으로 들어가고 다른 전극에서 용액을 떠나요.",
      ],
      // EN: <p>Anode: <span class="chem">Cu -> Cu^2+ + 2e-</span> (it dissolves). Cathode: <span class="chem">Cu^2+ + 2e- -> Cu</span> (it gains mass). Copper ions are added and removed at the same rate, so the concentration and colour do not change.</p>
      solution: "<p>산화 전극: <span class=\"chem\">Cu -> Cu^2+ + 2e-</span> (녹는다). 환원 전극: <span class=\"chem\">Cu^2+ + 2e- -> Cu</span> (질량이 늘어난다). 구리 이온이 같은 속도로 더해지고 빠져나가므로 농도와 색은 변하지 않아요.</p>",
      misconception: {
        // EN (option D): With a copper anode, copper (+0.34 V) is oxidized much more readily than water (+1.23 V), so the anode dissolves instead of making oxygen.
        "3": "구리 산화 전극에서는 구리(+0.34 V)가 물(+1.23 V)보다 훨씬 더 쉽게 산화되므로, 산화 전극이 산소를 만드는 대신 녹아요.",
        // EN (option E): Acid forms only when water is oxidized at the anode. Here the copper anode is oxidized instead.
        "4": "산은 산화 전극에서 물이 산화될 때만 생겨요. 여기서는 구리 산화 전극이 대신 산화돼요.",
      },
    },

    // ── r3-2h-q034 · short · challenge · AHL · Reactivity 3.2.15 · 4 marks
    "r3-2h-q034": {
      // EN: <p>Aqueous potassium iodide is electrolysed with inert electrodes.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">K^+ + e- <=> K</span></td><td class="num">−2.93</td></tr><tr><td><span class="chem">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class="num">−0.83</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">O2 + 4H^+ + 4e- <=> 2H2O</span></td><td class="num">+1.23</td></tr></tbody></table></div><p>Deduce the product at each electrode, with half-equations, and state what happens to the pH of the solution.</p>
      stem: "<p>아이오딘화 포타슘 수용액을 불활성 전극으로 전기 분해합니다.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">반쪽 반응식</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">K^+ + e- <=> K</span></td><td class=\"num\">−2.93</td></tr><tr><td><span class=\"chem\">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class=\"num\">−0.83</td></tr><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">O2 + 4H^+ + 4e- <=> 2H2O</span></td><td class=\"num\">+1.23</td></tr></tbody></table></div><p>각 전극의 생성물을 반쪽 반응식과 함께 추론하고 (deduce), 용액의 pH가 어떻게 되는지 쓰시오 (state).</p>",
      hints: [
        // EN: At the anode, the half-equation with the less positive <i>E</i><sup>⦵</sup> runs backwards (oxidation).
        "산화 전극에서는 <i>E</i><sup>⦵</sup>가 덜 양수인 반쪽 반응식이 거꾸로 진행돼요(산화).",
        // EN: Which ions are left in solution at the end?
        "끝에 용액에 남는 이온은 무엇일까요?",
      ],
      // EN: <div class="worked__math">Cathode: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span></div><div class="worked__math">Anode: <span class="chem">2I^- -> I2 + 2e-</span></div><p><span class="chem">K^+</span> and <span class="chem">OH^-</span> remain, so the solution becomes alkaline. Iodine colours the solution near the anode brown.</p>
      solution: "<div class=\"worked__math\">환원 전극: <span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span></div><div class=\"worked__math\">산화 전극: <span class=\"chem\">2I^- -> I2 + 2e-</span></div><p><span class=\"chem\">K^+</span>과 <span class=\"chem\">OH^-</span>이 남으므로 용액은 염기성이 돼요. 아이오딘은 산화 전극 근처의 용액을 갈색으로 물들여요.</p>",
      // EN: <p>Cathode: water (−0.83 V) is reduced rather than <span class="chem">K^+</span> (−2.93 V): <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>. Anode: <span class="chem">I^-</span> (+0.54 V) is oxidized rather than water (+1.23 V): <span class="chem">2I^- -> I2 + 2e-</span>. The pH rises: <span class="chem">OH^-</span> ions build up, so the solution becomes alkaline (KOH forms).</p>
      answer: "<p>환원 전극: 물(−0.83 V)이 <span class=\"chem\">K^+</span>(−2.93 V)보다 먼저 환원돼요: <span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>. 산화 전극: <span class=\"chem\">I^-</span>(+0.54 V)가 물(+1.23 V)보다 먼저 산화돼요: <span class=\"chem\">2I^- -> I2 + 2e-</span>. pH가 올라가요. <span class=\"chem\">OH^-</span> 이온이 쌓이므로 용액은 염기성이 돼요(KOH가 생겨요).</p>",
      markscheme: [
        // EN: Cathode: hydrogen, because water has the more positive <i>E</i><sup>⦵</sup> than <span class="chem">K^+</span>.
        "환원 전극: 수소. 물의 <i>E</i><sup>⦵</sup>가 <span class=\"chem\">K^+</span>보다 더 양수이기 때문이다.",
        // EN: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.
        "<span class=\"chem\">2H2O + 2e- -> H2 + 2OH^-</span>.",
        // EN: Anode: iodine, <span class="chem">2I^- -> I2 + 2e-</span>, because <span class="chem">I^-</span> (+0.54 V) is more easily oxidized than water (+1.23 V).
        "산화 전극: 아이오딘, <span class=\"chem\">2I^- -> I2 + 2e-</span>. <span class=\"chem\">I^-</span>(+0.54 V)가 물(+1.23 V)보다 더 쉽게 산화되기 때문이다.",
        // EN: pH increases / the solution becomes alkaline (OH<sup>−</sup> forms).
        "pH가 증가한다 / 용액이 염기성이 된다 (OH<sup>−</sup>이 생긴다).",
      ],
    },

    // ── r3-2h-q035 · mcq · challenge · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q035": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed with inert electrodes for a long time. What happens to the solution?</p>
      stem: "<p>황산 구리(II) 수용액을 불활성 전극으로 오랫동안 전기 분해합니다. 용액에는 어떤 일이 일어납니까?</p>",
      options: [
        // EN: The blue colour fades and the pH rises.
        "파란색이 옅어지고 pH가 올라간다.",
        // EN: The blue colour stays the same and the pH stays the same.
        "파란색이 그대로이고 pH도 그대로이다.",
        // EN: The blue colour fades and the pH falls.
        "파란색이 옅어지고 pH가 내려간다.",
        // EN: The blue colour stays the same and the pH falls.
        "파란색은 그대로이고 pH가 내려간다.",
      ],
      hints: [
        // EN: What happens to <span class="chem">Cu^2+</span> at the cathode? Is it replaced?
        "환원 전극에서 <span class=\"chem\">Cu^2+</span>은 어떻게 될까요? 다시 채워질까요?",
        // EN: Write the anode half-equation. What ion does it produce?
        "산화 전극의 반쪽 반응식을 써 보세요. 어떤 이온이 생길까요?",
      ],
      // EN: <p>Cathode: <span class="chem">Cu^2+</span> is deposited, so the blue fades. Anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>, so <span class="chem">H^+</span> builds up (with the sulfate ions, sulfuric acid forms) and the pH falls.</p>
      solution: "<p>환원 전극: <span class=\"chem\">Cu^2+</span>이 석출되므로 파란색이 옅어져요. 산화 전극: <span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>이므로 <span class=\"chem\">H^+</span>이 쌓이고(황산 이온과 함께 황산이 생겨요) pH가 내려가요.</p>",
      misconception: {
        // EN (option A): The anode makes <span class="chem">H^+</span>, not <span class="chem">OH^-</span>: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. <span class="chem">OH^-</span> would form only if water were reduced at the cathode.
        "0": "산화 전극에서 생기는 것은 <span class=\"chem\">OH^-</span>이 아니라 <span class=\"chem\">H^+</span>이에요: <span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>. <span class=\"chem\">OH^-</span>은 환원 전극에서 물이 환원될 때만 생겨요.",
        // EN (option B): That is what happens with <em>copper</em> electrodes. With inert electrodes, copper ions are removed and not replaced.
        "1": "그것은 <em>구리</em> 전극일 때 일어나는 일이에요. 불활성 전극에서는 구리 이온이 빠져나가고 다시 채워지지 않아요.",
        // EN (option D): Copper ions are deposited on the cathode and not replaced, so the blue colour must fade.
        "3": "구리 이온이 환원 전극에 석출되고 다시 채워지지 않으므로 파란색은 옅어질 수밖에 없어요.",
      },
    },

    // ── r3-2h-q036 · numeric · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q036": {
      // EN: <p>Water acidified with dilute sulfuric acid is electrolysed with inert electrodes. 36.0 <span class="unit">cm3</span> of hydrogen is collected at the cathode.</p><p>Calculate the volume of oxygen collected at the anode at the same temperature and pressure, in <span class="unit">cm3</span>.</p>
      stem: "<p>묽은 황산으로 산성화한 물을 불활성 전극으로 전기 분해합니다. 환원 전극에서 수소 36.0 <span class=\"unit\">cm3</span>가 모였습니다.</p><p>같은 온도와 압력에서 산화 전극에 모인 산소의 부피를 <span class=\"unit\">cm3</span> 단위로 계산하시오.</p>",
      hints: [
        // EN: Overall: <span class="chem">2H2O -> 2H2 + O2</span>.
        "전체 반응: <span class=\"chem\">2H2O -> 2H2 + O2</span>.",
        // EN: Equal amounts of gas have equal volumes at the same temperature and pressure.
        "같은 온도와 압력에서 기체의 양이 같으면 부피도 같아요.",
      ],
      // EN: <div class="worked__math">Cathode: <span class="chem">4H^+ + 4e- -> 2H2</span>; anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span></div><div class="worked__math">For 4 electrons: 2 mol H<sub>2</sub> and 1 mol O<sub>2</sub></div><div class="worked__math"><i>V</i>(O<sub>2</sub>) = 36.0 / 2 = <b>18.0 cm<sup>3</sup></b></div>
      solution: "<div class=\"worked__math\">환원 전극: <span class=\"chem\">4H^+ + 4e- -> 2H2</span>; 산화 전극: <span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span></div><div class=\"worked__math\">전자 4개당: H<sub>2</sub> 2 mol과 O<sub>2</sub> 1 mol</div><div class=\"worked__math\"><i>V</i>(O<sub>2</sub>) = 36.0 / 2 = <b>18.0 cm<sup>3</sup></b></div>",
    },

    // ── r3-2h-q037 · mcq · foundation · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q037": {
      // EN: <p>A steel spoon is to be electroplated with silver. Which electrode should the spoon be?</p>
      stem: "<p>강철 숟가락에 은을 전기 도금하려고 합니다. 숟가락은 어느 전극이어야 합니까?</p>",
      options: [
        // EN: The anode, connected to the positive terminal
        "산화 전극, (+)단자에 연결",
        // EN: The cathode, connected to the positive terminal
        "환원 전극, (+)단자에 연결",
        // EN: Either electrode: it makes no difference
        "어느 전극이든 상관없다",
        // EN: The cathode, connected to the negative terminal
        "환원 전극, (−)단자에 연결",
      ],
      hints: [
        // EN: <span class="chem">Ag^+ + e- -> Ag</span> is a reduction.
        "<span class=\"chem\">Ag^+ + e- -> Ag</span>는 환원이에요.",
      ],
      // EN: <p>The silver must be deposited by reduction, <span class="chem">Ag^+ + e- -> Ag</span>, which happens at the cathode. In electrolysis the cathode is connected to the negative terminal.</p>
      solution: "<p>은은 환원 <span class=\"chem\">Ag^+ + e- -> Ag</span>으로 석출되어야 하고, 환원은 환원 전극에서 일어나요. 전기 분해에서 환원 전극은 (−)단자에 연결해요.</p>",
      misconception: {
        // EN (option A): Metal ions gain electrons to form metal. That is reduction, which happens at the cathode. As the anode, the spoon would be oxidized and would corrode.
        "0": "금속 이온이 전자를 얻어 금속이 되는 것은 환원이고, 환원 전극에서 일어나요. 산화 전극이라면 숟가락이 산화되어 부식될 거예요.",
        // EN (option B): In an electrolytic cell the cathode is the <em>negative</em> electrode.
        "1": "전기 분해 전지에서 환원 전극은 <em>(−)</em>극이에요.",
        // EN (option C): Only the cathode receives the deposit, because only there are metal ions reduced.
        "2": "금속 이온이 환원되는 곳은 환원 전극뿐이므로, 석출물은 환원 전극에만 생겨요.",
      },
    },

    // ── r3-2h-q038 · multi · foundation · AHL · Reactivity 3.2.16 · 2 marks
    "r3-2h-q038": {
      // EN: <p>A brass key is to be nickel-plated. Which features of the set-up are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>황동 열쇠에 니켈 도금을 하려고 합니다. 장치에서 옳은 것을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: The key is the cathode.
        "열쇠가 환원 전극이다.",
        // EN: The anode is a bar of nickel.
        "산화 전극은 니켈 막대이다.",
        // EN: The electrolyte is an aqueous solution of a nickel(II) salt.
        "전해질은 니켈(II) 염 수용액이다.",
        // EN: The key is connected to the positive terminal.
        "열쇠를 (+)단자에 연결한다.",
        // EN: The electrolyte is aqueous sodium chloride.
        "전해질은 염화 나트륨 수용액이다.",
      ],
      hints: [
        // EN: Where does the nickel come from? Where is it deposited?
        "니켈은 어디에서 오고, 어디에 석출될까요?",
      ],
      // EN: <p>Object = cathode (negative). Anode = nickel bar, which dissolves: <span class="chem">Ni -> Ni^2+ + 2e-</span>. Electrolyte contains <span class="chem">Ni^2+</span>, which is deposited on the key: <span class="chem">Ni^2+ + 2e- -> Ni</span>.</p>
      solution: "<p>물체 = 환원 전극((−)극). 산화 전극 = 니켈 막대로, 녹아요: <span class=\"chem\">Ni -> Ni^2+ + 2e-</span>. 전해질에는 <span class=\"chem\">Ni^2+</span>이 들어 있고, 이것이 열쇠에 석출돼요: <span class=\"chem\">Ni^2+ + 2e- -> Ni</span>.</p>",
      misconception: {
        // EN (option D): The positive electrode is the anode, where oxidation happens. The key would corrode, not be plated.
        "3": "(+)극은 산화가 일어나는 산화 전극이에요. 열쇠는 도금되지 않고 부식될 거예요.",
        // EN (option E): There are no nickel ions to deposit. At the cathode, water would be reduced to hydrogen.
        "4": "석출될 니켈 이온이 없어요. 환원 전극에서는 물이 환원되어 수소가 생길 거예요.",
      },
    },

    // ── r3-2h-q039 · short · exam · AHL · Reactivity 3.2.16 · 3 marks
    "r3-2h-q039": {
      // EN: <p>Describe how a copper ring could be electroplated with silver. Include the half-equations at both electrodes.</p>
      stem: "<p>구리 반지에 은을 전기 도금하는 방법을 서술하시오 (describe). 두 전극의 반쪽 반응식을 포함하시오.</p>",
      hints: [
        // EN: Three things to choose: the electrode the ring is, the other electrode, the electrolyte.
        "고를 것은 세 가지예요. 반지가 어느 전극인지, 다른 전극, 전해질이에요.",
      ],
      // EN: <p>Ring = cathode (−); silver bar = anode (+); electrolyte = silver nitrate solution. Silver dissolves at the anode and is deposited on the ring, so the concentration of <span class="chem">Ag^+</span> stays constant.</p>
      solution: "<p>반지 = 환원 전극 (−); 은 막대 = 산화 전극 (+); 전해질 = 질산 은 용액. 은은 산화 전극에서 녹아 반지에 석출되므로 <span class=\"chem\">Ag^+</span> 농도는 일정하게 유지돼요.</p>",
      // EN: <p>Connect the ring to the negative terminal of a DC supply, so it is the cathode, and a bar of silver to the positive terminal as the anode. Dip both into a solution of a silver salt, such as aqueous silver nitrate. Anode: <span class="chem">Ag -> Ag^+ + e-</span>. Cathode (ring): <span class="chem">Ag^+ + e- -> Ag</span>.</p>
      answer: "<p>반지를 직류 전원의 (−)단자에 연결해 환원 전극으로 만들고, 은 막대를 (+)단자에 연결해 산화 전극으로 해요. 둘 다 질산 은 수용액 같은 은 염 용액에 담가요. 산화 전극: <span class=\"chem\">Ag -> Ag^+ + e-</span>. 환원 전극(반지): <span class=\"chem\">Ag^+ + e- -> Ag</span>.</p>",
      markscheme: [
        // EN: The ring is the cathode / connected to the negative terminal, AND the anode is silver.
        "반지가 환원 전극이다 / (−)단자에 연결한다, 그리고 산화 전극은 은이다.",
        // EN: The electrolyte contains <span class="chem">Ag^+</span> ions (e.g. AgNO<sub>3</sub>(aq)).
        "전해질에 <span class=\"chem\">Ag^+</span> 이온이 들어 있다(예: AgNO<sub>3</sub>(aq)).",
        // EN: Both half-equations: anode <span class="chem">Ag -> Ag^+ + e-</span>; cathode <span class="chem">Ag^+ + e- -> Ag</span>.
        "두 반쪽 반응식: 산화 전극 <span class=\"chem\">Ag -> Ag^+ + e-</span>; 환원 전극 <span class=\"chem\">Ag^+ + e- -> Ag</span>.",
      ],
    },

    // ── r3-2h-q040 · mcq · exam · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q040": {
      // EN: <p>An iron nail is copper-plated, with a copper anode in aqueous copper(II) sulfate. Which half-equation shows the reaction at the anode?</p>
      stem: "<p>황산 구리(II) 수용액에서 구리 산화 전극을 써서 철 못에 구리 도금을 합니다. 산화 전극의 반응을 나타내는 반쪽 반응식은 어느 것입니까?</p>",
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
        "산화 전극은 구리로 되어 있어요. 산화는 산화 전극에서 일어나요.",
      ],
      // EN: <p>At the copper anode, copper atoms are oxidized and dissolve: <span class="chem">Cu -> Cu^2+ + 2e-</span>. These ions replace the <span class="chem">Cu^2+</span> deposited on the nail.</p>
      solution: "<p>구리 산화 전극에서는 구리 원자가 산화되어 녹아요: <span class=\"chem\">Cu -> Cu^2+ + 2e-</span>. 이 이온이 못에 석출된 <span class=\"chem\">Cu^2+</span>을 채워 줘요.</p>",
      misconception: {
        // EN (option A): This is reduction, the reaction on the nail at the cathode.
        "0": "이것은 환원이고, 환원 전극인 못에서 일어나는 반응이에요.",
        // EN (option B): Water is oxidized only when the anode is inert. Copper (+0.34 V) is oxidized more readily than water (+1.23 V).
        "1": "물은 산화 전극이 불활성일 때만 산화돼요. 구리(+0.34 V)가 물(+1.23 V)보다 더 쉽게 산화돼요.",
        // EN (option D): The iron nail is the cathode, so it is not oxidized. This would happen only if it were wrongly connected as the anode.
        "3": "철 못은 환원 전극이므로 산화되지 않아요. 잘못 연결해서 산화 전극이 된 경우에만 일어나는 일이에요.",
      },
    },

    // ── r3-2h-q041 · mcq · challenge · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q041": {
      // EN: <p>A student copper-plates a key in aqueous copper(II) sulfate, but uses a graphite rod as the anode instead of a copper bar. How does this change the process?</p>
      stem: "<p>한 학생이 황산 구리(II) 수용액에서 열쇠에 구리 도금을 하는데, 산화 전극으로 구리 막대 대신 흑연 막대를 씁니다. 이것은 과정을 어떻게 바꿉니까?</p>",
      options: [
        // EN: Nothing changes: copper is still deposited and the <span class="chem">Cu^2+</span> concentration stays constant.
        "아무것도 바뀌지 않는다. 구리는 여전히 석출되고 <span class=\"chem\">Cu^2+</span> 농도는 일정하다.",
        // EN: Oxygen forms at the anode and the concentration of <span class="chem">Cu^2+</span> falls, so the plating slows down.
        "산화 전극에서 산소가 생기고 <span class=\"chem\">Cu^2+</span> 농도가 줄어들어 도금 속도가 느려진다.",
        // EN: No copper is deposited, because there is no copper anode to supply it.
        "구리를 공급할 구리 산화 전극이 없으므로 구리가 석출되지 않는다.",
        // EN: The graphite anode dissolves and carbon is deposited on the key.
        "흑연 산화 전극이 녹고 탄소가 열쇠에 석출된다.",
      ],
      hints: [
        // EN: What is oxidized at an inert anode in copper(II) sulfate solution?
        "황산 구리(II) 용액에서 불활성 산화 전극에서는 무엇이 산화될까요?",
        // EN: Is anything replacing the copper ions deposited on the key?
        "열쇠에 석출된 구리 이온을 대신 채워 주는 것이 있을까요?",
      ],
      // EN: <p>At an inert anode water is oxidized: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Copper ions are still deposited on the key, but nothing replaces them, so their concentration (and the blue colour) falls and the solution becomes acidic.</p>
      solution: "<p>불활성 산화 전극에서는 물이 산화돼요: <span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>. 구리 이온은 여전히 열쇠에 석출되지만 그것을 채워 주는 것이 없으므로 구리 이온 농도(와 파란색)가 줄어들고 용액은 산성이 돼요.</p>",
      misconception: {
        // EN (option A): A copper anode replaces the copper ions that are deposited. Graphite cannot do this, so the solution is gradually used up.
        "0": "구리 산화 전극은 석출되는 구리 이온을 채워 줘요. 흑연은 그럴 수 없으므로 용액이 점점 소모돼요.",
        // EN (option C): The copper ions already in the solution are deposited on the key at first. The anode is not the direct source of the deposit.
        "2": "처음에는 용액에 이미 있는 구리 이온이 열쇠에 석출돼요. 산화 전극이 석출물의 직접적인 공급원은 아니에요.",
        // EN (option D): Graphite is inert in this cell. Water is oxidized at its surface instead.
        "3": "이 전지에서 흑연은 불활성이에요. 대신 그 표면에서 물이 산화돼요.",
      },
    },

    // ── r3-2h-q042 · order · exam · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q042": {
      // EN: <p>Put these steps for silver-plating a metal spoon in a sensible order.</p>
      stem: "<p>금속 숟가락에 은도금을 하는 단계를 알맞은 순서로 놓으시오.</p>",
      options: [
        // EN: Clean and degrease the spoon so the coating will stick.
        "도금층이 잘 붙도록 숟가락을 닦고 기름기를 제거한다.",
        // EN: Connect the spoon to the negative terminal and a silver bar to the positive terminal.
        "숟가락을 (−)단자에, 은 막대를 (+)단자에 연결한다.",
        // EN: Dip both electrodes into aqueous silver nitrate.
        "두 전극을 질산 은 수용액에 담근다.",
        // EN: Pass a small direct current for a measured time.
        "정해진 시간 동안 약한 직류 전류를 흘려 준다.",
        // EN: Remove the spoon, rinse it with water and dry it.
        "숟가락을 꺼내 물로 헹구고 말린다.",
      ],
      hints: [
        // EN: The surface must be ready before any metal is deposited.
        "금속이 석출되기 전에 표면이 준비되어 있어야 해요.",
        // EN: Current flows only once the circuit is complete through the electrolyte.
        "전해질을 통해 회로가 완성되어야만 전류가 흘러요.",
      ],
      // EN: <p>Clean → connect (spoon = cathode, silver = anode) → immerse in silver nitrate solution → pass a small current → rinse and dry. A small current gives an even coating that sticks well.</p>
      solution: "<p>닦기 → 연결하기(숟가락 = 환원 전극, 은 = 산화 전극) → 질산 은 용액에 담그기 → 약한 전류 흘리기 → 헹구고 말리기. 약한 전류는 고르고 잘 붙는 도금층을 만들어요.</p>",
    },

  }
});
