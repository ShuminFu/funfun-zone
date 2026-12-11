---
title: "Brooks 说的 essential complexity（本质复杂度）是什么？"
description: "Brooks 所说的本质复杂度是问题本身带来的难度，工具能减少偶然困难，却动不了它。"
growth: seedling
planted: 2026-12-11T11:03:29+08:00
draft: false
tags:
  - "ai-agents"
  - "workflow"
---

<style>
.html-embed{overflow-x:auto;max-width:100%}  /* a too-wide table scrolls inside the post, not the page */
</style>

<div class="html-embed" lang="zh-CN">
<p>Brooks 说的 essential complexity（本质复杂度）是问题本身带来的难度。软件必须表达的概念、规则和相互关系，去掉它就等于换了一个问题。这一概念出自 Fred Brooks 1986 年的文章 <a href="https://blog.acolyer.org/2016/09/06/no-silver-bullet-essence-and-accident-in-software-engineering/">No Silver Bullet: Essence and Accidents of Software Engineering</a>，这篇文章在 1987 年发表于 IEEE Computer。</p>
<h2>本质困难与偶然困难</h2>
<p>Brooks 借用亚里士多德的说法，把软件开发的困难分成两种。一种是本质困难，它来自软件的本性。另一种是偶然困难（accidental complexity），指的是我们自己把事情弄得更难，比如手写汇编、等批处理出结果、写样板代码。工具能逐步减少偶然困难，但本质困难会一直存在。他原话的意思是：软件的本质是一套互相咬合的概念，包括数据集、数据之间的关系、算法和函数调用。难的是把这套概念说清楚、设计出来、测试它对不对，而不是把它写成代码。</p>
<h2>让本质困难难以消除的四个性质</h2>
<p>Brooks 列出了让本质困难难以消除的四个性质：</p>
<ul>
<li><strong>复杂性。</strong>软件越大，不同的部件就越多，而且部件之间的交互往往不是线性增加的。</li>
<li><strong>一致性。</strong>软件必须迁就别人定好的接口、制度和法规，其中很多是任意的，没有道理可讲。</li>
<li><strong>易变性。</strong>用户、法律、硬件和应用环境一直在变，软件被逼着跟着改。</li>
<li><strong>不可见性。</strong>软件没有天然的图形表示。任何一张图只能画出控制流、数据流或依赖关系中的一面。</li>
</ul>
<h2>没有银弹</h2>
<p>因此 Brooks 得出了没有银弹的结论：没有任何单一技术能在十年内让生产率、可靠性或简单性提高十倍。更好的语言只能减少偶然困难。他还点名了面向对象、当时的专家系统式 AI 和自动编程，认为它们同样动不了设计本身的复杂度。</p>
<h2>放到 AI 写代码的背景下看</h2>
<p>从 AI 写代码的角度看，AI 主要是在减少把设计写成代码的那部分劳动。决定系统该做什么、怎么拆概念、规则之间怎么配合，这些本质工作仍然存在。这也是为什么规格、判断和验证变得更加重要。关于 AI 与软件工程的关系，可以参见<a href="https://funfun.zone/posts/does-ai-need-software-engineering/">《AI 懂软件工程吗？AI 还需要软件工程吗？》</a>。</p>
</div>
