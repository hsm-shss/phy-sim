window.DSE_P1A_DATA = window.DSE_P1A_DATA || {};
window.DSE_P1A_DATA["2026"] = {
  year: 2026,
  paperTitle: "2026 HKDSE 物理 — 卷一甲部（多項選擇題）",
  officialKeyVerified: false,
  summaryNote: "共 33 題多項選擇題（第 1–33 題），涵蓋熱和氣體、力和運動、波動、電和磁及放射現象和核能五大必修課題（答案經物理推導與數值複核）。",
  questions: [
    {
      num: 1,
      title: "黑面與銀面容器於陽光下的輻射吸熱比較",
      topic: "heat",
      subtopic: "熱傳遞（輻射）",
      extended: false,
      difficulty: 1,
      ans: "A",
      formulas: [
        { code: "概念", expr: "\\text{黑色表面：優良輻射吸收體及發射體}", must: false }
      ],
      steps: [
        "兩瓶內水的初始溫度（\\(25\\,{}^\\circ\\text{C}\\)）低於周圍室溫（\\(30\\,{}^\\circ\\text{C}\\)），且同時暴露在陽光下，因此兩容器均呈現<strong>淨吸收熱輻射</strong>而升溫。",
        "暗黑表面是優良的輻射吸收體，能快速吸收太陽輻射與周圍環境的熱輻射；光亮銀色表面則傾向反射大部分入射輻射，吸收率極低。",
        "由於兩瓶盛載等量水且其他條件完全相同，在相同時間（\\(20\\) 分鐘）後，黑色容器 \\(X\\) 吸收的輻射能顯著較多，故其水溫較高。"
      ],
      options: {
        A: "正確。在淨吸熱與日光照射的條件下，黑色表面作為優良輻射吸收體令 \\(X\\) 升溫更快。",
        B: "因果倒錯。黑色表面雖同時是較佳發射體，但「較佳發射」會加快散熱而非令水更熱，升溫主因是吸收輻射較快。",
        C: "概念錯誤。銀色表面能反射大部分輻射，屬於較差的輻射吸收體，水溫反而較低。",
        D: "情境誤判。銀色雖是較差發射體（適合保溫高溫液體），但此題水溫低於環境且受日照，核心過程是吸熱而非散熱。"
      },
      tip: "判斷黑面與銀面容器的溫度變化時，先判定系統處於「淨吸熱（升溫）」還是「淨散熱（降溫）」：升溫比「吸收能力」，降溫才比「發射能力」。",
      svg: null,
      sim: null
    },
    {
      num: 2,
      title: "電阻溫度計線性校準與未知溫度計算",
      topic: "heat",
      subtopic: "溫度計校準",
      extended: false,
      difficulty: 1,
      ans: "C",
      formulas: [
        { code: "必背", expr: "T = \\frac{R_T - R_0}{k}", must: true }
      ],
      steps: [
        "純冰熔解時的溫度為冰點 \\(0\\,{}^\\circ\\text{C}\\)，故基準電阻 \\(R_0 = 100.0\\,\\Omega\\)。",
        "電阻隨溫度線性增加，斜率（靈敏度）為 \\(k = 0.385\\,\\Omega\\,{}^\\circ\\text{C}^{-1}\\)，關係式為 \\(R_T = R_0 + kT\\)。",
        "代入量得電阻 \\(R_T = 117.2\\,\\Omega\\)：\\[T = \\frac{117.2 - 100.0}{0.385} = \\frac{17.2}{0.385} \\approx 44.68\\,{}^\\circ\\text{C} \\approx 44.7\\,{}^\\circ\\text{C}\\]"
      ],
      options: {
        A: "運算倒置陷阱。誤將電阻差值乘以斜率 \\(17.2 \\times 0.385 = 6.62\\)，未有留意單位必須相消為 \\(^\\circ\\text{C}\\)。",
        B: "數值錯誤。未按正確的電阻變化率 \\(0.385\\,\\Omega\\,{}^\\circ\\text{C}^{-1}\\) 換算溫度。",
        C: "正確。利用 \\(\\Delta R / k = 17.2 / 0.385\\) 準確求得 \\(44.7\\,{}^\\circ\\text{C}\\)（三位有效數字）。",
        D: "雙重錯誤陷阱。誤直接取 \\(117.2 \\times 0.385 = 45.1\\)，既忘記減去 \\(0\\,{}^\\circ\\text{C}\\) 的基準電阻 \\(100.0\\,\\Omega\\)，又誤把除法作乘法。"
      },
      tip: "做線性溫度計校準題時，先檢查單位：\\(\\Omega \\div (\\Omega\\,{}^\\circ\\text{C}^{-1}) = {}^\\circ\\text{C}\\)，即可立即避免把乘除搞反，亦切記減去 \\(0\\,{}^\\circ\\text{C}\\) 的起始讀數。",
      svg: null,
      sim: {
        path: "../thermometer_calibration.html",
        title: "溫度計線性校準實驗室",
        hint: "調整冰點讀數與斜率，觀察物理量與攝氏溫標之間的線性換算。"
      }
    },
    {
      num: 3,
      title: "連續投入兩枚熱金屬球的熱平衡混合計算",
      topic: "heat",
      subtopic: "熱容量與混合計算",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "必背", expr: "Q = C\\Delta T", must: true },
        { code: "能量守恆", expr: "Q_{\\text{放}} = Q_{\\text{吸}}", must: true }
      ],
      steps: [
        "設單枚金屬球的熱容量為 \\(C_b\\)，整杯水的熱容量為 \\(C_w\\)。由於過程中沒有熱散失至杯及外界，由第一次混合的能量守恆得：\\[C_b(90 - 35) = C_w(35 - 25) \\implies 55C_b = 10C_w \\implies C_w = 5.5C_b\\]",
        "<strong>關鍵留意</strong>：投入第二枚 \\(90\\,{}^\\circ\\text{C}\\) 金屬球時，<strong>第一枚金屬球仍留在水中</strong>並同處於 \\(35\\,{}^\\circ\\text{C}\\)！",
        "設最終平衡溫度為 \\(T_f\\)。第二枚球放出的熱被「水＋第一枚球」共同吸收（亦可視作兩枚 \\(90\\,{}^\\circ\\text{C}\\) 球整體與初始 \\(25\\,{}^\\circ\\text{C}\\) 水達致平衡）：\\[C_b(90 - T_f) = (C_w + C_b)(T_f - 35)\\]",
        "以 \\(C_w = 5.5C_b\\) 代入並約去 \\(C_b\\)：\\[90 - T_f = 6.5(T_f - 35) \\implies 7.5T_f = 317.5 \\implies T_f \\approx 42.33\\,{}^\\circ\\text{C} \\approx 42.3\\,{}^\\circ\\text{C}\\]"
      ],
      options: {
        A: "低估末溫。計算熱容量比例或聯立方程出錯。",
        B: "正確。同時計入留在水中的第一枚金屬球之吸熱，得出 \\(42.3\\,{}^\\circ\\text{C}\\)。",
        C: "高頻陷阱！遺漏了杯中第一枚金屬球亦要由 \\(35\\,{}^\\circ\\text{C}\\) 升溫至 \\(T_f\\)，誤算 \\(90 - T_f = 5.5(T_f - 35)\\) 得出 \\(43.5\\,{}^\\circ\\text{C}\\)。",
        D: "線性直覺陷阱。誤以為每加入一球便固定升溫 \\(10\\,{}^\\circ\\text{C}\\)（\\(35 + 10 = 45.0\\,{}^\\circ\\text{C}\\)），忽略球與水的溫差縮小及總熱容量上升。"
      },
      tip: "遇到「先放一物再加第二物」的熱學混合題，最不易漏項的絕招是直接把「最初狀態（純水＋兩球分開）」與「最終狀態（水與兩球同溫 \\(T_f\\)）」列總能量守恆：\\(2C_b(90-T_f)=C_w(T_f-25)\\)！",
      svg: null,
      sim: {
        path: "../sims/specific-heat-capacity.html",
        title: "比熱容量與混合熱平衡模擬",
        hint: "改變金屬塊與水的熱容量比例，驗證放熱等於吸熱的平衡溫度。"
      }
    },
    {
      num: 4,
      title: "靜止球體的力平衡與兩繩合力求解",
      topic: "mechanics",
      subtopic: "力的平衡與合力",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "平衡條件", expr: "\\sum \\vec{F} = \\vec{0}", must: true }
      ],
      steps: [
        "列出作用於靜止球體的所有外力：向下的重力 \\(W = 18\\,\\text{N}\\)、電子秤光滑頂面提供的向上法向反作用力 \\(R = 10\\,\\text{N}\\)（頂面光滑故無水平摩擦力），以及兩條輕繩的張力 \\(\\vec{T}_1\\) 與 \\(\\vec{T}_2\\)。",
        "球體處於靜力平衡，所有外力的矢量和為零：\\[\\vec{W} + \\vec{R} + (\\vec{T}_1 + \\vec{T}_2) = \\vec{0} \\implies \\vec{T}_1 + \\vec{T}_2 = -(\\vec{W} + \\vec{R})\\]",
        "水平方向上，重力和法向力均無水平分量，故兩繩張力的水平分量必定大小相等、方向相反並互相抵消。",
        "豎直方向上，\\(\\vec{W} + \\vec{R}\\) 為 \\(18 - 10 = 8\\,\\text{N}\\)（向下），因此兩條繩施於球的合力必為 \\(8\\,\\text{N}\\)（豎直向上）。"
      ],
      options: {
        A: "混淆合力對象。所有外力的總淨力才為 \\(0\\,\\text{N}\\)，但題目問的是單獨兩條繩所施的合力。",
        B: "正確。無需知道斜繩角度，直接由整體矢量平衡求得兩繩合力為 \\(18 - 10 = 8\\,\\text{N}\\)（豎直向上）。",
        C: "誤讀數據。\\(10\\,\\text{N}\\) 僅是電子秤頂面的法向反作用力，並非兩繩合力。",
        D: "無理估算。未能運用整體力矢量平衡，誤以為需猜測未知繩角。"
      },
      tip: "當題目沒有給出繩的夾角卻要求「某組力的合力」時，千萬別硬拆三角函數！把該組力視為單一未知矢量，用其餘已知力的合力反方向直接平衡即可秒殺。",
      svg: {
        caption: "原創分析圖：將兩條繩的張力合併視為單一合力矢量，直接與重力及秤面支持力平衡",
        code: "<svg viewBox=\"0 0 420 215\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q4-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-red)\"/></marker><marker id=\"q4-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"q4-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-green)\"/></marker><marker id=\"q4-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-amber)\"/></marker></defs><text x=\"105\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-ink)\">各外力示意</text><line x1=\"55\" y1=\"145\" x2=\"165\" y2=\"145\" stroke=\"var(--svg-muted)\" stroke-width=\"2\"/><rect x=\"75\" y=\"145\" width=\"70\" height=\"24\" rx=\"3\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-muted)\" stroke-width=\"1.4\"/><text x=\"110\" y=\"161\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--svg-muted)\">光滑秤面</text><circle cx=\"110\" cy=\"125\" r=\"19\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><line x1=\"110\" y1=\"125\" x2=\"62\" y2=\"52\" stroke=\"var(--svg-blue)\" stroke-width=\"2.2\" marker-end=\"url(#q4-blue)\"/><text x=\"46\" y=\"56\" font-size=\"11\" font-weight=\"600\" fill=\"var(--svg-blue)\">T₁</text><line x1=\"110\" y1=\"125\" x2=\"175\" y2=\"125\" stroke=\"var(--svg-blue)\" stroke-width=\"2.2\" marker-end=\"url(#q4-blue)\"/><text x=\"180\" y=\"129\" font-size=\"11\" font-weight=\"600\" fill=\"var(--svg-blue)\">T₂</text><line x1=\"105\" y1=\"125\" x2=\"105\" y2=\"65\" stroke=\"var(--svg-green)\" stroke-width=\"2.2\" marker-end=\"url(#q4-green)\"/><text x=\"112\" y=\"72\" font-size=\"11\" font-weight=\"600\" fill=\"var(--svg-green)\">R=10N</text><line x1=\"115\" y1=\"125\" x2=\"115\" y2=\"198\" stroke=\"var(--svg-red)\" stroke-width=\"2.2\" marker-end=\"url(#q4-red)\"/><text x=\"122\" y=\"196\" font-size=\"11\" font-weight=\"600\" fill=\"var(--svg-red)\">W=18N</text><line x1=\"215\" y1=\"25\" x2=\"215\" y2=\"195\" stroke=\"var(--svg-grid)\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"318\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-ink)\">豎直等效平衡</text><circle cx=\"318\" cy=\"118\" r=\"15\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><line x1=\"312\" y1=\"118\" x2=\"312\" y2=\"46\" stroke=\"var(--svg-green)\" stroke-width=\"2.4\" marker-end=\"url(#q4-green)\"/><text x=\"256\" y=\"56\" font-size=\"11\" font-weight=\"600\" fill=\"var(--svg-green)\">R = 10 N</text><line x1=\"326\" y1=\"118\" x2=\"326\" y2=\"60\" stroke=\"var(--svg-amber)\" stroke-width=\"2.8\" marker-end=\"url(#q4-amber)\"/><text x=\"334\" y=\"64\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">T₁+T₂</text><text x=\"334\" y=\"79\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">= 8 N (向上)</text><line x1=\"318\" y1=\"118\" x2=\"318\" y2=\"195\" stroke=\"var(--svg-red)\" stroke-width=\"2.6\" marker-end=\"url(#q4-red)\"/><text x=\"327\" y=\"192\" font-size=\"11\" font-weight=\"600\" fill=\"var(--svg-red)\">W = 18 N</text><text x=\"318\" y=\"210\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--svg-muted)\">水平分量互消：T₁ₓ = T₂</text></svg>"
      },
      sim: null
    },
    {
      num: 5,
      title: "由車廂內行李所受摩擦力推斷加速度與運動狀態",
      topic: "mechanics",
      subtopic: "牛頓運動定律與摩擦力",
      extended: false,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 B1", expr: "F_{\\text{net}} = ma", must: false }
      ],
      steps: [
        "對行李作水平受力分析：忽略空氣阻力後，地板施於行李的摩擦力是其<strong>唯一的水平外力</strong>，方向指向右。",
        "由牛頓第二定律 \\(\\vec{F}_{\\text{net}} = m\\vec{a}\\)，行李的淨力向右，故<strong>行李的加速度必定指向右</strong> → 敍述 (3) 正確。",
        "由於行李原本置放於火車地板上，若火車作等速直線運動則不會引發相對滑動趨勢，行李應無摩擦力；如今出現向右的摩擦力，代表火車的速度正在改變（具有向右的加速度，即處於加速狀態）→ 敍述 (2) 正確。",
        "然而，<strong>加速度的方向並不能決定速度的方向</strong>！火車的加速度指向右，既可以是「向右行駛並增速」，亦可以是「向左行駛並煞車減速」，故無法確定火車必定向右行駛 → 敍述 (1) 未必正確。"
      ],
      options: {
        A: "錯誤。遺漏了必定正確的敍述 (3)，並誤以為向右的加速度代表速度必定向右。",
        B: "錯誤。誤判火車必定向右行駛，忽視了火車「向左行駛並減速」的等價物理情境。",
        C: "正確。向右的淨摩擦力直接決定行李加速度向右，並反映火車並非勻速（正處於具加速度的變速狀態），但未能確定行車方向。",
        D: "常見直覺誤區。把「淨力／加速度方向」等同於「運動（速度）方向」，忽略減速時加速度與速度相反。"
      },
      tip: "牛頓第二定律只聯繫「淨力」與「加速度」的方向，永遠不可單由力或加速度的方向斷定物體的運動（速度）方向！此外，物理英文 accelerating（加速中）泛指速度隨時間改變（\\(\\vec{a} \\ne 0\\)）。",
      svg: null,
      sim: {
        path: "../sims/newton-2nd-law.html",
        title: "牛頓第二定律力與加速度模擬",
        hint: "嘗試在物體向左移動時施加向右的淨力，體會加速度向右但速度向左的減速情境。"
      }
    },
    {
      num: 6,
      title: "光滑斜面上疊放雙木塊勻速上行的接觸摩擦力",
      topic: "mechanics",
      subtopic: "連體受力分析與牛頓第三定律",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "平衡條件", expr: "\\sum F_{\\parallel} = 0", must: true },
        { code: "牛頓第三定律", expr: "\\vec{f}_{2 \\to 1} = -\\vec{f}_{1 \\to 2}", must: true }
      ],
      steps: [
        "兩方塊一起以<strong>恆定速度</strong>沿斜面向上移動，故加速度 \\(a = 0\\)，每個方塊各自的淨力均為零。",
        "單獨考慮底層的 \\(2\\,\\text{kg}\\) 方塊：由於斜面光滑（無斜面摩擦力），且外力 \\(F\\) 僅作用在 \\(1\\,\\text{kg}\\) 方塊上，沿斜面方向作用於 \\(2\\,\\text{kg}\\) 方塊的力只有其重力分量與上層 \\(1\\,\\text{kg}\\) 方塊所施的摩擦力 \\(f_{1 \\to 2}\\)。",
        "由 \\(2\\,\\text{kg}\\) 方塊沿斜面的力平衡：\\[f_{1 \\to 2} = m_2 g \\sin 30^\\circ = 2 \\times 9.81 \\times 0.5 = 9.81\\,\\text{N}\\quad(\\text{沿斜面向上})\\]",
        "由牛頓第三定律，\\(2\\,\\text{kg}\\) 方塊施於 \\(1\\,\\text{kg}\\) 方塊的摩擦力 \\(f_{2 \\to 1}\\) 與 \\(f_{1 \\to 2}\\) 構成作用與反作用力對，大小相等、方向相反，即 \\(9.81\\,\\text{N}\\) <strong>沿斜面向下</strong>。"
      ],
      options: {
        A: "雙重錯誤。既誤用了 \\(1\\,\\text{kg}\\) 方塊的重力分量（\\(4.91\\,\\text{N}\\)），又把作用力與反作用力方向搞反。",
        B: "方向反了！\\(9.81\\,\\text{N}\\) 沿斜面向上是「\\(1\\,\\text{kg}\\) 施於 \\(2\\,\\text{kg}\\)」的摩擦力，但題目問「\\(2\\,\\text{kg}\\) 施於 \\(1\\,\\text{kg}\\)」。",
        C: "對象錯選。\\(4.91\\,\\text{N} = 1 \\times 9.81 \\times \\sin 30^\\circ\\) 是 \\(1\\,\\text{kg}\\) 方塊自身重力的斜面分量，而非兩塊間的接觸摩擦力。",
        D: "正確。底層 \\(2\\,\\text{kg}\\) 塊需由上層塊拉動以抵消 \\(9.81\\,\\text{N}\\) 下滑分量，反作用力便沿斜面向下作用在 \\(1\\,\\text{kg}\\) 塊上。"
      },
      tip: "做連體題要「先挑受力最少的物體切入」：此題底層 \\(2\\,\\text{kg}\\) 方塊不受拉力 \\(F\\) 且斜面光滑，一步即得 \\(f_{1\\to 2}\\)，最後務必看清題目問的是「甲施於乙」還是「乙施於甲」！",
      svg: {
        caption: "原創分析圖：隔離兩方塊沿斜面方向的受力（恆速 \\(a=0\\)），呈現作用力與反作用力對",
        code: "<svg viewBox=\"0 0 420 210\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q6-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-red)\"/></marker><marker id=\"q6-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"q6-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-green)\"/></marker><marker id=\"q6-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-amber)\"/></marker></defs><text x=\"108\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-ink)\">下層 2 kg 方塊（無斜面摩擦）</text><line x1=\"22\" y1=\"178\" x2=\"196\" y2=\"78\" stroke=\"var(--svg-muted)\" stroke-width=\"2\"/><g transform=\"translate(108,120) rotate(-30)\"><rect x=\"-28\" y=\"-16\" width=\"56\" height=\"32\" rx=\"3\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><text x=\"0\" y=\"4\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">2 kg</text><line x1=\"0\" y1=\"-16\" x2=\"66\" y2=\"-16\" stroke=\"var(--svg-blue)\" stroke-width=\"2.5\" marker-end=\"url(#q6-blue)\"/><line x1=\"0\" y1=\"0\" x2=\"-66\" y2=\"0\" stroke=\"var(--svg-red)\" stroke-width=\"2.5\" marker-end=\"url(#q6-red)\"/></g><text x=\"122\" y=\"62\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-blue)\">f₁→₂ = 9.81 N (上)</text><text x=\"16\" y=\"150\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--svg-red)\">2g sin30°</text><text x=\"16\" y=\"164\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--svg-red)\">= 9.81 N</text><line x1=\"210\" y1=\"25\" x2=\"210\" y2=\"195\" stroke=\"var(--svg-grid)\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"316\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-ink)\">上層 1 kg 方塊（所求力）</text><g transform=\"translate(316,118) rotate(-30)\"><rect x=\"-24\" y=\"-14\" width=\"48\" height=\"28\" rx=\"3\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><text x=\"0\" y=\"4\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">1 kg</text><line x1=\"24\" y1=\"0\" x2=\"82\" y2=\"0\" stroke=\"var(--svg-green)\" stroke-width=\"2.5\" marker-end=\"url(#q6-green)\"/><line x1=\"-4\" y1=\"14\" x2=\"-70\" y2=\"14\" stroke=\"var(--svg-amber)\" stroke-width=\"2.8\" marker-end=\"url(#q6-amber)\"/><line x1=\"-10\" y1=\"-2\" x2=\"-50\" y2=\"-2\" stroke=\"var(--svg-red)\" stroke-width=\"2\" marker-end=\"url(#q6-red)\"/></g><text x=\"342\" y=\"62\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--svg-green)\">F = 14.7 N</text><text x=\"222\" y=\"110\" font-size=\"10\" fill=\"var(--svg-red)\">1g sin30° = 4.91 N</text><text x=\"240\" y=\"174\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">f₂→₁ = 9.81 N (沿斜面向下)</text></svg>"
      },
      sim: {
        path: "../sims/inclined-plane.html",
        title: "斜面受力分解模擬",
        hint: "設定斜面傾角為 30°，觀察重力沿斜面分力 mg sinθ 的數值。"
      }
    },
    {
      num: 7,
      title: "平面板上力偶與第三力對不同支點的淨力矩比較",
      topic: "mechanics",
      subtopic: "力矩與力偶",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 B2", expr: "\\tau = Fd_{\\perp}", must: false },
        { code: "力偶性質", expr: "\\tau_{\\text{couple}} = F d\\;(\\text{與支點無關})", must: true }
      ],
      steps: [
        "\\(F_1\\) 與 \\(F_3\\) 大小相等、互相平行且方向相反，構成一對<strong>順時針力偶（couple）</strong>。力偶對平面上<strong>任意支點</strong>所產生的力矩均完全相同（均為順時針，若以 \\(45^\\circ\\) 計約為 \\(3\\sqrt{2}\\,F \\approx 4.24\\,F\\) 順時針）。",
        "因此，比較對 \\(P\\)、\\(Q\\)、\\(R\\)、\\(S\\) 四點的淨力矩大小，只需集中分析第三個力 \\(F_2\\)（沿距離左邊 \\(1\\,\\text{m}\\) 的垂直線向上作用）對各點產生的力矩方向與力臂！",
        "以矩形左下角為原點 \\((0,0)\\)，\\(F_2\\) 作用線為 \\(x = 1\\,\\text{m}\\)（向上）：對 \\(P(0,1)\\) 產生 \\(1F\\) <strong>逆時針</strong>力矩（抵消力偶）；對 \\(Q(2,0)\\)、\\(R(3,2)\\)、\\(S(4,1)\\) 則分別產生 \\(1F\\)、\\(2F\\)、\\(3F\\) <strong>順時針</strong>力矩（與力偶同向相加）。",
        "由於 \\(S\\) 位於 \\(F_2\\) 右側最遠處（垂直距離達 \\(3\\,\\text{m}\\)），\\(F_2\\) 對 \\(S\\) 的順時針力矩最大，加上恆定的順時針力偶後，對 \\(S\\) 點的淨力矩最大。"
      ],
      options: {
        A: "淨力矩最小。\\(P\\) 位於 \\(F_2\\) 左側，\\(F_2\\) 對 \\(P\\) 產生逆時針力矩，反而部分抵消 \\(F_1\\) 與 \\(F_3\\) 的順時針力偶。",
        B: "非最大。\\(F_2\\) 對 \\(Q\\) 雖產生順時針力矩，但垂直力臂僅為 \\(1\\,\\text{m}\\)。",
        C: "非最大。\\(F_2\\) 對 \\(R\\) 的順時針力臂為 \\(2\\,\\text{m}\\)，仍小於對 \\(S\\) 的 \\(3\\,\\text{m}\\)。",
        D: "正確。\\(S\\) 距 \\(F_2\\) 作用線最遠（\\(3\\,\\text{m}\\)）且在其右側，順時針力矩與力偶同向疊加達最大值。"
      },
      tip: "見到「兩力等大、平行、反向」立刻辨識出這是<strong>力偶</strong>！力偶對任何支點的力矩都一樣，題目瞬間簡化為只看剩餘單一力的力矩方向和垂直力臂。",
      svg: {
        caption: "原創分析圖：\\(F_1, F_3\\) 形成恆定順時針力偶，比較 \\(F_2\\) 對四點的垂直力臂與轉向",
        code: "<svg viewBox=\"0 0 420 215\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q7-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"q7-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-red)\"/></marker></defs><g stroke=\"var(--svg-grid)\" stroke-width=\"1\"><line x1=\"70\" y1=\"25\" x2=\"70\" y2=\"190\"/><line x1=\"130\" y1=\"25\" x2=\"130\" y2=\"190\"/><line x1=\"190\" y1=\"25\" x2=\"190\" y2=\"190\"/><line x1=\"250\" y1=\"25\" x2=\"250\" y2=\"190\"/><line x1=\"310\" y1=\"25\" x2=\"310\" y2=\"190\"/><line x1=\"55\" y1=\"55\" x2=\"345\" y2=\"55\"/><line x1=\"55\" y1=\"105\" x2=\"345\" y2=\"105\"/><line x1=\"55\" y1=\"155\" x2=\"345\" y2=\"155\"/></g><rect x=\"70\" y=\"55\" width=\"240\" height=\"100\" fill=\"var(--svg-fill)\" fill-opacity=\"0.65\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><line x1=\"70\" y1=\"55\" x2=\"120\" y2=\"18\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\" marker-end=\"url(#q7-blue)\"/><text x=\"126\" y=\"25\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">F₁ (力偶: 順時針)</text><line x1=\"310\" y1=\"155\" x2=\"260\" y2=\"192\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\" marker-end=\"url(#q7-blue)\"/><text x=\"215\" y=\"196\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">F₃</text><line x1=\"130\" y1=\"155\" x2=\"130\" y2=\"70\" stroke=\"var(--svg-red)\" stroke-width=\"2.8\" marker-end=\"url(#q7-red)\"/><text x=\"137\" y=\"84\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-red)\">F₂</text><circle cx=\"70\" cy=\"105\" r=\"4\" fill=\"var(--svg-ink)\"/><text x=\"52\" y=\"109\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">P</text><circle cx=\"190\" cy=\"155\" r=\"4\" fill=\"var(--svg-ink)\"/><text x=\"186\" y=\"171\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">Q</text><circle cx=\"250\" cy=\"55\" r=\"4\" fill=\"var(--svg-ink)\"/><text x=\"246\" y=\"46\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">R</text><circle cx=\"310\" cy=\"105\" r=\"5\" fill=\"var(--svg-amber)\" stroke=\"var(--svg-ink)\" stroke-width=\"1.2\"/><text x=\"321\" y=\"109\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-amber)\">S (最大)</text><line x1=\"130\" y1=\"116\" x2=\"310\" y2=\"116\" stroke=\"var(--svg-amber)\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\"/><text x=\"220\" y=\"131\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">F₂ 到 S 的力臂 d = 3 m (順時針)</text><text x=\"362\" y=\"65\" font-size=\"10\" fill=\"var(--svg-muted)\">對 P: -1F</text><text x=\"362\" y=\"82\" font-size=\"10\" fill=\"var(--svg-muted)\">對 Q: +1F</text><text x=\"362\" y=\"99\" font-size=\"10\" fill=\"var(--svg-muted)\">對 R: +2F</text><text x=\"362\" y=\"116\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">對 S: +3F</text></svg>"
      },
      sim: {
        path: "../sims/moment.html",
        title: "力矩與支點距離互動模擬",
        hint: "嘗試移動支點位置，觀察固定力臂與轉動方向如何影響淨力矩。"
      }
    },
    {
      num: 8,
      title: "懸浮氣球與細繩系統的作用力與反作用力對辨識",
      topic: "mechanics",
      subtopic: "作用力與反作用力",
      extended: false,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "牛頓第三定律", expr: "\\vec{F}_{A \\to B} = -\\vec{F}_{B \\to A}", must: true }
      ],
      steps: [
        "作用力與反作用力對必須同時滿足三個條件：(i) 大小相等、方向相反；(ii) 屬於同一性質的相互作用；(iii) <strong>分別作用於兩個不同的物體上</strong>（甲施於乙，乙施於甲）。",
        "檢視 (1) \\(F_1\\)（空氣對氣球的浮力）與 \\(W\\)（地球對氣球的重力）：兩力皆作用在同一物體（氣球）上，且性質不同，故不是作用與反作用力對。",
        "檢視 (2) \\(F_2\\)（繩施於氣球的向下張力）與 \\(F_3\\)（氣球施於繩的向上張力）：施力物與受力物剛好互換（繩 \\(\\leftrightarrow\\) 氣球），同屬繩的張力相互作用 → <strong>是作用與反作用力對</strong>。",
        "檢視 (3) \\(F_3\\)（氣球施於繩）與 \\(F_4\\)（地面施於繩）：兩力均作用於同一物體（細繩）上，只是使輕繩達致靜力平衡的一對平衡力，而非作用與反作用力對。"
      ],
      options: {
        A: "錯誤。\\(F_1\\) 與 \\(W\\) 皆作用在氣球上，不符合「作用於不同物體」的原則。",
        B: "正確。只有 \\(F_2\\)（繩對氣球）與 \\(F_3\\)（氣球對繩）施力體與受力體互換，構成牛頓第三定律力對。",
        C: "錯誤。(1) 與 (3) 兩組皆是作用於單一物體上的力，全部不屬作用與反作用力對。",
        D: "常見混淆。把靜止細繩上互相抵消的平衡力 \\(F_3\\) 與 \\(F_4\\) 誤當作作用與反作用力對。"
      },
      tip: "快速判別法：把力的中文寫成「<strong>甲施於乙</strong>」，反作用力必為「<strong>乙施於甲</strong>」。凡兩個力畫在同一個自由體圖內，絕不可能是作用與反作用力對！",
      svg: null,
      sim: {
        path: "../forces_in_pair.html",
        title: "作用力與反作用力配對辨識模擬",
        hint: "比較平衡力與作用力—反作用力對在施力對象與性質上的分別。"
      }
    },
    {
      num: 9,
      title: "反彈球體的總機械能隨時間變化圖像",
      topic: "mechanics",
      subtopic: "機械能守恆與能量損失",
      extended: false,
      difficulty: 1,
      ans: "D",
      formulas: [
        { code: "必背", expr: "E = E_k + E_p = \\frac{1}{2}mv^2 + mgh", must: true }
      ],
      steps: [
        "當球在空中下落或上升時，因空氣阻力可忽略不計，只有重力作功，所以<strong>總機械能 \\(E = E_k + E_p\\) 維持不變</strong>，圖像上呈現水平線段。",
        "每次球撞擊地面反彈時，部分機械能轉化為內能和聲能（非彈性碰撞），因此總機械能 \\(E\\) 在撞擊瞬間<strong>階梯式驟降</strong>。",
        "隨着每次反彈後的最大高度下降，球滯留在空中的時間 \\(t_{\\text{air}} = 2\\sqrt{2h/g}\\) 亦愈來愈短，故各級水平階梯的寬度隨時間遞減，與圖像 D 完全吻合。"
      ],
      options: {
        A: "錯誤。描繪總機械能在空中線性跌至零後又突然跳升，違背空中機械能守恆及能量不會無故增加的原則。",
        B: "高頻陷阱！拋物線拱形其實是球的<strong>重力勢能 \\(E_p\\)（或高度 \\(h\\)）</strong>隨時間的變化圖，並非總機械能 \\(E\\)。",
        C: "錯誤。顯示總機械能在空中下降後又憑空回升，明顯不符物理規律。",
        D: "正確。空中時 \\(E\\) 恆定（水平線）、著地反彈瞬間能量損失（垂直跌級），且滯空時間逐步縮短。"
      },
      tip: "遇見彈跳球能量圖像題，務必分清縱軸問的是「重力勢能 \\(E_p\\)」、「動能 \\(E_k\\)」還是「總機械能 \\(E\\)」：忽略空氣阻力時，\\(E\\) 在空中必是水平直線！",
      svg: null,
      sim: {
        path: "../sims/bouncing-ball-free-fall.html",
        title: "自由落體與反彈球能量圖像模擬",
        hint: "觀察反彈過程中的高度、速度及總機械能隨時間變化的階梯特性。"
      }
    },
    {
      num: 10,
      title: "光滑地面上小車與方塊系統的線動量守恆",
      topic: "mechanics",
      subtopic: "動量守恆定律",
      extended: false,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "必背", expr: "m_1 u_1 + m_2 u_2 = (m_1 + m_2)v", must: true }
      ],
      steps: [
        "在推動結束之後的過程裏，地板光滑且空氣阻力不計，故「方塊＋小車」系統在水平方向上<strong>沒有外力作用</strong>（兩者間的摩擦力屬系統內力），總線動量守恆。",
        "取向右為正方向，代入已知質量與速率（\\(m_1 = 0.5\\,\\text{kg}, u_1 = 2\\,\\text{m s}^{-1}\\)；\\(m_2 = 1\\,\\text{kg}, u_2 = 0.5\\,\\text{m s}^{-1}\\)）：\\[(0.5)(2) + (1)(0.5) = (0.5 + 1)v\\]",
        "解得共同末速率：\\[1.0 + 0.5 = 1.5v \\implies v = \\frac{1.5}{1.5} = 1\\,\\text{m s}^{-1}\\]"
      ],
      options: {
        A: "錯誤。小車受方塊向右的摩擦力必會加速，最終速率必定大於其原先的 \\(0.5\\,\\text{m s}^{-1}\\)。",
        B: "正確。系統總動量 \\(1.5\\,\\text{kg m s}^{-1}\\) 除以總質量 \\(1.5\\,\\text{kg}\\) 得 \\(1\\,\\text{m s}^{-1}\\)。",
        C: "計算失誤。可能忘記除以總質量或誤計分子數值（如直接把兩初速相加減）。",
        D: "錯誤。方塊受小車向左的摩擦力必會減速，最終速率不可能維持在 \\(2\\,\\text{m s}^{-1}\\)。"
      },
      tip: "合體後的共同速率必定嚴格介乎兩物體原本速率之間（即 \\(0.5 \\lt v \\lt 2\\)），答題前用上下界一秒排除 A 和 D，再算加權平均便萬無一失。",
      svg: null,
      sim: null
    },
    {
      num: 11,
      title: "圓形軌道衛星週期比（開普勒第三定律）與位置推算",
      topic: "mechanics",
      subtopic: "萬有引力與衛星圓周運動",
      extended: true,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 B7", expr: "F = \\frac{GMm}{r^2}", must: false },
        { code: "DSE 表 B6", expr: "a = \\omega^2 r = \\left(\\frac{2\\pi}{T}\\right)^2 r", must: false }
      ],
      steps: [
        "萬有引力提供衛星作圓周運動所需的向心力：\\[\\frac{GMm}{R^2} = m\\left(\\frac{2\\pi}{T}\\right)^2 R \\implies T^2 = \\frac{4\\pi^2}{GM}R^3 \\implies T \\propto R^{3/2}\\]",
        "衛星 \\(X\\) 與 \\(Y\\) 的軌道半徑分別為 \\(r\\) 與 \\(4r\\)，其週期之比為：\\[\\frac{T_Y}{T_X} = \\left(\\frac{4r}{r}\\right)^{3/2} = 4^{3/2} = 8\\]",
        "因此當 \\(X\\) 剛好繞地球完成一週（經歷時間 \\(t = T_X\\)）時，\\(Y\\) 僅走過其自身軌道的 \\(\\frac{1}{8}\\) 圈，即掃過角度 \\(\\Delta\\theta = \\frac{360^\\circ}{8} = 45^\\circ\\)。",
        "仔細觀察題圖箭頭，兩衛星均沿<strong>逆時針方向</strong>公轉，故 \\(Y\\) 從正右方逆時針轉過 \\(45^\\circ\\) 至右上方（約 1:30 鐘面位置），對應圖 A。"
      ],
      options: {
        A: "正確。由 \\(T \\propto R^{3/2}\\) 得 \\(Y\\) 轉過 \\(1/8\\) 週（\\(45^\\circ\\)），並依題圖沿逆時針方向移至右上方。",
        B: "指數錯誤陷阱。誤以為 \\(T \\propto R^{1/2}\\)（得出 \\(T_Y = 2T_X\\) 而轉半圈 \\(180^\\circ\\)），混淆了線速率 \\(v \\propto R^{-1/2}\\) 與週期關係。",
        C: "概念錯誤。誤以為兩衛星角速度相同（\\(T_Y = T_X\\)），忽略外軌道不但周長更長，線速率也更慢。",
        D: "方向陷阱！算對了 \\(45^\\circ\\) 卻看漏或看錯題圖上的逆時針公轉箭頭，誤選順時針右下方。"
      },
      tip: "做圓周軌道位置題有兩大必查項：① 熟記 \\(T \\propto r^{3/2}\\)（半徑變 4 倍，週期變 \\(4\\sqrt{4}=8\\) 倍）；② 落筆前一定要用筆尖核對題圖的公轉箭頭是順時針還是逆時針！",
      svg: {
        caption: "原創分析圖：\\(X\\) 完成 1 週（\\(360^\\circ\\)）時，\\(Y\\) 沿逆時針方向僅前進 \\(1/8\\) 週（\\(45^\\circ\\)）",
        code: "<svg viewBox=\"0 0 420 215\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q11-blue\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"q11-amber\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-amber)\"/></marker></defs><circle cx=\"150\" cy=\"112\" r=\"16\" fill=\"var(--svg-blue)\" fill-opacity=\"0.2\" stroke=\"var(--svg-blue)\" stroke-width=\"1.8\"/><text x=\"150\" y=\"116\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">地球</text><circle cx=\"150\" cy=\"112\" r=\"42\" fill=\"none\" stroke=\"var(--svg-muted)\" stroke-width=\"1.6\"/><circle cx=\"150\" cy=\"112\" r=\"84\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"112\" x2=\"244\" y2=\"112\" stroke=\"var(--svg-grid)\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"150\" y1=\"112\" x2=\"209\" y2=\"53\" stroke=\"var(--svg-amber)\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><path d=\"M 234 112 A 84 84 0 0 0 209.4 52.6\" fill=\"none\" stroke=\"var(--svg-amber)\" stroke-width=\"2.8\" marker-end=\"url(#q11-amber)\"/><path d=\"M 192 112 A 42 42 0 0 0 179.7 82.3\" fill=\"none\" stroke=\"var(--svg-blue)\" stroke-width=\"2\" marker-end=\"url(#q11-blue)\"/><circle cx=\"192\" cy=\"112\" r=\"4.5\" fill=\"var(--svg-blue)\"/><text x=\"196\" y=\"128\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">X (r)</text><circle cx=\"234\" cy=\"112\" r=\"4\" fill=\"var(--svg-muted)\"/><text x=\"240\" y=\"116\" font-size=\"10\" fill=\"var(--svg-muted)\">Y 起始</text><circle cx=\"209.4\" cy=\"52.6\" r=\"5\" fill=\"var(--svg-amber)\" stroke=\"var(--svg-ink)\" stroke-width=\"1.2\"/><text x=\"218\" y=\"49\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">Y 末位置</text><text x=\"243\" y=\"83\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-amber)\">45° 逆時針</text><rect x=\"270\" y=\"130\" width=\"138\" height=\"66\" rx=\"6\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\"/><text x=\"339\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">T ∝ R^(3/2)</text><text x=\"339\" y=\"168\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--svg-muted)\">T_Y / T_X = 4^(3/2) = 8</text><text x=\"339\" y=\"185\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">Δθ_Y = 360° / 8 = 45°</text></svg>"
      },
      sim: {
        path: "../sims/circular-motion.html",
        title: "圓周運動向心力與軌道模擬",
        hint: "比較不同軌道半徑下的角速度與週期變化規律。"
      }
    },
    {
      num: 12,
      title: "不同地心距離處火箭保持相同加速度所需的推力",
      topic: "mechanics",
      subtopic: "萬有引力與牛頓第二定律",
      extended: true,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "必背", expr: "g = \\frac{GM}{r^2}", must: true },
        { code: "DSE 表 B1", expr: "F_{\\text{net}} = ma", must: false }
      ],
      steps: [
        "設火箭質量為 \\(m\\)。在地球表面（距地心 \\(R\\)），火箭重力為 \\(mg\\)，向上加速度為 \\(g\\)，由牛頓第二定律：\\[F - mg = mg \\implies F = 2mg \\implies mg = \\frac{F}{2}\\]",
        "在距地心 \\(2R\\) 處，由平方反比定律，重力場強度減至地面的四分之一：\\[g' = \\frac{GM}{(2R)^2} = \\frac{1}{4}\\frac{GM}{R^2} = \\frac{g}{4}\\]",
        "因此該處火箭所受重力為 \\(W' = \\frac{1}{4}mg\\)。為產生<strong>相同的向上加速度 \\(g\\)</strong>，所需向上推力 \\(F'\\) 必須滿足：\\[F' - \\frac{1}{4}mg = mg \\implies F' = \\frac{5}{4}mg\\]",
        "代入 \\(mg = \\frac{F}{2}\\)，得：\\[F' = \\frac{5}{4}\\left(\\frac{F}{2}\\right) = \\frac{5F}{8}\\]"
      ],
      options: {
        A: "直接套比例陷阱。誤把整個推力 \\(F\\) 按距離平方反比縮為 \\(F/4\\)，忘記推力還須提供向上的淨力 \\(mg\\)。",
        B: "漏計重力陷阱。誤以為遠離地面後重力消失，只計淨力 \\(F' = mg = F/2\\)。",
        C: "正確。推力須同時克服高空重力 \\(mg/4\\) 及提供向上淨力 \\(mg\\)，合計 \\(\\frac{5}{4}mg = \\frac{5F}{8}\\)。",
        D: "平方反比失誤。誤把距地心 \\(2R\\) 處的重力減半為 \\(mg/2\\)，算出 \\(\\frac{3}{2}mg = \\frac{3F}{4}\\)。"
      },
      tip: "火箭加速上升時，推力由兩部分組成：「抵消當地重力」＋「提供 \\(ma\\)」。題目要求高空加速度仍等於地面常數 \\(g\\)，所以 \\(ma = mg\\) 這項完全不變，改變的只有當地重力 \\(mg'\\)！",
      svg: null,
      sim: null
    },
    {
      num: 13,
      title: "繩上駐波的相位特性、波速與波長分析",
      topic: "waves",
      subtopic: "駐波特性與波速",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "必背", expr: "v = f\\lambda", must: true },
        { code: "駐波條件", expr: "L = n\\left(\\frac{\\lambda}{2}\\right)", must: true }
      ],
      steps: [
        "在駐波中，同一波腹環（即兩個相鄰波節之間）的所有粒子同時達致最高點、同時經過平衡位置，彼此<strong>同相（同步）振動</strong> → 敍述 (1) 正確。",
        "增加繩的張力會令繩上橫波的波速 \\(v\\) 增加。若要保持繩長 \\(L\\) 與駐波圖樣不變，則波長 \\(\\lambda\\) 維持不變；由 \\(v = f\\lambda\\) 可知，振動器頻率 \\(f = v/\\lambda\\) 必須相應增加 → 敍述 (2) 正確。",
        "觀察題圖，振動器與牆之間共形成 <strong>3 個半波長環（3 個波腹）</strong>，故 \\(L = 3 \\times \\frac{\\lambda}{2} = \\frac{3}{2}\\lambda\\)，解得 \\(\\lambda = \\frac{2L}{3}\\)，而非 \\(\\frac{L}{3}\\) → 敍述 (3) 錯誤。"
      ],
      options: {
        A: "正確。(1) 與 (2) 準確反映駐波相位規律及張力對波速與頻率的影響，並避開 (3) 的半波長陷阱。",
        B: "錯判波長。把每個波腹環誤當作一個完整波長，從而誤判 \\(\\lambda = L/3\\)。",
        C: "概念倒錯。既誤認兩相鄰波節間粒子不同步，又錯算波長為 \\(L/3\\)。",
        D: "落入 (3) 的經典陷阱，忘記駐波相鄰兩波節的距離是半個波長 \\(\\lambda/2\\) 而非 \\(\\lambda\\)。"
      },
      tip: "數駐波波長必背口訣：「<strong>一個波環（波腹）等於半個波長 \\(\\lambda/2\\)</strong>」！題圖有 3 個環，所以是 \\(1.5\\lambda = L \\implies \\lambda = 2L/3\\)。",
      svg: null,
      sim: {
        path: "../transverse_wave.html",
        title: "橫波與波長相位互動模擬",
        hint: "觀察波速、頻率與波長之間的關聯 \\(v = f\\lambda\\)。"
      }
    },
    {
      num: 14,
      title: "波的疊加原理於干涉、駐波與折射現象之判別",
      topic: "waves",
      subtopic: "波的疊加原理",
      extended: false,
      difficulty: 1,
      ans: "C",
      formulas: [
        { code: "疊加原理", expr: "y_{\\text{總}} = y_1 + y_2", must: false }
      ],
      steps: [
        "波的疊加原理指：當兩列或多列波在同一空間相遇重疊時，質點的合位移等於各列波單獨引起位移的矢量和。",
        "現象 (1)：水波重疊產生振幅增強（相長干涉）與減弱（相消干涉）的區域，直接體現波的疊加原理 → 正確。",
        "現象 (2)：兩列同頻率、振幅相同的波沿相反方向行進並重疊形成駐波，正是疊加原理的典型應用 → 正確。",
        "現象 (3)：波進入另一介質時波速改變屬於<strong>折射現象</strong>，取決於介質本身的物理性質，只涉及單一列波，並不涉及多列波的疊加 → 錯誤。"
      ],
      options: {
        A: "不完整。忽略了駐波本身亦是兩列反向行波互相疊加的結果。",
        B: "概念混淆。波跨介質變速屬折射特性，與波的疊加原理無關。",
        C: "正確。干涉圖樣與駐波形成均源於多列波重疊時的位移疊加。",
        D: "錯誤。誤將折射變速歸入疊加原理，並遺漏了最典型的水波干涉。"
      },
      tip: "在 HKDSE 課程中，凡屬「<strong>干涉（雙縫、水波、聲波）</strong>」及「<strong>駐波</strong>」，底層機制全皆是波的疊加原理；反射、折射和單縫衍射（狹義幾何變化）則不要與之混淆。",
      svg: null,
      sim: {
        path: "../sims/wave-interference.html",
        title: "雙源水波疊加與干涉模擬",
        hint: "觀察兩組水波重疊時如何形成振幅不同的相長與相消區域。"
      }
    },
    {
      num: 15,
      title: "縱波粒子瞬時位置圖的波長、速率與運動方向分析",
      topic: "waves",
      subtopic: "縱波的粒子位移與運動",
      extended: false,
      difficulty: 3,
      ans: "D",
      formulas: [
        { code: "縱波模型", expr: "s(x,t) = -A\\sin\\!\\left(\\frac{2\\pi}{\\lambda}(x - x_0) \\mp \\omega t\\right)", must: false }
      ],
      steps: [
        "對照平衡位置圖 (1) 與瞬時位置圖 (2)（每大格設為 1 單位）：\\(b\\) 與 \\(j\\) 處於零位移且兩側粒子向其靠攏，為<strong>相鄰密部中心</strong>，故波長 \\(\\lambda = 9 - 1 = 8\\) 格；\\(f\\) 處於零位移且兩側粒子遠離，為<strong>疏部中心</strong>；\\(d\\) 與 \\(h\\) 則達致最大向左／向右位移。",
        "檢視 (1)：\\(c\\)（平衡於 2）與 \\(k\\)（平衡於 10）相差正好 \\(8\\) 格，彼此<strong>同相振動</strong>，瞬時位移同為向左約 \\(0.8\\) 格，故不論平衡間距還是此刻瞬時間距皆正好為一個波長 \\(\\lambda\\) → (1) 正確。",
        "檢視 (2)：\\(f\\) 正處於平衡位置（位移為零）。對行波而言，粒子經過平衡位置時具有<strong>最大速率</strong>（真正瞬時靜止的是處於最大位移的 \\(d\\) 與 \\(h\\)）→ (2) 錯誤。",
        "檢視 (3)：\\(i\\) 與 \\(k\\) 對稱地分佈在密部中心 \\(j\\) 的兩側（距離各為 \\(\\lambda/8\\)）。利用波形微移法：若波向右行，下一刻密部 \\(j\\) 右移，\\(i\\)（正向右靠向最大位移）與 \\(k\\)（正由向左回歸平衡）<strong>均向右運動</strong>；若波向左行，則兩者<strong>均向左運動</strong>。無論波向哪方傳播，\\(i\\) 與 \\(k\\) 此刻必沿相同方向運動 → (3) 正確。"
      ],
      options: {
        A: "高頻概念陷阱！誤把疏部中心 \\(f\\)（零位移）當成瞬時靜止，實際上零位移處速率最大。",
        B: "不完整。忽略了同相粒子 \\(c\\) 與 \\(k\\) 的間距正好等於相鄰兩密部 \\(b\\) 與 \\(j\\) 的距離（即 \\(1\\lambda\\)）。",
        C: "錯誤。誤判 \\(f\\) 瞬時靜止，亦未能畫出 \\(s\\text{-}x\\) 圖判斷 \\(i\\) 與 \\(k\\) 的運動方向。",
        D: "正確。\\(c\\) 與 \\(k\\) 相隔一個波長，且對稱夾着密部 \\(j\\) 的 \\(i\\) 與 \\(k\\) 恆同向運動，與波的傳播方向無關。"
      },
      tip: "拆解縱波粒子圖的最強套路：<strong>立刻把縱波翻譯成 \\(s\\text{-}x\\) 橫波正弦圖</strong>（向右位移畫上方、向左畫下方）！波峰波谷（\\(d, h\\)）瞬時靜止，過零點（\\(b, f, j\\)）速率最大，且凡處於同一段單調斜坡上的粒子（如 \\(i, j, k\\)）必然同向運動。",
      svg: {
        caption: "原創分析圖：將縱波粒子轉換為 \\(s\\text{-}x\\) 位移正弦圖，一眼看穿波長、靜止點與 \\(i, k\\) 同向運動",
        code: "<svg viewBox=\"0 0 420 215\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q15-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-ink)\"/></marker><marker id=\"q15-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-green)\"/></marker></defs><line x1=\"34\" y1=\"105\" x2=\"396\" y2=\"105\" stroke=\"var(--svg-ink)\" stroke-width=\"1.5\" marker-end=\"url(#q15-ink)\"/><line x1=\"34\" y1=\"180\" x2=\"34\" y2=\"24\" stroke=\"var(--svg-ink)\" stroke-width=\"1.5\" marker-end=\"url(#q15-ink)\"/><text x=\"18\" y=\"34\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">+s</text><text x=\"14\" y=\"47\" font-size=\"9.5\" fill=\"var(--svg-muted)\">(右)</text><text x=\"18\" y=\"178\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">-s</text><text x=\"400\" y=\"109\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">x</text><path d=\"M 46 65 C 58 77, 68 92, 78 105 C 95 128, 120 162, 142 162 C 164 162, 189 128, 206 105 C 223 82, 248 48, 270 48 C 292 48, 317 82, 334 105 C 344 118, 354 133, 366 145\" fill=\"none\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\"/><path d=\"M 46 57 C 58 68, 68 83, 78 96 C 95 119, 120 156, 142 161 C 164 166, 189 136, 206 114 C 223 91, 248 52, 270 49 C 292 46, 317 75, 334 96 C 344 109, 354 124, 366 137\" fill=\"none\" stroke=\"var(--svg-muted)\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><circle cx=\"78\" cy=\"105\" r=\"3.5\" fill=\"var(--svg-red)\"/><text x=\"78\" y=\"122\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-red)\">b(密)</text><circle cx=\"110\" cy=\"145\" r=\"3.8\" fill=\"var(--svg-amber)\"/><text x=\"110\" y=\"161\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">c</text><circle cx=\"142\" cy=\"162\" r=\"3.5\" fill=\"var(--svg-muted)\"/><text x=\"142\" y=\"177\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--svg-muted)\">d(靜)</text><circle cx=\"206\" cy=\"105\" r=\"4\" fill=\"var(--svg-red)\"/><text x=\"206\" y=\"95\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-red)\">f(疏·最速)</text><circle cx=\"270\" cy=\"48\" r=\"3.5\" fill=\"var(--svg-muted)\"/><text x=\"270\" y=\"39\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--svg-muted)\">h(靜)</text><circle cx=\"302\" cy=\"65\" r=\"4\" fill=\"var(--svg-green)\"/><text x=\"291\" y=\"68\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">i</text><line x1=\"302\" y1=\"61\" x2=\"302\" y2=\"43\" stroke=\"var(--svg-green)\" stroke-width=\"2\" marker-end=\"url(#q15-green)\"/><circle cx=\"334\" cy=\"105\" r=\"3.5\" fill=\"var(--svg-red)\"/><text x=\"334\" y=\"121\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-red)\">j(密)</text><circle cx=\"366\" cy=\"145\" r=\"4\" fill=\"var(--svg-green)\"/><text x=\"378\" y=\"149\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">k</text><line x1=\"366\" y1=\"141\" x2=\"366\" y2=\"123\" stroke=\"var(--svg-green)\" stroke-width=\"2\" marker-end=\"url(#q15-green)\"/><line x1=\"110\" y1=\"192\" x2=\"366\" y2=\"192\" stroke=\"var(--svg-amber)\" stroke-width=\"1.8\"/><line x1=\"110\" y1=\"186\" x2=\"110\" y2=\"198\" stroke=\"var(--svg-amber)\" stroke-width=\"1.8\"/><line x1=\"366\" y1=\"186\" x2=\"366\" y2=\"198\" stroke=\"var(--svg-amber)\" stroke-width=\"1.8\"/><text x=\"238\" y=\"207\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">c 到 k 恰為一個波長 λ (虛線示波向右微移：i, k 同向向上即向右)</text></svg>"
      },
      sim: {
        path: "../longitudinal_wave.html",
        title: "縱波密部疏部與粒子振動模擬",
        hint: "對照點陣粒子與正弦位移曲線，觀察疏密部中心粒子與最大位移粒子的瞬時速率。"
      }
    },
    {
      num: 16,
      title: "凸透鏡於焦點處形成虛像的物距與放大率特性",
      topic: "waves",
      subtopic: "凸透鏡虛像成像",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "DSE 表 C3", expr: "\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}", must: false },
        { code: "必背", expr: "m = \\frac{|v|}{u}", must: true }
      ],
      steps: [
        "凸透鏡焦距 \\(f \\gt 0\\)。題示像位於焦點 \\(F\\) 處且為<strong>虛像</strong>，故像距 \\(v = -f\\)。",
        "代入透鏡公式（或由作圖法逆推）：\\[\\frac{1}{u} + \\frac{1}{-f} = \\frac{1}{f} \\implies \\frac{1}{u} = \\frac{2}{f} \\implies u = \\frac{f}{2}\\]",
        "由此逐項檢視：(1) 物體位於 \\(u = f/2\\)（焦點以內），並非無限遠處（無限遠處物體形成的是異側<strong>實像</strong>）→ (1) 錯誤。",
        "(2) 線放大率 \\(m = \\frac{|v|}{u} = \\frac{f}{f/2} = 2\\)，而且凸透鏡所成的虛像<strong>必定放大</strong>（物體較成像小），故「物體較成像大」錯誤 → (2) 錯誤。",
        "(3) 單塊透鏡所成的虛像必定與物體位於透鏡的<strong>同一側</strong>（此處物與像均在透鏡左側）→ (3) 正確。"
      ],
      options: {
        A: "混淆透鏡種類。只有<strong>凹透鏡</strong>所成的虛像才縮小（物大於像），凸透鏡作放大鏡時虛像恆大於物體。",
        B: "正確。物體置於 \\(u = f/2\\) 處，與位於 \\(F\\) 的兩倍放大虛像同處於透鏡一側。",
        C: "雙重誤判。誤將「實像成於焦點（物在無限遠）」套用於虛像，且顛倒了凸透鏡虛像的大小關係。",
        D: "落入 (1) 的陷阱。沒有留意題圖標明是「虛像」，誤以為像在焦點就必然物在無限遠。"
      },
      tip: "看到「像在焦點 \\(F\\)」，切忌條件反射答「物在無限遠」！先看是<strong>實像</strong>（異側，\\(u = \\infty\\)）還是<strong>虛像</strong>（同側，凸透鏡 \\(u = f/2\\)）。",
      svg: null,
      sim: {
        path: "../lens_ray_diagram.html",
        title: "凸透鏡與凹透鏡光線圖模擬",
        hint: "把物體移至凸透鏡焦距一半（\\(u = 0.5f\\)）處，驗證放大兩倍的虛像正好落在焦點 \\(F\\)。"
      }
    },
    {
      num: 17,
      title: "斜入射光線穿過凹透鏡後的出射光線作圖判斷",
      topic: "waves",
      subtopic: "凹透鏡光線圖與發散作用",
      extended: false,
      difficulty: 3,
      ans: "C",
      formulas: [
        { code: "發散原則", expr: "\\text{凹透鏡使所有非光心光線偏離主軸（向上偏折）}", must: false }
      ],
      steps: [
        "凹透鏡屬<strong>發散透鏡</strong>，會使射在主軸上方的光線相對於原入射方向<strong>向上偏折（遠離主軸）</strong>。觀察原入射光線 \\(Y\\) 的直線延長線：其斜向下行並落在透鏡光心 \\(O\\) 與右側焦點 \\(F'\\) 之間（約 \\(d \\approx f/2 \\lt f\\)）。",
        "光線 \\(S\\) 較 \\(Y\\) 的原方向更向下彎折（偏向主軸），那是凸透鏡的會聚效果，故立即排除 \\(S\\)。",
        "使用標準<strong>副焦平面作圖法</strong>：過光心 \\(O\\) 作一條平行於 \\(Y\\) 的輔助直線，反方向延伸交左側焦平面（過 \\(F\\) 的垂直線）於一點 \\(A\\)。由於 \\(Y\\) 的向下斜率甚大（射向比 \\(F'\\) 更近透鏡的位置），交點 \\(A\\) 的高度<strong>高於</strong>光線 \\(Y\\) 擊中透鏡的入射點！",
        "凹透鏡出射光線的反向延長線必經過該副焦點 \\(A\\)。由較高的 \\(A\\) 點連至較低的透鏡入射點再向右延伸，出射光線雖然較原方向向上偏折（發散），但<strong>依然斜向下行</strong>（介乎水平線 \\(Q\\) 與原直線延長線之間），故只有光線 \\(R\\) 符合！"
      ],
      options: {
        A: "經典陷阱！光線 \\(P\\) 反向指向主焦點 \\(F\\)，這只適用於<strong>平行於主軸</strong>的入射光線，而不適用於已大幅斜向下的光線 \\(Y\\)。",
        B: "經典陷阱！光線 \\(Q\\) 平行於主軸出射，但這要求入射光線精準瞄向右側焦點 \\(F'\\)；題圖中 \\(Y\\) 的延長線明顯落在 \\(O\\) 與 \\(F'\\) 之間（比瞄向 \\(F'\\) 更陡）。",
        C: "正確。由輔助焦平面作圖及薄透鏡公式（虛擬物距 \\(u = -d\\) 且 \\(d \\lt f\\)，得實焦點側斜向下行）確認出射線相較原方向向上發散但仍斜向下行，最能由 \\(R\\) 代表。",
        D: "方向相反。光線 \\(S\\) 較原方向更偏向主軸，屬於會聚（凸透鏡）而非發散作用。"
      },
      tip: "「發散透鏡」不等於「出射線一定向上翹」！發散是指<strong>相對於入射光線原方向偏離主軸</strong>。只要入射線瞄準比 \\(F'\\) 更近透鏡的地方（\\(d \\lt f\\)），經凹透鏡發散後雖變平緩，卻仍會向下穿越主軸！",
      svg: {
        caption: "原創分析圖：過光心作平行於 \\(Y\\) 的輔助線交左焦平面於 \\(A\\)，連線 \\(A\\) 與入射點即得出射線 \\(R\\)",
        code: "<svg viewBox=\"0 0 420 215\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q17-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"q17-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-green)\"/></marker><marker id=\"q17-muted\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-muted)\"/></marker></defs><line x1=\"24\" y1=\"132\" x2=\"396\" y2=\"132\" stroke=\"var(--svg-ink)\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"28\" x2=\"200\" y2=\"192\" stroke=\"var(--svg-ink)\" stroke-width=\"2.2\"/><path d=\"M 192 22 L 200 32 L 208 22 M 192 198 L 200 188 L 208 198\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><line x1=\"110\" y1=\"16\" x2=\"110\" y2=\"195\" stroke=\"var(--svg-green)\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"127\" x2=\"110\" y2=\"137\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><text x=\"102\" y=\"151\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">F</text><line x1=\"290\" y1=\"127\" x2=\"290\" y2=\"137\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><text x=\"286\" y=\"151\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">F'</text><text x=\"186\" y=\"147\" font-size=\"10.5\" fill=\"var(--svg-muted)\">O</text><line x1=\"90\" y1=\"18\" x2=\"200\" y2=\"95\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\" marker-end=\"url(#q17-blue)\"/><text x=\"75\" y=\"28\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-blue)\">Y</text><line x1=\"200\" y1=\"95\" x2=\"312\" y2=\"173\" stroke=\"var(--svg-red)\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\"/><text x=\"316\" y=\"179\" font-size=\"10\" fill=\"var(--svg-red)\">原方向延長線 (d &lt; f)</text><line x1=\"82\" y1=\"49\" x2=\"258\" y2=\"173\" stroke=\"var(--svg-muted)\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/><text x=\"26\" y=\"52\" font-size=\"9.5\" fill=\"var(--svg-muted)\">平行於 Y 過 O</text><circle cx=\"110\" cy=\"69\" r=\"4\" fill=\"var(--svg-green)\"/><text x=\"116\" y=\"63\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">A (左焦平面交點)</text><line x1=\"110\" y1=\"69\" x2=\"200\" y2=\"95\" stroke=\"var(--svg-green)\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><line x1=\"200\" y1=\"95\" x2=\"378\" y2=\"147\" stroke=\"var(--svg-green)\" stroke-width=\"2.8\" marker-end=\"url(#q17-green)\"/><text x=\"383\" y=\"152\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-green)\">R</text><line x1=\"200\" y1=\"95\" x2=\"352\" y2=\"95\" stroke=\"var(--svg-grid)\" stroke-width=\"1.5\" marker-end=\"url(#q17-muted)\"/><text x=\"358\" y=\"99\" font-size=\"10.5\" fill=\"var(--svg-muted)\">Q (水平)</text><text x=\"308\" y=\"118\" font-size=\"10\" font-weight=\"600\" fill=\"var(--svg-green)\">向上發散但仍下行</text></svg>"
      },
      sim: {
        path: "../sims/ray-diagram-lens.html",
        title: "透鏡光線追蹤互動模擬",
        hint: "切換至凹透鏡，嘗試調整光線傾角與焦距以體會副焦平面的作圖規律。"
      }
    },
    {
      num: 18,
      title: "凸透鏡實像的線放大率與像距線性關係圖像",
      topic: "waves",
      subtopic: "透鏡公式與線放大率圖像",
      extended: true,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 C3", expr: "\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}", must: false },
        { code: "必背", expr: "m = \\frac{v}{u}", must: true }
      ],
      steps: [
        "題目把清晰像投射到屏幕上，故所成為<strong>實像</strong>（\\(u \\gt f\\)，\\(v \\gt f\\)，\\(f \\gt 0\\)）。",
        "將薄透鏡公式 \\(\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}\\) 兩邊同乘以像距 \\(v\\)：\\[\\frac{v}{u} + 1 = \\frac{v}{f}\\]",
        "代入實像線放大率定義 \\(m = \\frac{v}{u}\\)，整理為 \\(m\\) 對 \\(v\\) 的函數：\\[m = \\frac{1}{f}v - 1\\]",
        "此式為斜率為 \\(\\frac{1}{f} \\gt 0\\) 的直線；當 \\(m = 0\\) 時，橫軸截距 \\(v = f \\gt 0\\)（因為實像像距必定大於焦距 \\(f\\)），對應圖像 A。"
      ],
      options: {
        A: "正確。呈現正斜率（\\(1/f\\)）直線，且具有正的橫軸截距 \\(v = f\\)，與 \\(m = \\frac{1}{f}v - 1\\) 完全一致。",
        B: "漏減常數項陷阱。直線過原點代表 \\(m \\propto v\\)，忘記 \\(v\\) 增大時物距 \\(u\\) 同時減小，且實像必滿足 \\(v \\gt f\\)。",
        C: "錯誤。誤以為 \\(m\\) 與 \\(v\\) 呈非線性上凹曲線關係。",
        D: "錯誤。誤以為 \\(m\\) 隨 \\(v\\) 趨近飽和而呈下凹曲線。"
      },
      tip: "這是 HKDSE 實驗與 MC 的王牌線性化公式！背熟兩組推導：\\(m = \\frac{v}{f} - 1\\)（\\(m\\text{-}v\\) 圖直線，橫截距 \\(f\\)，斜率 \\(1/f\\)）以及 \\(\\frac{1}{m} = \\frac{u}{f} - 1\\)（\\(m^{-1}\\text{-}u\\) 圖直線）。",
      svg: {
        caption: "原創分析圖：實像線放大率 \\(m = \\frac{1}{f}v - 1\\) 的直線截距與斜率物理意義",
        code: "<svg viewBox=\"0 0 420 205\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q18-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-ink)\"/></marker></defs><line x1=\"55\" y1=\"142\" x2=\"360\" y2=\"142\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\" marker-end=\"url(#q18-ink)\"/><line x1=\"82\" y1=\"192\" x2=\"82\" y2=\"20\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\" marker-end=\"url(#q18-ink)\"/><text x=\"368\" y=\"146\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-ink)\">v</text><text x=\"66\" y=\"28\" font-size=\"12\" font-weight=\"700\" fill=\"var(--svg-ink)\">m</text><text x=\"68\" y=\"156\" font-size=\"11\" fill=\"var(--svg-muted)\">0</text><line x1=\"82\" y1=\"182\" x2=\"152\" y2=\"142\" stroke=\"var(--svg-muted)\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"152\" y1=\"142\" x2=\"328\" y2=\"41\" stroke=\"var(--svg-blue)\" stroke-width=\"3\"/><circle cx=\"152\" cy=\"142\" r=\"4.5\" fill=\"var(--svg-red)\"/><text x=\"152\" y=\"161\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-red)\">v = f</text><circle cx=\"82\" cy=\"182\" r=\"3.5\" fill=\"var(--svg-muted)\"/><text x=\"62\" y=\"186\" text-anchor=\"end\" font-size=\"11\" fill=\"var(--svg-muted)\">-1</text><path d=\"M 215 106 L 285 106 L 285 66\" fill=\"none\" stroke=\"var(--svg-green)\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"292\" y=\"92\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">斜率 = 1 / f</text><rect x=\"210\" y=\"155\" width=\"176\" height=\"36\" rx=\"6\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\"/><text x=\"298\" y=\"177\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">m = (1/f) v - 1 (實像 v &gt; f)</text></svg>"
      },
      sim: {
        path: "../sims/optics-bench.html",
        title: "光學實驗台與成像量度模擬",
        hint: "沿光具座移動凸透鏡與屏幕，紀錄不同 \\(u\\) 下實像的 \\(v\\) 與放大率 \\(m\\)。"
      }
    },
    {
      num: 19,
      title: "單色光雙縫條紋圖樣涉及的波動物理現象",
      topic: "waves",
      subtopic: "楊氏雙縫實驗（衍射與干涉）",
      extended: false,
      difficulty: 1,
      ans: "D",
      formulas: [
        { code: "DSE 表 C1", expr: "\\Delta y = \\frac{\\lambda D}{a}", must: false }
      ],
      steps: [
        "檢視 (1) 色散：題目明確使用<strong>單色光束</strong>（只含單一波長／單一顏色），且雙縫實驗並未透過稜鏡按不同波長折射分離複色光，因此不涉及色散 → (1) 錯誤。",
        "檢視 (2) 衍射：光波通過兩條狹窄細縫時必須先發生<strong>衍射（繞射）</strong>向四周擴散，兩束光才能在屏幕前的空間重疊 → (2) 正確。",
        "檢視 (3) 干涉：兩束經雙縫衍射出來的相干光波在空間重疊，發生相長及相消<strong>干涉</strong>，從而在屏幕上形成明暗相間的等距條紋 → (3) 正確。"
      ],
      options: {
        A: "錯誤。單色光不會發生色散，且忽略了形成條紋的核心波動機制。",
        B: "不完整。若沒有細縫處的衍射令光束擴散重疊，兩束光只會形成兩條獨立亮線而無法干涉。",
        C: "錯誤。誤以為雙縫涉及色散，又漏選了直接產生明暗條紋的干涉現象。",
        D: "正確。雙縫條紋的形成必須先經細縫衍射擴散，再由兩束相干光干涉重疊而成。"
      },
      tip: "記住楊氏雙縫實驗的「兩步曲」：<strong>先衍射（繞射擴散）→ 後干涉（疊加生紋）</strong>；只有白光射向三稜鏡或光柵呈現七色光譜時才討論色散／分光。",
      svg: null,
      sim: {
        path: "../sims/wave-interference.html",
        title: "雙縫衍射與干涉條紋模擬",
        hint: "觀察平面波穿過雙縫後先衍射成半圓波陣面、再互相干涉產生亮暗紋的過程。"
      }
    },
    {
      num: 20,
      title: "衍射光柵由第二級繞射角求最高可觀察級數",
      topic: "waves",
      subtopic: "衍射光柵最高級數",
      extended: true,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 C2", expr: "d\\sin\\theta = n\\lambda", must: false }
      ],
      steps: [
        "由衍射光柵公式 \\(d\\sin\\theta = n\\lambda\\)。題示第二級衍射束位於中央光束兩側各 \\(48^\\circ\\)，故 \\(n = 2\\) 時 \\(\\theta_2 = 48^\\circ\\)：\\[d\\sin 48^\\circ = 2\\lambda \\implies \\frac{d}{\\lambda} = \\frac{2}{\\sin 48^\\circ} \\approx \\frac{2}{0.7431} \\approx 2.69\\]",
        "對可觀察到的最高級數 \\(n_{\\max}\\)，必須滿足 \\(\\sin\\theta \\lt 1\\)（即 \\(\\theta \\lt 90^\\circ\\)）：\\[n_{\\max} = \\left\\lfloor \\frac{d}{\\lambda} \\right\\rfloor = \\lfloor 2.69 \\rfloor = 2\\]",
        "驗算第三級：\\(\\sin\\theta_3 = 3 \\times \\frac{\\sin 48^\\circ}{2} \\approx 1.115 \\gt 1\\)（無解），可見第三級並不存在，最高可觀察到的就是第二級！"
      ],
      options: {
        A: "正確。\\(d/\\lambda = 2/\\sin 48^\\circ \\approx 2.69\\)，向下取整得最高可觀察級數為第二級。",
        B: "高頻陷阱！誤以角度線性比例代替正弦值（誤算 \\(90^\\circ / 48^\\circ \\times 2 = 3.75\\) 取 3），忽視大角度時 \\(\\sin\\theta\\) 增長放緩。",
        C: "審題陷阱！誤將 \\(48^\\circ\\) 當作兩條第二級光束之間的總夾角而除以 2 取 \\(\\theta_2 = 24^\\circ\\)（算出 \\(2/\\sin 24^\\circ = 4.92\\) 取 4）。",
        D: "雙重誤差。既誤取 \\(\\theta_2 = 24^\\circ\\) 又錯誤向上取整（4.92 進位為 5）。"
      },
      tip: "衍射光柵必看清角度標示是「與中央光束夾角 \\(\\theta\\)」還是「兩側同級光束總夾角 \\(2\\theta\\)」！此外 \\(\\sin\\theta\\) 與 \\(n\\) 成正比而非 \\(\\theta\\) 與 \\(n\\) 成正比，且 \\(n_{\\max}\\) 永遠<strong>向下取整</strong>。",
      svg: null,
      sim: {
        path: "../diffraction_grating.html",
        title: "衍射光柵各級亮紋角度模擬",
        hint: "調整光柵間距與波長使第二級位於 48°，親自驗證第三級無法出現在 90° 以內。"
      }
    },
    {
      num: 21,
      title: "點電荷電量與間距同時加倍的庫侖靜電力變化",
      topic: "em",
      subtopic: "庫侖定律",
      extended: false,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "DSE 表 D1", expr: "F = \\frac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2}", must: false }
      ],
      steps: [
        "由庫侖定律，兩小帶電球體之間的靜電力大小為 \\(F = \\frac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2}\\)。",
        "當兩個球體的電荷量各自增至 \\(2Q_1\\) 與 \\(2Q_2\\)，且間距亦增至 \\(2r\\) 時，新的靜電力大小為：\\[F' = \\frac{(2Q_1)(2Q_2)}{4\\pi\\varepsilon_0 (2r)^2} = \\frac{4Q_1 Q_2}{4 \\cdot 4\\pi\\varepsilon_0 r^2} = F\\]"
      ],
      options: {
        A: "漏乘其一電量。誤以為分子只倍增一次而分母增至四倍，錯得 \\(2/4 = F/2\\)。",
        B: "正確。分子 \\(2 \\times 2 = 4\\) 與分母 \\(2^2 = 4\\) 剛好抵消，靜電力量值維持為 \\(F\\)。",
        C: "忘記距離平方。誤以 \\(F \\propto Q_1 Q_2 / r\\) 計算，錯得 \\(4/2 = 2F\\)。",
        D: "忽略間距改變。只計電量各自加倍令力變 4 倍，忘記間距加倍亦會使力減弱至四分之一。"
      },
      tip: "做庫侖定律與萬有引力比例題時，養成把改變倍數逐個套入括號的習慣：\\(\\frac{(2)(2)}{(2)^2} = 1\\)，就能杜絕漏寫平方或漏計其中一個電荷的低級錯誤。",
      svg: null,
      sim: {
        path: "../electrostatics_basic.html",
        title: "靜電力與庫侖定律互動模擬",
        hint: "嘗試把兩電荷電量及間距同時調整至兩倍，觀察靜電力大小保持不變。"
      }
    },
    {
      num: 22,
      title: "四個定值電阻於混聯網絡中的最小等效電阻配置",
      topic: "em",
      subtopic: "串並聯等效電阻優化",
      extended: false,
      difficulty: 2,
      ans: "B",
      formulas: [
        { code: "DSE 表 D5", expr: "R_{\\text{串}} = R_1 + R_2", must: false },
        { code: "DSE 表 D6", expr: "\\frac{1}{R_{\\text{並}}} = \\frac{1}{R_a} + \\frac{1}{R_b}", must: false }
      ],
      steps: [
        "觀察電路拓撲：左側為一並聯組合（上支路兩電阻串聯 \\(R_a + R_b\\)，下支路單電阻 \\(R_c\\)），再整體與右側單電阻 \\(R_d\\) 串聯，總等效電阻為：\\[R_{XY} = \\frac{(R_a + R_b)R_c}{R_a + R_b + R_c} + R_d\\]",
        "由於 \\(R_d\\) 直接百分百計入總電阻，必須優先把最小的電阻 \\(10\\,\\Omega\\) 放在串聯位 \\(R_d\\)（若改放 \\(20\\,\\Omega\\)，即使把 \\(10\\,\\Omega\\) 放於並聯支路 \\(R_c\\)，總電阻也會升至 \\(\\frac{70\\times 10}{80} + 20 = 28.75\\,\\Omega\\)）。",
        "固定 \\(R_d = 10\\,\\Omega\\) 後，餘下三個電阻 \\(\\{20, 30, 40\\}\\,\\Omega\\) 之和恆為 \\(R_a + R_b + R_c = 90\\,\\Omega\\)。要使分式 \\(\\frac{(R_a + R_b)R_c}{90}\\) 最小，應讓兩因數相差最懸殊，即取下支路 \\(R_c = 20\\,\\Omega\\)，上支路 \\(R_a + R_b = 30 + 40 = 70\\,\\Omega\\)。",
        "代入計算全球最小等效電阻：\\[R_{XY,\\min} = \\frac{70 \\times 20}{70 + 20} + 10 = \\frac{1400}{90} + 10 \\approx 15.56 + 10 = 25.56\\,\\Omega \\approx 25.6\\,\\Omega\\]"
      ],
      options: {
        A: "拓撲誤讀陷阱！誤把左側三個電阻全部當作互相並聯（\\((40\\parallel 30\\parallel 20) + 10 = 9.23 + 10 = 19.2\\,\\Omega\\)），忽略上方兩個電阻實為串聯。",
        B: "正確。將 \\(10\\,\\Omega\\) 放於總串聯位、\\(20\\,\\Omega\\) 放於下支路、\\(30\\,\\Omega\\) 與 \\(40\\,\\Omega\\) 串聯於上支路，達全排列最小值 \\(25.6\\,\\Omega\\)。",
        C: "次優配置陷阱。誤以為先令並聯部分最小最好，把 \\(10\\,\\Omega\\) 置於下支路而將 \\(20\\,\\Omega\\) 置於右側串聯位，得出 \\(28.8\\,\\Omega\\)。",
        D: "方向弄反。雖選了 \\(R_d = 10\\,\\Omega\\)，卻誤將最大的 \\(40\\,\\Omega\\) 放在下支路單獨並聯，反而令並聯積最大，得出 \\(\\frac{50\\times 40}{90} + 10 = 32.2\\,\\Omega\\)。"
      },
      tip: "混聯電阻求極小值兩大心法：① <strong>最小電阻放進純串聯主路</strong>（因為串聯位權重為 1，永遠大於並聯支路的影響力）；② 並聯兩支路電阻總和固定時，「一大一小最懸殊」乘積最小、並聯電阻也最小！",
      svg: {
        caption: "原創分析圖：最小等效電阻的最優配置（窮舉 24 種排列之全域最小值）",
        code: "<svg viewBox=\"0 0 420 190\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"24\" cy=\"92\" r=\"4\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><text x=\"12\" y=\"96\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">X</text><line x1=\"28\" y1=\"92\" x2=\"76\" y2=\"92\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><circle cx=\"76\" cy=\"92\" r=\"3.5\" fill=\"var(--svg-ink)\"/><polyline points=\"76,92 76,48 100,48\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><rect x=\"100\" y=\"35\" width=\"54\" height=\"26\" rx=\"3\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-blue)\" stroke-width=\"2\"/><text x=\"127\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">30 Ω</text><line x1=\"154\" y1=\"48\" x2=\"174\" y2=\"48\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><rect x=\"174\" y=\"35\" width=\"54\" height=\"26\" rx=\"3\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-blue)\" stroke-width=\"2\"/><text x=\"201\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">40 Ω</text><polyline points=\"228,48 252,48 252,92\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><polyline points=\"76,92 76,132 135,132\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><rect x=\"135\" y=\"119\" width=\"58\" height=\"26\" rx=\"3\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-green)\" stroke-width=\"2\"/><text x=\"164\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-green)\">20 Ω</text><polyline points=\"193,132 252,132 252,92\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><circle cx=\"252\" cy=\"92\" r=\"3.5\" fill=\"var(--svg-ink)\"/><line x1=\"252\" y1=\"92\" x2=\"282\" y2=\"92\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><rect x=\"282\" y=\"79\" width=\"58\" height=\"26\" rx=\"3\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-amber)\" stroke-width=\"2.4\"/><text x=\"311\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">10 Ω</text><line x1=\"340\" y1=\"92\" x2=\"388\" y2=\"92\" stroke=\"var(--svg-ink)\" stroke-width=\"2\"/><circle cx=\"392\" cy=\"92\" r=\"4\" fill=\"none\" stroke=\"var(--svg-ink)\" stroke-width=\"1.8\"/><text x=\"403\" y=\"96\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-ink)\">Y</text><text x=\"164\" y=\"24\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--svg-blue)\">上支路串聯 = 70 Ω</text><text x=\"164\" y=\"161\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--svg-green)\">並聯 = 70×20 / 90 = 15.56 Ω</text><text x=\"311\" y=\"122\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--svg-amber)\">主路置最小</text><text x=\"210\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">總最小電阻 R_XY = 15.56 + 10 = 25.6 Ω</text></svg>"
      },
      sim: {
        path: "../series_parallel_circuits.html",
        title: "串並聯電阻網絡互動模擬",
        hint: "比較不同串並聯組合方式下的等效電阻與電流分佈。"
      }
    },
    {
      num: 23,
      title: "變阻器調小過程中串並聯燈泡的逐級燒毀分析",
      topic: "em",
      subtopic: "串並聯分壓與斷路分析",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "必背", expr: "V = IR", must: true }
      ],
      steps: [
        "燈泡 \\(F\\) 處於主路，與並聯組合 \\((G \\parallel H)\\) 及變阻器 \\(R\\) 串聯接於 \\(9\\,\\text{V}\\) 理想電池。由於 \\(G\\) 與 \\(H\\) 完全相同且並聯，流經 \\(F\\) 的電流為 \\(G\\) 或 \\(H\\) 的兩倍（\\(I_F = 2I_G = 2I_H\\)）。",
        "因此在任何時刻，燈泡 \\(F\\) 兩端的電壓 \\(V_F\\) 必定大於燈泡 \\(G\\) 與 \\(H\\) 的電壓 \\(V_G = V_H\\)（對定值電阻燈泡有 \\(V_F = 2V_G\\)；即使考慮鎢絲升溫電阻增大，\\(V_F\\) 仍遠大於 \\(2V_G\\)）。",
        "當變阻器 \\(R\\) 的電阻逐漸減小時，總電流增大，各燈泡電壓隨之上升。\\(V_F\\) 會<strong>率先達致並超過 \\(2\\,\\text{V}\\) 的上限</strong>（此時 \\(V_G = V_H \\le 1\\,\\text{V} \\lt 2\\,\\text{V}\\)），故燈泡 \\(F\\) 首先燒毀。",
        "<strong>關鍵轉折</strong>：燈泡 \\(F\\) 位於主路，一旦燒毀便成為<strong>斷路</strong>，整個電路的電流瞬間跌至零！即使繼續把 \\(R\\) 調至零，亦再無電流流過 \\(G\\) 和 \\(H\\)，故只有燈泡 \\(F\\) 會燒毀。"
      ],
      options: {
        A: "正確。\\(F\\) 分壓最大而最先超額燒毀，並立即切斷主路保護了 \\(G\\) 與 \\(H\\)。",
        B: "分壓倒置。誤以為並聯支路的電壓較主路大，實情剛好相反。",
        C: "忽略總電壓。若 \\(R\\) 減至零且未燒毀，\\(F\\) 將分得超過 \\(6\\,\\text{V}\\)（遠超 \\(2\\,\\text{V}\\) 上限），不可能無燈泡燒毀。",
        D: "高頻陷阱！忘記「動態過程」：直接代入最終 \\(R = 0\\) 算出 \\(V_F = 6\\,\\text{V}, V_G = V_H = 3\\,\\text{V}\\) 便誤以為全燒，忘記 \\(F\\) 早已中途燒毀斷路！"
      },
      tip: "遇見「逐漸調節變阻器＋燈泡燒毀變斷路」題型，切忌只看終點狀態 \\(R = 0\\)！必須按時間順序找出<strong>哪一顆燈泡最先觸及上限</strong>，再判斷它斷路後對剩餘支路的影響。",
      svg: null,
      sim: {
        path: "../sims/rheostat-circuit-path.html",
        title: "變阻器分壓與電流路徑模擬",
        hint: "滑動變阻器觀察主路與支路電流及分壓的動態變化。"
      }
    },
    {
      num: 24,
      title: "市電下並聯發熱元件同時接通的加熱時間計算",
      topic: "em",
      subtopic: "並聯電功率與加熱時間",
      extended: false,
      difficulty: 1,
      ans: "B",
      formulas: [
        { code: "必背", expr: "P = \\frac{E}{t} = \\frac{V^2}{R}", must: true }
      ],
      steps: [
        "將同等份量的水由室溫加熱至 \\(100\\,{}^\\circ\\text{C}\\) 所需的總熱能 \\(E\\) 相同。",
        "由簡化電路圖可見，發熱元件 \\(X\\) 與 \\(Y\\) <strong>並聯</strong>接於恆定電壓 \\(V\\) 的市電電源，因此兩者同時接通時，各自兩端電壓仍維持為 \\(V\\)，各自輸出功率不變：\\[P_X = \\frac{E}{t_X} = \\frac{E}{180}, \\qquad P_Y = \\frac{E}{t_Y} = \\frac{E}{300}\\]",
        "總加熱功率 \\(P_{\\text{總}} = P_X + P_Y\\)，故同時接通所需時間 \\(t\\) 滿足：\\[\\frac{1}{t} = \\frac{1}{t_X} + \\frac{1}{t_Y} = \\frac{1}{180} + \\frac{1}{300} = \\frac{5 + 3}{900} = \\frac{8}{900}\\]",
        "解得：\\[t = \\frac{900}{8} = 112.5\\,\\text{s} \\approx 113\\,\\text{s}\\]"
      ],
      options: {
        A: "計算誤差。未按並聯倒數相加公式正確求解。",
        B: "正確。並聯總功率等於兩者功率相加，求得 \\(t = 112.5\\,\\text{s} \\approx 113\\,\\text{s}\\)。",
        C: "數值錯誤。未正確使用 \\(t = t_X t_Y / (t_X + t_Y)\\)。",
        D: "算術平均陷阱！誤把兩時間直接取平均 \\((180 + 300)/2 = 240\\,\\text{s}\\)，違背雙元件並聯必定比單用最快元件（\\(180\\,\\text{s}\\)）更快的物理直覺。"
      },
      tip: "口訣記住恆壓電源的兩大電熱器時間公式：<strong>並聯加熱（功率相加）</strong>用 \\(\\frac{1}{t} = \\frac{1}{t_1} + \\frac{1}{t_2}\\)（必快過最快的單個）；<strong>串聯加熱（電阻相加）</strong>則用 \\(t = t_1 + t_2\\)！",
      svg: null,
      sim: {
        path: "../series_parallel_circuits.html",
        title: "串並聯電路功率比較模擬",
        hint: "對照相同電阻在並聯與串聯接法下總消耗功率的差異。"
      }
    },
    {
      num: 25,
      title: "家居電器地線的保護機制與安全功能",
      topic: "em",
      subtopic: "家居用電安全與地線功能",
      extended: false,
      difficulty: 1,
      ans: "D",
      formulas: [
        { code: "家居用電安全", expr: "I_{\\text{故障}} = \\frac{V}{R_{\\text{地線}}} \\gg I_{\\text{保險絲}}", must: false }
      ],
      steps: [
        "地線（Earth wire，黃綠雙色）接駁至電器的金屬外殼並直通大地（零電勢），在電器正常運作時<strong>沒有電流</strong>流過地線。",
        "萬一活線鬆脫並碰觸金屬外殼，地線會為故障電流提供一條<strong>極低電阻的接地路徑</strong>，把金屬外殼維持在接近 \\(0\\,\\text{V}\\) 的安全電勢（防止使用者觸電），同時引發極大電流流經活線而將保險絲燒斷（或觸發斷路器跳掣）。",
        "注意辨別：直接負責「切斷電路」的是<strong>保險絲／斷路器</strong>，而地線本身的功能是提供低電阻接地路徑以配合保險絲動作。"
      ],
      options: {
        A: "混淆中線功能。正常運作時為電流提供回路的是<strong>中線（Neutral wire）</strong>，而非地線。",
        B: "概念錯誤。地線接在金屬外殼而非電路末端，中線斷開時地線並不會替代中線構成正常回路。",
        C: "精細字眼陷阱！切斷電路的是<strong>保險絲或斷路器</strong>，地線本身是導通路徑而非開關裝置。",
        D: "正確。精準點出地線在活線漏電觸殼時提供低電阻接地路徑的核心作用。"
      },
      tip: "HKDSE 家居用電選擇題非常看重各安全部件的精確分工：<strong>中線</strong>＝正常回路；<strong>地線</strong>＝觸殼時提供低電阻路徑；<strong>保險絲</strong>＝過流時熔斷切斷活線！",
      svg: null,
      sim: null
    },
    {
      num: 26,
      title: "雙額定燈泡混聯電路的並聯分流電阻計算",
      topic: "em",
      subtopic: "串並聯電路與額定值計算",
      extended: false,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "DSE 表 D7", expr: "P = IV", must: false },
        { code: "必背", expr: "V = IR", must: true }
      ],
      steps: [
        "左側主路燈泡以額定值（\\(6\\,\\text{V},\\,0.6\\,\\text{W}\\)）運作，故其兩端電壓 \\(V_1 = 6\\,\\text{V}\\)，主路總電流為：\\[I_{\\text{總}} = \\frac{P_1}{V_1} = \\frac{0.6}{6} = 0.10\\,\\text{A}\\]",
        "電池總電壓為 \\(12\\,\\text{V}\\)，故右側並聯支路（上方燈泡與電阻 \\(R\\)）的端電壓為：\\[V_{\\text{並}} = 12 - 6 = 6\\,\\text{V}\\]，正好符合上方燈泡的額定電壓 \\(6\\,\\text{V}\\)。",
        "上方燈泡以額定值（\\(6\\,\\text{V},\\,0.3\\,\\text{W}\\)）運作，其支路電流為：\\[I_2 = \\frac{P_2}{V_2} = \\frac{0.3}{6} = 0.05\\,\\text{A}\\]",
        "由分流關係，流經電阻 \\(R\\) 的電流 \\(I_R = I_{\\text{總}} - I_2 = 0.10 - 0.05 = 0.05\\,\\text{A}\\)，故：\\[R = \\frac{V_{\\text{並}}}{I_R} = \\frac{6}{0.05} = 120\\,\\Omega\\]"
      ],
      options: {
        A: "錯誤。可能誤用總電壓 \\(12\\,\\text{V}\\) 或錯算電阻並聯關係。",
        B: "分流遺漏陷阱！\\(60\\,\\Omega = 6 / 0.10\\) 是整個並聯組合的等效電阻（也是左側燈泡電阻），忘記上方燈泡分去了一半電流。",
        C: "數值錯誤。未依額定功率求出各支路實際電流。",
        D: "正確。電阻 \\(R\\) 須分走 \\(0.05\\,\\text{A}\\) 電流（與上方燈泡相同，故電阻亦同為 \\(V^2/P = 36/0.3 = 120\\,\\Omega\\)）。"
      },
      tip: "遇見「額定值運作」的電路題，先別急着算每個燈泡的電阻，直接由 \\(I = P/V\\) 算出各燈泡的額定電流，再用分壓與分流一步解出未知電阻，快又零出錯！",
      svg: null,
      sim: {
        path: "../series_parallel_circuits.html",
        title: "串並聯分壓分流互動電路",
        hint: "觀察當並聯支路電阻相等時如何均分總電流與端電壓。"
      }
    },
    {
      num: 27,
      title: "勻強磁場中閉合等邊三角形載流線圈所受的淨磁力",
      topic: "em",
      subtopic: "勻強磁場中閉合線圈的淨磁力",
      extended: false,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 D9", expr: "F = BIl\\sin\\theta", must: false }
      ],
      steps: [
        "分別以弗林明左手定則及 \\(F = BIl\\sin\\theta\\) 分析三角形三條邊所受的磁力（設電流順時針流動，逆時針結果相同）：",
        "<strong>底邊</strong>與磁場平行（\\(\\theta = 0^\\circ\\) 或 \\(180^\\circ\\)），所受磁力 \\(F_{\\text{底}} = 0\\,\\text{N}\\)。",
        "<strong>左斜邊</strong>與磁場夾角 \\(60^\\circ\\)，磁力大小 \\(F_{\\text{左}} = 0.8 \\times 0.1 \\times 0.03 \\times \\sin 60^\\circ \\approx 2.08 \\times 10^{-3}\\,\\text{N}\\)，方向<strong>指入紙面</strong>（\\(\\otimes\\)）。",
        "<strong>右斜邊</strong>與磁場夾角同為 \\(60^\\circ\\)，磁力大小相等（\\(2.08 \\times 10^{-3}\\,\\text{N}\\)），但垂直於磁場的電流分量方向相反（向下），故磁力方向<strong>指出紙面</strong>（\\(\\odot\\)）。兩力大小相等、方向相反（只構成轉動力偶），矢量總和即<strong>淨磁力為 \\(0\\,\\text{N}\\)</strong>！"
      ],
      options: {
        A: "正確。任何閉合載流線圈置於<strong>勻強磁場</strong>中，各段磁力矢量相加恆為 \\(0\\,\\text{N}\\)（雖然會有淨力矩使其轉動）。",
        B: "忽略矢量抵消。誤以為線圈會受單一方向的非零淨磁力而盲算數值。",
        C: "混淆淨力與兩邊大小之和。誤把方向相反（一入一出）的兩側磁力當作同向相加。",
        D: "數值干擾項。忽略磁力的矢量性質及閉合線圈的通用零淨力結論。"
      },
      tip: "記住一條金科玉律：<strong>任何形狀的閉合載流線圈放在勻強磁場內，所受淨磁力必定等於 \\(0\\,\\text{N}\\)！</strong>（它會轉動是因為兩側受力一入一出形成力矩，切勿把淨力矩誤當成淨力！）",
      svg: {
        caption: "原創分析圖：兩斜邊受力大小相等（\\(BIl\\sin 60^\\circ\\)）但一入紙面、一出紙面，淨磁力抵消為零",
        code: "<svg viewBox=\"0 0 420 205\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q27-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"q27-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-amber)\"/></marker></defs><g stroke=\"var(--svg-blue)\" stroke-width=\"1.3\" stroke-opacity=\"0.65\"><line x1=\"40\" y1=\"38\" x2=\"365\" y2=\"38\" marker-end=\"url(#q27-blue)\"/><line x1=\"40\" y1=\"76\" x2=\"365\" y2=\"76\" marker-end=\"url(#q27-blue)\"/><line x1=\"40\" y1=\"114\" x2=\"365\" y2=\"114\" marker-end=\"url(#q27-blue)\"/><line x1=\"40\" y1=\"152\" x2=\"365\" y2=\"152\" marker-end=\"url(#q27-blue)\"/></g><text x=\"372\" y=\"42\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-blue)\">B = 0.8 T</text><polygon points=\"200,36 126,164 274,164\" fill=\"var(--svg-fill)\" fill-opacity=\"0.5\" stroke=\"var(--svg-ink)\" stroke-width=\"2.6\"/><line x1=\"155\" y1=\"114\" x2=\"175\" y2=\"79\" stroke=\"var(--svg-amber)\" stroke-width=\"2.8\" marker-end=\"url(#q27-amber)\"/><line x1=\"225\" y1=\"79\" x2=\"245\" y2=\"114\" stroke=\"var(--svg-amber)\" stroke-width=\"2.8\" marker-end=\"url(#q27-amber)\"/><line x1=\"220\" y1=\"164\" x2=\"180\" y2=\"164\" stroke=\"var(--svg-amber)\" stroke-width=\"2.8\" marker-end=\"url(#q27-amber)\"/><circle cx=\"156\" cy=\"100\" r=\"10\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-red)\" stroke-width=\"2\"/><line x1=\"150\" y1=\"94\" x2=\"162\" y2=\"106\" stroke=\"var(--svg-red)\" stroke-width=\"2\"/><line x1=\"162\" y1=\"94\" x2=\"150\" y2=\"106\" stroke=\"var(--svg-red)\" stroke-width=\"2\"/><text x=\"74\" y=\"96\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-red)\">F_左 (入紙面 ⊗)</text><text x=\"74\" y=\"111\" font-size=\"10\" fill=\"var(--svg-red)\">2.08 mN</text><circle cx=\"244\" cy=\"100\" r=\"10\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-green)\" stroke-width=\"2\"/><circle cx=\"244\" cy=\"100\" r=\"3.2\" fill=\"var(--svg-green)\"/><text x=\"262\" y=\"96\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">F_右 (出紙面 ⊙)</text><text x=\"262\" y=\"111\" font-size=\"10\" fill=\"var(--svg-green)\">2.08 mN</text><text x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--svg-muted)\">底邊平行於 B：F_底 = 0 N</text><text x=\"200\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">淨磁力 = F_左 + F_右 + F_底 = 0 N（僅生力偶）</text></svg>"
      },
      sim: {
        path: "../sims/magnetic-field-3d.html",
        title: "三維磁場與載流導線受力模擬",
        hint: "觀察電流方向、磁場方向與磁力三者互相垂直的三維空間關係。"
      }
    },
    {
      num: 28,
      title: "非理想變壓器效率與原線圈輸入電流計算",
      topic: "em",
      subtopic: "變壓器效率與輸入電流",
      extended: true,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "必背", expr: "\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\%", must: true },
        { code: "DSE 表 D7", expr: "P = IV", must: false }
      ],
      steps: [
        "已知變壓器輸出功率 \\(P_{\\text{out}} = 18\\,\\text{W}\\)，效率 \\(\\eta = 85\\% = 0.85\\)，先求市電所提供的輸入功率 \\(P_{\\text{in}}\\)：\\[P_{\\text{in}} = \\frac{P_{\\text{out}}}{\\eta} = \\frac{18}{0.85} \\approx 21.18\\,\\text{W}\\]",
        "市電輸入電壓 \\(V_p = 220\\,\\text{V}\\)，故市電提供的原線圈電流為：\\[I_p = \\frac{P_{\\text{in}}}{V_p} = \\frac{21.18}{220} \\approx 0.0963\\,\\text{A} \\approx 0.096\\,\\text{A}\\]",
        "注意題目給出的輸出電壓 \\(5.0\\,\\text{V}\\) 在本題中為干擾數據（只有在需要計算副線圈電流 \\(I_s = 18/5.0 = 3.6\\,\\text{A}\\) 時才會用到）。"
      ],
      options: {
        A: "乘除倒置陷阱！誤把輸入功率算成 \\(18 \\times 0.85 = 15.3\\,\\text{W}\\)，得出 \\(15.3/220 = 0.070\\,\\text{A}\\)（輸入功率竟小於輸出功率，違背能量守恆！）。",
        B: "理想假設陷阱！忽略 \\(85\\%\\) 效率，直接按 \\(P_{\\text{in}} = P_{\\text{out}} = 18\\,\\text{W}\\) 算出 \\(18/220 = 0.082\\,\\text{A}\\)。",
        C: "正確。由 \\(I_p = P_{\\text{out}} / (\\eta V_p) = 18 / (0.85 \\times 220)\\) 求得 \\(0.096\\,\\text{A}\\)。",
        D: "代入錯誤。誤混用了干擾數值輸出電壓 \\(5.0\\,\\text{V}\\) 作計算。"
      },
      tip: "做非理想變壓器效率題時，永遠檢查一步常識：<strong>\\(P_{\\text{in}}\\) 必定大於 \\(P_{\\text{out}}\\)</strong>！所以求輸入電流必定是「除以 \\(\\eta\\)」，結果必定大於理想值 \\(0.082\\,\\text{A}\\)。",
      svg: null,
      sim: null
    },
    {
      num: 29,
      title: "正交勻強電場與磁場中的速度選擇器無偏轉條件",
      topic: "em",
      subtopic: "速度選擇器（正交電場與磁場）",
      extended: true,
      difficulty: 2,
      ans: "D",
      formulas: [
        { code: "必背", expr: "F_E = qE", must: true },
        { code: "DSE 表 D8", expr: "F_B = BQv\\sin\\theta", must: false }
      ],
      steps: [
        "粒子水平穿過正交勻強電場與磁場而不發生偏轉，代表所受的電力與磁力大小相等、方向相反：\\[\\vec{F}_E + \\vec{F}_B = \\vec{0} \\implies q\\vec{E} + q(\\vec{v} \\times \\vec{B}) = \\vec{0}\\]",
        "因電場 \\(\\vec{E}\\) 固定不變，且粒子均水平射入垂直磁場（\\(\\theta = 90^\\circ\\)），兩邊約去電荷 \\(q\\)（不論 \\(q\\) 的大小或正負號），無偏轉條件簡化為：\\[vB = E\\]",
        "檢視 (1)：速率增至 \\(2v\\)、磁場減至 \\(B/2\\)，乘積 \\((2v)(B/2) = vB = E\\)，且方向不變 → <strong>不偏轉</strong>。",
        "檢視 (2)：電荷變為 \\(-q\\)，電力與磁力<strong>同時反向</strong>，大小仍皆為 \\(|q|E = |q|vB\\)，依然互相抵消 → <strong>不偏轉</strong>。",
        "檢視 (3)：電荷變為 \\(2q\\)，電力與磁力<strong>同時加倍</strong>（\\(2qE = 2qvB\\)），依然完全平衡 → <strong>不偏轉</strong>。"
      ],
      options: {
        A: "遺漏 (3)。誤以為電荷量加倍會破壞平衡，忽略電力與磁力皆與電荷量 \\(q\\) 成正比。",
        B: "遺漏 (1)。未察覺速度選擇器的篩選條件取決於乘積 \\(vB = E\\)，當 \\(B\\) 減半時 \\(2v\\) 正好滿足平衡。",
        C: "高頻陷阱！遺漏 (2)，誤以為粒子改帶負電後只會令其中一個力反方向，忘記電場力與磁場力均會同時反向！",
        D: "正確。無偏轉條件 \\(vB = E\\) 與粒子的電荷大小及電性均無關，三組組合全部能水平直線通過。"
      },
      tip: "速度選擇器只挑選「速度 \\(v = E/B\\)（包括射入方向）」，完全<strong>不篩選粒子的電量大小、正負電性或質量</strong>！唯獨若把粒子從反方向射入，磁力反向而電力不變，才會發生偏轉。",
      svg: null,
      sim: null
    },
    {
      num: 30,
      title: "矩形銅圈在勻強磁場內平移的動生電動勢與感生電流",
      topic: "em",
      subtopic: "動生電動勢與磁通量變化",
      extended: true,
      difficulty: 3,
      ans: "D",
      formulas: [
        { code: "DSE 表 D12", expr: "\\varepsilon = N\\frac{\\Delta\\Phi}{\\Delta t}", must: false },
        { code: "必背", expr: "\\varepsilon = Blv", must: true }
      ],
      steps: [
        "先看整體磁通量：整個矩形銅圈在<strong>勻強磁場</strong>內完全平移，穿過線圈的總磁通量 \\(\\Phi = Bhk\\) 維持不變（\\(\\Delta\\Phi/\\Delta t = 0\\)），故迴路淨感生電動勢為零，<strong>銅圈上沒有感生電流</strong> → 敍述 (3) 正確。",
        "再以動生電動勢逐邊分析：橫邊 \\(PQ\\) 與 \\(SR\\) 沿速度 \\(v\\) 方向平移，並不切割磁場線（或從洛倫茲力看，自由電子受力垂直於 \\(PQ\\) 而非沿 \\(PQ\\) 堆積），因此跨 \\(PQ\\) 的電勢差為 \\(0\\)，並非 \\(Bhv\\) → 敍述 (1) 錯誤。",
        "豎邊 \\(QR\\)（長度 \\(k\\)）與 \\(PS\\)（長度 \\(k\\)）均垂直切割磁場線，各自產生動生電動勢 \\(\\varepsilon = Bkv\\)。由弗林明右手定則（磁場入紙、運動向右），電動勢指向<strong>上方</strong>（\\(Q\\) 較 \\(R\\) 高電勢，\\(P\\) 較 \\(S\\) 高電勢）。",
        "由於兩條豎邊的向上電動勢在閉合迴路內彼此對抗，令淨電流 \\(I = 0\\)（無內阻壓降），因此跨 \\(QR\\) 的端電勢差就等於其完整感生電動勢 \\(Bkv\\) → 敍述 (2) 正確！"
      ],
      options: {
        A: "雙重錯誤。\\(PQ\\) 邊平行於運動方向並無切割磁場線（電勢差為零），且遺漏了 (2) 與 (3)。",
        B: "不完整。算對了跨 \\(QR\\) 的電勢差，卻誤以為有電勢差就必然有感生電流。",
        C: "錯辨切割邊。誤把平行於速度的邊 \\(PQ\\)（長 \\(h\\)）當成切割磁場線的導線。",
        D: "正確。垂直切割邊 \\(QR\\) 與 \\(PS\\) 各自建立 \\(Bkv\\) 的電勢差，因兩者極性對頂相消，故整體無感生電流。"
      },
      tip: "最易「一錯就全錯」的電磁感應盲點：<strong>「沒有感生電流」不等於「各邊沒有電勢差」</strong>！把 \\(PS\\) 與 \\(QR\\) 想像成兩枚並聯同朝上的 \\(Bkv\\) 電池：迴路零電流，但上下兩端之間實實在在存在 \\(Bkv\\) 的電勢差！",
      svg: {
        caption: "原創分析圖：\\(PS\\) 與 \\(QR\\) 等效為兩枚同向對頂的 \\(Bkv\\) 電池，迴路無電流但跨 \\(QR\\) 電勢差仍為 \\(Bkv\\)",
        code: "<svg viewBox=\"0 0 420 205\" class=\"ana-svg\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"q30-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-blue)\"/></marker><marker id=\"q30-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1L10 5L0 9z\" fill=\"var(--svg-amber)\"/></marker></defs><g font-size=\"13\" fill=\"var(--svg-muted)\" fill-opacity=\"0.55\" text-anchor=\"middle\"><text x=\"40\" y=\"40\">×</text><text x=\"95\" y=\"40\">×</text><text x=\"150\" y=\"40\">×</text><text x=\"205\" y=\"40\">×</text><text x=\"260\" y=\"40\">×</text><text x=\"40\" y=\"95\">×</text><text x=\"95\" y=\"95\">×</text><text x=\"150\" y=\"95\">×</text><text x=\"205\" y=\"95\">×</text><text x=\"260\" y=\"95\">×</text><text x=\"40\" y=\"150\">×</text><text x=\"95\" y=\"150\">×</text><text x=\"150\" y=\"150\">×</text><text x=\"205\" y=\"150\">×</text><text x=\"260\" y=\"150\">×</text></g><text x=\"36\" y=\"182\" font-size=\"10.5\" fill=\"var(--svg-muted)\">勻強磁場 B (入紙面 ⊗)</text><rect x=\"74\" y=\"52\" width=\"126\" height=\"86\" fill=\"var(--svg-fill)\" fill-opacity=\"0.45\" stroke=\"var(--svg-ink)\" stroke-width=\"2.4\"/><text x=\"65\" y=\"48\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-red)\">P (+)</text><text x=\"196\" y=\"48\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-red)\">Q (+)</text><text x=\"65\" y=\"154\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-blue)\">S (-)</text><text x=\"196\" y=\"154\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-blue)\">R (-)</text><text x=\"137\" y=\"45\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--svg-muted)\">h (ΔV=0)</text><text x=\"62\" y=\"100\" text-anchor=\"end\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">k</text><line x1=\"74\" y1=\"122\" x2=\"74\" y2=\"70\" stroke=\"var(--svg-amber)\" stroke-width=\"2.6\" marker-end=\"url(#q30-amber)\"/><line x1=\"200\" y1=\"122\" x2=\"200\" y2=\"70\" stroke=\"var(--svg-amber)\" stroke-width=\"2.6\" marker-end=\"url(#q30-amber)\"/><line x1=\"208\" y1=\"95\" x2=\"266\" y2=\"95\" stroke=\"var(--svg-blue)\" stroke-width=\"2.4\" marker-end=\"url(#q30-blue)\"/><text x=\"272\" y=\"99\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--svg-blue)\">v</text><rect x=\"290\" y=\"34\" width=\"120\" height=\"138\" rx=\"6\" fill=\"var(--svg-fill)\" stroke=\"var(--svg-grid)\"/><text x=\"350\" y=\"56\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--svg-ink)\">等效電路觀點</text><text x=\"350\" y=\"78\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-amber)\">ε_PS = ε_QR = Bkv</text><text x=\"350\" y=\"98\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--svg-muted)\">兩組電動勢對頂相消</text><text x=\"350\" y=\"116\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-green)\">⇒ 感生電流 I = 0</text><text x=\"350\" y=\"138\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--svg-red)\">V_QR = Bkv</text><text x=\"350\" y=\"158\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--svg-muted)\">V_PQ = 0 (同電勢)</text></svg>"
      },
      sim: null
    },
    {
      num: 31,
      title: "交流雙線圈互感與理想交流伏特計讀數變化",
      topic: "em",
      subtopic: "電磁感應與互感（交流電）",
      extended: true,
      difficulty: 2,
      ans: "A",
      formulas: [
        { code: "DSE 表 D12", expr: "\\varepsilon_B = N_B\\frac{\\Delta\\Phi_B}{\\Delta t}", must: false }
      ],
      steps: [
        "交流電源於線圈 \\(A\\) 產生交變電流，從而建立交變磁場並穿過對面的線圈 \\(B\\)。由法拉第電磁感應定律，線圈 \\(B\\) 兩端的感生電動勢取決於其匝數 \\(N_B\\) 及磁通量變化率 \\(\\frac{d\\Phi_B}{dt}\\)。",
        "檢視 (1)：增加交流電源電壓會增大線圈 \\(A\\) 的交流電流幅值，從而增大交變磁通量與其變化率 \\(\\frac{d\\Phi_B}{dt}\\)，故線圈 \\(B\\) 的感生電動勢及伏特計讀數<strong>增加</strong> → (1) 正確。",
        "檢視 (2)：線圈 \\(B\\) 改用較粗導線僅能降低線圈 \\(B\\) 的電阻。然而題目指明所接的是<strong>理想交流伏特計</strong>（電阻無限大），線圈 \\(B\\) 中沒有電流（\\(I_B = 0\\)），故伏特計直接量度開路感生電動勢 \\(\\varepsilon_B\\)，與導線粗細或電阻無關 → (2) 錯誤。",
        "檢視 (3)：塑料是非磁性絕緣材料（相對磁導率約為 1），既不能像軟鐵芯那樣集中增強磁場，亦不影響磁通量連繫，故無法令伏特計讀數增加 → (3) 錯誤。"
      ],
      options: {
        A: "正確。只有增加原線圈的交流供電電壓能增大交變磁通量變化率，從而提高副線圈的開路感生電動勢。",
        B: "材料誤判。只有插入<strong>軟鐵等鐵磁性材料</strong>才能增強磁場連繫，薄塑料板對磁場幾乎毫無影響。",
        C: "高頻陷阱！把「降低線圈電阻可增大<strong>感生電流</strong>」誤套用於「連接<strong>理想伏特計</strong>的感生電動勢讀數」。",
        D: "錯誤。遺漏真正有效的 (1)，反選了無效的 (2) 與 (3)。"
      },
      tip: "遇見電磁感應題目問「改用粗導線／改換電阻率低的金屬」，務必馬上檢查迴路接的是<strong>安培計（測電流 \\(I = \\varepsilon/R\\)，有關）</strong>還是<strong>理想伏特計（測電動勢 \\(\\varepsilon\\)，無關）</strong>！",
      svg: null,
      sim: null
    },
    {
      num: 32,
      title: "放射治療病人所受輻射有效劑量的國際單位",
      topic: "atomic",
      subtopic: "輻射安全與有效劑量單位",
      extended: false,
      difficulty: 1,
      ans: "A",
      formulas: [
        { code: "必背單位", expr: "\\text{有效劑量} \\rightarrow \\text{希沃特 (Sv)}", must: true }
      ],
      steps: [
        "量度人體接受電離輻射後的生物效應風險（輻射有效劑量／等效劑量）的國際單位為<strong>希沃特（Sievert，符號 \\(\\text{Sv}\\)）</strong>。",
        "逐一辨析其餘單位：貝克（\\(\\text{Bq}\\)）是放射源的<strong>放射活度</strong>單位（每秒衰變次數）；焦耳（\\(\\text{J}\\)）是<strong>能量</strong>單位；每平方米瓦特（\\(\\text{W m}^{-2}\\)）是<strong>輻射強度</strong>單位。"
      ],
      options: {
        A: "正確。希沃特（Sv）專門用於量度衡量人體生物損害風險的輻射有效劑量。",
        B: "混淆物理量。貝克（Bq）量度放射源的衰變速率（放射活度），而非人體所受的有效劑量。",
        C: "混淆物理量。焦耳（J）是總能量單位，未計及受照組織質量與不同輻射的生物殺傷權重。",
        D: "混淆物理量。\\(\\text{W m}^{-2}\\) 是單位面積功率（波或輻射強度）的單位。"
      },
      tip: "放射現象兩大必背專有單位不可混用：<strong>貝克（Bq）</strong>管放射源每秒衰變多快（活度）；<strong>希沃特（Sv）</strong>管人體受輻射的生物傷害程度（有效劑量）。",
      svg: null,
      sim: null
    },
    {
      num: 33,
      title: "氘氚核聚變反應中宏觀質量（5 g 氘）釋放總核能估算",
      topic: "atomic",
      subtopic: "核聚變與質能關係",
      extended: true,
      difficulty: 2,
      ans: "C",
      formulas: [
        { code: "DSE 表 E4", expr: "\\Delta E = \\Delta m c^2", must: false },
        { code: "常數表", expr: "1\\,\\text{u} = 1.661 \\times 10^{-27}\\,\\text{kg} \\approx 931\\,\\text{MeV}", must: false }
      ],
      steps: [
        "先計算單次氘氚核聚變 \\({}^2_1\\text{H} + {}^3_1\\text{H} \\to {}^4_2\\text{He} + {}^1_0\\text{n}\\) 的質量虧損 \\(\\Delta m\\)：\\[\\Delta m = (2.0136 + 3.0155) - (4.0015 + 1.0087) = 5.0291 - 5.0102 = 0.0189\\,\\text{u}\\]",
        "單次反應釋放的能量 \\(\\Delta E_1\\)（採用考評局常數 \\(1\\,\\text{u} = 1.661\\times 10^{-27}\\,\\text{kg}\\)，\\(c = 3.00\\times 10^8\\,\\text{m s}^{-1}\\)）：\\[\\Delta E_1 = 0.0189 \\times 1.661 \\times 10^{-27} \\times (3.00 \\times 10^8)^2 \\approx 2.825 \\times 10^{-12}\\,\\text{J}\\]（若用 \\(1\\,\\text{u} = 931\\,\\text{MeV}\\) 及 \\(e = 1.60\\times 10^{-19}\\,\\text{C}\\) 計算亦得 \\(2.815 \\times 10^{-12}\\,\\text{J}\\)。）",
        "求 \\(5\\,\\text{g}\\)（即 \\(5 \\times 10^{-3}\\,\\text{kg}\\)）的 \\({}^2_1\\text{H}\\) 所含原子核總數 \\(N\\)：\\[N = \\frac{5 \\times 10^{-3}}{2.0136 \\times 1.661 \\times 10^{-27}} \\approx 1.495 \\times 10^{24}\\quad\\left(\\text{或 } \\frac{5}{2.0136} \\times 6.02\\times 10^{23} \\approx 1.495\\times 10^{24}\\right)\\]",
        "總釋放能量：\\[E_{\\text{總}} = N \\times \\Delta E_1 \\approx (1.495 \\times 10^{24})(2.825 \\times 10^{-12}) \\approx 4.22 \\times 10^{12}\\,\\text{J} \\approx 4 \\times 10^{12}\\,\\text{J}\\]"
      ],
      options: {
        A: "高頻陷阱！\\(3 \\times 10^{-12}\\,\\text{J}\\)（\\(\\approx 2.83\\times 10^{-12}\\,\\text{J}\\)）僅是<strong>單一個</strong> \\({}^2_1\\text{H}\\) 原子核聚變所釋放的能量，忘記乘以 \\(5\\,\\text{g}\\) 內的原子核總數 \\(N\\)！",
        B: "數量級錯誤。忘記乘以阿伏伽德羅常數等級的原子核數目，或單位換算出現嚴重誤差。",
        C: "正確。單次聚變釋能 \\(2.83\\times 10^{-12}\\,\\text{J}\\) 乘以 \\(1.50\\times 10^{24}\\) 枚原子核，得約 \\(4.22\\times 10^{12}\\,\\text{J} \\approx 4\\times 10^{12}\\,\\text{J}\\)。",
        D: "倍數失誤。高估了數量級（例如把 \\(5\\,\\text{g}\\) 錯當 \\(5\\,\\text{kg}\\) 或誤將整個樣本質量而非質量虧損代進 \\(mc^2\\)）。"
      },
      tip: "核能題有個極快驗算捷徑：直接按比例計算轉化成能量的總質量 \\(\\Delta M = \\frac{\\Delta m}{m_{\\text{H-2}}} \\times 5\\,\\text{g} = \\frac{0.0189}{2.0136} \\times 5\\times 10^{-3}\\,\\text{kg} \\approx 4.69\\times 10^{-5}\\,\\text{kg}\\)，再乘以 \\(c^2\\) 一步到位得 \\(4.22\\times 10^{12}\\,\\text{J}\\)，完全免除 \\(\\text{u}\\) 和 \\(N_A\\) 的繁複乘除！",
      svg: null,
      sim: {
        path: "../sims/nuclear-chain-reaction.html",
        title: "核反應與質能釋放概念模擬",
        hint: "體會單次核反應微觀能量乘以宏觀粒子數目後所產生的龐大核能規模。"
      }
    }
  ]
};
