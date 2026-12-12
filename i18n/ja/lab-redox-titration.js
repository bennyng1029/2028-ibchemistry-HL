/* lab-redox-titration — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-redox-titration', {
  strings: {

    // page title (browser tab)
    "Lab 17 Redox titration with manganate(VII) | IB Chem Lab": "実験 17 マンガン(VII)酸イオンによる酸化還元滴定 | IB Chem Lab",

    // Redox titration with manganate(VII) > page header > p
    "Lab 17 · Reactivity 3.2": "実験 17 · Reactivity 3.2",

    // Redox titration with manganate(VII) > page header > h1
    "Redox titration with manganate(VII)": "マンガン(VII)酸イオンによる酸化還元滴定",

    // Redox titration with manganate(VII) > page header > span
    "How can the colour of one reagent be used to count the iron(II) ions in a sample, with no indicator at all?": "試薬の色を利用すれば、指示薬をまったく使わずに、試料中の鉄(II)イオンの量を数えられるのはなぜでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 3.2.2 (half-equations and redox equations in acid), together with the mole calculations from Structure 1.4.5 and the titration technique. Tick each item when you can do it without help.": "この実験では、Reactivity 3.2.2（酸性溶液での半反応式と酸化還元反応式）の技能を、Structure 1.4.5 の物質量の計算と滴定の技術とあわせて練習します。助けなしでできるようになったら、項目にチェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "Write the half-equations for manganate(VII) in acid and for iron(II), and combine them into the overall equation with the mole ratio 1 : 5.": "酸性溶液中のマンガン(VII)酸イオンと鉄(II)の半反応式を書き、それらを物質量の比 1 : 5 で全体の反応式にまとめる。",

    // What you need to be able to do > checklist > span
    "Explain why dilute sulfuric acid is used in excess, and why hydrochloric acid and nitric acid are not.": "希硫酸を過剰に使い、塩酸や硝酸は使わない理由を説明する。",

    // What you need to be able to do > checklist > span
    "Explain why the titration is self-indicating, and describe the end point.": "この滴定が自己指示型である理由を説明し、終点を記述する。",

    // What you need to be able to do > checklist > span
    "Describe good titration technique: rinsing, filling, removing the funnel, reading the upper meniscus, a rough titration, then drop-by-drop near the end point.": "よい滴定の技術を記述する。すすぎ、満たし方、ろうとを外すこと、メニスカスの上端を読むこと、予備滴定、終点の近くで 1 滴ずつ加えること。",

    // What you need to be able to do > checklist > span
    "Record burette readings correctly, choose the concordant titres and find their mean.": "ビュレットの読みを正しく記録し、一致した滴定値を選んで、その平均を求める。",

    // What you need to be able to do > checklist > span
    "Calculate the concentration of iron(II), or the mass and percentage by mass of iron in a tablet, from the mean titre.": "平均の滴定値から、鉄(II)の濃度、または錠剤中の鉄の質量と質量百分率を計算する。",

    // What you need to be able to do > checklist > span
    "Find the uncertainty of a titre and of the result, and compare the percentage error with the percentage uncertainty.": "滴定値と結果の不確かさを求め、百分率誤差と百分率の不確かさをくらべる。",

    // What you need to be able to do > checklist > span
    "Name the main random and systematic errors, say which way each moves the result, and suggest realistic improvements.": "おもな偶然誤差と系統誤差をあげ、それぞれが結果をどちらにずらすかを述べ、現実的な改善策を提案する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use standard electrode potentials to show why manganate(VII) can oxidize chloride ions.": "標準電極電位を使って、マンガン(VII)酸イオンが塩化物イオンを酸化できる理由を示す。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背景にある化学",

    // The chemistry behind it > p
    "Many iron supplement tablets contain iron(II) sulfate. A <dfn data-def=\"A method of finding the amount of a substance in solution by adding a reagent of known concentration from a burette until the reaction is just complete.\">titration</dfn> can find how much iron(II) is in a tablet, as long as we can tell when the reaction is just complete. Acidified potassium manganate(VII) does the job: it oxidizes iron(II) ions to iron(III) ions, and it changes colour by itself when all the iron(II) has gone.": "鉄剤の錠剤の多くは、硫酸鉄(II)を含んでいます。反応がちょうど完了した時点がわかれば、<dfn data-def=\"濃度がわかっている試薬をビュレットから加え、反応がちょうど完了するまでに必要な量から、溶液中の物質の量を求める方法。\">滴定 <span class=\"en-term\">(titration)</span></dfn>で、錠剤中の鉄(II)の量を求められます。酸性にしたマンガン(VII)酸カリウムはこれに向いています。鉄(II)イオンを鉄(III)イオンに酸化し、鉄(II)がなくなると、それ自身が色を変えるからです。",

    // The chemistry behind it > data-def attribute
    "A method of finding the amount of a substance in solution by adding a reagent of known concentration from a burette until the reaction is just complete.": "濃度がわかっている試薬をビュレットから加え、反応がちょうど完了するまでに必要な量から、溶液中の物質の量を求める方法。",

    // The chemistry behind it > equation > dt
    "reduction": "還元",

    // The chemistry behind it > equation > dd
    "manganese goes from +7 to +2: five electrons are gained": "マンガンが +7 から +2 になる：電子 5 個を受け取る",

    // The chemistry behind it > equation > dt
    "oxidation": "酸化",

    // The chemistry behind it > equation > dd
    "iron goes from +2 to +3: one electron is lost": "鉄が +2 から +3 になる：電子 1 個を失う",

    // The chemistry behind it > p
    "Five electrons are gained by each manganate(VII) ion, and each iron(II) ion loses one. So five iron(II) ions are needed to match one manganate(VII) ion. Multiply the oxidation half-equation by 5 and add:": "マンガン(VII)酸イオン 1 個は電子を 5 個受け取り、鉄(II)イオン 1 個は電子を 1 個失います。したがって、マンガン(VII)酸イオン 1 個につり合うのは鉄(II)イオン 5 個です。酸化の半反応式を 5 倍して足します。",

    // The chemistry behind it > equation > dt
    "mole ratio": "物質量の比",

    // The chemistry behind it > equation > dd
    "<i>n</i>(MnO<sub>4</sub><sup>−</sup>) : <i>n</i>(Fe<sup>2+</sup>) = 1 : 5": "<i>n</i>(MnO<sub>4</sub><sup>−</sup>) : <i>n</i>(Fe<sup>2+</sup>) = 1 : 5",

    // The chemistry behind it > p
    "Half-equations are built step by step on the topic page: <a href=\"../topics/r3-2.html#half-equations\">half-equations</a>. The mole calculation uses <i>n</i> = <i>CV</i> from <a href=\"../topics/s1-4.html#concentration\">Structure 1.4.5</a>.": "半反応式の組み立て方は、トピックのページで 1 段階ずつ説明しています：<a href=\"../topics/r3-2.html#half-equations\">半反応式</a>。物質量の計算には、<a href=\"../topics/s1-4.html#concentration\">Structure 1.4.5</a> の <i>n</i> = <i>CV</i> を使います。",

    // The chemistry behind it > h3
    "Why no indicator is needed": "指示薬がいらない理由",

    // The chemistry behind it > p
    "Manganate(VII) ions are an intense purple. The product, manganese(II), is almost colourless. While iron(II) is left in the flask, every drop of purple is decolourized as soon as it mixes in. At the <dfn data-def=\"The point in a titration where the reaction is just complete. It is shown by a colour change, here the first faint pink that stays.\">end point</dfn> there is no iron(II) left to react with, so the next drop of manganate(VII) is not decolourized. The solution turns <b>faint pink</b> and stays that way for about 30 s. The reagent is its own indicator: the titration is <dfn data-def=\"A titration in which one of the reagents changes colour at the end point, so that no separate indicator is added.\">self-indicating</dfn>.": "マンガン(VII)酸イオンは濃い紫色です。生成物のマンガン(II)はほとんど無色です。フラスコに鉄(II)が残っているあいだは、加えた紫色の 1 滴ごとに、混ざった瞬間に色が消えます。<dfn data-def=\"反応がちょうど完了した、滴定の中の点。色の変化で知る。ここでは、消えずに残る最初のうすい桃色。\">終点 <span class=\"en-term\">(end point)</span></dfn>では、反応する鉄(II)がもう残っていないので、次の 1 滴のマンガン(VII)酸イオンは脱色されません。溶液は<b>うすい桃色</b>になり、約 30 s そのままです。試薬自身が指示薬のはたらきをします。この滴定は<dfn data-def=\"終点で試薬の一つが色を変えるので、別の指示薬を加えなくてよい滴定。\">自己指示型 <span class=\"en-term\">(self-indicating)</span></dfn>です。",

    // The chemistry behind it > data-def attribute
    "The point in a titration where the reaction is just complete. It is shown by a colour change, here the first faint pink that stays.": "反応がちょうど完了した、滴定の中の点。色の変化で知る。ここでは、消えずに残る最初のうすい桃色。",

    // The chemistry behind it > data-def attribute
    "A titration in which one of the reagents changes colour at the end point, so that no separate indicator is added.": "終点で試薬の一つが色を変えるので、別の指示薬を加えなくてよい滴定。",

    // The chemistry behind it > h3
    "Why dilute sulfuric acid, and why in excess": "希硫酸を使う理由と、過剰に使う理由",

    // The chemistry behind it > li
    "<strong>The half-equation needs H<sup>+</sup>.</strong> Each manganate(VII) ion uses 8 H<sup>+</sup>. If there is not enough acid, a brown precipitate of manganese(IV) oxide, <span class=\"chem\">MnO2</span>, can form instead of colourless <span class=\"chem\">Mn^2+</span>. Then the 1 : 5 ratio no longer holds and the end point is hidden by the brown solid.": "<strong>半反応式には H<sup>+</sup> が必要です。</strong>マンガン(VII)酸イオン 1 個は 8 H<sup>+</sup> を使います。酸が足りないと、無色の <span class=\"chem\">Mn^2+</span> のかわりに、酸化マンガン(IV) <span class=\"chem\">MnO2</span> の褐色の沈殿ができることがあります。すると 1 : 5 の比は成り立たなくなり、終点は褐色の固体にかくれてしまいます。",

    // The chemistry behind it > li
    "<strong>Sulfate is a safe choice.</strong> Sulfate ions do not react with manganate(VII) or with iron(II), so they do not change the amount of manganate(VII) used.": "<strong>硫酸イオンは安全な選択です。</strong>硫酸イオンはマンガン(VII)酸イオンとも鉄(II)とも反応しないので、使うマンガン(VII)酸イオンの量を変えません。",

    // The chemistry behind it > li
    "<strong>Not hydrochloric acid.</strong> Manganate(VII) can oxidize chloride ions to chlorine. The manganate(VII) used up in this side reaction is counted as if it had reacted with iron(II), so the titre is too large and the iron is overestimated. You may notice a smell of chlorine.": "<strong>塩酸は使いません。</strong>マンガン(VII)酸イオンは塩化物イオンを酸化して塩素にすることがあります。この副反応で使われたマンガン(VII)酸イオンも、鉄(II)と反応したものとして数えられるので、滴定値が大きくなりすぎ、鉄の量を多く見積もってしまいます。塩素のにおいに気づくこともあります。",

    // The chemistry behind it > li
    "<strong>Not nitric acid.</strong> Nitric acid is itself an oxidizing agent. It can oxidize iron(II), so it competes with the manganate(VII).": "<strong>硝酸は使いません。</strong>硝酸はそれ自身が酸化剤です。鉄(II)を酸化することがあるので、マンガン(VII)酸イオンと競い合ってしまいます。",

    // The chemistry behind it > Additional HL > h3
    "Using electrode potentials to see why chloride is a problem": "電極電位から、塩化物イオンが問題になる理由を考える",

    // The chemistry behind it > Additional HL > p
    "Standard electrode potentials (these are the data booklet values; check them against your own copy):": "標準電極電位（データブックレットの値です。手もとのものと照らし合わせてください）：",

    // The chemistry behind it > table > Additional HL > caption
    "Electrode potentials used in this lab": "この実験で使う電極電位",

    // The chemistry behind it > table > Additional HL > th
    "Half-equation": "半反応式",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">MnO4- + 8H+ + 5e- &lt;=&gt; Mn^2+ + 4H2O</span>": "<span class=\"chem\">MnO4- + 8H+ + 5e- &lt;=&gt; Mn^2+ + 4H2O</span>",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Cl2 + 2e- &lt;=&gt; 2Cl-</span>": "<span class=\"chem\">Cl2 + 2e- &lt;=&gt; 2Cl-</span>",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Fe^3+ + e- &lt;=&gt; Fe^2+</span>": "<span class=\"chem\">Fe^3+ + e- &lt;=&gt; Fe^2+</span>",

    // The chemistry behind it > Additional HL > p
    "Manganate(VII) is the more positive couple, so it is the oxidizing agent in both reactions. For iron(II): <i>E</i>°<sub>cell</sub> = +1.51 − (+0.77) = +0.74 V. For chloride: <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V. Both are positive, so both reactions are feasible under standard conditions. The iron reaction is the one we want. The chloride reaction is the unwanted one, and its potential tells you that hydrochloric acid cannot be ignored as a possible oxidizable species. A positive <i>E</i>°<sub>cell</sub> says a reaction is feasible, not how fast it is.": "マンガン(VII)酸イオンの組は、より正の組なので、どちらの反応でも酸化剤です。鉄(II)の場合：<i>E</i>°<sub>cell</sub> = +1.51 − (+0.77) = +0.74 V。塩化物イオンの場合：<i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V。どちらも正なので、どちらの反応も標準条件で進みうる反応です。ほしいのは鉄の反応で、塩化物イオンの反応は望ましくない反応です。その電位から、塩酸は酸化されうる化学種として無視できないとわかります。<i>E</i>°<sub>cell</sub> が正なら反応が進みうることを表しますが、その速さまではわかりません。",

    // The chemistry behind it > not needed for IB > p
    "You are not asked to memorize how fast the side reaction with chloride goes, or any special reagent used to avoid it. The point for this lab is to name the problem and the effect on the titre: too large, so too much iron.": "塩化物イオンとの副反応がどれだけ速いかや、それを避けるための特別な試薬を覚える必要はありません。この実験で大切なのは、問題を指摘し、滴定値への影響を述べることです。滴定値が大きくなりすぎ、鉄が多く見積もられます。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、変数、安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to find the mass of iron in an iron(II) sulfate tablet, and its percentage by mass, by titrating a solution of the tablets with 0.0100 mol dm<sup>−3</sup> potassium manganate(VII). The second sample in the experiment is an iron(II) solution of unknown concentration, to be found the same way. These are typical school practicals; the quantities below are one workable choice.": "<strong>目的：</strong>硫酸鉄(II)の錠剤に含まれる鉄の質量と質量百分率を、錠剤を溶かした溶液を 0.0100 mol dm<sup>−3</sup> のマンガン(VII)酸カリウムで滴定して求めること。この実験の 2 つめの試料は、濃度未知の鉄(II)溶液で、同じ方法で濃度を求めます。これらは学校でよく行う実験です。以下の量は、実施可能な選び方の一例です。",

    // Aim, variables and safety > table > caption
    "Variables": "変数",

    // Aim, variables and safety > table > th
    "Type": "種類",

    // Aim, variables and safety > table > th
    "Variable": "変数",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "測り方、または同じに保つ方法",

    // Aim, variables and safety > table > th
    "Independent": "独立変数",

    // Aim, variables and safety > table > td
    "volume of manganate(VII) added": "加えるマンガン(VII)酸イオンの体積",

    // Aim, variables and safety > table > td
    "burette, readings to ±0.05 cm<sup>3</sup>; drop by drop near the end point": "ビュレット、読みは ±0.05 cm<sup>3</sup>。終点の近くでは 1 滴ずつ",

    // Aim, variables and safety > table > th
    "Dependent": "従属変数",

    // Aim, variables and safety > table > td
    "colour of the solution (the end point)": "溶液の色（終点）",

    // Aim, variables and safety > table > td
    "first faint pink that lasts 30 s, judged against a white tile": "30 s 続く最初のうすい桃色。白いタイルを背景に判断する",

    // Aim, variables and safety > table > th
    "Controlled": "制御変数",

    // Aim, variables and safety > table > td
    "volume of the iron(II) sample in each flask": "各フラスコの鉄(II)試料の体積",

    // Aim, variables and safety > table > td
    "25.00 cm<sup>3</sup> from the same pipette every time": "毎回同じホールピペットで 25.00 cm<sup>3</sup>",

    // Aim, variables and safety > table > td
    "concentration of the manganate(VII)": "マンガン(VII)酸イオンの濃度",

    // Aim, variables and safety > table > td
    "one solution for all titrations; keep the bottle stoppered": "すべての滴定で同じ溶液を使う。びんには栓をしておく",

    // Aim, variables and safety > table > td
    "acid in the flask": "フラスコの中の酸",

    // Aim, variables and safety > table > td
    "the same excess volume of dilute sulfuric acid each time": "毎回同じ過剰量の希硫酸",

    // Aim, variables and safety > table > td
    "how the end point is judged": "終点の判断のしかた",

    // Aim, variables and safety > table > td
    "same tile, same lighting, same rule (pink for 30 s), swirling all the time": "同じタイル、同じ明るさ、同じ基準（桃色が 30 s 続く）で、いつもフラスコを揺り動かす",

    // Aim, variables and safety > h3
    "Equipment": "器具",

    // Aim, variables and safety > li
    "Iron(II) sulfate tablets (the label of the virtual tablets says 65 mg of iron per tablet), balance reading to 0.01 g, mortar and pestle": "硫酸鉄(II)の錠剤（バーチャルの錠剤のラベルには、1 錠あたり鉄 65 mg とあります）、0.01 g まで読める電子てんびん、乳鉢と乳棒",

    // Aim, variables and safety > li
    "100.0 cm<sup>3</sup> volumetric flask (±0.2 cm<sup>3</sup>), funnel, beaker, wash bottle of distilled water": "100.0 cm<sup>3</sup> のメスフラスコ (±0.2 cm<sup>3</sup>)、ろうと、ビーカー、蒸留水の洗びん",

    // Aim, variables and safety > li
    "25.00 cm<sup>3</sup> pipette (±0.06 cm<sup>3</sup>) and pipette filler, 250 cm<sup>3</sup> conical flasks, white tile": "25.00 cm<sup>3</sup> のホールピペット (±0.06 cm<sup>3</sup>) とピペッター、250 cm<sup>3</sup> の三角フラスコ、白いタイル",

    // Aim, variables and safety > li
    "50 cm<sup>3</sup> burette (±0.05 cm<sup>3</sup> per reading) and a small funnel": "50 cm<sup>3</sup> のビュレット (1 回の読みあたり ±0.05 cm<sup>3</sup>) と小さいろうと",

    // Aim, variables and safety > li
    "0.0100 mol dm<sup>−3</sup> potassium manganate(VII) solution, 1 mol dm<sup>−3</sup> sulfuric acid, measuring cylinder": "0.0100 mol dm<sup>−3</sup> のマンガン(VII)酸カリウム水溶液、1 mol dm<sup>−3</sup> の硫酸、メスシリンダー",

    // Aim, variables and safety > p
    "Wear eye protection and a lab coat. Potassium manganate(VII) is an oxidizing agent. The solution stains skin, clothing and benches brown, so wipe spills straight away and wash stained skin. The 1 mol dm<sup>−3</sup> sulfuric acid is irritating to the eyes and skin: rinse any splash with plenty of water. Iron(II) sulfate is harmful if swallowed, and iron tablets are dangerous for children, so never taste or take tablets from the lab and keep them away from food. Fill the burette below eye level and remove the funnel before you start. Do not pour leftover solutions down the sink: collect them in the labelled waste container.": "保護眼鏡と白衣を着用します。マンガン(VII)酸カリウムは酸化剤です。この溶液は皮膚、衣類、実験台を褐色に染めるので、こぼしたらすぐにふき取り、汚れた皮膚は洗います。1 mol dm<sup>−3</sup> の硫酸は目と皮膚を刺激します。はねたら多量の水で洗い流します。硫酸鉄(II)は飲み込むと有害で、鉄の錠剤は子どもにとって危険です。実験室の錠剤は決して味見したり飲んだりせず、食べ物から離しておきます。ビュレットは目の高さより低い位置で満たし、始める前にろうとを外します。残った溶液を流しに捨てず、ラベルをつけた廃液容器に集めます。",

    // Method > h2
    "Method": "方法",

    // Method > h3
    "Part A: the tablet solution": "パート A：錠剤の溶液",

    // Method > li
    "Weigh four tablets together on the balance and record the mass. <em>Why:</em> the percentage by mass needs the mass of the whole sample.": "錠剤 4 錠をいっしょにてんびんで量り、質量を記録します。<em>理由：</em>質量百分率を求めるには、試料全体の質量が必要だからです。",

    // Method > li
    "Crush them in a mortar and tip the powder into a beaker. Rinse the mortar into the beaker with dilute sulfuric acid. <em>Why:</em> none of the iron must be lost.": "錠剤を乳鉢でくだき、粉をビーカーに移します。乳鉢を希硫酸ですすいで、ビーカーに入れます。<em>理由：</em>鉄を少しも失ってはいけないからです。",

    // Method > li
    "Stir with about 50 cm<sup>3</sup> of dilute sulfuric acid until dissolved. Some white binder may stay undissolved. <em>Why:</em> iron(II) is oxidized by air more slowly in acid than in neutral solution, so it should be dissolved in acid and then used soon.": "約 50 cm<sup>3</sup> の希硫酸を加えてかき混ぜ、溶かします。白い結合剤が溶け残ることがあります。<em>理由：</em>鉄(II)は、中性の溶液より酸性の溶液のほうが、空気によって酸化されにくいからです。酸に溶かして、すぐに使います。",

    // Method > li
    "Pour the solution through a funnel into the 100.0 cm<sup>3</sup> volumetric flask. Rinse the beaker, the stirring rod and the funnel into the flask with distilled water, make up to the mark, stopper and invert several times. <em>Why:</em> the rinsings carry over every drop of iron.": "溶液をろうとに通して、100.0 cm<sup>3</sup> のメスフラスコに注ぎます。ビーカー、かき混ぜ棒、ろうとを蒸留水ですすいで、すすぎ液もフラスコに入れ、標線まで満たして栓をし、何度か逆さにして混ぜます。<em>理由：</em>すすぎ液が、鉄を 1 滴残らず運んでくれるからです。",

    // Method > h3
    "Part B: the titration": "パート B：滴定",

    // Method > li
    "Rinse the burette with a little manganate(VII) solution (not with water), then fill it. Remove the funnel, run some solution through the tap so that the tip is full of liquid, and take the starting reading at the <em>top</em> of the meniscus. <em>Why:</em> water would dilute the solution, and an air bubble in the tip would be pushed out later and counted as solution used. The purple is too dark to see the bottom of the meniscus, so the top edge is read, at eye level, every time.": "ビュレットを少量のマンガン(VII)酸イオンの溶液で（水ではなく）すすいでから、溶液を満たします。ろうとを外し、コックから溶液を少し流して先端を液で満たし、メニスカスの<em>上端</em>で最初の読みをとります。<em>理由：</em>水ですすぐと溶液がうすまります。先端に空気の泡があると、後で押し出され、使った溶液として数えられてしまいます。紫色が濃くてメニスカスの底が見えないので、毎回、目の高さで上端の縁を読みます。",

    // Method > li
    "Rinse the pipette with the iron(II) solution, then pipette 25.00 cm<sup>3</sup> into a conical flask. A flask rinsed with distilled water is fine, because water does not change the amount of iron in it. <em>Why:</em> the pipette must not dilute the sample, but the flask only holds it.": "ホールピペットを鉄(II)の溶液ですすいでから、25.00 cm<sup>3</sup> を三角フラスコにとります。蒸留水ですすいだフラスコは、そのまま使えます。水は、中の鉄の量を変えないからです。<em>理由：</em>ホールピペットは試料をうすめてはいけませんが、フラスコは試料を入れておくだけだからです。",

    // Method > li
    "Add about 20 cm<sup>3</sup> of 1 mol dm<sup>−3</sup> sulfuric acid from a measuring cylinder and stand the flask on the white tile. <em>Why:</em> the acid is in excess, so its exact volume does not matter.": "メスシリンダーで 1 mol dm<sup>−3</sup> の硫酸を約 20 cm<sup>3</sup> 加え、フラスコを白いタイルの上に置きます。<em>理由：</em>酸は過剰なので、正確な体積は重要ではないからです。",

    // Method > li
    "<strong>Rough titration.</strong> Run in manganate(VII) 1 cm<sup>3</sup> at a time, swirling all the time, until a faint pink lasts. Record it. <em>Why:</em> it only finds the approximate end point, so you know where to slow down.": "<strong>予備滴定。</strong>うすい桃色が消えなくなるまで、いつもフラスコを揺り動かしながら、マンガン(VII)酸イオンを 1 cm<sup>3</sup> ずつ加えます。体積を記録します。<em>理由：</em>おおよその終点がわかるだけですが、どこからゆっくり加えればよいかがわかるからです。",

    // Method > li
    "<strong>Accurate titrations.</strong> Refill the burette and read it again. Add the manganate(VII) quickly to within about 2 cm<sup>3</sup> of the rough titre, then drop by drop, swirling after each drop, until one drop gives a faint pink that lasts 30 s. Record the final reading. <em>Why:</em> a drop is about 0.05 cm<sup>3</sup>, so the end point can be found to within one drop.": "<strong>本滴定。</strong>ビュレットを満たし直して、もう一度読みをとります。予備滴定の滴定値の約 2 cm<sup>3</sup> 手前まではすばやく加え、そこから 1 滴ずつ、1 滴ごとに揺り動かして、1 滴でうすい桃色が 30 s 続くまで加えます。最後の読みを記録します。<em>理由：</em>1 滴は約 0.05 cm<sup>3</sup> なので、終点を 1 滴の範囲で見つけられるからです。",

    // Method > li
    "Repeat until you have two or three titres that agree within 0.10 cm<sup>3</sup> (concordant titres). Calculate the titre for each by subtracting the initial reading from the final reading, and find the mean of the concordant ones.": "滴定値が 0.10 cm<sup>3</sup> 以内で一致する（一致した滴定値）ものが 2 つか 3 つ得られるまでくり返します。それぞれ、最後の読みから最初の読みを引いて滴定値を求め、一致したものの平均を求めます。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "実験を行う",

    // Run the experiment > p
    "Choose a sample and the acid in the flask. Add manganate(VII) from the burette in steps of 5 cm<sup>3</sup>, 1 cm<sup>3</sup>, 0.1 cm<sup>3</sup> or one drop, and watch the flask. Press “Record titration” when you judge that you have reached the end point. The first titration is the rough one. Every new run has slightly different hidden values, as in a real lab.": "試料と、フラスコの中の酸を選びます。ビュレットからマンガン(VII)酸イオンを、5 cm<sup>3</sup>、1 cm<sup>3</sup>、0.1 cm<sup>3</sup>、または 1 滴ずつ加えながら、フラスコを観察します。終点に達したと判断したら、「滴定を記録」を押します。最初の滴定は予備滴定です。実際の実験室と同じように、新しく始めるたびに、隠れた値が少しずつ変わります。",

    // Run the experiment > widget > data-title attribute
    "Redox titration rig": "酸化還元滴定の装置",

    // Run the experiment > widget > figcaption
    "The drawing shows the burette with its level marked, and the flask on a white tile. The burette reading is made to 0.05 cm<sup>3</sup>. The table takes the final reading minus the initial reading as the titre. “Add one careful titration” records a titration done by a skilled worker, for when you want more data without doing it by hand. The model is simplified: the manganate(VII) is a little weaker than its label, a little iron is oxidized by air, and a drop is about 0.05 cm<sup>3</sup>.": "図は、水準の印をつけたビュレットと、白いタイルの上のフラスコを示しています。ビュレットの読みは 0.05 cm<sup>3</sup> まで行います。表では、最後の読みから最初の読みを引いたものを滴定値とします。「慎重な滴定を 1 回追加」は、熟練者が行った滴定を記録します。手作業をせずにデータを増やしたいときに使います。このモデルは単純化してあります。マンガン(VII)酸イオンはラベルより少し弱く、鉄が少し空気で酸化され、1 滴は約 0.05 cm<sup>3</sup> です。",

    // Run the experiment > h3
    "Runs to try": "試してみよう",

    // Run the experiment > li
    "Iron tablets with sulfuric acid. Do a rough titration, then three careful ones. Which titres are concordant?": "硫酸を加えた鉄の錠剤で、予備滴定を 1 回、そのあと慎重な滴定を 3 回行います。一致した滴定値はどれでしょうか。",

    // Run the experiment > li
    "Press “Show the calculation”, then “Reveal the accepted value”. Is the percentage error smaller or larger than the percentage uncertainty?": "「計算を表示」を押してから、「受け入れられている値を表示」を押します。百分率誤差は百分率の不確かさより小さいでしょうか、大きいでしょうか。",

    // Run the experiment > li
    "Press “New run” and add a few drops past the end point in one of the accurate titrations. How does the table and the mean change?": "「新しい実行」を押し、本滴定の 1 回で、終点を数滴ぶん行きすぎます。表と平均はどう変わるでしょうか。",

    // Run the experiment > li
    "Change the acid to hydrochloric acid and repeat. Is the end point as clear? Is the titre larger or smaller than with sulfuric acid?": "酸を塩酸に変えて、くり返します。終点は同じようにはっきりしているでしょうか。滴定値は、硫酸のときより大きいでしょうか、小さいでしょうか。",

    // Run the experiment > li
    "Change the sample to the iron(II) solution and find its concentration.": "試料を鉄(II)溶液に変え、その濃度を求めましょう。",

    // Run the experiment > key idea > p
    "Near the end point, one drop of purple takes longer and longer to fade. That is your warning to go drop by drop. The end point is the first faint pink that stays for 30 s. A deep pink means you are past it.": "終点の近くでは、紫色の 1 滴が消えるまでの時間がだんだん長くなります。これが、1 滴ずつ加える合図です。終点は、30 s 消えずに残る最初のうすい桃色です。濃い桃色なら、終点を行きすぎています。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "データの処理",

    // Processing the data > p
    "Subtract each initial reading from its final reading to find the titre. Ignore the rough titre. Choose the accurate titres that agree within 0.10 cm<sup>3</sup>, and take the mean of those. Do not average a titre that is clearly different: it was probably an overshoot.": "それぞれの最後の読みから最初の読みを引いて、滴定値を求めます。予備滴定の滴定値は使いません。0.10 cm<sup>3</sup> 以内で一致する本滴定の滴定値を選び、その平均を求めます。明らかにちがう滴定値は平均に入れないでください。たぶん行きすぎです。",

    // Processing the data > table > caption
    "Titration of 25.00 cm<sup>3</sup> portions of a solution of 4 tablets (total mass 1.36 g, made up to 100.0 cm<sup>3</sup>) with 0.0100 mol dm<sup>−3</sup> potassium manganate(VII)": "4 錠の錠剤を溶かした溶液（合計の質量 1.36 g、100.0 cm<sup>3</sup> にした）の 25.00 cm<sup>3</sup> を 0.0100 mol dm<sup>−3</sup> のマンガン(VII)酸カリウムで滴定した結果",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Titration": "滴定",

    // Processing the data > table > th
    "Initial reading / cm<sup>3</sup> ±0.05": "最初の読み / cm<sup>3</sup> ±0.05",

    // Processing the data > table > th
    "Final reading / cm<sup>3</sup> ±0.05": "最後の読み / cm<sup>3</sup> ±0.05",

    // Processing the data > table > th
    "Titre / cm<sup>3</sup> ±0.10": "滴定値 / cm<sup>3</sup> ±0.10",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-redox-titration.js)
    "rough": "予備",

    // Processing the data > worked example > h3
    "Iron in a tablet": "錠剤 1 錠あたりの鉄",

    // Processing the data > worked example > p
    "Use the table above. Find the mean titre, then the mass of iron per tablet and the percentage of iron by mass in the tablets. <i>A</i><sub>r</sub>(Fe) = 55.85. The label says 65 mg of iron per tablet: calculate the percentage error.": "上の表を使います。平均の滴定値、1 錠あたりの鉄の質量、錠剤中の鉄の質量百分率を求めましょう。<i>A</i><sub>r</sub>(Fe) = 55.85。ラベルには 1 錠あたり鉄 65 mg とあります。百分率誤差を計算しましょう。",

    // Processing the data > worked example > data-title attribute
    "Choose the concordant titres": "一致した滴定値を選ぶ",

    // Processing the data > worked example > p
    "The rough titre is not used. Titres 1, 2 and 3 are within 0.10 cm³ of each other. Titre 4 is 0.40 cm³ higher, so it is probably an overshoot and is left out.": "予備滴定の滴定値は使いません。滴定値 1、2、3 は、たがいに 0.10 cm³ 以内です。滴定値 4 は 0.40 cm³ 大きく、おそらく行きすぎなので、除きます。",

    // Processing the data > worked example > data-title attribute
    "Take the mean titre": "平均の滴定値を求める",

    // Processing the data > worked example > p
    "Keep two decimal places, like the burette readings.": "ビュレットの読みと同じ、小数第 2 位までにします。",

    // Processing the data > worked example > maths line
    "mean = (23.60 + 23.55 + 23.60) ÷ 3 = <b>23.58 cm³</b>": "平均 = (23.60 + 23.55 + 23.60) ÷ 3 = <b>23.58 cm³</b>",

    // Processing the data > worked example > data-title attribute
    "Moles of manganate(VII)": "マンガン(VII)酸イオンの物質量",

    // Processing the data > worked example > p
    "Use <i>n</i> = <i>CV</i>, with the volume in dm³.": "<i>n</i> = <i>CV</i> を使います。体積は dm³ にします。",

    // Processing the data > worked example > data-title attribute
    "Moles of iron(II) in the 25.00 cm³": "25.00 cm³ 中の鉄(II)の物質量",

    // Processing the data > worked example > p
    "The equation gives 1 MnO<sub>4</sub><sup>−</sup> to 5 Fe<sup>2+</sup>, so multiply by 5.": "反応式では、1 MnO<sub>4</sub><sup>−</sup> に対して 5 Fe<sup>2+</sup> なので、5 倍します。",

    // Processing the data > worked example > data-title attribute
    "Scale up to the whole flask": "フラスコ全体に換算する",

    // Processing the data > worked example > p
    "The 25.00 cm³ portion is one quarter of the 100.0 cm³ in the volumetric flask, and all the iron from the tablets is in that flask.": "25.00 cm³ は、メスフラスコの 100.0 cm³ の 4 分の 1 です。錠剤の鉄は、すべてそのフラスコに入っています。",

    // Processing the data > worked example > maths line
    "<i>n</i>(Fe<sup>2+</sup>) in the flask = 4 × 1.179 × 10<sup>−3</sup> = 4.716 × 10<sup>−3</sup> mol": "フラスコ中の <i>n</i>(Fe<sup>2+</sup>) = 4 × 1.179 × 10<sup>−3</sup> = 4.716 × 10<sup>−3</sup> mol",

    // Processing the data > worked example > data-title attribute
    "Mass of iron": "鉄の質量",

    // Processing the data > worked example > p
    "Use <i>m</i> = <i>nM</i>. The molar mass of iron is 55.85 g mol⁻¹.": "<i>m</i> = <i>nM</i> を使います。鉄のモル質量は 55.85 g mol⁻¹ です。",

    // Processing the data > worked example > maths line
    "<i>m</i>(Fe) = 4.716 × 10<sup>−3</sup> × 55.85 = 0.2634 g, so 0.2634 ÷ 4 = 0.06585 g = <b>65.8 mg per tablet</b>": "<i>m</i>(Fe) = 4.716 × 10<sup>−3</sup> × 55.85 = 0.2634 g、したがって 0.2634 ÷ 4 = 0.06585 g = <b>錠剤あたり 65.8 mg</b>",

    // Processing the data > worked example > data-title attribute
    "Percentage of iron by mass": "鉄の質量百分率",

    // Processing the data > worked example > p
    "Divide the mass of iron by the mass of the four tablets, which is the mass that was weighed.": "鉄の質量を、実際に量った 4 錠の質量で割ります。",

    // Processing the data > worked example > maths line
    "% Fe by mass = 0.2634 ÷ 1.36 × 100 = <b>19.4 %</b>": "Fe の質量百分率 = 0.2634 ÷ 1.36 × 100 = <b>19.4 %</b>",

    // Processing the data > worked example > data-title attribute
    "Percentage error": "百分率誤差",

    // Processing the data > worked example > p
    "Compare the mass per tablet with the label: |experimental − label| ÷ label × 100.": "1 錠あたりの質量を、ラベルの値とくらべます：|実験値 − ラベルの値| ÷ ラベルの値 × 100。",

    // Processing the data > worked example > maths line
    "% error = (65.85 − 65.0) ÷ 65.0 × 100 = <b>1.3 %</b>": "百分率誤差 = (65.85 − 65.0) ÷ 65.0 × 100 = <b>1.3 %</b>",

    // Processing the data > worked example > p
    "Mean titre 23.58 cm³; 65.8 mg of iron per tablet; 19.4 % iron by mass; 1.3 % above the label value.": "平均の滴定値 23.58 cm³、1 錠あたり鉄 65.8 mg、鉄の質量百分率 19.4 %、ラベルの値より 1.3 % 大きい。",

    // Processing the data > common mistake > p
    "Three common slips: using the rough titre in the mean; forgetting the factor of 5 from the mole ratio; and forgetting to scale up from the 25.00 cm³ portion to the whole 100.0 cm³. A last one: dividing by the mass of one tablet when the iron came from four.": "よくある間違いが 3 つあります。予備滴定の滴定値を平均に入れること、物質量の比の係数 5 をかけ忘れること、25.00 cm³ から 100.0 cm³ 全体への換算を忘れることです。もう 1 つあります。鉄は 4 錠から出たのに、1 錠の質量で割ってしまうことです。",

    // Processing the data > try it > p
    "A 25.00 cm<sup>3</sup> sample of an iron(II) solution is titrated with 0.0200 mol dm<sup>−3</sup> potassium manganate(VII) in excess dilute sulfuric acid. The mean titre is 21.45 cm<sup>3</sup>. Calculate the concentration of iron(II) ions, in mol dm<sup>−3</sup>.": "鉄(II)溶液 25.00 cm<sup>3</sup> を、過剰の希硫酸の中で 0.0200 mol dm<sup>−3</sup> のマンガン(VII)酸カリウムで滴定します。平均の滴定値は 21.45 cm<sup>3</sup> です。鉄(II)イオンの濃度を mol dm<sup>−3</sup> で計算しなさい。",

    // Processing the data > try it > li
    "First find <i>n</i>(MnO<sub>4</sub><sup>−</sup>) = <i>CV</i>, with <i>V</i> in dm³.": "まず <i>n</i>(MnO<sub>4</sub><sup>−</sup>) = <i>CV</i> を求めます。<i>V</i> は dm³ にします。",

    // Processing the data > try it > li
    "The mole ratio is 1 : 5. Then divide <i>n</i>(Fe<sup>2+</sup>) by 0.02500 dm³.": "物質量の比は 1 : 5 です。つぎに <i>n</i>(Fe<sup>2+</sup>) を 0.02500 dm³ で割ります。",

    // Processing the data > try it > p
    "The answer has three significant figures, like the data.": "答えは、データと同じ有効数字 3 桁です。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確かさ",

    // Uncertainties > p
    "Each burette reading is ±0.05 cm<sup>3</sup>. A titre is the difference between two readings, so add the absolute uncertainties: 0.05 + 0.05 = ±0.10 cm<sup>3</sup>. The other glassware has the uncertainty marked on it or in its specification: here the pipette is ±0.06 cm<sup>3</sup>, the flask ±0.2 cm<sup>3</sup> and the balance ±0.01 g.": "ビュレットの読みは、それぞれ ±0.05 cm<sup>3</sup> です。滴定値は 2 つの読みの差なので、絶対不確かさを足します：0.05 + 0.05 = ±0.10 cm<sup>3</sup>。そのほかのガラス器具は、器具に表示された不確かさか、仕様の値を使います。ここでは、ホールピペットが ±0.06 cm<sup>3</sup>、メスフラスコが ±0.2 cm<sup>3</sup>、電子てんびんが ±0.01 g です。",

    // Uncertainties > table > caption
    "Uncertainties for the tablet result (mean titre 23.58 cm<sup>3</sup>, 4 tablets of mass 1.36 g)": "錠剤の結果の不確かさ（平均の滴定値 23.58 cm<sup>3</sup>、質量 1.36 g の錠剤 4 錠）",

    // Uncertainties > table > th
    "Measurement": "測定",

    // Uncertainties > table > th
    "Value": "値",

    // Uncertainties > table > th
    "Percentage uncertainty": "百分率の不確かさ",

    // Uncertainties > table > th
    "titre": "滴定値",

    // Uncertainties > table > td
    "<span class=\"mono\">23.58 ± 0.10 cm³</span>": "<span class=\"mono\">23.58 ± 0.10 cm³</span>",

    // Uncertainties > table > th
    "pipette": "ホールピペット",

    // Uncertainties > table > td
    "<span class=\"mono\">25.00 ± 0.06 cm³</span>": "<span class=\"mono\">25.00 ± 0.06 cm³</span>",

    // Uncertainties > table > th
    "volumetric flask": "メスフラスコ",

    // Uncertainties > table > td
    "<span class=\"mono\">100.0 ± 0.2 cm³</span>": "<span class=\"mono\">100.0 ± 0.2 cm³</span>",

    // Uncertainties > table > th
    "mass of tablets": "錠剤の質量",

    // Uncertainties > p
    "The mass of iron comes from the titre, the pipette and the flask, by multiplying and dividing, so add their percentage uncertainties: 0.42 + 0.24 + 0.20 = 0.86 %. For the percentage of iron by mass, add the balance too: 0.86 + 0.74 = 1.60 %, which is about <b>1.6 %</b>. So the mass of iron per tablet is 65.8 ± 0.6 mg, because 0.86 % of 65.8 is 0.57 mg.": "鉄の質量は、滴定値、ホールピペット、メスフラスコから、かけ算とわり算で求めるので、百分率の不確かさを足します：0.42 + 0.24 + 0.20 = 0.86 %。鉄の質量百分率では、電子てんびんも加えます：0.86 + 0.74 = 1.60 %、約 <b>1.6 %</b> です。したがって、1 錠あたりの鉄の質量は 65.8 ± 0.6 mg です。65.8 の 0.86 % は 0.57 mg だからです。",

    // Uncertainties > p
    "The uncertainty in the concentration of the manganate(VII) is not included, because it is given to three significant figures and its uncertainty was not stated. This is a simplification: say so in your evaluation.": "マンガン(VII)酸イオンの濃度の不確かさは含めていません。有効数字 3 桁で与えられていて、その不確かさが示されていないからです。これは単純化です。評価の中で、そのことを述べましょう。",

    // Uncertainties > widget > data-title attribute
    "Uncertainty budget": "不確かさの見積もり",

    // Uncertainties > widget > figcaption
    "Change the glassware and the balance. Which measurement dominates? A better balance helps a lot here; a better pipette would not.": "ガラス器具と電子てんびんを変えてみましょう。どの測定が最も大きく影響するでしょうか。ここでは、よい電子てんびんは大いに役立ちますが、よいホールピペットはあまり役立ちません。",

    // Uncertainties > h3
    "Is the difference from the accepted value real?": "認められている値との差は本物でしょうか",

    // Uncertainties > p
    "Compare the percentage error with the percentage uncertainty. In the worked example the percentage error in the mass of iron per tablet is 1.3 %, which is larger than the 0.86 % uncertainty. Random reading errors alone cannot explain the difference, so there is probably a systematic error as well. The label itself is only a nominal value, and a tablet can differ from it a little. If the error were smaller than the uncertainty, you would say the result agrees with the accepted value within the uncertainty.": "百分率誤差を、百分率の不確かさとくらべます。例題では、1 錠あたりの鉄の質量の百分率誤差は 1.3 % で、0.86 % の不確かさより大きくなっています。読みの偶然誤差だけではこの差を説明できないので、おそらく系統誤差もあります。ラベルの値はあくまで公称値で、錠剤はそれと少しちがうこともあります。もし誤差が不確かさより小さければ、結果は不確かさの範囲内で認められている値と一致している、と言えます。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure and quote the value to the same decimal place. Say how you found the uncertainty of the titre (two readings, so add them). When asked whether random error explains a difference from the accepted value, compare the percentage error with the percentage uncertainty and say which is larger.": "絶対不確かさは有効数字 1 桁で表し、値も同じ小数位まで書きます。滴定値の不確かさをどう求めたか（読みが 2 つなので足す）を述べます。認められている値との差を偶然誤差で説明できるかと問われたら、百分率誤差と百分率の不確かさをくらべて、どちらが大きいかを述べます。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差と改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評価：誤差と改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter the titres both ways. They show up as the spread of the concordant titres. <dfn data-def=\"Errors that shift every result in the same direction, for example a solution whose concentration is lower than its label. Repeating does not reduce them.\">Systematic errors</dfn> move every titre the same way, so they do not show up as scatter and repeating does not remove them.": "<dfn data-def=\"読みを、真の値の上と下に予測できないようにばらつかせる誤差。くり返して平均すると、影響が小さくなる。\">偶然誤差 <span class=\"en-term\">(random errors)</span></dfn>は、滴定値を両方向にばらつかせます。一致した滴定値のばらつきとして現れます。<dfn data-def=\"すべての結果を同じ向きにずらす誤差。たとえば、ラベルより濃度が低い溶液。くり返しても小さくならない。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>は、すべての滴定値を同じ向きにずらすので、ばらつきとして現れず、くり返しても取り除けません。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "読みを、真の値の上と下に予測できないようにばらつかせる誤差。くり返して平均すると、影響が小さくなる。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction, for example a solution whose concentration is lower than its label. Repeating does not reduce them.": "すべての結果を同じ向きにずらす誤差。たとえば、ラベルより濃度が低い溶液。くり返しても小さくならない。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差の原因",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "種類と、結果への影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "現実的な改善策",

    // Evaluation: errors and improvements > table > td
    "The manganate(VII) is weaker than its label (it slowly decomposes, and the brown solid speeds this up)": "マンガン(VII)酸イオンの溶液がラベルより弱い（ゆっくり分解し、褐色の固体が分解を速める）",

    // Evaluation: errors and improvements > table > td
    "Systematic. More solution is needed for the same iron, so the titre is too large and the iron is too high.": "系統誤差。同じ量の鉄に、より多くの溶液が必要になるので、滴定値が大きくなりすぎ、鉄が多くなりすぎる。",

    // Evaluation: errors and improvements > table > td
    "Standardize the solution just before use against a solution of known iron(II) concentration, such as one made from iron(II) ammonium sulfate. Store it in a dark bottle, and filter it if there is a brown solid.": "使う直前に、濃度がわかっている鉄(II)溶液（硫酸アンモニウム鉄(II)で作った溶液など）を使って標準化する。暗い色のびんに保存し、褐色の固体があればろ過する。",

    // Evaluation: errors and improvements > table > td
    "Some iron(II) is oxidized by air to iron(III) while the tablets dissolve": "錠剤が溶けるあいだに、鉄(II)の一部が空気で酸化されて鉄(III)になる",

    // Evaluation: errors and improvements > table > td
    "Systematic. Iron(III) does not react, so the titre is too small and the iron is too low.": "系統誤差。鉄(III)は反応しないので、滴定値が小さくなりすぎ、鉄が少なくなりすぎる。",

    // Evaluation: errors and improvements > table > td
    "Dissolve in acid, work quickly, and titrate soon after making up the solution.": "酸に溶かし、すばやく作業して、溶液を作ったらすぐに滴定する。",

    // Evaluation: errors and improvements > table > td
    "Hydrochloric acid used instead of sulfuric acid": "硫酸のかわりに塩酸を使った",

    // Evaluation: errors and improvements > table > td
    "Systematic. Chloride ions use up manganate(VII), so the titre is too large.": "系統誤差。塩化物イオンがマンガン(VII)酸イオンを使ってしまうので、滴定値が大きくなりすぎる。",

    // Evaluation: errors and improvements > table > td
    "Use dilute sulfuric acid.": "希硫酸を使う。",

    // Evaluation: errors and improvements > table > td
    "Not enough acid": "酸が足りない",

    // Evaluation: errors and improvements > table > td
    "Systematic. Brown manganese(IV) oxide forms, the 1 : 5 ratio no longer applies and the end point is unclear.": "系統誤差。褐色の酸化マンガン(IV)ができ、1 : 5 の比は成り立たなくなり、終点がはっきりしない。",

    // Evaluation: errors and improvements > table > td
    "Add a clear excess of acid and check that the solution stays colourless or pale yellow until the end point.": "酸を明らかに過剰に加え、終点まで溶液が無色か淡黄色のままであることを確かめる。",

    // Evaluation: errors and improvements > table > td
    "Burette rinsed with water, not manganate(VII), or the funnel left in": "ビュレットをマンガン(VII)酸イオンでなく水ですすいだ、またはろうとを付けたままにした",

    // Evaluation: errors and improvements > table > td
    "Systematic. Diluted solution means a larger titre. A drip from the funnel makes the titre larger.": "系統誤差。溶液がうすまると、滴定値が大きくなる。ろうとからしずくが落ちると、滴定値が大きくなる。",

    // Evaluation: errors and improvements > table > td
    "Rinse with the solution, and remove the funnel before the start reading.": "溶液ですすぎ、最初の読みをとる前にろうとを外す。",

    // Evaluation: errors and improvements > table > td
    "Air bubble in the burette tip that comes out during the titration": "ビュレットの先端の空気の泡が、滴定のあいだに出ていった",

    // Evaluation: errors and improvements > table > td
    "Systematic. The volume read is larger than the volume delivered, so the titre is too large.": "系統誤差。読んだ体積が、出た体積より大きくなるので、滴定値が大きくなりすぎる。",

    // Evaluation: errors and improvements > table > td
    "Run solution through the tap before the first reading until the tip is full.": "最初の読みの前に、先端が満たされるまでコックから溶液を流す。",

    // Evaluation: errors and improvements > table > td
    "Going past the end point by an extra drop or more": "終点を 1 滴以上行きすぎた",

    // Evaluation: errors and improvements > table > td
    "Random in size but always in one direction: the titre is a little too large. One drop is about 0.05 cm³, about 0.2 % here.": "大きさは偶然だが、向きはいつも同じで、滴定値は少し大きくなりすぎる。1 滴は約 0.05 cm³ で、ここでは約 0.2 % である。",

    // Evaluation: errors and improvements > table > td
    "Add single drops near the end point, with a white tile, and repeat until the titres are concordant.": "終点の近くでは 1 滴ずつ加え、白いタイルを使い、滴定値が一致するまでくり返す。",

    // Evaluation: errors and improvements > table > td
    "Judging the faint pink, and reading the burette scale": "うすい桃色の判断と、ビュレットの目盛りの読み",

    // Evaluation: errors and improvements > table > td
    "Random. Titres scatter by about ±0.05 cm³.": "偶然誤差。滴定値は約 ±0.05 cm³ ばらつく。",

    // Evaluation: errors and improvements > table > td
    "Read at eye level from the top of the meniscus, use the same lighting, and take the mean of concordant titres.": "目の高さで、メニスカスの上端を読む。明るさを同じにし、一致した滴定値の平均をとる。",

    // Evaluation: errors and improvements > table > td
    "Binder left undissolved, and iron left on the glassware": "結合剤が溶け残ったこと、ガラス器具に鉄が残ったこと",

    // Evaluation: errors and improvements > table > td
    "Systematic. Some iron is lost, so the result is too low.": "系統誤差。鉄の一部が失われるので、結果は小さくなりすぎる。",

    // Evaluation: errors and improvements > table > td
    "Rinse the beaker, the rod and the funnel into the flask several times.": "ビーカー、棒、ろうとを、何度かフラスコにすすぎ入れる。",

    // Evaluation: errors and improvements > table > td
    "Pipette not rinsed with the sample": "ホールピペットを試料ですすがなかった",

    // Evaluation: errors and improvements > table > td
    "Systematic. Water left in the pipette dilutes the sample, so the titre is too small.": "系統誤差。ホールピペットに残った水が試料をうすめるので、滴定値が小さくなりすぎる。",

    // Evaluation: errors and improvements > table > td
    "Rinse the pipette with a little of the solution to be measured.": "はかろうとする溶液で、ホールピペットを少量すすぐ。",

    // Evaluation: errors and improvements > common mistake > p
    "Rinsing the <em>conical flask</em> with distilled water is not an error: the water does not change the amount of iron(II) that you pipetted in. Rinsing the <em>burette</em> or <em>pipette</em> with water is an error, because the solution they hold would be diluted. Do not write “human error”. Name the error, say whether the result is too high or too low, and give an improvement that fixes it.": "<em>三角フラスコ</em>を蒸留水ですすぐのは誤差ではありません。水は、ホールピペットで入れた鉄(II)の量を変えないからです。<em>ビュレット</em>や<em>ホールピペット</em>を水ですすぐのは誤差です。中の溶液がうすまるからです。「人為的ミス」と書いてはいけません。誤差の名前をあげ、結果が大きすぎるか小さすぎるかを述べ、それを直す改善策を書きます。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "演習問題",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiment you have just done. Work on paper first, then check. The last question uses a different titration, iodine and thiosulfate, with the equation given, to practise the same mole-ratio method.": "これらは Paper 1B 形式の問題で、いま行った実験をもとにしています。まず紙の上で解き、それから確かめましょう。最後の問題は別の滴定（ヨウ素とチオ硫酸）で、反応式が与えられています。同じ物質量の比の方法を練習します。",

    // Exam practice > data-title attribute
    "Lab 17 exam practice": "実験 17 の演習問題",

    // Exam practice > not needed for IB > p
    "For this lab you need the manganate(VII) and iron(II) system. For any other redox titration, expect to be given the equation (or to deduce it from half-equations), and to use the same method: moles from <i>CV</i>, then the mole ratio from the equation.": "この実験では、マンガン(VII)酸イオンと鉄(II)の系を知っておく必要があります。ほかの酸化還元滴定では、反応式が与えられる（または半反応式から導く）ものとして、同じ方法を使います。<i>CV</i> から物質量を求め、つぎに反応式から物質量の比を使います。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Sample": "試料",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Iron tablets: find the percentage of iron by mass": "鉄の錠剤：鉄の質量百分率を求める",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Iron(II) solution: find its concentration": "鉄(II)溶液：その濃度を求める",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Acid added to the flask": "フラスコに加える酸",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Dilute sulfuric acid, in excess": "希硫酸（過剰）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Dilute hydrochloric acid": "希塩酸",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "+ 5 cm³": "+ 5 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "+ 1 cm³": "+ 1 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "+ 0.1 cm³": "+ 0.1 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "+ 1 drop": "+ 1 滴",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Record titration": "滴定を記録",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Add one careful titration": "慎重な滴定を 1 回追加",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Show the calculation": "計算を表示",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Reveal the accepted value": "受け入れられている値を表示",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "New run": "新しい実行",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Burette reading": "ビュレットの読み",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "In the flask": "フラスコの中",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Titrations recorded": "記録した滴定",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Concordant titres": "一致した滴定値",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Mean titre": "平均の滴定値",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Calculation": "計算",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Accepted value": "受け入れられている値",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Note": "メモ",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Apparatus: a burette of potassium manganate(VII) solution on the left, with the level marked, and a conical flask of iron(II) solution and acid standing on a white tile. The flask colour changes as the end point is reached: it is pale yellow before, a faint pink at the end point, and a deeper pink or purple after it.": "装置：左に、水準の印をつけたマンガン(VII)酸カリウム水溶液のビュレット。白いタイルの上に、鉄(II)溶液と酸の入った三角フラスコ。終点に近づくにつれて、フラスコの色が変わります。終点の前は淡黄色、終点ではうすい桃色、終点を過ぎると濃い桃色か紫色です。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "You have recorded six titrations. Press “New run” to start again.": "6 回の滴定を記録しました。「新しい実行」を押すと、最初からやり直せます。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "The burette is empty. Record the titration or press “New run”.": "ビュレットが空です。滴定を記録するか、「新しい実行」を押してください。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Add some manganate(VII) to the flask first.": "先に、フラスコにマンガン(VII)酸イオンを加えてください。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "A rough titration was added first: it is used only to find the approximate end point.": "最初に予備滴定を追加しました。おおよその終点を見つけるためだけに使います。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pale yellow": "淡黄色",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pale yellow-green: iron(II) in acid. Nothing added yet.": "淡黄緑色：酸性の鉄(II)。まだ何も加えていません。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pale yellow. Each drop of purple vanishes at once as it is swirled in.": "淡黄色。紫色の 1 滴は、揺り動かすとすぐに消えます。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pale yellow. Each drop of purple fades within a second or two.": "淡黄色。紫色の 1 滴は、1 〜 2 秒で消えます。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "yellow. The purple takes several seconds to fade: go drop by drop.": "黄色。紫色が消えるのに数秒かかります。1 滴ずつ加えましょう。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "almost there": "もうすぐ",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "yellow, and the purple lingers for 5 to 10 s before it fades: one or two drops to go.": "黄色で、紫色は 5 〜 10 s 残ってから消えます。あと 1 〜 2 滴です。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "faint pink": "うすい桃色",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "faint pink, but it fades after about 10 s, and there is a smell of chlorine. The end point is hard to judge.": "うすい桃色ですが、約 10 s で消え、塩素のにおいがします。終点の判断がむずかしくなります。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "faint pink that stays for 30 s or more. This is the end point.": "30 s 以上消えないうすい桃色。これが終点です。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pink": "桃色",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pink: you are past the end point.": "桃色：終点を行きすぎています。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "purple": "紫色",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "purple: well past the end point.": "紫色：終点を大きく行きすぎています。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "<i>n</i>(MnO₄⁻) = 0.0100 × {v} ÷ 1000 = {n} mol": "<i>n</i>(MnO₄⁻) = 0.0100 × {v} ÷ 1000 = {n} mol",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "<i>n</i>(Fe²⁺) in 25.00 cm³ = 5 × {a} = {n} mol": "25.00 cm³ 中の <i>n</i>(Fe²⁺) = 5 × {a} = {n} mol",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "<i>n</i>(Fe²⁺) in 100.0 cm³ = 4 × {a} = {n} mol": "100.0 cm³ 中の <i>n</i>(Fe²⁺) = 4 × {a} = {n} mol",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "<i>m</i>(Fe) = {n} × 55.85 = {m} g, so {p} mg per tablet": "<i>m</i>(Fe) = {n} × 55.85 = {m} g、したがって 1 錠あたり {p} mg",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "mass of iron ÷ mass of tablets = {m} ÷ {M} × 100 = {pct} %": "鉄の質量 ÷ 錠剤の質量 = {m} ÷ {M} × 100 = {pct} %",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "[Fe²⁺] = {n} ÷ 0.02500 dm³ = {c} mol dm⁻³": "[Fe²⁺] = {n} ÷ 0.02500 dm³ = {c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{v} cm³": "{v} cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{n} of {m}": "{m} 回中 {n} 回",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{n} titres within 0.10 cm³: {list}": "0.10 cm³ 以内の滴定値が {n} 個：{list}",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{m} cm³": "{m} cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "No two accurate titres are within 0.10 cm³ yet. Do another titration.": "0.10 cm³ 以内で一致する本滴定の滴定値は、まだ 2 つありません。もう 1 回滴定してください。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Do a rough titration first, then at least two careful ones.": "まず予備滴定を行い、そのあと慎重な滴定を少なくとも 2 回行ってください。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "You need at least two concordant titres first.": "まず、一致した滴定値が少なくとも 2 つ必要です。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Press “Show the calculation” when you have a mean titre.": "平均の滴定値が出たら、「計算を表示」を押してください。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Hidden until you ask for it.": "要求するまで隠れています。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Hide the calculation": "計算を隠す",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Hide the accepted value": "受け入れられている値を隠す",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Find a mean titre first, then compare it.": "先に平均の滴定値を求めてから、くらべてください。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Supplier certificate: {a} mg of iron per tablet (the label says 65 mg). Your value {b} mg: percentage error {e} %, percentage uncertainty {u} %.": "供給元の証明書：1 錠あたり鉄 {a} mg（ラベルは 65 mg）。あなたの値は {b} mg で、百分率誤差 {e} %、百分率の不確かさ {u} % です。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Iron by mass: accepted {a} %, yours {b} %: percentage error {e} %, percentage uncertainty {u} %.": "鉄の質量百分率：認められている値 {a} %、あなたの値 {b} %。百分率誤差 {e} %、百分率の不確かさ {u} % です。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "The error is larger than the uncertainty, so a systematic error is likely: see the evaluation section.": "誤差が不確かさより大きいので、系統誤差があると考えられます。評価の節を見てください。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "The error is smaller than the uncertainty: your result agrees with the accepted value within the uncertainty of the measurements.": "誤差が不確かさより小さいので、あなたの結果は、測定の不確かさの範囲内で、認められている値と一致しています。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Prepared concentration {a} mol dm⁻³. Your value {b} mol dm⁻³: percentage error {e} %, percentage uncertainty {u} %.": "調製した濃度は {a} mol dm⁻³ です。あなたの値は {b} mol dm⁻³ で、百分率誤差 {e} %、百分率の不確かさ {u} % です。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Raw data: titration of {what} with 0.0100 mol dm⁻³ potassium manganate(VII)": "生データ：{what}を 0.0100 mol dm⁻³ のマンガン(VII)酸カリウムで滴定",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "25.00 cm³ portions of the iron tablet solution": "鉄の錠剤の溶液 25.00 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "25.00 cm³ portions of the iron(II) solution": "鉄(II)溶液 25.00 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Initial reading / cm³": "最初の読み / cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Final reading / cm³": "最後の読み / cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Titre / cm³": "滴定値 / cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Used in the mean?": "平均に使う？",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "No titrations recorded yet.": "まだ滴定を記録していません。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "no: rough titre": "いいえ：予備滴定の滴定値",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "yes: concordant": "はい：一致している",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "no: not concordant": "いいえ：一致していない",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "not yet known": "まだわからない",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "accurate titres": "本滴定の滴定値",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "mean titre": "平均の滴定値",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Graph of the titre of each accurate titration, with a line at the mean of the concordant titres": "本滴定ごとの滴定値のグラフ。一致した滴定値の平均に線を引いている",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Accurate titration number": "本滴定の番号",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "burette": "ビュレット",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "white tile": "白いタイル",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Quantity to find": "求める量",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Percentage of iron by mass in tablets": "錠剤中の鉄の質量百分率",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Concentration of the iron(II) solution": "鉄(II)溶液の濃度",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Mean titre / cm³": "平均の滴定値 / cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Mass of the tablets / g": "錠剤の質量 / g",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Burette reading uncertainty": "ビュレットの読みの不確かさ",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.05 cm³ per reading (two readings: ±0.10 cm³)": "1 回の読みあたり ±0.05 cm³（読み 2 回：±0.10 cm³）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.025 cm³ per reading (two readings: ±0.05 cm³)": "1 回の読みあたり ±0.025 cm³（読み 2 回：±0.05 cm³）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "25.00 cm³ pipette": "25.00 cm³ ホールピペット",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.06 cm³": "±0.06 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.03 cm³": "±0.03 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "100.0 cm³ volumetric flask": "100.0 cm³ メスフラスコ",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.2 cm³": "±0.2 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.1 cm³": "±0.1 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Balance": "電子てんびん",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.01 g": "±0.01 g",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.001 g": "±0.001 g",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Load my results from the experiment": "実験の結果を読み込む",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "No mean titre yet: finish some titrations in the experiment widget first.": "平均の滴定値がまだありません。先に、実験のウィジェットで滴定をいくつか終えてください。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Total percentage uncertainty": "全体の百分率の不確かさ",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Largest contribution": "最も大きい寄与",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Bar chart of the percentage uncertainty from each measurement: the titre, the pipette, the volumetric flask and the balance, and their total.": "滴定値、ホールピペット、メスフラスコ、電子てんびんの測定ごとの百分率の不確かさと、その合計の棒グラフ。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "titre (two burette readings)": "滴定値（ビュレットの読み 2 回）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "100.0 cm³ flask": "100.0 cm³ フラスコ",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "balance (one reading)": "電子てんびん（読み 1 回）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{p} %": "{p} %",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{n}: {p} %": "{n}：{p} %",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "The uncertainty in the concentration of the manganate(VII) solution is left out. A percentage uncertainty is the absolute uncertainty ÷ the measured value × 100, and for a result found by multiplying and dividing these are added.": "マンガン(VII)酸カリウム水溶液の濃度の不確かさは含めていません。百分率の不確かさは、絶対不確かさ ÷ 測定値 × 100 で、かけ算とわり算で求める結果では、これらを足します。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "total": "合計",

  }
});
