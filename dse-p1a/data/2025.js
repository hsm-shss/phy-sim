window.DSE_P1A_DATA = window.DSE_P1A_DATA || {};
window.DSE_P1A_DATA["2025"] = {
  year: 2025,
  paperTitle: "2025 HKDSE 物理 — 卷一甲部（多項選擇題）",
  officialKeyVerified: true,
  summaryNote: "共 33 題多項選擇題（第 1–33 題），全卷答案已核對考評局官方答案，涵蓋五大必修課題（熱和氣體 3 題、力和運動 9 題、波動 9 題、電和磁 9 題、放射現象和核能 3 題），其中 10 題屬延展課程（*）。",
  questions: [
    {
      num: 1,
      title: "等量供熱下的溫度升幅與熱容量比較",
      topic: "heat",
      subtopic: "比熱容量與熱容量",
      extended: false,
      difficulty: 1,
      ans: "C",
      formulas: [
        { code: "DSE 表 A1", expr: "E = mc\\Delta T", must: false },
        { code: "必背公式", expr: "C = mc", must: true }
      ],
      steps: [
        "由熱能轉移公式 \\(E = mc\\Delta T\\) 可得，溫度升幅為 \\[\\Delta T = \\frac{E}{mc} = \\frac{E}{C}\\] 其中 \\(C = mc\\) 為物體的熱容量。",
        "由於供應予四種物質的能量 \\(E\\) 相同，故熱容量 \\(mc\\) 最小的物質，其溫度升幅 \\(\\Delta T\\) 最大。",
        "逐一計算各物質的熱容量 \\(C = mc\\)：\\(P\\)：\\(2 \\times 4200 = 8400\\text{ J }^\\circ\\text{C}^{-1}\\)；\\(Q\\)：\\(3 \\times 2100 = 6300\\text{ J }^\\circ\\text{C}^{-1}\\)；\\(R\\)：\\(4 \\times 900 = 3600\\text{ J }^\\circ\\text{C}^{-1}\\)；\\(S\\)：\\(5 \\times 840 = 4200\\text{ J }^\\circ\\text{C}^{-1}\\)。",
        "比較四者，物質 \\(R\\) 的熱容量最小（\\(3600\\text{ J }^\\circ\\text{C}^{-1}\\)），因此溫度上升最多。"
      ],
      options: {
        A: "物質 \\(P\\) 質量雖最小，但其比熱容量高達 \\(4200\\text{ J kg}^{-1}\\,{}^\\circ\\text{C}^{-1}\\)，乘積 \\(mc = 8400\\text{ J }^\\circ\\text{C}^{-1}\\) 反而是四者最大，溫度升幅最小。",
        B: "物質 \\(Q\\) 的熱容量為 \\(6300\\text{ J }^\\circ\\text{C}^{-1}\\)，並非最小。",
        C: "正確。物質 \\(R\\) 的乘積 \\(mc = 3600\\text{ J }^\\circ\\text{C}^{-1}\\) 為四者最小，故在相同供熱下 \\(\\Delta T\\) 最大。",
        D: "常見陷阱：誤以為「比熱容量最小就升溫最多」而忽略質量 \\(m\\)。物質 \\(S\\) 的比熱容量雖最低，但因質量達 \\(5\\text{ kg}\\)，其 \\(mc = 4200\\text{ J }^\\circ\\text{C}^{-1}\\) 仍大於 \\(R\\)。"
      },
      tip: "比較不同物體受熱後的溫升時，必須看「熱容量 \\(C = mc\\)」而非單看比熱容量 \\(c\\) 或單看質量 \\(m\\)。",
      svg: null,
      sim: {
        path: "../sims/specific-heat-capacity.html",
        title: "比熱容量與熱容量模擬",
        hint: "比較不同質量與比熱容量的物質在輸入相同能量後的溫度升幅。"
      }
    },
    {
      num: 2,
      title: "測量冰的熔解比潛熱實驗誤差分析",
      topic: "heat",
      subtopic: "熔解比潛熱與對照實驗",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 A2", expr: "E = l_f \\Delta m", must: false },
        { code: "必背公式", expr: "l_f = \\frac{E}{m_P - m_Q}", must: true }
      ],
      steps: [
        "本實驗利用對照裝置（未通電的漏斗與燒杯 \\(Q\\)）扣除環境傳熱所熔化的冰量，故熔解比潛熱的計算式為 \\[l_f = \\frac{E}{m_P - m_Q}\\] 其中 \\(E\\) 為焦耳計錄得的電能，\\(m_P - m_Q\\) 為單由電熱器熔化的冰的質量。",
        "分析情況 (I)（電熱器未完全被碎冰覆蓋）：電熱器放出的部分熱能會散失到周圍空氣中，並未全部用於熔冰。在焦耳計讀數 \\(E\\) 相同下，實際由電熱器熔化的冰量 \\((m_P - m_Q)\\) 偏小，分母減小令 \\(l_f\\) 的計算值增加（偏高）。",
        "分析情況 (II)（直接採用 \\(m_P\\) 而未減去對照組 \\(m_Q\\)）：由於 \\(m_P\\) 同時包含由環境吸熱熔化的冰水，因此採用的質量 \\(m_P > m_P - m_Q\\)，分母偏大令 \\(l_f\\) 的計算值減少（偏低）。"
      ],
      options: {
        A: "把 (I) 與 (II) 的誤差方向完全對調。",
        B: "錯判情況 (I)：散失熱能不會令計算出的 \\(l_f\\) 偏低，而是使每單位質量熔冰所「記賬」的能量偏高。",
        C: "錯判情況 (II)：未扣除環境熔冰會令分母 \\(\\Delta m\\) 過大，而非過小。",
        D: "正確。散失能量使分子相對偏大（\\(l_f\\) 增加）；忘記扣除對照組水質量使分母偏大（\\(l_f\\) 減少）。"
      },
      tip: "分析實驗誤差口訣：「先寫出計算公式 \\(l_f = E / \\Delta m\\)，再判斷誤差令公式中的分子定分母偏大抑或偏小」，絕不憑直覺猜測。",
      svg: null,
      sim: {
        path: "../Latent_heat.html",
        title: "冰的熔解比潛熱虛擬實驗",
        hint: "親自操作實驗組與對照組漏斗，觀察環境傳熱與散熱對熔解比潛熱計算值的影響。"
      }
    },
    {
      num: 3,
      title: "同溫同壓下二氧化碳與氧氣分子的微觀比較",
      topic: "heat",
      subtopic: "氣體分子運動論",
      extended: true,
      difficulty: 3,
      ans: "B",
      formulas: [
        { code: "DSE 表 A3", expr: "pV = nRT", must: false },
        { code: "DSE 表 A4", expr: "pV = \\frac{1}{3}Nm\\overline{c^2}", must: false },
        { code: "DSE 表 A5", expr: "E_K = \\frac{3RT}{2N_A}", must: false }
      ],
      steps: [
        "兩完全相同的密閉容器體積 \\(V\\) 相同，且兩種氣體同處室溫 \\(T\\) 及大氣壓強 \\(p\\)。由理想氣體方程 \\(pV = nRT\\) 可知，兩容器內的氣體摩爾數 \\(n\\) 及分子數目 \\(N\\) 均相同。",
        "檢驗 (2) 平均動能：由 \\(E_K = \\frac{3RT}{2N_A}\\) 可見，氣體分子的平均動能只取決於絕對溫度 \\(T\\)，與氣體種類無關。兩氣體溫度相同，故平均動能相同，(2) 正確。",
        "檢驗 (1) 方均根速率：由 \\(\\frac{1}{2}mc_{\\text{rms}}^2 = \\frac{3RT}{2N_A}\\) 得 \\(c_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}\\)。因二氧化碳（\\(\\text{CO}_2\\)，摩爾質量約 \\(44\\text{ g mol}^{-1}\\)）比氧氣（\\(\\text{O}_2\\)，約 \\(32\\text{ g mol}^{-1}\\)）重，故 \\(\\text{CO}_2\\) 的 \\(c_{\\text{rms}}\\) 較小，(1) 不相同。",
        "檢驗 (3) 碰撞容器壁的頻率：兩容器分子數密度 \\(N/V\\) 與壁面積相同，但較輕的 \\(\\text{O}_2\\) 分子速率較快，每次碰撞傳遞的動量（\\(\\propto m c_{\\text{rms}} \\propto \\sqrt{m}\\)）較小；為產生相同壓強，\\(\\text{O}_2\\) 必須以更高頻率撞擊容器壁，故 (3) 不相同。"
      ],
      options: {
        A: "錯誤。不同摩爾質量的氣體在同溫下的方均根速率不同，較輕分子移動較快。",
        B: "正確。只有分子平均動能純粹取決於絕對溫度 \\(T\\)，因此兩容器內此量相同。",
        C: "錯誤。方均根速率與撞壁頻率皆與分子質量有關，較輕的氧分子兩者皆較高。",
        D: "常見陷阱：誤以為「壓強相同代表撞壁頻率相同」，忽略了單次碰撞動量改變 \\(\\Delta p \\propto \\sqrt{m}\\) 的差異。"
      },
      tip: "記住分子運動論黃金鏈：同 \\(T\\) \\(\\Rightarrow\\) 同平均動能 \\(E_K\\) \\(\\Rightarrow\\) 質量較輕的氣體 \\(c_{\\text{rms}}\\) 較大、單次撞擊動量較小，若要維持同壓強，撞壁頻率必定較高。",
      svg: null,
      sim: {
        path: "../kinetic_theory_model.html",
        title: "分子動力論模型",
        hint: "比較不同分子質量在相同溫度與壓強下的速率分布與撞壁情況。"
      }
    },
    {
      num: 4,
      title: "等時間間隔滴水與自由落體距離比例",
      topic: "mechanics",
      subtopic: "勻加速直線運動",
      extended: false,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 運動", expr: "s = ut + \\frac{1}{2}at^2", must: false }
      ],
      steps: [
        "設相鄰兩滴水離開屋頂的時間間隔為 \\(\\tau\\)。當第 1 滴水到達地面時，第 4 滴水剛離開屋頂，因此各水滴已下墜的時間分別為：第 4 滴 \\(0\\)、第 3 滴 \\(\\tau\\)、第 2 滴 \\(2\\tau\\)、第 1 滴 \\(3\\tau\\)。",
        "由於水滴從靜止自由下墜（\\(u = 0\\)），下落距離 \\(s = \\frac{1}{2}gt^2 \\propto t^2\\)，故各水滴距屋頂的距離比例為 \\[s_3 : s_2 : s_1 = 1^2 : 2^2 : 3^2 = 1 : 4 : 9\\]",
        "其中第 1 滴下落總距離即屋頂高度 \\(h = s_1 = 9d\\)（設 \\(d = \\frac{1}{2}g\\tau^2\\)），而第 2 滴距屋頂 \\(s_2 = 4d\\)，因此第 2 滴距離地面的高度為 \\[h - s_2 = 9d - 4d = 5d = 4.0\\text{ m}\\]",
        "解得 \\(d = 0.80\\text{ m}\\)，故屋頂總高度為 \\[h = 9d = 9 \\times 0.80 = 7.2\\text{ m}\\]"
      ],
      options: {
        A: "錯誤。未正確對應四滴水之間共有 3 個時間間隔而非 4 個。",
        B: "錯誤。若誤以為第 2 滴距地面為 5 份中的誤算比例或混淆第 2、第 3 滴位置會得出偏低值。",
        C: "正確。由 \\(s \\propto t^2\\) 得第 2 滴距地面佔總高度的 \\(\\frac{9-4}{9} = \\frac{5}{9}\\)，故 \\(h = 4.0 \\times \\frac{9}{5} = 7.2\\text{ m}\\)。",
        D: "錯誤。數值不符合 \\(1 : 3 : 5\\) 的相鄰水滴間距比例關係。"
      },
      tip: "靜止勻加速運動中，連續相等時間間隔內的位移比例必為 \\(1 : 3 : 5 : 7 : \\cdots\\)；數清楚「4 滴水之間只有 3 個間隔」，是避開計錯份數的關鍵。",
      svg: {
        caption: "原創分析圖：等時間間隔自由落體的距離比例（1 : 3 : 5）與總高度求法",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y25q4-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y25q4-arr-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker></defs><rect x=\"16\" y=\"22\" width=\"92\" height=\"16\" rx=\"3\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><text x=\"62\" y=\"34\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">屋頂 (t = 0)</text><line x1=\"16\" y1=\"188\" x2=\"260\" y2=\"188\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><text x=\"46\" y=\"202\" font-size=\"11\" fill=\"var(--svg-muted)\">地面</text><line x1=\"140\" y1=\"28\" x2=\"140\" y2=\"188\" stroke=\"var(--svg-grid)\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/><circle cx=\"140\" cy=\"30\" r=\"4.5\" fill=\"var(--svg-blue)\"/><text x=\"152\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">第 4 滴 (t = 0, s = 0)</text><circle cx=\"140\" cy=\"47.5\" r=\"4.5\" fill=\"var(--svg-blue)\"/><text x=\"152\" y=\"51.5\" font-size=\"11\" fill=\"var(--svg-ink)\">第 3 滴 (t = τ, s = 1d)</text><circle cx=\"140\" cy=\"100\" r=\"5\" fill=\"var(--svg-red)\"/><text x=\"152\" y=\"104\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">第 2 滴 (t = 2τ, s = 4d)</text><circle cx=\"140\" cy=\"188\" r=\"5\" fill=\"var(--svg-green)\"/><text x=\"152\" y=\"184\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">第 1 滴 (t = 3τ, s = 9d)</text><line x1=\"116\" y1=\"30\" x2=\"116\" y2=\"47.5\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\"/><text x=\"110\" y=\"42\" font-size=\"10\" text-anchor=\"end\" fill=\"var(--svg-muted)\">1d</text><line x1=\"116\" y1=\"47.5\" x2=\"116\" y2=\"100\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\"/><text x=\"110\" y=\"77\" font-size=\"10\" text-anchor=\"end\" fill=\"var(--svg-muted)\">3d</text><line x1=\"116\" y1=\"100\" x2=\"116\" y2=\"188\" stroke=\"var(--svg-red)\" stroke-width=\"1.8\" marker-start=\"url(#y25q4-arr-r)\" marker-end=\"url(#y25q4-arr-r)\"/><text x=\"110\" y=\"148\" font-size=\"11\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-red)\">5d = 4.0 m</text><line x1=\"310\" y1=\"30\" x2=\"310\" y2=\"188\" stroke=\"var(--svg-blue)\" stroke-width=\"1.8\" marker-start=\"url(#y25q4-arr)\" marker-end=\"url(#y25q4-arr)\"/><rect x=\"320\" y=\"78\" width=\"92\" height=\"64\" rx=\"6\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-blue)\" stroke-width=\"1.2\"/><text x=\"366\" y=\"97\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">h = 9d</text><text x=\"366\" y=\"114\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">d = 4.0 / 5</text><text x=\"366\" y=\"129\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">= 7.2 m</text></svg>"
      },
      sim: {
        path: "../motion_under_gravity.html",
        title: "自由落體／重力加速度模擬",
        hint: "觀察自由落體在相等時間間隔內下落距離的二次方增長規律。"
      }
    },
    {
      num: 5,
      title: "斜向拉力、摩擦力與功能定理求動能增益",
      topic: "mechanics",
      subtopic: "功、能量與功能定理",
      extended: false,
      difficulty: 1,
      ans: "C",
      formulas: [
        { code: "必背公式", expr: "W = Fs\\cos\\theta", must: true },
        { code: "DSE 表 B4", expr: "E_k = \\frac{1}{2}mv^2", must: false }
      ],
      steps: [
        "將與水平成 \\(60^\\circ\\) 的 \\(10\\text{ N}\\) 拉力分解，沿運動方向（水平方向）的分力為 \\[F_x = 10\\cos 60^\\circ = 10 \\times 0.5 = 5\\text{ N}\\]",
        "方塊在水平方向所受的淨力為拉力的水平分量減去恆定摩擦力：\\[F_{\\text{net}} = F_x - f = 5 - 2 = 3\\text{ N}\\]",
        "由功能定理，淨力所作的功等於方塊的動能增益：\\[\\Delta E_k = W_{\\text{net}} = F_{\\text{net}} \\cdot s = 3 \\times 5 = 15\\text{ J}\\]"
      ],
      options: {
        A: "常見三角函數陷阱：誤用 \\(\\sin 60^\\circ\\) 計算水平分力，得出 \\((10\\sin 60^\\circ - 2)\\times 5 \\approx 33.3\\text{ J}\\)。",
        B: "忘記扣除克服摩擦力所消耗的能量，只計算拉力所作的功 \\(10\\cos 60^\\circ \\times 5 = 25\\text{ J}\\)。",
        C: "正確。拉力作功 \\(25\\text{ J}\\) 減去克服摩擦力作功 \\(2 \\times 5 = 10\\text{ J}\\)，淨得動能 \\(15\\text{ J}\\)。",
        D: "計算出的是克服摩擦力所作的功（\\(2 \\times 5 = 10\\text{ J}\\)），而非方塊的動能增益。"
      },
      tip: "斜向拉力在水平面上拖動物體時，豎直分力與位移垂直不做功；求動能增益緊記「拉力水平功 \\(-\\) 摩擦力功 \\(= \\Delta E_k\\)」。",
      svg: null,
      sim: {
        path: "../sims/newton-2nd-law.html",
        title: "牛頓第二定律與摩擦力模擬",
        hint: "改變外力與摩擦力，觀察淨力如何決定加速度與動能增長。"
      }
    },
    {
      num: 6,
      title: "升降機上升的 v-t 線圖對應鋼索張力 T-t 線圖",
      topic: "mechanics",
      subtopic: "牛頓第二定律與運動線圖",
      extended: false,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 B1", expr: "F = ma", must: false }
      ],
      steps: [
        "取向上為正方向，對上升中的升降機列出牛頓第二定律：\\[T - mg = ma \\implies T = mg + ma\\] 其中加速度 \\(a\\) 等於 \\(v\\text{-}t\\) 線圖的斜率。",
        "第一段（勻加速上升）：\\(v\\text{-}t\\) 圖為正斜率直線，故 \\(a_1 > 0\\) 且恆定，張力為恆定值 \\(T_1 = mg + ma_1 > mg\\)。",
        "第二段（勻速上升）：\\(v\\text{-}t\\) 圖為水平線，故 \\(a_2 = 0\\)，張力降至恆定值 \\(T_2 = mg > 0\\)（並非零！）。",
        "第三段（勻減速上升）：\\(v\\text{-}t\\) 圖為負斜率直線，故 \\(a_3 < 0\\) 且恆定，張力降至較小的正恆定值 \\(T_3 = mg - m|a_3| < mg\\)（鋼索只能拉、不會出現負張力）。因此 \\(T\\text{-}t\\) 圖呈三級下降的正階梯狀。"
      ],
      options: {
        A: "錯誤。直接複製 \\(v\\text{-}t\\) 梯形形狀，混淆了速度與張力的物理意義。",
        B: "極常見陷阱：此為淨力 \\(F_{\\text{net}}\\)（或加速度 \\(a\\)）隨時間變化的線圖，忽略了平衡重力所需的基線張力 \\(mg\\)，誤以為勻速時 \\(T=0\\)、減速時 \\(T<0\\)。",
        C: "正確。三段皆為恆定正張力，滿足 \\(T_1 > T_2(=mg) > T_3 > 0\\)。",
        D: "錯誤。各段加速度恆定，張力應為水平線段而非斜線。"
      },
      tip: "升降機題最常考的失分點是把「張力 \\(T\\)」當成「淨力 \\(ma\\)」：記住 \\(T = mg + ma\\)，整個線圖就是將 \\(a\\text{-}t\\) 圖向上平移一個 \\(mg\\)！",
      svg: {
        caption: "原創分析圖：升降機 v-t 線圖斜率與鋼索張力 T-t 階梯線圖對照（基線 T = mg）",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"36\" y1=\"86\" x2=\"196\" y2=\"86\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><line x1=\"36\" y1=\"86\" x2=\"36\" y2=\"16\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><text x=\"28\" y=\"24\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">v</text><text x=\"190\" y=\"99\" font-size=\"11\" fill=\"var(--svg-ink)\">t</text><text x=\"26\" y=\"92\" font-size=\"10\" fill=\"var(--svg-muted)\">0</text><polyline points=\"36,86 72,32 146,32 182,86\" fill=\"none\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\"/><line x1=\"72\" y1=\"24\" x2=\"72\" y2=\"190\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"146\" y1=\"24\" x2=\"146\" y2=\"190\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><text x=\"54\" y=\"100\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-green)\">a &gt; 0</text><text x=\"109\" y=\"100\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">a = 0</text><text x=\"164\" y=\"100\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-red)\">a &lt; 0</text><line x1=\"36\" y1=\"190\" x2=\"196\" y2=\"190\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><line x1=\"36\" y1=\"190\" x2=\"36\" y2=\"114\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><text x=\"26\" y=\"122\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">T</text><text x=\"190\" y=\"203\" font-size=\"11\" fill=\"var(--svg-ink)\">t</text><line x1=\"36\" y1=\"154\" x2=\"190\" y2=\"154\" stroke=\"var(--svg-amber)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"32\" y=\"157\" font-size=\"9.5\" text-anchor=\"end\" font-weight=\"700\" fill=\"var(--svg-amber)\">mg</text><line x1=\"36\" y1=\"128\" x2=\"72\" y2=\"128\" stroke=\"var(--svg-green)\" stroke-width=\"2.6\"/><line x1=\"72\" y1=\"154\" x2=\"146\" y2=\"154\" stroke=\"var(--svg-blue)\" stroke-width=\"2.6\"/><line x1=\"146\" y1=\"176\" x2=\"182\" y2=\"176\" stroke=\"var(--svg-red)\" stroke-width=\"2.6\"/><line x1=\"72\" y1=\"128\" x2=\"72\" y2=\"154\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\" stroke-dasharray=\"2,2\"/><line x1=\"146\" y1=\"154\" x2=\"146\" y2=\"176\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\" stroke-dasharray=\"2,2\"/><rect x=\"216\" y=\"24\" width=\"192\" height=\"166\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.4\"/><text x=\"312\" y=\"46\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">T = mg + ma</text><text x=\"228\" y=\"74\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">1. 加速上升 (a &gt; 0)</text><text x=\"236\" y=\"90\" font-size=\"10.5\" fill=\"var(--svg-ink)\">T = mg + ma₁ &gt; mg</text><text x=\"228\" y=\"116\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">2. 勻速上升 (a = 0)</text><text x=\"236\" y=\"132\" font-size=\"10.5\" fill=\"var(--svg-ink)\">T = mg &gt; 0（非零！）</text><text x=\"228\" y=\"158\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">3. 減速上升 (a &lt; 0)</text><text x=\"236\" y=\"174\" font-size=\"10.5\" fill=\"var(--svg-ink)\">0 &lt; T = mg − m|a₃| &lt; mg</text></svg>"
      },
      sim: {
        path: "../sims/newton-2nd-law.html",
        title: "牛頓第二定律與加速度模擬",
        hint: "比較淨力、重力與加速度方向對合力方程的影響。"
      }
    },
    {
      num: 7,
      title: "均勻鉸接棒的三力靜力平衡與共點力線",
      topic: "mechanics",
      subtopic: "靜力平衡與力矩",
      extended: false,
      difficulty: 3,
      ans: "C",
      formulas: [
        { code: "DSE 表 B2", expr: "\\tau = Fd", must: false },
        { code: "必背公式", expr: "\\sum F_x = 0,\\; \\sum F_y = 0,\\; \\sum \\tau = 0", must: true }
      ],
      steps: [
        "棒處於靜止，受三個共面非平行力作用：中點向下的重力 \\(W\\)、下端向右的水平力 \\(F\\)，以及上端鉸鏈施加的反作用力 \\(R\\)。",
        "平移平衡（力的平衡）：為抵銷向下的 \\(W\\) 與向右的 \\(F\\)，鉸鏈力 \\(R\\) 必同時具有向上的豎直分量（\\(R_y = W\\)）及向左的水平分量（\\(R_x = F\\)），因此 \\(R\\) 指向左上方。",
        "轉動平衡（共點力定理）：三個非平行力要達成淨力矩為零，其作用線必定相交於同一點 \\(K\\)。延長 \\(W\\)（經棒中點的鉛垂線）與 \\(F\\)（經棒下端的水平線），兩線相交於棒中點正下方、與下端同高的點 \\(K\\)。",
        "因此 \\(R\\) 的作用線必須同時通過上端鉸鏈與交點 \\(K\\)。由幾何可見，此連線比棒身更陡峭（更接近豎直）；亦可用力矩驗證：設棒與豎直夾角為 \\(\\alpha\\)，對上端取力矩得 \\(F(L\\cos\\alpha) = W(\\frac{L}{2}\\sin\\alpha) \\Rightarrow \\frac{R_x}{R_y} = \\frac{F}{W} = \\frac{1}{2}\\tan\\alpha < \\tan\\alpha\\)，證實 \\(R\\) 的方向比棒身更靠近豎直。"
      ],
      options: {
        A: "錯誤。純豎直向上的 \\(R\\) 沒有向左的水平分量，無法抵銷水平力 \\(F\\)。",
        B: "錯誤。純水平向左的 \\(R\\) 沒有向上的豎直分量，無法抵銷重力 \\(W\\)。",
        C: "正確。\\(R\\) 指向左上方且作用線較棒身陡峭，反方向延長後恰好通過 \\(W\\) 與 \\(F\\) 的交點 \\(K\\)，同時滿足力平衡與力矩平衡。",
        D: "極常見陷阱：誤以為鉸鏈反作用力必須沿棒身方向。若 \\(R\\) 沿棒身，對下端取力矩時 \\(R\\) 與 \\(F\\) 均無力矩，\\(W\\) 的順時針力矩將無人抵銷，棒無法靜止。"
      },
      tip: "遇到「剛體受三力靜止平衡」的題目，必用「三力共點定理」：先找出另外兩個已知方向力的作用線交點，第三個力的作用線就必定穿過該交點！",
      svg: {
        caption: "原創分析圖：三力平衡共點交會點 K 決定鉸鏈力 R 的精確方向（較棒身陡峭）",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y25q7-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker><marker id=\"y25q7-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y25q7-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-green)\"/></marker></defs><line x1=\"105\" y1=\"56\" x2=\"215\" y2=\"166\" stroke=\"var(--svg-ink)\" stroke-width=\"7\" stroke-linecap=\"round\" opacity=\"0.22\"/><line x1=\"105\" y1=\"56\" x2=\"215\" y2=\"166\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><circle cx=\"105\" cy=\"56\" r=\"4.5\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><text x=\"116\" y=\"52\" font-size=\"10.5\" fill=\"var(--svg-muted)\">上端鉸鏈</text><circle cx=\"160\" cy=\"111\" r=\"3\" fill=\"var(--svg-ink)\"/><line x1=\"160\" y1=\"111\" x2=\"160\" y2=\"160\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\" marker-end=\"url(#y25q7-b)\"/><text x=\"148\" y=\"144\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-blue)\">W</text><line x1=\"215\" y1=\"166\" x2=\"268\" y2=\"166\" stroke=\"var(--svg-red)\" stroke-width=\"2.4\" marker-end=\"url(#y25q7-r)\"/><text x=\"256\" y=\"158\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-red)\">F</text><line x1=\"160\" y1=\"111\" x2=\"160\" y2=\"174\" stroke=\"var(--svg-blue)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"150\" y1=\"166\" x2=\"215\" y2=\"166\" stroke=\"var(--svg-red)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><circle cx=\"160\" cy=\"166\" r=\"4.5\" fill=\"var(--svg-amber)\"/><text x=\"154\" y=\"184\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">交點 K</text><line x1=\"160\" y1=\"166\" x2=\"105\" y2=\"56\" stroke=\"var(--svg-green)\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><line x1=\"105\" y1=\"56\" x2=\"82\" y2=\"10\" stroke=\"var(--svg-green)\" stroke-width=\"2.6\" marker-end=\"url(#y25q7-g)\"/><text x=\"66\" y=\"28\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-green)\">R（正確）</text><line x1=\"105\" y1=\"56\" x2=\"64\" y2=\"15\" stroke=\"var(--svg-muted)\" stroke-width=\"1.3\" stroke-dasharray=\"3,3\"/><text x=\"14\" y=\"34\" font-size=\"9.5\" fill=\"var(--svg-muted)\">沿棒方向(錯)</text><rect x=\"278\" y=\"26\" width=\"130\" height=\"118\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"343\" y=\"46\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">三力共點條件</text><text x=\"288\" y=\"68\" font-size=\"10\" fill=\"var(--svg-ink)\">1. W 與 F 作用線交於 K</text><text x=\"288\" y=\"88\" font-size=\"10\" fill=\"var(--svg-ink)\">2. R 必經過鉸鏈與 K</text><text x=\"288\" y=\"108\" font-size=\"10\" fill=\"var(--svg-green)\">3. R 比棒身更陡峭</text><text x=\"288\" y=\"128\" font-size=\"10\" fill=\"var(--svg-muted)\">   (tan φ = ½ tan α)</text></svg>"
      },
      sim: {
        path: "../sims/moment.html",
        title: "多支點力矩平衡模擬器",
        hint: "透過力矩平衡條件體驗支點反作用力與力臂的關係。"
      }
    },
    {
      num: 8,
      title: "豎直上拋至零勢能參考面以下之動能與勢能",
      topic: "mechanics",
      subtopic: "機械能守恆與重力勢能",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 B3", expr: "E_p = mgh", must: false },
        { code: "DSE 表 B4", expr: "E_k = \\frac{1}{2}mv^2", must: false }
      ],
      steps: [
        "取起點 \\(O\\) 為重力勢能零點（\\(E_{p,O} = 0\\)），則小球在 \\(O\\) 點的總機械能為 \\[E_{\\text{total}} = \\frac{1}{2}mu^2 + 0 = \\frac{1}{2}mu^2\\]",
        "小球上升至最高點 \\(P\\)（高於 \\(O\\) 距離 \\(H\\)）時動能為零，由機械能守恆得 \\[mgH = \\frac{1}{2}mu^2\\]",
        "當小球下墜至 \\(O\\) 點正下方距離 \\(H\\) 的 \\(Q\\) 點時，高度為 \\(-H\\)，故其重力勢能為 \\[E_{p,Q} = mg(-H) = -mgH\\]",
        "再由機械能守恆求 \\(Q\\) 點動能：\\[E_{k,Q} + E_{p,Q} = E_{\\text{total}} \\implies E_{k,Q} = \\frac{1}{2}mu^2 - (-mgH) = \\frac{1}{2}mu^2 + \\frac{1}{2}mu^2 = mu^2\\]"
      ],
      options: {
        A: "正確。\\(Q\\) 在參考面下方 \\(H\\)，勢能為負值 \\(-mgH\\)；下落所減少的勢能 \\(mgH = \\frac{1}{2}mu^2\\) 全部加到原有動能上，總動能為 \\(mu^2\\)。",
        B: "錯誤。忽略勢能的正負號，誤將低於參考面的重力勢能寫成正數 \\(+mgH\\)。",
        C: "常見陷阱：誤把 \\(Q\\) 點動能當成與起點 \\(O\\) 相同（\\(\\frac{1}{2}mu^2\\)），忘記小球由 \\(O\\) 再向下墜落 \\(H\\) 時速率會繼續增加。",
        D: "動能與勢能皆錯：既忘了額外下落增加的動能，也漏了負號。"
      },
      tip: "當物體低於零勢能參考面時，重力勢能 \\(E_p = mgh\\) 必為負數；亦可由運動學檢驗：從最高點 \\(P\\) 下墜 \\(2H\\) 至 \\(Q\\)，\\(v_Q^2 = 2g(2H) = 2u^2\\)，故 \\(E_{k,Q} = \\frac{1}{2}m(2u^2) = mu^2\\)。",
      svg: null,
      sim: {
        path: "../motion_under_gravity.html",
        title: "豎直上拋與自由落體模擬",
        hint: "觀察物體豎直上拋並落至低於出發點時速率與能量的轉化。"
      }
    },
    {
      num: 9,
      title: "斜面上水平拋射的飛行時間推導",
      topic: "mechanics",
      subtopic: "拋體運動",
      extended: true,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 運動", expr: "s = ut + \\frac{1}{2}at^2", must: false }
      ],
      steps: [
        "將粒子由 \\(X\\) 至 \\(Y\\) 的拋體運動分解為互相獨立的水平（勻速）及豎直（自由落體）分量，設飛行時間為 \\(t\\)：",
        "水平位移 \\(s_x = ut\\)；豎直向下位移 \\(s_y = \\frac{1}{2}gt^2\\)。",
        "由於起點 \\(X\\) 與落點 \\(Y\\) 同在與水平成夾角 \\(\\theta\\) 的斜面上，兩位移滿足幾何關係 \\[\\tan\\theta = \\frac{s_y}{s_x} = \\frac{\\frac{1}{2}gt^2}{ut} = \\frac{gt}{2u}\\]",
        "約去非零因子 \\(t\\) 並整理得飛行時間 \\[t = \\frac{2u\\tan\\theta}{g}\\]"
      ],
      options: {
        A: "錯誤。既把 \\(\\tan\\theta\\) 誤寫成 \\(\\sin\\theta\\)，又把分子係數 \\(2\\) 誤移至分母。",
        B: "常見代數失誤：移項時誤把 \\(\\frac{1}{2}\\) 留於分子或除錯 \\(2\\)，寫成 \\(\\frac{u\\tan\\theta}{2g}\\)。",
        C: "錯誤。誤將水平斜邊與斜面混淆，將 \\(\\tan\\theta = s_y/s_x\\) 寫成 \\(\\sin\\theta\\)。",
        D: "正確。由 \\(\\frac{s_y}{s_x} = \\tan\\theta\\) 直接導出 \\(t = \\frac{2u\\tan\\theta}{g}\\)。"
      },
      tip: "斜面拋體最簡捷的處理是維持「水平 \\(x\\)、豎直 \\(y\\)」坐標軸，用幾何限制式 \\(s_y / s_x = \\tan\\theta\\) 一行即可解出飛行時間，不必旋轉坐標軸。",
      svg: {
        caption: "原創分析圖：斜面水平拋射的水平與豎直位移三角形（tan θ = s_y / s_x）",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y25q9-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker></defs><line x1=\"36\" y1=\"182\" x2=\"390\" y2=\"182\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><line x1=\"44\" y1=\"34\" x2=\"350\" y2=\"182\" stroke=\"var(--svg-ink)\" stroke-width=\"2.2\"/><path d=\"M 86 54 Q 202 54 274 145\" fill=\"none\" stroke=\"var(--svg-red)\" stroke-width=\"2.4\"/><circle cx=\"86\" cy=\"54\" r=\"4\" fill=\"var(--svg-ink)\"/><text x=\"72\" y=\"52\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-ink)\">X</text><circle cx=\"274\" cy=\"145\" r=\"4\" fill=\"var(--svg-red)\"/><text x=\"282\" y=\"142\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-red)\">Y</text><line x1=\"86\" y1=\"54\" x2=\"156\" y2=\"54\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\" marker-end=\"url(#y25q9-b)\"/><text x=\"128\" y=\"45\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-blue)\">u</text><line x1=\"86\" y1=\"54\" x2=\"274\" y2=\"54\" stroke=\"var(--svg-green)\" stroke-width=\"1.6\" stroke-dasharray=\"5,4\"/><text x=\"208\" y=\"44\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">sₓ = ut</text><line x1=\"274\" y1=\"54\" x2=\"274\" y2=\"145\" stroke=\"var(--svg-amber)\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/><text x=\"282\" y=\"104\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">sᵧ = ½gt²</text><path d=\"M 308 182 A 42 42 0 0 1 314 164\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"1.4\"/><text x=\"296\" y=\"176\" font-size=\"11\" fill=\"var(--svg-ink)\">θ</text><path d=\"M 122 54 A 36 36 0 0 1 118 70\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"1.3\"/><text x=\"126\" y=\"69\" font-size=\"10.5\" fill=\"var(--svg-ink)\">θ</text><rect x=\"36\" y=\"114\" width=\"148\" height=\"52\" rx=\"7\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"110\" y=\"134\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">tan θ = sᵧ / sₓ = gt / (2u)</text><text x=\"110\" y=\"154\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">⇒ t = (2u tan θ) / g</text></svg>"
      },
      sim: {
        path: "../sims/projectile-sim.html",
        title: "拋體運動模擬器",
        hint: "設定水平初速，觀察水平位移與豎直位移隨飛行時間的同步變化。"
      }
    },
    {
      num: 10,
      title: "力偶矩守恆與螺絲批手柄直徑的省力原理",
      topic: "mechanics",
      subtopic: "力偶與力矩",
      extended: false,
      difficulty: 1,
      ans: "A",
      formulas: [
        { code: "DSE 表 B2", expr: "\\tau = Fd", must: false }
      ],
      steps: [
        "鬆開螺絲所需的力偶矩（一對大小相等、方向相反的正切力所產生的轉矩）為 \\[\\tau = F_1 d_1 = 10 \\times 0.005 = 0.05\\text{ N m}\\] 其中 \\(d_1 = 0.005\\text{ m}\\) 為兩正切作用力之間的垂直距離（即螺絲槽直徑）。",
        "使用手柄直徑 \\(d_2 = 0.025\\text{ m}\\) 的螺絲批時，只需於手柄施加產生相同力偶矩的一對正切力 \\(F_2\\)：\\[F_2 d_2 = F_1 d_1\\]",
        "代入數值計算：\\[F_2 = 10 \\times \\frac{0.005}{0.025} = 10 \\times \\frac{1}{5} = 2\\text{ N}\\]"
      ],
      options: {
        A: "正確。手柄直徑增至原來的 5 倍，故所需的一對正切作用力減至 \\(10 / 5 = 2\\text{ N}\\)。",
        B: "錯誤。若誤以為每邊只提供一半力矩卻沒有同時對兩端取半徑，容易多乘因子 2 而誤得 \\(4\\text{ N}\\)。",
        C: "錯誤。並未正確計算直徑比 \\(0.025 / 0.005 = 5\\)。",
        D: "錯誤。忽略了較粗手柄增大力臂所帶來的省力效應，誤以為力不變。"
      },
      tip: "力偶的力矩等於「單一個力 \\(\\times\\) 兩力之間的垂直距離（即直徑）」，而非「兩倍的力 \\(\\times\\) 直徑」；左右兩邊同時用直徑或同時用半徑（\\(2 \\times F r = F d\\)）結果完全一致。",
      svg: null,
      sim: {
        path: "../moment_direction.html",
        title: "力矩與轉動效應互動實驗",
        hint: "觀察增大垂直力臂如何以更小的力產生相同大小的力矩。"
      }
    },
    {
      num: 11,
      title: "圓拱橋頂圓周運動的向心力來源",
      topic: "mechanics",
      subtopic: "勻速圓周運動",
      extended: true,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "DSE 表 B6", expr: "F_c = ma_c = \\frac{mv^2}{r}", must: false }
      ],
      steps: [
        "汽車駛經圓拱橋最高點時，所受的真實豎直外力只有兩個：向下的重力 \\(W\\) 及橋面向上的法向反作用力 \\(R\\)。",
        "由於圓拱橋的圓心位於橋面正下方，汽車在橋頂的向心加速度指向圓心（即豎直向下）。",
        "由牛頓第二定律（取向下為正），提供向心力的淨力為 \\[F_c = W - R\\]"
      ],
      options: {
        A: "錯誤。重力向下而法向反作用力向上，兩力方向相反，合力是相減而非相加。",
        B: "正確。圓心在下方，故向下的淨力 \\(W - R\\) 提供向心力（且必滿足 \\(W > R\\)）。",
        C: "錯誤。只有在汽車剛要離地飛起（\\(R = 0\\)）的臨界情況下，向心力才單獨等於 \\(W\\)。",
        D: "錯誤。法向反作用力 \\(R\\) 向上，指向遠離圓心的方向，絕非向心力本身。"
      },
      tip: "緊記 DSE 鐵律：向心力不是一個額外畫出來的力，而是指向圓心方向的「外力淨和」；畫自由體圖（FBD）時只畫 \\(W\\) 與 \\(R\\)，絕不可多畫一支「向心力」箭咀。",
      svg: null,
      sim: {
        path: "../centripetal_force.html",
        title: "向心力互動實驗",
        hint: "探究圓周運動中指向圓心的淨力如何決定向心加速度與運動軌跡。"
      }
    },
    {
      num: 12,
      title: "萬有引力平方反比定律與不同高度的重量",
      topic: "mechanics",
      subtopic: "萬有引力",
      extended: true,
      difficulty: 1,
      ans: "A",
      formulas: [
        { code: "DSE 表 B7", expr: "F = \\frac{Gm_1 m_2}{r^2}", must: false }
      ],
      steps: [
        "物體的重量等於地球對它施加的萬有引力：\\[W = \\frac{GMm}{d^2} \\propto \\frac{1}{d^2}\\] 其中 \\(d\\) 為物體距離地球中心的距離。",
        "題中已直接給出 \\(X\\) 與 \\(Y\\) 距離地球中心分別為 \\(r\\) 與 \\(2r\\)，距離增至原來的 2 倍。",
        "故物體在 \\(Y\\) 點的重量變為 \\[W_Y = W \\left(\\frac{r}{2r}\\right)^2 = \\frac{1}{4}W = 0.25W\\]"
      ],
      options: {
        A: "正確。萬有引力與地心距離的平方成反比，距離倍增令重量減至四分之一。",
        B: "常見陷阱：誤將平方反比當成一次反比，寫成 \\(\\frac{1}{2}W = 0.5W\\)。",
        C: "錯誤。把重量的「減少量」（\\(0.75W\\)）當成 \\(Y\\) 點的剩餘重量。",
        D: "錯誤。誤以為重力場強度 \\(g\\) 在任何高度皆恆定不變。"
      },
      tip: "做引力題必先看清題目給的是「距離地心」還是「距離地面（高度 \\(h\\)）」！本題已直接標明距地球中心為 \\(r\\) 和 \\(2r\\)，直接代入平方反比即可。",
      svg: null,
      sim: null
    },
    {
      num: 13,
      title: "兩塊成直角平面鏡的單次與雙重成像位置分析",
      topic: "waves",
      subtopic: "平面鏡反射與成像",
      extended: false,
      difficulty: 3,
      ans: "B",
      formulas: [
        { code: "必背公式", expr: "\\text{物距} = \\text{像距（沿垂直鏡面方向）}", must: true }
      ],
      steps: [
        "以圖中方格建立坐標系（每大格為 1 單位，左下角為 \\((0,0)\\)）：物體 \\(O\\) 位於 \\((6, 3)\\)；平面鏡 \\(M_1\\) 連接 \\((4,3)\\) 至 \\((5,4)\\)（斜率 \\(+1\\)，反射面朝右下方）；平面鏡 \\(M_2\\) 連接 \\((4,2)\\) 至 \\((5,1)\\)（斜率 \\(-1\\)，反射面朝右上方）。而 \\(P=(3,5)\\)、\\(Q=(1,2)\\)、\\(R=(3,0)\\)。",
        "檢驗 \\(M_1\\) 的單次成像 \\(I_1\\)：由 \\(O(6,3)\\) 沿垂直 \\(M_1\\) 方向（左上 \\(45^\\circ\\)）跨過 \\(M_1\\) 上端 \\((5,4)\\) 走等距離，得出像點 \\(I_1 = (4, 5)\\)。可見 \\(I_1\\) 在 \\(P(3,5)\\) 右方 1 格，因此\\(P\\) 點不會成像！",
        "檢驗 \\(M_2\\) 的單次成像 \\(I_2\\)：由 \\(O(6,3)\\) 沿垂直 \\(M_2\\) 方向（左下 \\(45^\\circ\\)）穿過 \\(M_2\\) 中點 \\((4.5,1.5)\\) 走等距離（1.5 個對角格），恰好落在 \\((3, 0)\\)，即\\(R\\) 點形成一次反射像。",
        "檢驗雙重反射成像 \\(I_{12}\\)：將 \\(I_1(4,5)\\) 視為 \\(M_2\\) 前方的虛物（位於 \\(M_2\\) 反射面一側），對 \\(M_2\\)（延長線 \\(x + y = 6\\)）作垂直對稱，得像點 \\((6-5, 6-4) = (1, 2)\\)，正好位於 \\(Q\\) 點！且從 \\(O\\) 射向 \\(M_1\\) 下半部（\\((4,3)\\) 至 \\((4.4,3.4)\\)）的光線確可反射至 \\(M_2\\) 再射出，反向延長全匯於 \\(Q\\)，故\\(Q\\) 點亦能成像。"
      ],
      options: {
        A: "極常見陷阱：目測以為兩面鏡的單次像必定上下對齊，未仔細數方格便誤以為 \\(P(3,5)\\) 是 \\(O\\) 在 \\(M_1\\) 的像。",
        B: "正確。\\(R\\) 為 \\(O\\) 經 \\(M_2\\) 單次反射的像，\\(Q\\) 為 \\(O\\) 經 \\(M_1\\) 再經 \\(M_2\\) 兩次反射的像；而 \\(M_1\\) 的像在 \\((4,5)\\) 而非 \\(P(3,5)\\)。",
        C: "遺漏了光線先經 \\(M_1\\) 再經 \\(M_2\\) 的兩次反射像 \\(Q\\)。",
        D: "完全看錯對稱位置：\\(P\\) 並非像點，反而是 \\(R\\) 與 \\(Q\\) 才是真正像點。"
      },
      tip: "斜置 \\(45^\\circ\\) 平面鏡作圖必用「數對角格」法：沿垂直鏡面的 \\(45^\\circ\\) 對角線數清物到鏡線（或其延長線）的格數，並在鏡後數相同格數，絕不可靠目測對齊！",
      svg: {
        caption: "原創分析圖：雙 45° 平面鏡方格對稱成像與雙重反射光路（清晰分辨 I₁ 與 P）",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"var(--svg-grid)\" stroke-width=\"1\"><line x1=\"34\" y1=\"20\" x2=\"272\" y2=\"20\"/><line x1=\"34\" y1=\"54\" x2=\"272\" y2=\"54\"/><line x1=\"34\" y1=\"88\" x2=\"272\" y2=\"88\"/><line x1=\"34\" y1=\"122\" x2=\"272\" y2=\"122\"/><line x1=\"34\" y1=\"156\" x2=\"272\" y2=\"156\"/><line x1=\"34\" y1=\"190\" x2=\"272\" y2=\"190\"/><line x1=\"34\" y1=\"20\" x2=\"34\" y2=\"190\"/><line x1=\"68\" y1=\"20\" x2=\"68\" y2=\"190\"/><line x1=\"102\" y1=\"20\" x2=\"102\" y2=\"190\"/><line x1=\"136\" y1=\"20\" x2=\"136\" y2=\"190\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"190\"/><line x1=\"204\" y1=\"20\" x2=\"204\" y2=\"190\"/><line x1=\"238\" y1=\"20\" x2=\"238\" y2=\"190\"/><line x1=\"272\" y1=\"20\" x2=\"272\" y2=\"190\"/></g><line x1=\"170\" y1=\"88\" x2=\"204\" y2=\"54\" stroke=\"var(--svg-ink)\" stroke-width=\"3.2\"/><text x=\"176\" y=\"65\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">M₁</text><line x1=\"170\" y1=\"122\" x2=\"204\" y2=\"156\" stroke=\"var(--svg-ink)\" stroke-width=\"3.2\"/><text x=\"174\" y=\"152\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">M₂</text><line x1=\"238\" y1=\"88\" x2=\"170\" y2=\"20\" stroke=\"var(--svg-blue)\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><line x1=\"238\" y1=\"88\" x2=\"136\" y2=\"190\" stroke=\"var(--svg-green)\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><line x1=\"170\" y1=\"20\" x2=\"68\" y2=\"122\" stroke=\"var(--svg-amber)\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><polyline points=\"238,88 177,81 183,135 244,142\" fill=\"none\" stroke=\"var(--svg-red)\" stroke-width=\"1.8\"/><line x1=\"183\" y1=\"135\" x2=\"68\" y2=\"122\" stroke=\"var(--svg-red)\" stroke-width=\"1.3\" stroke-dasharray=\"3,3\"/><circle cx=\"238\" cy=\"88\" r=\"4.5\" fill=\"var(--svg-ink)\"/><text x=\"246\" y=\"84\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">O</text><circle cx=\"170\" cy=\"20\" r=\"4.5\" fill=\"var(--svg-blue)\"/><text x=\"178\" y=\"17\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-blue)\">I₁(4,5)</text><circle cx=\"136\" cy=\"20\" r=\"4\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-muted)\" stroke-width=\"1.8\"/><text x=\"122\" y=\"16\" font-size=\"10.5\" fill=\"var(--svg-muted)\">P✕</text><circle cx=\"68\" cy=\"122\" r=\"4.5\" fill=\"var(--svg-red)\"/><text x=\"51\" y=\"118\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">Q✓</text><circle cx=\"136\" cy=\"190\" r=\"4.5\" fill=\"var(--svg-green)\"/><text x=\"117\" y=\"186\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">R✓</text><rect x=\"284\" y=\"22\" width=\"126\" height=\"164\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"347\" y=\"42\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">對稱像點總結</text><text x=\"292\" y=\"66\" font-size=\"10\" fill=\"var(--svg-blue)\">• O 對 M₁ → I₁(4,5)</text><text x=\"296\" y=\"82\" font-size=\"9.5\" fill=\"var(--svg-muted)\">  不等於 P(3,5)！</text><text x=\"292\" y=\"106\" font-size=\"10\" fill=\"var(--svg-green)\">• O 對 M₂ → R(3,0)</text><text x=\"296\" y=\"122\" font-size=\"9.5\" fill=\"var(--svg-muted)\">  單次反射像成立</text><text x=\"292\" y=\"146\" font-size=\"10\" fill=\"var(--svg-red)\">• I₁ 對 M₂ → Q(1,2)</text><text x=\"296\" y=\"162\" font-size=\"9.5\" fill=\"var(--svg-muted)\">  紅線實光路成立</text></svg>"
      },
      sim: {
        path: "../mirror_comprehensive_lab.html",
        title: "平面鏡成像綜合互動教學",
        hint: "複習平面鏡「物距等於像距、物像連線垂直鏡面」的核心幾何性質。"
      }
    },
    {
      num: 14,
      title: "三層平行介質的折射與全內反射光速排序",
      topic: "waves",
      subtopic: "折射定律與全內反射",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "必背公式", expr: "n_1\\sin\\theta_1 = n_2\\sin\\theta_2", must: true },
        { code: "必背公式", expr: "n = \\frac{c}{v}", must: true }
      ],
      steps: [
        "比較 \\(X\\) 與 \\(Y\\)：光線由 \\(X\\) 進入 \\(Y\\) 時偏向法線（\\(\\theta_Y < \\theta_X\\)），由斯涅耳定律 \\(n_X\\sin\\theta_X = n_Y\\sin\\theta_Y\\) 可知 \\(n_Y > n_X\\)。",
        "比較 \\(Y\\) 與 \\(Z\\)：光線在 \\(Y\\text{-}Z\\) 界面發生全內反射，必須由光密進光疏，且入射角大於臨界角，即 \\[n_Y\\sin\\theta_Y > n_Z\\sin 90^\\circ = n_Z\\]",
        "關鍵跨層比較 \\(X\\) 與 \\(Z\\)：因兩界面平行，光線射向 \\(Y\\text{-}Z\\) 的入射角正好等於在 \\(Y\\) 中的折射角 \\(\\theta_Y\\)。結合前兩式：\\[n_X > n_X\\sin\\theta_X = n_Y\\sin\\theta_Y > n_Z \\implies n_X > n_Z\\]",
        "綜合折射率大小為 \\(n_Y > n_X > n_Z\\)。由於光在介質中的速率 \\(v = c/n\\) 與折射率成反比，故光速遞降序（由快至慢）為 \\[v_Z > v_X > v_Y \\quad (Z,\\; X,\\; Y)\\]"
      ],
      options: {
        A: "錯誤。既未正確利用 \\(n_X\\sin\\theta_X > n_Z\\) 比較 \\(X\\) 與 \\(Z\\)，又把 \\(Y\\) 錯排在 \\(Z\\) 之前。",
        B: "常見陷阱：得出 \\(n_Y\\) 最大（故 \\(v_Y\\) 最小）後，卻誤判 \\(X\\) 比 \\(Z\\) 更光疏。",
        C: "錯誤。把折射率遞降序與光速遞降序顛倒，\\(Y\\) 的折射率最大，光速理應最慢而非最快。",
        D: "正確。由 \\(n_Y > n_X > n_Z\\) 及 \\(v = c/n\\) 嚴謹推得光速遞降序為 \\(Z, X, Y\\)。"
      },
      tip: "平行多層介質的「斯涅耳不變量」極其好用：每一層的 \\(n\\sin\\theta\\) 皆相等！既然光線能從 \\(X\\) 進來卻不能進入 \\(Z\\)，表示 \\(n_Z < n_X\\sin\\theta_X < n_X\\)，一秒判定 \\(n_Z < n_X\\)。",
      svg: {
        caption: "原創分析圖：平行三介質斯涅耳不變量 n_X sin θ_X = n_Y sin θ_Y > n_Z",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y25q14-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker></defs><rect x=\"24\" y=\"76\" width=\"210\" height=\"64\" fill=\"var(--svg-fill)\"/><line x1=\"24\" y1=\"76\" x2=\"234\" y2=\"76\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><line x1=\"24\" y1=\"140\" x2=\"234\" y2=\"140\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><text x=\"34\" y=\"42\" font-size=\"13\" font-weight=\"700\" fill=\"var(--svg-blue)\">介質 X</text><text x=\"34\" y=\"112\" font-size=\"13\" font-weight=\"700\" fill=\"var(--svg-ink)\">介質 Y</text><text x=\"34\" y=\"174\" font-size=\"13\" font-weight=\"700\" fill=\"var(--svg-green)\">介質 Z</text><line x1=\"114\" y1=\"24\" x2=\"114\" y2=\"130\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"144\" y1=\"86\" x2=\"144\" y2=\"188\" stroke=\"var(--svg-muted)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"62\" y1=\"24\" x2=\"114\" y2=\"76\" stroke=\"var(--svg-red)\" stroke-width=\"2.3\" marker-end=\"url(#y25q14-r)\"/><line x1=\"114\" y1=\"76\" x2=\"144\" y2=\"140\" stroke=\"var(--svg-red)\" stroke-width=\"2.3\" marker-end=\"url(#y25q14-r)\"/><line x1=\"144\" y1=\"140\" x2=\"174\" y2=\"76\" stroke=\"var(--svg-red)\" stroke-width=\"2.3\" marker-end=\"url(#y25q14-r)\"/><text x=\"96\" y=\"50\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">θₓ</text><text x=\"118\" y=\"110\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">θᵧ</text><text x=\"130\" y=\"132\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">θᵧ</text><text x=\"180\" y=\"158\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-red)\">全內反射</text><rect x=\"248\" y=\"24\" width=\"160\" height=\"162\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"328\" y=\"46\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">折射率與光速推論</text><text x=\"258\" y=\"72\" font-size=\"10.5\" fill=\"var(--svg-ink)\">1. θᵧ &lt; θₓ ⇒ nᵧ &gt; nₓ</text><text x=\"258\" y=\"96\" font-size=\"10.5\" fill=\"var(--svg-red)\">2. TIR ⇒ nᵧ sin θᵧ &gt; n_z</text><text x=\"258\" y=\"120\" font-size=\"10.5\" fill=\"var(--svg-blue)\">3. nₓ &gt; nₓ sin θₓ &gt; n_z</text><line x1=\"258\" y1=\"134\" x2=\"398\" y2=\"134\" stroke=\"var(--svg-grid)\" stroke-width=\"1\"/><text x=\"328\" y=\"154\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">nᵧ &gt; nₓ &gt; n_z</text><text x=\"328\" y=\"174\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">光速：v_z &gt; vₓ &gt; vᵧ</text></svg>"
      },
      sim: {
        path: "../refraction_lab_simple.html",
        title: "折射與 Snell 定律（含全內反射）",
        hint: "調校不同介質折射率，驗證光密與光疏介質對偏向法線及全內反射的條件。"
      }
    },
    {
      num: 15,
      title: "聲波（縱波）位移-距離線圖判斷疏密部與粒子速度",
      topic: "waves",
      subtopic: "縱波與聲波",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "必背公式", expr: "v = f\\lambda", must: true }
      ],
      steps: [
        "題中規定沿聲波傳播方向（向右）的位移為正，故位移 \\(s > 0\\) 表示空氣粒子向右偏移，\\(s < 0\\) 表示向左偏移。",
        "分析點 \\(P\\)：位於平衡位置（\\(s = 0\\)），其左方粒子位移為正（向右擠近 \\(P\\)）、右方粒子位移為負（向左擠近 \\(P\\)），故 \\(P\\) 為密部；且粒子正通過平衡位置，速率應為最大（並非瞬時靜止）。",
        "分析點 \\(Q\\)：位於平衡位置（\\(s = 0\\)），其左方粒子位移為負（向左遠離 \\(Q\\)）、右方粒子位移為正（向右遠離 \\(Q\\)），空氣分子向兩側散開，故 \\(Q\\) 處出現疏部。",
        "分析點 \\(R\\)：橫軸上點 \\(R\\) 正對波谷，表示該處空氣粒子處於最大負位移（\\(s = -A\\)），屬於振動端點，故此時為瞬時靜止（速率為零），且其密度為正常氣壓，既非密部亦非疏部。"
      ],
      options: {
        A: "錯誤。\\(P\\) 點空氣粒子位移為零（通過平衡位置），正以最大速率向右運動，並非瞬時靜止。",
        B: "正確。\\(Q\\) 點線圖斜率為正，兩側粒子皆背離 \\(Q\\) 偏移，故 \\(Q\\) 為疏部。",
        C: "錯誤。\\(R\\) 點對應最大負位移（波谷），該處並非密部（密部出現在斜率為負的零位點）。",
        D: "錯誤。\\(R\\) 點粒子處於最大位移處，該瞬間速率為零（瞬時靜止），而非最大速率。"
      },
      tip: "縱波 \\(s\\text{-}x\\) 線圖必殺速記法（正方向 = 傳播方向）：零位點中，斜率向「下（負）」是密部，斜率向「上（正）」是疏部；最大位移（波峰／波谷）處粒子瞬時靜止且氣壓正常！",
      svg: {
        caption: "原創分析圖：縱波位移-距離線圖與空氣分子疏密部及運動狀態對應關係",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y25q15-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker></defs><line x1=\"34\" y1=\"74\" x2=\"396\" y2=\"74\" stroke=\"var(--svg-ink)\" stroke-width=\"1.5\"/><line x1=\"34\" y1=\"16\" x2=\"34\" y2=\"130\" stroke=\"var(--svg-ink)\" stroke-width=\"1.5\"/><text x=\"24\" y=\"24\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">s</text><text x=\"392\" y=\"88\" font-size=\"11\" fill=\"var(--svg-ink)\">x</text><line x1=\"160\" y1=\"20\" x2=\"240\" y2=\"20\" stroke=\"var(--svg-blue)\" stroke-width=\"2\" marker-end=\"url(#y25q15-b)\"/><text x=\"200\" y=\"14\" font-size=\"10\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">傳播方向 (+)</text><path d=\"M 34 34 C 54 34, 62 74, 79 74 C 96 74, 104 114, 124 114 C 144 114, 152 74, 169 74 C 186 74, 194 34, 214 34 C 234 34, 242 74, 259 74 C 276 74, 284 114, 304 114 C 324 114, 332 74, 349 74 C 366 74, 374 34, 394 34\" fill=\"none\" stroke=\"var(--svg-blue)\" stroke-width=\"2.3\"/><line x1=\"79\" y1=\"74\" x2=\"79\" y2=\"168\" stroke=\"var(--svg-red)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"169\" y1=\"74\" x2=\"169\" y2=\"168\" stroke=\"var(--svg-green)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"304\" y1=\"74\" x2=\"304\" y2=\"168\" stroke=\"var(--svg-amber)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><circle cx=\"79\" cy=\"74\" r=\"4\" fill=\"var(--svg-red)\"/><text x=\"86\" y=\"68\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">P</text><circle cx=\"169\" cy=\"74\" r=\"4\" fill=\"var(--svg-green)\"/><text x=\"176\" y=\"68\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">Q</text><circle cx=\"304\" cy=\"74\" r=\"4\" fill=\"var(--svg-amber)\"/><text x=\"311\" y=\"68\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">R</text><circle cx=\"304\" cy=\"114\" r=\"3.5\" fill=\"var(--svg-amber)\"/><rect x=\"34\" y=\"146\" width=\"362\" height=\"26\" rx=\"4\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\"/><g fill=\"var(--svg-ink)\"><circle cx=\"52\" cy=\"159\" r=\"2.5\"/><circle cx=\"66\" cy=\"159\" r=\"2.5\"/><circle cx=\"74\" cy=\"159\" r=\"2.5\"/><circle cx=\"79\" cy=\"159\" r=\"2.5\"/><circle cx=\"84\" cy=\"159\" r=\"2.5\"/><circle cx=\"92\" cy=\"159\" r=\"2.5\"/><circle cx=\"108\" cy=\"159\" r=\"2.5\"/><circle cx=\"134\" cy=\"159\" r=\"2.5\"/><circle cx=\"169\" cy=\"159\" r=\"2.5\"/><circle cx=\"204\" cy=\"159\" r=\"2.5\"/><circle cx=\"230\" cy=\"159\" r=\"2.5\"/><circle cx=\"246\" cy=\"159\" r=\"2.5\"/><circle cx=\"254\" cy=\"159\" r=\"2.5\"/><circle cx=\"259\" cy=\"159\" r=\"2.5\"/><circle cx=\"264\" cy=\"159\" r=\"2.5\"/><circle cx=\"274\" cy=\"159\" r=\"2.5\"/><circle cx=\"294\" cy=\"159\" r=\"2.5\"/><circle cx=\"324\" cy=\"159\" r=\"2.5\"/><circle cx=\"354\" cy=\"159\" r=\"2.5\"/><circle cx=\"380\" cy=\"159\" r=\"2.5\"/></g><text x=\"79\" y=\"190\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">P：密部 (速率最大)</text><text x=\"169\" y=\"190\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">Q：疏部 ✓</text><text x=\"304\" y=\"190\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-amber)\">R：波谷 (瞬時靜止)</text></svg>"
      },
      sim: {
        path: "../longitudinal_wave.html",
        title: "縱波：疏密部互動模擬",
        hint: "同步檢視位移-距離曲線與下方空氣分子疏密分布，加深印象。"
      }
    },
    {
      num: 16,
      title: "同相點波源的不等振幅相消干涉",
      topic: "waves",
      subtopic: "波的疊加與干涉",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "必背公式", expr: "\\Delta d = \\left(n + \\frac{1}{2}\\right)\\lambda \\implies \\text{相消干涉}", must: true }
      ],
      steps: [
        "計算粒子 \\(P\\) 至兩同相振源 \\(S_1\\) 與 \\(S_2\\) 的程差（路徑差）：\\[\\Delta d = |S_2 P - S_1 P| = |8\\text{ cm} - 6\\text{ cm}| = 2\\text{ cm}\\]",
        "將程差以波長 \\(\\lambda = 0.8\\text{ cm}\\) 表示：\\[\\frac{\\Delta d}{\\lambda} = \\frac{2\\text{ cm}}{0.8\\text{ cm}} = 2.5 = \\left(2 + \\frac{1}{2}\\right)\\lambda\\]",
        "因 \\(S_1\\) 與 \\(S_2\\) 同相振動，且程差為半波長的奇數倍，故兩列水波在 \\(P\\) 點反相疊加，產生相消干涉。",
        "兩波到達 \\(P\\) 點時的振幅並不相等（\\(A_1 = 1\\text{ mm}\\)、\\(A_2 = 2\\text{ mm}\\)），不能完全抵銷，合成振盪振幅為兩者之差：\\[A_P = |A_2 - A_1| = |2 - 1| = 1\\text{ mm}\\]"
      ],
      options: {
        A: "極常見陷阱：一見到相消干涉就反射性選 \\(0\\text{ mm}\\)，忘記題目指明兩列波到達 \\(P\\) 時的振幅不相等。",
        B: "正確。反相疊加時合成振幅為 \\(|A_2 - A_1| = 2 - 1 = 1\\text{ mm}\\)。",
        C: "錯誤。未將兩列波進行疊加，直接取了較大一列波的振幅。",
        D: "錯誤。把相消干涉誤判為相長干涉，將兩振幅相加得出 \\(1 + 2 = 3\\text{ mm}\\)。"
      },
      tip: "相消干涉不等於「必定完全靜止」！當兩列波振幅分別為 \\(A_1\\) 和 \\(A_2\\) 時，相長干涉合成振幅為 \\(A_1 + A_2\\)，相消干涉合成振幅為 \\(|A_1 - A_2|\\)。",
      svg: null,
      sim: {
        path: "../sims/wave-interference.html",
        title: "雙源水波干涉模擬",
        hint: "觀察程差為半整數倍波長的位置如何形成相消干涉節線。"
      }
    },
    {
      num: 17,
      title: "衍射光柵分離鈉雙線於第二級的夾角",
      topic: "waves",
      subtopic: "衍射光柵",
      extended: true,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 C2", expr: "d\\sin\\theta = n\\lambda", must: false }
      ],
      steps: [
        "光柵常數（相鄰狹縫間距）為 \\[d = \\frac{1 \\times 10^{-3}\\text{ m}}{600} = 1.6667 \\times 10^{-6}\\text{ m}\\]",
        "對第二級（\\(n = 2\\)）分別代入兩個波長 \\(\\lambda_1 = 589.00\\text{ nm}\\) 及 \\(\\lambda_2 = 589.59\\text{ nm}\\) 於 \\(\\sin\\theta = \\frac{n\\lambda}{d}\\)：",
        "\\[\\sin\\theta_1 = \\frac{2 \\times 589.00 \\times 10^{-9}}{10^{-3}/600} = 0.70680 \\implies \\theta_1 = 44.975^\\circ\\] \\[\\sin\\theta_2 = \\frac{2 \\times 589.59 \\times 10^{-9}}{10^{-3}/600} = 0.70751 \\implies \\theta_2 = 45.033^\\circ\\]",
        "兩譜線於第二級的夾角為 \\[\\Delta\\theta = \\theta_2 - \\theta_1 = 45.033^\\circ - 44.975^\\circ = 0.058^\\circ\\]（全程不四捨五入則得 \\(0.0574^\\circ\\)，對應選項 \\(0.058^\\circ\\)）。"
      ],
      options: {
        A: "正確。分別求出第二級兩個衍射角 \\(\\theta_1\\) 與 \\(\\theta_2\\) 後相減得 \\(0.058^\\circ\\)。",
        B: "極常見數學陷阱：錯誤地直接用 \\(\\arcsin\\left(\\frac{2\\Delta\\lambda}{d}\\right) \\approx 0.041^\\circ\\) 計算，違反 \\(\\sin\\theta_2 - \\sin\\theta_1 \\neq \\sin(\\theta_2 - \\theta_1)\\)。",
        C: "錯誤。誤代第一級 \\(n = 1\\)，計得 \\(\\theta_2 - \\theta_1 \\approx 0.022^\\circ\\)。",
        D: "錯誤。同時誤代 \\(n = 1\\) 並錯用 \\(\\arcsin(\\Delta\\lambda / d) \\approx 0.020^\\circ\\text{–}0.021^\\circ\\)。"
      },
      tip: "求光柵中兩條譜線的夾角時，切忌先將波長相減再代一次 \\(d\\sin(\\Delta\\theta)=n\\Delta\\lambda\\)！必須各自求出 \\(\\theta_1\\) 和 \\(\\theta_2\\)（保留足夠有效數字）後才相減。",
      svg: null,
      sim: {
        path: "../diffraction_grating.html",
        title: "衍射光柵互動實驗",
        hint: "調整光柵刻線密度與波長，觀察高級數譜線的角分離度如何增大。"
      }
    },
    {
      num: 18,
      title: "雙縫干涉圖樣與衍射光柵圖樣特徵比較",
      topic: "waves",
      subtopic: "雙縫干涉與衍射光柵",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 C1", expr: "\\Delta y = \\frac{\\lambda D}{a}", must: false },
        { code: "DSE 表 C2", expr: "d\\sin\\theta = n\\lambda", must: false }
      ],
      steps: [
        "比較一般實驗用雙縫（狹縫間距 \\(a\\) 約 \\(0.1\\text{–}1\\text{ mm}\\)，只有 2 條縫）與衍射光柵（光柵間距 \\(d\\) 約 \\(10^{-6}\\text{ m}\\)，擁有數百至數千條縫）：",
        "檢驗 (1)：因雙縫間距 \\(a \\gg d\\)，根據 \\(\\sin\\theta \\propto 1/d\\)，雙縫干涉條紋間距反而非常窄小，而衍射光柵的亮紋間距寬闊得多。故 (1) 不正確。",
        "檢驗 (2)：衍射光柵的多縫干涉令偏離極大值位置的光束迅速完全相消，所以光柵形成的亮紋比雙縫條紋更銳利、更清晰，亮暗對比強烈。故 (2) 正確。",
        "檢驗 (3)：由於光柵間距 \\(d\\) 極細，各級亮紋張角遠大於雙縫，整個衍射圖樣在屏上展開的總闊度更寬。故 (3) 正確。"
      ],
      options: {
        A: "錯誤。雙縫的條紋間距遠窄於衍射光柵。",
        B: "錯誤。遺漏了正確的敍述 (3)。",
        C: "錯誤。誤判了雙縫與光柵的條紋間距大小關係。",
        D: "正確。衍射光柵同時具有條紋較銳利清晰、條紋間距及整體圖樣更寬闊三大優勢。"
      },
      tip: "雙縫 vs 衍射光柵三要點比較：光柵因 \\(d\\) 極小 \\(\\Rightarrow\\) 條紋間距寬、總圖樣闊；光柵因縫數極多 \\(\\Rightarrow\\) 亮紋極銳利清晰、較明亮，因此量度波長的百分誤差遠低於雙縫。",
      svg: null,
      sim: {
        path: "../diffraction_grating.html",
        title: "衍射光柵與條紋特徵實驗",
        hint: "觀察光柵極細縫距如何令各級亮紋大幅展開並形成銳利譜線。"
      }
    },
    {
      num: 19,
      title: "由焦外物距與焦外像距求凸透鏡焦距",
      topic: "waves",
      subtopic: "透鏡公式",
      extended: true,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 C3", expr: "\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}", must: false }
      ],
      steps: [
        "看清題目給出的距離起點：物體與實像分別位於焦點 \\(F\\) 與 \\(F'\\) 外側 \\(11.0\\text{ cm}\\) 及 \\(40.1\\text{ cm}\\)，而非距離透鏡光心！",
        "設凸透鏡焦距為 \\(f\\)，則實際物距 \\(u = f + 11.0\\)，實像像距 \\(v = f + 40.1\\)（採用實像為正符號約定）。",
        "代入透鏡公式 \\(\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}\\)：\\[\\frac{1}{f + 11.0} + \\frac{1}{f + 40.1} = \\frac{1}{f}\\] 通分整理得 \\(f(2f + 51.1) = f^2 + 51.1f + 11.0 \\times 40.1\\)，化簡即得牛頓透鏡關係式 \\[f^2 = 11.0 \\times 40.1 = 441.1\\]",
        "開平方得焦距 \\[f = \\sqrt{441.1} = 21.00\\text{ cm} \\approx 21.0\\text{ cm}\\]"
      ],
      options: {
        A: "最大陷阱：誤把 \\(11.0\\text{ cm}\\) 和 \\(40.1\\text{ cm}\\) 直接當成 \\(u\\) 和 \\(v\\) 代入透鏡公式，得出 \\(\\left(\\frac{1}{11.0}+\\frac{1}{40.1}\\right)^{-1} = 8.6\\text{ cm}\\)。",
        B: "錯誤。為選項 A 錯誤數值的兩倍（\\(2 \\times 8.63 \\approx 17.3\\text{ cm}\\)）。",
        C: "正確。由 \\(u = f + 11.0\\) 及 \\(v = f + 40.1\\) 推導出 \\(f = \\sqrt{11.0 \\times 40.1} = 21.0\\text{ cm}\\)。",
        D: "錯誤。接近兩距離的算術平均數，不符合幾何平均 \\(f = \\sqrt{x_1 x_2}\\) 的關係。"
      },
      tip: "做透鏡計算題第一件事是檢查「距離由光心量度抑或由焦點量度」！由焦點外量度的距離 \\(x_1, x_2\\) 恆滿足極優雅的關係 \\(x_1 x_2 = f^2\\)，亦可用透鏡公式三行輕鬆導出。",
      svg: {
        caption: "原創分析圖：凸透鏡物距 u = f + x₁、像距 v = f + x₂ 與牛頓關係 f² = x₁x₂",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y25q19-i\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-ink)\"/></marker><marker id=\"y25q19-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-green)\"/></marker></defs><line x1=\"18\" y1=\"104\" x2=\"402\" y2=\"104\" stroke=\"var(--svg-ink)\" stroke-width=\"1.4\" stroke-dasharray=\"5,4\"/><ellipse cx=\"168\" cy=\"104\" rx=\"8\" ry=\"62\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-blue)\" stroke-width=\"2\"/><circle cx=\"108\" cy=\"104\" r=\"3.5\" fill=\"var(--svg-red)\"/><text x=\"108\" y=\"122\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">F</text><circle cx=\"228\" cy=\"104\" r=\"3.5\" fill=\"var(--svg-red)\"/><text x=\"228\" y=\"122\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">F′</text><line x1=\"72\" y1=\"104\" x2=\"72\" y2=\"64\" stroke=\"var(--svg-ink)\" stroke-width=\"2.6\" marker-end=\"url(#y25q19-i)\"/><text x=\"56\" y=\"76\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">物體</text><line x1=\"346\" y1=\"104\" x2=\"346\" y2=\"168\" stroke=\"var(--svg-green)\" stroke-width=\"2.6\" marker-end=\"url(#y25q19-g)\"/><text x=\"362\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">實像</text><polyline points=\"72,64 168,64 346,168\" fill=\"none\" stroke=\"var(--svg-amber)\" stroke-width=\"1.6\"/><line x1=\"72\" y1=\"64\" x2=\"346\" y2=\"168\" stroke=\"var(--svg-blue)\" stroke-width=\"1.4\" opacity=\"0.75\"/><line x1=\"72\" y1=\"136\" x2=\"108\" y2=\"136\" stroke=\"var(--svg-red)\" stroke-width=\"1.6\"/><text x=\"90\" y=\"150\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-red)\">x₁=11.0</text><line x1=\"108\" y1=\"136\" x2=\"168\" y2=\"136\" stroke=\"var(--svg-blue)\" stroke-width=\"1.6\"/><text x=\"138\" y=\"150\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">f</text><line x1=\"168\" y1=\"136\" x2=\"228\" y2=\"136\" stroke=\"var(--svg-blue)\" stroke-width=\"1.6\"/><text x=\"198\" y=\"150\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-blue)\">f</text><line x1=\"228\" y1=\"136\" x2=\"346\" y2=\"136\" stroke=\"var(--svg-green)\" stroke-width=\"1.6\"/><text x=\"287\" y=\"150\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">x₂ = 40.1 cm</text><rect x=\"70\" y=\"172\" width=\"256\" height=\"28\" rx=\"6\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-blue)\" stroke-width=\"1.2\"/><text x=\"198\" y=\"190\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">u = f + 11.0，v = f + 40.1 ⇒ f = √(11.0×40.1) = 21.0 cm</text></svg>"
      },
      sim: {
        path: "../lens_ray_diagram.html",
        title: "薄透鏡光線圖模擬",
        hint: "移動物體位置，檢視焦外距離 (u − f) 與 (v − f) 的乘積是否恆等於 f²。"
      }
    },
    {
      num: 20,
      title: "超聲波由水進入空氣的折射方向與全內反射條件",
      topic: "waves",
      subtopic: "聲波折射與全內反射",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "必背公式", expr: "\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{v_1}{v_2}", must: true }
      ],
      steps: [
        "本題問「哪項敍述不正確」。首先釐清聲波（包括超聲波）在不同介質中的速率：聲波在液體中比氣體中傳播快得多，即 \\(v_{\\text{水}} (\\approx 1500\\text{ m s}^{-1}) > v_{\\text{空氣}} (\\approx 340\\text{ m s}^{-1})\\)。",
        "頻率：波跨越界面折射時，頻率只由波源決定，保持不變（A 正確）。",
        "速率與折射方向：超聲波由水進入空氣後速率減小（B 正確）；由 \\(\\frac{\\sin\\theta_{\\text{水}}}{\\sin\\theta_{\\text{空氣}}} = \\frac{v_{\\text{水}}}{v_{\\text{空氣}}} > 1\\) 得 \\(\\theta_{\\text{空氣}} < \\theta_{\\text{水}}\\)，故折射波束偏向法線（C 正確）。",
        "全內反射條件：全內反射只會發生在波由慢介質射向快介質（即離法線偏折）的情況。超聲波由快介質（水）進入慢介質（空氣），無論入射角多大都不可能達至 \\(90^\\circ\\) 折射角，故不可能發生全內反射（D 不正確）。"
      ],
      options: {
        A: "正確敍述（非本題所選）。波折射時頻率永遠不變。",
        B: "正確敍述（非本題所選）。聲波在空氣中的速率遠小於在水中。",
        C: "正確敍述（非本題所選）。波速減慢時，波束會向法線偏折。",
        D: "此項不正確，故為答案。學生常把「光波由水入空氣可全內反射」的記憶錯套在超聲波上，忽略聲波與光波在水／空氣中的快慢次序正好相反。"
      },
      tip: "超經典「光聲大對決」陷阱：光波是空氣快、水慢；聲波／超聲波剛好相反，是水快、空氣慢！所以超聲波由空氣入水才可能全內反射，由水入空氣絕不會全內反射。",
      svg: null,
      sim: {
        path: "../sims/refraction.html",
        title: "波的折射與波速變化模擬",
        hint: "對比波由快介質進入慢介質（偏向法線）與由慢入快（離法線及全內反射）的差異。"
      }
    },
    {
      num: 21,
      title: "由不同介質波速差異所引致的波動現象",
      topic: "waves",
      subtopic: "反射與折射現象",
      extended: false,
      difficulty: 1,
      ans: "C",
      formulas: [
        { code: "必背公式", expr: "n = \\frac{c}{v}", must: true }
      ],
      steps: [
        "波的速率於不同介質（或不同密度層）中有所改變，會引致折射及色散現象；我們逐項判別其物理成因：",
        "(1) 回聲：由聲波遇上堅硬大障礙物時發生反射而成，全程均在同一介質（空氣）中以相同速率傳播，無關不同介質波速差異。",
        "(2) 彩虹：陽光射入水滴時，因光在空氣與水中速率不同而發生折射，加上不同色光在水中速率各異而產生色散，再經水滴內反射及折射射出形成彩虹，屬於不同介質波速差異的結果。",
        "(3) 海市蜃樓：炎熱路面或海面上方空氣溫度呈層狀分佈，不同密度空氣層中的光速各異，使光線逐漸連續折射（甚至全內反射）彎曲，屬波速隨介質變化所致的現象。"
      ],
      options: {
        A: "錯誤。回聲是純反射現象，不涉及介質波速改變。",
        B: "錯誤。誤將回聲納入，同時漏了彩虹。",
        C: "正確。彩虹與海市蜃樓的核心成因均涉及光在不同介質（或不同溫度空氣層）中速率不同所引起的折射。",
        D: "錯誤。回聲不屬折射現象。"
      },
      tip: "緊記常見波動現象分類：回聲 = 反射；彩虹、海市蜃樓、筷子折曲、池底變淺 = 折射（波速改變）；門縫聽見聲音 = 衍射。",
      svg: null,
      sim: {
        path: "../refraction_lab_simple.html",
        title: "光在不同介質中的折射模擬",
        hint: "觀察光速變化如何導致光線偏折，理解彩虹與海市蜃樓背後的折射原理。"
      }
    },
    {
      num: 22,
      title: "三個懸掛導體輕球兩兩相吸的帶電狀況推論",
      topic: "em",
      subtopic: "靜電感應與電荷作用",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [],
      steps: [
        "靜電吸引的兩種可能機制：① 兩物體帶異性電荷；② 其中一個帶電，另一個電中性（不帶電），藉靜電感應互相吸引。",
        "相反地，若兩個球體皆不帶電則無靜電力；若兩個球體帶同性電荷則必定互相排斥。",
        "題目要求「任意兩個球體彼此靠近時都互相吸引」，共 3 對組合均不可出現「同性相斥」或「兩者皆中性」：",
        "由於自然界只有正、負兩種電荷，因此三個球體最多只能有 1 個帶正電、1 個帶負電，餘下 1 個必為不帶電（中性）。驗算全部 3 對：（正與負）相吸、（正與中性）感應相吸、（負與中性）感應相吸，唯一成立！"
      ],
      options: {
        A: "錯誤。若三個全部帶電，按鴿巢原理必有至少兩個帶同性電荷，該對球體會互相排斥。",
        B: "錯誤。若只有一個帶電，其餘兩個不帶電球體彼此靠近時不會互相吸引。",
        C: "錯誤。兩個帶同性電荷的球體靠近時會互相排斥，違反題意。",
        D: "正確。一正、一負、一中性是令三個輕球兩兩皆互相吸引的唯一組合。"
      },
      tip: "靜電學鐵律：「相斥」能肯定兩物體帶同性電荷；「相吸」則可能是異性電荷，亦可能是一帶電、一中性（靜電感應），因此三球兩兩相吸必為「一正、一負、一中性」。",
      svg: null,
      sim: {
        path: "../sims/electrostatic-induction.html",
        title: "靜電感應與吸引排斥模擬",
        hint: "觀察帶電體靠近中性導體時如何感應出異性近端電荷並產生淨吸引力。"
      }
    },
    {
      num: 23,
      title: "帶負電粒子垂直進入勻強電場的偏轉軌跡與速率變化",
      topic: "em",
      subtopic: "電場與靜電力",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "必背公式", expr: "\\vec{F} = q\\vec{E}", must: true }
      ],
      steps: [
        "電場線向右（即正電荷受力向右），由於粒子 \\(X\\) 帶負電，它所受的恆定靜電力 \\(F = |q|E\\) 方向與電場方向相反，即水平向左。",
        "粒子進入電場時具有向上的初速度 \\(v\\)，同時受到持續向左的恆定淨力，類似重力場中的水平拋射，故粒子會向左彎曲偏轉，沿拋物線軌跡 \\(PR\\) 運動（不會沿直線 \\(PQ\\)）。",
        "分析速率變化：粒子沿原方向（向上）的速度分量 \\(v_y = v\\) 保持不變；向左的速度分量 \\(v_x\\) 則因向左加速而由零不斷增大，故總速率 \\[v_{\\text{total}} = \\sqrt{v_x^2 + v_y^2}\\] 持續增加（亦可由功能觀點理解：向左的電場力推動粒子向左移，對粒子作正功，動能增加）。"
      ],
      options: {
        A: "錯誤。粒子受非零靜電力作用，必偏離直線 \\(PQ\\) 且速率不會保持不變。",
        B: "錯誤。靜電力垂直於初速度方向，不會令粒子維持直線 \\(PQ\\) 運動。",
        C: "常見陷阱：誤將電場與磁場混淆（以為偏轉不加速），或誤判電場力作負功令速率減小。",
        D: "正確。負電荷向左受電場力而沿 \\(PR\\) 偏轉，電場力沿偏轉方向作正功令速率不斷增加。"
      },
      tip: "比較帶電粒子垂直進入「電場」與「磁場」的關鍵分別：勻強電場的靜電力方向恆定且對粒子作正功，軌跡為拋物線、速率增加；勻強磁場的磁力恆垂直速度不做功，軌跡為圓弧、速率不變。",
      svg: null,
      sim: null
    },
    {
      num: 24,
      title: "正方形兩頂點異性點電荷於第四頂點的合電場向量疊加",
      topic: "em",
      subtopic: "點電荷的電場疊加",
      extended: true,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 D2", expr: "E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}", must: false }
      ],
      steps: [
        "正方形 \\(MNOP\\) 邊長為 \\(r\\)，點電荷 \\(+Q\\) 置於左上角 \\(P\\)，\\(-Q\\) 置於右下角 \\(N\\)，求左下角 \\(O\\) 的合電場強度。",
        "分別寫出兩電荷在 \\(O\\) 點產生的分電場（以置於 \\(O\\) 的正試探電荷受力方向判斷）：",
        "① \\(P\\) 處 \\(+Q\\) 距 \\(O\\) 為 \\(r\\)，產生背離 \\(+Q\\)（即豎直向下）的電場，大小 \\(E_P = \\frac{Q}{4\\pi\\varepsilon_0 r^2}\\)。② \\(N\\) 處 \\(-Q\\) 距 \\(O\\) 為 \\(r\\)，產生指向 \\(-Q\\)（即水平向右）的電場，大小 \\(E_N = \\frac{Q}{4\\pi\\varepsilon_0 r^2}\\)。",
        "兩分電場大小相等且互相垂直（夾角 \\(90^\\circ\\)），合電場大小由畢氏定理得 \\[E = \\sqrt{E_P^2 + E_N^2} = \\frac{\\sqrt{2}Q}{4\\pi\\varepsilon_0 r^2}\\] 方向為向右下 \\(45^\\circ\\)，正好與對角線由 \\(P\\) 指向 \\(N\\) 的方向平行。"
      ],
      options: {
        A: "正確。大小為 \\(\\frac{\\sqrt{2}Q}{4\\pi\\varepsilon_0 r^2}\\)，方向向右下 \\(45^\\circ\\)（沿 \\(P\\) 至 \\(N\\) 方向）。",
        B: "錯誤。未用向量合成（畢氏定理），誤取單一分電場的大小。",
        C: "錯誤。方向完全相反：\\(N\\) 至 \\(P\\) 是向左上 \\(45^\\circ\\)，把正、負電荷的場線方向搞反才會得出此項。",
        D: "錯誤。大小與方向皆不正確。"
      },
      tip: "求合電場必先在目標點畫出每一電荷獨立產生的箭咀：「正電荷推開（背離）、負電荷拉近（指向）」，最後才用向量平行四邊形法則合成。",
      svg: {
        caption: "原創分析圖：頂點 O 處的分電場 E_P、E_N 與對角合電場 E（平行於 PN）",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y25q24-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-red)\"/></marker><marker id=\"y25q24-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y25q24-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-green)\"/></marker></defs><rect x=\"74\" y=\"26\" width=\"104\" height=\"104\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><line x1=\"74\" y1=\"26\" x2=\"178\" y2=\"130\" stroke=\"var(--svg-grid)\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><circle cx=\"74\" cy=\"26\" r=\"7\" fill=\"var(--svg-red)\"/><text x=\"74\" y=\"30\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#ffffff\">+</text><text x=\"55\" y=\"28\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">P (+Q)</text><circle cx=\"178\" cy=\"130\" r=\"7\" fill=\"var(--svg-blue)\"/><text x=\"178\" y=\"134\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#ffffff\">−</text><text x=\"190\" y=\"134\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">N (−Q)</text><text x=\"186\" y=\"28\" font-size=\"11\" fill=\"var(--svg-muted)\">M</text><text x=\"58\" y=\"134\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">O</text><text x=\"126\" y=\"20\" font-size=\"10\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">r</text><text x=\"64\" y=\"82\" font-size=\"10\" fill=\"var(--svg-muted)\">r</text><line x1=\"74\" y1=\"130\" x2=\"74\" y2=\"190\" stroke=\"var(--svg-red)\" stroke-width=\"2.4\" marker-end=\"url(#y25q24-r)\"/><text x=\"46\" y=\"174\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-red)\">E_P</text><line x1=\"74\" y1=\"130\" x2=\"134\" y2=\"130\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\" marker-end=\"url(#y25q24-b)\"/><text x=\"104\" y=\"122\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">E_N</text><line x1=\"134\" y1=\"130\" x2=\"134\" y2=\"190\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"74\" y1=\"190\" x2=\"134\" y2=\"190\" stroke=\"var(--svg-grid)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"74\" y1=\"130\" x2=\"132\" y2=\"188\" stroke=\"var(--svg-green)\" stroke-width=\"2.8\" marker-end=\"url(#y25q24-g)\"/><text x=\"142\" y=\"188\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-green)\">合電場 E</text><rect x=\"236\" y=\"32\" width=\"172\" height=\"146\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"322\" y=\"54\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">點 O 的向量合成</text><text x=\"246\" y=\"78\" font-size=\"10.5\" fill=\"var(--svg-red)\">• E_P：背離 +Q（向下）</text><text x=\"246\" y=\"100\" font-size=\"10.5\" fill=\"var(--svg-blue)\">• E_N：指向 −Q（向右）</text><text x=\"246\" y=\"124\" font-size=\"10.5\" fill=\"var(--svg-ink)\">• 大小：√(E₀² + E₀²) = √2 E₀</text><text x=\"246\" y=\"148\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">• 方向：右下 45°（沿 P → N）</text></svg>"
      },
      sim: null
    },
    {
      num: 25,
      title: "簡單燈絲燈泡電路故障排除與無極性元件",
      topic: "em",
      subtopic: "電路基礎與故障檢查",
      extended: false,
      difficulty: 1,
      ans: "C",
      formulas: [],
      steps: [
        "題目要求找出「必定不是燈泡沒有亮起的可能解釋」。",
        "白熾燈絲燈泡（filament light bulb）屬於純電阻式無極性元件，其發光原理是電流通過鎢絲產生焦耳熱（\\(P = I^2 R\\)），與電流流動方向無關。",
        "因此無論乾電池正負極如何接駁，只要電路閉合、電池有電且燈絲完好，燈泡皆會同樣亮起；「電池極性接反」絕不可能導致燈絲燈泡不亮。"
      ],
      options: {
        A: "屬於可能原因。乾電池耗盡時無法提供足夠電動勢及電流令燈泡發光。",
        B: "屬於可能原因。接點鬆脫形成開路，電路中沒有電流。",
        C: "此項必定不是可能解釋，故為答案。燈絲燈泡沒有正負極之分（與發光二極管 LED 不同），倒接電池依然會亮。",
        D: "屬於可能原因。燈絲燒斷會導致電路斷開，沒有電流通過。"
      },
      tip: "審題留意「燈絲燈泡」與「發光二極管（LED）」的分別：LED 具單向導電性，接反電池確實不會亮；燈絲燈泡則是純電阻，沒有極性要求。",
      svg: null,
      sim: {
        path: "../series_parallel_circuits.html",
        title: "串並聯電路與通路模擬",
        hint: "檢視閉合電路中電流與燈泡發光的關係。"
      }
    },
    {
      num: 26,
      title: "非理想伏特計內阻對串聯分壓比的影響",
      topic: "em",
      subtopic: "電路分析與儀表內阻",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "DSE 表 D6", expr: "\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}", must: false },
        { code: "必背公式", expr: "V = IR", must: true }
      ],
      steps: [
        "伏特計 \\(V_1\\) 為理想伏特計（內阻無限大 \\(\\infty\\)），並聯在 \\(0.1\\text{ M}\\Omega\\) 電阻兩端不會分流，故左半段等效電阻為 \\[R_{\\text{eff},1} = 0.1\\text{ M}\\Omega\\]",
        "伏特計 \\(V_2\\) 並非理想，其內阻為 \\(1\\text{ M}\\Omega\\)，與 \\(1\\text{ M}\\Omega\\) 電阻並聯後的右半段等效電阻為 \\[R_{\\text{eff},2} = \\frac{1 \\times 1}{1 + 1} = 0.5\\text{ M}\\Omega\\]",
        "左右兩段互相串聯，通過相同總電流 \\(I\\)，由串聯分壓原理 \\(V = IR_{\\text{eff}} \\propto R_{\\text{eff}}\\) 得兩伏特計讀數之比為 \\[V_1 : V_2 = R_{\\text{eff},1} : R_{\\text{eff},2} = 0.1 : 0.5 = 1 : 5\\]"
      ],
      options: {
        A: "錯誤。把 \\(V_1 : V_2\\) 的比值次序顛倒為 \\(5 : 1\\)。",
        B: "正確。考慮 \\(V_2\\) 並聯使右側等效電阻減半至 \\(0.5\\text{ M}\\Omega\\) 後，分壓比為 \\(0.1 : 0.5 = 1 : 5\\)。",
        C: "錯誤。既忽略了 \\(V_2\\) 的內阻，又把比值次序顛倒。",
        D: "常見陷阱：忘記把 \\(V_2\\) 的 \\(1\\text{ M}\\Omega\\) 內阻與被測電阻並聯計算，直接用 \\(0.1 : 1 = 1 : 10\\)。"
      },
      tip: "遇見「非理想伏特計」題目，第一時間在草稿上將伏特計視作一個「與被測元件並聯的電阻器 \\(R_V\\)」，先算並聯等效電阻再做串聯分壓，絕不出錯。",
      svg: null,
      sim: {
        path: "../series_parallel_circuits.html",
        title: "串並聯電阻與分壓模擬",
        hint: "體驗兩個相等電阻並聯令等效電阻減半，進而改變串聯分壓比例。"
      }
    },
    {
      num: 27,
      title: "錯誤接駁的住宅照明電路與電勢追蹤",
      topic: "em",
      subtopic: "家居用電與電路接駁",
      extended: false,
      difficulty: 3,
      ans: "A",
      formulas: [],
      steps: [
        "追蹤圖中每一條導線及實心接點所連向的市電供電線（活綫 L 或中綫 N），注意沒有黑點的交叉導線代表互不相連：",
        "燈 \\(L_1\\)：右端直接連接活綫 (L)；左端經開關 \\(S_1\\) 連至中綫 (N)。因 \\(S_1\\) 保持斷開，此支路為開路，沒有電流通過，\\(L_1\\) 不亮。",
        "燈 \\(L_2\\)：左端經已閉合的 \\(S_2\\) 接至連向活綫 (L) 的垂直支線；右端接至下方橫向導線，該橫線經最左端黑點連至中綫 (N)。\\(L_2\\) 兩端跨接活綫與中綫，形成完整閉合迴路並承受市電電壓，故\\(L_2\\) 亮起。",
        "燈 \\(L_3\\)：左端經已閉合的 \\(S_3\\) 接至橫向的中綫 (N) 導線；右端亦直接垂直連至中綫 (N)。\\(L_3\\) 兩端均接於同一條中綫，電勢差為零，沒有電流通過，故\\(L_3\\) 不亮。"
      ],
      options: {
        A: "正確。只有 \\(L_2\\) 兩端分別接通活綫與中綫而亮起。",
        B: "錯誤。未看清 \\(S_3\\) 下端所接的橫線其實連向中綫，致 \\(L_3\\) 兩端同接中綫不會亮。",
        C: "常見陷阱：誤以為 \\(S_2\\) 與 \\(S_3\\) 閉合就必定令 \\(L_2\\) 和 \\(L_3\\) 一起亮，忽略了 \\(L_3\\) 的錯誤接線使其兩端均連中綫。",
        D: "錯誤。\\(L_2\\) 的活綫與中綫迴路完整，且開關 \\(S_2\\) 已閉合，必定會亮起。"
      },
      tip: "解複雜家居接線圖的神技是「紅藍筆着色法」：把與活綫相連的所有導線塗紅、與中綫相連的全部塗藍，凡是「一紅一藍」的燈泡就亮，「兩紅」或「兩藍」或「有斷口」的就一定不亮！",
      svg: null,
      sim: null
    },
    {
      num: 28,
      title: "磁場垂直線圈平面時直流線圈的淨轉矩與平衡位置",
      topic: "em",
      subtopic: "載流導線在磁場中受力",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 D9", expr: "F = BIl\\sin\\theta", must: false }
      ],
      steps: [
        "看清圖示關鍵條件：兩磁極之間的勻強磁場（由左方 N 極向右指向右方 S 極）於圖示一刻垂直於線圈平面。",
        "閉合開關後，直流電經匯電環流入長方形線圈，以弗萊明左手定則分析線圈四條邊所受的磁力：",
        "① 上、下兩條與轉軸平行的水平邊：電流方向與磁場垂直，分別受到豎直向上與豎直向下、大小相等方向相反的磁力，但兩力的作用線恰好穿過轉軸（力臂為零），故產生的淨轉矩為零（只拉扯或壓縮線圈）。",
        "② 前、後兩條豎直邊：所受磁力沿轉軸方向（向外與向內），同樣不會產生繞軸轉動的力矩。由於線圈初始靜止且淨轉矩為零，閉合開關後線圈將保持靜止。"
      ],
      options: {
        A: "正確。磁場垂直線圈平面時線圈正處於零力矩位置（死點），加上線圈原本靜止，閉合開關後不會啟動旋轉。",
        B: "錯誤。既忽略了線圈此刻淨轉矩為零，又誤以為匯電環（非換向器）能讓直流線圈持續單向旋轉。",
        C: "錯誤。原因同上，該位置沒有任何淨轉矩可令線圈沿逆時針啟動。",
        D: "常見陷阱：背熟「用匯電環接直流電會轉半圈反轉來回擺動」的結論，卻忘記此現象只在線圈原本與磁場成非垂直夾角（初始有轉矩）時才會發生；處於垂直位置靜止啟動則根本不會動。"
      },
      tip: "做電動機線圈題必查兩件事：①「線圈平面跟磁場平行定垂直？」平行時轉矩最大，垂直時轉矩為零；②「接換向器（split-ring）定匯電環（slip rings）？」本題卡在第一關——一開始已處於零轉矩平衡位置，所以完全靜止！",
      svg: null,
      sim: null
    },
    {
      num: 29,
      title: "法拉第電磁感應定律與探察線圈測量恆定磁場的限制",
      topic: "em",
      subtopic: "電磁感應與磁通量變化",
      extended: true,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "DSE 表 D12", expr: "\\varepsilon = N\\frac{\\Delta \\Phi}{\\Delta t}", must: false }
      ],
      steps: [
        "探察線圈（search coil）測量磁場的原理是法拉第電磁感應定律：感生電動勢大小正比於通過線圈的磁通量變化率 \\(\\varepsilon = N\\frac{\\Delta \\Phi}{\\Delta t}\\)。",
        "靜止的永久磁鐵所產生的是恆定（不隨時間改變）的磁場。若把探察線圈靜置於此磁場中，通過線圈的磁通量 \\(\\Phi\\) 保持不變，即 \\(\\frac{\\Delta \\Phi}{\\Delta t} = 0\\)。",
        "因此探察線圈兩端不會產生感生電動勢（\\(\\varepsilon = 0\\)），連接的示波器自然觀察不到任何電壓讀數。"
      ],
      options: {
        A: "錯誤。即使磁鐵極強，只要磁場恆定不變，靜置的探察線圈感生電動勢仍嚴格為零。",
        B: "正確。電磁感應需要磁通量變化，探察線圈無法靜態直接量度永久磁鐵的恆定磁場（須改用霍爾探針或令線圈快速移出／交變磁場）。",
        C: "錯誤。根本沒有感生電動勢輸入示波器，再高靈敏度也無讀數。",
        D: "錯誤。即使增大線圈面積令總磁通量 \\(\\Phi\\) 變大，恆定磁場下的變化率 \\(\\Delta\\Phi / \\Delta t\\) 依然為零。"
      },
      tip: "探察線圈（search coil）在 DSE 實驗中是用來量度交變磁場（例如交流螺線管磁場）的；若要量度永久磁鐵或直流電的恆定磁場，應使用霍爾探針（Hall probe）。",
      svg: null,
      sim: null
    },
    {
      num: 30,
      title: "純電阻電器在不同交流方均根電壓與頻率下的輸出功率",
      topic: "em",
      subtopic: "交流電方均根值與電功率",
      extended: true,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 D7", expr: "P = IV = I^2 R", must: false },
        { code: "必背公式", expr: "P = \\frac{V_{\\text{rms}}^2}{R}", must: true }
      ],
      steps: [
        "電熨斗屬於純電阻發熱電器（假設電阻 \\(R\\) 恆定），其平均電功率僅由方均根電壓 \\(V_{\\text{rms}}\\) 及電阻 \\(R\\) 決定，與交流電頻率（\\(50\\text{ Hz}\\) 改為 \\(100\\text{ Hz}\\)）無關。",
        "由額定規格計算電熨斗電阻：\\[R = \\frac{V_{\\text{rms},1}^2}{P_1} = \\frac{220^2}{1100} = 44\\ \\Omega\\]",
        "改接至方均根電壓 \\(V_{\\text{rms},2} = 110\\text{ V}\\) 時，輸出功率為 \\[P_2 = \\frac{V_{\\text{rms},2}^2}{R} = \\frac{110^2}{44} = 275\\text{ W}\\] （或直接由 \\(P \\propto V_{\\text{rms}}^2\\)，電壓減半故功率減至四分之一：\\(1100 \\times \\left(\\frac{1}{2}\\right)^2 = 275\\text{ W}\\)。）"
      ],
      options: {
        A: "正確。方均根電壓減半令純電阻功率變為原來的 \\(\\frac{1}{4}\\)，即 \\(275\\text{ W}\\)，且不受頻率加倍影響。",
        B: "錯誤。誤將額定功率除以 \\(\\sqrt{2}\\)（\\(1100 / \\sqrt{2} \\approx 778\\text{ W}\\)），混淆了峰值與方均根值的換算。",
        C: "雙重常見陷阱：誤以為 \\(P \\propto V\\) 而將功率減半得 \\(550\\text{ W}\\)，或算出 \\(275\\text{ W}\\) 後又誤乘頻率比 \\(100/50 = 2\\) 而得 \\(550\\text{ W}\\)。",
        D: "錯誤。誤以為電器無論接任何電壓皆輸出銘牌上的額定功率。"
      },
      tip: "純電阻發熱電器的功率口訣：「電阻不變，功率看 \\(V_{\\text{rms}}^2\\)，不看頻率 \\(f\\)」。題目把頻率由 \\(50\\text{ Hz}\\) 改為 \\(100\\text{ Hz}\\) 是專程用來干擾的誘餌！",
      svg: null,
      sim: null
    },
    {
      num: 31,
      title: "放射強度定義與單位換算（貝可勒爾 Bq）",
      topic: "atomic",
      subtopic: "放射強度",
      extended: false,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "必背公式", expr: "A = \\frac{\\Delta N}{\\Delta t}", must: true }
      ],
      steps: [
        "放射強度（activity）定義為每秒內發生衰變的原子核數目，國際單位為貝可勒爾（\\(1\\text{ Bq} = 1\\text{ s}^{-1}\\)）。",
        "將時間由分鐘換算成秒：\\(\\Delta t = 1\\text{ min} = 60\\text{ s}\\)。",
        "代入計算：\\[A = \\frac{300}{60\\text{ s}} = 5\\text{ s}^{-1} = 5\\text{ Bq}\\]"
      ],
      options: {
        A: "錯誤。把時間除以衰變數目（\\(60 / 300 = 0.2\\)），分子分母顛倒。",
        B: "正確。每分鐘 300 次衰變即每秒 5 次衰變，放射強度為 \\(5\\text{ Bq}\\)。",
        C: "常見粗心陷阱：忘記把 1 分鐘換算為 60 秒，直接寫成 \\(300\\text{ Bq}\\)。",
        D: "錯誤。把 300 誤乘 60 得出 \\(18000\\text{ Bq}\\)。"
      },
      tip: "貝可勒爾 \\(\\text{Bq}\\) 的定義嚴格以「秒」為時間單位（\\(\\text{decays s}^{-1}\\)），題目給「每分鐘」時必須除以 60！",
      svg: null,
      sim: null
    },
    {
      num: 32,
      title: "鐳-226 衰變系的質量數與原子序數規則檢驗",
      topic: "atomic",
      subtopic: "α 與 β 衰變系",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "必背公式", expr: "\\alpha: (\\Delta A = -4,\\; \\Delta Z = -2),\\quad \\beta^-: (\\Delta A = 0,\\; \\Delta Z = +1)", must: true }
      ],
      steps: [
        "母核鐳-226 具質量數 \\(A_0 = 226\\) 與原子序數 \\(Z_0 = 88\\)。每次 \\(\\alpha\\) 衰變使 \\(A\\) 減 4、\\(Z\\) 減 2；每次 \\(\\beta\\)（\\(\\beta^-\\)）衰變使 \\(A\\) 不變、\\(Z\\) 加 1。",
        "因此任何屬於此衰變系的核素 \\((Z, A)\\) 必須同時滿足兩項條件：① \\(n_\\alpha = \\frac{226 - A}{4}\\) 必須為非負整數（質量數只可為 \\(226, 222, 218, 214, \\dots\\)）；② \\(\\beta\\) 衰變次數 \\(n_\\beta = Z - (88 - 2n_\\alpha) \\ge 0\\)（因為 \\(\\beta^-\\) 衰變只能增加而不能減少 \\(Z\\)）。",
        "逐一核對圖中四個核素：\\(X(86, 218)\\)：\\(n_\\alpha = 2\\)，\\(n_\\beta = 86 - 84 = 2 \\ge 0\\)（可能）；\\(Z(82, 214)\\)：\\(n_\\alpha = 3\\)，\\(n_\\beta = 82 - 82 = 0 \\ge 0\\)（可能）。",
        "檢驗不可能的核素：\\(Y(83, 216)\\) 因 \\(226 - 216 = 10\\) 非 4 的倍數（不可能）；\\(W(83, 218)\\) 雖滿足 \\(n_\\alpha = 2\\)，但最低可達原子序數為 \\(88 - 4 = 84\\)，而 \\(W\\) 的 \\(Z = 83 < 84\\)（需負 1 次 \\(\\beta\\) 衰變，不可能）。故 \\(W\\) 和 \\(Y\\) 不可能屬於該衰變系。"
      ],
      options: {
        A: "錯誤。\\(X(86, 218)\\) 可由鐳-226 經 2 次 \\(\\alpha\\) 及 2 次 \\(\\beta\\) 衰變到達，屬於衰變系成員。",
        B: "正確。\\(Y\\) 違反質量數差為 4 的倍數規則，\\(W\\) 違反 \\(n_\\beta \\ge 0\\)（\\(Z < 88 - 2n_\\alpha\\)）規則，故兩者均不可能。",
        C: "錯誤。\\(Z(82, 214)\\)（經 3 次 \\(\\alpha\\) 衰變）與 \\(X(86, 218)\\) 均屬可達核素。",
        D: "錯誤。\\(Z(82, 214)\\) 恰好為鐳-226 連續 3 次 \\(\\alpha\\) 衰變後的子核，是可能的一員。"
      },
      tip: "檢查衰變系成員切勿只查「\\(\\Delta A\\) 是否 4 的倍數」！務必同時計算 \\(n_\\alpha\\) 與 \\(n_\\beta\\)，確保兩者都是「非負整數」（\\(\\ge 0\\)），才不會漏抓像 \\(W\\) 這類 \\(n_\\beta = -1\\) 的隱藏陷阱！",
      svg: {
        caption: "原創分析圖：鐳-226（88, 226）經 α(-2,-4) 與 β(+1,0) 衰變的可達格點與禁區",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"y25q32-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"y25q32-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"var(--svg-green)\"/></marker></defs><g stroke=\"var(--svg-grid)\" stroke-width=\"1\"><line x1=\"46\" y1=\"28\" x2=\"262\" y2=\"28\"/><line x1=\"46\" y1=\"50\" x2=\"262\" y2=\"50\"/><line x1=\"46\" y1=\"72\" x2=\"262\" y2=\"72\"/><line x1=\"46\" y1=\"94\" x2=\"262\" y2=\"94\"/><line x1=\"46\" y1=\"116\" x2=\"262\" y2=\"116\"/><line x1=\"46\" y1=\"138\" x2=\"262\" y2=\"138\"/><line x1=\"46\" y1=\"160\" x2=\"262\" y2=\"160\"/><line x1=\"46\" y1=\"182\" x2=\"262\" y2=\"182\"/><line x1=\"46\" y1=\"22\" x2=\"46\" y2=\"182\"/><line x1=\"73\" y1=\"22\" x2=\"73\" y2=\"182\"/><line x1=\"100\" y1=\"22\" x2=\"100\" y2=\"182\"/><line x1=\"127\" y1=\"22\" x2=\"127\" y2=\"182\"/><line x1=\"154\" y1=\"22\" x2=\"154\" y2=\"182\"/><line x1=\"181\" y1=\"22\" x2=\"181\" y2=\"182\"/><line x1=\"208\" y1=\"22\" x2=\"208\" y2=\"182\"/><line x1=\"235\" y1=\"22\" x2=\"235\" y2=\"182\"/></g><line x1=\"46\" y1=\"182\" x2=\"266\" y2=\"182\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><line x1=\"46\" y1=\"182\" x2=\"46\" y2=\"18\" stroke=\"var(--svg-ink)\" stroke-width=\"1.6\"/><text x=\"42\" y=\"31\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-muted)\">226</text><text x=\"42\" y=\"75\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-muted)\">222</text><text x=\"42\" y=\"119\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-muted)\">218</text><text x=\"42\" y=\"141\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-muted)\">216</text><text x=\"42\" y=\"163\" font-size=\"9.5\" text-anchor=\"end\" fill=\"var(--svg-muted)\">214</text><text x=\"73\" y=\"196\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">82</text><text x=\"100\" y=\"196\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">83</text><text x=\"127\" y=\"196\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">84</text><text x=\"154\" y=\"196\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">85</text><text x=\"181\" y=\"196\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">86</text><text x=\"208\" y=\"196\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">87</text><text x=\"235\" y=\"196\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"var(--svg-muted)\">88</text><text x=\"256\" y=\"196\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-ink)\">Z</text><text x=\"36\" y=\"15\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-ink)\">A</text><line x1=\"235\" y1=\"28\" x2=\"184\" y2=\"70\" stroke=\"var(--svg-blue)\" stroke-width=\"2\" marker-end=\"url(#y25q32-b)\"/><line x1=\"181\" y1=\"72\" x2=\"130\" y2=\"114\" stroke=\"var(--svg-blue)\" stroke-width=\"2\" marker-end=\"url(#y25q32-b)\"/><line x1=\"127\" y1=\"116\" x2=\"76\" y2=\"158\" stroke=\"var(--svg-blue)\" stroke-width=\"2\" marker-end=\"url(#y25q32-b)\"/><line x1=\"127\" y1=\"116\" x2=\"176\" y2=\"116\" stroke=\"var(--svg-green)\" stroke-width=\"2\" marker-end=\"url(#y25q32-g)\"/><text x=\"154\" y=\"110\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">+2β</text><circle cx=\"235\" cy=\"28\" r=\"4.5\" fill=\"var(--svg-ink)\"/><text x=\"240\" y=\"22\" font-size=\"9.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">Ra-226</text><circle cx=\"181\" cy=\"116\" r=\"4.5\" fill=\"var(--svg-green)\"/><text x=\"188\" y=\"114\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">X ✓</text><circle cx=\"73\" cy=\"160\" r=\"4.5\" fill=\"var(--svg-green)\"/><text x=\"73\" y=\"175\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-green)\">Z ✓</text><circle cx=\"100\" cy=\"116\" r=\"4.5\" fill=\"var(--svg-red)\"/><text x=\"92\" y=\"110\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"end\" fill=\"var(--svg-red)\">W ✕</text><circle cx=\"100\" cy=\"138\" r=\"4.5\" fill=\"var(--svg-red)\"/><text x=\"108\" y=\"142\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-red)\">Y ✕</text><rect x=\"274\" y=\"24\" width=\"136\" height=\"158\" rx=\"8\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\" stroke-width=\"1.3\"/><text x=\"342\" y=\"44\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--svg-ink)\">檢驗兩大條件</text><text x=\"282\" y=\"68\" font-size=\"9.5\" fill=\"var(--svg-blue)\">• α 步進：(-2, -4)</text><text x=\"282\" y=\"84\" font-size=\"9.5\" fill=\"var(--svg-green)\">• β 步進：(+1, 0)</text><text x=\"282\" y=\"108\" font-size=\"9.5\" font-weight=\"700\" fill=\"var(--svg-red)\">• W(83,218)：n_β = -1</text><text x=\"286\" y=\"122\" font-size=\"9\" fill=\"var(--svg-muted)\">  在 α 邊界左方(不可達)</text><text x=\"282\" y=\"144\" font-size=\"9.5\" font-weight=\"700\" fill=\"var(--svg-red)\">• Y(83,216)：ΔA = 10</text><text x=\"286\" y=\"158\" font-size=\"9\" fill=\"var(--svg-muted)\">  非 4 的倍數(不可達)</text></svg>"
      },
      sim: null
    },
    {
      num: 33,
      title: "核聚變釋放能量的質量虧損方向與數值計算",
      topic: "atomic",
      subtopic: "核能與質能等價",
      extended: true,
      difficulty: 1,
      ans: "D",
      formulas: [
        { code: "DSE 表 E4", expr: "\\Delta E = \\Delta m c^2", must: false },
        { code: "DSE 常數", expr: "1\\text{ u} \\equiv 931\\text{ MeV}", must: false }
      ],
      steps: [
        "核聚變反應 \\(X + Y \\to Z\\) 釋出能量 \\(7.16\\text{ MeV}\\)，根據愛因斯坦質能等價關係，釋放的能量來自反應前後的總質量虧損（質量減少）。",
        "因此反應前（\\(X\\) 和 \\(Y\\)）的總質量必定多於反應後（\\(Z\\)）的質量。",
        "採用考評局官方常數 \\(1\\text{ u} \\equiv 931\\text{ MeV}\\) 計算質量虧損：\\[\\Delta m = \\frac{7.16\\text{ MeV}}{931\\text{ MeV u}^{-1}} = 0.007691\\text{ u} \\approx 0.00769\\text{ u}\\]"
      ],
      options: {
        A: "錯誤。方向顛倒（釋能反應是反應物較重），且數值被誤除以 2。",
        B: "錯誤。方向正確，但誤把計算結果除以 2（\\(0.00769 / 2 \\approx 0.00385\\text{ u}\\)）。",
        C: "常見陷阱：算對質量虧損 \\(0.00769\\text{ u}\\)，卻把「誰較重、誰較輕」說反，誤選「少」。",
        D: "正確。核聚變釋出能量，反應物 \\(X\\) 和 \\(Y\\) 的總質量比生成物 \\(Z\\) 多 \\(0.00769\\text{ u}\\)。"
      },
      tip: "核反應放能（無論聚變或裂變）一律是「反應前總質量 \\(>\\) 反應後總質量」；同時謹記考評局數據表採用 \\(1\\text{ u} = 931\\text{ MeV}\\)（不是 \\(931.5\\)）。",
      svg: null,
      sim: null
    }
  ]
};
