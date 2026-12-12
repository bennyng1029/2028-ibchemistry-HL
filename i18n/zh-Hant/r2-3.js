/* r2-3 — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r2-3', {
  strings: {

    // page title (browser tab)
    "2.3 How far? The extent of chemical change | IB Chem Lab": "2.3 到甚麼程度？化學變化的程度 | IB Chem Lab",

    // How far? The extent of chemical change > page header > p
    "Reactivity 2.3": "Reactivity 2.3",

    // How far? The extent of chemical change > page header > h1
    "How far? The extent of chemical change": "到甚麼程度？化學變化的程度",

    // How far? The extent of chemical change > page header > span
    "How can the extent of a reversible reaction be influenced?": "可逆反應的程度可以怎樣影響？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你需要做到的事",

    // What you need to be able to do > p
    "Many reactions do not go to completion. They stop changing while reactants and products are both still present. This topic is about where that point lies and how you can move it. The first four ideas are SL and HL core. The last three, marked Additional HL, are calculations for HL students.": "很多反應不會進行到完全。它們在反應物和生成物都仍然存在時就不再變化。本課題講的是這個點在哪裏，以及怎樣令它移動。頭四個概念屬於 SL 和 HL 核心內容，最後三個標有 HL 附加內容，是給 HL 學生的計算。",

    // What you need to be able to do > checklist > span
    "Describe the characteristics of a physical and a chemical system at dynamic equilibrium.": "描述物理系統和化學系統在動態平衡時的特徵。",

    // What you need to be able to do > checklist > span
    "Deduce the equilibrium constant expression, <i>K</i>, from the equation for a homogeneous reaction.": "由同相反應的方程式推斷平衡常數表達式 <i>K</i>。",

    // What you need to be able to do > checklist > span
    "Use the size of <i>K</i> to judge the extent of a reaction (<i>K</i> ≪ 1, &lt; 1, ≈ 1, &gt; 1, ≫ 1), and know that <i>K</i> depends on temperature.": "用 <i>K</i> 的大小判斷反應的程度（<i>K</i> ≪ 1、&lt; 1、≈ 1、&gt; 1、≫ 1），並知道 <i>K</i> 取決於溫度。",

    // What you need to be able to do > checklist > span
    "Find <i>K</i> for the reverse of a reaction at the same temperature.": "求同一溫度下逆反應的 <i>K</i>。",

    // What you need to be able to do > checklist > span
    "Apply Le Châtelier’s principle to predict and explain the effect of changing concentration, pressure or temperature, or adding a catalyst, on the position of equilibrium and on <i>K</i>.": "應用勒沙特列原理，預測並解釋濃度、壓力、溫度的改變或加入催化劑，對平衡位置和 <i>K</i> 的影響。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate the reaction quotient, <i>Q</i>, and compare it with <i>K</i> to predict the direction of net reaction.": "計算反應商 <i>Q</i>，並與 <i>K</i> 比較，以預測淨反應的方向。",

    // What you need to be able to do > checklist > Additional HL > span
    "Solve equilibrium problems from initial and equilibrium data with an ICE table, converting amounts to concentrations.": "用 ICE 表，由初始數據和平衡數據解平衡問題，並把物質的量換算成濃度。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use the approximation that, when <i>K</i> is very small, equilibrium and initial reactant concentrations are equal.": "運用以下近似：當 <i>K</i> 非常小時，反應物的平衡濃度等於初始濃度。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate <i>K</i> from Δ<i>G</i>° and Δ<i>G</i>° from <i>K</i> with Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>.": "用 Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>，由 Δ<i>G</i>° 計算 <i>K</i>，以及由 <i>K</i> 計算 Δ<i>G</i>°。",

    // Dynamic equilibrium > data-toc attribute
    // Dynamic equilibrium > h2
    "Dynamic equilibrium": "動態平衡",

    // Dynamic equilibrium > p
    "Heat hydrogen and iodine in a sealed flask and they react to form hydrogen iodide. Heat pure hydrogen iodide in a second flask at the same temperature and it breaks down into hydrogen and iodine. The reaction goes both ways. It is <dfn data-def=\"A reaction that can go in both directions: reactants form products and products re-form reactants. Shown with the ⇌ sign.\">reversible</dfn>, written with the sign ⇌:": "在密封的燒瓶中加熱氫氣和碘，兩者會反應生成碘化氫。在第二個燒瓶中，以相同溫度加熱純碘化氫，它會分解成氫氣和碘。這個反應可以向兩個方向進行，是<dfn data-def=\"可以向兩個方向進行的反應：反應物生成生成物，生成物又會重新生成反應物。用 ⇌ 符號表示。\">可逆 <span class=\"en-term\">(reversible)</span></dfn>反應，用符號 ⇌ 表示：",

    // Dynamic equilibrium > data-def attribute
    "A reaction that can go in both directions: reactants form products and products re-form reactants. Shown with the ⇌ sign.": "可以向兩個方向進行的反應：反應物生成生成物，生成物又會重新生成反應物。用 ⇌ 符號表示。",

    // Dynamic equilibrium > equation > dd
    "the forward reaction (left to right)": "正反應（由左至右）",

    // Dynamic equilibrium > equation > dd
    "the backward reaction (right to left)": "逆反應（由右至左）",

    // Dynamic equilibrium > p
    "Both flasks end up with a mixture of all three gases whose colour stops changing. Look closely at the particles, though, and nothing has stopped. HI molecules are still forming, and other HI molecules are still breaking up. The two reactions are going at the same rate, so they cancel out.": "兩個燒瓶最後都得到三種氣體的混合物，顏色不再改變。但仔細看粒子，並沒有任何東西停下來：仍有碘化氫分子在生成，也有其他碘化氫分子在分解。兩個反應速率相同，互相抵消。",

    // Dynamic equilibrium > p
    "This state is called <dfn data-def=\"The state of a reversible reaction in a closed system when the rates of the forward and backward reactions are equal, so the concentrations of reactants and products stay constant.\">dynamic equilibrium</dfn>. It can only be reached in a <dfn data-def=\"A system that no matter can enter or leave. Energy can still be exchanged with the surroundings.\">closed system</dfn>: if a product could escape, the backward reaction would have nothing to work with.": "這個狀態稱為<dfn data-def=\"可逆反應在封閉系統中，正反應和逆反應的速率相等，因此反應物和生成物的濃度保持不變的狀態。\">動態平衡 <span class=\"en-term\">(dynamic equilibrium)</span></dfn>。它只能在<dfn data-def=\"物質不能進出的系統。能量仍然可以與周圍交換。\">封閉系統 <span class=\"en-term\">(closed system)</span></dfn>中達到：如果生成物可以逸出，逆反應就沒有東西可以作用。",

    // Dynamic equilibrium > data-def attribute
    "The state of a reversible reaction in a closed system when the rates of the forward and backward reactions are equal, so the concentrations of reactants and products stay constant.": "可逆反應在封閉系統中，正反應和逆反應的速率相等，因此反應物和生成物的濃度保持不變的狀態。",

    // Dynamic equilibrium > data-def attribute
    "A system that no matter can enter or leave. Energy can still be exchanged with the surroundings.": "物質不能進出的系統。能量仍然可以與周圍交換。",

    // Dynamic equilibrium > key idea > p
    "At dynamic equilibrium in a closed system, the rate of the forward reaction equals the rate of the backward reaction. Both reactions continue, so the concentrations stay constant. They are not, in general, equal.": "在封閉系統的動態平衡中，正反應速率等於逆反應速率。兩個反應都繼續進行，所以濃度保持不變。一般來說，濃度並不相等。",

    // Dynamic equilibrium > h3
    "How equilibrium is reached": "平衡是怎樣達到的",

    // Dynamic equilibrium > p
    "At the start there are only reactants, so only the forward reaction can happen, at its fastest. As reactants are used up, the forward rate falls. As products build up, the backward rate rises from zero. Eventually the two rates meet. From then on, every product particle that forms is matched by one that turns back, and the composition no longer changes.": "開始時只有反應物，所以只有正反應能進行，而且速率最快。隨着反應物被用掉，正反應速率下降。隨着生成物積聚，逆反應速率由零開始上升。最後兩個速率相等。從此每生成一個生成物粒子，就有一個粒子變回去，組成不再改變。",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture at the start: twelve A particles and no B, so only the forward reaction can happen and its arrow is long.": "開始時的粒子圖：12 個 A 粒子，沒有 B，所以只有正反應能進行，它的箭嘴很長。",

    // Dynamic equilibrium > figure label
    "Start": "開始",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "forward": "正向",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "backward": "逆向",

    // Dynamic equilibrium > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "none yet": "暫時沒有",

    // Dynamic equilibrium > figure label
    "only reactant: forward reaction only": "只有反應物：只有正反應",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture part-way: eight A and four B, forward rate arrow shorter and a short backward arrow.": "中途的粒子圖：8 個 A 和 4 個 B，正反應速率的箭嘴較短，並有一支短的逆反應箭嘴。",

    // Dynamic equilibrium > figure label
    "Approaching equilibrium": "趨向平衡",

    // Dynamic equilibrium > figure label
    "forward rate falls, backward rate rises": "正反應速率下降，逆反應速率上升",

    // Dynamic equilibrium > aria-label attribute
    "Particle picture at equilibrium: four A and eight B, with forward and backward arrows of equal length.": "平衡時的粒子圖：4 個 A 和 8 個 B，正反應和逆反應的箭嘴一樣長。",

    // Dynamic equilibrium > figure label
    "At equilibrium": "平衡時",

    // Dynamic equilibrium > figure label
    "equal rates: the numbers stop changing": "速率相等：數目不再改變",

    // Dynamic equilibrium > figcaption
    "The reaction A ⇌ B at the particle level (circle = A, square = B). At equilibrium particles are still turning into each other, so the picture keeps changing, but the numbers of A and B do not. The counts are illustrative.": "反應 A ⇌ B 在粒子層面的情況（圓形 = A，方形 = B）。平衡時粒子仍在互相轉變，所以圖像不斷改變，但 A 和 B 的數目不變。圖中的數目只作說明。",

    // Dynamic equilibrium > widget > data-title attribute
    "Watching equilibrium arrive": "觀察平衡的建立",

    // Dynamic equilibrium > widget > figcaption
    "Press Play, or drag the time slider. Then start from B instead of A: the same equilibrium mixture is reached from either side. A catalyst gets there sooner but does not change where the lines level off. A larger K gives more B at equilibrium.": "按「播放」，或拖動時間滑桿。然後改為由 B 而非 A 開始：從任何一邊出發，都會得到相同的平衡混合物。催化劑可以較早到達平衡，但不會改變曲線最後穩定的位置。K 越大，平衡時的 B 越多。",

    // Dynamic equilibrium > h3
    "Characteristics of a system at equilibrium": "處於平衡的系統的特徵",

    // Dynamic equilibrium > li
    "It is a closed system, at constant temperature.": "它是封閉系統，溫度保持不變。",

    // Dynamic equilibrium > li
    "The forward and backward rates are equal, and both reactions continue.": "正反應和逆反應的速率相等，而且兩個反應都繼續進行。",

    // Dynamic equilibrium > li
    "The concentrations of reactants and products are constant.": "反應物和生成物的濃度保持不變。",

    // Dynamic equilibrium > li
    "Macroscopic properties, the ones you can see or measure such as colour, pressure and density, are constant.": "宏觀性質，即你可以看見或量度的性質，例如顏色、壓力和密度，保持不變。",

    // Dynamic equilibrium > li
    "The same equilibrium can be reached from either direction: from reactants, from products, or from any mixture.": "無論從哪個方向，都可以達到相同的平衡：從反應物出發、從生成物出發，或從任何混合物出發。",

    // Dynamic equilibrium > h3
    "Physical equilibrium": "物理平衡",

    // Dynamic equilibrium > p
    "Equilibrium is not only about chemical reactions. Put some water in a sealed flask. Molecules escape from the surface (evaporation) and vapour molecules return to the liquid (condensation). At first evaporation is faster. As the vapour builds up, condensation speeds up until the two rates are equal. The vapour pressure then stays constant even though molecules are still crossing the surface: <span class=\"chem\">H2O(l) &lt;=&gt; H2O(g)</span>. The same is true for bromine in a stoppered jar, where you can see the orange-brown vapour reach a constant colour.": "平衡不只出現在化學反應中。把一些水放進密封的燒瓶。分子會從表面逸出（蒸發），蒸氣分子也會返回液體（凝結）。起初蒸發較快。隨着蒸氣積聚，凝結加快，直至兩個速率相等。這時即使分子仍在穿越表面，蒸氣壓也保持不變：<span class=\"chem\">H2O(l) &lt;=&gt; H2O(g)</span>。塞住的瓶中的溴也是一樣，你可以看見橙褐色的蒸氣顏色最後不再改變。",

    // Dynamic equilibrium > common mistake > p
    "“At equilibrium the reaction has stopped” and “at equilibrium the concentrations are equal” are both wrong. The reactions continue at equal rates, and the concentrations are constant but usually different. A mixture can be 99 % products and still be at equilibrium.": "「平衡時反應已停止」和「平衡時濃度相等」都是錯的。反應以相同速率繼續進行，濃度保持不變，但通常並不相同。混合物可以有 99 % 是生成物，仍然處於平衡。",

    // Dynamic equilibrium > exam tip (shown in English + translation) > p
    "When asked to describe dynamic equilibrium, say “closed system”, “rates of the forward and backward reactions are equal” and “concentrations remain constant”. Do not write “concentrations are equal”.": "題目要求描述動態平衡時，要寫「封閉系統」、「正反應和逆反應的速率相等」和「濃度保持不變」。不要寫「濃度相等」。",

    // Dynamic equilibrium > not needed for IB > p
    "You may read that radioactive or heavy isotopes prove that equilibrium is dynamic: a labelled atom added to one side soon turns up on the other. That is good evidence to understand, but you do not need to describe particular experiments.": "你可能讀到，放射性同位素或較重的同位素可以證明平衡是動態的：加到一邊的標記原子很快就會在另一邊出現。這是值得理解的好證據，但你不需要描述特定的實驗。",

    // Dynamic equilibrium > data-title attribute
    "Dynamic equilibrium: quick check": "動態平衡：快速檢查",

    // The equilibrium law and the expression for K > data-toc attribute
    "The equilibrium constant": "平衡常數",

    // The equilibrium law and the expression for K > h2
    "The equilibrium law and the expression for <i>K</i>": "平衡定律和 <i>K</i> 的表達式",

    // The equilibrium law and the expression for K > p
    "Start many different mixtures of hydrogen, iodine and hydrogen iodide at the same temperature and let each reach equilibrium. The concentrations at the end are all different. But one combination of them always comes out the same. That combination is set by the equation, and its value is the <dfn data-def=\"The value of the equilibrium expression, products over reactants with each concentration raised to the power of its coefficient, calculated from equilibrium concentrations. It is constant at a given temperature.\">equilibrium constant</dfn>, <i>K</i>.": "在同一溫度下，把氫、碘和碘化氫配成許多不同的混合物，讓每一個都達到平衡。最後的濃度各不相同，但它們的某一種組合總是得出相同的值。這個組合由方程式決定，它的值就是<dfn data-def=\"平衡表達式的值，即生成物除以反應物，每個濃度都取其係數為指數，用平衡濃度計算。在指定溫度下是常數。\">平衡常數 <span class=\"en-term\">(equilibrium constant)</span></dfn> <i>K</i>。",

    // The equilibrium law and the expression for K > data-def attribute
    "The value of the equilibrium expression, products over reactants with each concentration raised to the power of its coefficient, calculated from equilibrium concentrations. It is constant at a given temperature.": "平衡表達式的值，即生成物除以反應物，每個濃度都取其係數為指數，用平衡濃度計算。在指定溫度下是常數。",

    // The equilibrium law and the expression for K > p
    "The <dfn data-def=\"For aA + bB ⇌ cC + dD, K = [C]^c[D]^d / ([A]^a[B]^b), using equilibrium concentrations at a given temperature.\">equilibrium law</dfn> says how to build it from the balanced equation:": "<dfn data-def=\"對於 aA + bB ⇌ cC + dD，K = [C]^c[D]^d / ([A]^a[B]^b)，用指定溫度下的平衡濃度。\">平衡定律 <span class=\"en-term\">(equilibrium law)</span></dfn>說明怎樣由配平的方程式寫出它：",

    // The equilibrium law and the expression for K > data-def attribute
    "For aA + bB ⇌ cC + dD, K = [C]^c[D]^d / ([A]^a[B]^b), using equilibrium concentrations at a given temperature.": "對於 aA + bB ⇌ cC + dD，K = [C]^c[D]^d / ([A]^a[B]^b)，用指定溫度下的平衡濃度。",

    // The equilibrium law and the expression for K > equation > dd
    "concentration of X at equilibrium <span class=\"unit\">mol dm-3</span>": "X 在平衡時的濃度 <span class=\"unit\">mol dm-3</span>",

    // The equilibrium law and the expression for K > equation > dd
    "coefficients in the balanced equation, used as powers": "配平方程式中的係數，用作指數",

    // The equilibrium law and the expression for K > equation > dd
    "equilibrium constant at that temperature (no unit needed)": "該溫度下的平衡常數（不需要單位）",

    // The equilibrium law and the expression for K > li
    "Products go on top, reactants underneath.": "生成物在上，反應物在下。",

    // The equilibrium law and the expression for K > li
    "Square brackets mean concentration at equilibrium.": "方括號代表平衡時的濃度。",

    // The equilibrium law and the expression for K > li
    "Each coefficient becomes the power of its concentration.": "每個係數成為其濃度的指數。",

    // The equilibrium law and the expression for K > li
    "Terms are multiplied, never added.": "各項相乘，絕不相加。",

    // The equilibrium law and the expression for K > aria-label attribute
    "Anatomy of an equilibrium constant expression: for aA + bB ⇌ cC + dD, K equals [C] to the power c times [D] to the power d, divided by [A] to the power a times [B] to the power b; products on top, reactants underneath, coefficients become powers; only for homogeneous equilibria.": "平衡常數表達式的結構：對於 aA + bB ⇌ cC + dD，K 等於 [C] 的 c 次方乘 [D] 的 d 次方，除以 [A] 的 a 次方乘 [B] 的 b 次方；生成物在上，反應物在下，係數成為指數；只適用於同相平衡。",

    // The equilibrium law and the expression for K > figure label
    "aA + bB ⇌ cC + dD": "aA + bB ⇌ cC + dD",

    // The equilibrium law and the expression for K > figure label
    // What the size of K tells you > figure label
    // Le Châtelier’s principle > figure label
    "products": "生成物",

    // The equilibrium law and the expression for K > figure label
    "on top": "在上",

    // The equilibrium law and the expression for K > figure label
    // What the size of K tells you > figure label
    // Le Châtelier’s principle > figure label
    "reactants": "反應物",

    // The equilibrium law and the expression for K > figure label
    "underneath": "在下",

    // The equilibrium law and the expression for K > figure label
    "each coefficient becomes a power": "每個係數成為指數",

    // The equilibrium law and the expression for K > figure label
    "Only for a homogeneous equilibrium: everything in": "只適用於同相平衡：所有物質都在",

    // The equilibrium law and the expression for K > figure label
    "one phase (all gases, or all in one solution).": "同一相中（全是氣體，或全在同一溶液中）。",

    // The equilibrium law and the expression for K > figure label
    "Example: N₂ + 3H₂ ⇌ 2NH₃": "例子：N₂ + 3H₂ ⇌ 2NH₃",

    // The equilibrium law and the expression for K > figure label
    "K = [NH₃]² / ([N₂][H₂]³)": "K = [NH₃]² / ([N₂][H₂]³)",

    // The equilibrium law and the expression for K > figcaption
    "Building <i>K</i> from the balanced equation. Square brackets mean concentration at equilibrium in <span class=\"unit\">mol dm-3</span>.": "由配平的方程式寫出 <i>K</i>。方括號代表平衡時的濃度，單位是 <span class=\"unit\">mol dm-3</span>。",

    // The equilibrium law and the expression for K > worked example > h3
    "Writing an expression for K": "寫出 K 的表達式",

    // The equilibrium law and the expression for K > worked example > p
    "Deduce the equilibrium constant expression for <span class=\"chem\">CH4(g) + H2O(g) &lt;=&gt; CO(g) + 3H2(g)</span>.": "推斷 <span class=\"chem\">CH4(g) + H2O(g) &lt;=&gt; CO(g) + 3H2(g)</span> 的平衡常數表達式。",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Check that it is homogeneous": "確認它是同相平衡",

    // The equilibrium law and the expression for K > worked example > p
    "Every species is a gas, so they are all in one phase and all appear in K.": "所有物質都是氣體，所以都在同一相中，全部都要寫進 K。",

    // The equilibrium law and the expression for K > worked example > maths line
    "all (g): homogeneous": "全部是 (g)：同相",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Products on top": "生成物在上",

    // The equilibrium law and the expression for K > worked example > p
    "CO has coefficient 1, H<sub>2</sub> has coefficient 3.": "CO 的係數是 1，H<sub>2</sub> 的係數是 3。",

    // The equilibrium law and the expression for K > worked example > maths line
    "top: [CO][H<sub>2</sub>]<sup>3</sup>": "分子：[CO][H<sub>2</sub>]<sup>3</sup>",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Reactants underneath": "反應物在下",

    // The equilibrium law and the expression for K > worked example > p
    "Both coefficients are 1, so no powers are written.": "兩個係數都是 1，所以不用寫指數。",

    // The equilibrium law and the expression for K > worked example > maths line
    "bottom: [CH<sub>4</sub>][H<sub>2</sub>O]": "分母：[CH<sub>4</sub>][H<sub>2</sub>O]",

    // The equilibrium law and the expression for K > worked example > data-title attribute
    "Put it together": "合併起來",

    // The equilibrium law and the expression for K > worked example > p
    "Check every species appears once, with its coefficient as the power.": "檢查每種物質都出現一次，並以其係數作指數。",

    // The equilibrium law and the expression for K > worked example > p
    "<i>K</i> = [CO][H<sub>2</sub>]<sup>3</sup> / ([CH<sub>4</sub>][H<sub>2</sub>O])": "<i>K</i> = [CO][H<sub>2</sub>]<sup>3</sup> / ([CH<sub>4</sub>][H<sub>2</sub>O])",

    // The equilibrium law and the expression for K > p
    "A <dfn data-def=\"An equilibrium in which all the reactants and products are in the same phase, for example all gases or all in one solution.\">homogeneous</dfn> equilibrium has everything in one phase: all gases, or all dissolved in one solution, or one liquid mixture. In an aqueous reaction, water that is only the solvent does not appear in the equation, so it is not in K. In a reaction such as esterification, where water is made as a product in a liquid mixture, [H<sub>2</sub>O] does appear.": "<dfn data-def=\"所有反應物和生成物都在同一相中的平衡，例如全是氣體，或全在同一溶液中。\">同相 <span class=\"en-term\">(homogeneous)</span></dfn>平衡是所有物質都在同一相中：全是氣體、全溶在同一溶液中，或是同一個液體混合物。在水溶液反應中，只作為溶劑的水不會出現在方程式中，所以不在 K 內。在酯化反應等反應中，水是液體混合物中生成的生成物，[H<sub>2</sub>O] 就會出現。",

    // The equilibrium law and the expression for K > data-def attribute
    "An equilibrium in which all the reactants and products are in the same phase, for example all gases or all in one solution.": "所有反應物和生成物都在同一相中的平衡，例如全是氣體，或全在同一溶液中。",

    // The equilibrium law and the expression for K > widget > data-title attribute
    "K expression builder": "K 表達式建構器",

    // The equilibrium law and the expression for K > widget > figcaption
    "Choose a reaction to see its expression built step by step. Then reverse it or scale it and watch how K changes. The readout uses the size of K to describe the extent of the reaction (the boundaries are a rough guide).": "選擇一個反應，看它的表達式怎樣一步步寫出。然後把它反轉或放大，看 K 怎樣改變。讀數會用 K 的大小描述反應的程度（界線只是粗略的參考）。",

    // The equilibrium law and the expression for K > common mistake > p
    "Coefficients are powers, not multipliers: for <span class=\"chem\">2SO2 + O2 &lt;=&gt; 2SO3</span> the top is [SO<sub>3</sub>]<sup>2</sup>, not 2[SO<sub>3</sub>]. And the expression is always products over reactants for the equation exactly as it is written.": "係數是指數，不是乘數：對於 <span class=\"chem\">2SO2 + O2 &lt;=&gt; 2SO3</span>，分子是 [SO<sub>3</sub>]<sup>2</sup>，不是 2[SO<sub>3</sub>]。而且表達式永遠是按方程式的原樣，生成物除以反應物。",

    // The equilibrium law and the expression for K > not needed for IB > p
    "You only need K for homogeneous reactions. Expressions for heterogeneous equilibria (with solids), K<sub>p</sub> in partial pressures, and K<sub>sp</sub> for solubility are not required. Some books write K<sub>c</sub>; the IB uses <i>K</i>. Units of K are not expected.": "你只需要處理同相反應的 K。涉及固體的異相平衡的表達式、以分壓表示的 K<sub>p</sub>，以及溶解度的 K<sub>sp</sub>，都不要求。有些書寫作 K<sub>c</sub>，IB 則用 <i>K</i>。不要求寫出 K 的單位。",

    // The equilibrium law and the expression for K > data-title attribute
    "Equilibrium constant expressions: quick check": "平衡常數表達式：快速檢查",

    // What the size of K tells you > data-toc attribute
    "Size of K and extent": "K 的大小與程度",

    // What the size of K tells you > h2
    "What the size of <i>K</i> tells you": "<i>K</i> 的大小告訴你甚麼",

    // What the size of K tells you > p
    "Products are on top of the expression, so a large K means the equilibrium mixture has a lot of product compared with reactant. The <dfn data-def=\"The relative amounts of reactants and products in an equilibrium mixture. 'Lies to the right' means mostly products.\">position of equilibrium</dfn> lies to the right. A small K means it lies to the left.": "生成物在表達式的上方，所以 K 大，表示平衡混合物中生成物比反應物多。這時<dfn data-def=\"平衡混合物中反應物和生成物的相對量。「偏右」表示以生成物為主。\">平衡位置 <span class=\"en-term\">(position of equilibrium)</span></dfn>偏右。K 小則偏左。",

    // What the size of K tells you > data-def attribute
    "The relative amounts of reactants and products in an equilibrium mixture. 'Lies to the right' means mostly products.": "平衡混合物中反應物和生成物的相對量。「偏右」表示以生成物為主。",

    // What the size of K tells you > aria-label attribute
    "A log scale of K from 10 to the minus 8 up to 10 to the 8 divided into five bands: K much less than 1 mostly reactants, K less than 1, K about 1 with both present, K greater than 1, and K much greater than 1 mostly products; three bars show the proportions of reactants and products.": "K 的對數標度，由 10 的 −8 次方至 10 的 8 次方，分成五個區間：K 遠小於 1，大部分是反應物；K 小於 1；K 約等於 1，兩者都有；K 大於 1；K 遠大於 1，大部分是生成物。三個直條顯示反應物和生成物的比例。",

    // What the size of K tells you > figure label
    "Size of K (log scale)": "K 的大小（對數標度）",

    // What the size of K tells you > figure label
    "mostly reactants": "大部分是反應物",

    // What the size of K tells you > figure label
    "both present": "兩者都有",

    // What the size of K tells you > figure label
    "mostly products": "大部分是生成物",

    // What the size of K tells you > figure label
    "extent of reaction grows": "反應程度增大",

    // What the size of K tells you > figcaption
    "Each step to the right multiplies <i>K</i> by a large factor. The bars show the equilibrium mixture for <i>K</i> = 10<sup>−6</sup>, 1 and 10<sup>6</sup>. The band boundaries are a rough guide. <i>K</i> says how far, never how fast.": "每向右一步，<i>K</i> 就乘以很大的倍數。直條顯示 <i>K</i> = 10<sup>−6</sup>、1 和 10<sup>6</sup> 時的平衡混合物。區間界線只是粗略的參考。<i>K</i> 說明反應進行到多遠，而不是多快。",

    // What the size of K tells you > li
    "<b>K ≪ 1</b><span>Mostly reactants. The reaction hardly proceeds (for example K = 10<sup>−10</sup>).</span>": "<b>K ≪ 1</b><span>大部分是反應物。反應幾乎不進行（例如 K = 10<sup>−10</sup>）。</span>",

    // What the size of K tells you > li
    "<b>K &lt; 1</b><span>Reactants are favoured, but there is some product.</span>": "<b>K &lt; 1</b><span>以反應物為主，但有一些生成物。</span>",

    // What the size of K tells you > li
    "<b>K ≈ 1</b><span>Significant amounts of both reactants and products.</span>": "<b>K ≈ 1</b><span>反應物和生成物都有相當的量。</span>",

    // What the size of K tells you > li
    "<b>K &gt; 1</b><span>Products are favoured, with some reactants left.</span>": "<b>K &gt; 1</b><span>以生成物為主，仍剩下一些反應物。</span>",

    // What the size of K tells you > li
    "<b>K ≫ 1</b><span>Mostly products. The reaction goes almost to completion (for example K = 10<sup>10</sup>).</span>": "<b>K ≫ 1</b><span>大部分是生成物。反應幾乎進行到完全（例如 K = 10<sup>10</sup>）。</span>",

    // What the size of K tells you > key idea > p
    "K tells you how far a reaction goes, not how fast. A reaction with an enormous K can still be too slow to notice. The value of K depends only on temperature: change the temperature and K changes.": "K 說明反應進行到多遠，而不是多快。K 極大的反應仍可以慢得察覺不到。K 的值只取決於溫度：溫度改變，K 就改變。",

    // What the size of K tells you > h3
    "K for the reverse reaction": "逆反應的 K",

    // What the size of K tells you > p
    "If you write an equation backwards, the products become reactants and the expression turns upside down. So at the same temperature:": "把方程式倒過來寫，生成物就變成反應物，表達式會上下顛倒。所以在同一溫度下：",

    // What the size of K tells you > equation > dd
    "equilibrium constant for the equation as written": "按原方程式寫出的平衡常數",

    // What the size of K tells you > equation > dd
    "equilibrium constant for the reverse equation, same temperature": "逆方程式的平衡常數，溫度相同",

    // What the size of K tells you > worked example > h3
    "K for a reversed equation": "逆方程式的 K",

    // What the size of K tells you > worked example > p
    "At 700 K, <i>K</i> = 54 for <span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2HI(g) &lt;=&gt; H2(g) + I2(g)</span> at 700 K.": "在 700 K 時，<span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span> 的 <i>K</i> = 54。計算 <span class=\"chem\">2HI(g) &lt;=&gt; H2(g) + I2(g)</span> 在 700 K 時的 <i>K</i>。",

    // What the size of K tells you > worked example > data-title attribute
    "Write both expressions": "寫出兩個表達式",

    // What the size of K tells you > worked example > p
    "Comparing them shows the relationship.": "比較兩者，就看到它們的關係。",

    // What the size of K tells you > worked example > data-title attribute
    "Spot the inversion": "找出倒置",

    // What the size of K tells you > worked example > p
    "One is the other turned upside down, so K′ = 1/K.": "其中一個是另一個的上下顛倒，所以 K′ = 1/K。",

    // What the size of K tells you > worked example > data-title attribute
    "Round to the data": "按數據取整",

    // What the size of K tells you > worked example > p
    "K was given to 2 significant figures.": "K 給出的是 2 位有效數字。",

    // What the size of K tells you > worked example > p
    "<i>K</i>′ = 0.019. Decomposition of HI hardly happens at 700 K, while its formation is favoured.": "<i>K</i>′ = 0.019。HI 在 700 K 時幾乎不分解，而它的生成則佔優。",

    // What the size of K tells you > try it > p
    "At a certain temperature, <i>K</i> = 800 for <span class=\"chem\">2NO(g) + O2(g) &lt;=&gt; 2NO2(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2NO2(g) &lt;=&gt; 2NO(g) + O2(g)</span> at the same temperature.": "在某溫度下，<span class=\"chem\">2NO(g) + O2(g) &lt;=&gt; 2NO2(g)</span> 的 <i>K</i> = 800。計算在同一溫度下 <span class=\"chem\">2NO2(g) &lt;=&gt; 2NO(g) + O2(g)</span> 的 <i>K</i>。",

    // What the size of K tells you > try it > li
    "Is the second equation the first one reversed, with the same coefficients?": "第二個方程式是不是第一個的逆反應，而且係數相同？",

    // What the size of K tells you > try it > li
    "Yes, so <i>K</i>′ = 1 / 800.": "是，所以 <i>K</i>′ = 1 / 800。",

    // What the size of K tells you > try it > p
    "A large K one way means a small K the other way.": "一個方向的 K 大，另一個方向的 K 就小。",

    // What the size of K tells you > p
    "If you multiply all the coefficients by 2, every power doubles and K is squared. If you halve them, K becomes √K. The guide names only the reverse relationship, but scaling follows from the same rule: the coefficients are the powers.": "如果把所有係數乘以 2，每個指數都加倍，K 就變成平方。如果把係數減半，K 就變成 √K。課程指引只提到逆反應的關係，但放大或縮小遵循同一條規則：係數就是指數。",

    // What the size of K tells you > try it > p
    "At a certain temperature, <i>K</i> = 20 for <span class=\"chem\">SO2(g) + ½O2(g) &lt;=&gt; SO3(g)</span>. Calculate <i>K</i> for <span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span>.": "在某溫度下，<span class=\"chem\">SO2(g) + ½O2(g) &lt;=&gt; SO3(g)</span> 的 <i>K</i> = 20。計算 <span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span> 的 <i>K</i>。",

    // What the size of K tells you > try it > li
    "The second equation is the first with every coefficient doubled. What happens to each power?": "第二個方程式是把第一個的每個係數加倍。每個指數會有甚麼變化？",

    // What the size of K tells you > try it > li
    "Each power doubles, so the whole expression is squared: 20<sup>2</sup>.": "每個指數加倍，所以整個表達式變成平方：20<sup>2</sup>。",

    // What the size of K tells you > common mistake > p
    "The K for a reversed reaction is 1/K, not −K. K is a ratio of concentrations and is always positive.": "逆反應的 K 是 1/K，不是 −K。K 是濃度的比值，永遠是正數。",

    // What the size of K tells you > not needed for IB > p
    "You need to know that K depends on temperature and which way it changes (next section). Calculating K at a new temperature (the van ’t Hoff equation) is not required.": "你需要知道 K 取決於溫度，以及它改變的方向（見下一節）。計算新溫度下的 K（范特霍夫方程）不要求。",

    // What the size of K tells you > Additional HL > p
    "At HL you will connect the size of K to the Gibbs energy change: a negative Δ<i>G</i>° means K &gt; 1. See <a href=\"#gibbs\">K and ΔG°</a> below.": "在 HL 中，你會把 K 的大小與吉布斯自由能變聯繫起來：Δ<i>G</i>° 為負，表示 K &gt; 1。見下面的 <a href=\"#gibbs\">K 和 ΔG°</a>。",

    // What the size of K tells you > data-title attribute
    "Size of K and the reverse reaction: quick check": "K 的大小與逆反應：快速檢查",

    // Le Châtelier’s principle > data-toc attribute
    // Le Châtelier’s principle > h2
    "Le Châtelier’s principle": "勒沙特列原理",

    // Le Châtelier’s principle > p
    "An equilibrium mixture is balanced. Disturb it, by adding a substance, squeezing it or heating it, and it stops being at equilibrium. It then reacts until it reaches a new equilibrium. <dfn data-def=\"If a system at equilibrium is subjected to a change, the position of equilibrium shifts so as to partially counteract (oppose) the change.\">Le Châtelier’s principle</dfn> predicts which way it goes:": "平衡混合物是處於平衡的。加入物質、壓縮它或加熱它，都會打破平衡。它會再反應，直至達到新的平衡。<dfn data-def=\"如果對處於平衡的系統施加改變，平衡位置會移動，以部分抵消（對抗）該改變。\">勒沙特列原理 <span class=\"en-term\">(Le Châtelier’s principle)</span></dfn>可以預測它向哪個方向移動：",

    // Le Châtelier’s principle > data-def attribute
    "If a system at equilibrium is subjected to a change, the position of equilibrium shifts so as to partially counteract (oppose) the change.": "如果對處於平衡的系統施加改變，平衡位置會移動，以部分抵消（對抗）該改變。",

    // Le Châtelier’s principle > key idea > p
    "If a system at equilibrium is subjected to a change, the position of equilibrium shifts in the direction that partially counteracts the change.": "如果對處於平衡的系統施加改變，平衡位置會向部分抵消該改變的方向移動。",

    // Le Châtelier’s principle > p
    "“Partially” matters. The system never fully cancels the change. If you add a reactant, some of it is used up, but there is still more of it than before you added it.": "「部分」很重要。系統永遠不會完全抵消改變。如果你加入一種反應物，其中一部分會被用掉，但它的量仍然比加入前多。",

    // Le Châtelier’s principle > h3
    "Changing a concentration": "改變濃度",

    // Le Châtelier’s principle > p
    "Add a reactant, or remove a product, and the position shifts to the right: the system uses up some of the added reactant, or makes more of the removed product. Remove a reactant, or add a product, and it shifts to the left. K does not change. The new mixture has different concentrations that fit the same K.": "加入反應物或移走生成物，平衡位置會向右移：系統會用掉部分加入的反應物，或補回部分被移走的生成物。移走反應物或加入生成物，則向左移。K 不變。新混合物的濃度不同，但仍符合同一個 K。",

    // Le Châtelier’s principle > p
    "Example: cobalt(II) chloride solution contains a pink and a blue complex in equilibrium.": "例子：氯化鈷(II)溶液含有處於平衡的粉紅色配離子和藍色配離子。",

    // Le Châtelier’s principle > equation > dt
    "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>": "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>",

    // Le Châtelier’s principle > equation > dd
    "pink": "粉紅色",

    // Le Châtelier’s principle > equation > dt
    "[CoCl<sub>4</sub>]<sup>2−</sup>": "[CoCl<sub>4</sub>]<sup>2−</sup>",

    // Le Châtelier’s principle > equation > dd
    "blue": "藍色",

    // Le Châtelier’s principle > p
    "Adding concentrated hydrochloric acid (more Cl<sup>−</sup>) turns the solution bluer. Adding silver nitrate removes Cl<sup>−</sup> as a white precipitate of silver chloride and turns it pinker.": "加入濃氫氯酸（更多 Cl<sup>−</sup>），溶液會變得更藍。加入硝酸銀會把 Cl<sup>−</sup> 以氯化銀白色沉澱除去，溶液會變得更粉紅。",

    // Le Châtelier’s principle > h3
    "Changing the pressure": "改變壓力",

    // Le Châtelier’s principle > p
    "For a reaction of gases, pressure depends on the number of gas molecules. Increasing the pressure (usually by squeezing the mixture into a smaller volume) shifts the position towards the side with fewer gas molecules, because that lowers the pressure again. Decreasing the pressure shifts it towards more gas molecules.": "對於氣體反應，壓力取決於氣體分子的數目。增加壓力（通常是把混合物壓進較小的體積），平衡位置會移向氣體分子較少的一邊，因為這樣會再次降低壓力。減少壓力則移向氣體分子較多的一邊。",

    // Le Châtelier’s principle > li
    "<span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span>: 4 mol of gas → 2 mol. Higher pressure shifts it right, giving more ammonia.": "<span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span>：4 mol 氣體 → 2 mol。加壓使平衡向右移，生成更多氨。",

    // Le Châtelier’s principle > li
    "<span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span>: 2 mol → 2 mol. Pressure has no effect on the position.": "<span class=\"chem\">H2(g) + I2(g) &lt;=&gt; 2HI(g)</span>：2 mol → 2 mol。壓力對平衡位置沒有影響。",

    // Le Châtelier’s principle > p
    "K does not change. Squeezing the mixture raises every concentration at once; the shift then brings the ratio back to the same K.": "K 不變。壓縮混合物會使所有濃度同時上升；之後的移動會使比值回到同一個 K。",

    // Le Châtelier’s principle > h3
    "Changing the temperature": "改變溫度",

    // Le Châtelier’s principle > p
    "Temperature is different: it is the only change that alters K. Raising the temperature favours the <b>endothermic</b> direction, which absorbs some of the added heat. Lowering it favours the <b>exothermic</b> direction.": "溫度不同：它是唯一會改變 K 的因素。升高溫度有利於<b>吸熱</b>方向，因為它吸收部分加入的熱。降低溫度則有利於<b>放熱</b>方向。",

    // Le Châtelier’s principle > table > caption
    "The effect of temperature on K": "溫度對 K 的影響",

    // Le Châtelier’s principle > table > th
    "Forward reaction": "正反應",

    // Le Châtelier’s principle > table > th
    // Le Châtelier’s principle > figure label
    "Raise the temperature": "升高溫度",

    // Le Châtelier’s principle > table > th
    "Lower the temperature": "降低溫度",

    // Le Châtelier’s principle > table > th
    "Exothermic (Δ<i>H</i> &lt; 0)": "放熱（Δ<i>H</i> &lt; 0）",

    // Le Châtelier’s principle > table > td
    "shifts left; K decreases": "向左移；K 減小",

    // Le Châtelier’s principle > table > td
    "shifts right; K increases": "向右移；K 增大",

    // Le Châtelier’s principle > table > th
    "Endothermic (Δ<i>H</i> &gt; 0)": "吸熱（Δ<i>H</i> &gt; 0）",

    // Le Châtelier’s principle > p
    "Example: <span class=\"chem\">2NO2(g) &lt;=&gt; N2O4(g)</span>, Δ<i>H</i> = −57 kJ mol<sup>−1</sup>. NO<sub>2</sub> is brown and N<sub>2</sub>O<sub>4</sub> is colourless. A sealed tube of the mixture turns darker brown in hot water (shift left) and paler in ice (shift right).": "例子：<span class=\"chem\">2NO2(g) &lt;=&gt; N2O4(g)</span>，Δ<i>H</i> = −57 kJ mol<sup>−1</sup>。NO<sub>2</sub> 是褐色，N<sub>2</sub>O<sub>4</sub> 是無色。把這混合物密封在管中，放進熱水會變成較深的褐色（向左移），放進冰中則變淡（向右移）。",

    // Le Châtelier’s principle > h3
    "Adding a catalyst": "加入催化劑",

    // Le Châtelier’s principle > p
    "A catalyst provides an alternative pathway with a lower activation energy for the forward <em>and</em> the backward reaction, so both rates increase by the same factor. Equilibrium is reached sooner, but the position and K do not change.": "催化劑為正反應<em>和</em>逆反應提供活化能較低的另一途徑，所以兩個速率增加的倍數相同。平衡較早達到，但平衡位置和 K 都不變。",

    // Le Châtelier’s principle > table > caption
    "Summary: effect on position and on K": "總結：對平衡位置和 K 的影響",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Change": "改變",

    // Le Châtelier’s principle > table > th
    "Position of equilibrium": "平衡位置",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Value of K": "K 的值",

    // Le Châtelier’s principle > table > th
    "Add a reactant / remove a product": "加入反應物／移走生成物",

    // Le Châtelier’s principle > table > td
    // Le Châtelier’s principle > figure label
    "shifts right": "向右移",

    // Le Châtelier’s principle > table > td
    "no change": "不變",

    // Le Châtelier’s principle > table > th
    // widget string (assets/js/widgets-r2-3.js)
    "Increase pressure": "增加壓力",

    // Le Châtelier’s principle > table > td
    "shifts towards fewer gas molecules (no shift if equal)": "移向氣體分子較少的一邊（兩邊相等則不移動）",

    // Le Châtelier’s principle > table > th
    "Raise temperature": "升高溫度",

    // Le Châtelier’s principle > table > td
    "shifts in the endothermic direction": "向吸熱方向移",

    // Le Châtelier’s principle > table > td
    "changes (up if forward is endothermic)": "改變（若正反應吸熱則增大）",

    // Le Châtelier’s principle > table > th
    // Le Châtelier’s principle > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Add a catalyst": "加入催化劑",

    // Le Châtelier’s principle > table > td
    "no change (equilibrium reached sooner)": "不變（平衡較早達到）",

    // Le Châtelier’s principle > widget > data-title attribute
    "Le Châtelier explorer": "勒沙特列探究器",

    // Le Châtelier’s principle > widget > figcaption
    "Pick a system and make changes one at a time. Each change is numbered on the graph. Watch for a sudden jump (a concentration or pressure change) or a smooth drift (a temperature change), and check the readout to see whether K changed. The numbers come from a simple model and show the direction and rough size of each change, not data to learn.": "選擇一個系統，每次作一項改變。每項改變都會在圖上標上編號。留意突然的躍升（濃度或壓力改變）或平緩的漂移（溫度改變），並看讀數，確認 K 有沒有改變。數字來自簡單的模型，顯示每項改變的方向和大概幅度，不是要記的數據。",

    // Le Châtelier’s principle > aria-label attribute
    "Adding a reactant: bars for reactant and product at equilibrium, just after the reactant is added when the reactant bar is taller, and at the new equilibrium where the reactant is partly used and the product is higher. K is unchanged.": "加入反應物：直條顯示平衡時的反應物和生成物，剛加入反應物後反應物直條較高，以及新平衡時反應物部分被用掉而生成物較高。K 不變。",

    // Le Châtelier’s principle > figure label
    "Add a reactant": "加入反應物",

    // Le Châtelier’s principle > figure label
    // Equilibrium calculations > Additional HL > figure label
    "equilibrium": "平衡",

    // Le Châtelier’s principle > figure label
    "A added": "加入 A",

    // Le Châtelier’s principle > figure label
    "new equilibrium": "新平衡",

    // Le Châtelier’s principle > figure label
    "shifts right: uses some of the A": "向右移：用掉部分 A",

    // Le Châtelier’s principle > figure label
    "K unchanged": "K 不變",

    // Le Châtelier’s principle > aria-label attribute
    "Raising the pressure on N₂ + 3H₂ ⇌ 2NH₃: four moles of gas on the left against two on the right, so the position shifts right; with equal numbers of moles there is no shift; K is unchanged.": "增加 N₂ + 3H₂ ⇌ 2NH₃ 的壓力：左邊有四摩爾氣體，右邊有兩摩爾，所以平衡位置向右移；兩邊摩爾數相等則不移動；K 不變。",

    // Le Châtelier’s principle > figure label
    "Raise the pressure": "增加壓力",

    // Le Châtelier’s principle > figure label
    "N₂ + 3H₂ ⇌ 2NH₃": "N₂ + 3H₂ ⇌ 2NH₃",

    // Le Châtelier’s principle > figure label
    "4 mol gas": "4 mol 氣體",

    // Le Châtelier’s principle > figure label
    "2 mol gas": "2 mol 氣體",

    // Le Châtelier’s principle > figure label
    "higher pressure favours fewer gas molecules": "加壓有利於氣體分子較少的一邊",

    // Le Châtelier’s principle > figure label
    "equal moles on both sides: no shift": "兩邊摩爾數相等：不移動",

    // Le Châtelier’s principle > aria-label attribute
    "Raising the temperature of an exothermic reaction: the system absorbs the heat by shifting left, the endothermic direction, and K decreases; cooling shifts right and K increases.": "升高放熱反應的溫度：系統向左移，即向吸熱方向移動以吸收熱，K 減小；降溫則向右移，K 增大。",

    // Le Châtelier’s principle > figure label
    "A + B ⇌ C + heat": "A + B ⇌ C + 熱",

    // Le Châtelier’s principle > figure label
    "(forward exothermic)": "（正反應放熱）",

    // Le Châtelier’s principle > figure label
    "heat added: the system absorbs heat": "加熱：系統吸收熱",

    // Le Châtelier’s principle > figure label
    "shifts left, the endothermic way": "向左移，即吸熱方向",

    // Le Châtelier’s principle > figure label
    "K decreases": "K 減小",

    // Le Châtelier’s principle > figure label
    "cooling: shifts right, K increases": "降溫：向右移，K 增大",

    // Le Châtelier’s principle > figure label
    "only temperature changes K": "只有溫度會改變 K",

    // Le Châtelier’s principle > aria-label attribute
    "Adding a catalyst: an energy profile with a lower barrier for both directions, so both rates increase equally; the position of equilibrium and K do not change, but equilibrium is reached sooner.": "加入催化劑：能量曲線圖顯示兩個方向的能壘都降低，所以兩個速率增加的倍數相同；平衡位置和 K 不變，但平衡較早達到。",

    // Le Châtelier’s principle > figure label
    "lower barrier, both ways": "兩個方向的能壘都降低",

    // Le Châtelier’s principle > figure label
    "forward and backward rates rise": "正、逆反應速率都上升",

    // Le Châtelier’s principle > figure label
    "by the same factor": "倍數相同",

    // Le Châtelier’s principle > figure label
    "no shift, K unchanged": "不移動，K 不變",

    // Le Châtelier’s principle > figure label
    "equilibrium is reached sooner": "平衡較早達到",

    // Le Châtelier’s principle > figcaption
    "Four changes and the response to each. Only the temperature change alters <i>K</i>. The bar heights and particle numbers are illustrative.": "四項改變和各自的反應。只有溫度改變會改變 <i>K</i>。直條高度和粒子數目只作說明。",

    // Le Châtelier’s principle > h3
    "Reading concentration–time graphs": "讀濃度對時間圖",

    // Le Châtelier’s principle > li
    "One line jumps suddenly, then the others adjust: that substance was added or removed.": "一條線突然躍升，然後其他線調整：該物質被加入或移走。",

    // Le Châtelier’s principle > li
    "All gas concentrations jump by the same factor at once: the volume (pressure) was changed.": "所有氣體的濃度同時以相同倍數躍升：體積（壓力）被改變。",

    // Le Châtelier’s principle > li
    "No jump, but the lines drift smoothly to new levels: the temperature was changed, and K has a new value.": "沒有躍升，但各線平緩地漂移至新的水平：溫度被改變，K 有了新的值。",

    // Le Châtelier’s principle > li
    "Nothing changes at all: a catalyst was added to a system already at equilibrium.": "完全沒有變化：在已達平衡的系統中加入了催化劑。",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which the reactant line jumps up at one moment then falls while the product line rises.": "濃度對時間圖：反應物的線在某一刻突然上升，然後下降，而生成物的線上升。",

    // Le Châtelier’s principle > figure label
    "Reactant added": "加入反應物",

    // Le Châtelier’s principle > figure label
    // Equilibrium calculations > Additional HL > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Time": "時間",

    // Le Châtelier’s principle > figure label
    "Concentration": "濃度",

    // Le Châtelier’s principle > figure label
    "add R": "加入 R",

    // Le Châtelier’s principle > figure label
    "one line jumps, then the others adjust": "一條線躍升，其他線隨後調整",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which both lines jump up together at one moment, then the reactant falls and the product rises.": "濃度對時間圖：兩條線在某一刻同時向上躍升，然後反應物下降，生成物上升。",

    // Le Châtelier’s principle > figure label
    "Volume halved": "體積減半",

    // Le Châtelier’s principle > figure label
    "squeeze": "壓縮",

    // Le Châtelier’s principle > figure label
    "all gases jump by the same factor": "所有氣體以相同倍數躍升",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph with no jump at the change: both lines drift smoothly to new levels.": "濃度對時間圖：改變時沒有躍升，兩條線平緩地漂移至新的水平。",

    // Le Châtelier’s principle > figure label
    "Temperature changed": "溫度改變",

    // Le Châtelier’s principle > figure label
    "heat": "加熱",

    // Le Châtelier’s principle > figure label
    "no jump: smooth drift to new levels": "沒有躍升：平緩漂移至新水平",

    // Le Châtelier’s principle > aria-label attribute
    "Concentration–time graph in which both lines stay flat when a catalyst is added.": "濃度對時間圖：加入催化劑時，兩條線都保持水平。",

    // Le Châtelier’s principle > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "Catalyst added": "加入催化劑",

    // Le Châtelier’s principle > figure label
    "catalyst": "催化劑",

    // Le Châtelier’s principle > figure label
    "nothing changes at equilibrium": "平衡時沒有任何變化",

    // Le Châtelier’s principle > figcaption
    "How to read a concentration–time graph for a system at equilibrium (R = reactant, P = product). Look at the moment of change: a jump of one line, a jump of all lines, a smooth drift, or nothing at all.": "怎樣讀處於平衡的系統的濃度對時間圖（R = 反應物，P = 生成物）。留意改變的一刻：一條線躍升、所有線躍升、平緩漂移，或完全沒有變化。",

    // Le Châtelier’s principle > h3
    "Rate against yield in industry": "工業上的速率與產率",

    // Le Châtelier’s principle > p
    "In the Haber process, <span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> is exothermic. A low temperature would give a higher equilibrium yield, but the rate would be far too slow. Plants therefore use a compromise temperature, a high pressure (fewer gas molecules on the right; limited by the cost of equipment and energy), an iron catalyst to raise the rate, and they remove ammonia as it forms so that the position keeps shifting right. You will be given the conditions in a question; you do not need to memorize them.": "在哈伯法中，<span class=\"chem\">N2(g) + 3H2(g) &lt;=&gt; 2NH3(g)</span> 是放熱反應。低溫會令平衡產率較高，但速率會慢得多。所以工廠採用折衷的溫度、高壓（右邊的氣體分子較少；受設備和能源成本限制）、用鐵催化劑提高速率，並在氨生成時把它移走，使平衡位置不斷向右移。題目會給你條件，你不需要背誦。",

    // Le Châtelier’s principle > aria-label attribute
    "Schematic graph against temperature: the equilibrium yield of an exothermic reaction falls as temperature rises while the rate rises; a shaded band between marks a compromise temperature.": "對溫度的示意圖：放熱反應的平衡產率隨溫度上升而下降，速率則上升；中間的陰影帶標示折衷溫度。",

    // Le Châtelier’s principle > figure label
    "Temperature →": "溫度 →",

    // Le Châtelier’s principle > figure label
    "Relative value": "相對值",

    // Le Châtelier’s principle > figure label
    "equilibrium yield": "平衡產率",

    // Le Châtelier’s principle > figure label
    "rate": "速率",

    // Le Châtelier’s principle > figure label
    "compromise": "折衷",

    // Le Châtelier’s principle > figure label
    "low T: high yield,": "低溫：產率高，",

    // Le Châtelier’s principle > figure label
    "rate too slow": "但速率太慢",

    // Le Châtelier’s principle > figure label
    "high T: fast,": "高溫：速率快，",

    // Le Châtelier’s principle > figure label
    "low yield": "但產率低",

    // Le Châtelier’s principle > figcaption
    "Exothermic reaction such as the Haber process: a low temperature favours yield, a high temperature favours rate. Plants use a compromise temperature and add a catalyst, which raises the rate curve without changing the yield curve. Schematic.": "放熱反應，例如哈伯法：低溫有利於產率，高溫有利於速率。工廠採用折衷的溫度並加入催化劑，催化劑提高速率曲線，但不改變產率曲線。示意圖。",

    // Le Châtelier’s principle > common mistake > p
    "Saying “a catalyst increases the yield” or “increasing pressure increases K” loses marks. A catalyst changes only how fast equilibrium is reached. Only temperature changes K. And for temperature, check both parts: the direction of the shift and the direction of K’s change go together.": "寫「催化劑增加產率」或「增加壓力會增加 K」會失分。催化劑只改變達到平衡的快慢。只有溫度會改變 K。而對溫度，要同時檢查兩部分：平衡移動的方向和 K 改變的方向是配合的。",

    // Le Châtelier’s principle > exam tip (shown in English + translation) > p
    "Le Châtelier answers usually score one mark for the direction of shift and one for the reason. Give a specific reason: “fewer moles of gas on the right (2 compared with 4)” or “the forward reaction is exothermic”. “It shifts to oppose the change” on its own does not earn the reason mark.": "勒沙特列的題目通常一分給移動的方向，一分給原因。要給出具體的原因：「右邊的氣體摩爾數較少（2 對 4）」或「正反應放熱」。單寫「它向抵消改變的方向移動」得不到原因的分數。",

    // Le Châtelier’s principle > not needed for IB > p
    "Adding an unreactive gas to a container at constant volume, and explanations using partial pressures, are not in the guide. Stick to changes of concentration, pressure (by changing volume), temperature and catalysts.": "在體積不變的容器中加入不反應的氣體，以及用分壓作解釋，都不在課程指引內。只需要處理濃度、壓力（透過改變體積）、溫度和催化劑的改變。",

    // Le Châtelier’s principle > data-title attribute
    "Le Châtelier’s principle: quick check": "勒沙特列原理：快速檢查",

    // The reaction quotient, Q > Additional HL > data-toc attribute
    "Reaction quotient Q": "反應商 Q",

    // The reaction quotient, Q > Additional HL > h2
    "The reaction quotient, <i>Q</i>": "反應商 <i>Q</i>",

    // The reaction quotient, Q > Additional HL > p
    "K uses equilibrium concentrations. But you can put <em>any</em> set of concentrations into the same expression. The result is the <dfn data-def=\"The value of the equilibrium expression calculated with the concentrations at a given moment, which need not be equilibrium concentrations.\">reaction quotient</dfn>, <i>Q</i>. Comparing Q with K tells you whether a mixture is at equilibrium and, if not, which way it will react.": "K 用的是平衡濃度。但你可以把<em>任何</em>一組濃度代入同一個表達式。得出的值是<dfn data-def=\"用某一刻的濃度計算的平衡表達式的值，這些濃度不一定是平衡濃度。\">反應商 <span class=\"en-term\">(reaction quotient)</span></dfn> <i>Q</i>。把 Q 與 K 比較，就知道混合物是否處於平衡，如果不是，就知道它會向哪個方向反應。",

    // The reaction quotient, Q > Additional HL > data-def attribute
    "The value of the equilibrium expression calculated with the concentrations at a given moment, which need not be equilibrium concentrations.": "用某一刻的濃度計算的平衡表達式的值，這些濃度不一定是平衡濃度。",

    // The reaction quotient, Q > equation > Additional HL > maths line
    "<i>Q</i> = <span class=\"frac\"><span>[C]<sup><i>c</i></sup>[D]<sup><i>d</i></sup></span><span>[A]<sup><i>a</i></sup>[B]<sup><i>b</i></sup></span></span> &nbsp; (any moment)": "<i>Q</i> = <span class=\"frac\"><span>[C]<sup><i>c</i></sup>[D]<sup><i>d</i></sup></span><span>[A]<sup><i>a</i></sup>[B]<sup><i>b</i></sup></span></span> &nbsp; （任何時刻）",

    // The reaction quotient, Q > equation > Additional HL > dd
    "concentration of X at the moment considered <span class=\"unit\">mol dm-3</span>": "X 在考慮的一刻的濃度 <span class=\"unit\">mol dm-3</span>",

    // The reaction quotient, Q > equation > Additional HL > dd
    "reaction quotient (same form as K)": "反應商（形式與 K 相同）",

    // The reaction quotient, Q > Additional HL > aria-label attribute
    "Number line: K marked at the centre; to its left Q is less than K, too little product, so net forward reaction towards K; to its right Q is greater than K, too much product, so net backward reaction towards K; equal means equilibrium.": "數線：K 標在中央；在它左邊，Q 小於 K，生成物太少，所以淨反應向正方向進行，趨向 K；在它右邊，Q 大於 K，生成物太多，所以淨反應向逆方向進行，趨向 K；相等就是平衡。",

    // The reaction quotient, Q > Additional HL > figure label
    "Q compared with K": "Q 與 K 比較",

    // The reaction quotient, Q > Additional HL > figure label
    "Q increases →": "Q 增大 →",

    // The reaction quotient, Q > Additional HL > figure label
    // The reaction quotient, Q > table > Additional HL > td
    "at equilibrium": "平衡時",

    // The reaction quotient, Q > Additional HL > figure label
    "too little product": "生成物太少",

    // The reaction quotient, Q > Additional HL > figure label
    "net forward reaction": "淨正反應",

    // The reaction quotient, Q > Additional HL > figure label
    "too much product": "生成物太多",

    // The reaction quotient, Q > Additional HL > figure label
    "net backward reaction": "淨逆反應",

    // The reaction quotient, Q > Additional HL > figure label
    "The mixture always moves so that Q approaches K.": "混合物總是向使 Q 趨近 K 的方向變化。",

    // The reaction quotient, Q > Additional HL > figcaption
    "Q is the equilibrium expression evaluated with the concentrations you have now. Whichever side of <i>K</i> it lies on, the net reaction moves it back to <i>K</i>. Worked example: <i>Q</i> = 8.0 × 10<sup>−3</sup> is right of <i>K</i> = 4.6 × 10<sup>−3</sup>, so the backward reaction runs.": "Q 是用你現在的濃度計算的平衡表達式。無論它在 <i>K</i> 的哪一邊，淨反應都會把它推回 <i>K</i>。例題：<i>Q</i> = 8.0 × 10<sup>−3</sup> 在 <i>K</i> = 4.6 × 10<sup>−3</sup> 的右邊，所以逆反應進行。",

    // The reaction quotient, Q > table > Additional HL > caption
    "Comparing Q with K": "Q 與 K 的比較",

    // The reaction quotient, Q > table > Additional HL > th
    // widget string (assets/js/widgets-r2-3.js)
    "Comparison": "比較",

    // The reaction quotient, Q > table > Additional HL > th
    "Meaning": "意思",

    // The reaction quotient, Q > table > Additional HL > th
    "What happens": "結果",

    // The reaction quotient, Q > table > Additional HL > td
    "too little product for equilibrium": "生成物不足以達到平衡",

    // The reaction quotient, Q > table > Additional HL > td
    "net forward reaction until Q = K": "淨正反應，直至 Q = K",

    // The reaction quotient, Q > table > Additional HL > td
    "no net change": "沒有淨變化",

    // The reaction quotient, Q > table > Additional HL > td
    "too much product for equilibrium": "生成物多於平衡所需",

    // The reaction quotient, Q > table > Additional HL > td
    "net backward reaction until Q = K": "淨逆反應，直至 Q = K",

    // The reaction quotient, Q > Additional HL > p
    "This is the reasoning behind Le Châtelier’s principle. Adding a reactant makes the bottom of Q bigger, so Q drops below K, and the forward reaction runs until Q is back up to K. Heating an exothermic reaction does not change Q at that moment, but it lowers K, so now Q &gt; K and the backward reaction runs.": "這就是勒沙特列原理背後的道理。加入反應物會使 Q 的分母變大，所以 Q 降至 K 以下，正反應進行，直至 Q 回升到 K。加熱放熱反應，當刻不會改變 Q，但會降低 K，所以現在 Q &gt; K，逆反應進行。",

    // The reaction quotient, Q > worked example > Additional HL > h3
    "Which way will it go?": "它會向哪個方向進行？",

    // The reaction quotient, Q > worked example > Additional HL > p
    "For <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span>, <i>K</i> = 4.6 × 10<sup>−3</sup> at 298 K. A mixture at 298 K has [N<sub>2</sub>O<sub>4</sub>] = 0.050 mol dm<sup>−3</sup> and [NO<sub>2</sub>] = 0.020 mol dm<sup>−3</sup>. Determine the direction of net reaction.": "對於 <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span>，在 298 K 時 <i>K</i> = 4.6 × 10<sup>−3</sup>。298 K 時的一個混合物中 [N<sub>2</sub>O<sub>4</sub>] = 0.050 mol dm<sup>−3</sup>，[NO<sub>2</sub>] = 0.020 mol dm<sup>−3</sup>。判斷淨反應的方向。",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Write the expression": "寫出表達式",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q has the same form as K.": "Q 的形式與 K 相同。",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Substitute the concentrations you have": "代入你現有的濃度",

    // The reaction quotient, Q > worked example > Additional HL > p
    "These are not equilibrium values, which is why the result is Q, not K.": "這些不是平衡值，所以結果是 Q，不是 K。",

    // The reaction quotient, Q > worked example > Additional HL > data-title attribute
    "Compare with K": "與 K 比較",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q is bigger than K, so there is too much product.": "Q 大於 K，所以生成物太多。",

    // The reaction quotient, Q > worked example > Additional HL > maths line
    "8.0 × 10<sup>−3</sup> &gt; 4.6 × 10<sup>−3</sup>: <b>net backward reaction</b>": "8.0 × 10<sup>−3</sup> &gt; 4.6 × 10<sup>−3</sup>：<b>淨逆反應</b>",

    // The reaction quotient, Q > worked example > Additional HL > p
    "Q &gt; K, so NO<sub>2</sub> combines to form N<sub>2</sub>O<sub>4</sub> until Q falls to 4.6 × 10<sup>−3</sup>.": "Q &gt; K，所以 NO<sub>2</sub> 會結合成 N<sub>2</sub>O<sub>4</sub>，直至 Q 降至 4.6 × 10<sup>−3</sup>。",

    // The reaction quotient, Q > widget > Additional HL > data-title attribute
    "Q against K": "Q 與 K 比較",

    // The reaction quotient, Q > widget > Additional HL > figcaption
    "Move the concentration sliders. Q moves along the powers-of-ten scale and the arrow shows which way it must travel to reach K. Try to find a mixture that is exactly at equilibrium.": "移動濃度滑桿。Q 會沿着十的冪標度移動，箭嘴顯示它要向哪個方向才能到達 K。試試找出一個剛好處於平衡的混合物。",

    // The reaction quotient, Q > try it > Additional HL > p
    "For <span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span>, <i>K</i> = 85. A mixture contains [SO<sub>2</sub>] = 0.80, [O<sub>2</sub>] = 0.50 and [SO<sub>3</sub>] = 0.20 mol dm<sup>−3</sup>. Calculate Q. (Then decide which way it will react.)": "對於 <span class=\"chem\">2SO2(g) + O2(g) &lt;=&gt; 2SO3(g)</span>，<i>K</i> = 85。某混合物含 [SO<sub>2</sub>] = 0.80、[O<sub>2</sub>] = 0.50 和 [SO<sub>3</sub>] = 0.20 mol dm<sup>−3</sup>。計算 Q。（然後判斷它會向哪個方向反應。）",

    // The reaction quotient, Q > try it > Additional HL > li
    "<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> / ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).": "<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> / ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).",

    // The reaction quotient, Q > try it > Additional HL > p
    "Q = 0.125, much less than K = 85, so there is a net forward reaction: more SO<sub>3</sub> forms.": "Q = 0.125，遠小於 K = 85，所以有淨正反應：生成更多 SO<sub>3</sub>。",

    // The reaction quotient, Q > common mistake > Additional HL > p
    "Do not reverse the comparison. Q &lt; K means the mixture is short of products, so it moves forward. A quick check: the reaction always moves so that Q gets closer to K.": "不要把比較顛倒。Q &lt; K 表示混合物的生成物不足，所以向正方向進行。快速檢查：反應總是向使 Q 趨近 K 的方向進行。",

    // The reaction quotient, Q > Additional HL > data-title attribute
    "Reaction quotient: quick check": "反應商：快速檢查",

    // Equilibrium calculations > Additional HL > data-toc attribute
    // Equilibrium calculations > Additional HL > h2
    "Equilibrium calculations": "平衡計算",

    // Equilibrium calculations > Additional HL > p
    "The equilibrium law lets you work out the composition of an equilibrium mixture. The tool is an <dfn data-def=\"A table with rows for Initial amounts, the Change on reaching equilibrium, and the Equilibrium amounts, used to organize an equilibrium calculation.\">ICE table</dfn>: a row of Initial amounts, a row of Changes, and a row of Equilibrium amounts, with one column per species.": "平衡定律讓你求出平衡混合物的組成。工具是 <dfn data-def=\"一個表，列出初始量（Initial）、達到平衡時的變化（Change）和平衡量（Equilibrium），用來整理平衡計算。\">ICE 表 <span class=\"en-term\">(ICE table)</span></dfn>：一行初始量、一行變化量和一行平衡量，每種物質佔一列。",

    // Equilibrium calculations > Additional HL > data-def attribute
    "A table with rows for Initial amounts, the Change on reaching equilibrium, and the Equilibrium amounts, used to organize an equilibrium calculation.": "一個表，列出初始量（Initial）、達到平衡時的變化（Change）和平衡量（Equilibrium），用來整理平衡計算。",

    // Equilibrium calculations > Additional HL > h3
    "Method in words": "方法",

    // Equilibrium calculations > Additional HL > li
    "Write the balanced equation and the K expression.": "寫出配平的方程式和 K 表達式。",

    // Equilibrium calculations > Additional HL > li
    "Fill in the initial amounts (or concentrations).": "填入初始量（或濃度）。",

    // Equilibrium calculations > Additional HL > li
    "Use the coefficients as a mole ratio to write every change in terms of one value: known from the data, or <i>x</i>.": "用係數作摩爾比，把每個變化量都用一個值表示：由數據得知的值，或 <i>x</i>。",

    // Equilibrium calculations > Additional HL > li
    "Equilibrium = initial + change, for every species.": "每種物質：平衡量 = 初始量 + 變化量。",

    // Equilibrium calculations > Additional HL > li
    "If you have amounts in mol, divide by the volume to get concentrations.": "如果得到的是以 mol 為單位的量，就除以體積得出濃度。",

    // Equilibrium calculations > Additional HL > li
    "Substitute equilibrium concentrations into K.": "把平衡濃度代入 K。",

    // Equilibrium calculations > table > Additional HL > caption
    "ICE table for <span class=\"chem\">PCl5 &lt;=&gt; PCl3 + Cl2</span> (1.50 dm<sup>3</sup>)": "<span class=\"chem\">PCl5 &lt;=&gt; PCl3 + Cl2</span> 的 ICE 表（1.50 dm<sup>3</sup>）",

    // Equilibrium calculations > table > Additional HL > th
    "PCl<sub>5</sub>": "PCl<sub>5</sub>",

    // Equilibrium calculations > table > Additional HL > th
    "PCl<sub>3</sub>": "PCl<sub>3</sub>",

    // Equilibrium calculations > table > Additional HL > th
    "Cl<sub>2</sub>": "Cl<sub>2</sub>",

    // Equilibrium calculations > table > Additional HL > th
    "I / mol": "I / mol",

    // Equilibrium calculations > table > Additional HL > th
    "C / mol": "C / mol",

    // Equilibrium calculations > table > Additional HL > th
    "E / mol": "E / mol",

    // Equilibrium calculations > table > Additional HL > th
    "E / mol dm<sup>−3</sup>": "E / mol dm<sup>−3</sup>",

    // Equilibrium calculations > Additional HL > p
    "Divide by 1.50 dm<sup>3</sup> to get the last row. Then <i>K</i> = 0.0800 × 0.0800 ÷ 0.0533 = 0.120.": "除以 1.50 dm<sup>3</sup> 得出最後一行。然後 <i>K</i> = 0.0800 × 0.0800 ÷ 0.0533 = 0.120。",

    // Equilibrium calculations > Additional HL > aria-label attribute
    "Concentration–time graph for PCl₅ ⇌ PCl₃ + Cl₂ in the worked example: PCl₅ falls from 0.133 to 0.0533 mol per dm³ while PCl₃ and Cl₂ rise together from 0 to 0.0800 mol per dm³, then all three stay constant.": "例題中 PCl₅ ⇌ PCl₃ + Cl₂ 的濃度對時間圖：PCl₅ 由 0.133 降至 0.0533 mol 每 dm³，PCl₃ 和 Cl₂ 一起由 0 升至 0.0800 mol 每 dm³，然後三者都保持不變。",

    // Equilibrium calculations > Additional HL > figure label
    "Concentration / mol dm⁻³": "濃度 / mol dm⁻³",

    // Equilibrium calculations > Additional HL > figure label
    "[PCl₅] E: 0.0533": "[PCl₅] 平衡：0.0533",

    // Equilibrium calculations > Additional HL > figure label
    "[PCl₃] = [Cl₂] E: 0.0800": "[PCl₃] = [Cl₂] 平衡：0.0800",

    // Equilibrium calculations > Additional HL > figcaption
    "The ICE table (left) and the concentration–time graph (right) show the same story. Row I is the left edge of the graph, row E is the flat part on the right, and the Change row is the distance travelled between them.": "ICE 表（左）和濃度對時間圖（右）說的是同一件事。I 行是圖左邊的起點，E 行是右邊的水平部分，變化量一行就是兩者之間走過的距離。",

    // Equilibrium calculations > worked example > Additional HL > h3
    "K from initial and equilibrium amounts": "由初始量和平衡量求 K",

    // Equilibrium calculations > worked example > Additional HL > p
    "0.200 mol of PCl<sub>5</sub> is heated in a sealed 1.50 dm<sup>3</sup> flask. At equilibrium the flask contains 0.120 mol of Cl<sub>2</sub>. <span class=\"chem\">PCl5(g) &lt;=&gt; PCl3(g) + Cl2(g)</span>. Calculate K at this temperature.": "把 0.200 mol 的 PCl<sub>5</sub> 在密封的 1.50 dm<sup>3</sup> 燒瓶中加熱。平衡時，燒瓶內有 0.120 mol 的 Cl<sub>2</sub>。<span class=\"chem\">PCl5(g) &lt;=&gt; PCl3(g) + Cl2(g)</span>。計算這溫度下的 K。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Initial row": "初始量一行",

    // Equilibrium calculations > worked example > Additional HL > p
    "Only PCl<sub>5</sub> is present at the start.": "開始時只有 PCl<sub>5</sub>。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Change row from the known value": "由已知值寫出變化量一行",

    // Equilibrium calculations > worked example > Additional HL > p
    "0.120 mol of Cl<sub>2</sub> formed. The ratio is 1 : 1 : 1.": "生成了 0.120 mol 的 Cl<sub>2</sub>。比例是 1 : 1 : 1。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Equilibrium row": "平衡量一行",

    // Equilibrium calculations > worked example > Additional HL > p
    "Initial + change.": "初始量 + 變化量。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Convert to concentrations": "換算成濃度",

    // Equilibrium calculations > worked example > Additional HL > p
    "1 mol of gas becomes 2 mol, so the volume does not cancel.": "1 mol 氣體變成 2 mol，所以體積不會約去。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Substitute into K": "代入 K",

    // Equilibrium calculations > worked example > Additional HL > p
    "Round once, at the end, to 3 significant figures.": "只在最後取整一次，取 3 位有效數字。",

    // Equilibrium calculations > common mistake > Additional HL > p
    "Two common slips: forgetting to use the mole ratio in the Change row (2<i>x</i>, not <i>x</i>, for a coefficient of 2), and putting amounts in mol straight into K. Divide by the volume unless the total moles of gas are the same on both sides, and even then it is safer to divide.": "兩個常見的失誤：變化量一行忘了用摩爾比（係數是 2 時要用 2<i>x</i>，不是 <i>x</i>），以及把以 mol 為單位的量直接代入 K。除非兩邊氣體的總摩爾數相同，否則要除以體積；即使相同，除以體積也較穩妥。",

    // Equilibrium calculations > Additional HL > h3
    "When K is very small": "K 非常小時",

    // Equilibrium calculations > Additional HL > p
    "If K is very small, the reaction hardly proceeds. The change <i>x</i> is then tiny compared with the starting concentrations of the reactants, so you can treat each reactant’s equilibrium concentration as equal to its initial concentration: <span class=\"mono\">c − <i>x</i> ≈ c</span>. This turns the problem into one you can solve with a square root. A common rule of thumb is that the approximation is safe when <i>x</i> is under about 5 % of the starting concentration. The guide only asks you to state and use the approximation, so treat the 5 % check as a sensible habit rather than a required step.": "如果 K 非常小，反應幾乎不進行。這時變化量 <i>x</i> 與反應物的起始濃度相比小得多，所以可以把每種反應物的平衡濃度當作等於它的初始濃度：<span class=\"mono\">c − <i>x</i> ≈ c</span>。這樣問題就變成可以用開平方解決。常用的經驗法則是：當 <i>x</i> 少於起始濃度的約 5 % 時，這個近似是安全的。課程指引只要求你說明並使用這個近似，所以 5 % 的檢查是個好習慣，而不是必須的步驟。",

    // Equilibrium calculations > worked example > Additional HL > h3
    "Using the small-K approximation": "使用 K 很小的近似",

    // Equilibrium calculations > worked example > Additional HL > p
    "At a certain temperature, <i>K</i> = 1.0 × 10<sup>−13</sup> for <span class=\"chem\">2HF(g) &lt;=&gt; H2(g) + F2(g)</span>. Pure HF with an initial concentration of 2.00 mol dm<sup>−3</sup> is allowed to reach equilibrium. Calculate [H<sub>2</sub>] at equilibrium.": "在某溫度下，<span class=\"chem\">2HF(g) &lt;=&gt; H2(g) + F2(g)</span> 的 <i>K</i> = 1.0 × 10<sup>−13</sup>。初始濃度為 2.00 mol dm<sup>−3</sup> 的純 HF 達到平衡。計算平衡時的 [H<sub>2</sub>]。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Set up the ICE rows with x": "用 x 寫出 ICE 各行",

    // Equilibrium calculations > worked example > Additional HL > p
    "Let [H<sub>2</sub>] = [F<sub>2</sub>] = <i>x</i>. By the ratio, 2<i>x</i> of HF reacts.": "設 [H<sub>2</sub>] = [F<sub>2</sub>] = <i>x</i>。按比例，有 2<i>x</i> 的 HF 反應了。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Make the approximation": "作出近似",

    // Equilibrium calculations > worked example > Additional HL > p
    "K is tiny, so 2<i>x</i> is negligible next to 2.00.": "K 很小，所以 2<i>x</i> 與 2.00 相比可以忽略。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Solve": "求解",

    // Equilibrium calculations > worked example > Additional HL > p
    "Substitute and take the square root.": "代入後開平方。",

    // Equilibrium calculations > worked example > Additional HL > data-title attribute
    "Check the approximation": "檢驗近似",

    // Equilibrium calculations > worked example > Additional HL > p
    "2<i>x</i> is about 1.3 × 10<sup>−6</sup>, far less than 5 % of 2.00.": "2<i>x</i> 約為 1.3 × 10<sup>−6</sup>，遠少於 2.00 的 5 %。",

    // Equilibrium calculations > worked example > Additional HL > maths line
    "approximation justified": "近似成立",

    // Equilibrium calculations > worked example > Additional HL > p
    "[H<sub>2</sub>] = 6.3 × 10<sup>−7</sup> mol dm<sup>−3</sup>": "[H<sub>2</sub>] = 6.3 × 10<sup>−7</sup> mol dm<sup>−3</sup>",

    // Equilibrium calculations > widget > Additional HL > data-title attribute
    "ICE-table solver": "ICE 表求解器",

    // Equilibrium calculations > widget > Additional HL > figcaption
    "Choose a problem type and a reaction, then change the data. The table and working update as you type. In small-K mode the check compares the approximate answer with the exact one, so you can see when the approximation starts to fail.": "選擇一種問題類型和一個反應，然後更改數據。你輸入時，表和計算過程會同步更新。在 K 很小的模式中，檢查會把近似答案與精確答案比較，讓你看到近似在甚麼時候開始失效。",

    // Equilibrium calculations > try it > Additional HL > p
    "0.400 mol of N<sub>2</sub>O<sub>4</sub> is placed in a 2.00 dm<sup>3</sup> vessel. At equilibrium there is 0.120 mol of NO<sub>2</sub>. Calculate K for <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span>.": "把 0.400 mol 的 N<sub>2</sub>O<sub>4</sub> 放進 2.00 dm<sup>3</sup> 的容器。平衡時有 0.120 mol 的 NO<sub>2</sub>。計算 <span class=\"chem\">N2O4(g) &lt;=&gt; 2NO2(g)</span> 的 K。",

    // Equilibrium calculations > try it > Additional HL > li
    "By the 1 : 2 ratio, 0.060 mol of N<sub>2</sub>O<sub>4</sub> reacted, so 0.340 mol is left.": "按 1 : 2 的比例，反應了 0.060 mol 的 N<sub>2</sub>O<sub>4</sub>，所以剩下 0.340 mol。",

    // Equilibrium calculations > try it > Additional HL > li
    "[N<sub>2</sub>O<sub>4</sub>] = 0.170 and [NO<sub>2</sub>] = 0.0600 mol dm<sup>−3</sup>. K = (0.0600)<sup>2</sup> / 0.170.": "[N<sub>2</sub>O<sub>4</sub>] = 0.170，[NO<sub>2</sub>] = 0.0600 mol dm<sup>−3</sup>。K = (0.0600)<sup>2</sup> / 0.170。",

    // Equilibrium calculations > try it > Additional HL > p
    "Using amounts instead of concentrations would give 0.0424, twice too big.": "如果用物質的量而不是濃度，會得到 0.0424，大了一倍。",

    // Equilibrium calculations > try it > Additional HL > p
    "For <span class=\"chem\">N2(g) + O2(g) &lt;=&gt; 2NO(g)</span>, <i>K</i> = 4.0 × 10<sup>−6</sup>. Starting with [N<sub>2</sub>] = 0.80 and [O<sub>2</sub>] = 0.20 mol dm<sup>−3</sup>, calculate [NO] at equilibrium.": "對於 <span class=\"chem\">N2(g) + O2(g) &lt;=&gt; 2NO(g)</span>，<i>K</i> = 4.0 × 10<sup>−6</sup>。起始時 [N<sub>2</sub>] = 0.80，[O<sub>2</sub>] = 0.20 mol dm<sup>−3</sup>，計算平衡時的 [NO]。",

    // Equilibrium calculations > try it > Additional HL > li
    "Assume [N<sub>2</sub>] and [O<sub>2</sub>] do not change noticeably.": "假設 [N<sub>2</sub>] 和 [O<sub>2</sub>] 沒有明顯改變。",

    // Equilibrium calculations > try it > Additional HL > li
    "[NO]<sup>2</sup> = 4.0 × 10<sup>−6</sup> × 0.80 × 0.20.": "[NO]<sup>2</sup> = 4.0 × 10<sup>−6</sup> × 0.80 × 0.20。",

    // Equilibrium calculations > exam tip (shown in English + translation) > Additional HL > p
    "State the approximation in words when you use it: “K is very small, so [reactant] at equilibrium ≈ [reactant] initially”. The markscheme often gives a mark for it.": "用這個近似時，要用文字說明：「K 非常小，所以平衡時的 [反應物] ≈ 初始的 [反應物]」。評分準則往往會為此給一分。",

    // Equilibrium calculations > not needed for IB > Additional HL > p
    "Quadratic equations will not be assessed. If an equilibrium problem seems to need the quadratic formula, look for a perfect square or for the small-K approximation.": "不會考一元二次方程式。如果平衡問題似乎需要用二次方程式公式，就找找有沒有完全平方，或使用 K 很小的近似。",

    // Equilibrium calculations > Additional HL > data-title attribute
    "Equilibrium calculations: quick check": "平衡計算：快速檢查",

    // The equilibrium constant and Gibbs energy > Additional HL > data-toc attribute
    "K and ΔG°": "K 和 ΔG°",

    // The equilibrium constant and Gibbs energy > Additional HL > h2
    "The equilibrium constant and Gibbs energy": "平衡常數和吉布斯自由能",

    // The equilibrium constant and Gibbs energy > Additional HL > p
    "In <a href=\"r1-4.html\">Reactivity 1.4</a> you use the standard Gibbs energy change, Δ<i>G</i>°, to judge whether a reaction is spontaneous. K and Δ<i>G</i>° are two measures of the same thing: where the position of equilibrium lies. They are linked by:": "在 <a href=\"r1-4.html\">Reactivity 1.4</a> 中，你用標準吉布斯自由能變 Δ<i>G</i>° 來判斷反應是否自發。K 和 Δ<i>G</i>° 是對同一件事的兩種量度：平衡位置在哪裏。兩者的關係是：",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > maths line
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "standard Gibbs energy change <span class=\"unit\">J mol-1</span>": "標準吉布斯自由能變 <span class=\"unit\">J mol-1</span>",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "氣體常數，8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "temperature <span class=\"unit\">K</span>": "溫度 <span class=\"unit\">K</span>",

    // The equilibrium constant and Gibbs energy > equation > Additional HL > dd
    "equilibrium constant at T": "在 T 時的平衡常數",

    // The equilibrium constant and Gibbs energy > data booklet note > Additional HL > p
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> and <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> are in the data booklet. Rearranged: ln <i>K</i> = −Δ<i>G</i>° / <i>RT</i>, so <i>K</i> = e<sup>−Δ<i>G</i>°/<i>RT</i></sup>.": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> 和 <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> 都在數據手冊中。整理後：ln <i>K</i> = −Δ<i>G</i>° / <i>RT</i>，所以 <i>K</i> = e<sup>−Δ<i>G</i>°/<i>RT</i></sup>。",

    // The equilibrium constant and Gibbs energy > table > Additional HL > caption
    "Sign of ΔG° and size of K": "ΔG° 的正負與 K 的大小",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "ln <i>K</i>": "ln <i>K</i>",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    // widget string (assets/js/widgets-r2-3.js)
    "Position": "平衡位置",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "negative": "負",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "positive": "正",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "products favoured": "偏向生成物",

    // The equilibrium constant and Gibbs energy > table > Additional HL > th
    "zero": "零",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "similar amounts of both": "兩者的量相近",

    // The equilibrium constant and Gibbs energy > table > Additional HL > td
    "reactants favoured": "偏向反應物",

    // The equilibrium constant and Gibbs energy > Additional HL > aria-label attribute
    "Graph of log base 10 of K against ΔG° at 298 K: a straight line sloping down through K equals 1 at ΔG° zero; ΔG° of minus 33.0 gives K 6.13 times 10 to the 5, ΔG° of plus 27.1 gives K 1.8 times 10 to the minus 5.": "在 298 K 時，K 的以 10 為底對數對 ΔG° 的圖：一條向下傾斜的直線，在 ΔG° 為零時通過 K 等於 1；ΔG° 為 −33.0 時 K 是 6.13 乘 10 的 5 次方，ΔG° 為 +27.1 時 K 是 1.8 乘 10 的 −5 次方。",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° / kJ mol⁻¹": "ΔG° / kJ mol⁻¹",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "log₁₀ K": "log₁₀ K",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "ΔG° negative: K > 1": "ΔG° 為負：K > 1",

    // The equilibrium constant and Gibbs energy > Additional HL > figure label
    "ΔG° positive: K < 1": "ΔG° 為正：K < 1",

    // The equilibrium constant and Gibbs energy > Additional HL > figcaption
    "At 298 K, log<sub>10</sub> <i>K</i> = −Δ<i>G</i>° / 5.70 (Δ<i>G</i>° in kJ mol<sup>−1</sup>). Every 5.7 kJ mol<sup>−1</sup> changes <i>K</i> by a factor of ten, which is why a few tens of kJ mol<sup>−1</sup> span many powers of ten. The two marked points are from the worked example and the Try it.": "在 298 K 時，log<sub>10</sub> <i>K</i> = −Δ<i>G</i>° / 5.70（Δ<i>G</i>° 的單位是 kJ mol<sup>−1</sup>）。每 5.7 kJ mol<sup>−1</sup> 使 <i>K</i> 改變十倍，所以幾十 kJ mol<sup>−1</sup> 就涵蓋很多個十的冪。圖中標出的兩點來自例題和「試一試」。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > h3
    // widget string (assets/js/widgets-r2-3.js)
    "K from ΔG°": "由 ΔG° 求 K",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "For a reaction at 298 K, Δ<i>G</i>° = −33.0 kJ mol<sup>−1</sup>. Calculate K.": "某反應在 298 K 時，Δ<i>G</i>° = −33.0 kJ mol<sup>−1</sup>。計算 K。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Convert to joules": "換算成焦耳",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "R is in J K<sup>−1</sup> mol<sup>−1</sup>, so ΔG° must be in J mol<sup>−1</sup>.": "R 的單位是 J K<sup>−1</sup> mol<sup>−1</sup>，所以 ΔG° 必須用 J mol<sup>−1</sup>。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Find ln K": "求 ln K",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "Rearrange ΔG° = −RT ln K.": "整理 ΔG° = −RT ln K。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > maths line
    "ln <i>K</i> = <span class=\"frac\"><span>−(−33 000)</span><span>8.31 × 298</span></span> = 13.326": "ln <i>K</i> = <span class=\"frac\"><span>−(−33 000)</span><span>8.31 × 298</span></span> = 13.326",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Take the exponential": "取指數",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "Use e<sup>x</sup>, not 10<sup>x</sup>: the equation uses the natural logarithm.": "用 e<sup>x</sup>，不是 10<sup>x</sup>：這條方程式用的是自然對數。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > data-title attribute
    "Round and check": "取整並檢查",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "ΔG° is negative, so K must be greater than 1. It is.": "ΔG° 是負數，所以 K 必須大於 1。結果符合。",

    // The equilibrium constant and Gibbs energy > worked example > Additional HL > p
    "<i>K</i> = 6.13 × 10<sup>5</sup>: products strongly favoured.": "<i>K</i> = 6.13 × 10<sup>5</sup>：強烈偏向生成物。",

    // The equilibrium constant and Gibbs energy > widget > Additional HL > data-title attribute
    "From ΔG° to K and back": "由 ΔG° 到 K，以及反過來",

    // The equilibrium constant and Gibbs energy > widget > Additional HL > figcaption
    "Move ΔG° and the temperature, or switch to “ΔG° from K” and type a value of K. Notice how a few tens of kJ mol<sup>−1</sup> change K by many powers of ten.": "移動 ΔG° 和溫度，或切換至「由 K 求 ΔG°」並輸入 K 的值。留意幾十 kJ mol<sup>−1</sup> 怎樣使 K 改變許多個十的冪。",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > p
    "An equilibrium has <i>K</i> = 1.8 × 10<sup>−5</sup> at 298 K. Calculate Δ<i>G</i>°, in kJ mol<sup>−1</sup>.": "某平衡在 298 K 時 <i>K</i> = 1.8 × 10<sup>−5</sup>。計算 Δ<i>G</i>°，單位為 kJ mol<sup>−1</sup>。",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > li
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>. ln(1.8 × 10<sup>−5</sup>) is negative, so expect a positive answer.": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>。ln(1.8 × 10<sup>−5</sup>) 是負數，所以預期答案是正數。",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > li
    "−8.31 × 298 × (−10.93) gives J mol<sup>−1</sup>. Divide by 1000.": "−8.31 × 298 × (−10.93) 得出的單位是 J mol<sup>−1</sup>。除以 1000。",

    // The equilibrium constant and Gibbs energy > try it > Additional HL > maths line
    "Δ<i>G</i>° = −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) = +27 055 J mol<sup>−1</sup> = +27.1 kJ mol<sup>−1</sup>": "Δ<i>G</i>° = −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) = +27 055 J mol<sup>−1</sup> = +27.1 kJ mol<sup>−1</sup>",

    // The equilibrium constant and Gibbs energy > common mistake > Additional HL > p
    "Putting ΔG° in kJ mol<sup>−1</sup> with R = 8.31 gives a K close to 1 every time, which is a factor-of-1000 error in the exponent. Use J mol<sup>−1</sup>, T in kelvin, and ln (not log).": "如果把 ΔG° 以 kJ mol<sup>−1</sup> 代入並用 R = 8.31，每次得出的 K 都接近 1，這是指數中差了 1000 倍的錯誤。要用 J mol<sup>−1</sup>，T 用開爾文，並用 ln（不是 log）。",

    // The equilibrium constant and Gibbs energy > not needed for IB > Additional HL > p
    "The equation Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i>, for mixtures that are not at equilibrium, belongs to Reactivity 1.4, not here. In this topic you only need Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>.": "對於不處於平衡的混合物，方程式 Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i> 屬於 Reactivity 1.4，不在這裏。在本課題中，你只需要 Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>。",

    // The equilibrium constant and Gibbs energy > Additional HL > data-title attribute
    "K and ΔG°: quick check": "K 和 ΔG°：快速檢查",

    // Where this topic stops > data-toc attribute
    "What is not in 2.3": "2.3 不包括的內容",

    // Where this topic stops > h2
    "Where this topic stops": "本課題到此為止",

    // Where this topic stops > p
    "Equilibrium is a big subject in university chemistry. This table shows what the IB asks for and what you can leave alone.": "平衡在大學化學中是很大的課題。下表列出 IB 要求的內容，以及你可以不理會的內容。",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "要求、屬於其他課題，或不需要",

    // Where this topic stops > table > th
    "Idea": "概念",

    // Where this topic stops > table > th
    "Status": "狀況",

    // Where this topic stops > table > th
    "Dynamic equilibrium, K expressions for homogeneous reactions, size of K, K for the reverse reaction, Le Châtelier": "動態平衡、同相反應的 K 表達式、K 的大小、逆反應的 K、勒沙特列原理",

    // Where this topic stops > table > td
    "SL and HL core (2.3.1–2.3.4)": "SL 和 HL 核心內容（2.3.1–2.3.4）",

    // Where this topic stops > table > th
    "Q, ICE-table calculations, the small-K approximation, Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>": "Q、ICE 表計算、K 很小的近似、Δ<i>G</i>° = −<i>RT</i> ln <i>K</i>",

    // Where this topic stops > table > td
    "Additional HL (2.3.5–2.3.7)": "HL 附加內容（2.3.5–2.3.7）",

    // Where this topic stops > table > th
    "K<sub>a</sub>, K<sub>b</sub>, K<sub>w</sub> and pH": "K<sub>a</sub>、K<sub>b</sub>、K<sub>w</sub> 和 pH",

    // Where this topic stops > table > td
    "Elsewhere: Reactivity 3.1": "見其他課題：Reactivity 3.1",

    // Where this topic stops > table > th
    "Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i>; Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>°": "Δ<i>G</i> = Δ<i>G</i>° + <i>RT</i> ln <i>Q</i>；Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>°",

    // Where this topic stops > table > td
    "Elsewhere: Reactivity 1.4 (HL)": "見其他課題：Reactivity 1.4（HL）",

    // Where this topic stops > table > th
    "K for heterogeneous equilibria, K<sub>p</sub> and partial pressures, K<sub>sp</sub>": "異相平衡的 K、K<sub>p</sub> 和分壓、K<sub>sp</sub>",

    // Where this topic stops > table > td
    "Not in the IB guide": "不在 IB 課程指引內",

    // Where this topic stops > table > th
    "Solving quadratic equations for equilibrium concentrations": "解一元二次方程式以求平衡濃度",

    // Where this topic stops > table > td
    "Not assessed": "不評核",

    // Where this topic stops > table > th
    "Van ’t Hoff equation; adding an inert gas at constant volume": "范特霍夫方程；在體積不變時加入惰性氣體",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "融會貫通",

    // Linking it up > p
    "These questions connect equilibrium with other parts of the course. Here are short answers.": "這些問題把平衡與課程的其他部分連起來。以下是簡短的答案。",

    // Linking it up > h3
    "How are physical equilibria such as liquid–vapour related to the particle model?": "液體與蒸氣之間等物理平衡，與粒子模型有甚麼關係？",

    // Linking it up > p
    "In a sealed container, the fastest particles at the surface of a liquid escape, and vapour particles that hit the surface are captured. When the two rates are equal the vapour pressure is constant. Structure 1.1 describes the particles; this topic adds the idea that both processes keep going.": "在密封的容器中，液體表面最快的粒子會逸出，而撞到表面的蒸氣粒子會被捕獲。當兩個速率相等時，蒸氣壓保持不變。Structure 1.1 講述粒子；本課題補充的概念是這兩個過程都不會停止。",

    // Linking it up > h3
    "Why do industrial processes often run at conditions that do not give the highest yield?": "為甚麼工業過程往往不在產率最高的條件下進行？",

    // Linking it up > p
    "Because rate matters as much as yield. Conditions that favour a high equilibrium yield, such as a low temperature for an exothermic reaction, can make the rate too slow (Reactivity 2.2). Plants choose a compromise and use a catalyst to get to equilibrium faster.": "因為速率和產率同樣重要。有利於高平衡產率的條件，例如放熱反應的低溫，可能令速率太慢（Reactivity 2.2）。工廠會選擇折衷的條件，並用催化劑更快達到平衡。",

    // Linking it up > h3
    "How are K<sub>a</sub>, K<sub>b</sub> and K<sub>w</sub> related to K?": "K<sub>a</sub>、K<sub>b</sub> 和 K<sub>w</sub> 與 K 有甚麼關係？",

    // Linking it up > p
    "They are equilibrium constants for particular reactions with water: ionization of an acid, a base, or water itself. They follow the same equilibrium law and depend only on temperature. You meet them in Reactivity 3.1.": "它們是特定的與水有關的反應的平衡常數：酸的電離、鹼的電離，或水本身的電離。它們遵循同一條平衡定律，並且只取決於溫度。你會在 Reactivity 3.1 學到它們。",

    // Linking it up > Additional HL > h3
    "Where else is the small-K approximation used?": "K 很小的近似還在哪裏用到？",

    // Linking it up > Additional HL > p
    "In weak-acid pH calculations (Reactivity 3.1, HL). A weak acid ionizes so little that its equilibrium concentration is taken as equal to its starting concentration, exactly as in this topic.": "在弱酸的 pH 計算中（Reactivity 3.1，HL）。弱酸電離的程度很小，所以它的平衡濃度可以當作等於起始濃度，和本課題中的做法完全一樣。",

    // Linking it up > Additional HL > h3
    "How are ΔG°, K and E° connected?": "ΔG°、K 和 E° 有甚麼關係？",

    // Linking it up > Additional HL > p
    "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> links Gibbs energy to the position of equilibrium. In Reactivity 3.2 (HL), Δ<i>G</i>° = −<i>nFE</i>° links it to cell potentials. So a large positive E° means a negative Δ<i>G</i>° and a large K.": "Δ<i>G</i>° = −<i>RT</i> ln <i>K</i> 把吉布斯自由能與平衡位置聯繫起來。在 Reactivity 3.2（HL）中，Δ<i>G</i>° = −<i>nFE</i>° 把它與電池電勢聯繫起來。所以 E° 是很大的正數，表示 Δ<i>G</i>° 為負數而 K 很大。",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "考試題型練習",

    // Exam-style practice > p
    "Work through the three levels in order. Questions you have not yet answered correctly come up first. In “SL core only” mode the Additional HL questions are left out.": "依次做完三個程度的題目。你尚未答對的題目會先出現。在「只看 SL 核心」模式中，HL 附加內容的題目不會出現。",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "基礎：一次一個概念",

    // Exam-style practice > data-title attribute
    "2.3 foundation": "2.3 基礎",

    // Exam-style practice > h3
    "Exam standard": "考試程度",

    // Exam-style practice > data-title attribute
    "2.3 exam standard": "2.3 考試程度",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "挑戰：衝擊 7 分",

    // Exam-style practice > data-title attribute
    "2.3 challenge": "2.3 挑戰",

    // Exam-style practice > Additional HL > h3
    "Additional HL only": "只限 HL 附加內容",

    // Exam-style practice > Additional HL > data-title attribute
    "2.3 Additional HL: Q, K calculations and ΔG°": "2.3 HL 附加內容：Q、K 的計算和 ΔG°",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≫ 1: the equilibrium mixture is mostly products. The reaction goes almost to completion.": "K ≫ 1：平衡混合物大部分是生成物。反應幾乎進行到完全。",

    // widget string (assets/js/widgets-r2-3.js)
    "K > 1: products are favoured, but a useful amount of reactants is still present.": "K > 1：以生成物為主，但仍有可觀的反應物。",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≈ 1: significant amounts of both reactants and products are present.": "K ≈ 1：反應物和生成物都有相當的量。",

    // widget string (assets/js/widgets-r2-3.js)
    "K < 1: reactants are favoured. Only some of the reactants have turned into products.": "K < 1：以反應物為主。只有一部分反應物變成了生成物。",

    // widget string (assets/js/widgets-r2-3.js)
    "K ≪ 1: the equilibrium mixture is mostly reactants. The reaction hardly happens.": "K ≪ 1：平衡混合物大部分是反應物。反應幾乎不發生。",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium constant, K": "平衡常數 K",

    // widget string (assets/js/widgets-r2-3.js)
    "Start with": "開始時有",

    // widget string (assets/js/widgets-r2-3.js)
    "only A (reactant)": "只有 A（反應物）",

    // widget string (assets/js/widgets-r2-3.js)
    "only B (product)": "只有 B（生成物）",

    // widget string (assets/js/widgets-r2-3.js)
    "Play from 0 s": "由 0 s 開始播放",

    // widget string (assets/js/widgets-r2-3.js)
    "Pause": "暫停",

    // widget string (assets/js/widgets-r2-3.js)
    "Two graphs against time for the reaction A ⇌ B. Top: the concentrations of A and B change, then level off. Bottom: the forward rate falls and the backward rate rises until they are equal.": "反應 A ⇌ B 的兩幅對時間的圖。上圖：A 和 B 的濃度改變，然後趨於穩定。下圖：正反應速率下降，逆反應速率上升，直至兩者相等。",

    // widget string (assets/js/widgets-r2-3.js)
    "Forward rate": "正反應速率",

    // widget string (assets/js/widgets-r2-3.js)
    "Backward rate": "逆反應速率",

    // widget string (assets/js/widgets-r2-3.js)
    "State": "狀態",

    // widget string (assets/js/widgets-r2-3.js)
    "At equilibrium: the forward and backward rates are equal, so [A] and [B] stay constant. Both reactions are still happening.": "平衡時：正反應和逆反應的速率相等，所以 [A] 和 [B] 保持不變。兩個反應仍在進行。",

    // widget string (assets/js/widgets-r2-3.js)
    "Not yet at equilibrium: the forward rate is bigger, so there is a net change from A to B.": "尚未達到平衡：正反應速率較大，所以淨變化是 A 變成 B。",

    // widget string (assets/js/widgets-r2-3.js)
    "Not yet at equilibrium: the backward rate is bigger, so there is a net change from B to A.": "尚未達到平衡：逆反應速率較大，所以淨變化是 B 變成 A。",

    // widget string (assets/js/widgets-r2-3.js)
    "concentration / mol dm⁻³": "濃度 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "rate / mol dm⁻³ s⁻¹": "速率 / mol dm⁻³ s⁻¹",

    // widget string (assets/js/widgets-r2-3.js)
    "time / s": "時間 / s",

    // widget string (assets/js/widgets-r2-3.js)
    "equilibrium reached": "已達平衡",

    // widget string (assets/js/widgets-r2-3.js)
    "Ammonia (Haber process)": "氨（哈伯法）",

    // widget string (assets/js/widgets-r2-3.js)
    "Sulfur trioxide (Contact process)": "三氧化硫（接觸法）",

    // widget string (assets/js/widgets-r2-3.js)
    "Hydrogen iodide": "碘化氫",

    // widget string (assets/js/widgets-r2-3.js)
    "Nitrogen dioxide and dinitrogen tetroxide": "二氧化氮和四氧化二氮",

    // widget string (assets/js/widgets-r2-3.js)
    "Oxidation of ammonia": "氨的氧化",

    // widget string (assets/js/widgets-r2-3.js)
    "Steam reforming of methane": "甲烷的蒸汽重整",

    // widget string (assets/js/widgets-r2-3.js)
    "Making an ester (all liquids, one phase)": "製造酯（全是液體，同一相）",

    // widget string (assets/js/widgets-r2-3.js)
    "Iron(III) thiocyanate (aqueous)": "硫氰酸鐵(III)（水溶液）",

    // widget string (assets/js/widgets-r2-3.js)
    "Reaction": "反應",

    // widget string (assets/js/widgets-r2-3.js)
    "Direction": "方向",

    // widget string (assets/js/widgets-r2-3.js)
    "as written": "按原樣",

    // widget string (assets/js/widgets-r2-3.js)
    "reversed": "反轉",

    // widget string (assets/js/widgets-r2-3.js)
    "Multiply the equation by": "把方程式乘以",

    // widget string (assets/js/widgets-r2-3.js)
    "log₁₀ of K for the equation as first written": "按最初寫法的方程式的 K 的 log₁₀",

    // widget string (assets/js/widgets-r2-3.js)
    "K as first written": "按最初寫法的 K",

    // widget string (assets/js/widgets-r2-3.js)
    "Relationship": "關係",

    // widget string (assets/js/widgets-r2-3.js)
    "K for your equation": "你的方程式的 K",

    // widget string (assets/js/widgets-r2-3.js)
    "Extent": "程度",

    // widget string (assets/js/widgets-r2-3.js)
    "Products go on top: {list}.": "生成物在上：{list}。",

    // widget string (assets/js/widgets-r2-3.js)
    "Reactants go underneath: {list}.": "反應物在下：{list}。",

    // widget string (assets/js/widgets-r2-3.js)
    "Each coefficient in the equation becomes a power. A coefficient of 1 is not written.": "方程式中的每個係數成為指數。係數是 1 時不寫出來。",

    // widget string (assets/js/widgets-r2-3.js)
    "Square brackets mean the concentration at equilibrium, in mol dm<sup>−3</sup>.": "方括號代表平衡時的濃度，單位是 mol dm<sup>−3</sup>。",

    // widget string (assets/js/widgets-r2-3.js)
    "Water is a product here, not the solvent, so [H<sub>2</sub>O] is part of the expression.": "這裏水是生成物，不是溶劑，所以 [H<sub>2</sub>O] 是表達式的一部分。",

    // widget string (assets/js/widgets-r2-3.js)
    "Water is the solvent and does not appear in the equation, so it is not in the expression.": "水是溶劑，不出現在方程式中，所以不在表達式內。",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = K (the same equation)": "K′ = K（同一方程式）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / K (reversed)": "K′ = 1 / K（反轉）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = K² (doubled)": "K′ = K²（加倍）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / K² (reversed and doubled)": "K′ = 1 / K²（反轉並加倍）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = √K (halved)": "K′ = √K（減半）",

    // widget string (assets/js/widgets-r2-3.js)
    "K′ = 1 / √K (reversed and halved)": "K′ = 1 / √K（反轉並減半）",

    // widget string (assets/js/widgets-r2-3.js)
    "N₂ + 3H₂ ⇌ 2NH₃ (Haber process)": "N₂ + 3H₂ ⇌ 2NH₃（哈伯法）",

    // widget string (assets/js/widgets-r2-3.js)
    "2NO₂ ⇌ N₂O₄ (brown and colourless gases)": "2NO₂ ⇌ N₂O₄（褐色和無色氣體）",

    // widget string (assets/js/widgets-r2-3.js)
    "H₂ + I₂ ⇌ 2HI (equal gas moles)": "H₂ + I₂ ⇌ 2HI（氣體摩爾數相等）",

    // widget string (assets/js/widgets-r2-3.js)
    "Cobalt(II) chloride complexes (pink and blue, in solution)": "氯化鈷(II)配離子（粉紅色和藍色，在溶液中）",

    // widget string (assets/js/widgets-r2-3.js)
    "System at equilibrium": "處於平衡的系統",

    // widget string (assets/js/widgets-r2-3.js)
    "Changes you can make": "你可以作的改變",

    // widget string (assets/js/widgets-r2-3.js)
    "Concentration against time. Each change you make is marked by a numbered dashed line; the lines show how the concentrations respond.": "濃度對時間。你作的每項改變都用帶編號的虛線標示；各線顯示濃度怎樣回應。",

    // widget string (assets/js/widgets-r2-3.js)
    "Shift of position": "平衡位置的移動",

    // widget string (assets/js/widgets-r2-3.js)
    "Why": "原因",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium concentrations / mol dm⁻³": "平衡濃度 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "What you would see": "你會看到的現象",

    // widget string (assets/js/widgets-r2-3.js)
    "forward reaction endothermic": "正反應吸熱",

    // widget string (assets/js/widgets-r2-3.js)
    "The system is at equilibrium. Choose a change.": "系統處於平衡。請選擇一項改變。",

    // widget string (assets/js/widgets-r2-3.js)
    "at {T} K": "在 {T} K",

    // widget string (assets/js/widgets-r2-3.js)
    "Paler: less brown NO₂ is present.": "較淡：NO₂ 較少，所以褐色變淡。",

    // widget string (assets/js/widgets-r2-3.js)
    "Darker brown: more NO₂ is present.": "褐色變深：NO₂ 較多。",

    // widget string (assets/js/widgets-r2-3.js)
    "Brown: NO₂ is brown, N₂O₄ is colourless.": "褐色：NO₂ 是褐色，N₂O₄ 是無色。",

    // widget string (assets/js/widgets-r2-3.js)
    "More blue: more [CoCl₄]²⁻ is present.": "更藍：[CoCl₄]²⁻ 較多。",

    // widget string (assets/js/widgets-r2-3.js)
    "More pink: more [Co(H₂O)₆]²⁺ is present.": "更粉紅：[Co(H₂O)₆]²⁺ 較多。",

    // widget string (assets/js/widgets-r2-3.js)
    "Violet: a mixture of pink [Co(H₂O)₆]²⁺ and blue [CoCl₄]²⁻.": "紫色：粉紅色的 [Co(H₂O)₆]²⁺ 和藍色的 [CoCl₄]²⁻ 的混合物。",

    // widget string (assets/js/widgets-r2-3.js)
    "All three gases are colourless, so you would see no change.": "三種氣體都是無色，所以你看不到變化。",

    // widget string (assets/js/widgets-r2-3.js)
    "Add {f}": "加入 {f}",

    // widget string (assets/js/widgets-r2-3.js)
    "Remove some {f}": "移走部分 {f}",

    // widget string (assets/js/widgets-r2-3.js)
    "Add {ag} (removes {cl})": "加入 {ag}（除去 {cl}）",

    // widget string (assets/js/widgets-r2-3.js)
    "Decrease pressure": "減少壓力",

    // widget string (assets/js/widgets-r2-3.js)
    "Heat": "加熱",

    // widget string (assets/js/widgets-r2-3.js)
    "Cool": "冷卻",

    // widget string (assets/js/widgets-r2-3.js)
    "Reset": "重設",

    // widget string (assets/js/widgets-r2-3.js)
    "More {f} added": "已加入更多 {f}",

    // widget string (assets/js/widgets-r2-3.js)
    "Some {f} removed": "已移走部分 {f}",

    // widget string (assets/js/widgets-r2-3.js)
    "{ag} added: it removes {cl} as a white precipitate of AgCl": "已加入 {ag}：它把 {cl} 以 AgCl 白色沉澱除去",

    // widget string (assets/js/widgets-r2-3.js)
    "Pressure doubled by halving the volume": "體積減半，壓力加倍",

    // widget string (assets/js/widgets-r2-3.js)
    "Pressure halved by doubling the volume": "體積加倍，壓力減半",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature raised to {T} K": "溫度升至 {T} K",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature lowered to {T} K": "溫度降至 {T} K",

    // widget string (assets/js/widgets-r2-3.js)
    "Catalyst present": "有催化劑",

    // widget string (assets/js/widgets-r2-3.js)
    "Adding a reactant: the system uses up some of it by making more products, so the position shifts to the right. K does not change.": "加入反應物：系統生成更多生成物，用掉部分反應物，所以平衡位置向右移。K 不變。",

    // widget string (assets/js/widgets-r2-3.js)
    "Removing a product: the system makes more of it to replace some of what was removed, so the position shifts to the right. K does not change.": "移走生成物：系統生成更多生成物，補回部分被移走的量，所以平衡位置向右移。K 不變。",

    // widget string (assets/js/widgets-r2-3.js)
    "Removing a reactant: the system makes more of it by turning products back into reactants, so the position shifts to the left. K does not change.": "移走反應物：系統把生成物變回反應物，生成更多反應物，所以平衡位置向左移。K 不變。",

    // widget string (assets/js/widgets-r2-3.js)
    "There are {n} mol of gas on each side, so neither direction changes the pressure. The position does not move and K does not change. (All concentrations still change because the volume changed.)": "兩邊都有 {n} mol 氣體，所以兩個方向都不會改變壓力。平衡位置不移動，K 不變。（所有濃度仍然改變，因為體積改變了。）",

    // widget string (assets/js/widgets-r2-3.js)
    "Higher pressure favours the side with fewer gas molecules ({a} mol on the left, {b} mol on the right), because moving that way lowers the pressure. K does not change.": "高壓有利於氣體分子較少的一邊（左邊 {a} mol，右邊 {b} mol），因為向那個方向移動會降低壓力。K 不變。",

    // widget string (assets/js/widgets-r2-3.js)
    "Lower pressure favours the side with more gas molecules ({a} mol on the left, {b} mol on the right), because moving that way raises the pressure. K does not change.": "低壓有利於氣體分子較多的一邊（左邊 {a} mol，右邊 {b} mol），因為向那個方向移動會提高壓力。K 不變。",

    // widget string (assets/js/widgets-r2-3.js)
    "Raising the temperature favours the endothermic direction, which absorbs heat. Here that is the backward reaction, so the position shifts left and K decreases.": "升高溫度有利於吸熱方向，因為它吸收熱。這裏吸熱的是逆反應，所以平衡位置向左移，K 減小。",

    // widget string (assets/js/widgets-r2-3.js)
    "Raising the temperature favours the endothermic direction, which absorbs heat. Here that is the forward reaction, so the position shifts right and K increases.": "升高溫度有利於吸熱方向，因為它吸收熱。這裏吸熱的是正反應，所以平衡位置向右移，K 增大。",

    // widget string (assets/js/widgets-r2-3.js)
    "Lowering the temperature favours the exothermic direction, which releases heat. Here that is the forward reaction, so the position shifts right and K increases.": "降低溫度有利於放熱方向，因為它釋出熱。這裏放熱的是正反應，所以平衡位置向右移，K 增大。",

    // widget string (assets/js/widgets-r2-3.js)
    "Lowering the temperature favours the exothermic direction, which releases heat. Here that is the backward reaction, so the position shifts left and K decreases.": "降低溫度有利於放熱方向，因為它釋出熱。這裏放熱的是逆反應，所以平衡位置向左移，K 減小。",

    // widget string (assets/js/widgets-r2-3.js)
    "A catalyst speeds up the forward and backward reactions by the same factor. The system is already at equilibrium, so nothing changes. After your next change, equilibrium is reached sooner.": "催化劑使正反應和逆反應加快相同的倍數。系統已處於平衡，所以沒有任何變化。你作下一項改變後，平衡會較早達到。",

    // widget string (assets/js/widgets-r2-3.js)
    "To the right (towards products). Net forward reaction until Q = K again.": "向右（移向生成物）。淨正反應，直至 Q 再次等於 K。",

    // widget string (assets/js/widgets-r2-3.js)
    "To the left (towards reactants). Net backward reaction until Q = K again.": "向左（移向反應物）。淨逆反應，直至 Q 再次等於 K。",

    // widget string (assets/js/widgets-r2-3.js)
    "No shift: the mixture is still at equilibrium.": "不移動：混合物仍處於平衡。",

    // widget string (assets/js/widgets-r2-3.js)
    "{K} (unchanged)": "{K}（不變）",

    // widget string (assets/js/widgets-r2-3.js)
    "{a} → {b} at {T} K": "在 {T} K 時由 {a} → {b}",

    // widget string (assets/js/widgets-r2-3.js)
    "time →": "時間 →",

    // widget string (assets/js/widgets-r2-3.js)
    "H₂ + I₂ ⇌ 2HI, K = 50.0": "H₂ + I₂ ⇌ 2HI，K = 50.0",

    // widget string (assets/js/widgets-r2-3.js)
    "2SO₂ + O₂ ⇌ 2SO₃, K = 85": "2SO₂ + O₂ ⇌ 2SO₃，K = 85",

    // widget string (assets/js/widgets-r2-3.js)
    "N₂O₄ ⇌ 2NO₂, K = 4.6 × 10⁻³": "N₂O₄ ⇌ 2NO₂，K = 4.6 × 10⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "A scale of values on a powers-of-ten axis, with K marked above the line and Q marked below it. An arrow shows which way Q must move to reach K.": "十的冪標度上的一組數值，K 標在線的上方，Q 標在線的下方。箭嘴顯示 Q 要向哪個方向才能到達 K。",

    // widget string (assets/js/widgets-r2-3.js)
    "Net reaction": "淨反應",

    // widget string (assets/js/widgets-r2-3.js)
    "[{f}] / mol dm⁻³": "[{f}] / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "Q uses the concentrations right now, which need not be equilibrium values. K is fixed at this temperature.": "Q 用的是現在的濃度，不一定是平衡值。K 在這溫度下是固定的。",

    // widget string (assets/js/widgets-r2-3.js)
    "The mixture is at (or very close to) equilibrium. No net change.": "混合物處於（或非常接近）平衡。沒有淨變化。",

    // widget string (assets/js/widgets-r2-3.js)
    "Net forward reaction: products form and reactants are used up, so Q rises until it equals K.": "淨正反應：生成物生成，反應物被用掉，所以 Q 上升，直至等於 K。",

    // widget string (assets/js/widgets-r2-3.js)
    "Net backward reaction: reactants re-form and products are used up, so Q falls until it equals K.": "淨逆反應：反應物重新生成，生成物被用掉，所以 Q 下降，直至等於 K。",

    // widget string (assets/js/widgets-r2-3.js)
    "Q rises: net forward": "Q 上升：淨正反應",

    // widget string (assets/js/widgets-r2-3.js)
    "Q falls: net backward": "Q 下降：淨逆反應",

    // widget string (assets/js/widgets-r2-3.js)
    "Problem type": "問題類型",

    // widget string (assets/js/widgets-r2-3.js)
    "Find K from equilibrium data": "由平衡數據求 K",

    // widget string (assets/js/widgets-r2-3.js)
    "Small K: find equilibrium concentrations": "K 很小：求平衡濃度",

    // widget string (assets/js/widgets-r2-3.js)
    "Result": "結果",

    // widget string (assets/js/widgets-r2-3.js)
    "Check": "檢查",

    // widget string (assets/js/widgets-r2-3.js)
    "Volume / dm³": "體積 / dm³",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial {f} / mol": "初始 {f} / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium {f} / mol": "平衡 {f} / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "K": "K",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial [{f}] / mol dm⁻³": "初始 [{f}] / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "ICE table": "ICE 表",

    // widget string (assets/js/widgets-r2-3.js)
    "Type a volume greater than zero.": "請輸入大於零的體積。",

    // widget string (assets/js/widgets-r2-3.js)
    "Type every amount as a number of moles, zero or more.": "請把每個量輸入為物質的量（mol），零或更大。",

    // widget string (assets/js/widgets-r2-3.js)
    "With these numbers some amount at equilibrium would be zero or negative. Check the data: the known amount cannot be bigger than the reactants allow.": "用這些數字，平衡時某個量會是零或負數。請檢查數據：已知的量不能多於反應物所容許的。",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial / mol": "初始 / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Change / mol": "變化 / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium / mol": "平衡 / mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Equilibrium / mol dm⁻³": "平衡 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "change in {f} = {a} − {b} = {c} mol": "{f} 的變化 = {a} − {b} = {c} mol",

    // widget string (assets/js/widgets-r2-3.js)
    "Use the coefficients to get every other change from this one. Then divide each equilibrium amount by the volume, {V} dm<sup>3</sup>.": "用係數由這一個變化量求出其他每個變化量。然後把每個平衡量除以體積 {V} dm<sup>3</sup>。",

    // widget string (assets/js/widgets-r2-3.js)
    "Here the total number of moles is the same on both sides, so the volume cancels: you would get the same K from the amounts in mol. Do not rely on this for other reactions.": "這裏兩邊的總摩爾數相同，所以體積會約去：用 mol 為單位的量也會得出相同的 K。其他反應不要依賴這一點。",

    // widget string (assets/js/widgets-r2-3.js)
    "The volume cancels for this reaction.": "這個反應的體積會約去。",

    // widget string (assets/js/widgets-r2-3.js)
    "The volume does not cancel: you must use concentrations, not amounts.": "體積不會約去：你必須用濃度，不能用物質的量。",

    // widget string (assets/js/widgets-r2-3.js)
    "Type K as a positive number, for example 4.0e-6.": "請把 K 輸入為正數，例如 4.0e-6。",

    // widget string (assets/js/widgets-r2-3.js)
    "Type each initial concentration as a number greater than zero.": "請把每個初始濃度輸入為大於零的數。",

    // widget string (assets/js/widgets-r2-3.js)
    "Initial / mol dm⁻³": "初始 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "Change / mol dm⁻³": "變化 / mol dm⁻³",

    // widget string (assets/js/widgets-r2-3.js)
    "K is very small, so very little reacts: <i>x</i> is tiny compared with the initial concentrations. Assume each reactant concentration at equilibrium equals its initial value.": "K 非常小，所以只有極少量反應：<i>x</i> 與初始濃度相比小得多。假設每種反應物在平衡時的濃度等於其初始值。",

    // widget string (assets/js/widgets-r2-3.js)
    "Check: the reactants lose at most {p} % of their starting value, so the approximation is {v}. (Solving without the approximation gives <i>x</i> = {e}.)": "檢查：反應物最多只損失起始值的 {p} %，所以近似{v}。（不用近似而求解，得出 <i>x</i> = {e}。）",

    // widget string (assets/js/widgets-r2-3.js)
    "justified": "成立",

    // widget string (assets/js/widgets-r2-3.js)
    "NOT justified": "不成立",

    // widget string (assets/js/widgets-r2-3.js)
    "Less than 5 % of the reactant is used up, so the approximation holds.": "用掉的反應物少於 5 %，所以近似成立。",

    // widget string (assets/js/widgets-r2-3.js)
    "More than 5 % of the reactant is used up, so the approximation is not safe here.": "用掉的反應物多於 5 %，所以這裏的近似並不安全。",

    // widget string (assets/js/widgets-r2-3.js)
    "Calculate": "計算",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° from K": "由 K 求 ΔG°",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG°": "ΔG°",

    // widget string (assets/js/widgets-r2-3.js)
    "Temperature": "溫度",

    // widget string (assets/js/widgets-r2-3.js)
    "Graph of K on a powers-of-ten scale against ΔG° at the chosen temperature. K is 1 where ΔG° is zero; negative ΔG° gives K greater than 1.": "K 在十的冪標度上對 ΔG° 的圖，溫度為所選的溫度。ΔG° 為零時 K 是 1；ΔG° 為負時 K 大於 1。",

    // widget string (assets/js/widgets-r2-3.js)
    "Type K as a positive number, for example 1.8e-5.": "請把 K 輸入為正數，例如 1.8e-5。",

    // widget string (assets/js/widgets-r2-3.js)
    "R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> is in joules, so ΔG° must be in J mol<sup>−1</sup>. T is in kelvin. “ln” is the natural logarithm, not log<sub>10</sub>.": "R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> 以焦耳為單位，所以 ΔG° 必須用 J mol<sup>−1</sup>。T 用開爾文。「ln」是自然對數，不是 log<sub>10</sub>。",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° ≈ 0 and K ≈ 1: similar amounts of reactants and products.": "ΔG° ≈ 0 而 K ≈ 1：反應物和生成物的量相近。",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° < 0 and K > 1: products are favoured at equilibrium.": "ΔG° < 0 而 K > 1：平衡時偏向生成物。",

    // widget string (assets/js/widgets-r2-3.js)
    "ΔG° > 0 and K < 1: reactants are favoured at equilibrium.": "ΔG° > 0 而 K < 1：平衡時偏向反應物。",

    // widget string (assets/js/widgets-r2-3.js)
    "K (powers-of-ten scale)": "K（十的冪標度）",

    // widget string (assets/js/widgets-r2-3.js)
    "K = 1": "K = 1",

  }
});
