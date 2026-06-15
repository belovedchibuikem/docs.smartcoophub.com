# Suspending Members

Staff can suspend members to block dashboard access, review KYC submissions, or restore access when appropriate.

## Before you start

- Access to member detail pages under **Members**.
- Permission to update member status and review KYC.

## Suspend a member

1. Open a member from [Viewing members](./viewing-members.md).
2. Click **Suspend Memeber**.
3. Read the warning: **If you Suspend this user he/she won't able to access his/her dashboard.**
4. Enter a required **Reason** and confirm.

### Result

**User banned successfully**

Suspended members appear under **Members** → **Suspended**.

## Unsuspend a member

1. On a suspended member's detail page, click **UnSuspend Memeber**.
2. Confirm: **Are you sure to Unsuspend this user?** — click **Yes**.

### Result

**User unbanned successfully**

The previous **Suspend reason was:** remains on record.

## KYC approval

Review members with pending verification from the KYC queue or from each member's **KYC Data** page.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-members-kyc-pending.png" alt="KYC pending members list" />
  <figcaption>Queue of members with pending KYC submissions.</figcaption>
</figure>

From member **KYC Data**:

| Action | Result |
|--------|--------|
| **Approve** | **KYC approved successfully** |
| **Reject** | **KYC rejected successfully** |
| No submission | **KYC data not found** |

Configure which fields members must submit under **Settings** → **KYC Setting**. See [Cooperative profile](../settings/cooperative-profile.md).

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-kyc-setting.png" alt="KYC form builder settings" />
  <figcaption>KYC form builder for custom verification fields.</figcaption>
</figure>

## Troubleshooting

| Issue | Message | Action |
|-------|---------|--------|
| Missing reason | Validation error on the suspend form | Enter a suspension reason |
| Update failed | Success message not shown | Try again |

## Related pages

- [Viewing members](./viewing-members.md)
- [Approving applications](./approving-applications.md)
- [Cooperative profile](../settings/cooperative-profile.md)
