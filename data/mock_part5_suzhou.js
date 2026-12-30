window.MOCK_CHAPTERS = window.MOCK_CHAPTERS || [];
window.MOCK_CHAPTERS.push(
  {
    id: 99,
    title: "🔥 苏州大学期末真题回忆与 SAS 读图冲刺专练",
    examTag: "真题押题",
    summary: "浓缩苏州大学《医学统计学计算题复习题》与《统计期末四班重点整理》全部核心真题与红星必考点！全套 20 题：8 道高频易错判断/选择 + 6 道四班红星必考简答填空 + 6 道 2024 期末真题全还原 SAS 读图与手算大题（两独立样本 t 检验、单因素 ANOVA+SNK、四格表校正卡方手算、等级资料成组秩和检验、Logistic 回归、Cox 比例风险回归）。严格对标苏大评分口径（正态/方差齐性 α=0.10、n<50 看 W / n≥50 看 D、必背 χ²_{0.05,1}=3.84）。",
    questions: [
      /* ==================== 第一部分：高频易错判断题（4 题） ==================== */
      {
        id: "sz-j1",
        no: "真题判断 1",
        type: "judge",
        category: "判断题",
        tag: "正态性与方差齐性口径",
        stem: "在苏州大学医学统计学 SAS 读图题中，进行正态性检验与方差齐性检验时，检验水准均统一取 α = 0.10；其中正态性检验在样本量 n < 50 时看 Shapiro-Wilk（W 检验），当 n ≥ 50（50 ≤ n ≤ 1000）时看 Kolmogorov-Smirnov（D 检验）。",
        answer: true,
        analysis: "【一句话秒懂】完全正确！这是苏州大学医学统计学阅卷的“铁律级”评分口径，写错水准直接扣分！\n【手把手拆解】第一步查正态性：看每组样本量 n，n < 50 看第一行 Shapiro-Wilk 的 W 统计量与 Pr < W；n ≥ 50 看第二行 Kolmogorov-Smirnov 的 D 统计量与 Pr > D；只有 P > 0.10 才认为服从正态分布。第二步查方差齐性：两样本看 PROC TTEST 底部 Folded F，多样本看 PROC ANOVA 的 Levene 检验，同样按 α = 0.10 判读，P > 0.10 才认为方差齐。\n【避坑提醒】很多外校教材或网上攻略用 α = 0.05 判正态性/方差齐性，但在苏州大学期末考场上，正态性检验和方差齐性检验必须写“按 α = 0.10 水准”，而最终主假设检验（t 检验、F 检验、χ² 检验、秩和检验）才写“按 α = 0.05 水准”！"
      },
      {
        id: "sz-j2",
        no: "真题判断 2",
        type: "judge",
        category: "判断题",
        tag: "四格表校正卡方陷阱",
        stem: "在完全随机设计四格表资料的 SAS PROC FREQ 输出中，若总例数 N = 55 且有 1 个格子的理论频数 T = 3.64，则应直接读取输出表中第一行 Pearson Chi-Square 的卡方值与 P 值作最终结论。",
        answer: false,
        analysis: "【一句话秒懂】大错特错！N ≥ 40 但有格子 1 ≤ T < 5，必须读第三行“Continuity Adj. Chi-Square（连续性校正卡方）”，绝不能读第一行 Pearson 卡方！\n【手把手拆解】四格表卡方选择三步口诀：① N ≥ 40 且所有格子 T ≥ 5 → 读第一行 Chi-Square（Pearson 卡方）；② N ≥ 40 且存在 1 ≤ T < 5 → 读第三行 Continuity Adj. Chi-Square（连续性校正卡方）；③ N < 40 或存在 T < 1 → 读 Fisher's Exact Test（确切概率法）。本题 N = 55 ≥ 40 且最小理论频数 T = 3.64 落在 [1, 5) 区间，同时 SAS 底部还会弹出 WARNING 提示，必须读连续性校正卡方。\n【避坑提醒】这是苏大真题例 3（冠心软胶囊 vs 复方丹参片）最狠的扣分点！Pearson 卡方是 5.9758（P=0.0145），连续性校正卡方是 4.3313（P=0.0374），虽然结论都是拒绝 H₀，但抄错第一行数字直接整问丢分！"
      },
      {
        id: "sz-j3",
        no: "真题判断 3",
        type: "judge",
        category: "判断题",
        tag: "多重共线性诊断标准",
        stem: "在多重线性回归的共线性诊断中，一般认为各自变量的方差膨胀因子 VIF < 10（或容忍度 Tolerance > 0.1）且条件指数（Condition Index）< 30 时，提示自变量间不存在严重的多重共线性。",
        answer: true,
        analysis: "【一句话秒懂】正确！记住共线性诊断的双重警戒线：VIF 看 10，条件指数看 30！\n【手把手拆解】共线性说明自变量之间“自己人高度相关”，会导致回归系数标准误暴增、符号反常。SAS PROC REG 加上 `/ vif collin` 选项即可输出这两项指标：① 方差膨胀因子 VIF = 1 / Tolerance，一般以 VIF ≥ 10（容忍度 ≤ 0.1）作为严重共线性的界值；② 条件指数（Condition Index）一般以 ≥ 30（或 10~30 为中等共线性、≥ 30 为严重共线性）作为警戒线。\n【避坑提醒】四班重点特别强调“线性回归要会看共线性”！如果 SAS 表格给了 Variance Inflation 列，先扫一眼最大值是否小于 10；如果还给了 Collinearity Diagnostics 表，顺手确认最大 Condition Index 是否小于 30，两句话写全稳拿满分。"
      },
      {
        id: "sz-j4",
        no: "真题判断 4",
        type: "judge",
        category: "判断题",
        tag: "SAS 永久性数据集",
        stem: "在 SAS 系统中，用 libname 语句建立逻辑库后保存的永久性数据集，即使退出 SAS 软件或关闭计算机后仍然存在，下次进入 SAS 时仍可通过 libname 命令重新调用该数据集。",
        answer: true,
        analysis: "【一句话秒懂】正确！四班重点第 15 条白纸黑字标红原话，直接背诵！\n【手把手拆解】SAS 数据集分两类：① 临时数据集（如 `data a;`），默认存放在 WORK 逻辑库中，退出 SAS 后自动清空消失；② 永久性数据集，需先用 `libname 逻辑库名 '磁盘路径';` 建立指向硬盘文件夹的逻辑库，再用两级命名 `data 逻辑库名.数据集名;` 保存，关机重启后文件仍在硬盘上，下次只需重新运行 `libname` 即可直接调用。\n【避坑提醒】注意区分命名规则：一级名（如 `a`）默认是临时数据集（等价于 `work.a`）；两级名且前缀不是 `work`（如 `my.cancer`）才是永久性数据集！"
      },

      /* ==================== 第二部分：高频易错选择题（4 题） ==================== */
      {
        id: "sz-m1",
        no: "真题单选 1",
        type: "mcq",
        category: "选择题",
        tag: "正态性检验与描述指标",
        stem: "【四班重点原题】测得 12 名健康人的血清总蛋白含量（g/L），经 SAS PROC UNIVARIATE 分析得：Shapiro-Wilk W = 0.883902（Pr < W = 0.1446），Kolmogorov-Smirnov D = 0.216051（Pr > D > 0.1500）；均值 = 73.97000，标准差 = 4.22428，中位数 = 72.95000，四分位间距 = 4.80000。关于该资料的分布判断及统计描述指标选择，最恰当的是（ ）。",
        options: [
          "A. 样本量 n = 12 < 50，看 W 检验，P = 0.1446 > 0.10，服从正态分布，选用均数 73.97 与标准差 4.22 描述",
          "B. 样本量 n = 12 < 50，看 D 检验，P > 0.1500 > 0.10，服从正态分布，选用均数 73.97 与标准差 4.22 描述",
          "C. 样本量 n = 12 < 50，看 W 检验，P = 0.1446 > 0.05，为偏态分布，选用中位数 72.95 与四分位间距 4.80 描述",
          "D. 样本量太小无法做正态性检验，应直接选用几何均数 G 描述集中趋势"
        ],
        answer: "A",
        analysis: "【一句话秒懂】n = 12 < 50 看 W 检验，P = 0.1446 > 0.10 说明服从正态分布，正态资料黄金搭档是“均数 ± 标准差”！\n【手把手拆解】① 选检验方法：n = 12 < 50，必须选 Shapiro-Wilk（W 检验），排除 B；② 判分布形态：按 α = 0.10 水准，P = 0.1446 > 0.10，不拒绝正态性假设，认为服从正态分布，排除 C；③ 选描述指标：正态分布用“算术均数（73.97）和标准差（4.22）”，偏态或分布不清或有不确定值用“中位数 M 和四分位数间距 Q”，等比/对数正态用“几何均数 G”，故选 A。\n【避坑提醒】大题里遇到“选择合适的指标进行描述”时，千万别直接上来就抄均数和标准差！一定要先写一句“n = 12 < 50，经 Shapiro-Wilk 检验 W = 0.8839，P = 0.1446 > 0.10，服从正态分布，故选用均数和标准差描述”，逻辑闭环才给满分！"
      },
      {
        id: "sz-m2",
        no: "真题单选 2",
        type: "mcq",
        category: "选择题",
        tag: "两独立样本 t 检验选行",
        stem: "【四班重点·例 9-4 原题】为比较高血压患者（c=1, n₁=10）与正常人（c=2, n₂=10）的尿酸水平是否有差异，已知两组均服从正态分布，SAS PROC TTEST 输出如下：Equality of Variances（Folded F）：Num DF=9, Den DF=9, F Value=1.82, Pr > F = 0.3843；Pooled（Equal）：DF=18, t Value=-2.54, Pr > |t| = 0.0206；Satterthwaite（Unequal）：DF=16.59, t Value=-2.54, Pr > |t| = 0.0215。下列判读正确的是（ ）。",
        options: [
          "A. F = 1.82，P = 0.3843 > 0.10，方差齐，读 Satterthwaite 行，t = -2.54，P = 0.0215 < 0.05，差异有统计学意义",
          "B. F = 1.82，P = 0.3843 > 0.10，方差齐，读 Pooled 行，t = -2.54，P = 0.0206 < 0.05，差异有统计学意义",
          "C. F = 1.82，P = 0.3843 > 0.05，方差不齐，读 Pooled 行，t = -2.54，P = 0.0206 < 0.05，差异有统计学意义",
          "D. t 值为负数说明计算有误，应取 Satterthwaite 行的近似自由度 16.59 重新检验"
        ],
        answer: "B",
        analysis: "【一句话秒懂】方差齐看 Pooled（Equal），方差不齐看 Satterthwaite（Unequal）！本题 F = 1.82, P = 0.3843 > 0.10，方差齐，稳稳读 Pooled 行！\n【手把手拆解】两独立样本 t 检验 SAS 读图三步走：① 先看最底下 Equality of Variances（Folded F）：F = 1.82，P = 0.3843 > 0.10 → 两总体方差齐；② 回到上面选行：方差齐选 Equal（Pooled）行，得 DF = 18，t = -2.54，P = 0.0206；③ 按 α = 0.05 作结论：P = 0.0206 < 0.05，拒绝 H₀，认为两组尿酸水平总体均数差异有统计学意义。故选 B。\n【避坑提醒】① t 值正负号仅代表“第 1 组均数 − 第 2 组均数”的方向（负号说明第 1 组均数低于第 2 组），绝不是算错了；② 死记口诀：“齐读 Equal（Pooled），不齐读 Unequal（Satterthwaite）”！"
      },
      {
        id: "sz-m3",
        no: "真题单选 3",
        type: "mcq",
        category: "选择题",
        tag: "配对符号秩和检验读图",
        stem: "【四班重点·例 11-1 原题】研究补充维生素 D 对生长期小鼠骨密度的影响（配对设计），差值 d 经正态性检验不服从正态分布，SAS PROC UNIVARIATE 输出 Tests for Location: Mu0=0 结果如下：Student's t = 3（Pr > |t| = 0.0121），Sign M = 3（Pr >= |M| = 0.1460），Signed Rank S = 30.5（Pr >= |S| = 0.0117）。应读取的检验方法与统计量结果是（ ）。",
        options: [
          "A. Student's t 检验，t = 3，P = 0.0121 < 0.05，拒绝 H₀",
          "B. 符号检验（Sign），M = 3，P = 0.1460 > 0.05，不拒绝 H₀",
          "C. 符号秩和检验（Signed Rank），S = 30.5，P = 0.0117 < 0.05，拒绝 H₀",
          "D. Wilcoxon 成组秩和检验，Z = 30.5，P = 0.0117 < 0.05，拒绝 H₀"
        ],
        answer: "C",
        analysis: "【一句话秒懂】配对差值不正态，直接看 Tests for Location 表最底下一行：Signed Rank（符号秩和检验），S = 30.5，P = 0.0117！\n【手把手拆解】在配对设计中，若差值 d 服从正态分布（P > 0.10），读第一行 Student's t；若差值 d 不服从正态分布（P ≤ 0.10），改用配对 Wilcoxon 符号秩和检验，读第三行 Signed Rank！本题 S = 30.5，Pr >= |S| = 0.0117 < 0.05，按 α = 0.05 拒绝 H₀，差异有统计学意义。故选 C。\n【避坑提醒】千万别把第二行 Sign（符号检验，只利用正负号、检验效能低）和第三行 Signed Rank（符号秩和检验，既利用正负号又利用差值大小秩次）搞混！苏大期末配对非参数固定读第三行 Signed Rank，答齐“S、P、α、结论”四件套！"
      },
      {
        id: "sz-m4",
        no: "真题单选 4",
        type: "mcq",
        category: "选择题",
        tag: "直线相关与简单线性回归",
        stem: "【四班重点·例 13-1 原题】对 10 对双变量正态资料 (x, y) 做直线相关与回归分析，SAS 输出：Pearson 相关系数 r = -0.93358（P < 0.0001）；回归方差分析 Model DF = 1, Error DF = 8, F = 54.29（P < 0.0001）；参数估计 Intercept = 20.01175（P = 0.0001），x = -0.34031（t = -7.37, P < 0.0001）。下列结论错误的是（ ）。",
        options: [
          "A. x 与 y 之间存在高度负线性相关关系（r = -0.93358，P < 0.0001）",
          "B. 所建立的直线回归方程为 Ŷ = 20.01175 − 0.34031x",
          "C. 回归系数的 t 检验与回归方程的 F 检验等价，满足 t² = (-7.37)² ≈ 54.3 = F",
          "D. 决定系数 R² 等于 r = -0.93358，说明 x 可以解释 y 变异的 -93.36%"
        ],
        answer: "D",
        analysis: "【一句话秒懂】D 项错得离谱！决定系数 R² 是相关系数的平方（R² = r²），永远是非负数，取值 0~1，绝不可能为负！\n【手把手拆解】核对各选项：A 项 r = -0.93358 且 P < 0.0001，说明强负相关，正确；B 项由 Parameter Estimates 表得截距 a = 20.01175、斜率 b = -0.34031，故 Ŷ = 20.01175 − 0.34031x，正确；C 项简单线性回归中，b 的 t 检验、方程的 F 检验、r 的 t 检验三者完全等价，且 F = t² = (-7.37)² = 54.32 ≈ 54.29（四舍五入），正确；D 项决定系数 R² = r² = (-0.93358)² = 0.8716，应解释为 x 可解释 y 总变异的 87.16%，而非负数，故 D 错误。\n【避坑提醒】一看到“决定系数 R² 为负数”直接秒选错误！另外顺手记住四班必考考点：直线相关要求 (X, Y) 服从双变量正态分布，而直线回归只要求给定 X 时 Y（残差）独立、正态、方差齐（LINE 条件）。"
      },

      /* ==================== 第三部分：四班红星必考简答填空（6 题） ==================== */
      {
        id: "sz-s1",
        no: "红星简答 1",
        type: "cloze",
        category: "简答题",
        tag: "定量资料描述与正态检验",
        stem: "【四班红星必考】简述定量资料不同分布形态下集中趋势与离散趋势的统计描述指标选择原则，以及 SAS 正态性检验的判读规则。",
        formula: "正态分布 → 均数 ± 标准差；偏态/分布不清/有不确定值 → M & Q；等比/对数正态 → 几何均数 G；正态检验 α = 0.10",
        template: "1. 统计描述指标选择：\n  ① 服从正态分布（对称分布）的资料，选用 {{0}} 和标准差（s）描述；\n  ② 偏态分布、分布类型不清或两端有 {{1}}（如“<0.5”或“>100”）的资料，选用中位数（M）和 {{2}} 描述；\n  ③ 呈倍数关系（如抗体滴度）或对数正态分布的资料，选用 {{3}}（G）描述集中趋势。\n2. SAS 正态性检验口径：当样本量 n < 50 时看 {{4}}（W 检验），当 n ≥ 50 时看 Kolmogorov-Smirnov（D 检验）；均按检验水准 α = {{5}} 判读，P > 0.10 认为服从正态分布。",
        blanks: [
          { label: "正态集中趋势", answer: "算术均数", accept: ["算术均数", "均数", "平均数"], hint: "正态分布的中心" },
          { label: "中位数特殊适用情形", answer: "不确定值", accept: ["不确定值", "开口数据", "未确定值", "界限值"], hint: "如 >100 或 <0.01" },
          { label: "偏态离散趋势", answer: "四分位数间距", accept: ["四分位数间距", "四分位间距", "IQR", "Q"], hint: "Q = P75 - P25" },
          { label: "倍数资料集中趋势", answer: "几何均数", accept: ["几何均数", "几何平均数"], hint: "抗体滴度专用" },
          { label: "小样本正态检验", answer: "Shapiro-Wilk", accept: ["Shapiro-Wilk", "SW", "W检验", "W"], hint: "n < 50 看哪个检验" },
          { label: "正态检验水准", answer: "0.10", accept: ["0.10", "0.1"], hint: "苏大统一口径" }
        ],
        fullAnswer: "1. 定量资料统计描述指标选择：\n  ① 正态分布：算术均数（x̄）与标准差（s）；\n  ② 偏态分布、分布不清或有不确定值（开口资料）：中位数（M）与四分位数间距（Q = P₇₅ − P₂₅）；\n  ③ 倍数关系或对数正态分布：几何均数（G）。\n2. SAS 正态性检验口径：样本量 n < 50 看 Shapiro-Wilk（W 检验），50 ≤ n ≤ 1000（n ≥ 50）看 Kolmogorov-Smirnov（D 检验）；统一按 α = 0.10 水准，P > 0.10 认为服从正态分布。",
        analysis: "【一句话秒懂】正态找均数标准差，偏态/开口找中位数四分位间距，滴度倍数找几何均数；正态检验 50 为界、α 看 0.10！\n【手把手拆解】四班重点第 1 页专门把“偏态或分布不清楚或含有不确定值：中位数及四分位数间距”和“倍数关系或对数正态分布：几何均数”单独框了出来，这是填空和简答最容易丢词的地方。记住只要题干出现“抗体滴度、细菌计数、几何倍增”，立刻条件反射“几何均数 G”；出现“某检测值低于检出限”立刻选“中位数和四分位数间距”。\n【避坑提醒】写正态性检验水准时，千万别惯性写成 0.05！一定是 0.10，因为在前提条件检验中我们需要更严格地控制第Ⅱ类错误（防止把原本不正态的数据误判为正态）。"
      },
      {
        id: "sz-s2",
        no: "红星简答 2",
        type: "cloze",
        category: "简答题",
        tag: "非参数检验适用条件与模板",
        stem: "【四班红星必考】简述非参数检验（秩和检验）的 4 条适用条件，并写出配对与成组秩和检验在 SAS 读图中的必答要素。",
        formula: "配对非参数四件套：S、P、α、结论；成组非参数五件套：T、Z、Two-Sided P、α、结论",
        template: "1. 非参数检验的 4 条适用条件：① 数值变量资料不满足参数检验的 {{0}}（如不服从正态分布或方差不齐且经变量变换仍不满足）；② 总体 {{1}} 不清；③ 资料一端或两端出现 {{2}}（开口资料）；④ {{3}} 资料（有序分类资料，如无效、有效、显效）。\n2. SAS 读图答题要素：\n  ① 配对设计符号秩和检验（PROC UNIVARIATE）：读 Signed Rank 行，答齐四件套——统计量 {{4}}、P 值、α = 0.05、专业结论；\n  ② 完全随机设计两样本秩和检验（PROC NPAR1WAY）：读 Wilcoxon Two-Sample Test，答齐五件套——统计量 T（Statistic）、正态近似 {{5}} 值、双侧 P 值（Two-Sided Pr > |Z|）、α = 0.05、专业结论。",
        blanks: [
          { label: "条件1", answer: "条件", accept: ["条件", "应用条件", "正态性或方差齐性", "前提条件"], hint: "正态/方差齐" },
          { label: "条件2", answer: "分布类型", accept: ["分布类型", "分布", "分布形态"], hint: "不知道是什么分布" },
          { label: "条件3", answer: "不确定值", accept: ["不确定值", "开口数据", "未确定值"], hint: "如 >100" },
          { label: "条件4", answer: "等级", accept: ["等级", "等级资料", "有序分类"], hint: "无效/好转/痊愈" },
          { label: "配对统计量", answer: "S", accept: ["S", "S值"], hint: "Signed Rank 的统计量符号" },
          { label: "成组正态近似统计量", answer: "Z", accept: ["Z", "Z值"], hint: "Normal Approximation" }
        ],
        fullAnswer: "1. 非参数检验的 4 条适用条件：① 数值变量资料不满足参数检验条件（如偏态或方差不齐）；② 分布类型不清；③ 出现不确定值；④ 等级资料。\n2. SAS 读图必答要素：① 配对符号秩和检验（Signed Rank）四件套：S 值、P 值、α = 0.05、结合专业背景的结论；② 成组 Wilcoxon 秩和检验五件套：秩和统计量 T（Statistic）、正态近似 Z 值、Two-Sided Pr > |Z|、α = 0.05、结合平均秩次（Mean Score）大小的专业结论。",
        analysis: "【一句话秒懂】非参数 4 条适用条件照搬四班 PPT 原话，配对答“S/P/α/结论”四件套，成组答“T/Z/双侧P/α/结论”五件套！\n【手把手拆解】四班重点第 4 页把“使用非参数检验的条件”列了四条：数值变量不满足参数检验条件、分布类型不清、出现不确定值、等级资料，一条 1 分刚好 4 分。而在 SAS 读图题中，配对设计看 `PROC UNIVARIATE` 的 `Signed Rank`，成组设计看 `PROC NPAR1WAY` 的 `Wilcoxon Two-Sample Test`，千万记得看双侧 P（Two-Sided Pr > |Z|），并对比两组的 `Mean Score`（平均秩次）说明哪组更高/疗效更好。\n【避坑提醒】不要把 One-Sided Pr < Z（单侧 P）当成双侧 P 抄上去！医学统计学无特殊说明一律做双侧检验，必须抄 Two-Sided Pr > |Z|！"
      },
      {
        id: "sz-s3",
        no: "红星简答 3",
        type: "cloze",
        category: "简答题",
        tag: "卡方检验选择与必背界值",
        stem: "【四班红星必考·带计算器】简述完全随机设计四格表卡方检验与配对四格表卡方检验的条件选择及手算核心公式，并写出自由度 ν = 1、α = 0.05 时的必背卡方临界值。",
        formula: "基本：χ² = (ad−bc)²n / [(a+b)(c+d)(a+c)(b+d)]；校正：χ²_c = (|ad−bc|−n/2)²n / [(a+b)(c+d)(a+c)(b+d)]；配对：χ² = (b−c)²/(b+c)",
        template: "1. 完全随机设计四格表（ν = 1）：\n  ① 当 N ≥ 40 且所有格子的理论频数 T ≥ 5 时，用 {{0}} 卡方基本公式；\n  ② 当 N ≥ 40 且有 1 个或以上格子满足 {{1}} 时，用连续性校正卡方公式（分子为 (|ad−bc|−n/2)²n）；\n  ③ 当 N < 40 或存在 T < 1 时，改用 {{2}} 确切概率法。\n2. 配对设计四格表（McNemar 检验，ν = 1）：仅比较两种方法结果不一致的格子 b 和 c；当 b + c ≥ 40 时用基本公式 χ² = (b−c)²/(b+c)，当 b + c < 40 时用校正公式 χ² = {{3}}。\n3. 考场手算必背临界值：χ²_{0.05, 1} = {{4}}（若算得 χ² ≥ 该值，则 P ≤ 0.05，拒绝 H₀）。",
        blanks: [
          { label: "普通卡方名称", answer: "Pearson", accept: ["Pearson", "皮尔逊", "普通"], hint: "N≥40 且 T≥5" },
          { label: "校正卡方理论频数条件", answer: "1≤T<5", accept: ["1≤T<5", "1<=T<5", "1≤T＜5", "1≤T≤5", "1<=T<=5"], hint: "介于 1 和 5 之间" },
          { label: "小样本确切检验", answer: "Fisher", accept: ["Fisher", "Fisher's", "费舍尔", "四格表确切概率"], hint: "英文姓氏" },
          { label: "配对校正公式", answer: "(|b-c|-1)²/(b+c)", accept: ["(|b-c|-1)²/(b+c)", "(|b-c|-1)^2/(b+c)", "(|b−c|−1)²/(b+c)", "(|b-c|-1)2/(b+c)"], hint: "分子绝对值减 1 再平方" },
          { label: "必背卡方临界值", answer: "3.84", accept: ["3.84", "3.841"], hint: "ν=1, α=0.05" }
        ],
        fullAnswer: "1. 完全随机四格表：① N ≥ 40 且所有 T ≥ 5 → Pearson 卡方基本公式；② N ≥ 40 且存在 1 ≤ T < 5 → 连续性校正卡方公式 χ²_c = (|ad−bc|−n/2)²n / [(a+b)(c+d)(a+c)(b+d)]；③ N < 40 或 T < 1 → Fisher 确切概率法。\n2. 配对四格表（McNemar 检验）：b+c ≥ 40 用 χ² = (b−c)²/(b+c)；b+c < 40 用校正公式 χ² = (|b−c|−1)²/(b+c)。\n3. 必背临界值：χ²_{0.05, 1} = 3.84（χ²_{0.01, 1} = 6.63）。",
        analysis: "【一句话秒懂】四班重点专门在卡方检验旁批注了“计算器”，说明期末极可能让你手算卡方并自己跟 3.84 比大小！\n【手把手拆解】手算卡方前，第一秒永远先算最小理论频数 T_min = (最小行合计 × 最小列合计) / N！如果 N ≥ 40 且 T_min ≥ 5，直接套基本公式；如果 1 ≤ T_min < 5，套校正公式（记住分子是先取 |ad−bc|，再减 n/2，再平方！）。配对四格表更简单，直接忽略 a 和 d，只看 b 和 c，b+c < 40 时分子减 1。\n【避坑提醒】考场不给附表时全靠背 `χ²_{0.05, 1} = 3.84`（顺便记一个 `χ²_{0.01, 1} = 6.63`）！算完 χ² 后一定要写：“因 χ² = ... > χ²_{0.05, 1} = 3.84，故 P < 0.05，按 α = 0.05 水准拒绝 H₀”。"
      },
      {
        id: "sz-s4",
        no: "红星简答 4",
        type: "cloze",
        category: "简答题",
        tag: "多重线性回归与逐步回归",
        stem: "【四班红星必考】简述多重线性回归中偏回归系数 bⱼ 的含义、多重共线性的常用判断指标（VIF 与条件指数）以及逐步回归（Stepwise）的自变量筛选思想。",
        formula: "Ŷ = b₀ + b₁X₁ + b₂X₂ + ... + bₚXₚ；VIF < 10 且 条件指数 < 30 无严重共线性",
        template: "1. 偏回归系数 bⱼ 的含义：在控制方程中 {{0}} 不变的条件下，自变量 Xⱼ 每增加 1 个单位，应变量 Y 的平均改变量为 bⱼ 个单位；若要比较各连续自变量对 Y 的相对贡献大小，应比较 {{1}} 的绝对值。\n2. 共线性诊断：主要看方差膨胀因子（VIF）和条件指数（Condition Index）；一般当 VIF ≥ {{2}} 或条件指数 ≥ {{3}} 时，提示存在严重的多重共线性。\n3. 逐步回归（Stepwise）：每引入一个对 Y 贡献最大且满足入选水准（SLE）的新变量后，立即对已入选方程的所有旧变量重新进行假设检验，将因新变量加入而变得无统计学意义（不满足剔除水准 {{4}}）的变量剔除，如此反复直至既无变量可入也无变量可出。",
        blanks: [
          { label: "控制条件", answer: "其他自变量", accept: ["其他自变量", "其余自变量", "其他因素", "其他变量"], hint: "偏回归的关键前提" },
          { label: "相对贡献指标", answer: "标准化偏回归系数", accept: ["标准化偏回归系数", "标准化回归系数", "Standardized Estimate"], hint: "消除量纲后的系数" },
          { label: "VIF 警戒线", answer: "10", accept: ["10", "10.0"], hint: "大于等于多少算严重" },
          { label: "条件指数警戒线", answer: "30", accept: ["30", "30.0"], hint: "Condition Index 界值" },
          { label: "剔除水准缩写", answer: "SLS", accept: ["SLS", "sls", "SLSTAY"], hint: "与 SLE 对应" }
        ],
        fullAnswer: "1. 偏回归系数 bⱼ 表示在控制其他自变量不变时，Xⱼ 每改变 1 个单位引起 Y 的平均改变量；比较各连续自变量相对贡献大小需比较标准化偏回归系数（Standardized Estimate）的绝对值。\n2. 共线性诊断指标为 VIF（容忍度倒数）和条件指数（Condition Index），一般 VIF ≥ 10 或条件指数 ≥ 30 提示存在严重多重共线性。\n3. 逐步回归结合了前进法与后退法，遵循“有进有出”原则：每按 SLE 引入一个最显著变量，就立即按 SLS 检验已入选变量，剔除不再显著的变量，直至模型稳定。",
        analysis: "【一句话秒懂】解释 bⱼ 必写“控制其他自变量不变”，比贡献看标准化系数，查共线性盯紧 VIF<10 和条件指数<30，逐步回归就是“有进有出”！\n【手把手拆解】四班重点第 5 页专门点名线性回归三大考点：回归方程、线性偏回归系数的解释、怎么看共线性。写偏回归系数解释时，少写“控制其他自变量不变”直接扣一半分数！逐步回归的 SAS 参数 `sle` 是入选水准（Stay/Entry 中的 Entry），`sls` 是保留/剔除水准（Stay）。\n【避坑提醒】注意区分简单线性回归与多重线性回归：前者没有“控制其他自变量不变”，后者必须强调“在控制其他自变量不变的条件下”！"
      },
      {
        id: "sz-s5",
        no: "红星简答 5",
        type: "cloze",
        category: "简答题",
        tag: "Meta 分析三大高频简答",
        stem: "【四班红星必考】简述 Meta 分析中：① 存在明显异质性时的处理措施；② 漏斗图（Funnel Plot）的作用；③ 敏感性分析（Sensitivity Analysis）的目的。",
        formula: "异质性判断：Q 检验（α=0.10）+ I²（I²>50% 明显异质）；漏斗图查发表偏倚；敏感性分析查结果稳健性",
        template: "1. 存在异质性时的处理措施：① 核对原始数据录入与提取是否正确；② 放弃固定效应模型，改用 {{0}} 模型合并效应量；③ 进行 {{1}} 分析或 Meta 回归以寻找异质性来源；④ 若异质性过大无法合理解释，则放弃定量合并，仅作定性系统评价。\n2. 漏斗图的作用：用于定性识别 Meta 分析中是否存在 {{2}}（若图形呈现明显不对称，则提示可能存在该偏倚或小样本效应）。\n3. 敏感性分析的目的：通过逐一剔除单个研究（或剔除低质量研究、更换效应模型等），评估合并效应量结果的 {{3}}（稳定性与可靠性）。",
        blanks: [
          { label: "异质性选用模型", answer: "随机效应", accept: ["随机效应", "随机效应模型"], hint: "与固定效应相对" },
          { label: "探索异质性来源方法", answer: "亚组", accept: ["亚组", "亚组分析", "分层"], hint: "按人群/剂量分组" },
          { label: "漏斗图识别对象", answer: "发表偏倚", accept: ["发表偏倚", "出版偏倚", "偏倚"], hint: "阳性结果更容易发表" },
          { label: "敏感性分析评估对象", answer: "稳健性", accept: ["稳健性", "稳定性", "可靠性", "稳定性和可靠性"], hint: "剔除某篇文献后结论变不变" }
        ],
        fullAnswer: "1. 存在异质性时的处理措施：① 核查数据提取与录入；② 采用随机效应模型合并效应量；③ 进行亚组分析或 Meta 回归探索异质性来源；④ 异质性极大且无法解释时放弃定量合并，改作描述性系统评价。\n2. 漏斗图的作用：直观检验是否存在发表偏倚（图形对称提示无明显发表偏倚，不对称提示可能存在发表偏倚）。\n3. 敏感性分析的目的：通过逐一剔除单篇文献、剔除低质量研究或变换统计模型，检验合并结果的稳健性（稳定性与可靠性），并识别对总效应量影响过大的异常研究。",
        analysis: "【一句话秒懂】四班重点第 5 页第 14 条原话押题！异质性→随机效应+亚组/Meta回归，漏斗图→发表偏倚，敏感性分析→稳健性！\n【手把手拆解】这三个小问几乎是苏州大学 Meta 分析简答题的“御三家”：① 异质性检验水准同样常取 α = 0.10（或看 I² > 50%），无异质性用固定效应模型，有异质性改随机效应模型并做亚组分析/Meta 回归探源；② 漏斗图横轴是效应量、纵轴是样本量或标准误倒数，大样本在顶部集中、小样本在底部散开，若底部缺一角（阴性小样本未发表）就不对称，提示发表偏倚；③ 敏感性分析看删掉某篇文献后合并 OR/MD 方向和显著性变不变，不变说明结果稳健。\n【避坑提醒】不要把“漏斗图”和“森林图”搞混！森林图（Forest Plot）用来展示各研究效应量、95%CI 及总合并效应量（菱形），漏斗图（Funnel Plot）才用来看发表偏倚！"
      },
      {
        id: "sz-s6",
        no: "红星简答 6",
        type: "cloze",
        category: "简答题",
        tag: "SAS 窗口与常用过程步",
        stem: "【四班红星必考】写出 SAS 系统的三个常用窗口名称，并补全以下统计方法对应的 SAS 核心过程步（PROC）名称。",
        formula: "三窗口：编辑、日志、结果；常用 PROC：UNIVARIATE / TTEST / ANOVA / FREQ / NPAR1WAY / REG / LOGISTIC / PHREG",
        template: "1. SAS 三个常用窗口：{{0}} 窗口（编写程序）、{{1}} 窗口（查看运行状态与报错信息）、{{2}}（输出）窗口（展示统计图表与分析结果）。\n2. 常用统计分析过程步：\n  ① 正态性检验与配对 t/符号秩和检验：PROC {{3}}；\n  ② 卡方检验与 R×C 频数表：PROC {{4}}；\n  ③ 成组 Wilcoxon 秩和检验与 Kruskal-Wallis 检验：PROC {{5}}；\n  ④ 生存分析 Cox 比例风险回归模型：PROC {{6}}。",
        blanks: [
          { label: "窗口1", answer: "编辑", accept: ["编辑", "程序编辑", "Editor"], hint: "写代码的地方" },
          { label: "窗口2", answer: "日志", accept: ["日志", "Log"], hint: "看红色 ERROR 的地方" },
          { label: "窗口3", answer: "结果", accept: ["结果", "输出", "Output", "Results"], hint: "看表格结果的地方" },
          { label: "正态与配对过程步", answer: "UNIVARIATE", accept: ["UNIVARIATE", "univariate"], hint: "单变量过程" },
          { label: "卡方检验过程步", answer: "FREQ", accept: ["FREQ", "freq"], hint: "频数过程" },
          { label: "非参数检验过程步", answer: "NPAR1WAY", accept: ["NPAR1WAY", "npar1way"], hint: "单向非参数" },
          { label: "Cox 回归过程步", answer: "PHREG", accept: ["PHREG", "phreg"], hint: "比例风险回归" }
        ],
        fullAnswer: "1. SAS 三个常用窗口：编辑（Editor）窗口、日志（Log）窗口、结果/输出（Output/Results）窗口。\n2. 常用过程步：PROC UNIVARIATE（正态性检验/单样本及配对检验）、PROC TTEST（两独立样本 t 检验）、PROC ANOVA / GLM（方差分析）、PROC FREQ（卡方检验/CMH）、PROC NPAR1WAY（成组秩和检验）、PROC CORR（相关分析）、PROC REG（线性回归）、PROC LOGISTIC（Logistic 回归）、PROC LIFETEST（KM 生存曲线与 Log-Rank 检验）、PROC PHREG（Cox 回归）。",
        analysis: "【一句话秒懂】窗口记“编、日、结”，过程步把 8 大高频英文单词拼准，选择题和程序填空直接白捡分！\n【手把手拆解】四班重点第 5 页第 15 条专门写了“SAS 程序（掌握）：三个常用的窗口（编辑、日志、结果）、两种类型数据集、常用的过程步”。顺手对比记两个容易混淆的生存分析过程步：`PROC LIFETEST` 做 Kaplan-Meier 生存曲线与 Log-Rank 组间比较，而 `PROC PHREG`（Proportional Hazards Regression）才做 Cox 比例风险回归！\n【避坑提醒】拼写最容易写错的两个词是 `UNIVARIATE`（单变量）和 `NPAR1WAY`（非参数单向），考前默写两遍绝对不亏！"
      },

      /* ==================== 第四部分：6 道 2024 苏州大学真题全还原 SAS 读图与手算大题 ==================== */
      {
        id: "sz-c1",
        no: "真题大题 1",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "2024真题·两独立样本t检验",
        stem: "【苏大真题全还原·例 1】为研究人尾加压素Ⅱ与高血压的关联性，研究者在某社区抽取年龄在 40~60 岁的高血压患者（c=1, n₁=10）和正常血压者（c=2, n₂=10），测得其人尾加压素Ⅱ水平（ng/ml）。SAS 运行 `proc univariate normal; by c; run;` 与 `proc ttest; class c; var x; run;` 结果如下。请按苏州大学规范答题步骤完成全部判读。",
        sasOutput: "---------------- c = 1 (高血压组, n=10) Tests for Normality ----------------\nTest                  --Statistic---    -----p Value------\nShapiro-Wilk          W     0.961306    Pr < W      0.8007\nKolmogorov-Smirnov    D     0.148289    Pr > D     >0.1500\n\n---------------- c = 2 (正常血压组, n=10) Tests for Normality --------------\nTest                  --Statistic---    -----p Value------\nShapiro-Wilk          W     0.981710    Pr < W      0.9737\nKolmogorov-Smirnov    D     0.125564    Pr > D     >0.1500\n\n                              The TTEST Procedure\n                                  Variable: x\n\n c          N      Mean   Std Dev   Std Err   Minimum   Maximum\n 1         10    0.8140    0.1944    0.0615    0.5100    1.1400\n 2         10    0.7810    0.1404    0.0444    0.5400    1.0400\n Diff(1-2)       0.0330    0.1695    0.0758\n\n Method         Variances       DF   t Value   Pr > |t|\n Pooled         Equal           18      0.44     0.6685\n Satterthwaite  Unequal      16.37      0.44     0.6691\n\n                     Equality of Variances\n Method      Num DF   Den DF   F Value   Pr > F\n Folded F         9        9      1.92   0.3461",
        formula: "三步法：① 正态性（n<50 看 W，α=0.10）→ ② 方差齐性（Folded F，α=0.10）→ ③ 选 Pooled/Satterthwaite 行读 t 与 P（α=0.05）",
        template: "1. 正态性检验：两组样本量均为 n = 10 < 50，故看 {{0}}（W 检验）结果；高血压组 W = 0.9613（P = 0.8007），正常血压组 W = 0.9817（P = 0.9737），两组 P 值均大于 α = {{1}}，认为两总体均服从正态分布。\n2. 方差齐性检验：Folded F 检验得 F = {{2}}，P = 0.3461 > 0.10，按 α = 0.10 水准认为两总体方差齐，故选用 {{3}}（Equal）行的 t 检验结果。\n3. 组间比较与结论：由 Pooled 行得自由度 DF = 18，t = {{4}}，P = {{5}} > 0.05；按 α = 0.05 水准，{{6}} H₀，尚不能认为高血压患者和正常血压者的人尾加压素Ⅱ总体平均水平有差别。",
        blanks: [
          { label: "正态检验方法", answer: "Shapiro-Wilk", accept: ["Shapiro-Wilk", "SW", "W检验", "W"], hint: "n < 50 看哪个" },
          { label: "正态检验水准", answer: "0.10", accept: ["0.10", "0.1"], hint: "前提检验水准" },
          { label: "方差齐性 F 值", answer: "1.92", accept: ["1.92"], hint: "看 Folded F 行" },
          { label: "选用方法行", answer: "Pooled", accept: ["Pooled", "pooled", "Equal"], hint: "方差齐读哪一行" },
          { label: "t 统计量", answer: "0.44", accept: ["0.44"], hint: "看 t Value 列" },
          { label: "t 检验 P 值", answer: "0.6685", accept: ["0.6685", "0.669"], hint: "看 Pooled 行 Pr > |t|" },
          { label: "统计推断决定", answer: "不拒绝", accept: ["不拒绝", "不能拒绝", "接受"], hint: "P > 0.05" }
        ],
        fullAnswer: "（1）正态性检验：当样本量 n < 50 时用 Shapiro-Wilk（W 检验）。本例两组 P 值分别为 0.8007 和 0.9737，均大于 α = 0.10，故认为两组变量 X 均服从正态分布。\n（2）方差齐性检验：Folded F 检验得 F = 1.92，P = 0.3461，按 α = 0.10 水准，方差齐，故采用普通两独立样本 t 检验（读 Pooled/Equal 行）。\n（3）t 检验结果与结论：DF = 18，t = 0.44，P = 0.6685，按 α = 0.05 水准，不拒绝 H₀，两组人尾加压素Ⅱ总体均数差异无统计学意义。",
        analysis: "【一句话秒懂】两独立样本 t 检验经典“三步曲”：W 检验正态（0.8007、0.9737 > 0.10）→ Folded F 齐性（1.92, P=0.3461 > 0.10）→ 读 Pooled（t=0.44, P=0.6685 > 0.05，无差异）！\n【手把手拆解】第1步：检查两份 Normality 表，n=10<50 盯第一行 W，P=0.8007 和 0.9737 全都大于 0.10，正态过关！第2步：直接跳到 TTEST 表最底下的 Equality of Variances，Folded F = 1.92，Pr > F = 0.3461 > 0.10，方差齐过关！第3步：回到中间表读第一行 Pooled（Equal），t = 0.44，Pr > |t| = 0.6685 > 0.05，不拒绝 H₀，结论写“尚不能认为两组人尾加压素Ⅱ水平有差别”。\n【避坑提醒】千万不要因为两行 t 值都是 0.44 就随手抄了第二行的 P = 0.6691！方差齐必须抄 Pooled 行的 0.6685，抄错行直接扣分！"
      },
      {
        id: "sz-c2",
        no: "真题大题 2",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "2024真题·方差分析+SNK",
        stem: "【苏大真题全还原·例 2 + SNK】为研究母亲妊娠期吸烟状态与婴儿出生体重（kg）的关系，将产妇分为 4 组：不吸烟者（group=1, n=11）、戒烟者（group=2, n=10）、每日<1包（group=3, n=10）、每日≥1包（group=4, n=8），总 N = 39。SAS 运行 `proc univariate normal` 与 `proc anova`（含 `means C / hovtest snk;`）输出如下。请完成正态性、方差齐性、方差分析及 SNK 两两比较判读。",
        sasOutput: "---------------- 4 组正态性检验 (Shapiro-Wilk, n 均 < 50) ----------------\ngroup=1 (n=11): W = 0.987045,  Pr < W = 0.9944\ngroup=2 (n=10): W = 0.958381,  Pr < W = 0.7673\ngroup=3 (n=10): W = 0.898575,  Pr < W = 0.2113\ngroup=4 (n=8) : W = 0.962656,  Pr < W = 0.8350\n\n                              The ANOVA Procedure\n              Levene's Test for Homogeneity of x Variance\n               ANOVA of Squared Deviations from Group Means\n\nSource          DF   Sum of Squares   Mean Square   F Value   Pr > F\nc                3           0.0637        0.0212      0.51   0.6808\nError           35           1.4703        0.0420\n\n                            Dependent Variable: x\nSource          DF   Sum of Squares   Mean Square   F Value   Pr > F\nModel            3       3.39931702    1.13310567      8.29   0.0003\nError           35       4.78427273    0.13669351\nCorrected Total 38       8.18358974\n\n                  Student-Newman-Keuls Test for x (α=0.05)\n       Means with the same letter are not significantly different.\n               SNK Grouping        Mean     N    c\n                    A             3.409    11    1\n                    A\n                    A             3.260    10    2\n                    B             2.740    10    3\n                    B\n                    B             2.688     8    4",
        formula: "三步法：① 4组正态性（n<50 看 W，α=0.10）→ ② Levene 方差齐性（α=0.10）→ ③ ANOVA F 检验（α=0.05）→ ④ SNK 同字母/同竖线无差异",
        template: "1. 正态性检验：4 组样本量均 n < 50，看 Shapiro-Wilk（W 检验），4 组 P 值分别为 0.9944、0.7673、0.2113、0.8350，均大于 α = 0.10，认为 4 组总体均服从正态分布。\n2. 方差齐性检验：Levene 检验得 F = {{0}}，P = {{1}} > 0.10，按 α = 0.10 水准认为 4 组总体方差齐，满足方差分析前提条件。\n3. 方差分析（ANOVA）：Model 自由度 ν₁ = 3，Error 自由度 ν₂ = {{2}}，F = {{3}}，P = {{4}} < 0.05；按 α = 0.05 水准，拒绝 H₀，认为 4 种吸烟状态下婴儿出生体重的总体均数 {{5}}。\n4. SNK-q 两两比较：标有相同字母（或在同一竖线下）的组间差异无统计学意义，故第 1 组与第 2 组间（同为 A）差异无统计学意义，第 3 组与第 4 组间（同为 B）差异无统计学意义；而不吸烟/戒烟组（1、2 组）婴儿出生体重均显著 {{6}} 妊娠期继续吸烟组（3、4 组）。",
        blanks: [
          { label: "Levene F 值", answer: "0.51", accept: ["0.51"], hint: "看 Levene 表 F Value" },
          { label: "Levene P 值", answer: "0.6808", accept: ["0.6808", "0.681"], hint: "看 Levene 表 Pr > F" },
          { label: "组内误差自由度", answer: "35", accept: ["35"], hint: "N - k = 39 - 4" },
          { label: "ANOVA F 值", answer: "8.29", accept: ["8.29"], hint: "看 Model 行 F Value" },
          { label: "ANOVA P 值", answer: "0.0003", accept: ["0.0003"], hint: "看 Model 行 Pr > F" },
          { label: "多组总体均数结论", answer: "不全相等", accept: ["不全相等", "不全等", "不全等或全不等", "不完全相等"], hint: "千万别写成全不相等" },
          { label: "专业方向结论", answer: "高于", accept: ["高于", "大于", "重于"], hint: "3.41/3.26 vs 2.74/2.69" }
        ],
        fullAnswer: "（1）正态性检验：4 组样本量均小于 50，用 W 检验，4 组 P 值（0.9944、0.7673、0.2113、0.8350）均 > 0.10，服从正态分布。\n（2）方差齐性检验：Levene 检验 F = 0.51，P = 0.6808 > 0.10，方差齐，满足 ANOVA 条件。\n（3）方差分析：F = 8.29（ν₁=3, ν₂=35），P = 0.0003 < 0.05，按 α = 0.05 水准拒绝 H₀，4 个总体均数不全相等。\n（4）SNK-q 两两比较：同字母（同竖线）组间无差异，即 1 组与 2 组无差异、3 组与 4 组无差异；但 1、2 组（A）均显著高于 3、4 组（B），提示妊娠期吸烟会显著降低婴儿出生体重，而孕前或孕期戒烟有助于改善出生体重。",
        analysis: "【一句话秒懂】方差分析“四步连招”：4 组 W 全 > 0.10 → Levene F=0.51, P=0.6808 > 0.10 → ANOVA F=8.29, P=0.0003 < 0.05（不全相等）→ SNK 同字母无差异、不同字母有差异！\n【手把手拆解】第1步：查 4 组正态性，W 检验 P 全大于 0.10；第2步：查 Levene 表（注意不是看 ANOVA 表！），F = 0.51，P = 0.6808 > 0.10，方差齐；第3步：查下方 ANOVA 表的 Model 行，F = 1.1331/0.1367 = 8.29，P = 0.0003 < 0.05，拒绝 H₀，注意结论必须写“不全相等（或不全等）”；第4步：看 SNK 表，凡是共享同一个字母（或连在同一条竖线下）的两组就没差异（1与2无差异、3与4无差异），字母完全不重合的两组就有差异（1、2组显著高于3、4组）。\n【避坑提醒】① 千万别把 Levene 表的 F = 0.51 和 ANOVA 表的 F = 8.29 写反！Levene 查方差齐性，ANOVA Model 行才查均数差异；② ANOVA 拒绝 H₀ 后只能写“总体均数不全相等”，绝对不能写“各组均数两两均不相等”！"
      },
      {
        id: "sz-c3",
        no: "真题大题 3",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "2024真题·四格表校正卡方手算",
        stem: "【苏大真题全还原·例 3（手算+SAS读图）】某医生观察冠心软胶囊（治疗组，n₁=35：有效 32 例、无效 3 例，有效率 91.43%）与复方丹参片（对照组，n₂=20：有效 13 例、无效 7 例，有效率 65.00%）治疗冠心病心绞痛的疗效，总 N = 55。SAS `proc freq; tables r*c / chisq expect; weight f; run;` 输出如下。请结合手算公式与 SAS 输出完成判读。",
        sasOutput: "                              Table of r by c\n        r(组别)      c=1(有效)     c=2(无效)     Total\n        1(治疗组)         32            3          35\n          Expected    28.636       6.3636\n          Row Pct      91.43         8.57\n        2(对照组)         13            7          20\n          Expected    16.364       3.6364\n          Row Pct      65.00        35.00\n        Total             45           10          55\n\n                     Statistics for Table of r by c\nStatistic                     DF       Value        Prob\nChi-Square                     1      5.9758      0.0145\nLikelihood Ratio Chi-Square    1      5.7819      0.0162\nContinuity Adj. Chi-Square     1      4.3313      0.0374\nMantel-Haenszel Chi-Square     1      5.8671      0.0154\n\nWARNING: 25% of the cells have expected counts less than 5.\n         Chi-Square may not be a valid test.",
        formula: "T_min = (20×10)/55 = 3.6364；N≥40 且 1≤T<5 用连续性校正：χ²_c = (|ad−bc|−n/2)²n / [(a+b)(c+d)(a+c)(b+d)]；必背 χ²_{0.05,1} = 3.84",
        template: "1. 资料类型与方法选择：本资料为完全随机设计四格表资料，总例数 N = 55 ≥ 40，但对照组无效格子的理论频数 T₂₂ = (20×10)/55 = {{0}}（满足 1 ≤ T < 5），故必须采用 {{1}} 卡方检验。\n2. 手算代入与 SAS 核对：|ad − bc| = |32×7 − 3×13| = {{2}}，代入校正公式 χ²_c = (185 − 55/2)² × 55 / (35×20×45×10) = {{3}}（与 SAS 表中第三行 Continuity Adj. Chi-Square 一致），DF = 1，P = {{4}}。\n3. 临界值对比与结论：因为 χ²_c = 4.3313 > 必背临界值 χ²_{0.05, 1} = {{5}}（且 SAS 给出 P = 0.0374 < 0.05），按 α = 0.05 水准拒绝 H₀；结合两组实际有效率（91.43% > 65.00%），认为冠心软胶囊治疗冠心病心绞痛的临床疗效 {{6}} 复方丹参片。",
        blanks: [
          { label: "最小理论频数", answer: "3.64", accept: ["3.64", "3.6364", "3.636"], hint: "20×10/55" },
          { label: "选用卡方方法", answer: "连续性校正", accept: ["连续性校正", "校正", "连续校正"], hint: "1 ≤ T < 5" },
          { label: "交叉乘积差绝对值", answer: "185", accept: ["185"], hint: "224 - 39" },
          { label: "校正卡方值", answer: "4.3313", accept: ["4.3313", "4.33"], hint: "看 Continuity Adj. Chi-Square" },
          { label: "校正卡方 P 值", answer: "0.0374", accept: ["0.0374", "0.037"], hint: "看第三行 Prob" },
          { label: "必背卡方临界值", answer: "3.84", accept: ["3.84", "3.841"], hint: "ν=1, α=0.05" },
          { label: "专业结论方向", answer: "优于", accept: ["优于", "好于", "高于"], hint: "91.43% vs 65.00%" }
        ],
        fullAnswer: "1. 建立假设：H₀: π₁ = π₂（两种药物总体有效率无差别），H₁: π₁ ≠ π₂，α = 0.05。\n2. 选方法与计算：N = 55 ≥ 40，但 T₂₂ = 20×10/55 = 3.64（1 ≤ T < 5），故采用连续性校正卡方公式：χ²_c = (|32×7 − 3×13| − 55/2)² × 55 / (35×20×45×10) = (185 − 27.5)² × 55 / 315000 = 4.3313（SAS 输出 Continuity Adj. Chi-Square = 4.3313，P = 0.0374）。\n3. 结论：χ²_c = 4.3313 > χ²_{0.05, 1} = 3.84（P = 0.0374 < 0.05），按 α = 0.05 水准拒绝 H₀；结合有效率 91.43% > 65.00%，认为冠心软胶囊疗效优于复方丹参片。",
        analysis: "【一句话秒懂】四格表先扫理论频数！看到 T₂₂ = 3.64 < 5 且 N = 55 ≥ 40，手算套校正公式、读图盯第三行 Continuity Adj. Chi-Square（4.3313, P=0.0374），跟 3.84 比大小！\n【手把手拆解】第1步：检查最小理论频数 T₂₂ = 20×10/55 = 3.6364，落在 [1, 5) 之间，且 SAS 底部明确报了 WARNING，锁定连续性校正卡方。第2步：手算验证：ad = 32×7 = 224，bc = 3×13 = 39，|ad−bc| = 185，减去 n/2 = 27.5 得 157.5，平方乘 55 除以 (35×20×45×10 = 315000) 精准等于 4.3313！第3步：4.3313 > 3.84 且 P = 0.0374 < 0.05，拒绝 H₀，最后一定要补一句“结合实际有效率 91.43% > 65.00%，治疗组更优”。\n【避坑提醒】① 切忌盲目抄第一行 Pearson 卡方 5.9758！② 别忘了写临床方向结论，光写“两组疗效不同”不写“谁更好”可能会被扣 1 分！"
      },
      {
        id: "sz-c4",
        no: "真题大题 4",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "2024真题·等级资料秩和检验",
        stem: "【苏大真题全还原·例 4】研究者观察肝舒贴穴位敷贴（r=1, n=30）与常规治疗（r=2, n=30）缓解肝癌区疼痛的疗效，疗效为单向有序等级资料（c=1 完全缓解、2 明显缓解、3 中度缓解、4 轻度缓解、5 无效；秩次越高代表效果越差）。SAS 运行 `proc npar1way wilcoxon; class r; var c; freq f; run;` 结果如下。请按“五件套”模板完成读图分析。",
        sasOutput: "                             The NPAR1WAY Procedure\n               Wilcoxon Scores (Rank Sums) for Variable c\n                            Classified by Variable r\n\n                        Sum of       Expected       Std Dev          Mean\n       r        N       Scores       Under H0      Under H0         Score\n       1       30        779.0          915.0     65.680273     25.966667\n       2       30       1051.0          915.0     65.680273     35.033333\n\n                      Average scores were used for ties.\n\n                           Wilcoxon Two-Sample Test\n                         Statistic          779.0000\n\n                         Normal Approximation\n                         Z                   -2.0630\n                         One-Sided Pr <  Z    0.0196\n                         Two-Sided Pr > |Z|   0.0391\n\n                             Kruskal-Wallis Test\n                         Chi-Square           4.2875\n                         DF                        1\n                         Pr > Chi-Square      0.0384",
        formula: "成组非参数五件套：T（Statistic）、Z（Normal Approximation）、Two-Sided P、α=0.05、结合 Mean Score 的专业结论",
        template: "1. 方法选择：两组比较的结局指标为单向有序 {{0}} 资料，应选用非参数检验——成组两样本 {{1}} 秩和检验（也可采用 CMH 平均评分检验）。\n2. 读图五件套提取：由 Wilcoxon Two-Sample Test 表得，第 1 组秩和统计量 T = {{2}}，经连续性校正的正态近似 Z = {{3}}，双侧 P 值（Two-Sided Pr > |Z|）= {{4}}。\n3. 统计推断与专业结论：按双侧 α = 0.05 水准，P = 0.0391 < 0.05，{{5}} H₀，认为两种方法缓解肝癌区疼痛的效果差异有统计学意义；因编码 1~5 代表疗效由好到差（秩次越高效果越差），而肝舒贴组平均秩次（Mean Score）为 {{6}}，小于常规治疗组的 35.03，故认为肝舒贴穴位敷贴的止痛疗效优于常规治疗。",
        blanks: [
          { label: "资料类型", answer: "等级", accept: ["等级", "等级资料", "有序分类"], hint: "完全缓解→无效" },
          { label: "非参数检验名称", answer: "Wilcoxon", accept: ["Wilcoxon", "wilcoxon", "威尔科克森"], hint: "英文名称" },
          { label: "秩和统计量 T", answer: "779.0000", accept: ["779.0000", "779.0", "779"], hint: "看 Statistic" },
          { label: "正态近似 Z 值", answer: "-2.0630", accept: ["-2.0630", "-2.063", "-2.06"], hint: "保留负号" },
          { label: "双侧 P 值", answer: "0.0391", accept: ["0.0391", "0.039"], hint: "看 Two-Sided Pr > |Z|" },
          { label: "假设检验决定", answer: "拒绝", accept: ["拒绝"], hint: "P < 0.05" },
          { label: "1组平均秩次", answer: "25.97", accept: ["25.97", "25.966667", "25.967", "26.0"], hint: "看 Mean Score 第一行" }
        ],
        fullAnswer: "1. 建立假设：H₀: 两种治疗病人肝区疼痛缓解总体分布无差异；H₁: 两种治疗病人肝区疼痛缓解总体分布有差异；双侧 α = 0.05。\n2. 选方法与读图：本资料为完全随机设计的等级资料，采用 Wilcoxon 秩和检验。由 SAS 输出得秩和统计量 T = 779.0000，正态近似 Z = −2.0630，双侧 P = 0.0391 < 0.05。\n3. 结论：按 α = 0.05 水准拒绝 H₀，差异有统计学意义。因 1=完全缓解至 5=无效，秩次越高效果越差，肝舒贴组（1 组）平均秩次 25.97 小于常规治疗组（2 组）平均秩次 35.03，故肝舒贴组疗效优于常规治疗组。",
        analysis: "【一句话秒懂】单向有序等级资料找 Wilcoxon 秩和检验！抄齐“T=779、Z=-2.0630、双侧P=0.0391、α=0.05、平均秩次 25.97 < 35.03 肝舒贴更优”五件套！\n【手把手拆解】第1步：看清结局是“完全缓解→无效”的等级资料，不能做普通 R×C 卡方（卡方丢失了等级顺序信息），必须用秩和检验。第2步：在 Wilcoxon Two-Sample Test 中抄 T = 779.0000，在 Normal Approximation 中抄 Z = -2.0630 和 Two-Sided Pr > |Z| = 0.0391。第3步：判方向！看编码 `1=完全缓解, ..., 5=无效`，数字越小疗效越好，所以 Mean Score 越小（25.97 < 35.03）的一组疗效越好！\n【避坑提醒】千万别看到平均秩次“25.97 < 35.03”就想当然以为 1 组比 2 组差！一定要看清变量编码方向：本题 1 是完全缓解、5 是无效，所以平均秩次小反而是疗效好！"
      },
      {
        id: "sz-c5",
        no: "真题大题 5",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "2024真题·Logistic回归读图",
        stem: "【苏大真题全还原·例 5】某病例对照研究探讨体育运动（x1：运动=1, 不运动=0）与吸烟（x2：吸烟=1, 不吸烟=0）和冠心病（y：有=1, 无=0）的关系。SAS 运行 `proc logistic descending; model y = x1 x2 / risklimits; freq f; run;` 输出如下。请写出 Logistic 回归方程、Wald 检验结果及 OR（95%CI）专业解释。",
        sasOutput: "                             The LOGISTIC Procedure\n                     Analysis of Maximum Likelihood Estimates\n                                Standard          Wald\nParameter    DF    Estimate       Error    Chi-Square    Pr > ChiSq\nIntercept     1     -0.4350      0.3452        1.5882        0.2076\nx1            1     -1.4685      0.5756        6.5082        0.0107\nx2            1      1.7816      0.5188       11.7949        0.0006\n\n                             Odds Ratio Estimates\n                                 Point          95% Wald\n                Effect        Estimate      Confidence Limits\n                x1               0.230       0.075       0.712\n                x2               5.939       2.149      16.417\n\n           Association of Predicted Probabilities and Observed Responses\n             Percent Concordant     61.7    Somers' D    0.480\n             Percent Discordant     13.8    Gamma        0.635\n             Percent Tied           24.5    Tau-a        0.243\n             Pairs                  1764    c            0.740",
        formula: "Logit(P) = β₀ + β₁x₁ + β₂x₂；OR = e^β；OR > 1 且 95%CI 不含 1 为危险因素，OR < 1 且 95%CI 不含 1 为保护因素",
        template: "1. Logistic 回归方程：因程序使用了 `descending` 选项（对 y=1 患病建模），由最大似然估计表得方程为 Logit(P) = -0.4350 {{0}} x₁ + {{1}} x₂。\n2. 体育运动（x₁）分析：偏回归系数 b₁ = -1.4685，Wald χ² = {{2}}，P = 0.0107 < 0.05，OR = {{3}}（95%CI：0.075~0.712，区间不包含 1）；说明在控制吸烟因素后，经常参加体育锻炼是冠心病的 {{4}} 因素，可使发病风险显著降低。\n3. 吸烟（x₂）分析：偏回归系数 b₂ = 1.7816，Wald χ² = 11.7949，P = 0.0006 < 0.05，OR = {{5}}（95%CI：2.149~16.417）；说明在控制运动因素后，吸烟是冠心病的危险因素，吸烟者患冠心病的风险是不吸烟者的 5.94 倍（风险显著增加约 4.94 倍）。\n4. 模型区分度：表中一致性统计量 c = {{6}}（相当于 ROC 曲线下面积 AUC），提示该模型区分能力较好。",
        blanks: [
          { label: "x1 偏回归系数", answer: "-1.4685", accept: ["-1.4685", "- 1.4685", "−1.4685"], hint: "注意负号" },
          { label: "x2 偏回归系数", answer: "1.7816", accept: ["1.7816"], hint: "看 Estimate 列" },
          { label: "x1 的 Wald 卡方", answer: "6.5082", accept: ["6.5082", "6.508", "6.51"], hint: "看 Wald Chi-Square 列" },
          { label: "x1 的 OR 值", answer: "0.230", accept: ["0.230", "0.23"], hint: "e^(-1.4685)" },
          { label: "x1 作用性质", answer: "保护", accept: ["保护", "保护性"], hint: "OR < 1" },
          { label: "x2 的 OR 值", answer: "5.939", accept: ["5.939", "5.94"], hint: "e^(1.7816)" },
          { label: "c 统计量", answer: "0.740", accept: ["0.740", "0.74"], hint: "看最底表右下角 c" }
        ],
        fullAnswer: "1. 回归方程：Logit(P) = −0.4350 − 1.4685x₁ + 1.7816x₂。\n2. 体育运动（x₁）：Wald χ² = 6.5082，P = 0.0107 < 0.05，OR = 0.230（95%CI: 0.075~0.712），为显著保护因素：与不运动者相比，经常参加体育锻炼的对象患冠心病的风险显著降低（约为不运动者的 0.23 倍）。\n3. 吸烟（x₂）：Wald χ² = 11.7949，P = 0.0006 < 0.05，OR = 5.939（95%CI: 2.149~16.417），为显著危险因素：与不吸烟者相比，吸烟者患冠心病的风险显著增加 4.94 倍（约为不吸烟者的 5.94 倍）。\n4. 模型预测能力：c = 0.740（> 0.7），模型区分度较好。",
        analysis: "【一句话秒懂】Logistic 读图抓三块：Estimate 写方程、Wald χ² 和 P 判显著、OR 与 95%CI 判“保护(<1)还是危险(>1)”！\n【手把手拆解】第1步：抄第一张表 Estimate 列写出方程 Logit(P) = -0.4350 - 1.4685x₁ + 1.7816x₂，确认 x1、x2 的 Pr > ChiSq 均 < 0.05（均有统计学意义）。第2步：抄第二张表 OR 与 95%CI：x1 的 OR = 0.230（0.075~0.712），小于 1 且区间跨不过 1 → 保护因素；x2 的 OR = 5.939（2.149~16.417），大于 1 且区间跨不过 1 → 危险因素。第3步：注意苏大例 5 规范文字表述——OR = 5.94 可以说“是不吸烟者的 5.94 倍”或“风险增加 4.94 倍（5.94 − 1）”，两者千万别说串！\n【避坑提醒】① `proc logistic descending;` 非常关键，SAS 默认对 y=0 建模，只有加了 `descending` 才是对 y=1（患病）建模！② 写保护/危险结论时，务必带上“控制另一因素后”及 OR 和 95%CI 数值！"
      },
      {
        id: "sz-c6",
        no: "真题大题 6",
        type: "cloze",
        category: "计算分析题（SAS读图）",
        tag: "2024真题·生存分析与Cox回归",
        stem: "【苏大真题全还原·例 19-5】为探索某恶性肿瘤的预后影响因素，收集 69 例患者的生存时间 t（月）、结局 y（1=死亡, 0=删失）及年龄、性别（gender：1=男, 0=女）、不良染色体、gene1~gene3 等变量。SAS 运行 `proc phreg data=cancer; model t*y(0)=age gender chr gene1 gene2 gene3 / risklimits selection=stepwise sle=0.05 sls=0.05; run;` 输出如下。请完成全局检验与多因素 Cox 模型 HR 解释。",
        sasOutput: "                              The PHREG Procedure\n                     Testing Global Null Hypothesis: BETA=0\nTest                 Chi-Square       DF     Pr > ChiSq\nLikelihood Ratio        21.0784        2         <.0001\nScore                   20.0034        2         <.0001\nWald                    17.1213        2         0.0002\n\n                     Analysis of Maximum Likelihood Estimates\n           Parameter   Standard   Chi-Square   Pr > ChiSq   Hazard   95% Hazard Ratio\nVariable    Estimate      Error   (LR/Wald)                 Ratio    Confidence Limits\ngender      -1.70084    0.46255      13.5208       0.0002    0.183     0.074     0.452\ngene2        0.82627    0.38720       4.5536       0.0328    2.285     1.070     4.880",
        formula: "h(t, X) = h₀(t)·exp(β₁X₁ + β₂X₂ + ...)；HR（RR）= e^β；生存资料单因素组间比较用 Log-Rank 检验，多因素用 Cox 回归",
        template: "1. 生存资料分析思路与程序解读：生存资料因含有 {{0}} 数据（未观察到终点事件，本例以 `y(0)` 指定），单因素组间生存率比较常用 Kaplan-Meier 法配 {{1}} 检验，多因素分析采用 Cox 比例风险回归模型（`PROC PHREG`）。\n2. 模型全局假设检验：似然比检验 χ² = {{2}}（P < 0.0001）、得分检验 χ² = 20.0034（P < 0.0001）、Wald 检验 χ² = 17.1213（P = 0.0002），三种全局检验均有统计学意义，说明入选的 2 个自变量总体上对生存时间有显著影响。\n3. 性别（gender，1=男, 0=女）：β = -1.70084，P = {{3}} < 0.05，HR = e^(-1.70084) = {{4}}（95%CI：0.074~0.452）；说明在控制 gene2 后，男性患者的死亡风险是女性的 0.183 倍（即 {{5}} 患者死亡风险更高）。\n4. 基因 2（gene2，1=突变型, 0=野生型）：β = 0.82627，P = 0.0328 < 0.05，HR = {{6}}（95%CI：1.070~4.880）；说明在控制性别后，gene2 突变型比野生型的死亡风险显著增加 1.285 倍，是肿瘤预后的独立危险因素。",
        blanks: [
          { label: "生存资料特有数据", answer: "删失", accept: ["删失", "截尾", "删失值", "删失数据"], hint: "失访或研究结束仍存活" },
          { label: "生存曲线组间比较方法", answer: "Log-Rank", accept: ["Log-Rank", "log-rank", "Log-rank", "时序检验", "对数秩"], hint: "KM 曲线配哪个检验" },
          { label: "似然比全局卡方", answer: "21.0784", accept: ["21.0784", "21.08"], hint: "看 Likelihood Ratio 行" },
          { label: "gender 的 P 值", answer: "0.0002", accept: ["0.0002"], hint: "看 gender 行 Pr > ChiSq" },
          { label: "gender 的 HR 值", answer: "0.183", accept: ["0.183"], hint: "看 Hazard Ratio 列" },
          { label: "高风险性别", answer: "女性", accept: ["女性", "女"], hint: "男性是女性的 0.183 倍" },
          { label: "gene2 的 HR 值", answer: "2.285", accept: ["2.285", "2.29"], hint: "e^(0.82627)" }
        ],
        fullAnswer: "1. 生存资料含删失数据（`y(0)` 表示 0 为删失），单因素组间比较用 Log-Rank 检验，多因素筛选建模用 Cox 比例风险回归（PROC PHREG）。\n2. 全局检验：Likelihood Ratio χ² = 21.0784（P < 0.0001）、Score χ² = 20.0034（P < 0.0001）、Wald χ² = 17.1213（P = 0.0002），模型整体有统计学意义。\n3. 因素解释（HR = e^β）：\n  ① gender（1=男, 0=女）：β = −1.70084，P = 0.0002 < 0.05，HR = 0.183（95%CI: 0.074~0.452），控制 gene2 后男性死亡风险仅为女性的 0.183 倍，女性死亡风险更高；\n  ② gene2（1=突变型, 0=野生型）：β = 0.82627，P = 0.0328 < 0.05，HR = 2.285（95%CI: 1.070~4.880），控制性别后 gene2 突变型比野生型死亡风险增加 1.285 倍（为野生型的 2.285 倍），是独立危险因素。",
        analysis: "【一句话秒懂】Cox 回归读图跟 Logistic 如出一辙：全局看三卡方，单变量看 P 和 HR（= e^β），HR < 1 风险低、HR > 1 风险高！\n【手把手拆解】第1步：看懂语句 `model t*y(0)=...`，括号里的 `0` 代表删失（未死亡），所以模型是在预测 `y=1`（死亡）的风险。第2步：看全局检验表（Testing Global Null Hypothesis），似然比、得分、Wald 三个 P 全小于 0.05，说明模型整体有效。第3步：逐个翻译入选变量——`gender` 编码 1=男、0=女，β = -1.70084 < 0、HR = 0.183 < 1，说明 1（男）相对 0（女）风险更低（仅为 0.183 倍），反过来就是女性风险更高；`gene2` 编码 1=突变、0=野生，β = 0.82627 > 0、HR = 2.285 > 1，说明突变型死亡风险是野生型的 2.285 倍（增加 2.285 − 1 = 1.285 倍）。\n【避坑提醒】① 一定先看清变量赋值（1 是谁、0 是谁）再下结论，否则男女风险极易说反！② 牢记四班重点常考公式：Cox 模型中偏回归系数 β 与风险比 HR（RR）的关系为 `HR = exp(β)`（β > 0 时 HR > 1，β < 0 时 HR < 1）。"
      }
    ]
  }
);
