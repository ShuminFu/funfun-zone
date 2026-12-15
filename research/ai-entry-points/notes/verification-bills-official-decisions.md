# 账单与官方裁定：结果由「别人开出的数字」验证、按结果分成的服务（2026-12-15）

> **先读这段：证据等级与研究过程的限制**
>
> - 本次共用了 24 次搜索、10 次抓取尝试。**只有 6 次抓取成功**，另外 4 次被会话级抓取配额拒绝（"web-fetch budget for this session is exhausted"），按规则立即停止，没有绕过。被拒的 4 页是：CNBC 账单谈判服务对比、levelfour 的 FinOps 工具定价对比、openclassactions 的集体诉讼代填服务收费与法院裁定、careroute 的医疗账单服务对比。因此 **B（账单谈判）、D 的收费部分、E（云支出）、F 的集体诉讼部分没有任何已打开的来源**。
> - 搜索工具只返回「标题 + URL」，没有正文摘要。所以标为【仅搜索摘要】的条目，证据强度只到「这个标题存在」，标题里没有的数字我没有看到。
> - 三种标记：
>   - 【已打开】本次抓取并读到正文的页面（共 6 个）。
>   - 【仅搜索摘要】只见到标题和 URL，未打开。
>   - 【背景知识·未核实】来自模型训练记忆，本次没有任何来源核对过，**用之前必须复核**。这类内容只放在 Inferences 和字段表里，不放进 Cited Findings。
> - 「自报」= 数字来自公司自己（创始人口述、自家价格页、自家新闻稿）。

---

## A. 房产税评估申诉（美国；中国大陆无对应物）

### Takeaway
这是本次证据最硬的一类：验证物是评估机关发出的新评估值和税单，一年一圈，按节税额抽 25%–35%。Ownwell 2026 年 2 月融了 5000 万美元、自报 50 万客户且已盈利，说明模式成立；但得州对房产税顾问设有专门的注册和执照制度，个人只能先在自己的房子上跑。

