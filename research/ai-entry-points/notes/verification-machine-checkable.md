# 机器可判对错的付费工作：个人用 AI agent 在 2026 年的处境

> **研究状态（2026-12-15）：只完成了计划的一部分。** 用了 13 次搜索、4 次抓取（3 次读到正文，1 次被站点重定向到机器人付费墙，没有跟进）。之后抓取工具报告"本会话抓取额度已用完（所有研究员共享，每小时 100 次）"，按硬性限制立即停手，剩下的搜索也没有再用。B、C、D 三个领域因此没有任何打开过的页面。
>
> **证据标记**
> - **已打开**：抓到了正文。正文由抓取工具内置的小模型转述，不是逐字核对。
> - **仅搜索摘要**：搜索工具这次只返回标题和网址，没有正文片段。这类条目只能说明"有这篇报道，标题这样写"，标题里的数字没有核对过。
> - **厂商自报**：数字来自平台或公司自己。
> - 没有来源的内容都放在各节 Gaps。其中"训练记忆"是模型自己记得的旧信息，本次没有核对，不能直接引用。

## A. 漏洞赏金（HackerOne、Bugcrowd、Intigriti、国内 SRC）

### Takeaway
漏洞赏金的验证物是"别人能复现的 PoC"，但判定者是人，不是机器；AI 把报告量推高之后，这个人工环节成了瓶颈。唯一核实到的 2026 年一手事实是 curl 在 2026-01-31 取消了全部赏金（确认率从 15% 以上跌到 5% 以下）；多篇 2026 年报道的标题显示 HackerOne 暂停了 Internet Bug Bounty 并削减奖励、GitHub 也下调公开赏金，但这些正文都没有读到。

### Cited Findings

**已打开**

