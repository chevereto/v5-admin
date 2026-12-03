# Languages

`/dashboard/settings/languages`

Languages settings control which language your website is displayed in, and whether visitors and users can pick their own.

👉 Check [language customization](https://v5-docs.chevereto.com/developer/customization/language.html) to add new languages or change language strings.

## How the language is picked

For each request, Chevereto uses the first of these that applies:

1. If the [language chooser](#language-chooser) is disabled, everyone gets the [default language](#default-language).
2. Logged-in users get the language set in their account settings.
3. Guests who picked a language from the top bar get that language. The choice is kept in a cookie for 30 days.
4. If [auto language](#auto-language) is enabled, guests get the language of their browser.
5. Everyone else gets the default language.

## Default language

Determines the language used when no other language applies. It is also the language assigned to new user accounts, and the language used by background tasks.

The default language is always kept in the [enabled languages](#enabled-languages), even if you uncheck it.

| Type   | Default |
| ------ | ------- |
| String | English |

## Auto language

::: tip Pro feature
Auto language is available in Chevereto Pro. If `CHEVERETO_ENABLE_LANGUAGE_CHOOSER` is set to `0`, auto language is always disabled, whatever is set here. See [Toggles](https://v5-docs.chevereto.com/application/configuration/environment.html#toggles).
:::

Toggles detecting the language of guests from their browser.

When enabled, Chevereto reads the browser's preferred language and uses it if your website has that language. A browser language with a regional variant falls back to the base language: for example, a browser set to `es-CL` gets Español. If there's no match, the default language is used.

Auto language applies only to guests who haven't picked a language. Logged-in users always get the language of their account.

| Value    | Effect                                       |
| -------- | -------------------------------------------- |
| Enabled  | Detect guest language from browser (default) |
| Disabled | Use the default language for guests          |

## Language chooser

::: tip Pro feature
The language chooser is available in Chevereto Pro. If `CHEVERETO_ENABLE_LANGUAGE_CHOOSER` is set to `0`, the language chooser is always disabled, whatever is set here. See [Toggles](https://v5-docs.chevereto.com/application/configuration/environment.html#toggles).
:::

Toggles whether visitors can pick the language to use.

When enabled:

- Guests can pick the language from the language menu in the top bar. The menu isn't shown on phones.
- Registered users can pick the language at `/settings`.
- Any page can be opened in a given language by adding `?lang=<code>` to its URL, for example `?lang=es`.
- Pages include `hreflang` alternate links for each enabled language, which helps search engines index every language.

When disabled, everyone gets the default language, including users who picked another language in their account.

| Value    | Effect                                |
| -------- | ------------------------------------- |
| Enabled  | Allow picking the language (default)  |
| Disabled | Use the default language for everyone |

## Enabled languages

Determines the languages visitors can pick. This setting is shown only when the [language chooser](#language-chooser) is enabled.

Only checked languages are listed in the language menu and in the user settings. Unchecked languages can't be picked, not even with the `?lang` URL parameter.

| Type     | Default       |
| -------- | ------------- |
| Checkbox | All languages |

These are the languages included with Chevereto:

| Language              | Code    |
| --------------------- | ------- |
| العربية               | `ar`    |
| Bahasa Indonesia      | `id`    |
| Bangla                | `bn`    |
| Bosanski              | `bs-BA` |
| Български             | `bg-BG` |
| Català                | `ca`    |
| Čeština               | `cs`    |
| Dansk                 | `da`    |
| Deutsch               | `de`    |
| Deutsch (Deutschland) | `de-DE` |
| Eesti (Eesti)         | `et-EE` |
| Ελληνικά              | `el`    |
| English               | `en`    |
| Español               | `es`    |
| فارسی                 | `fa`    |
| Français              | `fr`    |
| עברית                 | `he`    |
| हिंदी                  | `hi`    |
| Hrvatski              | `hr`    |
| Italiano              | `it`    |
| 日本語                | `ja`    |
| 한국어                | `ko`    |
| Lietuvių (Lietuva)    | `lt-LT` |
| Magyar                | `hu`    |
| Nederlands            | `nl`    |
| Norsk Bokmål          | `nb`    |
| Polski                | `pl`    |
| Português             | `pt`    |
| Português (Brasil)    | `pt-BR` |
| Română                | `ro`    |
| Русский               | `ru`    |
| Slovenčina            | `sk`    |
| Српски                | `sr-RS` |
| Suomi                 | `fi`    |
| Svenska               | `sv`    |
| ไทย                   | `th`    |
| Tiếng Việt            | `vi`    |
| Türkçe                | `tr`    |
| Українська            | `uk`    |
| اردو                  | `ur`    |
| 简体中文              | `zh-CN` |
| 繁體中文              | `zh-TW` |
