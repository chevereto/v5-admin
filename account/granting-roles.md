# Give a user a role

Only administrators can change a user's role. See [Roles](roles.md) for what each role can do.

::: warning
Give the Administrator role only to people who run the system. If someone only needs to moderate users and content, give them the **Manager** role.
:::

To give a user the Manager or Administrator role:

1. Open the user's profile and click **Settings**, or go to [Dashboard > Users](../dashboard/users.md) and open the user.
2. On the **Account** tab, choose **Manager** or **Administrator** under **Role**.
3. Click **Save changes**.

The change applies straight away. When you make a user an administrator, their account status is also set to **Valid**, so it works even if it was banned or waiting for email confirmation.

You can also give a role to a new account when you create it with **+ Create user** at [Dashboard > Users](../dashboard/users.md#create-user).

## Remove a role

To remove a role, follow the same steps and choose **User** under **Role**. To remove the account completely, click **Delete user** on the same tab.

::: tip
Before you remove the Administrator role from your own account, make sure another administrator can sign in. If none can, nobody will be able to open the Dashboard until you restore access from the server. See [Recover access](recovery.md).
:::
