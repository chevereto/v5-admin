# Users

`/dashboard/settings/users`

Users settings control how people sign up, what new accounts need before they can be used, and some limits for user profiles and content.

Some of these settings can't be changed in [Single profile](./website.md#website-mode) website mode: signups are always disabled, and **Require email confirmation**, **Require email for social signup** and **Minimum age required** are locked.

::: tip Lite/Pro feature
Custom user settings are available in Chevereto Lite and Pro. If `CHEVERETO_ENABLE_USERS_CUSTOM` is set to `0`, these settings are locked to their defaults: **Require email confirmation** and **Require email for social signup** enabled, **Notify on user signup** disabled, no minimum age, `1` MB avatars and `2` MB backgrounds. See [Toggles](https://v5-docs.chevereto.com/application/configuration/environment.html#toggles).
:::

## Enable signups

Toggles whether visitors can create an account on your website.

| Value    | Effect                                                                             |
| -------- | ---------------------------------------------------------------------------------- |
| Enabled  | Visitors can sign up at `/signup` or with a [login provider](./login-providers.md) |
| Disabled | `/signup` responds with `404` and the sign up links are hidden                     |

Default: **Disabled**.

When signups are disabled, a login provider can still be used to log in to an account it is already linked to, but it can't create a new account. Admins can always create accounts at [Dashboard > Users](../dashboard/users.md#create-user).

::: warning
Disabling signups also blocks account activation links. Users who signed up but haven't confirmed their email address yet can't activate their account until signups are enabled again.
:::

If [Website privacy mode](./website.md#website-privacy-mode) is private, the signup page stays reachable for visitors only while this setting is enabled.

## Require email confirmation

Toggles whether new users must confirm their email address before using their account.

| Value    | Effect                                                                         |
| -------- | ------------------------------------------------------------------------------ |
| Enabled  | New accounts wait for confirmation and an activation link is sent by email     |
| Disabled | New accounts are active right after signup, without checking the email address |

Default: **Enabled**.

While this is enabled, users must also keep an email address in their account settings, and can't remove their last login provider connection if their account has no email address.

This setting needs an [Email API](./email.md#email-api). Without one it is turned off and can't be enabled, so new accounts are activated right away.

## Require email for social signup

Toggles whether users who sign up with a [login provider](./login-providers.md) must add an email address.

| Value    | Effect                                                                |
| -------- | --------------------------------------------------------------------- |
| Enabled  | New accounts must add an email address before the account can be used |
| Disabled | New accounts are active right away, without an email address          |

Default: **Enabled**.

Login providers don't share the user's email address, so when this is enabled the new user is sent to `/account/email-needed` to add one. If [Require email confirmation](#require-email-confirmation) is also enabled, a confirmation link is sent to that address.

When this is disabled, users who have a login provider connected don't need an email address in their account settings.

This setting needs an [Email API](./email.md#email-api). Without one it is turned off and can't be enabled.

## Notify on user signup

Toggles an email notification for each new user signup.

| Value    | Effect                                    |
| -------- | ----------------------------------------- |
| Enabled  | Send an email notification on each signup |
| Disabled | Don't send signup notifications           |

Default: **Disabled**.

The notification is sent to the [Incoming email address](./email.md#incoming-email-address) and includes the username, email, account status, IP address, date and a link to edit the user. It isn't sent for accounts created by an admin.

This setting needs an [Email API](./email.md#email-api). Without one it is turned off and can't be enabled.

## Minimum age required

Determines the minimum age required to sign up.

| Type    | Example |
| ------- | ------- |
| Integer | `13`    |

Default: empty (no minimum age).

When set, the signup form adds a required checkbox where the user states they are at least this age. Chevereto doesn't verify the age, and the checkbox isn't shown to users who sign up with a login provider. Leave it empty or set it to `0` to not require a minimum age.

The [Consent screen](./consent-screen.md) uses this age in its agreement text, or `21` if this setting is empty.

## Profile view

Determines what user profiles show by default.

| Value  | Effect                                       |
| ------ | -------------------------------------------- |
| Files  | `/username` shows the user's files (default) |
| Albums | `/username` shows the user's albums          |

The other listing moves to its own path: `/username/albums` when the profile view is **Files**, or `/username/files` when it is **Albums**. This applies to all user profiles.

## Enable user content delete

Toggles whether users can delete their own files and albums.

| Value    | Effect                                                        |
| -------- | ------------------------------------------------------------- |
| Enabled  | Users can delete their own files and albums                   |
| Disabled | Delete options are hidden and delete requests fail with `403` |

Default: **Enabled**.

This setting doesn't affect administrators or managers, who can always delete content.

## User avatar max. filesize (MB)

Determines the maximum file size for user avatar images.

| Type   | Default |
| ------ | ------- |
| Number | `1`     |

The value must be greater than `0` and can have decimals. Uploads are also limited by the server's `upload_max_filesize`, which is shown below the field.

Avatars accept the image formats enabled in [File uploads](./file-uploads.md), except videos, and are resized to fit in 500x500 pixels.

## User background max. filesize (MB)

Determines the maximum file size for user profile background images.

| Type   | Default |
| ------ | ------- |
| Number | `2`     |

The value must be greater than `0` and can have decimals. Uploads are also limited by the server's `upload_max_filesize`, which is shown below the field.

Backgrounds accept the image formats enabled in [File uploads](./file-uploads.md), except videos, and are resized to a maximum width of 1920 pixels.
