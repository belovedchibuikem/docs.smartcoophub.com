# Loans

Review loan applications, approve or reject requests, record repayments, manage due instalments, and import or export loan data.

## Before you start

- The loan module must be enabled in **System Config**.
- Loan plans must exist — see [Product plans](./plans.md).

## Loan lists

Open **Loans** in the sidebar. Use filters or sub-pages to view:

| View | Use when |
|------|----------|
| **All Loans** | Full loan portfolio |
| Running loans | Active loans after approval |
| Pending loans | Applications awaiting review |
| Rejected loans | Declined applications |
| Paid loans | Fully repaid loans |
| Due instalments | Instalments currently overdue or due |

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-loans-pending.png" alt="Pending loans queue with approve and reject actions" />
  <figcaption>Pending loan applications awaiting review.</figcaption>
</figure>

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-loans-running.png" alt="Running loans with balances and instalment status" />
  <figcaption>Running loans after approval.</figcaption>
</figure>

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-loans-all.png" alt="All loans master list" />
  <figcaption>Complete loan portfolio list.</figcaption>
</figure>

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-loans-due.png" alt="Due loan instalments report" />
  <figcaption>Instalments currently due for payment.</figcaption>
</figure>

## Approve a loan

1. Open a pending loan's **Details** page.
2. Review amount, plan, guarantors, and member eligibility.
3. Click **Approve**.

### Result

**Loan approved successfully**

## Reject a loan

1. Open pending loan details.
2. Click **Reject** and enter the required **reason**.

## Record repayments

- Post a repayment for one member: **Loans** → **Repay Loans**
- View instalment history from the loan detail page
- Bulk import repayments: **Loans** → **Import/Export** → **Loan Repayments** — see [Imports and migration](../member-management/imports-and-migration.md)

## Loan plans

Configure loan products before members apply under **Plans** → **Loan Plans**.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-loan-plans.png" alt="Loan plan configuration index" />
  <figcaption>Loan plan settings (see also Product plans).</figcaption>
</figure>

## Import and export

Open **Loans** → **Import/Export**:

| Action | Menu item |
|--------|-----------|
| Import subscriptions | **Loan Subscriptions** |
| Import repayments | **Loan Repayments** |
| Import history | **Loan import history** or **Loan subscription import history** |

## Bulk approve or reject

Select multiple pending loans and use bulk actions. See [Bulk operations](../member-management/bulk-operations.md).

## Reverse a transaction

Open a loan transaction detail and use the reversal form when your role allows it.

## Related pages

- [Product plans](./plans.md)
- [Deposits and withdrawals](./deposits-and-withdrawals.md)
- [Bulk operations](../member-management/bulk-operations.md)
- [Reports](./reports.md)
