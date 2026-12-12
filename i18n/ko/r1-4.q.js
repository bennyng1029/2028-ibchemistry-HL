/* r1-4 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r1-4', {
  questions: {

    // ── r1-4-q001 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q001": {
      // EN: <p>One mole of a substance is compared in three states under the same conditions. Which statement about its entropy is correct?</p>
      stem: "<p>어떤 물질 1 mol을 같은 조건에서 세 가지 상태로 비교해요. 엔트로피에 대한 설명으로 옳은 것은?</p>",
      options: [
        // EN: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid)
        "<i>S</i>(기체) &gt; <i>S</i>(액체) &gt; <i>S</i>(고체)",
        // EN: <i>S</i>(solid) &gt; <i>S</i>(liquid) &gt; <i>S</i>(gas)
        "<i>S</i>(고체) &gt; <i>S</i>(액체) &gt; <i>S</i>(기체)",
        // EN: <i>S</i>(liquid) &gt; <i>S</i>(gas) &gt; <i>S</i>(solid)
        "<i>S</i>(액체) &gt; <i>S</i>(기체) &gt; <i>S</i>(고체)",
        // EN: The entropy is the same in every state, because the amount of substance is the same.
        "물질의 양이 같으므로 엔트로피는 어떤 상태에서도 같다.",
      ],
      hints: [
        // EN: Entropy measures how spread out matter and energy are.
        "엔트로피는 물질과 에너지가 얼마나 퍼져 있는지를 나타내요.",
        // EN: In which state can the particles move most freely and spread furthest?
        "입자가 가장 자유롭게 움직이며 가장 멀리 퍼질 수 있는 상태는 무엇일까요?",
      ],
      // EN: <p>Gas particles move freely through the whole container, so a gas has the most ways to distribute its matter and energy. A liquid is next, and a solid, with particles in fixed positions, has the lowest entropy: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid).</p>
      solution: "<p>기체 입자는 용기 전체를 자유롭게 움직이므로, 기체는 물질과 에너지를 분배하는 방법이 가장 많아요. 그다음이 액체이고, 입자가 고정된 자리에 있는 고체의 엔트로피가 가장 낮아요: <i>S</i>(기체) &gt; <i>S</i>(액체) &gt; <i>S</i>(고체).</p>",
      misconception: {
        // EN (option B): This is the reverse. Particles in a solid are fixed in place, so matter and energy are least dispersed. Gas particles spread through the whole container.
        "1": "이것은 거꾸로예요. 고체의 입자는 제자리에 고정되어 있어서 물질과 에너지가 가장 덜 분산되어 있어요. 기체 입자는 용기 전체로 퍼져요.",
        // EN (option C): A liquid is more dispersed than a solid, but gas particles move freely and far apart, so a gas has the highest entropy.
        "2": "액체는 고체보다 더 분산되어 있지만, 기체 입자는 자유롭게 멀리 떨어져 움직이므로 기체의 엔트로피가 가장 높아요.",
        // EN (option D): Entropy depends on how dispersed the particles and their energy are, not only on how many particles there are.
        "3": "엔트로피는 입자가 몇 개인지만이 아니라 입자와 그 에너지가 얼마나 분산되어 있는지에 따라 정해져요.",
      },
    },

    // ── r1-4-q002 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q002": {
      // EN: <p>Which change has a <strong>negative</strong> entropy change, ΔS?</p>
      stem: "<p>엔트로피 변화 ΔS가 <strong>음수</strong>인 변화는 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">2NO2(g) -> N2O4(g)</span>
        "<span class=\"chem\">2NO2(g) -> N2O4(g)</span>",
        // EN: <span class="chem">NH4Cl(s) -> NH4+(aq) + Cl-(aq)</span>
        "<span class=\"chem\">NH4Cl(s) -> NH4+(aq) + Cl-(aq)</span>",
        // EN: <span class="chem">C2H5OH(l) -> C2H5OH(g)</span>
        "<span class=\"chem\">C2H5OH(l) -> C2H5OH(g)</span>",
        // EN: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>
        "<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>",
      ],
      hints: [
        // EN: Count the moles of gas on each side of each equation.
        "각 반응식에서 양쪽의 기체 몰수를 세어 보세요.",
        // EN: Look for the change where the moles of gas go down.
        "기체의 몰수가 줄어드는 변화를 찾으세요.",
      ],
      // EN: <p>In <span class="chem">2NO2(g) -> N2O4(g)</span>, 2 mol of gas become 1 mol of gas. Fewer gas particles means less dispersal of matter and energy, so ΔS is negative. The other three changes all increase the dispersal of matter.</p>
      solution: "<p><span class=\"chem\">2NO2(g) -> N2O4(g)</span>에서는 기체 2 mol이 기체 1 mol이 돼요. 기체 입자가 줄면 물질과 에너지의 분산이 줄어드므로 ΔS는 음수예요. 나머지 세 변화는 모두 물질의 분산을 늘려요.</p>",
      misconception: {
        // EN (option B): Dissolving spreads ions from a fixed lattice through the solution, so entropy usually increases.
        "1": "용해는 고정된 격자의 이온을 용액 속으로 퍼뜨리므로 보통 엔트로피가 증가해요.",
        // EN (option C): Evaporation turns a liquid into a gas, which is a large increase in entropy.
        "2": "증발은 액체를 기체로 바꾸므로 엔트로피가 크게 증가해요.",
        // EN (option D): A gas is produced from a solid (0 → 1 mol of gas), so entropy increases.
        "3": "고체에서 기체가 생기므로(기체 0 → 1 mol) 엔트로피가 증가해요.",
      },
    },

    // ── r1-4-q003 · multi · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q003": {
      // EN: <p>Select <strong>all</strong> the changes in which the entropy of the system increases.</p>
      stem: "<p>계의 엔트로피가 증가하는 변화를 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: Ice melting at 0 °C
        "0 °C에서 얼음이 녹는 것",
        // EN: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>
        "<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>",
        // EN: Sugar dissolving in water
        "설탕이 물에 녹는 것",
        // EN: <span class="chem">N2O4(g) -> 2NO2(g)</span>
        "<span class=\"chem\">N2O4(g) -> 2NO2(g)</span>",
        // EN: Steam condensing on a cold window
        "수증기가 차가운 유리창에서 응결하는 것",
      ],
      hints: [
        // EN: Solid → liquid → gas increases entropy. Dissolving usually does too.
        "고체 → 액체 → 기체로 갈수록 엔트로피가 증가해요. 용해도 보통 그래요.",
        // EN: For reactions, compare the moles of gas on each side.
        "반응에서는 양쪽의 기체 몰수를 비교하세요.",
      ],
      // EN: <p>Melting (solid → liquid), dissolving (particles spread through the solution) and <span class="chem">N2O4(g) -> 2NO2(g)</span> (1 → 2 mol of gas) all increase entropy. Forming liquid water from 3 mol of gas, and condensing steam, both decrease it.</p>
      solution: "<p>융해(고체 → 액체), 용해(입자가 용액 속으로 퍼짐), <span class=\"chem\">N2O4(g) -> 2NO2(g)</span>(기체 1 → 2 mol)는 모두 엔트로피를 증가시켜요. 기체 3 mol에서 액체 물이 생기는 변화와 수증기의 응결은 둘 다 엔트로피를 감소시켜요.</p>",
      misconception: {
        // EN (option B): 3 mol of gas become a liquid, so the entropy of the system falls sharply.
        "1": "기체 3 mol이 액체가 되므로 계의 엔트로피는 크게 감소해요.",
        // EN (option E): Condensing turns a gas into a liquid, which decreases entropy.
        "4": "응결은 기체를 액체로 바꾸므로 엔트로피가 감소해요.",
      },
    },

    // ── r1-4-q004 · short · foundation · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q004": {
      // EN: <p>State what is meant by <strong>entropy</strong>, and explain why one mole of water vapour has a higher entropy than one mole of liquid water at the same temperature.</p>
      stem: "<p><strong>엔트로피</strong>가 무엇을 뜻하는지 쓰고 (state), 같은 온도에서 수증기 1 mol이 액체 물 1 mol보다 엔트로피가 더 높은 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: Use the guide’s key word: dispersal.
        "교육과정 안내서의 핵심어인 ‘분산’을 쓰세요.",
        // EN: Compare how far apart and how free the particles are in a gas and in a liquid.
        "기체와 액체에서 입자가 얼마나 멀리 떨어져 있고 얼마나 자유로운지 비교하세요.",
      ],
      // EN: <p>Entropy measures how dispersed matter and energy are. Gas molecules move freely through the whole volume, so their matter and energy are far more spread out than in a liquid. Higher dispersal means higher entropy.</p>
      solution: "<p>엔트로피는 물질과 에너지가 얼마나 분산되어 있는지를 나타내요. 기체 분자는 전체 부피를 자유롭게 움직이므로 물질과 에너지가 액체보다 훨씬 더 널리 퍼져 있어요. 분산이 클수록 엔트로피가 높아요.</p>",
      // EN: <p>Entropy is a measure of the dispersal (or distribution) of matter and/or energy in a system. In water vapour the molecules move freely and are far apart, so there are many more ways to distribute the molecules and their energy than in the liquid, where they stay close together.</p>
      answer: "<p>엔트로피는 계 안에서 물질이나 에너지(또는 둘 다)가 분산되거나 분포한 정도를 나타내는 척도이다. 수증기에서는 분자가 자유롭게 움직이고 멀리 떨어져 있으므로, 분자가 서로 가까이 있는 액체보다 분자와 그 에너지를 분배하는 방법이 훨씬 많다.</p>",
      markscheme: [
        // EN: Entropy: a measure of the dispersal / distribution of matter and/or energy (in a system). (“Disorder” alone is not enough.)
        "엔트로피: (계 안에서) 물질이나 에너지(또는 둘 다)가 분산되거나 분포한 정도의 척도. (“무질서”만으로는 부족하다.)",
        // EN: Gas particles are further apart / move more freely, so matter and energy are more dispersed (more ways to distribute them) than in the liquid.
        "기체 입자는 더 멀리 떨어져 있고 더 자유롭게 움직이므로, 액체보다 물질과 에너지가 더 분산되어 있다(분배하는 방법이 더 많다).",
      ],
    },

    // ── r1-4-q005 · mcq · exam · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q005": {
      // EN: <p>Which reaction has the largest <strong>increase</strong> in entropy?</p>
      stem: "<p>엔트로피가 가장 크게 <strong>증가</strong>하는 반응은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">NH4Cl(s) -> NH3(g) + HCl(g)</span>
        "<span class=\"chem\">NH4Cl(s) -> NH3(g) + HCl(g)</span>",
        // EN: <span class="chem">2H2O2(l) -> 2H2O(l) + O2(g)</span>
        "<span class=\"chem\">2H2O2(l) -> 2H2O(l) + O2(g)</span>",
        // EN: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>
        "<span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span>",
        // EN: <span class="chem">C(s) + O2(g) -> CO2(g)</span>
        "<span class=\"chem\">C(s) + O2(g) -> CO2(g)</span>",
      ],
      hints: [
        // EN: Find the change in the number of moles of gas for each reaction.
        "각 반응에서 기체 몰수의 변화를 구하세요.",
        // EN: The largest increase in moles of gas gives the largest increase in entropy.
        "기체 몰수가 가장 많이 늘어나는 반응에서 엔트로피가 가장 크게 증가해요.",
      ],
      // EN: <p>Moles of gas: A 0 → 2; B 0 → 1; C 2 → 2; D 1 → 1. Reaction A makes 2 mol of gas from a solid, so it has the largest increase in entropy.</p>
      solution: "<p>기체의 몰수: A 0 → 2, B 0 → 1, C 2 → 2, D 1 → 1. 반응 A는 고체에서 기체 2 mol이 생기므로 엔트로피가 가장 크게 증가해요.</p>",
      misconception: {
        // EN (option B): This does increase entropy, but only 1 mol of gas forms. Another reaction makes more gas from a solid.
        "1": "엔트로피가 증가하는 것은 맞지만, 생기는 기체는 1 mol뿐이에요. 고체에서 더 많은 기체를 만드는 반응이 따로 있어요.",
        // EN (option C): There are 2 mol of gas on each side, so the entropy change is small.
        "2": "양쪽 모두 기체가 2 mol이므로 엔트로피 변화는 작아요.",
        // EN (option D): 1 mol of gas becomes 1 mol of gas. The entropy change is close to zero.
        "3": "기체 1 mol이 기체 1 mol이 돼요. 엔트로피 변화는 0에 가까워요.",
      },
    },

    // ── r1-4-q006 · order · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q006": {
      // EN: <p>Put these reactions in order of their entropy change, ΔS, from the <strong>most negative</strong> to the <strong>most positive</strong>. Use the moles of gas; no data are needed.</p>
      stem: "<p>다음 반응을 엔트로피 변화 ΔS가 <strong>가장 음수인 것</strong>부터 <strong>가장 양수인 것</strong>까지 순서대로 놓으세요. 기체의 몰수를 이용하세요. 자료는 필요 없어요.</p>",
      options: [
        // EN: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>
        "<span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>",
        // EN: <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>
        "<span class=\"chem\">2SO2(g) + O2(g) -> 2SO3(g)</span>",
        // EN: <span class="chem">C(s) + O2(g) -> CO2(g)</span>
        "<span class=\"chem\">C(s) + O2(g) -> CO2(g)</span>",
        // EN: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>
        "<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>",
        // EN: <span class="chem">NH4Cl(s) -> NH3(g) + HCl(g)</span>
        "<span class=\"chem\">NH4Cl(s) -> NH3(g) + HCl(g)</span>",
      ],
      hints: [
        // EN: Write the change in moles of gas, Δn(gas), for each reaction.
        "각 반응의 기체 몰수 변화 Δn(기체)를 쓰세요.",
        // EN: The values are −2, −1, 0, +1 and +2.
        "값은 −2, −1, 0, +1, +2예요.",
      ],
      // EN: <p>Δn(gas): <span class="chem">N2 + 3H2</span> −2; <span class="chem">2SO2 + O2</span> −1; <span class="chem">C + O2</span> 0; <span class="chem">CaCO3</span> +1; <span class="chem">NH4Cl</span> +2. The change in moles of gas sets the order of ΔS, from most negative to most positive.</p>
      solution: "<p>Δn(기체): <span class=\"chem\">N2 + 3H2</span> −2, <span class=\"chem\">2SO2 + O2</span> −1, <span class=\"chem\">C + O2</span> 0, <span class=\"chem\">CaCO3</span> +1, <span class=\"chem\">NH4Cl</span> +2. 기체 몰수의 변화가 ΔS의 순서(가장 음수인 것에서 가장 양수인 것까지)를 정해요.</p>",
    },

    // ── r1-4-q007 · short · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q007": {
      // EN: <p>Magnesium burns in oxygen: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>Predict the sign of the entropy change of the system, and explain your answer.</p>
      stem: "<p>마그네슘이 산소에서 연소해요: <span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>계의 엔트로피 변화의 부호를 예측하고 (predict), 답을 설명하시오 (explain).</p>",
      hints: [
        // EN: Look at the state symbols.
        "상태 기호를 보세요.",
        // EN: What happens to the number of moles of gas?
        "기체의 몰수는 어떻게 될까요?",
      ],
      // EN: <p>The only gas, <span class="chem">O2</span>, is used up and a solid forms. Moles of gas fall from 1 to 0, so the system becomes less dispersed: ΔS is negative. (Given data: ΔS<sup>⦵</sup> = −216.8 <span class="unit">J K-1 mol-1</span>.)</p>
      solution: "<p>유일한 기체인 <span class=\"chem\">O2</span>가 소모되고 고체가 생겨요. 기체의 몰수가 1에서 0으로 줄어 계의 분산이 줄므로 ΔS는 음수예요. (주어진 자료: ΔS<sup>⦵</sup> = −216.8 <span class=\"unit\">J K-1 mol-1</span>.)</p>",
      // EN: <p>ΔS is negative. One mole of gas is used up and only solids are formed (moles of gas 1 → 0), so matter and energy become less dispersed.</p>
      answer: "<p>ΔS는 음수이다. 기체 1 mol이 소모되고 고체만 생기므로(기체의 몰수 1 → 0) 물질과 에너지가 덜 분산된다.</p>",
      markscheme: [
        // EN: Negative / entropy decreases.
        "음수 / 엔트로피가 감소한다.",
        // EN: Gas (oxygen) is converted into a solid / the number of moles of gas decreases (from 1 to 0).
        "기체(산소)가 고체로 바뀐다 / 기체의 몰수가 감소한다(1에서 0으로).",
      ],
    },

    // ── r1-4-q008 · mcq · challenge · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q008": {
      // EN: <p>Why is the entropy of a perfect crystal at 0 K predicted to be zero?</p>
      stem: "<p>0 K에서 완전한 결정의 엔트로피가 0이라고 예측하는 이유는 무엇인가요?</p>",
      options: [
        // EN: The enthalpy of formation of every substance is zero at 0 K.
        "0 K에서는 모든 물질의 생성 엔탈피가 0이기 때문이다.",
        // EN: There is only one possible arrangement of the particles and their energy.
        "입자와 그 에너지를 배열하는 방법이 단 한 가지뿐이기 때문이다.",
        // EN: All the particles have turned into a gas of zero volume.
        "모든 입자가 부피가 0인 기체로 변하기 때문이다.",
        // EN: Entropy is only defined at 298 K, so it is taken as zero at any other temperature.
        "엔트로피는 298 K에서만 정의되므로 다른 온도에서는 0으로 본다.",
      ],
      hints: [
        // EN: Entropy measures the number of ways matter and energy can be distributed.
        "엔트로피는 물질과 에너지를 분배하는 방법의 수를 나타내요.",
        // EN: In a perfect crystal at 0 K, can the particles or their energy be arranged in more than one way?
        "0 K의 완전한 결정에서 입자나 에너지를 두 가지 이상의 방법으로 배열할 수 있나요?",
      ],
      // EN: <p>In a perfect crystal at 0 K every particle is in its single lattice position and has the lowest possible energy. There is only one way to arrange the particles and the energy, so nothing is dispersed and S = 0. This links to Structure 1.1.</p>
      solution: "<p>0 K의 완전한 결정에서는 모든 입자가 하나뿐인 격자 자리에 있고 에너지가 가장 낮아요. 입자와 에너지를 배열하는 방법이 한 가지뿐이므로 분산된 것이 없고 S = 0이에요. 이것은 Structure 1.1과 연결돼요.</p>",
      misconception: {
        // EN (option A): Enthalpy and entropy are different quantities. A zero ΔH<sub>f</sub> is a convention for elements; it says nothing about dispersal.
        "0": "엔탈피와 엔트로피는 서로 다른 양이에요. ΔH<sub>f</sub>가 0인 것은 원소에 대한 약속일 뿐이고, 분산 정도에 대해서는 아무것도 말해 주지 않아요.",
        // EN (option C): At 0 K a substance is a solid with its particles fixed in place, not a gas.
        "2": "0 K에서 물질은 입자가 제자리에 고정된 고체이지 기체가 아니에요.",
        // EN (option D): Entropy has a value at every temperature. Tables use 298 K as a standard temperature, but entropy is not defined only there.
        "3": "엔트로피는 모든 온도에서 값이 있어요. 표에서는 298 K를 표준 온도로 쓰지만, 엔트로피가 그 온도에서만 정의되는 것은 아니에요.",
      },
    },

    // ── r1-4-q009 · mcq · challenge · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q009": {
      // EN: <p>A student says: “The standard entropy of <span class="chem">O2(g)</span> is zero, because it is an element in its standard state.” Which statement correctly answers the student?</p>
      stem: "<p>한 학생이 말했어요. “<span class=\"chem\">O2(g)</span>는 표준 상태의 원소이므로 표준 엔트로피가 0이다.” 이 학생에게 올바르게 답한 것은?</p>",
      options: [
        // EN: The student is right: elements in their standard states have S<sup>⦵</sup> = 0 and ΔH<sub>f</sub><sup>⦵</sup> = 0.
        "학생의 말이 맞다. 표준 상태의 원소는 S<sup>⦵</sup> = 0이고 ΔH<sub>f</sub><sup>⦵</sup> = 0이다.",
        // EN: The student is wrong: only solid elements have S<sup>⦵</sup> = 0.
        "학생의 말이 틀렸다. 고체 원소만 S<sup>⦵</sup> = 0이다.",
        // EN: The student is wrong: S<sup>⦵</sup> is an absolute value for the substance itself and is positive for every substance at 298 K.
        "학생의 말이 틀렸다. S<sup>⦵</sup>는 물질 자체의 절대적인 값이고, 298 K에서 모든 물질에서 양수이다.",
        // EN: The student is right for gases, because gas molecules are already fully dispersed.
        "기체에 대해서는 학생의 말이 맞다. 기체 분자는 이미 완전히 분산되어 있기 때문이다.",
      ],
      hints: [
        // EN: Is S<sup>⦵</sup> a change, like ΔH<sub>f</sub><sup>⦵</sup>, or a value for the substance itself?
        "S<sup>⦵</sup>는 ΔH<sub>f</sub><sup>⦵</sup>처럼 변화일까요, 아니면 물질 자체의 값일까요?",
        // EN: When would a substance have zero entropy?
        "물질의 엔트로피가 0이 되는 것은 언제일까요?",
      ],
      // EN: <p>S<sup>⦵</sup> is the absolute entropy of one mole of the substance. Above 0 K every substance has some dispersal of matter and energy, so S<sup>⦵</sup> is positive. For <span class="chem">O2(g)</span> it is about 205 <span class="unit">J K-1 mol-1</span>. Forgetting this is a classic error when calculating ΔS<sup>⦵</sup>.</p>
      solution: "<p>S<sup>⦵</sup>는 물질 1 mol의 절대 엔트로피예요. 0 K보다 높으면 모든 물질에는 어느 정도 물질과 에너지의 분산이 있으므로 S<sup>⦵</sup>는 양수예요. <span class=\"chem\">O2(g)</span>는 약 205 <span class=\"unit\">J K-1 mol-1</span>이에요. 이것을 잊는 것은 ΔS<sup>⦵</sup>를 계산할 때 흔한 실수예요.</p>",
      misconception: {
        // EN (option A): ΔH<sub>f</sub><sup>⦵</sup> is a change measured from the elements, so it is zero for them. S<sup>⦵</sup> is not a change: it measures the dispersal in the substance itself.
        "0": "ΔH<sub>f</sub><sup>⦵</sup>는 원소를 기준으로 잰 변화이므로 원소에서는 0이에요. S<sup>⦵</sup>는 변화가 아니라 물질 자체의 분산 정도를 나타내요.",
        // EN (option B): Solid elements also have positive standard entropies at 298 K (for example graphite, 5.7 <span class="unit">J K-1 mol-1</span>). Only a perfect crystal at 0 K has zero entropy.
        "1": "고체 원소도 298 K에서는 표준 엔트로피가 양수예요(예: 흑연 5.7 <span class=\"unit\">J K-1 mol-1</span>). 엔트로피가 0인 것은 0 K의 완전한 결정뿐이에요.",
        // EN (option D): Gases have the <em>highest</em> entropies, not zero. Being dispersed means high entropy.
        "3": "기체의 엔트로피는 0이 아니라 <em>가장 높아요</em>. 분산되어 있다는 것은 엔트로피가 높다는 뜻이에요.",
      },
    },

    // ── r1-4-q010 · numeric · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q010": {
      // EN: <p>Calculate the standard entropy change, in <span class="unit">J K-1 mol-1</span>, for the vaporization of water: <span class="chem">H2O(l) -> H2O(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">70.0</td></tr><tr><th scope="row"><span class="chem">H2O(g)</span></th><td class="num">188.8</td></tr></tbody></table></div>
      stem: "<p>물의 기화 <span class=\"chem\">H2O(l) -> H2O(g)</span>의 표준 엔트로피 변화를 <span class=\"unit\">J K-1 mol-1</span> 단위로 계산하시오 (calculate).</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">70.0</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(g)</span></th><td class=\"num\">188.8</td></tr></tbody></table></div>",
      hints: [
        // EN: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(products) − S<sup>⦵</sup>(reactants).
        "ΔS<sup>⦵</sup> = S<sup>⦵</sup>(생성물) − S<sup>⦵</sup>(반응물).",
        // EN: 188.8 − 70.0. Should the answer be positive or negative?
        "188.8 − 70.0. 답은 양수일까요, 음수일까요?",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 188.8 − 70.0 = <strong>+118.8 <span class="unit">J K-1 mol-1</span></strong></div><p>Positive, as expected when a liquid turns into a gas.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 188.8 − 70.0 = <strong>+118.8 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>액체가 기체로 바뀔 때 예상한 대로 양수예요.</p>",
    },

    // ── r1-4-q011 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q011": {
      // EN: <p>Which expression gives ΔS<sup>⦵</sup> for <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>?</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>의 ΔS<sup>⦵</sup>를 나타내는 식은 어느 것인가요?</p>",
      options: [
        // EN: 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]
        "2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]",
        // EN: S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)]
        "S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)]",
        // EN: [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)] − 2S<sup>⦵</sup>(NH<sub>3</sub>)
        "[S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)] − 2S<sup>⦵</sup>(NH<sub>3</sub>)",
        // EN: 2S<sup>⦵</sup>(NH<sub>3</sub>)
        "2S<sup>⦵</sup>(NH<sub>3</sub>)",
      ],
      hints: [
        // EN: Products minus reactants.
        "생성물에서 반응물을 빼요.",
        // EN: Multiply each S<sup>⦵</sup> by its coefficient, and include the elements.
        "각 S<sup>⦵</sup>에 계수를 곱하고, 원소도 포함하세요.",
      ],
      // EN: <p>Δ<i>S</i><sup>⦵</sup> = ΣS<sup>⦵</sup>(products) − ΣS<sup>⦵</sup>(reactants) = 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]. Every term is multiplied by its coefficient, and the elements are included because their S<sup>⦵</sup> is not zero.</p>
      solution: "<p>Δ<i>S</i><sup>⦵</sup> = ΣS<sup>⦵</sup>(생성물) − ΣS<sup>⦵</sup>(반응물) = 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]. 모든 항에 계수를 곱하고, 원소의 S<sup>⦵</sup>는 0이 아니므로 원소도 포함해요.</p>",
      misconception: {
        // EN (option B): The coefficients are missing. S<sup>⦵</sup> is per mole, so each value must be multiplied by the number of moles in the equation.
        "1": "계수가 빠졌어요. S<sup>⦵</sup>는 1 mol당 값이므로 각 값에 반응식의 몰수를 곱해야 해요.",
        // EN (option C): This is reactants minus products, which gives the right size but the wrong sign.
        "2": "반응물에서 생성물을 뺀 식이에요. 크기는 맞지만 부호가 틀려요.",
        // EN (option D): This treats the elements as having zero entropy. Elements have positive standard entropies, so they must be included.
        "3": "원소의 엔트로피를 0으로 본 식이에요. 원소의 표준 엔트로피는 양수이므로 포함해야 해요.",
      },
    },

    // ── r1-4-q012 · numeric · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q012": {
      // EN: <p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">SO2(g)</span></th><td class="num">248.2</td></tr><tr><th scope="row"><span class="chem">O2(g)</span></th><td class="num">205.2</td></tr><tr><th scope="row"><span class="chem">SO3(g)</span></th><td class="num">256.8</td></tr></tbody></table></div>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) -> 2SO3(g)</span>의 ΔS<sup>⦵</sup>를 <span class=\"unit\">J K-1 mol-1</span> 단위로 계산하시오 (calculate).</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">SO2(g)</span></th><td class=\"num\">248.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">O2(g)</span></th><td class=\"num\">205.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">SO3(g)</span></th><td class=\"num\">256.8</td></tr></tbody></table></div>",
      hints: [
        // EN: Multiply each value by its coefficient: two of SO<sub>2</sub> and two of SO<sub>3</sub>.
        "각 값에 계수를 곱하세요. SO<sub>2</sub> 2 mol, SO<sub>3</sub> 2 mol이에요.",
        // EN: Products: 2(256.8). Reactants: 2(248.2) + 205.2.
        "생성물: 2(256.8). 반응물: 2(248.2) + 205.2.",
      ],
      // EN: <div class="worked__math">ΣS<sup>⦵</sup>(products) = 2(256.8) = 513.6</div><div class="worked__math">ΣS<sup>⦵</sup>(reactants) = 2(248.2) + 205.2 = 701.6</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 513.6 − 701.6 = <strong>−188.0 <span class="unit">J K-1 mol-1</span></strong></div><p>Negative: 3 mol of gas become 2 mol of gas.</p>
      solution: "<div class=\"worked__math\">ΣS<sup>⦵</sup>(생성물) = 2(256.8) = 513.6</div><div class=\"worked__math\">ΣS<sup>⦵</sup>(반응물) = 2(248.2) + 205.2 = 701.6</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 513.6 − 701.6 = <strong>−188.0 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>음수예요. 기체 3 mol이 기체 2 mol이 되기 때문이에요.</p>",
    },

    // ── r1-4-q013 · numeric · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q013": {
      // EN: <p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for the complete combustion of methane: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CH4(g)</span></th><td class="num">186.3</td></tr><tr><th scope="row"><span class="chem">O2(g)</span></th><td class="num">205.2</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">213.8</td></tr><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">70.0</td></tr></tbody></table></div>
      stem: "<p>methane의 완전 연소 <span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>의 ΔS<sup>⦵</sup>를 <span class=\"unit\">J K-1 mol-1</span> 단위로 계산하시오 (calculate).</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CH4(g)</span></th><td class=\"num\">186.3</td></tr><tr><th scope=\"row\"><span class=\"chem\">O2(g)</span></th><td class=\"num\">205.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">213.8</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">70.0</td></tr></tbody></table></div>",
      hints: [
        // EN: Check the state of water: use the value for H<sub>2</sub>O(l).
        "물의 상태를 확인하세요. H<sub>2</sub>O(l)의 값을 쓰세요.",
        // EN: Products: 213.8 + 2(70.0). Reactants: 186.3 + 2(205.2).
        "생성물: 213.8 + 2(70.0). 반응물: 186.3 + 2(205.2).",
      ],
      // EN: <div class="worked__math">ΣS<sup>⦵</sup>(products) = 213.8 + 2(70.0) = 353.8</div><div class="worked__math">ΣS<sup>⦵</sup>(reactants) = 186.3 + 2(205.2) = 596.7</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 353.8 − 596.7 = <strong>−242.9 <span class="unit">J K-1 mol-1</span></strong></div><p>Strongly negative: 3 mol of gas become 1 mol of gas and a liquid.</p>
      solution: "<div class=\"worked__math\">ΣS<sup>⦵</sup>(생성물) = 213.8 + 2(70.0) = 353.8</div><div class=\"worked__math\">ΣS<sup>⦵</sup>(반응물) = 186.3 + 2(205.2) = 596.7</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 353.8 − 596.7 = <strong>−242.9 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>크게 음수예요. 기체 3 mol이 기체 1 mol과 액체가 되기 때문이에요.</p>",
    },

    // ── r1-4-q014 · mcq · exam · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q014": {
      // EN: <p>What is ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">N2(g)</span></th><td class="num">191.6</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">192.8</td></tr></tbody></table></div>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>의 ΔS<sup>⦵</sup>는 <span class=\"unit\">J K-1 mol-1</span> 단위로 얼마인가요?</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">N2(g)</span></th><td class=\"num\">191.6</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">192.8</td></tr></tbody></table></div>",
      options: [
        // EN: −198.1
        "−198.1",
        // EN: +198.1
        "+198.1",
        // EN: −129.5
        "−129.5",
        // EN: +385.6
        "+385.6",
      ],
      hints: [
        // EN: Products minus reactants, each multiplied by its coefficient.
        "생성물에서 반응물을 빼고, 각각에 계수를 곱하세요.",
        // EN: Predict the sign from the moles of gas before you calculate.
        "계산하기 전에 기체의 몰수로 부호를 예측하세요.",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = 385.6 − 583.7 = <strong>−198.1 <span class="unit">J K-1 mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = 385.6 − 583.7 = <strong>−198.1 <span class=\"unit\">J K-1 mol-1</span></strong></div>",
      misconception: {
        // EN (option B): Right size, wrong sign: you subtracted products from reactants. Moles of gas fall from 4 to 2, so ΔS must be negative.
        "1": "크기는 맞지만 부호가 틀렸어요. 생성물에서 반응물을 빼야 하는데 거꾸로 뺐어요. 기체의 몰수가 4에서 2로 줄므로 ΔS는 음수여야 해요.",
        // EN (option C): You left out the coefficients. There are 2 mol of NH<sub>3</sub> and 3 mol of H<sub>2</sub> in the equation.
        "2": "계수를 빠뜨렸어요. 반응식에는 NH<sub>3</sub> 2 mol과 H<sub>2</sub> 3 mol이 있어요.",
        // EN (option D): You treated the elements N<sub>2</sub> and H<sub>2</sub> as having zero entropy. Their S<sup>⦵</sup> values are positive and must be subtracted.
        "3": "원소 N<sub>2</sub>와 H<sub>2</sub>의 엔트로피를 0으로 봤어요. 이들의 S<sup>⦵</sup>는 양수이므로 반드시 빼야 해요.",
      },
    },

    // ── r1-4-q015 · numeric · challenge · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q015": {
      // EN: <p>For the hydrogenation of ethene, <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span>, ΔS<sup>⦵</sup> = −120.8 <span class="unit">J K-1 mol-1</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H4(g)</span></th><td class="num">219.3</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr></tbody></table></div><p>Calculate the standard entropy, S<sup>⦵</sup>, of ethane, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>ethene의 수소 첨가 반응 <span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span>에서 ΔS<sup>⦵</sup> = −120.8 <span class=\"unit\">J K-1 mol-1</span>이에요.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H4(g)</span></th><td class=\"num\">219.3</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr></tbody></table></div><p>ethane의 표준 엔트로피 S<sup>⦵</sup>를 <span class=\"unit\">J K-1 mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Write the usual equation: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − [S<sup>⦵</sup>(C<sub>2</sub>H<sub>4</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)].
        "평소의 식을 쓰세요: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − [S<sup>⦵</sup>(C<sub>2</sub>H<sub>4</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)].",
        // EN: Rearrange: S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = ΔS<sup>⦵</sup> + 219.3 + 130.7.
        "정리하세요: S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = ΔS<sup>⦵</sup> + 219.3 + 130.7.",
      ],
      // EN: <div class="worked__math">−120.8 = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − (219.3 + 130.7)</div><div class="worked__math">S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = −120.8 + 350.0 = <strong>229.2 <span class="unit">J K-1 mol-1</span></strong></div><p>Check: a standard entropy is always positive, and a single gas has a value of a few hundred <span class="unit">J K-1 mol-1</span>.</p>
      solution: "<div class=\"worked__math\">−120.8 = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − (219.3 + 130.7)</div><div class=\"worked__math\">S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = −120.8 + 350.0 = <strong>229.2 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>확인: 표준 엔트로피는 항상 양수이고, 기체 한 가지의 값은 수백 <span class=\"unit\">J K-1 mol-1</span> 정도예요.</p>",
    },

    // ── r1-4-q016 · short · challenge · AHL · Reactivity 1.4.1 · 3 marks
    "r1-4-q016": {
      // EN: <p>Consider the reaction <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">Cl2(g)</span></th><td class="num">223.1</td></tr><tr><th scope="row"><span class="chem">HCl(g)</span></th><td class="num">186.9</td></tr></tbody></table></div><p>(a) Calculate ΔS<sup>⦵</sup>. [2]</p><p>(b) Explain why the value is much smaller than for most reactions that produce gases. [1]</p>
      stem: "<p>반응 <span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span>을 생각해 보세요.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">Cl2(g)</span></th><td class=\"num\">223.1</td></tr><tr><th scope=\"row\"><span class=\"chem\">HCl(g)</span></th><td class=\"num\">186.9</td></tr></tbody></table></div><p>(a) ΔS<sup>⦵</sup>를 계산하시오 (calculate). [2]</p><p>(b) 이 값이 기체를 만드는 대부분의 반응보다 훨씬 작은 이유를 설명하시오 (explain). [1]</p>",
      hints: [
        // EN: Remember the 2 in front of HCl, and include both elements.
        "HCl 앞의 2를 잊지 말고, 두 원소를 모두 포함하세요.",
        // EN: Count the moles of gas on each side for part (b).
        "(b)에서는 양쪽의 기체 몰수를 세어 보세요.",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = <strong>+20.0 <span class="unit">J K-1 mol-1</span></strong></div><p>The moles of gas stay the same (2 → 2), so ΔS<sup>⦵</sup> is small. Its sign could not have been predicted reliably without data.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = <strong>+20.0 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>기체의 몰수가 같으므로(2 → 2) ΔS<sup>⦵</sup>는 작아요. 자료 없이는 이 부호를 자신 있게 예측할 수 없었을 거예요.</p>",
      // EN: <p>(a) ΔS<sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = +20.0 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) There are 2 mol of gas on each side, so the number of moles of gas does not change and the dispersal of matter hardly changes.</p>
      answer: "<p>(a) ΔS<sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = +20.0 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) 양쪽 모두 기체가 2 mol이므로 기체의 몰수가 변하지 않고, 물질의 분산도 거의 변하지 않는다.</p>",
      markscheme: [
        // EN: M1: products 2 × 186.9 = 373.8 AND reactants 130.7 + 223.1 = 353.8 (coefficients used, elements included).
        "M1: 생성물 2 × 186.9 = 373.8 그리고 반응물 130.7 + 223.1 = 353.8 (계수를 썼고 원소를 포함했다).",
        // EN: M2: ΔS⦵ = +20.0 J K⁻¹ mol⁻¹ (sign needed).
        "M2: ΔS⦵ = +20.0 J K⁻¹ mol⁻¹ (부호가 필요하다).",
        // EN: M3: no change in the number of moles of gas (2 → 2), so little change in dispersal.
        "M3: 기체의 몰수가 변하지 않으므로(2 → 2) 분산이 거의 변하지 않는다.",
      ],
    },

    // ── r1-4-q017 · mcq · foundation · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q017": {
      // EN: <p>A student is using Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> with ΔH<sup>⦵</sup> in <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> in <span class="unit">J K-1 mol-1</span>. What must the student do to get ΔG<sup>⦵</sup> in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>한 학생이 ΔH<sup>⦵</sup>는 <span class=\"unit\">kJ mol-1</span>, ΔS<sup>⦵</sup>는 <span class=\"unit\">J K-1 mol-1</span> 단위인 값으로 Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>를 쓰려고 해요. ΔG<sup>⦵</sup>를 <span class=\"unit\">kJ mol-1</span> 단위로 얻으려면 이 학생은 어떻게 해야 하나요?</p>",
      options: [
        // EN: Multiply ΔS<sup>⦵</sup> by 1000 before multiplying by T.
        "T를 곱하기 전에 ΔS<sup>⦵</sup>에 1000을 곱한다.",
        // EN: Use the temperature in °C instead of K.
        "K 대신 °C 단위의 온도를 쓴다.",
        // EN: Nothing: the units already match.
        "아무것도 하지 않는다. 단위가 이미 맞는다.",
        // EN: Divide ΔS<sup>⦵</sup> by 1000 before multiplying by T.
        "T를 곱하기 전에 ΔS<sup>⦵</sup>를 1000으로 나눈다.",
      ],
      hints: [
        // EN: How many J are in 1 kJ?
        "1 kJ에는 몇 J이 있나요?",
        // EN: Change the J in ΔS to kJ so that TΔS and ΔH have the same unit.
        "TΔS와 ΔH의 단위가 같아지도록 ΔS의 J을 kJ로 바꾸세요.",
      ],
      // EN: <p>ΔS<sup>⦵</sup> in J K<sup>−1</sup> mol<sup>−1</sup> ÷ 1000 gives kJ K<sup>−1</sup> mol<sup>−1</sup>. Then TΔS<sup>⦵</sup> is in kJ mol<sup>−1</sup>, the same unit as ΔH<sup>⦵</sup>. T is always in kelvin.</p>
      solution: "<p>J K<sup>−1</sup> mol<sup>−1</sup> 단위의 ΔS<sup>⦵</sup>를 1000으로 나누면 kJ K<sup>−1</sup> mol<sup>−1</sup>이 돼요. 그러면 TΔS<sup>⦵</sup>가 ΔH<sup>⦵</sup>와 같은 kJ mol<sup>−1</sup> 단위가 돼요. T는 항상 켈빈이에요.</p>",
      misconception: {
        // EN (option A): That makes the mismatch worse. 1 J = 0.001 kJ, so a value in J becomes smaller when converted to kJ.
        "0": "그러면 단위 불일치가 더 심해져요. 1 J = 0.001 kJ이므로 J 단위의 값은 kJ로 바꾸면 더 작아져요.",
        // EN (option B): T must be the absolute temperature in kelvin. Using °C gives a wrong value of TΔS.
        "1": "T는 켈빈 단위의 절대 온도여야 해요. °C를 쓰면 TΔS 값이 틀려요.",
        // EN (option C): ΔH is in kJ but ΔS is in J. Without converting, TΔS is 1000 times too big.
        "2": "ΔH는 kJ 단위이고 ΔS는 J 단위예요. 바꾸지 않으면 TΔS가 1000배 커져요.",
      },
    },

    // ── r1-4-q018 · numeric · foundation · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q018": {
      // EN: <p>For a reaction, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −198.1 <span class="unit">J K-1 mol-1</span>. Calculate ΔG<sup>⦵</sup> at 298 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>어떤 반응에서 ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span>이고 ΔS<sup>⦵</sup> = −198.1 <span class=\"unit\">J K-1 mol-1</span>이에요. 298 K에서 ΔG<sup>⦵</sup>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Convert ΔS<sup>⦵</sup> to kJ: −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "ΔS<sup>⦵</sup>를 kJ 단위로 바꾸세요: −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.",
        // EN: ΔG<sup>⦵</sup> = −91.8 − (298 × (−0.1981)).
        "ΔG<sup>⦵</sup> = −91.8 − (298 × (−0.1981)).",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 + 59.03 = <strong>−32.8 <span class="unit">kJ mol-1</span></strong></div><p>Negative, so the reaction is spontaneous at 298 K.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 + 59.03 = <strong>−32.8 <span class=\"unit\">kJ mol-1</span></strong></div><p>음수이므로 이 반응은 298 K에서 자발적이에요.</p>",
    },

    // ── r1-4-q019 · numeric · exam · AHL · Reactivity 1.4.2 · 3 marks
    "r1-4-q019": {
      // EN: <p>Calculate ΔG<sup>⦵</sup>, in <span class="unit">kJ mol-1</span>, at 298 K for the decomposition of calcium carbonate, <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup></th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CaCO3(s)</span></th><td class="num">−1206.9</td><td class="num">92.9</td></tr><tr><th scope="row"><span class="chem">CaO(s)</span></th><td class="num">−634.9</td><td class="num">38.1</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−393.5</td><td class="num">213.8</td></tr></tbody></table></div>
      stem: "<p>탄산 칼슘의 분해 <span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>의 298 K에서의 ΔG<sup>⦵</sup>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup></th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CaCO3(s)</span></th><td class=\"num\">−1206.9</td><td class=\"num\">92.9</td></tr><tr><th scope=\"row\"><span class=\"chem\">CaO(s)</span></th><td class=\"num\">−634.9</td><td class=\"num\">38.1</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−393.5</td><td class=\"num\">213.8</td></tr></tbody></table></div>",
      hints: [
        // EN: First find ΔH<sup>⦵</sup> (products − reactants of ΔH<sub>f</sub>) and ΔS<sup>⦵</sup> (products − reactants of S<sup>⦵</sup>).
        "먼저 ΔH<sup>⦵</sup>(ΔH<sub>f</sub>의 생성물 − 반응물)와 ΔS<sup>⦵</sup>(S<sup>⦵</sup>의 생성물 − 반응물)를 구하세요.",
        // EN: ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>, ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. Now convert ΔS to kJ and use ΔG = ΔH − TΔS.
        "ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>, ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. 이제 ΔS를 kJ로 바꾸고 ΔG = ΔH − TΔS를 쓰세요.",
      ],
      // EN: <div class="worked__math">Δ<i>H</i><sup>⦵</sup> = (−634.9 − 393.5) − (−1206.9) = +178.5 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = (38.1 + 213.8) − 92.9 = +159.0 <span class="unit">J K-1 mol-1</span> = +0.1590 <span class="unit">kJ K-1 mol-1</span></div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = 178.5 − (298 × 0.1590) = 178.5 − 47.38 = <strong>+131 <span class="unit">kJ mol-1</span></strong></div><p>Positive, so limestone does not decompose at 298 K.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i><sup>⦵</sup> = (−634.9 − 393.5) − (−1206.9) = +178.5 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = (38.1 + 213.8) − 92.9 = +159.0 <span class=\"unit\">J K-1 mol-1</span> = +0.1590 <span class=\"unit\">kJ K-1 mol-1</span></div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = 178.5 − (298 × 0.1590) = 178.5 − 47.38 = <strong>+131 <span class=\"unit\">kJ mol-1</span></strong></div><p>양수이므로 석회석은 298 K에서 분해되지 않아요.</p>",
    },

    // ── r1-4-q020 · mcq · exam · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q020": {
      // EN: <p>For <span class="chem">N2O4(g) -> 2NO2(g)</span>, ΔH<sup>⦵</sup> = +57.2 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +175.9 <span class="unit">J K-1 mol-1</span>. What is ΔG<sup>⦵</sup> at 298 K, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p><span class=\"chem\">N2O4(g) -> 2NO2(g)</span>에서 ΔH<sup>⦵</sup> = +57.2 <span class=\"unit\">kJ mol-1</span>이고 ΔS<sup>⦵</sup> = +175.9 <span class=\"unit\">J K-1 mol-1</span>이에요. 298 K에서 ΔG<sup>⦵</sup>는 <span class=\"unit\">kJ mol-1</span> 단위로 얼마인가요?</p>",
      options: [
        // EN: +4.8
        "+4.8",
        // EN: −52 361
        "−52 361",
        // EN: +109.6
        "+109.6",
        // EN: +52.8
        "+52.8",
      ],
      hints: [
        // EN: Convert ΔS<sup>⦵</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "ΔS<sup>⦵</sup>를 kJ K<sup>−1</sup> mol<sup>−1</sup> 단위로 바꾸세요.",
        // EN: ΔG<sup>⦵</sup> = 57.2 − (298 × 0.1759).
        "ΔG<sup>⦵</sup> = 57.2 − (298 × 0.1759).",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = 57.2 − (298 × 0.1759) = 57.2 − 52.42 = <strong>+4.8 <span class="unit">kJ mol-1</span></strong></div><p>Small and positive: at 298 K the reaction is just non-spontaneous under standard conditions, so an equilibrium mixture contains both gases (K is a little below 1).</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = 57.2 − (298 × 0.1759) = 57.2 − 52.42 = <strong>+4.8 <span class=\"unit\">kJ mol-1</span></strong></div><p>작은 양수예요. 298 K의 표준 조건에서 이 반응은 아슬아슬하게 비자발적이므로, 평형 혼합물에는 두 기체가 모두 들어 있어요(K는 1보다 조금 작아요).</p>",
      misconception: {
        // EN (option B): You multiplied T by ΔS in J and subtracted it from ΔH in kJ. Divide ΔS by 1000 first.
        "1": "J 단위의 ΔS에 T를 곱해서 kJ 단위의 ΔH에서 뺐어요. 먼저 ΔS를 1000으로 나누세요.",
        // EN (option C): You added TΔS instead of subtracting it. The equation is ΔG = ΔH − TΔS.
        "2": "TΔS를 빼지 않고 더했어요. 식은 ΔG = ΔH − TΔS예요.",
        // EN (option D): You used 25 (°C) for T. The temperature must be in kelvin: 298 K.
        "3": "T에 25(°C)를 썼어요. 온도는 켈빈이어야 해요: 298 K.",
      },
    },

    // ── r1-4-q021 · numeric · exam · AHL · Reactivity 1.4.2 · 2 marks
    "r1-4-q021": {
      // EN: <p>For <span class="chem">CO(g) + H2O(g) -> CO2(g) + H2(g)</span>, ΔH<sup>⦵</sup> = −41.2 <span class="unit">kJ mol-1</span> and ΔG<sup>⦵</sup> = −28.7 <span class="unit">kJ mol-1</span> at 298 K.</p><p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p><span class=\"chem\">CO(g) + H2O(g) -> CO2(g) + H2(g)</span>에서 298 K일 때 ΔH<sup>⦵</sup> = −41.2 <span class=\"unit\">kJ mol-1</span>이고 ΔG<sup>⦵</sup> = −28.7 <span class=\"unit\">kJ mol-1</span>이에요.</p><p>ΔS<sup>⦵</sup>를 <span class=\"unit\">J K-1 mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Rearrange ΔG = ΔH − TΔS to make ΔS the subject: ΔS = (ΔH − ΔG) ÷ T.
        "ΔG = ΔH − TΔS를 ΔS에 대해 정리하세요: ΔS = (ΔH − ΔG) ÷ T.",
        // EN: The result is in kJ K<sup>−1</sup> mol<sup>−1</sup>. Multiply by 1000 for J.
        "결과는 kJ K<sup>−1</sup> mol<sup>−1</sup> 단위예요. J로 바꾸려면 1000을 곱하세요.",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = (Δ<i>H</i><sup>⦵</sup> − Δ<i>G</i><sup>⦵</sup>) ÷ <i>T</i> = (−41.2 − (−28.7)) ÷ 298</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = −12.5 ÷ 298 = −0.04195 <span class="unit">kJ K-1 mol-1</span> = <strong>−41.9 <span class="unit">J K-1 mol-1</span></strong></div><p>The moles of gas stay the same (2 → 2), so the sign of ΔS could not have been predicted. It comes from the data.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = (Δ<i>H</i><sup>⦵</sup> − Δ<i>G</i><sup>⦵</sup>) ÷ <i>T</i> = (−41.2 − (−28.7)) ÷ 298</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = −12.5 ÷ 298 = −0.04195 <span class=\"unit\">kJ K-1 mol-1</span> = <strong>−41.9 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>기체의 몰수가 같으므로(2 → 2) ΔS의 부호는 예측할 수 없었어요. 자료에서 나온 값이에요.</p>",
    },

    // ── r1-4-q022 · short · exam · AHL · Reactivity 1.4.2 · 3 marks
    "r1-4-q022": {
      // EN: <p>Ammonia is made by <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">N2(g)</span></th><td class="num">191.6</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">192.8</td></tr></tbody></table></div><p>(a) Calculate ΔS<sup>⦵</sup>. [1]</p><p>(b) Calculate ΔG<sup>⦵</sup> at 298 K and state whether the reaction is spontaneous at this temperature. [2]</p>
      stem: "<p>암모니아는 <span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span>로 만들어요.</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">N2(g)</span></th><td class=\"num\">191.6</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">192.8</td></tr></tbody></table></div><p>(a) ΔS<sup>⦵</sup>를 계산하시오 (calculate). [1]</p><p>(b) 298 K에서 ΔG<sup>⦵</sup>를 계산하고 (calculate), 이 온도에서 반응이 자발적인지 쓰시오 (state). [2]</p>",
      hints: [
        // EN: Products minus reactants, with coefficients, for ΔS<sup>⦵</sup>.
        "ΔS<sup>⦵</sup>는 계수를 곱해서 생성물에서 반응물을 빼요.",
        // EN: Divide ΔS<sup>⦵</sup> by 1000 before using ΔG = ΔH − TΔS.
        "ΔG = ΔH − TΔS를 쓰기 전에 ΔS<sup>⦵</sup>를 1000으로 나누세요.",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 385.6 − 583.7 = −198.1 <span class="unit">J K-1 mol-1</span></div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)) = −32.8 <span class="unit">kJ mol-1</span></div><p>ΔG<sup>⦵</sup> &lt; 0, so the reaction is spontaneous at 298 K. The entropy term works against it, but at this low temperature the enthalpy term wins.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 385.6 − 583.7 = −198.1 <span class=\"unit\">J K-1 mol-1</span></div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)) = −32.8 <span class=\"unit\">kJ mol-1</span></div><p>ΔG<sup>⦵</sup> &lt; 0이므로 이 반응은 298 K에서 자발적이에요. 엔트로피 항은 반응을 방해하지만, 이렇게 낮은 온도에서는 엔탈피 항이 이겨요.</p>",
      // EN: <p>(a) ΔS<sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) ΔG<sup>⦵</sup> = −91.8 − (298 × −0.1981) = −32.8 kJ mol<sup>−1</sup>. ΔG<sup>⦵</sup> is negative, so the reaction is spontaneous at 298 K.</p>
      answer: "<p>(a) ΔS<sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) ΔG<sup>⦵</sup> = −91.8 − (298 × −0.1981) = −32.8 kJ mol<sup>−1</sup>. ΔG<sup>⦵</sup>가 음수이므로 이 반응은 298 K에서 자발적이다.</p>",
      markscheme: [
        // EN: M1: ΔS⦵ = −198.1 J K⁻¹ mol⁻¹.
        "M1: ΔS⦵ = −198.1 J K⁻¹ mol⁻¹.",
        // EN: M2: ΔG⦵ = −32.8 kJ mol⁻¹ (ΔS converted to kJ; accept −32 766 J mol⁻¹). Apply ECF from (a).
        "M2: ΔG⦵ = −32.8 kJ mol⁻¹ (ΔS를 kJ로 바꿈. −32 766 J mol⁻¹도 인정). (a)의 값에 대해 ECF 적용.",
        // EN: M3: spontaneous, because ΔG⦵ is negative (the reason must refer to the sign of ΔG).
        "M3: ΔG⦵가 음수이므로 자발적이다 (이유는 ΔG의 부호를 언급해야 한다).",
      ],
    },

    // ── r1-4-q023 · numeric · challenge · AHL · Reactivity 1.4.2 · 2 marks
    "r1-4-q023": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −188.0 <span class="unit">J K-1 mol-1</span>.</p><p>Calculate ΔG<sup>⦵</sup> at 700 K, in <span class="unit">kJ mol-1</span>. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) -> 2SO3(g)</span>에서 ΔH<sup>⦵</sup> = −197.8 <span class=\"unit\">kJ mol-1</span>이고 ΔS<sup>⦵</sup> = −188.0 <span class=\"unit\">J K-1 mol-1</span>이에요.</p><p>700 K에서 ΔG<sup>⦵</sup>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate). ΔH<sup>⦵</sup>와 ΔS<sup>⦵</sup>는 온도에 따라 변하지 않는다고 가정하세요.</p>",
      hints: [
        // EN: Use T = 700 K, not 298 K.
        "298 K가 아니라 T = 700 K를 쓰세요.",
        // EN: ΔG<sup>⦵</sup> = −197.8 − (700 × (−0.1880)).
        "ΔG<sup>⦵</sup> = −197.8 − (700 × (−0.1880)).",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −197.8 − (700 × (−0.1880)) = −197.8 + 131.6 = <strong>−66.2 <span class="unit">kJ mol-1</span></strong></div><p>Still negative at 700 K, but much less negative than at 298 K (−141.8 <span class="unit">kJ mol-1</span>). For a reaction with negative ΔS, raising the temperature makes ΔG less negative.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −197.8 − (700 × (−0.1880)) = −197.8 + 131.6 = <strong>−66.2 <span class=\"unit\">kJ mol-1</span></strong></div><p>700 K에서도 여전히 음수이지만 298 K일 때(−141.8 <span class=\"unit\">kJ mol-1</span>)보다 훨씬 덜 음수예요. ΔS가 음수인 반응에서는 온도를 높이면 ΔG가 덜 음수가 돼요.</p>",
    },

    // ── r1-4-q024 · mcq · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q024": {
      // EN: <p>Which statement about a reaction that is spontaneous at constant pressure is always correct?</p>
      stem: "<p>일정한 압력에서 자발적인 반응에 대한 설명 중 항상 옳은 것은?</p>",
      options: [
        // EN: Its ΔG is negative.
        "ΔG가 음수이다.",
        // EN: It happens quickly.
        "빠르게 일어난다.",
        // EN: Its ΔH is negative.
        "ΔH가 음수이다.",
        // EN: Its ΔS is positive.
        "ΔS가 양수이다.",
      ],
      hints: [
        // EN: Which single quantity decides spontaneity?
        "자발성을 정하는 양은 무엇일까요?",
        // EN: Think of an endothermic change that happens by itself.
        "저절로 일어나는 흡열 변화를 떠올려 보세요.",
      ],
      // EN: <p>At constant pressure a change is spontaneous if ΔG is negative. ΔH and ΔS can each have either sign, and spontaneity says nothing about the rate.</p>
      solution: "<p>일정한 압력에서는 ΔG가 음수이면 그 변화는 자발적이에요. ΔH와 ΔS는 각각 어느 부호든 될 수 있고, 자발성은 속도에 대해 아무것도 말해 주지 않아요.</p>",
      misconception: {
        // EN (option B): Spontaneous does not mean fast. A spontaneous reaction with a high activation energy can be extremely slow (Reactivity 2.2).
        "1": "자발적이라는 것은 빠르다는 뜻이 아니에요. 활성화 에너지가 큰 자발적 반응은 극도로 느릴 수 있어요(Reactivity 2.2).",
        // EN (option C): Some endothermic changes are spontaneous, such as ice melting above 0 °C or ammonium nitrate dissolving.
        "2": "0 °C보다 높은 온도에서 얼음이 녹는 것이나 질산 암모늄이 녹는 것처럼, 자발적인 흡열 변화도 있어요.",
        // EN (option D): Some changes with negative ΔS are spontaneous, such as water freezing below 0 °C.
        "3": "0 °C보다 낮은 온도에서 물이 어는 것처럼, ΔS가 음수인데도 자발적인 변화가 있어요.",
      },
    },

    // ── r1-4-q025 · mcq · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q025": {
      // EN: <p>A reaction has a positive ΔH and a positive ΔS. When is it spontaneous?</p>
      stem: "<p>어떤 반응의 ΔH와 ΔS가 모두 양수예요. 이 반응은 언제 자발적인가요?</p>",
      options: [
        // EN: Only at high temperatures
        "높은 온도에서만",
        // EN: Only at low temperatures
        "낮은 온도에서만",
        // EN: At all temperatures
        "모든 온도에서",
        // EN: At no temperature
        "어떤 온도에서도 아님",
      ],
      hints: [
        // EN: Write ΔG = ΔH − TΔS. Which term changes with temperature?
        "ΔG = ΔH − TΔS를 쓰세요. 어느 항이 온도에 따라 변할까요?",
        // EN: With ΔS positive, −TΔS is negative and gets bigger as T rises.
        "ΔS가 양수이면 −TΔS는 음수이고 T가 올라갈수록 커져요.",
      ],
      // EN: <p>ΔH is positive (works against), and −TΔS is negative (works for) and grows with T. Above <i>T</i> = ΔH ÷ ΔS, TΔS &gt; ΔH and ΔG is negative. So the reaction is spontaneous only at high temperatures.</p>
      solution: "<p>ΔH는 양수(반응을 방해)이고 −TΔS는 음수(반응을 도움)이며 T와 함께 커져요. <i>T</i> = ΔH ÷ ΔS보다 높으면 TΔS &gt; ΔH가 되어 ΔG가 음수가 돼요. 그러므로 이 반응은 높은 온도에서만 자발적이에요.</p>",
      misconception: {
        // EN (option B): At low T the −TΔS term is small, so ΔG ≈ ΔH, which is positive. The entropy term only wins when T is large.
        "1": "낮은 T에서는 −TΔS 항이 작아서 ΔG ≈ ΔH이고, 이것은 양수예요. 엔트로피 항은 T가 클 때만 이겨요.",
        // EN (option C): With ΔH positive, ΔG is positive whenever TΔS is smaller than ΔH, which happens at low temperatures.
        "2": "ΔH가 양수일 때 TΔS가 ΔH보다 작으면 ΔG는 양수이고, 이것은 낮은 온도에서 일어나요.",
        // EN (option D): ΔS is positive, so −TΔS is negative and grows with T. At a high enough temperature it outweighs ΔH.
        "3": "ΔS가 양수이므로 −TΔS는 음수이고 T와 함께 커져요. 충분히 높은 온도에서는 ΔH를 이겨요.",
      },
    },

    // ── r1-4-q026 · multi · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q026": {
      // EN: <p>Select <strong>all</strong> the combinations of signs that allow a reaction to be spontaneous at <strong>some</strong> temperature.</p>
      stem: "<p><strong>어떤</strong> 온도에서 반응이 자발적일 수 있는 부호의 조합을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: ΔH negative, ΔS positive
        "ΔH 음수, ΔS 양수",
        // EN: ΔH negative, ΔS negative
        "ΔH 음수, ΔS 음수",
        // EN: ΔH positive, ΔS positive
        "ΔH 양수, ΔS 양수",
        // EN: ΔH positive, ΔS negative
        "ΔH 양수, ΔS 음수",
      ],
      hints: [
        // EN: For each row, find the sign of ΔH and the sign of −TΔS.
        "각 줄에서 ΔH의 부호와 −TΔS의 부호를 구하세요.",
        // EN: If both are positive, ΔG can never be negative.
        "둘 다 양수이면 ΔG는 결코 음수가 될 수 없어요.",
      ],
      // EN: <p>(−, +): always spontaneous. (−, −): spontaneous at low T. (+, +): spontaneous at high T. (+, −): ΔH and −TΔS are both positive, so never spontaneous.</p>
      solution: "<p>(−, +): 항상 자발적. (−, −): 낮은 T에서 자발적. (+, +): 높은 T에서 자발적. (+, −): ΔH와 −TΔS가 모두 양수이므로 절대 자발적이지 않아요.</p>",
      misconception: {
        // EN (option D): With ΔH positive and ΔS negative, both ΔH and −TΔS are positive, so ΔG is positive at every temperature.
        "3": "ΔH가 양수이고 ΔS가 음수이면 ΔH와 −TΔS가 모두 양수이므로 어떤 온도에서도 ΔG는 양수예요.",
      },
    },

    // ── r1-4-q027 · numeric · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q027": {
      // EN: <p>For <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>, ΔH<sup>⦵</sup> = +178.5 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +159.0 <span class="unit">J K-1 mol-1</span>.</p><p>Determine the temperature, in K, above which the reaction is spontaneous.</p>
      stem: "<p><span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>에서 ΔH<sup>⦵</sup> = +178.5 <span class=\"unit\">kJ mol-1</span>이고 ΔS<sup>⦵</sup> = +159.0 <span class=\"unit\">J K-1 mol-1</span>이에요.</p><p>반응이 자발적으로 되는 온도의 하한을 K 단위로 구하시오 (determine).</p>",
      hints: [
        // EN: At the change-over temperature, ΔG = 0, so T = ΔH ÷ ΔS.
        "바뀌는 온도에서는 ΔG = 0이므로 T = ΔH ÷ ΔS예요.",
        // EN: Make the units match: 178 500 J mol<sup>−1</sup> ÷ 159.0 J K<sup>−1</sup> mol<sup>−1</sup>.
        "단위를 맞추세요: 178 500 J mol<sup>−1</sup> ÷ 159.0 J K<sup>−1</sup> mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math">0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>, so <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup></div><div class="worked__math"><i>T</i> = 178 500 ÷ 159.0 = <strong>1123 K</strong> (1.12 × 10<sup>3</sup> K)</div><p>Both ΔH and ΔS are positive, so the reaction is spontaneous above this temperature. Assumption: ΔH and ΔS do not change with temperature.</p>
      solution: "<div class=\"worked__math\">0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>이므로 <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup></div><div class=\"worked__math\"><i>T</i> = 178 500 ÷ 159.0 = <strong>1123 K</strong> (1.12 × 10<sup>3</sup> K)</div><p>ΔH와 ΔS가 모두 양수이므로 이 온도보다 높을 때 반응이 자발적이에요. 가정: ΔH와 ΔS는 온도에 따라 변하지 않는다.</p>",
    },

    // ── r1-4-q028 · numeric · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q028": {
      // EN: <p>For <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −198.1 <span class="unit">J K-1 mol-1</span>.</p><p>Determine the temperature, in K, at which ΔG<sup>⦵</sup> = 0. (Think about whether the reaction is spontaneous above or below it.)</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>에서 ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span>이고 ΔS<sup>⦵</sup> = −198.1 <span class=\"unit\">J K-1 mol-1</span>이에요.</p><p>ΔG<sup>⦵</sup> = 0이 되는 온도를 K 단위로 구하시오 (determine). (그 온도보다 높을 때 자발적인지 낮을 때 자발적인지도 생각해 보세요.)</p>",
      hints: [
        // EN: T = ΔH ÷ ΔS with matching units.
        "단위를 맞춰 T = ΔH ÷ ΔS로 구하세요.",
        // EN: T = −91 800 ÷ −198.1. Both signs are negative, so T is positive.
        "T = −91 800 ÷ −198.1. 두 부호가 모두 음수이므로 T는 양수예요.",
      ],
      // EN: <div class="worked__math"><i>T</i> = −91 800 J mol<sup>−1</sup> ÷ −198.1 J K<sup>−1</sup> mol<sup>−1</sup> = <strong>463 K</strong></div><p>ΔH and ΔS are both negative, so the reaction is spontaneous <strong>below</strong> 463 K. Above this, the positive −TΔS term outweighs ΔH.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = −91 800 J mol<sup>−1</sup> ÷ −198.1 J K<sup>−1</sup> mol<sup>−1</sup> = <strong>463 K</strong></div><p>ΔH와 ΔS가 모두 음수이므로 이 반응은 463 K보다 <strong>낮을</strong> 때 자발적이에요. 그보다 높으면 양수인 −TΔS 항이 ΔH를 이겨요.</p>",
    },

    // ── r1-4-q029 · short · exam · AHL · Reactivity 1.4.3 · 3 marks
    "r1-4-q029": {
      // EN: <p>For <span class="chem">N2O4(g) -> 2NO2(g)</span>, ΔH<sup>⦵</sup> = +57.2 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +175.9 <span class="unit">J K-1 mol-1</span>.</p><p>(a) Determine the temperature at which the reaction becomes spontaneous, and state whether it is spontaneous above or below this temperature. [2]</p><p>(b) State one assumption you made. [1]</p>
      stem: "<p><span class=\"chem\">N2O4(g) -> 2NO2(g)</span>에서 ΔH<sup>⦵</sup> = +57.2 <span class=\"unit\">kJ mol-1</span>이고 ΔS<sup>⦵</sup> = +175.9 <span class=\"unit\">J K-1 mol-1</span>이에요.</p><p>(a) 반응이 자발적으로 되는 온도를 구하고 (determine), 이 온도보다 높을 때 자발적인지 낮을 때 자발적인지 쓰시오 (state). [2]</p><p>(b) 계산에서 한 가정을 한 가지 쓰시오 (state). [1]</p>",
      hints: [
        // EN: Set ΔG = 0 and rearrange.
        "ΔG = 0으로 놓고 정리하세요.",
        // EN: Convert 57.2 kJ to J, or 175.9 J to kJ.
        "57.2 kJ을 J로 바꾸거나 175.9 J을 kJ로 바꾸세요.",
      ],
      // EN: <div class="worked__math"><i>T</i> = 57 200 ÷ 175.9 = 325 K</div><p>With ΔH and ΔS both positive, −TΔS becomes more negative as T rises, so the reaction is spontaneous above 325 K. The calculation assumes that ΔH and ΔS stay constant over the temperature range.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = 57 200 ÷ 175.9 = 325 K</div><p>ΔH와 ΔS가 모두 양수이므로 T가 올라갈수록 −TΔS가 더 큰 음수가 되어, 반응은 325 K보다 높을 때 자발적이에요. 이 계산은 그 온도 범위에서 ΔH와 ΔS가 일정하다고 가정해요.</p>",
      // EN: <p>(a) T = 57 200 ÷ 175.9 = 325 K. Both ΔH and ΔS are positive, so the reaction is spontaneous above 325 K.</p><p>(b) ΔH and ΔS do not change with temperature.</p>
      answer: "<p>(a) T = 57 200 ÷ 175.9 = 325 K. ΔH와 ΔS가 모두 양수이므로 반응은 325 K보다 높을 때 자발적이다.</p><p>(b) ΔH와 ΔS는 온도에 따라 변하지 않는다.</p>",
      markscheme: [
        // EN: M1: T = ΔH ÷ ΔS with matching units = 325 K (accept 325.2 K; 52 °C).
        "M1: 단위를 맞춘 T = ΔH ÷ ΔS = 325 K (325.2 K, 52 °C도 인정).",
        // EN: M2: spontaneous above this temperature (because ΔH and ΔS are both positive / TΔS > ΔH at higher T).
        "M2: 이 온도보다 높을 때 자발적이다 (ΔH와 ΔS가 모두 양수이기 때문에 / 더 높은 T에서 TΔS > ΔH이기 때문에).",
        // EN: M3: ΔH and ΔS are independent of temperature (OWTTE).
        "M3: ΔH와 ΔS는 온도와 무관하다 (OWTTE).",
      ],
    },

    // ── r1-4-q030 · mcq · exam · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q030": {
      // EN: <p>Solid ammonium nitrate dissolves in water at room temperature, and the temperature of the solution falls. Which statement explains why it dissolves?</p>
      stem: "<p>고체 질산 암모늄은 실온에서 물에 녹고 용액의 온도가 내려가요. 이것이 녹는 이유를 설명하는 것은?</p>",
      options: [
        // EN: ΔH is negative, so the change is spontaneous.
        "ΔH가 음수이므로 이 변화는 자발적이다.",
        // EN: The entropy of the system decreases, so ΔG is negative.
        "계의 엔트로피가 감소하므로 ΔG가 음수이다.",
        // EN: ΔS is positive, and TΔS is larger than ΔH, so ΔG is negative.
        "ΔS가 양수이고 TΔS가 ΔH보다 크므로 ΔG가 음수이다.",
        // EN: Endothermic changes are always spontaneous at room temperature.
        "흡열 변화는 실온에서 항상 자발적이다.",
      ],
      hints: [
        // EN: The solution cools: what is the sign of ΔH?
        "용액이 차가워져요. ΔH의 부호는 무엇일까요?",
        // EN: For an endothermic change to be spontaneous, which term must be large?
        "흡열 변화가 자발적이려면 어느 항이 커야 할까요?",
      ],
      // EN: <p>Cooling shows ΔH is positive. Dissolving disperses the ions, so ΔS is positive. At 298 K, TΔS &gt; ΔH, so ΔG = ΔH − TΔS is negative and the change is spontaneous.</p>
      solution: "<p>차가워지는 것은 ΔH가 양수라는 뜻이에요. 녹으면 이온이 퍼지므로 ΔS는 양수예요. 298 K에서 TΔS &gt; ΔH이므로 ΔG = ΔH − TΔS는 음수이고 변화는 자발적이에요.</p>",
      misconception: {
        // EN (option A): The solution gets colder, so the change is endothermic: ΔH is positive.
        "0": "용액이 차가워지므로 이 변화는 흡열이에요. ΔH는 양수예요.",
        // EN (option B): Dissolving spreads the ions through the water, so the entropy of the system increases. A decrease would make ΔG more positive.
        "1": "녹으면 이온이 물속으로 퍼지므로 계의 엔트로피는 증가해요. 감소한다면 ΔG는 더 큰 양수가 될 거예요.",
        // EN (option D): Many endothermic changes are not spontaneous at room temperature (for example decomposing limestone). It depends on ΔS and T.
        "3": "흡열 변화 중에는 실온에서 자발적이지 않은 것이 많아요(예: 석회석의 분해). ΔS와 T에 따라 달라요.",
      },
    },

    // ── r1-4-q031 · order · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q031": {
      // EN: <p>Put these steps in order to determine the minimum temperature needed for a thermal decomposition to be spontaneous, starting from tables of ΔH<sub>f</sub><sup>⦵</sup> and S<sup>⦵</sup>.</p>
      stem: "<p>ΔH<sub>f</sub><sup>⦵</sup>와 S<sup>⦵</sup> 표에서 시작하여, 열분해가 자발적으로 되기 위한 최저 온도를 구하는 단계를 순서대로 놓으세요.</p>",
      options: [
        // EN: Calculate ΔH<sup>⦵</sup> from the enthalpies of formation (products − reactants).
        "생성 엔탈피로 ΔH<sup>⦵</sup>를 계산한다(생성물 − 반응물).",
        // EN: Calculate ΔS<sup>⦵</sup> from the standard entropies (products − reactants).
        "표준 엔트로피로 ΔS<sup>⦵</sup>를 계산한다(생성물 − 반응물).",
        // EN: Convert ΔS<sup>⦵</sup> from J K<sup>−1</sup> mol<sup>−1</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "ΔS<sup>⦵</sup>를 J K<sup>−1</sup> mol<sup>−1</sup>에서 kJ K<sup>−1</sup> mol<sup>−1</sup>로 바꾼다.",
        // EN: Set ΔG<sup>⦵</sup> = 0 and calculate T = ΔH<sup>⦵</sup> ÷ ΔS<sup>⦵</sup>.
        "ΔG<sup>⦵</sup> = 0으로 놓고 T = ΔH<sup>⦵</sup> ÷ ΔS<sup>⦵</sup>를 계산한다.",
        // EN: State that the reaction is spontaneous above this temperature, because ΔH and ΔS are both positive.
        "ΔH와 ΔS가 모두 양수이므로 이 온도보다 높을 때 반응이 자발적이라고 쓴다.",
      ],
      hints: [
        // EN: You need both ΔH and ΔS before you can use them together.
        "ΔH와 ΔS를 함께 쓰려면 둘 다 먼저 구해야 해요.",
        // EN: The units must match before you divide. The conclusion comes last.
        "나누기 전에 단위를 맞춰야 해요. 결론은 맨 마지막이에요.",
      ],
      // EN: <p>Find ΔH<sup>⦵</sup>, find ΔS<sup>⦵</sup>, make the units match, set ΔG = 0 to find T, then use the signs to say “above”. (Finding ΔH and ΔS can be done in either order, but both come before the conversion.)</p>
      solution: "<p>ΔH<sup>⦵</sup>를 구하고, ΔS<sup>⦵</sup>를 구하고, 단위를 맞추고, ΔG = 0으로 놓아 T를 구한 다음, 부호로 “보다 높을 때”라고 말해요. (ΔH와 ΔS는 어느 쪽을 먼저 구해도 되지만, 둘 다 단위 변환보다 앞서야 해요.)</p>",
    },

    // ── r1-4-q032 · mcq · challenge · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q032": {
      // EN: <p>A graph of ΔG<sup>⦵</sup> (in <span class="unit">kJ mol-1</span>) against T (in K) for a reaction is a straight line. It meets the ΔG<sup>⦵</sup> axis at +120 <span class="unit">kJ mol-1</span> when T = 0 K, and crosses ΔG<sup>⦵</sup> = 0 at T = 800 K.</p><p>What is ΔS<sup>⦵</sup> for the reaction?</p>
      stem: "<p>어떤 반응에서 T(K 단위)에 대한 ΔG<sup>⦵</sup>(<span class=\"unit\">kJ mol-1</span> 단위)의 그래프는 직선이에요. 이 직선은 T = 0 K일 때 ΔG<sup>⦵</sup> 축과 +120 <span class=\"unit\">kJ mol-1</span>에서 만나고, T = 800 K에서 ΔG<sup>⦵</sup> = 0과 만나요.</p><p>이 반응의 ΔS<sup>⦵</sup>는 얼마인가요?</p>",
      options: [
        // EN: −150 <span class="unit">J K-1 mol-1</span>
        "−150 <span class=\"unit\">J K-1 mol-1</span>",
        // EN: +0.150 <span class="unit">J K-1 mol-1</span>
        "+0.150 <span class=\"unit\">J K-1 mol-1</span>",
        // EN: +150 <span class="unit">J K-1 mol-1</span>
        "+150 <span class=\"unit\">J K-1 mol-1</span>",
        // EN: +6.67 <span class="unit">J K-1 mol-1</span>
        "+6.67 <span class=\"unit\">J K-1 mol-1</span>",
      ],
      hints: [
        // EN: At T = 0, ΔG = ΔH, so ΔH = +120 kJ mol<sup>−1</sup>.
        "T = 0일 때 ΔG = ΔH이므로 ΔH = +120 kJ mol<sup>−1</sup>이에요.",
        // EN: At the crossing, ΔH = TΔS, so ΔS = ΔH ÷ T.
        "직선이 축과 만나는 곳에서는 ΔH = TΔS이므로 ΔS = ΔH ÷ T예요.",
      ],
      // EN: <div class="worked__math">Δ<i>H</i><sup>⦵</sup> = +120 <span class="unit">kJ mol-1</span> (intercept)</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> ÷ <i>T</i> = 120 ÷ 800 = 0.150 <span class="unit">kJ K-1 mol-1</span> = <strong>+150 <span class="unit">J K-1 mol-1</span></strong></div><p>Check with the gradient: the line falls by 120 kJ over 800 K, gradient −0.150 = −ΔS.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i><sup>⦵</sup> = +120 <span class=\"unit\">kJ mol-1</span> (절편)</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> ÷ <i>T</i> = 120 ÷ 800 = 0.150 <span class=\"unit\">kJ K-1 mol-1</span> = <strong>+150 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>기울기로 확인해요. 직선은 800 K 동안 120 kJ 내려가므로 기울기는 −0.150 = −ΔS예요.</p>",
      misconception: {
        // EN (option A): The gradient of the line is −ΔS. The line goes down (gradient −0.150 kJ K<sup>−1</sup> mol<sup>−1</sup>), so ΔS is positive.
        "0": "직선의 기울기는 −ΔS예요. 직선이 내려가므로(기울기 −0.150 kJ K<sup>−1</sup> mol<sup>−1</sup>) ΔS는 양수예요.",
        // EN (option B): The number is right in kJ K<sup>−1</sup> mol<sup>−1</sup>, but the unit given is J. Multiply by 1000.
        "1": "수는 kJ K<sup>−1</sup> mol<sup>−1</sup> 단위로는 맞지만 제시된 단위가 J이에요. 1000을 곱하세요.",
        // EN (option D): You divided T by ΔH. At ΔG = 0, ΔS = ΔH ÷ T.
        "3": "T를 ΔH로 나눴어요. ΔG = 0일 때 ΔS = ΔH ÷ T예요.",
      },
    },

    // ── r1-4-q033 · short · challenge · AHL · Reactivity 1.4.3 · 3 marks
    "r1-4-q033": {
      // EN: <p>For the combustion of methane, ΔG<sup>⦵</sup> = −818 <span class="unit">kJ mol-1</span> at 298 K. Yet a mixture of methane and air can be kept at room temperature for years without reacting.</p><p>Explain these observations.</p>
      stem: "<p>methane의 연소는 298 K에서 ΔG<sup>⦵</sup> = −818 <span class=\"unit\">kJ mol-1</span>이에요. 그런데 methane과 공기의 혼합물은 실온에서 몇 년이 지나도 반응하지 않고 그대로 둘 수 있어요.</p><p>이 관찰을 설명하시오 (explain).</p>",
      hints: [
        // EN: What does the sign of ΔG tell you, and what does it not tell you?
        "ΔG의 부호가 알려 주는 것은 무엇이고, 알려 주지 않는 것은 무엇일까요?",
        // EN: Which quantity from Reactivity 2.2 controls the rate?
        "Reactivity 2.2의 어떤 양이 속도를 좌우할까요?",
      ],
      // EN: <p>ΔG<sup>⦵</sup> decides whether a reaction can happen by itself; activation energy decides how fast it happens. Methane combustion is spontaneous but has a high activation energy, so it is extremely slow at room temperature until a spark starts it.</p>
      solution: "<p>ΔG<sup>⦵</sup>는 반응이 저절로 일어날 수 있는지를 정하고, 활성화 에너지는 얼마나 빠르게 일어나는지를 정해요. methane의 연소는 자발적이지만 활성화 에너지가 커서, 불꽃이 반응을 시작시킬 때까지는 실온에서 극도로 느려요.</p>",
      // EN: <p>The large negative ΔG<sup>⦵</sup> shows the reaction is spontaneous: the products are strongly favoured. But ΔG says nothing about rate. The reaction has a high activation energy, so at room temperature very few collisions have enough energy to react and the rate is extremely slow. A spark or flame supplies the energy to overcome the activation energy, then the heat released keeps it going.</p>
      answer: "<p>큰 음수의 ΔG<sup>⦵</sup>는 반응이 자발적임을, 즉 생성물이 크게 유리함을 보여 준다. 하지만 ΔG는 속도에 대해서는 아무것도 말해 주지 않는다. 이 반응은 활성화 에너지가 커서 실온에서는 반응할 만큼 에너지를 가진 충돌이 거의 없고, 속도가 극도로 느리다. 불꽃이나 불은 활성화 에너지를 넘을 에너지를 공급하고, 이후에는 방출된 열이 반응을 계속 이어 간다.</p>",
      markscheme: [
        // EN: Negative ΔG⦵ means the reaction is (thermodynamically) spontaneous / products favoured.
        "ΔG⦵가 음수이면 반응은 (열역학적으로) 자발적이다 / 생성물이 유리하다.",
        // EN: Spontaneity / ΔG does not determine the rate of reaction.
        "자발성 / ΔG는 반응 속도를 결정하지 않는다.",
        // EN: High activation energy, so (almost) no collisions have E ≥ Ea at room temperature and the rate is negligible (until a spark supplies energy).
        "활성화 에너지가 크므로 실온에서는 E ≥ Ea인 충돌이 (거의) 없고 반응 속도는 무시할 만하다 (불꽃이 에너지를 공급할 때까지).",
      ],
    },

    // ── r1-4-q034 · numeric · challenge · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q034": {
      // EN: <p>The reaction <span class="chem">C(s) + H2O(g) -> CO(g) + H2(g)</span> has ΔH<sup>⦵</sup> = +131.3 <span class="unit">kJ mol-1</span>. It becomes spontaneous above 981 K.</p><p>Calculate ΔS<sup>⦵</sup> for the reaction, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>반응 <span class=\"chem\">C(s) + H2O(g) -> CO(g) + H2(g)</span>의 ΔH<sup>⦵</sup> = +131.3 <span class=\"unit\">kJ mol-1</span>이에요. 이 반응은 981 K보다 높을 때 자발적이 돼요.</p><p>이 반응의 ΔS<sup>⦵</sup>를 <span class=\"unit\">J K-1 mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: At 981 K, ΔG = 0, so ΔH = TΔS.
        "981 K에서는 ΔG = 0이므로 ΔH = TΔS예요.",
        // EN: ΔS = 131 300 J mol<sup>−1</sup> ÷ 981 K.
        "ΔS = 131 300 J mol<sup>−1</sup> ÷ 981 K.",
      ],
      // EN: <div class="worked__math">At 981 K: 0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup></div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 131 300 ÷ 981 = <strong>+134 <span class="unit">J K-1 mol-1</span></strong></div><p>Positive, as it must be for a reaction that becomes spontaneous at <em>high</em> temperature with a positive ΔH. It also fits the moles of gas: 1 → 2.</p>
      solution: "<div class=\"worked__math\">981 K에서: 0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup></div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 131 300 ÷ 981 = <strong>+134 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>ΔH가 양수이면서 <em>높은</em> 온도에서 자발적이 되는 반응이므로 양수여야 하고, 실제로 양수예요. 기체의 몰수가 1 → 2인 것과도 맞아요.</p>",
    },

    // ── r1-4-q035 · mcq · foundation · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q035": {
      // EN: <p>Which statement is correct for a reaction mixture <strong>at equilibrium</strong>?</p>
      stem: "<p><strong>평형</strong>에 있는 반응 혼합물에 대해 옳은 것은?</p>",
      options: [
        // EN: ΔG<sup>⦵</sup> = 0
        "ΔG<sup>⦵</sup> = 0",
        // EN: ΔG = 0
        "ΔG = 0",
        // EN: K = 0
        "K = 0",
        // EN: Q = 0
        "Q = 0",
      ],
      hints: [
        // EN: As a reaction approaches equilibrium, ΔG becomes less negative.
        "반응이 평형에 다가가면 ΔG는 덜 음수가 돼요.",
        // EN: What value does ΔG reach when there is no further net change?
        "더 이상 알짜 변화가 없을 때 ΔG는 어떤 값에 이를까요?",
      ],
      // EN: <p>As a reaction approaches equilibrium, ΔG becomes less negative and finally reaches zero. At equilibrium ΔG = 0 and Q = K. ΔG<sup>⦵</sup> is a constant for the reaction.</p>
      solution: "<p>반응이 평형에 다가가면 ΔG는 덜 음수가 되다가 마침내 0에 이르러요. 평형에서는 ΔG = 0이고 Q = K예요. ΔG<sup>⦵</sup>는 그 반응에서 일정한 값이에요.</p>",
      misconception: {
        // EN (option A): ΔG<sup>⦵</sup> is a fixed value for the reaction at a given temperature. It is zero only if K = 1. It is ΔG for the actual mixture that becomes zero.
        "0": "ΔG<sup>⦵</sup>는 어떤 온도에서 그 반응에 고정된 값이에요. K = 1일 때만 0이에요. 0이 되는 것은 실제 혼합물의 ΔG예요.",
        // EN (option C): K is never zero. At equilibrium Q equals K, which can be large or small.
        "2": "K는 결코 0이 아니에요. 평형에서 Q는 K와 같고, K는 클 수도 작을 수도 있어요.",
        // EN (option D): Q = 0 would mean no products at all. At equilibrium, Q = K.
        "3": "Q = 0이면 생성물이 전혀 없다는 뜻이에요. 평형에서는 Q = K예요.",
      },
    },

    // ── r1-4-q036 · mcq · foundation · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q036": {
      // EN: <p>A reaction has a negative ΔG<sup>⦵</sup> at 298 K. What can be deduced about its equilibrium constant, K, at 298 K?</p>
      stem: "<p>어떤 반응의 ΔG<sup>⦵</sup>가 298 K에서 음수예요. 298 K에서의 평형 상수 K에 대해 무엇을 추론할 수 있나요?</p>",
      options: [
        // EN: K &lt; 1
        "K &lt; 1",
        // EN: K = 1
        "K = 1",
        // EN: K &gt; 1
        "K &gt; 1",
        // EN: K is negative
        "K는 음수이다",
      ],
      hints: [
        // EN: Use ΔG<sup>⦵</sup> = −RT ln K.
        "ΔG<sup>⦵</sup> = −RT ln K를 쓰세요.",
        // EN: If ΔG<sup>⦵</sup> is negative, what is the sign of ln K?
        "ΔG<sup>⦵</sup>가 음수이면 ln K의 부호는 무엇일까요?",
      ],
      // EN: <p>ΔG<sup>⦵</sup> = −RT ln K. If ΔG<sup>⦵</sup> &lt; 0, then ln K &gt; 0, so K &gt; 1: products are favoured at equilibrium.</p>
      solution: "<p>ΔG<sup>⦵</sup> = −RT ln K예요. ΔG<sup>⦵</sup> &lt; 0이면 ln K &gt; 0이므로 K &gt; 1이고, 평형에서 생성물이 유리해요.</p>",
      misconception: {
        // EN (option A): K &lt; 1 goes with a positive ΔG<sup>⦵</sup>. With ΔG<sup>⦵</sup> = −RT ln K, a negative ΔG<sup>⦵</sup> needs a positive ln K.
        "0": "K &lt; 1은 ΔG<sup>⦵</sup>가 양수일 때예요. ΔG<sup>⦵</sup> = −RT ln K에서 ΔG<sup>⦵</sup>가 음수이려면 ln K가 양수여야 해요.",
        // EN (option B): K = 1 means ln K = 0, so ΔG<sup>⦵</sup> = 0.
        "1": "K = 1이면 ln K = 0이므로 ΔG<sup>⦵</sup> = 0이에요.",
        // EN (option D): K is a ratio of concentrations and is always positive. It is ln K that can be negative.
        "3": "K는 농도의 비라서 항상 양수예요. 음수가 될 수 있는 것은 ln K예요.",
      },
    },

    // ── r1-4-q037 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q037": {
      // EN: <p>A reaction has ΔG<sup>⦵</sup> = −33.0 <span class="unit">kJ mol-1</span> at 298 K. Calculate the equilibrium constant, K, at 298 K.</p>
      stem: "<p>어떤 반응의 298 K에서 ΔG<sup>⦵</sup> = −33.0 <span class=\"unit\">kJ mol-1</span>이에요. 298 K에서 평형 상수 K를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Convert ΔG<sup>⦵</sup> to J mol<sup>−1</sup>: −33 000.
        "ΔG<sup>⦵</sup>를 J mol<sup>−1</sup> 단위로 바꾸세요: −33 000.",
        // EN: ln K = −ΔG<sup>⦵</sup> ÷ RT = 33 000 ÷ (8.31 × 298). Then K = e<sup>ln K</sup>.
        "ln K = −ΔG<sup>⦵</sup> ÷ RT = 33 000 ÷ (8.31 × 298). 그다음 K = e<sup>ln K</sup>.",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = 33 000 ÷ (8.31 × 298) = 13.33</div><div class="worked__math"><i>K</i> = e<sup>13.33</sup> = <strong>6.1 × 10<sup>5</sup></strong></div><p>A small error in ln K changes K a lot, because K is exponential. Keep all digits until the end.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = 33 000 ÷ (8.31 × 298) = 13.33</div><div class=\"worked__math\"><i>K</i> = e<sup>13.33</sup> = <strong>6.1 × 10<sup>5</sup></strong></div><p>K는 지수 함수이므로 ln K의 작은 오차가 K를 크게 바꿔요. 끝까지 모든 자릿수를 그대로 쓰세요.</p>",
    },

    // ── r1-4-q038 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q038": {
      // EN: <p>At 700 K the equilibrium constant for a reaction is K = 4.0 × 10<sup>−3</sup>. Calculate ΔG<sup>⦵</sup> at 700 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>700 K에서 어떤 반응의 평형 상수는 K = 4.0 × 10<sup>−3</sup>이에요. 700 K에서 ΔG<sup>⦵</sup>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: ΔG<sup>⦵</sup> = −RT ln K, with T = 700 K.
        "T = 700 K일 때 ΔG<sup>⦵</sup> = −RT ln K.",
        // EN: ln(4.0 × 10<sup>−3</sup>) is negative, so ΔG<sup>⦵</sup> will be positive.
        "ln(4.0 × 10<sup>−3</sup>)은 음수이므로 ΔG<sup>⦵</sup>는 양수가 될 거예요.",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −8.31 × 700 × ln(4.0 × 10<sup>−3</sup>) = −8.31 × 700 × (−5.521)</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = +32 118 J mol<sup>−1</sup> = <strong>+32.1 <span class="unit">kJ mol-1</span></strong></div><p>Positive, as expected for K &lt; 1: reactants are favoured.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −8.31 × 700 × ln(4.0 × 10<sup>−3</sup>) = −8.31 × 700 × (−5.521)</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = +32 118 J mol<sup>−1</sup> = <strong>+32.1 <span class=\"unit\">kJ mol-1</span></strong></div><p>K &lt; 1이므로 예상대로 양수예요. 반응물이 유리해요.</p>",
    },

    // ── r1-4-q039 · mcq · exam · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q039": {
      // EN: <p>For <span class="chem">N2O4(g) <=> 2NO2(g)</span>, ΔG<sup>⦵</sup> = +4.78 <span class="unit">kJ mol-1</span> at 298 K. What is K at 298 K?</p>
      stem: "<p><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span>의 298 K에서 ΔG<sup>⦵</sup> = +4.78 <span class=\"unit\">kJ mol-1</span>이에요. 298 K에서 K는 얼마인가요?</p>",
      options: [
        // EN: 0.145
        "0.145",
        // EN: 6.89
        "6.89",
        // EN: 0.998
        "0.998",
        // EN: 0.0117
        "0.0117",
      ],
      hints: [
        // EN: ln K = −4780 ÷ (8.31 × 298).
        "ln K = −4780 ÷ (8.31 × 298).",
        // EN: Undo ln with e<sup>x</sup>.
        "e<sup>x</sup>로 ln을 되돌리세요.",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −4780 ÷ (8.31 × 298) = −1.930</div><div class="worked__math"><i>K</i> = e<sup>−1.930</sup> = <strong>0.145</strong></div><p>K is a little below 1, so at equilibrium both gases are present, with N<sub>2</sub>O<sub>4</sub> favoured under standard conditions.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −4780 ÷ (8.31 × 298) = −1.930</div><div class=\"worked__math\"><i>K</i> = e<sup>−1.930</sup> = <strong>0.145</strong></div><p>K가 1보다 조금 작으므로 평형에는 두 기체가 모두 있고, 표준 조건에서는 N<sub>2</sub>O<sub>4</sub>가 유리해요.</p>",
      misconception: {
        // EN (option B): You lost the minus sign in ln K = −ΔG<sup>⦵</sup> ÷ RT. A positive ΔG<sup>⦵</sup> must give K &lt; 1.
        "1": "ln K = −ΔG<sup>⦵</sup> ÷ RT에서 마이너스 부호를 빠뜨렸어요. ΔG<sup>⦵</sup>가 양수이면 K &lt; 1이어야 해요.",
        // EN (option C): You used ΔG<sup>⦵</sup> in kJ with R in J. That makes ln K tiny, so K is almost 1 for every reaction. Use 4780 J mol<sup>−1</sup>.
        "2": "ΔG<sup>⦵</sup>는 kJ 단위로, R은 J 단위로 썼어요. 그러면 ln K가 아주 작아져서 모든 반응에서 K가 거의 1이 돼요. 4780 J mol<sup>−1</sup>을 쓰세요.",
        // EN (option D): You used 10<sup>x</sup> instead of e<sup>x</sup>. The equation uses the natural logarithm, ln.
        "3": "e<sup>x</sup> 대신 10<sup>x</sup>를 썼어요. 이 식에는 자연로그 ln을 써요.",
      },
    },

    // ── r1-4-q040 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q040": {
      // EN: <p>For <span class="chem">N2O4(g) <=> 2NO2(g)</span> at 298 K, ΔG<sup>⦵</sup> = +4.78 <span class="unit">kJ mol-1</span>. A mixture of the two gases has a reaction quotient Q = 0.010.</p><p>Calculate ΔG for this mixture, in <span class="unit">kJ mol-1</span>. Use the sign of your answer to decide the direction of net reaction.</p>
      stem: "<p>298 K에서 <span class=\"chem\">N2O4(g) <=> 2NO2(g)</span>의 ΔG<sup>⦵</sup> = +4.78 <span class=\"unit\">kJ mol-1</span>이에요. 두 기체의 혼합물의 반응 지수는 Q = 0.010이에요.</p><p>이 혼합물의 ΔG를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate). 답의 부호로 알짜 반응의 방향을 판단하세요.</p>",
      hints: [
        // EN: ΔG = ΔG<sup>⦵</sup> + RT ln Q. Work in J mol<sup>−1</sup>.
        "ΔG = ΔG<sup>⦵</sup> + RT ln Q. J mol<sup>−1</sup> 단위로 계산하세요.",
        // EN: RT ln Q = 8.31 × 298 × ln 0.010 = −11 404 J mol<sup>−1</sup>.
        "RT ln Q = 8.31 × 298 × ln 0.010 = −11 404 J mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math">Δ<i>G</i> = 4780 + 8.31 × 298 × ln 0.010 = 4780 − 11 404 = −6624 J mol<sup>−1</sup></div><div class="worked__math">Δ<i>G</i> = <strong>−6.6 <span class="unit">kJ mol-1</span></strong></div><p>ΔG is negative, so there is a net forward reaction: N<sub>2</sub>O<sub>4</sub> forms NO<sub>2</sub> until Q rises to K (0.145) and ΔG reaches zero.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i> = 4780 + 8.31 × 298 × ln 0.010 = 4780 − 11 404 = −6624 J mol<sup>−1</sup></div><div class=\"worked__math\">Δ<i>G</i> = <strong>−6.6 <span class=\"unit\">kJ mol-1</span></strong></div><p>ΔG가 음수이므로 알짜 정반응이 일어나요. Q가 K(0.145)까지 커지고 ΔG가 0이 될 때까지 N<sub>2</sub>O<sub>4</sub>가 NO<sub>2</sub>를 만들어요.</p>",
    },

    // ── r1-4-q041 · short · challenge · AHL · Reactivity 1.4.4 · 3 marks
    "r1-4-q041": {
      // EN: <p>A reaction has ΔG<sup>⦵</sup> = +15.0 <span class="unit">kJ mol-1</span> at 298 K.</p><p>(a) Calculate K at 298 K. [2]</p><p>(b) Describe the composition of the equilibrium mixture. [1]</p>
      stem: "<p>어떤 반응의 298 K에서 ΔG<sup>⦵</sup> = +15.0 <span class=\"unit\">kJ mol-1</span>이에요.</p><p>(a) 298 K에서 K를 계산하시오 (calculate). [2]</p><p>(b) 평형 혼합물의 조성을 서술하시오 (describe). [1]</p>",
      hints: [
        // EN: Convert ΔG<sup>⦵</sup> to J before dividing by RT.
        "RT로 나누기 전에 ΔG<sup>⦵</sup>를 J 단위로 바꾸세요.",
        // EN: K &lt; 1: which side of the equation is favoured?
        "K &lt; 1이면 반응식의 어느 쪽이 유리할까요?",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −15 000 ÷ (8.31 × 298) = −6.057</div><div class="worked__math"><i>K</i> = e<sup>−6.057</sup> = <strong>2.3 × 10<sup>−3</sup></strong></div><p>A positive ΔG<sup>⦵</sup> gives K &lt; 1. The equilibrium mixture is mainly reactants. This answers the linking question with Reactivity 2.3: a positive ΔG<sup>⦵</sup> does not mean “no reaction”, only that little product is present at equilibrium.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −15 000 ÷ (8.31 × 298) = −6.057</div><div class=\"worked__math\"><i>K</i> = e<sup>−6.057</sup> = <strong>2.3 × 10<sup>−3</sup></strong></div><p>ΔG<sup>⦵</sup>가 양수이면 K &lt; 1이에요. 평형 혼합물은 대부분 반응물이에요. 이것은 Reactivity 2.3과 연결하는 질문의 답이에요. ΔG<sup>⦵</sup>가 양수라고 해서 “반응이 없다”는 뜻은 아니고, 평형에서 생성물이 조금만 있다는 뜻이에요.</p>",
      // EN: <p>(a) ln K = −15 000 ÷ (8.31 × 298) = −6.057, so K = e<sup>−6.057</sup> = 2.3 × 10<sup>−3</sup>.</p><p>(b) K is much less than 1, so the equilibrium mixture contains mostly reactants, with a small amount of products (not zero).</p>
      answer: "<p>(a) ln K = −15 000 ÷ (8.31 × 298) = −6.057이므로 K = e<sup>−6.057</sup> = 2.3 × 10<sup>−3</sup>이다.</p><p>(b) K가 1보다 훨씬 작으므로 평형 혼합물은 대부분 반응물이고 생성물은 조금 있다(0은 아니다).</p>",
      markscheme: [
        // EN: M1: ln K = −15 000 ÷ (8.31 × 298) = −6.06 (ΔG⦵ in J).
        "M1: ln K = −15 000 ÷ (8.31 × 298) = −6.06 (ΔG⦵는 J 단위).",
        // EN: M2: K = 2.3 × 10⁻³ (accept 2.34 × 10⁻³).
        "M2: K = 2.3 × 10⁻³ (2.34 × 10⁻³도 인정).",
        // EN: M3: mostly reactants / position of equilibrium lies to the left, but some products present.
        "M3: 대부분 반응물 / 평형 위치가 왼쪽에 있지만 생성물도 조금 있다.",
      ],
    },

    // ── r1-4-q042 · mcq · challenge · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q042": {
      // EN: <p>The equation for a reaction is doubled: every coefficient is multiplied by 2. How do ΔG<sup>⦵</sup> and K change for the doubled equation?</p>
      stem: "<p>어떤 반응의 반응식을 2배로 해요. 모든 계수에 2를 곱해요. 2배로 한 반응식에서 ΔG<sup>⦵</sup>와 K는 어떻게 변하나요?</p>",
      options: [
        // EN: ΔG<sup>⦵</sup> doubles and K doubles.
        "ΔG<sup>⦵</sup>가 2배가 되고 K도 2배가 된다.",
        // EN: ΔG<sup>⦵</sup> stays the same and K is squared.
        "ΔG<sup>⦵</sup>는 그대로이고 K는 제곱이 된다.",
        // EN: ΔG<sup>⦵</sup> doubles and K is squared.
        "ΔG<sup>⦵</sup>가 2배가 되고 K는 제곱이 된다.",
        // EN: Both stay the same, because the chemistry has not changed.
        "화학적으로 달라진 것이 없으므로 둘 다 그대로이다.",
      ],
      hints: [
        // EN: ΔG<sup>⦵</sup> behaves like ΔH when you multiply an equation.
        "반응식에 수를 곱할 때 ΔG<sup>⦵</sup>는 ΔH처럼 행동해요.",
        // EN: If ΔG<sup>⦵</sup> doubles, what happens to ln K? What is 2 ln K?
        "ΔG<sup>⦵</sup>가 2배가 되면 ln K는 어떻게 될까요? 2 ln K는 무엇일까요?",
      ],
      // EN: <p>ΔG<sup>⦵</sup> doubles, like ΔH. Then ln K doubles: 2 ln K = ln K<sup>2</sup>. So the new K is the square of the old K. This also follows from the K expression, where every power doubles.</p>
      solution: "<p>ΔG<sup>⦵</sup>는 ΔH처럼 2배가 돼요. 그러면 ln K도 2배가 돼요: 2 ln K = ln K<sup>2</sup>. 그래서 새로운 K는 예전 K의 제곱이에요. K 식에서 모든 지수가 2배가 되는 것으로도 알 수 있어요.</p>",
      misconception: {
        // EN (option A): ΔG<sup>⦵</sup> = −RT ln K. Doubling ΔG<sup>⦵</sup> doubles ln K, and 2 ln K = ln(K<sup>2</sup>), so K is squared, not doubled.
        "0": "ΔG<sup>⦵</sup> = −RT ln K예요. ΔG<sup>⦵</sup>가 2배가 되면 ln K가 2배가 되고, 2 ln K = ln(K<sup>2</sup>)이므로 K는 2배가 아니라 제곱이 돼요.",
        // EN (option B): ΔG<sup>⦵</sup> is per mole of the equation as written, like ΔH. Twice as many moles react, so it doubles.
        "1": "ΔG<sup>⦵</sup>는 ΔH처럼 쓴 그대로의 반응식 1 mol당 값이에요. 반응하는 몰수가 2배이므로 2배가 돼요.",
        // EN (option D): The values are tied to the equation as written. Doubling the amounts doubles ΔG<sup>⦵</sup> and changes the K expression (every power doubles).
        "3": "값은 쓴 그대로의 반응식에 묶여 있어요. 양을 2배로 하면 ΔG<sup>⦵</sup>가 2배가 되고 K 식도 바뀌어요(모든 지수가 2배).",
      },
    },

    // ── r1-4-q043 · numeric · challenge · AHL · Reactivity 1.4.4 · 3 marks
    "r1-4-q043": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −188.0 <span class="unit">J K-1 mol-1</span>.</p><p>Calculate K at 800 K. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span>에서 ΔH<sup>⦵</sup> = −197.8 <span class=\"unit\">kJ mol-1</span>이고 ΔS<sup>⦵</sup> = −188.0 <span class=\"unit\">J K-1 mol-1</span>이에요.</p><p>800 K에서 K를 계산하시오 (calculate). ΔH<sup>⦵</sup>와 ΔS<sup>⦵</sup>는 온도에 따라 변하지 않는다고 가정하세요.</p>",
      hints: [
        // EN: First find ΔG<sup>⦵</sup> at 800 K with ΔG = ΔH − TΔS.
        "먼저 ΔG = ΔH − TΔS로 800 K에서의 ΔG<sup>⦵</sup>를 구하세요.",
        // EN: ΔG<sup>⦵</sup> = −47.4 kJ mol<sup>−1</sup>. Then ln K = 47 400 ÷ (8.31 × 800).
        "ΔG<sup>⦵</sup> = −47.4 kJ mol<sup>−1</sup>. 그다음 ln K = 47 400 ÷ (8.31 × 800).",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −197.8 − (800 × (−0.1880)) = −197.8 + 150.4 = −47.4 <span class="unit">kJ mol-1</span></div><div class="worked__math">ln <i>K</i> = 47 400 ÷ (8.31 × 800) = 7.130</div><div class="worked__math"><i>K</i> = e<sup>7.130</sup> = <strong>1.2 × 10<sup>3</sup></strong></div><p>At 298 K the same reaction has ΔG<sup>⦵</sup> = −141.8 kJ mol<sup>−1</sup> and an enormous K. Raising the temperature makes ΔG<sup>⦵</sup> less negative and K smaller, as expected for an exothermic reaction (Reactivity 2.3).</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −197.8 − (800 × (−0.1880)) = −197.8 + 150.4 = −47.4 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ln <i>K</i> = 47 400 ÷ (8.31 × 800) = 7.130</div><div class=\"worked__math\"><i>K</i> = e<sup>7.130</sup> = <strong>1.2 × 10<sup>3</sup></strong></div><p>298 K에서는 같은 반응의 ΔG<sup>⦵</sup> = −141.8 kJ mol<sup>−1</sup>이고 K는 엄청나게 커요. 온도를 높이면 ΔG<sup>⦵</sup>가 덜 음수가 되고 K가 작아지는데, 발열 반응에서 예상되는 결과예요(Reactivity 2.3).</p>",
    },

  }
});
