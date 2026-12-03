# Logo

`/dashboard/settings/logo`

Logo settings control the logo shown in the website top bar and on the maintenance page, and the favicon used as the website icon.

::: tip Lite/Pro feature
Custom logo and favicon are available in Chevereto Lite and Pro. If `CHEVERETO_ENABLE_LOGO_CUSTOM` is set to `0`, the logo settings can't be changed and the default vector logo is used. If `CHEVERETO_ENABLE_FAVICON` is set to `0`, the default favicon is used. See [Toggles](https://v5-docs.chevereto.com/application/configuration/environment.html#toggles).
:::

## Logo type

The dashboard labels this setting **Logo**. It determines the type of logo to display.

| Value  | Effect                                               |
| ------ | ---------------------------------------------------- |
| Vector | Uses the [Logo vector](#logo-vector) image (default) |
| Image  | Uses the [Logo image](#logo-image) raster image      |
| Text   | Uses the [Website name](website.md#website-name)     |

The **Text** option shows the website name as plain text, so it changes when you change the website name.

## Logo vector

- Applies only if `Logo type` is set to `Vector`.

The vector version of your website logo, in SVG format. The uploaded file must contain SVG markup, otherwise it is rejected.

| Type | Default size |
| ---- | ------------ |
| SVG  | 500x76       |

The logo is displayed at a fixed height (see [Logo height](#logo-height)) and its width scales to keep the aspect ratio, so the size is just a reference. Use a wide logo with little or no padding around it.

The file is saved to [Site storage](site-storage.md) and replaces the previous one.

## Logo image

- Applies only if `Logo type` is set to `Image`.

The raster (bitmap) version of your website logo. PNG format is recommended, as it supports transparency.

| Type  | Default size |
| ----- | ------------ |
| Image | 314x48       |

The logo is displayed at a fixed height (see [Logo height](#logo-height)) and its width scales to keep the aspect ratio. Upload an image at least twice the display height so it looks sharp on high density screens.

The file is saved to [Site storage](site-storage.md) and replaces the previous one.

## Logo height

- Applies only if `Logo type` is set to `Vector` or `Image`.

Determines the height of the top bar logo, in pixels. The width is adjusted to keep the logo's aspect ratio.

| Type    | Default |
| ------- | ------- |
| Integer | `20`    |

Leave it blank to use the theme default height of `20` pixels.

## Favicon image

Determines the website icon, shown in the web browser tab, in bookmarks and as the home screen icon on mobile devices. It is also shown on the [consent screen](consent-screen.md).

| Type  | Default size |
| ----- | ------------ |
| Image | 300x300      |

The image must be square (same width and height), otherwise it is rejected. PNG format is recommended, at `192x192` pixels or larger.

The file is saved to [Site storage](site-storage.md) and replaces the previous one.

::: info
For logged-in users with an avatar, the browser icon shows their avatar instead of the favicon.
:::
