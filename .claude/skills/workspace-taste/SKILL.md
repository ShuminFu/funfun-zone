---
name: workspace-taste
description: Draw mock interfaces of a chat or agent product in the quiet style measured on Claude's own pages. Use when a note needs a mock thread list, chat, status marks, checklist, "what it is doing now" line, file card, side window, reply box, project list, form, settings, menu, usage numbers, loading or empty page, when asked to make a mock "look like Claude", or when such a mock looks off (spacing, greys, icon weight, Chinese text). The site's own pages follow the same rules, but are built from src/styles/parts.css; design-audit checks those.
---

# Workspace taste

A calm white page. Near-black text in two strengths, small marks that carry
the state, and colour only where someone has to look.

The values were measured on Claude's project, settings and library pages. The
fonts are stand-ins, the icons are redrawn and the content is invented. The
same values are drawn as 23 pieces on a canvas:
https://funfun.zone/taste/claude-projects/

The site itself wears this style too. Its own parts are the `ui-*` classes in
`src/styles/parts.css`, made from the same numbers but tied to the site's
colour themes. Use those for a page or component of the site, and the `ws`
stylesheet here for a mock inside a note. The rules below hold for both.

## Use it

Find the part below, open its example in a browser and copy from there. The
examples follow the system's light or dark setting; `data-theme="dark"` on
`<html>` forces one.

| To draw | Example | Sections of [style.css](style.css) |
|---|---|---|
| Side rail, tabs, thread list, file cards | [threads.html](examples/threads.html) | 4 to 8 |
| Chat, checklist, reply box | [conversation.html](examples/conversation.html) | 9 to 11 |
| A long reply: headings, table, quote, code | [reply.html](examples/reply.html) | 9 |
| A choice and suggestions inside a chat | [chat-cards.html](examples/chat-cards.html) | 9, 18 |
| What it is doing now, in English and Chinese | [live.html](examples/live.html) | 10, with [live.js](live.js) |
| An artifact beside its thread | [window.html](examples/window.html) | 12 |
| A page with a title, project cards, a list of names | [pages.html](examples/pages.html) | 14 |
| Loading, nothing here yet, nothing found, a message that slides in | [states.html](examples/states.html) | 13, 14 |
| A form, with a menu open | [form.html](examples/form.html) | 13, 15, 16 |
| Settings, with a notice and a page of usage numbers | [settings.html](examples/settings.html) | 15 to 17 |
| Buttons, tabs, fields, icons, lines, marks, cards, menus in every state | [controls.html](examples/controls.html) | 1 to 3, 6, 8, 13, 15 |
| One screen in English and in Chinese | [languages.html](examples/languages.html) | the languages part of 1 |

What no example shows, build from the rules below and the numbers in
[measures.md](measures.md). Ask what the thing is: does it lie on the page, is
it pressed or filled in, is it chosen, does it float? That gives its ground,
corner and height. Do not invent a new colour or size for it.

When no rule covers it, or two of them pull apart, read [why.md](why.md). It
gives the reason behind each habit of the page, a way to check it, and the weak
spots not to copy.

### In a note

`post-figures` says what a figure should show. This is how a mock goes in.

1. Copy [note.md](examples/note.md) to `drafts/`, put `style.css` and
   `live.js` where it says, and delete the sections the mock does not use.
   Sections 1, 2 and 19 always stay. `npm run dev` shows it at
   `/drafts-preview/note`.
2. Keep the wrapper: a `<figure>` with
   `<div class="ws not-prose" lang="en">` and a `<figcaption>` in it. `ws`
   scopes the style, `not-prose` turns off the note's own, and `lang` sets
   the line heights. Rules for one mock go under `.ws` too, or the lint stops
   the build.
3. Leave no blank line inside the HTML. After one, Markdown may read the rest
   as text of its own.
4. A mock that does nothing must not take focus. Where an example has
   `<button>`, `<a>` or `<input>`, write `<span>` with the same classes and
   `aria-` attributes. The grey example text in a field is
   `<span class="hint">`, and a switch or a checkbox is `disabled`. Keep a
   real control only when it works. For `<h1>` write `<p class="h1">`, and so
   on, so that no heading of the mock lands among the note's own.
5. What keeps moving needs a Pause button. Put `is-paused` on the wrapper and
   stop the timer.
