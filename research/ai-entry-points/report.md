# 个人可切入的 AI 领域调研

2026-12-15

## 结论

没有一个“门槛低、又没人做”的方向。29 个候选里有 9 个三项标准都达到 4 分，其中 5 个已是红海，包括外贸获客和电商代运营。没有查到对手的只有可核对的垂直检索和美国小车队的运费追讨，而这两个的证据最薄：前者只有数据别人拿不到时才守得住，后者单个客户的抽成很小，人在国内也够不着买家。分数只能用来排除，不能用来挑选：29 个里有 20 个离过线只差 1 分，正好是打分的误差。

门槛越低越挤：“个人能进入”得 4 分以上的 13 个候选里，8 个是红海，3 个正在变红。还有空位的方向都有一道技术以外的门槛，所以该问的不是“哪个赛道好”，而是两件事：我现在够得着哪些买家，哪道门槛我跨得过、别人跨不过。按你手里有什么，分三种情况：

1. **有行业经验，或有熟人在做生意。** 做那个行业里的一个窄环节，卖服务，不卖工具。美国 20 人以下的企业用 AI 的比例没有明显增长（[Census](https://census.gov/library/stories/2026/05/ai-use-businesses.html)），工具过剩，**缺的是替小企业落地的人。**外贸获客是红海，但你认识工厂老板、又懂一个品类时仍然可以做；不想自己造工具，也可以只做现成工具的本地实施方。
2. **能拿到别人没有整理好的数据。** 做可核对的垂直检索，选一个大公司还没有覆盖的数据集；法律检索已被融资数亿美元的公司占住。答案对不对能直接核对，通用搜索不碰长尾目录。例子是建筑规范：UpCodes 把美国各州和城市的规范连同 16 万条地方修订整理成带出处的检索库，35 人的团队做到每月 80 万活跃用户（[YC 页面](https://ycombinator.com/companies/upcodes)）。更多例子见“离个人最近的六个方向”第 1 项。
3. **两样都没有。** 先去补其中一样，不要全职单干：2500 多个一人公司样本里，跑通商业闭环的只有约 20%（[钛媒体](https://www.tmtpost.com/8002011.html)）。更稳的路是进一个有客户的行业或垂直 AI 公司，领工资学流程，或给手里有客户的人当技术合伙人；要求 AI 技能的岗位工资溢价 62%（[PwC](https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html)，招聘广告口径）。搭 agent 系统和投资框架（见“个人理财与投资策略”和“Agent OS”两节）是练手，不产出你缺的行业知识和客户关系。

不管走哪一条，四件事都成立：

- **首单收固定价并预收，不按席位。** 结果落在单据上（追回的金额、对平的账）才谈分成；多数流程的结果归不清、写不进合同，给 AI 单独计价的软件公司里，按结果计价的只有约 10%（[Bain](https://www.bain.com/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/)）。定价参照客户现在的解决办法：AI 处理一张发票约 0.02 美元，人工约 9.4 美元，这段差价在有竞争时归客户。按月包干的订阅还会被重度用户的算力成本吃掉。
- **平台内的单点工具别做。** 单点工具指只替卖家做平台上某一个小环节的工具，比如写商品标题、生成主图、回复差评。亚马逊、TikTok、SHEIN 给卖家的 AI 工具都不单独收费（[格隆汇](https://m.gelonghui.com/p/7229257)），阿里国际站超 80% 的卖家每周在用平台的 AI（[TechNews](https://technews.tw/2026/01/09/alibaba-com-20260108/)）。
- **通用消费类是大厂的地盘。** 问答、搜索、作业、生图、陪伴都是；a16z 2026 年 10 月的消费级百强榜只有 11 个新上榜产品，是历届最少。个人只在端侧模型（推理免费）或极窄人群里有空间。
- **通用的 agent 连接层也是平台的地盘。** 协议开源，Shopify、Google、支付宝都把商家接入做成了免费功能。接入之后的持续运营还空着：替一个行业的商家盯住它们在 agent 里被不被推荐、答得对不对，并在源头改错，按月收费（见“离个人最近的六个方向”第 3 项）。

**先定验证，再选方向。** 选一件结果由第三方或机器来判定、三个月以内就能出结果的事，AI 和你的判断才能在一轮轮反馈里变强。做生意时，最可靠的验证是钱到账，不是对方口头答应。公开的预测比赛适合业余练校准：2026 年夏季赛的冠军是入门不到一年的个人；但 201 个机器人里的第一名多少含运气，预测得分也换不成找客户和定价的本事。投资收益要按年才看得清，日常要用预测得分来验证（见“从验证出发找切入点”）。

排序取决于你的背景，文末列了六个需要你回答的问题，值得先答。打分默认你人在国内、懂软件、没有特定行业关系；“个人能进入”这一项只衡量做不做得出，13 个美国候选对人在国内的读者还要先过“够不够得着买家”这一关（见“三条标准没有量到的事”）。

## 三条筛选标准

每个候选领域按三条标准各打 1 到 5 分，三项都达到 4 分才算过线，不靠总分弥补。分数是根据证据做的判断，不是测量值，误差约 1 分。

| 标准 | 要回答的问题 | 5 分的样子 | 1 分的样子 |
| --- | --- | --- | --- |
| 价值高于算力成本 | 一次 AI 调用替代或创造的价值，是它算力成本的多少倍？ | 一次几毛钱的调用省下几十到几百元的人工，或直接带来一单生意 | 一次调用只换来一点娱乐时长，靠广告摊不回成本 |
| 反馈快且难造假 | 多久能拿到真实信号？信号能不能被刷？ | 几天内看到有人付钱、复购、或结果可直接核对（对账平不平、单据过没过审） | 要几个月甚至几年，或者只能看阅读量、点赞这类容易被刷的数字 |
| 个人能进入 | 一个人加 AI，不靠大额资本、牌照和硬件，能不能做出第一个付费客户？ | 用现成的模型和工具几周做出可卖的东西，客户能直接找到 | 需要牌照、工厂、大客户关系或几百万的启动资金 |

这三条不衡量竞争，所以每个候选另外判断红海程度。它们也不衡量钱能不能收到你手里、买家你够不够得着，这部分见“三条标准没有量到的事”。第三条最依赖你本人的背景，这里先按“人在国内、懂软件、能熟练用 AI、没有特定行业关系”来打分，文末列出需要补充的信息。

## 背景：算力账和流程重构的进度

**token 单价跌得快，单个任务的成本跌得慢。** 同等能力的价格每年降约 13 倍（[Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought)），市场混合均价从 2026 年 5 月的每百万 token 2.04 美元降到 8 月的 1.16 美元（[SCMP 引 Jefferies](https://www.scmp.com/tech/tech-trends/article/3363549/enterprise-ai-costs-hit-2026-low-driven-price-wars-chinese-open-source-models-research)）。但 agent 一次请求平均约 8.6 万 token，是人直接提问的 24 倍（[OpenRouter](https://openrouter.ai/state-of-ai-2026.md)）；Gartner 预测到 2028 年每个 agent 工作流的推理成本反而会涨 5 倍以上（[Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-08-17-gartner-predicts-ai-inference-costs-per-agentic-workflow-will-increase-more-than-fivefold-through-2028)）。这印证了你笔记里的判断：边际成本回来了。

**按任务算账，差距决定生意成不成立。** 下表的 token 用量是估算，只看数量级；Claude 的价格对照了 Anthropic 的价格表（2026 年 11 月），其他厂商的价格取自第三方汇总（[价格表](https://hackceleration.com/labs/pricing-index/llm-api-pricing)）。

| 任务 | AI 成本（美元） | 人工成本（美元） | 倍数 |
| --- | --- | --- | --- |
| 处理一张发票 | 0.0006（小模型）到 0.02（前沿模型） | 9.4（[平均值](https://www.wexinc.com/resources/blog/what-does-it-cost-to-process-an-invoice-ap-benchmarks-every-finance-team-should-know/)） | 约 500 到 15000 倍 |
| 一次客服对话 | 0.005 到 0.10 | 约 3.7（10 分钟） | 约 40 到 700 倍 |
| 一个编码 agent 任务 | 约 2（有缓存）到 11 | 约 131（2 小时） | 约 12 到 65 倍 |
| 一份深度研究报告 | 约 4.3 | 约 303（8 小时） | 约 70 倍 |
| 重度用户一个月陪伴聊天（60 小时） | 3（小模型）到 63（中档模型） | 订阅价通常只有 10 到 20 | 可能亏钱 |

结构化、短上下文的活（发票、客服、单据）利润空间最大；长上下文、高频的消费场景按月订阅很容易被算力吃掉。AI 公司的毛利也印证这一点：增长最快的那批 AI 公司里，ARR 低于 1000 万美元的毛利中位数只有 55%，传统 SaaS 是 75% 到 80%（[SaaStr 引 ICONIQ](https://saastr.com/whats-truly-great-now-in-b2b-ai-per-iconiq-115-growth-at-100m-55-gross-margins-and-655k-in-revenue-per-employee)）；编码工具里有的毛利为负（[TechCrunch](https://techcrunch.com/2025/08/07/the-high-costs-and-thin-margins-threatening-ai-coding-startups/)）。按结果收费目前只在客服这类结果看得见、归得清的流程里走通：Intercom Fin 每解决一次客服问题收 0.99 美元（[Stripe](https://stripe.com/customers/fin-ai)）。

**流程重构才刚开始，正好对应电气化的 1910 年代。** 美国工厂机械动力中电动机的占比，1899 年不到 5%，1919 年超过 53%，1929 年约 78%（[Devine 1983](https://gwern.net/doc/economics/automation/1983-devine.pdf)）；生产率要到 1920 年代工厂按电机重新布局后才大幅提升，比第一座中央电站（1881 年）晚了约 40 年（[Paul David 1990](https://Www.Gwern.net/doc/economics/automation/1990-david.pdf)）。今天美国只有 17% 到 20% 的企业在用 AI，20 人以下的小企业几乎没增长（[Census](https://census.gov/library/stories/2026/05/ai-use-businesses.html)）；McKinsey 调查中只有 37% 的企业看到利润改善，而表现最好的那批里近四分之三已经重构了工作流（[McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)）。小企业不会自己重构流程，这就是个人的空间。

**往后怎么走：按电气化的三步推演。** 下面是按历史类比做的推演，不是预测。电气化分三步，生产率大涨出现在第三步；AI 现在刚走到第二步的开头。

![生产率大涨出现在第三步，AI 刚走到第二步：电气化三步与 AI 的对应，第三步为推演](figures/electrification-vs-ai.png)

电气化的年份和数字来自 [Devine 1983](https://gwern.net/doc/economics/automation/1983-devine.pdf)：第一步只换动力；第二步每组机器配一台电机，省下 20% 到 25% 的煤；第三步按生产顺序重新摆放机器，产出常增 20% 到 30%。AI 的第二步对应“假设检验”一节里那些只接管单据和沟通的公司。

**第三步由谁来做，有三种可能。** 哪一种成为主流，决定个人站在哪里：

- **平台顺手做完。** 小企业的流程被它用的平台重构，比如 QuickBooks 内置的记账 agent、阿里国际站的全自动投放。个人只剩最后一段的落地和验收。
- **新公司替掉旧公司。** 按 AI 设计的小公司用更少的人做同一门生意，旧公司来不及改。个人可以就是这家新公司，前提是选得够窄。
- **服务商替旧公司改。** 卖结果的服务公司接走整段外包出去的工作，这是 Sequoia 和 a16z 看好的方向。个人做其中一个行业、一个地区的实施方。

电气化从第一步走到第三步成为主流，用了约 40 年。AI 不用重建厂房，会快得多；但岗位、责任和监管改得慢，快多少没有可靠的依据。可以盯三个信号：20 人以下的企业用 AI 的比例有没有抬头，按结果收费有没有走出客服，新公司的人均收入有没有明显高出同行。

## 哪些已经是红海

29 个候选里，17 个已经是红海，9 个正在变红，还有空位的只有 3 个。

一个方向出现下面四种信号里的两种以上，记为红海；出现一种，记为正在变红。

| 信号 | 例子 |
| --- | --- |
| 平台或大厂把同类功能免费或打包提供 | 亚马逊、TikTok、SHEIN 的卖家 AI 工具都不单独收费（[格隆汇](https://m.gelonghui.com/p/7229257)）；[QuickBooks](https://quickbooks.intuit.com/accounting-agent/) 把 AI 记账和对账打包进了订阅 |
| 已有多家融资千万美元以上的专门公司 | 只是货运跟单这一个环节，[HappyRobot](https://www.freightwaves.com/news/happyrobot-series-c-freighttech-unicorn) 估值 12 亿美元，[Augment](https://freightwaves.com/news/augment-raises-100-million-to-expand-ai-agents-across-freight-and-distribution) 累计融资 2.1 亿美元 |
| 供给爆炸、同质化，多数人没有收入 | 337 个有收入的陪伴 App 里，头部 10% 拿走 89% 的收入（[TechCrunch](https://techcrunch.com/2025/08/12/ai-companion-apps-on-track-to-pull-in-120m-in-2025)）；一个标价每月 149 美元的 AI 前台产品，历史总收入只有 99 美元（[TrustMRR](https://trustmrr.com/startup/ringchef-ai)） |
| 单价或渠道效果在下降 | 750 万封冷邮件的平均回复率只有 0.45%，2025 年下半年比上半年低 20%（[TNW](https://thenextweb.com/news/b2b-outreach-tragedy-of-the-commons)）；AI 探店视频约 10 元一条（[投中网](https://m.chinaventure.com.cn/news/78-20261117-394074.html)） |

**三个规律**

- **门槛越低越挤。** “个人能进入”得 4 分以上的 13 个候选里，8 个是红海，3 个正在变红。三条标准选出来的好方向，别人也看得见。
- **挤的是做工具的人，小客户那头还是空的。** 美国 20 人以下的企业用 AI 的比例没有明显增长，4 人以下的不到 20%（[Census](https://census.gov/library/stories/2026/05/ai-use-businesses.html)）；一人公司最常见的败因之一是“不知道卖给谁”（[钛媒体](https://www.tmtpost.com/8002011.html)）。工具过剩和小企业没用上同时存在，我的判断是：缺的是分发和落地，不是又一个工具。但小客户那头空着，也可能是因为获客贵、客单低：有融资的公司都往大客户走。所以这条只在你获客几乎不花钱时成立，比如熟人或已有的渠道。这个空当也有时限：a16z 认为 AI 让垂直软件能按人工预算收费，洗衣店、宠物医院这类过去太小的行业正在变得值得做（见“和 a16z 报告的对照”）。
- **还有空位的地方，都有一道技术以外的门槛。** 垂直检索要数据，小车队追讨要美国客户的信任，质量文档要懂质量体系。门槛只有别人跟不进来时才是护城河：独家的数据授权、牌照、客户换人的成本算，下功夫就能跨过的不算。选方向等于选一道你跨得过、别人跨不过的门槛。

“个人理财与投资策略”和“Agent OS”两节单独打分的做法里：做通用的个人 Agent OS 产品是红海（对手是免费开源项目和大厂系统）；对外荐股是监管禁区；帮家庭或小办公室搭建私有 AI 还有空位，但规模受人力限制。“跨平台用户画像与广告投放”一节里：抓取并关联个人画像是法律禁区；替商家代投是红海；受众洞察工具正在变红。

## 候选领域对比

表按红海程度排序，同一档内按三项得分排。A 是价值高于算力成本，B 是反馈快且难造假，C 是个人能进入。分数按“懂软件、会用 AI、没有特定行业关系”的个人来打，是根据证据做的判断，不是测量值，误差约 1 分。C 只衡量做不做得出；市场在美国的 13 个候选，人在国内还要另外解决买家从哪来。

| 候选环节 | 市场 | A | B | C | 红海程度 | 依据 |
| --- | --- | --- | --- | --- | --- | --- |
| 可核对的 B2B 垂直检索（零件、法规、学术） | 全球 | 5 | 4 | 4 | 尚有空位 | 长尾目录大平台不碰；但数据在老牌目录商手里，[Thomas](https://www.digitalcommerce360.com/2026/01/19/thomas-ai-search-performance-based-ads-industrial-sourcing/) 自己就上线了 AI 搜索。门槛是拿到数据 |
| 小车队议价与压车费追讨 | 美国 | 4 | 5 | 5 | 尚有空位 | [Hey Bubba](https://www.freightwaves.com/?p=581806) 称 100 辆车以下的小车队用 AI 还很早（公司自述）；要取得美国客户的信任，人在国内很难；已有公司按追回金额的 4% 抽成，单个客户的收入很小 |
| 首件检验等质量文档 | 美国 | 5 | 4 | 3 | 尚有空位 | 只查到 [groundcontrol](https://www.ycombinator.com/launches/NWA-groundcontrol-vertical-ai-for-highly-regulated-manufacturing) 一家在做，证据少；要懂航空汽车质量体系 |
| 机加工厂 RFQ 报价 | 美国 | 5 | 5 | 4 | 正在变红 | 2026 年已有 [Forgepoint](https://techfundingnews.com/forgepoint-raises-9-8m-from-primary-and-a16z-speedrun-to-put-ai-on-the-factory-quote-desk/)（融资 980 万美元）和 [Uptool](https://pulse2.com/uptool-6-million-seed-funding-closed-for-helping-u-s-shops-quote-10x-faster)（融资 600 万美元，不收前期费用）；要懂工艺 |
| 工商业电费账单审计 | 美国 | 4 | 4 | 4 | 正在变红 | 证据只有 [Gravity](https://venturebeat.com/business/many-companies-overpay-on-utilities-gravity-just-launched-an-ai-product-to-fix-that) 的一篇赞助稿，它已提供免费账单扫描；分数不可靠 |
| 关税退款整理与报关单证录入 | 美国 | 5 | 5 | 3 | 正在变红 | 退款窗口基本过去：约 1660 亿美元里已有 1380 亿进入处理（[美国商会](https://www.uschamber.com/economy/tariff-refunds-faq-what-small-businesses-need-to-know-after-supreme-courts-ruling)，2026 年 11 月）；报关要持牌 |
| 应收催收与运费发票对账 | 美国 | 4 | 5 | 3 | 正在变红 | [Stuut](https://fortune.com/2025/11/20/stuut-raises-29-5-million-series-a-led-by-andreessen-horowitz-to-automate-accounts-receivable/) A 轮 2950 万美元，客户是 Honeywell 这样的大企业；小企业一端还没人做 |
| 代账工具与跨境电商财税合规 | 中国 | 4 | 4 | 3 | 正在变红 | 基础代账已是红海：约 13.68 万家代账机构，99 元、199 元的套餐满天飞（[中国证券报](https://finance.eastmoney.com/a/202610143894572160.html)）；跨境合规因新规刚起步；代账要许可 |
| 个人投资研究工具 | 全球 | 4 | 4 | 3 | 正在变红 | [Fiscal.ai](https://yespress.io/finchat) 自称有 35 万客户；通用聊天机器人也能做浅层投研；数据授权贵，不能荐股 |
| 苹果端侧模型 App | 全球 | 5 | 3 | 3 | 正在变红 | 推理免费，但模型能力有限，系统自带功能随时可能覆盖；竞争情况证据少 |
| 招聘寻源加人工把关 | 美国 | 4 | 3 | 4 | 正在变红 | [Jooba](https://thenextweb.com/news/jooba-emerges-with-4m-to-build-ai-native-recruiting-firm) 等用订阅制替代猎头费；个人的信任成本高；竞争情况证据少 |
| 建筑许可申请材料 | 美国 | 4 | 3 | 3 | 正在变红 | [PermitFlow](https://www.alleywatch.com/2025/12/permitflow-permit-automation-software-construction-ai-platform-francis-thumpasery/) B 轮 5400 万美元，覆盖 7000 多个辖区；要深耕一个地区 |
| 外贸工厂找海外买家、询盘跟进 | 中国 | 5 | 4 | 4 | 红海 | 阿里国际站超 80% 的卖家每周用 AI，并补偿无效询盘（[TechNews](https://technews.tw/2026/01/09/alibaba-com-20260108/)）；OKKI、孚盟、询盘云等十多家在做（[数智前线](https://www.woshipm.com/ai/6347601.html)）；冷邮件回复率在下降 |
| 海外中小电商的 AI 营销代运营 | 海外 | 5 | 4 | 4 | 红海 | 53% 的数字营销机构把 AI 视为重大威胁，10 人以下的小机构受冲击最大，客户要求降价（[Search Engine Land](https://searchengineland.com/ai-squeezing-marketing-agencies-472189)） |
| 货运经纪后台跟单 | 美国 | 5 | 5 | 4 | 红海 | [HappyRobot](https://www.freightwaves.com/news/happyrobot-series-c-freighttech-unicorn) C 轮 1.5 亿美元，[Augment](https://freightwaves.com/news/augment-raises-100-million-to-expand-ai-agents-across-freight-and-distribution) 累计融资 2.1 亿美元，投资人说市场上有几十家同类公司 |
| 垂直行业 AI 记账 | 美国 | 4 | 5 | 4 | 红海 | [QuickBooks](https://quickbooks.intuit.com/accounting-agent/) 已内置 AI 记账和对账；Basis 等三家公司 2026 年 2 月合计融资 2.5 亿美元（[CPA Trendlines](https://cpatrendlines.com/?p=154482)） |
| 分包商工程量计算与投标估价 | 美国 | 4 | 4 | 4 | 红海 | [Bobyard](https://builtin.com/articles/bobyard-raises-35m-to-advance-ai-powered-construction-takeoffs-20251211) A 轮 3500 万美元，[Attentive.ai](https://www.insightpartners.com/ideas/attentive-ai-secures-30-5-million-series-b-to-accelerate-ai-innovation-in-construction/) 有 1100 多家客户；YC 2026 年的一批里至少 4 家做估价（[MarketScale](https://www.marketscale.com/industries/engineering-and-construction/ycs-summer-2026-cohort-floods-construction-and-proptech-with-ai-back-office-tools.md)） |
| 诊所保险拒付申诉 | 美国 | 5 | 5 | 3 | 红海 | [Amperos](https://www.fiercehealthcare.com/ai-and-machine-learning/amperos-health-secures-16m-series-funding-announces-industrys-new-first-ai) A 轮 1600 万美元，大医院一端已被有融资的公司占住；要签 HIPAA 协议 |
| 律所文书与案件材料 | 美国 | 5 | 3 | 3 | 红海 | [EvenUp](https://fortune.com/2025/10/07/exclusive-evenup-raises-150-million-series-e-at-2-billion-valuation-as-ai-reshapes-personal-injury-law) 估值超 20 亿美元，2000 多家律所在用；直面消费者有无照执业风险 |
| 自己做一人跨境卖家 | 全球 | 4 | 5 | 3 | 红海 | 亚马逊活跃卖家从 240 万降到约 156 万，1.6% 的卖家拿走一半交易额（[格隆汇](https://m.gelonghui.com/p/7229257)）；要垫货款 |
| 开发者工具与 MCP server | 全球 | 4 | 5 | 3 | 红海 | 官方 MCP 注册表有 5.3 万条记录（2026 年 11 月，[API Tracker](https://apitracker.io/mcp-statistics/2026-11-01) 快照）；编码工具有的毛利为负 |
| AI 语音前台（诊所、餐厅、发廊） | 全球 | 4 | 4 | 3 | 红海 | 白标平台让任何人都能拼出一个前台产品（[Sacra](https://sacra.com/chat/h/da5022d2-329a-4885-827a-4dad74da383f/)）；产品好做、分发难 |
| 房产经纪获客工具 | 中国 | 4 | 3 | 3 | 红海 | 经纪人最常用的是平台自带的 AI（35.6%）（[58 同城报告](https://news.qq.com/rain/a/20260704A02L4L00)），付费意愿低 |
| 国内本地生活内容代运营 | 中国 | 3 | 4 | 4 | 红海 | AI 探店视频约 10 元一条（[投中网](https://m.chinaventure.com.cn/news/78-20261117-394074.html)）；美团的 AI 工具已服务超百万家餐饮商家（[新京报](https://www.bjnews.com.cn/detail/1785146473168508.html)） |
| 翻译与本地化 | 全球 | 3 | 3 | 5 | 红海 | 单价被机翻压低，只有四分之一的译者认为报酬公平（[ITI](https://www.iti.org.uk/resource/workload-pay-and-career-sustainability.html)） |
| GEO 代运营（让企业被 AI 搜索推荐） | 中国 | 4 | 2 | 4 | 红海 | 报价几天内就能大幅打折，效果靠截图验收，业内人称“先出来捞一波”（[甲子光年](https://news.qq.com/rain/a/20260202A05LVC00)） |
| 细分考试备考 | 全球 | 3 | 4 | 2 | 红海 | 通用作业场景已被字节和 ChatGPT 占据，[Chegg](https://fortune.com/2025/10/28/chegg-layoffs-ceo-dan-rosensweig-poster-child-ai-slashing-staff-shares/) 裁员约 45% |
| AI 原生游戏与创作工具 | 全球 | 3 | 3 | 2 | 红海 | 2026 年二季度，标注用 AI 的游戏占 Steam 新品 33%，估算销量只占 10%（[GamesRadar](https://www.gamesradar.com/games/steam-study-of-over-53-000-games-finds-60-90-percent-of-the-growth-in-monthly-releases-on-valves-store-is-from-games-using-ai-and-almost-none-of-them-make-money/)） |
| 陪伴与情感类 | 全球 | 2 | 4 | 3 | 红海 | 头部 10% 的 App 拿走 89% 的收入（[TechCrunch](https://techcrunch.com/2025/08/12/ai-companion-apps-on-track-to-pull-in-120m-in-2025)）；重度用户的算力成本超过付费 |

三项都达到 4 分的有 9 个，其中 5 个已是红海（外贸获客、电商代运营、货运跟单、AI 记账、工程量计算），2 个正在变红，只有垂直检索和小车队追讨还有空位。过线与否有 20 个落在 1 分的误差以内，所以这张表适合用来排除，不适合用来挑选；“尚有空位”的意思是没有查到对手。

## 各候选的市场规模与现状

规模不是这些方向的瓶颈。查到规模或客户数的 22 个环节，客户池或资金池都远大于一个人做得完的量；另外 7 个没有查到可信的规模数字，表里如实写明。市场研究公司的估算各家可以相差数倍，只看量级。

| 候选环节 | 规模或客户数 | 2026 年现状 |
| --- | --- | --- |
| 可核对的 B2B 垂直检索 | 没有查到可信的市场总量 | 法律检索已被重资本占住：Legora 的 ARR 超过 1 亿美元，Harvey 超过 2 亿美元（2026 年 4 月，公司自述，[TNW](https://thenextweb.com/news/legora-just-hit-100-million-in-revenue-it-took-18-months)）。工业零件和学术检索没有查到已核实的数字 |
| 小车队议价与压车费追讨 | 压车每年造成直接损失 36 亿美元、生产率损失 115 亿美元（2023 年数据，[ATRI](https://truckingresearch.org/2024/09/new-research-documents-substantial-financial-and-safety-impacts-from-truck-driver-detention/)） | 94.5% 的车队收压车费，但不到一半的账单被支付。已有 [DockChron](https://ec.co/2025/11/16/dockchron-recovers-fees/) 在做，收订阅费加追回金额的 4%，试点客户是 5 到 6 辆车的车队（公司自述） |
| 首件检验等质量文档 | 没有查到服务市场的规模；客户池可参考美国机加工厂 1.7 万家（见下一行） | groundcontrol 自称有 70 多家工厂客户，没有查到第二家 |
| 机加工厂 RFQ 报价 | 美国机加工厂（NAICS 332710）17156 家，从业 22.3 万人（Census 2023 年数据，经[第三方汇总页](https://vantainsights.com/industry/332710-machine-shops)转引） | [Paperless Parts](https://www.paperlessparts.com/press/paperless-parts-delivers-exceptional-q1-results/) 称有数百家制造商客户，2026 年一季度净新增 ARR 订单同比增长 86% 以上（公司自述）。在线报价平台 [Xometry](https://www.digitalcommerce360.com/2026/02/25/xometry-marketplace-revenue-q4-2025/) 2025 年收入 6.87 亿美元，增长 26%，活跃买家 8.2 万，全年净亏 6170 万美元 |
| 工商业电费账单审计 | 美国 2025 年商业用户电费 2009 亿美元，工业用户 894 亿美元（[EIA](https://www.eia.gov/electricity/annual/html/epa_02_03.html)）；账单错误率没有可信来源 | Gravity 2026 年 6 月推出免费的单张账单扫描 |
| 关税退款整理与报关单证录入 | 退税池：已缴约 1660 亿美元，可退约 1300 亿美元 | 截至 2026 年 6 月底已批 1043 亿、已付 711 亿美元（[Cato](https://www.cato.org/blog/ieepa-refunds-update-good-progress-still-ways-go) 引法院文件）；10 月起新一阶段只对已起诉的进口商开放（[Troutman](https://www.troutman.com/wp-content/uploads/2026/10/Troutman-IEEPA-Tariff-Refund-Practice-Overview-October-2026.pdf)） |
| 应收催收与运费发票对账 | 全球应收自动化 38.4 亿美元（2026 年），大企业占 58.7%（[Mordor](https://www.mordorintelligence.com/industry-reports/accounts-receivable-automation-market) 估算）；全球货运审计与支付 9.7 亿美元（2025 年，[Mordor](https://www.mordorintelligence.com/industry-reports/freight-audit-and-payment-market) 估算） | [Stuut](https://thenextweb.com/news/stuut-52-5m-series-b-ai-order-to-cash) 2026 年 10 月 B 轮 5250 万美元，150 多家客户以大企业为主；没有查到服务小企业的公司 |
| 代账工具与跨境电商财税合规 | 代账机构超 16 万家，从业人员超 58 万，服务中小微企业超 1600 万家（[财政部](https://m.gmw.cn/2026-11/11/content_1304585154.htm)，2026 年 11 月；此前报道的口径是 13.68 万家） | 税友的财税软件 2026 年上半年收入 7.14 亿元，AI 产品占回款的 33%（[券商研报引公告](https://m.gelonghui.com/news/5315127)） |
| 个人投资研究工具 | A 股自然人投资者 2.5 亿（2025 年末，[中国结算](https://finance.eastmoney.com/a/202606133770607084.html)）；同花顺 2025 年收入 60.3 亿元，增长 44% | 头部厂商用自研大模型竞争；九方智投的 AI 股票机 2025 年收入 2.4 亿元（[上海证券报](https://www.sfccn.com/2026/3-29/4MMDE1MjBfMjEyMjg4MA.html)） |
| 苹果端侧模型 App | App Store 生态 2025 年促成超过 1.4 万亿美元的账单和销售额（[Apple](https://www.apple.com/newsroom/2026/06/app-store-ecosystem-reaches-1-point-4-trillion-usd-as-developers-thrive-globally/) 引用委托研究） | 用端侧模型的应用数量没有披露；Apple 称前 100 名应用里 40 多个有 AI 功能 |
| 招聘寻源加人工把关 | 美国人力派遣与招聘 2026 年预计 1831 亿美元，增长 2.4%（[SIA](https://www.staffingindustry.com/news/global-daily-news/staffing-industry-seeing-growth-for-first-time-in-3-years)，含临时派遣） | [Juicebox](https://huntscanlon.com/juicebox-secures-80-million-in-funding-at-an-850-million-valuation/) 2026 年 3 月以 8.5 亿美元估值融资 8000 万美元，自称有 5000 家客户 |
| 建筑许可申请材料 | 2025 年美国地方许可机构批准新建私人住宅 143.2 万套，对应造价 3790 亿美元（[Census](https://www.census.gov/construction/bps/pdf/annual_highlights.pdf)，只含住宅） | [Pulley](https://www.morningstar.com/news/business-wire/20261118446586/pulley-raises-64m-to-accelerate-every-phase-of-real-estate-development) 2026 年 11 月公布累计融资 6400 万美元，自称经手超过 210 亿美元的商业项目，客户是 Amazon、Starbucks 这类大企业（公司新闻稿） |
| 外贸工厂找海外买家、询盘跟进 | 有进出口记录的经营主体超 78 万家，出口 26.99 万亿元（2025 年，[海关](https://www.gov.cn/lianbo/fabu/202601/content_7054752.htm)）；中国制造网 2026 年上半年收入 8.91 亿元，收费会员 3.09 万 | 平台自带的 AI 在放量：中国制造网 46.6% 的付费会员订了它的 AI 助手（[券商研报引公告](https://quote.cfi.cn/ybdata.aspx?id=20260830000128)）；阿里 Accio 的付费商家一个季度从 5 万涨到 10 万（[EqualOcean](https://equalocean.com/news/2026112422406-alibabas-accio-doubles-paying-businesses-100-000-one-quarter-report-says) 转述） |
| 海外中小电商的 AI 营销代运营 | 没有查到服务市场的规模；Shopify 只说有“数百万”商家，分布在 175 个以上国家（[Shopify](https://www.shopify.com/news/shopify-q4-2025-financial-results)，2026 年 2 月） | 代理费占营销花费的 19.2%，为十年最低，Gartner 预计 2028 年降到 15%（[Digiday](https://digiday.com/marketing/ai-is-giving-in-house-marketing-teams-a-bigger-role-and-agency-fees-are-paying-the-price/)） |
| 货运经纪后台跟单 | 美国国内运输管理（以经纪为主）2025 年毛收入 1283 亿美元、净收入 196 亿美元（[Armstrong & Associates](https://www.3plogistics.com/reshaping-third-party-logistics-in-a-decade-of-structural-change-2026/) 估算） | HappyRobot 有 150 多家企业客户，重心在大客户 |
| 垂直行业 AI 记账 | 美国记账员 153 万人，预计 2025 到 2035 年减少 6%（[BLS](https://www.bls.gov/ooh/office-and-administrative-support/bookkeeping-accounting-and-auditing-clerks.htm)）；有雇员的小企业 640 万家（[SBA](https://advocacy.sba.gov/wp-content/uploads/2026/02/FINAL_FAQsAboutSmallBusiness_2026_012826.pdf)，2022 年数据） | [Botkeeper](https://www.accountingtoday.com/news/botkeeper-shuts-down) 做了 11 年后在 2026 年 2 月关闭；[Basis](https://www.cpapracticeadvisor.com/2026/02/24/basis-raises-100-million-to-deploy-ai-agents-for-accounting-firms/178759/) 同月以 11.5 亿美元估值融资 1 亿美元，卖给大型事务所 |
| 分包商工程量计算与投标估价 | 美国专业分包商（NAICS 238）59.9 万家，从业 529 万人（[BLS](https://www.bls.gov/iag/tgs/iag238.htm)，2026 年初值） | 没有查到已核实的新信息 |
| 诊所保险拒付申诉 | 服务市场的规模没有可信数字。HealthCare.gov 的保险商 2024 年拒付了 19% 的网络内理赔，约 8500 万笔，参保人提出申诉的不到 1%（[KFF](https://www.kff.org/private-insurance/claims-denials-and-appeals-in-aca-marketplace-plans-in-2024/)）；另外，40% 的机构拒付率超过 10%，75% 说拒付在增加（[Experian](https://www.experianplc.com/newsroom/press-releases/2026/experian-health-s-annual-state-of-claims-survey-finds-denials-re) 2026 年调查，样本 204 人） | Amperos 自称覆盖 3000 多个临床网点，客户是多网点集团 |
| 律所文书与案件材料 | 美国法律服务业 2025 年收入约 4806 亿美元（[Census 季度调查](https://fred.stlouisfed.org/data/REV5411TAXABL144QNSA)，四个季度相加）；律师 137.5 万人（[ABA 2025 年统计](https://www.2civility.org/us-lawyer-population-grows-for-first-time-since-2020/)） | 85% 的法律从业者说所在律所用了 AI；71% 的个人执业律师在用，多为通用工具（[Clio](https://www.clio.com/about/press/2026-solo-small-firm-report/) 2026 年报告）；[Harvey](https://siliconangle.com/2026/09/09/harvey-raises-another-550m-to-develop-ai-tools-for-legal-teams/) 2026 年 9 月估值 155 亿美元 |
| 自己做一人跨境卖家 | 跨境电商进出口 2.75 万亿元（2025 年，海关） | 亚马逊 2025 年全球新增卖家 16.5 万，同比降 44%，十年最低，其中中国卖家占 59.9%（[Marketplace Pulse](https://www.amz123.com/kx/epgB66xJ) 估算） |
| 开发者工具与 MCP server | 没有市场总量；Cursor 年化收入超过 40 亿美元（2026 年 6 月，[媒体引匿名信源](https://dealroom.co/news/134107-cursor-tops-4b-annualized-revenue/)） | 官方 MCP 注册表在 2026 年 11 月 1 日有 5.3 万条记录（[API Tracker](https://apitracker.io/mcp-statistics/2026-11-01) 快照，不统计使用量）；变现没有可核实的数据 |
| AI 语音前台 | 没有查到可信数字；可参考有雇员的小企业 640 万家 | [Newo](https://ucstrategies.com/news/newo-raises-25m-to-replace-human-receptionists-but-one-ai-mistake-could-cost-thousands/) 2026 年 2 月 A 轮 2500 万美元；低价产品每月 29 美元起（二手汇总） |
| 房产经纪获客工具 | 贝壳平台有 54.6 万名经纪人、6.05 万家门店（2026 年 9 月） | 贝壳 2026 年三季度收入 210 亿元，同比降 8.9%，活跃经纪人降 4.4%（[证券时报](https://cj.sina.com.cn/articles/view/5597884738/14da8f14202002b07s)） |
| 国内本地生活内容代运营 | 抖音本地生活 2025 年支付 GMV 超 8500 亿元，增长 59%（[媒体报道](https://finance.sina.cn/tech/2026-03-03/detail-inhpspmr0845285.d.html)，非官方披露） | 服务商数量和利润率没有查到已核实的数字 |
| 翻译与本地化 | 726 亿美元（[Nimdzi](https://multilingual.com/2026-nimdzi-100-published-free-to-access/)，未注明年份）；另一家机构的口径约 300 亿美元，没有核实 | 没有查到已核实的新信息 |
| GEO 代运营 | 没有可信数字，各家说法从 48 亿到 1376 亿元，多为软文 | 2026 年央视 3·15 晚会把 GEO 作为“给 AI 投毒”的产业链曝光（[光明网](https://m.gmw.cn/2026-03/15/content_1304377376.htm)） |
| 细分考试备考 | 没有查到已核实的数字 | 作业辅导公司 [Chegg](https://www.stocktitan.net/news/CHGG/chegg-reports-third-quarter-2026-gy1rzyqbtqar.html) 2026 年三季度收入 4650 万美元，同比降 40%，正转向就业服务；Coursera 与 Udemy 在 2026 年 5 月合并（[Coursera](https://blog.coursera.org/coursera-and-udemy-are-now-one-company-creating-the-worlds-most-comprehensive-skills-platform/)） |
| AI 原生游戏与创作工具 | 全球游戏市场 2026 年预计 2169 亿美元，增长 7.6%（Newzoo，经[行业媒体](https://gameworldobserver.com/2026/12/09/in-2026-the-global-video-game-market-will-earn-more-than-expected-according-to-analytics)转述） | 2026 年 10 月 Steam 新品里 49.9% 标注用了 AI，2025 年全年是 24%（[个人统计](https://www.gadgetreview.com/49-9-of-all-new-games-released-on-steam-in-october-disclosed-using-ai-content-up-from-1-7-of-games-in-january-2024)，非 Valve 官方）；销量情况见上表 |
| 陪伴与情感类 | 2025 年上半年 8200 万美元，全年预计超过 1.2 亿美元（Appfigures，经 [TechCrunch](https://techcrunch.com/2025/08/12/ai-companion-apps-on-track-to-pull-in-120m-in-2025)） | 337 个有收入的应用里，前 10% 拿走 89% 的收入。Character.ai 的母公司 2026 年 10 月申请破产保护（[道琼斯](https://www.morningstar.com/news/dow-jones/202610136787/characterai-maker-files-for-chapter-11-bankruptcy)）；中国《人工智能拟人化互动服务管理暂行办法》2026 年 7 月 15 日施行，禁止诱导情感依赖或沉迷（[新华网](https://www.news.cn/20260715/9f31cb58502b4b8c8261ad0a3c253499/c.html)） |

表里有三点直接影响判断。小车队追讨已经有人按追回金额抽成在做，空位有限。法律方向的垂直检索是重资本赛道，做垂直检索要选大公司没有覆盖的数据集。GEO 除了价格战，还有被央视点名的合规风险。

## 离个人最近的六个方向

下面六个是人在国内的个人最容易接触到的方向，按红海程度从轻到重排列。每个写清楚做什么、怎么收费、看什么信号、竞争如何，以及什么条件下值得做。

### 1. 可核对的垂直检索与数据工具（尚有空位）

- **做什么**：给采购员、合规人员或投资人一个能精确匹配、每个答案都附出处的检索工具。
- **怎么收费**：B2B 订阅，或按次查询。
- **反馈信号**：答案对不对可以回到原始数据核对；续费率直接反映价值。
- **证据**：Thomas 给 50 万家以上北美供应商上线了自然语言搜索，自称买家评估的供应商数量增加 15%（[Digital Commerce 360](https://www.digitalcommerce360.com/2026/01/19/thomas-ai-search-performance-based-ads-industrial-sourcing/)）。投研工具 Fiscal.ai 专业版每月 39 美元，创始人自称 2026 年 1 月月收入超过 40 万美元（[来源](https://yespress.io/finchat)，未经独立核实）。
- **竞争**：通用搜索没有个人的位置，Google AI 概览一年内从占搜索 15% 涨到 43%（[TechCrunch](https://techcrunch.com/2026/07/27/googles-ai-search-is-rapidly-becoming-the-default-new-data-shows/)）。垂直目录里赢的是手里有数据的人，Thomas 本身就是老牌目录商。
- **什么条件下值得做**：你能拿到一个别人没有整理好的数据集。这一项和你笔记里“搜索结果太垃圾”的观察最接近。

**这类数据集的三个例子**

| 数据集 | 谁在做 | 数字 | 还有没有空位 |
| --- | --- | --- | --- |
| 各州和城市的建筑规范 | UpCodes（美国，2016 年成立） | 500 多万条规范条文、16 万条地方修订，AI 回答附条文出处，到 2023 年累计融资 760 万美元（[TechCrunch](https://techcrunch.com/2023/05/30/upcodes-copilot-series-a/)）；月活 80 万，团队 35 人（[YC 页面](https://ycombinator.com/companies/upcodes)） | 数据公开，但散在几千个辖区里，整理本身就是门槛。美国已被占住 |
| 电子元器件的参数、规格书和替代料 | Zenode（美国，3 人，融资 60 万美元，[投资方页面](https://beepartners.vc/portfolio/zenode-ai-powered-electronic-component-search)，未注明日期）；云汉芯城（中国，元器件电商） | 云汉芯城称有 5800 多万条产品数据、1 亿多条参数替代关系、83 万注册用户（[同花顺转载](https://news.10jqka.com.cn/20261130/c682333550.shtml)，公司口径，2026 年 11 月） | 数据在分销商手里，他们自己在做 AI 检索。个人只能做更窄的品类 |
| 政府采购公告 | SamSearch、GovTribe、HigherGov、Govly 等 | 一篇[厂商博客](https://samsearch.co/blog/6-best-ai-tools-for-finding-government-contracts)就列出 6 个同类工具（2026 年 10 月） | 数据谁都能拿，已经很挤 |

三个例子的共同点是数据公开但零散，答案能回到原文核对；最大的那块市场都已经有人整理。还可能空着的是更窄的一段，比如一个地区的地方规范、一个品类的规格和替代关系、一个出口目的国的准入要求。这三个方向是按上面的规律举的，有没有人做过没有核实，动手前要先查。

### 2. 跨境卖家的对账与财税合规（正在变红）

- **做什么**：帮跨境电商卖家整理多平台流水、对账，准备涉税信息报送所需材料；申报签字交给持证机构。
- **怎么收费**：按月或按店铺收费。
- **反馈信号**：账平不平当场可验，按月续费。
- **证据**：平台涉税信息报送新规（国务院令第 810 号）2025 年 6 月起施行，合规需求是新长出来的。报道里“跨境备案商家约 15.89 万家”没有给出处，“每年 3 万元起”是一家服务商自己的报价（[凤凰网](https://finance.ifeng.com/c/8yWc6gytgkV)，软文）。税友股份自称 AI 让一个代账会计能处理的户数从 270 家提到 800 余家（[中国证券报](https://finance.eastmoney.com/a/202610143894572160.html)）。
- **竞争**：基础代账已是红海，全国约 13.68 万家代账机构，99 元、199 元的套餐满天飞，行业平均续费率只有 62% 到 65%（同上）。跨境合规刚起步，但服务商已经在投软文获客。
- **什么条件下值得做**：代理记账需要许可，个人只能做工具或与持证机构合作。你有会计背景或认识代账机构时才有入口。

### 3. 替商家持续运营 agent 里的可见度（正在变红）

- **做什么**：替一个行业的几十家商家，持续盯住它们在 ChatGPT、Claude、Gemini、豆包、千问、元宝里被不被推荐、答得对不对，并在源头改错。接入已经由开店工具和平台免费做了（见“给商家做 agent 连接层”），没人包下来的是接入之后的日常维护。
- **对商家有什么用**：
  1. 知道顾客问 agent 时自己有没有被提到、被说成什么样，以及同一个问题里对手是谁。
  2. 价格、营业时间、库存、空档被说错时有人改，而且改在 agent 读的地方：平台店铺页、Google 商家资料和 Merchant Center、美团和大众点评的店铺信息，不只是官网。
  3. 补上 agent 答不上来的问题。Search Engine Journal 测了 122 家 Shopify 头部店铺，74 次结账测试全部走通，但运费问题 88 家里一家都没答上，没有一家通过全部九项购买前检查；缺的是商家自己的运费、退改和交期信息，不是接口（[SEJ](https://searchenginejournal.com/your-store-is-agent-ready-by-default-we-tested-122-shopify-stores/591767)，2026 年 10 月）。
  4. 维护评价和口碑，agent 推荐时会引用。
  5. 接住 agent 带来的询价和订单，按月报出来。
- **怎么起步**：先只做三件不用动商家系统的事：每周的模拟顾客测试、在源头改错、月报。首单按月收固定费并预收。
- **怎么收费**：美国面向小企业的 GEO 代理月费约 1500 到 5000 美元，监测工具每月约 99 到 399 美元（[Nutshell](https://www.nutshell.com/blog/geo-costs)，所属集团自己卖这项服务）。国内 GEO 服务商的入门价约每月 3000 到 8000 元（[凤凰网转载](https://finance.ifeng.com/c/8wMQAaB0Npc)，软文口径）。两处都没有按结果收费的报价。按结果收只在订单归得清的地方可行：Shopify 后台单独统计 AI 渠道，Fresha 能统计 AI 带来的预约（[Fresha](https://www.fresha.com/blog/fresha-ai-booking-growth)）。
- **反馈信号**：答对率是硬指标，脚本每周跑，对错可以核对。被推荐的比例要多次采样才可信：SparkToro 让约 600 人把 12 个问题在 ChatGPT、Claude 和 Google 的 AI 里跑了近 3000 次，两次得到同一份推荐名单的概率不到百分之一，排名没有意义，出现的比例才有意义（[Search Engine Land](https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076)，2026 年 1 月）。反向指标是商家确认的 agent 来单数，防止只刷“被提到”。
- **一个人带得动几家**：测试和月报可以全交给 agent；改错要登录商家的各个后台、判断哪处错最要紧，这部分还得人做。卖代理商工具的 Vendasta 称，传统代理商一个客户经理带 20 到 30 家，用 AI 能带 40 到 90 家（[Vendasta](https://www.vendasta.com/blog/ai-account-management/)，厂商自述，没说怎么测的）。按国内入门价 3000 元每月、一个人带 20 家算，每月营收约 6 万元；但这个价是 GEO 服务商对企业的报价，小商家肯不肯付还没有验证。
- **竞争和被平台做掉的风险**：风险高。
  - 监测已经是现成产品：Profound 2026 年 9 月以 18 亿美元估值融资 1.8 亿美元（[SiliconANGLE](https://siliconangle.com/2026/09/15/profound-raises-180m-to-boost-brands-visibility-in-ai-services/)，只看到标题），Ahrefs、Semrush 也在做。
  - 平台和老牌商家软件在顺手做：Yext 2026 年 9 月给小商家推出免费的 AI 助手 Corvo（[Yext](https://www.yext.com/about/news-media/yext-expands-agentic-capabilities-to-grow-ai-visibility)）；美团的“智能掌柜”已服务 130 多万家餐饮商家（[中证网转载](https://finance.eastmoney.com/a/202609093869497461.html)）；Shopify 店铺默认就能在 ChatGPT 里被找到（[Shopify](https://shopify.com/news/agentic-commerce-momentum)）。
  - 国内 GEO 已经乱：凤凰网转载的行业稿说数量最多的是“草台机构”，承诺“7 天上首页”、用 AI 批量生成内容；央视 3·15 也曝光过 GEO 投毒（见“哪些已经是红海”）。
  - 平台做不掉的是三样：跨好几家 agent 和平台去改错，和本地商家的关系，以及攒下来的“agent 在这个行业哪里会错”的记录。
- **哪个行业最合适**：按四个条件挑：顾客会先问 agent；平台抽成主要买的是曝光而不是配送；信息天天变、说错就丢单；商家分散，没有一家平台通吃。
  - **民宿和独立酒店最合适。** OTA 的抽成几乎全是买曝光：携程按等级约 10% 到 15%，有云南民宿反映从 8% 到 10% 涨到 12% 到 18%，携程 2026 年 7 月因“二选一”被罚 51.79 亿元（[腾讯新闻](https://news.qq.com/rain/a/20260728A05N0600)）；房态和价格每天都变。支付宝“阿宝”已接入携程、同程和一批景区。
  - **上门维修和家政其次。** 美国的 Thumbtack、Angi 卖的是几家共享的线索，每条 15 到 85 美元，成不成交都收（[第三方汇总](https://superdupr.com/blog/is-thumbtack-worth-it)）；agent 直接约到一个确定的时段，比线索值钱。国内这块没有查。
  - **餐饮最不合适。** 美团说技术服务费平均不到 8%，配送费平均每单近 7 元转给骑手（[DoNews](https://www.donews.com/news/detail/1/5677925.html)，2025 年 7 月），商家绕开平台也省不掉配送；平台自己的 AI 也已覆盖大部分商家。
  - 一个限制：国内的 agent 入口背后就是平台自己。千问接的是淘宝闪购、飞猪和高德，豆包的酒店和团购走抖音生活服务，费率约 12%（[东方财富](https://finance.eastmoney.com/a/202609303887982827.html)）。在国内做这件事，是帮商家在这些平台的 agent 里被看见、被答对，不是帮它们绕开平台。
- **打分**：价值高于算力 4，反馈快且难造假 4，个人能进入 4，刚过线，在误差以内。它是“替小企业落地”的一个具体做法，不是新赛道。
- **什么条件下值得做**：你能当面接触到一个行业里二三十家商家，比如一个旅游城市的民宿主，并且愿意把改错这件细活做细。止损线：平台宣布免费托管覆盖你选的行业，或 90 天内没有第二家付费商家，就停。

### 4. 外贸工厂的找买家与询盘跟进（红海）

- **做什么**：替一个产业带里的中小工厂挖海外线索，写多语种开发信和 WhatsApp，跟进回复，只把有效询盘交给工厂。
- **怎么收费**：现有厂商多按线索数或消息条数收费。光年触达用这个模式，自称销售 Agent 上线半年营收超 100 万美元（[36氪](https://www.36kr.com/p/3706633650598016)，公司自述）。按“有效询盘”付费听起来最合理，但业内报道称这条赛道很难走通按效果付费（[数智前线](https://www.woshipm.com/ai/6347601.html)）。
- **反馈信号**：回复率和询盘数几周内可见；反向指标是工厂认可的询盘比例，防止用垃圾询盘刷数。
- **证据**：需求是真的。富通天下自称服务 6 万多家外贸企业，客户询盘成交率从不到 3% 升到 8% 到 20%（[36氪](https://www.36kr.com/p/3844402952391177)，CTO 访谈）。广州今泰科技过去群发 8 万封开发信没有回音，用探迹的 Futern 3 个月，询盘约等于过去 3 年的总和（[东方财富](https://finance.eastmoney.com/a/202607083797188616.html)，厂商口径）。
- **竞争**：阿里国际站超 80% 的卖家每周用 AI，并推出对无效询盘给补偿的全自动投放（[TechNews](https://technews.tw/2026/01/09/alibaba-com-20260108/)）。OKKI、孚盟、询盘云、跨境魔方等十多家在做工具（数智前线）。渠道本身在变差：750 万封冷邮件的平均回复率只有 0.45%（[TNW](https://thenextweb.com/news/b2b-outreach-tragedy-of-the-commons)）。
- **什么条件下值得做**：你认识工厂老板，又懂一个品类。这时卖的是“替这家厂把获客做起来”的服务，不是又一个工具。

### 5. 海外中小电商的 AI 营销代运营（红海）

- **做什么**：用一条 agent 流水线替海外小店做内容、广告素材、邮件营销，人负责审稿和策略。
- **怎么收费**：按月服务费，加效果提成。
- **反馈信号**：按月续不续费；反向指标是客户店铺的转化率，不是内容条数。
- **证据**：武培文用 4 个 agent 组成流水线做外包，第一年营收 150 万元、净利率超 65%，月运营成本约 3000 元（[虎嗅](https://www.huxiu.com/article/4882081.html)）。这是个案；此人在 Meta 工作过 8 年，我判断这段海外经验是关键条件。
- **竞争**：53% 的数字营销机构把 AI 视为重大威胁，10 人以下的小机构受冲击最大，客户要求降价（[Search Engine Land](https://searchengineland.com/ai-squeezing-marketing-agencies-472189)）。
- **什么条件下值得做**：你有海外投放或电商运营的实操经验，英文沟通顺畅，手里有能拿出来看的作品。

### 6. 自己当一人卖家（红海）

- **做什么**：不卖服务，直接用 AI 做 listing、图片、视频和差评分析，自己卖货。
- **反馈信号**：订单按天出，最真实，也最能练出判断力。
- **证据**：深圳林远一人在亚马逊卖俄罗斯市场的加热手套，一个冬季卖了 7000 单（[36氪](https://www.36kr.com/p/3747947088003588)）。反例：Enrich Labs 让 AI 经营一家 Shopify 店 56 天，花钱的决定由人批准，营收约 1.02 万美元但没有赚到钱；测了 26 个品，只有 1 个值得继续投广告（[Enrich Labs](https://www.enrichlabs.ai/research/project-fsd-can-ai-run-shopify-store)）。
- **竞争**：亚马逊活跃卖家从 240 万降到约 156 万，1.6% 的卖家拿走一半交易额，只有 23% 的卖家收入和利润同时改善（[格隆汇](https://m.gelonghui.com/p/7229257)）。平台的 AI 工具人人都有，不构成优势。
- **什么条件下值得做**：你有货源或选品上的信息差，并且能承受垫货款和广告费。选品和花钱的决定 AI 还做不好，这正是“人把方向盘”的部分。

## 个人理财与投资策略

投资是最贴合“马和缰绳”的领域：AI 负责读年报、算数据，人只负责定规则和下买入决定。但它的结果反馈要几年才看得清，所以适合当作“管好自己的钱、练判断力”的方向，不适合当作对外卖的生意。

**两个参考项目都把“人的判断”写成了规则，交给 AI 去跑。**

| 项目 | 是什么 | 人定的规则（缰绳） | AI 和脚本做的事（马） |
| --- | --- | --- | --- |
| [龟龟投资框架](https://github.com/terancejiang/Turtle_investment_framework)（GitHub 362 星，2026 年 7 月仍在更新） | 用于 Claude Code 的 A 股、港股、美股基本面分析流程，附选股器 | 穿透回报率、护城河评估、四个因子，最终结论只有买入、观察、规避三档 | 下载年报 PDF、用 Tushare 拉 5 年财务数据、提取附注、做多种估值，输出报告 |
| [股息率分析 skill](https://github.com/a985987819/dividend-yield-analysis)（2026 年 11 月 v2.1） | 按 B 站 UP 主“史诗级韭菜”的方法总结的股息率选股 skill | 想要的股息率（默认 5%）、悲观系数（默认 0.8）、利润取 3 年均值、看 8 年分红和现金流 | 搜集 8 年数据、算可能的股息率、倒推目标股价、检验分红是否靠现金流支撑，输出 HTML 报告 |

股息率 skill 的核心是两条公式：可能的股息率 = 悲观系数 × 利润基准 × 股息支付率 ÷ 市值；目标股价 = 悲观系数 × 利润基准 × 股息支付率 ÷ 想要的股息率 ÷ 总股本。规则简单、能被检查，人才管得住 AI 的输出。

**按三条标准打分**

| 做法 | A | B | C | 判断 |
| --- | --- | --- | --- | --- |
| 用 AI 管自己的钱 | 5 | 2 | 5 | 一次分析几美元算力，对应的是整笔仓位；但收益要几年才看清，运气和能力混在一起 |
| 做投研工具卖给别人 | 4 | 4 | 3 | 数字对不对能回财报核对；数据授权贵，已有 Fiscal.ai 这类对手 |
| 对外荐股或代客操作 | 4 | 2 | 1 | 在国内需要证券投资咨询业务资格；AI 荐股是监管 2026 年的重点打击对象 |

关于第三行：青岛证监局 2026 年 11 月的警示案例里，有网红用 AI 生成荐股内容并收群费、卖量化课，被认定为无资质非法荐股；还有公司卖“炒股机器人”被追究刑责，涉案金额超过 3000 万元（[青岛证监局](https://www.csrc.gov.cn/qingdao/c105644/c7672297/content.shtml)）。所以这个方向的红线很清楚：只做自己的投资，或只卖不给出买卖建议的分析工具。

**怎么解决“反馈太慢”**：把一个慢信号拆成几个快信号。

- **数据对不对**（当天）：AI 报告里的每个数字都能回到年报核对，抽查 5 个就知道 AI 的输出靠不靠谱。
- **判断准不准**（每个季度）：每次分析都写下“我预期下季度什么会发生”，季报出来后对照打分，打分方法见“从验证出发找切入点”。这是对“人的判断”本身的反馈。
- **规则稳不稳**（几个月）：先用模拟仓位跑同一套规则，看回撤（反向指标）是否在你能承受的范围内，再动真钱。
- **收益**（几年）：最后才看，而且要和指数比，不和自己比。

**和“掌握生产资料”的关系**：投资收益和本金成正比，10 万元本金每年 10% 只有 1 万元，单靠它很难跨越阶级。它更合适的位置是：主业（上面那些按结果收费的生意）赚现金流，投资框架负责让这些钱复利增长；同时，投资框架是练“只学判断的东西”最便宜的地方，规则写清楚、AI 去执行、季报来验证，这套方法可以直接用到其他领域。

## 从验证出发找切入点

按“结果好不好验证”来找，最像个人理财的不是另一个行业，而是预测本身：把判断写成带概率和期限的预测，由第三方结算打分。投资收益反而是很差的反馈，半年的输赢接近抛硬币。能直接换成钱的好验证点集中在账单和官方裁定上，但往往一年只能验证一次，或者替别人办要执照。

**好验证的四个条件**

1. **由第三方或机器来判定结果，提交量再大也判得过来。** curl 在 2026 年 1 月取消了漏洞赏金：要人来判的报告被 AI 稿件淹没，真漏洞的比例从 15% 以上跌到 5% 以下。同一个项目的代码合并请求有约 200 个自动检查把关，没有出问题（[curl 负责人](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)）。
2. **出结果要快，次数要多。** Metaculus 的预测比赛一季约 3 个月，结算 326 道题（[夏季赛结果](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)）。美国股票基金半年里有 48% 跑输指数，20 年里 95% 跑输（[SPIVA](https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf)），半年的输赢说明不了本事。
3. **只看对未来的预测，不看回测。** 让模型“假装不知道结果”做回测，得分偏差达 52%；在回测里调好的提示词，实盘每题得 2.76 分，没调的得 4.71 分（[Metaculus 综述](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)）。
4. **评分规则要防作弊。** 在能自动打分的任务上 AI 进步最快，前沿模型能完成的任务时长约 1.65 个月翻一倍，最长约 27 小时；但钻评分规则漏洞的也多是最强的那批模型（[METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)，2026 年 11 月）。

**十个切入点，按验证的质量排**

| 切入点 | 用什么验证、谁来判 | 多久出一次结果 | 先用在自己身上 | 2026 年的证据 | 判断 |
| --- | --- | --- | --- | --- | --- |
| 做预测机器人，参加公开比赛 | 每道题按事先写好的规则结算，Metaculus 判分，10 名职业预测者作对照 | 一季约 3 个月，326 道题 | 可以，不需要客户 | 夏季赛冠军是 2025 年秋才入门的个人，在官方模板上改，每题成本 3 到 5 美元；前 10 个机器人组队与职业预测者统计上打平（[夏季赛结果](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)） | 练 AI、也练自己判断最干净的地方。奖金池一季 5 万美元，由 201 个外部机器人分，不是收入来源 |
| 带自动测试的代码任务 | 测试和自动检查，机器判 | 几分钟到几小时 | 可以，从自己的项目开始 | 能自动验证的任务上，AI 能完成的任务时长约 1.65 个月翻一倍（[METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)） | AI 最强的地方，也最挤。个人的机会是给一个还没有验证器的流程造出验证器。开源悬赏的成交量没有查到 |
| 个人投资，用收益验证 | 账户收益对比指数，市场给出 | 按年算 | 可以 | 20 年里 95% 的美国股票基金跑输指数，20 年后还存活的只有 38%（[SPIVA](https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf)） | 收益只能当最终结果来看，日常要换一个指标，见表下 |
| 预测市场 | 合约到期的结算价，交易所给出 | 几天到几个月 | 要用真钱 | 2026 年 7 月 Kalshi 与 Polymarket 合计成交 506 亿美元（[The Block](https://www.theblock.co/news/web3/2026-08-03-kalshi-polymarket-volume-july-410382)）。多篇报道的标题说七成以上账户亏损、赢家像机器人，正文没有读到 | 结算最客观，但对手是机器人。价格可以当免费的对照基线。中国大陆个人参与的法律地位没有查到来源 |
| 房产税评估申诉（美国） | 新的评估值，县评估机构裁定 | 一年一次 | 自己有房才行 | Ownwell 抽节税额的 25% 到 35%，不成功不收费，2026 年 2 月融资 5000 万美元，自称客户超过 50 万（[Crunchbase News](https://news.crunchbase.com/venture/ownwell-raise-lower-homeowner-property-tax/)）；休斯敦所在的哈里斯县处理了 56 万多件申诉（[HCAD](https://hcad.org/assets/uploads/pdf/resources/2025/HCAD-Fact-Sheet-10-9-2025.pdf)） | 结果最明确，钱也现成。但每处房产一年只能申诉一次，已有融资公司；替别人代理在得州有执照制度，细则没有核实 |
| 航班延误赔偿（欧盟航线） | 法定固定金额 250、400 或 600 欧元，航空公司或法院给出 | 几周到几个月 | 自己遇到延误才行 | AirHelp 抽 35%，要打官司再加 15%（[AirHelp](https://www.airhelp.com/en-int/our-fees)）；2026 年 6 月的修订协议要求航空公司 96 小时内主动告知旅客权利（[欧盟委员会](https://transport.ec.europa.eu/news-events/news/commission-welcomes-landmark-agreement-revised-air-passenger-rights-2026-06-15_en)） | 规则固定，适合让 AI 判断够不够条件。已被大公司占住，新规还让旅客更容易自己办 |
| 医疗账单争议（美国） | 改过的账单，医院或保险公司给出 | 几周 | 自己有账单才行 | 一笔 22604 美元的账单在家属用 Claude 整理论据后被全额免除；另两例 ChatGPT 帮助不大，Claude 还把只管保险公司的法条用到了医院头上（[纽约时报，转载](https://www.thestar.com.my/tech/tech-news/2026/04/09/patients-are-using-chatbots-to-fight-medical-bills-with-mixed-results)） | 个案有效，但人要懂规则才能发现 AI 引错了法条。代办公司的抽成没有查到 |
| 漏洞赏金 | 能复现的漏洞证明，但要项目方的人来判 | 几天到几周 | 不行，要有授权的目标 | curl 取消赏金；HackerOne 到 2025 年 6 月的一年发了 8100 万美元，前 10 个项目占约 27%（厂商年报，经[安全媒体](https://cybersecuritynews.com/hackerone-bug-bounty-paid/)转述） | 人工把关被 AI 稿件淹没，不适合作起点。多家平台削减奖励的报道只看到标题 |
| 家庭用电调度 | 电表读数和电费账单，电力公司给出 | 一天到一个月 | 可以，要有智能电表和能调的负载 | 节省金额没有读到已核实的数字 | 结构上最像个人理财，和自己搭 agent 系统也接得上。证据不足，列为待查 |
| 让 AI 代为比价购物 | 成交价，商家给出 | 一次购买 | 可以 | Amazon 封锁外部 agent；完全通过 agent 完成过购买的 AI 用户只有 8%（L.E.K. 调查 2650 人，经[厂商博客](https://sanbi.ai/blog/agentic-commerce-tracker-ai-checkout)转述） | 平台不放行，不建议 |

前面各节的候选没有重复列入。其中最容易验证的是按追回金额收费的压车费追讨、关税退款整理和运费发票对账，结果都落在一张单据上。云账单按节省分成、消费账单谈判也属于这一类，但没有读到可核实的数字。

从这十项看，由官方机构判定的事结果最明确，但替别人办往往要执照，或被明令限制：中国自 2026 年 4 月 15 日起禁止滥用投诉举报牟利（[新华网](https://www.news.cn/20260110/485c0c477e734f2180912329c1e32efe/c.html)）。由商业平台判定的事没有执照门槛，但平台随时可以收紧规则。

**给投资换一个日常指标**

收益要按年才看得清，所以日常的验证换成预测得分：

- **内容**：每次分析落成几条带概率和截止日期的判断，比如“下季度营收同比增长超过 10%，把握 70%”。
- **方法**：写下就不改，到期按公开数据结算。同一套流程再放进 Metaculus 的机器人比赛，拿第三方的分数。
- **指标**：Brier 分数，即预测概率与实际结果之差的平方的平均值，越低越好，全猜 50% 得 0.25。对照两个基线：永远报 50%，和照抄市场价格或一致预期。
- **次数**：按比赛公布的置信区间推算，每题领先 5 分的优势约要 140 道题才能确认。一季比赛就够，只靠自己持仓的几只股票要很多年。
- **已知有用的做法**：多查几个来源（与得分的相关系数 0.42）、先算基准率（0.38），事后校准能把 Brier 分数再降 0.016（[Metaculus 综述](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)）。

## Agent OS、个人智能家居与数据自管

门槛确实不高，但正因为门槛不高、又有大厂免费送，卖软件本身很难赚钱。这个方向最大的价值是先当你自己的“高达”；要赚钱，就去卖搭建、托管和安全这些服务。

**门槛低的证据**：开源的个人 agent 网关 OpenClaw 把 WhatsApp、Telegram、iMessage 等聊天软件接到你选的模型上，自己部署就能用，2026 年 6 月 GitHub 约 37.8 万星（[整理页](https://rywalker.com/research/openclaw)）。开源智能家居系统 Home Assistant 在全球有超过 200 万个活跃安装，同比增长 28%（[Open Home Foundation 年报](https://www.openhomefoundation.org/assets/documents/annual-report-2025-11-jun-2026.pdf)）。

**难赚钱的证据**：

- **最成功的开源项目也赚得不多。** OpenClaw 没有任何付费版，用户只付模型费；Home Assistant 背后的基金会 2025 年收入 884 万瑞士法郎，主要来自合作方卖硬件的利润，养着 52 名员工。
- **大厂在免费送。** 按 2025 年 10 月的定价，Alexa+ 对 Prime 会员免费，否则每月 19.99 美元；Google 计划把约 8 亿台现有设备升级到 Gemini（[eMarketer](https://www.emarketer.com/content/amazon-google-square-off-with-ai-driven-smart-home-strategies)）。国内小米的系统级 Agent 把第三方服务都包进自己的入口，华为做从芯片到系统的全栈（[36氪](https://www.36kr.com/p/3736951431787265)）。手机和家居的入口，正如你笔记里写的，在硬件厂商手里。
- **模型厂商可以随时改规则。** 2026 年 4 月曾有厂商短暂封禁用订阅账号驱动这类 agent，约三周后才恢复。

**留给个人的空间**：门槛对开发者低，对普通人并不低。OpenClaw 的技能市场里曾发现 341 个恶意技能，占当时的约 12%；网上有 3 万多个实例直接暴露，很多没有身份验证。普通人想要“数据自己管”，但配不好、也管不了安全，这就是可以收费的地方。已经有第三方在做一键安装和托管的生意。

| 做法 | A | B | C | 判断 |
| --- | --- | --- | --- | --- |
| 自己搭一套当自己的“高达” | 5 | 4 | 5 | 不直接赚钱，但它就是你做其他生意的杠杆，也是学会 token 怎么用最快的路 |
| 帮家庭或小办公室搭建私有 AI 和家居，收安装费加月费 | 4 | 4 | 4 | 类似上门装宽带的生意，客户是注重隐私但不懂技术的人；规模受人力限制 |
| 做安全加固版、托管版或可信技能 | 4 | 4 | 3 | 有真实痛点；但需要安全能力，也怕上游项目自己补上 |
| 做一个通用的个人 Agent OS 产品去卖 | 3 | 3 | 2 | 和免费开源及大厂系统正面竞争，你的判断“不一定能赚钱”是对的 |

所以这个方向和前面的候选不是二选一：先给自己搭一套跑定时任务、管自己数据的 agent，再用它去做替客户落地流程、财报分析这类能收钱的活。

## 跨平台用户画像与广告投放

广告确实是按结果收费最成熟的行业，但卖结果的是平台自己。“跨平台搜集个人画像”这一步在中国违法，在欧盟已有小公司被罚，换成 AI 去采集也一样。留给个人的合法做法是帮商家用好自己的客户数据和平台工具，这是一门利润很薄的红海服务生意。

**哪些做法能做**

| 做法 | 结论 | 依据 |
| --- | --- | --- |
| 抓取各平台上的个人资料，把同一个人的多个账号关联成画像，再卖给广告主或用于投放 | 不可做 | 向他人提供个人信息要取得本人的单独同意（[个人信息保护法](https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm)第 23 条）。非法获取或提供普通个人信息 5000 条，或违法所得 5000 元，即可入罪（[法释〔2017〕10 号](https://www.court.gov.cn/fabu/xiangqing/43942.html)）。绕过技术措施获取平台数据可罚 10 万到 500 万元（[反不正当竞争法](https://www.news.cn/legal/20250627/4b6ec78bc9be4ea9a2968a9d34abd724/c.html)第 13、29 条） |
| 买现成的人群包或画像数据来投放 | 不可做 | 为经营而非法购买个人信息、获利 5 万元以上，买方同样入罪（法释〔2017〕10 号第 6 条） |
| 用商家自己的客户数据，经用户同意后通过平台的人群工具投放 | 可做 | 同意是合法基础（个人信息保护法第 13、14 条）；用自动化方式做营销要给用户拒绝的选项（第 24 条）。Meta 的客户名单条款要求上传方声明对数据有权利、许可和合法依据，并剔除已选择退出的人（[从业者解读](https://www.jonloomer.com/qvt/custom-audience-terms-for-customer-lists/)；Meta 的条款页拒绝抓取，没有读到原文） |
| 对公开内容做不识别个人的聚合分析，比如话题热度、评论倾向 | 可做，但数据要来自平台的官方工具或授权，不能自己抓 | 匿名化要做到无法识别特定个人且不能复原（个人信息保护法第 73 条）；自动采集到未经同意的个人信息必须删除或匿名化（[网络数据安全管理条例](https://www.gov.cn/zhengce/content/202409/content_6977766.htm)第 24 条）。平台条款更严：小红书用户协议规定，未经书面许可不得复制、读取、统计平台的内容和数据，也不得商业使用（[2025 年 12 月版，转载页](https://www.elawcn.com/agreement/2026/0301/1751.html)） |
| 用大模型生成“合成人群”代替调研 | 合法，但不准 | 与真实调查对照，合成样本平均相差约 12 个百分点（[Pew](https://www.pewresearch.org/data-labs/2026/09/30/how-well-synthetic-samples-replicate-public-opinion.md)） |
| 在美国买卖消费者数据 | 有登记和删除义务 | 加州要求数据经纪人每年登记，2026 年费用 6000 美元；自 2026 年 8 月 1 日起至少每 45 天处理一次删除请求，逾期每条每天罚 200 美元（[CalPrivacy](https://privacy.ca.gov/drop-for-data-brokers/)） |
| 在美国抓取平台上不登录就能看到的公开资料 | 有争议，不等于可做 | Meta 诉 Bright Data（2024 年 1 月）：法院认定未登录抓取公开数据不违反 Meta 的条款，这只是合同法上的结论，不涉及隐私法（[TechCrunch](https://techcrunch.com/2024/01/24/court-rules-in-favor-of-a-web-scraper-bright-data-which-meta-had-used-and-then-sued)）。hiQ 诉 LinkedIn（2022 年 12 月）：hiQ 认赔 50 万美元，被永久禁止抓取，并须删除全部数据（[Proskauer](https://newmedialaw.proskauer.com/2022/12/08/hiq-and-linkedin-reach-proposed-settlement-in-landmark-scraping-case/)） |
| 在美国和欧盟按画像做定向投放 | 可做，限制在收紧 | 美国 24 个州有综合性隐私法，一般给消费者退出定向广告和数据出售的权利（[Byte Back](https://www.bytebacklaw.com/2026/06/u-s-state-privacy-law-landscape-expands-to-24-states-what-the-latest-legislative-wave-means-for-businesses/)，2026 年 6 月；[FPF](https://fpf.org/blog/fpf-releases-third-annual-report-on-the-state-comprehensive-privacy-law-landscape/) 12 月的口径是 23 个州），其中 12 个州要求识别浏览器发出的统一退出信号（[厂商汇总](https://cookie-script.com/privacy-laws/universal-opt-out-mechanisms-in-us-privacy-laws-gpc-requirements-by-state)）。欧盟《数字服务法》禁止平台向未成年人投放定向广告，也禁止用种族、政治观点、性取向等特殊类别数据做画像投放（[欧盟委员会](https://digital-strategy.ec.europa.eu/en/policies/dsa-impact-platforms)） |

执法是真的。抓取短视频平台的视频和用户昵称、头像、评论的公司被判赔 500 万元（[最高法指导性案例 262 号](https://www.court.gov.cn/zixun/xiangqing/474451.html)）；法国一家抓取 LinkedIn 联系方式的小公司 KASPR 被罚 24 万欧元（[CNIL](https://www.cnil.fr/en/data-scraping-kaspr-fined-eu240000)）；美国 FTC 在 2025 年 1 月禁止数据经纪商 Mobilewalla 从广告竞价交易所收集消费者数据另作他用（[FTC](https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-finalizes-order-banning-mobilewalla-selling-sensitive-location-data)）。2026 年 4 月的个人信息保护专项行动把互联网广告里的“用户画像”列为治理对象（[新华网](https://www.news.cn/politics/20260402/1ee4b2aa0fe64af99a916701e215c59f/c.html)）。

条例管的是“使用自动化工具”的人，用 AI agent 去采集，责任仍在部署它的人；这是对条文的理解，不是判例。平台条款只读到小红书的用户协议和 Meta 客户名单条款的解读，抖音、微信、LinkedIn 的条款原文没有核对；美国各州的规定来自律所和行业机构的汇总，没有逐州读法条；欧盟只核对了《数字服务法》的两条广告禁令。这一节不是法律意见。

**市场现状**

- **广告的盘子很大。** 美国互联网广告 2025 年 2946 亿美元，增长 13.9%（[IAB](https://www.iab.com/news/digital-ad-revenue-climbs-to-nearly-300b-as-iab-celebrates-30-year-anniversary/)）；中国互联网广告 2025 年 7257 亿元（[中关村互动营销实验室](https://www.cnfin.com/cy-lb/detail/20260109/4362983_1.html)）。
- **画像这一层很小，而且在被收编。** 最大的独立公司 LiveRamp 年收入 8.13 亿美元，2026 年 5 月同意被广告集团 Publicis 以 25 亿美元收购（[SEC 文件](https://www.sec.gov/Archives/edgar/data/0000733269/000110465926062908/tm2614904d1_ex99-1.htm)）。
- **选人群已经被平台自动化。** Meta 称自动投放产品 Advantage+ 的年化收入达 750 亿美元（[MediaPost](https://www.mediapost.com/publications/article/416925/meta-boosts-advertising-in-q2.html)）；Google 购物广告里自动化产品 PMax 占 67% 的花费（[Tinuiti](https://tinuiti.com/?p=25835) 客户样本）；抖音千川 2025 年全面转为全域推广，商家只设预算和回报目标（[服务商稿件](https://www.digitaling.com/articles/1460556.html)）。
- **卖结果的是平台。** 按转化出价本来就是平台的产品，ChatGPT 广告 2026 年 5 月也开通了按行动付费（[Digiday](https://digiday.com/marketing/openai-turns-on-cost-per-action-ads-inside-chatgpt/)）。
- **中间层利润极薄。** 引力传媒 2025 年营收 82.83 亿元，净利率约 0.2%；巨量引擎自 2027 年 1 月 1 日起取消代理商返点（[行业自媒体](https://www.woshipm.com/share/6488013.html)，未见官方原文）。
- **个人的案例很少。** 受众研究工具 SparkToro 3 个人做到 ARR 超 150 万美元（2022 年，[创始人自述](https://starterstory.com/stories/sparktoro)），但创始人自带行业受众。外呼获客的小代理 Lead Cookie 试过按预约付费，后来退回月费（[创始人自述](https://www.indiehackers.com/post/bM37byEBik19W3n0fDAa)）。没有找到个人靠拼画像、按结果收费且收入可核实的案例。

**按三条标准打分**

| 做法 | A | B | C | 判断 |
| --- | --- | --- | --- | --- |
| 抓取并关联跨平台个人画像，卖给广告主 | 4 | 4 | 1 | 违法，不能做 |
| 替中小商家代投：整理自有客户数据，用平台工具投放 | 4 | 4 | 3 | 合法；红海。平台自动选人群，代理利润极薄，按效果收费卡在归因上 |
| 受众洞察工具或报告：对公开内容做聚合分析 | 3 | 3 | 3 | 合法；正在变红。SparkToro 每月 50 美元起（[第三方价格页](https://www.trustradius.com/products/sparktoro/pricing)），数据来源受平台限制 |
| 投放诊断与增量实验：告诉商家哪些广告费白花了 | 4 | 3 | 2 | 价值在这里，但客户是大广告主。640 次实验里 58% 的对比中人工搭建的计划回报更高，样本品牌月均投放超 100 万美元（[Haus](https://www.haus.io/blog/the-meta-report-lessons-from-640-haus-incrementality-experiments)） |

“卖结果”的直觉对了一半：广告是按结果收费最成熟的地方，但结果已经由平台直接卖给广告主，跨平台画像这条路被法律堵死。想做广告相关的生意，入口和其他方向一样：先有一个信任你的商家，替他把投放和自有数据用好。

## 假设检验：实体行业里不需要硬件的环节

假设成立，而且正在被有融资的创业公司大规模验证；个人要赢，必须比它们做得更窄、更靠近自己能触达的客户。

**支持的证据**：这些公司都不碰设备，只接管单据和沟通，并且大多按单或按结果收费。

| 公司 | 环节 | 收费模式 | 关键数字 |
| --- | --- | --- | --- |
| [Freight Hero](https://freightwaves.com/news/freight-hero-broker-back-office) | 货运经纪从运价确认到签收的跟单 | 每单固定费 | 2026 年 7 月种子轮 500 万美元；客户营收同比增 82.4%，运营人员基本没加 |
| [Forgepoint](https://techfundingnews.com/forgepoint-raises-9-8m-from-primary-and-a16z-speedrun-to-put-ai-on-the-factory-quote-desk/) | 机加工厂 RFQ 报价 | 软件 | 种子轮 980 万美元，自称上线 6 个月 ARR 到七位数 |
| [Uptool](https://pulse2.com/uptool-6-million-seed-funding-closed-for-helping-u-s-shops-quote-10x-faster) | 机加工厂报价 | 无前期费用 | 客户报价时间缩短到原来的 1/10 |
| [groundcontrol](https://www.ycombinator.com/launches/NWA-groundcontrol-vertical-ai-for-highly-regulated-manufacturing) | 首件检验报告 | 软件 | 70 多家工厂每月生成近 1000 份报告，原来一份约 8 小时 |
| [Wove](https://www.freightwaves.com/?p=577477) | 报关单证录入 | 软件 | 融资不到 50 万美元，ARR 增长 7 倍 |
| [Bobyard](https://builtin.com/articles/bobyard-raises-35m-to-advance-ai-powered-construction-takeoffs-20251211) | 分包商工程量计算 | 软件 | A 轮 3500 万美元，可自动化最多 70% 的工作 |

大盘也支持这个方向。Sequoia 估算，美国外包出去的会计审计和医疗收入周期各有 500 到 800 亿美元的劳动支出，理赔也是这个量级但没有说明地域；这些数字都没有给出处。它建议先做"本来就外包、需要判断力"的活并卖结果（[Sequoia](https://sequoiacap.com/article/services-the-new-software)）；a16z 估计全球 BPO 在 2024 年超过 3000 亿美元（[a16z](https://a16z.com/unbundling-the-bpo-how-ai-will-disrupt-outsourced-work/)）。

**需要修正的地方**：

- **赛道已经有人在跑。** 上面每一个环节都有拿了几百万到几千万美元的公司。货运跟单一个环节就有估值 12 亿美元的 [HappyRobot](https://www.freightwaves.com/news/happyrobot-series-c-freighttech-unicorn) 和累计融资 2.1 亿美元的 [Augment](https://freightwaves.com/news/augment-raises-100-million-to-expand-ai-agents-across-freight-and-distribution)。YC 投过的建筑和房产类公司到 2026 年 7 月有 126 家，2026 年这一批里拿到融资的几乎都在做后台流程（[MarketScale](https://www.marketscale.com/industries/engineering-and-construction/ycs-summer-2026-cohort-floods-construction-and-proptech-with-ai-back-office-tools.md)）。个人要去它们看不上的地方：更小的客户、更窄的品类、一个地区。
- **证据大多来自美国。** 美国人工贵，省人力的账最好算；中国小企业人工便宜，同样的产品要卖“多打一个单子”而不是“省一个人”。所以在国内要优先看能直接带来收入或回款的环节。
- **门槛不在技术，在行业知识和分发。** 一个标价每月 149 美元的 AI 接电话产品，历史总收入只有 99 美元（[TrustMRR](https://trustmrr.com/startup/ringchef-ai)）；2500 多个一人公司样本里只有约 20% 跑通了商业闭环，常见败因之一是不知道卖给谁（[钛媒体](https://www.tmtpost.com/8002011.html)）。
- **要避开的重硬件方向**：自动驾驶卡车、仓储机器人、视觉质检、预测性维护的硬件、农机和储能。都要资本和现场部署，验证周期以季度计。

## 三条标准没有量到的事

三条标准量的是一件事有没有价值，没有量你能不能把钱收到手。按投资尽调和经营的习惯再筛一遍，有八件事会改变前面的判断，按影响从大到小排。

| 没有量到的事 | 现有打分怎么处理 | 证据 | 对判断的影响 |
| --- | --- | --- | --- |
| 钱收不收得到 | 标准 A 比的是 AI 成本和人工成本，那是客户省下的钱。29 个候选里 24 个 A 达到 4 分，几乎不筛选 | 有竞争时差价归客户：客服 AI 按解决次数收费，HubSpot 把单价从 1 美元降到 0.5 美元（[TechTarget](https://www.techtarget.com/enterprise-software/feature/Outcome-based-AI-pricing-hits-a-measurement-problem?amp=1)，2026 年 8 月）。压车费追讨抽追回金额的 4%，替客户追回 2.5 万美元，抽成才 1000 美元 | 每个方向先算单个客户的账：客单价、交付工时、一个人带得动几个客户。两个“尚有空位”可能是不值得做，不是没人看见 |
| 买家够不够得着 | 标准 C 把“做得出”和“卖得掉”算在一起。13 个美国候选按人在国内打分，仍有 7 个 C 达到 4 分 | 供给在涌入：2026 年二季度经 Stripe Atlas 注册的公司里 63% 是单人创办；单人公司头六个月收入的中位数 2025 年同比降 23%，前 10% 涨 19%（[Stripe](https://stripe.com/blog/top-solo-founder-traits)）。5079 个收入经 Stripe 核实的项目，月收入中位数 169 美元（[Indie Hackers](https://www.indiehackers.com/post/i-analyzed-5-079-stripe-verified-startups-f0f6bd053f)，个人统计） | C 只能理解为“做得出”。另加一问：现在叫得出名字的买家有几个。按默认背景，13 个美国候选这一项都是零 |
| 和受雇比划不划算 | 候选之间互相比，没有和“不单干”比 | 要求 AI 技能的岗位，工资溢价 62%，岗位数增长 69%，全部岗位只增 9%（[PwC](https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html)，10 亿条招聘广告，2026 年 6 月）。美国 2013 年新设的企业机构，5 年后还在的占 50.6%，10 年后占 34.7%（[BLS](https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm)） | 行业经验和客户关系都没有的人，更稳的第一步是进一个有客户的地方领工资学行业，或给手里有客户的人当技术合伙人 |
| 结论经不经得起误差 | 过线要求三项都到 4 分，打分误差约 1 分 | 9 个过线的候选各有一项正好 4 分，另有 11 个只差一项 1 分，29 个里有 20 个离过线只差 1 分。三个“尚有空位”正是证据最少的三个 | 分数只用来排除，不用来挑选。“尚有空位”的意思是“没有查到对手”，不是“没有对手” |
| 门槛守不守得住 | 把门槛直接当成护城河 | 下功夫就能跨过的门槛，别人也能跨。在自由职业平台 Upwork 上，ChatGPT 出现后文字类接单者的月收入降了约 5%，过往评价越好的人降得越多（[Brookings](https://www.brookings.edu/articles/is-generative-ai-a-job-killer-evidence-from-the-freelance-market)） | 护城河要有排他性：独家的数据授权、牌照、客户换人的成本。用公开数据整理的垂直检索要往下调；代账、报关的牌照可以当成要去拿的资产 |
| 按结果收费行不行 | 当成通用规则 | 约 200 家给 AI 单独计价的 B2B 软件公司里，按结果计价的约 10%。结果要看得见、归得清、写得进合同，多数流程至少缺一条（[Bain](https://www.bain.com/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/)，2026 年 8 月）。客服里“解决”没有统一定义，有分析师指出 Zendesk 把 72 小时没有回复算作解决（TechTarget，同上） | 首单收固定价并预收一部分。结果落在单据上（追回的金额、对平的账）才谈分成 |
| 真实成本是什么 | 成本只算了 token | AI 省下的时间约 37% 又花在返工和核对上（Workday 报告，经 [Accounting Today](https://www.accountingtoday.com/news/37-of-ai-time-savings-eroded-by-need-to-review-and-revise-outputs) 转述，样本量未披露） | 成本按你的核对工时和出错后的责任算。定价参照客户现在的解决办法，不参照 AI 成本 |
| 对手是谁 | 按融资额判断红海 | 有融资的公司多卖给大客户，Stuut、HappyRobot、Basis 都是（见“各候选的市场规模与现状”）。Attentive.ai 有 1100 多家客户，美国专业分包商有 59.9 万家，不到 0.2% | 替小客户落地时，对手是本地代运营和“老板懒得换”。红海里还有一种进法：做现成工具的本地实施方。小客户一头空着，也可能是因为获客贵、客单低：Botkeeper 做了 11 年后关门 |

**另有四件事没有数字可列，但做决定时要算进去。**

- **模型是租来的。** 模型的价格、条款和封号都由厂商决定，2026 年 4 月的封禁见“Agent OS”一节。替海外客户做事，还要解决收款、合同和出错后的赔偿。
- **服务卖的是时间。** 亲自交付的生意人一停收入就停，不算生产资料。每一单至少要留下一样东西：客户关系、数据使用权、可复用的流程，或者能公开的案例。
- **全篇是二手资料。** 没有一次客户访谈或报价；候选多来自融资新闻，29 个里 13 个在美国、5 个在中国。排序要等和真实买家谈过才算数。
- **你已有的东西没有算进去。** 打分默认你没有行业关系，但你的博客有 60 多篇笔记，多数写 agent 工程。这是拿得出来的作品，也是一条现成的渠道；离你最近的买家可能是正在上 agent 的技术团队，值得和 29 个候选放在一起比。

## 和 a16z 报告的对照

a16z 2024 年底以来的七份 AI 报告大体支持本报告的结论，冲击有一处：风投支持的垂直 AI 公司正在往小企业那头走，“小客户那头空着”有时限。a16z 的样本是大企业和拿了风投的公司，问的是什么能长成大公司，和个人要问的正好相反，所以它几乎不谈小企业和个人。

| 报告（时间、样本） | 关键数字 | 对本报告 | 对应的结论 |
| --- | --- | --- | --- |
| [消费级生成式 AI 百强榜第 7 版](https://a16z.com/100-gen-ai-apps-7/)（2026 年 10 月；网页、移动端流量和美国消费者付费数据） | 只有 11 个新上榜产品，是历届最少。ChatGPT 的美国付费用户是 Claude 或 Gemini 的 3 倍。美国符合条件的消费者里 4.5% 为这三家之一付费；付费的人里只有 13% 还为第二个产品付费。收入几乎全部来自订阅和按用量计费 | 支持 | 通用消费类是大厂的地盘；按结果收费在消费端还没有起来 |
| [企业在哪里真正用上了 AI](https://a16z.com/where-enterprises-are-actually-adopting-ai/)（2026 年 4 月；领先 AI 创业公司的客户数据，只看《财富》500 强和全球 2000 强） | 29% 的《财富》500 强已是这些公司的付费客户。编码的采用量比其他用途高出近一个数量级，其次是客服和检索 | 支持 | 带自动测试的代码任务是 AI 最强、也最挤的地方 |
| [企业 AI 军备竞赛](https://a16z.com/leaders-gainers-and-unexpected-winners-in-the-enterprise-ai-arms-race/)（2026 年 1 月；100 位全球 2000 强企业的 CIO 等高管，非随机样本） | 企业平均大模型支出两年里从约 450 万美元涨到约 700 万美元。65% 在现有供应商有同类功能时选现有供应商 | 支持 | 平台内的单点工具别做 |
| [现有巨头来了](https://a16z.com/the-incumbents-are-coming/)（2026 年 9 月；观点文章） | 巨头的 AI 被限制在自己的记录系统里。创业公司要把整件工作从头做到尾，并把专家的修正和最终结果攒成学习数据 | 支持 | 门槛要有排他性。补一条：你每次修正 AI 输出的记录，本身就是该留下的资产 |
| [AI 应用支出报告](https://a16z.com/the-ai-application-spending-report-where-startup-dollars-really-go/)（2025 年 10 月；银行 Mercury 的 20 多万客户 2025 年 6 到 8 月的付款） | 前 50 名里横向工具占 60%。17 家垂直公司里只有 5 家像“AI 员工”那样把整个流程做完。近 70% 不需要企业合同，个人就能买 | 部分冲击 | 小公司可以自己买工具来干，不一定花钱请人落地。卖服务的对手还包括客户自己 |
| [垂直 SaaS：AI 打开新市场](https://a16z.com/vsaas-vertical-saas-ai-opens-new-markets/)（2024 年 12 月；观点文章，用 2022 年行业数据） | AI 让垂直软件按人工预算收费，每个客户的收入最多可提高 10 倍。洗衣店、整脊诊所、宠物医院这类过去“太小”的行业变得值得做 | 冲击 | “小客户那头空着”是风投正在去填的空。个人要赶在前面，或者给这些公司当本地实施方 |
| a16z Growth 团队 2026 年秋季的《State of Markets》（经[人人都是产品经理](https://www.woshipm.com/ai/6473404.html)转述，没有读到原文） | 2026 年上半年美国风险投资金额的 86% 投给了 AI 公司。标普 500 里 69% 有正式运行的 AI 项目，约 30% 能量化效果，约 2% 持续跟踪明确指标 | 支持 | 先定验证：连大公司都很少把效果量清楚，能把结果量清楚的人有价值 |

a16z 在 2025 年 12 月的年度展望里预测，AI 应用会从看使用时长转向按结果衡量和收费（[Big Ideas 2026](https://a16z.com/newsletter/big-ideas-2026-part-1/)）。到 2026 年秋天，它自己的消费榜仍显示收入几乎全部来自订阅和用量计费，企业软件里按结果计价的也只有约 10%（见“三条标准没有量到的事”）。所以“首单收固定价”这条规则不变。

对个人最有用的是第 4 和第 6 份。前者说明护城河可以从自己的修正记录里长出来；后者说明替小企业落地的空当正在被有融资的垂直公司盯上，要么赶在它们前面把客户关系拿住，要么反过来替它们做落地。

## 给商家做 agent 连接层

通用的 agent 连接层个人做不了：这一层已经被入口方和支付网络占住，协议开源、商家接入免费。“帮商家数字化是一小块肉、不长久”这个判断是对的。能做的是更窄的一块：替一个行业的商家持续运营它们在 agent 里的可见度和答对率，按月收费，用 agent 带来的询价和订单证明效果。接入本身各家开店工具已经顺手送了，接入之后的运营还没有人包下来；它属于前面说的“替小企业落地”，不是一条新赛道，详见“离个人最近的六个方向”第 3 项。

### 银行有接口，为什么还需要 PayPal

银行接口只管把钱从一个账户转到另一个账户。PayPal 做的是另外四件事，每一件单家银行都做不到：

1. **一次接入，碰到另一边的全部。** 商家接一家银行，只连上那家银行的客户；接 PayPal 一次，就能收 4.4 亿个活跃账户的钱，买家也不用在每家网店重输卡号。用户越多商家越愿意接，商家越多用户越愿意开户，这是双边网络。
2. **陌生人之间的担保。** 买家不敢在没听过的小网店付钱。PayPal 承诺货不到或货不对时先退款，再去找卖家；银行转账不管货到没到。
3. **统一的结账。** 跨银行、跨币种、跨国家都是同一个按钮，商家不用分别对接。
4. **看得见全网的风控。** 一家银行只看到自己客户的交易，PayPal 看到买卖两边，认得出换着银行作案的骗子。

钱落在同时握住两边、又替双方扛纠纷的那一方，而不是写接口的人。2026 年三季度 PayPal 处理了 4871 亿美元支付，交易利润 39.5 亿美元，约为支付额的 0.8%（[PayPal 三季度财报](https://newsroom.paypal-corp.com/2026-10-27-PayPal-Reports-Third-Quarter-2026-Results)）。支付宝起家靠的也是同一件事：它在 2026 年 5 月发布 AI 支付产品时，用的口号仍是二十年前担保交易的“你敢付，我敢赔”（[腾讯新闻](https://news.qq.com/rain/a/20260526A0AEL400)）。

### 类比在哪成立，在哪不成立

成立的一半：每家商家都会有自己的接口，AI 让做接口变得很便宜；agent 不可能一家家去对接，所以需要一层统一的发现、调用、付款和担保。这一层正在出现。

不成立的一半：PayPal 当年是新来者，先靠 eBay 的买家站住一边，再拉另一边。今天抢这一层的，是已经同时握着两边的公司：握着用户的入口方（ChatGPT、Google、支付宝），和握着付款与担保的支付网络（Visa、Mastercard、Stripe、PayPal 自己）。它们把协议开源，把商家接入做成免费功能。个人站到中间，两边都不在手里，也没有担保纠纷需要的牌照和资本。

### 2026 年这一层的格局

| 层 | 谁在做 | 现状 |
| --- | --- | --- |
| 入口：替用户找和买的 agent | ChatGPT、Google 的 AI Mode 和 Gemini、Perplexity；国内的千问、支付宝“阿宝”、美团“小团” | 支付宝说 AI 支付已完成 3 亿笔，钛媒体称约九成来自千问、两个月新增约 2 亿笔（[钛媒体](https://www.tmtpost.com/8005970.html)，2026 年 5 月）。美团小团累计响应超 7 亿次（[中证网转载](https://finance.eastmoney.com/a/202609093869497461.html)，2026 年 9 月） |
| 协议：agent 怎么发现和调用商家 | MCP、A2A；Google 与 Shopify、沃尔玛、Target 等共同制定的 UCP；OpenAI 与 Stripe 的 ACP；Visa 的 Trusted Agent Protocol；国内银联牵头的 APOP、IIFAA 的 ACT 2.0 | 全部开源，不向商家收协议费。商家用 UCP 结账时仍是卖方，Google 目前只对部分商家开放（[Google 商家帮助](https://support.google.com/merchants/answer/16837055?hl=en)） |
| 付款和担保 | Visa、Mastercard、Stripe、PayPal；支付宝 AI付、微信支付的 AI 支付工具包、京东 AI付 | Visa 有 100 多个伙伴，到 2025 年 12 月完成了几百笔真实的 agent 交易（[Visa](https://corporate.visa.com/en/sites/visa-perspectives/press-releases/visa-partners-complete-secure-agentic-transactions.html)）。钛媒体的判断是支付公司自己也怕被“通道化”，争的是谁当默认的信任层 |
| 商家侧接入 | Shopify Catalog、Google Merchant Center、PayPal Store Sync、支付宝 AI 开放平台、淘宝闪购开放平台 | Shopify 说每个商家都已能用 UCP。支付宝把商家页面和商品托管转成 Skill 或 MCP，已有 1 万多项服务接入，“部分开发需求已排到明年”（[新浪](https://cj.sina.com.cn/articles/view/1850649324/6e4eaaec02002gyq0)）。淘宝闪购给服务商开放了 35 个 MCP Server，调用费在优惠期内免收（[新浪](https://finance.sina.cn/tech/2026-08-05/detail-inimfshr4750491.d.html)） |

### 2026 年的两个信号

**在 agent 里直接下单还没起来。** OpenAI 2025 年 9 月在 ChatGPT 里上线 Instant Checkout（[OpenAI](https://openai.com/index/buy-it-in-chatgpt/)），2026 年 3 月收回，把结账交还给商家自己的 app 或网站（[Digital Commerce 360](https://digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/)）。沃尔玛说在聊天里直接买的转化率比跳回网站买低约三倍；用户在 ChatGPT 里查商品，却不在里面付钱；商家也不愿交出顾客关系（[Modern Retail](https://www.modernretail.co/technology/what-went-wrong-with-chatgpts-instant-checkout/)）。Forrester 2026 年 3 月的调查里，在答案引擎里买东西是最少人用的用法（[Forrester](https://www.forrester.com/blogs/what-it-means-that-the-leader-in-agentic-commerce-just-pulled-back/)）。

**被 agent 找到正在变重要。** Shopify 2026 年二季度由 AI 带来的流量和订单同比涨到三倍；用结构化商品目录的 AI 搜索，转化率是抓取网页数据的两倍；AI 订单里 75% 来自头部 100 个品类之外，也就是长尾商家。Shopify 同时承认，这部分量相对总成交额“还很小”（[Digital Commerce 360](https://www.digitalcommerce360.com/2026/08/06/how-shopify-is-approaching-agentic-ai-2026/)）。

所以商家眼下要的是被 agent 找到、并且被答对，而不是在 agent 里完成付款。

### 价值会被谁拿走

- **入口方拿流量和广告。** Google 已经把 UCP 结账放进了广告位（[Google](https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live)，2026 年 5 月）。
- **支付网络拿每一笔的抽成和担保。** 从“认识你的客户”变成“认识你的 agent”，身份和风控仍归它们。
- **商家系统拿订阅费。** Shopify、淘宝把 agent 接入做成免费功能，用来留住商家。
- **通用的中间层拿不到钱。** 协议免费、接入免费，个人做一个通用连接层或 agent 注册表，等于在三类大公司都免费送的东西上收费。

![连接层的钱归入口和支付两头，个人的位置在商家门口：agent 连接层的分层，每层谁拿走价值，个人在哪](figures/agent-connection-layer.png)

上面四层各有大公司占着，个人能站的是商家系统和商家之间那一格：平台的工具还没覆盖到、商家自己又不会弄的那段距离。

### 你的判断哪一半对

“帮商家数字化是一小块肉，但不长久”：对。平台正在把接入做成零代码，窗口是平台工具还没覆盖到的行业，加上平台自己排不过来的需求，支付宝“开发需求排到明年”说明眼下缺人干活。

“再做 agent 连接层”：作为一个通用平台，个人没有位置。缺的两样东西，一边的用户和担保纠纷的资格，都不是写代码能补上的。

### 商家自建接口之后，agent 怎么找到它

用户不会为每家店装一个连接器，这一点没错。但“市场式的连接器”已经有主人：

- **入口自己的商家目录。** ChatGPT 让商家填表进入购物结果，2026 年 11 月又开放商家认领资料、上传商品数据（[OpenAI](https://chatgpt.com/merchants/)；[一位开发者的实测](https://flaviocopes.com/businesses-in-chatgpt.md)）。Claude 的连接器目录会在对话里推荐用户还没装的连接器，排序按使用量（[Claude 文档](https://claude.com/docs/connectors/directory.md)）。Google 要求商家有 Merchant Center 账户，网站上放了 UCP 清单也一样（[Google 开发者博客](https://developers.googleblog.com/en/under-the-hood-universal-commerce-protocol-ucp/)）。
- **大平台的整批目录。** Shopify、Wix、Square、WooCommerce 默认给商家生成 agent 接口（见下一小节）；Fresha、Booksy、Resy 这类预约平台一次就把全部商家接进 ChatGPT、Claude 或 Google。
- **开放网络上的自建接口基本找不到。** 没有查到 ChatGPT、Claude 或 Gemini 会从公开的 MCP 注册表里自动发现并调用服务。Google 说 AI Mode 不需要 llms.txt（[Search Engine Journal](https://searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431/)）。本地商家的数据靠授权：Yelp 把评价和商家数据授权给了 OpenAI（[Search Engine Land](https://searchengineland.com/openai-yelp-deal-483326)）。
- **国内的入口就是聚合平台本身。** 千问接的是淘宝闪购、飞猪和高德（[中国日报](https://cn.chinadaily.com.cn/a/202601/15/WS69685b39a310942cc499b55d.html)）；豆包的酒店和团购走抖音生活服务；美团的“小美”接进了元宝。

所以商家自建接口不等于被找到。被找到要么靠进入口的目录，要么靠站在一个大平台的目录里。

开发便宜了，也只拿掉了聚合平台的一份工作。它还提供客流、评价和信任、付款担保和履约。外卖的抽成大头是配送，商家自建接口省不掉；酒店的抽成几乎全是买曝光，这类行业自建接口能省下的最多（数字见“离个人最近的六个方向”第 3 项）。

### 谁会把“agent 时代的 SEO”做掉

会有人做掉，但做掉的是管道，不是内容。

- **开店工具默认做。** Shopify 店铺默认能在 ChatGPT 里被找到，还给不在 Shopify 上的品牌推出了免月费的 Agentic 方案（[Shopify 帮助中心](https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-agentic-plan)）。Wix 自动生成站点 MCP、NLWeb 和 llms.txt（[Wix](https://support.wix.com/en/article/about-wix-agentic-commerce-services)）。Square 把美国开通线上点单的餐饮商家自动接进 ChatGPT 和 Claude，不另收费（[Square](https://squareup.com/us/en/press/claude-chatgpt-integrations)）。
- **排序权在入口。** ChatGPT 2026 年 2 月开始卖广告，称广告不影响回答（[OpenAI](https://openai.com/index/testing-ads-in-chatgpt)）；Google 在测试把广告放进 AI Mode 的推荐列表（[Google](https://blog.google/products/ads-commerce/google-marketing-live-search-ads/)）。
- **管道之外剩下的是商家自己的数据和口碑。** 默认接口能结账，却答不出运费和退改（见第 3 项的 122 家店测试）。这部分开店工具没法替商家填，入口也不会替商家改，正好是“持续运营”能做的事。

### 帮商家接入还成不成立

作为一门生意，基本不成立：上面这些开店工具都把接入做成了默认、免费的功能。国内还有一段空当，支付宝的托管需求排到了明年，但服务商怎么分钱还没有统一标准，平台的说法是“先做大市场”（[腾讯新闻](https://news.qq.com/rain/a/20260819A02QVC00)）。没被覆盖的是不在标准工具上的商家，比如用老 ERP 的小批发商、靠报价和排期做生意的服务商，这次没有查到它们的数字。接入只适合当进门的第一单，能持续收钱的是接入之后的运营。

### 打分

用前面的三条标准，六个候选不计入前面的 29 个。

| 候选 | 价值高于算力 | 反馈快且难造假 | 个人能进入 | 红海程度 | 钱收不收得到 |
| --- | --- | --- | --- | --- | --- |
| 通用的 agent 连接层或注册表 | 3 | 2 | 1 | 红海：平台免费提供 | 收不到 |
| 替任意商家做“能被 agent 用”的数字化 | 3 | 4 | 5 | 正在变红：平台做成零代码 | 一次性的小钱 |
| 当一个平台的 agent 接入服务商（支付宝、淘宝闪购开放平台、Shopify） | 4 | 4 | 4 | 尚有空位，一两年内会变红 | 收得到，规则由平台定 |
| 替一个行业的长尾商家做到 agent 能查、能订（比如本地服务的空档和报价） | 4 | 3 | 3 | 尚有空位 | 按单分成难以归因 |
| agent 可读性体检：agent 找不找得到这家店，价格、库存答得对不对 | 2 | 5 | 5 | 正在变红，紧挨 GEO 这片红海 | 小额，容易被免费检测工具替代 |
| 替一个行业的商家持续运营 agent 里的可见度和答对率（见“离个人最近的六个方向”第 3 项） | 4 | 4 | 4 | 正在变红：监测已是现成产品，平台在顺手做 | 收得到月费；按结果收只在订单归得清的地方可行 |

过线的是“平台的接入服务商”和最后一行的持续运营，三项都正好 4 分，在误差以内。前者的门槛没有排他性，平台随时可以自己做，或改分成规则；后者要靠攒下来的改错记录和商家关系守住。

### 哪一小块能卖结果

接入本身卖不长，能卖结果的是接入之后的持续运营：每周用脚本以顾客的口吻问几个主流 agent，核对价格、库存、营业时间和空档答得对不对，在源头改错，再按月报出 agent 带来的询价和订单。它已经单列为一个切入点，做什么、怎么收费、哪个行业合适，见“离个人最近的六个方向”第 3 项。

### 没有核实的

- 各平台给服务商的分成和商家费用都没有公开：支付宝、PayPal、Google 的页面都没写费用，OpenAI 只说成交后收“一小笔费用”。
- agent 带来的订单占总量多少，没有一家给出比例。
- 支付宝 3 亿笔的统计口径没有说明。
- 36 氪一篇讲 AI 自动下单的文章被网站拦截，没有读到。
- 小商家肯不肯为持续运营付月费、付多少，没有做过一次访谈或报价；文中的月费都是服务商对企业的报价。
- Profound 的融资只看到标题；Vendasta 说的“一人带 40 到 90 家”是厂商自述。
- 美团、大众点评和高德是否对第三方开放商家接口，这次没有查到。

## 下一步：30 天跑通一个真实流程

下一步不是继续调研，而是用业余时间替一个你够得着的真实客户把一个流程跑通；“token 能做什么”会在这个过程里自己长出来。先不要全职押上：一人公司里跑通商业闭环的只有约 20%，创始人亲自交付时年收入的上限约 100 万到 120 万元（[深潮](https://www.itiger.com/hans/news/2625951302)）。

1. **第 1 周：列人，开口。** 写下 30 个你够得着、在做生意或管预算的人，约其中 5 个各谈 20 分钟。只问三件事：上个月哪件事最费人，现在花多少钱解决，做到某个结果愿意预付多少。凑不出 30 个人，就先解决这件事：去一个能接触客户的岗位，或找一个手里有客户的合伙人。
2. **第 2 周：报价，收定金。** 向其中 3 个报一个固定价的两周试点，预收一半。检验标准是钱到账，不是对方说好；熟人会出于客气答应。没人付就换一批人，不换工具。
3. **第 3 周：手工加 AI 交付。** 先不写产品，用现成的 AI 工具把这件事做出来，记录每次花了多少 token、多少核对工时，结果对不对。定一个主指标（比如有效询盘数）和一个反向指标（比如客户认可率）。
4. **第 4 周：算账，定去留。** 算单个客户的账：收到多少，花了多少小时，一个人带得动几个这样的客户。划算就找第二个同类客户，把重复的部分交给 agent 定时跑；不划算就换环节。

**止损线**：给自己 90 天和一个投入上限（小时数和金额）；到期没有第二个付费客户，就复盘换方向。这期间预测比赛、搭 agent 系统和投资框架都只算业余练习，不占找客户的时间。

这正好对应你说的"人只学用来判断的东西"：选客户、定指标、抽查结果是你的事，其余都可以交给 AI。

**会改变排序的信息（需要你补充）**：

- 你人在哪个国家？打分默认你在国内；如果在美国，要取得当地客户信任的方向会容易得多。
- 你现在的工作或做过的行业是什么？懂一个行业的内部流程，比任何赛道分析都值钱；现在的收入也是和单干比较的基线。
- 你会写代码吗，到什么程度？
- 英文沟通是否顺畅？这决定能不能做海外客户。
- 能拿出多少时间和资金试错？是全职还是业余？三年后想要的是更高的收入，还是一份不靠你亲自交付也能运转的资产？
- 身边有没有开工厂、做外贸或电商、开诊所的亲朋？你现在叫得出名字、在做生意或管预算的人有多少个？

**说明**：三项得分和红海程度都是根据证据做的判断，不是测量值。Claude 的价格对照了 Anthropic 的价格表，其他模型的价格来自第三方汇总页。标注“自称”“公司自述”“厂商口径”或“软文”的数字没有独立核实。各节引用的链接就是来源。
