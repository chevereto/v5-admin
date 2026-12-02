# StopForumSpam

[StopForumSpam](https://www.stopforumspam.com/) is a free database of IP addresses, emails and usernames reported for spam. Chevereto uses it to block known spammers from creating accounts.

::: tip Pro feature
StopForumSpam spam protection is available in Chevereto Pro.
:::

## What is checked

When enabled, every sign up is checked against StopForumSpam using the visitor's:

- IP address
- Email address
- Username

If any of these has been reported **3 or more times**, the sign up is rejected with a "Spam detected" error.

## Enable StopForumSpam

StopForumSpam doesn't need an account or an API key.

Go to [Settings > External services](../settings/external-services.md#stopforumspam-spam-protection), set **StopForumSpam spam protection** to **Enabled**, and save.

::: warning Privacy
The IP address, email and username of each new user are sent to StopForumSpam. Mention it in your privacy policy.
:::
