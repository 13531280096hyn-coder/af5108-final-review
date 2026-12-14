window.AF5108_TOPICS = window.AF5108_TOPICS || {};

window.AF5108_TOPICS.t3 = {
  id: 't3',
  num: 3,
  name: '间接法现金流量表',
  nameEn: 'Statement of Cash Flows — Indirect Method (Brunswick Inc.)',
  sourceLabel: 'Week 6 & W13 Revision · pp.12–45',
  examWeight: '★★★★★ 全卷最高分值超级大题（15 分：6 分简答 + 9 分编表）',
  oneLiner: '经营从净利润出发调非现金费用、处置损益与营运资本，投筹靠补充资料与四大T账反推真实现金流，最后用「净变动 + 期初 = 期末现金」100% 自检平账。',
  examTimeTip: '建议用时 35–40 分钟：前 3 分钟圈出年份左右顺序（2023在左 / 2022在右）与校验目标（+$7,984）；前 10 分钟稳拿 P13 第一问 6 分简答与 10 行经营活动；中间 18 分钟攻克 Equipment 隐含购置（$7,000）、票据换地非现金拆解（$17,900 vs $9,900）与留存收益倒推股利（$11,990）；最后 5 分钟核对期末现金 $22,324 与表底非现金披露。',

  phases: [
    { id: 'p1', label: '1. 读题与审题', startSlideIdx: 0, endSlideIdx: 1 },
    { id: 'p2', label: '2. 经营起步：折旧与利得', startSlideIdx: 2, endSlideIdx: 8 },
    { id: 'p3', label: '3. 营运资本7项调节', startSlideIdx: 9, endSlideIdx: 17 },
    { id: 'p4', label: '4. 投资活动与非现金换地', startSlideIdx: 18, endSlideIdx: 27 },
    { id: 'p5', label: '5. 筹资收官与期末勾稽', startSlideIdx: 28, endSlideIdx: 33 }
  ],

  slides: [
    // ==================== Phase 1: P12–P13 (idx 0–1) ====================
    {
      page: 12,
      title: '题干 Part 1：比较资产负债表（先锁校验目标）',
      action: '先看清年份列序（2023 在左、2022 在右），算出期末现金净变动目标 +$7,984，再给所有科目预先贴上三大活动标签。',
      explainHtml: `
        <p>拿到 <span class="en-term">Comparative Balance Sheet</span> 后，第一步不是急着动笔写表，而是先做两件事：</p>
        <ul>
          <li><strong>锁死检验靶心</strong>：<span class="en-term">Cash</span> 从 2022 年的 <code>$14,340</code> 增至 2023 年的 <code>$22,324</code>，因此整张现金流量表最后算出的 <strong>Net increase in cash 必须恰好等于 +$7,984</strong>，否则必定有漏项或正负号错误！</li>
          <li><strong>预贴分区标签</strong>：
            <ul>
              <li><strong>Operating（4 项流动资产减 Cash 后剩 3 项 + 4 项流动负债）</strong>：<code>Accounts receivable</code>、<code>Inventory</code>、<code>Prepaid expense</code>、<code>Accounts payable</code>、<code>Income taxes payable</code>、<code>Salaries and wages payable</code>、<code>Interest payable</code>。</li>
              <li><strong>Investing / Noncash（非流动资产）</strong>：<code>Equipment</code>、<code>Land</code>；而 <code>Accumulated depreciation - Equipment</code> 仅用于辅助核对折旧与处置，<strong>不直接列在现金流量表里</strong>！</li>
              <li><strong>Financing / Noncash（长期负债与权益）</strong>：<code>Notes payable</code>、<code>Common stock</code>、<code>Retained earnings</code>。</li>
            </ul>
          </li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead><tr><th>科目（注意：2023 在左，2022 在右）</th><th class="num">2023 (期末)</th><th class="num">2022 (期初)</th><th class="num">变动 (2023−2022)</th><th>初步归类</th></tr></thead>
            <tbody>
              <tr><td>Cash</td><td class="num">$22,324</td><td class="num">$14,340</td><td class="num"><strong>+$7,984</strong></td><td>最终勾稽靶心</td></tr>
              <tr><td>Accounts receivable / Inventory / Prepaid</td><td class="num">4,250 / 8,387 / 6,800</td><td class="num">5,840 / 9,870 / 8,500</td><td class="num">−1,590 / −1,483 / −1,700</td><td>Operating（流动资产）</td></tr>
              <tr><td>Equipment / Acc. Depr. / Land</td><td class="num">92,000 / (27,600) / 37,430</td><td class="num">78,000 / (24,500) / 19,530</td><td class="num">+14,000 / (3,100) / +17,900</td><td>Investing / Noncash（查补充资料）</td></tr>
              <tr><td>AP / Tax Pay. / Sal. Pay. / Int. Pay.</td><td class="num">3,450 / 8,351 / 17,500 / 5,640</td><td class="num">6,890 / 9,550 / 26,700 / 4,700</td><td class="num">−3,440 / −1,199 / −9,200 / +940</td><td>Operating（流动负债）</td></tr>
              <tr><td>Notes payable / Common stock / R/E</td><td class="num">40,500 / 40,580 / 27,570</td><td class="num">12,700 / 36,880 / 14,160</td><td class="num">+27,800 / +3,700 / +13,410</td><td>Financing / Noncash（查补充资料）</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Target Net Increase in Cash = Ending Cash ($22,324) − Beginning Cash ($14,340) = +$7,984',
      trap: '头号审题陷阱：本表最新年份 2023 在左列、基期 2022 在右列！如果习惯性用“右列减左列”，所有营运资本调增调减符号会全盘颠倒。'
    },
    {
      page: 13,
      title: '题干 Part 2：8 条补充资料与 15 分作答要求',
      action: '通读 8 条 Additional data，圈出 3 处“故意不给金额”的隐藏任务，并看清 Required 1) 6分简答 + 2) 9分编表。',
      explainHtml: `
        <p>本页给出了 Brunswick Inc. 2023 年的 <strong>8 条补充资料</strong>与两问要求（合计 <strong>15 分</strong>）：</p>
        <ul>
          <li><strong>Required 1)（6 分理论）</strong>：<em>Briefly describe two [2] pieces of useful information that investors can obtain from a statement of cash flows.</em>（任选 2 条展开，见「把知识点讲透 → 理论简答 Q1」满分示范）。</li>
          <li><strong>Required 2)（9 分制表）</strong>：用间接法编制 2023 年度完整现金流量表。</li>
        </ul>
        <div class="callout warn">
          <strong>审题先圈“三大隐含悬念”</strong>：<br>
          ① 第 3 条“9月25日买额外设备”<strong>没写金额</strong>（必须用 Equipment T 账倒推）；<br>
          ② 第 5 条“6月20日发行普通股”<strong>没写金额</strong>（看 Common Stock 净变动）；<br>
          ③ 第 7 条“宣告并现金支付股利”<strong>没写金额</strong>（必须用 Retained Earnings 倒推）。
        </div>
      `,
      numbersHtml: `
        <ul>
          <li><strong>Net income</strong>: $25,400（第 1 条）</li>
          <li><strong>Aug 15 卖设备</strong>: 原值 $9,000，账面价值 $8,000，收现 $11,000；<strong>Aug 20</strong> 替换购入 $16,000 现金（第 2 条）</li>
          <li><strong>Sep 25 额外购设备</strong>: 现金支付，金额待求（第 3 条）</li>
          <li><strong>Apr 14 发行 5 年期票据</strong>: 总额 $27,800，其中 $17,900 直接换地，余额收现（第 4 条）</li>
          <li><strong>Jun 20 发股</strong>: 按面值发股收现，无其他股本交易（第 5 条）</li>
          <li><strong>Annual depreciation expense</strong>: $4,100（第 6 条）</li>
          <li><strong>Dividends</strong>: 全部以现金宣告并支付，金额待求（第 7 条）</li>
          <li><strong>第 8 条兜底声明</strong>: 除上述交易外无其他未说明业务（保证 T 账能严丝合缝闭环）。</li>
        </ul>
      `,
      formulaEn: 'Total Marks = Part 1 Theory (6 marks) + Part 2 Indirect SCF (9 marks) = 15 marks',
      trap: '切忌读完前两条就开始画表！第 8 条写明“无其他交易”，意味着资产负债表里每一个非流动科目的变动都必须被这 7 条信息 100% 解释完。'
    },

    // ==================== Phase 2: P14–P20 (idx 2–8) ====================
    {
      page: 14,
      title: 'Step 1 总框架：经营活动从 Net Income 起步',
      action: '明确 Step 1 目标：将权责发生制下的 Net Income 转换为收付实现制下的经营活动现金流量净额。',
      explainHtml: `
        <p>老师用 Step 1 橙底框与底部红字下划线点明经营活动的底层逻辑：</p>
        <ul>
          <li><strong>核心任务</strong>：<span class="en-term">Determine net cash provided/used by operating activities by converting net income from an accrual basis to a cash basis.</span></li>
          <li><strong>所需三份输入（蓝字下划线）</strong>：当期利润表（<span class="en-term">income statement</span>）、比较资产负债表（<span class="en-term">comparative balance sheets</span>）与补充资料（<span class="en-term">selected additional data</span>）。</li>
          <li><strong>第一行永远写</strong>：<code>Cash flows from operating activities</code> → 缩进写 <code>Start with Net Income</code>。</li>
        </ul>
      `,
      numbersHtml: '',
      formulaEn: 'Operating Cash Flow = Net Income (Accrual) ± Adjustments → Cash Basis',
      trap: '间接法与直接法算出的 Net cash provided by operating activities 金额完全相等，区别仅在于经营活动栏是否从 Net income 起步调节。'
    },
    {
      page: 15,
      title: '提取起点数字：Net income $25,400',
      action: '从补充资料第 1 条（红框）提取全年净利润 $25,400 作为经营活动首行。',
      explainHtml: `
        <p>课件用<strong>红框</strong>圈出补充资料第 1 条：<code>For the fiscal year 2023, Brunswick Inc. reported a net income of $25,400.</code></p>
        <p>在标准间接法考题中，若题干未单独附上完整利润表，净利润与折旧等核心利润表数据就会放在 <span class="en-term">Additional data</span> 中直接给出。</p>
      `,
      numbersHtml: `<p><code>Net income = $25,400</code>（填入 <strong>Operating activities</strong> 第一行）</p>`,
      formulaEn: 'Starting Line: Net income = $25,400',
      trap: '不要把 Retained Earnings 的期末与期初差额（$27,570 − $14,160 = $13,410）误当成 Net Income——那个差额是扣掉股利之后的净留存增加额！'
    },
    {
      page: 16,
      title: '经营调节三板斧第 1 步：加回非现金费用',
      action: '写入表头与 Net income 25,400*，聚焦红框第一类调节：+ Add back noncash expenses（折旧与摊销）。',
      explainHtml: `
        <p>观察上半部分报表排版：标准三行抬头（<code>Statement of cash flows</code> / <code>Brunswick Inc</code> / <code>For the fiscal year ended December 31, 2023</code>），数字 <code>25,400*</code> 旁的星号 <code>*</code> 表示该数字已直接由题干定位确认。</p>
        <p>下方 <strong>Adjustments for Net Income</strong> 用<strong>红框</strong>锁定第 1 类调整：</p>
        <ul>
          <li><code>+ Add back noncash expenses</code>（例如 <span class="en-term">depreciation expense</span> 与 <span class="en-term">amortization expense</span>）。</li>
          <li><strong>为什么加回？</strong>计提折旧时分录为 <code>Dr. Depreciation Expense / Cr. Accumulated Depreciation</code>，它扣减了净利润，却<strong>没有花掉一分钱现金</strong>，所以必须加回。</li>
        </ul>
      `,
      numbersHtml: `<p>当前表内已落位：<code>Net income: 25,400*</code></p>`,
      formulaEn: '+ Noncash Expenses (Depreciation / Amortization)',
      trap: '注意表头第三行必须写期间（For the fiscal year ended December 31, 2023），不能像资产负债表那样只写日期“December 31, 2023”！'
    },
    {
      page: 17,
      title: '提取折旧费用：Annual depreciation = $4,100',
      action: '从补充资料第 6 条（红框）提取本年折旧费用 $4,100，准备加回经营活动。',
      explainHtml: `
        <p>课件用<strong>红框</strong>精确圈出第 6 条：<code>The annual depreciation expense for equipment in the fiscal year 2023 was $ 4,100.</code></p>
        <div class="callout danger">
          <strong>致命对比验算</strong>：千万不要去看资产负债表的 <code>Accumulated depreciation</code> 净变动（<code>$27,600 − $24,500 = $3,100</code>）并拿 $3,100 当折旧！<br>
          为什么差了 <code>$1,000</code>？因为 8 月 15 日卖掉旧设备时，把那台旧设备身上累计的 <strong>$1,000 折旧</strong>冲销掉了：<br>
          <code>期初 $24,500 + 本年折旧 $4,100 − 处置冲销 $1,000 = 期末 $27,600</code>（严丝合缝！）。
        </div>
      `,
      numbersHtml: `<p>Acc. Depr. 校验：<code>$24,500 + $4,100 − ($9,000 − $8,000) = $27,600 ✓</code> → 折旧费用确定为 <strong>$4,100</strong></p>`,
      formulaEn: 'Ending Acc. Depr. = Beg. Acc. Depr. + Depr. Expense − Acc. Depr. of Disposed Asset',
      trap: '全卷高频失分点：只要当期有固定资产处置，累计折旧余额差（$3,100）就绝不等于当期折旧费用（$4,100）！'
    },
    {
      page: 18,
      title: '经营调节三板斧第 2 步：加回折旧后，处理投资/筹资处置损益',
      action: '把 (Add back) Depreciation exp 4,100* 写入报表，红框下移至第 2 类调整：Deduct gains and add losses。',
      explainHtml: `
        <p>报表上方已填入 <code>(Add back) Depreciation exp | 4,100*</code>；下方 <strong>Adjustments for Net Income</strong> 的<strong>红框</strong>下移至第 2 类：</p>
        <p><code>+/− Deduct gains and add losses • That resulted from investing and financing activities</code></p>
        <p>凡是处置 PPE（厂房设备/土地）、长期投资或提前赎回债券产生的利得与损失，本质属于<strong>投资或筹资活动</strong>，不属于日常经营现金流，因此要在经营活动栏反向剔除。</p>
      `,
      numbersHtml: `<p>累计已列：<code>25,400 + 4,100 = 29,500</code></p>`,
      formulaEn: 'Operating Adjustment: − Gains / + Losses from Investing & Financing Activities',
      trap: '很多同学凭直觉认为“Gain（利得）是好事就应该加”，刚好相反！Gain 已经把净利润抬高了，必须扣除（Deduct），否则与 Investing 栏的售价重复计算。'
    },
    {
      page: 19,
      title: '计算处置设备利得：Gain = $11,000 − $8,000 = $3,000',
      action: '从第 2 条第 1 句（红框）算出处置设备利得 $3,000，并拆解出旧设备的隐含累计折旧 $1,000。',
      explainHtml: `
        <p>课件用<strong>红框</strong>框住 8 月 15 日处置句，并在下方写出公式推导：</p>
        <ul>
          <li><code>Gain on equipment disposal = $11,000 (cash) − $8,000 (book value) = $3,000</code></li>
          <li>斜体公式提醒：<code>Book value = original cost − acc. dep</code> → <code>$8,000 = $9,000 − $1,000</code>，说明这台旧设备处置时转销的累计折旧恰好是 <code>$1,000</code>。</li>
        </ul>
        <p><strong>为什么要从 Operating 扣除 $3,000，同时在 Investing 写 +$11,000？</strong></p>
        <p>出售设备一共只收到 <code>$11,000</code> 现金，且整笔收现属于投资活动（<code>+$11,000</code>）。但这 <code>$11,000</code> 里的 <code>$3,000</code> 利润（<code>11,000 − 8,000</code>）已经被算进了起点 <code>Net Income $25,400</code> 中。如果不从 Operating 减掉 <code>$3,000</code>，最终总现金流入会变成 <code>$3,000 + $11,000 = $14,000</code>，平白多算了 $3,000！</p>
      `,
      numbersHtml: `
        <ul>
          <li>Cash Proceeds（实际收现）= <strong>$11,000</strong> → 进 <strong>Investing (+)</strong></li>
          <li>Original Cost（原值）= $9,000；Book Value（账面净值）= $8,000 → Acc. Depr. 转销 = $1,000</li>
          <li>Gain on Disposal = $11,000 − $8,000 = <strong>$3,000</strong> → 进 <strong>Operating (−)</strong></li>
        </ul>
      `,
      formulaEn: 'Gain (Loss) on Disposal = Cash Proceeds − Book Value;  Book Value = Original Cost − Acc. Depr.',
      trap: '三大数字切勿混淆：原值 $9,000 用于核对 Equipment T 账；账面净值 $8,000 用于算 Gain $3,000；收现 $11,000 才进 Investing 现金流！'
    },
    {
      page: 20,
      title: '经营调节三板斧第 3 步：扣除利得，进入流动项目分析',
      action: '把 (Deduct) Gain on equipment disposal (3,000)* 写入报表，红框下移至第 3 类：分析非现金流动资产与流动负债变动。',
      explainHtml: `
        <p>报表上方新增 <code>(Deduct) Gain on equipment disposal | (3,000)*</code>（注意用<strong>括号</strong>表示减项！）。</p>
        <p>下方<strong>红框</strong>框住第 3 类调整：<code>+/− Analyze changes • In noncash current asset and current liability accounts</code>。</p>
        <p>接下来 P21–P29 将逐行对比比较资产负债表上的 <strong>3 项流动资产</strong>（不含 Cash）与 <strong>4 项流动负债</strong>。</p>
      `,
      numbersHtml: `<p>当前经营小计（未含营运资本）：<code>25,400 + 4,100 − 3,000 = $26,500</code></p>`,
      formulaEn: 'Cash-basis Operating Profit before Working Capital = $25,400 + $4,100 − $3,000 = $26,500',
      trap: '括号里的 “noncash” 非常关键：Cash 本身虽然也是流动资产，但绝对不能作为调节项放进经营活动里！'
    },

    // ==================== Phase 3: P21–P29 (idx 9–17) ====================
    {
      page: 21,
      title: '流动资产 #1：Accounts Receivable 减少 $1,590 → 加回',
      action: '红框对比 A/R：5,840 (2022) → 4,250 (2023)，减少 $1,590；箭头指示 Increase in Cash = Add back。',
      explainHtml: `
        <p>课件用<strong>红框</strong>框住 <code>Accounts receivable: 4,250 (2023) vs 5,840 (2022)</code>，右侧红色箭头标注：<code>Decrease in Accounts Receivable → Increase in Cash = Add back</code>。</p>
        <p><strong>直观经济含义</strong>：应收账款年末余额比年初少了 <code>$1,590</code>，说明今年不仅把利润表上的销售收入收回了现金，还<strong>额外收回了 $1,590 去年挂账的客户欠款</strong>。因此，企业今年从客户手里实际拿到的现金比账面收入多 <code>$1,590</code>，必须 <strong>Add back (+$1,590)</strong>。</p>
      `,
      numbersHtml: `<p><code>2023 ($4,250) − 2022 ($5,840) = −$1,590</code>（A/R 减少）→ Operating 调整：<strong>+$1,590</strong></p>`,
      formulaEn: 'Decrease in Accounts Receivable ($5,840 → $4,250) ⇒ Add back +$1,590',
      trap: '再次核对年份方向：2022 年 5,840 在右、2023 年 4,250 在左，从 5,840 变成 4,250 是「减少」不是「增加」！'
    },
    {
      page: 22,
      title: '流动资产 #2：Inventory 减少 $1,483 → 加回',
      action: '红框对比 Inventory：9,870 (2022) → 8,387 (2023)，减少 $1,483；箭头指示 Increase in Cash = Add back。',
      explainHtml: `
        <p>课件用<strong>红框</strong>框住 <code>Inventory: 8,387 (2023) vs 9,870 (2022)</code>，右侧红色箭头标注：<code>Decrease in Inventory → Increase in Cash = Add back</code>。</p>
        <p><strong>直观经济含义</strong>：存货年末比年初减少 <code>$1,483</code>，说明今年利润表里扣除的销货成本（COGS）中，有 <code>$1,483</code> 是直接消耗了<strong>去年就已经花钱买进仓库的旧存货</strong>，今年并没有花同等现金去补货。少花钱进货等于替公司省下了 <code>$1,483</code> 现金，因此 <strong>Add back (+$1,483)</strong>。</p>
      `,
      numbersHtml: `<p><code>2023 ($8,387) − 2022 ($9,870) = −$1,483</code>（Inventory 减少）→ Operating 调整：<strong>+$1,483</strong></p>`,
      formulaEn: 'Decrease in Inventory ($9,870 → $8,387) ⇒ Add back +$1,483',
      trap: '记住“非现金流动资产减少 = 变现释放现金 = 加回 (+)；流动资产增加 = 现金压在资产里 = 扣除 (−)”。'
    },
    {
      page: 23,
      title: '流动资产 #3：Prepaid Expense 减少 $1,700 → 加回',
      action: '红框对比 Prepaid expense：8,500 (2022) → 6,800 (2023)，减少 $1,700；箭头指示 Increase in Cash = Add back。',
      explainHtml: `
        <p>课件用<strong>红框</strong>框住 <code>Prepaid expense: 6,800 (2023) vs 8,500 (2022)</code>，右侧红色箭头标注：<code>Decrease in Prepaid Expense → Increase in Cash = Add back</code>。</p>
        <p><strong>直观经济含义</strong>：预付费用（如预付房租/保险）减少 <code>$1,700</code>，意味着今年利润表里多确认了 <code>$1,700</code> 费用（扣减了 Net Income），但这笔费用实际上耗用的是<strong>去年提前垫付过的老钱</strong>，今年并没有再掏现金。扣了利润却没付现金，必须 <strong>Add back (+$1,700)</strong>。</p>
      `,
      numbersHtml: `<p><code>2023 ($6,800) − 2022 ($8,500) = −$1,700</code>（Prepaid 减少）→ Operating 调整：<strong>+$1,700</strong></p>`,
      formulaEn: 'Decrease in Prepaid Expense ($8,500 → $6,800) ⇒ Add back +$1,700',
      trap: '不要看到 “Expense” 字样就以为 Prepaid expense 是费用而忽略它——它是资产负债表上的流动资产科目！'
    },
    {
      page: 24,
      title: '流动资产调节汇总落表（6 行就位）',
      action: '把 A/R (+1,590*)、Inventory (+1,483*)、Prepaid (+1,700*) 写入经营活动栏并核对小计。',
      explainHtml: `
        <p>至此，非现金流动资产的 3 个科目已全部上表：由于三者均比去年减少，全部表现为<strong>现金释放（Add back）</strong>。</p>
        <p>三项流动资产合计贡献现金加回：<code>$1,590 + $1,483 + $1,700 = +$4,773</code>。</p>
      `,
      numbersHtml: `<p>当前经营栏前 6 行累加：<code>25,400 + 4,100 − 3,000 + 1,590 + 1,483 + 1,700 = $31,273</code></p>`,
      formulaEn: 'Current Asset Adjustments Subtotal = +$1,590 + $1,483 + $1,700 = +$4,773',
      trap: '确认 3 项非现金流动资产（A/R、Inventory、Prepaid）已无遗漏，且 Cash 绝对没有放进来。'
    },
    {
      page: 25,
      title: '流动负债 #1：Accounts Payable 减少 $3,440 → 扣除',
      action: '红框对比 A/P：6,890 (2022) → 3,450 (2023)，减少 $3,440；箭头指示 Decrease in Cash = Deduct。',
      explainHtml: `
        <p>课件转入下半部分 <span class="en-term">&lt;Liabilities and Stockholders’ Equity&gt;</span>，用<strong>红框</strong>框住 <code>Accounts payable: $3,450 (2023) vs $6,890 (2022)</code>，右侧标注：<code>Decrease in Accounts Payable → Decrease in Cash = Deduct</code>。</p>
        <p><strong>直观经济含义</strong>：应付账款减少 <code>$3,440</code>，意味着今年公司不仅付清了当期采购货款，还<strong>多掏了 $3,440 现金去偿还去年的应付旧账</strong>。实际付给供应商的现金比利润表成本口径多出 <code>$3,440</code>，所以必须 <strong>Deduct (−$3,440)</strong>。</p>
      `,
      numbersHtml: `<p><code>2023 ($3,450) − 2022 ($6,890) = −$3,440</code>（A/P 减少）→ Operating 调整：<strong>$(3,440)</strong></p>`,
      formulaEn: 'Decrease in Accounts Payable ($6,890 → $3,450) ⇒ Deduct $(3,440)',
      trap: '流动负债与流动资产口诀正好相反：负债「同向变动」——负债减少说明还债花钱了，必须扣减 (−)！'
    },
    {
      page: 26,
      title: '流动负债 #2：Income Taxes Payable 减少 $1,199 → 扣除',
      action: '红框对比 Income taxes payable：9,550 (2022) → 8,351 (2023)，减少 $1,199；箭头指示 Decrease in Cash = Deduct。',
      explainHtml: `
        <p>课件用<strong>红框</strong>框住 <code>Income taxes payable: 8,351 (2023) vs 9,550 (2022)</code>，右侧标注：<code>Decrease in Income Taxes Payable → Decrease in Cash = Deduct</code>。</p>
        <p><strong>直观经济含义</strong>：应交所得税年末比年初少了 <code>$1,199</code>，说明今年实际向税务局缴付的现金税款，除了包含本年所得税费用外，还<strong>额外补缴了 $1,199 的上期欠税</strong>。现金流出大于利润表税费口径，因此 <strong>Deduct (−$1,199)</strong>。</p>
      `,
      numbersHtml: `<p><code>2023 ($8,351) − 2022 ($9,550) = −$1,199</code>（应交所得税减少）→ Operating 调整：<strong>$(1,199)</strong></p>`,
      formulaEn: 'Decrease in Income Taxes Payable ($9,550 → $8,351) ⇒ Deduct $(1,199)',
      trap: '算减法时用笔算/计算器核对好尾数：9,550 − 8,351 = 1,199（千万别粗心算成 1,201 或 1,109）。'
    },
    {
      page: 27,
      title: '流动负债 #3：Salaries & Wages Payable 减少 $9,200 → 扣除',
      action: '红框对比应付工资：26,700 (2022) → 17,500 (2023)，减少 $9,200；箭头指示 Decrease in Cash = Deduct。',
      explainHtml: `
        <p>课件用<strong>红框</strong>框住 <code>Salaries and wages payable: 17,500 (2023) vs 26,700 (2022)</code>，右侧标注：<code>Decrease in Salaries/Wages Payable → Decrease in Cash = Deduct</code>。</p>
        <p><strong>直观经济含义</strong>：应付职工薪酬大幅下降 <code>$9,200</code>，说明今年发到员工银行卡里的实际现金工资，比利润表里计提的工资费用还要多出 <code>$9,200</code>（把去年欠发的工资/奖金也一并付现了）。因此现金比净利润少 <code>$9,200</code>，必须 <strong>Deduct (−$9,200)</strong>。</p>
      `,
      numbersHtml: `<p><code>2023 ($17,500) − 2022 ($26,700) = −$9,200</code>（应付工资减少）→ Operating 调整：<strong>$(9,200)</strong></p>`,
      formulaEn: 'Decrease in Salaries & Wages Payable ($26,700 → $17,500) ⇒ Deduct $(9,200)',
      trap: '金额较大的一笔减项，漏掉括号就会导致经营现金流多出 $18,400 的巨大偏差！'
    },
    {
      page: 28,
      title: '流动负债 #4：Interest Payable 增加 $940 → 加回（U.S. GAAP 重点）',
      action: '红框对比 Interest payable：4,700 (2022) → 5,640 (2023)，增加 $940；箭头指示 Increase in Cash = Add back。',
      explainHtml: `
        <p>课件用<strong>红框</strong>框住 <code>Interest payable: 5,640 (2023) vs 4,700 (2022)</code>，右侧标注：<code>Increase in Interest Payable → Increase in Cash = Add back</code>。</p>
        <ul>
          <li><strong>为什么归 Operating 而不是 Financing？</strong>按照本课采用的 <strong>U.S. GAAP 铁律</strong>，利息费用进入了利润表并影响 Net Income，因此<strong>支付利息（Interest paid）及应付利息变动全部属于经营活动（Operating）</strong>，只有偿还借款本金才归筹资活动！</li>
          <li><strong>直观经济含义</strong>：应付利息增加 <code>$940</code>，说明利润表里已经把这笔 <code>$940</code> 利息费用扣掉了（拉低了 Net Income），但到年底公司<strong>还没把这 $940 现金付给债权人</strong>。费用扣了、钱还留在账上，所以必须 <strong>Add back (+$940)</strong>。</li>
        </ul>
      `,
      numbersHtml: `<p><code>2023 ($5,640) − 2022 ($4,700) = +$940</code>（应付利息增加）→ Operating 调整：<strong>+$940</strong></p>`,
      formulaEn: 'Increase in Interest Payable ($4,700 → $5,640) ⇒ Add back +$940 (U.S. GAAP: Operating)',
      trap: '超级高频陷阱：看到 Interest 就往 Financing 塞！记住 U.S. GAAP 下 Interest Payable 属于经营性流动负债，只在 Operating 调整。'
    },
    {
      page: 29,
      title: 'Step 1 收官：经营活动现金净流入 = $18,374',
      action: '汇总 10 行经营活动项目，算出 Net cash provided by operating activities = $18,374。',
      explainHtml: `
        <p>所有营运资本 7 项已全部调节完毕！经营活动净现金流量 <strong>$18,374</strong> 为正数，因此行标题写 <code>Net cash provided by operating activities</code>（若为负数则写 <code>used by</code>）。</p>
        <p>从结构上看：净利润 <code>$25,400</code> − 净调节额 <code>$7,026</code>（非现金与利得 <code>+$1,100</code> + 营运资本净变动 <code>−$8,126</code>）= <code>$18,374</code>。</p>
      `,
      numbersHtml: `
        <div class="formula-box">
          25,400 + 4,100 − 3,000 + 1,590 + 1,483 + 1,700 − 3,440 − 1,199 − 9,200 + 940 = <strong>$18,374</strong>
        </div>
      `,
      formulaEn: 'Net Cash Provided by Operating Activities = $25,400 + $1,100 (Noncash/Gain) − $8,126 (WC Net) = $18,374',
      trap: '交卷前务必把这 10 个数再按一遍计算器：+1,590 + 1,483 + 1,700 − 3,440 − 1,199 − 9,200 + 940 = −8,126，再加 26,500 = 18,374。'
    },

    // ==================== Phase 4: P30–P39 (idx 18–27) ====================
    {
      page: 30,
      title: 'Step 2 总框架：分析非流动科目与非现金披露',
      action: '进入 Step 2：逐一核对比较资产负债表上的非流动资产、长期负债与所有者权益，区分现金流与非现金交易。',
      explainHtml: `
        <p>课件展示 Step 2 核心原则（橙底框）：<span class="en-term">Analyze changes in noncurrent asset and liability accounts and stockholders’ equity accounts and report as investing and financing activities, or disclose as noncash transactions.</span></p>
        <p>本阶段核心戒律：<strong>资产负债表非流动科目的期末减期初净差额，往往是“购买 + 处置 + 非现金交易”相互抵销后的净结果，绝不能直接当现金流抄上表！</strong></p>
      `,
      numbersHtml: '',
      formulaEn: 'Step 2 Target Accounts: Noncurrent Assets (Equipment, Land) → Investing;  Long-Term Debt & Equity (Notes Payable, Common Stock, R/E) → Financing',
      trap: '非流动科目只分析资产负债表上的真实交易，不可漏掉无直接金额提示的补充资料句子！'
    },
    {
      page: 31,
      title: '投资核查 #1：Equipment 净增 $14,000 背后的悬念',
      action: '红框圈出 Equipment（78,000 → 92,000，净增 +$14,000），切勿直接写成购买设备 $(14,000)，必须去查补充资料！',
      explainHtml: `
        <p>课件用<strong>红框</strong>锁定资产负债表 <code>Equipment: 92,000 (2023) vs 78,000 (2022)</code>，右侧批注提出两层追问：</p>
        <ul>
          <li><code>$14,000 Increase in Equipment</code></li>
          <li>是单纯买新设备（<code>Purchase?</code>）？还是既有卖旧设备又有买新设备（<code>Disposal + Purchase?</code>）？</li>
          <li>结论：<code>Needs to be checked from additional data.</code></li>
        </ul>
      `,
      numbersHtml: `<p><code>Ending Equipment ($92,000) − Beginning Equipment ($78,000) = +$14,000</code>（净变动，待拆解）</p>`,
      formulaEn: 'ΔEquipment (Original Cost) = +$14,000 = Purchases − Disposals (Original Cost)',
      trap: '最常见丢分动作：看也不看补充资料，直接在投资活动栏写 Purchase of equipment $(14,000) —— 瞬间丢掉 3–4 分！'
    },
    {
      page: 32,
      title: '拆解事件 A（8月15日）：出售设备原值 $9,000，收现 $11,000',
      action: '红框圈出 8 月 15 日处置设备句，拆分两条线：① 设备原值减少 $9,000（进 T 账）；② 实际收现 $11,000（进 Investing）。',
      explainHtml: `
        <p>课件用<strong>红框</strong>圈出第 2 条第 1 句，并在右侧红字标题 <code>"Disposal"</code> 下严格区分两个不同用途的金额：</p>
        <ul>
          <li><strong>对 Equipment 账户（原值）的影响</strong>：<code>Decrease in equipment original cost of $9,000</code>（用来追踪 T 账贷方减项）。</li>
          <li><strong>对现金流量表（Investing）的影响</strong>：<code>Sales of equipment: $11,000 in cash (increase)</code>（实际收到的现金全额列为投资流入）。</li>
        </ul>
      `,
      numbersHtml: `
        <ul>
          <li>Equipment T 账 Cr.（减少原值）：<code>−$9,000</code></li>
          <li>Investing 现金流（实际收现）：<strong>+$11,000</strong></li>
          <li>（前面 P19 已在 Operating 扣除了 Gain <code>$3,000</code>，两者完美衔接）</li>
        </ul>
      `,
      formulaEn: 'Equipment Disposal: T-account Cr. = $9,000 (Original Cost); Investing Inflow = $11,000 (Cash Proceeds)',
      trap: '做 Equipment 原值 T 账对数时必须用 Original Cost（$9,000），绝对不能用 Book Value（$8,000）或 Cash（$11,000）去减！'
    },
    {
      page: 33,
      title: '投资活动落表 #1：Disposal of equipment +$11,000',
      action: '在 Cash flows from investing activities 下写入第一行 Disposal of equipment 11,000*（红框）。',
      explainHtml: `
        <p>报表下方新建 <code>Cash flows from investing activities</code>，用<strong>红框</strong>突出第一行：<code>Disposal of equipment | 11,000*</code>。</p>
        <p>此时记得检查前后呼应：Operating 扣除了 <code>(3,000)</code> 处置利得，Investing 列示了 <code>+11,000</code> 现金收入，两者净效应恰好等于 <code>+8,000</code>（处置资产当期收回的净账面价值）。</p>
      `,
      numbersHtml: `<p>Investing 第 1 行：<code>Disposal of equipment = +$11,000</code></p>`,
      formulaEn: 'Net SCF Impact of Sale = Operating (−$3,000 Gain) + Investing (+$11,000 Proceeds) = +$8,000',
      trap: '出售设备产生的现金流入归 Investing，不是 Operating！'
    },
    {
      page: 34,
      title: '拆解事件 B（8月20日）：替换购买新设备 $16,000',
      action: '红框圈出 8 月 20 日替换购买句，记录原值增加 $16,000 与现金流出 $16,000，并准备核对余额是否已解释完。',
      explainHtml: `
        <p>课件用<strong>红框</strong>圈出第 2 条第 2 句：<code>This equipment was replaced on August 20 with new equipment purchased for $16,000 in cash.</code></p>
        <p>右侧蓝字 <code>"Purchase of new equipment"</code> 写明：原值增加 <code>$16,000</code>，现金流出 <code>$16,000</code>。接着底部蓝字提醒非常关键：<code>Let's check whether these disposal & purchase of equipment explains the change in equipment value in the Balance Sheet!</code></p>
      `,
      numbersHtml: `<p>Aug 20 Purchase：Equipment T 账 Dr. <code>+$16,000</code>；现金流出 <code>$(16,000)</code></p>`,
      formulaEn: 'Explained Net Change so far = Purchase ($16,000) − Disposal ($9,000) = +$7,000',
      trap: '很多人读到这里就以为设备分析结束了——千万别忘了回去跟资产负债表的 +$14,000 对账！'
    },
    {
      page: 35,
      title: 'T 账抓出隐藏现金流：$7,000 设备增长尚未解释！',
      action: '把已知处置 (−$9,000) 与替换购置 (+$16,000) 合并净增 +$7,000，比对资产负债表 +$14,000，锁定缺口 $7,000！',
      explainHtml: `
        <p>课件再次<strong>红框</strong>框住 <code>Equipment: 92,000 vs 78,000</code>，在右侧列出红蓝减法对比：</p>
        <ul>
          <li>资产负债表净增加：<code>$92,000 − $78,000 = +$14,000</code></li>
          <li>目前已找到的变动：红字 <code>Disposal: $9,000</code>（减）、蓝字 <code>Purchase: $16,000</code>（加）→ <code>Net purchase: $7,000</code></li>
          <li>蓝字发出醒目警报：<strong><code>$7,000 increase in Equipment remain unexplained!!</code></strong>（<code>$14,000 − $7,000 = $7,000</code>）。</li>
        </ul>
      `,
      numbersHtml: `
        <div class="formula-box">
          期初 $78,000 − 处置 $9,000 + 已知购买 $16,000 = $85,000 &nbsp;vs&nbsp; 期末 $92,000 ⇒ <strong>缺口 +$7,000（隐含购置）</strong>
        </div>
      `,
      formulaEn: 'Unexplained Equipment Increase = ($92,000 − $78,000) − ($16,000 − $9,000) = $14,000 − $7,000 = $7,000',
      trap: '这就是 Brunswick 全题最经典的考场“钓鱼”设计：不在题干告诉你 $7,000，逼你通过资产负债表期末对账自己算出来！'
    },
    {
      page: 36,
      title: '拆解事件 C（9月25日）：补齐隐含追加购买 $7,000',
      action: '红框圈出补充资料第 3 条（9 月 25 日用现金购买额外设备），将刚才算出的 $7,000 缺口全部归入现金购置！',
      explainHtml: `
        <p>课件用<strong>红框</strong>圈出第 3 条：<code>On September 25, Brunswick purchased additional equipment, paying in cash.</code></p>
        <p>因为第 8 条已声明“除上述事项外无其他交易”，所以 P35 发现的 <strong>$7,000 未解释增加额</strong>，100% 就是这笔 9 月 25 日现金追加购买的设备金额！右侧蓝字：<code>Increase in equipment $7,000 → Purchase of equipment: $7,000 in cash (decrease)</code>。</p>
      `,
      numbersHtml: `<p>Sep 25 Additional Purchase = <strong>$7,000 cash outflow</strong></p>`,
      formulaEn: 'Total Cash Paid for Equipment Purchases = $16,000 (Aug 20) + $7,000 (Sep 25) = $23,000',
      trap: '注意第 3 条刻意只写了“purchased additional equipment, paying in cash”而不标数字，考场看到不给金额的文字描述时，立刻回看对应科目 T 账差额！'
    },
    {
      page: 37,
      title: '投资活动落表 #2：Purchasing equipment $(23,000)',
      action: '将两笔购买合并列示为 Purchasing equipment (23,000)*，并在右侧注明 = 16,000 + 7,000。',
      explainHtml: `
        <p>报表投资栏新增<strong>红框</strong>：<code>Purchasing equipment | (23,000)*</code>，右侧加粗列出推导来源：<strong><code>= 16,000 + 7,000</code></strong>。</p>
        <p>（注：若在考场答题纸上，也可以合并写一行并附算式 <code>($16,000 + $7,000)</code>，或分开写两行，清晰标出过程都能拿满步骤分。）</p>
      `,
      numbersHtml: `<p>Equipment T 账最终闭环：<code>$78,000 − $9,000 + $16,000 + $7,000 = $92,000 ✓</code></p>`,
      formulaEn: 'Purchasing Equipment = $(16,000 + 7,000) = $(23,000)',
      trap: '绝对不能把出售设备收现 $11,000 和买设备付现 $23,000 相互抵销后只写净额 $(12,000)——GAAP 要求投资活动现金流入与流出必须<strong>总额分别列报（Gross reporting）</strong>！'
    },
    {
      page: 38,
      title: '投资核查 #2：Land 增加 $17,900 系票据直接置换（非现金！）',
      action: '双红框对比 Land 变动 (+$17,900) 与补充资料第 4 条：土地是用应付票据直接交换得来，没有付现金！',
      explainHtml: `
        <p>本页用<strong>两个红框</strong>完成“破案”：</p>
        <ul>
          <li><strong>上方红框</strong>：<code>Land: 37,430 (2023) vs 19,530 (2022)</code> → 右注 <code>Increase in Land $17,900</code>。</li>
          <li><strong>下方红框</strong>：补充资料第 4 条写明 4 月 14 日发行了 <code>$27,800</code> 票据，其中 <code>$17,900</code> 直接换取土地（<code>directly exchanged for land</code>），只有余额才收现！</li>
          <li>右侧加粗提示：<strong><code>Land was not purchased in cash.</code></strong> → 属于<strong>重大非现金投资与筹资活动</strong>，绝不放进现金流量表正文！</li>
        </ul>
      `,
      numbersHtml: `<p>Land 变动：<code>$37,430 − $19,530 = +$17,900</code>（全部为非现金交换 → Investing 现金流 = <strong>$0</strong>）</p>`,
      formulaEn: 'ΔLand = +$17,900 = Noncash Exchange with Note Payable ⇒ Cash Flow = $0',
      trap: '只要看到 “directly exchanged for land/building/equipment”，立刻警觉：这一块绝对不能写成 Purchase of land $(17,900)！'
    },
    {
      page: 39,
      title: 'Step 2 投资栏收官：投资活动净现金流出 $(12,000)',
      action: '确认 Land 不进表（红字 No CF recorded for Land），汇总投资活动净额 $(12,000)。',
      explainHtml: `
        <p>投资活动两项相加：处置设备流入 <code>$11,000</code> − 购置设备流出 <code>$(23,000)</code> = <strong>$(12,000)</strong>。右侧红斜体再次强化：<strong><code>No CF recorded for Land</code></strong>。</p>
        <div class="callout tip">
          <strong>考场规范措辞提醒</strong>：老师本页模板沿用了行名 <code>Net cash provided by investing activities (12,000)</code>，但按标准 U.S. GAAP 书写习惯，当净额为负（流出）时写成 <strong><code>Net cash used by investing activities</code></strong> 并加括号 <code>(12,000)</code> 最为严谨规范。
        </div>
      `,
      numbersHtml: `<p><code>$11,000 + $(23,000) = $(12,000)</code></p>`,
      formulaEn: 'Net Cash Used by Investing Activities = $11,000 − $23,000 = $(12,000)',
      trap: '如果误把 Land $17,900 记入投资流出，不仅会错算成 $(29,900)，还会导致最后整个报表差出 $17,900 无法平账！'
    },

    // ==================== Phase 5: P40–P45 (idx 28–33) ====================
    {
      page: 40,
      title: '筹资拆解 #1：Notes Payable 发行 $27,800 中仅 $9,900 收现',
      action: '红框再次锁定第 4 条：用票据发行总额 $27,800 减去换地非现金部分 $17,900，算出实际筹资收现 $9,900。',
      explainHtml: `
        <p>同样是第 4 条（<strong>红框</strong>），现在切换到<strong>筹资活动（Financing）</strong>视角：</p>
        <ul>
          <li>资产负债表验证：<code>Notes payable</code> 从 <code>$12,700</code> 增至 <code>$40,500</code>，净增加恰好是 <code>+$27,800</code>（说明全年没有偿还旧票据，只有这笔新发行）。</li>
          <li>拆解现金流：总额 <code>$27,800</code> 中有 <code>$17,900</code> 直接给了卖地一方（非现金），因此<strong>实际打入银行账户的现金只有 <code>$27,800 − $17,900 = $9,900</code></strong>！</li>
          <li>右侧批注红线标出：<code>Out of $27,800, <u>$9,900 was received in cash</u> from note payable issuance.</code></li>
        </ul>
      `,
      numbersHtml: `
        <div class="formula-box">
          Notes 变动 = $40,500 − $12,700 = $27,800 &nbsp;|&nbsp; 实收现金 = $27,800 − $17,900 (换地) = <strong>$9,900</strong>
        </div>
      `,
      formulaEn: 'Cash Received from Notes Issuance = Total Notes Issued ($27,800) − Noncash Land Portion ($17,900) = $9,900',
      trap: '一半学生错把 $27,800 全算进 Financing 流入，另一半人因为是部分非现金交易干脆把整笔票据都剔除——两者都错！只有剥离非现金 $17,900 后的余额 $9,900 才进筹资栏。'
    },
    {
      page: 41,
      title: '筹资活动落表 #1：Issuance of notes payable +$9,900',
      action: '在 Cash flows from financing activities 下写入第一行 Issuance of notes payable 9,900*（红框）。',
      explainHtml: `
        <p>报表新建第三板块 <code>Cash flows from financing activities</code>，用<strong>红框</strong>标出首行：<code>Issuance of notes payable | 9,900*</code>。</p>
        <p>提醒：同时在草稿纸上记下，待会儿报表底部必须补充披露那 <code>$17,900</code> 的非现金票据换地交易！</p>
      `,
      numbersHtml: `<p>Financing 第 1 行：<code>Issuance of notes payable = +$9,900</code></p>`,
      formulaEn: 'Financing Cash Inflow (Notes) = +$9,900',
      trap: '切勿忘记在筹资栏写实收现金部分 $9,900。'
    },
    {
      page: 42,
      title: '筹资拆解 #2：Common Stock 增加 $3,700 全部收现',
      action: '双红框联动第 5 条补充资料与资产负债表 Common stock（36,880 → 40,580），确定发股收现 +$3,700。',
      explainHtml: `
        <p>本页使用<strong>上下双红框</strong>直接求出发股现金流入：</p>
        <ul>
          <li><strong>上方红框（第 5 条）</strong>：6 月 20 日按面值发行普通股换取现金，全年无其他股本交易（没有回购、也没有股票股利）。</li>
          <li><strong>下方红框（资产负债表）</strong>：<code>Common stock: $40,580 (2023) vs $36,880 (2022)</code>。</li>
          <li>右侧批注：<code>Increase in Common stock (issuance) all received in cash. $ 3,700 increase in cash</code>。</li>
        </ul>
      `,
      numbersHtml: `<p><code>$40,580 − $36,880 = +$3,700</code>（全部为筹资现金流入）</p>`,
      formulaEn: 'Issuance of Common Stock = Ending Common Stock ($40,580) − Beginning Common Stock ($36,880) = +$3,700',
      trap: '注意区分 Common stock（筹资收现 +$3,700）与 Retained earnings（靠利润与股利变动，不等于筹资收现）。'
    },
    {
      page: 43,
      title: '筹资活动落表 #2：Issuance of common stock +$3,700',
      action: '把 Issuance of common stock 3,700* 写入筹资活动第二行（红框）。',
      explainHtml: `
        <p>报表筹资栏新增<strong>红框</strong>：<code>Issuance of common stock | 3,700*</code>。</p>
        <p>到这里为止，比较资产负债表上的科目只剩下最后一个——<strong>Retained earnings</strong> 尚未核对。</p>
      `,
      numbersHtml: `<p>筹资栏前两项累计流入：<code>$9,900 + $3,700 = $13,600</code></p>`,
      formulaEn: 'Financing Inflows Subtotal = $9,900 + $3,700 = $13,600',
      trap: '确认资产负债表 Stockholders’ Equity 下两行（Common stock 与 Retained earnings）都各自独立核对过。'
    },
    {
      page: 44,
      title: '筹资拆解 #3：Retained Earnings 倒推现金股利 $11,990',
      action: '三红框锁定 Net income ($25,400)、全额付现股利声明及 R/E 期初期末余额，倒推出 Payment of dividends = $11,990。',
      explainHtml: `
        <p>本页用<strong>三个红框</strong>完美演绎留存收益方程：</p>
        <ul>
          <li><strong>红框 1（第 1 条）</strong>：本年 <code>Net income = $25,400</code>（使留存收益增加）。</li>
          <li><strong>红框 2（第 7 条）</strong>：全年宣告的股利全部用现金支付（<code>declared and paid all dividends using cash</code>，所以没有 Dividends Payable，宣告额 = 现金支付额）。</li>
          <li><strong>红框 3（资产负债表）</strong>：<code>Retained earnings: $14,160 (2022 期初) → $27,570 (2023 期末)</code>。</li>
          <li>右侧竖式倒推：<code>Beg. R/E $14,160 + Net income (+) $25,400 − End. R/E $27,570 = </code><strong style="color:var(--brand)"><code>$11,990</code></strong>（红字标出 <code>(-) Dividend: (-) $ 11,990</code>）。</li>
        </ul>
      `,
      numbersHtml: `
        <div class="formula-box">
          $14,160 (Beg. R/E) + $25,400 (NI) − $27,570 (End. R/E) = <strong>$11,990 Cash Dividends Paid</strong>
        </div>
      `,
      formulaEn: 'Cash Dividends = Beginning R/E ($14,160) + Net Income ($25,400) − Ending R/E ($27,570) = $11,990',
      trap: 'U.S. GAAP 铁律复查：支付现金股利（Payment of dividends）一定在 Financing 栏扣减，绝不能放进 Operating！'
    },
    {
      page: 45,
      title: '全表完工与期末勾稽：$18,374 − $12,000 + $1,610 = +$7,984 ✓',
      action: '写入 Payment of dividends (11,990)*，算出筹资净额 $1,610，汇总净增加 $7,984，加期初现金 $14,340 精准等于期末 $22,324！',
      explainHtml: `
        <p><strong>红框</strong>圈出最后一行 <code>Payment of dividends | (11,990)*</code>，整张现金流量表完成终极勾稽：</p>
        <ul>
          <li><strong>Operating</strong>：<code>$18,374</code></li>
          <li><strong>Investing</strong>：<code>$(12,000)</code></li>
          <li><strong>Financing</strong>：<code>$9,900 + $3,700 − $11,990 = $1,610</code></li>
          <li><strong>Net increase in cash</strong>：<code>$18,374 − $12,000 + $1,610 = $7,984</code></li>
          <li><strong>Reconciliation</strong>：<code>Beg. Cash $14,340* + $7,984 = End. Cash $22,324*</code>（双下划线，与资产负债表 100% 吻合！）</li>
        </ul>
        <div class="callout tip">
          <strong>考场满分加分补全</strong>：老师在 P45 演示页底部未印出非现金附注，但在正式考试答卷中，为了满足 U.S. GAAP 的充分披露原则（Full Disclosure Principle），务必在报表正下方补充一行：<br>
          <em>Noncash investing and financing activities: Issuance of 5-year note payable in direct exchange for land — $17,900.</em>
        </div>
      `,
      numbersHtml: `
        <div class="formula-box">
          $18,374 (CFO) + $(12,000) (CFI) + $1,610 (CFF) = <strong>+$7,984</strong> &nbsp;|&nbsp; $14,340 + $7,984 = <strong>$22,324 ✓</strong>
        </div>
      `,
      formulaEn: 'Net Increase ($7,984) + Beginning Cash ($14,340) = Ending Cash ($22,324)  |  Noncash Note-for-Land = $17,900',
      trap: '算完三栏如果发现 Beg. Cash + Net Change ≠ End. Cash，立刻按此顺序排雷：① 年份是否减反；② 处置利得符号；③ Equipment 隐含购买 $7,000；④ 票据换地非现金 $17,900；⑤ 股利 $11,990。'
    }
  ],

  deepDive: {
    essenceHtml: `
      <h4>一、现金流量表的定位与四大核心用途（Usefulness, W06 p.4–5）</h4>
      <p><strong>现金及现金等价物（<span class="en-term">Cash &amp; Cash Equivalents</span>）</strong>不仅包含库存现金与银行存款，还包括短期（通常原到期日 ≤ 3 个月）、高流动性、极易转换为已知金额现金且价值变动风险极小的投资（如 Treasury bills、Commercial paper、Money market funds）。</p>
      <p>财务报表使用者（投资者与债权人）主要通过现金流量表评估以下 <strong>4 项核心信息</strong>（直接对应 P13 第一问 6 分理论题）：</p>
      <ol>
        <li>企业创造未来正现金流量的能力（<span class="en-term">Ability to generate future cash flows</span>）；</li>
        <li>企业支付现金股利与按期偿还债务的能力（<span class="en-term">Ability to pay dividends and meet obligations</span>）；</li>
        <li>净利润与经营活动现金流量净额之间存在差异的原因（<span class="en-term">Reasons for differences between net income and net cash provided by operating activities</span>）；</li>
        <li>当期内现金投资与筹资交易的具体状况（<span class="en-term">Cash investing and financing transactions during the period</span>）。</li>
      </ol>

      <h4>二、U.S. GAAP 三大活动分类边界与利息/股利铁律（W06 p.8, p.12）</h4>
      <div class="callout danger">
        <strong>考场绝对铁律（U.S. GAAP vs. 直觉 / IFRS）</strong>：<br>
        本课程严格采用 <strong>U.S. GAAP</strong> 分类标准：因为「收到的利息、收到的股利、支付的利息」均计入利润表以决定 <span class="en-term">Net Income</span>，所以它们<strong>全部归为经营活动（Operating Activities）</strong>！<br>
        唯独「向本公司股东支付现金股利（<span class="en-term">Cash dividends paid</span>）」是利润分配而非经营费用，归为<strong>筹资活动（Financing Activities −）</strong>！<br>
        <em>切勿与允许把支付利息/收到股利归入筹资或投资的 IFRS 混淆！</em>
      </div>

      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr><th>活动类别</th><th>现金流入（Inflows +）</th><th>现金流出（Outflows −）</th><th>特殊/易错项目归属（U.S. GAAP）</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Operating Activities</strong><br>经营活动</td>
              <td>销售商品/提供服务收现；<br><strong>收到利息（Interest received）</strong>；<br><strong>收到股利（Dividends received）</strong></td>
              <td>采购存货付现；付员工工资；缴税；<br><strong>支付利息（Interest paid）</strong>；其他营业支出</td>
              <td>包含所有影响 Net Income 的现金交易 + 经营性流动资产/流动负债（如 <code>Interest payable</code> 变动在 Operating！）</td>
            </tr>
            <tr>
              <td><strong>Investing Activities</strong><br>投资活动</td>
              <td>出售 PPE（设备/土地/厂房）收现；出售对外股/债投资；收回对外放贷本金</td>
              <td>购置 PPE 付现；购买其他企业股票/债券；对外发放贷款</td>
              <td>出售设备填<strong>实际收现额</strong>（如 $11,000），不填账面净值或原值；处置利得/损失在 Operating 剔除</td>
            </tr>
            <tr>
              <td><strong>Financing Activities</strong><br>筹资活动</td>
              <td>发行普通股/优先股收现；发行债券/应付票据借款收现</td>
              <td><strong>向股东支付现金股利（Dividends paid）</strong>；偿还借款本金；回购库存股（Treasury stock）</td>
              <td>仅包含收付<strong>本金</strong>及与本公司股东之间的权益现金往来；发债/发票据换非现金资产的部分剔除</td>
            </tr>
            <tr>
              <td><strong>Significant Noncash</strong><br>重大非现金活动</td>
              <td colspan="2">发行债券/票据直接购买土地或设备；发行股票收购资产；可转债转股；PPE 非现金互换</td>
              <td><strong>绝不进三栏主表</strong>！必须在 SCF 底部单独附注（Separate schedule or note）披露</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>三、直接法 vs 间接法（W13 考纲明确边界）</h4>
      <p>W13 Exam Revision 明确指出：期末<strong>不要求用直接法编表</strong>，但必须掌握两者的核心概念对比（见 W06 p.16–18）：① 两种方法算出的 <strong>Net cash provided by operating activities 完全相等</strong>，Investing 与 Financing 两栏也毫无差异；② <strong>间接法</strong>（约 98% 企业采用）从 Net Income 起步，操作简便、直接解释 Net Income 与现金流差异且向竞争对手暴露的细节更少；③ <strong>直接法</strong>直接按收客户现金、付供应商现金等大类列示，虽然准则鼓励且直观易懂，但汇总原始现金流量成本极高。</p>

      <h4>四、四大核心 T 账反推工具（以 Brunswick Inc. 为例实战闭环）</h4>
      <p>做题型 3 时，只要碰到「补充资料没写全金额」或「资产负债表余额与补充资料打架」，立刻在草稿纸上画出下面 <strong>4 个 T 账</strong>，期初 + 变动 = 期末，隐藏现金流无处遁形：</p>

      <div class="t-account-grid">
        <div class="t-account">
          <div class="t-title">① Equipment（资产 · 借增贷减）</div>
          <div class="t-cols">
            <div class="t-dr">
              <div><strong>Dr. (+)</strong></div>
              <div class="t-row"><span>Beg. Bal.</span><span>78,000</span></div>
              <div class="t-row"><span>Aug 20 换新</span><span>16,000</span></div>
              <div class="t-row"><strong>Sep 25 隐含</strong><strong>7,000</strong></div>
            </div>
            <div class="t-cr">
              <div><strong>Cr. (−)</strong></div>
              <div class="t-row"><span>Aug 15 处置原值</span><span>9,000</span></div>
            </div>
          </div>
          <div class="t-foot">End. Bal. = 92,000 ✓（总购置付现 $23,000）</div>
        </div>

        <div class="t-account">
          <div class="t-title">② Acc. Depr. — Equip.（备抵 · 贷增借减）</div>
          <div class="t-cols">
            <div class="t-dr">
              <div><strong>Dr. (−)</strong></div>
              <div class="t-row"><span>Aug 15 处置冲销</span><span>1,000</span></div>
              <div><small>(原值 $9k − BV $8k)</small></div>
            </div>
            <div class="t-cr">
              <div><strong>Cr. (+)</strong></div>
              <div class="t-row"><span>Beg. Bal.</span><span>24,500</span></div>
              <div class="t-row"><span>本年折旧费用</span><span>4,100</span></div>
            </div>
          </div>
          <div class="t-foot">End. Bal. = 27,600 ✓（验证折旧非 $3,100）</div>
        </div>

        <div class="t-account">
          <div class="t-title">③ Notes Payable（负债 · 贷增借减）</div>
          <div class="t-cols">
            <div class="t-dr">
              <div><strong>Dr. (−)</strong></div>
              <div class="t-row"><span>Repayment</span><span>0</span></div>
            </div>
            <div class="t-cr">
              <div><strong>Cr. (+)</strong></div>
              <div class="t-row"><span>Beg. Bal.</span><span>12,700</span></div>
              <div class="t-row"><span>Apr 14 换地<small>(非现金)</small></span><span>17,900</span></div>
              <div class="t-row"><strong>Apr 14 收现</strong><strong>9,900</strong></div>
            </div>
          </div>
          <div class="t-foot">End. Bal. = 40,500 ✓（仅 $9,900 进 Financing）</div>
        </div>

        <div class="t-account">
          <div class="t-title">④ Retained Earnings（权益 · 贷增借减）</div>
          <div class="t-cols">
            <div class="t-dr">
              <div><strong>Dr. (−)</strong></div>
              <div class="t-row"><strong>隐含现金股利</strong><strong>11,990</strong></div>
            </div>
            <div class="t-cr">
              <div><strong>Cr. (+)</strong></div>
              <div class="t-row"><span>Beg. Bal.</span><span>14,160</span></div>
              <div class="t-row"><span>Net Income</span><span>25,400</span></div>
            </div>
          </div>
          <div class="t-foot">End. Bal. = 27,570 ✓（Financing 流出 $(11,990)）</div>
        </div>
      </div>

      <h4>五、重大非现金交易（Significant Noncash Investing and Financing Activities）规范披露</h4>
      <p>诸如「签发 5 年期应付票据直接换取土地（$17,900）」、「发行股票购买建筑物」、「债券转换为普通股」等交易，虽然不产生现金流入或流出，但重大改变了企业的资产和资本结构。为遵守<strong>充分披露原则（<span class="en-term">Full Disclosure Principle</span>）</strong>，必须在现金流量表底部单独附注披露（见下方标准模板），绝不能计入正文三栏。</p>
    `,

    templateHtml: `
      <div class="callout en">
        <strong>考场标准作答结构与英文用词模板（3 Steps + Noncash Schedule）</strong>
        <ol>
          <li><strong>三行抬头</strong>：Company Name → <code>Statement of Cash Flows — Indirect Method</code> → <code>For the Year Ended December 31, 20XX</code></li>
          <li><strong>Step 1 — Cash flows from operating activities</strong>：
            <ul>
              <li><code>Net income</code></li>
              <li><code>Adjustments to reconcile net income to net cash provided by operating activities:</code></li>
              <li><code>Depreciation expense (+)</code> / <code>Loss on disposal (+)</code> / <code>Gain on disposal (−)</code></li>
              <li>非现金流动资产（反向）：<code>Decrease in ... (+)</code> / <code>Increase in ... (−)</code></li>
              <li>经营性流动负债（同向）：<code>Increase in ... (+)</code> / <code>Decrease in ... (−)</code></li>
              <li>小计：<code>Net cash provided by (used by) operating activities</code></li>
            </ul>
          </li>
          <li><strong>Step 2 — Cash flows from investing activities &amp; financing activities</strong>：
            <ul>
              <li>Investing：<code>Sale / Disposal of equipment (+)</code>，<code>Purchase of equipment / land / building (−)</code> → 小计</li>
              <li>Financing：<code>Issuance of notes payable / bonds / common stock (+)</code>，<code>Redemption of bonds (−)</code>，<code>Payment of cash dividends (−)</code> → 小计</li>
            </ul>
          </li>
          <li><strong>Step 3 — 期末现金勾稽与表底非现金披露</strong>：
            <ul>
              <li><code>Net increase (decrease) in cash</code>（三栏净额相加）</li>
              <li><code>Cash at beginning of period</code></li>
              <li><code>Cash at end of period</code>（双下划线，核对必须 = 比较资产负债表期末 Cash！）</li>
              <li>表底附注：<code>Noncash investing and financing activities: Issuance of note payable to acquire land — $17,900</code></li>
            </ul>
          </li>
        </ol>
      </div>
      <div class="formula-box">
        衍生高频考点衔接 — 自由现金流：<strong>Free Cash Flow = Net Cash Provided by Operating Activities − Capital Expenditures − Cash Dividends</strong><br>
        （以 Brunswick Inc. 为例：<code>$18,374 − $23,000 − $11,990 = $(16,616)</code>，表示公司靠内部经营现金流不足以同时覆盖扩产购设备与高额派息，需靠借款与增发股本融资。）
      </div>
    `,

    theoryQA: [
      {
        q: 'Briefly describe two [2] pieces of useful information that investors can obtain from a statement of cash flows. (6 marks) [W13 P13 Q1 原题]',
        qZh: '简述投资者可以从现金流量表中获取的两项有用信息。（6 分 · W13 P13 第一问必背满分答案）',
        answerEn: `<p>A statement of cash flows provides several critical insights that the income statement and balance sheet alone cannot reveal. Two key pieces of useful information investors can obtain are:</p>
<p><strong>1. Ability to generate future cash flows and pay dividends / meet obligations:</strong> By examining operating cash flows over time, investors can evaluate whether the company's core business generates sufficient recurring cash—rather than mere accounting paper profits—to fund capital expenditures, repay maturing debts, and sustain cash dividend payments to shareholders.</p>
<p><strong>2. Reasons for differences between net income and net cash provided by operating activities:</strong> The operating section (especially under the indirect method) reconciles accrual-basis net income to cash-basis operating cash flows. This helps investors assess the quality of earnings by identifying how much of net income was driven by noncash items (such as depreciation), non-operating gains or losses, or changes in working capital (such as surging accounts receivable or inventory).</p>
<p><em>(Note: Any two of the 4 textbook uses—① generating future cash flows, ② paying dividends &amp; meeting obligations, ③ reasons for NI vs. CFO differences, ④ cash investing &amp; financing transactions—clearly explained with 2–3 sentences each earn full 6 marks.)</em></p>`,
        keyPointsZh: '<br>① <strong>满分结构（6 分 = 2 点 × 3 分）</strong>：先精准亮出教材 4 大用途中的任意 2 条英文关键词，再用 2 句话结合“投资者视角（盈利质量 / 偿债派息能力）”展开解释。<br>② <strong>教材标准 4 条完整清单（W06 p.5）</strong>：(a) Entity’s ability to generate future cash flows；(b) Ability to pay dividends and meet obligations；(c) Reasons for differences between net income and net cash provided by operating activities；(d) Cash investing and financing transactions during the period。<br>③ 为稳妥起见，建议分开写两条不重叠的点（如“偿债派息能力”+“净利润与经营现金流差异原因”）。'
      },
      {
        q: 'Why is a company’s net income usually different from its net cash provided by operating activities? Could a company report a net loss and still experience an increase in cash?',
        qZh: '为什么净利润通常不等于经营活动现金流量净额？一家公司能否在亏损的同时现金反而增加？（W06 课后作业 Q12 高频考题）',
        answerEn: `<p>Net income differs from net cash provided by operating activities primarily because net income is prepared under accrual-basis accounting (recognizing revenues when performance obligations are satisfied and matching expenses when incurred), whereas operating cash flow reflects actual cash inflows and outflows. Specifically, net income includes noncash expenses (e.g., depreciation and amortization), gains or losses from non-operating investing/financing disposals, and timing differences in working capital (e.g., credit sales in accounts receivable or unpaid expenses in payables).</p>
<p><strong>Yes</strong>, a company can experience a net loss while its cash balance increases. This can happen if: (1) large noncash expenses such as depreciation reduced net income without causing cash outflows, making operating cash flow positive; (2) the company sold property, plant, and equipment or investments for cash; (3) the company raised cash through financing activities such as issuing debt or common stock; or (4) favorable working capital collections (e.g., collecting prior-period receivables or reducing inventory) generated cash inflows.</p>`,
        keyPointsZh: '<br>① <strong>前半问紧扣 3 大原因</strong>：权责发生制 vs 收付实现制时间差；非现金费用（折旧/摊销）与处置损益；营运资本（AR/Inv/AP）变动。<br>② <strong>后半问必须先明确回答 “Yes”</strong>，再列举 2–3 个具体渠道（大额折旧、出售长期资产收现、发债/发股筹资收现、收回前期应收账款）。'
      },
      {
        q: 'When equipment is sold at a gain, why is the gain deducted in the operating activities section under the indirect method, while the full cash proceeds are reported under investing activities?',
        qZh: '出售设备产生利得（Gain）时，为什么要在间接法经营活动中扣除该利得，而把全部出售现金流入列示在投资活动？',
        answerEn: `<p>Under U.S. GAAP, cash proceeds received from selling plant assets represent an investing activity, so the entire cash inflow ($11,000 in Brunswick's case) must be reported in the investing activities section. However, the gain on disposal ($3,000 = $11,000 proceeds − $8,000 book value) was already included as an addition in computing accrual-basis net income. Because net income is the starting point of the operating activities section, leaving the gain inside net income would double-count that $3,000 cash effect and misclassify a non-operating gain as operating cash flow. Therefore, the gain is deducted in the operating section to remove its effect from net income.</p>`,
        keyPointsZh: '<br>① <strong>Investing</strong>：Entire cash proceeds（全部实际收现金额）属于投资活动；<br>② <strong>Double-counting</strong>：Gain 已包含在起点 Net Income 中，若不在 Operating 扣除就会重复计算并造成分类错误。'
      },
      {
        q: 'How should significant noncash investing and financing activities (such as issuing a note payable directly for land) be reported on the statement of cash flows, and why?',
        qZh: '重大非现金投资与筹资活动（例如直接签发应付票据换取土地）在现金流量表中应如何列报，依据什么会计原则？',
        answerEn: `<p>Significant noncash investing and financing activities do not involve cash inflows or outflows, so they must <strong>not</strong> be included in the operating, investing, or financing sections of the statement of cash flows. Instead, they must be disclosed either in a separate schedule at the bottom of the statement of cash flows or in a separate note to the financial statements. This treatment satisfies the <strong>full disclosure principle</strong>, ensuring financial statement users are informed of major asset and capital structure transactions that could affect future cash flows.</p>`,
        keyPointsZh: '<br>① <strong>明确禁区</strong>：绝不计入正文三大活动（MUST NOT be included in the body of the SCF）；<br>② <strong>规范披露</strong>：在表底单独列示明细表（separate schedule）或单独附注（separate note）；<br>③ <strong>理论依据</strong>：Full Disclosure Principle（充分披露原则）。'
      },
      {
        q: 'Under U.S. GAAP, how are cash flows from interest received, dividends received, interest paid, and cash dividends paid classified on the statement of cash flows, and why?',
        qZh: '在 U.S. GAAP 准则下，收到利息、收到股利、支付利息与支付现金股利分别归入哪类现金流，背后理由是什么？',
        answerEn: `<p>Under U.S. GAAP, <strong>interest received</strong>, <strong>dividends received</strong>, and <strong>interest paid</strong> are all classified as <strong>operating activities</strong> because the related interest revenue, dividend revenue, and interest expense items enter into the determination of net income on the income statement. In contrast, <strong>cash dividends paid</strong> to the company's own stockholders are classified as a <strong>financing activity</strong> (cash outflow) because dividends represent a distribution of earnings to capital providers rather than an operating expense.</p>`,
        keyPointsZh: '<br>① <strong>Operating 组</strong>：Interest received (+) / Dividends received (+) / Interest paid (−) 全进经营活动（理由：进入利润表决定 Net Income）；<br>② <strong>Financing 组</strong>：Cash dividends paid (−) 归筹资活动（理由：向资本提供者分配收益，不进利润表）。'
      }
    ]
  },

  mastery: {
    pitfalls: [
      {
        title: '踩雷 #1：看反比较资产负债表的年份列序（2023 在左、2022 在右）',
        wrong: '习惯性用“右列 − 左列”计算变动额，把 Accounts receivable ($5,840 − $4,250) 错判成增加并扣减现金。',
        right: '永远先圈出表头年份！本题 2023（期末）在左、2022（期初）在右，必须用「左列 2023 − 右列 2022」：A/R 为 4,250 − 5,840 = −1,590（减少 → 加回 +$1,590）。',
        why: '考试中不同公司或教材经常把最新年份排在左侧，一旦方向看反，全部 7 项营运资本正负号都会全军覆没。'
      },
      {
        title: '踩雷 #2：直接把 Equipment 余额净增 $14,000 当购置，漏掉隐含追加购置 $7,000',
        wrong: '看到 Equipment 从 $78,000 升至 $92,000，写 Purchasing equipment $(14,000)；或只看到 Aug 20 的 $16,000 就直接写 $(16,000)。',
        right: '画出 Equipment 原值 T 账：Beg $78,000 − Aug 15 处置原值 $9,000 + Aug 20 替换购置 $16,000 = $85,000，距期末 $92,000 还差 $7,000 → 对应 9 月 25 日额外现金购买，故总购买流出 = $(16,000 + 7,000) = $(23,000)！',
        why: '补充资料第 3 条故意省略了 $7,000 的数字，专考学生是否会做资产负债表期末余额核对。'
      },
      {
        title: '踩雷 #3：把非现金换地 $17,900 记入投资流出，或把票据总额 $27,800 全算作筹资流入',
        wrong: '在 Investing 写 Purchase of land $(17,900)，在 Financing 写 Issuance of notes payable +$27,800。',
        right: 'Land 增加 $17,900 系签发 5 年期票据直接置换，完全不涉现金 → Investing 不记录；Financing 栏的 Issuance of notes payable 仅记录扣除换地后的实际收现余额 $27,800 − $17,900 = $9,900，并将 $17,900 在表底单列 Noncash 披露。',
        why: '现金流量表正文只记录真实现金（Cash）的收付，同时变动非流动资产与长期负债的非现金互换须剥离到表底附注。'
      },
      {
        title: '踩雷 #4：拿累计折旧余额差 $3,100 当折旧费用加回，忽略处置冲销的 $1,000',
        wrong: '在 Operating 加回 $27,600 − $24,500 = $3,100 折旧费用。',
        right: '补充资料第 6 条已明示当年折旧费用 = $4,100。处置旧设备时冲销了 $9,000 − $8,000 = $1,000 累计折旧，使余额看起来只涨了 $3,100，加回经营活动的必须是完整的折旧费用 $4,100。',
        why: 'Acc. Depr. 余额差永远受当期资产处置转销影响，只有无处置时两者才相等。'
      },
      {
        title: '踩雷 #5：处置设备利得符号写反，或投资活动错填 Book Value / 原值',
        wrong: '在 Operating 栏加回 Gain on disposal +$3,000，或者在 Investing 栏填写 Disposal of equipment $8,000（账面价值）。',
        right: 'Investing 栏填实际收现金额 +$11,000；Operating 栏必须扣除利得 $(3,000)（扣除因已包含在净利润中的利得，防止重复计算）。',
        why: '总现金效应 = Operating (−3,000) + Investing (+11,000) = +8,000，若加回 3,000 则变成 14,000，比实收现金还多出 $3,000。'
      },
      {
        title: '踩雷 #6：把 Interest payable 放进 Financing，或把 Payment of dividends 放进 Operating',
        wrong: '误以为利息与股利都属于筹资，于是把 Interest payable 增加 $940 放到 Financing，或把 Dividends $(11,990) 放到 Operating。',
        right: '谨记 U.S. GAAP 铁律：Interest payable 变动（+$940）决定利润表利息支出，放 Operating；Payment of dividends $(11,990)（= $14,160 + $25,400 − $27,570）放 Financing！',
        why: 'Interest 进利润表算 Net Income，Dividends 直接冲减 Retained Earnings 不进利润表——这是 U.S. GAAP 划分两者的根本标准。'
      }
    ],

    variations: [
      {
        scenario: '考场变形 1：如果 8 月 15 日处置设备不是盈利，而是「亏损出售」（例如原值 $9,000、BV $8,000，仅卖得 $6,500 现金），三栏怎么变？',
        solutionHtml: `
          <p><strong>拆解公式不变</strong>：<code>Gain/Loss = Cash Proceeds ($6,500) − Book Value ($8,000) = −$1,500 (Loss on disposal)</code>。</p>
          <ul>
            <li><strong>Operating Activities</strong>：因为 <code>$1,500</code> 损失拉低了净利润，且没发生现金流出（甚至还收了 $6,500），必须<strong>加回（Add back）Loss on equipment disposal +$1,500</strong>！</li>
            <li><strong>Investing Activities</strong>：按实际收到现金列示 <code>Disposal of equipment +$6,500</code>。</li>
            <li><strong>Equipment T 账</strong>：冲销的仍然是原值 <code>$9,000</code>（不受售价影响！），因此 Sep 25 隐含购置依然是 <code>$7,000</code>。</li>
          </ul>
        `
      },
      {
        scenario: '考场变形 2：如果考题删掉了补充资料第 6 条（不直接给 Annual depreciation expense），只给累计折旧期初 $24,500、期末 $27,600 与处置设备原值 $9,000 / BV $8,000，怎么反推？',
        solutionHtml: `
          <p>用<strong>累计折旧 T 账方程</strong>一秒反推：</p>
          <div class="formula-box">
            处置转销累计折旧 = Original Cost ($9,000) − Book Value ($8,000) = $1,000<br>
            Ending Acc. Depr. ($27,600) = Beg. ($24,500) + Depr. Expense − Disposal Write-off ($1,000)<br>
            ⇒ <strong>Depreciation Expense = $27,600 − $24,500 + $1,000 = $4,100</strong>
          </div>
          <p>若该设备完全没有出售，才可以直接用 <code>Ending − Beginning</code>。</p>
        `
      },
      {
        scenario: '考场变形 3：如果 2023 年不仅发了现金股利，还宣告发放了 $2,000「股票股利」（Stock Dividend），Retained Earnings 方程与 Common Stock 怎么调？',
        solutionHtml: `
          <p><strong>股票股利是纯粹的权益内部重分类（Noncash）</strong>：分录为 <code>Dr. Retained Earnings $2,000 / Cr. Common Stock $2,000</code>，零现金流入/流出！</p>
          <ul>
            <li><strong>倒推现金股利时必须先扣除股票股利</strong>：<code>Cash Dividends = Beg. R/E + Net Income − Stock Dividend − End. R/E</code>。</li>
            <li><strong>Common Stock 增加额也必须扣除股票股利</strong>：只有真金白银发股收现的部分才记入 Financing 栏的 <code>Issuance of common stock</code>。</li>
          </ul>
        `
      },
      {
        scenario: '考场变形 4：如果卷尾加问一问「Compute Free Cash Flow for Brunswick Inc. in 2023」，如何快速作答？',
        solutionHtml: `
          <p>直接套用 Week 6 E12.8(b) 与 Week 8 官方公式：</p>
          <div class="formula-box">
            Free Cash Flow = Net Cash Provided by Operating Activities − Capital Expenditures − Cash Dividends<br>
            = $18,374 − $23,000 − $11,990 = <strong>$(16,616)</strong>
          </div>
          <p><em>注意易错点</em>：公式里的 Capital Expenditures 用设备购置支出总现金 <code>$23,000</code>（正数代入减去），出售设备收现 <code>$11,000</code> 在本课程基础公式中<strong>不计入</strong>。</p>
        `
      }
    ],

    workedSolutionTitle: 'Brunswick Inc. 2023 年度完整标准解答（点击顶栏「遮住数字自测 M」或单击色块可逐项检验）',
    workedSolutionHtml: `
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr><th colspan="3" style="text-align:center;">Brunswick Inc.<br>Statement of Cash Flows (Indirect Method)<br>For the Fiscal Year Ended December 31, 2023</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Cash flows from operating activities</strong></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Net income</td><td class="num"></td><td class="num"><span class="num-mask">$25,400</span></td></tr>
            <tr><td class="indent-1">Adjustments to reconcile net income to net cash provided by operating activities:</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Add back) Depreciation expense</td><td class="num"><span class="num-mask">4,100</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Deduct) Gain on equipment disposal ($11,000 − $8,000)</td><td class="num"><span class="num-mask">(3,000)</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Add back) Decrease in accounts receivable ($5,840 − $4,250)</td><td class="num"><span class="num-mask">1,590</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Add back) Decrease in inventory ($9,870 − $8,387)</td><td class="num"><span class="num-mask">1,483</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Add back) Decrease in prepaid expense ($8,500 − $6,800)</td><td class="num"><span class="num-mask">1,700</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Deduct) Decrease in accounts payable ($3,450 − $6,890)</td><td class="num"><span class="num-mask">(3,440)</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Deduct) Decrease in income taxes payable ($8,351 − $9,550)</td><td class="num"><span class="num-mask">(1,199)</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Deduct) Decrease in salaries and wages payable ($17,500 − $26,700)</td><td class="num"><span class="num-mask">(9,200)</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">(Add back) Increase in interest payable ($5,640 − $4,700)</td><td class="num"><span class="num-mask">940</span></td><td class="num"><span class="num-mask">(7,026)</span></td></tr>
            <tr class="subtotal"><td>Net cash provided by operating activities</td><td class="num"></td><td class="num"><span class="num-mask">18,374</span></td></tr>

            <tr><td><strong>Cash flows from investing activities</strong></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Disposal of equipment</td><td class="num"><span class="num-mask">11,000</span></td><td class="num"></td></tr>
            <tr><td class="indent-1">Purchasing equipment ($16,000 + $7,000)</td><td class="num"><span class="num-mask">(23,000)</span></td><td class="num"></td></tr>
            <tr class="subtotal"><td>Net cash used by investing activities <small>(课件 P45 印为 provided)</small></td><td class="num"></td><td class="num"><span class="num-mask">(12,000)</span></td></tr>

            <tr><td><strong>Cash flows from financing activities</strong></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Issuance of notes payable ($27,800 − $17,900)</td><td class="num"><span class="num-mask">9,900</span></td><td class="num"></td></tr>
            <tr><td class="indent-1">Issuance of common stock ($40,580 − $36,880)</td><td class="num"><span class="num-mask">3,700</span></td><td class="num"></td></tr>
            <tr><td class="indent-1">Payment of dividends ($14,160 + $25,400 − $27,570)</td><td class="num"><span class="num-mask">(11,990)</span></td><td class="num"></td></tr>
            <tr class="subtotal"><td>Net cash provided by financing activities</td><td class="num"></td><td class="num"><span class="num-mask">1,610</span></td></tr>

            <tr><td><strong>Net increase in cash</strong></td><td class="num"></td><td class="num"><span class="num-mask">7,984</span></td></tr>
            <tr><td>Cash at beginning of period (Dec 31, 2022)</td><td class="num"></td><td class="num"><span class="num-mask">14,340</span></td></tr>
            <tr class="total"><td>Cash at end of period (Dec 31, 2023)</td><td class="num"></td><td class="num"><span class="num-mask">$22,324</span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout en">
        <strong>Noncash Investing and Financing Activities</strong>（表底附注补充披露）<br>
        Issuance of 5-year note payable in direct exchange for land: <strong><span class="num-mask">$17,900</span></strong>
      </div>
    `
  },

  lab: {
    title: '间接法现金流 T 账与营运资本反推工作台',
    desc: '双模式互动演练：① 营运资本/非现金项目符号实时推演与经济含义解释；② 四大核心 T 账反推与 Brunswick 全表期末现金勾稽验证器（改动任意数字，立即重新生成 T 账与三栏现金流）。',
    render: function(mountEl) {
      const fmt = (n) => {
        const v = Math.round(Number(n) || 0);
        if (v < 0) return '($' + Math.abs(v).toLocaleString('en-US') + ')';
        return '$' + v.toLocaleString('en-US');
      };
      const fmtSigned = (n) => {
        const v = Math.round(Number(n) || 0);
        if (v > 0) return '+$' + v.toLocaleString('en-US');
        if (v < 0) return '($' + Math.abs(v).toLocaleString('en-US') + ')';
        return '$0';
      };

      const esc = (str) => String(str || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

      const wcPresets = [
        { key: 'ar', label: 'A/R 应收账款', type: 'ca', name: 'Accounts receivable', beg: 5840, end: 4250, hintUp: '赊销收入已计入 Net Income，但期末客户欠款增加，说明这笔钱还没收回来，故必须扣除 (−)。', hintDown: '客户欠款余额减少，说明不仅收回了当期销售额，还额外收回了去年赊销的旧欠款，实收现金 > 账面收入，故加回 (+)。' },
        { key: 'inv', label: 'Inventory 存货', type: 'ca', name: 'Inventory', beg: 9870, end: 8387, hintUp: '存货增加说明今年花现金多囤了货（未进入 COGS 扣利润），现金实实在在被压在了仓库里，故必须扣除 (−)。', hintDown: '存货减少说明今年销售耗用的部分是去年早已花钱买进来的老库存，没有耗用今年新现金，故加回 (+)。' },
        { key: 'pre', label: 'Prepaid 预付费用', type: 'ca', name: 'Prepaid expense', beg: 8500, end: 6800, hintUp: '预付费用增加说明今年提前掏现金买了明年的房租/保险（尚未进利润表费用），现金实际流出了，故扣除 (−)。', hintDown: '预付费用减少说明利润表确认了一笔费用，但摊销的是去年早就付过钱的预付款，今年未付现，故加回 (+)。' },
        { key: 'ap', label: 'A/P 应付账款', type: 'cl', name: 'Accounts payable', beg: 6890, end: 3450, hintUp: '应付供应商货款增加，说明采购成本虽计入利润表（或存货），但今年还没真正付现金给供应商，省下了现金，故加回 (+)。', hintDown: '应付账款减少，说明今年不仅付清了当期货款，还额外掏现金还掉了去年的旧账，现金流出 > 账面口径，故扣除 (−)。' },
        { key: 'tax', label: 'Taxes Pay. 应交税费', type: 'cl', name: 'Income taxes payable', beg: 9550, end: 8351, hintUp: '应交所得税增加，说明利润表扣了税费但尚未缴付现金，资金留在账上，故加回 (+)。', hintDown: '应交所得税减少，说明今年向税务局多缴了差额去结清上期欠税，额外流出大量现金，故扣除 (−)。' },
        { key: 'sal', label: 'Salaries Pay. 应付工资', type: 'cl', name: 'Salaries and wages payable', beg: 26700, end: 17500, hintUp: '应付工资增加，说明计提了人工费用却暂未发出现金，故加回 (+)。', hintDown: '应付工资大幅减少，说明今年发到员工手里的现金工资高于利润表工资费用（把去年的欠薪发掉了），故扣除 (−)。' },
        { key: 'int', label: 'Interest Pay. 应付利息', type: 'cl', name: 'Interest payable', beg: 4700, end: 5640, hintUp: '【U.S. GAAP 铁律：利息属 Operating】应付利息增加说明利润表已扣利息费用，但今年实际还没付这笔现金，省下了现金，故加回 (+)。', hintDown: '【U.S. GAAP 铁律：利息属 Operating】应付利息减少说明除了当期利息外还补付了往期欠息，现金额外流出，故扣除 (−)。' },
        { key: 'depr', label: 'Depreciation 折旧', type: 'nc', name: 'Depreciation expense', beg: 0, end: 4100, hintUp: '折旧与摊销是典型的非现金费用：拉低了 Net Income，但从未发生任何现金流出，必须全额加回 (+)。', hintDown: '折旧费用不能为负。' },
        { key: 'gain', label: 'Gain 处置利得', type: 'gain', name: 'Gain on equipment disposal', beg: 0, end: 3000, hintUp: '出售资产产生的利得（Proceeds − BV）已计入 Net Income，而全额售价会放进 Investing 栏。为防止重复计算且保证分类正确，必须在 Operating 扣除 (−)。', hintDown: '若改为 Loss（处置损失），则因为拉低了净利润且无现金流出，必须在 Operating 加回 (+)。' }
      ];

      let mode = 'taccount'; // 'wc' | 'taccount'
      let activeWcKey = 'ar';
      let activeTaPreset = 'brunswick';
      let wcState = { type: 'ca', name: 'Accounts receivable', beg: 5840, end: 4250 };

      const brunswickDefault = {
        ni: 25400,
        wcNet: -8126, // +1590 + 1483 + 1700 - 3440 - 1199 - 9200 + 940
        eqBeg: 78000,
        eqEnd: 92000,
        soldCost: 9000,
        soldBV: 8000,
        soldCash: 11000,
        knownPurch: 16000,
        adBeg: 24500,
        deprExp: 4100,
        npBeg: 12700,
        npEnd: 40500,
        landNoncash: 17900,
        csCash: 3700,
        reBeg: 14160,
        reEnd: 27570,
        cashBeg: 14340,
        cashTargetEnd: 22324
      };
      let taState = Object.assign({}, brunswickDefault);

      mountEl.innerHTML = `
        <div class="lab-pills" data-role="mode-tabs">
          <button type="button" class="lab-pill active" data-mode="taccount">模式 B：四大 T 账反推与 Brunswick 全表勾稽</button>
          <button type="button" class="lab-pill" data-mode="wc">模式 A：营运资本与经营调节符号推演器</button>
        </div>
        <div data-role="panel-taccount"></div>
        <div data-role="panel-wc" hidden></div>
      `;

      const modeBtns = mountEl.querySelectorAll('[data-role="mode-tabs"] .lab-pill');
      const panelTA = mountEl.querySelector('[data-role="panel-taccount"]');
      const panelWC = mountEl.querySelector('[data-role="panel-wc"]');

      function switchMode(nextMode) {
        mode = nextMode;
        modeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
        panelTA.hidden = mode !== 'taccount';
        panelWC.hidden = mode !== 'wc';
      }
      modeBtns.forEach(b => b.addEventListener('click', () => switchMode(b.dataset.mode)));

      // ---------------- Mode A: WC Explorer ----------------
      function renderWC() {
        const presetPills = wcPresets.map(p =>
          `<button type="button" class="lab-pill ${activeWcKey === p.key ? 'active' : ''}" data-wc-key="${p.key}">${p.label}</button>`
        ).join('');

        panelWC.innerHTML = `
          <div class="lab-pills" data-role="wc-presets" style="margin-top:8px;">${presetPills}</div>
          <div class="lab-controls">
            <div class="lab-field">
              <label>项目类别（决定加减逻辑）</label>
              <select data-wc-field="type">
                <option value="ca" ${wcState.type === 'ca' ? 'selected' : ''}>非现金流动资产（反向调节）</option>
                <option value="cl" ${wcState.type === 'cl' ? 'selected' : ''}>经营性流动负债（同向调节）</option>
                <option value="nc" ${wcState.type === 'nc' ? 'selected' : ''}>非现金费用（如折旧/摊销）</option>
                <option value="gain" ${wcState.type === 'gain' ? 'selected' : ''}>处置固定资产利得 (Gain)</option>
                <option value="loss" ${wcState.type === 'loss' ? 'selected' : ''}>处置固定资产损失 (Loss)</option>
              </select>
            </div>
            <div class="lab-field">
              <label>科目名称</label>
              <input type="text" data-wc-field="name" value="${esc(wcState.name)}">
            </div>
            <div class="lab-field">
              <label>${wcState.type === 'ca' || wcState.type === 'cl' ? '2022 期初余额 ($)' : '基准参考 ($)'}</label>
              <input type="number" data-wc-field="beg" value="${wcState.beg}" ${wcState.type === 'ca' || wcState.type === 'cl' ? '' : 'disabled'}>
            </div>
            <div class="lab-field">
              <label>${wcState.type === 'ca' || wcState.type === 'cl' ? '2023 期末余额 ($)' : '发生金额 ($)'}</label>
              <input type="number" data-wc-field="end" value="${wcState.end}">
            </div>
          </div>
          <div class="lab-out" data-role="wc-out"></div>
        `;

        panelWC.querySelectorAll('[data-wc-key]').forEach(btn => {
          btn.addEventListener('click', () => {
            const found = wcPresets.find(x => x.key === btn.dataset.wcKey);
            if (!found) return;
            activeWcKey = found.key;
            wcState = { type: found.type, name: found.name, beg: found.beg, end: found.end };
            renderWC();
          });
        });

        panelWC.querySelectorAll('[data-wc-field]').forEach(el => {
          el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
            const f = el.dataset.wcField;
            if (f === 'type') {
              wcState.type = el.value;
              activeWcKey = '';
              if (wcState.type === 'nc' || wcState.type === 'gain' || wcState.type === 'loss') wcState.beg = 0;
              renderWC();
              return;
            }
            if (f === 'name') {
              wcState.name = el.value;
              activeWcKey = '';
            }
            if (f === 'beg') wcState.beg = Number(el.value) || 0;
            if (f === 'end') wcState.end = Number(el.value) || 0;
            updateWCOutput();
          });
        });

        updateWCOutput();
      }

      function updateWCOutput() {
        const out = panelWC.querySelector('[data-role="wc-out"]');
        if (!out) return;
        const { type, name, beg, end } = wcState;
        let chg = end - beg;
        let adj = 0;
        let dirLabel = '';
        let ruleText = '';
        let intuition = '';
        const preset = wcPresets.find(x => x.key === activeWcKey && x.type === type && x.name === name);

        if (type === 'ca') {
          adj = -chg;
          dirLabel = adj > 0 ? 'Add back 加回 (+)' : (adj < 0 ? 'Deduct 扣除 (−)' : '无调整 ($0)');
          ruleText = '流动资产反向规则：Cash Adj = −(Ending − Beginning)';
          if (chg > 0) {
            intuition = preset ? preset.hintUp : `非现金流动资产增加了 ${fmt(chg)}，说明现金被占用在应收/存货/预付里，故须扣除。`;
          } else if (chg < 0) {
            intuition = preset ? preset.hintDown : `非现金流动资产减少了 ${fmt(Math.abs(chg))}，说明前期资产变现或消耗老库存，释放出同等现金，故须加回。`;
          } else {
            intuition = '期初与期末余额相等，对现金流无差异影响。';
          }
        } else if (type === 'cl') {
          adj = chg;
          dirLabel = adj > 0 ? 'Add back 加回 (+)' : (adj < 0 ? 'Deduct 扣除 (−)' : '无调整 ($0)');
          ruleText = '流动负债同向规则：Cash Adj = +(Ending − Beginning)';
          if (chg > 0) {
            intuition = preset ? preset.hintUp : `经营流动负债增加了 ${fmt(chg)}，说明利润表扣了费用但还没掏现金还账，替企业省下了现金，故须加回。`;
          } else if (chg < 0) {
            intuition = preset ? preset.hintDown.replace('差额', fmt(Math.abs(chg))) : `经营流动负债减少了 ${fmt(Math.abs(chg))}，说明今年额外掏现金结清了前期欠款，现金流出 > 账面费用，故须扣除。`;
          } else {
            intuition = '期初与期末余额相等，对现金流无差异影响。';
          }
        } else if (type === 'nc') {
          chg = Math.abs(end);
          adj = Math.abs(end);
          dirLabel = 'Add back 加回 (+)';
          ruleText = '非现金费用直接加回（不可直接取累计折旧余额差！）';
          intuition = '折旧或摊销扣减了 Net Income，但当期没有一分钱现金流出，故全额加回。';
        } else if (type === 'gain') {
          chg = Math.abs(end);
          adj = -Math.abs(end);
          dirLabel = 'Deduct 扣除 (−)';
          ruleText = '处置利得扣除（售价全额另记 Investing 流入）';
          intuition = '处置利得已抬高 Net Income，而全部处置现金收款会全额列在 Investing，故 Operating 必须扣除以防重复计算。';
        } else {
          chg = Math.abs(end);
          adj = Math.abs(end);
          dirLabel = 'Add back 加回 (+)';
          ruleText = '处置损失加回（售价全额另记 Investing 流入）';
          intuition = '处置损失压低了 Net Income，但损失本身不造成现金流出（卖资产其实还收回了售价现金放到 Investing），故 Operating 加回。';
        }

        const safeName = esc(name || 'Account');
        const lineName = (type === 'ca' || type === 'cl')
          ? `${adj >= 0 ? '(Add back)' : '(Deduct)'} ${chg > 0 ? 'Increase' : (chg < 0 ? 'Decrease' : 'No change')} in ${safeName}`
          : `${adj >= 0 ? '(Add back)' : '(Deduct)'} ${safeName}`;

        out.innerHTML = `
          <div class="lab-kpi-grid">
            <div class="lab-kpi">
              <div class="kpi-label">账面净变动 (期末 − 期初)</div>
              <div class="kpi-val">${fmtSigned(chg)}</div>
              <div class="kpi-sub">${type === 'ca' || type === 'cl' ? `${fmt(beg)} → ${fmt(end)}` : '利润表当期发生额'}</div>
            </div>
            <div class="lab-kpi">
              <div class="kpi-label">对经营现金流调节方向</div>
              <div class="kpi-val">${dirLabel}</div>
              <div class="kpi-sub">${ruleText}</div>
            </div>
            <div class="lab-kpi">
              <div class="kpi-label">现金流量表列示金额</div>
              <div class="kpi-val">${fmtSigned(adj)}</div>
              <div class="kpi-sub">${lineName}</div>
            </div>
          </div>
          <div class="callout ${adj >= 0 ? 'tip' : 'warn'}" style="margin-top:10px;">
            <strong>会计与经济直觉</strong>：${intuition}
          </div>
        `;
      }

      // ---------------- Mode B: T-Account & Full SCF Reconciler ----------------
      function renderTA() {
        const taPresetBtns = [
          { id: 'brunswick', label: '恢复 Brunswick 原题 (W13)' },
          { id: 'loss', label: '考场变体：设备亏损出售 ($6,500)' },
          { id: 'extraCapex', label: '考场变体：Sep 25 加购至 $12,000' }
        ].map(b => `<button type="button" class="lab-pill ${activeTaPreset === b.id ? 'active' : ''}" data-ta-preset="${b.id}">${b.label}</button>`).join('');

        panelTA.innerHTML = `
          <div class="lab-pills" data-role="ta-presets" style="margin-top:8px;">${taPresetBtns}</div>
          <div class="lab-controls">
            <div class="lab-field"><label>Net Income ($)</label><input type="number" data-ta-field="ni" value="${taState.ni}"></div>
            <div class="lab-field"><label>营运资本 7 项净调整 ($)</label><input type="number" data-ta-field="wcNet" value="${taState.wcNet}"></div>
            <div class="lab-field"><label>Equipment 期初 (2022)</label><input type="number" data-ta-field="eqBeg" value="${taState.eqBeg}"></div>
            <div class="lab-field"><label>Equipment 期末 (2023)</label><input type="number" data-ta-field="eqEnd" value="${taState.eqEnd}"></div>
            <div class="lab-field"><label>处置设备原值 (Orig. Cost)</label><input type="number" data-ta-field="soldCost" value="${taState.soldCost}"></div>
            <div class="lab-field"><label>处置设备账面净值 (BV)</label><input type="number" data-ta-field="soldBV" value="${taState.soldBV}"></div>
            <div class="lab-field"><label>处置收现 (Cash Proceeds)</label><input type="number" data-ta-field="soldCash" value="${taState.soldCash}"></div>
            <div class="lab-field"><label>已知购买新设备 (Aug 20)</label><input type="number" data-ta-field="knownPurch" value="${taState.knownPurch}"></div>
            <div class="lab-field"><label>Acc. Depr. 期初 (2022)</label><input type="number" data-ta-field="adBeg" value="${taState.adBeg}"></div>
            <div class="lab-field"><label>本年折旧费用 (Depr. Exp)</label><input type="number" data-ta-field="deprExp" value="${taState.deprExp}"></div>
            <div class="lab-field"><label>Notes Payable 期初</label><input type="number" data-ta-field="npBeg" value="${taState.npBeg}"></div>
            <div class="lab-field"><label>Notes Payable 期末</label><input type="number" data-ta-field="npEnd" value="${taState.npEnd}"></div>
            <div class="lab-field"><label>非现金换取土地 (Land)</label><input type="number" data-ta-field="landNoncash" value="${taState.landNoncash}"></div>
            <div class="lab-field"><label>增发普通股收现 (CS)</label><input type="number" data-ta-field="csCash" value="${taState.csCash}"></div>
            <div class="lab-field"><label>Retained Earnings 期初</label><input type="number" data-ta-field="reBeg" value="${taState.reBeg}"></div>
            <div class="lab-field"><label>Retained Earnings 期末</label><input type="number" data-ta-field="reEnd" value="${taState.reEnd}"></div>
            <div class="lab-field"><label>期初现金 Beg. Cash</label><input type="number" data-ta-field="cashBeg" value="${taState.cashBeg}"></div>
            <div class="lab-field"><label>报表期末现金 Target End</label><input type="number" data-ta-field="cashTargetEnd" value="${taState.cashTargetEnd}"></div>
          </div>
          <div class="lab-out" data-role="ta-out"></div>
        `;

        panelTA.querySelectorAll('[data-ta-preset]').forEach(btn => {
          btn.addEventListener('click', () => {
            const p = btn.dataset.taPreset;
            activeTaPreset = p;
            if (p === 'brunswick') {
              taState = Object.assign({}, brunswickDefault);
            } else if (p === 'loss') {
              taState = Object.assign({}, brunswickDefault, {
                ni: 20900,
                soldCash: 6500,
                reEnd: 23070,
                cashTargetEnd: 17824
              });
            } else if (p === 'extraCapex') {
              taState = Object.assign({}, brunswickDefault, {
                eqEnd: 97000,
                cashTargetEnd: 17324
              });
            }
            renderTA();
          });
        });

        panelTA.querySelectorAll('[data-ta-field]').forEach(inp => {
          inp.addEventListener('input', () => {
            taState[inp.dataset.taField] = Number(inp.value) || 0;
            activeTaPreset = '';
            panelTA.querySelectorAll('[data-ta-preset]').forEach(b => b.classList.remove('active'));
            updateTAOutput();
          });
        });

        updateTAOutput();
      }

      function updateTAOutput() {
        const out = panelTA.querySelector('[data-role="ta-out"]');
        if (!out) return;
        const s = taState;

        // Disposal & Equipment T-Account
        const gainLoss = s.soldCash - s.soldBV; // >0 gain, <0 loss
        const dispOperatingAdj = -gainLoss;
        const accDeprWriteOff = s.soldCost - s.soldBV;
        const adExpectedEnd = s.adBeg + s.deprExp - accDeprWriteOff;

        const eqNetChange = s.eqEnd - s.eqBeg;
        const totalPurch = eqNetChange + s.soldCost;
        const hiddenPurch = totalPurch - s.knownPurch;

        // Operating
        const cfo = s.ni + s.deprExp + dispOperatingAdj + s.wcNet;

        // Investing
        const cfi = s.soldCash - totalPurch;

        // Financing
        const notesNetIssued = s.npEnd - s.npBeg;
        const notesCash = notesNetIssued - s.landNoncash;
        const impliedDividends = s.reBeg + s.ni - s.reEnd;
        const cff = notesCash + s.csCash - impliedDividends;

        // Cash reconciliation
        const netChangeCash = cfo + cfi + cff;
        const calcEndCash = s.cashBeg + netChangeCash;
        const diff = calcEndCash - s.cashTargetEnd;
        const fcf = cfo - totalPurch - impliedDividends;

        const gainLabel = gainLoss >= 0 ? 'Gain on disposal (扣除)' : 'Loss on disposal (加回)';
        const reconStatus = diff === 0
          ? `✓ 完美勾稽！与目标期末现金 ${fmt(s.cashTargetEnd)} 分毫不差`
          : `⚠ 差额 ${fmtSigned(diff)}（当前推算 ${fmt(calcEndCash)} vs 目标 ${fmt(s.cashTargetEnd)}）`;

        out.innerHTML = `
          <div class="lab-kpi-grid">
            <div class="lab-kpi">
              <div class="kpi-label">经营现金净流 (CFO)</div>
              <div class="kpi-val">${fmt(cfo)}</div>
              <div class="kpi-sub">NI ${fmt(s.ni)} + 折旧 ${fmt(s.deprExp)} ${fmtSigned(dispOperatingAdj)} + WC ${fmtSigned(s.wcNet)}</div>
            </div>
            <div class="lab-kpi">
              <div class="kpi-label">投资现金净流 (CFI)</div>
              <div class="kpi-val">${fmt(cfi)}</div>
              <div class="kpi-sub">处置收现 ${fmt(s.soldCash)} − 总购置 ${fmt(totalPurch)} (含隐含 ${fmt(hiddenPurch)})</div>
            </div>
            <div class="lab-kpi">
              <div class="kpi-label">筹资现金净流 (CFF)</div>
              <div class="kpi-val">${fmt(cff)}</div>
              <div class="kpi-sub">票据收现 ${fmt(notesCash)} + 发股 ${fmt(s.csCash)} − 股利 ${fmt(impliedDividends)}</div>
            </div>
            <div class="lab-kpi">
              <div class="kpi-label">推算期末现金 (End Cash)</div>
              <div class="kpi-val">${fmt(calcEndCash)}</div>
              <div class="kpi-sub">${reconStatus}</div>
            </div>
          </div>

          <div class="t-account-grid" style="margin-top:12px;">
            <div class="t-account">
              <div class="t-title">Equipment (推算隐含购买)</div>
              <div class="t-cols">
                <div class="t-dr">
                  <div><strong>Dr. (+)</strong></div>
                  <div class="t-row"><span>Beg.</span><span>${fmt(s.eqBeg)}</span></div>
                  <div class="t-row"><span>已知购买</span><span>${fmt(s.knownPurch)}</span></div>
                  <div class="t-row"><strong>隐含追加</strong><strong>${fmt(hiddenPurch)}</strong></div>
                </div>
                <div class="t-cr">
                  <div><strong>Cr. (−)</strong></div>
                  <div class="t-row"><span>处置原值</span><span>${fmt(s.soldCost)}</span></div>
                </div>
              </div>
              <div class="t-foot">End = ${fmt(s.eqEnd)} | 总购置付现 = ${fmt(totalPurch)}</div>
            </div>

            <div class="t-account">
              <div class="t-title">Acc. Depr. (折旧核验)</div>
              <div class="t-cols">
                <div class="t-dr">
                  <div><strong>Dr. (−)</strong></div>
                  <div class="t-row"><span>处置转销</span><span>${fmt(accDeprWriteOff)}</span></div>
                </div>
                <div class="t-cr">
                  <div><strong>Cr. (+)</strong></div>
                  <div class="t-row"><span>Beg.</span><span>${fmt(s.adBeg)}</span></div>
                  <div class="t-row"><span>折旧费用</span><span>${fmt(s.deprExp)}</span></div>
                </div>
              </div>
              <div class="t-foot">推算期末 Acc. Depr. = ${fmt(adExpectedEnd)}</div>
            </div>

            <div class="t-account">
              <div class="t-title">Notes Payable (剥离换地)</div>
              <div class="t-cols">
                <div class="t-dr"><div><strong>Dr. (−)</strong></div><div class="t-row"><span>Repayment</span><span>$0</span></div></div>
                <div class="t-cr">
                  <div><strong>Cr. (+)</strong></div>
                  <div class="t-row"><span>Beg.</span><span>${fmt(s.npBeg)}</span></div>
                  <div class="t-row"><span>非现金换地</span><span>${fmt(s.landNoncash)}</span></div>
                  <div class="t-row"><strong>实收现金</strong><strong>${fmt(notesCash)}</strong></div>
                </div>
              </div>
              <div class="t-foot">End = ${fmt(s.npEnd)} | 总发行 = ${fmt(notesNetIssued)}</div>
            </div>

            <div class="t-account">
              <div class="t-title">Retained Earnings (倒推股利)</div>
              <div class="t-cols">
                <div class="t-dr">
                  <div><strong>Dr. (−)</strong></div>
                  <div class="t-row"><strong>现金股利</strong><strong>${fmt(impliedDividends)}</strong></div>
                </div>
                <div class="t-cr">
                  <div><strong>Cr. (+)</strong></div>
                  <div class="t-row"><span>Beg.</span><span>${fmt(s.reBeg)}</span></div>
                  <div class="t-row"><span>Net Income</span><span>${fmt(s.ni)}</span></div>
                </div>
              </div>
              <div class="t-foot">End = ${fmt(s.reEnd)} | FCF = ${fmt(fcf)}</div>
            </div>
          </div>

          <div class="table-wrap" style="margin-top:12px;">
            <table class="fin-table">
              <thead><tr><th>动态推演汇总表 (Statement of Cash Flows)</th><th class="num">金额 ($)</th><th>推导来源</th></tr></thead>
              <tbody>
                <tr><td>Net income</td><td class="num">${fmt(s.ni)}</td><td>利润表起点</td></tr>
                <tr><td class="indent-1">Depreciation expense</td><td class="num">${fmt(s.deprExp)}</td><td>非现金费用加回</td></tr>
                <tr><td class="indent-1">${gainLabel}</td><td class="num">${fmt(dispOperatingAdj)}</td><td>Proceeds ${fmt(s.soldCash)} − BV ${fmt(s.soldBV)}</td></tr>
                <tr><td class="indent-1">Net working capital adjustments (7 items)</td><td class="num">${fmt(s.wcNet)}</td><td>流动资产反向 + 流动负债同向</td></tr>
                <tr class="subtotal"><td>Net cash provided by (used by) operating activities</td><td class="num">${fmt(cfo)}</td><td>Step 1 小计</td></tr>
                <tr><td class="indent-1">Disposal of equipment</td><td class="num">${fmt(s.soldCash)}</td><td>出售设备实际收现</td></tr>
                <tr><td class="indent-1">Purchasing equipment</td><td class="num">${fmt(-totalPurch)}</td><td>已知 ${fmt(s.knownPurch)} + 隐含 ${fmt(hiddenPurch)}</td></tr>
                <tr class="subtotal"><td>Net cash provided by (used by) investing activities</td><td class="num">${fmt(cfi)}</td><td>Land 换地 ${fmt(s.landNoncash)} 不进主表</td></tr>
                <tr><td class="indent-1">Issuance of notes payable (cash portion)</td><td class="num">${fmt(notesCash)}</td><td>发行总额 ${fmt(notesNetIssued)} − 换地 ${fmt(s.landNoncash)}</td></tr>
                <tr><td class="indent-1">Issuance of common stock</td><td class="num">${fmt(s.csCash)}</td><td>发股全额收现</td></tr>
                <tr><td class="indent-1">Payment of cash dividends</td><td class="num">${fmt(-impliedDividends)}</td><td>${fmt(s.reBeg)} + ${fmt(s.ni)} − ${fmt(s.reEnd)}</td></tr>
                <tr class="subtotal"><td>Net cash provided by (used by) financing activities</td><td class="num">${fmt(cff)}</td><td>Step 2 筹资小计</td></tr>
                <tr><td>Net increase (decrease) in cash</td><td class="num">${fmt(netChangeCash)}</td><td>CFO + CFI + CFF</td></tr>
                <tr><td>Cash at beginning of period</td><td class="num">${fmt(s.cashBeg)}</td><td>比较资产负债表 2022</td></tr>
                <tr class="total"><td>Cash at end of period</td><td class="num">${fmt(calcEndCash)}</td><td>${reconStatus}</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout ${s.landNoncash !== 0 ? 'en' : 'tip'}" style="margin-top:8px;">
            <strong>表底非现金披露 (Noncash Investing &amp; Financing Activities)</strong>：${s.landNoncash !== 0 ? `Issuance of note payable in direct exchange for land — <strong>${fmt(s.landNoncash)}</strong>` : '当前无重大非现金交易。'}
          </div>
        `;
      }

      renderTA();
      renderWC();
    }
  }
};
