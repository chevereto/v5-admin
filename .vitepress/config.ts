import { defineConfig } from 'vitepress'
import { nav, sidebar } from './sidebar'

const SITE_URL = 'https://v5-admin.chevereto.com'

// Pages that were renamed (was .vuepress/enhanceApp-project.js).
const legacyRedirects: Record<string, string> = {
  '/features/external-storage': '/settings/upload-storage',
  '/features/upload-storage': '/settings/upload-storage',
  '/features/login-providers': '/integrations/login-providers',
  '/settings/asset-storage': '/settings/site-storage',
  '/settings/external-storage': '/settings/upload-storage',
}

export default defineConfig({
  title: 'Chevereto V5 Admin',
  description: 'Chevereto V5 Admin Manual',
  lang: 'en-US',

  // Serve and link pages without the `.html` suffix (GitHub Pages resolves `/foo` to `foo.html`).
  cleanUrls: true,

  // Point search engines at the clean URL of every page.
  transformHead: ({ pageData }) => {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return [['link', { rel: 'canonical', href: `${SITE_URL}/${path}` }]]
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
    ['link', { rel: 'icon', href: '/logo.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo.png' }],
    ['link', { rel: 'manifest', href: '/manifest.json' }],
    ['meta', { name: 'theme-color', content: '#006edb' }],
    ['meta', { name: 'msapplication-TileColor', content: '#000000' }],
    // GitHub Pages can't issue server redirects: rewrite legacy `*.html` URLs and renamed pages before the app boots.
    [
      'script',
      {},
      `(function(){var m=${JSON.stringify(legacyRedirects)},p=location.pathname,c=p.replace(/\\/index\\.html$/,'/').replace(/\\.html$/,'');c=m[c.replace(/\\/$/,'')]||c;if(c!==p)history.replaceState(null,'',c+location.search+location.hash)})()`,
    ],
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-PMCCSB7M4L' }],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-PMCCSB7M4L');`,
    ],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      ...nav,
      {
        text: 'Manuals',
        items: [
          { text: 'Docs', link: 'https://v5-docs.chevereto.com/' },
          { text: 'User manual', link: 'https://v5-user.chevereto.com/' },
        ],
      },
      {
        text: 'Resources',
        items: [
          {
            text: 'Manuals',
            items: [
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
      pattern: 'https://github.com/chevereto/v5-admin/edit/main/:path',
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
