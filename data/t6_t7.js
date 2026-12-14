/* ============================================================================
 * AF5108 Final Review — Topic 6 (CVP 分析) & Topic 7 (资本预算)
 * Sources:
 *   - Topic 6: assets/key-slides/s-55.jpg ~ s-59.jpg (P18.3 Jorge Company / B-Lite)
 *   - Topic 7: assets/key-slides/s-61.jpg ~ s-65.jpg (E25.11 Drake Corporation)
 *   - Exam PV Tables: assets/PV-tables/p001.jpg & p002.jpg (4 decimal places)
 *   - Additional synthesis: W10, W11, W13 Carlton Corp. (full.html read-only ref)
 * ============================================================================ */

window.AF5108_TOPICS = window.AF5108_TOPICS || {};

/* ----------------------------------------------------------------------------
 * Topic 6: CVP 分析 (Cost-Volume-Profit Analysis)
 * ---------------------------------------------------------------------------- */
window.AF5108_TOPICS.t6 = {
  id: 't6',
  num: 6,
  name: 'CVP 分析',
  nameEn: 'Cost-Volume-Profit (CVP) Analysis',
  sourceLabel: 'In-class tutorial · P18.3 (Jorge Company / B-Lite) · P55–P59',
  examWeight: '★★★★★ 期末必考核心（W13 p.51 明确点名）',
  oneLiner: '先把成本按「变动 vs 固定」重分，再以 Contribution Margin（Unit CM / CM Ratio）为核心串联利润表、保本点、目标利润与安全边际。',
  examTimeTip: '建议用时 25–30 分钟；交卷前必验算：BEP($) = FC ÷ CM Ratio 是否等于 BEP(Units) × 单价，且安全边际率分母必须是 Actual/Expected Sales。',

  phases: [
    { id: 't6-p1', label: '读题与性态重分 (P55)', startSlideIdx: 0, endSlideIdx: 0 },
    { id: 't6-p2', label: '(a) 三栏 CVP 利润表 (P56)', startSlideIdx: 1, endSlideIdx: 1 },
    { id: 't6-p3', label: '(b) 保本点 & (d) 目标利润 (P57–P58)', startSlideIdx: 2, endSlideIdx: 3 },
    { id: 't6-p4', label: '(c) 安全边际率收官 (P59)', startSlideIdx: 4, endSlideIdx: 4 }
  ],

  slides: [
    {
      page: 55,
      title: 'P18.3 原题：Jorge Company (B-Lite) 数据拆解与审题要点',
      action: '由「$1,800,000 ÷ $0.50」锁定销量 3,600,000 瓶，并按「成本性态（变动 vs 固定）」重分所有费用',
      explainHtml: `
        <p><strong>原题背景（课件原页 63）：</strong>Jorge Company 装瓶并销售 B-Lite 健怡软饮，每瓶 16 盎司售价 <strong>50 cents（$0.50）</strong>。注意 <code>16-ounce</code> 只是包装规格干扰项，切勿拿 16 去乘除！</p>
        <ul>
          <li><strong>第一步：先求产销量 Q</strong>——题干没直接给瓶数，而是给了 <code>Sales = $1,800,000</code> 与单价 <code>$0.50</code>，立刻算出预计销量 = <code>$1,800,000 ÷ $0.50 = 3,600,000 bottles</code>。</li>
          <li><strong>第二步：按「成本性态」重分类，而非按职能！</strong>题干把生产成本（DM、DL、Var/Fixed MOH）、销售费用（Var/Fixed Selling）和管理费用（Var/Fixed Admin）混合给出。编制 <span class="en-term">CVP Income Statement</span> 时必须打破 COGS vs OpEx 的职能界限，全部重归入 <strong>Variable（变动）</strong> 或 <strong>Fixed（固定）</strong> 两大阵营。</li>
          <li><strong>红框提示与课件跳页预警：</strong>原图下方用红框圈出了 <code>(a)</code>、<code>(b)</code> 与 <code>(d)</code>（未圈 <code>(c)</code>），这也预示了老师课件接下来的讲题顺序：<strong>P56 讲 (a) → P57 讲 (b) → P58 跳讲 (d) → P59 再回到 (c)</strong>！</li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>成本重分类归口</th><th>包含原始项目</th><th class="num">金额 ($)</th><th class="num">单位 / 占比</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>销量与收入基数</strong></td><td>Sales ($1,800,000 ÷ $0.50/bottle)</td><td class="num">$1,800,000</td><td class="num">3,600,000 瓶 · 100%</td></tr>
              <tr><td rowspan="3"><strong>Variable Expenses</strong><br>（全部变动费用）</td><td class="indent-1">变动制造：DM $430,000 + DL $360,000 + Var MOH $380,000</td><td class="num">$1,170,000</td><td class="num">$0.325/瓶</td></tr>
              <tr><td class="indent-1">变动销管：Var Selling $70,000 + Var Admin $20,000</td><td class="num">90,000</td><td class="num">$0.025/瓶</td></tr>
              <tr class="subtotal"><td class="indent-1">Total Variable Expenses（变动费用合计）</td><td class="num">$1,260,000</td><td class="num">$0.35/瓶 · 70%</td></tr>
              <tr class="subtotal"><td><strong>Fixed Expenses</strong><br>（全部固定费用）</td><td>Fixed MOH $280,000 + Fixed Selling $65,000 + Fixed Admin $60,000</td><td class="num">$405,000</td><td class="num">总额恒定</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Estimated Sales Volume (Q) = Total Sales ÷ Unit Selling Price = $1,800,000 ÷ $0.50 = 3,600,000 bottles',
      trap: '别被 "16-ounce bottle" 误导，单价就是 $0.50/瓶；也不要沿用 GAAP 职能分类把 Fixed MOH ($280,000) 放进变动 COGS！'
    },
    {
      page: 56,
      title: '(a) 编制三栏式 CVP 利润表（Total / Per Unit / % of Sales）',
      action: '汇总 Variable COGS $1,170,000* 与变动销管 $90,000 得变动总计 $1,260,000，减去三项红框固定成本 $405,000 得 Net Income $135,000',
      explainHtml: `
        <p><strong>红框与星号逐一核对（课件原页 66）：</strong></p>
        <ul>
          <li><strong>上表三个红框：</strong>老师专门框出 <code>Manufacturing overhead—fixed ($280,000)</code>、<code>Selling expenses—fixed ($65,000)</code> 与 <code>Administrative expenses—fixed ($60,000)</code>，提醒这三项虽分散在左右两栏，但全部属于 <strong>Fixed expenses</strong>（合计 <code>$405,000</code>）。</li>
          <li><strong>星号 <code>$1,170,000*</code> 的来源：</strong>利润表 Variable expenses 下的 <code>Cost of goods sold $1,170,000*</code> 仅包含<strong>变动制造成本</strong> = <code>Direct materials $430,000 + Direct labor $360,000 + Variable MOH $380,000</code>（千万不能把 Fixed MOH $280,000 加进去！）。</li>
          <li><strong>三栏计算与列报规范：</strong>
            <ul>
              <li><code>Total variable expenses</code> = <code>$1,170,000 + $70,000 + $20,000 = $1,260,000</code>；每瓶变动成本 = <code>$1,260,000 ÷ 3,600,000 = $0.35</code>；占销售额比例 = <code>$0.35 ÷ $0.50 = 70%</code>。</li>
              <li><code>Contribution margin</code> = <code>$1,800,000 − $1,260,000 = $540,000</code>；单位贡献毛益 = <code>$0.50 − $0.35 = $0.15</code>；贡献毛益率 = <code>100% − 70% = 30%</code>。</li>
              <li>注意原图在 <code>Per unit ($0.15)</code> 与 <code>Percent of Sales (30%)</code> 下方画了<strong>双下划线</strong>且止步于此！固定成本与净利润不列单位数和百分比，因为固定成本是<strong>总额恒定</strong>而非单位恒定。</li>
            </ul>
          </li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th colspan="5">JORGE COMPANY — CVP Income Statement (Estimated) · For the Year Ending December 31, 2025</th></tr>
              <tr><th>Line Item</th><th class="num">Detail ($)</th><th class="num">Total ($)</th><th class="num">Per Unit</th><th class="num">% of Sales</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Sales (3,600,000 × $0.50)</strong></td><td class="num"></td><td class="num">$1,800,000</td><td class="num">$0.50</td><td class="num">100%</td></tr>
              <tr><td><strong>Variable expenses</strong></td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Cost of goods sold*</td><td class="num">$1,170,000</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Selling expenses</td><td class="num">70,000</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Administrative expenses</td><td class="num">20,000</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
              <tr class="subtotal"><td class="indent-1">Total variable expenses</td><td class="num"></td><td class="num">1,260,000</td><td class="num">0.35</td><td class="num">70%</td></tr>
              <tr class="subtotal"><td><strong>Contribution margin</strong></td><td class="num"></td><td class="num"><strong>540,000</strong></td><td class="num"><strong>0.15</strong></td><td class="num"><strong>30%</strong></td></tr>
              <tr><td><strong>Fixed expenses</strong></td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Manufacturing overhead</td><td class="num">280,000</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Selling expenses</td><td class="num">65,000</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Administrative expenses</td><td class="num">60,000</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
              <tr class="subtotal"><td class="indent-1">Total fixed expenses</td><td class="num"></td><td class="num">405,000</td><td class="num">—</td><td class="num">—</td></tr>
              <tr class="total"><td><strong>Net income</strong></td><td class="num"></td><td class="num"><strong>$135,000</strong></td><td class="num">—</td><td class="num">—</td></tr>
            </tbody>
          </table>
        </div>
        <p style="margin:6px 0 0;font-size:12.5px;color:var(--muted);">*Variable COGS = Direct materials $430,000 + Direct labor $360,000 + Variable MOH $380,000 = $1,170,000。</p>
      `,
      formulaEn: 'Contribution Margin = Sales − Total Variable Expenses  |  Unit CM = $0.50 − $0.35 = $0.15  |  CM Ratio = $0.15 ÷ $0.50 = 30%',
      trap: '题目明确要求 Include columns for per unit and percent of sales information，漏列这两栏会失分；同时 Variable COGS $1,170,000* 千万别错算进固定制造费用！'
    },
    {
      page: 57,
      title: '(b) 计算盈亏平衡点：2,700,000 瓶 / $1,350,000',
      action: '由「Contribution Margin − Fixed Costs = 0」推导出 Q = 405,000 ÷ 0.15 = 2,700,000 units，再乘单价得 $1,350,000',
      explainHtml: `
        <p><strong>结构化推导（课件原页 67）：</strong></p>
        <ul>
          <li><strong>左侧结构框架（&lt;CVP Income statement&gt;）：</strong>老师用单价、单位变动成本把整张表写成销量 <code>Q</code> 的函数——收入 <code>$0.5 × Q</code>、变动成本 <code>$0.35 × Q</code>，用<strong>蓝框框住核心桥梁</strong> <code>Contribution margin = $0.15 × Q</code>，再减 <code>Fixed costs = $405,000</code>。</li>
          <li><strong>右侧求解方程：</strong>盈亏平衡（<span class="en-term">Break-even point</span>）即 <code>Net income = 0</code>：
            <br><code>Contribution margin − Fixed costs = 0</code> ⇒ <code>Contribution margin = Fixed costs</code>
            <br><code>$0.15 × Q = $405,000</code> ⇒ <strong><code>Q = 2,700,000 units</code></strong>（第 (1) 问答案）。
          </li>
          <li><strong>换算销售额（第 (2) 问）：</strong>
            <br>方法一（课件做法）：<code>$0.50 × 2,700,000 units = $1,350,000</code>；
            <br>方法二（直接用 CM Ratio 验算）：<code>BEP($) = Fixed Costs ÷ CM Ratio = $405,000 ÷ 0.30 = $1,350,000</code>。两者完全一致！
          </li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>保本点指标</th><th>公式代入</th><th class="num">结果</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>(1) Break-even point in sales units</strong></td><td>$405,000 ÷ $0.15/bottle</td><td class="num"><strong>2,700,000 units</strong></td></tr>
              <tr><td><strong>(2) Break-even point in sales dollars</strong></td><td>2,700,000 × $0.50（或 $405,000 ÷ 30%）</td><td class="num"><strong>$1,350,000</strong></td></tr>
              <tr class="subtotal"><td>考场快速验算（BEP 时点验证）</td><td>CM = $1,350,000 × 30% = $405,000 = Fixed Costs</td><td class="num">Net Income = $0 ✓</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Unit CM × Q − FC = 0  ⇒  BEP (Units) = FC ÷ Unit CM = 2,700,000  |  BEP ($) = FC ÷ CM Ratio = $405,000 ÷ 0.30 = $1,350,000',
      trap: '算保本销量（units）分母用 Unit CM ($0.15)，算保本销售额（dollars）分母用 CM Ratio (30%)，切勿张冠李戴！'
    },
    {
      page: 58,
      title: '(d) 目标净利 $180,000 所需销售额（注意课件先跳讲 d 问！）',
      action: '⚠️ 顺序提醒：课件在此从 (b) 直接跳到 (d)！在方程右侧加入目标净利 $180,000，求得 Q = 3,900,000 瓶、Sales = $1,950,000',
      explainHtml: `
        <div class="callout warn">
          <strong>课件跳页提示（重要！）：</strong>原页（课件原页 68）红框直接是 <code>d. Determine the sales dollars required to earn net income of $180,000.</code>——老师把同属「解方程」的 <code>(b)</code> 与 <code>(d)</code> 放在一起连续讲，下一页 P59（原页 73）才回头讲 <code>(c)</code>！考试答题按题号顺序写清楚即可。
        </div>
        <ul>
          <li><strong>方程扩展：</strong>只需把保本点的 <code>= 0</code> 改为 <code>= $180,000</code>：
            <br><code>Contribution margin − Fixed costs = $180,000</code>
            <br><code>Contribution margin = Fixed costs + $180,000</code>
            <br><code>$0.15 × Q = $405,000 + $180,000 = $585,000</code>
            <br>⇒ <strong><code>Q = 3,900,000 units</code></strong>。
          </li>
          <li><strong>题目最终问的是 Sales Dollars：</strong><code>$0.50 × 3,900,000 units = $1,950,000</code>（亦可直接用 <code>($405,000 + $180,000) ÷ 30% = $1,950,000</code>）。</li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>目标利润反推与验算</th><th>算式</th><th class="num">金额 / 数量</th></tr>
            </thead>
            <tbody>
              <tr><td>所需总贡献毛益（Required CM）</td><td>Fixed Costs $405,000 + Target NI $180,000</td><td class="num">$585,000</td></tr>
              <tr><td>目标销售数量（Required Units）</td><td>$585,000 ÷ $0.15/bottle</td><td class="num">3,900,000 units</td></tr>
              <tr class="total"><td><strong>目标销售额（Required Sales Dollars）</strong></td><td>3,900,000 × $0.50（或 $585,000 ÷ 30%）</td><td class="num"><strong>$1,950,000</strong></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Required Sales ($) = (Fixed Costs + Target Net Income) ÷ CM Ratio = ($405,000 + $180,000) ÷ 0.30 = $1,950,000',
      trap: '两大失分点：① 分子漏加固定成本 $405,000，误算成 $180,000 ÷ 0.30；② 算出 Q = 3,900,000 units 就停笔，忘了 (d) 问要的是 sales dollars ($1,950,000)！'
    },
    {
      page: 59,
      title: '(c) 回到 c 问：贡献毛益率 30% 与安全边际率 25%',
      action: '补完 (c) 问：写出 CM Ratio = 30%，并用 ($1,800,000 − $1,350,000) ÷ $1,800,000 求得安全边际率 = 25%',
      explainHtml: `
        <p><strong>回到 (c) 问（课件原页 73）：</strong>红框要求 <code>Compute the contribution margin ratio and the margin of safety ratio. (Round to nearest full percent.)</code></p>
        <ul>
          <li><strong>前半问别漏答（Contribution Margin Ratio）：</strong>虽然课件此页只把算式聚焦在安全边际上（因为 CM Ratio 已在 P56 的表中算好），考场上作答 <code>(c)</code> 时<strong>必须明文写出</strong>：<code>Contribution margin ratio = $0.15 ÷ $0.50 = 30%</code>（或 <code>$540,000 ÷ $1,800,000 = 30%</code>）。</li>
          <li><strong>后半问（Margin of Safety）：</strong>
            <ul>
              <li><code>Margin of safety (in dollars)</code> = <code>Actual Sales − Break-even-point Sales</code> = <code>$1,800,000 − $1,350,000 = $450,000</code>。</li>
              <li><code>Margin of safety ratio</code> = <code>$450,000 ÷ $1,800,000 = 1/4 = 25%</code>。</li>
            </ul>
          </li>
          <li><strong>管理含义：</strong>在当前预计销售额 $1,800,000 下，就算销售下滑 <strong>$450,000</strong>（或下降 <strong>25%</strong>），公司依然不会出现亏损，是一条核心风险缓冲线（cushion）。</li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>(c) 问指标</th><th>计算公式</th><th class="num">结果</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Contribution Margin Ratio</strong></td><td>$0.15 ÷ $0.50（或 $540,000 ÷ $1,800,000）</td><td class="num"><strong>30%</strong></td></tr>
              <tr><td>Margin of Safety (in dollars)</td><td>Actual Sales $1,800,000 − BEP Sales $1,350,000</td><td class="num">$450,000</td></tr>
              <tr class="total"><td><strong>Margin of Safety Ratio</strong></td><td>$450,000 ÷ <strong>$1,800,000 (Actual Sales)</strong> = 1/4</td><td class="num"><strong>25%</strong></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'CM Ratio = Unit CM ÷ Price = 30%  |  MOS ($) = Actual Sales − BEP Sales = $450,000  |  MOS Ratio = MOS ($) ÷ Actual Sales = 25%',
      trap: '安全边际率的分母一定是 Actual / Expected Sales ($1,800,000)，绝对不能用 Break-even Sales ($1,350,000) 当分母（否则错成 33%）；也别漏答 c 问前半句的 CM Ratio (30%)！'
    }
  ],

  deepDive: {
    essenceHtml: `
      <h3>1. 传统 GAAP 利润表（职能分类） vs. CVP 利润表（性态分类）</h3>
      <p>这是期末考最核心的概念分水岭：两者最终的 <strong>Net Income 在产销平衡时完全相等</strong>，但中间成本归集维度截然不同，因而分别产生 <code>Gross Profit</code> 与 <code>Contribution Margin</code> 两个含义不同的中间指标。</p>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr><th>对比维度</th><th>Traditional GAAP Income Statement（传统利润表）</th><th>CVP Income Statement（本量利利润表）</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>使用对象</strong></td><td>对外披露（External Users：股东、债权人）</td><td>仅限<strong>内部管理决策</strong>（Internal Management）</td></tr>
            <tr><td><strong>成本分类逻辑</strong></td><td>按<strong>职能（Function）</strong>：Product Costs (COGS) vs. Period Costs (Operating Expenses)</td><td>按<strong>成本性态（Cost Behavior）</strong>：Variable Costs vs. Fixed Costs</td></tr>
            <tr><td><strong>核心中间利润</strong></td><td><strong>Gross Profit（毛利）</strong> = Sales − COGS（含固定制造费用）</td><td><strong>Contribution Margin（贡献毛益）</strong> = Sales − All Variable Costs（含变动销管费用）</td></tr>
            <tr><td><strong>变动销管费用位置</strong></td><td>放在毛利<strong>之下</strong>（属于 Operating Expenses）</td><td>移到贡献毛益<strong>之上</strong>（并入 Variable Costs）</td></tr>
            <tr><td><strong>固定制造费用位置</strong></td><td>计入 COGS，在毛利<strong>之上</strong>扣除</td><td>移到贡献毛益<strong>之下</strong>（并入 Fixed Costs）</td></tr>
            <tr><td><strong>Vargo 原例对照<br>(1,600 台, $800k)</strong></td><td>COGS $496k (DM+DL+Fixed MOH $40k) → GP $304k − OpEx $184k (Comm $24k+Sal $10k+CEO $150k) = <strong>NI $120k</strong></td><td>Var $480k (DM+DL+Comm $24k) → CM $320k − Fixed $200k (MOH $40k+Sal $10k+CEO $150k) = <strong>NI $120k</strong></td></tr>
          </tbody>
        </table>
      </div>

      <h3>2. CVP 五大核心公式互联体系（以 P18.3 B-Lite 为坐标）</h3>
      <div class="formula-box">① Unit CM = Unit Price − Unit VC = $0.50 − $0.35 = $0.15
② CM Ratio = Unit CM ÷ Unit Price = Total CM ÷ Sales = 1 − VC Ratio = 30%
③ BEP (Units) = Fixed Costs ÷ Unit CM = 2,700,000  |  BEP ($) = Fixed Costs ÷ CM Ratio = $1,350,000
④ Target Sales (Units) = (FC + Target NI) ÷ Unit CM  |  Target Sales ($) = (FC + Target NI) ÷ CM Ratio
⑤ Margin of Safety ($) = Actual/Expected Sales − BEP Sales  |  MOS Ratio = MOS ($) ÷ Actual/Expected Sales
★ 隐藏推论：At Break-Even, Contribution Margin = Fixed Costs；固定成本不变时 ΔNet Income = ΔSales × CM Ratio</div>
      <div class="callout tip">
        <strong>CVP 五大假设与 Relevant Range（W10-slides p.31 / W13 概念题）：</strong>① 相关范围内收入与成本呈线性；② 所有成本均可准确拆为变动与固定；③ 业务量是成本动因；④ 产销平衡（无存货变化）；⑤ 多产品时 Sales Mix 恒定。<br>
        <strong>Relevant Range（相关范围）</strong>指企业预期正常经营的业务量区间：只有在相关范围内，总固定成本才保持不变、单位变动成本才恒定！
      </div>

      <h3>3. High-Low Method（高低点法分解混合成本）</h3>
      <p>当考题出现水电费、维修费、制造费用等<strong>混合成本（Mixed Costs）</strong>时，必须先用高低点法拆出 <code>y = a + bx</code>，才能代入 CVP 公式！</p>
      <div class="callout danger">
        <strong>选点铁律（高频陷阱）：</strong>找 High 和 Low 两点时，<strong>必须按「最高 / 最低业务量（Activity Level）」选点</strong>，绝不能按最高 / 最低总成本选点！
      </div>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr><th colspan="4">课件原例：Metro Transit Company（6 个月巴士维修费，W10 p.26–28）</th></tr>
            <tr><th>观测月份</th><th class="num">Miles Driven (Activity)</th><th class="num">Total Cost ($)</th><th>高低点判定</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>January (Low)</strong></td><td class="num"><strong>20,000</strong></td><td class="num"><strong>$30,000</strong></td><td>最低业务量 → 选作 Low 点</td></tr>
            <tr><td>February / March / May / June</td><td class="num">30,000 ~ 43,000</td><td class="num">$42,000 ~ $61,000</td><td>中间观测点（不参与两点计算）</td></tr>
            <tr><td><strong>April (High)</strong></td><td class="num"><strong>50,000</strong></td><td class="num"><strong>$63,000</strong></td><td>最高业务量 → 选作 High 点</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Step 1 单位变动成本 (b)：</strong><code>($63,000 − $30,000) ÷ (50,000 − 20,000) = $33,000 ÷ 30,000 = $1.10 / mile</code></li>
        <li><strong>Step 2 固定成本 (a) 双向验算：</strong>高点 <code>$63,000 − 50,000 × $1.10 = $8,000</code>；低点 <code>$30,000 − 20,000 × $1.10 = $8,000</code>（必相等！）</li>
        <li><strong>Step 3 预测 45,000 miles 总成本：</strong><code>$8,000 + ($1.10 × 45,000) = $57,500</code>。</li>
      </ul>
    `,
    templateHtml: `
      <h3>考场标准答题模板：三栏式 CVP 利润表 + 图示读法</h3>
      <div class="callout en">
        <strong>一、CVP Income Statement 标准列报规范（P18.3 模板）：</strong>
        <ol>
          <li><strong>三行表头：</strong>Company Name / <code>CVP Income Statement (Estimated)</code> / <code>For the Year Ending ...</code></li>
          <li><strong>主体顺序：</strong><code>Sales</code> − <code>Variable expenses</code>（含 Variable COGS、Variable Selling、Variable Admin）= <code>Contribution margin</code> − <code>Fixed expenses</code>（含 Fixed MOH、Fixed Selling、Fixed Admin）= <code>Net income</code>。</li>
          <li><strong>三栏列示：</strong>题目要求列 <code>Per Unit</code> 和 <code>% of Sales</code> 时，这两栏仅填写至 <strong>Contribution margin</strong> 行并画双下划线；Fixed expenses 与 Net income 行留空。</li>
        </ol>
      </div>
      <div class="callout tip">
        <strong>二、CVP Graph 三线读图模板（W10-slides p.56 / HW Q14）：</strong>
        <br>横轴 = <strong>Units of Sales (Q)</strong>，纵轴 = <strong>Sales Dollars ($)</strong>。三条线分别为：① <strong>Sales Line</strong>（过原点，斜率 = 单价 P）；② <strong>Fixed-Cost Line</strong>（水平线，纵轴截距 = FC）；③ <strong>Total-Cost Line</strong>（纵轴截距 = FC，斜率 = 单位变动成本 V）。<strong>Sales Line 与 Total-Cost Line 交点即为 Break-Even Point</strong>：交点左侧为 Net Loss Area，右侧为 Net Income Area；垂直向下读横轴得 BEP Units，水平向左读纵轴得 BEP Sales ($)。
      </div>
    `,
    theoryQA: [
      {
        q: 'Explain the fundamental differences between a traditional GAAP income statement and a CVP income statement. Under what condition will both statements report the same net income?',
        qZh: '解释传统 GAAP 利润表与 CVP 利润表的根本区别；在什么条件下两者的净利润相同？',
        answerEn: 'A traditional GAAP income statement is prepared for external users and classifies costs by function (cost of goods sold vs. operating expenses) to report gross profit. In contrast, a CVP income statement is prepared strictly for internal management use and classifies all costs by cost behavior (variable vs. fixed) to report contribution margin. Specifically, variable selling and administrative expenses are deducted above contribution margin, while fixed manufacturing overhead is grouped with fixed operating expenses below contribution margin. Both statements report the exact same net income when there is no change in inventory levels (i.e., units produced equal units sold).',
        keyPointsZh: '① 对外 GAAP（按职能分 COGS vs OpEx，列示 Gross Profit）vs 对内 CVP（按性态分 Variable vs Fixed，列示 Contribution Margin）；② 指出变动销管费和固定制造费用位置互换；③ 产销相等/存货无变动时两者 Net Income 相同。'
      },
      {
        q: 'What do the contribution margin ratio and the margin of safety ratio tell management? Also explain why fixed costs are normally omitted from the "Per Unit" column on a CVP income statement.',
        qZh: '贡献毛益率与安全边际率分别向管理层传递什么信息？为什么 CVP 利润表的 Per Unit 栏通常不列固定成本？',
        answerEn: 'The contribution margin ratio measures the percentage of each sales dollar available to cover fixed costs and contribute to net income; when fixed costs remain unchanged, multiplying any increase in sales dollars by the CM ratio directly gives the expected increase in net income. The margin of safety ratio measures the percentage cushion by which actual or expected sales can decline before the company reaches the break-even point and begins incurring a loss (a higher ratio indicates lower operating risk). Fixed costs are omitted from the "Per Unit" column because total fixed costs remain constant within the relevant range, meaning fixed cost per unit varies inversely with volume and is valid only at one specific activity level.',
        keyPointsZh: '① CM Ratio = 每增加 $1 销售可用来补固定成本并增加利润的比例；② Margin of Safety Ratio = 跌至保本点前销售额可承受的最大下降百分比（安全缓冲）；③ 固定成本在相关范围内总额恒定、单位固定成本随销量反向变动，不能当作固定单价使用。'
      },
      {
        q: 'Define the "relevant range" in CVP analysis and explain why the high-low method must choose its high and low points based on activity level rather than total cost.',
        qZh: '解释 CVP 分析中“相关范围（Relevant Range）”的定义，并说明为何高低点法必须按业务量而非总成本选点。',
        answerEn: 'The relevant range is the normal or practical range of activity over which a company expects to operate during a period, within which both variable and fixed costs can be reasonably assumed to behave linearly (constant unit variable cost and constant total fixed costs). When applying the high-low method to separate mixed costs, managers must select the observations with the highest and lowest activity levels (such as units or machine hours) rather than highest or lowest total costs because total cost changes are driven by changes in activity. Picking points based on total cost when an outlier month occurs distorts the slope and produces inaccurate fixed and variable cost estimates.',
        keyPointsZh: '① Relevant Range = 正常经营业务量区间，是成本线性假设成立的前提；② 混合成本变化由业务量驱动，必须按最高/最低 Activity Level 选点，否则异常总成本点会扭曲斜率（Unit VC）和截距（Fixed Cost）。'
      }
    ]
  },

  mastery: {
    pitfalls: [
      {
        title: '误按 GAAP 职能分类编 CVP 利润表（漏掉变动销管或混入固定制造）',
        wrong: '直接把全部 COGS（含 Fixed MOH $280k）归入变动成本，把全部 Operating Expenses（含 Var Selling $70k 与 Var Admin $20k）归入固定成本。',
        right: 'CVP 按性态重分类：Variable = DM + DL + Var MOH ($1,170k) + Var Selling ($70k) + Var Admin ($20k) = $1,260k；Fixed = Fixed MOH ($280k) + Fixed Selling ($65k) + Fixed Admin ($60k) = $405k。',
        why: '职能分类算的是 Gross Profit，性态分类算的是 Contribution Margin；两类费用跨区混错会让 Unit CM 和 BEP 全盘出错。'
      },
      {
        title: '安全边际率（Margin of Safety Ratio）分母用错成 Break-Even Sales',
        wrong: '用安全边际 $450,000 ÷ 保本销售额 $1,350,000 = 33.33%。',
        right: '分母必须是 Actual (or Expected) Sales！即 $450,000 ÷ $1,800,000 = 25%。',
        why: '安全边际率回答的是“现有（或预期）销售额最多可以下跌多少百分比而不亏损”，基数当然是 Actual/Expected Sales。'
      },
      {
        title: '高低点法错按“最高 / 最低总成本”选点',
        wrong: '看到数据表中某月 Total Cost 最高（哪怕业务量不是最高），就拿该月做 High 点代入计算。',
        right: '先扫描 Activity Level（如产量、里程、机器工时）锁定真正最高与最低业务量的两个月，再取这两个月各自对应的 Total Cost 相减。',
        why: '只有变动成本随业务量变化；若某月因偶然开销导致总成本偏高但业务量不大，按总成本选点会算错单位变动成本。'
      },
      {
        title: '目标利润公式分子漏加固定成本，或“数量 / 金额”分母除反',
        wrong: '求目标净利 $180,000 所需销售额时直接算 $180,000 ÷ 30% = $600,000；或求销售额却除以 Unit CM ($0.15)。',
        right: '必须先补齐固定成本再赚钱：Required Sales ($) = (Fixed Costs $405,000 + Target NI $180,000) ÷ CM Ratio 0.30 = $1,950,000。',
        why: '除以 Unit CM 得 Units（瓶/件），除以 CM Ratio 得 Sales Dollars（美元）；且贡献毛益必须先覆盖全部 Fixed Costs 才能剩下净利润。'
      },
      {
        title: '误以为盈亏平衡点的 Contribution Margin 为 $0，或漏答 P18.3(c) 前半问',
        wrong: '看到 Break-Even 利润为零就答 CM = $0；或在 P18.3(c) 照抄 P59 幻灯片只写 MOS Ratio = 25%，忘了写 CM Ratio = 30%。',
        right: '盈亏平衡点满足 CM − FC = $0 ⇒ CM = Total Fixed Costs（如本题保本时 CM = $405,000）；回答 P18.3(c) 必须同时写明 CM Ratio = 30% 与 MOS Ratio = 25%。',
        why: '考题小问往往一问两小点，完整写清两个百分比才能拿满该小问全部分数。'
      }
    ],
    variations: [
      {
        scenario: '考场高频变形 1：先用高低点法分解混合制造费用（Mixed MOH），再串联做 CVP 全套分析',
        solutionHtml: `
          <p><strong>题型特征：</strong>题干不直接给出 Variable MOH 和 Fixed MOH，而是给出过去 4 个季度的产量与总 MOH 表，同时给出单价、DM/DL、变动佣金及固定销管费（参考自编强化题 Harbour Tech 模式）。</p>
          <ol>
            <li><strong>先按业务量（Units）找高低点：</strong>切忌选成本最高但产量非最高的月份！算出 <code>Var MOH/unit = (Cost_High − Cost_Low) ÷ (Units_High − Units_Low)</code>，再回代求 <code>Fixed MOH</code>。</li>
            <li><strong>并入 CVP 总成本：</strong>
              <ul>
                <li><code>Total Unit VC</code> = DM/unit + DL/unit + Var Selling/unit + <strong>拆出的 Var MOH/unit</strong></li>
                <li><code>Total Fixed Costs</code> = Fixed S&amp;A + <strong>拆出的 Fixed MOH</strong></li>
              </ul>
            </li>
            <li><strong>无缝接轨 CVP：</strong>用新算出的 Unit CM、CM Ratio 与 Total Fixed Costs 求 BEP、Target Sales 与 Margin of Safety。</li>
          </ol>
        `
      },
      {
        scenario: '考场高频变形 2：题目给出所得税税率 t（如 25%），要求「税后目标净利润（After-Tax Target Net Income）」所需销售额',
        solutionHtml: `
          <p><strong>核心换算公式：</strong>因为贡献毛益扣固定成本得到的是<strong>税前利润（Pre-Tax Income）</strong>，必须先把税后目标净利还原为税前：</p>
          <div class="formula-box">Required Pre-Tax Income = Target After-Tax Net Income ÷ (1 − Tax Rate)
Required Sales ($) = [Fixed Costs + Target After-Tax NI ÷ (1 − t)] ÷ CM Ratio</div>
          <p><strong>套用 Jorge (B-Lite) 演示：</strong>假设税率 <code>t = 25%</code>，管理层希望赚取<strong>税后</strong>净利润 <code>$135,000</code>：</p>
          <ul>
            <li>税前所需利润 = <code>$135,000 ÷ (1 − 0.25) = $180,000</code>；</li>
            <li>所需销售额 = <code>($405,000 + $180,000) ÷ 30% = $1,950,000</code>（3,900,000 瓶）！</li>
            <li><strong>逆向验算：</strong>销售额 $1,950,000 × 30% CM Ratio = CM $585,000 − FC $405,000 = 税前利润 $180,000 − 25% 所得税 ($45,000) = 税后净利 $135,000 ✓。</li>
          </ul>
        `
      },
      {
        scenario: '考场高频变形 3：逆推反求（已知 BEP 销售额与 FC 求 CM Ratio）或方案对比（涨价 vs 降底薪改提成）',
        solutionHtml: `
          <p><strong>技巧 A（HW Q16 逆推法）：</strong>若题目已知 <code>BEP Sales = $500,000</code> 与 <code>Fixed Costs = $180,000</code>，问赚 $90,000 需多少销售额？利用保本点恒等式 <code>CM = FC</code>，秒算 <code>CM Ratio = $180,000 ÷ $500,000 = 36%</code>，再算 <code>($180,000 + $90,000) ÷ 36% = $750,000</code>！</p>
          <p><strong>技巧 B（HW P18.4 方案对比）：</strong>① 涨价会同时提高分子（CM）与分母（Sales），须重新计算新的 <code>CM Ratio</code>；② 把固定销售底薪改为销售佣金会<strong>同时降低 Fixed Costs 并降低 CM Ratio</strong>，需要分别重算新 BEP 并选 BEP 更低的方案。</p>
        `
      }
    ],
    workedSolutionTitle: 'P18.3 Jorge Company (B-Lite) 完整规范解答（(a)–(d) 全套 · 点击顶部「遮住数字 M」自测）',
    workedSolutionHtml: `
      <p><strong>前置推导：</strong>Sales volume = $1,800,000 ÷ $0.50 = <span class="num-mask">3,600,000</span> bottles.</p>
      <p><strong>(a) CVP Income Statement（三栏标准格式）：</strong></p>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr><th colspan="5">JORGE COMPANY — CVP Income Statement (Estimated) · For the Year Ending December 31, 2025</th></tr>
            <tr><th>Item</th><th class="num">Detail ($)</th><th class="num">Total ($)</th><th class="num">Per Unit</th><th class="num">Percent of Sales</th></tr>
          </thead>
          <tbody>
            <tr><td>Sales (<span class="num-mask">3,600,000</span> × $0.50)</td><td class="num"></td><td class="num"><span class="num-mask">$1,800,000</span></td><td class="num"><span class="num-mask">$0.50</span></td><td class="num">100%</td></tr>
            <tr><td><strong>Variable expenses</strong></td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Cost of goods sold*</td><td class="num"><span class="num-mask">$1,170,000</span></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Selling expenses</td><td class="num"><span class="num-mask">70,000</span></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Administrative expenses</td><td class="num"><span class="num-mask">20,000</span></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
            <tr class="subtotal"><td class="indent-1">Total variable expenses</td><td class="num"></td><td class="num"><span class="num-mask">1,260,000</span></td><td class="num"><span class="num-mask">0.35</span></td><td class="num"><span class="num-mask">70%</span></td></tr>
            <tr class="subtotal"><td><strong>Contribution margin</strong></td><td class="num"></td><td class="num"><strong><span class="num-mask">540,000</span></strong></td><td class="num"><strong><span class="num-mask">0.15</span></strong></td><td class="num"><strong><span class="num-mask">30%</span></strong></td></tr>
            <tr><td><strong>Fixed expenses</strong></td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Manufacturing overhead</td><td class="num"><span class="num-mask">280,000</span></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Selling expenses</td><td class="num"><span class="num-mask">65,000</span></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Administrative expenses</td><td class="num"><span class="num-mask">60,000</span></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
            <tr class="subtotal"><td class="indent-1">Total fixed expenses</td><td class="num"></td><td class="num"><span class="num-mask">405,000</span></td><td class="num"></td><td class="num"></td></tr>
            <tr class="total"><td><strong>Net income</strong></td><td class="num"></td><td class="num"><strong><span class="num-mask">$135,000</span></strong></td><td class="num"></td><td class="num"></td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin-top:4px;">*Direct materials $430,000 + direct labor $360,000 + variable manufacturing overhead $380,000 = <span class="num-mask">$1,170,000</span>.</p>

      <p><strong>(b) Break-even point:</strong></p>
      <ul>
        <li><strong>(1) Sales units:</strong> <code>$0.50Q − $0.35Q − $405,000 = $0</code> ⇒ <code>$0.15Q = $405,000</code> ⇒ <strong><span class="num-mask">2,700,000 units</span></strong></li>
        <li><strong>(2) Sales dollars:</strong> <code>2,700,000 × $0.50</code> (or <code>$405,000 ÷ 30%</code>) = <strong><span class="num-mask">$1,350,000</span></strong></li>
      </ul>

      <p><strong>(c) Contribution margin ratio &amp; Margin of safety ratio:</strong></p>
      <ul>
        <li><strong>Contribution margin ratio:</strong> <code>($0.50 − $0.35) ÷ $0.50</code> (or <code>$540,000 ÷ $1,800,000</code>) = <strong><span class="num-mask">30%</span></strong></li>
        <li><strong>Margin of safety (in dollars):</strong> <code>$1,800,000 − $1,350,000</code> = <strong><span class="num-mask">$450,000</span></strong></li>
        <li><strong>Margin of safety ratio:</strong> <code>$450,000 ÷ $1,800,000</code> = <strong><span class="num-mask">25%</span></strong></li>
      </ul>

      <p><strong>(d) Sales dollars required to earn net income of $180,000:</strong></p>
      <ul>
        <li><code>$0.15Q = $405,000 + $180,000 = $585,000</code> ⇒ <code>Q = <span class="num-mask">3,900,000 units</span></code></li>
        <li><strong>Required sales dollars:</strong> <code>3,900,000 × $0.50</code> (or <code>$585,000 ÷ 30%</code>) = <strong><span class="num-mask">$1,950,000</span></strong></li>
      </ul>
    `
  },

  lab: {
    title: 'CVP 敏感度与利润模拟器（联动 CVP 图与经营杠杆）',
    desc: '预填 Jorge Company (B-Lite) 完整数据，可自由调节单价、单位变动成本、固定成本、预期销量、目标利润与所得税率，实时重算三栏 CVP 利润表、BEP、安全边际、经营杠杆倍数与动态 CVP 折线图。',
    render: function (mountEl) {
      if (!mountEl) return;

      var PRESETS = [
        {
          id: 'b-lite',
          label: 'P18.3 B-Lite 原题',
          price: 0.50,
          uvc: 0.35,
          fc: 405000,
          units: 3600000,
          targetNi: 180000,
          taxRate: 0
        },
        {
          id: 'price-up',
          label: '涨价 10% ($0.55)',
          price: 0.55,
          uvc: 0.35,
          fc: 405000,
          units: 3600000,
          targetNi: 180000,
          taxRate: 0
        },
        {
          id: 'high-dol',
          label: '高固定杠杆测试',
          price: 0.50,
          uvc: 0.25,
          fc: 765000,
          units: 3600000,
          targetNi: 180000,
          taxRate: 0
        },
        {
          id: 'after-tax',
          label: '含 25% 所得税变体',
          price: 0.50,
          uvc: 0.35,
          fc: 405000,
          units: 3600000,
          targetNi: 135000,
          taxRate: 25
        }
      ];

      var state = {
        activePreset: 'b-lite',
        price: 0.50,
        uvc: 0.35,
        fc: 405000,
        units: 3600000,
        targetNi: 180000,
        taxRate: 0
      };

      function fmtMoney(val, dec) {
        var d = typeof dec === 'number' ? dec : 0;
        var abs = Math.abs(val);
        var str = abs.toLocaleString('en-US', {
          minimumFractionDigits: d,
          maximumFractionDigits: d
        });
        return val < 0 ? '($' + str + ')' : '$' + str;
      }

      function fmtUnits(val) {
        if (!isFinite(val)) return '—';
        if (Math.abs(val - Math.round(val)) < 1e-4) {
          return Math.round(val).toLocaleString('en-US');
        }
        return val.toLocaleString('en-US', { maximumFractionDigits: 1 });
      }

      function fmtShortDollar(v) {
        var abs = Math.abs(v);
        var sign = v < 0 ? '-' : '';
        if (abs >= 1000000) return sign + '$' + (abs / 1000000).toFixed(1) + 'M';
        if (abs >= 1000) return sign + '$' + (abs / 1000).toFixed(0) + 'k';
        return sign + '$' + Math.round(abs);
      }

      function fmtShortUnits(q) {
        if (q >= 1000000) return (q / 1000000).toFixed(1) + 'M';
        if (q >= 1000) return (q / 1000).toFixed(0) + 'k';
        return String(Math.round(q));
      }

      mountEl.innerHTML =
        '<div class="lab-pills" data-role="presets"></div>' +
        '<div class="lab-controls">' +
          '<div class="lab-field">' +
            '<label>单价 Unit Price ($)</label>' +
            '<input type="number" step="0.01" min="0.05" max="1000" data-key="price">' +
            '<input type="range" step="0.01" min="0.20" max="1.20" data-range="price">' +
          '</div>' +
          '<div class="lab-field">' +
            '<label>单位变动成本 Unit VC ($)</label>' +
            '<input type="number" step="0.01" min="0" max="999" data-key="uvc">' +
            '<input type="range" step="0.01" min="0.05" max="0.90" data-range="uvc">' +
          '</div>' +
          '<div class="lab-field">' +
            '<label>总固定成本 Fixed Costs ($)</label>' +
            '<input type="number" step="5000" min="0" max="5000000" data-key="fc">' +
            '<input type="range" step="15000" min="100000" max="1000000" data-range="fc">' +
          '</div>' +
          '<div class="lab-field">' +
            '<label>实际/预期销量 Units</label>' +
            '<input type="number" step="100000" min="10000" max="20000000" data-key="units">' +
            '<input type="range" step="100000" min="1000000" max="6000000" data-range="units">' +
          '</div>' +
          '<div class="lab-field">' +
            '<label>目标净利润 Target NI ($)</label>' +
            '<input type="number" step="10000" min="0" max="5000000" data-key="targetNi">' +
            '<input type="range" step="15000" min="0" max="500000" data-range="targetNi">' +
          '</div>' +
          '<div class="lab-field">' +
            '<label>所得税率 Tax Rate (%)</label>' +
            '<select data-key="taxRate">' +
              '<option value="0">0%（B-Lite 原题不计税）</option>' +
              '<option value="20">20%（税后利润变体）</option>' +
              '<option value="25">25%（税后利润变体）</option>' +
              '<option value="30">30%（税后利润变体）</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
        '<div class="lab-kpi-grid" data-role="kpis"></div>' +
        '<div class="lab-out" data-role="out"></div>';

      var presetsEl = mountEl.querySelector('[data-role="presets"]');
      var kpisEl = mountEl.querySelector('[data-role="kpis"]');
      var outEl = mountEl.querySelector('[data-role="out"]');

      function renderPresets() {
        presetsEl.innerHTML = PRESETS.map(function (p) {
          var cls = 'lab-pill' + (state.activePreset === p.id ? ' active' : '');
          return '<button type="button" class="' + cls + '" data-preset="' + p.id + '">' + p.label + '</button>';
        }).join('');
      }

      function syncInputs() {
        ['price', 'uvc', 'fc', 'units', 'targetNi', 'taxRate'].forEach(function (k) {
          var el = mountEl.querySelector('[data-key="' + k + '"]');
          if (el) el.value = state[k];
          var rEl = mountEl.querySelector('[data-range="' + k + '"]');
          if (rEl) {
            var num = Number(state[k]);
            if (num >= Number(rEl.min) && num <= Number(rEl.max)) rEl.value = num;
          }
        });
      }

      function buildCvpSvg(price, uvc, fc, units, bepUnits, reqUnits) {
        var maxQ = Math.max(units * 1.25, bepUnits * 1.45, reqUnits * 1.15, 1000);
        var maxY = Math.max(price * maxQ, fc + uvc * maxQ, fc * 1.4);
        var W = 540, H = 220;
        var padL = 56, padR = 22, padT = 18, padB = 34;
        var plotW = W - padL - padR;
        var plotH = H - padT - padB;
        var xOf = function (q) { return padL + (q / maxQ) * plotW; };
        var yOf = function (y) { return padT + plotH - (y / maxY) * plotH; };

        var bepSales = price * bepUnits;
        var curSales = price * units;
        var curTc = fc + uvc * units;

        var x0 = xOf(0), xMax = xOf(maxQ);
        var y0 = yOf(0), yFc = yOf(fc);
        var yRevEnd = yOf(price * maxQ);
        var yTcEnd = yOf(fc + uvc * maxQ);
        var xBep = xOf(bepUnits), yBep = yOf(bepSales);
        var xCur = xOf(units), yCurSales = yOf(curSales), yCurTc = yOf(curTc);

        var svg =
          '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block;margin-top:10px;border:1px solid var(--line);border-radius:8px;background:var(--paper-alt);" aria-label="CVP Graph">' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="var(--line-strong)" stroke-width="1.2"/>' +
          '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--line-strong)" stroke-width="1.2"/>';

        // Fixed Cost line
        svg += '<line x1="' + x0 + '" y1="' + yFc.toFixed(1) + '" x2="' + xMax + '" y2="' + yFc.toFixed(1) + '" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="5,4"/>';
        // Total Cost line
        svg += '<line x1="' + x0 + '" y1="' + yFc.toFixed(1) + '" x2="' + xMax + '" y2="' + yTcEnd.toFixed(1) + '" stroke="var(--amber)" stroke-width="2.2"/>';
        // Sales line
        svg += '<line x1="' + x0 + '" y1="' + y0.toFixed(1) + '" x2="' + xMax + '" y2="' + yRevEnd.toFixed(1) + '" stroke="var(--blue)" stroke-width="2.4"/>';

        // Current volume vertical indicator & profit gap
        svg += '<line x1="' + xCur.toFixed(1) + '" y1="' + Math.min(yCurSales, yCurTc).toFixed(1) + '" x2="' + xCur.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--ok)" stroke-width="1.4" stroke-dasharray="3,3"/>';
        svg += '<circle cx="' + xCur.toFixed(1) + '" cy="' + yCurSales.toFixed(1) + '" r="3.5" fill="var(--ok)"/>';

        // BEP point & projections
        if (bepUnits > 0 && bepUnits <= maxQ) {
          svg += '<line x1="' + xBep.toFixed(1) + '" y1="' + yBep.toFixed(1) + '" x2="' + xBep.toFixed(1) + '" y2="' + (H - padB) + '" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="3,3"/>';
          svg += '<line x1="' + padL + '" y1="' + yBep.toFixed(1) + '" x2="' + xBep.toFixed(1) + '" y2="' + yBep.toFixed(1) + '" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="3,3"/>';
          svg += '<circle cx="' + xBep.toFixed(1) + '" cy="' + yBep.toFixed(1) + '" r="5" fill="var(--brand)"/>';
          svg += '<text x="' + Math.min(xBep + 6, W - 125).toFixed(1) + '" y="' + Math.max(yBep - 8, padT + 12).toFixed(1) + '" fill="var(--brand)" font-size="11" font-weight="700">BEP (' + fmtShortUnits(bepUnits) + ', ' + fmtShortDollar(bepSales) + ')</text>';
        }

        // Axis labels & legend
        svg += '<text x="6" y="' + (yFc + 4).toFixed(1) + '" fill="var(--muted)" font-size="10.5">' + fmtShortDollar(fc) + '</text>';
        svg += '<text x="6" y="' + (padT + 10) + '" fill="var(--muted)" font-size="10.5">' + fmtShortDollar(maxY) + '</text>';
        svg += '<text x="' + (padL + 2) + '" y="' + (H - 12) + '" fill="var(--muted)" font-size="10.5">0</text>';
        svg += '<text x="' + xCur.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" fill="var(--ok)" font-size="10.5" font-weight="700">当前 ' + fmtShortUnits(units) + '</text>';
        svg += '<text x="' + (W - padR) + '" y="' + (H - 12) + '" text-anchor="end" fill="var(--muted)" font-size="10.5">Q (' + fmtShortUnits(maxQ) + ')</text>';

        // Compact legend top-left
        svg += '<text x="' + (padL + 10) + '" y="' + (padT + 12) + '" fill="var(--blue)" font-size="10.5" font-weight="700">― Sales</text>';
        svg += '<text x="' + (padL + 64) + '" y="' + (padT + 12) + '" fill="var(--amber)" font-size="10.5" font-weight="700">― Total Cost</text>';
        svg += '<text x="' + (padL + 144) + '" y="' + (padT + 12) + '" fill="var(--muted)" font-size="10.5">- - Fixed Cost</text>';
        svg += '</svg>';
        return svg;
      }

      function computeAndRender() {
        var price = Math.max(0.01, Number(state.price) || 0.50);
        var uvc = Math.max(0, Number(state.uvc) || 0);
        var fc = Math.max(0, Number(state.fc) || 0);
        var units = Math.max(1, Math.round(Number(state.units) || 1));
        var targetNi = Math.max(0, Number(state.targetNi) || 0);
        var taxRate = Math.max(0, Math.min(80, Number(state.taxRate) || 0));

        var ucm = Number((price - uvc).toFixed(6));
        var cmRatio = ucm / price;
        var vcRatio = uvc / price;
        var sales = price * units;
        var totalVc = uvc * units;
        var totalCm = sales - totalVc;
        var preTaxNi = totalCm - fc;
        var taxAmt = preTaxNi > 0 ? preTaxNi * (taxRate / 100) : 0;
        var netIncome = preTaxNi - taxAmt;

        if (ucm <= 0) {
          kpisEl.innerHTML =
            '<div class="lab-kpi"><div class="kpi-label">Unit CM / CM Ratio</div><div class="kpi-val" style="color:var(--red);">' + fmtMoney(ucm, 2) + '</div><div class="kpi-sub">售价必须高于单位变动成本</div></div>' +
            '<div class="lab-kpi"><div class="kpi-label">当前税前净亏损</div><div class="kpi-val" style="color:var(--red);">' + fmtMoney(preTaxNi) + '</div><div class="kpi-sub">无法达到盈亏平衡点</div></div>';
          outEl.innerHTML = '<div class="callout danger"><strong>警告：</strong>当 Unit Selling Price ≤ Unit Variable Cost 时，每多卖一件反而扩大亏损，不存在正的盈亏平衡点。请调高单价或降低单位变动成本。</div>';
          return;
        }

        var bepUnits = fc / ucm;
        var bepDollars = fc / cmRatio;
        var reqPreTaxNi = taxRate > 0 ? targetNi / (1 - taxRate / 100) : targetNi;
        var reqUnits = (fc + reqPreTaxNi) / ucm;
        var reqDollars = (fc + reqPreTaxNi) / cmRatio;
        var mosDollars = sales - bepDollars;
        var mosRatio = (mosDollars / sales) * 100;
        var dol = preTaxNi > 0 ? totalCm / preTaxNi : Infinity;

        kpisEl.innerHTML =
          '<div class="lab-kpi">' +
            '<div class="kpi-label">Unit CM &amp; CM Ratio</div>' +
            '<div class="kpi-val">' + fmtMoney(ucm, 2) + ' · ' + (cmRatio * 100).toFixed(1) + '%</div>' +
            '<div class="kpi-sub">变动成本率 ' + (vcRatio * 100).toFixed(1) + '%</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">Break-Even Point (BEP)</div>' +
            '<div class="kpi-val">' + fmtUnits(bepUnits) + ' 瓶</div>' +
            '<div class="kpi-sub">保本销售额 ' + fmtMoney(bepDollars) + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">Target Sales (' + (taxRate > 0 ? '税后 ' : 'NI ') + fmtMoney(targetNi) + ')</div>' +
            '<div class="kpi-val">' + fmtMoney(reqDollars) + '</div>' +
            '<div class="kpi-sub">需销量 ' + fmtUnits(reqUnits) + ' 瓶' + (taxRate > 0 ? '（折算税前 ' + fmtMoney(reqPreTaxNi) + '）' : '') + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">Margin of Safety (安全边际)</div>' +
            '<div class="kpi-val" style="color:' + (mosDollars >= 0 ? 'var(--ok)' : 'var(--red)') + ';">' + mosRatio.toFixed(1) + '%</div>' +
            '<div class="kpi-sub">缓冲空间 ' + fmtMoney(mosDollars) + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">当前 Net Income &amp; 经营杠杆</div>' +
            '<div class="kpi-val" style="color:' + (netIncome >= 0 ? 'var(--ok)' : 'var(--red)') + ';">' + fmtMoney(netIncome) + '</div>' +
            '<div class="kpi-sub">' + (isFinite(dol) ? 'DOL = ' + dol.toFixed(2) + 'x（销量±10% → 税前利润±' + (dol * 10).toFixed(1) + '%）' : '当前处于保本或亏损区') + '</div>' +
          '</div>';

        var taxRowHtml = taxRate > 0
          ? '<tr><td>Income tax expense (' + taxRate + '%)</td><td class="num">' + fmtMoney(taxAmt) + '</td><td class="num">—</td><td class="num">—</td></tr>' +
            '<tr class="total"><td><strong>Net income (After-Tax)</strong></td><td class="num"><strong>' + fmtMoney(netIncome) + '</strong></td><td class="num">—</td><td class="num">—</td></tr>'
          : '<tr class="total"><td><strong>Net income</strong></td><td class="num"><strong>' + fmtMoney(preTaxNi) + '</strong></td><td class="num">—</td><td class="num">—</td></tr>';

        outEl.innerHTML =
          '<div class="table-wrap">' +
            '<table class="fin-table">' +
              '<thead>' +
                '<tr><th>模拟 CVP 利润表（销量 ' + units.toLocaleString('en-US') + ' units）</th><th class="num">Total ($)</th><th class="num">Per Unit</th><th class="num">% of Sales</th></tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr><td>Sales</td><td class="num">' + fmtMoney(sales) + '</td><td class="num">' + fmtMoney(price, 2) + '</td><td class="num">100.0%</td></tr>' +
                '<tr><td>Variable expenses</td><td class="num">' + fmtMoney(totalVc) + '</td><td class="num">' + fmtMoney(uvc, 2) + '</td><td class="num">' + (vcRatio * 100).toFixed(1) + '%</td></tr>' +
                '<tr class="subtotal"><td><strong>Contribution margin</strong></td><td class="num"><strong>' + fmtMoney(totalCm) + '</strong></td><td class="num"><strong>' + fmtMoney(ucm, 2) + '</strong></td><td class="num"><strong>' + (cmRatio * 100).toFixed(1) + '%</strong></td></tr>' +
                '<tr><td>Fixed expenses</td><td class="num">' + fmtMoney(fc) + '</td><td class="num">—</td><td class="num">—</td></tr>' +
                (taxRate > 0 ? '<tr class="subtotal"><td>Pre-tax income</td><td class="num">' + fmtMoney(preTaxNi) + '</td><td class="num">—</td><td class="num">—</td></tr>' : '') +
                taxRowHtml +
              '</tbody>' +
            '</table>' +
          '</div>' +
          buildCvpSvg(price, uvc, fc, units, bepUnits, reqUnits) +
          '<p style="margin:8px 0 0;font-size:12.5px;color:var(--muted);"><strong>经营杠杆直觉：</strong>当前固定成本占成本结构比重越高，保本点越高（需卖更多才回本），但一旦跨越保本点，每增卖 1 瓶多赚 ' + fmtMoney(ucm, 2) + '（CM Ratio ' + (cmRatio * 100).toFixed(1) + '%），利润增速是销量增速的 ' + (isFinite(dol) ? dol.toFixed(2) + ' 倍' : '—') + '！</p>';
      }

      presetsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-preset]');
        if (!btn) return;
        var id = btn.getAttribute('data-preset');
        var found = PRESETS.find(function (p) { return p.id === id; });
        if (!found) return;
        state.activePreset = found.id;
        state.price = found.price;
        state.uvc = found.uvc;
        state.fc = found.fc;
        state.units = found.units;
        state.targetNi = found.targetNi;
        state.taxRate = found.taxRate;
        renderPresets();
        syncInputs();
        computeAndRender();
      });

      mountEl.addEventListener('input', function (e) {
        var k = e.target.getAttribute('data-key') || e.target.getAttribute('data-range');
        if (!k) return;
        state[k] = Number(e.target.value);
        state.activePreset = '';
        renderPresets();
        syncInputs();
        computeAndRender();
      });

      mountEl.addEventListener('change', function (e) {
        var k = e.target.getAttribute('data-key');
        if (!k) return;
        state[k] = Number(e.target.value);
        state.activePreset = '';
        renderPresets();
        syncInputs();
        computeAndRender();
      });

      renderPresets();
      syncInputs();
      computeAndRender();
    }
  }
};


