---
title: "消息该进哪个线程：读懂意思的协调者，和按固定顺序检查的引擎"
description: "Claude 项目里的协调者读懂每条消息的意思，再决定自己回答、开新线程还是转给已有线程。Super Agent 的引擎让每条事件过一串固定的检查，只在三处问小模型。有人盯着时前者更好用，无人值守时后者更安全。"
growth: seedling
planted: 2026-12-02T22:50:00+08:00
draft: false
tags:
  - "ai-agents"
  - "workflow"
---

<style>
.html-embed{overflow-x:auto;max-width:100%}  /* a too-wide table scrolls inside the post, not the page */
.html-embed .tldr{border-left:2px solid var(--accent);padding:2px 14px;margin:20px 0}
.html-embed .tldr p{margin:0}
.html-embed .tw{overflow-x:auto;max-width:100%;margin:20px 0}
.html-embed .tw table{margin:0;min-width:560px}
.html-embed .tw td:first-child,.html-embed .tw th:first-child{white-space:nowrap}
.html-embed .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin:20px 0}
.html-embed .opt{background:var(--muted);border-radius:10px;padding:14px 16px;min-width:0}
.html-embed .opt b{display:block;margin-bottom:6px;color:var(--foreground)}
.html-embed .opt p{margin:0}
.html-embed .fl{margin:28px 0;display:flex;flex-direction:column;align-items:center;gap:6px}
.html-embed .fl figcaption{margin-top:10px;font-size:14px;color:var(--muted-foreground);text-align:center;max-width:36em}
.html-embed .fr{display:flex;align-items:center;justify-content:center;width:100%}
.html-embed .fn{background:var(--muted);border:1px solid transparent;border-radius:10px;padding:10px 14px;text-align:center;flex:0 1 190px;min-width:0}
.html-embed .fn b{display:block;font-size:15px;font-weight:600;color:var(--foreground);line-height:1.35}
.html-embed .fn small{display:block;margin-top:3px;font-size:13px;line-height:1.4;color:var(--muted-foreground)}
.html-embed .fn.hi{background:transparent;border:2px solid var(--accent)}
.html-embed .fn em{display:inline-block;font-style:normal;font-size:12px;line-height:1.5;padding:0 8px;margin-bottom:4px;border:1px solid var(--accent);border-radius:999px;color:var(--foreground)}
.html-embed .fa{flex:1 1 70px;min-width:56px;max-width:150px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:0 6px;font-size:12.5px;line-height:1.3;color:var(--muted-foreground);text-align:center}
.html-embed .fa i{position:relative;display:block;width:100%;height:2px;background:currentColor}
.html-embed .fa i::after{content:"";position:absolute;right:-2px;top:-4px;border-left:8px solid currentColor;border-top:5px solid transparent;border-bottom:5px solid transparent}
/* figure 1: a lane with no decision, and a lane that forks three ways */
.html-embed .ln{justify-content:space-between}
.html-embed .ln .fn{flex:0 1 160px}
.html-embed .ln .fa{flex:1 1 120px;max-width:none}
.html-embed .fk{display:flex;align-items:center;width:100%;margin-top:20px}
.html-embed .fk>.fn{flex:0 1 160px}
.html-embed .fk>.fn.hi{flex:0 1 184px}
.html-embed .fk>.fa{flex:0 1 64px;min-width:40px}
.html-embed .fs{flex:0 0 14px;height:2px;background:var(--muted-foreground)}
.html-embed .fb{flex:1 1 300px;min-width:0;display:grid;grid-auto-rows:1fr}
.html-embed .br{position:relative;display:flex;align-items:center;padding:5px 0;min-width:0}
.html-embed .br::before{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--muted-foreground)}
.html-embed .br:first-child::before{top:50%}
.html-embed .br:last-child::before{bottom:50%}
.html-embed .br .fa{flex:1 1 96px;max-width:none;padding:0 6px 0 0}
.html-embed .br .fn{flex:0 1 160px}
.html-embed .fk .fa,.html-embed .ld .fa{position:relative;align-self:center}
.html-embed .fk .fa span,.html-embed .ld .fa span{position:absolute;left:0;right:8px;bottom:calc(50% + 5px)}
/* figure 2: a ladder of checks, each with one exit */
.html-embed .ld{display:grid;grid-template-columns:minmax(0,1.3fr) 84px minmax(0,1fr);align-items:center;width:100%;max-width:620px}
.html-embed .ld .q,.html-embed .ld .st,.html-embed .ld .fin,.html-embed .ld .dn{grid-column:1}
.html-embed .ld .fa{grid-column:2;max-width:none;min-width:0;padding:0 6px}
.html-embed .ld .ex{grid-column:3;background:transparent;border:1px solid var(--muted-foreground)}
.html-embed .ld .st{border-radius:999px}
.html-embed .ld .fin{background:var(--foreground)}
.html-embed .ld .fin b,.html-embed .ld .fin small{color:var(--background)}
.html-embed .ld .dn{position:relative;display:flex;justify-content:center;height:34px;padding-bottom:3px;font-size:12.5px;color:var(--muted-foreground)}
.html-embed .ld .dn i{position:relative;display:block;width:2px;height:100%;background:currentColor}
.html-embed .ld .dn i::after{content:"";position:absolute;left:-4px;bottom:-2px;border-top:8px solid currentColor;border-left:5px solid transparent;border-right:5px solid transparent}
.html-embed .ld .dn span{position:absolute;left:calc(50% + 12px);top:50%;transform:translateY(-50%);white-space:nowrap}
/* figure 3: two bars on one 0 to 1 scale */
.html-embed .bd{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px 12px;align-items:center;width:100%;max-width:640px;padding-right:8px}
.html-embed .bl{font-size:14px;font-weight:600;color:var(--foreground)}
.html-embed .bb{display:grid;gap:3px}
.html-embed .b82{grid-template-columns:minmax(0,8fr) minmax(0,2fr)}
.html-embed .b262{grid-template-columns:minmax(0,2fr) minmax(0,6fr) minmax(0,2fr)}
.html-embed .bb span{display:flex;align-items:center;justify-content:center;min-height:44px;padding:4px;border-radius:6px;border:2px solid transparent;background:var(--muted);font-size:13.5px;font-weight:600;line-height:1.3;text-align:center;color:var(--foreground)}
.html-embed .bb .ask{background:transparent;border-color:var(--accent)}
.html-embed .ax{grid-column:2;position:relative;height:28px;border-top:2px solid var(--muted-foreground);font-size:12.5px;color:var(--muted-foreground)}
.html-embed .ax span{position:absolute;top:8px;transform:translateX(-50%)}
.html-embed .ax span::before{content:"";position:absolute;left:50%;top:-10px;width:2px;height:6px;margin-left:-1px;background:currentColor}
.html-embed .ax .t0{left:0}
.html-embed .ax .t2{left:20%}
.html-embed .ax .t8{left:80%}
.html-embed .ax .t10{left:100%}
.html-embed .an{font-size:13px;color:var(--muted-foreground);text-align:center;max-width:36em}
@media (max-width:640px){
.html-embed .fr{flex-direction:column;align-items:flex-start}
.html-embed .fr .fn{flex:none;width:min(100%,300px)}
.html-embed .fr .fa{flex:none;max-width:none;flex-direction:row-reverse;justify-content:flex-end;gap:10px;margin-left:23px;padding:6px 0}
.html-embed .fr .fa i{width:2px;height:28px}
.html-embed .fr .fa i::after{right:auto;top:auto;left:-4px;bottom:-2px;border-top:8px solid currentColor;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:0}
.html-embed .fr .fa span{text-align:left}
.html-embed .fk{flex-direction:column;align-items:flex-start;margin-top:22px}
.html-embed .fk>.fn{flex:none;width:min(100%,300px)}
.html-embed .fk>.fa{flex:none;min-width:0;max-width:none;flex-direction:row-reverse;justify-content:flex-end;align-self:flex-start;gap:10px;margin-left:23px;padding:6px 0}
.html-embed .fk>.fa span{position:static;text-align:left}
.html-embed .fk>.fa i{width:2px;height:28px}
.html-embed .fk>.fa i::after{right:auto;top:auto;left:-4px;bottom:-2px;border-top:8px solid currentColor;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:0}
.html-embed .fs{flex:none;width:2px;height:12px;margin-left:23px}
.html-embed .fb{flex:none;width:calc(100% - 23px);margin-left:23px}
.html-embed .br:first-child::before{top:0}
.html-embed .br .fa{flex:1 1 84px}
.html-embed .br .fn{flex:1 1 150px;padding:8px 10px}
.html-embed .ld{grid-template-columns:minmax(0,1.25fr) 52px minmax(0,1fr)}
.html-embed .ld .fn{padding:8px}
.html-embed .ld .fn b{font-size:14px}
.html-embed .ld .fn small{font-size:12.5px}
.html-embed .ld .fa{padding:0 4px}
.html-embed .ld .fa span{right:6px}
.html-embed .bb span{font-size:12.5px}
}
.html-embed .lsr{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}
.html-embed .lsw{display:inline-flex;gap:2px;background:var(--muted);border-radius:999px;padding:3px;margin:0 0 20px}
.html-embed .lsw label{padding:4px 16px;border-radius:999px;font-size:14px;line-height:1.5;cursor:pointer;color:var(--foreground);user-select:none}
.html-embed #lang-zh:checked ~ .lsw label[for="lang-zh"],.html-embed #lang-en:checked ~ .lsw label[for="lang-en"]{background:var(--foreground);color:var(--background)}
.html-embed #lang-zh:focus-visible ~ .lsw label[for="lang-zh"],.html-embed #lang-en:focus-visible ~ .lsw label[for="lang-en"]{outline:2px solid var(--accent);outline-offset:2px}
.html-embed #lang-zh:checked ~ .le,.html-embed #lang-en:checked ~ .lz{display:none}
.html-embed .alt-title{font-size:1.35em;font-weight:600;line-height:1.35;margin:0 0 12px}
</style>

