# Albums

`/dashboard/albums`

At **Dashboard Albums** you can administer every album in the system, across all users. Use it to browse all albums, open any of them, and delete albums one at a time or in bulk.

## Listing

Albums are displayed as a full-screen, responsive grid. Each card shows:

- The album cover, or a placeholder when the album has no files.
- The album name, linking to the album page.
- The number of files in the album.
- **Share** and **Like** buttons, shown when [social share](../settings/theme.md#enable-social-share) and [likes](../settings/website.md#likes) are enabled.

💡 As an administrator you see the real cover of password-protected albums. Other users see a lock icon until they enter the password.

Use the sort menu next to the **Albums** heading to change the order of the listing.

| Option      | Description                                    |
| ----------- | ---------------------------------------------- |
| Most recent | Albums ordered from newest to oldest (default) |
| Oldest      | Albums ordered from oldest to newest           |
| Most viewed | Albums ordered by total view count             |
| Most liked  | Albums ordered by total like count             |
| AZ          | Albums ordered alphabetically by name          |

💡 **Most liked** is only available when [likes](../settings/website.md#likes) are enabled.

## Album controls

Hover an album to reveal its controls:

| Control | Description                                              |
| ------- | -------------------------------------------------------- |
| Select  | Adds the album to the current selection for bulk actions |
| Options | Opens a menu with **Delete** (confirmation required)     |

## Selecting albums

Check the selection box on individual albums, or click **All** in the listing toolbar to select every visible album. Click **Clear** to deselect everything.

| Action          | Keyboard shortcut |
| --------------- | ----------------- |
| Select all      | <kbd>.</kbd>               |
| Clear selection | <kbd>Z</kbd>               |

## Bulk actions

With one or more albums selected, open the **Actions** menu to apply an operation to the whole selection.

| Action | Key   | Description                                                 |
| ------ | ----- | ----------------------------------------------------------- |
| Delete | <kbd>Del</kbd> | Permanently removes selected albums (confirmation required) |

::: warning
Deleting an album also deletes all of its files and all of its sub-albums, including their files. This is permanent and can't be undone.
:::

To keep the files, move them out of the album first from the album page.

## Album page

Click an album to open its page. From there you can browse its files and use the per-file controls, including edit, move to album, flag, and delete.

The album **Options** menu has these actions:

| Action          | Description                                                        |
| --------------- | ------------------------------------------------------------------ |
| Edit            | Changes the name, description, privacy, and call to action buttons |
| Sub album       | Creates a new album nested inside this one                         |
| Upload to album | Uploads files straight into the album (only for albums you own)    |
| Share           | Opens the share dialog (when social share is enabled)              |
| Delete          | Deletes the album, its sub-albums, and all of their files          |
