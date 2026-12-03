# Email

`/dashboard/settings/email`

Configure how your website sends emails, such as account activation, password reset, email address confirmation, notifications and contact form messages.

::: tip TIP
After saving changes, use [Send test email](./tools.md#send-test-email) to confirm emails are delivered. Send it to a service like [mail-tester](https://www.mail-tester.com) to check whether your emails are likely to land in spam.
:::

## From name

Determines the sender name shown on emails sent to users.

| Type   | Default     |
| ------ | ----------- |
| String | `Chevereto` |

## From email address

Determines the sender email address for emails sent to users.

Use a "no-reply" address on a domain verified with your [email provider](../integrations/email-providers.md#before-you-start).

| Type   | Default                   | Example                    |
| ------ | ------------------------- | -------------------------- |
| String | `from@chevereto.internal` | `no-reply@yourwebsite.com` |

::: warning
The dashboard shows a notice until you change the default `@chevereto.internal` address. Addresses ending in `@chevereto.com` can't be used: Chevereto refuses to send email from them.
:::

## Incoming email address

Determines the address where your website sends emails meant for you, the administrator.

These include contact form messages, system notifications, new user signup notifications and [flood protection](./flood-protection.md) reports.

| Type   | Default                       | Example                 |
| ------ | ----------------------------- | ----------------------- |
| String | `incoming@chevereto.internal` | `inbox@yourwebsite.com` |

::: tip
Use an inbox you check regularly. The dashboard shows a notice until you change the default `@chevereto.internal` address.
:::

## Email API

Determines the provider used to send emails. The fields shown below it depend on the selected provider.

See [Email providers](../integrations/email-providers.md) for the full list of supported providers, the fields each one requires and how to set them up.

| Value         | Effect                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------ |
| SMTP          | Send email using an SMTP server. See [SMTP setup](../integrations/email-providers.md#smtp) |
| PHP mail()    | Send email using the server's local mail program                                           |
| Provider name | Send email using the provider's HTTP API                                                   |
| Null (dev)    | Discard all email. See [Null (dev)](../integrations/email-providers.md#null-dev)           |

Not every option is offered in every installation. `PHP mail()` isn't available in Docker installations, neither SMTP nor `PHP mail()` is available in Chevereto Cloud, and `Null (dev)` is only available when `CHEVERETO_ENVIRONMENT` is `dev`. See [Availability](../integrations/email-providers.md#availability).

::: warning
`PHP mail()` should only be used in development. For reliable delivery use SMTP or an API provider.
:::

When you save, Chevereto checks the provider settings and shows the result above the provider fields. For SMTP it connects to the server and reports `Connected successfully` or the error returned by the server. For API providers it confirms that the settings are complete, without sending anything: use [Send test email](./tools.md#send-test-email) to confirm delivery.

### Without an email provider

When no email provider is selected:

- The dashboard shows a notice that no email provider is configured.
- Users can't request a password reset or a new activation email.
- These [user settings](./users.md) are turned off and can't be enabled: **Notify on user signup**, **Require email confirmation** and **Require email for social signup**.
