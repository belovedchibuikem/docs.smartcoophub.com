# Viewing Members

Browse, search, export, import, and inspect member accounts from the **Members** menu in the sidebar.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-members-all.png" alt="All Members list with search and filters" />
  <figcaption>All Members list showing member accounts, status, and actions.</figcaption>
</figure>

## Before you start

- The member management module must be enabled in **System Config**.
- Your role must include access to **Members** menu items.

## Member lists

Open **Members** in the sidebar, then choose the list you need:

| List | Menu item | Use when |
|------|-----------|----------|
| All members | **All Members** | Full member directory |
| Active | **Active Members** | Currently active accounts |
| Suspended | **Suspended** | Banned or blocked members |
| Pending join requests | **Pending membership** | See [Approving applications](./approving-applications.md) |
| Subscribed | **Subscribed Users** | Members with an active membership package |
| Unsubscribed | **Pay Subscription** | Members who still need a package |
| KYC pending | Filter or list from member detail | See [Suspending members — KYC approval](./suspending-members.md) |

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-members-kyc-pending.png" alt="KYC pending members queue" />
  <figcaption>Members awaiting KYC verification.</figcaption>
</figure>

## Add a member

1. Open **Members** → **Add Member**.
2. Complete the account form (username, email, mobile, password, and other required fields).
3. Click **Save**. The member can log in after completing any required verification steps.

## Import or export members

For bulk member import, use **Members** → **Import/Export** → **Import Members**. For full steps and import tracking, see [Imports and migration](./imports-and-migration.md).

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-members-import.png" alt="Member CSV import page" />
  <figcaption>Bulk member import (see Imports and migration for the full guide).</figcaption>
</figure>

To export, open **Members** → **Import/Export** → **Export Members**.

## View member detail

1. Open any member from a list.
2. On the member detail page you can:

| Action | Description |
|--------|-------------|
| **Balance** | Add or subtract wallet funds |
| **Logins** | View login history |
| **Notifications** | Send a single notification |
| **Login as User** | Sign in as the member for support (use carefully) |
| **KYC Data** | Review and approve or reject KYC |
| **Suspend / UnSuspend** | Block or restore dashboard access |

For suspend and KYC steps, see [Suspending members](./suspending-members.md).

## Buy subscription for a member

From **Subscribed Users** or **Pay Subscription**, staff can purchase membership packages on behalf of members.

## Adjust balance

From member detail, open **Balance** to add or subtract wallet funds directly.

| Result | Message |
|--------|---------|
| Credit | **{amount} Deposited successfully** |
| Insufficient debit | **{username} doesn't have sufficient balance.** |
| Debit | **{amount} Withdrwan successfully** |

Deposit and withdrawal approval queues are separate — see [Deposits and withdrawals](../financial-management/deposits-and-withdrawals.md).

## Troubleshooting

| Issue | Message | Action |
|-------|---------|--------|
| Referrer missing | **Referrer account not found** | Correct the referrer on the form |
| Import failed | **Import failed: {message}** | Fix the file and upload again |
| No file | **Select File to Upload** | Attach a file before submitting |

## Related pages

- [Approving applications](./approving-applications.md)
- [Suspending members](./suspending-members.md)
- [Imports and migration](./imports-and-migration.md)
