---
name: workspace-taste
description: Draw mock interfaces of a chat or agent product in the quiet style measured on Claude's project page. Use when a note needs a mock thread list, chat, status marks, checklist, "what it is doing now" line, file card, side window or reply box, when asked to make a mock "look like Claude", or when such a mock looks off (spacing, greys, icon weight, Chinese text). Not for this site's own pages and components; design-audit covers those.
---

# Workspace taste

A calm white page. Near-black text in two strengths, small marks that carry
the state, and colour only where someone has to look.

The values were measured on Claude's project page. The fonts are stand-ins,
the icons are redrawn and the content is invented. The same values are drawn
as 14 pieces on a canvas: https://funfun.zone/taste/claude-projects/

## Use it

Find the part below, open its example in a browser and copy from there. The
examples follow the system's light or dark setting; `data-theme="dark"` on
`<html>` forces one. What no example shows, derive from the rules. Do not
invent a new colour or size for it.

| To draw | Example | Sections of [style.css](style.css) |
|---|---|---|
| Side rail, tabs, thread list, file cards | [threads.html](examples/threads.html) | 4 to 8 |
| Chat, checklist, reply box | [conversation.html](examples/conversation.html) | 9 to 11 |
| What it is doing now, in English and Chinese | [live.html](examples/live.html) | 10, with [live.js](live.js) |
| An artifact beside its thread | [window.html](examples/window.html) | 12 |
| Buttons, icons, lines, marks, cards, menus in every state | [controls.html](examples/controls.html) | 1 to 3, 6, 8, 13 |
| One screen in English and in Chinese | [languages.html](examples/languages.html) | the languages part of 1 |

### In a note

`post-figures` says what a figure should show. This is how a mock goes in.

1. Copy [note.md](examples/note.md) to `drafts/`, put `style.css` and
   `live.js` where it says, and delete the sections the mock does not use.
   `npm run dev` shows it at `/drafts-preview/note`.
2. Keep the wrapper: a `<figure>` with
   `<div class="ws not-prose" lang="en">` and a `<figcaption>` in it. `ws`
   scopes the style, `not-prose` turns off the note's own, and `lang` sets
   the line heights. Rules for one mock go under `.ws` too, or the lint stops
   the build.
3. Leave no blank line inside the HTML. After one, Markdown may read the rest
   as text of its own.
4. A mock that does nothing must not take focus. Write `<span>` where an
   example has `<button>`, `<a>` or `<input>`, and keep a real control only
   when it works.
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

- **Ink ranks text, size does not.** Main text is black at 90%, second text at
  60%, and their sizes are nearly the same. The largest text is the product
  name at 20px.
- **Every grey is see-through black.** 3% under a thread row, 5% on a soft
  button, 10% on a selected row, 8 to 20% for lines. It suits any ground and
  never turns warm or cool.
- **Colour is a state.** Blue is unread, brown waits for a person, green is
  ready for review. Working, not started and resolved are grey. With no state
  to tell, use no colour.
- **Shape comes before colour.** A half disc waits, a three-quarter disc is
  ready, a turning arc works, a circle of dots has not started, a solid disc
  with a tick is resolved. They must stay apart in a grey screenshot.
- **Lists have no boxes and no rules.** A group is a line of grey text with
  space above it. A row is a 16px mark, a title, one line on where it stands,
  and a time.
- **Results hang under their source.** Each file or pull request has a row of
  its own, tied to the thread's mark by a 1px elbow line.
- **Your words have a bubble, the replies do not.** The bubble is the
  project's colour at 10%. A reply opens with its conclusion, in bold.
- **Only what floats has a shadow.** In the dark it must be three times as
  strong, 24% where light has 8%. Corners are 8 on controls, 12 on cards,
  bubbles and windows, 14 on the reply box.
- **An artifact opens over the page.** 40px stays in sight on every side. The
  artifact takes two thirds, its thread one third.
- **Fast, and seldom.** A button's ground changes at once; buttons that show
  on hover fade in over 120ms. Only "working" keeps moving.
- **Icons are as light as lines.** 1.25px, about the stroke of the text. An
  icon that shrinks from 20 to 16 keeps 1.25px.

Avoid headings above 20px, weights above 600, boxed rows, warm greys,
gradients, and colour as decoration.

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

## Icons and lines

Icons are drawn on a grid of 20 with round ends and corners, and only in
lines, apart from the three dots and the stop square. To look the same size
they are drawn at different sizes: wide shapes 16 by 14, square ones 15 by 15,
the magnifier 14, the plus 13, the arrow 11 by 13.5, close and stop 12.
Strokes that touch belong in one `<path>`. Grey is see-through, so two paths
show a dark spot where they meet.

| Where | Size | Line |
|---|---|---|
| Rail, top bar, reply box | 20px | 1.25px |
| Results, toolbars, menus | 16px | 1.25px; the three dots stay 2.5px |
| Beside 13px text | 14px | 1.1px |
| Fold arrows | 12px | 1px; 1.25px on a thread group |

