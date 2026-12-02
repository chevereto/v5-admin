# Roles

Roles decide what an account can do beyond its own content. See [Give a user a role](granting-roles.md) to change them.

Every account has one role. Each role includes everything the role before it can do.

| Role          | Intended for          | Scope                                                                |
| ------------- | --------------------- | -------------------------------------------------------------------- |
| User          | Everyone              | Own content and own account                                          |
| Manager       | Moderators            | Users and their content, without access to the dashboard or settings |
| Administrator | System administrators | The whole website, including other managers and administrators       |

## What managers can do

Managers handle day-to-day moderation without access to the website's configuration. A manager can:

- See private content and private profiles.
- Edit, ban and moderate users and their content, including their files, albums, avatars and backgrounds.
- Change the NSFW flag on any file, even when NSFW editing is locked for users.
- Upload without the Akismet spam check.
- Use search and explore even when they are turned off for everyone else.
- Remove IP bans.
- Use the **Moderate** page (Pro edition).

A manager can't:

- Open the Dashboard, change settings or use the bulk importer.
- Edit, delete or change the role of other managers or administrators.
- Give anyone a role.
- Change a user's email address.
- Get past [maintenance mode](../settings/system.md#maintenance).

## What only administrators can do

- Open the Dashboard and change every setting.
- Give or remove the Manager and Administrator roles.
- Edit and delete managers and other administrators.
- Use the website while [maintenance mode](../settings/system.md#maintenance) is on.
- Manage a user's email address and login provider connections.
