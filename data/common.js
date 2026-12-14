/* ============================================================================
 * AF5108 Final Exam Common Metadata, FAQs, Exam Strategy & PV Tables Config
 * Sources: assets/FAQ-final/p001-p002.jpg, assets/PV-tables/p001-p002.jpg,
 *          and W13 Exam Revision syllabus exclusions (full.html).
 * ============================================================================ */

window.AF5108_TOPICS = window.AF5108_TOPICS || {};

window.AF5108_COMMON = {
  courseCode: 'AF5108',
  courseTitle: 'Accounting for Managers',
  courseTitleZh: '管理者会计',
  term: '2026/27 Semester 1',
  subtitle: '以 W13 复习课件 7 大核心题型为主线 · 逐页带读 + 理论示范 + 遮数自测 + 交互演练',

  examMeta: [
    {
      label: '考试时间与入场',
      value: '2026-12-14（周一）19:00–22:00',
      sub: '须至少提前 15 分钟（18:45 前）到达考场',
      tone: 'brand'
    },
    {
      label: '地点与总时长',
      value: 'SH1 · 3 小时（180 分钟）',
      sub: '含审题阅读时间，5 大题平均约 36 分钟/题',
      tone: 'blue'
    },
    {
      label: '分值与成绩权重',
      value: '100 分（占总评 50%）',
      sub: '覆盖 Weeks 1–11 全部讲义、Tutorial 与作业',
      tone: 'amber'
    },
    {
      label: '试卷结构与用具',
      value: '闭卷 · 5 道 Short-Answer',
      sub: '含理论 + 计算（多子问）；提供 PV/PVA 表；仅限非编程计算器',
      tone: 'ok'
    }
  ],

  timeStrategy: [
    {
      slot: '0 – 5 分钟',
      title: '通览全卷 5 题，确定做题顺序',
      detail: '先快速浏览 5 道 Short-Answer 的分值、子问数量与已知表结构；优先从最拿手的计算/制表题入手，迅速建立考试节奏与信心。'
    },
    {
      slot: '5 – 160 分钟（约 31 分钟/题）',
      title: '分题推进，步骤分（Workings）写满',
      detail: '每题严格控制在 30–32 分钟内：先列英文公式 → 代入数字与中间过程 → 写出明确结论（Accept / Reject 或比较结论）。遇到小问卡壳先留白推进，切忌在一问上耗超 10 分钟。'
    },
    {
      slot: '160 – 180 分钟（最后 20 分钟）',
      title: '高危细节与勾稽专项复核',
      detail: '① 核对现金流量表 Beg Cash + Net Change = End Cash 是否一分不差；② 核对 PV/PVA 查表行列与题目要求小数位；③ 检查理论题英文核心术语、单位（$ / % / years / units）与负数括号 ( )。'
    }
  ],

  strategies: [
    {
      title: '计算题：公式 + 代入过程（Show Your Workings）拿稳步骤分',
      detail: '如 W13 Carlton Corp. 要求 “Show your workings”。哪怕最后计算器按错一步，清晰写出公式、PV 查表系数与中间小计仍可拿回绝大部分步骤分。'
    },
    {
      title: '理论题：英文术语 + 1–2 句定义 + 结合题干作答',
      detail: '先准确写出英文专有名词（如 Accrual Basis、Matching Principle、Sustainable Income、Quality of Earnings、Relevant Range、NPV vs IRR），再紧扣题目数据/情景下结论。'
    },
    {
      title: '考纲取舍：聚焦 W13 点名保留重点，不把时间耗在明确排除项',
      detail: 'W13 复习课明确不考：Adjusting journal entries（调整分录）、编制完整 B/S / I/S / R/E、Closing entries、银行调节表（Ch.7）及直接法编制完整现金流量表。'
    },
    {
      title: '公式自背：闭卷不发财务比率公式表，仅发 PV / PVA 表',
      detail: '11 项核心财务比率（尤其平均余额 Average = (Beg + End) ÷ 2、365 天换算、Times Interest Earned 分子加回利息和税费）与 CVP/COGM/折旧公式必须考前默熟。'
    }
  ],

  topicFallbacks: [
    { id: 't1', num: 1, name: '权责发生制与收付实现制', nameEn: 'Accrual vs. Cash-Basis Accounting', sourceLabel: '课件 4.1 · Fresh Colors (P2)', examWeight: '高频基础 / 理论+计算', oneLiner: '服务完成期间确认收入、费用同期配比；对比跨年利润差异。', slideCount: 1 },
    { id: 't2', num: 2, name: '三种折旧方法', nameEn: 'Depreciation Methods (SL / DDB / UoA)', sourceLabel: '课件 9.2 · Bill\'s Pizzas (P4–10)', examWeight: '核心计算 / 年中折旧陷阱', oneLiner: 'SL、DDB（首年不减残值、末年倒挤）与 UoA（不按月折算）对比。', slideCount: 7 },
    { id: 't3', num: 3, name: '间接法现金流量表', nameEn: 'Statement of Cash Flows (Indirect Method)', sourceLabel: 'W13 Revision · Brunswick Inc. (P12–45)', examWeight: '压轴大题 / 高分必考', oneLiner: '经营调整（NI ± 非现金/处置利得 ± 营运资本）+ T 账倒推隐藏购置、非现金换地与股利。', slideCount: 34 },
    { id: 't4', num: 4, name: '比率与盈利质量', nameEn: 'Financial Ratios & Quality of Earnings', sourceLabel: 'In-class Tutorial · P13.1 (P47–50)', examWeight: '理论+计算高频必考', oneLiner: '多步式利润表纵向分析、ROA / ROE 杜邦与杠杆、11 项必背比率及盈利质量三要素。', slideCount: 4 },
    { id: 't5', num: 5, name: '制成品成本（COGM）', nameEn: 'Cost of Goods Manufactured Schedule', sourceLabel: 'In-class Tutorial · E14.17 (P52–53)', examWeight: '制表必考 / 成本流转', oneLiner: 'DM Used → TMC → COGM 三栏式编制与资产负债表期末存货列报。', slideCount: 2 },
    { id: 't6', num: 6, name: 'CVP 分析', nameEn: 'Cost-Volume-Profit Analysis', sourceLabel: 'In-class Tutorial · P18.3 (P55–59)', examWeight: '管理会计核心大题', oneLiner: '按成本性态重编 CVP 利润表，计算保本点、目标利润、安全边际与高低点法。', slideCount: 5 },
    { id: 't7', num: 7, name: '资本预算', nameEn: 'Capital Budgeting (Payback / ARR / NPV / IRR)', sourceLabel: 'In-class Tutorial · E25.11 (P61–65)', examWeight: '压轴决策大题 / 必查 PV 表', oneLiner: '现金回收期、ARR（用 Net Income）与 NPV/IRR 查表折现决策对比。', slideCount: 5 }
  ],

  exclusionsNote: '依据 W13 Exam Revision (p.6, p.46, p.51–52)：期末明确不考 Adjusting Journal Entries、编制原始 B/S / I/S / Statement of R/E、Closing Entries、Ch.7 内部控制与银行调节表，以及用直接法编制完整现金流量表。',

  faqs: [
    {
      q: '考试覆盖哪些周次？只考期中之后吗？',
      a: '覆盖 Weeks 1–11 全部内容（inclusive）。需复习 Lecture slides & illustrations、In-class tutorials 及解答、教材对应章节与 Post-class homework。'
    },
    {
      q: '试卷有几道题？是什么题型？',
      a: '共 FIVE (5) short-answer questions（5 道简答/综合大题），同时包含理论（theoretical）与计算分析（technical），部分大题下设多个子问。总分 100 分，占总成绩 50%。'
    },
    {
      q: '是否闭卷？考场提供哪些附表？',
      a: '闭卷考试（Closed book），严禁携带任何笔记、教材、手机或其他参考资料。考场统一印发 Present Value of $1 与 Present Value of an Ordinary Annuity of $1 现值表（4 位小数，1%–15%）。'
    },
    {
      q: '可以使用什么样的计算器？',
      a: '仅允许使用非编程计算器（non-programmable calculator）。严禁使用手机上的计算器功能。'
    },
    {
      q: '如果无法按时参加考试，有补考吗？',
      a: '原则上不设补考（no make-up test），唯一例外是考试期间住院（hospitalized during the test time），且必须提交医院入院及出院记录；否则期末考试记 0 分。'
    },
    {
      q: '考后何时能看到考试反馈？',
      a: '期末考试反馈报告（final exam feedback report）将在考试结束后发布于 Blackboard。'
    }
  ],

  faqImages: [
    { title: 'AF5108 Final Exam FAQs — Page 1', src: 'assets/FAQ-final/p001.jpg' },
    { title: 'AF5108 Final Exam FAQs — Page 2', src: 'assets/FAQ-final/p002.jpg' }
  ],

  pvConfig: {
    rates: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    periodsPV1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 40, 50, 60],
    periodsPVA: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 40, 50],
    periodsAll: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 40, 50, 60],
    images: [
      { id: 'img1', title: '官方现值表 p001.jpg — Present Value of $1', src: 'assets/PV-tables/p001.jpg' },
      { id: 'img2', title: '官方现值表 p002.jpg — Present Value of an Ordinary Annuity of $1', src: 'assets/PV-tables/p002.jpg' }
    ]
  }
};
