---
title: "AI Can Use a Computer From the Outside. Is That a Business?"
description: "Connect an AI to a KVM and it can see and control almost any computer with nothing installed on it. The numbers suggest that selling another AI KVM box is a weak idea, and that solving one costly job with existing boxes is a better one."
growth: seedling
planted: 2026-12-25T11:15:25+08:00
draft: false
tags:
  - "hardware"
  - "ai-agents"
---

<style>
/* Charts are HTML and stretchable SVG, so text keeps its size on phones.
   Colours are the site's tokens; the accent marks the one thing each chart is about. */
.html-embed .ak{--line:color-mix(in srgb,var(--foreground) 16%,transparent);--quiet:color-mix(in srgb,var(--foreground) 42%,var(--background));margin:2.4rem 0;padding:22px 0 18px;border-top:2px solid var(--foreground);border-bottom:1px solid var(--line);font:15px/1.45 Inter,"Inter Fallback",system-ui,sans-serif;color:var(--foreground);position:relative}
.html-embed .ak *{box-sizing:border-box}
.html-embed .ak p{margin:0}
.html-embed .ak .ak-t{font-size:20px;line-height:1.25;font-weight:700}
.html-embed .ak .ak-s{color:var(--muted-foreground);margin:3px 0 20px}
.html-embed .ak figcaption{margin-top:18px;font-size:14.5px;line-height:1.55;color:var(--foreground);max-width:64ch;text-wrap:pretty;text-align:left}
.html-embed .ak details{margin-top:10px;font-size:14px}
.html-embed .ak summary{cursor:pointer;color:var(--muted-foreground);padding:6px 0}
.html-embed .ak table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.html-embed .ak :is(th,td){text-align:left;padding:7px 12px 7px 0;border-bottom:1px solid var(--line);vertical-align:top}
.html-embed .ak :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.html-embed .ak .ak-seg{display:inline-flex;gap:4px;margin-bottom:18px;padding:3px;border-radius:9px;background:var(--muted)}
.html-embed .ak .ak-seg button{font:600 14px/1.2 inherit;font-family:inherit;min-height:38px;padding:6px 14px;border:0;border-radius:7px;background:transparent;color:var(--foreground);cursor:pointer}
.html-embed .ak .ak-seg button[aria-pressed=true]{background:var(--background);box-shadow:0 1px 3px #0003}
.html-embed .ak .ak-row{display:grid;grid-template-columns:150px minmax(0,1fr) 78px;gap:14px;align-items:center;min-height:48px}
.html-embed .ak .ak-n b{display:block;font-weight:600;line-height:1.25}
.html-embed .ak .ak-n small{display:block;font-size:13px;line-height:1.3;color:var(--muted-foreground)}
.html-embed .ak .ak-v{white-space:nowrap;font-weight:600;font-variant-numeric:tabular-nums;text-align:right}
.html-embed .ak .ak-track{position:relative;display:block;height:22px}
.html-embed .ak .ak-bars .ak-track i{display:block;height:22px;min-width:3px;border-radius:0 4px 4px 0;background:var(--quiet);transition:width .45s cubic-bezier(.2,.8,.2,1)}
.html-embed .ak .ak-bars .ak-hi i{background:var(--accent)}
.html-embed .ak .ak-leg{display:flex;flex-wrap:wrap;gap:6px 20px;margin-bottom:8px;font-size:14px}
.html-embed .ak .ak-leg i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:7px;vertical-align:-1px;background:var(--quiet)}
.html-embed .ak .ak-leg .ak-k1{background:var(--accent)}
.html-embed .ak .ak-dots{padding-right:0}
.html-embed .ak .ak-dots .ak-row{min-height:40px;margin:0}
.html-embed .ak .ak-dots .ak-track{height:40px}
.html-embed .ak .ak-flaws .ak-row{grid-template-columns:150px minmax(0,1fr);padding-right:16px;min-height:54px}
.html-embed .ak .ak-flaws .ak-track{height:54px}
.html-embed .ak .ak-track u{position:absolute;top:0;bottom:0;width:1px;background:var(--line)}
.html-embed .ak .ak-track .ak-ref{width:0;background:none;border-left:1.5px dashed var(--muted-foreground)}
.html-embed .ak .ak-dots .ak-ax,.html-embed .ak .ak-dots .ak-ax .ak-track{min-height:24px;height:24px}
.html-embed .ak .ak-ax em{position:absolute;transform:translateX(-50%);font-style:normal;font-size:13px;color:var(--muted-foreground);white-space:nowrap}
.html-embed .ak .ak-d{position:absolute;width:28px;height:28px;padding:7px;margin:0;border:0;background:none;transform:translateY(-50%);margin-left:-14px;cursor:default;border-radius:14px}
.html-embed .ak .ak-dots .ak-d{top:50%}
.html-embed .ak .ak-d::before{content:"";display:block;height:14px;border-radius:7px;background:var(--quiet);box-shadow:0 0 0 2px var(--background)}
.html-embed .ak .ak-hi .ak-d::before{background:var(--accent)}
.html-embed .ak .ak-lf .ak-k1,.html-embed .ak .ak-flaws .ak-hi .ak-d::before{background:var(--status-danger)}
.html-embed .ak .ak-lf .ak-k2,.html-embed .ak .ak-flaws .ak-row:not(.ak-hi) .ak-d::before{background:var(--background);border:3px solid var(--quiet)}
.html-embed .ak .ak-d:hover::before{filter:brightness(1.15)}
.html-embed .ak .ak-plot{position:relative;height:220px;margin:10px 14px 0 46px}
.html-embed .ak .ak-plot.ak-tall{height:270px;touch-action:pan-y}
.html-embed .ak .ak-plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;display:block}
.html-embed .ak .ak-plot hr{position:absolute;left:0;right:0;margin:0;border:0;height:1px;background:var(--line)}
.html-embed .ak .ak-y{position:absolute;right:calc(100% + 10px);transform:translateY(-50%);font-size:13px;color:var(--muted-foreground);font-variant-numeric:tabular-nums}
.html-embed .ak .ak-l{fill:none;stroke:var(--quiet);stroke-width:2.5px;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.html-embed .ak .ak-l1{stroke:var(--accent)}
.html-embed .ak .ak-l3{stroke:var(--foreground)}
.html-embed .ak .ak-area{fill:var(--accent);opacity:.1}
.html-embed .ak .ak-plot .ak-d::before{width:10px;height:10px;margin:2px;background:var(--accent);opacity:0}
.html-embed .ak .ak-plot .ak-d:is(.ak-end,:hover,:focus)::before{opacity:1}
.html-embed .ak .ak-lab{position:absolute;transform:translateY(-190%);font-size:14px;font-weight:600;white-space:nowrap}
.html-embed .ak .ak-tall .ak-lab{transform:translateY(-135%)}
.html-embed .ak .ak-tall .ak-lab.ak-u{transform:translateY(25%)}
.html-embed .ak .ak-x{display:flex;justify-content:space-between;margin:8px 14px 0 46px;font-size:13px;color:var(--muted-foreground)}
.html-embed .ak .ak-cross{position:absolute;top:0;bottom:0;width:0;border-left:1.5px solid var(--foreground);pointer-events:none}
.html-embed .ak .ak-range{display:block;margin:18px 14px 0 46px}
.html-embed .ak .ak-range b{display:inline-block;min-width:3ch}
.html-embed .ak .ak-range input{display:block;width:100%;height:32px;margin:2px 0 0;accent-color:var(--accent)}
.html-embed .ak .ak-out{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:12px}
.html-embed .ak .ak-out b{display:block;font-size:28px;line-height:1.2;font-weight:700}
.html-embed .ak .ak-out span{display:block;font-size:14px;color:var(--muted-foreground);line-height:1.35}
.html-embed .ak .ak-key{display:block;height:3px;width:28px;border-radius:2px;background:var(--quiet);margin-bottom:6px}
.html-embed .ak .ak-key.ak-l1{background:var(--accent)}
.html-embed .ak .ak-key.ak-l3{background:var(--foreground)}
.html-embed .ak .ak-tip{position:absolute;z-index:3;pointer-events:none;max-width:230px;padding:8px 11px;border-radius:8px;background:var(--foreground);color:var(--background);font-size:13.5px;line-height:1.35}
.html-embed .ak .ak-tip b{display:block;font-size:16px}
.html-embed .ak-loop ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px}
.html-embed .ak-loop li{position:relative;margin:0;padding:14px;border-radius:10px;background:var(--muted)}
.html-embed .ak-loop li.ak-on{background:transparent;box-shadow:inset 0 0 0 2px var(--accent)}
.html-embed .ak-loop li+li::before{content:"→";position:absolute;left:-22px;top:50%;transform:translateY(-50%);font-size:18px}
.html-embed .ak-loop li b{display:block;font-size:17px}
.html-embed .ak-loop li span{display:block;font-size:14px;line-height:1.35}
.html-embed .ak.ak-loop p{margin-top:16px;font-weight:600}
@media(max-width:639px){
.html-embed .ak .ak-bars .ak-row,.html-embed .ak .ak-dots .ak-row:not(.ak-ax){grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding-top:8px}
.html-embed .ak .ak-dots .ak-row{padding-inline:14px}
.html-embed .ak .ak-row:not(.ak-ax) .ak-n{display:flex;flex-wrap:wrap;gap:0 8px;align-items:baseline;grid-row:1}
.html-embed .ak .ak-row .ak-v{grid-row:1;grid-column:2}
.html-embed .ak .ak-row:not(.ak-ax) .ak-track{grid-column:1/-1;grid-row:2}
.html-embed .ak .ak-dots .ak-row:not(.ak-ax) .ak-track{height:30px}
.html-embed .ak .ak-dots .ak-ax{grid-template-columns:0 minmax(0,1fr) 0;gap:0}
.html-embed .ak .ak-flaws .ak-ax{grid-template-columns:0 minmax(0,1fr)}
.html-embed .ak .ak-out{gap:10px}
.html-embed .ak .ak-out b{font-size:23px}
.html-embed .ak-loop ol{grid-template-columns:minmax(0,1fr);gap:28px}
.html-embed .ak-loop li+li::before{content:"↓";left:50%;top:-14px;transform:translate(-50%,-50%)}
}
@media(prefers-reduced-motion:reduce){.html-embed .ak .ak-bars .ak-track i{transition:none}}
</style>

