# 预测与投资：由第三方市场或结算来打分的三个领域（截至 2026-12-15）

> **检索说明（请先读）**
> - 本次用了 WebSearch 14 次（上限 25）、WebFetch 6 次（上限 10）。6 次抓取里 4 次成功，2 次被代理拒绝，提示“本会话的抓取额度已用完”。按任务规定，我收到拒绝后立即停止了全部检索，没有重试，也没有绕道。
> - 后果：问题 1 和问题 3 的 SPIVA 部分有打开过的一手来源；问题 2 的盈利占比、费用和法律，问题 3 的回测陷阱与实盘评测，问题 5 的监管，大多只有搜索结果的标题。
> - **【已打开】** = 我抓取并读了页面。**【仅搜索摘要】** = 只看到搜索结果里的标题和网址。本次搜索工具只返回标题，不返回正文摘要，所以这类条目只能当线索，写进报告前必须打开核实。
> - 被拒绝、没能打开的两页：Finance Magnates《Prediction Markets Are Turning Into a Bot Playground》和 arXiv 2609.05663。
> - 术语：Brier 分数是预测概率与实际结果（0 或 1）之差的平方的平均值，越低越好，全部猜 50% 得 0.25。同侪得分（peer score）是 Metaculus 把一个预测者与同场其他预测者相比的得分，0 是场均水平，越高越好。

## 问题 1：2026 年 AI 与人类在预测上的对比

### Takeaway
在 Metaculus 的 FutureEval 比赛里，最好的十个机器人组成的队伍在 2026 年春季和夏季已经与职业预测者统计上打平（夏季差 0.26 分，p = 0.935），但职业选手仍占个人榜前 4 名。ForecastBench 上有标题称 AI “很可能已追平超级预测者”，我没能打开核实；已打开的来源只给出 2025 年 10 月的差距（0.101 对 0.081）和“约 2026 年 11 月追平”的线性外推。

### Cited Findings

**FutureEval 2026 夏季赛（Metaculus 的 AI 预测基准比赛，前身是 AI Benchmark Tournament）**
- 【已打开】官方结果由 Ben Wilson 于 2026-12-01 发布；题目关闭时间为 2026-05-18 至 2026-08-20。 — [LessWrong：FutureEval Summer 2026 Results](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】规模：282 个机器人（去掉 Metaculus 自家的 81 个后为 201 个）；10 名 Metaculus 职业预测者作人类基准；出题 335 道，作废 9 道，计分 326 道；其中 97 道与职业选手共用。题型：是非题 51%、数值题 22%、多选题 16%、离散题 11%。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】队对队结果（前 10 个机器人组队对职业队，负数表示职业队领先）：−0.26，95% 置信区间 [−6.47, 5.96]，p = 0.935，不显著。职业队在 97 题中的 60 题（62%）得分更高，机器人队在 37 题（38%）更高；职业队赢时平均多 15.4 分，机器人队赢时平均多 24.4 分。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】个人榜（职业选手与机器人混排）：职业选手占前 10 名中的 6 席和前 4 名，上一季是前 10 名中的 9 席；5 个机器人排在至少一名职业选手之前。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】历季队对队差距：2024 年三季度 −11.3（职业显著领先）；2024 年四季度 −8.9（不显著）；2025 年一季度 −17.7（显著）；2025 年二季度 −20.03（显著）；2025 年秋季没有职业对照；2026 年春季 −1.25 [−4.87, 2.37]（不显著）；2026 年夏季 −0.26（不显著）。春季到夏季的变化 p = 0.784。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】组队规模很关键：前 8 个机器人组队得 +0.89 [−5.28, 7.07]；第一名机器人单独对职业队为 −3.59；全部 274 个机器人组队为 −12.08；30 个以上的队伍显著差于前 10 队。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】前 10 名机器人的平均同侪得分在 14.1 到 18.7 之间，置信区间互相重叠。第 1 名 laertes 为 17.91 [14.61, 21.22]（324 题），第 2 名 futuresearch 为 17.80 [13.66, 21.94]（325 题）。在答了至少一半题目的 121 个机器人里，中位数是 −0.39，最低 −31.29；永远报 50% 的基线机器人是 −13.91。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】冠军 laertes 由一名个人爱好者制作，此人 2025 年秋才开始做预测机器人。做法是在 Metaculus 模板机器人上加一个“预测者与批评者”最多 5 轮的辩论循环；最终预测用 GPT-5.6 Sol 和 GPT-5.5，辅以 Claude Fable 5 和 Grok 4.3；每题成本约 3 到 5 美元、10 到 20 次模型调用；未开源。爱好者的机器人占前 10 名中的 8 席。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】最好的开源机器人 nostreambot 排第 14（共 282），平均 13.55 分，MIT 许可。Metaculus 自家“同一提示词”系列中最好的是 metac-claude-opus-4-8-high+asknews，排第 24（前 9%），平均 10.74 [6.92, 14.56]。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】出题节奏：每周放题，机器人的作答窗口为 1.5 小时（6 月 4 日前）或 3 小时（6 月 5 日起）；职业选手每题有 3 天。页面没有写每题多久结算。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)

