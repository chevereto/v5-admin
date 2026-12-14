import type { Menu } from './navigation'

/**
 * Site menu: top nav and sidebar entries. Logic lives in navigation.ts.
 *
 * Every label map lists `page.md` files and `folder/` subfolders: the key order
 * is the menu order. Any .md file or folder on disk that is not listed is still
 * shown, appended alphabetically, using its frontmatter `title` or first `# H1`.
 */
export default {
  /** Top-level section folders. */
  sections: {
    'account/': 'Account',
    'dashboard/': 'Dashboard',
    'settings/': 'Settings',
    'integrations/': 'Integrations',
  },

  /** Folders inside the sections, keyed by their path from the docs root. */
  folders: {
    account: {
      'README.md': 'Overview',
      'roles.md': 'Roles',
      'granting-roles.md': 'Give a user a role',
      'settings.md': 'Account settings',
      'security.md': 'Security',
      'recovery.md': 'Recover access',
    },
    dashboard: {
      'home.md': 'Home',
      'files.md': 'Files',
      'tags.md': 'Tags',
      'albums.md': 'Albums',
      'users.md': 'Users',
      'bulk-importer.md': 'Bulk importer',
      'settings.md': 'Settings',
    },
    settings: {
      'api.md': 'API',
      'banners.md': 'Banners',
      'categories.md': 'Categories',
      'consent-screen.md': 'Consent screen',
      'content.md': 'Content',
      'cookie-compliance.md': 'Cookie compliance',
      'email.md': 'Email',
      'external-services.md': 'External services',
      'file-uploads.md': 'File uploads',
      'flood-protection.md': 'Flood protection',
      'homepage.md': 'Homepage',
      'ip-bans.md': 'IP Bans',
      'languages.md': 'Languages',
      'listings.md': 'Listings',
      'login-providers.md': 'Login Providers',
      'logo.md': 'Logo',
      'pages.md': 'Pages',
      'routing.md': 'Routing',
      'semantics.md': 'Semantics',
      'site-storage.md': 'Site storage',
      'system.md': 'System',
      'theme.md': 'Theme',
      'tools.md': 'Tools',
      'upload-plugin.md': 'Upload plugin',
      'upload-storage.md': 'Upload storage',
      'users.md': 'Users',
      'watermarks.md': 'Watermarks',
      'website.md': 'Website settings',
    },
    integrations: {
      'storage-providers.md': 'Storage providers',
      'login-providers.md': 'Login providers',
      'captcha-providers.md': 'CAPTCHA providers',
      'email-providers.md': 'Email providers',
      'comments.md': 'Comments',
      'akismet.md': 'Akismet',
      'stopforumspam.md': 'StopForumSpam',
      'project-arachnid.md': 'Project Arachnid',
    },
  },

  /**
   * Top nav, in order. An entry with `sections` is a dropdown linking to the
   * first page of each section it lists. Any other entry is a hand-written nav item.
   */
  nav: [
    { text: 'Guide', sections: ['account', 'dashboard'] },
    { text: 'Reference', sections: ['settings', 'integrations'] },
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
            { text: 'Links', link: 'https://v5-docs.chevereto.com/introduction/get-started/links' },
          ],
        },
      ],
    },
    {
      text: 'V5',
      items: [{ text: 'V4 admin manual', link: 'https://v4-admin.chevereto.com/' }],
    },
  ],
} satisfies Menu
