# How AI agents discover, choose and rank merchant interfaces (as of 2026-12-16)

Research notes. Budget used: 24 web searches, 18 fetches (1 failed).
Labels: **opened** = I fetched and read the page (via a summarising fetch tool, so quotes are as reported by that tool);
**search only** = I saw only the title/URL in search results, not the content. Search results returned titles only (no snippets),
so search-only items carry only what the title/URL says.

---

## 1. ChatGPT

### Merchant onboarding (shopping)
- **chatgpt.com/merchants** (opened; no publication date; footer "2015–2026"; fetched copy 2026-12-14)
  - Merchants apply via a form; earlier applicants are on a waitlist. Shopify and Etsy sellers are "already integrated" and need no application.
  - Feeds can be sent via SFTP, APIs, commerce platforms or feed providers; must "meet OpenAI's specifications".
  - "There are no fees on purchases that start in ChatGPT." Checkout happens on the merchant's own site/app; merchant "control[s] checkout, payments, and fulfillment".
  - Shopping "currently live for ChatGPT users in the U.S."; self-serve merchant portal promised "later this year".
  - Ranking: products are "tailored to each shopper based on preferences, context, and product data"; richer data (images, pricing, reviews) helps products "surface with more accurate information". No ranking formula; no mention of ads.
- **developers.openai.com/commerce/guides/key-concepts** (opened; undated; "Accept payments" guide)
  - Customers pay with "ChatGPT Wallet" on the merchant's existing checkout; merchant gets a network token, handles orders/fulfilment/fraud. Mentions "Claim your business" and ends with "Build a plugin" as the next step. Nothing on ranking or paid placement.
- **Businesses in ChatGPT** — via Flavio Copes, "A deep dive into Businesses in ChatGPT", https://flaviocopes.com/businesses-in-chatgpt.md (opened; dated 2026-11-10; secondary source)
  - Launched in beta 2026-11-10. Businesses claim a profile in "Business Hub" (chatgpt.com/business-hub); verification by business phone/email/DNS TXT/Shopify, then Persona ID check (blue check).
  - Product feeds: CSV/JSONL per OpenAI spec (9 required fields) or Shopify sync; US target.
  - "Business Agents" limited to eligible US ecommerce/online-service businesses. Local stores/restaurants can only claim an *existing* listing, US only.
  - Claiming does not guarantee placement; ChatGPT makes its own recommendations; author saw answers vary between runs.
  - Ads are a separate paid product; a business can sponsor its Business Agent as an ad destination.
  - Official URLs it cites (NOT opened by me): https://openai.com/index/introducing-businesses-chatgpt/ , https://openai.com/business/businesses-in-chatgpt/ , https://openai.com/policies/businesses-in-chatgpt/ , https://developers.openai.com/commerce/specs/file-upload/products
- **Instant Checkout / Agentic Commerce Protocol (ACP)**
  - Launched 2025-09-29 (older): https://techcrunch.com/2025/09/29/openai-takes-on-google-amazon-with-new-agentic-shopping-system (search only).
  - Pulled back in March 2026 (search only, titles): TechCrunch 2026-03-24 "OpenAI's plans to make ChatGPT more like Amazon aren't going so well" https://techcrunch.com/2026/03/24/openais-plans-to-make-chatgpt-more-like-amazon-arent-going-so-well ; Digital Commerce 360 2026-03-06 "OpenAI shifts checkout plans" https://digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/ ; Retail Gazette 2026-03 "OpenAI pivots ChatGPT shopping strategy after Instant Checkout underwhelms" https://www.retailgazette.co.uk/blog/2026/03/openai-pivots-chatgpt-shopping-strategy-after-instant-checkout-underwhelms/ ; Forrester "What it means that the leader in agentic commerce just pulled back" https://www.forrester.com/blogs/what-it-means-that-the-leader-in-agentic-commerce-just-pulled-back ; CMSWire "After OpenAI's Instant Checkout demise..." ; Retail Insight Network "OpenAI shifts ChatGPT shopping plans to retailer-run apps". This is consistent with the opened merchants page saying checkout now happens on the merchant's site.