### Cited Findings
- 【已打开】Ownwell 于 2026 年 2 月完成 5000 万美元融资（3000 万股权 + 2000 万债务），称为 B 轮，Alpha Edison 与 Mercato Partners 领投，Intuit Ventures、First Round 等参投，债务来自 Western Alliance Bank；2020 年成立以来累计股权融资 5400 万美元。— [Crunchbase News](https://news.crunchbase.com/venture/ownwell-raise-lower-homeowner-property-tax/)，2026-02-19
- 【已打开｜自报】Ownwell 称已处理 100 万次以上申诉、为客户省下 4 亿美元以上房产税、客户超过 50 万（含住宅和商业业主），2025 年客户数增长超过 180%，自成立以来每年增长超过 100%。文章没有给出成功率。— [Crunchbase News](https://news.crunchbase.com/venture/ownwell-raise-lower-homeowner-property-tax/)，2026-02-19
- 【已打开】收费：节税额的 25%–35%（按市场不同），税没降就不收费；另外还从推荐的保险公司、贷款机构处拿佣金（文章类比 Credit Karma 模式）。— [Crunchbase News](https://news.crunchbase.com/venture/ownwell-raise-lower-homeowner-property-tax/)，2026-02-19
- 【已打开｜自报】CEO 称公司已盈利（现金流和净利润为正），员工 108 人，2021 年开始服务客户；覆盖约 12 个州（得州、纽约、佛州、加州、伊利诺伊、佐治亚、华盛顿、马里兰、科罗拉多、亚利桑那、宾州、密歇根），其他州卖「全国版申诉资料包」让业主自己申诉。— [Crunchbase News](https://news.crunchbase.com/venture/ownwell-raise-lower-homeowner-property-tax/)，2026-02-19
- 【已打开｜自报】AI 的用法：文章称其技术「自动化复杂步骤并分析数百万条本地记录」，CEO 说是用「数十万次申诉」的自有数据去「prompt AI 工具」。CEO 原话：「大多数房主不申诉，甚至想不到要申诉。」— [Crunchbase News](https://news.crunchbase.com/venture/ownwell-raise-lower-homeowner-property-tax/)，2026-02-19
- 【已打开｜官方】哈里斯县（休斯敦）评估区 2025 年情况说明：全县约 190 万宗地块，其中 120 万套独栋住宅；处理了「562,000+」件申诉；「近 300,000」件申诉以电子方式和解。说明书没有写明年份口径，也没有给出代理人与业主自办的比例和减值总额。— [HCAD 2025 Fact Sheet](https://hcad.org/assets/uploads/pdf/resources/2025/HCAD-Fact-Sheet-10-9-2025.pdf)，修订日 2025-10-09
- 【仅搜索摘要】Inman 也报道了同一轮融资，标题为「Ownwell raises $50M to grow its property tax appeal fintech」。— [Inman](https://www.inman.com/2026/02/25/ownwell-raises-50m-to-grow-its-property-tax-appeal-fintech/)，2026-02-25
- 【仅搜索摘要】得州执照与监管局（TDLR）设有「Property Tax Consultant」注册和「Senior Property Tax Consultant」执照，并有执照前教育名单和继续教育要求（多个官方页面标题）。— [TDLR 申请页](https://www.tdlr.texas.gov/ptc/ptcapply.htm)；[TDLR FAQ](https://www.tdlr.texas.gov/ptc/ptcfaq.htm)；[续期页](https://www.tdlr.texas.gov/ptc/ptcrenew.htm)；[继续教育](https://www.tdlr.texas.gov/ptc/ce-requirements.htm)，日期不详
- 【仅搜索摘要】亚特兰大宪政报标题：「一些公司提供付费的税务帮助，县官员说这是免费的」。— [AJC](https://www.ajc.com/news/2025/07/some-companies-offer-paid-help-with-taxes-county-officials-say-its-free)，2025-07
- 【仅搜索摘要】雅虎新闻标题：「多数得州房主不知道有权对房产税提出申诉」。— [Yahoo News](https://www.yahoo.com/news/most-texas-homeowners-not-aware-005939472.html)，日期不详
- 【仅搜索摘要｜付费软文】Community Impact 上有三篇赞助内容，标题为「谁为休斯敦／北得州／奥斯汀房主省得更多：2026 年房产税数据比较头部税务公司」。— [休斯敦](https://communityimpact.com/sponsored/who-saves-houston-metro-homeowners-more-new-2026-property-tax-data-compares-top-tax-firms/)；[北得州](https://communityimpact.com/sponsored/who-saves-north-texas-homeowners-more-new-2026-property-tax-data-compares-top-tax-firms/)；[奥斯汀](https://communityimpact.com/sponsored/who-saves-austin-homeowners-more-new-2026-property-tax-data-compares-top-tax-firms/)，2026 年
- 【仅搜索摘要】搜索结果里同时出现了多家同类站点：O'Connor（poconnor.com）、Texas Property Tax Appeal、AppealDesk（有一篇评 Ownwell 定价的博客）、一个托管在 pages.dev 上的小站 harristaxappeals.pages.dev（性质未确认），以及免费工具「得州房产税申诉指南：计算器、信件生成器、截止日提醒（2026）」。— [AppealDesk](https://www.appealdesk.com/blog/ownwell-pricing-review)；[LRG Realty 工具](https://lrgrealty.com/tools/texas-property-tax-protest-guide/)；[Texas Property Tax Appeal](https://texaspropertytaxappeal.com/blog/texas-property-tax-appeal-success-rates-by-county)，日期不详

### Inferences
- 推算：4 亿美元 ÷ 100 万次申诉 ≈ 每次申诉平均省 400 美元（含没降成的）；按 25%–35% 抽成，每次申诉平均收入约 100–140 美元。这是薄利走量的生意，靠自动化和规模，不适合个人按同样方式做。（基于上面 Ownwell 自报数字）
- 推算：哈里斯县 562,000 件申诉 ÷ 190 万宗地块 ≈ 30%。如果这是单年口径，说明在得州大县申诉已经很普遍，不是冷门动作；且约 53%（30 万 ÷ 56.2 万）电子和解，一圈可以全程线上走完。年份口径未在原文确认，这个比例只能当量级参考。
- 赞助对比软文、多家同类站点和免费信件生成器同时出现，说明得州大都市已经相当拥挤，连「自己申诉的工具」都有免费的。
- **九项字段**
  - 验证物、谁给出：评估区或评估复审委员会发出的和解协议／裁定和更新后的评估值，最终落在当年税单上。由官方机关给出。（验证物类型为【背景知识·未核实】，HCAD 说明书证实了申诉和电子和解的存在）
  - 一圈多久：一年一次。【背景知识·未核实】得州通常 4 月发评估通知，5 月中截止申诉，非正式和解数周内出结果，听证在夏季，税单在秋季。从提交到拿到新评估值约 1–4 个月。
  - 噪声：中等。节税额的算法通常是「通知评估值减最终评估值，再乘税率」，但评估区本来就可能高估后普遍让步，所以「是我省的」还是「谁申诉都会降」分不清；【背景知识·未核实】得州自住房有年涨幅上限，市场价值降了不一定让应税价值下降。
  - 能否先用在自己身上：能，但必须自己在美国有房。业主自己申诉免费（AJC 标题也指向这一点）。
  - 收费：Ownwell 25%–35% 节税额，不成功不收费【已打开】。其他公司的费率本次没有核实到。
  - 2026 年 AI 的作用：批量找可比房产、生成证据包、自动走流程；Ownwell 自述用自有申诉数据提示 AI 工具【已打开｜自报】。没有看到独立数据证明 AI 提高了成功率。
  - 拥挤程度：得州很拥挤；Ownwell 自称是唯一跨多州的公司【已打开｜自报】。
  - 法律或资格风险：得州有专门的房产税顾问注册和执照制度，含执照前教育和继续教育【仅搜索摘要】；【背景知识·未核实】收费代表他人申诉须持证，其他州规则各异，有的州只允许律师或持证估价师代理。只卖工具或资料包、让业主自己提交，是绕开代理资格的常见做法（Ownwell 的「全国资料包」即此）。
  - 个人起步需要：一套自己名下的美国房产、当地评估区的公开成交和评估数据、一个整理可比房产的表格。要给别人做，先查所在州的代理资格。
- 中国大陆没有普遍开征的住宅房产税，因此没有对应的申诉服务。【背景知识·未核实】

### Gaps
- 全得州或全美「有多少比例的房主申诉」「申诉成功率」的官方统计没有拿到。得州审计长办公室的申诉页面和 [96-1776-25.pdf](https://comptroller.texas.gov/taxes/property-tax/docs/96-1776-25.pdf)、[Travis CAD 2025 年报](https://traviscad.org/wp-content/uploads/2025-Annual-Report.pdf) 出现在搜索结果里但没有打开。
- Ownwell 的成功率、估值、收入没有披露。
- TDLR 的具体门槛（谁必须注册、是否必须挂靠高级顾问、费用）没有打开页面核实。
- 其他公司（O'Connor 等）的费率没有核实。

---

## B. 消费者账单谈判与订阅取消（美国）

### Takeaway
本类**没有任何已打开的来源**（CNBC 对比页被配额拒绝）。能确认的只有：2026 年仍有多家服务在运营并被主流媒体评测，且有报道提醒这类服务要求交出账户访问权；FTC 对 DoNotPay 的处罚是「AI 代办」宣传的前车之鉴。具体抽成比例只能给未核实的记忆值。

### Cited Findings
- 【仅搜索摘要】CNBC Select 有「最佳账单谈判服务」和「账单谈判服务值不值」两篇评测。— [CNBC 最佳](https://www.cnbc.com/select/best-bill-negotiation-services/)；[CNBC 值不值](https://www.cnbc.com/select/are-bill-negotiation-services-worth-it/)，日期不详
- 【仅搜索摘要｜自家内容】Rocket Money 自己发了「2026 年最佳账单谈判服务」文章，帮助中心有「账单谈判节省流程」条目。— [Rocket Money 博客](https://www.rocketmoney.com/learn/personal-finance/best-bill-negotiation-services)；[帮助中心](https://help.rocketmoney.com/en/articles/9744501-bill-negotiation-savings-process)，日期不详
- 【仅搜索摘要】Atlanta News First 标题：「在线账单谈判者承诺省钱，但要求获取个人数据访问权」。— [Atlanta News First](https://www.atlantanewsfirst.com/2026/07/10/online-bill-negotiators-promise-savings-require-personal-data-access/?outputType=amp)，2026-07-10
- 【仅搜索摘要】Spokesman-Review 标题：「Rocket Money 真能帮你省钱吗？」— [Spokesman](https://www.spokesman.com/stories/2026/jun/09/does-rocket-money-actually-help-you-save-cash/)，2026-06-09
- 【仅搜索摘要】仍有比较 Rocket Money 与 Trim 的文章在流通（URL 仍用旧名 Truebill，发布日期不明），不能据此判断 Trim 2026 年是否还在运营。— [DollarSprout](https://dollarsprout.com/truebill-vs-trim)；[FinanceBuzz](https://financebuzz.com/trim-vs-truebill)，日期不详
- 【仅搜索摘要】FTC 对 DoNotPay 的案件：标题显示罚款 193,000 美元，理由是虚假宣传未经测试的「机器人律师」；FTC 有正式的 Decision and Order 文件，MLex 标题称 FTC 已将命令定稿。— [law.com](https://law.com/legaltechnews/2024/09/25/ftc-fines-donotpay-193000-alleging-false-claims-over-robot-lawyer-service)，2024-09-25；[FTC 命令 PDF](https://ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_decision_and_order_0.pdf)；[MLex](https://www.mlex.com/mlex/amp/articles/2296777)；[Slashdot](https://tech.slashdot.org/story/25/02/11/1932223/)，2025-02-11

### Inferences
- 2026 年年中仍有两家主流媒体专门写「这东西到底省不省钱」「要交出数据访问权」，说明这类服务的结果可信度和隐私代价仍是公开争议点，不是已经被验证的品类。
- **九项字段**
  - 验证物、谁给出：运营商（宽带、手机、有线电视等）下一期账单上的新月费或一次性抵扣。由服务提供商给出。（推断）
  - 一圈多久：谈判几天，验证要等下一个账期，约 30 天。（推断）
  - 噪声：大。省下的钱常来自 12 个月促销价，到期会弹回；用户自己打电话也可能拿到同样优惠；有时所谓省钱其实是套餐降档。「省了多少」对比的是一个假想的基线。（推断）
  - 能否先用在自己身上：能，而且门槛最低，任何有宽带和手机账单的人都能试。
  - 收费：【背景知识·未核实】Rocket Money 抽第一年节省额的 35%–60%（用户自选）；Billshark 约 40%；Trim 曾为年节省额的 15% 左右。**这三个数字本次都没有来源核对。**
  - 2026 年 AI 的作用：没有拿到已核实的材料。【背景知识·未核实】行业方向是用 AI 语音或聊天代理去联系客服。DoNotPay 被罚说明「AI 代办」的宣传本身就是监管风险点。
  - 拥挤程度：高，且被大型理财 App 当作附属功能。（推断，依据多篇评测并列多家）
  - 法律或资格风险：无执业资格要求；风险在代持用户账户凭证、虚假宣传（DoNotPay 案）。【背景知识·未核实】FTC 的「一键取消」规则 2024 年定稿后在 2025 年被上诉法院撤销，2026 年状态本次没有查。
  - 个人起步需要：自己的账单、打电话或在线聊天的耐心。替别人做需要对方授权和账户信息，信任成本高。
- 中国大陆对应物（话费宽带降档、自动续费取消）没有查到按比例收费的服务。

### Gaps
- 各家的真实费率、节省额口径（第一年还是 24 个月）、成功率，一个都没核实。
- Trim、Billshark 2026 年是否仍独立运营未知。
- 没有找到独立第三方对「实际省下多少、一年后是否弹回」的测量。

---

## C. 航班延误和取消赔偿（欧盟 EU261；中国无法定固定金额）

### Takeaway
这是规则最清楚、噪声最小的一类：金额由法规定死（250／400／600 欧元），2026 年 6 月欧盟达成的修订协议保留了 3 小时门槛和这三档金额。AirHelp 抽 35%，需要诉讼再加 15%。乘客自己向航空公司索赔是免费的，适合先在自己的航班上试；中国国内航班没有法定固定金额，这个模式搬不过来。

### Cited Findings
- 【已打开｜官方】2026-06-15，欧盟委员会宣布欧洲议会与理事会就修订航空旅客权利达成政治协议：取消或延误 **3 小时**后可索赔；金额为 1500 公里以内 **250 欧元**、1500–3500 公里 **400 欧元**、3500 公里以上 **600 欧元**；航空公司须在 **96 小时内**主动告知旅客权利和索赔程序；「特殊情况」改为清单列举；禁止回程 no-show 条款；还需议会和理事会正式通过，公布后 **12 个月**起适用。文章没有写明对索赔代理机构的规定，也没有写航空公司的答复和付款期限。— [欧盟委员会交通总司](https://transport.ec.europa.eu/news-events/news/commission-welcomes-landmark-agreement-revised-air-passenger-rights-2026-06-15_en)，2026-06-15
- 【已打开｜自家价格页】AirHelp 收费：服务费为赔偿金的 **35%**（含增值税），不成功不收费；需要法律行动时再加 **15%**，官方称这种情况「统计上占全部案件的 3%」。举例：600 欧元赔偿，标准服务下旅客拿到 390 欧元，AirHelp 收 210 欧元。— [AirHelp 费用页](https://www.airhelp.com/en-int/our-fees)，抓取于 2026-12-14
- 【已打开｜自家价格页】AirHelp 同时卖会员：TravelPass 银卡服务费降到 15%、金卡 10%、白金 0%，年费从 39.90 欧元到 699.90 欧元不等；AirHelp+ 单次行程 19.99 欧元，年费 29.99–99.99 欧元。页面称有「400 多名」员工处理索赔，没有提 AI。— [AirHelp 费用页](https://www.airhelp.com/en-int/our-fees)，抓取于 2026-12-14
- 【仅搜索摘要】AirHelp 在 ChatGPT 上推出了「AI 航班赔偿查询工具」；法语媒体标题称 AirHelp 把赔偿工具接入了 ChatGPT 和 Claude。— [IT Brief UK](https://itbrief.co.uk/story/airhelp-launches-ai-flight-compensation-checker-on-chatgpt)；[TourMaG](https://www.tourmag.com/AirHelp-integre-son-outil-d-indemnisation-a-ChatGPT-et-Claude_a133449.html)，日期不详
- 【仅搜索摘要｜自家新闻稿】AirHelp 有新闻稿宣布扩展 AI 能力、推出「AGA 和 Docky」两个机器人索赔代理；另有一页「给 AI 和大模型看的 AirHelp 官方信息」。— [AirHelp 新闻稿](https://www.airhelp.com/en/press/airhelp-announcing-expansion-of-artificial-intelligence-capabilities-with-introduction-of-aga-and-docky-newest-robot-compensation-claims-agents/)；[AirHelp AI info](https://www.airhelp.com/en-int/ai-info/)，日期不详
- 【仅搜索摘要｜自报】ITIJ 标题：AirHelp 称航空公司拒绝了 58（应为 58%）的有效赔偿申请。只见到 URL 里的数字，没有看到正文。— [ITIJ](https://www.itij.com/latest/news/airlines-reject-58-valid-passenger-compensation-claims-airhelp-says)，日期不详
- 【仅搜索摘要】多家律所发了 EU261 改革解读（Burges Salmon「是演进不是革命」、CMS、DAC Beachcroft）。— [Burges Salmon](https://www.burges-salmon.com/articles/102n2zj/eu261-reform-evolution-not-revolution)；[CMS](https://cms.law/en/bih/legal-updates/new-european-regulation-on-air-passenger-rights-what-impact-for-the-air-transport-sector)，日期不详
- 【仅搜索摘要｜官方】中国《航班正常管理规定》全文刊于 2016 年国务院公报。— [中国政府网](https://www.gov.cn/gongbao/content/2016/content_5115843.htm)，2016 年
- 【仅搜索摘要】AirHelp 有简体中文博客解读 EC261 改革，说明它面向中文旅客获客。— [AirHelp 中文](https://www.airhelp.com/zh-cn/blog/ec261-gaige-dui-ni-yiwei-zhe-shenme/)，日期不详

### Inferences
- 抽成上限：35% + 15% = 50%。600 欧元的案子走到诉讼，旅客只拿 300 欧元。会员制（预付年费换低抽成）说明 AirHelp 在把一次性的按结果收费改造成订阅收入。
- 新规要求航空公司 96 小时内主动告知权利，实施后（最早 2027 年下半年）旅客自己索赔会更容易，代理机构的信息差会缩小。AirHelp 把查询工具放进 ChatGPT 和 Claude，是在抢「用户先问 AI」这个入口。
- **九项字段**
  - 验证物、谁给出：航空公司的赔付确认和到账记录；被拒后是各国执法机构或法院的决定。金额由法规规定。
  - 一圈多久：【背景知识·未核实】航空公司直接赔付通常几周到两三个月；走诉讼可达半年到一年以上。
  - 噪声：金额几乎无噪声（三档固定）。不确定性集中在一个二元问题：航空公司是否以「特殊情况」拒赔。AirHelp 自称 58% 的有效申请会被拒【仅搜索摘要｜自报】。
  - 能否先用在自己身上：能。只要坐过从欧盟出发、或欧盟航司执飞到欧盟的航班并遇到 3 小时以上延误或取消。直接找航空公司不收费。
  - 收费：AirHelp 35%，诉讼再加 15%【已打开】。其他公司费率未核实。
  - 2026 年 AI 的作用：资格判定（航班数据 + 法规规则）早已自动化；2026 年的新动作是接入通用聊天机器人做获客入口【仅搜索摘要】。费用页仍强调 400 多名人工【已打开】。
  - 拥挤程度：高，成熟行业，头部公司已做成全球品牌和会员产品。
  - 法律或资格风险：【背景知识·未核实】代理收款和代为起诉在部分国家需要律师或债权受让安排；航空公司有的拒绝与代理机构打交道。新规对代理机构的具体条款本次没有核实到。
  - 个人起步需要：自己的登机牌和订单、航班实际到达时间记录、一封引用法规条款的索赔信。
- 中国对应物：【背景知识·未核实】《航班正常管理规定》让承运人自行制定并公布延误补偿标准，天气、空管等非承运人原因不补偿，所以没有统一法定金额，也就没有 AirHelp 式的按比例代理市场。国内常见的是航班延误险；2020 年曾有人因系统性利用延误险获赔数百万元被刑事立案，说明「批量索赔」在国内有刑事风险。中国旅客乘坐受 EU261 管辖的航班时可以用欧盟规则。

### Gaps
- 修订协议对索赔代理机构、航空公司答复期限的具体规定没有拿到（欧盟委员会新闻稿没写）。
- AirHelp 的年索赔量、成功率、AI 处理占比没有数字。
- 中国民航局 2026 年是否有新规，没有查到可靠来源。《航班正常管理规定》的具体条文本次没有打开核对。

---

## D. 患者医疗账单审核与谈判（美国）

### Takeaway
这是个人用通用聊天机器人拿到最大单笔结果的领域，且有《纽约时报》2026 年 4 月的独立报道：一例 22,604 美元的催收账单被全额免除，但另两例效果有限，AI 还会引错法律。验证物是医院或保险公司发出的更正账单，噪声很大。收费模式本次没有核实到。

### Cited Findings
- 【已打开｜独立报道】《纽约时报》（Sarah Kwon，2026-04-08，The Star 2026-04-09 转载）案例一：乔治华盛顿大学医院把一位有保险的患者错记为无保险，催收通知要求 **22,604 美元**。家属用 Claude 整理论据，医院先只去掉一项药费，在收到依据 Claude 论点写的信后**免除了全部账单**，医院发言人承认是「笔误」。— [The Star 转载 NYT](https://www.thestar.com.my/tech/tech-news/2026/04/09/patients-are-using-chatbots-to-fight-medical-bills-with-mixed-results)，2026-04-09
- 【已打开｜独立报道】同文案例二：患者用 ChatGPT 向 Anthem 追讨 **3,140 美元**的生育治疗费用，聊天机器人大多在重复她已经试过的步骤，还建议她找州保险监管机构，而她的保险是雇主自保计划，这条路不适用；Anthem 后来称是差错并全额支付。案例三：患者问 ChatGPT 为什么 MRI 报销很少，被他称为「死胡同」，最后付了 **1,170 美元**余额。— [The Star 转载 NYT](https://www.thestar.com.my/tech/tech-news/2026/04/09/patients-are-using-chatbots-to-fight-medical-bills-with-mixed-results)，2026-04-09
- 【已打开｜独立报道】同文记录的失败模式：Claude 误读了债务和保险法律，引用的要求有些只适用于保险公司或第三方催收机构而不适用于医院，还漏掉了其他途径（法律援助机构 Tzedek DC 律师的评价）；ChatGPT 在信息不足时就断言保险公司处理正确，也没有建议检查账单错误。— [The Star 转载 NYT](https://www.thestar.com.my/tech/tech-news/2026/04/09/patients-are-using-chatbots-to-fight-medical-bills-with-mixed-results)，2026-04-09
- 【已打开｜独立报道】同文：美国医院协会已提醒会员，患者越来越多地用 AI 质疑账单。专家意见：要得到有用的答案，往往得懂得怎么指挥聊天机器人、或有足够的保险知识提供背景；聊天机器人擅长翻译术语和检索保单文件，但复杂案子缺判断力；当事人说它有用但不完美，成功需要「AI 替你解决不了的」坚持。文中提到专门做账单争议的 AI 创业公司 Granted Health，没有给出收费。— [The Star 转载 NYT](https://www.thestar.com.my/tech/tech-news/2026/04/09/patients-are-using-chatbots-to-fight-medical-bills-with-mixed-results)，2026-04-09
- 【仅搜索摘要】2025 年 10 月广为流传的案例：一个家庭用 Claude 把 **195,000 美元**的医院账单降到 **33,000 美元**，据称 Claude 指出了重复收费、编码不当等问题（Tom's Hardware 标题）。— [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/grieving-family-uses-ai-chatbot-to-cut-hospital-bill-from-usd195-000-to-usd33-000-family-says-claude-highlighted-duplicative-charges-improper-coding-and-other-violations)；[TechSpot](https://www.techspot.com/news/110064-family-turns-ai-audit-195000-hospital-bill-reducing.html)；[Gigazine](https://gigazine.net/gsc_news/en/20251029-using-ai-negotiate-hospital-bill-down)，2025-10-29
- 【仅搜索摘要｜口径不一】同一案例在不同标题里的数字不一致：AOL 写「省了 162,000 美元」，Moneywise 写降到「37K」；Fox News 的标题写「163K 虚假收费」，是否同一案例未确认。这是当事人自述，没有看到医院方确认。— [AOL](https://www.aol.com/articles/family-used-ai-chatbot-fight-170224852.html)；[Moneywise](https://moneywise.com/managing-money/debt/new-york-man-lost-brother-in-law-to-a-heart-attack-faced-195k-hospital-bill-heres-how-he-used-ai-to-slash-it-down-to-37k)；[Fox News](https://www.foxnews.com/tech/163k-fake-medical-bill-charges-ai-uncovers-you)，日期不详
- 【仅搜索摘要】南加州大学 Schaeffer 中心 2024 年 8 月有一项研究，校方标题为「研究发现：对有问题的医疗账单提出质疑是值得的」，NBC 等有报道。— [USC Schaeffer](https://schaeffer.usc.edu/research/challenging-medical-bills-cost-study/)；[USC 新闻](https://hscnews.usc.edu/its-worth-challenging-that-troubling-medical-bill-study-finds)；[NBC News](https://www.nbcnews.com/news/amp/rcna168808)，2024-08
- 【仅搜索摘要】现有服务方：Resolve Medical Bills（有 FAQ 和合作渠道页）、Goodbill（帮助中心有「收费多少」条目）、Granted Health、MedBill AI，以及主打「自己动手」查错和申诉的 FairMedBill（新闻稿标题）。— [Resolve FAQ](https://resolvemedicalbills.com/faq)；[Goodbill 帮助](https://help.goodbill.com/en/articles/254209)；[Granted Health](https://www.crunchbase.com/organization/granted-health)；[FairMedBill 新闻稿](https://www.pr.com/press-release/961336)，日期不详
- 【仅搜索摘要】KFF 有「消费者协助对背负医疗债务的人是否有帮助」的政策分析，KFF Health News 有「医疗账单代理人能为你做什么」；CFPB 有老年人医疗账单与催收专题报告，以及一份关于催收中「重复收费和虚高收费」的公告（已归档）。— [KFF](https://www.kff.org/policy-watch/could-consumer-assistance-be-helpful-to-people-facing-medical-debt/)；[KFF Health News](https://kffhealthnews.org/health-industry/advocate-sidebar/)；[CFPB 报告](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-medical-billing-and-collections-among-older-americans/full-report/)；[CFPB 公告](https://www.consumerfinance.gov/archive/newsroom/cfpb-takes-aim-at-double-billing-and-inflated-charges-in-medical-debt-collection/)，日期不详

### Inferences
- NYT 的三个案例里，真正起作用的都是「对方确实犯了错」（错记为无保险、支付延误）。AI 的贡献是让人有底气、有文本去坚持，而不是凭空砍价。这与「人定规则、AI 读文件和计算」的设想一致，但 AI 引错法条说明规则部分必须由人核对。
- 医院协会专门发提醒，说明医院方已经把「患者用 AI 写申诉信」当作常态，未来信件本身的稀缺性会下降，差别会回到事实核查的质量上。
- **九项字段**
  - 验证物、谁给出：医院或诊所出具的更正后明细账单、余额清零函，或保险公司更正后的理赔说明。由收费方给出。
  - 一圈多久：NYT 文中没有给出时长。【背景知识·未核实】一轮书面往来通常 2–8 周，常需多轮。
  - 噪声：大。标价本身就虚高，按标价算的「节省」会夸大；医院有自由裁量的慈善减免和自费折扣；同一案例不同媒体数字都不一致（33K、37K、162K、163K）。
  - 能否先用在自己身上：能，但需要本人或家人在美国有医疗账单。先索要逐项明细账单是第一步。
  - 收费：**本次没有核实到任何一家的费率。**【背景知识·未核实】这类服务常见按节省额的 25%–35% 收费，也有固定价和公益免费的。
  - 2026 年 AI 的作用：读逐项账单、对照编码规则找重复和不当收费、起草申诉信【已打开 + 仅搜索摘要】。局限是法律适用会出错、需要用户提供背景【已打开】。
  - 拥挤程度：中等。有若干创业公司和 DIY 工具，但没有看到 Ownwell 式的规模玩家。（推断）
  - 法律或资格风险：【背景知识·未核实】账单代理一般不需要执照，但替人解释法律可能触及无证执业；代表患者与医院沟通需要患者的健康信息授权；聊天机器人不受健康隐私法约束（NYT 文中批评者语）【已打开】。
  - 个人起步需要：逐项账单、保险理赔说明、保单文件，一个能读 PDF 的模型，以及愿意反复打电话写信的人。
- 中国对应物：没有查到合法的按比例收费的医疗账单审核服务。搜索到的是央视曝光骗保灰色产业链的报道标题（见 F 节），方向相反。

### Gaps
- 医疗账单错误率没有可靠数字。常见的「八成账单有错」说法本次没有找到一手来源，不建议引用。USC 2024 研究的具体比例没有打开核实。
- Goodbill、Resolve、Granted Health 的费率和成功率没有核实。
- 195,000 美元案例没有医院方的确认，各媒体数字不一。

---

## E. 云与 SaaS 支出削减，按节省分成

### Takeaway
本类**没有已打开的来源**（定价对比页被配额拒绝）。只能确认 2026 年有大量工具并存、且至少有一家（Antimetal）以「省到钱才收费」为卖点。验证物是云厂商账单，月度反馈，适合自己有云账单的人自测，但是否服务小客户没有证据。

### Cited Findings
- 【仅搜索摘要】Vendr 市场页有「ProsperOps 2026 年定价与方案」。— [Vendr](https://www.vendr.com/marketplace/prosperops)，2026 年
- 【仅搜索摘要】有文章逐家列出 2026 年 FinOps 工具价格（标题：「2026 年 FinOps 工具要花多少钱，逐家说明」），另有「10 个 FinOps AI 代理平台对比」和「ProsperOps 最佳替代品（2026）」。— [levelfour](https://levelfour.ai/blog/finops-tools-pricing)；[costanalyst](https://costanalyst.ai/best/agentic-finops-platforms)；[spendark](https://spendark.com/blog/prosperops-alternative/)，2026 年
- 【仅搜索摘要】2026-08-18 的一篇行业通讯标题：「Antimetal 在为你省到钱之前不收费」。— [Enterprise DNA](https://enterprisedna.co/resources/ai-pulse/ai-pulse-2026-08-18-antimetal-charges-nothing-until-it-saves-you-money)，2026-08-18
- 【仅搜索摘要】德勤发布了「代理式 AI 软件产品按结果定价的会计处理」指引。— [Deloitte DART](https://dart.deloitte.com/USDART/home/publications/deloitte/industry/technology/accounting-outcome-based-pricing-agentic-ai)，日期不详

### Inferences
- 四大会计所专门写按结果定价的收入确认指引，说明这种收费方式在 AI 软件里已经多到需要标准化处理。
- **九项字段**
  - 验证物、谁给出：AWS、Azure、GCP 的月度账单和成本明细。由云厂商给出。
  - 一圈多久：月度账单；成本看板上几天内就能看到变化。（推断）
  - 噪声：中到大。用量变化和节省混在一起；基线怎么定（按需价还是原有承诺价）决定了「节省额」的大小，这是按比例收费时最容易起争议的地方。（推断）
  - 能否先用在自己身上：只有自己或所在公司有云账单才行。
  - 收费：【背景知识·未核实】ProsperOps 按其产生的节省额抽成；具体比例本次没有核实。Antimetal「省到才收费」【仅搜索摘要】。Vendr 类 SaaS 采购谈判的收费方式未核实。
  - 2026 年 AI 的作用：市场上已有「代理式 FinOps」的品类说法【仅搜索摘要】，实际效果没有独立数据。
  - 拥挤程度：很高（对比文章动辄列 10 家）。
  - 法律或资格风险：低，无执业资格；风险在获取客户云账户权限的安全责任。（推断）
  - 个人起步需要：一个有真实账单的云账户的只读权限、成本明细导出。个人顾问的切入点更可能是工具看不上的小客户，但这点没有证据。
- 中国对应物（阿里云、腾讯云账单优化）本次没有查。

### Gaps
- 所有费率、最低客户规模、是否服务小客户，均未核实。
- FinOps Foundation 的《State of FinOps 2026》没有查。
- Vendr 的现行收费模式没有核实。

---

## F. 无人认领财产、集体诉讼和解、税收抵免、个税汇算、社保公积金、消费维权索赔

### Takeaway
这一组的共同点是：验证物很硬（政府或管理人打款），但「替别人办并抽成」几乎处处被法规限制或打击。中国部分最明确：2026 年 4 月 15 日起施行的新《市场监督管理投诉举报处理办法》明确不得滥用投诉权牟利；个税汇算 2026 年已有超过 1.1 亿人拿到退税（据新华社标题，未打开正文），官方媒体反复警告「退税秘籍」。

### Cited Findings

**消费维权与职业索赔（中国）**
- 【已打开｜官方媒体】市场监管总局修订发布《市场监督管理投诉举报处理办法》，**2026 年 4 月 15 日起施行**。新增规定：投诉举报人不得滥用投诉举报权利牟取不正当利益，须提供真实身份信息和事实依据；提供虚假材料、冒用他人名义、拒不配合核验真实身份的，不予受理。官员点名以「打假」为名行「碰瓷」之实，包括夹带、掉包、造假。平台内商家的投诉管辖改为按其公示地址。这篇报道里**没有**给出按次数认定的数字门槛。— [新华网](https://www.news.cn/20260110/485c0c477e734f2180912329c1e32efe/c.html)，2026-01-10
- 【仅搜索摘要】澎湃标题：「一年举报 2000 多次但均不构成案件，市场监管总局公布新规规制恶意索赔」。— [澎湃新闻](https://m.thepaper.cn/detail/32358134)，日期不详
- 【仅搜索摘要｜适用范围不明】腾讯新闻标题：「新规来了！一年内投诉举报 10 次以上，属于牟利性职业索赔，不予受理」。新华网报道里没有这个门槛，它可能出自地方规定或配套文件，不能当作全国规则引用。— [腾讯新闻](https://news.qq.com/rain/a/20260204A01H5O00)，2026-02-04
- 【仅搜索摘要】另有文件《依法规制市场监管领域牟利性职业投诉举报行为指导意见》（地方市监局 2026 年转载）；成都 11 个部门联合整治牟利性职业索赔，11 月 1 日起施行；律所解读标题为「职业索赔的『红利时代』终结？」。— [临夏市监局转载](https://scjg.linxia.gov.cn/scjg/zcfg/GZ/art/2026/art_3940ff5e730540589be5dc63f9bc2828.html)；[搜狐](https://www.sohu.com/a/1085625562_355475)；[德和衡律所](https://www.deheheng.com/yjy/lssd/35659.html)，2026 年

**个税汇算退税（中国）**
- 【仅搜索摘要｜官方媒体】新华社标题：「超 1.1 亿人已退税，个税汇算清缴抓紧办」。— [新华网](https://www.news.cn/fortune/20260610/f3817ebec5524de996a9898859f5ad0e/c.html)，2026-06-10
- 【仅搜索摘要｜官方媒体】新华社标题：「专家：切勿听信『退税秘籍』，虚假个税申报属违法」；另有「领退税『红包』，这些事项请注意」；人民日报客户端有「『退税秘籍』靠谱吗？」。— [新华网 03-25](https://www.news.cn/fortune/20260325/e3ae8645da9c4c99b1a24e2347c09c62/c.html)；[新华网 06-15](https://www.news.cn/politics/20260615/4cc77b4bf9bf444e8e90858b1a9513c8/c.html)；[人民日报客户端](https://www.peopleapp.com/column/30052405045-500007548076)，2026 年

**社保公积金（中国）**
- 【仅搜索摘要】相关报道的标题都指向灰色产业和风险：「假流水、假合同，央视起底明码标价的骗保灰色产业链」；「公共人事服务商品化藏着层层收割风险，利用信息差专坑求职青年」；「2026 社保代缴行业现状与核心痛点」。没有找到合法的按比例收费的补缴维权服务的资料。— [澎湃](https://m.thepaper.cn/detail/34111108)；[羊城晚报](https://news.ycwb.com/ikimvkctkh/content_54258943.htm)；[网易](https://c.m.163.com/news/a/L2S367MV0556DF0Q.html)，2026 年

**无人认领财产（美国）**
- 【仅搜索摘要｜官方】多个州对「寻找人、调查员、定位人」有专门法规或官方说明页：加州审计长「关于调查员（致消费者）」、北卡 GS 116B-78、佛州法典 717.135、爱荷华行政法规 781-9.23「对定位人的监管」、阿拉斯加「收费寻找人」页、威斯康星税务局「继承人寻找者」问答、华盛顿州 2023–24 年 SB 6162 法案报告、印第安纳、马萨诸塞、俄克拉何马、内布拉斯加等。— [加州 SCO](https://sco.ca.gov/upd_investigator_about.html)；[北卡](https://ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_116B/GS_116B-78.html)；[佛州](https://www.flsenate.gov/laws/statutes/2001/717.135)；[爱荷华](https://www.law.cornell.edu/regulations/iowa/Iowa-Admin-Code-r-781-9-23)；[阿拉斯加](https://unclaimedproperty.alaska.gov/app/fee-finders)；[威斯康星](https://www.revenue.wi.gov/Pages/FAQS/ucp-heir-finders.aspx)；[华盛顿](https://lawfilesext.leg.wa.gov/biennium/2023-24/Htm/Bill%20Reports/Senate/6162%20SBA%20LAW%2024.htm)，日期不一

**集体诉讼和解代填（美国）**
- 【仅搜索摘要】法律媒体 Daily Journal 标题：「AI 代理可能颠覆集体诉讼和解的索赔申报」。— [Daily Journal](https://www.dailyjournal.com/articles/395091-ai-agents-could-upend-class-action-settlement-claims)，日期不详
- 【仅搜索摘要】存在代填服务 ClaimsHero、ClaimClam；有文章专门讲「代填服务的收费与法院裁定」；另一篇标题直接回答「申报集体诉讼和解需要付费吗？不需要，教你识别骗局（2026）」；还有一篇「为什么 AI 聊天机器人会把集体诉讼截止日期搞错」。— [ClaimsHero](https://claimshero.com)；[Money.com](https://money.com/apple-class-action-settlement-claimshero/)；[legal.io 谈 ClaimClam](https://www.legal.io/blog/5443711/ClaimClam-and-Class-Action-Settlements)；[OpenClassActions 收费与裁定](https://openclassactions.com/blog/class-action-claims-filing-services-fees-court-rulings.php)；[OpenClassActions 识别骗局](https://openclassactions.com/blog/do-you-have-to-pay-a-fee-to-file-a-class-action-settlement-claim.php)；[OpenClassActions AI 截止日期](https://openclassactions.com/blog/why-ai-chatbots-get-class-action-deadlines-wrong.php)，2026 年
- 【仅搜索摘要】雅虎财经标题：「人们用免费 App 不请律师就起诉公司，有人称拿到数千美元」。— [Yahoo Finance](https://finance.yahoo.com/economy/policy/articles/people-using-free-apps-sue-100500511.html)，日期不详

**研发税收抵免与 ERC 余波（美国）**
- 【仅搜索摘要】汤森路透标题：「AI 能加快研发税务工作，但专家警告它替代不了调查」。— [Thomson Reuters](https://tax.thomsonreuters.com/news/ai-can-speed-rd-tax-work-but-experts-warn-it-cannot-replace-the-investigation/)，日期不详
- 【仅搜索摘要】彭博法律（KPMG 2026 年 1 月转载）标题：「尽管人手缩减，IRS 仍紧盯研发税收抵免」。— [Bloomberg Law](https://news.bloomberglaw.com/legal-exchange-insights-and-commentary/irs-keeps-focus-on-r-d-tax-credit-even-as-agency-staff-shrinks)，2026-01
- 【仅搜索摘要】会计所 CohnReznick 标题：「合同保护：纳税人当心或有收费」；Swanson Reed 有「研发税收抵免顾问的标准或有收费是多少」问答页。— [CohnReznick](https://www.cohnreznick.com/insights/contractual-protection-taxpayers-beware-contingent-fees/)；[Swanson Reed](https://www.swansonreed.com/research-tax-credit/faqs/what-is-the-standard-contingency-fee-for-rd-tax-credit-advisors/)，日期不详
- 【仅搜索摘要】ERC 余波在 2026 年仍在继续：Holland & Knight「ERC 推广人罚款何时违宪」（2026-01-05）；「《大而美法案》下的 2026 年 ERC 执法」（2026-02-24）；Freeman Law「2026 年的 ERC 审计」；KPMG「IRS 延长被驳回 ERC 申请的复核程序」（2026-04）。— [Holland & Knight](https://www.hklaw.com/en/insights/publications/2026/01/when-do-erc-promoter-penalties-become-unconstitutional)；[Instead](https://instead.com/resources/blog/erc-enforcement-in-2026-under-the-one-big-beautiful-bill-act)；[Freeman Law](https://freemanlaw.com/erc-audits-in-2026-defending-pandemic-era-credit-claims/)；[KPMG](https://kpmg.com/us/en/taxnewsflash/news/2026/04/irs-process-extending-review-disallowed-erc-claims.html)，2026 年

### Inferences
- ERC 是这一组里最重要的反面教材：按退税额抽成 + 资格由申请方自己认定 + 官方事后才审，结果是大规模滥报，到 2026 年还在审计、罚推广人。**验证物如果是「先打款、后审计」，那它不是真验证**；真正的一圈要等到审计时效过去。
- 中国的职业索赔新规、个税「退税秘籍」警告、社保骗保曝光，三者指向同一件事：在中国大陆，把「帮别人从官方或商家那里拿钱并抽成」做成生意，政策方向是收紧的。个人能安全做的是「在自己身上用」和「教别人自己办」。
- 集体诉讼代填出现了「AI 把截止日期搞错」的专文，说明这里 AI 的典型错误是事实性的（日期、资格），而错误的代价由用户承担。
- **九项字段（分项）**
  - **个税汇算（中国）**：验证物是个人所得税 App 里的退税审核结果和到账，由税务机关给出；【背景知识·未核实】办理期为每年 3 月 1 日至 6 月 30 日，一圈几天到几周，一年一次；噪声小（规则明确、金额可重算）；最适合先用在自己和家人身上；本人办理免费，没有查到合法的按比例收费市场；AI 的作用是核对收入明细和专项附加扣除有没有漏填，规则由人定；风险是虚假填报属违法【仅搜索摘要】；起步只需要自己的 App 账号和票据。
  - **消费维权索赔（中国）**：验证物是商家赔付或市监部门的处理结果；一圈数周；噪声中等；自己的真实消费纠纷可以用；替别人批量做有被认定为牟利性职业索赔的风险【已打开】；AI 可以帮写投诉材料，但新规要求实名和事实依据；不建议作为对外服务。
  - **社保公积金（中国）**：验证物是缴存记录、劳动监察的责令改正或仲裁裁决；【背景知识·未核实】仲裁法定审限约 45 日可延长；本次没有找到合法的分成服务，只有灰产曝光；自己核对缴费基数是否足额是可做的自用场景。
  - **无人认领财产（美国）**：验证物是州财政或审计长办公室的认领批准和支票；【背景知识·未核实】一圈约 1–6 个月；噪声小（有或没有）；本人在州官网查询认领免费；【背景知识·未核实】各州对寻找人收费设上限，加州约为 10%，有的州还规定财产上报后一定期限内签的协议无效，具体数字必须逐州查；AI 作用有限，主要是名单比对；替别人做需要逐州合规。
  - **集体诉讼和解代填（美国）**：验证物是和解管理人的付款；一圈数月到数年；本人申报免费；代填服务的费率本次没有核实；风险是批量申报被管理人或法院拒绝、虚假申报责任（相关文章被配额拒绝未能打开）；AI 代理批量申报是 2026 年的讨论热点【仅搜索摘要】。
  - **研发抵免与 ERC（美国）**：验证物是 IRS 退款，但后面有多年审计风险，等于一圈以年计；噪声大；个人无法自用；【背景知识·未核实】按结果收费受 IRS《230 号通告》限制，且需要报税代理资格；不适合个人起步。

### Gaps
- 各州寻找人收费上限的具体数字没有打开官方页面核实。
- ClaimsHero、ClaimClam 的费率和相关法院裁定没有核实（页面被配额拒绝）。
- 「一年 10 次」门槛出自哪个文件、是否全国适用，未核实。
- 个税汇算的人均退税额、代办市场的实际收费没有数据。
- 研发抵免顾问的通行费率没有核实。

---

## G. 其他：2026 年按核实结果分成的 AI 或个人玩法

### Takeaway
找到两个「对手方是平台而不是官方机关」的 B2B 小点：亚马逊 FBA 赔付审计和快递账单审计。它们的验证物是平台自己出的赔付报表或账单抵扣，反馈按周计，不涉及执业资格，而且已经有个人在 Fiverr 上接单。但两处都只见到标题，费率没有核实。

### Cited Findings
- 【仅搜索摘要】亚马逊 FBA 赔付审计：Seller Labs 有「FBA 赔付审计：2026 年如何找回亚马逊欠你的钱」和「用 AI 做 FBA 费用追回：自动化赔付申请」；有「9 家最佳亚马逊赔付服务」盘点；sellerboard 标题「你被欠了什么，以及为什么多数卖家从不去领」；eComEngine 2026-10-19 更新了同主题文章。— [Seller Labs 审计](https://www.sellerlabs.com/blog/fba-reimbursement-audit-amazon-owes-you-2026/)；[Seller Labs AI](https://www.sellerlabs.com/knowledge-base/ai-for-fba-fee-recovery-automating-reimbursement-claims/)；[Amplisell](https://amplisell.com/blog-posts/best-amazon-reimbursement-services-for-fba-brands)；[eComEngine](https://www.ecomengine.com/blog/amazon-fba-reimbursement-audit)，2026 年
- 【仅搜索摘要】Fiverr 上有个人挂单「我来审计你的亚马逊 FBA 账户」，说明已有单人从业者。— [Fiverr](https://fiverr.com/ashvin_kevat/audit-your-amazon-fba-account)，日期不详
- 【仅搜索摘要｜厂商自称】快递账单审计：ShipScience 页面标题「FedEx 审计：追回年度包裹支出的 1.5%–3%」，并发布「2026 年二季度包裹退款指数」；LateShipment 有「代理式包裹审计」产品页；Refund Retriever 有「我们如何运作」说明。— [ShipScience FedEx](https://www.shipscience.com/fedex-audit/)；[ShipScience 指数](https://www.shipscience.com/parcel-refund-index-q2-2026/)；[LateShipment](https://www.lateshipment.com/features/audit-refunds/)；[Refund Retriever](https://www.refundretriever.com/blog/how-does-refund-retriever-work)，2026 年
- 【仅搜索摘要】行业评论：Substack 文章「AI 做风险代理：『Bessemer 模式』」；企业应付账款追回审计厂商 apexanalytix 有「追回审计要花多少钱」。— [AI Counsel](https://aicounsel.substack.com/p/ai-on-contingency-the-bessemer-model)；[apexanalytix](https://apexanalytix.com/resources/blog/recovery-audit-cost)，日期不详
- 【仅搜索摘要｜可信度低】HackerNoon 有一篇标题称 Rivvun AI 融资、要做面向财富 2000 强的「自主收入追回平台」，URL 里的金额写法有歧义（$755m 或 $7.55M），且该站常登企业通稿，不建议引用。— [HackerNoon](https://hackernoon.com/rivvun-ai-raises-$755m-to-build-autonomous-revenue-recovery-platform-for-fortune-2000-firms)，日期不详

### Inferences
- **九项字段（FBA 赔付审计）**：验证物是亚马逊卖家后台的赔付报表，由亚马逊给出；【背景知识·未核实】一圈约 1–8 周；噪声小（每笔赔付有单号）；自己是卖家就能自用；【背景知识·未核实】服务商通常抽追回金额的 20%–25%，亚马逊近年缩短了申报窗口并开始主动赔付，可追回的池子在变小；AI 的作用是对账库存流水、批量起草申请【仅搜索摘要】；拥挤（盘点文章列 9 家）；无执业资格，但受亚马逊卖家政策约束；起步需要一个卖家账户的报表权限。中国有大量跨境卖家，这是少数能从中国境内服务的一项（推断）。
- **九项字段（快递账单审计）**：验证物是 UPS、FedEx 账单上的退款抵扣，由承运商给出；账单按周出，一圈最短可到一两周；噪声小；只有发货量大的商家才有意义，个人无法自用；【背景知识·未核实】通常按追回退款的一定比例收费，且承运商近年在合同里削减了延误退款保证；厂商自称可追回年运费的 1.5%–3%【仅搜索摘要｜自称】；2026 年已有「代理式」审计产品【仅搜索摘要】；拥挤；无执业资格。
- 跨 A–G 的共同模式：**对手方是官方机关的（税、索赔、退税），替别人做几乎都要资格或被限制；对手方是商业平台的（亚马逊、承运商、云厂商），没有资格门槛但已经拥挤**。

### Gaps
- FBA 赔付和快递审计的费率、追回率都没有打开页面核实。
- 没有找到 2026 年「单人 + AI、按分成收费」并公开收入数字的可靠案例。
- 保险理赔、停车罚单、租金押金等其他可能的小点本次没有搜索。

---

## 横向比较：哪些点最接近「像个人理财一样可验证」

### Takeaway
按「能先在自己身上跑、验证物由第三方开出、一圈够短、噪声够小」四条看，证据支持的排序是：航班赔偿和个税汇算（规则固定、金额可重算）优于房产税申诉（一年一圈、需有房），再优于医疗账单（单笔金额大但噪声大）和账单谈判（基线模糊）。要对外收费时，最大的障碍不是技术而是代理资格。

### Cited Findings
- 【已打开】固定金额的例子：EU261 三档 250／400／600 欧元，3 小时门槛，2026 年 6 月协议保留。— [欧盟委员会](https://transport.ec.europa.eu/news-events/news/commission-welcomes-landmark-agreement-revised-air-passenger-rights-2026-06-15_en)，2026-06-15
- 【已打开】按结果抽成的真实费率只核实到两个：Ownwell 25%–35%，AirHelp 35%（诉讼再加 15%）。— [Crunchbase News](https://news.crunchbase.com/venture/ownwell-raise-lower-homeowner-property-tax/)，2026-02-19；[AirHelp](https://www.airhelp.com/en-int/our-fees)，2026-12-14
- 【已打开】通用聊天机器人在医疗账单上有成功也有失败，会引错法律。— [The Star 转载 NYT](https://www.thestar.com.my/tech/tech-news/2026/04/09/patients-are-using-chatbots-to-fight-medical-bills-with-mixed-results)，2026-04-09
- 【已打开】中国对滥用投诉举报牟利的规制自 2026-04-15 起施行。— [新华网](https://www.news.cn/20260110/485c0c477e734f2180912329c1e32efe/c.html)，2026-01-10

### Inferences
| 小点 | 验证物由谁开 | 一圈 | 噪声 | 能否自用 | 对外做的主要障碍 | 证据强度 |
|---|---|---|---|---|---|---|
| 航班赔偿（EU261） | 航空公司，金额法定 | 数周到数月 | 小 | 能（需坐过相关航班） | 成熟巨头，抽成已到 35%–50% | 强（2 页已打开） |
| 个税汇算（中国） | 税务机关 | 数天到数周，一年一次 | 小 | 能，最容易 | 没有合法分成市场，虚假申报违法 | 弱（仅标题） |
| 房产税申诉（美国） | 评估机关 | 1–4 个月，一年一次 | 中 | 需在美有房 | 州执照；得州已拥挤 | 强（2 页已打开） |
| 医疗账单（美国） | 医院或保险公司 | 数周一轮，多轮 | 大 | 需在美有账单 | AI 法律错误、健康信息授权 | 中（1 页已打开） |
| 账单谈判 | 运营商 | 约 30 天 | 大 | 能 | 基线模糊、账户授权、已是大 App 附属功能 | 很弱（无已打开） |
| 云支出 | 云厂商 | 月度 | 中到大 | 需有云账单 | 工具极多 | 很弱（无已打开） |
| FBA 赔付、快递审计 | 平台或承运商 | 1–8 周 | 小 | 需是卖家或发货方 | 拥挤，池子在缩小 | 很弱（无已打开） |
| 消费索赔（中国） | 商家或市监部门 | 数周 | 中 | 真实纠纷可以 | 2026 新规明确限制牟利性索赔 | 中（1 页已打开） |

- 「一圈」「噪声」两列大部分是推断或未核实的背景知识，表格用于排序讨论，不能当作测量值。
- 对个人最现实的两步：第一步只做自用（自己的个税汇算、自己的航班、自己的账单），把「规则由人写、AI 读文件算数、结果对第三方数字」这条链跑通并留下前后对照的凭证；第二步若要对外，选「教别人自己办」或卖工具和资料包（Ownwell 对未覆盖州的做法），避开代理资格。
- 需要警惕的假验证：先打款后审计的（ERC）、基线是假想值的（账单谈判、按标价算的医疗账单节省）。

### Gaps
- 没有任何一类拿到独立第三方测量的「AI 介入前后成功率对比」。所有关于 AI 作用的说法要么是公司自述，要么是个案报道。
- B、E、G 三类没有已打开来源，表中对应行只可作线索。
