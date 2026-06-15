# Contributions

Manage member contribution subscriptions, post payments, run rotational pools, import or export data, and reverse incorrect transactions.

## Before you start

- The contributions module must be enabled in **System Config**.
- Contribution plans must exist — see [Product plans](./plans.md).

## View all contributions

Open **Contributions** → **All Contributions**.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-contributions-all.png" alt="All member contribution subscriptions" />
  <figcaption>All active and historical contribution subscriptions.</figcaption>
</figure>

## Post contribution payments

1. Open **Contributions** → **Post Contributions**.
2. Select the member and contribution subscription.
3. Enter the payment amount and confirm.

You can also post payments from a member's detail page. For bulk payment import, use **Contributions** → **Import/Export** → **Contribution Payments** — see [Imports and migration](../member-management/imports-and-migration.md).

## Rotational pool management (Smart Rotational)

**Smart Rotational** contributions use a turn-based pool: members pay into a shared pool on a schedule, and each member receives the collected amount when it is their turn.

This is managed under **Contributions** → **Manage Pool**. It is **not** the same as the member **Esusu** product (a separate savings scheme in the member portal). Rotational pools here follow your **Contribution Plans** set to the rotational type.

From **Manage Pool** you can:

- View pool instalments and member positions in the payout order
- Adjust a member's position when your policy allows
- Pay out to the next member in the rotation
- Rollover a pool when a cycle completes

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-contribution-pools.png" alt="Rotational contribution pool management" />
  <figcaption>Rotational pool management — turn order and payout actions.</figcaption>
</figure>

To migrate an existing rotational group from another system, use **Contributions** → **Migrate Rotational Group** when that menu item is available.

## Import and export

Open **Contributions** → **Import/Export**:

| Action | Menu item |
|--------|-----------|
| Import subscriptions | **Contribution Subscriptions** |
| Import payments | **Contribution Payments** |
| Export data | Use the export options on the same submenu |

Track import job status under **Import History** — see [Imports and migration](../member-management/imports-and-migration.md).

## Reverse a transaction

Open a contribution transaction detail and use the reversal form to undo an incorrect posting when your role allows it.

If a bulk import credited wrong accounts, use **Import Rollback** under **Tools & Utilities**.

## Contribution plans

Configure products members apply for under **Plans** → **Contribution Plans**. See [Product plans](./plans.md).

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-contribution-plans.png" alt="Contribution plan configuration" />
  <figcaption>Contribution plan list (also covered in Product plans).</figcaption>
</figure>

## Troubleshooting

| Issue | Message | Action |
|-------|---------|--------|
| Import failed | **Import failed: {message}** | Fix the file format and try again |
| Rollback needed | Partial import credits | Open **Import Rollback** under **Tools & Utilities** |
| Pool position conflict | Validation error when editing position | Review available positions in the pool |

## Related pages

- [Product plans](./plans.md)
- [Loans](./loans.md)
- [Imports and migration](../member-management/imports-and-migration.md)
- [Reports](./reports.md)
