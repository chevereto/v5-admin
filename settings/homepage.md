# Homepage

`/dashboard/settings/homepage`

Homepage settings control what visitors see at your website root (`/`): a landing cover with a title, a paragraph and a call to action button, optionally followed by a list of images, or another route served in its place.

::: tip Lite/Pro feature
Cover images, title, paragraph and call to action settings are available in Chevereto Lite and Pro. If `CHEVERETO_ENABLE_HOMEPAGE_CUSTOM` is set to `0`, these settings can't be changed and the defaults are used. See [Toggles](https://v5-docs.chevereto.com/application/configuration/environment.html#toggles).
:::

::: warning Single profile mode
When the [website mode](website.md#website-mode) is **Single profile** and its [routing](website.md#single-profile-routing) is `/`, the profile is served at the website root and these settings have no effect.
:::

## Style

Determines the homepage style.

| Value                  | Effect                                                                       |
| ---------------------- | ---------------------------------------------------------------------------- |
| Landing page           | A cover with a title, a paragraph and a call to action button (default)      |
| Split landing + images | The landing page cover, followed by a list of images                         |
| Route explore          | Serves [explore](website.md#explore) at `/`, and `/explore` redirects to `/` |
| Route upload           | Serves the upload page at `/`                                                |

The cover, title, paragraph and call to action settings below apply only to **Landing page** and **Split landing + images**.

**Split landing + images** falls back to **Landing page** when [User IDs](#user-ids) is empty and [explore](website.md#explore) is disabled, as there is no list to show.

## Cover (`n`)

Each existing cover image is listed as `Cover (1)`, `Cover (2)` and so on, with a preview. Upload a new file to replace that cover.

Use the **Delete Cover (`n`)** button to remove a cover. At least one cover is always kept, so the button isn't shown when there is only one.

| Type  | Recommended |
| ----- | ----------- |
| Image | `<400KB`    |

When there are several covers, they are shown as a slideshow in random order. On mobile devices only the first two are loaded.

Cover images are stored in the [site storage](site-storage.md). The upload limit is the server's maximum upload file size.

## Add new cover image

Uploads an image and adds it as a new cover.

| Type  | Recommended |
| ----- | ----------- |
| Image | `<400KB`    |

## Title

Determines the homepage title, added inside the `<h1>` tag. HTML is allowed.

| Type   | Default                     |
| ------ | --------------------------- |
| String | Upload and share your media |

Leave it blank to use the default, which is shown in the visitor's language.

## Paragraph

Determines the homepage paragraph, added inside the `<p>` tag below the title. HTML is allowed.

| Type   | Default                                                                                            |
| ------ | -------------------------------------------------------------------------------------------------- |
| String | Drag and drop anywhere to start uploading. Get direct links, Markdown, BBCode and HTML thumbnails. |

Leave it blank to use the default, which is shown in the visitor's language.

## Call to action button color

Determines the color of the homepage call to action button.

| Type   | Options                                                                 |
| ------ | ----------------------------------------------------------------------- |
| String | Accent (default), Blue, Green, Orange, Red, Grey, Black, White, Default |

**Accent** uses the theme accent color, set in [theme](theme.md).

## Call to action outline style button

Toggles the outline style for the homepage call to action button.

| Value    | Effect                                              |
| -------- | --------------------------------------------------- |
| Enabled  | The button is drawn as an outline, with no fill     |
| Disabled | The button is drawn filled with its color (default) |

## Call to action functionality

Determines what happens when the call to action button is clicked.

| Value            | Effect                                                 |
| ---------------- | ------------------------------------------------------ |
| Trigger uploader | Opens the uploader (default)                           |
| Open URL         | Links to the [call to action URL](#call-to-action-url) |

With **Trigger uploader**, the uploader opens on top of the homepage when the [upload user interface](file-uploads.md#upload-user-interface) is **On-page container** and the visitor can upload. Otherwise the button links to `/upload`. When [guest uploads](file-uploads.md#guest-uploads) are disabled, guests are asked to log in.

## Call to action URL

* Applies only when `Call to action functionality` is set to `Open URL`.

Determines the target URL for the homepage call to action button. It is required when `Open URL` is selected.

| Type   | Example                                     |
| ------ | ------------------------------------------- |
| String | `page/tos`, `https://example.com/somewhere` |

Use an absolute URL, or a relative path that is mapped to your website URL. For example, `page/tos` links to `https://your-website/page/tos`. Relative paths may only contain letters, numbers, `_`, `-` and `/`.

## Call to action HTML

Determines the contents of the call to action button, added inside its `<a>` tag. HTML is allowed.

| Type   | Default                                   |
| ------ | ----------------------------------------- |
| String | Upload icon followed by "Start uploading" |

Leave it blank to use the default, which is shown in the visitor's language.

## User IDs

* Applies only when `Style` is set to `Split landing + images`.

Determines the users whose content is listed on the homepage, below the cover.

| Type          | Example      |
| ------------- | ------------ |
| Integers list | `1,2,3,5,70` |

| Value            | Effect                                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| List of user IDs | Lists the most recent content of those users                                                          |
| Empty            | Lists trending content, the same as `/explore/trending` (needs [explore](website.md#explore) enabled) |

Spaces, duplicates and values that aren't integers are removed when saving. The field tooltip shows your own user ID.

::: warning Not showing images?
Check that the content is not being restricted due to privacy settings.
:::
