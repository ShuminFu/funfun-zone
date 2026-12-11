---
title: "AI 懂软件工程吗？AI 还需要软件工程吗？"
description: "AI 懂软件工程的知识，但不会自觉按软件工程的原则去做，所以它生成的代码目前还达不到按软件工程理念做出来的水平。"
growth: seedling
planted: 2026-12-11T10:42:33+08:00
draft: false
tags:
  - "ai-agents"
  - "workflow"
---

<style>
.html-embed{overflow-x:auto;max-width:100%}  /* a too-wide table scrolls inside the post, not the page */
</style>

<div class="html-embed" lang="zh-CN">
<p>AI 懂软件工程的知识，能复述原则、套用模式，但它不会自觉按这些原则做。所以 AI 仍然需要软件工程，自己直接生成的东西目前还达不到按软件工程理念做出来的水平，尤其在可维护性上。AI 还会放大架构和代码设计做得好或做得差的后果，系统日后的稳定性、可维护性和维护成本都深受这一点影响。</p>
<h2>懂不等于会用</h2>
<p>IEEE Software 2026 年 11–12 月专刊里有一项研究，看大模型能不能识别代码里的坏味道（code smell，指写法上的隐患）。结论是模型能写出通顺的解释，却经常发现不了这些可维护性问题，见 <a href="https://www.computer.org/csdl/magazine/so/2026/06/11775076/2l8HLf6Vx28">AI Models for Code Improvement</a>。</p>
<h2>实际数据也是代码写得更多，结构却更差</h2>
<p><a href="https://www.gitclear.com/the_ai_code_quality_maintainability_gap">GitClear 2026 年的报告</a>分析了 2023 到 2026 年的 6.23 亿次代码变更。重复的代码块增加了 81%，重构（把代码挪到更合理的位置）减少了 70%，改动一年以上老代码的比例减少了 74%。</p>
<p><a href="https://www.swarmia.com/answers/is-ai-generated-code-making-software-quality-worse/">Swarmia 在 2026 年 12 月 10 日的汇总</a>里，2026 年 11 月的一项调查显示，44% 的团队随着 AI 代码增多，线上缺陷或事故也变多了。卡内基梅隆大学对 518 个开源仓库的研究发现，引入编程智能体后，静态分析警告增加约 18%，认知复杂度增加约 39%。也有反例：合并队列公司 Mergify 统计的约 15.3 万次合并里，AI 辅助的合并请求弄坏主分支的比例更低，是 1.9% 对 4.4%。</p>
<h2>软件工程的重心在换，但没有消失</h2>
<p><a href="https://www.computerweekly.com/opinion/Software-engineering-is-dead-long-live-software-engineering">Alan Brown 在 Computer Weekly 的文章</a>借用了 Google 白皮书的一句话：生成已经解决了，验证、判断和定方向成了新的手艺。他的观点是，智能体会忠实、快速地实现一份糟糕的规格，所以规格写错的后果会被放大。决定系统该做什么、权衡取舍、出了问题负责，这些事仍然要人来做。</p>
<p>所以比较准确的说法是：AI 能很快写出能跑的代码，小功能、一次性脚本常常不比人差。但它默认不会替你做复用、重构、边界设计和长期维护这些事。这些恰恰是软件工程的核心，现在更多是靠规格、测试和评审，提前交给 AI，再检查它有没有做到。</p>
</div>
