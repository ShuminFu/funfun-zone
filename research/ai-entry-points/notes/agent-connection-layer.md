# 给商家做 agent 连接层：来源笔记

2026-12-16 为报告“给商家做 agent 连接层”一节查的材料。问题有两个：银行都有支付接口，为什么还需要 PayPal 这类连接层；“先帮商家和个体数字化，再做 agent 连接层，让他们能被 agent 发现和调用”这个方向，个人有没有位置。

标“已打开”的读过原文（或原文的转载页）；标“仅搜索结果”的只看到标题和链接。

## PayPal 类比

| 来源 | 状态 | 要点 |
| --- | --- | --- |
| [PayPal 2026 年三季度财报](https://newsroom.paypal-corp.com/2026-10-27-PayPal-Reports-Third-Quarter-2026-Results)（2026-10-27，同期 SEC 8-K） | 已打开（8-K） | 总支付额 4871 亿美元，同比 +6%；活跃账户 4.4 亿，+0.6%；交易 68 亿笔，+7%；交易利润 39.5 亿美元，+2%；营收 85.8 亿美元，+2%。交易利润约为支付额的 0.8%。财报没有提到 agentic commerce |
| [腾讯新闻：支付宝发布 Token Pay 和 AI 钱包](https://news.qq.com/rain/a/20260526A0AEL400)（2026-05-26） | 已打开 | 支付宝把 AI 支付和二十年前的担保交易放在一起讲，重申“你敢付，我敢赔”，但没有写 agent 买错或被盗刷时的赔付范围和流程。AI 钱包管理的是对智能体的授权（预算、场景），不是资金。“AI 支付完成 3 亿笔”没有说明口径 |

类比里“双边网络、买家担保、统一结账、全网风控”四点是对支付中介角色的通行解释，没有为此单独找来源。

## 2026 年的格局

| 来源 | 状态 | 要点 |
| --- | --- | --- |
| [Stripe：与 OpenAI 推出 Instant Checkout 和 ACP](https://stripe.com/en-us/newsroom/news/stripe-openai-instant-checkout)（2025-09-29） | 已打开 | ACP 由 Stripe 和 OpenAI 共同开发、开源。首批是美国 Etsy 卖家，Shopify 的 100 多万商家“即将”接入。商家自己接单、扣款、交税、发货退货；不用 Stripe 的商家也能用 ACP。页面没写费用 |
| [OpenAI：Buy it in ChatGPT](https://openai.com/index/buy-it-in-chatgpt/)（2025-09-29） | 已打开 | 商家对成交订单付“一小笔费用”，没有比例。结果不收费排序，商家仍是卖方。只支持单件购买 |
| [Digital Commerce 360：OpenAI 调整结账计划](https://digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/)（2026-03-06） | 已打开 | Instant Checkout 从商品结果里撤出，移到商家自己的 ChatGPT app（Target、DoorDash、Instacart 等）。ACP 保留。没有商家数、转化率或费用 |
| [Modern Retail：ChatGPT 的 Instant Checkout 哪里出了问题](https://www.modernretail.co/technology/what-went-wrong-with-chatgpts-instant-checkout/)（2026-03-27） | 已打开 | 沃尔玛：聊天里直接买的转化率比跳出去买低约三倍；按单件结账把购物车拆成多单。Etsy：销量不大，但带来导流。大型专业零售商：缺库存、促销、会员和到店自提。Circana 分析师：零售商不愿交出顾客 |
| [Forrester：agentic commerce 的领头者退了一步](https://www.forrester.com/blogs/what-it-means-that-the-leader-in-agentic-commerce-just-pulled-back/)（2026-03-07） | 已打开 | 2025 年 12 月，美国在线成年人每月用 ChatGPT 搜商品的比例：Z 世代 35%、千禧一代 32%、X 世代 23%。2026 年 3 月美英加调查：常用答案引擎的人里，在引擎里直接买东西是最少用的用法。建议商家把答案引擎当一个渠道，保住结账环节和数据 |
| [Digital Commerce 360：Shopify 怎么做 agentic AI](https://www.digitalcommerce360.com/2026/08/06/how-shopify-is-approaching-agentic-ai-2026/)（2026-08-06，二季度财报会） | 已打开 | AI 带来的流量和订单同比涨到三倍；用 Catalog 结构化数据的 AI 搜索转化率是抓取数据的两倍；AI 订单 75% 来自头部 100 个品类之外；量相对总成交额“还很小”，没有给占比。Shopify 与 Google 共同制定 UCP，称每个商家都 UCP-ready。连接 Claude、ChatGPT、Perplexity 等 |
| [Google 商家帮助：UCP 结账](https://support.google.com/merchants/answer/16837055?hl=en) | 已打开 | 美国、加拿大、澳大利亚；早期访问，先填意向表。商家仍是卖方。页面没写费用 |
| [Google：Marketing Live 2026 的购物更新](https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live)（2026-05） | 上一轮读过这次发布的内容，这里的链接是之后搜到的 Google 官方博客页 | Universal Cart 跨零售商购物车；UCP 结账进入广告（Direct Offers、YouTube Shopping）；Merchant Center 增加 AI 曝光份额。没有商家数和费用 |
| [Visa：伙伴完成安全的 agent 交易](https://corporate.visa.com/en/sites/visa-perspectives/press-releases/visa-partners-complete-secure-agentic-transactions.html)（2025-12-18） | 已打开 | 100 多个伙伴，30 多个在沙盒开发，20 多个 agent 直接集成；完成“几百笔”真实交易。Trusted Agent Protocol 帮商家分辨正当 agent 和恶意爬虫。预计到 2026 年假日季有数百万消费者用 agent 购物 |
| [PayPal 开发者文档：Agentic Commerce Services](https://developer.paypal.com/agentic-commerce-services/about) | 已打开 | Agent Ready（让 AI 助手付款）和 Store Sync（商品可被发现、订单进商家系统）。要填表申请，不会自动开通。页面没写费用和争议处理 |
| [钛媒体：支付的下一场战争，在 Agent 里打响](https://www.tmtpost.com/8005970.html)（2026-05-28） | 已打开（上一轮） | 支付宝 AI 支付累计 3 亿笔，两个月新增约 2 亿笔，约九成来自千问；微信支付 4 月推出 AI 支付工具包；银联 4 月牵头 APOP，19 家机构；京东 AI付和 ClawTip。判断：支付公司怕被“通道化”，争的是默认信任层，KYC 变成 KYA |
| [新浪：商家智能体踊跃接入“阿宝”](https://cj.sina.com.cn/articles/view/1850649324/6e4eaaec02002gyq0)（2026-08-17） | 已打开（上一轮） | 没有 AI 能力的商家可以用“一站式智能托管”，把页面、商品和流程转成 Skill 或 MCP；蚂蚁数科 Agentar 有 200 多个商家技能包；1 万多项服务已接入；“部分开发需求已排到明年”。没有写第三方开发者费用 |
| [IT之家：支付宝 AI 开放平台开启邀测](https://www.ithome.com/0/973/400.htm)（2026-07-07） | 已打开 | 面向企业和服务商邀测；一次接入，经“阿宝”分发到手机助手、车机、IoT、第三方大模型应用和 AI 眼镜；零代码或低代码。提到服务商是生态伙伴，没写分成和费用 |
| [新浪转亿邦动力：淘宝闪购开放 MCP 能力](https://finance.sina.cn/tech/2026-08-05/detail-inimfshr4750491.d.html)（2026-08-05） | 已打开 | 面向服务商和自研系统商家；35 个 MCP Server，覆盖 15 个业务领域；可接 Claude Code、Codex、coze 等。工具列表免费，调用费与 API 一致，2026-07-01 起的优惠期内免收，截止时间未定。批量改价、改库存要商家二次确认，稳定 3 个月后可申请取消 |
| [中证网转载：美团 AI 应用亮相服贸会](https://finance.eastmoney.com/a/202609093869497461.html)（2026-09-09） | 已打开 | 智能掌柜服务超 130 万餐饮商家；“小团”覆盖 12 类需求，累计响应超 7 亿次。没写商家端是否对外部 agent 开放 |
| [新浪：酒旅头部商家接入“阿宝”](https://cj.sina.com.cn/articles/view/2311077472/89c03e6002002ny3m)（2026-09-12） | 已打开 | 携程、同程、锦江、大麦等接入；没写接入方式和效果数据 |
| [个人博客：把小企业网站做到 agent-ready](https://jwatte.com/blog/agent-ready-small-business-website.md)（2026-10） | 已打开 | 作者给十几个站点加了 llms.txt、A2A 卡片、只读 MCP 等，列了踩过的坑；检查 95 个知名域名，没有一个的 A2A 卡片能通过校验。没有流量、订单数据，也没有服务报价 |

## 没打开或没读到的

- [36氪：AI 替你自动下单](https://www.36kr.com/p/3926245102614662)：网站安全检测拦截，没有读到正文，没有绕过。
- [W3C 电商 agent 研讨会幻灯片](https://www.w3.org/2026/09/ecommerce-agents/slides/Amit_Handa.pdf)、[Visa agentic payments 长文](https://www.visa.com/en-us/thought-leadership/innovation/agentic-payments-from-the-ground-up)、[Digital Transactions：BigCommerce 接入 Stripe 的 agentic 套件](https://www.digitaltransactions.net/visa-predicts-agentic-commerce-will-be-mainstream-in-2026-bigcommerce-adds-stripes-agentic-commerce-suite/)：仅搜索结果。
- “agent-ready”代理服务的价格：搜到几家做这类服务的代理商页面（仅搜索结果），没有找到公开报价。

## 没有核实的

- 各平台给服务商的分成和对商家的收费：支付宝、PayPal、Google 的页面都没写；OpenAI 只说“一小笔费用”。
- agent 带来的订单占总订单的比例：没有一家给出。
- 支付宝“3 亿笔”的统计口径。
- 打分是根据以上证据做的判断，误差约 1 分，和报告其余部分一样。
