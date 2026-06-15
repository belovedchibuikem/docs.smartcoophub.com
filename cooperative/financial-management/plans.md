# Product Plans

Before members can subscribe, save, or borrow, staff must create and enable the correct plans under **Plans** in the sidebar.

**Live portal:** [https://apps.smartcoophub.com/cooperative/](https://apps.smartcoophub.com/cooperative/)

## Before you start

- Manager or staff with plan-management permissions.
- Relevant modules enabled in **Settings** → **System Config**.

## Plan types overview

| Plan type | Menu item | Members use it for |
|-----------|-----------|-------------------|
| **Contribution** | **Plans** → **Contribution Plans** | Savings and contribution products |
| **Loan** | **Plans** → **Loan Plans** | Borrowing products and limits |
| **Membership package** | **Plans** → **Plan Changes** | Required membership fees and package changes |
| **Profit Deposit (DPS)** | Created under DPS plan settings when module is on | Recurring profit-deposit schemes |
| **Lock Up Fund (FDR)** | Created under FDR plan settings when module is on | Fixed-term locked savings |

---

## Contribution plans

1. Open **Plans** → **Contribution Plans**.
2. Click **Add New** or **Edit** an existing plan.
3. Set plan name, minimum amount, contribution type (general, target, rotational, investment, shares), instalment frequency, and status.
4. Click **Save**. Use the enable/disable action to control whether members can apply.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-contribution-plans.png" alt="Contribution plans list with create and edit actions" />
  <figcaption>Contribution plan list. Create plans before members can apply.</figcaption>
</figure>

> **Note:** **Smart Rotational** plans use turn-based pool collection managed under **Contributions** → **Manage Pool**. That is separate from the member **Esusu** product — see [Contributions](./contributions.md).

### Plan change requests

When members request a change to their contribution plan, review requests under **Plans** → **Plan Changes**.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-subscription-plans.png" alt="Subscription plan settings and change requests" />
  <figcaption>Membership packages and plan change request queue.</figcaption>
</figure>

---

## Loan plans

1. Open **Plans** → **Loan Plans**.
2. Configure minimum and maximum amounts, interest rate, duration, guarantor requirements, and eligibility rules (for example, against contribution balance).
3. Save and enable the plan.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-loan-plans.png" alt="Loan plans configuration list" />
  <figcaption>Loan plan list. Pending member applications reference these plans.</figcaption>
</figure>

---

## DPS and FDR plans

When those modules are enabled, create product plans before members can subscribe:

| Product | Purpose |
|---------|---------|
| **Profit Deposit (DPS)** | Recurring profit-deposit schemes |
| **Lock Up Fund (FDR)** | Fixed-term locked savings |

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-dps-plans.png" alt="DPS plan configuration" />
  <figcaption>Profit Deposit (DPS) plan settings.</figcaption>
</figure>

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-fdr-plans.png" alt="FDR lock-up fund plan configuration" />
  <figcaption>Lock Up Fund (FDR) plan settings.</figcaption>
</figure>

See [DPS and FDR](./dps-and-fdr.md) for managing active member subscriptions.

---

## Recommended setup order

1. Enable modules in **Settings** → **System Config**.
2. Create membership packages if your cooperative charges membership fees.
3. Create **Contribution Plans** and **Loan Plans**.
4. Add DPS and FDR plans only if those modules are active.
5. Share the member registration link from the [Dashboard](../dashboard.md).

## Troubleshooting

| Issue | Resolution |
|-------|------------|
| Plan not visible to members | Confirm the plan is **enabled** and the module is turned on in **System Config** |
| Member cannot apply | Check membership approval and active subscription |
| Wrong limits on apply | Edit plan minimum/maximum and save |

## Related pages

- [Contributions](./contributions.md)
- [Loans](./loans.md)
- [DPS and FDR](./dps-and-fdr.md)
- [Integrations](../settings/integrations.md)
