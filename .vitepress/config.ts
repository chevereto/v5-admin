import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineConfig } from 'vitepress'
import { nav, sidebar } from './sidebar'
import { OG_HEIGHT, OG_WIDTH, ogImagePath, writeOgImages, type OgPage } from './og'
import { GA_ID, GH_REPO, SITE_DESCRIPTION, SITE_TITLE, SITE_URL, TWITTER_SITE } from './site'

// Pages seen by transformHead during the build; their social cards are rendered in buildEnd.
const ogPages = new Map<string, OgPage>()

// Pages that were renamed (was .vuepress/enhanceApp-project.js).
const legacyRedirects: Record<string, string> = {
  '/features/external-storage': '/settings/upload-storage',
  '/features/upload-storage': '/settings/upload-storage',
  '/features/login-providers': '/integrations/login-providers',
  '/settings/asset-storage': '/settings/site-storage',
  '/settings/external-storage': '/settings/upload-storage',
}

export default defineConfig({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  lang: 'en-US',

  // Serve and link pages without the `.html` suffix (GitHub Pages resolves `/foo` to `foo.html`).
  cleanUrls: true,

  // Writes sitemap.xml (clean URLs, lastmod from git); robots.txt is written in buildEnd.
  sitemap: { hostname: SITE_URL },

  // Canonical URL plus Open Graph / Twitter card tags for every page.
  transformHead: ({ pageData }) => {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const url = `${SITE_URL}/${path}`
    if (pageData.isNotFound) return [['link', { rel: 'canonical', href: url }]]
    const hero = pageData.frontmatter.hero
    const strip = (html?: string) => html?.replace(/<[^>]+>/g, '').trim()
    // The home page has no H1: use its hero text instead.
    const title = (hero && strip(hero.text)) || pageData.title || SITE_TITLE
    const description = pageData.description || (hero && strip(hero.tagline)) || ''
    const image = `${SITE_URL}/${ogImagePath(path)}`
    const fullTitle = path === '' ? SITE_TITLE : `${title} | ${SITE_TITLE}`

    ogPages.set(path, { path, title, description })

    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: SITE_TITLE }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: fullTitle }],
      ['meta', { property: 'og:description', content: description || SITE_DESCRIPTION }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:width', content: String(OG_WIDTH) }],
      ['meta', { property: 'og:image:height', content: String(OG_HEIGHT) }],
      ['meta', { property: 'og:image:alt', content: fullTitle }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:site', content: TWITTER_SITE }],
      ['meta', { name: 'twitter:title', content: fullTitle }],
      ['meta', { name: 'twitter:description', content: description || SITE_DESCRIPTION }],
      ['meta', { name: 'twitter:image', content: image }],
    ]
  },

  buildEnd: async ({ outDir }) => {
    await writeFile(
      join(outDir, 'robots.txt'),
      `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    )
    await writeOgImages(ogPages.values(), outDir)
  },

  // Content lives at the repo root; keep repo-only files out of the site.
  srcExclude: ['LICENSE', '**/node_modules/**'],
  // README.md files act as folder index pages (root README.md is the home page).
  rewrites: (id) => id.replace(/(^|\/)README\.md$/, '$1index.md'),

  // Keep links like `./docker/README.md` working after the rewrite above.
  markdown: {
    // Shiki names for languages used in the content
    languageAlias: { env: 'dotenv', apacheconf: 'apache' },
    config: (md) => {
      md.core.ruler.push('readme-links', (state) => {
        const fix = (tokens: any[]) => {
          for (const t of tokens) {
            if (t.type === 'link_open') {
              const href = t.attrGet('href')
              if (href && !/^[a-z]+:/i.test(href)) {
                t.attrSet('href', href.replace(/(^|\/)README\.md(?=#|$)/, '$1index.md'))
              }
            }
            if (t.children) fix(t.children)
          }
        }
        fix(state.tokens)
      })
    },
  },

  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo.png' }],
    ['link', { rel: 'manifest', href: '/manifest.json' }],
    ['meta', { name: 'theme-color', content: '#006edb' }],
    ['meta', { name: 'msapplication-TileColor', content: '#000000' }],
    // GitHub Pages can't issue server redirects: rewrite legacy `*.html` URLs and renamed pages before the app boots.
    // A renamed page is served as 404.html, whose markup can't hydrate the target page (VitePress loads the
    // content-less lean chunk on first load), so it needs a full navigation; a `.html` strip keeps the same page.
    [
      'script',
      {},
      `(function(){var m=${JSON.stringify(legacyRedirects)},p=location.pathname,s=location.search+location.hash,c=p.replace(/\\/index\\.html$/,'/').replace(/\\.html$/,''),r=m[c.replace(/\\/$/,'')];if(r)location.replace(r+s);else if(c!==p)history.replaceState(null,'',c+s)})()`,
    ],
    ['script', { async: '', src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}` }],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_ID}');`,
    ],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      ...nav,
      {
        text: 'Resources',
        items: [
          {
            text: 'Manuals',
            items: [
              { text: 'Docs', link: 'https://v5-docs.chevereto.com/' },
              { text: 'User manual', link: 'https://v5-user.chevereto.com/' },
            ],
          },
          {
            text: 'Chevereto',
            items: [
              { text: 'Website', link: 'https://chevereto.com' },
              { text: 'Community', link: 'https://chevereto.com/community/' },
              { text: 'Discord', link: 'https://chevereto.com/go/discord' },
            ],
          },
        ],
      },
      {
        text: 'V5',
        items: [{ text: 'V4 admin manual', link: 'https://v4-admin.chevereto.com/' }],
      },
    ],

    sidebar,

    outline: { level: [2, 3] },

    editLink: {
      pattern: `https://github.com/${GH_REPO}/edit/main/:path`,
      text: 'Edit this page on GitHub',
    },

    // Local search works out of the box. To switch back to Algolia DocSearch,
    // create a `chevereto-v5-admin` index and replace this block with:
    // search: { provider: 'algolia', options: { appId: 'DA09ED37YY', apiKey: '…', indexName: 'chevereto-v5-admin' } },
    search: { provider: 'local' },

    socialLinks: [{ icon: 'github', link: 'https://github.com/chevereto/chevereto' }],

    footer: {
      message: 'Released under the Apache-2.0 License.',
      copyright: 'Chevereto media sharing platform',
    },
  },
})