<div class="html-embed" lang="zh-CN">
<input class="lsr" type="radio" name="post-lang" id="lang-zh" checked>
<input class="lsr" type="radio" name="post-lang" id="lang-en">
<div class="lsw"><label for="lang-zh" lang="zh-CN">中文</label><label for="lang-en" lang="en">English</label></div>
<section class="lz" lang="zh-CN">
<p>这一天我在一个 Claude 项目里干活。项目里有一个主对话，每件工作另有自己的线程（thread）。一天下来我往主对话里丢了十来条消息：有的开出了新线程，有的当场得到回答，有的被转进了已有的线程。于是我问接待我的那个 Claude：你是怎么分的？和我们自己做的 Super Agent 引擎比，哪种做法更好？</p>
<p>这篇把它的回答、我当天看到的行为，和 <a href="/posts/super-agent-mechanism/">Super Agent</a>（下文叫 SA）引擎的做法摆在一起。主对话里的那个 Claude 下文叫<strong>协调者</strong>。协调者这一边，我只写看得见的行为，不猜它内部怎么写的。引擎这一边根据 2026 年 12 月 2 日的代码写成，我只读了代码，<strong>没有为这篇文章重新跑测试</strong>。</p>

<div class="tldr"><p>一句话：协调者读懂每条消息的意思，再从三个动作里选一个。引擎让每条事件按固定顺序过一串检查，只在三处问一个很小的模型。没有哪种做法处处更好：没人盯着时，引擎的做法更安全；人就在对话里时，协调者的做法更好用。</p></div>