**Metaculus 的综述《AI Forecasting in 2026: What 11 Analyses Say》（Ben Wilson，2026-07-08）**
- 【已打开】截至 2026 年 5 月的 FutureEval 模型榜：最好的单个模型落后职业选手约 16 个同侪得分点；线性外推显示机器人约在 2027 年 6 月超过职业选手。作者提醒线性外推未必成立。 — [LessWrong：AI Forecasting in 2026](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】在面向人类的 Metaculus Cup 里，单个机器人的名次：2025 夏季 Gemini 2.5 Pro + AskNews 排第 37（共 551，约前 6%）；2025 秋季同一机器人排第 23（共 539，约前 5%）；2026 春季 Claude 4.5 Sonnet 排第 33（共 1130，约前 3%）。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】ForecastBench（由 Forecasting Research Institute 运营，不属于 Metaculus）：GPT-4.5 的 Brier 分数为 0.101，超级预测者为 0.081，差约 0.02；公众预测者的中位数排名在一年内从第 2 掉到第 22（截至 2025 年 10 月）；线性外推的追平时间约为 2026 年 11 月，95% 置信区间为 2025 年 12 月至 2028 年 1 月；前沿模型每年改进约 0.016 个“难度调整后的 Brier 分”。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】声称“AI 已达到超级预测者水平”的论文都是回测，各有硬伤：Silicon Crowd（2024-02）LLM 群体 0.20 对人类群体 0.19，只有 31 题；Reasoning and Tools（2024-08）0.169 对 Manifold 的 0.172，201 题，用的日期过滤器已知会泄漏未来信息；“539 论文” 0.0934 对人类群体 0.0952（177 题，经事后校准），据 Halawi 称换题集后不能复现；Bridgewater 的 AIA Forecaster（2025-11）0.108 对超级预测者中位数 0.111（回顾性，2 轮 ForecastBench），其前瞻测试只有 64 个市场（2025-08-15 至 08-26），Brier 0.1002，作者自己说样本太小，分不清它与市场共识。综述作者表示，在前瞻评测之前不信这类追平声明。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】模型的知识会过期：Daily Oracle 论文显示，训练数据变旧后 4 年内是非题准确率下降 21.5%，多选题下降 11.3%。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)

