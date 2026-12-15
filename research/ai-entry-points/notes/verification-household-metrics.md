# 个人生活里的数字：一个人能当自己第一个用户、由电表或价格给结果的领域（截至 2026-12-15）

**先读这一段：本笔记的证据很薄，原因如下。**

- 抓取预算在本会话层面被用尽（代理返回 "web-fetch budget for this session is exhausted: 100 per hour, shared by every agent"）。按硬性限制我立即停止，没有绕过。结果：计划打开的 10 个页面里只成功打开 **1 个**（Sanbi 的 agentic commerce 追踪页），另外 4 次调用被拒，其余 5 次没有再发起。
- 搜索用了 24 次（上限 25）。本次搜索工具**只返回标题和 URL，没有正文摘要**。所以下文标 **仅搜索摘要** 的条目，只能证明"有这样一篇文章、标题这样写"；标题里的数字没有打开核对，日期只在 URL 或标题里带日期时才写。
- 标 **已打开** 的只有一处，而且是抓取工具里的小模型转述的存档副本，不是我逐字读的原文。
- 凡是写 **〔训练记忆·本次未核实〕** 的，是我凭模型记忆补的背景，可能过时，只放在"Inferences"或"Gaps"里，不能当作 2026 年的事实引用。
- "九项字段"里大部分是**推断**，每项后面都标了依据类型。报告撰写者请不要把推断写成已证实的事实。

横向粗排（推断，不是检索结果）：

| 领域 | 验证物干净程度 | 一圈多久 | 大平台是否免费覆盖 | 对抗/规则阻力 | 适合"先用在自己身上" |
|---|---|---|---|---|---|
| A 家庭能源 | 高（计费电表、账单） | 日（电表）/ 月（账单） | 部分（设备厂和售电商自带） | 中（并网、质保、国内居民难直接入市） | 高，但要有可调负荷和分时电价 |
| F 账单谈判 / 房产税申诉 | 高（下期账单、官方税单） | 账期 ≤ 1 个月 / 每年一次 | 否，但已有抽成型公司 | 中 | 高（账单人人有；房产税限美国房主） |
| E 健康与学习 | 中（血糖读数干净；睡眠分数是厂商黑箱；考试分数干净） | 2 小时（餐后血糖）/ 每晚 / 每次考试 | 是（Fitbit、Oura 等内置 AI 教练） | 高（诊疗红线） | 高 |
| C 旅行积分 | 中（cpp 的现金参考价有主观成分） | 即时出价，但一年只兑几次 | 是（Google 把积分价放进搜索） | 高（航司起诉、封锁抓取） | 中 |
| B 购物比价 | 中（实付价干净，"本来会花多少"难定） | 当天 | 是，极拥挤 | 高（Amazon 封锁外部 agent） | 高，但省下的钱难证明 |
| D 求职 | 低（回复率噪声大、样本小） | 1–3 周 | 是 | 很高（平台反自动化） | 只在真求职时 |

---

## A. 家庭能源：分时电价移峰、家用电池与光伏调度、电动车充电、热泵/空调控制，以及虚拟电厂付款

### Takeaway
这是最像个人理财的一块：计费电表和账单给出数字，Home Assistant 社区在 2026 年有大量个人自建的"按便宜时段买电"系统（标题里就写着 real numbers），学术界也有大规模 AI 管理充电的实验（NBER）。但这次没能打开任何一篇，节省金额、付款单价、商业模式的具体数字全部缺失，只有标题级线索。

### Cited Findings