### Apps (Apps SDK) — discovery of an app the user has not connected
- **developers.openai.com/apps-sdk/concepts/user-interaction** (opened; undated)
  - Four discovery paths: (1) named mention — app "surfaced automatically in the response" if the prompt starts with its name; (2) **in-conversation discovery** — the model may suggest an app the user did not name; (3) directory; (4) launcher (+ button).
  - Selection signals listed: conversation context (history, prior tool results, memories, explicit tool preferences), brand mentions and citations in query/search results, tool metadata (names, descriptions, parameter docs), user linking state, past usage.
  - The model considers whether the user "needs to connect it before the tool can run" → unlinked apps can be *suggested*; the page does not say an unlinked app's tool can be *called* without connecting.
- OpenAI 2025-12-17 post (quoted via fourweekmba, not opened by me): OpenAI is "experimenting with ways to surface relevant, helpful apps directly within conversations"; apps that resonate "may be featured more prominently in the directory or recommended by ChatGPT in the future". https://openai.com/index/developers-can-now-submit-apps-to-chatgpt/ (search only).
- help.openai.com apps article fetch **failed** (client error): https://help.openai.com/fil-ph/articles/11487775-apps-in-chatgpt

### Directory size
- **fourweekmba.com** "ChatGPT Apps Top 15,000 After a 75% Jump in Just 23 Days" (opened; undated, data 2026-11-15/16): 15,120 apps on 2026-11-16 per **OpenApps** (third-party tracker); a16z's Olivia Moore chart 8,540 (2026-10-22) → 14,983 (2026-11-14). Page itself says these are listings, not usage, and not verified against ChatGPT's own directory. https://fourweekmba.com/ai-chatgpt-apps-top-15000-after-a-75-jump-in-just-23-days/
- No official OpenAI count found.

### Ads in ChatGPT
- **openai.com/index/testing-ads-in-chatgpt** (opened; published 2026-02-09, update 2026-08-11)
  - Sponsored listings matched to conversation topic, past chats, past ad interactions; not near sensitive topics.
  - Logged-in adults on **Free and Go** tiers; Plus/Pro/Business/Enterprise/Edu "will not have ads".
  - Started in US; August update: launched in UK, Mexico, Brazil, Japan, South Korea.
  - "Ads do not influence the answers ChatGPT gives you"; ads "always clearly labeled as sponsored and visually separated from the organic answer".
  - **No statement about shopping/product result ranking specifically.**
- Local-TV syndication 2026-09-16 "Ads have arrived in ChatGPT" (search only) https://www.wfsb.com/2026/09/16/ads-have-arrived-chatgpt-what-future-ai-search-could-mean-brands/
- Payments: merchants page says no fees on purchases starting in ChatGPT (opened). No OpenAI statement found that payment/checkout integration affects ranking either way.

---

## 2. Claude, and Google (AI Mode / Gemini / Gemini Agent)

### Claude connectors
- **claude.com/docs/connectors/directory.md** (opened; fetched copy 2026-11-05)
  - One catalog for claude.ai, Desktop, mobile, Claude Code and Cowork; verified + community connectors ("Verification isn't a security audit").
  - "Directory connectors are eligible for **Suggested Connectors**, which are in-chat recommendations shown when relevant to the user's task. Every directory entry is included automatically."
  - "Ranking is usage-based, similar to other app stores."
  - "No domain-ownership proof (DNS or `.well-known`) is required. That requirement applies only to the open MCP Registry, not the Anthropic Directory."
  - Submission: anyone on a paid plan (Owner on Team/Enterprise) via claude.ai/directory/manage; dashboard shows health and usage.
  - Team/Enterprise: an Owner adds a connector for the org; members then connect with their own account. → users still connect each connector (auth per service).
  - No count on the page.
- **borncity.com** (German news, opened; dated 2026-11-25): Anthropic merged Skills/Connectors/Plugins into one Plugins page with "over 10,000" entries; count was 986 on 2026-10-20 and "over 200" in April 2026; also a tool-search feature for multi-server setups (>85% context reduction). Counting method unclear (connectors vs plugins vs community entries). **Treat the number as unconfirmed.** https://borncity.com/news/claude-anthropic-buendelt-ueber-10-000-mcp-connectors-in-neuer-uebersicht/
- dev.to "Claude's 200+ connectors changed how I use AI" (search only) — consistent with ~200 earlier in 2026.

