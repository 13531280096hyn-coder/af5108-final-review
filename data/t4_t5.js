window.AF5108_TOPICS = window.AF5108_TOPICS || {};

window.AF5108_TOPICS.t4 = {
  id: 't4',
  num: 4,
  name: '比率与盈利质量',
  nameEn: 'Financial Ratios & Quality of Earnings',
  sourceLabel: '课件第47–50页 · P13.1 (Duke vs. Lord) · W08 & W13 考纲',
  examWeight: '★★★★★ 期末必考',
  oneLiner: '先剔除 B/S 科目编出纵向利润表（% of Net Sales），再用两年平均资产与平均普通股股东权益（务必含留存收益）计算 ROA 与 ROE，并结合盈利质量三大因素下结论。',
  examTimeTip: '建议用时 25–28 分钟（约 20 分）· 闭卷不发比率公式表，先算比率再下比较结论',

  phases: [
    { id: 't4-p1', label: '① 读题与审表排雷', startSlideIdx: 0, endSlideIdx: 0 },
    { id: 't4-p2', label: '② 纵向分析利润表', startSlideIdx: 1, endSlideIdx: 1 },
    { id: 't4-p3', label: '③ ROA 平均总资产', startSlideIdx: 2, endSlideIdx: 2 },
    { id: 't4-p4', label: '④ ROE 与综合结论', startSlideIdx: 3, endSlideIdx: 3 }
  ],

  slides: [
    {
      page: 47,
      title: 'P13.1 题目与混合数据表拆解',
      action: '先用笔把 11 行混合数据按「利润表（I/S 5行）」和「资产负债表（B/S 6行）」分类，再锁定 (a) 纵向分析与 (b) ROA / ROE 两问要求。',
      explainHtml: `
        <p><strong>原题场景</strong>：比较两家竞争对手 <span class="en-term">Duke Company</span> 与 <span class="en-term">Lord Company</span> 的盈利能力。两家公司规模悬殊——Duke 年销售额为 <strong>$1,849,000</strong>（净利润 $477,000），是 Lord 年销售额 <strong>$546,000</strong>（净利润 $143,400）的 3 倍多。</p>
        <div class="callout warn">
          <strong>审题第一关：混合数据表（Mixed Data Table）</strong><br>
          题干把两张完全不同性质的报表混在一张表里给出：
          <ul>
            <li><strong>前 5 行（仅 2025 年一列）</strong>：属于 <span class="en-term">Income Statement</span>（期间流量 Flow），用来完成 <strong>(a) 利润表与纵向分析</strong>。</li>
            <li><strong>后 6 行（2025 与 2024 两列）</strong>：属于 <span class="en-term">Balance Sheet</span>（年末存量 Stock），其中 2024 年 12 月 31 日余额即为 2025 年初余额，用来算 <strong>(b) 平均总资产与平均普通股股东权益</strong>。</li>
          </ul>
        </div>
        <p>蓝框标出的 (a) 问要求先编 2025 利润表再做 <span class="en-term">Vertical Analysis</span>；(b) 问要求通过计算 2025 年 <span class="en-term">Return on Assets (ROA)</span> 和 <span class="en-term">Return on Common Stockholders' Equity (ROE)</span> 比较相对盈利能力。</p>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="cmp-table">
            <thead>
              <tr>
                <th>科目归属</th>
                <th>原文项目</th>
                <th class="num">Duke 2025</th>
                <th class="num">Duke 2024</th>
                <th class="num">Lord 2025</th>
                <th class="num">Lord 2024</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>I/S 收入</td><td>Net sales</td><td class="num">$1,849,000</td><td class="num">—</td><td class="num">$546,000</td><td class="num">—</td></tr>
              <tr><td>I/S 成本</td><td>Cost of goods sold</td><td class="num">1,063,200</td><td class="num">—</td><td class="num">289,000</td><td class="num">—</td></tr>
              <tr><td>I/S 营业费</td><td>Operating expenses</td><td class="num">240,000</td><td class="num">—</td><td class="num">82,000</td><td class="num">—</td></tr>
              <tr><td>I/S 营业外</td><td>Interest expense</td><td class="num">6,800</td><td class="num">—</td><td class="num">3,600</td><td class="num">—</td></tr>
              <tr><td>I/S 税费</td><td>Income tax expense</td><td class="num">62,000</td><td class="num">—</td><td class="num">28,000</td><td class="num">—</td></tr>
              <tr><td>B/S 资产</td><td>Current assets</td><td class="num">325,975</td><td class="num">$312,410</td><td class="num">83,336</td><td class="num">$79,467</td></tr>
              <tr><td>B/S 资产</td><td>Plant assets (net)</td><td class="num">526,800</td><td class="num">500,000</td><td class="num">139,728</td><td class="num">125,812</td></tr>
              <tr><td>B/S 负债</td><td>Current liabilities</td><td class="num">66,325</td><td class="num">75,815</td><td class="num">35,348</td><td class="num">30,281</td></tr>
              <tr><td>B/S 负债</td><td>Long-term liabilities</td><td class="num">113,990</td><td class="num">90,000</td><td class="num">29,620</td><td class="num">25,000</td></tr>
              <tr><td>B/S 权益</td><td>Common stock, $10 par</td><td class="num">500,000</td><td class="num">500,000</td><td class="num">120,000</td><td class="num">120,000</td></tr>
              <tr><td>B/S 权益</td><td>Retained earnings</td><td class="num">172,460</td><td class="num">146,595</td><td class="num">38,096</td><td class="num">29,998</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Vertical % = (Line Item / Net Sales) × 100%   |   Average Balance = (2024 Ending + 2025 Ending) / 2',
      trap: '混合数据表陷阱：表里把 I/S 和 B/S 科目混排在一起。另外记住：2024 年 12 月 31 日余额 = 2025 年 1 月 1 日期初余额，正是算平均总资产和平均权益的关键！'
    },
    {
      page: 48,
      title: '(a) 划掉 6 行 B/S 科目 + 多步式利润表纵向分析',
      action: '用红线划掉后 6 行 B/S 科目，将前 5 行按多步式利润表结构重组，并全部除以各自 Net sales 算出占比（保留 1 位小数）。',
      explainHtml: `
        <p><strong>第一步：划掉 6 行无关科目</strong>——课件上用红线划掉 <span class="en-term">Current assets</span>、<span class="en-term">Plant assets (net)</span>、<span class="en-term">Current liabilities</span>、<span class="en-term">Long-term liabilities</span>、<span class="en-term">Common stock, $10 par</span> 与 <span class="en-term">Retained earnings</span>，它们属于资产负债表，绝不进入利润表。</p>
        <p><strong>第二步：多步式利润表（Multi-step）分层重组</strong>：</p>
        <ul>
          <li><code>Net sales − Cost of goods sold = Gross profit</code>（毛利：Duke $785,800；Lord $257,000）</li>
          <li><code>Gross profit − Operating expenses = Income from operations</code>（营业利润：Duke $545,800；Lord $175,000）</li>
          <li><code>Income from operations − Interest expense = Income before income taxes</code>（税前利润：Duke $539,000；Lord $171,400）</li>
          <li><code>Income before income taxes − Income tax expense = Net income</code>（净利润：Duke $477,000；Lord $143,400）</li>
        </ul>
        <p><strong>第三步：纵向分析（Vertical Analysis / Common-Size）</strong>——把每行金额除以各自公司的 <span class="en-term">Net sales</span>（Duke ÷ $1,849,000 = 100.0%；Lord ÷ $546,000 = 100.0%）：</p>
        <div class="callout tip">
          <strong>课件小数与格式细节核对</strong>：
          <ul>
            <li>原图小于 1% 的利息占比省去了前导零，印作 <code>.4%</code>（Duke 6,800/1,849,000 = 0.368%）与 <code>.7%</code>（Lord 3,600/546,000 = 0.659%），考场写 <code>0.4%</code> 或 <code>.4%</code> 均可。</li>
            <li>Duke 税前利润 539,000 ÷ 1,849,000 = 29.151%（数学四舍五入为 29.2%），但课件写作 <code>29.1%</code> 以使列内勾稽 <code>29.5% − .4% = 29.1%</code> 成立；最终净利润占比 <code>477,000 ÷ 1,849,000 = 25.8%</code> 依然严格精确！</li>
            <li><strong>结构结论初现</strong>：Lord 的毛利率（<strong>47.1%</strong> vs 42.5%）、营业利润率（<strong>32.1%</strong> vs 29.5%）和净利率（<strong>26.3%</strong> vs 25.8%）全部高于 Duke！</li>
          </ul>
        </div>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr>
                <th>Condensed Income Statement (2025)</th>
                <th class="num">Duke ($)</th>
                <th class="num">Duke (%)</th>
                <th class="num">Lord ($)</th>
                <th class="num">Lord (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Net sales</td><td class="num">$1,849,000</td><td class="num">100.0%</td><td class="num">$546,000</td><td class="num">100.0%</td></tr>
              <tr><td>Cost of goods sold</td><td class="num">1,063,200</td><td class="num">57.5%</td><td class="num">289,000</td><td class="num">52.9%</td></tr>
              <tr class="subtotal"><td>Gross profit</td><td class="num">785,800</td><td class="num">42.5%</td><td class="num">257,000</td><td class="num">47.1%</td></tr>
              <tr><td>Operating expenses</td><td class="num">240,000</td><td class="num">13.0%</td><td class="num">82,000</td><td class="num">15.0%</td></tr>
              <tr class="subtotal"><td>Income from operations</td><td class="num">545,800</td><td class="num">29.5%</td><td class="num">175,000</td><td class="num">32.1%</td></tr>
              <tr><td colspan="5">Other expenses and losses</td></tr>
              <tr><td class="indent-1">Interest expense</td><td class="num">6,800</td><td class="num">.4%</td><td class="num">3,600</td><td class="num">.7%</td></tr>
              <tr class="subtotal"><td>Income before income taxes</td><td class="num">539,000</td><td class="num">29.1%</td><td class="num">171,400</td><td class="num">31.4%</td></tr>
              <tr><td>Income tax expense</td><td class="num">62,000</td><td class="num">3.4%</td><td class="num">28,000</td><td class="num">5.1%</td></tr>
              <tr class="total"><td>Net income</td><td class="num">$477,000</td><td class="num">25.8%</td><td class="num">$143,400</td><td class="num">26.3%</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Vertical Analysis % = (Line Item / Net Sales) × 100%   (Note: Gross Profit % = Gross Profit Rate; Net Income % = Profit Margin)',
      trap: '做纵向分析时，每家公司务必除以「各自」的 Net sales，切忌除以 Gross profit，也不要把 Interest expense 混入 Operating expenses！'
    },
    {
      page: 49,
      title: '(b)-1 ROA 计算：平均总资产 = 流动资产 + 厂房资产净值',
      action: '看蓝框锁定左表 Net income 与右表 Current assets + Plant assets (net)，把 2025 与 2024 各自加总成 Total assets 后取平均，再算 ROA。',
      explainHtml: `
        <p><strong>为什么分母必须取两年平均？</strong>因为分子 <span class="en-term">Net income</span> 是「2025 整年流量」，而资产负债表是「年底时点存量」。将 2024 年末（= 2025 年初）与 2025 年末总资产取均值，才能真实反映全年投入资产的赚钱效率。</p>
        <p><strong>为什么 Total assets = Current assets + Plant assets (net)？</strong>题干右表仅列出这两类资产科目，两者之和即公司全部总资产（可自检：Duke 2025 总资产 $852,775 恰好等于 负债+权益 66,325+113,990+500,000+172,460 = $852,775）。</p>
        <ul>
          <li><strong>Duke Company（注 a）</strong>：
            <br>2025 总资产 = $325,975 + $526,800 = $852,775；2024 总资产 = $312,410 + $500,000 = $812,410
            <br>平均总资产 = ($852,775 + $812,410) ÷ 2 = $1,665,185 ÷ 2 = $832,592.5 → <strong>$832,593</strong>（课件取整）
            <br><strong>Duke ROA</strong> = $477,000 ÷ $832,593 = 57.291% → <strong>57.3%</strong>
          </li>
          <li><strong>Lord Company（注 b）</strong>：
            <br>2025 总资产 = $83,336 + $139,728 = $223,064；2024 总资产 = $79,467 + $125,812 = $205,279
            <br>平均总资产 = ($223,064 + $205,279) ÷ 2 = $428,343 ÷ 2 = $214,171.5 → <strong>$214,172</strong>（课件取整）
            <br><strong>Lord ROA</strong> = $143,400 ÷ $214,172 = 66.956% → <strong>67.0%</strong>
          </li>
        </ul>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="cmp-table">
            <thead>
              <tr>
                <th>ROA 拆解步骤</th>
                <th class="num">Duke Company</th>
                <th class="num">Lord Company</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2025 Total Assets (CA + Plant)</td><td class="num">$852,775</td><td class="num">$223,064</td></tr>
              <tr><td>2024 Total Assets (CA + Plant)</td><td class="num">$812,410</td><td class="num">$205,279</td></tr>
              <tr><td>Average Total Assets (精确值)</td><td class="num">$832,592.5</td><td class="num">$214,171.5</td></tr>
              <tr><td>Average Total Assets (课件取整)</td><td class="num"><strong>$832,593</strong></td><td class="num"><strong>$214,172</strong></td></tr>
              <tr><td>2025 Net Income</td><td class="num">$477,000</td><td class="num">$143,400</td></tr>
              <tr><td><strong>Return on Assets (ROA)</strong></td><td class="num"><strong>57.3%</strong></td><td class="num"><strong>67.0%</strong></td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'Return on Assets (ROA) = Net Income / Average Total Assets',
      trap: '两大常见错法：① 直接用 2025 年末资产没除以 2 取平均；② 只拿 Current assets 当总资产而漏加 Plant assets (net)，或误把 Liabilities 也加进资产分母。'
    },
    {
      page: 50,
      title: '(b)-2 ROE 计算、财务杠杆正效应与最终结论',
      action: '蓝框锁定 Net income 与右表最底两行 Common stock + Retained earnings，算平均普通股股东权益得 ROE，并结合纵向分析与 ROA/ROE 下出最终英文结论。',
      explainHtml: `
        <p><strong>ROE 公式分子与分母</strong>：<span class="en-term">ROE = (Net income − Preferred dividends) / Average common stockholders' equity</span>。本题两家公司均无优先股（Preferred dividends = $0），普通股股东权益 = <strong>Common stock + Retained earnings</strong>：</p>
        <ul>
          <li><strong>Duke Company（注 c）</strong>：
            <br>2025 普通股权益 = $500,000 + $172,460 = $672,460；2024 普通股权益 = $500,000 + $146,595 = $646,595
            <br>平均普通股权益 = ($672,460 + $646,595) ÷ 2 = $1,319,055 ÷ 2 = $659,527.5 → <strong>$659,528</strong>
            <br><strong>Duke ROE</strong> = ($477,000 − $0) ÷ $659,528 = 72.324% → <strong>72.3%</strong>
          </li>
          <li><strong>Lord Company（注 d）</strong>：
            <br>2025 普通股权益 = $120,000 + $38,096 = $158,096；2024 普通股权益 = $120,000 + $29,998 = $149,998
            <br>平均普通股权益 = ($158,096 + $149,998) ÷ 2 = $308,094 ÷ 2 = <strong>$154,047</strong>（整除）
            <br><strong>Lord ROE</strong> = ($143,400 − $0) ÷ $154,047 = 93.088% → <strong>93.1%</strong>
          </li>
        </ul>
        <div class="callout tip">
          <strong>两个考场深层问题一次讲透</strong>：
          <ol>
            <li><strong>为什么两家公司的 ROE 都高于 ROA？</strong>因为 <code>Assets = Liabilities + Stockholders' Equity</code>。存在负债时，资产分母大于股东权益分母；只要资产赚取的回报率（ROA）高于债务税后利息成本，<strong>正财务杠杆（Positive Financial Leverage）</strong>就会把股东回报放大（Duke：57.3% → 72.3%；Lord 负债率 29.1% 高于 Duke 的 21.1%，把 ROA 67.0% 进一步放大到 ROE 93.1%！）。</li>
            <li><strong>为什么绝对利润更大的 Duke（$477,000）盈利能力反而不如 Lord（$143,400）？</strong>因为 Duke 体量是 Lord 的近 4 倍，绝对美元额受规模遮蔽；剥离规模后，Lord 在纵向利润率（GP 47.1% vs 42.5%、PM 26.3% vs 25.8%）、ROA（67.0% vs 57.3%）和 ROE（93.1% vs 72.3%）上<strong>全面领先</strong>！</li>
          </ol>
        </div>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="cmp-table">
            <thead>
              <tr>
                <th>跨公司盈利能力总对比</th>
                <th class="num">Duke Company</th>
                <th class="num">Lord Company</th>
                <th>胜出方</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Gross Profit Rate (毛利率)</td><td class="num">42.5%</td><td class="num"><strong>47.1%</strong></td><td>Lord (+4.6 pp)</td></tr>
              <tr><td>Profit Margin (销售净利率)</td><td class="num">25.8%</td><td class="num"><strong>26.3%</strong></td><td>Lord (+0.5 pp)</td></tr>
              <tr><td>Asset Turnover (资产周转率)</td><td class="num">2.22 times</td><td class="num"><strong>2.55 times</strong></td><td>Lord (+0.33x)</td></tr>
              <tr><td>Return on Assets (ROA)</td><td class="num">57.3%</td><td class="num"><strong>67.0%</strong></td><td>Lord (+9.7 pp)</td></tr>
              <tr><td>Return on Common Equity (ROE)</td><td class="num">72.3%</td><td class="num"><strong>93.1%</strong></td><td>Lord (+20.8 pp)</td></tr>
              <tr><td>Debt to Assets Ratio (2025)</td><td class="num">21.1%</td><td class="num">29.1%</td><td>Lord 杠杆放大更强</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: "Return on Common Stockholders' Equity (ROE) = (Net Income − Preferred Dividends) / Average Common Stockholders' Equity",
      trap: '教师在 W08 课件 p.119 专门加页强调：算 ROE 分母时「必须把 Retained earnings 加进去」！绝不能只用 Common stock ($500,000 / $120,000) 当分母！'
    }
  ],

  deepDive: {
    essenceHtml: `
      <h3>一、横向分析 vs. 纵向分析（Horizontal &amp; Vertical Analysis）</h3>
      <div class="formula-box">
        <strong>横向分析（Horizontal / Trend Analysis）</strong>：% Change = (Current Year Amount − Base Year Amount) ÷ Base Year Amount × 100%<br>
        <strong>纵向分析（Vertical / Common-Size Analysis）</strong>：Vertical % = Line Item Amount ÷ Base Amount × 100%（利润表分母 = <strong>Net Sales</strong>；资产负债表分母 = <strong>Total Assets</strong>）
      </div>
      <ul>
        <li><strong>横向分析</strong>聚焦「同一家公司不同年份」的趋势变化（以较早年份为基期 Base Year，负变动用括号如 <code>(5.1)%</code> 表示）。</li>
        <li><strong>纵向分析</strong>把报表各行化成占总规模的百分比，从而<strong>消除体量差异（如 P13.1 中 Duke vs. Lord）</strong>；而且利润表纵向分析直接给出两个核心比率：<code>Gross Profit % = Gross Profit Rate</code>、<code>Net Income % = Profit Margin</code>！</li>
      </ul>

      <h3>二、可持续收益与盈利质量三大影响因素（W13-revision p.46 必考理论）</h3>
      <p><strong>可持续收益（<span class="en-term">Sustainable Income</span>）</strong>是指排除非经常性项目后，企业未来最有可能从正常经营活动中持续获得的盈利水平。因此 <span class="en-term">Discontinued Operations</span>（终止经营分部的当期营业损益与处置损益）必须按<strong>税后净额（Net of Tax）</strong>单独列报在 <span class="en-term">Income from continuing operations</span> 之后。</p>
      <p><strong>盈利质量（<span class="en-term">Quality of Earnings</span>）</strong>衡量报告净利润在多大程度上忠实反映可持续的真实经营业绩。考试简答题重点考查<strong>三大影响因素</strong>：</p>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr>
              <th>影响因素 (Factor)</th>
              <th>作用机制与对可比性/真实性的影响</th>
              <th>典型例子（W08 课件原例）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Alternative Accounting Methods</strong><br>会计方法与估计选择</td>
              <td>不同公司对同类交易选用不同合法会计方法，直接改变报告利润，<strong>削弱跨公司可比性（Comparability）</strong>。</td>
              <td>存货计价 <strong>FIFO vs. LIFO</strong>（物价上涨时 FIFO 结转较低 COGS、虚高毛利）；折旧方法 <strong>SL vs. DDB</strong>。</td>
            </tr>
            <tr>
              <td><strong>2. Pro Forma Income</strong><br>备考收益（非 GAAP/IFRS）</td>
              <td>管理层自愿披露、剔除了“异常/非经常项目”的调整后收益；因缺乏统一准则且受<strong>主观裁量（Management Discretion）</strong>影响，容易被用来粉饰业绩。</td>
              <td>Non-GAAP / Non-IFRS earnings（如剔除重组费用、股权激励、减值损失）。</td>
            </tr>
            <tr>
              <td><strong>3. Improper Recognition</strong><br>不当会计确认（W13 重点点名！）</td>
              <td>管理层为迎合盈利预期蓄意操纵确认时点或资产/费用归属，严重扭曲当期利润并透支未来业绩。</td>
              <td>
                ① <strong>Channel Stuffing（渠道塞货）</strong>：期末大幅折扣向经销商压货提前确认收入，导致次年销量骤降/退货激增；<br>
                ② <strong>Improper Capitalization（费用不当资本化）</strong>：把 $100,000 广告费记作无形资产而非费用，虚增利润与资产；<br>
                ③ <strong>Failure to Report All Liabilities（隐瞒负债）</strong>：漏记质保义务（warranty）、会员积分或很可能败诉的诉讼负债。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>三、ROA 杜邦拆解与 ROE 杠杆效应</h3>
      <div class="formula-box">
        <strong>杜邦拆解（Composition of ROA）</strong>：ROA = Profit Margin × Asset Turnover = (Net Income ÷ Net Sales) × (Net Sales ÷ Average Total Assets)
      </div>
      <p>在 P13.1 中：Duke 的 ROA = 25.80% × 2.22 = <strong>57.3%</strong>；Lord 的 ROA = 26.26% × 2.55 = <strong>67.0%</strong>。Lord 不仅每卖 1 美元赚得更多（Profit Margin 更高），资产周转效率也更快（Asset Turnover 更高），叠加适度负债杠杆（<code>A = L + SE</code>），最终使 ROE 从 67.0% 跃升至 <strong>93.1%</strong>。</p>
    `,
    templateHtml: `
      <h3>W13 Exam Revision 财务比率全景速查表（11 项核心必背 + 6 项辅助了解）</h3>
      <p class="callout warn"><strong>W13-revision p.47–50 原页核对</strong>：老师在 W13 复习课件中从全部 17 项比率里用黑线划掉了 6 项前期已学/辅助指标（<code>Working Capital</code>、<code>Current Ratio</code>、<code>Free Cash Flow</code>、<code>Profit Margin</code>、<code>Asset Turnover</code>、<code>Payout Ratio</code>），保留未划掉 <strong>11 项期末核心必背比率</strong>。下表完整收录全部 17 项，标注 W13 考纲状态、标准单位及平均数口径，供一步到位背诵！</p>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr>
              <th>类别</th>
              <th>比率名称</th>
              <th>W13 考纲</th>
              <th>官方公式 (Closed-Book 必背)</th>
              <th>分母口径与单位</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Liquidity</td><td>Working Capital</td><td>划掉·了解</td><td>Current Assets − Current Liabilities</td><td>期末数；$ 金额</td></tr>
            <tr><td>Liquidity</td><td>Current Ratio</td><td>划掉·了解</td><td>Current Assets ÷ Current Liabilities</td><td>期末数；<code>x.xx : 1</code></td></tr>
            <tr><td>Liquidity</td><td><strong>Inventory Turnover</strong></td><td><strong>★ 必背 #1</strong></td><td>Cost of Goods Sold ÷ Average Inventory</td><td>平均数；<code>x.x times</code></td></tr>
            <tr><td>Liquidity</td><td><strong>Days in Inventory</strong></td><td><strong>★ 必背 #2</strong></td><td>365 days ÷ Inventory Turnover</td><td>用 365；<code>x.x days</code></td></tr>
            <tr><td>Liquidity</td><td><strong>Accounts Receivable Turnover</strong></td><td><strong>★ 必背 #3</strong></td><td>Net Credit Sales ÷ Average Net Accounts Receivable</td><td>净赊销额 / 平均；<code>x.x times</code></td></tr>
            <tr><td>Liquidity</td><td><strong>Average Collection Period</strong></td><td><strong>★ 必背 #4</strong></td><td>365 days ÷ Accounts Receivable Turnover</td><td>用 365；<code>x.x days</code></td></tr>
            <tr><td>Solvency</td><td><strong>Debt to Assets Ratio</strong></td><td><strong>★ 必背 #5</strong></td><td>Total Liabilities ÷ Total Assets</td><td>期末数；<code>x.x%</code></td></tr>
            <tr><td>Solvency</td><td><strong>Times Interest Earned</strong></td><td><strong>★ 必背 #6</strong></td><td>(Net Income + Interest Expense + Income Tax Expense) ÷ Interest Expense</td><td>分子为 EBIT；<code>x.x times</code></td></tr>
            <tr><td>Solvency</td><td>Free Cash Flow</td><td>划掉·了解</td><td>Net Cash Provided by Operating Activities − CapEx − Cash Dividends</td><td>现金流量表；$ 金额</td></tr>
            <tr><td>Profitability</td><td><strong>ROE</strong></td><td><strong>★ 必背 #7</strong></td><td>(Net Income − Preferred Dividends) ÷ Average Common Stockholders' Equity</td><td>平均数(含R/E)；<code>x.x%</code></td></tr>
            <tr><td>Profitability</td><td><strong>ROA</strong></td><td><strong>★ 必背 #8</strong></td><td>Net Income ÷ Average Total Assets</td><td>平均数；<code>x.x%</code></td></tr>
            <tr><td>Profitability</td><td>Profit Margin</td><td>划掉·关联</td><td>Net Income ÷ Net Sales</td><td>即纵向分析 NI%；<code>x.x%</code></td></tr>
            <tr><td>Profitability</td><td>Asset Turnover</td><td>划掉·关联</td><td>Net Sales ÷ Average Total Assets</td><td>平均数；<code>x.xx times</code></td></tr>
            <tr><td>Profitability</td><td><strong>Gross Profit Rate</strong></td><td><strong>★ 必背 #9</strong></td><td>Gross Profit ÷ Net Sales</td><td>即纵向分析 GP%；<code>x.x%</code></td></tr>
            <tr><td>Profitability</td><td><strong>Earnings Per Share (EPS)</strong></td><td><strong>★ 必背 #10</strong></td><td>(Net Income − Preferred Dividends) ÷ Weighted-Average Common Shares</td><td>加权平均股数；<code>$x.xx</code></td></tr>
            <tr><td>Profitability</td><td><strong>Price-Earnings (P-E) Ratio</strong></td><td><strong>★ 必背 #11</strong></td><td>Market Price per Share ÷ Earnings per Share</td><td>股价÷EPS；<code>x.x times</code></td></tr>
            <tr><td>Profitability</td><td>Payout Ratio</td><td>划掉·了解</td><td>Cash Dividends Declared on Common Stock ÷ Net Income</td><td>普通股股利；<code>x.x%</code></td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout en">
        <strong>考场英文分析答题模板（结合 P13.1 &amp; W13 p.46）</strong><br>
        "Based solely on dollar amounts, [Company A] appears more profitable because its net income ($X) exceeds [Company B]'s ($Y). However, vertical analysis shows that [Company B] achieves a higher gross profit rate (__% vs. __%) and profit margin (__% vs. __%). Furthermore, [Company B] reports both a higher ROA (__% vs. __%) and a higher ROE (__% vs. __%). Therefore, [Company B] is relatively more profitable. Note that a single ratio should never be evaluated in isolation; it must be interpreted alongside past trends, competitors, and industry norms."
      </div>
    `,
    theoryQA: [
      {
        q: 'Why is Lord Company considered more profitable than Duke Company even though Duke reports much higher dollar net income ($477,000 vs. $143,400)?',
        qZh: '为什么 Duke 的净利润绝对额（$477,000）远高于 Lord（$143,400），但结论却是 Lord 公司更具盈利能力？',
        answerEn: 'Absolute dollar amounts reflect company size rather than profitability efficiency, as Duke Company has nearly four times the assets and sales of Lord Company. When standardized for size through vertical analysis, Lord earns a higher gross profit rate (47.1% vs. 42.5%), income from operations percentage (32.1% vs. 29.5%), and profit margin (26.3% vs. 25.8%). More importantly, Lord generates higher returns per dollar invested, achieving both a higher return on assets (67.0% vs. 57.3%) and a higher return on common stockholders’ equity (93.1% vs. 72.3%). Therefore, Lord Company is more profitable.',
        keyPointsZh: '① 先点破绝对美元额受公司规模（assets & sales）影响，不能直接衡量盈利效率；② 列举纵向分析三大百分比（Gross profit rate、Operating margin、Profit margin）Lord 均胜出；③ 列举 ROA（67.0% vs 57.3%）与 ROE（93.1% vs 72.3%）证明每 1 元资产和每 1 元股东权益的回报率均更高。'
      },
      {
        q: 'Define "Quality of Earnings" and explain three factors that may impair it, including specific examples of improper recognition.',
        qZh: '什么是「盈利质量（Quality of Earnings）」？简述影响盈利质量的三大因素，并举出不当会计确认的具体例子。',
        answerEn: 'Quality of earnings refers to the extent to which a company’s reported net income faithfully reflects its sustainable operating performance and provides full, transparent information without misleading financial statement users. Three main factors affect quality of earnings: (1) Alternative accounting methods (such as FIFO vs. LIFO or straight-line vs. accelerated depreciation), which reduce comparability across firms; (2) Pro forma income (Non-GAAP/Non-IFRS earnings), which relies on management discretion to exclude selected items and lacks standardized rules; and (3) Improper recognition, where management manipulates timing or classification to boost earnings—such as channel stuffing (pushing goods to distributors at year-end with steep discounts), improper capitalization of operating expenses (recording advertising costs as an intangible asset rather than an expense), or failing to report all liabilities (omitting warranty or probable litigation obligations).',
        keyPointsZh: '① 定义核心词：faithfully reflect sustainable operating performance；② 三大因素缺一不可：Alternative accounting methods（降可比性）、Pro forma income（主观裁量/非准则）、Improper recognition（蓄意操纵）；③ 不当确认至少写出 2–3 个具体手法（Channel stuffing、Improper capitalization of operating expenses、Failure to report all liabilities）。'
      },
      {
        q: 'Explain the difference between Horizontal Analysis and Vertical Analysis, and why Return on Common Stockholders’ Equity (ROE) is typically higher than Return on Assets (ROA).',
        qZh: '比较横向分析与纵向分析的区别，并解释为什么 ROE 通常高于 ROA？',
        answerEn: 'Horizontal analysis (trend analysis) compares a single financial statement item across different periods using an earlier base year to measure dollar and percentage changes over time, making it ideal for intracompany evaluation. Vertical analysis (common-size analysis) expresses each line item within a single period as a percentage of a base figure (Net Sales on the income statement; Total Assets on the balance sheet), eliminating scale differences so companies of different sizes can be compared directly. Meanwhile, ROE is typically higher than ROA because of the accounting equation (Assets = Liabilities + Stockholders’ Equity). As long as a company uses debt financing and earns a return on assets exceeding the after-tax cost of borrowing, positive financial leverage magnifies the return earned by common stockholders above ROA.',
        keyPointsZh: '① 横向分析 = 跨期对比同项目（以基年为分母，看趋势）；② 纵向分析 = 同期间各行占基数（Net Sales 或 Total Assets）百分比（消规模，做跨公司对比）；③ ROE > ROA 必须点出会计恒等式 A = L + SE 导致总资产分母大于股东权益分母，从而产生正财务杠杆放大效应。'
      }
    ]
  },

  mastery: {
    pitfalls: [
      {
        title: '周转率、ROA、ROE 分母忘取两年平均（混用 Flow 与 Stock 口径）',
        wrong: '算 Duke 的 ROA 时直接用 2025 年末总资产 $852,775 做分母，得出 $477,000 / $852,775 = 55.9%。',
        right: '分子（Net income / Net sales / COGS）是全年流量，分母（Total assets / Common equity / AR / Inventory）是时点存量，必须用 (2024年末 + 2025年末) ÷ 2 取平均（Duke Avg TA = $832,593 → 57.3%）。仅 Current Ratio 和 Debt to Assets Ratio 直接用期末余额。',
        why: '因为资产在年内持续变化，只看年底瞬间余额会低估或高估全年平均占用资本。'
      },
      {
        title: '计算 ROE 分母时漏加 Retained Earnings（或有优先股时忘扣 Preferred Dividends）',
        wrong: '看到 Common stock = $500,000 就直接用 $477,000 ÷ $500,000 = 95.4% 当作 Duke 的 ROE。',
        right: '普通股股东权益 = Common stock + Retained earnings（若有 APIC/AOCI 也加，减 Treasury stock）。Duke 平均权益 = ($672,460 + $646,595) ÷ 2 = $659,528 → 72.3%。存在优先股时，分子要减 Preferred dividends 且分母要剔除 Preferred stock。',
        why: '留存收益归属于普通股股东而非债权人，W08 课件 p.119 专门用一页蓝字强调不得遗漏 Retained Earnings。'
      },
      {
        title: 'ROA 分母漏加 Plant Assets (net) 或把 B/S 科目混入利润表',
        wrong: '编利润表时把 Current assets 或 Retained earnings 放进去；或算 ROA 时只拿 Current assets ($325,975 / $312,410) 当总资产。',
        right: '编利润表前先划掉全部 6 个资产负债表科目；算 ROA 时 Total assets = Current assets + Plant assets (net)。',
        why: '总资产包含全部流动资产与非流动长期资产，而利润表只反映收入、成本、营业费用、利息与所得税。'
      },
      {
        title: 'Times Interest Earned 分子漏加回 Income Tax Expense 或 Interest Expense',
        wrong: '直接用 Net income ÷ Interest expense，或只加回 Interest expense 忘了加回所得税。',
        right: 'TIE = (Net income + Interest expense + Income tax expense) ÷ Interest expense（分子是税前息前利润 EBIT）。以 Duke 为例：($477,000 + $6,800 + $62,000) ÷ $6,800 = $545,800 ÷ $6,800 = 80.3 times！',
        why: '利息是在计算所得税之前扣除的，因此企业用来付利息的利润基数是扣除利息和所得税之前的 EBIT。'
      },
      {
        title: '仅凭绝对美元额或孤立单一比率下盈利能力结论',
        wrong: '看见 Duke 净利润 $477,000 远高于 Lord 的 $143,400，就判断 Duke 更赚钱。',
        right: '必须用相对百分比与比率消除规模影响：Lord 的毛利率（47.1% > 42.5%）、净利率（26.3% > 25.8%）、ROA（67.0% > 57.3%）与 ROE（93.1% > 72.3%）全部高于 Duke，因此 Lord 更盈利。',
        why: '大公司利润总额高往往只是因为投入了更多资本和资产，不代表单位资本效率更高。'
      }
    ],

    variations: [
      {
        scenario: '考场变形 1：题目中出现优先股（Preferred Stock）与优先股股利（Preferred Dividends）时如何算 ROE、ROA 与 EPS？',
        solutionHtml: `
          <p><strong>应对原则</strong>：区分「全公司总资产」与「普通股股东专属权益」：</p>
          <ul>
            <li><strong>ROA 分子不减优先股股利</strong>：<code>ROA = Net Income ÷ Average Total Assets</code>（因为总资产既包含普通股也包含优先股和债权资金）。</li>
            <li><strong>ROE 与 EPS 分子必须减去 Preferred Dividends，且 ROE 分母必须剔除 Preferred Stock！</strong></li>
          </ul>
          <div class="callout tip">
            <strong>快速数值演练</strong>：假设某公司 2025 年 Net income = $200,000，宣告优先股股利 $20,000；2024/2025 末 Total Stockholders' Equity 分别为 $900,000 / $1,100,000（其中各含 Preferred stock $100,000）：<br>
            • 普通股权益：2024 = $800,000，2025 = $1,000,000 → 平均普通股权益 = <strong>$900,000</strong><br>
            • 归属于普通股利润 = $200,000 − $20,000 = <strong>$180,000</strong><br>
            • <strong>ROE = $180,000 ÷ $900,000 = 20.0%</strong>（切忌拿 $200,000 ÷ $1,000,000 = 20% 蒙混过关！）
          </div>
        `
      },
      {
        scenario: '考场变形 2：题目只提供单期（例如仅 2025 年）资产负债表，未给 2024 年数据时怎么办？',
        solutionHtml: `
          <p><strong>应对策略</strong>：</p>
          <ol>
            <li>先通读题干附注是否用文字补充了期初余额（例如“Beginning total assets were $…”）——若有，照常算 <code>(Beg + End) ÷ 2</code>。</li>
            <li>若确实只有单期期末资产负债表且无期初文字说明：<strong>Current Ratio</strong> 与 <strong>Debt to Assets Ratio</strong> 本来就使用期末数，不受影响；而 <strong>ROA / ROE / 周转率</strong> 在实务与考场无法求均值时，应使用期末数替代分母并明确注明假设 <em>"(Using ending balance as average balance data is not provided)"</em>。</li>
          </ol>
        `
      },
      {
        scenario: '考场变形 3：计算题 + 盈利质量综合追问——管理层做了 Channel Stuffing 或 Improper Capitalization 后对核心比率有何扭曲？',
        solutionHtml: `
          <p>按以下「报表科目 → 比率方向」两步法答题稳拿满分：</p>
          <ul>
            <li><strong>Channel Stuffing（年底压货虚增赊销 $100k）</strong>：虚增当期 Net Sales、Net Income 与期末 Accounts Receivable → 虚高当期 Profit Margin、ROA、ROE，但期末 AR 暴增会拉低次年或当期 AR Turnover（延长 Average Collection Period），且透支次年收入/触发次年退货。</li>
            <li><strong>Improper Capitalization（把 $30k 广告费记为无形资产）</strong>：少记 Operating Expense → 虚增 EBIT 与 Net Income，同时虚增 Ending Total Assets 与 Retained Earnings → 人为抬高 Profit Margin、TIE、ROA 与 ROE，严重损害 <span class="en-term">Quality of Earnings</span>。</li>
          </ul>
        `
      }
    ],

    workedSolutionTitle: 'P13.1 完整规范解答（Duke vs. Lord 纵向利润表 + ROA & ROE + 结论）',
    workedSolutionHtml: `
      <p><strong>(a) Condensed Income Statements &amp; Vertical Analysis (For the Year Ended December 31, 2025)</strong></p>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th>Line Item</th>
              <th class="num">Duke ($)</th>
              <th class="num">Duke (%)</th>
              <th class="num">Lord ($)</th>
              <th class="num">Lord (%)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Net sales</td><td class="num">$1,849,000</td><td class="num"><span class="num-mask">100.0%</span></td><td class="num">$546,000</td><td class="num"><span class="num-mask">100.0%</span></td></tr>
            <tr><td>Cost of goods sold</td><td class="num">1,063,200</td><td class="num"><span class="num-mask">57.5%</span></td><td class="num">289,000</td><td class="num"><span class="num-mask">52.9%</span></td></tr>
            <tr class="subtotal"><td>Gross profit</td><td class="num"><span class="num-mask">785,800</span></td><td class="num"><span class="num-mask">42.5%</span></td><td class="num"><span class="num-mask">257,000</span></td><td class="num"><span class="num-mask">47.1%</span></td></tr>
            <tr><td>Operating expenses</td><td class="num">240,000</td><td class="num"><span class="num-mask">13.0%</span></td><td class="num">82,000</td><td class="num"><span class="num-mask">15.0%</span></td></tr>
            <tr class="subtotal"><td>Income from operations</td><td class="num"><span class="num-mask">545,800</span></td><td class="num"><span class="num-mask">29.5%</span></td><td class="num"><span class="num-mask">175,000</span></td><td class="num"><span class="num-mask">32.1%</span></td></tr>
            <tr><td colspan="5">Other expenses and losses</td></tr>
            <tr><td class="indent-1">Interest expense</td><td class="num">6,800</td><td class="num"><span class="num-mask">.4%</span></td><td class="num">3,600</td><td class="num"><span class="num-mask">.7%</span></td></tr>
            <tr class="subtotal"><td>Income before income taxes</td><td class="num"><span class="num-mask">539,000</span></td><td class="num"><span class="num-mask">29.1%</span></td><td class="num"><span class="num-mask">171,400</span></td><td class="num"><span class="num-mask">31.4%</span></td></tr>
            <tr><td>Income tax expense</td><td class="num">62,000</td><td class="num"><span class="num-mask">3.4%</span></td><td class="num">28,000</td><td class="num"><span class="num-mask">5.1%</span></td></tr>
            <tr class="total"><td>Net income</td><td class="num"><span class="num-mask">$477,000</span></td><td class="num"><span class="num-mask">25.8%</span></td><td class="num"><span class="num-mask">$143,400</span></td><td class="num"><span class="num-mask">26.3%</span></td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-top:14px"><strong>(b) Return on Assets (ROA) &amp; Return on Common Stockholders' Equity (ROE)</strong></p>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr><th>Metric &amp; Workings</th><th class="num">Duke Company</th><th class="num">Lord Company</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Average Total Assets</strong><br><small>Total Assets = Current Assets + Plant Assets (net)</small></td>
              <td class="num">($852,775 + $812,410) ÷ 2 = <span class="num-mask">$832,593</span></td>
              <td class="num">($223,064 + $205,279) ÷ 2 = <span class="num-mask">$214,172</span></td>
            </tr>
            <tr>
              <td><strong>Return on Assets (ROA)</strong><br><small>Net Income ÷ Average Total Assets</small></td>
              <td class="num">$477,000 ÷ $832,593 = <span class="num-mask">57.3%</span></td>
              <td class="num">$143,400 ÷ $214,172 = <span class="num-mask">67.0%</span></td>
            </tr>
            <tr>
              <td><strong>Average Common Stockholders' Equity</strong><br><small>Common Stock + Retained Earnings</small></td>
              <td class="num">($672,460 + $646,595) ÷ 2 = <span class="num-mask">$659,528</span></td>
              <td class="num">($158,096 + $149,998) ÷ 2 = <span class="num-mask">$154,047</span></td>
            </tr>
            <tr>
              <td><strong>Return on Common Equity (ROE)</strong><br><small>(Net Income − Preferred Div.) ÷ Avg. Common Equity</small></td>
              <td class="num">$477,000 ÷ $659,528 = <span class="num-mask">72.3%</span></td>
              <td class="num">$143,400 ÷ $154,047 = <span class="num-mask">93.1%</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout en" style="margin-top:12px">
        <strong>Conclusion (Part b)</strong>: Although Duke Company reports higher absolute dollar profits, vertical analysis shows Lord Company outperforms Duke on gross profit rate (<span class="num-mask">47.1%</span> vs. <span class="num-mask">42.5%</span>), income from operations (<span class="num-mask">32.1%</span> vs. <span class="num-mask">29.5%</span>), and profit margin (<span class="num-mask">26.3%</span> vs. <span class="num-mask">25.8%</span>). Furthermore, Lord's ROA (<span class="num-mask">67.0%</span> vs. <span class="num-mask">57.3%</span>) and ROE (<span class="num-mask">93.1%</span> vs. <span class="num-mask">72.3%</span>) both exceed Duke's. Therefore, <strong>Lord Company is more profitable</strong>.
      </div>
    `
  },

  lab: {
    title: '财务分析与比率工作台（P13.1 跨公司对比 & 杜邦/杠杆交互器）',
    desc: '支持在「P13.1 Duke vs. Lord」「高杠杆 vs. 稳健型」「自定义公司对比」之间一键切换，修改利润表与两年资产负债表参数，实时生成纵向百分比利润表、ROA（含杜邦拆解）、ROE、财务杠杆差值（ROE − ROA）与结论解读。',
    render: function (mountEl) {
      var PRESETS = {
        p13: {
          label: 'P13.1：Duke vs. Lord',
          nameA: 'Duke Company',
          nameB: 'Lord Company',
          a: { sales: 1849000, cogs: 1063200, opex: 240000, interest: 6800, tax: 62000, prefDiv: 0, ca25: 325975, pa25: 526800, ca24: 312410, pa24: 500000, liab25: 180315, cs25: 500000, re25: 172460, cs24: 500000, re24: 146595 },
          b: { sales: 546000, cogs: 289000, opex: 82000, interest: 3600, tax: 28000, prefDiv: 0, ca25: 83336, pa25: 139728, ca24: 79467, pa24: 125812, liab25: 64968, cs25: 120000, re25: 38096, cs24: 120000, re24: 29998 }
        },
        leverage: {
          label: '变体：优先股 + 高杠杆对比',
          nameA: 'Company A (高杠杆)',
          nameB: 'Company B (低杠杆+优先股)',
          a: { sales: 1200000, cogs: 720000, opex: 240000, interest: 40000, tax: 40000, prefDiv: 0, ca25: 350000, pa25: 650000, ca24: 320000, pa24: 600000, liab25: 650000, cs25: 200000, re25: 150000, cs24: 200000, re24: 120000 },
          b: { sales: 1200000, cogs: 720000, opex: 240000, interest: 8000, tax: 46400, prefDiv: 18000, ca25: 400000, pa25: 600000, ca24: 380000, pa24: 580000, liab25: 200000, cs25: 500000, re25: 300000, cs24: 500000, re24: 260000 }
        },
        custom: {
          label: '单公司精算：Chicago Cereal ($000)',
          nameA: 'Chicago Cereal 2025 ($000)',
          nameB: '行业基准参考 ($000)',
          a: { sales: 11776, cogs: 6597, opex: 3311, interest: 321, tax: 444, prefDiv: 0, ca25: 2717, pa25: 8680, ca24: 2500, pa24: 8214, liab25: 8871, cs25: 500, re25: 2026, cs24: 500, re24: 1569 },
          b: { sales: 17910, cogs: 11540, opex: 3474, interest: 196, tax: 876, prefDiv: 0, ca25: 4500, pa25: 11000, ca24: 4300, pa24: 10500, liab25: 8500, cs25: 2000, re25: 5000, cs24: 2000, re24: 4400 }
        }
      };

      var activePreset = 'p13';
      var activeTarget = 'a';
      var state = JSON.parse(JSON.stringify(PRESETS.p13));

      function fmtMoney(n) {
        var r = Math.round(n);
        if (r < 0) return '($' + Math.abs(r).toLocaleString('en-US') + ')';
        return '$' + r.toLocaleString('en-US');
      }

      function fmtAvg(n) {
        var abs = Math.abs(n);
        var formatted = Number.isInteger(abs)
          ? abs.toLocaleString('en-US')
          : abs.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        return n < 0 ? '($' + formatted + ')' : '$' + formatted;
      }

      function fmtPct(v) {
        if (!isFinite(v)) return '—';
        if (v < 0) return '(' + Math.abs(v).toFixed(1) + '%)';
        return v.toFixed(1) + '%';
      }

      function calcCompany(c) {
        var sales = Math.max(1, Number(c.sales) || 1);
        var cogs = Number(c.cogs) || 0;
        var opex = Number(c.opex) || 0;
        var interest = Number(c.interest) || 0;
        var tax = Number(c.tax) || 0;
        var prefDiv = Number(c.prefDiv) || 0;

        var gp = sales - cogs;
        var opInc = gp - opex;
        var ebt = opInc - interest;
        var ni = ebt - tax;

        var ta25 = (Number(c.ca25) || 0) + (Number(c.pa25) || 0);
        var ta24 = (Number(c.ca24) || 0) + (Number(c.pa24) || 0);
        var avgTa = Math.max(0.0001, (ta25 + ta24) / 2);

        var eq25 = (Number(c.cs25) || 0) + (Number(c.re25) || 0);
        var eq24 = (Number(c.cs24) || 0) + (Number(c.re24) || 0);
        var avgEq = Math.max(0.0001, (eq25 + eq24) / 2);

        var liab25 = Number(c.liab25) || 0;
        var gpr = (gp / sales) * 100;
        var opMargin = (opInc / sales) * 100;
        var pm = (ni / sales) * 100;
        var ato = sales / avgTa;
        var roa = (ni / avgTa) * 100;
        var roe = ((ni - prefDiv) / avgEq) * 100;
        var dta = ta25 > 0 ? (liab25 / ta25) * 100 : 0;
        var tie = interest > 0 ? (ni + interest + tax) / interest : Infinity;

        return {
          sales: sales, cogs: cogs, gp: gp, opex: opex, opInc: opInc,
          interest: interest, ebt: ebt, tax: tax, ni: ni, prefDiv: prefDiv,
          ta25: ta25, ta24: ta24, avgTa: avgTa,
          eq25: eq25, eq24: eq24, avgEq: avgEq,
          liab25: liab25, gpr: gpr, opMargin: opMargin, pm: pm, ato: ato,
          roa: roa, roe: roe, spread: roe - roa, dta: dta, tie: tie
        };
      }

      var FIELDS = [
        { key: 'sales', label: 'Net Sales (净销售额)' },
        { key: 'cogs', label: 'Cost of Goods Sold' },
        { key: 'opex', label: 'Operating Expenses' },
        { key: 'interest', label: 'Interest Expense' },
        { key: 'tax', label: 'Income Tax Expense' },
        { key: 'prefDiv', label: 'Preferred Dividends' },
        { key: 'ca25', label: '2025 Current Assets' },
        { key: 'pa25', label: '2025 Plant Assets (net)' },
        { key: 'ca24', label: '2024 Current Assets' },
        { key: 'pa24', label: '2024 Plant Assets (net)' },
        { key: 'cs25', label: '2025 Common Stock' },
        { key: 're25', label: '2025 Retained Earnings' },
        { key: 'cs24', label: '2024 Common Stock' },
        { key: 're24', label: '2024 Retained Earnings' },
        { key: 'liab25', label: '2025 Total Liabilities' }
      ];

      function renderUI() {
        var presetHtml = Object.keys(PRESETS).map(function (k) {
          return '<button type="button" class="lab-pill' + (activePreset === k ? ' active' : '') + '" data-preset="' + k + '">' + PRESETS[k].label + '</button>';
        }).join('');

        var editSwitchHtml =
          '<button type="button" class="lab-pill' + (activeTarget === 'a' ? ' active' : '') + '" data-target="a">编辑：' + state.nameA + '</button>' +
          '<button type="button" class="lab-pill' + (activeTarget === 'b' ? ' active' : '') + '" data-target="b">编辑：' + state.nameB + '</button>';

        var targetData = state[activeTarget];
        var controlsHtml = FIELDS.map(function (f) {
          return '<div class="lab-field"><label>' + f.label + '</label><input type="number" step="any" data-field="' + f.key + '" value="' + targetData[f.key] + '"></div>';
        }).join('');

        mountEl.innerHTML =
          '<div class="lab-pills" data-role="presets">' + presetHtml + '</div>' +
          '<div class="lab-pills" data-role="targets">' + editSwitchHtml + '</div>' +
          '<div class="lab-controls">' + controlsHtml + '</div>' +
          '<div class="lab-kpi-grid" data-role="kpis"></div>' +
          '<div class="lab-out" data-role="out"></div>';

        mountEl.querySelectorAll('[data-preset]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activePreset = btn.getAttribute('data-preset');
            state = JSON.parse(JSON.stringify(PRESETS[activePreset]));
            renderUI();
          });
        });

        mountEl.querySelectorAll('[data-target]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activeTarget = btn.getAttribute('data-target');
            renderUI();
          });
        });

        mountEl.querySelectorAll('[data-field]').forEach(function (inp) {
          inp.addEventListener('input', function () {
            var k = inp.getAttribute('data-field');
            state[activeTarget][k] = Number(inp.value) || 0;
            updateOutput();
          });
        });

        updateOutput();
      }

      function updateOutput() {
        var rA = calcCompany(state.a);
        var rB = calcCompany(state.b);

        var kpiEl = mountEl.querySelector('[data-role="kpis"]');
        var outEl = mountEl.querySelector('[data-role="out"]');

        kpiEl.innerHTML =
          '<div class="lab-kpi"><div class="kpi-label">Profit Margin (净利率)</div><div class="kpi-val">' + fmtPct(rA.pm) + ' vs ' + fmtPct(rB.pm) + '</div><div class="kpi-sub">GP Rate: ' + fmtPct(rA.gpr) + ' vs ' + fmtPct(rB.gpr) + '</div></div>' +
          '<div class="lab-kpi"><div class="kpi-label">ROA (总资产报酬率)</div><div class="kpi-val">' + fmtPct(rA.roa) + ' vs ' + fmtPct(rB.roa) + '</div><div class="kpi-sub">PM×ATO: ' + rA.ato.toFixed(2) + 'x vs ' + rB.ato.toFixed(2) + 'x</div></div>' +
          '<div class="lab-kpi"><div class="kpi-label">ROE (普通股权益报酬率)</div><div class="kpi-val">' + fmtPct(rA.roe) + ' vs ' + fmtPct(rB.roe) + '</div><div class="kpi-sub">含 R/E，扣优先股利</div></div>' +
          '<div class="lab-kpi"><div class="kpi-label">杠杆利差 (ROE − ROA)</div><div class="kpi-val">' + (rA.spread >= 0 ? '+' : '') + rA.spread.toFixed(1) + 'pp / ' + (rB.spread >= 0 ? '+' : '') + rB.spread.toFixed(1) + 'pp</div><div class="kpi-sub">负债率: ' + fmtPct(rA.dta) + ' vs ' + fmtPct(rB.dta) + '</div></div>';

        var winner = Math.abs(rA.roe - rB.roe) < 0.05 && Math.abs(rA.roa - rB.roa) < 0.05
          ? '两家公司当前相对盈利能力基本持平'
          : (rB.roa > rA.roa && rB.roe > rA.roe ? state.nameB + ' 在 ROA 与 ROE 上全面更盈利'
            : (rA.roa > rB.roa && rA.roe > rB.roe ? state.nameA + ' 在 ROA 与 ROE 上全面更盈利'
              : (rB.roe > rA.roe ? state.nameB + ' 股东权益回报率更高（需同步关注杠杆风险）' : state.nameA + ' 股东权益回报率更高（需同步关注杠杆风险）')));

        var levNoteA = rA.spread > 0
          ? state.nameA + ' 呈现正财务杠杆效应（ROE ' + fmtPct(rA.roe) + ' > ROA ' + fmtPct(rA.roa) + '，放大 +' + rA.spread.toFixed(1) + ' 个百分点）。'
          : state.nameA + ' 杠杆为负或为零（ROE ≤ ROA，可能是利息/优先股利负担过重或资产回报偏低）。';
        var levNoteB = rB.spread > 0
          ? state.nameB + ' 呈现正财务杠杆效应（ROE ' + fmtPct(rB.roe) + ' > ROA ' + fmtPct(rB.roa) + '，放大 +' + rB.spread.toFixed(1) + ' 个百分点）。'
          : state.nameB + ' 杠杆为负或为零（ROE ≤ ROA，可能是利息/优先股利负担过重或资产回报偏低）。';

        outEl.innerHTML =
          '<div class="table-wrap">' +
            '<table class="fin-table">' +
              '<thead><tr><th>多步式利润表与纵向分析</th><th class="num">' + state.nameA + ' ($)</th><th class="num">%</th><th class="num">' + state.nameB + ' ($)</th><th class="num">%</th></tr></thead>' +
              '<tbody>' +
                '<tr><td>Net sales</td><td class="num">' + fmtMoney(rA.sales) + '</td><td class="num">100.0%</td><td class="num">' + fmtMoney(rB.sales) + '</td><td class="num">100.0%</td></tr>' +
                '<tr><td>Cost of goods sold</td><td class="num">' + fmtMoney(rA.cogs) + '</td><td class="num">' + fmtPct((rA.cogs / rA.sales) * 100) + '</td><td class="num">' + fmtMoney(rB.cogs) + '</td><td class="num">' + fmtPct((rB.cogs / rB.sales) * 100) + '</td></tr>' +
                '<tr class="subtotal"><td>Gross profit</td><td class="num">' + fmtMoney(rA.gp) + '</td><td class="num">' + fmtPct(rA.gpr) + '</td><td class="num">' + fmtMoney(rB.gp) + '</td><td class="num">' + fmtPct(rB.gpr) + '</td></tr>' +
                '<tr><td>Operating expenses</td><td class="num">' + fmtMoney(rA.opex) + '</td><td class="num">' + fmtPct((rA.opex / rA.sales) * 100) + '</td><td class="num">' + fmtMoney(rB.opex) + '</td><td class="num">' + fmtPct((rB.opex / rB.sales) * 100) + '</td></tr>' +
                '<tr class="subtotal"><td>Income from operations</td><td class="num">' + fmtMoney(rA.opInc) + '</td><td class="num">' + fmtPct(rA.opMargin) + '</td><td class="num">' + fmtMoney(rB.opInc) + '</td><td class="num">' + fmtPct(rB.opMargin) + '</td></tr>' +
                '<tr><td class="indent-1">Interest expense</td><td class="num">' + fmtMoney(rA.interest) + '</td><td class="num">' + fmtPct((rA.interest / rA.sales) * 100) + '</td><td class="num">' + fmtMoney(rB.interest) + '</td><td class="num">' + fmtPct((rB.interest / rB.sales) * 100) + '</td></tr>' +
                '<tr class="subtotal"><td>Income before income taxes</td><td class="num">' + fmtMoney(rA.ebt) + '</td><td class="num">' + fmtPct((rA.ebt / rA.sales) * 100) + '</td><td class="num">' + fmtMoney(rB.ebt) + '</td><td class="num">' + fmtPct((rB.ebt / rB.sales) * 100) + '</td></tr>' +
                '<tr><td>Income tax expense</td><td class="num">' + fmtMoney(rA.tax) + '</td><td class="num">' + fmtPct((rA.tax / rA.sales) * 100) + '</td><td class="num">' + fmtMoney(rB.tax) + '</td><td class="num">' + fmtPct((rB.tax / rB.sales) * 100) + '</td></tr>' +
                '<tr class="total"><td>Net income</td><td class="num">' + fmtMoney(rA.ni) + '</td><td class="num">' + fmtPct(rA.pm) + '</td><td class="num">' + fmtMoney(rB.ni) + '</td><td class="num">' + fmtPct(rB.pm) + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="table-wrap" style="margin-top:10px">' +
            '<table class="cmp-table">' +
              '<thead><tr><th>关键比率与杜邦拆解明细</th><th class="num">' + state.nameA + '</th><th class="num">' + state.nameB + '</th></tr></thead>' +
              '<tbody>' +
                '<tr><td>Average Total Assets = (2025 + 2024) ÷ 2</td><td class="num">' + fmtAvg(rA.avgTa) + '</td><td class="num">' + fmtAvg(rB.avgTa) + '</td></tr>' +
                '<tr><td>Asset Turnover = Net Sales ÷ Avg. Total Assets</td><td class="num">' + rA.ato.toFixed(2) + ' times</td><td class="num">' + rB.ato.toFixed(2) + ' times</td></tr>' +
                '<tr><td>ROA = Net Income ÷ Avg. Total Assets (PM × ATO)</td><td class="num"><strong>' + fmtPct(rA.roa) + '</strong></td><td class="num"><strong>' + fmtPct(rB.roa) + '</strong></td></tr>' +
                '<tr><td>Average Common Equity (CS + R/E)</td><td class="num">' + fmtAvg(rA.avgEq) + '</td><td class="num">' + fmtAvg(rB.avgEq) + '</td></tr>' +
                '<tr><td>ROE = (NI − Pref. Div.) ÷ Avg. Common Equity</td><td class="num"><strong>' + fmtPct(rA.roe) + '</strong></td><td class="num"><strong>' + fmtPct(rB.roe) + '</strong></td></tr>' +
                '<tr><td>Times Interest Earned (EBIT ÷ Interest)</td><td class="num">' + (isFinite(rA.tie) ? rA.tie.toFixed(1) + ' times' : '∞') + '</td><td class="num">' + (isFinite(rB.tie) ? rB.tie.toFixed(1) + ' times' : '∞') + '</td></tr>' +
                '<tr><td>Debt to Assets Ratio (2025)</td><td class="num">' + fmtPct(rA.dta) + '</td><td class="num">' + fmtPct(rB.dta) + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="callout tip" style="margin-top:10px">' +
            '<strong>实时诊断结论</strong>：' + winner + '。<br>' + levNoteA + '<br>' + levNoteB +
          '</div>';
      }

      renderUI();
    }
  }
};