Every line is `1px solid`. How dark it is ranks it.

| Line | Light | Dark | In `style.css` |
|---|---|---|---|
| Elbow line, curve to a thread, picture in a list | black 20% | white 20% | `--elbow` |
| Under the top bar, reply box, menu | black 12% | white 12% | `--line` |
| Rail edge, between panes, inside cards, message toolbar, wave beside a time | black 10% | white 10% | `--line-soft` |
| Floating button, resolved notice | black 8% | white 4% | `--line-faint` |
| Wave beside "New" | 60% of the text colour | same | `--new` |
| Under a link, 3px below the text | 40% of the text colour, 100% on hover | same | `.chat a` |
| Through a finished step | 60% of the text colour | same | `.steps .is-done` |
| Keyboard focus | 1px blue, 1px of ground inside it | same | `:focus-visible` |

## Hover and press

The ground changes at once. Only a thread row takes 60ms. "One more" is
`--fill` over the control's own ground: black 5%, or white 7.5% in the dark.

| Control | At rest | Hover | Press |
|---|---|---|---|
| Icon button, button without a ground | none | black 10%, white 7.5% | one more |
| Soft button | black 5%, white 15% | one more | two more |
| Rail row, tab, menu item | none | black 5%, white 7.5% | as hover |
| Thread row | none | black 3%, white 3% | as hover |
| Selected rail row | black 10%, white 15% | one more | as hover |

## Spacing

With no boxes and no rules, space does the grouping, so use these numbers and
do not tighten them by feel. Lines about one thing touch, parts of one group
are about 20 apart, and a new group or a new speaker opens 28 or more. A group
name sits closer to its rows than to the group above. In px, from the line box
of one text to the next, padding included:

| Where | px |
|---|---|
| List to the edge of its panel | 20 |
| Group name to the group above, to its first row | 29, 20 |
| One row to the next | 22: 10 of padding on both, 2 between |
| Title to second line, second line to a result, result to result | 0, 10, 10 |
| Mark to title | 14 |
| Between paragraphs, between list items, after a list | 11, 4, 22 |
| Your bubble: padding, above, below | 12 by 16, 28, 34 |
| A source thread's name to the text above, to its reply | 30, 11 |
| Checklist: padding, between steps, above and below | 14, 8, 28 |
| In a narrow pane, text and reply box to the edge | 44, 20 |
| Top bar: between buttons, between other things, to the edge | 4, 8, 8 |
| In a wide chat, the reply box reaches past the text by | 14 a side |

## Languages

- **Spacing stays, line height changes.** At 14px a Chinese character looks
  11px tall and a small Latin letter 7px, so the same line height leaves
  Chinese 4px less air. `style.css` switches by `lang`: chat 15/24, titles and
  second lines 14/24, times 13/21.
- **Chat at 1.6 is the page's own rule** for Chinese, Japanese and Korean. The
  other three were added here. To match the page exactly, delete
  `--t-control`, `--t-second` and `--t-meta` from that block.
- **Weights are 400, 500 and 600.** Microsoft YaHei has no 500 and shows 400,
  so unread or selected also needs a dot or a ground.
- **Set `lang`** on the wrapper, and again on a part in another language.
- **Leave room.** The same words are 1.6 times as wide in English as in
  Chinese, so give buttons and tabs no fixed width. A title stays on one line
  and ends in an ellipsis; a second line may wrap once.

## Before it is done

- `npm run build`, then post-review's `post-audit.mjs --only <slug>`.
- Look at 1280 and 375px, light and dark. No row may widen the page.
- In a grey screenshot, the row that waits for someone is still found first.
- Tab through the note. Focus stops only on controls that work.
- Chinese that looks crowded: check the line height, then the row's padding.

## The canvas

`public/taste/claude-projects/index.html` opens from disk, in `npm run dev` at
its full path, and on the site. `?solo=<id>` shows one piece alone at its real
size. Under 900px the pieces stack in a column.

- `index.html` holds the pieces, one `<template>` each. A value that changes
  here changes there too.
- `canvas.js` and `annotate.js` are unchanged copies of other people's work;
  `LICENSE.txt` names them. Leave them as they are.
- `site.js` is ours: the links, the column for phones, and comments only on a
  local copy, because they stay in the browser that wrote them.
- A newer export of the canvas replaces everything below the `<head>`. Keep
  this one's description, `@font-face` rules and `site.js`.

## Where the values come from

Eleven screenshots and the page's computed styles, read on 2026-12-24 in
English, light and dark. Colours, type, spacing, icon weight, lines, hover,
marks and the live line were measured. 34 distances in the English examples
were checked against the page and are within about 1px. The live line was
logged for ten minutes, three of them frame by frame. What `style.css` marks
"ours" was not measured. The page was not seen in Chinese; only its rule for
chat was read.

Its fonts are not free to use, so Public Sans, Source Serif 4 and JetBrains
Mono stand in; Public Sans sets lines within 1% of the same width. Do not add
Claude's logo, name as a product, fonts or screenshots to a mock.
