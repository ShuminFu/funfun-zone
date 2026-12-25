# Measures

The numbers behind the rules, in px. `style.css` holds the same values, and
[controls.html](examples/controls.html) shows most of them side by side. Where
two values stand together, light comes first and dark second.

## Text

| Size / line | Weight | What |
|---|---|---|
| 36/45 | 435 | A count on a usage page |
| 24/32 | 500, serif | Title of a page |
| 20/28 | 580 | Title of a form |
| 20/20 | 500, serif | Product name in the rail |
| 17/24 | 600 | Heading in a long reply; a smaller one 15/21 |
| 15/21 | 400; the opening sentence 600 | Chat |
| 15/20 | 580; the window's own name 520 | Title of a part of the settings |
| 14/20 | 580 | Heading inside a part |
| 14/20 | 435 | Titles, buttons, rail rows, menu rows |
| 14/20 | 400 | Second lines, names of settings, text in a field |
| 14/14 | 500 | Name above a field |
| 13/21 | 400, mono | Block of code; in a sentence 13.5 |
| 13/17 | 400 | Times, sources, the head of a table, a counter under a field |
| 12/20 | 520 | Group names in the rail |
| 11/18 | 500 | Counts in a badge |

## What a thing is, and what it stands on

| It is | Ground | Corner | Height, padding |
|---|---|---|---|
| On the page: project card, checklist, choice | black 3%, white 3% | 12, a choice 14 | card 64 high with 16 at the sides; checklist 14 around |
| On the page: block of code | black 5%, white 5%, with a 20% line | 12 | 14 around |
| Not there yet: shape while loading | black 5%, white 7.5% | 8 | as high as the thing it stands for, a title 14, a second line 13 |
| To fill in: field, select | black 5%, white 5% | 8, in a form 10 | 28, in a form 40; 10 at the sides, a select 8 |
| To press: button | black 5%, white 15%, or none | 8, small 6, large 10 | 28, small 24, large 40; 9 at the sides, 8, 16 |
| The main button | #191919, #efefef | 8 | 28, at least 64 wide |
| To delete | red 12%, red 20% | 8 | 28 |
| Chosen: rail row, part of the settings | black 10%, white 15% | 8 | 32 |
| Floating: menu | white, #303030 | 14 | rows of 28 with 6 around them |
| Floating: icon picker | white, #303030 | 12 | 288 wide, 12 around |
| Floating: form | white, #303030 | 16 | 520 wide, 24 at the sides, 18 above the title |
| Floating: settings | white, #1f1f1f with #191919 under the list | 16 | 960 by 800, the list 192 wide |
| Floating: an artifact and its thread | white, #191919 | 12 | 40 from every edge |
| Floating: tooltip | #0b0b0b, #303030; white text | 6 | 24, 8 at the sides |

28 is the height of almost everything a hand touches. Rows that lead somewhere
are 32. Two lines of text make a row or card of 64 to 66.

## Hover and press

The ground changes at once. A thread row and a field take 60ms. "One more" is
`--fill` over the control's own ground: black 5%, or white 7.5% in the dark.

| Control | At rest | Hover | Press |
|---|---|---|---|
| Icon button, button without a ground | none | black 10%, white 7.5% | one more |
| Soft button | black 5%, white 15% | one more | two more |
| Main button | #191919, #efefef | #3c3c3c, #d7d7d7 | white 15% over it, black 10% |
| Delete button | red 12%, red 20% | red 6% more | red 12% more |
| Field, select | black 5%, white 5% | 7.5% | as hover |
| Rail row, tab, part of the settings | none | black 5%, white 7.5% | as hover |
| Menu row | none | black 10%, white 15% | as hover |
| Thread row | none | black 3%, white 3% | as hover |
| Project card | black 3%, white 3% | black 5.5%, white 5% | as hover |
| Name in a library | a 5% line under it | black 5%, white 7.5%, and no line | as hover |
| Tab that is a plain word | none | a line of 20% under the word | as hover |
| Selected rail row | black 10%, white 15% | one more | as hover |

A button that opened a menu keeps its hover ground until the menu closes. What
is off has 40 to 45% of its strength.

## Lines

Every line is `1px solid`. How dark it is ranks it.

| Line | Light | Dark | In `style.css` |
|---|---|---|---|
| Elbow line, curve to a thread, picture in a list, empty checkbox | black 20% | white 20% | `--elbow` |
| Under the top bar, reply box, inside the frame of the settings | black 12% | white 12% | `--line` |
| Rail edge, between panes, inside cards, message toolbar, between groups in a menu or in the settings, around a box, wave beside a time | black 10% | white 10% | `--line-soft` |
| Around a menu, a form, a floating button, a choice, the note that a thread is resolved; between the rows of a table | black 8% | white 4% | `--line-faint` |
| Around a notice in the settings | black 8% | white 12% | `.banner` |
| Beside a quote, 4px wide | black 10% | white 10% | `.chat blockquote` |
| Between names in a library | black 5% | white 5% | `.entry` |
| Wave beside "New" | 60% of the text colour | same | `--new` |
| Under a link, 3px below the text | 40% of the text colour, 100% on hover | same | `.chat a` |
| Through a finished step | 60% of the text colour | same | `.steps .is-done` |
| Keyboard focus | 1px blue; on a button 1px of ground inside it | same | `:focus-visible` |
| Around a field in use | 1px blue and a faint glow | same | `.input.is-focus` |
| Around a field with a mistake in it | 1px #c83839, inside | #dc3c3d | `.input.is-wrong` |