window.AF5108_TOPICS.t5 = {
  id: 't5',
  num: 5,
  name: '制成品成本（COGM）',
  nameEn: 'Cost of Goods Manufactured (COGM)',
  sourceLabel: '课件第52–53页 · E14.17 (Roberts Company) · W09 & W13 考纲',
  examWeight: '★★★★★ 期末必考',
  oneLiner: '先严格区分 Product Costs（DM/DL/MOH）与 Period Costs（销管费用），再按三栏式 COGM Schedule 从 RM → WIP → COGM 逐层推进，最后别漏按流动性列报期末存货（FG → WIP → RM）。',
  examTimeTip: '建议用时 22–25 分钟（约 15–20 分）· 划掉期间费用干扰项，别漏 Part (b) 存货顺序 FG → WIP → RM',

  phases: [
    { id: 't5-p1', label: '① 读题拆数与核心公式', startSlideIdx: 0, endSlideIdx: 0 },
    { id: 't5-p2', label: '② 三栏式 COGM 表与存货列报', startSlideIdx: 1, endSlideIdx: 1 }
  ],

  slides: [
    {
      page: 52,
      title: 'E14.17 题目拆解、三大存货与 COGM 底层公式',
      action: '把题干中的 3 组存货（RM / WIP / FG）和当月投入（采购 / DL / 6 项 MOH）对号入座，切记 Purchases ≠ DM Used，并记住题干还有 Part (b) 资产负债表存货列报！',
      explainHtml: `
        <p><strong>原题背景</strong>：<span class="en-term">Roberts Company</span> 2025 年 6 月（June 1 – June 30）的生产成本数据如下，包含三类制造存货期初期末余额及本月发生成本：</p>
        <ul>
          <li><strong>原材料（Raw materials）</strong>：期初 $9,000，本月采购（Purchases）<strong>$54,000</strong>，期末 $13,100 → <strong>Direct materials used = $9,000 + $54,000 − $13,100 = $49,900</strong>（采购额不等于耗用额！）。</li>
          <li><strong>在产品（Work in process）</strong>：期初 $5,000，期末 $7,000 → 进入 COGM 表首尾两行。</li>
          <li><strong>产成品（Finished goods）</strong>：期初 $9,000，期末 $8,000 → <strong>不进入 COGM Schedule</strong>！只用于 Part (b) 资产负债表期末存货列报（以及延伸计算 COGS）。</li>
          <li><strong>直接人工与制造费用</strong>：Direct labor $47,000；Manufacturing overhead 合计 $19,900，由 6 项明细构成（Indirect labor $5,500、Factory insurance $4,000、Machinery depreciation $4,000、Machinery repairs $1,800、Factory utilities $3,100、Miscellaneous factory costs $1,500）。</li>
        </ul>
        <div class="callout warn">
          <strong>审题必查：题干有两问 (a) 和 (b)！</strong><br>
          课件第 53 页只展示了 Part (a) COGM Schedule，<strong>漏放了 Part (b)</strong>！考场读题时务必看清 <code>b. Show the presentation of the ending inventories on the June 30, 2025, balance sheet.</code>（我们在下一页和范文解答中为你完整补齐）。
        </div>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="cmp-table">
            <thead>
              <tr><th>数据类别</th><th>项目名称</th><th class="num">期初 / 发生额</th><th class="num">期末余额</th><th>用途去向</th></tr>
            </thead>
            <tbody>
              <tr><td>存货 #1</td><td>Raw materials</td><td class="num">$9,000</td><td class="num">$13,100</td><td>算 DM Used + 期末入 B/S</td></tr>
              <tr><td>存货 #2</td><td>Work in process (WIP)</td><td class="num">5,000</td><td class="num">7,000</td><td>COGM 首尾行 + 期末入 B/S</td></tr>
              <tr><td>存货 #3</td><td>Finished goods</td><td class="num">9,000</td><td class="num">8,000</td><td><strong>不入 COGM！</strong>期末入 B/S（或算 COGS）</td></tr>
              <tr><td>投入 #1</td><td>Raw materials purchases</td><td class="num">$54,000</td><td class="num">—</td><td>用于算 DM Used</td></tr>
              <tr><td>投入 #2</td><td>Direct labor</td><td class="num">47,000</td><td class="num">—</td><td>三要素之一（TMC）</td></tr>
              <tr><td>投入 #3</td><td>Manufacturing overhead (6 items)</td><td class="num">19,900</td><td class="num">—</td><td>需在表内逐项列出并小计</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'COGM = Beginning WIP + Total Manufacturing Costs − Ending WIP   |   DM Used = Beg. RM + RM Purchases − End. RM',
      trap: '三大初学陷阱：① 直接把 RM Purchases ($54,000) 当成 DM Used ($49,900)；② 把 Finished goods ($9,000 / $8,000) 塞进 COGM 表；③ 题目虽给出了 MOH 总数 $19,900，编表时仍需把 6 项明细逐行写出再小计！'
    },
    {
      page: 53,
      title: '(a) 标准三栏式 COGM 表与补漏 (b) 资产负债表存货列报',
      action: '按「内栏明细 → 中栏三大要素小计 → 外栏 WIP 与 COGM 总计」完成 Part (a) 制成品成本表（红框 $114,800），并补写 Part (b) 期末存货按 FG → WIP → RM 列报（$28,100）。',
      explainHtml: `
        <p><strong>Part (a) 三栏式（3-Column）标准逻辑</strong>（严格对照教师官方解答格式）：</p>
        <ul>
          <li><strong>首行（外栏）</strong>：<code>Work in process inventory, June 1</code> = <strong>$5,000</strong></li>
          <li><strong>Direct materials（内栏计算 → 中栏小计）</strong>：期初原材料 $9,000 + 采购 $54,000 = 可供耗用 $63,000 − 期末 $13,100 = <strong>Direct materials used $49,900</strong></li>
          <li><strong>Direct labor（直接放中栏）</strong>：<strong>$47,000</strong></li>
          <li><strong>Manufacturing overhead（内栏逐项列示 → 中栏小计）</strong>：Indirect labor $5,500 + Factory insurance $4,000 + Machinery depreciation $4,000 + Factory utilities $3,100 + Machinery repairs $1,800 + Miscellaneous factory costs $1,500 = <strong>$19,900</strong></li>
          <li><strong>中栏汇总 → 外栏</strong>：<code>Total manufacturing costs</code> = $49,900 + $47,000 + $19,900 = <strong>$116,800</strong></li>
          <li><strong>加上期初 WIP</strong>：<code>Total cost of work in process</code> = $5,000 + $116,800 = <strong>$121,800</strong></li>
          <li><strong>减去期末 WIP</strong>：<code>Less: Work in process inventory, June 30</code> = $7,000 → 红框双下划线 <strong>Cost of goods manufactured = $114,800</strong>！</li>
        </ul>
        <div class="callout tip">
          <strong>重要补漏：Part (b) 资产负债表期末存货列报（取自官方解答 W09-tut-sol p.2）</strong><br>
          资产负债表流动资产按<strong>变现流动性由高到低</strong>排列（谁最快变成现金谁排最前！），因此顺序与生产流程相反，必须写成：<br>
          <code>Finished goods ($8,000) → Work in process ($7,000) → Raw materials ($13,100) = Total inventories $28,100</code>。
        </div>
      `,
      numbersHtml: `
        <div class="table-wrap">
          <table class="fin-table">
            <thead>
              <tr><th>(a) ROBERTS COMPANY — Cost of Goods Manufactured Schedule (Month Ended June 30, 2025)</th><th class="num">Col 1</th><th class="num">Col 2</th><th class="num">Col 3</th></tr>
            </thead>
            <tbody>
              <tr><td>Work in process inventory, June 1</td><td class="num"></td><td class="num"></td><td class="num">$5,000</td></tr>
              <tr><td colspan="4"><strong>Direct materials</strong></td></tr>
              <tr><td class="indent-1">Raw materials inventory, June 1</td><td class="num">$9,000</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Raw materials purchases</td><td class="num">54,000</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Total raw materials available for use</td><td class="num">63,000</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Less: Raw materials inventory, June 30</td><td class="num">13,100</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Direct materials used</td><td class="num"></td><td class="num">$49,900</td><td class="num"></td></tr>
              <tr><td>Direct labor</td><td class="num"></td><td class="num">47,000</td><td class="num"></td></tr>
              <tr><td colspan="4"><strong>Manufacturing overhead</strong></td></tr>
              <tr><td class="indent-1">Indirect labor</td><td class="num">5,500</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Factory insurance</td><td class="num">4,000</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Machinery depreciation</td><td class="num">4,000</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Factory utilities</td><td class="num">3,100</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Machinery repairs</td><td class="num">1,800</td><td class="num"></td><td class="num"></td></tr>
              <tr><td class="indent-1">Miscellaneous factory costs</td><td class="num">1,500</td><td class="num"></td><td class="num"></td></tr>
              <tr class="subtotal"><td class="indent-1">Total manufacturing overhead</td><td class="num"></td><td class="num">19,900</td><td class="num"></td></tr>
              <tr class="subtotal"><td>Total manufacturing costs</td><td class="num"></td><td class="num"></td><td class="num">116,800</td></tr>
              <tr class="subtotal"><td>Total cost of work in process</td><td class="num"></td><td class="num"></td><td class="num">121,800</td></tr>
              <tr><td>Less: Work in process inventory, June 30</td><td class="num"></td><td class="num"></td><td class="num">7,000</td></tr>
              <tr class="total"><td>Cost of goods manufactured</td><td class="num"></td><td class="num"></td><td class="num">$114,800</td></tr>
            </tbody>
          </table>
        </div>
        <div class="table-wrap" style="margin-top:10px">
          <table class="fin-table">
            <thead>
              <tr><th>(b) ROBERTS COMPANY — Balance Sheet (Partial, June 30, 2025)</th><th class="num">Detail</th><th class="num">Total</th></tr>
            </thead>
            <tbody>
              <tr><td colspan="3"><strong>Current assets → Inventories</strong></td></tr>
              <tr><td class="indent-1">Finished goods</td><td class="num">$8,000</td><td class="num"></td></tr>
              <tr><td class="indent-1">Work in process</td><td class="num">7,000</td><td class="num"></td></tr>
              <tr><td class="indent-1">Raw materials</td><td class="num">13,100</td><td class="num"></td></tr>
              <tr class="total"><td>Total inventories</td><td class="num"></td><td class="num">$28,100</td></tr>
            </tbody>
          </table>
        </div>
      `,
      formulaEn: 'TMC = DM Used + DL + MOH ($116,800)   |   COGM = Beg. WIP ($5,000) + TMC − End. WIP ($7,000) = $114,800',
      trap: '注意不要把 Total manufacturing costs ($116,800) 当成 COGM ($114,800)；若题目含非工厂费用（如 Office utilities），绝不能算进 MOH；且 Part (b) 顺序只能是 FG → WIP → RM！'
    }
  ],

  deepDive: {
    essenceHtml: `
      <h3>一、三大存货价值流转链（RM → WIP → FG → COGS）</h3>
      <p>制造企业的所有产品成本都要先在资产负债表存货账户中“排队接力”，直到产成品真正卖给客户时才进入利润表 <span class="en-term">Cost of Goods Sold</span>：</p>
      <div class="t-account-grid">
        <div class="t-account">
          <div class="t-title">1. Raw Materials (RM)</div>
          <div class="t-cols">
            <div class="t-dr"><p>Beg. RM $9,000</p><p>+ Purchases $54,000</p></div>
            <div class="t-cr"><p>→ <strong>DM Used $49,900</strong></p><p>(转入 WIP)</p></div>
          </div>
          <div class="t-foot">End. RM $13,100</div>
        </div>
        <div class="t-account">
          <div class="t-title">2. Work in Process (WIP)</div>
          <div class="t-cols">
            <div class="t-dr"><p>Beg. WIP $5,000</p><p>+ DM Used $49,900</p><p>+ DL $47,000</p><p>+ MOH $19,900</p></div>
            <div class="t-cr"><p>→ <strong>COGM $114,800</strong></p><p>(完工转入 FG)</p></div>
          </div>
          <div class="t-foot">End. WIP $7,000</div>
        </div>
        <div class="t-account">
          <div class="t-title">3. Finished Goods (FG)</div>
          <div class="t-cols">
            <div class="t-dr"><p>Beg. FG $9,000</p><p>+ COGM $114,800</p></div>
            <div class="t-cr"><p>→ <strong>COGS $115,800</strong></p><p>(售出进利润表)</p></div>
          </div>
          <div class="t-foot">End. FG $8,000</div>
        </div>
      </div>

      <h3>二、TMC vs. COGM vs. COGS 的本质区别（W09 经典 Car A/B/C 模型）</h3>
      <ul>
        <li><strong>Total Manufacturing Costs (TMC)</strong> = <code>DM Used + DL + MOH</code>，衡量<strong>本期新投入车间</strong>的全部制造成本（不管产品是否完工）。</li>
        <li><strong>Cost of Goods Manufactured (COGM)</strong> = <code>Beg. WIP + TMC − End. WIP</code>，衡量<strong>本期完工下线转入产成品库</strong>的全部累计成本（含上期留下的期初 WIP，扣掉期末尚未完工的 WIP）。</li>
        <li><strong>Cost of Goods Sold (COGS)</strong> = <code>Beg. FG + COGM − End. FG</code>，衡量<strong>本期已售出产成品</strong>的成本（利润表扣除项）。</li>
      </ul>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr><th>Car A / B / C 跨期模型（每辆车总成本均为 $100）</th><th class="num">1 月投入</th><th class="num">2 月投入</th><th class="num">3 月投入</th><th>2 月末状态</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Car A</strong></td><td class="num">$80 (Beg. WIP)</td><td class="num">$20</td><td class="num">—</td><td>2 月完工（累计 $100 进 COGM）</td></tr>
            <tr><td><strong>Car B</strong></td><td class="num">—</td><td class="num">$100</td><td class="num">—</td><td>2 月开工并完工（$100 进 COGM）</td></tr>
            <tr><td><strong>Car C</strong></td><td class="num">—</td><td class="num">$60 (End. WIP)</td><td class="num">$40</td><td>2 月末未完工（留作期末 WIP）</td></tr>
          </tbody>
        </table>
      </div>
      <p>2 月 <strong>TMC</strong> = 本月投入车间的钱 = $20 + $100 + $60 = <strong>$180</strong>；2 月 <strong>COGM</strong> = 2 月完工的 Car A ($100) + Car B ($100) = <strong>$200</strong> = Beg. WIP ($80) + TMC ($180) − End. WIP ($60)！</p>

      <h3>三、Product Costs vs. Period Costs 及间接成本判别法则</h3>
      <div class="callout tip">
        <strong>两步黄金判别法</strong>：
        <ol>
          <li><strong>发生在工厂生产环节吗？</strong>——<strong>不是</strong> → 一律归 <span class="en-term">Period Costs</span>（Selling &amp; Administrative Expenses，如 Advertising、Sales Commissions、Shipping to Customers、HQ/Office Utilities、CEO Car Depreciation、R&amp;D、Retail Store Property Taxes），<strong>当期直接费用化</strong>计入利润表营业费用，绝不进存货或 COGM！</li>
          <li><strong>是工厂生产成本，能直接且经济方便地追溯到每一件产成品吗？</strong>——<strong>能</strong> → <span class="en-term">Direct Materials</span> 或 <span class="en-term">Direct Labor</span>；<strong>不能</strong> → 全部归入 <span class="en-term">Manufacturing Overhead (MOH)</span>（如 Factory Manager's Salary、Inspector's Salary、Maintenance Crew、Raw Materials Receiving Dept Salaries、Glue/Lubricants/Cleaning Supplies、Factory Utilities/Insurance/Property Tax/Machinery Depreciation/Repairs）。</li>
        </ol>
      </div>

      <h3>四、管理会计 vs. 财务会计（W13-revision p.51 考点补充）</h3>
      <div class="table-wrap">
        <table class="cmp-table">
          <thead>
            <tr><th>比较维度</th><th>Financial Accounting（财务会计）</th><th>Managerial Accounting（管理会计）</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Users &amp; Purpose</strong></td><td>外部使用者（股东/债权人）；通用报表</td><td>内部管理者（Planning / Directing / Controlling）；特定决策</td></tr>
            <tr><td><strong>Frequency &amp; Scope</strong></td><td>按季/年定期；企业整体高度汇总</td><td>按需随时；细分到分部/产品线非常详细</td></tr>
            <tr><td><strong>Standard &amp; Audit</strong></td><td>受 GAAP/IFRS 与历史成本约束；<strong>须经 CPA 独立审计</strong></td><td>评价标准为决策相关性（含非财务数据）；<strong>无外部独立审计</strong></td></tr>
          </tbody>
        </table>
      </div>
    `,
    templateHtml: `
      <h3>(a) COGM Schedule 英文标准三栏式结构模板</h3>
      <div class="formula-box">
        <strong>抬头三行</strong>：[Company Name] / Cost of Goods Manufactured Schedule / For the Month (or Year) Ended [Date]<br>
        <strong>公式流</strong>：Beg. WIP (Col 3) + [DM Used (Col 2) + DL (Col 2) + Total MOH (Col 2)] = Total Manufacturing Costs (Col 3) → Total Cost of WIP (Col 3) − End. WIP (Col 3) = <strong>Cost of Goods Manufactured</strong>
      </div>

      <h3>(b) 资产负债表期末存货列报标准格式（W09-tut-sol p.2 补漏）</h3>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr><th>ROBERTS COMPANY — Balance Sheet (Partial), June 30, 2025</th><th class="num">Amount</th><th class="num">Total</th></tr>
          </thead>
          <tbody>
            <tr><td colspan="3"><strong>ASSETS → Current assets → Inventories</strong></td></tr>
            <tr><td class="indent-1">Finished goods <small>（流动性最高，排第 1）</small></td><td class="num">$8,000</td><td class="num"></td></tr>
            <tr><td class="indent-1">Work in process <small>（半成品，排第 2）</small></td><td class="num">7,000</td><td class="num"></td></tr>
            <tr><td class="indent-1">Raw materials <small>（流动性最低，排第 3）</small></td><td class="num">13,100</td><td class="num"></td></tr>
            <tr class="total"><td>Total inventories</td><td class="num"></td><td class="num">$28,100</td></tr>
          </tbody>
        </table>
      </div>
    `,
    theoryQA: [
      {
        q: 'Explain the fundamental difference between Product Costs and Period Costs in terms of how they are recorded and when they are expensed.',
        qZh: '从会计入账与费用化时点的角度，解释产品成本（Product Costs）与期间成本（Period Costs）的根本区别。',
        answerEn: 'Product costs (direct materials, direct labor, and manufacturing overhead) are integral to manufacturing a product and are initially capitalized as inventory (an asset on the balance sheet). They are not expensed until the finished goods are sold, at which point they are recognized as Cost of Goods Sold on the income statement under the matching principle. In contrast, period costs (selling and administrative expenses) are not directly tied to production and are expensed immediately in the accounting period in which they are incurred on the income statement.',
        keyPointsZh: '① Product Costs 构成：DM + DL + MOH；先资本化计入 Inventory（资产负债表），直到商品售出才转入 COGS 费用化；② Period Costs 构成：Selling & Admin expenses；发生当期立即在利润表全额费用化。'
      },
      {
        q: 'Distinguish between Total Manufacturing Costs (TMC) and Cost of Goods Manufactured (COGM). Why can COGM be lower or higher than TMC in a given period?',
        qZh: '区分本期总制造成本（TMC）与完工产品成本（COGM），并解释为什么某个月的 COGM 会高于或低于 TMC？',
        answerEn: 'Total Manufacturing Costs (TMC = Direct Materials Used + Direct Labor + Manufacturing Overhead) measure all manufacturing costs incurred and added to production during the current period, regardless of whether units are finished. Cost of Goods Manufactured (COGM = Beginning WIP + TMC − Ending WIP) measures the total cost of units actually completed and transferred to finished goods during the period. COGM is lower than TMC when Ending WIP exceeds Beginning WIP (more costs remain tied up in unfinished goods at period-end), and higher than TMC when Beginning WIP exceeds Ending WIP (more units started last period were completed this period).',
        keyPointsZh: '① TMC 衡量「本期新投入车间」的三大制造成本之和；② COGM 衡量「本期完工转入产成品」的累计成本；③ 差额取决于期末 WIP 与期初 WIP 的增减（End. WIP > Beg. WIP 则 COGM < TMC，反之 COGM > TMC）。'
      },
      {
        q: 'In what order are manufacturing inventories presented on the balance sheet, and why? Also briefly explain how managerial accounting differs from financial accounting in report content and independent verification.',
        qZh: '制造企业三类存货在资产负债表按什么顺序排列及原因？同时简述管理会计与财务会计在报告内容与独立审计上的区别。',
        answerEn: 'On the balance sheet under Current Assets, manufacturing inventories are listed in order of liquidity (from most liquid to least liquid): (1) Finished goods inventory, (2) Work in process inventory, and (3) Raw materials inventory, because finished goods are closest to being sold and converted into cash. Regarding accounting branches: financial accounting reports on the business as a whole using highly aggregated historical-cost/accrual data under GAAP or IFRS and must be independently audited by CPAs; managerial accounting focuses on detailed subunit reports using any relevant financial or non-financial data for internal decision-making and is not subject to independent external audits.',
        keyPointsZh: '① 存货顺序：Finished goods → Work in process → Raw materials（按变现流动性由高到低）；② 财务会计：整体汇总、受 GAAP/IFRS 约束、须 CPA 独立审计；③ 管理会计：分部明细、重决策相关性、无需外部独立审计。'
      }
    ]
  },

  mastery: {
    pitfalls: [
      {
        title: '直接拿 Raw Materials Purchases 当作 Direct Materials Used',
        wrong: '编 E14.17 时直接拿 Purchases $54,000 加进 Total Manufacturing Costs。',
        right: '必须调整原材料库存：Direct Materials Used = Beg. RM ($9,000) + Purchases ($54,000) − End. RM ($13,100) = $49,900。',
        why: '买回来的材料不一定本月全部用完（本例期末库存增加了 $4,100）。'
      },
      {
        title: '把 Total Manufacturing Costs 当作 COGM，或忘了加减期初期末 WIP',
        wrong: '算出 DM Used + DL + MOH = $116,800 就以为做完了，或期初/期末 WIP 符号写反。',
        right: 'COGM = Beginning WIP ($5,000) + TMC ($116,800) − Ending WIP ($7,000) = $114,800。牢记：期初加（上月未完本月接着做）、期末减（本月未完下月再做）。',
        why: '期末仍在产线上的半成品（Ending WIP）不能算作本期已完工产成品的成本。'
      },
      {
        title: '把非工厂期间费用（Office / Sales / Shipping）误塞进 Manufacturing Overhead',
        wrong: '在类似 P14.4 或 E14.8 的综合题中，把 Office Utilities Expense、Advertising、Sales Commissions 或 Shipping Costs to Customers 放进 MOH。',
        right: '只有发生在工厂/生产环节的间接成本才属 MOH；凡涉及总部行政、门店、营销、对外配送、R&D 的一律属于 Period Costs，严禁进入 COGM 表！',
        why: '错把期间费用计入制造费用会导致期末存货虚增，进而虚增未售年度的净利润。'
      },
      {
        title: '把厂长、质检员或辅料误判为 Direct Labor / Direct Materials',
        wrong: '把 Factory Manager\'s Salary、Broom Inspector 或胶水/润滑油列为 DL 或 DM。',
        right: '不直接动手制造产品的工厂员工（厂长、质检、维修、原料收货员）属于 Indirect Labor → 归入 MOH；微辅料（胶水、钉子、润滑油、清洁用品）属于 Indirect Materials → 归入 MOH。',
        why: 'DL 与 DM 的核心标准是「经济且方便地直接追溯至每一单位产成品」。'
      },
      {
        title: '资产负债表三类存货顺序写反，或把 Finished Goods 放进 COGM 表',
        wrong: 'Part (b) 按生产流程写成 Raw materials → Work in process → Finished goods；或在算 COGM 时多加了 Beg. FG 减了 End. FG。',
        right: 'COGM 表只管到完工入库为止（绝对不含 Finished goods）；B/S 存货按变现流动性由高到低排：Finished goods ($8,000) → Work in process ($7,000) → Raw materials ($13,100) = $28,100。',
        why: '产成品最接近出售变现，流动性最高；Finished goods 期初期末变动用于利润表算 COGS，而非 COGM。'
      }
    ],

    variations: [
      {
        scenario: '考场变形 1：题目接着问 (c) 计算 Roberts Company 本月的 Cost of Goods Sold (COGS)（衔接 P14.4 / E14.9）',
        solutionHtml: `
          <p>既然 E14.17 题干已经给了 <code>Beginning Finished Goods = $9,000</code> 与 <code>Ending Finished Goods = $8,000</code>，考场完全可能加问一句 <strong>Compute Cost of Goods Sold</strong>：</p>
          <div class="formula-box">
            Beg. Finished Goods ($9,000) + COGM ($114,800) = Cost of Goods Available for Sale (<strong>$123,800</strong>)<br>
            − End. Finished Goods ($8,000) = <strong>Cost of Goods Sold (COGS) = $115,800</strong>
          </div>
          <p><strong>规律验证</strong>：因为产成品存货减少了 $1,000（$9,000 → $8,000），卖出的数量多于本月完工数量，所以 <strong>COGS ($115,800) &gt; COGM ($114,800)</strong> 正好多出 $1,000！</p>
        `
      },
      {
        scenario: '考场变形 2：已知 COGM 或 DM Used 反推缺失值（倒推 Ending WIP、RM Purchases 或 Raw Materials Available for Use，参考 E14.10）',
        solutionHtml: `
          <p>把两条基础等式移项即可秒杀反推题：</p>
          <ul>
            <li><strong>反推 Raw Materials Available / Purchases</strong>（E14.10 原题）：已知 <code>DM Used = $180,000</code>、<code>Ending RM = $22,500</code>，则 <code>Available = DM Used + Ending RM = $180,000 + $22,500 = $202,500</code>；若再给 <code>Beg. RM = $15,000</code>，则 <code>Purchases = $202,500 − $15,000 = $187,500</code>。</li>
            <li><strong>反推 Ending WIP</strong>：<code>Ending WIP = Beg. WIP + TMC − COGM</code>（例如已知 Beg. WIP $5,000、TMC $116,800、COGM $114,800，可瞬间倒推出 Ending WIP = $7,000）。</li>
          </ul>
        `
      },
      {
        scenario: '考场变形 3：混入 Period Costs 干扰项并追问「成本错分类对净利润的影响」（参考 W09 模拟题）',
        solutionHtml: `
          <p>若把一笔本应属于期间费用的总部办公租金 <strong>$40,000</strong> 误计入 Manufacturing Overhead，且当年生产的产品只有 80% 售出（<strong>20% 仍留在期末存货</strong>）：</p>
          <ul>
            <li>正确做法：100%（$40,000）当期计入 Operating Expenses 扣减利润。</li>
            <li>错误做法：80%（$32,000）随销售进 COGS，其余 <strong>20%（$8,000）沉淀在 Ending Inventory（资产）</strong>中未费用化 → 导致当年费用少记 $8,000，<strong>高估净利润 $8,000</strong>！</li>
          </ul>
        `
      }
    ],

    workedSolutionTitle: 'E14.17 完整规范解答：(a) COGM Schedule 三栏式 + (b) 资产负债表存货列报',
    workedSolutionHtml: `
      <p><strong>(a) Cost of Goods Manufactured Schedule</strong></p>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th>ROBERTS COMPANY — Cost of Goods Manufactured Schedule<br><small>For the Month Ended June 30, 2025</small></th>
              <th class="num">Col 1</th>
              <th class="num">Col 2</th>
              <th class="num">Col 3</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Work in process inventory, June 1</td><td class="num"></td><td class="num"></td><td class="num"><span class="num-mask">$5,000</span></td></tr>
            <tr><td colspan="4"><strong>Direct materials</strong></td></tr>
            <tr><td class="indent-1">Raw materials inventory, June 1</td><td class="num">$9,000</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Raw materials purchases</td><td class="num">54,000</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Total raw materials available for use</td><td class="num"><span class="num-mask">63,000</span></td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Less: Raw materials inventory, June 30</td><td class="num">13,100</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Direct materials used</td><td class="num"></td><td class="num"><span class="num-mask">$49,900</span></td><td class="num"></td></tr>
            <tr><td>Direct labor</td><td class="num"></td><td class="num"><span class="num-mask">47,000</span></td><td class="num"></td></tr>
            <tr><td colspan="4"><strong>Manufacturing overhead</strong></td></tr>
            <tr><td class="indent-1">Indirect labor</td><td class="num">5,500</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Factory insurance</td><td class="num">4,000</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Machinery depreciation</td><td class="num">4,000</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Factory utilities</td><td class="num">3,100</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Machinery repairs</td><td class="num">1,800</td><td class="num"></td><td class="num"></td></tr>
            <tr><td class="indent-1">Miscellaneous factory costs</td><td class="num">1,500</td><td class="num"></td><td class="num"></td></tr>
            <tr class="subtotal"><td class="indent-1">Total manufacturing overhead</td><td class="num"></td><td class="num"><span class="num-mask">19,900</span></td><td class="num"></td></tr>
            <tr class="subtotal"><td>Total manufacturing costs</td><td class="num"></td><td class="num"></td><td class="num"><span class="num-mask">116,800</span></td></tr>
            <tr class="subtotal"><td>Total cost of work in process</td><td class="num"></td><td class="num"></td><td class="num"><span class="num-mask">121,800</span></td></tr>
            <tr><td>Less: Work in process inventory, June 30</td><td class="num"></td><td class="num"></td><td class="num"><span class="num-mask">7,000</span></td></tr>
            <tr class="total"><td>Cost of goods manufactured</td><td class="num"></td><td class="num"></td><td class="num"><span class="num-mask">$114,800</span></td></tr>
          </tbody>
        </table>
      </div>

      <p style="margin-top:16px"><strong>(b) Balance Sheet Presentation of Ending Inventories (补全课件遗漏的 Part b)</strong></p>
      <div class="table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th>ROBERTS COMPANY — Balance Sheet (Partial)<br><small>June 30, 2025</small></th>
              <th class="num">Amount</th>
              <th class="num">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr><td colspan="3"><strong>ASSETS</strong></td></tr>
            <tr><td class="indent-1" colspan="3"><strong>Current assets</strong></td></tr>
            <tr><td class="indent-2" colspan="3"><strong>Inventories</strong></td></tr>
            <tr><td class="indent-2">Finished goods</td><td class="num"><span class="num-mask">$8,000</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">Work in process</td><td class="num"><span class="num-mask">7,000</span></td><td class="num"></td></tr>
            <tr><td class="indent-2">Raw materials</td><td class="num"><span class="num-mask">13,100</span></td><td class="num"></td></tr>
            <tr class="total"><td>Total inventories</td><td class="num"></td><td class="num"><span class="num-mask">$28,100</span></td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout tip" style="margin-top:12px">
        <strong>拓展核对（若加考 Cost of Goods Sold）</strong>：Beg. Finished Goods ($9,000) + COGM (<span class="num-mask">$114,800</span>) − End. Finished Goods ($8,000) = COGS <span class="num-mask">$115,800</span>。
      </div>
    `
  },

  lab: {
    title: '制造企业三阶段成本流转模拟器（RM → WIP → FG → COGS）',
    desc: '预填 E14.17 Roberts Company 数据，也可一键切换 P14.4 Clarkson Co. 或产成品累库场景；修改三大存货期初期末余额、采购、DL、MOH 与销售收入，实时联动计算 DM Used、TMC、COGM、COGS、Gross Profit 与资产负债表 Ending Inventories。',
    render: function (mountEl) {
      var PRESETS = {
        e1417: {
          label: 'E14.17：Roberts Company (June 2025)',
          begRm: 9000, purchRm: 54000, endRm: 13100,
          dl: 47000, moh: 19900,
          begWip: 5000, endWip: 7000,
          begFg: 9000, endFg: 8000,
          sales: 180000, periodExp: 24000
        },
        p144: {
          label: 'P14.4：Clarkson Company (FY2025)',
          begRm: 48000, purchRm: 96400, endRm: 39600,
          dl: 139250, moh: 141660,
          begWip: 19800, endWip: 18600,
          begFg: 96000, endFg: 75900,
          sales: 529800, periodExp: 8650
        },
        buildup: {
          label: '库存积压变体 (COGM > COGS)',
          begRm: 10000, purchRm: 60000, endRm: 15000,
          dl: 50000, moh: 25000,
          begWip: 8000, endWip: 18000,
          begFg: 12000, endFg: 32000,
          sales: 190000, periodExp: 25000
        }
      };

      var activePreset = 'e1417';
      var vals = Object.assign({}, PRESETS.e1417);

      var CONTROLS = [
        { key: 'begRm', label: '期初原材料 Beg. RM ($)' },
        { key: 'purchRm', label: '原材料采购 Purchases ($)' },
        { key: 'endRm', label: '期末原材料 End. RM ($)' },
        { key: 'dl', label: '直接人工 Direct Labor ($)' },
        { key: 'moh', label: '制造费用 Total MOH ($)' },
        { key: 'begWip', label: '期初在产品 Beg. WIP ($)' },
        { key: 'endWip', label: '期末在产品 End. WIP ($)' },
        { key: 'begFg', label: '期初产成品 Beg. FG ($)' },
        { key: 'endFg', label: '期末产成品 End. FG ($)' },
        { key: 'sales', label: '净销售收入 Net Sales ($)' },
        { key: 'periodExp', label: '期间费用 Period Exp. (不进COGM)' }
      ];

      function fmt(n) {
        var r = Math.round(n);
        return r < 0 ? '($' + Math.abs(r).toLocaleString('en-US') + ')' : '$' + r.toLocaleString('en-US');
      }

      function renderUI() {
        var pills = Object.keys(PRESETS).map(function (k) {
          return '<button type="button" class="lab-pill' + (activePreset === k ? ' active' : '') + '" data-preset="' + k + '">' + PRESETS[k].label + '</button>';
        }).join('');

        var inputs = CONTROLS.map(function (c) {
          return '<div class="lab-field"><label>' + c.label + '</label><input type="number" step="any" data-key="' + c.key + '" value="' + vals[c.key] + '"></div>';
        }).join('');

        mountEl.innerHTML =
          '<div class="lab-pills">' + pills + '</div>' +
          '<div class="lab-controls">' + inputs + '</div>' +
          '<div class="lab-kpi-grid" data-role="kpis"></div>' +
          '<div class="lab-out" data-role="out"></div>';

        mountEl.querySelectorAll('[data-preset]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activePreset = btn.getAttribute('data-preset');
            vals = Object.assign({}, PRESETS[activePreset]);
            renderUI();
          });
        });

        mountEl.querySelectorAll('[data-key]').forEach(function (inp) {
          inp.addEventListener('input', function () {
            vals[inp.getAttribute('data-key')] = Number(inp.value) || 0;
            updateOutput();
          });
        });

        updateOutput();
      }

      function updateOutput() {
        var rmAvail = vals.begRm + vals.purchRm;
        var dmUsed = rmAvail - vals.endRm;
        var tmc = dmUsed + vals.dl + vals.moh;
        var tcWip = vals.begWip + tmc;
        var cogm = tcWip - vals.endWip;
        var cgafs = vals.begFg + cogm;
        var cogs = cgafs - vals.endFg;
        var gp = vals.sales - cogs;
        var gpPct = vals.sales > 0 ? (gp / vals.sales) * 100 : 0;
        var ni = gp - vals.periodExp;
        var totalEndInv = vals.endFg + vals.endWip + vals.endRm;

        var kpiEl = mountEl.querySelector('[data-role="kpis"]');
        var outEl = mountEl.querySelector('[data-role="out"]');

        kpiEl.innerHTML =
          '<div class="lab-kpi"><div class="kpi-label">Direct Materials Used</div><div class="kpi-val">' + fmt(dmUsed) + '</div><div class="kpi-sub">可用材料 ' + fmt(rmAvail) + '</div></div>' +
          '<div class="lab-kpi"><div class="kpi-label">Total Mfg. Costs (TMC)</div><div class="kpi-val">' + fmt(tmc) + '</div><div class="kpi-sub">DM + DL + MOH</div></div>' +
          '<div class="lab-kpi"><div class="kpi-label">COGM (完工产品成本)</div><div class="kpi-val">' + fmt(cogm) + '</div><div class="kpi-sub">WIP 净变动 ' + fmt(vals.endWip - vals.begWip) + '</div></div>' +
          '<div class="lab-kpi"><div class="kpi-label">COGS (主营业务成本)</div><div class="kpi-val">' + fmt(cogs) + '</div><div class="kpi-sub">毛利 ' + fmt(gp) + ' (' + gpPct.toFixed(1) + '%)</div></div>' +
          '<div class="lab-kpi"><div class="kpi-label">B/S Ending Inventories</div><div class="kpi-val">' + fmt(totalEndInv) + '</div><div class="kpi-sub">FG + WIP + RM</div></div>';

        var wipInsight = vals.endWip > vals.begWip
          ? '期末 WIP (' + fmt(vals.endWip) + ') &gt; 期初 WIP (' + fmt(vals.begWip) + ')，说明有更多成本沉淀在未完工半成品上，因此 <strong>COGM (' + fmt(cogm) + ') &lt; TMC (' + fmt(tmc) + ')</strong>。'
          : (vals.endWip < vals.begWip
            ? '期末 WIP (' + fmt(vals.endWip) + ') &lt; 期初 WIP (' + fmt(vals.begWip) + ')，消化了期初半成品，因此 <strong>COGM (' + fmt(cogm) + ') &gt; TMC (' + fmt(tmc) + ')</strong>。'
            : '期初期末 WIP 相等，因此 <strong>COGM = TMC = ' + fmt(cogm) + '</strong>。');

        var fgInsight = vals.endFg < vals.begFg
          ? '产成品库存减少 ' + fmt(vals.begFg - vals.endFg) + '，卖出的产品多于本月新完工产品，因此 <strong>COGS (' + fmt(cogs) + ') &gt; COGM (' + fmt(cogm) + ')</strong>。'
          : (vals.endFg > vals.begFg
            ? '产成品库存增加 ' + fmt(vals.endFg - vals.begFg) + '，部分新完工产品留在仓库未卖出，因此 <strong>COGS (' + fmt(cogs) + ') &lt; COGM (' + fmt(cogm) + ')</strong>。'
            : '期初期末产成品相等，因此 <strong>COGS = COGM = ' + fmt(cogs) + '</strong>。');

        outEl.innerHTML =
          '<div class="t-account-grid">' +
            '<div class="t-account"><div class="t-title">① Raw Materials</div><div class="t-cols"><div class="t-dr"><p>Beg ' + fmt(vals.begRm) + '</p><p>+ Pur ' + fmt(vals.purchRm) + '</p></div><div class="t-cr"><p>→ DM Used</p><p><strong>' + fmt(dmUsed) + '</strong></p></div></div><div class="t-foot">End RM ' + fmt(vals.endRm) + '</div></div>' +
            '<div class="t-account"><div class="t-title">② Work in Process</div><div class="t-cols"><div class="t-dr"><p>Beg ' + fmt(vals.begWip) + '</p><p>+ TMC ' + fmt(tmc) + '</p></div><div class="t-cr"><p>→ COGM</p><p><strong>' + fmt(cogm) + '</strong></p></div></div><div class="t-foot">End WIP ' + fmt(vals.endWip) + '</div></div>' +
            '<div class="t-account"><div class="t-title">③ Finished Goods</div><div class="t-cols"><div class="t-dr"><p>Beg ' + fmt(vals.begFg) + '</p><p>+ COGM ' + fmt(cogm) + '</p></div><div class="t-cr"><p>→ COGS</p><p><strong>' + fmt(cogs) + '</strong></p></div></div><div class="t-foot">End FG ' + fmt(vals.endFg) + '</div></div>' +
          '</div>' +
          '<div class="table-wrap" style="margin-top:10px">' +
            '<table class="fin-table">' +
              '<thead><tr><th>完整三栏式 COGM Schedule 与利润表/B/S 联动</th><th class="num">Col 1</th><th class="num">Col 2</th><th class="num">Col 3</th></tr></thead>' +
              '<tbody>' +
                '<tr><td>Beginning Work in Process Inventory</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(vals.begWip) + '</td></tr>' +
                '<tr><td class="indent-1">Beginning Raw Materials + Purchases</td><td class="num">' + fmt(vals.begRm) + ' + ' + fmt(vals.purchRm) + '</td><td class="num"></td><td class="num"></td></tr>' +
                '<tr><td class="indent-1">Less: Ending Raw Materials</td><td class="num">' + fmt(vals.endRm) + '</td><td class="num"></td><td class="num"></td></tr>' +
                '<tr><td class="indent-1">Direct Materials Used</td><td class="num"></td><td class="num">' + fmt(dmUsed) + '</td><td class="num"></td></tr>' +
                '<tr><td>Direct Labor</td><td class="num"></td><td class="num">' + fmt(vals.dl) + '</td><td class="num"></td></tr>' +
                '<tr><td>Total Manufacturing Overhead</td><td class="num"></td><td class="num">' + fmt(vals.moh) + '</td><td class="num"></td></tr>' +
                '<tr class="subtotal"><td>Total Manufacturing Costs (TMC)</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(tmc) + '</td></tr>' +
                '<tr class="subtotal"><td>Total Cost of Work in Process</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(tcWip) + '</td></tr>' +
                '<tr><td>Less: Ending Work in Process Inventory</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(vals.endWip) + '</td></tr>' +
                '<tr class="total"><td>Cost of Goods Manufactured (COGM)</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(cogm) + '</td></tr>' +
                '<tr><td>(+) Beg. FG − End. FG (' + fmt(vals.begFg) + ' − ' + fmt(vals.endFg) + ')</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(vals.begFg - vals.endFg) + '</td></tr>' +
                '<tr class="subtotal"><td>Cost of Goods Sold (COGS)</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(cogs) + '</td></tr>' +
                '<tr><td>Gross Profit (Sales ' + fmt(vals.sales) + ' − COGS)</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(gp) + '</td></tr>' +
                '<tr><td>Less: Period Expenses (当期直接费用化，不进存货)</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(vals.periodExp) + '</td></tr>' +
                '<tr class="total"><td>Net Income</td><td class="num"></td><td class="num"></td><td class="num">' + fmt(ni) + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="table-wrap" style="margin-top:10px">' +
            '<table class="fin-table">' +
              '<thead><tr><th>资产负债表期末存货列报（按流动性 FG → WIP → RM）</th><th class="num">Amount</th></tr></thead>' +
              '<tbody>' +
                '<tr><td class="indent-1">Finished goods</td><td class="num">' + fmt(vals.endFg) + '</td></tr>' +
                '<tr><td class="indent-1">Work in process</td><td class="num">' + fmt(vals.endWip) + '</td></tr>' +
                '<tr><td class="indent-1">Raw materials</td><td class="num">' + fmt(vals.endRm) + '</td></tr>' +
                '<tr class="total"><td>Total inventories (Balance Sheet)</td><td class="num">' + fmt(totalEndInv) + '</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="callout tip" style="margin-top:10px">' + wipInsight + '<br>' + fgInsight + '</div>';
      }

      renderUI();
    }
  }
};
