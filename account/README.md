# Account

Your admin account is a regular Chevereto user account with the **Administrator** role. It uploads, owns albums and has a public profile like any other user, and it can also open the [Dashboard](../dashboard/home.md), change [Settings](../settings/website.md) and manage every other account.

## The admin account

You enter the username, email and password for the admin account when you install Chevereto, in either of these places:

- The web installer.
- The `install` command:

```sh
app/bin/cli -C install \
    -u admin \
    -e admin@example.com \
    -x 'a-strong-password'
```

There is nothing special about this first account. It is an account with the Administrator role, and you can rename it, change its email or [give the role to someone else](granting-roles.md).

## In this section

- [Roles](roles.md): what users, managers and administrators can do.
- [Give a user a role](granting-roles.md): make a user a manager or administrator, or remove the role.
- [Account settings](settings.md): the tabs at `/settings` for your own account.
- [Security](security.md): protect admin accounts with 2FA and good practices.
- [Recover access](recovery.md): reset a forgotten password or a lost 2FA device.
