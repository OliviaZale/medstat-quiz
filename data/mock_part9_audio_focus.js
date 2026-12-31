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
  appendToMockChapter(9, "第九章 两组数值变量资料均数比较的 t 检验", "教材 P179–180 单样本与配对 t 检验 SAS 原图读图", [
    {
      id: "aud-ch9-c1",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 9-1（P164/P179）& 例 9-2（P165/P180）】\n① **例 9-1（单样本 t 检验）**：某心脑血管病流行病学课题组于 2020 年对苏州市某县级市开展骨质疏松高危人群筛查，随机抽取 20 名 30~50 岁骨质疏松高危居民，测得其空腹血糖值（mmol/L，样本均数 x̄ = 5.43，标准差 s = 0.718）。已知既往大规模调查显示 30~50 岁一般人群空腹血糖总体均数 μ₀ = 5.1 mmol/L，试问骨质疏松高危人群空腹血糖水平是否与一般人群有差别？\n② **例 9-2（配对 t 检验）**：为研究口服补充维生素 D₃（VD₃）对绝经后妇女血中 25(OH)D 水平的影响，对 25 名绝经后妇女每日口服 2000 IU VD₃ 持续 1 年，测量服药前（x₁）和 1 年后（x₂）血中 25(OH)D 水平（nmol/L），差值 d = x₂ − x₁ 经检验服从正态分布。\n请结合下方两张教材真实 SAS 输出原图完成规范统计推断。",
      sasImages: [
        { src: "images/sas/ch09_p179_onesample_t.png", caption: "教材 P179 · 例 9-1 单样本 t 检验（正态性检验 + ttest）SAS 原图" },
        { src: "images/sas/ch09_p180_paired_t.png", caption: "教材 P180 · 例 9-2 配对 t 检验（Tests for Location: Mu0=0 + ttest）SAS 原图" }
      ],
      sasOutput:
        "【教材 P179 例 9-1 单样本 t 检验 (n=20, h0=5.1)】\n" +
        "Tests for Normality:\n" +
        "  Shapiro-Wilk        W  0.959742   Pr < W   0.5387\n" +
        "  Kolmogorov-Smirnov  D  0.156451   Pr > D  >0.1500\n" +
        "DF = 19,  t Value = 2.05,  Pr > |t| = 0.0539\n\n" +
        "【教材 P180 例 9-2 配对 t 检验 (n=25, d=x2-x1)】\n" +
        "Tests for Location: Mu0 = 0\n" +
        "  Student's t   t  7.883111   Pr > |t|    <.0001\n" +
        "  Sign          M      11.5   Pr >= |M|   <.0001\n" +
        "  Signed Rank   S     161.5   Pr >= |S|   <.0001\n" +
        "N = 25, Mean = 26.5200, Std Dev = 16.8208, DF = 24, t = 7.88, Pr > |t| <.0001",
      formula: "教材 P179–180 单样本/配对 t 检验两步法：① 正态性检验（n<50 看 Shapiro-Wilk W，n≥50 看 Kolmogorov-Smirnov D，α=0.10）→ ② 满足正态读 Student's t / ttest（ν = n-1，α=0.05）",
      template: "1. 例 9-1 正态性检验（教材 P179）：样本量 n = 20 < 50，应选用 {{0}} 检验（W 检验），由图得 W = 0.959742，P = {{1}} > 0.10，不拒绝 H₀，认为变量 x 服从正态分布。\n2. 例 9-1 单样本 t 检验：满足正态性，自由度 ν = {{2}}，由表读得 t = {{3}}，P = {{4}} > 0.05，按 α = 0.05 水准 {{5}} H₀。\n3. 例 9-2 配对 t 检验（教材 P180，对子数 n = 25，差值 d 满足正态）：在 `Tests for Location: Mu0 = 0` 表中读取 {{6}} 行，得 t = {{7}}，P = {{8}} < 0.05（对应 ν = 24），按 α = 0.05 水准拒绝 H₀，差异有统计学意义。",
      blanks: [
        { label: "正态检验法", answer: "Shapiro-Wilk", accept: ["Shapiro-Wilk", "SW", "W"], hint: "n < 50 看哪个" },
        { label: "正态P值", answer: "0.5387", accept: ["0.5387"], tol: 0.001, hint: "Pr < W" },
        { label: "例9-1自由度", answer: "19", accept: ["19"], tol: 0.1, hint: "DF = n - 1" },
        { label: "例9-1 t值", answer: "2.05", accept: ["2.05"], tol: 0.01, hint: "t Value" },
        { label: "例9-1 P值", answer: "0.0539", accept: ["0.0539"], tol: 0.0005, hint: "Pr > |t|" },
        { label: "例9-1决策", answer: "不拒绝", accept: ["不拒绝", "接受"], hint: "拒绝/不拒绝" },
        { label: "配对目标行", answer: "Student's t", accept: ["Student's t", "Student t", "t"], hint: "老师反复确认的行名" },
        { label: "例9-2 t值", answer: "7.883111", accept: ["7.883111", "7.883", "7.88"], tol: 0.01, hint: "Student's t 统计量" },
        { label: "例9-2 P值", answer: "<.0001", accept: ["<.0001", "<0.0001"], hint: "Pr > |t|" }
      ],
      fullAnswer: "1. 例 9-1 正态性检验（P179）：n = 20 < 50，选 Shapiro-Wilk（W 检验），W = 0.959742，P = 0.5387 > 0.10，服从正态分布。\n2. 例 9-1 单样本 t 检验：DF = 19，t = 2.05，P = 0.0539 > 0.05，按 α = 0.05 水准不拒绝 H₀，尚不能认为总体均数与 5.1 有差异。\n3. 例 9-2 配对 t 检验（P180）：n = 25，ν = 24，满足正态性后读取 Student's t 行得 t = 7.883111（ttest 为 7.88），P < 0.0001 < 0.05，按 α = 0.05 水准拒绝 H₀，差异有统计学意义。",
      analysis: "【一句话秒懂】老师录音 16:50–19:45 专门翻到教材 P179–180 反复叮嘱：单样本/配对 t 检验必先判正态（<50 看 W，≥50 看 D），正态了就看 `Student's t`！\n【手把手拆解】P179 例 9-1 中 `n = 20 < 50`，先看 `Shapiro-Wilk` 得 `P = 0.5387 > 0.10`（漏掉正态性步骤会直接扣分！），再看 `t = 2.05, P = 0.0539 > 0.05` 故不拒绝 H₀；P180 例 9-2 配对差值正态，不看底下的 `Signed Rank`，直接读第一行 `Student's t` 得 `t = 7.883111, P < 0.0001`。\n【避坑提醒】若差值不满足正态分布（W 检验 P ≤ 0.10），则应改读 `Signed Rank` 行（S = 161.5）做 Wilcoxon 符号秩和检验！"
    }
  ]);

  // ==================== 第十章 方差分析 ANOVA（+1 题） ====================
  appendToMockChapter(10, "第十章 多组样本均数比较的方差分析（ANOVA）", "教材 P202 完全随机设计单因素 ANOVA 三步读图", [
    {
      id: "aud-ch10-c1",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 10-1（P201–202）】为探讨胃黏膜细胞 DNA 含量与胃癌发生发展的关系，测定 4 组不同人群（1=正常人 n=7、2=增生 n=9、3=早期胃癌 n=9、4=晚期胃癌 n=12，总 N = 37）的胃黏膜细胞 DNA 含量。经 `PROC UNIVARIATE NORMAL` 逐组正态性检验，4 组数据均服从正态分布（P 均 > 0.10）。下方为教材 P202 `PROC ANOVA` 输出的真实方差分析表与 Levene 方差齐性检验原图，请按三步法完成统计分析。",
      sasImages: [
        { src: "images/sas/ch10_p202_anova_levene.png", caption: "教材 P202 · 例 10-1 单因素方差分析表与 Levene 方差齐性检验 SAS 原图" }
      ],
      sasOutput:
        "Source           DF   Sum of Squares   Mean Square   F Value   Pr > F\n" +
        "Model             3      699.003878    233.001293     15.35    <.0001\n" +
        "Error            33      500.759365     15.174526\n" +
        "Corrected Total  36     1199.763243\n\n" +
        "     Levene's Test for Homogeneity of DNA Variance\n" +
        "Source      DF   Sum of Squares   Mean Square   F Value   Pr > F\n" +
        "group        3          3038.6        1012.9      2.24    0.1023\n" +
        "Error       33         14942.0         452.8",
      formula: "教材 P202 单因素 ANOVA 三步读图：① 逐组正态性（α=0.10）→ ② Levene's Test 方差齐性（α=0.10）→ ③ ANOVA 表（α=0.05）→ ④ 两两比较",
      template: "1. 第一步（逐组正态性检验）：4 组样本量均 < 50，选用 Shapiro-Wilk（W）检验，各组 P 值均 {{0}} 0.10，满足正态性。\n2. 第二步（方差齐性检验）：读取 `Levene's Test` 表，F = {{1}}，P = {{2}} > 0.10，不拒绝 H₀，认为 4 组总体方差 {{3}}。\n3. 第三步（完全随机设计单因素方差分析）：满足正态与方差齐性，读取上方 ANOVA 表得组间 F = {{4}}（ν₁ = 3, ν₂ = {{5}}），P = {{6}} < 0.05，拒绝 H₀，可认为 4 组人群胃黏膜细胞 DNA 总体均数 {{7}}。\n4. 后续分析：整体有统计学意义后，需进一步做两两比较，任意两组间比较常用 {{8}} 检验，多个试验组与同一对照组比较常用 Dunnett-t 检验。",
      blanks: [
        { label: "正态P比较", answer: "大于", accept: ["大于", ">"], hint: "大于/小于" },
        { label: "Levene F值", answer: "2.24", accept: ["2.24"], tol: 0.01, hint: "Levene F Value" },
        { label: "Levene P值", answer: "0.1023", accept: ["0.1023"], tol: 0.001, hint: "Levene Pr > F" },
        { label: "方差齐性结论", answer: "齐", accept: ["齐", "相等", "齐性"], hint: "齐/不齐" },
        { label: "ANOVA F值", answer: "15.35", accept: ["15.35"], tol: 0.01, hint: "Model F Value" },
        { label: "误差自由度ν₂", answer: "33", accept: ["33"], tol: 0.1, hint: "Error DF" },
        { label: "ANOVA P值", answer: "<.0001", accept: ["<.0001", "<0.0001"], hint: "Model Pr > F" },
        { label: "整体结论", answer: "不全相等", accept: ["不全相等", "不全等", "不全相等或全不等", "存在差异"], hint: "切忌写“均不相等”" },
        { label: "任意两两比较法", answer: "SNK-q", accept: ["SNK-q", "SNK", "q检验", "Tukey", "LSD-t", "LSD", "Bonferroni"], hint: "SNK-q / LSD-t / Bonferroni" }
      ],
      fullAnswer: "1. 正态性检验：4 组 n 均 < 50，逐组 W 检验 P 值均 > 0.10，各组均服从正态分布。\n2. 方差齐性检验：Levene's Test 得 F = 2.24，P = 0.1023 > 0.10，不拒绝 H₀，满足方差齐性。\n3. 单因素方差分析：Model 行 F = 15.35（ν₁ = 3, ν₂ = 33），P < 0.0001 < 0.05，拒绝 H₀，可认为 4 组人群胃黏膜细胞 DNA 含量总体均数不全相等。\n4. 后续两两比较：任意两组间比较常用 SNK-q 检验（或 LSD-t / Bonferroni 法），多试验组与同一对照组比较用 Dunnett-t 检验。",
      analysis: "【一句话秒懂】老师在录音 21:05–23:45 专门强调单因素方差分析必须走三步：先逐组正态 → 再看 `Levene's Test`（F=2.24, P=0.1023）→ 最后看 ANOVA 表（F=15.35, P<.0001）！\n【手把手拆解】注意教材 P202 原图同时给出两张带 `F Value` 的表：下方 `Levene's Test` 是检验方差齐性的（看 `α = 0.10`，`0.1023 > 0.10` 刚好过关！），上方 ANOVA 表才是比较 4 组均数差异的（看 `α = 0.05`，`F = 15.35, P < 0.0001` 拒绝 H₀）。\n【避坑提醒】整体 ANOVA 拒绝 H₀ 后千万别写成“4 组总体均数均不相等”，规范表述必须是“不全相等”，需要靠后续两两比较才能确定具体哪两组不同！"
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
  appendToMockChapter(12, "第十二章 分类变量资料的统计学推断（χ² 检验）", "教材 P251 & P253–254 配对卡方与关联/一致性联合读图", [
    {
      id: "aud-ch12-c1",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 12-4（P251）& 例 12-9（P245/P253–254）】\n① **例 12-4（配对四格表差异检验）**：对 200 例对象同时采用两种检测方法检查（a=98, b=30, c=12, d=60，N=200），调用 `PROC FREQ; tables r*c / agree;` 比较两法检出率有无差别。\n② **例 12-9（配对四格表关联性与一致性检验）**：用 ELISA 法与改良 Nijmegen 法同时检测 180 份标本的 FⅧ 同种抗体（表 12-12）：两法均阳 a=48，仅 ELISA 阳 b=30，仅改良 Nijmegen 阳 c=12，两法均阴 d=90（合计 N=180），调用 `chisq` 与 `test kappa` 分析两法检测结果的关联性与一致性。\n请结合下方三张教材真实 SAS 输出原图完成统计推断。",
      sasImages: [
        { src: "images/sas/ch12_p251_mcnemar.png", caption: "教材 P251 · 例 12-4 配对卡方 McNemar 检验 SAS 原图" },
        { src: "images/sas/ch12_p253_phi_chisq.png", caption: "教材 P253 · 例 12-9 配对四格表关联性分析（Chi-Square / Phi）SAS 原图" },
        { src: "images/sas/ch12_p254_kappa.png", caption: "教材 P254 · 例 12-9 Simple Kappa 一致性检验 SAS 原图" }
      ],
      sasOutput:
        "【教材 P251 例 12-4 McNemar's Test】\n" +
        "  Statistic (S) = 7.7143,  DF = 1,  Pr > S = 0.0055\n\n" +
        "【教材 P253 例 12-9 关联性分析】\n" +
        "  Chi-Square = 49.2760 (DF = 1, Prob <.0001),  Phi Coefficient = 0.5232\n\n" +
        "【教材 P254 例 12-9 Simple Kappa】\n" +
        "  Kappa = 0.5116, ASE = 0.0641, 95% CI: 0.3859 ~ 0.6373\n" +
        "  Test of H0: Kappa=0 -> Z = 7.0197, Two-sided Pr > |Z| <.0001 (N = 180)",
      formula: "配对差异看 McNemar（只看 b 与 c，b+c<40 看 Exact）；关联看 Chi-Square 与 Phi；一致性看 Simple Kappa（>0.75 极好，0.40~0.75 中等，<0.40 较差）",
      template: "1. 配对阳性率差异检验（教材 P251 例 12-4）：读取 `McNemar's Test` 表，S（χ²）= {{0}}，DF = 1，P = {{1}} < 0.05，按 α = 0.05 水准拒绝 H₀，说明两法检出率差异 {{2}} 统计学意义。\n2. 关联性分析（教材 P253 例 12-9）：χ² = {{3}}（P < 0.0001），Phi 系数 = {{4}}，说明两种检测方法之间存在关联性。\n3. 一致性检验（教材 P254 例 12-9）：读取 `Simple Kappa Coefficient` 表，Kappa = {{5}}，其 95% 置信区间为（{{6}}，{{7}}），假设检验 Z = {{8}}（P < 0.0001）；Kappa 介于 0.40 ~ 0.75 之间，提示两法一致性为 {{9}} 程度。",
      blanks: [
        { label: "McNemar统计量", answer: "7.7143", accept: ["7.7143", "7.714", "7.71"], tol: 0.01, hint: "Statistic (S)" },
        { label: "McNemar P值", answer: "0.0055", accept: ["0.0055"], tol: 0.0005, hint: "Pr > S" },
        { label: "差异结论", answer: "有", accept: ["有", "具有"], hint: "有/无" },
        { label: "关联卡方值", answer: "49.2760", accept: ["49.2760", "49.276", "49.28"], tol: 0.02, hint: "Chi-Square" },
        { label: "Phi系数", answer: "0.5232", accept: ["0.5232", "0.523", "0.52"], tol: 0.005, hint: "Phi Coefficient" },
        { label: "Kappa值", answer: "0.5116", accept: ["0.5116", "0.512", "0.51"], tol: 0.005, hint: "Kappa" },
        { label: "95% CI下限", answer: "0.3859", accept: ["0.3859", "0.386", "0.39"], tol: 0.005, hint: "Lower" },
        { label: "95% CI上限", answer: "0.6373", accept: ["0.6373", "0.637", "0.64"], tol: 0.005, hint: "Upper" },
        { label: "Kappa Z值", answer: "7.0197", accept: ["7.0197", "7.020", "7.02"], tol: 0.01, hint: "Z" },
        { label: "一致程度", answer: "中等", accept: ["中等", "中度", "中"], hint: "极好/中等/较差" }
      ],
      fullAnswer: "1. 配对差异检验（P251 例 12-4 McNemar）：S = 7.7143，DF = 1，P = 0.0055 < 0.05，拒绝 H₀，两法检出率差异有统计学意义。\n2. 关联性分析（P253 例 12-9）：χ² = 49.2760，P < 0.0001，Phi = 0.5232，两种检测方法之间存在关联性。\n3. 一致性检验（P254 例 12-9）：Simple Kappa = 0.5116（95% CI: 0.3859 ~ 0.6373），Z = 7.0197，P < 0.0001，存在一致性且一致度为中等程度。",
      analysis: "【一句话秒懂】老师在录音 25:04–25:40 专门圈出两处：P251 看 `McNemar` 比两法差异，P253–254 看 `Phi` 与 `Simple Kappa` 评两法关联与一致性！\n【手把手拆解】`McNemar` 回答“甲法和乙法谁检出率更高（差异）”，只依赖不一致格子 b 与 c；`Phi` 衡量四格表关联强弱；`Simple Kappa` 回答“两法诊断吻合度高不高（一致性）”，背熟三档界值：`>0.75` 极好、`0.40~0.75` 中等、`<0.40` 较差。\n【避坑提醒】遇到 `b + c < 40` 时（如教材 P251 例 12-5），若 SAS 输出同时给了 `Exact Pr >= S`，必须改读精确概率值并在答题中点明！"
    }
  ]);

  // ==================== 第十三章 直线回归与相关（直线相关与回归区别简答已由 mock-ch13-q10 收录，此处去重） ====================

  // ==================== 第十七章 多重线性回归与偏相关（+2 题） ====================
  appendToMockChapter(17, "第十七章 多重线性回归与相关分析", "教材 P359、P380 多重线性回归/预测区间与 P363 偏相关原图读图", [
    {
      id: "aud-ch17-c1",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 17-1（P357–359 & P380）】某研究者为研究 *CORIN* 基因启动子区域 DNA 甲基化与高血压的关联性，抽取 30 名调查对象，分析其舒张压 y（mmHg）与以下 6 个自变量的多重线性回归关系：年龄 x₁（岁）、性别 x₂（男=1, 女=2）、体质指数 BMI x₃（kg/m²）、空腹血糖 FPG x₄（mmol/L）、总胆固醇 TC x₅（mmol/L）、CpG1 位点 DNA 甲基化水平 x₆（%）。下方给出教材 P359 全模型方差分析与参数估计原图，以及教材 P380 修正模型对新个体 Obs 31（x₁=50, x₂=1, x₃=25, x₄=6, x₅=4, x₆=23）的预测输出原图。请完成整体检验、相对贡献比较、偏回归系数专业解释，并区分读取 95% 均值置信区间与 95% 容许预测区间。",
      sasImages: [
        { src: "images/sas/ch17_p359_reg_anova.png", caption: "教材 P359 · 例 17-1 多重线性回归方差分析（ANOVA）SAS 原图" },
        { src: "images/sas/ch17_p359_reg_params.png", caption: "教材 P359 · 例 17-1 Parameter Estimates（含标准偏回归系数）SAS 原图" },
        { src: "images/sas/ch17_p380_cl_predict.png", caption: "教材 P380 · 例 17-1 预测值、95% CL Mean 与 95% CL Predict SAS 原图" }
      ],
      sasOutput:
        "【教材 P359 ANOVA】Model DF=6, Error DF=23, Total DF=29, F = 37.28, Pr > F <.0001\n" +
        "【教材 P359 Parameter Estimates】\n" +
        "Intercept: 43.01041 (P=0.0277)\n" +
        "x1(年龄):   0.36782 (P=0.0370, StdEst= 0.25292)\n" +
        "x2(性别):   2.93070 (P=0.0858, StdEst= 0.13167)\n" +
        "x3(BMI):    1.11708 (P=0.0437, StdEst= 0.20986)\n" +
        "x4(FPG):    0.00777 (P=0.9965, StdEst= 0.000495)\n" +
        "x5(TC):     4.12195 (P=0.0071, StdEst= 0.29401)\n" +
        "x6(CpG1):  -0.84025 (P=0.0181, StdEst=-0.26207)\n\n" +
        "【教材 P380 Output Statistics (Obs 31)】\n" +
        "Predicted Value = 91.2646,  95% CL Mean: 88.1060 ~ 94.4232,  95% CL Predict: 82.5542 ~ 99.9751",
      formula: "比较贡献看 |Standardized Estimate|（标准偏回归系数）；95% CL Mean = 总体均数置信区间（窄）；95% CL Predict = 个体值容许预测区间（宽）",
      template: "1. 整体回归方差分析（教材 P359）：F = {{0}}（DF = 6, 23），P = {{1}} < 0.05，说明至少有 1 个自变量与舒张压 y 存在线性回归关系。\n2. 有统计学意义的自变量筛选（α = 0.05）：查 `Pr > |t|` 列，x₁、x₃、x₅、x₆ 的 P 值均 < 0.05；其中截距项 b₀ = {{2}}，x₆ 偏回归系数 b₆ = {{3}}。\n3. 相对贡献比较（教材 P359）：消除量纲影响应比较 {{4}} 的绝对值；在有统计学意义的 4 个变量中，贡献最大的是总胆固醇 {{5}}（|b'₅| = {{6}}）。\n4. 偏回归系数专业解释（教材 P358）：在 {{7}} 保持不变的条件下，CpG1 甲基化水平 x₆ 每增加 1%，舒张压 y 平均减少 {{8}} mmHg。\n5. 区间估计区分读取（教材 P380 · Obs 31）：新个体舒张压预测值为 91.2646 mmHg，其总体均数的 95% 置信区间（95% CL Mean）为（{{9}}，{{10}}）mmHg；而单个新个体的 95% 容许预测区间（95% CL Predict）为（{{11}}，{{12}}）mmHg。",
      blanks: [
        { label: "回归F值", answer: "37.28", accept: ["37.28"], tol: 0.02, hint: "ANOVA F Value" },
        { label: "回归P值", answer: "<.0001", accept: ["<.0001", "<0.0001"], hint: "Pr > F" },
        { label: "截距b0", answer: "43.01041", accept: ["43.01041", "43.0104", "43.01"], tol: 0.02, hint: "Intercept Estimate" },
        { label: "b6", answer: "-0.84025", accept: ["-0.84025", "-0.8403", "-0.84"], tol: 0.01, hint: "x6 Estimate（含负号）" },
        { label: "比较指标", answer: "标准偏回归系数", accept: ["标准偏回归系数", "标准化偏回归系数", "标准化回归系数", "Standardized Estimate"], hint: "消除量纲" },
        { label: "贡献最大变量", answer: "x5", accept: ["x5", "TC", "总胆固醇"], hint: "看 |Standardized Estimate|" },
        { label: "最大标准系数", answer: "0.29401", accept: ["0.29401", "0.2940", "0.294"], tol: 0.002, hint: "x5 Standardized Estimate" },
        { label: "控制条件", answer: "其他自变量", accept: ["其他自变量", "其余自变量", "x1、x2、x3、x4、x5"], hint: "固定其他变量" },
        { label: "平均减少量", answer: "0.84025", accept: ["0.84025", "0.8403", "0.84"], tol: 0.01, hint: "|b6|" },
        { label: "均值CI下限", answer: "88.1060", accept: ["88.1060", "88.106", "88.11", "88.1"], tol: 0.05, hint: "95% CL Mean 左" },
        { label: "均值CI上限", answer: "94.4232", accept: ["94.4232", "94.423", "94.42", "94.4"], tol: 0.05, hint: "95% CL Mean 右" },
        { label: "预测区间下限", answer: "82.5542", accept: ["82.5542", "82.554", "82.55", "82.6"], tol: 0.05, hint: "95% CL Predict 左" },
        { label: "预测区间上限", answer: "99.9751", accept: ["99.9751", "99.975", "99.98", "100.0"], tol: 0.05, hint: "95% CL Predict 右" }
      ],
      fullAnswer: "1. 整体回归 ANOVA（P359）：F = 37.28（DF = 6, 23），P < 0.0001 < 0.05，模型整体有统计学意义。\n2. 参数估计与筛选（α = 0.05）：x₁（年龄，P=0.0370）、x₃（BMI，P=0.0437）、x₅（总胆固醇，P=0.0071）、x₆（CpG1 甲基化，P=0.0181）有统计学意义；b₀ = 43.01041，b₆ = -0.84025。\n3. 相对贡献：看 |Standardized Estimate|，排序为 x₅（0.29401）> x₆（0.26207）> x₁（0.25292）> x₃（0.20986），总胆固醇 x₅ 贡献最大。\n4. 专业解释（P358）：在控制其他自变量（年龄、性别、BMI、FPG、TC）保持不变的条件下，CpG1 甲基化水平 x₆ 每增加 1%，舒张压平均减少 0.84025（约 0.84）mmHg。\n5. 预测区间（P380 Obs 31）：95% CL Mean 为 (88.1060, 94.4232) mmHg（窄，总体均数置信区间）；95% CL Predict 为 (82.5542, 99.9751) mmHg（宽，个体容许预测区间）。",
      analysis: "【一句话秒懂】老师录音 26:10–30:35 把教材例 17-1 的四大动作全串起来了：ANOVA 判整体、Estimate 写方程与专业解释、Standardized Estimate 比贡献、区分 `95% CL Mean`（窄）与 `95% CL Predict`（宽）！\n【手把手拆解】P359 原图中 `x2 (P=0.0858)` 与 `x4 (P=0.9965)` 在 α=0.05 水准下无统计学意义；P380 原图是教材里非常经典的排版——注意 `95% CL Mean` 占第 5、6 两列（`88.1060` 与 `94.4232`），`95% CL Predict` 占第 7、8 两列（`82.5542` 与 `99.9751`），最后一列才是 `Residual`（Obs 31 因无实测 y 故残差为 `.`）！\n【避坑提醒】偏回归系数解释如果漏掉“在其他自变量保持不变的条件下”这半句，阅卷必扣分！"
    },
    {
      id: "aud-ch17-c2",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 17-1 偏相关（P363）】在例 17-1（N = 30，*CORIN* 基因甲基化与高血压研究）中，简单相关矩阵显示空腹血糖 x₄（mmol/L）与舒张压 y（mmHg）呈较强正相关（r = 0.77523, P < 0.0001）。现利用 SAS `PROC CORR` 控制年龄 x₁、BMI x₃、总胆固醇 x₅ 与 CpG1 甲基化水平 x₆ 四个因素的线性影响，输出 y 与 x₄ 的偏相关分析原图如下。请读出偏相关系数及检验结论。",
      sasImages: [
        { src: "images/sas/ch17_p363_partial_corr.png", caption: "教材 P363 · 例 17-1 偏相关分析（Pearson Partial Correlation）SAS 原图" }
      ],
      sasOutput:
        "      Pearson Partial Correlation Coefficients, N = 30\n" +
        "                Prob > |r| under H0: Partial Rho = 0\n" +
        "                      y           x4\n" +
        "          y       1.00000     0.03599\n" +
        "                              0.8614\n" +
        "         x4       0.03599     1.00000\n" +
        "                  0.8614",
      formula: "偏相关分析表每格上下两行：上行 = 偏相关系数 r，下行 = P 值（Prob > |r|）；控制 k 个变量后自由度 ν = n - 2 - k",
      template: "1. SAS 偏相关分析是在 `PROC CORR` 过程步中使用 {{0}} 语句指定控制变量（本题控制 x₁, x₃, x₅, x₆，k = 4）。\n2. 由教材 P363 原图读得，在控制年龄、BMI、总胆固醇和 CpG1 甲基化水平后，舒张压 y 与空腹血糖 x₄ 的偏相关系数 r = {{1}}，P = {{2}} > 0.05。\n3. 结论：剔除上述四个混杂因素的线性影响后，空腹血糖与舒张压之间 {{3}} 线性相关关系（与多重线性回归中 x₄ 的偏回归系数检验结论一致）。",
      blanks: [
        { label: "控制变量语句", answer: "PARTIAL", accept: ["PARTIAL", "partial"], hint: "PROC CORR 中的语句" },
        { label: "偏相关系数r", answer: "0.03599", accept: ["0.03599", "0.0360", "0.036"], tol: 0.001, hint: "上行数字" },
        { label: "偏相关P值", answer: "0.8614", accept: ["0.8614"], tol: 0.001, hint: "下行P值" },
        { label: "统计结论", answer: "不存在", accept: ["不存在", "无", "没有"], hint: "存在/不存在" }
      ],
      fullAnswer: "1. 在 `PROC CORR` 中使用 `PARTIAL x1 x3 x5 x6;` 控制 4 个变量。\n2. 控制上述变量后，舒张压 y 与空腹血糖 x₄ 的偏相关系数 r = 0.03599，P = 0.8614 > 0.05。\n3. 结论：按 α = 0.05 水准不拒绝 H₀，可以认为在控制年龄、BMI、总胆固醇和 CpG1 甲基化水平后，空腹血糖与舒张压之间不存在线性相关关系。",
      analysis: "【一句话秒懂】SAS 相关/偏相关矩阵表超级好读：每个格子里**上面是相关系数 r（0.03599），下面是对应的 P 值（0.8614）**，对角线永远是 1.00000！\n【手把手拆解】为什么简单相关时 `r = 0.77523 (P < 0.0001)`，控制其他变量后变成 `r = 0.03599 (P = 0.8614)`？因为简单相关受混杂因素（年龄、BMI、血脂等）干扰产生了“虚假相关”！同一资料控制相同变量时，偏相关系数的假设检验与多重线性回归中偏回归系数的检验结果是等价的。\n【避坑提醒】偏相关结论一定要带上前提语“在控制了（x₁, x₃, x₅, x₆）的影响后”，且自由度为 `ν = n - 2 - k = 30 - 2 - 4 = 24`。"
    }
  ]);

  // ==================== 第十八章 Logistic 回归（+1 题） ====================
  appendToMockChapter(18, "第十八章 Logistic 回归分析", "教材 P392–393 二分类 Logistic 回归全模型原图三步读图", [
    {
      id: "aud-ch18-c1",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 18-1（P387 & P392–393）】为研究肝癌发病的影响因素，某研究团队以首次确诊肝癌患者 60 例为病例组（y=1），同期就诊的非肝病、非肿瘤患者 60 例为对照组（y=0），共 120 例。自变量赋值（表 18-1）：发病年龄 `age`（岁）、性别 `sex`（男=1, 女=2）、目前吸烟 `smoke`（不吸烟=0, 吸烟=1）、目前饮酒 `drink`（不饮酒=0, 偶尔=1, 经常=2）、肝癌家族史 `f_his`（无=0, 有=1）、乙肝表面抗原 `HBsAg`（阴性=0, 阳性=1）、AKT2 基因 rs2304186 位点基因型 `AKT2`（GT或TT=0, GG=1）。运行 SAS `PROC LOGISTIC` 建立二分类全模型，得到教材 P392–393 真实输出原图如下。请完成全模型检验、回归方程书写及 OR 值专业解释。",
      sasImages: [
        { src: "images/sas/ch18_p392_model_info.png", caption: "教材 P392 · 例 18-1 Model Information 与 Response Profile 原图" },
        { src: "images/sas/ch18_p393_global.png", caption: "教材 P393 · 例 18-1 全模型假设检验（Global Null Hypothesis）原图" },
        { src: "images/sas/ch18_p393_mle.png", caption: "教材 P393 · 例 18-1 参数估计表（Maximum Likelihood Estimates）原图" },
        { src: "images/sas/ch18_p393_or.png", caption: "教材 P393 · 例 18-1 优势比（Odds Ratio Estimates）原图" }
      ],
      sasOutput:
        "【教材 P392 Model Information】binary logit, N=120 (y=0: 60, y=1: 60), Probability modeled is y = 1.\n" +
        "【教材 P393 Testing Global Null Hypothesis: BETA=0】\n" +
        "  Likelihood Ratio = 31.6114 (DF=7, <.0001), Score = 28.5904 (0.0002), Wald = 23.5181 (0.0014)\n" +
        "【教材 P393 Analysis of Maximum Likelihood Estimates】\n" +
        "  Intercept=-1.4816 (0.0783), age=0.000590 (0.9678), sex=0.1940 (0.6731), smoke=0.1278 (0.8221),\n" +
        "  drink=0.7205 (0.0327), f_his=1.4058 (0.0145), HBsAg=1.4660 (0.0057), AKT2=0.8994 (0.0374)\n" +
        "【教材 P393 Odds Ratio Estimates】\n" +
        "  age: 1.001 (0.972~1.030); sex: 1.214 (0.493~2.990); smoke: 1.136 (0.373~3.463);\n" +
        "  drink: 2.056 (1.061~3.982); f_his: 4.079 (1.321~12.596); HBsAg: 4.332 (1.531~12.256); AKT2: 2.458 (1.054~5.733)",
      formula: "教材 P392–393 三步：① 全模型常看 Likelihood Ratio → ② 方程左边必写 ln[P/(1-P)] → ③ OR = exp(β)，95% CI 不包 1 有意义",
      template: "1. 全模型假设检验（P393）：在 `Testing Global Null Hypothesis: BETA=0` 表中，常看 {{0}}（似然比检验），得 χ² = {{1}}（DF = 7），P = {{2}} < 0.05，说明整个 Logistic 回归模型有统计学意义。\n2. Logistic 回归方程（左边不可直接写 P！）：{{3}} = {{4}} + 0.000590 age + 0.1940 sex + 0.1278 smoke + 0.7205 drink + 1.4058 f_his + 1.4660 HBsAg + 0.8994 AKT2。\n3. OR 值与 95% CI 专业解释：\n  ① 乙肝表面抗原（HBsAg）：OR = {{5}}（95% CI：{{6}} ~ {{7}}，不包含 1，P = 0.0057），属于 {{8}} 因素，HBsAg 阳性者发生肝癌的风险是阴性者的 4.332 倍；\n  ② 饮酒情况（drink）：OR = {{9}}（95% CI：1.061 ~ 3.982，不包含 1），饮酒每增加一个等级，肝癌发生风险增加 {{10}}%；\n  ③ 年龄（age）、性别（sex）、吸烟（smoke）的 95% 置信区间均包含 {{11}}，故在 α = 0.05 水准下无统计学意义。",
      blanks: [
        { label: "全模型首选检验", answer: "Likelihood Ratio", accept: ["Likelihood Ratio", "似然比检验", "似然比", "LR"], hint: "老师强调常看哪一行" },
        { label: "LR卡方值", answer: "31.6114", accept: ["31.6114", "31.611", "31.61"], tol: 0.02, hint: "Chi-Square" },
        { label: "LR P值", answer: "<.0001", accept: ["<.0001", "<0.0001"], hint: "Pr > ChiSq" },
        { label: "方程左侧", answer: "ln[P/(1-P)]", accept: ["ln[P/(1-P)]", "logit(P)", "logit(p)", "ln(P/(1-P))", "ln(p/(1-p))"], hint: "logit(P) 或 ln[P/(1-P)]" },
        { label: "截距项", answer: "-1.4816", accept: ["-1.4816", "-1.482", "-1.48"], tol: 0.01, hint: "Intercept Estimate" },
        { label: "HBsAg OR", answer: "4.332", accept: ["4.332", "4.33"], tol: 0.01, hint: "Point Estimate" },
        { label: "HBsAg CI下限", answer: "1.531", accept: ["1.531", "1.53"], tol: 0.01, hint: "Lower" },
        { label: "HBsAg CI上限", answer: "12.256", accept: ["12.256", "12.26"], tol: 0.02, hint: "Upper" },
        { label: "HBsAg性质", answer: "危险", accept: ["危险", "有害", "致病"], hint: "危险/保护" },
        { label: "drink OR", answer: "2.056", accept: ["2.056", "2.06"], tol: 0.01, hint: "Point Estimate" },
        { label: "风险增加百分比", answer: "105.6", accept: ["105.6", "105.6%"], tol: 0.2, hint: "(2.056 - 1) × 100%" },
        { label: "无效界值", answer: "1", accept: ["1", "1.0"], tol: 0.01, hint: "OR无效值" }
      ],
      fullAnswer: "1. 全模型检验：看 Likelihood Ratio（似然比检验），χ² = 31.6114，DF = 7，P < 0.0001 < 0.05，模型整体有统计学意义。\n2. 回归方程：ln[P/(1-P)] = -1.4816 + 0.000590 age + 0.1940 sex + 0.1278 smoke + 0.7205 drink + 1.4058 f_his + 1.4660 HBsAg + 0.8994 AKT2。\n3. OR 解释：① HBsAg 的 OR = 4.332（95% CI: 1.531 ~ 12.256，不含 1），为危险因素，阳性者肝癌风险为阴性者的 4.332 倍；② drink 的 OR = 2.056（95% CI: 1.061 ~ 3.982），饮酒每增加一个等级，肝癌风险增加 (2.056 - 1) × 100% = 105.6%；③ f_his（OR=4.079）和 AKT2（OR=2.458）亦为危险因素；age、sex、smoke 的 95% CI 均包含 1，无统计学意义。",
      analysis: "【一句话秒懂】老师录音 30:51 明确说“看一下二分类 Logistic 回归就好了”，核心就是教材 P392–393 这四张原图：确认建模概率 `y = 1`、全模型看 `Likelihood Ratio`、方程左边写 `ln[P/(1-P)]`、OR 看 95% CI 是否包 1！\n【手把手拆解】第 1 张图确认 `Probability modeled is y = 1.`；第 2 张图选 `Likelihood Ratio = 31.6114, P < 0.0001`；第 3 张图抄 `Estimate` 写方程（左边必须是 `ln[P/(1-P)]`）；第 4 张图读 OR，`age/sex/smoke` 的 CI 跨越了 1 所以即使点估计值 > 1 也无统计学意义！\n【避坑提醒】注意教材 P393 原文把 `1.4058 f_his` 印刷漏了个小数点写成 `14058f_his`，做题请以 SAS 参数估计表原图中的 `1.4058` 为准！"
    }
  ]);

  // ==================== 第十九章 生存分析与 Cox 回归（+2 题；生存资料特点简答已由新试卷视频真题 vid-ch19-q1 收录，此处去重） ====================
  appendToMockChapter(19, "第十九章 生存分析", "教材 P431/P434/P429 三大 SAS 原图读图", [
    {
      id: "aud-ch19-c1",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 19-2（P431）& 例 19-5（P423/P434）】\n① **例 19-2（Kaplan-Meier 法估计中位生存时间）**：随访 22 例患者的生存时间（月），运行 `PROC LIFETEST`（`time month*censor(0);`）得到四分位数估计表（教材 P431）。\n② **例 19-5（两组生存曲线比较的 Log-Rank 检验）**：比较 84 例肿瘤患者采用 PRaG 治疗方案（`treat=1`，54 例）与 PRa 放疗联合 PD-1 治疗方案（`treat=2`，30 例）的生存率差异，运行 `PROC LIFETEST`（`strata treat;`）得到检验表（教材 P434）。\n请结合下方两张教材真实 SAS 输出原图，读出中位生存时间及其 95% 置信区间，并判断两组生存曲线差异是否有统计学意义。",
      sasImages: [
        { src: "images/sas/ch19_p431_km_quartile.png", caption: "教材 P431 · 例 19-2 KM 法 Quartile Estimates 四分位数 SAS 原图" },
        { src: "images/sas/ch19_p434_logrank.png", caption: "教材 P434 · 例 19-5 两组生存曲线比较（Log-Rank）SAS 原图" }
      ],
      sasOutput:
        "【教材 P431 例 19-2 Quartile Estimates】\n" +
        "Percent   Point Estimate   Transform   [Lower     Upper)\n" +
        "   75           .           LOGLOG     11.7000      .\n" +
        "   50        11.7000        LOGLOG      9.5000      .\n" +
        "   25         9.5000        LOGLOG      1.7000   11.7000\n\n" +
        "【教材 P434 例 19-5 Test of Equality over Strata】\n" +
        "Log-Rank:  Chi-Square = 4.2174,  DF = 1,  Pr > Chi-Square = 0.0400\n" +
        "Wilcoxon:  Chi-Square = 4.6018,  DF = 1,  Pr > Chi-Square = 0.0319\n" +
        "-2Log(LR): Chi-Square = 2.5107,  DF = 1,  Pr > Chi-Square = 0.1131",
      formula: "教材 P431 中位生存时间看 Percent = 50 行的 Point Estimate 与 95% CI；教材 P434 组间比较看 Log-Rank 行",
      template: "1. 中位生存时间读图（教材 P431 例 19-2）：在 `Quartile Estimates` 表中应读取 Percent = {{0}} 这一行，中位生存时间点估计值为 {{1}} 个月，其 95% 置信区间下限为 {{2}} 个月（上限为缺失值 `.`）。\n2. 组间生存曲线比较（教材 P434 例 19-5）：在 `Test of Equality over Strata` 表中优先读取 {{3}} 检验，得 χ² = {{4}}（DF = 1），P = {{5}} < 0.05。\n3. 结论：按 α = 0.05 水准拒绝 H₀，可认为 PRaG 与 PRa 两种治疗方案患者的总体生存率（生存曲线）差异 {{6}} 统计学意义。",
      blanks: [
        { label: "中位百分位", answer: "50", accept: ["50", "50%"], tol: 0.1, hint: "75/50/25选哪个" },
        { label: "中位点估计", answer: "11.7000", accept: ["11.7000", "11.70", "11.7"], tol: 0.05, hint: "Point Estimate" },
        { label: "95% CI下限", answer: "9.5000", accept: ["9.5000", "9.50", "9.5"], tol: 0.05, hint: "Lower" },
        { label: "组间检验名", answer: "Log-Rank", accept: ["Log-Rank", "Log-rank", "log-rank"], hint: "最常用检验" },
        { label: "Log-Rank卡方", answer: "4.2174", accept: ["4.2174", "4.217", "4.22"], tol: 0.01, hint: "Chi-Square" },
        { label: "Log-Rank P值", answer: "0.0400", accept: ["0.0400", "0.040", "0.04"], tol: 0.001, hint: "Pr > Chi-Square" },
        { label: "结论", answer: "有", accept: ["有", "具有"], hint: "有/无" }
      ],
      fullAnswer: "1. 例 19-2 中位生存时间看 Percent = 50 行：点估计值为 11.7000 个月，95% 置信区间下限为 9.5000 个月，上限因随访末期删失/样本量原因无法估计（显示为 `.`）。\n2. 例 19-5 两组生存曲线比较看 Log-Rank 检验：χ² = 4.2174，DF = 1，P = 0.0400 < 0.05，按 α = 0.05 水准拒绝 H₀，认为两种治疗方案总体生存率差异有统计学意义。",
      analysis: "【一句话秒懂】P431 原图里 75、50、25 三行别看花眼，中位生存时间永远认准 `50` 那一行（11.7000 个月）；P434 组间比较永远优先看 `Log-Rank`（χ²=4.2174, P=0.0400）！\n【手把手拆解】老师录音 36:05 专门强调表里有 75、50、25 百分位，要会找中位生存时间的点估计值及 95% CI 上下限；38:05 又强调 P434 看 `Log-Rank` 检验判断两方案差异。\n【避坑提醒】当 75% 行点估计或 50% 行上限出现小数点 `.` 时，说明随访末期累积死亡比例尚未达到对应百分位或删失较多，无法估计出上限，考场照实说明即可！"
    },
    {
      id: "aud-ch19-c2",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 19-6（P427 & P429）】某医生用 PRaG 方案（布拉格疗法）和放疗联合 PD-1（PRa）治疗肿瘤患者，收集生存资料并进行多因素 Cox 比例风险回归（`PROC PHREG` 逐步回归法）。表 19-6 变量赋值：`treat`（1=PRaG 治疗组, 2=PRa 治疗组）、`age`（年龄，岁）、`ecog`（ECOG 体力状态评分，0~5 分）、`Metas`（淋巴结转移：1=有转移, 0=无转移）、`tumor_n`（肿瘤个数）、结局 `death`（1=死亡, 0=存活）、生存时间 `day_s`（天）。最终进入模型的 5 个自变量真实 SAS 输出原图（教材 P429）如下，请完成全模型检验，并按规范口径专业解释 HR 值及 95% 置信区间。",
      sasImages: [
        { src: "images/sas/ch19_p429_cox.png", caption: "教材 P429 · 例 19-6 多因素 Cox 回归（模型拟合 + 全模型检验 + HR 与 95% CI）SAS 原图" }
      ],
      sasOutput:
        "【教材 P429 Model Fit Statistics】-2 LOG L: 277.459 -> 208.820\n" +
        "【Testing Global Null Hypothesis: BETA = 0】\n" +
        "  Likelihood Ratio = 68.6393 (DF=5, <.0001), Score = 74.9498 (<.0001), Wald = 55.2099 (<.0001)\n" +
        "【Analysis of Maximum Likelihood Estimates】\n" +
        "  treat:   Est=2.08889, P=<.0001, HR=8.076 (95% CI: 3.142 ~ 20.760)\n" +
        "  age:     Est=0.05264, P=0.0373, HR=1.054 (95% CI: 1.003 ~ 1.108)\n" +
        "  ecog:    Est=0.75975, P=0.0116, HR=2.138 (95% CI: 1.185 ~ 3.855)\n" +
        "  Metas:   Est=0.98899, P=0.0113, HR=2.689 (95% CI: 1.251 ~ 5.777)\n" +
        "  tumor_n: Est=0.77443, P=0.0056, HR=2.169 (95% CI: 1.255 ~ 3.751)",
      formula: "教材 P429 Cox 读图：全模型同样常看 Likelihood Ratio；HR 解释口径与 OR 相同（看 95% CI 是否包 1，按倍数或 |HR-1|×100% 解释）",
      template: "1. 全模型假设检验：在 `Testing Global Null Hypothesis: BETA = 0` 表中常看 {{0}}（似然比检验），χ² = {{1}}（DF = 5），P = {{2}} < 0.05，说明该 Cox 比例风险回归模型整体有统计学意义。\n2. 治疗方案（treat）的 HR 解释：HR = {{3}}（95% CI：{{4}} ~ {{5}}，不包含 1，P < 0.0001），属于 {{6}} 因素，控制其他因素后，高风险编码组的死亡风险是参照组的 8.076 倍。\n3. 年龄（age）的 HR 解释：HR = {{7}}（95% CI：1.003 ~ 1.108，不包含 1，P = 0.0373），控制其他因素后，年龄每增加 1 岁，死亡风险增加 {{8}}%。\n4. 远处转移（Metas）的 HR 解释：HR = {{9}}（95% CI：1.251 ~ 5.777，P = 0.0113），控制其他因素后，有转移者死亡风险是无转移者的 2.689 倍。",
      blanks: [
        { label: "全模型检验", answer: "Likelihood Ratio", accept: ["Likelihood Ratio", "似然比检验", "似然比", "LR"], hint: "与Logistic相同" },
        { label: "LR卡方值", answer: "68.6393", accept: ["68.6393", "68.639", "68.64"], tol: 0.02, hint: "Chi-Square" },
        { label: "LR P值", answer: "<.0001", accept: ["<.0001", "<0.0001"], hint: "Pr > ChiSq" },
        { label: "treat HR", answer: "8.076", accept: ["8.076", "8.08"], tol: 0.01, hint: "Hazard Ratio" },
        { label: "treat CI下限", answer: "3.142", accept: ["3.142", "3.14"], tol: 0.01, hint: "Lower" },
        { label: "treat CI上限", answer: "20.760", accept: ["20.760", "20.76"], tol: 0.02, hint: "Upper" },
        { label: "treat性质", answer: "危险", accept: ["危险", "有害", "促死"], hint: "危险/保护" },
        { label: "age HR", answer: "1.054", accept: ["1.054", "1.05"], tol: 0.005, hint: "Hazard Ratio" },
        { label: "年龄每增1岁风险增%", answer: "5.4", accept: ["5.4", "5.4%"], tol: 0.1, hint: "(1.054 - 1) × 100%" },
        { label: "Metas HR", answer: "2.689", accept: ["2.689", "2.69"], tol: 0.01, hint: "Hazard Ratio" }
      ],
      fullAnswer: "1. 全模型检验：Likelihood Ratio χ² = 68.6393，DF = 5，P < 0.0001 < 0.05，模型整体有统计学意义。\n2. treat：HR = 8.076（95% CI: 3.142 ~ 20.760，不含 1），为危险因素，控制其他因素后该组死亡风险是参照组的 8.076 倍。\n3. age：HR = 1.054（95% CI: 1.003 ~ 1.108，不含 1），控制其他因素后年龄每增加 1 岁，死亡风险增加 5.4%。\n4. Metas：HR = 2.689（95% CI: 1.251 ~ 5.777），控制其他因素后转移组死亡风险是无转移组的 2.689 倍；ecog（HR=2.138）与 tumor_n（HR=2.169）亦均为危险因素。",
      analysis: "【一句话秒懂】老师录音 37:00 原话重点提醒：Cox 的 `HR` 读法跟 Logistic 的 `OR` 一模一样——先看 95% CI 包不包 1，再算倍数或 `|HR - 1| × 100%`！\n【手把手拆解】教材 P429 原图中 5 个变量的 95% HR CI 均大于 1 且不包含 1，说明 5 个变量均为有统计学意义的危险因素：如 `age` 的 `HR = 1.054` 表示每增加 1 岁风险增加 `5.4%`；`Metas` 的 `HR = 2.689` 表示死亡风险为参照组的 2.689 倍。全模型显著性同样首选 `Likelihood Ratio`。\n【避坑提醒】注意 Cox 回归模型**没有截距项**（基线风险 `h₀(t)` 在模型外），所以参数估计表里不会出现 `Intercept` 行，切勿自己瞎编截距！"
    }
  ]);

  // ==================== 自动追加「🔴 老师考前口头划重点」到 window.STUDY_NOTES.chapters ====================
  // ==================== 补充：防改卷高频教材原例题（SAS原图）+ 样本量影响方向必考简答 ====================
  appendToMockChapter(6, "第六章 实验研究设计", "样本含量估算影响因素及变化方向", [
    {
      id: "aud-ch6-s1",
      type: "cloze",
      mustExamShort: true,
      category: "🔴 必考简答题（老师点名·样本含量）",
      stem: "【老师录音点名 · 样本含量估算高频追问（第 6、7 章）】请简述实验研究与调查研究中，决定样本含量估算的主要参数，并分别说明当检验水准 α 减小、检验效能 1-β 增大、容许误差 δ 减小、总体标准差 σ 增大以及双侧检验改单侧检验时，所需样本含量 n 将如何变化？",
      formula: "样本含量核心变化口诀：要求越严（α↓、β↓ 即 1-β↑、δ↓）、变异越大（σ↑）、双侧检验 → 所需样本量 n 越大",
      template: "1. 检验水准 α 越小（如 0.05 → 0.01），所需样本量 n 越 {{0}}。\n2. Ⅱ类错误 β 越小（即检验效能 1 − β 越大，如 0.80 → 0.90），所需样本量 n 越 {{1}}。\n3. 容许误差或期望检出的最小差值 δ 越小，所需样本量 n 越 {{2}}。\n4. 总体变异度（标准差 σ）越大，所需样本量 n 越 {{3}}。\n5. 其他条件相同时，双侧检验所需样本量 {{4}} 单侧检验（故双侧改单侧时 n 减小）。",
      blanks: [
        { label: "α减小→n", answer: "大", accept: ["大", "增大", "增加", "多"], hint: "要求更严格" },
        { label: "1-β增大→n", answer: "大", accept: ["大", "增大", "增加", "多"], hint: "把握度更高" },
        { label: "δ减小→n", answer: "大", accept: ["大", "增大", "增加", "多"], hint: "差值越细微" },
        { label: "σ增大→n", answer: "大", accept: ["大", "增大", "增加", "多"], hint: "个体差异越大" },
        { label: "双侧vs单侧", answer: "大于", accept: ["大于", "多于", "高于", ">"], hint: "大于/小于" }
      ],
      analysis: "【一句话秒懂】“精度要求越高（α小、β小、δ小）、个体越杂（σ大）、双侧检验”，就需要越多的样本量 n！\n【手把手拆解】第 6 章（实验研究样本含量，P98）与第 7 章（调查研究样本含量，P137）均为老师开篇明确点名的简答题重点：\n① 检验水准 α：α 越小（允许犯第Ⅰ类错误概率越小），u_α 越大，n 越大；\n② 检验效能 1 − β：1 − β 越大（即 β 越小），u_β 越大，n 越大；\n③ 容许误差/差值 δ：δ 越小（要求检出更细微的差异），分母 δ² 越小，n 越大；\n④ 总体变异 σ（或总体率 π 越接近 0.5）：变异越大，n 越大；\n⑤ 单双侧检验：同等条件下双侧检验 u_{α/2} > u_α，故双侧所需样本量大于单侧；\n⑥ 实际工作中还需在估算值基础上考虑 10%–20% 的失访率/无应答率。"
    }
  ]);

  appendToMockChapter(9, "第九章 两组数值变量资料均数比较的 t 检验", "教材 P181–182 成组 t 检验与 t' 检验 SAS 原图", [
    {
      id: "aud-ch9-c2",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 9-4（P181，成组 t 检验 · 方差齐）】某研究者随机抽取正常血压人群 10 人与高血压人群 10 人，测定其血尿酸水平（已知两组资料均服从正态分布），拟检验高血压人群的血尿酸总体均数是否高于正常血压人群（单侧检验，α = 0.05）。请根据下方教材 P181 真实 SAS `PROC TTEST` 输出原图完成规范统计推断。",
      sasImages: [
        { src: "images/sas/ch09_p181_indep_t.png", caption: "教材 P181 · 例 9-4 完全随机设计成组 t 检验（方差齐性 + Pooled）SAS 原图" }
      ],
      sasOutput:
        "Method         Variances   DF      t Value   Pr > |t|\n" +
        "Pooled         Equal       18        -2.54     0.0206\n" +
        "Satterthwaite  Unequal  16.59        -2.54     0.0215\n\n" +
        "Equality of Variances:\n" +
        "Method     Num DF  Den DF  F Value  Pr > F\n" +
        "Folded F        9       9     1.82  0.3843",
      formula: "成组 t 检验三步法：① 两组正态性（α=0.10）→ ② 方差齐性检验 Folded F（α=0.10）：P>0.10 读 Pooled（ν=n₁+n₂-2），P≤0.10 读 Satterthwaite（t' 检验）→ ③ 单侧检验 P = 双侧 P / 2",
      template: "1. 方差齐性检验：由 `Equality of Variances` 表（`Folded F`）得 F = {{0}}，P = {{1}} > 0.10，按 α = 0.10 水准认为两总体方差 {{2}}。\n2. 均数比较：方差齐应读取 {{3}} 行，自由度 ν = {{4}}，t = {{5}}，双侧 P = {{6}}；本例为单侧检验，单侧 P = 0.0206 / 2 = {{7}} < 0.05，按 α = 0.05 水准拒绝 H₀，认为高血压人群血尿酸水平高于正常血压人群。",
      blanks: [
        { label: "方差齐性F", answer: "1.82", accept: ["1.82"], tol: 0.01, hint: "Folded F" },
        { label: "方差齐性P", answer: "0.3843", accept: ["0.3843"], tol: 0.001, hint: "Pr > F" },
        { label: "方差结论", answer: "齐", accept: ["齐", "相等", "齐性"], hint: "齐/不齐" },
        { label: "选用行", answer: "Pooled", accept: ["Pooled", "pooled", "Equal"], hint: "方差齐读哪行" },
        { label: "自由度DF", answer: "18", accept: ["18"], tol: 0.01, hint: "n1+n2-2" },
        { label: "t值", answer: "-2.54", accept: ["-2.54", "2.54"], tol: 0.02, hint: "t Value" },
        { label: "双侧P值", answer: "0.0206", accept: ["0.0206"], tol: 0.001, hint: "Pooled Pr>|t|" },
        { label: "单侧P值", answer: "0.0103", accept: ["0.0103", "0.010"], tol: 0.001, hint: "双侧P除以2" }
      ],
      analysis: "【一句话秒懂】成组 t 检验先看 `Folded F` 判方差齐性（水准 α=0.10）：`P = 0.3843 > 0.10` 方差齐 → 读 `Pooled` 行（`DF = 18, t = -2.54, 双侧 P = 0.0206`）！\n【教材勘误提醒】教材 P181 文字解说处有两处印刷笔误（把 0.0206 误抄成 0.0215 且把 0.0215/2 误算成 0.107），考场严格以 SAS 表格 `Pooled` 行 `0.0206` 为准，单侧 `P = 0.0206 / 2 = 0.0103 < 0.05`。"
    },
    {
      id: "aud-ch9-c3",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 9-6（P182，成组 t' 检验 · 方差不齐）】某实验采用完全随机设计比较两组受试对象（n₁ = 8，n₂ = 8，均服从正态分布）某项定量指标的总体均数有无差异（双侧 α = 0.05）。请根据下方教材 P182 真实 SAS `PROC TTEST` 输出原图完成规范统计推断。",
      sasImages: [
        { src: "images/sas/ch09_p182_tprime.png", caption: "教材 P182 · 例 9-6 完全随机设计 t' 检验（方差不齐 · Satterthwaite）SAS 原图" }
      ],
      sasOutput:
        "Method         Variances   DF      t Value   Pr > |t|\n" +
        "Pooled         Equal       14        -4.98     0.0002\n" +
        "Satterthwaite  Unequal  8.8636       -4.98     0.0008\n\n" +
        "Equality of Variances:\n" +
        "Method     Num DF  Den DF  F Value  Pr > F\n" +
        "Folded F        7       7     7.38  0.0172",
      formula: "方差不齐（Folded F 的 P ≤ 0.10）→ 改用 Satterthwaite 近似 t' 检验（校正自由度 DF 为小数，切忌再读 Pooled 行！）",
      template: "1. 方差齐性检验：由 `Folded F` 表得 F = {{0}}，P = {{1}} ≤ 0.10，按 α = 0.10 水准拒绝 H₀，认为两总体方差 {{2}}。\n2. 均数比较：方差不齐应选用 {{3}} 法（t' 检验），校正自由度 DF = {{4}}，t' = {{5}}，P = {{6}} < 0.05，按 α = 0.05 水准拒绝 H₀，认为两组总体均数差异有统计学意义。",
      blanks: [
        { label: "方差齐性F", answer: "7.38", accept: ["7.38"], tol: 0.01, hint: "Folded F" },
        { label: "方差齐性P", answer: "0.0172", accept: ["0.0172"], tol: 0.001, hint: "Pr > F" },
        { label: "方差结论", answer: "不齐", accept: ["不齐", "不相等", "不齐性"], hint: "齐/不齐" },
        { label: "选用方法", answer: "Satterthwaite", accept: ["Satterthwaite", "satterthwaite", "Unequal", "t'检验"], hint: "方差不齐读哪行" },
        { label: "校正DF", answer: "8.8636", accept: ["8.8636", "8.86"], tol: 0.01, hint: "Satterthwaite DF" },
        { label: "t'值", answer: "-4.98", accept: ["-4.98", "4.98"], tol: 0.02, hint: "t Value" },
        { label: "P值", answer: "0.0008", accept: ["0.0008"], tol: 0.0002, hint: "Satterthwaite Pr>|t|" }
      ],
      analysis: "【一句话秒懂】`Folded F = 7.38, P = 0.0172 < 0.10` → 方差不齐！立刻放弃 `Pooled`（P=0.0002），改读 `Satterthwaite` 行（`DF = 8.8636, t' = -4.98, P = 0.0008 < 0.05`）！\n【高频坑点】当 `n₁ = n₂` 时 `Pooled` 和 `Satterthwaite` 的 t 值虽然相等（均为 -4.98），但校正自由度不同（14 vs 8.8636），因此对应的 P 值不同（0.0002 vs 0.0008），读错行直接扣分！"
    }
  ]);

  appendToMockChapter(10, "第十章 多组样本均数比较的方差分析", "教材 P203–204 多重比较（SNK / Dunnett）与随机区组 ANOVA 原图", [
    {
      id: "aud-ch10-c2",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 10-1 多重比较（P203–204，SNK-q & Dunnett-t）】承接例 10-1（胃黏膜细胞 DNA 含量四组比较：组 1 = 正常人，组 2 = 浅表性胃炎，组 3 = 萎缩性胃炎，组 4 = 胃癌），整体单因素 ANOVA 得出 P < 0.0001 后，进一步用 SAS 运行 SNK 检验（全面两两比较）与 Dunnett 检验（以组 1 正常人为对照）。请根据下方两张教材真实 SAS 输出原图作答。",
      sasImages: [
        { src: "images/sas/ch10_p203_snk.png", caption: "教材 P203 · 例 10-1 SNK 多重比较（SNK Grouping 竖线字母表）SAS 原图" },
        { src: "images/sas/ch10_p204_dunnett.png", caption: "教材 P204 · 例 10-1 Dunnett 检验（以组 1 为对照，95% CI 与 *** 标记）SAS 原图" }
      ],
      sasOutput:
        "【教材 P203 SNK Grouping】\n" +
        "Means with the same letter are not significantly different.\n" +
        "SNK Grouping   Mean     N   group\n" +
        "    A         21.833    9     3\n" +
        "    A         21.833   12     4\n" +
        "    B         14.378    9     2\n" +
        "    B         11.757    7     1\n\n" +
        "【教材 P204 Dunnett's t Tests (对照组=1)】\n" +
        "group Comparison   Difference Between Means   Simultaneous 95% Confidence Limits\n" +
        "     3 - 1                 10.076                 5.284      14.868  ***\n" +
        "     4 - 1                 10.076                 5.554      14.599  ***\n" +
        "     2 - 1                  2.621                -2.171       7.413",
      formula: "SNK 判读铁律：相同字母无统计学差异，不同字母有统计学差异；Dunnett 判读铁律：差值 95% CI 不包含 0（且标 ***）有差异，包含 0 无差异",
      template: "1. SNK-q 检验（P203）：组 3 与组 4 均标有字母 {{0}}，说明萎缩性胃炎与胃癌两组均数差异 {{1}} 统计学意义；组 2 与组 1 均标有字母 {{2}}，说明浅表性胃炎与正常人差异无统计学意义；而组 3、4（A）与组 2、1（B）字母不同，差异均有统计学意义。\n2. Dunnett-t 检验（P204，以组 1 为对照）：组 3 与组 1 均数差值为 {{3}}，95% CI 为 (5.284, 14.868) 且标有 `***`，差异有统计学意义；组 2 与组 1 均数差值的 95% CI 为 ({{4}}, {{5}})，因区间包含 {{6}}（未标 `***`），故差异无统计学意义。",
      blanks: [
        { label: "组3与4字母", answer: "A", accept: ["A", "a"], hint: "SNK Grouping" },
        { label: "同字母结论", answer: "无", accept: ["无", "没有"], hint: "有/无" },
        { label: "组2与1字母", answer: "B", accept: ["B", "b"], hint: "SNK Grouping" },
        { label: "3-1均数差", answer: "10.076", accept: ["10.076"], tol: 0.01, hint: "Difference Between Means" },
        { label: "2-1下限", answer: "-2.171", accept: ["-2.171"], tol: 0.01, hint: "95% CI 下限" },
        { label: "2-1上限", answer: "7.413", accept: ["7.413"], tol: 0.01, hint: "95% CI 上限" },
        { label: "包含数值", answer: "0", accept: ["0"], tol: 0.01, hint: "差值区间看是否含几" }
      ],
      analysis: "【一句话秒懂】SNK 认“同字母无差异、异字母有差异”；Dunnett 认“95% CI 不跨 0 且带 `***` 有差异”！\n【手把手拆解】① SNK 竖线表清晰分成 A（组 3、组 4）和 B（组 2、组 1）两大阵营；② Dunnett 专门用于“多个实验组分别与同一个对照组比较”，`3-1`、`4-1` 均标 `***`（不含 0），而 `2-1` 的 95% CI `(-2.171, 7.413)` 跨过 0，无统计学意义。"
    },
    {
      id: "aud-ch10-c3",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 10-2（P203，随机区组设计方差分析）】某实验采用随机区组设计（8 个配伍区组，3 种处理方法 A、B、C），拟同时分析区组因素（`block`）与处理因素（`treat`）对实验效应的影响。请根据下方教材 P203 真实 SAS `PROC ANOVA` 输出原图完成规范统计推断。",
      sasImages: [
        { src: "images/sas/ch10_p203_rcbd.png", caption: "教材 P203 · 例 10-2 随机区组设计方差分析（block 与 treat）SAS 原图" }
      ],
      sasOutput:
        "R-Square = 0.950689, Coeff Var = 1.866073, Root MSE = 0.101755, x Mean = 5.452917\n" +
        "Source   DF    Anova SS    Mean Square   F Value   Pr > F\n" +
        "block     7   2.17202917    0.31028988     29.97   <.0001\n" +
        "treat     2   0.62270833    0.31135417     30.07   <.0001",
      formula: "随机区组设计变异分解：SS总 = SS处理 + SS区组 + SS误差；ν区组 = b - 1，ν处理 = k - 1，ν误差 = (b - 1)(k - 1)",
      template: "1. 区组因素（`block`）：自由度 DF = {{0}}（即共 8 个区组），F = {{1}}，P = {{2}} < 0.05，说明不同区组间差异有统计学意义，采用随机区组设计有效降低了误差。\n2. 处理因素（`treat`）：自由度 DF = {{3}}（即共 3 个处理组），F = {{4}}，P = {{5}} < 0.05，按 α = 0.05 水准拒绝 H₀，认为 3 种处理方法的总体均数不全相等（需进一步做两两比较）。",
      blanks: [
        { label: "区组DF", answer: "7", accept: ["7"], tol: 0.01, hint: "block DF" },
        { label: "区组F值", answer: "29.97", accept: ["29.97"], tol: 0.02, hint: "block F Value" },
        { label: "区组P值", answer: "<.0001", accept: ["<.0001", "<0.0001", "0.0001"], hint: "block Pr > F" },
        { label: "处理DF", answer: "2", accept: ["2"], tol: 0.01, hint: "treat DF" },
        { label: "处理F值", answer: "30.07", accept: ["30.07"], tol: 0.02, hint: "treat F Value" },
        { label: "处理P值", answer: "<.0001", accept: ["<.0001", "<0.0001", "0.0001"], hint: "treat Pr > F" }
      ],
      analysis: "【一句话秒懂】随机区组 ANOVA 输出表里同时给 `block`（区组）和 `treat`（处理）两行，先看区组是否有效（F=29.97, P<.0001），再看处理效应是否有统计学意义（F=30.07, P<.0001）！\n【手把手拆解】由 `DF_block = b − 1 = 7` 可反推出区组数 b = 8；由 `DF_treat = k − 1 = 2` 可反推出处理组数 k = 3；误差自由度 `ν误差 = 7 × 2 = 14`。若需用 B、C 法与对照 A 法比较，在 SAS `proc anova` 中加 `means treat / dunnett('1');` 即可。"
    }
  ]);

  appendToMockChapter(12, "第十二章 分类变量资料的统计学推断", "教材 P249–252 四格表卡方、连续性校正、Fisher 确切概率与 R×C 卡方原图", [
    {
      id: "aud-ch12-c2",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 12-1（P249）& 例 12-2（P250）完全随机四格表卡方 vs 连续性校正】\n① **例 12-1**：完全随机设计 2×2 四格表（频数 28、12、14、26，总例数 n = 80 ≥ 40，各格理论频数均 T ≥ 5）；\n② **例 12-2**：完全随机设计 2×2 四格表（频数 8、8、5、25，总例数 n = 46 ≥ 40，但有 1 个格子理论频数 1 ≤ T < 5，SAS 输出底部出现 `WARNING`）。\n请根据下方两张教材真实 SAS `PROC FREQ` 输出原图完成规范统计推断。",
      sasImages: [
        { src: "images/sas/ch12_p249_chisq_std.png", caption: "教材 P249 · 例 12-1 完全随机四格表卡方（n≥40, T≥5 → 读 Chi-Square）SAS 原图" },
        { src: "images/sas/ch12_p250_chisq_corr.png", caption: "教材 P250 · 例 12-2 四格表连续性校正（WARNING 提示 1≤T<5 → 读 Continuity Adj.）SAS 原图" }
      ],
      sasOutput:
        "【例 12-1 (n=80, T≥5)】\n" +
        "Chi-Square                  DF=1  Value=9.8246  Prob=0.0017\n" +
        "Continuity Adj. Chi-Square  DF=1  Value=8.4712  Prob=0.0036\n\n" +
        "【例 12-2 (n=46, 1≤T<5)】\n" +
        "Chi-Square                  DF=1  Value=5.7187  Prob=0.0168\n" +
        "Continuity Adj. Chi-Square  DF=1  Value=4.1928  Prob=0.0406\n" +
        "WARNING: 25% of the cells have expected counts less than 5. Chi-Square may not be a valid test.",
      formula: "四格表选行铁律：① n≥40 且全部 T≥5 → 读第一行 Chi-Square；② n≥40 且存在 1≤T<5（出现 WARNING）→ 读第三行 Continuity Adj. Chi-Square",
      template: "1. 例 12-1（n = 80 ≥ 40 且所有 T ≥ 5）：应选用第一行普通 Pearson 卡方（`Chi-Square`），得 χ² = {{0}}，DF = 1，P = {{1}} < 0.05，拒绝 H₀。\n2. 例 12-2（n = 46 ≥ 40 且底部出现 `WARNING: 25% of the cells have expected counts less than 5`）：应选用 {{2}} 行（连续性校正卡方），得 χ²_c = {{3}}，DF = 1，P = {{4}} < 0.05，按 α = 0.05 水准拒绝 H₀。",
      blanks: [
        { label: "例12-1 χ²", answer: "9.8246", accept: ["9.8246", "9.82"], tol: 0.01, hint: "Chi-Square" },
        { label: "例12-1 P", answer: "0.0017", accept: ["0.0017"], tol: 0.0005, hint: "Prob" },
        { label: "例12-2选用行", answer: "Continuity Adj. Chi-Square", accept: ["Continuity Adj. Chi-Square", "Continuity Adj", "连续性校正"], hint: "表格第3行" },
        { label: "例12-2 χ²c", answer: "4.1928", accept: ["4.1928", "4.19"], tol: 0.01, hint: "Continuity Adj. Value" },
        { label: "例12-2 P", answer: "0.0406", accept: ["0.0406"], tol: 0.001, hint: "Continuity Adj. Prob" }
      ],
      analysis: "【一句话秒懂】看四格表 SAS 输出先扫一眼表底有没有 `WARNING: ... expected counts less than 5`！没有警告且 n≥40 读第一行 `Chi-Square`；有警告（1≤T<5 且 n≥40）必须改读第三行 `Continuity Adj. Chi-Square`！\n【避坑提醒】例 12-2 若错读第一行（5.7187, P=0.0168）会直接丢分，务必严格读连续性校正值 `4.1928, P = 0.0406`。"
    },
    {
      id: "aud-ch12-c3",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 12-3（P250，四格表 Fisher 确切概率法）】某完全随机设计 2×2 四格表资料频数为 4、14、1、17，总例数 Sample Size = 36。请判断应选用的统计方法，并根据下方教材 P250 真实 SAS `Fisher's Exact Test` 输出原图完成规范统计推断。",
      sasImages: [
        { src: "images/sas/ch12_p250_fisher.png", caption: "教材 P250 · 例 12-3 四格表 Fisher 确切概率法（Sample Size = 36 < 40）SAS 原图" }
      ],
      sasOutput:
        "Fisher's Exact Test\n" +
        "Cell (1,1) Frequency (F)        4\n" +
        "Left-sided Pr <= F         0.9773\n" +
        "Right-sided Pr >= F        0.1688\n" +
        "Table Probability (P)      0.1461\n" +
        "Two-sided Pr <= P          0.3377\n" +
        "Sample Size = 36",
      formula: "四格表当总例数 n < 40 或存在理论频数 T < 1 时 → 必须使用 Fisher 确切概率法（双侧读 Two-sided Pr <= P）",
      template: "1. 方法选择：本例总例数 n = {{0}} < 40，不满足普通卡方及连续性校正条件，必须直接选用 {{1}} 法。\n2. 结果判读：表（1,1）格实际频数为 4，当前样本出现的概率 `Table Probability (P)` = {{2}}；双侧检验直接读取 `Two-sided Pr <= P` = {{3}} > 0.05，按 α = 0.05 水准 {{4}} H₀，尚不能认为两总体率存在统计学差异。",
      blanks: [
        { label: "总例数n", answer: "36", accept: ["36"], tol: 0.01, hint: "Sample Size" },
        { label: "检验方法", answer: "Fisher确切概率", accept: ["Fisher确切概率", "Fisher精确检验", "Fisher", "确切概率法"], hint: "n < 40 用什么法" },
        { label: "当前表概率", answer: "0.1461", accept: ["0.1461"], tol: 0.001, hint: "Table Probability" },
        { label: "双侧P值", answer: "0.3377", accept: ["0.3377"], tol: 0.001, hint: "Two-sided Pr <= P" },
        { label: "检验结论", answer: "不拒绝", accept: ["不拒绝", "不能拒绝"], hint: "拒绝/不拒绝" }
      ],
      analysis: "【一句话秒懂】`n = 36 < 40` → 直接看 `Fisher's Exact Test` 里的 **`Two-sided Pr <= P = 0.3377 > 0.05`**，千万别误把 `Table Probability (0.1461)` 当成最终 P 值！\n【避坑提醒】Fisher 确切概率法没有 χ² 统计量，直接输出概率 P 值，双侧检验认准最后一行 `Two-sided Pr <= P`。"
    },
    {
      id: "aud-ch12-c4",
      type: "cloze",
      category: "教材原例题（SAS原图）",
      stem: "【教材原例题 · 例 12-6（P252，完全随机设计 R×C 列联表卡方检验）】某研究采用完全随机设计比较 3 组样本的阳性率（3×2 列联表频数：22/38、9/51、5/55，总例数 Sample Size = 180）。请根据下方教材 P252 真实 SAS `PROC FREQ` 输出原图完成规范统计推断。",
      sasImages: [
        { src: "images/sas/ch12_p252_rxc.png", caption: "教材 P252 · 例 12-6 R×C（3×2）列联表卡方检验（DF = 2）SAS 原图" }
      ],
      sasOutput:
        "Statistics for Table of r by c\n" +
        "Statistic                  DF    Value     Prob\n" +
        "Chi-Square                  2  16.4583   0.0003\n" +
        "Likelihood Ratio Chi-Square 2  16.1405   0.0003\n" +
        "Mantel-Haenszel Chi-Square  1  14.9685   0.0001\n" +
        "Sample Size = 180",
      formula: "R×C 双向无序列表卡方检验：自由度 ν = (R - 1)(C - 1)，读第一行 Chi-Square；拒绝 H₀ 只能得出“各总体率不全相等”",
      template: "1. 本例为 3×2 列联表，自由度 ν = (3 − 1)(2 − 1) = {{0}}。\n2. 由 SAS 输出第一行 `Chi-Square` 读得 χ² = {{1}}，P = {{2}} < 0.05。\n3. 按 α = 0.05 水准拒绝 H₀，认为 3 组总体率 {{3}}（若需明确哪两组有差异，应进一步行卡方分割或两两比较）。",
      blanks: [
        { label: "自由度DF", answer: "2", accept: ["2"], tol: 0.01, hint: "(R-1)(C-1)" },
        { label: "卡方值", answer: "16.4583", accept: ["16.4583", "16.46"], tol: 0.02, hint: "Chi-Square Value" },
        { label: "P值", answer: "0.0003", accept: ["0.0003"], tol: 0.0001, hint: "Chi-Square Prob" },
        { label: "专业结论", answer: "不全相等", accept: ["不全相等", "不全相同", "存在差异"], hint: "切忌写两两均不等" }
      ],
      analysis: "【一句话秒懂】R×C 双向无序列表卡方读第一行 `Chi-Square`（`DF = 2, χ² = 16.4583, P = 0.0003 < 0.05`），结论规范表述为“各总体率**不全相等**”！\n【避坑提醒】若为双向有序且属性不同（如等级×等级）看线性趋势，才看 `Mantel-Haenszel Chi-Square`（DF=1）；双向无序或单向分组比较多个率看第一行 `Chi-Square`（DF=(R-1)(C-1)）。"
    }
  ]);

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
