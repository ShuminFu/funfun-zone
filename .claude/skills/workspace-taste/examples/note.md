---
title: "Sample: a thread at work"
description: "A sample note for the workspace-taste skill. It holds one mock with a live line, ready to copy."
planted: 2026-12-25
tags:
  - "sample"
draft: true
---

<style>
/* Put style.css here, without the sections this mock does not use: 4, 7, 8, 11, 12 and 13. */

/* Rules for this mock alone, also under .ws */
.ws {
  .chat { padding: 28px 32px 20px; }
  @media (max-width: 640px) { .chat { padding: 24px 16px 16px; } }
}
</style>

While a thread works, one grey line under its checklist says what is happening now. It shows the newest step, whether the thread or one of its subagents took it.

<figure>
<div class="ws not-prose" id="ws-live" lang="en">
<div class="bar">List the books to repair<button class="btn is-soft push" type="button">Pause</button></div>
<div class="chat">
<div class="mine">can you find out how many books need new spines</div>
<p>I’ll count them shelf by shelf, with one helper for each floor.</p>
<ol class="steps">
<li class="is-done"><svg class="mark is-done" role="img" aria-label="Done"><use href="#ws-m-done"/></svg><span>Split the shelves between two helpers</span></li>
<li><svg class="mark is-working" role="img" aria-label="Working"><use href="#ws-m-working"/></svg><span>Count the loose spines</span></li>
<li><svg class="mark is-idle" role="img" aria-label="Not started"><use href="#ws-m-idle"/></svg><span>Write the repair list</span></li>
</ol>
<div class="live"><span class="live-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="live-text"><span>Running subagent</span></span><span class="live-detail"></span></div>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="ws-m-done" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="m5.25 8.2 1.98 2.33 3.51-4.78" fill="none" style="stroke: var(--ground)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ws-m-working" viewBox="0 0 16 16"><g class="mark-trail" fill="currentColor"><circle cx="12.24" cy="12.24" r="1"/><circle cx="8" cy="14" r="1"/><circle cx="3.76" cy="12.24" r="1"/><circle cx="2" cy="8" r="1"/><circle cx="3.76" cy="3.76" r="1"/><circle cx="8" cy="2" r="1"/><circle cx="12.24" cy="3.76" r="1"/><circle cx="14" cy="8" r="1"/></g><circle class="mark-arc" cx="8" cy="8" r="6.25" pathLength="360" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="200 160" stroke-dashoffset="-45"/></symbol>
<symbol id="ws-m-idle" viewBox="0 0 16 16"><g fill="currentColor"><circle cx="12.24" cy="12.24" r="1"/><circle cx="8" cy="14" r="1"/><circle cx="3.76" cy="12.24" r="1"/><circle cx="2" cy="8" r="1"/><circle cx="3.76" cy="3.76" r="1"/><circle cx="8" cy="2" r="1"/><circle cx="12.24" cy="3.76" r="1"/><circle cx="14" cy="8" r="1"/></g></symbol>
</svg>
</div>
<figcaption>The thread’s own step comes back as soon as a subagent’s step ends.</figcaption>
</figure>

<script>
(() => {
  // Put live.js here.

  // Seconds, kind of dots, sentence, file name. A step with no sentence is the thread's own.
  const steps = [
    [2.6], [5.2, 'code', 'Comparing the two shelf plans'], [1.4], [1.9, 'read', 'Reading', 'repairs.csv'], [0.7],
    [5.6, 'code', 'Checking which spines came loose this year'], [2.2], [4.8, 'code', 'Counting the sea charts again'],
  ];
  const mock = document.getElementById('ws-live');
  const button = mock.querySelector('button');
  const say = liveLine(mock.querySelector('.live'));
  let at = 0;
  let timer;
  const next = () => {
    const [seconds, kind, text = 'Running subagent', detail] = steps[at++ % steps.length];
    say({ text, detail, kind });
    timer = setTimeout(next, seconds * 1000);
  };
  // A line that never stops moving needs a way to stop it.
  button.addEventListener('click', () => {
    const paused = mock.classList.toggle('is-paused');
    button.textContent = paused ? 'Play' : 'Pause';
    if (paused) clearTimeout(timer);
    else next();
  });
  next();
})();
</script>
