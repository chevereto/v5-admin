# Files

`/dashboard/files`

At **Dashboard Files** you can administer every file uploaded to the system, across all users. Use it to browse the whole library, moderate content, and apply changes to many files at once.

## Listing

Files are displayed as a full-screen, responsive image grid. Use the sort menu next to the **Files** heading to change the order of the listing.

| Option      | Description                                   |
| ----------- | --------------------------------------------- |
| Most recent | Files ordered from newest to oldest (default) |
| Oldest      | Files ordered from oldest to newest           |
| Most viewed | Files ordered by total view count             |
| Most liked  | Files ordered by total like count             |

## Slideshow

Click **Slideshow** next to the sort menu to play the current listing full-screen, starting from the first file in the current sort order. Images advance automatically; videos play to the end before moving on. When it reaches the end of the loaded files, the slideshow loads more files and continues into the next page.

| Control        | Keyboard                  | Description                                        |
| -------------- | ------------------------- | -------------------------------------------------- |
| Previous, Next | <kbd>←</kbd> <kbd>→</kbd> | Moves to the previous or next file                 |
| Play / Pause   | <kbd>Space</kbd>          | Pauses or resumes automatic advance                |
| Mute / Unmute  | <kbd>M</kbd>              | Toggles video sound (muted by default, remembered) |
| Close          | <kbd>Esc</kbd>            | Exits the slideshow and returns to the grid        |

On touch devices, swipe left or right to move between files. For videos, drag the timeline to seek. Click the title to open the file page in a new tab.

## File controls

Hover a file to reveal its controls:

| Control | Description                                             |
| ------- | ------------------------------------------------------- |
| Select  | Adds the file to the current selection for bulk actions |
| Flag    | Marks the file as safe or unsafe (NSFW)                 |
| Delete  | Removes the file permanently (confirmation required)    |

## Selecting files

Check the selection box on individual files, or click **All** in the listing toolbar to select every visible file. Click **Clear** to deselect everything.

| Action          | Keyboard shortcut |
| --------------- | ----------------- |
| Select all      | <kbd>.</kbd>      |
| Clear selection | <kbd>Z</kbd>      |

## Bulk actions

With one or more files selected, open the **Actions** menu to apply an operation to the whole selection.

| Action          | Key            | Description                                                |
| --------------- | -------------- | ---------------------------------------------------------- |
| Assign category | <kbd>C</kbd>   | Sets a category on all selected files                      |
| Flag as safe    | <kbd>V</kbd>   | Marks selected files as safe content                       |
| Flag as unsafe  | <kbd>F</kbd>   | Marks selected files as not safe for work (NSFW)           |
| Approve         | —              | Publishes selected files held in the moderation queue      |
| Delete          | <kbd>Del</kbd> | Permanently removes selected files (confirmation required) |

::: warning
Deleting files is permanent and can't be undone.
:::

### Assign category

1. Select the target files, or click **All**.
2. Open the **Actions** menu and choose **Assign category**, or press <kbd>C</kbd>.
3. Pick a category from the dropdown and confirm.

The category is applied to all selected files at once. Categories are managed at [Categories settings](../settings/categories.md).

## Moderation

Dashboard Files is the main place to review content across the entire system. It offers two moderation tools: flagging content as safe or unsafe, and approving uploads held for review.

### Flagging content

Flag a single file from its hover controls, or many files at once from the **Actions** menu.

| Flag   | Effect                                                          |
| ------ | --------------------------------------------------------------- |
| Safe   | Clears the NSFW flag; the file appears normally in listings     |
| Unsafe | Marks the file as NSFW; its visibility follows content settings |

💡 How NSFW content is shown in listings is controlled by [content settings](../settings/content.md).

### Approving uploads

When [Moderate uploads](../settings/file-uploads.md#moderate-uploads) is set to **Guest** or **All**, new uploads are held until an administrator reviews them. To process the queue:

1. Select the files you want to publish.
2. Open the **Actions** menu and choose **Approve**.
3. Remove any unwanted files with **Delete**.

💡 The **Approve** action is only shown when upload moderation is enabled.
