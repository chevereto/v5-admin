# Theme

`/dashboard/settings/theme`

Theme settings control the look of your website and what file view pages show to visitors: palette, font, download and share buttons, Exif data, embed codes, and custom CSS and JS code.

::: tip Theme customization
For changes beyond these settings, such as custom hooks, theme overrides or a cloned theme, see [Theme](https://v5-docs.chevereto.com/developer/customization/theme.html).
:::

## Theme select

Determines the theme to use.

| Value  | Effect                                        |
| ------ | --------------------------------------------- |
| Select | Use the selected theme (default is `Peafowl`) |

The list shows every folder in `content/legacy/themes/`. A [cloned theme](https://v5-docs.chevereto.com/developer/customization/theme.html#clone-theme) shows up here once you add its folder there.

## Default palette

Determines the default color palette.

| Value      | Effect                                                                |
| ---------- | --------------------------------------------------------------------- |
| System     | Follows the visitor's device setting for light or dark mode (default) |
| Light      | Light palette                                                         |
| Dark       | Dark palette                                                          |
| Flickr     | Flickr inspired palette                                               |
| Imgur      | Imgur inspired palette                                                |
| DeviantArt | DeviantArt inspired palette                                           |
| Lush       | Lush palette                                                          |
| Graffiti   | Graffiti palette                                                      |
| Abstract   | Abstract palette                                                      |
| Cheers     | Cheers palette                                                        |
| CMYK       | CMYK palette                                                          |

The default palette is used for guests, and it is assigned to new users when they sign up. The login, signup and account pages always use the **Light** palette.

## Enable user palette selection

Toggles the ability for users to choose their own palette.

| Value    | Effect                                                               |
| -------- | -------------------------------------------------------------------- |
| Enabled  | Users can pick a palette from the user menu in the top bar (default) |
| Disabled | Everybody sees the [default palette](#default-palette)               |

The palette chosen by a user is saved to their account, so it applies on any device they log in from. When disabled, the palette picker is hidden and the API rejects palette changes.

## Default font

Determines the font used across the website.

| Value           | Font stack                               |
| --------------- | ---------------------------------------- |
| Helvetica       | `Helvetica, Arial, sans-serif` (default) |
| Times New Roman | `"Times New Roman", Times, serif`        |
| Georgia         | `Georgia, serif`                         |
| Tahoma          | `Tahoma, Verdana, sans-serif`            |
| Trebuchet MS    | `"Trebuchet MS", Helvetica, sans-serif`  |
| Geneva          | `Geneva, Verdana, sans-serif`            |
| Courier New     | `"Courier New", Courier, monospace`      |
| Brush Script MT | `"Brush Script MT", cursive`             |
| Copperplate     | `Copperplate, Papyrus, fantasy`          |

These are system fonts, no web fonts are loaded. If the visitor's device lacks the first font in the stack, the next one is used.

## Image load max. filesize (MB)

Determines the file size above which the file view page doesn't load the full resolution file right away. Instead, it shows the medium size (or the video frame) with a button to load the full file.

| Type  | Default |
| ----- | ------- |
| Float | 5       |

Decimal values are allowed, such as `0.5`. Leave it blank to always load the full resolution file.

Use this to save bandwidth on large files, as most visitors don't need the full resolution.

## Enable download button

Toggles the download options on the file view page.

| Value    | Effect                                                                   |
| -------- | ------------------------------------------------------------------------ |
| Enabled  | Show the **Download** button and download links in embed codes (default) |
| Disabled | Hide the **Download** button and download links in embed codes           |

Disabling it doesn't make files private: anyone can still get the file from its URL or from the embed codes.

## Enable right click on image

Toggles the browser context menu (right click) on the file viewer of the file view page.

| Value    | Effect                                                       |
| -------- | ------------------------------------------------------------ |
| Enabled  | Allow right click on the file, such as for **Save image as** |
| Disabled | Block right click on the file (default)                      |

This only discourages casual saving. It doesn't prevent anyone from getting the file.

## Enable show Exif data

Toggles the display of file Exif data, such as camera model, exposure and date taken.

| Value    | Effect                                                     |
| -------- | ---------------------------------------------------------- |
| Enabled  | Show the **EXIF data** tab on the file view page (default) |
| Disabled | Hide Exif data on the file view page and from the API      |

The tab is shown only for files that have Exif data. This setting controls only the display: to remove Exif data from uploaded files, see [Image Exif data](file-uploads.md#image-exif-data).

## First tab [Image]

Determines the tab shown first on the file view page.

| Value       | First tab                                                                 |
| ----------- | ------------------------------------------------------------------------- |
| Embed codes | Embed codes                                                               |
| About       | File details, such as description, category and tags (default)            |
| Comments    | Comments, when a [comment service](../integrations/comments.md) is set up |
| Info        | Admin details, such as file ID and uploader IP                            |

When the selected tab isn't available to the visitor, another one is shown first:

- **Info** is shown only to admins. Other visitors get **Embed codes**.
- **Embed codes** falls back to **About** when the visitor can't see [embed codes](#enable-embed-codes-content).
- **Comments** falls back to **About** when no comment service is set up.

## Enable social share

Toggles the share buttons for content.

| Value    | Effect                                                                            |
| -------- | --------------------------------------------------------------------------------- |
| Enabled  | Show **Share** buttons on file and album pages, listings and the viewer (default) |
| Disabled | Hide all share buttons                                                            |

The share dialog offers links to social networks and other services. See [Share links](https://v5-docs.chevereto.com/developer/customization/theme.html#share-links) to customize them.

## Enable embed codes (content)

Determines who can see embed codes for files and albums.

| Value      | Effect                                   |
| ---------- | ---------------------------------------- |
| Everybody  | Show embed codes to everybody (default)  |
| Users only | Show embed codes only to logged in users |
| Disabled   | Hide embed codes for everybody           |

Embed codes are the ready to copy links, HTML and BBCode shown on file and album pages. For albums, this also controls access to the album embed codes for all its files.

## Custom CSS code

Custom CSS code added to every page, inside a `<style>` tag in the `<head>`. Example:

```css
body {
    color: red;
}
a {
    text-decoration: underline;
}
```

## Custom JS code

Custom JavaScript code added to every page, inside a `<script>` tag in the `<head>`. Example:

```js
console.log('Hello, world!');
```

::: danger No HTML tags
Enter plain JavaScript only. Don't wrap your code in `<script>` tags, as the code is already placed inside one: adding them will break your website.
:::

To add HTML, such as third party `<script src="...">` tags, use [Analytics code](external-services.md#analytics-code) (added to the page footer) or [custom hooks](https://v5-docs.chevereto.com/developer/customization/theme.html#custom-hooks) instead.
