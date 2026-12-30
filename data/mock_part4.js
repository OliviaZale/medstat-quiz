window.MOCK_CHAPTERS = window.MOCK_CHAPTERS || [];
window.MOCK_CHAPTERS.push(
  {
    id: 17,
    title: "第十七章 多重线性回归与相关分析",
    examTag: "考纲重点·高级SAS读图",
    summary: "对应考纲 PPT 高级统计方法：多重线性回归（原第16章）。涵盖多重线性回归假设检验、决定系数与校正决定系数、标准化偏回归系数、多重共线性（VIF）诊断、逐步回归自变量筛选及偏相关分析的 SAS 读图实战（共14题）。",
    questions: [
      {
        id: "m17-1",
        category: "判断题",
        type: "judge",
        stem: "在多重线性回归分析中，每增加一个自变量进入模型，决定系数 R² 只会增大或保持不变，因此比较不同自变量个数的回归模型拟合优度时，应采用校正决定系数（Adj R-Sq）。",
        answer: true,
        analysis: "正确。R² = SSR / SST，增加任何自变量（哪怕是与应变量无关的随机噪声变量）都不会使残差平方和 SSE 增大，故 R² 单调不减。校正决定系数 R²_adj = 1 − (1 − R²)(n − 1)/(n − p − 1) 对自变量个数 p 进行了自由度惩罚，更适合比较含不同自变量个数的模型优劣。"
      },
      {
        id: "m17-2",
        category: "判断题",
        type: "judge",
        stem: "多重线性回归方程中，某自变量的偏回归系数 bⱼ 绝对值越大，说明该自变量对应变量 Y 的相对贡献越大。",
        answer: false,
        analysis: "错误。偏回归系数 bⱼ 带有自变量和应变量的量纲（单位），受测量单位影响极大（例如身高用米还是厘米表示，其 bⱼ 相差 100 倍），不能直接比较大小。要比较各连续自变量对 Y 相对贡献的大小，必须消除量纲后比较标准化偏回归系数（Standardized Estimate）|b'ⱼ| 的大小。"
      },
      {
        id: "m17-3",
        category: "判断题",
        type: "judge",
        stem: "方差膨胀因子（VIF）用于诊断自变量间的多重共线性，一般认为某自变量的 VIF ≥ 10（或容忍度 Tolerance ≤ 0.1）时提示存在较严重的多重共线性。",
        answer: true,
        analysis: "正确。VIFⱼ = 1 / (1 − Rⱼ²) = 1 / Toleranceⱼ，其中 Rⱼ² 是将第 j 个自变量对其他所有自变量作回归所得的决定系数。VIF 越大说明共线性越严重，通常以 VIF ≥ 10（严格标准为 VIF ≥ 5）作为存在严重多重共线性的警戒线。"
      },
      {
        id: "m17-4",
        category: "判断题",
        type: "judge",
        stem: "在多重线性回归中，只要回归方程整体的方差分析 F 检验有统计学意义（P < 0.05），就说明方程中每一个自变量的偏回归系数 t 检验也必然有统计学意义。",
        answer: false,
        analysis: "错误。整体 F 检验的无效假设是 H₀: β₁ = β₂ = ... = βₚ = 0，拒绝 H₀ 仅说明“至少有一个自变量的总体偏回归系数不为 0”，并不意味着所有自变量均有统计学意义；完全可能出现整体 F 检验显著但部分自变量 t 检验 P > 0.05 的情况。"
      },
      {
        id: "m17-5",
        category: "选择题",
        type: "mcq",
        stem: "下列关于多重线性回归应用条件（LINE 条件）的叙述，不正确的是（ ）。",
        options: [
          "A. 应变量 Y 与各自变量 X 之间存在线性关系（Linearity）",
          "B. 残差项 e 相互独立（Independence）",
          "C. 给定 X 的条件下，应变量 Y（或残差）服从正态分布（Normality）",
          "D. 所有自变量 X 必须严格服从正态分布且相互完全独立（Equal variance）"
        ],
        answer: "D",
        analysis: "多重线性回归的 LINE 条件是指：Linearity（线性）、Independence（各观察值/残差相互独立）、Normality（残差正态性）、Equal variance（残差方差齐性）。它并不要求自变量 X 服从正态分布（X 可以是二分类变量、哑变量或偏态连续变量），也不要求自变量间绝对零相关（只要无严重多重共线性即可），故选 D。"
      },
      {
        id: "m17-6",
        category: "选择题",
        type: "mcq",
        stem: "某多重线性回归分析样本量 n = 50，纳入自变量个数 p = 4，测得决定系数 R² = 0.6400，则其复相关系数 R 与校正决定系数 R²_adj 分别为（ ）。",
        options: [
          "A. R = 0.8000，R²_adj = 0.6080",
          "B. R = 0.6400，R²_adj = 0.6080",
          "C. R = 0.8000，R²_adj = 0.6400",
          "D. R = 0.4096，R²_adj = 0.5920"
        ],
        answer: "A",
        analysis: "复相关系数 R = √R² = √0.6400 = 0.8000（复相关系数恒非负，取值 0~1）。校正决定系数 R²_adj = 1 − (1 − R²)(n − 1)/(n − p − 1) = 1 − 0.36 × 49 / 45 = 1 − 0.392 = 0.6080，故选 A。"
      },
      {
        id: "m17-7",
        category: "选择题",
        type: "mcq",
        stem: "在 SAS PROC REG 过程进行自变量筛选时，关于逐步回归法（SELECTION=STEPWISE）的说法，正确的是（ ）。",
        options: [
          "A. 一旦某自变量被引入方程，在后续步骤中将永远不会被剔除",
          "B. 从包含全部自变量的模型出发，每步仅剔除一个变量而不重新引入",
          "C. 每引入一个新自变量后，都会对已入选方程的所有自变量重新检验，将变得无统计学意义的变量剔除",
          "D. 逐步回归法一定能找到全局 R² 最大的所有子集最优模型"
        ],
        answer: "C",
        analysis: "逐步回归（Stepwise）结合了前进法（Forward）与后退法（Backward）的思想：每引入一个贡献最大且满足 SLENTRY 标准的变量后，立即对模型中所有已入选变量进行检验，若因新变量加入导致某旧变量不再满足 SLSTAY 标准，则将其剔除，直至既无新变量可入又无旧变量可出。A 是前进法特点，B 是后退法特点，D 是全子集回归的特点，故选 C。"
      },
      {
        id: "m17-8",
        category: "选择题",
        type: "mcq",
        stem: "在建立多重线性回归模型时，若需将无序 4 分类变量“血型（A、B、AB、O 型）”作为自变量纳入分析，正确的处理方式是（ ）。",
        options: [
          "A. 直接赋值 1、2、3、4 作为一个连续变量放入方程",
          "B. 设置 4 个（0/1）哑变量全部同时放入含截距项的方程",
          "C. 任选 1 个血型作为参照组，设置 3 个（0/1）哑变量放入方程",
          "D. 多重线性回归不能纳入无序分类自变量，只能剔除"
        ],
        answer: "C",
        analysis: "无序 k 分类自变量不能直接赋值为 1, 2, ..., k 当作等距连续变量处理，而应以其中 1 类为参照组，设立 k − 1 个哑变量（虚拟变量）。血型为 4 分类，故应设置 4 − 1 = 3 个哑变量纳入含截距项的回归方程；若同时放入 4 个哑变量会导致完全多重共线性（哑变量陷阱），故选 C。"
      },
      {
        id: "m17-9",
        category: "选择题",
        type: "mcq",
        stem: "在研究 80 名儿童肺活量（Y）与体重（X₁）的线性相关关系时，怀疑年龄（X₂）和身高（X₃）存在混杂，欲在控制年龄与身高后考察体重与肺活量的净线性相关，应在 SAS PROC CORR 中使用的语句及偏相关检验自由度为（ ）。",
        options: [
          "A. BY Age Height；ν = 78",
          "B. PARTIAL Age Height；ν = 76",
          "C. VAR Age Height；ν = 77",
          "D. WITH Age Height；ν = 76"
        ],
        answer: "B",
        analysis: "在 SAS PROC CORR 过程中，使用 PARTIAL 语句指定需要控制的混杂变量（如 PARTIAL Age Height;）。控制 k 个变量时，偏相关系数 t 检验的自由度为 ν = n − 2 − k = 80 − 2 − 2 = 76，故选 B。"
      },
      {
        id: "m17-10",
        category: "简答题",
        type: "cloze",
        stem: "简述多重线性回归中“偏回归系数”与“标准化偏回归系数”的统计学含义区别及各自用途。",
        formula: "标准化偏回归系数：b'ⱼ = bⱼ × (S_{Xⱼ} / S_Y)",
        template: "① 偏回归系数 bⱼ 表示在控制方程中{{0}}不变的条件下，自变量 Xⱼ 每改变一个单位时，应变量 Y 的平均改变量，受各变量{{1}}的影响，主要用于建立实际预测方程；② 标准化偏回归系数 b'ⱼ 是对自变量与应变量均作标准化（均数为 0、标准差为 1）后得到的回归系数，消除了{{2}}的影响，主要用于比较各连续自变量对应变量 Y 的{{3}}大小。",
        blanks: [
          { answer: "其他自变量", accept: ["其他自变量", "其余自变量", "其他因素", "其他变量"] },
          { answer: "量纲", accept: ["量纲", "单位", "测量单位", "量纲（单位）"] },
          { answer: "量纲", accept: ["量纲", "单位", "测量单位", "量纲和变异度"] },
          { answer: "相对贡献", accept: ["相对贡献", "相对重要性", "影响大小", "相对作用"] }
        ],
        fullAnswer: "1. 偏回归系数（bⱼ）：含义为当模型中其他自变量保持不变时，Xⱼ 每增加 1 个测量单位引起 Y 的平均改变量。由于带有原始变量的量纲（单位），不能直接用 |bⱼ| 比较不同自变量的重要性，其主要用途是构建实际临床预测方程并解释单位变化效应。\n2. 标准化偏回归系数（b'ⱼ = bⱼ·S_{Xⱼ}/S_Y）：含义为其他自变量不变时，Xⱼ 每增加 1 个标准差引起 Y 平均改变 b'ⱼ 个标准差。因消除了量纲与数量级差异，其主要用途是在同一模型内直接通过 |b'ⱼ| 的大小比较各连续自变量对 Y 相对贡献（重要性）的大小。",
        analysis: "核心考点：偏回归系数用于“实际预测与单位效应解释”，标准化偏回归系数用于“消除量纲后比较相对贡献大小”。"
      },
      {
        id: "m17-11",
        category: "简答题",
        type: "cloze",
        stem: "简述多重共线性的含义、常用诊断指标及其主要危害与处理措施。",
        formula: "VIFⱼ = 1 / (1 − Rⱼ²) = 1 / Toleranceⱼ",
        template: "多重共线性是指回归模型中两个或多个{{0}}之间存在较强的线性相关关系。常用诊断指标为方差膨胀因子（VIF）与{{1}}（Tolerance = 1/VIF），一般当 VIF ≥ {{2}} 时提示存在严重共线性。其危害在于会导致偏回归系数估计值的标准误急剧增大、系数符号反常、检验效能下降；常用处理方法包括：剔除冗余变量、增大样本量、采用{{3}}回归或主成分回归等。",
        blanks: [
          { answer: "自变量", accept: ["自变量", "解释变量", "预测变量"] },
          { answer: "容忍度", accept: ["容忍度", "容差", "Tolerance"] },
          { answer: "10", accept: ["10", "10.0", "5或10"] },
          { answer: "岭", accept: ["岭", "岭回归", "LASSO", "逐步"] }
        ],
        fullAnswer: "1. 含义：模型中两个或多个自变量之间存在高度线性相关关系，导致设计矩阵 X'X 接近奇异。\n2. 诊断指标：方差膨胀因子 VIF = 1/(1 − Rⱼ²) 和容忍度 Tolerance = 1/VIF；一般认为 VIF ≥ 10（或 Tolerance ≤ 0.1）提示存在严重多重共线性。\n3. 主要危害：偏回归系数方差（标准误）显著膨胀，估计值极不稳定，甚至出现偏回归系数符号与专业知识相反、整体 F 检验显著而单个变量 t 检验均不显著的矛盾现象。\n4. 处理措施：依据专业知识剔除冗余共线变量、合并相关指标、增大样本量、采用逐步回归，或改用岭回归（Ridge）、LASSO 回归、主成分回归（PCR）等有偏估计方法。",
        analysis: "多重共线性是 SAS 读图必考知识点，务必牢记 VIF 与 Tolerance 互为倒数关系以及 VIF ≥ 10 的判断界值。"
      },
      {
        id: "m17-12",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·PROC REG 全模型】某研究收集了 120 例 2 型糖尿病患者资料，以估算肾小球滤过率 eGFR（mL/min/1.73m²）为应变量 Y，纳入年龄 Age（岁）、病程 Duration（年）、糖化血红蛋白 HbA1c（%）和收缩压 SBP（mmHg）进行多重线性回归分析，SAS PROC REG 输出如下。请根据输出完成模型检验、相对贡献排序与共线性诊断。",
        sasOutput: "                              The REG Procedure\n                                Model: MODEL1\n                          Dependent Variable: eGFR\n\n                            Analysis of Variance\n\n                                   Sum of           Mean\nSource                  DF        Squares         Square    F Value    Pr > F\n\nModel                    4       18420.56     4605.14000      36.37    <.0001\nError                  115       14560.44      126.61252\nCorrected Total        119       32981.00\n\n             Root MSE             11.25222    R-Square     0.5585\n             Dependent Mean       78.42000    Adj R-Sq     0.5432\n             Coeff Var            14.34866\n\n                             Parameter Estimates\n\n                  Parameter     Standard                        Standardized     Variance\nVariable    DF     Estimate        Error   t Value   Pr > |t|       Estimate    Inflation\n\nIntercept    1    142.85000     12.42170     11.50     <.0001              0            0\nAge          1     -0.68400      0.14250     -4.80     <.0001       -0.34120      1.48200\nDuration     1     -1.42500      0.38100     -3.74     0.0003       -0.26850      1.85600\nHbA1c        1     -4.86200      0.89200     -5.45     <.0001       -0.41280      1.62400\nSBP          1     -0.11200      0.09850     -1.14     0.2579       -0.07940      1.31500",
        formula: "F = MS_Model / MS_Error；R² = SS_Model / SS_Total；Adj R² = 1 − (1−R²)(n−1)/(n−p−1)；比较相对贡献看 |Standardized Estimate|；共线性看 VIF (<10)",
        template: "1. 整体回归方程方差分析 F = {{0}}（P < 0.0001），说明所建回归方程整体有统计学意义；模型可解释 eGFR 总变异的 {{1}}%（按 R-Square 计），校正决定系数 Adj R-Sq = 0.5432。\n2. 在 α = 0.05 水准下，对 eGFR 有统计学意义的影响因素有 Age、Duration 和 HbA1c，无统计学意义的变量为 {{2}}（t = −1.14，P = 0.2579）。\n3. 根据标准化偏回归系数（Standardized Estimate）绝对值大小，对 eGFR 相对贡献最大的自变量是 {{3}}（|b'| = 0.4128）。\n4. 各自变量的方差膨胀因子 VIF 介于 1.315～1.856 之间（均远小于 10），提示自变量间{{4}}严重多重共线性。",
        blanks: [
          { answer: "36.37", accept: ["36.37", "36.4"] },
          { answer: "55.85", accept: ["55.85", "55.85%", "55.9"] },
          { answer: "SBP", accept: ["SBP", "收缩压", "收缩压SBP"] },
          { answer: "HbA1c", accept: ["HbA1c", "糖化血红蛋白", "糖化血红蛋白HbA1c"] },
          { answer: "不存在", accept: ["不存在", "无", "没有"] }
        ],
        fullAnswer: "1. 模型整体检验与拟合优度：ANOVA 表中 F = 4605.14000 / 126.61252 = 36.37（ν₁=4, ν₂=115），P < 0.0001，回归方程整体有统计学意义。R² = 18420.56 / 32981.00 = 0.5585，说明 4 个自变量共可解释 eGFR 总变异的 55.85%；Adj R-Sq = 0.5432。\n2. 偏回归系数检验：Age（b = −0.6840, t = −4.80, P < 0.0001）、Duration（b = −1.4250, t = −3.74, P = 0.0003）、HbA1c（b = −4.8620, t = −5.45, P < 0.0001）均有统计学意义，均与 eGFR 呈显著负相关；SBP（b = −0.1120, t = −1.14, P = 0.2579 > 0.05）无统计学意义。\n3. 相对贡献排序：按 |Standardized Estimate| 排序为 HbA1c（0.4128）> Age（0.3412）> Duration（0.2685）> SBP（0.0794），故 HbA1c 对 eGFR 的相对贡献最大。\n4. 共线性诊断：4 个自变量的 VIF 介于 1.315～1.856，均远小于 10，提示不存在严重多重共线性。",
        analysis: "【一句话秒懂】这题考“多重线性回归 PROC REG 全模型”五步读图：先看整体行不行，再看谁显著、谁贡献最大，最后查有没有多重共线性！\n【手把手拆解】第1步：看上方 ANOVA 表，Model 行 F = 36.37、P < 0.0001（整体方程显著），中间 R-Square = 0.5585（4 个变量共解释 eGFR 总变异的 55.85%，Adj R-Sq = 0.5432）。第2步：看下方 Parameter Estimates 表的 Pr > |t| 列：Age、Duration、HbA1c 均 P < 0.05（有效影响因素），只有 SBP 的 P = 0.2579 > 0.05（无统计学意义）。第3步：比谁贡献大看倒数第二列 Standardized Estimate 绝对值，HbA1c 最大（|-0.41280| = 0.4128）；查共线性看最后一列 Variance Inflation（VIF），4 个变量都在 1.315~1.856 之间，远小于 10，无严重多重共线性。\n【避坑提醒】① 千万别拿 Parameter Estimate（普通偏回归系数 b）比自变量重要性！因为各变量单位不同，必须看 Standardized Estimate（标准化偏回归系数）的绝对值；② 牢记共线性红线 VIF ≥ 10（严格标准 ≥ 5），本题全 < 2，放心写“不存在严重多重共线性”。"
      },
      {
        id: "m17-13",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·逐步回归 Stepwise】某研究对 150 例高血压患者颈动脉内膜中层厚度 CIMT（Y）进行逐步回归分析（SLE = 0.05，SLS = 0.05），候选自变量包括年龄 Age、收缩压 SBP、体质指数 BMI、腰围 Waist、低密度脂蛋白 LDL。SAS 输出的 Summary of Stepwise Selection 表如下，请准确判读筛选过程与最终模型。",
        sasOutput: "                              The REG Procedure\n                                Model: MODEL1\n                          Dependent Variable: CIMT\n\n                        Summary of Stepwise Selection\n\n       Variable   Variable   Number     Partial       Model\nStep   Entered    Removed    Vars In    R-Square    R-Square     C(p)    F Value    Pr > F\n\n   1   BMI                       1      0.2240      0.2240   111.24      42.72    <.0001\n   2   SBP                       2      0.1740      0.3980    55.86      42.49    <.0001\n   3   Age                       3      0.1140      0.5120    20.12      34.11    <.0001\n   4   Waist                     4      0.0440      0.5560     7.45      14.37    0.0002\n   5              BMI            3      0.0042      0.5518     6.82       1.37    0.2437",
        formula: "逐步回归每步检验：进入条件 P ≤ SLE(0.05)，剔除条件 P > SLS(0.05)；Model R-Square 为当前模型累计决定系数",
        template: "1. 经过 5 步逐步筛选后，最终留在方程中的自变量共有 {{0}} 个，分别是 SBP、Age 和 {{1}}（LDL 从未进入，BMI 在第 5 步被剔除）。\n2. 最终最优模型的决定系数 Model R-Square = {{2}}（可解释 CIMT 总变异的 55.18%）。\n3. 第 1 步最先入选的 BMI 在第 5 步因 P = {{3}}（> 0.05）被剔除，最可能的统计学原因是第 4 步引入了与其存在较强共线性的变量 {{4}}，使 BMI 的偏回归贡献不再显著。",
        blanks: [
          { answer: "3", accept: ["3", "三", "3个"] },
          { answer: "Waist", accept: ["Waist", "腰围", "腰围Waist"] },
          { answer: "0.5518", accept: ["0.5518", "55.18%"] },
          { answer: "0.2437", accept: ["0.2437"] },
          { answer: "Waist", accept: ["Waist", "腰围", "腰围Waist"] }
        ],
        fullAnswer: "1. 最终入选变量：共 3 个（Number Vars In = 3），为 SBP、Age、Waist。第 1~4 步依次引入 BMI、SBP、Age、Waist，第 5 步将 BMI 剔除（Removed 列），LDL 始终未达引入标准。\n2. 最终模型拟合度：第 5 步对应的 Model R-Square = 0.5518（相比第 4 步的 0.5560 仅下降 0.0042，且 Mallows' C(p) 由 7.45 降至更优的 6.82）。\n3. BMI 被剔除的原因：BMI（体质指数）与第 4 步新引入的 Waist（腰围）均反映肥胖程度，二者高度相关（存在共线性）；引入 Waist 后，BMI 的净解释力（Partial R-Square 仅 0.0042，F = 1.37，P = 0.2437 > 0.05）丧失统计学意义，从而被逐步回归自动剔除。",
        analysis: "【一句话秒懂】这题考“逐步回归（Stepwise）筛选汇总表”读图：逐行盯紧谁进门（Entered）、谁被踢出门（Removed），最后一行剩下的才是最终模型！\n【手把手拆解】第1步：从 Step 1 顺着往下看：第 1~4 步依次引入 BMI、SBP、Age、Waist（Number Vars In 从 1 涨到 4），但第 5 步 Variable Removed 列赫然出现 BMI（F = 1.37, P = 0.2437 > 0.05 被踢出），所以最终留下的只有 3 个变量：SBP、Age、Waist（LDL 压根没进过门）。第2步：看最后一行（Step 5）的 Model R-Square = 0.5518，这就是最终模型的累计决定系数（解释 55.18% 变异），同时 C(p) 降到更优的 6.82。第3步：解释 BMI 为何被踢——第 4 步新进了高度相关的 Waist（腰围），两者存在共线性，导致 BMI 自己的净贡献（Partial R-Square 仅 0.0042）不再显著。\n【避坑提醒】① 考场最大陷阱：只看 Variable Entered 列以为最终有 4 个变量，完全漏看了第 5 行 Variable Removed 列把 BMI 踢出去了！② 最终模型的 R² 必须抄最后一步的 0.5518，别误抄成第 4 步更大的 0.5560。"
      },
      {
        id: "m17-14",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·PROC CORR 偏相关】某校医室测量了 90 名 10~16 岁青少年的年龄 Age、身高 Height、体重 Weight、胸围 Chest 和肺活量 VC。先做简单 Pearson 相关分析，再用 PARTIAL 语句控制 Age 与 Height 做偏相关分析，SAS 输出如下。请结合两组输出判断各变量与肺活量的真实线性相关关系。",
        sasOutput: "                              The CORR Procedure\n\n             Pearson Correlation Coefficients, N = 90\n                    Prob > |r| under H0: Rho=0\n\n                                  Weight         Chest            VC\n\n             Weight              1.00000       0.78400       0.64200\n                                                <.0001        <.0001\n\n             Chest               0.78400       1.00000       0.71800\n                                  <.0001                      <.0001\n\n             VC                  0.64200       0.71800       1.00000\n                                  <.0001        <.0001\n\n------------------------------------------------------------------------\n             2  Partial Variables:  Age  Height\n\n         Pearson Partial Correlation Coefficients, N = 90\n                    Prob > |r| under H0: Partial Rho=0\n\n                                  Weight         Chest            VC\n\n             Weight              1.00000       0.51200       0.12800\n                                                <.0001        0.2335\n\n             Chest               0.51200       1.00000       0.41500\n                                  <.0001                      <.0001\n\n             VC                  0.12800       0.41500       1.00000\n                                  0.2335        <.0001",
        formula: "二阶偏相关系数检验自由度 ν = n − 2 − k（k 为控制变量个数）；t = r_p × √[ν / (1 − r_p²)]",
        template: "1. 未控制混杂因素时，体重（Weight）与肺活量（VC）的简单 Pearson 相关系数 r = {{0}}（P < 0.0001），呈现中高度正相关。\n2. 用 PARTIAL 语句控制 Age 和 Height（k = 2）后，偏相关检验的自由度 ν = {{1}}；此时体重与肺活量的偏相关系数骤降至 {{2}}（P = 0.2335 > 0.05），说明二者之间原本的强正相关主要是由年龄与身高引起的{{3}}。\n3. 控制 Age 和 Height 后，胸围（Chest）与肺活量（VC）的偏相关系数为 {{4}}（P < 0.0001），提示胸围与肺活量仍存在显著的净正相关关系。",
        blanks: [
          { answer: "0.64200", accept: ["0.64200", "0.6420", "0.642"] },
          { answer: "86", accept: ["86", "86.0"] },
          { answer: "0.12800", accept: ["0.12800", "0.1280", "0.128"] },
          { answer: "混杂效应", accept: ["混杂效应", "假相关", "混杂", "混杂偏倚", "虚假相关"] },
          { answer: "0.41500", accept: ["0.41500", "0.4150", "0.415"] }
        ],
        fullAnswer: "1. 简单相关结果：Weight 与 VC 的简单相关系数 r = 0.64200（P < 0.0001），Chest 与 VC 的简单相关系数 r = 0.71800（P < 0.0001），均极显著。\n2. 偏相关自由度与体重效应：控制 Age 和 Height 共 k = 2 个变量，自由度 ν = n − 2 − k = 90 − 2 − 2 = 86。控制后 r(Weight, VC | Age, Height) = 0.12800（P = 0.2335 > 0.05），无统计学意义，说明简单相关中观察到的体重与肺活量正相关主要是受年龄和身高共同增长带来的混杂效应（假相关）影响。\n3. 胸围净效应：控制 Age 和 Height 后，r(Chest, VC | Age, Height) = 0.41500（P < 0.0001），仍有统计学意义，说明胸围与肺活量存在真实的独立净正相关。",
        analysis: "【一句话秒懂】这题考“PROC CORR 简单相关 vs 偏相关”对比读图：上下两张表一对照，谁是真相关、谁是混杂假相关立刻现出原形！\n【手把手拆解】第1步：看上半张简单 Pearson 相关表（N = 90），Weight 与 VC 的交叉格 r = 0.64200、P < 0.0001，看似高度正相关。第2步：看分隔线下方的 Partial Variables: Age Height（控制了 k = 2 个变量），先套偏相关自由度公式 ν = n - 2 - k = 90 - 2 - 2 = 86；再看偏相关矩阵，Weight 与 VC 的系数骤降到 0.12800、P = 0.2335（> 0.05 没意义了！），说明刚才的强相关全是年龄和身高带来的“混杂效应（假相关）”。第3步：同表查看 Chest 与 VC，控制后偏相关系数仍为 0.41500（P < 0.0001），说明胸围与肺活量存在真实独立的净正相关。\n【避坑提醒】① 偏相关自由度极易算错：普通相关是 n - 2，每多控制 1 个变量自由度就再减 1，即 ν = n - 2 - k，本题控制 2 个变量是 90 - 2 - 2 = 86，别错写成 88！② 读图时务必把上下两张表连起来对比解释“混杂效应”，不能孤立抄数。"
      }
    ]
  },
  {
    id: 18,
    title: "第十八章 Logistic 回归分析",
    examTag: "考纲重点·高级SAS读图",
    summary: "对应考纲 PPT 高级统计方法：Logistic 回归（原第17章）。涵盖二分类非条件 Logistic 回归、优势比 OR 及其 95% CI 解读、Hosmer-Lemeshow 拟合优度检验、有序多分类累积 Logistic 回归与平行线检验、1:1 配对条件 Logistic 回归的 SAS 读图实战（共14题）。",
    questions: [
      {
        id: "m18-1",
        category: "判断题",
        type: "judge",
        stem: "与多重线性回归相同，二分类 Logistic 回归也要求所有自变量必须服从正态分布且满足方差齐性。",
        answer: false,
        analysis: "错误。Logistic 回归对自变量的分布没有正态性和方差齐性要求，自变量既可以是连续变量（正态或偏态均可），也可以是二分类、有序分类或无序分类（哑变量）变量，这也是其应用比判别分析更广泛的重要原因。"
      },
      {
        id: "m18-2",
        category: "判断题",
        type: "judge",
        stem: "在二分类 Logistic 回归中，若某二分类暴露因素的偏回归系数 β < 0 且 Wald 检验 P < 0.05，则其优势比 OR = exp(β) < 1，提示该因素为结局事件的独立保护因素。",
        answer: true,
        analysis: "正确。因为 OR = exp(β)，当 β < 0 时 0 < OR < 1，且当 P < 0.05 时其 95% 置信区间上限也小于 1，表明暴露组的发病优势低于非暴露组，即该因素为独立保护因素。"
      },
      {
        id: "m18-3",
        category: "判断题",
        type: "judge",
        stem: "在评价 Logistic 回归模型的校准度时，Hosmer-Lemeshow 拟合优度检验的 P 值越小（例如 P < 0.05），说明模型的拟合效果越好。",
        answer: false,
        analysis: "错误。Hosmer-Lemeshow 检验的无效假设 H₀ 为“模型预测值与实际观测值吻合（拟合良好）”。若 P > 0.05，不拒绝 H₀，说明模型拟合效果尚可；若 P < 0.05，则拒绝 H₀，提示模型拟合不佳（预测概率与实际发生率存在显著偏差）。"
      },
      {
        id: "m18-4",
        category: "判断题",
        type: "judge",
        stem: "对于 1:1 配对病例对照研究资料，在 SAS 中可利用 PROC PHREG 过程配合 STRATA 语句指定配对编号，通过构造虚拟生存时间来实现条件 Logistic 回归分析。",
        answer: true,
        analysis: "正确。由于 1:1 或 1:M 匹配条件 Logistic 回归的似然函数与分层 Cox 比例风险回归的部分似然函数在数学形式上完全等价，在 SAS 中常用 PROC PHREG（令病例时间=1、对照时间=2，事件指示变量病例=1、对照=0，并以 STRATA pair_id; 分层）来拟合条件 Logistic 回归，其输出的 Hazard Ratio 即为条件 OR。"
      },
      {
        id: "m18-5",
        category: "选择题",
        type: "mcq",
        stem: "Logistic 回归模型估计偏回归系数 β 时，通常采用的参数估计方法是（ ）。",
        options: [
          "A. 普通最小二乘法（OLS）",
          "B. 极大似然估计法（MLE）",
          "C. 矩估计法",
          "D. 秩和估计法"
        ],
        answer: "B",
        analysis: "由于二分类应变量服从二项分布（不满足正态分布和方差齐性），不能用普通最小二乘法（OLS），而采用极大似然估计法（Maximum Likelihood Estimation, MLE），通过迭代算法求使对数似然函数达到最大值的参数估计值，故选 B。"
      },
      {
        id: "m18-6",
        category: "选择题",
        type: "mcq",
        stem: "某非条件 Logistic 回归分析得出吸烟史与某疾病的关联结果为 OR = 1.48，95% Wald CI 为（0.94，2.33），则下列判断正确的是（ ）。",
        options: [
          "A. 吸烟是该疾病的显著危险因素，Wald 检验 P < 0.05",
          "B. 吸烟是该疾病的显著保护因素，Wald 检验 P < 0.05",
          "C. 95% 置信区间包含 1，在 α = 0.05 水准下该关联无统计学意义（P > 0.05）",
          "D. 偏回归系数 β 一定小于 0"
        ],
        answer: "C",
        analysis: "OR 的无效值为 1（对应 β = 0）。当 OR 的 95% 置信区间跨越 1（本例下限 0.94 < 1 < 上限 2.33）时，等价于在 α = 0.05 双侧检验水准下不拒绝 H₀: β = 0（即 P > 0.05），尚不能认为吸烟与该疾病存在统计学关联。注意 OR = 1.48 > 1 说明点估计 β = ln(1.48) > 0，故 D 错，选 C。"
      },
      {
        id: "m18-7",
        category: "选择题",
        type: "mcq",
        stem: "拟合有序多分类累积 Logistic 回归模型（Proportional Odds Model）前，必须重点检视 SAS 输出中的哪一项检验以验证模型前提假设？（ ）",
        options: [
          "A. Hosmer and Lemeshow Goodness-of-Fit Test",
          "B. Score Test for the Proportional Odds Assumption（平行线检验）",
          "C. Levene's Test for Homogeneity of Variance",
          "D. Mauchly's Test of Sphericity"
        ],
        answer: "B",
        analysis: "有序多分类累积 Logistic 回归的核心前提是“比例优势假设（平行线假设）”，即各累积分割点对应方程的自变量斜率（β）相等。SAS 通过 Score Test for the Proportional Odds Assumption 进行检验，当 P > 0.05 时满足该前提假设，故选 B。"
      },
      {
        id: "m18-8",
        category: "选择题",
        type: "mcq",
        stem: "在某冠心病 Logistic 回归模型中，连续变量年龄（Age，单位：岁）的偏回归系数 β = 0.050，则年龄每增加 10 岁时，冠心病发病的优势比 OR 约为（ ）。",
        options: [
          "A. exp(0.050) ≈ 1.05",
          "B. 10 × 0.050 = 0.50",
          "C. exp(10 × 0.050) = exp(0.50) ≈ 1.65",
          "D. 10 × exp(0.050) ≈ 10.51"
        ],
        answer: "C",
        analysis: "对于连续自变量 X，每增加 Δ 个单位时的优势比公式为 OR(Δ) = exp(Δ × β)。本题 Δ = 10 岁，β = 0.050，故 OR = exp(10 × 0.050) = exp(0.50) ≈ 1.6487 ≈ 1.65，故选 C。"
      },
      {
        id: "m18-9",
        category: "选择题",
        type: "mcq",
        stem: "在 SAS PROC LOGISTIC 过程中，若二分类应变量 Disease 编码为 0=未患病、1=患病，默认情况下 SAS 对 Disease=0 建模。为了对“患病（Disease=1）”的概率建模，应使用的正确语法是（ ）。",
        options: [
          "A. MODEL Disease(event='1') = X1 X2; 或 PROC LOGISTIC DESCENDING;",
          "B. MODEL Disease(ref='1') = X1 X2;",
          "C. STRATA Disease=1;",
          "D. CLASS Disease(param=ref) = X1 X2;"
        ],
        answer: "A",
        analysis: "SAS PROC LOGISTIC 默认按应变量值升序排列，对第一个值（通常是 0）建模。要对 Disease=1 建模，可在 MODEL 语句中指定 Disease(event='1')，或在 PROC LOGISTIC 语句后加 DESCENDING 选项，故选 A。注意 ref='1' 是用于 CLASS 语句指定自变量参照组的，而非应变量事件。"
      },
      {
        id: "m18-10",
        category: "简答题",
        type: "cloze",
        stem: "简述二分类 Logistic 回归中优势比（OR）的计算公式与流行病学意义，以及如何结合 OR 与 95% CI 判断因素的作用性质。",
        formula: "OR = exp(βⱼ)；95% CI = exp(βⱼ ± 1.96 × SE_{βⱼ})",
        template: "在控制其他混杂因素不变的条件下，自变量 Xⱼ 每增加 1 个单位，结局事件发生优势变为原来的 {{0}} 倍，即 OR = exp(βⱼ)。结合 95% 置信区间判断：① 当 OR > 1 且 95% CI 下限 {{1}} 1 时，为独立危险因素；② 当 OR < 1 且 95% CI 上限 {{2}} 1 时，为独立保护因素；③ 当 95% CI {{3}} 1 时，在 α = 0.05 水准下尚不能认为该因素与结局存在统计学关联。",
        blanks: [
          { answer: "exp(βⱼ)", accept: ["exp(βⱼ)", "exp(β)", "e^β", "OR"] },
          { answer: "大于", accept: ["大于", ">"] },
          { answer: "小于", accept: ["小于", "<"] },
          { answer: "包含", accept: ["包含", "跨越", "包括"] }
        ],
        fullAnswer: "1. 公式与意义：OR = exp(βⱼ)，表示在控制模型中其他自变量不变的条件下，Xⱼ 每增加 1 个单位（对二分类变量即暴露组相对于非暴露组），结局事件发生的优势（Odds = P/(1−P)）是原来的 exp(βⱼ) 倍。\n2. 作用性质判别（α = 0.05）：\n① 独立危险因素：OR > 1 且 95% CI 下限 > 1（β > 0, P < 0.05）；\n② 独立保护因素：OR < 1 且 95% CI 上限 < 1（β < 0, P < 0.05）；\n③ 无统计学意义（无关因素）：95% CI 包含 1（P > 0.05），尚不能认为该因素与结局有关联。",
        analysis: "Logistic 回归读图的核心判读逻辑：β 符号决定 OR 与 1 的大小关系，95% CI 是否包含 1 与 Wald P 是否小于 0.05 严格等价。"
      },
      {
        id: "m18-11",
        category: "简答题",
        type: "cloze",
        stem: "简述有序多分类累积 Logistic 回归中“比例优势假设（平行线假设）”的含义，以及该假设不成立时的替代分析策略。",
        formula: "logit[P(Y ≥ j)] = αⱼ + β₁X₁ + ... + βₚXₚ（各分割点 j 共享同一组斜率 β）",
        template: "比例优势假设（平行线假设）是指：对于有序多分类应变量的不同累积分割点，各自变量的{{0}}（即 OR 值）在不同分割方程中均保持{{1}}，仅截距项 αⱼ 不同。在 SAS 中通过 Score 检验验证，若 P > 0.05 则满足假设；若 P < 0.05（假设被拒绝），说明不同等级间的自变量效应不等，此时可改用{{2}}Logistic 回归（广义 logit 模型）或{{3}}比例优势模型。",
        blanks: [
          { answer: "偏回归系数", accept: ["偏回归系数", "斜率", "回归系数", "β"] },
          { answer: "相等", accept: ["相等", "相同", "一致", "不变"] },
          { answer: "无序多分类", accept: ["无序多分类", "多项", "广义", "多分类"] },
          { answer: "部分", accept: ["部分", "部分比例优势"] }
        ],
        fullAnswer: "1. 含义：有序多分类应变量有 k 个等级时，可建立 k − 1 个累积 logit 方程。比例优势假设（平行线假设）假定无论在哪个等级处进行累积分割，各解释变量的偏回归系数 β（即优势比 OR）均完全相等，只有截距项 αⱼ 随分割点不同而变化（几何上表现为各回归线相互平行）。\n2. 检验与替代策略：SAS 采用 Score Test for the Proportional Odds Assumption 检验，若 P > 0.05 可采用累积 Logistic 回归；若 P < 0.05 拒绝平行线假设，则应改用无序多分类（多项/广义 logit）Logistic 回归（SAS 中用 LINK=GLOGIT），或采用部分比例优势模型（Partial Proportional Odds Model），也可按临床意义合并等级后做二分类 Logistic 回归。",
        analysis: "平行线检验 P > 0.05 才能放心使用有序累积 Logistic 回归，这与方差齐性检验、Hosmer-Lemeshow 检验一样，都是“希望不拒绝 H₀（P > 0.05）”的检验。"
      },
      {
        id: "m18-12",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·二分类非条件 Logistic 回归】某心内科随访 320 例冠心病介入治疗（PCI）患者，考察术后 1 年支架内再狭窄（ISR：1=发生，84 例；0=未发生，236 例）的危险与保护因素，纳入糖尿病史 DM（1=有，0=无）、吸烟史 Smoke（1=是，0=否）、规范他汀强化治疗 Statin（1=是，0=否）及术后 LDL-C（mmol/L）。SAS PROC LOGISTIC（对 ISR=1 建模）输出如下，请完成读图判读。",
        sasOutput: "                            The LOGISTIC Procedure\n\n                 Probability modeled is ISR='1'.\n\n                           Model Fit Statistics\n                                                Intercept\n                               Intercept           and\n                 Criterion        Only          Covariates\n                 AIC            370.124          325.418\n                 SC             373.892          344.259\n                 -2 Log L       368.124          315.418\n\n                Testing Global Null Hypothesis: BETA=0\n            Test                 Chi-Square       DF     Pr > ChiSq\n            Likelihood Ratio        52.7060        4         <.0001\n            Score                   49.8412        4         <.0001\n            Wald                    43.2156        4         <.0001\n\n                   Analysis of Maximum Likelihood Estimates\n                                     Standard          Wald\n       Parameter    DF    Estimate       Error    Chi-Square    Pr > ChiSq\n       Intercept     1     -4.2150      0.6840       37.9737        <.0001\n       DM            1      0.9420      0.2850       10.9248        0.0009\n       Smoke         1      0.6840      0.2780        6.0537        0.0139\n       Statin        1     -0.8210      0.2910        7.9598        0.0048\n       LDLC          1      0.5120      0.1620        9.9887        0.0016\n\n                           Odds Ratio Estimates\n                               Point           95% Wald\n                 Effect       Estimate     Confidence Limits\n                 DM              2.565       1.467       4.484\n                 Smoke           1.982       1.149       3.417\n                 Statin          0.440       0.249       0.778\n                 LDLC            1.669       1.215       2.292\n\n                 Hosmer and Lemeshow Goodness-of-Fit Test\n                    Chi-Square       DF     Pr > ChiSq\n                        5.4280        8         0.7110",
        formula: "Wald χ² = (β / SE)²；OR = exp(β)；95% CI = exp(β ± 1.96×SE)；H-L 检验 P > 0.05 说明拟合良好",
        template: "1. 模型全局检验：似然比检验 χ² = {{0}}（DF = 4，P < 0.0001），说明至少有一个自变量的总体偏回归系数不为 0；Hosmer-Lemeshow 拟合优度检验 χ² = 5.4280，P = {{1}}（> 0.05），提示模型拟合效果良好。\n2. 危险因素判读：DM（OR = {{2}}，95% CI: 1.467～4.484）、Smoke（OR = 1.982）和 LDLC（OR = 1.669）的 β 均 > 0 且 P < 0.05，均为支架内再狭窄的独立危险因素。\n3. 保护因素判读：规范他汀强化治疗 Statin 的偏回归系数 β = −0.8210（P = 0.0048），OR = {{3}}（95% CI: 0.249～0.778），说明在控制其他因素后，规范他汀治疗可使再狭窄发生优势降低约 {{4}}%，是独立保护因素。",
        blanks: [
          { answer: "52.7060", accept: ["52.7060", "52.71", "52.706"] },
          { answer: "0.7110", accept: ["0.7110", "0.711"] },
          { answer: "2.565", accept: ["2.565", "2.57"] },
          { answer: "0.440", accept: ["0.440", "0.44"] },
          { answer: "56", accept: ["56", "56.0", "56%"] }
        ],
        fullAnswer: "1. 全局检验与拟合优度：-2 Log L 由 368.124 降至 315.418，似然比检验 χ² = 368.124 − 315.418 = 52.7060（DF = 4, P < 0.0001），Score 与 Wald 检验均 P < 0.0001，模型整体高度有统计学意义。Hosmer-Lemeshow 检验 χ² = 5.4280，DF = 8，P = 0.7110 > 0.05，表明模型拟合良好。\n2. 独立危险因素：DM（β = 0.9420, Wald χ² = 10.9248, P = 0.0009, OR = 2.565, 95% CI: 1.467~4.484）、Smoke（OR = 1.982, 95% CI: 1.149~3.417, P = 0.0139）、LDLC（每升高 1 mmol/L，OR = 1.669, 95% CI: 1.215~2.292, P = 0.0016）均为独立危险因素。\n3. 独立保护因素：Statin（β = −0.8210, Wald χ² = 7.9598, P = 0.0048, OR = 0.440, 95% CI: 0.249~0.778），在控制其他因素后，规范他汀强化治疗使再狭窄发生优势降低 (1 − 0.440) × 100% = 56.0%，为独立保护因素。",
        analysis: "【一句话秒懂】这题考“二分类非条件 Logistic 回归”全套 SAS 读图：先确认建模对象是发病（1），再看全局检验和 H-L 拟合优度，最后按 OR > 1 危险、< 1 保护逐个给变量定性！\n【手把手拆解】第1步：瞄一眼顶部“Probability modeled is ISR='1'”确认对再狭窄建模；看 Testing Global Null Hypothesis 表，Likelihood Ratio χ² = 52.7060（DF = 4, P < 0.0001），说明模型整体显著；再拉到最底部 Hosmer and Lemeshow 表，χ² = 5.4280、P = 0.7110（> 0.05），说明模型拟合良好。第2步：看中间两张表（MLE 和 Odds Ratio Estimates）：DM（OR = 2.565）、Smoke（OR = 1.982）、LDLC（OR = 1.669）均 P < 0.05 且 95% CI 下限 > 1，全为独立危险因素。第3步：看 Statin（β = -0.8210, P = 0.0048, OR = 0.440, 95% CI: 0.249~0.778 < 1），算出优势降低比例 (1 - 0.440) × 100% = 56%，判定为独立保护因素。\n【避坑提醒】① 苏州大学期末超爱挖的反向坑：Hosmer-Lemeshow 拟合优度检验要“反着看”，P > 0.05 才说明拟合好（不拒绝拟合良好的原假设），千万别看到 P = 0.7110 就说“无意义、模型不行”！② 保护因素算降低百分比用 (1 - OR) × 100%，不是直接说降低 44%。"
      },
      {
        id: "m18-13",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·有序多分类累积 Logistic 回归】某消化科收集 180 例非酒精性脂肪肝（NAFLD）患者资料，将脂肪肝严重程度 Severity 分为 3 个有序等级（1=轻度，2=中度，3=重度），采用 DESCENDING 选项对较重等级累积建模，考察 BMI（kg/m²）、规律有氧运动 Exercise（1=是，0=否）、高果糖饮食 Fructose（1=是，0=否）的影响。SAS 输出如下，请完成读图分析。",
        sasOutput: "                            The LOGISTIC Procedure\n\n           Probabilities modeled are cumulated over the higher\n                     Ordered Values (3=重度, 2=中度, 1=轻度).\n\n             Score Test for the Proportional Odds Assumption\n                    Chi-Square       DF     Pr > ChiSq\n                        2.6418        3         0.4502\n\n                   Analysis of Maximum Likelihood Estimates\n                                     Standard          Wald\n       Parameter    DF    Estimate       Error    Chi-Square    Pr > ChiSq\n       Intercept 3   1     -8.4210      1.4820       32.2872        <.0001\n       Intercept 2   1     -6.1850      1.4120       19.1871        <.0001\n       BMI           1      0.2640      0.0520       25.7751        <.0001\n       Exercise      1     -0.7850      0.3120        6.3304        0.0119\n       Fructose      1      0.8920      0.3240        7.5795        0.0059\n\n                           Odds Ratio Estimates\n                               Point           95% Wald\n                 Effect       Estimate     Confidence Limits\n                 BMI             1.302       1.176       1.442\n                 Exercise        0.456       0.247       0.841\n                 Fructose        2.440       1.293       4.605",
        formula: "平行线检验 P > 0.05 → 满足比例优势假设；有序 k 分类共有 k − 1 个截距项；累积 OR = exp(β)",
        template: "1. 前提检验：比例优势假设（平行线）Score 检验 χ² = 2.6418，DF = 3，P = {{0}}（> 0.05），说明{{1}}比例优势假设，适合采用有序多分类累积 Logistic 回归模型。\n2. 应变量有 3 个有序等级，故模型共有 {{2}} 个截距项（Intercept 3 = −8.4210 与 Intercept 2 = −6.1850），分别对应 logit[P(Y≥3)] 与 logit[P(Y≥2)]。\n3. 因素效应解读：在控制其他因素后，BMI 每增加 1 kg/m²，脂肪肝进展至更重等级的累积优势变为原来的 {{3}} 倍（95% CI: 1.176～1.442）；规律有氧运动 Exercise 的累积 OR = {{4}}（95% CI: 0.247～0.841），是显著的保护因素；高果糖饮食 Fructose（OR = 2.440）是显著危险因素。",
        blanks: [
          { answer: "0.4502", accept: ["0.4502", "0.450"] },
          { answer: "满足", accept: ["满足", "符合", "不拒绝", "接受"] },
          { answer: "2", accept: ["2", "两", "2个"] },
          { answer: "1.302", accept: ["1.302", "1.30"] },
          { answer: "0.456", accept: ["0.456", "0.46"] }
        ],
        fullAnswer: "1. 平行线检验：Score Test for the Proportional Odds Assumption 得 χ² = 2.6418，DF = 3，P = 0.4502 > 0.05，不拒绝比例优势假设，满足有序多分类累积 Logistic 回归的前提条件。\n2. 回归方程结构：因变量为 3 分类，故包含 2 个截距项（Intercept 3 = −8.4210，Intercept 2 = −6.1850）和 1 套共用的偏回归系数：\n   logit[P(Y ≥ 3)] = −8.4210 + 0.2640·BMI − 0.7850·Exercise + 0.8920·Fructose\n   logit[P(Y ≥ 2)] = −6.1850 + 0.2640·BMI − 0.7850·Exercise + 0.8920·Fructose\n3. 专业结论：BMI（OR = 1.302, 95% CI: 1.176~1.442, P < 0.0001）与高果糖饮食（OR = 2.440, 95% CI: 1.293~4.605, P = 0.0059）均为加重 NAFLD 严重程度的独立危险因素；规律有氧运动（OR = 0.456, 95% CI: 0.247~0.841, P = 0.0119）可使进展至更重等级的累积优势降低 54.4%，为独立保护因素。",
        analysis: "【一句话秒懂】这题考“有序多分类累积 Logistic 回归”读图：先过平行线检验这一关（P > 0.05 才能用），再看清累积方向和截距个数，最后解读累积 OR！\n【手把手拆解】第1步：先看顶部提示“cumulated over the higher Ordered Values（3=重度, 2=中度, 1=轻度）”，明确是在对“更重等级”累积建模；接着看 Score Test for the Proportional Odds Assumption（平行线检验），χ² = 2.6418、P = 0.4502（> 0.05），说明满足比例优势假设，模型合法！第2步：看 MLE 表，应变量分 3 级，所以有 3 - 1 = 2 个截距项（Intercept 3 和 Intercept 2），但各方程共用同一套斜率。第3步：看 Odds Ratio Estimates 表，BMI（OR = 1.302）和 Fructose（OR = 2.440）的 95% CI 均大于 1，为加重病情的独立危险因素；Exercise（OR = 0.456, 95% CI: 0.247~0.841）小于 1，为独立保护因素。\n【避坑提醒】① 平行线检验（Score Test）也是“反着看”：P > 0.05 才是好消息（满足假设），若 P < 0.05 就不能用有序累积 Logistic，得换无序多分类（LINK=GLOGIT）或部分比例优势模型；② 截距个数永远是“等级数 k - 1”，且解读 OR 时要带“进展至更重等级的累积优势”。"
      },
      {
        id: "m18-14",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·1:1 配对条件 Logistic 回归】某肿瘤流行病学团队开展 120 对（共 240 例）按性别与年龄（±2岁）1:1 匹配的食管鳞癌病例对照研究，考察经常热烫饮食 HotFood（1=是，0=否）、饮酒 Alcohol（1=是，0=否）及每日充足新鲜蔬果 VegFruit（1=是，0=否）与食管鳞癌的关系。采用 SAS PROC PHREG 拟合条件 Logistic 回归，输出如下，请完成读图解析。",
        sasOutput: "                             The PHREG Procedure\n\n                            Model Fit Statistics\n                                                Without          With\n                 Criterion                    Covariates      Covariates\n                 -2 LOG L                       166.355         134.812\n                 AIC                            166.355         140.812\n\n                Testing Global Null Hypothesis: BETA=0\n            Test                 Chi-Square       DF     Pr > ChiSq\n            Likelihood Ratio        31.5430        3         <.0001\n            Score                   29.6124        3         <.0001\n            Wald                    25.1840        3         <.0001\n\n                   Analysis of Maximum Likelihood Estimates\n                        Parameter    Standard                        Hazard     95% Hazard Ratio\n  Parameter       DF     Estimate       Error   Chi-Square Pr > ChiSq Ratio    Confidence Limits\n  HotFood          1      0.98500     0.31400       9.8404     0.0017 2.678     1.447     4.955\n  Alcohol          1      0.74200     0.29800       6.1998     0.0128 2.100     1.171     3.766\n  VegFruit         1     -0.84400     0.30500       7.6575     0.0057 0.430     0.237     0.782",
        formula: "1:1 配对条件 Logistic 回归无常数截距项；PROC PHREG 输出的 Hazard Ratio 即为条件优势比 OR = exp(β)",
        template: "1. 与非条件 Logistic 回归不同，该条件 Logistic 回归输出中没有{{0}}项（已在各配对层的条件似然中被消去）；全局似然比检验 χ² = {{1}}（DF = 3，P < 0.0001），说明模型整体有统计学意义。\n2. 在 PROC PHREG 输出中，“Hazard Ratio”列数值实际上代表该 1:1 匹配研究的{{2}}。\n3. 读表可知：经常热烫饮食 HotFood 的条件 OR = {{3}}（95% CI: 1.447～4.955，P = 0.0017），饮酒 Alcohol 的条件 OR = 2.100（P = 0.0128），均为食管鳞癌的独立危险因素；每日充足新鲜蔬果 VegFruit 的条件 OR = {{4}}（95% CI: 0.237～0.782，P = 0.0057），为独立保护因素。",
        blanks: [
          { answer: "截距", accept: ["截距", "常数", "常数项", "Intercept", "截距项"] },
          { answer: "31.5430", accept: ["31.5430", "31.54", "31.543"] },
          { answer: "条件OR", accept: ["条件OR", "OR", "优势比", "条件优势比", "配对OR"] },
          { answer: "2.678", accept: ["2.678", "2.68"] },
          { answer: "0.430", accept: ["0.430", "0.43"] }
        ],
        fullAnswer: "1. 模型特征与全局检验：1:1 配对条件 Logistic 回归通过 STRATA 按配对分层构造条件似然函数，故输出中不包含截距项（Intercept）。全局似然比检验 χ² = 166.355 − 134.812 = 31.5430（DF = 3, P < 0.0001），模型整体显著。\n2. 指标等价性：在用 PROC PHREG 实现条件 Logistic 回归时，输出表中的 Hazard Ratio 及 95% Hazard Ratio Confidence Limits 实质上即为条件优势比（OR）及其 95% 置信区间。\n3. 结论：控制配对因素及其他变量后，经常热烫饮食（OR = 2.678, 95% CI: 1.447~4.955, P = 0.0017）和饮酒（OR = 2.100, 95% CI: 1.171~3.766, P = 0.0128）是食管鳞癌的独立危险因素；每日充足新鲜蔬果摄入（OR = 0.430, 95% CI: 0.237~0.782, P = 0.0057）可使发病优势降低 57.0%，为独立保护因素。",
        analysis: "【一句话秒懂】这题考“借 PROC PHREG 壳跑 1:1 配对条件 Logistic 回归”的识别与读图：看到题干是“1:1 配对病例对照”却输出了 PHREG 表，立刻认出它是条件 Logistic——没有截距项，Hazard Ratio 就是条件 OR！\n【手把手拆解】第1步：先看 Testing Global Null Hypothesis 表，Likelihood Ratio χ² = 31.5430（DF = 3, P < 0.0001），模型整体显著；再扫一眼下方 MLE 表，发现没有 Intercept（截距项），因为已在配对分层条件似然中被消掉了。第2步：把 MLE 表里的 Hazard Ratio 列直接当“条件 OR”来读：HotFood（OR = 2.678, 95% CI: 1.447~4.955, P = 0.0017）和 Alcohol（OR = 2.100, P = 0.0128）均 > 1 且显著，是独立危险因素。第3步：看 VegFruit（β = -0.84400, P = 0.0057, 条件 OR = 0.430, 95% CI: 0.237~0.782），说明充足蔬果可使发病优势降低 57%，是独立保护因素。\n【避坑提醒】① 考场最大伪装坑：别一看见“The PHREG Procedure”和“Hazard Ratio”就闭眼写成“Cox 生存分析、风险比 HR”！一定要先看题干，只要是“1:1 / 1:M 配对病例对照研究”，这就是条件 Logistic 回归，必须按“条件 OR（优势比）”解释；② 条件 Logistic 回归没有常数截距项，问“少了什么项”时直接答截距项。"
      }
    ]
  },
  {
    id: 19,
    title: "第十九章 生存分析",
    examTag: "考纲重点·高级SAS读图",
    summary: "对应考纲 PPT 高级统计方法：生存分析/COX（原第18章）。涵盖生存资料与删失特征、Kaplan-Meier 法与寿命表法估计生存率及中位生存时间、Log-Rank 与 Wilcoxon 检验比较生存曲线、Cox 比例风险回归模型的 SAS 读图实战（共14题）。",
    questions: [
      {
        id: "m19-1",
        category: "判断题",
        type: "judge",
        stem: "Kaplan-Meier 法（乘积极限法）在估计生存率时，会将所有删失个体直接从数据集中完全剔除，因此删失个体的生存时间信息并未被利用。",
        answer: false,
        analysis: "错误。Kaplan-Meier 法的核心优势在于充分利用了删失信息：删失个体在其删失时刻之前均被计入各死亡时刻的风险集（分母）中，仅在删失发生之后才退出后续风险集，绝非简单剔除。"
      },
      {
        id: "m19-2",
        category: "判断题",
        type: "judge",
        stem: "在比较两组生存曲线差异时，Log-Rank 检验对生存曲线中后期的差异更敏感，而 Wilcoxon（Gehan/Breslow）检验因以风险集人数为权重，对早期的差异更敏感。",
        answer: true,
        analysis: "正确。Log-Rank 检验对各时间点赋予相等权重（权重为 1），对中晚期差异及满足比例风险假设的情形检验效能更高；Wilcoxon 检验以各时间点的风险集人数 nᵢ 为权重，早期风险集人数多、权重更大，故对早期差异更敏感。"
      },
      {
        id: "m19-3",
        category: "判断题",
        type: "judge",
        stem: "Cox 比例风险回归模型属于全参数回归模型，建模前必须假定基准风险函数 h₀(t) 服从指数分布或 Weibull 分布。",
        answer: false,
        analysis: "错误。Cox 比例风险回归模型是半参数模型：其协变量效应部分 exp(β₁X₁ + ... + βₚXₚ) 为参数形式，但对基准风险函数 h₀(t) 的具体概率分布不作任何假定，因而具有极强的稳健性和广泛适用性。"
      },
      {
        id: "m19-4",
        category: "判断题",
        type: "judge",
        stem: "在 Cox 比例风险回归模型中，风险比 HR = exp(β) 表示在控制其他协变量后，任意时刻 t 暴露组相对于非暴露组发生终点事件的瞬时风险（风险函数）之比。",
        answer: true,
        analysis: "正确。由 h(t|X) = h₀(t)exp(β₁X₁ + ... + βₚXₚ) 可知，当其他协变量不变、Xⱼ 增加 1 个单位时，风险比 HR = h(t|Xⱼ+1) / h(t|Xⱼ) = exp(βⱼ)，且在比例风险假设下该比值不随时间 t 改变。"
      },
      {
        id: "m19-5",
        category: "选择题",
        type: "mcq",
        stem: "关于中位生存时间（Median Survival Time）的叙述，正确的是（ ）。",
        options: [
          "A. 等于所有研究对象生存时间的算术平均数",
          "B. 是指累积生存率恰好下降到 0.50（50%）时所对应的生存时间",
          "C. 即使随访结束时最低累积生存率仍为 0.65，也可直接通过算术平均求得精确中位生存时间",
          "D. 中位生存时间不受删失数据影响，可以直接把删失时间当作死亡时间求中位数"
        ],
        answer: "B",
        analysis: "中位生存时间是生存分析中最常用的集中趋势指标，定义为累积生存率 S(t) = 0.50 所对应的时间（即半数研究对象发生终点事件的时间）。若随访结束时生存率仍高于 0.50，则中位生存时间“未达到”（无法直接估计），故选 B。"
      },
      {
        id: "m19-6",
        category: "选择题",
        type: "mcq",
        stem: "在 SAS PROC LIFETEST 过程中，编写语句 `time surv_month*status(0);` 时，括号中的 `(0)` 表示（ ）。",
        options: [
          "A. status = 0 代表发生感兴趣终点事件（如死亡）",
          "B. status = 0 代表删失（截尾）数据，其余非 0 值代表发生终点事件",
          "C. 生存时间从第 0 个月开始截断删除",
          "D. 显著性检验水准 α 设为 0"
        ],
        answer: "B",
        analysis: "在 SAS PROC LIFETEST 和 PROC PHREG 的 TIME/MODEL 语句中，`time*censor(value)` 括号内指定的数值（此处为 0）代表删失（截尾）值，未列入括号的其他值则被 SAS 识别为发生了终点事件，故选 B。"
      },
      {
        id: "m19-7",
        category: "选择题",
        type: "mcq",
        stem: "关于 Kaplan-Meier 法与寿命表法估计生存率的适用条件，下列说法最恰当的是（ ）。",
        options: [
          "A. 二者均只能用于完全无删失的生存资料",
          "B. 寿命表法仅适用于小样本未分组数据，KM 法仅适用于大样本分组数据",
          "C. KM 法适用于中小样本未分组的个体生存时间资料，寿命表法适用于大样本按时间区间分组的资料",
          "D. 寿命表法计算的是精确点估计，而 KM 法假设删失均匀发生在区间中点"
        ],
        answer: "C",
        analysis: "Kaplan-Meier 法在每个确切的终点事件发生时刻直接计算生存概率并连乘，不需对时间分组，适合中小样本个体资料；寿命表法将随访时间划分为若干区间（如按年分组），假定区间内删失均匀发生（校正有效人数 n' = n − w/2），适合大样本分组资料，故选 C。"
      },
      {
        id: "m19-8",
        category: "选择题",
        type: "mcq",
        stem: "Cox 比例风险回归模型成立的最核心前提假设是（ ）。",
        options: [
          "A. 生存时间必须严格服从正态分布",
          "B. 比例风险假设（PH 假设）：协变量对应的风险比 HR 不随时间 t 变化而保持恒定",
          "C. 样本中不能存在任何右删失个体",
          "D. 基准风险函数 h₀(t) 必须为不随时间变化的常数"
        ],
        answer: "B",
        analysis: "Cox 模型的核心前提是比例风险（Proportional Hazards, PH）假设，即不同协变量水平组之间的风险函数比值 HR = h(t|X₁)/h(t|X₂) 是一个不依赖于时间 t 的常数（反映在生存曲线上表现为各组生存曲线不应明显交叉），故选 B。"
      },
      {
        id: "m19-9",
        category: "选择题",
        type: "mcq",
        stem: "某靶向药物随机对照试验的多因素 Cox 回归结果显示，与传统化疗组相比，靶向药组的 β = −0.5108，HR = 0.60（95% CI: 0.42～0.86，P = 0.005），下列专业解释最准确的是（ ）。",
        options: [
          "A. 靶向药组患者的死亡率绝对值比传统化疗组低 60%",
          "B. 在控制其他因素后，任意时刻靶向药组发生死亡的风险是传统化疗组的 0.60 倍（死亡风险降低 40%），为显著保护因素",
          "C. 靶向药组的中位生存时间恰好是传统化疗组的 1.60 倍",
          "D. 因为 HR < 1，说明靶向药增加了患者 40% 的死亡风险"
        ],
        answer: "B",
        analysis: "HR = 0.60（95% CI 不包含 1，P = 0.005）表示在控制其他协变量后，任意时间点靶向药组发生死亡的瞬时风险仅为传统化疗组的 60%，即死亡风险相对降低 (1 − 0.60) × 100% = 40%，提示靶向药为显著的预后保护因素，故选 B。"
      },
      {
        id: "m19-10",
        category: "简答题",
        type: "cloze",
        stem: "简述 Log-Rank 检验与 Wilcoxon（Gehan/Breslow）检验在比较生存曲线时的异同及选用原则。",
        formula: "Log-Rank 权重 wᵢ = 1；Wilcoxon（Breslow）权重 wᵢ = nᵢ（风险集人数）",
        template: "相同点：二者均为比较两条或多条生存曲线差异的{{0}}检验方法，均采用 χ² 统计量（自由度 ν = k − 1），且均为单因素分析方法。不同点在于对各事件时刻的{{1}}不同：Log-Rank 检验给予各时刻相等权重，对生存曲线{{2}}差异更敏感（满足比例风险假设时效能最高）；Wilcoxon 检验以风险集人数为权重，对{{3}}差异更敏感。",
        blanks: [
          { answer: "非参数", accept: ["非参数", "非参"] },
          { answer: "权重", accept: ["权重", "加权方式", "加权"] },
          { answer: "中晚期", accept: ["中晚期", "中后期", "晚期", "后期"] },
          { answer: "早期", accept: ["早期", "前期"] }
        ],
        fullAnswer: "1. 相同点：二者均属于非参数生存曲线比较方法，可用于两组或多组（k 组，ν = k − 1）生存分布的整体比较，不要求生存时间服从特定分布，但均为单因素方法（无法同时校正多个混杂因素）。\n2. 不同点与选用原则：核心区别在于各死亡时刻的加权方式。Log-Rank 检验对所有时间点赋予相等权重（wᵢ = 1），对中晚期差异更敏感，在满足比例风险假设时统计效能最高，是临床试验最常用的首选检验；Wilcoxon（Breslow）检验以各时刻的风险集人数 nᵢ 为权重，由于早期风险集人数多，故对早期生存差异更敏感，当两组生存率差异主要出现在随访早期时更为适用。",
        analysis: "SAS PROC LIFETEST 的 Test of Equality over Strata 表会同时输出 Log-Rank 和 Wilcoxon 两行结果，考试常考为何两者 P 值可能不同（早期差异 vs 中晚期差异）。"
      },
      {
        id: "m19-11",
        category: "简答题",
        type: "cloze",
        stem: "简述 Cox 比例风险回归模型的数学表达式、半参数特性以及比例风险（PH）假设的含义。",
        formula: "h(t, X) = h₀(t) · exp(β₁X₁ + β₂X₂ + ... + βₚXₚ)",
        template: "Cox 模型的表达式为 h(t, X) = h₀(t)·exp(β₁X₁ + ... + βₚXₚ)，其中 h₀(t) 称为{{0}}（所有协变量取 0 时的风险函数）。该模型被称为{{1}}模型，是因为它对 h₀(t) 的具体分布形式不作假定，而协变量效应采用参数形式并通过{{2}}函数估计 β。其核心前提为{{3}}假设，即任意两个个体（或不同暴露组）的风险比 HR 保持恒定，不随时间 t 变化。",
        blanks: [
          { answer: "基准风险函数", accept: ["基准风险函数", "基线风险函数", "基准风险", "基线风险"] },
          { answer: "半参数", accept: ["半参数", "半参"] },
          { answer: "部分似然", accept: ["部分似然", "偏似然", "部分极大似然"] },
          { answer: "比例风险", accept: ["比例风险", "PH", "比例风险（PH）"] }
        ],
        fullAnswer: "1. 数学表达式：h(t, X) = h₀(t) · exp(β₁X₁ + β₂X₂ + ... + βₚXₚ)，其中 h(t, X) 为协变量为 X 时在时刻 t 的瞬时风险函数，h₀(t) 为基准（基线）风险函数。\n2. 半参数特性：模型不限定 h₀(t) 的具体参数分布（非参数部分），而将协变量对风险的影响表达为指数线性形式（参数部分），利用部分似然函数（Partial Likelihood）消去 h₀(t) 后直接估计偏回归系数 β。\n3. 比例风险（PH）假设：任意两组或两个个体的风险比 HR = h(t, X₁) / h(t, X₂) = exp[β(X₁ − X₂)] 为不随时间 t 变化的常数，要求协变量效应在随访期间保持恒定比例。",
        analysis: "记住 Cox 回归三大关键词：基准风险 h₀(t)、半参数（部分似然估计）、比例风险 PH 假设（HR 不随时间变化）。"
      },
      {
        id: "m19-12",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·PROC LIFETEST Kaplan-Meier 法】某肿瘤中心将 110 例晚期非小细胞肺癌患者随机分为两组：靶向联合免疫治疗组（Group=1，55 例）与单纯化疗组（Group=0，55 例），随访记录无进展生存时间 PFS（月）。SAS PROC LIFETEST 输出如下，请解读删失情况、中位 PFS 及组间比较结论。",
        sasOutput: "                            The LIFETEST Procedure\n\n             Summary of the Number of Censored and Uncensored Values\n                                                               Percent\n             Stratum    Group     Total    Failed    Censored  Censored\n                   1        0        55        46           9     16.36\n                   2        1        55        34          21     38.18\n               Total                110        80          30     27.27\n\n                     Quartile Estimates (Group = 0)\n                  Percent        Point       95% Confidence Interval\n                                Estimate        [Lower      Upper)\n                       75         11.400         9.600     13.800\n                       50          7.800         6.400      9.200\n                       25          4.500         3.600      5.800\n\n                     Quartile Estimates (Group = 1)\n                  Percent        Point       95% Confidence Interval\n                                Estimate        [Lower      Upper)\n                       75         21.500        17.800     25.400\n                       50         14.600        11.900     17.500\n                       25          8.900         6.800     11.200\n\n                         Test of Equality over Strata\n                                                   Pr >\n                    Test          Chi-Square  DF  Chi-Square\n                    Log-Rank         15.8420   1      <.0001\n                    Wilcoxon         12.3160   1      0.0004",
        formula: "Quartile Estimates 中 50% 对应中位生存时间；Test of Equality over Strata 看 Log-Rank 与 Wilcoxon 检验",
        template: "1. 删失概况：本研究共纳入 110 例患者，发生进展/死亡事件 80 例，总删失比例为 {{0}}%，其中靶向联合免疫组（Group=1）删失率为 38.18%，高于单纯化疗组（16.36%）。\n2. 中位无进展生存时间（Quartile Estimates 的 50% 百分位数）：单纯化疗组（Group=0）中位 PFS 为 {{1}} 个月（95% CI: 6.400～9.200）；靶向联合免疫组（Group=1）中位 PFS 为 {{2}} 个月（95% CI: 11.900～17.500）。\n3. 生存曲线比较：Log-Rank 检验 χ² = {{3}}（DF = 1，P < 0.0001），Wilcoxon 检验 χ² = 12.3160（P = 0.0004），两种检验结果一致，均表明靶向联合免疫组的无进展生存时间{{4}}于单纯化疗组。",
        blanks: [
          { answer: "27.27", accept: ["27.27", "27.27%", "27.3"] },
          { answer: "7.800", accept: ["7.800", "7.8", "7.80"] },
          { answer: "14.600", accept: ["14.600", "14.6", "14.60"] },
          { answer: "15.8420", accept: ["15.8420", "15.84", "15.842"] },
          { answer: "显著长", accept: ["显著长", "显著优", "长", "优", "明显长"] }
        ],
        fullAnswer: "1. 删失概况：总样本 110 例，终点事件 80 例，删失 30 例（总删失率 27.27%）；其中 Group=1 删失 21 例（38.18%），Group=0 删失 9 例（16.36%）。\n2. 中位生存时间：在 Quartile Estimates 表中查看 50% 一行，单纯化疗组中位 PFS = 7.800 个月（95% CI: 6.400~9.200），靶向联合免疫组中位 PFS = 14.600 个月（95% CI: 11.900~17.500），联合治疗组中位 PFS 延长了 6.8 个月。\n3. 组间比较：Test of Equality over Strata 表显示 Log-Rank 检验 χ² = 15.8420（DF = 1, P < 0.0001），Wilcoxon 检验 χ² = 12.3160（DF = 1, P = 0.0004），均拒绝两组生存分布相同的无效假设，说明靶向联合免疫治疗显著延长了晚期非小细胞肺癌患者的无进展生存期。",
        analysis: "【一句话秒懂】这题考“Kaplan-Meier 法生存分析 PROC LIFETEST”三张核心表的读图：第 1 张看删失率，第 2 张盯 50% 找中位生存时间，第 3 张看 Log-Rank 判两组曲线有没有差别！\n【手把手拆解】第1步：看最上面 Summary of Censored 表，Total 行总样本 110 例、事件 80 例、删失 30 例，总删失率 Percent Censored = 27.27%（联合组删失 38.18%，化疗组 16.36%）。第2步：看中间两张 Quartile Estimates 表，死盯 Percent = 50 这一行：单纯化疗组（Group=0）中位 PFS = 7.800 个月（95% CI: 6.400~9.200），联合治疗组（Group=1）中位 PFS = 14.600 个月（95% CI: 11.900~17.500）。第3步：看最底下 Test of Equality over Strata 表，Log-Rank χ² = 15.8420（DF = 1, P < 0.0001），Wilcoxon χ² = 12.3160（P = 0.0004），两者均 < 0.05，下结论：联合治疗组无进展生存期显著长于单纯化疗组。\n【避坑提醒】① 读中位生存时间千万别看错行！Quartile Estimates 表是倒序排的（75% 在上、50% 在中、25% 在下），只认 50% 那一行；② 记住 Log-Rank 对中晚期差异敏感（首选），Wilcoxon 对早期差异敏感，如果以后遇到两者 P 值一显著一不显著，原因就在这儿。"
      },
      {
        id: "m19-13",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·寿命表法生存率与中位生存时间】某肝胆外科随访了 600 例原发性肝癌根治术后患者的 5 年生存情况，采用 SAS PROC LIFETEST METHOD=LIFE（按 1 年为区间宽度）生成寿命表输出如下。请根据表中信息完成有效样本量、条件死亡概率、各年生存率及中位生存时间的读图与计算。",
        sasOutput: "                            The LIFETEST Procedure\n\n                         Life Table Survival Estimates\n\n  Interval      Number    Number   Effective  Conditional              Survival\n  [Lower,       Failed  Censored    Sample    Probability              Standard\n   Upper)                            Size     of Failure    Survival      Error\n\n  0      1          96        20       590.0       0.1627     1.0000          0\n  1      2         114        30       469.0       0.2431     0.8373     0.0152\n  2      3          90        40       320.0       0.2813     0.6338     0.0202\n  3      4          54        36       192.0       0.2813     0.4555     0.0215\n  4      5          24        32       104.0       0.2308     0.3274     0.0214\n  5      .           .         .           .            .     0.2519     0.0213",
        formula: "有效样本量 n'ᵢ = nᵢ − wᵢ/2；条件死亡概率 qᵢ = dᵢ / n'ᵢ；区间期末生存率 S(tᵢ₊₁) = S(tᵢ)(1−qᵢ)；中位生存时间线性内插 M = t_k + [S(t_k) − 0.50] / [S(t_k) − S(t_{k+1})] × 组距",
        template: "1. SAS 寿命表中的 Survival 列表示各时间区间{{0}}（起点/终点）的累积生存率，因此该组肝癌患者术后 1 年生存率 S(1) = 0.8373，3 年生存率 S(3) = {{1}}，5 年生存率 S(5) = {{2}}。\n2. 在 [2, 3) 区间内，期初尚存人数 n₂ = 600 − 96 − 20 − 114 − 30 = 340 人，删失 w₂ = 40 人，故有效样本量 n'₂ = 340 − 40/2 = {{3}} 人，条件死亡概率 q₂ = 90 / 320.0 = 0.2813。\n3. 累积生存率在 [2, 3) 区间内由 0.6338 降至 0.4555 跨越 0.5000，利用线性内插法求得该组患者的中位生存时间 M ≈ {{4}} 年（保留两位小数）。",
        blanks: [
          { answer: "起点", accept: ["起点", "期初", "下限"] },
          { answer: "0.4555", accept: ["0.4555", "45.55%"] },
          { answer: "0.2519", accept: ["0.2519", "25.19%"] },
          { answer: "320.0", accept: ["320.0", "320"] },
          { answer: "2.75", accept: ["2.75", "2.750", "2.7504"] }
        ],
        fullAnswer: "1. 生存率读表：SAS 寿命表的 Survival 列为各区间起点（Lower）时的累积生存率，故 S(0)=1.0000，满 1 年 S(1)=0.8373（在 [1,2) 行），满 2 年 S(2)=0.6338（在 [2,3) 行），满 3 年 S(3)=0.4555（在 [3,4) 行），满 4 年 S(4)=0.3274，满 5 年 S(5)=0.2519（在 [5,.) 行）。\n2. 有效样本量与条件死亡概率：第 3 区间 [2,3) 期初人数 n₂ = 340，删失 w₂ = 40，有效样本量 n'₂ = 340 − 40/2 = 320.0；条件死亡概率 q₂ = 90 / 320.0 = 0.28125 ≈ 0.2813；验证 S(3) = S(2) × (1 − q₂) = 0.6338 × (1 − 0.28125) = 0.4555。\n3. 中位生存时间线性内插：因 S(2) = 0.6338 > 0.50 > S(3) = 0.4555，故中位生存时间位于 [2,3) 区间内：\n   M = 2 + (0.6338 − 0.5000) / (0.6338 − 0.4555) × 1 = 2 + 0.1338 / 0.1783 ≈ 2.75 年。",
        analysis: "【一句话秒懂】这题考“寿命表法（METHOD=LIFE）”的读表与手算：记住铁律——SAS 寿命表每行的 Survival 都是该区间“起点”的生存率，跨过 0.50 的那个区间就能用线性内插算出中位生存时间！\n【手把手拆解】第1步：读各年生存率一律找 Lower（起点）等于该年份的那一行：1 年生存率 S(1) = 0.8373（看 [1,2) 行），3 年生存率 S(3) = 0.4555（看 [3,4) 行），5 年生存率 S(5) = 0.2519（看 [5,.) 行）。第2步：算 [2,3) 区间有效样本量与死亡概率：期初尚存 n₂ = 600 - 96 - 20 - 114 - 30 = 340，删失 w₂ = 40，有效样本量 n'₂ = 340 - 40/2 = 320.0，条件死亡概率 q₂ = 90/320.0 = 0.2813。第3步：找中位生存时间——发现 S(2) = 0.6338 > 0.50 > S(3) = 0.4555，说明中位数落在 [2,3) 内，套内插公式 M = 2 + (0.6338 - 0.5000)/(0.6338 - 0.4555) × 1 ≈ 2.75 年。\n【避坑提醒】① 苏州大学生存分析第一杀手坑：误把 [2,3) 行的 Survival（0.6338）当成 3 年生存率！记住 [0,1) 行是 1.0000 就能瞬间提醒自己：每行 Survival 是区间“起点 Lower”的生存率，S(3) 必须看 [3,4) 行！② 算有效样本量别忘了减“删失人数的一半（w/2）”，不是减全部删失人数。"
      },
      {
        id: "m19-14",
        category: "计算分析题（SAS读图）",
        type: "cloze",
        stem: "【SAS 读图·PROC PHREG Cox 比例风险回归】某心内科随访 240 例慢性心力衰竭住院患者出院后全因死亡情况（随访期间死亡 92 例，删失 148 例），以年龄 Age（岁）、左室射血分数 LVEF（%）、NYHA 心功能分级（1=III-IV级，0=I-II级）、规范使用心衰新四联药物 GDMT（1=是，0=否）及血清 NT-proBNP 对数值 LogBNP 为协变量拟合 Cox 比例风险回归模型，SAS PROC PHREG 输出如下，请完成读图分析。",
        sasOutput: "                             The PHREG Procedure\n\n             Summary of the Number of Event and Censored Values\n                                                      Percent\n                   Total       Event    Censored     Censored\n                     240          92         148        61.67\n\n                Testing Global Null Hypothesis: BETA=0\n            Test                 Chi-Square       DF     Pr > ChiSq\n            Likelihood Ratio        48.6210        5         <.0001\n            Score                   46.9840        5         <.0001\n            Wald                    42.1530        5         <.0001\n\n                   Analysis of Maximum Likelihood Estimates\n                        Parameter    Standard                        Hazard     95% Hazard Ratio\n  Parameter       DF     Estimate       Error   Chi-Square Pr > ChiSq Ratio    Confidence Limits\n  Age              1      0.04200     0.01350       9.6790     0.0019 1.043     1.016     1.071\n  LVEF             1     -0.05800     0.01620      12.8182     0.0003 0.944     0.914     0.974\n  NYHA             1      0.86500     0.24100      12.8824     0.0003 2.375     1.481     3.809\n  GDMT             1     -0.64200     0.22800       7.9287     0.0049 0.526     0.337     0.823\n  LogBNP           1      0.14800     0.13200       1.2571     0.2622 1.160     0.895     1.502",
        formula: "Wald χ² = (β / SE)²；HR = exp(β)；95% CI = exp(β ± 1.96×SE)；HR > 1 且 CI 下限 > 1 为危险因素，HR < 1 且 CI 上限 < 1 为保护因素",
        template: "1. 模型整体检验：似然比检验 χ² = {{0}}（DF = 5，P < 0.0001），说明所建 Cox 模型整体有统计学意义。\n2. 独立危险因素：Age（HR = 1.043，P = 0.0019）与 NYHA 心功能 III-IV 级（HR = {{1}}，95% CI: 1.481～3.809，P = 0.0003）均为全因死亡的独立危险因素，即控制其他因素后，NYHA III-IV 级患者的死亡风险是 I-II 级患者的 2.375 倍。\n3. 独立保护因素：LVEF（HR = {{2}}，P = 0.0003）与规范使用 GDMT 药物（HR = {{3}}，95% CI: 0.337～0.823，P = 0.0049）均为独立保护因素，规范使用 GDMT 可使心衰患者死亡风险降低约 47.4%。\n4. 无统计学意义因素：在多因素模型中，{{4}}（HR = 1.160，95% CI: 0.895～1.502，P = 0.2622 > 0.05）的 95% CI 包含 1，尚不能认为其是全因死亡的独立预后因素。",
        blanks: [
          { answer: "48.6210", accept: ["48.6210", "48.62", "48.621"] },
          { answer: "2.375", accept: ["2.375", "2.38"] },
          { answer: "0.944", accept: ["0.944", "0.94"] },
          { answer: "0.526", accept: ["0.526", "0.53"] },
          { answer: "LogBNP", accept: ["LogBNP", "血清NT-proBNP", "NT-proBNP"] }
        ],
        fullAnswer: "1. 全局检验：Likelihood Ratio χ² = 48.6210，Score χ² = 46.9840，Wald χ² = 42.1530（DF = 5，均 P < 0.0001），说明至少有一个协变量与患者生存风险显著相关。\n2. 独立危险因素：\n   - Age：β = 0.0420，Wald χ² = 9.6790，P = 0.0019，HR = 1.043（95% CI: 1.016~1.071），年龄每增加 1 岁，死亡风险增加 4.3%；\n   - NYHA（III-IV级 vs I-II级）：β = 0.8650，Wald χ² = 12.8824，P = 0.0003，HR = 2.375（95% CI: 1.481~3.809），死亡风险为 I-II 级患者的 2.375 倍。\n3. 独立保护因素：\n   - LVEF：β = −0.0580，P = 0.0003，HR = 0.944（95% CI: 0.914~0.974），LVEF 每升高 1%，死亡风险降低 5.6%；\n   - GDMT：β = −0.6420，P = 0.0049，HR = 0.526（95% CI: 0.337~0.823），规范使用 GDMT 使死亡风险降低 (1 − 0.526) × 100% = 47.4%。\n4. 无统计学意义变量：LogBNP（β = 0.1480，Wald χ² = 1.2571，P = 0.2622 > 0.05，HR = 1.160，95% CI: 0.895~1.502 跨越 1），在校正其他因素后无独立预后价值。",
        analysis: "【一句话秒懂】这题考“多因素 Cox 比例风险回归（PROC PHREG）”四步读图：先看全局显不显著，再逐个查 P 值和 HR 的 95% 区间包不包含 1，把无意义变量挑出来，剩下的按 HR > 1 危险、< 1 保护精准下结论！\n【手把手拆解】第1步：看上方 Summary 表（240 例、死亡 92 例、删失率 61.67%）和 Testing Global Null Hypothesis 表（Likelihood Ratio χ² = 48.6210, DF = 5, P < 0.0001），确认整体模型有统计学意义。第2步：逐行扫 MLE 表的 Pr > ChiSq 与 95% HR CI：① Age（HR = 1.043, P = 0.0019）与 NYHA（HR = 2.375, 95% CI: 1.481~3.809, P = 0.0003）区间全 > 1，为独立危险因素；② LVEF（HR = 0.944, P = 0.0003）与 GDMT（HR = 0.526, 95% CI: 0.337~0.823, P = 0.0049）区间全 < 1，为独立保护因素（GDMT 使死亡风险降低 47.4%）。第3步：揪出无意义变量——LogBNP 的 P = 0.2622 > 0.05 且 95% CI（0.895~1.502）跨越 1，在多因素校正后无独立预后价值。\n【避坑提醒】① 考场必查项：只要某变量的 HR 95% 置信区间包含 1（下限 < 1 < 上限，如本题 LogBNP 的 0.895~1.502），就等价于 P > 0.05 没统计学意义，绝不能因为点估计 HR = 1.160 > 1 就把它写成危险因素！② Cox 回归报的是“风险比 HR（瞬时死亡风险之比）”，千万别嘴瓢写成 Logistic 回归的“优势比 OR”。"
      }
    ]
  }
);
