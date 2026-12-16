# Supply side: do merchant platforms already make small merchants "agent-ready" by default?

Research date: 2026-12-16. Budget used: 25 web searches, 15 fetches (1 fetch failed: bigcommerce.com).
Legend: **opened** = page fetched and read (via the fetch tool's summary); **search only** = seen only as a title/URL in search results, content not verified.
All dates are the page's own date unless noted. Fetch summaries were produced by a small model reading the page; figures quoted below are as that summary reported them.

---

## Bottom line

1. **Western platforms now do it by default, for free, for their own merchants.** Shopify (default ON, opt-out), Square (US restaurants auto-enrolled, no fee), Wix (site MCP, NLWeb, llms.txt generated automatically) and WooCommerce (Abilities API in WordPress core; agent payments via Stripe Link "on by default") all ship an agent interface without the merchant building anything. Booking marketplaces (Fresha, Booksy, Resy) plug their whole merchant base into ChatGPT, Claude and Google at once.
2. **What the defaults do not cover is quality.** In an independent test of 122 Shopify stores (SEJ, Oct 2026), 89 answered an MCP tool list and 74 completed a checkout test, but **0 of 122** passed all nine purchase-decision checks. The policy tool answered a shipping-cost question for 0 of 88 stores. The gaps are merchant data and policy (shipping rules, cancellation, pickup, delivery dates), not plumbing.
3. **In China, the platforms build the pipes but hand the last mile to 服务商 and merchants.** Alipay's AI open platform offers "一站式智能托管" (turns a merchant's pages, products and service flows into Skills/MCP), charges no technical or channel fee for now and gives 60% of the standard payment rate to merchants who join. Alipay says merchant demand is so high that "部分开发需求已经排期到明年". It also says there is **no unified commission or revenue-share standard for service providers yet**. 淘宝闪购's 35 MCP servers (Aug 2026) are for merchant operations and are explicitly aimed at ISVs/服务商, not at consumer ordering.
4. **Implication for the "make merchants agent-ready" idea:** a plain "connection layer" for Shopify, Wix, Woo or Square merchants is being commoditised by the platforms. What is left is (a) data and policy completeness work on top of the defaults (small-ticket audits; many freelancers already sell these), (b) merchants on legacy or custom stacks (but Shopify's free Agentic plan targets exactly these), and (c) China, where Alipay, 淘宝闪购 and others explicitly rely on 服务商 and demand is backlogged, though payment to 服务商 is not standardised.

---

## 1. Shopify

### 1a. Agentic Storefronts / Shopify Catalog (opened)
- Source: Shopify News, "agentic commerce momentum", **2026-03-24**. https://shopify.com/news/agentic-commerce-momentum (opened)
  - Agentic Storefronts give "out-of-the-box" access to **ChatGPT, Microsoft Copilot, AI Mode in Google Search, Gemini app**, managed in Shopify Admin.
  - Products "become discoverable in ChatGPT **by default** via Agentic Storefronts", with no separate integrations or apps.
  - Fees: ChatGPT has "no transaction fees beyond standard processing rates".
  - Numbers: "millions of merchants" can sell to ChatGPT users; "billions of products"; "thousands of merchants are already selling in Microsoft Copilot"; "select brands" on AI Mode and Gemini. No order or sales numbers.
  - Perplexity and Claude are not mentioned.
- Source: ALM Corp, "Shopify enrolls store new AI shopping channels", **2026-10-08** (modified 2026-11-20). https://almcorp.com/news/shopify-enrolls-store-new-ai-shopping-channels/ (opened; third-party, not verified against Shopify)
  - Eligible stores are **auto-enrolled** in each new AI channel. Admin > Sales channels > Agentic has "Allow Shopify to manage for me", **ON by default**. Turning it off reveals switches for Catalog access, auto-enrolment of new storefronts and direct checkout. Catalog sharing can take up to 7 days to stop.
  - Channels named: Meta ("Muse", enrolled 2026-09-08), Google AI Mode and Gemini (US stores with Merchant Center), Microsoft Copilot (US), ChatGPT, and an "Other channels" row that the article says includes Perplexity.
  - Direct checkout ON by default for Meta, Google and Copilot. ChatGPT sends buyers to the store's own checkout.
  - Fees: none as of Sept 2026 beyond normal processing. The article reports Meta expects "a very small cut" over time.
  - Other: Shopify AI-referred sessions +197% YoY in Q2 2026 (as reported by the article). No store counts.
- Search only: Shopify community thread "Not allowed to Opt-out of Generative AI 'Agentic Storefronts'" (https://community.shopify.com/t/600746/1) suggests some merchants could not opt out (content not verified). Agentic Storefronts Supplemental Terms, "Last updated: January 12, 2026" (https://www.shopify.com/legal/agentic-storefronts-supplemental-terms), not opened. Modern Retail 2026-03-12: purchases coming inside ChatGPT via Agentic Storefronts "as OpenAI retreats on Instant Checkout" (https://www.modernretail.co/technology/shopify-says-purchases-are-coming-inside-chatgpt-through-agentic-storefronts-as-openai-retreats-on-instant-checkout/), search only.

### 1b. Per-store MCP / UCP endpoint (opened)
- Source: Shopify dev docs, Storefront Catalog MCP. https://shopify.dev/docs/agents/catalog/storefront-mcp (opened; no page date; implements **UCP spec version 2026-08-25**)
  - Endpoint: `https://{storedomain}/api/ucp/mcp`.
  - Tools: `search_catalog`, `lookup_catalog`, `get_product`, `search_locations`, `lookup_locations`.
  - No API key or OAuth. Each request must carry `meta.ucp-agent.profile` (URL of the agent's UCP profile). The returned tools depend on the agent's declared capabilities.
  - The page does not say whether the endpoint is on for every store automatically.
- Source: Shopify dev docs, "Migrate from Storefront MCP". https://shopify.dev/docs/apps/build/storefront-mcp/servers/storefront (opened; no dates)
  - The old catalog and cart tools on `https://{shop}/api/mcp` **have been removed** and replaced by UCP at `/api/ucp/mcp`: Catalog MCP, Cart MCP (`create_cart`, `get_cart`, `update_cart`, `cancel_cart`), Checkout MCP (requests must be authenticated or signed), Ask MCP (`ask_business` for policies/FAQ). The Customer Accounts MCP is unchanged.
  - No mention of Shopify approving agents. No deprecation date on the page.
- Search only: "Shopify Stores are Getting WebMCP" (nekuda substack), https://nekuda.substack.com/p/breaking-shopify-stores-are-getting; Shopify dev "web-mcp" doc, https://shopify.dev/docs/api/web-mcp.md.

### 1c. Shopify Agentic plan (opened)
- Source: Shopify Help Center. https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-agentic-plan (opened; no date on page)
  - For brands **not** on Shopify (legacy or custom platforms): add products to Shopify Catalog and sell via agentic storefronts in AI channels and the Shop app, with no Shopify online store.
  - "No monthly subscription fee". The merchant pays Shopify Payments or third-party processing fees on agentic checkouts. No commission is mentioned.
  - Target users per the page: businesses on legacy or custom platforms "without heavy development"; businesses that don't want to connect to each channel individually.
  - **Relevance:** this is Shopify offering, free, the "connection layer for merchants who aren't on Shopify" that an individual might otherwise sell.

### 1d. Independent test: are Shopify defaults good enough? (opened)
- Source: Search Engine Journal, Bill Hunt, "Your store is agent-ready by default: we tested 122 Shopify stores", **2026-10-14**. https://searchenginejournal.com/your-store-is-agent-ready-by-default-we-tested-122-shopify-stores/591767 (opened)
  - 122 leading Shopify stores, probed Aug to Sept 2026.
  - 89/122 answered a standard MCP tool listing. 89/122 served agents.md, but 83 were near-identical Shopify templates and only 5 were written by merchants.
  - 74 live checkout tests (stores exposing UCP) all succeeded on create, read and cancel.
  - Policy tool answers: return window 70/88; **shipping cost to Boston 0/88**; cancellation 2/88; used or open-box returns 5/88. No arrival estimate on any of the 74 checkouts. All 93 UCP fulfillment declarations listed shipping only, no pickup.
  - **0/122 passed all nine purchase-decision checks**. The best reached 7/9. No store exposes post-purchase cancel, change or return tools.
  - The article recommends merchant action (set rules in admin, delivery dates, structured data, replace default agents.md) but **does not recommend hiring anyone**. It says the gaps are owned by fulfillment, ops and legal teams.
  - Note: the article's curl example uses `/api/mcp`, while Shopify's docs say catalog and cart tools moved to `/api/ucp/mcp`. The difference is probably timing; not resolved.

## 2. WooCommerce (opened)
- Source: WooCommerce "Agentic commerce is here" (German locale page; modified **2026-11-19**). https://woocommerce.com/de/agentic-commerce/ (opened)
  - **Agent payments with Stripe Link: Live.** Agents paying with Link can check out on any card-accepting store with "no setup". "On by default" with Stripe for WooCommerce and WooPayments.
  - **Abilities API: Live**, "built into WordPress core", lets agents read what the store can do.
  - **MCP: Beta**, reads products and orders. Requires WooCommerce 10.9+ and WordPress 6.9. The page doesn't say whether it is on by default.
  - **UCP (Google): coming soon. ACP (Stripe Agentic Commerce Suite, native checkout): coming soon.**
  - Google for WooCommerce syncs to Merchant Center ("visible to Google AI").
  - The page names no specific AI surfaces. No fees stated. No adoption numbers. It references an IDC study sponsored by WooCommerce (no figures on page).
- Search only: many third-party WordPress.org plugins fill the gap (UCPhub for WooCommerce, Agentic Commerce for WooCommerce, wpmr agentic checkout, SDX AI Readiness Toolkit, Agentomise, "Universal Commerce Protocol (UCP) for WooCommerce"), e.g. https://wordpress.org/plugins/ucphub-for-woocommerce/. WooCommerce dev blog "AI & Agentic Commerce in WooCommerce" 2025-10-03 (older). "Stripe's Agentic Commerce Suite launching with WooCommerce support from day one" (woocommerce.com). WooCommerce IDC study post, July 2026: "AI agents are already shopping — and most merchants aren't ready" (https://woocommerce.com/de/posts/idc-study-woo-july2026/).
  - **Relevance:** Woo is the most fragmented and self-hosted. It is the most plausible Western niche for paid setup, but core is closing the gap (Link live, MCP beta, UCP/ACP coming).

## 3. BigCommerce / Commerce.com (search only; fetch of bigcommerce.com/agentic-commerce failed with a client error)
- Search-only titles:
  - "Commerce Unlocks Agentic Checkout Within AI-Powered Discovery Platforms", 2025-10-29 (older): https://www.nasdaq.com/press-release/commerce-unlocks-agentic-checkout-within-ai-powered-discovery-platforms-2025-10-29
  - "Commerce Supports Universal Commerce Protocol, Plans to Offer Buying Directly Across Google's AI Surfaces": https://www.nasdaq.com/press-release/commerce-supports-universal-commerce-protocol-plans-offer-buying-directly-across
  - "Commerce enables BigCommerce merchants to integrate UCP across Google Search including AI Mode and the Gemini app": https://finviz.com/news/432505/...
  - "Feedonomics Unlocks Agentic Discovery with Agentic Catalog Exports", 2026-04-27: https://www.nasdaq.com/press-release/feedonomics-unlocks-agentic-discovery-agentic-catalog-exports-2026-04-27
  - "Commerce and Cloudflare Bring AI Shopping Assistants to BigCommerce Merchants' Online Stores with WebMCP", 2026-10-21: https://www.globenewswire.com/news-release/2026/10/21/3385458/0/en/index.html
  - "BigCommerce partners with Stripe to support new Agentic Commerce Suite"; "Commerce announces integration with PayPal's Store Sync".
- Not verified: default vs opt-in, fees, merchant counts. Feedonomics is historically a paid feed-management service, so agentic catalog exports may be a paid add-on (unverified).

## 4. Wix (opened)
- Source: Wix Help Center, "About Wix Agentic Commerce Services" (updated **2026-11-19**). https://support.wix.com/en/article/about-wix-agentic-commerce-services (opened)
  - Provides: **Site MCP server** (agents look up products, business details, blog posts, **services**); **NLWeb** conversational endpoint ("automatically configured" on eligible sites); **auto-generated llms.txt**; schema.org JSON-LD (Product, Offer, MerchantReturnPolicy); **PayPal Agentic Commerce Services** checkout (products "may automatically become eligible"; beta; US stores, PayPal, USD only; no digital or subscription products); **Meta** agentic commerce (not automatic, the merchant must connect it); AI Visibility Overview analytics.
  - Surfaces named: ChatGPT, Gemini, Perplexity, Claude (Claude only in the visibility tool). Copilot and Google AI Mode are not named. UCP/ACP are not named on this page.
  - No fees mentioned. No opt-out instructions.
- Search only: "Wix WebMCP: Making your site ready for AI agents" (https://support.wix.com/en/article/wix-webmcp-making-your-site-ready-for-ai-agents); "About the Wix WebMCP" (dev.wix.com).

## 5. Squarespace (search only; weakest evidence)
- Only third-party results were found: eesel.ai "ChatGPT for Squarespace: the store connector, what it can't do, and 3 other routes" (https://www.eesel.ai/blog/chatgpt-for-squarespace) and xpay.sh merchants/squarespace. **No official Squarespace agentic-commerce announcement found** in the budget. Could not verify any default agent endpoint.

## 6. Square (opened)
- Source: Square press release, "Square Introduces New ChatGPT and Claude Integrations…", **2026-07-01**. https://squareup.com/us/en/press/claude-chatgpt-integrations (opened)
  - A ChatGPT app and a Claude plugin (branded "Order by Cash App" in links). Consumers discover restaurants, browse menus and order. Orders flow into the seller's Square Online Ordering, POS and KDS.
  - **Eligible sellers are enrolled automatically**: "no setup, work, or fees". The page says sellers are "opted in".
  - Scope: **US Food & Beverage sellers with an activated Square Online Ordering profile** only. Retail and appointments are not mentioned.
  - Fees: no additional marketplace commission on AI-channel orders.
  - Numbers: Square serves 4.5M+ sellers. No count of enrolled sellers or AI orders.
  - Upcoming: Alexa+ integration; co-developing **UCP for local food ordering** with Google.
- Search only: "Square Expands its Agentic Platform with Squaremates" (https://squareup.com/press/introducing-squaremates); Square Developer "Run your whole business with the agent you already use" (seller-side MCP, https://developer.squareup.com/au/en/agents); squareup.com/us/en/ai/agentic-commerce; VentureBeat "restaurants can now accept orders placed directly from ChatGPT and Claude thanks to Square's new low-fee, no-setup integration".

## 7. GoDaddy (search only)
- Results are about **Agent Name Service (ANS)**, a trusted naming and identity registry for AI agents, plus an ANS Marketplace, an ANS API and a LegalZoom partnership for the "open agentic web". Airo.ai is GoDaddy's AI site builder and agents for small businesses.
  - https://www.barchart.com/story/news/36699135/godaddy-s-new-ans-marketplace-tells-you-which-ai-agents-you-can-trust
  - https://finviz.com/news/342162/godaddy-and-legalzoom-partner-to-support-open-agentic-web
  - https://godaddy.com/ai-for-small-businesses
- **Not found:** any evidence that GoDaddy auto-generates a merchant-facing MCP, UCP or catalog feed for GoDaddy-hosted stores. Unverified.

## 8. Restaurant and booking software

### OpenAI's ChatGPT reservation spec (opened)
- https://developers.openai.com/apps-sdk/guides/restaurant-reservation-conversion-spec (opened; no publication date; sample token `sync_2026_03_10`)
  - The contract for "partner plugins" in ChatGPT's **Reserve** flow. **Beta, approved partners only**; apply via a ChatGPT merchants form.
  - Partners supply a paginated **business feed** that ChatGPT indexes. Discovery is by fuzzy name and location matching plus deduplication. `refresh_availability` is optional.
  - No partners are named on the page. It does not say what individual restaurants must do. The structure implies **platforms** (holding many restaurants) are the integrators.
- Search only: Resy "Launches Reservations in ChatGPT" (https://blog.resy.com/newsroom/resy-launches-reservations-in-chatgpt/); momenticmarketing "ChatGPT restaurant reservations 2026-08"; Android Authority "ChatGPT restaurant reservations and waitlists"; a ChatGPT "Restaurant reservations" plugin page.

### Toast (search only)
- "Toast unveils an array of new AI agents for restaurants" (NRN), mainly operator-side agents. "Toast Google Ask Maps integration" (https://pos.toasttab.com/news/toast-google-ask-maps-integration). Restaurant Business: "restaurant delivery coming to ChatGPT". No verified Toast ChatGPT or Claude ordering app, default status or fee.

### OpenTable (search only)
- An OpenTable blog post (https://www.opentable.com/blog/?p=152599, title not shown); "OpenTable joins OpenAI's Operator research preview" (2025, older). The OpenTable MCP servers found are **third-party** (Composio, Apify, mcpservers.org, anythingmcp). Not verified whether OpenTable is an official ChatGPT Reserve partner.

### Fresha (opened)
- Fresha blog "fresha-ai-booking-growth", **2026-02-24**. https://www.fresha.com/blog/fresha-ai-booking-growth (opened)
  - Bookings referred from Gemini, ChatGPT and Claude. A Google booking integration covers Gemini, Search and Maps.
  - **AI-referred bookings growing 50% month-on-month.** In APAC, LLMs (Gemini etc.) are 25% of online booking referrals. 30,000+ partner businesses use the Google booking integration monthly (1.2M+ appointments/month). 140,000+ businesses on Fresha; ~30M appointments/month.
  - The page doesn't say whether enrolment is automatic. No AI-specific fee stated (Fresha marketplace has new-client economics; the page cites a "median 9x ROI").
- Search only: "Fresha becomes first beauty and wellness marketplace to launch bookings via ChatGPT and Claude", Business Wire **2026-08-04** (https://www.businesswire.com/news/home/20260804452505/en/); CX Network "Fresha goes conversational with native Claude and ChatGPT integration".

### Booksy, Mindbody, Calendly (search only)
- Booksy: "Booksy ChatGPT Plugin: Turn AI Search Into Instant Bookings" (https://biz.booksy.com/blog/booksy-new-plugin-inside-chatgpt); "Get Booked with AI Search" feature page (https://biz.booksy.com/features/ai-search); "Booksy … Google AI Mode Integration". Default status and fees not verified.
- Mindbody: "AI Concierge" (https://www.mindbodyonline.com/en-gb/business/ai-concierge) appears to be a business-side AI receptionist. No verified ChatGPT or Claude consumer integration.
- Calendly: "Calendly MCP: Let AI tools manage scheduling on your behalf" (https://www.calendly.com/blog/mcp-server); "The Calendly app in ChatGPT is here" (community). These appear to be for the account owner's own assistant, not discovery by strangers' agents. Not verified.

## 9. China

### 支付宝 AI 开放平台 / 阿宝 / 智能托管 (opened, two articles)
- 新浪财经/证券之星, **2026-08-17**: "支付宝:商家智能体踊跃接入'阿宝',部分开发需求已排到明年". https://cj.sina.com.cn/articles/view/1850649324/6e4eaaec02002gyq0 (opened)
  - 阿宝 = Alipay's "super service agent", in test since early June 2026. **10,000+ services AI-adapted** across 8 scenarios (travel, dining, culture and tourism, government services, …).
  - Merchant routes: merchants without AI ability use **"一站式智能托管"**, which converts pages, products and service flows into **Skills/MCP** units; merchants with existing AI capability build and orchestrate their own agents; Ant 数科 **Agentar** ecosystem edition offers 200+ skill packs, template-based custom development and one-click access to 阿宝.
  - **"部分开发需求已经排期到明年"**: demand since the AI dev platform launched in July 2026.
  - Incentive plan ("首发智能经营激励计划"): free token compute (stated as 1亿 Token per person), payment fee reduction, transaction token subsidies, 57 atomic business capabilities free. The page doesn't say whether this targets 服务商.
  - The page doesn't explicitly mention 服务商 building for merchants, and doesn't say whether hosting is on by default.
- 腾讯新闻, published **2026-08-19** (event 08-17): "国内首个智能体跨端互联协议发布,智能体加速商业化,商家支付费率打6折". https://news.qq.com/rain/a/20260819A02QVC00 (opened)
  - **AHA protocol** (multi-agent cross-device interconnection): interaction (capability description), agent interconnection (connection and identity), device perception and execution.
  - **Merchants joining the agent platform get 60% of the standard payment rate (费率六折).** No duration stated. **No extra technical-service or channel fee for now**; free for individual developers; transaction and token subsidies.
  - **服务商: "尚未形成统一的佣金及分润标准"**; Alipay's strategy is "先做大市场". 服务商 are listed as one of the parties without a defined role.
  - Merchants onboarding: McDonald's, Luckin. 5 phone makers (>70% share), 16 carmakers.
  - Comparison: **豆包 hotel-order comprehensive fee rises from 8% to 12% on Aug 20** (as reported), i.e. AI-entry platforms are starting to charge commission.
- Search only: "一次接入、多端分发!支付宝 AI 开放平台开启邀测" (10jqka, 2026-07-07); "'AI付'后支付宝上线'AI收' 个人开发者可0费率使用" (eastmoney, 2026-04-28); "支付宝发布全栈智能体商业底座" (10jqka, 2026-08-17).

### 淘宝闪购 开放平台 MCP (opened)
- 腾讯新闻, **2026-08-05**: "淘宝闪购开放MCP能力接入AI经营工具". https://news.qq.com/rain/a/20260805A08ROK00 (opened)
  - **35 MCP servers across 15 business scenarios** (products 8, orders and fulfilment 4, finance 4, plus reviews and marketing). Bulk price change, list and delist, sell-out, order and delivery tracking, refund claims, chain settlement.
  - **Merchant operations, not consumer ordering.** Aimed at **服务商 (ISVs) and self-built-system merchants**. Developers build a relay layer on their own server. Existing app credentials and merchant authorisations carry over (no re-authorisation). Example: "AI店长助手" daily reports and anomaly alerts.
  - Fees not mentioned.
  - **Relevance:** the platform explicitly expects ISVs to build the AI tools. This is a 服务商 opportunity, but on the operations side, not consumer discovery.
- Search only: "千问+淘宝闪购+微盟:AI搜索直达交易闭环" (bilibili, https://www.bilibili.com/read/cv44859670) suggests Qwen → 淘宝闪购 / 微盟 merchant transaction loop. Not verified.

### 美团 (search only)
- "美团发布商家AI助手'妙手到店餐饮版',面向全国餐饮商家开放" (新华网 **2026-11-19**, https://www.xinhuanet.com/tech/20261119/8d40fd52fedf405dbb5570b86a309f29/c.html); "美团持续落地AI全场景应用 超百万商家解锁智能经营新模式" (eastmoney **2026-09-09**); "美团升级餐饮数字化服务…用AI做好门店经营" (新华网 2026-12-02); "'小美'、元宝互通,是在为微信智能体打样?" (钛媒体, https://www.tmtpost.com/8012736.html). The headlines suggest Meituan itself provides merchant-side AI and connects its consumer agent 小美 to Tencent 元宝, so Meituan merchants reach agents through Meituan, not individually. **Meituan open-platform MCP for third parties was not found.** Fees not verified.

### 微信 / 微信小店 / 微信支付 / 元宝 (search only)
- "元宝、京东AI Agent正式打通小程序生态" (eastmoney **2026-07-15**); "你的店铺被AI推荐了吗?元宝×京东打通的不仅是体验,是流量入口" (10jqka 2026-07-15); "AI 支付和微信支付是什么关系?微信支付正在为 AI 智能体搭建怎样的交易通道?" (人人都是产品经理, https://www.woshipm.com/ai/6510003.html); "微信,静悄悄地AI化" (界面). Not verified: whether 微信小店 merchants get an automatic agent interface, or any fee.

### 抖音生活服务 / 豆包 (search only)
- "电商之后是团购,豆包不想只陪用户聊天" (36氪, https://www.36kr.com/p/3835941302580354); "豆包吃下抖音,炼出AI电商" (钛媒体); 虎嗅 2026-09-28 article. These suggest 豆包 is adding 抖音 e-commerce and 团购 inside the assistant (platform-internal supply, so merchants reach it via 抖音). Not verified. See also the 豆包 hotel fee 8%→12% above.

### 有赞 / 微盟 (search only)
- "2026有赞春季发布会:AI进入效果时代,重构商家增长逻辑" (中新网 **2026-05-22**, https://www.chinanews.com.cn/cj/2026/05-22/10626290.shtml). 微盟: only via the bilibili 千问+淘宝闪购+微盟 piece. **Not verified** whether 有赞 or 微盟 expose per-merchant MCP or agent endpoints, or their pricing.

## 10. Adoption data on "agent-ready" merchants
- Opened: SEJ 122-store Shopify test (above). 89/122 (73%) answered an MCP tool list; 74 checkouts all worked; 0/122 passed the full purchase-decision set.
- Search only (titles; numbers inside not verified):
  - technologychecker.io, "Agentic Commerce Statistics 2026: How Many Stores Are Ready?": https://technologychecker.io/blog/agentic-commerce-statistics-insights
  - dev.to/ucptools, "93% of UCP profiles are broken: here are the 3 failures that matter most": https://dev.to/ucptools/93-of-ucp-profiles-are-broken-here-are-the-3-failures-that-matter-most-1n37
  - ppc.land, "Only 26 sites have implemented UCP and the big names aren't among them" (date unknown, probably early 2026, before Shopify's rollout): https://ppc.land/only-26-sites-have-implemented-ucp-and-the-big-names-arent-among-them/
  - Aido Lighthouse via agilebrandguide, "Why 98% of enterprise e-commerce sites are unready for AI-driven purchasing"; "98% of ecommerce sites cannot complete an AI-driven transaction"
  - originality.ai "UCP agentic commerce adoption dashboard"
  - PayPal "What merchants really think about agentic commerce" (Agentic Commerce Pulse report)
  - dev.to/benjifisher "The state of agentic commerce April 2026 / May 2026"
  - WooCommerce/IDC July 2026 "most merchants aren't ready"

## 11. Agencies and freelancers selling "agent-ready" setup (search only; no prices seen)
- Shopify App Store: "agentready-4" app (https://apps.shopify.com/agentready-4)
- Contra: "Agentic commerce readiness audit for your Shopify store" (https://contra.com/s/FrE7QNXF-agentic-commerce-readiness-audit-for-your-shopify-store)
- Upwork: "AEO/GEO and Agentic Commerce readiness audit" (https://www.upwork.com/services/product/marketing-an-aeo-geo-and-agentic-commerce-readiness-audit-2089282003305869814)
- Fiverr: "audit your AI visibility on ChatGPT, Gemini and Perplexity"
- WebToffee: "Agentic Commerce Readiness Services for WooCommerce and Shopify" (https://www.webtoffee.com/services/agentic-commerce/)
- 1Digital Agency, AI Advantage Agency (has a /pricing page), Attract Group "agent-readiness", Digital Applied ("Agentic SEO audits delivered in 72 hours"), First Page Sage
- eCommerce Fastlane: "AI Visibility Services for Shopify Brands: What a Fixed Scope Project Actually Buys (2026)"
- xpay.sh "agent-ready index"
- **No public prices verified** (fetch budget exhausted). The existence of Fiverr, Upwork and Contra listings suggests a crowded, low-ticket audit market.

---

## Could not verify (budget or access)
- BigCommerce: default vs opt-in, fees (official page fetch failed).
- Squarespace and GoDaddy: no evidence of an automatic merchant agent endpoint found.
- Toast, OpenTable, Mindbody: whether official consumer-agent ordering or booking exists, and whether it is default.
- Booksy and Fresha: whether all merchants are auto-included, and fees on AI bookings.
- Shopify: whether `/api/ucp/mcp` is on for every store (docs silent; SEJ found 89/122 respond). Opt-out issues (community thread unread). Meta "Muse" detail from a single third-party article.
- China: 有赞, 微盟, 微信小店, 抖音生活服务, 美团 MCP and agent-interface specifics and fees. Duration of Alipay's 六折. Whether 服务商 are paid by Alipay or merchants, and at what price.
- Any number for the share of all small merchants with a working agent endpoint (only Shopify sample data verified).
- Public agency prices for "agent-ready" packages.
