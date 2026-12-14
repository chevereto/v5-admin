# Website settings

`/dashboard/settings/website`

Website settings control your website identity, which discovery features are available, and how the website works for users and guests.

## Website name

Determines the name of your website. It's appended to every document title (for example, `Upload - My website`) and it's used as the short name of the web app manifest.

| Type   | Example      |
| ------ | ------------ |
| String | `My website` |

This setting is required.

## Website `doctitle`

Determines the document title for the homepage. It's also used when the [homepage](homepage.md) is set to show explore or the upload page, and as the name of the web app manifest.

| Type   | Example                    |
| ------ | -------------------------- |
| String | `My website image hosting` |

## Website description

Determines a brief summary of your website. It's used as the default meta description, which search engines and link previews may show, and as the description of the web app manifest.

| Type   | Example                        |
| ------ | ------------------------------ |
| String | `A free image hosting service` |

## Default time zone

Determines the default system time zone, selected by region and then by city.

This time zone is used to display dates for guests, and it's assigned to new users when they sign up, including signups with [login providers](login-providers.md). Each user can change their own time zone in their account settings.

## Search

Toggles the search functionality.

Search allows users to find files, albums and users based on a search query.

| Value    | Effect                  |
| -------- | ----------------------- |
| Enabled  | Enable search (default) |
| Disabled | Disable search          |

This setting doesn't affect administrators and content managers, who can always search.

## Search (guests)