<h2>协调者：先读懂意思，再选一个动作</h2>
<p>第一个问题是这条消息写在哪。写在某个线程里的消息，直接到那个线程里干活的 Claude 手上。这像订阅了一个话题，不需要任何判断。</p>
<p>写在主对话里的消息才到协调者手上。它读完之后三选一：一句话能答的，自己答；是一件新工作，开一个新线程；这件事已经有线程在管，转给那个线程。它自己的说法是，这里没有固定规则，是对每条消息的判断。</p>
<figure class="fl">
<div class="fr ln"><div class="fn"><b>线程里的消息</b><small>你写在某个线程里</small></div><div class="fa"><span>原样送达，不做路由判断</span><i></i></div><div class="fn"><b>那个线程</b><small>里面干活的 Claude</small></div></div>
<div class="fk"><div class="fn"><b>主对话里的消息</b><small>你写在项目的主对话里</small></div><div class="fa"><span>先到</span><i></i></div><div class="fn hi"><b>协调者</b><small>读懂意思 · 没有固定规则</small></div><div class="fs"></div><div class="fb"><div class="br"><div class="fa"><span>一句话能答</span><i></i></div><div class="fn"><b>自己回答</b><small>就在主对话里</small></div></div><div class="br"><div class="fa"><span>一件新工作</span><i></i></div><div class="fn"><b>开一个新线程</b><small>一件工作一个线程</small></div></div><div class="br"><div class="fa"><span>已有线程在管</span><i></i></div><div class="fn"><b>转给那个线程</b><small>这件事归它管</small></div></div></div></div>
<figcaption>只有带强调色的那一步在做决定，而且它是靠读消息做的决定。</figcaption>
</figure>
<h3>当天我的消息都去了哪</h3>
<div class="tw"><table>
<thead><tr><th>我的消息（缩写）</th><th>动作</th><th>去了哪</th></tr></thead>
<tbody>
<tr><td>讲讲 SA 引擎的本体</td><td>开新线程</td><td>讲解本体的线程</td></tr>
<tr><td>写一篇博客</td><td>开新线程</td><td>写博客的线程</td></tr>
<tr><td>审计 SA 引擎</td><td>开新线程</td><td>审计引擎的线程</td></tr>
<tr><td>这是写死的吗？</td><td>当场回答</td><td>主对话</td></tr>
<tr><td>也许工单应该叫线程</td><td>当场回答</td><td>主对话</td></tr>
<tr><td>关于飞书话题的一个设计意见</td><td>转发</td><td>正在给一个概念改名的线程</td></tr>
<tr><td>还有别的线程概念吗？</td><td>转发</td><td>同一个改名的线程</td></tr>
<tr><td>把你的做法画出来</td><td>开新线程</td><td>画图的线程，这篇的图出自它</td></tr>
</tbody>
</table></div>
<p>看最后两条转发。「还有别的线程概念吗？」这句话里没有任何线程的名字，也没有可以拿来匹配的键。协调者是从内容认出这件事归谁的。</p>