/* ----------------------------------------------------------------------------
 * Topic 7: 资本预算 (Capital Budgeting)
 * ---------------------------------------------------------------------------- */
window.AF5108_TOPICS.t7 = {
  id: 't7',
  num: 7,
  name: '资本预算',
  nameEn: 'Planning for Capital Investments (Capital Budgeting)',
  sourceLabel: 'In-class tutorial · E25.11 (Drake Corporation) · P61–P65',
  examWeight: '★★★★★ 期末必考核心（W13 p.52–65 大题实演）',
  oneLiner: 'Payback 与 NPV 必须用「净现金流（Cash Flows）」，唯有 ARR 用「净利润（Net Income）」；等额年金查 PVA 表、单笔/不等额查 PV of $1 表，NPV ≥ 0 或 IRR ≥ 要求报酬率即接受。',
  examTimeTip: '建议用时 30 分钟；做题先确认给的是 Cash Flows 还是 Net Income（若是 Net Income 要加回年折旧！），查考场 4 位小数 PV 表并用直尺对齐行(n)与列(i%)。',

  phases: [
    { id: 't7-p1', label: '审题：区分现金流与净利 (P61)', startSlideIdx: 0, endSlideIdx: 0 },
    { id: 't7-p2', label: '(a) 回收期 & 补讲 (b) ARR (P62)', startSlideIdx: 1, endSlideIdx: 1 },
    { id: 't7-p3', label: '4 位 vs 5 位 PV 表查表 (P63)', startSlideIdx: 2, endSlideIdx: 2 },
    { id: 't7-p4', label: '(c) 逐年折现与 NPV 决策 (P64–P65)', startSlideIdx: 3, endSlideIdx: 4 }
  ],

  slides: [
    {
      page: 61,
      title: 'E25.11 原题：Drake Corporation 四列数据与三小问拆解',
      action: '锁定初始投资 $105,000、折现率 11%、末期残值 $0，严格区分 Annual Cash Flows 与 Annual Net Income 的用途',
      explainHtml: `
        <p><strong>原题信息（课件原页 82）：</strong>Drake Corporation 评估一个 5 年期投资项目：Initial cost = <strong>$105,000</strong>，要求报酬率（Target rate of return）= <strong>11%</strong>，现金流在每年年末发生，<strong>第 5 年末无残值（$0）</strong>。</p>
        <ul>
          <li><strong>看懂三列数字的不同分工（极易混淆！）：</strong>
            <ol>
              <li><code>Book Value</code>（$70k, $42k, $21k, $7k, $0）：表示若提前在各年末变现可收回的账面残值——因为项目持有满 5 年且末期残值为 0，本题计算 <strong>(a)(b)(c) 均不用这列</strong>！</li>
              <li><code>Annual Cash Flows</code>（$45k, $40k, $35k, $30k, $25k）：用于计算 <strong>(a) Cash Payback Period</strong> 与 <strong>(c) Net Present Value</strong>（且各年金额不等！）。</li>
              <li><code>Annual Net Income</code>（$10k, $12k, $14k, $16k, $18k）：<strong>仅用于计算 (b) Annual Rate of Return (ARR)</strong>！</li>
            </ol>
          </li>
          <li><strong>重要补漏预警：</strong>原图红框只框了 <code>a.</code> 与 <code>c.</code>，<strong>老师在接下来的课件（P62–P65）直接跳过了 <code>b. What is the annual rate of return for the investment?</code></strong>！我们在下一页（P62）以及精讲/答案区已为你完整补齐 <code>(b)</code> 的满分计算！</li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>Year</th><th class="num">Book Value (不用)</th><th class="num">Annual Cash Flows → (a) &amp; (c)</th><th class="num">Annual Net Income → 仅 (b) ARR</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td class="num">$70,000</td><td class="num">$45,000</td><td class="num">$10,000</td></tr>
              <tr><td>2</td><td class="num">42,000</td><td class="num">40,000</td><td class="num">12,000</td></tr>
              <tr><td>3</td><td class="num">21,000</td><td class="num">35,000</td><td class="num">14,000</td></tr>
              <tr><td>4</td><td class="num">7,000</td><td class="num">30,000</td><td class="num">16,000</td></tr>
              <tr><td>5</td><td class="num">0</td><td class="num">25,000</td><td class="num">18,000</td></tr>
              <tr class="subtotal"><td>合计 / 说明</td><td class="num">期末残值 = $0</td><td class="num">5 年现金流总计 $175,000</td><td class="num">5 年净利合计 $70,000（年均 $14k）</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Payback & NPV → Use Annual Cash Flows ($45k..$25k)  |  ARR → Use Annual Net Income ($10k..$18k)',
      trap: '千万不要拿 Annual Net Income ($10k..$18k) 去算回收期或 NPV，也不要拿 Annual Cash Flows ($45k..$25k) 去算 ARR！'
    },
    {
      page: 62,
      title: '(a) 不等额现金流回收期 = 2.57 年（含补讲跳过项 (b) ARR）',
      action: '用红框 $105,000 与蓝框前三年的现金流逐年累加算出 (a) = 2.57 年，同时补齐课件跳过的 (b) ARR = 26.67%',
      explainHtml: `
        <p><strong>Part (a) 现金回收期（课件原页 83）：</strong></p>
        <ul>
          <li><strong>红框 &amp; 蓝框定位：</strong>红框标出初始成本 <code>$105,000</code>；蓝框圈出第 1–3 年的现金流（<code>$45,000</code>、<code>$40,000</code>、<code>$35,000</code>）。</li>
          <li><strong>逐年累计过程：</strong>第 1 年末累计收回 <code>$45,000</code>；第 2 年末累计收回 <code>$45,000 + $40,000 = $85,000</code>（仍差 <code>$20,000</code>）；第 3 年末累计达 <code>$120,000 &gt; $105,000</code>，说明在第 3 年内回本。</li>
          <li><strong>按比例算小数年：</strong><code>($105,000 − $85,000) ÷ $35,000 = $20,000 ÷ $35,000 = 0.5714 ≈ 0.57 year</code> ⇒ <strong><code>Cash payback period = 2.57 years</code></strong>。</li>
        </ul>
        <div class="callout tip">
          <strong>【重要补漏】课件跳过的 Part (b) Annual Rate of Return (ARR) 完整解答：</strong><br>
          虽 W13 Revision (p.52) 只把 Payback / NPV / IRR 列为三大必考技术，但 E25.11(b) 原题有问、P25.1(c) 也考了，务必掌握！<br>
          • <code>Average Annual Net Income</code> = <code>($10,000 + $12,000 + $14,000 + $16,000 + $18,000) ÷ 5 = $70,000 ÷ 5 = $14,000</code><br>
          • <code>Average Investment</code> = <code>(Original Cost + Salvage Value) ÷ 2 = ($105,000 + $0) ÷ 2 = $52,500</code><br>
          • <code>Annual Rate of Return (ARR)</code> = <code>$14,000 ÷ $52,500 = 26.67%</code>（高于 11% 目标报酬率！）
        </div>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>Year</th><th class="num">Annual Cash Flow</th><th class="num">Cumulative CF</th><th>(a) 回收进度判定</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td class="num">$45,000</td><td class="num">$45,000</td><td>未回本（尚欠 $60,000）</td></tr>
              <tr><td>2</td><td class="num">40,000</td><td class="num">85,000</td><td>未回本（尚欠 $105,000 − $85,000 = $20,000）</td></tr>
              <tr class="subtotal"><td><strong>3</strong></td><td class="num"><strong>35,000</strong></td><td class="num"><strong>120,000</strong></td><td><strong>第 3 年回本：2 + ($20,000 ÷ $35,000) = 2.57 years</strong></td></tr>
              <tr><td>4–5</td><td class="num">30k + 25k</td><td class="num">175,000</td><td>回收期后现金流（Payback 完全忽略！）</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: '(a) Payback = 2 + (105,000 − 85,000) ÷ 35,000 = 2.57 years  |  (b) ARR = $14,000 ÷ [($105,000 + $0) ÷ 2] = 26.67%',
      trap: '① 算 (a) 的小数部分分母是「第 3 年当年现金流 $35,000」，别误除以累计现金流 $120,000；② 算 (b) ARR 的分母是平均投资额 $52,500（÷2），别直接除以初始成本 $105,000！'
    },
    {
      page: 63,
      title: '查 PV 表锁定 11% 折现系数（4 位考场表 vs 5 位教材解答差异辨析）',
      action: '在 Present Value of $1 表中用蓝框锁定 11% 列、红框锁定 n=1..5 行，并理清 P63（4 位小数）与 P64/65（5 位小数）差异',
      explainHtml: `
        <p><strong>查表操作要点（课件原页 85）：</strong></p>
        <ul>
          <li><strong>为什么查 <code>Present Value of $1</code> 表而不是 Annuity（年金）表？</strong>因为 Drake 5 年的现金流分别为 <code>$45k, $40k, $35k, $30k, $25k</code>，<strong>金额各年不等</strong>，只能逐年查单笔现值表！</li>
          <li><strong>蓝框 + 红框十字定位：</strong>蓝框选中 <code>11%</code> 利率列，红框框住 <code>n = 1</code> 至 <code>5</code> 行，交点读出 4 位小数系数：<code>0.9009</code>、<code>0.8116</code>、<code>0.7312</code>、<code>0.6587</code>、<code>0.5935</code>。</li>
        </ul>
        <div class="callout warn">
          <strong>考场必读：P63（4 位小数）vs. P64/65（5 位小数）差异说明</strong><br>
          仔细看图会发现：P63 展示的正是<strong>考场统一印发的 4 位小数 PV 表</strong>（可随时按快捷键 <kbd>P</kbd> 打开核对）；而接下来的 P64–P65 贴的是教材官方解答截图，采用了 <strong>5 位小数系数</strong>（<code>0.90090, 0.81162, 0.73119, 0.65873, 0.59345</code>）。<br>
          • 按 <strong>P64/65 教材 5 位小数</strong>：PV 合计 = <code>$133,196</code> → <code>NPV = $28,196</code>；<br>
          • 按 <strong>P63 考场 4 位小数</strong>：若先乘后加总（<code>40,540.5 + 32,464 + 25,592 + 19,761 + 14,837.5</code>）= <code>$133,195</code> → <code>NPV = $28,195</code>（若逐年四舍五入后相加则为 <code>$133,196</code> → <code>$28,196</code>）。<br>
          <strong>两者仅差 $0–$1！考场务必严格以印发给你的 4 位小数 PV 表为准。</strong>
        </div>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>Year (n)</th><th class="num">Cash Flow</th><th class="num">P63 考场 4 位表</th><th class="num">4 位表乘积 ($)</th><th class="num">P64 教材 5 位表</th><th class="num">5 位表四舍五入 ($)</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td class="num">$45,000</td><td class="num">0.9009</td><td class="num">40,540.5 (40,541)</td><td class="num">0.90090</td><td class="num">$40,541</td></tr>
              <tr><td>2</td><td class="num">40,000</td><td class="num">0.8116</td><td class="num">32,464.0 (32,464)</td><td class="num">0.81162</td><td class="num">32,465</td></tr>
              <tr><td>3</td><td class="num">35,000</td><td class="num">0.7312</td><td class="num">25,592.0 (25,592)</td><td class="num">0.73119</td><td class="num">25,592</td></tr>
              <tr><td>4</td><td class="num">30,000</td><td class="num">0.6587</td><td class="num">19,761.0 (19,761)</td><td class="num">0.65873</td><td class="num">19,762</td></tr>
              <tr><td>5</td><td class="num">25,000</td><td class="num">0.5935</td><td class="num">14,837.5 (14,838)</td><td class="num">0.59345</td><td class="num">14,836</td></tr>
              <tr class="subtotal"><td><strong>PV 合计</strong></td><td class="num">$175,000</td><td class="num">—</td><td class="num"><strong>133,195 (逐年进位 133,196)</strong></td><td class="num">—</td><td class="num"><strong>$133,196</strong></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'PV Factor = 1 ÷ (1 + i)^n  |  At 11% (4-dec exam table): 0.9009, 0.8116, 0.7312, 0.6587, 0.5935',
      trap: '不等额现金流禁止查 PVA 年金表！另外自己用计算器按 1/(1.11)^n 算出的位数可能与 4 位表相差 $1–$2，考场按印发 PV 表查表作答。'
    },
    {
      page: 64,
      title: '(c) 逐年现金流折现明细（11% 系数 × Annual Cash Flows）',
      action: '锁定蓝框三要素（Annual Cash Flows、11% 目标报酬率、11% 折现系数列），逐年相乘并凑整到美元',
      explainHtml: `
        <p><strong>三处蓝框的审题逻辑（课件原页 86）：</strong></p>
        <ul>
          <li><strong>蓝框 1（<code>Annual Cash Flows</code>）：</strong>再次确认折现对象是现金流（<code>$45,000</code> 到 <code>$25,000</code>），不是 <code>Annual Net Income</code>！</li>
          <li><strong>蓝框 2（<code>11% target rate of return</code>）：</strong>确定折现率为 11%。</li>
          <li><strong>蓝框 3（<code>Discount Factor, 11%</code>）：</strong>将 5 位小数系数逐年乘以当年现金流，并按标准四舍五入至整美元：
            <ul>
              <li>Year 1: <code>$45,000 × 0.90090 = $40,540.50 → $40,541</code></li>
              <li>Year 2: <code>$40,000 × 0.81162 = $32,464.80 → $32,465</code></li>
              <li>Year 3: <code>$35,000 × 0.73119 = $25,591.65 → $25,592</code></li>
              <li>Year 4: <code>$30,000 × 0.65873 = $19,761.90 → $19,762</code></li>
              <li>Year 5: <code>$25,000 × 0.59345 = $14,836.25 → $14,836</code></li>
            </ul>
          </li>
          <li>因为题干写明 <code>All cash flows are assumed to take place at the end of the year</code>，所以第 1 年年末按 <code>n=1</code> 折现，依此类推至 <code>n=5</code>。</li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>Year</th><th class="num">Discount Factor, 11%</th><th class="num">Amount ($)</th><th class="num">Exact Product</th><th class="num">Present Value (Rounded)</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td class="num">0.90090</td><td class="num">$45,000</td><td class="num">40,540.50</td><td class="num">$40,541</td></tr>
              <tr><td>2</td><td class="num">0.81162</td><td class="num">40,000</td><td class="num">32,464.80</td><td class="num">32,465</td></tr>
              <tr><td>3</td><td class="num">0.73119</td><td class="num">35,000</td><td class="num">25,591.65</td><td class="num">25,592</td></tr>
              <tr><td>4</td><td class="num">0.65873</td><td class="num">30,000</td><td class="num">19,761.90</td><td class="num">19,762</td></tr>
              <tr><td>5</td><td class="num">0.59345</td><td class="num">25,000</td><td class="num">14,836.25</td><td class="num">14,836</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Present Value (Year t) = Annual Cash Flow_t × PV Factor(11%, t)',
      trap: '留意 Year 1 精确值为 $40,540.50，按四舍五入进位到 $40,541；同时确保每一行对应的是现金流列而不是净利润列。'
    },
    {
      page: 65,
      title: '(c) 汇总现值 $133,196 − 初始投资 $105,000 = NPV $28,196',
      action: '汇总未来现金流现值 $133,196 减去 t=0 初始投资 $105,000，得出蓝框 NPV = $28,196 ≥ 0 → Accept',
      explainHtml: `
        <p><strong>最终汇总与决策（课件原页 87）：</strong></p>
        <ul>
          <li><strong>Present value of cash inflows：</strong><code>40,541 + 32,465 + 25,592 + 19,762 + 14,836 = $133,196</code>。</li>
          <li><strong>Less: Capital investment：</strong>初始投资 <code>$105,000</code> 发生在 <code>t = 0</code>（即现在），<strong>折现系数为 1.0000，不需要折现</strong>，直接全额扣除。</li>
          <li><strong>蓝框最终答案：</strong><code>Net present value = $133,196 − $105,000 = <strong>$28,196</strong></code>（注：使用考场 4 位小数表时为 <code>$28,195</code> 或 <code>$28,196</code>，均远大于零）。</li>
          <li><strong>管理决策结论：</strong>由于 <code>NPV = $28,196 ≥ $0</code>，说明该项目实际赚取的报酬率高于 11% 的目标要求（实际 IRR 约为 22.41%），<strong>应该接受该投资提案（Accept the proposal）</strong>！</li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>NPV 汇总步骤</th><th class="num">课件 5 位表 ($)</th><th class="num">考场 4 位表 ($)</th></tr>
            </thead>
            <tbody>
              <tr><td>Present value of cash inflows (Years 1–5)</td><td class="num">$133,196</td><td class="num">$133,195 / $133,196</td></tr>
              <tr><td>Less: Capital investment (Year 0)</td><td class="num">(105,000)</td><td class="num">(105,000)</td></tr>
              <tr class="total"><td><strong>Net present value (NPV ≥ 0 ⇒ Accept)</strong></td><td class="num"><strong>$28,196</strong></td><td class="num"><strong>$28,195 / $28,196</strong></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'NPV = Present Value of Cash Inflows − Initial Capital Investment = $133,196 − $105,000 = $28,196 ≥ 0 ⇒ Accept',
      trap: '千万别把 Initial Investment ($105,000) 也拿去乘折现系数；也别算完现值合计 $133,196 就停手——必须减去 $105,000 才是 Net Present Value！'
    }
  ],

  deepDive: {
    essenceHtml: `
      <h3>1. 资本预算四大评估方法全景对比（W11 &amp; W13 考纲总图）</h3>
      <p>W13 Exam Revision (p.52) 重点点名了 <strong>Cash Payback、NPV、IRR</strong> 三大核心技术；同时课堂练习 E25.11(b) 与 P25.1(c) 还考查了补充指标 <strong>Annual Rate of Return (ARR)</strong>。下表一网打尽四者的计算口径与考试要点：</p>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr><th>评估方法</th><th>使用数据</th><th>是否考虑时间价值</th><th>核心公式</th><th>决策规则</th><th>主要优缺点（理论简答高频）</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Cash Payback Period</strong><br>现金回收期</td>
              <td><strong>Cash Flows</strong></td>
              <td>❌ 否</td>
              <td>等额：<code>Investment ÷ Annual CF</code><br>不等额：整年数 + <code>未收回 ÷ 次年CF</code></td>
              <td>越短越好（低于管理层最长回收期要求）</td>
              <td>✅ 易懂好算，适合初筛与流动性优先；<br>❌ 忽视<strong>货币时间价值</strong>与<strong>回收期后全部盈利能力</strong></td>
            </tr>
            <tr>
              <td><strong>2. Annual Rate of Return (ARR)</strong><br>会计报酬率</td>
              <td><strong>Net Income</strong><br>（唯一！）</td>
              <td>❌ 否</td>
              <td><code>Avg Annual NI ÷ Avg Investment</code><br>（<code>Avg Inv = (Cost + Salvage) ÷ 2</code>）</td>
              <td><code>ARR ≥ Target Rate</code> 接受</td>
              <td>✅ 计算简便且用管理层熟悉的会计利润；<br>❌ 忽视<strong>时间价值</strong>，且用<strong>权责净利润</strong>而非真实现金流</td>
            </tr>
            <tr>
              <td><strong>3. Net Present Value (NPV)</strong><br>净现值法</td>
              <td><strong>Cash Flows</strong></td>
              <td>✅ 是 (DCF)</td>
              <td><code>PV of Net Cash Flows − Initial Investment</code></td>
              <td><strong><code>NPV ≥ $0</code> 接受</strong>；<br><code>NPV &lt; $0</code> 拒绝</td>
              <td>✅ 考虑全部现金流与时间价值，输出<strong>绝对价值增量 ($)</strong>；<br>❌ 单独比较时未体现初始投资规模差异（需配合 PI）</td>
            </tr>
            <tr>
              <td><strong>4. Internal Rate of Return (IRR)</strong><br>内含报酬率</td>
              <td><strong>Cash Flows</strong></td>
              <td>✅ 是 (DCF)</td>
              <td>令 <code>NPV = $0</code> 的折现率<br>等额：<code>Investment ÷ Annual CF</code> 查 PVA 表</td>
              <td><strong><code>IRR ≥ Required Rate</code> 接受</strong>；<br><code>IRR &lt; Required Rate</code> 拒绝</td>
              <td>✅ 给出直观的<strong>百分比报酬率 (%)</strong>，跨规模可比；<br>❌ 不等额或含残值/大修时需试误法（Trial &amp; Error）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>2. 查表铁律与 NPV 中的特殊现金流（残值 Salvage &amp; 大修 Overhaul）</h3>
      <div class="callout en">
        <strong>查表区分原则（HW Q4 必背）：</strong>
        <ul>
          <li><strong>PV of an Ordinary Annuity of $1（表 2 · PVA）：</strong>仅用于<strong>每年金额相等、连续发生</strong>的定期现金流（如 Years 1–10 每年固定流入 $230,000）。</li>
          <li><strong>PV of $1（表 1 · PV）：</strong>用于① <strong>各年不等额现金流</strong>（如 Drake Corp.）；② <strong>期末残值 Salvage Value</strong>（第 n 年单笔流入，<code>+</code>）；③ <strong>期中大修 Overhaul / Rebuild</strong>（第 k 年单笔流出，<code>−</code>）。</li>
        </ul>
      </div>
      <p><strong>综合实例速览（Best Taste Foods, W11 p.57, 15%, 10 年）：</strong></p>
      <ul>
        <li>Years 1–10 等额净流入 <code>$230,000 × 5.01877 (PVA, n=10, 15%) = +$1,154,317</code></li>
        <li>Year 10 期末残值流入 <code>$20,000 × 0.24719 (PV, n=10, 15%) = +$4,944</code></li>
        <li>Year 5 期中大修流出 <code>$(200,000) × 0.49718 (PV, n=5, 15%) = −$99,436</code></li>
        <li>Year 0 初始投资 <code>$(1,000,000) × 1.00000 = −$1,000,000</code> ⇒ <strong><code>NPV = +$59,825 ≥ 0 → Accept</code></strong>。</li>
      </ul>

      <h3>3. W13 Carlton Corp. 考试必考重点：NPV vs IRR + 无形效益 + 获利指数 (PI)</h3>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr><th>对比项目（W11 p.81 &amp; W13 Carlton Q3）</th><th>Net Present Value (NPV)</th><th>Internal Rate of Return (IRR)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>提供的信息（Information / Objective）</strong></td><td>在给定折现率（Required Rate）下项目创造的<strong>净价值增量金额（dollar amount）</strong></td><td>使项目 NPV 恰好等于 $0 的<strong>真实百分比报酬率（percentage rate / interest yield）</strong></td></tr>
            <tr><td><strong>接受标准（Decision Criteria）</strong></td><td><code>NPV ≥ $0</code> → Accept；<code>NPV &lt; $0</code> → Reject</td><td><code>IRR ≥ Required Rate (Cost of Capital)</code> → Accept；<code>IRR &lt; Required Rate</code> → Reject</td></tr>
            <tr><td><strong>折现率构成（HW Q6）</strong></td><td colspan="2"><strong>Discount Rate = Cost of Capital（资本成本） + Risk Element（风险溢价）</strong>。项目风险越低，折现率可相应下调。</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>无形效益（<span class="en-term">Intangible Benefits</span>）与 Carlton Corp. 翻转实战（W13 p.53–65）：</strong>质量改善、安全性提升、员工忠诚度提高常被传统财务预测遗漏。W13 真题级原例 Carlton Corp.（12 年期，投资 $4,725,000，残值 $340,000）：
          <ul>
            <li><em>情景 1（财务团队 9%）</em>：年净流入 $570,000 × <code>7.1607</code> + 残值 $340,000 × <code>0.3555</code> − $4,725,000 = <strong><code>$(522,531)</code> → Reject</strong>；</li>
            <li><em>情景 2（COO 纳入质量节约 +$30k、销售增量 +$35k，且因风险降低折现率下调 2% 至 7%）</em>：年净流入 $635,000 × <code>7.9427</code> + 残值 $340,000 × <code>0.4440</code> − $4,725,000 = <strong><code>+$469,575</code> → Accept</strong>！（提醒：W13 原课件 p.65 残值行把括号误印成 0.3555，但实际乘出来的 $150,960 用的是正确的 7% 系数 <code>0.4440</code>！）</li>
          </ul>
        </li>
        <li><strong>获利指数（<span class="en-term">Profitability Index, PI</span>）：</strong><code>PI = PV of Net Cash Flows ÷ Initial Investment</code>（注意分子是未来净现金流总现值，<strong>不是 NPV</strong>！）。当资金有限对比不同规模互斥项目时（W11 p.70），Project A (PV $58,112 ÷ $40,000 = <strong>1.45</strong>) 资金效率优于 Project B (PV $110,574 ÷ $90,000 = <strong>1.23</strong>)。</li>
      </ul>
    `,
    templateHtml: `
      <h3>考场标准作答格式模板（NPV / Payback / ARR / IRR）</h3>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr><th colspan="5">一、NPV 标准制表格式（W11 p.57 &amp; P65 规范）</th></tr>
            <tr><th>Item / Event</th><th>Time Period</th><th class="num">Cash Flow ($)</th><th class="num">Discount Factor (i%)</th><th class="num">Present Value ($)</th></tr>
          </thead>
          <tbody>
            <tr><td>Annual net cash inflows (若等额)</td><td>Years 1–n</td><td class="num">$CF</td><td class="num">PVA(i%, n)</td><td class="num">$PV_annuity</td></tr>
            <tr><td><em>或</em> 逐年现金流 (若不等额)</td><td>Year 1, 2, ..., n</td><td class="num">$CF_t</td><td class="num">PV(i%, t)</td><td class="num">$PV_t</td></tr>
            <tr><td>Salvage value（如有残值）</td><td>Year n</td><td class="num">$Salvage</td><td class="num">PV(i%, n)</td><td class="num">$PV_salvage</td></tr>
            <tr><td>Less: Mid-life overhaul（如有大修）</td><td>Year k</td><td class="num">($Overhaul)</td><td class="num">PV(i%, k)</td><td class="num">($PV_overhaul)</td></tr>
            <tr class="subtotal"><td><strong>Present value of net cash flows</strong></td><td></td><td></td><td></td><td class="num"><strong>$Total_PV</strong></td></tr>
            <tr><td>Less: Capital investment</td><td>Year 0</td><td class="num">($Investment)</td><td class="num">1.0000</td><td class="num">($Investment)</td></tr>
            <tr class="total"><td><strong>Net present value (NPV)</strong></td><td></td><td></td><td></td><td class="num"><strong>$NPV 或 ($NPV)</strong></td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <strong>二、考场查表与作答 4 项检查：</strong>
        <ol>
          <li><strong>先看清小问凑整要求：</strong>如 “round to zero decimal places” 或 “round to two decimals (e.g. 2.57 years / 26.67%)”。</li>
          <li><strong>负值用括号：</strong>负现金流出或负 NPV 在会计规范中写作 <code>$(522,531)</code>。</li>
          <li><strong>务必写出 Show your workings：</strong>列清 <code>Cash Flow × Discount Factor = PV</code> 算式与最终决策词（<code>Accept / Pursue</code> 或 <code>Reject / Not pursue</code>）。</li>
          <li><strong>查 PV 表技巧：</strong>考场 4 位小数表分为 <code>Table 1: PV of $1</code> 与 <code>Table 2: PV of Ordinary Annuity of $1</code>（1%–15%），点击本网页顶栏 <code>PV 表 [P]</code> 即可提前熟悉行列位置。</li>
        </ol>
      </div>
    `,
    theoryQA: [
      {
        q: 'Briefly explain (i) how the information derived from internal rate of return (IRR) differs from net present value (NPV), and (ii) the criteria for accepting an investment plan based on IRR.',
        qZh: '（W13 Carlton Corp. 第 3 问真题原题！）简述 (i) IRR 与 NPV 提供信息的区别，以及 (ii) 基于 IRR 的投资接受标准。',
        answerEn: '(i) Net Present Value (NPV) calculates the net dollar amount of value created (or lost) by a project at a specified discount rate (required rate of return), whereas Internal Rate of Return (IRR) determines the percentage rate of return (interest yield) that makes the present value of expected net cash flows equal to the initial capital investment (i.e., the discount rate where NPV equals zero). (ii) Under the IRR method, management should accept an investment proposal if its IRR is equal to or greater than the company’s required rate of return (often its cost of capital), and reject the proposal if its IRR is less than the required rate of return.',
        keyPointsZh: '（7 分大题标配）① NPV 给的是在指定折现率下的「净现值金额（dollar amount）」，IRR 给的是令 NPV = 0 的「百分比报酬率（percentage rate）」；② IRR 接受标准：IRR ≥ Required Rate of Return（常为 Cost of Capital）→ Accept；IRR < Required Rate → Reject（切记写明“等于也接受”）。'
      },
      {
        q: 'Explain why the cash payback technique should not ordinarily be the sole basis for capital budgeting decisions. Also distinguish when to use the Present Value of $1 table versus the Present Value of an Annuity of $1 table.',
        qZh: '解释为什么现金回收期不应作为资本预算决策的唯一依据，并区分何时使用 PV of $1 表与 PV of an Annuity of $1 表。',
        answerEn: 'Although the cash payback technique is easy to compute and understand as an initial screening tool, it should not be the sole decision criterion because it (1) ignores the time value of money by treating all cash flows before payback equally regardless of timing, and (2) ignores overall expected profitability by completely disregarding any cash inflows or salvage value occurring after the payback period. When computing NPV, the Present Value of $1 table is used for uneven annual cash flows and single lump-sum amounts such as salvage value or a one-time overhaul; the Present Value of an Annuity of $1 table is used only when equal cash flows occur at regular intervals over the project’s useful life.',
        keyPointsZh: '① Payback 两大缺陷：忽视货币时间价值（ignores time value of money）+ 忽视回收期后现金流与整体盈利性（ignores expected profitability after payback）；② PV of $1 用于不等额现金流、期末残值与单笔大修；PVA of $1 仅用于各期等额现金流。'
      },
      {
        q: 'Why do discounted cash flow methods (NPV and IRR) use estimated cash flows rather than accounting net income? Contrast this with the Annual Rate of Return (ARR) method, and explain how managers can incorporate intangible benefits into an NPV analysis.',
        qZh: '为什么折现现金流法（NPV/IRR）使用现金流而非会计净利润？将其与 ARR 法对比，并说明如何将无形效益纳入 NPV 决策。',
        answerEn: 'Capital budgeting evaluates long-term resource commitments based on actual cash inflows and outflows because cash—not accrual accounting profit—can be spent, reinvested, or returned to investors, and accounting net income deducts noncash expenses such as depreciation. By contrast, the Annual Rate of Return (ARR) method divides expected annual net income by average investment; its key limitations are that it ignores the time value of money and relies on accrual net income rather than cash flows. When a project offers intangible benefits (such as higher product quality, improved safety, or employee loyalty) and yields a negative initial NPV, managers can either (1) judge whether the intangible benefits are worth more than the negative NPV shortfall, or (2) make conservative dollar estimates of the resulting cash savings, incremental sales, and lower risk discount rate and recalculate NPV.',
        keyPointsZh: '① 现金流才能真正用于再投资并反映真实经济价值（净利润包含折旧等非现金费用）；② ARR 是唯一用 Net Income 且不折现的指标；③ 无形效益两步法：对比负 NPV 缺口，或保守估计现金节约/增量收入/折现率下调后重算 NPV。'
      }
    ]
  },

  mastery: {
    pitfalls: [
      {
        title: '错把 Annual Net Income 当 Cash Flows，或只给净利润时忘加回折旧',
        wrong: '在 E25.11 直接拿 Annual Net Income ($10k..$18k) 算 Payback/NPV；或在 P25.1 只给 Annual Net Income 时直接拿去折现而不加回年折旧。',
        right: 'Payback 与 NPV 必须用 Annual Cash Flows！当题目只给 Net Income 与直线法折旧时，先还原：Annual Cash Flow = Annual Net Income + Annual Depreciation（折旧是非现金费用，没有实际现金流出）。',
        why: '折旧已在算 Net Income 时扣除，但当年并未花出真实现金；只有加回折旧后才是税后净现金流入。'
      },
      {
        title: '把期末残值（Salvage）或期中大修（Overhaul）错查成 PVA 年金系数',
        wrong: '计算含残值或某年大修的 NPV 时，误把 $20,000 残值也乘以 10 年期的 PVA 系数。',
        right: '只有「每年重复等额」的现金流查 PVA 表；期末残值只在第 n 年发生 1 次，大修只在第 k 年发生 1 次，必须分别查 PV of $1 单笔表！',
        why: 'PVA 是 n 年连续每年都收到 $1 的现值总和；如果只收 1 次却乘以 PVA，相当于误算成每年都收到一次残值，严重高估 NPV。'
      },
      {
        title: '计算 Annual Rate of Return (ARR) 时分母忘记除以 2，或与 IRR 混淆',
        wrong: '算 Drake 的 ARR 时用 $14,000 ÷ $105,000 = 13.33%；或看到 "rate of return" 就去查 PVA 表找 IRR。',
        right: 'ARR = Expected Annual Net Income ÷ Average Investment = $14,000 ÷ [($105,000 + $0) ÷ 2] = $14,000 ÷ $52,500 = 26.67%。',
        why: '设备账面价值在寿命期内从原始成本逐步折旧到残值，平均占用资本为期初与期末之和的一半；ARR（会计利润、不折现）与 IRR（现金流、NPV=0 折现率）完全是两个概念。'
      },
      {
        title: '误以为 NPV = $0 应该拒绝，或把 Initial Investment 也拿去折现 / 忘减投资额',
        wrong: '认为 NPV = 0 没赚钱就 Reject；或者算出 PV of inflows = $133,196 就以为是最终 NPV。',
        right: '决策标准是 NPV ≥ $0 即 Accept（NPV = 0 意味着刚好赚到目标报酬率）；且 t=0 的 Initial Investment 折现系数恒为 1.0000，必须从现值总和中减去！',
        why: 'NPV 是净现值，不是总现值；只有在扣除初始投入后仍 ≥ 0 才算达到要求报酬率。'
      },
      {
        title: '混淆 4 位小数考场 PV 表与 5 位小数课件答案的 $1–$2 尾差',
        wrong: '在考场查 4 位小数 PV 表算出 Drake 现值与课件 P65 ($28,196) 差了 $1，以为自己算错而反复重算浪费时间。',
        right: '考场以发下来的 4 位小数 PV 表为准（Drake 4 位表精确汇总得 NPV = $28,195 或逐年进位 $28,196，与 5 位小数 $28,196 仅差 $1，完全正常）。',
        why: '4 位小数与 5 位小数系数本身在第四/五位有凑整差，不会影响 Accept/Reject 结论与得分。'
      }
    ],
    variations: [
      {
        scenario: '考场高频变形 1：题目只给 Annual Net Income + 直线法折旧（不给 Cash Flows）→ 先加回折旧再算 Payback 与 NPV（P25.1 经典考法）',
        solutionHtml: `
          <p><strong>题型特征：</strong>项目投资 <code>$160,000</code>，寿命 <code>5 年</code>，直线法折旧且无残值，每年 <code>Annual Net Income = $14,000</code>，资本成本 <code>15%</code>（Project Bono 原题）。</p>
          <ol>
            <li><strong>Step 1 算年折旧（Noncash Expense）：</strong><code>($160,000 − $0) ÷ 5 = $32,000 / year</code>。</li>
            <li><strong>Step 2 还原年度净现金流：</strong><code>Annual Cash Flow = $14,000 + $32,000 = $46,000 / year</code>（切忌直接拿 $14,000！）。</li>
            <li><strong>Step 3 算 Payback 与 NPV（查考场 4 位表 n=5, 15%）：</strong>
              <ul>
                <li><code>Cash Payback</code> = <code>$160,000 ÷ $46,000 = 3.48 years</code>；</li>
                <li><code>PV of cash inflows</code> = <code>$46,000 × 3.3522 (PVA, 15%, n=5) = $154,201</code>（5 位表为 $154,199）；</li>
                <li><code>NPV</code> = <code>$154,201 − $160,000 = $(5,799) &lt; 0 ⇒ Reject</code>！</li>
              </ul>
            </li>
            <li><strong>Step 4 若加问 ARR：</strong>直接用 <code>$14,000 ÷ [($160,000 + $0)/2] = $14,000 ÷ $80,000 = 17.50%</code>（此时不需要加回折旧）。</li>
          </ol>
        `
      },
      {
        scenario: '考场高频变形 2：等额年金 + 期末残值（Salvage Value）+ 期中大修支出（Overhaul）混合现金流 NPV',
        solutionHtml: `
          <p><strong>核心拆解公式：</strong>将复合现金流拆成「等额部分」与「单笔特殊部分」，分别查两张不同的 PV 表后相加减：</p>
          <div class="formula-box">NPV = (Annual Net CF × PVA[i%, n]) + (Salvage × PV[i%, n]) − (Overhaul × PV[i%, k]) − Initial Investment</div>
          <p><strong>考场实操提示（参考 Best Taste Foods / P25.3 Option A）：</strong></p>
          <ul>
            <li>每年净现金流 = <code>Annual Cash Inflows − Annual Cash Outflows</code>（如 Carlton Corp. <code>$820k − $250k = $570k</code>），这一块用 <strong>PVA 表</strong>；</li>
            <li>第 n 年的 Salvage Value 是单笔正现金流，查 <strong>PV of $1 表第 n 行</strong>；</li>
            <li>第 k 年的大修支出（Rebuild / Overhaul）是单笔负现金流，查 <strong>PV of $1 表第 k 行</strong>并放在括号里扣减；</li>
            <li>t=0 的初始投资直接减去（不乘任何折现系数）。</li>
          </ul>
        `
      },
      {
        scenario: '考场高频变形 3：查表求内含报酬率 IRR（等额现金流直接查 PVA 表 vs 含残值试误法 Trial & Error）',
        solutionHtml: `
          <p><strong>情况 A — 等额年现金流（无残值）：</strong>两步搞定（W11 p.79）：</p>
          <ol>
            <li>计算 <code>IRR Factor = Initial Investment ÷ Net Annual Cash Flow</code>（例如投资 $244,371 ÷ 年现金流 $100,000 = <code>2.4437</code>）；</li>
            <li>在 <strong>PVA of $1 表</strong>第 <code>n</code> 行（如 n=3）从左到右找最接近 <code>2.4437</code> 的数字 → 恰好落在 <code>11%</code> 列，故 <code>IRR = 11%</code>！</li>
          </ol>
          <p><strong>情况 B — 含残值或不等额现金流（Trial and Error，如 HW P25.3）：</strong>无法直接用 IRR Factor 查表，需要测试不同利率（例如分别算 10% 和 12% 的 NPV），观察 NPV 由正转负时在何处接近 $0（如 Pacific Packaging 14% 时 NPV = +$208 ≈ $0 ⇒ <code>IRR ≈ 14%</code>）。</p>
        `
      }
    ],
    workedSolutionTitle: 'E25.11 Drake Corporation 完整规范解答（含补齐 (b) ARR 与 4/5 位表对照 · 点击顶部「遮住数字 M」自测）',
    workedSolutionHtml: `
      <p><strong>(a) Cash payback period（现金回收期）：</strong></p>
      <ul>
        <li>Year 1 Cash Flow = <span class="num-mask">$45,000</span> (Cumulative = <span class="num-mask">$45,000</span>)</li>
        <li>Year 2 Cash Flow = <span class="num-mask">$40,000</span> (Cumulative = <span class="num-mask">$85,000</span>)</li>
        <li>Year 3 Cash Flow = <span class="num-mask">$35,000</span> (Cumulative = $120,000 &gt; $105,000)</li>
        <li>Unrecovered cost at end of Year 2 = $105,000 − $85,000 = <span class="num-mask">$20,000</span></li>
        <li>Fraction of Year 3 = $20,000 ÷ $35,000 = <span class="num-mask">0.57</span> year (Rounded)</li>
        <li><strong>Cash payback period = <span class="num-mask">2.57 years</span></strong></li>
      </ul>

      <p><strong>(b) Annual rate of return (ARR)（课件跳过，完整补全！注意用 Annual Net Income）：</strong></p>
      <ul>
        <li>Expected (Average) annual net income = ($10,000 + $12,000 + $14,000 + $16,000 + $18,000) ÷ 5 = $70,000 ÷ 5 = <strong><span class="num-mask">$14,000</span></strong></li>
        <li>Average investment = ($105,000 + $0) ÷ 2 = <strong><span class="num-mask">$52,500</span></strong></li>
        <li><strong>Annual rate of return = $14,000 ÷ $52,500 = <span class="num-mask">26.67%</span></strong> (or 26.7%)</li>
      </ul>

      <p><strong>(c) Net present value (NPV) at 11%（同时展示课件 P65 5 位表与考场 4 位表口径）：</strong></p>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr><th>Year</th><th class="num">Annual Cash Flow</th><th class="num">5 位因子 (P64–65)</th><th class="num">PV (5 位表)</th><th class="num">4 位因子 (P63 考场表)</th><th class="num">PV (4 位表乘积)</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td class="num">$45,000</td><td class="num">0.90090</td><td class="num"><span class="num-mask">$40,541</span></td><td class="num">0.9009</td><td class="num"><span class="num-mask">$40,540.50</span></td></tr>
            <tr><td>2</td><td class="num">40,000</td><td class="num">0.81162</td><td class="num"><span class="num-mask">32,465</span></td><td class="num">0.8116</td><td class="num"><span class="num-mask">32,464.00</span></td></tr>
            <tr><td>3</td><td class="num">35,000</td><td class="num">0.73119</td><td class="num"><span class="num-mask">25,592</span></td><td class="num">0.7312</td><td class="num"><span class="num-mask">25,592.00</span></td></tr>
            <tr><td>4</td><td class="num">30,000</td><td class="num">0.65873</td><td class="num"><span class="num-mask">19,762</span></td><td class="num">0.6587</td><td class="num"><span class="num-mask">19,761.00</span></td></tr>
            <tr><td>5</td><td class="num">25,000</td><td class="num">0.59345</td><td class="num"><span class="num-mask">14,836</span></td><td class="num">0.5935</td><td class="num"><span class="num-mask">14,837.50</span></td></tr>
            <tr class="subtotal"><td colspan="3"><strong>Present value of cash inflows</strong></td><td class="num"><strong><span class="num-mask">$133,196</span></strong></td><td class="num"></td><td class="num"><strong><span class="num-mask">$133,195</span></strong></td></tr>
            <tr><td colspan="3">Less: Capital investment</td><td class="num"><span class="num-mask">(105,000)</span></td><td class="num"></td><td class="num"><span class="num-mask">(105,000)</span></td></tr>
            <tr class="total"><td colspan="3"><strong>Net present value (NPV ≥ 0 ⇒ Accept)</strong></td><td class="num"><strong><span class="num-mask">$28,196</span></strong></td><td class="num"></td><td class="num"><strong><span class="num-mask">$28,195</span></strong></td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin-top:6px;">注：考场 4 位表若每行先四舍五入（40,541 + 32,464 + 25,592 + 19,761 + 14,838）加总亦为 $133,196（NPV = $28,196）；先加总再凑整为 $133,195（NPV = $28,195）。两者结论完全一致：<strong>Accept</strong>。</p>
    `
  },

  lab: {
    title: '资本预算与官方 PV 表联动计算器',
    desc: '预填 E25.11 Drake Corporation 5 年数据，支持切换「Drake 原题」「加入期末残值」「等额年金快捷模式（含残值与大修）」，实时使用考场 4 位小数 PV/PVA 官方表计算 Payback、ARR、逐年 PV 明细、NPV 与近似 IRR。',
    render: function (mountEl) {
      if (!mountEl) return;

      var DRAKE_5DEC = {
        11: [0.90090, 0.81162, 0.73119, 0.65873, 0.59345]
      };

      var MODES = [
        { id: 'drake', label: 'Drake 原题 (E25.11)' },
        { id: 'drake-sv', label: '加入期末残值 ($15k)' },
        { id: 'annuity', label: '等额年金快捷模式' },
        { id: 'carlton', label: 'W13 Carlton (7% 调整)' }
      ];

      var state = {
        mode: 'drake',
        invest: 105000,
        salvage: 0,
        rate: 11,
        precision: '4dec',
        // Unequal 5-year arrays
        cfs: [45000, 40000, 35000, 30000, 25000],
        nis: [10000, 12000, 14000, 16000, 18000],
        // Equal annuity parameters
        annCf: 46000,
        annNi: 14000,
        life: 5,
        overhaul: 0,
        overhaulYr: 3
      };

      function pvFactor(ratePct, n, precision) {
        var r = ratePct / 100;
        if (precision === '5dec' && DRAKE_5DEC[ratePct] && n >= 1 && n <= 5) {
          return DRAKE_5DEC[ratePct][n - 1];
        }
        var raw = 1 / Math.pow(1 + r, n);
        return precision === '5dec'
          ? Math.round((raw + 1e-12) * 100000) / 100000
          : Math.round((raw + 1e-12) * 10000) / 10000;
      }

      function pvaFactor(ratePct, n, precision) {
        var r = ratePct / 100;
        var raw = (1 - Math.pow(1 + r, -n)) / r;
        return precision === '5dec'
          ? Math.round((raw + 1e-12) * 100000) / 100000
          : Math.round((raw + 1e-12) * 10000) / 10000;
      }

      function fmtMoney(v) {
        var r = Math.round(v);
        var s = Math.abs(r).toLocaleString('en-US');
        return r < 0 ? '($' + s + ')' : '$' + s;
      }

      function loadPreset(modeId) {
        state.mode = modeId;
        if (modeId === 'drake') {
          state.invest = 105000;
          state.salvage = 0;
          state.rate = 11;
          state.cfs = [45000, 40000, 35000, 30000, 25000];
          state.nis = [10000, 12000, 14000, 16000, 18000];
        } else if (modeId === 'drake-sv') {
          state.invest = 105000;
          state.salvage = 15000;
          state.rate = 11;
          state.cfs = [45000, 40000, 35000, 30000, 25000];
          state.nis = [10000, 12000, 14000, 16000, 18000];
        } else if (modeId === 'annuity') {
          state.invest = 160000;
          state.salvage = 10000;
          state.rate = 12;
          state.annCf = 46000;
          state.annNi = 14000;
          state.life = 5;
          state.overhaul = 0;
          state.overhaulYr = 3;
        } else if (modeId === 'carlton') {
          state.invest = 4725000;
          state.salvage = 340000;
          state.rate = 7;
          state.annCf = 635000;
          state.annNi = 241250;
          state.life = 12;
          state.overhaul = 0;
          state.overhaulYr = 6;
        }
      }

      mountEl.innerHTML =
        '<div class="lab-pills" data-role="modes"></div>' +
        '<div class="lab-controls" data-role="controls"></div>' +
        '<div class="lab-kpi-grid" data-role="kpis"></div>' +
        '<div class="lab-out" data-role="out"></div>';

      var modesEl = mountEl.querySelector('[data-role="modes"]');
      var controlsEl = mountEl.querySelector('[data-role="controls"]');
      var kpisEl = mountEl.querySelector('[data-role="kpis"]');
      var outEl = mountEl.querySelector('[data-role="out"]');

      function renderModes() {
        modesEl.innerHTML = MODES.map(function (m) {
          var cls = 'lab-pill' + (state.mode === m.id ? ' active' : '');
          return '<button type="button" class="' + cls + '" data-mode="' + m.id + '">' + m.label + '</button>';
        }).join('');
      }

      function renderControls() {
        var isAnnuity = state.mode === 'annuity' || state.mode === 'carlton';
        var commonHtml =
          '<div class="lab-field">' +
            '<label>初始投资 Initial Cost ($)</label>' +
            '<input type="number" step="5000" min="1000" max="50000000" data-field="invest" value="' + state.invest + '">' +
          '</div>' +
          '<div class="lab-field">' +
            '<label>期末残值 Salvage Value ($)</label>' +
            '<input type="number" step="1000" min="0" max="10000000" data-field="salvage" value="' + state.salvage + '">' +
          '</div>' +
          '<div class="lab-field">' +
            '<label>目标折现率 Rate (1%–15%): <strong>' + state.rate + '%</strong></label>' +
            '<input type="range" min="1" max="15" step="1" data-field="rate" value="' + state.rate + '">' +
          '</div>' +
          '<div class="lab-field">' +
            '<label>PV 表小数位数</label>' +
            '<select data-field="precision">' +
              '<option value="4dec"' + (state.precision === '4dec' ? ' selected' : '') + '>考场 4 位小数 PV 表（推荐）</option>' +
              '<option value="5dec"' + (state.precision === '5dec' ? ' selected' : '') + '>课件 5 位小数（对 P64/65）</option>' +
            '</select>' +
          '</div>';

        var modeHtml = '';
        if (isAnnuity) {
          modeHtml =
            '<div class="lab-field">' +
              '<label>等额年现金流 Annual CF ($)</label>' +
              '<input type="number" step="1000" min="0" max="10000000" data-field="annCf" value="' + state.annCf + '">' +
            '</div>' +
            '<div class="lab-field">' +
              '<label>年均净利润 Annual NI ($ · 仅算 ARR)</label>' +
              '<input type="number" step="1000" min="-1000000" max="10000000" data-field="annNi" value="' + state.annNi + '">' +
            '</div>' +
            '<div class="lab-field">' +
              '<label>项目寿命 Life (1–25 年): <strong>' + state.life + ' 年</strong></label>' +
              '<input type="range" min="1" max="25" step="1" data-field="life" value="' + state.life + '">' +
            '</div>' +
            '<div class="lab-field">' +
              '<label>期中大修流出 Overhaul ($)</label>' +
              '<input type="number" step="5000" min="0" max="10000000" data-field="overhaul" value="' + state.overhaul + '">' +
            '</div>' +
            '<div class="lab-field">' +
              '<label>大修发生年份 Overhaul Year</label>' +
              '<input type="number" step="1" min="1" max="' + state.life + '" data-field="overhaulYr" value="' + Math.min(state.overhaulYr, state.life) + '">' +
            '</div>';
        } else {
          modeHtml = state.cfs.map(function (cf, idx) {
            return (
              '<div class="lab-field">' +
                '<label>Year ' + (idx + 1) + ' CF ($) / Net Inc ($)</label>' +
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">' +
                  '<input type="number" step="1000" min="-1000000" data-yr-cf="' + idx + '" value="' + cf + '" title="Year ' + (idx + 1) + ' Annual Cash Flow">' +
                  '<input type="number" step="1000" min="-1000000" data-yr-ni="' + idx + '" value="' + state.nis[idx] + '" title="Year ' + (idx + 1) + ' Annual Net Income">' +
                '</div>' +
              '</div>'
            );
          }).join('');
        }

        controlsEl.innerHTML = commonHtml + modeHtml;
      }

      function computeIrrApprox(invest, yearCashFlows) {
        var totalInflow = yearCashFlows.reduce(function (s, x) { return s + x; }, 0);
        if (totalInflow <= invest || invest <= 0) return null;
        var lo = 0.001, hi = 1.5;
        for (var iter = 0; iter < 45; iter++) {
          var mid = (lo + hi) / 2;
          var npv = -invest;
          for (var t = 0; t < yearCashFlows.length; t++) {
            npv += yearCashFlows[t] / Math.pow(1 + mid, t + 1);
          }
          if (npv > 0) lo = mid;
          else hi = mid;
        }
        return ((lo + hi) / 2) * 100;
      }

      function computeAndRender() {
        var invest = Math.max(1, Number(state.invest) || 105000);
        var salvage = Math.max(0, Number(state.salvage) || 0);
        var rate = Math.max(1, Math.min(15, Number(state.rate) || 11));
        var precision = state.precision === '5dec' ? '5dec' : '4dec';
        var isAnnuity = state.mode === 'annuity' || state.mode === 'carlton';

        var life = isAnnuity ? Math.max(1, Math.min(25, Math.round(Number(state.life) || 5))) : 5;
        var decPlaces = precision === '5dec' ? 5 : 4;

        // Build year-by-year cash flows (operating CF + final salvage - midlife overhaul) for Payback & IRR check
        var yearTotalCF = [];
        var yearNetIncomes = [];
        for (var i = 0; i < life; i++) {
          var opCf = isAnnuity ? (Number(state.annCf) || 0) : (Number(state.cfs[i]) || 0);
          var ni = isAnnuity ? (Number(state.annNi) || 0) : (Number(state.nis[i]) || 0);
          var extra = 0;
          if (i === life - 1) extra += salvage;
          if (isAnnuity && state.overhaul > 0 && i + 1 === Math.min(life, Math.max(1, Math.round(state.overhaulYr)))) {
            extra -= Number(state.overhaul) || 0;
          }
          yearTotalCF.push(opCf + extra);
          yearNetIncomes.push(ni);
        }

        // Payback computation (cumulative over yearTotalCF; note in E25.11 salvage=0 so opCF==totalCF)
        var cum = 0;
        var paybackText = '未收回';
        var paybackSub = '寿命期内累计现金流不足初始投资';
        var cumArr = [];
        for (var y = 0; y < life; y++) {
          var prevCum = cum;
          cum += yearTotalCF[y];
          cumArr.push(cum);
          if (paybackText === '未收回' && cum >= invest && yearTotalCF[y] > 0) {
            var frac = (invest - prevCum) / yearTotalCF[y];
            var pb = y + frac;
            paybackText = pb.toFixed(2) + ' 年';
            paybackSub = y === 0
              ? '第 1 年内收回（' + fmtMoney(invest) + ' ÷ ' + fmtMoney(yearTotalCF[y]) + '）'
              : '第 ' + (y + 1) + ' 年收回：' + y + ' + (' + fmtMoney(invest - prevCum) + ' ÷ ' + fmtMoney(yearTotalCF[y]) + ')';
          }
        }

        // ARR computation (uses Annual Net Income, NOT Cash Flow)
        var avgNi = yearNetIncomes.reduce(function (a, b) { return a + b; }, 0) / life;
        var avgInv = (invest + salvage) / 2;
        var arrPct = avgInv > 0 ? (avgNi / avgInv) * 100 : 0;

        // NPV computation using PV/PVA table lookup
        var totalPv = 0;
        var rowsHtml = '';
        if (isAnnuity) {
          var fPva = pvaFactor(rate, life, precision);
          var pvAnn = Math.round((Number(state.annCf) || 0) * fPva);
          totalPv += pvAnn;
          rowsHtml +=
            '<tr><td>等额年现金流 (Annual CF)</td><td>Years 1–' + life + '</td><td class="num">' + fmtMoney(state.annCf) + '</td><td class="num">' + fPva.toFixed(decPlaces) + ' (PVA)</td><td class="num">' + fmtMoney(pvAnn) + '</td></tr>';

          if (salvage > 0) {
            var fSv = pvFactor(rate, life, precision);
            var pvSv = Math.round(salvage * fSv);
            totalPv += pvSv;
            rowsHtml +=
              '<tr><td>期末残值 (Salvage value)</td><td>Year ' + life + '</td><td class="num">' + fmtMoney(salvage) + '</td><td class="num">' + fSv.toFixed(decPlaces) + ' (PV)</td><td class="num">' + fmtMoney(pvSv) + '</td></tr>';
          }
          if (state.overhaul > 0) {
            var ohYr = Math.min(life, Math.max(1, Math.round(state.overhaulYr)));
            var fOh = pvFactor(rate, ohYr, precision);
            var pvOh = Math.round((Number(state.overhaul) || 0) * fOh);
            totalPv -= pvOh;
            rowsHtml +=
              '<tr><td>期中大修流出 (Overhaul)</td><td>Year ' + ohYr + '</td><td class="num">' + fmtMoney(-state.overhaul) + '</td><td class="num">' + fOh.toFixed(decPlaces) + ' (PV)</td><td class="num">' + fmtMoney(-pvOh) + '</td></tr>';
          }
        } else {
          for (var j = 0; j < life; j++) {
            var yr = j + 1;
            var fPv = pvFactor(rate, yr, precision);
            var cfRow = yearTotalCF[j];
            var pvRow = Math.round(cfRow * fPv);
            totalPv += pvRow;
            var note = yr === life && salvage > 0 ? '含残值 ' + fmtMoney(salvage) : '';
            rowsHtml +=
              '<tr>' +
                '<td>Year ' + yr + (note ? ' <span style="font-size:11.5px;color:var(--muted);">(' + note + ')</span>' : '') + '</td>' +
                '<td class="num">' + fmtMoney(cfRow) + '</td>' +
                '<td class="num">' + fmtMoney(cumArr[j]) + '</td>' +
                '<td class="num">' + fPv.toFixed(decPlaces) + '</td>' +
                '<td class="num">' + fmtMoney(pvRow) + '</td>' +
                '<td class="num">' + fmtMoney(yearNetIncomes[j]) + '</td>' +
              '</tr>';
          }
        }

        var npv = totalPv - invest;
        var irrVal = computeIrrApprox(invest, yearTotalCF);
        var irrFactorNote = '';
        if (isAnnuity && salvage === 0 && (Number(state.overhaul) || 0) === 0 && (Number(state.annCf) || 0) > 0) {
          var irrFactor = invest / state.annCf;
          irrFactorNote = ' · IRR Factor = ' + irrFactor.toFixed(4) + '（查 PVA 第 ' + life + ' 行）';
        }

        kpisEl.innerHTML =
          '<div class="lab-kpi">' +
            '<div class="kpi-label">(a) Cash Payback Period</div>' +
            '<div class="kpi-val">' + paybackText + '</div>' +
            '<div class="kpi-sub">' + paybackSub + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">(b) Annual Rate of Return (ARR)</div>' +
            '<div class="kpi-val">' + arrPct.toFixed(2) + '%</div>' +
            '<div class="kpi-sub">Avg NI ' + fmtMoney(avgNi) + ' ÷ Avg Inv ' + fmtMoney(avgInv) + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">(c) Net Present Value (' + rate + '%)</div>' +
            '<div class="kpi-val" style="color:' + (npv >= 0 ? 'var(--ok)' : 'var(--red)') + ';">' + fmtMoney(npv) + '</div>' +
            '<div class="kpi-sub">总现值 ' + fmtMoney(totalPv) + ' − 投资 ' + fmtMoney(invest) + '</div>' +
          '</div>' +
          '<div class="lab-kpi">' +
            '<div class="kpi-label">决策结论 &amp; 估算 IRR</div>' +
            '<div class="kpi-val" style="color:' + (npv >= 0 ? 'var(--ok)' : 'var(--red)') + ';">' + (npv >= 0 ? 'ACCEPT 接受' : 'REJECT 拒绝') + '</div>' +
            '<div class="kpi-sub">' + (irrVal !== null ? 'IRR ≈ ' + irrVal.toFixed(2) + '% ' + (irrVal >= rate ? '≥ ' : '< ') + rate + '%' : '未达回本，无正 IRR') + irrFactorNote + '</div>' +
          '</div>';

        var tableHtml = isAnnuity
          ? '<div class="table-wrap"><table class="fin-table"><thead>' +
              '<tr><th>现金流项目</th><th>期间</th><th class="num">金额 ($)</th><th class="num">' + rate + '% 折现系数 (' + precision + ')</th><th class="num">现值 PV ($)</th></tr>' +
            '</thead><tbody>' +
              rowsHtml +
              '<tr class="subtotal"><td colspan="4"><strong>Present value of net cash flows</strong></td><td class="num"><strong>' + fmtMoney(totalPv) + '</strong></td></tr>' +
              '<tr><td colspan="4">Less: Capital investment (Year 0)</td><td class="num">' + fmtMoney(-invest) + '</td></tr>' +
              '<tr class="total"><td colspan="4"><strong>Net present value (NPV)</strong></td><td class="num"><strong>' + fmtMoney(npv) + '</strong></td></tr>' +
            '</tbody></table></div>'
          : '<div class="table-wrap"><table class="fin-table"><thead>' +
              '<tr><th>Year</th><th class="num">Cash Flow</th><th class="num">Cumulative CF</th><th class="num">PV of $1 (' + rate + '%)</th><th class="num">Present Value</th><th class="num">Net Income (ARR)</th></tr>' +
            '</thead><tbody>' +
              rowsHtml +
              '<tr class="subtotal"><td colspan="4"><strong>Present value of cash inflows</strong></td><td class="num"><strong>' + fmtMoney(totalPv) + '</strong></td><td class="num">年均 ' + fmtMoney(avgNi) + '</td></tr>' +
              '<tr><td colspan="4">Less: Capital investment (Year 0)</td><td class="num">' + fmtMoney(-invest) + '</td><td class="num">平均投资 ' + fmtMoney(avgInv) + '</td></tr>' +
              '<tr class="total"><td colspan="4"><strong>Net present value (NPV)</strong></td><td class="num"><strong>' + fmtMoney(npv) + '</strong></td><td class="num">ARR ' + arrPct.toFixed(2) + '%</td></tr>' +
            '</tbody></table></div>';

        var extraNote = '';
        if (state.mode === 'drake' && rate === 11 && precision === '4dec' && salvage === 0) {
          extraNote = '<p style="margin:8px 0 0;font-size:12.5px;color:var(--muted);"><strong>精度对照提示：</strong>考场 4 位小数 PV 表若每行四舍五入后相加为 $133,196（NPV = $28,196），若先精确乘积再加总为 $133,195（NPV = $28,195）；切换上方「PV 表小数位数」即可与 P64/65 教材 5 位小数 ($28,196) 实时对比！</p>';
        } else {
          extraNote = '<p style="margin:8px 0 0;font-size:12.5px;color:var(--muted);"><strong>规律提示：</strong>尝试向右拖动「目标折现率」滑块，你会看到折现率越高、NPV 越低；当 NPV 从正穿过 $0 的临界利率，就是该项目的内含报酬率（IRR ≈ ' + (irrVal !== null ? irrVal.toFixed(2) + '%' : '—') + '）。</p>';
        }

        outEl.innerHTML = tableHtml + extraNote;
      }

      modesEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-mode]');
        if (!btn) return;
        loadPreset(btn.getAttribute('data-mode'));
        renderModes();
        renderControls();
        computeAndRender();
      });

      controlsEl.addEventListener('input', function (e) {
        var t = e.target;
        var field = t.getAttribute('data-field');
        if (field) {
          state[field] = field === 'precision' ? t.value : Number(t.value);
          if (field === 'rate') {
            var lbl = t.parentElement.querySelector('label strong');
            if (lbl) lbl.textContent = state.rate + '%';
          } else if (field === 'life') {
            var lblL = t.parentElement.querySelector('label strong');
            if (lblL) lblL.textContent = state.life + ' 年';
            var ohEl = controlsEl.querySelector('[data-field="overhaulYr"]');
            if (ohEl) ohEl.max = String(state.life);
          }
          computeAndRender();
          return;
        }
        var yrCf = t.getAttribute('data-yr-cf');
        if (yrCf !== null) {
          state.cfs[Number(yrCf)] = Number(t.value);
          computeAndRender();
          return;
        }
        var yrNi = t.getAttribute('data-yr-ni');
        if (yrNi !== null) {
          state.nis[Number(yrNi)] = Number(t.value);
          computeAndRender();
        }
      });

      controlsEl.addEventListener('change', function (e) {
        var t = e.target;
        var field = t.getAttribute('data-field');
        if (field === 'precision') {
          state.precision = t.value;
          computeAndRender();
        }
      });

      loadPreset('drake');
      renderModes();
      renderControls();
      computeAndRender();
    }
  }
};
