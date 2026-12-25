# FunFun Zone

Shumin Fu's digital garden. [funfun.zone](https://funfun.zone).

The site is an Astro 7 digital garden. Notes live in `src/content/`. Open `src/content/` as an Obsidian vault, not the repo root.

## Run locally

Requires Node **22.12+**.

```bash
npm install
npm run dev    # http://localhost:4321
npm run build  # static site in dist/
```

`npm run setup` is an interactive wizard (site name, URL, git remote). This repo is already set to FunFun Zone / https://funfun.zone. Skip setup unless you mean to reconfigure it. It can replace the `origin` remote.

## Content

| Path | What |
| --- | --- |
| `src/content/posts/` | Notes. The URL is `/posts/<file-path>/`. |
| `src/content/pages/about.md` | About page |
| `src/config.ts` | Name, URL, author, `timezone` |
| `public/taste/claude-projects/` | A style canvas, served as it is at `/taste/claude-projects/` |

Dates display in **Asia/Bangkok**, the zone AstroPaper already used. Timestamps in the files are the original instants (mostly `+08:00`).

Garden features that are on: wikilinks, backlinks, growth (seedling / budding / evergreen, including the Codex series), local and global graph, RSS at `/feed.xml`, sitemap, OG meta tags.

For answer engines and agents: `/llms.txt`, a Markdown copy of each note at `/posts/<slug>.md`, and JSON-LD on every page. `node .claude/skills/geo-check/scripts/geo-check.mjs` verifies them after a build.

Optional post frontmatter `icon` is a memory-point: a public path such as `/icons/notch.webp` (WebP on a transparent background). On the multi-column garden that card spans two columns, with the drawing sitting on the card at the right, about 40%. The same file is the badge above the title. Leave it unset for a one-column text note. `image` is still the cover / social image, separate from `icon`.

`/rss.xml` redirects to `/feed.xml`.

## Artifacts

A whole page, such as an artifact made with Claude, goes in `public/artifacts/<name>/index.html`. In a note, `::artifact{src=<name>}` on a line of its own shows it as a live window that opens large over the page. The page is also served at `/artifacts/<name>/`. Only add pages you trust, because they run as part of the site. The `post-artifact` skill has the details.

## HTML embeds

Posts that used to be `src/data/blog/<slug>.embed.md` are now `src/content/posts/<slug>.md`. The HTML body is unchanged. Markdown still allows raw HTML, so the `blog-html-post` skill can keep emitting a `<style>` block plus `<div class="html-embed">`.

What changed for that skill:

- Write frontmatter (`title`, `description`, `planted`, `tags`, `draft`). `pubDatetime` is now `planted`. `modDatetime` is `lastTended`.
- Drop the `.embed.md` suffix. The filename (or `slug` in frontmatter, which Astro's loader prefers) is the URL.
- Do not wrap the file as MDX. Raw HTML in `.md` is the path that already builds.
- Figures can still be written as base64 `<img src="data:...">`. Run `npm run images` before committing: it moves each one to `public/images/posts/<slug>/`, adds its width, height and a phone-sized copy, makes an AVIF copy where that is clearly smaller (the WebP stays as the fallback), and rewrites the tag.
- Tables need no wrapper. Each one is given its own sideways scroller at build time.
- `author` is site-wide (`src/config.ts`). Per-post `featured: true` is kept on Claude Island and ignored by the index.

`npm run generate-og` can paint OG cards, but it loads a Latin Inter font and will not draw Chinese titles. It is not part of `npm run build`. AstroPaper's per-build dynamic OG images are gone.

## Deploy

Cloudflare Pages, static output. See [docs/cloudflare-pages.md](docs/cloudflare-pages.md). Node 22, build `npm run build`, publish `dist`.

## Theme

The site follows the quiet style described in `.claude/skills/workspace-taste/`: a white page, black ink, see-through greys, and color only where it means something. The title of a page uses Source Serif 4 with Noto Serif SC for Chinese; headings, navigation, buttons, and meta are Inter. Six color themes: quiet (default, neutral grey with blue links), classic (AstroPaper grey-blue), sage (green), anthropic (warm cream paper), nord (cool grey-blue), and minimal (near-white / grey). Accent stays on links and small marks.

`npm run update-theme` merges upstream theme updates. It will conflict if theme files here have local edits (date timezone, HTML-link backlinks, embed CSS aliases, footer link).
