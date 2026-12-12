/* r1-1 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r1-1', {
  questions: {

    // ── r1-1-q001 · mcq · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q001": {
      // EN: <p>Which statement about heat and temperature is correct?</p>
      stem: "<p>열과 온도에 대한 설명으로 옳은 것은?</p>",
      options: [
        // EN: Heat and temperature are both measured in joules.
        "열과 온도는 둘 다 줄(J) 단위로 나타낸다.",
        // EN: A large mass of water at 30 °C has a higher temperature than a small mass of water at 30 °C, because it holds more energy.
        "30 °C의 물이 많이 있으면 30 °C의 물이 적게 있을 때보다 에너지를 더 많이 가지고 있으므로 온도가 더 높다.",
        // EN: Temperature is the total kinetic energy of all the particles in a sample.
        "온도는 시료 속 모든 입자의 운동 에너지의 총합이다.",
        // EN: Heat is energy transferred because of a temperature difference; temperature is a measure of the average kinetic energy of the particles.
        "열은 온도 차이 때문에 이동하는 에너지이고, 온도는 입자의 평균 운동 에너지를 나타내는 양이다.",
      ],
      hints: [
        // EN: One of the two quantities depends on how much substance there is. The other does not.
        "두 양 중 하나는 물질의 양에 따라 달라져요. 다른 하나는 그렇지 않아요.",
        // EN: Which one does a thermometer read?
        "온도계가 읽는 것은 어느 쪽일까요?",
      ],
      // EN: <p>Heat is energy that flows because of a temperature difference (unit J). Temperature measures the average kinetic energy of the particles (unit K or °C) and does not depend on the amount of substance.</p>
      solution: "<p>열은 온도 차이 때문에 흐르는 에너지예요(단위 J). 온도는 입자의 평균 운동 에너지를 나타내는 양이고(단위 K 또는 °C) 물질의 양에는 의존하지 않아요.</p>",
      misconception: {
        // EN (option A): Heat is energy, so it is in joules. Temperature is measured in kelvin or degrees Celsius.
        "0": "열은 에너지이므로 줄(J)로 나타내지만, 온도는 켈빈이나 섭씨도로 나타내요.",
        // EN (option B): Both samples are at 30 °C, so they have the same temperature. The large one holds more energy in total, but temperature depends on the <em>average</em> kinetic energy, not the total.
        "1": "두 시료는 모두 30 °C이므로 온도가 같아요. 양이 많은 쪽이 에너지를 총량으로는 더 많이 가지고 있지만, 온도는 총량이 아니라 <em>평균</em> 운동 에너지에 따라 정해져요.",
        // EN (option C): If temperature were the total, a bath would be “hotter” than a cup of boiling water. Temperature measures the <em>average</em> kinetic energy per particle.
        "2": "온도가 총합이라면 욕조의 물이 끓는 물 한 컵보다 “더 뜨거울” 거예요. 온도는 입자 하나당 <em>평균</em> 운동 에너지를 나타내요.",
      },
    },

    // ── r1-1-q002 · mcq · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q002": {
      // EN: <p>Sodium hydroxide solution is neutralized by hydrochloric acid in a polystyrene cup. A thermometer in the cup shows a rise in temperature.</p><p>What is the <strong>system</strong> in this experiment?</p>
      stem: "<p>수산화 나트륨 용액을 염산으로 중화하는 반응을 폴리스타이렌 컵에서 해요. 컵 속의 온도계는 온도가 올라가는 것을 보여 줘요.</p><p>이 실험에서 <strong>계</strong>는 무엇일까요?</p>",
      options: [
        // EN: The thermometer, because it measures the change
        "온도계. 변화를 측정하기 때문이다.",
        // EN: The reacting substances: the acid and the alkali
        "반응하는 물질인 산과 염기",
        // EN: The water and the cup, because their temperature changes
        "물과 컵. 온도가 변하기 때문이다.",
        // EN: The whole laboratory, because energy is conserved
        "실험실 전체. 에너지가 보존되기 때문이다.",
      ],
      hints: [
        // EN: The system is what you are studying. The surroundings are everything else.
        "계는 연구 대상이에요. 주위는 그 밖의 모든 것이에요.",
      ],
      // EN: <p>The system is the reacting chemicals. The water they are dissolved in, the cup, the thermometer and the air are the surroundings. The thermometer shows that energy left the system and entered the surroundings.</p>
      solution: "<p>계는 반응하는 물질이에요. 물질이 녹아 있는 물, 컵, 온도계, 공기는 주위예요. 온도계는 에너지가 계에서 나와 주위로 들어갔음을 보여 줘요.</p>",
      misconception: {
        // EN (option A): The thermometer is part of the surroundings. It measures the surroundings, not the system.
        "0": "온도계는 주위의 일부예요. 온도계가 재는 것은 계가 아니라 주위예요.",
        // EN (option C): The water and the cup warm up because energy is transferred <em>to</em> them. That makes them the surroundings.
        "2": "물과 컵의 온도가 올라가는 것은 에너지가 그들 <em>쪽으로</em> 이동하기 때문이에요. 그래서 이들은 주위예요.",
        // EN (option D): Energy is conserved in the system and surroundings together, but the system is only the part you are studying: the reaction.
        "3": "에너지는 계와 주위를 합친 전체에서 보존되지만, 계는 연구 대상인 부분, 즉 반응일 뿐이에요.",
      },
    },

    // ── r1-1-q003 · multi · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q003": {
      // EN: <p>Sample X is 100 g of water and sample Y is 400 g of water, both at 20 °C. Each sample is given exactly 2.0 kJ of heat.</p><p>Select <strong>all</strong> the correct statements.</p>
      stem: "<p>시료 X는 물 100 g, 시료 Y는 물 400 g이고, 둘 다 20 °C예요. 각 시료에 정확히 2.0 kJ의 열을 줘요.</p><p>옳은 설명을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: Both samples received the same amount of heat.
        "두 시료가 받은 열의 양은 같다.",
        // EN: X has a larger temperature rise than Y.
        "X의 온도 상승이 Y보다 크다.",
        // EN: Both samples end at the same temperature, because they received the same heat.
        "같은 열을 받았으므로 두 시료의 나중 온도는 같다.",
        // EN: The average kinetic energy of the particles increases more in X than in Y.
        "입자의 평균 운동 에너지는 Y보다 X에서 더 많이 증가한다.",
      ],
      hints: [
        // EN: The heat is the same. The number of particles sharing it is not.
        "열은 같아요. 그 열을 나눠 갖는 입자의 수는 달라요.",
        // EN: Temperature follows the average kinetic energy per particle.
        "온도는 입자 하나당 평균 운동 에너지를 따라가요.",
      ],
      // EN: <p>Both received 2.0 kJ. X has a quarter of the mass, so its temperature rise is four times larger: 2000 ÷ (100 × 4.18) = 4.8 K for X and 2000 ÷ (400 × 4.18) = 1.2 K for Y. The larger temperature rise means the average kinetic energy of the particles in X rose more.</p>
      solution: "<p>두 시료 모두 2.0 kJ을 받았어요. X는 질량이 4분의 1이므로 온도 상승이 4배 커요. X는 2000 ÷ (100 × 4.18) = 4.8 K, Y는 2000 ÷ (400 × 4.18) = 1.2 K예요. 온도 상승이 클수록 입자의 평균 운동 에너지가 더 많이 증가했다는 뜻이에요.</p>",
      misconception: {
        // EN (option C): The same heat is shared among four times as many particles in Y, so Y warms by only a quarter as much. Equal heat does not mean equal temperature.
        "2": "Y에서는 같은 열을 4배 많은 입자가 나눠 가지므로 온도가 4분의 1만큼만 올라가요. 열이 같다고 온도가 같아지는 것은 아니에요.",
      },
    },

    // ── r1-1-q004 · mcq · exam · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q004": {
      // EN: <p>Which statement is true for <strong>any</strong> chemical reaction carried out in an insulated, closed container?</p>
      stem: "<p>단열된 밀폐 용기에서 일어나는 <strong>모든</strong> 화학 반응에 대해 옳은 설명은?</p>",
      options: [
        // EN: Energy is created when bonds form.
        "결합이 형성될 때 에너지가 만들어진다.",
        // EN: The total energy of the system and surroundings decreases in an exothermic reaction.
        "발열 반응에서 계와 주위의 에너지 총합이 감소한다.",
        // EN: The energy lost by the system equals the energy gained by the surroundings.
        "계가 잃은 에너지는 주위가 얻은 에너지와 같다.",
        // EN: Energy can only move from the surroundings to the system.
        "에너지는 주위에서 계로만 이동할 수 있다.",
      ],
      hints: [
        // EN: Think about the law of conservation of energy.
        "에너지 보존 법칙을 떠올려 보세요.",
      ],
      // EN: <p>Energy is conserved. Whatever energy leaves the system enters the surroundings (exothermic), or whatever leaves the surroundings enters the system (endothermic). The total energy does not change.</p>
      solution: "<p>에너지는 보존돼요. 계에서 나온 에너지는 주위로 들어가고(발열), 주위에서 나온 에너지는 계로 들어가요(흡열). 전체 에너지는 변하지 않아요.</p>",
      misconception: {
        // EN (option A): Energy is never created or destroyed. Forming bonds releases energy that was already stored in the system.
        "0": "에너지는 만들어지거나 없어지지 않아요. 결합이 형성될 때 방출되는 것은 계 안에 이미 저장돼 있던 에너지예요.",
        // EN (option B): The system loses energy in an exothermic reaction, but the surroundings gain exactly that amount. The total stays the same.
        "1": "발열 반응에서 계는 에너지를 잃지만, 주위가 정확히 그만큼 얻어요. 총합은 그대로예요.",
        // EN (option D): That describes only endothermic reactions. In exothermic reactions energy moves the other way.
        "3": "이것은 흡열 반응에만 해당해요. 발열 반응에서는 에너지가 반대 방향으로 이동해요.",
      },
    },

    // ── r1-1-q005 · short · exam · SL · Reactivity 1.1.1 · 2 marks
    "r1-1-q005": {
      // EN: <p>A spark from a sparkler is at a temperature of over 1000 °C, yet a spark landing on your hand rarely burns it. A cup of water at 70 °C spilled on your hand can cause a serious burn.</p><p>Explain this difference in terms of heat and temperature.</p>
      stem: "<p>불꽃놀이용 스파클러의 불똥은 온도가 1000 °C가 넘지만, 손에 떨어져도 화상을 거의 입지 않아요. 반면 70 °C의 물 한 컵을 손에 쏟으면 심한 화상을 입을 수 있어요.</p><p>이 차이를 열과 온도로 설명하시오 (explain).</p>",
      hints: [
        // EN: Which quantity burns you: the temperature of the object, or the energy it transfers to your skin?
        "화상을 입히는 것은 물체의 온도일까요, 피부에 전달하는 에너지일까요?",
        // EN: Think about how much substance there is in each case.
        "각각의 경우에 물질이 얼마나 있는지 생각해 보세요.",
      ],
      // EN: <p>Temperature tells you the average kinetic energy of the particles. Heat is the energy actually transferred, and it depends on the mass as well as the temperature change (<i>Q</i> = <i>mc</i>Δ<i>T</i>). A tiny spark has few particles, so it transfers little heat. A cupful of water transfers much more.</p>
      solution: "<p>온도는 입자의 평균 운동 에너지를 알려 줘요. 열은 실제로 이동하는 에너지이고, 온도 변화뿐 아니라 질량에도 의존해요(<i>Q</i> = <i>mc</i>Δ<i>T</i>). 작은 불똥은 입자가 적어서 열을 조금만 전달해요. 물 한 컵은 훨씬 많은 열을 전달해요.</p>",
      // EN: <p>The spark is at a very high temperature, so its particles have a high average kinetic energy, but its mass is tiny, so it holds little energy and transfers very little heat to the skin. The water is at a lower temperature but has a much larger mass, so it transfers far more heat as it cools.</p>
      answer: "<p>불똥은 온도가 매우 높으므로 입자의 평균 운동 에너지가 크지만, 질량이 아주 작아서 가진 에너지가 적고 피부에 전달하는 열도 아주 적다. 물은 온도는 더 낮지만 질량이 훨씬 크므로, 식으면서 훨씬 많은 열을 전달한다.</p>",
      markscheme: [
        // EN: High temperature of the spark means a high average kinetic energy of its particles, BUT its mass is very small, so the heat transferred is small.
        "불똥은 온도가 높으므로 입자의 평균 운동 에너지가 크다. 그러나 질량이 매우 작아서 전달되는 열이 적다.",
        // EN: The water has a much larger mass, so much more heat (energy) is transferred to the skin, even though its temperature is lower. (Accept reference to Q = mcΔT: Q depends on mass as well as on ΔT.)
        "물은 질량이 훨씬 크므로, 온도는 더 낮더라도 피부에 훨씬 많은 열(에너지)이 전달된다. (Q = mcΔT를 언급하면 인정: Q는 ΔT뿐 아니라 질량에도 의존한다.)",
      ],
    },

    // ── r1-1-q006 · mcq · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q006": {
      // EN: <p>When solid ammonium chloride dissolves in water, the temperature of the water falls.</p><p>Which row describes this process?</p>
      stem: "<p>고체 염화 암모늄이 물에 녹으면 물의 온도가 내려가요.</p><p>이 과정을 옳게 나타낸 것은?</p>",
      options: [
        // EN: exothermic; Δ<i>H</i> negative, because the water loses heat
        "발열, Δ<i>H</i>는 음수. 물이 열을 잃기 때문이다.",
        // EN: endothermic; Δ<i>H</i> negative
        "흡열, Δ<i>H</i>는 음수",
        // EN: endothermic; Δ<i>H</i> positive
        "흡열, Δ<i>H</i>는 양수",
        // EN: exothermic; Δ<i>H</i> positive
        "발열, Δ<i>H</i>는 양수",
      ],
      hints: [
        // EN: The thermometer is in the surroundings. If they get colder, which way did energy move?
        "온도계는 주위에 있어요. 주위가 차가워졌다면 에너지는 어느 쪽으로 이동했을까요?",
      ],
      // EN: <p>The temperature of the surroundings falls, so energy moved from the surroundings into the system. The process is endothermic and Δ<i>H</i> is positive.</p>
      solution: "<p>주위의 온도가 내려갔으므로 에너지가 주위에서 계로 이동했어요. 이 과정은 흡열이고 Δ<i>H</i>는 양수예요.</p>",
      misconception: {
        // EN (option A): The water (the surroundings) loses heat, but it loses it <em>to</em> the system. The system gains energy, so the process is endothermic.
        "0": "물(주위)이 열을 잃는 것은 맞지만, 계 <em>쪽으로</em> 잃는 거예요. 계가 에너지를 얻으므로 이 과정은 흡열이에요.",
        // EN (option B): Endothermic is right, but the system gains energy, so its enthalpy change is positive.
        "1": "흡열이라는 것은 맞지만, 계가 에너지를 얻으므로 엔탈피 변화는 양수예요.",
        // EN (option D): A fall in temperature of the surroundings means energy went into the system: endothermic. And exothermic changes always have a negative ΔH.
        "3": "주위의 온도가 내려가면 에너지가 계로 들어간 것이므로 흡열이에요. 그리고 발열 변화의 ΔH는 항상 음수예요.",
      },
    },

    // ── r1-1-q007 · multi · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q007": {
      // EN: <p>Select <strong>all</strong> the processes that are exothermic.</p>
      stem: "<p>발열인 과정을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: Combustion of methane
        "methane의 연소",
        // EN: Water freezing to ice
        "물이 얼어 얼음이 되는 것",
        // EN: Ethanol evaporating from your skin
        "피부에서 ethanol이 증발하는 것",
        // EN: Thermal decomposition of calcium carbonate
        "탄산 칼슘의 열분해",
        // EN: Neutralization of nitric acid by sodium hydroxide
        "질산을 수산화 나트륨으로 중화하는 것",
      ],
      hints: [
        // EN: Physical changes count too. Particles coming closer together release energy.
        "물리 변화도 해당돼요. 입자가 서로 가까워질 때 에너지가 방출돼요.",
        // EN: A reaction that only keeps going while you heat it is taking energy in.
        "가열하는 동안에만 계속되는 반응은 에너지를 흡수하고 있는 거예요.",
      ],
      // EN: <p>Exothermic: combustion, freezing (particles come together and release energy) and neutralization. Endothermic: evaporation and thermal decomposition, which both need energy to be supplied.</p>
      solution: "<p>발열: 연소, 응고(입자가 모이면서 에너지를 방출), 중화. 흡열: 증발과 열분해로, 둘 다 에너지를 공급해야 해요.</p>",
      misconception: {
        // EN (option C): Evaporation needs energy to separate the molecules. It takes that energy from your skin, which is why it feels cold: endothermic.
        "2": "증발에는 분자를 떼어 놓을 에너지가 필요해요. 그 에너지를 피부에서 가져가기 때문에 차갑게 느껴지는 거예요. 즉 흡열이에요.",
        // EN (option D): Calcium carbonate only decomposes while it is strongly heated. It needs a continuous supply of energy: endothermic.
        "3": "탄산 칼슘은 강하게 가열하는 동안에만 분해돼요. 에너지를 계속 공급해야 하므로 흡열이에요.",
      },
    },

    // ── r1-1-q008 · mcq · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q008": {
      // EN: <p>Magnesium ribbon is added to dilute hydrochloric acid in a test tube. The tube feels warm.</p><p>Which statement is correct?</p>
      stem: "<p>시험관 속 묽은 염산에 마그네슘 리본을 넣었더니 시험관이 따뜻해졌어요.</p><p>옳은 설명은?</p>",
      options: [
        // EN: Energy is transferred from the surroundings to the system, and Δ<i>H</i> is positive.
        "에너지가 주위에서 계로 이동하고, Δ<i>H</i>는 양수이다.",
        // EN: Energy is transferred from the system to the surroundings, and Δ<i>H</i> is positive.
        "에너지가 계에서 주위로 이동하고, Δ<i>H</i>는 양수이다.",
        // EN: No energy is transferred; the tube is warm because gas is produced.
        "에너지 이동은 없다. 기체가 생성되기 때문에 시험관이 따뜻한 것이다.",
        // EN: Energy is transferred from the system to the surroundings, and Δ<i>H</i> is negative.
        "에너지가 계에서 주위로 이동하고, Δ<i>H</i>는 음수이다.",
      ],
      hints: [
        // EN: The tube and your hand are the surroundings. They gained energy.
        "시험관과 손은 주위예요. 이들이 에너지를 얻었어요.",
      ],
      // EN: <p>The surroundings warm up, so energy moved from the system to the surroundings. The reaction is exothermic and Δ<i>H</i> is negative.</p>
      solution: "<p>주위의 온도가 올라갔으므로 에너지가 계에서 주위로 이동했어요. 이 반응은 발열이고 Δ<i>H</i>는 음수예요.</p>",
      misconception: {
        // EN (option A): That would make the tube feel cold. A warm tube means the surroundings gained energy.
        "0": "그렇다면 시험관이 차갑게 느껴져야 해요. 시험관이 따뜻하다는 것은 주위가 에너지를 얻었다는 뜻이에요.",
        // EN (option B): The direction is right, but the system lost energy, so its enthalpy change is negative.
        "1": "방향은 맞지만, 계가 에너지를 잃었으므로 엔탈피 변화는 음수예요.",
        // EN (option C): Making a gas does not warm anything by itself. The warmth is energy released by the reaction.
        "2": "기체가 생성되는 것만으로는 아무것도 따뜻해지지 않아요. 따뜻해진 것은 반응이 방출한 에너지 때문이에요.",
      },
    },

    // ── r1-1-q009 · short · exam · SL · Reactivity 1.1.2 · 2 marks
    "r1-1-q009": {
      // EN: <p>A student writes: “An instant cold pack is endothermic, so it gives out cold to your skin.”</p><p>Explain what really happens, in terms of energy transfer between the system and the surroundings.</p>
      stem: "<p>한 학생이 이렇게 써요. “즉석 냉찜질 팩은 흡열이므로 피부에 냉기를 내보낸다.”</p><p>실제로 일어나는 일을 계와 주위 사이의 에너지 이동으로 설명하시오 (explain).</p>",
      hints: [
        // EN: Heat always flows from hotter to colder. Which is hotter, your skin or the pack?
        "열은 항상 뜨거운 쪽에서 차가운 쪽으로 흘러요. 피부와 팩 중 어느 쪽이 더 뜨거울까요?",
      ],
      // EN: <p>In an endothermic process energy is transferred from the surroundings to the system. Your skin is part of the surroundings, so it loses energy to the pack and its temperature drops. That is what “feels cold” means.</p>
      solution: "<p>흡열 과정에서는 에너지가 주위에서 계로 이동해요. 피부는 주위의 일부이므로 팩에 에너지를 잃고 온도가 내려가요. 이것이 “차갑게 느껴진다”는 말의 뜻이에요.</p>",
      // EN: <p>The dissolving in the pack is endothermic: the system absorbs energy from its surroundings, which include your skin. Your skin loses energy (heat flows from the skin into the pack), so its temperature falls. “Cold” is not transferred; energy is transferred the other way.</p>
      answer: "<p>팩 속의 용해는 흡열이다. 계가 피부를 포함한 주위에서 에너지를 흡수한다. 피부는 에너지를 잃고(열이 피부에서 팩으로 흐른다) 온도가 내려간다. “냉기”가 이동하는 것이 아니라 에너지가 반대 방향으로 이동하는 것이다.</p>",
      markscheme: [
        // EN: The system (the reaction or dissolving in the pack) absorbs energy / heat from the surroundings.
        "계(팩 속의 반응 또는 용해)가 주위에서 에너지/열을 흡수한다.",
        // EN: Energy (heat) flows from the skin to the pack, so the temperature of the skin (surroundings) decreases. (Do not accept “cold is transferred”.)
        "에너지(열)가 피부에서 팩으로 흐르므로 피부(주위)의 온도가 내려간다. (“냉기가 이동한다”는 인정하지 않음.)",
      ],
    },

    // ── r1-1-q010 · mcq · exam · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q010": {
      // EN: <p>Barium hydroxide crystals are mixed with solid ammonium chloride in a beaker standing on a wet wooden block. After a minute, the water under the beaker freezes.</p><p>Which statement explains this observation?</p>
      stem: "<p>젖은 나무판 위에 놓인 비커에서 수산화 바륨 결정을 고체 염화 암모늄과 섞어요. 1분 뒤 비커 아래의 물이 얼어요.</p><p>이 관찰을 설명하는 것은?</p>",
      options: [
        // EN: The reaction releases energy, which turns the water into ice.
        "반응이 에너지를 방출하고, 그 에너지가 물을 얼음으로 바꾼다.",
        // EN: The products are more stable than the reactants, so the surroundings cool.
        "생성물이 반응물보다 더 안정하므로 주위가 차가워진다.",
        // EN: The reaction absorbs energy from its surroundings, including the water, so the water cools until it freezes.
        "반응이 물을 포함한 주위에서 에너지를 흡수하므로 물이 식어서 언다.",
        // EN: The reaction gives out cold, which passes through the glass into the water.
        "반응이 냉기를 내보내고, 그 냉기가 유리를 통과해 물로 간다.",
      ],
      hints: [
        // EN: For water to freeze, it must lose energy. Where does that energy go?
        "물이 얼려면 에너지를 잃어야 해요. 그 에너지는 어디로 갈까요?",
      ],
      // EN: <p>The reaction is strongly endothermic. It takes energy from its surroundings: the beaker and the water underneath. The water loses so much energy that it freezes.</p>
      solution: "<p>이 반응은 강한 흡열 반응이에요. 주위인 비커와 그 아래의 물에서 에너지를 가져가요. 물이 에너지를 아주 많이 잃어서 얼어요.</p>",
      misconception: {
        // EN (option A): Water freezes when it <em>loses</em> energy. A reaction that released energy would warm the water.
        "0": "물은 에너지를 <em>잃을</em> 때 얼어요. 에너지를 방출하는 반응이라면 물이 따뜻해졌을 거예요.",
        // EN (option B): If the products were more stable (lower in energy), energy would be released and the surroundings would warm.
        "1": "생성물이 더 안정하다면(에너지가 더 낮다면) 에너지가 방출되어 주위가 따뜻해졌을 거예요.",
        // EN (option D): Cold is not a form of energy that moves. Energy moves from the warmer water into the reaction.
        "3": "냉기는 이동하는 에너지의 한 형태가 아니에요. 에너지는 더 따뜻한 물에서 반응 쪽으로 이동해요.",
      },
    },

    // ── r1-1-q011 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q011": {
      // EN: <p>Which description matches the energy profile of an <strong>exothermic</strong> reaction?</p>
      stem: "<p><strong>발열</strong> 반응의 에너지 도표를 옳게 설명한 것은?</p>",
      options: [
        // EN: Products drawn above the reactants; Δ<i>H</i> arrow pointing up.
        "생성물이 반응물보다 위에 그려지고, Δ<i>H</i> 화살표가 위를 가리킨다.",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow pointing down from the reactant level to the product level.
        "생성물이 반응물보다 아래에 그려지고, Δ<i>H</i> 화살표가 반응물 준위에서 생성물 준위로 아래를 가리킨다.",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow drawn from the top of the hump down to the products.
        "생성물이 반응물보다 아래에 그려지고, Δ<i>H</i> 화살표가 봉우리 꼭대기에서 생성물까지 아래로 그려진다.",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow pointing up from the products to the reactants.
        "생성물이 반응물보다 아래에 그려지고, Δ<i>H</i> 화살표가 생성물에서 반응물 쪽으로 위를 가리킨다.",
      ],
      hints: [
        // EN: In an exothermic reaction energy is released. Do the products end up with more or less energy?
        "발열 반응에서는 에너지가 방출돼요. 생성물의 에너지는 더 많아질까요, 더 적어질까요?",
      ],
      // EN: <p>Exothermic: the products are lower in energy than the reactants. The Δ<i>H</i> arrow starts at the reactant level and points down to the product level, and Δ<i>H</i> is negative.</p>
      solution: "<p>발열 반응에서는 생성물의 에너지가 반응물보다 낮아요. Δ<i>H</i> 화살표는 반응물 준위에서 시작해 생성물 준위로 아래를 향하고, Δ<i>H</i>는 음수예요.</p>",
      misconception: {
        // EN (option A): That is an endothermic profile: the products have more energy than the reactants.
        "0": "이것은 흡열 반응의 도표예요. 생성물이 반응물보다 에너지가 더 높아요.",
        // EN (option C): The levels are right, but Δ<i>H</i> compares reactants with products only. An arrow from the top of the hump is a different quantity.
        "2": "준위는 맞지만, Δ<i>H</i>는 반응물과 생성물만 비교해요. 봉우리 꼭대기에서 그리는 화살표는 다른 양을 나타내요.",
        // EN (option D): The levels are right, but Δ<i>H</i> always goes <em>from</em> reactants <em>to</em> products, so the arrow points down here.
        "3": "준위는 맞지만, Δ<i>H</i>는 항상 반응물<em>에서</em> 생성물<em>로</em> 향하므로 여기서는 화살표가 아래를 가리켜요.",
      },
    },

    // ── r1-1-q012 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q012": {
      // EN: <p>Which pair of axis labels is correct for an energy profile?</p>
      stem: "<p>에너지 도표의 축 이름을 옳게 짝지은 것은?</p>",
      options: [
        // EN: y-axis: temperature; x-axis: time
        "y축: 온도, x축: 시간",
        // EN: y-axis: potential energy; x-axis: reaction coordinate
        "y축: 퍼텐셜 에너지, x축: 반응 좌표",
        // EN: y-axis: potential energy; x-axis: time
        "y축: 퍼텐셜 에너지, x축: 시간",
        // EN: y-axis: Δ<i>H</i>; x-axis: temperature
        "y축: Δ<i>H</i>, x축: 온도",
      ],
      hints: [
        // EN: The profile compares the stored energy of reactants and products as the reaction proceeds.
        "이 도표는 반응이 진행됨에 따라 반응물과 생성물이 저장한 에너지를 비교해요.",
      ],
      // EN: <p>Potential energy (or enthalpy) on the y-axis and reaction coordinate (progress of reaction) on the x-axis.</p>
      solution: "<p>y축은 퍼텐셜 에너지(또는 엔탈피), x축은 반응 좌표(반응의 진행 정도)예요.</p>",
      misconception: {
        // EN (option A): Those are the axes of a temperature–time graph from a calorimetry experiment, not an energy profile.
        "0": "이것은 열량 측정 실험의 온도–시간 그래프의 축이에요. 에너지 도표의 축이 아니에요.",
        // EN (option C): The x-axis shows the progress from reactants to products, not time. A reaction does not move along the profile at a steady pace.
        "2": "x축은 반응물에서 생성물로 진행되는 정도를 나타내지 시간이 아니에요. 반응은 도표를 따라 일정한 속도로 움직이지 않아요.",
        // EN (option D): Δ<i>H</i> is shown as an arrow <em>on</em> the profile, not as an axis.
        "3": "Δ<i>H</i>는 도표 <em>위의</em> 화살표로 나타내지 축이 아니에요.",
      },
    },

    // ── r1-1-q013 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q013": {
      // EN: <p>For the reaction A → B, Δ<i>H</i> = +45 <span class="unit">kJ mol-1</span>.</p><p>Which statement is correct?</p>
      stem: "<p>반응 A → B의 Δ<i>H</i> = +45 <span class=\"unit\">kJ mol-1</span>이에요.</p><p>옳은 설명은?</p>",
      options: [
        // EN: B is more stable than A, because Δ<i>H</i> is positive.
        "Δ<i>H</i>가 양수이므로 B가 A보다 더 안정하다.",
        // EN: A is more stable than B, because A is lower in energy.
        "A의 에너지가 더 낮으므로 A가 B보다 더 안정하다.",
        // EN: A and B are equally stable, because energy is conserved.
        "에너지가 보존되므로 A와 B의 안정성은 같다.",
        // EN: The stability cannot be compared without the activation energy.
        "활성화 에너지를 모르면 안정성을 비교할 수 없다.",
      ],
      hints: [
        // EN: Positive Δ<i>H</i>: are the products above or below the reactants on a profile?
        "Δ<i>H</i>가 양수이면, 에너지 도표에서 생성물은 반응물보다 위에 있을까요, 아래에 있을까요?",
      ],
      // EN: <p>Δ<i>H</i> is positive, so B is 45 kJ mol<sup>−1</sup> higher in energy than A. The lower-energy substance, A, is more stable.</p>
      solution: "<p>Δ<i>H</i>가 양수이므로 B는 A보다 에너지가 45 kJ mol<sup>−1</sup> 높아요. 에너지가 더 낮은 물질인 A가 더 안정해요.</p>",
      misconception: {
        // EN (option A): A positive Δ<i>H</i> means B has <em>more</em> energy than A. Higher energy means less stable.
        "0": "Δ<i>H</i>가 양수라는 것은 B가 A보다 에너지를 <em>더 많이</em> 가진다는 뜻이에요. 에너지가 높을수록 덜 안정해요.",
        // EN (option C): Energy is conserved overall, but 45 kJ mol<sup>−1</sup> moves from the surroundings into the system, so B ends up higher in energy than A.
        "2": "전체적으로는 에너지가 보존되지만, 45 kJ mol<sup>−1</sup>이 주위에서 계로 이동하므로 B는 A보다 에너지가 높아져요.",
        // EN (option D): Relative stability depends only on the energy of A compared with B. The activation energy affects how fast the reaction goes.
        "3": "상대적 안정성은 A와 B의 에너지를 비교하는 것만으로 정해져요. 활성화 에너지는 반응이 얼마나 빠른지에 영향을 줘요.",
      },
    },

    // ── r1-1-q014 · mcq · exam · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q014": {
      // EN: <p>For C(graphite) → C(diamond), Δ<i>H</i> = +1.9 <span class="unit">kJ mol-1</span>.</p><p>Which statement is correct?</p>
      stem: "<p>C(흑연) → C(다이아몬드)의 Δ<i>H</i> = +1.9 <span class=\"unit\">kJ mol-1</span>이에요.</p><p>옳은 설명은?</p>",
      options: [
        // EN: Diamond is more stable than graphite, because diamond is harder.
        "다이아몬드는 흑연보다 단단하므로 더 안정하다.",
        // EN: The conversion of graphite into diamond is exothermic.
        "흑연이 다이아몬드로 바뀌는 변화는 발열이다.",
        // EN: Diamond turns into graphite quickly at room temperature, because graphite is more stable.
        "흑연이 더 안정하므로, 다이아몬드는 실온에서 빠르게 흑연으로 변한다.",
        // EN: Graphite is more stable than diamond, because graphite has lower enthalpy.
        "흑연은 엔탈피가 더 낮으므로 다이아몬드보다 더 안정하다.",
      ],
      hints: [
        // EN: Use the sign of Δ<i>H</i> to place the two forms on an energy profile.
        "Δ<i>H</i>의 부호로 두 형태를 에너지 도표 위에 놓아 보세요.",
      ],
      // EN: <p>Δ<i>H</i> is positive, so diamond is higher in energy than graphite. Graphite, the lower-energy form, is more stable. The reverse change is exothermic but very slow, which is a question of rate (Reactivity 2.2), not stability.</p>
      solution: "<p>Δ<i>H</i>가 양수이므로 다이아몬드는 흑연보다 에너지가 높아요. 에너지가 더 낮은 형태인 흑연이 더 안정해요. 반대 방향의 변화는 발열이지만 아주 느려요. 이것은 안정성이 아니라 속도(Reactivity 2.2)의 문제예요.</p>",
      misconception: {
        // EN (option A): Hardness is a physical property of the structure. Energetic stability is about enthalpy, and diamond is higher in enthalpy.
        "0": "단단함은 구조의 물리적 성질이에요. 에너지 면에서의 안정성은 엔탈피로 따지고, 다이아몬드는 엔탈피가 더 높아요.",
        // EN (option B): Δ<i>H</i> is positive, so the change is endothermic.
        "1": "Δ<i>H</i>가 양수이므로 이 변화는 흡열이에요.",
        // EN (option C): Graphite is more stable, but stability says nothing about rate. The change is extremely slow, so diamonds last.
        "2": "흑연이 더 안정한 것은 맞지만, 안정성은 속도와 아무 관계가 없어요. 이 변화는 극도로 느리기 때문에 다이아몬드가 오래 유지돼요.",
      },
    },

    // ── r1-1-q015 · multi · exam · SL · Reactivity 1.1.3 · 2 marks
    "r1-1-q015": {
      // EN: <p>On an energy profile, the reactants are at 120 <span class="unit">kJ mol-1</span>, the top of the hump is at 200 <span class="unit">kJ mol-1</span> and the products are at 40 <span class="unit">kJ mol-1</span> (all on the same arbitrary scale).</p><p>Select <strong>all</strong> the correct statements.</p>
      stem: "<p>에너지 도표에서 반응물은 120 <span class=\"unit\">kJ mol-1</span>, 봉우리 꼭대기는 200 <span class=\"unit\">kJ mol-1</span>, 생성물은 40 <span class=\"unit\">kJ mol-1</span>에 있어요(모두 같은 임의의 눈금).</p><p>옳은 설명을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: Δ<i>H</i> = −80 <span class="unit">kJ mol-1</span>
        "Δ<i>H</i> = −80 <span class=\"unit\">kJ mol-1</span>",
        // EN: Δ<i>H</i> = −160 <span class="unit">kJ mol-1</span>
        "Δ<i>H</i> = −160 <span class=\"unit\">kJ mol-1</span>",
        // EN: The reaction is exothermic.
        "이 반응은 발열이다.",
        // EN: The reactants are more stable than the products.
        "반응물이 생성물보다 더 안정하다.",
        // EN: The temperature of the surroundings rises as the reaction occurs.
        "반응이 일어나면 주위의 온도가 올라간다.",
      ],
      hints: [
        // EN: Δ<i>H</i> = energy of products − energy of reactants. The hump is not used.
        "Δ<i>H</i> = 생성물의 에너지 − 반응물의 에너지예요. 봉우리는 쓰지 않아요.",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = 40 − 120 = −80 <span class="unit">kJ mol-1</span></div><p>Negative, so exothermic: energy is released to the surroundings, which warm up. The products are lower in energy and so more stable. The hump (200) does not affect Δ<i>H</i>.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = 40 − 120 = −80 <span class=\"unit\">kJ mol-1</span></div><p>음수이므로 발열이에요. 에너지가 주위로 방출되어 주위의 온도가 올라가요. 생성물의 에너지가 더 낮으므로 더 안정해요. 봉우리(200)는 Δ<i>H</i>에 영향을 주지 않아요.</p>",
      misconception: {
        // EN (option B): −160 is the drop from the top of the hump to the products. Δ<i>H</i> is products − reactants: 40 − 120.
        "1": "−160은 봉우리 꼭대기에서 생성물까지 내려간 값이에요. Δ<i>H</i>는 생성물 − 반응물, 즉 40 − 120이에요.",
        // EN (option D): The products are 80 kJ mol<sup>−1</sup> lower in energy, so the products are more stable.
        "3": "생성물이 80 kJ mol<sup>−1</sup> 더 낮은 에너지에 있으므로 생성물이 더 안정해요.",
      },
    },

    // ── r1-1-q016 · short · exam · SL · Reactivity 1.1.3 · 3 marks
    "r1-1-q016": {
      // EN: <p>Calcium carbonate decomposes when heated strongly:</p><p><span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span> &nbsp; Δ<i>H</i> = +178 <span class="unit">kJ mol-1</span></p><p>Sketch, on paper, the energy profile for this reaction. Then tick the marking points your sketch includes.</p>
      stem: "<p>탄산 칼슘은 강하게 가열하면 분해돼요.</p><p><span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span> &nbsp; Δ<i>H</i> = +178 <span class=\"unit\">kJ mol-1</span></p><p>이 반응의 에너지 도표의 개형을 종이에 그리시오 (sketch). 그런 다음 그림에 포함된 채점 항목에 체크하세요.</p>",
      hints: [
        // EN: Positive Δ<i>H</i>: the products have more energy than the reactants.
        "Δ<i>H</i>가 양수이면 생성물이 반응물보다 에너지가 높아요.",
        // EN: The arrow starts at the reactants and ends at the products.
        "화살표는 반응물에서 시작해 생성물에서 끝나요.",
      ],
      // EN: <p>The reaction is endothermic, so the products sit above the reactant. The Δ<i>H</i> arrow points up from the reactant level to the product level. Label everything: the axes, the two levels, and the arrow with its sign.</p>
      solution: "<p>이 반응은 흡열이므로 생성물이 반응물보다 위에 놓여요. Δ<i>H</i> 화살표는 반응물 준위에서 생성물 준위로 위를 향해요. 축, 두 준위, 부호를 붙인 화살표 등 모두 이름을 써 넣으세요.</p>",
      // EN: <p>Axes labelled potential energy (y) and reaction coordinate (x). A reactant level labelled <span class="chem">CaCO3(s)</span> on the left and a product level labelled <span class="chem">CaO(s) + CO2(g)</span> on the right, <em>higher</em> than the reactants. A vertical arrow from the reactant level up to the product level, labelled Δ<i>H</i> = +178 kJ mol<sup>−1</sup>. (A hump between the levels may be drawn but is not needed.)</p>
      answer: "<p>축 이름은 퍼텐셜 에너지(y), 반응 좌표(x). 왼쪽에 <span class=\"chem\">CaCO3(s)</span>라고 쓴 반응물 준위, 오른쪽에 <span class=\"chem\">CaO(s) + CO2(g)</span>라고 쓴 생성물 준위를 반응물보다 <em>높게</em> 그린다. 반응물 준위에서 생성물 준위로 향하는 세로 화살표에 Δ<i>H</i> = +178 kJ mol<sup>−1</sup>이라고 쓴다. (두 준위 사이에 봉우리를 그려도 되지만 필요하지는 않다.)</p>",
      markscheme: [
        // EN: Both axes labelled: potential energy (or enthalpy) and reaction coordinate (or progress of reaction). Not “time”.
        "두 축에 모두 이름을 쓴다: 퍼텐셜 에너지(또는 엔탈피)와 반응 좌표(또는 반응의 진행 정도). “시간”은 안 됨.",
        // EN: Products (CaO + CO₂) drawn higher than the reactant (CaCO₃), both levels labelled.
        "생성물(CaO + CO₂)을 반응물(CaCO₃)보다 높게 그리고, 두 준위에 모두 이름을 쓴다.",
        // EN: ΔH arrow from the reactant level to the product level, pointing up, labelled +178 kJ mol⁻¹ (or ΔH positive).
        "ΔH 화살표가 반응물 준위에서 생성물 준위로 위를 향하고, +178 kJ mol⁻¹(또는 ΔH 양수)라고 쓴다.",
      ],
    },

    // ── r1-1-q017 · order · challenge · SL · Reactivity 1.1.3 · 2 marks
    "r1-1-q017": {
      // EN: <p>Three isomers X, Y and Z can be converted into each other:</p><p>X → Y &nbsp; Δ<i>H</i> = −12 <span class="unit">kJ mol-1</span><br>Y → Z &nbsp; Δ<i>H</i> = +30 <span class="unit">kJ mol-1</span></p><p>Put the isomers in order from <strong>most stable</strong> to <strong>least stable</strong>.</p>
      stem: "<p>이성질체 X, Y, Z가 서로 변환될 수 있어요.</p><p>X → Y &nbsp; Δ<i>H</i> = −12 <span class=\"unit\">kJ mol-1</span><br>Y → Z &nbsp; Δ<i>H</i> = +30 <span class=\"unit\">kJ mol-1</span></p><p>이성질체를 <strong>가장 안정한 것</strong>부터 <strong>가장 덜 안정한 것</strong>까지 순서대로 나열하시오.</p>",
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
        "X의 에너지를 0이라고 해 보세요. 같은 눈금에서 Y와 Z는 어디에 있을까요?",
        // EN: Y is at −12. Z is 30 above Y.
        "Y는 −12에 있어요. Z는 Y보다 30 위에 있어요.",
      ],
      // EN: <div class="worked__math">X = 0; &nbsp; Y = 0 − 12 = −12; &nbsp; Z = −12 + 30 = +18 (<span class="unit">kJ mol-1</span>, relative)</div><p>Lowest energy is most stable: Y, then X, then Z.</p>
      solution: "<div class=\"worked__math\">X = 0; &nbsp; Y = 0 − 12 = −12; &nbsp; Z = −12 + 30 = +18 (<span class=\"unit\">kJ mol-1</span>, 상대값)</div><p>에너지가 가장 낮은 것이 가장 안정해요. Y, X, Z 순서예요.</p>",
    },

    // ── r1-1-q018 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q018": {
      // EN: <p>Which conditions are used for standard enthalpy changes, Δ<i>H</i><sup>⦵</sup>, in the IB data booklet?</p>
      stem: "<p>IB 데이터 부클릿에서 표준 엔탈피 변화 Δ<i>H</i><sup>⦵</sup>에 쓰는 조건은?</p>",
      options: [
        // EN: 101.3 kPa and 273 K
        "101.3 kPa, 273 K",
        // EN: 100 kPa and 273 K
        "100 kPa, 273 K",
        // EN: 100 kPa and 298 K
        "100 kPa, 298 K",
        // EN: 101.3 kPa and 298 K
        "101.3 kPa, 298 K",
      ],
      hints: [
        // EN: Standard temperature for thermochemistry is room temperature, 25 °C.
        "열화학의 표준 온도는 실온인 25 °C예요.",
      ],
      // EN: <p>Standard conditions are 100 kPa and 298 K (25 °C), with solutions at 1 mol dm<sup>−3</sup> and substances in their standard states.</p>
      solution: "<p>표준 조건은 100 kPa, 298 K(25 °C)이고, 용액은 1 mol dm<sup>−3</sup>, 물질은 표준 상태예요.</p>",
      misconception: {
        // EN (option A): Both values are wrong for enthalpy data: 101.3 kPa is the older standard pressure, and 273 K is the temperature for STP gas volumes.
        "0": "엔탈피 자료에서는 두 값 모두 틀려요. 101.3 kPa은 예전 표준 압력이고, 273 K은 기체 부피에 쓰는 STP의 온도예요.",
        // EN (option B): 100 kPa and 273 K are the STP conditions used for molar gas volumes. Enthalpy changes are quoted at 298 K.
        "1": "100 kPa, 273 K은 몰 기체 부피에 쓰는 STP 조건이에요. 엔탈피 변화는 298 K에서 나타내요.",
        // EN (option D): 298 K is right, but 101.3 kPa (1 atm) is the older standard pressure. The IB data booklet uses 100 kPa.
        "3": "298 K은 맞지만, 101.3 kPa(1 atm)은 예전 표준 압력이에요. IB 데이터 부클릿은 100 kPa을 써요.",
      },
    },

    // ── r1-1-q019 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q019": {
      // EN: <p>What is the unit of the standard enthalpy change of a reaction, Δ<i>H</i><sup>⦵</sup>?</p>
      stem: "<p>반응의 표준 엔탈피 변화 Δ<i>H</i><sup>⦵</sup>의 단위는?</p>",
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
        "Δ<i>H</i> = −<i>Q</i>/<i>n</i>에서 <i>Q</i>와 <i>n</i>의 단위는 무엇일까요?",
      ],
      // EN: <p>Δ<i>H</i> is energy per mole: kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i>는 몰당 에너지이므로 kJ mol<sup>−1</sup>이에요.</p>",
      misconception: {
        // EN (option B): kJ is the unit of an amount of heat, <i>Q</i>, in one experiment. Δ<i>H</i> is per mole of reaction.
        "1": "kJ은 실험 한 번에서 이동한 열 <i>Q</i>의 단위예요. Δ<i>H</i>는 반응 1 mol당 값이에요.",
        // EN (option C): This is the unit of specific heat capacity, <i>c</i>.
        "2": "이것은 비열 <i>c</i>의 단위예요.",
        // EN (option D): Energy per kelvin is a heat capacity, not an enthalpy change.
        "3": "켈빈당 에너지는 열용량이고, 엔탈피 변화가 아니에요.",
      },
    },

    // ── r1-1-q020 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q020": {
      // EN: <p>250 g of water is warmed from 18.2 °C to 30.6 °C. Calculate the heat absorbed by the water, in <span class="unit">kJ</span>.</p><p><i>c</i> = 4.18 <span class="unit">J g-1 K-1</span></p>
      stem: "<p>물 250 g을 18.2 °C에서 30.6 °C까지 데워요. 물이 흡수한 열을 <span class=\"unit\">kJ</span> 단위로 계산하시오 (calculate).</p><p><i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span></p>",
      hints: [
        // EN: Δ<i>T</i> = 30.6 − 18.2. A change in °C is the same number in K.
        "Δ<i>T</i> = 30.6 − 18.2예요. °C로 나타낸 변화량은 K로 나타내도 같은 수치예요.",
        // EN: <i>Q</i> = <i>mc</i>Δ<i>T</i> gives joules. Divide by 1000 for kJ.
        "<i>Q</i> = <i>mc</i>Δ<i>T</i>의 단위는 줄이에요. kJ로 바꾸려면 1000으로 나눠요.",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 30.6 − 18.2 = 12.4 K</div><div class="worked__math"><i>Q</i> = 250 g × 4.18 <span class="unit">J g-1 K-1</span> × 12.4 K = 12 958 J</div><div class="worked__math"><i>Q</i> = <strong>13.0 kJ</strong></div>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 30.6 − 18.2 = 12.4 K</div><div class=\"worked__math\"><i>Q</i> = 250 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 12.4 K = 12 958 J</div><div class=\"worked__math\"><i>Q</i> = <strong>13.0 kJ</strong></div>",
    },

    // ── r1-1-q021 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q021": {
      // EN: <p>2.09 <span class="unit">kJ</span> of heat is transferred to 125 g of water. Calculate the temperature rise of the water, in K.</p><p><i>c</i> = 4.18 <span class="unit">J g-1 K-1</span></p>
      stem: "<p>물 125 g에 2.09 <span class=\"unit\">kJ</span>의 열을 줘요. 물의 온도 상승을 K 단위로 계산하시오.</p><p><i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span></p>",
      hints: [
        // EN: Rearrange: Δ<i>T</i> = <i>Q</i> ÷ (<i>mc</i>).
        "식을 바꿔 쓰면 Δ<i>T</i> = <i>Q</i> ÷ (<i>mc</i>)예요.",
        // EN: Use <i>Q</i> in joules: 2090 J.
        "<i>Q</i>는 줄 단위로 써요: 2090 J.",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = <span class="frac"><span><i>Q</i></span><span><i>mc</i></span></span> = <span class="frac"><span>2090 J</span><span>125 g × 4.18 <span class="unit">J g-1 K-1</span></span></span> = <strong>4.00 K</strong></div>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = <span class=\"frac\"><span><i>Q</i></span><span><i>mc</i></span></span> = <span class=\"frac\"><span>2090 J</span><span>125 g × 4.18 <span class=\"unit\">J g-1 K-1</span></span></span> = <strong>4.00 K</strong></div>",
    },

    // ── r1-1-q022 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q022": {
      // EN: <p>A spirit burner containing propan-1-ol heats 200.0 g of water in a copper can. The burner loses 0.512 g.</p><p>In <i>Q</i> = <i>mc</i>Δ<i>T</i>, what is <i>m</i>?</p>
      stem: "<p>propan-1-ol이 든 알코올램프로 구리 캔 속의 물 200.0 g을 가열해요. 램프의 질량이 0.512 g 줄어요.</p><p><i>Q</i> = <i>mc</i>Δ<i>T</i>에서 <i>m</i>은 무엇일까요?</p>",
      options: [
        // EN: 0.512 g
        "0.512 g",
        // EN: 200.512 g
        "200.512 g",
        // EN: 200.0 g
        "200.0 g",
        // EN: the mass of the copper can
        "구리 캔의 질량",
      ],
      hints: [
        // EN: Which substance does the thermometer measure, and which has <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>?
        "온도계가 재는 물질은 무엇이고, <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>인 물질은 무엇일까요?",
      ],
      // EN: <p><i>m</i> is the mass of water that is heated, 200.0 g. The mass of fuel burned is used for the amount, <i>n</i>.</p>
      solution: "<p><i>m</i>은 가열되는 물의 질량인 200.0 g이에요. 연소한 연료의 질량은 양 <i>n</i>을 구하는 데 써요.</p>",
      misconception: {
        // EN (option A): 0.512 g is the mass of fuel burned. You need it to find <i>n</i>, but <i>Q</i> is the heat taken in by the water.
        "0": "0.512 g은 연소한 연료의 질량이에요. <i>n</i>을 구할 때 필요하지만, <i>Q</i>는 물이 흡수한 열이에요.",
        // EN (option B): The fuel is not heated by the flame in the can; only the water is. Do not add the two masses.
        "1": "캔 속에서 불꽃에 가열되는 것은 연료가 아니라 물뿐이에요. 두 질량을 더하면 안 돼요.",
        // EN (option D): In this topic the heat absorbed by the can is ignored. <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water and c for water.
        "3": "이 단원에서는 캔이 흡수하는 열을 무시해요. <i>Q</i> = <i>mc</i>Δ<i>T</i>에는 물과 물의 c를 써요.",
      },
    },

    // ── r1-1-q023 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q023": {
      // EN: <p>The temperature of a solution rises from 19.5 °C to 27.0 °C. What is Δ<i>T</i> for use in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>
      stem: "<p>용액의 온도가 19.5 °C에서 27.0 °C로 올라요. <i>Q</i> = <i>mc</i>Δ<i>T</i>에 쓸 Δ<i>T</i>는 얼마일까요?</p>",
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
        "Δ<i>T</i> = 나중 − 처음이에요. 켈빈으로 바꾸면 차이가 달라질까요?",
      ],
      // EN: <p>Δ<i>T</i> = 27.0 − 19.5 = 7.5 °C = 7.5 K. Adding 273 to both temperatures leaves the difference unchanged.</p>
      solution: "<p>Δ<i>T</i> = 27.0 − 19.5 = 7.5 °C = 7.5 K예요. 두 온도에 모두 273을 더해도 차이는 변하지 않아요.</p>",
      misconception: {
        // EN (option B): You added 273 to the difference. A temperature <em>change</em> is the same size in K and in °C.
        "1": "차이에 273을 더했어요. 온도 <em>변화</em>는 K로 나타내든 °C로 나타내든 크기가 같아요.",
        // EN (option C): That is the final temperature in kelvin, not the change.
        "2": "이것은 켈빈으로 나타낸 나중 온도이지 변화량이 아니에요.",
        // EN (option D): Δ<i>T</i> is final − initial. The temperature rose, so Δ<i>T</i> is positive.
        "3": "Δ<i>T</i>는 나중 − 처음이에요. 온도가 올랐으므로 Δ<i>T</i>는 양수예요.",
      },
    },

    // ── r1-1-q024 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q024": {
      // EN: <p>In a neutralization, the solution gains 2.85 <span class="unit">kJ</span> of heat when 0.0500 <span class="unit">mol</span> of water is formed. Calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>. Include the sign.</p>
      stem: "<p>중화 반응에서 물 0.0500 <span class=\"unit\">mol</span>이 생성될 때 용액이 2.85 <span class=\"unit\">kJ</span>의 열을 얻어요. Δ<i>H</i>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. 부호를 포함해요.</p>",
      hints: [
        // EN: Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "Δ<i>H</i> = −<i>Q</i>/<i>n</i>이에요.",
        // EN: The solution gained heat, so the reaction released it.
        "용액이 열을 얻었으므로 반응이 열을 방출한 거예요.",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = −<span class="frac"><span>2.85 kJ</span><span>0.0500 mol</span></span> = <strong>−57.0 <span class="unit">kJ mol-1</span></strong></div><p>Negative: exothermic.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = −<span class=\"frac\"><span>2.85 kJ</span><span>0.0500 mol</span></span> = <strong>−57.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>음수이므로 발열이에요.</p>",
    },

    // ── r1-1-q025 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q025": {
      // EN: <p>30.0 <span class="unit">cm3</span> of 2.00 <span class="unit">mol dm-3</span> hydrochloric acid is mixed with 30.0 <span class="unit">cm3</span> of 2.00 <span class="unit">mol dm-3</span> sodium hydroxide in a polystyrene cup. The temperature rises by 13.4 °C.</p><p><span class="chem">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span></p><p>Calculate the enthalpy change of neutralization, in <span class="unit">kJ mol-1</span>. Assume the density of the solution is 1.00 <span class="unit">g cm-3</span> and <i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>.</p>
      stem: "<p>2.00 <span class=\"unit\">mol dm-3</span> 염산 30.0 <span class=\"unit\">cm3</span>를 2.00 <span class=\"unit\">mol dm-3</span> 수산화 나트륨 30.0 <span class=\"unit\">cm3</span>와 폴리스타이렌 컵에서 섞어요. 온도가 13.4 °C 올라요.</p><p><span class=\"chem\">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span></p><p>중화의 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. 용액의 밀도는 1.00 <span class=\"unit\">g cm-3</span>이고 <i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span>이라고 가정해요.</p>",
      hints: [
        // EN: The mass is that of both solutions together.
        "질량은 두 용액을 합친 질량이에요.",
        // EN: <i>n</i>(H<sub>2</sub>O) = 2.00 × 0.0300 mol. Remember the sign.
        "<i>n</i>(H<sub>2</sub>O) = 2.00 × 0.0300 mol이에요. 부호를 잊지 마세요.",
      ],
      // EN: <div class="worked__math"><i>m</i> = 30.0 + 30.0 = 60.0 g</div><div class="worked__math"><i>Q</i> = 60.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 13.4 K = 3361 J = 3.361 kJ</div><div class="worked__math"><i>n</i> = 2.00 <span class="unit">mol dm-3</span> × 0.0300 <span class="unit">dm3</span> = 0.0600 mol</div><div class="worked__math">Δ<i>H</i> = −3.361 kJ ÷ 0.0600 mol = <strong>−56.0 <span class="unit">kJ mol-1</span></strong></div><p>Common wrong answers: −28.0 (mass of one solution only), −56 000 (J not converted), +56.0 (sign).</p>
      solution: "<div class=\"worked__math\"><i>m</i> = 30.0 + 30.0 = 60.0 g</div><div class=\"worked__math\"><i>Q</i> = 60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 13.4 K = 3361 J = 3.361 kJ</div><div class=\"worked__math\"><i>n</i> = 2.00 <span class=\"unit\">mol dm-3</span> × 0.0300 <span class=\"unit\">dm3</span> = 0.0600 mol</div><div class=\"worked__math\">Δ<i>H</i> = −3.361 kJ ÷ 0.0600 mol = <strong>−56.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>흔한 오답: −28.0(한쪽 용액의 질량만 사용), −56 000(J을 환산하지 않음), +56.0(부호).</p>",
    },

    // ── r1-1-q026 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q026": {
      // EN: <p>A spirit burner containing propan-1-ol, <span class="chem">C3H7OH</span>, heats 200.0 g of water. The burner loses 0.512 g and the water temperature rises by 14.6 °C.</p><p>Calculate the enthalpy change of combustion of propan-1-ol from these results, in <span class="unit">kJ mol-1</span>. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>
      stem: "<p>propan-1-ol, <span class=\"chem\">C3H7OH</span>이 든 알코올램프로 물 200.0 g을 가열해요. 램프의 질량이 0.512 g 줄고 물의 온도가 14.6 °C 올라요.</p><p>이 결과로 propan-1-ol의 연소 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>",
      hints: [
        // EN: <i>Q</i> uses the 200.0 g of water. <i>n</i> uses the 0.512 g of fuel.
        "<i>Q</i>에는 물 200.0 g을 써요. <i>n</i>에는 연료 0.512 g을 써요.",
        // EN: <i>M</i>(C<sub>3</sub>H<sub>7</sub>OH) = 3(12.01) + 8(1.01) + 16.00.
        "<i>M</i>(C<sub>3</sub>H<sub>7</sub>OH) = 3(12.01) + 8(1.01) + 16.00.",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 200.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 14.6 K = 12 206 J = 12.206 kJ</div><div class="worked__math"><i>M</i> = 3(12.01) + 8(1.01) + 16.00 = 60.11 <span class="unit">g mol-1</span></div><div class="worked__math"><i>n</i> = 0.512 g ÷ 60.11 <span class="unit">g mol-1</span> = 0.008518 mol</div><div class="worked__math">Δ<i>H</i> = −12.206 kJ ÷ 0.008518 mol = <strong>−1430 <span class="unit">kJ mol-1</span></strong> (−1433)</div><p>This is much less exothermic than the literature value (about −2020 kJ mol<sup>−1</sup>) because of heat loss and incomplete combustion.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = 200.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 14.6 K = 12 206 J = 12.206 kJ</div><div class=\"worked__math\"><i>M</i> = 3(12.01) + 8(1.01) + 16.00 = 60.11 <span class=\"unit\">g mol-1</span></div><div class=\"worked__math\"><i>n</i> = 0.512 g ÷ 60.11 <span class=\"unit\">g mol-1</span> = 0.008518 mol</div><div class=\"worked__math\">Δ<i>H</i> = −12.206 kJ ÷ 0.008518 mol = <strong>−1430 <span class=\"unit\">kJ mol-1</span></strong> (−1433)</div><p>열 손실과 불완전 연소 때문에 문헌값(약 −2020 kJ mol<sup>−1</sup>)보다 발열량이 훨씬 작아요.</p>",
    },

    // ── r1-1-q027 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q027": {
      // EN: <p>2.00 g of zinc powder (an excess) is added to 50.0 <span class="unit">cm3</span> of 0.400 <span class="unit">mol dm-3</span> copper(II) sulfate solution. The corrected temperature rise is 19.8 K.</p><p><span class="chem">Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)</span></p><p>What is Δ<i>H</i>, in <span class="unit">kJ mol-1</span>? (<i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>, density of solution 1.00 <span class="unit">g cm-3</span>, <i>A</i><sub>r</sub>(Zn) = 65.38)</p>
      stem: "<p>아연 가루 2.00 g(과량)을 0.400 <span class=\"unit\">mol dm-3</span> 황산 구리(II) 용액 50.0 <span class=\"unit\">cm3</span>에 넣어요. 보정한 온도 상승은 19.8 K이에요.</p><p><span class=\"chem\">Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)</span></p><p>Δ<i>H</i>는 얼마일까요? 단위는 <span class=\"unit\">kJ mol-1</span>이에요. (<i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span>, 용액의 밀도 1.00 <span class=\"unit\">g cm-3</span>, <i>A</i><sub>r</sub>(Zn) = 65.38)</p>",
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
        "어느 반응물이 완전히 소모될까요?",
        // EN: <i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 mol.
        "<i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 mol이에요.",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 50.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 19.8 K = 4138 J = 4.138 kJ</div><div class="worked__math"><i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 = 0.0200 mol (Zn: 2.00 ÷ 65.38 = 0.0306 mol, in excess)</div><div class="worked__math">Δ<i>H</i> = −4.138 kJ ÷ 0.0200 mol = <strong>−207 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\"><i>Q</i> = 50.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 19.8 K = 4138 J = 4.138 kJ</div><div class=\"worked__math\"><i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 = 0.0200 mol (Zn: 2.00 ÷ 65.38 = 0.0306 mol, 과량)</div><div class=\"worked__math\">Δ<i>H</i> = −4.138 kJ ÷ 0.0200 mol = <strong>−207 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option B): You divided by the amount of zinc (0.0306 mol). Zinc is in excess, so not all of it reacts. Use the limiting reactant, copper(II) sulfate.
        "1": "아연의 양(0.0306 mol)으로 나눴어요. 아연은 과량이므로 전부 반응하지 않아요. 한계 반응물인 황산 구리(II)를 써야 해요.",
        // EN (option C): The solution warmed up, so the reaction is exothermic and Δ<i>H</i> must be negative.
        "2": "용액의 온도가 올랐으므로 반응은 발열이고 Δ<i>H</i>는 음수여야 해요.",
        // EN (option D): This is <i>Q</i> in kJ for this experiment. Δ<i>H</i> is per mole: divide by <i>n</i>.
        "3": "이것은 이 실험에서 이동한 열 <i>Q</i>를 kJ로 나타낸 값이에요. Δ<i>H</i>는 몰당 값이므로 <i>n</i>으로 나눠야 해요.",
      },
    },

    // ── r1-1-q028 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q028": {
      // EN: <p>4.04 g of potassium nitrate, <span class="chem">KNO3</span>, is dissolved in 40.0 g of water. The temperature falls from 22.4 °C to 14.3 °C.</p><p>Calculate the enthalpy change of solution of potassium nitrate, in <span class="unit">kJ mol-1</span>. Use the mass of water as <i>m</i>, and include the sign. <i>A</i><sub>r</sub>: K = 39.10, N = 14.01, O = 16.00.</p>
      stem: "<p>질산 포타슘 <span class=\"chem\">KNO3</span> 4.04 g을 물 40.0 g에 녹여요. 온도가 22.4 °C에서 14.3 °C로 내려가요.</p><p>질산 포타슘의 용해 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. <i>m</i>은 물의 질량을 쓰고, 부호를 포함해요. <i>A</i><sub>r</sub>: K = 39.10, N = 14.01, O = 16.00.</p>",
      hints: [
        // EN: Δ<i>T</i> = 14.3 − 22.4 is negative, so <i>Q</i> for the water is negative.
        "Δ<i>T</i> = 14.3 − 22.4는 음수이므로 물의 <i>Q</i>도 음수예요.",
        // EN: <i>M</i>(KNO<sub>3</sub>) = 101.11 g mol<sup>−1</sup>. Δ<i>H</i> = −<i>Q</i>/<i>n</i> then comes out positive.
        "<i>M</i>(KNO<sub>3</sub>) = 101.11 g mol<sup>−1</sup>이에요. 그러면 Δ<i>H</i> = −<i>Q</i>/<i>n</i>은 양수가 돼요.",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 14.3 − 22.4 = −8.1 K</div><div class="worked__math"><i>Q</i> = 40.0 g × 4.18 <span class="unit">J g-1 K-1</span> × (−8.1 K) = −1354 J = −1.354 kJ</div><div class="worked__math"><i>n</i> = 4.04 g ÷ 101.11 <span class="unit">g mol-1</span> = 0.03996 mol</div><div class="worked__math">Δ<i>H</i> = −(−1.354 kJ) ÷ 0.03996 mol = <strong>+33.9 <span class="unit">kJ mol-1</span></strong></div><p>Positive: endothermic, as the fall in temperature shows.</p>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 14.3 − 22.4 = −8.1 K</div><div class=\"worked__math\"><i>Q</i> = 40.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × (−8.1 K) = −1354 J = −1.354 kJ</div><div class=\"worked__math\"><i>n</i> = 4.04 g ÷ 101.11 <span class=\"unit\">g mol-1</span> = 0.03996 mol</div><div class=\"worked__math\">Δ<i>H</i> = −(−1.354 kJ) ÷ 0.03996 mol = <strong>+33.9 <span class=\"unit\">kJ mol-1</span></strong></div><p>양수이므로 온도가 내려간 것에서 알 수 있듯이 흡열이에요.</p>",
    },

    // ── r1-1-q029 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q029": {
      // EN: <p>A student calculates the enthalpy change of a reaction between two aqueous solutions from the temperature rise in a polystyrene cup.</p><p>State <strong>two</strong> assumptions the student makes in the calculation.</p>
      stem: "<p>한 학생이 폴리스타이렌 컵에서 두 수용액이 반응할 때의 온도 상승으로 반응의 엔탈피 변화를 계산해요.</p><p>학생이 계산에서 세우는 가정을 <strong>두 가지</strong> 쓰시오 (state).</p>",
      hints: [
        // EN: How does the student turn a volume into a mass, and which value of <i>c</i> do they use?
        "학생은 부피를 질량으로 어떻게 바꾸고, <i>c</i>는 어떤 값을 쓸까요?",
        // EN: Where does the student assume all the energy goes?
        "학생은 에너지가 모두 어디로 간다고 가정할까요?",
      ],
      // EN: <p>Each assumption lets the student use a simple equation: density 1.00 g cm<sup>−3</sup> turns cm<sup>3</sup> into g; <i>c</i> of water lets them use 4.18; no heat loss means the water’s <i>Q</i> equals the reaction’s energy.</p>
      solution: "<p>가정마다 간단한 식을 쓸 수 있게 해 줘요. 밀도 1.00 g cm<sup>−3</sup>은 cm<sup>3</sup>를 g으로 바꿔 주고, 물의 <i>c</i>는 4.18을 쓸 수 있게 하며, 열 손실이 없다는 것은 물의 <i>Q</i>가 반응의 에너지와 같다는 뜻이에요.</p>",
      // EN: <p>Any two of: the density of the solution is 1.00 g cm<sup>−3</sup> (so 1 cm<sup>3</sup> has a mass of 1 g); the specific heat capacity of the solution is the same as that of water, 4.18 J g<sup>−1</sup> K<sup>−1</sup>; all the heat released goes into the solution (none is lost to the cup, thermometer or air); the reaction goes to completion.</p>
      answer: "<p>다음 중 두 가지: 용액의 밀도가 1.00 g cm<sup>−3</sup>이다(1 cm<sup>3</sup>의 질량이 1 g). 용액의 비열이 물과 같은 4.18 J g<sup>−1</sup> K<sup>−1</sup>이다. 방출된 열이 모두 용액으로 들어간다(컵, 온도계, 공기로 손실되지 않는다). 반응이 완결된다.</p>",
      markscheme: [
        // EN: One assumption: density of solution = 1.00 g cm⁻³ OR specific heat capacity of solution = that of water (4.18 J g⁻¹ K⁻¹).
        "가정 하나: 용액의 밀도 = 1.00 g cm⁻³ 또는 용액의 비열 = 물의 비열(4.18 J g⁻¹ K⁻¹).",
        // EN: A second, different assumption: no heat lost to the surroundings / cup absorbs no heat OR the reaction is complete.
        "다른 가정 하나: 주위로 열 손실이 없다 / 컵이 열을 흡수하지 않는다 또는 반응이 완결된다.",
      ],
    },

    // ── r1-1-q030 · short · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q030": {
      // EN: <p>A student uses a spirit burner under a metal can of water to find the enthalpy change of combustion of methanol. The result is −430 <span class="unit">kJ mol-1</span>, but the literature value is about −726 <span class="unit">kJ mol-1</span>.</p><p>Suggest <strong>two</strong> reasons for the difference and <strong>one</strong> improvement to the method.</p>
      stem: "<p>한 학생이 금속 캔 속의 물 아래에 알코올램프를 두고 methanol의 연소 엔탈피 변화를 구해요. 결과는 −430 <span class=\"unit\">kJ mol-1</span>인데 문헌값은 약 −726 <span class=\"unit\">kJ mol-1</span>이에요.</p><p>차이가 나는 이유를 <strong>두 가지</strong> 제안하고 (suggest), 실험 방법의 개선책을 <strong>한 가지</strong> 제안하시오.</p>",
      hints: [
        // EN: Where can the energy from the flame go, other than into the water?
        "불꽃의 에너지는 물 말고 어디로 갈 수 있을까요?",
        // EN: Does all the fuel lost from the burner burn completely?
        "램프에서 줄어든 연료가 모두 완전히 탈까요?",
      ],
      // EN: <p>All the main errors make the measured value less exothermic. The best answers say where the energy goes and pair each improvement with the error it reduces. Repeating the experiment does not help, because these are systematic errors.</p>
      solution: "<p>주요 오차는 모두 측정값을 덜 발열로 만들어요. 좋은 답안은 에너지가 어디로 가는지 쓰고, 개선책마다 그것이 줄이는 오차와 짝지어요. 이런 오차는 계통 오차이므로 실험을 반복해도 도움이 되지 않아요.</p>",
      // EN: <p>Reasons: heat is lost to the surroundings (air around the flame and can, the can itself) instead of reaching the water; incomplete combustion (soot) releases less energy; some methanol evaporates from the wick, so the mass loss is larger than the mass burned. Improvement: use a draught shield and a lid on the can (or insulate the can), keep the flame close to the can, cap the burner as soon as it is put out.</p>
      answer: "<p>이유: 열이 물에 전달되지 않고 주위(불꽃과 캔 주변의 공기, 캔 자체)로 손실된다. 불완전 연소(그을음)로 방출되는 에너지가 적다. 일부 methanol이 심지에서 증발해서 질량 감소가 연소한 질량보다 크다. 개선책: 바람막이를 쓰고 캔에 뚜껑을 덮는다(또는 캔을 단열한다). 불꽃을 캔에 가깝게 한다. 불을 끄자마자 램프에 뚜껑을 씌운다.</p>",
      markscheme: [
        // EN: Heat lost to the surroundings / air / can, so less heat reaches the water and ΔT is smaller.
        "열이 주위/공기/캔으로 손실되어 물에 전달되는 열이 적고 ΔT가 작다.",
        // EN: A second reason: incomplete combustion (soot / CO) OR evaporation of the fuel from the wick, so n is overestimated.
        "다른 이유 하나: 불완전 연소(그을음 / CO) 또는 심지에서 연료가 증발하여 n이 과대평가된다.",
        // EN: An improvement that matches a stated reason: draught shield / lid / insulation / flame closer to the can / cap the burner and weigh straight away. (Do not accept “be more careful” or “repeat”.)
        "제시한 이유에 대응하는 개선책: 바람막이 / 뚜껑 / 단열 / 불꽃을 캔에 가깝게 / 램프에 뚜껑을 씌우고 바로 질량 측정. (“더 조심한다”나 “반복한다”는 인정하지 않음.)",
      ],
    },

    // ── r1-1-q031 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q031": {
      // EN: <p>Mixing 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid with 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali gives a temperature rise of Δ<i>T</i>.</p><p>What is the temperature rise when 50 <span class="unit">cm3</span> of each solution, at the same concentrations, are mixed?</p>
      stem: "<p>1.0 <span class=\"unit\">mol dm-3</span> 산 25 <span class=\"unit\">cm3</span>와 1.0 <span class=\"unit\">mol dm-3</span> 염기 25 <span class=\"unit\">cm3</span>를 섞으면 온도가 Δ<i>T</i> 올라요.</p><p>같은 농도의 두 용액을 각각 50 <span class=\"unit\">cm3</span>씩 섞으면 온도 상승은 얼마일까요?</p>",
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
        "<i>n</i>과, <i>Q</i> = <i>mc</i>Δ<i>T</i>의 <i>m</i>은 어떻게 될까요?",
      ],
      // EN: <p>Doubling both volumes doubles the amount reacting (so the heat released doubles) and doubles the mass of solution. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) stays the same.</p>
      solution: "<p>두 부피를 모두 두 배로 하면 반응하는 양이 두 배가 되고(방출되는 열도 두 배), 용액의 질량도 두 배가 돼요. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>)는 그대로예요.</p>",
      misconception: {
        // EN (option A): Twice as much heat is released, but it is shared by twice the mass of solution, so the temperature rise is the same.
        "0": "방출되는 열은 두 배이지만 두 배의 질량이 나눠 가지므로 온도 상승은 같아요.",
        // EN (option B): The larger volume does not dilute the heat: the heat released doubles as well.
        "1": "부피가 크다고 열이 묽어지지는 않아요. 방출되는 열도 함께 두 배가 돼요.",
        // EN (option C): Only the amounts double, not anything else. The heat doubles and the mass doubles.
        "2": "두 배가 되는 것은 양뿐만이 아니에요. 열이 두 배가 되고 질량도 두 배가 돼요.",
      },
    },

    // ── r1-1-q032 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q032": {
      // EN: <p>Mixing 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid with 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali gives a temperature rise of Δ<i>T</i> and an enthalpy change Δ<i>H</i>.</p><p>The experiment is repeated with 25 <span class="unit">cm3</span> of each solution at 2.0 <span class="unit">mol dm-3</span>. What are the new temperature rise and enthalpy change?</p>
      stem: "<p>1.0 <span class=\"unit\">mol dm-3</span> 산 25 <span class=\"unit\">cm3</span>와 1.0 <span class=\"unit\">mol dm-3</span> 염기 25 <span class=\"unit\">cm3</span>를 섞으면 온도가 Δ<i>T</i> 오르고 엔탈피 변화는 Δ<i>H</i>예요.</p><p>각 용액의 농도를 2.0 <span class=\"unit\">mol dm-3</span>로 바꿔 25 <span class=\"unit\">cm3</span>씩 섞어 실험을 반복해요. 새 온도 상승과 엔탈피 변화는 얼마일까요?</p>",
      options: [
        // EN: 2Δ<i>T</i> and Δ<i>H</i>
        "2Δ<i>T</i>와 Δ<i>H</i>",
        // EN: 2Δ<i>T</i> and 2Δ<i>H</i>
        "2Δ<i>T</i>와 2Δ<i>H</i>",
        // EN: Δ<i>T</i> and 2Δ<i>H</i>
        "Δ<i>T</i>와 2Δ<i>H</i>",
        // EN: Δ<i>T</i> and Δ<i>H</i>
        "Δ<i>T</i>와 Δ<i>H</i>",
      ],
      hints: [
        // EN: Which changes: the amount reacting, the mass of solution, or both?
        "무엇이 달라질까요? 반응하는 양, 용액의 질량, 아니면 둘 다?",
      ],
      // EN: <p>Twice as many moles react in the same 50 g of solution, so twice the heat warms the same mass: Δ<i>T</i> doubles. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: both <i>Q</i> and <i>n</i> double, so Δ<i>H</i> is unchanged.</p>
      solution: "<p>같은 50 g의 용액에서 반응하는 몰 수가 두 배가 되므로, 두 배의 열이 같은 질량을 데워요. Δ<i>T</i>가 두 배가 돼요. Δ<i>H</i> = −<i>Q</i>/<i>n</i>에서 <i>Q</i>와 <i>n</i>이 모두 두 배가 되므로 Δ<i>H</i>는 변하지 않아요.</p>",
      misconception: {
        // EN (option B): Δ<i>T</i> doubles, but Δ<i>H</i> is per mole. Twice the heat divided by twice the moles gives the same Δ<i>H</i>.
        "1": "Δ<i>T</i>가 두 배가 되는 것은 맞지만 Δ<i>H</i>는 몰당 값이에요. 두 배의 열을 두 배의 몰 수로 나누면 Δ<i>H</i>는 같아요.",
        // EN (option C): The mass of solution is unchanged while the heat released doubles, so Δ<i>T</i> must change. Δ<i>H</i> per mole does not.
        "2": "용액의 질량은 그대로이고 방출되는 열이 두 배가 되므로 Δ<i>T</i>는 변해야 해요. 몰당 Δ<i>H</i>는 변하지 않아요.",
        // EN (option D): Twice the amount reacts in the same mass of solution, so the solution warms twice as much.
        "3": "같은 질량의 용액에서 두 배의 양이 반응하므로 용액은 두 배 더 따뜻해져요.",
      },
    },

    // ── r1-1-q033 · order · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q033": {
      // EN: <p>Put these steps for processing solution-calorimetry data in order.</p>
      stem: "<p>용액 열량 측정 자료를 처리하는 다음 단계를 순서대로 나열하시오.</p>",
      options: [
        // EN: Plot temperature against time and extrapolate the cooling line back to the time of mixing to find Δ<i>T</i>.
        "온도를 시간에 대해 그래프로 그리고, 냉각 구간의 선을 섞은 시각까지 외삽해서 Δ<i>T</i>를 구한다.",
        // EN: Calculate the heat gained by the solution with <i>Q</i> = <i>mc</i>Δ<i>T</i>.
        "<i>Q</i> = <i>mc</i>Δ<i>T</i>로 용액이 얻은 열을 계산한다.",
        // EN: Calculate the amount, in mol, of the limiting reactant.
        "한계 반응물의 양(mol)을 계산한다.",
        // EN: Divide <i>Q</i>, in kJ, by the amount to find Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "kJ 단위의 <i>Q</i>를 그 양으로 나누어 Δ<i>H</i> = −<i>Q</i>/<i>n</i>을 구한다.",
        // EN: Write the answer with its sign and the unit kJ mol<sup>−1</sup>.
        "답에 부호와 단위 kJ mol<sup>−1</sup>을 붙여 쓴다.",
      ],
      hints: [
        // EN: You need Δ<i>T</i> before you can find <i>Q</i>.
        "<i>Q</i>를 구하기 전에 Δ<i>T</i>가 필요해요.",
      ],
      // EN: <p>Δ<i>T</i> from the graph → <i>Q</i> = <i>mc</i>Δ<i>T</i> → <i>n</i> of the limiting reactant → Δ<i>H</i> = −<i>Q</i>/<i>n</i> → sign and unit. (Finding <i>n</i> could come before <i>Q</i>; it only has to come before the division.)</p>
      solution: "<p>그래프에서 Δ<i>T</i> → <i>Q</i> = <i>mc</i>Δ<i>T</i> → 한계 반응물의 <i>n</i> → Δ<i>H</i> = −<i>Q</i>/<i>n</i> → 부호와 단위. (<i>n</i>을 구하는 단계는 <i>Q</i>보다 앞에 와도 돼요. 나누기 전에만 오면 돼요.)</p>",
    },

    // ── r1-1-q034 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q034": {
      // EN: <p>A solution is steady at 19.8 °C. Two solutions are mixed at 3.0 min and the temperature is read every minute:</p><div class="table-scroll"><table class="data"><caption>Temperature readings after mixing</caption><thead><tr><th scope="col" class="num">time / min</th><th scope="col" class="num">temperature / °C</th></tr></thead><tbody><tr><td class="num">4.0</td><td class="num">26.1</td></tr><tr><td class="num">5.0</td><td class="num">25.9</td></tr><tr><td class="num">6.0</td><td class="num">25.7</td></tr><tr><td class="num">7.0</td><td class="num">25.5</td></tr><tr><td class="num">8.0</td><td class="num">25.3</td></tr></tbody></table></div><p>Extrapolate the cooling line back to the time of mixing and determine the corrected temperature change, in K.</p>
      stem: "<p>용액이 19.8 °C로 일정해요. 3.0 min에 두 용액을 섞고, 1분마다 온도를 읽어요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>섞은 뒤의 온도 눈금</caption><thead><tr><th scope=\"col\" class=\"num\">시간 / min</th><th scope=\"col\" class=\"num\">온도 / °C</th></tr></thead><tbody><tr><td class=\"num\">4.0</td><td class=\"num\">26.1</td></tr><tr><td class=\"num\">5.0</td><td class=\"num\">25.9</td></tr><tr><td class=\"num\">6.0</td><td class=\"num\">25.7</td></tr><tr><td class=\"num\">7.0</td><td class=\"num\">25.5</td></tr><tr><td class=\"num\">8.0</td><td class=\"num\">25.3</td></tr></tbody></table></div><p>냉각 구간의 선을 섞은 시각까지 외삽하여 보정한 온도 변화를 K 단위로 구하시오 (determine).</p>",
      hints: [
        // EN: After the peak the temperature falls by the same amount every minute. How much?
        "최고점 이후 온도는 매분 같은 양씩 내려가요. 얼마일까요?",
        // EN: Go back from 25.9 °C at 5.0 min to 3.0 min: that is 2 minutes of cooling to add back.
        "5.0 min의 25.9 °C에서 3.0 min까지 거슬러 가요. 냉각된 2분 만큼을 다시 더해야 해요.",
      ],
      // EN: <div class="worked__math">cooling rate = 0.2 °C per minute</div><div class="worked__math">temperature at 3.0 min = 25.9 + 2 × 0.2 = 26.3 °C</div><div class="worked__math">Δ<i>T</i> = 26.3 − 19.8 = <strong>6.5 K</strong></div><p>Using the highest reading alone gives 26.1 − 19.8 = 6.3 K, which is too small because heat was already being lost before the peak.</p>
      solution: "<div class=\"worked__math\">냉각 속도 = 분당 0.2 °C</div><div class=\"worked__math\">3.0 min의 온도 = 25.9 + 2 × 0.2 = 26.3 °C</div><div class=\"worked__math\">Δ<i>T</i> = 26.3 − 19.8 = <strong>6.5 K</strong></div><p>최고 눈금만 쓰면 26.1 − 19.8 = 6.3 K이 되어 너무 작아요. 최고점에 이르기 전에 이미 열이 손실되고 있었기 때문이에요.</p>",
    },

    // ── r1-1-q035 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q035": {
      // EN: <p>A thermometer is read to ±0.1 °C. The initial temperature is 21.3 °C and the final temperature is 29.8 °C.</p><p>What is the absolute uncertainty in Δ<i>T</i>?</p>
      stem: "<p>온도계는 ±0.1 °C까지 읽어요. 처음 온도는 21.3 °C, 나중 온도는 29.8 °C예요.</p><p>Δ<i>T</i>의 절대 불확도는 얼마일까요?</p>",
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
        "Δ<i>T</i> = 나중 − 처음이에요. 더하거나 뺄 때 절대 불확도는 어떻게 될까요?",
      ],
      // EN: <p>Δ<i>T</i> = 29.8 − 21.3 = 8.5 °C. For a difference, add the absolute uncertainties: ±0.1 + ±0.1 = ±0.2 °C. As a percentage, 0.2 ÷ 8.5 × 100 = 2.4 %.</p>
      solution: "<p>Δ<i>T</i> = 29.8 − 21.3 = 8.5 °C예요. 차를 구할 때는 절대 불확도를 더해요. ±0.1 + ±0.1 = ±0.2 °C. 백분율로는 0.2 ÷ 8.5 × 100 = 2.4 %예요.</p>",
      misconception: {
        // EN (option B): Δ<i>T</i> comes from two readings, each with its own uncertainty. When you subtract, the absolute uncertainties add.
        "1": "Δ<i>T</i>는 두 눈금에서 구하고, 각 눈금에는 자기 불확도가 있어요. 뺄셈을 할 때는 절대 불확도를 더해요.",
        // EN (option C): Halving the uncertainty is not a rule for differences. The absolute uncertainties of the two readings add.
        "2": "불확도를 절반으로 줄이는 것은 차를 구할 때의 규칙이 아니에요. 두 눈금의 절대 불확도를 더해요.",
        // EN (option D): 2.4 is the <em>percentage</em> uncertainty (0.2 ÷ 8.5 × 100), not the absolute uncertainty.
        "3": "2.4는 절대 불확도가 아니라 <em>백분율</em> 불확도(0.2 ÷ 8.5 × 100)예요.",
      },
    },

    // ── r1-1-q036 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q036": {
      // EN: <p>State what is meant by the <strong>standard enthalpy change of a reaction</strong>, Δ<i>H</i><sup>⦵</sup>, including the conditions.</p>
      stem: "<p><strong>반응의 표준 엔탈피 변화</strong> Δ<i>H</i><sup>⦵</sup>가 무엇인지 조건을 포함하여 쓰시오 (state).</p>",
      hints: [
        // EN: Two parts: what Δ<i>H</i> is, and what “standard” adds.
        "두 부분으로 나눠 생각해요. Δ<i>H</i>가 무엇인지, 그리고 “표준”이 무엇을 더하는지.",
      ],
      // EN: <p>Δ<i>H</i> is the heat transferred at constant pressure. The ⦵ symbol adds the standard conditions: 100 kPa, 298 K and standard states. The unit is kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i>는 일정한 압력에서 이동하는 열이에요. ⦵ 기호는 표준 조건, 즉 100 kPa, 298 K, 표준 상태를 더해요. 단위는 kJ mol<sup>−1</sup>이에요.</p>",
      // EN: <p>The heat transferred (energy change) at constant pressure for the reaction, per mole as written, under standard conditions: 100 kPa and 298 K, with all substances in their standard states (solutions at 1 mol dm<sup>−3</sup>).</p>
      answer: "<p>표준 조건, 즉 100 kPa, 298 K에서 모든 물질이 표준 상태(용액은 1 mol dm<sup>−3</sup>)일 때, 쓰인 반응식대로 반응 1 mol당 일정한 압력에서 이동하는 열(에너지 변화).</p>",
      markscheme: [
        // EN: Heat transferred / energy change at constant pressure (per mole of reaction).
        "일정한 압력에서 이동하는 열 / 에너지 변화(반응 1 mol당).",
        // EN: Under standard conditions: 100 kPa and 298 K (25 °C), with substances in their standard states.
        "표준 조건에서: 100 kPa, 298 K(25 °C), 물질은 표준 상태.",
      ],
    },

    // ── r1-1-q037 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q037": {
      // EN: <p>The enthalpy change of combustion of ethanol, <span class="chem">C2H5OH</span>, is −1367 <span class="unit">kJ mol-1</span> (given). In a spirit burner experiment, only 45.0 % of the heat released reaches the water.</p><p>Calculate the mass of ethanol, in g, that must be burned to raise the temperature of 250 g of water by 40.0 K. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>
      stem: "<p>ethanol, <span class=\"chem\">C2H5OH</span>의 연소 엔탈피 변화는 −1367 <span class=\"unit\">kJ mol-1</span>이에요(주어진 값). 알코올램프 실험에서는 방출된 열의 45.0 %만 물에 전달돼요.</p><p>물 250 g의 온도를 40.0 K 올리려면 연소시켜야 하는 ethanol의 질량을 g 단위로 계산하시오. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>",
      hints: [
        // EN: First find the heat the water must gain with <i>Q</i> = <i>mc</i>Δ<i>T</i>.
        "먼저 <i>Q</i> = <i>mc</i>Δ<i>T</i>로 물이 얻어야 하는 열을 구해요.",
        // EN: The fuel must release more than this: divide by 0.450. Then use 1367 kJ per mole to find the moles of ethanol.
        "연료는 이보다 더 많은 열을 방출해야 해요. 0.450으로 나눠요. 그런 다음 몰당 1367 kJ을 이용해 ethanol의 몰 수를 구해요.",
      ],
      // EN: <div class="worked__math"><i>Q</i>(water) = 250 g × 4.18 <span class="unit">J g-1 K-1</span> × 40.0 K = 41 800 J = 41.8 kJ</div><div class="worked__math">heat released by the fuel = 41.8 kJ ÷ 0.450 = 92.89 kJ</div><div class="worked__math"><i>n</i>(ethanol) = 92.89 kJ ÷ 1367 <span class="unit">kJ mol-1</span> = 0.06795 mol</div><div class="worked__math"><i>m</i> = 0.06795 mol × 46.08 <span class="unit">g mol-1</span> = <strong>3.13 g</strong></div><p>If you forgot the efficiency you would get 1.41 g; multiplying by 0.450 instead of dividing gives 0.634 g. Less heat reaching the water means <em>more</em> fuel is needed.</p>
      solution: "<div class=\"worked__math\"><i>Q</i>(물) = 250 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 40.0 K = 41 800 J = 41.8 kJ</div><div class=\"worked__math\">연료가 방출한 열 = 41.8 kJ ÷ 0.450 = 92.89 kJ</div><div class=\"worked__math\"><i>n</i>(ethanol) = 92.89 kJ ÷ 1367 <span class=\"unit\">kJ mol-1</span> = 0.06795 mol</div><div class=\"worked__math\"><i>m</i> = 0.06795 mol × 46.08 <span class=\"unit\">g mol-1</span> = <strong>3.13 g</strong></div><p>효율을 잊으면 1.41 g이 나오고, 0.450으로 나누지 않고 곱하면 0.634 g이 나와요. 물에 전달되는 열이 적을수록 연료는 <em>더 많이</em> 필요해요.</p>",
    },

    // ── r1-1-q038 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q038": {
      // EN: <p>25.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid is mixed with 35.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> sodium hydroxide. The corrected temperature rise is 5.6 K.</p><p>Calculate the enthalpy change of neutralization, in <span class="unit">kJ mol-1</span>. Assume density 1.00 <span class="unit">g cm-3</span> and <i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>.</p>
      stem: "<p>1.00 <span class=\"unit\">mol dm-3</span> 염산 25.0 <span class=\"unit\">cm3</span>를 1.00 <span class=\"unit\">mol dm-3</span> 수산화 나트륨 35.0 <span class=\"unit\">cm3</span>와 섞어요. 보정한 온도 상승은 5.6 K이에요.</p><p>중화의 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. 밀도는 1.00 <span class=\"unit\">g cm-3</span>, <i>c</i> = 4.18 <span class=\"unit\">J g-1 K-1</span>이라고 가정해요.</p>",
      hints: [
        // EN: The amounts of acid and alkali are not equal. Which one runs out first?
        "산과 염기의 양이 같지 않아요. 어느 쪽이 먼저 다 쓰일까요?",
        // EN: Mass = total volume. <i>n</i> = amount of the limiting reactant, the acid.
        "질량 = 전체 부피예요. <i>n</i> = 한계 반응물인 산의 양이에요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(HCl) = 0.0250 mol; <i>n</i>(NaOH) = 0.0350 mol; 1 : 1, so HCl is limiting and 0.0250 mol H<sub>2</sub>O forms</div><div class="worked__math"><i>Q</i> = 60.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 5.6 K = 1404 J = 1.404 kJ</div><div class="worked__math">Δ<i>H</i> = −1.404 kJ ÷ 0.0250 mol = <strong>−56.2 <span class="unit">kJ mol-1</span></strong></div><p>Dividing by the amount of NaOH (the excess) gives −40.1 <span class="unit">kJ mol-1</span>, which is wrong: only 0.0250 mol of reaction happened.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(HCl) = 0.0250 mol; <i>n</i>(NaOH) = 0.0350 mol; 1 : 1이므로 HCl이 한계 반응물이고 H<sub>2</sub>O 0.0250 mol이 생성됨</div><div class=\"worked__math\"><i>Q</i> = 60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × 5.6 K = 1404 J = 1.404 kJ</div><div class=\"worked__math\">Δ<i>H</i> = −1.404 kJ ÷ 0.0250 mol = <strong>−56.2 <span class=\"unit\">kJ mol-1</span></strong></div><p>NaOH(과량)의 양으로 나누면 −40.1 <span class=\"unit\">kJ mol-1</span>이 나오는데 이는 틀린 값이에요. 실제로 일어난 반응은 0.0250 mol뿐이에요.</p>",
    },

    // ── r1-1-q039 · mcq · challenge · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q039": {
      // EN: <p>Experiment 1: 50 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid + 50 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali (reacting 1 : 1) gives a temperature rise Δ<i>T</i>.</p><p>Experiment 2: 100 <span class="unit">cm3</span> of the same acid + 50 <span class="unit">cm3</span> of the same alkali.</p><p>What is the temperature rise in experiment 2?</p>
      stem: "<p>실험 1: 1.0 <span class=\"unit\">mol dm-3</span> 산 50 <span class=\"unit\">cm3</span> + 1.0 <span class=\"unit\">mol dm-3</span> 염기 50 <span class=\"unit\">cm3</span>(1 : 1로 반응)에서 온도가 Δ<i>T</i> 올라요.</p><p>실험 2: 같은 산 100 <span class=\"unit\">cm3</span> + 같은 염기 50 <span class=\"unit\">cm3</span>.</p><p>실험 2의 온도 상승은 얼마일까요?</p>",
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
        "실험 2에서 한계 반응물은 무엇일까요? 방출되는 열은 달라질까요?",
        // EN: Compare the masses of solution: 100 g and 150 g.
        "용액의 질량을 비교해 보세요: 100 g과 150 g.",
      ],
      // EN: <p>The alkali is limiting in both, so the same 0.050 mol reacts and the same heat is released. In experiment 2 it is shared by 150 g instead of 100 g, so Δ<i>T</i> is 100/150 = ⅔ of the original.</p>
      solution: "<p>두 실험 모두 염기가 한계 반응물이므로 같은 0.050 mol이 반응하고 같은 열이 방출돼요. 실험 2에서는 그 열을 100 g이 아니라 150 g이 나눠 가지므로, Δ<i>T</i>는 원래의 100/150 = ⅔예요.</p>",
      misconception: {
        // EN (option A): The amount reacting is the same, so the heat released is the same, but it now warms 150 g instead of 100 g.
        "0": "반응하는 양이 같으므로 방출되는 열도 같지만, 이제는 100 g이 아니라 150 g을 데워야 해요.",
        // EN (option C): The extra acid has nothing to react with: the alkali is limiting in both experiments. More acid does not release more heat.
        "2": "남는 산은 반응할 상대가 없어요. 두 실험 모두 염기가 한계 반응물이에요. 산을 더 넣는다고 열이 더 나오지는 않아요.",
        // EN (option D): Doubling the acid does not double the reaction, because the alkali runs out. It only adds mass to warm.
        "3": "염기가 다 쓰이므로 산을 두 배로 한다고 반응이 두 배가 되지는 않아요. 데워야 할 질량만 늘어요.",
      },
    },

    // ── r1-1-q040 · short · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q040": {
      // EN: <p>A student finds Δ<i>H</i> = −190 <span class="unit">kJ mol-1</span> for the reaction of excess zinc with copper(II) sulfate solution in an open beaker. A literature value is −218 <span class="unit">kJ mol-1</span> (given).</p><p>(a) Calculate the percentage error. (b) State whether the main error is random or systematic, with a reason. (c) Suggest one improvement.</p>
      stem: "<p>한 학생이 열린 비커에서 과량의 아연과 황산 구리(II) 용액을 반응시켜 Δ<i>H</i> = −190 <span class=\"unit\">kJ mol-1</span>을 얻었어요. 문헌값은 −218 <span class=\"unit\">kJ mol-1</span>이에요(주어진 값).</p><p>(a) 백분율 오차를 계산하시오. (b) 주된 오차가 우연 오차인지 계통 오차인지 이유와 함께 쓰시오. (c) 개선책을 한 가지 제안하시오.</p>",
      hints: [
        // EN: % error = |experimental − literature| ÷ |literature| × 100.
        "% 오차 = |실험값 − 문헌값| ÷ |문헌값| × 100.",
        // EN: Does heat loss make the answer too big sometimes and too small at other times?
        "열 손실은 어떤 때는 답을 너무 크게, 어떤 때는 너무 작게 만들까요?",
      ],
      // EN: <div class="worked__math">% error = <span class="frac"><span>218 − 190</span><span>218</span></span> × 100 = 12.8 %</div><p>Heat loss always pushes the result the same way, so it is systematic. A random error would scatter results on both sides of the true value, and averaging repeats would reduce it.</p>
      solution: "<div class=\"worked__math\">% 오차 = <span class=\"frac\"><span>218 − 190</span><span>218</span></span> × 100 = 12.8 %</div><p>열 손실은 항상 결과를 같은 방향으로 치우치게 하므로 계통 오차예요. 우연 오차라면 결과가 참값의 양쪽으로 흩어지고, 반복 측정값을 평균하면 줄어들어요.</p>",
      // EN: <p>(a) % error = |−190 − (−218)| ÷ 218 × 100 = 12.8 % (13 %). (b) Systematic: heat loss to the surroundings always makes the measured temperature rise, and so |Δ<i>H</i>|, smaller, so repeating would not remove it. (c) Use an insulated (polystyrene) cup with a lid, and/or plot a temperature–time graph and extrapolate back to the time of mixing.</p>
      answer: "<p>(a) % 오차 = |−190 − (−218)| ÷ 218 × 100 = 12.8 %(13 %). (b) 계통 오차: 주위로의 열 손실은 항상 측정한 온도 상승과 |Δ<i>H</i>|를 작게 만들므로, 반복해도 없어지지 않는다. (c) 뚜껑이 있는 단열(폴리스타이렌) 컵을 쓰고, 그리고/또는 온도–시간 그래프를 그려 섞은 시각까지 외삽한다.</p>",
      markscheme: [
        // EN: (a) 12.8 % (accept 13 %).
        "(a) 12.8 %(13 %도 인정).",
        // EN: (b) Systematic, because heat loss always acts in the same direction (the result is always too small in magnitude).
        "(b) 계통 오차. 열 손실은 항상 같은 방향으로 작용하기 때문이다(결과가 항상 크기가 너무 작다).",
        // EN: (c) Insulated cup / lid / extrapolation of a temperature–time graph to the time of mixing. (Do not accept “repeat the experiment”.)
        "(c) 단열 컵 / 뚜껑 / 온도–시간 그래프를 섞은 시각까지 외삽. (“실험을 반복한다”는 인정하지 않음.)",
      ],
    },

    // ── r1-1-q041 · multi · challenge · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q041": {
      // EN: <p>A student burns a fuel in a spirit burner under a metal can of water. Select <strong>all</strong> the changes that would bring the measured enthalpy change of combustion closer to the literature value.</p>
      stem: "<p>한 학생이 금속 캔 속의 물 아래에서 알코올램프로 연료를 태워요. 측정한 연소 엔탈피 변화를 문헌값에 더 가깝게 만드는 변화를 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: Surround the burner and can with a draught shield.
        "램프와 캔을 바람막이로 둘러싼다.",
        // EN: Stir the water during heating.
        "가열하는 동안 물을 젓는다.",
        // EN: Raise the can higher above the flame.
        "캔을 불꽃에서 더 높이 띄운다.",
        // EN: Use a thermometer that reads to 0.01 °C instead of 0.1 °C.
        "0.1 °C 대신 0.01 °C까지 읽는 온도계를 쓴다.",
        // EN: Put a lid on the can.
        "캔에 뚜껑을 덮는다.",
      ],
      hints: [
        // EN: The main error is heat loss. Which changes reduce it or spread the heat through the water better?
        "주된 오차는 열 손실이에요. 어떤 변화가 열 손실을 줄이거나 열이 물 전체에 더 잘 퍼지게 할까요?",
      ],
      // EN: <p>A draught shield and a lid reduce heat loss to the air. Stirring spreads the heat evenly so the thermometer reads the true average temperature of the water. A more precise thermometer improves precision, not accuracy, and a higher can loses more heat.</p>
      solution: "<p>바람막이와 뚜껑은 공기로의 열 손실을 줄여요. 물을 저으면 열이 고르게 퍼져서 온도계가 물의 참된 평균 온도를 읽어요. 더 정밀한 온도계는 정확도가 아니라 정밀도를 높일 뿐이고, 캔을 더 높이 띄우면 열 손실이 더 커져요.</p>",
      misconception: {
        // EN (option C): Raising the can lets more of the hot gas escape around it, so even less heat reaches the water.
        "2": "캔을 높이 띄우면 뜨거운 기체가 캔 주위로 더 많이 빠져나가 물에 전달되는 열이 더 줄어요.",
        // EN (option D): A more precise thermometer reduces the random uncertainty in Δ<i>T</i>, but it does nothing about heat loss, which is the main (systematic) error.
        "3": "더 정밀한 온도계는 Δ<i>T</i>의 우연 불확도를 줄이지만, 주된 (계통) 오차인 열 손실은 전혀 해결하지 못해요.",
      },
    },

    // ── r1-1-q042 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q042": {
      // EN: <p>The enthalpy change for dissolving ammonium nitrate, <span class="chem">NH4NO3</span> (<i>M</i> = 80.06 <span class="unit">g mol-1</span>), is +25.7 <span class="unit">kJ mol-1</span> (given).</p><p>6.00 g of ammonium nitrate is dissolved in 60.0 g of water at 21.0 °C in a perfectly insulated cup. Predict the final temperature, in °C. Use the mass of water as <i>m</i>.</p>
      stem: "<p>질산 암모늄 <span class=\"chem\">NH4NO3</span>(<i>M</i> = 80.06 <span class=\"unit\">g mol-1</span>)이 용해될 때의 엔탈피 변화는 +25.7 <span class=\"unit\">kJ mol-1</span>이에요(주어진 값).</p><p>완전히 단열된 컵에서 질산 암모늄 6.00 g을 21.0 °C의 물 60.0 g에 녹여요. 나중 온도를 °C 단위로 예측하시오 (predict). <i>m</i>은 물의 질량을 써요.</p>",
      hints: [
        // EN: Find <i>n</i>, then the energy absorbed by the dissolving: 25.7 kJ per mole.
        "<i>n</i>을 구한 다음, 용해가 흡수하는 에너지(몰당 25.7 kJ)를 구해요.",
        // EN: That energy is taken from the water. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>), and the temperature goes down.
        "그 에너지는 물에서 가져가요. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>)이고, 온도는 내려가요.",
      ],
      // EN: <div class="worked__math"><i>n</i> = 6.00 ÷ 80.06 = 0.07494 mol</div><div class="worked__math">energy absorbed = 0.07494 mol × 25.7 <span class="unit">kJ mol-1</span> = 1.926 kJ = 1926 J</div><div class="worked__math">fall in temperature = <span class="frac"><span>1926 J</span><span>60.0 g × 4.18 <span class="unit">J g-1 K-1</span></span></span> = 7.68 K</div><div class="worked__math">final temperature = 21.0 − 7.68 = <strong>13.3 °C</strong></div><p>A positive Δ<i>H</i> means the water is cooled. If you added 7.68 you got the direction wrong.</p>
      solution: "<div class=\"worked__math\"><i>n</i> = 6.00 ÷ 80.06 = 0.07494 mol</div><div class=\"worked__math\">흡수한 에너지 = 0.07494 mol × 25.7 <span class=\"unit\">kJ mol-1</span> = 1.926 kJ = 1926 J</div><div class=\"worked__math\">온도 하강 = <span class=\"frac\"><span>1926 J</span><span>60.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span></span></span> = 7.68 K</div><div class=\"worked__math\">나중 온도 = 21.0 − 7.68 = <strong>13.3 °C</strong></div><p>Δ<i>H</i>가 양수이면 물이 차가워져요. 7.68을 더했다면 방향을 잘못 안 거예요.</p>",
    },

    // ── r1-1-q043 · numeric · challenge · SL · Reactivity 1.1.4 · 4 marks
    "r1-1-q043": {
      // EN: <p>5.00 g of ammonium chloride, <span class="chem">NH4Cl</span>, is added at 2.0 min to 50.0 g of water that has been steady at 22.0 °C. Readings:</p><div class="table-scroll"><table class="data"><caption>Temperature readings after adding the solid</caption><thead><tr><th scope="col" class="num">time / min</th><th scope="col" class="num">temperature / °C</th></tr></thead><tbody><tr><td class="num">3.0</td><td class="num">16.4</td></tr><tr><td class="num">4.0</td><td class="num">16.6</td></tr><tr><td class="num">5.0</td><td class="num">16.8</td></tr><tr><td class="num">6.0</td><td class="num">17.0</td></tr><tr><td class="num">7.0</td><td class="num">17.2</td></tr></tbody></table></div><p>By extrapolating to the time of mixing, calculate the enthalpy change of solution of ammonium chloride, in <span class="unit">kJ mol-1</span>. Use the mass of water as <i>m</i>. <i>A</i><sub>r</sub>: N = 14.01, H = 1.01, Cl = 35.45.</p>
      stem: "<p>2.0 min에 염화 암모늄 <span class=\"chem\">NH4Cl</span> 5.00 g을 22.0 °C로 일정한 물 50.0 g에 넣어요. 눈금:</p><div class=\"table-scroll\"><table class=\"data\"><caption>고체를 넣은 뒤의 온도 눈금</caption><thead><tr><th scope=\"col\" class=\"num\">시간 / min</th><th scope=\"col\" class=\"num\">온도 / °C</th></tr></thead><tbody><tr><td class=\"num\">3.0</td><td class=\"num\">16.4</td></tr><tr><td class=\"num\">4.0</td><td class=\"num\">16.6</td></tr><tr><td class=\"num\">5.0</td><td class=\"num\">16.8</td></tr><tr><td class=\"num\">6.0</td><td class=\"num\">17.0</td></tr><tr><td class=\"num\">7.0</td><td class=\"num\">17.2</td></tr></tbody></table></div><p>섞은 시각까지 외삽하여 염화 암모늄의 용해 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오. <i>m</i>은 물의 질량을 써요. <i>A</i><sub>r</sub>: N = 14.01, H = 1.01, Cl = 35.45.</p>",
      hints: [
        // EN: After the lowest point the solution warms by 0.2 °C per minute as it gains heat from the room. Extrapolate this line back to 2.0 min.
        "가장 낮은 지점 이후 용액은 실내에서 열을 얻어 매분 0.2 °C씩 따뜻해져요. 이 직선을 2.0 min까지 거꾸로 외삽해요.",
        // EN: At 2.0 min the line reads 16.2 °C, so Δ<i>T</i> = 16.2 − 22.0. Then <i>Q</i>, <i>n</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "2.0 min에서 직선은 16.2 °C를 가리키므로 Δ<i>T</i> = 16.2 − 22.0이에요. 그다음 <i>Q</i>, <i>n</i>, Δ<i>H</i> = −<i>Q</i>/<i>n</i>을 구해요.",
      ],
      // EN: <div class="worked__math">extrapolated temperature at 2.0 min = 16.4 − 0.2 = 16.2 °C</div><div class="worked__math">Δ<i>T</i> = 16.2 − 22.0 = −5.8 K</div><div class="worked__math"><i>Q</i> = 50.0 g × 4.18 <span class="unit">J g-1 K-1</span> × (−5.8 K) = −1212 J = −1.212 kJ</div><div class="worked__math"><i>M</i>(NH<sub>4</sub>Cl) = 14.01 + 4(1.01) + 35.45 = 53.50 <span class="unit">g mol-1</span>; <i>n</i> = 5.00 ÷ 53.50 = 0.09346 mol</div><div class="worked__math">Δ<i>H</i> = −(−1.212 kJ) ÷ 0.09346 mol = <strong>+13.0 <span class="unit">kJ mol-1</span></strong></div><p>Using the lowest reading only (Δ<i>T</i> = −5.6 K) gives +12.5 <span class="unit">kJ mol-1</span>. The extrapolation corrects for heat gained from the room while the solid was still dissolving.</p>
      solution: "<div class=\"worked__math\">2.0 min에서 외삽한 온도 = 16.4 − 0.2 = 16.2 °C</div><div class=\"worked__math\">Δ<i>T</i> = 16.2 − 22.0 = −5.8 K</div><div class=\"worked__math\"><i>Q</i> = 50.0 g × 4.18 <span class=\"unit\">J g-1 K-1</span> × (−5.8 K) = −1212 J = −1.212 kJ</div><div class=\"worked__math\"><i>M</i>(NH<sub>4</sub>Cl) = 14.01 + 4(1.01) + 35.45 = 53.50 <span class=\"unit\">g mol-1</span>; <i>n</i> = 5.00 ÷ 53.50 = 0.09346 mol</div><div class=\"worked__math\">Δ<i>H</i> = −(−1.212 kJ) ÷ 0.09346 mol = <strong>+13.0 <span class=\"unit\">kJ mol-1</span></strong></div><p>가장 낮은 눈금만 쓰면(Δ<i>T</i> = −5.6 K) +12.5 <span class=\"unit\">kJ mol-1</span>이 나와요. 외삽은 고체가 아직 녹는 동안 실내에서 얻은 열을 보정해 줘요.</p>",
    },

  }
});
