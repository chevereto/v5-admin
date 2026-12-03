# Cookie compliance

`/dashboard/settings/cookie-compliance`

Cookie compliance shows a cookie notice to visitors, for websites that need to inform about the use of cookies under the EU cookie law (ePrivacy Directive).

::: tip Pro feature
Cookie compliance is available in Chevereto Pro. If `CHEVERETO_ENABLE_COOKIE_COMPLIANCE` is set to `0`, cookie compliance is always disabled, whatever is set here.
:::

## How the cookie notice works

The notice is a bar fixed to the bottom of the screen, with a message and a close button. The message reads:

> We use our own and third party cookies to improve your browsing experience and our services. If you continue using our website is understood that you accept this cookie policy.

The message text is fixed and can't be edited from the dashboard. It is shown in the visitor's language, and **cookie policy** links to `/page/privacy`. Keep the Privacy [page](./pages.md) enabled and with its default `privacy` [URL key](./pages.md#url-key), or the link won't work.

When the visitor clicks the close button, Chevereto sets a `CHV_COOKIE_LAW_DISPLAY` cookie that lasts 365 days and hides the notice. After that time, or if the visitor clears their cookies, the notice is shown again.

### Who sees it

| Visitor                          | Cookie notice shown |
| -------------------------------- | ------------------- |
| Guest who hasn't closed it yet   | Yes                 |
| Guest who closed it              | No                  |
| Logged in user                   | No                  |

::: warning Notice only
The cookie notice informs visitors, it doesn't ask for consent and it doesn't block anything. Cookies are set and the [analytics code](./external-services.md#analytics-code) and [banners](./banners.md) load whether or not the visitor closes the notice. If you need visitors to opt in before tracking cookies are set, use a consent management platform instead.
:::

## Cookie law compliance

Toggles the display of the cookie notice for guests.

| Value    | Effect                               |
| -------- | ------------------------------------ |
| Enabled  | Guests see the cookie notice         |
| Disabled | No cookie notice is shown            |

Default: **Disabled**.

You only need this if your website is subject to the EU cookie law and you add tracking cookies, such as those set by analytics or ad networks.