## Icons

Icons are drawn on a grid of 20 with round ends and corners, and only in
lines, apart from the three dots, the stop square and a pinned pin. To look
the same size they are drawn at different sizes: wide shapes 16 by 14, square
ones 15 by 15, the magnifier 14, the plus 13, the arrow 11 by 13.5, close and
stop 12. Strokes that touch belong in one `<path>`. Grey is see-through, so
two paths show a dark spot where they meet.

| Where | Size | Line |
|---|---|---|
| Rail, top bar, reply box, buttons, menus, list of settings, a project's tile | 20px | 1.25px |
| Results, toolbars, fields, the arrow of a select or of a button | 16px | 1.25px; the three dots stay 2.5px |
| Beside 13px text | 14px | 1.1px |
| Fold arrows | 12px | 1px; 1.25px on a thread group |

An icon in front of a button's text reaches 4px into the padding, one in a
menu 2px, so the text looks centred.

## Spacing

From the line box of one text to the next, padding included.

| In a list or a chat | px |
|---|---|
| List to the edge of its panel | 20 |
| Group name to the group above, to its first row | 29, 20 |
| One row to the next | 22: 10 of padding on both, 2 between |
| Title to second line, second line to a result, result to result | 0, 10, 10 |
| Mark to title | 14 |
| Between paragraphs, between list items, after a list | 11, 4, 22 |
| Heading in a reply: above, below; the smaller one above | 28, 8; 22 |
| Quote, code or table to the text around it; a line across | 11; 22 |
| Your bubble: padding, above, below | 12 by 16, 28, 34 |
| A source thread's name to the text above, to its reply | 30, 11 |
| Checklist: padding, between steps, above and below | 14, 8, 28 |
| In a narrow pane, text and reply box to the edge | 44, 20 |
| Top bar: between buttons, between other things, to the edge | 4, 8, 8 |
| Search field to the bar above, to the first group; to the button beside it | 4, 23, 8 |
| In a wide chat, the reply box reaches past the text by | 14 a side |

| On a page, in a form, in the settings | px |
|---|---|
| Page: width of its content, padding | 960, 32 |
| Title to cards; title to tabs, tabs to list | 52; 12, 48 |
| Between cards, between a card's icon and its text | 12, 12 |
| Between two buttons, two icon buttons, icon buttons and the main one | 8, 4, 12 |
| Form: title to first field, field to field, last field to the buttons | 22, 28, 28 |
| Name to its field, name to "(optional)" | 12, 6 |
| Settings: around the content, title of a part to what follows | 16, 16 |
| A setting: above and below its control, name to its second line | 12, 4 |
| Heading inside a part, line between groups: space around them | 16 |
| Between two controls beside a heading | 12 |
| Notice: padding, icon to text, text to its button | 16, 8, 12 |
| Between groups in the list of parts, between its rows | 16, 1 |
| Counts: between two, between a count and its name | 40, 0 |
| Bar of parts: height, gap in it, to its legend, between legend items | 8, 1, 16, 28 |
| Rows of a table | 44 high |
| Nothing here yet: icon to words, words to sentence, to buttons | 16, 4, 16 |

So a setting with a switch is 44 high, with a button or a field 52, with a
second line 68. A field in the settings is 256 wide, whatever it holds. A short
choice is a soft button with an arrow, as wide as its words.

## What opens over a page

- **Menu.** At once, with no movement, 6px under its button and level with the
  button's edge. Shadow: a ring of 8% (dark 4%), then 8px down and 24 wide at
  12% (32%), and 2px down and 6 wide at 8% (20%).
- **Tooltip.** After 400ms, 4px from its button, fading in over 120ms.
- **Form and settings.** The page is dimmed by 40% (50%). A form opens in
  200ms, the settings in 120ms: they fade in and grow from 98%. The first
  field has the focus. Escape and the close button leave.
- **A message** slides up from the bottom in 200ms. Older ones stand 14px
  higher and 4% smaller behind it. It leaves by shrinking to 85%.

## While it loads

Shapes breathe from full strength to 60% and back in 2s, each 90ms after the
one before. In cards the page uses a band of light that crosses each shape in
2s instead.

## In the dark

- The higher a thing lies, the lighter it is: page #191919, rail and settings
  #1f1f1f, menus and forms #303030.
- Something to press gets more light than something to fill in, 15% and 5%.
- Main text is white at 93%, second text at 57%, the example in an empty field
  at 45%, where light has 90, 60 and 54%. States, links and project colours have
  a lighter tone each, listed in `style.css`.

## On a phone

- The rail is a sheet that covers the screen. It slides in from the left in
  300ms, and its rows are 44 high.
- Cards stand in one column. The page's padding shrinks from 32 to 16.
- Settings keep 16 around them and a corner of 12. The list of parts becomes a
  row of tabs, 28 high, that scrolls sideways. A field goes under its name and
  takes the full width; a switch stays at the right edge.
- Text sizes and buttons stay as they are.
