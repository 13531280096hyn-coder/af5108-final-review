window.AF5108_TOPICS = window.AF5108_TOPICS || {};

/* ============================================================================
 * 题型 1：权责发生制与收付实现制 (Accrual-Basis vs. Cash-Basis Accounting)
 * 对照课件：assets/key-slides/s-02.jpg（课件 4.1 Fresh Colors）
 * 参考背景：W03-slides & W13-revision p.6
 * ============================================================================ */
window.AF5108_TOPICS.t1 = {
  id: 't1',
  num: 1,
  name: '权责发生制与收付实现制',
  nameEn: 'Accrual-Basis vs. Cash-Basis Accounting',
  sourceLabel: '课件 4.1 · W03 / W13 考纲必考',
  examWeight: '高频必考（对比计算 + 英文原则简答）',
  oneLiner: '收入在“履约义务完成（提供服务/交付商品）”当期确认，费用遵循配比原则跟随收入确认，与收付现金时间无关；业务完结后两种基础总利润守恒。',
  examTimeTip: '考场建议 10–15 分钟：先画时间轴标出“履约完成期”与“收付现金期”，再列 2024 vs 2025 双行对比表，最后用“两年累计净利润相等”一秒验算。',

  phases: [
    { id: 'p1', label: 'Fresh Colors 对比精讲 (P2)', startSlideIdx: 0, endSlideIdx: 0 }
  ],

  slides: [
    {
      page: 2,
      title: 'Fresh Colors 跨年例题：Accrual vs. Cash 对比精讲',
      action: '用蓝红框分别锚定“服务完成年份(2024)”与“收付现金年份(2024付/2025收)”，按年份逐行算出 Accrual 与 Cash 两套利润表',
      explainHtml: `
        <p>本页是 <span class="en-term">Accrual vs. Cash Basis</span> 的核心母题。读题时请紧盯课件原图上的<strong>两个蓝框</strong>与<strong>一个红框</strong>：</p>
        <ul>
          <li><strong>蓝框 1（<span class="en-term">Service performed</span>）</strong>：<code>paints a large building in 2024</code> —— 2024 年刷完大楼，意味着<strong>履约义务（<span class="en-term">performance obligation</span>）在 2024 年已满足</strong>，依据收入确认原则，$80,000 收入必须记在 <strong>2024 年</strong>。</li>
          <li><strong>蓝框 2（<span class="en-term">Billed amount</span>）</strong>：<code>$80,000 in 2024</code> —— 确定了合同交易对价金额为 $80,000。<strong>注意</strong>：开票（billing）只是向客户请款并登记应收账款，<strong>真正决定收入归属年份的是“Service performed（服务完成）”而不是“开票日”</strong>！</li>
          <li><strong>红框 + 红字批注（Expense Recognition）</strong>：<code>total expenses (salaries and paint costs) of $50,000</code>，红字注明 <em>“Related expenses recognized in the same period as revenues.”</em> —— 人工与油漆费是为了赚取 2024 年刷楼收入而耗用的资源，遵循<strong>费用配比原则（Matching）</strong>，在 <strong>2024 年</strong>确认为费用（本例中恰好也在 2024 年付现）。</li>
        </ul>
        <p><strong>逐行拆解 2024 vs 2025 对比表：</strong></p>
        <ul>
          <li><strong>Accrual basis（权责发生制）</strong>：
            <br>· <strong>2024</strong>：Revenue $80,000 − Expense $50,000 = <strong>Net income $30,000</strong>（2024 年末资产负债表挂账 <code>Accounts Receivable $80,000</code>）。
            <br>· <strong>2025</strong>：Revenue $0 − Expense $0 = <strong>Net income $0</strong>（2025 年收到 $80,000 现金仅冲减应收账款 <code>Dr. Cash / Cr. AR</code>，不产生新收入）。</li>
          <li><strong>Cash basis（收付实现制）</strong>：
            <br>· <strong>2024</strong>：未收到现金 → Revenue $0；已支付油漆与工资 → Expense $50,000 → <strong>Net loss $(50,000)</strong>。
            <br>· <strong>2025</strong>：收到客户回款 → Revenue $80,000；未付新费用 → Expense $0 → <strong>Net income $80,000</strong>。</li>
        </ul>
        <div class="callout tip">
          <strong>跨期时间差本质（两年合计守恒定律）</strong>：把 2024 与 2025 加总，Accrual 两年总净利 = <code>$30,000 + $0 = $30,000</code>；Cash 两年总净利 = <code>$(50,000) + $80,000 = $30,000</code>！可见收付实现制并未改变业务真实赚到的总额，却<strong>严重扭曲了单期业绩</strong>（把 2024 年的盈利错移到 2025 年，令 2024 年账面虚现巨亏）。
        </div>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr>
                <th>Accounting Basis</th>
                <th>Line Item</th>
                <th class="num">2024</th>
                <th class="num">2025</th>
                <th class="num">2-Year Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowspan="3"><strong>Accrual Basis</strong><br><small>权责发生制 (GAAP/IFRS)</small></td>
                <td>Revenue</td>
                <td class="num">$80,000</td>
                <td class="num">$0</td>
                <td class="num">$80,000</td>
              </tr>
              <tr>
                <td>Expense</td>
                <td class="num">50,000</td>
                <td class="num">0</td>
                <td class="num">50,000</td>
              </tr>
              <tr class="total">
                <td>Net income</td>
                <td class="num">$30,000</td>
                <td class="num">$0</td>
                <td class="num">$30,000</td>
              </tr>
              <tr>
                <td rowspan="3"><strong>Cash Basis</strong><br><small>收付实现制 (禁止用于报表)</small></td>
                <td>Revenue</td>
                <td class="num">$0</td>
                <td class="num">$80,000</td>
                <td class="num">$80,000</td>
              </tr>
              <tr>
                <td>Expense</td>
                <td class="num">50,000</td>
                <td class="num">0</td>
                <td class="num">50,000</td>
              </tr>
              <tr class="total">
                <td>Net income (loss)</td>
                <td class="num">$(50,000)</td>
                <td class="num">$80,000</td>
                <td class="num">$30,000</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Net Income = Revenue − Expense  |  2-Year Total Check: Accrual ($30,000) = Cash ($30,000)',
      trap: '易错：1) Cash basis 下 2024 年净亏损 $(50,000) 忘记加括号或负号；2) 误把“2024 开票 (billed)”当成确认收入的原因，忽略“服务完成 (service performed)”；3) 漏写 2025 年 $0 行导致双年对比不完整。'
    }
  ],

  deepDive: {
    essenceHtml: `
      <h3>一、权责发生制的双支柱：收入确认与费用配比</h3>
      <ul>
        <li><strong>支柱 1 · 收入确认原则（<span class="en-term">Revenue Recognition Principle</span>）</strong>：企业必须在<strong>履约义务完成（<span class="en-term">performance obligation is satisfied</span>）</strong>的会计期间确认收入——即商品交付客户或服务实际提供之时，不管现金何时收到、订单何时签订或发票何时开具。
          <br><em>五步法速记（Five-Step Process）</em>：① Identify contract → ② Identify separate performance obligations → ③ Determine transaction price → ④ Allocate transaction price → ⑤ Recognize revenue when each obligation is satisfied。
          <br><em>课堂 5 例秒判</em>：5 月收 6 月广告费 → <strong>6 月</strong>确认；6/29 下单、7/3 送达猫粮 → <strong>7/3</strong> 确认；5/1 买 7/16 机票 → <strong>7/16</strong> 确认；3/1 接单、3/18 交货 → <strong>3/18</strong> 确认；6/1 售出 1 年订阅 → <strong>按月分摊 1/12 确认</strong>。
        </li>
        <li><strong>支柱 2 · 费用确认 / 配比原则（<span class="en-term">Expense Recognition / Matching Principle</span>）</strong>：核心口诀 <strong>“Let the expenses follow the revenues.”</strong> —— 在资源被消耗或义务产生、且为创造当期收入做出贡献的同一会计期间确认费用，不管现金何时支付。</li>
      </ul>

      <h3>二、为何 IFRS 与 U.S. GAAP 强制要求 Accrual Basis？</h3>
      <div class="callout warn">
        <strong>准则对比结论</strong>：<span class="en-term">Accrual-basis accounting</span> 是 IFRS 与 U.S. GAAP 编制通用财务报表（general-purpose financial statements）的<strong>唯一合法基础</strong>；<span class="en-term">Cash-basis accounting</span> <strong>不被允许</strong>。原因是收付实现制只记录现金流，既无法把创造收入的努力（费用）与成果（收入）配比在同一期间，又会遗漏应收账款、应付账款、预收与预付等关键资产负债信息，导致各期盈利与财务状况失真（正如 Fresh Colors 在 2024 年实际盈利 $30,000 却被现金制报成亏损 $(50,000)）。
      </div>

      <h3>三、四大期末调整（Deferrals &amp; Accruals）与漏调影响速查表（W03 核心）</h3>
      <p>虽然 W13 考纲明确期末<strong>不考手写调整分录</strong>，但理解“现金在前 vs 确认在前”及<strong>漏做期末调整对利润表和资产负债表的偏差方向</strong>，是概念判断题与衔接现金流量表（W6）的根基。记住调整分录铁律：<strong>永远不涉及 Cash；每笔必定涉及 1 个利润表科目 + 1 个资产负债表科目</strong>。</p>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr>
              <th>大类与本质</th>
              <th>具体类型与常见例子</th>
              <th>若漏调：资产 / 负债偏差</th>
              <th>若漏调：收入 / 费用偏差</th>
              <th>若漏调：Net Income 偏差</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowspan="2"><strong>Deferrals（递延项）</strong><br>现金在前<br>确认在后</td>
              <td><strong>Prepaid Expenses（预付费用）</strong><br>预付房租/保险、Supplies 耗用、固定资产折旧</td>
              <td><strong>Assets Overstated</strong><br>（资产高估：未扣减已耗部分）</td>
              <td><strong>Expenses Understated</strong><br>（费用低估）</td>
              <td><strong>Overstated（净利润虚高）</strong></td>
            </tr>
            <tr>
              <td><strong>Unearned Revenues（预收收入）</strong><br>预收服务定金、礼品卡/礼券</td>
              <td><strong>Liabilities Overstated</strong><br>（负债高估：履约后未转销）</td>
              <td><strong>Revenues Understated</strong><br>（收入低估）</td>
              <td><strong>Understated（净利润偏低）</strong></td>
            </tr>
            <tr>
              <td rowspan="2"><strong>Accruals（应计项）</strong><br>确认在前<br>现金在后</td>
              <td><strong>Accrued Revenues（应计收入）</strong><br>已提供服务但期末尚未开票/收款</td>
              <td><strong>Assets Understated</strong><br>（资产低估：漏记 A/R）</td>
              <td><strong>Revenues Understated</strong><br>（收入低估）</td>
              <td><strong>Understated（净利润偏低）</strong></td>
            </tr>
            <tr>
              <td><strong>Accrued Expenses（应计费用）</strong><br>期末欠付工资、应计利息（Face×Rate×Time）、未付水电费</td>
              <td><strong>Liabilities Understated</strong><br>（负债低估：漏记 Payable）</td>
              <td><strong>Expenses Understated</strong><br>（费用低估）</td>
              <td><strong>Overstated（净利润虚高）</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <strong>秒杀记忆规律</strong>：① 漏调前，四大类对应的<strong>收入或费用永远是 Understated（低估）</strong>；② <strong>递延项（Deferrals）</strong>因先入账了资产或负债但期末没核销，故资产/负债<strong>Overstated（高估）</strong>；<strong>应计项（Accruals）</strong>因完全没入账，故资产/负债<strong>Understated（低估）</strong>！
      </div>
    `,
    templateHtml: `
      <h3>考场答题模板：两步列示法 + 三段式英文论述</h3>
      <div class="formula-box">
        <strong>Step 1：画时间轴锁定三时点</strong><br>
        ① 服务/交货完成期（→ 决定 Accrual Revenue）<br>
        ② 资源耗用/收入贡献期（→ 决定 Accrual Expense）<br>
        ③ 现金实际流入与流出期（→ 决定 Cash Revenue &amp; Cash Expense）
      </div>
      <div class="t-account-grid">
        <div class="t-account">
          <div class="t-title">Accounts Receivable (Fresh Colors 2024–2025)</div>
          <div class="t-cols">
            <div class="t-dr">
              <p><strong>Dr. (+)</strong></p>
              <p>2024 履约确认收入：$80,000</p>
            </div>
            <div class="t-cr">
              <p><strong>Cr. (−)</strong></p>
              <p>2025 收到客户回款：$80,000</p>
            </div>
          </div>
          <div class="t-foot">2024 末借方余额 $80,000；2025 收现只消账，不影响 2025 利润表</div>
        </div>
        <div class="t-account">
          <div class="t-title">Unearned Service Revenue (预收款变形)</div>
          <div class="t-cols">
            <div class="t-dr">
              <p><strong>Dr. (−)</strong></p>
              <p>2025 履约转入收入：$80,000</p>
            </div>
            <div class="t-cr">
              <p><strong>Cr. (+)</strong></p>
              <p>2024 预先收现记负债：$80,000</p>
            </div>
          </div>
          <div class="t-foot">2024 末贷方余额 $80,000（负债）；2025 干完活才确认收入</div>
        </div>
      </div>
      <div class="callout en">
        <strong>英文理论题 3 句万能框架</strong>：① Give a clear conclusion first（直接下判断）→ ② Cite the accounting principle（引述 Revenue / Expense Recognition Principle 原话）→ ③ Tie back to case numbers（点明案例具体金额或期间差异）。
      </div>
    `,
    theoryQA: [
      {
        q: 'Explain why accrual-basis accounting is required for general-purpose financial statements under IFRS and U.S. GAAP rather than cash-basis accounting.',
        qZh: '解释为何 IFRS 与 U.S. GAAP 强制要求通用财务报表采用权责发生制，而不允许使用收付实现制。',
        answerEn: 'IFRS and U.S. GAAP require accrual-basis accounting because it records transactions in the periods in which the underlying economic events occur—recognizing revenue when performance obligations are satisfied and matching related expenses in the same period—regardless of when cash is received or paid. In contrast, cash-basis accounting only recognizes revenue upon cash receipt and expenses upon cash payment, which often fails to match efforts with accomplishments and omits receivables and payables. As a result, cash-basis financial statements can seriously distort periodic economic performance and financial position (for instance, reporting a net loss in a period when profitable work was actually completed).',
        keyPointsZh: '得分点：① 权责制按经济实质（履约+配比）而非现金时间记账；② 收付制只看现金流、破坏配比并遗漏应收/应付；③ 收付制扭曲单期经营业绩与财务状况，故被 GAAP/IFRS 禁止。'
      },
      {
        q: 'In the Fresh Colors example, why are both the $80,000 revenue and the $50,000 expenses recognized in 2024 under accrual-basis accounting even though payment is received in 2025?',
        qZh: '在 Fresh Colors 例题中，为何权责发生制下 $80,000 收入和 $50,000 费用都在 2024 年确认（尽管 2025 年才收到货款）？',
        answerEn: 'Under the revenue recognition principle, revenue must be recognized in the accounting period in which the performance obligation is satisfied. Because Fresh Colors completed painting the building in 2024, the $80,000 revenue was earned in 2024 and is recorded alongside an $80,000 Accounts Receivable; collecting cash in 2025 merely converts the receivable into cash. Under the expense recognition (matching) principle ("let the expenses follow the revenues"), the $50,000 in salaries and paint costs were incurred to generate the 2024 painting revenue, so they must also be recognized in 2024, yielding $30,000 of net income in 2024 and $0 in 2025.',
        keyPointsZh: '得分点：① 2024 刷完大楼即满足 performance obligation，故确认 $80,000 收入及应收账款；② 2025 收现只是资产转换，不重复确认收入；③ 依据 Expense Recognition (Matching) Principle（费用跟随收入），$50,000 成本配比在 2024 年。'
      },
      {
        q: 'A store manager proposes boosting year-end revenue and net income by selling $50 gift cards for $45 in December. Why will this plan fail under GAAP? (W03 Homework Q15)',
        qZh: '【期末高频延伸】某经理提议 12 月以 $45 甩卖面值 $50 的礼品卡来冲高年末收入与净利润，为何在 GAAP 下该计划行不通？',
        answerEn: 'This plan fails for two reasons. First, under accrual accounting and the revenue recognition principle, cash received from selling a gift card must be recorded as Unearned Sales Revenue (a liability), not Sales Revenue, because the store has not yet satisfied its performance obligation; revenue cannot be recognized in December unless customers actually redeem the cards (or they expire) before year-end. Second, even when redeemed, selling a $50 card for $45 cuts normal gross profit by $5 per card, hurting net income margins rather than improving normal profitability.',
        keyPointsZh: '得分点：① 售卡收现未履约，只能计入负债 Unearned Sales Revenue，年底前不刷卡就不能确认当年收入；② 每张让利 $5 直接侵蚀正常毛利（gross profit）。'
      }
    ]
  },

  mastery: {
    pitfalls: [
      {
        title: '见钱眼开：收到现金就确认收入，或把收欠款当新收入',
        wrong: '2025 年收到 Fresh Colors 的 $80,000 工程款时，在权责发生制下也把 $80,000 记入 2025 年 Revenue；或收到预付款/礼品卡现金立即贷记 Sales Revenue。',
        right: '权责制只看“履约义务何时满足”。Fresh Colors 2025 年收现分录是 Dr. Cash / Cr. Accounts Receivable，利润表收入为 $0；预收现金在履约前属于负债 Unearned Revenue。',
        why: '混淆了“现金流入（Cash Inflow）”与“收入赚取（Revenue Earned）”。'
      },
      {
        title: '把“开票日 (Billed)”或“接单日”当成收入确认时点',
        wrong: '认为 Fresh Colors 2024 年确认收入的原因是“It bills the customer $80,000 in 2024”。',
        right: '决定因素是第一个蓝框“Service performed（2024 年完成刷楼）”。若服务在 2024 年完成但 2025 年 1 月才开票（Accrued Revenue），2024 年末仍须确认收入；若 2024 年提前开票但未施工，则不能确认收入。',
        why: '只看形式凭证（发票）而忽视实质履约（Performance Obligation Satisfied）。'
      },
      {
        title: '误以为 Cash Basis 可用于中小企业或服务业的正式财务报表',
        wrong: '认为如果客户要求或者公司规模小，就可以按 Cash Basis 出具 GAAP / IFRS 对外报表。',
        right: 'IFRS 与 U.S. GAAP 均明确禁止使用 Cash Basis 编制通用财务报表（general-purpose financial statements）。',
        why: '收付实现制违背配比原则且遗漏应收应付，无法公允反映当期经济业绩。'
      },
      {
        title: '漏做期末调整时，判反 Net Income 的高估/低估方向',
        wrong: '认为漏调 Prepaid Expenses（如保险到期未摊销）或 Accrued Expenses（欠薪未记账）会导致利润被“低估”。',
        right: '漏调费用类调整（Prepaid / Accrued Expenses）都会导致 Expenses Understated（费用少记），从而导致 Net Income Overstated（净利润虚高）！只有漏调收入类（Unearned / Accrued Revenues）才会令净利润偏低。',
        why: 'Profit = Revenue − Expense；减项（Expense）少记，结果（Net Income）必然偏大。'
      },
      {
        title: '算完跨年对比表后不做“两年总利润守恒”核对，或亏损漏写负号',
        wrong: '把 Cash Basis 2024 年净亏损写成 $50,000 而不是 $(50,000)，导致两年合计误算为 $130,000。',
        right: '亏损必须用括号 $(50,000) 或 -$50,000 表示，且应立即验算：Accrual 两年合计 ($30,000 + $0) = Cash 两年合计 (-$50,000 + $80,000) = $30,000。',
        why: '同一笔已完结业务的现金收付终究会与权责发生制对齐，总利润不等即说明某年算错。'
      }
    ],

    variations: [
      {
        scenario: '变形一：2024 年预先收齐客户款 $80,000，但 2025 年才刷楼并支付 $50,000 成本（Unearned Revenue 场景）',
        solutionHtml: `
          <p><strong>判别核心</strong>：现金在前（2024），履约与成本发生都在后（2025）。</p>
          <div class="table-wrap">
            <table class="fin-table">
              <thead><tr><th>Basis</th><th>Line Item</th><th class="num">2024</th><th class="num">2025</th><th class="num">Total</th></tr></thead>
              <tbody>
                <tr><td rowspan="3"><strong>Accrual</strong></td><td>Revenue</td><td class="num">$0 (记负债 Unearned Rev)</td><td class="num">$80,000</td><td class="num">$80,000</td></tr>
                <tr><td>Expense</td><td class="num">0</td><td class="num">50,000</td><td class="num">50,000</td></tr>
                <tr class="subtotal"><td>Net income</td><td class="num">$0</td><td class="num">$30,000</td><td class="num">$30,000</td></tr>
                <tr><td rowspan="3"><strong>Cash</strong></td><td>Revenue (Cash in)</td><td class="num">$80,000</td><td class="num">$0</td><td class="num">$80,000</td></tr>
                <tr><td>Expense (Cash out)</td><td class="num">0</td><td class="num">50,000</td><td class="num">50,000</td></tr>
                <tr class="subtotal"><td>Net income (loss)</td><td class="num">$80,000</td><td class="num">$(50,000)</td><td class="num">$30,000</td></tr>
              </tbody>
            </table>
          </div>
          <p>2024 年末资产负债表须列报流动负债 <code>Unearned Service Revenue = $80,000</code>；两年总净利依旧同为 <strong>$30,000</strong>。</p>
        `
      },
      {
        scenario: '变形二：跨期按完工比例分摊（2024 完成 60%、2025 完成 40%；合同总价 $80,000 于 2025 收齐；2024 付成本 $30,000，2025 付成本 $20,000）',
        solutionHtml: `
          <p><strong>判别核心</strong>：Accrual 下按各年履约进度分拆收入（60% × $80,000 = $48,000；40% × $80,000 = $32,000）并与各年配比费用匹配。</p>
          <div class="table-wrap">
            <table class="fin-table">
              <thead><tr><th>Basis</th><th>Line Item</th><th class="num">2024</th><th class="num">2025</th><th class="num">Total</th></tr></thead>
              <tbody>
                <tr><td rowspan="3"><strong>Accrual</strong></td><td>Revenue (60% / 40%)</td><td class="num">$48,000</td><td class="num">$32,000</td><td class="num">$80,000</td></tr>
                <tr><td>Expense</td><td class="num">30,000</td><td class="num">20,000</td><td class="num">50,000</td></tr>
                <tr class="subtotal"><td>Net income</td><td class="num">$18,000</td><td class="num">$12,000</td><td class="num">$30,000</td></tr>
                <tr><td rowspan="3"><strong>Cash</strong></td><td>Revenue (Cash in)</td><td class="num">$0</td><td class="num">$80,000</td><td class="num">$80,000</td></tr>
                <tr><td>Expense (Cash out)</td><td class="num">30,000</td><td class="num">20,000</td><td class="num">50,000</td></tr>
                <tr class="subtotal"><td>Net income (loss)</td><td class="num">$(30,000)</td><td class="num">$60,000</td><td class="num">$30,000</td></tr>
              </tbody>
            </table>
          </div>
          <p>2024 年末权责制资产负债表挂账 <code>Accounts Receivable = $48,000</code>；两年总净利依然严格等于 <strong>$30,000</strong>。</p>
        `
      },
      {
        scenario: '变形三：预付跨年费用（如 2024 年 1 月 1 日一次付清两年房租 $24,000，每年摊销 $12,000）',
        solutionHtml: `
          <p><strong>判别核心</strong>：付现发生在 2024 年（Cash basis 2024 年一次性计入 $24,000 费用、2025 年 $0），但房租利益跨越 2024 和 2025 两年，故 Accrual basis 每年各确认 <strong>$12,000 Rent Expense</strong>，2024 年末资产负债表保留流动资产 <code>Prepaid Rent = $12,000</code>。</p>
        `
      }
    ],

    workedSolutionTitle: 'Fresh Colors 完整双表答案（开启顶部「遮住数字自测」可逐格点击揭晓）',
    workedSolutionHtml: `
      <p><strong>题意回顾</strong>：Fresh Colors 在 2024 年完成粉刷大楼工程，发生并支付工资及油漆费 $50,000；2024 年向客户开票 $80,000；2025 年收到该笔 $80,000 货款。</p>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th>Basis</th>
              <th>Item</th>
              <th class="num">2024</th>
              <th class="num">2025</th>
              <th class="num">2-Year Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowspan="3"><strong>Accrual Basis</strong></td>
              <td>Revenue (Service performed in 2024)</td>
              <td class="num"><span class="num-mask">$80,000</span></td>
              <td class="num"><span class="num-mask">$0</span></td>
              <td class="num"><span class="num-mask">$80,000</span></td>
            </tr>
            <tr>
              <td>Expense (Matched with 2024 revenue)</td>
              <td class="num"><span class="num-mask">50,000</span></td>
              <td class="num"><span class="num-mask">0</span></td>
              <td class="num"><span class="num-mask">50,000</span></td>
            </tr>
            <tr class="total">
              <td>Net income</td>
              <td class="num"><span class="num-mask">$30,000</span></td>
              <td class="num"><span class="num-mask">$0</span></td>
              <td class="num"><span class="num-mask">$30,000</span></td>
            </tr>
            <tr>
              <td rowspan="3"><strong>Cash Basis</strong></td>
              <td>Revenue (Cash received in 2025)</td>
              <td class="num"><span class="num-mask">$0</span></td>
              <td class="num"><span class="num-mask">$80,000</span></td>
              <td class="num"><span class="num-mask">$80,000</span></td>
            </tr>
            <tr>
              <td>Expense (Cash paid in 2024)</td>
              <td class="num"><span class="num-mask">50,000</span></td>
              <td class="num"><span class="num-mask">0</span></td>
              <td class="num"><span class="num-mask">50,000</span></td>
            </tr>
            <tr class="total">
              <td>Net income (loss)</td>
              <td class="num"><span class="num-mask">$(50,000)</span></td>
              <td class="num"><span class="num-mask">$80,000</span></td>
              <td class="num"><span class="num-mask">$30,000</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <strong>资产负债表年末挂账核对（Accrual Basis）</strong>：2024 年 12 月 31 日挂账 <code>Accounts Receivable = <span class="num-mask">$80,000</span></code>；2025 年收到现金后 <code>Accounts Receivable = <span class="num-mask">$0</span></code>。
      </div>
    `
  },

  lab: {
    title: '权责 vs 收付跨期模拟器',
    desc: '选择预设业务模式（先干活后收钱 / 预收款跨年服务 / 先付两年房租跨期摊销 / 跨期完工分摊）或手动修改金额与年份，实时对比 Accrual vs Cash 两年利润表差异与资产负债表挂账科目。',
    render: function(mountEl) {
      var PRESETS = {
        fresh: {
          label: '1. 课件母题：先干活后收钱',
          revTotal: 80000,
          revEarnPattern: '100-0',
          cashInPattern: '0-100',
          expTotal: 50000,
          expIncurPattern: 'follow-rev',
          cashOutPattern: '100-0',
          note: '对应课件 P2 Fresh Colors：2024 完成刷楼并付现 $50,000，2025 才收款 $80,000。2024 末产生应收账款 $80,000。'
        },
        unearned: {
          label: '2. 预收款跨年服务',
          revTotal: 80000,
          revEarnPattern: '0-100',
          cashInPattern: '100-0',
          expTotal: 50000,
          expIncurPattern: 'follow-rev',
          cashOutPattern: '0-100',
          note: '2024 年先收齐 $80,000（记入负债 Unearned Revenue），2025 年才履行服务并付成本 $50,000。'
        },
        prepaid: {
          label: '3. 先付两年房租跨期摊销',
          revTotal: 120000,
          revEarnPattern: '50-50',
          cashInPattern: '50-50',
          expTotal: 24000,
          expIncurPattern: '50-50',
          cashOutPattern: '100-0',
          note: '2024 年初一次支付两年房租 $24,000（每年摊销 $12,000），两年各赚并收现营业收入 $60,000。2024 末资产负债表保留 Prepaid Expense $12,000。'
        },
        progress: {
          label: '4. 跨期按进度分摊 (60%/40%)',
          revTotal: 80000,
          revEarnPattern: '60-40',
          cashInPattern: '0-100',
          expTotal: 50000,
          expIncurPattern: 'follow-rev',
          cashOutPattern: 'follow-incur',
          note: '2024 完工 60% 并付 60% 成本（$30,000），2025 完工 40% 并付剩余成本（$20,000）且 2025 一次性收齐 $80,000。'
        }
      };

      var state = Object.assign({ activePreset: 'fresh' }, PRESETS.fresh);

      function fmtMoney(n) {
        var r = Math.round(n);
        if (r < 0) return '$(' + Math.abs(r).toLocaleString('en-US') + ')';
        return '$' + r.toLocaleString('en-US');
      }

      function splitByPattern(total, pattern, fallbackPair) {
        if (pattern === '100-0') return [total, 0];
        if (pattern === '0-100') return [0, total];
        if (pattern === '60-40') {
          var a = Math.round(total * 0.6);
          return [a, total - a];
        }
        if (pattern === '50-50') {
          var h = Math.round(total * 0.5);
          return [h, total - h];
        }
        if (fallbackPair) {
          var sum = fallbackPair[0] + fallbackPair[1];
          if (sum === 0) return [total, 0];
          var p0 = Math.round(total * (fallbackPair[0] / sum));
          return [p0, total - p0];
        }
        return [total, 0];
      }

      mountEl.innerHTML =
        '<div class="lab-pills" data-role="pills"></div>' +
        '<div class="lab-controls">' +
          '<div class="lab-field"><label>合同总收入 ($)</label><input type="number" data-k="revTotal" min="0" max="5000000" step="1000"></div>' +
          '<div class="lab-field"><label>服务完成 / 履约年份</label>' +
            '<select data-k="revEarnPattern">' +
              '<option value="100-0">100% 在 2024 完成</option>' +
              '<option value="0-100">100% 在 2025 完成</option>' +
              '<option value="60-40">2024 完成 60% / 2025 完成 40%</option>' +
              '<option value="50-50">2024 与 2025 各 50%</option>' +
            '</select>' +
          '</div>' +
          '<div class="lab-field"><label>收到客户现金年份</label>' +
            '<select data-k="cashInPattern">' +
              '<option value="0-100">100% 在 2025 收现</option>' +
              '<option value="100-0">100% 在 2024 收现</option>' +
              '<option value="50-50">2024 与 2025 各收 50%</option>' +
              '<option value="60-40">2024 收 60% / 2025 收 40%</option>' +
            '</select>' +
          '</div>' +
          '<div class="lab-field"><label>相关总费用 ($)</label><input type="number" data-k="expTotal" min="0" max="5000000" step="1000"></div>' +
          '<div class="lab-field"><label>费用权责发生期（配比）</label>' +
            '<select data-k="expIncurPattern">' +
              '<option value="follow-rev">跟随收入履约比例同期配比</option>' +
              '<option value="100-0">100% 属于 2024</option>' +
              '<option value="0-100">100% 属于 2025</option>' +
              '<option value="50-50">两年各摊销 50% (如两年预付)</option>' +
            '</select>' +
          '</div>' +
          '<div class="lab-field"><label>费用实际付现年份</label>' +
            '<select data-k="cashOutPattern">' +
              '<option value="100-0">100% 在 2024 付现</option>' +
              '<option value="0-100">100% 在 2025 付现</option>' +
              '<option value="50-50">两年各付 50%</option>' +
              '<option value="follow-incur">与权责发生期同步付现</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
        '<div class="lab-kpi-grid" data-role="kpis"></div>' +
        '<div class="lab-out" data-role="out"></div>';

      var pillsEl = mountEl.querySelector('[data-role="pills"]');
      var kpisEl = mountEl.querySelector('[data-role="kpis"]');
      var outEl = mountEl.querySelector('[data-role="out"]');

      function renderPills() {
        pillsEl.innerHTML = Object.keys(PRESETS).map(function(key) {
          var cls = state.activePreset === key ? 'lab-pill active' : 'lab-pill';
          return '<button type="button" class="' + cls + '" data-preset="' + key + '">' + PRESETS[key].label + '</button>';
        }).join('');
      }

      function syncInputs() {
        ['revTotal', 'revEarnPattern', 'cashInPattern', 'expTotal', 'expIncurPattern', 'cashOutPattern'].forEach(function(k) {
          var el = mountEl.querySelector('[data-k="' + k + '"]');
          if (el) el.value = String(state[k]);
        });
      }

      function renderOutput() {
        var revTotal = Math.max(0, Number(state.revTotal) || 0);
        var expTotal = Math.max(0, Number(state.expTotal) || 0);

        var accRev = splitByPattern(revTotal, state.revEarnPattern);
        var cashRev = splitByPattern(revTotal, state.cashInPattern);
        var accExp = splitByPattern(expTotal, state.expIncurPattern, accRev);
        var cashExp = splitByPattern(expTotal, state.cashOutPattern, accExp);

        var accNI24 = accRev[0] - accExp[0];
        var accNI25 = accRev[1] - accExp[1];
        var accNITot = accNI24 + accNI25;

        var cashNI24 = cashRev[0] - cashExp[0];
        var cashNI25 = cashRev[1] - cashExp[1];
        var cashNITot = cashNI24 + cashNI25;

        // Balance sheet accounts under Accrual Basis at end of 2024 and end of 2025
        var revCumDiff24 = accRev[0] - cashRev[0];
        var revCumDiff25 = (accRev[0] + accRev[1]) - (cashRev[0] + cashRev[1]);
        var ar24 = revCumDiff24 > 0 ? revCumDiff24 : 0;
        var un24 = revCumDiff24 < 0 ? -revCumDiff24 : 0;
        var ar25 = revCumDiff25 > 0 ? revCumDiff25 : 0;
        var un25 = revCumDiff25 < 0 ? -revCumDiff25 : 0;

        var expCumDiff24 = cashExp[0] - accExp[0];
        var expCumDiff25 = (cashExp[0] + cashExp[1]) - (accExp[0] + accExp[1]);
        var pp24 = expCumDiff24 > 0 ? expCumDiff24 : 0;
        var ap24 = expCumDiff24 < 0 ? -expCumDiff24 : 0;
        var pp25 = expCumDiff25 > 0 ? expCumDiff25 : 0;
        var ap25 = expCumDiff25 < 0 ? -expCumDiff25 : 0;

        var bsTags24 = [];
        if (ar24 > 0) bsTags24.push('Accounts Receivable ' + fmtMoney(ar24));
        if (un24 > 0) bsTags24.push('Unearned Revenue ' + fmtMoney(un24));
        if (pp24 > 0) bsTags24.push('Prepaid Expense ' + fmtMoney(pp24));
        if (ap24 > 0) bsTags24.push('Accrued Payable ' + fmtMoney(ap24));
        var bsSummary24 = bsTags24.length ? bsTags24.join(' + ') : '无跨期挂账 ($0)';

        kpisEl.innerHTML =
          '<div class="lab-kpi">' +
            '<div class="kpi-label">Accrual 2024 净利润</div>' +
            '<div class="kpi-val">' + fmtMoney(accNI24) + '</div>' +
            '<div class="kpi-sub">Rev ' + fmtMoney(accRev[0]) + ' − Exp ' + fmtMoney(accExp[0]) + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">Cash 2024 净利润</div>' +
            '<div class="kpi-val">' + fmtMoney(cashNI24) + '</div>' +
            '<div class="kpi-sub">In ' + fmtMoney(cashRev[0]) + ' − Out ' + fmtMoney(cashExp[0]) + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">2024 末核心挂账科目</div>' +
            '<div class="kpi-val" style="font-size:15px">' + bsSummary24 + '</div>' +
            '<div class="kpi-sub">反映权责制 vs 现金流的时点差</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">两年总利润守恒校验</div>' +
            '<div class="kpi-val">' + fmtMoney(accNITot) + ' vs ' + fmtMoney(cashNITot) + '</div>' +
            '<div class="kpi-sub">' + (accNITot === cashNITot ? 'Accrual = Cash，守恒 ✓' : '存在未结清余额') + '</div>' +
          '</div>';

        var presetNote = state.activePreset && PRESETS[state.activePreset] ? PRESETS[state.activePreset].note : '已进入自定义调节模式，可随时对比两年利润与年末资产负债表挂账。';

        outEl.innerHTML =
          '<div class="callout tip" style="margin-top:0">' + presetNote + '</div>' +
          '<div class="table-wrap">' +
            '<table class="fin-table">' +
              '<thead><tr><th>Accounting Basis</th><th>Line Item</th><th class="num">2024</th><th class="num">2025</th><th class="num">2-Year Total</th></tr></thead>' +
              '<tbody>' +
                '<tr><td rowspan="3"><strong>Accrual Basis</strong></td><td>Revenue</td><td class="num">' + fmtMoney(accRev[0]) + '</td><td class="num">' + fmtMoney(accRev[1]) + '</td><td class="num">' + fmtMoney(accRev[0] + accRev[1]) + '</td></tr>' +
                '<tr><td>Expense</td><td class="num">' + fmtMoney(accExp[0]) + '</td><td class="num">' + fmtMoney(accExp[1]) + '</td><td class="num">' + fmtMoney(accExp[0] + accExp[1]) + '</td></tr>' +
                '<tr class="total"><td>Net income (loss)</td><td class="num">' + fmtMoney(accNI24) + '</td><td class="num">' + fmtMoney(accNI25) + '</td><td class="num">' + fmtMoney(accNITot) + '</td></tr>' +
                '<tr><td rowspan="3"><strong>Cash Basis</strong></td><td>Revenue (Cash In)</td><td class="num">' + fmtMoney(cashRev[0]) + '</td><td class="num">' + fmtMoney(cashRev[1]) + '</td><td class="num">' + fmtMoney(cashRev[0] + cashRev[1]) + '</td></tr>' +
                '<tr><td>Expense (Cash Out)</td><td class="num">' + fmtMoney(cashExp[0]) + '</td><td class="num">' + fmtMoney(cashExp[1]) + '</td><td class="num">' + fmtMoney(cashExp[0] + cashExp[1]) + '</td></tr>' +
                '<tr class="total"><td>Net income (loss)</td><td class="num">' + fmtMoney(cashNI24) + '</td><td class="num">' + fmtMoney(cashNI25) + '</td><td class="num">' + fmtMoney(cashNITot) + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table class="cmp-table">' +
              '<thead><tr><th>权责制资产负债表年末挂账科目</th><th>性质</th><th class="num">2024-12-31</th><th class="num">2025-12-31</th><th>会计含义</th></tr></thead>' +
              '<tbody>' +
                '<tr><td>Accounts Receivable (应收账款)</td><td>资产 Asset</td><td class="num">' + fmtMoney(ar24) + '</td><td class="num">' + fmtMoney(ar25) + '</td><td>已履约确认收入但尚未收到现金</td></tr>' +
                '<tr><td>Unearned Revenue (预收收入)</td><td>负债 Liability</td><td class="num">' + fmtMoney(un24) + '</td><td class="num">' + fmtMoney(un25) + '</td><td>已提前收到现金但尚未履行义务</td></tr>' +
                '<tr><td>Prepaid Expense (预付费用)</td><td>资产 Asset</td><td class="num">' + fmtMoney(pp24) + '</td><td class="num">' + fmtMoney(pp25) + '</td><td>已提前支付现金但尚未到期耗用</td></tr>' +
                '<tr><td>Accrued Payable (应计未付费用)</td><td>负债 Liability</td><td class="num">' + fmtMoney(ap24) + '</td><td class="num">' + fmtMoney(ap25) + '</td><td>已发生耗用确认费用但尚未付现</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>';
      }

      pillsEl.addEventListener('click', function(e) {
        var btn = e.target.closest('[data-preset]');
        if (!btn) return;
        var key = btn.getAttribute('data-preset');
        if (!PRESETS[key]) return;
        state = Object.assign({ activePreset: key }, PRESETS[key]);
        renderPills();
        syncInputs();
        renderOutput();
      });

      mountEl.addEventListener('input', handleControlChange);
      mountEl.addEventListener('change', handleControlChange);

      function handleControlChange(e) {
        var k = e.target.getAttribute('data-k');
        if (!k) return;
        state.activePreset = '';
        state[k] = e.target.type === 'number' ? Number(e.target.value) : e.target.value;
        renderPills();
        renderOutput();
      }

      renderPills();
      syncInputs();
      renderOutput();
    }
  }
};


/* ============================================================================
 * 题型 2：三种折旧方法 (Three Depreciation Methods: SL, DDB, Units-of-Activity)
 * 对照课件：assets/key-slides/s-04.jpg ～ s-10.jpg（课件 9.2 Bill's Pizzas）
 * 参考背景：W05-slides, W05-tut-sol (E9.5/E9.7/E9.8), W05-hw-sol (E9.6), W13 p.6
 * ============================================================================ */
window.AF5108_TOPICS.t2 = {
  id: 't2',
  num: 2,
  name: '三种折旧方法',
  nameEn: 'Depreciation Methods (SL, DDB & Units-of-Activity)',
  sourceLabel: '课件 9.2 · W05 / W13 考纲必考',
  examWeight: '5★ 核心必考（计算表 + 年中购入 + 概念问答）',
  oneLiner: '三种方法全寿命折旧总额完全相等（皆为 Cost − Salvage Value），差别仅在于各年时间分布；SL/DDB 年中购入乘 m/12，DDB 首年不减残值且末年倒挤至残值，UoA 绝不按月折算。',
  examTimeTip: '考场建议 15 分钟：先抓出 Cost、Salvage、Life、Total Activity 和购买日期；DDB 先看第一年是否整年，最后一年必用“期初 BV − 残值”收尾；UoA 直接用实际工作量 × 单位折旧率。',

  phases: [
    { id: 'sl',  label: '1. 直线法 SL (P4–P5)',         startSlideIdx: 0, endSlideIdx: 1 },
    { id: 'ddb', label: '2. 双倍余额递减 DDB (P6–P7)',   startSlideIdx: 2, endSlideIdx: 3 },
    { id: 'uoa', label: '3. 工作量法 UoA (P8–P9)',       startSlideIdx: 4, endSlideIdx: 5 },
    { id: 'cmp', label: '4. 三法汇总对比 (P10)',         startSlideIdx: 6, endSlideIdx: 6 }
  ],

  slides: [
    {
      page: 4,
      title: '直线法公式推导：Depreciable Cost ÷ Useful Life',
      action: '先用 Cost $13,000 减去 Salvage Value $1,000 算出 Depreciable Cost $12,000，再除以 5 年得每年折旧 $2,400',
      explainHtml: `
        <p><strong>Bill’s Pizzas 基础资料（购入日：January 1, 2025）</strong>：</p>
        <ul>
          <li>初始成本 <span class="en-term">Cost</span> = <strong>$13,000</strong></li>
          <li>预计残值 <span class="en-term">Expected salvage value</span> = <strong>$1,000</strong></li>
          <li>预计使用年限 <span class="en-term">Useful life (in years)</span> = <strong>5 年</strong></li>
          <li>预计总里程 <span class="en-term">Useful life (in miles)</span> = <strong>100,000 英里</strong>（在直线法下为干扰信息，暂不使用）</li>
        </ul>
        <p><strong>看懂课件红色折线箭头</strong>：直线法分两步走——</p>
        <ol>
          <li><strong>Step 1 计算应计折旧总额（<span class="en-term">Depreciable Cost</span>）</strong>：<code>$13,000 − $1,000 = $12,000</code>（代表这辆卡车在 5 年里真正会被消耗掉的价值）。</li>
          <li><strong>Step 2 除以使用年限</strong>：红箭头把 <code>$12,000</code> 引到下方公式，<code>$12,000 ÷ 5 years = $2,400 / 年</code>（红字标示）。</li>
        </ol>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead><tr><th>Step</th><th>Formula</th><th class="num">Amount</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>Cost ($13,000) − Salvage Value ($1,000) = Depreciable Cost</td><td class="num">$12,000</td></tr>
              <tr class="total"><td>2</td><td>Depreciable Cost ($12,000) ÷ Useful Life (5 years) = Annual Depreciation</td><td class="num">$2,400</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Straight-Line Annual Depreciation = (Cost − Salvage Value) ÷ Useful Life',
      trap: '易错：算直线法时忘记减去残值 $1,000（直接拿 $13,000 ÷ 5 = $2,600），或误把 100,000 miles 混入直线法计算。'
    },
    {
      page: 5,
      title: '直线法完整 5 年折旧表（SL Schedule）',
      action: '每年按 Depreciable Cost $12,000 × 20% = $2,400 计提，核对 2029 年末 Book Value 恰好等于蓝色框 Salvage value $1,000',
      explainHtml: `
        <p>直线法年折旧率 = <code>1 / 5 = 20%</code>，每年乘以固定的 <strong>Depreciable Cost $12,000</strong>（注意不是 $13,000）：</p>
        <ul>
          <li><strong>Annual Expense</strong>：2025–2029 每年均为 <strong>$2,400</strong>，5 年合计双下划线 <strong>$12,000</strong>。</li>
          <li><strong>Accumulated Depreciation（累计折旧）</strong>：逐年累加 $2,400，从 $2,400 增至 <strong>$12,000</strong>。</li>
          <li><strong>End-of-Year Book Value（账面净值）</strong>：等于 <code>Cost $13,000 − Accumulated Depreciation</code>，每年下降 $2,400（$10,600 → $8,200 → $5,800 → $3,400 → <strong>$1,000</strong>）。</li>
          <li><strong>看懂蓝色框与蓝字 <code>Salvage value</code></strong>：2029 年末 Book Value 降至 <strong>$1,000</strong> 后必须<strong>停止计提折旧</strong>，保证账面净值永远不低于预计残值！</li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Computations (Depr. Cost × Rate)</th>
                <th class="num">Annual Expense</th>
                <th class="num">Accumulated Depr.</th>
                <th class="num">End Book Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2025</td><td>$12,000 × 20%</td><td class="num">$2,400</td><td class="num">$2,400</td><td class="num">$10,600</td></tr>
              <tr><td>2026</td><td>12,000 × 20%</td><td class="num">2,400</td><td class="num">4,800</td><td class="num">8,200</td></tr>
              <tr><td>2027</td><td>12,000 × 20%</td><td class="num">2,400</td><td class="num">7,200</td><td class="num">5,800</td></tr>
              <tr><td>2028</td><td>12,000 × 20%</td><td class="num">2,400</td><td class="num">9,600</td><td class="num">3,400</td></tr>
              <tr><td>2029</td><td>12,000 × 20%</td><td class="num">2,400</td><td class="num">12,000</td><td class="num"><strong>1,000</strong> (Salvage)</td></tr>
              <tr class="total"><td>Total</td><td>5 Years</td><td class="num">$12,000</td><td class="num"></td><td class="num"></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Book Value = Original Cost ($13,000) − Accumulated Depreciation  |  SL Rate = 1 / Useful Life = 20%',
      trap: '易错：算 Book Value 时错误用 Depreciable Cost $12,000 减累计折旧（导致末年 BV 变成 $0），正确必须用 Original Cost $13,000 减累计折旧，末年 BV 才等于 Salvage Value $1,000。'
    },
    {
      page: 6,
      title: '双倍余额递减法：DDB 折旧率计算（40%）',
      action: '两步求加速折旧率：先算直线法年折旧率 1/5 = 20%，再乘以 2 得 DDB Rate = 40%',
      explainHtml: `
        <p>在相同题目条件（Jan 1, 2025 购入，Cost $13,000，Salvage $1,000，5 年）下，<strong>双倍余额递减法（<span class="en-term">Double-Declining-Balance, DDB</span>）</strong>是一种加速折旧法（前期费用多、后期费用少）：</p>
        <ul>
          <li><strong>Step 1</strong>：计算直线法折旧率 = <code>1 / Useful Life = 1 / 5 = 20%</code>。</li>
          <li><strong>Step 2</strong>：把直线法折旧率乘以 2（Double）→ <code>Rate = 1/5 × 2 = 40%</code>（课件蓝字下划线重点）。</li>
        </ul>
        <div class="callout warn">
          <strong>先打预防针</strong>：DDB 求出的 40% 接下来将直接乘以每年的 <strong>Beginning Book Value</strong>，在常规年份计算时<strong>完全不使用 Salvage Value $1,000</strong>，直到最后一年才用残值来“兜底/倒挤”！
        </div>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead><tr><th>Step</th><th>Computation</th><th class="num">Rate</th></tr></thead>
            <tbody>
              <tr><td>Step 1</td><td>Straight-line rate = 1 ÷ 5 years</td><td class="num">20%</td></tr>
              <tr class="total"><td>Step 2</td><td>DDB Rate = Straight-line rate × 2 = 1/5 × 2</td><td class="num"><strong>40%</strong></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'DDB Rate = Straight-Line Rate × 2 = (1 ÷ Useful Life) × 2 = 40%',
      trap: '易错：把 DDB Rate 算成 (Cost − Salvage) 的 40%，或者忘记“乘以 2”直接用 20%。'
    },
    {
      page: 7,
      title: '双倍余额递减法折旧表：首年红框与末年倒挤（必考！）',
      action: '首年用原值 $13,000（不减残值）× 40% = $5,200；每年末 Book Value 转下年初；末年 2029 强制倒挤 $1,685 − $1,000 = $685',
      explainHtml: `
        <p>这是全章<strong>含金量最高、最易丢分</strong>的一页，请盯紧课件上的<strong>三处红色标记</strong>：</p>
        <ol>
          <li><strong>2025 首年红色虚线框 <code>$13,000</code></strong>：DDB 第一年计算折旧直接用<strong>原始成本 $13,000（即期初 Book Value）× 40% = $5,200</strong>，<strong>绝对不能先减残值 $1,000</strong>！</li>
          <li><strong>红色斜向箭头（$7,800 → 7,800）</strong>：上一年末的 Book Value 就是下一年初的 Beginning Book Value：
            <br>· 2026：<code>$7,800 × 40% = $3,120</code> → Acc. Depr. $8,320 → BV $4,680
            <br>· 2027：<code>$4,680 × 40% = $1,872</code> → Acc. Depr. $10,192 → BV $2,808
            <br>· 2028：<code>$2,808 × 40% = $1,123.20 ≈ $1,123</code>（四舍五入至整美元）→ Acc. Depr. $11,315 → BV <strong>$1,685</strong>
          </li>
          <li><strong>2029 末年红字 <code>685</code> 与红色批注 <em>“Adjust final-year depreciation so that ending book value = salvage value”</em>（重中之重！）</strong>：
            <br>· 如果第 5 年机械套用公式 <code>$1,685 × 40% = $674</code>，则 2029 末账面净值会剩 <code>$1,685 − $674 = $1,011 ≠ $1,000</code>，五年合计只有 <code>$11,989 ≠ $12,000</code>！
            <br>· 在另一些残值较高的题目里，按公式直乘甚至会让期末净值跌破残值！
            <br>· 因此，<strong>最后一年必须改为倒挤（plug）</strong>：<code>Final-Year Depr. = Beginning BV ($1,685) − Salvage Value ($1,000) = $685</code>！这样 5 年总折旧才严丝合缝等于 <strong>$12,000</strong>，期末 Book Value 恰好停在 <strong>$1,000</strong>！
          </li>
        </ol>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Computations (Beg. BV × Rate)</th>
                <th class="num">Annual Expense</th>
                <th class="num">Accumulated Depr.</th>
                <th class="num">End Book Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2025</td><td><strong>$13,000</strong> (不减残值) × 40%</td><td class="num">$5,200</td><td class="num">$5,200</td><td class="num">$7,800</td></tr>
              <tr><td>2026</td><td>7,800 × 40%</td><td class="num">3,120</td><td class="num">8,320</td><td class="num">4,680</td></tr>
              <tr><td>2027</td><td>4,680 × 40%</td><td class="num">1,872</td><td class="num">10,192</td><td class="num">2,808</td></tr>
              <tr><td>2028</td><td>2,808 × 40% (= 1,123.2)</td><td class="num">1,123</td><td class="num">11,315</td><td class="num">1,685</td></tr>
              <tr class="subtotal"><td>2029</td><td><strong>倒挤：$1,685 − $1,000</strong> (公式 674 弃用)</td><td class="num"><strong>685*</strong></td><td class="num">12,000</td><td class="num"><strong>1,000</strong></td></tr>
              <tr class="total"><td>Total</td><td>5 Years</td><td class="num">$12,000</td><td class="num"></td><td class="num"></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'DDB Annual Depr. = Beginning Book Value × DDB Rate  |  Final Year Plug = Beg. BV − Salvage Value',
      trap: '两大高危失分：① 首年用 $12,000 × 40% = $4,800（错减了残值）；② 2029 年直接填 $1,685 × 40% = $674 而忘记倒挤成 $685，导致累计折旧不等于 $12,000、末期 BV 不等于 $1,000。'
    },
    {
      page: 8,
      title: '工作量法：单位折旧率计算（年中购入不按月折算！）',
      action: '先算每英里折旧率 ($13,000 − $1,000) ÷ 100,000 = $0.12/mile；虽为 April 1 购入，但因按实际里程计提，绝不乘 9/12',
      explainHtml: `
        <p><strong>注意题干日期变化！</strong>P8 题干把购买日特意从 January 1 改成了 <strong>“purchased a delivery truck on April 1, 2025 ... with 15,000 miles driven in 2025”</strong>，并在页面最下方加了一行星号铁律：</p>
        <div class="callout danger">
          <strong>* Depreciation is based on actual activity; no time proration is needed.</strong><br>
          为什么 4 月 1 日买车（当年只持有 9 个月）在工作量法下<strong>不乘 9/12</strong>？因为题干给的 <code>15,000 miles</code> 本身就是“2025 年 4 月 1 日至 12 月 31 日期间实际跑完的里程”，实际使用量已经自然反映了当年持有时长，再乘 9/12 就会造成“双重打折”的错误！
        </div>
        <p><strong>单位成本计算</strong>：<code>Cost per mile = ($13,000 − $1,000) ÷ 100,000 miles = $12,000 ÷ 100,000 = $0.12 / mile</code>（与直线法一样，分子要先减去残值！）。</p>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead><tr><th>Depreciable Cost</th><th class="num">÷ Total Activity</th><th class="num">= Cost per Unit</th></tr></thead>
            <tbody>
              <tr class="total"><td>$13,000 − $1,000 = $12,000</td><td class="num">100,000 miles</td><td class="num"><strong>$0.12 / mile</strong></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Cost per Unit = (Cost − Salvage Value) ÷ Total Estimated Units of Activity  |  No Time Proration!',
      trap: '超级陷阱：看到 April 1, 2025 购入就条件反射给工作量法乘以 9/12（把 15,000 × $0.12 = $1,800 错算成 $1,350）。只有 SL 和 DDB 才需要按月折算！'
    },
    {
      page: 9,
      title: '工作量法折旧表（Units-of-Activity Schedule）',
      action: '用各年实际行驶里程 × $0.12/mile 得各年折旧，5 年累计行驶 100,000 英里、总折旧 $12,000、末期 BV = $1,000',
      explainHtml: `
        <p><strong>Units-of-Activity Method Schedule 逐年核对</strong>（全部直接用当年实际里程 × $0.12）：</p>
        <ul>
          <li><strong>2025</strong>（4/1 购入，无时间折算）：<code>15,000 × $0.12 = $1,800</code> → Acc. Depr. $1,800 → BV $11,200</li>
          <li><strong>2026</strong>：<code>30,000 × $0.12 = $3,600</code> → Acc. Depr. $5,400 → BV $7,600</li>
          <li><strong>2027</strong>：<code>20,000 × $0.12 = $2,400</code> → Acc. Depr. $7,800 → BV $5,200</li>
          <li><strong>2028</strong>：<code>25,000 × $0.12 = $3,000</code> → Acc. Depr. $10,800 → BV $2,200</li>
          <li><strong>2029</strong>：<code>10,000 × $0.12 = $1,200</code> → Acc. Depr. <strong>$12,000</strong> → BV <strong>$1,000</strong>（红字，等于残值）</li>
        </ul>
        <p><strong>安全边界提示</strong>：若某道考题中最后一年实际行驶里程导致累计里程超过 100,000 miles（例如 2029 年跑了 15,000 miles），最后一年最多也只能计提剩余可折旧额度（<code>$2,200 − $1,000 = $1,200</code>），确保累计折旧永远不超过 Depreciable Cost $12,000！</p>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Computations (Miles × Rate)</th>
                <th class="num">Annual Expense</th>
                <th class="num">Accumulated Depr.</th>
                <th class="num">End Book Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2025</td><td>15,000 × $0.12 (no 9/12)</td><td class="num">$1,800</td><td class="num">$1,800</td><td class="num">$11,200</td></tr>
              <tr><td>2026</td><td>30,000 × 0.12</td><td class="num">3,600</td><td class="num">5,400</td><td class="num">7,600</td></tr>
              <tr><td>2027</td><td>20,000 × 0.12</td><td class="num">2,400</td><td class="num">7,800</td><td class="num">5,200</td></tr>
              <tr><td>2028</td><td>25,000 × 0.12</td><td class="num">3,000</td><td class="num">10,800</td><td class="num">2,200</td></tr>
              <tr><td>2029</td><td>10,000 × 0.12</td><td class="num">1,200</td><td class="num">12,000</td><td class="num"><strong>1,000</strong></td></tr>
              <tr class="total"><td>Total</td><td>100,000 miles</td><td class="num">$12,000</td><td class="num"></td><td class="num"></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Annual Depr. = Actual Units Driven × Cost per Unit  (Cap so Ending BV ≥ Salvage Value)',
      trap: '易错：算单位折旧率时忘记减残值（拿 $13,000 ÷ 100,000 = $0.13/mi）；或者累积里程超过 100,000 后仍然继续计提导致 BV 跌破残值。'
    },
    {
      page: 10,
      title: '管理层方法选择：三种折旧方法五年汇总对比',
      action: '横向核对三法各年费用与合计行：5 年总折旧同为 $12,000，“only the timing differs”',
      explainHtml: `
        <p>把三种折旧方法并排放在一起，得出期末简答题<strong>最核心的两句话结论</strong>：</p>
        <ul>
          <li><strong>每年折旧费用不同（Annual depreciation expense varies by method）</strong>：
            <br>· <strong>Straight-Line</strong>：每年平摊 <strong>$2,400</strong>，利润曲线最平滑。
            <br>· <strong>Double-Declining-Balance</strong>：前高后低（2025 年高达 <strong>$5,200</strong>，2029 年仅 <strong>$685</strong>），前期利润最低、但前期税务折旧抵税（tax shield）最多。
            <br>· <strong>Units-of-Activity</strong>：随使用强度波动（开车多的 2026 年折旧 $3,600，少开的 2029 年仅 $1,200），最贴合高强度使用类设备的配比。
          </li>
          <li><strong>全寿命累计折旧完全相同（Total depreciation = $12,000; <em>only the timing differs</em>）</strong>：无论采用哪一种方法，资产在整个使用寿命内确认的总折旧费用都是 <strong>Depreciable Cost = $12,000</strong>，不影响整个生命周期的累计净利润与期末残值 $1,000。</li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr>
                <th>Year</th>
                <th class="num">Straight-Line</th>
                <th class="num">Declining-Balance</th>
                <th class="num">Units-of-Activity</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2025</td><td class="num">$2,400</td><td class="num">$5,200</td><td class="num">$1,800</td></tr>
              <tr><td>2026</td><td class="num">2,400</td><td class="num">3,120</td><td class="num">3,600</td></tr>
              <tr><td>2027</td><td class="num">2,400</td><td class="num">1,872</td><td class="num">2,400</td></tr>
              <tr><td>2028</td><td class="num">2,400</td><td class="num">1,123</td><td class="num">3,000</td></tr>
              <tr><td>2029</td><td class="num">2,400</td><td class="num">685</td><td class="num">1,200</td></tr>
              <tr class="total"><td>Total</td><td class="num">$12,000</td><td class="num">$12,000</td><td class="num">$12,000</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Total Life Depreciation (SL = DDB = UoA) = Cost − Salvage Value = $12,000 (Only timing differs)',
      trap: '概念误区：以为加速折旧法会让资产“多提折旧”或“整体少交一辈子税”；实际上全生命周期总折旧相同，只是推迟/提前了费用确认时间。'
    }
  ],

  deepDive: {
    essenceHtml: `
      <h3>一、折旧的本质（W05-slides p.24–25 &amp; Homework E9.6 高频概念）</h3>
      <ul>
        <li><strong>是成本分摊，不是市价重估（<span class="en-term">Cost Allocation, NOT Asset Valuation</span>）</strong>：依据费用确认原则，将固定资产历史成本在预计使用寿命内系统分摊为费用。资产负债表上的 <code>Book Value = Cost − Accumulated Depreciation</code> 与资产的市场公允价值（Fair Value）往往存在巨大差异。</li>
        <li><strong>不是现金储备基金（<span class="en-term">NOT an Accumulation of Cash</span>）</strong>：计提折旧只是非现金账面分录（<code>Dr. Depreciation Expense / Cr. Accumulated Depreciation</code>），累计折旧是备抵资产账户（Contra Asset），绝不会为将来买新设备存下任何现金！</li>
        <li><strong>适用资产范围与停提规则</strong>：仅对 <strong>Land Improvements、Buildings、Equipment</strong> 计提折旧；<strong>Land 使用寿命无限，不计提折旧</strong>。若某设备已提足折旧（Fully Depreciated）但仍在使用，应继续在资产负债表列示原值与累计折旧（告知读者仍在服役），但<strong>严禁继续计提折旧</strong>（累计折旧永远不得超过原值减残值）。</li>
      </ul>

      <h3>二、折旧三要素与会计估计变更（Revision of Estimate）</h3>
      <ul>
        <li><strong>三要素</strong>：① <span class="en-term">Cost</span>（取得及达到预定用途的全部必要支出）；② <span class="en-term">Useful Life</span>（预计使用年限或总工作量）；③ <span class="en-term">Salvage / Residual Value</span>（期满预计残值）。</li>
        <li><strong>估计变更铁律（<span class="en-term">Prospective Basis</span>，对应 E9.5(c)）</strong>：若在资产使用中途修订残值或剩余使用年限，属于会计估计变更，必须采用<strong>未来适用法</strong>——按 <code>(修订时点 Book Value − 新残值) ÷ 剩余年限</code> 仅重算当期及以后各年折旧，<strong>绝不追溯修改以前年度已确认的累计折旧</strong>！</li>
      </ul>

      <h3>三、考场致命区分：年中购入（Partial-Year）下三种方法对比</h3>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr>
              <th>比较维度</th>
              <th>Straight-Line (SL)</th>
              <th>Double-Declining-Balance (DDB)</th>
              <th>Units-of-Activity (UoA)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>计算基数是否先减残值</strong></td>
              <td><strong>是</strong>：<code>Cost − Salvage</code></td>
              <td><strong>否</strong>：用 <code>Beginning Book Value</code>（首年即 Cost）</td>
              <td><strong>是</strong>：先算 <code>(Cost − Salvage) ÷ Total Units</code></td>
            </tr>
            <tr>
              <td><strong>年中购入（如 4/1 或 7/1）</strong></td>
              <td><strong>按月折算</strong>：首年 <code>× m/12</code>，末年补 <code>× (12−m)/12</code></td>
              <td><strong>首年按月折算</strong>：<code>Cost × Rate × m/12</code>；次年起用第 1 年末 BV × 完整 Rate</td>
              <td><strong>绝不按月折算！</strong>直接用当年实际工作量 × 单位折旧率</td>
            </tr>
            <tr>
              <td><strong>末年控制规则</strong></td>
              <td>自然收尾至 Salvage Value</td>
              <td><strong>强制兜底倒挤</strong>：<code>Beg. BV − Salvage</code>（或封顶不超可折旧余额）</td>
              <td>累计工作量达上限后停止计提，确保 BV ≥ Salvage</td>
            </tr>
            <tr>
              <td><strong>前期利润影响</strong></td>
              <td>各年稳定居中</td>
              <td>早期折旧最高 → <strong>早期 Net Income 最低</strong></td>
              <td>随实际业务量高低起伏</td>
            </tr>
            <tr>
              <td><strong>全寿命累计折旧</strong></td>
              <td colspan="3" style="text-align:center;"><strong>完全相等 = Cost − Salvage Value（Only the timing differs）</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    templateHtml: `
      <h3>考场标准列式与快速对数模板（以 Linton 7/1 购入加练为例）</h3>
      <div class="formula-box">
        <strong>三法速算口诀</strong><br>
        · <strong>SL</strong> = [(Cost − Salvage) ÷ Life] × (Months / 12)<br>
        · <strong>DDB</strong> = Beg. Book Value × (2 ÷ Life) × (首年 Months / 12)；末年 = Beg. BV − Salvage<br>
        · <strong>UoA</strong> = [(Cost − Salvage) ÷ Total Activity] × Actual Activity（切勿乘 Months / 12！）
      </div>
      <div class="callout tip">
        <strong>课堂加练对照（W05-slides p.50 Linton Company）</strong>：July 1, 2025 购卡车，Cost $34,000，Salvage $2,000，8 年 / 100,000 miles；2025 跑 15,000 mi，2026 跑 12,000 mi：<br>
        • <strong>SL</strong>：2025 (6/12) = <code>$4,000 × 6/12 = $2,000</code>；2026 = <code>$4,000</code>。<br>
        • <strong>DDB (Rate = 2/8 = 25%)</strong>：2025 (6/12) = <code>$34,000 × 25% × 6/12 = $4,250</code>（年末 BV $29,750）；2026 = <code>$29,750 × 25% = $7,437.50</code>。<br>
        • <strong>UoA ($0.32/mi)</strong>：2025 = <code>15,000 × $0.32 = $4,800</code>（<strong>不乘 6/12</strong>）；2026 = <code>12,000 × $0.32 = $3,840</code>。
      </div>
    `,
    theoryQA: [
      {
        q: 'Does recognizing depreciation create a cash fund for replacing the asset, or measure the decline in its market value? Explain.',
        qZh: '计提折旧是否意味着企业在攒一笔换新设备的现金基金？折旧衡量的是资产市价下跌吗？请解释。',
        answerEn: 'No to both. Depreciation is a systematic process of cost allocation—not asset valuation—that follows the expense recognition principle by allocating a plant asset’s cost to expense over the periods it helps generate revenue. As a result, an asset’s book value (Cost minus Accumulated Depreciation) may differ significantly from its fair market value. Furthermore, Accumulated Depreciation is a contra-asset account representing the cumulative cost allocated to expense to date; recognizing depreciation involves no cash inflow or outflow and does NOT set aside any cash fund to replace the asset.',
        keyPointsZh: '得分点：① 两个 No：既不是资产估值（cost allocation, not valuation），也不是现金积累；② Book Value 与 Market/Fair Value 常显著不同；③ 累计折旧是备抵资产账户，仅记录已分摊历史成本，不产生现金流。'
      },
      {
        q: 'Why is total depreciation over an asset’s useful life identical across Straight-Line, Double-Declining-Balance, and Units-of-Activity methods, and how does the choice affect early net income?',
        qZh: '为何三种折旧方法在资产整个使用寿命内的总折旧额完全相同？管理层选不同方法对早期净利润有何影响？',
        answerEn: 'Over an asset’s entire useful life, total depreciation under all three methods equals the same depreciable cost (Original Cost minus Salvage Value) because an asset cannot be depreciated below its salvage value; only the timing of expense recognition across individual periods differs. In the early years of an asset’s life, the Double-Declining-Balance (DDB) method is an accelerated method that charges significantly higher depreciation expense than Straight-Line, resulting in lower early net income (and higher early tax depreciation shields where permitted).',
        keyPointsZh: '得分点：① 总折旧均等于 Depreciable Cost (Cost − Salvage Value)，不可折旧低于残值；② 差异仅在于各期时间分布（only timing differs）；③ DDB 属于加速折旧法，早期费用最高、早期净利润最低。'
      },
      {
        q: 'If a company revises an asset’s estimated salvage value or remaining useful life during its service life, should it adjust prior years’ accumulated depreciation? (E9.5(c))',
        qZh: '若企业在使用中途修订固定资产的预计残值或使用年限，是否需要修改以前年度的累计折旧？',
        answerEn: 'No. A revision of estimated salvage value or useful life is a change in accounting estimate and must be accounted for on a prospective basis. Prior years’ depreciation expense and accumulated depreciation are NOT restated or adjusted; instead, the remaining book value less the revised salvage value is allocated over the asset’s remaining useful life starting from the period of change.',
        keyPointsZh: '得分点：① 属于会计估计变更（change in estimate）；② 采用未来适用法（prospective basis），绝不追溯调整以前年度累计折旧；③ 用当前剩余 Book Value 减新残值在剩余年限内分摊。'
      }
    ]
  },

  mastery: {
    pitfalls: [
      {
        title: 'DDB 首年错误减去残值',
        wrong: '计算 Bill’s Pizzas 2025 年 DDB 折旧时写成 ($13,000 − $1,000) × 40% = $4,800。',
        right: 'DDB 永远使用期初 Book Value × DDB Rate，首年不减残值：$13,000 × 40% = $5,200。',
        why: 'DDB 的“40% 双倍递减”本身已包含加速系数，若首年再减残值会双重压低折旧。'
      },
      {
        title: 'DDB 末年直接乘 40%，忘记倒挤至残值 $1,000',
        wrong: '2029 年直接按 $1,685 × 40% = $674 填表，导致期末 BV = $1,011、五年总折旧 = $11,989。',
        right: '最后一年必须强制调整（Adjust final-year depreciation）为 期初 BV − 残值 = $1,685 − $1,000 = $685，使期末 BV 恰好等于 $1,000、总折旧等于 $12,000。（若中途某年 Beg. BV × Rate 会使 BV 低于残值，也同样封顶至 Beg. BV − Salvage。）',
        why: '任何折旧方法全寿命折旧总额都不得偏离 Depreciable Cost。'
      },
      {
        title: 'Units-of-Activity 年中购入时误乘月份比例（9/12 或 6/12）',
        wrong: '看到 P8 是 April 1, 2025 购入，把 15,000 × $0.12 = $1,800 再乘以 9/12 得 $1,350。',
        right: '工作量法绝不按时间比例折算（no time proration is needed）！直接用当年实际发生的 15,000 miles × $0.12 = $1,800。',
        why: '当年实际里程本身就只在 4/1–12/31 产生，再乘月份比例等于二次折算。'
      },
      {
        title: 'SL 或 DDB 年中购入忘记乘 m/12（或数错月份）',
        wrong: '4 月 1 日购入误以为剩 8 个月（实际 4–12 月共 9 个月），或忘记在首年乘 9/12。',
        right: '口诀：使用月数 = 13 − 购入月初（如 4/1 购入 = 13 − 4 = 9 个月；7/1 = 6 个月；10/1 = 3 个月）。SL 首年乘 9/12、第 6 个日历年补 3/12；DDB 也是首年乘 m/12，次年起用年末 BV × 完整 Rate。',
        why: 'SL 和 DDB 基于时间流逝计提，未持有月份不得计提折旧。'
      },
      {
        title: '算单位工作量率忘减残值，或对已提足折旧仍在使用的资产继续计提',
        wrong: 'UoA 单位成本写成 $13,000 ÷ 100,000 = $0.13/mi；或 5 年/10 万英里用满后继续提第 6 年折旧。',
        right: 'UoA 分子必须减残值：$12,000 ÷ 100,000 = $0.12/mi；一旦 Book Value 降至 Salvage Value，立即停止折旧，资产仍保留在账上直到处置/报废。',
        why: '累计折旧永远不能超过 Depreciable Cost。'
      }
    ],

    variations: [
      {
        scenario: '变形一：若把 Bill’s Pizzas（Cost $13,000 / Salvage $1,000 / 5 年）的购入日也改为 April 1, 2025，改考 SL 和 DDB 怎么算？',
        solutionHtml: `
          <p><strong>4 月 1 日至 12 月 31 日共 9 个月（m/12 = 9/12）</strong>：</p>
          <ul>
            <li><strong>Straight-Line (整年 $2,400)</strong>：
              <br>· 2025（9 个月）：<code>$2,400 × 9/12 = $1,800</code>
              <br>· 2026–2029（4 个整年）：每年 <code>$2,400</code>（共 $9,600）
              <br>· 2030（收尾 3 个月）：<code>$2,400 × 3/12 = $600</code> → 6 个日历年合计 <strong>$12,000</strong>，2030 年末 BV = $1,000。
            </li>
            <li><strong>Double-Declining-Balance (Rate = 40%)</strong>：
              <br>· 2025（首年 9 个月）：<code>$13,000 × 40% × 9/12 = $3,900</code> → 年末 BV = $9,100
              <br>· 2026（整年）：<code>$9,100 × 40% = $3,640</code> → 年末 BV = $5,460
              <br>· 2027（整年）：<code>$5,460 × 40% = $2,184</code> → 年末 BV = $3,276
              <br>· 2028（整年）：<code>$3,276 × 40% = $1,310</code>（取整，exact $1,310.4）→ 年末 BV = $1,966
              <br>· 2029（整年）：<code>$1,966 × 40% = $786</code>（取整，exact $786.4）→ 年末 BV = $1,180
              <br>· 2030（寿命满 5 年收尾）：倒挤 <code>$1,180 − $1,000 = $180</code> → 合计 <strong>$12,000</strong>！
            </li>
          </ul>
        `
      },
      {
        scenario: '变形二：课堂必练 Linton Company（7 月 1 日购入，Cost $34,000 / Salvage $2,000 / 8 年 / 100,000 mi）求 2025 & 2026 折旧',
        solutionHtml: `
          <p>已知 2025 实际行驶 15,000 mi，2026 实际行驶 12,000 mi；7 月 1 日购入 → 2025 年使用 <strong>6 个月（6/12）</strong>：</p>
          <ul>
            <li><strong>SL</strong>：2025 = <code>($34,000−$2,000)/8 × 6/12 = $2,000</code>；2026 = <code>$4,000</code>。</li>
            <li><strong>DDB (Rate = 2/8 = 25%)</strong>：2025 = <code>$34,000 × 25% × 6/12 = $4,250</code>（BV $29,750）；2026 = <code>$29,750 × 25% = $7,437.50</code>。</li>
            <li><strong>UoA ($0.32/mi)</strong>：2025 = <code>15,000 × $0.32 = $4,800</code>（<strong>不乘 6/12</strong>）；2026 = <code>12,000 × $0.32 = $3,840</code>。</li>
          </ul>
        `
      },
      {
        scenario: '变形三：使用中途变更残值或年限（如 2027 年初 SL 下将残值从 $1,000 改为 $2,200）',
        solutionHtml: `
          <p>2025–2026 两年累计折旧 $4,800 <strong>保持不变</strong>（2027 年初 Book Value = $8,200）。自 2027 年起在剩余 3 年内改按：<code>($8,200 − $2,200) ÷ 3 = $2,000 / 年</code> 计提，绝不追溯调整 2025–2026 年报表。</p>
        `
      }
    ],

    workedSolutionTitle: 'Bill’s Pizzas 三法完整折旧对比总表（点击数字遮罩自测）',
    workedSolutionHtml: `
      <p><strong>基础参数</strong>：Cost = $13,000，Salvage Value = $1,000，Useful Life = 5 years / 100,000 miles（Depreciable Cost = <span class="num-mask">$12,000</span>；SL Rate = <span class="num-mask">20%</span>；DDB Rate = <span class="num-mask">40%</span>；UoA Rate = <span class="num-mask">$0.12/mile</span>）。</p>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th>Year</th>
              <th class="num">SL Expense</th>
              <th class="num">SL End BV</th>
              <th class="num">DDB Expense</th>
              <th class="num">DDB End BV</th>
              <th class="num">Miles</th>
              <th class="num">UoA Expense</th>
              <th class="num">UoA End BV</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>2025</strong></td>
              <td class="num"><span class="num-mask">$2,400</span></td>
              <td class="num"><span class="num-mask">$10,600</span></td>
              <td class="num"><span class="num-mask">$5,200</span></td>
              <td class="num"><span class="num-mask">$7,800</span></td>
              <td class="num">15,000</td>
              <td class="num"><span class="num-mask">$1,800</span></td>
              <td class="num"><span class="num-mask">$11,200</span></td>
            </tr>
            <tr>
              <td><strong>2026</strong></td>
              <td class="num"><span class="num-mask">2,400</span></td>
              <td class="num"><span class="num-mask">8,200</span></td>
              <td class="num"><span class="num-mask">3,120</span></td>
              <td class="num"><span class="num-mask">4,680</span></td>
              <td class="num">30,000</td>
              <td class="num"><span class="num-mask">3,600</span></td>
              <td class="num"><span class="num-mask">7,600</span></td>
            </tr>
            <tr>
              <td><strong>2027</strong></td>
              <td class="num"><span class="num-mask">2,400</span></td>
              <td class="num"><span class="num-mask">5,800</span></td>
              <td class="num"><span class="num-mask">1,872</span></td>
              <td class="num"><span class="num-mask">2,808</span></td>
              <td class="num">20,000</td>
              <td class="num"><span class="num-mask">2,400</span></td>
              <td class="num"><span class="num-mask">5,200</span></td>
            </tr>
            <tr>
              <td><strong>2028</strong></td>
              <td class="num"><span class="num-mask">2,400</span></td>
              <td class="num"><span class="num-mask">3,400</span></td>
              <td class="num"><span class="num-mask">1,123</span></td>
              <td class="num"><span class="num-mask">1,685</span></td>
              <td class="num">25,000</td>
              <td class="num"><span class="num-mask">3,000</span></td>
              <td class="num"><span class="num-mask">2,200</span></td>
            </tr>
            <tr>
              <td><strong>2029</strong></td>
              <td class="num"><span class="num-mask">2,400</span></td>
              <td class="num"><span class="num-mask">1,000</span></td>
              <td class="num"><span class="num-mask">685*</span></td>
              <td class="num"><span class="num-mask">1,000</span></td>
              <td class="num">10,000</td>
              <td class="num"><span class="num-mask">1,200</span></td>
              <td class="num"><span class="num-mask">1,000</span></td>
            </tr>
            <tr class="total">
              <td><strong>Total</strong></td>
              <td class="num"><span class="num-mask">$12,000</span></td>
              <td class="num">SV <span class="num-mask">$1,000</span></td>
              <td class="num"><span class="num-mask">$12,000</span></td>
              <td class="num">SV <span class="num-mask">$1,000</span></td>
              <td class="num">100,000</td>
              <td class="num"><span class="num-mask">$12,000</span></td>
              <td class="num">SV <span class="num-mask">$1,000</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <strong>*末年倒挤核对</strong>：2029 年 DDB 若按 <code>$1,685 × 40%</code> 会得 <span class="num-mask">$674</span>（净值剩 $1,011），故倒挤为 <code>$1,685 − $1,000 = <span class="num-mask">$685</span></code>；UoA 虽在 4 月 1 日购入，2025 年仍直接按 <code>15,000 × $0.12 = <span class="num-mask">$1,800</span></code> 计提（不乘 9/12）。
      </div>
    `
  },

  lab: {
    title: '三种折旧法动态折旧表（SL / DDB / UoA）',
    desc: '支持一键切换「课件母题（1月1日购入）」或「考场变体：4月1日 / 7月1日年中购入（含 Linton 加练）」，自由调节 Cost、Salvage、Life 与每年实际里程，实时生成完整折旧表并标明首年按月折算与末年倒挤细节。',
    render: function(mountEl) {
      var PRESETS = {
        bills: {
          label: '课件母题：Bill’s Pizzas (1月1日)',
          cost: 13000,
          salvage: 1000,
          life: 5,
          startMonth: 1,
          totalMiles: 100000,
          miles: [15000, 30000, 20000, 25000, 10000],
          note: '完全对应课件 P4–P10：DDB 首年 $5,200、2028 年 $1,123、2029 年倒挤 $685；三种方法 5 年总计同为 $12,000。'
        },
        billsApr: {
          label: '考场变体：Bill’s 改 4月1日购入 (9/12)',
          cost: 13000,
          salvage: 1000,
          life: 5,
          startMonth: 4,
          totalMiles: 100000,
          miles: [15000, 30000, 20000, 25000, 10000, 0],
          note: '模拟考场混合命题：4 月 1 日购入导致 SL 与 DDB 首年均乘 9/12 并跨入第 6 个日历年收尾，而 UoA 2025 年依然按 15,000 × $0.12 = $1,800（绝不乘 9/12）！'
        },
        lintonJul: {
          label: '课堂加练：Linton Truck (7月1日, 8年)',
          cost: 34000,
          salvage: 2000,
          life: 8,
          startMonth: 7,
          totalMiles: 100000,
          miles: [15000, 12000, 13000, 12000, 12000, 12000, 12000, 12000, 0],
          note: '对应 W05-slides p.50：7 月 1 日购入（首年 6/12）。SL 首年 $2,000 / 次年 $4,000；DDB (25%) 首年 $4,250 / 次年 $7,438（精确 $7,437.50）；UoA ($0.32/mi) 首年 $4,800 / 次年 $3,840。'
        }
      };

      var state = {
        activePreset: 'bills',
        cost: 13000,
        salvage: 1000,
        life: 5,
        startMonth: 1,
        totalMiles: 100000,
        miles: [15000, 30000, 20000, 25000, 10000]
      };

      function fmtMoney(n) {
        return '$' + Math.round(n).toLocaleString('en-US');
      }

      function resizeMilesArray(targetLen, totalMiles) {
        var next = [];
        var defPerYear = Math.round(totalMiles / targetLen);
        var used = 0;
        for (var i = 0; i < targetLen; i++) {
          if (i < state.miles.length) {
            next.push(Math.max(0, Number(state.miles[i]) || 0));
            used += next[i];
          } else {
            next.push(i === targetLen - 1 ? Math.max(0, totalMiles - used) : defPerYear);
            used += next[i];
          }
        }
        state.miles = next;
      }

      mountEl.innerHTML =
        '<div class="lab-pills" data-role="pills"></div>' +
        '<div class="lab-controls">' +
          '<div class="lab-field"><label>初始成本 Cost ($)</label><input type="number" data-k="cost" min="1000" max="5000000" step="500"></div>' +
          '<div class="lab-field"><label>预计残值 Salvage Value ($)</label><input type="number" data-k="salvage" min="0" max="2000000" step="500"></div>' +
          '<div class="lab-field"><label>使用年限 Useful Life (年)</label><input type="number" data-k="life" min="2" max="15" step="1"></div>' +
          '<div class="lab-field"><label>购入日期 (控制 SL/DDB 首年折算)</label>' +
            '<select data-k="startMonth">' +
              '<option value="1">1月1日 (首年 12/12 整年)</option>' +
              '<option value="4">4月1日 (首年 9/12)</option>' +
              '<option value="7">7月1日 (首年 6/12)</option>' +
              '<option value="10">10月1日 (首年 3/12)</option>' +
            '</select>' +
          '</div>' +
          '<div class="lab-field"><label>预计总工作量 Total Miles</label><input type="number" data-k="totalMiles" min="1000" max="2000000" step="5000"></div>' +
        '</div>' +
        '<div style="margin:10px 0 12px">' +
          '<div style="font-size:12.5px;font-weight:600;margin-bottom:6px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">' +
            '<span>各年实际行驶里程（仅 UoA 使用，不按月折算）</span>' +
            '<span data-role="miles-sum" style="opacity:.85"></span>' +
          '</div>' +
          '<div class="lab-controls" data-role="miles-grid" style="margin-bottom:0;grid-template-columns:repeat(auto-fit,minmax(105px,1fr))"></div>' +
        '</div>' +
        '<div class="lab-kpi-grid" data-role="kpis"></div>' +
        '<div class="lab-out" data-role="out"></div>';

      var pillsEl = mountEl.querySelector('[data-role="pills"]');
      var milesGridEl = mountEl.querySelector('[data-role="miles-grid"]');
      var milesSumEl = mountEl.querySelector('[data-role="miles-sum"]');
      var kpisEl = mountEl.querySelector('[data-role="kpis"]');
      var outEl = mountEl.querySelector('[data-role="out"]');

      function renderPills() {
        pillsEl.innerHTML = Object.keys(PRESETS).map(function(key) {
          var cls = state.activePreset === key ? 'lab-pill active' : 'lab-pill';
          return '<button type="button" class="' + cls + '" data-preset="' + key + '">' + PRESETS[key].label + '</button>';
        }).join('');
      }

      function syncMainInputs() {
        ['cost', 'salvage', 'life', 'startMonth', 'totalMiles'].forEach(function(k) {
          var el = mountEl.querySelector('[data-k="' + k + '"]');
          if (el) el.value = String(state[k]);
        });
      }

      function renderMilesInputs() {
        var life = Math.max(2, Math.min(15, Math.round(Number(state.life) || 5)));
        var startMonth = Number(state.startMonth) || 1;
        var totalYears = startMonth === 1 ? life : life + 1;
        resizeMilesArray(totalYears, Math.max(1, Number(state.totalMiles) || 100000));

        milesGridEl.innerHTML = state.miles.map(function(m, idx) {
          var yr = 2025 + idx;
          return '<div class="lab-field"><label>' + yr + ' Miles</label>' +
            '<input type="number" data-mile-idx="' + idx + '" min="0" max="1000000" step="1000" value="' + m + '"></div>';
        }).join('');
      }

      function renderOutput() {
        var cost = Math.max(1, Number(state.cost) || 13000);
        var salvage = Math.min(Math.max(0, Number(state.salvage) || 0), cost);
        var life = Math.max(2, Math.min(15, Math.round(Number(state.life) || 5)));
        var startMonth = Number(state.startMonth) || 1;
        var totalMiles = Math.max(1, Number(state.totalMiles) || 100000);

        var depCost = cost - salvage;
        var slRate = 1 / life;
        var slFullYear = depCost / life;
        var ddbRate = 2 / life;
        var uoaRate = depCost / totalMiles;
        var firstMonths = 13 - startMonth;
        var firstFrac = firstMonths / 12;
        var totalYears = startMonth === 1 ? life : life + 1;

        var sumMiles = state.miles.reduce(function(acc, v) { return acc + Math.max(0, Number(v) || 0); }, 0);
        milesSumEl.textContent = '当前输入里程合计：' + sumMiles.toLocaleString('en-US') + ' / ' + totalMiles.toLocaleString('en-US') + ' mi' +
          (sumMiles === totalMiles ? ' ✓' : (sumMiles > totalMiles ? ' (超出上限将自动封顶)' : ' (未用满预计总里程)'));

        var slBV = cost, ddbBV = cost, uoaBV = cost;
        var slTot = 0, ddbTot = 0, uoaTot = 0;
        var rowsHtml = '';

        for (var i = 0; i < totalYears; i++) {
          var yr = 2025 + i;
          var isFirst = i === 0;
          var isLast = i === totalYears - 1;
          var slFrac = isFirst ? firstFrac : (isLast && startMonth !== 1 ? (12 - firstMonths) / 12 : 1);

          // 1. SL
          var slDepr = isLast ? (slBV - salvage) : Math.round(slFullYear * slFrac);
          if (slDepr < 0) slDepr = 0;
          slBV -= slDepr;
          slTot += slDepr;

          // 2. DDB
          var ddbRaw = isFirst ? Math.round(ddbBV * ddbRate * firstFrac) : Math.round(ddbBV * ddbRate);
          var ddbTag = '';
          var ddbDepr = ddbRaw;
          if (isFirst && startMonth !== 1) ddbTag = ' [' + firstMonths + '/12]';
          if (ddbBV <= salvage) {
            ddbDepr = 0;
            ddbTag = ' [已达残值]';
          } else if (isLast) {
            var plug = ddbBV - salvage;
            if (plug !== ddbRaw) {
              ddbDepr = plug;
              ddbTag = ' [末年倒挤: 原式 ' + fmtMoney(ddbRaw) + ']';
            }
          } else if (ddbBV - ddbDepr < salvage) {
            ddbDepr = ddbBV - salvage;
            ddbTag = ' [封顶至残值]';
          }
          ddbBV -= ddbDepr;
          ddbTot += ddbDepr;

          // 3. UoA (never prorated by months!)
          var yrMiles = Math.max(0, Number(state.miles[i]) || 0);
          var uoaRaw = Math.round(yrMiles * uoaRate);
          var uoaTag = '';
          var uoaDepr = uoaRaw;
          if (uoaBV <= salvage) {
            uoaDepr = 0;
            if (yrMiles > 0) uoaTag = ' [已达残值停提]';
          } else if (uoaBV - uoaDepr < salvage) {
            uoaDepr = uoaBV - salvage;
            uoaTag = ' [达总里程封顶]';
          }
          uoaBV -= uoaDepr;
          uoaTot += uoaDepr;

          var yrLabel = String(yr);
          if (isFirst && startMonth !== 1) yrLabel += ' (' + firstMonths + 'm)';
          if (isLast && startMonth !== 1) yrLabel += ' (' + (12 - firstMonths) + 'm)';

          rowsHtml +=
            '<tr' + (isLast ? ' class="subtotal"' : '') + '>' +
              '<td><strong>' + yrLabel + '</strong></td>' +
              '<td class="num">' + fmtMoney(slDepr) + (isFirst && startMonth !== 1 ? ' <small>(' + firstMonths + '/12)</small>' : '') + '</td>' +
              '<td class="num">' + fmtMoney(slBV) + '</td>' +
              '<td class="num">' + fmtMoney(ddbDepr) + (ddbTag ? '<br><small>' + ddbTag + '</small>' : '') + '</td>' +
              '<td class="num">' + fmtMoney(ddbBV) + '</td>' +
              '<td class="num">' + yrMiles.toLocaleString('en-US') + '</td>' +
              '<td class="num">' + fmtMoney(uoaDepr) + (uoaTag ? '<br><small>' + uoaTag + '</small>' : '') + '</td>' +
              '<td class="num">' + fmtMoney(uoaBV) + '</td>' +
            '</tr>';
        }

        kpisEl.innerHTML =
          '<div class="lab-kpi">' +
            '<div class="kpi-label">应计折旧总额 (Depreciable Cost)</div>' +
            '<div class="kpi-val">' + fmtMoney(depCost) + '</div>' +
            '<div class="kpi-sub">Cost ' + fmtMoney(cost) + ' − Salvage ' + fmtMoney(salvage) + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">SL 折旧率 / 整年额</div>' +
            '<div class="kpi-val">' + (slRate * 100).toFixed(1) + '% · ' + fmtMoney(slFullYear) + '</div>' +
            '<div class="kpi-sub">首年(' + firstMonths + 'm)：' + fmtMoney(slFullYear * firstFrac) + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">DDB 加速率 / 首年额</div>' +
            '<div class="kpi-val">' + (ddbRate * 100).toFixed(1) + '% · ' + fmtMoney(cost * ddbRate * firstFrac) + '</div>' +
            '<div class="kpi-sub">首年按原值 ' + fmtMoney(cost) + ' 算，不减残值</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">UoA 单位折旧率</div>' +
            '<div class="kpi-val">$' + uoaRate.toFixed(4).replace(/0+$/, '').replace(/\.$/, '') + ' / mi</div>' +
            '<div class="kpi-sub">年中购入绝不乘 ' + firstMonths + '/12</div>' +
          '</div>';

        var presetNote = state.activePreset && PRESETS[state.activePreset]
          ? PRESETS[state.activePreset].note
          : '自定义参数模式：观察三种方法下，SL 与 DDB 如何受购入月份与末年倒挤影响，而 UoA 只看实际行驶里程。';

        outEl.innerHTML =
          '<div class="callout tip" style="margin-top:0">' + presetNote + '</div>' +
          '<div class="table-wrap">' +
            '<table class="fin-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>Year</th>' +
                  '<th class="num">SL 折旧</th><th class="num">SL 期末净值</th>' +
                  '<th class="num">DDB 折旧</th><th class="num">DDB 期末净值</th>' +
                  '<th class="num">行驶里程</th>' +
                  '<th class="num">UoA 折旧</th><th class="num">UoA 期末净值</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                rowsHtml +
                '<tr class="total">' +
                  '<td>Total</td>' +
                  '<td class="num">' + fmtMoney(slTot) + '</td><td class="num">SV ' + fmtMoney(slBV) + '</td>' +
                  '<td class="num">' + fmtMoney(ddbTot) + '</td><td class="num">SV ' + fmtMoney(ddbBV) + '</td>' +
                  '<td class="num">' + sumMiles.toLocaleString('en-US') + '</td>' +
                  '<td class="num">' + fmtMoney(uoaTot) + '</td><td class="num">SV ' + fmtMoney(uoaBV) + '</td>' +
                '</tr>' +
              '</tbody>' +
            '</table>' +
          '</div>';
      }

      pillsEl.addEventListener('click', function(e) {
        var btn = e.target.closest('[data-preset]');
        if (!btn) return;
        var key = btn.getAttribute('data-preset');
        var p = PRESETS[key];
        if (!p) return;
        state = {
          activePreset: key,
          cost: p.cost,
          salvage: p.salvage,
          life: p.life,
          startMonth: p.startMonth,
          totalMiles: p.totalMiles,
          miles: p.miles.slice()
        };
        renderPills();
        syncMainInputs();
        renderMilesInputs();
        renderOutput();
      });

      mountEl.addEventListener('input', handleInput);
      mountEl.addEventListener('change', handleInput);

      function handleInput(e) {
        var k = e.target.getAttribute('data-k');
        var mIdx = e.target.getAttribute('data-mile-idx');
        if (k) {
          state.activePreset = '';
          state[k] = Number(e.target.value);
          renderPills();
          if (k === 'life' || k === 'startMonth' || k === 'totalMiles') {
            renderMilesInputs();
          }
          renderOutput();
        } else if (mIdx !== null) {
          state.activePreset = '';
          state.miles[Number(mIdx)] = Math.max(0, Number(e.target.value) || 0);
          renderPills();
          renderOutput();
        }
      }

      renderPills();
      syncMainInputs();
      renderMilesInputs();
      renderOutput();
    }
  }
};