A computer freezes before its operating system loads. Remote desktop software can't help, because it needs that system to be running. A KVM can. It is a small box that plugs into the computer's video and USB ports and lets someone see the screen and use the keyboard from anywhere. ([How a KVM works](/posts/how-a-kvm-works/) has a model you can try.)

Now let an AI be that someone.

<figure class="html-embed not-prose">
<div class="ak ak-loop">
<ol><li><b>Computer</b><span>sends its picture over HDMI</span></li><li><b>KVM</b><span>turns it into a screenshot</span></li><li class="ak-on"><b>AI</b><span>reads it and picks one action</span></li><li><b>KVM</b><span>types or clicks over USB</span></li></ol>
<p>↺ The screen changes, and the loop starts again</p>
<figcaption>The computer only sees a monitor, a keyboard and a mouse. Nothing is installed on it.</figcaption>
</div>
</figure>

This already works. In July 2026 a writer at XDA [let Claude tune a PC's BIOS](https://www.xda-developers.com/let-claude-overclock-pc-remotely-and-it-actually-worked/) through a KVM. It read the menus from screenshots, changed settings and checked benchmarks. The PC ended up about 5% to 7.7% faster in the benchmarks shown, after six crashes along the way. The biggest single gain, though, came from a person refitting the cooler.

So the technology is real. Whether anyone will pay for it is a different question.

## AI is not yet what sells KVMs

Sipeed's NanoKVM-Go is the clearest test so far. It went on Kickstarter in July 2026 as the "world's first AI-native 4K USB-C KVM".

<figure class="html-embed not-prose">
<div class="ak">
<p class="ak-t">One AI-first KVM, four ordinary ones</p>
<p class="ak-s">Five KVM campaigns on Kickstarter</p>
<div class="ak-seg" id="ak-seg"><button type="button" data-m="b" aria-pressed="true">Backers</button><button type="button" data-m="u" aria-pressed="false">US dollars raised</button></div>
<div class="ak-bars" id="ak-bars"><div class="ak-row" data-b="31598" data-u="4370767"><span class="ak-n"><b>JetKVM</b><small>ended Dec 2024</small></span><span class="ak-track"><i style="width:100%"></i></span><span class="ak-v">31,598</span></div><div class="ak-row" data-b="6741" data-u="1155193"><span class="ak-n"><b>Comet Q</b><small>Jun 2026</small></span><span class="ak-track"><i style="width:21.33%"></i></span><span class="ak-v">6,741</span></div><div class="ak-row" data-b="5671" data-u="1033070"><span class="ak-n"><b>Comet Pro</b><small>Aug–Oct 2025</small></span><span class="ak-track"><i style="width:17.95%"></i></span><span class="ak-v">5,671</span></div><div class="ak-row ak-hi" data-b="3449" data-u="528000"><span class="ak-n"><b>NanoKVM-Go</b><small>Jul 2026, sold as “AI-native”</small></span><span class="ak-track"><i style="width:10.92%"></i></span><span class="ak-v">3,449</span></div><div class="ak-row" data-b="2351" data-u="821041"><span class="ak-n"><b>PiKVM V4</b><small>Dec 2022–Jan 2023</small></span><span class="ak-track"><i style="width:7.44%"></i></span><span class="ak-v">2,351</span></div></div>
<figcaption>The AI-first campaign did respectably, but Comet Q ran a month earlier with no AI on its page and drew about twice the backers. JetKVM, a $69 box with no AI pitch, drew nine times as many. NanoKVM-Go raised HK$4.12 million, converted here at 7.8 to the US dollar.</figcaption>
<details><summary>See the numbers as a table</summary><table><thead><tr><th>Campaign</th><th>When</th><th>Backers</th><th>Raised (US$)</th></tr></thead><tbody><tr><td>JetKVM</td><td>ended Dec 2024</td><td>31,598</td><td>$4,370,767</td></tr><tr><td>Comet Q</td><td>Jun 2026</td><td>6,741</td><td>$1,155,193</td></tr><tr><td>Comet Pro</td><td>Aug–Oct 2025</td><td>5,671</td><td>$1,033,070</td></tr><tr><td>NanoKVM-Go</td><td>Jul 2026, sold as “AI-native”</td><td>3,449</td><td>about $528,000</td></tr><tr><td>PiKVM V4</td><td>Dec 2022–Jan 2023</td><td>2,351</td><td>$821,041</td></tr></tbody></table></details>
</div>
</figure>

A few thousand people paying in advance is real interest. But the campaign can't show how many wanted the AI and how many just wanted a tiny 4K KVM.

## The whole market is modest

[The Insight Partners](https://www.theinsightpartners.com/reports/kvm-over-ip-market) puts KVM over IP at about $255 million in 2025. That covers every buyer, from hobbyists to data centers, with or without AI.

<figure class="html-embed not-prose">
<div class="ak">
<p class="ak-t">A small market, growing steadily</p>
<p class="ak-s">KVM over IP sales worldwide, US$ million, one firm’s estimate</p>
<div class="ak-plot"><span class="ak-y" style="top:100%">0</span><hr style="top:100%"><span class="ak-y" style="top:66.67%">200</span><hr style="top:66.67%"><span class="ak-y" style="top:33.33%">400</span><hr style="top:33.33%"><span class="ak-y" style="top:0%">600</span><hr style="top:0%"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="ak-area" d="M0 100L0 57.53L11.11 54.78L22.22 51.84L33.33 48.72L44.44 45.39L55.56 41.84L66.67 38.07L77.78 34.05L88.89 29.77L100 25.2L100 100Z"/><path class="ak-l ak-l1" d="M0 57.53L11.11 54.78L22.22 51.84L33.33 48.72L44.44 45.39L55.56 41.84L66.67 38.07L77.78 34.05L88.89 29.77L100 25.2"/></svg><button type="button" class="ak-d ak-end" style="left:0%;top:57.53%" data-tip="$254.8M|2025, base year"></button><button type="button" class="ak-d" style="left:11.11%;top:54.78%" data-tip="$271M|2026, worked out from the growth rate"></button><button type="button" class="ak-d" style="left:22.22%;top:51.84%" data-tip="$289M|2027, worked out from the growth rate"></button><button type="button" class="ak-d" style="left:33.33%;top:48.72%" data-tip="$308M|2028, worked out from the growth rate"></button><button type="button" class="ak-d" style="left:44.44%;top:45.39%" data-tip="$328M|2029, worked out from the growth rate"></button><button type="button" class="ak-d" style="left:55.56%;top:41.84%" data-tip="$349M|2030, worked out from the growth rate"></button><button type="button" class="ak-d" style="left:66.67%;top:38.07%" data-tip="$372M|2031, worked out from the growth rate"></button><button type="button" class="ak-d" style="left:77.78%;top:34.05%" data-tip="$396M|2032, worked out from the growth rate"></button><button type="button" class="ak-d" style="left:88.89%;top:29.77%" data-tip="$421M|2033, worked out from the growth rate"></button><button type="button" class="ak-d ak-end" style="left:100%;top:25.2%" data-tip="$448.8M|2034, forecast"></button><b class="ak-lab" style="left:0;top:57.53%">$255M</b><b class="ak-lab ak-r" style="right:0;top:25.2%">$449M</b></div>
<div class="ak-x"><span>2025</span><span>2028</span><span>2031</span><span>2034</span></div>
<figcaption>Only the two ends and the 6.49% yearly growth rate are published. The years between are worked out from that rate.</figcaption>
<details><summary>See the numbers as a table</summary><table><thead><tr><th>Year</th><th>US$ million</th></tr></thead><tbody><tr><td>2025</td><td>254.8</td></tr><tr><td>2026</td><td>271.3 (worked out)</td></tr><tr><td>2027</td><td>288.9 (worked out)</td></tr><tr><td>2028</td><td>307.7 (worked out)</td></tr><tr><td>2029</td><td>327.7 (worked out)</td></tr><tr><td>2030</td><td>348.9 (worked out)</td></tr><tr><td>2031</td><td>371.6 (worked out)</td></tr><tr><td>2032</td><td>395.7 (worked out)</td></tr><tr><td>2033</td><td>421.4 (worked out)</td></tr><tr><td>2034</td><td>448.8</td></tr></tbody></table></details>
</div>
</figure>

Treat the size as rough. In 2022 another firm, [Dell'Oro](https://www.delloro.com/newsroom/digital-transformation-will-drive-kvm-and-serial-console-server-market-to-over-1-billion-in-2026/), forecast more than $1 billion for 2026, but it counted all KVM switches plus a related product, serial console servers. No reliable figure for AI KVMs alone turned up.

## The box is already cheap

A new AI KVM would have to beat products that cost about as much as a nice keyboard.

<figure class="html-embed not-prose">
<div class="ak">
<p class="ak-t">Built-in AI already sells for about $100</p>
<p class="ak-s">Prices seen in December 2026 roundups, US$</p>
<div class="ak-leg"><span><i class="ak-k1"></i>AI control built in</span><span><i class="ak-k2"></i>Not built in</span></div>
<div class="ak-dots"><div class="ak-row"><span class="ak-n"><b>JetKVM Mini</b></span><span class="ak-track"><u style="left:0%"></u><u style="left:33.33%"></u><u style="left:66.67%"></u><u style="left:100%"></u><button type="button" class="ak-d" style="left:13%;width:calc(1% + 28px)" data-tip="$39–42|Free add-on exists for JetKVM; not checked on the Mini"></button></span><span class="ak-v">$39–42</span></div><div class="ak-row"><span class="ak-n"><b>GL.iNet Comet</b></span><span class="ak-track"><u style="left:0%"></u><u style="left:33.33%"></u><u style="left:66.67%"></u><u style="left:100%"></u><button type="button" class="ak-d" style="left:33.33%;width:calc(0% + 28px)" data-tip="$100|None found"></button></span><span class="ak-v">$100</span></div><div class="ak-row"><span class="ak-n"><b>JetKVM</b></span><span class="ak-track"><u style="left:0%"></u><u style="left:33.33%"></u><u style="left:66.67%"></u><u style="left:100%"></u><button type="button" class="ak-d" style="left:34.33%;width:calc(0% + 28px)" data-tip="$103|Free community add-on"></button></span><span class="ak-v">$103</span></div><div class="ak-row ak-hi"><span class="ak-n"><b>NanoKVM-Go+</b></span><span class="ak-track"><u style="left:0%"></u><u style="left:33.33%"></u><u style="left:66.67%"></u><u style="left:100%"></u><button type="button" class="ak-d" style="left:36.33%;width:calc(0% + 28px)" data-tip="$109|Built in"></button></span><span class="ak-v">$109</span></div><div class="ak-row ak-hi"><span class="ak-n"><b>NanoKVM Pro</b></span><span class="ak-track"><u style="left:0%"></u><u style="left:33.33%"></u><u style="left:66.67%"></u><u style="left:100%"></u><button type="button" class="ak-d" style="left:50%;width:calc(10% + 28px)" data-tip="$150–180|Built in, experimental"></button></span><span class="ak-v">$150–180</span></div><div class="ak-row"><span class="ak-n"><b>PiKVM V4 Mini</b></span><span class="ak-track"><u style="left:0%"></u><u style="left:33.33%"></u><u style="left:66.67%"></u><u style="left:100%"></u><button type="button" class="ak-d" style="left:91.67%;width:calc(0% + 28px)" data-tip="$275|Free community add-on"></button></span><span class="ak-v">$275</span></div><div class="ak-row"><span class="ak-n"><b>GL.iNet Comet X</b></span><span class="ak-track"><u style="left:0%"></u><u style="left:33.33%"></u><u style="left:66.67%"></u><u style="left:100%"></u><button type="button" class="ak-d" style="left:93%;width:calc(0% + 28px)" data-tip="$279|None built in; one writer connected Claude with a script"></button></span><span class="ak-v">$279</span></div><div class="ak-row ak-ax" aria-hidden="true"><span></span><span class="ak-track"><em style="left:0%">$0</em><em style="left:33.33%">$100</em><em style="left:66.67%">$200</em><em style="left:100%">$300</em></span><span></span></div></div>
<figcaption>Two of the seven have AI control built in, and neither is the most expensive. For most of the others, an add-on or a short script does the job.</figcaption>
<details><summary>See the numbers as a table</summary><table><thead><tr><th>KVM</th><th>Price</th><th>AI control</th></tr></thead><tbody><tr><td>JetKVM Mini</td><td>$39–42</td><td>Free add-on exists for JetKVM; not checked on the Mini</td></tr><tr><td>GL.iNet Comet</td><td>$100</td><td>None found</td></tr><tr><td>JetKVM</td><td>$103</td><td>Free community add-on</td></tr><tr><td>NanoKVM-Go+</td><td>$109</td><td>Built in</td></tr><tr><td>NanoKVM Pro</td><td>$150–180</td><td>Built in, experimental</td></tr><tr><td>PiKVM V4 Mini</td><td>$275</td><td>Free community add-on</td></tr><tr><td>GL.iNet Comet X</td><td>$279</td><td>None built in; one writer connected Claude with a script</td></tr></tbody></table></details>
</div>
</figure>

The AI part is hard to protect too. Free add-ons already connect AI tools to [JetKVM](https://glama.ai/mcp/servers/shvartzj1/jetkvm-mcp) and [PiKVM](https://glama.ai/mcp/servers/KultivatorConsulting/pikvm_mcp_server). Sipeed added AI control to its earlier [NanoKVM Cube](https://en.wiki.sipeed.com/hardware/en/kvm/NanoKVM/mcp.html) with an update. Researchers built a basic version from [parts costing under $30](https://arxiv.org/pdf/2602.00492).

## Trust is the hard part

An AI on a KVM works one step at a time: look, act, look again. Even a very accurate one runs into trouble on long jobs. Move the slider to see why.

<figure class="html-embed not-prose">
<div class="ak">
<p class="ak-t">Small mistakes add up fast</p>
<p class="ak-s">Chance that an AI finishes a job with no mistake, by number of steps</p>
<div class="ak-plot ak-tall" id="ak-comp"><span class="ak-y" style="top:100%">0%</span><hr style="top:100%"><span class="ak-y" style="top:50%">50%</span><hr style="top:50%"><span class="ak-y" style="top:0%">100%</span><hr style="top:0%"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="ak-l" d="M0 0L2 0.2L4 0.4L6 0.6L8 0.8L10 1L12 1.19L14 1.39L16 1.59L18 1.78L20 1.98L22 2.18L24 2.37L26 2.57L28 2.76L30 2.96L32 3.15L34 3.34L36 3.54L38 3.73L40 3.92L42 4.12L44 4.31L46 4.5L48 4.69L50 4.88L52 5.07L54 5.26L56 5.45L58 5.64L60 5.83L62 6.01L64 6.2L66 6.39L68 6.58L70 6.76L72 6.95L74 7.14L76 7.32L78 7.51L80 7.69L82 7.88L84 8.06L86 8.24L88 8.43L90 8.61L92 8.79L94 8.98L96 9.16L98 9.34L100 9.52"/><path class="ak-l ak-l1" d="M0 0L2 1.99L4 3.94L6 5.85L8 7.73L10 9.56L12 11.36L14 13.13L16 14.85L18 16.55L20 18.21L22 19.84L24 21.43L26 23L28 24.53L30 26.03L32 27.5L34 28.94L36 30.36L38 31.74L40 33.1L42 34.43L44 35.74L46 37.02L48 38.27L50 39.5L52 40.7L54 41.88L56 43.04L58 44.17L60 45.28L62 46.37L64 47.44L66 48.49L68 49.51L70 50.52L72 51.5L74 52.47L76 53.41L78 54.34L80 55.25L82 56.14L84 57.01L86 57.87L88 58.71L90 59.53L92 60.33L94 61.12L96 61.9L98 62.65L100 63.4"/><path class="ak-l ak-l3" d="M0 0L2 9.75L4 18.55L6 26.49L8 33.66L10 40.13L12 45.96L14 51.23L16 55.99L18 60.28L20 64.15L22 67.65L24 70.8L26 73.65L28 76.22L30 78.54L32 80.63L34 82.52L36 84.22L38 85.76L40 87.15L42 88.4L44 89.53L46 90.55L48 91.47L50 92.31L52 93.06L54 93.73L56 94.34L58 94.9L60 95.39L62 95.84L64 96.25L66 96.61L68 96.94L70 97.24L72 97.51L74 97.75L76 97.97L78 98.17L80 98.35L82 98.51L84 98.65L86 98.79L88 98.9L90 99.01L92 99.11L94 99.19L96 99.27L98 99.34L100 99.41"/></svg><i class="ak-cross" id="ak-cross" style="left:40%"></i><span class="ak-lab ak-u" style="right:0;top:9.52%">99.9% per step</span><span class="ak-lab ak-u" style="right:0;top:63.4%">99% per step</span><span class="ak-lab" style="right:0;top:99.41%">95% per step</span></div>
<div class="ak-x"><span>0 steps</span><span>50</span><span>100</span></div>
<label class="ak-range">Steps in the job: <b id="ak-steps">40</b><input type="range" min="1" max="100" value="40" id="ak-r"></label>
<div class="ak-out" id="ak-out" aria-live="polite"><div data-p="0.999"><i class="ak-key"></i><b>96%</b><span>if each step is 99.9% right</span></div><div data-p="0.99"><i class="ak-key ak-l1"></i><b>67%</b><span>if each step is 99% right</span></div><div data-p="0.95"><i class="ak-key ak-l3"></i><b>13%</b><span>if each step is 95% right</span></div></div>
<figcaption>Simple arithmetic, not a measurement of any product. It assumes every step is equally hard and that no mistake gets noticed and fixed.</figcaption>
<details><summary>See the numbers as a table</summary><table><thead><tr><th>Steps</th><th>99.9% per step</th><th>99% per step</th><th>95% per step</th></tr></thead><tbody><tr><td>10</td><td>99%</td><td>90%</td><td>60%</td></tr><tr><td>20</td><td>98%</td><td>82%</td><td>36%</td></tr><tr><td>40</td><td>96%</td><td>67%</td><td>13%</td></tr><tr><td>60</td><td>94%</td><td>55%</td><td>5%</td></tr><tr><td>80</td><td>92%</td><td>45%</td><td>2%</td></tr><tr><td>100</td><td>90%</td><td>37%</td><td>under 1%</td></tr></tbody></table></details>
</div>
</figure>

Real agents can notice a mistake and recover, so they may do better than this. But some mistakes can't be undone, such as erasing the wrong disk. Sipeed's own guide warns that its agent [can cause serious, irreversible damage](https://wiki.sipeed.com/hardware/en/kvm/NanoKVM_Pro/cua.html) and tells users to stay near the computer.

The box itself is a risk as well. Whoever controls the KVM controls the computer, and in March 2026 the security firm [Eclypsium](https://eclypsium.com/?p=16134) published flaws in four low-cost models.

<figure class="html-embed not-prose">
<div class="ak">
<p class="ak-t">Nine security flaws in four cheap KVMs</p>
<p class="ak-s">Severity score from 0 to 10, reported March 2026</p>
<div class="ak-leg ak-lf"><span><i class="ak-k1"></i>No fix available</span><span><i class="ak-k2"></i>Fixed</span></div>
<div class="ak-dots ak-flaws"><div class="ak-row ak-hi"><span class="ak-n"><b>Angeet ES3</b><small>No fix available</small></span><span class="ak-track"><u style="left:0%"></u><u style="left:50%"></u><u style="left:100%"></u><u class="ak-ref" style="left:70%"></u><button type="button" class="ak-d" style="left:98%" data-tip="9.8|Upload files without logging in"></button><button type="button" class="ak-d" style="left:88%" data-tip="8.8|Run commands on the device"></button></span></div><div class="ak-row"><span class="ak-n"><b>GL.iNet Comet</b><small>Fixed in 1.8.2</small></span><span class="ak-track"><u style="left:0%"></u><u style="left:50%"></u><u style="left:100%"></u><u class="ak-ref" style="left:70%"></u><button type="button" class="ak-d" style="left:76%" data-tip="7.6|Root access through a debug port"></button><button type="button" class="ak-d" style="left:53%" data-tip="5.3|Weak limit on password guessing"></button><button type="button" class="ak-d" style="left:42%" data-tip="4.2|Weak firmware check"></button><button type="button" class="ak-d" style="left:31%" data-tip="3.1|Insecure first-time cloud setup"></button></span></div><div class="ak-row"><span class="ak-n"><b>JetKVM</b><small>Fixed in 0.5.4</small></span><span class="ak-track"><u style="left:0%"></u><u style="left:50%"></u><u style="left:100%"></u><u class="ak-ref" style="left:70%"></u><button type="button" class="ak-d" style="left:73%" data-tip="7.3|Too few limits on repeated requests"></button><button type="button" class="ak-d" style="left:67%" data-tip="6.7|Weak update check"></button></span></div><div class="ak-row"><span class="ak-n"><b>NanoKVM</b><small>Fixed in 2.3.1</small></span><span class="ak-track"><u style="left:0%"></u><u style="left:50%"></u><u style="left:100%"></u><u class="ak-ref" style="left:70%"></u><button type="button" class="ak-d" style="left:54%" data-tip="5.4|Exposed settings page"></button></span></div><div class="ak-row ak-ax" aria-hidden="true"><span></span><span class="ak-track"><em style="left:0">0</em><em style="left:50%">5</em><em style="left:70%">7, high</em><em style="left:100%">10</em></span></div></div>
<figcaption>Seven of the nine now have fixes, so updating matters. The two without a fix are the two most severe.</figcaption>
<details><summary>See the numbers as a table</summary><table><thead><tr><th>KVM</th><th>Score</th><th>Flaw</th><th>Status</th></tr></thead><tbody><tr><td>Angeet ES3</td><td>9.8</td><td>Upload files without logging in</td><td>No fix available</td></tr><tr><td>Angeet ES3</td><td>8.8</td><td>Run commands on the device</td><td>No fix available</td></tr><tr><td>GL.iNet Comet</td><td>7.6</td><td>Root access through a debug port</td><td>Fixed in 1.8.2</td></tr><tr><td>GL.iNet Comet</td><td>5.3</td><td>Weak limit on password guessing</td><td>Fixed in 1.8.2</td></tr><tr><td>GL.iNet Comet</td><td>4.2</td><td>Weak firmware check</td><td>Fixed in 1.8.2</td></tr><tr><td>GL.iNet Comet</td><td>3.1</td><td>Insecure first-time cloud setup</td><td>Fixed in 1.8.2</td></tr><tr><td>JetKVM</td><td>7.3</td><td>Too few limits on repeated requests</td><td>Fixed in 0.5.4</td></tr><tr><td>JetKVM</td><td>6.7</td><td>Weak update check</td><td>Fixed in 0.5.4</td></tr><tr><td>NanoKVM</td><td>5.4</td><td>Exposed settings page</td><td>Fixed in 2.3.1</td></tr></tbody></table></details>
</div>
</figure>

Eclypsium also counted 1,611 KVMs open to the internet in January 2026, up from 404 that another firm, runZero, found in June 2025.

That makes trust a product in itself. A person approves the risky steps, every action is recorded, and the KVM stays off the public internet. A business customer is likely to ask for all three.

## Where the money might be

The better question is which job is costly enough that someone would pay to have it done this way.

| Idea | Signs that people pay | Main problem |
| --- | --- | --- |
| Test the screens in cars, machines and medical devices | **Strongest.** [AskUI](https://www.askui.com/downloads/askui-product-brochure.pdf) sells this and says one car supplier runs 4,000 tests a night | AskUI is already there |
| Repair and set up computers for IT support firms | **Some.** The BIOS test shows it can work, but no paying customers turned up | One bad click can wipe a machine |
| Run old or locked-down machines | **Unproven.** It is possible, but no paying customers turned up | Every site is different |
| Sell another AI KVM box | **Weak.** People buy KVMs, but AI hasn't been the main draw | Cheap rivals and free add-ons |

Testing fits this technology well. The same job repeats after every software update, the machine often can't have extra software installed, and a wrong tap on a test unit does little harm.

## So, is it a good idea?

**As a box, probably not. As a service built on boxes that already exist, it is worth testing.** The test is cheap:

1. Pick one industry and one job that repeats.
2. Ask about ten people who do that job what it costs them today.
3. Show them a demo on a $100 KVM and a spare computer.
4. Ask two or three of them to pay for a small trial.

If nobody pays for a trial, that is the answer, and it cost a few weeks instead of a factory order.

---

*This is desk research from public sources, checked in December 2026. No buyers were interviewed, and AskUI's customer numbers are its own claims. Campaign totals come from Kickstarter for [NanoKVM-Go](https://www.kickstarter.com/projects/sipeed/nanokvm-go-worlds-first-ai-native-4k-usb-c-kvm), [Comet Q](https://www.kickstarter.com/projects/glinet/comet-q) and [Comet Pro](https://www.kickstarter.com/projects/glinet/comet-pro), [TechRadar](https://www.techradar.com/pro/jetkvm-is-an-exciting-tiny-open-source-kvm-over-ip-module-that-sold-almost-100-000-units-and-it-even-has-a-rare-rj11-port) for JetKVM and [BackerKit](https://www.backerkit.com/projects/mdevaev/pikvm-v4) for PiKVM V4. Prices come from [NAS Compares](https://nascompares.com/2026/12/18/the-best-kvms-of-2026-get-it-right-first-time/) and [ComputingForGeeks](https://computingforgeeks.com/best-ip-kvm-homelab/), and vary by seller.*

<script>
(() => {
const $=i=>document.getElementById(i),seg=$('ak-seg');
if(!seg||seg.dataset.ready)return;
seg.dataset.ready='1';
const rows=[...$('ak-bars').children];
const usd=n=>n>=1e6?`$${(n/1e6).toFixed(2)}M`:`$${Math.round(n/1e3)}K`;
seg.onclick=e=>{
  const m=e.target.dataset.m;if(!m)return;
  for(const b of seg.children)b.setAttribute('aria-pressed',b===e.target);
  const top=Math.max(...rows.map(r=>+r.dataset[m]));
  for(const r of rows){const v=+r.dataset[m];r.querySelector('i').style.width=v/top*100+'%';r.querySelector('.ak-v').textContent=m==='u'?usd(v):v.toLocaleString('en-US')}
};
const range=$('ak-r'),plot=$('ak-comp');
const show=()=>{const n=+range.value;$('ak-steps').textContent=n;$('ak-cross').style.left=n+'%';
  for(const d of $('ak-out').children){const v=d.dataset.p**n;d.querySelector('b').textContent=v<.01?'under 1%':Math.round(v*100)+'%'}};
range.oninput=show;
plot.onpointermove=plot.onpointerdown=e=>{const b=plot.getBoundingClientRect();range.value=Math.min(100,Math.max(1,Math.round((e.clientX-b.left)/b.width*100)));show()};
show();
const tip=document.createElement('div');tip.className='ak-tip';tip.hidden=true;
const big=document.createElement('b'),small=document.createElement('span');tip.append(big,small);
const hide=()=>{tip.hidden=true};
for(const d of document.querySelectorAll('.ak [data-tip]')){
  const [v,t]=d.dataset.tip.split('|');d.setAttribute('aria-label',v+', '+t);
  const open=()=>{const box=d.closest('.ak');box.append(tip);big.textContent=v;small.textContent=t;tip.hidden=false;
    const a=box.getBoundingClientRect(),b=d.getBoundingClientRect();
    tip.style.left=Math.max(0,Math.min(a.width-tip.offsetWidth,b.left-a.left+b.width/2-tip.offsetWidth/2))+'px';
    tip.style.top=b.top-a.top-tip.offsetHeight-4+'px'};
  d.onpointerenter=d.onfocus=d.onclick=open;d.onpointerleave=d.onblur=hide;
}
})();
</script>
