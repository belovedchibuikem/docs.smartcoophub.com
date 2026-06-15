# Membership status

Your membership with each cooperative passes through defined states. The dashboard and dedicated pages reflect whether you can use financial services.

## Membership states

| Status | Meaning | What you can do |
|--------|---------|-----------------|
| **Pending** | Join request submitted; awaiting staff approval | Limited access; you may see the membership awaiting approval page |
| **Active** | Approved member | Full access to enabled services and subscription-gated features |
| **Rejected** | Staff declined your request | Read the rejection note; you may apply to another cooperative |
| **Suspended** | Staff banned your account | Cannot access the dashboard; contact your cooperative |

## View pending applications

<span class="docs-step-badge">1</span> If your primary cooperative membership is **pending**, you are redirected to the **Membership awaiting approval** page.

<span class="docs-step-badge">2</span> The page lists cooperatives with a **Pending** badge.

Empty state: **You have no pending cooperative applications.**

## View rejected applications

<span class="docs-step-badge">1</span> Open the **Membership declined** page when shown after a rejection.

<span class="docs-step-badge">2</span> Each entry shows a **Declined** badge and optional **rejection note** from staff.

Empty state: **You have no rejected cooperative applications.**

## After staff approval

When staff approve your request, you receive a notification. You can then purchase a subscription and use contributions, loans, and other enabled services.

```mermaid
flowchart TD
    A[Submit join request] --> B{Staff decision}
    B -->|Approve| C[Active]
    B -->|Reject| D[Rejected]
    C --> E[Subscribe and use services]
    D --> F[View rejection note]
    G[Staff suspend] --> H[Suspended]
```

## Troubleshooting

| Issue | What you see | What to do |
|-------|--------------|------------|
| Stuck on awaiting page | Pending badge persists | Wait for staff; contact your cooperative |
| Rejected with note | Declined + note | Read the note; join another cooperative if allowed — see [Joining](./joining.md) |
| Banned | Authorization ban screen | Contact your cooperative administrator |

## Related pages

- [Joining](./joining.md)
- [Subscriptions](../services/subscriptions.md)
- [Notifications](../account/notifications.md)
