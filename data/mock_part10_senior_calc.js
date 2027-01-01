/**
 * 学长整理「统计计算分析题 60 分考试重点」去重增量题库（共 5 题，自动合并至「期末模拟题」对应章节）
 * 严格对照现有全库（含 mock_part5_suzhou.js、mock_part6_classroom.js、mock_part7_ppt.js 等）去重：
 * - 跳过完全重复的 2 道真题（例 2 人尾加压素Ⅱ两独立样本 t 检验 = sz-c1；例 4 孕妇吸烟婴儿体重方差分析 = sz-c2）
 * - 完整新增 4 道未收录的高频 SAS 读图/手算大题（例 1、例 3、例 5、例 6）+ 1 道学长独家 60 分通用踩分模板与分流读图综合题
 * - 已按科学标准与苏州大学口径修正原文档中的多处公式与结论笔误
 */
(function () {
  window.MOCK_CHAPTERS = window.MOCK_CHAPTERS || [];

  function appendToMockChapter(chId, fallbackTitle, fallbackSummary, newQuestions) {
    var ch = null;
    for (var i = 0; i < window.MOCK_CHAPTERS.length; i++) {
      if (window.MOCK_CHAPTERS[i].id === chId) {
        ch = window.MOCK_CHAPTERS[i];
        break;
      }
    }
    if (!ch) {
      ch = {
        id: chId,
        title: fallbackTitle,
        examTag: "考纲重点·学长60分",
        summary: fallbackSummary,
        questions: []
      };
      window.MOCK_CHAPTERS.push(ch);
    }
    for (var j = 0; j < newQuestions.length; j++) {
      ch.questions.push(newQuestions[j]);
    }
  }

  // ==================== 第三章 数值变量资料的统计描述（+1 题：例 1 正态性检验与描述指标选型） ====================
  appendToMockChapter(3, "第三章 数值变量资料的统计描述", "正态性检验与统计描述指标", [
    {
      id: "snr-ch3-c1",
      type: "cloze",
      category: "SAS读图（计算分析题·学长60分重点）",
      tag: "学长例1·正态性K-S检验与描述统计量",
      stem: "【学长60分重点·例 1（教材第 26 页练习题 2）】某医生对某医院产科某月 100 个顺产婴儿的出生身长（cm）整理成数据库，使用 SAS `PROC UNIVARIATE NORMAL;` 进行了正态性检验与统计描述，部分输出结果如下。请回答下列问题（写出检验统计量、P 值，并作出推断结论）：\n（1）婴儿身长是否服从正态分布（检验水准 α = 0.10）？\n（2）根据（1）的结果，写出合适的统计量描述该样本身长的平均水平和离散程度（并说明若偏态分布时应如何改选）。",
      sasOutput:
        "                      Tests for Normality\n" +
        "Test                  --Statistic---    -----p Value------\n" +
        "Shapiro-Wilk          W     0.987362    Pr < W      0.4624\n" +
        "Kolmogorov-Smirnov    D     0.077667    Pr > D      0.1415\n" +
        "Cramer-von Mises      W-Sq  0.06921     Pr > W-Sq  >0.2500\n" +
        "Anderson-Darling      A-Sq  0.39579     Pr > A-Sq  >0.2500\n\n" +
        "                   Basic Statistical Measures\n" +
        "         Location                    Variability\n" +
        "Mean         49.26000       Std Deviation          3.74603\n" +
        "Median       49.00000       Variance              14.03273\n" +
        "Mode         49.00000       Range                 17.00000\n" +
        "                            Interquartile Range    5.00000",
      formula: "苏大口径正态性检验（α = 0.10）：n ≤ 50 看 Shapiro-Wilk（W 越接近 1 越正态）；n > 50 看 Kolmogorov-Smirnov（D 越接近 0 越正态）；P > 0.10 不拒绝 H₀（服从正态分布）。",
      template: "1. 正态性检验方法选择：本题样本量 n = 100 > 50，故应选用 {{0}} 检验（而非 Shapiro-Wilk）。\n2. 读图与推断：由 Tests for Normality 表得统计量 D = {{1}}，P = {{2}} > 0.10；按 α = 0.10 水准不拒绝 H₀，认为该 100 名顺产婴儿出生身长服从正态分布。\n3. 统计描述指标：因资料服从正态分布，平均水平用算术均数 Mean = {{3}} cm，离散程度用标准差 Std Deviation = {{4}} cm（或方差 Variance = 14.03）。\n4. 备选防变题模板：若假设某题判定为偏态分布，则平均水平应改用中位数 Median = {{5}} cm，离散程度改用四分位数间距 IQR（Q₃−Q₁）= {{6}} cm（或极差 Range = 17.00 cm）。",
      blanks: [
        { label: "正态检验方法", answer: "Kolmogorov-Smirnov", accept: ["Kolmogorov-Smirnov", "K-S", "KS", "D检验", "K-S检验"], hint: "n > 50 看哪一行" },
        { label: "K-S 统计量 D", answer: "0.0777", accept: ["0.0777", "0.077667", "0.078"], tol: 0.001, hint: "四舍五入保留4位" },
        { label: "K-S 检验 P 值", answer: "0.1415", accept: ["0.1415"], tol: 0.001, hint: "看 Pr > D" },
        { label: "算术均数 Mean", answer: "49.26", accept: ["49.26", "49.26000"], tol: 0.02, hint: "正态平均水平" },
        { label: "标准差 SD", answer: "3.75", accept: ["3.75", "3.746", "3.74603"], tol: 0.02, hint: "正态离散程度" },
        { label: "中位数 Median", answer: "49.00", accept: ["49.00", "49", "49.0", "49.00000"], tol: 0.02, hint: "偏态平均水平" },
        { label: "四分位数间距 IQR", answer: "5.00", accept: ["5.00", "5", "5.0", "5.00000"], tol: 0.02, hint: "偏态离散程度" }
      ],
      fullAnswer: "（1）正态性检验：建立假设 H₀：该资料服从正态分布，H₁：不服从正态分布，α = 0.10。因样本量 n = 100 > 50，选用 Kolmogorov-Smirnov（K-S）检验，得 D = 0.0777（0.077667），P = 0.1415 > 0.10，不拒绝 H₀，认为该 100 名顺产婴儿出生身长服从正态分布。（若 n ≤ 50 则看 Shapiro-Wilk：W = 0.9874, P = 0.4624 > 0.10。）\n（2）统计描述：资料服从正态分布，宜用算术均数与标准差（或方差）描述：Mean = 49.26 cm，SD = 3.75 cm（或 Var = 14.03）。（若为偏态分布，则改用中位数 Median = 49.00 cm 与四分位数间距 Q₃−Q₁ = 5.00 cm。）",
      analysis: "【一句话秒懂】看到 n = 100 先别顺手抄第一行 Shapiro-Wilk！n > 50 必须往下跳一行读 Kolmogorov-Smirnov（D = 0.0777, P = 0.1415 > 0.10），正态就抄 Mean 和 Std Deviation！\n【手把手拆解】第 1 步判断样本量：n = 100 > 50 → 锁定第 2 行 `Kolmogorov-Smirnov`，D 值越接近 0 越正态（0.0777），P = 0.1415 > α(0.10) → 服从正态分布；第 2 步认识 Basic Statistical Measures 英文词典：`Mean` 算术均数、`Std Deviation` 标准差、`Variance` 方差（正态三件套）；`Median` 中位数、`Interquartile Range` 四分位数间距、`Range` 极差（偏态三件套）。\n【避坑提醒】① 学长原文档将 K-S 检验笔误打成了“K-W 检验”，且把过程步拼成 `proc univarate`，正确写法为 **K-S 检验**与 **`PROC UNIVARIATE NORMAL;`**；② 规范结论请写“不拒绝 H₀”，避免写成“接受 H₀，拒绝 H₁”。"
    }
  ]);

  // ==================== 第九章 t 检验（+2 题：例 3 配对设计 t 检验 + 学长60分通用踩分模板与SAS分流读图） ====================
  appendToMockChapter(9, "第九章 两组数值变量资料均数比较的 t 检验", "配对设计SAS读图与60分大题通用分流模板", [
    {
      id: "snr-ch9-c1",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      sasImages: [
        { src: "images/sas/ch09_p180_paired_t.png", caption: "教材 P180 · 例 9-2 配对 t 检验（Tests for Location: Mu0=0）SAS 原图" }
      ],
      sasOutputDefaultOpen: true,
      tag: "学长例3·配对设计25(OH)D水平比较",
      stem: "【学长60分重点·例 3（教材例 9-2）】为研究补充维生素 D（VD₃）对绝经后妇女血中 25(OH)D 水平（nmol/L）的影响，对 25 名绝经后妇女每日口服 2000 IU VD₃，持续 1 年，测量服药前（x1）和服用 1 年后（x2）的血中 25(OH)D 水平（部分数据见下表）。\n\n| 编号 | 服药前 x1 | 一年后 x2 | 编号 | 服药前 x1 | 一年后 x2 |\n| --- | --- | --- | --- | --- | --- |\n| 1 | 64.2 | 122.1 | 14 | 54.6 | 100.9 |\n| 2 | 58.3 | 112.0 | 15 | 47.8 | 99.5 |\n| 3 | 89.9 | 102.4 | 16 | 45.9 | 84.5 |\n| 4 | 73.8 | 76.7 | 17 | 49.6 | 60.5 |\n| ... | ... | ... | ... | ... | ... |\n| 24 | 42.2 | 78.8 | 25 | 62.8 | 74.2 |\n\nSAS 令差值 `d = x2 - x1;` 运行 `proc univariate normal; var d; run;` 输出如下。请回答：\n（1）研究设计与资料类型是什么？差值资料是否满足正态性（α = 0.10）？\n（2）应选择什么指标描述差值的平均水平和离散程度？\n（3）比较服药前后血中 25(OH)D 水平有无差别（α = 0.05），并说明若差值非正态时应读表中哪一行？",
      sasOutput:
        "                   Tests for Location: Mu0=0\n" +
        "Test           -Statistic-    -----p Value------\n" +
        "Student's t    t  7.883111    Pr >= |t|   <.0001\n" +
        "Sign           M      11.5    Pr >= |M|   <.0001\n" +
        "Signed Rank    S     161.5    Pr >= |S|   <.0001\n\n" +
        "                      Tests for Normality\n" +
        "Test                  --Statistic---    -----p Value------\n" +
        "Shapiro-Wilk          W      0.95077    Pr < W      0.2609\n" +
        "Kolmogorov-Smirnov    D     0.135046    Pr > D     >0.1500\n" +
        "Cramer-von Mises      W-Sq  0.065581    Pr > W-Sq  >0.2500\n" +
        "Anderson-Darling      A-Sq  0.424441    Pr > A-Sq  >0.2500",
      formula: "① 差值 d = x₂ − x₁ 先查正态（水准 α = 0.10）：n < 50 看 W，P > 0.10 = 满足正态，P ≤ 0.10 = 不满足；② 正式比较（水准 α = 0.05）：正态读 Student's t（ν = n−1），非正态读 Signed Rank S；P ≤ 0.05 = 差异有统计学意义。",
      template: "1. 资料类型与设计：连续型数值变量资料，属于同一组受试者服药前后自身对比的 {{0}} 设计（n = 25 对）。\n2. 差值正态性检验：对子数 n = 25 < 50，看 Shapiro-Wilk，W = {{1}}，P = {{2}} > 0.10，按 α = 0.10 水准认为差值 d 服从正态分布。\n3. 差值描述指标：因差值服从正态分布，选用 {{3}} 描述平均水平，选用标准差（或方差）描述离散程度。\n4. 组间比较与结论：满足正态性故选用配对样本 t 检验，读 Tests for Location 表第 1 行 Student's t，得 t = {{4}}（ν = 24），P {{5}}；按 α = {{6}} 水准拒绝 H₀，认为补充 VD₃ 一年后绝经后妇女血中 25(OH)D 水平显著升高。\n5. 备选分支：若差值 d 不服从正态分布，则应改用配对 Wilcoxon 符号秩检验，读取第 3 行 Signed Rank 的统计量 S = {{7}} 及其 P 值。",
      blanks: [
        { label: "研究设计", answer: "配对", accept: ["配对", "配对设计", "自身前后配对"], hint: "同一批人前后测" },
        { label: "W 统计量", answer: "0.95077", accept: ["0.95077", "0.9508", "0.951"], tol: 0.002, hint: "Shapiro-Wilk" },
        { label: "正态性 P 值", answer: "0.2609", accept: ["0.2609", "0.261", "0.26"], tol: 0.005, hint: "Pr < W" },
        { label: "正态平均指标", answer: "算术均数", accept: ["算术均数", "均数", "Mean"], hint: "正态平均水平" },
        { label: "配对 t 值", answer: "7.883111", accept: ["7.883111", "7.88", "7.883"], tol: 0.02, hint: "Student's t" },
        { label: "t 检验 P 值", answer: "<0.0001", accept: ["<0.0001", "<.0001", "<0.05"], hint: "Pr >= |t|" },
        { label: "主检验水准", answer: "0.05", accept: ["0.05"], tol: 0.001, hint: "主假设检验水准" },
        { label: "符号秩统计量 S", answer: "161.5", accept: ["161.5"], tol: 0.1, hint: "Signed Rank" }
      ],
      fullAnswer: "（1）资料类型为连续型数值变量资料，研究设计为配对设计（自身前后对照，n = 25 对）。差值正态性检验：n = 25 < 50，看 Shapiro-Wilk，W = 0.95077，P = 0.2609 > α = 0.10，不拒绝 H₀，差值 d 服从正态分布。\n（2）差值服从正态分布，用算术均数描述平均水平，用标准差（或方差）描述离散程度。\n（3）配对 t 检验：H₀: μ_d = 0，H₁: μ_d ≠ 0，α = 0.05。由 Tests for Location: Mu0=0 得 t = 7.883111（ν = 24），P < 0.0001 < 0.05，拒绝 H₀，认为补充 VD₃ 一年后绝经后妇女血中 25(OH)D 水平有明显变化（升高）。（注：若差值非正态，则改读 Signed Rank 行 S = 161.5, P < 0.0001。）",
      analysis: "【一句话秒懂】先算前后差值 d = x₂ − x₁，看两张表：下表查差值正不正态（门槛 0.10），上表看服药前后有没有差别（门槛 0.05）。\n【手把手拆解】① 查正态（下表 Tests for Normality）：n = 25 < 50 看 Shapiro-Wilk，W = 0.95077（越接近 1 越正态），P = 0.2609 > 0.10 → 大于门槛说明“不能推翻正态假设”，即差值满足正态分布；② 比前后差异（上表 Tests for Location）：既然正态，就读第 1 行 Student's t = 7.883111，P < 0.0001 ≤ 0.05 → 小于门槛说明“原本没差别的假设（H₀）几乎不可能成立”，拒绝 H₀，服药前后差异有统计学意义！③ 若差值不正态，则跳过第 1 行改读第 3 行 Signed Rank（S = 161.5）。\n【避坑提醒】两套门槛别混：正态/方差齐性前提检验用 α = 0.10（P > 0.10 才算过关）；正式组间比较一律用 α = 0.05（P ≤ 0.05 才有统计学差异）。"
    },
    {
      id: "snr-ch9-c2",
      type: "cloze",
      category: "综合模板（计算分析题·学长60分重点）",
      tag: "学长独家·60分大题通用分流与SAS读图踩分模板",
      stem: "【学长60分重点·独家答题套路与避坑纠偏】苏州大学 60 分计算分析大题常按“① 资料类型与设计 → ② 正态性检验 → ③ 方差齐性检验 → ④ 选用统计方法与 SAS 过程步 → ⑤ 读图下结论”五问连考，且命题常同时给出 `PROC TTEST` 与 `PROC NPAR1WAY` 两个输出框作为分流陷阱（如下方模拟两独立样本非参数备选输出框）。请按科学标准与苏大口径补全这份通用踩分模板。",
      sasOutput:
        "           Wilcoxon Two-Sample Test              Kruskal-Wallis Test\n" +
        "  Statistic                  111.5000         Chi-Square        0.2416\n" +
        "  Normal Approximation                        DF                     1\n" +
        "    Z                          0.4537         Pr > Chi-Square   0.6230\n" +
        "    One-Sided Pr > Z           0.3250\n" +
        "    Two-Sided Pr > |Z|         0.6500\n" +
        "  t Approximation\n" +
        "    One-Sided Pr > Z           0.3276\n" +
        "    Two-Sided Pr > |Z|         0.6552",
      formula: "数值变量两独立样本分流铁律：正态(α=0.10)且方差齐(α=0.10) → Pooled t 检验；正态但方差不齐 → Satterthwaite 近似 t' 检验；任一组非正态 → 两独立样本 Wilcoxon 秩和检验（PROC NPAR1WAY）。",
      template: "1. 两独立样本正态但方差不齐（Folded F 的 P ≤ 0.10）：在 `PROC TTEST` 输出中应读取 Variances 为 {{0}} 的 Satterthwaite 行。\n2. 两独立样本中只要有任一组不服从正态分布（P ≤ 0.10）：放弃 t 检验，改用两独立样本 Wilcoxon 秩和检验，其 SAS 过程步为 {{1}}（切勿误写成 PROC FREQ！）。\n3. 读上述备选非参数输出框（双侧检验 α = 0.05）：优先读 Normal Approximation 的 Z = {{2}}、Two-Sided Pr > |Z| = {{3}}（或读下方 Kruskal-Wallis 近似 χ² = 0.2416, P = 0.6230），均 > 0.05，差异无统计学意义。\n4. 必背防扣分易错公式纠偏：\n   - 样本标准差 s = √{[∑x² − (∑x)² / {{4}}] / (n − 1)}；\n   - 四格表 Fisher 确切概率法分母为 a! b! c! d! · {{5}}（切勿漏乘总例数阶乘！）；\n   - 总体率 95% CI（np 与 n(1−p) 均 > 5）：p ± z_{α/2} · s_p，用于估计总体率 {{6}}（而非 λ）。",
      blanks: [
        { label: "方差不齐行名", answer: "Unequal", accept: ["Unequal", "unequal", "Satterthwaite"], hint: "Equal 或 Unequal" },
        { label: "非参数过程步", answer: "PROC NPAR1WAY", accept: ["PROC NPAR1WAY", "proc npar1way", "NPAR1WAY", "npar1way"], hint: "非参数单向过程步" },
        { label: "正态近似 Z 值", answer: "0.4537", accept: ["0.4537", "0.45"], tol: 0.01, hint: "Normal Approximation" },
        { label: "双侧 P 值", answer: "0.6500", accept: ["0.6500", "0.65", "0.650"], tol: 0.005, hint: "Two-Sided Pr > |Z|" },
        { label: "标准差公式分母", answer: "n", accept: ["n", "N"], hint: "样本量 n（不是2）" },
        { label: "Fisher 分母漏项", answer: "n!", accept: ["n!", "N!"], hint: "总例数阶乘" },
        { label: "总体率符号", answer: "π", accept: ["π", "pi", "P"], hint: "总体率希腊字母" }
      ],
      fullAnswer: "1. 两独立样本正态但方差不齐：读 `PROC TTEST` 的 Unequal（Satterthwaite）行；\n2. 任一组不服从正态分布：改用 Wilcoxon 秩和检验，SAS 过程步为 `PROC NPAR1WAY`（`proc npar1way wilcoxon;`）；\n3. 备选非参数读图：Normal Approximation Z = 0.4537，双侧 P = 0.6500 > 0.05（t 近似双侧 P = 0.6552，Kruskal-Wallis χ² = 0.2416, P = 0.6230，结论一致）；\n4. 纠偏三大高频公式：样本标准差修正项分母为 n（非 2）；Fisher 确切概率分母须含 n!；总体率置信区间估计的是总体率 π（p ± z_{α/2}·s_p）。",
      analysis: "【一句话秒懂】考试卷子故意同时贴 T 检验和秩和检验两张图来钓鱼！正态过不过决定看哪张图，方差齐不齐决定看 Equal 还是 Unequal，千万别上当！\n【手把手拆解】学长文档把两独立样本 t 检验与非参数备选输出放在一起对比非常实用，但原文误把 Kruskal-Wallis 当成了卡方检验并写成了 `PROC FREQ`——其实 Kruskal-Wallis 只是统计量近似服从卡方分布，本质仍是秩和检验，SAS 过程步是 **`PROC NPAR1WAY`**！另外原文档公式区有 3 处明显笔误（标准差写成 `/2`、Fisher 漏写 `n!`、率置信区间写成 `λ` 和 `x+`），本题已全部帮你排雷。\n【避坑提醒】记住四大高频 SAS 过程步精准拼写：`PROC UNIVARIATE NORMAL`（正态与配对）、`PROC TTEST`（两独立样本 t）、`PROC ANOVA`（方差分析）、`PROC NPAR1WAY`（成组秩和）、`PROC FREQ`（卡方与 Kappa）。"
    }
  ]);

  // ==================== 第十二章 分类变量资料的统计学推断（+2 题：例 5 独立四格表校正卡方 + 例 6 配对 McNemar & Kappa 双考） ====================
  appendToMockChapter(12, "第十二章 分类变量资料的统计学推断", "独立四格表校正卡方与配对McNemar/Kappa读图", [
    {
      id: "snr-ch12-c1",
      type: "cloze",
      category: "SAS读图（计算分析题·学长60分重点）",
      tag: "学长例5·四格表校正卡方与Fisher精确法",
      stem: "【学长60分重点·例 5（教材表 11-21 习题）】某医师将 60 例脑血管梗塞患者随机分成两组，分别采用单纯药物、药物+超声激光+针灸进行治疗，结果如下表：\n\n| 疗法 | 有效 | 无效 | 合计 | 有效率(%) |\n| --- | --- | --- | --- | --- |\n| 单纯药物组 | 22 | 8 | 30 | 73.33 |\n| 药物+超声激光+针灸 | 29 | 1 | 30 | 96.67 |\n| 合计 | 51 | 9 | 60 | 85.00 |\n\n结合下方 SAS `PROC FREQ` 输出回答：\n（1）资料类型与研究设计是什么？\n（2）该资料进行 χ² 检验时应考虑哪些条件？写出最小理论频数并判断选用哪种 χ² 检验方法与 SAS 过程步？\n（3）比较两种疗法的有效率有无差别（写出统计量、P 值与推断结论，α = 0.05）。",
      sasOutput:
        "                   Table of r by c\n" +
        "  Frequency  |       c=1      c=2  |  Total\n" +
        "  Expected   |      (有效)   (无效) |\n" +
        "  -----------+---------------------+-------\n" +
        "  r=1 (单纯) |        22        8  |     30\n" +
        "             |      25.5      4.5  |\n" +
        "  r=2 (联合) |        29        1  |     30\n" +
        "             |      25.5      4.5  |\n" +
        "  -----------+---------------------+-------\n" +
        "  Total      |        51        9  |     60\n\n" +
        "             Statistics for Table of r by c\n" +
        "Statistic                     DF       Value        Prob\n" +
        "Chi-Square                     1      6.4052      0.0114\n" +
        "Likelihood Ratio Chi-Square    1      7.1615      0.0074\n" +
        "Continuity Adj. Chi-Square     1      4.7059      0.0301\n" +
        "Mantel-Haenszel Chi-Square     1      6.2985      0.0121\n" +
        "WARNING: 50% of the cells have expected counts less than 5.\n" +
        "         Chi-Square may not be a valid test.\n\n" +
        "                   Fisher's Exact Test\n" +
        "  Cell (1,1) Frequency (F)          22\n" +
        "  Left-sided Pr <= F            0.0128\n" +
        "  Right-sided Pr >= F           0.9990\n" +
        "  Table Probability (P)         0.0119\n" +
        "  Two-sided Pr <= P             0.0257",
      formula: "四格表选法三条件：n≥40 且 T_min≥5 → 普通 χ²；n≥40 且 1≤T_min<5 → 连续性校正 χ²_c = (|ad−bc|−n/2)²n / [(a+b)(c+d)(a+c)(b+d)]；n<40 或 T_min<1 → Fisher 确切概率法。",
      template: "1. 资料类型与设计：二分类无序分类变量（计数资料），完全随机设计两独立样本四格表；SAS 过程步为 {{0}}。\n2. 条件判断：总例数 n = 60 ≥ 40，但两个无效格子的理论频数 T₁₂ = T₂₂ = (30 × 9) / 60 = {{1}}（满足 1 ≤ T < 5，SAS 亦报 WARNING），故应选用 {{2}} 卡方检验（或 Fisher 确切概率法）。\n3. 手算与读图：|ad − bc| = |22×1 − 8×29| = 210，代入校正公式得 χ²_c = (210 − 30)² × 60 / (30×30×51×9) = {{3}}（与 SAS 第 3 行 Continuity Adj. Chi-Square 一致），P = {{4}}。\n4. 推断结论：因 χ²_c = 4.7059 > χ²_{0.05,1} = 3.84（P = 0.0301 < 0.05；Fisher 双侧确切概率 P = {{5}} 结论一致），按 α = 0.05 拒绝 H₀，结合有效率（96.67% > 73.33%），认为药物+超声激光+针灸联合疗法有效率 {{6}} 单纯药物组。",
      blanks: [
        { label: "SAS 过程步", answer: "PROC FREQ", accept: ["PROC FREQ", "proc freq", "FREQ", "freq"], hint: "卡方过程步" },
        { label: "最小理论频数", answer: "4.5", accept: ["4.5", "4.50"], tol: 0.05, hint: "30×9/60" },
        { label: "卡方检验方法", answer: "连续性校正", accept: ["连续性校正", "校正", "连续校正"], hint: "1≤T<5 且 n≥40" },
        { label: "校正卡方值", answer: "4.7059", accept: ["4.7059", "4.71", "4.706"], tol: 0.02, hint: "Continuity Adj." },
        { label: "校正卡方 P 值", answer: "0.0301", accept: ["0.0301", "0.030", "0.03"], tol: 0.002, hint: "第3行 Prob" },
        { label: "Fisher 双侧 P", answer: "0.0257", accept: ["0.0257", "0.026"], tol: 0.002, hint: "Two-sided Pr <= P" },
        { label: "专业结论方向", answer: "高于", accept: ["高于", "优于", "好于"], hint: "96.67% vs 73.33%" }
      ],
      fullAnswer: "（1）分类变量（计数资料），完全随机设计两独立样本四格表；SAS 过程步为 `PROC FREQ`。\n（2）需考虑总例数 n 与各格理论频数 T：本题 n = 60 ≥ 40，最小理论频数 T₁₂ = T₂₂ = 30×9/60 = 4.5（1 ≤ T < 5），故应采用连续性校正 χ² 检验（也可用 Fisher 确切概率法）。\n（3）H₀: π₁ = π₂，H₁: π₁ ≠ π₂，α = 0.05。读 SAS Continuity Adj. Chi-Square = 4.7059（DF = 1），P = 0.0301 < 0.05（Fisher 双侧 P = 0.0257 < 0.05），按 α = 0.05 拒绝 H₀；结合有效率 96.67% > 73.33%，认为药物+超声激光+针灸联合疗法治疗脑血管梗塞的有效率高于单纯药物组。",
      analysis: "【一句话秒懂】四格表一上手先看表里有没有 `Expected < 5` 和底部 `WARNING`！本题 T = 4.5 落在 [1, 5) 且 n = 60 ≥ 40，直接跳过第 1 行 Pearson，锁定第 3 行 `Continuity Adj. Chi-Square`（4.7059, P = 0.0301）！\n【手把手拆解】第 1 步手算确认理论频数：`30 × 9 / 60 = 4.5`；第 2 步核对校正公式：`(|22×1 − 8×29| − 60/2)² × 60 / (30×30×51×9) = 180² × 60 / 413100 = 4.7059`，和 SAS 输出严丝合缝；第 3 步顺便看眼最底下 `Fisher's Exact Test` 的 `Two-sided Pr <= P = 0.0257`，同样 < 0.05，双重保险！\n【避坑提醒】① 区间条件严格写法为 `1 ≤ T < 5`（学长原文档误写成 `1 ≤ T ≤ 5`，T = 5 时已不需校正）；② 写出统计结论后务必补一句专业方向结论（联合组 96.67% 高于单纯组 73.33%），这是 60 分大题常见 1~2 分采分点。"
    },
    {
      id: "snr-ch12-c2",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      sasImages: [
        { src: "images/sas/ch12_p251_mcnemar.png", caption: "教材 P251 · 例 12-4 配对卡方 McNemar 检验 SAS 原图" }
      ],
      sasOutputDefaultOpen: true,
      tag: "学长例6·配对McNemar与Kappa一致性双考",
      stem: "【学长60分重点·例 6（教材例 11-4）】某医生对确诊女性乳腺病变患者的 200 个病灶同时进行彩色多普勒超声检查与手术取样病理检查，诊断结果如下表：\n\n| 病理检查 | 超声良性 | 超声恶性 | 合计 |\n| --- | --- | --- | --- |\n| 良性 | 98 (a) | 30 (b) | 128 |\n| 恶性 | 12 (c) | 60 (d) | 72 |\n| 合计 | 110 | 90 | 200 (n) |\n\n结合下方 SAS `PROC FREQ`（`tables r*c / agree;`）输出结果，回答下列问题（写出检验统计量、P 值并得出结论，α = 0.05）：\n（1）资料类型、研究设计、检验方法及 SAS 过程步名称是什么？\n（2）比较病理检查和超声检查的良性检出率是否有差别？\n（3）评价两种方法检出结果的一致性如何？",
      sasOutput:
        "              Statistics for Table of r by c\n" +
        "                    McNemar's Test\n" +
        "            Statistic (S)        7.7143\n" +
        "            DF                        1\n" +
        "            Pr > S               0.0055\n\n" +
        "               Simple Kappa Coefficient\n" +
        "            Kappa                0.5679\n" +
        "            ASE                  0.0581\n" +
        "            95% Lower Conf Limit 0.4541\n" +
        "            95% Upper Conf Limit 0.6817\n\n" +
        "                Test of H0: Kappa = 0\n" +
        "            ASE under H0         0.0695\n" +
        "            Z                    8.1727\n" +
        "            One-sided Pr > Z     <.0001\n" +
        "            Two-sided Pr > |Z|   <.0001\n\n" +
        "                   Sample Size = 200",
      formula: "配对四格表双检验：① 比较检出率差异 → McNemar χ² 检验（b+c ≥ 40 用 (b−c)²/(b+c)，b+c < 40 用校正公式）；② 评价诊断吻合度 → Simple Kappa 系数（<0.40 较差，0.40~0.75 中等，≥0.75 极好）及其 Z 检验。",
      template: "1. 资料类型与设计：二分类无序分类变量，同一批 200 个病灶同时接受两种检查，属于 {{0}} 四格表设计；差异性比较用配对 χ²（McNemar）检验，一致性评价用 Kappa 检验，SAS 过程步均为 {{1}}。\n2. 良性检出率差异比较（McNemar）：两法不一致格子数 b + c = 30 + 12 = {{2}} ≥ 40，无需校正，χ² = (30 − 12)² / 42 = {{3}}（与 SAS Statistic S 一致），DF = 1，P = {{4}} < 0.05；按 α = 0.05 拒绝 H₀，结合病理良性率（128/200 = 64.0%）高于超声良性率（110/200 = 55.0%），认为两种检查方法的良性检出率有统计学差异。\n3. 一致性评价（Kappa）：Simple Kappa = {{5}}（95% CI: 0.4541 ~ 0.6817），属于 {{6}} 一致性；对 H₀: κ = 0 做检验得 Z = {{7}}，双侧 P < 0.0001 < 0.05，说明两种检查方法检出结果存在具有统计学意义的一致性。",
      blanks: [
        { label: "研究设计", answer: "配对", accept: ["配对", "配对样本", "配对设计"], hint: "同一病灶两种法" },
        { label: "SAS 过程步", answer: "PROC FREQ", accept: ["PROC FREQ", "proc freq", "FREQ"], hint: "分类资料过程步" },
        { label: "不一致对子数 b+c", answer: "42", accept: ["42"], tol: 0.1, hint: "30 + 12" },
        { label: "McNemar 卡方值", answer: "7.7143", accept: ["7.7143", "7.71", "7.714"], tol: 0.02, hint: "Statistic (S)" },
        { label: "McNemar P 值", answer: "0.0055", accept: ["0.0055", "0.006"], tol: 0.001, hint: "Pr > S" },
        { label: "Kappa 系数值", answer: "0.5679", accept: ["0.5679", "0.568", "0.57"], tol: 0.005, hint: "Simple Kappa" },
        { label: "一致性等级", answer: "中等", accept: ["中等", "中度", "中高度"], hint: "0.40~0.75" },
        { label: "Kappa 检验 Z 值", answer: "8.1727", accept: ["8.1727", "8.17", "8.173"], tol: 0.02, hint: "Test of H0: Kappa=0" }
      ],
      fullAnswer: "（1）分类变量（二分类计数资料）；配对样本设计；采用配对 χ² 检验（McNemar 检验）比较检出率差异，采用 Kappa 检验评价一致性；SAS 过程步为 `PROC FREQ`（配合 `/ agree` 选项）。\n（2）良性率比较：H₀: 两法总体良性检出率相等，H₁: 不等，α = 0.05。b + c = 30 + 12 = 42 ≥ 40，无需校正，McNemar χ² = 7.7143，DF = 1，P = 0.0055 < 0.05，拒绝 H₀，病理检查良性检出率（64.0%）与超声检查（55.0%）存在统计学差异。\n（3）一致性评价：Simple Kappa = 0.5679（95% CI: 0.4541~0.6817），一致性检验 Z = 8.1727，双侧 P < 0.0001 < 0.05，拒绝 H₀: κ = 0，表明两种方法检出结果存在具有统计学意义的中等一致性。",
      analysis: "【一句话秒懂】配对四格表“一表两问”经典模板：问“检出率有无差别”盯 `McNemar's Test`（看 b 和 c 谁大谁小）；问“两法一致性如何”盯 `Simple Kappa` 和 `Z` 值（看 a 和 d 吻合度）！\n【手把手拆解】第 1 问先算 `b + c = 30 + 12 = 42 ≥ 40`，确认直接读未校正 `Statistic (S) = 7.7143, P = 0.0055 < 0.05`，两法良性率不同；第 2 问看下两块表：`Kappa = 0.5679`（落在 0.40~0.75 为中等一致性），且 `Z = 8.1727, P < 0.0001`，说明这种一致性不是碰巧产生的。\n【避坑提醒】很多同学困惑“为什么两法既有差异（McNemar P=0.0055）又有一致性（Kappa P<0.0001）”？两者并不矛盾！McNemar 检验的是“两种方法报良性的总比例是否一样高（64% vs 55%）”，而 Kappa 检验的是“对同一个病灶，两者判读吻合程度是否高于纯随机猜测”！"
    }
  ]);
})();
