# Settings

`/dashboard/settings`

At **Dashboard Settings** you configure how your website looks and works. Settings are split into sections, and each section has its own page at `/dashboard/settings/<section>`. Opening `/dashboard/settings` without a section shows [Website settings](../settings/website.md).

## Switching sections

Click the section name next to the **Settings** heading to open the section menu. Sections are grouped by the edition that includes them.

**All editions**: [API](../settings/api.md), [Categories](../settings/categories.md), [Content](../settings/content.md), [Email](../settings/email.md), [File uploads](../settings/file-uploads.md), [Homepage](../settings/homepage.md), [Languages](../settings/languages.md), [Listings](../settings/listings.md), [Semantics](../settings/semantics.md), [Site storage](../settings/site-storage.md), [System](../settings/system.md), [Theme](../settings/theme.md), [Tools](../settings/tools.md), [Upload plugin](../settings/upload-plugin.md), [Upload storage](../settings/upload-storage.md), [Users](../settings/users.md), [Website](../settings/website.md).

**Lite edition**: [Consent screen](../settings/consent-screen.md), [Login providers](../settings/login-providers.md), [Logo](../settings/logo.md), [Pages](../settings/pages.md), [Watermarks](../settings/watermarks.md).

**Pro edition**: [Banners](../settings/banners.md), [Cookie compliance](../settings/cookie-compliance.md), [External services](../settings/external-services.md), [Flood protection](../settings/flood-protection.md), [IP bans](../settings/ip-bans.md), [Routing](../settings/routing.md).

Sections from an edition you don't have are marked with an edition badge. You can still open them to see what they offer, but their inputs are disabled and changes can't be saved.

## Searching settings

Use settings search to jump straight to a setting without knowing which section it's in. To open it, click **Search** next to the section menu, or press <kbd>Ctrl</kbd> + <kbd>K</kbd> (<kbd>Cmd</kbd> + <kbd>K</kbd> on macOS).

Before you type anything, the search lists every section. As you type, it matches sections and individual settings by their name, their help text and the choices in their dropdown menus. Matching ignores case and accents, matches the start of words and allows small typos in longer words. Each result shows the section, the setting name and the part of its help text or choices that matched. Results from an edition you don't have are marked with an edition badge.

Selecting a result opens its section, scrolls to the setting and briefly highlights it. The page address then points to that setting, so you can bookmark it or share it with other administrators.

| Action               | Keyboard                                                                        |
| -------------------- | ------------------------------------------------------------------------------- |
| Open search          | <kbd>Ctrl</kbd> + <kbd>K</kbd> (<kbd>Cmd</kbd> + <kbd>K</kbd> on macOS)         |
| Move between results | <kbd>↑</kbd> <kbd>↓</kbd>                                                       |
| Open result          | <kbd>Enter</kbd>                                                                |
| Open in a new tab    | <kbd>Ctrl</kbd> + <kbd>Enter</kbd> (<kbd>Cmd</kbd> + <kbd>Enter</kbd> on macOS) |
| Close                | <kbd>Esc</kbd>                                                                  |

You can also close the search by clicking outside it. The search remembers your last query until you close the browser tab, so reopening it brings back your previous results.

::: tip
Settings are indexed in the language you're using the dashboard in, so search with the words you see on screen.
:::

## Saving changes

Click **Save changes** at the bottom of the page, or press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> (<kbd>Cmd</kbd> + <kbd>Enter</kbd> on macOS), to save the current section. If an input isn't valid, nothing is saved and the input shows a message explaining what to fix.

Some sections manage a list of items instead of a form, so they have no **Save changes** button. Each item is saved as you add, edit or delete it:

| Section                                         | Header button   |
| ----------------------------------------------- | --------------- |
| [Categories](../settings/categories.md)         | Create category |
| [IP bans](../settings/ip-bans.md)               | Add             |
| [Upload storage](../settings/upload-storage.md) | Add storage     |

[Tools](../settings/tools.md) has no **Save changes** button either: each tool runs on its own.