<h2>引擎：一串固定顺序的检查</h2>
<p>SA 的引擎读的是外部来源的事件：飞书的消息、Jira 工单的变化、git 的评审和 CI 结果、定时器。每条事件走同一串检查，哪一步有了结论就停。检查是代码，用到的规则是存下来、带版本的记录。消息的正文从不决定谁带授权、放行了什么、回复送到哪。</p>
<figure class="fl">
<div class="ld">
<div class="fn st"><b>从一个来源读到一条事件</b><small>飞书、Jira、git 或定时器</small></div>
<div class="dn"><i></i></div>
<div class="fn q"><b>是引擎自己发出的回复吗？</b></div><div class="fa"><span>是</span><i></i></div><div class="fn ex"><b>作废</b></div>
<div class="dn"><i></i><span>不是</span></div>
<div class="fn q"><b>有未结束的工单订阅了这个话题吗？</b><small>话题键精确相等</small></div><div class="fa"><span>有</span><i></i></div><div class="fn ex"><b>交给那张工单的会话</b><small>沿用那张工单的授权单</small></div>
<div class="dn"><i></i><span>没有</span></div>
<div class="fn q hi"><em>小模型</em><b>有已结束的工单订阅了这个话题吗？</b><small>结束不到 7 天 · 作者带授权</small></div><div class="fa"><span>有</span><i></i></div><div class="fn ex"><b>重开那张工单</b><small>除非模型有把握说无关</small></div>
<div class="dn"><i></i><span>没有</span></div>
<div class="fn q"><b>有存下的规则命中吗？</b><small>事件种类、作者、字段，不看正文</small></div><div class="fa"><span>没有</span><i></i></div><div class="fn ex"><b>忽略</b><small>冲着 owner 来的可以交去分诊</small></div>
<div class="dn"><i></i><span>有</span></div>
<div class="fn q hi"><em>小模型</em><b>规则里的 judge 条件成立吗？</b><small>只有带这句条件的规则才问</small></div><div class="fa"><span>拿不准</span><i></i></div><div class="fn ex"><b>挡下，等 owner</b><small>任务收件箱里的一张卡</small></div>
<div class="dn"><i></i><span>成立</span></div>
<div class="fn q"><b>回到来源再读一遍，还一样吗？</b><small>动手之前的核对</small></div><div class="fa"><span>不一样</span><i></i></div><div class="fn ex"><b>作废</b></div>
<div class="dn"><i></i><span>一样</span></div>
<div class="fn q hi"><em>小模型</em><b>和某张已有的工单是同一件事吗？</b><small>只问没被订阅过的话题</small></div><div class="fa"><span>0.8 以上</span><i></i></div><div class="fn ex"><b>并入那张工单</b><small>那张工单自己的规则允许时</small></div>
<div class="dn"><i></i><span>不是，或拿不准</span></div>
<div class="fn fin"><b>开一张新工单，授权单锁定</b><small>工单订阅这个话题</small></div>
</div>
<figcaption>一条事件在引擎里走的路。带强调色的三步各问一次很小的模型，其余都是代码。图里省略了几种等待：引擎暂停、事件太旧、当天名额用完、规则写了「先问我」。</figcaption>
</figure>
<p><strong>模型用在哪。</strong>三处小模型各回答一个很窄的问题，答案是一个概率。规则里的 judge 条件，0.8 以上算「是」，0.2 以下算「不是」，中间的挡下来交给 owner。「是不是同一件事」要 0.8 以上才并进已有的工单。每个答案只在规则本来就允许的几条路之间选，不给任何人带来授权。</p>
<p><strong>有两种情况会用一个完整的模型会话。</strong>带授权的人在一个有未结束工单的话题里 @ 了机器人时，一个短的后台会话读这条消息，从五个处置里建议一个：并入、另开、停止、报状态、忽略。没有规则命中、而消息是冲着 owner 来的，可以交给对话里的 agent 分诊。两种情况下，会话都只给建议，代码检查之后才执行。</p>
<p><strong>授权单是锁住的。</strong>引擎受理一条事件时，把工单的授权单写一次：依据哪条规则的哪一版、放行了哪些对外动作、回复送到哪。之后再改规则，不影响已经开着的工单。</p>

