# Recover access

Use these steps when you can't sign in to an admin account.

## Forgotten password

Use the **Forgot password?** link on the login page to get a reset link at the account's email address. This needs [email](../settings/email.md) to be working.

If email isn't set up, or you can't reach the inbox, reset the password from the server with the `password-reset` command. It prints the new password:

```sh
app/bin/cli -C password-reset -u admin
```

To set a specific password instead of a random one, add `-x`:

```sh
app/bin/cli -C password-reset -u admin -x 'a-strong-password'
```

The command also works for accounts that never had a password, such as accounts created with a login provider. See the [CLI reference](https://v5-docs.chevereto.com/application/reference/cli) for how to run commands in your installation.

::: tip Chevereto Cloud
In Chevereto Cloud you don't need CLI access. Simply click **Password reset** in the menu on the app management page.
:::

## Lost two-factor device

Another administrator can turn off two-factor authentication for you: open your account at `/dashboard/user/{id}/security` and click **Disable**. Then sign in with your password and set up 2FA again with your new device.

This is one more reason to have at least two administrators. See [Security](security.md).