**个人自用案例与开源工具（全部 仅搜索摘要，日期未显示；按帖子编号推测为 2026 年，未核实）**
- Home Assistant 社区帖标题："Home Energy Autopilot: a 7-state machine that buys power on the cheap hours — architecture, real numbers, lessons"。说明有个人把自家系统的架构和真实数字公开。数字未读到。仅搜索摘要 — [HA 社区](https://community.home-assistant.io/t/home-energy-autopilot-a-7-state-machine-that-buys-power-on-the-cheap-hours-architecture-real-numbers-lessons/1016310)
- 同类个人项目帖（仅标题）："ChargeIQ — Home Assistant add-on for optimal battery scheduling against spot prices" — [链接](https://community.home-assistant.io/t/chargeiq-home-assistant-add-on-for-optimal-battery-scheduling-against-spot-prices/1013617)；"sunSale — HA solar + battery optimization for netBilling" — [链接](https://community.home-assistant.io/t/sunsale-ha-solar-battery-optimization-for-netbilling-and-not-only/1021162)；"AION EMS Zeus – Energy Management & Intelligence for Home Assistant"（讨论串至少 11 页）— [链接](https://community.home-assistant.io/t/aion-ems-zeus-energy-management-intelligence-for-home-assistant/1021982?page=11)；"HA Energy Optimizer - ML-Powered (Scikit-Learn) & InfluxDB Integration" — [链接](https://community.home-assistant.io/t/ha-energy-optimizer-ml-powered-scikit-learn-influxdb-integration/1006660)；"Smart Energy Arbitrage System (Octopus Energy + Enphase + Solcast)" — [链接](https://community.home-assistant.io/t/smart-energy-arbitrage-system-octopus-energy-enphase-solcast/996732)；"Self-learning overnight battery charge target for AlphaESS" — [链接](https://community.home-assistant.io/t/self-learning-overnight-battery-charge-target-for-alphaess-solar-home-assistant-automations/1023518)；"Saving money and CO2 with a battery and dynamic tariffs" — [链接](https://community.home-assistant.io/t/saving-money-and-co2-with-a-battery-and-dynamic-tariffs/972105)；"Do you have the best energy plan? Simulating home energy automation" — [链接](https://community.home-assistant.io/t/do-you-have-the-best-energy-plan-simulating-home-energy-automation/1017176)
- 开源优化器 EMHASS 有文档站。仅搜索摘要 — [EMHASS 文档](https://emhass.readthedocs.io/en/latest/)
- GitHub 上的个人项目：PowerSync — [链接](https://github.com/Artic0din/PowerSync)；gridmate — [链接](https://github.com/lennertcl/gridmate)。仅搜索摘要，功能未核实。
- 澳大利亚科技媒体标题："How AI helped automate my home and slash my power bills"。个人自述，金额未读到。仅搜索摘要 — [GadgetGuy](https://www.gadgetguy.com.au/how-ai-helped-automate-my-home-and-slash-my-power-bills/)
- 逆变器厂商 Fronius 有 "Energy Cost Assistant"，针对 Octopus Agile 做光伏优化。**厂商页面**。仅搜索摘要 — [Fronius](https://www.fronius.com/en-gb/uk/solar-energy/installers-partners/infocentre/blog/fronius-energy-cost-assistant-octopus-agile-pv-optimisation)

**实测研究与公用事业项目（全部 仅搜索摘要）**
- NBER 工作论文 w34709，标题 "AI in Charge: Large-Scale Experimental Evidence on Electric Vehicle Charging Demand"。标题表明是 AI 管理电动车充电的大规模实验；效果数字未读到 — [NBER](https://www.nber.org/papers/w34709)
- 伊利诺伊州电力公司 ComEd 的 "Whole Home Optimization Executive Summary"（URL 路径为 2026/08）— [ComEd](https://innovate.comed.com/wp-content/uploads/2026/08/ComEd-Whole-Home-Optimization-Executive-Summary.pdf)
- 劳伦斯伯克利实验室（LBNL）："The state of demand flexibility programs 2026 update"（URL 路径 2026-11）— [LBNL](https://eta-publications.lbl.gov/sites/default/files/2026-11/the_state_of_demand_flexibility_programs_2026_update.pdf)；"Affordability of load flexible technologies in CA"（ACEEE 2026，URL 路径 2026-08）— [LBNL](https://eta-publications.lbl.gov/sites/default/files/2026-08/aceee26_affordability_of_load_flexible_technologies_in_ca.pdf)
- NBER w35485（标题未显示，出现在"家庭需求响应付款"搜索结果第一位）— [NBER PDF](https://www.nber.org/system/files/working_papers/w35485/w35485.pdf)

**给家庭的付款：虚拟电厂与需求响应（全部 仅搜索摘要）**
- Tesla 官网按项目分别列出虚拟电厂支持页（GVEC、SJCE、PSE、ESS-CT、SDCP、Ava Energy 等），说明付款规则是逐个电力公司项目定的，没有全国统一单价。单价未读到 — [Tesla 全球 VPP 页](https://www.tesla.com/en_GB/vpp)；[SDCP 项目页](https://www.tesla.com/support/energy/virtual-power-plant/sdcp)；[PSE 项目页](https://tesla.com/support/energy/virtual-power-plant/pse)
- 标题："Octopus Energy US gets 50% to 60% of smart-device owners into demand response"（**企业自述**）— [MarketScale](https://www.marketscale.com/industries/energy/octopus-energy-us-gets-50-to-60-of-smart-device-owners-into-demand-response)
- 标题："British households earn £100 million from solar in past year, Octopus says"（**企业自述**，是光伏上网收入总额，不是单户数字）— [Solar Power Portal](https://www.solarpowerportal.co.uk/residential-solar/british-households-earn-100-million-from-solar-export-payments-in-past-year-octopus-says)
- 标题："Octopus Helps UK Customers Earn US$135m Amid Extreme Heat"（**企业自述**）— [Sustainability Magazine](https://sustainabilitymag.com/news/octopus-helps-uk-customers-earn-us-135m-amid-extreme-heat)
- Renew Home 新闻稿标题："Energy Shift Capacity: 4GW of new flexible capacity ready to be rewarded now"（**企业自述**）— [Renew Home](https://www.renewhome.com/press/press-release/energy-shift-capacity-4gw-of-new-flexible-capacity-ready-to-be-rewarded-now)
- 标题："Retail energy provider enters Texas with demand response business model" — [Renewable Energy World](https://www.renewableenergyworld.com/?p=8079896520)
- 标题："Want your home to help the grid? These startups are making it happen" — [Canary Media](https://www.canarymedia.com/articles/grid-edge/want-your-home-to-help-the-grid-these-startups-are-making-it-happen)
- 标题："Sunrun and Voltus get home batteries paid to power AI data centers under new deal"（2026-08-18）— [ESS News](https://www.ess-news.com/2026/08/18/sunrun-and-voltus-turn-residential-batteries-into-behind-the-meter-capacity-for-data-centers/)
- 标题："Recent dispatch of VPP power to grid demonstrates viability of coordinated residential storage at scale"（2026-11-12）— [pv magazine USA](https://pv-magazine-usa.com/2026/11/12/recent-dispatch-of-vpp-power-to-grid-demonstrates-viability-of-coordinated-residential-storage-at-scale/)
- 标题："Residential batteries are becoming an active grid management tool"（2026-07-02，配图来源 Base Power）— [CleanTechnica](https://cleantechnica.com/2026/07/02/residential-batteries-are-becoming-an-active-grid-management-tool/)
- 标题提到一家公司"connecting 75,000 home batteries" — [Yahoo News](https://www.yahoo.com/news/innovative-company-makes-energy-breakthrough-110002449.html)
- Sunrun 的加州项目 CalReady 有单独的 DSGS 条款页 — [Sunrun CalReady 条款](https://www.sunrun.com/calready-tos-dsgs)
- 标题："The virtual power plant era has arrived"（2026-06-27）— [pv magazine USA](https://www.pv-magazine-usa.com/2026/06/27/the-virtual-power-plant-era-has-arrived/)

**中国大陆（全部 仅搜索摘要）**
- 标题："到今年6月底，我国虚拟电厂最大调节能力2042.8万千瓦，提前完成2027年目标——不烧煤的'虚拟电厂'如何保障用电？"。这是全国总量，不是居民数字 — [凤凰网转载](https://news.ifeng.com/c/8ygIzp7ZMfS)；[新华网 2026-12-08](https://www.news.cn/politics/20261208/e90f07ea1e8543ce8d4d693df5056ee6/c.html)
- 标题："虚拟电厂迈入规模化发展新阶段——《中国虚拟电厂发展报告（2026）》解读"（2026-11-19）— [新华网](https://www.news.cn/energy/20261119/2f0deebc1059461cacebace09be05f39/c.html)
- 标题："深瞳丨虚拟电厂：'建起来'更要'用起来'"（2026-08-13）。标题本身提示利用率是问题 — [科技日报](https://www.stdaily.com/web/2026-08/13/content_563078.html)
- 标题："电动汽车如何与电网'双向奔赴'"（2026-09-16，人民日报同日刊发）— [新华网](https://www.news.cn/politics/20260916/1c5ad291ead0489aa5fe844077a590bc/c.html)；[人民日报](https://paper.people.com.cn/rmrb/pc/content/202609/16/content_30181236.html)
- 标题："新能源汽车变身'移动充电宝'，可'卖电'挣钱，武汉试点V2G反向售电"（2026-07-03）— [腾讯新闻](https://news.qq.com/rain/a/20260703A089Z300)
- 标题："随着新能源汽车保有量增多，车网互动试点在全国多省市展开" — [人民日报客户端](https://www.peopleapp.com/column/30053151335-500007700716)

### Inferences

**九项字段**
- 验证物、由谁给出：电费账单和分时电量（电力公司或售电商出具，计费级电表）；虚拟电厂或需求响应的结算单（聚合商或电力公司出具）。更干净的指标是"每度电平均买入价"，它不随用电量变。〔推断〕
- 一圈反馈多久：电表间隔数据通常次日可见，所以规则改动第二天就能看到；账单一个月一圈；需求响应按事件结算，集中在夏冬高峰。〔推断〕
- 噪声：计量本身几乎没噪声；噪声来自反事实基线（天气、作息、电价变动）。可用"隔日交替"（一天按规则、一天按基线）或气温归一化来压噪声。〔推断〕
- 能否先用在自己身上：能，但有硬前提：有分时或动态电价，有至少一个可调负荷（电动车、电池、热水器、空调或热泵），能读到自己的电表数据。租房、阶梯电价且无分时的人空间很小。〔推断〕
- 怎么换成钱：一是自己省电费；二是拿虚拟电厂付款（Tesla、Sunrun、Octopus、Renew Home 都有项目，见上，单价未核实）；三是卖工具或服务（HA 社区有多个个人作品，但**没找到任何一个个人作品的收入数字**）；四是售电商把需求响应做成主营模式（见 Texas 那条标题）。〔标题级 + 推断〕
- 2026 年 AI 的实际表现：从标题看，真正做调度的是优化器和机器学习预测（EMHASS、scikit-learn、状态机），大语言模型更多是帮人写自动化。大规模实验证据存在（NBER "AI in Charge"），效果大小未读到。〔标题级 + 推断〕
- 拥挤程度：设备厂和售电商把优化作为免费或捆绑功能（Fronius、Tesla、Octopus）；开源工具免费。个人工具能做的差异是跨品牌、本地运行、规则自己定。〔推断〕
- 法律或规则风险：并网和反送电要许可；虚拟电厂合同可能要求把控制权交给聚合商；频繁充放电可能影响电池质保；中国居民一般不能直接进电力市场，要经聚合商或电网试点。〔推断；中国部分为训练记忆·本次未核实〕
- 个人起步需要：Home Assistant 主机、电表数据接入、一个可调负荷、分时电价、2–4 周基线数据。〔推断〕

**其他推断**
- 中国大陆居民峰谷电价多数省份是自愿申请，峰谷价差比英国 Agile、澳洲批发价直通类电价小，所以单靠移峰的绝对节省有限；车网互动反向放电是 2026 年官方媒体密集报道的方向。〔训练记忆·本次未核实 + 标题级〕
- 〔训练记忆·本次未核实〕OhmConnect 在 2024 年与 Google Nest Renew 合并为 Renew Home；加州 PG&E 的 ELRP 项目曾按每度电 2 美元给 Tesla Powerwall 用户付款。2026 年是否仍如此未核实。

### Gaps
- **没有任何一个节省金额或付款单价被打开核实**。最该补开的页面：NBER w34709 摘要、HA 社区 "Home Energy Autopilot" 帖、LBNL 2026 需求灵活性项目综述、Canary Media 创业公司综述、新华网 2026-09-16 车网互动报道、Tesla 各项目支持页。
- 没找到个人或小团队靠家庭能源工具赚钱的收入数字和收费模式。
- 没核实 2026 年中国各省居民分时电价的具体价差，也没找到居民参与需求响应的每户补贴金额。
- 没找到"大语言模型直接在控制回路里"与传统优化器对比的实测。

---

## B. 购物与比价：AI 购物 agent、实测节省、联盟与返利怎么付钱、平台允许什么

### Takeaway
2026 年大平台都免费提供 AI 购物，但"聊天里直接下单"在退潮：OpenAI 在 2026-03-24 把结账交回商家，Amazon 明确封锁外部 agent。没找到任何"AI 帮消费者省了多少钱"的实测数字，这一领域的验证物（实付价）虽然干净，反事实却难定，而且个人工具面对的是平台封锁。

### Cited Findings

**已打开（唯一一处）**：Sanbi 的追踪页 "Agentic Commerce Q4 2026: Who Can Check Out + Holiday Prep"，发布并修改于 2026-10-23。**厂商博客**（Sanbi AI 卖 AI 可见度追踪产品）。内容是抓取工具的小模型对存档副本（抓取时间 2026-12-14 17:48 UTC）的转述，单一来源，未交叉核对 — [Sanbi](https://sanbi.ai/blog/agentic-commerce-tracker-ai-checkout)
- ChatGPT Instant Checkout 于 2025-09-29 上线（美国用户买美国 Etsy 卖家的货）。2026-03-24 OpenAI 表示 "allowing merchants to use their own checkout experiences while we focus our efforts on product discovery"。现在购买在商家自己的结账页完成。页面说 OpenAI 称这是暂时的，但到 2026-10-23 没有恢复。
- Google：agentic checkout 2025-11-13 开始向美国商家开放；Universal Commerce Protocol 在 2026 年 1 月发布；Universal Cart 于 2026-10-15 在美国上线。
- Amazon：Rufus 改名 Alexa for Shopping，2026-05-13 上线；Buy for Me 可在其他商店代下单。
- Microsoft Copilot Checkout 于 2026-01-08 宣布，接 PayPal、Shopify、Stripe。Perplexity Instant Buy（PayPal）2025-11-25 上线，2026 年无更新。
- Walmart 在 2026-10-21 宣布 Walmart Agent Gateway 和 Agent Profiles，欢迎获授权的 agent；agent 拿不到顾客的银行卡信息。
- Amazon 封锁外部 agent，并自 2026-09-20 起封锁 Meta Muse。Amazon 对 TechCrunch 说："continued access by an unauthorized AI agent violates Amazon's Conditions of Use."
- 诉讼：Amazon v. Perplexity 针对的是 Comet 浏览器助手。2026-08-04 第九巡回上诉法院撤销了初步禁令（案号 No. 26-1444）。
- 采用率（均为该页转引的第三方调查）：8% 的 AI 用户曾完全通过 agent 购买（L.E.K.，2026 年 4 月，样本 2,650）；AI 辅助的购买里 10% 在聊天机器人内成交（Attentive，2026 年 8 月，样本 3,054）；约 30% 的美国消费者用 AI 辅助购买决策（L.E.K.）；2026 年 8 月 AI 引荐的访客转化率比非 AI 流量高 48%（Adobe）。
- 该页**没有**给出任何平台的费率或佣金数字。

**仅搜索摘要**
- 标题："Shopify merchants have to pay an additional 4% fee if customers buy via ChatGPT"（2026-01-29）— [Retail Brew](https://www.retailbrew.com/stories/2026/01/29/shopify-merchants-have-to-pay-an-additional-4-fee-if-customers-buy-via-chatgpt)；同一件事另有 [Marketplace Pulse](https://www.marketplacepulse.com/articles/chatgpts-4-fee-confirms-marketplace-economics)、[PYMNTS](https://www.pymnts.com/news/ecommerce/2026/shopify-merchants-to-pay-4percent-fee-on-sales-made-through-chatgpt-checkout)、[eMarketer](https://www.emarketer.com/content/chatgpt-checkout-fees-testing-seller-appetite-ai-shopping)。注意时间顺序：4% 抽成是 2026 年 1 月的报道，Instant Checkout 在 3 月退回商家结账（见上），所以这个 4% 现在是否还在收，未核实。
- 标题："ChatGPT Instant Checkout Retired: What Sellers Should Do Now"（厂商博客）— [Brandefyn](https://www.brandefyn.com/blog/chatgpt-instant-checkout-retired)
- 标题："AI agent checkout: who can buy and who is blocked"（厂商博客）— [Soba Labs](https://sobalabs.ai/blog/ai-agent-checkout-who-can-buy/)
- 中国，标题："千问接淘宝，豆包连抖音，两种AI电商路线浮现" — [钛媒体](https://www.tmtpost.com/7985764.html)
- 中国，标题："大厂AI导购混战：电商告别流量战，比拼AI帮人挑货能力"（2026-09-15）— [东方财富](https://finance.eastmoney.com/a/202609153874654649.html)
- 中国，标题："打通'聊天'到'下单'链路 电商平台加速布局AI消费新场景"（2026-05-12）— [新华网](https://www.news.cn/fortune/20260512/60d31ec50b5f4e6b9f6d1e410126b476/c.html)
- 中国，标题："AI导购'百团大战'开打：电商十年逻辑正在被改写" — [新浪财经](https://cj.sina.com.cn/articles/view/2853016445/aa0d937d0200186zk)
- 中国，标题："从流量争夺到持续经营：淘宝联盟双11的增量逻辑" — [新浪财经](https://t.cj.sina.com.cn/articles/view/1705573893/65a8fe0500101qoqa?finpagefr=p_103)
- 阿里巴巴集团公告标题："Tmall Deepens Brand Investment and Rolls Out Agentic Capabilities for Merchants"（**企业自述**）— [Alibaba Group](https://www.alibabagroup.com/en-US/document-1975267612359131136)

### Inferences

**九项字段**
- 验证物、由谁给出：订单上的实付价（平台或商家出具），对比同款历史价或同时刻别处的价。〔推断〕
- 一圈反馈多久：单次购买当天；要证明"买得便宜"需要几天到几周的价格序列；618、双 11、黑五是天然检验点。〔推断〕
- 噪声：促销节奏、优惠券、会员价、因人而异的定价。实付价本身没噪声，"本来会花多少"是主观的，除非事先写下目标价。〔推断〕
- 能否先用在自己身上：能，零门槛，但一个人的购买次数少，样本小。〔推断〕
- 怎么换成钱：平台侧是抽成（OpenAI 对 Shopify 商家 4%，标题级）；个人侧基本只有联盟佣金和返利（淘宝联盟、Amazon 联盟等，费率本次未核实）。**没找到个人靠 AI 比价工具赚钱的数字。**
- 2026 年 AI 的实际表现：会挑货、会引流（转化率高 48%，Adobe，转引），但完全由 agent 完成的购买只占 AI 用户的 8%（已打开，转引）。没有"省钱幅度"的实测。
- 拥挤程度：极高。ChatGPT、Google、Amazon、Microsoft、Perplexity、Walmart 在美国免费提供；中国有千问接淘宝、豆包连抖音（标题级）。
- 法律或规则风险：Amazon 使用条款禁止未授权 agent（已打开，转引）；诉讼结果在变（第九巡回法院撤销禁令）；抓价格通常违反平台条款。〔已打开 + 推断〕
- 个人起步需要：自己的订单导出、一个价格历史来源、事先写好的目标价规则。不要做自动下单。〔推断〕

**其他推断**
- 这个领域"规则由人定、AI 执行、数字说话"的结构成立，但钱流向平台，个人工具既拿不到数据入口也拿不到结账入口。作为自用习惯可以，作为切入点不占优。

### Gaps
- 没找到任何 2026 年"AI 购物 agent 为消费者实测节省多少"的研究。
- 联盟和返利的具体费率、平台对 AI 生成导购内容的联盟政策，未检索到。
- 中国部分只有标题，千问、豆包、京东各自能否代下单、是否开放给第三方 agent，未核实。
- Sanbi 页是厂商博客且经小模型转述，其中的日期和案号需要用原始报道复核。

---

## C. 旅行：票价预测与积分里程优化（每点值多少美分）

### Takeaway
Google 已经把积分兑换价直接放进搜索和 AI Mode（多家里程博客标题一致），等于大平台免费覆盖了"查积分价"这一步；同时航司在起诉和封锁第三方兑换搜索工具。个人一年只兑几次票，反馈圈数太少。代订服务确实存在并收费，但这次没读到价格。

### Cited Findings（全部 仅搜索摘要，日期多数未显示）
- Google 官方博客标题："3 new ways to plan and book travel in Search"（URL 含 book-travel-ai-mode）— [Google Blog](https://blog.google/products-and-platforms/products/search/book-travel-ai-mode/)
- 标题："Google AI Search Now Tracks Fares, Completes Bookings And Shows Points Prices For Flights And Hotels" — [View from the Wing](https://viewfromthewing.com/google-ai-search-now-tracks-fares-completes-bookings-and-shows-points-prices-for-flights-and-hotels/)
- 标题（URL）："Google Flights adds award pricing" — [Upgraded Points](https://upgradedpoints.com/news/google-flights-adds-award-pricing)；同题另见 [Prince of Travel](https://princeoftravel.com/news/google-ai-mode-award-pricing-flight-tracking/)
- 代订服务存在：point.me 有 "full service booking" 礼宾页 — [point.me](https://www.point.me/concierge/full-service-booking.md)；AwardWallet 有代订入口 — [AwardWallet](https://awardwallet.com/awardBooking/add)；个人博客式服务 "Award Booking Service - Travel on Point(s)" — [链接](https://travel-on-points.com/?p=42061)。收费标准未读到。
- 工具对比标题："ExpertFlyer vs seats.aero vs point.me US 2026 award availability tools" — [ShopBack](https://www.shopback.com/blog/travel/expertflyer-vs-seats-aero-vs-points-me-us-2026-award-availability-tools)
- 标题："How travel companies use AI: verify award-ticket options before you book"（2026-11）— [Mighty Travels](https://www.mightytravels.com/2026/11/how-travel-companies-use-ai-verify-award-ticket-options-before-you-book/)
- 航司收费在涨，标题："Atmos Rewards Partner Award Booking Fee Increasing To $20 (From $12.50)" — [One Mile at a Time](https://onemileatatime.com/news/atmos-rewards-partner-award-booking-fee-increase/)
- 规则风险，标题："Airlines Try To Shut Down Websites Scraping Award Seats" — [One Mile at a Time](https://onemileatatime.com/news/airlines-shut-down-websites-scraping-awards/)
- 标题："Air Canada Says 'Award Scraping' Is Computer Fraud — Seats.aero Says That's Anticompetitive" — [View from the Wing](https://viewfromthewing.com/air-canada-says-award-scraping-is-computer-fraud-seats-aero-says-thats-anticompetitive/)
- 标题："Star Alliance Airlines Launch Offensive Against Third-Party Award Search Websites" — [Prince of Travel](https://princeoftravel.com/insights/star-alliance-airlines-launch-offensive-against-third-party-award-search-websites)；"Air Canada & Other Star Alliance Airlines Cut Access To Award Search Websites" — [Milesopedia](https://milesopedia.com/en/?p=313881)
- 标题（URL）："AI agent rules impact award search tools" — [Upgraded Points](https://upgradedpoints.com/news/ai-agent-rules-impact-award-search-tools/)

### Inferences

**九项字段**
- 验证物、由谁给出：每点价值 =（现金票价 − 税费）÷ 所用点数，现金价和兑换价都由航司或酒店给出。〔推断〕
- 一圈反馈多久：搜索出价即时；真正兑现要到订票，一个人一年只有几圈；票价预测对不对要等几周到几个月。〔推断〕
- 噪声：现金参考价的选取有主观成分（本来会不会花钱买商务舱），每点价值容易被高估；放票随机。〔推断〕
- 能否先用在自己身上：能，但圈数少，学得慢。〔推断〕
- 怎么换成钱：代订服务按人或按票收费（存在，价格未核实）；搜索工具订阅；里程博客靠信用卡推荐佣金。〔标题级；最后一项为训练记忆·本次未核实〕
- 2026 年 AI 的实际表现：Google 在搜索里直接显示积分价并可追踪票价、完成预订（标题级）。没找到预测准确率的 2026 年独立评测。
- 拥挤程度：高，且 Google 免费入场。
- 法律或规则风险：高。航司以计算机欺诈为由起诉抓取方，星空联盟成员切断第三方访问（标题级）。
- 个人起步需要：自己的积分账户和一个合规的搜索工具订阅。不要自己抓航司网站。〔推断〕

**其他推断**
- 〔训练记忆·本次未核实〕Air Canada 起诉 Seats.aero 始于 2023 年；point.me 礼宾服务过去约为每位乘客 200 美元量级。2026 年的状态和价格未核实。

### Gaps
- 代订服务 2026 年的收费、单人经营者的收入，均未读到。
- 没找到 2026 年票价预测工具准确率的独立评测。
- 中国大陆的积分里程生态（航司里程、银行积分）未检索。

---

## D. 给自己找工作：AI 自动投递、回复率、雇主和平台的反制

### Takeaway
从标题看，2026 年的共识偏负面：自动海投把信号冲淡了（一篇标题给出"5,000 份申请换 20 次面试"），LinkedIn 在 2026 年加了"疑似 AI 垃圾内容"举报按钮并称拦截了数十亿次自动化尝试。回复率噪声大、样本小、还有平台对抗，不适合当"验证驱动"的起点。

### Cited Findings（全部 仅搜索摘要）
- 标题："The 20-Interviews-From-5,000-Applications Math: Auto-Apply Doesn't Break Even, It Breaks the Signal"。按标题算是 0.4% 的面试率；数据来源未读到 — [The Interview Guys](https://blog.theinterviewguys.com/?p=18575)
- 标题："State of Auto-Apply 2026: 100,000 Applications Analyzed"（**厂商自报**，发布方卖自动投递工具）— [AutoApplyMax](https://www.autoapplymax.com/blog/state-of-auto-apply-2026-100k-applications)
- 标题："AI job application tools don't get interviews" 与 "AI Job Apply Tools vs Human Assistants: What Actually Works in 2026"（**厂商**，发布方卖人工代投服务，有利益冲突）— [scale.jobs](https://scale.jobs/blog/ai-job-application-tools-dont-get-interviews)；[scale.jobs 博客](https://blog.scale.jobs/ai-job-apply-tools-vs-human-assistants-what-actually-works)
- 标题："Is Auto-Apply Worth It? What the Data Says in 2026"（厂商博客）— [Resumly](https://resumly.ai/answers/is-auto-apply-worth-it)
- 标题："How AI keeps both jobseekers and employers from filling roles" — [Fast Company](https://fastcompany.com/91547078/how-ai-keeps-both-jobseekers-and-employers-from-filling-roles)
- 标题（由 URL 还原，符号缺失）：LinkedIn CEO Dan Shapero 称求职者比疫情前多投了"30"（可能是 30%）的申请，更难判断谁能胜任（2026-09-30）— [Fortune](https://fortune.com/2026/09/30/linkedin-ceo-dan-shapero-says-job-seekers-sending-out-30-more-applications-pre-pandemic-harder-know-who-can-do-job/)
- 标题："LinkedIn adds 'Seems like AI slop' reporting button as platform blocks billions of automation attempts" — [GCN](https://www.gcn.com/ai-slop-linkedin-adds-seems-like/20665/)；同题见 [Fortune 2026-07-31](https://fortune.com/2026/07/31/linkedin-seems-like-ai-slop-button-billions-automated-comments-attempts/)
- 标题："LinkedIn implements new detection measures to combat AI content and fake profiles"（2026 年 5 月）— [AlternativeTo](https://alternativeto.net/news/2026/5/linkedin-implements-new-detection-measures-to-combat-ai-content-and-fake-profiles/)
- 标题："Job Seekers – Some Using AI – Flood LinkedIn With 11,000 Applications a Minute"（日期未显示）— [eWeek](https://www.eweek.com/fr/news/ai-job-applications-linkedin/)
- 标题："The AI hiring arms race is pitting bots against recruiters" — [eMarketer](https://www.emarketer.com/content/ai-hiring-arms-race-pitting-bots-against-recruiters)
- 中国，标题："AI招聘对上AI求职，一场'魔法对轰'" — [36氪](https://www.36kr.com/p/3875497319739649)；[钛媒体](https://www.tmtpost.com/8049488.html)
- 中国，标题："BOSS直聘发布《2025年安全治理报告》：AI主动拦截80%违规账号"（**平台自报**；"违规账号"未必指自动投递）— [新浪财经](https://cj.sina.com.cn/articles/view/1887344341/707e96d502001prla)
- 中国，标题："2026自动投简历工具排行榜"（疑似推广稿）— [界面](https://www.jiemian.com/article/14249024.html)

### Inferences

**九项字段**
- 验证物、由谁给出：回复率、面试邀约数、录用通知和薪资，由雇主给出。〔推断〕
- 一圈反馈多久：一次投递 1–3 周才有回音。〔推断〕
- 噪声：很大。岗位、时机、市场冷暖都在变，同一岗位不能重复投来做对照，个人样本小。〔推断〕
- 能否先用在自己身上：只在自己真求职时，不是日常循环。〔推断〕
- 怎么换成钱：自动投递订阅、人工代投服务（多家存在，标题级）。没读到收入数字。
- 2026 年 AI 的实际表现：标题级证据偏负面（0.4% 面试率那条；"don't get interviews" 来自有利益冲突的厂商）。没读到同行评审的 2026 年回复率实验。
- 拥挤程度：高，且是军备竞赛。
- 法律或规则风险：平台条款禁止自动化，有封号风险；LinkedIn 2026 年明显加码检测（标题级）。
- 个人起步需要：不建议作为起点。

### Gaps
- 没打开任何一篇，没有可引用的、非厂商的 2026 年回复率数字。
- Fortune 标题里"30"的单位未确认。
- 国内平台（BOSS直聘、智联等）对 AI 自动投递的具体规则未核实。

---

## E. 个人健康与学习指标：连续血糖仪、睡眠和运动手环、考试与语言成绩

### Takeaway
反馈圈很快（餐后血糖 2 小时一圈、睡眠每晚一圈），美国监管在 2026 年 1 月明显放宽了对可穿戴和 AI 决策支持软件的限制（多家律所标题一致）。但"AI 教练能移动测量值"的随机试验证据来自 2 型糖尿病患者，不是健康的自测人群；Google 等大平台已把 AI 健康教练内置。学习方面 2026 年 12 月刚有一项新的 AI 辅导研究被广泛转载，内容未读到。

### Cited Findings（全部 仅搜索摘要）

**AI 教练是否移动测量值**
- 标题："Cleveland Clinic-led research shows how AI-supported precision health and lifestyle coaching program can improve outcomes in patients with type 2 diabetes"（2025-08-20；对象是 2 型糖尿病患者）— [Cleveland Clinic Newsroom](https://newsroom.clevelandclinic.org/2025/08/20/cleveland-clinic-led-research-shows-how-ai-supported-precision-health-and-lifestyle-coaching-program-can-improve-outcomes-in-patients-with-type-2-diabetes)
- 同一研究的论文题目："Type 2 Diabetes Pharmacotherapy De-Escalation Through AI-Enabled Lifestyle Modifications: A Randomized Clinical Trial" — [Mount Sinai Scholars](https://scholars.mssm.edu/en/publications/type-2-diabetes-pharmacotherapy-de-escalation-through-ai-enabled-/)
- 标题："AI-CGM platform engagement linked to clinically meaningful weight loss"（"linked to" 表示相关性，不是随机试验结论）— [AJMC](https://www.ajmc.com/view/ai-cgm-platform-engagement-linked-to-clinically-meaningful-weight-loss)
- 标题："Google Gemini proves a better health coach than humans"（媒体标题，研究设计未读到）— [VentureBeat](https://venturebeat.com/ai/google-gemini-proves-a-better-health-coach-than-humans)
- Google 官方："Fitbit's personal health coach in public preview is here"（**企业自述**）— [Google Blog](https://blog.google/products/fitbit/personal-health-coach-public-preview/)；2026 年更新 "Get a fuller picture with Fitbit's personal health coach" — [Google Blog](https://blog.google/products-and-platforms/devices/fitbit/fitbit-personal-health-coach-updates-2026/)；研究博客 "How we are building the personal health coach" — [Google Research](https://research.google/blog/how-we-are-building-the-personal-health-coach/)

**美国监管**
- 标题："Digital Health Policy: FDA Relaxes Restrictions over Wearables and AI Decision Making Tools in Two New 2026 Guidances"（2026 年 1 月）— [Foley & Lardner](https://www.foley.com/insights/publications/2026/01/digital-health-policy-fda-relaxes-restrictions-over-wearables-and-ai-decision-ma/)
- 标题："FDA Eases Oversight for AI-Enabled Clinical Decision Support Software and Wearables"（2026 年 1 月）— [Orrick](https://www.orrick.com/en/insights/2026/01/fda-eases-oversight-for-ai-enabled-clinical-decision-support-software-and-wearables)
- 标题："FDA Opens Aperture for Wearables in Latest General Wellness Guidance"（2026-01-20）— [Cooley](https://www.cooley.com/news/insight/2026/2026-01-20-fda-opens-aperture-for-wearables-in-latest-general-wellness-guidance)
- 标题："FDA issues revised guidance on general wellness products"（2026 年 1 月）— [Covington](https://www.cov.com/news-and-insights/insights/2026/01/fda-issues-revised-guidance-on-general-wellness-products)
- 美国国会研究服务处简报 "FDA Oversight of General Wellness Products"（IN12657，2026-02-17）— [EveryCRSReport](https://www.everycrsreport.com/reports/IN12657.html)

**中国大陆**
- 标题："AI'看片'靠谱吗？药监局拟规范医疗AI辅助诊断边界"（2026-06-23）— [腾讯新闻](https://news.qq.com/rain/a/20260623A05WS100)
- 标题："七部门联合发文扩围家庭健康供给，智能穿戴医疗设备加速'破圈'" — [新浪财经](https://cj.sina.com.cn/articles/view/1838672663/6d97eb1702001pzo6)
- 标题："智能血糖监测设备火了 AI重构家用医疗器械产业"（2026-08-01）— [东方财富](https://finance.eastmoney.com/a/202608013828779285.html)
- 标题："鱼跃医疗赵帅：AI重构院外健康管理 全球化赋能中国智造"（2026-04-10，**企业高管表态**）— [新华网](https://www.news.cn/tech/20260410/ccc7e9dbc42442069e8fcbc8978a36bc/c.html)

**学习与考试**
- 多家地方台转载的 Stacker 稿，标题："5 things you should know about new AI tutor study"（2026-12-09 至 12-10）。是哪项研究、效果多大未读到 — [KVIA](https://kvia.com/stacker-ai/2026/12/10/5-things-you-should-know-about-new-ai-tutor-study/)
- Google 文件 learnlm_oct26.pdf（文件名显示 2026 年 10 月，**企业自述**）— [Google](https://services.google.com/fh/files/misc/learnlm_oct26.pdf)
- IZA 讨论稿 DP 19025、DP 19072（出现在"AI 辅导随机对照试验"搜索结果里，标题未显示）— [IZA DP 19025](https://docs.iza.org/dp19025.pdf)；[IZA DP 19072](https://docs.iza.org/dp19072.pdf)
- 论文标题："AI for English speaking practice: A study of effectiveness and engagement among Vietnamese university learners" — [AJET](https://ajet.org.au/index.php/AJET/article/view/10050)
- 论文标题："AI-mediated speaking practice in less-resourced EFL contexts" — [Journal of International Students](https://ojed.org/jis/article/view/11494)
- 文件名显示："Leveraging Generative AI For IELTS Preparation (OA) 2026" — [格林威治大学知识库](https://gala.gre.ac.uk/id/eprint/52881/7/52881%20DAY_Leveraging_Generative_AI_For_IELTS_Preparation_%28OA%29_2026.pdf)

### Inferences

**九项字段**
- 验证物、由谁给出：血糖读数和目标范围内时间（连续血糖仪给出）；糖化血红蛋白（化验室）；睡眠分数、心率变异性（手环厂商算法，是黑箱，不是金标准）；体重（秤）；考试分数（考试机构）。〔推断〕
- 一圈反馈多久：餐后血糖约 2 小时；睡眠每晚；体重按周看；糖化血红蛋白约 3 个月；模考当天，正式考试几天到两周出分。〔推断〕
- 噪声：血糖受睡眠、压力、运动和传感器误差影响；睡眠分数的算法会随固件变；语言考试单次有测量误差。用"同一餐重复吃"或隔日交替可以压噪声。〔推断〕
- 能否先用在自己身上：能。〔训练记忆·本次未核实〕美国 2024 年起有非处方连续血糖仪（Dexcom Stelo、Abbott Lingo），国内电商也能买到国产连续血糖仪。
- 怎么换成钱：硬件加订阅（厂商模式）；个人可做的是工具、内容、课程。没找到 2026 年个人经营者的收入数字。
- 2026 年 AI 的实际表现：对 2 型糖尿病患者有随机试验支持（2025 年 8 月）；对健康人群，这次只看到相关性研究和媒体标题。学习方面有新研究但未读到效果量。
- 拥挤程度：高。Google（Fitbit）把 AI 健康教练做成内置功能（企业自述）；学习方面大平台也在做（LearnLM）。
- 法律或规则风险：美国 2026 年 1 月放宽（标题级），但"诊断、治疗"类表述仍是医疗器械范畴〔推断〕。中国药监局 2026 年 6 月拟规范医疗 AI 辅助诊断的边界（标题级）。〔训练记忆·本次未核实〕中国《互联网诊疗监管细则（试行）》规定人工智能不得替代医师本人提供诊疗服务，严禁 AI 自动生成处方；WHOOP 在 2025 年 7 月因血压功能收到 FDA 警告信。
- 个人起步需要：一个传感器、能导出原始数据（Apple 健康、Health Connect、血糖仪导出）、事先写好的单人交替实验方案。〔推断〕

**其他推断**
- 这一块"自己当第一个用户"最容易，圈也最快；难点在换钱：一旦给别人做，建议就容易越过诊疗红线，而只做"记录和提醒"又和大平台免费功能重叠。
- 语言和考试成绩是更安全的变现方向（没有医疗监管），验证物同样由第三方机构给出。

### Gaps
- FDA 两份 2026 年指南的具体条文（哪些指标算一般健康用途、对 AI 输出有什么限制）未读到。
- 没找到健康人群用连续血糖仪加 AI 教练的 2026 年随机试验。
- 2026 年 12 月那项 AI 辅导研究的出处、样本和效果量未读到。
- 中国"七部门文件"和药监局征求意见稿的名称、条款未核实。
- 睡眠分数是否被 AI 教练改善，未找到独立证据。

---

## F. 其他：把 AI 对准自己的数据、几天内拿回一个数字、且已有人做成付费产品的领域

### Takeaway
检索到两个结构上最接近个人理财的小点：账单谈判（宽带、有线电视、手机、订阅、医疗账单）和美国房产税申诉。两者的验证物都是第三方出具的确定金额，都已有按节省额抽成的公司，也都有个人用通用 AI 自己办成的报道（"用 Claude 把房产税降了 1,400 美元"）。数字全部是标题级，其中个人案例多为自述。

### Cited Findings（全部 仅搜索摘要）

**账单谈判**
- 标题："I let an AI call my cable company. It saved me $400 in a week"（**自述**，作者账号名像是产品方）— [DEV Community](https://dev.to/skilaai/i-let-an-ai-call-my-cable-company-it-saved-me-400-in-a-week-2hp3)
- 标题（URL）："I negotiated bills this summer; script saved me $840"（2026-06-25，**自述**）— [MoneyLion](https://moneylion.com/trending/money/i-negotiated-bills-this-summer-script-saved-me-840)
- 标题（URL）："I asked ChatGPT to renegotiate my subscriptions"（2026-04-09）— [MoneyLion](https://moneylion.com/trending/money/i-asked-chatgpt-to-renegotiate-my-subscriptions)
- 标题："ChatGPT helped me cut my monthly bills — here's exactly how I did it"（**自述**）— [Tom's Guide](https://www.tomsguide.com/ai/i-used-ai-to-cut-my-monthly-expenses-without-giving-up-the-things-i-love)
- 付费产品存在：Pine AI，"How AI agents handle bill negotiation disputes 2026"（**厂商博客**）— [Pine AI](https://www.19pine.ai/blog/how-ai-agents-handle-bill-negotiation-disputes-2026)；Experian BillFixer — [Experian](https://www.experian.com/blogs/ask-experian/what-is-experian-billfixer/)
- 标题："4 AI apps that negotiate your bills" — [inkl](https://www.inkl.com/news/4-ai-apps-that-negotiate-your-bills)
- 行业分析标题："Bill negotiation agents: price locks, playbook, moats, loyalty penalty" — [Trends.vc](https://trends.vc/bill-negotiation-agents-price-locks-playbook-moats-loyalty-penalty/)
- 医疗账单方向，行业协会文章标题："Gen AI is coming for medical bills: 3 ways to prepare"（面向医院财务人员，说明收款方已在准备应对）— [HFMA](https://www.hfma.org/technology/gen-ai-is-coming-for-medical-bills-3-ways-to-prepare/)

**房产税申诉（美国）**
- 标题："Homeowner uses Anthropic's Claude AI to slash his property taxes by $1,400, avoiding hefty fees in the process"（个案，**自述转述**）— [Wccftech](https://wccftech.com/homeowner-uses-anthropics-claude-ai-to-slash-his-property-taxes-by-1400-avoiding-hefty-fees-in-the-process/)
- 标题："Ownwell Raises $50 Million To Grow Its Property Tax Appeal Fintech"（2026-02-25）— [Inman](https://news.inman.com/2026/02/25/ownwell-raises-50m-to-grow-its-property-tax-appeal-fintech/)
- 小型新进入者存在：AppealDesk（"Best Property Tax Appeal Services in 2026 (Compared)"，**厂商自己写的对比**）— [AppealDesk](https://www.appealdesk.com/blog/best-property-tax-appeal-services)；TaxSauce — [Trustpilot](https://www.trustpilot.com/review/taxsauce.com)；AppealMyTax — [Trustpilot](https://uk.trustpilot.com/review/appealmytax.dev)

### Inferences

**九项字段：账单谈判**
- 验证物、由谁给出：下一期账单金额，由服务商出具。〔推断〕
- 一圈反馈多久：谈判当天有口头结果，一个账期（不超过 30 天）内落到账单上。〔推断〕
- 噪声：低。账单是确定数；要防的是优惠到期后涨回去，所以要看 12 个月合计。〔推断〕
- 能否先用在自己身上：能，人人有账单。〔推断〕
- 怎么换成钱：按节省额抽成（Experian BillFixer、Pine AI 等存在；抽成比例本次未核实）。个人案例金额为 400–840 美元量级（标题级，自述）。
- 2026 年 AI 的实际表现：有 AI 代打电话的个案（自述）。没有独立统计的成功率。
- 拥挤程度：中。已有上市征信公司的产品和创业公司，但大模型平台没有把它作为免费内置功能〔推断〕。
- 法律或规则风险：代他人谈判需要授权；AI 语音外呼有披露和录音规定；对效果夸大宣传有执法风险。〔推断〕〔训练记忆·本次未核实：美国 FTC 曾因"AI 律师"宣传处罚 DoNotPay〕
- 个人起步需要：自己的账单、各家的挽留优惠信息、一份话术和底线规则。

**九项字段：房产税申诉**
- 验证物、由谁给出：评估值和税单，由县级评估机构出具。〔推断〕
- 一圈反馈多久：每年一个申诉窗口，结果数周到数月。圈数少。〔推断〕
- 噪声：低，数字是官方裁定。〔推断〕
- 能否先用在自己身上：只限在美国有房的人。〔推断〕
- 怎么换成钱：按节省额抽成的公司已融到 5,000 万美元一轮（Ownwell，标题级）。〔训练记忆·本次未核实：Ownwell 抽成约为节省额的 25% 上下，因州而异〕
- 2026 年 AI 的实际表现：有个人用通用 AI 自己办成、省 1,400 美元并避开中介费的报道（标题级，个案）。
- 拥挤程度：中到高，至少 4 家专门公司。
- 法律或规则风险：代理他人申诉在部分州可能要执照。〔训练记忆·本次未核实〕
- 个人起步需要：自己的评估通知、周边可比房产数据（多为公开记录）。

**其他推断**
- 这两个小点的共同结构：对手方是一个有固定流程的机构，数字由对手方出具，个人原本因为嫌麻烦而不去争取。AI 的价值是把"嫌麻烦"的成本降到接近零。按这个结构还可以找：保险续保比价、手机套餐、航班延误赔付、押金和退款追讨、医保或报销差错。这些本次没有检索。
- 对中国大陆用户：房产税申诉不适用；账单谈判的对应物可能是宽带和手机套餐的挽留优惠、保险续保、会员自动续费清理。本次未检索中文资料。

### Gaps
- 抽成比例、成功率、用户规模全部未读到；个人案例都是自述。
- 没检索到中国大陆的对应产品。
- 没检索保险、手机套餐、航班赔付、二手转卖等候选小点。
- 用户关心的"个人 agent 系统、自己保管数据"方向，没有找到专门的付费产品证据（没来得及检索）。
