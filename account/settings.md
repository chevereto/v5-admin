# Account settings

Edit your own account at `/settings` on your website, or open the user menu (your avatar, top right) and choose **Settings** in the first group.

The user menu shows a second group labelled **Administrator** (or **Manager** for managers) with links to **Moderate**, **Dashboard** and **Settings**. That second **Settings** link opens the website settings at `/dashboard/settings`, not your account settings.

| Tab         | Path                    | What it does                                                                      |
| ----------- | ----------------------- | --------------------------------------------------------------------------------- |
| Account     | `/settings`             | Username, email, language, time zone, upload defaults and NSFW display            |
| Profile     | `/settings/profile`     | Avatar, display name, website, bio and profile privacy                            |
| Password    | `/settings/password`    | Change your password, or create one if you signed up with a login provider        |
| Security    | `/settings/security`    | Turn [two-factor authentication](security.md#two-factor-authentication) on or off |
| API         | `/settings/api`         | View or regenerate your API key                                                   |
| Connections | `/settings/connections` | Link or unlink [login providers](../integrations/login-providers.md)                  |
| Homepage    | `/settings/homepage`    | Customize the homepage when the website runs in single profile mode               |

Some tabs show only when their feature is in use:

- **API** shows when [Enable API user](../settings/api.md#enable-api-user) is on.
- **Connections** shows when at least one [login provider](../settings/login-providers.md) is enabled.
- **Homepage** shows only to the target user of [single profile mode](../settings/website.md#website-mode), when [single profile routing](../settings/website.md#single-profile-routing) isn't `/`.

The same tabs for any other user are at `/dashboard/user/{id}`. See [Dashboard > Users](../dashboard/users.md#user-edit).
