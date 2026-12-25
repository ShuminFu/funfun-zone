/**
 * Mycelium Digital Garden Configuration
 *
 * This file contains all site-wide configuration options.
 * Update these values to customize your garden.
 */

export interface MyceliumConfig {
  // Site Identity
  site: string;
  name: string;
  gardener: string;
  description: string;
  language: string;
  // IANA zone used when formatting planted/tended dates.
  timezone: string;

  // Appearance
  theme: ThemeName;
  fonts: {
    body: string;
    heading: string;
    mono: string;
  };

  // Navigation
  navigation: {
    items: NavigationItem[];
    showSocialLinks: boolean;
    social: SocialLink[];
  };

  // Features
  features: {
    darkMode: boolean;
    search: boolean;
    commandPalette: boolean;
    graphView: boolean;
    localGraph: boolean;
    backlinks: boolean;
    tableOfContents: boolean;
    comments: boolean;
    rss: boolean;
    // Gwern-style features
    sidenotes: boolean;
    linkPreviews: boolean;
    linkTypeIcons: boolean;
    dropCaps: boolean;
    imageLightbox: boolean;
  };

  // Garden-specific settings
  garden: {
    showGrowthStatus: boolean;
    defaultStatus: GrowthStatus;
    showPlantedDate: boolean;
    showLastTended: boolean;
    // Auto-growth: calculate growth based on backlinks and series
    autoGrowth: boolean;
  };

  // Posts settings
  posts: {
    postsPerPage: number;
    showReadingTime: boolean;
    showWordCount: boolean;
    showTags: boolean;
    layout: 'grid' | 'list';
    pagination: 'pages' | 'infinite';
  };

  // Comments (Giscus)
  comments?: {
    provider: 'giscus';
    repo: string;
    repoId: string;
    category: string;
    categoryId: string;
  };
}

export type ThemeName =
  | 'quiet'       // Black on white, blue links (default)
  | 'sage'        // Therapeutic sage greens
  | 'anthropic'   // Warm cream paper, terracotta accent
  | 'classic'     // Pre-Mycelium AstroPaper (blue light, teal dark)
  | 'nord'        // Nord color palette
  | 'minimal'     // Grayscale
  ;

export type GrowthStatus = 'seedling' | 'budding' | 'evergreen';

export interface NavigationItem {
  title: string;
  url: string;
  icon?: string;
}

export interface SocialLink {
  title: string;
  url: string;
  icon: string;
}

// ============================================================================
// SITE CONFIGURATION - Edit these values
// ============================================================================

export const siteConfig: MyceliumConfig = {
  // Site Identity
  site: 'https://funfun.zone',
  name: 'FunFun Zone',
  gardener: 'Shumin Fu',
  description: 'A blog about software engineering, technology, and life.',
  language: 'en',
  // AstroPaper displayed dates in Asia/Bangkok. Posts keep their original
  // instants (mostly +08:00). Mycelium has one display zone, so this is it.
  timezone: 'Asia/Bangkok',

  // Appearance
  theme: 'quiet',
  fonts: {
    body: 'Inter',
    heading: 'Source Serif 4',
    mono: 'JetBrains Mono',
  },

  // Navigation
  navigation: {
    items: [
      { title: 'Garden', url: '/posts/' },
      { title: 'Public notes', url: '/notes/' },
      { title: 'About', url: '/about/' },
    ],
    showSocialLinks: true,
    social: [
      { title: 'GitHub', url: 'https://github.com/ShuminFu', icon: 'github' },
    ],
  },

  // Features
  features: {
    darkMode: true,
    search: true,
    commandPalette: true,
    graphView: true,
    localGraph: true,
    backlinks: true,
    tableOfContents: true,
    comments: false, // Enable when you configure Giscus
    rss: true,
    // Gwern-style features
    sidenotes: true,        // Convert footnotes to margin notes
    linkPreviews: true,     // Hover preview popups for internal links
    linkTypeIcons: true,    // Icons for PDF, external, wiki links
    dropCaps: false,        // Decorative first letter (enable per-post)
    imageLightbox: true,    // Click-to-zoom for images
  },

  // Garden settings
  garden: {
    showGrowthStatus: true,
    defaultStatus: 'seedling',
    showPlantedDate: true,
    showLastTended: true,
    autoGrowth: true, // Auto-calculate growth based on backlinks and series
  },

  // Posts settings
  posts: {
    postsPerPage: 10,
    showReadingTime: true,
    showWordCount: false,
    showTags: true,
    layout: 'list',        // 'list' = one line a note, by month; 'grid' = cards
    pagination: 'pages',   // 'pages' = numbered pages, 'infinite' = infinite scroll
  },

  // Uncomment and configure when ready for comments
  // comments: {
  //   provider: 'giscus',
  //   repo: 'your-username/your-repo',
  //   repoId: 'your-repo-id',
  //   category: 'Comments',
  //   categoryId: 'your-category-id',
  // },
};

export default siteConfig;