6. The caption calls it a mock when a reader could take it for a screenshot.

A mock keeps its own greys and colours in every site theme, as a screenshot
would, and follows only light and dark. It uses the site's Inter, which runs
3% wider than the measured type, so leave a little room.

### On a page of its own

Link `style.css`, write `<body class="ws">` and load Public Sans, as the
examples do. A page that visitors open carries its own font files, as the
canvas does.

## Rules

**Text**

- **Ink ranks text, size does not.** Main text is black at 90%, second text at
  60%, and in a list or a chat their sizes are nearly the same.
- **A page has one large text.** The title of a page is 24px serif, the title
  of a form 20px. Headings below it are 15 and 14px, in a long reply 17 and
  15px. Only a count on a usage page is larger: 36px at the normal weight, with
  its name in grey under it.
- **Words are plain.** Sentence case everywhere. A button is a verb, alone or
  with one noun. A second line is one full sentence, and stands only where the
  first line leaves a question. The grey text in an empty field is an example of
  an answer. "(optional)" is said in grey; what is required has no star.

**Greys and colour**

- **Every grey is see-through black.** 3% under a thing that lies on the page,
  5% under one to press or fill in, 10% under the chosen one, 5 to 20% for
  lines. It suits any ground and never turns warm or cool.
- **Colour is a state.** Blue is unread, on, or in use. Brown waits for a
  person, green is ready for review, red deletes or is wrong. Working, not
  started and resolved are grey. With no state to tell, use no colour.
- **Two things bring their own colour.** A project has one that a person
  picked. It colours the icon, and at 10% the icon's tile and your bubbles. A
  chart has four, always in the same order.
- **The main button is black.** One in a page or a form, last in its row. The
  others are grey or have no ground. Delete is dark red on 12% red.
- **Shape comes before colour.** A half disc waits, a three-quarter disc is
  ready, a turning arc works, a circle of dots has not started, a solid disc
  with a tick is resolved. They must stay apart in a grey screenshot.

**Space and lines**

- **Space does the grouping.** Lines about one thing touch, parts of one group
  are about 20 apart, and a new group or a new speaker opens 28 or more. A
  group name sits closer to its rows than to the group above.
- **Lists have no boxes and no rules.** A group is a line of grey text with
  space above it. A row is a 16px mark, a title, one line on where it stands,
  and a time. Only rows of bare text get a thin line between them: names in a
  library, a table.
- **Results hang under their source.** Each file or pull request has a row of
  its own, tied to the thread's mark by a 1px elbow line.
- **A setting is one row.** Its name on the left, its control at the right
  edge, and no line before the next. A field that needs the full width goes
  under its name. A short choice is a grey button with an arrow, as wide as its
  words. A box goes only around settings that belong to one thing someone can
  switch, such as a shared drive, and around a notice above the first row.
- **A field is a grey ground.** It has no border. In use it has a 1px blue
  ring, with a mistake in it a red one.

**Chat**

- **Your words have a bubble, the replies do not.** The bubble is the
  project's colour at 10%. A reply opens with its conclusion, in bold.
- **A card in a chat is something to pick.** Once picked, it shrinks to the
  question and the answer.

**What floats**

- **Only what floats has a shadow.** In the dark it must be three times as
  strong, 24% where light has 8%. Corners grow with the thing: 8 on controls,
  12 on cards, bubbles and windows, 14 on the reply box and menus, 16 on forms
  and settings.
- **An artifact opens over the page.** 40px stays in sight on every side. The
  artifact takes two thirds, its thread one third.
- **What is seldom needed waits for the pointer.** "More" and "pin" show on
  the row or card under it. A pinned one stays.

**Movement, icons, nothing to show**

- **Fast, and seldom.** Grounds change at once and menus open at once. What
  shows on hover fades in over 120ms, a dialog opens in 120 to 200ms. Only
  "working" keeps moving.
- **Icons are as light as lines.** 1.25px, about the stroke of the text. An
  icon that shrinks from 20 to 16 keeps 1.25px.
- **While it loads, nothing jumps.** Grey shapes stand where the real things
  will be, at their size, and breathe one after the other. A title that is known
  is there at once.
