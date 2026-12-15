# 美国实体行业八个后台环节：市场规模与 2026 年 12 月现状

> **阅读前必看（方法与局限）**
> - 本次调研中途 WebFetch 的会话配额用尽（全体 agent 共用 100 次/小时），之后所有打开页面的请求都被拒绝。**实际打开并读到正文的页面只有 14 个**，其余只拿到搜索结果里的标题和 URL。
> - 下文每条都标了 **【已打开】** 或 **【仅标题，未打开】**。【仅标题】的条目只能说明"有这篇报道、标题这样写"，标题里的数字未经正文核实，写报告时请按线索处理，不要当作已核实事实。
> - 英文引句来自抓取工具返回的原文摘录；工具注明是转述而非原句的地方，我标了"（工具转述）"。
> - Census API（api.census.gov）被本会话的网络策略拦截，Census、BLS、EIA、CBP、ATA 的页面都没能打开。所以**官方口径的客户数量（机加工厂、专业分包商、持牌报关行、建筑许可量、工商业电费）本次一个都没核实到**，各节 Gaps 里写了去哪里核实。
> - Gaps 里标 **【凭记忆、未核实】** 的数字是我对量级的印象，只用来判断方向，不可引用。
> - 证据类型标签：官方统计或文件 / 行业机构 / 市场研究机构估计 / 公司自述或宣传。

---

## 1. 货运经纪后台（track-and-trace、承运人电话、从 rate confirmation 到 POD 的单据）

### Takeaway
核实到的最佳规模数字来自 Armstrong & Associates：2025 年美国 3PL 的 Domestic Transportation Management 板块（货运经纪是主体）毛收入 1,283 亿美元、净收入 196 亿美元，同比 +4.5% / +3.0%。AI 语音与流程代理在 2026 年已进入重资本阶段：HappyRobot 8 月完成 1.5 亿美元 C 轮、估值 12 亿美元、150 多家企业客户。FMCSA 持牌经纪人数量、后台人头成本、AI 渗透率这三项没有核实到数字。

