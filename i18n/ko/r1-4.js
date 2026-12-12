/* r1-4 — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r1-4', {
  strings: {

    // page title (browser tab)
    "1.4 Entropy and spontaneity | IB Chem Lab": "1.4 엔트로피와 자발성 | IB Chem Lab",

    // Entropy and spontaneity > page header > p
    "Reactivity 1.4 · Additional HL": "Reactivity 1.4 · AHL(HL 추가 내용)",

    // Entropy and spontaneity > page header > h1
    "Entropy and spontaneity": "엔트로피와 자발성",

    // Entropy and spontaneity > page header > span
    "What determines the direction of chemical change?": "화학 변화가 일어나는 방향은 무엇이 결정할까?",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "알아야 할 것",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "Everything on this page is Additional HL. Tick each one when you can do it without looking at your notes.": "이 페이지의 내용은 모두 AHL(HL 추가 내용)이에요. 노트를 보지 않고 할 수 있게 되면 하나씩 체크하세요.",

    // What you need to be able to do > checklist > Additional HL > span
    "Describe entropy as a measure of the dispersal of matter and energy, and rank solids, liquids and gases.": "엔트로피를 물질과 에너지가 분산된 정도의 척도로 서술하고, 고체·액체·기체의 엔트로피 크기를 순서대로 나열하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Predict whether a physical or chemical change increases or decreases the entropy of a system.": "물리 변화나 화학 변화가 계의 엔트로피를 증가시키는지 감소시키는지 예측하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate ΔS<sup>⦵</sup> from standard entropy values, S<sup>⦵</sup>.": "표준 엔트로피 값 S<sup>⦵</sup>로 ΔS<sup>⦵</sup>를 계산하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Use ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup> to calculate any one of the terms, with consistent units.": "ΔG<sup>⦵</sup> = ΔH<sup>⦵</sup> − TΔS<sup>⦵</sup>를 써서 단위를 맞춰 각 항을 계산하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Interpret the sign of ΔG: a change is spontaneous when ΔG is negative.": "ΔG의 부호 해석하기: ΔG가 음수이면 그 변화는 자발적이다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Determine the temperature at which a reaction becomes spontaneous, and say whether it is above or below that temperature.": "반응이 자발적으로 되는 온도를 구하고, 그 온도보다 높을 때인지 낮을 때인지 말하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the signs of ΔH and ΔS to say when a reaction is spontaneous: always, never, at high T or at low T.": "ΔH와 ΔS의 부호로 반응이 언제 자발적인지 말하기: 항상, 절대 아님, 높은 T에서, 낮은 T에서.",

    // What you need to be able to do > checklist > Additional HL > span
    "Use ΔG = ΔG<sup>⦵</sup> + RT ln Q to decide the direction of change of a mixture.": "ΔG = ΔG<sup>⦵</sup> + RT ln Q를 써서 혼합물이 변화하는 방향을 판단하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Convert between ΔG<sup>⦵</sup> and K with ΔG<sup>⦵</sup> = −RT ln K, and link the sign of ΔG<sup>⦵</sup> to the size of K.": "ΔG<sup>⦵</sup> = −RT ln K로 ΔG<sup>⦵</sup>와 K를 서로 바꾸고, ΔG<sup>⦵</sup>의 부호를 K의 크기와 연결하기.",

    // Before you start > data-toc attribute
    // Before you start > h2
    "Before you start": "시작하기 전에",

    // Before you start > p
    "This page builds on two SL and HL core pages. Check that you can do these things first.": "이 페이지는 SL과 HL 공통 페이지 두 곳을 바탕으로 해요. 먼저 아래 내용을 할 수 있는지 확인하세요.",

    // Before you start > li
    "Say that an <strong>exothermic</strong> change has a negative ΔH and an <strong>endothermic</strong> change has a positive ΔH, and give ΔH in <span class=\"unit\">kJ mol-1</span> with its sign. If not, go back to <a href=\"r1-1.html\">1.1 Measuring enthalpy changes</a>.": "<strong>발열</strong> 변화는 ΔH가 음수이고 <strong>흡열</strong> 변화는 ΔH가 양수라고 말하고, ΔH를 부호와 함께 <span class=\"unit\">kJ mol-1</span> 단위로 나타내기. 어렵다면 <a href=\"r1-1.html\">1.1 엔탈피 변화 측정</a>으로 돌아가세요.",

    // Before you start > li
    "Calculate ΔH<sup>⦵</sup> from standard enthalpies of formation: products minus reactants, each multiplied by its coefficient, with ΔH<sub>f</sub><sup>⦵</sup> = 0 for an element in its standard state. If not, go back to <a href=\"r1-2.html\">1.2 Energy cycles in reactions</a> (the HL part).": "표준 생성 엔탈피로 ΔH<sup>⦵</sup>를 계산하기: 생성물에서 반응물을 빼고, 각각에 계수를 곱하며, 표준 상태의 원소는 ΔH<sub>f</sub><sup>⦵</sup> = 0이다. 어렵다면 <a href=\"r1-2.html\">1.2 반응에서의 에너지 순환</a>(HL 부분)으로 돌아가세요.",

    // Before you start > li
    "Convert a temperature from °C to K by adding 273 (Structure 1.1).": "273을 더해서 온도를 °C에서 K로 바꾸기(Structure 1.1).",

    // Before you start > li
    "Recognise states of matter from state symbols: (s), (l), (g) and (aq).": "상태 기호 (s), (l), (g), (aq)를 보고 물질의 상태를 알아보기.",

    // Before you start > p
    "Enthalpy alone cannot tell you which way a change goes. Ice melts at room temperature, and that is endothermic. Ammonium nitrate dissolves in water and the beaker gets colder. This page adds the missing piece, <strong>entropy</strong>, and combines it with enthalpy in one quantity, <strong>Gibbs energy</strong>, that does predict the direction of change.": "엔탈피만으로는 변화가 어느 쪽으로 일어나는지 알 수 없어요. 얼음은 실온에서 녹는데, 이것은 흡열 변화예요. 질산 암모늄을 물에 녹이면 비커가 차가워져요. 이 페이지에서는 빠져 있던 조각인 <strong>엔트로피</strong>를 더하고, 이것을 엔탈피와 합쳐 변화의 방향을 실제로 예측해 주는 하나의 양, <strong>깁스 에너지</strong>로 만들어요.",

    // Entropy: how spread out matter and energy are > data-toc attribute
    "What entropy is": "엔트로피란",

    // Entropy: how spread out matter and energy are > h2
    "Entropy: how spread out matter and energy are": "엔트로피: 물질과 에너지가 얼마나 퍼져 있는가",

    // Entropy: how spread out matter and energy are > p
    "Open a bottle of perfume in a corner of a room. After a while you can smell it everywhere. The molecules spread out by themselves. They never gather back into the bottle on their own. Heat behaves the same way: a hot cup of tea passes energy to the cooler room until both are at the same temperature.": "방 한구석에서 향수병을 열어 보세요. 잠시 뒤에는 방 어디에서나 향이 나요. 분자들이 저절로 퍼진 거예요. 분자들이 스스로 다시 병 속으로 모이는 일은 없어요. 열도 마찬가지예요. 뜨거운 차는 에너지를 더 차가운 방으로 내보내고, 둘의 온도가 같아질 때까지 계속돼요.",

    // Entropy: how spread out matter and energy are > p
    "<dfn data-def=\"A measure of the dispersal or distribution of matter and/or energy in a system. Symbol S, unit J K⁻¹ mol⁻¹.\">Entropy</dfn>, symbol <i>S</i>, is a measure of the dispersal or distribution of matter and/or energy in a system. The more ways the particles and their energy can be arranged, the higher the entropy. Left to themselves, matter and energy tend to spread out.": "<dfn data-def=\"계 안에서 물질이나 에너지(또는 둘 다)가 분산되거나 분포한 정도를 나타내는 척도. 기호 S, 단위 J K⁻¹ mol⁻¹.\">엔트로피 <span class=\"en-term\">(entropy)</span></dfn>(기호 <i>S</i>)는 계 안에서 물질이나 에너지(또는 둘 다)가 분산되거나 분포한 정도를 나타내는 척도예요. 입자와 그 에너지가 배열될 수 있는 방법이 많을수록 엔트로피는 높아요. 그대로 두면 물질과 에너지는 퍼지는 경향이 있어요.",

    // Entropy: how spread out matter and energy are > data-def attribute
    "A measure of the dispersal or distribution of matter and/or energy in a system. Symbol S, unit J K⁻¹ mol⁻¹.": "계 안에서 물질이나 에너지(또는 둘 다)가 분산되거나 분포한 정도를 나타내는 척도. 기호 S, 단위 J K⁻¹ mol⁻¹.",

    // Entropy: how spread out matter and energy are > h3
    "Solid, liquid, gas": "고체, 액체, 기체",

    // Entropy: how spread out matter and energy are > p
    "In a solid, particles vibrate about fixed positions. In a liquid they move past each other but stay close together. In a gas they move fast and freely through the whole container. So, under the same conditions:": "고체에서는 입자가 고정된 자리에서 진동해요. 액체에서는 입자가 서로 스쳐 지나가지만 가까이 붙어 있어요. 기체에서는 입자가 용기 전체를 빠르고 자유롭게 움직여요. 그래서 같은 조건에서는 다음과 같아요.",

    // Entropy: how spread out matter and energy are > equation > maths line
    "<i>S</i>(solid) &lt; <i>S</i>(liquid) &lt; <i>S</i>(gas)": "<i>S</i>(고체) &lt; <i>S</i>(액체) &lt; <i>S</i>(기체)",

    // Entropy: how spread out matter and energy are > equation > dd
    "entropy <span class=\"unit\">J K-1 mol-1</span>": "엔트로피 <span class=\"unit\">J K-1 mol-1</span>",

    // Entropy: how spread out matter and energy are > p
    "The jump from liquid to gas is much bigger than the jump from solid to liquid. For water at 298 K, the standard entropy of the liquid is 70.0 <span class=\"unit\">J K-1 mol-1</span> and of the gas 188.8 <span class=\"unit\">J K-1 mol-1</span>.": "액체에서 기체로 바뀔 때의 증가폭이 고체에서 액체로 바뀔 때보다 훨씬 커요. 298 K에서 물의 표준 엔트로피는 액체가 70.0 <span class=\"unit\">J K-1 mol-1</span>, 기체가 188.8 <span class=\"unit\">J K-1 mol-1</span>이에요.",

    // Entropy: how spread out matter and energy are > aria-label attribute
    "Particle pictures of entropy. A solid has particles in a tight, regular lattice and the lowest entropy. A liquid has particles close together but irregular. A gas has particles far apart and moving freely, with the highest entropy. A dissolving crystal sends its ions out through the water, which increases entropy.": "엔트로피를 입자 그림으로 나타낸 것. 고체는 입자가 촘촘하고 규칙적인 격자에 있어서 엔트로피가 가장 낮다. 액체는 입자가 가까이 있지만 불규칙하다. 기체는 입자가 멀리 떨어져 자유롭게 움직여서 엔트로피가 가장 높다. 결정이 녹으면 이온이 물속으로 퍼져 나가 엔트로피가 증가한다.",

    // Entropy: how spread out matter and energy are > figure label
    "solid": "고체",

    // Entropy: how spread out matter and energy are > figure label
    "liquid": "액체",

    // Entropy: how spread out matter and energy are > figure label
    "gas": "기체",

    // Entropy: how spread out matter and energy are > figure label
    "dissolving a salt": "염의 용해",

    // Entropy: how spread out matter and energy are > figure label
    "crystal": "결정",

    // Entropy: how spread out matter and energy are > figure label
    "ions spread through the water": "물속에 퍼진 이온",

    // Entropy: how spread out matter and energy are > figcaption
    "Why S(solid) &lt; S(liquid) &lt; S(gas). The values under liquid and gas are the standard entropies of water, in J K<sup>−1</sup> mol<sup>−1</sup>. Below: a salt dissolving. Ions that were held in a lattice spread through the solution, so matter and energy are more dispersed.": "S(고체) &lt; S(액체) &lt; S(기체)인 이유. 액체와 기체 아래의 값은 물의 표준 엔트로피이고 단위는 J K<sup>−1</sup> mol<sup>−1</sup>이에요. 아래쪽은 염이 녹는 모습이에요. 격자에 붙잡혀 있던 이온이 용액 속으로 퍼지므로 물질과 에너지가 더 분산돼요.",

    // Entropy: how spread out matter and energy are > key idea > p
    "Gases dominate entropy changes. To predict the sign of ΔS for a reaction, count the moles of gas on each side first. More moles of gas on the product side means ΔS is positive.": "엔트로피 변화는 기체가 좌우해요. 반응에서 ΔS의 부호를 예측하려면 먼저 양쪽의 기체 몰수를 세어 보세요. 생성물 쪽의 기체 몰수가 더 많으면 ΔS는 양수예요.",

    // Entropy: how spread out matter and energy are > h3
    "Predicting the sign of ΔS": "ΔS의 부호 예측하기",

    // Entropy: how spread out matter and energy are > p
    "ΔS is the entropy of the final state minus the entropy of the initial state. Work through these checks in order.": "ΔS는 나중 상태의 엔트로피에서 처음 상태의 엔트로피를 뺀 값이에요. 다음 점검을 순서대로 해 보세요.",

    // Entropy: how spread out matter and energy are > li
    "<strong>Moles of gas.</strong> If the number of moles of gas increases, ΔS is positive. If it decreases, ΔS is negative. For <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>, 4 mol of gas become 2 mol, so ΔS is negative.": "<strong>기체의 몰수.</strong> 기체의 몰수가 증가하면 ΔS는 양수이고, 감소하면 ΔS는 음수예요. <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>에서는 기체 4 mol이 2 mol이 되므로 ΔS는 음수예요.",

    // Entropy: how spread out matter and energy are > li
    "<strong>Changes of state.</strong> Melting, boiling and sublimation increase entropy. Freezing, condensing and deposition decrease it.": "<strong>상태 변화.</strong> 융해, 끓음, 승화는 엔트로피를 증가시켜요. 응고, 액화, 증착은 엔트로피를 감소시켜요.",

    // Entropy: how spread out matter and energy are > li
    "<strong>Dissolving and mixing.</strong> A solid dissolving in water usually increases entropy, because its particles spread through the solution. A precipitate forming does the opposite.": "<strong>용해와 섞임.</strong> 고체가 물에 녹으면 입자가 용액 속으로 퍼지므로 보통 엔트로피가 증가해요. 앙금이 생기는 반응은 그 반대예요.",

    // Entropy: how spread out matter and energy are > li
    "<strong>No change in moles of gas.</strong> If the moles of gas are equal on both sides, ΔS is small. You cannot predict its sign with confidence. You need data.": "<strong>기체의 몰수가 변하지 않을 때.</strong> 양쪽의 기체 몰수가 같으면 ΔS는 작아요. 부호를 자신 있게 예측할 수 없고, 자료가 필요해요.",

    // Entropy: how spread out matter and energy are > aria-label attribute
    "Decision tree for the sign of the entropy change. First count the moles of gas. If they change, more gas on the right means positive delta S and less gas means negative. If they do not change, check for a change of state or dissolving: melting, boiling and dissolving are positive, the reverse and precipitation are negative. Otherwise the change is small and the sign needs data.": "엔트로피 변화의 부호를 정하는 결정 나무. 먼저 기체의 몰수를 센다. 몰수가 변하면, 오른쪽에 기체가 더 많을 때 ΔS는 양수이고 더 적을 때는 음수이다. 변하지 않으면 상태 변화나 용해가 있는지 확인한다. 융해, 끓음, 용해는 양수이고, 그 반대와 앙금 생성은 음수이다. 그 밖의 경우에는 변화가 작아서 부호를 알려면 자료가 필요하다.",

    // Entropy: how spread out matter and energy are > figure label
    "Do the moles of gas": "기체의 몰수가",

    // Entropy: how spread out matter and energy are > figure label
    "change?": "변하는가?",

    // Entropy: how spread out matter and energy are > figure label
    "yes": "예",

    // Entropy: how spread out matter and energy are > figure label
    "no": "아니요",

    // Entropy: how spread out matter and energy are > figure label
    "more gas on the right": "오른쪽에 기체가 더 많음",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS positive (+)": "ΔS 양수 (+)",

    // Entropy: how spread out matter and energy are > figure label
    "less gas on the right": "오른쪽에 기체가 더 적음",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS negative (−)": "ΔS 음수 (−)",

    // Entropy: how spread out matter and energy are > figure label
    "state change or": "상태 변화나",

    // Entropy: how spread out matter and energy are > figure label
    "dissolving?": "용해인가?",

    // Entropy: how spread out matter and energy are > figure label
    "s → l → g, dissolving:": "s → l → g, 용해:",

    // Entropy: how spread out matter and energy are > figure label
    "reverse, precipitation:": "그 반대, 앙금 생성:",

    // Entropy: how spread out matter and energy are > figure label
    "no change at all:": "전혀 변화 없음:",

    // Entropy: how spread out matter and energy are > figure label
    "ΔS small: use data": "ΔS 작음: 자료 이용",

    // Entropy: how spread out matter and energy are > figcaption
    "Predicting the sign of ΔS. Always count the moles of gas first: it settles most questions. Only when the moles of gas are unchanged do the states and dissolving matter.": "ΔS의 부호 예측하기. 항상 기체의 몰수를 먼저 세세요. 대부분의 문제는 이것으로 해결돼요. 기체의 몰수가 같을 때만 상태와 용해를 따져 봐요.",

    // Entropy: how spread out matter and energy are > widget > data-title attribute
    "Entropy-sign sorter": "엔트로피 부호 분류하기",

    // Entropy: how spread out matter and energy are > widget > figcaption
    "Predict the sign of ΔS for each change. After a correct answer the readout shows the moles of gas on each side. Count gas first, then look at the states.": "각 변화에서 ΔS의 부호를 예측해 보세요. 정답을 맞히면 양쪽의 기체 몰수가 표시돼요. 먼저 기체를 세고, 그다음에 상태를 보세요.",

    // Entropy: how spread out matter and energy are > common mistake > p
    "Wrong idea: “entropy is just disorder”. That word earns no marks on its own. Use the guide’s idea: entropy measures how <strong>dispersed</strong> matter and energy are. In an answer, say what changes, for example “3 mol of gas become 2 mol of gas, so there are fewer ways to distribute the energy”.": "잘못된 생각: “엔트로피는 그저 무질서다.” 이 말만으로는 점수를 받을 수 없어요. 교육과정 안내서의 표현을 쓰세요. 엔트로피는 물질과 에너지가 얼마나 <strong>분산</strong>되어 있는지를 나타내요. 답에서는 무엇이 변하는지 말하세요. 예: “기체 3 mol이 2 mol이 되므로 에너지를 분배하는 방법이 줄어든다.”",

    // Entropy: how spread out matter and energy are > exam tip (shown in English + translation) > p
    "When asked to predict the sign of ΔS, a sign alone scores nothing. Give the reason: “ΔS is negative because the number of moles of gas decreases (from 4 to 2)”. Read the state symbols carefully: <span class=\"chem\">H2O(l)</span> and <span class=\"chem\">H2O(g)</span> change the count.": "ΔS의 부호를 예측하라는 문제에서는 부호만 쓰면 점수가 없어요. 이유를 쓰세요. “기체의 몰수가 감소하므로(4에서 2로) ΔS는 음수이다.” 상태 기호를 꼼꼼히 읽으세요. <span class=\"chem\">H2O(l)</span>과 <span class=\"chem\">H2O(g)</span>는 기체의 몰수를 다르게 만들어요.",

    // Entropy: how spread out matter and energy are > not needed for IB > p
    "You do not need the statistical formula <i>S</i> = <i>k</i> ln <i>W</i>, counting microstates, the Boltzmann constant or the laws of thermodynamics as named content. Entropy on this course is the idea of dispersal plus standard entropy values from the data booklet.": "통계적 식 <i>S</i> = <i>k</i> ln <i>W</i>, 미시 상태의 계수, 볼츠만 상수, 열역학 법칙은 따로 배울 내용이 아니에요. 이 과정에서 엔트로피는 분산이라는 개념과 데이터 부클릿의 표준 엔트로피 값을 말해요.",

    // Entropy: how spread out matter and energy are > data-title attribute
    "Predicting ΔS: quick check": "ΔS 예측하기: 빠른 확인",

    // Calculating ΔS⦵ from standard entropies > data-toc attribute
    "Calculating ΔS⦵": "ΔS⦵ 계산",

    // Calculating ΔS⦵ from standard entropies > h2
    "Calculating ΔS<sup>⦵</sup> from standard entropies": "표준 엔트로피로 ΔS<sup>⦵</sup> 계산하기",

    // Calculating ΔS⦵ from standard entropies > p
    "Every substance has a <dfn data-def=\"The entropy of one mole of a substance in its standard state at a stated temperature (usually 298 K) and 100 kPa. Unit J K⁻¹ mol⁻¹.\">standard entropy</dfn>, <i>S</i><sup>⦵</sup>, the entropy of one mole of it in its standard state. Values are positive for every substance at 298 K, including elements. The change for a reaction is worked out just like ΔH from enthalpies of formation: products minus reactants.": "모든 물질에는 <dfn data-def=\"표준 상태의 물질 1 mol이 가진 엔트로피. 정해진 온도(보통 298 K)와 100 kPa에서의 값. 단위 J K⁻¹ mol⁻¹.\">표준 엔트로피 <span class=\"en-term\">(standard entropy)</span></dfn> <i>S</i><sup>⦵</sup>가 있어요. 표준 상태의 물질 1 mol이 가진 엔트로피예요. 298 K에서는 원소를 포함해 모든 물질의 값이 양수예요. 반응의 엔트로피 변화는 생성 엔탈피로 ΔH를 구할 때와 똑같이, 생성물에서 반응물을 빼서 구해요.",

    // Calculating ΔS⦵ from standard entropies > data-def attribute
    "The entropy of one mole of a substance in its standard state at a stated temperature (usually 298 K) and 100 kPa. Unit J K⁻¹ mol⁻¹.": "표준 상태의 물질 1 mol이 가진 엔트로피. 정해진 온도(보통 298 K)와 100 kPa에서의 값. 단위 J K⁻¹ mol⁻¹.",

    // Calculating ΔS⦵ from standard entropies > equation > maths line
    "Δ<i>S</i><sup>⦵</sup> = Σ<i>S</i><sup>⦵</sup>(products) − Σ<i>S</i><sup>⦵</sup>(reactants)": "Δ<i>S</i><sup>⦵</sup> = Σ<i>S</i><sup>⦵</sup>(생성물) − Σ<i>S</i><sup>⦵</sup>(반응물)",

    // Calculating ΔS⦵ from standard entropies > equation > dd
    "standard entropy change of reaction <span class=\"unit\">J K-1 mol-1</span>": "반응의 표준 엔트로피 변화 <span class=\"unit\">J K-1 mol-1</span>",

    // Calculating ΔS⦵ from standard entropies > equation > dd
    "standard entropy of each substance, multiplied by its coefficient <span class=\"unit\">J K-1 mol-1</span>": "각 물질의 표준 엔트로피에 계수를 곱한 값 <span class=\"unit\">J K-1 mol-1</span>",

    // Calculating ΔS⦵ from standard entropies > common mistake > p
    "Wrong idea: “elements have zero entropy, like their zero ΔH<sub>f</sub><sup>⦵</sup>”. They do not. <span class=\"chem\">H2(g)</span> has <i>S</i><sup>⦵</sup> = 130.7 <span class=\"unit\">J K-1 mol-1</span>. ΔH<sub>f</sub><sup>⦵</sup> is a <em>change</em> measured from the elements, so it is zero for them. <i>S</i><sup>⦵</sup> is an absolute value of the substance itself.": "잘못된 생각: “원소의 엔트로피는 ΔH<sub>f</sub><sup>⦵</sup>처럼 0이다.” 그렇지 않아요. <span class=\"chem\">H2(g)</span>의 <i>S</i><sup>⦵</sup>는 130.7 <span class=\"unit\">J K-1 mol-1</span>이에요. ΔH<sub>f</sub><sup>⦵</sup>는 원소를 기준으로 잰 <em>변화</em>라서 원소에서는 0이에요. <i>S</i><sup>⦵</sup>는 물질 자체의 절대적인 값이에요.",

    // Calculating ΔS⦵ from standard entropies > data booklet note > p
    "Standard entropy values, <i>S</i><sup>⦵</sup>, are given in the data booklet with the other thermodynamic data for selected compounds. You do not need to memorize them. The equation for ΔS<sup>⦵</sup> above is not something to look up: learn it.": "표준 엔트로피 값 <i>S</i><sup>⦵</sup>는 일부 화합물의 다른 열역학 자료와 함께 데이터 부클릿에 나와 있어요. 외울 필요는 없어요. 위의 ΔS<sup>⦵</sup> 식은 찾아보는 것이 아니라 익혀 두어야 해요.",

    // Calculating ΔS⦵ from standard entropies > table > caption
    "Data used on this page (given values, 298 K, 100 kPa)": "이 페이지에서 쓰는 자료(주어진 값, 298 K, 100 kPa)",

    // Calculating ΔS⦵ from standard entropies > table > th
    "Substance": "물질",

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
    "These are literature values chosen to be close to the data booklet. In an exam, always use the values printed in your booklet or in the question.": "이 값들은 데이터 부클릿과 비슷하게 맞춘 문헌값이에요. 시험에서는 항상 부클릿이나 문제에 인쇄된 값을 쓰세요.",

    // Calculating ΔS⦵ from standard entropies > worked example > h3
    "ΔS<sup>⦵</sup> for the synthesis of ammonia": "암모니아 합성의 ΔS<sup>⦵</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "Calculate the standard entropy change for <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>. Use the data in the table.": "<span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>의 표준 엔트로피 변화를 계산하시오 (calculate). 표의 자료를 쓰세요.",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Predict the sign first": "먼저 부호를 예측하기",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "A quick prediction catches a reversed subtraction later.": "미리 예측해 두면 나중에 뺄셈을 거꾸로 한 실수를 잡아낼 수 있어요.",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "moles of gas: 4 → 2, so Δ<i>S</i><sup>⦵</sup> should be negative": "기체의 몰수: 4 → 2이므로 Δ<i>S</i><sup>⦵</sup>는 음수여야 한다",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Products: multiply by coefficients": "생성물: 계수를 곱하기",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "<i>S</i><sup>⦵</sup> is per mole, and there are 2 mol of ammonia.": "<i>S</i><sup>⦵</sup>는 1 mol당 값이고, 암모니아는 2 mol이에요.",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "Σ<i>S</i><sup>⦵</sup>(products) = 2(192.8) = 385.6 J K<sup>−1</sup> mol<sup>−1</sup>": "Σ<i>S</i><sup>⦵</sup>(생성물) = 2(192.8) = 385.6 J K<sup>−1</sup> mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Reactants: include the elements": "반응물: 원소도 포함하기",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "Elements have non-zero standard entropies, so both gases count.": "원소도 표준 엔트로피가 0이 아니므로 두 기체 모두 계산에 넣어요.",

    // Calculating ΔS⦵ from standard entropies > worked example > maths line
    "Σ<i>S</i><sup>⦵</sup>(reactants) = 191.6 + 3(130.7) = 583.7 J K<sup>−1</sup> mol<sup>−1</sup>": "Σ<i>S</i><sup>⦵</sup>(반응물) = 191.6 + 3(130.7) = 583.7 J K<sup>−1</sup> mol<sup>−1</sup>",

    // Calculating ΔS⦵ from standard entropies > worked example > data-title attribute
    "Products minus reactants": "생성물에서 반응물 빼기",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "The data have one decimal place, so the answer does too.": "자료의 소수점 아래가 1자리이므로 답도 1자리로 써요.",

    // Calculating ΔS⦵ from standard entropies > worked example > p
    "ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>. Negative, as predicted from the moles of gas.": "ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>. 기체의 몰수로 예측한 대로 음수예요.",

    // Calculating ΔS⦵ from standard entropies > aria-label attribute
    "Stacked bar diagram for the synthesis of ammonia. The reactants N2 plus three H2 have a total standard entropy of 583.7. The product, two NH3, has 385.6. The difference is minus 198.1 joules per kelvin per mole.": "암모니아 합성을 나타낸 쌓은 막대 그림. 반응물 N2와 H2 3분자의 표준 엔트로피 합은 583.7이다. 생성물 NH3 2분자는 385.6이다. 차이는 몰당 켈빈당 −198.1 줄이다.",

    // Calculating ΔS⦵ from standard entropies > figure label
    "reactants: 4 mol of gas": "반응물: 기체 4 mol",

    // Calculating ΔS⦵ from standard entropies > figure label
    "products: 2 mol of gas": "생성물: 기체 2 mol",

    // Calculating ΔS⦵ from standard entropies > figure label
    "Fewer moles of gas, so the entropy falls.": "기체의 몰수가 줄어서 엔트로피가 감소한다.",

    // Calculating ΔS⦵ from standard entropies > figcaption
    "The worked example drawn to scale. Each block is a coefficient times S<sup>⦵</sup>, in J K<sup>−1</sup> mol<sup>−1</sup>. The products are shorter than the reactants, so ΔS<sup>⦵</sup> is negative. Note that the elements N<sub>2</sub> and H<sub>2</sub> have large, non-zero blocks.": "예제를 축척에 맞게 그린 그림입니다. 각 블록은 계수 × S<sup>⦵</sup>이며 단위는 J K<sup>−1</sup> mol<sup>−1</sup>입니다. 생성물이 반응물보다 짧으므로 ΔS<sup>⦵</sup>는 음수입니다. 원소인 N<sub>2</sub>와 H<sub>2</sub>의 블록이 크고 0이 아니라는 점에 주목하세요.",

    // Calculating ΔS⦵ from standard entropies > try it > p
    "Calculate ΔS<sup>⦵</sup> for the decomposition of calcium carbonate, <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>. Use the data in the table. Include the sign.": "탄산 칼슘의 분해 <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>의 ΔS<sup>⦵</sup>를 계산하시오 (calculate). 표의 자료를 쓰고, 부호도 포함하세요.",

    // Calculating ΔS⦵ from standard entropies > try it > li
    "Predict first: a gas is made from a solid. What sign do you expect?": "먼저 예측해 보세요. 고체에서 기체가 생겨요. 어떤 부호가 나올 것 같나요?",

    // Calculating ΔS⦵ from standard entropies > try it > li
    "Δ<i>S</i><sup>⦵</sup> = [<i>S</i><sup>⦵</sup>(CaO) + <i>S</i><sup>⦵</sup>(CO<sub>2</sub>)] − <i>S</i><sup>⦵</sup>(CaCO<sub>3</sub>) = (38.1 + 213.8) − 92.9.": "Δ<i>S</i><sup>⦵</sup> = [<i>S</i><sup>⦵</sup>(CaO) + <i>S</i><sup>⦵</sup>(CO<sub>2</sub>)] − <i>S</i><sup>⦵</sup>(CaCO<sub>3</sub>) = (38.1 + 213.8) − 92.9.",

    // Calculating ΔS⦵ from standard entropies > try it > p
    "Positive, because 1 mol of gas is produced from a solid.": "양수예요. 고체에서 기체 1 mol이 생기기 때문이에요.",

    // Calculating ΔS⦵ from standard entropies > data-title attribute
    "Calculating ΔS⦵: quick check": "ΔS⦵ 계산: 빠른 확인",

    // Gibbs energy: combining ΔH and ΔS > data-toc attribute
    "Gibbs energy": "깁스 에너지",

    // Gibbs energy: combining ΔH and ΔS > h2
    "Gibbs energy: combining ΔH and ΔS": "깁스 에너지: ΔH와 ΔS를 합치기",

    // Gibbs energy: combining ΔH and ΔS > p
    "Two things favour a change. An exothermic change (ΔH negative) releases energy, which spreads into the surroundings. An increase in the entropy of the system (ΔS positive) spreads out matter and energy inside the system. Sometimes the two agree. Sometimes they pull in opposite directions, and then temperature decides which one wins.": "변화가 일어나기 쉽게 만드는 요인은 두 가지예요. 발열 변화(ΔH 음수)는 에너지를 내놓고, 그 에너지는 주위로 퍼져요. 계의 엔트로피 증가(ΔS 양수)는 계 안에서 물질과 에너지를 퍼지게 해요. 두 요인이 같은 쪽을 가리킬 때도 있고, 서로 반대쪽으로 당길 때도 있어요. 반대일 때는 온도가 어느 쪽이 이길지 정해요.",

    // Gibbs energy: combining ΔH and ΔS > p
    "The <dfn data-def=\"ΔG relates the energy that can be obtained from a chemical reaction to the change in enthalpy, ΔH, the change in entropy, ΔS, and the absolute temperature, T: ΔG = ΔH − TΔS.\">change in Gibbs energy</dfn>, ΔG, combines them. It relates the energy that can be obtained from a chemical reaction to the change in enthalpy, the change in entropy and the absolute temperature.": "<dfn data-def=\"ΔG는 화학 반응에서 얻을 수 있는 에너지를 엔탈피 변화 ΔH, 엔트로피 변화 ΔS, 절대 온도 T와 연결한다: ΔG = ΔH − TΔS.\">깁스 에너지 변화 <span class=\"en-term\">(change in Gibbs energy)</span></dfn> ΔG는 둘을 하나로 합친 양이에요. 화학 반응에서 얻을 수 있는 에너지를 엔탈피 변화, 엔트로피 변화, 절대 온도와 연결해 줘요.",

    // Gibbs energy: combining ΔH and ΔS > data-def attribute
    "ΔG relates the energy that can be obtained from a chemical reaction to the change in enthalpy, ΔH, the change in entropy, ΔS, and the absolute temperature, T: ΔG = ΔH − TΔS.": "ΔG는 화학 반응에서 얻을 수 있는 에너지를 엔탈피 변화 ΔH, 엔트로피 변화 ΔS, 절대 온도 T와 연결한다: ΔG = ΔH − TΔS.",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard Gibbs energy change <span class=\"unit\">kJ mol-1</span>": "표준 깁스 에너지 변화 <span class=\"unit\">kJ mol-1</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard enthalpy change <span class=\"unit\">kJ mol-1</span>": "표준 엔탈피 변화 <span class=\"unit\">kJ mol-1</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "absolute temperature <span class=\"unit\">K</span>": "절대 온도 <span class=\"unit\">K</span>",

    // Gibbs energy: combining ΔH and ΔS > equation > dd
    "standard entropy change <span class=\"unit\">J K-1 mol-1</span>, divided by 1000 to give <span class=\"unit\">kJ K-1 mol-1</span>": "표준 엔트로피 변화 <span class=\"unit\">J K-1 mol-1</span>, 1000으로 나누어 <span class=\"unit\">kJ K-1 mol-1</span>로 바꿈",

    // Gibbs energy: combining ΔH and ΔS > key idea > p
    "ΔH is in kJ, but ΔS is in J. Before you multiply by <i>T</i>, divide ΔS by 1000. The term <i>T</i>ΔS then has the same unit as ΔH, <span class=\"unit\">kJ mol-1</span>.": "ΔH는 kJ 단위인데 ΔS는 J 단위예요. <i>T</i>를 곱하기 전에 ΔS를 1000으로 나누세요. 그러면 <i>T</i>ΔS의 단위가 ΔH와 같은 <span class=\"unit\">kJ mol-1</span>이 돼요.",

    // Gibbs energy: combining ΔH and ΔS > data booklet note > p
    "The equation Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> is given in the data booklet. You must know how to use it, and that <i>T</i> is in kelvin. “Standard” on this page means 298 K unless a question gives another temperature.": "Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> 식은 데이터 부클릿에 나와 있어요. 이 식을 쓸 줄 알아야 하고, <i>T</i>는 켈빈이라는 것도 알아야 해요. 이 페이지에서 “표준”은 문제에 다른 온도가 주어지지 않으면 298 K를 뜻해요.",

    // Gibbs energy: combining ΔH and ΔS > worked example > h3
    "ΔG<sup>⦵</sup> for decomposing limestone at 298 K": "298 K에서 석회석을 분해할 때의 ΔG<sup>⦵</sup>",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Calculate ΔG<sup>⦵</sup> at 298 K for <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>, using the data in the table. State whether the reaction is spontaneous at 298 K.": "표의 자료를 써서 <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>의 298 K에서의 ΔG<sup>⦵</sup>를 계산하시오 (calculate). 이 반응이 298 K에서 자발적인지 쓰시오 (state).",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Find ΔH⦵ from enthalpies of formation": "생성 엔탈피로 ΔH⦵ 구하기",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Products minus reactants, as in Reactivity 1.2.": "Reactivity 1.2에서처럼 생성물에서 반응물을 빼요.",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Find ΔS⦵ and convert to kJ": "ΔS⦵를 구해 kJ로 바꾸기",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "You found ΔS<sup>⦵</sup> in the last “Try it”. Divide by 1000 to match the kJ of ΔH.": "앞의 “직접 해 보기”에서 ΔS<sup>⦵</sup>를 구했어요. ΔH의 kJ 단위에 맞추려면 1000으로 나누세요.",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    "Substitute": "대입하기",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "Keep the brackets so the signs stay right.": "부호가 틀리지 않도록 괄호를 그대로 두세요.",

    // Gibbs energy: combining ΔH and ΔS > worked example > data-title attribute
    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Interpret the sign": "부호 해석하기",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "A change is spontaneous only if ΔG is negative.": "ΔG가 음수일 때만 그 변화는 자발적이에요.",

    // Gibbs energy: combining ΔH and ΔS > worked example > maths line
    "Δ<i>G</i><sup>⦵</sup> = <b>+131 kJ mol<sup>−1</sup></b>: positive, so not spontaneous at 298 K": "Δ<i>G</i><sup>⦵</sup> = <b>+131 kJ mol<sup>−1</sup></b>: 양수이므로 298 K에서 자발적이지 않다",

    // Gibbs energy: combining ΔH and ΔS > worked example > p
    "ΔG<sup>⦵</sup> = +131 kJ mol<sup>−1</sup> at 298 K. Limestone does not decompose at room temperature.": "298 K에서 ΔG<sup>⦵</sup> = +131 kJ mol<sup>−1</sup>이에요. 석회석은 실온에서 분해되지 않아요.",

    // Gibbs energy: combining ΔH and ΔS > common mistake > p
    "The commonest error on this topic: 178.5 − (298 × 159.0) = −47 200. Mixing kJ and J gives a huge number with the wrong sign. If your ΔG is tens of thousands, check the units. Writing ΔH in J (178 500 J mol<sup>−1</sup>) also works, but then ΔG comes out in J mol<sup>−1</sup>.": "이 단원에서 가장 흔한 실수: 178.5 − (298 × 159.0) = −47 200. kJ과 J을 섞으면 부호까지 틀린 엄청나게 큰 수가 나와요. ΔG가 수만 단위로 나오면 단위를 다시 확인하세요. ΔH를 J 단위(178 500 J mol<sup>−1</sup>)로 써도 되지만, 그러면 ΔG도 J mol<sup>−1</sup>로 나와요.",

    // Gibbs energy: combining ΔH and ΔS > aria-label attribute
    "Bar charts of delta H, minus T delta S and delta G for four changes. Calcium carbonate decomposition at 298 K: plus 178.5, minus 47.4, plus 131.1. Ammonia synthesis at 298 K: minus 91.8, plus 59.0, minus 32.8. Boiling water at 298 K: plus 44.0, minus 35.4, plus 8.6. Boiling water at 373 K: plus 44.0, minus 44.3, minus 0.3.": "네 가지 변화에 대한 ΔH, −TΔS, ΔG의 막대그래프. 298 K에서 탄산 칼슘의 분해: +178.5, −47.4, +131.1. 298 K에서 암모니아 합성: −91.8, +59.0, −32.8. 298 K에서 물의 끓음: +44.0, −35.4, +8.6. 373 K에서 물의 끓음: +44.0, −44.3, −0.3.",

    // Gibbs energy: combining ΔH and ΔS > figure label
    "kJ mol⁻¹ (left of 0: negative, right: positive)": "kJ mol⁻¹ (0의 왼쪽은 음수, 오른쪽은 양수)",

    // Gibbs energy: combining ΔH and ΔS > figcaption
    "ΔG<sup>⦵</sup> is the sum of the first two bars (ΔH<sup>⦵</sup> and −TΔS<sup>⦵</sup>). The entropy term grows with temperature: for water, ΔG<sup>⦵</sup> is +8.6 kJ mol<sup>−1</sup> at 298 K, so it does not boil, but it is almost zero at 373 K (100 °C), where liquid and vapour are in balance. Data: the values on this page.": "ΔG<sup>⦵</sup>는 처음 두 막대(ΔH<sup>⦵</sup>와 −TΔS<sup>⦵</sup>)의 합입니다. 엔트로피 항은 온도가 높을수록 커집니다. 물의 ΔG<sup>⦵</sup>는 298 K에서 +8.6 kJ mol<sup>−1</sup>이므로 끓지 않지만, 액체와 기체가 평형을 이루는 373 K(100 °C)에서는 거의 0입니다. 자료: 이 쪽의 값을 사용했습니다.",

    // Gibbs energy: combining ΔH and ΔS > try it > p
    "For <span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>. Calculate ΔG<sup>⦵</sup> at 298 K.": "<span class=\"chem\">N2(g) + 3H2(g) -&gt; 2NH3(g)</span>에서 ΔH<sup>⦵</sup> = −91.8 kJ mol<sup>−1</sup>이고 ΔS<sup>⦵</sup> = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>이에요. 298 K에서 ΔG<sup>⦵</sup>를 계산하시오 (calculate).",

    // Gibbs energy: combining ΔH and ΔS > try it > li
    "Convert ΔS<sup>⦵</sup> to kJ first: −198.1 ÷ 1000 = −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.": "먼저 ΔS<sup>⦵</sup>를 kJ 단위로 바꾸세요: −198.1 ÷ 1000 = −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.",

    // Gibbs energy: combining ΔH and ΔS > try it > li
    "Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)). Subtracting a negative number adds.": "Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)). 음수를 빼면 더하는 것과 같아요.",

    // Gibbs energy: combining ΔH and ΔS > try it > p
    "Negative, so the synthesis of ammonia is spontaneous at 298 K. The −TΔS term (+59.0) works against the reaction, but ΔH wins at this temperature.": "음수이므로 암모니아 합성은 298 K에서 자발적이에요. −TΔS 항(+59.0)은 반응을 방해하지만, 이 온도에서는 ΔH가 이겨요.",

    // Gibbs energy: combining ΔH and ΔS > not needed for IB > p
    "You do not need to calculate ΔG<sup>⦵</sup> from tables of Gibbs energies of formation. The outcome is to use Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>. You also do not need any “ΔG of the universe” or entropy of the surroundings derivation.": "깁스 에너지의 표준 생성값 표로 ΔG<sup>⦵</sup>를 계산할 필요는 없어요. 학습 목표는 Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>를 쓰는 거예요. “우주의 ΔG”나 주위의 엔트로피를 유도하는 것도 필요 없어요.",

    // Gibbs energy: combining ΔH and ΔS > data-title attribute
    "Gibbs energy: quick check": "깁스 에너지: 빠른 확인",

    // Spontaneity and the effect of temperature > data-toc attribute
    "Spontaneity and temperature": "자발성과 온도",

    // Spontaneity and the effect of temperature > h2
    "Spontaneity and the effect of temperature": "자발성과 온도의 영향",

    // Spontaneity and the effect of temperature > p
    "At constant pressure, a change is <dfn data-def=\"At constant pressure, a change is spontaneous if the change in Gibbs energy, ΔG, is negative.\">spontaneous</dfn> if ΔG is negative. If ΔG is positive, the change does not happen by itself, but the reverse change is spontaneous.": "일정한 압력에서 ΔG가 음수이면 그 변화는 <dfn data-def=\"일정한 압력에서 깁스 에너지 변화 ΔG가 음수이면 그 변화는 자발적이다.\">자발적 <span class=\"en-term\">(spontaneous)</span></dfn>이에요. ΔG가 양수이면 그 변화는 저절로 일어나지 않지만, 그 역반응은 자발적이에요.",

    // Spontaneity and the effect of temperature > data-def attribute
    "At constant pressure, a change is spontaneous if the change in Gibbs energy, ΔG, is negative.": "일정한 압력에서 깁스 에너지 변화 ΔG가 음수이면 그 변화는 자발적이다.",

    // Spontaneity and the effect of temperature > p
    "“Spontaneous” says nothing about speed. Methane and oxygen have a very negative ΔG<sup>⦵</sup>, yet a gas cooker does not light until you supply a spark. The reaction has a high activation energy (Reactivity 2.2), so at room temperature it is extremely slow.": "“자발적”은 속도에 대해서는 아무것도 말해 주지 않아요. methane과 산소는 ΔG<sup>⦵</sup>가 매우 큰 음수인데도, 가스레인지는 불꽃을 갖다 대야 켜져요. 이 반응은 활성화 에너지가 커서(Reactivity 2.2) 실온에서는 반응 속도가 극도로 느려요.",

    // Spontaneity and the effect of temperature > common mistake > p
    "Wrong idea: “spontaneous means fast” or “exothermic means spontaneous”. ΔG decides whether a change can happen by itself. Activation energy decides how fast. And an endothermic change can be spontaneous if its entropy increase is large enough.": "잘못된 생각: “자발적이라는 건 빠르다는 뜻이다”, “발열이면 자발적이다.” ΔG는 변화가 저절로 일어날 수 있는지를 정해요. 얼마나 빠른지는 활성화 에너지가 정해요. 그리고 엔트로피 증가가 충분히 크면 흡열 변화도 자발적일 수 있어요.",

    // Spontaneity and the effect of temperature > h3
    "The four sign combinations": "부호의 네 가지 조합",

    // Spontaneity and the effect of temperature > p
    "In Δ<i>G</i> = Δ<i>H</i> − <i>T</i>Δ<i>S</i>, temperature multiplies only the entropy term. So the higher the temperature, the more ΔS matters.": "Δ<i>G</i> = Δ<i>H</i> − <i>T</i>Δ<i>S</i>에서 온도는 엔트로피 항에만 곱해져요. 그래서 온도가 높을수록 ΔS의 영향이 커져요.",

    // Spontaneity and the effect of temperature > table > caption
    "When is a reaction spontaneous?": "반응은 언제 자발적일까?",

    // Spontaneity and the effect of temperature > table > th
    "Sign of −TΔS": "−TΔS의 부호",

    // Spontaneity and the effect of temperature > table > th
    "ΔG negative (spontaneous)…": "ΔG가 음수(자발적)인 경우…",

    // Spontaneity and the effect of temperature > table > th
    // Spontaneity and the effect of temperature > table > td
    // Gibbs energy and equilibrium > table > th
    // Gibbs energy and equilibrium > table > td
    "negative": "음수",

    // Spontaneity and the effect of temperature > table > td
    // Spontaneity and the effect of temperature > table > th
    // Gibbs energy and equilibrium > table > td
    // Gibbs energy and equilibrium > table > th
    "positive": "양수",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>all</strong> temperatures": "<strong>모든</strong> 온도에서",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>no</strong> temperature": "<strong>어떤</strong> 온도에서도 아님",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>low</strong> temperatures, below <i>T</i> = ΔH ÷ ΔS": "<strong>낮은</strong> 온도, <i>T</i> = ΔH ÷ ΔS보다 낮을 때",

    // Spontaneity and the effect of temperature > table > td
    "at <strong>high</strong> temperatures, above <i>T</i> = ΔH ÷ ΔS": "<strong>높은</strong> 온도, <i>T</i> = ΔH ÷ ΔS보다 높을 때",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Four quadrant diagram. Horizontal axis: sign of delta H, negative on the left. Vertical axis: sign of delta S, positive at the top. Top left, delta H negative and delta S positive: spontaneous at all temperatures. Top right, both positive: spontaneous at high temperature. Bottom left, both negative: spontaneous at low temperature. Bottom right, delta H positive and delta S negative: never spontaneous.": "네 사분면 그림. 가로축은 ΔH의 부호이고 왼쪽이 음수이다. 세로축은 ΔS의 부호이고 위쪽이 양수이다. 왼쪽 위, ΔH 음수·ΔS 양수: 모든 온도에서 자발적. 오른쪽 위, 둘 다 양수: 높은 온도에서 자발적. 왼쪽 아래, 둘 다 음수: 낮은 온도에서 자발적. 오른쪽 아래, ΔH 양수·ΔS 음수: 절대 자발적이지 않음.",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous at": "자발적인 온도",

    // Spontaneity and the effect of temperature > figure label
    "all temperatures": "모든 온도",

    // Spontaneity and the effect of temperature > figure label
    "high T (above ΔH ÷ ΔS)": "높은 T (ΔH ÷ ΔS 초과)",

    // Spontaneity and the effect of temperature > figure label
    "low T (below ΔH ÷ ΔS)": "낮은 T (ΔH ÷ ΔS 미만)",

    // Spontaneity and the effect of temperature > figure label
    "not spontaneous": "비자발적",

    // Spontaneity and the effect of temperature > figure label
    "at any temperature": "어떤 온도에서도",

    // Spontaneity and the effect of temperature > figure label
    "ΔH negative": "ΔH 음수",

    // Spontaneity and the effect of temperature > figure label
    "ΔH positive": "ΔH 양수",

    // Spontaneity and the effect of temperature > figure label
    "exothermic": "발열",

    // Spontaneity and the effect of temperature > figure label
    "endothermic": "흡열",

    // Spontaneity and the effect of temperature > figcaption
    "The four sign cases of ΔG = ΔH − TΔS. Top row: ΔS positive (entropy increases). Bottom row: ΔS negative. In the two shaded boxes on the diagonal, temperature decides. The cross-over temperature is T = ΔH ÷ ΔS, with ΔH and ΔS in matching units.": "ΔG = ΔH − TΔS의 부호 네 가지 경우. 위쪽 줄: ΔS 양수(엔트로피 증가). 아래쪽 줄: ΔS 음수. 대각선에 있는 색칠된 두 칸에서는 온도가 결정해요. 바뀌는 온도는 T = ΔH ÷ ΔS이고, ΔH와 ΔS의 단위를 맞춰야 해요.",

    // Spontaneity and the effect of temperature > widget > data-title attribute
    "ΔG against temperature": "온도에 따른 ΔG",

    // Spontaneity and the effect of temperature > widget > figcaption
    "Choose a reaction or one of the four sign cases, then move the sliders. The line meets the axis at ΔH when T = 0, and its slope is −ΔS. Where it crosses ΔG = 0, the reaction changes from spontaneous to non-spontaneous. The calculation assumes ΔH and ΔS do not change with temperature.": "반응이나 부호 네 가지 경우 중 하나를 고른 뒤 슬라이더를 움직여 보세요. T = 0일 때 직선은 ΔH에서 축과 만나고, 기울기는 −ΔS예요. 직선이 ΔG = 0과 만나는 곳에서 반응은 자발적에서 비자발적으로 바뀌어요. 이 계산은 ΔH와 ΔS가 온도에 따라 변하지 않는다고 가정해요.",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH −, ΔS +: always spontaneous. The line starts at delta H -100 at 0 K with gradient minus delta S.": "ΔH −, ΔS +일 때 온도에 대한 ΔG 그래프: 항상 자발적. 직선은 0 K에서 ΔH −100에서 시작하고 기울기는 −ΔS이다.",

    // Spontaneity and the effect of temperature > figure label
    "always spontaneous": "항상 자발적",

    // Spontaneity and the effect of temperature > figure label
    "temperature": "온도",

    // Spontaneity and the effect of temperature > figure label
    // widget string (assets/js/widgets-r1-4.js)
    "ΔG / kJ mol⁻¹": "ΔG / kJ mol⁻¹",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH +, ΔS −: never spontaneous. The line starts at delta H 100 at 0 K with gradient minus delta S.": "ΔH +, ΔS −일 때 온도에 대한 ΔG 그래프: 절대 자발적이지 않음. 직선은 0 K에서 ΔH 100에서 시작하고 기울기는 −ΔS이다.",

    // Spontaneity and the effect of temperature > figure label
    "never spontaneous": "절대 비자발적",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH −, ΔS −: spontaneous below Tc. The line starts at delta H -100 at 0 K with gradient minus delta S.": "ΔH −, ΔS −일 때 온도에 대한 ΔG 그래프: Tc 미만에서 자발적. 직선은 0 K에서 ΔH −100에서 시작하고 기울기는 −ΔS이다.",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous below Tc": "Tc 미만에서 자발적",

    // Spontaneity and the effect of temperature > aria-label attribute
    "Graph of delta G against temperature for ΔH +, ΔS +: spontaneous above Tc. The line starts at delta H 100 at 0 K with gradient minus delta S.": "ΔH +, ΔS +일 때 온도에 대한 ΔG 그래프: Tc 초과에서 자발적. 직선은 0 K에서 ΔH 100에서 시작하고 기울기는 −ΔS이다.",

    // Spontaneity and the effect of temperature > figure label
    "spontaneous above Tc": "Tc 초과에서 자발적",

    // Spontaneity and the effect of temperature > figcaption
    "The four straight-line graphs of ΔG = ΔH − TΔS (ΔH = ±100 kJ mol<sup>−1</sup>, ΔS = ±100 or ±150 J K<sup>−1</sup> mol<sup>−1</sup>). The dot on the vertical axis is ΔH (T = 0); the gradient is −ΔS. Where the line is below the axis (shaded), ΔG is negative and the reaction is spontaneous. T<sub>c</sub> is the cross-over temperature ΔH ÷ ΔS.": "ΔG = ΔH − TΔS의 직선 그래프 네 가지(ΔH = ±100 kJ mol<sup>−1</sup>, ΔS = ±100 또는 ±150 J K<sup>−1</sup> mol<sup>−1</sup>). 세로축 위의 점은 ΔH(T = 0)이고 기울기는 −ΔS이다. 직선이 축 아래(색칠한 부분)에 있으면 ΔG가 음수이므로 반응은 자발적이다. T<sub>c</sub>는 바뀌는 온도 ΔH ÷ ΔS이다.",

    // Spontaneity and the effect of temperature > h3
    "The temperature at which a reaction becomes spontaneous": "반응이 자발적으로 되는 온도",

    // Spontaneity and the effect of temperature > p
    "For the two “it depends” cases, the change-over happens where ΔG = 0. Set Δ<i>H</i> − <i>T</i>Δ<i>S</i> = 0 and rearrange:": "“경우에 따라 다른” 두 경우에서는 ΔG = 0인 곳에서 바뀌어요. Δ<i>H</i> − <i>T</i>Δ<i>S</i> = 0으로 놓고 정리하세요.",

    // Spontaneity and the effect of temperature > equation > dd
    "temperature at which ΔG = 0 <span class=\"unit\">K</span>": "ΔG = 0이 되는 온도 <span class=\"unit\">K</span>",

    // Spontaneity and the effect of temperature > equation > dd
    "enthalpy change, in J mol<sup>−1</sup> (or kJ mol<sup>−1</sup> with ΔS in kJ)": "엔탈피 변화, J mol<sup>−1</sup> 단위 (ΔS를 kJ 단위로 쓰면 kJ mol<sup>−1</sup>)",

    // Spontaneity and the effect of temperature > equation > dd
    "entropy change <span class=\"unit\">J K-1 mol-1</span>": "엔트로피 변화 <span class=\"unit\">J K-1 mol-1</span>",

    // Spontaneity and the effect of temperature > p
    "This rearrangement is not in the data booklet. It assumes that ΔH and ΔS stay the same as the temperature changes. That is only approximately true, so the answer is an estimate.": "이 식 정리는 데이터 부클릿에 없어요. 온도가 변해도 ΔH와 ΔS가 그대로라고 가정해요. 이것은 대략적으로만 맞으므로 구한 값은 어림값이에요.",

    // Spontaneity and the effect of temperature > worked example > h3
    "The minimum temperature to decompose limestone": "석회석이 분해되는 최저 온도",

    // Spontaneity and the effect of temperature > worked example > p
    "For <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>, ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. Determine the temperature above which the reaction is spontaneous.": "<span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>에서 ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>이고 ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>이에요. 반응이 자발적으로 되는 온도의 하한을 구하시오 (determine).",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Decide above or below": "높은지 낮은지 정하기",

    // Spontaneity and the effect of temperature > worked example > p
    "Both ΔH and ΔS are positive, so −TΔS becomes more negative as T rises.": "ΔH와 ΔS가 모두 양수이므로 T가 올라갈수록 −TΔS는 더 큰 음수가 돼요.",

    // Spontaneity and the effect of temperature > worked example > maths line
    "(+, +): spontaneous <b>above</b> the change-over temperature": "(+, +): 바뀌는 온도보다 <b>높을</b> 때 자발적",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Set ΔG = 0": "ΔG = 0으로 놓기",

    // Spontaneity and the effect of temperature > worked example > p
    "At the change-over, ΔH = TΔS.": "바뀌는 온도에서는 ΔH = TΔS예요.",

    // Spontaneity and the effect of temperature > worked example > maths line
    "0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>, so <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup>": "0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>이므로 <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup>",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Make the units match": "단위 맞추기",

    // Spontaneity and the effect of temperature > worked example > p
    "Convert ΔH to J, or ΔS to kJ. Either way the energy units cancel and leave K.": "ΔH를 J로 바꾸거나 ΔS를 kJ로 바꾸세요. 어느 쪽이든 에너지 단위가 약분되어 K만 남아요.",

    // Spontaneity and the effect of temperature > worked example > data-title attribute
    "Round and state the answer": "반올림하고 답 쓰기",

    // Spontaneity and the effect of temperature > worked example > p
    "The data have 4 significant figures; 3 or 4 are fine here.": "자료의 유효 숫자는 4자리예요. 여기서는 3자리나 4자리로 써도 좋아요.",

    // Spontaneity and the effect of temperature > worked example > maths line
    "spontaneous above <b>1123 K</b> (about 850 °C)": "<b>1123 K</b>(약 850 °C)보다 높을 때 자발적",

    // Spontaneity and the effect of temperature > worked example > p
    "Above about 1.12 × 10<sup>3</sup> K, assuming ΔH and ΔS do not change with temperature. This is why lime kilns run at around 900 °C or more.": "ΔH와 ΔS가 온도에 따라 변하지 않는다고 가정하면 약 1.12 × 10<sup>3</sup> K보다 높을 때예요. 그래서 석회 가마는 약 900 °C 이상에서 가동돼요.",

    // Spontaneity and the effect of temperature > exam tip (shown in English + translation) > p
    "Markschemes reward three things here: ΔH and ΔS in matching units, the value of <i>T</i>, and the right direction (“above” for +/+, “below” for −/−). If you are asked for an assumption, write “ΔH and ΔS do not change with temperature”. To show spontaneity, always quote the <strong>sign of ΔG</strong>: “ΔG is negative, so the reaction is spontaneous”.": "채점 기준에서는 세 가지에 점수를 줘요. 단위를 맞춘 ΔH와 ΔS, <i>T</i>의 값, 올바른 방향(+/+이면 “높을 때”, −/−이면 “낮을 때”)이에요. 가정을 물으면 “ΔH와 ΔS는 온도에 따라 변하지 않는다”라고 쓰세요. 자발성을 보일 때는 항상 <strong>ΔG의 부호</strong>를 쓰세요. “ΔG가 음수이므로 반응은 자발적이다.”",

    // Spontaneity and the effect of temperature > try it > data-label attribute
    "Temperature": "온도",

    // Spontaneity and the effect of temperature > try it > p
    "For <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 kJ mol<sup>−1</sup> and ΔS<sup>⦵</sup> = −188.0 J K<sup>−1</sup> mol<sup>−1</sup>. Determine the temperature at which ΔG<sup>⦵</sup> = 0. Is the reaction spontaneous above or below it?": "<span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>에서 ΔH<sup>⦵</sup> = −197.8 kJ mol<sup>−1</sup>이고 ΔS<sup>⦵</sup> = −188.0 J K<sup>−1</sup> mol<sup>−1</sup>이에요. ΔG<sup>⦵</sup> = 0이 되는 온도를 구하시오 (determine). 이 반응은 그 온도보다 높을 때 자발적인가요, 낮을 때 자발적인가요?",

    // Spontaneity and the effect of temperature > try it > li
    "Both signs are negative. Which term gets bigger as T rises, and does it help or hinder?": "두 부호가 모두 음수예요. T가 올라가면 어느 항이 커지고, 그것은 반응을 돕나요, 방해하나요?",

    // Spontaneity and the effect of temperature > try it > li
    "<i>T</i> = 197 800 ÷ 188.0. The two minus signs cancel.": "<i>T</i> = 197 800 ÷ 188.0. 음수 부호 두 개는 서로 약분돼요.",

    // Spontaneity and the effect of temperature > try it > p
    "ΔH and ΔS are both negative, so the reaction is spontaneous <strong>below</strong> about 1052 K. Above it, the −TΔS term (positive) outweighs ΔH.": "ΔH와 ΔS가 모두 음수이므로 이 반응은 약 1052 K보다 <strong>낮을</strong> 때 자발적이에요. 그보다 높으면 −TΔS 항(양수)이 ΔH를 이겨요.",

    // Spontaneity and the effect of temperature > h3
    "Endothermic but spontaneous": "흡열인데도 자발적인 경우",

    // Spontaneity and the effect of temperature > p
    "Ammonium nitrate dissolves in water at room temperature and the solution gets colder. ΔH is positive, so on enthalpy alone it should not happen. But dissolving spreads the ions through the water, so ΔS is large and positive. At 298 K, TΔS is bigger than ΔH, so ΔG is negative. The entropy term wins.": "질산 암모늄은 실온에서 물에 녹고, 용액은 차가워져요. ΔH가 양수이므로 엔탈피만 보면 일어나지 않아야 해요. 하지만 녹으면 이온이 물속으로 퍼지므로 ΔS는 큰 양수예요. 298 K에서는 TΔS가 ΔH보다 커서 ΔG가 음수예요. 엔트로피 항이 이긴 거예요.",

    // Spontaneity and the effect of temperature > not needed for IB > p
    "You do not need to know how ΔH and ΔS themselves change with temperature (Kirchhoff’s law). In every calculation, treat them as constant and say so if asked for an assumption.": "ΔH와 ΔS 자체가 온도에 따라 어떻게 변하는지(키르히호프 법칙)는 알 필요가 없어요. 모든 계산에서 둘을 상수로 보고, 가정을 물으면 그렇게 말하세요.",

    // Spontaneity and the effect of temperature > data-title attribute
    "Spontaneity: quick check": "자발성: 빠른 확인",

    // Gibbs energy and equilibrium > data-toc attribute
    "ΔG, Q and K": "ΔG, Q, K",

    // Gibbs energy and equilibrium > h2
    "Gibbs energy and equilibrium": "깁스 에너지와 평형",

    // Gibbs energy and equilibrium > p
    "ΔG<sup>⦵</sup> is for the standard state: every substance at 100 kPa or 1 mol dm<sup>−3</sup>. A real mixture is rarely like that. Its Gibbs energy change, ΔG, depends on how much of each substance is present. The reaction quotient, <i>Q</i>, measures that (you meet <i>Q</i> and <i>K</i> properly in <a href=\"r2-3.html\">Reactivity 2.3</a>).": "ΔG<sup>⦵</sup>는 표준 상태, 즉 모든 물질이 100 kPa 또는 1 mol dm<sup>−3</sup>일 때의 값이에요. 실제 혼합물은 거의 그렇지 않아요. 실제 혼합물의 깁스 에너지 변화 ΔG는 각 물질이 얼마나 있는지에 따라 달라져요. 이것을 나타내는 것이 반응 지수 <i>Q</i>예요(<i>Q</i>와 <i>K</i>는 <a href=\"r2-3.html\">Reactivity 2.3</a>에서 제대로 배워요).",

    // Gibbs energy and equilibrium > equation > maths line
    "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i>": "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i>",

    // Gibbs energy and equilibrium > equation > dd
    "Gibbs energy change for the mixture as it is now <span class=\"unit\">J mol-1</span>": "지금 상태의 혼합물에 대한 깁스 에너지 변화 <span class=\"unit\">J mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span>": "표준 깁스 에너지 변화 <span class=\"unit\">J mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "기체 상수, 8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // Gibbs energy and equilibrium > equation > dd
    "temperature <span class=\"unit\">K</span>": "온도 <span class=\"unit\">K</span>",

    // Gibbs energy and equilibrium > equation > dd
    "reaction quotient (no unit)": "반응 지수 (단위 없음)",

    // Gibbs energy and equilibrium > h3
    "As a reaction runs, ΔG heads to zero": "반응이 진행되면 ΔG는 0으로 가까워져요",

    // Gibbs energy and equilibrium > p
    "Start with only reactants. <i>Q</i> is tiny, ln <i>Q</i> is large and negative, so ΔG is negative and the forward reaction goes. As products form, <i>Q</i> rises and ΔG becomes less negative. When ΔG reaches zero there is no further net change: the system is at <strong>equilibrium</strong>, and <i>Q</i> = <i>K</i>. Put ΔG = 0 and <i>Q</i> = <i>K</i> into the equation:": "반응물만 있는 상태에서 시작해요. <i>Q</i>가 아주 작고 ln <i>Q</i>는 절댓값이 큰 음수이므로 ΔG는 음수이고 정반응이 진행돼요. 생성물이 생기면 <i>Q</i>가 커지고 ΔG는 덜 음수가 돼요. ΔG가 0이 되면 더 이상 알짜 변화가 없어요. 계는 <strong>평형</strong>에 있고 <i>Q</i> = <i>K</i>예요. 식에 ΔG = 0과 <i>Q</i> = <i>K</i>를 넣으면 다음과 같아요.",

    // Gibbs energy and equilibrium > equation > maths line
    "Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i>": "Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i>",

    // Gibbs energy and equilibrium > equation > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span> (not kJ)": "표준 깁스 에너지 변화 <span class=\"unit\">J mol-1</span> (kJ 아님)",

    // Gibbs energy and equilibrium > equation > dd
    "equilibrium constant (no unit)": "평형 상수 (단위 없음)",

    // Gibbs energy and equilibrium > data booklet note > p
    "Both Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i> and Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> are in the data booklet, with <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. Because <i>R</i> is in joules, put ΔG<sup>⦵</sup> in J mol<sup>−1</sup>.": "Δ<i>G</i> = Δ<i>G</i><sup>⦵</sup> + <i>RT</i> ln <i>Q</i>와 Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i>는 둘 다 데이터 부클릿에 나와 있고, <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>이에요. <i>R</i>이 줄(J) 단위이므로 ΔG<sup>⦵</sup>도 J mol<sup>−1</sup>로 넣으세요.",

    // Gibbs energy and equilibrium > table > caption
    "Sign of ΔG⦵ and size of K": "ΔG⦵의 부호와 K의 크기",

    // Gibbs energy and equilibrium > table > th
    "ln K": "ln K",

    // Gibbs energy and equilibrium > table > th
    "Equilibrium mixture": "평형 혼합물",

    // Gibbs energy and equilibrium > table > td
    "mostly products": "대부분 생성물",

    // Gibbs energy and equilibrium > table > th
    // Gibbs energy and equilibrium > table > td
    "zero": "0",

    // Gibbs energy and equilibrium > table > td
    "similar amounts of reactants and products": "반응물과 생성물이 비슷한 양",

    // Gibbs energy and equilibrium > table > td
    "mostly reactants": "대부분 반응물",

    // Gibbs energy and equilibrium > aria-label attribute
    "Number line of delta G standard against K at 298 kelvin. Negative values to the left have K greater than 1 and favour products. At minus 40, K is about 1.0 times 10 to the 7; at minus 20, 3.2 times 10 to the 3; at zero, 1; at plus 20, 3.1 times 10 to the minus 4; at plus 40, 9.6 times 10 to the minus 8.": "298 K에서 ΔG⦵와 K를 나타낸 수직선. 왼쪽의 음수 값에서는 K가 1보다 크고 생성물이 유리하다. −40에서 K는 약 1.0 × 10의 7제곱, −20에서 3.2 × 10의 3제곱, 0에서 1, +20에서 3.1 × 10의 −4제곱, +40에서 9.6 × 10의 −8제곱이다.",

    // Gibbs energy and equilibrium > figure label
    "products favoured": "생성물 유리",

    // Gibbs energy and equilibrium > figure label
    "reactants favoured": "반응물 유리",

    // Gibbs energy and equilibrium > figure label
    "ΔG / kJ mol⁻¹ at 298 K": "ΔG / kJ mol⁻¹ (298 K)",

    // Gibbs energy and equilibrium > figure label
    "each step of 5.7 kJ mol⁻¹ changes K by a factor of 10": "5.7 kJ mol⁻¹마다 K가 10배",

    // Gibbs energy and equilibrium > figcaption
    "ΔG<sup>⦵</sup> and K at 298 K, from ΔG<sup>⦵</sup> = −<i>RT</i> ln <i>K</i> with R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. The scale is exponential: every 5.7 kJ mol<sup>−1</sup> multiplies or divides K by 10. A moderate ΔG<sup>⦵</sup> of ±40 kJ mol<sup>−1</sup> already means a very one-sided equilibrium.": "298 K에서의 ΔG<sup>⦵</sup>와 K입니다. ΔG<sup>⦵</sup> = −<i>RT</i> ln <i>K</i>이고 R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>입니다. 눈금은 지수적입니다. 5.7 kJ mol<sup>−1</sup>마다 K가 10배가 되거나 10분의 1이 됩니다. ΔG<sup>⦵</sup>가 ±40 kJ mol<sup>−1</sup> 정도로 크지 않아도 평형은 이미 한쪽으로 크게 치우칩니다.",

    // Gibbs energy and equilibrium > widget > data-title attribute
    "ΔG⦵ and K converter": "ΔG⦵와 K 변환기",

    // Gibbs energy and equilibrium > widget > figcaption
    "Move ΔG<sup>⦵</sup> or the temperature, or type a value of K. The graph uses log<sub>10</sub> K, so a straight line means that equal steps in ΔG<sup>⦵</sup> multiply K by equal factors. A few kJ mol<sup>−1</sup> change K a lot.": "ΔG<sup>⦵</sup>나 온도를 움직이거나 K의 값을 입력해 보세요. 그래프는 log<sub>10</sub> K를 쓰므로 직선은 ΔG<sup>⦵</sup>가 같은 크기만큼 변할 때마다 K에 같은 배수가 곱해진다는 뜻이에요. 몇 kJ mol<sup>−1</sup>만 변해도 K는 크게 변해요.",

    // Gibbs energy and equilibrium > key idea > p
    "K depends exponentially on ΔG<sup>⦵</sup>. At 298 K, making ΔG<sup>⦵</sup> 5.7 kJ mol<sup>−1</sup> more negative makes K ten times bigger. A ΔG<sup>⦵</sup> of −40 kJ mol<sup>−1</sup> already means K ≈ 10<sup>7</sup>: the reaction goes almost to completion.": "K는 ΔG<sup>⦵</sup>에 지수적으로 의존해요. 298 K에서 ΔG<sup>⦵</sup>가 5.7 kJ mol<sup>−1</sup> 더 작아지면 K는 10배 커져요. ΔG<sup>⦵</sup>가 −40 kJ mol<sup>−1</sup>이면 이미 K ≈ 10<sup>7</sup>이고, 반응은 거의 완결까지 진행돼요.",

    // Gibbs energy and equilibrium > worked example > h3
    "K from ΔG<sup>⦵</sup>": "ΔG<sup>⦵</sup>로 K 구하기",

    // Gibbs energy and equilibrium > worked example > p
    "For <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> at 298 K, ΔG<sup>⦵</sup> = −32.77 kJ mol<sup>−1</sup>. Calculate K at 298 K.": "298 K에서 <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span>의 ΔG<sup>⦵</sup> = −32.77 kJ mol<sup>−1</sup>이에요. 298 K에서 K를 계산하시오 (calculate).",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Convert ΔG⦵ to J": "ΔG⦵를 J로 바꾸기",

    // Gibbs energy and equilibrium > worked example > p
    "R is in J K<sup>−1</sup> mol<sup>−1</sup>.": "R은 J K<sup>−1</sup> mol<sup>−1</sup> 단위예요.",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Rearrange for ln K": "ln K에 대해 정리하기",

    // Gibbs energy and equilibrium > worked example > p
    "Divide both sides by −RT.": "양변을 −RT로 나누세요.",

    // Gibbs energy and equilibrium > worked example > maths line
    "ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = −(−32 770) ÷ (8.31 × 298) = +13.23": "ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = −(−32 770) ÷ (8.31 × 298) = +13.23",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Undo the natural log": "자연로그 되돌리기",

    // Gibbs energy and equilibrium > worked example > p
    "Use the e<sup>x</sup> key, not 10<sup>x</sup>.": "10<sup>x</sup> 키가 아니라 e<sup>x</sup> 키를 쓰세요.",

    // Gibbs energy and equilibrium > worked example > p
    "K ≈ 5.6 × 10<sup>5</sup>. ΔG<sup>⦵</sup> is negative and K is much bigger than 1: at equilibrium at 298 K, products are favoured. (In industry the reaction is still run hot, because at 298 K it is far too slow.)": "K ≈ 5.6 × 10<sup>5</sup>. ΔG<sup>⦵</sup>가 음수이고 K가 1보다 훨씬 커요. 298 K의 평형에서는 생성물이 유리해요. (산업에서는 298 K에서는 반응이 너무 느리기 때문에 그래도 높은 온도에서 반응시켜요.)",

    // Gibbs energy and equilibrium > try it > p
    "An equilibrium has K = 2.5 × 10<sup>3</sup> at 298 K. Calculate ΔG<sup>⦵</sup> in kJ mol<sup>−1</sup>.": "298 K에서 어떤 평형의 K = 2.5 × 10<sup>3</sup>이에요. ΔG<sup>⦵</sup>를 kJ mol<sup>−1</sup> 단위로 계산하시오 (calculate).",

    // Gibbs energy and equilibrium > try it > li
    "K is bigger than 1, so what sign must ΔG<sup>⦵</sup> have?": "K가 1보다 크면 ΔG<sup>⦵</sup>의 부호는 무엇이어야 할까요?",

    // Gibbs energy and equilibrium > try it > li
    "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2500) in J mol<sup>−1</sup>. Then divide by 1000.": "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2500) (단위 J mol<sup>−1</sup>). 그런 다음 1000으로 나누세요.",

    // Gibbs energy and equilibrium > try it > maths line
    "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2.5 × 10<sup>3</sup>) = −8.31 × 298 × 7.824 = −19 375 J mol<sup>−1</sup>": "Δ<i>G</i><sup>⦵</sup> = −8.31 × 298 × ln(2.5 × 10<sup>3</sup>) = −8.31 × 298 × 7.824 = −19 375 J mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > try it > p
    "ΔG<sup>⦵</sup> = <strong>−19.4 kJ mol<sup>−1</sup></strong>. Negative, as expected for K &gt; 1.": "ΔG<sup>⦵</sup> = <strong>−19.4 kJ mol<sup>−1</sup></strong>. K &gt; 1이므로 예상대로 음수예요.",

    // Gibbs energy and equilibrium > h3
    "Which way will a mixture go?": "혼합물은 어느 쪽으로 갈까?",

    // Gibbs energy and equilibrium > p
    "The sign of ΔG for the actual mixture tells you the direction of the net reaction. Negative: net forward reaction (Q &lt; K). Positive: net reverse reaction (Q &gt; K). Zero: equilibrium.": "실제 혼합물의 ΔG의 부호가 알짜 반응의 방향을 알려 줘요. 음수: 알짜 정반응(Q &lt; K). 양수: 알짜 역반응(Q &gt; K). 0: 평형.",

    // Gibbs energy and equilibrium > widget > data-title attribute
    "Approaching equilibrium": "평형에 다가가기",

    // Gibbs energy and equilibrium > widget > figcaption
    "Set ΔG<sup>⦵</sup> and a starting value of Q, then press “Let it react a little” several times. Each press moves the mixture part of the way towards equilibrium. Watch ΔG get closer to zero. It never changes sign by itself.": "ΔG<sup>⦵</sup>와 Q의 처음 값을 정한 뒤 “조금 반응시키기”를 여러 번 눌러 보세요. 한 번 누를 때마다 혼합물이 평형 쪽으로 조금씩 움직여요. ΔG가 0에 가까워지는 것을 지켜보세요. 저절로 부호가 바뀌는 일은 없어요.",

    // Gibbs energy and equilibrium > worked example > h3
    "Direction of change from ΔG": "ΔG로 알아보는 변화의 방향",

    // Gibbs energy and equilibrium > worked example > p
    "For <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span> at 298 K, ΔG<sup>⦵</sup> = +4.78 kJ mol<sup>−1</sup>. A mixture has Q = 0.010. Calculate ΔG for this mixture and deduce which way the reaction goes.": "298 K에서 <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span>의 ΔG<sup>⦵</sup> = +4.78 kJ mol<sup>−1</sup>이에요. 어떤 혼합물의 Q = 0.010이에요. 이 혼합물의 ΔG를 계산하고 (calculate) 반응이 어느 쪽으로 진행하는지 추론하시오 (deduce).",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Work in J": "J 단위로 계산하기",

    // Gibbs energy and equilibrium > worked example > p
    "RT ln Q comes out in J mol<sup>−1</sup>.": "RT ln Q는 J mol<sup>−1</sup> 단위로 나와요.",

    // Gibbs energy and equilibrium > worked example > maths line
    "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × ln 0.010 = 8.31 × 298 × (−4.605) = −11 404 J mol<sup>−1</sup>": "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × ln 0.010 = 8.31 × 298 × (−4.605) = −11 404 J mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > worked example > data-title attribute
    "Add ΔG⦵": "ΔG⦵ 더하기",

    // Gibbs energy and equilibrium > worked example > p
    "Both terms must be in the same unit.": "두 항의 단위가 같아야 해요.",

    // Gibbs energy and equilibrium > worked example > p
    "The sign of ΔG for the mixture gives the direction.": "혼합물의 ΔG의 부호가 방향을 알려 줘요.",

    // Gibbs energy and equilibrium > worked example > maths line
    "Δ<i>G</i> &lt; 0: net forward reaction, more NO<sub>2</sub> forms": "Δ<i>G</i> &lt; 0: 알짜 정반응, NO<sub>2</sub>가 더 생성된다",

    // Gibbs energy and equilibrium > worked example > p
    "ΔG = −6.6 kJ mol<sup>−1</sup>. Although ΔG<sup>⦵</sup> is positive, this mixture has so little NO<sub>2</sub> that the forward reaction is spontaneous until Q reaches K = 0.145.": "ΔG = −6.6 kJ mol<sup>−1</sup>. ΔG<sup>⦵</sup>는 양수이지만 이 혼합물에는 NO<sub>2</sub>가 아주 조금밖에 없어서, Q가 K = 0.145에 이를 때까지 정반응이 자발적으로 일어나요.",

    // Gibbs energy and equilibrium > try it > p
    "A reaction has ΔG<sup>⦵</sup> = −10.0 kJ mol<sup>−1</sup> at 298 K. A mixture has Q = 50. Calculate ΔG for this mixture, in kJ mol<sup>−1</sup>.": "298 K에서 어떤 반응의 ΔG<sup>⦵</sup> = −10.0 kJ mol<sup>−1</sup>이에요. 어떤 혼합물의 Q = 50이에요. 이 혼합물의 ΔG를 kJ mol<sup>−1</sup> 단위로 계산하시오 (calculate).",

    // Gibbs energy and equilibrium > try it > li
    "Work out <i>RT</i> ln <i>Q</i> in J mol<sup>−1</sup>, then convert to kJ.": "<i>RT</i> ln <i>Q</i>를 J mol<sup>−1</sup> 단위로 구한 뒤 kJ로 바꾸세요.",

    // Gibbs energy and equilibrium > try it > li
    "Δ<i>G</i> = −10.0 + (8.31 × 298 × ln 50) ÷ 1000.": "Δ<i>G</i> = −10.0 + (8.31 × 298 × ln 50) ÷ 1000.",

    // Gibbs energy and equilibrium > try it > maths line
    "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × 3.912 = 9688 J mol<sup>−1</sup> = 9.688 kJ mol<sup>−1</sup>": "<i>RT</i> ln <i>Q</i> = 8.31 × 298 × 3.912 = 9688 J mol<sup>−1</sup> = 9.688 kJ mol<sup>−1</sup>",

    // Gibbs energy and equilibrium > try it > p
    "Still negative, so a little more forward reaction happens. It is close to zero: this mixture is almost at equilibrium (K = 57 at 298 K).": "여전히 음수이므로 정반응이 조금 더 일어나요. 0에 가까우므로 이 혼합물은 거의 평형에 있어요(298 K에서 K = 57).",

    // Gibbs energy and equilibrium > common mistake > p
    "Two slips cost most marks here. First, using ΔG<sup>⦵</sup> in kJ with R in J, which gives K ≈ 1 for every reaction. Second, using log<sub>10</sub> instead of ln. The equation uses the natural logarithm: the “ln” and “e<sup>x</sup>” keys.": "여기서는 두 가지 실수로 점수를 가장 많이 잃어요. 첫째, ΔG<sup>⦵</sup>는 kJ 단위인데 R은 J 단위로 쓰는 것으로, 그러면 모든 반응에서 K ≈ 1이 나와요. 둘째, ln 대신 log<sub>10</sub>을 쓰는 것이에요. 이 식은 자연로그를 써요. 계산기의 “ln”과 “e<sup>x</sup>” 키를 쓰세요.",

    // Gibbs energy and equilibrium > not needed for IB > p
    "You do not need to derive these equations, use activities or partial-pressure equilibrium constants (K<sub>p</sub>), or work out how K changes with temperature from an equation. Write K expressions and use Q against K as in Reactivity 2.3. The link Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> belongs to Reactivity 3.2.": "이 식들을 유도하거나, 활동도나 부분 압력 평형 상수(K<sub>p</sub>)를 쓰거나, 식으로 K가 온도에 따라 어떻게 변하는지 구할 필요는 없어요. Reactivity 2.3에서처럼 K 식을 쓰고 Q와 K를 비교해 쓰세요. Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>의 관계는 Reactivity 3.2에서 다뤄요.",

    // Gibbs energy and equilibrium > data-title attribute
    "ΔG, Q and K: quick check": "ΔG, Q, K: 빠른 확인",

    // Linking it up > h2
    "Linking it up": "연결하기",

    // Linking it up > p
    "The syllabus asks questions that connect this topic to others. Here are short answers.": "교수요목에는 이 단원을 다른 단원과 연결하는 질문이 있어요. 아래는 그 짧은 답이에요.",

    // Linking it up > h3
    "Why is the entropy of a perfect crystal at 0 K predicted to be zero? (Structure 1.1)": "0 K에서 완전한 결정의 엔트로피가 0이라고 예측하는 이유는 무엇일까요? (Structure 1.1)",

    // Linking it up > p
    "At 0 K the particles have the lowest possible energy and no motion to share it out. In a perfect crystal every particle sits in its one place in the lattice. There is only one way to arrange the particles and their energy, so nothing is dispersed and the entropy is zero. Any real substance above 0 K has positive entropy, which is why every S<sup>⦵</sup> value at 298 K is positive.": "0 K에서는 입자의 에너지가 가능한 가장 낮고, 에너지를 나눠 가질 운동도 없어요. 완전한 결정에서는 모든 입자가 격자의 자기 자리 하나에 있어요. 입자와 에너지를 배열하는 방법이 단 한 가지뿐이므로 분산된 것이 없고 엔트로피는 0이에요. 0 K보다 높은 실제 물질은 엔트로피가 양수예요. 그래서 298 K의 모든 S<sup>⦵</sup> 값이 양수예요.",

    // Linking it up > h3
    "How can electrochemical data also be used to predict the spontaneity of a reaction? (Reactivity 3.2)": "전기 화학 자료로도 반응의 자발성을 예측할 수 있는 이유는 무엇일까요? (Reactivity 3.2)",

    // Linking it up > p
    "In a voltaic cell, a reaction with a positive standard cell potential, E<sup>⦵</sup><sub>cell</sub>, is spontaneous. The two are linked by Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>: a positive E<sup>⦵</sup> gives a negative ΔG<sup>⦵</sup>. You will use this equation in Reactivity 3.2.": "볼타 전지에서 표준 전지 전위 E<sup>⦵</sup><sub>cell</sub>이 양수인 반응은 자발적이에요. 둘은 Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>로 연결돼요. E<sup>⦵</sup>가 양수이면 ΔG<sup>⦵</sup>는 음수예요. 이 식은 Reactivity 3.2에서 쓰게 돼요.",

    // Linking it up > h3
    "What is the equilibrium mixture likely to contain when ΔG is positive? (Reactivity 2.3)": "ΔG가 양수일 때 평형 혼합물에는 무엇이 들어 있을까요? (Reactivity 2.3)",

    // Linking it up > p
    "If ΔG<sup>⦵</sup> is positive, ln K is negative and K &lt; 1. The equilibrium mixture contains mostly reactants, with only a small amount of products. It is never zero products: K is never exactly 0. The more positive ΔG<sup>⦵</sup>, the smaller K and the less product there is at equilibrium.": "ΔG<sup>⦵</sup>가 양수이면 ln K는 음수이고 K &lt; 1이에요. 평형 혼합물에는 반응물이 대부분이고 생성물은 조금만 있어요. 생성물이 전혀 없는 경우는 없어요. K가 정확히 0인 일은 없기 때문이에요. ΔG<sup>⦵</sup>가 더 큰 양수일수록 K는 더 작고 평형에서 생성물은 더 적어요.",

    // Linking it up > h3
    "Why does a spontaneous reaction sometimes not happen? (Reactivity 2.2)": "자발적인 반응이 가끔 일어나지 않는 이유는 무엇일까요? (Reactivity 2.2)",

    // Linking it up > p
    "ΔG tells you whether products are favoured, not how fast they form. A reaction with a high activation energy can have a very negative ΔG<sup>⦵</sup> and still be too slow to notice, like paper burning in air or diamond turning into graphite. Heat or a catalyst can make it go at a useful rate.": "ΔG는 생성물이 유리한지를 알려 줄 뿐, 생성물이 얼마나 빨리 만들어지는지는 알려 주지 않아요. 활성화 에너지가 큰 반응은 ΔG<sup>⦵</sup>가 매우 큰 음수여도 눈에 띄지 않을 만큼 느릴 수 있어요. 공기 중의 종이나 흑연으로 변하는 다이아몬드가 그런 예예요. 열이나 촉매를 쓰면 쓸모 있는 속도로 일어나게 할 수 있어요.",

    // Exam-style practice > h2
    "Exam-style practice": "시험형 연습",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. Every question here is Additional HL. Unless a question says otherwise, use R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> and T = 298 K. You get feedback after each question, and questions you have not yet answered correctly come up first.": "기초부터 도전까지 3세트가 있어요. 이곳의 모든 문제는 AHL(HL 추가 내용)이에요. 문제에서 달리 말하지 않으면 R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>, T = 298 K를 쓰세요. 문제마다 피드백을 받을 수 있고, 아직 맞히지 못한 문제가 먼저 나와요.",

    // Exam-style practice > data-title attribute
    "1.4 Foundation: one idea at a time": "1.4 기초: 한 번에 개념 하나씩",

    // Exam-style practice > data-title attribute
    "1.4 Exam standard": "1.4 시험 수준",

    // Exam-style practice > data-title attribute
    "1.4 Challenge": "1.4 도전",

    // Exam-style practice > p
    "For enthalpy changes from formation data, go back to <a href=\"r1-2.html\">1.2 Energy cycles in reactions</a>. For equilibrium constants and Q, see <a href=\"r2-3.html\">2.3 How far? The extent of chemical change</a>.": "생성 자료로 엔탈피 변화를 구하는 방법은 <a href=\"r1-2.html\">1.2 반응에서의 에너지 순환</a>으로 돌아가서 보세요. 평형 상수와 Q는 <a href=\"r2-3.html\">2.3 얼마나 멀리? 화학 변화의 정도</a>를 보세요.",

    // widget string (assets/js/widgets-r1-4.js)
    "The graph needs chart.js. The readout below still gives every value.": "그래프를 그리려면 chart.js가 필요해요. 아래 표시값에는 모든 값이 나와 있어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "A liquid turns into a gas. Gas particles move freely through the whole container, so matter and energy are far more spread out.": "액체가 기체로 변해요. 기체 입자는 용기 전체를 자유롭게 움직이므로 물질과 에너지가 훨씬 더 널리 퍼져요.",

    // widget string (assets/js/widgets-r1-4.js)
    "A gas turns into a solid (deposition). The particles are locked in fixed positions, so they are much less dispersed.": "기체가 고체로 변해요(증착). 입자가 고정된 자리에 갇히므로 분산된 정도가 훨씬 줄어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Sublimation: a solid becomes a gas. This is the biggest single jump in entropy for a substance.": "승화: 고체가 기체가 돼요. 한 물질에서 일어나는 엔트로피 증가 중 가장 큰 변화예요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Dissolving: ions leave a fixed lattice and spread through the solution. Most solids that dissolve show an increase in entropy. No gas is involved, so the change is smaller than for boiling.": "용해: 이온이 고정된 격자에서 떨어져 나와 용액 속으로 퍼져요. 녹는 고체 대부분은 엔트로피가 증가해요. 기체가 관여하지 않으므로 끓음보다는 변화가 작아요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Precipitation is the reverse of dissolving. Ions that were spread through the solution come together into a solid lattice.": "앙금 생성은 용해의 반대예요. 용액 속에 퍼져 있던 이온이 모여 고체 격자가 돼요.",

    // widget string (assets/js/widgets-r1-4.js)
    "4 mol of gas become 2 mol of gas. Fewer gas particles means fewer ways to spread the energy, so entropy decreases.": "기체 4 mol이 기체 2 mol이 돼요. 기체 입자가 줄면 에너지를 퍼뜨릴 방법이 줄어서 엔트로피가 감소해요.",

    // widget string (assets/js/widgets-r1-4.js)
    "A solid gives a gas. Moles of gas go from 0 to 1, and that outweighs everything else.": "고체에서 기체가 생겨요. 기체의 몰수가 0에서 1로 늘고, 이것이 다른 모든 요인보다 커요.",

    // widget string (assets/js/widgets-r1-4.js)
    "A gas is made from liquids, and there are more particles on the right (3 mol against 2 mol).": "액체에서 기체가 생기고, 오른쪽에 입자가 더 많아요(2 mol에서 3 mol).",

    // widget string (assets/js/widgets-r1-4.js)
    "3 mol of gas become 2 mol of gas, so entropy decreases.": "기체 3 mol이 기체 2 mol이 되므로 엔트로피가 감소해요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Hydrogen gas is produced from a solid and a solution. Moles of gas go from 0 to 1.": "고체와 용액에서 수소 기체가 생겨요. 기체의 몰수가 0에서 1로 늘어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "2 mol of gas on each side. Every species is a gas and the number of gas particles does not change, so ΔS is small. Data give ΔS⦵ = +20 J K⁻¹ mol⁻¹, but you could not predict that sign with confidence.": "양쪽 모두 기체 2 mol이에요. 모든 물질이 기체이고 기체 입자의 수가 변하지 않으므로 ΔS는 작아요. 자료에 따르면 ΔS⦵ = +20 J K⁻¹ mol⁻¹이지만, 이 부호를 자신 있게 예측할 수는 없어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "1 mol of gas becomes 1 mol of gas. The solid carbon hardly changes the total, so ΔS is close to zero. Data give ΔS⦵ = +2.9 J K⁻¹ mol⁻¹.": "기체 1 mol이 기체 1 mol이 돼요. 고체 탄소는 전체에 거의 영향을 주지 않으므로 ΔS는 0에 가까워요. 자료에 따르면 ΔS⦵ = +2.9 J K⁻¹ mol⁻¹예요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Watch the state of the water. 3 mol of gas become 1 mol of gas plus a liquid, so entropy decreases.": "물의 상태를 보세요. 기체 3 mol이 기체 1 mol과 액체가 되므로 엔트로피가 감소해요.",

    // widget string (assets/js/widgets-r1-4.js)
    "One solid gives 2 mol of gas. A large increase in entropy.": "고체 하나에서 기체 2 mol이 생겨요. 엔트로피가 크게 증가해요.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS positive: entropy increases": "ΔS 양수: 엔트로피 증가",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS negative: entropy decreases": "ΔS 음수: 엔트로피 감소",

    // widget string (assets/js/widgets-r1-4.js)
    "Hard to predict: no change in moles of gas": "예측하기 어려움: 기체의 몰수 변화 없음",

    // widget string (assets/js/widgets-r1-4.js)
    "Your prediction": "내 예측",

    // widget string (assets/js/widgets-r1-4.js)
    "Next change": "다음 변화",

    // widget string (assets/js/widgets-r1-4.js)
    "Start again": "다시 시작",

    // widget string (assets/js/widgets-r1-4.js)
    "Change {n} of {total}": "변화 {n}/{total}",

    // widget string (assets/js/widgets-r1-4.js)
    "{s} of {n}": "{n}개 중 {s}개",

    // widget string (assets/js/widgets-r1-4.js)
    "Correct": "정답",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. Count the moles of gas on each side first: the side with more gas has more entropy.": "아쉬워요. 먼저 양쪽의 기체 몰수를 세어 보세요. 기체가 더 많은 쪽의 엔트로피가 더 커요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. No gas is involved here, so look at the states: is matter becoming more spread out (solid → solution) or less (solution → solid)?": "아쉬워요. 여기서는 기체가 관여하지 않으니 상태를 보세요. 물질이 더 퍼지고 있나요(고체 → 용액), 덜 퍼지고 있나요(용액 → 고체)?",

    // widget string (assets/js/widgets-r1-4.js)
    "Not quite. Count the moles of gas on each side. When they are equal, the change in entropy is small and its sign cannot be predicted reliably.": "아쉬워요. 양쪽의 기체 몰수를 세어 보세요. 몰수가 같으면 엔트로피 변화는 작고, 그 부호는 확실하게 예측할 수 없어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Try again": "다시 해 보기",

    // widget string (assets/js/widgets-r1-4.js)
    "All {total} changes done.": "{total}개의 변화를 모두 마쳤어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "You got {s} of {n} right first time.": "{n}개 중 {s}개를 처음에 맞혔어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "The rule that does most of the work: count the moles of gas. If they are equal, look at the states. Press Start again to have another go.": "대부분을 해결해 주는 규칙: 기체의 몰수를 세세요. 같으면 상태를 보세요. 다시 해 보려면 ‘다시 시작’을 누르세요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH negative, ΔS positive": "경우: ΔH 음수, ΔS 양수",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH positive, ΔS negative": "경우: ΔH 양수, ΔS 음수",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH negative, ΔS negative": "경우: ΔH 음수, ΔS 음수",

    // widget string (assets/js/widgets-r1-4.js)
    "Case: ΔH positive, ΔS positive": "경우: ΔH 양수, ΔS 양수",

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
    "ΔH negative, ΔS positive: spontaneous at all temperatures.": "ΔH 음수, ΔS 양수: 모든 온도에서 자발적.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH positive, ΔS negative: not spontaneous at any temperature.": "ΔH 양수, ΔS 음수: 어떤 온도에서도 자발적이지 않음.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH negative, ΔS negative: spontaneous only below {T} K.": "ΔH 음수, ΔS 음수: {T} K보다 낮을 때만 자발적.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH positive, ΔS positive: spontaneous only above {T} K.": "ΔH 양수, ΔS 양수: {T} K보다 높을 때만 자발적.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS is zero, so ΔG = ΔH at every temperature: spontaneous.": "ΔS가 0이므로 모든 온도에서 ΔG = ΔH예요: 자발적.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS is zero, so ΔG = ΔH at every temperature: not spontaneous.": "ΔS가 0이므로 모든 온도에서 ΔG = ΔH예요: 자발적이지 않음.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH and ΔS are both zero: the system is at equilibrium at every temperature.": "ΔH와 ΔS가 모두 0이에요: 계는 모든 온도에서 평형에 있어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH is zero, so the sign of ΔG is the sign of −TΔS: spontaneous at every temperature above 0 K.": "ΔH가 0이므로 ΔG의 부호는 −TΔS의 부호와 같아요: 0 K보다 높은 모든 온도에서 자발적.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH is zero and ΔS is negative: not spontaneous at any temperature above 0 K.": "ΔH가 0이고 ΔS가 음수예요: 0 K보다 높은 어떤 온도에서도 자발적이지 않음.",

    // widget string (assets/js/widgets-r1-4.js)
    "Start from": "시작 반응",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔH⦵": "ΔH⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔS⦵": "ΔS⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "Temperature, T": "온도, T",

    // widget string (assets/js/widgets-r1-4.js)
    "At equilibrium (ΔG = 0)": "평형 상태 (ΔG = 0)",

    // widget string (assets/js/widgets-r1-4.js)
    "Yes: ΔG is negative": "예: ΔG가 음수",

    // widget string (assets/js/widgets-r1-4.js)
    "No: ΔG is positive": "아니요: ΔG가 양수",

    // widget string (assets/js/widgets-r1-4.js)
    "no temperature above 0 K": "0 K보다 높은 온도에는 없음",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG⦵": "ΔG⦵",

    // widget string (assets/js/widgets-r1-4.js)
    "{T} K": "{T} K",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG < 0: spontaneous": "ΔG < 0: 자발적",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG > 0: not spontaneous": "ΔG > 0: 비자발적",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of ΔG⦵ against temperature for the chosen ΔH⦵ and ΔS⦵. The line crosses ΔG = 0 at the temperature where the reaction changes from spontaneous to non-spontaneous.": "선택한 ΔH⦵와 ΔS⦵에 대한 온도-ΔG⦵ 그래프. 직선이 ΔG = 0과 만나는 온도에서 반응은 자발적에서 비자발적으로 바뀐다.",

    // widget string (assets/js/widgets-r1-4.js)
    "Temperature / K": "온도 / K",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG⦵ / kJ mol⁻¹": "ΔG⦵ / kJ mol⁻¹",

    // widget string (assets/js/widgets-r1-4.js)
    "Or type a value of K": "또는 K 값을 입력",

    // widget string (assets/js/widgets-r1-4.js)
    "Find ΔG⦵ from K": "K로 ΔG⦵ 구하기",

    // widget string (assets/js/widgets-r1-4.js)
    "Type a positive number for K, for example 2.5e3 or 4.0 × 10^-5. K is never zero or negative.": "K에 양수를 입력하세요. 예: 2.5e3 또는 4.0 × 10^-5. K는 0이나 음수가 될 수 없어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "For K = {K} at {T} K, ΔG⦵ = {G} kJ mol⁻¹. That is off the scale of this slider (±{max} kJ mol⁻¹), so the graph shows the nearest end.": "{T} K에서 K = {K}이면 ΔG⦵ = {G} kJ mol⁻¹이에요. 이 슬라이더의 범위(±{max} kJ mol⁻¹)를 벗어나므로 그래프에는 가장 가까운 끝값이 표시돼요.",

    // widget string (assets/js/widgets-r1-4.js)
    "K = 1: about equal amounts of reactants and products": "K = 1: 반응물과 생성물이 거의 같은 양",

    // widget string (assets/js/widgets-r1-4.js)
    "K > 1: products favoured": "K > 1: 생성물 유리",

    // widget string (assets/js/widgets-r1-4.js)
    "K < 1: reactants favoured": "K < 1: 반응물 유리",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of log10 K against ΔG⦵ at the chosen temperature. It is a straight line: each step of the same size in ΔG⦵ multiplies K by the same factor.": "선택한 온도에서 ΔG⦵에 대한 log10 K 그래프. 직선이다. ΔG⦵가 같은 크기만큼 변할 때마다 K에 같은 배수가 곱해진다.",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ K": "log₁₀ K",

    // widget string (assets/js/widgets-r1-4.js)
    "K = {K}": "K = {K}",

    // widget string (assets/js/widgets-r1-4.js)
    "K > 1: products": "K > 1: 생성물",

    // widget string (assets/js/widgets-r1-4.js)
    "K < 1: reactants": "K < 1: 반응물",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ Q (starting mixture)": "log₁₀ Q (처음 혼합물)",

    // widget string (assets/js/widgets-r1-4.js)
    "Let it react a little": "조금 반응시키기",

    // widget string (assets/js/widgets-r1-4.js)
    "Q = K and ΔG = 0: the mixture is at equilibrium. No further net change.": "Q = K이고 ΔG = 0이에요: 혼합물은 평형에 있어요. 더 이상 알짜 변화가 없어요.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG is negative (Q < K): net forward reaction. Products form, Q rises and ΔG becomes less negative.": "ΔG가 음수예요(Q < K): 알짜 정반응. 생성물이 생기고 Q가 커지며 ΔG는 덜 음수가 돼요.",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG is positive (Q > K): net reverse reaction. Reactants form, Q falls and ΔG becomes less positive.": "ΔG가 양수예요(Q > K): 알짜 역반응. 반응물이 생기고 Q가 작아지며 ΔG는 덜 양수가 돼요.",

    // widget string (assets/js/widgets-r1-4.js)
    "Q = K": "Q = K",

    // widget string (assets/js/widgets-r1-4.js)
    "Graph of ΔG against log10 Q. ΔG rises in a straight line as Q increases and is zero where Q equals K.": "log10 Q에 대한 ΔG 그래프. Q가 커지면 ΔG는 직선으로 증가하고, Q가 K와 같은 곳에서 0이다.",

    // widget string (assets/js/widgets-r1-4.js)
    "log₁₀ Q": "log₁₀ Q",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG < 0: forward": "ΔG < 0: 정반응",

    // widget string (assets/js/widgets-r1-4.js)
    "ΔG > 0: reverse": "ΔG > 0: 역반응",

  }
});
