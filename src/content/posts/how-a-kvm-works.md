---
title: "How a KVM Works: A Lesson You Can Try"
description: "A KVM lets you use a computer from far away, even when it is frozen or has no system yet. Press the buttons and unplug the cables of a working model to see what HDMI, USB and ATX each do, then set up a PiKVM."
growth: seedling
planted: 2026-12-25T10:43:20+08:00
lastTended: 2026-12-25T10:57:23+08:00
draft: false
tags:
  - "hardware"
  - "network"
---

<style>
/* A working model, so it is wider than the text column, like how-ci-cd-works:
   full content width, edge to edge on phones, column width beside the
   Connections sidebar. It sizes to itself (container queries). */
.html-embed .kvm{--bg:light-dark(#fff,#1b0e13);--ink:light-dark(#260a14,#fbeef2);--soft:light-dark(#6b4452,#d3b1bd);--red:light-dark(#b3143f,#7c1031);--tint:light-dark(#fde9ef,#33151f);--mark:light-dark(#b3143f,#ff9ab5);--rule:light-dark(#e6c3ce,#5a2a3a);--yel:#ffd23f;--sans:Inter,"Inter Fallback",system-ui,sans-serif;color-scheme:light;container:kvm / inline-size;width:min(62rem,100vw - 2rem);margin-inline:calc(50% - min(62rem,100vw - 2rem) / 2);background:var(--bg);color:var(--ink);font:17px/1.5 var(--sans)}
html[data-theme="dark"] .html-embed .kvm{color-scheme:dark}
main:has(#local-graph-container) .html-embed .kvm{width:auto;margin-inline:0}
@media(max-width:639px){.html-embed .kvm,main:has(#local-graph-container) .html-embed .kvm{width:auto;margin-inline:-1rem}}
.html-embed .kvm *{box-sizing:border-box;min-width:0}
.html-embed .kvm :is(h2,h3,p,ol,ul,li){margin:0;padding:0;border:0;color:inherit;font-family:inherit;letter-spacing:normal}
.html-embed .kvm h2{font-size:clamp(27px,3.4cqi,38px);line-height:1.1;font-weight:700}
.html-embed .kvm h3{font-weight:700}
.html-embed .kvm .k-band{padding:clamp(28px,4cqi,60px) clamp(16px,4cqi,40px)}
.html-embed .kvm h2{font-size:clamp(27px,3.4cqi,38px);line-height:1.1;font-weight:700;max-width:32ch;text-wrap:balance;margin-bottom:22px}
.html-embed .kvm h3{font-size:21px;line-height:1.2}
.html-embed .kvm p{max-width:66ch}
.html-embed .kvm a{color:var(--mark)}
.html-embed .kvm button{font:600 16px/1.2 var(--sans);min-height:44px;padding:8px 14px;border-radius:8px;border:0;cursor:pointer}
.html-embed .kvm :focus-visible{outline:3px solid #4db8ff;outline-offset:2px}
.html-embed .kvm .k-sim{background:var(--red);color:#fff}
.html-embed .kvm .k-sim header{display:flex;flex-wrap:wrap;gap:10px 40px;align-items:end;justify-content:space-between;margin-bottom:24px}
.html-embed .kvm .k-sim header p{max-width:46ch}
.html-embed .kvm .k-scene{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(56px,.4fr) minmax(96px,.42fr) minmax(130px,.75fr) minmax(0,1.25fr);align-items:center}
.html-embed .kvm .k-cap{font-weight:600;margin-bottom:8px;line-height:1.25}
.html-embed .kvm .k-lap>div{border:7px solid #2b2b31;border-radius:12px 12px 0 0;background:#2b2b31}
.html-embed .kvm .k-bar{background:#e8e8ec;color:#333;font-size:13px;padding:3px 10px;border-radius:5px 5px 0 0;white-space:nowrap;overflow:hidden}
.html-embed .kvm .k-lap::after{content:"";display:block;height:11px;margin:0 -9px;background:#c9c9d1;border-radius:2px 2px 12px 12px}
.html-embed .kvm .k-pc{display:grid;grid-template-columns:minmax(0,1fr) 52px;gap:10px;align-items:end}
.html-embed .kvm .k-pc .k-cap{grid-column:1/-1;margin:0}
.html-embed .kvm .k-mon{border:7px solid #17171b;border-radius:8px;background:#17171b;position:relative;margin-bottom:22px}
.html-embed .kvm .k-mon::after{content:"";position:absolute;left:34%;right:34%;top:calc(100% + 7px);height:15px;background:#17171b;border-radius:0 0 6px 6px}
.html-embed .kvm .k-tower{height:150px;margin-bottom:0;background:linear-gradient(90deg,#3a3a42,#222228);border-radius:6px;display:flex;flex-direction:column;align-items:center;gap:10px;padding-top:14px}
.html-embed .kvm .k-tower i{width:20px;height:20px;border-radius:50%;border:3px solid #888;transition:.3s}
.html-embed .kvm .k-tower i.k-on{border-color:#7dffb0;box-shadow:0 0 10px #7dffb0}
.html-embed .kvm .k-tower b{width:30px;height:5px;background:#55555f;border-radius:2px}
.html-embed .kvm .k-scr{aspect-ratio:16/10;overflow:hidden;font-size:14px;line-height:1.35;padding:10px;background:#000;color:#ddd;display:flex;flex-direction:column;gap:4px}
.html-embed .kvm .k-scr.k-none{align-items:center;justify-content:center;text-align:center;color:#aaa}
.html-embed .kvm .k-scr.k-bios{background:#0f3fa6;color:#fff}
.html-embed .kvm .k-scr.k-crash{background:#1673c9;color:#fff;justify-content:center}
.html-embed .kvm .k-scr.k-install{background:#4a2470;color:#fff;justify-content:center}
.html-embed .kvm .k-scr.k-os{background:linear-gradient(160deg,#3d8f86,#1c4f63)}
.html-embed .kvm .k-win{background:#fff;color:#222;border-radius:6px;padding:6px 10px;flex:1;overflow:hidden;overflow-wrap:anywhere}
.html-embed .kvm .k-win small{display:block;color:#666;font-size:13px;border-bottom:1px solid #ddd;margin-bottom:4px}
.html-embed .kvm .k-pi{background:#141417;border-radius:12px;padding:16px 8px;text-align:center;font-weight:700;box-shadow:0 10px 0 #0003}
.html-embed .kvm .k-pi span{display:block;margin:10px auto 0;background:#04222e;color:#8fe6ff;font-size:13px;font-weight:500;border-radius:4px;padding:4px 2px}
.html-embed .kvm .k-links{display:grid;gap:12px}
.html-embed .kvm .k-link{position:relative;background:none;color:#fff;padding:0 0 13px;min-height:50px;width:100%;border-radius:0;font-size:15px;text-align:center}
.html-embed .kvm button.k-link:hover{background:#ffffff1c}
.html-embed .kvm .k-link small{display:block;font-size:13px;font-weight:500}
.html-embed .kvm .k-link u{position:absolute;left:0;right:0;bottom:3px;height:5px;background:var(--c);border-radius:3px}
.html-embed .kvm .k-link.k-cut u{background:repeating-linear-gradient(90deg,#ffffff70 0 5px,transparent 5px 12px)}
.html-embed .kvm .k-link.k-cut small{text-decoration:none}
.html-embed .kvm .k-link em{position:absolute;width:17px;height:17px;border-radius:50%;background:#fff;border:4px solid #17171b;bottom:-3px;left:0;opacity:0}
.html-embed .kvm .k-say{margin:22px 0 18px;background:#fff;color:#260a14;border-radius:10px;padding:13px 18px;font-size:18px;font-weight:500;min-height:80px;display:flex;align-items:center;max-width:none}
.html-embed .kvm .k-ctl{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;gap:18px 28px}
.html-embed .kvm .k-ctl h3{font-size:16px;margin-bottom:8px}
.html-embed .kvm .k-ctl div div{display:flex;flex-wrap:wrap;gap:8px}
.html-embed .kvm .k-ctl button{background:var(--yel);color:#260a14}
.html-embed .kvm .k-ctl button:hover{background:#ffe07a}
.html-embed .kvm .k-ctl .k-alt{background:transparent;color:#fff;box-shadow:inset 0 0 0 2px #fff}
.html-embed .kvm .k-ctl .k-alt:hover{background:#ffffff26}
.html-embed .kvm .k-tasks{list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.html-embed .kvm .k-tasks li{border-top:4px solid var(--rule);padding-top:12px}
.html-embed .kvm .k-tasks li.k-ok{border-color:var(--mark)}
.html-embed .kvm .k-tasks b{display:block;font-size:20px;line-height:1.2;margin-bottom:6px}
.html-embed .kvm .k-tasks span{color:var(--mark);font-weight:600}
.html-embed .kvm .k-tint{background:var(--tint)}
.html-embed .kvm .k-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px}
.html-embed .kvm .k-three svg{height:74px;display:block;margin-bottom:14px}
.html-embed .kvm .k-three h3{font-size:25px;margin-bottom:6px}
.html-embed .kvm .k-reach{display:grid;grid-template-columns:minmax(76px,150px) repeat(5,minmax(0,1fr));gap:8px 4px;align-items:center}
.html-embed .kvm .k-reach span{font-size:clamp(13px,1.6cqi,16px);text-align:center;font-weight:600;padding:5px 1px;border-radius:6px;line-height:1.15}
.html-embed .kvm .k-reach span.k-now{background:var(--yel);color:#260a14}
.html-embed .kvm .k-reach b{line-height:1.15}
.html-embed .kvm .k-reach i{height:46px;border-radius:6px;font-style:normal;display:grid;place-items:center;font-weight:600;font-size:15px}
.html-embed .kvm .k-reach .k-y{background:var(--red);color:#fff}
.html-embed .kvm .k-reach .k-n{border:2px dashed var(--rule);color:var(--soft)}
.html-embed .kvm .k-note{margin-top:18px;color:var(--soft)}
.html-embed .kvm .k-two{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:28px 60px}
.html-embed .kvm .k-even{grid-template-columns:repeat(2,minmax(0,1fr))}
.html-embed .kvm .k-ms{list-style:none;margin-top:18px}
.html-embed .kvm .k-ms li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;margin-bottom:14px}
.html-embed .kvm .k-ms i{grid-column:1/-1;height:14px;border-radius:4px;background:var(--mark)}
.html-embed .kvm .k-steps{padding:0;list-style:none;counter-reset:s}
.html-embed .kvm .k-steps li{counter-increment:s;padding:0 0 18px 48px;position:relative}
.html-embed .kvm .k-steps li::before{content:counter(s);position:absolute;left:0;top:-2px;width:32px;height:32px;border-radius:50%;background:var(--red);color:#fff;font-weight:700;display:grid;place-items:center}
.html-embed .kvm .k-steps b,.html-embed .kvm .k-pick b{display:block;font-size:19px}
.html-embed .kvm .k-pick{list-style:none;padding:0}
.html-embed .kvm .k-pick li{padding:12px 0;border-top:1px solid var(--rule)}
.html-embed .kvm .k-warn{background:var(--red);color:#fff;border-radius:12px;padding:20px 22px;margin-bottom:26px}
.html-embed .kvm .k-warn h3{margin-bottom:8px}
.html-embed .kvm .k-qs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 50px}
.html-embed .kvm .k-qs h3{margin-bottom:12px}
.html-embed .kvm .k-qs button{display:block;width:100%;text-align:left;margin-bottom:8px;background:var(--bg);color:var(--ink);box-shadow:inset 0 0 0 2px var(--rule);font-weight:500}
.html-embed .kvm .k-qs button.k-r{background:var(--red);color:#fff;box-shadow:none}
.html-embed .kvm .k-qs button.k-w{text-decoration:line-through;color:var(--soft)}
.html-embed .kvm .k-qs p{min-height:3em}
.html-embed .kvm footer{font-size:15px;color:var(--soft)}
@container kvm (max-width:1000px){
.html-embed .kvm .k-scene{grid-template-columns:minmax(0,1fr) 62px 86px 122px minmax(0,1fr)}
.html-embed .kvm .k-net small{display:none}
.html-embed .kvm .k-net{font-size:13px}
.html-embed .kvm .k-pc{grid-template-columns:minmax(0,1fr)}
.html-embed .kvm .k-tower{height:34px;flex-direction:row;padding:0 12px}
.html-embed .kvm .k-ctl{grid-template-columns:repeat(2,auto);justify-content:start}
}
@container kvm (max-width:820px){
.html-embed .kvm .k-scene{grid-template-columns:minmax(0,1fr);justify-items:center}
.html-embed .kvm .k-scene>*{width:100%}
.html-embed .kvm .k-lap,.html-embed .kvm .k-pc{max-width:360px}
.html-embed .kvm .k-pi{max-width:220px}
.html-embed .kvm .k-links{grid-template-columns:repeat(3,minmax(0,1fr));max-width:360px}
.html-embed .kvm .k-links.k-net{grid-template-columns:1fr;width:130px}
.html-embed .kvm .k-link{height:86px;padding:0 4px 0 18px;text-align:left}
.html-embed .kvm .k-link u{left:5px;right:auto;top:0;bottom:0;width:5px;height:auto}
.html-embed .kvm .k-link.k-cut u{background:repeating-linear-gradient(#ffffff70 0 5px,transparent 5px 12px)}
.html-embed .kvm .k-link em{left:-1px;top:0;bottom:auto}
.html-embed .kvm .k-net small{display:block}
.html-embed .kvm .k-pc .k-cap{padding-top:8px}
.html-embed .kvm .k-ctl{grid-template-columns:1fr}
.html-embed .kvm .k-tasks,.html-embed .kvm .k-three,.html-embed .kvm .k-two,.html-embed .kvm .k-qs{grid-template-columns:minmax(0,1fr)}
.html-embed .kvm .k-three svg{height:56px}
}
@container kvm (max-width:560px){
.html-embed .kvm .k-reach{grid-template-columns:repeat(5,minmax(0,1fr))}
.html-embed .kvm .k-reach b{grid-column:1/-1;margin-top:6px}
.html-embed .kvm .k-reach b:empty{display:none}
}
</style>

<div class="html-embed not-prose">
<div class="kvm" lang="en">
<section class="k-band k-sim">
<header><p>A KVM gives you another computer’s <b>k</b>eyboard, <b>v</b>ideo and <b>m</b>ouse. This working model uses a PiKVM. Press the buttons, then unplug a cable.</p></header>
<div class="k-scene">
<div class="k-lap"><p class="k-cap">Your laptop, anywhere</p><div><p class="k-bar">https://pikvm/</p><div class="k-scr k-os" id="kvm-far"><div class="k-win"><small>Notes</small>…</div></div></div></div>
<div class="k-links k-net"><div class="k-link" id="kvm-l-net" style="--c:#fff">Network<small>both ways</small><u></u><em></em></div></div>
<div class="k-pi">PiKVM<span id="kvm-oled">ready</span></div>
<div class="k-links" id="kvm-cables"><button type="button" class="k-link" id="kvm-l-hdmi" style="--c:#7fd4ff" aria-label="Unplug HDMI" title="Unplug">HDMI<small>picture</small><u></u><em></em></button><button type="button" class="k-link" id="kvm-l-usb" style="--c:#ffd23f" aria-label="Unplug USB" title="Unplug">USB<small>keys, mouse, drive</small><u></u><em></em></button><button type="button" class="k-link" id="kvm-l-atx" style="--c:#ffb3c7" aria-label="Unplug ATX" title="Unplug">ATX<small>power button</small><u></u><em></em></button></div>
<div class="k-pc"><p class="k-cap">The computer you control</p><div class="k-mon"><div class="k-scr k-os" id="kvm-near"><div class="k-win"><small>Notes</small>…</div></div></div><div class="k-tower"><i id="kvm-led" class="k-on"></i><b></b><b></b></div></div>
</div>
<p class="k-say" id="kvm-say" role="status">The computer is running. Type “hi” and watch the key travel right, then the picture travel back.</p>
<div class="k-ctl">
<div><h3>Power button, through ATX</h3><div><button type="button" id="kvm-tap">Press</button><button type="button" id="kvm-hold">Hold to force off</button><button type="button" id="kvm-reset">Reset</button></div></div>
<div><h3>Keyboard and drive, through USB</h3><div><button type="button" id="kvm-type">Type “hi”</button><button type="button" id="kvm-del">Del</button><button type="button" id="kvm-enter">Enter</button><button type="button" id="kvm-esc">Esc</button><button type="button" id="kvm-disk">Attach install disk</button></div></div>
<div><h3>Cause trouble</h3><div><button type="button" class="k-alt" id="kvm-boom">Crash the computer</button><button type="button" class="k-alt" id="kvm-over">Start over</button></div></div>
</div>
</section>
<section class="k-band"><h2>Four jobs to try in the model</h2><ol class="k-tasks" id="kvm-tasks"><li><b>Switch it on from far away</b>Press the power button to shut down, then press it again.</li><li><b>Change a BIOS setting</b>Press Reset, then Del while it starts. Enter changes the boot order, Esc saves.</li><li><b>Rescue a frozen computer</b>Crash it. Typing does nothing, so hold the power button, then press it.</li><li><b>Install a system from a disk image</b>Attach the disk, set the BIOS to start from USB, then press Enter in the installer.</li></ol></section>
<section class="k-band k-tint"><h2>Each cable replaces a part of you</h2>
<div class="k-three">
<div><svg viewBox="0 0 120 74" role="img" aria-label="HDMI plug"><path d="M8 14h104v28l-14 18H22L8 42z" fill="none" stroke="var(--mark)" stroke-width="7" stroke-linejoin="round"></path><path d="M28 32h64" stroke="var(--ink)" stroke-width="7"></path></svg><h3>HDMI is your eyes</h3><p>The computer thinks PiKVM is a monitor and sends it a picture. PiKVM streams that picture to your browser, up to 1920×1200 at 60 Hz.</p></div>
<div><svg viewBox="0 0 120 74" role="img" aria-label="USB plug"><rect x="8" y="12" width="104" height="50" rx="4" fill="none" stroke="var(--mark)" stroke-width="7"></rect><path d="M22 28h76" stroke="var(--ink)" stroke-width="14"></path></svg><h3>USB is your hands</h3><p>The computer thinks PiKVM is a normal keyboard and mouse. PiKVM can also pretend to be a CD or USB stick, so a disk image stored on it can start the computer.</p></div>
<div><svg viewBox="0 0 74 74" role="img" aria-label="Power button"><path d="M22 18a27 27 0 1 0 30 0" fill="none" stroke="var(--mark)" stroke-width="7" stroke-linecap="round"></path><path d="M37 8v28" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"></path></svg><h3>ATX is your finger</h3><p>A small board sits on the motherboard’s power and reset button wires, so PiKVM can “press” them. This link is optional. Most laptops have no such pins, so they do without it.</p></div>
</div></section>
<section class="k-band"><h2>A KVM still works when the system doesn’t</h2>
<div class="k-reach" id="kvm-reach"><b></b><span>Off</span><span>BIOS</span><span>Installer</span><span class="k-now">Running</span><span>Crashed</span><b>KVM</b><i class="k-y">Yes</i><i class="k-y">Yes</i><i class="k-y">Yes</i><i class="k-y">Yes</i><i class="k-y">Yes</i><b>Remote desktop</b><i class="k-n">No</i><i class="k-n">No</i><i class="k-n">No</i><i class="k-y">Yes</i><i class="k-n">No</i></div>
<p class="k-note">Remote desktop software, such as TeamViewer, is a program on the computer, so it needs a running system. A KVM is a separate box, so it doesn’t. The yellow label follows the model above. When the computer is off, the KVM needs its ATX link to switch it on.</p></section>
<section class="k-band k-tint" id="kvm-latency"><h2>How much delay will you feel?</h2>
<div class="k-two k-even">
<div><h3>At home, about 50 ms or less</h3><p>That is about 1/20 of a second, so typing and clicking feel close to normal. This is where the time goes on a PiKVM V4, with a 1080p picture at 60 Hz:</p>
<ul class="k-ms"><li><span>Capture the HDMI picture</span><b>17 ms</b><i style="width:85%"></i></li><li><span>Compress the video</span><b>13 ms</b><i style="width:65%"></i></li><li><span>Cross a home network</span><b>under 1 ms</b><i style="width:5%"></i></li><li><span>Show it in your browser</span><b>10 to 20 ms</b><i style="width:100%"></i></li></ul></div>
<div><h3>Far away, add your ping</h3><p>Your key press has to travel there, and the new picture has to travel back. A ping measures that round trip. The away totals are estimates, not measurements:</p>
<ul class="k-ms"><li><span>At home</span><b>about 50 ms</b><i style="width:25%"></i></li><li><span>Same country, 40 ms ping</span><b>about 90 ms</b><i style="width:45%"></i></li><li><span>Another continent, 150 ms ping</span><b>about 200 ms</b><i style="width:100%"></i></li></ul></div>
</div>
<p class="k-note">Even 200 ms is usable for BIOS settings, repairs, installs and office work, but not for fast games. To cut the delay, use Ethernet instead of Wi-Fi, use Chrome, and lower the video bitrate if your connection is slow. With a VPN, a direct connection is faster than one through a relay server.</p></section>
<section class="k-band"><h2>Setting up a PiKVM V4</h2>
<div class="k-two"><ol class="k-steps">
<li><b>Connect the network</b>Ethernet from your router to the bottom right port on the front.</li>
<li><b>Connect HDMI</b>From the computer’s video output to the HDMI input on the rear.</li>
<li><b>Connect USB</b>From the rear OTG port straight to the computer. Some computers can’t see the keyboard in BIOS through a USB hub.</li>
<li><b>Connect ATX if you want power control</b>Fit the small board inside the case, then run the second Ethernet cable to the ATX port. That port is not a network port.</li>
<li><b>Power it on last</b>The first start takes a few minutes. Don’t switch it off during that time.</li>
<li><b>Open it in your browser</b>Go to https://pikvm/ or use the address on its small display. Log in with admin and admin.</li>
<li><b>Mirror the display</b>If you see an empty desktop, the computer is treating PiKVM as a second monitor. Set its displays to mirror.</li>
</ol>
<div><div class="k-warn"><h3>Lock it down first</h3><p>Anyone who gets in has your keyboard and power button. Change both default passwords, the web login and the root account. To reach it from outside home, use a VPN such as Tailscale instead of opening it to the internet.</p></div>
<h3 style="margin-bottom:12px">Which PiKVM?</h3><ul class="k-pick">
<li><b>V4 Mini</b>Compact, for one computer.</li><li><b>V4 Plus</b>The flagship. Can also pass the picture on to a real monitor.</li><li><b>V3 HAT</b>For people who like to build it themselves.</li><li><b>PiKVM Switch</b>An add-on that lets one PiKVM control up to 20 computers.</li></ul></div></div></section>
<section class="k-band k-tint"><h2>Check what you learned</h2><div class="k-qs" id="kvm-qs"><div><h3>Your home server froze and shows a crash screen. What can still reach it?</h3><button type="button" id="kvm-q0-0">Remote desktop software</button><button type="button" id="kvm-q0-1">A KVM</button><button type="button" id="kvm-q0-2">Neither</button><p id="kvm-a0" role="status"></p></div><div><h3>You see the screen, but typing does nothing in the BIOS. What do you check first?</h3><button type="button" id="kvm-q1-0">The HDMI cable</button><button type="button" id="kvm-q1-1">The Wi-Fi password</button><button type="button" id="kvm-q1-2">Whether USB goes through a hub</button><p id="kvm-a1" role="status"></p></div><div><h3>You connect PiKVM to a laptop. What will probably be missing?</h3><button type="button" id="kvm-q2-0">Power button control</button><button type="button" id="kvm-q2-1">The picture</button><button type="button" id="kvm-q2-2">The keyboard</button><p id="kvm-a2" role="status"></p></div><div><h3>You want to use PiKVM while travelling. What is the safer way?</h3><button type="button" id="kvm-q3-0">Open it to the internet</button><button type="button" id="kvm-q3-1">Use a VPN</button><button type="button" id="kvm-q3-2">Keep the default password</button><p id="kvm-a3" role="status"></p></div></div></section>
<footer class="k-band"><p>The model is simplified: real startup screens vary, and the computer’s own monitor is optional. “KVM” is also the name of a Linux feature for running virtual machines, which is unrelated.</p><p style="margin-top:10px">Facts checked in December 2026 against <a href="https://pikvm.org/">pikvm.org</a> and the PiKVM handbook: <a href="https://docs.pikvm.org/v4/">V4 setup</a>, <a href="https://docs.pikvm.org/msd/">virtual drive</a>, <a href="https://docs.pikvm.org/atx_board/">ATX board</a>, <a href="https://docs.pikvm.org/latency">latency</a>, <a href="https://docs.pikvm.org/faq/">FAQ</a>.</p></footer>
</div>
</div>

<script>
(() => {
const $=i=>document.getElementById('kvm-'+i);
const root=document.querySelector('.kvm');
if(!root||root.dataset.ready)return;
root.dataset.ready='1';
const fresh=()=>({pc:'os',text:'',disk:false,usb:false,cut:{},done:{},fixing:false,msg:'The computer is running. Type “hi” and watch the key travel right, then the picture travel back.'});
let S=fresh(),timer=0,busy=false;
const cables=[['hdmi','HDMI','picture','#7fd4ff'],['usb','USB','keys, mouse, drive','#ffd23f'],['atx','ATX','power button','#ffb3c7']];
$('cables').innerHTML=cables.map(([i,n,t,c])=>`<button type="button" class="k-link" id="kvm-l-${i}" style="--c:${c}">${n}<small></small><u></u><em></em></button>`).join('');
const jobs=[['on','Switch it on from far away','Press the power button to shut down, then press it again.'],['bios','Change a BIOS setting','Press Reset, then Del while it starts. Enter changes the boot order, Esc saves.'],['crash','Rescue a frozen computer','Crash it. Typing does nothing, so hold the power button, then press it.'],['install','Install a system from a disk image','Attach the disk, set the BIOS to start from USB, then press Enter in the installer.']];
const stages=[['off','Off'],['bios','BIOS'],['install','Installer'],['os','Running'],['crash','Crashed']];
const screens={
off:['none','No picture. The computer is off.'],
boot:['','<b>Starting…</b><span>Memory OK</span><span>Press Del for BIOS setup</span>'],
bios:()=>['bios',`<b>BIOS setup</b><span>Start from: ${S.usb?'USB drive':'Internal disk'}</span><span>Enter: change</span><span>Esc: save and exit</span>`],
os:()=>['os',`<div class="k-win"><small>Notes</small>${S.text||'…'}</div>`],
crash:['crash','<b>The system stopped.</b><span>It no longer responds to keys.</span>'],
install:['install','<b>System installer</b><span>Started from the USB drive.</span><span>Press Enter to install.</span>']};
const get=k=>typeof screens[k]=='function'?screens[k]():screens[k];
const put=(e,[c,h])=>{e.className=c?'k-scr k-'+c:'k-scr';e.innerHTML=h};
function draw(){
  put($('near'),get(S.pc));
  put($('far'),S.cut.hdmi?['none','No signal. HDMI is unplugged.']:get(S.pc));
  $('led').className=S.pc=='off'?'':'k-on';
  $('oled').textContent=S.disk?'disk attached':'ready';
  $('disk').textContent=S.disk?'Remove install disk':'Attach install disk';
  for(const [i,,t] of cables){const e=$('l-'+i);e.classList.toggle('k-cut',!!S.cut[i]);e.querySelector('small').textContent=S.cut[i]?'plug in':t;e.setAttribute('aria-label',(S.cut[i]?'Plug in ':'Unplug ')+i.toUpperCase());e.title=S.cut[i]?'Plug in':'Unplug'}
  $('say').textContent=S.msg;
  $('tasks').innerHTML=jobs.map(([k,a,b])=>`<li class="${S.done[k]?'k-ok':''}"><b>${a}</b>${b}${S.done[k]?' <span>Done</span>':''}</li>`).join('');
  const now=S.pc=='boot'?'bios':S.pc;
  $('reach').innerHTML='<b></b>'+stages.map(([k,n])=>`<span class="${k==now?'k-now':''}">${n}</span>`).join('')+'<b>KVM</b>'+stages.map(()=>'<i class="k-y">Yes</i>').join('')+'<b>Remote desktop</b>'+stages.map(([k])=>k=='os'?'<i class="k-y">Yes</i>':'<i class="k-n">No</i>').join('');
}
const still=matchMedia('(prefers-reduced-motion:reduce)'),tall=()=>root.clientWidth<=820;
async function dot(id,back){
  if(still.matches)return;const l=$('l-'+id),p=tall()?'top':'left',end=(tall()?l.clientHeight:l.clientWidth)-17+'px';
  const f=[{[p]:'0px',opacity:1},{[p]:end,opacity:1}];
  await l.querySelector('em').animate(back?f.reverse():f,{duration:380,easing:'ease-in-out'}).finished.catch(()=>{});
}
function boot(m){clearTimeout(timer);S.pc='boot';S.msg=m;timer=setTimeout(land,6000)}
function land(){
  if(S.pc!='boot')return;
  if(S.usb&&S.disk&&!S.cut.usb){S.pc='install';S.msg='The computer found PiKVM’s virtual drive and started from it. Press Enter to install.'}
  else{S.pc='os';S.msg='The system is running again.';if(S.wasOff)S.done.on=1;if(S.fixing){S.done.crash=1;S.msg='Rescued. You did it without touching the computer.'}S.wasOff=S.fixing=false}
  draw();
}
const lost={usb:'USB is unplugged, so the computer sees no keyboard, mouse or drive from PiKVM. Click the USB cable to plug it in.',atx:'ATX is unplugged, so PiKVM can’t reach the power button. You would have to walk over and press it.'};
async function send(link,act){
  if(busy)return;busy=true;
  try{await dot('net');
    if(S.cut[link])S.msg=lost[link];
    else{await dot(link);act();draw();if(!S.cut.hdmi&&S.pc!='off'){await dot('hdmi',1);await dot('net',1)}}
  }finally{busy=false;draw()}
}
const START='Starting up. You have a few seconds to press Del for the BIOS.';
const off=m=>{clearTimeout(timer);S.pc='off';S.wasOff=true;S.msg=m};
const on={
tap(){if(S.pc=='off')boot(START);else if(S.pc=='crash')S.msg='A short press only asks the system to shut down, and this one is frozen. Hold the button instead.';else off(S.pc=='os'?'The system shut down cleanly. PiKVM has its own power, so it is still here. Press again to start the computer.':'The computer is off. Press again to start it.')},
hold(){S.pc=='off'?S.msg='It is already off. Use a short press to start it.':off('Forced off, like holding the real button for a few seconds. Now press it to start.')},
reset(){S.pc=='off'?S.msg='Reset does nothing while the computer is off.':boot('Restarting. Press Del now for the BIOS.')},
type(){if(S.pc=='os'){S.text=(S.text+'hi ').slice(-60);S.msg='The key went over the network, into PiKVM, and out of USB as a normal key press. The new picture came back over HDMI.'}else S.msg=dead()},
del(){if(S.pc=='boot'){clearTimeout(timer);S.pc='bios';S.msg='You are in the BIOS. No operating system is running, so remote desktop software could not show you this.'}else S.msg=S.pc=='os'||S.pc=='bios'?'Del opens the BIOS only while the computer is starting. Press Reset first.':dead()},
enter(){if(S.pc=='bios'){S.usb=!S.usb;S.changed=true;S.msg=S.usb?'It will now start from USB if a disk is attached. Press Esc to save.':'It will now start from its internal disk. Press Esc to save.'}
 else if(S.pc=='install'){S.pc='os';S.text='Fresh system installed.<br>';S.disk=S.usb=S.wasOff=S.fixing=false;S.done.install=1;S.msg='Installed, with no real USB stick. This model also removed the disk and reset the boot order for you.'}
 else if(S.pc=='os'){S.text=(S.text+'<br>').split('<br>').slice(-3).join('<br>');S.msg='A new line. Enter is just another key press over USB.'}else S.msg=dead()},
esc(){if(S.pc=='bios'){if(S.changed)S.done.bios=1;S.changed=false;boot('Saved. The computer is starting again.')}else S.msg=S.pc=='os'?'Esc has nothing to close here. It saves and exits in the BIOS.':dead()},
disk(){S.disk=!S.disk;S.msg=S.disk?'PiKVM now looks like a USB drive holding an installer. To start from it, press Reset, then Del, and change the boot order.':'The virtual drive is unplugged.'}};
function dead(){return{off:'The computer is off, so the key has no effect. Press the power button first.',crash:'The frozen system ignores the key, but you can still see its crash screen. Hold the power button.',boot:'Only Del does something while it starts.',bios:'In the BIOS, use Enter to change the setting or Esc to save.',install:'The installer is waiting for Enter.'}[S.pc]}
for(const k in on)$(k).onclick=()=>send(['tap','hold','reset'].includes(k)?'atx':'usb',on[k]);
$('boom').onclick=()=>{if(busy)return;if(S.pc=='off')S.msg='It is off, so there is nothing to crash. Start it first.';else{clearTimeout(timer);S.pc='crash';S.fixing=true;S.msg='The system froze. Remote desktop software has just lost its connection. Can you still see the screen?'}draw()};
$('over').onclick=()=>{if(busy)return;clearTimeout(timer);S=fresh();draw()};
const gone={hdmi:'HDMI is out. Your keys still arrive, but you are working blind.',usb:'USB is out. You can watch the screen, but not type.',atx:'ATX is out. Everything works except the power buttons. This is how it is with most laptops.'};
for(const [i,n] of cables)$('l-'+i).onclick=()=>{if(busy)return;S.cut[i]=!S.cut[i];S.msg=S.cut[i]?gone[i]:n+' is connected again.';draw()};
const Q=[['Your home server froze and shows a crash screen. What can still reach it?',['Remote desktop software','A KVM','Neither'],1,'The KVM reads the HDMI signal, so it doesn’t care whether the system is healthy.'],
['You see the screen, but typing does nothing in the BIOS. What do you check first?',['The HDMI cable','The Wi-Fi password','Whether USB goes through a hub'],2,'Keys travel over USB, and some BIOSes can’t find a keyboard behind a hub.'],
['You connect PiKVM to a laptop. What will probably be missing?',['Power button control','The picture','The keyboard'],0,'Most laptops have no ATX pins to connect. HDMI and USB still work.'],
['You want to use PiKVM while travelling. What is the safer way?',['Open it to the internet','Use a VPN','Keep the default password'],1,'A VPN such as Tailscale lets only your own devices reach it.']];
$('qs').innerHTML=Q.map(([q,o],i)=>`<div><h3>${q}</h3>${o.map((t,j)=>`<button type="button" id="kvm-q${i}-${j}">${t}</button>`).join('')}<p id="kvm-a${i}" role="status"></p></div>`).join('');
const pick=(i,j)=>{const ok=j==Q[i][2];$(`q${i}-${j}`).className=ok?'k-r':'k-w';$('a'+i).textContent=ok?'Right. '+Q[i][3]:'Not that one. Try again.'};
Q.forEach((q,i)=>q[1].forEach((_,j)=>$(`q${i}-${j}`).onclick=()=>pick(i,j)));
draw();
})();
</script>