- **An empty page is quiet too.** A line icon of 24px, what is missing in
  14px, a grey sentence on what to do, one or two grey buttons. No drawing. A
  search that finds nothing gets one line and no more.

Avoid a second large text or a second black button, weights above 600, boxed
rows, warm greys, gradients, and colour as decoration.

## The live line

While a thread works, one grey line at the end of the chat says what is
happening now: a few orange dots, a sentence, sometimes a file name.

- **It shows the newest step.** The thread's own step, such as "Running
  subagent", lies underneath. When a subagent starts a step, that step takes
  the line, and the thread's own returns as soon as it ends. Nothing queues
  and nothing waits for a minimum time.
- **It names the work, not the progress.** English starts with an -ing verb
  and stays under 12 words. Chinese starts with the verb, without 正在, and
  stays under 18 characters. No full stop.
- **It changes gently.** The old sentence fades in 60ms and rises 3px. The new
  one starts 30ms later from 3px below. The width slides for 180ms. No typing
  effect and no blinking.
- **A light runs over the text** every 3 seconds, resting for 15% at each end.
- **The dots move by the kind of work.** Three in a row for any step, three
  that cross the middle for reading, four that swap corners for running code.
  They finish their round before they change, so a very short step never
  changes them.
- **It stays quiet.** No `aria-live`: a screen reader would hear every step.
  With reduced motion one still dot of 7px is left.

## Languages

- **Spacing stays, line height changes.** At 14px a Chinese character looks
  11px tall and a small Latin letter 7px, so the same line height leaves
  Chinese 4px less air. `style.css` switches by `lang`: chat 15/24, titles and
  second lines 14/24, times 13/21.
- **Chat at 1.6 is the page's own rule** for Chinese, Japanese and Korean. The
  others were added here. To match the page exactly, keep only `--t-prose` in
  that block.
- **Weights are 400, 500 and 600.** Microsoft YaHei has no 500 and shows 400,
  so unread or selected also needs a dot or a ground.
- **Set `lang`** on the wrapper, and again on a part in another language.
- **Leave room.** The same words are 1.6 times as wide in English as in
  Chinese, so give buttons and tabs no fixed width. A title stays on one line
  and ends in an ellipsis, or fades out in the narrow rail; a second line may
  wrap once.

## Before it is done

- `npm run build`, then post-review's `post-audit.mjs --only <slug>`.
- Look at 1280 and 375px, light and dark. No row may widen the page.
- In a grey screenshot, the row that waits for someone is still found first.
- Tab through the note. Focus stops only on controls that work.
- Go through the six checks in [why.md](why.md).
- Looks crowded or loose: check the numbers in [measures.md](measures.md)
  before you change one by feel. In Chinese, check the line height first.

## The canvas

`public/taste/claude-projects/index.html` opens from disk, in `npm run dev` at
its full path, and on the site. `?solo=<id>` shows one piece alone at its real
size. Under 900px the pieces stack in a column.

- `index.html` holds the pieces, one `<template>` each, in six columns set by
  `data-x` and `data-y`. A value that changes here changes there too.
- `canvas.js` and `annotate.js` are unchanged copies of other people's work;
  `LICENSE.txt` names them. Leave them as they are.
- `site.js` is ours: the links, the column for phones, and comments only on a
  local copy, because they stay in the browser that wrote them.
- A newer export of the canvas replaces everything below the `<head>`. Keep
  this one's description, `@font-face` rules and `site.js`.

## Where the values come from

Twenty screenshots and the pages' computed styles, read on 2026-12-24 and 25 in
English, light, dark and at the width of a phone. The live line was logged for
ten minutes, three of them frame by frame. What `style.css` marks "ours" was
not measured.

The rules were tested on two settings pages that had not been looked at. Ten of
eleven predictions held. The eleventh, how wide a short choice is, was
corrected here, and the notice was added.

Not seen: a choice before it is made, a comparison of two files, an error, and
the page in Chinese, of which only the rule for chat was read. Headings, quotes
and code in a reply were read from the page's rules, not from a real reply.
Build what is missing from the rules, and say that it is ours.

Its fonts are not free to use, so Public Sans, Source Serif 4 and JetBrains
Mono stand in; Public Sans sets lines within 1% of the same width. Do not add
Claude's logo, name as a product, fonts or screenshots to a mock.