### Google: UCP, Merchant Center, AI Mode, Gemini
- **developers.googleblog.com "Under the Hood: Universal Commerce Protocol (UCP)"** (opened; 2026-01-11)
  - Businesses publish "a standard JSON manifest located at `/.well-known/ucp`" listing services (e.g. `dev.ucp.shopping`), capabilities (checkout, discount, fulfillment) and payment handlers; lets agents "dynamically discover features, endpoints, and payment configurations without hard-coded integrations".
  - Transports: "A2A, MCP and APIs"; AP2 for payments.
  - **For Google's implementation, merchants "must have an active Merchant Center account and provide products eligible for checkout."** The page does not say Google crawls `/.well-known/ucp` on arbitrary sites.
  - https://developers.googleblog.com/en/under-the-hood-universal-commerce-protocol-ucp/
- **developers.google.com/merchant/ucp** (opened; undated, fetched 2026-12-15): surfaces = "AI Mode in Google Search and Gemini web (app coming soon)"; uses existing Merchant Center shopping feeds; native checkout default, embedded checkout for "specific, approved merchants"; "UCP is expanding to new industries, starting with Lodging and Food" (waitlists); REST and MCP binding. No country list or discovery mechanics on page.
- Merchant Center help pages (search only): https://support.google.com/merchants/answer/16837055 (About UCP checkout), https://support.google.com/merchants/answer/16992327 (How to onboard to UCP in Merchant Center).
- **Ads in AI Mode** — blog.google Google Marketing Live (opened; 2026-05-20): AI Mode testing "Conversational Discovery ads" and **"Highlighted Answers", where relevant ads can appear within AI Mode's recommendation lists**; "Direct Offers" pilot since January 2026 (Chewy, Gap, L'Oréal) that "naturally surface in the AI Mode response", with native checkout for UCP merchants planned; ads "clearly labeled as 'Sponsored'". No country list; no statement on whether ads affect organic ranking. https://blog.google/products/ads-commerce/google-marketing-live-search-ads/
- SEJ "Google's ads chief details UCP expansion, new AI Mode ads" (search only) https://www.searchenginejournal.com/googles-ads-chief-details-ucp-expansion-new-ai-mode-ads/567007/
- **Gemini Agent / agent products**
  - TechCrunch 2026-10-08 "Google brings agentic AI to Gemini, starting with businesses" (opened): unified Gemini agent, enterprise first, consumers later; connects to Workspace, M365, Slack, Jira, BigQuery and "any MCP server". Nothing on merchant discovery. https://techcrunch.com/2026/10/08/google-brings-agentic-ai-to-gemini-starting-with-businesses/
  - Search only (titles): Thurrott "Google launches consumer-focused Gemini Agent in select markets" https://www.thurrott.com/a-i/344868/google-launches-consumer-focused-gemini-agent-in-select-markets ; StockAnalysis "Google rolls out redesigned Gemini agent that shops, calls businesses and manages schedules"; Retail TouchPoints "DoorDash, Uber test out true agentic ordering in Google Gemini" https://www.retailtouchpoints.com/news/doordash-uber-test-out-true-agentic-ordering-in-google-gemini/617519/ ; 9to5Google 2026-02-25 Gemini automation on Android https://9to5google.com/2026/02/25/gemini-automation-android/ ; TNW "Google Maps Ask Maps agentic food ordering, hotel booking" https://thenextweb.com/news/google-maps-ask-maps-agentic-food-ordering-hotel-booking ; eMarketer "As Gemini books, buys, and schedules, brand influence moves from ads into agent workflows"; Gemini Agent help page https://support.google.com/gemini/answer/16596215 ; Bloomberg 2026-02-11 "Google pushes AI shopping features in Search and Gemini chatbot".
  - Reading of titles only: consumer Gemini agent ordering goes through named partners (DoorDash, Uber) and Android app automation, not open discovery of arbitrary merchant endpoints. Not verified.

---

## 3. Registries and open discovery standards

- **Official MCP Registry** (registry.modelcontextprotocol.io): no official count found.
  - Towards AI, "MCP Registries in Mid-2026: One Upstream Won" (opened; dated 2026-07-16): author's own crawl indexed 26,708 MCP servers from 47,246 repositories in May 2026; no official registry count. https://pub.towardsai.net/mcp-registries-in-mid-2026-one-upstream-won-2ce541b92036
  - Search only (titles): dev.to "MCP hits 10K servers, 97M monthly SDK downloads by May 2026"; dailyaiworld "MCP registry 26,479 servers alive/health"; apitracker snapshots 2026-10-17 and 2026-11-01. Numbers depend on what is counted; not verified.
  - The open MCP Registry requires domain-ownership proof (DNS or .well-known) for namespaces — per Claude docs (opened).
