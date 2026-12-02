# Akismet

[Akismet](https://akismet.com/) detects spam in text that users submit to your website. Chevereto sends the text to Akismet and rejects it with a "Spam detected" error when Akismet flags it.

::: tip Pro feature
Akismet spam protection is available in Chevereto Pro.
:::

## What is checked

When enabled, Akismet checks:

- File title, description and tags, on upload (website and API) and on edit
- Album name and description, on create and on edit
- User profile name, bio and website, when saving account settings

Admins and managers are never checked.

Each check sends the text along with the user's name, email, IP address and browser user agent. Results are cached for one hour, so the same text isn't checked twice.

## Get an API key

1. Go to [Akismet](https://akismet.com/) and choose a plan. Commercial websites need a paid plan
2. Sign in with your WordPress.com account, or create one
3. Copy the **API key** from your [Akismet account](https://akismet.com/account/)

## Provide the API key

Go to [Settings > External services](../settings/external-services.md#akismet-spam-protection):

1. Set **Akismet spam protection** to **Enabled**
2. Enter the **Akismet API key**, and save

Chevereto verifies the key with Akismet when you save. If the key is invalid, the settings aren't saved.
