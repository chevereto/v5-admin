# Users

`/dashboard/users`

At **Dashboard Users** you can administer every account in the system. Use it to browse all users, create new accounts, and open any user to edit their settings, ban them, or delete them.

## Listing

Users are displayed as a grid. Each card shows:

- The user's avatar over their profile background, or a placeholder when they have none.
- The username, linking to the user's profile.
- The number of files the user has uploaded.

💡 As an administrator you see every user, including those with a private profile. Other users don't see private profiles in listings.

Use the sort menu next to the **Users** heading to change the order of the listing.

| Option      | Description                                            |
| ----------- | ------------------------------------------------------ |
| Top         | Users with the most files first (default)              |
| Most recent | Users ordered from newest to oldest account            |
| Oldest      | Users ordered from oldest to newest account            |
| Most viewed | Users ordered by total views of their content          |
| Most liked  | Users ordered by total likes received on their content |
| AZ          | Users ordered alphabetically by username               |

💡 **Most liked** is only available when [likes](../settings/website.md#likes) are enabled.

## Create user

Click **Create user** (top right) to add a new account. All fields are required.

| Field    | Description                                                                          |
| -------- | ------------------------------------------------------------------------------------ |
| Role     | The account [role](../account/roles.md): **User**, **Manager**, or **Administrator** |
| Username | 3 to 16 characters: letters, numbers, and `_`. Must not be in use or a reserved word |
| Email    | A valid email address not used by another account                                    |
| Password | 6 to 128 characters                                                                  |

The account is active straight away: no confirmation email is sent. Its language and timezone are set to the website defaults, and the user can change them later.

💡 Only administrators can create users.

## User profile

Click a user card to open their profile. Besides the user's files and albums, the profile shows these admin controls:

| Control      | Description                                                                |
| ------------ | -------------------------------------------------------------------------- |
| Settings     | Opens the [edit page](#edit-user) for the user                             |
| Ban / Banned | Bans the user, or removes the ban when they are already banned             |
| Delete       | Deletes the user and all of their content (confirmation required)          |
| Create album | Creates a new album owned by the user                                      |
| Background   | Uploads, replaces, or deletes the profile background image (camera button) |

From the profile you can also select the user's files and albums and apply bulk actions to them, such as moving files to an album or deleting them.

💡 Managers see the same controls on the profiles of regular users, but not on the profiles of other managers or administrators. See [Roles](../account/roles.md).

## Edit user

`/dashboard/user/{id}`

The edit page holds the user's settings, split into tabs. Click **Save changes** to apply the changes made on a tab.

| Tab                             | Shown when                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------- |
| [Account](#account-tab)         | Always                                                                                            |
| [Profile](#profile-tab)         | Always                                                                                            |
| [Password](#password-tab)       | Always                                                                                            |
| [Security](#security-tab)       | Always                                                                                            |
| [API](#api-tab)                 | [Enable API user](../settings/api.md#enable-api-user) is on                                       |
| [Connections](#connections-tab) | At least one [login provider](../settings/login-providers.md) is enabled, for administrators only |

Managers can open this page for regular users only. They can't change the user's role or email address.

### Account tab

The top of the tab shows read-only information about the user.

| Item          | Description                                                          |
| ------------- | -------------------------------------------------------------------- |
| Username      | Links to the user's profile. Includes the **Delete user** button     |
| User ID       | The short encoded ID followed by the internal numeric ID in brackets |
| Images        | Number of files uploaded by the user                                 |
| Albums        | Number of albums created by the user                                 |
| Register date | Account creation date, in your local time and in UTC                 |
| IP address    | Registration IP, with **Search** and **Ban** actions (see below)     |

For the registration IP:

- **Search** lists the files uploaded from that IP address.
- **Ban** opens the [IP ban](../settings/ip-bans.md) dialog with the address filled in. If the IP is already banned, a **Banned** label is shown instead. These buttons are only shown when IP bans are enabled.

The rest of the tab holds the editable settings.

#### Status

| Status                | Effect                                                                        |
| --------------------- | ----------------------------------------------------------------------------- |
| Valid                 | The account works normally                                                    |
| Banned                | The user can't use their account                                              |
| Awaiting email        | The user must add an email address before they can continue                   |
| Awaiting confirmation | The user must confirm their email address with the link sent to them by email |

#### Role

Sets the user's [role](../account/roles.md): **User**, **Manager**, or **Administrator**. Only administrators see this field. Choosing **Administrator** also sets the status to **Valid**. See [Give a user a role](../account/granting-roles.md).

#### Username and email

- **Username** — Same rules as when creating a user. In community [website mode](../settings/website.md#website-mode), the profile URL is shown below the field.
- **Email address** — Only administrators see this field. When you change another user's email here, it changes straight away, without a confirmation email.

#### Preferences

| Setting                 | Description                                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| Auto delete uploads     | Deletes the user's uploads after a set time, from 5 minutes to 1 year. Users can override it on each upload |
| Keep EXIF data          | Keeps EXIF metadata on the user's uploads                                                                   |
| Automatic metadata tags | Tags the user's uploads with the camera model                                                               |
| Newsletter              | Sends the user emails with news about the website                                                           |
| Content settings        | Shows not safe content from others in the user's listings                                                   |
| Language                | Interface language, from the [enabled languages](../settings/languages.md#enabled-languages)                |
| Timezone                | The user's timezone, picked by region and then city                                                         |

Some of these settings are only shown when the related website setting is on:

- **Auto delete uploads** needs [Enable expirable uploads](../settings/file-uploads.md#enable-expirable-uploads).
- **Keep EXIF data** and **Automatic metadata tags** need [Image Exif data (user setting)](../settings/file-uploads.md#image-exif-data-user-setting).
- **Language** needs [Language chooser](../settings/languages.md#language-chooser).

### Profile tab

`/dashboard/user/{id}/profile`

Manage the user's public identity.

| Setting | Description                                                                                     |
| ------- | ----------------------------------------------------------------------------------------------- |
| Avatar  | Uploads a new avatar image, or deletes the current one                                          |
| Privacy | Makes the profile and identity fully private. The user is hidden from listings for other people |
| Name    | Display name shown on the profile, 1 to 60 characters. Required                                 |
| Website | A valid URL, linked from the profile                                                            |
| Bio     | Short description shown on the profile, up to 255 characters                                    |

💡 The profile background is changed from the [user profile](#user-profile), not from this tab.

### Password tab

`/dashboard/user/{id}/password`

Set a new password for the user. You don't need their current password. Enter it in both fields and click **Save changes**. Passwords must be 6 to 128 characters.

If the user has no password, for example because they signed up with a [login provider](../settings/login-providers.md), the tab says so. Adding one lets them sign in with their username or email address too.

### Security tab

`/dashboard/user/{id}/security`

Shows the user's two-factor authentication (2FA) status.

- **2FA enabled** — Click **Disable** to turn it off. Use this when a user has lost their authenticator device. They can then sign in with their password and set up 2FA again. See [Recover access](../account/recovery.md#lost-two-factor-device).
- **2FA not enabled** — A QR code is shown to set up 2FA for the account. Scan it with a TOTP authenticator app, enter the code it shows, and click **Submit**.

::: warning
Whoever scans the QR code holds the account's second factor. Let users set up 2FA from their own settings, unless you are setting it up for an account you run.
:::

### API tab

`/dashboard/user/{id}/api`

Manage the user's API key, used to work with Chevereto programmatically. This tab is only shown when [Enable API user](../settings/api.md#enable-api-user) is on.

- **API key** — If the user has no key, one is created when you open the tab and shown in full **once**. Click **copy** to copy it and store it somewhere safe. After that, only a masked version is shown.
- **Regen key** — Revokes the current key and creates a new one (confirmation required). Anything using the old key stops working.

The tab also shows an example `curl` command for uploading files with the API. See the [API V1 documentation](https://v5-docs.chevereto.com/api/1/file-upload.html).

### Connections tab

`/dashboard/user/{id}/connections`

Lists the [login providers](../settings/login-providers.md) linked to the user's account. Click **Delete** next to a provider to disconnect it; the user can no longer sign in with that provider. When there are none, the tab shows "User has no connections."

This tab is only available to administrators, and only when at least one login provider is enabled.

## Banning users

There are two ways to ban, and they can be combined:

| Ban      | Where                                          | Effect                                                  |
| -------- | ---------------------------------------------- | ------------------------------------------------------- |
| User ban | **Ban** on the profile, or **Status** > Banned | Blocks the account, wherever the user signs in from     |
| IP ban   | **Ban** next to the IP address on Account tab  | Blocks that IP address from the system, for any account |

To lift a user ban, click **Banned** on the profile, or set **Status** back to **Valid**. IP bans are managed at [IP bans](../settings/ip-bans.md).

## Deleting users

Delete a user with **Delete** on their profile, or **Delete user** on the Account tab.

::: warning
Deleting a user also deletes all of their files, albums, avatar, and background, along with their likes, follows, passwords, and login provider connections. This is permanent and can't be undone.
:::

To remove a user's access but keep their content, ban them instead.
