# Listings

`/dashboard/settings/listings`

Listing settings control how files, albums and users are displayed in listings, such as explore, search, categories, albums and user profiles.

## List items per page

Determines how many items are displayed per listing page. The more items per page, the heavier each page gets for both the server and the visitor's browser.

| Type    | Default |
| ------- | ------- |
| Integer | 24      |

The minimum is `1`. If `CHEVERETO_MAX_LISTING_ITEMS_PER_PAGE` is set, it caps the value you can enter here. See [Limits](https://v5-docs.chevereto.com/application/configuration/environment.html#limits).

## List pagination mode

Determines how visitors move through listing pages.

| Value              | Effect                                                                     |
| ------------------ | -------------------------------------------------------------------------- |
| Classic pagination | Browse listings with conventional pages, one page at a time (default)      |
| Endless scrolling  | Load more items and append them to the listing as the visitor scrolls down |

With **Endless scrolling**, once a listing reaches more than `100` items in total, it switches to classic pagination for the remaining pages. This keeps long listings from growing without bounds.

## Listing viewer

Toggles the listing viewer.

| Value    | Effect                                                                         |
| -------- | ------------------------------------------------------------------------------ |
| Enabled  | Clicking a file in a listing opens it in a full-screen viewer, like a lightbox |
| Disabled | Clicking a file in a listing opens its page (default)                          |

## Image listing size

Determines how file thumbnails are fitted in listings. Both modes use the same column width.

| Value | Effect                                                            |
| ----- | ----------------------------------------------------------------- |
| Fixed | Tiled display, every item has the same width and height (default) |
| Fluid | Masonry display, each item keeps its own height                   |

This applies only to file listings. Album and user listings always use the fixed display.

## Album listing requirement (explore)

Determines the minimum number of files an album must contain to be shown in album listings at [explore](website.md#explore) and in the homepage listing.

| Type    | Default |
| ------- | ------- |
| Integer | 1       |

The minimum is `1`. Raise it to keep albums with only a few files out of public discovery. It doesn't affect user profiles, where albums are listed regardless of their file count.

## Listing columns number

Determines how many columns are used in listings for each device size.

| Device  | Default | Maximum |
| ------- | ------- | ------- |
| Phone   | 2       | 7       |
| Phablet | 3       | 8       |
| Tablet  | 4       | 8       |
| Laptop  | 5       | 8       |
| Desktop | 6       | 8       |

The **Desktop** value is also used for larger screens. Use `1` or `2` columns for phones, as more columns make thumbnails too small to be useful.
