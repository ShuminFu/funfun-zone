# Mycelium Theme - Project Context

This is a digital garden publishing system built with Astro + Obsidian.

## Architecture

- `src/components/` - Astro components (theme UI)
- `src/layouts/` - Page layouts (BaseLayout, PostLayout)
- `src/pages/` - Route definitions
- `src/styles/` - Global CSS (Tailwind). `parts.css` holds the site's own parts:
  bar, buttons, menus, rows, cards, fields
- `src/themes/` - Color theme definitions (quiet is the default; classic, sage,
  anthropic, nord and minimal are in the menu)
- `src/utils/` - Remark/Rehype plugins for markdown processing
- `src/content/` - Obsidian vault (posts, pages, projects, docs)
- `src/content/.obsidian/` - Obsidian plugins and settings
- `src/config.ts` - Site configuration (edit this to customize)
- `scripts/` - Setup, OG image generation, theme update
- `public/taste/claude-projects/` - a style canvas, served as it is at
  `/taste/claude-projects/`; `workspace-taste` explains it

## Key Patterns

- Theme files (components, layouts, pages, styles) are upstream-controlled
- User content (posts, pages, projects) lives in `src/content/`
- `src/content/` is opened as an Obsidian vault (not the repo root)
- Wikilinks `[[like this]]` are converted by `remark-wikilinks.ts`
- Growth status (seedling/budding/evergreen) auto-calculates from backlinks
- OG images are generated from `src/config.ts` site branding

## Design rules

- The site wears the quiet style that `workspace-taste` measured. Build a page
  from the `ui-*` classes in `src/styles/parts.css` and icons from
  `src/components/Icon.astro` before writing new CSS.
- One serif title per page (`ui-title`). Everything else is Inter, 13 to 15px in
  the interface, weight 600 at most, in sentence case.
- Greys are the text colour seen through: 3% lies on the page, 5% is pressed or
  typed into, 10% is chosen. Colour marks a state or a topic, nothing else. One
  black button per page. A shadow only under what floats.
- Lists are rows without boxes or rules, grouped by a line of grey text.
- Colours come from the theme ramps (`primary-*`, `accent-*`) or the status
  tokens (`--growth-*`, `--status-*` in `src/styles/global.css`). No raw
  Tailwind palette colours (`gray-600`, `green-500`) and no hex values in
  components: they ignore the theme and the mode.
- Ramp steps have fixed jobs: 950 dark page, 900 dark card, 800 dark
  border, 600 light meta text, 400 dark meta text.
- After changing a colour, run
  `node .claude/skills/design-audit/scripts/theme-audit.mjs`.

## Skills

- `.claude/skills/design-audit/` - why a page looks off and how to fix it:
  palette measurement, contrast checks, before/after screenshots.
- `.claude/skills/geo-check/` - how answer engines and agents read the
  site: llms.txt, Markdown copies, structured data, what to check per note.
- `.claude/skills/post-review/` - review notes as a reader meets them, at
  phone and desktop width in both modes. Run it before publishing a note and
  after any layout or theme change; a note with a defect is not ready:
  `node .claude/skills/post-review/scripts/post-audit.mjs`
- `.claude/skills/workspace-taste/` - mock chat and agent interfaces for
  notes, in the quiet style measured on Claude's own pages: stylesheet,
  example pages, tables of measured sizes, and why the style works,
  English and Chinese.
- `.claude/skills/post-artifact/` - put a whole page, such as an artifact made
  with Claude, in a note as a live window: `::artifact{src=<name>}`, with the
  page in `public/artifacts/<name>/`.

## Commands

- `npm run dev` - Dev server at localhost:4321
- `npm run build` - Production build to `dist/`
- `npm run images` - Move base64 figures in notes to `public/images/posts/` and add AVIF copies
- `npm run fonts` - Rebuild the Chinese heading font (also runs before dev and build)
- `npm run setup` - Interactive site configuration
- `npm run generate-og` - Generate OG images for posts
- `npm run update-theme` - Pull upstream theme updates

## Personal Files

Place personal notes (writing guides, style references) in `.claude/` with
a `.local.md` extension to keep them gitignored. Example:
- `.claude/writing-style-guide.local.md`
- `.claude/content-ideas.local.md`
