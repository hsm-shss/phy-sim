window.DSE_P1A_DATA = window.DSE_P1A_DATA || {};
window.DSE_P1A_DATA["2024"] = {
  year: 2024,
  paperTitle: "2024 HKDSE 物理 — 卷一甲部（多項選擇題）",
  officialKeyVerified: true,
  summaryNote: "共 33 題多項選擇題（第 1–33 題），全卷答案已核對考評局官方答案，涵蓋五大必修課題（熱和氣體 3 題、力和運動 10 題、波動 9 題、電和磁 9 題、放射現象和核能 2 題），其中 9 題屬延展課程（*）。",
  questions: [
    {
      num: 1,
      title: "等質量物質的加熱曲線：比熱容量、熔點與熔解比潛熱比較",
      topic: "heat",
      subtopic: "加熱曲線與物態變化",
      extended: false,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 A1", expr: "E = mc\\Delta T", must: false },
        { code: "DSE 表 A2", expr: "E = l_f \\Delta m", must: false }
      ],
      steps: [
        "在「溫度對能量傳遞（\\(T\\text{-}E\\)）」線圖中，單一物態升溫段的斜率由 \\(E = mc\\Delta T\\) 決定：\\[\\text{斜率} = \\frac{\\Delta T}{\\Delta E} = \\frac{1}{mc}\\] 由於物質 \\(P\\) 與 \\(Q\\) 質量 \\(m\\) 相同，故斜率愈小（愈平緩），比熱容量 \\(c\\) 愈大。",
        "由初始固態段（從 \\(T_1\\) 開始上升的斜線）可見，\\(P\\) 的斜率明顯小於 \\(Q\\)，因此固體 \\(P\\) 的比熱容量大於固體 \\(Q\\)（\\(c_P \\gt c_Q\\)）。",
        "觀察兩者的水平平台（熔解過程）：\\(P\\) 的水平線位於 \\(T_2\\) 以下，而 \\(Q\\) 的水平線位於 \\(T_2\\) 以上，故 \\(P\\) 的熔點較 \\(Q\\) 低。",
        "水平平台的橫向闊度代表熔解所需能量 \\(\\Delta E = m l_f\\)。圖中 \\(P\\) 的水平段明顯較 \\(Q\\) 長，因兩者質量相同，故 \\(l_{f,P} \\gt l_{f,Q}\\)。",
        "在溫度 \\(T_2\\) 時，\\(P\\) 已完成熔解但尚未出現第二次水平段（沸騰），故處於液態；而 \\(Q\\) 仍未到達熔點，故處於固態。"
      ],
      options: {
        A: "錯誤。\\(P\\) 的熔解水平線高度低於 \\(Q\\)，代表 \\(P\\) 的熔點較低而非較高。",
        B: "錯誤。\\(P\\) 的熔解水平段闊度大於 \\(Q\\)，等質量下吸收的潛熱較多，故 \\(P\\) 的熔解比潛熱較大。",
        C: "正確。於初始固態段中，\\(P\\) 的 \\(T\\text{-}E\\) 斜率 \\(\\frac{1}{mc}\\) 較平緩，故固體 \\(P\\) 的比熱容量大於固體 \\(Q\\)。",
        D: "錯誤。\\(P\\) 只經歷過一次物態變化（固態變液態），於溫度 \\(T_2\\) 時應為液態而非氣態（雖然 \\(Q\\) 確為固態）。"
      },
      tip: "讀懂 \\(T\\text{-}E\\) 加熱曲線只需記住三點：斜線斜率 \\(= \\frac{1}{mc}\\)（越斜 \\(c\\) 越小）、水平線高度 \\(=\\) 熔點／沸點、水平線長度 \\(= ml\\)（越長 \\(l\\) 越大）。",
      svg: {
        caption: "原創分析圖：等質量物質 P、Q 的 T-E 加熱曲線斜率、熔點與熔解潛熱比較",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-ink)\"/></marker></defs><line x1=\"46\" y1=\"184\" x2=\"244\" y2=\"184\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\" marker-end=\"url(#y24q1-arr)\"/><line x1=\"46\" y1=\"184\" x2=\"46\" y2=\"16\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\" marker-end=\"url(#y24q1-arr)\"/><text x=\"38\" y=\"22\" font-size=\"11\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-ink)\">T</text><text x=\"238\" y=\"199\" font-size=\"11\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-ink)\">能量傳遞 E</text><line x1=\"42\" y1=\"156\" x2=\"50\" y2=\"156\" stroke=\"var(--svg-ink)\" stroke-width=\"1.4\"/><text x=\"38\" y=\"160\" font-size=\"10.5\" text-anchor=\"end\" fill=\"var(--svg-ink)\">T₁</text><line x1=\"42\" y1=\"104\" x2=\"220\" y2=\"104\" stroke=\"var(--svg-amber)\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><text x=\"38\" y=\"108\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-amber)\">T₂</text><polyline points=\"46,156 98,124 176,124 218,34\" fill=\"none\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\"/><text x=\"82\" y=\"148\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">P (實線)</text><polyline points=\"46,156 94,82 138,82 224,42\" fill=\"none\" stroke=\"var(--svg-red)\" stroke-width=\"2.2\" stroke-dasharray=\"5,4\"/><text x=\"80\" y=\"76\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">Q (虛線)</text><line x1=\"98\" y1=\"132\" x2=\"176\" y2=\"132\" stroke=\"var(--svg-blue)\" stroke-width=\"1.2\"/><text x=\"137\" y=\"145\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">m l_f(P) 較長</text><line x1=\"94\" y1=\"74\" x2=\"138\" y2=\"74\" stroke=\"var(--svg-red)\" stroke-width=\"1.2\"/><text x=\"116\" y=\"68\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-red)\">m l_f(Q)</text><rect x=\"256\" y=\"20\" width=\"154\" height=\"168\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"333\" y=\"40\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">線圖關鍵判讀</text><text x=\"266\" y=\"63\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-blue)\">1. 固態斜率 = 1/(mc)</text><text x=\"272\" y=\"79\" font-size=\"10\" fill=\"var(--svg-ink)\">P 較平緩 ⇒ c_P &gt; c_Q</text><text x=\"266\" y=\"103\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-red)\">2. 熔點（平台高度）</text><text x=\"272\" y=\"119\" font-size=\"10\" fill=\"var(--svg-ink)\">P 平台較低 ⇒ 熔點較低</text><text x=\"266\" y=\"143\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">3. 溫度 T₂ 時物態</text><text x=\"272\" y=\"159\" font-size=\"10\" fill=\"var(--svg-ink)\">P：液態（已熔未沸）</text><text x=\"272\" y=\"174\" font-size=\"10\" fill=\"var(--svg-ink)\">Q：固態（未達熔點）</text></svg>"
      },
      sim: {
        path: "../Latent_heat.html",
        title: "物態變化與潛熱模擬",
        hint: "比較加熱曲線斜率與水平平台寬度如何反映比熱容量及比潛熱。"
      }
    },
    {
      num: 2,
      title: "溫水與大量零度冰混合的熱平衡最終溫度",
      topic: "heat",
      subtopic: "熱交換與熔解潛熱",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "DSE 表 A1", expr: "E = mc\\Delta T", must: false },
        { code: "DSE 表 A2", expr: "E = l_f \\Delta m", must: false }
      ],
      steps: [
        "涉及冰與水混合時，切忌直接假設冰會完全熔化，必須先比較「熱水冷卻至 \\(0\\,{}^\\circ\\text{C}\\) 最多可放出的能量」與「全部冰熔化所需的潛熱」。",
        "\\(0.5\\text{ kg}\\) 處於 \\(50\\,{}^\\circ\\text{C}\\) 的水冷卻至 \\(0\\,{}^\\circ\\text{C}\\) 放出的最大熱量：\\[Q_{\\text{放}} = m_w c_w \\Delta T = 0.5 \\times 4200 \\times (50 - 0) = 1.05 \\times 10^5\\text{ J}\\]",
        "\\(2.0\\text{ kg}\\) 處於 \\(0\\,{}^\\circ\\text{C}\\) 的冰完全熔化為 \\(0\\,{}^\\circ\\text{C}\\) 水所需的熱量：\\[Q_{\\text{熔}} = m_i l_f = 2.0 \\times 3.34 \\times 10^5 = 6.68 \\times 10^5\\text{ J}\\]",
        "由於 \\(Q_{\\text{放}} \\lt Q_{\\text{熔}}\\)，放出的能量只夠熔化部分冰塊（約 \\(\\frac{1.05 \\times 10^5}{3.34 \\times 10^5} \\approx 0.314\\text{ kg}\\)），最終仍剩餘大量未熔化的冰與水共存，故熱平衡溫度必定為 \\(0\\,{}^\\circ\\text{C}\\)。"
      ],
      options: {
        A: "極常見陷阱：盲目假設全部冰都熔化並套用 \\(0.5(4200)(50-T) = 2.0(3.34\\times 10^5) + 2.0(4200)(T-0)\\)，硬解出不符物理現實的負溫度 \\(-53.6\\,{}^\\circ\\text{C} \\approx -54\\,{}^\\circ\\text{C}\\)。",
        B: "正確。溫水降溫至 \\(0\\,{}^\\circ\\text{C}\\) 釋放的熱能遠不足以熔化全部 \\(2.0\\text{ kg}\\) 的冰，最終呈冰水共存狀態，溫度維持於 \\(0\\,{}^\\circ\\text{C}\\)。",
        C: "常見錯誤：完全忽略冰的熔解潛熱，只計算兩團水混合：\\(T = \\frac{0.5\\times 50 + 2.0\\times 0}{0.5 + 2.0} = 10\\,{}^\\circ\\text{C}\\)。",
        D: "錯誤。直接把初溫取算術平均值 \\(\\frac{50+0}{2} = 25\\,{}^\\circ\\text{C}\\)，同時忽略了質量差異與熔解潛熱。"
      },
      tip: "遇到「冰＋溫水」求最終溫度題，永遠先做「能量門檻檢查」：比較 \\(m_w c_w T_w\\) 與 \\(m_i l_f\\)。若前者較小，答案立即是 \\(0\\,{}^\\circ\\text{C}\\)，絕不可盲目代入方程解出負數！",
      svg: null,
      sim: {
        path: "../sims/water-states.html",
        title: "水的物態變化與潛熱模擬",
        hint: "體驗冰在熔化階段持續吸熱但溫度維持在 0 °C 的現象。"
      }
    },
    {
      num: 3,
      title: "超高真空內室溫空氣分子數目的數量級估算",
      topic: "heat",
      subtopic: "理想氣體方程與數量級估算",
      extended: true,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "DSE 表 A3", expr: "pV = nRT", must: false },
        { code: "必背公式", expr: "N = n N_A", must: true }
      ],
      steps: [
        "先把所有物理量換算為標準國際單位（SI）：壓強 \\(p \\approx 10^{-8}\\text{ Pa}\\)，體積 \\(V = 1\\text{ cm}^3 = (10^{-2}\\text{ m})^3 = 10^{-6}\\text{ m}^3\\)，室溫 \\(T \\approx 300\\text{ K}\\)（取 \\(293\\text{–}300\\text{ K}\\) 結果數量級相同）。",
        "結合理想氣體方程 \\(pV = nRT\\) 與分子數目 \\(N = n N_A\\)，可得：\\[N = \\frac{p V N_A}{R T}\\]",
        "代入考評局常數 \\(N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}\\)、\\(R = 8.31\\text{ J mol}^{-1}\\text{ K}^{-1}\\)：\\[N = \\frac{10^{-8} \\times 10^{-6} \\times 6.02 \\times 10^{23}}{8.31 \\times 300} \\approx \\frac{6.02 \\times 10^{9}}{2493} \\approx 2.4 \\times 10^6\\]",
        "由於 \\(2.4 \\times 10^6\\) 最接近 \\(10^6\\)（因 \\(2.4 \\lt \\sqrt{10} \\approx 3.16\\)），故分子數目的數量級為 \\(10^6\\)。"
      ],
      options: {
        A: "錯誤。指數估算偏小了兩個數量級。",
        B: "正確。計算得 \\(N \\approx 2.4 \\times 10^6\\)，數量級為 \\(10^6\\)。",
        C: "常見陷阱：將體積 \\(1\\text{ cm}^3\\) 誤換成 \\(10^{-4}\\text{ m}^3\\)（混淆面積與體積進率），令結果偏大 \\(10^2\\) 倍變成 \\(10^8\\)。",
        D: "極常見陷阱：忘記將 \\(1\\text{ cm}^3\\) 換算為 \\(\\text{m}^3\\) 而直接代入 \\(V = 1\\)，計得 \\(2.4 \\times 10^{12}\\)。"
      },
      tip: "理想氣體計算的兩大失分陷阱：體積必須用 \\(\\text{m}^3\\)（\\(1\\text{ cm}^3 = 10^{-6}\\text{ m}^3\\)）以及溫度必須用開氏溫標 \\(\\text{K}\\)（室溫約 \\(300\\text{ K}\\)，不可代 \\(25\\)）。",
      svg: null,
      sim: {
        path: "../sims/ideal-gas.html",
        title: "理想氣體方程模擬",
        hint: "改變容器體積、壓強與溫度，觀察分子數目與氣體狀態之間的關係。"
      }
    },
    {
      num: 4,
      title: "速度—時間（v-t）線圖下的面積物理意義",
      topic: "mechanics",
      subtopic: "運動線圖",
      extended: false,
      difficulty: 1,
      ans: "D",
      formulas: [
        { code: "運動線圖", expr: "s = \\text{（}v\\text{-}t\\text{ 線圖下面積）}", must: true }
      ],
      steps: [
        "在速度—時間（\\(v\\text{-}t\\)）線圖中，縱軸為速度 \\(v\\)（單位 \\(\\text{m s}^{-1}\\)），橫軸為時間 \\(t\\)（單位 \\(\\text{s}\\)）。",
        "將微小時間間隔 \\(\\Delta t\\) 內的面積 \\(v \\cdot \\Delta t\\) 累加，所得總面積（即陰影部分）的單位為 \\(\\text{m s}^{-1} \\times \\text{s} = \\text{m}\\)，代表物體於該段時間內的總位移 \\(s\\)。"
      ],
      options: {
        A: "錯誤。加速度由 \\(v\\text{-}t\\) 線圖的斜率（\\(\\frac{\\Delta v}{\\Delta t}\\)）表示，而非面積。",
        B: "錯誤。速度的改變是加速度—時間（\\(a\\text{-}t\\)）線圖下的面積，或是 \\(v\\text{-}t\\) 圖中兩點縱座標之差。",
        C: "錯誤。動量 \\(p = mv\\) 與質量有關，而動量改變則是力—時間（\\(F\\text{-}t\\)）線圖下的面積。",
        D: "正確。\\(v\\text{-}t\\) 線圖與時間軸之間的陰影面積代表物體的位移。"
      },
      tip: "快速辨別任何線圖面積意義的方法是「量綱相乘法」：縱軸單位乘橫軸單位，\\(\\text{m s}^{-1} \\times \\text{s} = \\text{m}\\)，即時鎖定位移！",
      svg: null,
      sim: null
    },
    {
      num: 5,
      title: "粗糙斜面勻速下滑方塊對斜面的總作用力",
      topic: "mechanics",
      subtopic: "力的平衡與牛頓第三定律",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "牛頓定律", expr: "\\vec{F}_{\\text{淨}} = \\vec{0}", must: true },
        { code: "向量合成", expr: "R = \\sqrt{N^2 + f^2}", must: true }
      ],
      steps: [
        "方塊以恆定速度沿固定粗糙斜面下滑，加速度為零，故作用於方塊上的淨力為零。",
        "作用於方塊的外力只有兩項：地球施加的重力 \\(mg\\)（豎直向下），以及斜面施加予方塊的總接觸力 \\(\\vec{R}\\)（由垂直斜面的法向反作用力 \\(N\\) 與沿斜面向上的摩擦力 \\(f\\) 合成）。",
        "方法一（整體平衡法）：因只有重力與斜面總接觸力平衡，故 \\(\\vec{R}\\) 必與重力等大反向，即量值為 \\(mg\\)、方向豎直向上。",
        "方法二（分量合成法）：沿斜面平衡得 \\(f = mg\\sin\\theta\\)，垂直斜面平衡得 \\(N = mg\\cos\\theta\\)，合成總接觸力量值：\\[R = \\sqrt{N^2 + f^2} = \\sqrt{(mg\\cos\\theta)^2 + (mg\\sin\\theta)^2} = mg\\sqrt{\\cos^2\\theta + \\sin^2\\theta} = mg\\]",
        "由牛頓第三定律，方塊作用於斜面的力與斜面作用於方塊的總接觸力為作用與反作用力對，量值同為 \\(mg\\)（方向豎直向下）。"
      ],
      options: {
        A: "錯誤。淨力為零的是「方塊所受的所有外力之和」，而非方塊與斜面之間的接觸力。",
        B: "正確。斜面給方塊的法向力與摩擦力之向量和恰好平衡重力 \\(mg\\)，故方塊作用於斜面的總力量值亦為 \\(mg\\)。",
        C: "常見陷阱：只計及平行斜面的摩擦力分量 \\(f = mg\\sin\\theta\\)，忽略了法向壓力分量。",
        D: "最常見陷阱：把「方塊作用於斜面的力」誤當成單純的「法向力」\\(N = mg\\cos\\theta\\)，漏計了同時存在的摩擦力。"
      },
      tip: "題目問「作用於斜面的力」而非「作用於斜面的法向力」時，切記接觸力同時包含法向力 \\(N\\) 與摩擦力 \\(f\\)！勻速滑動時兩者合力直接等於 \\(mg\\)。",
      svg: {
        caption: "原創分析圖：勻速下滑方塊受力平衡（N 與 f 合成總接觸力 R = mg）及反作用力",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q5-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y24q5-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker><marker id=\"y24q5-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-green)\"/></marker><marker id=\"y24q5-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-amber)\"/></marker></defs><polygon points=\"24,182 224,182 224,82\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><path d=\"M58,182 A34,34 0 0,0 54,167\" fill=\"none\" stroke=\"var(--svg-muted)\" stroke-width=\"1.4\"/><text x=\"66\" y=\"177\" font-size=\"11\" fill=\"var(--svg-ink)\">θ</text><g transform=\"translate(136,126) rotate(-26.57)\"><rect x=\"-22\" y=\"-22\" width=\"44\" height=\"22\" rx=\"2\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><text x=\"0\" y=\"-7\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">m</text></g><circle cx=\"131\" cy=\"116\" r=\"2.8\" fill=\"var(--svg-ink)\"/><line x1=\"131\" y1=\"116\" x2=\"131\" y2=\"186\" stroke=\"var(--svg-red)\" stroke-width=\"2.2\" marker-end=\"url(#y24q5-r)\"/><text x=\"138\" y=\"178\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">mg</text><line x1=\"131\" y1=\"116\" x2=\"103\" y2=\"60\" stroke=\"var(--svg-blue)\" stroke-width=\"2\" marker-end=\"url(#y24q5-b)\"/><text x=\"96\" y=\"56\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-blue)\">N = mg cosθ</text><line x1=\"131\" y1=\"116\" x2=\"161\" y2=\"101\" stroke=\"var(--svg-amber)\" stroke-width=\"2\" marker-end=\"url(#y24q5-a)\"/><text x=\"166\" y=\"100\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">f = mg sinθ</text><line x1=\"103\" y1=\"60\" x2=\"131\" y2=\"46\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"161\" y1=\"101\" x2=\"131\" y2=\"46\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"131\" y1=\"116\" x2=\"131\" y2=\"46\" stroke=\"var(--svg-green)\" stroke-width=\"2.5\" marker-end=\"url(#y24q5-g)\"/><text x=\"137\" y=\"42\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">總接觸力 R = mg</text><rect x=\"246\" y=\"24\" width=\"164\" height=\"162\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"328\" y=\"46\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">恆速 ⇒ 淨力為零</text><text x=\"256\" y=\"72\" font-size=\"10.5\" fill=\"var(--svg-ink)\">斜面施於方塊的力：</text><text x=\"256\" y=\"90\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">R = √(N² + f²) = mg (↑)</text><line x1=\"256\" y1=\"106\" x2=\"398\" y2=\"106\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\"/><text x=\"256\" y=\"126\" font-size=\"10.5\" fill=\"var(--svg-ink)\">由牛頓第三定律，</text><text x=\"256\" y=\"143\" font-size=\"10.5\" fill=\"var(--svg-ink)\">方塊施於斜面的總力：</text><text x=\"256\" y=\"165\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-red)\">量值 = mg（豎直向下）</text></svg>"
      },
      sim: {
        path: "../sims/inclined-plane.html",
        title: "斜面受力與摩擦模擬",
        hint: "調校斜面傾角與摩擦係數至方塊勻速滑動，檢視法向力與摩擦力的合力。"
      }
    },
    {
      num: 6,
      title: "升降機系統內的作用力與反作用力對辨析",
      topic: "mechanics",
      subtopic: "牛頓第三定律",
      extended: false,
      difficulty: 1,
      ans: "C",
      formulas: [
        { code: "牛頓第三定律", expr: "\\vec{F}_{A \\to B} = -\\vec{F}_{B \\to A}", must: true }
      ],
      steps: [
        "牛頓第三定律中的「作用與反作用力對」必須同時滿足四項條件：(1) 作用於兩個不同的相互作用物體；(2) 屬同一物理性質；(3) 量值相等、方向相反；(4) 不論系統靜止、勻速或加速均恆成立。",
        "辨別各力的施力體與受力體：\\(X\\) 是升降機地板向上推物體的接觸承托力；\\(Y\\) 是物體向下壓升降機地板的接觸力。",
        "因此 \\(X\\) 與 \\(Y\\) 均為物體與升降機地板之間的接觸力，互為施力體與受力體，必定構成作用與反作用力對。"
      ],
      options: {
        A: "錯誤。張力 \\(T\\) 由鋼索施於升降機，而總重力 \\((W+w)\\) 由地球施於系統，兩者性質不同，且升降機加速時量值不等。",
        B: "錯誤。物體重量 \\(w\\) 與地板承托力 \\(X\\) 均作用於「同一物體」上（一為萬有引力、一為接觸力），絕非作用與反作用力對，加速時兩者亦不相等。",
        C: "正確。\\(X\\)（地板施於物體）與 \\(Y\\)（物體施於地板）屬同性質接觸力並分別作用於兩互施物體，不論加速度為何均必等大反向。",
        D: "錯誤。牛頓第三定律對任何運動狀態皆普遍成立，與升降機的加速度大小及方向完全無關。"
      },
      tip: "秒殺作用與反作用力對題的口訣：「主賓互換、性質相同」——把「A 施於 B 的力」互換成「B 施於 A 的力」，若兩力作用在同一物體上即直接淘汰！",
      svg: null,
      sim: {
        path: "../forces_in_pair.html",
        title: "作用力與反作用力對模擬",
        hint: "比較平衡力與作用—反作用力對的受力體差異，釐清常見混淆。"
      }
    },
    {
      num: 7,
      title: "粗糙水平面上拉力加倍後的動能—距離（Ek-s）線圖",
      topic: "mechanics",
      subtopic: "功能定理與摩擦力",
      extended: false,
      difficulty: 3,
      ans: "C",
      formulas: [
        { code: "必背公式", expr: "W_{\\text{淨}} = F_{\\text{淨}} s = \\Delta E_k", must: true }
      ],
      steps: [
        "方塊從靜止開始在粗糙水平面上受恆定水平拉力 \\(F\\) 及恆定摩擦力 \\(f\\)（\\(f \\gt 0\\)）作用，行進距離 \\(s\\) 後由功能定理可得：\\[E_k = F_{\\text{淨}} s = (F - f) s\\]",
        "因此原本的 \\(E_k\\text{-}s\\) 線圖為一條通過原點的直線，其斜率為 \\(m_1 = F - f\\)（因方塊加速，故 \\(F \\gt f\\) 且 \\(m_1 \\gt 0\\)）。",
        "將水平拉力增至兩倍（\\(2F\\)）並重複實驗，由於水平面粗糙程度及方塊重量不變，摩擦力 \\(f\\) 維持不變，新線圖的方程為：\\[E_k' = (2F - f) s\\]",
        "新線圖仍為通過原點的直線，比較其斜率 \\(m_2 = 2F - f\\) 與原斜率的兩倍 \\(2m_1 = 2(F - f) = 2F - 2f\\)：\\[m_2 - 2m_1 = (2F - f) - (2F - 2f) = f \\gt 0 \\implies m_2 \\gt 2m_1\\]",
        "故新線圖必為一條過原點、且斜率嚴格大於原本兩倍的直線，對應選項 C。"
      ],
      options: {
        A: "錯誤。線圖帶有正縱截距（即 \\(s = 0\\) 時已有初動能）且斜率不變，不符由靜止出發且淨力增加的條件。",
        B: "錯誤。向上彎曲的曲線代表斜率（即淨力）隨距離增加，但 \\(2F - f\\) 為恆值，線圖必須保持直線。",
        C: "正確。過原點直線且新斜率 \\(2F - f\\) 明顯大於原本斜率 \\(F - f\\) 的兩倍。",
        D: "極隱蔽陷阱：斜率僅略大於原本（小於兩倍）。誤以為拉力倍增後因摩擦存在令斜率增幅不足兩倍，實情恰好相反——因為固定扣減的 \\(f\\) 沒有隨 \\(F\\) 倍增，淨力反而增加超過兩倍！"
      },
      tip: "遇到「拉力加倍但阻力不變」的線圖比較題，務必代數展開：\\(2F - f = 2(F - f) + f \\gt 2(F - f)\\)，淨力及加速度／\\(E_k\\text{-}s\\) 斜率的增幅必「超過兩倍」！",
      svg: {
        caption: "原創分析圖：Ek-s 線圖斜率比較 — 拉力倍增但摩擦力不變時，新斜率 2F − f 嚴格大於 2(F − f)",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q7-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-ink)\"/></marker></defs><line x1=\"42\" y1=\"182\" x2=\"226\" y2=\"182\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\" marker-end=\"url(#y24q7-arr)\"/><line x1=\"42\" y1=\"182\" x2=\"42\" y2=\"18\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\" marker-end=\"url(#y24q7-arr)\"/><text x=\"34\" y=\"26\" font-size=\"11\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-ink)\">E_k</text><text x=\"222\" y=\"197\" font-size=\"11\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-ink)\">s</text><text x=\"34\" y=\"192\" font-size=\"10\" text-anchor=\"end\" fill=\"var(--svg-muted)\">0</text><line x1=\"42\" y1=\"182\" x2=\"202\" y2=\"142\" stroke=\"var(--svg-ink)\" stroke-width=\"2.2\"/><text x=\"205\" y=\"146\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-ink)\">原: F−f</text><line x1=\"42\" y1=\"182\" x2=\"202\" y2=\"102\" stroke=\"var(--svg-muted)\" stroke-width=\"1.4\" stroke-dasharray=\"3,3\"/><text x=\"205\" y=\"106\" font-size=\"9.5\" fill=\"var(--svg-muted)\">參考 2(F−f)</text><line x1=\"42\" y1=\"182\" x2=\"202\" y2=\"46\" stroke=\"var(--svg-blue)\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><text x=\"164\" y=\"42\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">新: 2F−f (選項 C)</text><line x1=\"202\" y1=\"102\" x2=\"202\" y2=\"46\" stroke=\"var(--svg-green)\" stroke-width=\"1.6\"/><text x=\"196\" y=\"76\" font-size=\"10\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-green)\">多出 +f·s</text><rect x=\"258\" y=\"24\" width=\"152\" height=\"162\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"334\" y=\"46\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">功能定理斜率推導</text><text x=\"268\" y=\"72\" font-size=\"10.5\" fill=\"var(--svg-ink)\">原本：E_k = (F − f) s</text><text x=\"268\" y=\"92\" font-size=\"10.5\" fill=\"var(--svg-blue)\">倍力：E_k' = (2F − f) s</text><line x1=\"268\" y1=\"106\" x2=\"400\" y2=\"106\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\"/><text x=\"268\" y=\"126\" font-size=\"10.5\" fill=\"var(--svg-ink)\">斜率比較：</text><text x=\"268\" y=\"145\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">2F − f = 2(F − f) + f</text><text x=\"268\" y=\"166\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">⇒ 新斜率 &gt; 2 × 原斜率</text></svg>"
      },
      sim: {
        path: "../sims/coefficient-of-friction.html",
        title: "摩擦力與水平運動模擬",
        hint: "嘗試將外加拉力加倍而保持摩擦不變，觀察淨力與加速度增幅超過兩倍的現象。"
      }
    },
    {
      num: 8,
      title: "阿特伍德機（定滑輪連接體）的下落時間計算",
      topic: "mechanics",
      subtopic: "連接體與牛頓第二定律",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 B1", expr: "F_{\\text{淨}} = ma", must: false },
        { code: "直線運動", expr: "s = ut + \\frac{1}{2}at^2", must: false }
      ],
      steps: [
        "把方塊 \\(X\\)（\\(m_X = 3.0\\text{ kg}\\)）與方塊 \\(Y\\)（\\(m_Y = 1.0\\text{ kg}\\)）視為同一連接系統，因繩不能伸長且滑輪光滑輕巧，兩者加速度量值 \\(a\\) 相同。",
        "整體應用牛頓第二定律，驅動淨力為兩者重力之差，總慣性質量為兩者之和：\\[a = \\frac{(m_X - m_Y)g}{m_X + m_Y} = \\frac{(3.0 - 1.0) \\times 9.81}{3.0 + 1.0} = \\frac{2.0}{4.0} \\times 9.81 = 4.905\\text{ m s}^{-2}\\]",
        "方塊 \\(X\\) 從靜止（\\(u = 0\\)）勻加速下落 \\(s = 1.5\\text{ m}\\) 到達地面，代入 \\(s = ut + \\frac{1}{2}at^2\\)：\\[1.5 = 0 + \\frac{1}{2}(4.905)t^2 \\implies t = \\sqrt{\\frac{2 \\times 1.5}{4.905}} \\approx 0.782\\text{ s} \\approx 0.78\\text{ s}\\]"
      ],
      options: {
        A: "常見錯誤：忽略方塊 \\(Y\\) 的牽制，誤當作自由落體（\\(a = 9.81\\text{ m s}^{-2}\\)），計得 \\(\\sqrt{3.0/9.81} \\approx 0.55\\text{ s}\\)。",
        B: "常見錯誤：在淨力中漏減 \\(Y\\) 的重量，誤用 \\(a = \\frac{3.0g}{4.0} = 7.36\\text{ m s}^{-2}\\)，計得 \\(0.64\\text{ s}\\)。",
        C: "常見錯誤：在總質量中漏計 \\(Y\\) 的質量，誤用 \\(a = \\frac{(3.0 - 1.0)g}{3.0} = 6.54\\text{ m s}^{-2}\\)，計得 \\(0.68\\text{ s}\\)。",
        D: "正確。系統加速度為 \\(0.5g = 4.905\\text{ m s}^{-2}\\)，下落 \\(1.5\\text{ m}\\) 需時 \\(0.78\\text{ s}\\)。"
      },
      tip: "滑輪連接體用「整體法」最快最穩：分子是驅動重力差 \\((m_1 - m_2)g\\)，分母一定是被一同加速的總質量 \\((m_1 + m_2)\\)，兩者缺一不可。",
      svg: null,
      sim: {
        path: "../sims/newton-2nd-law.html",
        title: "牛頓第二定律與連接體模擬",
        hint: "觀察連接體總質量如何同時影響系統加速度與運動時間。"
      }
    },
    {
      num: 9,
      title: "自拉頭髮無法離地：內力與外力的物理辨析",
      topic: "mechanics",
      subtopic: "內力、外力與牛頓定律",
      extended: false,
      difficulty: 1,
      ans: "A",
      formulas: [
        { code: "牛頓定律", expr: "\\sum \\vec{F}_{\\text{外}} = M\\vec{a}_{\\text{質心}}", must: true }
      ],
      steps: [
        "將人（連同其手部與頭髮）視為單一系統，改變整個系統質心加速度的必定是系統所受的「淨外力」。",
        "當人用手向上拉自己頭髮時，由牛頓第三定律，頭髮必然同時施予一個等大、向下的反作用力於手上。",
        "這對拉力屬系統內部的相互作用力（內力），向量和恆為零，不能產生向上的淨外力將整個人加速拉離地面。"
      ],
      options: {
        A: "正確。手拉頭髮的力屬人體系統內的內力，內部作用與反作用力互相抵消，無法提供向上的外力。",
        B: "錯誤。人的手臂完全可以產生大於自身體重的拉力（例如拉單槓做引體上升時，單槓施於手的向上外力便可大於體重）。",
        C: "錯誤。拉力並非被體重抵消，而是被頭髮施回手上的反作用力在系統內部互相抵消。",
        D: "錯誤。大氣壓強從四面八方均勻作用，與人能否離地無關（人跳躍時可輕易離地）。"
      },
      tip: "判斷一個系統整體能否加速，先畫清楚「系統邊界」：邊界內的力永遠成對抵消，只有跨過邊界的外力（如地面支持力、單槓拉力）才能改變系統的總動量。",
      svg: null,
      sim: {
        path: "../forces_in_pair.html",
        title: "內力與作用力對模擬",
        hint: "透過選定不同系統邊界，體會內力成對抵消與外力推動系統的差別。"
      }
    },
    {
      num: 10,
      title: "推動相撲手向後翻倒的最小水平推力（力矩平衡）",
      topic: "mechanics",
      subtopic: "力矩與剛體傾倒條件",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 B2", expr: "\\text{力矩} = F \\times d", must: false }
      ],
      steps: [
        "當相撲手剛要向後翻倒的臨界瞬間，他以腳跟後緣的接觸點 \\(P\\) 為支點繞逆時針方向轉動，地面的法向反作用力全部集中於支點 \\(P\\)，對 \\(P\\) 不產生力矩。",
        "辨認各力作用線至支點 \\(P\\) 的垂直距離（力臂）：水平推力 \\(F\\) 離地高 \\(d_F = 1.00\\text{ m}\\)（產生逆時針翻倒力矩）；豎直向下的重力 \\(W = mg = 150 \\times 9.81 = 1471.5\\text{ N}\\) 距離支點 \\(P\\) 的水平距離為 \\(d_W = 0.25\\text{ m}\\)（產生順時針回復力矩）。",
        "圖中標示的 \\(0.80\\text{ m}\\) 為重心離地高度（平行於重力方向，不是重力的力臂），而 \\(0.50\\text{ m}\\) 為整個腳掌寬度，兩者皆為干擾數據。",
        "對支點 \\(P\\) 取力矩平衡：\\[F_{\\min} \\times 1.00 = W \\times 0.25 = (150 \\times 9.81) \\times 0.25\\]\\[F_{\\min} = 367.875\\text{ N} \\approx 368\\text{ N}\\]"
      ],
      options: {
        A: "正確。代入正確力臂 \\(d_F = 1.00\\text{ m}\\) 與 \\(d_W = 0.25\\text{ m}\\)，計得 \\(368\\text{ N}\\)。",
        B: "常見陷阱：誤把整個腳底寬度 \\(0.50\\text{ m}\\) 當作重力 \\(W\\) 至支點 \\(P\\) 的力臂，計得 \\(150\\times 9.81\\times 0.50 / 1.00 \\approx 736\\text{ N}\\)。",
        C: "常見陷阱：誤將重心離地高度 \\(0.80\\text{ m}\\) 當作重力 \\(W\\) 的力臂，計得 \\(150\\times 9.81\\times 0.80 / 1.00 \\approx 1177\\text{ N}\\)。",
        D: "錯誤。同時誤用 \\(0.80\\text{ m}\\) 為重力力臂及 \\(0.50\\text{ m}\\) 為推力力臂，計得 \\(2354\\text{ N}\\)。"
      },
      tip: "找力臂的黃金法則：「水平力配豎直距離，豎直力配水平距離」！重力是豎直向下的，因此它的力臂必然是水平量度的 \\(0.25\\text{ m}\\)，與重心高度 \\(0.80\\text{ m}\\) 無關。",
      svg: null,
      sim: {
        path: "../sims/moment.html",
        title: "力矩與轉動平衡模擬",
        hint: "練習辨識不同方向力的作用線與支點間的垂直力臂。"
      }
    },
    {
      num: 11,
      title: "桌球垂直彈性反彈的動量改變與平均撞擊力",
      topic: "mechanics",
      subtopic: "衝量與動量改變",
      extended: false,
      difficulty: 1,
      ans: "C",
      formulas: [
        { code: "DSE 表 B1", expr: "F = m\\frac{v - u}{\\Delta t} = \\frac{\\Delta p}{\\Delta t}", must: false }
      ],
      steps: [
        "桌球垂直撞向邊墊並以相同速率法向反彈，速度方向完全逆轉。取反彈方向為正方向，則初速度 \\(u = -1.20\\text{ m s}^{-1}\\)，末速度 \\(v = +1.20\\text{ m s}^{-1}\\)。",
        "計算碰撞期間桌球的動量改變量：\\[\\Delta p = m(v - u) = 0.16 \\times [1.20 - (-1.20)] = 0.16 \\times 2.40 = 0.384\\text{ kg m s}^{-1}\\]",
        "由牛頓第二定律，邊墊作用於桌球的平均力為：\\[F = \\frac{\\Delta p}{\\Delta t} = \\frac{0.384}{0.0003} = 1280\\text{ N}\\]"
      ],
      options: {
        A: "常見陷阱：忽略速度是向量，直接把速率相減 \\(1.20 - 1.20 = 0\\)，誤計出零力。",
        B: "最常見陷阱：忘記反彈時速度方向相反要加上負號，只計單程 \\(\\frac{0.16 \\times 1.20}{0.0003} = 640\\text{ N}\\)（少了兩倍）。",
        C: "正確。考慮反彈速度變號，\\(\\Delta v = 2.40\\text{ m s}^{-1}\\)，平均力為 \\(1280\\text{ N}\\)。",
        D: "錯誤。把反彈因數 \\(2\\) 重複乘了兩次（或誤把三角形脈衝峰值 \\(2\\bar{F}\\) 當成平均力），計得 \\(2560\\text{ N}\\)。"
      },
      tip: "碰撞反彈題第一步永遠先「定正方向、寫正負號」：以相同速率 \\(v\\) 垂直反彈時，速度變化量永遠是 \\(2v\\) 而非 \\(0\\) 或 \\(v\\)！",
      svg: null,
      sim: null
    },
    {
      num: 12,
      title: "勻速圓周運動的速度方向與向心加速度方向",
      topic: "mechanics",
      subtopic: "勻速圓周運動",
      extended: true,
      difficulty: 1,
      ans: "A",
      formulas: [
        { code: "DSE 表 B6", expr: "a = \\frac{v^2}{r} = \\omega^2 r", must: false }
      ],
      steps: [
        "由圓周軌道上的箭頭可見，粒子正沿逆時針方向作勻速圓周運動，而在圖示時刻粒子恰好位於軌道最右側點。",
        "瞬時速度方向必沿軌道該點的切線並指向運動方向：在最右側點逆時針運行時，切線方向為豎直向上（\\(\\uparrow\\)）。",
        "勻速圓周運動的速率不變，沒有切向加速度，只有指向圓心的向心加速度：由最右側點指向圓心，即水平向左（\\(\\leftarrow\\)）。"
      ],
      options: {
        A: "正確。速度沿逆時針切線豎直向上（\\(\\uparrow\\)），加速度沿半徑指向圓心向左（\\(\\leftarrow\\)）。",
        B: "常見誤區：把瞬時速度畫成斜向左上（指向下一刻弧上某點的弦方向），而非該點嚴格的切線方向。",
        C: "錯誤。同時畫錯速度切線方向，並誤把加速度畫成指向圓外（離心錯覺）。",
        D: "常見陷阱：速度方向正確，但誤以為粒子受「離心力」而將加速度畫成指向圓外向右（\\(\\rightarrow\\)）。"
      },
      tip: "勻速圓周運動只有兩個方向要記牢：速度永遠「沿切線」，加速度及淨力永遠「指圓心」，兩者時刻互相垂直（夾角 \\(90^\\circ\\)）。",
      svg: null,
      sim: {
        path: "../sims/circular-motion.html",
        title: "勻速圓周運動向量模擬",
        hint: "開啟動畫觀察粒子運行至圓周各位置時，速度切線箭頭與向心加速度箭頭的方向。"
      }
    },
    {
      num: 13,
      title: "地球衛星軌道半徑倍增時的公轉週期（開普勒第三定律）",
      topic: "mechanics",
      subtopic: "萬有引力與衛星軌道",
      extended: true,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 B6", expr: "a = \\omega^2 r", must: false },
        { code: "DSE 表 B7", expr: "F = \\frac{Gm_1 m_2}{r^2}", must: false }
      ],
      steps: [
        "衛星繞地球作圓周運動時，萬有引力提供所需的向心力：\\[\\frac{GMm}{r^2} = m\\omega^2 r = m\\left(\\frac{2\\pi}{T}\\right)^2 r\\]",
        "整理可得開普勒第三定律的關係式：\\[T^2 = \\frac{4\\pi^2}{GM} r^3 \\implies T \\propto r^{\\frac{3}{2}}\\]",
        "當軌道半徑由 \\(r\\) 增至 \\(2r\\) 時，新週期 \\(T_2\\) 與原週期 \\(T_1 = 24\\text{ 小時}\\) 之比為：\\[\\frac{T_2}{T_1} = \\left(\\frac{2r}{r}\\right)^{\\frac{3}{2}} = 2\\sqrt{2} \\approx 2.83\\]",
        "因此 \\(T_2 = 24 \\times 2\\sqrt{2} \\approx 67.9\\text{ 小時}\\)，明顯大於 \\(48\\text{ 小時}\\)。"
      ],
      options: {
        A: "錯誤。軌道愈遠，引力愈弱且周長愈長，線速率愈小，故週期必定遠大於 \\(24\\text{ 小時}\\)。",
        B: "錯誤。誤以為所有繞地球衛星的週期皆固定為 \\(24\\text{ 小時}\\)（只有特定半徑的同步衛星週期才為 \\(24\\text{ 小時}\\)）。",
        C: "常見陷阱：誤以為 \\(T \\propto \\sqrt{r}\\)（得 \\(33.9\\text{ 小時}\\)）或誤以為半徑加倍週期只加倍至 \\(48\\text{ 小時}\\)；事實上不僅周長倍增，線速率亦因 \\(v \\propto r^{-1/2}\\) 而減慢，故週期增幅必超過兩倍。",
        D: "正確。由 \\(T^2 \\propto r^3\\) 得 \\(T_2 = 24 \\times 2\\sqrt{2} \\approx 67.9\\text{ 小時} \\gt 48\\text{ 小時}\\)。"
      },
      tip: "無須死記「\\(T^2 \\propto r^3\\)」也可用物理直覺秒檢：軌道半徑增至 \\(2\\) 倍，路程（圓周）增至 \\(2\\) 倍，同時離地更遠使速度變慢，所以時間必定大於 \\(2 \\times 24 = 48\\text{ 小時}\\)！",
      svg: null,
      sim: {
        path: "../centripetal_force.html",
        title: "向心力與圓周軌道模擬",
        hint: "改變軌道半徑與向心力大小，體會公轉週期與半徑之間的非線性關係。"
      }
    },
    {
      num: 14,
      title: "複色光於玻璃方塊內的折射色散：頻率、速率與臨界角比較",
      topic: "waves",
      subtopic: "光的折射、色散與全內反射",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "必背公式", expr: "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2", must: true },
        { code: "必背公式", expr: "n = \\frac{c}{v}", must: true },
        { code: "必背公式", expr: "\\sin C = \\frac{1}{n}", must: true }
      ],
      steps: [
        "兩單色光束 \\(X\\) 與 \\(Y\\) 以相同入射角 \\(i\\) 由空氣射入玻璃方塊。圖中 \\(X\\) 在玻璃內較貼近法線（偏折程度較大），即折射角 \\(r_X \\lt r_Y\\)。",
        "由斯涅耳定律 \\(\\sin i = n \\sin r\\)，在相同入射角下，折射角愈小代表玻璃對該光束的折射率愈大，故 \\(n_X \\gt n_Y\\)。",
        "分析陳述 (1)：在正常色散介質（玻璃）中，頻率愈高的可見光（如紫光相對於紅光）折射率愈大，因此 \\(f_X \\gt f_Y\\)，(1) 正確。",
        "分析陳述 (2)：光在介質中的速率為 \\(v = \\frac{c}{n}\\)。由於 \\(n_X \\gt n_Y\\)，故 \\(v_X \\lt v_Y\\)（\\(X\\) 在玻璃中速率較低而非較高），(2) 錯誤。",
        "分析陳述 (3)：由玻璃射向空氣的臨界角滿足 \\(\\sin C = \\frac{1}{n}\\)。因 \\(n_X \\gt n_Y\\)，故 \\(\\sin C_X \\lt \\sin C_Y\\)，即 \\(C_X \\lt C_Y\\)（\\(X\\) 的臨界角較小），(3) 錯誤。"
      ],
      options: {
        A: "正確。只有陳述 (1) 正確：偏折較多的 \\(X\\) 折射率較大，故頻率較高，而在玻璃中速率較慢且臨界角較小。",
        B: "錯誤。把臨界角與折射率誤當成正比關係；實情 \\(\\sin C = 1/n\\)，折射率愈大反而愈容易全內反射（臨界角愈小）。",
        C: "錯誤。雖然正確判斷 \\(f_X \\gt f_Y\\)，但誤以為頻率愈高在玻璃中傳播愈快，違反 \\(v = c/n\\)。",
        D: "錯誤。把 (2) 與 (3) 的大小方向同時判反。"
      },
      tip: "玻璃色散記憶聯想：「紫光（高頻）最易被玻璃拖慢（\\(v\\) 小、\\(n\\) 大），所以彎得最勁（\\(r\\) 小），也最易全內反射（\\(C\\) 小）」！四個量一氣呵成永不記錯。",
      svg: null,
      sim: {
        path: "../sims/snells-law.html",
        title: "斯涅耳定律與全內反射模擬",
        hint: "調高介質折射率 n，即時觀察折射角縮小、光速變慢與臨界角減小的聯動關係。"
      }
    },
    {
      num: 15,
      title: "平面水波遇 45° 外折 L 形障礙物的反射波陣面",
      topic: "waves",
      subtopic: "水波反射定律與波陣面",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "反射定律", expr: "\\theta_i = \\theta_r", must: true }
      ],
      steps: [
        "入射平面水波的波陣面呈豎直線、傳播方向（波線）水平向右（\\(\\rightarrow\\)），射向頂角指向左側、上下兩臂各與水平成 \\(45^\\circ\\) 的 L 形障礙物外側。",
        "分析上半部障礙物（由頂點向右上方傾斜 \\(45^\\circ\\)）：該臂的法線指向左上方（與水平夾角 \\(135^\\circ\\)）。水平向右的入射波線與法線的夾角（入射角）為 \\(45^\\circ\\)。",
        "根據反射定律，反射角亦為 \\(45^\\circ\\)，故反射波線從法線順時針轉 \\(45^\\circ\\)，變為豎直向上（\\(\\uparrow\\)）；而波陣面必與傳播方向垂直，故呈水平線段並向上推進。",
        "對稱地分析下半部障礙物（向右下方傾斜 \\(45^\\circ\\)）：反射波線變為豎直向下（\\(\\downarrow\\)），波陣面亦呈水平線段並向下推進。兩側合起來正是選項 D。"
      ],
      options: {
        A: "錯誤。波陣面方向與反射線畫成沿著障礙物斜邊推進，並未遵守入射角等於反射角。",
        B: "極常見陷阱：把本題的「外角尖端（\\(\\langle\\)）」混淆成「內凹角反射鏡（\\(\\rangle\\)）」。只有水波射入直角內側經兩次反射才會原路折返，本題從外側只反射一次！",
        C: "常見錯誤：把反射波線畫成垂直於障礙物（沿法線方向退回），混淆了法線方向與反射方向。",
        D: "正確。上下兩臂各自把水平入射波線偏折 \\(90^\\circ\\)，分別形成向上及向下傳播的水平波陣面。"
      },
      tip: "畫水波反射題千萬不要直接靠感覺轉動波陣面，務必「先畫入射波線 → 在界面畫法線 → 用 \\(i = r\\) 畫出反射波線 → 最後補上垂直於反射波線的波陣面」，四步保證零失誤！",
      svg: {
        caption: "原創分析圖：平面水波遇 45° 外折 L 形障礙物時的波線、法線與反射波陣面",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q15-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y24q15-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker></defs><line x1=\"34\" y1=\"56\" x2=\"34\" y2=\"154\" stroke=\"var(--svg-blue)\" stroke-width=\"1.6\"/><line x1=\"50\" y1=\"56\" x2=\"50\" y2=\"154\" stroke=\"var(--svg-blue)\" stroke-width=\"1.6\"/><line x1=\"66\" y1=\"56\" x2=\"66\" y2=\"154\" stroke=\"var(--svg-blue)\" stroke-width=\"1.6\"/><line x1=\"24\" y1=\"105\" x2=\"98\" y2=\"105\" stroke=\"var(--svg-blue)\" stroke-width=\"2\" marker-end=\"url(#y24q15-b)\"/><text x=\"50\" y=\"46\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">入射波</text><polyline points=\"204,45 144,105 204,165\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"3.2\" stroke-linejoin=\"miter\"/><polyline points=\"152,97 160,105 152,113\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"1.2\"/><line x1=\"98\" y1=\"75\" x2=\"174\" y2=\"75\" stroke=\"var(--svg-blue)\" stroke-width=\"1.8\" marker-end=\"url(#y24q15-b)\"/><line x1=\"174\" y1=\"75\" x2=\"142\" y2=\"43\" stroke=\"var(--svg-muted)\" stroke-width=\"1.3\" stroke-dasharray=\"3,3\"/><text x=\"134\" y=\"40\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-muted)\">法線</text><text x=\"151\" y=\"70\" font-size=\"9.5\" fill=\"var(--svg-amber)\">i=45°</text><text x=\"164\" y=\"52\" font-size=\"9.5\" fill=\"var(--svg-amber)\">r=45°</text><line x1=\"174\" y1=\"75\" x2=\"174\" y2=\"18\" stroke=\"var(--svg-red)\" stroke-width=\"2\" marker-end=\"url(#y24q15-r)\"/><line x1=\"154\" y1=\"42\" x2=\"194\" y2=\"42\" stroke=\"var(--svg-red)\" stroke-width=\"1.5\"/><line x1=\"154\" y1=\"30\" x2=\"194\" y2=\"30\" stroke=\"var(--svg-red)\" stroke-width=\"1.5\"/><line x1=\"98\" y1=\"135\" x2=\"174\" y2=\"135\" stroke=\"var(--svg-blue)\" stroke-width=\"1.8\" marker-end=\"url(#y24q15-b)\"/><line x1=\"174\" y1=\"135\" x2=\"142\" y2=\"167\" stroke=\"var(--svg-muted)\" stroke-width=\"1.3\" stroke-dasharray=\"3,3\"/><line x1=\"174\" y1=\"135\" x2=\"174\" y2=\"194\" stroke=\"var(--svg-red)\" stroke-width=\"2\" marker-end=\"url(#y24q15-r)\"/><line x1=\"154\" y1=\"168\" x2=\"194\" y2=\"168\" stroke=\"var(--svg-red)\" stroke-width=\"1.5\"/><line x1=\"154\" y1=\"180\" x2=\"194\" y2=\"180\" stroke=\"var(--svg-red)\" stroke-width=\"1.5\"/><rect x=\"236\" y=\"22\" width=\"172\" height=\"166\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"322\" y=\"44\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">四步反射分析</text><text x=\"246\" y=\"68\" font-size=\"10.5\" fill=\"var(--svg-blue)\">1. 入射波線：水平向右 (→)</text><text x=\"246\" y=\"92\" font-size=\"10.5\" fill=\"var(--svg-ink)\">2. 障礙物兩臂各斜 45°</text><text x=\"254\" y=\"108\" font-size=\"10\" fill=\"var(--svg-amber)\">⇒ 入射角 i = 反射角 r = 45°</text><text x=\"246\" y=\"132\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-red)\">3. 反射波線偏折 90°：</text><text x=\"254\" y=\"148\" font-size=\"10.5\" fill=\"var(--svg-red)\">上臂向上 (↑)，下臂向下 (↓)</text><text x=\"246\" y=\"172\" font-size=\"10.5\" fill=\"var(--svg-green)\">4. 波陣面垂直波線 ⇒ 水平線</text></svg>"
      },
      sim: {
        path: "../reflection_laws.html",
        title: "反射定律互動模擬",
        hint: "將平面鏡旋轉至與入射線成 45°，驗證反射線偏轉 90° 的幾何關係。"
      }
    },
    {
      num: 16,
      title: "縱波兩時刻粒子分佈圖：波長、振幅與最小時距",
      topic: "waves",
      subtopic: "縱波與行波特性",
      extended: false,
      difficulty: 3,
      ans: "D",
      formulas: [
        { code: "必背公式", expr: "T = \\frac{1}{f}", must: true },
        { code: "必背公式", expr: "v = f\\lambda", must: true }
      ],
      steps: [
        "先看方格標度：一大格為 \\(5\\text{ cm}\\)（內分 \\(5\\) 小格，即每小格 \\(1\\text{ cm}\\)）。以最左側粒子 \\(a\\) 的位置為 \\(x = 0\\text{ cm}\\)。",
        "在圖 (a) 中，粒子最密集的密部中心位於 \\(a\\)（\\(x = 0\\text{ cm}\\)）及 \\(i\\)（\\(x = 32\\text{ cm}\\)），最稀疏的疏部中心位於 \\(e\\)（\\(x = 16\\text{ cm}\\)）。相鄰兩密部中心之間的距離即為波長：\\[\\lambda = 32\\text{ cm}\\]",
        "比較圖 (a) 與圖 (b)：原本在 \\(a\\)（\\(0\\text{ cm}\\)）的密部中心，在圖 (b) 中變成疏部中心；而原本在 \\(e\\)（\\(16\\text{ cm}\\)）的疏部中心，則變成密部中心。這代表向右傳播的縱波至少前進了半個波長（\\(\\frac{1}{2}\\lambda = 16\\text{ cm}\\)）。",
        "已知行波頻率 \\(f = 10\\text{ Hz}\\)，其週期為：\\[T = \\frac{1}{f} = \\frac{1}{10} = 0.10\\text{ s}\\]",
        "因此獲得這兩幅圖所需的最小時間間隔為半個週期：\\[\\Delta t_{\\min} = \\frac{T}{2} = \\frac{0.10}{2} = 0.05\\text{ s}\\]"
      ],
      options: {
        A: "常見陷阱：誤把行波當成駐波的波節！粒子 \\(a\\) 只是恰巧在這兩個相差半週期的時刻都經過平衡位置，事實上它於該處瞬時速率達最大，並非恆為靜止。",
        B: "錯誤。在無阻尼的均勻行波中，所有介質粒子皆以相同振幅（約 \\(5\\text{ cm}\\)）振動；\\(b\\) 與 \\(c\\) 在圖示時刻只是因相位不同而瞬時位移不同。",
        C: "極常見陷阱：量度了密部 \\(a\\) 到相鄰疏部 \\(e\\) 的距離 \\(16\\text{ cm}\\) 並誤當作波長，忽略了那只是 \\(\\frac{1}{2}\\lambda\\)，真正波長為 \\(32\\text{ cm}\\)。",
        D: "正確。波形平移了 \\(\\frac{1}{2}\\lambda\\)，對應最小時距 \\(\\frac{T}{2} = \\frac{1}{2f} = 0.05\\text{ s}\\)。"
      },
      tip: "縱波圖像兩大必考地雷：(1) 密部到相鄰疏部只是 \\(\\frac{1}{2}\\lambda\\)，密部到下一個密部才是 \\(\\lambda\\)；(2) 行波內每個粒子的振幅都相等，經過平衡位置的粒子（如密部或疏部中心）速度反而最快，絕非靜止！",
      svg: {
        caption: "原創分析圖：縱波圖 (a) 與圖 (b) 之疏密部對照（λ = 32 cm，密部右移 λ/2 = 16 cm）",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q16-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y24q16-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker></defs><text x=\"16\" y=\"48\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">圖 (a)</text><line x1=\"62\" y1=\"44\" x2=\"396\" y2=\"44\" stroke=\"var(--svg-grid)\" stroke-width=\"1.4\"/><circle cx=\"68\" cy=\"44\" r=\"4\" fill=\"var(--svg-red)\"/><circle cx=\"78\" cy=\"44\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"98\" cy=\"44\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"158\" cy=\"44\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"228\" cy=\"44\" r=\"4\" fill=\"var(--svg-blue)\"/><circle cx=\"298\" cy=\"44\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"358\" cy=\"44\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"378\" cy=\"44\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"388\" cy=\"44\" r=\"4\" fill=\"var(--svg-red)\"/><text x=\"68\" y=\"32\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">a (密 0 cm)</text><text x=\"228\" y=\"32\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">e (疏 16 cm)</text><text x=\"384\" y=\"32\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">i (密 32 cm)</text><line x1=\"68\" y1=\"66\" x2=\"388\" y2=\"66\" stroke=\"var(--svg-blue)\" stroke-width=\"1.6\" marker-start=\"url(#y24q16-b)\" marker-end=\"url(#y24q16-b)\"/><text x=\"228\" y=\"81\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">完整波長 λ = 32 cm（相鄰密部 a 至 i）</text><text x=\"16\" y=\"126\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">圖 (b)</text><line x1=\"62\" y1=\"122\" x2=\"396\" y2=\"122\" stroke=\"var(--svg-grid)\" stroke-width=\"1.4\"/><circle cx=\"68\" cy=\"122\" r=\"4\" fill=\"var(--svg-blue)\"/><circle cx=\"138\" cy=\"122\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"198\" cy=\"122\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"218\" cy=\"122\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"228\" cy=\"122\" r=\"4\" fill=\"var(--svg-red)\"/><circle cx=\"238\" cy=\"122\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"258\" cy=\"122\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"318\" cy=\"122\" r=\"3.2\" fill=\"var(--svg-ink)\"/><circle cx=\"388\" cy=\"122\" r=\"4\" fill=\"var(--svg-blue)\"/><text x=\"68\" y=\"110\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">a (疏 0 cm)</text><text x=\"228\" y=\"110\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">e (密 16 cm)</text><text x=\"384\" y=\"110\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">i (疏 32 cm)</text><path d=\"M68,52 C110,92 186,92 224,114\" fill=\"none\" stroke=\"var(--svg-red)\" stroke-width=\"1.8\" stroke-dasharray=\"5,3\" marker-end=\"url(#y24q16-r)\"/><rect x=\"48\" y=\"144\" width=\"336\" height=\"52\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"216\" y=\"165\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">密部向右平移 Δx = 16 cm = ½ λ</text><text x=\"216\" y=\"184\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">⇒ 最小時距 Δt_min = ½ T = 1 / (2 × 10 Hz) = 0.05 s</text></svg>"
      },
      sim: {
        path: "../longitudinal_wave.html",
        title: "縱波粒子運動與疏密部模擬",
        hint: "觀察各粒子如何以相同振幅在平衡位置附近簡諧振動，以及密部如何隨時間向右平移。"
      }
    },
    {
      num: 17,
      title: "反相雙聲源的程差計算與干涉類型判別",
      topic: "waves",
      subtopic: "波的干涉（反相波源）",
      extended: false,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "反相波源干涉", expr: "\\Delta r = n\\lambda \\Rightarrow \\text{相消干涉}", must: true }
      ],
      steps: [
        "審題關鍵：兩揚聲器 \\(S_1\\) 與 \\(S_2\\) 發出的是反相（相差 \\(\\pi\\)）聲波！因此相長與相消干涉的程差條件與同相波源剛好相反：",
        "當程差 \\(\\Delta r = n\\lambda\\)（\\(n = 0, 1, 2, \\dots\\)）時，兩波到達該點仍保持反相，發生相消干涉；當 \\(\\Delta r = (n + \\frac{1}{2})\\lambda\\) 時，兩波抵步變為同相，才發生相長干涉。",
        "檢視中垂線上的 \\(X\\) 點：\\(S_1 X = S_2 X\\)，故程差 \\(\\Delta r_X = 0 = 0 \\cdot \\lambda\\)（\\(\\lambda\\) 的整數倍），發生相消干涉。",
        "檢視 \\(P\\) 點：程差 \\(\\Delta r_P = |S_2 P - S_1 P| = 3.0 - 2.5 = 0.50\\text{ m}\\)。因波長 \\(\\lambda = 0.10\\text{ m}\\)，故：\\[\\frac{\\Delta r_P}{\\lambda} = \\frac{0.50}{0.10} = 5\\] 同為波長的整數倍，因此在 \\(P\\) 點亦發生相消干涉。"
      ],
      options: {
        A: "錯誤。正確判斷了 \\(X\\) 為相消，但誤把 \\(P\\) 的整數倍程差（\\(5\\lambda\\)）判為相長。",
        B: "最常見陷阱：未有留意題目列明兩聲源「反相」，照搬同相波源規則而把兩處均判為相長干涉。",
        C: "正確。反相波源下，程差為 \\(0\\) 及 \\(5\\lambda\\)（皆為 \\(n\\lambda\\)）的 \\(X\\) 和 \\(P\\) 兩點均發生相消干涉。",
        D: "錯誤。把反相條件套用到 \\(P\\) 點，卻忘了中垂線上的 \\(X\\) 點（\\(\\Delta r = 0\\)）亦屬反相相消。"
      },
      tip: "做干涉題第一秒先圈出「同相」還是「反相」！一旦看到「反相」，立即在試卷旁寫上「整數倍 \\(\\lambda \\to\\) 相消，半整數倍 \\(\\to\\) 相長」，防止條件套反。",
      svg: null,
      sim: {
        path: "../sims/sound-interference.html",
        title: "雙揚聲器聲波干涉模擬",
        hint: "切換兩聲源為「反相」模式，觀察中垂線與整數倍程差處變成靜音（相消）節線。"
      }
    },
    {
      num: 18,
      title: "繩上駐波倍頻後的波速、波長與兩粒子相位變化",
      topic: "waves",
      subtopic: "駐波與粒子相位",
      extended: false,
      difficulty: 3,
      ans: "D",
      formulas: [
        { code: "必背公式", expr: "v = f\\lambda", must: true }
      ],
      steps: [
        "繩的張力與線密度不變，故波沿繩傳播的速率 \\(v\\) 保持恆定（與振動器頻率無關）。由 \\(v = f\\lambda\\) 可知，當頻率 \\(f\\) 增至兩倍時，波長 \\(\\lambda\\) 減半（\\(\\lambda' = \\frac{1}{2}\\lambda\\)）。",
        "原本繩長 \\(L\\) 上形成了 \\(4\\) 個相鄰波節間的環段（即 \\(L = 2\\lambda\\)，每環長 \\(\\frac{L}{4}\\)）：粒子 \\(X\\) 位於第 \\(3\\) 環的左半段（介乎 \\(\\frac{4}{8}L\\) 與 \\(\\frac{5}{8}L\\) 之間），粒子 \\(Y\\) 位於第 \\(4\\) 環的左半段（介乎 \\(\\frac{6}{8}L\\) 與 \\(\\frac{7}{8}L\\) 之間），原為相鄰兩環、振動反相。",
        "頻率倍增後，波長減半，整條繩將形成 \\(8\\) 個較短的環段（每環長 \\(\\frac{L}{8}\\)）：依序標記各環相位（奇數環同相、偶數環反相），可見 \\(X\\) 落於第 \\(5\\) 環（奇數環），而 \\(Y\\) 落於第 \\(7\\) 環（奇數環）。",
        "由於 \\(X\\) 與 \\(Y\\) 現時之間相隔了一個環段（第 \\(6\\) 環），兩者同屬奇數環段，因此變為同相振動！"
      ],
      options: {
        A: "錯誤。駐波振幅取決於振動器的驅動振幅及能量損耗，不會因頻率倍增而自動增至兩倍。",
        B: "錯誤。波速 \\(v\\) 不變，由 \\(v = f\\lambda\\)，頻率倍增令波長減半而非增至兩倍。",
        C: "常見陷阱：誤用 \\(v = f\\lambda\\) 以為提高頻率會令波速倍增；波速只取決於介質性質（繩張力與單位長度質量）。",
        D: "正確。倍頻後繩上環數由 \\(4\\) 個增至 \\(8\\) 個，\\(X\\)（第 5 環）與 \\(Y\\)（第 7 環）由原來的相鄰環（反相）轉為相隔一環（同相）。"
      },
      tip: "判斷駐波兩點相位口訣：「同一環（兩相鄰波節之間）必同相；隔奇數個波節就反相，隔偶數個波節就同相」。倍頻後波節密度加倍，把原本的波形畫出兩倍密度的虛線即可一目了然！",
      svg: {
        caption: "原創分析圖：駐波頻率倍增前後對照 — 4 環（X、Y 反相）變為 8 環（X 在第 5 環、Y 在第 7 環，轉為同相）",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"32\" y1=\"100\" x2=\"388\" y2=\"100\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><rect x=\"388\" y=\"36\" width=\"10\" height=\"128\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"1.5\"/><text x=\"393\" y=\"28\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">牆</text><text x=\"32\" y=\"28\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">振動器</text><path d=\"M32,100 Q76.5,24 121,100 T210,100 T299,100 T388,100\" fill=\"none\" stroke=\"var(--svg-blue)\" stroke-width=\"2.2\"/><path d=\"M32,100 Q54.25,52 76.5,100 T121,100 T165.5,100 T210,100 T254.5,100 T299,100 T343.5,100 T388,100\" fill=\"none\" stroke=\"var(--svg-red)\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><line x1=\"226\" y1=\"50\" x2=\"226\" y2=\"156\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\"/><line x1=\"315\" y1=\"50\" x2=\"315\" y2=\"156\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\"/><circle cx=\"226\" cy=\"78\" r=\"4.5\" fill=\"var(--svg-blue)\"/><circle cx=\"226\" cy=\"78\" r=\"2\" fill=\"var(--svg-red)\"/><text x=\"226\" y=\"46\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">X (第 5 環 +)</text><circle cx=\"315\" cy=\"122\" r=\"4.5\" fill=\"var(--svg-blue)\"/><circle cx=\"315\" cy=\"78\" r=\"4.5\" fill=\"var(--svg-red)\"/><text x=\"315\" y=\"46\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">Y (第 7 環 +)</text><text x=\"232\" y=\"150\" font-size=\"9.5\" fill=\"var(--svg-muted)\">原第3環(+)</text><text x=\"318\" y=\"150\" font-size=\"9.5\" fill=\"var(--svg-muted)\">原第4環(−)</text><rect x=\"36\" y=\"164\" width=\"348\" height=\"36\" rx=\"6\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\"/><text x=\"210\" y=\"180\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">實線 (f)：4 環，X 與 Y 分處第 3、4 環（反相）</text><text x=\"210\" y=\"194\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">虛線 (2f)：8 環，X 與 Y 同處奇數環（第 5、7 環）⇒ 同相！</text></svg>"
      },
      sim: {
        path: "../transverse_wave.html",
        title: "橫波頻率與波長關係模擬",
        hint: "在波速固定下將頻率加倍，觀察波長減半對空間相位分佈的影響。"
      }
    },
    {
      num: 19,
      title: "凸透鏡焦距內主軸上物體所發光線的折射路徑",
      topic: "waves",
      subtopic: "凸透鏡光線圖與虛像",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 C3", expr: "\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}", must: false }
      ],
      steps: [
        "由圖可見，主軸上的物體 \\(O\\) 位於焦點 \\(F\\) 與凸透鏡光心之間，即物距小於焦距（\\(u \\lt f\\)）。",
        "根據透鏡公式 \\(\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} \\lt 0\\)，像距 \\(v\\) 為負值，表示經凸透鏡折射後形成一個位於同側（物體 \\(O\\) 左側）的虛像。",
        "雖然凸透鏡具會聚作用（使光線向主軸方向偏折），但由於物體在焦點以內，入射光線過於發散，折射後仍保持發散狀態（向上右方繼續遠離主軸），只是發散程度比原入射光線 \\(X\\) 較小，反向延長後交於主軸上 \\(O\\) 的左側。",
        "檢視四條出射線：只有光線 \\(P\\) 經向下微折後仍向上方發散，故 \\(P\\) 正確。"
      ],
      options: {
        A: "正確。光線 \\(P\\) 較入射線 \\(X\\) 略向主軸偏折（凸透鏡會聚效應），但因 \\(u \\lt f\\) 仍呈發散狀，反向延長線形成同側虛像。",
        B: "常見陷阱：平行主軸的出射線 \\(Q\\) 只適用於物體恰好置於焦點 \\(F\\)（\\(u = f\\)）的情況。",
        C: "常見陷阱：出射線 \\(R\\) 會聚並穿過 \\(F'\\) 右側的主軸，對應物體位於焦點以外（\\(u \\gt f\\)）成實像的情況。",
        D: "錯誤。出射線 \\(S\\) 竟於焦點 \\(F'\\) 之前便穿過主軸；任何來自左側實物的發散光線經凸透鏡後都不可能比平行光（焦點在 \\(F'\\)）更早會聚。"
      },
      tip: "記住凸透鏡的「焦點分界」：\\(u \\gt f\\) 折完會向下會聚過主軸（於 \\(F'\\) 以外）；\\(u = f\\) 折完變平行主軸；\\(u \\lt f\\) 折完雖彎向主軸但依然向上發散！",
      svg: {
        caption: "原創分析圖：物體位於凸透鏡焦距內 (u < f) 之折射光線 P 與其他邊界情況比較",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q19-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y24q19-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-green)\"/></marker></defs><line x1=\"18\" y1=\"122\" x2=\"402\" y2=\"122\" stroke=\"var(--svg-ink)\" stroke-width=\"1.4\"/><text x=\"398\" y=\"136\" font-size=\"10\" text-anchor=\"end\" fill=\"var(--svg-muted)\">主軸</text><ellipse cx=\"200\" cy=\"122\" rx=\"6\" ry=\"64\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-blue)\" stroke-width=\"1.8\"/><line x1=\"110\" y1=\"117\" x2=\"110\" y2=\"127\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><text x=\"110\" y=\"141\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">F</text><line x1=\"290\" y1=\"117\" x2=\"290\" y2=\"127\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><text x=\"290\" y=\"141\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">F'</text><circle cx=\"155\" cy=\"122\" r=\"3.8\" fill=\"var(--svg-red)\"/><text x=\"155\" y=\"141\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">O (u &lt; f)</text><circle cx=\"110\" cy=\"122\" r=\"3.2\" fill=\"var(--svg-green)\"/><text x=\"82\" y=\"114\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-green)\">虛像 I</text><line x1=\"155\" y1=\"122\" x2=\"200\" y2=\"78\" stroke=\"var(--svg-blue)\" stroke-width=\"2.2\" marker-end=\"url(#y24q19-b)\"/><text x=\"170\" y=\"92\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-blue)\">X</text><line x1=\"200\" y1=\"78\" x2=\"240\" y2=\"39\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><text x=\"244\" y=\"38\" font-size=\"9.5\" fill=\"var(--svg-muted)\">原方向 (無偏折)</text><line x1=\"110\" y1=\"122\" x2=\"200\" y2=\"78\" stroke=\"var(--svg-green)\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><line x1=\"200\" y1=\"78\" x2=\"365\" y2=\"18\" stroke=\"var(--svg-green)\" stroke-width=\"2.4\" marker-end=\"url(#y24q19-g)\"/><text x=\"372\" y=\"22\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-green)\">P ✓ (u &lt; f)</text><line x1=\"200\" y1=\"78\" x2=\"365\" y2=\"78\" stroke=\"var(--svg-muted)\" stroke-width=\"1.3\" stroke-dasharray=\"4,4\"/><text x=\"370\" y=\"81\" font-size=\"10\" fill=\"var(--svg-muted)\">Q (u = f)</text><line x1=\"200\" y1=\"78\" x2=\"365\" y2=\"114\" stroke=\"var(--svg-muted)\" stroke-width=\"1.3\" stroke-dasharray=\"4,4\"/><text x=\"370\" y=\"116\" font-size=\"10\" fill=\"var(--svg-muted)\">R (u &gt; f)</text><rect x=\"22\" y=\"158\" width=\"376\" height=\"40\" rx=\"6\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\"/><text x=\"210\" y=\"175\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">凸透鏡令光線向主軸偏折，但 u &lt; f 時出射線仍發散（反向交於同側虛像 I）</text><text x=\"210\" y=\"190\" font-size=\"10\" text-anchor=\"middle\" fill=\"var(--svg-green)\">⇒ 僅光線 P 同時符合「向主軸偏折」與「保持發散」兩條件</text></svg>"
      },
      sim: {
        path: "../lens_ray_diagram.html",
        title: "透鏡光線圖與虛像模擬",
        hint: "把物體移入凸透鏡焦距 F 以內，觀察折射光線發散並反向延長形成同側虛像。"
      }
    },
    {
      num: 20,
      title: "凹透鏡放大率與焦距計算（實正虛負符號規定）",
      topic: "waves",
      subtopic: "透鏡方程與線性放大率",
      extended: true,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 C3", expr: "\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}", must: false },
        { code: "必背公式", expr: "m = \\frac{h_i}{h_o} = \\frac{|v|}{u}", must: true }
      ],
      steps: [
        "凹透鏡對任何實物均只會成正立、縮小的虛像。先由像高與物高求出線性放大率：\\[m = \\frac{h_i}{h_o} = \\frac{8\\text{ cm}}{10\\text{ cm}} = 0.8\\]",
        "由 \\(m = \\frac{|v|}{u}\\) 求出像距量值：\\[|v| = m u = 0.8 \\times 20 = 16\\text{ cm}\\]",
        "套用「實正虛負」符號規定：實物 \\(u = +20\\text{ cm}\\)，虛像 \\(v = -16\\text{ cm}\\)。代入單薄透鏡方程：\\[\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{20} + \\frac{1}{-16} = \\frac{4 - 5}{80} = -\\frac{1}{80}\\text{ cm}^{-1}\\]",
        "解得 \\(f = -80\\text{ cm}\\)（負號印證其為凹透鏡），故凹透鏡的焦距量值為 \\(80\\text{ cm}\\)。"
      ],
      options: {
        A: "常見錯誤：誤把物高 \\(10\\text{ cm}\\) 與像高 \\(8\\text{ cm}\\) 直接當作物距和像距代入 \\(\\frac{1}{10} + \\frac{1}{8}\\)，計得 \\(4.4\\text{ cm}\\)。",
        B: "最常見陷阱：忘記凹透鏡所成的是虛像須取負號，誤代 \\(v = +16\\text{ cm}\\)，算得 \\(\\frac{1}{20} + \\frac{1}{16} \\implies f = 8.9\\text{ cm}\\)。",
        C: "錯誤。同樣誤用物高與像高作倒數相減 \\(\\frac{1}{8} - \\frac{1}{10} = \\frac{1}{40}\\)，得出 \\(40\\text{ cm}\\)。",
        D: "正確。代入 \\(u = +20\\text{ cm}\\)、\\(v = -16\\text{ cm}\\)，算得焦距 \\(|f| = 80\\text{ cm}\\)。"
      },
      tip: "凹透鏡計算雙重自檢：一是像距 \\(v\\) 必帶負號，二是算出的焦距 \\(f\\) 必須是負數！若得出正 \\(f\\)（如選項 B），立即知道漏了負號。",
      svg: null,
      sim: {
        path: "../sims/ray-diagram-lens.html",
        title: "凹凸透鏡成像與透鏡方程模擬",
        hint: "切換至凹透鏡並調整物距與焦距，驗證縮小虛像的像距與放大率計算。"
      }
    },
    {
      num: 21,
      title: "微波的電磁波性質與日常應用辨析",
      topic: "waves",
      subtopic: "電磁波譜",
      extended: false,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "電磁波常數", expr: "c = 3.00 \\times 10^8\\text{ m s}^{-1}", must: false }
      ],
      steps: [
        "微波位於電磁波譜中無線電波與紅外線之間（波長約 \\(1\\text{ mm}\\) 至 \\(1\\text{ m}\\)），屬橫向電磁波。",
        "所有電磁波在真空中均以相同光速 \\(c = 3.00 \\times 10^8\\text{ m s}^{-1}\\) 傳播，且微波能穿透大氣雲層並從金屬機身反射，廣泛應用於雷達及衛星通訊。",
        "人類肉眼僅能感應波長約 \\(400\\text{–}700\\text{ nm}\\) 的可見光，故微波無法以肉眼看到。本題要求選出不正確的描述，答案為 B。"
      ],
      options: {
        A: "敘述正確：微波確實屬於電磁波譜的一員。",
        B: "敘述不正確（本題答案）：微波波長遠長於可見光，肉眼完全看不見。",
        C: "敘述正確：所有電磁波於真空中均以光速 \\(c\\) 傳播。",
        D: "敘述正確：雷達透過發射及接收反射回來的微波脈衝以測距及偵測飛機位置。"
      },
      tip: "做概念題務必圈起題幹中的「不正確」字眼，避免看慣選正確項而錯選 A 或 C！",
      svg: null,
      sim: null
    },
    {
      num: 22,
      title: "示波器樂音波形的音調（基頻）與響度（振幅）比較",
      topic: "waves",
      subtopic: "聲波特性與示波器波形",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "聲波特性", expr: "\\text{音調} \\leftrightarrow f = \\frac{1}{T},\\quad \\text{響度} \\leftrightarrow A", must: true }
      ],
      steps: [
        "兩幅示波器（CRO）圖像採用相同的時間軸（時基）與強度軸（縱向靈敏度），因此可直接數方格比較週期 \\(T\\) 與振幅 \\(A\\)。",
        "比較音調（取決於重複波形的基頻 \\(f = 1/T\\)）：樂音 \\(X\\)（正弦純音）在橫向 \\(8\\) 格內完成 \\(2\\) 個完整週期，故 \\(T_X = 4\\) 格；樂音 \\(Y\\) 雖含高次諧波（音色不同、表面多小波峰），但細察整個完整圖樣每隔橫向 \\(4\\) 格便完全重複一次，故 \\(T_Y = 4\\) 格 \\(= T_X\\)，兩者基頻相同、音調相同。",
        "比較響度（取決於波形的最大偏離振幅 \\(A\\)）：樂音 \\(X\\) 的波峰高約 \\(0.8\\) 格，而樂音 \\(Y\\) 的波峰高近 \\(2\\) 格，兩者振幅明顯不同，故響度不同（\\(Y\\) 較響亮）。"
      ],
      options: {
        A: "錯誤。正確看出基頻相同，但忽略了 \\(Y\\) 的縱向振幅遠大於 \\(X\\)。",
        B: "正確。兩者完整重複週期同為 \\(4\\) 格（音調相同），但最大振幅明顯不等（響度不同）。",
        C: "錯誤。既把 \\(Y\\) 的諧波細峰誤數成較高音調，又錯判兩者響度相同。",
        D: "最常見陷阱：單憑 \\(Y\\) 波形看起來「更密、尖峰更多」就誤判 \\(Y\\) 音調較高！那些細小起伏只反映泛音結構（決定音色），音調須按「整體圖樣重複一次的週期」判斷。"
      },
      tip: "看複雜樂音的示波器圖時，找「最高的那個主波峰」到「下一個完全一模一樣的主波峰」之間的橫向格數，那才是決定音調的基頻週期 \\(T\\)！",
      svg: null,
      sim: null
    },
    {
      num: 23,
      title: "異號不等量點電荷（+Q 與 −2Q）連線上的電場分佈與零場點",
      topic: "em",
      subtopic: "點電荷電場疊加",
      extended: false,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 D2", expr: "E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}", must: false }
      ],
      steps: [
        "設正電荷 \\(+Q\\) 固定於左側 \\(X\\)，負電荷 \\(-2Q\\) 固定於右側 \\(Y\\)，兩者相距 \\(d\\)。記住正電荷電場背離自身，負電荷電場指向自身。",
        "分析陳述 (1)（\\(X\\) 與 \\(Y\\) 之間區域）：\\(+Q\\) 產生的電場向右（背離 \\(X\\)），\\(-2Q\\) 產生的電場亦向右（指向 \\(Y\\)），兩者方向相同，故 (1) 正確，且此區絕無零場點。",
        "分析陳述 (2)（\\(Y\\) 的右方區域）：設某點在 \\(Y\\) 右側距離 \\(x \\gt 0\\) 處，則 \\(E_{-2Q} = \\frac{2kQ}{x^2}\\)（向左），\\(E_{+Q} = \\frac{kQ}{(d+x)^2}\\)（向右）。因為既 \\(2Q \\gt Q\\) 又 \\(x \\lt d + x\\)，對所有 \\(x \\gt 0\\) 恆有 \\(E_{-2Q} \\gt E_{+Q}\\)，合電場必然永遠向左，故 (2) 正確且此區亦無零場點。",
        "分析陳述 (3)（零場點數目）：僅在 \\(X\\) 的左方（距離 \\(X\\) 為 \\(s \\gt 0\\)）處，兩電場方向相反且較小的 \\(+Q\\) 距離較近，可滿足 \\(\\frac{kQ}{s^2} = \\frac{2kQ}{(s+d)^2}\\)，解得唯一正根 \\(s = (\\sqrt{2}+1)d\\)。因此整條虛線上只有一個合電場為零的點，(3) 錯誤。"
      ],
      options: {
        A: "錯誤。遺漏了正確的陳述 (1)。",
        B: "錯誤。誤以為左右兩側各存在一個零場點，忽略了 \\(Y\\) 右方較近的電荷反而電量更大，無法抵消。",
        C: "正確。陳述 (1) 與 (2) 成立，而零場點只存在於電量較小者（\\(+Q\\)）外側的唯一一點。",
        D: "錯誤。誤信 (3) 有兩個零場點（在代數開方時誤將負根 \\(s = -(\\sqrt{2}-1)d\\) 當成 \\(X, Y\\) 之間的第二個零點，忽略了中段兩場同向相加！）。"
      },
      tip: "兩異號不等量點電荷的「唯一零電場點」必定落在連線外側，且靠近電量較小的那一邊！開方解二次方程時切忌直接算兩個根就當兩個零點，務必核對各區電場方向是否相反。",
      svg: {
        caption: "原創分析圖：+Q 與 −2Q 連線三區域的電場方向疊加與唯一零電場點位置",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q23-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker><marker id=\"y24q23-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y24q23-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-green)\"/></marker></defs><line x1=\"18\" y1=\"98\" x2=\"402\" y2=\"98\" stroke=\"var(--svg-muted)\" stroke-width=\"1.4\" stroke-dasharray=\"5,4\"/><circle cx=\"178\" cy=\"98\" r=\"11\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-red)\" stroke-width=\"2\"/><text x=\"178\" y=\"102\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">+</text><text x=\"178\" y=\"124\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">X (+Q)</text><circle cx=\"294\" cy=\"98\" r=\"11\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-blue)\" stroke-width=\"2\"/><text x=\"294\" y=\"102\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">−</text><text x=\"294\" y=\"124\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">Y (−2Q)</text><circle cx=\"66\" cy=\"98\" r=\"4.5\" fill=\"var(--svg-green)\"/><text x=\"66\" y=\"84\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">唯一零場點</text><line x1=\"60\" y1=\"60\" x2=\"32\" y2=\"60\" stroke=\"var(--svg-red)\" stroke-width=\"1.8\" marker-end=\"url(#y24q23-r)\"/><line x1=\"72\" y1=\"60\" x2=\"100\" y2=\"60\" stroke=\"var(--svg-blue)\" stroke-width=\"1.8\" marker-end=\"url(#y24q23-b)\"/><text x=\"66\" y=\"48\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">E_+Q = E_-2Q</text><line x1=\"214\" y1=\"62\" x2=\"254\" y2=\"62\" stroke=\"var(--svg-red)\" stroke-width=\"1.8\" marker-end=\"url(#y24q23-r)\"/><line x1=\"214\" y1=\"76\" x2=\"254\" y2=\"76\" stroke=\"var(--svg-blue)\" stroke-width=\"1.8\" marker-end=\"url(#y24q23-b)\"/><text x=\"236\" y=\"48\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">(1) 兩場同向右</text><line x1=\"378\" y1=\"62\" x2=\"326\" y2=\"62\" stroke=\"var(--svg-blue)\" stroke-width=\"2.2\" marker-end=\"url(#y24q23-b)\"/><line x1=\"346\" y1=\"76\" x2=\"370\" y2=\"76\" stroke=\"var(--svg-red)\" stroke-width=\"1.5\" marker-end=\"url(#y24q23-r)\"/><text x=\"354\" y=\"48\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">(2) 合場恆向左</text><rect x=\"22\" y=\"142\" width=\"376\" height=\"56\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"210\" y=\"161\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">Y 右方：電量 2Q &gt; Q 且距離更近 ⇒ E_-2Q 永遠大於 E_+Q（無零點）</text><text x=\"210\" y=\"181\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">僅 X 左方 s = (√2 + 1)d 處有一點 E_合 = 0 ⇒ (3) 稱「兩點」錯誤</text></svg>"
      },
      sim: {
        path: "../electrostatics_basic.html",
        title: "點電荷電場線與零場點模擬",
        hint: "擺放 +1 與 −2 電荷，實時檢視連線各段的電場箭頭方向與唯一零場點位置。"
      }
    },
    {
      num: 24,
      title: "四電阻閉合方框網絡中不同端鈕間的最小等效電阻",
      topic: "em",
      subtopic: "串並聯等效電阻",
      extended: false,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 D5", expr: "R = R_1 + R_2", must: false },
        { code: "DSE 表 D6", expr: "\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}", must: false }
      ],
      steps: [
        "四個電阻依序接成閉合迴路 \\(P\\text{–}Q\\text{–}R\\text{–}S\\text{–}P\\)，各邊阻值為 \\(R_{PQ}=2\\,\\Omega\\)、\\(R_{QR}=2\\,\\Omega\\)、\\(R_{RS}=1\\,\\Omega\\)、\\(R_{SP}=1\\,\\Omega\\)，迴路總電阻 \\(R_{\\text{總}} = 6\\,\\Omega\\)。",
        "任取兩端鈕量度時，迴路被分成兩條並聯支路（阻值分別為 \\(R_1\\) 與 \\(R_2 = 6 - R_1\\)），其等效電阻為：\\[R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{R_1 (6 - R_1)}{6}\\]",
        "逐一計算四個選項的等效電阻：\\(PQ\\)：\\(2\\,\\Omega \\parallel 4\\,\\Omega = \\frac{2\\times 4}{6} = 1.33\\,\\Omega\\)；\\(PR\\)：\\(4\\,\\Omega \\parallel 2\\,\\Omega = 1.33\\,\\Omega\\)；\\(PS\\)：\\(1\\,\\Omega \\parallel 5\\,\\Omega = \\frac{1\\times 5}{6} = 0.833\\,\\Omega\\)；\\(QS\\)：\\(3\\,\\Omega \\parallel 3\\,\\Omega = \\frac{3\\times 3}{6} = 1.50\\,\\Omega\\)。",
        "比較可知，\\(PS\\) 兩端鈕間的等效電阻最小（\\(\\frac{5}{6}\\,\\Omega\\)）。"
      ],
      options: {
        A: "錯誤。\\(PQ\\) 兩支路為 \\(2\\,\\Omega\\) 與 \\(4\\,\\Omega\\) 並聯，等效電阻 \\(\\frac{4}{3}\\,\\Omega \\approx 1.33\\,\\Omega\\)。",
        B: "錯誤。\\(PR\\) 兩支路為 \\(4\\,\\Omega\\) 與 \\(2\\,\\Omega\\) 並聯，等效電阻同為 \\(1.33\\,\\Omega\\)。",
        C: "正確。\\(PS\\) 由阻值最小的 \\(1\\,\\Omega\\) 單邊與其餘 \\(5\\,\\Omega\\) 並聯，得最小等效電阻 \\(\\frac{5}{6}\\,\\Omega \\approx 0.833\\,\\Omega\\)。",
        D: "錯誤。\\(QS\\) 將迴路平分為 \\(3\\,\\Omega \\parallel 3\\,\\Omega\\)，等效電阻為 \\(1.50\\,\\Omega\\)，反而是四者之中最大！"
      },
      tip: "閉合電阻環的極值規律：因兩支路之和 \\(R_1 + R_2\\) 固定，乘積 \\(R_1 R_2\\) 在兩邊越懸殊時越小（等效電阻最小，必選單支阻值最小的那對相鄰端鈕），兩邊越接近時越大！",
      svg: null,
      sim: {
        path: "../series_parallel_circuits.html",
        title: "串並聯電路與等效電阻模擬",
        hint: "嘗試組合不同阻值的並聯支路，驗證等效電阻永遠小於最小支路電阻的性質。"
      }
    },
    {
      num: 25,
      title: "開關閉合導致串聯電阻短路時的電錶讀數變化",
      topic: "em",
      subtopic: "串聯電路與短路分析",
      extended: false,
      difficulty: 1,
      ans: "A",
      formulas: [
        { code: "必背公式", expr: "V = IR", must: true }
      ],
      steps: [
        "設電池電動勢為 \\(\\mathcal{E}\\)，兩相同電阻器的電阻均為 \\(R\\)。開關 \\(S\\) 並聯於右側電阻兩端，伏特計則並聯量度左側電阻兩端的電勢差。",
        "當 \\(S\\) 斷開時：兩電阻串聯，總電阻 \\(R_{\\text{總}} = 2R\\)，安培計讀數 \\(I_1 = \\frac{\\mathcal{E}}{2R}\\)，伏特計讀數（左側電阻分壓）\\(V_1 = I_1 R = \\frac{\\mathcal{E}}{2}\\)。",
        "當 \\(S\\) 閉合時：右側電阻被零電阻的閉合開關短路，電流完全繞過右側電阻。電路總電阻驟降為 \\(R_{\\text{總}}' = R\\)。",
        "因此總電流（安培計讀數）增倍至 \\(I_2 = \\frac{\\mathcal{E}}{R} = 2I_1\\)（增加），而左側電阻兩端的電勢差（伏特計讀數）亦增至 \\(V_2 = I_2 R = \\mathcal{E} = 2V_1\\)（增加）。"
      ],
      options: {
        A: "正確。右側電阻被短路後總電阻減半，安培計電流增至兩倍，左側電阻分得整個電源電壓，伏特計讀數亦增至兩倍。",
        B: "常見陷阱：誤以為開關 \\(S\\) 把「整個電路」或把伏特計所測的電阻短路，因而誤判伏特計讀數減少。",
        C: "錯誤。誤將閉合並聯支路當作增加總電阻而令電流減少。",
        D: "錯誤。同時誤判電流與電壓變化方向。"
      },
      tip: "分析開關短路題時，把閉合開關直接想成一條「零電阻導線」，並清楚標出伏特計跨接在哪一個電阻上：被短路的那個電壓變零，未被短路的串聯電阻電流上升、分壓反而上升！",
      svg: null,
      sim: {
        path: "../series_parallel_circuits.html",
        title: "串並聯電路與短路效應模擬",
        hint: "觀察當串聯電路中其中一個電阻被旁路短路時，總電流與另一電阻電壓的變化。"
      }
    },
    {
      num: 26,
      title: "互相垂直載流長直導線之間的磁場與磁力方向",
      topic: "em",
      subtopic: "載流導線磁場與左手定則",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "DSE 表 D9", expr: "F = BIl \\sin\\theta", must: false },
        { code: "DSE 表 D10", expr: "B = \\frac{\\mu_0 I}{2\\pi r}", must: false }
      ],
      steps: [
        "分兩步應用電磁定則，先找出固定導線 \\(PQ\\) 在導線 \\(MN\\) 所處位置產生的磁場方向，再求 \\(MN\\) 所受磁力方向。",
        "第一步（右手握拳定則）：導線 \\(PQ\\) 的電流 \\(I_1\\) 豎直向上（由 \\(Q\\) 指向 \\(P\\)）。右手拇指指向上方，四指在 \\(PQ\\) 的右側（即 \\(MN\\) 所在處）彎曲指入紙面（\\(\\otimes\\)）。",
        "第二步（弗萊明左手定則）：觀察 \\(MN\\) 上的電流 \\(I_2\\)，其方向為水平向左（由 \\(N\\) 指向 \\(M\\)）。伸出左手，食指（磁場 \\(\\vec{B}\\)）指入紙面、中指（電流 \\(I_2\\)）指向左方，則拇指（磁力 \\(\\vec{F}\\)）自然指向紙面下方（\\(\\downarrow\\)）。"
      ],
      options: {
        A: "錯誤。磁力必須同時垂直於電流 \\(I_2\\)（向左）和磁場 \\(\\vec{B}\\)（指入紙面），因此磁力必在紙面內，不可能指出紙面。",
        B: "正確。\\(PQ\\) 在右側產生指入紙面的磁場，配合 \\(MN\\) 向左的電流，由左手定則得磁力向下（\\(\\downarrow\\)）。",
        C: "錯誤。指入紙面的是 \\(PQ\\) 產生的磁場方向，而非 \\(MN\\) 所受的磁力方向！",
        D: "常見失誤：錯用右手代替左手，或看錯 \\(I_2\\) 電流箭頭方向（誤以為向右），令磁力方向完全相反。"
      },
      tip: "兩導線互相作用標準兩步曲：「施場線用右手找 \\(\\vec{B}\\)（\\(\\otimes\\) 或 \\(\\odot\\)）→ 受力線用左手找 \\(\\vec{F}\\)」。切勿在第一步找出磁場指入紙面後就急着選 C！",
      svg: null,
      sim: {
        path: "../sims/magnetic-field-3d.html",
        title: "載流導線三維磁場模擬",
        hint: "觀察長直載流導線周圍的環形磁場分佈，練習配合左手定則判定另一導線受力方向。"
      }
    },
    {
      num: 27,
      title: "勻強磁場區域內圓形線圈的感生電動勢計算",
      topic: "em",
      subtopic: "法拉第電磁感應定律",
      extended: true,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 D12", expr: "\\varepsilon = N\\frac{\\Delta \\Phi}{\\Delta t}", must: false },
        { code: "必背公式", expr: "\\Phi = BA", must: true }
      ],
      steps: [
        "線圈完全處於較大的正方形勻強磁場區域之內，因此穿過線圈的有效磁通量面積 \\(A\\) 僅為圓形線圈本身的面積（而非 \\(10\\text{ cm} \\times 10\\text{ cm}\\) 的正方形磁場面積）。",
        "將圓形線圈半徑換算為國際單位：\\(r = 2\\text{ cm} = 0.02\\text{ m}\\)，線圈面積：\\[A = \\pi r^2 = \\pi (0.02)^2 = 4\\pi \\times 10^{-4}\\text{ m}^2 \\approx 1.257 \\times 10^{-3}\\text{ m}^2\\]",
        "在 \\(\\Delta t = 0.8\\text{ s}\\) 內，磁通量密度變化量值 \\(|\\Delta B| = 5.0 - 3.0 = 2.0\\text{ T}\\)。單匝線圈（\\(N = 1\\)）的感生電動勢量值由法拉第定律給出：\\[|\\varepsilon| = N\\frac{A|\\Delta B|}{\\Delta t} = 1 \\times \\frac{\\pi (0.02)^2 \\times 2.0}{0.8} = \\pi \\times 10^{-3}\\text{ V} \\approx 3.1 \\times 10^{-3}\\text{ V}\\]"
      ],
      options: {
        A: "最常見陷阱：誤把整個正方形磁場面積 \\(0.10 \\times 0.10 = 0.01\\text{ m}^2\\) 代入 \\(\\frac{0.01 \\times 2.0}{0.8} = 2.5 \\times 10^{-2}\\text{ V}\\)。",
        B: "常見失誤：將 \\(2\\text{ cm}\\) 換算為 \\(\\text{m}^2\\) 時小數點移錯一位，得出大 \\(10\\) 倍的 \\(3.1 \\times 10^{-2}\\text{ V}\\)。",
        C: "正確。取線圈面積 \\(\\pi(0.02)^2\\) 與 \\(\\Delta B = 2.0\\text{ T}\\)，算得 \\(3.14 \\times 10^{-3}\\text{ V} \\approx 3.1 \\times 10^{-3}\\text{ V}\\)。",
        D: "錯誤。結果恰好為正確值的兩倍（例如誤用平均磁場 \\(4.0\\text{ T}\\) 代替變化量 \\(2.0\\text{ T}\\)）。"
      },
      tip: "法拉第定律 \\(\\Phi = BA\\) 中的面積 \\(A\\) 永遠取「線圈與磁場重疊的那部分面積」：若磁場比線圈大，取線圈面積；若磁場比線圈小，才取磁場面積。",
      svg: null,
      sim: null
    },
    {
      num: 28,
      title: "交流電（a.c.）與脈動直流電（d.c.）的 I-t 線圖辨識",
      topic: "em",
      subtopic: "交流電定義",
      extended: true,
      difficulty: 1,
      ans: "C",
      formulas: [
        { code: "交流電定義", expr: "\\text{電流方向改變（}I\\text{ 正負號切換）}", must: true }
      ],
      steps: [
        "直流電（d.c.）與交流電（a.c.）的本質區別在於電流方向有否改變（即 \\(I\\text{-}t\\) 圖線有否穿越橫軸 \\(I = 0\\) 令電流出現正負變號），而無關波形是否為正弦曲線或大小有否波動。",
        "檢視圖 (1)：電流雖呈周期性起伏，但整條曲線始終位於橫軸上方（\\(I \\ge 0\\)），從未轉為負值，即電流方向始終不變，故只屬脈動直流電而非交流電。",
        "檢視圖 (2)：電流由正值線性下降並穿過 \\(I = 0\\) 轉為負值，電流方向發生反轉，故代表交流電。",
        "檢視圖 (3)：梯形波周期性地於正值與負值之間切換，電流方向不斷反轉，雖非正弦波但仍屬交流電。"
      ],
      options: {
        A: "錯誤。誤把大小波動的圖 (1) 當成交流電，同時漏選了反轉方向的梯形波圖 (3)。",
        B: "錯誤。誤選未改變方向的脈動直流電圖 (1)，且漏選圖 (2)。",
        C: "正確。只有圖 (2) 與圖 (3) 的電流橫跨 \\(I = 0\\) 軸改變方向，符合交流電定義。",
        D: "最常見陷阱：誤以為「只要電流數值有上下變化（不是水平直線）就是交流電」，其實圖 (1) 因不變方向仍屬直流電。"
      },
      tip: "分辨交流與直流只需一眼看穿橫軸：圖線有跨越時間軸（正負皆有）就是交流電（a.c.）；圖線全程留在同一側（就算波浪起伏）仍只是直流電（d.c.）！",
      svg: null,
      sim: null
    },
    {
      num: 29,
      title: "帶電粒子斜向射入勻強磁場的電荷量值與正負判別",
      topic: "em",
      subtopic: "磁場對運動電荷的作用力",
      extended: true,
      difficulty: 3,
      ans: "B",
      formulas: [
        { code: "DSE 表 D8", expr: "F = BQv \\sin\\theta", must: false }
      ],
      steps: [
        "【陷阱拆解一：夾角 \\(\\theta\\)】公式 \\(F = BQv\\sin\\theta\\) 中的 \\(\\theta\\) 是速度向量 \\(\\vec{v}\\) 與磁場向量 \\(\\vec{B}\\) 之間的夾角。題圖中粒子軌跡位於紙面內，而磁場 \\(\\vec{B}\\) 垂直指出紙面（\\(\\odot\\)），故 \\(\\vec{v}\\) 與 \\(\\vec{B}\\) 處處互相垂直，\\(\\theta = 90^\\circ\\)（\\(\\sin 90^\\circ = 1\\)）！圖中的 \\(30^\\circ\\) 只是軌跡與磁場邊界線的夾角，純屬干擾數據。",
        "計算電荷量值 \\(|Q|\\)：\\[|Q| = \\frac{F}{Bv\\sin 90^\\circ} = \\frac{5.9 \\times 10^{-12}}{0.97 \\times 1.9 \\times 10^7} \\approx 3.20 \\times 10^{-19}\\text{ C} \\approx 3.2 \\times 10^{-19}\\text{ C}\\]",
        "【陷阱拆解二：電荷正負】觀察粒子於磁場內的彎曲方向：粒子由左下射入，於圓弧頂點處速度 \\(\\vec{v}\\) 水平向右（\\(\\rightarrow\\)），同時路徑順時針向下偏轉，代表所受向心磁力 \\(\\vec{F}\\) 指向下方（\\(\\downarrow\\)）。",
        "套用弗萊明左手定則：食指（\\(\\vec{B}\\)）指出紙面（\\(\\odot\\)），拇指（\\(\\vec{F}\\)）指向下方（\\(\\downarrow\\)），中指（等效正電流方向 \\(I\\)）便指向右方（\\(\\rightarrow\\)），與粒子運動方向一致，故該粒子帶正電荷：\\(Q = +3.2 \\times 10^{-19}\\text{ C}\\)。"
      ],
      options: {
        A: "常見失誤：量值計算正確，但左手定則用反（或錯用右手）而將正電荷誤判為負電荷。",
        B: "正確。識別 \\(\\vec{v} \\perp \\vec{B}\\)（不用 \\(\\sin 30^\\circ\\)）求得 \\(3.2 \\times 10^{-19}\\text{ C}\\)，再以左手定則確認帶正電。",
        C: "雙重陷阱：既誤代 \\(\\sin 30^\\circ = 0.5\\) 令量值誤增兩倍至 \\(6.4 \\times 10^{-19}\\text{ C}\\)，又判錯正負號。",
        D: "最常見陷阱：未辨明 \\(\\theta\\) 定義而盲目把圖上 \\(30^\\circ\\) 代入 \\(\\frac{F}{Bv\\sin 30^\\circ} = 6.4 \\times 10^{-19}\\text{ C}\\)。"
      },
      tip: "見到紙面內運動的粒子配「\\(\\otimes\\) 或 \\(\\odot\\)」磁場，\\(\\vec{v}\\) 與 \\(\\vec{B}\\) 必定垂直（\\(\\sin 90^\\circ = 1\\)）！圖中任何標於紙面邊界的入射角（如 \\(30^\\circ\\)）都絕不可代入 \\(F = BQv\\sin\\theta\\)。",
      svg: {
        caption: "原創分析圖：粒子於紙面內垂直穿過指出紙面的磁場（θ = 90° 而非 30°），左手定則判得正電荷",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q29-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y24q29-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker></defs><rect x=\"34\" y=\"20\" width=\"214\" height=\"92\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"1.5\"/><g fill=\"var(--svg-ink)\"><circle cx=\"56\" cy=\"40\" r=\"2.3\"/><circle cx=\"92\" cy=\"40\" r=\"2.3\"/><circle cx=\"128\" cy=\"40\" r=\"2.3\"/><circle cx=\"164\" cy=\"40\" r=\"2.3\"/><circle cx=\"200\" cy=\"40\" r=\"2.3\"/><circle cx=\"232\" cy=\"40\" r=\"2.3\"/><circle cx=\"56\" cy=\"68\" r=\"2.3\"/><circle cx=\"92\" cy=\"68\" r=\"2.3\"/><circle cx=\"128\" cy=\"68\" r=\"2.3\"/><circle cx=\"164\" cy=\"68\" r=\"2.3\"/><circle cx=\"200\" cy=\"68\" r=\"2.3\"/><circle cx=\"232\" cy=\"68\" r=\"2.3\"/><circle cx=\"56\" cy=\"96\" r=\"2.3\"/><circle cx=\"92\" cy=\"96\" r=\"2.3\"/><circle cx=\"128\" cy=\"96\" r=\"2.3\"/><circle cx=\"164\" cy=\"96\" r=\"2.3\"/><circle cx=\"200\" cy=\"96\" r=\"2.3\"/><circle cx=\"232\" cy=\"96\" r=\"2.3\"/></g><text x=\"42\" y=\"32\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-ink)\">B ⊙ (0.97 T 指出紙面)</text><path d=\"M38,144 L94,112 A94,94 0 0,1 188,112 L244,144\" fill=\"none\" stroke=\"var(--svg-blue)\" stroke-width=\"2.2\"/><line x1=\"122\" y1=\"86\" x2=\"172\" y2=\"86\" stroke=\"var(--svg-blue)\" stroke-width=\"2.2\" marker-end=\"url(#y24q29-b)\"/><text x=\"176\" y=\"83\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-blue)\">v (→)</text><line x1=\"141\" y1=\"86\" x2=\"141\" y2=\"136\" stroke=\"var(--svg-red)\" stroke-width=\"2.2\" marker-end=\"url(#y24q29-r)\"/><text x=\"148\" y=\"132\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-red)\">F (↓)</text><path d=\"M64,112 A30,30 0 0,0 68,127\" fill=\"none\" stroke=\"var(--svg-amber)\" stroke-width=\"1.4\"/><text x=\"42\" y=\"128\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-amber)\">30° (干擾!)</text><rect x=\"260\" y=\"20\" width=\"150\" height=\"168\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"335\" y=\"40\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">雙重關鍵檢核</text><text x=\"269\" y=\"63\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-amber)\">1. v 在紙面、B 垂直紙面</text><text x=\"275\" y=\"79\" font-size=\"10\" fill=\"var(--svg-ink)\">⇒ θ = 90° (非 30°!)</text><text x=\"275\" y=\"95\" font-size=\"10\" fill=\"var(--svg-ink)\">|Q| = F/(Bv) = 3.2×10⁻¹⁹ C</text><line x1=\"269\" y1=\"107\" x2=\"400\" y2=\"107\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\"/><text x=\"269\" y=\"126\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-green)\">2. 左手定則（圓弧頂點）</text><text x=\"275\" y=\"142\" font-size=\"10\" fill=\"var(--svg-ink)\">食指 B ⊙，拇指 F ↓</text><text x=\"275\" y=\"158\" font-size=\"10\" fill=\"var(--svg-blue)\">⇒ 中指 I →（與 v 同向）</text><text x=\"275\" y=\"176\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-red)\">∴ Q = +3.2×10⁻¹⁹ C</text></svg>"
      },
      sim: null
    },
    {
      num: 30,
      title: "高壓輸電電纜的電流與功率損耗計算",
      topic: "em",
      subtopic: "高壓輸電與功率損耗",
      extended: true,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 D7", expr: "P = IV = I^2 R", must: false }
      ],
      steps: [
        "先求輸電電纜內的傳輸電流 \\(I\\)：已知輸送總功率 \\(P = 217\\text{ MW} = 217 \\times 10^6\\text{ W}\\)，輸送電壓 \\(V = 132\\text{ kV} = 132 \\times 10^3\\text{ V}\\)：\\[I = \\frac{P}{V} = \\frac{217 \\times 10^6}{132 \\times 10^3} \\approx 1643.9\\text{ A}\\]",
        "計算總長度 \\(40\\text{ km}\\) 電纜的總有效電阻（注意題目已給出「總長度」而非單程距離，無須再乘 \\(2\\)）：\\[R = 0.02\\,\\Omega\\text{ km}^{-1} \\times 40\\text{ km} = 0.80\\,\\Omega\\]",
        "由焦耳發熱功率公式 \\(P_{\\text{耗}} = I^2 R\\) 求出電纜損耗功率：\\[P_{\\text{耗}} = (1643.9)^2 \\times 0.80 \\approx 2.162 \\times 10^6\\text{ W} \\approx 2.16\\text{ MW}\\]"
      ],
      options: {
        A: "正確。由 \\(I = P/V\\) 及 \\(P_{\\text{耗}} = I^2 R\\) 直接算得 \\(2.16\\text{ MW}\\)。",
        B: "錯誤。數值為正確答案的 \\(3\\) 倍（誤乘不適用的因數 \\(3\\)）。",
        C: "錯誤。數值為正確答案的 \\(6\\) 倍。",
        D: "常見失誤：計算 \\(R = 0.02 \\times 40\\) 時小數點移錯一位誤計為 \\(8.0\\,\\Omega\\)，導致功率損耗大 \\(10\\) 倍成 \\(21.6\\text{ MW}\\)。"
      },
      tip: "輸電線耗電計算絕不可誤用 \\(V^2 / R\\)（\\(132\\text{ kV}\\) 是輸送線間電壓，並非單條電纜的電壓降！），必須先算電流 \\(I = P/V\\) 再代 \\(P_{\\text{耗}} = I^2 R\\)。同時要留意題目給的是「電纜總長度」還是「兩地單程距離」。",
      svg: null,
      sim: null
    },
    {
      num: 31,
      title: "家居用電安全：活線保險絲、地線運作與防電震原理",
      topic: "em",
      subtopic: "家居電力與安全裝置",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "安全原則", expr: "\\text{保險絲裝活線；地線防金屬外殼帶電}", must: true }
      ],
      steps: [
        "分析陳述 (1)（所有保險絲都應裝於活線）：正確。若保險絲熔斷，把保險絲裝在活線可徹底切斷電器與高電勢供電端的連接，避免電器內部仍帶高電壓造成觸電危險。",
        "分析陳述 (2)（縱使沒有地線，電器也可運作）：正確。正常運作時，工作電流僅經活線流入、中線流回電源構成完整迴路；地線在正常情況下並無電流，只作故障時的保護旁路。",
        "分析陳述 (3)（電器裝有保險絲可保障人們免受電震）：錯誤。人體觸電致死電流僅約數十毫安（\\(\\text{mA}\\)），遠低於常見保險絲的額定熔斷電流（如 \\(3\\text{ A}\\) 至 \\(13\\text{ A}\\)）；單靠保險絲而不配地線或漏電斷路器，人觸碰漏電外殼時電流不足以熔斷保險絲，無法防止電震。保險絲的主要功用是防止過大電流引致電線過熱起火。"
      ],
      options: {
        A: "正確。只有 (1) 與 (2) 符合香港中學物理家居安全原理。",
        B: "常見陷阱：高估保險絲的防觸電功能，忽略了數安培保險絲無法在致命的毫安級觸電電流下熔斷。",
        C: "錯誤。同時漏選 (1) 並誤信 (3)。",
        D: "常見陷阱：以為凡屬安全裝置的陳述皆正確，未有區分「保險絲防過載起火」與「地線／漏電斷路器防觸電」的不同分工。"
      },
      tip: "家居電路三大安全分工必須分清：保險絲（裝活線）防過載短路過熱起火；地線將金屬外殼接地並引導大故障電流燒斷保險絲以防觸電；沒有地線電器仍可開機，但失去觸電保護！",
      svg: null,
      sim: null
    },
    {
      num: 32,
      title: "放射性核素指數衰變定律與半衰期求取",
      topic: "atomic",
      subtopic: "指數衰變定律與半衰期",
      extended: true,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 E1", expr: "N = N_0 e^{-kt}", must: false },
        { code: "DSE 表 E2", expr: "t_{\\frac{1}{2}} = \\frac{\\ln 2}{k}", must: false },
        { code: "DSE 表 E3", expr: "A = kN", must: false }
      ],
      steps: [
        "首先洞察所問時間的物理意義：放射強度由 \\(600\\text{ Bq}\\) 降至 \\(300\\text{ Bq}\\) 恰好減少一半，因此所求的時間間隔正正等於該核素的一個半衰期 \\(t_{1/2}\\)！",
        "由於 \\(A = kN\\) 與 \\(N = N_0 e^{-kt}\\)，放射強度亦遵從指數衰變定律 \\(A = A_0 e^{-kt}\\)。代入 \\(t = 2.0\\text{ 年}\\) 時 \\(A\\) 由 \\(800\\text{ Bq}\\) 降至 \\(600\\text{ Bq}\\)：\\[600 = 800 e^{-k(2.0)} \\implies e^{-2.0k} = \\frac{3}{4}\\]",
        "兩邊取自然對數求出衰變常數 \\(k\\)：\\[k = -\\frac{\\ln(3/4)}{2.0} = \\frac{\\ln(4/3)}{2.0} \\approx 0.1438\\text{ 年}^{-1}\\]",
        "再求半衰期 \\(t_{1/2}\\)：\\[t_{\\frac{1}{2}} = \\frac{\\ln 2}{k} = \\frac{2.0 \\ln 2}{\\ln(4/3)} \\approx 4.82\\text{ 年} \\approx 4.8\\text{ 年}\\]"
      ],
      options: {
        A: "錯誤。把題中已給出的 \\(2.0\\text{ 年}\\) 直接當作下階段時間。",
        B: "錯誤。誤以不正確的比例或平均法估算衰變時間。",
        C: "最經典陷阱：把指數衰變誤當成勻速線性衰變！誤以為 \\(2.0\\text{ 年}\\) 減少 \\(200\\text{ Bq}\\)（即每年減 \\(100\\text{ Bq}\\)），便推算減去 \\(300\\text{ Bq}\\) 需時 \\(3.0\\text{ 年}\\)，完全忽略放射衰變速率會隨 \\(A\\) 下降而愈來愈慢。",
        D: "正確。由指數衰變定律求得 \\(t_{1/2} = \\frac{2.0\\ln 2}{\\ln(4/3)} \\approx 4.8\\text{ 年}\\)。"
      },
      tip: "放射衰變永遠愈變愈慢！速檢法：首 \\(2\\) 年由 \\(800 \\to 600\\text{ Bq}\\)（變為 \\(\\frac{3}{4}\\)），再過 \\(2\\) 年只會變為 \\(600 \\times \\frac{3}{4} = 450\\text{ Bq}\\)，再過 \\(2\\) 年才變為 \\(337.5\\text{ Bq}\\)（共 \\(4\\) 年仍未跌到 \\(300\\text{ Bq}\\)！），所以答案必定大於 \\(4\\) 年，一眼秒鎖 D！",
      svg: {
        caption: "原創分析圖：指數衰變曲線 vs 線性外推陷阱 — 衰變愈後愈慢，600 → 300 Bq 須時 4.8 年而非 3.0 年",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y24q32-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-ink)\"/></marker></defs><line x1=\"46\" y1=\"182\" x2=\"266\" y2=\"182\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\" marker-end=\"url(#y24q32-arr)\"/><line x1=\"46\" y1=\"182\" x2=\"46\" y2=\"18\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\" marker-end=\"url(#y24q32-arr)\"/><text x=\"38\" y=\"25\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-ink)\">A (Bq)</text><text x=\"262\" y=\"197\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-ink)\">t (年)</text><text x=\"40\" y=\"42\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-ink)\">800</text><text x=\"40\" y=\"78\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-ink)\">600</text><text x=\"40\" y=\"132\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-ink)\">300</text><line x1=\"46\" y1=\"128\" x2=\"240\" y2=\"128\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"38\" x2=\"190\" y2=\"182\" stroke=\"var(--svg-red)\" stroke-width=\"1.6\" stroke-dasharray=\"4,4\"/><circle cx=\"136\" cy=\"128\" r=\"3.5\" fill=\"var(--svg-red)\"/><text x=\"136\" y=\"195\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">5.0</text><path d=\"M46,38 Q112,102 186,128 T252,147\" fill=\"none\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\"/><circle cx=\"46\" cy=\"38\" r=\"3.8\" fill=\"var(--svg-blue)\"/><circle cx=\"82\" cy=\"74\" r=\"3.8\" fill=\"var(--svg-blue)\"/><circle cx=\"186\" cy=\"128\" r=\"4.2\" fill=\"var(--svg-green)\"/><line x1=\"82\" y1=\"74\" x2=\"82\" y2=\"182\" stroke=\"var(--svg-muted)\" stroke-width=\"1.1\" stroke-dasharray=\"2,2\"/><text x=\"82\" y=\"195\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">2.0</text><line x1=\"186\" y1=\"128\" x2=\"186\" y2=\"182\" stroke=\"var(--svg-green)\" stroke-width=\"1.3\" stroke-dasharray=\"2,2\"/><text x=\"186\" y=\"195\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">6.8</text><line x1=\"82\" y1=\"116\" x2=\"186\" y2=\"116\" stroke=\"var(--svg-green)\" stroke-width=\"1.8\"/><text x=\"134\" y=\"111\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">Δt = 4.8 年 (t½)</text><rect x=\"274\" y=\"22\" width=\"136\" height=\"164\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"342\" y=\"42\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">指數衰變速檢</text><text x=\"283\" y=\"65\" font-size=\"10\" fill=\"var(--svg-blue)\">每 2.0 年變為 ×3/4：</text><text x=\"283\" y=\"83\" font-size=\"10\" fill=\"var(--svg-ink)\">• +0 年：600 Bq</text><text x=\"283\" y=\"99\" font-size=\"10\" fill=\"var(--svg-ink)\">• +2 年：450 Bq</text><text x=\"283\" y=\"115\" font-size=\"10\" fill=\"var(--svg-ink)\">• +4 年：337.5 Bq</text><text x=\"283\" y=\"135\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">⇒ 跌至 300 必 &gt; 4 年</text><line x1=\"283\" y1=\"147\" x2=\"400\" y2=\"147\" stroke=\"var(--svg-grid)\" stroke-width=\"1.1\"/><text x=\"283\" y=\"165\" font-size=\"9.8\" fill=\"var(--svg-red)\">紅虛線誤作線性：</text><text x=\"283\" y=\"179\" font-size=\"9.8\" fill=\"var(--svg-red)\">錯計 Δt = 3.0 年 (C)</text></svg>"
      },
      sim: null
    },
    {
      num: 33,
      title: "地下水管漏水追蹤用放射性同位素的選擇（輻射類型與半衰期）",
      topic: "atomic",
      subtopic: "放射性同位素應用與射線穿透力",
      extended: false,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "穿透力比較", expr: "\\gamma \\gg \\beta \\gg \\alpha", must: true }
      ],
      steps: [
        "選擇地下水管檢漏的放射性示蹤劑須同時考慮「輻射穿透能力」與「合適的半衰期」兩大準則。",
        "輻射類型：滲入泥土的示蹤劑所放出的輻射必須能穿透上方厚厚的泥土及路面，才可被地面探測器測到。\\(\\alpha\\) 粒子連一張紙也無法穿透，\\(\\beta\\) 粒子只能穿透數毫米鋁片或極薄泥層，故必須選用穿透力極強的 \\(\\gamma\\) 射線。",
        "半衰期：半衰期需夠長以便注入水流及進行地面掃描（數小時至一兩天最理想），但又不可過長（如數年）以免長期污染食水及泥土。同位素 \\(Q\\) 的半衰期為 \\(36\\text{ 小時}\\) 並放出 \\(\\gamma\\) 輻射，完全切合需要。"
      ],
      options: {
        A: "錯誤。同位素 \\(P\\) 只放出 \\(\\beta\\) 輻射，穿透能力不足以穿過地下厚泥土到達地面。",
        B: "正確。同位素 \\(Q\\) 放出強穿透力的 \\(\\gamma\\) 輻射以供地面偵測，且 \\(36\\text{ 小時}\\) 的半衰期既足夠完成檢漏，又會迅速衰變減少環境殘留。",
        C: "錯誤。同位素 \\(R\\) 只放出穿透力最弱的 \\(\\alpha\\) 粒子，在地下水中即已被完全吸收，地面無法測得，且電離能力極強對水源危害更大。",
        D: "錯誤。同位素 \\(S\\) 僅放出 \\(\\alpha\\) 及 \\(\\beta\\) 輻射（無法穿透泥土），而且 \\(45\\text{ 分鐘}\\) 的半衰期太短，水流尚未抵達裂縫前放射強度便已大幅衰減。"
      },
      tip: "核輻射應用選源口訣：「隔厚物測漏／醫用體內造影用 \\(\\gamma\\)（強穿透、弱電離）配數小時至數天短半衰期；測紙／薄金屬厚度用 \\(\\beta\\)；煙霧警報器用 \\(\\alpha\\) 配長半衰期」。",
      svg: null,
      sim: {
        path: "../alpha_range_air.html",
        title: "α 粒子在空氣中的射程模擬",
        hint: "體驗 α 粒子極弱的穿透能力與極短射程，對照為何地下檢漏必須採用 γ 輻射。"
      }
    }
  ]
};
