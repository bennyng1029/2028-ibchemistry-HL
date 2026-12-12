/* r1-3 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-3', {
  questions: {

    // ── r1-3-q001 · mcq · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q001": {
      // EN: <p>Which equation shows the <strong>complete</strong> combustion of propane?</p>
      stem: "<p>プロパンの<strong>完全</strong>燃焼を表す反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">C3H8 + 10O2 -> 3CO2 + 4H2O</span>
        "<span class=\"chem\">C3H8 + 10O2 -> 3CO2 + 4H2O</span>",
        // EN: <span class="chem">C3H8 + 3O2 -> 3CO2 + 4H2</span>
        "<span class=\"chem\">C3H8 + 3O2 -> 3CO2 + 4H2</span>",
        // EN: <span class="chem">2C3H8 + 7O2 -> 6CO + 8H2O</span>
        "<span class=\"chem\">2C3H8 + 7O2 -> 6CO + 8H2O</span>",
        // EN: <span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span>
        "<span class=\"chem\">C3H8 + 5O2 -> 3CO2 + 4H2O</span>",
      ],
      hints: [
        // EN: Complete combustion gives only carbon dioxide and water.
        "完全燃焼では、二酸化炭素と水だけができます。",
        // EN: Balance C, then H, then count the O atoms needed on the right and halve.
        "C、H の順につり合わせ、右辺で必要な O 原子の数を数えて、半分にします。",
      ],
      // EN: <p>3 C atoms give 3 <span class="chem">CO2</span>; 8 H atoms give 4 <span class="chem">H2O</span>.</p><div class="worked__math">O atoms on the right = 3 × 2 + 4 = 10, so 5 <span class="chem">O2</span></div><div class="worked__math"><span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div>
      solution: "<p>3 個の C 原子から 3 個の <span class=\"chem\">CO2</span>、8 個の H 原子から 4 個の <span class=\"chem\">H2O</span> ができます。</p><div class=\"worked__math\">右辺の O 原子 = 3 × 2 + 4 = 10、よって <span class=\"chem\">O2</span> は 5 個</div><div class=\"worked__math\"><span class=\"chem\">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div>",
      misconception: {
        // EN (option A): You counted oxygen <em>atoms</em> (10) and wrote that as the number of <span class="chem">O2</span> molecules. Each <span class="chem">O2</span> supplies two O atoms, so halve it.
        "0": "酸素の<em>原子</em>の数（10）を、そのまま <span class=\"chem\">O2</span> 分子の数として書いています。<span class=\"chem\">O2</span> 1 分子は O 原子 2 個を供給するので、半分にします。",
        // EN (option B): The hydrogen in a fuel is oxidized to water, never released as hydrogen gas. Burning means reacting with oxygen.
        "1": "燃料中の水素は酸化されて水になり、水素ガスとして放出されることはありません。燃焼とは、酸素と反応することです。",
        // EN (option C): This equation is balanced, but the carbon product is carbon monoxide. That is incomplete combustion.
        "2": "この反応式はつり合っていますが、炭素の生成物は一酸化炭素です。これは不完全燃焼です。",
      },
    },

    // ── r1-3-q002 · numeric · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q002": {
      // EN: <p>Pentane, <span class="chem">C5H12</span>, burns completely in oxygen. In the balanced equation with whole-number coefficients and 1 <span class="chem">C5H12</span>, what is the coefficient of <span class="chem">O2</span>?</p>
      stem: "<p>ペンタン <span class=\"chem\">C5H12</span> が酸素中で完全燃焼します。係数を整数にし、<span class=\"chem\">C5H12</span> を 1 としたつり合った反応式で、<span class=\"chem\">O2</span> の係数はいくつですか。</p>",
      hints: [
        // EN: Products: 5 <span class="chem">CO2</span> and 6 <span class="chem">H2O</span>.
        "生成物：5 個の <span class=\"chem\">CO2</span> と 6 個の <span class=\"chem\">H2O</span>。",
        // EN: Count the O atoms on the right (5 × 2 + 6) and halve.
        "右辺の O 原子を数え（5 × 2 + 6）、半分にします。",
      ],
      // EN: <div class="worked__math"><span class="chem">C5H12 + 8O2 -> 5CO2 + 6H2O</span></div><p>O atoms on the right: 10 + 6 = 16, so 8 <span class="chem">O2</span>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C5H12 + 8O2 -> 5CO2 + 6H2O</span></div><p>右辺の O 原子：10 + 6 = 16 なので、<span class=\"chem\">O2</span> は 8 個です。</p>",
    },

    // ── r1-3-q003 · mcq · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q003": {
      // EN: <p>Which is the balanced equation for magnesium burning in oxygen?</p>
      stem: "<p>マグネシウムが酸素中で燃える反応について、つり合った反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">Mg + O2 -> MgO2</span>
        "<span class=\"chem\">Mg + O2 -> MgO2</span>",
        // EN: <span class="chem">Mg + O -> MgO</span>
        "<span class=\"chem\">Mg + O -> MgO</span>",
        // EN: <span class="chem">4Mg + O2 -> 2Mg2O</span>
        "<span class=\"chem\">4Mg + O2 -> 2Mg2O</span>",
        // EN: <span class="chem">2Mg + O2 -> 2MgO</span>
        "<span class=\"chem\">2Mg + O2 -> 2MgO</span>",
      ],
      hints: [
        // EN: Work out the formula of the oxide from the ion charges first.
        "まず、イオンの電荷から酸化物の化学式を決めます。",
        // EN: <span class="chem">Mg^2+</span> and <span class="chem">O^2-</span> combine 1 : 1. Then balance the oxygen molecule.
        "<span class=\"chem\">Mg^2+</span> と <span class=\"chem\">O^2-</span> は 1 : 1 で結びつきます。そのあとで酸素分子をつり合わせます。",
      ],
      // EN: <p>The oxide is <span class="chem">MgO</span>. One <span class="chem">O2</span> molecule gives two oxide ions, so two Mg are needed.</p><div class="worked__math"><span class="chem">2Mg + O2 -> 2MgO</span></div>
      solution: "<p>酸化物は <span class=\"chem\">MgO</span> です。<span class=\"chem\">O2</span> 1 分子から酸化物イオンが 2 個できるので、Mg は 2 個必要です。</p><div class=\"worked__math\"><span class=\"chem\">2Mg + O2 -> 2MgO</span></div>",
      misconception: {
        // EN (option A): You balanced by changing the formula of the product. Magnesium oxide is <span class="chem">MgO</span> (<span class="chem">Mg^2+</span> and <span class="chem">O^2-</span>). Balance with coefficients instead.
        "0": "生成物の化学式を変えてつり合わせています。酸化マグネシウムは <span class=\"chem\">MgO</span>（<span class=\"chem\">Mg^2+</span> と <span class=\"chem\">O^2-</span>）です。つり合わせるには、係数を使います。",
        // EN (option B): Oxygen exists as diatomic molecules, <span class="chem">O2</span>, not as single atoms.
        "1": "酸素は、単独の原子ではなく、二原子分子の <span class=\"chem\">O2</span> として存在します。",
        // EN (option C): Magnesium forms <span class="chem">Mg^2+</span> ions, so its oxide is <span class="chem">MgO</span>, not <span class="chem">Mg2O</span>. <span class="chem">Na2O</span> has this pattern because sodium forms 1+ ions.
        "2": "マグネシウムは <span class=\"chem\">Mg^2+</span> イオンになるので、その酸化物は <span class=\"chem\">Mg2O</span> ではなく <span class=\"chem\">MgO</span> です。<span class=\"chem\">Na2O</span> がこの形になるのは、ナトリウムが 1+ のイオンになるからです。",
      },
    },

    // ── r1-3-q004 · mcq · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q004": {
      // EN: <p>Sulfur is burned in a jar of oxygen. Which statement about the main product is correct?</p>
      stem: "<p>硫黄を酸素の入ったびんの中で燃やします。主な生成物について正しい記述はどれですか。</p>",
      options: [
        // EN: It is <span class="chem">SO4^2-</span>, because sulfur forms sulfate when it burns.
        "<span class=\"chem\">SO4^2-</span> である。硫黄は燃えると硫酸イオンになるから。",
        // EN: It is <span class="chem">SO2</span>, a basic oxide.
        "<span class=\"chem\">SO2</span> で、塩基性酸化物である。",
        // EN: It is <span class="chem">H2S</span>, because sulfur reacts with water vapour in the air.
        "<span class=\"chem\">H2S</span> である。硫黄が空気中の水蒸気と反応するから。",
        // EN: It is <span class="chem">SO2</span>, an acidic oxide.
        "<span class=\"chem\">SO2</span> で、酸性酸化物である。",
      ],
      hints: [
        // EN: Burning an element gives its oxide.
        "元素が燃えると、その酸化物ができます。",
        // EN: Is sulfur a metal or a non-metal? What kind of oxide does that give?
        "硫黄は金属ですか、非金属ですか。それはどんな種類の酸化物になりますか。",
      ],
      // EN: <div class="worked__math"><span class="chem">S + O2 -> SO2</span></div><p>Sulfur dioxide is a non-metal oxide, so it is acidic. It is one cause of acid rain (Structure 3.1).</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">S + O2 -> SO2</span></div><p>二酸化硫黄は非金属の酸化物なので、酸性です。酸性雨の原因の 1 つです（Structure 3.1）。</p>",
      misconception: {
        // EN (option A): <span class="chem">SO4^2-</span> is an ion found in solutions and salts. Burning sulfur gives a covalent gas, not an ion.
        "0": "<span class=\"chem\">SO4^2-</span> は、溶液や塩の中にあるイオンです。硫黄が燃えてできるのは、イオンではなく、共有結合でできた気体です。",
        // EN (option B): Non-metal oxides are acidic; it is metal oxides that are basic. <span class="chem">SO2</span> dissolves in water to give an acidic solution.
        "1": "塩基性なのは金属酸化物で、非金属酸化物は酸性です。<span class=\"chem\">SO2</span> は水に溶けて酸性の溶液になります。",
        // EN (option C): Combustion is reaction with oxygen. <span class="chem">H2S</span> contains no oxygen and is not formed by burning.
        "2": "燃焼は酸素との反応です。<span class=\"chem\">H2S</span> には酸素が含まれておらず、燃焼ではできません。",
      },
    },

    // ── r1-3-q005 · numeric · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q005": {
      // EN: <p>Propan-1-ol, <span class="chem">C3H7OH</span>, burns completely. What is the <strong>sum of all the coefficients</strong> in the balanced equation written with the smallest whole numbers?</p>
      stem: "<p>プロパン-1-オール (propan-1-ol) <span class=\"chem\">C3H7OH</span> が完全燃焼します。最も小さい整数で書いたつり合った反応式の、<strong>係数の合計</strong>はいくつですか。</p>",
      hints: [
        // EN: Per mole of propan-1-ol: 3 <span class="chem">CO2</span> and 4 <span class="chem">H2O</span>. The fuel brings one O atom.
        "プロパン-1-オール 1 mol あたり、3 個の <span class=\"chem\">CO2</span> と 4 個の <span class=\"chem\">H2O</span> ができます。燃料が O 原子を 1 個もっています。",
        // EN: O atoms from <span class="chem">O2</span> = 6 + 4 − 1 = 9, which is 4.5 <span class="chem">O2</span>. Double everything to clear the half.
        "<span class=\"chem\">O2</span> から必要な O 原子 = 6 + 4 − 1 = 9 で、<span class=\"chem\">O2</span> は 4.5 個です。半端をなくすため、全体を 2 倍します。",
      ],
      // EN: <div class="worked__math"><span class="chem">C3H7OH + 4.5O2 -> 3CO2 + 4H2O</span></div><div class="worked__math"><span class="chem">2C3H7OH + 9O2 -> 6CO2 + 8H2O</span></div><div class="worked__math">sum = 2 + 9 + 6 + 8 = <strong>25</strong></div><p>If you forget the O atom already in the fuel, you get 5 <span class="chem">O2</span> per mole, and the oxygen no longer balances (11 O atoms on the left, 10 on the right).</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C3H7OH + 4.5O2 -> 3CO2 + 4H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C3H7OH + 9O2 -> 6CO2 + 8H2O</span></div><div class=\"worked__math\">合計 = 2 + 9 + 6 + 8 = <strong>25</strong></div><p>燃料にもともとある O 原子を忘れると、1 mol あたり <span class=\"chem\">O2</span> が 5 になり、酸素がつり合いません（左辺 11 個、右辺 10 個の O 原子）。</p>",
    },

    // ── r1-3-q006 · order · exam · SL · Reactivity 1.3.1 · 2 marks
    "r1-3-q006": {
      // EN: <p>Put these steps in order to balance the equation for the complete combustion of an alcohol.</p>
      stem: "<p>アルコールの完全燃焼の反応式をつり合わせる手順を、正しい順に並べなさい。</p>",
      options: [
        // EN: Write the formulas: alcohol + <span class="chem">O2</span> → <span class="chem">CO2</span> + <span class="chem">H2O</span>.
        "化学式を書く：アルコール + <span class=\"chem\">O2</span> → <span class=\"chem\">CO2</span> + <span class=\"chem\">H2O</span>。",
        // EN: Balance carbon: one <span class="chem">CO2</span> for each C atom in the alcohol.
        "炭素をつり合わせる：アルコール中の C 原子 1 個につき、<span class=\"chem\">CO2</span> を 1 個にする。",
        // EN: Balance hydrogen: one <span class="chem">H2O</span> for every two H atoms, including the H of the OH group.
        "水素をつり合わせる：OH 基の H も含めて、H 原子 2 個につき <span class=\"chem\">H2O</span> を 1 個にする。",
        // EN: Count the O atoms on the right and subtract the O atom already in the alcohol.
        "右辺の O 原子を数え、アルコールにもともとある O 原子を引く。",
        // EN: Halve the remaining number of O atoms to get the coefficient of <span class="chem">O2</span>, and double everything if it is not a whole number.
        "残った O 原子の数を半分にして <span class=\"chem\">O2</span> の係数を求め、整数でなければ全体を 2 倍する。",
      ],
      hints: [
        // EN: Oxygen appears in more than one place, so it is balanced last.
        "酸素は複数の場所に現れるので、最後につり合わせます。",
        // EN: You cannot work out the oxygen needed until you know how many <span class="chem">CO2</span> and <span class="chem">H2O</span> form.
        "<span class=\"chem\">CO2</span> と <span class=\"chem\">H2O</span> がいくつできるかわかるまでは、必要な酸素を求められません。",
      ],
      // EN: <p>Formulas, then C, then H, then O (remembering the O in the fuel), then tidy the coefficients. Balancing oxygen last means you only adjust one coefficient, the one for <span class="chem">O2</span>, at the end.</p>
      solution: "<p>化学式、次に C、次に H、次に O（燃料中の O を忘れずに）、最後に係数を整える、の順です。酸素を最後につり合わせれば、最後に調整するのは <span class=\"chem\">O2</span> の係数 1 つだけですみます。</p>",
    },

    // ── r1-3-q007 · multi · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q007": {
      // EN: <p>Which of these combustion equations are correctly balanced? Select <strong>all</strong> that apply.</p>
      stem: "<p>次の燃焼の反応式のうち、正しくつり合っているものはどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: <span class="chem">4Na + O2 -> 2Na2O</span>
        "<span class=\"chem\">4Na + O2 -> 2Na2O</span>",
        // EN: <span class="chem">C2H5OH + 3O2 -> 2CO2 + 3H2O</span>
        "<span class=\"chem\">C2H5OH + 3O2 -> 2CO2 + 3H2O</span>",
        // EN: <span class="chem">C2H4 + 2O2 -> 2CO2 + 2H2O</span>
        "<span class=\"chem\">C2H4 + 2O2 -> 2CO2 + 2H2O</span>",
        // EN: <span class="chem">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>
        "<span class=\"chem\">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>",
        // EN: <span class="chem">H2 + O2 -> H2O</span>
        "<span class=\"chem\">H2 + O2 -> H2O</span>",
      ],
      hints: [
        // EN: Count every atom of each element on both sides, including the O inside the alcohols.
        "アルコールの中にある O も含めて、両辺で各元素の原子をすべて数えます。",
        // EN: For <span class="chem">C2H4</span>: how many O atoms are in 2 <span class="chem">CO2</span> and 2 <span class="chem">H2O</span>?
        "<span class=\"chem\">C2H4</span> では、2 個の <span class=\"chem\">CO2</span> と 2 個の <span class=\"chem\">H2O</span> に O 原子はいくつありますか。",
      ],
      // EN: <p>Sodium: 4 Na and 2 O on each side. Ethanol: 1 + 6 = 7 O on the left, 4 + 3 = 7 on the right. Methanol: 2 + 6 = 8 O on the left, 4 + 4 = 8 on the right.</p><p>Ethene needs <span class="chem">C2H4 + 3O2 -> 2CO2 + 2H2O</span>. Hydrogen needs <span class="chem">2H2 + O2 -> 2H2O</span>.</p>
      solution: "<p>ナトリウム：両辺とも Na 4 個、O 2 個。エタノール：左辺は 1 + 6 = 7 個の O、右辺は 4 + 3 = 7 個。メタノール：左辺は 2 + 6 = 8 個の O、右辺は 4 + 4 = 8 個。</p><p>エテンは <span class=\"chem\">C2H4 + 3O2 -> 2CO2 + 2H2O</span> が必要です。水素は <span class=\"chem\">2H2 + O2 -> 2H2O</span> が必要です。</p>",
      misconception: {
        // EN (option C): Count the O atoms on the right: 2 × 2 + 2 = 6. That needs 3 <span class="chem">O2</span>, not 2.
        "2": "右辺の O 原子を数えると、2 × 2 + 2 = 6 個です。これには <span class=\"chem\">O2</span> が 2 個ではなく 3 個必要です。",
        // EN (option E): The left has 2 O atoms and the right has 1. The correct equation is <span class="chem">2H2 + O2 -> 2H2O</span>.
        "4": "左辺の O 原子は 2 個、右辺は 1 個です。正しい反応式は <span class=\"chem\">2H2 + O2 -> 2H2O</span> です。",
      },
    },

    // ── r1-3-q008 · short · foundation · SL · Reactivity 1.3.1 · 2 marks
    "r1-3-q008": {
      // EN: <p>Hexane, <span class="chem">C6H14</span>, is a component of petrol. Deduce the equation for its complete combustion.</p>
      stem: "<p>ヘキサン <span class=\"chem\">C6H14</span> は、ガソリンの成分の 1 つです。ヘキサンの完全燃焼の反応式を導きなさい (deduce)。</p>",
      hints: [
        // EN: 6 C atoms and 14 H atoms: how many <span class="chem">CO2</span> and <span class="chem">H2O</span>?
        "C 原子 6 個と H 原子 14 個から、<span class=\"chem\">CO2</span> と <span class=\"chem\">H2O</span> はいくつできますか。",
        // EN: O atoms on the right = 12 + 7 = 19. Half of 19 is not a whole number; that is allowed, or double everything.
        "右辺の O 原子 = 12 + 7 = 19。19 の半分は整数になりません。それでかまいませんし、全体を 2 倍してもかまいません。",
      ],
      // EN: <div class="worked__math"><span class="chem">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span></div><div class="worked__math"><span class="chem">2C6H14 + 19O2 -> 12CO2 + 14H2O</span></div>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C6H14 + 19O2 -> 12CO2 + 14H2O</span></div>",
      // EN: <p><span class="chem">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span>, or <span class="chem">2C6H14 + 19O2 -> 12CO2 + 14H2O</span>.</p>
      answer: "<p><span class=\"chem\">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span>、または <span class=\"chem\">2C6H14 + 19O2 -> 12CO2 + 14H2O</span>。</p>",
      markscheme: [
        // EN: Correct formulas of reactants and products: <span class="chem">C6H14</span>, <span class="chem">O2</span>, <span class="chem">CO2</span>, <span class="chem">H2O</span>.
        "反応物と生成物の化学式が正しい：<span class=\"chem\">C6H14</span>、<span class=\"chem\">O2</span>、<span class=\"chem\">CO2</span>、<span class=\"chem\">H2O</span>。",
        // EN: Correctly balanced (19/2 or 9.5 <span class="chem">O2</span> per <span class="chem">C6H14</span>, or doubled).
        "正しくつり合っている（<span class=\"chem\">C6H14</span> あたり 19/2 または 9.5 の <span class=\"chem\">O2</span>、または 2 倍にしたもの）。",
      ],
    },

    // ── r1-3-q009 · mcq · foundation · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q009": {
      // EN: <p>A hydrocarbon burns in a <strong>limited</strong> supply of oxygen. Which list contains only substances that can be products?</p>
      stem: "<p>炭化水素が<strong>限られた</strong>量の酸素中で燃えます。生成物になりうる物質だけを含むのはどのリストですか。</p>",
      options: [
        // EN: <span class="chem">CO2</span> and <span class="chem">H2</span> only
        "<span class=\"chem\">CO2</span> と <span class=\"chem\">H2</span> のみ",
        // EN: <span class="chem">CO</span>, <span class="chem">C</span> and <span class="chem">H2O</span>
        "<span class=\"chem\">CO</span>、<span class=\"chem\">C</span>、<span class=\"chem\">H2O</span>",
        // EN: <span class="chem">CO</span>, <span class="chem">C</span> and <span class="chem">H2</span>
        "<span class=\"chem\">CO</span>、<span class=\"chem\">C</span>、<span class=\"chem\">H2</span>",
        // EN: <span class="chem">CO</span>, <span class="chem">H2O</span> and <span class="chem">O3</span>
        "<span class=\"chem\">CO</span>、<span class=\"chem\">H2O</span>、<span class=\"chem\">O3</span>",
      ],
      hints: [
        // EN: With too little oxygen, carbon is only partly oxidized. What can it become?
        "酸素が少ないと、炭素は部分的にしか酸化されません。何になりえますか。",
        // EN: What always happens to the hydrogen atoms in a fuel?
        "燃料中の水素原子は、いつもどうなりますか。",
      ],
      // EN: <p>Carbon can end up as <span class="chem">CO2</span>, <span class="chem">CO</span> or <span class="chem">C</span> (soot), depending on the oxygen available. The hydrogen always forms <span class="chem">H2O</span>.</p>
      solution: "<p>炭素は、利用できる酸素の量に応じて、<span class=\"chem\">CO2</span>、<span class=\"chem\">CO</span>、<span class=\"chem\">C</span>（すす）のどれかになります。水素はいつも <span class=\"chem\">H2O</span> になります。</p>",
      misconception: {
        // EN (option A): Hydrogen gas is not a combustion product. With limited oxygen, some carbon forms CO or C rather than <span class="chem">CO2</span>.
        "0": "水素ガスは燃焼の生成物ではありません。酸素が限られていると、炭素の一部は <span class=\"chem\">CO2</span> ではなく CO や C になります。",
        // EN (option C): Hydrogen in the fuel still forms water. Hydrogen is more easily oxidized than carbon, so it is the carbon that runs short of oxygen.
        "2": "燃料中の水素は、やはり水になります。水素は炭素より酸化されやすいので、酸素が足りなくなるのは炭素のほうです。",
        // EN (option D): Ozone is not made by burning fuels. You may be mixing up incomplete combustion with ozone in the upper atmosphere.
        "3": "オゾンは燃料の燃焼ではできません。不完全燃焼と、上空のオゾンを混同しているかもしれません。",
      },
    },

    // ── r1-3-q010 · mcq · foundation · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q010": {
      // EN: <p>Why is carbon monoxide from a faulty gas heater dangerous to people in the room?</p>
      stem: "<p>故障したガスヒーターから出る一酸化炭素が、部屋にいる人にとって危険なのはなぜですか。</p>",
      options: [
        // EN: It binds to haemoglobin and reduces the amount of oxygen the blood can carry.
        "ヘモグロビンと結合して、血液が運べる酸素の量を減らすから。",
        // EN: It dissolves in rain to form an acid.
        "雨に溶けて酸になるから。",
        // EN: It absorbs infrared radiation and warms the room.
        "赤外線を吸収して部屋を温めるから。",
        // EN: It destroys ozone and lets ultraviolet radiation in.
        "オゾンを破壊して、紫外線を入れるから。",
      ],
      hints: [
        // EN: Think about what carries oxygen around the body.
        "体の中で酸素を運んでいるものは何か考えましょう。",
        // EN: CO is toxic because of what it does in the blood, not because of anything it does to the air.
        "CO が有毒なのは、空気にはたらくからではなく、血液の中でのはたらきのためです。",
      ],
      // EN: <p>Carbon monoxide combines with haemoglobin more strongly than oxygen does, so less oxygen is carried to the body’s cells. It is colourless and odourless, so people do not notice it.</p>
      solution: "<p>一酸化炭素は、酸素よりも強くヘモグロビンと結合するため、体の細胞へ運ばれる酸素が減ります。無色無臭なので、人は気づきません。</p>",
      misconception: {
        // EN (option B): Carbon monoxide is not an acidic oxide in this sense, and acid rain does not harm people indoors. The danger is to the blood.
        "1": "一酸化炭素は、ここでいう酸性酸化物ではありません。また、酸性雨が屋内の人に害を与えることもありません。危険なのは血液に対してです。",
        // EN (option C): Absorbing infrared is a property of greenhouse gases. It does not explain why CO is poisonous.
        "2": "赤外線を吸収するのは温室効果ガスの性質です。CO が有毒な理由にはなりません。",
        // EN (option D): Ozone depletion is caused by CFCs high in the atmosphere. It has nothing to do with CO in a room.
        "3": "オゾン層の破壊は、上空でのフロン類が原因です。部屋の中の CO とは関係ありません。",
      },
    },

    // ── r1-3-q011 · numeric · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q011": {
      // EN: <p>Butane, <span class="chem">C4H10</span>, burns in a limited supply of air, and the only carbon product is carbon monoxide. How many moles of <span class="chem">O2</span> react with 1 mol of butane?</p>
      stem: "<p>ブタン <span class=\"chem\">C4H10</span> が限られた量の空気中で燃え、炭素の生成物は一酸化炭素だけです。ブタン 1 mol と反応する <span class=\"chem\">O2</span> は何 mol ですか。</p>",
      hints: [
        // EN: Products: 4 CO and 5 <span class="chem">H2O</span>.
        "生成物：4 個の CO と 5 個の <span class=\"chem\">H2O</span>。",
        // EN: Count the O atoms in the products and halve.
        "生成物中の O 原子を数え、半分にします。",
      ],
      // EN: <div class="worked__math"><span class="chem">C4H10 + 4.5O2 -> 4CO + 5H2O</span></div><p>O atoms on the right: 4 + 5 = 9, so 4.5 mol of <span class="chem">O2</span> (or <span class="chem">2C4H10 + 9O2 -> 8CO + 10H2O</span>). Complete combustion would need 6.5 mol.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C4H10 + 4.5O2 -> 4CO + 5H2O</span></div><p>右辺の O 原子：4 + 5 = 9 なので、<span class=\"chem\">O2</span> は 4.5 mol です（または <span class=\"chem\">2C4H10 + 9O2 -> 8CO + 10H2O</span>）。完全燃焼では 6.5 mol 必要です。</p>",
    },

    // ── r1-3-q012 · mcq · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q012": {
      // EN: <p>Which equation shows the incomplete combustion of ethanol in which the only carbon product is carbon (soot)?</p>
      stem: "<p>炭素の生成物が炭素（すす）だけである、エタノールの不完全燃焼を表す反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">C2H5OH + 2O2 -> 2CO + 3H2O</span>
        "<span class=\"chem\">C2H5OH + 2O2 -> 2CO + 3H2O</span>",
        // EN: <span class="chem">C2H5OH + O2 -> 2C + 3H2O</span>
        "<span class=\"chem\">C2H5OH + O2 -> 2C + 3H2O</span>",
        // EN: <span class="chem">C2H5OH + 1.5O2 -> 2C + 3H2O</span>
        "<span class=\"chem\">C2H5OH + 1.5O2 -> 2C + 3H2O</span>",
        // EN: <span class="chem">C2H5OH -> 2C + 2H2 + H2O</span>
        "<span class=\"chem\">C2H5OH -> 2C + 2H2 + H2O</span>",
      ],
      hints: [
        // EN: 2 C and 3 <span class="chem">H2O</span> on the right. How many O atoms is that?
        "右辺は 2 個の C と 3 個の <span class=\"chem\">H2O</span> です。O 原子はいくつですか。",
        // EN: Subtract the O atom in <span class="chem">C2H5OH</span> before you work out the <span class="chem">O2</span>.
        "<span class=\"chem\">O2</span> を求める前に、<span class=\"chem\">C2H5OH</span> の O 原子を引きます。",
      ],
      // EN: <div class="worked__math">O atoms on the right = 3; O in ethanol = 1; needed from <span class="chem">O2</span> = 2</div><div class="worked__math"><span class="chem">C2H5OH + O2 -> 2C + 3H2O</span></div>
      solution: "<div class=\"worked__math\">右辺の O 原子 = 3、エタノール中の O = 1、<span class=\"chem\">O2</span> から必要な分 = 2</div><div class=\"worked__math\"><span class=\"chem\">C2H5OH + O2 -> 2C + 3H2O</span></div>",
      misconception: {
        // EN (option A): This is balanced, but the carbon product is carbon monoxide, not carbon.
        "0": "つり合ってはいますが、炭素の生成物は炭素ではなく一酸化炭素です。",
        // EN (option C): You forgot the O atom already in the ethanol. The right side has 3 O atoms; the fuel brings 1, so only 2 O atoms (one <span class="chem">O2</span>) are needed.
        "2": "エタノールにもともとある O 原子を忘れています。右辺の O 原子は 3 個で、燃料が 1 個もっているので、必要なのは 2 個の O 原子（<span class=\"chem\">O2</span> 1 個）だけです。",
        // EN (option D): With no oxygen this is not combustion at all, and hydrogen gas is not a product of burning.
        "3": "酸素がないので、これは燃焼ではありません。また、水素ガスは燃焼の生成物ではありません。",
      },
    },

    // ── r1-3-q013 · short · exam · SL · Reactivity 1.3.2 · 2 marks
    "r1-3-q013": {
      // EN: <p>Outline <strong>two</strong> harmful effects of the incomplete combustion of a fuel in a home heating boiler.</p>
      stem: "<p>家庭用の暖房ボイラーで燃料が不完全燃焼したときの害を、<strong>2 つ</strong>、概要を述べなさい (outline)。</p>",
      hints: [
        // EN: Name the two products that form instead of <span class="chem">CO2</span>.
        "<span class=\"chem\">CO2</span> の代わりにできる 2 つの生成物の名前を挙げましょう。",
        // EN: For each, say what harm it does. Be specific: “toxic because …”.
        "それぞれ、どんな害があるかを書きます。具体的に：「…だから有毒」のように。",
      ],
      // EN: <p>Any two of: carbon monoxide poisoning (binds haemoglobin); soot particles harming the lungs or blocking and blackening the boiler; less energy released, so more fuel used. “It pollutes” alone does not score.</p>
      solution: "<p>次のうち 2 つ：一酸化炭素中毒（ヘモグロビンと結合する）、すすの粒子が肺を傷める、またはボイラーをふさいで黒くする、放出されるエネルギーが減り、より多くの燃料を使う。「汚染する」だけでは得点になりません。</p>",
      // EN: <p>Carbon monoxide is produced, which is toxic: it binds to haemoglobin and reduces the oxygen carried in the blood. Soot (carbon particles) is produced, which can be breathed in and damage the lungs, and which blackens and blocks the boiler. Less energy is released per gram of fuel, so fuel is wasted.</p>
      answer: "<p>一酸化炭素ができ、これは有毒です。ヘモグロビンと結合して、血液が運ぶ酸素を減らします。すす（炭素の粒子）ができ、これは吸い込むと肺を傷め、ボイラーを黒くしてふさぎます。燃料 1 g あたりに放出されるエネルギーが減るので、燃料が無駄になります。</p>",
      markscheme: [
        // EN: CO is toxic / binds to haemoglobin / reduces oxygen transport in the blood.
        "CO は有毒 / ヘモグロビンと結合する / 血液による酸素の輸送を減らす。",
        // EN: Soot / carbon particulates cause respiratory problems / blacken surfaces / reduce efficiency of the boiler.
        "すす / 炭素の微粒子が、呼吸器の問題を起こす / 表面を黒くする / ボイラーの効率を下げる。",
        // EN: Less energy released per unit of fuel / fuel wasted (accept as one of the two effects).
        "燃料の単位量あたりに放出されるエネルギーが減る / 燃料が無駄になる（2 つのうちの 1 つとして認める）。",
      ],
    },

    // ── r1-3-q014 · multi · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q014": {
      // EN: <p>Which conditions make incomplete combustion <strong>more</strong> likely? Select <strong>all</strong> that apply.</p>
      stem: "<p>不完全燃焼が<strong>より</strong>起こりやすくなる条件はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Closing the air hole of a Bunsen burner.
        "ガスバーナーの空気穴を閉じる。",
        // EN: Burning a fuel whose molecules contain a high proportion of carbon compared with hydrogen.
        "分子中の水素に対する炭素の割合が高い燃料を燃やす。",
        // EN: Burning methane with a large excess of air.
        "大過剰の空気中でメタンを燃やす。",
        // EN: Burning a solid fuel such as coal in a closed stove with little ventilation.
        "石炭のような固体燃料を、換気の少ない密閉したストーブで燃やす。",
        // EN: Burning hydrogen gas in a limited supply of air.
        "限られた量の空気中で水素ガスを燃やす。",
      ],
      hints: [
        // EN: Incomplete combustion happens when the carbon in a fuel does not get enough oxygen.
        "不完全燃焼は、燃料中の炭素が十分な酸素を得られないときに起こります。",
        // EN: Think about the oxygen supply, and about how much carbon the fuel has to oxidize.
        "酸素の供給と、燃料の酸化すべき炭素の量について考えましょう。",
      ],
      // EN: <p>Less oxygen (closed air hole, poor ventilation) and more carbon to oxidize (fuels rich in carbon, such as coal or long-chain hydrocarbons) both favour CO and soot. Hydrogen has no carbon, so it cannot burn “incompletely” in this sense.</p>
      solution: "<p>酸素が少ないこと（空気穴を閉じる、換気が悪い）と、酸化すべき炭素が多いこと（石炭や炭素鎖の長い炭化水素のように炭素の多い燃料）は、どちらも CO やすすができやすくなる条件です。水素は炭素をもたないので、この意味で「不完全に」燃えることはありません。</p>",
      misconception: {
        // EN (option C): Excess air supplies more than enough oxygen, which favours complete combustion.
        "2": "過剰な空気は十分すぎる酸素を供給するので、完全燃焼が起こりやすくなります。",
        // EN (option E): Hydrogen contains no carbon, so it cannot form CO or soot. Its only combustion product is water.
        "4": "水素は炭素をもたないので、CO やすすはできません。燃焼の生成物は水だけです。",
      },
    },

    // ── r1-3-q015 · numeric · challenge · SL · Reactivity 1.3.2 · 2 marks
    "r1-3-q015": {
      // EN: <p>Use these given enthalpy changes:</p><p><span class="chem">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span> &nbsp; Δ<i>H</i> = −2219 <span class="unit">kJ mol-1</span></p><p><span class="chem">CO(g) + 0.5O2(g) -> CO2(g)</span> &nbsp; Δ<i>H</i> = −283 <span class="unit">kJ mol-1</span></p><p>Calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for the incomplete combustion <span class="chem">C3H8(g) + 3.5O2(g) -> 3CO(g) + 4H2O(l)</span>.</p>
      stem: "<p>次の、与えられたエンタルピー変化を使います。</p><p><span class=\"chem\">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span> &nbsp; Δ<i>H</i> = −2219 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">CO(g) + 0.5O2(g) -> CO2(g)</span> &nbsp; Δ<i>H</i> = −283 <span class=\"unit\">kJ mol-1</span></p><p>不完全燃焼 <span class=\"chem\">C3H8(g) + 3.5O2(g) -> 3CO(g) + 4H2O(l)</span> の Δ<i>H</i> を <span class=\"unit\">kJ mol-1</span> 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Hess’s law: go from propane to <span class="chem">CO2</span> (first equation), then turn 3 <span class="chem">CO2</span> back into 3 CO.
        "ヘスの法則を使います。プロパンから <span class=\"chem\">CO2</span> へ（1 つ目の式）進み、次に 3 個の <span class=\"chem\">CO2</span> を 3 個の CO に戻します。",
        // EN: Reverse the second equation and multiply it by 3: Δ<i>H</i> = 3 × (+283).
        "2 つ目の式を逆にして 3 倍します：Δ<i>H</i> = 3 × (+283)。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = −2219 + 3 × (+283)</div><div class="worked__math">Δ<i>H</i> = −2219 + 849 = <strong>−1370 <span class="unit">kJ mol-1</span></strong></div><p>So burning propane only to CO releases 1370 kJ instead of 2219 kJ per mole: about 38% of the energy is wasted. Named slips: −3068 (added 3 × −283 instead of reversing), −1936 (did not multiply by 3).</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = −2219 + 3 × (+283)</div><div class=\"worked__math\">Δ<i>H</i> = −2219 + 849 = <strong>−1370 <span class=\"unit\">kJ mol-1</span></strong></div><p>つまり、プロパンを CO までしか燃やさないと、1 mol あたり 2219 kJ ではなく 1370 kJ しか放出されません。エネルギーの約 38% が無駄になります。よくある間違いの例：−3068（逆にせずに 3 × −283 を足した）、−1936（3 倍しなかった）。</p>",
    },

    // ── r1-3-q016 · short · challenge · SL · Reactivity 1.3.2 · 3 marks
    "r1-3-q016": {
      // EN: <p>A student measures the enthalpy of combustion of hexane with a spirit burner under a copper can of water. The flame is yellow and a black deposit forms on the bottom of the can.</p><p>Explain how these observations help to account for the measured value being much less exothermic than the data booklet value.</p>
      stem: "<p>ある生徒が、銅製の缶に入れた水の下でアルコールランプを使い、ヘキサンの燃焼エンタルピーを測定します。炎は黄色く、缶の底には黒い付着物ができました。</p><p>これらの観察が、測定値がデータブックレットの値よりずっと発熱が小さい理由の説明にどう役立つかを、説明しなさい (explain)。</p>",
      hints: [
        // EN: What is the black deposit, and what does it tell you about the oxygen supply?
        "黒い付着物は何ですか。それは酸素の供給について何を示していますか。",
        // EN: Which process is the booklet value for? And what does a layer of soot do to heat flowing into the can?
        "データブックレットの値は、どの過程についてのものですか。また、すすの層は、缶に流れ込む熱に何をしますか。",
      ],
      // EN: <p>Link each observation to the energy. Incomplete combustion releases less energy than complete combustion (the definition of Δ<i>H</i><sub>c</sub> assumes complete combustion), and soot is a poor conductor of heat. The other usual reason, heat lost to the surroundings, is not what these observations show.</p>
      solution: "<p>それぞれの観察を、エネルギーと結びつけます。不完全燃焼は完全燃焼よりも放出するエネルギーが少なく（Δ<i>H</i><sub>c</sub> の定義は完全燃焼を前提としています）、すすは熱をよく伝えません。もう 1 つのよくある理由である周囲への熱の損失は、これらの観察からはわかりません。</p>",
      // EN: <p>The yellow flame and black deposit (soot, carbon) show that combustion is incomplete. Some carbon forms C or CO instead of CO<sub>2</sub>, so less energy is released per mole of hexane than in complete combustion, which the booklet value refers to. The soot layer also insulates the can, so less of the heat that is released reaches the water. Both make the temperature rise, and so the calculated |Δ<i>H</i>|, too small.</p>
      answer: "<p>黄色い炎と黒い付着物（すす、炭素）は、不完全燃焼が起こっていることを示します。炭素の一部が CO<sub>2</sub> ではなく C や CO になるので、ヘキサン 1 mol あたりに放出されるエネルギーは、データブックレットの値が表す完全燃焼のときより少なくなります。また、すすの層が缶を断熱するので、放出された熱のうち水に届く分が減ります。どちらも温度上昇を小さくし、したがって計算される |Δ<i>H</i>| を小さくします。</p>",
      markscheme: [
        // EN: Black deposit / yellow flame shows incomplete combustion (carbon / soot, and probably CO, formed).
        "黒い付着物 / 黄色い炎は不完全燃焼を示す（炭素 / すすができ、おそらく CO もできている）。",
        // EN: Less energy released per mole of fuel than for complete combustion, which the booklet ΔHc refers to.
        "燃料 1 mol あたりに放出されるエネルギーが、データブックレットの ΔHc が表す完全燃焼のときより少ない。",
        // EN: Soot on the can reduces heat transfer to the water / so ΔT and calculated ΔH are smaller in magnitude.
        "缶に付いたすすが水への熱の伝わりを減らす / そのため ΔT と計算される ΔH の大きさが小さくなる。",
      ],
    },

    // ── r1-3-q017 · mcq · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q017": {
      // EN: <p>Which of these is <strong>not</strong> a fossil fuel?</p>
      stem: "<p>次のうち、化石燃料<strong>ではない</strong>ものはどれですか。</p>",
      options: [
        // EN: coal
        "石炭",
        // EN: natural gas
        "天然ガス",
        // EN: crude oil
        "原油",
        // EN: ethanol made by fermenting sugar cane
        "サトウキビを発酵させてつくったエタノール",
      ],
      hints: [
        // EN: The three fossil fuels named in the guide are coal, crude oil and natural gas.
        "ガイドが挙げている 3 つの化石燃料は、石炭、原油、天然ガスです。",
        // EN: How long ago was the carbon in each fuel taken from the air?
        "それぞれの燃料の炭素は、どれくらい前に空気中から取り込まれましたか。",
      ],
      // EN: <p>Ethanol from sugar cane is a biofuel: the carbon was fixed by photosynthesis within the last year or so. Fossil fuels formed over millions of years.</p>
      solution: "<p>サトウキビからつくったエタノールはバイオ燃料です。その炭素は、ここ 1 年ほどのうちに光合成で固定されたものです。化石燃料は何百万年もかけてできました。</p>",
      misconception: {
        // EN (option A): Coal formed from plant remains over millions of years, so it is a fossil fuel.
        "0": "石炭は、植物の遺骸が何百万年もかけて変化してできたので、化石燃料です。",
        // EN (option B): Natural gas (mostly methane) formed underground over millions of years, so it is a fossil fuel.
        "1": "天然ガス（主成分はメタン）は、地下で何百万年もかけてできたので、化石燃料です。",
        // EN (option C): Crude oil formed from marine organisms over millions of years, so it is a fossil fuel.
        "2": "原油は、海の生物から何百万年もかけてできたので、化石燃料です。",
      },
    },

    // ── r1-3-q018 · numeric · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q018": {
      // EN: <p>Methane has <i>ΔH</i><sub>c</sub> = −891 <span class="unit">kJ mol-1</span>. Calculate the energy released, in <span class="unit">kJ g-1</span>, when 1 g of methane burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01)</p>
      stem: "<p>メタンの <i>ΔH</i><sub>c</sub> は −891 <span class=\"unit\">kJ mol-1</span> です。メタン 1 g が完全燃焼するときに放出されるエネルギーを <span class=\"unit\">kJ g-1</span> 単位で計算しなさい (calculate)。（<i>A</i><sub>r</sub>：C 12.01、H 1.01）</p>",
      hints: [
        // EN: Find the molar mass of <span class="chem">CH4</span>.
        "<span class=\"chem\">CH4</span> のモル質量を求めます。",
        // EN: Divide the energy per mole by the mass per mole: 891 ÷ 16.05.
        "1 mol あたりのエネルギーを 1 mol あたりの質量で割ります：891 ÷ 16.05。",
      ],
      // EN: <div class="worked__math"><i>M</i>(CH<sub>4</sub>) = 12.01 + 4(1.01) = 16.05 <span class="unit">g mol-1</span></div><div class="worked__math">energy per gram = 891 ÷ 16.05 = <strong>55.5 <span class="unit">kJ g-1</span></strong></div><p>Named slip: 891 × 16.05 = 14 300 has units kJ g mol<sup>−2</sup>, which makes no sense. Check the units cancel to kJ g<sup>−1</sup>.</p>
      solution: "<div class=\"worked__math\"><i>M</i>(CH<sub>4</sub>) = 12.01 + 4(1.01) = 16.05 <span class=\"unit\">g mol-1</span></div><div class=\"worked__math\">1 g あたりのエネルギー = 891 ÷ 16.05 = <strong>55.5 <span class=\"unit\">kJ g-1</span></strong></div><p>よくある間違いの例：891 × 16.05 = 14 300 の単位は kJ g mol<sup>−2</sup> で、意味をなしません。単位が約分されて kJ g<sup>−1</sup> になるか確かめましょう。</p>",
    },

    // ── r1-3-q019 · mcq · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q019": {
      // EN: <p>Which statement best describes how carbon dioxide contributes to the greenhouse effect?</p>
      stem: "<p>二酸化炭素が温室効果にはたらくしくみを最もよく表している記述はどれですか。</p>",
      options: [
        // EN: It absorbs ultraviolet radiation from the Sun before it reaches the Earth.
        "太陽からの紫外線が地球に届く前に、それを吸収する。",
        // EN: It absorbs infrared radiation emitted by the Earth’s surface and re-emits some of it back towards the surface.
        "地球の表面から放出される赤外線を吸収し、その一部を地表の方へ再放出する。",
        // EN: It destroys ozone, so more radiation reaches the surface.
        "オゾンを破壊するので、より多くの放射が地表に届く。",
        // EN: It reflects visible sunlight back down to the Earth.
        "可視光の太陽光を地球へ反射して戻す。",
      ],
      hints: [
        // EN: The Sun’s light warms the surface. In what form does the warm surface give off energy?
        "太陽の光は地表を温めます。温まった地表は、どんな形でエネルギーを放出しますか。",
        // EN: Greenhouse gases absorb that radiation on its way out.
        "温室効果ガスは、その放射が外へ出ていく途中で吸収します。",
      ],
      // EN: <p>The surface emits infrared radiation. CO<sub>2</sub> absorbs some of it and re-emits it in all directions, including back to the surface, so the lower atmosphere is warmer. More CO<sub>2</sub> means more infrared absorbed.</p>
      solution: "<p>地表は赤外線を放出します。CO<sub>2</sub> はその一部を吸収し、地表へ戻る向きを含むあらゆる向きに再放出するので、下層の大気は温かくなります。CO<sub>2</sub> が増えると、吸収される赤外線も増えます。</p>",
      misconception: {
        // EN (option A): Absorbing UV on the way in is what ozone does. The greenhouse effect is about infrared radiation leaving the warm surface.
        "0": "入ってくる紫外線を吸収するのは、オゾンのはたらきです。温室効果は、温まった地表から出ていく赤外線に関するものです。",
        // EN (option C): That is ozone depletion, caused by CFCs. It is a different problem from the greenhouse effect.
        "2": "それはフロン類によるオゾン層の破壊で、温室効果とは別の問題です。",
        // EN (option D): Visible sunlight passes through CO<sub>2</sub>. What CO<sub>2</sub> absorbs is the infrared given off by the surface.
        "3": "可視光の太陽光は CO<sub>2</sub> を通り抜けます。CO<sub>2</sub> が吸収するのは、地表が放出する赤外線です。",
      },
    },

    // ── r1-3-q020 · numeric · exam · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q020": {
      // EN: <p>Propane, <span class="chem">C3H8</span>, has <i>ΔH</i><sub>c</sub> = −2219 <span class="unit">kJ mol-1</span>. Calculate the mass of <span class="chem">CO2</span>, in g, released for every 1000 kJ of energy when propane burns completely. (<i>M</i>(CO<sub>2</sub>) = 44.01 <span class="unit">g mol-1</span>)</p>
      stem: "<p>プロパン <span class=\"chem\">C3H8</span> の <i>ΔH</i><sub>c</sub> は −2219 <span class=\"unit\">kJ mol-1</span> です。プロパンが完全燃焼するとき、エネルギー 1000 kJ あたりに放出される <span class=\"chem\">CO2</span> の質量を g 単位で計算しなさい (calculate)。（<i>M</i>(CO<sub>2</sub>) = 44.01 <span class=\"unit\">g mol-1</span>）</p>",
      hints: [
        // EN: Write the complete combustion equation. How many moles of <span class="chem">CO2</span> come from 1 mol of propane?
        "完全燃焼の反応式を書きます。プロパン 1 mol から <span class=\"chem\">CO2</span> は何 mol できますか。",
        // EN: 3 × 44.01 g of CO<sub>2</sub> come with 2219 kJ. Scale to 1000 kJ.
        "3 × 44.01 g の CO<sub>2</sub> が 2219 kJ に対応します。1000 kJ あたりに換算します。",
      ],
      // EN: <div class="worked__math"><span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div><div class="worked__math">mass of CO<sub>2</sub> per mol of propane = 3 × 44.01 = 132.03 g</div><div class="worked__math">per 1000 kJ = 132.03 × 1000 ÷ 2219 = <strong>59.5 g</strong></div><p>Named slip: 19.8 g uses 1 mol of CO<sub>2</sub> per mole of propane instead of 3.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div><div class=\"worked__math\">プロパン 1 mol あたりの CO<sub>2</sub> の質量 = 3 × 44.01 = 132.03 g</div><div class=\"worked__math\">1000 kJ あたり = 132.03 × 1000 ÷ 2219 = <strong>59.5 g</strong></div><p>よくある間違いの例：19.8 g は、プロパン 1 mol あたりの CO<sub>2</sub> を 3 mol ではなく 1 mol にした場合です。</p>",
    },

    // ── r1-3-q021 · mcq · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q021": {
      // EN: <p>Given enthalpies of combustion (<span class="unit">kJ mol-1</span>): methane <span class="chem">CH4</span> −891; octane <span class="chem">C8H18</span> −5470; carbon <span class="chem">C</span> −394; ethanol <span class="chem">C2H5OH</span> −1367.</p><p>Which fuel releases the <strong>least</strong> carbon dioxide for each kJ of energy released?</p>
      stem: "<p>燃焼エンタルピー（<span class=\"unit\">kJ mol-1</span>）が次のように与えられています。メタン <span class=\"chem\">CH4</span> −891、オクタン <span class=\"chem\">C8H18</span> −5470、炭素 <span class=\"chem\">C</span> −394、エタノール <span class=\"chem\">C2H5OH</span> −1367。</p><p>放出されるエネルギー 1 kJ あたりの二酸化炭素の放出量が<strong>最も少ない</strong>燃料はどれですか。</p>",
      options: [
        // EN: methane
        "メタン",
        // EN: octane
        "オクタン",
        // EN: carbon
        "炭素",
        // EN: ethanol
        "エタノール",
      ],
      hints: [
        // EN: For each fuel, divide the moles of CO<sub>2</sub> formed per mole of fuel by the energy released per mole.
        "それぞれの燃料について、燃料 1 mol あたりにできる CO<sub>2</sub> の物質量を、1 mol あたりに放出されるエネルギーで割ります。",
        // EN: Methane: 1 ÷ 891. Octane: 8 ÷ 5470. Carbon: 1 ÷ 394. Ethanol: 2 ÷ 1367.
        "メタン：1 ÷ 891。オクタン：8 ÷ 5470。炭素：1 ÷ 394。エタノール：2 ÷ 1367。",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: 1 ÷ 891 = 1.12 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C<sub>8</sub>H<sub>18</sub>: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C: 1 ÷ 394 = 2.54 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C<sub>2</sub>H<sub>5</sub>OH: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><p>Methane releases the least CO<sub>2</sub> per kJ, because it has the most hydrogen per carbon atom.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>：1 ÷ 891 = 1.12 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C<sub>8</sub>H<sub>18</sub>：8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C：1 ÷ 394 = 2.54 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C<sub>2</sub>H<sub>5</sub>OH：2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><p>メタンは、炭素原子 1 個あたりの水素が最も多いので、kJ あたりの CO<sub>2</sub> が最も少なくなります。</p>",
      misconception: {
        // EN (option B): Octane has the largest Δ<i>H</i><sub>c</sub> per mole, but it also makes 8 mol of CO<sub>2</sub> per mole: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.
        "1": "オクタンは 1 mol あたりの Δ<i>H</i><sub>c</sub> が最大ですが、1 mol あたり 8 mol の CO<sub>2</sub> もできます。8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup> で、メタンより多くなります。",
        // EN (option C): Carbon gives 1 mol of CO<sub>2</sub> for only 394 kJ: the <em>most</em> CO<sub>2</sub> per kJ of these fuels.
        "2": "炭素は、394 kJ で CO<sub>2</sub> が 1 mol できます。これらの燃料の中で、kJ あたりの CO<sub>2</sub> が<em>最も多い</em>ものです。",
        // EN (option D): Ethanol is a biofuel, but burning it still releases CO<sub>2</sub>: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.
        "3": "エタノールはバイオ燃料ですが、燃やせばやはり CO<sub>2</sub> を放出します。2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup> で、メタンより多くなります。",
      },
    },

    // ── r1-3-q022 · short · exam · SL · Reactivity 1.3.3 · 4 marks
    "r1-3-q022": {
      // EN: <p>A country is deciding whether to build a new power station that burns coal or one that burns natural gas.</p><p>Evaluate the two fuels for this purpose.</p>
      stem: "<p>ある国が、石炭を燃やす発電所と天然ガスを燃やす発電所のどちらを新しく建てるか、決めようとしています。</p><p>この目的について、2 つの燃料を評価しなさい (evaluate)。</p>",
      hints: [
        // EN: Compare CO<sub>2</sub> per unit of energy, incomplete combustion, and other pollutants.
        "エネルギーあたりの CO<sub>2</sub>、不完全燃焼、そのほかの汚染物質を比べましょう。",
        // EN: “Evaluate” needs strengths and limitations of each, and a conclusion.
        "「評価しなさい (evaluate)」では、それぞれの長所と限界、そして結論が必要です。",
      ],
      // EN: <p>Any four points from the markscheme. A top answer uses a number (CO<sub>2</sub> per MJ or energy per gram), covers both fuels on both sides, and ends with a reasoned judgement.</p>
      solution: "<p>マークスキームから 4 点です。最高の答えは、数値（MJ あたりの CO<sub>2</sub> または 1 g あたりのエネルギー）を使い、両方の燃料の長所と短所を述べ、根拠のある判断で終わります。</p>",
      // EN: <p>Natural gas releases less CO<sub>2</sub> per unit of energy (about 49 g MJ<sup>−1</sup> against about 112 g MJ<sup>−1</sup> for carbon), so it adds less to the enhanced greenhouse effect. It burns more completely (less CO and soot) and contains little sulfur, so less <span class="chem">SO2</span> and acid rain. It releases more energy per gram. However, gas reserves may be smaller or must be imported; leaks of unburned methane are a strong greenhouse gas; and gas needs pipelines or liquefaction. Coal has large reserves, is cheap and easy to store, but releases the most CO<sub>2</sub> per unit of energy, plus SO<sub>2</sub>, soot and ash, and mining damages land. On balance, gas is the better choice for the environment, although it is still a non-renewable fossil fuel that releases CO<sub>2</sub>.</p>
      answer: "<p>天然ガスは、エネルギーあたりの CO<sub>2</sub> が石炭より少ない（約 49 g MJ<sup>−1</sup> に対して、炭素では約 112 g MJ<sup>−1</sup>）ので、強化された温室効果への寄与が小さくなります。また、より完全に燃え（CO やすすが少ない）、硫黄がほとんど含まれないので、<span class=\"chem\">SO2</span> と酸性雨も少なくなります。1 g あたりのエネルギーも大きいです。しかし、ガスの埋蔵量は少ないか、輸入しなければならないことがあります。燃えずに漏れたメタンは強力な温室効果ガスです。また、ガスにはパイプラインか液化が必要です。石炭は埋蔵量が多く、安く、貯蔵しやすいですが、エネルギーあたりの CO<sub>2</sub> が最も多く、SO<sub>2</sub>、すす、灰も出し、採掘は土地を傷めます。総合すると、環境にはガスのほうがよい選択ですが、それでも非再生可能な化石燃料で、CO<sub>2</sub> を放出します。</p>",
      markscheme: [
        // EN: Natural gas releases less CO₂ per unit of energy than coal (methane has more H per C).
        "天然ガスは、エネルギーあたりの CO₂ が石炭より少ない（メタンは C あたりの H が多い）。",
        // EN: Coal burns incompletely more easily / produces more soot and CO; and/or coal releases SO₂ (acid rain) and ash.
        "石炭のほうが不完全燃焼しやすい / すすと CO が多い。または / かつ、石炭は SO₂（酸性雨）と灰を出す。",
        // EN: An advantage of coal: large reserves / cheap / easy to store and transport as a solid.
        "石炭の長所：埋蔵量が多い / 安い / 固体なので貯蔵や運搬が簡単。",
        // EN: A disadvantage of gas: methane leaks are a greenhouse gas / needs pipelines or liquefaction / supply security. Both non-renewable.
        "ガスの短所：メタンの漏れは温室効果ガスになる / パイプラインか液化が必要 / 供給の安定性。どちらも非再生可能。",
        // EN: A judgement (for example: gas is less harmful, but both add CO₂).
        "判断（例：ガスのほうが害は小さいが、どちらも CO₂ を出す）。",
      ],
    },

    // ── r1-3-q023 · multi · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q023": {
      // EN: <p>Which statements about crude oil and the fuels made from it are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>原油と、そこからつくられる燃料についての記述のうち、正しいものはどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Crude oil is a mixture of hydrocarbons.
        "原油は炭化水素の混合物である。",
        // EN: Crude oil is renewable, because it is still forming today.
        "原油は、いまもできているので再生可能である。",
        // EN: Liquid fuels made from it, such as petrol, are easy to transport and store.
        "そこからつくられるガソリンなどの液体燃料は、運搬や貯蔵が簡単である。",
        // EN: When its fuels burn completely, the products are carbon dioxide and water.
        "その燃料が完全燃焼するときの生成物は、二酸化炭素と水である。",
        // EN: Fuels from crude oil can never contain sulfur compounds.
        "原油からつくられる燃料に、硫黄化合物が含まれることは決してない。",
      ],
      hints: [
        // EN: Renewable means replaced as fast as it is used.
        "再生可能とは、使う速さと同じ速さで補充されるという意味です。",
        // EN: Crude oil formed from living things, which contain more elements than just C and H.
        "原油は生き物からできたので、C と H 以外の元素も含んでいます。",
      ],
      // EN: <p>Crude oil is a hydrocarbon mixture; its liquid fuels are convenient to store and move; complete combustion gives CO<sub>2</sub> and H<sub>2</sub>O. It is non-renewable and can contain sulfur.</p>
      solution: "<p>原油は炭化水素の混合物で、その液体燃料は貯蔵や移動に便利です。完全燃焼では CO<sub>2</sub> と H<sub>2</sub>O ができます。原油は非再生可能で、硫黄を含むことがあります。</p>",
      misconception: {
        // EN (option B): It forms over millions of years, far slower than we use it, so it is non-renewable.
        "1": "原油は何百万年もかけてできるので、私たちが使う速さよりはるかに遅く、非再生可能です。",
        // EN (option E): Crude oil can contain sulfur compounds; burning them releases sulfur dioxide unless the sulfur is removed first.
        "4": "原油には硫黄化合物が含まれることがあります。先に硫黄を取り除かない限り、燃やすと二酸化硫黄が放出されます。",
      },
    },

    // ── r1-3-q024 · numeric · exam · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q024": {
      // EN: <p>Calculate the mass of carbon dioxide, in kg, produced when 1.00 kg of octane, <span class="chem">C8H18</span>, burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>
      stem: "<p>オクタン <span class=\"chem\">C8H18</span> 1.00 kg が完全燃焼するときにできる二酸化炭素の質量を kg 単位で計算しなさい (calculate)。（<i>A</i><sub>r</sub>：C 12.01、H 1.01、O 16.00）</p>",
      hints: [
        // EN: Find the amount of octane in 1000 g. <i>M</i>(C<sub>8</sub>H<sub>18</sub>) = 114.26 <span class="unit">g mol-1</span>.
        "1000 g のオクタンの物質量を求めます。<i>M</i>(C<sub>8</sub>H<sub>18</sub>) = 114.26 <span class=\"unit\">g mol-1</span>。",
        // EN: Each mole of octane gives 8 mol of <span class="chem">CO2</span> (44.01 <span class="unit">g mol-1</span>).
        "オクタン 1 mol から <span class=\"chem\">CO2</span>（44.01 <span class=\"unit\">g mol-1</span>）が 8 mol できます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(C<sub>8</sub>H<sub>18</sub>) = 1000 g ÷ 114.26 <span class="unit">g mol-1</span> = 8.7520 mol</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 8 × 8.7520 = 70.016 mol</div><div class="worked__math"><i>m</i>(CO<sub>2</sub>) = 70.016 × 44.01 = 3081 g = <strong>3.08 kg</strong></div><p>The CO<sub>2</sub> weighs about three times as much as the fuel, because each C atom (12) picks up two O atoms (32).</p>
      solution: "<div class=\"worked__math\"><i>n</i>(C<sub>8</sub>H<sub>18</sub>) = 1000 g ÷ 114.26 <span class=\"unit\">g mol-1</span> = 8.7520 mol</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 8 × 8.7520 = 70.016 mol</div><div class=\"worked__math\"><i>m</i>(CO<sub>2</sub>) = 70.016 × 44.01 = 3081 g = <strong>3.08 kg</strong></div><p>CO<sub>2</sub> の質量は燃料の約 3 倍です。C 原子（12）1 個が O 原子（32）2 個と結びつくからです。</p>",
    },

    // ── r1-3-q025 · numeric · challenge · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q025": {
      // EN: <p>Treat coal as pure carbon (<i>ΔH</i><sub>c</sub> = −394 <span class="unit">kJ mol-1</span>) and natural gas as methane (<i>ΔH</i><sub>c</sub> = −891 <span class="unit">kJ mol-1</span>).</p><p>A power station switches from coal to natural gas and keeps its energy output the same. By what factor does the mass of CO<sub>2</sub> it releases <strong>decrease</strong>? (That is, CO<sub>2</sub> from coal ÷ CO<sub>2</sub> from gas.)</p>
      stem: "<p>石炭を純粋な炭素（<i>ΔH</i><sub>c</sub> = −394 <span class=\"unit\">kJ mol-1</span>）、天然ガスをメタン（<i>ΔH</i><sub>c</sub> = −891 <span class=\"unit\">kJ mol-1</span>）として扱います。</p><p>ある発電所が、エネルギーの出力を変えずに、石炭から天然ガスに切り替えます。放出される CO<sub>2</sub> の質量は、何倍に<strong>減り</strong>ますか。（つまり、石炭からの CO<sub>2</sub> ÷ ガスからの CO<sub>2</sub> です。）</p>",
      hints: [
        // EN: Both fuels give 1 mol of CO<sub>2</sub> per mole burned. So compare the moles of fuel needed for the same energy.
        "どちらの燃料も、燃やした 1 mol あたり CO<sub>2</sub> が 1 mol できます。だから、同じエネルギーを得るのに必要な燃料の物質量を比べます。",
        // EN: For 1 kJ: coal needs 1/394 mol, methane needs 1/891 mol. Divide.
        "1 kJ あたり：石炭は 1/394 mol、メタンは 1/891 mol 必要です。割り算をします。",
      ],
      // EN: <div class="worked__math">mol CO<sub>2</sub> per kJ: coal 1 ÷ 394; methane 1 ÷ 891</div><div class="worked__math">factor = (1 ÷ 394) ÷ (1 ÷ 891) = 891 ÷ 394 = <strong>2.26</strong></div><p>The CO<sub>2</sub> released falls to less than half. Named slip: 394 ÷ 891 = 0.442 is the fraction remaining, not the factor of decrease.</p>
      solution: "<div class=\"worked__math\">kJ あたりの CO<sub>2</sub> の mol：石炭 1 ÷ 394、メタン 1 ÷ 891</div><div class=\"worked__math\">倍率 = (1 ÷ 394) ÷ (1 ÷ 891) = 891 ÷ 394 = <strong>2.26</strong></div><p>放出される CO<sub>2</sub> は半分より少なくなります。よくある間違いの例：394 ÷ 891 = 0.442 は残る割合であって、減る倍率ではありません。</p>",
    },

    // ── r1-3-q026 · short · challenge · SL · Reactivity 1.3.3 · 3 marks
    "r1-3-q026": {
      // EN: <p>Methane releases 55.5 <span class="unit">kJ g-1</span> and octane 47.9 <span class="unit">kJ g-1</span> when they burn completely. Yet most cars run on petrol (mainly octane-like hydrocarbons), not on methane.</p><p>Suggest reasons for this, and state one environmental advantage methane would have.</p>
      stem: "<p>メタンは完全燃焼で 55.5 <span class=\"unit\">kJ g-1</span>、オクタンは 47.9 <span class=\"unit\">kJ g-1</span> を放出します。それでも、ほとんどの車は、メタンではなくガソリン（主にオクタンのような炭化水素）で走ります。</p><p>その理由を提案し (suggest)、メタンがもつ環境面の長所を 1 つ述べなさい (state)。</p>",
      hints: [
        // EN: Energy per gram is not the only thing that matters in a vehicle. What about the space the fuel takes up?
        "車では、1 g あたりのエネルギーだけが重要なのではありません。燃料が占める空間はどうでしょうか。",
        // EN: What state is each fuel in at room temperature? How does that affect energy per dm<sup>3</sup>?
        "室温で、それぞれの燃料はどんな状態ですか。それは 1 dm<sup>3</sup> あたりのエネルギーにどう影響しますか。",
      ],
      // EN: <p>Energy per volume matters for a vehicle with a limited tank. A gas has a tiny density at normal pressure, so its energy per dm<sup>3</sup> is about a thousand times smaller than a liquid’s. Methane’s advantage is environmental: less CO<sub>2</sub> per MJ (49 against 64 g MJ<sup>−1</sup>) and cleaner burning.</p>
      solution: "<p>タンクの大きさが限られた車では、体積あたりのエネルギーが重要です。気体は、ふつうの圧力では密度がとても小さいので、1 dm<sup>3</sup> あたりのエネルギーは液体の約 1000 分の 1 です。メタンの長所は環境面にあります。MJ あたりの CO<sub>2</sub> が少なく（64 に対して 49 g MJ<sup>−1</sup>）、よりきれいに燃えることです。</p>",
      // EN: <p>Methane is a gas at room temperature, so one dm<sup>3</sup> holds very little mass and therefore little energy (about 36 kJ dm<sup>−3</sup> at 298 K and 100 kPa, against about 34 000 kJ dm<sup>−3</sup> for liquid octane). A car would need a very large tank, or the gas must be compressed in heavy high-pressure tanks. Liquids are easy to pump, store and carry, and the supply network for petrol already exists. Advantage of methane: it releases less CO<sub>2</sub> per unit of energy (more H per C) and burns more completely, giving less CO and soot.</p>
      answer: "<p>メタンは室温で気体なので、1 dm<sup>3</sup> に含まれる質量がごくわずかで、エネルギーも小さくなります（298 K、100 kPa で約 36 kJ dm<sup>−3</sup>、液体のオクタンは約 34 000 kJ dm<sup>−3</sup>）。車には非常に大きなタンクが必要になるか、重い高圧タンクに気体を圧縮しなければなりません。液体はポンプで送りやすく、貯蔵や運搬も簡単で、ガソリンの供給網もすでにあります。メタンの長所：エネルギーあたりの CO<sub>2</sub> が少なく（C あたりの H が多いから）、より完全に燃えるので、CO やすすが少なくなります。</p>",
      markscheme: [
        // EN: Methane is a gas / has a low density, so little energy per unit volume.
        "メタンは気体 / 密度が小さいので、体積あたりのエネルギーが小さい。",
        // EN: It would need large tanks or compression / liquefaction (heavy pressure tanks, safety); liquids are easy to store, pump and transport / existing infrastructure.
        "大きなタンクか、圧縮 / 液化が必要になる（重い高圧タンク、安全性）。液体は貯蔵、ポンプでの送り出し、運搬が簡単 / 既存のインフラがある。",
        // EN: Methane releases less CO₂ per kJ / burns more completely (less CO or soot).
        "メタンは kJ あたりの CO₂ が少ない / より完全に燃える（CO やすすが少ない）。",
      ],
    },

    // ── r1-3-q027 · order · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q027": {
      // EN: <p>Given <i>ΔH</i><sub>c</sub> values (<span class="unit">kJ mol-1</span>): <span class="chem">CH4</span> −891, <span class="chem">C3H8</span> −2219, <span class="chem">C8H18</span> −5470, <span class="chem">C</span> −394.</p><p>Put the fuels in order of the mass of CO<sub>2</sub> released per kJ of energy, <strong>smallest first</strong>.</p>
      stem: "<p><i>ΔH</i><sub>c</sub> の値（<span class=\"unit\">kJ mol-1</span>）が次のように与えられています。<span class=\"chem\">CH4</span> −891、<span class=\"chem\">C3H8</span> −2219、<span class=\"chem\">C8H18</span> −5470、<span class=\"chem\">C</span> −394。</p><p>放出されるエネルギー 1 kJ あたりの CO<sub>2</sub> の質量が<strong>小さい順</strong>に、燃料を並べなさい。</p>",
      options: [
        // EN: methane, <span class="chem">CH4</span>
        "メタン <span class=\"chem\">CH4</span>",
        // EN: propane, <span class="chem">C3H8</span>
        "プロパン <span class=\"chem\">C3H8</span>",
        // EN: octane, <span class="chem">C8H18</span>
        "オクタン <span class=\"chem\">C8H18</span>",
        // EN: carbon (as a model of coal), <span class="chem">C</span>
        "炭素（石炭のモデルとして）<span class=\"chem\">C</span>",
      ],
      hints: [
        // EN: Work out mol CO<sub>2</sub> ÷ energy released for each fuel.
        "それぞれの燃料について、CO<sub>2</sub> の mol ÷ 放出されるエネルギーを求めます。",
        // EN: Methane 1/891, propane 3/2219, octane 8/5470, carbon 1/394.
        "メタン 1/891、プロパン 3/2219、オクタン 8/5470、炭素 1/394。",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub> 1.12, C<sub>3</sub>H<sub>8</sub> 1.35, C<sub>8</sub>H<sub>18</sub> 1.46, C 2.54 (× 10<sup>−3</sup> mol CO<sub>2</sub> kJ<sup>−1</sup>)</div><p>As the ratio of H to C falls (4, 2.67, 2.25, 0), the CO<sub>2</sub> per kJ rises.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub> 1.12、C<sub>3</sub>H<sub>8</sub> 1.35、C<sub>8</sub>H<sub>18</sub> 1.46、C 2.54（× 10<sup>−3</sup> mol CO<sub>2</sub> kJ<sup>−1</sup>）</div><p>C に対する H の比が小さくなる（4、2.67、2.25、0）につれて、kJ あたりの CO<sub>2</sub> は増えます。</p>",
    },

    // ── r1-3-q043 · numeric · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q043": {
      // EN: <p>Ethanol has <i>ΔH</i><sub>c</sub> = −1367 <span class="unit">kJ mol-1</span> and <i>M</i> = 46.08 <span class="unit">g mol-1</span>. Calculate the energy released per gram of ethanol.</p>
      stem: "<p>エタノールの <i>ΔH</i><sub>c</sub> は −1367 <span class=\"unit\">kJ mol-1</span>、<i>M</i> は 46.08 <span class=\"unit\">g mol-1</span> です。エタノール 1 g あたりに放出されるエネルギーを計算しなさい (calculate)。</p>",
      hints: [
        // EN: Energy per gram = energy per mole ÷ mass per mole.
        "1 g あたりのエネルギー = 1 mol あたりのエネルギー ÷ 1 mol あたりの質量。",
        // EN: 1367 ÷ 46.08.
        "1367 ÷ 46.08。",
      ],
      // EN: <div class="worked__math">energy per gram = 1367 ÷ 46.08 = <strong>29.7 <span class="unit">kJ g-1</span></strong></div><p>Less than octane (47.9 <span class="unit">kJ g-1</span>): ethanol already contains oxygen, so it is partly oxidized before it burns.</p>
      solution: "<div class=\"worked__math\">1 g あたりのエネルギー = 1367 ÷ 46.08 = <strong>29.7 <span class=\"unit\">kJ g-1</span></strong></div><p>オクタン（47.9 <span class=\"unit\">kJ g-1</span>）より小さい値です。エタノールはすでに酸素を含んでいるので、燃える前から部分的に酸化されているのです。</p>",
    },

    // ── r1-3-q028 · mcq · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q028": {
      // EN: <p>Which is the balanced equation for photosynthesis?</p>
      stem: "<p>光合成のつり合った反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">6CO2 + 6H2O -> C6H12O6 + 6O2</span>
        "<span class=\"chem\">6CO2 + 6H2O -> C6H12O6 + 6O2</span>",
        // EN: <span class="chem">6CO + 6H2O -> C6H12O6 + 3O2</span>
        "<span class=\"chem\">6CO + 6H2O -> C6H12O6 + 3O2</span>",
        // EN: <span class="chem">C6H12O6 + 6O2 -> 6CO2 + 6H2O</span>
        "<span class=\"chem\">C6H12O6 + 6O2 -> 6CO2 + 6H2O</span>",
        // EN: <span class="chem">6CO2 + 6H2O -> C6H12O6 + 3O2</span>
        "<span class=\"chem\">6CO2 + 6H2O -> C6H12O6 + 3O2</span>",
      ],
      hints: [
        // EN: Plants take in carbon dioxide and water and release oxygen.
        "植物は二酸化炭素と水を取り込み、酸素を放出します。",
        // EN: Check that the oxygen atoms balance.
        "酸素原子がつり合っているか確かめます。",
      ],
      // EN: <div class="worked__math"><span class="chem">6CO2 + 6H2O -> C6H12O6 + 6O2</span></div><p>Light energy is absorbed: photosynthesis is endothermic.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">6CO2 + 6H2O -> C6H12O6 + 6O2</span></div><p>光エネルギーが吸収されます。光合成は吸熱反応です。</p>",
      misconception: {
        // EN (option B): Plants fix carbon dioxide, not carbon monoxide. The reactants of photosynthesis are <span class="chem">CO2</span> and <span class="chem">H2O</span>.
        "1": "植物が固定するのは、一酸化炭素ではなく二酸化炭素です。光合成の反応物は <span class=\"chem\">CO2</span> と <span class=\"chem\">H2O</span> です。",
        // EN (option C): This is the reverse: respiration (or the combustion of glucose). Photosynthesis uses carbon dioxide and water.
        "2": "これは逆の反応で、呼吸（またはグルコースの燃焼）です。光合成では二酸化炭素と水を使います。",
        // EN (option D): Count the O atoms: 12 + 6 = 18 on the left, but 6 + 6 = 12 on the right. Six <span class="chem">O2</span> are released.
        "3": "O 原子を数えると、左辺は 12 + 6 = 18 個ですが、右辺は 6 + 6 = 12 個です。放出される <span class=\"chem\">O2</span> は 6 個です。",
      },
    },

    // ── r1-3-q029 · mcq · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q029": {
      // EN: <p>What is meant by a <strong>renewable</strong> energy source?</p>
      stem: "<p><strong>再生可能</strong>なエネルギー源とは、どういう意味ですか。</p>",
      options: [
        // EN: A source that is replaced naturally at least as fast as it is used.
        "使う速さと同じかそれより速く、自然に補充されるエネルギー源。",
        // EN: A source that produces no carbon dioxide.
        "二酸化炭素を出さないエネルギー源。",
        // EN: Any fuel that was originally made by living things.
        "もともと生き物がつくった燃料すべて。",
        // EN: A fuel whose combustion products can be collected and burned again.
        "燃焼の生成物を集めて、もう一度燃やせる燃料。",
      ],
      hints: [
        // EN: Think about the timescale: can it be replaced within a human lifetime?
        "時間の長さを考えましょう。人の一生のうちに補充できますか。",
        // EN: Coal formed from plants. Is it renewable?
        "石炭は植物からできました。石炭は再生可能でしょうか。",
      ],
      // EN: <p>A renewable source is replenished at the rate it is used (or faster). Biofuels qualify because a new crop fixes carbon in months or years; fossil fuels took millions of years.</p>
      solution: "<p>再生可能なエネルギー源は、使う速さと同じ（またはそれより速い）速さで補充されます。バイオ燃料は、新しい作物が数か月から数年で炭素を固定するので、これに当てはまります。化石燃料は何百万年もかかりました。</p>",
      misconception: {
        // EN (option B): Renewable is about supply, not emissions. Burning a biofuel releases CO<sub>2</sub>, yet it is renewable.
        "1": "再生可能かどうかは供給の話で、排出の話ではありません。バイオ燃料も燃やせば CO<sub>2</sub> を放出しますが、再生可能です。",
        // EN (option C): Coal and crude oil came from living things, but they are non-renewable: they took millions of years to form.
        "2": "石炭と原油は生き物からできましたが、できるのに何百万年もかかったので、非再生可能です。",
        // EN (option D): Combustion products (<span class="chem">CO2</span>, <span class="chem">H2O</span>) cannot be burned again; they are fully oxidized.
        "3": "燃焼の生成物（<span class=\"chem\">CO2</span>、<span class=\"chem\">H2O</span>）は完全に酸化されているので、もう一度燃やすことはできません。",
      },
    },

    // ── r1-3-q030 · multi · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q030": {
      // EN: <p>Which of these are biofuels? Select <strong>all</strong> that apply.</p>
      stem: "<p>次のうち、バイオ燃料はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: ethanol made by fermenting sugar from maize
        "トウモロコシの糖を発酵させてつくったエタノール",
        // EN: biodiesel made from used cooking oil
        "使用済みの食用油からつくったバイオディーゼル",
        // EN: methane (biogas) from rotting animal manure
        "腐った家畜のふん尿から出るメタン（バイオガス）",
        // EN: methane (natural gas) from an underground gas field
        "地下のガス田から出るメタン（天然ガス）",
        // EN: coal
        "石炭",
      ],
      hints: [
        // EN: A biofuel comes from carbon fixed by photosynthesis over a short time.
        "バイオ燃料は、短期間に光合成で固定された炭素からできています。",
        // EN: Methane appears twice. Where did each sample come from?
        "メタンが 2 回出てきます。それぞれの試料は、どこから来ましたか。",
      ],
      // EN: <p>Bioethanol, biodiesel and biogas come from recent biological material. Natural gas and coal are fossil fuels, even though natural gas is the same compound as biogas.</p>
      solution: "<p>バイオエタノール、バイオディーゼル、バイオガスは、最近の生物由来の材料からできます。天然ガスと石炭は化石燃料です。天然ガスはバイオガスと同じ化合物ですが、化石燃料です。</p>",
      misconception: {
        // EN (option D): The same compound can be a biofuel or a fossil fuel. Natural gas was formed over millions of years, so it is a fossil fuel.
        "3": "同じ化合物が、バイオ燃料にも化石燃料にもなりえます。天然ガスは何百万年もかけてできたので、化石燃料です。",
        // EN (option E): Coal formed from ancient plants over millions of years: a fossil fuel, not a biofuel.
        "4": "石炭は、大昔の植物から何百万年もかけてできました。バイオ燃料ではなく、化石燃料です。",
      },
    },

    // ── r1-3-q031 · short · exam · SL · Reactivity 1.3.4 · 3 marks
    "r1-3-q031": {
      // EN: <p>An advertisement says: “Our bioethanol is carbon neutral.”</p><p>Evaluate this claim.</p>
      stem: "<p>ある広告が「当社のバイオエタノールはカーボンニュートラルです。」と述べています。</p><p>この主張を評価しなさい (evaluate)。</p>",
      hints: [
        // EN: Where did the carbon in the ethanol come from?
        "エタノールの炭素は、どこから来ましたか。",
        // EN: What else has to happen, and use energy, before the ethanol reaches a fuel tank?
        "エタノールが燃料タンクに届くまでに、ほかに何が行われ、エネルギーが使われますか。",
      ],
      // EN: <p>Give both sides and conclude. The theoretical cycle balances; the real process uses fossil energy.</p>
      solution: "<p>両方の立場を示して、結論を述べます。理論上の循環はつり合いますが、実際の工程では化石エネルギーを使います。</p>",
      // EN: <p>For: the carbon in bioethanol was taken from the atmosphere by photosynthesis recently, so the CO<sub>2</sub> released by fermentation and combustion (2 + 4 = 6 mol per mol of glucose) equals the CO<sub>2</sub> absorbed (6 mol). Against: growing, harvesting, fertilizing, transporting and distilling use energy, mostly from fossil fuels, so there is a net release of CO<sub>2</sub>; clearing land for crops can also release stored carbon. So the claim is not strictly true: bioethanol has lower net emissions than petrol but is not fully carbon neutral.</p>
      answer: "<p>賛成の根拠：バイオエタノールの炭素は、最近、光合成で大気から取り込まれたので、発酵と燃焼で放出される CO<sub>2</sub>（グルコース 1 mol あたり 2 + 4 = 6 mol）は、吸収された CO<sub>2</sub>（6 mol）と等しくなります。反対の根拠：栽培、収穫、施肥、輸送、蒸留にはエネルギーが使われ、そのほとんどは化石燃料に由来するので、正味では CO<sub>2</sub> が放出されます。作物のための土地の開墾も、蓄えられた炭素を放出することがあります。したがって、この主張は厳密には正しくありません。バイオエタノールの正味の排出量はガソリンより少ないものの、完全なカーボンニュートラルではありません。</p>",
      markscheme: [
        // EN: CO₂ released on burning (and fermentation) was absorbed by photosynthesis recently / equal amounts in theory.
        "燃焼（と発酵）で放出される CO₂ は、最近、光合成で吸収されたもの / 理論上は同じ量。",
        // EN: Energy for farming / fertilizer / transport / distillation usually comes from fossil fuels, releasing extra CO₂ (or land clearing releases CO₂).
        "農業 / 肥料 / 輸送 / 蒸留のエネルギーはたいてい化石燃料に由来し、余分な CO₂ を放出する（または土地の開墾で CO₂ が放出される）。",
        // EN: Judgement: lower net CO₂ than fossil fuels but not completely carbon neutral.
        "判断：正味の CO₂ は化石燃料より少ないが、完全なカーボンニュートラルではない。",
      ],
    },

    // ── r1-3-q032 · numeric · exam · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q032": {
      // EN: <p>1 mol of glucose made by photosynthesis is fermented: <span class="chem">C6H12O6 -> 2C2H5OH + 2CO2</span>. All the ethanol is then burned completely.</p><p>What is the <strong>total</strong> amount of CO<sub>2</sub>, in mol, released by the fermentation and the combustion together?</p>
      stem: "<p>光合成でつくられたグルコース 1 mol を発酵させます：<span class=\"chem\">C6H12O6 -> 2C2H5OH + 2CO2</span>。そのあと、エタノールをすべて完全燃焼させます。</p><p>発酵と燃焼を合わせて放出される CO<sub>2</sub> の<strong>合計</strong>の物質量は、何 mol ですか。</p>",
      hints: [
        // EN: Fermentation releases 2 mol of CO<sub>2</sub>. How many moles of ethanol are there to burn?
        "発酵では CO<sub>2</sub> が 2 mol 放出されます。燃やすエタノールは何 mol ありますか。",
        // EN: Each <span class="chem">C2H5OH</span> has 2 C atoms, so it gives 2 <span class="chem">CO2</span> when it burns.
        "<span class=\"chem\">C2H5OH</span> 1 個には C 原子が 2 個あるので、燃えると <span class=\"chem\">CO2</span> が 2 個できます。",
      ],
      // EN: <div class="worked__math">fermentation: 2 mol CO<sub>2</sub></div><div class="worked__math">combustion: 2 mol C<sub>2</sub>H<sub>5</sub>OH × 2 = 4 mol CO<sub>2</sub></div><div class="worked__math">total = <strong>6 mol</strong></div><p>This matches the 6 mol of CO<sub>2</sub> absorbed by photosynthesis to make 1 mol of glucose: the basis of the “carbon neutral” idea.</p>
      solution: "<div class=\"worked__math\">発酵：CO<sub>2</sub> 2 mol</div><div class=\"worked__math\">燃焼：C<sub>2</sub>H<sub>5</sub>OH 2 mol × 2 = CO<sub>2</sub> 4 mol</div><div class=\"worked__math\">合計 = <strong>6 mol</strong></div><p>これは、グルコース 1 mol をつくる光合成で吸収される CO<sub>2</sub> の 6 mol と一致します。「カーボンニュートラル」という考え方のもとになっています。</p>",
    },

    // ── r1-3-q033 · mcq · exam · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q033": {
      // EN: <p>Both coal and wood come from plants. Why is wood classed as a renewable fuel but coal is not?</p>
      stem: "<p>石炭も木材も植物からできています。木材は再生可能な燃料に分類されるのに、石炭は分類されないのはなぜですか。</p>",
      options: [
        // EN: Wood releases no carbon dioxide when it burns.
        "木材は燃えても二酸化炭素を放出しないから。",
        // EN: The carbon in wood was fixed by photosynthesis over a short time, and new trees can be grown within a human lifetime.
        "木材の炭素は短期間に光合成で固定されたものであり、人の一生のうちに新しい木を育てられるから。",
        // EN: Wood has a higher energy per gram than coal.
        "木材は石炭より 1 g あたりのエネルギーが大きいから。",
        // EN: Coal contains sulfur but wood does not.
        "石炭は硫黄を含むが、木材は含まないから。",
      ],
      hints: [
        // EN: Renewable is about the timescale of replacement.
        "再生可能かどうかは、補充にかかる時間の長さで決まります。",
        // EN: How long does it take to grow a tree? To make coal?
        "木を育てるのにどのくらいかかりますか。石炭ができるのには。",
      ],
      // EN: <p>The difference is time. Trees fix carbon from the air in years or decades and can be replanted; coal took millions of years to form and cannot be replaced on a human timescale.</p>
      solution: "<p>違いは時間です。木は、数年から数十年で空気中の炭素を固定し、植え直すこともできますが、石炭は何百万年もかけてできたので、人間の時間の尺度では補充できません。</p>",
      misconception: {
        // EN (option A): Wood releases CO<sub>2</sub> when it burns. “Renewable” is about how fast the source is replaced.
        "0": "木材も燃えれば CO<sub>2</sub> を放出します。「再生可能」は、そのエネルギー源がどれだけ速く補充されるかの話です。",
        // EN (option C): Energy per gram has nothing to do with being renewable (and wood is in fact lower than coal).
        "2": "1 g あたりのエネルギーは、再生可能かどうかとは関係ありません（実際、木材は石炭より小さい値です）。",
        // EN (option D): Sulfur content affects pollution, not whether a fuel is renewable.
        "3": "硫黄の含有量は汚染に影響しますが、燃料が再生可能かどうかには影響しません。",
      },
    },

    // ── r1-3-q034 · multi · challenge · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q034": {
      // EN: <p>Which statements are valid <strong>disadvantages</strong> of replacing petrol with bioethanol? Select <strong>all</strong> that apply.</p>
      stem: "<p>ガソリンをバイオエタノールに置き換えることの、妥当な<strong>短所</strong>はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Land used to grow fuel crops cannot be used to grow food.
        "燃料用の作物を育てる土地では、食料を育てられない。",
        // EN: Fertilizers, farm machinery and distillation use energy, often from fossil fuels.
        "肥料、農業機械、蒸留にエネルギーが使われ、それはしばしば化石燃料に由来する。",
        // EN: Ethanol releases less energy per gram than octane, so more fuel must be burned for the same distance.
        "エタノールはオクタンより 1 g あたりに放出するエネルギーが小さいので、同じ距離を走るのに多くの燃料を燃やさなければならない。",
        // EN: Burning ethanol releases about twice as much CO<sub>2</sub> per MJ as burning octane.
        "エタノールを燃やすと、オクタンを燃やすときの約 2 倍の CO<sub>2</sub> が MJ あたりに放出される。",
        // EN: Ethanol cannot be blended with petrol.
        "エタノールはガソリンに混ぜられない。",
      ],
      hints: [
        // EN: Think about land, energy used in production, and energy per gram.
        "土地、製造に使うエネルギー、1 g あたりのエネルギーについて考えましょう。",
        // EN: Ethanol: 2 mol CO<sub>2</sub> for 1367 kJ. Octane: 8 mol CO<sub>2</sub> for 5470 kJ. Compare.
        "エタノール：1367 kJ で CO<sub>2</sub> 2 mol。オクタン：5470 kJ で CO<sub>2</sub> 8 mol。比べてみましょう。",
      ],
      // EN: <div class="worked__math">CO<sub>2</sub> per MJ: ethanol 2 × 44.01 × 1000 ÷ 1367 = 64.4 g; octane 8 × 44.01 × 1000 ÷ 5470 = 64.4 g</div><p>Food against fuel, fossil energy in production, and lower energy per gram (29.7 against 47.9 kJ g<sup>−1</sup>) are real disadvantages.</p>
      solution: "<div class=\"worked__math\">MJ あたりの CO<sub>2</sub>：エタノール 2 × 44.01 × 1000 ÷ 1367 = 64.4 g、オクタン 8 × 44.01 × 1000 ÷ 5470 = 64.4 g</div><p>食料と燃料の対立、製造における化石エネルギー、1 g あたりのエネルギーが小さいこと（29.7 に対して 47.9 kJ g<sup>−1</sup>）は、本当の短所です。</p>",
      misconception: {
        // EN (option D): Using the given data, the two are almost identical: about 64.4 g of CO<sub>2</sub> per MJ for each. The real difference is that ethanol’s carbon was recently in the air.
        "3": "与えられたデータを使うと、両者はほぼ同じです。どちらも MJ あたり約 64.4 g の CO<sub>2</sub> です。本当の違いは、エタノールの炭素が最近まで空気中にあったことです。",
        // EN (option E): Ethanol is commonly blended with petrol (for example 10% ethanol) and used in existing engines.
        "4": "エタノールは、ガソリンに混ぜて（たとえばエタノール 10%）既存のエンジンで使うのがふつうです。",
      },
    },

    // ── r1-3-q035 · mcq · foundation · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q035": {
      // EN: <p>A hydrogen fuel cell has an <strong>acidic</strong> electrolyte. Which half-equation shows the reaction at the anode?</p>
      stem: "<p>水素燃料電池の電解質が<strong>酸性</strong>です。アノードでの反応を表す半反応式はどれですか。</p>",
      options: [
        // EN: <span class="chem">H2 + 2e- -> 2H-</span>
        "<span class=\"chem\">H2 + 2e- -> 2H-</span>",
        // EN: <span class="chem">H2 -> 2H+ + 2e-</span>
        "<span class=\"chem\">H2 -> 2H+ + 2e-</span>",
        // EN: <span class="chem">O2 + 4H+ + 4e- -> 2H2O</span>
        "<span class=\"chem\">O2 + 4H+ + 4e- -> 2H2O</span>",
        // EN: <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span>
        "<span class=\"chem\">H2 + 2OH- -> 2H2O + 2e-</span>",
      ],
      hints: [
        // EN: Oxidation happens at the anode. Is the fuel or the oxygen oxidized?
        "酸化はアノードで起こります。酸化されるのは燃料ですか、酸素ですか。",
        // EN: In acid, use H<sup>+</sup> ions to balance.
        "酸性では、H<sup>+</sup> イオンを使ってつり合わせます。",
      ],
      // EN: <p>At the anode, hydrogen is oxidized: it loses electrons and forms H<sup>+</sup> ions in the acidic electrolyte.</p><div class="worked__math"><span class="chem">H2 -> 2H+ + 2e-</span></div>
      solution: "<p>アノードでは水素が酸化されます。電子を失い、酸性の電解質の中で H<sup>+</sup> イオンになります。</p><div class=\"worked__math\"><span class=\"chem\">H2 -> 2H+ + 2e-</span></div>",
      misconception: {
        // EN (option A): Electrons on the left mean a reduction. Oxidation happens at the anode, so the fuel must lose electrons.
        "0": "電子が左辺にあるのは還元です。酸化はアノードで起こるので、燃料が電子を失わなければなりません。",
        // EN (option C): This is the reduction of oxygen. It happens at the cathode.
        "2": "これは酸素の還元で、カソードで起こります。",
        // EN (option D): This is the anode reaction in an <em>alkaline</em> cell. An acidic electrolyte contains H<sup>+</sup> ions, not OH<sup>−</sup>.
        "3": "これは<em>塩基性</em>の電池のアノードの反応です。酸性の電解質には、OH<sup>−</sup> ではなく H<sup>+</sup> イオンがあります。",
      },
    },

    // ── r1-3-q036 · mcq · foundation · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q036": {
      // EN: <p>What does a fuel cell do?</p>
      stem: "<p>燃料電池は何をしますか。</p>",
      options: [
        // EN: It burns a fuel to heat water, and the steam drives a turbine.
        "燃料を燃やして水を温め、蒸気でタービンを回す。",
        // EN: It stores electrical energy and releases it later, like a rechargeable battery.
        "充電式の電池のように、電気エネルギーをためておき、あとで放出する。",
        // EN: It uses electrical energy to split water into hydrogen and oxygen.
        "電気エネルギーを使って、水を水素と酸素に分解する。",
        // EN: It converts chemical energy from a fuel directly into electrical energy.
        "燃料の化学エネルギーを、直接、電気エネルギーに変える。",
      ],
      hints: [
        // EN: The key word in the definition is “directly”.
        "定義のキーワードは「直接」です。",
        // EN: Which energy goes in and which comes out?
        "入ってくるエネルギーと出ていくエネルギーは、それぞれ何ですか。",
      ],
      // EN: <p>A fuel cell converts the chemical energy of a continuously supplied fuel directly into electrical energy, without combustion and without the heat–steam–turbine steps.</p>
      solution: "<p>燃料電池は、連続して供給される燃料の化学エネルギーを、燃焼させることなく、熱、蒸気、タービンの段階も経ずに、直接、電気エネルギーに変えます。</p>",
      misconception: {
        // EN (option A): That is a thermal power station. A fuel cell does not burn the fuel; it oxidizes it at an electrode.
        "0": "それは火力発電所です。燃料電池は燃料を燃やさず、電極で酸化します。",
        // EN (option B): A fuel cell is not recharged: it keeps working as long as fuel and oxygen are supplied.
        "1": "燃料電池は充電しません。燃料と酸素が供給される限り、はたらき続けます。",
        // EN (option C): That is electrolysis, the reverse process. A fuel cell produces electrical energy.
        "2": "それは逆の過程である電気分解です。燃料電池は電気エネルギーをつくります。",
      },
    },

    // ── r1-3-q037 · short · exam · SL · Reactivity 1.3.5 · 2 marks
    "r1-3-q037": {
      // EN: <p>In an <strong>alkaline</strong> hydrogen fuel cell, the anode reaction is <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span>.</p><p>Deduce the half-equation at the cathode, and the overall equation for the cell.</p>
      stem: "<p><strong>塩基性</strong>の水素燃料電池で、アノードの反応は <span class=\"chem\">H2 + 2OH- -> 2H2O + 2e-</span> です。</p><p>カソードの半反応式と、電池全体の反応式を導きなさい (deduce)。</p>",
      hints: [
        // EN: At the cathode oxygen is reduced. In alkali, balance with <span class="chem">H2O</span> and <span class="chem">OH-</span>, not <span class="chem">H+</span>.
        "カソードでは酸素が還元されます。塩基性では、<span class=\"chem\">H+</span> ではなく <span class=\"chem\">H2O</span> と <span class=\"chem\">OH-</span> でつり合わせます。",
        // EN: Double the anode equation so both involve 4e<sup>−</sup>, add, and cancel what appears on both sides.
        "アノードの式を 2 倍して、どちらも 4e<sup>−</sup> にし、足し合わせて、両辺にあるものを消します。",
      ],
      // EN: <div class="worked__math"><span class="chem">O2 + 2H2O + 4e- -> 4OH-</span></div><div class="worked__math"><span class="chem">2H2 + 4OH- -> 4H2O + 4e-</span></div><p>Adding: 2H<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4OH<sup>−</sup>. Cancel 4OH<sup>−</sup> and 2H<sub>2</sub>O:</p><div class="worked__math"><span class="chem">2H2 + O2 -> 2H2O</span></div>
      solution: "<div class=\"worked__math\"><span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span></div><div class=\"worked__math\"><span class=\"chem\">2H2 + 4OH- -> 4H2O + 4e-</span></div><p>足し合わせると、2H<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4OH<sup>−</sup>。4OH<sup>−</sup> と 2H<sub>2</sub>O を消すと：</p><div class=\"worked__math\"><span class=\"chem\">2H2 + O2 -> 2H2O</span></div>",
      // EN: <p>Cathode: <span class="chem">O2 + 2H2O + 4e- -> 4OH-</span>. Overall: <span class="chem">2H2 + O2 -> 2H2O</span>.</p>
      answer: "<p>カソード：<span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span>。全体：<span class=\"chem\">2H2 + O2 -> 2H2O</span>。</p>",
      markscheme: [
        // EN: Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (accept multiples or fractions).
        "カソード：O₂ + 2H₂O + 4e⁻ → 4OH⁻（倍数や分数も可）。",
        // EN: Overall: 2H₂ + O₂ → 2H₂O (accept H₂ + ½O₂ → H₂O).
        "全体：2H₂ + O₂ → 2H₂O（H₂ + ½O₂ → H₂O も可）。",
      ],
    },

    // ── r1-3-q038 · numeric · exam · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q038": {
      // EN: <p>In a methanol fuel cell the anode reaction is <span class="chem">CH3OH + H2O -> CO2 + 6H+ + 6e-</span>.</p><p>Calculate the amount of electrons, in mol, that flow through the external circuit when 0.250 mol of methanol is oxidized.</p>
      stem: "<p>メタノール燃料電池で、アノードの反応は <span class=\"chem\">CH3OH + H2O -> CO2 + 6H+ + 6e-</span> です。</p><p>メタノール 0.250 mol が酸化されるとき、外部回路を流れる電子の物質量を mol 単位で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Read the ratio of electrons to methanol from the half-equation.
        "半反応式から、電子とメタノールの比を読み取ります。",
        // EN: Multiply 0.250 mol by 6.
        "0.250 mol に 6 をかけます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(e<sup>−</sup>) = 6 × 0.250 = <strong>1.50 mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(e<sup>−</sup>) = 6 × 0.250 = <strong>1.50 mol</strong></div>",
    },

    // ── r1-3-q039 · order · exam · SL · Reactivity 1.3.5 · 2 marks
    "r1-3-q039": {
      // EN: <p>Put these steps in order to deduce the anode half-equation for a methanol fuel cell with an acidic electrolyte.</p>
      stem: "<p>酸性の電解質をもつメタノール燃料電池のアノードの半反応式を導く手順を、正しい順に並べなさい。</p>",
      options: [
        // EN: Write methanol going to carbon dioxide: <span class="chem">CH3OH -> CO2</span>.
        "メタノールが二酸化炭素になる変化を書く：<span class=\"chem\">CH3OH -> CO2</span>。",
        // EN: Balance oxygen by adding one <span class="chem">H2O</span> to the left.
        "左辺に <span class=\"chem\">H2O</span> を 1 個加えて、酸素をつり合わせる。",
        // EN: Balance hydrogen by adding six <span class="chem">H+</span> to the right.
        "右辺に <span class=\"chem\">H+</span> を 6 個加えて、水素をつり合わせる。",
        // EN: Balance charge by adding six electrons to the right.
        "右辺に電子を 6 個加えて、電荷をつり合わせる。",
        // EN: Check that atoms and charges balance, and that electrons are products (oxidation).
        "原子と電荷がつり合っていること、電子が生成物側にあること（酸化）を確かめる。",
      ],
      hints: [
        // EN: Balance atoms other than O and H first, then O with water, then H with H<sup>+</sup>.
        "まず O と H 以外の原子、次に水で O、次に H<sup>+</sup> で H をつり合わせます。",
        // EN: Electrons are added last, to balance the charge.
        "電子は最後に、電荷をつり合わせるために加えます。",
      ],
      // EN: <div class="worked__math"><span class="chem">CH3OH + H2O -> CO2 + 6H+ + 6e-</span></div><p>The order is always: other atoms, oxygen (with H<sub>2</sub>O), hydrogen (with H<sup>+</sup> in acid), charge (with e<sup>−</sup>), check.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">CH3OH + H2O -> CO2 + 6H+ + 6e-</span></div><p>順序はいつも同じです。そのほかの原子、酸素（H<sub>2</sub>O で）、水素（酸性では H<sup>+</sup> で）、電荷（e<sup>−</sup> で）、確認の順です。</p>",
    },

    // ── r1-3-q040 · numeric · challenge · SL · Reactivity 1.3.5 · 3 marks
    "r1-3-q040": {
      // EN: <p>A methanol fuel cell with an acidic electrolyte uses 2.50 g of methanol, <span class="chem">CH3OH</span>.</p><p>Calculate the mass, in g, of oxygen consumed at the cathode. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>
      stem: "<p>酸性の電解質をもつメタノール燃料電池が、メタノール <span class=\"chem\">CH3OH</span> 2.50 g を使います。</p><p>カソードで消費される酸素の質量を g 単位で計算しなさい (calculate)。（<i>A</i><sub>r</sub>：C 12.01、H 1.01、O 16.00）</p>",
      hints: [
        // EN: Use the electrons: 1 mol of methanol releases 6 mol of e<sup>−</sup>; 1 mol of <span class="chem">O2</span> takes 4 mol of e<sup>−</sup>.
        "電子を使います。メタノール 1 mol は 6 mol の e<sup>−</sup> を放出し、<span class=\"chem\">O2</span> 1 mol は 4 mol の e<sup>−</sup> を受け取ります。",
        // EN: So 1 mol of methanol needs 6 ÷ 4 = 1.5 mol of <span class="chem">O2</span>. <i>n</i>(CH<sub>3</sub>OH) = 2.50 ÷ 32.05.
        "よって、メタノール 1 mol には <span class=\"chem\">O2</span> が 6 ÷ 4 = 1.5 mol 必要です。<i>n</i>(CH<sub>3</sub>OH) = 2.50 ÷ 32.05。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CH<sub>3</sub>OH) = 2.50 g ÷ 32.05 <span class="unit">g mol-1</span> = 0.078003 mol</div><div class="worked__math"><i>n</i>(e<sup>−</sup>) = 6 × 0.078003 = 0.46802 mol</div><div class="worked__math"><i>n</i>(O<sub>2</sub>) = 0.46802 ÷ 4 = 0.11700 mol</div><div class="worked__math"><i>m</i>(O<sub>2</sub>) = 0.11700 × 32.00 = <strong>3.74 g</strong></div><p>Check with the overall equation <span class="chem">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>: 3 ÷ 2 = 1.5 mol of O<sub>2</sub> per mol of methanol. Named slips: 2.50 g uses a 1 : 1 ratio; 1.66 g inverts the ratio (2 : 3 instead of 3 : 2).</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>OH) = 2.50 g ÷ 32.05 <span class=\"unit\">g mol-1</span> = 0.078003 mol</div><div class=\"worked__math\"><i>n</i>(e<sup>−</sup>) = 6 × 0.078003 = 0.46802 mol</div><div class=\"worked__math\"><i>n</i>(O<sub>2</sub>) = 0.46802 ÷ 4 = 0.11700 mol</div><div class=\"worked__math\"><i>m</i>(O<sub>2</sub>) = 0.11700 × 32.00 = <strong>3.74 g</strong></div><p>全体の反応式 <span class=\"chem\">2CH3OH + 3O2 -> 2CO2 + 4H2O</span> で確かめます：メタノール 1 mol あたり O<sub>2</sub> は 3 ÷ 2 = 1.5 mol です。よくある間違いの例：2.50 g は 1 : 1 の比を使った場合、1.66 g は比を逆にした（3 : 2 ではなく 2 : 3）場合です。</p>",
    },

    // ── r1-3-q041 · mcq · challenge · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q041": {
      // EN: <p>Which statement about a hydrogen fuel cell with an <strong>alkaline</strong> electrolyte is correct?</p>
      stem: "<p><strong>塩基性</strong>の電解質をもつ水素燃料電池について、正しい記述はどれですか。</p>",
      options: [
        // EN: Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the cathode.
        "水はアノードでできて、OH<sup>−</sup> イオンは電解質の中をカソードへ向かって移動する。",
        // EN: Water forms at the cathode, and H<sup>+</sup> ions move through the electrolyte towards the cathode.
        "水はカソードでできて、H<sup>+</sup> イオンは電解質の中をカソードへ向かって移動する。",
        // EN: Water forms at the cathode, and electrons move through the electrolyte towards the cathode.
        "水はカソードでできて、電子は電解質の中をカソードへ向かって移動する。",
        // EN: Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the anode.
        "水はアノードでできて、OH<sup>−</sup> イオンは電解質の中をアノードへ向かって移動する。",
      ],
      hints: [
        // EN: Write both half-equations for the alkaline cell. Where does H<sub>2</sub>O appear as a product?
        "塩基性の電池の 2 つの半反応式を書きます。H<sub>2</sub>O が生成物として現れるのはどちらですか。",
        // EN: Where are OH<sup>−</sup> ions made, and where are they used up?
        "OH<sup>−</sup> イオンはどこでできて、どこで使われますか。",
      ],
      // EN: <div class="worked__math">anode: <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span></div><div class="worked__math">cathode: <span class="chem">O2 + 2H2O + 4e- -> 4OH-</span></div><p>Water is a product at the anode. OH<sup>−</sup> ions form at the cathode and are consumed at the anode, so they move towards the anode.</p>
      solution: "<div class=\"worked__math\">アノード：<span class=\"chem\">H2 + 2OH- -> 2H2O + 2e-</span></div><div class=\"worked__math\">カソード：<span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span></div><p>水はアノードで生成物になります。OH<sup>−</sup> イオンはカソードでできてアノードで消費されるので、アノードへ向かって移動します。</p>",
      misconception: {
        // EN (option A): OH<sup>−</sup> ions are made at the cathode (<span class="chem">O2 + 2H2O + 4e- -> 4OH-</span>) and used up at the anode, so they move towards the anode.
        "0": "OH<sup>−</sup> イオンはカソード（<span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span>）でできて、アノードで使われるので、アノードへ向かって移動します。",
        // EN (option B): That describes the acidic cell. An alkaline electrolyte carries charge with OH<sup>−</sup> ions.
        "1": "それは酸性の電池の説明です。塩基性の電解質では、OH<sup>−</sup> イオンが電荷を運びます。",
        // EN (option C): Electrons travel through the external wire, not through the electrolyte. Ions carry the charge in the electrolyte.
        "2": "電子が移動するのは外部の導線で、電解質の中ではありません。電解質の中で電荷を運ぶのはイオンです。",
      },
    },

    // ── r1-3-q042 · short · exam · SL · Reactivity 1.3.5 · 3 marks
    "r1-3-q042": {
      // EN: <p>Compare using hydrogen in a fuel cell to power a bus with burning hydrogen in an engine. Give one advantage of the fuel cell, and discuss whether a hydrogen fuel cell bus produces no CO<sub>2</sub> at all.</p>
      stem: "<p>バスを動かすために、水素を燃料電池で使う場合と、エンジンで燃やす場合を比較しなさい (compare)。燃料電池の長所を 1 つ挙げ、水素燃料電池のバスが CO<sub>2</sub> をまったく出さないかどうかを論じなさい (discuss)。</p>",
      hints: [
        // EN: How many energy changes happen in an engine compared with a fuel cell?
        "エンジンと燃料電池では、エネルギーの変換が何回起こりますか。",
        // EN: Where does the hydrogen come from?
        "その水素は、どこから来ましたか。",
      ],
      // EN: <p>Efficiency comes from skipping the heat step. The “zero emissions” claim holds only where the bus is used; the overall CO<sub>2</sub> depends on how the hydrogen was made.</p>
      solution: "<p>効率が高いのは、熱の段階を省くからです。「排出ゼロ」という主張が成り立つのは、バスを使う場所だけです。全体の CO<sub>2</sub> は、水素のつくり方によって決まります。</p>",
      // EN: <p>The fuel cell converts chemical energy directly to electrical energy, so it is more efficient: fewer energy-transfer steps and less energy wasted as heat (it is also quiet). At the bus itself, the only product is water, so no CO<sub>2</sub> is released there. But most hydrogen is made from fossil fuels such as methane, which releases CO<sub>2</sub>; only hydrogen made by electrolysis with renewable electricity is close to zero-carbon.</p>
      answer: "<p>燃料電池は化学エネルギーを直接電気エネルギーに変えるので、効率が高くなります。エネルギー変換の段階が少なく、熱として無駄になるエネルギーが少ないのです（静かでもあります）。バス自体では、生成物は水だけなので、そこでは CO<sub>2</sub> は放出されません。しかし、水素の大部分はメタンなどの化石燃料からつくられ、そのとき CO<sub>2</sub> が放出されます。再生可能な電力による電気分解でつくった水素だけが、ほぼ炭素ゼロに近くなります。</p>",
      markscheme: [
        // EN: Fuel cell is more efficient / converts chemical energy directly to electrical energy / less waste heat.
        "燃料電池のほうが効率が高い / 化学エネルギーを直接電気エネルギーに変える / むだな熱が少ない。",
        // EN: Only product at the bus is water / no CO₂ (or CO, soot) emitted when it is used.
        "バスでの生成物は水だけ / 使うときに CO₂（や CO、すす）が出ない。",
        // EN: Hydrogen production (e.g. from methane / using fossil-fuel electricity) releases CO₂, so not zero overall.
        "水素の製造（例：メタンから / 化石燃料の電気を使って）で CO₂ が出るので、全体ではゼロではない。",
      ],
    },

  }
});
