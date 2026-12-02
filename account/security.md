# Security

An administrator has full control over the website, so protect admin accounts more strictly than regular accounts.

## Two-factor authentication

Two-factor authentication (2FA) asks for a code from an authenticator app each time you sign in, so a stolen password isn't enough to get in.

To turn it on:

1. Go to **Settings > Security** (`/settings/security`).
2. Scan the QR code with any TOTP authenticator app, such as Google Authenticator, 1Password or Authy.
3. Enter the code the app shows in **OTP** and click **Submit**.

To turn it off, go to the same tab and click **Disable**. Administrators can also turn off 2FA for other users at `/dashboard/user/{id}/security`. See [Recover access](recovery.md#lost-two-factor-device).

## Passwords

Passwords must be 6 to 128 characters long. For admin accounts, use a long, unique password made by a password manager.

Change your password at **Settings > Password** (`/settings/password`). If you signed up with a [login provider](../integrations/login-providers.md), you can create a password there too.

## Email address

Keep the admin email address working. Chevereto sends password recovery links and system notifications to it, and you need it to recover access with the **Forgot password?** link.

## Admin accounts

- **Give each administrator their own account.** Don't share login details: separate accounts make it clear who did what, and you can remove one person's access without affecting anyone else.
- **Have as few administrators as you can, but at least two.** A second administrator can restore your access if you lose it.
- **Use the Manager role for moderators.** Managers can moderate users and content without access to the dashboard or settings. See [Roles](roles.md).
