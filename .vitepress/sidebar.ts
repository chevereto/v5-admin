import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

/**
 * Sidebar structure (replaces the old naming.php + sorting.php files).
 *
 * Keys are folder paths relative to the docs root. Each `items` object maps a
 * file (`page.md`) or subfolder (`folder/`) to its sidebar label, and the key
 * order is the sidebar order.
 *
 * Any .md file or folder that exists on disk but is not listed here is still
 * shown, appended alphabetically, using its frontmatter `title` or first `# H1`.
 */
export const structure: Record<string, Record<string, string>> = {
  '': {
    'account/': 'Account',
    'dashboard/': 'Dashboard',
    'settings/': 'Settings',
    'integrations/': 'Integrations',
  },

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
}

/** Nav dropdowns and the top-level sections each one holds, in order. */
export const navGroups: Record<string, string[]> = {
  Guide: ['account', 'dashboard'],
  Reference: ['settings', 'integrations'],
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ignored = new Set(['node_modules', 'public', 'src'])

/** Turn a source path like `guides/docker/README.md` into a route like `/guides/docker/`. */
export function toLink(rel: string): string {
  return '/' + rel.replace(/(^|\/)README\.md$/, '$1').replace(/\.md$/, '')
}

function titleOf(file: string): string {
  const text = fs.readFileSync(file, 'utf8')
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const fmTitle = fm?.[1].match(/^title:\s*['"]?(.+?)['"]?\s*$/m)?.[1]
  if (fmTitle) return fmTitle
  const h1 = text.match(/^#\s+(.+)$/m)?.[1]
  return h1?.trim() ?? path.basename(file, '.md')
}

/** Entries of a folder (`x.md` / `x/`), configured ones first in their order, the rest alphabetically. */
function entries(dir: string): string[] {
  const abs = path.join(root, dir)
  const onDisk = fs
    .readdirSync(abs, { withFileTypes: true })
    .filter((d) => !d.name.startsWith('.') && !ignored.has(d.name))
    .flatMap((d) => (d.isDirectory() ? [d.name + '/'] : d.name.endsWith('.md') ? [d.name] : []))
  const configured = Object.keys(structure[dir] ?? {}).filter((k) => onDisk.includes(k))
  const rest = onDisk.filter((k) => !configured.includes(k)).sort()
  return [...configured, ...rest]
}

function items(dir: string): DefaultTheme.SidebarItem[] {
  return entries(dir).map((entry) => {
    const rel = dir ? `${dir}/${entry}` : entry
    const label = structure[dir]?.[entry]
    if (entry.endsWith('/')) {
      const sub = rel.slice(0, -1)
      return { text: label ?? entry.slice(0, -1), collapsed: false, items: items(sub) }
    }
    return { text: label ?? titleOf(path.join(root, rel)), link: toLink(rel) }
  })
}

function firstLink(list: DefaultTheme.SidebarItem[]): string | undefined {
  for (const item of list) {
    if (item.link) return item.link
    const nested = item.items && firstLink(item.items)
    if (nested) return nested
  }
}

const sections = entries('').filter((e) => e.endsWith('/')).map((e) => e.slice(0, -1))

export const sidebar: DefaultTheme.SidebarMulti = Object.fromEntries(
  sections.map((section) => [
    `/${section}/`,
    [{ text: structure[''][`${section}/`] ?? section, items: items(section) }],
  ]),
)

export const nav: DefaultTheme.NavItem[] = Object.entries(navGroups)
  .map(([text, group]) => ({ text, group: group.filter((s) => sections.includes(s)) }))
  .filter(({ group }) => group.length > 0)
  .map(({ text, group }) => ({
    text,
    activeMatch: `^/(${group.join('|')})/`,
    items: group.map((s) => ({
      text: structure[''][`${s}/`] ?? s,
      link: firstLink(sidebar[`/${s}/`] as DefaultTheme.SidebarItem[]) ?? `/${s}/`,
      activeMatch: `^/${s}/`,
    })),
  }))
