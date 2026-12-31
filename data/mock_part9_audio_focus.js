/**
 * 老师考前划重点辅导录音增量题库与知识点补丁（去重后共 12 题，自动合并至「期末模拟题」与「考点笔记」对应章节）
 * 来源：医学统计学课程考试重点辅导讲解-音频.wav（39 分 58 秒全长逐段精听）
 * 严格对照 mock_part1~8 与 notes.js 交叉去重（已剔除与 vid-ch6-q1、mock-ch13-q10、vid-ch19-q1 撞题的 3 道简答题），
 * 补齐录音重点点名但网站原题库漏掉/弱化的高频考点与教材页码口径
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
        examTag: "考前必刷·老师划重点",
        summary: fallbackSummary,
        questions: []
      };
      window.MOCK_CHAPTERS.push(ch);
    }
    var existingIds = {};
    for (var k = 0; k < ch.questions.length; k++) {
      existingIds[ch.questions[k].id] = true;
    }
    for (var j = 0; j < newQuestions.length; j++) {
      if (!existingIds[newQuestions[j].id]) {
        ch.questions.push(newQuestions[j]);
      }
    }
  }

  // ==================== 第二章 SAS 软件基础（+1 题） ====================
  appendToMockChapter(2, "第二章 数据管理与 SAS 软件简介", "SAS 窗口、正态性检验过程步与数据集合并", [
    {
      id: "aud-ch2-m1",
      type: "mcq",
      category: "选择题（老师划重点）",
      stem: "【录音 02:02–03:36 点名】关于 SAS 系统的核心窗口、常用统计过程步及数据集合并方式，下列说法完全正确的一组是（ ）。\n① 常用的三大核心窗口为程序编辑窗口（Editor）、日志窗口（Log）和输出窗口（Output）\n② 对定量资料做正态性检验应调用 `PROC UNIVARIATE`（加 `NORMAL` 选项）\n③ 将两个结构相同的分批样本纵向追加合并，应在 DATA 步使用 `MERGE` 语句\n④ 将两个含共同患者 ID 的数据集按列横向拼接，应先 `PROC SORT` 排序再使用 `MERGE` 语句",
      options: [
        "A. ①②③",
        "B. ①②④",
        "C. ①③④",
        "D. ②③④"
      ],
      answer: "B",
      analysis: "【一句话秒懂】竖着拼用 `SET`，横着并先 `SORT` 再 `MERGE`，正态性检验认准 `PROC UNIVARIATE`！\n【手把手拆解】① 正确：Editor 写代码、Log 查报错、Output 看结果；② 正确：老师录音专门点名正态性检验调用 `PROC UNIVARIATE`（而非 `PROC MEANS`）；③ 错误：纵向追加观测应用 `SET` 语句（不是 `MERGE`）；④ 正确：横向合并变量必须先按连接键 `PROC SORT` 排序，再用 `MERGE a b; BY id;`。\n【避坑提醒】选择题常把 `SET`（纵向）和 `MERGE`（横向）故意写反，牢记口诀“竖着 SET 塞进去，横着 MERGE 媒合”。"
    }
  ]);

  // ==================== 第五章 基本分布（+1 题） ====================
  appendToMockChapter(5, "第五章 基本分布", "正态分布与 t 分布对称性及曲线下面积换算", [
    {
      id: "aud-ch5-m1",
      type: "mcq",
      category: "选择题（老师划重点）",
      stem: "【录音 03:38–05:05 点名】已知某健康人群指标 X 服从正态分布 N(μ, σ²)，且标准正态分布中 P(-1.96 ≤ Z ≤ 1.96) = 95%、P(-2.58 ≤ Z ≤ 2.58) = 99%。下列关于正态分布与 t 分布曲线下面积（概率）的判断中，错误的是（ ）。",
      options: [
        "A. 标准正态分布与 t 分布均为以 0 为中心左右对称的连续型分布，曲线下总面积均为 1",
        "B. X 大于 μ - 1.96σ 的概率为 97.5%",
        "C. X 落在区间 (μ - 1.96σ, μ + 2.58σ) 内的概率为 97%",
        "D. X 大于 μ + 1.96σ 的概率为 5%"
      ],
      answer: "D",
      analysis: "【一句话秒懂】`μ ± 1.96σ` 外面两边加起来才占 5%，光算右边一侧 `> μ + 1.96σ` 只有一半，是 2.5% 不是 5%！\n【手把手拆解】利用对称性拆半面积：中心 μ 到 +1.96σ 占 47.5%，中心 μ 到 +2.58σ 占 49.5%。A 对：两者皆关于 0 对称且总面积 = 1；B 对：`P(X > μ - 1.96σ) = 47.5% + 50% = 97.5%`；C 对：`P(μ - 1.96σ < X < μ + 2.58σ) = 47.5% + 49.5% = 97%`；D 错：`P(X > μ + 1.96σ) = 50% - 47.5% = 2.5%`。\n【避坑提醒】老师录音专门强调“概率就是概率密度曲线与横轴围成的面积”，遇到单侧或不对称区间题，画一条以 μ 为中线的钟形曲线分左右两半加减，绝不会错。"
    }
  ]);

  // ==================== 第六章 实验研究设计（+1 题；样本量简答已由新试卷视频真题 vid-ch6-q1 收录，此处去重） ====================
  appendToMockChapter(6, "第六章 实验研究设计", "析因设计记号含义", [
    {
      id: "aud-ch6-m1",
      type: "mcq",
      category: "选择题（老师划重点）",
      stem: "【录音 05:13–06:45 点名】某药物联合疗效实验采用“2 × 3 × 2 析因设计（Factorial Design）”，每个处理组合重复 5 例受试者。下列对该实验设计三要素与析因记号含义的理解中，正确的是（ ）。",
      options: [
        "A. 共有 3 个处理因素，各因素的水平数分别为 2、3、2，共有 12 种处理组合，总样本量需 60 例",
        "B. 共有 12 个处理因素，每个因素均为 2 个水平，无法分析因素间的交互作用",
        "C. 共有 2 个处理因素，分别有 3 个水平和 2 个区组，总处理组合数为 7 种",
        "D. 实验设计的三要素是指“对照、随机、重复”"
      ],
      answer: "A",
      analysis: "【一句话秒懂】析因设计里“乘号连着几个数，就有几个因素；每个数字是几，该因素就有几个水平；乘起来就是全部组合数”！\n【手把手拆解】`2 × 3 × 2` 有 3 个数字 → 3 个处理因素，水平数分别为 2、3、2；全面组合数 = `2 × 3 × 2 = 12` 种，每组重复 5 例 → 总样本量 `12 × 5 = 60` 例，且析因设计的核心优势正是可以同时分析各因素主效应与全部交互作用。D 错：“对照、随机、重复”是实验设计**三大基本原则**，**三要素**是“受试对象、处理因素、实验效应”。\n【避坑提醒】老师录音专门提醒大家搞清楚析因设计里“数值相乘”的含义，千万别把“三要素”和“三原则”混为一谈！"
    }
  ]);

  // ==================== 第九章 两组数值变量 t 检验（+1 题） ====================
  appendToMockChapter(9, "第九章 两组数值变量资料均数比较的 t 检验", "教材 P179 配对 t 检验 SAS 读图规范", [
    {
      id: "aud-ch9-c1",
      type: "cloze",
      category: "计算分析题（SAS读图·老师划重点）",
      stem: "【录音 16:50–19:45 教材 P179 必考题型】为评价某降压新药治疗原发性高血压的短期疗效，测得 16 名患者（n = 16）服药前后的收缩压差值 d（服药前 − 服药后，mmHg），使用 SAS `PROC UNIVARIATE NORMAL` 分析得到如下输出。请按规范步骤完成统计推断。",
      sasOutput:
        "                   Tests for Normality\n" +
        "Test                  --Statistic---    -----p Value------\n" +
        "Shapiro-Wilk          W     0.946218    Pr < W      0.4321\n" +
        "Kolmogorov-Smirnov    D     0.132504    Pr > D     >0.1500\n\n" +
        "               Tests for Location: Mu0=0\n" +
        "Test           -Statistic-    -----p Value------\n" +
        "Student's t    t  4.86214     Pr > |t|   0.0002\n" +
        "Sign           M        7     Pr >= |M|  0.0005\n" +
        "Signed Rank    S     61.5     Pr >= |S|  0.0002",
      formula: "教材 P179 配对/单样本 t 检验两步法：① 正态性检验（n<50 看 W，n≥50 看 D，α=0.10）→ ② 满足正态读 Student's t（ν = n-1，α=0.05）",
      template: "1. 第一步（正态性检验）：本题对子数 n = 16 < 50，应选用 {{0}} 检验（W 检验），由表得 W = 0.946218，P = {{1}} > 0.10，不拒绝 H₀，认为差值 d 服从正态分布。\n2. 第二步（假设检验）：满足正态性条件，采用配对设计 t 检验（自由度 ν = {{2}}）。在 `Tests for Location: Mu0=0` 表中读取 {{3}} 行，得 t = {{4}}，P = {{5}}。\n3. 结论：按 α = 0.05 水准，P < 0.05，{{6}} H₀，可认为该降压新药服药前后患者收缩压差异有统计学意义。",
      blanks: [
        { label: "正态检验法", answer: "Shapiro-Wilk", accept: ["Shapiro-Wilk", "SW", "W"], hint: "n < 50 看哪个" },
        { label: "正态P值", answer: "0.4321", accept: ["0.4321"], tol: 0.001, hint: "Pr < W" },
        { label: "自由度ν", answer: "15", accept: ["15"], tol: 0.1, hint: "n - 1" },
        { label: "SAS目标行", answer: "Student's t", accept: ["Student's t", "Student t", "t"], hint: "老师反复确认的行名" },
        { label: "t值", answer: "4.86214", accept: ["4.86214", "4.862", "4.86"], tol: 0.01, hint: "t 统计量" },
        { label: "t检验P值", answer: "0.0002", accept: ["0.0002"], tol: 0.0001, hint: "Pr > |t|" },
        { label: "统计决策", answer: "拒绝", accept: ["拒绝"], hint: "拒绝/不拒绝" }
      ],
      fullAnswer: "1. 正态性检验：n = 16 < 50，选择 Shapiro-Wilk 检验（W 检验），W = 0.946218，P = 0.4321 > 0.10，不拒绝 H₀，差值 d 满足正态分布。\n2. 配对 t 检验：H₀: μ_d = 0，H₁: μ_d ≠ 0，α = 0.05，ν = n - 1 = 15。读取 Student's t 行：t = 4.86214，P = 0.0002 < 0.05，拒绝 H₀。\n3. 专业结论：按 α = 0.05 水准，可认为该降压新药治疗前后患者收缩压差异有统计学意义。",
      analysis: "【一句话秒懂】老师录音 16:50–19:45 专门翻到教材 P179 反复叮嘱：单样本/配对 t 检验必先判正态（<50 看 W，≥50 看 D），正态了就看 `Student's t`！\n【手把手拆解】第 1 步先写 `n = 16 < 50 → W = 0.946218, P = 0.4321 > 0.10`（漏掉这步会直接扣分！）；第 2 步由于差值正态，不要看底下的 `Signed Rank`，直接读第一行 `Student's t` 得 `t = 4.86214, P = 0.0002 < 0.05`，拒绝 H₀。\n【避坑提醒】若题干改为单样本 t 检验（与已知总体均数 μ₀ 比较），SAS 同样在 `PROC UNIVARIATE` 输出这两张表，读图步骤完全一致！"
    }
  ]);

  // ==================== 第十章 方差分析 ANOVA（+1 题） ====================
  appendToMockChapter(10, "第十章 多组样本均数比较的方差分析（ANOVA）", "教材 P200 完全随机设计单因素 ANOVA 三步读图", [
    {
      id: "aud-ch10-c1",
      type: "cloze",
      category: "计算分析题（SAS读图·老师划重点）",
      stem: "【录音 21:05–23:45 教材 P200 必考三步法】研究 3 种不同剂量药物（低、中、高剂量，每组 n = 10，共 N = 30）对大鼠血糖的影响。先对 3 组分别做正态性检验，W 检验 P 值分别为 0.512、0.386、0.641；再用 `PROC ANOVA` 输出方差齐性检验与方差分析表如下。请按三步法完成统计分析。",
      sasOutput:
        "     Levene's Test for Homogeneity of y Variance\n" +
        "Source      DF   Sum of Squares   Mean Square   F Value   Pr > F\n" +
        "group        2          1.8420        0.9210      2.24    0.1258\n" +
        "Error       27         11.1015        0.4112\n\n" +
        "                 The ANOVA Procedure\n" +
        "Source      DF   Sum of Squares   Mean Square   F Value   Pr > F\n" +
        "Model        2         48.6200       24.3100     11.45    0.0002\n" +
        "Error       27         57.3210        2.1230\n" +
        "Corrected   29        105.9410",
      formula: "教材 P200 单因素 ANOVA 三步读图：① 逐组正态性（α=0.10）→ ② Levene's Test 方差齐性（α=0.10）→ ③ ANOVA 表（α=0.05）→ ④ 两两比较",
      template: "1. 第一步（逐组正态性检验）：3 组样本量均 n = 10 < 50，选用 Shapiro-Wilk（W）检验，三组 P 值均 {{0}} 0.10，满足正态性。\n2. 第二步（方差齐性检验）：读取 `Levene's Test` 表，F = {{1}}，P = {{2}} > 0.10，不拒绝 H₀，认为三组总体方差 {{3}}。\n3. 第三步（完全随机设计单因素方差分析）：满足正态与方差齐性，读取 ANOVA 表得组间 F = {{4}}（ν₁ = 2, ν₂ = 27），P = {{5}} < 0.05，拒绝 H₀，可认为三组总体均数 {{6}}。\n4. 后续分析：整体有统计学意义后，需进一步做两两比较，若进行任意两组间比较常用 {{7}} 检验，若仅将中/高剂量组分别与低剂量对照组比较常用 Dunnett-t 检验。",
      blanks: [
        { label: "正态P比较", answer: "大于", accept: ["大于", ">"], hint: "大于/小于" },
        { label: "Levene F值", answer: "2.24", accept: ["2.24"], tol: 0.01, hint: "Levene F" },
        { label: "Levene P值", answer: "0.1258", accept: ["0.1258"], tol: 0.001, hint: "Levene Pr > F" },
        { label: "方差齐性结论", answer: "齐", accept: ["齐", "相等", "齐性"], hint: "齐/不齐" },
        { label: "ANOVA F值", answer: "11.45", accept: ["11.45"], tol: 0.01, hint: "Model F Value" },
        { label: "ANOVA P值", answer: "0.0002", accept: ["0.0002"], tol: 0.0001, hint: "Model Pr > F" },
        { label: "整体结论", answer: "不全相等", accept: ["不全相等", "存在差异", "不完全相等"], hint: "切忌写“均不相等”" },
        { label: "任意两两比较法", answer: "SNK-q", accept: ["SNK-q", "SNK", "q检验", "Tukey", "LSD-t", "Bonferroni"], hint: "SNK-q / LSD-t / Bonferroni" }
      ],
      fullAnswer: "1. 正态性检验：3 组 n = 10 < 50，W 检验 P 值均 > 0.10，各组均服从正态分布。\n2. 方差齐性检验：Levene's Test 得 F = 2.24，P = 0.1258 > 0.10，满足方差齐性。\n3. 单因素方差分析：Model 行 F = 11.45（ν₁=2, ν₂=27），P = 0.0002 < 0.05，拒绝 H₀，可认为三种不同剂量组大鼠血糖总体均数不全相等。\n4. 后续两两比较：任意两组间比较常用 SNK-q 检验（或 Tukey/Bonferroni 法），多试验组与同一对照组比较用 Dunnett-t 检验。",
      analysis: "【一句话秒懂】老师在录音 21:05–23:45 翻到教材 P200 手把手演示了这三步：先逐组正态 → 再看 `Levene's Test`（F=2.24）→ 最后才看 ANOVA 表！\n【手把手拆解】注意 SAS 会同时给出两张带 `F Value` 的表：第一张 `Levene's Test` 是检验方差齐性的（看 `α = 0.10`，不拒绝才算过关），第二张 `The ANOVA Procedure` 才是比较三组均数差异的（看 `α = 0.05`，拒绝 H₀ 说明三组均数“不全相等”）。\n【避坑提醒】整体 ANOVA 拒绝 H₀ 后千万别写成“三组总体均数均不相等”，规范表述必须是“不全相等”，需要靠后续两两比较才能确定具体哪两组不同！"
    }
  ]);

  // ==================== 第十一章 秩和检验（+1 题） ====================
  appendToMockChapter(11, "第十一章 数值变量或等级资料比较的秩和检验", "参数检验与非参数检验归属辨析", [
    {
      id: "aud-ch11-m1",
      type: "mcq",
      category: "选择题（老师划重点）",
      stem: "【录音 07:40–08:45 点名】关于参数检验与非参数检验的归类及特点，下列说法错误的是（ ）。",
      options: [
        "A. t 检验和方差分析均属于参数检验，检验的总体参数均为总体均数",
        "B. 秩和检验（如 Wilcoxon 检验、Kruskal-Wallis H 检验）属于非参数检验",
        "C. 卡方（χ²）检验属于参数检验，要求原始数据必须服从正态分布",
        "D. 当定量资料同时满足正态分布与方差齐性时，参数检验的检验效能高于非参数检验"
      ],
      answer: "C",
      analysis: "【一句话秒懂】老师录音 08:05 原话敲黑板：“秩和检验是非参数检验，卡方检验也是非参数检验！”\n【手把手拆解】A 对：t 检验（两组）与 ANOVA（多组）都是基于正态分布假设检验总体均数的参数检验；B 对：各类秩和检验不依赖总体分布参数，均属非参数检验；C 错：卡方检验不涉及正态总体参数估计，属于非参数检验，用于分类变量频数分布比较；D 对：满足参数条件时，参数法充分利用了原始数值信息，检验效能更高。\n【避坑提醒】很多同学误以为“非参数检验 = 秩和检验”，其实**卡方检验也是非参数检验**，选择题极易在此设坑！"
    }
  ]);

  // ==================== 第十二章 卡方检验（+1 题） ====================
  appendToMockChapter(12, "第十二章 分类变量资料的统计学推断（χ² 检验）", "教材 P251 & P253 配对卡方与一致性 Kappa 联合读图", [
    {
      id: "aud-ch12-c1",
      type: "cloze",
      category: "计算分析题（SAS读图·老师划重点）",
      stem: "【录音 23:50–25:45 教材 P251 & P253 必考】用甲、乙两种免疫检测方法同时检测 120 份血清标本（配对四格表：两法均阳 a=52，仅甲阳 b=18，仅乙阳 c=6，两法均阴 d=44）。SAS `PROC FREQ; TABLES a*b / AGREE;` 输出如下，请同时完成配对差异检验与一致性评价。",
      sasOutput:
        "             McNemar's Test\n" +
        "        Statistic (S)       6.0000\n" +
        "        DF                       1\n" +
        "        Pr > S              0.0143\n\n" +
        "            Simple Kappa Coefficient\n" +
        "        Kappa               0.5946\n" +
        "        ASE                 0.0725\n" +
        "        95% Lower Conf Limit 0.4525\n" +
        "        95% Upper Conf Limit 0.7367",
      formula: "配对差异看 McNemar（只看 b 与 c，b+c<40 须校正/Exact）；一致性看 Simple Kappa（>0.75 极好，0.40~0.75 中等，<0.40 较差）",
      template: "1. 配对阳性率差异检验（教材 P251）：读取 `McNemar's Test` 表，S（χ²）= {{0}}，ν = 1，P = {{1}} < 0.05，按 α = 0.05 水准拒绝 H₀，说明甲、乙两法阳性检出率差异 {{2}} 统计学意义（甲法高于乙法）。\n2. 关联与一致性检验（教材 P253）：读取 `Simple Kappa Coefficient` 表，Kappa 系数 = {{3}}，其 95% 置信区间为（{{4}}，{{5}}）。\n3. 一致度评价：Kappa 值介于 0.40 ~ 0.75 之间，提示甲、乙两法检测结果的一致性为 {{6}} 程度。",
      blanks: [
        { label: "McNemar统计量", answer: "6.0000", accept: ["6.0000", "6.00", "6"], tol: 0.01, hint: "Statistic (S)" },
        { label: "McNemar P值", answer: "0.0143", accept: ["0.0143"], tol: 0.001, hint: "Pr > S" },
        { label: "差异结论", answer: "有", accept: ["有", "具有"], hint: "有/无" },
        { label: "Kappa值", answer: "0.5946", accept: ["0.5946", "0.595", "0.59"], tol: 0.005, hint: "Kappa" },
        { label: "95% CI下限", answer: "0.4525", accept: ["0.4525", "0.453", "0.45"], tol: 0.005, hint: "Lower" },
        { label: "95% CI上限", answer: "0.7367", accept: ["0.7367", "0.737", "0.74"], tol: 0.005, hint: "Upper" },
        { label: "一致程度", answer: "中等", accept: ["中等", "中度", "中"], hint: "极好/中等/较差" }
      ],
      fullAnswer: "1. 配对差异检验（McNemar）：S = 6.0000，ν = 1，P = 0.0143 < 0.05，拒绝 H₀，甲、乙两法阳性检出率差异有统计学意义（注：本题 b+c=24<40，实际手算/精确法应关注校正 χ²_c = (|18-6|-1)²/24 = 5.04 > 3.84 或 Exact Pr >= S，结论一致）。\n2. 一致性检验：Simple Kappa = 0.5946（95% CI: 0.4525 ~ 0.7367），介于 0.40 ~ 0.75，两法一致性为中等程度。",
      analysis: "【一句话秒懂】老师在录音 25:04–25:40 专门圈出两页：P251 看 `McNemar` 比两法差异，P253 看 `Kappa` 评两法一致性，一题常两问一起考！\n【手把手拆解】`McNemar` 回答“甲法和乙法谁检出率更高（差异）”，只依赖不一致格子 `b=18, c=6`；`Simple Kappa` 回答“甲法和乙法诊断吻合度高不高（一致性）”，背熟三档界值：`>0.75` 极好、`0.40~0.75` 中等、`<0.40` 较差。\n【避坑提醒】遇到 `b + c < 40` 时，若 SAS 输出同时给了 `Exact Pr >= S`，优先读精确概率值并在答题中点明！"
    }
  ]);

  // ==================== 第十三章 直线回归与相关（直线相关与回归区别简答已由 mock-ch13-q10 收录，此处去重） ====================

  // ==================== 第十七章 多重线性回归与偏相关（+2 题） ====================
  appendToMockChapter(17, "第十七章 多重线性回归与相关分析", "教材 P358–359 预测区间区分与 P363 偏相关读图", [
    {
      id: "aud-ch17-c1",
      type: "cloze",
      category: "计算分析题（SAS读图·老师划重点）",
      stem: "【录音 26:10–30:35 教材 P358–359 独家重点】研究健康成人收缩压 Y（mmHg）与年龄 X₁（岁）、BMI X₂（kg/m²）的关系，SAS `PROC REG` 输出参数估计表及第 1 号受试者（年龄 45 岁、BMI 24 kg/m²）的预测输出如下。请写出回归方程、判断相对贡献大小、专业解释偏回归系数，并区分读取 95% 均值置信区间与 95% 容许（个体）预测区间。",
      sasOutput:
        "                       Parameter Estimates\n" +
        "Variable   DF   Estimate   Std Error   t Value   Pr > |t|   Standardized Est\n" +
        "Intercept   1   72.4500      6.1200     11.84     <.0001             0\n" +
        "age (X1)    1    0.6800      0.1120      6.07     <.0001        0.5420\n" +
        "bmi (X2)    1    1.1500      0.3250      3.54     0.0008        0.3160\n\n" +
        "                      Output Statistics (Obs 1)\n" +
        "Predicted Value   95% CL Mean             95% CL Predict\n" +
        "     130.65       128.40   132.90         116.20   145.10",
      formula: "比较贡献看 |Standardized Est|（标准偏回归系数）；95% CL Mean = 总体均数置信区间（窄）；95% CL Predict = 个体值容许预测区间（宽）",
      template: "1. 多重线性回归方程：ŷ = {{0}} + {{1}} X₁ + {{2}} X₂。\n2. 相对贡献比较（教材 P359）：由于年龄与 BMI 量纲不同，应比较 {{3}}（绝对值），因为 0.5420 > 0.3160，故 {{4}} 对收缩压 Y 的相对影响更大。\n3. 偏回归系数专业解释（教材 P358）：在 {{5}} 保持不变的条件下，年龄 X₁ 每增加 1 岁，收缩压 Y 平均升高 {{6}} mmHg。\n4. 区间估计区分读取（录音 30:20 重点）：对于年龄 45 岁、BMI 24 kg/m² 的人群，其收缩压总体均数的 95% 置信区间（95% CL Mean）为（{{7}}，{{8}}）mmHg；而该条件下单个新个体的 95% 容许预测区间（95% CL Predict）为（{{9}}，{{10}}）mmHg。",
      blanks: [
        { label: "截距b0", answer: "72.45", accept: ["72.45", "72.4500"], tol: 0.01, hint: "Intercept" },
        { label: "b1", answer: "0.68", accept: ["0.68", "0.6800"], tol: 0.01, hint: "age Estimate" },
        { label: "b2", answer: "1.15", accept: ["1.15", "1.1500"], tol: 0.01, hint: "bmi Estimate" },
        { label: "比较指标", answer: "标准偏回归系数", accept: ["标准偏回归系数", "标准化回归系数", "Standardized Est", "Standardized Estimate"], hint: "消除量纲" },
        { label: "贡献更大变量", answer: "年龄", accept: ["年龄", "X1", "age"], hint: "别被原始b=1.15骗了" },
        { label: "控制条件", answer: "BMI", accept: ["BMI", "X2", "其他自变量"], hint: "固定另一个变量" },
        { label: "平均改变量", answer: "0.68", accept: ["0.68", "0.6800"], tol: 0.01, hint: "b1值" },
        { label: "均值CI下限", answer: "128.40", accept: ["128.40", "128.4"], tol: 0.05, hint: "95% CL Mean 左" },
        { label: "均值CI上限", answer: "132.90", accept: ["132.90", "132.9"], tol: 0.05, hint: "95% CL Mean 右" },
        { label: "预测区间下限", answer: "116.20", accept: ["116.20", "116.2"], tol: 0.05, hint: "95% CL Predict 左" },
        { label: "预测区间上限", answer: "145.10", accept: ["145.10", "145.1"], tol: 0.05, hint: "95% CL Predict 右" }
      ],
      fullAnswer: "1. 回归方程：ŷ = 72.45 + 0.68 X₁ + 1.15 X₂。\n2. 相对贡献：看标准偏回归系数 |Standardized Est|，年龄（0.5420）> BMI（0.3160），年龄对收缩压相对贡献更大。\n3. 专业解释：在 BMI 保持不变的条件下，年龄每增加 1 岁，收缩压平均升高 0.68 mmHg。\n4. 区间读取：95% 均值置信区间（95% CL Mean）为 (128.40, 132.90) mmHg（较窄，估计同特征人群平均水平）；95% 个体容许预测区间（95% CL Predict）为 (116.20, 145.10) mmHg（较宽，预测单个新个体可能落入的范围）。",
      analysis: "【一句话秒懂】老师录音 30:20 专门把“95% 均值置信区间 vs 95% 容许预测区间”单独拎出来强调，记住：`CL Mean` 窄（估总体均值），`CL Predict` 宽（预测单个人）！\n【手把手拆解】这道题串起了老师点名的教材 P358–359 全部四个动作：① 用 `Estimate` 写方程；② 比较贡献绝不能看原始 `b`（1.15 > 0.68 是假象！），必须看 `Standardized Est`（0.5420 > 0.3160）；③ 解释 `b₁` 必须加上“在 BMI（其他自变量）保持不变的条件下”；④ 准确区分 `95% CL Mean` 与 `95% CL Predict`。\n【避坑提醒】偏回归系数解释如果漏掉“在其他自变量保持不变的条件下”这半句，阅卷必扣分！"
    },
    {
      id: "aud-ch17-c2",
      type: "cloze",
      category: "计算分析题（SAS读图·老师划重点）",
      stem: "【录音 27:52–28:01 教材 P363 偏相关读图】为探讨 40 名儿童肺活量（y）与身高（x₁）、体重（x₂）的关系，在控制年龄（x₃）的影响后，SAS `PROC CORR`（加 `PARTIAL x3;`）输出偏相关系数矩阵如下。请读出控制年龄后肺活量与身高、体重的偏相关系数及检验结论。",
      sasOutput:
        "      Pearson Partial Correlation Coefficients, N = 40\n" +
        "                Prob > |r| under H0: Partial Rho=0\n" +
        "                      y           x1          x2\n" +
        "          y       1.00000     0.61245     0.21480\n" +
        "                              <.0001      0.1892\n" +
        "         x1       0.61245     1.00000     0.48310\n" +
        "                  <.0001                  0.0018",
      formula: "偏相关分析表每格上下两行：上行 = 偏相关系数 r，下行 = P 值（Prob > |r|）；控制变量后的自由度 ν = n - 2 - k（k 为控制变量个数）",
      template: "1. SAS 偏相关分析是在 `PROC CORR` 过程步中使用 {{0}} 语句指定控制变量（本题控制年龄 x₃，k = 1）。\n2. 在控制年龄 x₃ 的影响后，肺活量 y 与身高 x₁ 的偏相关系数 r = {{1}}，P = {{2}} < 0.05，说明剔除年龄影响后两者仍存在有统计学意义的正相关。\n3. 在控制年龄 x₃ 的影响后，肺活量 y 与体重 x₂ 的偏相关系数 r = {{3}}，P = {{4}} > 0.05，说明剔除年龄影响后两者偏相关 {{5}} 统计学意义。",
      blanks: [
        { label: "控制变量语句", answer: "PARTIAL", accept: ["PARTIAL", "partial"], hint: "PROC CORR 中的语句" },
        { label: "y与x1偏相关", answer: "0.61245", accept: ["0.61245", "0.6125", "0.612", "0.61"], tol: 0.005, hint: "上行数字" },
        { label: "y与x1 P值", answer: "<.0001", accept: ["<.0001", "<0.0001"], hint: "下行P值" },
        { label: "y与x2偏相关", answer: "0.21480", accept: ["0.21480", "0.2148", "0.215", "0.21"], tol: 0.005, hint: "上行数字" },
        { label: "y与x2 P值", answer: "0.1892", accept: ["0.1892"], tol: 0.001, hint: "下行P值" },
        { label: "统计结论", answer: "无", accept: ["无", "没有"], hint: "有/无" }
      ],
      fullAnswer: "1. 在 `PROC CORR` 中用 `PARTIAL x3;` 控制年龄。\n2. 控制年龄后，肺活量 y 与身高 x₁ 偏相关系数 r = 0.61245，P < 0.0001（< 0.05），存在有统计学意义的中度正相关。\n3. 控制年龄后，肺活量 y 与体重 x₂ 偏相关系数 r = 0.21480，P = 0.1892（> 0.05），偏相关无统计学意义。",
      analysis: "【一句话秒懂】SAS 相关/偏相关矩阵表超级好读：每个格子里**上面是相关系数 r，下面是对应的 P 值**，对角线永远是 1.00000！\n【手把手拆解】老师录音专门翻到教材 P363 问大家“偏相关分析表会读吗”。看 `y` 行与 `x1` 列交叉格得 `r = 0.61245, P < 0.0001`；看 `y` 行与 `x2` 列交叉格得 `r = 0.21480, P = 0.1892 > 0.05`。\n【避坑提醒】偏相关结论一定要带上前提语“在控制了（年龄 x₃）的线性影响后”，且自由度会每多控制 1 个变量就减少 1（`ν = n - 2 - k`）。"
    }
  ]);

  // ==================== 第十八章 Logistic 回归（+1 题） ====================
  appendToMockChapter(18, "第十八章 Logistic 回归分析", "教材 P392–393 二分类 Logistic 回归全模型三步读图", [
    {
      id: "aud-ch18-c1",
      type: "cloze",
      category: "计算分析题（SAS读图·老师划重点）",
      stem: "【录音 30:41–34:25 教材 P392–393 必考全模型】探讨某地区居民发生 2 型糖尿病（y=1 患病，y=0 未患病）的影响因素，纳入腹型肥胖（x₁：1=是, 0=否）与规律运动（x₂：1=是, 0=否），SAS `PROC LOGISTIC DESCENDING` 输出全模型结果如下。请完成全模型检验、回归方程书写及 OR 值专业解释。",
      sasOutput:
        "        Testing Global Null Hypothesis: BETA=0\n" +
        "Test                 Chi-Square    DF    Pr > ChiSq\n" +
        "Likelihood Ratio        28.4620     2        <.0001\n" +
        "Score                   26.9150     2        <.0001\n" +
        "Wald                    22.1040     2        <.0001\n\n" +
        "       Analysis of Maximum Likelihood Estimates\n" +
        "Parameter    DF   Estimate   Std Error   Wald ChiSq   Pr > ChiSq\n" +
        "Intercept     1    -1.8250      0.3410      28.6420       <.0001\n" +
        "x1            1     1.0986      0.2850      14.8588       0.0001\n" +
        "x2            1    -0.6931      0.2710       6.5413       0.0105\n\n" +
        "                Odds Ratio Estimates\n" +
        "Effect     Point Estimate    95% Wald Confidence Limits\n" +
        "x1                  3.000          1.716        5.245\n" +
        "x2                  0.500          0.294        0.851",
      formula: "教材 P392–393 三步：① 全模型常看 Likelihood Ratio → ② 方程左边必写 ln[P/(1-P)] → ③ OR = exp(β)，95% CI 不包 1 有意义",
      template: "1. 全模型假设检验：在 `Testing Global Null Hypothesis: BETA=0` 表中，常看 {{0}}（似然比检验），得 χ² = {{1}}（DF = 2），P = {{2}} < 0.05，说明整个 Logistic 回归模型有统计学意义。\n2. Logistic 回归方程（左边不可直接写 P！）：{{3}} = -1.8250 + 1.0986 X₁ - 0.6931 X₂。\n3. OR 值与 95% CI 解释：\n  ① 腹型肥胖（X₁）：OR = {{4}}（95% CI：1.716 ~ 5.245，不包含 1），属于 {{5}} 因素，控制规律运动后，腹型肥胖者患 2 型糖尿病的优势（风险）是非肥胖者的 3.00 倍；\n  ② 规律运动（X₂）：OR = {{6}}（95% CI：0.294 ~ 0.851，不包含 1），属于 {{7}} 因素，控制腹型肥胖后，规律运动者患病优势（风险）可降低 {{8}}%。",
      blanks: [
        { label: "全模型首选检验", answer: "Likelihood Ratio", accept: ["Likelihood Ratio", "似然比检验", "似然比", "LR"], hint: "老师强调常看哪一行" },
        { label: "LR卡方值", answer: "28.4620", accept: ["28.4620", "28.462", "28.46"], tol: 0.01, hint: "Chi-Square" },
        { label: "LR P值", answer: "<.0001", accept: ["<.0001", "<0.0001"], hint: "Pr > ChiSq" },
        { label: "方程左侧", answer: "ln[P/(1-P)]", accept: ["ln[P/(1-P)]", "logit(P)", "logit(p)", "ln(P/(1-P))", "ln(p/(1-p))"], hint: "logit(P) 或 ln[P/(1-P)]" },
        { label: "x1 OR", answer: "3.000", accept: ["3.000", "3.00", "3.0", "3"], tol: 0.01, hint: "Point Estimate" },
        { label: "x1性质", answer: "危险", accept: ["危险", "有害", "致病"], hint: "危险/保护" },
        { label: "x2 OR", answer: "0.500", accept: ["0.500", "0.50", "0.5"], tol: 0.01, hint: "Point Estimate" },
        { label: "x2性质", answer: "保护", accept: ["保护", "有利"], hint: "危险/保护" },
        { label: "风险降低百分比", answer: "50", accept: ["50", "50%"], tol: 0.5, hint: "(1 - 0.500) × 100%" }
      ],
      fullAnswer: "1. 全模型检验：看 Likelihood Ratio（似然比检验），χ² = 28.4620，DF = 2，P < 0.0001 < 0.05，模型整体有统计学意义。\n2. 回归方程：logit(P) = ln[P/(1-P)] = -1.8250 + 1.0986 X₁ - 0.6931 X₂。\n3. OR 解释：① 腹型肥胖 X₁ 的 OR = 3.000（95% CI: 1.716~5.245，不含 1），为危险因素，其患病优势为非肥胖者的 3.00 倍；② 规律运动 X₂ 的 OR = 0.500（95% CI: 0.294~0.851，不含 1），为保护因素，其患病优势降低 50%。",
      analysis: "【一句话秒懂】老师录音 30:51 明确说“看一下二分类 Logistic 回归就好了”，核心就是 P393 这三张表：全模型看 `Likelihood Ratio`、方程左边写 `ln[P/(1-P)]`、OR 看是否包 1！\n【手把手拆解】第 1 张表有 LR、Score、Wald 三行，老师明确说“我们常看 `Likelihood Ratio`”；第 2 张表抄 `Estimate` 写方程，左边绝对不能写 `P = ...` 必须写 `ln[P/(1-P)]`；第 3 张表读 OR，`OR = 3.00` 是危险因素，`OR = 0.50` 是保护因素（`1 - 0.50 = 50%` 风险降低）。\n【避坑提醒】万一某自变量的 95% CI 跨越了 1（比如 `0.85 ~ 1.42`），即便点估计值 > 1 也只能说“无统计学意义”，不能下危险因素结论！"
    }
  ]);

  // ==================== 第十九章 生存分析与 Cox 回归（+2 题；生存资料特点简答已由新试卷视频真题 vid-ch19-q1 收录，此处去重） ====================
  appendToMockChapter(19, "第十九章 生存分析", "P431/P434/P429 三大 SAS 读图", [
    {
      id: "aud-ch19-c1",
      type: "cloze",
      category: "计算分析题（SAS读图·老师划重点）",
      stem: "【录音 35:01–37:05 教材 P431 & P434 联合读图】比较甲、乙两种化疗方案对晚期胃癌患者生存时间（月）的影响，SAS `PROC LIFETEST METHOD=KM` 输出甲组四分位数估计表与两组生存曲线比较检验表如下。请读出甲组中位生存时间及其 95% 置信区间，并判断两组生存曲线差异是否有统计学意义。",
      sasOutput:
        "             Quartile Estimates (Group = 甲方案)\n" +
        "Percent   Point Estimate       95% Confidence Interval\n" +
        "                              Transform    [Lower    Upper)\n" +
        "   75          32.50           LOGLOG      24.00      .\n" +
        "   50          18.60           LOGLOG      12.40    26.80\n" +
        "   25           9.20           LOGLOG       5.10    14.30\n\n" +
        "              Test of Equality over Strata\n" +
        "Test         Chi-Square    DF    Pr > Chi-Square\n" +
        "Log-Rank         6.8420     1             0.0089\n" +
        "Wilcoxon         5.1210     1             0.0236",
      formula: "教材 P431 中位生存时间看 Percent = 50 行的 Point Estimate 与 95% CI；教材 P434 组间比较看 Log-Rank 行",
      template: "1. 中位生存时间读图（教材 P431）：在 `Quartile Estimates` 表中应读取 Percent = {{0}} 这一行，甲方案患者的中位生存时间点估计值为 {{1}} 个月，其 95% 置信区间为（{{2}}，{{3}}）个月。\n2. 组间生存曲线比较（教材 P434）：在 `Test of Equality over Strata` 表中读取 {{4}} 检验，得 χ² = {{5}}（DF = 1），P = {{6}} < 0.05。\n3. 结论：按 α = 0.05 水准拒绝 H₀，可认为甲、乙两种化疗方案患者的总体生存曲线差异 {{7}} 统计学意义。",
      blanks: [
        { label: "中位百分位", answer: "50", accept: ["50", "50%"], tol: 0.1, hint: "75/50/25选哪个" },
        { label: "中位点估计", answer: "18.60", accept: ["18.60", "18.6"], tol: 0.05, hint: "Point Estimate" },
        { label: "95% CI下限", answer: "12.40", accept: ["12.40", "12.4"], tol: 0.05, hint: "Lower" },
        { label: "95% CI上限", answer: "26.80", accept: ["26.80", "26.8"], tol: 0.05, hint: "Upper" },
        { label: "组间检验名", answer: "Log-Rank", accept: ["Log-Rank", "Log-rank", "log-rank"], hint: "最常用检验" },
        { label: "Log-Rank卡方", answer: "6.8420", accept: ["6.8420", "6.842", "6.84"], tol: 0.01, hint: "Chi-Square" },
        { label: "Log-Rank P值", answer: "0.0089", accept: ["0.0089"], tol: 0.0005, hint: "Pr > Chi-Square" },
        { label: "结论", answer: "有", accept: ["有", "具有"], hint: "有/无" }
      ],
      fullAnswer: "1. 甲方案中位生存时间看 Percent = 50 行：点估计值为 18.60 个月，95% 置信区间为 (12.40, 26.80) 个月。\n2. 两组生存曲线比较看 Log-Rank 检验：χ² = 6.8420，DF = 1，P = 0.0089 < 0.05，按 α = 0.05 水准拒绝 H₀，认为甲、乙两方案总体生存曲线差异有统计学意义。",
      analysis: "【一句话秒懂】P431 表里 75、50、25 三行别看花眼，中位生存时间永远认准 `50` 那一行；P434 组间比较永远优先看 `Log-Rank`！\n【手把手拆解】老师录音 36:05 专门强调表里有 75、50、25 百分位，要会找中位生存时间的点估计值及 95% CI 上下限；38:05 又强调 P434 看 `Log-Rank` 检验判断两方案差异。\n【避坑提醒】当 75% 行的上限出现小数点 `.` 时，说明随访末期累积死亡比例尚未达到 75% 或样本量不足以估计出上限，这是正常现象，并不影响 50% 中位生存时间的读取。"
    },
    {
      id: "aud-ch19-c2",
      type: "cloze",
      category: "计算分析题（SAS读图·老师划重点）",
      stem: "【录音 35:37–37:25 教材 P429 Cox 回归全模型读图】对 150 例肝癌术后患者进行 Cox 比例风险回归分析，探讨肿瘤分期（stage：Ⅲ期=1，Ⅰ~Ⅱ期=0）与术后靶向治疗（target：有=1，无=0）对死亡风险的影响，SAS `PROC PHREG` 输出如下。请完成全模型检验，并按规范口径专业解释 HR 值及 95% 置信区间。",
      sasOutput:
        "        Testing Global Null Hypothesis: BETA=0\n" +
        "Test                 Chi-Square    DF    Pr > ChiSq\n" +
        "Likelihood Ratio        19.6540     2        <.0001\n" +
        "Score                   18.9210     2        <.0001\n" +
        "Wald                    17.4080     2        0.0002\n\n" +
        "        Analysis of Maximum Likelihood Estimates\n" +
        "Parameter  DF  Estimate  Std Error  Chi-Square  Pr>ChiSq  Hazard Ratio  95% HR Confidence Limits\n" +
        "stage       1    0.6419     0.2150      8.9136    0.0028         1.900        1.247       2.896\n" +
        "target      1   -0.5108     0.2040      6.2696    0.0123         0.600        0.402       0.895",
      formula: "教材 P429 Cox 读图：全模型同样常看 Likelihood Ratio；HR 解释口径与 OR 相同（看 95% CI 是否包 1，按倍数或 |HR-1|×100% 解释）",
      template: "1. 全模型假设检验：看 {{0}}（似然比检验），χ² = {{1}}（DF = 2），P = {{2}} < 0.05，说明该 Cox 比例风险回归模型整体有统计学意义。\n2. 肿瘤分期（stage）的 HR 解释：HR = {{3}}（95% CI：1.247 ~ 2.896，不包含 1，P = 0.0028 < 0.05），属于 {{4}} 因素；控制靶向治疗后，Ⅲ期患者死亡风险是Ⅰ~Ⅱ期患者的 1.90 倍（即死亡风险增加 {{5}}%）。\n3. 术后靶向治疗（target）的 HR 解释：HR = {{6}}（95% CI：0.402 ~ 0.895，不包含 1，P = 0.0123 < 0.05），属于 {{7}} 因素；控制肿瘤分期后，接受靶向治疗者死亡风险可降低 {{8}}%。",
      blanks: [
        { label: "全模型检验", answer: "Likelihood Ratio", accept: ["Likelihood Ratio", "似然比检验", "似然比", "LR"], hint: "与Logistic相同" },
        { label: "LR卡方值", answer: "19.6540", accept: ["19.6540", "19.654", "19.65"], tol: 0.01, hint: "Chi-Square" },
        { label: "LR P值", answer: "<.0001", accept: ["<.0001", "<0.0001"], hint: "Pr > ChiSq" },
        { label: "stage HR", answer: "1.900", accept: ["1.900", "1.90", "1.9"], tol: 0.01, hint: "Hazard Ratio" },
        { label: "stage性质", answer: "危险", accept: ["危险", "有害", "促死"], hint: "危险/保护" },
        { label: "增加百分比", answer: "90", accept: ["90", "90%"], tol: 0.5, hint: "(1.900 - 1) × 100%" },
        { label: "target HR", answer: "0.600", accept: ["0.600", "0.60", "0.6"], tol: 0.01, hint: "Hazard Ratio" },
        { label: "target性质", answer: "保护", accept: ["保护", "有利"], hint: "危险/保护" },
        { label: "降低百分比", answer: "40", accept: ["40", "40%"], tol: 0.5, hint: "(1 - 0.600) × 100%" }
      ],
      fullAnswer: "1. 全模型检验：Likelihood Ratio χ² = 19.6540，DF = 2，P < 0.0001 < 0.05，模型整体有统计学意义。\n2. stage：HR = 1.900（95% CI: 1.247 ~ 2.896，不含 1），为危险因素；在控制靶向治疗条件下，Ⅲ期患者死亡风险是Ⅰ~Ⅱ期的 1.90 倍（风险增加 90%）。\n3. target：HR = 0.600（95% CI: 0.402 ~ 0.895，不含 1），为保护因素；在控制肿瘤分期条件下，术后靶向治疗使患者死亡风险降低 40%。",
      analysis: "【一句话秒懂】老师录音 37:00 原话重点提醒：Cox 的 `HR` 读法跟 Logistic 的 `OR` 一模一样——先看 95% CI 包不包 1，再算倍数或 `|HR - 1| × 100%`！\n【手把手拆解】`HR = 1.900` 表示“是参照组的 1.90 倍”或“增加 `1.90 - 1 = 90%`”；`HR = 0.600` 表示“是参照组的 0.60 倍”或“降低 `1 - 0.60 = 40%`”。全模型显著性同样首选 `Likelihood Ratio`。\n【避坑提醒】注意 Cox 回归模型**没有截距项**（基线风险 `h₀(t)` 在模型外），所以参数估计表里不会出现 `Intercept` 行，切勿自己瞎编截距！"
    }
  ]);

  // ==================== 自动追加「🔴 老师考前口头划重点」到 window.STUDY_NOTES.chapters ====================
  (function patchStudyNotes() {
    if (!window.STUDY_NOTES || !window.STUDY_NOTES.chapters) return;

    var audioNotesPatch = {
      "2":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **选择题必看三件套**：SAS 常用窗口概念（Editor / Log / Output）、**正态性检验调用过程步**（`PROC UNIVARIATE`）、**数据集纵向/横向合并**（纵向 `SET`，横向先 `SORT` 再 `MERGE`）。\n" +
        "- **大题总口径**：本次期末计算分析题**全部以看 SAS 输出结果为主**，考场“给你哪个表就用哪个表”。",

      "3":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **明确题型**：数值变量资料与分类变量资料的统计描述指标（如集中位置看均值、离散程度看标准差）**肯定以选择题呈现**。",

      "4":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **明确题型**：分类变量资料的统计描述（率、构成比、相对比）**肯定以选择题呈现**，重点辨析构成比不能代率。",

      "5":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **对称性与面积换算**：正态分布与 t 分布均左右对称；**概率 = 概率密度曲线与横轴围成的面积**，熟练运用 `±1.96`（95%）与 `±2.58`（99%）进行单侧/不对称区间的面积换算（如 `Z > -1.96` 为 97.5%）。",

      "6":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **🔴 简答题必考重点**：**样本含量（样本量）估算**的概念、意义及五大影响因素（α、β/检验效能、δ、σ/π、单双侧）及方向，兼考选择题！\n" +
        "- **选择题点名**：**实验设计三要素**（受试对象、处理因素、实验效应）与**析因设计**（理解概念及 `3×5`、`2×2×3` 数值相乘所代表的因素数、水平数与组合数）。",

      "7":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **🔴 简答题必考重点**：结合第 6 章全面掌握**样本含量（样本量）估算**相关概念、定义与影响因素。",

      "9":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **🔴 必考 SAS 读图大题（教材 P179）**：重点掌握**单样本 t 检验**与**配对 t 检验**！\n" +
        "- **强制两步走（漏第一步必扣分）**：① 先做**正态性检验**（`n < 50` 看 Shapiro-Wilk W，`n ≥ 50` 看 Kolmogorov-Smirnov D）；② 满足正态性后，在 `Tests for Location: Mu0=0` 中读 **`Student's t`** 行的 t 值与 P 值，按水准下结论。\n" +
        "- **选择题点名**：t 检验与 ANOVA 均为检验**总体均数**的参数检验；牢记各类 t 检验的**自由度 ν**。",

      "10":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **🔴 必考 SAS 读图大题（教材 P200）**：重点掌握**完全随机设计单因素方差分析**三步读图：① 逐组做**正态性检验** → ② 看 **`Levene's Test`** 做方差齐性检验 → ③ 满足后看**方差分析表（ANOVA）**下结论。\n" +
        "- **选择题点名**：整体方差分析有统计学意义后须做**两两比较**，牢记常用两两比较方法（SNK-q / Dunnett-t / LSD-t / Bonferroni）。",

      "11":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **概念易错点名**：**秩和检验是非参数检验，卡方检验也是非参数检验**！（区别于检验总体均数的 t 检验和方差分析）；熟悉常见秩和检验名称与适用设计。",

      "12":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **🔴 必考 SAS 读图大题（教材 P251、P253）**：重点聚焦**配对设计卡方检验**——① P251 读 **`McNemar's Test`** 判两法差异；② P253 重点关注**关联分析与一致性检验（Kappa 系数）**！\n" +
        "- **选择题点名**：完全随机 vs 配对四格表卡方的条件区分，以及**何时使用 Fisher 确切概率法**。",

      "13":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **高频简答/选择点名**：课本上**直线相关与直线回归的联系与区别（异同）**及参数 r 与 b 的关系必须熟背。",

      "14":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **明确题型**：**统计图表肯定会考一道选择题**（各类统计图适用场景与绘制规范）。",

      "17":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **🔴 必考 SAS 读图大题（教材 P358、P359、P363）**：\n" +
        "  1. **P359**：会读 `Parameter Estimates` 写回归方程，并读**标准偏回归系数（Standardized Estimate）**比较相对贡献；\n" +
        "  2. **P358**：会规范做**偏回归系数的专业医学解释**（务必写“在其他自变量不变的条件下，每增加 1 单位，Y 平均变化……”）；\n" +
        "  3. **P363**：会读**多变量偏相关分析表**（每格上行 r、下行 P）；\n" +
        "  4. **独家高频**：能准确区分并读出 **`95% CL Mean`（95% 均值置信区间，较窄）**与 **`95% CL Predict`（95% 容许/个体预测区间，较宽）**。",

      "18":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **🔴 必考 SAS 读图大题（教材 P392–393）**：老师明确划定范围——**重点看二分类 Logistic 回归全模型这一页即可！**\n" +
        "- **三步采分铁律**：① 全模型检验**常看 `Likelihood Ratio`（似然比检验）**；② 写回归方程左边必须是 **`ln[P/(1-P)]`（即 `logit(P)`）**，切勿直接写 `P = ...`；③ 读 **`Odds Ratio Estimates`** 解释 OR 值及 95% CI（是否包含 1、危险/保护因素）。",

      "19":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **🔴 简答题必考重点**：**生存资料特点**（删失 + 偏态）与**常用生存分析方法**（KM/寿命表、Log-rank、Cox）及 SAS 过程步（`LIFETEST` 管生存曲线与 Log-rank，`PHREG` 管 Cox 回归）。\n" +
        "- **🔴 必考 SAS 读图大题（教材 P429、P431、P434）**：\n" +
        "  1. **P431**：在 `Quartile Estimates` 表看 **`Percent = 50`** 行读**中位生存时间点估计值**与 **95% CI 上下限**；\n" +
        "  2. **P434**：比较两组治疗方案生存曲线差异，读 **`Log-Rank` 检验**；\n" +
        "  3. **P429**：Cox 回归全模型检验同样**常看 `Likelihood Ratio`**；**HR 值与 95% CI 的专业解释口径与 OR 值完全一致**（看是否包含 1，按倍数或 `|HR - 1| × 100%` 解释风险增减）。",

      "23":
        "\n\n## 🔴 老师考前口头划重点（辅导录音）\n" +
        "- **选择题点名**：重点关注 **漏斗图（Funnel Plot）** 的用途与判读（用于识别 Meta 分析中的**发表偏倚**，不对称提示可能存在偏倚）。"
    };

    var marker = "## 🔴 老师考前口头划重点（辅导录音）";
    for (var chKey in audioNotesPatch) {
      if (Object.prototype.hasOwnProperty.call(audioNotesPatch, chKey)) {
        var chObj = window.STUDY_NOTES.chapters[chKey];
        if (chObj && typeof chObj.content === "string" && chObj.content.indexOf(marker) === -1) {
          chObj.content = chObj.content.replace(/\n*---\s*$/, "") + audioNotesPatch[chKey] + "\n\n---";
        }
      }
    }
  })();
})();