### Cited Findings
**市场规模**
- 【已打开】2025 年美国 3PL 总盘：原句 "U.S. 3PL net revenues grew 5.1% to $138.2 billion in 2025"；"Gross revenues grew 5.0% to $323.4 billion,"。发布方 Armstrong & Associates，2026-06-11。证据类型：市场研究机构估计（行业咨询公司，业内通用口径）。— [Armstrong & Associates](https://www.3plogistics.com/reshaping-third-party-logistics-in-a-decade-of-structural-change-2026/)
- 【已打开】同一页的分板块表：Domestic Transportation Management 2025 年毛收入 $128.3B（+4.5%）、净收入 $19.6B（+3.0%）（工具转述，数字只出现在表格里，没有成句原文；页面本身没有把 DTM 称作 "freight brokerage"，这个对应关系是行业惯例，不是页面原话）。证据类型：市场研究机构估计。— [Armstrong & Associates](https://www.3plogistics.com/reshaping-third-party-logistics-in-a-decade-of-structural-change-2026/)

**客户数量**
- 【已打开】FMCSA Registration Statistics 页面显示 2,137,932 carriers、9,647,220 drivers、8,607,851 vehicles；快照日期 MCMIS 2026-11-27、Licensing & Insurance 2026-05-15。抓取到的页面内容里**没有**经纪人（property broker）数量。证据类型：官方统计。— [FMCSA Registration Statistics](https://ai.fmcsa.dot.gov/registrationstatistics)
- 【已打开】FMCSA 2026-09-01 最终规则上调 UCR 年费，平均涨幅约 20%，2026-10-01 生效、适用 2027 注册年度，经纪人也在缴费范围内（工具转述）。文件里没有经纪人数量。证据类型：官方文件。— [Federal Register 2026-17893](https://www.govinfo.gov/content/pkg/FR-2026-09-01/html/2026-17893.htm)

**2026 年现状：AI 玩家与融资**
- 【已打开】HappyRobot：原句 "HappyRobot closed a $150 million Series C at a $1.2 billion post-money valuation."；"now runs agents inside more than 150 enterprise customers"，点名客户有 DHL、Uber Freight、Kuehne+Nagel、LKW WALTER；20 个月内三轮合计约 2 亿美元；Prysm Capital 领投、Eurazeo 联合领投。文章没有披露收入和定价，只说它 "sells a platform rather than a single automated workflow"。发布方 FreightWaves，2026-08-04。证据类型：公司自述（经行业媒体报道）。— [FreightWaves](https://www.freightwaves.com/news/happyrobot-series-c-freighttech-unicorn)
- 【仅标题，未打开】"Augment raises $100 million to expand AI agents across freight and distribution"（FreightWaves）；DC Velocity 的标题写的是 Series B。— [FreightWaves](https://freightwaves.com/news/augment-raises-100-million-to-expand-ai-agents-across-freight-and-distribution)；[DC Velocity](https://www.dcvelocity.com/editorial/featured/augment-raises-100m-in-series-b-funding)
- 【仅标题，未打开】Augment 此前 8,500 万美元 A 轮（2025-09-04）。— [TechCrunch](https://www.techcrunch.com/2025/09/04/ai-logistics-startup-augment-from-deliverrs-founder-raises-massive-85m-series-a)
- 【仅标题，未打开】HappyRobot 此前 4,400 万美元一轮（2025-09）。— [FreightWaves](https://www.freightwaves.com/news/happyrobot-raises-44m-to-revolutionize-supply-chains)

**行业洗牌的线索**
- 【仅标题，未打开】"The Perfect Storm: Why freight brokerages face a wave of failures in 2026"。— [FreightWaves](https://www.freightwaves.com/?p=567368)
- 【仅标题，未打开】"FMCSA's tighter bond enforcement looms over freight brokers in 2026"。— [FreightWaves](https://www.freightwaves.com/news/fmcsas-tighter-bond-enforcement-looms-over-freight-brokers-in-2026)
- 【仅标题，未打开】"FMCSA revokes around 2,000 freight broker licenses"（日期未核实）。— [Truckinginfo](https://www.truckinginfo.com/news/fmcsa-revokes-around-2-000-freight-broker-licenses)

### Inferences
- 净收入 196 亿美元比毛收入更接近"经纪商自己能花的钱"，后台人工是其中一部分。后台支出本身没有数字，只能把它当上限。
- 只看标题，HappyRobot（约 2 亿）加 Augment（8,500 万 + 1 亿）两家已拿到约 3.85 亿美元。这个环节的头部竞争已经是重资本对抗，新的小团队难以在大客户端正面竞争。
- HappyRobot 强调的是 "enterprise customers"，点名的都是全球大型物流商。由此推测头部厂商的重心在大客户，小经纪商可能被忽略。这只是弱证据，没有找到直接谈小经纪商的材料。

### Gaps
- **FMCSA 持牌经纪人数量**：没核实到。【凭记忆、未核实】活跃 property broker authority 约 2.5–3 万个量级，2022 年底前后见顶后下降。核实去处：FMCSA Licensing & Insurance 数据，或 [AlphaLoops authority trends](https://runalphaloops.com/data/authority-trends.md)（未打开）。
- **后台人头或成本**：没有找到任何可信数字。
- **AI 渗透率**：FreightWaves 有一份白皮书 [AI Agent Readiness and Adoption in Freight](https://www.freightwaves.com/news/white-paper-ai-agent-readiness-and-adoption-in-freight)，没能打开，不知道里面有没有百分比。
- **Freight Hero**：没有搜到任何材料。
- **计费方式**（按 load、按通话、订阅）：HappyRobot 的报道未披露，其他家未查到。

---

## 2. 小车队：运价谈判与滞留费（detention pay）追讨

### Takeaway
ATRI 2024 年报告（2023 年数据）是最扎实的来源：司机在 39.3% 的停靠点被滞留，行业直接损失 36 亿美元、生产率损失 115 亿美元，for-hire 卡车一年损失超过 1.35 亿小时；94.5% 的车队收滞留费，但不到 50% 的发票能收到钱。已有小型服务在做追讨，DockChron 的收费是按车队规模的订阅费加回收金额的 4%。"少于 100 辆车的承运人有多少家"没有核实到。

### Cited Findings
**滞留的规模**
- 【已打开】原句 "In 2023, drivers reported being detained in 39.3 percent of all stops."。发布方 ATRI，2024-09-10。证据类型：行业机构。— [ATRI](https://truckingresearch.org/2024/09/new-research-documents-substantial-financial-and-safety-impacts-from-truck-driver-detention/)
- 【已打开】原句（半句）"the trucking industry lost $3.6 billion in direct expenses and $11.5 billion in lost productivity"。同上来源，2023 年数据。证据类型：行业机构。— [ATRI](https://truckingresearch.org/2024/09/new-research-documents-substantial-financial-and-safety-impacts-from-truck-driver-detention/)
- 【已打开】原句 "In for-hire trucking alone, the total time lost to truck driver detention exceeded 135 million hours in 2023."。证据类型：行业机构。— [ATRI](https://truckingresearch.org/2024/09/new-research-documents-substantial-financial-and-safety-impacts-from-truck-driver-detention/)
- 【已打开】原句 "While 94.5 percent of fleets charge detention fees, they are paid for fewer than 50 percent of those invoices."。这一页没有按车队规模拆分。证据类型：行业机构。— [ATRI](https://truckingresearch.org/2024/09/new-research-documents-substantial-financial-and-safety-impacts-from-truck-driver-detention/)
- 【仅标题，未打开】DOT Inspector General 2018 年报告，Overdrive 标题："Report: Detention sucks over $1 billion from truckers' wages annually, boosts crash risk"。— [Overdrive](https://www.overdriveonline.com/business/article/14893834/report-detention-sucks-over-1-billion-from-truckers-wages-annually-boosts-crash-risk)；报告原题见 [TRID 记录](https://trid.trb.org/View/1502785)

**客户数量**
- 【已打开】FMCSA 口径的活跃 USDOT 承运人 2,137,932 家（快照 2026-11-27）。这是全口径，含自营车队和州内承运人，不等于 for-hire 小车队数量，页面也没有按车队规模拆分。证据类型：官方统计。— [FMCSA Registration Statistics](https://ai.fmcsa.dot.gov/registrationstatistics)

**现有追讨服务与收费**
- 【已打开】DockChron：原句 "DockChron charges a flat subscription fee based on fleet size, plus 4% of recovered revenue."。它用车队已有的 telematics 数据找出可计费的滞留、layover、燃油附加费、过路费。发布方 ec.co，2025-11-16。证据类型：公司自述（经媒体报道）。— [ec.co](https://ec.co/2025/11/16/dockchron-recovers-fees/)
- 【已打开】同文：试点车队只有 5–6 辆车，原句 "DockChron uncovered $20,000 in uncollected accessorial revenue"（首月）；各试点平均每车每月追回约 100 美元；创始人目标是 2025 年底前再接入 50–60 个车队（后两项为工具转述）。证据类型：公司自述。— [ec.co](https://ec.co/2025/11/16/dockchron-recovers-fees/)
- 【已打开】同文引用的行业说法：只有 30% 的车队会对这类附加费开票，其中一半能收到，实际回收率 15%，每年有 180–280 亿美元没收回（工具转述）。证据类型：公司宣传口径，未见独立来源。— [ec.co](https://ec.co/2025/11/16/dockchron-recovers-fees/)
- 【仅标题，未打开】Bubba AI 有一个 "detention management" 方案页，说明有 AI 厂商把滞留管理当成产品卖。— [Bubba AI](https://bubba.ai/solutions/detention-management)

### Inferences
- DockChron 说的 180–280 亿美元"未收回"比 ATRI 算出的滞留总损失（36 亿 + 115 亿 = 151 亿）还大，口径是全部附加费而不是滞留费，而且是宣传数字，引用时要降级处理。
- ATRI 的 36 亿是直接成本，不是"没收到的滞留费发票金额"。"每年没收到多少滞留费"这个美元数没有直接来源，只能说"不到一半的发票被支付"。
- 按 DockChron 自报的每车每月 100 美元算，10 辆车的车队每月追回约 1,000 美元；4% 的分成只有 40 美元，收入主要靠订阅费。如果做纯分成（比如 20–30%），每个 10 辆车的车队每月只有 200–300 美元，客单价很低。这是我用公司自报数字做的算术。
- 试点对象是 5–6 辆车的车队，说明小车队端有人在服务，但都是很早期的小公司，没有看到有规模的玩家。

### Gaps
- **少于 100 辆车的承运人数量**：ATA 的 [Economics and Industry Data](https://trucking.org/economics-and-industry-data) 没能打开。【凭记忆、未核实】ATA 的说法是九成以上承运人不超过 10 辆车、99% 以上少于 100 辆。
- **DOT 监察长的具体数字**：【凭记忆、未核实】2018 年报告估计滞留每年让 for-hire 整车司机少赚 11–13 亿美元。标题只能确认"超过 10 亿"。
- **OOIDA 的调查**：没有搜到可用页面。
- **FMCSA 新一轮滞留时间研究**：只看到 [FreightWaves 报道标题](https://www.freightwaves.com/news/fmcsa-details-new-truck-driver-detention-time-survey) 和 [FMCSA 项目页](https://www.fmcsa.dot.gov/research-and-analysis/impact-driver-detention-time-safety-and-operations)，结果是否已公布不清楚。
- **面向小车队的 AI 运价谈判服务**：没有打开任何来源。

---

## 3. 机加工厂 / job shop 的 RFQ 报价

### Takeaway
核实到的只有玩家动态：Paperless Parts 2026 年一季度新增 37 家客户、净新增 ARR 订单同比增长超过 86%，自称被"数百家制造商"使用；Forgepoint 2026 年 10 月拿到 980 万美元种子轮，称上线六个月收入达七位数；Uptool 2026 年 2 月以 600 万美元融资亮相。机加工厂数量和行业收入（Census NAICS 332710、IBISWorld）没有核实到，报价量和中标率也没有可信数字。

### Cited Findings
**报价软件玩家**
- 【已打开】Paperless Parts 2026 年 Q1：新增 37 家客户、36 笔扩容订单；自称 trusted by "hundreds of manufacturers"；The Fabricator FAB 40 榜单中 20 家是客户；Net New ARR Bookings 同比增长超过 86%，Gross Revenue Retention 超过 93%，Net Revenue Retention 103%（工具转述）。发布方 Paperless Parts 新闻稿，2026-04-15。证据类型：公司自述。— [Paperless Parts](https://www.paperlessparts.com/press/paperless-parts-delivers-exceptional-q1-results/)
- 【已打开】Forgepoint：980 万美元种子轮，Primary Venture Partners 和 a16z speedrun 领投；原句 "Time-to-quote has fallen by more than 55%."；客户月报价量平均提高 30%；产品 Frank 上线六个月内收入达到七位数；每周有数百名工程师、估价员、销售在用（后几项为工具转述）。文章没有给定价、中标率和客户总数。发布方 The Next Web，2026-10-14。证据类型：公司自述（经媒体报道）。— [The Next Web](https://thenextweb.com/news/forgepoint-9-8m-seed-ai-quoting-manufacturers-frank)
- 【已打开】Uptool：原句 "launched with a $6 million raise."；"Price quoting is a procurement bottleneck, often requiring manual back-and-forth that takes far longer than production does."。发布方 Axios Pro，URL 日期 2026-02-04（页面正文未显示日期，投资方未列出）。证据类型：行业媒体报道。— [Axios Pro](https://www.axios.com/pro/supply-chain-deals/2026/02/04/manufacturing-quoting-startup-uptool-launches-6m-fundraise)
- 【仅标题，未打开】"Uptool: $6 Million Seed Funding Closed for Helping U.S. Shops Quote 10x Faster"。— [Pulse 2.0](https://pulse2.com/uptool-6-million-seed-funding-closed-for-helping-u-s-shops-quote-10x-faster/amp/)
- 【仅标题，未打开】Paperless Parts 2021-09-13 的 3,000 万美元 B 轮，OpenView 领投。— [Business Wire](https://www.businesswire.com/news/home/20210913005163/en/Paperless-Parts-Announces-30M-Series-B-Funding-Led-by-OpenView-Partners)

### Inferences
- 领头的 Paperless Parts 做了多年仍只说"数百家"客户。如果美国机加工厂是五位数（见 Gaps，未核实），渗透率就是个位数百分比，大多数小厂仍在用 Excel 和人工报价。这个推断依赖未核实的分母。
- 2026 年还有两家新公司拿到种子轮（Forgepoint、Uptool），说明资本认为这个环节没有被占满；同时也说明一个新进入者要面对至少三家有融资的对手。
- Paperless Parts 强调 FAB 40 大厂和多工厂集团，重心在中大型客户；Forgepoint 和 Uptool 的客户规模没有信息。

### Gaps
- **机加工厂数量与收入**：Census County Business Patterns（NAICS 332710）没能取到。【凭记忆、未核实】约 1.7–1.9 万家 establishment，绝大多数不到 50 人。IBISWorld 有对应页面（[市场规模](https://www.ibisworld.com/united-states/market-size/machine-shop-services/645)、[企业数量](https://www.ibisworld.com/united-states/number-of-businesses/machine-shop-services/645/)），未打开；用的时候要标明是市场研究机构估计。
- **报价量与中标率**：没有核实到任何数字。可能的来源是 Modern Machine Shop 的 [Top Shops 基准调查](https://www.mmsonline.com/articles/2026-top-shops-full-roster-of-honorees-and-top-performers) 和 AMT 的 [Job shops by the numbers](https://www.amtonline.org/article/job-shops-by-the-numbers)，都未打开。
- **定价**：三家的收费方式都没有查到。

---

## 4. 首件检验与质量文件（AS9102 FAI、PPAP）

### Takeaway
这个环节没有找到任何可信的市场规模或"必须出具 FAI/PPAP 的供应商数量"。唯一核实到的是一家 AI 新公司的自述：GroundControl（YC 2025 春季批次）称已有 70 多家美国工厂客户、每月生成近 1,000 份报告，并称人工做一份报告要 8 小时。

### Cited Findings
- 【已打开】GroundControl 的产品定位，原句 "Quality teams can balloon drawings and automate inspection report generation in minutes, instead of days."。发布方 Y Combinator Launches，2025-05-14。证据类型：公司自述。— [Y Combinator](https://www.ycombinator.com/launches/NWA-groundcontrol-vertical-ai-for-highly-regulated-manufacturing)
- 【已打开】单份报告耗时，原句 "Our facilities were doing 15 reports a day, 8 hours per report."（创始人说的是自己原来所在工厂的情况）。证据类型：公司自述。— [Y Combinator](https://www.ycombinator.com/launches/NWA-groundcontrol-vertical-ai-for-highly-regulated-manufacturing)
- 【已打开】采用情况，原句 "We've onboarded 70+ manufacturing facilities as customers throughout the US"；每月近 1,000 份报告（工具转述）。页面没有定价，也没有点名客户。证据类型：公司自述。— [Y Combinator](https://www.ycombinator.com/launches/NWA-groundcontrol-vertical-ai-for-highly-regulated-manufacturing)
- 【仅标题，未打开】行业媒体对它的报道："How GroundControl Is Racing to Untangle Aerospace's Paperwork Bottleneck"。— [AeroXplorer](https://aeroxplorer.com/articles/how-groundcontrol-is-racing-to-untangle-aerospaces-paperwork-bottleneck)
- 【仅标题，未打开】既有软件厂商在同一环节的宣传：Quality Magazine 的活动标题 "Eliminate manual FAI processes and reduce inspection time by up to 90%"；1factory 的 FAI ballooning 软件；Ideagen（InspectionXpert）的 FAI 报告文章。— [Quality Magazine](https://www.qualitymag.com/events/10561-eliminate-manual-fai-processes-and-reduce-inspection-time-by-up-to-90)；[1factory](https://www.1factory.com/fai-ballooning-software.html)；[Ideagen](https://www.ideagen.com/thought-leadership/blog/first-article-inspection-report)

### Inferences
- 按 GroundControl 自报的 8 小时一份，如果质检工程师的全成本是每小时 50–75 美元（我的假设，没有来源），一份 FAI 报告的人工成本约 400–600 美元。这只是量级估算。
- 这个环节早就有成熟的 ballooning 和 FAI 软件（InspectionXpert、1factory 等），AI 新进入者卖的是"从图纸自动识别特征、自动填 AS9102 表"。竞争对象是既有工具加人工，不是空白市场。
- 70 多家工厂、每月约 1,000 份报告，折合每家每月十几份，客户看起来是中小型供应商。这是从公司自报数字推出来的。

### Gaps
- **必须出具 AS9102 / PPAP 的供应商数量**：没有找到。最接近的代理是 AS9100 认证场所数（IAQG OASIS 数据库，[需登录](https://iaqg.org/oasis/login)）和 IATF 16949 认证场所数，两个都没取到。
- **质量文件软件市场规模**：没有找到任何来源，连市场研究机构的估计也没打开到。
- **单份报告成本**：只有一家公司的自述，没有第三方数据。
- **2026 年融资**：没有搜到这个环节在 2026 年的融资新闻。

---

## 5. 报关行文书与关税退税申报（IEEPA 退税）

### Takeaway
IEEPA 关税退税的大头在 2026 年已经发出去了：进口商共缴约 1,660 亿美元，Cato 估计最终可退约 1,300 亿美元；截至 2026-06-29，CBP 已批准 1,042.9 亿、已支付 710.6 亿美元，8 月初多家媒体标题称已退 1,000 亿美元。到 10 月，剩下的主要是"已最终清算"的报关单（约 114 亿美元）和另外约 250 亿美元的特殊类别，前者要先去国际贸易法院起诉或靠集体诉讼。**11–12 月的最新进展没有核实到**。报关行业的市场规模、持牌报关行数量、报关单量也都没有核实到。

### Cited Findings
**退税池子有多大、退了多少**
- 【已打开】原句 "Refunds could eventually climb to $130 billion of the $166 billion in IEEPA duties paid by importers (before interest)."。发布方 Cato Institute，2026-07-09。证据类型：行业机构（智库，根据 CBP 提交法院的文件整理）。— [Cato Institute](https://www.cato.org/blog/ieepa-refunds-update-good-progress-still-ways-go)
- 【已打开】截至 2026-06-29，原句 "CBP has authorized $104.29 billion in refunds and paid out $71.06 billion (including interest)."。证据类型：同上。— [Cato Institute](https://www.cato.org/blog/ieepa-refunds-update-good-progress-still-ways-go)
- 【已打开】已批准的 1,043 亿美元只覆盖了 "just 30 percent of all import entries on which IEEPA tariffs had been paid"；另有 8,384 份已批准的申报因为进口商没有 ACH 或银行信息而发不出去（后半句为工具转述）。证据类型：同上。— [Cato Institute](https://www.cato.org/blog/ieepa-refunds-update-good-progress-still-ways-go)
- 【已打开】卡住的部分：已最终清算（finally liquidated）的报关单约 114 亿美元，占 IEEPA 税收 7%，不在 CAPE 第一、二阶段内，政府主张进口商必须先到 CIT 起诉；另有约 250 亿美元属于涉及反倾销/反补贴税、drawback、行政 protest、非 ACE 申报等情形，法院文件没有给处理时间表（工具转述）。证据类型：同上。— [Cato Institute](https://www.cato.org/blog/ieepa-refunds-update-good-progress-still-ways-go)
- 【仅标题，未打开】2026-08-06："Trump administration refunds $100bn in tariffs struck down by Supreme Court"。— [Al Jazeera](https://www.aljazeera.com/amp/economy/2026/8/6/trump-administration-refunds-100bn-in-tariffs-struck-down-by-supreme-court)；同题报道 [Supply Chain Dive](https://www.supplychaindive.com/news/cbp-has-paid-100-billion-in-ieepa-tariff-refunds/827257/)

**2026 年 10 月的状态与期限**
- 【已打开】原句片段 "approximately $166 billion in IEEPA duties collected."；CAPE 第三阶段 2026-10-06 上线，"limited to U.S. Court of International Trade (CIT) plaintiffs"，处理法院命令重新清算的已最终清算报关单。发布方 Troutman Pepper Locke（律所业务介绍，文件名标注 2026 年 10 月，正文未写日期）。证据类型：公司自述或宣传（律所资料，转述法院与 CBP 安排）。— [Troutman](https://www.troutman.com/wp-content/uploads/2026/10/Troutman-IEEPA-Tariff-Refund-Practice-Overview-October-2026.pdf)
- 【已打开】同一文件：政府正就 CIT 的全国性退税命令上诉，争点是 CIT 能否命令给没起诉的进口商退已最终清算的报关单；这类进口商目前 "without a confirmed refund path for those entries"；向 CIT 起诉适用 "two-year statute of limitations under 28 U.S.C. § 1581(i)"；另有 "over 80 class actions filed to date"，是消费者就关税转嫁提起的。证据类型：同上。— [Troutman](https://www.troutman.com/wp-content/uploads/2026/10/Troutman-IEEPA-Tariff-Refund-Practice-Overview-October-2026.pdf)
- 【仅标题，未打开】2026 年 10 月 CIT 认证了进口商退税集体诉讼："CIT certifies IEEPA duty refund importer class"。— [Davis Wright Tremaine](https://www.dwt.com/insights/2026/10/cit-certifies-ieepa-duty-refund-importer-class)；[Thompson Hine](https://www.thompsonhinesmartrade.com/2026/10/cit-certifies-a-tariff-refund-class/)；[Bloomberg Law](https://news.bloomberglaw.com/in-house-counsel/trade-court-certifies-class-of-importers-seeking-tariff-refunds)

**小客户端**
- 【已打开】Cato 文章称小进口商通过 CAPE 拿退税比较吃力，已批准的退税大部分流向大公司（工具转述）。证据类型：行业机构（智库）。— [Cato Institute](https://www.cato.org/blog/ieepa-refunds-update-good-progress-still-ways-go)

### Inferences
- 到 2026 年 12 月，"帮进口商申报 IEEPA 退税"的主要窗口已经过去：容易退的部分（未清算或未最终清算的报关单）在 2026 年春夏通过 CAPE 第一、二阶段大部分已经发出（8 月初的标题称已退 1,000 亿美元）。
- 剩下的机会是长尾：已最终清算的约 114 亿美元（要起诉或进入集体诉讼）、约 250 亿美元的特殊类别、以及银行信息不全或根本没申报的小进口商。这部分法律成分重，更像律所和报关行的生意，不像轻量的文书自动化。
- 两年诉讼时效如果从缴税或清算起算，最早一批 IEEPA 关税（2025 年 2 月起征）的起诉期限可能从 2027 年初开始陆续到期。起算点在法律上有争议，这一条需要律师确认，不能当事实用。
- 8,384 份已批准却发不出去的退税说明小进口商连基础的 ACH 登记都有障碍，这是"小客户端没被服务好"的一个具体迹象。

### Gaps
- **2026 年 11–12 月的最新状态**：没核实到。不清楚的包括：累计已付金额、联邦巡回上诉法院是否已就全国性退税命令作出裁决、集体诉讼的范围和退出期限、约 250 亿美元特殊类别有没有进入新阶段。可查 [attorneywu 的追踪页](https://attorneywu.com/ieepa-refund-tracker/)、[Foley 2026 年 9 月文章](https://www.foley.com/insights/publications/2026/09/what-every-multinational-should-know-about-securing-refunds-for-finally-liquidated-entries/)、[Holland & Knight 2026-07-27 文章](https://www.hklaw.com/en/insights/publications/2026/07/file-now-cits-order-confirms-only-importers-that-have-sued)，都未打开。
- **美国报关行业市场规模**：没有找到可信来源。
- **持牌报关行数量**：CBP 页面没能打开。【凭记忆、未核实】个人持牌 customs broker 约 1.4 万人量级。核实去处：[CBP customs brokers 页面](https://cbp.gov/trade/programs-administration/customs-brokers/becoming-customs-broker)。
- **报关单量**：【凭记忆、未核实】CBP 每财年处理约 3,600–3,900 万份 entry。核实去处：CBP Trade Statistics。
- **退税代办服务怎么收费**（按比例分成还是固定费）：没有查到。

---

## 6. 分包商的施工算量（takeoff）与投标估价

### Takeaway
核实到的只有一笔融资：Bobyard 2025 年 12 月完成 3,500 万美元 A 轮（8VC 领投），目前只做园林景观，计划扩到干墙、电气、暖通、给排水、木框架。Attentive.ai 3,050 万美元 B 轮和 Togal.AI 500 万美元融资只看到标题。专业分包商数量（Census NAICS 238）和估价软件市场规模没有核实到。

### Cited Findings
- 【已打开】Bobyard：3,500 万美元 A 轮，8VC 领投，Pear VC、Primary Venture Partners、Tishman Speyer、RXR、Caffeinated Capital、Merrick Ventures 参投；承包商反馈 "65% reduction in takeoff times"，每位估价员的投标数提高 3–5 倍，自动完成 "up to 70 percent" 的算量流程；当前服务园林景观，资金用于扩到 drywall、electrical、HVAC、plumbing、framing（除引号内为工具转述）。新闻稿没有给客户数量。发布方 Business Wire（公司新闻稿），URL 日期 2025-12-10。证据类型：公司自述。— [Business Wire](https://www.businesswire.com/news/home/20251210946193/en/)
- 【仅标题，未打开】"Attentive.ai Secures $30.5 Million Series B to Accelerate AI Innovation in Construction"（2025-11-12）；新闻稿也挂在 Insight Partners 网站上。— [Business Wire](https://www.businesswire.com/news/home/20251112659082/en)；[Insight Partners](https://www.insightpartners.com/ideas/attentive-ai-secures-30-5-million-series-b-to-accelerate-ai-innovation-in-construction/)
- 【仅标题，未打开】Attentive.ai 2025 年 1 月的 1,200 万美元 A 轮。— [The AI Insider](https://theaiinsider.tech/2025/01/28/attentive-ai-completes-12m-series-a-round-to-expand-ai-offerings-for-the-construction-industry/)
- 【仅标题，未打开】"Togal.AI raises $5M"（日期未核实）。— [Construction Dive](https://www.constructiondive.com/news/togalai-raises-5m/646254/)
- 【仅标题，未打开】"6 contech startups net $124.5M in new funds"。— [Yahoo Finance / Construction Dive](https://finance.yahoo.com/news/6-contech-startups-net-124-122142333.html)

### Inferences
- Bobyard 和 Attentive.ai 都从园林景观这类图纸相对简单、客户多为小公司的工种切入，再向机电和内装扩展。这说明小分包商是被当作起点市场来做的，不是被忽略的一端。Attentive.ai 的工种只看到 Lawn & Landscape 转载的标题，这一点是弱证据。
- 2025 年 11–12 月一个月内两家各拿 3,000 多万美元，赛道已有资金充足的对手；Togal.AI 的融资额小得多（只有标题）。
- 没有看到 2026 年这个环节新的大额融资，也没有看到倒闭或并购的消息。这只是没搜到，不能当成"没有发生"。

### Gaps
- **专业分包商数量**：Census（NAICS 238）没能取到。【凭记忆、未核实】有雇员的 establishment 约 50 万家量级，绝大多数不到 20 人。核实去处：Census County Business Patterns，或 [BLS 的 NAICS 238 页面](https://www.bls.gov/iag/tgs/iag238.htm)（未打开）。
- **施工估价/算量软件市场规模**：没有打开任何来源。
- **客户数量和定价**：Bobyard 新闻稿没给客户数；Attentive.ai、Togal.AI 的客户数和收费方式都没查到。

---

## 7. 建筑许可申请准备

### Takeaway
这个环节**没有任何一条是打开页面核实的**。只看到标题：Pulley 2026 年 11 月宣布融资 6,400 万美元，PermitFlow 2025 年 12 月完成 5,400 万美元 B 轮。许可数量（Census Building Permits Survey）和 permit expediting 市场规模都没有取到。

### Cited Findings
- 【仅标题，未打开】"Pulley Raises $64M to Accelerate Every Phase of Real Estate Development"（Business Wire 新闻稿，URL 日期 2026-11-18）。— [Morningstar / Business Wire](https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development)
- 【仅标题，未打开】另两条 Pulley 的标题提示这 6,400 万可能是 A、B 两轮合计，其中 B 轮 4,100 万美元。— [TheSaaSNews](https://www.thesaasnews.com/news/pulley-raises-64m-series-a-series-b/)；[Dealroom](https://dealroom.co/news/176064-pulley-raises-41m-series-b-to-speed-up-construction-permitting/)
- 【仅标题，未打开】"PermitFlow Raises $54 Million in Series B Funding Round"（Dow Jones，2025-12-02）。— [Morningstar / Dow Jones](https://morningstar.com/news/dow-jones/202512026758/permitflow-raises-54-million-in-series-b-funding-round)；公司博客 [PermitFlow](https://permitflow.com/blog/permitflow-series-b)

### Inferences
- 两家头部公司在一年内各拿到 5,000–6,000 万美元级别的融资（按标题），许可环节的 AI 竞争已经资本化。
- Pulley 的标题把自己说成覆盖 "every phase of real estate development"，不再只讲许可，方向是往开发商和大型项目走。小承包商和房主这一端是否有人服务，没有证据。

### Gaps
- **每年许可数量**：Census 的 [BPS 年度摘要](https://www.census.gov/construction/bps/pdf/annual_highlights.pdf) 和 [月度新住宅建设公告](https://www.census.gov/construction/nrc/pdf/newresconst_202610.pdf) 都没能打开。【凭记忆、未核实】近几年每年获批新建住宅约 140–150 万套。要注意 BPS 只统计新建住宅单元，不含改建、商业和各类专项许可，所以它远小于全美实际发出的许可总数；全国许可总数据我所知没有官方统计。
- **permit expediting 市场规模**：没有找到任何来源。
- **PermitFlow、Pulley 的客户数、覆盖辖区数、定价**：页面没打开，全部缺失。
- **2026 年其他进入者或洗牌**：没有查到。

---

## 8. 工商业公用事业账单审计

### Takeaway
核实到的只有一个 2026 年的 AI 进入者：碳核算公司 Gravity 在 2026 年 6 月推出公用事业账单管理产品，并提供单张账单 30 秒免费扫描。**账单错误率没有找到任何可信来源**，报道本身也没给；工商业电费总额（EIA）和账单审计市场规模没有核实到；按追回金额分成的收费比例也没有核实到。

### Cited Findings
- 【已打开】Gravity 推出 AI 账单管理产品；文章说计费错误、费率不匹配、没申请的减免在大量发票里 "may go unnoticed"，但没有给出错误率或多付金额；私募机构 MiddleGround Capital 已用它查看旗下公司；任何人可在 utilitybillscan.com 上传一张账单，30 秒出结果（工具转述）。发布方 VentureBeat，2026-06-17。证据类型：公司自述（经媒体报道）。— [VentureBeat](https://venturebeat.com/business/many-companies-overpay-on-utilities-gravity-just-launched-an-ai-product-to-fix-that)
- 【已打开】同文中 Gravity CEO 的说法，原句 "Companies are leaving $2 trillion in energy savings on the table every year."。这是全口径的节能潜力宣传，不是账单错误金额。证据类型：公司宣传。— [VentureBeat](https://venturebeat.com/business/many-companies-overpay-on-utilities-gravity-just-launched-an-ai-product-to-fix-that)
- 【已打开】同文提到美国商业电价过去一年在 43 个州上涨 10.7%（工具转述，文章未注明原始出处）。证据类型：媒体转述，原始来源不明。— [VentureBeat](https://venturebeat.com/business/many-companies-overpay-on-utilities-gravity-just-launched-an-ai-product-to-fix-that)
- 【仅标题，未打开】Gravity 的新闻稿（2026-06-03）。— [Utility Dive 新闻稿栏目](https://utilitydive.com/press-release/20260603-gravity-launches-utility-bill-management-to-help-enterprises-cut-energy-cos/)
- 【仅标题，未打开】既有厂商：Arcadia 的企业账单管理、EnergyCAP（其博客标题 "Why generic AI fails utility data"）。— [Arcadia](https://www.arcadia.com/enterprise-utility-bill-management)；[EnergyCAP](https://www.energycap.com/blog/why-generic-ai-fails-utility-data/)

### Inferences
- Gravity 的客户例子是私募机构的投资组合，Arcadia、EnergyCAP 也都面向多站点大企业。头部产品做的是大客户，单站点的小工商户更可能由传统的按分成收费的审计顾问服务，或者没人服务。这是弱证据。
- 免费单张账单扫描是面向小客户的获客入口，说明进入者在试探低端，但这不等于有付费的小客户产品。
- 连一篇专门写"企业多付电费"的报道都拿不出错误率，说明"X% 的账单有错"这类说法多半出自审计公司的宣传材料，引用时要特别小心。

### Gaps
- **工商业电费总额**：EIA 的表没能打开。【凭记忆、未核实】近年商业部门零售电费收入约 1,800 亿美元、工业约 800–900 亿美元，合计 2,600–2,800 亿美元量级。核实去处：[EIA Electric Power Annual 表 2.3](https://eia.gov/electricity/annual/table.php?t=epa_02_03.html)、[EIA 销售/收入/价格数据](https://eia.gov/electricity/sales_revenue_price)。
- **账单错误率**：没有可信来源。搜到的都是厂商博客（如 [Tridens](https://tridenstechnology.com/utility-billing-errors-statistics/)、[Nectar](https://nectarclimate.com/blog/post/utility-bill-audit-common-errors)），未打开，也不建议当作证据。
- **市场规模**：只看到多家市场研究机构的报告目录页（如 [TechSci Research 的美国市场报告](https://www.techsciresearch.com/report/united-states-utility-bill-management-system-market/20630.html)），没有看到数字。这类报告之间差异通常很大，用的话需要至少两家对照。
- **分成比例**：没有核实到任何来源。
- **Gravity 的定价和融资**：报道未披露。

---

## 汇总表

说明："未核实"表示本次没能打开对应的官方或行业页面，不表示数据不存在。带"（标题）"的内容只来自搜索结果标题。

| 环节 | 市场规模（数字、年份） | 客户数量 | 增速 | 2026 年现状（一两句） | 证据类型 | 来源链接 |
|---|---|---|---|---|---|---|
| 1. 货运经纪后台 | 国内运输管理（经纪为主）毛收入 $128.3B、净收入 $19.6B（2025）；美国 3PL 毛收入 $323.4B（2025） | 持牌经纪人数未核实；全口径活跃 USDOT 承运人 2,137,932 家（2026-11-27 快照） | 毛收入 +4.5%、净收入 +3.0%（2025 同比） | HappyRobot 2026-08 C 轮 $150M、估值 $1.2B、150+ 企业客户；Augment 再融 $100M（标题）。头部重资本，重心在大客户 | 市场研究机构估计；官方统计；公司自述 | [A&A](https://www.3plogistics.com/reshaping-third-party-logistics-in-a-decade-of-structural-change-2026/)；[FMCSA](https://ai.fmcsa.dot.gov/registrationstatistics)；[FreightWaves](https://www.freightwaves.com/news/happyrobot-series-c-freighttech-unicorn) |
| 2. 小车队滞留费追讨 | 滞留直接损失 $3.6B、生产率损失 $11.5B、1.35 亿小时以上（2023） | 少于 100 辆车的承运人数未核实 | 无数据 | 94.5% 的车队收滞留费，但不到 50% 的发票获付。DockChron 收订阅费加回收额的 4%，试点是 5–6 辆车的车队 | 行业机构；公司自述 | [ATRI](https://truckingresearch.org/2024/09/new-research-documents-substantial-financial-and-safety-impacts-from-truck-driver-detention/)；[ec.co](https://ec.co/2025/11/16/dockchron-recovers-fees/) |
| 3. 机加工厂 RFQ 报价 | 未核实（Census、IBISWorld 均未打开） | 未核实 | 无市场增速；Paperless Parts 净新增 ARR 订单同比 >86%（2026 Q1，公司口径） | Paperless Parts 称有"数百家"客户；Forgepoint 2026-10 种子轮 $9.8M；Uptool 2026-02 融资 $6M | 公司自述 | [Paperless Parts](https://www.paperlessparts.com/press/paperless-parts-delivers-exceptional-q1-results/)；[TNW](https://thenextweb.com/news/forgepoint-9-8m-seed-ai-quoting-manufacturers-frank)；[Axios](https://www.axios.com/pro/supply-chain-deals/2026/02/04/manufacturing-quoting-startup-uptool-launches-6m-fundraise) |
| 4. 首件检验与质量文件 | 没有找到可信数字 | 没有找到；代理：GroundControl 自称 70+ 家工厂客户（2025-05） | 无数据 | AI 进入者 GroundControl 称人工一份报告 8 小时，每月生成近 1,000 份；既有 ballooning 软件厂商仍在 | 公司自述 | [Y Combinator](https://www.ycombinator.com/launches/NWA-groundcontrol-vertical-ai-for-highly-regulated-manufacturing) |
| 5. 报关文书与 IEEPA 退税 | 行业规模未核实。退税池：已缴约 $166B，可退约 $130B；截至 2026-06-29 已批 $104.29B、已付 $71.06B | 持牌报关行数未核实 | 不适用 | 大头已退（8 月标题称 $100B）。10 月起第三阶段只对已起诉者开放；约 $11.4B 已最终清算和约 $25B 特殊类别仍悬着。11–12 月进展未核实 | 行业机构（智库转述法院文件）；律所资料 | [Cato](https://www.cato.org/blog/ieepa-refunds-update-good-progress-still-ways-go)；[Troutman](https://www.troutman.com/wp-content/uploads/2026/10/Troutman-IEEPA-Tariff-Refund-Practice-Overview-October-2026.pdf) |
| 6. 分包商算量与估价 | 未核实 | 专业分包商数未核实 | 无数据 | Bobyard 2025-12 A 轮 $35M，先做园林景观再扩工种；Attentive.ai B 轮 $30.5M（标题） | 公司自述 | [Business Wire](https://www.businesswire.com/news/home/20251210946193/en/)；[Business Wire（Attentive.ai，未打开）](https://www.businesswire.com/news/home/20251112659082/en) |
| 7. 建筑许可申请准备 | 未核实 | 年许可量未核实 | 无数据 | Pulley 2026-11 融资 $64M（标题）；PermitFlow 2025-12 B 轮 $54M（标题）。本行全部未打开页面核实 | 仅新闻标题（公司新闻稿） | [Morningstar（Pulley）](https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development)；[Morningstar（PermitFlow）](https://morningstar.com/news/dow-jones/202512026758/permitflow-raises-54-million-in-series-b-funding-round) |
| 8. 工商业账单审计 | 未核实（EIA 未打开）；错误率无可信来源 | 未核实 | 商业电价一年涨 10.7%（43 个州，媒体转述，原始出处不明） | Gravity 2026-06 推出 AI 账单管理并提供免费单张扫描；既有厂商 Arcadia、EnergyCAP 面向多站点大企业 | 公司自述 | [VentureBeat](https://venturebeat.com/business/many-companies-overpay-on-utilities-gravity-just-launched-an-ai-product-to-fix-that) |