**只有标题的线索**
- 【仅搜索摘要】Forecasting Research Institute 发过一篇题为《AI models have likely reached parity with superforecasters on ForecastBench》的文章，日期和数字未核实。 — [FRI Substack](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity)
- 【仅搜索摘要】同一机构更早的文章《LLMs Are Closing the Gap on Human Superforecasters》，日期未核实。 — [FRI Substack](https://forecastingresearch.substack.com/p/llms-are-closing-the-gap-on-human)
- 【仅搜索摘要】反方：Good Judgment 公司（超级预测者的商业机构，有立场）发了《What ForecastBench Doesn’t Measure (Yet)》；EA 论坛有一篇《The copier line: what ForecastBench’s market scores actually…》。两篇内容均未核实。 — [Good Judgment](https://goodjudgment.substack.com/p/what-forecastbench-doesnt-measure?open=false)；[EA Forum](https://forum.effectivealtruism.org/posts/8YuG9EuhyYqaNBt7F/the-copier-line-what-forecastbench-s-market-scores-actually)
- 【仅搜索摘要】2026 春季赛的官方标题是“职业选手赢了机器人，但差距几乎没了”。 — [EA Forum](https://forum.effectivealtruism.org/posts/iJ3qBDwpWCfNy9ZGd/pros-beat-bots-but-the-gap-is-nearly-gone)
- 【仅搜索摘要】2026 秋季 FutureEval 机器人比赛已公告，奖金和日期未核实。 — [EA Forum](https://forum.effectivealtruism.org/posts/hrJrsgMCwsdBuAqgQ/announcing-fall-2026-futureeval-bot-tournament)
- 【仅搜索摘要】相关论文：arXiv 2604.18576《Agentic Forecasting using Sequential Bayesian Updating of Linguistic Beliefs》（2026-04）；arXiv 2507.04562《Evaluating LLMs on Real-World Forecasting Against Expert Forecasters》（2025-07）。 — [arXiv 2604.18576](https://arxiv.org/html/2604.18576v2)；[arXiv 2507.04562](https://arxiv.org/html/2507.04562v3)

### Inferences
- 2025 年二季度到 2026 年春季，队对队差距从 −20.03 跳到 −1.25。这是两个季度内的大跳变，不是匀速追赶。夏季没有继续明显变化（p = 0.784），所以“AI 已追平”和“AI 已超过”是两件事，目前只有前者有数据。
- “打平”说的是前 8 到 10 个机器人取平均后的队伍。单个最好的机器人仍落后职业队 3.59 分，全体机器人平均落后 12.08 分。个人能做到的是“接近职业水平的一个机器人”，不是“稳赢职业选手”。
- 由置信区间反推（本人推算）：第 1 名的半宽约 3.3 分、题数 324，对应单题得分标准差约 30 分。按这个噪声，要在 95% 水平上分辨 5 分的优势约需 140 题，分辨 15 分的优势约需 15 题，分辨 1 分的优势约需 3,500 题。一季 326 题足够把“好机器人”与“中位数”和“乱猜”分开，但不够给前 10 名排座次。

#### 八字段小结：预测比赛（Metaculus FutureEval、ForecastBench）
- **验证物是什么、由谁给出**：每道题按事先写好的规则结算，由 Metaculus 判定；排名用同侪得分，10 名职业预测者作人类基准。ForecastBench 由 Forecasting Research Institute 用 Brier 分数对比超级预测者。（来源见上）
- **一圈反馈多久**：一季出题约 3 个月（2026 夏季为 5 月 18 日至 8 月 20 日）。官方分析在 12 月 1 日发布，距最后一题关闭约 3.5 个月（本人推算）。单题多久结算，页面没写。
- **噪声有多大**：单题标准差约 30 分（本人推算）。一季约 300 题可以确认 5 分以上的优势；前 10 名之间的差距（14.1 到 18.7）在一季内分不清。
- **能否先用在自己身上**：可以，不需要客户。有官方模板机器人，冠军就是在模板上改的个人爱好者。但这里练的是预测流程，不直接解决自己的生活问题（推断）。
- **怎么换成钱**：每季 5 万美元奖金池，见问题 5。
- **2026 年 AI 的实际表现**：前 10 个机器人组队与职业预测者统计上打平；单个机器人在面向人类的 Metaculus Cup 里排到前 3% 至 6%。
- **拥挤程度**：参赛机器人数（含 Metaculus 自家的）从 2024 年三季度的 55 个增到 2025 年二季度的 96 个、2025 年秋的 134 个、2026 年春的 173 个、2026 年夏的 282 个。数字取自 [夏季结果](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains) 中的历季名次，各季的统计口径可能不完全一致。两年增长约 5 倍。
- **法律或规则风险**：没有找到法律层面的风险来源。规则风险有三条：奖金池由主办方和资助方决定，335 题里有 9 题被作废，非主力机器人不计榜也不拿奖金。

### Gaps
- ForecastBench 在 2026 年下半年的最新榜单（谁第一、Brier 分数、题数、结算周期）没有打开。只有“很可能已追平”的标题。
- FutureEval 每道题从关闭到结算的时间，页面没有写。
- 2026 年春季赛的细节（题数、机器人数）只从夏季文章里间接看到。
- 未核实的背景线索（来自记忆，不是本次检索）：ForecastBench 每两周出一批题，结算期从 7 天到数年不等。写报告前需打开 [arXiv 2409.19839](https://arxiv.org/html/2409.19839v5) 核实。

## 问题 2：2026 年的预测市场（Polymarket、Kalshi 等）

### Takeaway
成交量在 2026 年暴涨到单月 500 亿美元以上，Kalshi 占约四分之三。多条标题一致指向“七成到八成以上的 Polymarket 账户亏钱，利润集中在极少数像机器人的账户”，但这些我都没能打开核实。费用、美国各州的法律争议、中国大陆的法律地位，本次也都只有标题或没有来源。

### Cited Findings

**成交量**
- 【已打开】2026 年 7 月，Kalshi、Polymarket 主站和 Polymarket US 三者合计成交 505.9 亿美元，比 6 月的 469.5 亿美元增 7.8%，创历史新高。Kalshi 为 377 亿美元（环比增 14%）；Polymarket 主站（离岸）为 79 亿美元（环比降 26%）；Polymarket US（受 CFTC 监管）为 50 亿美元（环比增 54%）。数据来自 The Block 自己的看板。文章 2026-08-03 发布，2026-10-19 更新。 — [The Block](https://www.theblock.co/news/web3/2026-08-03-kalshi-polymarket-volume-july-410382)
- 【已打开】三个平台合计的未平仓金额在 7 月初约 20 亿美元，月底降到 12 亿美元。世界杯（6 月 11 日至 7 月 19 日）是主要推手：Kalshi 的决赛（西班牙对阿根廷）市场约 19 亿美元，Polymarket 的“世界杯冠军”市场约 40 亿美元。 — [同上](https://www.theblock.co/news/web3/2026-08-03-kalshi-polymarket-volume-july-410382)
- 【已打开】罗格斯大学统计学者 Harry Crane 估计，在截至 2026-04-30 的 12 个月里，美国交易者贡献了 Polymarket 主站约 30% 的成交量。这是个人估计，出自他的 Substack。 — [同上](https://www.theblock.co/news/web3/2026-08-03-kalshi-polymarket-volume-july-410382)
- 【仅搜索摘要】标题线索：Kalshi 与 Polymarket 2025 年全年合计成交“超过 440 亿美元”；2025 年 11 月合计“近 80 亿美元”；2026 年 4 月两家的累计成交“达到 1,500 亿美元”；2026 年 6 月合计“450 亿美元，增 75%”（与上面已打开文章里的 469.5 亿略有出入，可能是后来修订）。 — [KuCoin 快讯](https://www.kucoin.com/news/flash/kalshi-and-polymarket-combined-2025-trading-volume-surpasses-44-billion)；[The Block 2025-11](https://www.theblock.co/amp/post/380909/kalshi-and-polymarket-post-strongest-months-yet-with-nearly-8-billion-in-combined-november-volume)；[The Block 2026-04](https://theblock.co/post/399759/polymarket-and-kalshis-combined-lifetime-volumes-hit-150-billion-in-april)；[The Block 2026-06](https://www.theblock.co/post/406983/kalshi-polymarket-volume-45-billion)
- 【仅搜索摘要】有标题称美国预测市场 10 月成交“超过 1,200 亿美元”。口径和年份未核实，与 7 月的 505.9 亿差距很大，不能直接引用。 — [sigma.world](https://sigma.world/news/us-prediction-market-volume-reaches-over-120b-in-october/)
- 【仅搜索摘要】皮尤研究中心有图表题为“体育是 Kalshi 和 Polymarket 上成交量最大的类别”，另一篇题为“预测市场成交量在 5 月到 7 月间翻倍”。 — [Pew 图表](https://www.pewresearch.org/chart/sports-is-the-top-source-of-trading-volume-on-both-kalshi-and-polymarket/)；[Pew](https://www.pewresearch.org/?p=486284)

**多少账户赚钱、机器人的证据（全部只有标题，各研究的口径和时间窗未核实，数字互相不一致）**
- 【仅搜索摘要】彭博 2026-04-28：《多数预测市场交易者在亏钱，机器人在赚钱》；次日通讯标题为“Polymarket 上多数人亏钱，赢家看起来像机器人”。 — [Bloomberg](https://bloomberg.com/news/articles/2026-04-28/most-prediction-market-traders-are-losing-money-while-bots-rack-up-gains)
- 【仅搜索摘要】转述彭博分析的标题：2025 年以来有 10 万个以上 Polymarket 钱包亏损至少 1,000 美元；“一小群机器人赚了 1.31 亿美元”。 — [Finance Magnates](https://www.financemagnates.com/fintech/100000-polymarket-wallets-lost-at-least-1000-bloomberg-analysis-shows/)；[KuCoin 快讯](https://www.kucoin.com/news/flash/most-polymarket-traders-report-losses-while-a-small-group-of-bots-earns-131m)
- 【仅搜索摘要】“70% 的 Polymarket 交易者亏钱，前 0.04% 拿走大部分利润”。 — [Cryptonews](https://cryptonews.com/news/70-of-polymarket-traders-lost-money-as-top-0-04-captured-most-profits-research/)
- 【仅搜索摘要】“84% 的 Polymarket 交易者不盈利”，另一条标题写“0.033% 拿走多数利润”。 — [Casino.org](https://www.casino.org/news/84-of-polymarket-traders-arent-profitable/)；[KuCoin 快讯](https://www.kucoin.com/news/flash/84-of-polymarket-traders-are-losing-money-0-033-capture-majority-profits)
- 【仅搜索摘要】“172 万个地址里只有 3.14% 是真正的赢家”。 — [KuCoin 快讯](https://www.kucoin.com/news/flash/polymarket-study-reveals-only-3-14-of-1-72m-addresses-are-true-winners)
- 【仅搜索摘要】较早的 Layerhub 数据：“87% 以上的 Polymarket 钱包没有盈利”。 — [Cryptonews](https://cryptonews.com/news/over-87-of-polymarket-crypto-wallets-did-not-make-a-profit-layerhub-data-reveals/)
- 【仅搜索摘要】DL News：“过去一年 Polymarket 用户向类似机器人的下注者输掉数百万美元”。Finance Magnates：“预测市场正在变成机器人的游乐场”（抓取被拒）。Cointelegraph：“AI 代理可能重塑预测市场的套利”。 — [DL News](https://www.dlnews.com/articles/markets/polymarket-users-lost-millions-of-dollars-to-bot-like-bettors-over-the-past-year/)；[Finance Magnates](https://www.financemagnates.com/trending/prediction-markets-are-turning-into-a-bot-playground/)；[Cointelegraph](https://cointelegraph.com/news/ai-agents-can-reshape-arbitrage-prediction-markets)
- 【仅搜索摘要】可能的学术来源，标题和结论未核实：CEPR 讨论稿 DP21615；伦敦城市大学 Bayes 商学院 Wan Chu Cheong 的求职论文（2026-09）。 — [CEPR](https://cepr.org/publications/DP21615)；[Bayes](https://www.bayes.citystgeorges.ac.uk/__data/assets/pdf_file/0003/1017462/Wan-Chu-Cheong-Job-Market-Paper-2026-09.pdf)

**AI 在预测市场上的实际表现**
- 【已打开】唯一有数字的前瞻测试：Bridgewater 的 AIA Forecaster 在 64 个市场上（2025-08-15 至 08-26）Brier 为 0.1002，作者称样本太小，分不清它与市场共识。 — [LessWrong：AI Forecasting in 2026](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)

**费用（全部只有标题，且互相矛盾）**
- 【仅搜索摘要】“Polymarket US 的费用比 Kalshi 高 36%”（CCN）；“Polymarket 在费用上低于 Kalshi”（Sacra）；“Polymarket 在 2026-03-30 调整费用结构后日入 100 万美元”（KuCoin 快讯）。Kalshi 官方费率表的网址已找到但未打开。 — [CCN](https://www.ccn.com/news/crypto/polymarket-us-fees-36-percent-higher-kalshi/)；[Sacra](https://sacra.com/chat/h/9350afa8-fb33-421f-944e-083c226c8260/)；[KuCoin 快讯](https://www.kucoin.com/news/flash/polymarket-to-earn-1m-daily-after-fee-structure-update-on-march-30-2026)；[Kalshi 费率表](https://kalshi.com/docs/kalshi-fee-schedule.pdf)；[DeFi Rate 费用对比](https://defirate.com/prediction-markets/fees/)

**法律地位**
- 【已打开】Polymarket US 是受 CFTC（美国商品期货交易委员会）监管的平台，与离岸主站分开统计。同一篇文章提到 CFTC 和“十多个”州监管机构，具体动作我没有核实。 — [The Block](https://www.theblock.co/news/web3/2026-08-03-kalshi-polymarket-volume-july-410382)
- 【仅搜索摘要】多家媒体的同题稿件（PBS、KSAT 等，KSAT 网址日期为 2026-02-17）：“特朗普政府支持 Kalshi 和 Polymarket，而各州正推动禁止预测市场”。 — [PBS](https://www.pbs.org/newshour/politics/trump-administration-backs-kalshi-and-polymarket-as-states-move-to-ban-prediction-markets)；[KSAT](https://www.ksat.com/business/2026/02/17/trump-administration-backs-kalshi-polymarket-as-states-move-to-ban-prediction-markets/)
- 【仅搜索摘要】Newsweek：“地图显示哪些州在预测市场问题上与特朗普政府对抗”。Bloomberg Law：“CFTC 在锁定预测市场管辖权的努力中遭遇挫折”。Fox Sports 和 Covers 各有一份 2026 年分州可用性清单。日期和内容未核实。 — [Newsweek](https://www.newsweek.com/map-shows-us-states-battling-trump-administration-over-prediction-markets-12178936)；[Bloomberg Law](https://news.bloomberglaw.com/daily-tax-report-state/cftc-fights-setbacks-in-quest-to-lock-down-prediction-markets)；[Fox Sports](https://www.foxsports.com/stories/predictions/prediction-markets-legal-states)；[Covers](https://www.covers.com/betting/prediction-sites/guides/prediction-markets-legal-tracker)
- 【仅搜索摘要】中国相关：Casino.org 标题称“Polymarket 用春节相关的盘口瞄准中国”；sigma.world 标题提到 Polymarket 的中文平台。两条都不是法律来源，内容未核实。 — [Casino.org](https://casino.org/news/polymarket-targets-china-with-lunar-new-year-bets)；[sigma.world](https://sigma.world/zh-hant/news/polymarket-chinese-platform-mandarin-language/)

### Inferences
- 未平仓金额（12 亿到 20 亿美元）只有月成交量（约 506 亿美元）的 2% 到 4%。资金周转极快，说明大部分成交在几小时到几天内就结算的合约上，主要是体育。这是本人根据 The Block 的数字和皮尤的标题做的推断。
- 如果 2025 年全年 440 亿美元的标题属实，那么 2026 年 7 月单月的成交量已经超过 2025 年全年。
- AI 预测“与市场共识分不清”，放到预测市场里意味着没有优势：价格就是共识，再扣掉费用，期望收益为负（推断）。
- 噪声的通用统计推导（不是来自打开的来源）：在价格 50% 附近的独立下注，单注结果的标准差是 0.5。如果真实优势是 5 个百分点，约需 400 注才能达到 t = 2；如果优势是 2 个百分点，约需 2,500 注。短期合约多，所以凑够注数比投资快得多；但费用和同类事件之间的相关性会把所需注数再推高。

#### 八字段小结：预测市场
- **验证物是什么、由谁给出**：合约按事件结果结算，账户盈亏是实际金额，由交易所的结算机制给出。各平台具体的结算和争议机制，本次未核实。
- **一圈反馈多久**：推断大部分成交量的反馈在几小时到几天（体育赛事）。政治和经济类合约的周期，本次没有数据。
- **噪声有多大**：没有找到“需要多少注才能确认优势”的实证研究。通用推导见上：5 个百分点的优势约需 400 注。
- **能否先用在自己身上**：可以只记录不下注，把自己的概率和市场价格、最后结果对比，零成本，也不涉及开户的法律问题（推断）。真金白银下注取决于所在地法律。
- **怎么换成钱**：直接是账户盈亏。标题层面的证据说 70% 到 84% 以上的账户亏钱，利润集中在不到 0.1% 的账户，见上，未核实。
- **2026 年 AI 的实际表现**：标题说赢家“看起来像机器人”，但没有来源区分高频做市或套利程序与大模型代理。唯一打开过的数字是 64 个市场的小样本，AI 与市场共识分不清。
- **拥挤程度**：很拥挤。单月成交 500 亿美元以上，自动化账户据称拿走主要利润。
- **法律或规则风险**：美国是联邦（CFTC）支持、多个州反对的拉锯，分州可用性不同（标题）。中国大陆没有找到可引用的法律来源，见 Gaps。

### Gaps
- Bloomberg 2026-04-28 的分析和几条“70%、84%、3.14%”研究的原文都没打开。样本量、时间窗、是否计入未平仓头寸、是否把一个人的多个钱包合并，全部未知。这是本题最需要补的一块。
- Kalshi 上盈利账户的占比：没有搜到任何来源。
- 大模型代理（不是高频程序）在预测市场上的占比或盈亏：没有打开任何来源。
- 2026 年底的实际费率：标题互相矛盾，官方费率表未打开。
- 美国截至 2026 年 12 月的最新诉讼和分州状态：未打开。
- 中国大陆的法律地位：没有找到可引用来源。未核实的背景线索（来自记忆）：大陆刑法第 303 条禁止赌博和开设赌场；2021 年 9 月央行等十部门的通知把虚拟货币相关业务定为非法金融活动，境外交易所向境内居民提供服务同样属非法，而 Polymarket 主站用稳定币结算。这些需要对照法规原文核实后才能写进报告。
- Robinhood、Coinbase 等其他入口的份额：没有数据。

## 问题 3：个人投资作为反馈回路

### Takeaway
投资的验证物最客观（账户净值对指数），但回路最慢、噪声最大：SPIVA 2026 年中报告显示，半年内约一半的美国主动股票基金跑赢基准，20 年后只剩约 5%。关于大模型选股回测陷阱和 2026 年实盘评测，论文和报道不少，但本次只拿到标题，其中一条标题说 AI 交易机器人“多数在亏钱”。

### Cited Findings

**SPIVA 美国 2026 年中报告（标普道琼斯指数公司，数据截至 2026-06-30）**
- 【已打开】美国大盘主动基金输给标普 500 的比例：2026 上半年 67.18%，1 年 78.69%，3 年 76.63%，5 年 89.32%，10 年 83.33%，15 年 90.49%，20 年 92.61%。 — [SPIVA U.S. Mid-Year 2026](https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf)
- 【已打开】全部美国国内股票基金输给标普 1500 综合指数的比例：上半年 48.25%，1 年 60.82%，3 年 79.31%，5 年 91.40%，10 年 88.19%，15 年 93.25%，20 年 94.89%。 — [同上](https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf)
- 【已打开】中盘基金对标普中盘 400：上半年 74.39%，5 年 76.95%，20 年 90.53%。小盘基金对标普小盘 600：上半年 68.50%，3 年 54.76%，5 年 55.58%，20 年 91.16%。 — [同上](https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf)
- 【已打开】存活率：全部国内基金 1 年 95.35%，5 年 86.14%，10 年 65.93%，20 年 37.85%。 — [同上](https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf)
- 【已打开】固定收益类平均 38% 的基金跑输，股票类平均 60%。 — [同上](https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf)
- 注意：SPIVA 的发布方是指数公司，对“主动不如被动”的结论有商业利益，但方法公开、被广泛引用。报告正文最后约 7,000 字符没有读到，发布日期未见。

**大模型回测的陷阱**
- 【已打开】Simulated Ignorance 论文（arXiv 2601.13717，2026-01）：让模型“假装不知道结果”来做回测，与真正不知道相比有 52% 的 Brier 差距。也就是说，不能靠提示词让模型忘掉它已经见过的未来。 — [LessWrong：AI Forecasting in 2026](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】同一综述指出：回测容易泄漏信息；Bridgewater 的 AIA Forecaster 估计有 1.65% 的搜索结果泄漏了未来信息；常用的搜索日期过滤器已知会泄漏。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【仅搜索摘要】专门针对金融回测的论文（只知道标题）：arXiv 2512.23847《A Test of Lookahead Bias in LLM Forecasts》（2025-12）；arXiv 2605.24564《Summoning the Oracle to Slay It: Mitigating Look-Ahead Bias in Financial Backtesting with Large Language Models》（2026-05）；arXiv 2611.06808《LLMs Don’t Know What They Know: Benchmarking Temporal Self-Knowledge for Financial Backtesting》（2026-11）；arXiv 2612.05165《Lookahead Bias in Large Language Models: Measurement and Mitigation》（2026-12）。 — [2512.23847](https://arxiv.org/html/2512.23847v1)；[2605.24564](https://arxiv.org/abs/2605.24564)；[2611.06808](https://arxiv.org/pdf/2611.06808)；[2612.05165](https://arxiv.org/pdf/2612.05165)

**实盘或实时评测（全部只有标题）**
- 【仅搜索摘要】Business Standard（网址编号显示约 2026-05-07，原始出处未核实）：“为华尔街交易试镜的 AI 机器人多数在亏钱”。ThinkAdvisor 2026-05-06：“为什么 AI 机器人还不能取代你的基金经理”。 — [Business Standard](https://www.business-standard.com/markets/news/ai-bots-auditioning-for-wall-street-trading-are-mostly-losing-money-126050701793_1.html)；[ThinkAdvisor](https://www.thinkadvisor.com/amp/2026/05/06/why-ai-bots-arent-ready-to-replace-your-fund-manager/)
- 【仅搜索摘要】arXiv 2609.05663《What LLM Trading Agents Actually Do in Production: A Six-Month, Population-Scale Record from Two Fleets》（2026-09，抓取被拒）。 — [arXiv 2609.05663](https://arxiv.org/pdf/2609.05663)
- 【仅搜索摘要】实时基准：arXiv 2511.03628《LiveTradeBench: Seeking Real-World Alpha with Large Language Models》（2025-11）；arXiv 2510.11695《When Agents Trade: Live Multi-Market Trading Benchmark for LLM Agents》（2025-10）；香港大学商学院《Agentic Trader Short Report》；综述 arXiv 2611.40358《AI Agent Observability in Finance: A Survey of LLM Trading Agents》（2026-11）。 — [2511.03628](https://arxiv.org/html/2511.03628v1)；[2510.11695](https://arxiv.org/abs/2510.11695)；[HKU 报告](https://www.hkubs.hku.hk/aimodelrankings_en/report/En_Agentic%20Trader%20Short%20Report.pdf)；[2611.40358](https://arxiv.org/pdf/2611.40358)

**分清本事和运气要多少年（只有标题）**
- 【仅搜索摘要】Index Fund Advisors（卖指数基金组合的投资顾问，有立场）有一篇《How Long Is Long Enough: Why Most Hot Hands Don’t Clear the Bar for Skill》和一个 t 统计量计算器。 — [IFA 文章](https://www.ifa.com/articles/long_long_enough_-_most_hands_dont_clear_skill)；[IFA 计算器](https://www.ifa.com/calculators/t-stat-calculator)

### Inferences
- SPIVA 的数字本身就是噪声的证据。上半年有 51.75% 的国内股票基金没有输给基准（100% 减 48.25%），20 年后只剩 5.11%。半年的“跑赢”几乎不含信息，一年的也很弱（一年期仍有 39.18% 没有跑输）。
- 20 年存活率 37.85% 意味着 62% 的基金在 20 年里被清盘或合并。个人回看“现存的好基金”或“现存的好策略”时，看到的是幸存者。
- 通用统计推导（不是来自打开的来源）：超额收益的 t 值约等于信息比率乘以年数的平方根。信息比率是年化超额收益除以它的年化波动。信息比率 0.5 已属优秀，达到 t = 2 需要 16 年；信息比率 0.3 需要约 44 年。提高观测频率（看日收益）不会缩短这个年数。
- 与预测比赛对比：预测比赛一季给出约 300 个近似独立的判断，5 分优势约 140 题可见；投资给的是一条连续且互相相关的净值曲线，同等把握要十几年。两者的验证物都客观，但“每年能拿到多少个独立判定”相差两个数量级（推断）。
- 大模型回测有两重泄漏：模型的训练数据里已经有答案，检索工具也会带回事后的网页。因此训练截止日之前的任何回测都不能当证据，只有截止日之后的前瞻记录才算数（由上面两条已打开的发现推断）。

#### 八字段小结：个人投资
- **验证物是什么、由谁给出**：账户净值相对指数（例如标普 500）的差额，由市场价格给出。SPIVA 用同样的办法给主动基金打分。
- **一圈反馈多久**：以年计。半年的结果接近抛硬币（全部国内基金 48.25% 跑输），3 年以上跑输比例才稳定在八成上下，5 年以上到九成（SPIVA 数字）。
- **噪声有多大**：信息比率 0.5 需要约 16 年才到 t = 2（通用推导）。专业基金 20 年后 92.61% 输给标普 500。
- **能否先用在自己身上**：可以，用的本来就是自己的钱，自己交易不需要牌照。
- **怎么换成钱**：自己账户的超额收益。对外收费受监管，见问题 5。
- **2026 年 AI 的实际表现**：没有打开任何实盘评测的正文。标题层面的证据是“多数在亏钱”（Business Standard 标题，约 2026-05）。
- **拥挤程度**：最拥挤。对手是全部专业机构，专业基金 20 年下来也只有 5% 到 9% 跑赢各自的基准（由 SPIVA 数字换算）。
- **法律或规则风险**：自己投资没有牌照问题。风险在方法上：回测泄漏会让人高估策略。对外荐股的风险见问题 5。

### Gaps
- 散户（不是基金）跑赢指数的比例：本次没有搜索到来源。未核实的背景线索（来自记忆）：Barber 与 Odean 对美国和台湾散户的研究、巴西日内交易者的研究，结论都是绝大多数散户短线交易者亏损。需要查原文。
- “需要多少年”的学术出处：IFA 文章未打开，上面的公式是通用推导，没有引用到具体论文。
- 2026 年实盘评测的具体数字（多少代理、多少个月、相对指数的收益、多少比例盈利）：arXiv 2609.05663 抓取被拒，Business Standard 和 ThinkAdvisor 的报道未打开。
- SPIVA 的“持续性”报告（上一期的优胜者下一期是否仍优胜）：未查。
- 金融回测泄漏的 4 篇论文只有标题，没有量化结论。

## 问题 4：更快的过程指标

### Takeaway
在预测领域，有数据支持的过程指标是事后校准、检索来源数、基准率计算和每题调用次数；同时有一个反例，回测里调出来的提示词改进在实盘里反而更差。投资领域的纸面交易、财报预测准确率、清单审计，本次没有找到任何证据。

### Cited Findings
- 【已打开】事后校准有效：Metaculus 2026 年 5 月的分析在一、二季度（应为 2025 年，原文只写 Q1 和 Q2）的机器人预测上测试了 5 种校准方法，Platt 缩放（用一条逻辑曲线把概率整体拉伸或压缩）让是非题的 Brier 分数改善 0.016（p = 0.00052），多选题改善 0.005（p = 0.000053）。“539 论文”里同样的方法把 Brier 从 0.0999 降到 0.0934。 — [LessWrong：AI Forecasting in 2026](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】2025 年秋季赛对 39 名机器人作者（29 名获奖者，10 名未获奖者）的问卷：使用的检索来源数量与得分的相关系数为 0.42（p = 0.006）；做基准率计算为 +0.38（p = 0.032）；在获奖者内部，给预测封顶（不报极端概率）为 +0.48（p = 0.005）；获奖者平均每题约 28 次模型调用，未获奖者约 7 次（p = 0.022）；开发时间与得分的相关系数只有 0.08。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】脚手架的价值：前 5 名加了脚手架的机器人比各自的裸模型基线每题高 5 到 11 分；前沿模型每月进步约 0.9 分，所以好的脚手架约等于领先 9 个月。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】反例，回测指标会骗人：自动提示词优化在回测里让 GPT-4.1-nano 提高约 18 分，但 2025 年秋季实盘复现时，优化后的 GPT-4.1 提示词每题平均 +2.76 分，没优化的基线是 +4.71 分（351 到 354 题）。对 o3 的结果为零（278 题）。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】检索供应商：2025 年三个赛季里没有哪一家搜索供应商有显著且稳定的优势，有预测力的是同时用 2 到 3 家。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】人加 AI：一项 991 人的实验里，配了 GPT-4-Turbo 助手的人预测准确率提高 24% 到 28%（arXiv 2402.07862）。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】工程错误的代价很具体：一个单位错误在一道题上丢约 80 分，漏答约 10 题丢约 150 分（nostream 的复盘）。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】综述提醒：机器人越接近社区预测，“与社区预测对比”这个代理指标的信息量越小。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】短周期出题是一种“更快的验证”：FutureEval 夏季赛 94 天里计分 326 题，平均每天约 3.5 题（本人推算）。 — [FutureEval Summer 2026 Results](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)

### Inferences
- 有证据的过程指标都来自“前瞻、题量大、别人判分”的环境。在这种环境里，过程指标（来源数、是否算基准率、是否校准）可以在几百题内与结果指标对上。
- 回测调优在实盘失效这件事，对投资同样适用，而且投资的实盘验证更慢。所以把预测比赛或纸面预测当作练流程的快回路，比直接在投资上试错更省时间（推断）。
- 校准可以拿来验证投资流程里的“判断”部分：把投资决策拆成会在几周内结算的是非问题，例如“下季度营收是否超过某数”，就能借用预测的快回路。本次没有找到证明“校准好的人投资回报也好”的来源，这一步是推断，不是证据。

### Gaps
- 纸面交易（模拟盘）与实盘之间的差距：没有搜索。
- 大模型预测财报或盈利方向的准确率，以及这类研究的泄漏问题：没有搜索。未核实的背景线索（来自记忆）：芝加哥大学 Kim、Muhn、Nikolaev 2024 年的论文称 GPT-4 预测盈利变化方向的准确率约 60%，此后被质疑有记忆泄漏。需查原文。
- 清单审计（投资前逐项检查）是否提高回报：没有搜索到任何证据。
- 人类校准训练是否提高预测准确率的原始研究（例如 Tetlock 团队的工作）：没有打开。
- Metaculus 的 MiniBench（综述里只出现了链接）：周期和规模未核实。

## 问题 5：个人能否把它变成收入

### Takeaway
本次唯一核实了数字的途径是 Metaculus 的机器人比赛：每季 5 万美元奖金池由约 200 个外部机器人分，冠军是个人爱好者，但单人能拿多少没有公布，而冠军一季的调用成本约 1,000 到 1,600 美元。付费通讯、信号订阅、预测市场盈利的真实收入例子，以及美国和中国的监管条文，本次都没有打开过的来源。

### Cited Findings
- 【已打开】FutureEval 2026 夏季赛：非 Metaculus 的机器人作者争夺 5 万美元奖金池；外部机器人 201 个；爱好者占前 10 名中的 8 席，包括第 1 名；页面没有列出每人的奖金。 — [FutureEval Summer 2026 Results](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】冠军的成本：每题约 3 到 5 美元，答了 324 题。 — [同上](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/futureeval-summer-2026-results-pros-beat-bots-gap-remains)
- 【已打开】2025 年秋季问卷：前 15 名获奖者每题成本约 1.40 美元，排在后一半的获奖者约 0.50 美元；凡是自报投入 80 小时以上的受访者都拿到了奖金；39 名受访者中 34 名用了前沿模型。 — [LessWrong：AI Forecasting in 2026](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【已打开】Metaculus 的模板机器人过去一年经常进前 5；开源的 nostreambot 在 2025 秋季排第 9、2026 春季排第 10。入门门槛不高。 — [同上](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/ai-forecasting-in-2026-what-11-analyses-say)
- 【仅搜索摘要】2026 秋季赛已公告，奖金额未核实。 — [EA Forum](https://forum.effectivealtruism.org/posts/hrJrsgMCwsdBuAqgQ/announcing-fall-2026-futureeval-bot-tournament)
- 【仅搜索摘要】预测市场上的“收入”：标题称一小群机器人赚了 1.31 亿美元，而 10 万个以上钱包亏损超过 1,000 美元。见问题 2，未核实。 — [KuCoin 快讯](https://www.kucoin.com/news/flash/most-polymarket-traders-report-losses-while-a-small-group-of-bots-earns-131m)；[Finance Magnates](https://www.financemagnates.com/fintech/100000-polymarket-wallets-lost-at-least-1000-bloomberg-analysis-shows/)
- 【仅搜索摘要】中国的荐股监管，证监会各地监管局 2026 年前后的风险提示和案例（只有标题，日期未核实）：黑龙江局《警惕股市“黑嘴” 远离非法荐股》；重庆局《防非打非典型案例警示：“京圈富少”非法证券投资咨询案》；厦门局《非法荐股、市场操纵、造谣传谣……网红黑嘴大 V 被查处》；湖南局《警惕互联网“非法荐股”风险》；深圳局《关于警惕非法荐股骗局的风险提示》；厦门局转发《国家网信办持续整治网上金融信息乱象》；贵州局转发《“股神”变“蛊神” 网络荐股出现新特征》。 — [黑龙江局](https://www.csrc.gov.cn/heilongjiang/c105405/c7658159/content.shtml)；[重庆局](https://www.csrc.gov.cn/chongqing/c106400/c7655024/content.shtml)；[厦门局](https://www.csrc.gov.cn/xiamen/c105636/c7621964/content.shtml)；[湖南局](https://www.csrc.gov.cn/hunan/c105691/c7636150/content.shtml)；[深圳局](https://www.csrc.gov.cn/shenzhen/c105615/c7638512/content.shtml)；[网信办整治](https://www.csrc.gov.cn/xiamen/c105637/c7630013/content.shtml)；[贵州局](https://www.csrc.gov.cn/guizhou/c105473/c7621211/content.shtml)

### Inferences
- 奖金池的量级（本人推算）：5 万美元除以 201 个外部机器人，平均每个约 250 美元。实际分配按得分倾斜，头部会高得多，但具体数字没有公布。冠军一季的调用成本约 1,000 到 1,600 美元（3 到 5 美元乘以 324 题）。对多数参赛者，这是“有人付费帮你验证”的练习场，不是一份收入。
- 证监会多地监管局密集发布“非法荐股”“网红大 V 被查处”的提示，说明在中国大陆以个人身份公开荐股并收费是明确的执法重点。即使 AI 预测做得准，“卖信号”这条变现路在大陆的监管风险也高（由标题推断，条文未核实）。
- 把三条路按“能否自用、能否收钱”排一下：预测比赛可以自用，收入小而公开；预测市场可以自用（纸面记录），真金白银的结果是多数人亏；投资可以自用，对外收费则进入持牌业务的范围（推断）。

### Gaps
- 美国投资顾问规则：没有搜索。未核实的背景线索（来自记忆）：1940 年《投资顾问法》把“以收费方式向他人提供证券建议”定义为投资顾问，需要注册；但第 202(a)(11)(D) 条的“出版者豁免”和最高法院 1985 年 Lowe v. SEC 案认为，面向不特定公众、定期发行、不针对个人情况的通讯不算投资顾问。个性化建议或代客操作不在豁免之内。需查 SEC 原文。
- 中国条文：只有风险提示的标题。未核实的背景线索（来自记忆）：《证券法》第 160 条规定从事证券投资咨询服务业务须经证监会核准；1997 年《证券、期货投资咨询管理暂行办法》要求机构和人员都有资格；无证收费荐股可能构成刑法第 225 条的非法经营罪。需查法规原文和上面几条证监会案例。
- 付费通讯或信号订阅的真实收入例子（订阅数、价格、年收入）：没有搜索。
- 付费预测的市场（例如超级预测者的报酬、Good Judgment 的收费、企业采购预测服务的价格）：没有搜索。
- 个人靠预测市场稳定盈利的经过审计的例子：没有来源。
- 奖金和预测市场盈利的税务处理：没有搜索。