- **Auto-discovery by major clients**: No evidence found that any major consumer client (ChatGPT, Claude, Gemini) auto-installs or auto-calls servers from the open MCP Registry. Claude suggests connectors only from Anthropic's own directory (opened doc + observed tool definition); ChatGPT suggests apps from its own directory (opened doc). Google's UCP path runs through Merchant Center (opened).
- **MCP Server Cards**: SEP-2127 "MCP Server Cards" exists on modelcontextprotocol.io (search only; status not verified) https://modelcontextprotocol.io/seps/2127-mcp-server-cards
- **IETF drafts** (search only; individual drafts, no standing): draft-serra-mcp-discovery-uri (-04) https://datatracker.ietf.org/doc/draft-serra-mcp-discovery-uri/ ; draft-morrison-mcp-dns-discovery-01 ; **draft-soden-wellknown-mcp-commerce** https://datatracker.ietf.org/doc/draft-soden-wellknown-mcp-commerce/ ; draft-aevum-agentcard-00 (April 2026) ; draft-jimenez-dawn-discovery-landscape.
- **A2A Agent Cards** (search only): Google Cloud AgentCard type https://docs.cloud.google.com/gemini/data-agents/reference/rest/Shared.Types/AgentCard ; Atlassian Rovo A2A agent card schema https://developer.atlassian.com/cloud/rovo-a2a/agent-card-schema/ . The path change from `/.well-known/agent.json` to `/.well-known/agent-card.json` is from my background knowledge (A2A v0.3, 2025), **not verified this round**. No evidence found of a consumer assistant crawling agent cards to find merchants.
- **Microsoft NLWeb** (search only): announced May 2025 at Build (older) https://news.microsoft.com/source/features/company-news/introducing-nlweb-bringing-conversational-interfaces-directly-to-the-web/ ; Cloudflare partnership (TechRadar) ; Lumar "agentic readiness" checks an NLWeb endpoint https://agentic-readiness.lumar.io/docs/capabilities/nl-web . No 2026 adoption figures found.
- **llms.txt**
  - SEJ, "Google's llms.txt guidance depends on which product you ask" (opened; 2026-05-20): Google's new AI optimization guide lists llms.txt among things **not needed** for AI Overviews/AI Mode; Mueller compared it to the keywords meta tag and said bots don't request it; Gary Illyes and Amir Taboul said Google is not pursuing llms.txt; but **Chrome Lighthouse 13.3** added an experimental "Agentic Browsing" audit that checks for llms.txt. No evidence on OpenAI/Anthropic/Perplexity crawlers reading it. https://searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431/
  - Search only: Search Engine Land "Google says normal SEO works for ranking in AI Overviews and llms.txt won't be used" (2025, older) https://searchengineland.com/google-says-normal-seo-works-for-ranking-in-ai-overviews-and-llms-txt-wont-be-used-459422 ; Security Boulevard 2026-10 "llms.txt is the meta keywords of 2026"; TechWyse June 2026 "Google officially kills the llms.txt SEO hype".
  - Observation: Anthropic publishes an llms.txt for its own docs (claude.com/docs pages point to https://claude.com/docs/llms.txt). Publishing one is not evidence that Claude's crawler ranks sites by it.

---

## 4. Local businesses

### ChatGPT
- **Yelp–OpenAI deal**: Axios 2026-07-23 "Exclusive: Yelp partners with ChatGPT to surface reviews" (search only) https://axios.com/2026/07/23/yelp-reviews-chatgpt-geo-partnership ; Search Engine Land write-up (opened; undated, based on Axios) https://searchengineland.com/openai-yelp-deal-483326 :
  - Yelp licenses reviews, ratings, photos and business info to OpenAI; Yelp branding/links shown when used, but "OpenAI controls how that experience is presented".
  - Yelp's Request a Quote available in ChatGPT local-services searches.
  - Terms undisclosed; non-exclusive. Nothing on ranking or whether paying Yelp advertisers rank higher.
- Businesses in ChatGPT: local businesses can only claim an existing listing, US only (Flavio Copes, opened). Where the base listing data comes from is not stated.
- Search only: BrightLocal "Uncovering ChatGPT search sources" https://brightlocal.com/research/uncovering-chatgpt-search-sources/ ; Yext "Where do Google Gemini, ChatGPT and other AI models get local business information?" https://www.yext.com/blog/where-do-google-gemini-chatgpt-get-local-business-information ; Birdeye "ChatGPT's new local map knowledge panel" ; ppc.land "Yelp gets 3.4x more AI citations than any rival in new local search data".
- Map provider behind ChatGPT's local map: **not verified**.

### Perplexity (search only; mostly older)
- Yelp data integration (Maginative, ~2024) https://www.maginative.com/article/perplexity-enhances-ai-search-engine-with-direct-yelp-data-integration/
- TripAdvisor partnership (Skift 2025-01-14) https://skift.com/2025/01/14/tripadvisor-exec-explains-partnership-with-chatgpt-competitor-perplexity/ ; Engadget "Perplexity will now show hotel information from TripAdvisor".

### Google / Gemini
- Google's own stack: Merchant Center + UCP for checkout (opened); Maps "Ask Maps" agentic food ordering and hotel booking (search only); DoorDash/Uber agentic ordering tests in Gemini (search only).

### China
- **千问 (Qwen app)** — China Daily 2026-01-15 (opened) https://cn.chinadaily.com.cn/a/202601/15/WS69685b39a310942cc499b55d.html
  - Integrated Taobao, Alipay, 淘宝闪购, 飞猪, 高德. Order food/drinks by one instruction via 淘宝闪购 (demo: 40 bubble teas); pay in-app via Alipay "AI付"; restaurant reservations via 高德; app can phone restaurants for the user.
  - >400 AI "service" functions at launch; ~50 government/livelihood services via Alipay.
  - Merchant selection is via 淘宝闪购's existing service capability. **No open third-party merchant API/MCP mentioned.**
  - Search only: 36Kr "阿里AI直连购物车，超越谷歌、OpenAI率先走向商业履约" https://www.36kr.com/p/3641739798810244 ; Bilibili "千问+淘宝闪购+微盟：AI搜索直达交易闭环" https://www.bilibili.com/read/cv44859670 (title suggests SaaS provider 微盟 bridges merchants in); QQ News 2026-01-19 "淘宝闪购+千问，开启本地生活的跨维度叙事".
- **豆包 (Doubao)** — Eastmoney 2026-09-30 "一个入口装下吃住行游：豆包聚合第三方履约" (opened) https://finance.eastmoney.com/a/202609303887982827.html
  - Partners named: 百度地图 (navigation), 曹操出行 (taxi), 航班管家, 高铁管家; hotels via **抖音生活服务** merchant pages; group-buy vouchers in Doubao after binding a Douyin account. Third-party services authorised inside Doubao, no partner app install.
  - Fees: hotel orders via Doubao on Douyin Life Services charged 11.4% software service fee + 0.6% payment fee (~12%) vs 8% for same category on main Douyin.
  - No food delivery / Meituan mentioned in this article; no API/MCP details; ranking not explained.
  - Search only: 36Kr "电商之后是团购，豆包不想只陪用户聊天" https://www.36kr.com/p/3835941302580354 ; Huxiu 2026-09-28 https://m.huxiu.com/article/4894374.html ; Sina 2026-12-03 (title not shown).
- **元宝 (Tencent Yuanbao)** — search only: 36Kr/TMTPost "'小美'、元宝互通，是在为微信智能体打样？" https://www.36kr.com/p/3836808118778754 (Meituan's 小美 agent interoperating with Yuanbao); QQ News 2026-06-03 "美团搭伙腾讯，押注AI生态" https://news.qq.com/rain/a/20260603A06TGB00 ; Jiemian https://www.jiemian.com/article/14525559.html . Details not verified.
- **支付宝 "阿宝"** — search only (all titles dated 2026-08-17 or later): 科技日报 "支付宝：商家智能体踊跃接入'阿宝'，部分开发需求已排到明年" https://www.stdaily.com/web/gdxw/2026-08/17/content_565275.html ; 东方财富 "'阿宝'已完成万余项服务AI化接入" https://finance.eastmoney.com/a/202608173843287481.html ; 同花顺 "支付宝发布全栈智能体商业底座" https://news.10jqka.com.cn/20260817/c679013109.shtml ; 新浪 "酒旅头部商家纷纷接入支付宝'阿宝'". Reading of titles: merchants connect their own agents/services into Alipay's platform (platform-mediated, with a development queue), not open web discovery. Details not verified.
- 高德/美团/大众点评 public MCP servers for third-party agents: **not verified this round**.

---

## 5. "Agent SEO" / GEO vendors and evidence

### Funding (all search only, from titles)
- Profound: $96M Series C at ~$1B valuation, Fortune 2026-02-24 https://fortune.com/2026/02/24/exclusive-as-ai-threatens-search-profound-raises-96-million-to-help-brands-stay-visible/ ; company newsroom "Profound raises Series C at $1B valuation" https://www.tryprofound.com/newsroom/profound-raises-series-c-at-1b-valuation-to-lead-a-new-category-of-marketing
- Profound: $180M Series D at $1.8B valuation, SiliconANGLE 2026-09-15 https://siliconangle.com/2026/09/15/profound-raises-180m-to-boost-brands-visibility-in-ai-services/ ; TNW https://thenextweb.com/news/profound-180m-series-d-ai-answer-engine-optimisation ; newsroom https://www.tryprofound.com/newsroom/profound-raises-usd180m-series-d-at-usd1-8b-valuation-to-build-the-ai-platform-for-marketing-teams
- Earlier Profound rounds (2025, older): $20M (Yahoo Finance) and $35M led by Sequoia (AOL/Fortune).
- Market maps (search only): Dealroom "Generative engine optimization startups" chart https://dealroom.co/charts/generative-engine-optimization-startups ; newmarketpitch "GEO Funding Tracker (50+ deals)" https://newmarketpitch.com/blogs/news/generative-engine-optimization-list-deals ; Everything-PR "Ahrefs, Semrush and Conductor push back as GEO pure plays raise hundreds of millions" https://everything-pr.com/ahrefs-semrush-and-conductor-push-back-as-geo-pure-plays-raise-hundreds-of-millions/ ; ValueAdd VC 2026-10-16 "AI search optimization startups 2026" https://valueaddvc.com/blog/ai-search-optimization-startups-2026-geo-aeo-funding-investors ; SourceForge/Slashdot GEO tool listings (multiple pages).
- Reading: incumbents (Ahrefs, Semrush, Conductor, Yext, BrightLocal, Birdeye, Uberall, Local Falcon) all sell AI-visibility features, plus 50+ funded pure plays → crowded. Inference from titles, not a measured market share.

### Evidence on whether it works
- SparkToro/Gumshoe study: "AI recommendation lists repeat less than 1% of the time" (search only) — Search Engine Land https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076 ; SEJ "AI recommendations change with nearly every query: SparkToro" https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/566242 ; MediaPost "AI brand recommendations chaotic, inconsistent" ; ascii.co.uk 2026-02-05. Conductor has a counter-analysis page "AI recommendation consistency analysis" https://www.conductor.com/academy/ai-recommendation-consistency-analysis/ (search only; conclusion not read).
- Flavio Copes (opened): answers varied between runs in his own test; claiming a profile does not guarantee placement.
- Google's AI optimization guide (via SEJ, opened 2026-05-20): llms.txt and chunking not needed; normal SEO applies.
- Platforms now sell paid placement next to the organic answer: ChatGPT ads (opened), Google AI Mode "Highlighted Answers" ads inside recommendation lists (opened). Both say ads are labeled.

---

## Could not verify
- An official OpenAI count of ChatGPT apps (only third-party OpenApps tracker).
- Whether ChatGPT can *call* (not just suggest) an app the user has not connected; help.openai.com fetch failed.
- Whether OpenAI ads or payments affect shopping ranking (OpenAI only says ads don't influence "answers").
- Claude directory size: the "10,000+" figure is from one German news article with unclear counting; Anthropic doc gives no number.
- Official MCP Registry server count; any major client auto-discovering from it.
- Whether Google crawls `/.well-known/ucp` on arbitrary sites (docs only describe Merchant Center onboarding).
- AI Mode ads countries; whether AI Mode ads affect organic ranking.
- A2A well-known path details, SEP-2127 status, NLWeb adoption numbers (titles only).
- ChatGPT's map/places data provider beyond Yelp.
- Details for 元宝, 阿宝, 美团/大众点评/高德 MCP openness (titles only); how 千问 onboards new merchants beyond 淘宝闪购.
- Profound funding figures and the SparkToro findings were seen in titles only.
