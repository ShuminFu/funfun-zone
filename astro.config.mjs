// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Remark/Rehype plugins
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkDirective from 'remark-directive';

// Custom remark plugins
import { remarkWikilinks } from './src/utils/remark-wikilinks.ts';
import { remarkCallouts } from './src/utils/remark-callouts.ts';
import { remarkHighlight } from './src/utils/remark-highlight.ts';
import { remarkEmbeds } from './src/utils/remark-embeds.ts';
import { remarkMediaEmbeds } from './src/utils/remark-media-embeds.ts';
import { remarkMermaid } from './src/utils/remark-mermaid.ts';
import { remarkGallery } from './src/utils/remark-gallery.ts';
import { remarkSidenotes } from './src/utils/remark-sidenotes.ts';
import { remarkDropcap } from './src/utils/remark-dropcap.ts';
import { remarkCollapsible } from './src/utils/remark-collapsible.ts';
import { rehypeTableScroll } from './src/utils/rehype-table-scroll.ts';
import { rehypeOutline } from './src/utils/rehype-outline.ts';

// The Projects and Documentation index pages are always built. While their
// folder has no entry they say so and ask not to be indexed, and they stay
// out of the sitemap.
const hasEntries = (collection) => {
  const dir = new URL(`./src/content/${collection}/`, import.meta.url);
  return fs.existsSync(dir) && fs.readdirSync(dir, { recursive: true }).some((name) => /\.mdx?$/.test(String(name)));
};
const emptyIndexPages = ['projects', 'docs'].filter((name) => !hasEntries(name)).map((name) => `/${name}/`);

// https://astro.build/config
export default defineConfig({
  site: 'https://funfun.zone',
  trailingSlash: 'always',

  integrations: [
    mdx(),
    sitemap({ filter: (page) => !emptyIndexPages.includes(new URL(page).pathname) }),
  ],

  // Tailwind CSS v4 is wired via its Vite plugin (the former @astrojs/tailwind
  // integration is deprecated and caps at Astro 5 / Tailwind 3).
  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    remarkPlugins: [
      remarkEmbeds,  // Must come before wikilinks
      remarkMediaEmbeds,  // YouTube/Twitter embeds
      remarkMermaid,  // Mermaid diagrams
      remarkGallery,  // Image galleries
      remarkWikilinks,
      remarkCallouts,
      remarkHighlight,
      remarkMath,  // LaTeX math syntax
      remarkSidenotes,  // Convert footnotes to sidenotes (Gwern-style)
      remarkDirective,  // Parse ::: directive syntax (must come before collapsible)
      remarkCollapsible,  // Collapsible sections with :::collapsible syntax
      [remarkDropcap, { enabled: false }],  // Drop caps (enable per-post with frontmatter)
    ],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: 'wrap' }],
      rehypeKatex,  // Render math with KaTeX
      rehypeTableScroll,  // Each table scrolls sideways on its own
      rehypeOutline,  // Heading IDs and the table of contents, also for raw HTML notes (after rehypeSlug)
    ],
    // Two palettes, no inline default: global.css picks --shiki-light or
    // --shiki-dark per mode and owns the block background.
    shikiConfig: {
      themes: {
        light: 'github-light-default',
        dark: 'github-dark-default',
      },
      defaultColor: false,
      wrap: true,
    },
  },
});