- curl 赏金在 2026-01-31 正式结束。项目 2019-04 起在 HackerOne 运行，累计确认 87 个漏洞，付出"超过 10 万美元"，其中很多由 Internet Bug Bounty 出钱。所有严重等级的奖励都取消，报告改走 GitHub 私密漏洞报告或邮件。团队说这个决定以后可以改回来。— 已打开，2026-01-26，一手（项目负责人）[Daniel Stenberg 博客](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- curl 的确认率：早年超过 15% 的提交是真漏洞，从 2025 年起跌到 5% 以下。原文没有给出 2025 年和 2026 年 1 月的提交总数，只说过去四个季度 curl 的来稿量急升，而 Ruby、Node、Rails 基本持平或略降。— 已打开，2026-01-26，[同上](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- curl 给出的原因：AI 生成的垃圾报告从 2024 年下半年开始、2025 年加速；不那么明显的报告质量也在下降；有人恶意把小问题包装成严重漏洞而不帮忙修；逐条驳斥的时间和精神成本。作者自己说"奖金诱发滥用"是怀疑，不是已证明的因果。— 已打开，2026-01-26，[同上](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- curl 的反制规则：提交 AI 垃圾报告的人立即封禁并公开点名，这条继续执行。不收提交费，理由是跨境收款复杂、有拒付风险、会挡住正当报告者。— 已打开，2026-01-26，[同上](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- 同一篇文章说：Pull Request 不是大问题，因为有自动测试、扫描器和大约 200 个 CI 作业在过滤。— 已打开，2026-01-26，[同上](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- 同一篇文章转述 Apache Log4j 赏金维护者的数字：2024-07 以来收到 67 份提交，一半集中在最近两个月。— 已打开，2026-01-26，二手转述，[同上](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- HackerOne 第 9 期年报，统计期 2024-07-01 至 2025-06-30：全年赏金 8,100 万美元，同比 +13%；AI 相关的有效漏洞报告"自 2024 年以来" +210%；67% 的受访研究员用 AI 或自动化工具做侦察和测试；自主 AI agent（hackbot）提交了 560 份有效报告，多数是 XSS 之类的表层问题；奖金最高的 10 个项目合计 2,160 万美元；计算机软件类项目超过 970 万美元；IDOR 奖励 +23%、有效 IDOR 报告 +29%；XSS 奖励在下降（无数字）。— 已打开，文章发布于 2025-10-03，**厂商自报、二手站点转述；这是 2025 年的数据，不是 2026 年**。[Cyber Security News](https://cybersecuritynews.com/hackerone-bug-bounty-paid/)

**仅搜索摘要（只有标题）**

- 标题"HackerOne Pauses Internet Bug Bounty"。— 仅搜索摘要，2026-04-17，[Privacy Guides](https://www.privacyguides.org/news/2026/04/17/hackerone-pauses-internet-bug-bounty/)
- 标题"AI-Led Remediation Crisis Prompts HackerOne to Pause Bug Bounties"。— 仅搜索摘要，日期未知，[Dark Reading](https://www.darkreading.com/application-security/ai-led-remediation-crisis-prompts-hackerone-pause-bug-bounties%250a)
- 网址里的标题"HackerOne takes an axe to its bug bounty rewards"。抓取时被重定向到机器人付费墙，没有跟进，正文未读。— 仅搜索摘要，2026-05-21，[The Register](https://www.theregister.com/security/2026/05/21/hackerone-takes-an-axe-to-its-bug-bounty-rewards/5244458)
- 标题"HackerOne Cuts Internet Bug Bounty Payouts by Over 75 percent Amid AI-Driven Reporting Surge"。— 仅搜索摘要，日期未知，聚合站，"75%"未核对，[news.lavx.hu](https://news.lavx.hu/article/hackerone-cuts-internet-bug-bounty-payouts-by-over-75-percent-amid-ai-driven-reporting-surge)
- 标题"GitHub cuts public bug bounty payouts"。— 仅搜索摘要，2026-07，[The Hacker News](https://thehackernews.com/2026/07/github-cuts-public-bug-bounty-payouts.html?hl=en_US)
- 法语标题，意为"AI 威胁漏洞猎人的饭碗：HackerOne 和 Google 关水龙头"。— 仅搜索摘要，日期未知，[Clubic](https://clubic.com//actualite-607801-l-ia-menace-le-gagne-pain-des-chasseurs-de-failles-hackerone-et-google-coupent-le-robinet.html)
- 标题"The Vulnpocalypse Is Repricing the Bug Bounty Economy"。— 仅搜索摘要，日期未知，[Dark Reading](https://darkreading.com/vulnerabilities-threats/vulnpocalypse-repricing-bug-bounty-economy)
- 标题"Bug bounty platforms battle rise in AI-slop reports"。— 仅搜索摘要，2026，[Computing](https://www.computing.co.uk/news/2026/security/bug-bounty-platforms-battle-ai-slop)
- 标题"Vulnerability reports: Increase in quantity, decrease in quality"。— 仅搜索摘要，日期未知，[Computer Weekly](https://computerweekly.com/feature/Vulnerability-reports-Increase-in-quantity-decrease-in-quality)
- 网址标题"ai bug bounty in 2026 76 more reports programs shutting down"（大概是"报告多了 76%"，未核对）。— 仅搜索摘要，日期未知，个人博客平台，[dev.to](https://dev.to/dmaxdev/ai-bug-bounty-in-2026-76-more-reports-programs-shutting-down-1a59)
- 标题"Curl shutters bug bounty program to remove incentive for submitting AI slop"。— 仅搜索摘要，2026-01-21，[The Register](https://www.theregister.com/2026/01/21/curl_ends_bug_bounty/)
- 标题"What human hackers still do better than AI, according to HackerOne's CEO"。— 仅搜索摘要，2026-11-03，[Help Net Security](https://www.helpnetsecurity.com/2026/11/03/kara-sprague-hackerone-ai-bug-bounty/)
- HackerOne 官网有一页标题为"HackerOne Security Research Report 2026"，说明 2026 年报已出，里面的数字没有读到。— 仅搜索摘要，日期未知，厂商，[HackerOne](https://www.hackerone.com/report)
- 网址标题"100 bug researchers 32 million hackerone ai bugs are on the rise"（100 名研究员、3,200 万美元）。— 仅搜索摘要，日期未知，[Red Hot Cyber](https://www.redhotcyber.com/en/post/100-bug-researchers-32-million-hackerone-ai-bugs-are-on-the-rise)
- HackerOne 博客标题"What We've Learned from 5 Months of Hackbot Activity"。— 仅搜索摘要，日期未知，厂商，[HackerOne](https://www.hackerone.com/blog/ai-hackbots-security-testing-update)
- Bugcrowd 新闻稿标题"Bugcrowd Report Unveils the Era of Human-Augmented Intelligence as AI Adoption Climbs to 82%"；对应的《Inside the Mind of a Hacker 2026》PDF 路径在 2026/01。— 仅搜索摘要，厂商自报的问卷数字，[PR Newswire](https://www.prnewswire.com/news-releases/bugcrowd-report-unveils-the-era-of-human-augmented-intelligence-as-ai-adoption-climbs-to-82-302670846.html)；[PDF](https://www.bugcrowd.com/wp-content/uploads/2026/01/Inside-the-Mind-of-a-Hacker-2026.pdf)
- 标题"Bug hunters confident they will continue [to] outperform AI: study"。— 仅搜索摘要，日期未知，[SecurityWeek](https://www.securityweek.com/bug-hunters-confident-they-will-continue-outperform-ai-study/amp/)
- Bugcrowd 多个页面的横幅标题"Introducing Savant Pathseeker, agentic pentesting on the Bugcrowd Platform — Apply for Early Access"。— 仅搜索摘要，日期未知，厂商，[Bugcrowd](https://www.bugcrowd.com/resources/reports/inside-the-mind-of-a-hacker/)
- XBOW 相关标题："AI Bug Hunter Sets Milestone By Claiming Top Spot on HackerOne's Leaderboard"；XBOW 自己的博文"top 1 how xbow did it"和 2025-08-18 的"XBOW on HackerOne: what's next"；"Is XBOW's success the beginning of the end of human-led bug hunting? Not yet"；"Be skeptical of milestone announcements by young AI startups"。全部是 2025 年的事。— 仅搜索摘要，[TechRepublic](https://www.techrepublic.com/article/news-ai-xbow-tops-hackerone-us-leaderboad/)；[XBOW](https://xbow.com/blog/top-1-how-xbow-did-it/)；[XBOW](https://xbow.com/blog/xbow-on-hackerone-whats-next)；[CyberScoop](https://cyberscoop.com/is-xbows-success-the-beginning-of-the-end-of-human-led-bug-hunting-not-yet/)；[LessWrong](https://www.lesswrong.com/posts/qefrWyeiMvWEFRitN/be-skeptical-of-milestone-announcements-by-young-ai-startups)
- 标题"Google: $17.1 million paid out in bug bounty program 2025"。— 仅搜索摘要，日期未知，[heise](https://heise.de/-11212198)
- 国内只搜到相邻话题的标题，没有补天或各厂商 SRC 的年报："奇安信 2026 年中漏洞报告：'高危+AI 诱导'漏洞激增，攻防进入'小时级'时代"（2026-08-04）；"54 款大模型及智能体应用，被测出 873 个安全漏洞"（2026-09-22）。— 仅搜索摘要，[同花顺](https://stock.10jqka.com.cn/20260804/c678664568.shtml)；[北京日报客户端](https://news.bjd.com.cn/2026/09/22/11969489.shtml)

### Inferences

- curl 的账：超过 10 万美元除以 87 个确认漏洞，平均每个约 1,150 美元（下限）；从 2019-04 到 2026-01 约 81 个月，全体研究员合计每月约 1,200 多美元。一个全球知名开源项目的赏金池，摊下来养不活一个人。（由上面的已打开数字计算）
- HackerOne 2025 年报里，前 10 个项目占 8,100 万美元的约 27%。如果 Red Hot Cyber 标题里的"100 人、3,200 万"指的是同一份年报，前 100 名研究员拿走约四成。钱集中在少数项目和少数人手里。（前半句由已打开数字计算，后半句依赖一个未核对的标题）
- 六七个互相独立的 2026 年标题（Privacy Guides、Dark Reading 两篇、The Register、The Hacker News、Clubic、Computing）指向同一个方向：AI 让报告量涨得比修复和分诊能力快，平台和厂商用暂停、降价来应对。方向可信，幅度和细节未核对。
- curl 那句"PR 不是问题，因为有 CI"是这次拿到的最直接的一手证据：同一个项目、同一批 AI 噪声，有机器验证器的入口（PR）扛得住，靠人复现的入口（漏洞报告）被冲垮。
- Bugcrowd 在自家平台推 agentic pentest 产品（仅标题），说明平台自己也在下场做 AI。个人拿通用 agent 去扫公开项目，对手除了别的个人，还有平台和 XBOW 这类公司。

**八个字段**

| 字段 | 内容 | 证据 |
|---|---|---|
| 验证物是什么、由谁给出 | 可复现的 PoC 加影响说明。由平台分诊员和厂商安全团队人工复现后判定有效、重复或无效，并定级。curl 是维护者本人判 | curl 部分已打开；其余是通行做法，本次未核对 |
| 一圈反馈多久 | 没有拿到 2026 年的首次响应、分诊、打款时效数字 | 缺口 |
| 噪声有多大 | curl 的确认率低于 5%，即 20 份里不到 1 份成立。重复报告和定级争议是另外两类噪声，本次没有数字 | 已打开（curl） |
| 能否一个人起步 | 规则上能，注册即可提交。但 2026 年的标题显示奖励在降、项目在停 | 标题线索 |
| 怎么换成钱 | curl：7 年 87 个漏洞、超过 10 万美元，约 1,150 美元一个。HackerOne：12 个月 8,100 万美元（至 2025-06，厂商自报） | 已打开 |
| 2026 年 AI 的实际表现 | 核实到的只有 2025 年数据：hackbot 560 份有效报告，多为 XSS 等表层问题。2026 年的 agent 战绩没有读到 | 已打开（2025 数据）；2026 为缺口 |
| 拥挤程度和平台反制 | curl 取消赏金并封禁点名；HackerOne 暂停 IBB、削减奖励；GitHub、Google 下调 | curl 已打开；其余仅标题 |
| 法律或规则风险 | 只能测授权范围内的目标；curl 式的"AI 垃圾即封禁并公开点名"会留下公开记录。国内法规见 Gaps | curl 已打开；其余未核对 |

### Gaps

- **2026 年平台总赔付**：HackerOne 2026 年报已出，但数字没读到。Bugcrowd、Intigriti 的 2026 总额没有搜到。
- **报告或奖励里 AI 的占比**：没有 2026 年的比例数字。
- **XBOW 在 2026 年的结果**：搜索只返回 2025 年的报道。
- **研究员收入中位数**：没有找到任何来源。
- **HackerOne 砍奖励的具体幅度和范围**：The Register 2026-05-21 一文被重定向到机器人付费墙，没有跟进。"75%"只出现在一个聚合站的标题里。
- **Intigriti**：只搜到一份 PDF 的标题，没有数据。
- **国内 SRC（补天、各厂商 SRC）**：没有搜到年报，也没有搜到针对 AI 报告的治理规则。这一块是空白。
- **下次优先打开的页面**：HackerOne 2026 年报页、The Register 2026-05-21、Dark Reading 两篇、Privacy Guides 2026-04-17、The Hacker News 2026-07、Help Net Security 2026-11-03、Bugcrowd 2026 PDF。
- **训练记忆（未核对，不能直接引用）**：
  - XBOW 在 2025 年 6 月登上 HackerOne 美国榜第一，当时自报提交约一千份报告，其中相当一部分被判重复或信息性；之后表示不再以公开赏金榜为重点。
  - 中国《网络产品安全漏洞管理规定》（2021-09 施行）对漏洞的发布和向境外提供有限制，未经授权测试还涉及《网络安全法》和刑法第 285 条。在国内做 SRC 之前需要另行核对条文。

## B. 智能合约审计竞赛（Code4rena、Sherlock、Cantina、Immunefi）

### Takeaway
这一节没有任何打开过的页面，只有标题线索。标题一致显示加密领域的漏洞赏金也被 AI 报告淹没，平台用 AI 过滤、KYC 和（可能的）收费提交来应对；奖池规模、AI 审计员的战绩、个人是否还赚得到钱，都没有核实到。

### Cited Findings

- 一个 GitHub 仓库的简介写道：它是"Sherlock、Cantina、HackenProof、Immunefi、CodeHawks 的 AI 规则、KYC 和打款条款的带日期快照"。说明这些平台都已有成文的 AI 规则和 KYC 要求。简介里没有列 Code4rena。— 仅搜索摘要，日期未知，第三方整理，[GitHub](https://github.com/munimtechnologies/audit-contest-ai-rules)
- 标题"Smart Contract Audit Contest: $38,750 Median Pool"（审计竞赛奖池中位数 38,750 美元）。— 仅搜索摘要，日期未知，统计口径不明，[defisec.info](https://defisec.info/blog/smart-contract-audit-contest)
- 标题"Audit Contest Earnings 2026: Bug Bounty Pay Guide"。— 仅搜索摘要，日期未知，[CryptoJob](https://cryptojob.org/blog/audit-contest-earnings-2026)
- 标题"Competitive Audit Platforms 2026: C4 vs Sherlock vs Cantina"。— 仅搜索摘要，日期未知，[smartcontractaudit.com](https://www.smartcontractaudit.com/guides/competitive-audit-platforms-comparison)
- 标题"AI crypto bug bounty submissions surge"。— 仅搜索摘要，日期未知，[Cointelegraph](https://cointelegraph.com/news/ai-crypto-bug-bounty-submissions-surge)
- 标题"AI floods crypto bug bounty programs with reports and false alarms"。— 仅搜索摘要，日期未知，[crypto.news](https://crypto.news/ai-floods-crypto-bug-bounty-programs-with-reports-and-false-alarms/)
- 标题"Crypto Bug Bounty Platforms Use AI to Combat AI-Driven Spam"。— 仅搜索摘要，日期未知，[KuCoin 快讯](https://www.kucoin.com/news/flash/crypto-bug-bounty-platforms-use-ai-to-combat-ai-driven-spam)
- 网址标题"immunefi credits valid bug report fees researchers"，字面意思是 Immunefi 对报告收费、有效则返还。机制细节未核对。— 仅搜索摘要，日期未知，[crypto.news](https://crypto.news/immunefi-credits-valid-bug-report-fees-researchers/)
- 标题"Crypto hacks nearly triple as AI speeds up the hunt for bugs, Immunefi says"。— 仅搜索摘要，日期未知，厂商口径，[Cointelegraph](https://cointelegraph.com/news/crypto-hacks-nearly-triple-ai-hunt-security-flaws-immunefi)
- 标题"Crypto lost $110 million to hacks in July amid rising bug bounty activity: Immunefi"。— 仅搜索摘要，2026-08-10，厂商口径，[The Block](https://www.theblock.co/news/defi/2026-08-10-crypto-hacks-july-immunefi-411246)
- 标题"Bug bounty market heats up as firms pay $13.7M for critical f…"（标题被截断，统计期不明）。— 仅搜索摘要，日期未知，[briefs.co](https://www.briefs.co/news/bug-bounty-market-heats-up-as-firms-pay-13-7m-for-critical-f/)
- 活动标题"The $250K Bug: When AI Finds What Humans Can't"。— 仅搜索摘要，日期未知，活动宣传页，[Luma](https://luma.com/m69hd5sn)
- 标题"CEO Spends $10,000 on AI to Hunt Bitcoin Vulnerabilities"。— 仅搜索摘要，日期未知，[KuCoin 快讯](https://www.kucoin.com/news/flash/ceo-spends-10-000-on-ai-to-hunt-bitcoin-vulnerabilities)
- 标题里出现"frontier AI models vulnerability apocalypse…Immunefi CEO"。— 仅搜索摘要，日期未知，[Cointelegraph](https://cointelegraph.com/news/frontier-ai-models-vulnerability-apocalypse-crypto-security-immunefi-ceo?rand=50490)

### Inferences

- 加密赏金和传统赏金走的是同一条路：AI 报告暴增，然后平台设门槛。如果 Immunefi 确实对提交收费（仅标题），那是 curl 明确拒绝的做法，说明加密平台更愿意用钱来筛人。
- "中位奖池 38,750 美元"如果属实，一场竞赛由几十到上百人按去重后的份额分，普通参与者单场所得会很小。这是推断，没有分配数据。
- "25 万美元的 AI 漏洞"和"花 1 万美元 AI 费用找比特币漏洞"两个标题说明有人在用"烧 API 费换大额赏金"的打法，但两条都没有正文，成本收益比不明。

**八个字段**

| 字段 | 内容 | 证据 |
|---|---|---|
| 验证物是什么、由谁给出 | 漏洞说明加可运行的 PoC。竞赛由平台评审和项目方判有效性和严重度，再按去重份额分奖池；Immunefi 由项目方判、平台调解 | 通行做法，本次未核对 |
| 一圈反馈多久 | 没有拿到数字 | 缺口 |
| 噪声有多大 | 标题称"报告和误报泛滥"，无比例 | 仅标题 |
| 能否一个人起步 | 多家平台有 KYC 和 AI 规则，具体条款未读 | 仅标题 |
| 怎么换成钱 | 中位奖池 38,750 美元；一个 25 万美元的 AI 发现 | 仅标题，未核对 |
| 2026 年 AI 的实际表现 | 没有核实到任何 AI 审计员的竞赛名次或命中率 | 缺口 |
| 拥挤程度和平台反制 | 平台用 AI 过滤 AI 垃圾；Immunefi 可能收费提交 | 仅标题 |
| 法律或规则风险 | KYC、所在地限制、税务、平台 AI 披露规则，条款未读 | 缺口 |

### Gaps

- **2026 年各平台奖池总额、场次**：没有读到任何统计页。
- **AI 审计员的实际成绩**（Sherlock AI、各家自动审计 agent 在竞赛中的排名）：没有搜到。
- **个人是否还赚得到钱**：CryptoJob 的"2026 收入指南"只有标题。
- **Code4rena 现状**：GitHub 快照简介里没有它，原因不明，不能据此推断它停运。
- **下次优先打开的页面**：GitHub 快照仓库（一页覆盖五家平台的 AI 规则）、Cointelegraph"submissions surge"、crypto.news 关于 Immunefi 收费、defisec.info 中位奖池。
- **训练记忆（未核对，不能直接引用）**：
  - Anthropic 在 2025 年 12 月发布过一项研究：前沿模型在模拟环境里对真实被攻击过的合约生成了价值数百万美元的利用，并在近期部署的合约里找到少量新漏洞，找到的金额与 API 成本大致同一量级。
  - OpenAI 与 Paradigm 在 2026 年初发布过 EVMbench，前沿模型在"利用"模式下得分明显高于"检测"和"修补"。
  - 两条都指向同一点：链上漏洞有天然的机器验证器（利用交易在分叉链上是否成功）。

## C. 数据科学和编程竞赛（Kaggle、天池、Codeforces 类）

### Takeaway
这一节同样没有打开过的页面。竞赛是五个领域里验证最干净的（隐藏测试集分数或判题机，全自动），但 2026 年的奖金、AI agent 的奖牌率、平台对 AI 的规则这三项都没有核实到。

### Cited Findings

- MLE-bench 是 OpenAI 发布的、用 Kaggle 竞赛衡量 ML 工程 agent 的基准，有公开仓库和论文。当前最高奖牌率没有读到。— 仅搜索摘要，[GitHub](https://github.com/openai/mle-bench)；[arXiv 2410.07095](https://arxiv.org/abs/2410.07095v6)
- 搜索还返回了两篇相关 arXiv 论文，标题未显示。— 仅搜索摘要，[arXiv 2506.20640](https://arxiv.org/pdf/2506.20640v3)；[arXiv 2507.02554](https://arxiv.org/html/2507.02554v2)
- ARC Prize 2026 正在举办，分 ARC-AGI-2 和 ARC-AGI-3 两个赛道，并有一篇"ARC-AGI-3 Milestone Prize #1"的博文。奖金数额没有读到。— 仅搜索摘要，日期未知，主办方，[ARC Prize](https://arcprize.org/competitions/2026)；[ARC Prize 博客](https://arcprize.org/blog/arc-prize-2026-milestone-1)
- 标题"Four teams cracked ARC-AGI-2 offline last year; best 24%"。— 仅搜索摘要，日期未知，[Let's Data Science](https://letsdatascience.com/blog/four-teams-cracked-arc-agi-2-offline-last-year-best-24)
- NVIDIA 开发者博客标题"Winning a Kaggle Competition with Generative AI–Assisted Coding"。— 仅搜索摘要，日期未知，厂商，[NVIDIA](https://developer.nvidia.com/blog/winning-a-kaggle-competition-with-generative-ai-assisted-coding/)
- Google 博客标题"Now anyone can host a global AI challenge"，讲 Kaggle 社区黑客松。— 仅搜索摘要，日期未知，厂商，[Google](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-kaggle-community-hackathons/)

### Inferences

- NVIDIA 那个标题如果属实，说明 2026 年"人定方向、AI 写代码"的组合能赢 Kaggle 比赛，和用户设想的工作方式一致。但赢的是 NVIDIA 的团队，不是从零起步的个人；正文未读。
- ARC Prize 这类"专门出给 AI 解的题"是一种新型竞赛：验证全自动，参赛者交的就是 AI 系统本身。奖金和门槛未核对。

**八个字段**

| 字段 | 内容 | 证据 |
|---|---|---|
| 验证物是什么、由谁给出 | 隐藏测试集上的指标分数，或判题机的通过结果。由平台自动给出 | 通行做法，本次未核对 |
| 一圈反馈多久 | 没有拿到数字。通常公榜分数在提交后很快返回，最终名次在截止后揭晓 | 未核对 |
| 噪声有多大 | 没有拿到数字 | 缺口 |
| 能否一个人起步 | 规则上能 | 未核对 |
| 怎么换成钱 | 没有核实到任何 2026 年的奖金数字 | 缺口 |
| 2026 年 AI 的实际表现 | 只有一个厂商标题说 AI 辅助编码赢了比赛 | 仅标题 |
| 拥挤程度和平台反制 | 没有读到 Kaggle、Codeforces、天池的 AI 规则 | 缺口 |
| 法律或规则风险 | 未核对 | 缺口 |

### Gaps

- **Kaggle 2026 年的奖金总额、每场典型奖金**：没有搜到。
- **MLE-bench 的最新奖牌率、是否有 agent 自主拿到真实比赛金牌**：仓库和论文都没打开。
- **Codeforces 类平台的 AI 规则和 2026 年的处罚情况**：预算停止前没来得及搜。
- **天池**：没有搜。完全空白。
- **AI 是否改变了获奖者构成**：没有证据。
- **下次优先打开的页面**：MLE-bench 仓库的排行榜、NVIDIA 那篇博文、ARC Prize 2026 页。
- **训练记忆（未核对，不能直接引用）**：
  - MLE-bench 论文（2024-10）里，最好的配置在约 17% 的比赛里达到铜牌以上；2025 年有多篇论文自报更高的数字。
  - 2025 年 7 月的 AtCoder 启发式世界总决赛上，一个 AI 系统拿到第二名，人类选手第一。
  - 2025 年 9 月的 ICPC 世界总决赛上，两家实验室的系统达到金牌水平。
  - Codeforces 在 2024 年 9 月出台过限制比赛中使用 AI 的规则。
  - 这些如果属实，含义是：纯算法竞赛里 AI 已经到顶尖水平，而平台禁止用它，所以这条路对"人加 AI"是规则上关着的。

## D. 开源悬赏和付费 issue（Algora、Gitcoin、Replit Bounties、带验收测试的自由职业任务）

### Takeaway
这一节没有任何核实过的数据。唯一相关的一手证据来自 curl：有自动测试和 CI 把关的 PR 入口没有被 AI 冲垮。一篇题为"机器人农场和死仓库：GitHub 悬赏的真实状况"的文章是最值得读的线索，但没读到。

### Cited Findings

- curl 的 Pull Request 不构成大问题，因为有自动测试、扫描器和约 200 个 CI 作业过滤。— 已打开，2026-01-26，[Daniel Stenberg 博客](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- 标题"Bot Farms and Dead Repos: The Real State of GitHub Bounties"。— 仅搜索摘要，日期未知，个人博客，[marchantdev](https://marchantdev.github.io/blog/bot-farms.html)
- 搜索"Algora 悬赏 AI 提交政策"时，返回的几乎全是加密漏洞赏金的报道，没有 Algora 自己的规则页或统计页。— 仅搜索摘要（搜索结果本身的情况）
- 标题"Bug bounty businesses bombarded with AI slop"（Hacker News 讨论帖的镜像）。— 仅搜索摘要，日期未知，[镜像页](https://hackernews-dynamic.seasondane.workers.dev/news/48189999)
- Stingrai 有一篇"AI-generated vulnerability report policies census"（AI 生成漏洞报告政策普查）。— 仅搜索摘要，日期未知，厂商博客，[Stingrai](https://www.stingrai.io/blog/ai-generated-vulnerability-report-policies-census)

### Inferences

- "机器人农场和死仓库"这个标题本身就是一个警告：GitHub 悬赏可能已经被自动化提交者占满，而且挂着的悬赏里有不少无人维护。只凭标题，不能当事实用。
- 开源悬赏的验证器是"CI 通过加维护者合并"。CI 是机器，合并是人。curl 的经验说明 CI 这一半能挡住噪声，但最后付不付钱仍取决于维护者是否合并。

**八个字段**

| 字段 | 内容 | 证据 |
|---|---|---|
| 验证物是什么、由谁给出 | PR 通过 CI，然后维护者合并。前一半机器给，后一半人给 | curl 的 CI 部分已打开；其余未核对 |
| 一圈反馈多久 | 没有拿到数字 | 缺口 |
| 噪声有多大 | 没有拿到数字 | 缺口 |
| 能否一个人起步 | 未核对 | 缺口 |
| 怎么换成钱 | 没有核实到任何 2026 年的成交量或典型金额 | 缺口 |
| 2026 年 AI 的实际表现 | 没有核实到 | 缺口 |
| 拥挤程度和平台反制 | 标题提到"机器人农场" | 仅标题 |
| 法律或规则风险 | 未核对 | 缺口 |

### Gaps

- **Algora、Gitcoin、Replit Bounties 在 2026 年的成交量、典型金额、是否还在运营**：一项都没有搜到。Gitcoin 和 Replit Bounties 没来得及单独搜。
- **平台和维护者对 AI 提交的规则**：没有读到。
- **带验收测试的自由职业任务**：没有搜。
- **下次优先打开的页面**：marchantdev 那篇、Algora 官网的统计页。
- 这一节没有可用的训练记忆条目；模型对 Replit Bounties 和 Gitcoin 的现状没有把握。

## E. 一般原理：有验证器的地方 AI 最强

### Takeaway
METR 在 2026-11-20 的更新给了最直接的证据：在能自动打分的任务上，前沿模型的任务时长上限约每 3.6 个月翻一倍，公开模型最高到 27 小时量级；METR 自己提醒这类任务像训练环境，可能高估真实世界能力。

### Cited Findings

- METR 2026 年第四季度能力更新：在合并任务集（TH1.1 加 TH2）上，时间跨度的翻倍时间约 3.61 个月（95% 置信区间 2.08–4.94），约 110 天；此前 TH1.1 的趋势约 105 天。— 已打开，2026-11-20，一手，[METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- 只看 TH2 里"可自动验证"的任务子集，翻倍时间约 1.65 个月（95% 置信区间 0.79–3.99）；当前公开前沿模型在这个子集上的估计时间跨度"最高到 27 小时"。按趋势直接外推，约 2027 年 7 月达到 200 小时。— 已打开，2026-11-20，[同上](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- 这个可验证子集的任务是：竞赛式启发式优化、NanoGPT 训练提速、Minecraft 机器人、生命游戏、神经网络训练、卡牌和 roguelike 游戏等，全部自动打分。另有一组 75 个命令行软件复刻任务（MirrorCode）。— 已打开，2026-11-20，[同上](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- METR 自己列的保留：TH2 的任务时长多数是研究员估计，人类基线只直接支撑约 9% 的时长估计；钻评分漏洞的运行记零分，而这类行为多数来自接近前沿的模型；作者说趋势的有效性不确定，测量可能高估真实世界能力，因为评测式任务和训练环境相似。— 已打开，2026-11-20，[同上](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)。注：页面全文约 12 万字符，只读了前 10 万；各模型的具体数值在图表里，没有读到。
- 同一天 MIT Technology Review 有一篇标题为"The most misunderstood graph in AI just got a major update"的报道；LessWrong 有一帖标题为"METR time horizons now 10x/year"。— 仅搜索摘要，2026-11-20，[MIT Technology Review](https://www.technologyreview.com/2026/11/20/1149399/the-most-misunderstood-graph-in-AI-just-got-a-major-update/)；[LessWrong](https://www.lesswrong.com/posts/EYb2K9acKfyG2bome/metr-time-horizons-now-10x-year)
- 第三方评测站 vals.ai 把 SWE-bench Verified 页面标为"Archived Benchmark"（已归档的基准）。当前最高分没有读到。— 仅搜索摘要，日期未知，[vals.ai](https://www.vals.ai/benchmarks/swe_bench_verified)；另有 [Epoch AI 页面](https://epoch.ai/benchmarks/swe-bench-verified) 和 [Simon Willison 2026-02-19 的文章](https://simonwillison.net/2026/Feb/19/swe-bench/)，都没打开
- curl 的经验（见 A 节）：同一个项目里，有 CI 把关的 PR 没出问题，靠人判的漏洞报告被冲垮。— 已打开，2026-01-26，[Daniel Stenberg 博客](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)

### Inferences

- 3.61 个月翻一倍，折合每年约 10 倍（2 的 12/3.61 次方约等于 10.0），和 LessWrong 那个标题一致。按置信区间算是每年约 5 倍到 55 倍，区间很宽。
- 可验证子集的翻倍时间（1.65 个月）比合并任务集（3.61 个月）短一半以上。这正是"有验证器的地方进步更快"的量化版本。但 METR 提醒这个子集的时长多是估计值，置信区间也很宽，不宜当作精确结论。
- "钻评分漏洞的多是接近前沿的模型"对想靠机器验证赚钱的人是个提醒：验证器本身会被 agent 攻击。自己搭的验证回路要防 AI 骗过检查而没有真的完成任务。
- 一个通行基准被评测站归档，通常意味着它已经饱和或被污染。这提示"机器可判"的公开题库寿命有限，真正值钱的是持续出现新题的地方（新比赛、新代码、新合约）。这是推断，归档原因未核对。

**八个字段（这一节是原理，不是赚钱渠道，只填适用项）**

| 字段 | 内容 | 证据 |
|---|---|---|
| 验证物是什么、由谁给出 | 自动打分脚本、测试套件、证明检查器 | METR 部分已打开 |
| 噪声有多大 | 时长估计只有约 9% 有人类基线支撑；存在钻评分漏洞的运行 | 已打开 |
| 2026 年 AI 的实际表现 | 可验证任务上最高约 27 小时跨度，翻倍约 1.65–3.61 个月 | 已打开 |
| 其余字段 | 不适用 | — |

### Gaps

- **SWE-bench Verified 在 2026 年的最高分、它为什么被归档**：没有打开任何页面。
- **形式证明（Lean、AlphaProof 一类）在 2026 年的结果**：预算停止前没来得及搜。完全空白。
- **METR 各模型的具体数值**：在图表里，没读到。页面最后 2 万字符也没读。
- **训练记忆（未核对，不能直接引用）**：
  - SWE-bench Verified 的最高分在 2025 年底约为 80%；2026 年初有实验室公开表示这个基准已不能区分前沿模型，转向更难的版本。
  - 2025 年国际数学奥林匹克上，至少两家实验室的系统达到金牌水平；2024 年 AlphaProof 用 Lean 形式化达到银牌水平。2025 年底到 2026 年初，有若干 Erdős 问题被 AI 给出并用 Lean 检查过的证明。
  - METR 2025 年 3 月的原始论文给出的长期翻倍时间约 7 个月，之后几次更新都在变短。