*Applies only if [search](#search) is enabled.

Toggles the search functionality for guests.

| Value    | Effect                             |
| -------- | ---------------------------------- |
| Enabled  | Enable search for guests (default) |
| Disabled | Disable search for guests          |

## Explore

Toggles the explore functionality.

Explore allows users to browse public files, albums, categories, tags and users.

| Value    | Effect                   |
| -------- | ------------------------ |
| Enabled  | Enable explore (default) |
| Disabled | Disable explore          |

This setting doesn't affect administrators and content managers, who can always explore.

## Explore (guests)

*Applies only if [explore](#explore) is enabled.

Toggles the explore functionality for guests.

| Value    | Effect                              |
| -------- | ----------------------------------- |
| Enabled  | Enable explore for guests (default) |
| Disabled | Disable explore for guests          |

## Random

Toggles the random functionality.

Random opens a randomly picked public file at `/?random`. When [explore](#explore) is also enabled, a **Random** link is added to the explore menu.

| Value    | Effect                  |
| -------- | ----------------------- |
| Enabled  | Enable random (default) |
| Disabled | Disable random          |

Random only picks approved files that aren't in a private album. NSFW files are skipped unless [show not safe content in random mode](content.md) is enabled. When disabled, `/?random` redirects to the homepage.

Unlike search and explore, this setting also affects administrators and content managers.

## Random (guests)

*Applies only if [random](#random) is enabled.

Toggles the random functionality for guests.

| Value    | Effect                             |
| -------- | ---------------------------------- |
| Enabled  | Enable random for guests (default) |
| Disabled | Disable random for guests          |

## Powered by Chevereto

::: tip Pro feature
This setting is available in Chevereto Pro.
:::

Toggles the "Powered by Chevereto" link at the website footer.

Showing "Powered by Chevereto" lets others know the software behind your website, and it helps us get known.

| Value    | Effect                                          |
| -------- | ----------------------------------------------- |
| Enabled  | Show "Powered by Chevereto" in footer (default) |
| Disabled | Hide "Powered by Chevereto" in footer           |

If `CHEVERETO_ENABLE_POWERED_BY_SETTING` is set to `0`, this setting isn't shown. If `CHEVERETO_ENABLE_FORCE_POWERED_BY_FOOTER` is set to `1`, the link is always shown, whatever is set here. See [Toggles](https://v5-docs.chevereto.com/application/configuration/environment.html#toggles).

## Manuals

::: tip Pro feature
This setting is available in Chevereto Pro.
:::

Toggles the manual links in the **About** menu.

When enabled, everyone gets a **User manual** link, and administrators also get an **Admin manual** link. These links are listed after your [pages](pages.md) and open in a new tab.

| Value    | Effect                                   |
| -------- | ---------------------------------------- |
| Enabled  | Show manuals in the About menu (default) |
| Disabled | Hide manuals from the About menu         |

If `CHEVERETO_ENABLE_MANUALS_CUSTOM` is set to `0`, manuals are always shown with the default URLs, whatever is set here.

## User manual URL

::: tip Pro feature
This setting is available in Chevereto Pro.
:::

*Applies only if [manuals](#manuals) is enabled.

Determines the URL of the **User manual** link. Leave it empty to use the default URL.

| Type | Example                                    |
| ---- | ------------------------------------------ |
| URL  | `https://v5-user.chevereto.com/` (default) |

## Admin manual URL

::: tip Pro feature
This setting is available in Chevereto Pro.
:::

*Applies only if [manuals](#manuals) is enabled.

Determines the URL of the **Admin manual** link. Leave it empty to use the default URL.

| Type | Example                                     |
| ---- | ------------------------------------------- |
| URL  | `https://v5-admin.chevereto.com/` (default) |

## Likes

::: tip Pro feature
This setting is available in Chevereto Pro.
:::

Toggles the likes functionality.

Likes allow users to like files and albums. Liked content populates the **Popular** listing in explore, the "Most liked" sorting, and each user's **Liked** listing. Users get notified when their content is liked.

| Value    | Effect                 |
| -------- | ---------------------- |
| Enabled  | Enable likes (default) |
| Disabled | Disable likes          |

Likes are always disabled when the [website mode](#website-mode) is **Single profile**, and when `CHEVERETO_ENABLE_LIKES` is set to `0`.

## Followers

::: tip Pro feature
This setting is available in Chevereto Pro.
:::

Toggles the followers functionality.

Followers allow users to follow each other. Logged-in users get a **Following** listing with content from the users they follow, and users get notified when someone follows them.

| Value    | Effect                     |
| -------- | -------------------------- |
| Enabled  | Enable followers (default) |
| Disabled | Disable followers          |

Followers are always disabled when the [website mode](#website-mode) is **Single profile**, and when `CHEVERETO_ENABLE_FOLLOWERS` is set to `0`.

## Website mode

Determines the website mode, which affects how your installation works. You can switch the website mode anytime.

| Value          | Effect                                             |
| -------------- | -------------------------------------------------- |
| Multi-user     | A community website where users interact (default) |
| Single profile | A single-user website centered on one user profile |

In **Single profile** mode:

* Signups and guest uploads are disabled.
* [Likes](#likes) and [followers](#followers) are disabled.
* Only the [target user](#single-profile-target-user) and administrators can upload.

If `CHEVERETO_ENABLE_USERS` is set to `0`, the website mode is always **Single profile** for user ID `1`, mapped to `/`. See [Toggles](https://v5-docs.chevereto.com/application/configuration/environment.html#toggles).

## Single profile target user

*Applies only if [website mode](#website-mode) is set to **Single profile**.

Determines the numeric ID of the user whose profile the website is built around. It must be the ID of an existing user.

| Type    | Example |
| ------- | ------- |
| Integer | `1`     |

## Single profile routing

*Applies only if [website mode](#website-mode) is set to **Single profile**.

Determines the path where the target user profile is served, replacing its `/username` URL. Only alphanumeric, hyphen and underscore characters are allowed, and the route can't be one already in use by the system. Leave it empty or use `/` to map the profile to the homepage.

| Type   | Example             |
| ------ | ------------------- |
| String | `/` (default), `me` |

When mapped to a path other than `/`, the homepage links to the profile with a **View all my images** call to action, unless you customized the [homepage](homepage.md).

## Website privacy mode

Determines the website privacy mode.

| Value   | Effect                                           |
| ------- | ------------------------------------------------ |
| Public  | The website is available to everyone (default)   |
| Private | The website is available only to logged-in users |

In **Private** mode, guests are redirected to the login page. They can still access login, signup (if enabled), account recovery, [pages](pages.md), the API, and content shared with **Private (anyone with the link)** privacy. Guest uploads are disabled.

::: warning
Use private mode only for private audiences, as guests can't browse your website.
:::

## Content privacy mode

*Applies only if [website privacy mode](#website-privacy-mode) is set to **Private**.

Determines the user content privacy mode.

Privacy is set per album, and files inherit the privacy of their album. Forced modes override the privacy selected by users.

| Value                                | Effect                                                       |
| ------------------------------------ | ------------------------------------------------------------ |
| Default                              | Users choose the privacy of their own content (default)      |
| Force private (self)                 | User content is private, only the owner can see it           |
| Force private (anyone with the link) | User content is private, but anyone with the link can see it |

With a forced mode, listings and [random](#random) only show users their own content.
