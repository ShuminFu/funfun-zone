---
title: "How CI/CD Works: A Lesson You Can Replay"
description: "CI/CD means that machines test every change to your code, then package and publish it, so nobody has to do it by hand. This lesson replays four real GitHub Actions runs, including the one where Linux passed and the Mac and Windows did not."
growth: seedling
planted: 2026-12-24T14:28:33+08:00
lastTended: 2026-12-24T14:28:33+08:00
draft: false
tags:
  - "ci-cd"
  - "testing"
  - "workflow"
---

<style>
/* The lesson is wider than the text column: it takes the site's full content
   width, and goes edge to edge on phones. If the Connections sidebar appears,
   it falls back to the column. Everything inside sizes to the lesson itself
   (container queries), not to the window. */
.html-embed .cicd{--steel:#d5dbe0;--paper:#fff;--ink:#0c0d0e;--soft:#3f474d;--line:#aab4bb;--red:#e8251a;--redtext:#b8150b;--panel:#0c0d0e;color-scheme:light;container-type:inline-size;width:min(62rem,100vw - 2rem);margin-inline:calc(50% - min(62rem,100vw - 2rem)/2);background:var(--steel);color:var(--ink);font:16px/1.55 Inter,"Inter Fallback",system-ui,sans-serif}
html[data-theme="dark"] .html-embed .cicd{--steel:#16191c;--paper:#20252a;--ink:#f1f3f4;--soft:#b3bcc3;--line:#454e55;--red:#ff4a3d;--redtext:#ff7a70;--panel:#000;color-scheme:dark}
main:has(#local-graph-container) .html-embed .cicd{width:auto;margin-inline:0}
@media(max-width:639px){.html-embed .cicd,main:has(#local-graph-container) .html-embed .cicd{width:auto;margin-inline:-1rem}}
.html-embed .cicd *{box-sizing:border-box;min-width:0}
.html-embed .cicd :is(h2,h3,.ci-clock,.ci-big){font-family:Inter,"Inter Fallback",system-ui,sans-serif;font-weight:600;line-height:1.08;letter-spacing:-.032em;margin:0;padding:0;border:0;color:inherit;text-wrap:balance}
.html-embed .cicd h2{font-size:clamp(27px,3.8cqi,40px)}
.html-embed .cicd h3{font-size:20px;line-height:1.25;letter-spacing:-.02em}
.html-embed .cicd p{margin:0;max-width:68ch}
.html-embed .cicd a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.html-embed .cicd :is(a,button,input,summary):focus-visible{outline:3px solid var(--red);outline-offset:3px}
.html-embed .cicd :is(code,pre){font:14px/1.6 "JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-ligatures:none;background:none;border:0;border-radius:0;padding:0;margin:0;color:inherit}
.html-embed .cicd code{overflow-wrap:anywhere}
.html-embed .cicd pre{overflow-x:auto}
.html-embed .cicd pre code{overflow-wrap:normal}
.html-embed .cicd .ci-band{padding:clamp(36px,5cqi,60px) clamp(16px,4cqi,40px);scroll-margin-top:72px}
.html-embed .cicd .ci-band>*+*{margin-top:18px}
.html-embed .cicd .ci-paper{background:var(--paper)}
.html-embed .cicd .ci-night{background:var(--panel);color:#f1f3f4;--soft:#b3bcc3;--line:#4a535a;--red:#ff4a3d}
.html-embed .cicd .ci-soft{color:var(--soft)}
.html-embed .cicd .ci-top{padding-block:22px}
.html-embed .cicd .ci-top p{font-size:18px}
.html-embed .cicd nav{display:flex;gap:22px;overflow-x:auto}
.html-embed .cicd nav a{flex:none;padding-block:10px;font-weight:600;font-size:15px}
.html-embed .cicd .ci-col{display:grid;gap:16px;align-content:start}
/* replay */
.html-embed .cicd .ci-replay{display:grid;grid-template-columns:minmax(0,1fr)}
.html-embed .cicd .ci-read{background:var(--panel);color:#f1f3f4;--red:#ff4a3d;padding:22px clamp(16px,4cqi,40px);display:flex;flex-direction:column;gap:14px}
.html-embed .cicd .ci-fit{container-type:inline-size}
.html-embed .cicd .ci-clock{font-size:min(35cqw,150px);line-height:.95;font-variant-numeric:tabular-nums;letter-spacing:-.055em}
.html-embed .cicd .ci-read h2{font-size:24px}
.html-embed .cicd .ci-read p{color:#c9d0d5}
.html-embed .cicd .ci-ctl{display:flex;gap:14px;align-items:center;margin-top:auto}
.html-embed .cicd button{font:600 16px/1.2 Inter,"Inter Fallback",system-ui,sans-serif;min-height:44px;cursor:pointer;border-radius:4px}
.html-embed .cicd pre button{min-height:0;color:inherit}
.html-embed .cicd #ci-play{background:#ff4a3d;color:#0c0d0e;border:0;padding:0 22px;flex:none;min-width:92px}
.html-embed .cicd input[type=range]{flex:1;height:44px;margin:0;accent-color:#ff4a3d;background:none}
.html-embed .cicd .ci-board{padding:18px clamp(16px,4cqi,40px) 22px;background:var(--paper)}
.html-embed .cicd .ci-runs{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:6px;margin-bottom:12px}
.html-embed .cicd .ci-runs button{background:none;color:var(--ink);border:1.5px solid var(--line);padding:8px 10px;text-align:left;font-size:15px}
.html-embed .cicd .ci-runs button[aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.html-embed .cicd .ci-lane{padding-block:8px;border-top:1px solid var(--line)}
.html-embed .cicd .ci-lane div:first-child{display:flex;justify-content:space-between;gap:12px;font-size:15px;line-height:1.35}
.html-embed .cicd .ci-lane b{flex:none}
.html-embed .cicd .ci-lane span{text-align:right;color:var(--soft)}
.html-embed .cicd .ci-lane .ci-bad{color:var(--redtext);font-weight:600}
.html-embed .cicd .ci-track{position:relative;height:16px;margin-top:6px}
.html-embed .cicd .ci-track i{position:absolute;top:0;bottom:0}
.html-embed .cicd .ci-track .ci-wait{background:repeating-linear-gradient(90deg,var(--line) 0 4px,transparent 4px 9px);top:6px;bottom:6px}
.html-embed .cicd .ci-run{background:var(--ink)}
.html-embed .cicd .ci-err{background:var(--red)}
.html-embed .cicd .ci-tick{width:1px;background:var(--paper)}
.html-embed .cicd .ci-note{font-size:14px;color:var(--soft);margin-top:8px}
.html-embed .cicd .ci-scale{display:flex;justify-content:space-between;font-size:14px;color:var(--soft);border-top:1px solid var(--line);padding-top:6px;font-variant-numeric:tabular-nums}
/* sections */
.html-embed .cicd :is(.ci-three,.ci-two){display:grid;gap:clamp(20px,3.4cqi,40px);grid-template-columns:minmax(0,1fr)}
.html-embed .cicd .ci-stair>div{border-top:6px solid var(--ink);padding-top:14px;display:grid;gap:10px;align-content:start}
.html-embed .cicd .ci-stair>.ci-off{border-top-style:dotted}
.html-embed .cicd .ci-state{font-weight:600}
.html-embed .cicd .ci-big{font-size:clamp(44px,7cqi,72px)}
.html-embed .cicd .ci-bars{display:grid;gap:9px}
.html-embed .cicd .ci-bar{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;font-size:15px;line-height:1.35}
.html-embed .cicd .ci-bar i{grid-column:1/-1;height:12px;margin-top:4px;background:var(--ink)}
.html-embed .cicd .ci-night .ci-bar i{background:#f1f3f4}
.html-embed .cicd .ci-bar.ci-hot i{background:var(--red)}
.html-embed .cicd .ci-bar span:nth-child(2){font-variant-numeric:tabular-nums}
.html-embed .cicd .ci-bar small{grid-column:1/-1;font-size:14px;color:var(--soft);margin-top:3px}
.html-embed .cicd .ci-case{display:grid;gap:12px;align-content:start}
.html-embed .cicd .ci-case pre{background:var(--steel);padding:12px 14px;white-space:pre-wrap;overflow-wrap:anywhere}
.html-embed .cicd .ci-hl{color:var(--redtext);font-weight:600}
.html-embed .cicd .ci-gate{display:grid;gap:4px;align-content:start}
.html-embed .cicd .ci-gate label{display:grid;grid-template-columns:28px minmax(0,1fr);gap:4px 12px;padding:12px 0;border-top:1px solid var(--line);cursor:pointer;min-height:44px}
.html-embed .cicd .ci-gate input{width:24px;height:24px;margin:0;accent-color:var(--red)}
.html-embed .cicd .ci-gate code{grid-column:2;color:var(--soft)}
.html-embed .cicd #ci-out{background:var(--panel);color:#f1f3f4;padding:clamp(20px,3cqi,34px);display:grid;gap:12px;align-content:center;min-height:230px}
.html-embed .cicd #ci-out.ci-go{background:#d91f14;color:#fff}
.html-embed .cicd #ci-out h3{font-size:clamp(26px,3.4cqi,38px);line-height:1.08;letter-spacing:-.032em}
.html-embed .cicd .ci-file>div{display:grid;gap:10px clamp(20px,3cqi,40px);grid-template-columns:minmax(0,1fr);padding-block:18px;border-top:1px solid var(--line)}
.html-embed .cicd .ci-file h3{margin-bottom:6px}
.html-embed .cicd :is(ol,ul){margin:0;padding-left:1.3em;max-width:68ch}
.html-embed .cicd ol{list-style:decimal}
.html-embed .cicd ul{list-style:disc}
.html-embed .cicd li{margin:0;padding:0}
.html-embed .cicd li+li{margin-top:9px}
.html-embed .cicd .ci-try pre{border:1px solid var(--line);padding:14px 16px}
.html-embed .cicd summary{cursor:pointer;font-weight:600;padding-block:10px;min-height:44px}
.html-embed .cicd details{border-block:1px solid var(--line);max-width:68ch}
.html-embed .cicd details p{padding-bottom:14px}
.html-embed .cicd .ci-foot{font-size:14px;color:var(--soft);padding-block:24px}
@container(min-width:660px){
.html-embed .cicd .ci-replay{grid-template-columns:2fr 3fr}
.html-embed .cicd .ci-read{padding-right:22px}
.html-embed .cicd .ci-board{padding-left:22px}
.html-embed .cicd .ci-three{grid-template-columns:repeat(3,minmax(0,1fr))}
.html-embed .cicd :is(.ci-two,.ci-file>div){grid-template-columns:repeat(2,minmax(0,1fr))}
}
</style>

<div class="html-embed not-prose" lang="en">
<div class="cicd">
<div class="ci-band ci-top"><p>These are real runs from one of my projects: a server, plus a small program for Mac, Windows and Linux. Pick a run, press Play, and watch one strip for each job.</p></div>
<section class="ci-replay" aria-label="Replay of real runs">
<div class="ci-read">
<div class="ci-fit"><div class="ci-clock" id="ci-clock">6:43</div></div>
<h2 id="ci-head">All passed, version 0.3.0 is out</h2>
<p id="ci-say">A change was merged into main. Five jobs ran at the same time, each on its own machine. The Mac came last because it waited five minutes for a free machine. Only then did the release start.</p>
<div class="ci-ctl"><button id="ci-play" type="button">Play</button><input id="ci-time" type="range" min="0" max="403" value="403" aria-label="Time in the run"></div>
</div>
<div class="ci-board">
<div class="ci-runs" id="ci-runs" role="group" aria-label="Choose a run"><button type="button" data-run="merge" aria-pressed="true">Release 0.3.0</button><button type="button" data-run="pr" aria-pressed="false">Before merge</button><button type="button" data-run="fail" aria-pressed="false">First failure</button><button type="button" data-run="nomac" aria-pressed="false">No free Mac</button></div>
<div id="ci-lanes"><div class="ci-lane"><div><b>Linux test</b><span>Passed in 2:31</span></div><div class="ci-track"><i class="ci-wait" style="left:0.00%;width:1.74%"></i><i class="ci-run" style="left:1.74%;width:37.47%"></i><i class="ci-tick" style="left:2.23%"></i><i class="ci-tick" style="left:2.48%"></i><i class="ci-tick" style="left:2.73%"></i><i class="ci-tick" style="left:2.73%"></i><i class="ci-tick" style="left:10.67%"></i><i class="ci-tick" style="left:14.64%"></i><i class="ci-tick" style="left:28.78%"></i><i class="ci-tick" style="left:29.53%"></i><i class="ci-tick" style="left:29.53%"></i><i class="ci-tick" style="left:38.21%"></i></div></div>
<div class="ci-lane"><div><b>Windows test</b><span>Passed in 3:03</span></div><div class="ci-track"><i class="ci-wait" style="left:0.00%;width:0.50%"></i><i class="ci-run" style="left:0.50%;width:45.41%"></i><i class="ci-tick" style="left:0.74%"></i><i class="ci-tick" style="left:0.99%"></i><i class="ci-tick" style="left:2.23%"></i><i class="ci-tick" style="left:3.47%"></i><i class="ci-tick" style="left:4.96%"></i><i class="ci-tick" style="left:18.61%"></i><i class="ci-tick" style="left:26.30%"></i><i class="ci-tick" style="left:28.54%"></i><i class="ci-tick" style="left:30.77%"></i><i class="ci-tick" style="left:41.44%"></i><i class="ci-tick" style="left:42.93%"></i></div></div>
<div class="ci-lane"><div><b>Mac test</b><span>Passed in 1:18</span></div><div class="ci-track"><i class="ci-wait" style="left:0.00%;width:74.94%"></i><i class="ci-run" style="left:74.94%;width:19.35%"></i><i class="ci-tick" style="left:75.19%"></i><i class="ci-tick" style="left:75.68%"></i><i class="ci-tick" style="left:75.93%"></i><i class="ci-tick" style="left:76.18%"></i><i class="ci-tick" style="left:80.40%"></i><i class="ci-tick" style="left:83.13%"></i><i class="ci-tick" style="left:85.86%"></i><i class="ci-tick" style="left:86.35%"></i><i class="ci-tick" style="left:91.32%"></i><i class="ci-tick" style="left:92.06%"></i></div></div>
<div class="ci-lane"><div><b>Server image</b><span>Passed in 0:56</span></div><div class="ci-track"><i class="ci-wait" style="left:0.00%;width:1.74%"></i><i class="ci-run" style="left:1.74%;width:13.90%"></i><i class="ci-tick" style="left:1.99%"></i><i class="ci-tick" style="left:2.48%"></i><i class="ci-tick" style="left:2.73%"></i><i class="ci-tick" style="left:14.39%"></i><i class="ci-tick" style="left:14.89%"></i></div></div>
<div class="ci-lane"><div><b>Programs</b><span>Passed in 2:17</span></div><div class="ci-track"><i class="ci-wait" style="left:0.00%;width:1.49%"></i><i class="ci-run" style="left:1.49%;width:34.00%"></i><i class="ci-tick" style="left:1.74%"></i><i class="ci-tick" style="left:1.99%"></i><i class="ci-tick" style="left:2.23%"></i><i class="ci-tick" style="left:2.48%"></i><i class="ci-tick" style="left:33.50%"></i><i class="ci-tick" style="left:34.00%"></i></div></div>
<div class="ci-lane"><div><b>Release</b><span>Passed in 0:15</span></div><div class="ci-track"><i class="ci-wait" style="left:94.54%;width:1.74%"></i><i class="ci-run" style="left:96.28%;width:3.72%"></i><i class="ci-tick" style="left:96.53%"></i><i class="ci-tick" style="left:96.77%"></i><i class="ci-tick" style="left:97.27%"></i><i class="ci-tick" style="left:98.01%"></i><i class="ci-tick" style="left:99.50%"></i></div></div></div>
<div class="ci-scale"><span>0:00</span><span id="ci-end">6:43</span></div>
<p class="ci-note">A job is a list of steps that runs on one machine. Server image builds the server and checks that it answers. Programs builds the downloads.</p>
</div>
</section>
<section class="ci-band" id="ci-words">
<nav aria-label="Sections of this lesson"><a href="#ci-words">The letters</a><a href="#ci-mac">The Mac</a><a href="#ci-why">Why three systems</a><a href="#ci-gate">The release rule</a><a href="#ci-file">The file</a><a href="#ci-limits">Cost and limits</a><a href="#ci-try">Try it</a></nav>
<h2>CI tests the change, CD gets it to people</h2>
<p>"CD" stands for two different things, and people often mix them up. Two more words help: a pull request is a proposed change, and merging adds it to main, the official copy of the code.</p>
<div class="ci-three ci-stair">
<div><h3>Continuous integration</h3><p>Every change is tested as soon as it is pushed, together with all the code that is already there. Problems show up while the change is still small.</p><p class="ci-state">This project: yes, on every pull request and every merge.</p></div>
<div><h3>Continuous delivery</h3><p>Every change that passes is turned into something people can use, such as a download. A person still decides when to install it.</p><p class="ci-state">This project: yes. When the version number goes up, programs for 6 systems appear on its Releases page.</p></div>
<div class="ci-off"><h3>Continuous deployment</h3><p>Every change that passes goes live by itself, with no person in between. Many websites work this way.</p><p class="ci-state">This project: no. The server and the computers are updated by hand. The program can run commands on those computers, so a bad update would reach all of them at once.</p></div>
</div>
</section>
<section class="ci-band ci-night" id="ci-mac">
<h2>The Mac is borrowed for about a minute</h2>
<div class="ci-two">
<div class="ci-col">
<p>One line in the project, <code>macos-latest</code>, asks GitHub for a Mac. GitHub starts a new virtual machine, which is a complete computer running as a program inside a bigger one. This one had macOS 26.7.3, an Apple chip with 3 cores, and 7 GB of memory.</p>
<p>Nobody sits at it. A small program called the runner copies the code, follows the steps in order, and sends back a log. Then GitHub throws the whole machine away. The next run gets a clean one, so nothing left over from last time can hide a problem.</p>
<p>No computer of mine takes part in this. The test connects the borrowed Mac to a server that runs on that same Mac.</p>
<p>The two red steps are the main reason to borrow a Mac. They need a real desktop system, so a Linux server cannot check them.</p>
<p>Lume makes the same kind of virtual Mac, but on an Apple silicon Mac that you own. GitHub's needs no Mac of yours. In exchange, you wait in line, and in a private repository you pay by the minute.</p>
</div>
<div class="ci-col"><h3>78 seconds inside the Mac</h3><div class="ci-bars"><div class="ci-bar"><span>Getting the machine, the code and the tools ready</span><span>5 s</span><i style="width:25%"></i></div>
<div class="ci-bar"><span>Looking for suspicious code</span><span>17 s</span><i style="width:85%"></i></div>
<div class="ci-bar"><span>Unit tests</span><span>11 s</span><i style="width:55%"></i><small>Small checks of single parts of the program.</small></div>
<div class="ci-bar ci-hot"><span>Using the real screen, mouse and keyboard</span><span>11 s</span><i style="width:55%"></i><small>Opens TextEdit, takes a screenshot, types a sentence, saves it with Command-S, and checks the file.</small></div>
<div class="ci-bar"><span>Installing the test tools</span><span>2 s</span><i style="width:10%"></i></div>
<div class="ci-bar"><span>End-to-end tests</span><span>20 s</span><i style="width:100%"></i><small>31 tests go the whole way: sign in, connect a computer, run commands and edit files through the server.</small></div>
<div class="ci-bar ci-hot"><span>Installing the background service</span><span>3 s</span><i style="width:15%"></i><small>Installs the program the way a person would, checks that it connects by itself, then removes it.</small></div>
<div class="ci-bar"><span>Cleaning up</span><span>9 s</span><i style="width:45%"></i></div></div></div>
</div>
</section>
<section class="ci-band ci-paper" id="ci-why">
<h2>Linux said yes. The Mac and Windows said no.</h2>
<p>In the project's very first run, all tests passed on Linux. The same code failed on the other two systems within a minute, for two very different reasons.</p>
<div class="ci-two">
<div class="ci-case"><h3>On the Mac, the test was wrong</h3><p>The test blocks a folder named <code>private</code> and checks that the name never shows up in a listing. But a Mac keeps temporary files under a folder that is also called <code>private</code>, so the word was always there.</p><pre>/<span class="ci-hl">private</span>/var/folders/…/work</pre><p><b>Fix:</b> the test folder is now called <code>vault</code>. The program itself was fine.</p></div>
<div class="ci-case"><h3>On Windows, the program was wrong</h3><p>The test runs a command that must fail. It did fail, but the program reported exit code 0, which means success. Anyone who trusted that number would have believed that a failed command had worked.</p><pre>Get-Item C:\does-not-exist
<span class="ci-hl">exit code 0</span></pre><p><b>Fix:</b> the program now checks PowerShell's own success flag right after the command.</p></div>
</div>
<p>The next version was pushed two minutes later. Windows failed twice more, and the fifth run was the first to pass everywhere. That loop of push, see red, fix and push again is what CI feels like day to day.</p>
</section>
<section class="ci-band" id="ci-gate">
<h2>A release needs three yeses</h2>
<p>Nobody clicks "publish" in this project. The workflow file holds the rule. Switch the conditions to see what GitHub would do.</p>
<div class="ci-two">
<div class="ci-gate" id="ci-gates">
<label><input type="checkbox" id="ci-g-tests" checked><b>Every job before it passed</b><code>needs: [test, image, programs]</code></label>
<label><input type="checkbox" id="ci-g-main"><b>The change is on the main branch</b><code>if: github.ref == 'refs/heads/main'</code></label>
<label><input type="checkbox" id="ci-g-version" checked><b>The version number is new</b><code>if gh release view "$version" …</code></label>
</div>
<div id="ci-out" aria-live="polite"><h3>Ready to merge, not released</h3><p>The checks are green on the pull request, and the release job is skipped. This is where a person reads the change and decides to merge it.</p></div>
</div>
</section>
<section class="ci-band ci-paper" id="ci-file">
<h2>The whole pipeline is one text file</h2>
<p>GitHub looks for files in the folder <code>.github/workflows</code>. This project has one, <code>ci.yml</code>. It is stored with the code, so a change to the pipeline is reviewed like any other change. These are its main parts as they were for version 0.3.0.</p>
<div class="ci-file"><div><div><h3>Trigger</h3><p>When to start: on every pull request, on every push to main, or when someone presses the button by hand.</p></div><pre><code>on:
  push:
    branches: [main]
  pull_request:
  workflow_dispatch:</code></pre></div>
<div><div><h3>Matrix and runner</h3><p>A runner is the machine that does the work. The matrix runs the same job once for each system in the list. If one fails, the others still finish, so you see every problem at once.</p></div><pre><code>strategy:
  fail-fast: false
  matrix:
    os:
      - ubuntu-latest
      - windows-latest
      - macos-latest
runs-on: ${{ matrix.os }}</code></pre></div>
<div><div><h3>Steps and actions</h3><p>Steps run from top to bottom, and the job stops at the first one that fails. "uses" borrows a ready-made step, called an action. "run" types a command, just as you would in a terminal.</p></div><pre><code>steps:
  - uses: actions/checkout@v5
  - run: go vet ./...
  - run: go test ./...</code></pre></div>
<div><div><h3>Artifact</h3><p>Each job has its own machine, so files must be handed over. The Programs job stores its files as an artifact, and the Release job picks them up.</p></div><pre><code>- uses: actions/upload-artifact@v6
  with:
    name: programs
    path: build/*.tar.gz</code></pre></div>
<div><div><h3>Permissions</h3><p>GitHub gives each run a temporary key to the repository. Here it can only read. The Release job alone may write, because it has to publish.</p></div><pre><code>permissions:
  contents: read</code></pre></div>
<div><div><h3>Concurrency</h3><p>If you push again while tests are running, the old run is stopped, since nobody needs its answer any more. That is why a list of runs often shows some as cancelled.</p></div><pre><code>concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true</code></pre></div></div>
</section>
<section class="ci-band" id="ci-limits">
<div class="ci-two">
<div class="ci-col"><h2>The Mac is the expensive part</h2>
<p class="ci-big">$0.21</p>
<p>That is what the run that published 0.3.0 comes to at GitHub's list prices. Each job is rounded up to a full minute.</p>
<div class="ci-bars"><div class="ci-bar ci-hot"><span>Mac, 2 min at $0.062</span><span>$0.124</span><i style="width:100%"></i></div>
<div class="ci-bar"><span>Linux, 8 min at $0.006</span><span>$0.048</span><i style="width:38.7%"></i></div>
<div class="ci-bar"><span>Windows, 4 min at $0.010</span><span>$0.040</span><i style="width:32.3%"></i></div></div>
<p>The repository is private, so these minutes count. GitHub's Free plan includes $12 of machine time a month, or about 56 runs like this one. In a public repository these machines are free, but everyone can read the code.</p></div>
<div class="ci-col"><h2>Green has limits</h2>
<p>A green check means that everything someone thought of testing works on clean machines. For this project, it does not cover:</p>
<ul><li><b>The real service it connects to.</b> The tests use a stand-in that acts like it.</li><li><b>A real restart.</b> The test installs the background service and checks that it connects, but never reboots the machine.</li><li><b>Real people's computers.</b> They have their own settings, permissions and system versions.</li></ul>
<p>Red has limits too. The "No free Mac" run above is red although no test failed. So read the log before you blame the code.</p></div>
</div>
</section>
<section class="ci-band ci-night ci-try" id="ci-try">
<h2>Turn it red on purpose</h2>
<p>The quickest way to understand CI is to break something harmless and watch it get caught. All you need is a GitHub account.</p>
<div class="ci-two">
<div class="ci-col">
<ol><li>Create a new public repository on GitHub, so the machines are free.</li><li>Add a file called <code>Greeting.txt</code>, with a capital G and any text in it.</li><li>Add a second file called <code>.github/workflows/ci.yml</code> with the text shown here, and commit it. Its last line asks for <code>greeting.txt</code>, with a small g.</li><li>Guess first: which of the three systems will turn red?</li><li>Open the <b>Actions</b> tab and watch the three jobs. Click the red one to read its log.</li><li>Correct the name in <code>ci.yml</code>, commit again, and watch everything turn green.</li></ol>
</div>
<div class="ci-col">
<pre><code>on: push
jobs:
  test:
    strategy:
      fail-fast: false
      matrix:
        os:
          - ubuntu-latest
          - windows-latest
          - macos-latest
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v5
      - run: cat greeting.txt</code></pre>
<p class="ci-soft">This publishes nothing. Delete the repository when you are done.</p>
<details><summary>Show the answer</summary><p>Only Linux. To Windows and the Mac, <code>Greeting.txt</code> and <code>greeting.txt</code> are the same file. To Linux they are two different names, and the second one does not exist. This is a common reason why code works on one person's laptop and fails on a server.</p></details>
</div>
</div>
</section>
<div class="ci-band ci-foot">
<p>Times, results and logs come from the project's own runs on GitHub on 24 December 2026. The project is private, so the runs are not linked. Machine sizes and prices come from GitHub's pages on <a href="https://docs.github.com/en/actions/reference/runners/github-hosted-runners">its runners</a>, <a href="https://docs.github.com/en/billing/reference/actions-runner-pricing">prices per minute</a> and <a href="https://docs.github.com/billing/managing-billing-for-github-actions/about-billing-for-github-actions">billing</a>, read the same day.</p>
</div>
</div>
<script>
(() => {
const root=document.querySelector('.cicd');
if(!root||root.dataset.ready)return;
root.dataset.ready='1';
const DATA={
merge:[
{"n":"Linux test","q":0,"s":7,"e":158,"r":"success","st":[["Getting the machine ready",7],["Copying the code",9],["Installing Go",10],["Installing Node.js",11],["Looking for suspicious code",11],["Unit tests",43],["Formatting and data races",59],["Installing the test tools",116],["Checking types",119],["End-to-end tests",119],["Cleaning up",154]]},
{"n":"Windows test","q":0,"s":2,"e":185,"r":"success","st":[["Getting the machine ready",3],["Copying the code",4],["Installing Go",9],["Installing Node.js",14],["Looking for suspicious code",20],["Unit tests",75],["Using the real screen, mouse and keyboard",106],["Installing the test tools",115],["End-to-end tests",124],["Installing the background service",167],["Cleaning up",173]]},
{"n":"Mac test","q":0,"s":302,"e":380,"r":"success","st":[["Getting the machine ready",302],["Copying the code",303],["Installing Go",305],["Installing Node.js",306],["Looking for suspicious code",307],["Unit tests",324],["Using the real screen, mouse and keyboard",335],["Installing the test tools",346],["End-to-end tests",348],["Installing the background service",368],["Cleaning up",371]]},
{"n":"Server image","q":0,"s":7,"e":63,"r":"success","st":[["Getting the machine ready",8],["Copying the code",10],["Building the server image",11],["Checking that the server answers",58],["Cleaning up",60]]},
{"n":"Programs","q":0,"s":6,"e":143,"r":"success","st":[["Getting the machine ready",7],["Copying the code",8],["Installing Go",9],["Building for 6 systems",10],["Handing over the files",135],["Cleaning up",137]]},
{"n":"Release","q":381,"s":388,"e":403,"r":"success","st":[["Getting the machine ready",389],["Copying the code",390],["Collecting the files",392],["Publishing the release",395],["Cleaning up",401]]}],
pr:[
{"n":"Linux test","q":0,"s":8,"e":87,"r":"success","st":[["Getting the machine ready",9],["Copying the code",10],["Installing Go",11],["Installing Node.js",17],["Looking for suspicious code",21],["Unit tests",26],["Formatting and data races",39],["Installing the test tools",66],["Checking types",69],["End-to-end tests",69],["Cleaning up",83]]},
{"n":"Windows test","q":0,"s":3,"e":126,"r":"success","st":[["Getting the machine ready",4],["Copying the code",5],["Installing Go",15],["Installing Node.js",31],["Looking for suspicious code",39],["Unit tests",51],["Using the real screen, mouse and keyboard",78],["Installing the test tools",88],["End-to-end tests",96],["Installing the background service",115],["Cleaning up",121]]},
{"n":"Mac test","q":0,"s":3,"e":68,"r":"success","st":[["Getting the machine ready",4],["Copying the code",6],["Installing Go",8],["Installing Node.js",17],["Looking for suspicious code",21],["Unit tests",23],["Using the real screen, mouse and keyboard",34],["Installing the test tools",47],["End-to-end tests",49],["Installing the background service",61],["Cleaning up",64]]},
{"n":"Server image","q":0,"s":6,"e":48,"r":"success","st":[["Getting the machine ready",7],["Copying the code",8],["Building the server image",9],["Checking that the server answers",45],["Cleaning up",47]]},
{"n":"Programs","q":0,"s":7,"e":186,"r":"success","st":[["Getting the machine ready",8],["Copying the code",10],["Installing Go",10],["Building for 6 systems",15],["Handing over the files",183],["Cleaning up",184]]},
{"n":"Release","q":186,"s":null,"e":186,"r":"skipped","st":[]}],
fail:[
{"n":"Linux test","q":0,"s":8,"e":44,"r":"success","st":[["Getting the machine ready",9],["Copying the code",10],["Installing Node.js",11],["Installing the test tools",13],["Checking types",23],["End-to-end tests",24],["Building",40],["Cleaning up",41]]},
{"n":"Windows test","q":0,"s":2,"e":51,"r":"failure","st":[["Getting the machine ready",3],["Copying the code",4],["Installing Node.js",9],["Installing the test tools",14],["End-to-end tests",23,1],["Cleaning up",47]]},
{"n":"Mac test","q":0,"s":2,"e":27,"r":"failure","st":[["Getting the machine ready",3],["Copying the code",4],["Installing Node.js",6],["Installing the test tools",8],["End-to-end tests",13,1],["Cleaning up",23]]},
{"n":"Server image","q":0,"s":18,"e":42,"r":"success","st":[["Getting the machine ready",19],["Copying the code",22],["Building the server image",23],["Checking that the server answers",38],["Cleaning up",39]]}],
nomac:[
{"n":"Linux test","q":0,"s":7,"e":79,"r":"success","st":[["Getting the machine ready",8],["Copying the code",9],["Installing Go",10],["Installing Node.js",14],["Looking for suspicious code",15],["Unit tests",22],["Formatting and data races",34],["Installing the test tools",61],["Checking types",64],["End-to-end tests",64],["Cleaning up",77]]},
{"n":"Windows test","q":0,"s":2,"e":134,"r":"success","st":[["Getting the machine ready",3],["Copying the code",4],["Installing Go",10],["Installing Node.js",29],["Looking for suspicious code",47],["Unit tests",59],["Installing the test tools",95],["End-to-end tests",104],["Installing the background service",123],["Cleaning up",129]]},
{"n":"Mac test","q":0,"s":null,"e":900,"r":"cancelled","st":[]},
{"n":"Server image","q":0,"s":7,"e":74,"r":"success","st":[["Getting the machine ready",7],["Copying the code",10],["Building the server image",13],["Checking that the server answers",70],["Cleaning up",71]]},
{"n":"Programs","q":0,"s":5,"e":128,"r":"success","st":[["Getting the machine ready",6],["Copying the code",7],["Installing Go",8],["Building for 6 systems",12],["Handing over the files",124],["Cleaning up",125]]},
{"n":"Release","q":901,"s":null,"e":900,"r":"skipped","st":[]}]};
const RUNS={
merge:{"head":"All passed, version 0.3.0 is out","say":"A change was merged into main. Five jobs ran at the same time, each on its own machine. The Mac came last because it waited five minutes for a free machine. Only then did the release start."},
pr:{"head":"All passed, ready to merge","say":"The same checks ran on that change while it was still a proposal. This time a Mac was free at once. The release was skipped, because the change was not on main yet."},
fail:{"head":"Two systems failed","say":"The very first run of the project. Linux passed, but the Mac and Windows tests found problems. Red here is good news: it was caught before anyone used it."},
nomac:{"head":"Red, but no test failed","say":"No Mac was free. The Mac test never started, and GitHub gave up after 15 minutes. The whole run still counts as failed, because a missing answer is not a yes."}};
const $=i=>document.getElementById('ci-'+i), mmss=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
let run='merge', at=null, timer=0;
const still=matchMedia('(prefers-reduced-motion:reduce)');
const jobs=()=>DATA[run], total=()=>Math.max(...jobs().map(j=>j.e));
// One strip: dotted while waiting for a machine, solid while running, red from the failed step on.
function lane(j,t){
  const T=total(), pc=x=>(100*x/T).toFixed(2)+'%', seg=(c,a,b)=>b>a?`<i class="ci-${c}" style="left:${pc(a)};width:${pc(b-a)}"></i>`:'';
  const from=j.s??j.e, bad=j.st.find(x=>x[2]), now=Math.min(t,j.e), redFrom=bad?bad[1]:j.e;
  let bars=seg('wait',j.q,Math.min(t,from)), text, cls='';
  if(j.s!==null&&t>=j.s){
    bars+=seg('run',j.s,Math.min(now,redFrom))+seg('err',redFrom,now);
    bars+=j.st.filter(x=>x[1]>j.s&&x[1]<now).map(x=>`<i class="ci-tick" style="left:${pc(x[1])}"></i>`).join('');
  }
  if(t>=j.e&&(t>=j.q||j.r==='skipped')){
    if(j.r==='success')text=`Passed in ${mmss(j.e-j.s)}`;
    if(j.r==='failure'){text=`Failed: ${bad[0].toLowerCase()}`;cls=' class="ci-bad"'}
    if(j.r==='cancelled'){text='Gave up: no Mac for 15:00';cls=' class="ci-bad"'}
    if(j.r==='skipped')text='Skipped: not on main';
  }else if(t<j.q||j.r==='skipped')text='Locked until the others pass';
  else if(j.s===null||t<j.s)text=j.n==='Mac test'?'Waiting for a free Mac':'Waiting for a machine';
  else text=j.st.filter(x=>x[1]<=t).pop()?.[0]??'Getting the machine ready';
  return `<div class="ci-lane"><div><b>${j.n}</b><span${cls}>${text}</span></div><div class="ci-track">${bars}</div></div>`;
}
function headline(t){
  const js=jobs(), on=js.filter(j=>j.s!==null&&t>=j.s&&t<j.e);
  if(t>=total())return RUNS[run].head;
  if(js.some(j=>j.r==='failure'&&t>=j.e))return 'A test has failed';
  if(on.length>1)return `${on.length} machines are working`;
  if(on.length)return on[0].n==='Release'?'Publishing the release':'1 machine is working';
  if(t<9)return 'GitHub is finding machines';
  return js.some(j=>j.n==='Mac test'&&t<(j.s??j.e))?'Waiting for a free Mac':'Next: the release';
}
function draw(){
  const T=total(), t=Math.min(at??T,T), clock=mmss(Math.round(t));
  $('clock').textContent=clock;
  $('time').max=T; $('time').value=t; $('time').setAttribute('aria-valuetext',clock);
  $('end').textContent=mmss(T);
  $('lanes').innerHTML=jobs().map(j=>lane(j,t)).join('');
  $('head').textContent=headline(t);
  $('say').textContent=RUNS[run].say;
  for(const b of $('runs').children)b.setAttribute('aria-pressed',b.dataset.run===run);
}
function stop(){cancelAnimationFrame(timer);timer=0;$('play').textContent=still.matches?'Next':'Play'}
function play(){
  const T=total();
  if(at===null||at>=T)at=0;
  // With reduced motion the button steps from event to event.
  if(still.matches){at=jobs().flatMap(j=>[j.s,j.e]).filter(x=>x!==null&&x>at).sort((a,b)=>a-b)[0]??T;draw();return}
  let last=performance.now(); $('play').textContent='Pause';
  const step=now=>{at=Math.min(T,at+Math.max(0,now-last)/16000*T);last=now;draw();if(at<T)timer=requestAnimationFrame(step);else stop()};
  timer=requestAnimationFrame(step);
}
$('play').onclick=()=>timer?stop():play();
$('time').oninput=e=>{const v=+e.target.value;stop();at=v;draw()};
$('runs').onclick=e=>{const k=e.target.closest('button')?.dataset.run;if(!k)return;stop();run=k;at=null;draw()};
function gate(){
  const [tests,main,fresh]=['g-tests','g-main','g-version'].map(i=>$(i).checked);
  const [h,p]=!tests?['Nothing is published','The release job is skipped, even if the change is already on main. The version that people can download stays as it was.']
    :!main?['Ready to merge, not released','The checks are green on the pull request, and the release job is skipped. This is where a person reads the change and decides to merge it.']
    :!fresh?['Nothing new to release','The release job starts, sees that this version exists already, says so in the log, and ends green. Small fixes can go into main without a new version.']
    :['A new version is published','The release job collects the programs and puts them on the Releases page. That is how 0.3.0 came out.'];
  $('out').className=tests&&main&&fresh?'ci-go':'';
  $('out').innerHTML=`<h3>${h}</h3><p>${p}</p>`;
}
$('gates').onchange=gate;
stop();draw();gate();
})();
</script>
</div>