<h2>并排看：判断放在哪</h2>
<div class="tw"><table>
<thead><tr><th>问题</th><th>协调者</th><th>SA 引擎</th></tr></thead>
<tbody>
<tr><td>谁决定路线</td><td>对消息意思的一次理解，每次重新做</td><td>代码里一串固定顺序的检查，规则是带版本的记录</td></tr>
<tr><td>第一步看什么</td><td>消息写在哪：线程里，还是主对话里</td><td>话题键，和工单订阅的话题精确比对</td></tr>
<tr><td>模型的角色</td><td>模型的判断就是路由</td><td>小模型回答三个窄问题，其余是代码</td></tr>
<tr><td>正文的角色</td><td>正文是主要的输入</td><td>正文从不决定授权、放行和去向</td></tr>
<tr><td>拿不准时</td><td>按最可能的理解去做。你看得到结果，可以纠正</td><td>规则拿不准的挡下等 owner；「同一件事」拿不准的开新工单</td></tr>
<tr><td>授权</td><td>留在你手里。转发一条消息不等于批准任何事，线程在做不可撤销的事之前仍然会问你</td><td>受理时锁进工单的授权单</td></tr>
<tr><td>决定的记录</td><td>对话本身。哪个线程收到了什么，一看就知道</td><td>每条事件一条结论，带原因码、规则 id 和版本。重放得到同样的结果</td></tr>
<tr><td>含糊的消息</td><td>能处理，因为它读的就是意思</td><td>只接得住键和规则能对上的。其余忽略，或交去分诊</td></tr>
</tbody>
</table></div>

<h2>哪种更好，看有没有人盯着</h2>
<div class="two">
<div class="opt"><b>没人盯着：引擎的做法</b><p>SA 在你不在的时候对 Jira、git 和飞书动手。在那里分错一次，可能在任何人看到之前就给同事发了消息，或者改了仓库。固定的检查让结果可以预料，结论的记录让它可以审计，锁住的授权单让一张工单没法自己扩大权限。</p></div>
<div class="opt"><b>人在对话里：协调者的做法</b><p>你的消息很短，几件事混在一起，还常常接着一小时前说过的话。没有哪个键或哪条规则接得住「也许工单应该叫线程」，读懂意思才接得住。猜错的代价很小：你马上看得到，再说一句就纠正了。</p></div>
</div>
<p>两边的代价正好是对方的长处。引擎分不了规则没预料到的消息。协调者的选择不可重复，除了你的注意力，没有别的东西检查它。</p>

<h2>两边已经在几个地方碰头了</h2>
<p>引擎不只有上面那串固定的检查。在 owner 自己的对话里，对话里的 agent 做的判断和协调者是同一类：小事自己办；要改仓库、耗时长的工作，请求开一张工单；owner 明确指着某张工单说话时，把这句话追加到那张工单。区别在后面那一步：引擎先核对这一轮确实是 owner 本人输入的，然后才建工单。</p>
<p>两边的概念几乎一一对得上：</p>
<div class="tw"><table>
<thead><tr><th>协调者这边</th><th>SA 这边</th></tr></thead>
<tbody>
<tr><td>线程</td><td>工单，加上它订阅的话题</td></tr>
<tr><td>线程里的消息直接到那个线程</td><td>已订阅话题里的事件直通给那张工单的会话</td></tr>
<tr><td>开一个新线程</td><td>受理事件，开一张新工单</td></tr>
<tr><td>转给管这件事的线程</td><td>外部事件按「同一件事」并入；owner 对话里追加到指明的工单</td></tr>
<tr><td>当场回答</td><td>对话里的 agent 自己答，或者分诊的结论是「回答」</td></tr>
</tbody>
</table></div>

