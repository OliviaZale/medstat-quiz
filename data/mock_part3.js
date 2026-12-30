window.MOCK_CHAPTERS = window.MOCK_CHAPTERS || [];
window.MOCK_CHAPTERS.push(
  // =========================================================================
  // 第九章 两组数值变量资料均数比较的 t 检验（13 题）
  // =========================================================================
  {
    id: 9,
    title: "第九章 两组数值变量资料均数比较的 t 检验",
    examTag: "考纲重点·SAS读图",
    summary: "单样本、配对设计与成组设计 t 检验的适用条件、方差齐性 Folded F 检验、Satterthwaite 近似 t' 检验及 PROC TTEST 输出判读（共 13 题）。",
    questions: [
      {
        id: "mock-ch9-q1",
        num: "判断 1",
        type: "judge",
        category: "判断题",
        tag: "配对 t 检验前提",
        stem: "进行配对设计资料的 t 检验时，要求配对前的两组原始数据各自严格服从正态分布且方差齐。",
        answer: false,
        analysis: "错误。配对 t 检验是将每一对子的差值 d = x₁ - x₂ 转化为单样本资料，检验总体均差 μ_d 是否等于 0，因此其正态性条件是要求“差值 d”服从正态分布，而不要求两处理组各自原始数据正态，也不要求两组方差齐。"
      },
      {
        id: "mock-ch9-q2",
        num: "判断 2",
        type: "judge",
        category: "判断题",
        tag: "方差齐性检验",
        stem: "在两独立样本均数比较的 SAS PROC TTEST 输出中，若 Equality of Variances 表的 Pr > F = 0.0082（α = 0.05），应选用 Pooled 行的 t 检验结果。",
        answer: false,
        analysis: "错误。Equality of Variances 表用于检验两组总体方差是否相等（H₀: σ₁² = σ₂²）。当 Pr > F = 0.0082 < 0.05 时，拒绝方差齐性假设，认为两总体方差不齐，此时不能采用合并方差的 Pooled 行，而应采用 Satterthwaite 近似 t' 检验行的结果。"
      },
      {
        id: "mock-ch9-q3",
        num: "判断 3",
        type: "judge",
        category: "判断题",
        tag: "置信区间与假设检验",
        stem: "两独立样本均数差值的 95% 置信区间若不包含 0，则在 α = 0.05 水准下双侧 t 检验必然拒绝 H₀。",
        answer: true,
        analysis: "正确。在相同的检验水准 α = 0.05 与双侧检验前提下，均数差值 (μ₁ - μ₂) 的 95% 置信区间与双侧 t 检验具有严格等价性：区间不包含 0 等价于 P < 0.05（拒绝 H₀: μ₁ = μ₂），区间包含 0 等价于 P ≥ 0.05（不拒绝 H₀）。"
      },
      {
        id: "mock-ch9-q4",
        num: "判断 4",
        type: "judge",
        category: "判断题",
        tag: "t 检验与 u 检验关系",
        stem: "当两独立样本量均很大（如 n₁ = 150, n₂ = 160）时，即便总体方差未知，t 分布也已非常逼近标准正态分布，此时成组 t 检验与大样本 u（z）检验结论基本一致。",
        answer: true,
        analysis: "正确。t 分布的形状由自由度 ν 决定，随着 ν → ∞，t 分布趋近于标准正态分布 N(0, 1)。大样本时（通常 n₁、n₂ 均 ≥ 50 或 ν 很大），t 检验与 u 检验的临界值及 P 值高度接近，结论基本一致。"
      },
      {
        id: "mock-ch9-q5",
        num: "单选 1",
        type: "mcq",
        category: "选择题",
        tag: "设计类型识别",
        stem: "将 40 只同窝、同性别、体重相近的小鼠按窝别配成 20 对，每对随机分配 1 只进入高脂饮食组、1 只进入常规饮食组，8 周后测血清胆固醇（差值服从正态分布）。最恰当的统计分析方法是（ ）。",
        options: [
          "A. 两独立样本成组 t 检验",
          "B. 配对 t 检验",
          "C. 单样本 t 检验与已知常量比较",
          "D. Satterthwaite 近似 t' 检验"
        ],
        answer: "B",
        analysis: "按同窝、同性别、体重相近配成 20 对并分别随机接受两种处理，属于典型的异体配对设计；且差值满足正态性，应采用配对 t 检验（B）。若误用成组 t 检验（A、D），会忽略配对因素、增大误差方差而降低检验效能。"
      },
      {
        id: "mock-ch9-q6",
        num: "单选 2",
        type: "mcq",
        category: "选择题",
        tag: "自由度计算",
        stem: "采用成组设计比较甲药组（n₁ = 16）与乙药组（n₂ = 18）治疗后血红蛋白水平，经方差齐性检验 P = 0.42。进行两独立样本 t 检验时，其自由度 ν 为（ ）。",
        options: [
          "A. 15",
          "B. 17",
          "C. 32",
          "D. 33"
        ],
        answer: "C",
        analysis: "方差齐（P = 0.42 > 0.05）时采用经典两独立样本合并方差 t 检验，自由度 ν = n₁ + n₂ - 2 = 16 + 18 - 2 = 32（C）。注意不要与配对 t 检验的 ν = n - 1 或总样本量减 1（N - 1 = 33）混淆。"
      },
      {
        id: "mock-ch9-q7",
        num: "单选 3",
        type: "mcq",
        category: "选择题",
        tag: "方差不齐处理",
        stem: "两独立样本定量资料均服从正态分布，但方差齐性检验得 F = 6.85，P = 0.0004。下列处理方式最合适的是（ ）。",
        options: [
          "A. 仍直接采用合并方差的 Pooled t 检验",
          "B. 改用配对 t 检验",
          "C. 采用 Satterthwaite 近似 t' 检验或适当变量变换后再检验",
          "D. 剔除离散度较大组的极端值直至方差齐"
        ],
        answer: "C",
        analysis: "两正态总体方差不齐（P < 0.05）时，不能直接用 Pooled 合并方差 t 检验（A 错），也不能无依据剔除真实数据（D 错），更不能把独立样本改成配对检验（B 错）；正确做法是采用 Satterthwaite/Cochran & Cox 近似 t' 检验，或做对数/平方根等变量变换使方差齐后再检验，亦可采用 Wilcoxon 秩和检验（C）。"
      },
      {
        id: "mock-ch9-q8",
        num: "单选 4",
        type: "mcq",
        category: "选择题",
        tag: "SAS 过程步语法",
        stem: "在 SAS 中对两独立样本（分组变量为 group，观察指标为 sbp）进行成组 t 检验，核心程序语句书写正确的是（ ）。",
        options: [
          "A. PROC TTEST DATA=a; PAIRED group*sbp; RUN;",
          "B. PROC TTEST DATA=a; CLASS group; VAR sbp; RUN;",
          "C. PROC MEANS DATA=a; CLASS group; VAR sbp; RUN;",
          "D. PROC FREQ DATA=a; TABLES group*sbp / CHISQ; RUN;"
        ],
        answer: "B",
        analysis: "SAS 中成组两独立样本 t 检验使用 PROC TTEST，用 CLASS 语句指定二分类分组变量（group），用 VAR 语句指定定量响应变量（sbp），故选 B。PAIRED 语句用于配对资料（A 错，且应为 PAIRED x1*x2）；PROC MEANS 仅做描述统计（C 错）；PROC FREQ 用于分类资料（D 错）。"
      },
      {
        id: "mock-ch9-q9",
        num: "单选 5",
        type: "mcq",
        category: "选择题",
        tag: "检验效能与设计",
        stem: "同一批受试者服用某降压药前后的血压对比资料，若错误地按两独立样本成组 t 检验分析，通常会造成（ ）。",
        options: [
          "A. 消除个体间变异，提高检验效能",
          "B. 将个体间变异混入随机误差，导致检验效能降低（易犯Ⅱ类错误）",
          "C. 自由度减小一半，必然使 P 值变小",
          "D. 与配对 t 检验得到的 t 值和 P 值完全一致"
        ],
        answer: "B",
        analysis: "自身前后配对资料存在明显的个体相关性（同一人的前后测量值正相关）。若误用成组 t 检验，未能剥离个体间基线差异，该差异会混入组内误差使标准误偏大、|t| 偏小、检验效能下降，增加假阴性（Ⅱ类错误）风险（B）。"
      },
      {
        id: "mock-ch9-q10",
        num: "简答 1",
        type: "cloze",
        category: "简答题",
        tag: "简答题·t检验适用条件",
        stem: "请简述两独立样本成组 t 检验的应用条件，以及不满足这些条件时的应对策略。",
        formula: "三大条件：独立性、正态性、方差齐性；不满足时：t' 检验 / 变量变换 / 秩和检验",
        template: "1. 三大应用条件：① {{0}}（两组观察值相互独立）；② {{1}}（两样本均来自正态分布总体）；③ {{2}}（两总体方差相等，即 σ₁² = σ₂²）。\n2. 应对策略：若满足正态性但方差不齐，可选用 {{3}}（如 Satterthwaite 法）或变量变换；若严重偏离正态分布（偏态或含极端值/开口数据），应改用非参数检验中的两独立样本 {{4}}。",
        blanks: [
          { label: "条件 1", answer: "独立性", accept: ["独立性", "独立", "相互独立"] },
          { label: "条件 2", answer: "正态性", accept: ["正态性", "正态分布", "正态"] },
          { label: "条件 3", answer: "方差齐性", accept: ["方差齐性", "方差齐", "两总体方差相等"] },
          { label: "方差不齐方法", answer: "近似 t' 检验", accept: ["近似t'检验", "近似 t' 检验", "t'检验", "t' 检验", "Satterthwaite近似t'检验", "Satterthwaite检验", "校正t检验"] },
          { label: "偏态替代方法", answer: "Wilcoxon 秩和检验", accept: ["Wilcoxon秩和检验", "Wilcoxon 秩和检验", "秩和检验", "Mann-Whitney U检验"] }
        ],
        fullAnswer: "1. 两独立样本成组 t 检验的三大应用条件：① 独立性（两组及各观察值相互独立）；② 正态性（各样本分别来自正态分布总体）；③ 方差齐性（σ₁² = σ₂²）。\n2. 应对策略：① 若数据服从正态分布但方差不齐，采用近似 t' 检验（如 Satterthwaite 法或 Cochran & Cox 法），或尝试变量变换（如对数变换）使方差齐；② 若资料明显偏态、分布类型未知或存在一端/两端无确切数值的数据，应选用两独立样本 Wilcoxon 秩和检验（非参数方法）。",
        analysis: "考场作答需清晰区分“正态但方差不齐 → t' 检验/变换”与“非正态偏态 → 秩和检验”两条决策路径。"
      },
      {
        id: "mock-ch9-q11",
        num: "简答 2",
        type: "cloze",
        category: "简答题",
        tag: "简答题·配对与成组对比",
        stem: "请简述配对设计 t 检验与成组设计 t 检验在试验设计、检验假设及自由度上的主要区别。",
        formula: "配对：ν = n - 1（n 为对子数）；成组：ν = n₁ + n₂ - 2",
        template: "1. 试验设计：配对设计将同质对象配对（如自身前后对照、同窝配对）以控制 {{0}} 混杂；成组设计将受试对象完全随机分入两组。\n2. 检验假设：配对 t 检验针对差值总体均数，H₀ 为 {{1}}；成组 t 检验针对两总体均数，H₀ 为 {{2}}。\n3. 自由度：配对 t 检验自由度 ν = {{3}}（n 为对子数）；成组 t 检验（方差齐时）自由度 ν = {{4}}。",
        blanks: [
          { label: "控制的混杂", answer: "非处理因素", accept: ["非处理因素", "个体差异", "混杂因素", "个体间变异"] },
          { label: "配对 H0", answer: "μ_d = 0", accept: ["μ_d = 0", "μd=0", "μd = 0", "差值总体均数为0", "总体均差为0"] },
          { label: "成组 H0", answer: "μ₁ = μ₂", accept: ["μ₁ = μ₂", "μ1=μ2", "μ1 = μ2", "两总体均数相等"] },
          { label: "配对自由度", answer: "n - 1", accept: ["n-1", "n - 1"] },
          { label: "成组自由度", answer: "n₁ + n₂ - 2", accept: ["n1+n2-2", "n1 + n2 - 2", "n₁+n₂-2", "n₁ + n₂ - 2"] }
        ],
        fullAnswer: "1. 试验设计不同：配对设计通过自身前后对照或同质配对，有效控制非处理因素（个体差异），提高试验效率；成组设计采用完全随机分组，两组样本相互独立。\n2. 检验假设与前提不同：配对 t 检验检验差值总体均数 H₀: μ_d = 0，仅要求差值 d 服从正态分布；成组 t 检验检验两总体均数 H₀: μ₁ = μ₂，要求两组分别服从正态分布且方差齐。\n3. 自由度不同：配对 t 检验 ν = n - 1（n 为对子数）；方差齐时成组 t 检验 ν = n₁ + n₂ - 2。",
        analysis: "从设计逻辑、原假设与前提条件、自由度三个维度对比作答，结构清晰不易丢分。"
      },
      {
        id: "mock-ch9-q12",
        num: "SAS读图 1",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC TTEST·方差齐",
        stem: "为评价新型降糖药（NewDrug，n₁ = 25）与常规降糖药（Control，n₂ = 25）治疗 12 周后对 2 型糖尿病患者空腹血糖（FBG，mmol/L）的疗效，采用完全随机设计并运行 SAS PROC TTEST，输出如下。请读图完成方差齐性判断、t 检验选择及统计推断（α = 0.05）。",
        sasOutput: [
          "                              The TTEST Procedure",
          "                                 Variable:  FBG",
          "",
          "Group          N        Mean     Std Dev     Std Err     Minimum     Maximum",
          "Control       25      7.0200      0.9600      0.1920      5.1000      8.9500",
          "NewDrug       25      6.1800      0.8400      0.1680      4.6500      7.8000",
          "Diff (1-2)           -0.8400      0.9020      0.2551",
          "",
          "Group        Method               Mean       95% CL Mean        Std Dev",
          "Diff (1-2)   Pooled            -0.8400    -1.3530    -0.3270     0.9020",
          "Diff (1-2)   Satterthwaite     -0.8400    -1.3532    -0.3268",
          "",
          "Method           Variances        DF    t Value    Pr > |t|",
          "Pooled           Equal            48      -3.29      0.0019",
          "Satterthwaite    Unequal       47.17      -3.29      0.0019",
          "",
          "                       Equality of Variances",
          "Method      Num DF    Den DF    F Value    Pr > F",
          "Folded F        24        24       1.31    0.5174"
        ].join("\n"),
        formula: "先看 Equality of Variances（Folded F）：P > 0.05 方差齐 → 看 Pooled 行；P ≤ 0.05 方差不齐 → 看 Satterthwaite 行",
        template: "1. 方差齐性检验：由 Equality of Variances 表得 Folded F = {{0}}，Pr > F = {{1}}（> 0.05），认为两组总体方差 {{2}}。\n2. 选用方法与结果：因此应读取 {{3}} 行结果，得 t = {{4}}，DF = {{5}}，双侧 P = {{6}}。\n3. 统计与专业结论：按 α = 0.05 水准 {{7}} H₀，认为新型降糖药组治疗后空腹血糖均值（6.18 mmol/L）显著低于常规降糖药组（7.02 mmol/L），均数差值 95% 置信区间为（-1.3530, -0.3270）mmol/L。",
        blanks: [
          { label: "Folded F 值", answer: "1.31", accept: ["1.31"] },
          { label: "方差齐性 P 值", answer: "0.5174", accept: ["0.5174"] },
          { label: "方差齐性结论", answer: "齐", accept: ["齐", "相等", "齐性", "无显著差异"] },
          { label: "选用方法行", answer: "Pooled", accept: ["Pooled", "pooled", "Equal", "合并方差"] },
          { label: "t 值", answer: "-3.29", accept: ["-3.29", "3.29"] },
          { label: "自由度 DF", answer: "48", accept: ["48"] },
          { label: "双侧 P 值", answer: "0.0019", accept: ["0.0019"] },
          { label: "假设检验决策", answer: "拒绝", accept: ["拒绝"] }
        ],
        fullAnswer: "1. 方差齐性检验（Folded F 检验）：F = 0.96² / 0.84² = 1.31，分子/分母自由度均为 24，Pr > F = 0.5174 > 0.05，不拒绝方差齐性假设，认为两总体方差齐。\n2. 成组 t 检验：方差齐应选取 Pooled（Equal）行结果，合并标准差 s_p = 0.9020，均数差值 -0.8400 mmol/L（SE = 0.2551），t = -0.8400 / 0.2551 = -3.29，DF = 25 + 25 - 2 = 48，Pr > |t| = 0.0019。\n3. 结论：P = 0.0019 < 0.05，按 α = 0.05 水准拒绝 H₀，两组治疗后空腹血糖总体均数差异有统计学意义，新型降糖药降糖效果优于常规降糖药。",
        analysis: "【一句话秒懂】这题考“两组正态定量资料比均数”的 SAS 读图：先查最底下方差齐不齐，齐了就稳稳看 Pooled 这一行！\n【手把手拆解】第1步：无视上面一堆数字，直接拉到最底下的 Equality of Variances 表，看 Folded F 行的 F = 1.31、Pr > F = 0.5174（> 0.05），说明两组方差齐。第2步：回到倒数第二张表，只盯 Pooled（Equal）这一行，抄下 DF = 48、t = -3.29、双侧 Pr > |t| = 0.0019（< 0.05）。第3步：结合第一张表看均值高低（新药 6.18 < 对照 7.02），顺手核对 Pooled 均数差 95% CI（-1.3530, -0.3270）不包含 0，写下“拒绝 H₀，新型降糖药降糖效果显著优于常规药”。\n【避坑提醒】① 苏州大学期末 SAS 读图铁律：PROC TTEST 必须先写方差齐性结论再报 t 检验，跳过 Folded F 直接抄 t 值会扣步骤分；② 差值 95% CI 也要跟 Pooled 行保持一致，别抄成 Satterthwaite 行的区间！"
      },
      {
        id: "mock-ch9-q13",
        num: "SAS读图 2",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC TTEST·方差不齐",
        stem: "某研究比较重度脂肪肝患者（Severe，n₁ = 18）与健康体检者（Healthy，n₂ = 22）血清丙氨酸氨基转移酶（ALT，U/L）水平，数据经检验均近似正态分布，SAS PROC TTEST 输出如下。请读图完成统计分析（α = 0.05）。",
        sasOutput: [
          "                              The TTEST Procedure",
          "                                 Variable:  ALT",
          "",
          "Group          N        Mean     Std Dev     Std Err     Minimum     Maximum",
          "Severe        18     78.4000     24.6000      5.7983     38.0000    126.0000",
          "Healthy       22     23.1000      7.8000      1.6630     11.0000     39.0000",
          "Diff (1-2)           55.3000     17.4457      5.5446",
          "",
          "Group        Method               Mean       95% CL Mean        Std Dev",
          "Diff (1-2)   Pooled            55.3000    44.0755    66.5245    17.4457",
          "Diff (1-2)   Satterthwaite     55.3000    42.7082    67.8918",
          "",
          "Method           Variances        DF    t Value    Pr > |t|",
          "Pooled           Equal            38       9.97     <.0001",
          "Satterthwaite    Unequal       19.80       9.17     <.0001",
          "",
          "                       Equality of Variances",
          "Method      Num DF    Den DF    F Value    Pr > F",
          "Folded F        17        21       9.95    <.0001"
        ].join("\n"),
        formula: "Folded F = s₁² / s₂²；若 Pr > F ≤ 0.05（方差不齐），必须报告 Satterthwaite 近似 t' 检验（校正自由度 DF 为小数）",
        template: "1. 方差齐性检验：Folded F = {{0}}（Num DF = 17, Den DF = 21），Pr > F {{1}}（< 0.05），说明两组总体方差 {{2}}。\n2. 正确检验行选择：此时不得使用 Pooled 行，而应读取 {{3}} 近似 t' 检验行结果：统计量 t' = {{4}}，校正自由度 DF = {{5}}，Pr > |t| {{6}}。\n3. 统计结论：按 α = 0.05 水准拒绝 H₀，重度脂肪肝患者的血清 ALT 水平显著高于健康体检者（均值差 55.30 U/L，95% CI：42.71 ~ 67.89 U/L）。",
        blanks: [
          { label: "Folded F 值", answer: "9.95", accept: ["9.95"] },
          { label: "方差齐性 P 值", answer: "<0.0001", accept: ["<0.0001", "<.0001", "< 0.0001", "小于0.0001"] },
          { label: "方差齐性结论", answer: "不齐", accept: ["不齐", "不相等", "不等", "方差不齐"] },
          { label: "选用方法", answer: "Satterthwaite", accept: ["Satterthwaite", "satterthwaite", "Unequal"] },
          { label: "t' 值", answer: "9.17", accept: ["9.17"] },
          { label: "校正自由度", answer: "19.80", accept: ["19.80", "19.8"] },
          { label: "双侧 P 值", answer: "<0.0001", accept: ["<0.0001", "<.0001", "< 0.0001", "小于0.0001"] }
        ],
        fullAnswer: "1. 方差齐性检验：Folded F = 24.60² / 7.80² = 9.95，自由度 (17, 21)，Pr > F < 0.0001 < 0.05，拒绝方差齐性假设，认为两组总体方差不齐。\n2. 均数比较：方差不齐时应采用 Satterthwaite 近似 t' 检验（Unequal 行），t' = 55.30 / √(24.60²/18 + 7.80²/22) = 55.30 / 6.0320 = 9.17，校正自由度 DF = 19.80，Pr > |t| < 0.0001。\n3. 结论：按 α = 0.05 水准拒绝 H₀，可认为重度脂肪肝患者血清 ALT 总体均数高于健康体检者。",
        analysis: "【一句话秒懂】这题考“两组正态资料但方差不齐”的 SAS 读图：最底下 Folded F 的 P < 0.05 亮红灯，立刻放弃 Pooled，改看 Satterthwaite 近似 t' 检验行！\n【手把手拆解】第1步：先看最底部 Equality of Variances 表，Folded F = 9.95，Pr > F < 0.0001（< 0.05），判定方差不齐。第2步：回到上方的 t 检验表，盯紧 Satterthwaite（Unequal）行，抄下校正自由度 DF = 19.80（带小数点是典型标志）、t' = 9.17、Pr > |t| < 0.0001。第3步：对照均值（重度脂肪肝 78.40 远高于健康组 23.10）和 Satterthwaite 的 95% CI（42.71~67.89，不含 0），写出“拒绝 H₀，重度脂肪肝患者 ALT 显著高于健康人”。\n【避坑提醒】① 考场头号大坑：虽然 Pooled 和 Satterthwaite 两行的 P 值都是 <.0001，但方差不齐时只要抄了 Pooled 的 t = 9.97 和 DF = 38 照样扣分！② 写结论时建议明确写出“Satterthwaite 近似 t' 检验”，一眼告诉阅卷老师你没掉坑。"
      }
    ]
  },

  // =========================================================================
  // 第十章 多组样本均数比较的方差分析（13 题）
  // =========================================================================
  {
    id: 10,
    title: "第十章 多组样本均数比较的方差分析",
    examTag: "考纲重点·SAS读图",
    summary: "完全随机与随机区组设计方差分析、Levene 方差齐性检验、SNK-q/Dunnett-t 多重比较及 PROC ANOVA/GLM 输出判读（共 13 题）。",
    questions: [
      {
        id: "mock-ch10-q1",
        num: "判断 1",
        type: "judge",
        category: "判断题",
        tag: "变异分解可加性",
        stem: "在随机区组设计方差分析中，总变异的离均差平方和与均方均具有可加性，即 SS总 = SS处理 + SS区组 + SS误差 且 MS总 = MS处理 + MS区组 + MS误差。",
        answer: false,
        analysis: "错误。方差分析中只有离均差平方和（SS）与自由度（ν）具有可加性，即 SS总 = SS处理 + SS区组 + SS误差、ν总 = ν处理 + ν区组 + ν误差；而均方 MS = SS / ν 是商值，绝不具有可加性。"
      },
      {
        id: "mock-ch10-q2",
        num: "判断 2",
        type: "judge",
        category: "判断题",
        tag: "SNK 分组字母读图",
        stem: "在 SAS PROC ANOVA 输出的 SNK 多重比较结果中，标有相同 Grouping 字母的任意两组均数之间差异无统计学意义（P > 0.05）。",
        answer: true,
        analysis: "正确。SAS 多重比较（SNK、TUKEY、DUNCAN 等）的字母标记规则为：Means with the same letter are not significantly different，即共享同一字母的各组间均数差异无统计学意义，不含任何相同字母的两组间差异有统计学意义。"
      },
      {
        id: "mock-ch10-q3",
        num: "判断 3",
        type: "judge",
        category: "判断题",
        tag: "多重比较前提",
        stem: "当完全随机设计方差分析的整体 F 检验得 P = 0.28（α = 0.05）时，仍可继续做 SNK-q 两两比较，以便发掘可能存在差异的某两组。",
        answer: false,
        analysis: "错误。整体方差分析 F 检验 P > 0.05 时，不能拒绝 H₀（尚无证据认为各总体均数不全相等），一般不再进行探索性两两多重比较（如 SNK 检验），否则会人为增加假阳性（Ⅰ类错误）风险。"
      },
      {
        id: "mock-ch10-q4",
        num: "判断 4",
        type: "judge",
        category: "判断题",
        tag: "随机区组效率",
        stem: "在随机区组设计中，若区组间变异的 F 检验有统计学意义（P < 0.05），说明按该区组因素分组有效，从误差中成功分离出了区组变异。",
        answer: true,
        analysis: "正确。随机区组设计将区组间变异（SS区组）从总误差中剥离出来。当 F区组 的 P < 0.05 时，说明不同区组间确实存在系统差异，划分区组有效降低了残差均方 MS误差，提高了处理效应比较的检验效能。"
      },
      {
        id: "mock-ch10-q5",
        num: "单选 1",
        type: "mcq",
        category: "选择题",
        tag: "多重比较方法选择",
        stem: "某药理实验设有 1 个空白对照组和 4 个不同剂量试验组，研究目的仅是比较各剂量试验组与空白对照组之间的均数差异（不做试验组之间的两两比较），最恰当的多重比较方法是（ ）。",
        options: [
          "A. SNK-q 检验",
          "B. Dunnett-t 检验",
          "C. LSD-t 检验",
          "D. Bartlett 检验"
        ],
        answer: "B",
        analysis: "多个试验组分别与同一个对照组比较（k - 1 次比较），最恰当且检验效能最高的多重比较方法是 Dunnett-t 检验（B）。SNK-q 用于任意两两比较（A）；LSD-t 未充分校正整体Ⅰ类错误（C）；Bartlett 检验用于方差齐性检验（D）。"
      },
      {
        id: "mock-ch10-q6",
        num: "单选 2",
        type: "mcq",
        category: "选择题",
        tag: "随机区组自由度",
        stem: "将 30 例患者按病情轻重配成 6 个区组，每个区组内 5 例患者随机分配到 5 种康复治疗方案中。进行随机区组设计方差分析时，处理自由度、区组自由度和误差自由度依次为（ ）。",
        options: [
          "A. 4、5、20",
          "B. 5、6、19",
          "C. 4、5、25",
          "D. 4、25、29"
        ],
        answer: "A",
        analysis: "本题处理组数 k = 5，区组数 b = 6，总例数 N = 30。处理自由度 ν处理 = k - 1 = 4；区组自由度 ν区组 = b - 1 = 5；误差自由度 ν误差 = (k - 1)(b - 1) = 4 × 5 = 20；总自由度 ν总 = 4 + 5 + 20 = 29 = N - 1（A）。"
      },
      {
        id: "mock-ch10-q7",
        num: "单选 3",
        type: "mcq",
        category: "选择题",
        tag: "方差齐性检验方法",
        stem: "在 SAS PROC ANOVA 的 MEANS 语句中，常用来对多组定量资料进行方差齐性检验（对非正态性更稳健）的选项是（ ）。",
        options: [
          "A. HOVTEST=LEVENE",
          "B. ALPHA=0.05",
          "C. SNK",
          "D. DUNNETT"
        ],
        answer: "A",
        analysis: "SAS 中 PROC ANOVA 的 MEANS group / HOVTEST=LEVENE; 用于执行 Levene 方差齐性检验（对偏离正态比 Bartlett 检验更稳健，A）。SNK 和 DUNNETT 均为均数多重比较选项（C、D）。"
      },
      {
        id: "mock-ch10-q8",
        num: "单选 4",
        type: "mcq",
        category: "选择题",
        tag: "ANOVA与GLM区别",
        stem: "在 SAS 中分析多组定量资料的方差分析时，若各处理组样本量不相等（非均衡资料）或分析含协变量/交互作用的复杂设计，应优先选用（ ）。",
        options: [
          "A. PROC TTEST",
          "B. PROC ANOVA",
          "C. PROC GLM",
          "D. PROC NPAR1WAY"
        ],
        answer: "C",
        analysis: "PROC ANOVA 仅适用于各单元格样本量完全相等的均衡设计（单因素完全随机设计可不相等，但多因素非均衡时会出错）；而 PROC GLM（广义线性模型过程）同时适用于均衡与非均衡资料、随机区组、析因设计及协方差分析，故应优先选用 PROC GLM（C）。"
      },
      {
        id: "mock-ch10-q9",
        num: "单选 5",
        type: "mcq",
        category: "选择题",
        tag: "方差不齐处理",
        stem: "四组独立样本定量资料满足正态分布，但 Levene 方差齐性检验得 F = 5.42，P = 0.0031。下列后续分析方案不恰当的是（ ）。",
        options: [
          "A. 尝试对数或平方根等变量变换使方差齐后再做方差分析",
          "B. 采用 Welch 校正方差分析（PROC GLM 中 WELCH 选项）",
          "C. 改用多组独立样本的 Kruskal-Wallis H 秩和检验",
          "D. 忽略方差不齐，直接用普通 ANOVA 和 LSD 两两比较"
        ],
        answer: "D",
        analysis: "方差严重不齐时直接做普通 ANOVA 和 LSD 会使实际Ⅰ类错误率大幅偏离名义水准 α，导致错误结论（D 不恰当）。变量变换（A）、Welch 校正方差分析（B）或改用 Kruskal-Wallis 秩和检验（C）均为统计规范做法。"
      },
      {
        id: "mock-ch10-q10",
        num: "简答 1",
        type: "cloze",
        category: "简答题",
        tag: "简答题·随机区组设计",
        stem: "请简述随机区组设计（配伍组设计）方差分析的变异分解公式，以及它相比完全随机设计的优势。",
        formula: "SS总 = SS处理 + SS区组 + SS误差；ν误差 = (k-1)(b-1)",
        template: "1. 变异分解：随机区组设计将总变异分解为三部分，即 SS总 = {{0}} + {{1}} + {{2}}，对应自由度分别为 k-1、b-1 和 {{3}}。\n2. 核心优势：通过将非处理因素（如年龄、性别、窝别、基线病情等）相近的受试者划入同一区组，把 {{4}} 从随机误差中分离出去，从而减小 MS误差、提高检验效能。",
        blanks: [
          { label: "处理变异", answer: "SS处理", accept: ["SS处理", "处理组间变异", "处理离均差平方和"] },
          { label: "区组变异", answer: "SS区组", accept: ["SS区组", "区组间变异", "区组离均差平方和"] },
          { label: "误差变异", answer: "SS误差", accept: ["SS误差", "误差变异", "残差平方和"] },
          { label: "误差自由度", answer: "(k-1)(b-1)", accept: ["(k-1)(b-1)", "(k - 1)(b - 1)", "(b-1)(k-1)"] },
          { label: "分离的变异", answer: "区组间变异", accept: ["区组间变异", "区组变异", "个体差异", "非处理因素变异"] }
        ],
        fullAnswer: "1. 变异分解：SS总 = SS处理 + SS区组 + SS误差；自由度分解为 ν总 = ν处理 + ν区组 + ν误差，即 kb - 1 = (k - 1) + (b - 1) + (k - 1)(b - 1)。\n2. 相比完全随机设计的优势：随机区组设计先按主要非处理混杂因素划分同质区组，再在区组内随机分配处理，能将区组间系统变异从总误差中剥离出来，使残差均方 MS误差 显著减小，从而提高处理组间比较的统计检验效能（1 - β）。",
        analysis: "抓住“三分解（处理+区组+误差）”与“剥离区组变异 → 降低 MS误差 → 提高检验效能”的核心主线即可拿满分。"
      },
      {
        id: "mock-ch10-q11",
        num: "简答 2",
        type: "cloze",
        category: "简答题",
        tag: "简答题·多组不用多次t检验",
        stem: "为什么比较 4 个处理组均数时，不能直接做 6 次两独立样本 t 检验，而应先做方差分析？",
        formula: "整体Ⅰ类错误率 α' = 1 - (1 - α)^m；当 k = 4 时 m = C(4,2) = 6，α' ≈ 0.265",
        template: "1. 防止假阳性膨胀：4 组两两比较共需做 m = {{0}} 次检验，若每次按 α = 0.05 检验，整体犯 {{1}} 错误的概率将膨胀至 α' = 1 - (1 - 0.05)^6 ≈ {{2}}（远高于 0.05）。\n2. 充分利用样本信息：两两 t 检验每次仅用两组数据估计合并方差，自由度小；而方差分析利用全部 4 组资料计算共同的误差均方 {{3}}，自由度更大（ν = N - k），误差估计更稳健、检验效能更高。",
        blanks: [
          { label: "两两比较次数", answer: "6", accept: ["6", "6次"] },
          { label: "错误类型", answer: "Ⅰ类", accept: ["Ⅰ类", "第一类", "I类", "1类", "假阳性"] },
          { label: "膨胀后 α'", answer: "0.265", accept: ["0.265", "0.2649", "26.5%", "0.26"] },
          { label: "共同误差均方", answer: "MS组内", accept: ["MS组内", "MS误差", "组内均方", "误差均方"] }
        ],
        fullAnswer: "1. 控制整体Ⅰ类错误率：4 组两两比较共需 C(4,2) = 6 次检验，若每次均按 α = 0.05 进行两独立样本 t 检验，至少犯一次Ⅰ类错误的概率膨胀为 α' = 1 - (1 - 0.05)^6 ≈ 0.265，远超 0.05，极易得出假阳性结论。\n2. 提高误差估计精度：多次 t 检验仅利用被比较两组的方差信息，自由度较小；方差分析及后续多重比较利用全部 4 组数据合并计算 MS组内（ν = N - k），误差方差估计更精确、检验效能更高。",
        analysis: "期末简答题极高频考点：必须准确写出“Ⅰ类错误膨胀公式及数值（0.265）”和“全样本 MS组内 误差估计更精确”两点。"
      },
      {
        id: "mock-ch10-q12",
        num: "SAS读图 1",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC ANOVA·完全随机+SNK",
        stem: "为研究某中药提取物不同剂量（低 Low、中 Mid、高 High）及空白对照（Ctrl）对高脂血症大鼠血清总胆固醇（TC，mmol/L）的影响，将 40 只大鼠完全随机均分为 4 组（每组 n = 10），运行 SAS PROC ANOVA，输出如下。请读图完成统计推断与 SNK 多重比较分析（α = 0.05）。",
        sasOutput: [
          "                              The ANOVA Procedure",
          "                          Dependent Variable: TC",
          "",
          "                                      Sum of",
          "Source                      DF       Squares   Mean Square  F Value  Pr > F",
          "Model                        3    22.1200000     7.3733333    11.52  <.0001",
          "Error                       36    23.0400000     0.6400000",
          "Corrected Total             39    45.1600000",
          "",
          "           R-Square     Coeff Var      Root MSE       TC Mean",
          "           0.489814      16.00000      0.800000      5.000000",
          "",
          "            Levene's Test for Homogeneity of TC Variance",
          "                   ANOVA of Squared Deviations from Group Means",
          "                             Sum of        Mean",
          "Source               DF     Squares      Square    F Value    Pr > F",
          "Group                 3      1.0842      0.3614       0.84    0.4810",
          "Error                36     15.4896      0.4303",
          "",
          "            Student-Newman-Keuls Test for TC",
          "     Means with the same letter are not significantly different.",
          "",
          "             SNK Grouping          Mean      N    Group",
          "                        A        5.8200     10    Ctrl",
          "                        A",
          "                        A        5.5600     10    Low",
          "",
          "                        B        4.6800     10    Mid",
          "",
          "                        C        3.9400     10    High"
        ].join("\n"),
        formula: "F = MS_Model / MS_Error；SNK 同字母组间无显著差异，不同字母组间 P < 0.05",
        template: "1. 方差齐性检验：由 Levene's Test 得 F = {{0}}，Pr > F = {{1}}（> 0.05），说明四组总体方差 {{2}}，满足方差分析前提。\n2. 整体方差分析：组间（Model）自由度 DF = {{3}}，组内（Error）自由度 DF = {{4}}，检验统计量 F = {{5}}，Pr > F {{6}}，按 α = 0.05 拒绝 H₀，认为四组大鼠 TC 总体均数 {{7}}。\n3. SNK 多重比较结论：Ctrl 组（5.82）与 Low 组（5.56）均标有字母 A，差异 {{8}}；Mid 组（4.68，B）与 High 组（3.94，C）均显著低于 Ctrl 组与 Low 组，且 High 组显著低于 Mid 组（降脂效应呈剂量依赖性）。",
        blanks: [
          { label: "Levene F 值", answer: "0.84", accept: ["0.84"] },
          { label: "Levene P 值", answer: "0.4810", accept: ["0.4810", "0.481"] },
          { label: "方差齐性结论", answer: "齐", accept: ["齐", "相等", "齐性"] },
          { label: "组间自由度", answer: "3", accept: ["3"] },
          { label: "组内自由度", answer: "36", accept: ["36"] },
          { label: "ANOVA F 值", answer: "11.52", accept: ["11.52"] },
          { label: "ANOVA P 值", answer: "<0.0001", accept: ["<0.0001", "<.0001", "< 0.0001"] },
          { label: "整体推断结论", answer: "不全相等", accept: ["不全相等", "不完全相等", "至少有两组不等"] },
          { label: "Ctrl与Low比较", answer: "无统计学意义", accept: ["无统计学意义", "无显著差异", "不显著", "无差异"] }
        ],
        fullAnswer: "1. 方差齐性检验：Levene 检验 F = 0.84，P = 0.4810 > 0.05，四组总体方差齐。\n2. 完全随机设计方差分析：ν组间 = 4 - 1 = 3，ν组内 = 40 - 4 = 36，MS组间 = 7.3733，MS组内 = 0.6400，F = 7.3733 / 0.6400 = 11.52，P < 0.0001 < 0.05，拒绝 H₀，认为 4 组总体均数不全相等。\n3. SNK 两两比较：Ctrl（5.82）与 Low（5.56）共享字母 A，差异无统计学意义（P > 0.05）；Mid（4.68，B）显著低于 Ctrl 和 Low；High（3.94，C）显著低于其余三组。提示中、高剂量该中药提取物均有显著降 TC 作用，且高剂量效果最佳。",
        analysis: "【一句话秒懂】这题考“多组完全随机设计方差分析 + SNK 两两比较”：先验方差齐不齐，再看整体有没有差异，最后按 SNK 字母把各组排排坐！\n【手把手拆解】第1步：先找中间的 Levene's Test 表，Group 行 F = 0.84、Pr > F = 0.4810（> 0.05），说明四组方差齐，可以放心用 ANOVA。第2步：看最上面 ANOVA 表的 Model 行（组间 DF = 3）和 Error 行（组内 DF = 36），得 F = 11.52、Pr > F < 0.0001，说明四组均数“不全相等”。第3步：看最底部 SNK Grouping 字母表，记住口诀“同字母没差别，不同字母有差别”——Ctrl（5.82）和 Low（5.56）共享字母 A（无差异），Mid 是 B，High 是 C，说明中高剂量均显著降胆固醇且高剂量最强。\n【避坑提醒】① 整体 ANOVA 拒绝 H₀ 只能写“各组总体均数不全相等”，绝对不能写成“四组两两之间均有差异”（你看 Ctrl 和 Low 就没差异！）；② 如果整体 F 检验 P > 0.05，就不能再往下做 SNK 两两比较。"
      },
      {
        id: "mock-ch10-q13",
        num: "SAS读图 2",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC GLM·随机区组设计",
        stem: "比较 4 种术后镇痛方案（Treat：A、B、C、D）对患者术后 24 小时疼痛评分（VAS）的效果，按患者年龄段与手术类型配成 8 个区组（Block：1~8），共 32 例患者，运行 SAS PROC GLM，输出如下。请读图完成统计分析（α = 0.05）。",
        sasOutput: [
          "                               The GLM Procedure",
          "                          Dependent Variable: VAS",
          "",
          "                                      Sum of",
          "Source                      DF       Squares   Mean Square  F Value  Pr > F",
          "Model                       10    85.0000000     8.5000000     6.07  0.0003",
          "Error                       21    29.4000000     1.4000000",
          "Corrected Total             31   114.4000000",
          "",
          "           R-Square     Coeff Var      Root MSE      VAS Mean",
          "           0.743007      26.29369      1.183216      4.500000",
          "",
          "Source                      DF   Type III SS   Mean Square  F Value  Pr > F",
          "Treat                        3    48.6000000    16.2000000    11.57  0.0001",
          "Block                        7    36.4000000     5.2000000     3.71  0.0092"
        ].join("\n"),
        formula: "随机区组方差分析看 Type III SS 表中的 Treat 行与 Block 行；F = MS_因素 / MS_Error",
        template: "1. 设计与自由度核对：本资料属于 {{0}} 设计方差分析，处理组数 k = 4（DF = 3），区组数 b = 8（DF = 7），误差自由度 DF = {{1}}，MS误差 = {{2}}。\n2. 处理效应检验（Treat）：F_Treat = 16.2000 / 1.4000 = {{3}}，Pr > F = {{4}}（< 0.05），拒绝 H₀，说明 4 种术后镇痛方案的 VAS 总体均数 {{5}}。\n3. 区组效应检验（Block）：F_Block = 5.2000 / 1.4000 = {{6}}，Pr > F = {{7}}（< 0.05），说明不同区组间患者疼痛基线存在显著差异，采用区组设计 {{8}}（有效/无效）地控制了个体混杂、减小了误差。",
        blanks: [
          { label: "设计类型", answer: "随机区组", accept: ["随机区组", "配伍组", "随机区组设计"] },
          { label: "误差自由度", answer: "21", accept: ["21"] },
          { label: "误差均方", answer: "1.4000", accept: ["1.4000", "1.4", "1.40", "1.4000000"] },
          { label: "Treat F 值", answer: "11.57", accept: ["11.57"] },
          { label: "Treat P 值", answer: "0.0001", accept: ["0.0001"] },
          { label: "处理效应结论", answer: "不全相等", accept: ["不全相等", "不完全相等", "有差异"] },
          { label: "Block F 值", answer: "3.71", accept: ["3.71"] },
          { label: "Block P 值", answer: "0.0092", accept: ["0.0092"] },
          { label: "区组效果评价", answer: "有效", accept: ["有效"] }
        ],
        fullAnswer: "1. 试验设计：4 种处理 × 8 个区组，属随机区组设计；ν处理 = 3，ν区组 = 7，ν误差 = 3 × 7 = 21，MS误差 = 29.40 / 21 = 1.4000。\n2. 处理效应：F_Treat = 16.2000 / 1.4000 = 11.57，P = 0.0001 < 0.05，拒绝 H₀，认为 4 种镇痛方案的术后 24 小时疼痛评分总体均数不全相等，需进一步行多重比较确定最优方案。\n3. 区组效应：F_Block = 5.2000 / 1.4000 = 3.71，P = 0.0092 < 0.05，说明不同区组间存在显著差异，区组划分有效降低了残差方差，提升了检验效能。",
        analysis: "【一句话秒懂】这题考“随机区组设计方差分析”的 PROC GLM 读图：把总变异拆成“处理（Treat）+ 区组（Block）+ 误差（Error）”，重点去最底下的 Type III SS 表里分别查 Treat 和 Block！\n【手把手拆解】第1步：先看上半部分 ANOVA 表的 Error 行，拿到残差自由度 DF = 21 和 MS误差 = 1.4000（所有 F 值的分母都是它）。第2步：直接看最下方 Type III SS 表：① Treat 行（核心研究目的）DF = 3，F = 16.2000/1.4000 = 11.57，P = 0.0001 < 0.05，说明 4 种镇痛方案效果不全相等；② Block 行（区组效应）DF = 7，F = 5.2000/1.4000 = 3.71，P = 0.0092 < 0.05，说明不同区组基线确实有差异。第3步：写出双结论——4 种方案疗效不全相等（需进一步多重比较），且采用随机区组设计有效控制了个体混杂。\n【避坑提醒】① 千万别拿上面第一张表的 Model 行（F = 6.07, P = 0.0003）当处理效应来报！Model 行是把 Treat 和 Block 揉在一起的，必须看底下 Type III SS 表；② 写随机区组结论时别漏了评价 Block 行（P < 0.05 说明划分区组很值、有效减小了误差）。"
      }
    ]
  },

  // =========================================================================
  // 第十一章 数值变量资料或等级资料比较的秩和检验（13 题）
  // =========================================================================
  {
    id: 11,
    title: "第十一章 数值变量资料或等级资料比较的秩和检验",
    examTag: "考纲重点·SAS读图",
    summary: "非参数检验适用范围、配对符号秩和检验、两独立样本 Wilcoxon 检验、多组 Kruskal-Wallis H 检验及 PROC NPAR1WAY 输出判读（共 13 题）。",
    questions: [
      {
        id: "mock-ch11-q1",
        num: "判断 1",
        type: "judge",
        category: "判断题",
        tag: "非参数检验定义",
        stem: "非参数检验不依赖于总体的具体分布类型（如不要求正态分布和方差齐性），但仍需满足各样本观察值之间相互独立的基本前提。",
        answer: true,
        analysis: "正确。非参数检验（如秩和检验）对总体分布形式不做严格假设（distribution-free），适用于偏态、方差不齐、等级资料或开口资料；但独立样本秩和检验依然要求各观察值相互独立。"
      },
      {
        id: "mock-ch11-q2",
        num: "判断 2",
        type: "judge",
        category: "判断题",
        tag: "检验效能比较",
        stem: "当定量资料完全满足正态分布和方差齐性条件时，使用秩和检验与使用 t 检验/方差分析具有完全相同的检验效能。",
        answer: false,
        analysis: "错误。当资料满足参数检验条件（正态、方差齐）时，参数检验（t 检验、方差分析）充分利用了原始数值的全部信息，检验效能高于非参数秩和检验；此时盲目改用秩和检验会损失部分信息、降低检验效能（增大Ⅱ类错误概率）。"
      },
      {
        id: "mock-ch11-q3",
        num: "判断 3",
        type: "judge",
        category: "判断题",
        tag: "配对符号秩和检验",
        stem: "在配对资料的 Wilcoxon 符号秩和检验中，若某对子的差值 d = 0，应将其编为最小秩次 1 并平分正负秩和。",
        answer: false,
        analysis: "错误。配对符号秩和检验编秩时，差值 d = 0 的对子应直接舍去不参与编秩，同时有效样本对子数 n 相应减去差值为 0 的对子数；其余非零差值按绝对值 |d| 从小到大编秩并冠以原正负号。"
      },
      {
        id: "mock-ch11-q4",
        num: "判断 4",
        type: "judge",
        category: "判断题",
        tag: "平均秩次与中位数",
        stem: "对于完全随机设计多组有序分类（等级）资料（如无效、好转、显效、痊愈），采用 Kruskal-Wallis H 检验比 Pearson 卡方检验更能充分利用等级顺序信息。",
        answer: true,
        analysis: "正确。Pearson R×C 卡方检验将各等级视为无序分类，忽略了疗效从低到高的顺序信息，检验效能较低；而 Kruskal-Wallis H 秩和检验对等级赋予秩次，充分利用了有序信息，是单向有序 R×C 表（比较各组疗效分布位置）的首选方法之一。"
      },
      {
        id: "mock-ch11-q5",
        num: "单选 1",
        type: "mcq",
        category: "选择题",
        tag: "适用资料识别",
        stem: "某研究测定 28 例患者血清抗体滴度（数据含“<1:10”及“>1:1280”等开口数据），欲比较疫苗组与安慰剂组的抗体水平差异，最适合的统计方法是（ ）。",
        options: [
          "A. 两独立样本成组 t 检验",
          "B. Satterthwaite 近似 t' 检验",
          "C. 两独立样本 Wilcoxon 秩和检验",
          "D. 配对符号秩和检验"
        ],
        answer: "C",
        analysis: "存在一端或两端无确切数值的开口数据（如 <1:10、>1:1280）时，无法准确计算均数与标准差，不能采用参数 t 检验或 t' 检验（A、B 错）；但仍能明确排序编秩，两组独立样本应首选两独立样本 Wilcoxon 秩和检验（C）。"
      },
      {
        id: "mock-ch11-q6",
        num: "单选 2",
        type: "mcq",
        category: "选择题",
        tag: "编秩规则",
        stem: "两独立样本 Wilcoxon 秩和检验对合并数据从小到大编秩，若甲组有两个相同值 15，乙组也有一个相同值 15，它们原本占据第 6、7、8 位，则这三个 15 应赋予的秩次均为（ ）。",
        options: [
          "A. 6",
          "B. 7",
          "C. 8",
          "D. 6.5"
        ],
        answer: "B",
        analysis: "两独立样本混合编秩时，不同组出现相同数值（结，ties）必须取它们所占秩次的平均秩次：(6 + 7 + 8) / 3 = 7（B）。若相同数值在同一组内，取平均秩次或不取平均秩次对组秩和无影响，但跨组相同时必须取平均秩次。"
      },
      {
        id: "mock-ch11-q7",
        num: "单选 3",
        type: "mcq",
        category: "选择题",
        tag: "随机区组非参数检验",
        stem: "随机区组设计的 4 组偏态分布定量资料（经变量变换后仍严重偏态），欲比较 4 种处理的效应差异，应选用的非参数检验方法是（ ）。",
        options: [
          "A. Kruskal-Wallis H 检验",
          "B. Friedman M 检验",
          "C. Wilcoxon 两样本秩和检验",
          "D. McNemar 配对卡方检验"
        ],
        answer: "B",
        analysis: "随机区组设计多组比较对应的非参数方法是 Friedman M 检验（在各区组内分别对 k 种处理编秩，B）。Kruskal-Wallis H 检验用于完全随机设计多组比较（A）；Wilcoxon 用于两组（C）；McNemar 用于配对二分类资料（D）。"
      },
      {
        id: "mock-ch11-q8",
        num: "单选 4",
        type: "mcq",
        category: "选择题",
        tag: "Kruskal-Wallis 自由度",
        stem: "采用 Kruskal-Wallis H 检验比较 4 个不同临床分期患者（每组 n = 15，总 N = 60）的某肿瘤标志物水平，大样本近似服从的卡方分布自由度为（ ）。",
        options: [
          "A. 3",
          "B. 4",
          "C. 56",
          "D. 59"
        ],
        answer: "A",
        analysis: "当各组样本量不太小（如 nᵢ ≥ 5）时，Kruskal-Wallis 检验统计量 H（或校正后 H_c）近似服从自由度 ν = k - 1 的 χ² 分布，本题组数 k = 4，故 ν = 4 - 1 = 3（A）。"
      },
      {
        id: "mock-ch11-q9",
        num: "单选 5",
        type: "mcq",
        category: "选择题",
        tag: "SAS 过程步选择",
        stem: "在 SAS 中对两独立样本或多组完全随机设计定量资料执行 Wilcoxon 秩和检验与 Kruskal-Wallis 检验，所使用的过程步是（ ）。",
        options: [
          "A. PROC TTEST",
          "B. PROC UNIVARIATE",
          "C. PROC NPAR1WAY WILCOXON",
          "D. PROC CORR SPEARMAN"
        ],
        answer: "C",
        analysis: "SAS 中 PROC NPAR1WAY WILCOXON 专门用于单因素非参数检验：当 CLASS 变量为 2 水平时输出 Wilcoxon Two-Sample Test，为 ≥3 水平时输出 Kruskal-Wallis Test（C）。PROC UNIVARIATE 可做单样本/配对符号秩和检验（B）。"
      },
      {
        id: "mock-ch11-q10",
        num: "简答 1",
        type: "cloze",
        category: "简答题",
        tag: "简答题·非参数适用情形",
        stem: "请简述医学研究中通常选用非参数秩和检验的四种主要情形。",
        formula: "四大情形：偏态/分布未知、方差严重不齐、开口数据、有序等级资料",
        template: "1. 定量资料明显不符合 {{0}}（如严重偏态分布），且经变量变换后仍不满足参数检验条件；\n2. 多组或两组定量资料方差严重不齐，且变换无效；\n3. 资料存在一端或两端无确切数值的 {{1}}（如“<0.01”“>500”）；\n4. 观察指标为 {{2}} 资料（如疗效分为无效、好转、显效、痊愈）或非等距评分资料；\n5. 若资料本身满足参数检验条件，应优先选用 {{3}} 以获得更高的检验效能。",
        blanks: [
          { label: "分布前提", answer: "正态分布", accept: ["正态分布", "正态性", "正态"] },
          { label: "特殊数据", answer: "开口数据", accept: ["开口数据", "开口资料", "截尾数据", "无确切数值的数据"] },
          { label: "分类类型", answer: "有序等级", accept: ["有序等级", "等级", "有序分类", "等级资料"] },
          { label: "满足条件首选", answer: "参数检验", accept: ["参数检验", "t检验或方差分析", "t检验/方差分析"] }
        ],
        fullAnswer: "医学研究中选用秩和检验的四种主要情形：① 严重偏态分布或分布类型未知的定量资料，且难以通过变量变换转为正态；② 方差严重不齐且变换无效的定量资料；③ 含有不确定数值的开口资料（如“<检测下限”或“>检测上限”）；④ 有序等级资料（如临床疗效分度、病理分级）。同时需注意：若资料满足正态性与方差齐性，仍应首选参数检验以获得更高检验效能。",
        analysis: "四个适用场景 + 一句“满足条件仍首选参数检验”的辩证补充，是医学统计学简答题的标准高分结构。"
      },
      {
        id: "mock-ch11-q11",
        num: "简答 2",
        type: "cloze",
        category: "简答题",
        tag: "简答题·常见秩和检验对应表",
        stem: "请写出不同研究设计下，参数检验方法与相应非参数秩和检验方法的对应关系。",
        formula: "配对→符号秩和；两独立→Wilcoxon；完全随机多组→Kruskal-Wallis；随机区组多组→Friedman",
        template: "1. 配对设计（对应配对 t 检验）→ {{0}}；\n2. 成组两独立样本设计（对应成组 t 检验）→ {{1}}；\n3. 完全随机设计多组比较（对应单因素 ANOVA）→ {{2}}；\n4. 随机区组设计多组比较（对应随机区组 ANOVA）→ {{3}}。",
        blanks: [
          { label: "配对非参数", answer: "Wilcoxon 符号秩和检验", accept: ["Wilcoxon符号秩和检验", "Wilcoxon 符号秩和检验", "符号秩和检验", "配对符号秩和检验"] },
          { label: "两独立非参数", answer: "Wilcoxon 两样本秩和检验", accept: ["Wilcoxon两样本秩和检验", "Wilcoxon 两样本秩和检验", "两独立样本Wilcoxon秩和检验", "Wilcoxon秩和检验", "Mann-Whitney U检验"] },
          { label: "完全随机多组非参数", answer: "Kruskal-Wallis H 检验", accept: ["Kruskal-Wallis H检验", "Kruskal-Wallis H 检验", "Kruskal-Wallis检验", "K-W检验", "H检验"] },
          { label: "随机区组多组非参数", answer: "Friedman M 检验", accept: ["Friedman M检验", "Friedman M 检验", "Friedman检验", "M检验"] }
        ],
        fullAnswer: "1. 配对设计：配对 t 检验 ↔ Wilcoxon 符号秩和检验；\n2. 成组两独立样本设计：两独立样本 t 检验 ↔ Wilcoxon 两样本秩和检验（等价于 Mann-Whitney U 检验）；\n3. 完全随机设计多组比较：完全随机设计方差分析 ↔ Kruskal-Wallis H 检验；\n4. 随机区组设计多组比较：随机区组设计方差分析 ↔ Friedman M 检验。",
        analysis: "这张“设计类型 → 参数 vs 非参数”对照表是整门医学统计学选择正确检验方法的总纲，务必滚瓜烂熟。"
      },
      {
        id: "mock-ch11-q12",
        num: "SAS读图 1",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC NPAR1WAY·两独立样本",
        stem: "为比较某病毒感染急性期患者（Acute，n₁ = 12）与恢复期患者（Recov，n₂ = 15）血清某细胞因子水平（pg/mL，明显正偏态分布），运行 SAS PROC NPAR1WAY WILCOXON，输出如下。请读图完成统计分析（α = 0.05）。",
        sasOutput: [
          "                           The NPAR1WAY Procedure",
          "                 Wilcoxon Scores (Rank Sums) for Variable Cytokine",
          "                           Classified by Variable Group",
          "",
          "                     Sum of      Expected       Std Dev          Mean",
          "Group       N        Scores      Under H0      Under H0         Score",
          "---------------------------------------------------------------------",
          "Acute      12         231.0         168.0     20.493902     19.250000",
          "Recov      15         147.0         210.0     20.493902      9.800000",
          "",
          "                       Wilcoxon Two-Sample Test",
          "",
          "                      Statistic             231.0000",
          "",
          "                      Normal Approximation",
          "                      Z                       3.0497",
          "                      One-Sided Pr >  Z       0.0011",
          "                      Two-Sided Pr > |Z|      0.0023"
        ].join("\n"),
        formula: "两组样本秩和 S₁ + S₂ = N(N+1)/2；正态近似 Z = (|T - E(T)| - 0.5) / StdDev；读双侧 Two-Sided Pr > |Z|",
        template: "1. 秩和统计描述：总样本量 N = {{0}}，急性期组（Acute）秩和 T = {{1}}，平均秩次（Mean Score）为 {{2}}；恢复期组（Recov）秩和为 147.0，平均秩次为 {{3}}。\n2. 检验结果读图：Wilcoxon 两样本正态近似检验统计量 Z = {{4}}，双侧 P 值（Two-Sided Pr > |Z|）= {{5}}。\n3. 统计与专业结论：按 α = 0.05 水准 {{6}} H₀，结合两组平均秩次（19.25 > 9.80），认为急性期患者血清该细胞因子总体分布位置显著 {{7}} 恢复期患者。",
        blanks: [
          { label: "总样本量 N", answer: "27", accept: ["27"] },
          { label: "急性期秩和", answer: "231.0", accept: ["231.0", "231", "231.0000"] },
          { label: "急性期平均秩次", answer: "19.25", accept: ["19.25", "19.250000"] },
          { label: "恢复期平均秩次", answer: "9.80", accept: ["9.80", "9.8", "9.800000"] },
          { label: "Z 统计量", answer: "3.0497", accept: ["3.0497", "3.05"] },
          { label: "双侧 P 值", answer: "0.0023", accept: ["0.0023"] },
          { label: "检验决策", answer: "拒绝", accept: ["拒绝"] },
          { label: "高低方向", answer: "高于", accept: ["高于", "大于"] }
        ],
        fullAnswer: "1. 秩和核对：N = 12 + 15 = 27，总秩和 231.0 + 147.0 = 378.0 = 27×28/2；Acute 组平均秩次 19.25 高于 Recov 组 9.80。\n2. 假设检验：H₀ 为两组血清细胞因子总体分布相同，H₁ 为两组总体分布不同（α = 0.05）。由 Wilcoxon Two-Sample Test 得连续性校正正态近似 Z = (231.0 - 168.0 - 0.5) / 20.4939 = 3.0497，双侧 Pr > |Z| = 0.0023。\n3. 结论：P = 0.0023 < 0.05，拒绝 H₀，认为病毒感染急性期患者血清该细胞因子水平显著高于恢复期患者。",
        analysis: "【一句话秒懂】这题考“两组偏态定量资料比高低”的非参数读图：正态性不满足就用 PROC NPAR1WAY Wilcoxon 秩和检验，直接看正态近似 Z 值和双侧 P 值！\n【手把手拆解】第1步：看上方 Wilcoxon Scores 表，核对总例数 N = 12 + 15 = 27，重点看最右侧 Mean Score（平均秩次）：Acute 组 19.25 明显高于 Recov 组 9.80（说明急性期数值整体偏大）。第2步：看下方 Wilcoxon Two-Sample Test 的 Normal Approximation 区域，找到 Z = 3.0497，抄下双侧 P 值 Two-Sided Pr > |Z| = 0.0023（< 0.05）。第3步：写考场结论——按 α = 0.05 拒绝 H₀，结合平均秩次，急性期患者该细胞因子总体分布位置显著高于恢复期。\n【避坑提醒】① 医学统计默认做双侧检验，一定要抄 Two-Sided Pr > |Z|（0.0023），千万别顺手抄成上面那行 One-Sided Pr > Z（0.0011）！② 秩和检验比较的是“总体分布位置/中位数水平”，表述时别写成“总体均数有差异”。"
      },
      {
        id: "mock-ch11-q13",
        num: "SAS读图 2",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC NPAR1WAY·Kruskal-Wallis",
        stem: "为比较三种治疗方案（Plan A、B、C，各 20 例，共 60 例）对慢性胃炎的临床疗效等级（1=无效、2=好转、3=显效、4=痊愈），运行 SAS PROC NPAR1WAY WILCOXON，输出如下。请读图完成统计推断（α = 0.05）。",
        sasOutput: [
          "                           The NPAR1WAY Procedure",
          "                 Wilcoxon Scores (Rank Sums) for Variable Effect",
          "                           Classified by Variable Plan",
          "",
          "                     Sum of      Expected       Std Dev          Mean",
          "Plan        N        Scores      Under H0      Under H0         Score",
          "---------------------------------------------------------------------",
          "PlanA      20         790.0         610.0     61.983869     39.500000",
          "PlanB      20         580.0         610.0     61.983869     29.000000",
          "PlanC      20         460.0         610.0     61.983869     23.000000",
          "",
          "                 Average scores were used for ties.",
          "",
          "                       Kruskal-Wallis Test",
          "",
          "                    Chi-Square          9.8642",
          "                    DF                       2",
          "                    Pr > Chi-Square     0.0072"
        ].join("\n"),
        formula: "多组等级/偏态资料 → Kruskal-Wallis Test；DF = k - 1；比较各组 Mean Score 判断疗效高低趋势",
        template: "1. 检验方法与假设：本资料为完全随机设计多组 {{0}} 资料，选用 {{1}} 检验。H₀：三种方案疗效的总体分布相同；H₁：三种方案疗效的总体分布 {{2}}。\n2. 读图结果：由 Kruskal-Wallis Test 表得检验统计量 H_c（Chi-Square）= {{3}}，自由度 DF = {{4}}，Pr > Chi-Square = {{5}}。\n3. 统计结论与趋势：按 α = 0.05 水准 {{6}} H₀，认为三种方案治疗慢性胃炎的总体疗效不全相同；从平均秩次（Mean Score）看，{{7}} 方案平均秩次最高（39.50），其次为 PlanB（29.00），PlanC 最低（23.00），后续可进一步做多组间两两比较（如 Nemenyi 法或调整 α 的 Wilcoxon 检验）。",
        blanks: [
          { label: "资料类型", answer: "等级", accept: ["等级", "有序分类", "有序等级"] },
          { label: "检验方法", answer: "Kruskal-Wallis", accept: ["Kruskal-Wallis", "Kruskal-Wallis H", "多组秩和", "K-W"] },
          { label: "备择假设 H1", answer: "不全相同", accept: ["不全相同", "不完全相同", "至少有两组不同"] },
          { label: "Chi-Square 值", answer: "9.8642", accept: ["9.8642", "9.86"] },
          { label: "自由度 DF", answer: "2", accept: ["2"] },
          { label: "P 值", answer: "0.0072", accept: ["0.0072"] },
          { label: "检验决策", answer: "拒绝", accept: ["拒绝"] },
          { label: "最优趋势方案", answer: "PlanA", accept: ["PlanA", "Plan A", "方案A", "A"] }
        ],
        fullAnswer: "1. 方法选择：三组独立样本有序等级资料，选用完全随机设计多组比较的 Kruskal-Wallis H 检验（注：存在大量相同等级结，SAS 已自动采用平均秩次并作结校正）。\n2. 检验结果：Chi-Square（H_c）= 9.8642，DF = 3 - 1 = 2，Pr > Chi-Square = 0.0072 < 0.05。\n3. 结论：按 α = 0.05 水准拒绝 H₀，认为三种方案治疗慢性胃炎的总体疗效分布不全相同；三组平均秩次依次为 PlanA（39.50）> PlanB（29.00）> PlanC（23.00），提示 PlanA 疗效最优趋势，需进一步两两比较确认具体差异组对。",
        analysis: "【一句话秒懂】这题考“多组有序等级资料比疗效”的 SAS 读图：疗效是“无效→痊愈”的等级资料，用 Kruskal-Wallis H 秩和检验比普通卡方更能利用顺序信息！\n【手把手拆解】第1步：看上方 Wilcoxon Scores 表的最右列 Mean Score（平均秩次），一眼看出疗效趋势：PlanA（39.50）> PlanB（29.00）> PlanC（23.00）。第2步：看下方 Kruskal-Wallis Test 表，直接读取结校正后的检验统计量 Chi-Square（H_c）= 9.8642、DF = 2（组数 3 - 1）、Pr > Chi-Square = 0.0072（< 0.05）。第3步：写考场结论——按 α = 0.05 拒绝 H₀，三种方案的总体疗效分布不全相同，PlanA 平均秩次最高（趋势最优），后续需进一步两两比较。\n【避坑提醒】① 看到“Average scores were used for ties”别慌，等级资料必然大量同分，SAS 已经帮你自动算好结校正 H_c（就是表里的 Chi-Square）了，直接抄就行；② 和方差分析一样，整体拒绝 H₀ 只能说“总体分布不全相同”，不能直接断言两两之间都有差异。"
      }
    ]
  },

  // =========================================================================
  // 第十二章 分类变量资料的统计学推断（13 题）
  // =========================================================================
  {
    id: 12,
    title: "第十二章 分类变量资料的统计学推断",
    examTag: "考纲重点·SAS读图",
    summary: "四格表 χ² 检验与连续性校正、Fisher 确切概率法、配对 McNemar 检验与 Kappa 一致性、R×C 表检验及 PROC FREQ 输出判读（共 13 题）。",
    questions: [
      {
        id: "mock-ch12-q1",
        num: "判断 1",
        type: "judge",
        category: "判断题",
        tag: "四格表 χ² 适用条件",
        stem: "在 2×2 四格表卡方检验中，若总例数 n = 35，且四个格子的理论频数均大于 5，则可以直接采用普通 Pearson 卡方检验而无需改用 Fisher 确切概率法。",
        answer: false,
        analysis: "错误。四格表卡方检验的经典选用条件为：① n ≥ 40 且所有 T ≥ 5 → Pearson χ² 检验；② n ≥ 40 且存在 1 ≤ T < 5 → 连续性校正 χ² 检验（或 Fisher 确切概率法）；③ n < 40 或存在 T < 1 → 必须采用 Fisher 确切概率法。本题 n = 35 < 40，必须使用 Fisher 确切概率法。"
      },
      {
        id: "mock-ch12-q2",
        num: "判断 2",
        type: "judge",
        category: "判断题",
        tag: "配对 McNemar 检验",
        stem: "配对四格表 McNemar 检验中，检验两种检测方法阳性检出率是否有差异时，起决定作用的是检测结果一致的对子数（a 和 d）。",
        answer: false,
        analysis: "错误。配对四格表 McNemar 检验统计量 χ² = (b - c)² / (b + c)（当 b + c < 40 时需连续性校正），完全取决于两种方法检测结果“不一致”的对子数（b 与 c），而结果一致的对子数（a 与 d）不参与 McNemar 统计量的计算。"
      },
      {
        id: "mock-ch12-q3",
        num: "判断 3",
        type: "judge",
        category: "判断题",
        tag: "R×C 表理论频数限制",
        stem: "行×列表（R×C 表）进行 Pearson 卡方检验时，若超过 1/5 的格子理论频数小于 5，或有任意格子理论频数小于 1，则不宜直接用普通 Pearson 卡方检验。",
        answer: true,
        analysis: "正确。R×C 表卡方检验要求理论频数 T < 5 的格子数不超过总格子数的 1/5（20%），且不能有 T < 1 的格子；否则卡方近似效果差，需增大样本量、合理合并相邻行/列，或改用 Fisher-Freeman-Halton 确切概率法。"
      },
      {
        id: "mock-ch12-q4",
        num: "判断 4",
        type: "judge",
        category: "判断题",
        tag: "Kappa 值与 McNemar 区别",
        stem: "配对四格表中，McNemar 检验用于比较两种方法的总体阳性率有无差异（边缘齐性），而 Kappa 系数用于评价两种方法检测结果的一致性程度，二者统计目的不同。",
        answer: true,
        analysis: "正确。McNemar 检验关注两种方法阳性率是否相等（b 与 c 是否对称）；Kappa 系数关注扣除机遇一致后两种方法判读结果的吻合程度（a + d 占比越高且扣除随机一致后 κ 越大）。两者回答不同的专业问题，不可互相替代。"
      },
      {
        id: "mock-ch12-q5",
        num: "单选 1",
        type: "mcq",
        category: "选择题",
        tag: "四格表方法选择",
        stem: "某 2×2 四格表总例数 n = 52，经计算四个格子的理论频数分别为 16.5、3.8、24.5、7.2。进行两样本率比较时，最恰当的检验方法是（ ）。",
        options: [
          "A. 普通 Pearson 卡方检验",
          "B. 连续性校正卡方检验（Continuity Adj. Chi-Square）",
          "C. 配对 McNemar 卡方检验",
          "D. Mantel-Haenszel 趋势卡方检验"
        ],
        answer: "B",
        analysis: "本题总例数 n = 52 ≥ 40，且最小理论频数 T_min = 3.8 满足 1 ≤ T < 5，符合四格表连续性校正卡方检验（Yates 校正）的使用条件（亦可直接参考 Fisher 确切概率法），故选 B。"
      },
      {
        id: "mock-ch12-q6",
        num: "单选 2",
        type: "mcq",
        category: "选择题",
        tag: "R×C 表自由度",
        stem: "比较 3 种不同健康宣教模式对社区居民戒烟态度（支持、中立、反对、不关心）的构成比差异，构成 3×4 列联表，其 Pearson 卡方检验的自由度 ν 为（ ）。",
        options: [
          "A. 3",
          "B. 6",
          "C. 7",
          "D. 11"
        ],
        answer: "B",
        analysis: "R×C 列联表 Pearson 卡方检验的自由度公式为 ν = (R - 1)(C - 1)。本题 R = 3，C = 4，故 ν = (3 - 1)(4 - 1) = 2 × 3 = 6（B）。"
      },
      {
        id: "mock-ch12-q7",
        num: "单选 3",
        type: "mcq",
        category: "选择题",
        tag: "双向有序 R×C 表",
        stem: "研究某职业接触粉尘工龄（<5年、5~10年、>10年）与尘肺病分期（无、Ⅰ期、Ⅱ期、Ⅲ期）之间是否存在线性趋势关联，在 SAS PROC FREQ 输出中最应关注的统计量是（ ）。",
        options: [
          "A. Mantel-Haenszel Chi-Square",
          "B. Continuity Adj. Chi-Square",
          "C. McNemar's Test",
          "D. Simple Kappa Coefficient"
        ],
        answer: "A",
        analysis: "行变量（工龄）与列变量（尘肺分期）均为有序分类变量（双向有序 R×C 表），欲检验两者是否存在线性趋势（剂量-反应关系），在 SAS PROC FREQ 中应重点关注 Mantel-Haenszel Chi-Square（自由度恒为 1，检验线性相关趋势，A）。"
      },
      {
        id: "mock-ch12-q8",
        num: "单选 4",
        type: "mcq",
        category: "选择题",
        tag: "Kappa 值评价标准",
        stem: "两名影像科医师独立阅片判读 100 份肺部 CT 结节良恶性，算得 Simple Kappa = 0.82（P < 0.0001）。这表明两名医师的诊断一致性属于（ ）。",
        options: [
          "A. 一致性极差",
          "B. 一致性较差",
          "C. 中高度一致",
          "D. 极好一致（高度一致）"
        ],
        answer: "D",
        analysis: "医学统计学常用 Kappa 一致性评价标准：κ ≥ 0.75 为一致性极好（高度一致）；0.40 ≤ κ < 0.75 为中高度一致（较好）；κ < 0.40 为一致性较差。本题 κ = 0.82 ≥ 0.75，说明两名医师诊断一致性极好（D）。"
      },
      {
        id: "mock-ch12-q9",
        num: "单选 5",
        type: "mcq",
        category: "选择题",
        tag: "R×C 表两两比较",
        stem: "四组样本率比较的 4×2 表 Pearson 卡方检验得 χ² = 18.62，P = 0.0003。若要进一步确定具体哪两组率之间存在差异，最规范的做法是（ ）。",
        options: [
          "A. 直接按 α = 0.05 对 6 对组分别做四格表卡方检验",
          "B. 采用 Bonferroni 法调整检验水准 α' = 0.05 / 6 ≈ 0.0083 后进行两两比较",
          "C. 改用 SNK-q 检验进行两两比较",
          "D. 无需进一步比较，直接下结论四组两两之间均有差异"
        ],
        answer: "B",
        analysis: "多个样本率比较的卡方检验拒绝 H₀ 仅说明各总体率不全相等（排除 D）；后续两两比较不能直接按 α = 0.05 反复做卡方检验（会膨胀Ⅰ类错误，排除 A），SNK-q 用于定量资料均数（排除 C）；规范做法是采用 Bonferroni 法调整检验水准 α' = α / [k(k-1)/2] = 0.05 / 6 ≈ 0.0083（或卡方分割法）进行两两比较（B）。"
      },
      {
        id: "mock-ch12-q10",
        num: "简答 1",
        type: "cloze",
        category: "简答题",
        tag: "简答题·四格表选用条件",
        stem: "请写出 2×2 四格表资料进行假设检验时，依据总例数 n 与最小理论频数 T 的三条经典选用规则。",
        formula: "理论频数 T_rc = (行合计 × 列合计) / 总例数 n",
        template: "1. 当总例数 {{0}} 且所有格子的理论频数 {{1}} 时，直接采用普通 Pearson χ² 检验；\n2. 当总例数 n ≥ 40，但有格子的理论频数满足 {{2}} 时，应采用 {{3}} 检验（或直接用 Fisher 确切概率法）；\n3. 当总例数 {{4}} 或存在任意格子理论频数 {{5}} 时，必须采用 Fisher 确切概率法。",
        blanks: [
          { label: "条件1样本量", answer: "n ≥ 40", accept: ["n≥40", "n ≥ 40", "n>=40", "n >= 40"] },
          { label: "条件1理论频数", answer: "T ≥ 5", accept: ["T≥5", "T ≥ 5", "T>=5", "T >= 5", "均≥5"] },
          { label: "条件2理论频数", answer: "1 ≤ T < 5", accept: ["1≤T<5", "1 ≤ T < 5", "1<=T<5", "1 <= T < 5"] },
          { label: "条件2检验方法", answer: "连续性校正 χ²", accept: ["连续性校正χ²", "连续性校正 χ²", "连续性校正卡方", "Yates校正卡方", "校正卡方"] },
          { label: "条件3样本量", answer: "n < 40", accept: ["n<40", "n < 40"] },
          { label: "条件3理论频数", answer: "T < 1", accept: ["T<1", "T < 1"] }
        ],
        fullAnswer: "2×2 四格表假设检验的三条经典选用规则：\n1. 当 n ≥ 40 且所有格子理论频数 T ≥ 5 时，选用普通 Pearson χ² 检验；\n2. 当 n ≥ 40 且存在 1 ≤ T < 5 的格子时，选用连续性校正 χ² 检验（Continuity Adj. Chi-Square），或改用 Fisher 确切概率法（若校正前后结论矛盾，以 Fisher 确切概率法为准）；\n3. 当 n < 40 或存在任意格子 T < 1 时，必须选用 Fisher 确切概率法。",
        analysis: "这是第 12 章最核心的必背规则，无论是选择题、简答题还是 PROC FREQ SAS 读图题都直接依赖这三条标准。"
      },
      {
        id: "mock-ch12-q11",
        num: "简答 2",
        type: "cloze",
        category: "简答题",
        tag: "简答题·R×C表分类与方法",
        stem: "针对不同类型的 R×C 列联表（双向无序、单向有序、双向有序），应分别如何选择统计分析方法？",
        formula: "双向无序→Pearson χ²；单向有序（指标有序）→Kruskal-Wallis 秩和检验；双向有序→Mantel-Haenszel 趋势检验 / Spearman 秩相关",
        template: "1. 双向无序 R×C 表（行、列均为无序分类）：比较各组构成比差异或检验独立性，采用 {{0}} 检验；\n2. 单向有序 R×C 表（如分组无序、结局疗效为等级资料）：比较各组疗效分布位置差异，首选 {{1}} 检验（或 Ridit 分析）；\n3. 双向有序 R×C 表（行、列均为等级变量）：若研究两有序变量间的线性趋势或等级相关性，采用 {{2}} 检验或 {{3}} 相关分析。",
        blanks: [
          { label: "双向无序方法", answer: "Pearson χ²", accept: ["Pearson χ²", "Pearsonχ²", "Pearson卡方", "卡方", "χ²"] },
          { label: "单向有序方法", answer: "Kruskal-Wallis 秩和", accept: ["Kruskal-Wallis秩和", "Kruskal-Wallis 秩和", "Kruskal-Wallis H", "秩和", "秩和检验", "Kruskal-Wallis"] },
          { label: "双向有序趋势法", answer: "Mantel-Haenszel 线性趋势", accept: ["Mantel-Haenszel线性趋势", "Mantel-Haenszel 线性趋势", "Mantel-Haenszel", "趋势卡方", "线性趋势卡方", "Mantel-Haenszel χ²"] },
          { label: "双向有序相关法", answer: "Spearman 秩", accept: ["Spearman秩", "Spearman 秩", "Spearman", "等级"] }
        ],
        fullAnswer: "1. 双向无序 R×C 表：采用 Pearson χ² 检验（或 Fisher 确切概率法），检验行与列是否独立或各组构成比是否相同。\n2. 单向有序 R×C 表：若结果变量为有序等级（如无效、好转、显效、痊愈），采用 Kruskal-Wallis H 秩和检验（两组时用 Wilcoxon 秩和检验）以充分利用等级信息；若分组变量为有序、结局为二分类，可用 Cochran-Armitage 趋势检验。\n3. 双向有序 R×C 表：若考察属性相同的一致性（如两种方法分级），用加权 Kappa 检验；若考察两者线性趋势或关联强度，采用 Mantel-Haenszel 线性趋势卡方检验或 Spearman 等级相关分析。",
        analysis: "区分 R×C 表行列变量是否有序，是避免“所有列联表一律做普通卡方”这一经典统计误用的关键。"
      },
      {
        id: "mock-ch12-q12",
        num: "SAS读图 1",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC FREQ·四格表校正卡方",
        stem: "为比较方案 A 与方案 B 治疗某罕见术后并发症的临床有效率，共纳入 45 例患者，运行 SAS PROC FREQ 输出如下。请根据理论频数条件选择正确统计量并完成统计推断（α = 0.05）。",
        sasOutput: [
          "                              The FREQ Procedure",
          "                          Table of Group by Outcome",
          "",
          "             Group     Outcome",
          "             Frequency|",
          "             Expected |",
          "             Row Pct  |Effective|Ineffect|  Total",
          "             ---------+---------+--------+-------",
          "             PlanA    |      18 |      1 |     19",
          "                      |   14.78 |   4.22 |",
          "                      |   94.74 |   5.26 |",
          "             ---------+---------+--------+-------",
          "             PlanB    |      17 |      9 |     26",
          "                      |   20.22 |   5.78 |",
          "                      |   65.38 |  34.62 |",
          "             ---------+---------+--------+-------",
          "             Total           35       10       45",
          "",
          "                  Statistics for Table of Group by Outcome",
          "",
          "         Statistic                     DF       Value        Prob",
          "         --------------------------------------------------------",
          "         Chi-Square                     1      5.4721      0.0193",
          "         Likelihood Ratio Chi-Square    1      6.2845      0.0122",
          "         Continuity Adj. Chi-Square     1      3.9056      0.0481",
          "         Mantel-Haenszel Chi-Square     1      5.3505      0.0207",
          "         Fisher's Exact Test (Two-sided)                   0.0288",
          "",
          "         WARNING: 25% of the cells have expected counts less than 5.",
          "                  Chi-Square may not be a valid test."
        ].join("\n"),
        formula: "先查总例数 n 与最小理论频数 T_min：n ≥ 40 且 1 ≤ T_min < 5 → 选 Continuity Adj. Chi-Square（亦可参考 Fisher 确切概率）",
        template: "1. 样本率与理论频数核查：PlanA 有效率为 {{0}}%，PlanB 有效率为 {{1}}%；总例数 n = 45（≥ 40），最小理论频数 T_min = {{2}}（位于 PlanA 无效格，满足 1 ≤ T < 5）。\n2. 正确统计量选择：因存在 1 ≤ T < 5，不能采用普通 Pearson Chi-Square（5.4721），而应选用 {{3}} 行结果，得校正 χ² = {{4}}，P = {{5}}（同时 Fisher 确切概率双侧 P = {{6}}，结论一致）。\n3. 统计结论：按 α = 0.05 水准 {{7}} H₀，认为方案 A 治疗该并发症的有效率显著高于方案 B。",
        blanks: [
          { label: "PlanA 有效率", answer: "94.74", accept: ["94.74", "94.74%"] },
          { label: "PlanB 有效率", answer: "65.38", accept: ["65.38", "65.38%"] },
          { label: "最小理论频数", answer: "4.22", accept: ["4.22"] },
          { label: "选用统计量行", answer: "Continuity Adj. Chi-Square", accept: ["Continuity Adj. Chi-Square", "连续性校正卡方", "连续性校正", "Continuity Adj"] },
          { label: "校正卡方值", answer: "3.9056", accept: ["3.9056", "3.91"] },
          { label: "校正卡方 P 值", answer: "0.0481", accept: ["0.0481"] },
          { label: "Fisher 双侧 P", answer: "0.0288", accept: ["0.0288"] },
          { label: "检验决策", answer: "拒绝", accept: ["拒绝"] }
        ],
        fullAnswer: "1. 频数与条件判断：PlanA 有效率 18/19 = 94.74%，PlanB 有效率 17/26 = 65.38%。总例数 n = 45 ≥ 40，但 PlanA 无效格理论频数 T = 19×10/45 = 4.22（1 ≤ T < 5），SAS 亦给出 WARNING 提示 25% 格子理论频数 < 5。\n2. 统计量选择：按四格表检验条件，应采用连续性校正卡方检验（Continuity Adj. Chi-Square），χ²_adj = 3.9056，DF = 1，P = 0.0481（同时 Fisher 确切概率双侧 P = 0.0288，均 < 0.05）。\n3. 结论：按 α = 0.05 拒绝 H₀，认为方案 A 与方案 B 治疗该术后并发症的总体有效率差异有统计学意义，方案 A 更优。",
        analysis: "【一句话秒懂】这题考“2×2 四格表卡方检验怎么挑正确那一行”：总例数 n = 45 ≥ 40，但最小理论频数 4.22 落在 1~5 之间，必须看连续性校正卡方（Continuity Adj.）行！\n【手把手拆解】第1步：先扫一眼列联表总例数（n = 45）和每格中间那行 Expected（理论频数），一眼抓出最小值 4.22（而且底部的 WARNING 也在大声提醒你有格子理论频数 < 5），同时读出 Row Pct：PlanA 有效率 94.74%，PlanB 65.38%。第2步：套四格表三规则（n ≥ 40 且 1 ≤ T_min < 5），跳过第一行普通 Chi-Square，改读第三行 Continuity Adj. Chi-Square = 3.9056、P = 0.0481（顺手看一眼最底下 Fisher 确切概率双侧 P = 0.0288，结论一致）。第3步：P < 0.05，写下“拒绝 H₀，方案 A 有效率显著高于方案 B”。\n【避坑提醒】① 苏州大学期末第一高频坑：无视底部 WARNING 直接抄第一行 Chi-Square（5.4721, P = 0.0193），直接扣大分！② 如果遇到 n < 40 或任意格子 Expected < 1，连校正卡方都不能用，必须直接抄最底下 Fisher's Exact Test 的双侧 P 值。"
      },
      {
        id: "mock-ch12-q13",
        num: "SAS读图 2",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC FREQ·McNemar与Kappa",
        stem: "采用新型快速检测试纸（NewTest）与金标准 PCR（GoldStd）同步检测 120 例疑似呼吸道感染患者的咽拭子标本，运行 SAS PROC FREQ（加 AGREE 选项）输出如下。请读图分析两种方法阳性检出率差异与诊断一致性（α = 0.05）。",
        sasOutput: [
          "                              The FREQ Procedure",
          "                         Table of NewTest by GoldStd",
          "",
          "             NewTest     GoldStd",
          "             Frequency  |   Pos   |   Neg   |  Total",
          "             -----------+---------+---------+-------",
          "             Pos        |      48 |      14 |     62",
          "             -----------+---------+---------+-------",
          "             Neg        |       4 |      54 |     58",
          "             -----------+---------+---------+-------",
          "             Total             52        68      120",
          "",
          "                       Statistics for Table of NewTest by GoldStd",
          "",
          "                                 McNemar's Test",
          "                         ------------------------------",
          "                         Statistic (S)           5.5556",
          "                         DF                           1",
          "                         Pr > S                  0.0184",
          "",
          "                            Simple Kappa Coefficient",
          "                         ------------------------------",
          "                         Kappa                   0.7013",
          "                         ASE                     0.0642",
          "                         95% Lower Conf Limit    0.5754",
          "                         95% Upper Conf Limit    0.8272"
        ].join("\n"),
        formula: "McNemar S = (b - c)² / (b + c)；Kappa = (P_o - P_e) / (1 - P_e)，0.40 ≤ κ < 0.75 中高度一致，κ ≥ 0.75 极好一致",
        template: "1. 阳性率描述：新试纸（NewTest）阳性率为 62/120 = {{0}}%，金标准（GoldStd）阳性率为 52/120 = {{1}}%；两方法结果不一致的对子数 b = 14、c = 4。\n2. 阳性率差异检验（McNemar's Test）：统计量 S = (14 - 4)² / (14 + 4) = {{2}}，DF = 1，Pr > S = {{3}}（< 0.05），按 α = 0.05 {{4}} H₀，说明两种方法的阳性检出率差异 {{5}}（新试纸阳性率更高，存在一定假阳性）。\n3. 一致性评价（Simple Kappa）：κ = {{6}}（95% CI：0.5754 ~ 0.8272），落在 0.40 ~ 0.75 区间，说明新试纸与金标准 PCR 之间具有 {{7}} 一致性。",
        blanks: [
          { label: "新试纸阳性率", answer: "51.67", accept: ["51.67", "51.67%", "51.7"] },
          { label: "金标准阳性率", answer: "43.33", accept: ["43.33", "43.33%", "43.3"] },
          { label: "McNemar S 值", answer: "5.5556", accept: ["5.5556", "5.56"] },
          { label: "McNemar P 值", answer: "0.0184", accept: ["0.0184"] },
          { label: "检验决策", answer: "拒绝", accept: ["拒绝"] },
          { label: "差异结论", answer: "有统计学意义", accept: ["有统计学意义", "显著", "有显著差异"] },
          { label: "Kappa 值", answer: "0.7013", accept: ["0.7013", "0.70"] },
          { label: "一致性等级", answer: "中高度", accept: ["中高度", "较好", "中等偏高", "中高度一致"] }
        ],
        fullAnswer: "1. 配对阳性率：NewTest 阳性率 62/120 = 51.67%，GoldStd 阳性率 52/120 = 43.33%；b = 14，c = 4。\n2. 阳性率比较（McNemar 检验）：S = (14 - 4)² / (14 + 4) = 5.5556，DF = 1，P = 0.0184 < 0.05，拒绝 H₀，认为两种方法的总体阳性检出率差异有统计学意义（新试纸偏高）。\n3. 诊断一致性（Simple Kappa）：实际一致率 P_o = (48 + 54)/120 = 0.8500，机遇一致率 P_e = (62×52 + 58×68)/120² = 0.4978，κ = (0.8500 - 0.4978)/(1 - 0.4978) = 0.7013（95% CI：0.5754 ~ 0.8272），提示两者一致性较好（中高度一致，接近极好标准 0.75）。",
        analysis: "【一句话秒懂】这题考“同一批标本用两种方法测”的配对四格表双指标读图：McNemar 看两种方法阳性率有没有差别，Kappa 看两种方法判读结果有多一致！\n【手把手拆解】第1步：先从四格表边际合计算出阳性率（新试纸 62/120 = 51.67%，金标准 52/120 = 43.33%），并标出不一致对子 b = 14、c = 4。第2步：看 McNemar's Test 表，S = (14-4)²/(14+4) = 5.5556、DF = 1、Pr > S = 0.0184（< 0.05），说明两方法阳性检出率差异有统计学意义（新试纸阳性率偏高）。第3步：看 Simple Kappa Coefficient 表，κ = 0.7013（95% CI: 0.5754~0.8272），落在 0.40~0.75 之间，评价为“中高度一致（一致性较好）”。\n【避坑提醒】① 别把 McNemar 和 Kappa 混为一谈！McNemar 显著（P < 0.05）只说明两者阳性率有系统偏移，完全可以同时出现 Kappa 很高（一致性较好）；② 牢记 Kappa 评价三档：≥ 0.75 极好，0.40~0.75 中高度，< 0.40 较差，本题 0.7013 离 0.75 差一点，别误写成“极好一致”！"
      }
    ]
  },

  // =========================================================================
  // 第十三章 直线回归与相关分析（13 题）
  // =========================================================================
  {
    id: 13,
    title: "第十三章 直线回归与相关分析",
    examTag: "考纲重点·SAS读图",
    summary: "Pearson 积矩相关、Spearman 秩相关、一元线性回归方程建立与检验、决定系数 R² 及 PROC CORR/REG 输出判读（共 13 题）。",
    questions: [
      {
        id: "mock-ch13-q1",
        num: "判断 1",
        type: "judge",
        category: "判断题",
        tag: "相关与因果关系",
        stem: "若两定量变量 X 与 Y 的 Pearson 相关系数 r = 0.86 且 P < 0.0001，则可以据此直接断定 X 的升高是导致 Y 升高的直接病因。",
        answer: false,
        analysis: "错误。相关系数仅反映两变量之间的线性伴随关系强度和方向，统计相关不等于因果关系；确认因果关系还需结合研究设计（如随机对照试验、队列研究）、时间先后顺序、生物学合理性及混杂因素控制。"
      },
      {
        id: "mock-ch13-q2",
        num: "判断 2",
        type: "judge",
        category: "判断题",
        tag: "回归系数与相关系数关系",
        stem: "对同一份双变量定量资料分别计算回归系数 b 与 Pearson 相关系数 r，二者符号必然相同，且假设检验的 t 统计量及双侧 P 值完全相等。",
        answer: true,
        analysis: "正确。因为 b = r · (s_Y / s_X)，且标准差 s_X、s_Y 恒大于 0，所以 b 与 r 正负号必一致；在检验 H₀: β = 0 与 H₀: ρ = 0 时，两者 t 检验统计量完全等价（自由度均为 n - 2），故 P 值完全相同。"
      },
      {
        id: "mock-ch13-q3",
        num: "判断 3",
        type: "judge",
        category: "判断题",
        tag: "回归预测外推限制",
        stem: "建立具有高度统计学意义的一元线性回归方程 Ŷ = a + bX 后，可以将远超出样本自变量 X 实测范围的数值代入方程进行可靠外推预测。",
        answer: false,
        analysis: "错误。回归方程仅在样本自变量 X 的观察范围（实测区间）内有效；超出 X 实测范围外推时，生物医学变量间的线性关系可能不再成立（例如出现平台期或转折），导致严重预测偏差。"
      },
      {
        id: "mock-ch13-q4",
        num: "判断 4",
        type: "judge",
        category: "判断题",
        tag: "决定系数 R² 含义",
        stem: "在一元线性回归中，决定系数 R² = SS回归 / SS总，其数值严格等于 Pearson 相关系数 r 的平方（R² = r²），取值范围为 [0, 1]。",
        answer: true,
        analysis: "正确。一元线性回归中 R² = SS回归 / SS总 = r²，表示因变量 Y 的总变异中可由自变量 X 的线性回归所解释的比例，取值在 0 到 1 之间，越接近 1 说明直线拟合优度越高。"
      },
      {
        id: "mock-ch13-q5",
        num: "单选 1",
        type: "mcq",
        category: "选择题",
        tag: "Spearman 秩相关适用条件",
        stem: "研究 35 名肝硬化患者的血清总胆红素（严重正偏态分布）与肝纤维化病理分级（Ⅰ~Ⅳ级）之间的相关性，最恰当的相关分析方法是（ ）。",
        options: [
          "A. Pearson 积矩相关分析",
          "B. Spearman 等级（秩）相关分析",
          "C. 一元线性回归分析",
          "D. 两独立样本 Wilcoxon 秩和检验"
        ],
        answer: "B",
        analysis: "Pearson 相关要求双变量服从双变量正态分布；本题一个变量严重偏态、另一个变量为有序等级资料，均不满足双变量正态分布，应采用非参数 Spearman 等级（秩）相关分析（B）。"
      },
      {
        id: "mock-ch13-q6",
        num: "单选 2",
        type: "mcq",
        category: "选择题",
        tag: "回归系数 b 的专业解释",
        stem: "某研究建立成年人年龄 X（岁）与收缩压 Y（mmHg）的线性回归方程：Ŷ = 96.5 + 0.62X（P < 0.001）。回归系数 b = 0.62 的正确含义是（ ）。",
        options: [
          "A. 年龄每增加 1 岁，收缩压必然精确增加 0.62 mmHg",
          "B. 年龄每增加 1 岁，收缩压平均增加 0.62 mmHg",
          "C. 收缩压每增加 1 mmHg，年龄平均增加 0.62 岁",
          "D. 年龄可解释收缩压总变异的 62%"
        ],
        answer: "B",
        analysis: "回归系数 b 表示在回归模型适用范围内，自变量 X 每改变 1 个单位时，因变量 Y 的“平均”改变量（B）。回归关系是统计平均趋势而非确定性精确关系（排除 A）；X 与 Y 不能随意对调解释（排除 C）；解释变异比例是 R² 而非 b（排除 D）。"
      },
      {
        id: "mock-ch13-q7",
        num: "单选 3",
        type: "mcq",
        category: "选择题",
        tag: "最小二乘法原理",
        stem: "一元线性回归中，用最小二乘法估计截距 a 和斜率 b 的数学准则是使（ ）。",
        options: [
          "A. ∑(Yᵢ - Ŷᵢ) 达到最小",
          "B. ∑(Yᵢ - Ŷᵢ)² 达到最小",
          "C. ∑(Ŷᵢ - Ȳ)² 达到最小",
          "D. ∑|Xᵢ - X̄| 达到最小"
        ],
        answer: "B",
        analysis: "最小二乘法（OLS）的核心原则是使所有样本观察值 Yᵢ 到回归直线的纵向残差平方和 SS残差 = ∑(Yᵢ - Ŷᵢ)² 达到最小（B）。注意 ∑(Yᵢ - Ŷᵢ) 恒等于 0（排除 A）；∑(Ŷᵢ - Ȳ)² 是回归平方和（排除 C）。"
      },
      {
        id: "mock-ch13-q8",
        num: "单选 4",
        type: "mcq",
        category: "选择题",
        tag: "回归检验 F 与 t 关系",
        stem: "在一元线性回归分析的 SAS PROC REG 输出中，已知模型 ANOVA 表的 F 值为 25.00，则斜率 Parameter Estimates 行的 |t| 值必然为（ ）。",
        options: [
          "A. 5.00",
          "B. 12.50",
          "C. 25.00",
          "D. 625.00"
        ],
        answer: "A",
        analysis: "在一元线性回归中，整体模型的方差分析 F 检验（ν₁ = 1, ν₂ = n - 2）与回归斜率 β 的 t 检验（ν = n - 2）完全等价，统计量严格满足 F = t²。因此 |t| = √F = √25.00 = 5.00（A）。"
      },
      {
        id: "mock-ch13-q9",
        num: "单选 5",
        type: "mcq",
        category: "选择题",
        tag: "Pearson r=0 的理解",
        stem: "对某 40 对定量数据绘制散点图，发现各点严格分布在一条抛物线 Y = X² 上（X 对称分布于 -5 ~ +5），此时计算得到的 Pearson 相关系数 r 最接近于（ ）。",
        options: [
          "A. +1.0",
          "B. -1.0",
          "C. 0",
          "D. 0.5"
        ],
        answer: "C",
        analysis: "Pearson 相关系数 r 仅度量“直线”相关强度。当两变量呈对称抛物线等完全非线性函数关系时，其线性相关系数 r 接近甚至等于 0（C）。因此做相关与回归分析前必须先绘制散点图观察趋势！"
      },
      {
        id: "mock-ch13-q10",
        num: "简答 1",
        type: "cloze",
        category: "简答题",
        tag: "简答题·回归与相关区别",
        stem: "请简述直线回归分析与直线相关分析的主要区别与联系。",
        formula: "b = r · (s_Y / s_X)；r 无单位且 X、Y 对等；b 有单位且 X、Y 有主次",
        template: "1. 区别：① 变量地位与目的：直线相关中 X 与 Y 地位对等，用于描述两变量间线性相关的 {{0}} 和密切程度；直线回归中区分自变量 X 和因变量 Y，用于建立数学方程以进行定量 {{1}}。② 资料要求：Pearson 相关要求 X、Y 服从 {{2}} 分布；直线回归要求满足“LINE”（线性、独立、正态、方差齐），仅要求给定 X 时 Y（即残差）正态。\n2. 联系：对同一资料，b 与 r 正负号一致（b = r · s_Y / s_X），假设检验（H₀: β = 0 与 H₀: ρ = 0）完全等价，且一元回归中决定系数 R² = {{3}}。",
        blanks: [
          { label: "相关描述维度", answer: "方向", accept: ["方向", "正负方向"] },
          { label: "回归目的", answer: "预测", accept: ["预测", "估计", "预测与控制", "定量估计"] },
          { label: "相关分布要求", answer: "双变量正态", accept: ["双变量正态", "二元正态", "双正态"] },
          { label: "R²与r关系", answer: "r²", accept: ["r²", "r^2", "相关系数的平方"] }
        ],
        fullAnswer: "1. 主要区别：① 研究目的与变量地位不同：相关分析中 X、Y 相互平行对等，用来度量线性关联的方向和强度（r 无单位，|r| ≤ 1）；回归分析明确区分自变量 X 与因变量 Y，用来量化依存关系并进行预测（b 有单位）。② 应用条件不同：Pearson 相关要求 (X, Y) 服从双变量正态分布；直线回归要求线性、独立性、残差正态性与方差齐性（不要求 X 正态）。\n2. 密切联系：① 数值关系：b = r · (s_Y / s_X)，符号相同；② 检验等价：H₀: β = 0 与 H₀: ρ = 0 的 t 检验统计量与 P 值完全相同；③ 拟合关系：一元线性回归的决定系数 R² = r²。",
        analysis: "简答“回归与相关的区别和联系”是医学统计学期末压轴常客，务必答全“目的地位、单位取值、分布条件”三大区别和“符号、检验等价、R²=r²”三大联系。"
      },
      {
        id: "mock-ch13-q11",
        num: "简答 2",
        type: "cloze",
        category: "简答题",
        tag: "简答题·回归适用条件LINE",
        stem: "请简述一元线性回归分析的四个基本应用条件（LINE 原则）及分析前绘制散点图的意义。",
        formula: "LINE：Linearity（线性）、Independence（独立性）、Normality（正态性）、Equal variance（方差齐性）",
        template: "1. 一元线性回归的四大应用条件（LINE 原则）：① {{0}}（X 与 Y 之间存在直线趋势）；② {{1}}（各观察值及残差相互独立）；③ {{2}}（对于任意给定的 X，因变量 Y 或残差服从正态分布）；④ {{3}}（不同 X 水平下，Y 的残差方差相等）。\n2. 散点图意义：直观判断两变量是否存在线性趋势，识别非线性关系（如曲线）以及可能严重扭曲回归直线的 {{4}}。",
        blanks: [
          { label: "条件 L", answer: "线性", accept: ["线性", "直线关系", "线性关系"] },
          { label: "条件 I", answer: "独立性", accept: ["独立性", "独立", "残差独立"] },
          { label: "条件 N", answer: "正态性", accept: ["正态性", "正态", "残差正态性"] },
          { label: "条件 E", answer: "方差齐性", accept: ["方差齐性", "等方差性", "方差齐"] },
          { label: "散点图识别异常", answer: "异常值", accept: ["异常值", "极端值", "离群值", "强影响点"] }
        ],
        fullAnswer: "1. 一元线性回归的四大应用条件（LINE 原则）：① 线性（Linearity）：两变量间总体呈直线趋势；② 独立性（Independence）：各样本观察值（残差）相互独立；③ 正态性（Normality）：给定 X 时 Y（即残差 e）服从正态分布；④ 方差齐性（Equal variance）：不同 X 水平下残差方差相等。\n2. 绘制散点图的意义：作为回归分析的第一步，散点图可直观呈现两变量是线性还是非线性趋势、正负方向、紧密程度，并能及时发现严重影响回归斜率与截距的离群值/极端值。",
        analysis: "牢记英文首字母助记词 LINE（Linearity, Independence, Normality, Equal variance），考场上绝不会漏项。"
      },
      {
        id: "mock-ch13-q12",
        num: "SAS读图 1",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC CORR·Pearson与Spearman",
        stem: "某研究收集 30 名冠心病患者的体重指数（BMI，近似正态）、甘油三酯（TG，明显正偏态）与收缩压（SBP，近似正态），运行 SAS PROC CORR PEARSON SPEARMAN 输出如下。请正确选择相关系数并完成统计推断（α = 0.05）。",
        sasOutput: [
          "                              The CORR Procedure",
          "",
          "                  Pearson Correlation Coefficients, N = 30",
          "                          Prob > |r| under H0: Rho=0",
          "",
          "                               BMI            TG           SBP",
          "             BMI           1.00000       0.42800       0.64200",
          "                                          0.0183        0.0001",
          "",
          "             TG            0.42800       1.00000       0.31200",
          "                            0.0183                      0.0932",
          "",
          "             SBP           0.64200       0.31200       1.00000",
          "                            0.0001        0.0932",
          "",
          "                  Spearman Correlation Coefficients, N = 30",
          "                          Prob > |r| under H0: Rho=0",
          "",
          "                               BMI            TG           SBP",
          "             BMI           1.00000       0.45100       0.61800",
          "                                          0.0124        0.0003",
          "",
          "             TG            0.45100       1.00000       0.48600",
          "                            0.0124                      0.0065",
          "",
          "             SBP           0.61800       0.48600       1.00000",
          "                            0.0003        0.0065"
        ].join("\n"),
        formula: "双变量均正态 → 读 Pearson r；任一变量明显偏态或等级资料 → 读 Spearman r_s；每格上行为相关系数，下行为双侧 P 值",
        template: "1. BMI 与 SBP 相关性：因两者均近似正态分布，宜读取 {{0}} 相关矩阵，得相关系数 r = {{1}}，双侧 P = {{2}}（< 0.05），认为冠心病患者 BMI 与 SBP 存在中等强度的 {{3}} 相关。\n2. TG 与 SBP 相关性：因 TG 呈明显正偏态分布，不宜用 Pearson 相关（P = 0.0932），而应读取 {{4}} 秩相关矩阵，得 r_s = {{5}}，双侧 P = {{6}}（< 0.05），按 α = 0.05 {{7}} H₀，认为 TG 与 SBP 之间存在具有统计学意义的正向等级相关。",
        blanks: [
          { label: "BMI-SBP 方法", answer: "Pearson", accept: ["Pearson", "pearson", "积矩"] },
          { label: "BMI-SBP 相关系数", answer: "0.6420", accept: ["0.6420", "0.64200", "0.642", "0.64"] },
          { label: "BMI-SBP P 值", answer: "0.0001", accept: ["0.0001"] },
          { label: "相关方向", answer: "正", accept: ["正", "正向", "正线性"] },
          { label: "TG-SBP 方法", answer: "Spearman", accept: ["Spearman", "spearman", "等级", "秩"] },
          { label: "TG-SBP 秩相关系数", answer: "0.4860", accept: ["0.4860", "0.48600", "0.486", "0.49"] },
          { label: "TG-SBP P 值", answer: "0.0065", accept: ["0.0065"] },
          { label: "检验决策", answer: "拒绝", accept: ["拒绝"] }
        ],
        fullAnswer: "1. BMI 与 SBP：均近似正态分布，选用 Pearson 积矩相关，r = 0.6420，P = 0.0001 < 0.05，拒绝 H₀，两者呈显著正线性相关。\n2. TG 与 SBP：TG 呈明显正偏态分布，不满足双变量正态性假设，若误用 Pearson 相关会受极端值影响得出无统计学意义的假阴性结论（r = 0.3120, P = 0.0932）；正确采用 Spearman 秩相关得 r_s = 0.4860，P = 0.0065 < 0.05，拒绝 H₀，认为两者存在显著正相关。",
        analysis: "【一句话秒懂】这题考“两张相关矩阵怎么二选一”：两个变量都正态才看 Pearson 矩阵，只要有一个偏态或等级资料，必须切到 Spearman 秩相关矩阵！\n【手把手拆解】第1步：先读题干抓分布特征——BMI、SBP 近似正态，TG 明显正偏态。第2步：按格子“上行是相关系数、下行是双侧 P 值”分别查表：① BMI 与 SBP 都正态 → 查上面的 Pearson 表，交叉格得 r = 0.64200、P = 0.0001（< 0.05，显著正相关）；② TG 与 SBP 因 TG 偏态 → 跳过 Pearson 表，查下面的 Spearman 表，交叉格得 r_s = 0.48600、P = 0.0065（< 0.05，显著正向等级相关）。第3步：分别写出两组变量的相关方向、强弱与统计学意义。\n【避坑提醒】① 期末经典挖坑题：Pearson 表里 TG 与 SBP 的 P = 0.0932 > 0.05（受偏态极端值拖累出了假阴性），如果不看题干分布特征直接抄第一张表，结论会完全做反！② 抄矩阵时注意找准行变量与列变量的交叉格，对角线上的 1.00000 是变量和自己相关，别看串行。"
      },
      {
        id: "mock-ch13-q13",
        num: "SAS读图 2",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "PROC REG·一元线性回归",
        stem: "为研究 22 名成年男性腰围（Waist，cm）对空腹血清胰岛素水平（Insulin，mIU/L）的线性影响，运行 SAS PROC REG 输出如下。请读图写出回归方程、评价模型拟合优度、进行假设检验并完成预测（α = 0.05）。",
        sasOutput: [
          "                              The REG Procedure",
          "                         Dependent Variable: Insulin",
          "",
          "                               Analysis of Variance",
          "",
          "                                      Sum of           Mean",
          "      Source                  DF      Squares         Square    F Value    Pr > F",
          "      Model                    1    252.00000      252.00000      46.67    <.0001",
          "      Error                   20    108.00000        5.40000",
          "      Corrected Total         21    360.00000",
          "",
          "               Root MSE              2.32379    R-Square     0.7000",
          "               Dependent Mean       14.20000    Adj R-Sq     0.6850",
          "               Coeff Var            16.36472",
          "",
          "                               Parameter Estimates",
          "",
          "                                Parameter       Standard",
          "      Variable     DF           Estimate          Error    t Value    Pr > |t|",
          "      Intercept     1          -16.40000        4.10000      -4.00      0.0007",
          "      Waist         1            0.34157        0.05000       6.83      <.0001"
        ].join("\n"),
        formula: "回归方程 Ŷ = a + bX；F = MS_Model / MS_Error = t_b²；R² = SS_Model / SS_Total",
        template: "1. 回归方程：由 Parameter Estimates 表得截距 a = {{0}}，斜率 b = {{1}}（保留 4 位小数），回归方程为 Ŷ = -16.4000 + 0.3416 × Waist。\n2. 回归方程显著性检验：由 ANOVA 表得 F = 252.00 / 5.40 = {{2}}（DF = 1, 20），Pr > F {{3}}；与斜率 t 检验（t = {{4}}，Pr > |t| < 0.0001）等价（t² = 46.67 = F），按 α = 0.05 拒绝 H₀，所建线性回归方程有高度统计学意义。\n3. 拟合优度与预测：决定系数 R² = 252.00 / 360.00 = {{5}}，表明空腹胰岛素总变异的 {{6}}% 可由腰围的线性变化解释；当某男性腰围为 90 cm 时，预测其平均空腹胰岛素水平 Ŷ = {{7}} mIU/L（保留 2 位小数）。",
        blanks: [
          { label: "截距 a", answer: "-16.4000", accept: ["-16.4000", "-16.40000", "-16.4", "-16.40"] },
          { label: "斜率 b", answer: "0.3416", accept: ["0.3416", "0.34157", "0.342", "0.34"] },
          { label: "模型 F 值", answer: "46.67", accept: ["46.67"] },
          { label: "模型 P 值", answer: "<0.0001", accept: ["<0.0001", "<.0001", "< 0.0001"] },
          { label: "斜率 t 值", answer: "6.83", accept: ["6.83"] },
          { label: "决定系数 R²", answer: "0.7000", accept: ["0.7000", "0.70", "0.7"] },
          { label: "解释变异百分比", answer: "70", accept: ["70", "70.0", "70.00"] },
          { label: "X=90预测值", answer: "14.34", accept: ["14.34", "14.344", "14.3"] }
        ],
        fullAnswer: "1. 回归方程：截距 a = -16.4000，斜率 b = 0.34157（≈ 0.3416），故 Ŷ = -16.4000 + 0.3416X。腰围每增加 1 cm，空腹胰岛素平均增加 0.3416 mIU/L。\n2. 假设检验：ANOVA 表 F = 252.00 / 5.40 = 46.67（ν₁ = 1, ν₂ = 20），P < 0.0001；斜率 t = 0.34157 / 0.05000 = 6.83（t² = 46.67 = F），P < 0.0001。按 α = 0.05 拒绝 H₀，腰围与空腹胰岛素存在显著正线性回归关系。\n3. 拟合优度与预测：R² = 252.00 / 360.00 = 0.7000，说明腰围线性回归可解释空腹胰岛素总变异的 70.0%。当 X = 90 cm 时，Ŷ = -16.4000 + 0.3416 × 90 = 14.34 mIU/L。",
        analysis: "【一句话秒懂】这题考“一元线性回归 PROC REG 四件套读图”：拿系数写方程、看 F/t 验显著、读 R² 看解释度、代入 X 做预测！\n【手把手拆解】第1步：看最下方 Parameter Estimates 表的 Estimate 列，Intercept = -16.40000（截距 a），Waist = 0.34157（斜率 b），立刻写出方程 Ŷ = -16.4000 + 0.3416×Waist。第2步：看上方 ANOVA 表（F = 46.67, DF = 1 和 20, P < 0.0001）和下方 Waist 行（t = 6.83, P < 0.0001，注意 6.83² ≈ 46.67），说明回归方程有高度统计学意义。第3步：看中间 R-Square = 0.7000（腰围可解释空腹胰岛素总变异的 70.0%），再把 Waist = 90 代入方程算出 Ŷ = -16.4000 + 0.3416×90 = 14.34 mIU/L。\n【避坑提醒】① 解释斜率 b = 0.3416 时，一定要带“平均”二字（腰围每增 1 cm，胰岛素“平均”增加 0.3416 mIU/L），不能说“必然增加”；② 一元回归中整体 F 检验与斜率 t 检验严格等价（F = t²），且预测值只能在样本腰围实测范围内估算，严禁超范围外推。"
      }
    ]
  },

  // =========================================================================
  // 第十四章 统计表和统计图（13 题）
  // =========================================================================
  {
    id: 14,
    title: "第十四章 统计表和统计图",
    examTag: "考纲重点·统计表图",
    summary: "医学规范三线表编制原则与常见错误修正、九类常用医学统计图的适用资料类型与绘制规范（共 13 题）。",
    questions: [
      {
        id: "mock-ch14-q1",
        num: "判断 1",
        type: "judge",
        category: "判断题",
        tag: "三线表线条规范",
        stem: "医学论文中规范的三线表通常只包含顶线、标目线和底线三条横线，不允许出现竖线、斜线，但可以在必要时于合计行上方或分组标目下方加辅助短横线。",
        answer: true,
        analysis: "正确。标准三线表取消了所有竖线和斜线，主体由顶线、表头底线（标目线）和底线构成；当存在多级组合表头或合计行时，允许增加简洁的辅助短横线以明晰层次。"
      },
      {
        id: "mock-ch14-q2",
        num: "判断 2",
        type: "judge",
        category: "判断题",
        tag: "条图纵轴起点",
        stem: "绘制比较不同地区某传染病发病率的条图时，为了突出各地区之间的细微差别，纵轴刻度可以从 50/10 万开始截取而不必从 0 开始。",
        answer: false,
        analysis: "错误。条图通过直条的“长度（高度）”直观反映数量大小，纵轴刻度必须从 0 开始，绝不能截断或随意更改起点，否则会严重夸大各组间的相对差距，造成视觉误导。"
      },
      {
        id: "mock-ch14-q3",
        num: "判断 3",
        type: "judge",
        category: "判断题",
        tag: "半对数线图用途",
        stem: "半对数线图的纵轴采用对数尺度、横轴采用算术尺度，专门用于反映事物随时间变化的“相对变化速度”（增长率/下降率）。",
        answer: true,
        analysis: "正确。普通线图反映绝对变化量（斜率代表绝对增减速度）；半对数线图纵轴取对数，其直线斜率直接反映相对变化速度（发展速度/增长率），特别适合比较基数悬殊的两指标变化快慢。"
      },
      {
        id: "mock-ch14-q4",
        num: "判断 4",
        type: "judge",
        category: "判断题",
        tag: "表题与图题位置",
        stem: "在规范的医学统计报告和学术论文中，统计表的标题应写在表的上方，而统计图的标题应写在图的下方。",
        answer: true,
        analysis: "正确。这是医学统计学与学术期刊的通行规范——“表上题、图下题”：表号与表题置于表格正上方，图号与图题置于图形正下方。"
      },
      {
        id: "mock-ch14-q5",
        num: "单选 1",
        type: "mcq",
        category: "选择题",
        tag: "统计图选型·连续分布",
        stem: "欲直观展示 500 名健康成年女性血清铁蛋白（连续性定量变量）的频数分布形态及偏度，最恰当的统计图是（ ）。",
        options: [
          "A. 条图",
          "B. 圆图（饼图）",
          "C. 直方图",
          "D. 散点图"
        ],
        answer: "C",
        analysis: "直方图用相邻无间隙矩形的面积表示连续性定量变量的频数（或频率）分布，专门用于展示连续定量资料的分布形态（对称、偏态、峰度等，C）。条图用于离散分类资料的独立指标比较（A）；圆图用于构成比（B）；散点图用于双变量关系（D）。"
      },
      {
        id: "mock-ch14-q6",
        num: "单选 2",
        type: "mcq",
        category: "选择题",
        tag: "统计图选型·构成比比较",
        stem: "欲比较 2015 年、2020 年和 2025 年某市居民前五位死因的构成比变化情况，最直观恰当的统计图是（ ）。",
        options: [
          "A. 百分条图（或复式百分条图）",
          "B. 普通散点图",
          "C. 直方图",
          "D. 箱式图"
        ],
        answer: "A",
        analysis: "描述并比较多个时期或多组事物的内部构成比，最清晰的是将多条总长度为 100% 的百分条图并列排放（A），便于直观对比各年份不同死因占比的消长。单个构成比可用圆图，多组构成比比较百分条图优于多个圆图。"
      },
      {
        id: "mock-ch14-q7",
        num: "单选 3",
        type: "mcq",
        category: "选择题",
        tag: "统计图选型·箱式图",
        stem: "欲同时对比四组偏态分布肿瘤患者的住院费用（万元）的中位数、四分位数间距（P₂₅~P₇₅）以及极端高费用离群值，最合适的统计图是（ ）。",
        options: [
          "A. 复式条图",
          "B. 普通线图",
          "C. 箱式图（盒须图）",
          "D. 统计地图"
        ],
        answer: "C",
        analysis: "箱式图（Box plot）以箱体展示 P₂₅、中位数 M、P₇₅，以须线和散点标出正常范围及异常离群值，最适合多组偏态分布定量资料的集中趋势、离散程度与异常值对比（C）。"
      },
      {
        id: "mock-ch14-q8",
        num: "单选 4",
        type: "mcq",
        category: "选择题",
        tag: "统计表数字规范",
        stem: "关于统计表内数字填写规范的说法，下列错误的是（ ）。",
        options: [
          "A. 表内同一指标的数值小数位数应保持一致，且按小数点或个位对齐",
          "B. 表内某格实测数值为 0 时，应填“0”而不能留空",
          "C. 表内某格无数字（缺失）时，可用“—”或“…”表示，不应留白",
          "D. 表内数值后应逐一附上单位（如每格均写“%”或“mmol/L”）以防误读"
        ],
        answer: "D",
        analysis: "规范统计表中，计量单位应统一标注在表题或相应纵/横标目后的括号内（如“有效率（%）”“血糖（mmol/L）”），表内数据区一律只填纯数字，不得在每个数字后重复写单位（D 错误）。A、B、C 均为正确规范。"
      },
      {
        id: "mock-ch14-q9",
        num: "单选 5",
        type: "mcq",
        category: "选择题",
        tag: "条图与直方图区别",
        stem: "关于条图（Bar chart）与直方图（Histogram）的主要区别，下列说法正确的是（ ）。",
        options: [
          "A. 条图用矩形面积表示频数，直方图用直条高度表示大小",
          "B. 条图各直条之间有相等间隙，直方图各矩形紧密相连无间隙",
          "C. 条图适用于连续性定量资料，直方图适用于离散分类资料",
          "D. 直方图纵轴起点可以随意截断，条图纵轴必须从 0 开始"
        ],
        answer: "B",
        analysis: "条图用于相互独立的分类资料，直条等宽且彼此留有间隙，用直条高度（长度）反映数值大小；直方图用于连续定量资料的频数分布，各组段相连故矩形紧密相接无间隙，用矩形面积反映各组段频数（B 正确，A、C 颠倒，D 两者纵轴均不应截断）。"
      },
      {
        id: "mock-ch14-q10",
        num: "简答 1",
        type: "cloze",
        category: "简答题",
        tag: "简答题·统计表编制原则",
        stem: "请简述医学统计表编制的“重点突出、简单明了”原则及四大基本结构要素。",
        formula: "四大基本结构：标题、标目（横标目+纵标目）、线条（三线）、数字（+必要备注）",
        template: "1. 标题：简明扼要，概括时间、地点与主要内容，置于表的 {{0}} 方。\n2. 标目：分为横标目（位于表左侧，说明 {{1}}）和纵标目（位于表上方，说明 {{2}}），计量单位统一标在标目括号内。\n3. 线条：采用规范 {{3}} 表，不画竖线与斜线。\n4. 数字：一律用阿拉伯数字，同列小数位数一致、对齐；无数字用“—”，缺失用“…”表示，实测为零写“0”，不能留空；不写“同上”等文字。",
        blanks: [
          { label: "标题位置", answer: "上", accept: ["上", "正上", "上方"] },
          { label: "横标目含义", answer: "主语（研究对象）", accept: ["主语", "研究对象", "分组", "主语（研究对象）", "被说明事物"] },
          { label: "纵标目含义", answer: "谓语（统计指标）", accept: ["谓语", "统计指标", "观察指标", "谓语（统计指标）", "指标"] },
          { label: "表格线型", answer: "三线", accept: ["三线", "三线表"] }
        ],
        fullAnswer: "医学统计表遵循“重点突出、层次分明、简单明了、自明性强”原则，包含四大核心结构：\n1. 标题：概括时间、地点与核心内容，位于表正上方；\n2. 标目：横标目居左代表主语（分组/研究对象），纵标目居上代表谓语（统计指标），单位置于标目内，使表格自左向右读成完整句子；\n3. 线条：三线表（顶线、标目线、底线），无竖线与斜线；\n4. 数字：阿拉伯数字，同指标小数位数统一且对齐，实测 0 填“0”，无数据填“—”，缺失填“...”，表内不出现单位和“同上”；必要时在底线下方加表注。",
        analysis: "抓住“标题（上）+ 标目（左主上谓）+ 线条（三线无竖斜）+ 数字（对齐、不留空、无单位）”四模块，简答完整无死角。"
      },
      {
        id: "mock-ch14-q11",
        num: "简答 2",
        type: "cloze",
        category: "简答题",
        tag: "简答题·普通线图与半对数线图",
        stem: "请简述普通线图与半对数线图的适用场景与核心区别。",
        formula: "普通线图：算术纵轴 → 绝对变化量；半对数线图：对数纵轴 → 相对变化速度",
        template: "1. 共同点：两者横轴均为算术尺度（通常表示 {{0}} 等连续变量），用于描述动态变化趋势。\n2. 核心区别：普通线图纵轴为 {{1}} 尺度，反映指标随时间变化的 {{2}}（绝对增减量）；半对数线图纵轴为 {{3}} 尺度，反映指标的 {{4}}（相对增长率或下降速度），特别适合同时比较基数相差悬殊的两组动态数列。",
        blanks: [
          { label: "横轴常见变量", answer: "时间", accept: ["时间", "年份", "年龄"] },
          { label: "普通线图纵轴", answer: "算术", accept: ["算术", "等距", "普通"] },
          { label: "普通线图反映内容", answer: "绝对变化量", accept: ["绝对变化量", "绝对变化", "绝对数变化", "绝对增减速度"] },
          { label: "半对数线图纵轴", answer: "对数", accept: ["对数", "对数刻度"] },
          { label: "半对数线图反映内容", answer: "相对变化速度", accept: ["相对变化速度", "相对变化率", "发展速度", "相对速度", "增长率"] }
        ],
        fullAnswer: "1. 共同点：均用于描述连续性动态资料（如某指标随时间/年龄的变化趋势），横轴均为算术尺度。\n2. 区别：① 普通线图纵轴为算术尺度，线段斜率反映绝对变化速度（绝对增减量），适用于单指标或基数相近指标的趋势描述；② 半对数线图纵轴为对数尺度，线段斜率反映相对变化速度（发展速度/增长率），若两条折线平行说明两者相对增长率相同，特别适合比较基数悬殊（如发病率相差十倍以上）的两种疾病变化快慢。",
        analysis: "考场辨析关键词：“算术纵轴 → 绝对变化”、“对数纵轴 → 相对变化速度（平行即同速）”。"
      },
      {
        id: "mock-ch14-q12",
        num: "图表分析 1",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "三线表改错综合",
        stem: "某研究生在论文初稿中绘制了如下临床疗效统计表，存在多处严重不符合医学统计表规范的错误。请仔细审阅下表并指出核心错误及修改方案。",
        sasOutput: [
          "┌──────────┬────────┬────────┬────────┬────────┐",
          "│ 组别\\疗效 │ 显效例数 │ 有效例数 │ 无效例数 │ 有效率 │",
          "├──────────┼────────┼────────┼────────┼────────┤",
          "│  试验组  │   28   │   10   │   2    │ 95.0%  │",
          "├──────────┼────────┼────────┼────────┼────────┤",
          "│  对照组  │   18   │   12   │  10    │  75%   │",
          "├──────────┼────────┼────────┼────────┼────────┤",
          "│   合计   │   46   │   22   │  12    │ 85.00% │",
          "└──────────┴────────┴────────┴────────┴────────┘",
          "         表 1 两组临床疗效比较（2025年某院）"
        ].join("\n"),
        formula: "三线表查错五步法：① 标题位置；② 线条（竖线/斜线/多余横线）；③ 标目与合计；④ 单位位置；⑤ 小数位数统一",
        template: "1. 标题位置错误：表题“表 1 两组临床疗效比较”错放在了表的下方，应移至表的 {{0}}。\n2. 线条规范错误：表内存在多余的 {{1}}、表格内部横线以及左上角的 {{2}}，应改为仅保留顶线、标目线和底线的标准 {{3}}。\n3. 单位与数字规范错误：① 有效率列的百分号“%”不应写在每个单元格内，应统一移至纵标目写为“{{4}}”；② 有效率列小数位数不统一（95.0%、75%、85.00%），应统一保留相同小数位数（如均保留 1 位小数：95.0、75.0、85.0）。\n4. 信息完整性补充：建议增加各组“{{5}}（n）”列，使读者能直接核对总例数（每组 40 例，共 80 例）与有效率计算。",
        blanks: [
          { label: "正确标题位置", answer: "正上方", accept: ["正上方", "上方", "上面"] },
          { label: "多余线条 1", answer: "竖线", accept: ["竖线", "纵线", "边框竖线"] },
          { label: "多余线条 2", answer: "斜线", accept: ["斜线", "表头斜线"] },
          { label: "规范表型", answer: "三线表", accept: ["三线表", "三线"] },
          { label: "规范纵标目", answer: "有效率（%）", accept: ["有效率（%）", "有效率(%)", "有效率/%"] },
          { label: "建议补充列", answer: "例数", accept: ["例数", "总例数", "样本量", "观察例数"] }
        ],
        fullAnswer: "该表存在以下 5 处主要错误及修改方案：\n1. 标题位置错：表题置于表下，应移至表正上方；\n2. 线条不规范：含边框竖线、内部竖线、多余横线及左上角斜线，应全部删除，仅保留顶线、标目线、底线（三线表）；\n3. 单位位置错：数字区逐格写“%”，应将“%”统一移入纵标目“有效率（%）”；\n4. 小数位数不统一：有效率分别为 95.0、75、85.00，应统一保留 1 位小数（95.0、75.0、85.0）并按小数点对齐；\n5. 标目可优化：应补充各组“总例数（n）”列（40、40、80），并明确表内“有效率”实际为“总有效率（显效+有效）”，可在表底加注说明统计检验结果（χ²、P 值）。",
        analysis: "【一句话秒懂】这题考医学论文规范“三线表找茬”：把表格想象成一份体检单，按“标题→线条→单位→小数位→信息完整性”五步逐项排雷，一个错都跑不掉！\n【手把手拆解】第1步：先看表外——“表 1 …”竟然跑到了表格最下面，违背“表上题、图下题”，必须移到表正上方。第2步：再看线条——满屏竖线、多余横线，左上角还有斜线，全部删光，只留顶线、标目线、底线做成标准三线表。第3步：细看数字区——每格都重复写了“%”（应统一提炼到纵标目“有效率（%）”），而且小数位数乱七八糟（95.0%、75%、85.00%，应统一保留 1 位小数并小数点对齐），最后补充“总例数（n）”列方便读者验算。\n【避坑提醒】① 考场最容易漏掉“小数位数不统一”和“缺少总例数列”这两处细节，改错题按点给分，少写一条就少拿分；② 记住顺口溜“表上题图下题，三线无竖斜，单位进标目，数字纯且齐”。"
      },
      {
        id: "mock-ch14-q13",
        num: "图表分析 2",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "统计图精准选型综合",
        stem: "医学研究中针对不同资料类型和展示目的，必须精准匹配对应的统计图。请为以下 6 个具体医学研究场景选择最恰当的统计图名称。",
        formula: "独立比较→条图；构成比→圆图/百分条图；连续频数→直方图；绝对动态→普通线图；相对速度→半对数线图；双变量关系→散点图；地理分布→统计地图",
        template: "1. 比较甲、乙、丙、丁 4 所三甲医院 2025 年院内感染发生率的高低 → {{0}}；\n2. 展示某市 2010~2025 年肺癌与罕见病白血病死亡率（基数相差 20 倍）的相对下降速度对比 → {{1}}；\n3. 展示 800 名新生儿出生体重（g）的频数分布特征 → {{2}}；\n4. 探索 60 名糖尿病患者糖化血红蛋白（HbA1c）与视网膜微血管评分之间的数量变化关系 → {{3}}；\n5. 展示全国 31 个省市 2025 年登革热发病率的空间地域分布 → {{4}}；\n6. 展示某医院 2025 年住院患者总费用中药品费、检查费、手术费、护理费、其他费所占百分比 → {{5}}。",
        blanks: [
          { label: "场景 1 统计图", answer: "条图", accept: ["条图", "直条图", "柱状图", "单式条图"] },
          { label: "场景 2 统计图", answer: "半对数线图", accept: ["半对数线图", "半对数图"] },
          { label: "场景 3 统计图", answer: "直方图", accept: ["直方图", "频数分布直方图"] },
          { label: "场景 4 统计图", answer: "散点图", accept: ["散点图"] },
          { label: "场景 5 统计图", answer: "统计地图", accept: ["统计地图", "地图"] },
          { label: "场景 6 统计图", answer: "圆图", accept: ["圆图", "饼图", "百分条图", "构成图"] }
        ],
        fullAnswer: "1. 4 所医院感染率（相互独立的分类指标比较）→ 条图（直条图）；\n2. 基数相差 20 倍的两病死亡率相对下降速度对比 → 半对数线图；\n3. 800 名新生儿出生体重（连续定量资料频数分布）→ 直方图；\n4. HbA1c 与视网膜评分（双连续变量关联趋势）→ 散点图；\n5. 全国 31 省市发病率地域分布 → 统计地图；\n6. 住院总费用内部各项占比（单组构成比）→ 圆图（饼图）或百分条图。",
        analysis: "【一句话秒懂】这题考“看资料类型挑统计图”的精准配对：不用死背长段文字，抓准每个场景的 1 个核心关键词就能秒选唯一正确的图！\n【手把手拆解】第1步：先分资料大类——是独立分类比较、内部占比、连续分布、动态变化、双变量关系还是地理空间？第2步：逐题对号入座：① 4 所医院感染率（相互独立比高低）→ 条图；② 基数差 20 倍的两病相对下降速度（相对速度/基数悬殊）→ 半对数线图；③ 800 名新生儿体重频数分布（连续变量分布）→ 直方图；④ HbA1c 与视网膜评分（双连续变量关系）→ 散点图；⑤ 全国 31 省市分布（地域空间）→ 统计地图；⑥ 住院总费用各项占比（单组构成比）→ 圆图或百分条图。第3步：检查有没有把条图和直方图、普通线图和半对数线图写反。\n【避坑提醒】① 期末最爱考的两组易混图：看到“相对变化速度 / 基数相差悬殊”必选半对数线图（不是普通线图）；看到“连续定量频数分布”必选直方图（不是条图）；② 单组构成比可用圆图，但如果题目改成“比较 3 个年份的构成比”，百分条图更优于圆图。"
      }
    ]
  }
);
