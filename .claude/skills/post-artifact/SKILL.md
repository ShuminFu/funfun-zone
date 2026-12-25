---
name: post-artifact
description: Put a whole web page, such as an artifact made with Claude, into a note as a live window that opens large over the page. Use when asked to post, embed or show an artifact, an interactive page, a demo or an HTML explainer on the blog, or when an artifact looks plainer on the blog than it did in Claude.
---

# Post an artifact

An artifact is a page with its own design. Show the page itself. Do not redraw
it in the note's style: that loses what made it worth posting.

## Add one

1. Save the page as `public/artifacts/<name>/index.html`, with its other files
   beside it. `<name>` is lower-case letters, digits and hyphens.
2. Put this on a line of its own in the note, with an empty line above and
   below:

   ```markdown
   ::artifact{src=<name>}
   ::artifact[Another title]{src=<name> height=560}
   ```

   Without a label the window shows the page's `<title>`. `height` is the
   window's height in the note, 640 if left out. In a note written as HTML,
   close the `html-embed` wrapper first and open a new one after the line.
3. Write the note around it: what the reader will see, the conclusion, and what
   to doubt. Search engines and agents read the note and not the window, so
   the main points must also stand in the text.

The build stops if the page is missing. The page also has an address of its
own, `/artifacts/<name>/`.

## Make the page ready

- **Light and dark.** The site sets `data-theme="light"` or `"dark"` on the
  page's `<html>`. The page must follow it, and follow
  `prefers-color-scheme` when it is absent. Claude's artifacts usually do.
- **Its own fonts.** Replace a Google Fonts link with a `woff2` file in the
  folder and its licence. Another host in `<head>` holds up the first paint.
- **Relative addresses** for its own files, so that they load from the folder.
- **No claude.ai features.** `window.claude`, saved data, connectors and asking
  Claude exist only there. Remove what depends on them, or the reader meets a
  dead button.
- **A canonical link** to the note, and a link back to it at the end.
- **Trusted pages only.** The page runs as part of this site.

## How the window behaves

It follows `workspace-taste`: a 45px bar, 28px buttons, 12px corners,
see-through greys, one shadow and only when it floats. Its greys come from
`--foreground`, so it suits every colour theme.

- Open large keeps 40px of the page in sight. It is the same window, so what
  the reader picked stays picked. Esc, the cross and a press outside close it,
  and the reader is back at the same spot.
- By touch, the window in the note is a picture with one button, because a page
  that scrolls inside a page traps the thumb. It opens over the full screen.
- Links to other sites open in a new tab.

| Part | File |
|---|---|
| The `::artifact` line | `src/utils/remark-artifact.ts` |
| Look and behaviour | `src/components/ArtifactWindow.astro` |
| The address in the Markdown copy | `src/utils/markdown-export.ts` |

## Before publishing

1. Delete `.astro/data-store.json`, then `npm run build`: a changed `<title>`
   is not picked up from the cache.
2. post-review's `post-audit.mjs --only <slug>` must be clean.
3. Look at the note at 375 and 1280px, light and dark, with the window closed
   and open.