<h2>引擎可以借的一个做法：拿不准就问</h2>
<p>这个主意是协调者自己提的。「是不是同一件事」这一步，引擎是不声不响地选了一边：小模型的把握不到 0.8，就照常开一张新工单。这样安全，但同一件事可能被分进两张工单。协调者的习惯是，有人能回答时就问。引擎可以对中间那一段照做：在话题里回一句，问发消息的人指的是哪张工单。</p>
<figure class="fl">
<div class="bd">
<div class="bl">现在</div><div class="bb b82"><span>开一张新工单</span><span>并入</span></div>
<div class="bl">设想</div><div class="bb b262"><span>开新单</span><span class="ask">问对方指的是哪张工单</span><span>并入</span></div>
<div class="ax"><span class="t0">0</span><span class="t2">0.2</span><span class="t8">0.8</span><span class="t10">1</span></div>
</div>
<div class="an">小模型对「这条消息和某张已有工单是同一件事」的把握</div>
<figcaption>设想只多出中间那一段：把握在 0.2 到 0.8 之间时，问人而不是猜。0.8 是代码里现在的值；0.2 只是一个建议，照搬了 judge 条件已经在用的「有把握说不是」。</figcaption>
</figure>
<p>有两条底线要留着。这一问是一条对外消息，要过和别的回复一样的放行清单和限速。在这条规则下不带授权的人，不能靠回答这一问去左右一张工单。</p>
<p>回头看，两边在做同一件事：决定一条消息归谁。差别是把判断放在哪。协调者把整个判断交给模型，靠在场的人兜底。引擎把判断压进规则和代码，只给模型留三个窄口，靠记录兜底。选哪一种之前，先问一句：分错的时候，有没有人看着。</p>
</section>
<section class="le" lang="en" data-alt-lang>
<p class="alt-title">Which thread gets the message: a coordinator that reads for meaning, and an engine with fixed checks</p>
<p>I spent this day working in a Claude project. The project has one main chat, and each piece of work has its own thread. During the day I dropped about ten messages into the main chat. Some started a new thread, some got an answer on the spot, and some were sent into a thread that already existed. So I asked the Claude that receives me there: how do you decide? And compared with the Super Agent engine we build ourselves, which way is better?</p>
<p>This post puts three things side by side: its answer, the behaviour I saw that day, and how the <a href="/posts/super-agent-mechanism/#en">Super Agent</a> (SA) engine routes events. I call the Claude in the main chat the <strong>coordinator</strong>. For the coordinator I describe only behaviour that can be seen, and I do not guess how it is built inside. The engine side is written from the code as of 2 December 2026. I read the code and <strong>did not run the tests again for this post</strong>.</p>

<div class="tldr"><p>In one sentence: the coordinator reads each message for its meaning and picks one of three moves. The engine sends each event through a fixed order of checks and asks a very small model at only three of them. Neither way is better everywhere. The engine's way is safer when nobody is watching. The coordinator's way works better when a person is in the conversation.</p></div>

<h2>The coordinator: read for meaning, then pick a move</h2>
<p>The first question is where the message was written. A message inside a thread goes straight to the Claude that works in that thread. This is like a topic subscription and needs no decision.</p>
<p>Only a message in the main chat reaches the coordinator. It reads the message and picks one of three moves. If one line can answer it, the coordinator answers. If it is new work, the coordinator starts a new thread. If a thread already owns the subject, the coordinator forwards the message there. In its own words, there are no fixed rules here. It is a judgement on each message.</p>
<figure class="fl">
<div class="fr ln"><div class="fn"><b>Message in a thread</b><small>you write inside a thread</small></div><div class="fa"><span>delivered as it is, no routing decision</span><i></i></div><div class="fn"><b>That thread</b><small>the Claude working in it</small></div></div>
<div class="fk"><div class="fn"><b>Message in the main chat</b><small>you write in the project chat</small></div><div class="fa"><span>goes to</span><i></i></div><div class="fn hi"><b>Coordinator</b><small>reads for meaning · no fixed rules</small></div><div class="fs"></div><div class="fb"><div class="br"><div class="fa"><span>one line answers it</span><i></i></div><div class="fn"><b>Answers it</b><small>in the main chat</small></div></div><div class="br"><div class="fa"><span>new work</span><i></i></div><div class="fn"><b>Starts a new thread</b><small>one thread per piece of work</small></div></div><div class="br"><div class="fa"><span>a thread owns it</span><i></i></div><div class="fn"><b>Forwards it</b><small>to the thread that owns it</small></div></div></div></div>
<figcaption>Only the accented step makes a decision, and it decides by reading the message.</figcaption>
</figure>
<h3>Where my messages went that day</h3>
<div class="tw"><table>
<thead><tr><th>My message, shortened</th><th>Move</th><th>Where it went</th></tr></thead>
<tbody>
<tr><td>Explain the SA engine's ontology</td><td>New thread</td><td>The thread that explains the ontology</td></tr>
<tr><td>Write a blog post</td><td>New thread</td><td>The thread that writes the post</td></tr>
<tr><td>Audit the SA engine</td><td>New thread</td><td>The thread that audits the engine</td></tr>
<tr><td>Is it hard coded?</td><td>Answered</td><td>The main chat</td></tr>
<tr><td>Maybe ticket should be thread</td><td>Answered</td><td>The main chat</td></tr>
<tr><td>A design point about Lark topics</td><td>Forwarded</td><td>The thread that was renaming a concept</td></tr>
<tr><td>Any other thread concept?</td><td>Forwarded</td><td>The same renaming thread</td></tr>
<tr><td>Draw your way of doing it</td><td>New thread</td><td>The drawing thread, which made the figures here</td></tr>
</tbody>
</table></div>
<p>Look at the two forwarded messages. "Any other thread concept?" contains no thread name and no key that could be matched. The coordinator recognised from the content which thread owned the subject.</p>

