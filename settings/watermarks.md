# Watermarks

`/dashboard/settings/watermarks`

Watermark settings control the image (such as a logo) that is placed on top of uploaded images. Useful for branding and to discourage unattributed use of your content.

::: tip Lite/Pro feature
Watermarks are available in Chevereto Lite and Pro. If `CHEVERETO_ENABLE_UPLOAD_WATERMARK` is set to `0`, watermarks are disabled and these settings can't be changed. See [Toggles](https://v5-docs.chevereto.com/application/configuration/environment.html#toggles).
:::

::: warning Watermarks are permanent
The watermark is applied once, when the image is uploaded, and it is saved into the stored image file. The original image without the watermark is not kept. Changing these settings only affects new uploads: existing images are not watermarked or un-watermarked.
:::

The watermark is applied to the full size image and to its medium size version. The thumbnail is created before the watermark is applied, so thumbnails are never watermarked.

## Watermarks toggle

The dashboard labels this setting **Watermarks**. Enables watermarking of image uploads.

| Type | Default    |
| ---- | ---------- |
| Bool | `Disabled` |

The settings below apply only if watermarks are enabled.

## Watermark user toggles

Determines which uploads get watermarked, based on who uploaded the image.

| Option                            | Applies to                                | Default |
| --------------------------------- | ----------------------------------------- | ------- |
| Enable watermark on guest uploads | Uploads by visitors who are not logged in | `On`    |
| Enable watermark on user uploads  | Uploads by logged-in users and managers   | `On`    |
| Enable watermark on admin uploads | Uploads by administrators                 | `On`    |

## Watermark file toggles

Determines which image formats get watermarked.

| Option                                | Default |
| ------------------------------------- | ------- |
| Enable watermark on GIF image uploads | `Off`   |

All other image formats are watermarked. The following uploads are never watermarked, regardless of this setting:

- Animated images (animated GIF, animated WebP, etc.)
- Videos
- 360 images

## Minimum image size needed to apply watermark

Determines the minimum image width and height, in pixels, needed to watermark an image. Images smaller than this aren't watermarked.

| Field  | Type    | Default |
| ------ | ------- | ------- |
| Width  | Integer | `100`   |
| Height | Integer | `100`   |

Use `0` on a field to not set a minimum for that dimension.

The size is checked after the image is downsized (see [Maximum image size](file-uploads.md#maximum-image-size)), so it uses the dimensions of the stored image.

## Watermark image

The image used as watermark.

| Type | Max size | Default                 |
| ---- | -------- | ----------------------- |
| PNG  | 64 KB    | `default/watermark.png` |

Only PNG files are accepted. Use a PNG with alpha transparency so only your logo or text is shown on top of the image, not a solid background.

The watermark is resized to match the [Watermark percentage](#watermark-percentage), so upload it at a size big enough to look sharp on your larger images, while keeping it under 64 KB.

The file is saved to [Site storage](site-storage.md) and to the database, and replaces the previous one.

## Watermark position

Determines where the watermark is placed on the image. The value is the horizontal alignment followed by the vertical alignment.

|             |               |              |
| ----------- | ------------- | ------------ |
| left top    | center top    | right top    |
| left center | center center | right center |
| left bottom | center bottom | right bottom |

| Type   | Default         |
| ------ | --------------- |
| Select | `center center` |

## Watermark percentage

Determines the watermark size, as a percentage of the target image area. For example, `4` makes the watermark cover about 4% of the image area, keeping the watermark aspect ratio.

| Type    | Range     | Default |
| ------- | --------- | ------- |
| Integer | `1`-`100` | `4`     |

Because the size is relative to the image area, the watermark keeps the same proportion on small and large images. The watermark is always scaled down to fit inside the image (including its margin).

## Watermark margin

Determines the distance, in pixels, between the watermark and the image borders.

| Type    | Default |
| ------- | ------- |
| Integer | `10`    |

Useful when the watermark is placed at a border or corner (any position other than `center center`), so it doesn't touch the image edge.

## Watermark opacity

Determines how opaque the watermark is on the final image. Lower values make the watermark more transparent, `100` makes it fully opaque.

| Type    | Range     | Default |
| ------- | --------- | ------- |
| Integer | `1`-`100` | `50`    |

This is applied on top of the transparency already present in the [Watermark image](#watermark-image).
