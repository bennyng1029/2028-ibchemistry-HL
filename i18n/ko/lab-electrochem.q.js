/* lab-electrochem — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-electrochem', {
  questions: {

    // ── lab-electrochem-q001 · mcq · foundation · SL · Reactivity 3.2.6 · 1 mark
    "lab-electrochem-q001": {
      // EN: <p>In a voltaic cell, a salt bridge joins the two half-cells. What is its main function?</p>
      stem: "<p>볼타 전지에서 염다리는 두 반쪽 전지를 연결해요. 염다리의 주된 기능은 무엇일까요?</p>",
      options: [
        // EN: It lets electrons travel from one half-cell to the other.
        "전자가 한 반쪽 전지에서 다른 반쪽 전지로 이동하게 한다.",
        // EN: It lets ions move between the half-cells, so that charge does not build up and the circuit is complete.
        "이온이 반쪽 전지 사이를 이동하게 해서 전하가 쌓이지 않게 하고 회로를 완성한다.",
        // EN: It supplies the electrons that flow round the circuit.
        "회로를 따라 흐르는 전자를 공급한다.",
        // EN: It increases the voltage of the cell.
        "전지의 전압을 높인다.",
      ],
      hints: [
        // EN: What carries the charge through the solutions, and what would happen to the charge in each beaker without a bridge?
        "용액 속에서는 무엇이 전하를 운반할까요? 염다리가 없으면 각 비커의 전하는 어떻게 될까요?",
      ],
      // EN: <p>Electrons flow through the external wire. Ions flow through the salt bridge: anions towards the anode half-cell and cations towards the cathode half-cell. This stops positive charge building up around the anode and negative charge around the cathode, so the reaction can continue.</p>
      solution: "<p>전자는 바깥 도선을 따라 흘러요. 이온은 염다리를 따라 이동해요. 음이온은 애노드 쪽 반쪽 전지로, 양이온은 캐소드 쪽 반쪽 전지로 움직여요. 그래서 애노드 주변에 양전하가, 캐소드 주변에 음전하가 쌓이지 않아 반응이 계속될 수 있어요.</p>",
      misconception: {
        // EN (option A): Electrons move only in the metal wire. In the solutions and the salt bridge, the charge is carried by ions.
        "0": "전자는 금속 도선에서만 움직여요. 용액과 염다리에서는 이온이 전하를 운반해요.",
        // EN (option C): The electrons come from the metal that is oxidized at the anode, not from the salt bridge.
        "2": "전자는 염다리가 아니라 애노드에서 산화되는 금속에서 나와요.",
        // EN (option D): The salt bridge completes the circuit. The voltage is set by the two half-cells, not by the bridge.
        "3": "염다리는 회로를 완성해 줄 뿐이에요. 전압은 염다리가 아니라 두 반쪽 전지로 정해져요.",
      },
    },

    // ── lab-electrochem-q002 · mcq · foundation · SL · Reactivity 3.2.5, 3.2.6 · 1 mark
    "lab-electrochem-q002": {
      // EN: <p>A voltaic cell is made from zinc in <span class="chem">Zn^2+(aq)</span> and copper in <span class="chem">Cu^2+(aq)</span>, joined by a salt bridge and a wire through a voltmeter. Zinc is more reactive than copper. Which statement is correct?</p>
      stem: "<p><span class=\"chem\">Zn^2+(aq)</span>에 담근 아연과 <span class=\"chem\">Cu^2+(aq)</span>에 담근 구리를 염다리와 전압계가 달린 도선으로 연결해 볼타 전지를 만들었어요. 아연은 구리보다 반응성이 커요. 옳은 설명은 무엇일까요?</p>",
      options: [
        // EN: Copper is the anode, and it is the negative electrode.
        "구리가 애노드이고, 음극이다.",
        // EN: Electrons flow through the salt bridge from the copper half-cell to the zinc half-cell.
        "전자는 염다리를 통해 구리 반쪽 전지에서 아연 반쪽 전지로 흐른다.",
        // EN: Zinc is the cathode, where zinc ions are reduced.
        "아연이 캐소드이고, 아연 이온이 환원된다.",
        // EN: Electrons flow through the wire from the zinc electrode to the copper electrode.
        "전자는 도선을 통해 아연 전극에서 구리 전극으로 흐른다.",
      ],
      hints: [
        // EN: Oxidation happens at the anode. Which metal is oxidized?
        "산화는 애노드에서 일어나요. 어느 금속이 산화될까요?",
      ],
      // EN: <p>Zinc is oxidized: <span class="chem">Zn(s) -> Zn^2+(aq) + 2e-</span>, so zinc is the anode (negative electrode). The electrons travel through the external wire to the copper, where <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>, so copper is the cathode (positive electrode).</p>
      solution: "<p>아연이 산화돼요: <span class=\"chem\">Zn(s) -> Zn^2+(aq) + 2e-</span>. 그래서 아연이 애노드(음극)예요. 전자는 바깥 도선을 따라 구리로 이동하고, 구리에서 <span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span> 반응이 일어나요. 그래서 구리가 캐소드(양극)예요.</p>",
      misconception: {
        // EN (option A): The more reactive metal, zinc, is oxidized, so zinc is the anode. Copper ions are reduced at the copper cathode.
        "0": "반응성이 더 큰 금속인 아연이 산화되므로 아연이 애노드예요. 구리 이온은 구리 캐소드에서 환원돼요.",
        // EN (option B): Electrons never enter the salt bridge. They go through the wire, and ions move in the bridge.
        "1": "전자는 염다리로 들어가지 않아요. 전자는 도선을 따라 흐르고, 염다리에서는 이온이 움직여요.",
        // EN (option C): Reduction takes place at the cathode, but it is copper(II) ions that are reduced here. Zinc metal is oxidized at the anode.
        "2": "환원은 캐소드에서 일어나는 것이 맞지만, 여기서 환원되는 것은 구리(II) 이온이에요. 아연 금속은 애노드에서 산화돼요.",
      },
    },

    // ── lab-electrochem-q003 · mcq · exam · SL · Reactivity 3.2.3, 3.2.6 · 1 mark
    "lab-electrochem-q003": {
      // EN: <p>A student builds two cells with 1.0 mol dm<sup>−3</sup> solutions and a salt bridge. In each, the red (+) lead of a digital voltmeter is connected to the first metal named. The voltmeter reads positive when the red lead is on the positive electrode.</p><div class="table-scroll"><table class="data"><caption>Voltmeter readings</caption><thead><tr><th scope="col">Red lead on / black lead on</th><th scope="col" class="num">Reading / V</th></tr></thead><tbody><tr><td>Cu / Fe</td><td class="num">+0.78</td></tr><tr><td>Fe / Zn</td><td class="num">+0.31</td></tr></tbody></table></div><p>Which row gives the three metals in order of decreasing reactivity?</p>
      stem: "<p>한 학생이 1.0 mol dm<sup>−3</sup> 용액과 염다리로 전지 두 개를 만들었어요. 각 전지에서 디지털 전압계의 빨간색(+) 도선은 먼저 쓴 금속에 연결했어요. 빨간 도선이 양극에 연결되면 전압계는 양수를 가리켜요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>전압계 측정값</caption><thead><tr><th scope=\"col\">빨간 도선 / 검은 도선 연결</th><th scope=\"col\" class=\"num\">측정값 / V</th></tr></thead><tbody><tr><td>Cu / Fe</td><td class=\"num\">+0.78</td></tr><tr><td>Fe / Zn</td><td class=\"num\">+0.31</td></tr></tbody></table></div><p>세 금속을 반응성이 큰 것부터 순서대로 나열한 것은 어느 것일까요?</p>",
      options: [
        // EN: Zn, Fe, Cu
        "Zn, Fe, Cu",
        // EN: Cu, Fe, Zn
        "Cu, Fe, Zn",
        // EN: Fe, Zn, Cu
        "Fe, Zn, Cu",
        // EN: Zn, Cu, Fe
        "Zn, Cu, Fe",
      ],
      hints: [
        // EN: A positive reading means the lead on the first metal is on the positive electrode (the cathode). The more reactive metal is the negative electrode (the anode).
        "눈금이 양수이면 먼저 쓴 금속에 연결한 도선이 양극(캐소드)에 있는 거예요. 반응성이 더 큰 금속은 음극(애노드)이에요.",
      ],
      // EN: <p>Cell 1: copper is positive (cathode), so iron is the anode: Fe is more reactive than Cu. Cell 2: iron is positive (cathode), so zinc is the anode: Zn is more reactive than Fe.</p><div class="worked__math">Zn &gt; Fe &gt; Cu</div>
      solution: "<p>전지 1: 구리가 양극(캐소드)이므로 철이 애노드예요. Fe가 Cu보다 반응성이 커요. 전지 2: 철이 양극(캐소드)이므로 아연이 애노드예요. Zn이 Fe보다 반응성이 커요.</p><div class=\"worked__math\">Zn &gt; Fe &gt; Cu</div>",
      misconception: {
        // EN (option B): This is the reverse order. A positive reading means the red lead is on the positive electrode, which is the less reactive metal.
        "1": "반대 순서예요. 눈금이 양수이면 빨간 도선이 양극에 연결된 거고, 양극은 반응성이 더 작은 금속이에요.",
        // EN (option C): In the second cell iron is the positive electrode, so it is the less reactive of iron and zinc.
        "2": "두 번째 전지에서 철은 양극이므로, 철과 아연 중에서 반응성이 더 작은 금속이에요.",
        // EN (option D): In the first cell copper is the positive electrode and iron the negative one, so iron is more reactive than copper.
        "3": "첫 번째 전지에서 구리가 양극이고 철이 음극이므로, 철이 구리보다 반응성이 커요.",
      },
    },

    // ── lab-electrochem-q004 · numeric · exam · SL · Tool 3: uncertainties · 1 mark
    "lab-electrochem-q004": {
      // EN: <p>A digital voltmeter shows 0.74 V for an iron–copper cell. The uncertainty of the voltmeter is ±0.01 V. Calculate the percentage uncertainty of this reading.</p>
      stem: "<p>디지털 전압계가 철–구리 전지에서 0.74 V를 가리켜요. 전압계의 불확도는 ±0.01 V예요. 이 측정값의 백분율 불확도를 계산하세요.</p>",
      hints: [
        // EN: Percentage uncertainty = absolute uncertainty ÷ measured value × 100.
        "백분율 불확도 = 절대 불확도 ÷ 측정값 × 100.",
      ],
      // EN: <div class="worked__math">% uncertainty = 0.01 ÷ 0.74 × 100 = 1.35 %</div><p>About <strong>1.4 %</strong> (or 1 % to one significant figure).</p>
      solution: "<div class=\"worked__math\">% 불확도 = 0.01 ÷ 0.74 × 100 = 1.35 %</div><p>약 <strong>1.4 %</strong>예요(유효 숫자 1자리로는 1 %).</p>",
    },

    // ── lab-electrochem-q005 · short · exam · SL · Reactivity 3.2.6 · 2 marks
    "lab-electrochem-q005": {
      // EN: <p>A student sets up a zinc–copper cell but forgets the salt bridge. The voltmeter reads 0.00 V. Explain this reading.</p>
      stem: "<p>한 학생이 아연–구리 전지를 만들었는데 염다리를 빠뜨렸어요. 전압계는 0.00 V를 가리켜요. 이 측정값을 설명하세요.</p>",
      hints: [
        // EN: Think about the ions in each beaker once electrons have left one electrode and arrived at the other.
        "한 전극에서 전자가 나가 다른 전극에 도착한 뒤, 각 비커 속 이온은 어떻게 될지 생각해 보세요.",
      ],
      // EN: <p>Without the salt bridge the circuit is not complete: ions cannot move between the half-cells. As soon as a few electrons move, charge builds up in each half-cell (positive around the anode, negative around the cathode), which stops any more electrons flowing, so there is no sustained current and no voltage is measured.</p>
      answer: "<p>염다리가 없으면 회로가 완성되지 않아서 이온이 반쪽 전지 사이를 이동할 수 없어요. 전자 몇 개가 이동하자마자 각 반쪽 전지에 전하가 쌓여서(애노드 주변은 양전하, 캐소드 주변은 음전하) 더 이상 전자가 흐르지 못해요. 그래서 지속적인 전류가 없고 전압도 측정되지 않아요.</p>",
      markscheme: [
        // EN: The circuit is incomplete / there is no path for ions to move between the half-cells.
        "회로가 완성되지 않았다 / 이온이 반쪽 전지 사이를 이동할 경로가 없다.",
        // EN: Charge would build up in each half-cell (excess positive ions near the anode, excess negative charge near the cathode), so the reaction cannot continue / no current flows. Accept: ions cannot flow to balance the charge.
        "각 반쪽 전지에 전하가 쌓여(애노드 근처에는 양이온이 남고, 캐소드 근처에는 음전하가 남음) 반응이 계속될 수 없다 / 전류가 흐르지 않는다. 인정: 전하의 균형을 맞출 이온이 흐를 수 없다.",
      ],
    },

    // ── lab-electrochem-q006 · mcq · foundation · SL · Tool 1: safety · 1 mark
    "lab-electrochem-q006": {
      // EN: <p>A student prepares voltaic cells with solutions of copper(II) sulfate and silver nitrate. Which precaution is the most appropriate?</p>
      stem: "<p>한 학생이 황산 구리(II) 용액과 질산 은 용액으로 볼타 전지를 만들려고 해요. 가장 알맞은 안전 수칙은 무엇일까요?</p>",
      options: [
        // EN: Hold the metal strips with bare hands, because the solutions are only at 1.0 mol dm<sup>−3</sup>.
        "용액이 1.0 mol dm<sup>−3</sup>밖에 안 되므로 금속 조각을 맨손으로 잡는다.",
        // EN: Heat the solutions to make the voltage steadier.
        "전압이 더 안정되도록 용액을 가열한다.",
        // EN: Wear eye protection, avoid skin contact, and wash hands afterwards. Collect the used solutions for disposal.
        "보안경을 쓰고, 피부에 닿지 않게 하고, 실험 후 손을 씻는다. 쓴 용액은 모아서 폐기한다.",
        // EN: Pour the leftover silver nitrate solution down the sink with plenty of water.
        "남은 질산 은 용액은 물을 많이 틀고 싱크대에 버린다.",
      ],
      hints: [
        // EN: Think about the hazards of the solutions, and what is done with metal ions that are harmful to the environment.
        "용액이 어떤 위험이 있는지, 환경에 해로운 금속 이온은 어떻게 처리하는지 생각해 보세요.",
      ],
      // EN: <p>Eye protection, avoiding skin contact, washing hands and collecting waste solutions are the sensible precautions. Heating is unnecessary, and metal-ion solutions should not go down the drain.</p>
      solution: "<p>보안경을 쓰고, 피부에 닿지 않게 하고, 손을 씻고, 폐용액을 모으는 것이 알맞은 안전 수칙이에요. 가열은 필요 없고, 금속 이온 용액은 하수구에 버리면 안 돼요.</p>",
      misconception: {
        // EN (option A): Copper(II) sulfate is harmful and silver nitrate stains skin and is corrosive to the eyes, even at 1.0 mol dm<sup>−3</sup>. Avoid skin contact.
        "0": "황산 구리(II)는 해롭고, 질산 은은 1.0 mol dm<sup>−3</sup>에서도 피부를 물들이고 눈에 부식성이 있어요. 피부에 닿지 않게 하세요.",
        // EN (option B): Heating is unnecessary and adds a hazard. It would also change the voltage, because a cell voltage depends on temperature.
        "1": "가열은 필요 없고 위험만 늘려요. 전지의 전압은 온도에 따라 달라지므로 전압도 바뀌어요.",
        // EN (option D): Silver compounds are toxic to aquatic life. The leftover solution is collected for disposal, not poured down the sink.
        "3": "은 화합물은 수생 생물에 독성이 있어요. 남은 용액은 싱크대에 붓지 않고 모아서 폐기해요.",
      },
    },

    // ── lab-electrochem-q007 · short · exam · SL · Tool 1: variables · 2 marks
    "lab-electrochem-q007": {
      // EN: <p>A student measures the voltage of several voltaic cells, each made from two different metals, to compare the reactivity of the metals. State <strong>two</strong> variables that must be controlled, and how each is controlled.</p>
      stem: "<p>한 학생이 금속의 반응성을 비교하려고, 서로 다른 두 금속으로 만든 여러 볼타 전지의 전압을 측정해요. 통제해야 하는 변수 <strong>두 가지</strong>를 쓰고, 각각을 어떻게 통제하는지 쓰세요.</p>",
      hints: [
        // EN: The independent variable is the pair of metals. What else changes the voltage of a cell?
        "독립변수는 금속의 짝이에요. 그 밖에 전지의 전압을 바꾸는 것은 무엇일까요?",
      ],
      // EN: <p>Concentration of the metal-ion solutions: use 1.0 mol dm<sup>−3</sup> for every half-cell (made up from the same stock solutions). Temperature: do all measurements at room temperature (or in a water bath at the same temperature). Also acceptable: the same type of salt bridge (the same KNO<sub>3</sub> solution), surface area / cleaning of the electrodes, the same voltmeter.</p>
      answer: "<p>금속 이온 용액의 농도: 모든 반쪽 전지에서 같은 원액으로 만든 1.0 mol dm<sup>−3</sup> 용액을 써요. 온도: 모든 측정을 실온(또는 같은 온도의 물중탕)에서 해요. 그 밖에 인정되는 답: 같은 종류의 염다리(같은 KNO<sub>3</sub> 용액), 전극의 표면적 / 닦는 방법, 같은 전압계.</p>",
      markscheme: [
        // EN: Concentration of the ion solutions kept the same, for example all 1.0 mol dm<sup>−3</sup>. (Do not accept: “amount of solution” alone.)
        "이온 용액의 농도를 같게 유지한다. 예: 모두 1.0 mol dm<sup>−3</sup>. (인정하지 않음: “용액의 양”만 쓴 경우.)",
        // EN: A second controlled variable with a method, for example temperature (same room temperature), the same salt bridge solution, the same voltmeter or the electrodes cleaned in the same way.
        "방법과 함께 쓴 두 번째 통제 변수. 예: 온도(같은 실온), 같은 염다리 용액, 같은 전압계, 같은 방법으로 닦은 전극.",
      ],
    },

    // ── lab-electrochem-q008 · short · exam · SL · Tool 1: evaluation · 2 marks
    "lab-electrochem-q008": {
      // EN: <p>A student finds that the voltage readings for a magnesium–copper cell are different every time the cell is set up, and the voltmeter reading drifts for the first half minute. Suggest <strong>two</strong> changes to the method that would make the results more reliable, and say why each helps.</p>
      stem: "<p>한 학생이 마그네슘–구리 전지를 만들 때마다 전압 측정값이 달라지고, 처음 30초 동안 전압계 눈금이 계속 변하는 것을 발견했어요. 결과를 더 믿을 수 있게 하려면 방법을 어떻게 바꾸면 좋을지 <strong>두 가지</strong> 제안하고, 각각이 왜 도움이 되는지 쓰세요.</p>",
      hints: [
        // EN: Magnesium ribbon is covered by a layer of oxide. Which kind of error does repeating and averaging reduce?
        "마그네슘 리본은 산화물 막으로 덮여 있어요. 반복하고 평균을 내면 어떤 종류의 오차가 줄어들까요?",
      ],
      // EN: <p>Clean the metal strips with emery paper before use: this removes the oxide layer, which otherwise lowers and varies the voltage. Wait for the reading to settle and repeat each measurement with fresh solutions and a fresh salt bridge, then take a mean: this reduces random errors. (Also acceptable: use the same concentration and temperature each time; use a high-resistance digital voltmeter and connect for the same time before reading.)</p>
      answer: "<p>사용하기 전에 금속 조각을 사포로 닦아요. 그러면 전압을 낮추고 들쭉날쭉하게 만드는 산화물 막이 제거돼요. 눈금이 안정될 때까지 기다리고, 새 용액과 새 염다리로 각 측정을 반복한 뒤 평균을 내요. 그러면 우연 오차가 줄어요. (그 밖에 인정되는 답: 매번 같은 농도와 온도를 쓴다. 저항이 큰 디지털 전압계를 쓰고 같은 시간 동안 연결한 뒤 읽는다.)</p>",
      markscheme: [
        // EN: A change that removes a source of error, such as cleaning the electrodes (removing the oxide film), with a reason.
        "전극을 닦아서(산화물 막을 제거해서) 오차의 원인을 없애는 것처럼, 오차의 원인을 제거하는 변경과 그 이유.",
        // EN: A second, different change, such as repeating the readings and taking a mean (reduces random error), using fresh salt bridge and solutions, or waiting for a steady reading, with a reason. Do not accept: “be more careful” or “use more accurate equipment”.
        "다른 두 번째 변경. 예: 측정을 반복해서 평균 내기(우연 오차 감소), 새 염다리와 새 용액 쓰기, 눈금이 안정될 때까지 기다리기, 그리고 그 이유. 인정하지 않음: “더 조심한다”, “더 정확한 장비를 쓴다”.",
      ],
    },

    // ── lab-electrochem-q009 · mcq · challenge · SL · Reactivity 3.2.6 (extension, not required by the guide) · 1 mark
    "lab-electrochem-q009": {
      // EN: <p>A zinc–copper cell with both solutions at 1.0 mol dm<sup>−3</sup> gives 1.06 V. The copper(II) sulfate solution is then diluted to 0.010 mol dm<sup>−3</sup>, and nothing else is changed. The cell reaction is <span class="chem">Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)</span>. What happens to the voltage?</p>
      stem: "<p>두 용액의 농도가 모두 1.0 mol dm<sup>−3</sup>인 아연–구리 전지의 전압이 1.06 V예요. 그다음 황산 구리(II) 용액을 0.010 mol dm<sup>−3</sup>으로 묽히고 다른 것은 바꾸지 않았어요. 전지 반응은 <span class=\"chem\">Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)</span>예요. 전압은 어떻게 될까요?</p>",
      options: [
        // EN: It increases, because there are fewer copper ions to accept electrons.
        "전자를 받을 구리 이온이 줄어들므로 높아진다.",
        // EN: It decreases, because the reaction is less strongly driven forwards when there are fewer <span class="chem">Cu^2+</span> ions.
        "<span class=\"chem\">Cu^2+</span> 이온이 줄어들면 반응이 정반응 쪽으로 덜 강하게 진행되므로 낮아진다.",
        // EN: It stays the same, because the metals have not changed.
        "금속이 바뀌지 않았으므로 그대로이다.",
        // EN: It becomes negative, because copper becomes the anode.
        "구리가 애노드가 되므로 음수가 된다.",
      ],
      hints: [
        // EN: Use Le Chatelier’s principle on the cell reaction: what does removing a reactant do to the position of equilibrium?
        "전지 반응에 르 샤틀리에 원리를 적용해 보세요. 반응물을 줄이면 평형의 위치는 어떻게 될까요?",
      ],
      // EN: <p>Lowering the concentration of a reactant (<span class="chem">Cu^2+</span>) pushes the reaction less far towards the products, so the cell voltage is lower than 1.06 V. It is still positive, and zinc is still the anode. The quantitative relationship (the Nernst equation) is not in the IB course; only this trend is a sensible prediction.</p>
      solution: "<p>반응물(<span class=\"chem\">Cu^2+</span>)의 농도를 낮추면 반응이 생성물 쪽으로 덜 진행되므로, 전지의 전압은 1.06 V보다 낮아져요. 전압은 여전히 양수이고, 아연이 여전히 애노드예요. 정량적인 관계(네른스트 식)는 IB 과정에 없어요. 이런 경향만 합리적으로 예측하면 돼요.</p>",
      misconception: {
        // EN (option A): Fewer reactant ions make the forward reaction less favourable, so the voltage falls.
        "0": "반응물 이온이 줄어들면 정반응이 덜 유리해지므로 전압이 낮아져요.",
        // EN (option C): The standard potential belongs to the metals, but the actual cell voltage also depends on the concentrations of the ions.
        "2": "표준 전위는 금속에 따라 정해지지만, 실제 전지의 전압은 이온의 농도에도 영향을 받아요.",
        // EN (option D): Zinc is still much more reactive than copper in dilute solution. The voltage falls a little, but zinc remains the anode.
        "3": "묽은 용액에서도 아연은 구리보다 훨씬 반응성이 커요. 전압은 조금 낮아지지만 아연은 여전히 애노드예요.",
      },
    },

    // ── lab-electrochem-q010 · numeric · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "lab-electrochem-q010": {
      // EN: <p>A cell is made from magnesium in <span class="chem">Mg^2+(aq)</span> and silver in <span class="chem">Ag+(aq)</span> under standard conditions. Use the textbook values E<sup>⦵</sup>(<span class="chem">Mg^2+/Mg</span>) = −2.37 V and E<sup>⦵</sup>(<span class="chem">Ag+/Ag</span>) = +0.80 V. Calculate E<sup>⦵</sup><sub>cell</sub> in V.</p>
      stem: "<p>표준 조건에서 <span class=\"chem\">Mg^2+(aq)</span>에 담근 마그네슘과 <span class=\"chem\">Ag+(aq)</span>에 담근 은으로 전지를 만들었어요. 교과서 값 E<sup>⦵</sup>(<span class=\"chem\">Mg^2+/Mg</span>) = −2.37 V와 E<sup>⦵</sup>(<span class=\"chem\">Ag+/Ag</span>) = +0.80 V를 쓰세요. E<sup>⦵</sup><sub>cell</sub>을 V 단위로 계산하세요.</p>",
      hints: [
        // EN: E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). Which half-cell is the cathode?
        "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). 어느 반쪽 전지가 캐소드일까요?",
      ],
      // EN: <div class="worked__math">Cathode: Ag (+0.80 V). Anode: Mg (−2.37 V).</div><div class="worked__math">E<sup>⦵</sup><sub>cell</sub> = +0.80 − (−2.37) = <b>+3.17 V</b></div><p>Do not multiply the silver value by 2: E<sup>⦵</sup> does not depend on how many moles of electrons the equation shows.</p>
      solution: "<div class=\"worked__math\">캐소드: Ag (+0.80 V). 애노드: Mg (−2.37 V).</div><div class=\"worked__math\">E<sup>⦵</sup><sub>cell</sub> = +0.80 − (−2.37) = <b>+3.17 V</b></div><p>은의 값에 2를 곱하지 마세요. E<sup>⦵</sup>은 반응식에 나타난 전자의 몰수에 따라 달라지지 않아요.</p>",
    },

    // ── lab-electrochem-q011 · mcq · exam · AHL · Reactivity 3.2.13, Tool 3 · 1 mark
    "lab-electrochem-q011": {
      // EN: <p>A student measures a zinc–copper cell with 1.0 mol dm<sup>−3</sup> solutions at room temperature. Three readings are 1.05 V, 1.07 V and 1.06 V (voltmeter uncertainty ±0.01 V). The textbook value of E<sup>⦵</sup><sub>cell</sub> is 1.10 V. Which conclusion is best?</p>
      stem: "<p>한 학생이 1.0 mol dm<sup>−3</sup> 용액으로 만든 아연–구리 전지를 실온에서 측정했어요. 세 번의 측정값은 1.05 V, 1.07 V, 1.06 V(전압계 불확도 ±0.01 V)예요. E<sup>⦵</sup><sub>cell</sub>의 교과서 값은 1.10 V예요. 가장 알맞은 결론은 무엇일까요?</p>",
      options: [
        // EN: The measured value agrees with the textbook value within the uncertainty of the voltmeter.
        "측정값은 전압계의 불확도 범위 안에서 교과서 값과 일치한다.",
        // EN: The textbook value must be wrong, because the three readings agree with each other.
        "세 측정값이 서로 일치하므로 교과서 값이 틀렸을 것이다.",
        // EN: The difference is caused by random errors, because it is smaller than 5 %.
        "차이가 5 %보다 작으므로 우연 오차 때문이다.",
        // EN: The mean, 1.06 V, is about 3.6 % below the textbook value. This is larger than the 0.9 % uncertainty, so a systematic error is likely.
        "평균 1.06 V는 교과서 값보다 약 3.6 % 낮다. 이는 불확도 0.9 %보다 크므로 계통 오차일 가능성이 크다.",
      ],
      hints: [
        // EN: Calculate the percentage difference from the textbook value and the percentage uncertainty of the mean, and compare them.
        "교과서 값과의 백분율 차이와 평균의 백분율 불확도를 계산하고 서로 비교해 보세요.",
      ],
      // EN: <div class="worked__math">mean = (1.05 + 1.07 + 1.06) ÷ 3 = 1.06 V</div><div class="worked__math">% difference = (1.10 − 1.06) ÷ 1.10 × 100 = 3.6 %</div><div class="worked__math">% uncertainty = 0.01 ÷ 1.06 × 100 = 0.9 %</div><p>The difference is bigger than the uncertainty and the readings agree with each other, so there is a systematic error: for example concentrations that are not exactly 1.0 mol dm<sup>−3</sup>, a surface film on the zinc, or a junction effect at the salt bridge.</p>
      solution: "<div class=\"worked__math\">평균 = (1.05 + 1.07 + 1.06) ÷ 3 = 1.06 V</div><div class=\"worked__math\">% 차이 = (1.10 − 1.06) ÷ 1.10 × 100 = 3.6 %</div><div class=\"worked__math\">% 불확도 = 0.01 ÷ 1.06 × 100 = 0.9 %</div><p>차이가 불확도보다 크고 측정값들이 서로 일치하므로 계통 오차가 있어요. 예를 들어 농도가 정확히 1.0 mol dm<sup>−3</sup>이 아니거나, 아연 표면에 막이 있거나, 염다리에서 접합부 효과가 생겼을 수 있어요.</p>",
      misconception: {
        // EN (option A): The mean is 0.04 V below the textbook value, which is more than the ±0.01 V uncertainty of the voltmeter. It is not within the uncertainty.
        "0": "평균은 교과서 값보다 0.04 V 낮아요. 이는 전압계의 불확도 ±0.01 V보다 커요. 불확도 범위 안이 아니에요.",
        // EN (option B): Good agreement between repeats shows that random errors are small. It does not show that the textbook value is wrong.
        "1": "반복 측정값이 잘 일치하면 우연 오차가 작다는 뜻이에요. 교과서 값이 틀렸다는 뜻은 아니에요.",
        // EN (option C): The size of the difference alone does not tell you the type of error. Compare it with the percentage uncertainty. Repeats that agree closely suggest a systematic error.
        "2": "차이의 크기만으로는 오차의 종류를 알 수 없어요. 백분율 불확도와 비교해 보세요. 반복 측정값이 서로 잘 일치하면 계통 오차를 의심해요.",
      },
    },

    // ── lab-electrochem-q012 · mcq · exam · AHL · Reactivity 3.2.15, 3.2.16 · 1 mark
    "lab-electrochem-q012": {
      // EN: <p>Copper(II) sulfate solution is electrolysed using two copper electrodes. After 20 minutes, which statement describes the result?</p>
      stem: "<p>구리 전극 2개로 황산 구리(II) 수용액을 전기 분해해요. 20분 뒤의 결과를 옳게 설명한 것은 무엇일까요?</p>",
      options: [
        // EN: The cathode gains mass, the anode loses a similar mass, and the solution stays blue.
        "캐소드는 질량이 늘고, 애노드는 비슷한 질량만큼 줄며, 용액은 파란색 그대로이다.",
        // EN: The cathode gains mass, the anode does not change, and oxygen forms at the anode.
        "캐소드는 질량이 늘고, 애노드는 변하지 않으며, 애노드에서 산소가 생긴다.",
        // EN: Both electrodes lose mass, and the solution becomes paler.
        "두 전극 모두 질량이 줄고, 용액이 더 옅어진다.",
        // EN: The cathode loses mass and the anode gains mass, because electrons flow from the cathode to the anode.
        "전자가 캐소드에서 애노드로 흐르므로 캐소드는 질량이 줄고 애노드는 질량이 는다.",
      ],
      hints: [
        // EN: What is reduced at the cathode? What is oxidized at a copper anode, and what does that do to the amount of <span class="chem">Cu^2+</span> in the solution?
        "캐소드에서는 무엇이 환원될까요? 구리 애노드에서는 무엇이 산화되고, 그 결과 용액 속 <span class=\"chem\">Cu^2+</span>의 양은 어떻게 될까요?",
      ],
      // EN: <div class="worked__math">cathode: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span></div><div class="worked__math">anode: <span class="chem">Cu(s) -> Cu^2+(aq) + 2e-</span></div><p>Each copper atom that dissolves at the anode puts a copper(II) ion in the solution, and each copper(II) ion that is reduced at the cathode takes one out. The cathode gains about as much mass as the anode loses, and the concentration (the blue colour) stays the same. In practice the anode loses slightly more, because small pieces of copper fall off it.</p>
      solution: "<div class=\"worked__math\">캐소드: <span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span></div><div class=\"worked__math\">애노드: <span class=\"chem\">Cu(s) -> Cu^2+(aq) + 2e-</span></div><p>애노드에서 구리 원자가 녹아 나올 때마다 구리(II) 이온이 용액에 하나씩 생기고, 캐소드에서 구리(II) 이온이 환원될 때마다 하나씩 줄어요. 캐소드가 얻는 질량은 애노드가 잃는 질량과 거의 같고, 농도(파란색)는 그대로예요. 실제로는 애노드에서 작은 구리 조각이 떨어져 나와서 애노드가 조금 더 많이 줄어요.</p>",
      misconception: {
        // EN (option B): With an inert anode (graphite) this would be right. A copper anode is itself oxidized, which needs less energy than oxidizing water.
        "1": "비활성 애노드(흑연)라면 맞는 설명이에요. 구리 애노드는 자기 자신이 산화되는데, 이는 물을 산화하는 것보다 에너지가 덜 필요해요.",
        // EN (option C): Copper ions are reduced at the cathode, so the cathode gains copper. It does not lose mass.
        "2": "구리 이온은 캐소드에서 환원되므로 캐소드는 구리를 얻어요. 질량이 줄지 않아요.",
        // EN (option D): Reduction (copper plating) happens at the cathode, so it gains mass. The anode is where copper is oxidized and dissolves.
        "3": "환원(구리 도금)은 캐소드에서 일어나므로 캐소드의 질량이 늘어요. 구리가 산화되어 녹는 곳은 애노드예요.",
      },
    },

    // ── lab-electrochem-q013 · short · exam · AHL · Reactivity 3.2.15 · 3 marks
    "lab-electrochem-q013": {
      // EN: <p>The electrolysis of copper(II) sulfate solution is repeated with a graphite anode instead of a copper anode. The cathode is still copper. Write the half-equation at each electrode, and state what happens to the colour of the solution.</p>
      stem: "<p>구리 애노드 대신 흑연 애노드를 써서 황산 구리(II) 수용액의 전기 분해를 반복해요. 캐소드는 그대로 구리예요. 각 전극에서의 반쪽 반응식을 쓰고, 용액의 색이 어떻게 되는지 쓰세요.</p>",
      hints: [
        // EN: Graphite is inert. Which species is oxidized at an inert anode in a dilute aqueous solution of a sulfate: the sulfate ion or water?
        "흑연은 비활성이에요. 황산염의 묽은 수용액에서 비활성 애노드에서 산화되는 것은 황산 이온일까요, 물일까요?",
      ],
      // EN: <p>Cathode: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>. Anode: <span class="chem">2H2O(l) -> O2(g) + 4H^+(aq) + 4e-</span> (oxygen is formed; the sulfate ion is not oxidized). The blue colour fades, because copper(II) ions are removed at the cathode and none are added at the anode.</p>
      answer: "<p>캐소드: <span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span>. 애노드: <span class=\"chem\">2H2O(l) -> O2(g) + 4H^+(aq) + 4e-</span>(산소가 생기고, 황산 이온은 산화되지 않아요). 파란색이 옅어져요. 구리(II) 이온은 캐소드에서 제거되고 애노드에서는 더해지지 않기 때문이에요.</p>",
      markscheme: [
        // EN: Cathode: <span class="chem">Cu^2+ + 2e- -> Cu</span>. Accept: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>.
        "캐소드: <span class=\"chem\">Cu^2+ + 2e- -> Cu</span>. 인정: <span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span>.",
        // EN: Anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Accept: <span class="chem">4OH^- -> O2 + 2H2O + 4e-</span>. Do not accept: oxidation of sulfate.
        "애노드: <span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>. 인정: <span class=\"chem\">4OH^- -> O2 + 2H2O + 4e-</span>. 인정하지 않음: 황산 이온의 산화.",
        // EN: The blue colour fades / the solution becomes paler, because the concentration of <span class="chem">Cu^2+</span> falls.
        "파란색이 옅어진다 / 용액이 더 연해진다. <span class=\"chem\">Cu^2+</span>의 농도가 줄어들기 때문이다.",
      ],
    },

    // ── lab-electrochem-q014 · numeric · exam · AHL · Reactivity 3.2.16, Tool 3 · 2 marks
    "lab-electrochem-q014": {
      // EN: <p>In an electrolysis of copper(II) sulfate with copper electrodes, the cathode is weighed on a balance with an uncertainty of ±0.01 g.</p><div class="table-scroll"><table class="data"><caption>Cathode mass</caption><thead><tr><th scope="col"></th><th scope="col" class="num">Mass / g</th></tr></thead><tbody><tr><td>before</td><td class="num">6.52</td></tr><tr><td>after</td><td class="num">6.67</td></tr></tbody></table></div><p>Calculate the percentage uncertainty of the mass gained by the cathode.</p>
      stem: "<p>구리 전극으로 황산 구리(II) 수용액을 전기 분해해요. 캐소드의 무게를 불확도 ±0.01 g인 저울로 재요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>캐소드의 질량</caption><thead><tr><th scope=\"col\"></th><th scope=\"col\" class=\"num\">질량 / g</th></tr></thead><tbody><tr><td>전</td><td class=\"num\">6.52</td></tr><tr><td>후</td><td class=\"num\">6.67</td></tr></tbody></table></div><p>캐소드가 얻은 질량의 백분율 불확도를 계산하세요.</p>",
      hints: [
        // EN: The mass gained is a difference of two readings. Add the absolute uncertainties, then divide by the mass gained.
        "얻은 질량은 두 측정값의 차이예요. 절대 불확도를 더한 다음 얻은 질량으로 나누세요.",
      ],
      // EN: <div class="worked__math">mass gained = 6.67 − 6.52 = 0.15 g</div><div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">% uncertainty = 0.02 ÷ 0.15 × 100 = <b>13 %</b></div><p>A difference between two close readings has a large percentage uncertainty. A balance reading to 0.001 g, or a longer run that deposits more copper, would reduce it.</p>
      solution: "<div class=\"worked__math\">얻은 질량 = 6.67 − 6.52 = 0.15 g</div><div class=\"worked__math\">절대 불확도 = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">% 불확도 = 0.02 ÷ 0.15 × 100 = <b>13 %</b></div><p>서로 가까운 두 측정값의 차는 백분율 불확도가 커요. 0.001 g까지 읽는 저울을 쓰거나 더 오래 실험해서 구리가 더 많이 석출되게 하면 줄일 수 있어요.</p>",
    },

  }
});
