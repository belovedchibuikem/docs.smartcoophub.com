# Imports and Migration

Import legacy member, contribution, and loan data using CSV templates, track import jobs, and use migration tools for large cutovers.

## Before you start

- Member import requires the member-creation module to be enabled.
- Your role must include the relevant **Import/Export** and **Migration Tools** menu items.

---

## Member import (CSV)

1. Open **Members** → **Import/Export** → **Import Members**.
2. Download the template from the import page.
3. Fill in member details per the template columns.
4. Upload the file and follow the on-screen **Prepare** and **Upload** steps.

### Result

**Members Imported Successfully**

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-members-import.png" alt="Member CSV import upload form" />
  <figcaption>Member import with template download and upload.</figcaption>
</figure>

For adding members one at a time, see [Viewing members — Add a member](./viewing-members.md#add-a-member).

---

## Import history

Open **Import History** (under **Tools & Utilities**, or **Members** → **Import/Export** → **Import History**) to track all import jobs by type and status.

| Status | Meaning |
|--------|---------|
| Processing | Import is still running |
| Completed | Finished successfully |
| Failed | Errors — open the detail view to review |

From each import you can view details, check status, or reverse the import when that option is available.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-imports.png" alt="Import management list with status columns" />
  <figcaption>Central import log for members, contributions, loans, and dividends.</figcaption>
</figure>

---

## Migration dashboard

Open **Migration Tools** → **Dashboard** to see import progress by type:

- Members, contributions, and loans
- Loan subscriptions and contribution subscriptions
- Dividends

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-migration-dashboard.png" alt="Migration dashboard with progress by import type" />
  <figcaption>Migration progress overview.</figcaption>
</figure>

## Migration checklist and reconciliation

Under **Migration Tools**:

- **Checklist** — step-by-step migration tasks
- **Reconciliation** — compare imported data against your records

Use the migration wizard when offered: upload your file, map columns, validate, preview, then run the import and reconcile results.

---

## Contribution, loan, and dividend imports

| Data | Where to start |
|------|----------------|
| Contribution payments | **Contributions** → **Import/Export** → **Contribution Payments** — see [Contributions](../financial-management/contributions.md) |
| Contribution subscriptions | **Contributions** → **Import/Export** → **Contribution Subscriptions** |
| Loan repayments | **Loans** → **Import/Export** → **Loan Repayments** — see [Loans](../financial-management/loans.md) |
| Loan subscriptions | **Loans** → **Import/Export** → **Loan Subscriptions** |
| Dividends | **Member Dividends** → **CSV / Excel Import** — see [Dividends](../financial-management/dividends.md) |

---

## Import rollback

If a contribution import credited the wrong accounts, open **Import Rollback** under **Tools & Utilities** to undo the import when supported.

## Troubleshooting

| Issue | Message | Action |
|-------|---------|--------|
| Bad file | **Import failed: {message}** | Fix the format and upload again |
| No file | **Select File to Upload** | Attach a file before submitting |
| Partial failure | Some rows failed | Open import detail; use rollback or reversal if needed |

## Related pages

- [Viewing members](./viewing-members.md)
- [Contributions](../financial-management/contributions.md)
- [Loans](../financial-management/loans.md)
- [Dividends](../financial-management/dividends.md)