<h2>The engine: a fixed order of checks</h2>
<p>The SA engine reads events from outside sources: Lark messages, changes to Jira items, git reviews and CI results, and timers. Each event goes down the same list of checks, and the first check that gives a result ends the walk. The checks are code. The rules they use are saved as versioned records. The text of a message never decides who is authorised, what is allowed, or where a reply goes.</p>
<figure class="fl">
<div class="ld">
<div class="fn st"><b>An event is read from a source</b><small>Lark, Jira, git or a timer</small></div>
<div class="dn"><i></i></div>
<div class="fn q"><b>Is it the engine's own reply coming back?</b></div><div class="fa"><span>yes</span><i></i></div><div class="fn ex"><b>Dropped</b></div>
<div class="dn"><i></i><span>no</span></div>
<div class="fn q"><b>Does an open ticket subscribe to this topic?</b><small>exact match on the topic key</small></div><div class="fa"><span>yes</span><i></i></div><div class="fn ex"><b>Passed to that ticket's session</b><small>under that ticket's mandate</small></div>
<div class="dn"><i></i><span>no</span></div>
<div class="fn q hi"><em>small model</em><b>Does an ended ticket subscribe to this topic?</b><small>ended under 7 days ago · author authorised</small></div><div class="fa"><span>yes</span><i></i></div><div class="fn ex"><b>That ticket is reopened</b><small>unless the model is sure it is unrelated</small></div>
<div class="dn"><i></i><span>no</span></div>
<div class="fn q"><b>Does a saved rule match?</b><small>event kind, author, fields. Never the text</small></div><div class="fa"><span>no</span><i></i></div><div class="fn ex"><b>Ignored</b><small>or triage, if addressed to the owner</small></div>
<div class="dn"><i></i><span>yes</span></div>
<div class="fn q hi"><em>small model</em><b>Does the rule's judge condition hold?</b><small>only for rules that carry one</small></div><div class="fa"><span>not sure</span><i></i></div><div class="fn ex"><b>Held for the owner</b><small>a card in the task inbox</small></div>
<div class="dn"><i></i><span>yes</span></div>
<div class="fn q"><b>Read again at the source: unchanged?</b><small>the check before the engine acts</small></div><div class="fa"><span>no</span><i></i></div><div class="fn ex"><b>Dropped</b></div>
<div class="dn"><i></i><span>yes</span></div>
<div class="fn q hi"><em>small model</em><b>Same matter as an existing ticket?</b><small>only for topics no ticket has subscribed to</small></div><div class="fa"><span>0.8 or more</span><i></i></div><div class="fn ex"><b>Joined to that ticket</b><small>if that ticket's own rule allows it</small></div>
<div class="dn"><i></i><span>no, or not sure</span></div>
<div class="fn fin"><b>New ticket, mandate locked</b><small>the ticket subscribes to the topic</small></div>
</div>
<figcaption>The path of one event through the engine. The three accented checks each make one call to a very small model. Every other check is code. The figure leaves out the waits: a paused engine, old events, a used-up daily limit, and rules that say "ask me first".</figcaption>
</figure>
<p><strong>Where a model is used.</strong> The three small-model checks each answer one narrow question with a probability. For a rule's judge condition, 0.8 or more is a yes and 0.2 or less is a no. Anything between is held for the owner. The same-matter check needs 0.8 or more to join an existing ticket. Each answer only chooses between paths that the rules already allow. It gives authority to nobody.</p>
<p><strong>Two cases use a full model session.</strong> When an authorised person mentions the bot in a topic that has an open ticket, a short background session reads the message and suggests one of five actions: attach, open, stop, status or ignore. When no rule matches a message that is addressed to the owner, the chat agent can triage it. In both cases the session only suggests. Code checks the suggestion before anything happens.</p>
<p><strong>The mandate is locked.</strong> When the engine accepts an event, it writes the ticket's mandate once: the rule and its version, the outward actions that are allowed, and where replies go. A later change to the rule does not change a ticket that is already open.</p>

<h2>Side by side: where the judgement sits</h2>
<div class="tw"><table>
<thead><tr><th>Question</th><th>Coordinator</th><th>SA engine</th></tr></thead>
<tbody>
<tr><td>What decides the route</td><td>A reading of what the message means, made new each time</td><td>A fixed order of checks in code, with rules saved as versioned records</td></tr>
<tr><td>First check</td><td>Where the message was written: in a thread or in the main chat</td><td>The topic key, compared exactly with the topics that tickets subscribe to</td></tr>
<tr><td>Role of a model</td><td>The model's judgement is the router</td><td>A small model answers three narrow questions. Code does the rest</td></tr>
<tr><td>Role of the text</td><td>The text is the main input</td><td>The text never decides authority, allowed actions or destinations</td></tr>
<tr><td>When it is not sure</td><td>It takes the most likely reading. You see the result and can correct it</td><td>An unsure rule match is held for the owner. An unsure same-matter check opens a new ticket</td></tr>
<tr><td>Authority</td><td>Stays with you. Forwarding a message approves nothing, and a thread still asks before a step that cannot be undone</td><td>Locked into the ticket's mandate at acceptance</td></tr>
<tr><td>Record of the decision</td><td>The chat itself. You can see which thread received what</td><td>One decision per event, with a reason code and the rule id and version. A replay gives the same result</td></tr>
<tr><td>Vague messages</td><td>Handled, because meaning is what it reads</td><td>Only what a key or a rule catches. The rest is ignored or goes to triage</td></tr>
</tbody>
</table></div>

<h2>Which is better depends on whether a person is watching</h2>
<div class="two">
<div class="opt"><b>Nobody is watching: the engine's way</b><p>SA acts on Jira, git and Lark while you are away. A wrong route there can send a message to a colleague or change a repository before anyone sees it. Fixed checks make the result predictable. The decision record makes it auditable. The locked mandate means a ticket cannot widen its own authority.</p></div>
<div class="opt"><b>A person is in the conversation: the coordinator's way</b><p>Your messages are short, they mix several things, and they often continue something said an hour ago. No key and no rule would catch "maybe ticket should be thread". Reading for meaning does. A wrong guess costs little, because you see it at once and one more message corrects it.</p></div>
</div>
<p>The cost of each design is the strength of the other. The engine cannot route a message that its rules did not foresee. The coordinator's choices cannot be repeated, and nothing except your attention checks them.</p>

<h2>The two designs already meet in places</h2>
<p>The engine is more than the fixed checks above. In the owner's own chat, the chat agent makes the same kind of judgement as the coordinator. It does a small thing itself. It asks for a ticket when the work changes a repository or takes long. It adds a message to a ticket when the owner clearly points at that ticket. The difference is the next step: the engine first verifies that the owner personally typed that turn, and only then creates the ticket.</p>
<p>The concepts on the two sides line up almost one to one:</p>
<div class="tw"><table>
<thead><tr><th>Coordinator</th><th>SA</th></tr></thead>
<tbody>
<tr><td>Thread</td><td>Ticket, plus the topics it subscribes to</td></tr>
<tr><td>A message in a thread goes straight to that thread</td><td>An event in a subscribed topic passes through to the ticket's session</td></tr>
<tr><td>Start a new thread</td><td>Accept the event and open a new ticket</td></tr>
<tr><td>Forward to the thread that owns the subject</td><td>Outside events join by the same-matter check. In the owner's chat, the message is added to the ticket the owner names</td></tr>
<tr><td>Answer on the spot</td><td>The chat agent answers by itself, or triage decides "answer"</td></tr>
</tbody>
</table></div>

<h2>One habit the engine could borrow: ask when unsure</h2>
<p>This idea came from the coordinator itself. At the same-matter check, the engine picks a side without telling anyone: when the small model is below 0.8, it opens a new ticket. That is safe, but one matter can end up split across two tickets. The coordinator's habit is to ask when a person is there to answer. The engine could do the same for the middle band: reply in the topic and ask the requester which ticket they mean.</p>
<figure class="fl">
<div class="bd">
<div class="bl">Today</div><div class="bb b82"><span>Opens a new ticket</span><span>Joins</span></div>
<div class="bl">Idea</div><div class="bb b262"><span>New ticket</span><span class="ask">Asks the requester which ticket they mean</span><span>Joins</span></div>
<div class="ax"><span class="t0">0</span><span class="t2">0.2</span><span class="t8">0.8</span><span class="t10">1</span></div>
</div>
<div class="an">The small model's confidence that the message is the same matter as an existing ticket</div>
<figcaption>The idea adds only the middle band: between 0.2 and 0.8, ask a person and do not guess. 0.8 is the value in the code today. 0.2 is only a suggestion, copied from the "sure it is not" value that the judge condition already uses.</figcaption>
</figure>
<p>Two limits must stay in place. The question is an outward message, so it must pass the same allow-list and rate limits as any other reply. A person without authority under the rule must not be able to steer a ticket by answering it.</p>
<p>Looking back, both sides do the same job: they decide who gets a message. They differ in where they put the judgement. The coordinator gives the whole judgement to a model and relies on the person who is present. The engine presses the judgement into rules and code, leaves three narrow openings for a model, and relies on records. Before you choose between them, ask one question: when a route is wrong, is anyone watching?</p>
</section>
<script>
(() => {
  const zh = document.getElementById('lang-zh'), en = document.getElementById('lang-en');
  if (!zh || !en) return;
  if (location.hash === '#en') en.checked = true;
  const sync = () => history.replaceState(null, '', en.checked ? '#en' : location.pathname + location.search);
  zh.addEventListener('change', sync);
  en.addEventListener('change', sync);
})();
</script>
</div>
